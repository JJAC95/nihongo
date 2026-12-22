import { review, due } from './srs.js';
import { LESSONS, GRID, GRID_VOICED, kata } from './kana.js';
import { KATAKANA } from './katakana.js';
import { GRAMMAR, grammarCards } from './grammar.js';
import { TALK, COUNTRIES, JOBS } from './talk.js';

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
  // A new version took over (sw.js claims open pages): reload once so it shows now, not on the next open.
  // Skipped on first install, when there was no older version running.
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => location.reload());
}

// ---- Saved state (progress + settings), kept in this browser ----
const KEY = 'nihongo';
const DEFAULTS = { progress: {}, settings: { romaji: 'auto' }, me: { name: '', nameRomaji: '', country: '', job: '' } };
const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
// Settings and me merged one level deeper, so fields added later get their defaults on phones with older saves.
const state = { ...DEFAULTS, ...saved, settings: { ...DEFAULTS.settings, ...saved.settings }, me: { ...DEFAULTS.me, ...saved.me } };
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
navigator.storage?.persist?.(); // ask Chrome not to clear saved progress when the phone is low on space

// ---- Courses: ordered lessons that unlock one at a time. Progress is state.<course>Lesson. ----
const kanaCards = lessons => i => lessons[i].kana.map(([c, answer, note]) => ({ id: 'kana:' + c, jp: c, answer, note }));
const COURSES = {
  kana: { lessons: LESSONS, cards: kanaCards(LESSONS) },
  kata: { lessons: KATAKANA, cards: kanaCards(KATAKANA) },
  grammar: { lessons: GRAMMAR, cards: i => grammarCards(GRAMMAR[i]) },
  talk: { lessons: TALK, cards: i => talkCards(TALK[i]) },
};
const done = course => state[course + 'Lesson'] ?? 0;
const NAMES = { kana: 'hiragana', kata: 'katakana', grammar: 'grammar', talk: 'talk' };
const learnedCards = () => Object.entries(COURSES).flatMap(([name, c]) =>
  c.lessons.slice(0, done(name)).flatMap((_, i) => c.cards(i)));
const READING = Object.fromEntries([...LESSONS, ...KATAKANA].flatMap(l => l.kana.map(([c, r]) => [c, r])));
const BASIC_HIRAGANA = 10; // hiragana lessons 1–10 = the basic grid; katakana is suggested after these

// ---- Helpers ----
const attr = s => String(s).replaceAll('"', '&quot;'); // text going inside an HTML attribute
const AUTO_HIDE_AFTER = 2; // Auto mode: romaji goes behind the eye once this many units are done
// A unit is done when none of its lessons are left.
const unitsDone = () => new Set(TALK.map(l => l.unit)).size - new Set(TALK.slice(done('talk')).map(l => l.unit)).size;
const romajiHidden = () => state.settings.romaji === 'hide' || (state.settings.romaji === 'auto' && unitsDone() >= AUTO_HIDE_AFTER);
function romaji(text) {
  if (!text) return '';
  return romajiHidden()
    ? `<div class="romaji"><button class="peek" data-act="peek" data-text="${attr(text)}" aria-label="Show romaji">👁</button></div>`
    : `<div class="romaji">${text}</div>`;
}
// Japanese inside explanations is tagged <span lang="ja" data-r="romaji">…</span>; this adds the romaji after it
// (or a small 👁 when romaji is hidden). data-r="" means the reading is already written in the text.
function withRomaji(html) {
  if (!html) return '';
  return html.replace(/<span lang="ja" data-r="([^"]*)">(.*?)<\/span>/g, (_, r, jp) => `<span lang="ja">${jp}</span>${!r ? ''
    : romajiHidden() ? `&#8288;<button class="peek inline" data-act="peek" data-text="${attr(r)}" aria-label="Show romaji">👁</button>`
    : ` <i class="ri">${r}</i>`}`); // &#8288; keeps the 👁 on the same line as its word
}
function speak(text) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
const speakBtn = text => `<button class="speak" data-act="speak" data-text="${attr(text)}" aria-label="Play audio">🔊</button>`;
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
  session = { queue: cards, shown: false, done: 0, back, learn, autoplay: true };
  if (location.hash === '#review') render(); else location.hash = '#review';
}

function answer(correct) {
  const card = session.queue.shift();
  state.progress[card.id] = review(state.progress[card.id], correct);
  save();
  if (correct) session.done++;
  else session.queue.push(card); // missed: see it again before the session ends
  Object.assign(session, { shown: false, picked: null, heard: null, autoplay: true });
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
  // Talk cards open by playing the line you'd hear, once per card.
  const heard = card.type === 'listen' ? card.jp : card.hear?.jp;
  if (session.autoplay && heard) setTimeout(() => speak(heard), 300);
  session.autoplay = false;
  if (card.type === 'listen') return listenView(card);
  if (card.type === 'say') return sayView(card);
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
      ${session.shown ? `<div class="answer">${card.answer}</div><div class="note">${withRomaji(card.note)}</div>` : ''}
    </div>
    ${gradeButtons()}`;
}

