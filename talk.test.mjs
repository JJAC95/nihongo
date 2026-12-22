import assert from 'node:assert/strict';
import { TALK, COUNTRIES, JOBS } from './talk.js';

const cards = TALK.flatMap(l => [...(l.words ?? []), ...l.cards]);
const ids = cards.map(c => c.id);
assert.equal(new Set(ids).size, ids.length, 'card ids are unique');
for (const list of [COUNTRIES, JOBS]) {
  assert.equal(new Set(list.map(o => o.id)).size, list.length, 'option ids are unique');
  for (const o of list) assert.ok(o.id && o.jp && o.romaji && o.en, JSON.stringify(o));
}
for (const l of TALK) {
  assert.ok(l.unit && l.title && l.intro && l.dialogue.length, l.title);
  for (const d of l.dialogue) assert.ok(['them', 'you'].includes(d.who) && d.jp && d.romaji && d.en, d.jp);
}
for (const c of cards) {
  assert.ok(c.jp && c.romaji, c.id);
  if (c.type === 'listen') {
    assert.equal(c.wrong.length, 3, c.id);
    assert.ok(!c.wrong.includes(c.en), c.id + ': right answer among the wrong ones');
  } else if (c.type === 'say') assert.ok(c.prompt, c.id);
  else assert.ok(c.en, c.id); // word card
  // Personal slots are filled only in jp/romaji/en/prompt/hear, never in notes; their lines aren't yours to personalise.
  assert.ok(!/\{(name|country|job)\}/.test(c.note ?? ''), c.id + ': slot in note');
}
// No kanji until the kanji step (house rule).
assert.ok(!/[\u4e00-\u9fff]/.test(JSON.stringify(TALK) + JSON.stringify([COUNTRIES, JOBS])), 'kanji in Talk content');
console.log('ok');
