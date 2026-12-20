// Spaced review (Leitner boxes). A card's progress entry is { box, due } (due = ms timestamp).
// ponytail: fixed intervals, no per-card ease like Anki's SM-2; swap in SM-2 if reviews feel too samey.
const DAY = 86400000;
export const INTERVALS = [0, 1, 3, 7, 14, 30].map(d => d * DAY);

// Right: up one box, wait longer. Wrong: back to box 0, due again now.
// Right on a card that isn't due yet (extra practice) changes nothing: cramming shouldn't skip boxes.
export function review(entry, correct, now = Date.now()) {
  if (correct && entry && entry.due > now) return entry;
  const box = correct ? Math.min((entry?.box ?? 0) + 1, INTERVALS.length - 1) : 0;
  return { box, due: now + (correct ? INTERVALS[box] : 0) };
}

// Cards to show now: ones already started that are due, then up to `newLimit` never-seen ones.
export function due(cards, progress, now = Date.now(), newLimit = 5) {
  const started = cards.filter(c => progress[c.id] && progress[c.id].due <= now)
    .sort((a, b) => progress[a.id].due - progress[b.id].due);
  const fresh = cards.filter(c => !progress[c.id]).slice(0, newLimit);
  return [...started, ...fresh];
}
