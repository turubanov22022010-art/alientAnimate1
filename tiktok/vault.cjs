'use strict';
const {scryptSync,createCipheriv,createDecipheriv,randomBytes}=require('node:crypto');
const {error,seal}=require('./tiktok.cjs');
const fmt='as1.';
function vault(){
 let key=null,salt=null;
 function forget(){if(key)key.fill(0);key=null;salt=null}
 function derive(pass,s){
  if(typeof pass!=='string'||pass.length<12||pass.length>300)throw error('pass_short');
  return scryptSync(pass,s,32,{N:32768,r:8,p:1,maxmem:64*1024*1024});
 }
 function write(value){
  if(!key)return seal(value);
  const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',key,iv);
  c.setAAD(Buffer.from('AlienStudio TikTok v1'));
  const b=Buffer.concat([c.update(JSON.stringify(value),'utf8'),c.final()]);
  return fmt+Buffer.concat([salt,iv,c.getAuthTag(),b]).toString('base64');
 }
 function read(s){
  if(!s.startsWith(fmt))return seal(s,true);
  if(locked(s))throw error('needs_unlock');
  try{
   const b=Buffer.from(s.slice(fmt.length),'base64'),d=createDecipheriv('aes-256-gcm',key,b.subarray(16,28));
   d.setAAD(Buffer.from('AlienStudio TikTok v1'));d.setAuthTag(b.subarray(28,44));
   return JSON.parse(Buffer.concat([d.update(b.subarray(44)),d.final()]).toString('utf8'))
  }catch{throw error('bad_pass')}
 }
 function locked(s){return !!s&&s.startsWith(fmt)&&(!key||!Buffer.from(s.slice(fmt.length),'base64').subarray(0,16).equals(salt))}
 function unlock(s,pass){
  if(!s?.startsWith(fmt))throw error('invalid_action');
  forget();salt=Buffer.from(s.slice(fmt.length),'base64').subarray(0,16);key=derive(pass,salt);
  try{read(s)}catch(e){forget();throw e}
 }
 function prepare(pass){
  forget();
  if(pass){salt=randomBytes(16);key=derive(pass,salt)}
  else {const sample={check:randomBytes(12).toString('hex')};if(read(write(sample)).check!==sample.check)throw error('protected_storage')}
 }
 return {prepare,unlock,forget,locked,store:(s,r)=>r?read(s):write(s)}
}
module.exports={vault};
