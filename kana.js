// Hiragana, taught as a system. Each lesson: { title, intro (HTML), kana: [[char, romaji, note?], ...] }.

// Basic rows: consonant + each vowel. Exceptions carry a note.
const row = (chars, consonant, notes = {}) =>
  [...chars].map((c, i) => c === '・' ? null : [c, notes[c]?.[0] ?? consonant + 'aiueo'[i], notes[c]?.[1]]).filter(Boolean);

const VOWELS = row('あいうえお', '', {
  あ: ['a', 'as in "ah"'], い: ['i', 'as in "eat", short'], う: ['u', 'as in "food", lips relaxed, not rounded'],
  え: ['e', 'as in "get"'], お: ['o', 'as in "go", but short and pure'],
});
const K = row('かきくけこ', 'k');
const S = row('さしすせそ', 's', { し: ['shi', 'not "si": s softens before i'] });
const T = row('たちつてと', 't', { ち: ['chi', 'not "ti": t softens before i'], つ: ['tsu', 'not "tu": t hisses before u'] });
const N = row('なにぬねの', 'n');
const H = row('はひふへほ', 'h', {
  は: ['ha', 'read "wa" as the topic particle, and in こんにちは / こんばんは'], ふ: ['fu', 'not "hu": soft, between h and f, blow gently'],
  へ: ['he', 'read "e" when it is the direction particle'],
});
const M = row('まみむめも', 'm');
const Y = row('や・ゆ・よ', 'y');
const R = row('らりるれろ', 'r', { ら: ['ra', 'a light tap of the tongue, between r, l and d'] });
const W = [['わ', 'wa'], ['を', 'o', 'only used as the object particle; also written "wo"'], ['ん', 'n', 'the one kana with no vowel']];

// ゛ (dakuten): the next character in Unicode is the voiced version. ゜ (handakuten): two along.
const shift = (kana, by, romaji) => kana.map(([c, r]) => {
  const v = String.fromCharCode(c.charCodeAt(0) + by);
  return [v, romaji[v]?.[0] ?? r.replace(/^(sh|ch|ts|f|[kstdh])/, m => romaji.start[m]), romaji[v]?.[1]];
});
const VOICED = [
  ...shift(K, 1, { start: { k: 'g' } }),
  ...shift(S, 1, { start: { s: 'z', sh: 'j' } }),
  ...shift(T, 1, { start: { t: 'd' }, ぢ: ['ji', 'rare: sounds the same as じ'], づ: ['zu', 'rare: sounds the same as ず'] }),
  ...shift(H, 1, { start: { h: 'b', f: 'b' } }),
];
const HALF = shift(H, 2, { start: { h: 'p', f: 'p' } });

