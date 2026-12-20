import assert from 'node:assert';
import { LESSONS, GRID, GRID_VOICED } from './kana.js';

const all = LESSONS.flatMap(l => l.kana);
const reading = Object.fromEntries(all.map(([c, r]) => [c, r]));

// Rule-generated readings match the real ones.
const expect = {
  が: 'ga', ぎ: 'gi', ざ: 'za', じ: 'ji', ず: 'zu', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de',
  ば: 'ba', ぶ: 'bu', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぽ: 'po',
  きゃ: 'kya', しゅ: 'shu', ちょ: 'cho', じゃ: 'ja', にゅ: 'nyu', ぴょ: 'pyo',
  し: 'shi', ち: 'chi', つ: 'tsu', ふ: 'fu', を: 'o', ん: 'n',
};
for (const [c, r] of Object.entries(expect)) assert.equal(reading[c], r, c);

// Every chart cell is taught somewhere, and no kana is taught twice (card ids are kana:<char>).
for (const c of [...GRID, ...GRID_VOICED].join('').replaceAll('・', '')) assert.ok(reading[c], `${c} not taught`);
assert.equal(new Set(all.map(k => k[0])).size, all.length, 'duplicate kana');
assert.equal(all.length, 46 + 25 + 33 + 8);
console.log('ok');