// Kept in a bar stuck just above the tab bar, so they never need scrolling to.
const gradeButtons = () => `<div class="actions">${session.shown
  ? `<div class="row"><button class="secondary" data-act="again">Again</button><button class="good" data-act="got">Got it</button></div>`
  : `<button class="wide" data-act="show">Show answer</button>`}</div>`;

// Say card: their line, then what you want to say in English. Say it out loud, then check.
function sayView(card) {
  const h = card.hear;
  return `<p class="muted">${session.queue.length} left</p>
    <div class="card">
      ${h ? `<p class="muted">They say</p><div class="jp long" lang="ja">${h.jp}</div>${romaji(h.romaji)}${speakBtn(h.jp)}
        <p class="muted">${h.en}</p><hr>` : ''}
      <p class="muted">You say</p><p class="answer">${card.prompt}</p>
      ${session.shown ? `<div class="jp long" lang="ja">${card.jp}</div>${romaji(card.romaji)}${speakBtn(card.jp)}
        <div class="note">${withRomaji(card.note)}</div>` : ''}
      ${session.heard ? `<p class="muted">Chrome heard: <span lang="ja">${session.heard}</span></p>` : ''}
    </div>
    ${Recognition ? `<button class="secondary wide mic" data-act="mic">🎤 Say it</button>` : ''}
    ${gradeButtons()}`;
}

// Listen card: audio only, pick what it meant. The app marks it, then Next counts as got/again.
function listenView(card) {
  card.opts ??= shuffle([card.en, ...card.wrong]); // fixed order while this card is on screen
  const { picked } = session;
  const style = o => !picked ? 'secondary' : o === card.en ? 'good' : o === picked ? 'secondary wrong' : 'secondary';
  return `<p class="muted">${session.queue.length} left</p>
    <div class="card">
      <p class="muted">What did they say?</p>
      <button class="secondary wide" data-act="speak" data-text="${attr(card.jp)}">🔊 Play again</button>
      ${picked ? `<div class="jp long" lang="ja">${card.jp}</div>${romaji(card.romaji)}<div class="note">${withRomaji(card.note)}</div>` : ''}
    </div>
    ${card.opts.map(o => `<button class="wide choice ${style(o)}" data-act="pick" data-text="${attr(o)}">${o}</button>`).join('')}
    ${picked ? `<div class="actions"><button class="wide" data-act="${picked === card.en ? 'got' : 'again'}">${picked === card.en ? 'Right! Next →' : 'Next →'}</button></div>` : ''}`;
}

