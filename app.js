import { review, due } from './srs.js';
import { LESSONS, GRID, GRID_VOICED } from './kana.js';

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

// ---- Saved state (progress + settings), kept in this browser ----
const KEY = 'nihongo';
const state = Object.assign({ progress: {}, settings: { romaji: 'auto' }, unitsDone: 0, kanaLesson: 0 },
  JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

// ---- Cards: one per kana in each learned lesson ----
const lessonCards = i => LESSONS[i].kana.map(([c, answer, note]) => ({ id: 'kana:' + c, jp: c, answer, note }));
const learnedCards = () => LESSONS.slice(0, state.kanaLesson).flatMap((_, i) => lessonCards(i));
const READING = Object.fromEntries(LESSONS.flatMap(l => l.kana.map(([c, r]) => [c, r])));

// ---- Helpers ----
const AUTO_HIDE_AFTER = 2; // Auto mode: romaji goes behind the eye once this many units are done
function romaji(text) {
  if (!text) return '';
  const { romaji: mode } = state.settings;
  const hidden = mode === 'hide' || (mode === 'auto' && state.unitsDone >= AUTO_HIDE_AFTER);
  return hidden
    ? `<div class="romaji"><button class="peek" data-act="peek" data-text="${text}" aria-label="Show romaji">👁</button></div>`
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
let session = null; // { queue: [...cards], shown: bool, done: n, back: '#tab' }

function startReview(cards, back = '#today') {
  session = { queue: cards, shown: false, done: 0, back };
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
    const { done: n, back } = session;
    session = null;
    return `<div class="card"><p class="big">お疲れ様!</p><p class="muted">Otsukaresama, nice work. ${n} card${n === 1 ? '' : 's'} done.</p></div>
      <button class="secondary wide" data-act="go" data-href="${back}">Back</button>`;
  }
  const long = card.jp.length > 3 ? ' long' : '';
  return `<p class="muted">${session.queue.length} left</p>
    <div class="card">
      <div class="jp${long}">${card.jp}</div>
      ${romaji(card.romaji)}
      <button class="speak" data-act="speak" data-text="${card.jp}" aria-label="Play audio">🔊</button>
      ${session.shown ? `<div class="answer">${card.answer}</div><div class="note">${card.note ?? ''}</div>` : ''}
    </div>
    ${session.shown
      ? `<div class="row"><button class="secondary" data-act="again">Again</button><button class="good" data-act="got">Got it</button></div>`
      : `<button class="wide" data-act="show">Show answer</button>`}`;
}

// ---- Kana tab ----
function chart(rows, learned) {
  return `<table class="grid">${rows.map(r => `<tr>${[...r].map(c => c === '・' ? '<td></td>' :
    `<td><button class="${learned.has(c) ? '' : 'dim'}" data-act="speak" data-text="${c}">${c}<small>${READING[c]}</small></button></td>`
  ).join('')}</tr>`).join('')}</table>`;
}

function kanaHome() {
  const learned = new Set(LESSONS.slice(0, state.kanaLesson).flatMap(l => l.kana.map(k => k[0])));
  const list = LESSONS.map((l, i) => {
    const status = i < state.kanaLesson ? '✓' : i === state.kanaLesson ? 'Next' : '🔒';
    const inner = `<span>${i + 1}. ${l.title}</span><span class="muted">${status}</span>`;
    return i <= state.kanaLesson ? `<a class="lesson" href="#kana/${i}">${inner}</a>` : `<div class="lesson locked">${inner}</div>`;
  }).join('');
  return `<p class="muted">Tap any kana to hear it. Faded ones are still to come.</p>
    ${chart(GRID, learned)}
    <h3>With ゛ and ゜</h3>${chart(GRID_VOICED, learned)}
    <h2>Lessons</h2>${list}`;
}

function kanaLesson(i) {
  const l = LESSONS[i];
  if (!l || i > state.kanaLesson) return kanaHome();
  return `<a href="#kana" class="muted">‹ All lessons</a>
    <h2>${i + 1}. ${l.title}</h2>${l.intro}
    <div class="tiles">${l.kana.map(([c, r]) =>
      `<button data-act="speak" data-text="${c}"><span class="k">${c}</span>${r}</button>`).join('')}</div>
    <button class="wide" data-act="learn" data-lesson="${i}">${i < state.kanaLesson ? 'Practise again' : 'Learn these →'}</button>`;
}

// ---- Tabs ----
const VIEWS = {
  today() {
    const n = due(learnedCards(), state.progress).length;
    if (!state.kanaLesson) return `<p>Nothing to review yet.</p><a class="btn wide" href="#kana/0">Start kana lesson 1 →</a>`;
    return `<p class="muted">Due now</p><p class="big">${n}</p>
      ${n ? `<button class="wide" data-act="start">Start review</button>`
          : `<p class="muted">All caught up. Come back later, or learn the next kana lesson.</p>`}`;
  },
  review: () => session ? reviewView() : VIEWS.today(),
  kana: arg => arg === undefined ? kanaHome() : kanaLesson(Number(arg)),
  grammar: () => `<p class="muted">Particles and sentence breakdowns arrive in step 3.</p>`,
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
    const i = Number(b.dataset.lesson);
    if (i === state.kanaLesson) { state.kanaLesson++; save(); }
    startReview(shuffle(lessonCards(i)), '#kana');
  }
  else if (act === 'show') { session.shown = true; render(); }
  else if (act === 'again') answer(false);
  else if (act === 'got') answer(true);
  else if (act === 'go') location.hash = b.dataset.href;
  else if (act === 'speak') speak(b.dataset.text);
  else if (act === 'peek') b.replaceWith(b.dataset.text);
});
view.addEventListener('change', e => {
  if (e.target.name === 'romaji') { state.settings.romaji = e.target.value; save(); }
});
addEventListener('hashchange', render);
render();
