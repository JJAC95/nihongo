import assert from 'node:assert';
import { LESSONS, kata } from './kana.js';
import { KATAKANA } from './katakana.js';

const hiraReading = Object.fromEntries(LESSONS.flatMap(l => l.kana.map(([c, r]) => [c, r])));
const hira = s => [...s].map(ch => String.fromCharCode(ch.charCodeAt(0) - 0x60)).join('');

// Lessons 1–7 (single kana and combos): each is the katakana twin of a hiragana with the same reading.
for (const l of KATAKANA.slice(0, 7))
  for (const [c, r] of l.kana) {
    assert.equal(kata(hira(c)), c, `${c} is not katakana`);
    assert.equal(hiraReading[hira(c)], r, `${c} should read like ${hira(c)}`);
  }

// No card id (kana:<char or word>) shared within katakana or with hiragana.
const ids = [...LESSONS, ...KATAKANA].flatMap(l => l.kana.map(k => k[0]));
assert.equal(new Set(ids).size, ids.length, 'duplicate card');

// Word lessons only use katakana taught earlier, plus the long-vowel dash ー.
const taught = new Set(['ー']);
KATAKANA.forEach((l, i) => {
  for (const [c] of l.kana) {
    if ([...c].length > 2 || i >= 7) for (const ch of c)
      assert.ok(taught.has(ch) || l.kana.some(k => k[0] === ch) || /[ァィゥェォッャュョ]/.test(ch), `${c}: ${ch} not taught before lesson ${i + 1}`);
  }
  for (const [c] of l.kana) for (const ch of c) taught.add(ch);
});
assert.equal(KATAKANA.length, 10);
console.log('ok');
