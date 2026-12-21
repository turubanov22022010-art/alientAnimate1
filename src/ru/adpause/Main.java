package ru.adpause;
import android.app.*;
import android.content.*;
import android.content.res.*;
import android.graphics.*;
import android.graphics.drawable.*;
import android.media.MediaMetadataRetriever;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.widget.*;
import java.util.ArrayList;
import java.util.Locale;
import java.io.*;
import static ru.adpause.Render.*;

public class Main extends Activity {
 static final int PAPER=0xffffffff;
 boolean dark;
 int ink,card,blue,muted,ground,glass,low,rail,rule,secondary,selectedTab,err;
 final Handler main=new Handler(Looper.getMainLooper());
 SharedPreferences prefs;
 LinearLayout column,bar,videoRow,adRow,settings,guideBox,adPicker,how,identity;
 ScrollView scroll;
 FrameLayout stage;
 TextView adName,videoName,count,stamp,putAd,add,export,watch,selectColor,drop,open,progress,errors,zoomN,tolN,featherN,frameN,guide,adTitle,adIcon,privacy,videoDuration;
 ProgressBar meter;
 SeekBar zoom,tol,feather,frame;
 Preview preview;
 boolean wasBusy;
 long mainMs=0,adMs=0;
 int generation,adGeneration,page;
 ArrayList<View> controls=new ArrayList<>();
 LinearLayout[] panes=new LinearLayout[3];
 TextView[] tabs=new TextView[3];
 void palette(){
  dark=(getResources().getConfiguration().uiMode&Configuration.UI_MODE_NIGHT_MASK)==Configuration.UI_MODE_NIGHT_YES;
  ink=dark?0xfff6f7ff:0xff131826;muted=dark?0xffadb2c1:0xff656e81;blue=dark?0xff65adff:0xff065fdc;
  card=dark?0xff1d1f28:PAPER;ground=dark?0xff0d0e13:0xfff2f4f9;
  glass=dark?0xff2a2d37:0xffeaf2ff;low=dark?0xff13151c:0xffedeff5;
  rail=dark?0xff404452:0xffdfe4ed;rule=dark?0xff333743:0xffe7eaf0;secondary=dark?0xff232630:0xfff8faff;
  selectedTab=dark?0xff434752:PAPER;err=dark?0xffff908d:0xffc42d28;
 }
 int dp(int u){return Math.round(getResources().getDisplayMetrics().density*u);}
 GradientDrawable bg(int color,int r){GradientDrawable b=new GradientDrawable();b.setColor(color);b.setCornerRadius(dp(r));return b;}
 GradientDrawable grad(int a,int b,int r){
  GradientDrawable g=new GradientDrawable(GradientDrawable.Orientation.TL_BR,new int[]{a,b});g.setCornerRadius(dp(r));return g;
 }
 LinearLayout box(int direction){LinearLayout b=new LinearLayout(this);b.setOrientation(direction);b.setGravity(Gravity.CENTER_VERTICAL);return b;}
 LinearLayout row(){return box(LinearLayout.HORIZONTAL);}
 LinearLayout stack(){return box(LinearLayout.VERTICAL);}
 TextView text(String s,int size,int fg,boolean bold){
  TextView v=new TextView(this);v.setText(s);v.setTextColor(fg);v.setTextSize(size);v.setGravity(Gravity.CENTER_VERTICAL);
  v.setTypeface(Typeface.create(Typeface.SANS_SERIF,bold?600:400,false));v.setIncludeFontPadding(false);v.setLetterSpacing(size>19?-.035f:-.01f);
  return v;
 }
 TextView lineText(String s,int size,int fg,boolean bold){
  TextView v=text(s,size,fg,bold);v.setSingleLine(true);v.setEllipsize(android.text.TextUtils.TruncateAt.MIDDLE);return v;
 }
 void addView(LinearLayout b,View v,int h,int top){LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(-1,h<0?-2:dp(h));lp.topMargin=dp(top);b.addView(v,lp);}
 void line(View v,int top){addView(column,v,-1,top);}
 void fill(LinearLayout b,View v,float f,int gap){LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(0,-2,f);lp.leftMargin=dp(gap);b.addView(v,lp);}
 void fixed(LinearLayout b,View v,int w,int h,int gap){LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(dp(w),dp(h));lp.leftMargin=dp(gap);b.addView(v,lp);}
 void inset(View v,int x,int y){v.setPadding(dp(x),dp(y),dp(x),dp(y));}
 void pad(View v,int l,int t,int r,int b){v.setPadding(dp(l),dp(t),dp(r),dp(b));}
 void message(String s){Toast.makeText(this,s,Toast.LENGTH_LONG).show();}
 void active(View v,boolean yes){v.setEnabled(yes);v.setAlpha(yes?1:.48f);}
 void tap(View v,View.OnClickListener act){
  v.setOnClickListener(act);v.setFocusable(true);
  v.setOnTouchListener((w,e)->{
   float k=e.getActionMasked()==MotionEvent.ACTION_DOWN?.968f:1;
   if(e.getActionMasked()!=MotionEvent.ACTION_MOVE)w.animate().scaleX(k).scaleY(k).setDuration(k==1?160:85).start();
   return false;
  });
 }
 void action(View v,View.OnClickListener act){tap(v,act);controls.add(v);}
 TextView btn(String s,int color,int fg,View.OnClickListener act){
  TextView t=text(s,15,fg,true);t.setBackground(bg(color,24));t.setGravity(Gravity.CENTER);t.setMinHeight(dp(44));inset(t,12,4);action(t,act);return t;
 }
 void glyph(TextView t,String key,int tone,int size){
  t.setCompoundDrawablesWithIntrinsicBounds(key==null?null:new Art(key,tone,dp(size)),null,null,null);
  t.setCompoundDrawablePadding(t.length()>0?dp(6):0);
 }
 TextView symbol(String key,int size,int color){
  TextView v=text("",1,color,false);v.setGravity(Gravity.CENTER);
  v.setBackground(new Art(key,color,dp(size)));v.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);return v;
 }
 TextView round(String key,String hint,int back,int tone,int size,View.OnClickListener act){
  TextView t=btn("",back,tone,act);t.setContentDescription(hint);inset(t,(44-size)/2,0);glyph(t,key,tone,size);return t;
 }
 void card(View v,int rad){v.setBackground(bg(card,rad));v.setElevation(dp(1));v.setOutlineAmbientShadowColor(0x30173361);v.setOutlineSpotShadowColor(0x36173361);}
 void divider(LinearLayout parent,int edge){
  View v=new View(this);v.setBackgroundColor(rule);LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,Math.max(1,dp(1)/2));p.leftMargin=p.rightMargin=dp(edge);parent.addView(v,p);
 }
 TextView badge(String kind,int from,int to){
  TextView t=text("",1,PAPER,false);t.setBackground(grad(from,to,13));t.setGravity(Gravity.CENTER_VERTICAL);inset(t,9,0);glyph(t,kind,PAPER,22);return t;
 }
 SeekBar slider(LinearLayout group,String name,int min,int max,int value,int type){
  LinearLayout b=row();TextView n=text("",15,blue,true);n.setFontFeatureSettings("tnum");fill(b,text(name,15,ink,true),1,0);b.addView(n);addView(group,b,-1,14);
  SeekBar s=new FineSlider(this,blue,rail);s.setMin(min);s.setMax(max);s.setProgress(value);s.setContentDescription(name);addView(group,s,44,1);controls.add(s);
  if(type==0)zoomN=n;if(type==1)tolN=n;if(type==2)featherN=n;if(type==3)frameN=n;
  s.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener(){
   public void onStartTrackingTouch(SeekBar s){}
   public void onStopTrackingTouch(SeekBar s){if(type==3)loadAdFrame();}
   public void onProgressChanged(SeekBar s,int i,boolean user){
    if(!user)return;
    if(type==0)pos.zoom=i*.01f;
    if(type==1)pos.tolerance=i;
    if(type==2)pos.feather=i;
    if(type==3){n.setText(marker(adMs*i/100));return;}
    if(type==1||type==2){main.removeCallbacks(applyKey);main.postDelayed(applyKey,45);}
    sync();
   }
  });return s;
 }
 final Runnable applyKey=()->preview.key();
 String clock(long millis){return String.format(Locale.US,"%d:%02d",millis/60000,(millis/1000)%60);}
 String marker(long millis){return clock(millis)+(millis%1000>=100?","+((millis/100)%10):"");}
 void sync(){
  zoom.setProgress(Math.round(pos.zoom*100));zoomN.setText(zoom.getProgress()+" %");tol.setProgress(pos.tolerance);tolN.setText(pos.tolerance+" %");feather.setProgress(pos.feather);featherN.setText(pos.feather+" %");
  selectColor.setText(preview.picking?"Отменить":"Пипетка");
  GradientDrawable sample=bg(pos.key|0xff000000,14);sample.setStroke(dp(1),0x241d334d);drop.setBackground(sample);
  guide.setText(preview.picking?"Коснитесь фона на кадре рекламы":"Двигайте и масштабируйте рекламу пальцами");
  preview.invalidate();
  prefs.edit().putFloat("x",pos.x).putFloat("y",pos.y).putFloat("z",pos.zoom).putInt("k",pos.key).putInt("t",pos.tolerance).putInt("f",pos.feather).apply();
 }
 @Override public void onCreate(Bundle b){
  super.onCreate(b);palette();
  prefs=getSharedPreferences("project",0);
  pos.x=prefs.getFloat("x",.5f);pos.y=prefs.getFloat("y",.5f);pos.zoom=prefs.getFloat("z",1);
  pos.key=prefs.getInt("k",0x00ff00);pos.tolerance=prefs.getInt("t",29);pos.feather=prefs.getInt("f",7);
  LinearLayout root=stack();root.setGravity(Gravity.TOP);root.setBackgroundColor(ground);
  if(Build.VERSION.SDK_INT>=30){
   getWindow().setDecorFitsSystemWindows(false);
   root.setOnApplyWindowInsetsListener((v,in)->{Insets z=in.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout());v.setPadding(z.left,z.top,z.right,z.bottom);return in;});
  }
  scroll=new ScrollView(this);scroll.setFillViewport(true);scroll.setVerticalScrollBarEnabled(false);
  column=stack();column.setGravity(Gravity.TOP);pad(column,17,14,17,22);scroll.addView(column);
  root.addView(scroll,new LinearLayout.LayoutParams(-1,0,1));
  header();buildStage();buildAd();buildSettings();aboutRules();buildDock(root);
  setContentView(root);sync();refresh();
  if(!wasBusy){loadMain();loadAdFrame();}
 }
 void softwareClip(View v,Canvas c,int r){
  if(c.isHardwareAccelerated())return;
  Path path=new Path();path.addRoundRect(0,0,v.getWidth(),v.getHeight(),dp(r),dp(r),Path.Direction.CW);c.clipPath(path);
 }
 void header(){
  LinearLayout head=row();ImageView logo=new ImageView(this){@Override protected void onDraw(Canvas c){softwareClip(this,c,10);super.onDraw(c);}};logo.setImageResource(R.drawable.mark);logo.setBackground(bg(blue,10));logo.setClipToOutline(true);fixed(head,logo,36,36,1);
  TextView title=lineText("AdPause",27,ink,true);title.setTypeface(Typeface.create(Typeface.SANS_SERIF,750,false));title.setAutoSizeTextTypeUniformWithConfiguration(17,27,1,2);
  fill(head,title,1,10);
  add=round("add","Добавить видео",card,blue,22,v->choose(1));fixed(head,add,44,44,6);
  fixed(head,round("info","Как пользоваться",card,blue,22,v->help()),44,44,8);line(head,0);
  videoRow=row();videoName=lineText("",14,ink,true);videoDuration=text("",13,muted,false);count=btn("",glass,blue,v->files());
  count.setContentDescription("Очередь видео");inset(count,12,2);
  fill(videoRow,videoName,1,2);videoRow.addView(videoDuration);videoRow.addView(count);pad(videoDuration,8,2,10,2);action(videoRow,v->files());line(videoRow,8);
 }
 void buildStage(){
  stage=new FrameLayout(this){@Override protected void dispatchDraw(Canvas c){softwareClip(this,c,26);super.dispatchDraw(c);}};stage.setBackground(bg(0xff0c1222,26));stage.setClipToOutline(true);
  preview=new Preview(this);preview.change=this::sync;stage.addView(preview,new FrameLayout.LayoutParams(-1,-1));
  identity=stack();identity.setGravity(Gravity.CENTER);identity.setBackground(grad(0x00062583,0x4200187c,26));pad(identity,6,0,6,12);
  ImageView art=new ImageView(this);art.setScaleType(ImageView.ScaleType.CENTER_CROP);art.setImageResource(R.drawable.swell);identity.setTag(art);
  stage.addView(art,new FrameLayout.LayoutParams(-1,-1));
  TextView plus=text("",1,PAPER,false);GradientDrawable lens=grad(0x77eef9ff,0x24b0ccff,36);lens.setStroke(dp(1),0xaaffffff);plus.setBackground(lens);inset(plus,15,0);plus.setGravity(Gravity.CENTER);glyph(plus,"add",PAPER,32);fixed(identity,plus,62,62,0);
  TextView hero=text("Добавить видео",22,PAPER,true);hero.setGravity(Gravity.CENTER);addView(identity,hero,-1,13);
  TextView tip=text("Выберите один или несколько",14,0xffeef5ff,false);tip.setGravity(Gravity.CENTER);addView(identity,tip,-1,5);
  action(identity,v->choose(1));stage.addView(identity,new FrameLayout.LayoutParams(-1,-1));addView(column,stage,240,13);
  guide=text("",13,muted,false);guide.setGravity(Gravity.CENTER);line(guide,8);
 }
 void buildAd(){
  adRow=row();card(adRow,21);inset(adRow,14,13);
  adIcon=badge("layers",0xff31cbb6,0xff00857c);fixed(adRow,adIcon,40,40,0);
  LinearLayout labels=stack();adTitle=text("Рекламный ролик",16,ink,true);adName=lineText("",13,muted,false);
  addView(labels,adTitle,-1,0);addView(labels,adName,-1,4);fill(adRow,labels,1,12);
  putAd=round("add","Выбрать рекламу",glass,blue,20,v->choose(2));fixed(adRow,putAd,44,44,6);
  action(adRow,v->choose(2));line(adRow,13);
 }
 void showTab(int index){
  page=index;preview.picking=false;sync();
  for(int j=0;j<3;j++){
   boolean current=j==index;
   panes[j].setVisibility(current?View.VISIBLE:View.GONE);tabs[j].setSelected(current);
   tabs[j].setTextColor(current?ink:muted);tabs[j].setBackground(bg(current?selectedTab:Color.TRANSPARENT,13));tabs[j].setElevation(dp(current?2:0));
  }
  if(settings.isShown()){panes[index].setAlpha(.75f);panes[index].animate().alpha(1).setDuration(150).start();}
 }
 void buildSettings(){
  settings=stack();card(settings,22);pad(settings,13,13,13,12);line(settings,12);
  LinearLayout seg=row();seg.setBackground(bg(low,15));inset(seg,3,3);addView(settings,seg,-1,0);
  String[] names={"Положение","Фон","Кадр"};
  for(int i=0;i<3;i++){
   final int id=i;
   tabs[i]=btn(names[i],0,ink,v->showTab(id));tabs[i].setMinHeight(dp(38));tabs[i].setTextSize(getResources().getConfiguration().screenWidthDp<350?13:14);inset(tabs[i],3,3);fill(seg,tabs[i],i==0?1.32f:1,0);
   panes[i]=stack();inset(panes[i],3,0);addView(settings,panes[i],-1,0);
  }
  zoom=slider(panes[0],"Размер рекламы",8,300,100,0);
  LinearLayout flow=row();TextView center=btn("В центр",glass,blue,v->{pos.x=pos.y=.5f;pos.zoom=1;sync();});glyph(center,"center",blue,18);inset(center,8,1);
  stamp=btn("",low,ink,v->{if(mainMs>80000){which=1-which;loadMain();}else message("Реклама ставится в середину видео");});
  stamp.setTextSize(13);inset(stamp,4,0);stamp.setContentDescription("Момент вставки. Нажмите для переключения.");
  fill(flow,stamp,1.24f,0);fill(flow,center,1,8);addView(panes[0],flow,-1,1);
  LinearLayout chroma=row();drop=text("",1,blue,false);fixed(chroma,drop,24,24,1);fill(chroma,text("Цвет фона",15,ink,true),1,8);
  selectColor=btn("Пипетка",glass,blue,v->{if(preview.source==null){message("Сначала выберите рекламу");return;}preview.picking=!preview.picking;sync();scroll.smoothScrollTo(0,Math.max(0,stage.getTop()-dp(20)));});
  glyph(selectColor,"pipette",blue,18);chroma.addView(selectColor);addView(panes[1],chroma,-1,12);
  tol=slider(panes[1],"Удаление фона",1,65,29,1);feather=slider(panes[1],"Мягкость краёв",1,30,7,2);
  TextView reset=btn("Сбросить цвет и края",glass,blue,v->{pos.key=0x00ff00;pos.tolerance=29;pos.feather=7;preview.picking=false;preview.key();sync();});glyph(reset,"reset",blue,17);addView(panes[1],reset,-1,0);
  frame=slider(panes[2],"Кадр рекламы",0,99,15,3);addView(panes[2],text("Для настройки фона и положения. В ролик попадёт вся реклама.",13,muted,false),-1,2);
  addView(settings,new View(this),10,0);divider(settings,3);
  Switch software=new Switch(this);software.setText("Совместимый экспорт");software.setTextColor(ink);software.setTextSize(15);
  software.setMinHeight(dp(46));software.setSwitchPadding(dp(8));inset(software,4,0);
  software.setChecked(prefs.getBoolean("software",false));
  software.setOnCheckedChangeListener((b,on)->prefs.edit().putBoolean("software",on).apply());
  addView(settings,software,-1,4);controls.add(software);
  TextView info=text("Если MP4 мигает, включите этот режим. Экспорт без ускорения займёт больше времени.",13,muted,false);
  inset(info,4,2);addView(settings,info,-1,0);
  showTab(0);
 }
 void timing(LinearLayout group,boolean two){
  LinearLayout b=row();fill(b,text(two?"Дольше 1:20":"До 1:20 включительно",15,ink,true),1,0);
  b.addView(text(two?"0:30 и 1:00":"Середина",14,blue,true));addView(group,b,-1,15);
  addView(group,new Track(this,two,0xff2077ff,rail),26,6);
 }
 void aboutRules(){
  how=stack();line(how,22);
  TextView t=text("Автоматические вставки",19,ink,true);pad(t,3,0,0,0);addView(how,t,-1,0);
  LinearLayout group=stack();card(group,21);pad(group,17,1,17,11);addView(how,group,-1,11);
  timing(group,false);addView(group,new View(this),10,0);divider(group,0);timing(group,true);
  TextView sub=text("На время рекламы изображение и звук основного ролика встают на паузу.",14,muted,false);
  sub.setLineSpacing(0,1.12f);pad(sub,5,0,5,0);addView(how,sub,-1,10);
  LinearLayout lock=row();lock.setGravity(Gravity.CENTER);
  fixed(lock,symbol("lock",15,muted),15,15,0);privacy=text("Видео остаются на устройстве",13,muted,false);pad(privacy,6,0,0,0);lock.addView(privacy);addView(how,lock,-1,22);
  open=btn("Открыть последнее видео",card,blue,v->{if(last!=null)try{startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(last,"video/mp4").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));}catch(Exception e){message("Откройте Movies/AdPause в галерее");}});line(open,12);
  errors=text("",13,err,false);errors.setTextIsSelectable(true);line(errors,8);
 }
 void buildDock(LinearLayout root){
  bar=stack();bar.setBackgroundColor(ground);inset(bar,17,10);
  progress=lineText("",13,muted,false);progress.setGravity(Gravity.CENTER);addView(bar,progress,-1,0);
  meter=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);addView(bar,meter,6,5);
  LinearLayout actions=row();
  watch=round("play","Предпросмотр со звуком",card,blue,22,v->start(true));inset(watch,16,0);card(watch,27);
  export=btn("Экспорт",blue,PAPER,v->{if(running){cancel=true;status="Остановка…";com.arthenica.ffmpegkit.FFmpegKit.cancel();}else start(false);});
  export.setMinHeight(dp(54));export.setTextSize(17);controls.remove(export);
  fixed(actions,watch,54,54,0);fill(actions,export,1,10);addView(bar,actions,-1,8);root.addView(bar,new LinearLayout.LayoutParams(-1,-2));
 }
 Dialog panel(String title,LinearLayout content){
  Dialog d=new Dialog(this);d.requestWindowFeature(Window.FEATURE_NO_TITLE);
  LinearLayout shell=stack();shell.setBackground(bg(card,28));pad(shell,18,8,18,18);
  View grip=new View(this);grip.setBackground(bg(rail,4));LinearLayout.LayoutParams g=new LinearLayout.LayoutParams(dp(42),dp(5));g.gravity=Gravity.CENTER_HORIZONTAL;shell.addView(grip,g);
  LinearLayout h=row();fill(h,text(title,22,ink,true),1,0);
  TextView close=round("close","Закрыть",low,muted,20,v->d.dismiss());controls.remove(close);fixed(h,close,44,44,5);addView(shell,h,-1,12);
  ScrollView s=new ScrollView(this);s.addView(content);addView(shell,s,-1,8);
  d.setContentView(shell);Window w=d.getWindow();w.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));w.setGravity(Gravity.BOTTOM);w.setDimAmount(.32f);w.setWindowAnimations(android.R.style.Animation_InputMethod);
  d.setCanceledOnTouchOutside(true);d.show();
  int width=Math.min(dp(540),getResources().getDisplayMetrics().widthPixels-dp(18));int limit=Math.min(dp(640),(int)(getResources().getDisplayMetrics().heightPixels*.77));
  shell.measure(View.MeasureSpec.makeMeasureSpec(width,View.MeasureSpec.EXACTLY),View.MeasureSpec.makeMeasureSpec(limit,View.MeasureSpec.AT_MOST));
  w.setLayout(width,Math.min(limit,shell.getMeasuredHeight()));return d;
 }
 void help(){
  LinearLayout b=stack();
  String[] titles={"Добавьте видео","Наложите рекламу","Проверьте и сохраните"};
  String[] tips={"Можно выбрать несколько файлов. Кнопка со списком открывает очередь. Нажмите на ролик, чтобы увидеть его в редакторе.",
    "Укажите ролик на зелёном фоне. Перемещайте его пальцем. Настройки общие для всей очереди. Во вкладке «Фон» можно уточнить цвет пипеткой.",
    "Кнопка воспроизведения покажет одну вставку со звуком. Экспорт сохранит отдельный MP4 для каждого файла в Movies/AdPause."};
  for(int i=0;i<3;i++){addView(b,text(titles[i],17,ink,true),-1,12);TextView tip=text(tips[i],15,muted,false);tip.setLineSpacing(0,1.12f);addView(b,tip,-1,6);}
  timing(b,false);timing(b,true);
  addView(b,text("Время считается по исходнику. Картинка и звук встают на паузу. Для длинного видео нажмите на время в редакторе, чтобы сменить кадр вставки.",14,muted,false),-1,8);
  addView(b,text("AdPause 1.2   ·   FFmpegKit 6.1.1   ·   GPLv3",12,muted,false),-1,19);panel("Как это работает",b);
 }
 void files(){
  if(queue.isEmpty()){choose(1);return;}
  LinearLayout b=stack();Dialog[] dialog=new Dialog[1];
  for(int i=0;i<queue.size();i++){
   int idx=i;LinearLayout line=row();line.setMinimumHeight(dp(58));
   if(selected==i)fixed(line,symbol("check",20,blue),20,20,4);
   fill(line,lineText(name(this,queue.get(i)),15,idx==selected?blue:ink,idx==selected),1,idx==selected?8:4);
   TextView del=round("close","Убрать из очереди",low,muted,18,v->{
    dialog[0].dismiss();queue.remove(idx);if(idx<selected)selected--;selected=Math.max(0,Math.min(selected,queue.size()-1));which=0;loadMain();if(!queue.isEmpty())files();
   });controls.remove(del);fixed(line,del,44,44,6);
   tap(line,v->{dialog[0].dismiss();selected=idx;which=0;loadMain();});addView(b,line,-1,0);divider(b,0);
  }
  TextView more=btn("Добавить видео",glass,blue,v->{dialog[0].dismiss();choose(1);});controls.remove(more);glyph(more,"add",blue,18);addView(b,more,-1,14);
  TextView clear=btn("Очистить очередь",0,err,v->{dialog[0].dismiss();queue.clear();selected=which=0;loadMain();});controls.remove(clear);addView(b,clear,-1,3);
  dialog[0]=panel("Очередь  ·  "+queue.size(),b);
 }
 void choose(int code){
  Intent pick=new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("video/*").addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_ALLOW_MULTIPLE,code==1).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
  try{startActivityForResult(pick,code);}catch(Exception e){message("Не найден системный выбор файлов");}
 }
 @Override protected void onActivityResult(int request,int result,Intent data){
  super.onActivityResult(request,result,data);if(result!=RESULT_OK||data==null||busy||running)return;
  ClipData clips=data.getClipData();ArrayList<Uri> picked=new ArrayList<>();
  if(clips!=null){for(int i=0;i<clips.getItemCount();i++){Uri u=clips.getItemAt(i).getUri();if(u!=null)picked.add(u);}}else if(data.getData()!=null)picked.add(data.getData());
  if(picked.isEmpty())return;
  if(request==1){
   for(Uri u:picked)if(!queue.contains(u))queue.add(u);
   which=0;selected=queue.indexOf(picked.get(0));report="";status="Видео в очереди · "+queue.size();loadMain();
  }else if(request==2){
   busy=true;status="Сохраняю рекламу…";report="";refresh();Uri uri=picked.get(0);
   worker.execute(()->{
    File tmp=new File(getFilesDir(),"new.tmp");
    try{
     copy(getContentResolver().openInputStream(uri),new FileOutputStream(tmp),false);probe(tmp);
     if(!tmp.renameTo(advert(this)))throw new IOException("Не удалось заменить рекламу");
     prefs.edit().putString("ad",name(this,uri)).apply();status="Реклама добавлена · для всей очереди";
    }catch(Throwable e){report=error(e);status="Не удалось добавить рекламу";}finally{tmp.delete();busy=false;}
   });
  }
 }
 static class Still {Bitmap b;long ms;int point;}
 Still extract(Uri uri,File file,int at)throws Exception{
  MediaMetadataRetriever r=new MediaMetadataRetriever();
  try{
   if(uri!=null)r.setDataSource(this,uri);else r.setDataSource(file.getPath());
   Still pic=new Still();
   pic.ms=Long.parseLong(r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION));pic.point=pic.ms<=80000?0:at;
   int w=Integer.parseInt(r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_WIDTH)),h=Integer.parseInt(r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_HEIGHT));
   String rot=r.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_ROTATION);
   if("90".equals(rot)||"270".equals(rot)){int x=w;w=h;h=x;}
   float ratio=Math.min(1f,(uri==null?610f:890f)/Math.max(w,h));
   long time=uri!=null?(pic.ms<=80000?pic.ms/2:(pic.point+1)*30000L):pic.ms*at/100;
   pic.b=r.getScaledFrameAtTime(Math.max(0,(time-(uri==null?0:25))*1000),MediaMetadataRetriever.OPTION_CLOSEST,Math.max(1,Math.round(w*ratio)),Math.max(1,Math.round(h*ratio)));
   if(pic.b==null)throw new IOException("Кадр недоступен");
   if(pic.b.getConfig()==Bitmap.Config.HARDWARE)pic.b=pic.b.copy(Bitmap.Config.ARGB_8888,false);
   return pic;
  }finally{r.release();}
 }
 void loadMain(){
  int g=++generation;preview.base=null;preview.invalidate();mainMs=0;stamp.setText("Середина");videoDuration.setText("");refresh();
  if(queue.isEmpty()){videoName.setText("Очередь пуста");return;}
  Uri u=queue.get(selected);videoName.setText(name(this,u));int at=which;
  worker.execute(()->{try{
   Still pic=extract(u,null,at);
   main.post(()->{if(g!=generation||isDestroyed())return;mainMs=pic.ms;which=pic.point;preview.base=pic.b;preview.invalidate();
    stamp.setText(mainMs<=80000?"Вставка "+marker(mainMs/2):(which==0?"0:30   /   1:00":"1:00   /   0:30"));
    glyph(stamp,mainMs<=80000?"clock":"swap",blue,16);
    stamp.setContentDescription(mainMs<=80000?stamp.getText():"Показана вставка "+(which+1)+". Нажмите для переключения");
    preview.animate().cancel();preview.setAlpha(.65f);preview.animate().alpha(1).setDuration(180).start();
    videoDuration.setText(clock(mainMs));});
  }catch(Exception e){main.post(()->{if(g==generation)message("Кадр недоступен. Нажмите кнопку воспроизведения для проверки.");});}});
 }
 void loadAdFrame(){
  int g=++adGeneration;if(!advert(this).isFile())return;
  int at=frame.getProgress();
  worker.execute(()->{try{
   Still pic=extract(null,advert(this),at);
   main.post(()->{if(g!=adGeneration||isDestroyed())return;adMs=pic.ms;preview.setAd(pic.b);frameN.setText(marker(adMs*at/100));sync();});
  }catch(Exception e){main.post(()->{if(g==adGeneration){preview.setAd(null);message("Не удалось извлечь кадр рекламы. Попробуйте MP4 H.264.");}});}});
 }
 void start(boolean test){
  if(queue.isEmpty()){choose(1);return;}if(!advert(this).isFile()){choose(2);return;}
  if(preview.picking){preview.picking=false;sync();}
  running=true;cancel=false;play=null;report="";status="Подготовка…";refresh();
  try{startForegroundService(new Intent(this,Render.class).putExtra("test",test));}catch(Exception e){running=false;message(error(e));refresh();}
 }
 void previewMovie(File file){
  Dialog d=new Dialog(this);VideoView player=new VideoView(this);FrameLayout wrap=new FrameLayout(this);wrap.setBackground(bg(0xff000000,23));wrap.setClipToOutline(true);d.getWindow().setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
  wrap.addView(player,new FrameLayout.LayoutParams(-1,-1,Gravity.CENTER));TextView exitPlayer=round("close","Закрыть",0x90000000,PAPER,20,v->d.dismiss());controls.remove(exitPlayer);
  FrameLayout.LayoutParams p=new FrameLayout.LayoutParams(dp(44),dp(44),Gravity.END|Gravity.TOP);p.topMargin=p.rightMargin=dp(12);wrap.addView(exitPlayer,p);d.setContentView(wrap);d.setOnDismissListener(x->player.stopPlayback());
  d.show();d.getWindow().setLayout((int)(getResources().getDisplayMetrics().widthPixels*.94),(int)(getResources().getDisplayMetrics().heightPixels*.77));
  MediaController mc=new MediaController(this);mc.setAnchorView(player);player.setMediaController(mc);
  player.setVideoPath(file.getPath());player.setOnPreparedListener(v->{v.setLooping(true);player.start();});
  player.setOnErrorListener((v,w,x)->{message("Видео не открылось");d.dismiss();return true;});
 }
 void refresh(){
  boolean lock=busy||running,has=advert(this).isFile(),video=!queue.isEmpty(),edit=video&&has;
  for(View v:controls)active(v,!lock);
  count.setText(""+queue.size());glyph(count,"list",blue,18);
  add.setVisibility(video?View.VISIBLE:View.GONE);videoRow.setVisibility(video?View.VISIBLE:View.GONE);
  identity.setVisibility(video?View.GONE:View.VISIBLE);((View)identity.getTag()).setVisibility(video?View.GONE:View.VISIBLE);
  preview.setVisibility(video?View.VISIBLE:View.GONE);
  ViewGroup.LayoutParams lp=stage.getLayoutParams();
  int height=getResources().getConfiguration().screenHeightDp;
  lp.height=dp(video?Math.max(196,Math.min(390,(int)(height*.31))):Math.max(213,Math.min(330,(int)(height*.332))));
  stage.setLayoutParams(lp);
  guide.setVisibility(edit?View.VISIBLE:View.GONE);settings.setVisibility(edit?View.VISIBLE:View.GONE);
  how.setVisibility(edit?View.GONE:View.VISIBLE);
  adTitle.setText(has?"Реклама":"Добавить рекламу");adName.setText(has?prefs.getString("ad","Файл выбран"):"Видео на зелёном фоне");
  glyph(putAd,has?"swap":"add",blue,20);putAd.setContentDescription(has?"Заменить рекламу":"Выбрать рекламу");
  bar.setVisibility(video||lock||last!=null?View.VISIBLE:View.GONE);
  watch.setVisibility(edit?View.VISIBLE:View.GONE);active(watch,!lock&&edit);active(export,!lock||(running&&!cancel));
  export.setText(running?"Остановить":!video?"Добавить видео":!has?"Добавить рекламу":"Экспорт MP4"+(queue.size()>1?"  ·  "+queue.size():""));
  glyph(export,running?"stop":edit?"export":"add",PAPER,20);
  export.setBackground(running?grad(0xfffb625b,0xffde3338,28):grad(0xff1984ff,0xff104eec,28));
  meter.setVisibility(lock?View.VISIBLE:View.GONE);open.setVisibility(last!=null&&!lock?View.VISIBLE:View.GONE);
  errors.setText(report);errors.setVisibility(report.isEmpty()?View.GONE:View.VISIBLE);
  progress.setText(status);progress.setVisibility(lock||!status.isEmpty()?View.VISIBLE:View.GONE);wasBusy=lock;
 }
 final Runnable poll=new Runnable(){public void run(){
  if(wasBusy!=(busy||running)){refresh();if(!wasBusy){loadMain();loadAdFrame();if(!report.isEmpty())message(report.substring(0,Math.min(180,report.length())));}}
  meter.setIndeterminate(pct<0);if(pct>=0)meter.setProgress(pct);
  String msg=(pct<0?"":pct+" %   ")+status;
  if(!msg.contentEquals(progress.getText())){progress.setText(msg);progress.setVisibility(msg.isEmpty()?View.GONE:View.VISIBLE);}
  if(!running&&play!=null){File f=play;play=null;previewMovie(f);}
  main.postDelayed(this,350);
 }};
 @Override public void onResume(){super.onResume();main.removeCallbacks(poll);main.post(poll);}
 @Override public void onPause(){main.removeCallbacks(poll);super.onPause();}
}
