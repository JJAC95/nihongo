import { review, due } from './srs.js';
import { LESSONS, GRID, GRID_VOICED } from './kana.js';
import { GRAMMAR, grammarCards } from './grammar.js';

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

// ---- Saved state (progress + settings), kept in this browser ----
const KEY = 'nihongo';
const DEFAULTS = { progress: {}, settings: { romaji: 'auto' }, unitsDone: 0 };
const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
// Settings merged one level deeper, so settings added later get their defaults on phones with older saves.
const state = { ...DEFAULTS, ...saved, settings: { ...DEFAULTS.settings, ...saved.settings } };
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

// ---- Courses: ordered lessons that unlock one at a time. Progress is state.<course>Lesson. ----
const COURSES = {
  kana: { lessons: LESSONS, cards: i => LESSONS[i].kana.map(([c, answer, note]) => ({ id: 'kana:' + c, jp: c, answer, note })) },
  grammar: { lessons: GRAMMAR, cards: i => grammarCards(GRAMMAR[i]) },
};
const done = course => state[course + 'Lesson'] ?? 0;
const learnedCards = () => Object.entries(COURSES).flatMap(([name, c]) =>
  c.lessons.slice(0, done(name)).flatMap((_, i) => c.cards(i)));
const READING = Object.fromEntries(LESSONS.flatMap(l => l.kana.map(([c, r]) => [c, r])));

// ---- Helpers ----
const attr = s => String(s).replaceAll('"', '&quot;'); // text going inside an HTML attribute
const AUTO_HIDE_AFTER = 2; // Auto mode: romaji goes behind the eye once this many units are done
function romaji(text) {
  if (!text) return '';
  const { romaji: mode } = state.settings;
  const hidden = mode === 'hide' || (mode === 'auto' && state.unitsDone >= AUTO_HIDE_AFTER);
  return hidden
    ? `<div class="romaji"><button class="peek" data-act="peek" data-text="${attr(text)}" aria-label="Show romaji">👁</button></div>`
    : `<div class="romaji">${text}</div>`;
}
function speak(text) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// ---- Review session (its own screen at #review) ----
let session = null; // { queue: [...cards], shown: bool, done: n, back: '#tab', learn?: { course, i } }

function startReview(cards, back = '#today', learn) {
  session = { queue: cards, shown: false, done: 0, back, learn };
  if (location.hash === '#review') render(); else location.hash = '#review';
}

function answer(correct) {
  const card = session.queue.shift();
  state.progress[card.id] = review(state.progress[card.id], correct);
  save();
  if (correct) session.done++;
  else session.queue.push(card); // missed: see it again before the session ends
  session.shown = false;
  render();
}

function reviewView() {
  const card = session.queue[0];
  if (!card) {
    const { done: n, back, learn } = session;
    session = null;
    // A lesson counts as learned once its first practice round is finished, not when it's started.
    if (learn && learn.i === done(learn.course)) { state[learn.course + 'Lesson'] = learn.i + 1; save(); }
    return `<div class="card"><p class="big">お疲れ様!</p><p class="muted">Otsukaresama, nice work. ${n} card${n === 1 ? '' : 's'} done.</p></div>
      <button class="secondary wide" data-act="go" data-href="${back}">Back</button>`;
  }
  const long = card.jp.length > 3 ? ' long' : '';
  const say = card.say ?? card.jp;
  // Blanked cards: audio and the full sentence only after the answer is shown.
  const audio = say === card.jp || session.shown
    ? `<button class="speak" data-act="speak" data-text="${attr(say)}" aria-label="Play audio">🔊</button>` : '';
  return `<p class="muted">${session.queue.length} left</p>
    <div class="card">
      ${card.prompt ? `<p class="muted">${card.prompt}</p>` : ''}
      <div class="jp${long}" lang="ja">${session.shown ? say : card.jp}</div>
      ${romaji(card.romaji)}
      ${audio}
      ${session.shown ? `<div class="answer">${card.answer}</div><div class="note">${card.note ?? ''}</div>` : ''}
    </div>
    ${session.shown
      ? `<div class="row"><button class="secondary" data-act="again">Again</button><button class="good" data-act="got">Got it</button></div>`
      : `<button class="wide" data-act="show">Show answer</button>`}`;
}

// ---- Kana tab ----
function chart(rows, learned) {
  return `<table class="grid">${rows.map(r => `<tr>${[...r].map(c => c === '・' ? '<td></td>' :
    `<td><button class="${learned.has(c) ? '' : 'dim'}" data-act="speak" data-text="${c}" lang="ja">${c}<small>${READING[c]}</small></button></td>`
  ).join('')}</tr>`).join('')}</table>`;
}

function lessonList(course) {
  const n = done(course);
  return COURSES[course].lessons.map((l, i) => {
    const status = i < n ? '✓' : i === n ? 'Next' : '🔒';
    const inner = `<span>${i + 1}. ${l.title}</span><span class="muted">${status}</span>`;
    return i <= n ? `<a class="lesson" href="#${course}/${i}">${inner}</a>` : `<div class="lesson locked">${inner}</div>`;
  }).join('');
}

