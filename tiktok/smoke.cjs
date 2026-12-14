'use strict';
const fs=require('fs'),p=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const api=require('./tiktok.cjs'),{openQueue,inspect}=require('./queue.cjs');
async function tests(){
 const base=fs.mkdtempSync(p.join(process.argv[2]||require('os').tmpdir(),'alien-qa-')),rel='out/001/Observation001.mp4',file=p.join(base,rel);
 fs.mkdirSync(p.dirname(file),{recursive:true});fs.writeFileSync(file,'test');
 const fake={access_token:'FAKE',client_key:'key',open_id:'local',expires:Date.now()+3600000,scope:'video.upload',refresh_token:'old'};
 let checked=0;
 function ok(cond){assert.ok(cond);checked++}
 const eq=(a,b)=>{assert.deepEqual(a,b);checked++};
 const parts=[1,4999999,5000000,17000000,64000000,64000001,99999999,4000000000];
 for(let n of parts){let {chunk_size:c,total_chunk_count:k}=api.parts(n);ok(k>=1&&k<=1000&&k===Math.floor(n/c)&&c<=64000000&&n-(k-1)*c<128000000&&(n<=64000000||k>1))}
 const r=api.login('test','test');eq(new URL(r.url).searchParams.get('scope'),'video.upload');eq(new URL(r.url).searchParams.get('code_challenge'),crypto.createHash('sha256').update(r.verifier).digest('hex'));
 let refreshed=await api.redeem({...fake,client_secret:'fake'},null,async(u,opts)=>{eq(u,'https://open.tiktokapis.com/v2/oauth/token/');eq(opts.body.get('refresh_token'),'old');return Response.json({...fake,expires_in:3600,refresh_token:'new',refresh_expires_in:100000})});
 eq(refreshed.refresh_token,'new');
 let ranges=[];const cl=api.uploader('FAKE',async(u,opt)=>{
  if(opt.method==='PUT'){ok(!opt.headers.Authorization);ranges.push(opt.headers['Content-Range']);return new Response(null,{status:ranges.length===1?206:201})}
  eq(u,'https://open.tiktokapis.com/v2/post/publish/inbox/video/init/');eq(JSON.parse(opt.body).source_info.total_chunk_count,2);
  return Response.json({error:{code:'ok'},data:{publish_id:'id',upload_url:'https://open-upload.tiktokapis.com/video/?mock=1'}})
 });
 const ticket=await cl.init(23111222);await cl.send(ticket.url,{read:async(b,o,l)=>({bytesRead:l})},23111222);eq(ranges,['bytes 0-9999999/23111222','bytes 10000000-23111221/23111222']);
 let sends=0,flow='PROCESSING_UPLOAD',inits=0;
 const fixture={probe:()=>123.8,store:(x,read)=>read?JSON.parse(x):JSON.stringify(x),network:()=>({init:async()=>{inits++;return {id:'inbox-'+inits,url:'fixture'}},send:async()=>{sends++},status:async()=>({status:flow})})};
 const dir=p.join(base,'state');let q=openQueue(base,dir,fixture);
 for(const bad of ['out/001/Observation002.mp4','out/001/preview.mp4','C:/tmp/Observation001.mp4','out/../Observation001.mp4'])await assert.rejects(q.add(bad),e=>e.tag==='not_master');
 if(process.argv[3]&&process.argv[4])assert.throws(()=>inspect(process.argv[3],process.argv[4]),e=>e.tag==='invalid_master');
 const j=await q.add(rel);eq(j.status,'waiting');eq((await q.add(rel)).hash,j.hash);eq(q.state().rows.length,1);
 await q.run();eq(inits,0);q.close();q=openQueue(base,dir,fixture);eq(q.state().rows.length,1);
 q.link(fake);await q.run();eq(sends,0);q.enable();await q.run();eq(sends,1);eq(q.state().rows[0].status,'processing');
 await q.add(rel);await q.run();eq(sends,1);q.close();
 const db=new (require('node:sqlite').DatabaseSync)(p.join(dir,'inbox.sqlite'));db.exec('UPDATE jobs SET next=0');db.close();
 q=openQueue(base,dir,fixture);flow='SEND_TO_USER_INBOX';await q.run();eq(q.state().rows[0].status,'inbox');eq(sends,1);
 fs.writeFileSync(file,'version2');let newer=await q.add(rel);q.pause();await q.run();eq(sends,1);
 q.action(newer.hash,'cancel');eq(q.state().rows[0].status,'cancelled');q.action(newer.hash,'retry');
 fs.writeFileSync(file,'version3');q.enable();await q.run();eq(sends,1);eq(q.state().rows[0].reason,'changed_file');
 await q.add(rel);q.detach();q.link({...fake,open_id:'second'});q.enable();await q.run();eq(sends,1);q.detach();q.close();
 q=openQueue(base,p.join(base,'lost'),{...fixture,network:()=>({init:async()=>({url:'fixture',id:'existing'}),send:async()=>{throw new Error('lost')},status:async()=>({status:'PROCESSING_UPLOAD'})})});q.link(fake);q.enable();await q.add(rel);await q.run();eq(q.state().rows[0].status,'processing');q.close();
 q=openQueue(base,p.join(base,'limit'),{...fixture,network:()=>({init:async()=>{throw api.error('spam_risk_too_many_pending_share')}})});q.link(fake);q.enable();await q.add(rel);await q.run();eq(q.state().rows[0].status,'later');ok(q.state().rows[0].next>Date.now()+86000000);q.close();
 const html=fs.readFileSync(p.join(__dirname,'index.html'),'utf8');new Function(html.split('<script nonce="__NONCE__">')[1].split('</script>')[0]);
 require('./cli.cjs');
 console.log('OK',checked,'assertions. Mock only. No real requests.');
}
tests().catch(e=>{console.error(e.stack);process.exitCode=1})