import { review, due } from './srs.js';

// ---- Saved state (progress + settings), kept in this browser ----
const KEY = 'nihongo';
const state = Object.assign({ progress: {}, settings: { romaji: 'auto' }, unitsDone: 0 },
  JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

// ---- Cards. Placeholder deck until step 2 brings the full hiragana. ----
const CARDS = [
  { id: 'kana:a', jp: 'あ', answer: 'a', note: 'as in "ah"' },
  { id: 'kana:i', jp: 'い', answer: 'i', note: 'as in "eat"' },
  { id: 'kana:u', jp: 'う', answer: 'u', note: 'as in "food", lips relaxed' },
  { id: 'kana:e', jp: 'え', answer: 'e', note: 'as in "get"' },
  { id: 'kana:o', jp: 'お', answer: 'o', note: 'as in "go", short' },
];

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

// ---- Review session ----
let session = null; // { queue: [...cards], shown: bool, done: n }

function startReview() {
  session = { queue: due(CARDS, state.progress), shown: false, done: 0 };
  render();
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
    const n = session.done;
    session = null;
    return `<div class="card"><p class="big">お疲れ様!</p><p class="muted">Otsukaresama, nice work. ${n} card${n === 1 ? '' : 's'} done.</p></div>
      <button class="secondary" data-act="home" style="width:100%">Back</button>`;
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
      : `<button data-act="show" style="width:100%">Show answer</button>`}`;
}

// ---- Tabs ----
const VIEWS = {
  today() {
    if (session) return reviewView();
    const n = due(CARDS, state.progress).length;
    return `<p class="muted">Due now</p><p class="big">${n}</p>
      ${n ? `<button data-act="start" style="width:100%">Start review</button>`
          : `<p class="muted">All caught up. Come back later.</p>`}`;
  },
  kana: () => `<p class="muted">Hiragana grid and rules arrive in step 2.</p>`,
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
  const tab = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'today';
  document.querySelectorAll('nav a').forEach(a =>
    a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  view.innerHTML = VIEWS[tab]();
}

// One click handler for the whole view: buttons say what they do via data-act.
view.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'start') startReview();
  else if (act === 'show') { session.shown = true; render(); }
  else if (act === 'again') answer(false);
  else if (act === 'got') answer(true);
  else if (act === 'home') render();
  else if (act === 'speak') speak(b.dataset.text);
  else if (act === 'peek') b.replaceWith(b.dataset.text);
});
view.addEventListener('change', e => {
  if (e.target.name === 'romaji') { state.settings.romaji = e.target.value; save(); }
});
addEventListener('hashchange', render);
render();