function lessonPage(course, i, body) {
  const l = COURSES[course].lessons[i];
  if (!l || i > done(course)) return VIEWS[course]();
  return `<a href="#${course}" class="back muted">‹ All lessons</a>
    <h2>${i + 1}. ${l.title}</h2>${l.intro}${body(l)}
    <button class="wide" data-act="learn" data-course="${course}" data-lesson="${i}">${i < done(course) ? 'Practise again' : 'Learn these →'}</button>`;
}

function kanaHome() {
  const learned = new Set(LESSONS.slice(0, done('kana')).flatMap(l => l.kana.map(k => k[0])));
  return `<p class="muted">Tap any kana to hear it. Faded ones are still to come.</p>
    ${chart(GRID, learned)}
    <h3>With ゛ and ゜</h3>${chart(GRID_VOICED, learned)}
    <h2>Lessons</h2>${lessonList('kana')}`;
}
const kanaTiles = l => `<div class="tiles">${l.kana.map(([c, r]) =>
  `<button data-act="speak" data-text="${c}"><span class="k" lang="ja">${c}</span>${r}</button>`).join('')}</div>`;

// ---- Grammar tab ----
const example = ex => `<div class="ex">
  <div class="exline"><span class="exjp" lang="ja">${ex.jp}</span>
    <button class="speak" data-act="speak" data-text="${attr(ex.jp)}" aria-label="Play audio">🔊</button></div>
  ${romaji(ex.romaji)}
  <div class="muted">${ex.en}</div>
  <details><summary>Break it down</summary><div class="chips">${ex.parts.map(p =>
    `<span class="chip${p.particle ? ' particle' : ''}"><b lang="ja">${p.t}</b><small>${p.r}</small><i>${p.g}</i></span>`).join('')}</div></details>
</div>`;
const grammarExamples = l => `<h3>Examples</h3>${l.examples.map(example).join('')}`;

// ---- Tabs ----
const VIEWS = {
  today() {
    const n = due(learnedCards(), state.progress).length;
    if (!done('kana') && !done('grammar')) return `<p>Nothing to review yet.</p><a class="btn wide" href="#kana/0">Start kana lesson 1 →</a>`;
    return `<p class="muted">Due now</p><p class="big">${n}</p>
      ${n ? `<button class="wide" data-act="start">Start review</button>`
          : `<p class="muted">All caught up. Come back later, or learn a new lesson.</p>`}`;
  },
  review: () => session ? reviewView() : VIEWS.today(),
  kana: arg => arg === undefined ? kanaHome() : lessonPage('kana', Number(arg), kanaTiles),
  grammar: arg => arg === undefined
    ? `<p class="muted">How sentences fit together: word order, then particles as role tags. Tap "Break it down" on any example to see each word's job.</p>
       <h2>Lessons</h2>${lessonList('grammar')}`
    : lessonPage('grammar', Number(arg), grammarExamples),
  talk: () => `<p class="muted">Conversation units arrive in step 4.</p>`,
  settings() {
    const opt = (v, title, desc) => `<label class="opt">
      <input type="radio" name="romaji" value="${v}" ${state.settings.romaji === v ? 'checked' : ''}>
      <span><strong>${title}</strong><br><span class="muted">${desc}</span></span></label>`;
    return `<h2>Romaji</h2>
      ${opt('show', 'Always show', 'Romaji under every Japanese line.')}
      ${opt('hide', 'Hidden', 'Tap 👁 to peek when stuck.')}
      ${opt('auto', 'Auto', `Shown at first, hidden behind 👁 after ${AUTO_HIDE_AFTER} conversation units.`)}`;
  },
};

const view = document.getElementById('view');
function render() {
  const [hash, arg] = location.hash.slice(1).split('/');
  const tab = VIEWS[hash] ? hash : 'today';
  document.querySelectorAll('nav a').forEach(a =>
    a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  view.innerHTML = VIEWS[tab](arg);
  scrollTo(0, 0);
}

// One click handler for the whole view: buttons say what they do via data-act.
view.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'start') startReview(due(learnedCards(), state.progress));
  else if (act === 'learn') {
    const { course } = b.dataset, i = Number(b.dataset.lesson);
    startReview(shuffle(COURSES[course].cards(i)), '#' + course, { course, i });
  }
  else if (act === 'show') { session.shown = true; render(); }
  else if (act === 'again') answer(false);
  else if (act === 'got') answer(true);
  else if (act === 'go') location.replace(b.dataset.href); // don't leave #review in history
  else if (act === 'speak') speak(b.dataset.text);
  else if (act === 'peek') b.replaceWith(b.dataset.text);
});
view.addEventListener('change', e => {
  if (e.target.name === 'romaji') { state.settings.romaji = e.target.value; save(); }
});
addEventListener('hashchange', render);
render();