// Android Chrome writes down what you said (needs internet). Shown for comparison, not marked.
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
function listenMic(btn) {
  const card = session.queue[0], r = new Recognition();
  r.lang = 'ja-JP';
  speechSynthesis.cancel(); // don't let it hear the app's own voice
  btn.textContent = '🎤 Listening…';
  r.onresult = e => { if (session?.queue[0] === card) { session.heard = e.results[0][0].transcript; render(); } }; // ignore if you've moved on
  r.onerror = e => { btn.textContent = { 'not-allowed': '🎤 Mic blocked: allow it in Chrome', network: '🎤 Needs internet' }[e.error] ?? '🎤 Didn’t catch that. Try again'; };
  r.onend = () => { if (btn.textContent === '🎤 Listening…') btn.textContent = '🎤 Say it'; };
  r.start();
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
// Talk shows romaji, so its nudges are quiet outlines rather than big buttons.
const needsNudges = (l, quiet) => Object.entries(l.needs ?? {}).filter(([c, n]) => done(c) < n).map(([c, n]) =>
  `<a class="nudge${quiet ? ' quiet' : ''}" href="#${c}/${done(c)}">This builds on ${NAMES[c]} lessons up to ${n}: ${COURSES[c].lessons[n - 1].title}. Go to ${NAMES[c]} lesson ${done(c) + 1} →</a>`).join('');

function lessonPage(course, i, body) {
  const l = COURSES[course].lessons[i];
  if (!l || i > done(course)) return VIEWS[course]();
  return `<a href="#${course}" class="back muted">‹ All lessons</a>
    <h2>${i + 1}. ${l.title}</h2>${needsNudges(l, course === 'talk')}${withRomaji(l.intro)}${body(l)}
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
    `<li><b lang="ja">${c}</b> ${withRomaji(note)}</li>`).join('')}</ul>` : '');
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

// ---- Talk tab ----
// Personal slots ({name}, {country}, {job}) come from the "me" screen at session time, never from the repo.
const choice = (list, id) => list.find(o => o.id === id) ?? list[0];
const esc = s => s.replace(/[&<]/g, c => c === '&' ? '&amp;' : '&lt;');
function fill(text, field) { // field: 'jp' | 'romaji' | 'en'
  if (!text) return text;
  const { name, nameRomaji, country, job } = state.me;
  const myName = field === 'jp' ? name : nameRomaji || name; // romaji and English lines prefer the romaji spelling
  return text.replaceAll('{name}', myName ? esc(myName) : field === 'jp' ? '〇〇' : '(name)')
    .replaceAll('{country}', choice(COUNTRIES, country)[field])
    .replaceAll('{job}', choice(JOBS, job)[field]);
}
const talkCards = l => [
  ...(l.words ?? []).map(w => ({ id: 'talk:' + w.id, jp: w.jp, romaji: w.romaji, answer: w.en })),
  ...l.cards.map(c => ({ ...c, id: 'talk:' + c.id, jp: fill(c.jp, 'jp'), romaji: fill(c.romaji, 'romaji'),
    en: fill(c.en, 'en'), prompt: fill(c.prompt, 'en'),
    hear: c.hear && { jp: fill(c.hear.jp, 'jp'), romaji: fill(c.hear.romaji, 'romaji'), en: fill(c.hear.en, 'en') } })),
];
const talkLine = (jp, r, en, who) => `<div class="ex${who ? ' ' + who : ''}">
  ${who ? `<div class="muted">${who === 'you' ? 'You' : 'Them'}</div>` : ''}
  <div class="exline"><span class="exjp" lang="ja">${jp}</span>${speakBtn(jp)}</div>
  ${romaji(r)}<div class="muted">${en}</div></div>`;
const talkBody = l => `${state.me.name ? '' : `<a class="nudge quiet" href="#me">Add your name, country and job, and these lessons use them →</a>`}
  <h3>Conversation</h3>${l.dialogue.map(d => talkLine(fill(d.jp, 'jp'), fill(d.romaji, 'romaji'), fill(d.en, 'en'), d.who)).join('')}
  ${l.words?.length ? `<h3>Words</h3>${l.words.map(w => talkLine(w.jp, w.romaji, w.en)).join('')}` : ''}`;

// ---- Tabs ----
const VIEWS = {
  today() {
    const n = due(learnedCards(), state.progress).length;
    if (Object.keys(COURSES).every(c => !done(c))) return `<h2>ようこそ! Welcome</h2>
      <p>Start with hiragana: the grid and the rules behind it. Letters you already know will just go fast.</p>
      <a class="btn wide" href="#kana/0">Start hiragana lesson 1 →</a>
      <p class="muted">Grammar and Talk are open any time too (Talk shows romaji, so you can start before the kana).
      Everything you learn comes back here for review.</p>`;
    return `<p class="muted">Due now</p><p class="big">${n}</p>
      ${n ? `<button class="wide" data-act="start">Start review</button>`
          : `<p class="muted">All caught up. Come back later, or keep going:</p>
             ${['kana', 'kata', 'grammar', 'talk'].filter(c => c !== 'kata' || done('kata') || done('kana') >= BASIC_HIRAGANA).map(nextLesson).join('')}`}`;
  },
  review: () => session ? reviewView() : VIEWS.today(),
  kana: arg => arg === undefined ? kanaHome('kana') : lessonPage('kana', Number(arg), kanaTiles),
  kata: arg => arg === undefined ? kanaHome('kata') : lessonPage('kata', Number(arg), kanaTiles),
  grammar: arg => arg === undefined
    ? `<p class="muted">How sentences fit together: word order, then particles as role tags. Tap "Break it down" on any example to see each word's job.</p>
       ${nextLesson('grammar')}
       <h2>Lessons</h2>${lessonList('grammar')}`
    : lessonPage('grammar', Number(arg), grammarExamples),
  talk: arg => arg === undefined
    ? `<p class="muted">Real back-and-forth: hear their line, say yours out loud, then check.${Recognition ? ' Tap 🎤 and Chrome writes down what it heard.' : ''}</p>
       <a class="lesson" href="#me"><span>Your details: name, country, job</span><span class="muted">${state.me.name ? '✓' : 'Set up'} ›</span></a>
       ${nextLesson('talk')}<h2>Lessons</h2>${lessonList('talk')}`
    : lessonPage('talk', Number(arg), talkBody),
  me() {
    const select = (key, list) => `<select data-me="${key}">${list.map(o =>
      `<option value="${attr(o.id)}" ${choice(list, state.me[key]) === o ? 'selected' : ''}>${o.jp} · ${o.en}</option>`).join('')}</select>`;
    return `<a href="#talk" class="back muted">‹ Talk</a>
      <h2>Your details</h2>
      <p class="muted">Used to build your own introduction in the Talk lessons. Saved on this phone only.</p>
      <label class="field">Your name <input data-me="name" value="${attr(state.me.name)}" autocomplete="off"
        placeholder="Katakana if you can, romaji is fine"></label>
      <label class="field">Your name in romaji <span class="muted">(optional)</span><input data-me="nameRomaji" value="${attr(state.me.nameRomaji)}"
        autocomplete="off" placeholder="Used in the romaji and English lines"></label>
      <label class="field">Where you're from ${select('country', COUNTRIES)}</label>
      <label class="field">Your job ${select('job', JOBS)}</label>
      <p class="muted">Names are usually written in katakana. To type it, add the Japanese keyboard in your phone's settings.</p>`;
  },
  settings() {
    const opt = (v, title, desc) => `<label class="opt">
      <input type="radio" name="romaji" value="${v}" ${state.settings.romaji === v ? 'checked' : ''}>
      <span><strong>${title}</strong><br><span class="muted">${desc}</span></span></label>`;
    return `<a href="#today" class="back muted">‹ Back</a>
      <a class="lesson" href="#me"><span>Your details: name, country, job</span><span class="muted">›</span></a>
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
  if (act === 'start') startReview(shuffle(due(learnedCards(), state.progress)));
  else if (act === 'learn') {
    const { course } = b.dataset, i = Number(b.dataset.lesson);
    startReview(shuffle(COURSES[course].cards(i)), '#' + course, { course, i });
  }
  else if (act === 'show') { session.shown = true; render(); }
  else if (act === 'again') answer(false);
  else if (act === 'got') answer(true);
  else if (act === 'go') location.replace(b.dataset.href); // don't leave #review in history
  else if (act === 'speak') speak(b.dataset.text);
  else if (act === 'peek') {
    if (b.classList.contains('inline')) b.outerHTML = ` <i class="ri">${b.dataset.text}</i>`; // same look as "Always show"
    else b.replaceWith(b.dataset.text);
  }
  else if (act === 'pick' && !session.picked) { session.picked = b.dataset.text; render(); }
  else if (act === 'mic') listenMic(b);
});
view.addEventListener('input', e => {
  const t = e.target;
  if (t.name === 'romaji') state.settings.romaji = t.value;
  else if (t.dataset.me) state.me[t.dataset.me] = t.value.trim();
  else return;
  save();
});
addEventListener('hashchange', render);
render();
