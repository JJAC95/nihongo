// Spaced review (Leitner boxes). A card's progress entry is { box, due } (due = ms timestamp).
// ponytail: fixed intervals, no per-card ease like Anki's SM-2; swap in SM-2 if reviews feel too samey.
export const INTERVALS = [0, 1, 3, 7, 14, 30]; // days to wait in each box

// Due at 4am local time, `days` days after the current study day (a day runs 4am to 4am, like Anki).
// setDate/setHours instead of adding milliseconds keeps 4am right across daylight-saving changes.
function dueOn(now, days) {
  const d = new Date(now - 4 * 3600000);
  d.setDate(d.getDate() + days);
  d.setHours(4, 0, 0, 0);
  return d.getTime();
}

// Right: up one box, wait longer. Wrong: back to box 0, due again now.
// Right on a card that isn't due yet (extra practice) changes nothing: cramming shouldn't skip boxes.
export function review(entry, correct, now = Date.now()) {
  if (correct && entry && entry.due > now) return entry;
  const box = correct ? Math.min((entry?.box ?? 0) + 1, INTERVALS.length - 1) : 0;
  return { box, due: correct ? dueOn(now, INTERVALS[box]) : now };
}

// Cards to show now: ones already started that are due, then up to `newLimit` never-seen ones.
export function due(cards, progress, now = Date.now(), newLimit = 5) {
  const started = cards.filter(c => progress[c.id] && progress[c.id].due <= now)
    .sort((a, b) => progress[a.id].due - progress[b.id].due);
  const fresh = cards.filter(c => !progress[c.id]).slice(0, newLimit);
  return [...started, ...fresh];
}
