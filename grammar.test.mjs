import assert from 'node:assert';
import { GRAMMAR, grammarCards } from './grammar.js';

for (const l of GRAMMAR) {
  for (const ex of l.examples) {
    for (const p of ex.parts) assert.ok(p.r && p.g, `${ex.jp}: "${p.t}" needs romaji and meaning`);
    assert.match(ex.jp, /^[\u3041-\u309f ]+$/, `${ex.jp}: hiragana only until katakana/kanji are taught`);
  }
  const cards = grammarCards(l);
  // A particle lesson must actually blank its particles.
  for (const f of l.focus) assert.ok(cards.some(c => c.answer.startsWith(f + ' ')), `${l.title}: no card blanks ${f}`);
}

// Exact output for one card: spacing, the blank, and the answer.
const [card] = grammarCards(GRAMMAR.find(l => l.title.startsWith('を')));
assert.deepEqual(card, {
  id: 'gram:みずをください', say: 'みずを ください', jp: 'みず＿ ください',
  romaji: 'mizu ___ kudasai', prompt: 'Water, please.', answer: 'を (o): object',
});
const all = GRAMMAR.flatMap(l => grammarCards(l));
assert.equal(new Set(all.map(c => c.id)).size, all.length, 'duplicate example sentence');
// Two cards with the same front would have two "right" answers.
const fronts = all.map(c => c.jp + '|' + (c.prompt ?? ''));
assert.equal(new Set(fronts).size, fronts.length, 'two cards share a front');
// Spacing: a space between words, particles and です stay attached.
assert.equal(GRAMMAR[0].examples[2].jp, 'あした きょうとに いきます');
console.log('ok');
