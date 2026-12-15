const {test} = require('node:test');
const assert = require('node:assert/strict');
const {checkStory, ids} = require('./series.cjs');
const {speech, srt} = require('../tools/story.cjs');

for (const id of ids) {
  test('№' + id + ' · монтаж и готовность звука', () => {
    const story = checkStory(id);
    assert.equal(story.scenes.length, id === '004' ? 10 : 11);
    if (!story.audio) {
      assert.equal(story.words.length, 0);
      assert(story.pages.every(p => !!p.text));
      assert.throws(() => checkStory(id, true), /VASKO\.mp3/);
    } else {
      checkStory(id, true);
      assert.equal(story.words.length, story.pages.at(-1).b);
      assert(story.pages.every(p => p.b - p.a >= 2 && p.b - p.a <= 5));
    }
  });
}

// Synthetic test fixture only. The split hyphen and long pause come from the fixture.
const marks = [
  {text:'Где', start:0.04, end:0.19},
  {text:'то', start:0.20, end:0.35},
  {text:'рядом', start:0.38, end:0.84},
  {text:'еще', start:2.16, end:2.38},
  {text:'ближе', start:2.39, end:2.71},
];
test('Границы слов, пауза и исходная пунктуация в SRT', () => {
  const t = speech(['Где-то рядом.', '— Ещё ближе!'], marks);
  assert.deepEqual(t.words.map(w => [w.startMs, w.endMs]), [[40,350],[380,840],[2160,2380],[2390,2710]]);
  assert(t.pages[0].end < t.pages[1].start);
  assert.match(srt(t), /00:00:02,130 --> 00:00:02,935\n— Ещё ближе!/);
});
test('Чужая запись, лишнее слово и обратный интервал отвергаются', () => {
  assert.throws(() => speech(['Где-то далеко.'], marks));
  assert.throws(() => speech(['Где-то рядом.'], marks));
  assert.throws(() => speech(['Где-то рядом.'], [...marks.slice(0,2), {text:'рядом',start:2,end:1}]));
});
