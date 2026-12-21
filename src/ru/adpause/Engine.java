package ru.adpause;
import java.util.*;

public final class Engine {
 public static final class Clip {
  public int w,h;
  public double sec,fps;
  public boolean audio;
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
  long frames=len+n*dur;
  List<String> filters=new ArrayList<>();
  String shift="N";
  for(long f:cut)shift+="+gte(N\\,"+f+")*"+dur;
  // Jump the presentation clock, then fill every hole with the last picture.
  filters.add("[0:v:0]setpts=PTS-STARTPTS,fps="+rate+",scale="+w+":"+h+":flags=lanczos,setsar=1,format=yuv420p,setpts="+shift+",fps="+rate+",tpad=stop_mode=clone:stop="+(int)Math.ceil(fps)+",trim=end_frame="+frames+",setpts=N[v0]");
  float k=p.scale(w,h,a.w,a.h);
  int aw=even(a.w*k),ah=even(a.h*k),x=Math.round((p.x*w-aw*.5f)/2)*2,y=Math.round((p.y*h-ah*.5f)/2)*2;
  String key=String.format(Locale.US,"0x%06X",p.key&0xffffff);
  StringBuilder parts=new StringBuilder(),split=new StringBuilder();
  for(int i=0;i<=n;i++)split.append("[m").append(i).append("]");
  filters.add(norm("[0:a:0]",m.audio)+",atrim=end_sample="+Math.round(len*48000/fps)+",asplit="+(n+1)+split);
  long start=0;
  for(int i=0;i<=n;i++){
   long end=i==n?len:cut[i];
   filters.add("[m"+i+"]atrim=start_sample="+Math.round(start*48000/fps)+":end_sample="+Math.round(end*48000/fps)+",asetpts=N/SR/TB[s"+i+"]");
   parts.append("[s").append(i).append("]");
   if(i==n)break;
   int j=i+1;long offset=end+i*dur;
   String color="format=rgba,colorkey="+key+":"+num(p.tolerance*.01)+":"+num(p.feather*.01);
   if(((p.key>>8)&255)>Math.max((p.key>>16)&255,p.key&255))color+=",despill=type=green:mix=0.45:green=-0.75";
   filters.add("["+j+":v:0]setpts=PTS-STARTPTS,fps="+rate+",tpad=stop_mode=clone:stop_duration="+num(a.sec)+",trim=end_frame="+dur+",scale="+aw+":"+ah+":flags=bicubic,setsar=1,"+color+",format=yuva420p,setpts=N+"+offset+"[ad"+i+"]");
   filters.add("[v"+i+"][ad"+i+"]overlay=x="+x+":y="+y+":eof_action=repeat:enable='between(n,"+offset+","+(offset+dur-1)+")'[v"+j+"]");
   filters.add(norm("["+j+":a:0]",a.audio)+",atrim=end_sample="+Math.round(dur*48000/fps)+",asetpts=N/SR/TB[a"+i+"]");
   parts.append("[a").append(i).append("]");start=end;
  }
  filters.add(parts+"concat=n="+(2*n+1)+":v=0:a=1[aout]");
  long br=Math.max(2000000L,Math.min(80000000L,Math.round((double)w*h*fps*.205)));
  cmd.addAll(Arrays.asList("-filter_complex",String.join(";",filters),"-map","[v"+n+"]","-map","[aout]","-map_metadata","-1","-c:v",hw?"h264_mediacodec":"libopenh264","-pix_fmt",hw?"nv12":"yuv420p","-b:v",""+br,"-g",""+Math.round(fps*2),"-r",rate,"-c:a","aac","-b:a","192k","-ar","48000","-ac","2","-movflags","+faststart",out));
  return cmd.toArray(new String[0]);
 }
}
