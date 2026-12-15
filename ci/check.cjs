const fs=require('node:fs');
const assert=require('node:assert/strict');
const root=__dirname+'/../';
const json=n=>JSON.parse(fs.readFileSync(root+n,'utf8'));
const timing=json('src/001/subtitles/timing.json');
assert.equal(timing.frames,3714);
assert.equal(timing.fps,30);
assert.equal(timing.startsF.at(-1),3714);
assert(timing.words.length>0);
for(const f of ['001/fonts/Manrope.ttf','001/voice/Dmitri-natural.wav'])
  assert(fs.statSync(root+'public/'+f).size>1000);
const lock=json('package-lock.json').packages;
assert(lock['node_modules/@remotion/compositor-linux-x64-gnu']);
for(const entry of Object.values(lock))
  if(entry.resolved) assert(entry.resolved.startsWith('https://registry.npmjs.org/'));
for(const [name,version] of Object.entries(json('package.json').dependencies))
  assert.equal(lock['node_modules/'+name].version,version);
function check(dir){
 for(const d of fs.readdirSync(root+dir,{withFileTypes:true})){
  const n=dir+d.name;
  if(['.git','node_modules','out'].includes(d.name))continue;
  assert(!d.isSymbolicLink()&&!/^(?:\.env|\.npmrc|\.netrc)|secret|credential|token|\.(?:pem|key|pfx|p12|zip|mp4|db)$/i.test(d.name),n);
  if(d.isDirectory()){check(n+'/');continue}
  assert(fs.statSync(root+n).size<100000000,n);
  if(/\.(wav|ttf|mp3)$/i.test(n))continue;
  const data=fs.readFileSync(root+n,'utf8');
  assert(!/\b(?:gh[pousr]_|github_pat_|sk[-_]|AKIA)[\w-]{16,}|-----BEGIN [\w ]*PRIVATE KEY-----|https?:\/\/[^/\s]+:[^/\s]+@|(?:api[_-]?key|client[_-]?secret|password|access[_-]?token|refresh[_-]?token)["']?\s*[:=]\s*["'][^\s"']{8,}["']|Bearer\s+[\w.-]{18,}/i.test(data),'Проверить файл '+n);
 }
}
check('');
const {checkStory, ids} = require('./series.cjs');
for(const id of ids){
  const t = checkStory(id);
  console.log(id, t.audio ? 'VASKO' : 'Без звука', t.frames, 'кадров,', t.pages.length, 'групп');
}
console.log('OK');
