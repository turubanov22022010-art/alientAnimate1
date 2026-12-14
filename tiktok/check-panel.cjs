const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const {panel}=require('./cli.cjs'),{openQueue}=require('./queue.cjs'),{ORIGIN,seal}=require('./tiktok.cjs');
(async()=>{
 const tmp=fs.mkdtempSync(path.join(process.argv[2]||require('os').tmpdir(),'panel-'));
 const q=openQueue(path.join(__dirname,'..'),tmp),server=panel(q,false,false);
 try{
 await require('node:events').once(server,'listening');
 const r=await fetch(ORIGIN+'/'),h=await r.text(),key=h.match(/'X-Alien':'([a-z0-9]+)'/)[1];
 assert(r.headers.get('Content-Security-Policy').includes('frame-ancestors'));
 const headers={'Content-Type':'application/json',Origin:ORIGIN,'X-Alien':key};
 const post=(page,extra={})=>fetch(ORIGIN+page,{method:'POST',headers:{...headers,...extra},body:'{}'});
 let s=await (await post('/state')).json();
 assert(!s.connected&&!s.enabled&&!s.rows.length);
 assert.equal((await post('/state',{Origin:'https://example.com'})).status,403);
 assert.equal((await post('/state',{'X-Alien':'wrong'})).status,403);
 assert.equal((await fetch(ORIGIN+'/callback/?state=invalid')).status,400);
 const preview=await fetch(ORIGIN+'/preview/'+key,{headers:{Range:'bytes=0-127'}});
 if(fs.existsSync(path.join(__dirname,'../out/001/AlienStudio-001-Dmitri.mp4'))){assert.equal(preview.status,206);assert.equal((await preview.arrayBuffer()).byteLength,128)}
 console.log('UI check OK',preview.status);
 }finally{server.close();q.close()}
 let a=openQueue(__dirname,tmp),pass='test passphrase only';
 a.prepare(pass);a.link({client_key:'test',open_id:'x',access_token:'offline sample'});a.enable();a.close();
 a=openQueue(__dirname,tmp);assert(a.state().locked);assert(!a.state().enabled);
 assert.throws(()=>a.unlock('wrong test phrase'));a.unlock(pass);assert(a.state().enabled);
 a.detach();a.close();console.log('Encrypted reopen OK');
 if(process.platform==='win32'){const t={sample:'offline-demo'};try{assert.deepEqual(seal(seal(t),true),t);console.log('DPAPI check OK')}catch(e){if(e.tag!=='protected_storage')throw e;console.log('Windows DPAPI not available here')} }
})().catch(e=>{console.error(e.tag||e.message);process.exitCode=1})