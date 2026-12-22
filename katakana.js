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
    <p>Katakana is a second set of shapes for <b>the exact same sounds</b>. Same 5 vowels, same grid, same rules. カ is still ka, キ still ki.</p>
    <p>It's used for <b>foreign words</b>: menus (ビール beer, コーヒー coffee), shop signs, country names, and emphasis. In Japan you'll read it constantly.</p>
    <p>Katakana is <b>angular</b> where hiragana is curvy. Some twins look alike (カ/か, キ/き), so start with those.</p>
    <p>Each card shows its hiragana twin. If you know the twin, you already know the sound.</p>` },

  { title: 'S and T rows', kana: [
    ...toKata(ROWS.S, { シ: 'two dots stacked on the LEFT, long stroke sweeps UP from bottom-left. Compare ツ', セ: 'like せ: both come from the kanji 世', ス: 'compare ヌ: ヌ has a short slash across its middle' }),
    ...toKata(ROWS.T, {
      タ: 'ク with a short stroke inside', チ: 'a slanted top stroke, then a cross. Compare テ', ツ: 'two dots side by side on TOP, long stroke sweeps DOWN from the top right. Compare シ',
      テ: 'two flat lines, then a stroke down. Compare チ', ト: 'just two strokes, like a signpost',
    }),
  ], intro: `
    <p>The same exceptions as hiragana: <b>シ shi</b>, <b>チ chi</b>, <b>ツ tsu</b>. Nothing new to learn about the sounds.</p>
    <p>Here's the first famous trap: <b>シ shi</b> and <b>ツ tsu</b>. シ's dots are stacked on the left and its stroke sweeps up. ツ's dots sit side by side on top and its stroke sweeps down. Think of シ as "looking sideways", ツ as "looking down".</p>` },

  { title: 'N and H rows', kana: [
    ...toKata(ROWS.N, { ナ: 'a cross. Compare メ', ニ: 'looks like the kanji 二 (two)', ヌ: 'like フ with a short slash across it. Compare メ' }),
    ...toKata(ROWS.H, {
      ハ: 'looks like the kanji 八 (eight). Two strokes leaning apart', フ: 'one stroke: a roof with a tail. No dot (ウ), no left stroke (ワ)',
      ヘ: 'almost identical to へ',
    }),
  ], intro: `
    <p>Same sounds, same rules: na ni nu ne no, ha hi <b>fu</b> he ho.</p>
    <p>One difference: the particle readings (は → wa, へ → e) <b>don't apply</b>. In normal text particles are written in hiragana, so inside a katakana word ハ is ha and ヘ is he.</p>
    <p>Easy wins: ヘ is the same shape as へ, and ニ and ハ look like the kanji for "two" and "eight".</p>` },

  { title: 'M, Y and R rows', kana: [
    ...toKata(ROWS.M, { ミ: 'three strokes, and comes from the kanji 三 (three)', メ: 'an X: a long stroke crossed by a short one. Compare ナ', モ: 'like も: both come from the kanji 毛' }),
    ...toKata(ROWS.Y, { ヤ: 'like や', ユ: 'the bottom line runs past the side. Compare コ' }),
    ...toKata(ROWS.R, { リ: 'like り', ロ: 'a square. Same shape as the kanji 口 (mouth)' }),
  ], intro: `
    <p>Completely regular, just like hiragana: ma mi mu me mo, ya yu yo, ra ri ru re ro.</p>
    <p>Several are near-twins of their hiragana: <b>モ/も, ヤ/や, リ/り</b>. The Japanese r is still the quick tap.</p>
    <p>Small ャ ュ ョ come later, exactly as in hiragana.</p>` },

  { title: 'W row, ン and the lookalikes', kana: W, intro: `
    <p>ワ wa, ヲ o (rare: particles are hiragana, so you'll almost never see it), and <b>ン n</b>, the kana with no vowel. Then the pairs that trip everyone up:</p>
    <p><b>シ shi / ツ tsu</b>: dots on the left and stroke sweeps up, or dots on top and stroke sweeps down. <b>ソ so / ン n</b>: the same rule. ン's long stroke sweeps up from the bottom (like シ), ソ's falls down from the top (like ツ).</p>
    <p><b>ク ku / ケ ke / タ ta</b>: タ has a stroke inside, ケ has a flat bar with a stroke falling from it. <b>フ fu / ワ wa / ウ u</b>: フ is a roof with a tail, ワ is フ plus a left stroke, ウ is ワ plus a dot. <b>ナ na / メ me</b>: a straight cross, or an X. <b>チ chi / テ te</b>: チ's top stroke slants, テ's is flat. <b>ユ yu / コ ko</b>: ユ's bottom line sticks out. <b>ア a / マ ma</b> and <b>ス su / ヌ nu</b>: the extra small stroke decides it. And the long-vowel dash <b>ー</b> (coming soon) looks like the kanji 一 "one"; inside a katakana word it's always the dash.</p>
    <p><b>ロ ro</b> is the same shape as the kanji 口 "mouth, entrance". On station signs, 出口 (exit) and 入口 (entrance) use the kanji. Inside a katakana word it's ro.</p>` },

  { title: '゛ and ゜: one rule', needs: { kana: 12 }, // ゛ and ゜ are taught in hiragana lessons 11–12
    kana: [...toKata(ROWS.VOICED), ...toKata(ROWS.HALF)], intro: `
    <p>Exactly the same marks and the same rule as hiragana: <b>゛</b> voices <b>k→g, s→z, t→d, h→b</b>, and <b>゜</b> turns <b>h→p</b>.</p>
    <p>カ→ガ, シ→ジ ji, ハ→バ→パ. Loanwords use these a lot: バス basu (bus), パン pan (bread).</p>` },

  { title: 'Combos: small ャ ュ ョ', needs: { kana: 13 }, // combos are hiragana lesson 13
    kana: toKata(ROWS.COMBOS), intro: `
    <p>Same as hiragana: an "i" kana + a <b>small</b> ャ ュ ョ makes one syllable. キ+ャ = <b>キャ kya</b>, シ+ャ = <b>シャ sha</b>.</p>
    <p>You'll see them on menus: メニュー menyū (menu), シャツ shatsu (shirt).</p>` },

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
    <p><b>Small ッ</b> works just like っ: a tiny pause that doubles the next consonant. コインロッカー <b>koin rokkā</b>, チケット <b>chiketto</b>. Before ch it's written <b>tch</b>.</p>
    <p><b>New: the dash ー</b>. Katakana usually doesn't add a vowel to make it long, it uses a line: ビール <b>bīru</b>. Hold the sound for an extra beat. The romaji shows it with a bar: ī ū ā ē ō.</p>
    <p>On vertical signs the dash runs vertically too. A few words do write the vowel, like ペイペイ peipei (the PayPay payment app at most tills).</p>` },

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
    <p>Japanese has no "fa", "ti" or "che", so katakana builds them with a <b>small vowel</b>: フ+ァ = <b>ファ fa</b>. It's the same trick as the small ャ ュ ョ, applied to any vowel.</p>
    <p>Read the big kana's consonant + the small kana's vowel: テ+ィ = <b>ti</b>, チ+ェ = <b>che</b>. ウ has no consonant, so here it acts as <b>w</b>: ウ+ェ = <b>we</b>.</p>
    <p><b>ヴ</b> is ウ + ゛, meant for "v". Most people still say it as b.</p>` },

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
    <p>Many are English words in disguise. Sound them out slowly and say them aloud, and the English often pops out: タクシー ta-ku-shī → taxi.</p>
    <p>Note <b>イギリス</b> means the whole UK, not just England.</p>` },
];

