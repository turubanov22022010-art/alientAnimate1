const {execFileSync: run} = require('node:child_process');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {checkStory} = require('./series.cjs');
const [mode, episode = '001'] = process.argv.slice(2);
if (process.env.GITHUB_ACTIONS !== 'true' || !['preview','final'].includes(mode))
  throw Error('Запускайте через GitHub Actions → AlienStudio');

const final = mode === 'final';
const original = episode === '001';
const timing = original ? {frames:3714, audio:'001/voice/Dmitri-natural.wav'} : checkStory(episode, final);
const id = 'Observation' + episode + (final ? '' : 'Preview');
const file = 'out/' + id + (timing.audio ? '' : '-silent') + '.mp4';
const entry = original ? 'src/episode.jsx' : 'src/anthology.jsx';
fs.mkdirSync('out', {recursive:true});
run('./node_modules/.bin/remotion', ['render', entry, id, file,
  '--concurrency=2','--codec=h264', ...(timing.audio ? ['--audio-codec=aac','--audio-bitrate=192k'] : ['--muted']),
  '--image-format=png','--crf='+(final ? 16 : 21)], {stdio:'inherit'});

const {streams} = JSON.parse(run('ffprobe',['-v','error','-show_streams','-of','json',file]));
const video = streams.find(s => s.codec_type === 'video');
const audio = streams.find(s => s.codec_type === 'audio');
assert(video && video.codec_name === 'h264' && video.width === (final?1080:540)
  && video.height === (final?1920:960) && video.avg_frame_rate === '30/1'
  && Number(video.nb_frames) === timing.frames, 'Ошибка проверки видео');
let offsets;
if (timing.audio) {
  assert(audio && audio.codec_name === 'aac' && Math.abs(Number(audio.duration)-timing.frames/30)<0.2,
    'Ошибка проверки звука');
  if (!original) offsets = require('./verify-voice.cjs').verifyVoice('public/' + timing.audio, file);
} else {
  assert(!audio && !final);
}
const status = [file, video.width+'×'+video.height, '30 FPS', timing.frames+' кадров',
  'H.264', audio ? 'AAC' : 'Без звука, временный монтаж',
  ...(offsets ? ['Сдвиг по третям ролика ' + offsets.join(' / ') + ' мс'] : [])].join(' · ');
console.log(status);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, status+'\n');
