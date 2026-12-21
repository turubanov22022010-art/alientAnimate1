package ru.adpause;
import android.content.Context;
import android.graphics.*;
import android.graphics.drawable.Drawable;
import android.view.View;
import android.widget.SeekBar;

// Single-weight glyphs at a 24-point design size. No dependency on emoji fonts.
final class Art extends Drawable {
 final String icon;
 final int size;
 final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
 Art(String type,int tint,int px){icon=type;size=px;p.setColor(tint);p.setStrokeCap(Paint.Cap.ROUND);p.setStrokeJoin(Paint.Join.ROUND);}
 @Override public int getIntrinsicWidth(){return size;}
 @Override public int getIntrinsicHeight(){return size;}
 @Override public int getOpacity(){return PixelFormat.TRANSLUCENT;}
 @Override public void setAlpha(int a){p.setAlpha(a);}
 @Override public void setColorFilter(ColorFilter f){p.setColorFilter(f);}
 void line(Canvas c,float x,float y,float a,float b){c.drawLine(x,y,a,b,p);}
 void path(Canvas c,float...xy){Path s=new Path();s.moveTo(xy[0],xy[1]);for(int i=2;i<xy.length;i+=2)s.lineTo(xy[i],xy[i+1]);c.drawPath(s,p);}
 @Override public void draw(Canvas c){
  Rect r=getBounds();c.save();c.translate(r.left,r.top);c.scale(r.width()/24f,r.height()/24f);
  p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(1.85f);
  switch(icon){
   case "info":c.drawCircle(12,12,9.4f,p);line(c,11,11,12,11);line(c,12,11,12,16.5f);line(c,10.5f,16.5f,13.5f,16.5f);p.setStyle(Paint.Style.FILL);c.drawCircle(12,7.3f,1.3f,p);break;
   case "add":line(c,4,12,20,12);line(c,12,4,12,20);break;
   case "close":line(c,6,6,18,18);line(c,6,18,18,6);break;
   case "forward":path(c,9,5,16,12,9,19);break;
   case "layers":path(c,2,8,12,2.7f,22,8,12,13,2,8);path(c,2.5f,12.4f,12,17.1f,21.5f,12.4f);path(c,2.5f,16.6f,12,21.4f,21.5f,16.6f);break;
   case "film":c.drawRoundRect(2,5,22,19,3,3,p);line(c,7,5,7,19);line(c,17,5,17,19);for(int y:new int[]{10,14}){line(c,2,y,7,y);line(c,17,y,22,y);}break;
   case "list":for(int y:new int[]{6,12,18}){line(c,8,y,21,y);p.setStyle(Paint.Style.FILL);c.drawCircle(3.5f,y,1.45f,p);p.setStyle(Paint.Style.STROKE);}break;
   case "play":p.setStyle(Paint.Style.FILL);Path s=new Path();s.moveTo(5,5);s.quadTo(5,1.7f,8,3.3f);s.lineTo(20,10.35f);s.quadTo(22.7f,12,20,13.65f);s.lineTo(8,20.7f);s.quadTo(5,22.3f,5,19);s.close();c.drawPath(s,p);break;
   case "export":path(c,3,13,3,18,3.6f,20,5,21,19,21,20.4f,20,21,18,21,13);path(c,6,8,12,2,18,8);line(c,12,2,12,15);break;
   case "lock":c.drawRoundRect(5,10,19,21,3,3,p);c.drawArc(8,2,16,10,180,180,false,p);line(c,8,6,8,10);line(c,16,6,16,10);line(c,12,14,12,17);break;
   case "swap":path(c,3,8,20,8,16,4);path(c,21,16,4,16,8,20);break;
   case "center":c.drawRoundRect(4.5f,4.5f,19.5f,19.5f,4,4,p);for(int i=0;i<4;i++){line(c,12,2,12,7);c.rotate(90,12,12);}p.setStyle(Paint.Style.FILL);c.drawCircle(12,12,1.65f,p);break;
   case "clock":c.drawCircle(12,12,9.55f,p);path(c,12,6,12,12,16,14);break;
   case "check":path(c,3,12,9,18,21,5);break;
   case "reset":c.drawArc(4,4,20,20,-133,273,false,p);path(c,5.8f,1.5f,5.8f,7,11,7);break;
   case "pipette":path(c,6,19,3,21,4,17,14,7,17,10,7,20,6,19);line(c,11,5,19,13);line(c,15,7,19,3);line(c,17,9,21,5);line(c,16,8,20,4);break;
   case "stop":p.setStyle(Paint.Style.FILL);c.drawRoundRect(5,5,19,19,3,3,p);break;
  }
  c.restore();
 }
}

// A diagram of the two rules, or the actual positions in the selected file.
final class Track extends View {
 final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
 final float unit;
 final int color,rail;
 final boolean twice;
 Track(Context ctx,boolean two,int accent,int back){
  super(ctx);unit=getResources().getDisplayMetrics().density;twice=two;color=accent;rail=back;
  setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
 }
 @Override protected void onDraw(Canvas c){
  float w=getWidth(),mid=getHeight()/2f,d=unit;
  p.setColor(rail);c.drawRoundRect(0,mid-3*d,w,mid+3*d,3*d,3*d,p);
  for(int j=1;j<=(twice?2:1);j++){
   float x=w*j/(twice?3f:2f);p.setColor(color);
   c.drawRoundRect(x-9*d,mid-8*d,x+9*d,mid+8*d,5*d,5*d,p);
   p.setColor(Color.WHITE);
   for(int sign:new int[]{-1,1})c.drawRoundRect(x+sign*2*d-d*.85f,mid-3.5f*d,x+sign*2*d+d*.85f,mid+3.5f*d,d,d,p);
  }
 }
}

final class FineSlider extends SeekBar {
 final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
 final float d;
 final int active,rest;
 FineSlider(Context c,int on,int off){
  super(c);d=getResources().getDisplayMetrics().density;active=on;rest=off;
  setThumb(null);setProgressDrawable(null);setBackground(null);setPadding(Math.round(15*d),0,Math.round(15*d),0);
  setLayerType(LAYER_TYPE_SOFTWARE,null);
 }
 @Override protected synchronized void onDraw(Canvas c){
  float y=getHeight()/2f,x0=getPaddingLeft(),x1=getWidth()-getPaddingRight();
  float x=x0+(x1-x0)*(getProgress()-getMin())/(getMax()-getMin());
  p.setColor(rest);c.drawRoundRect(x0-10*d,y-2.4f*d,x1+10*d,y+2.4f*d,3*d,3*d,p);
  p.setColor(active);c.drawRoundRect(x0-10*d,y-2.4f*d,x,y+2.4f*d,3*d,3*d,p);
  p.setShadowLayer(4*d,0,1.6f*d,0x52313d51);p.setColor(Color.WHITE);
  c.drawCircle(x,y,12*d,p);p.clearShadowLayer();
 }
 @Override public synchronized void setProgress(int v){super.setProgress(v);invalidate();}
 @Override public boolean onTouchEvent(android.view.MotionEvent e){boolean b=super.onTouchEvent(e);invalidate();return b;}
}
