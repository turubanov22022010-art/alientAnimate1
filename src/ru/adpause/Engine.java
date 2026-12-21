package ru.adpause;
import java.util.*;
import java.io.*;

public final class Engine {
 public static final class Clip {
  public int w,h;
  public double sec,fps;
  public boolean audio;
  public String skipBlanks="";
  public Clip(int w,int h,double s,double f,boolean a){this.w=w;this.h=h;sec=s;fps=f;audio=a;}
 }
 public static final class Layout {
  public float x=.5f,y=.5f,zoom=1;
  public int key=0x00ff00, tolerance=29, feather=7;
  public Layout copy(){Layout p=new Layout();p.x=x;p.y=y;p.zoom=zoom;p.key=key;p.tolerance=tolerance;p.feather=feather;return p;}
  public float scale(int w,int h,int aw,int ah){return zoom*Math.min((float)w/aw,(float)h/ah);}
 }
 static int even(double v){return Math.max(2,2*(int)Math.round(v/2));}
 static String num(double x){return String.format(Locale.US,"%.8f",x);}
 public static double[] cuts(double seconds){return seconds<=80?new double[]{seconds/2}:new double[]{30,60};}
 static String norm(String input,boolean has){return (has?input+"aresample=48000:async=1:first_pts=0,aformat=sample_fmts=fltp:channel_layouts=stereo,apad":"anullsrc=r=48000:cl=stereo")+",asetpts=N/SR/TB";}
 // Measure only the small binary matte, once per batch. A normal fade, a
 // transparent intro or a single intentional cut must not trigger the repair.
 static final int SAMPLES=64*36, LIMIT=7200;
 public static String[] matteArgs(String file,String raw,Layout p){
  String key=String.format(Locale.US,"0x%06X",p.key&0xffffff);
  String vf="scale=64:36:flags=neighbor,format=rgba,colorkey="+key+":"+num(p.tolerance*.01)+":"+num(p.feather*.01)+",alphaextract,format=gray";
  return new String[]{"-nostdin","-hide_banner","-loglevel","error","-y","-threads","2","-i",file,"-map","0:v:0","-an","-filter_threads","1","-vf",vf,"-fps_mode","passthrough","-frames:v",""+LIMIT,"-threads","1","-f","rawvideo",raw};
 }
 public static String blankFilter(File raw)throws IOException{
  if(raw.length()%SAMPLES!=0||raw.length()/SAMPLES>LIMIT)return "";
  int n=(int)(raw.length()/SAMPLES);
  int[] visibility=new int[n];
  try(DataInputStream in=new DataInputStream(new BufferedInputStream(new FileInputStream(raw)))){
   byte[] frame=new byte[SAMPLES];
   for(int i=0;i<n;i++){
    in.readFully(frame);int count=0;
    for(byte b:frame)if((b&255)>96)count++;
    visibility[i]=count<=1?0:count>=12?1:-1;
   }
  }
  List<String> runs=new ArrayList<>();
  for(int l=0;l<n;){
   int r=l;
   while(r+1<n && visibility[r]>=0 && visibility[r+1]==1-visibility[r])r++;
   if(r-l>=7){
    int parity=(l+visibility[l])%2;
    runs.add("between(n,"+l+","+r+")*eq(mod(n,2),"+parity+")");
   }
   l=r+1;
   if(runs.size()>=64)break;
  }
  return runs.isEmpty()?"":"select='not("+String.join("+",runs)+")',";
 }
 public static String[] args(String movie,String ad,String out,Clip m,Clip a,Layout p,boolean preview,boolean hw,int which){
  int w=even(m.w), h=even(m.h);
  double fps=Math.max(1,Math.min(60,m.fps));
  if(preview){double k=Math.min(1,720./Math.max(w,h));w=even(w*k);h=even(h*k);fps=Math.min(30,fps);}
  String rate=num(fps);
  long len=Math.max(2,Math.round(m.sec*fps)),dur=Math.max(1,Math.round(a.sec*fps));
  double[] times=cuts(m.sec);
  int n=preview?1:times.length;
  long[] cut=new long[n];
  List<String> cmd=new ArrayList<>(Arrays.asList("-hide_banner","-nostdin","-loglevel","error","-y","-filter_complex_threads","2"));
  if(preview){
   double where=times[Math.min(which,times.length-1)];
   cmd.addAll(Arrays.asList("-ss",num(Math.max(0,where-1/fps))));
   cut[0]=1;len=2;
  }else for(int i=0;i<n;i++)cut[i]=Math.max(1,Math.min(len-1,Math.round(times[i]*fps)));
  cmd.addAll(Arrays.asList("-threads","2","-i",movie));
  for(int i=1;i<=n;i++)cmd.addAll(Arrays.asList("-threads","2","-i",ad));
  List<String> filters=new ArrayList<>();
  // Trim the normalized stream on exact frame boundaries. Each ad is a complete
  // segment starting at PTS zero, with its own immutable copy of the last picture.
  // Never gate the overlay on a running frame counter or jump across timestamps.
  StringBuilder videoParts=new StringBuilder(),outputs=new StringBuilder();
  for(int i=0;i<=n;i++){
   outputs.append("[src").append(i).append("]");
   if(i<n)outputs.append("[still").append(i).append("]");
  }
  filters.add("[0:v:0]setpts=PTS-STARTPTS,fps="+rate+",scale="+w+":"+h+":flags=lanczos,setsar=1,format=yuv420p,tpad=stop_mode=clone:stop="+(int)Math.ceil(fps)+",trim=end_frame="+len+",setpts=N,split="+(2*n+1)+outputs);
  float k=p.scale(w,h,a.w,a.h);
  int aw=even(a.w*k),ah=even(a.h*k),x=Math.round((p.x*w-aw*.5f)/2)*2,y=Math.round((p.y*h-ah*.5f)/2)*2;
  String key=String.format(Locale.US,"0x%06X",p.key&0xffffff);
  StringBuilder parts=new StringBuilder(),split=new StringBuilder();
  for(int i=0;i<=n;i++)split.append("[m").append(i).append("]");
  filters.add(norm("[0:a:0]",m.audio)+",atrim=end_sample="+Math.round(len*48000/fps)+",asplit="+(n+1)+split);
  long start=0;
  for(int i=0;i<=n;i++){
   long end=i==n?len:cut[i];
   filters.add("[src"+i+"]trim=start_frame="+start+":end_frame="+end+",setpts=N[clip"+i+"]");
   videoParts.append("[clip").append(i).append("]");
   filters.add("[m"+i+"]atrim=start_sample="+Math.round(start*48000/fps)+":end_sample="+Math.round(end*48000/fps)+",asetpts=N/SR/TB[s"+i+"]");
   parts.append("[s").append(i).append("]");
   if(i==n)break;
   int j=i+1;
   filters.add("[still"+i+"]trim=start_frame="+(end-1)+":end_frame="+end+",setpts=0,format=rgb24,tpad=stop_mode=clone:stop="+(dur-1)+",setpts=N[hold"+i+"]");
   String color="format=rgba,colorkey="+key+":"+num(p.tolerance*.01)+":"+num(p.feather*.01);
   if(((p.key>>8)&255)>Math.max((p.key>>16)&255,p.key&255))color+=",despill=type=green:mix=0.45:green=-0.75";
   filters.add("["+j+":v:0]setpts=PTS-STARTPTS,"+a.skipBlanks+"tpad=stop_mode=clone:stop=1,fps=fps="+rate+":start_time=0"+",tpad=stop_mode=clone:stop="+dur+",trim=end_frame="+dur+",scale="+aw+":"+ah+":flags=bicubic,setsar=1,"+color+",format=rgba,setpts=N[ad"+i+"]");
   filters.add("[hold"+i+"][ad"+i+"]overlay=x="+x+":y="+y+":format=rgb:alpha=straight:shortest=1,format=yuv420p,setsar=1,setpts=N[insert"+i+"]");
   videoParts.append("[insert").append(i).append("]");
   filters.add(norm("["+j+":a:0]",a.audio)+",atrim=end_sample="+Math.round(dur*48000/fps)+",asetpts=N/SR/TB[a"+i+"]");
   parts.append("[a").append(i).append("]");start=end;
  }
  // concat uses microseconds. Restore an exact frame clock before H.264 encoding.
  filters.add(videoParts+"concat=n="+(2*n+1)+":v=1:a=0,settb=expr=1/"+rate+",setpts=N[vout]");
  filters.add(parts+"concat=n="+(2*n+1)+":v=0:a=1[aout]");
  long br=Math.max(2000000L,Math.min(80000000L,Math.round((double)w*h*fps*.205)));
  cmd.addAll(Arrays.asList("-filter_complex",String.join(";",filters),"-map","[vout]","-map","[aout]","-map_metadata","-1","-c:v",hw?"h264_mediacodec":"libopenh264","-pix_fmt",hw?"nv12":"yuv420p","-b:v",""+br,"-g",""+Math.round(fps*2),"-r",rate,"-c:a","aac","-b:a","192k","-ar","48000","-ac","2","-movflags","+faststart",out));
  return cmd.toArray(new String[0]);
 }
}
