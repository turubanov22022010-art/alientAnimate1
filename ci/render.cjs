const {execFileSync: run} = require('node:child_process');
const mode = process.argv[2];
if (process.env.GITHUB_ACTIONS !== 'true' || !['preview','final'].includes(mode))
  throw Error('Запускайте через GitHub Actions → AlienStudio');
const final = mode === 'final';
const id = final ? 'Observation001' : 'Observation001Preview';
const file = 'out/'+id+'.mp4';
require('node:fs').mkdirSync('out',{recursive:true});
run('./node_modules/.bin/remotion',['render','src/episode.jsx',id,file,
  '--concurrency=2','--codec=h264','--audio-codec=aac','--audio-bitrate=192k',
  '--image-format=png','--crf='+(final ? 16 : 21)],{stdio:'inherit'});
const {streams} = JSON.parse(run('ffprobe',['-v','error','-show_streams','-of','json',file]));
const video = streams.find(s=>s.codec_name==='h264');
const audio = streams.find(s=>s.codec_name==='aac');
if (!video || !audio || video.width !== (final?1080:540) || video.height !== (final?1920:960)
    || video.avg_frame_rate !== '30/1' || Number(video.nb_frames)!==3714
    || !(Math.abs(Number(audio.duration)-123.8)<0.2)) throw Error('Ошибка проверки MP4');
console.log(file,video.width,video.height,video.avg_frame_rate,audio.codec_name);
