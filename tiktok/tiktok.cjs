'use strict';
// TikTok Content Posting API, Inbox Share only. No Direct Post scope or endpoint.
const {randomBytes,createHash}=require('node:crypto');
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const BASE='https://open.tiktokapis.com/v2/';
const ORIGIN='http://127.0.0.1:39481', REDIRECT=ORIGIN+'/callback/';
const sha=v=>createHash('sha256').update(v).digest('hex');
const clean=x=>/^[a-z0-9_]{1,80}$/i.test(x||'')?x:'api_error';
const error=(code,status=0)=>Object.assign(new Error(code),{tag:code,httpStatus:status});
function seal(value,read=false){
 if(process.platform!=='win32')throw error('windows_required');
 const file=path.join(process.env.SystemRoot||'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe');
 const script="$ErrorActionPreference='Stop';Add-Type -AssemblyName System.Security;$s=[Console]::In.ReadToEnd();$b=[Convert]::FromBase64String($s);$r=[Security.Cryptography.ProtectedData]::"+(read?'Unprotect':'Protect')+"($b,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser);[Console]::Write([Convert]::ToBase64String($r))";
 const r=spawnSync(file,['-NoProfile','-NonInteractive','-Command',script],{input:read?value:Buffer.from(JSON.stringify(value)).toString('base64'),encoding:'utf8',windowsHide:true,timeout:90000});
 if(r.status!==0||!r.stdout.trim())throw error('protected_storage');
 return read?JSON.parse(Buffer.from(r.stdout.trim(),'base64').toString('utf8')):r.stdout.trim();
}
function login(key,secret){
 if(!key?.trim()||!secret?.trim())throw error('missing_app');
 const state=randomBytes(24).toString('hex'),verifier=randomBytes(48).toString('hex');
 const qs=new URLSearchParams({client_key:key.trim(),response_type:'code',scope:'video.upload',redirect_uri:REDIRECT,state,code_challenge:sha(verifier),code_challenge_method:'S256'});
 return {state,verifier,client_key:key.trim(),client_secret:secret.trim(),until:Date.now()+600000,url:'https://www.tiktok.com/v2/auth/authorize/?'+qs};
}
async function redeem(app,code,request=fetch){
 const {client_key,client_secret}=app;
 const fields=code?{code,code_verifier:app.verifier,redirect_uri:REDIRECT,grant_type:'authorization_code'}:{grant_type:'refresh_token',refresh_token:app.refresh_token};
 const res=await request(BASE+'oauth/token/',{method:'POST',body:new URLSearchParams({client_key,client_secret,...fields}),headers:{'content-type':'application/x-www-form-urlencoded'},redirect:'error',signal:AbortSignal.timeout(40000)});
 const t=await res.json();
 if(!res.ok||!t.access_token||!t.open_id||!t.refresh_token||!t.expires_in)throw error('login_required');
 if(!String(t.scope||app.scope).split(/[, ]+/).includes('video.upload'))throw error('scope_not_authorized');
 if(app.open_id&&app.open_id!==t.open_id)throw error('changed_account');
 return {client_key,client_secret,access_token:t.access_token,refresh_token:t.refresh_token,open_id:t.open_id,scope:t.scope||app.scope,expires:Date.now()+t.expires_in*1000,refreshExpires:Date.now()+Number(t.refresh_expires_in||0)*1000};
}
function parts(size){
 if(!Number.isSafeInteger(size)||size<1||size>4000000000)throw error('invalid_size');
 const chunk_size=Math.min(size,10000000),total_chunk_count=Math.floor(size/chunk_size);
 return {source:'FILE_UPLOAD',video_size:size,chunk_size,total_chunk_count};
}
function uploader(token,request=fetch){
 async function post(endpoint,payload){
  const r=await request(BASE+endpoint,{method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8',Authorization:'Bearer '+token},body:JSON.stringify(payload),redirect:'error',signal:AbortSignal.timeout(45000)});
  const x=await r.json();
  if(!r.ok||x.error?.code!=='ok')throw error(clean(x.error?.code),r.status);
  return x.data;
 }
 return {
  async init(bytes){
   const a=await post('post/publish/inbox/video/init/',{source_info:parts(bytes)});
   if(!a?.publish_id||!a.upload_url)throw error('invalid_init');
   const u=new URL(a.upload_url);
   if(u.protocol!=='https:'||u.username||u.password||u.port||!u.hostname.endsWith('.tiktokapis.com'))throw error('invalid_upload_host');
   return {id:a.publish_id,url:a.upload_url};
  },
  async send(url,file,size){
   const {chunk_size,total_chunk_count}=parts(size);
   for(let i=0;i<total_chunk_count;i++){
    const start=i*chunk_size,final=i===total_chunk_count-1,stop=final?size:start+chunk_size,len=stop-start;
    const body=Buffer.alloc(len);
    let offset=0;
    while(offset<len){const {bytesRead}=await file.read(body,offset,len-offset,start+offset);if(!bytesRead)throw error('changed_file');offset+=bytesRead}
    const r=await request(url,{method:'PUT',headers:{'Content-Type':'video/mp4','Content-Length':String(len),'Content-Range':'bytes '+start+'-'+(stop-1)+'/'+size},body,redirect:'error',signal:AbortSignal.timeout(180000)});
    await r.body?.cancel();
    if(r.status!==(final?201:206))throw error('upload_http_'+r.status,r.status);
   }
  },
  async status(id){return post('post/publish/status/fetch/',{publish_id:id})}
 }
}
module.exports={ORIGIN,REDIRECT,sha,error,clean,seal,login,redeem,parts,uploader};
