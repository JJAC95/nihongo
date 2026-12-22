import { review, due } from './srs.js';
import { LESSONS, GRID, GRID_VOICED, kata } from './kana.js';
import { KATAKANA } from './katakana.js';
import { GRAMMAR, grammarCards } from './grammar.js';

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

// ---- Saved state (progress + settings), kept in this browser ----
const KEY = 'nihongo';
const DEFAULTS = { progress: {}, settings: { romaji: 'auto' } };
const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
// Settings merged one level deeper, so settings added later get their defaults on phones with older saves.
const state = { ...DEFAULTS, ...saved, settings: { ...DEFAULTS.settings, ...saved.settings } };
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

// ---- Courses: ordered lessons that unlock one at a time. Progress is state.<course>Lesson. ----
const kanaCards = lessons => i => lessons[i].kana.map(([c, answer, note]) => ({ id: 'kana:' + c, jp: c, answer, note }));
const COURSES = {
  kana: { lessons: LESSONS, cards: kanaCards(LESSONS) },
  kata: { lessons: KATAKANA, cards: kanaCards(KATAKANA) },
  grammar: { lessons: GRAMMAR, cards: i => grammarCards(GRAMMAR[i]) },
};
const done = course => state[course + 'Lesson'] ?? 0;
const NAMES = { kana: 'hiragana', kata: 'katakana', grammar: 'grammar' };
const learnedCards = () => Object.entries(COURSES).flatMap(([name, c]) =>
  c.lessons.slice(0, done(name)).flatMap((_, i) => c.cards(i)));
const READING = Object.fromEntries([...LESSONS, ...KATAKANA].flatMap(l => l.kana.map(([c, r]) => [c, r])));
const BASIC_HIRAGANA = 10; // hiragana lessons 1–10 = the basic grid; katakana is suggested after these

