const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');

// Compare decoded audio in 10 ms windows. Neither input is rewritten.
function envelope(file) {
  const pcm = execFileSync('ffmpeg', [
    '-v', 'error', '-i', file, '-map', '0:a:0', '-ac', '1', '-ar', '8000', '-f', 's16le', '-'
  ], {maxBuffer: 16 * 1024 * 1024});
  const rms = [];
  for (let i = 0; i + 160 <= pcm.length; i += 160) {
    let sum = 0;
    for (let j = 0; j < 160; j += 2) sum += pcm.readInt16LE(i + j) ** 2;
    rms.push(Math.sqrt(sum / 80));
  }
  return rms;
}

function verifyVoice(source, output) {
  const a = envelope(source), b = envelope(output);
  assert(a.length && b.length >= a.length - 3, 'Дорожка обрезана');
  const results = [];
  for (let part = 0; part < 3; part++) {
    const from = Math.floor(a.length * part / 3);
    const end = Math.floor(a.length * (part + 1) / 3);
    let best = -1, offset;
    for (let shift = -15; shift <= 15; shift++) {
      let product = 0, x = 0, y = 0;
      for (let i = from; i < end; i++) {
        const v = b[i + shift] || 0;
        product += a[i] * v;
        x += a[i] ** 2;
        y += v ** 2;
      }
      const similarity = product / Math.sqrt(x*y);
      if (similarity > best) { best = similarity; offset = shift * 10; }
    }
    assert(best > 0.95 && Math.abs(offset) <= 30,
      'Проверить озвучку в части ' + (part + 1) + ', сдвиг ' + offset + ' мс');
    results.push(offset);
  }
  return results;
}

module.exports = {verifyVoice};
