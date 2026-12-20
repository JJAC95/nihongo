import assert from 'node:assert';
import { review, due } from './srs.js';

const at = (d, h) => new Date(2027, 0, d, h).getTime(); // local time, January 2027
const now = at(5, 21); // 9pm on the 5th

// New card, right: box 1, due 4am tomorrow (not 9pm), so a morning review catches it.
assert.deepEqual(review(undefined, true, now), { box: 1, due: at(6, 4) });
// 2am still belongs to the day before: "tomorrow" is 4am, two hours away.
assert.equal(review(undefined, true, at(6, 2)).due, at(6, 4));
// Box 2 waits 3 days. Wrong: back to box 0, due right away.
assert.deepEqual(review({ box: 1, due: now }, true, now), { box: 2, due: at(8, 4) });
assert.deepEqual(review({ box: 4, due: 0 }, false, now), { box: 0, due: now });
// Extra practice before it's due: right changes nothing, wrong still resets.
assert.deepEqual(review({ box: 3, due: now + 5 }, true, now), { box: 3, due: now + 5 });
assert.equal(review({ box: 3, due: now + 5 }, false, now).box, 0);
// Top box stays at the top.
assert.equal(review({ box: 5, due: 0 }, true, now).box, 5);

const cards = ['a', 'b', 'c', 'd'].map(id => ({ id }));
const progress = { a: { box: 1, due: now + 1 }, b: { box: 2, due: now - 5 }, c: { box: 0, due: now - 9 } };
// Due ones oldest first, not-yet-due skipped, then new cards up to the limit.
assert.deepEqual(due(cards, progress, now, 1).map(c => c.id), ['c', 'b', 'd']);
assert.deepEqual(due(cards, progress, now, 0).map(c => c.id), ['c', 'b']);
console.log('ok');