// ---- Helpers ----
const attr = s => String(s).replaceAll('"', '&quot;'); // text going inside an HTML attribute
const AUTO_HIDE_AFTER = 2; // Auto mode: romaji goes behind the eye once this many units are done
function romaji(text) {
  if (!text) return '';
  const { romaji: mode } = state.settings;
  const hidden = mode === 'hide' || (mode === 'auto' && done('talk') >= AUTO_HIDE_AFTER);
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
  const audio = (say === card.jp && !card.id.startsWith('kana:')) || session.shown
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

// "Next: hiragana 3 · S row →", or nothing when the course is finished.
function nextLesson(course) {
  const n = done(course), l = COURSES[course].lessons[n];
  return l ? `<a class="btn wide" href="#${course}/${n}">Next: ${NAMES[course]} ${n + 1} · ${l.title} →</a>` : '';
}

// Nudges for lessons a lesson builds on (lesson.needs = { course: n }). Links go to where you're up to.
const needsNudges = l => Object.entries(l.needs ?? {}).filter(([c, n]) => done(c) < n).map(([c, n]) =>
  `<a class="nudge" href="#${c}/${done(c)}">This builds on ${NAMES[c]} lessons up to ${n}: ${COURSES[c].lessons[n - 1].title}. Go to ${NAMES[c]} lesson ${done(c) + 1} →</a>`).join('');

function lessonPage(course, i, body) {
  const l = COURSES[course].lessons[i];
  if (!l || i > done(course)) return VIEWS[course]();
  return `<a href="#${course}" class="back muted">‹ All lessons</a>
    <h2>${i + 1}. ${l.title}</h2>${needsNudges(l)}${l.intro}${body(l)}
    <button class="wide" data-act="learn" data-course="${course}" data-lesson="${i}">${i < done(course) ? 'Practise again' : 'Learn these →'}</button>`;
}

// Kana home for either alphabet: sub-tabs, the chart, a nudge, the lesson list.
function kanaHome(course) {
  const kataMode = course === 'kata';
  const conv = kataMode ? kata : c => c;
  const learned = new Set(COURSES[course].lessons.slice(0, done(course)).flatMap(l => l.kana.map(k => k[0])));
  const tab = (c, label) => `<a href="#${c}" ${c === course ? 'aria-current="page"' : ''}>${label}</a>`;
  const nudge = !kataMode && done('kana') >= BASIC_HIRAGANA && !done('kata')
    ? `<a class="nudge" href="#kata">Ready for katakana? Same grid, same rules, new shapes →</a>`
    : kataMode && done('kana') < BASIC_HIRAGANA
      ? `<p class="muted">Works best after hiragana lessons 1–${BASIC_HIRAGANA} (the basic grid), but go ahead if you like.</p>` : '';
  return `<div class="subtabs">${tab('kana', '<span lang="ja">ひらがな</span> Hiragana')}${tab('kata', '<span lang="ja">カタカナ</span> Katakana')}</div>
    ${nudge}${nextLesson(course)}
    <p class="muted">Tap any kana to hear it. Faded ones are still to come.</p>
    ${chart(GRID.map(conv), learned)}
    <h3>With ゛ and ゜</h3>${chart(GRID_VOICED.map(conv), learned)}
    <h2>Lessons</h2>${lessonList(course)}`;
}

// Lesson body: tiles for single kana (with the hiragana twin under katakana), a list for words, then shape tips.
function kanaTiles(l) {
  const isWords = l.kana.some(([c]) => [...c].length > 2);
  // A katakana's hiragana twin sits 0x60 before it in Unicode (カ→か). Hiragana tiles get no twin.
  const twin = c => /^[\u30a1-\u30f3]([ャュョ])?$/.test(c) ? [...c].map(ch => String.fromCharCode(ch.charCodeAt(0) - 0x60)).join('') : '';
  const body = isWords
    ? l.kana.map(([c, r, note]) => `<div class="ex"><div class="exline"><span class="exjp" lang="ja">${c}</span>
        <button class="speak" data-act="speak" data-text="${attr(c)}" aria-label="Play audio">🔊</button></div>
        ${romaji(r)}<div class="muted">${note ?? ''}</div></div>`).join('')
    : `<div class="tiles">${l.kana.map(([c, r]) => `<button data-act="speak" data-text="${attr(c)}">
        <span class="k" lang="ja">${c}</span>${r}${twin(c) ? `<small lang="ja">${twin(c)}</small>` : ''}</button>`).join('')}</div>`;
  const tips = isWords ? [] : l.kana.filter(([, , note]) => note && !note.startsWith('twin of '));
  return body + (tips.length ? `<h3>Notes</h3><ul class="tips">${tips.map(([c, , note]) =>
    `<li><b lang="ja">${c}</b> ${note}</li>`).join('')}</ul>` : '');
}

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
    if (Object.keys(COURSES).every(c => !done(c))) return `<h2>ようこそ! Welcome</h2>
      <p>Start with hiragana: the grid and the rules behind it. Letters you already know will just go fast.</p>
      <a class="btn wide" href="#kana/0">Start hiragana lesson 1 →</a>
      <p class="muted">Grammar is open any time too. Everything you learn comes back here for review.</p>`;
    return `<p class="muted">Due now</p><p class="big">${n}</p>
      ${n ? `<button class="wide" data-act="start">Start review</button>`
          : `<p class="muted">All caught up. Come back later, or keep going:</p>
             ${['kana', 'kata', 'grammar'].filter(c => c !== 'kata' || done('kata') || done('kana') >= BASIC_HIRAGANA).map(nextLesson).join('')}`}`;
  },
  review: () => session ? reviewView() : VIEWS.today(),
  kana: arg => arg === undefined ? kanaHome('kana') : lessonPage('kana', Number(arg), kanaTiles),
  kata: arg => arg === undefined ? kanaHome('kata') : lessonPage('kata', Number(arg), kanaTiles),
  grammar: arg => arg === undefined
    ? `<p class="muted">How sentences fit together: word order, then particles as role tags. Tap "Break it down" on any example to see each word's job.</p>
       ${nextLesson('grammar')}
       <h2>Lessons</h2>${lessonList('grammar')}`
    : lessonPage('grammar', Number(arg), grammarExamples),
  talk: () => `<p class="muted">Conversation units arrive in step 5.</p>`,
  settings() {
    const opt = (v, title, desc) => `<label class="opt">
      <input type="radio" name="romaji" value="${v}" ${state.settings.romaji === v ? 'checked' : ''}>
      <span><strong>${title}</strong><br><span class="muted">${desc}</span></span></label>`;
    return `<a href="#today" class="back muted">‹ Back</a>
      <h2>Romaji</h2>
      ${opt('show', 'Always show', 'Romaji under every Japanese line.')}
      ${opt('hide', 'Hidden', 'Tap 👁 to peek when stuck.')}
      ${opt('auto', 'Auto', `Shown at first, hidden behind 👁 after ${AUTO_HIDE_AFTER} conversation units.`)}`;
  },
};

const view = document.getElementById('view');
function render() {
  const [hash, arg] = location.hash.slice(1).split('/');
  const tab = VIEWS[hash] ? hash : 'today';
  const navTab = tab === 'kata' ? 'kana' : tab; // katakana lives under the Kana tab
  document.querySelectorAll('nav a').forEach(a =>
    a.hash === '#' + navTab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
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
