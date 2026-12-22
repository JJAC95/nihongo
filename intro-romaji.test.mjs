// Every bit of Japanese in explanations must be tagged with its romaji: <span lang="ja" data-r="romaji">…</span>.
import assert from 'node:assert/strict';
import { LESSONS } from './kana.js';
import { KATAKANA } from './katakana.js';
import { GRAMMAR } from './grammar.js';
import { TALK } from './talk.js';

const TAG = /<span lang="ja" data-r="[^"]*">([^<]*)<\/span>/g;
const JP = /[\u3041-\u30ff\u4e00-\u9fff]/;
const texts = [
  ...[...LESSONS, ...KATAKANA, ...GRAMMAR, ...TALK].map(l => [l.title, l.intro]),
  ...TALK.flatMap(l => l.cards.filter(c => c.note).map(c => [c.id, c.note])),
];
for (const [where, html] of texts) {
  for (const [, inner] of html.matchAll(TAG)) assert.ok(JP.test(inner), `${where}: tag with no Japanese in it: ${inner}`);
  const left = html.replace(TAG, '').match(new RegExp(JP.source + '[^<]{0,12}'));
  assert.ok(!left, `${where}: untagged Japanese "${left?.[0]}"`);
}
console.log('ok');
