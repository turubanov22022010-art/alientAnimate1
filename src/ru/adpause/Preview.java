package ru.adpause;
import android.content.Context;
import android.graphics.*;
import android.view.*;


class Preview extends View {
 Bitmap base,source,keyed,backdrop,previous;
 boolean picking=false,drag;
 float lastX,lastY;
 final Paint pen=new Paint(Paint.ANTI_ALIAS_FLAG|Paint.FILTER_BITMAP_FLAG);
 final RectF sheet=new RectF(),ad=new RectF();
 final Engine.Layout pos=Render.pos;
 final float dp;
 final ScaleGestureDetector pinch;
 Runnable change;
 Preview(Context c){
  super(c);dp=getResources().getDisplayMetrics().density;
  pinch=new ScaleGestureDetector(c,new ScaleGestureDetector.SimpleOnScaleGestureListener(){
   @Override public boolean onScale(ScaleGestureDetector d){
    pos.zoom=Math.max(.08f,Math.min(3f,pos.zoom*d.getScaleFactor()));adjust();return true;
   }
  });
  setContentDescription("Кадр вставки. Передвигайте рекламу пальцем и масштабируйте двумя.");
 }
 void adjust(){invalidate();if(change!=null)change.run();}
 void setAd(Bitmap b){source=b;picking=false;key();}
 void key(){
  if(source==null){keyed=null;invalidate();return;}
  int w=source.getWidth(),h=source.getHeight();
  int[] a=new int[w*h];source.getPixels(a,0,w,0,0,w,h);
  int kr=Color.red(pos.key),kg=Color.green(pos.key),kb=Color.blue(pos.key);
  for(int i=0;i<a.length;i++){
   int c=a[i],r=Color.red(c),g=Color.green(c),b=Color.blue(c);
   int dr=r-kr,dg=g-kg,db=b-kb;
   double d=Math.sqrt(dr*dr+dg*dg+db*db)/441.672956;
   int alpha=(int)Math.max(0,Math.min(255,(d*100-pos.tolerance)*255/Math.max(1,pos.feather)));
   if(kg>Math.max(kr,kb))g-=Math.max(0,g-(r*.55+b*.45))*.75;
   a[i]=Color.argb(alpha,r,g,b);
  }
  keyed=Bitmap.createBitmap(a,w,h,Bitmap.Config.ARGB_8888);invalidate();
 }
 @Override protected void onDraw(Canvas c){
  int w=getWidth(),h=getHeight();pen.setStyle(Paint.Style.FILL);
  c.drawColor(0xff141923);
  if(base!=previous){
   previous=base;backdrop=base==null?null:Bitmap.createScaledBitmap(base,9,9,true);
  }
  if(backdrop!=null){
   pen.setColor(Color.WHITE);c.drawBitmap(backdrop,null,new RectF(-dp*6,-dp*6,w+dp*6,h+dp*6),pen);
   c.drawColor(0xb5070e1e);
  }
  if(base==null&&source==null)return;
  float ratio=base==null?9f/16:base.getWidth()/(float)base.getHeight();
  float ww=Math.min(w-8*dp,(h-8*dp)*ratio),hh=ww/ratio;
  sheet.set((w-ww)*.5f,(h-hh)*.5f,(w+ww)*.5f,(h+hh)*.5f);
  pen.setColor(0xff252830);c.drawRect(sheet,pen);if(base!=null)c.drawBitmap(base,null,sheet,pen);
  if(source==null)return;
  float k=pos.zoom*Math.min(ww/source.getWidth(),hh/source.getHeight());
  float aw=k*source.getWidth(),ah=k*source.getHeight(),x=sheet.left+ww*pos.x,y=sheet.top+hh*pos.y;
  ad.set(x-aw/2,y-ah/2,x+aw/2,y+ah/2);
  if(picking){
   float z=Math.min((w-12*dp)/source.getWidth(),(h-12*dp)/source.getHeight());
   float pw=source.getWidth()*z,ph=source.getHeight()*z;ad.set((w-pw)/2,(h-ph)/2,(w+pw)/2,(h+ph)/2);c.drawColor(0xff080a0d);c.drawBitmap(source,null,ad,pen);return;
  }
  c.save();c.clipRect(sheet);if(keyed!=null)c.drawBitmap(keyed,null,ad,pen);
  if(drag){
   pen.setStrokeWidth(dp);pen.setColor(0xbbffffff);
   c.drawLine(w/2,0,w/2,h,pen);c.drawLine(0,h/2,w,h/2,pen);
  }
  c.restore();pen.setStyle(Paint.Style.STROKE);pen.setStrokeWidth(dp*1.35f);pen.setColor(0xddffffff);
  c.save();c.clipRect(sheet.left-dp*5,sheet.top-dp*5,sheet.right+dp*5,sheet.bottom+dp*5);
  c.drawRect(ad,pen);pen.setStyle(Paint.Style.FILL);
  for(float xx:new float[]{ad.left,ad.right})for(float yy:new float[]{ad.top,ad.bottom}){pen.setColor(0xff116ff4);c.drawCircle(xx,yy,4*dp,pen);pen.setColor(0xffffffff);c.drawCircle(xx,yy,2.7f*dp,pen);}
  c.restore();
 }
 @Override public boolean onTouchEvent(MotionEvent e){
  if(source==null||Render.running||Render.busy)return false;
  float x=e.getX(),y=e.getY();int what=e.getActionMasked();
  if(picking){
   if(what==MotionEvent.ACTION_DOWN&&ad.contains(x,y)){
    pos.key=source.getPixel(Math.min(source.getWidth()-1,(int)((x-ad.left)*source.getWidth()/ad.width())),Math.min(source.getHeight()-1,(int)((y-ad.top)*source.getHeight()/ad.height())))&0xffffff;
    pos.tolerance=15;picking=false;key();adjust();
   }
   return true;
  }
  pinch.onTouchEvent(e);
  if(what==MotionEvent.ACTION_DOWN){getParent().requestDisallowInterceptTouchEvent(true);drag=true;}
  if(what==MotionEvent.ACTION_MOVE&&e.getPointerCount()==1&&drag){
   pos.x=Math.min(1,Math.max(0,pos.x+(x-lastX)/sheet.width()));
   pos.y=Math.min(1,Math.max(0,pos.y+(y-lastY)/sheet.height()));adjust();
  }
  if(what==MotionEvent.ACTION_POINTER_UP){int j=e.getActionIndex()==0?1:0;x=e.getX(j);y=e.getY(j);}
  if(what==MotionEvent.ACTION_UP||what==MotionEvent.ACTION_CANCEL){drag=false;adjust();}
  lastX=x;lastY=y;return true;
 }
}
