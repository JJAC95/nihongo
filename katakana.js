// Katakana: same grid, same rules, new shapes. Lesson shape as kana.js: { title, intro (HTML), kana: [[char, romaji, note?], ...] }.
// needs: { course: n } = builds on that course's first n lessons; the app nudges (never locks) if they aren't done.
import { ROWS, toKata, kata } from './kana.js';

const W = toKata(ROWS.W, {
  ワ: 'フ plus a short stroke down the left. Add a dot on top and you get ウ',
  ン: 'dot sits on the LEFT, long stroke sweeps UP. Compare ソ',
});

export const KATAKANA = [
  { title: 'Same grid, new shapes', kana: [
    ...toKata(ROWS.VOWELS, { ウ: 'a dot on top, a short left stroke, then a roof with a tail: ワ with a dot', ア: 'compare マ: ア has a short extra stroke down the middle', エ: 'looks like the kanji 工 (construction)' }),
    ...toKata(ROWS.K, {
      カ: 'like か without the extra dot: both come from the kanji 加',
      キ: 'like き without the bottom loop', ク: 'two strokes. タ is ク with an extra stroke inside', ケ: 'a short slant on the left, a flat bar, and a long stroke falling from the middle of the bar',
    }),
  ], intro: `
    <p>Katakana is a second set of shapes for <b>the exact same sounds</b>. Same 5 vowels, same grid, same rules. <span lang="ja" data-r="">カ</span> is still ka, <span lang="ja" data-r="">キ</span> still ki.</p>
    <p>It's used for <b>foreign words</b>: menus (<span lang="ja" data-r="bīru">ビール</span> beer, <span lang="ja" data-r="kōhī">コーヒー</span> coffee), shop signs, country names, and emphasis. In Japan you'll read it constantly.</p>
    <p>Katakana is <b>angular</b> where hiragana is curvy. Some twins look alike (<span lang="ja" data-r="ka">カ</span>/<span lang="ja" data-r="ka">か</span>, <span lang="ja" data-r="ki">キ</span>/<span lang="ja" data-r="ki">き</span>), so start with those.</p>
    <p>Each card shows its hiragana twin. If you know the twin, you already know the sound.</p>` },

  { title: 'S and T rows', kana: [
    ...toKata(ROWS.S, { シ: 'two dots stacked on the LEFT, long stroke sweeps UP from bottom-left. Compare ツ', セ: 'like せ: both come from the kanji 世', ス: 'compare ヌ: ヌ has a short slash across its middle' }),
    ...toKata(ROWS.T, {
      タ: 'ク with a short stroke inside', チ: 'a slanted top stroke, then a cross. Compare テ', ツ: 'two dots side by side on TOP, long stroke sweeps DOWN from the top right. Compare シ',
      テ: 'two flat lines, then a stroke down. Compare チ', ト: 'just two strokes, like a signpost',
    }),
  ], intro: `
    <p>The same exceptions as hiragana: <b><span lang="ja" data-r="">シ</span> shi</b>, <b><span lang="ja" data-r="">チ</span> chi</b>, <b><span lang="ja" data-r="">ツ</span> tsu</b>. Nothing new to learn about the sounds.</p>
    <p>Here's the first famous trap: <b><span lang="ja" data-r="">シ</span> shi</b> and <b><span lang="ja" data-r="">ツ</span> tsu</b>. <span lang="ja" data-r="shi">シ</span>'s dots are stacked on the left and its stroke sweeps up. <span lang="ja" data-r="tsu">ツ</span>'s dots sit side by side on top and its stroke sweeps down. Think of <span lang="ja" data-r="shi">シ</span> as "looking sideways", <span lang="ja" data-r="tsu">ツ</span> as "looking down".</p>` },

  { title: 'N and H rows', kana: [
    ...toKata(ROWS.N, { ナ: 'a cross. Compare メ', ニ: 'looks like the kanji 二 (two)', ヌ: 'like フ with a short slash across it. Compare メ' }),
    ...toKata(ROWS.H, {
      ハ: 'looks like the kanji 八 (eight). Two strokes leaning apart', フ: 'one stroke: a roof with a tail. No dot (ウ), no left stroke (ワ)',
      ヘ: 'almost identical to へ',
    }),
  ], intro: `
    <p>Same sounds, same rules: na ni nu ne no, ha hi <b>fu</b> he ho.</p>
    <p>One difference: the particle readings (<span lang="ja" data-r="">は</span> → wa, <span lang="ja" data-r="">へ</span> → e) <b>don't apply</b>. In normal text particles are written in hiragana, so inside a katakana word <span lang="ja" data-r="">ハ</span> is ha and <span lang="ja" data-r="">ヘ</span> is he.</p>
    <p>Easy wins: <span lang="ja" data-r="he">ヘ</span> is the same shape as <span lang="ja" data-r="he">へ</span>, and <span lang="ja" data-r="ni">ニ</span> and <span lang="ja" data-r="ha">ハ</span> look like the kanji for "two" and "eight".</p>` },

  { title: 'M, Y and R rows', kana: [
    ...toKata(ROWS.M, { ミ: 'three strokes, and comes from the kanji 三 (three)', メ: 'an X: a long stroke crossed by a short one. Compare ナ', モ: 'like も: both come from the kanji 毛' }),
    ...toKata(ROWS.Y, { ヤ: 'like や', ユ: 'the bottom line runs past the side. Compare コ' }),
    ...toKata(ROWS.R, { リ: 'like り', ロ: 'a square. Same shape as the kanji 口 (mouth)' }),
  ], intro: `
    <p>Completely regular, just like hiragana: ma mi mu me mo, ya yu yo, ra ri ru re ro.</p>
    <p>Several are near-twins of their hiragana: <b><span lang="ja" data-r="mo">モ</span>/<span lang="ja" data-r="mo">も</span>, <span lang="ja" data-r="ya">ヤ</span>/<span lang="ja" data-r="ya">や</span>, <span lang="ja" data-r="ri">リ</span>/<span lang="ja" data-r="ri">り</span></b>. The Japanese r is still the quick tap.</p>
    <p>Small <span lang="ja" data-r="ya yu yo">ャ ュ ョ</span> come later, exactly as in hiragana.</p>` },

  { title: 'W row, ン and the lookalikes', kana: W, intro: `
    <p><span lang="ja" data-r="">ワ</span> wa, <span lang="ja" data-r="">ヲ</span> o (rare: particles are hiragana, so you'll almost never see it), and <b><span lang="ja" data-r="">ン</span> n</b>, the kana with no vowel. Then the pairs that trip everyone up:</p>
    <p><b><span lang="ja" data-r="">シ</span> shi / <span lang="ja" data-r="">ツ</span> tsu</b>: dots on the left and stroke sweeps up, or dots on top and stroke sweeps down. <b><span lang="ja" data-r="">ソ</span> so / <span lang="ja" data-r="">ン</span> n</b>: the same rule. <span lang="ja" data-r="">ン</span>'s long stroke sweeps up from the bottom (like <span lang="ja" data-r="">シ</span>), <span lang="ja" data-r="">ソ</span>'s falls down from the top (like <span lang="ja" data-r="">ツ</span>).</p>
    <p><b><span lang="ja" data-r="">ク</span> ku / <span lang="ja" data-r="">ケ</span> ke / <span lang="ja" data-r="">タ</span> ta</b>: <span lang="ja" data-r="">タ</span> has a stroke inside, <span lang="ja" data-r="">ケ</span> has a flat bar with a stroke falling from it. <b><span lang="ja" data-r="">フ</span> fu / <span lang="ja" data-r="">ワ</span> wa / <span lang="ja" data-r="">ウ</span> u</b>: <span lang="ja" data-r="">フ</span> is a roof with a tail, <span lang="ja" data-r="">ワ</span> is <span lang="ja" data-r="">フ</span> plus a left stroke, <span lang="ja" data-r="">ウ</span> is <span lang="ja" data-r="">ワ</span> plus a dot. <b><span lang="ja" data-r="">ナ</span> na / <span lang="ja" data-r="">メ</span> me</b>: a straight cross, or an X. <b><span lang="ja" data-r="">チ</span> chi / <span lang="ja" data-r="">テ</span> te</b>: <span lang="ja" data-r="">チ</span>'s top stroke slants, <span lang="ja" data-r="">テ</span>'s is flat. <b><span lang="ja" data-r="">ユ</span> yu / <span lang="ja" data-r="">コ</span> ko</b>: <span lang="ja" data-r="">ユ</span>'s bottom line sticks out. <b><span lang="ja" data-r="">ア</span> a / <span lang="ja" data-r="">マ</span> ma</b> and <b><span lang="ja" data-r="">ス</span> su / <span lang="ja" data-r="">ヌ</span> nu</b>: the extra small stroke decides it. And the long-vowel dash <b><span lang="ja" data-r="chōonpu">ー</span></b> (coming soon) looks like the kanji <span lang="ja" data-r="ichi">一</span> "one"; inside a katakana word it's always the dash.</p>
    <p><b><span lang="ja" data-r="">ロ</span> ro</b> is the same shape as the kanji <span lang="ja" data-r="kuchi">口</span> "mouth, entrance". On station signs, <span lang="ja" data-r="deguchi">出口</span> (exit) and <span lang="ja" data-r="iriguchi">入口</span> (entrance) use the kanji. Inside a katakana word it's ro.</p>` },

  { title: '゛ and ゜: one rule', needs: { kana: 12 }, // ゛ and ゜ are taught in hiragana lessons 11–12
    kana: [...toKata(ROWS.VOICED), ...toKata(ROWS.HALF)], intro: `
    <p>Exactly the same marks and the same rule as hiragana: <b><span lang="ja" data-r="dakuten">゛</span></b> voices <b>k→g, s→z, t→d, h→b</b>, and <b><span lang="ja" data-r="handakuten">゜</span></b> turns <b>h→p</b>.</p>
    <p><span lang="ja" data-r="ka">カ</span>→<span lang="ja" data-r="ga">ガ</span>, <span lang="ja" data-r="shi">シ</span>→<span lang="ja" data-r="">ジ</span> ji, <span lang="ja" data-r="ha">ハ</span>→<span lang="ja" data-r="ba">バ</span>→<span lang="ja" data-r="pa">パ</span>. Loanwords use these a lot: <span lang="ja" data-r="">バス</span> basu (bus), <span lang="ja" data-r="">パン</span> pan (bread).</p>` },

  { title: 'Combos: small ャ ュ ョ', needs: { kana: 13 }, // combos are hiragana lesson 13
    kana: toKata(ROWS.COMBOS), intro: `
    <p>Same as hiragana: an "i" kana + a <b>small</b> <span lang="ja" data-r="ya yu yo">ャ ュ ョ</span> makes one syllable. <span lang="ja" data-r="ki">キ</span>+<span lang="ja" data-r="ya">ャ</span> = <b><span lang="ja" data-r="">キャ</span> kya</b>, <span lang="ja" data-r="shi">シ</span>+<span lang="ja" data-r="ya">ャ</span> = <b><span lang="ja" data-r="">シャ</span> sha</b>.</p>
    <p>You'll see them on menus: <span lang="ja" data-r="">メニュー</span> menyū (menu), <span lang="ja" data-r="">シャツ</span> shatsu (shirt).</p>` },

  { title: 'The long dash ー and small ッ', needs: { kana: 14 }, // small っ and long vowels are hiragana lesson 14
    kana: [
    ['ビール', 'bīru', 'beer'],
    ['コーヒー', 'kōhī', 'coffee'],
    ['ラーメン', 'rāmen', 'ramen'],
    ['ケーキ', 'kēki', 'cake'],
    ['チーズ', 'chīzu', 'cheese'],
    ['カード', 'kādo', 'card (credit card, point card)'],
    ['ホーム', 'hōmu', 'train platform'],
    ['コインロッカー', 'koin rokkā', 'coin locker'],
    ['チケット', 'chiketto', 'ticket (for events; a train ticket is きっぷ)'],
  ], intro: `
    <p><b>Small <span lang="ja" data-r="tsu">ッ</span></b> works just like <span lang="ja" data-r="small tsu">っ</span>: a tiny pause that doubles the next consonant. <span lang="ja" data-r="">コインロッカー</span> <b>koin rokkā</b>, <span lang="ja" data-r="">チケット</span> <b>chiketto</b>. Before ch it's written <b>tch</b>.</p>
    <p><b>New: the dash <span lang="ja" data-r="chōonpu">ー</span></b>. Katakana usually doesn't add a vowel to make it long, it uses a line: <span lang="ja" data-r="">ビール</span> <b>bīru</b>. Hold the sound for an extra beat. The romaji shows it with a bar: ī ū ā ē ō.</p>
    <p>On vertical signs the dash runs vertically too. A few words do write the vowel, like <span lang="ja" data-r="">ペイペイ</span> peipei (the PayPay payment app at most tills).</p>` },

  { title: 'New sounds for foreign words', kana: [
    ['ファ', 'fa', 'as in ファミリーマート famirī māto (FamilyMart)'],
    ['フィ', 'fi', 'as in フィルム firumu (film)'],
    ['フェ', 'fe', 'as in カフェ kafe (café)'],
    ['フォ', 'fo', 'as in フォーク fōku (fork)'],
    ['ティ', 'ti', 'as in ティッシュ tisshu (tissue)'],
    ['ディ', 'di', 'as in ディズニー dizunī (Disney)'],
    ['トゥ', 'tu', 'as in タトゥー tatū (tattoo: many onsen ban them)'],
    ['ドゥ', 'du', 'rare: as in ヒンドゥー hindū (Hindu)'],
    ['ウィ', 'wi', 'as in ゴールデンウィーク gōruden wīku (Golden Week: early May holidays, busy and pricey travel)'],
    ['ウェ', 'we', 'as in ウェブサイト webusaito (website)'],
    ['ウォ', 'wo', 'as in ミネラルウォーター mineraru wōtā (mineral water)'],
    ['シェ', 'she', 'as in シェフ shefu (chef)'],
    ['ジェ', 'je', 'as in ジェットコースター jetto kōsutā (roller coaster)'],
    ['チェ', 'che', 'as in チェックイン chekkuin (check-in)'],
    ['ヴ', 'vu', 'rare, usually said like ブ bu. With small vowels too: ヴィ vi, as in ヴィーガン vīgan (vegan), also spelled ビーガン'],
  ], intro: `
    <p>Japanese has no "fa", "ti" or "che", so katakana builds them with a <b>small vowel</b>: <span lang="ja" data-r="fu">フ</span>+<span lang="ja" data-r="a">ァ</span> = <b><span lang="ja" data-r="">ファ</span> fa</b>. It's the same trick as the small <span lang="ja" data-r="ya yu yo">ャ ュ ョ</span>, applied to any vowel.</p>
    <p>Read the big kana's consonant + the small kana's vowel: <span lang="ja" data-r="te">テ</span>+<span lang="ja" data-r="i">ィ</span> = <b>ti</b>, <span lang="ja" data-r="chi">チ</span>+<span lang="ja" data-r="e">ェ</span> = <b>che</b>. <span lang="ja" data-r="u">ウ</span> has no consonant, so here it acts as <b>w</b>: <span lang="ja" data-r="u">ウ</span>+<span lang="ja" data-r="e">ェ</span> = <b>we</b>.</p>
    <p><b><span lang="ja" data-r="vu">ヴ</span></b> is <span lang="ja" data-r="u">ウ</span> + <span lang="ja" data-r="dakuten">゛</span>, meant for "v". Most people still say it as b.</p>` },

  { title: 'Reading the real world', kana: [
    ['イギリス', 'igirisu', 'UK / Britain'],
    ['アメリカ', 'amerika', 'USA'],
    ['オーストラリア', 'ōsutoraria', 'Australia'],
    ['アレルギー', 'arerugī', 'allergy (say it with the food: "___ no arerugī ga arimasu")'],
    ['コンビニ', 'konbini', 'convenience store'],
    ['トイレ', 'toire', 'toilet'],
    ['メニュー', 'menyū', 'menu'],
    ['ホテル', 'hoteru', 'hotel'],
    ['タクシー', 'takushī', 'taxi'],
    ['バス', 'basu', 'bus'],
    ['パスポート', 'pasupōto', 'passport'],
    ['レジ', 'reji', 'checkout / till'],
    ['レシート', 'reshīto', 'receipt'],
    ['ポイントカード', 'pointo kādo', 'point card (asked at almost every till)'],
    ['ハイボール', 'haibōru', 'highball (whisky and soda)'],
    ['ジュース', 'jūsu', 'juice / soft drink'],
  ], intro: `
    <p>You now know every katakana. These are words you'll read every day: on signs, menus, at the till and on forms.</p>
    <p>Many are English words in disguise. Sound them out slowly and say them aloud, and the English often pops out: <span lang="ja" data-r="">タクシー</span> ta-ku-shī → taxi.</p>
    <p>Note <b><span lang="ja" data-r="igirisu">イギリス</span></b> means the whole UK, not just England.</p>` },
];

