'use strict';
const fs=require('node:fs'),p=require('node:path'),{createHash}=require('node:crypto');
const {execFileSync}=require('node:child_process'),{DatabaseSync}=require('node:sqlite');
const api=require('./tiktok.cjs');
const clock=()=>Date.now();
function inspect(root,file){
 const ff=p.join(root,'node_modules','@remotion','compositor-win32-x64-msvc','ffprobe.exe');
 let result;
 try{result=JSON.parse(execFileSync(ff,['-v','error','-show_entries','stream=codec_name,codec_type,width,height,avg_frame_rate,duration:format=duration','-of','json',file],{encoding:'utf8',windowsHide:true,timeout:90000,stdio:['ignore','pipe','pipe']}))}
 catch{throw api.error('probe_failed')}
 const v=result.streams.find(x=>x.codec_type==='video'),a=result.streams.find(x=>x.codec_type==='audio');
 const [num,den]=String(v?.avg_frame_rate).split('/').map(Number);
 if(!v||v.codec_name!=='h264'||v.width!==1080||v.height!==1920||num/den!==30||a?.codec_name!=='aac'||!(Number(result.format.duration)>0)||!(Math.abs(Number(a.duration)-Number(v.duration))<.2))throw api.error('invalid_master');
 return Number(result.format.duration);
}
async function fingerprint(handle){
 const h=createHash('sha256');for await(const b of handle.createReadStream({autoClose:false,start:0}))h.update(b);return h.digest('hex')
}
function openQueue(root,dataDir,options={}){
 const vault=require("./vault.cjs").vault();
 const {probe=inspect,store=vault.store,network=api.uploader,refresh=api.redeem}=options;
 fs.mkdirSync(dataDir,{recursive:true});
 const db=new DatabaseSync(p.join(dataDir,'inbox.sqlite'));
 db.exec(`PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS jobs(hash TEXT PRIMARY KEY, file TEXT NOT NULL, episode TEXT NOT NULL, bytes INTEGER,seconds REAL,
 status TEXT NOT NULL, owner TEXT,remote TEXT,reason TEXT,created INTEGER,touched INTEGER,next INTEGER DEFAULT 0, sent INTEGER);
 CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY,v TEXT NOT NULL);`);
 const get=k=>db.prepare('SELECT v FROM settings WHERE k=?').get(k)?.v;
 const put=(k,v)=>db.prepare('INSERT OR REPLACE INTO settings(k,v) VALUES(?,?)').run(k,v);
 const row=id=>db.prepare('SELECT * FROM jobs WHERE hash=?').get(id);
 const all=()=>db.prepare('SELECT * FROM jobs ORDER BY created ASC').all();
 function tx(fn){db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}
 function lock(){
  tx(()=>{const pid=Number(get('pid'));if(pid){let alive=true;try{process.kill(pid,0)}catch(e){alive=e.code!=='ESRCH'}if(alive)throw api.error('already_busy')}
  put('pid',String(process.pid))})
 }
 const unlock=()=>{if(get('pid')===String(process.pid))put('pid','')};
 async function locked(fn){lock();try{return await fn()}finally{unlock()}}
 function link(auth){
  const sealed=store(auth),owner=api.sha(auth.client_key+'|'+auth.open_id);
  tx(()=>{put('auth',sealed);put('owner',owner);put('enabled','0')})
 }
 function pause(){put('enabled','0')}
 function detach(){vault.forget();tx(()=>{pause();put('owner','');put('auth','')})}
 function enable(){if(vault.locked(get('auth')))throw api.error('needs_unlock');if(!get('auth'))throw api.error('login_required');put('enabled','1')}
 async function account(){
  if(!get('auth'))throw api.error('login_required');
  let a=store(get('auth'),true);
  if(a.expires<clock()+120000){
   if(a.refreshExpires&&a.refreshExpires<clock())throw api.error('login_required');
   a=await refresh(a);put('auth',store(a))
  }
  return a
 }
 function state(){return {locked:vault.locked(get('auth')),connected:Boolean(get('auth')),enabled:get('enabled')==='1'&&!vault.locked(get('auth')),account:get('owner')?.slice(0,8)||'',rows:all().reverse().map(({hash,file,episode,seconds,bytes,status,created,reason,touched,owner,next})=>({hash,file,episode,seconds,bytes,status,reason,created,touched,next,other:Boolean(owner&&owner!==get('owner'))}))}}
 function master(rel){
  const name=String(rel).replaceAll('\\','/');
  const match=/^out\/(\d{3,6})\/Observation\1\.mp4$/.exec(name);
  if(!match)throw api.error('not_master');
  const file=p.resolve(root,name);
  if(fs.realpathSync.native(file).toLowerCase()!==p.resolve(fs.realpathSync.native(root),name).toLowerCase())throw api.error('not_master');
  return {file,episode:match[1],name}
 }
 async function add(rel){
  const {file,episode,name}=master(rel),seconds=probe(root,file),h=await fs.promises.open(file,'r');
  try{
   const before=await h.stat();api.parts(before.size);
   const hash=await fingerprint(h),after=await h.stat();
   if(before.mtimeMs!==after.mtimeMs||before.size!==after.size)throw api.error('changed_file');
   return tx(()=>{
    const old=row(hash);if(old)return old;
    db.prepare("UPDATE jobs SET status='superseded',touched=? WHERE file=? AND status IN ('waiting','failed','later')").run(clock(),name);
    db.prepare('INSERT INTO jobs(hash,file,episode,bytes,seconds,status,owner,created,touched) VALUES(?,?,?,?,?,?,?,?,?)').run(hash,name,episode,before.size,seconds,'waiting',get('owner')||'',clock(),clock());
    return row(hash)
   })
  }finally{await h.close()}
 }
 const update=(hash,status,reason='',delay=0)=>db.prepare('UPDATE jobs SET status=?,reason=?,touched=?,next=? WHERE hash=?').run(status,reason,clock(),delay?clock()+delay:0,hash);
 function action(hash,act){
  const j=row(hash);
  if(!j)throw api.error('missing');
  if(act==='cancel'&&['waiting','later','failed'].includes(j.status))return update(hash,'cancelled');
  if(act==='retry'&&['failed','later','cancelled'].includes(j.status)&&!j.other&&(!j.owner||j.owner===get('owner'))){
   if(j.reason==='spam_risk_user_banned_from_posting'||j.reason==='spam_risk'||j.next>clock())throw api.error('not_yet');
   db.prepare("UPDATE jobs SET status='waiting',remote=NULL,reason='',next=0,touched=? WHERE hash=?").run(clock(),hash);return
  }
  throw api.error('invalid_action')
 }
 async function check(client,j){
  try{
   const a=await client.status(j.remote);
   if(a.status==='SEND_TO_USER_INBOX')update(j.hash,'inbox');
   else if(a.status==='PUBLISH_COMPLETE')update(j.hash,'posted');
   else if(a.status==='FAILED')update(j.hash,'failed',api.clean(a.fail_reason));
   else update(j.hash,'processing','',30000)
  }catch(e){update(j.hash,'processing',e.tag||'check_connection',60000)}
 }
 async function run(one=null){
  return locked(async()=>{
   if(!get('auth')||vault.locked(get('auth'))||get('enabled')!=='1')return state();
   const owner=get('owner');
   const eligible=j=>(!one||j.hash===one)&&(!j.owner||j.owner===owner);
   let client=null;
   const connect=async()=>client||(client=network((await account()).access_token));
   for(const j of all().filter(eligible)){
    if(get('enabled')!=='1')break;
    if(j.status==='sending'&&j.remote)update(j.hash,'processing');
    if(j.status==='sending'&&!j.remote)update(j.hash,'failed','interrupted');
    const r=row(j.hash);
    if(r.status==='processing'&&r.next<=clock())await check(await connect(),r)
   }
   let sent=0;
   for(const j of all().filter(eligible)){
    if(!['waiting','later'].includes(j.status)||j.next>clock())continue;
    if(get('enabled')!=='1'||sent>=1)break;
    const hold=Number(get('hold:'+owner)||0);if(hold>clock())break;
    const limit=db.prepare('SELECT COUNT(*) AS n,MIN(sent) AS t FROM jobs WHERE owner=? AND sent>?').get(owner,clock()-86400000);
    if(limit.n>=5){put('hold:'+owner,String(limit.t+86401000));update(j.hash,'later','daily_limit',Math.max(1000,limit.t+86401000-clock()));break}
    let h,remote=null;
    try{
     const {file}=master(j.file);h=await fs.promises.open(file,'r');
     if((await h.stat()).size!==j.bytes||await fingerprint(h)!==j.hash)throw api.error('changed_file');
     const cl=await connect();if(get('enabled')!=='1')break;
     db.prepare("UPDATE jobs SET owner=?,status='sending',reason='',touched=? WHERE hash=?").run(owner,clock(),j.hash);
     const ticket=await cl.init(j.bytes);
     remote=ticket.id;
     db.prepare('UPDATE jobs SET remote=?,sent=? WHERE hash=?').run(ticket.id,clock(),j.hash);
     await cl.send(ticket.url,h,j.bytes);sent++;
     update(j.hash,'processing');
     await check(cl,row(j.hash))
    }catch(e){
     const reason=e.tag||(['ENOENT','EACCES'].includes(e.code)?'missing_file':'check_connection');
     if(remote){update(j.hash,'processing',reason,30000);break}
     if(reason==='spam_risk_too_many_pending_share'||e.httpStatus===429){
      const wait=reason==='spam_risk_too_many_pending_share'?86400000:90000;
      put('hold:'+owner,String(clock()+wait));update(j.hash,'later',reason,wait);break
     }
     if(['access_token_invalid','scope_not_authorized','login_required','protected_storage','changed_account'].includes(reason)){pause();update(j.hash,'waiting',reason);break}
     if(reason==='check_connection'||e.httpStatus>=500){update(j.hash,'later',reason,180000);break}
     update(j.hash,'failed',reason);break
    }finally{if(h)await h.close()}
   }
   return state()
  })
 }
 return {add,action,run,state,link,detach,enable,pause,master,locked,prepare:pass=>vault.prepare(pass),unlock:pass=>vault.unlock(get('auth'),pass),close:()=>{vault.forget();db.close()}}
}
module.exports={openQueue,inspect};
