'use strict';
const path=require('node:path'),fs=require('node:fs'),http=require('node:http'),os=require('node:os'),{spawn}=require('node:child_process');
const api=require('./tiktok.cjs'),{openQueue}=require('./queue.cjs');
const root=path.resolve(__dirname,'..');
const dataDir=path.join(process.env.LOCALAPPDATA||path.join(os.homedir(),'AppData','Local'),'AlienStudio','TikTok',api.sha(root.toLowerCase()).slice(0,16));
const argv=process.argv.slice(2);
function browser(){
 const c=spawn('rundll32.exe',['url.dll,FileProtocolHandler',api.ORIGIN+'/'],{windowsHide:true,stdio:'ignore',detached:true});
 c.on('error',()=>console.log(api.ORIGIN));c.unref()
}
function panel(q,open=true,live=true){
 let pending=null,notice='',busy=false;
 const nonce=require('node:crypto').randomBytes(24).toString('hex');
 const index=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').replaceAll('__NONCE__',nonce);
 async function work(){
  if(busy)return;
  busy=true;
  try{await q.run()}catch(e){notice=e.tag||'check_connection'}finally{busy=false}
 }
 const server=http.createServer(async(req,res)=>{
  const send=(status,text,type='text/plain; charset=utf-8')=>{res.writeHead(status,{'Content-Type':type});res.end(text)};
  const json=o=>send(200,JSON.stringify(o),'application/json; charset=utf-8');
  const back=()=>{res.writeHead(303,{Location:api.ORIGIN+'/'});res.end()};
  res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'nonce-"+nonce+"'; script-src 'nonce-"+nonce+"'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; connect-src 'self'; media-src 'self'; img-src 'self' data:");
  if(req.headers.host!==new URL(api.ORIGIN).host)return send(403,'Локальный доступ');
  try{
   const url=new URL(req.url,api.ORIGIN);
   if(url.origin!==api.ORIGIN)return send(403,'Локальный доступ');
   if(req.method==='GET'&&url.pathname==='/')return send(200,index,'text/html; charset=utf-8');
   if(req.method==='GET'&&url.pathname==='/preview/'+nonce){
    const f=path.join(root,'out','001','AlienStudio-001-Dmitri.mp4');
    if(!fs.existsSync(f))return send(404,'Предпросмотр не найден');
    const size=fs.statSync(f).size,range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
    const start=range?+range[1]:0,end=Math.min(size-1,range&&range[2]?+range[2]:size-1);
    if(end<start||start>=size)return send(416,'Range');
    res.writeHead(range?206:200,{'Content-Type':'video/mp4','Content-Length':end-start+1,'Accept-Ranges':'bytes',...(range?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{})});
    const stream=fs.createReadStream(f,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);return
   }
   if(req.method==='GET'&&url.pathname==='/callback/'){
    const data=pending;
    if(!data||data.until<Date.now()||url.searchParams.get('state')!==data.state)return send(400,'Ссылка устарела. Повторите подключение из AlienStudio.');
    pending=null;
    const code=url.searchParams.get('code');
    if(!code){notice='login_cancelled';return back()}
    try{await q.locked(async()=>q.link(await api.redeem(data,code)));notice='linked'}catch(e){notice=e.tag||'login_required'}
    return back()
   }
   if(req.method!=='POST'||req.headers.origin!==api.ORIGIN||req.headers['x-alien']!==nonce||req.headers['content-type']!=='application/json')return send(403,'Запрос отклонён');
   let raw='';for await(let b of req){raw+=b;if(raw.length>4096)return send(413,'Слишком большой запрос')}
   let data=JSON.parse(raw||'{}');
   if(url.pathname==='/state')return json({...q.state(),busy,notice});
   if(!live)return send(403,'Переключитесь на рабочую версию');
   if(url.pathname==='/login'){
    if(busy||q.state().connected)throw api.error('already_busy');
    pending=null;const info=api.login(data.key,data.secret);q.prepare(data.pass);pending=info;return json({url:pending.url})
   }
   if(url.pathname==='/pause'){q.pause();notice='paused';return json({ok:true})}
   if(busy)throw api.error('already_busy');
   if(url.pathname==='/unlock'){await q.locked(async()=>q.unlock(data.pass));notice='';return json({ok:true})}
   if(url.pathname==='/disconnect'){await q.locked(async()=>q.detach());pending=null;notice='disconnected';return json({ok:true})}
   if(url.pathname==='/enable'){await q.locked(async()=>q.enable());notice='';void work();return json({ok:true})}
   if(url.pathname==='/sync'){notice='';void work();return json({ok:true})}
   if(url.pathname==='/retry'||url.pathname==='/cancel'){await q.locked(async()=>q.action(data.hash,url.pathname.slice(1)));notice='';return json({ok:true})}
   send(404,'Нет такой команды')
  }catch(e){return json({error:e.tag||'request_error'})}
 });
 server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Панель уже открыта или порт занят. Проверьте окно AlienStudio.':'Не удалось открыть локальную панель.');process.exitCode=1});
 server.listen(39481,'127.0.0.1',()=>{
  console.log('AlienStudio  /  '+api.ORIGIN+'  ·  Ctrl+C — закрыть');
  if(open)browser();
  if(live){
   const pump=()=>{if(!busy&&q.state().enabled&&q.state().rows.some(j=>!j.other&&['waiting','sending','processing','later'].includes(j.status)&&j.next<=Date.now()))void work()};
   pump();const interval=setInterval(pump,45000);
   server.on('close',()=>clearInterval(interval))
  }
 });
 return server
}
async function main(){
 const q=openQueue(root,dataDir);
 const [cmd='panel',file]=argv;
 if(cmd==='panel'){panel(q);return}
 try{
  if(cmd==='add'){
   const j=await q.add(file);
   console.log('AlienStudio · '+j.episode+' / '+j.status);
   const info=q.state();
   if(!info.connected||!info.enabled){console.log('Файл в локальной очереди. Откройте TikTok.cmd для подключения и отправки.');return}
   if(!['waiting','later','processing'].includes(j.status))return;
   let state=await q.run(j.hash);
   for(let i=0;i<3&&state.rows.find(x=>x.hash===j.hash)?.status==='processing';i++){
    await new Promise(done=>setTimeout(done,31000));state=await q.run(j.hash)
   }
   const final=state.rows.find(x=>x.hash===j.hash);
   console.log('TikTok Inbox · '+final.status+(final.reason?' / '+final.reason:''));
   return
  }
  if(cmd==='status'){console.log(JSON.stringify(q.state(),null,2));return}
  if(cmd==='sync'){await q.run();return}
  throw api.error('unknown_command')
 }finally{q.close()}
}
if(require.main===module)main().catch(e=>{console.error('AlienStudio / '+(e.tag||'local_error')+' · TikTok.cmd');process.exitCode=1});
module.exports={panel};
