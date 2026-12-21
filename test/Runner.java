import ru.adpause.Engine;
import java.util.*;
public class Runner{
 public static void main(String[] args)throws Exception{
  Engine.Clip m=new Engine.Clip(Integer.parseInt(args[3]),Integer.parseInt(args[4]),Double.parseDouble(args[5]),Double.parseDouble(args[6]),Boolean.parseBoolean(args[7]));
  Engine.Clip a=new Engine.Clip(160,120,1.5,20,Boolean.parseBoolean(args[8]));
  Engine.Layout p=new Engine.Layout();p.zoom=.5f;p.x=.72f;p.y=.65f;
  if(args.length>10){
   java.io.File raw=new java.io.File(args[10]);
   List<String> probe=new ArrayList<>();probe.add("ffmpeg");probe.addAll(Arrays.asList(Engine.matteArgs(args[1],raw.toString(),p)));
   if(new ProcessBuilder(probe).inheritIO().start().waitFor()!=0)throw new java.io.IOException("matte failed");
   a.skipBlanks=Engine.blankFilter(raw);raw.delete();
   if(Boolean.parseBoolean(args[11])!=!a.skipBlanks.isEmpty())throw new AssertionError("Unexpected blank detection: "+a.skipBlanks);
  }
  List<String> v=new ArrayList<>();v.add("ffmpeg");v.addAll(Arrays.asList(Engine.args(args[0],args[1],args[2],m,a,p,Boolean.parseBoolean(args[9]),false,1)));v.set(v.indexOf("libopenh264"),"libx264");v.add(1,"-nostats");
  System.exit(new ProcessBuilder(v).inheritIO().start().waitFor());
 }
}