// Combos: an "i"-column kana + small ゃ ゅ ょ squeezes into one syllable.
const I_COLUMN = { き: 'ky', し: 'sh', ち: 'ch', に: 'ny', ひ: 'hy', み: 'my', り: 'ry', ぎ: 'gy', じ: 'j', び: 'by', ぴ: 'py' };
const COMBOS = Object.entries(I_COLUMN).flatMap(([c, start]) =>
  [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']].map(([small, v]) => [c + small, start + v]));

const WORDS = [
  ['きって', 'kitte', 'stamp. Small っ = pause and double the next consonant'],
  ['ちょっと', 'chotto', 'a little / "it\'s a bit…" (polite no)'],
  ['ざっし', 'zasshi', 'magazine'],
  ['おかあさん', 'okāsan', 'mother. か + あ = a long "kā": hold it an extra beat'],
  ['おおきい', 'ōkii', 'big. Two お = long "o"'],
  ['がっこう', 'gakkō', 'school. おう is read as a long "o"'],
  ['せんせい', 'sensei', 'teacher. えい is usually a long "e"'],
  ['ありがとう', 'arigatō', 'thank you'],
];

export const LESSONS = [
  { title: 'The vowels', kana: VOWELS, intro: `
    <p>Japanese has just <b>five vowels</b>, always pronounced the same way: <b>a i u e o</b>. No English-style sliding.</p>
    <p>Almost every sound in Japanese is either a vowel on its own, or <b>one consonant + one vowel</b>. So hiragana is a grid: vowels across, consonants down. Learn the grid, not 46 random shapes.</p>` },
  { title: 'K row: the pattern', kana: K, intro: `
    <p>Put <b>k</b> in front of each vowel: ka ki ku ke ko. That's it. Every row works like this.</p>
    <p>Say each one out loud as you tap it. The sound already follows the rule, so the shape is the only new thing to learn.</p>` },
  { title: 'S row: the first exception', kana: S, intro: `
    <p>s + vowel, except one: <b><span lang="ja" data-r="">し</span> is "shi"</b>, not "si". Japanese has no "si" sound; the s softens before i.</p>
    <p>Remember the exceptions as rules ("s before i → sh") and you won't have to memorise them one by one.</p>` },
  { title: 'T row: two exceptions', kana: T, intro: `
    <p>t + vowel, except: <b><span lang="ja" data-r="">ち</span> chi</b> (t before i → ch) and <b><span lang="ja" data-r="">つ</span> tsu</b> (t before u → ts).</p>
    <p>Same idea as <span lang="ja" data-r="shi">し</span>: the "i" and "u" vowels change the consonant in front of them.</p>` },
  { title: 'N row', kana: N, intro: `
    <p>Completely regular: na ni nu ne no. <b><span lang="ja" data-r="">の</span> (no)</b> is also the "of / 's" particle you've met: <span lang="ja" data-r="watashi no">わたしの</span> = "my".</p>` },
  { title: 'H row: and two particles', kana: H, intro: `
    <p>h + vowel, except <b><span lang="ja" data-r="">ふ</span> fu</b>: a soft breath between h and f.</p>
    <p>Two kana do double duty as particles: <b><span lang="ja" data-r="">は</span> is read "wa"</b> when it marks the topic (<span lang="ja" data-r="watashi wa">わたしは</span>…), and <b><span lang="ja" data-r="">へ</span> is read "e"</b> when it means "towards".</p>` },
  { title: 'M row', kana: M, intro: `<p>Completely regular: ma mi mu me mo.</p>` },
  { title: 'Y row: only three', kana: Y, intro: `
    <p>Only <b>ya yu yo</b>. "yi" and "ye" don't exist in modern Japanese, so the grid has gaps here.</p>
    <p>Remember these three: small versions of them build the combos later.</p>` },
  { title: 'R row: the Japanese r', kana: R, intro: `
    <p>ra ri ru re ro. The Japanese r is a <b>quick tap</b> of the tongue behind the teeth, somewhere between r, l and d. Think of the "dd" in a fast American "ladder".</p>` },
  { title: 'W row and ん', kana: W, intro: `
    <p><b><span lang="ja" data-r="">わ</span> wa</b> and <b><span lang="ja" data-r="">を</span> o</b>. <span lang="ja" data-r="o">を</span> sounds like <span lang="ja" data-r="o">お</span> but is only ever used as the object particle: <span lang="ja" data-r="">みずを のむ</span> <i>mizu o nomu</i>, "drink water".</p>
    <p><b><span lang="ja" data-r="">ん</span> n</b> is the only kana with no vowel. It closes a syllable: <span lang="ja" data-r="san">さん</span>, <span lang="ja" data-r="sensei">せんせい</span>.</p>` },
  { title: '゛ voicing: one rule, 20 sounds', kana: VOICED, intro: `
    <p>The two small dots <b><span lang="ja" data-r="dakuten">゛</span></b> make a sound "voiced" (your throat buzzes). Try "k" then "g" with a hand on your throat.</p>
    <p><b>k→g, s→z, t→d, h→b</b>. <span lang="ja" data-r="ka">か</span>→<span lang="ja" data-r="ga">が</span>, <span lang="ja" data-r="sa">さ</span>→<span lang="ja" data-r="za">ざ</span>, <span lang="ja" data-r="ta">た</span>→<span lang="ja" data-r="da">だ</span>, <span lang="ja" data-r="ha">は</span>→<span lang="ja" data-r="ba">ば</span>. The exceptions carry over: <span lang="ja" data-r="shi">し</span>→<span lang="ja" data-r="">じ</span> <b>ji</b>, <span lang="ja" data-r="chi">ち</span>→<span lang="ja" data-r="">ぢ</span> <b>ji</b>, <span lang="ja" data-r="tsu">つ</span>→<span lang="ja" data-r="">づ</span> <b>zu</b>.</p>
    <p>You already know these shapes. You're only learning one rule.</p>` },
  { title: '゜ the p sounds', kana: HALF, intro: `
    <p>A small circle <b><span lang="ja" data-r="handakuten">゜</span></b> works only on the h row: <b>h→p</b>. <span lang="ja" data-r="ha">は</span>→<span lang="ja" data-r="">ぱ</span> pa, <span lang="ja" data-r="hi">ひ</span>→<span lang="ja" data-r="">ぴ</span> pi, <span lang="ja" data-r="fu">ふ</span>→<span lang="ja" data-r="">ぷ</span> pu.</p>
    <p>So the h row has three forms: <span lang="ja" data-r="">は</span> ha, <span lang="ja" data-r="">ば</span> ba, <span lang="ja" data-r="">ぱ</span> pa.</p>` },
  { title: 'Combos: small ゃ ゅ ょ', kana: COMBOS, intro: `
    <p>Take any <b>"i" kana</b> (<span lang="ja" data-r="ki shi chi ni">き し ち に</span>…) and add a <b>small</b> <span lang="ja" data-r="ya yu yo">ゃ ゅ ょ</span>. The two merge into one syllable: <span lang="ja" data-r="ki">き</span>+<span lang="ja" data-r="ya">ゃ</span> = <b><span lang="ja" data-r="">きゃ</span> kya</b>.</p>
    <p>The i-exceptions carry through: <span lang="ja" data-r="">しゃ</span> <b>sha</b>, <span lang="ja" data-r="">ちゃ</span> <b>cha</b>, <span lang="ja" data-r="">じゃ</span> <b>ja</b>. Size matters: <span lang="ja" data-r="">きや</span> (normal <span lang="ja" data-r="ya">や</span>) is two syllables, "ki-ya".</p>` },
  { title: 'Small っ and long vowels', kana: WORDS, intro: `
    <p><b>Small <span lang="ja" data-r="tsu">っ</span></b> = a tiny pause that doubles the next consonant: <span lang="ja" data-r="">きて</span> kite (come) vs <span lang="ja" data-r="">きって</span> <b>kitte</b> (stamp).</p>
    <p><b>Long vowels</b> are written by adding a vowel: <span lang="ja" data-r="">おかあさん</span> <b>okāsan</b>. Two patterns to know: <b><span lang="ja" data-r="ō">おう</span></b> reads as a long o (<span lang="ja" data-r="">がっこう</span> gakkō) and <b><span lang="ja" data-r="ei">えい</span></b> as a long e (<span lang="ja" data-r="sensei">せんせい</span>).</p>
    <p>Length changes meaning (<span lang="ja" data-r="obasan">おばさん</span> aunt, <span lang="ja" data-r="obāsan">おばあさん</span> grandmother), so hold long vowels for a full extra beat.</p>` },
];

// Chart layout. ・ = a gap in the grid.
export const GRID = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ',
  'まみむめも', 'や・ゆ・よ', 'らりるれろ', 'わ・・・を', 'ん・・・・'];
export const GRID_VOICED = ['がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'];

// ---- Shared with katakana.js ----
// Every katakana sits 0x60 after its hiragana twin in Unicode (か→カ, きゃ→キャ): same grid, new shapes.
export const ROWS = { VOWELS, K, S, T, N, H, M, Y, R, W, VOICED, HALF, COMBOS };
export const kata = s => [...s].map(ch => /[\u3041-\u3096]/.test(ch) ? String.fromCharCode(ch.charCodeAt(0) + 0x60) : ch).join('');
// A row in katakana, keeping readings. Notes: the writer's note for that katakana, else its hiragana twin.
export const toKata = (kana, notes = {}) => kana.map(([c, r]) => [kata(c), r, notes[kata(c)] ?? `twin of ${c}`]);
