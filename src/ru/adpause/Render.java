package ru.adpause;

import android.app.*;
import android.content.*;
import android.content.pm.ServiceInfo;
import android.database.Cursor;
import android.net.Uri;
import android.os.*;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import com.arthenica.ffmpegkit.*;
import org.json.*;
import java.util.ArrayList;
import java.util.concurrent.*;
import java.io.*;

public class Render extends Service {
 static final ExecutorService worker=Executors.newSingleThreadExecutor();
 static final ArrayList<Uri> queue=new ArrayList<>();
 static final Engine.Layout pos=new Engine.Layout();
 static volatile boolean running, cancel, busy;
 static volatile String status="Готовые MP4 появятся в Movies/AdPause";
 static volatile int pct=-1;
 static volatile Uri last;
 static volatile String report="";
 static volatile File play;
 static int selected;
 static int which;
 static final String CHANNEL="export";
 static File advert(Context ctx){return new File(ctx.getFilesDir(),"advert.video");}
 static void copy(InputStream raw,OutputStream dest,boolean check)throws IOException{
  try(InputStream in=raw;OutputStream out=dest){
   if(in==null||out==null)throw new IOException("Файл недоступен");
   byte[] b=new byte[262144];int r;
   while((r=in.read(b))!=-1){if(check&&cancel)throw new InterruptedIOException();out.write(b,0,r);}
  }
 }
 static String name(Context ctx,Uri u){
  try(Cursor c=ctx.getContentResolver().query(u,new String[]{OpenableColumns.DISPLAY_NAME},null,null,null)){
   if(c!=null&&c.moveToFirst()&&!c.isNull(0))return c.getString(0);
  }catch(Exception ignored){}
  return "Видео";
 }
 static double fraction(String s){
  try{String[] a=s.split("/");double v=Double.parseDouble(a[0])/(a.length==1?1:Double.parseDouble(a[1]));return Double.isFinite(v)?v:0;}catch(Exception e){return 0;}
 }
 static Engine.Clip probe(File f)throws Exception{
  MediaInformation info=FFprobeKit.getMediaInformation(f.getAbsolutePath()).getMediaInformation();
  if(info==null)throw new IOException("Не удалось открыть видео");
  JSONObject data=info.getAllProperties(),v=null;
  JSONArray streams=data.getJSONArray("streams"); boolean audio=false;
  for(int i=0;i<streams.length();i++){
   JSONObject tr=streams.getJSONObject(i);
   if("audio".equals(tr.optString("codec_type")))audio=true;
   if("video".equals(tr.optString("codec_type"))&&v==null)v=tr;
  }
  if(v==null)throw new IOException("Нет видеодорожки");
  int w=v.getInt("width"),h=v.getInt("height"),rot=0;
  JSONArray side=v.optJSONArray("side_data_list");
  if(side!=null)for(int j=0;j<side.length();j++)rot=side.getJSONObject(j).optInt("rotation",rot);
  if(v.has("tags"))rot=v.getJSONObject("tags").optInt("rotate",rot);
  if(Math.abs(rot)%180==90){int a=w;w=h;h=a;}
  double fps=fraction(v.optString("avg_frame_rate"));
  if(fps<=0)fps=fraction(v.optString("r_frame_rate"));
  double dur=v.optDouble("duration",0);if(dur<=0)dur=data.getJSONObject("format").optDouble("duration",0);
  if(!(dur>0&&w>0&&h>0))throw new IOException("Не определена длительность");
  return new Engine.Clip(w,h,dur,fps>0?fps:30,audio);
 }
 static String error(Throwable t){
  String msg=t.getMessage();if(msg==null)msg=t.getClass().getSimpleName();
  if(msg.contains("ENOSPC")||msg.contains("No space"))return "Не хватает места на устройстве";
  return msg.substring(0,Math.min(220,msg.length()));
 }
 static void encode(File movie,File ad,File out,Engine.Clip m,Engine.Clip a,Engine.Layout layout,boolean preview,int which,boolean software)throws Exception{
  String bad="";
  for(boolean hw:software?new boolean[]{false}:new boolean[]{true,false}){
   if(cancel)throw new InterruptedIOException();
   String[] args=Engine.args(movie.getPath(),ad.getPath(),out.getPath(),m,a,layout,preview,hw,which);
   FFmpegSession ses=FFmpegKit.executeWithArguments(args);
   if(cancel)throw new InterruptedIOException();
   if(ReturnCode.isSuccess(ses.getReturnCode())&&out.length()>0){
    Engine.Clip check=probe(out);
    double target=preview?a.sec+2/Math.min(30,m.fps):m.sec+a.sec*Engine.cuts(m.sec).length;
    if(Math.abs(check.sec-target)<Math.max(.25,3/m.fps)&&check.audio)return;
    bad="Неполный файл. Проверьте свободное место.";
   }else{
    bad=ses.getAllLogsAsString();if(bad==null||bad.trim().isEmpty())bad="Ошибка кодирования H.264";
   }
   if(bad.contains("No space"))break;
  }
  throw new IOException(bad);
 }
 static Uri save(Context ctx,File from,String name)throws Exception{
  ContentResolver cr=ctx.getContentResolver();ContentValues v=new ContentValues();
  String safe=name.replaceAll("[.][^.]+$","").replaceAll("[^\\p{L}\\p{N} _.-]","_");
  if(safe.length()>58)safe=safe.substring(0,58);
  v.put(MediaStore.MediaColumns.DISPLAY_NAME,safe+"_ad_"+System.currentTimeMillis()+".mp4");
  v.put(MediaStore.MediaColumns.MIME_TYPE,"video/mp4");
  v.put(MediaStore.MediaColumns.RELATIVE_PATH,Environment.DIRECTORY_MOVIES+"/AdPause");
  v.put(MediaStore.MediaColumns.IS_PENDING,1);
  Uri u=cr.insert(MediaStore.Video.Media.EXTERNAL_CONTENT_URI,v);
  if(u==null)throw new IOException("Не удалось создать файл в галерее");
  boolean ok=false;
  try{
   copy(new FileInputStream(from),cr.openOutputStream(u,"w"),true);
   v.clear();v.put(MediaStore.MediaColumns.IS_PENDING,0);
   if(cr.update(u,v,null,null)<1)throw new IOException("Не удалось сохранить MP4");
   ok=true;return u;
  }finally{if(!ok)cr.delete(u,null,null);}
 }
 @Override public IBinder onBind(Intent i){return null;}
 Notification notice(){
  PendingIntent open=PendingIntent.getActivity(this,1,new Intent(this,Main.class),PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
  return new Notification.Builder(this,CHANNEL).setSmallIcon(android.R.drawable.stat_sys_upload).setOngoing(true).setOnlyAlertOnce(true).setContentTitle("AdPause  •  Монтаж").setContentText(status).setContentIntent(open).setProgress(100,Math.max(0,pct),pct<0).build();
 }
 @Override public int onStartCommand(Intent intent,int flags,int id){
  NotificationManager nm=getSystemService(NotificationManager.class);
  nm.createNotificationChannel(new NotificationChannel(CHANNEL,"Монтаж",NotificationManager.IMPORTANCE_LOW));
  startForeground(112,notice(),Build.VERSION.SDK_INT>=35?ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROCESSING:ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC);
  ArrayList<Uri> batch=new ArrayList<>(queue);
  Engine.Layout frozen=pos.copy();boolean test=intent.getBooleanExtra("test",false);
  int marker=which;
  boolean software=getSharedPreferences("project",0).getBoolean("software",false);
  pct=-1;status="Проверяю кадры рекламы…";
  if(test){batch.clear();batch.add(queue.get(selected));}
  worker.execute(()->{
   PowerManager.WakeLock lock=getSystemService(PowerManager.class).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK,"AdPause:render");
   int done=0;StringBuilder errors=new StringBuilder();File temp=new File(getCacheDir(),"source.video"),out=new File(getCacheDir(),test?"sample.mp4":"render.mp4");
   try{
    lock.acquire(6*3600000L);
    File ad=advert(this);Engine.Clip a=probe(ad);
    File matte=new File(getCacheDir(),"ad-matte.raw");
    try{
     if(!cancel && ReturnCode.isSuccess(FFmpegKit.executeWithArguments(Engine.matteArgs(ad.getPath(),matte.getPath(),frozen)).getReturnCode())){
      a.skipBlanks=Engine.blankFilter(matte);
     }
    }catch(IOException ignored){ /* Optional check. Keep all frames if unavailable. */ }
    finally{matte.delete();}
    for(int i=0;i<batch.size()&&!cancel;i++){
     Uri u=batch.get(i);String title=name(this,u);
     try{
      pct=-1;status=(i+1)+" / "+batch.size()+"  ·  "+title;nm.notify(112,notice());
      copy(getContentResolver().openInputStream(u),new FileOutputStream(temp),true);
      Engine.Clip m=probe(temp);double duration=test?a.sec:m.sec+a.sec*Engine.cuts(m.sec).length;
      final long[] at={0};
      FFmpegKitConfig.enableStatisticsCallback(s->{
       pct=(int)Math.max(0,Math.min(99,100*s.getTime()/(duration*1000)));
       if(SystemClock.elapsedRealtime()-at[0]>1200&&running){
        at[0]=SystemClock.elapsedRealtime();nm.notify(112,notice());
       }
      });
      encode(temp,ad,out,m,a,frozen,test,marker,software);
      if(cancel)break;
      if(test)play=out;else last=save(this,out,title);
      done++;
     }catch(Throwable e){if(!cancel)errors.append(title).append(" — ").append(error(e)).append("\n");}
     finally{
      temp.delete();if(!test)out.delete();
      FFmpegKitConfig.enableStatisticsCallback(null);
     }
    }
   }catch(Throwable e){errors.append(error(e));}
   finally{
    if(lock.isHeld())lock.release();
    report=errors.toString();pct=-1;
    status=(cancel?"Остановлено":test?(done==1?"Просмотр готов":"Ошибка просмотра"):"Сохранено "+done+" из "+batch.size()+"  ·  Movies/AdPause")+(report.isEmpty()?"":"  ·  Ошибки ↓");
    stopForeground(STOP_FOREGROUND_REMOVE);stopSelf(id);running=false;
   }
  });
  return START_NOT_STICKY;
 }
 @Override public void onTimeout(int id,int type){cancel=true;FFmpegKit.cancel();stopSelf(id);}
}
