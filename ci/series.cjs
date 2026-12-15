const fs = require('node:fs');
const assert = require('node:assert/strict');
const {ids, outputs} = require('../tools/story.cjs');

function checkStory(id, final = false) {
  assert(ids.includes(id), 'Неизвестный выпуск');
  const {t, files} = outputs(id);
  for (const [file, expected] of Object.entries(files)) {
    assert(fs.readFileSync(__dirname + '/../' + file, 'utf8').replaceAll('\r','') === expected,
      'Обновите субтитры командой node tools/story.cjs ' + id);
  }
  assert(t.scenes[0].from === 0 && t.fps === 30);
  let previous = -1;
  for (const scene of t.scenes) {
    assert(scene.beats.length > 0);
    for (const beat of scene.beats) {
      const frame = scene.from + beat;
      assert(frame > previous && frame < t.frames, scene.name);
      previous = frame;
    }
  }
  assert(t.pages.every((p,i) => p.end > p.start && (!i || p.start >= t.pages[i-1].end)));
  assert(t.pages.at(-1).end <= Math.ceil(t.frames*1000/t.fps));
  assert(!final || (t.audio && t.words.length), 'Для финала нужны VASKO.mp3 и метки слов №' + id);
  return t;
}

module.exports = {checkStory, ids};
