// Offline storyboards use deliberately authored shot durations, never invented word marks.
// Once a VASKO take is supplied, even the camera cues come from its alignment.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');
const root = path.resolve(__dirname, '..');
const ids = ['002', '003', '004'];
const fps = 30;
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const json = p => JSON.parse(read(p));
const hash = p => createHash('sha256').update(fs.readFileSync(path.join(root, p))).digest('hex');
const normalize = s => s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'');
const frame = ms => Math.round(ms*fps/1000);
const millis = f => Math.round(f*1000/fps);

function script(id) {
  assert(ids.includes(id));
  const base = 'scripts/'+id+'/';
  const board = json(base+'board.json');
  const parts = read(base+'phrases.txt').trim().split(/\r?\n\r?\n/);
  assert.equal(board.length, parts.length);
  const shots = parts.map((part, i) => {
    const [name, holds, action] = board[i];
    const phrases = part.split(/\r?\n| \| /);
    assert.equal(phrases.length,holds.length,name);
    for(const phrase of phrases) {
      const count = phrase.split(/\s+/).filter(normalize).length;
      assert(count>=2 && count<=5, phrase);
    }
    return {name, phrases, holds, action};
  });
  assert.equal(shots.map(s=>s.phrases.join(' ')).join('\n\n'),read(base+'voice.txt').replaceAll('\r','').trim());
  return shots;
}

function speech(phrases, aligned) {
  let source='', pos=0;
  const starts=[], ends=[];
  for (const {text, start, end} of aligned) {
    const token=normalize(text);
    if(!token) continue;
    assert(Number.isFinite(start) && Number.isFinite(end) && end>=start && start>=0, text);
    source+=token;
    // Keep real boundaries if the recognizer splits punctuation or a hyphen.
    for(let i=0;i<token.length;i++) { starts.push(start); ends.push(end); }
  }
  const words=[];
  const pages=phrases.map(phrase=>{
    const a=words.length;
    const parts=phrase.replace(/— /g,'—\u00a0').split(' ');
    for(const text of parts) {
      const token=normalize(text);
      assert(token && source.startsWith(token,pos),'Сверить с записью: '+phrase);
      const startMs=Math.round(starts[pos]*1000);
      pos+=token.length;
      const endMs=Math.round(ends[pos-1]*1000);
      assert(endMs>startMs && (!words.length || startMs>=words.at(-1).startMs), text);
      words.push({text, startMs, endMs, timestampMs:startMs, confidence:null});
    }
    return {a, b:words.length, start:words[a].startMs, end:words.at(-1).endMs};
  });
  assert.equal(source.length,pos,'Есть лишние слова в записи');
  pages.forEach((p,i)=>{
    p.start=Math.max(0,p.start-30);
    p.end=Math.min((pages[i+1]?.start ?? Infinity)-30,p.end+225);
    assert(p.end>p.start && p.end>words[p.b-1].startMs);
  });
  return {words,pages};
}

function plan(id) {
  const shots=script(id), base='scripts/'+id+'/', audio=id+'/voice/VASKO.mp3';
  const recorded=fs.existsSync(path.join(root,'public',audio));
  const locked=fs.existsSync(path.join(root,base,'alignment.json'));
  assert.equal(recorded,locked, 'Нужны и звук, и метки '+id);
  let words=[],pages=[],frames=0,sha256=null;
  if (recorded) {
    const src='public/'+audio;
    const alignment=json(base+'alignment.json');
    sha256=hash(src);
    assert.equal(sha256,alignment.audioSha256);
    assert.equal(hash(base+'voice.txt'),alignment.textSha256);
    ({words,pages}=speech(shots.flatMap(s=>s.phrases),alignment.words));
    const length=Number(execFileSync('ffprobe',['-v','error','-select_streams','a:0','-show_entries','stream=duration','-of','csv=p=0',path.join(root,src)],{encoding:'utf8'}));
    assert(Math.abs(length-words.at(-1).endMs/1000)<2.5);
    frames=Math.ceil(length*fps)+15;
  } else {
    for(const shot of shots) shot.phrases.forEach((text,i)=>{
      const start=millis(frames);
      frames+=shot.holds[i];
      pages.push({text,start,end:millis(frames)});
    });
  }
  let offset=0;
  const scenes=shots.map(({name,phrases})=>{
    const cues=pages.slice(offset,offset+phrases.length).map(p=>frame(p.start));
    const from=offset ? Math.max(frame(pages[offset-1].end)-5,cues[0]-6) : 0;
    offset+=phrases.length;
    return {name,from,beats:cues.map(c=>c-from)};
  });
  return {id,fps,frames,audio:recorded?audio:null,sha256,scenes,words,pages};
}
function srt(t) {
  const stamp=n=>new Date(n).toISOString().slice(11,23).replace('.',',');
  return t.pages.map(({start,end,a,b},i)=>[
    i+1, stamp(start)+' --> '+stamp(end),
    t.words.slice(a,b).map(w=>w.text).join(' ').replaceAll('\u00a0',' '),''
  ].join('\n')).join('\n');
}
function outputs(id) {
  const t=plan(id), dir='src/'+id+'/subtitles/';
  const files={[dir+'timing.json']:JSON.stringify(t,null,2)+'\n'};
  if(t.audio) files[dir+id+'.srt']=srt(t);
  return {files,t};
}
if(require.main===module) {
  for(const id of (process.argv.length>2 ? process.argv.slice(2) : ids)) {
    const {t,files}=outputs(id);
    for(const [name,contents] of Object.entries(files)) fs.writeFileSync(path.join(root,name),contents);
    console.log(id,t.audio?'VASKO':'Раскадровка',t.frames,t.pages.length,'групп');
  }
}
module.exports={script,plan,speech,srt,ids,outputs};
