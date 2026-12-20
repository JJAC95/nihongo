// Grammar lessons. Sentences are space-separated words, each "kana:romaji:meaning[:also]".
// Particles can be bare (defaults below) or override the meaning: "に::at (time)".
// "also" notes another particle that works too, e.g. "が:::は also works". No colons inside meanings.
export const PARTICLES = {
  は: ['wa', 'topic: "as for…"'], が: ['ga', 'subject (spotlight)'], を: ['o', 'object'],
  に: ['ni', 'to / at (target)'], で: ['de', 'at / by (where, how)'], の: ['no', "'s / of"],
  も: ['mo', 'also, too'], か: ['ka', 'question'], ね: ['ne', 'right? (agreement)'], よ: ['yo', 'I tell you (emphasis)'],
};
// Endings that stay attached to the word before them, like particles do.
const ATTACHED = new Set(['です', 'でした', 'じゃないです']);

// Word spacing for beginners: a space between words, with particles and です kept on the word before.
const line = parts => parts.map((p, i) =>
  (i && !p.particle && !ATTACHED.has(p.t) ? ' ' : '') + p.t).join('');

function parse([words, en]) {
  // Split only on spaces before Japanese: meanings and romaji contain spaces, but never kana or kanji.
  const parts = words.split(/ (?=[\u3041-\u30ff\u4e00-\u9fff])/).map(w => {
    const [t, r, g, also] = w.split(':');
    const p = PARTICLES[t];
    return { t, r: r || p?.[0], g: g || p?.[1], also, particle: !!p };
  });
  return { parts, jp: line(parts), romaji: parts.map(p => p.r).join(' '), en };
}

const lesson = (title, focus, intro, examples) => ({ title, focus, intro, examples: examples.map(parse) });

export const GRAMMAR = [
  lesson('Word order: the verb goes last', [], `
    <p>English goes subject → verb → object: "I eat sushi". Japanese goes subject → object → <b>verb</b>: "I sushi eat". The verb (or です) is always at the end.</p>
    <p>Each word carries a small <b>particle</b> after it that says what job it does. Because the particles carry the meaning, the order before the verb can move around.</p>
    <p>Anything obvious gets dropped, most often "I". Saying わたしは in every sentence sounds robotic.</p>`, [
    ['わたし:watashi:I は すし:sushi:sushi を たべます:tabemasu:eat', 'I eat sushi.'],
    ['すし:sushi:sushi を たべます:tabemasu:eat', '(I) eat sushi. The "I" is dropped because it\'s obvious.'],
    ['あした:ashita:tomorrow きょうと:kyōto:Kyoto に::to いきます:ikimasu:go', 'Tomorrow (I\'m) going to Kyoto.'],
  ]),
  lesson('は: the topic', ['は'], `
    <p><b>は</b> (written ha, said <b>wa</b>) marks the topic: "as for X…". It sets the scene, and the rest of the sentence says something about it.</p>
    <p>"X は どこですか" (where is X?) and "X は いくらですか" (how much is X?) are two of the most useful questions you'll ask.</p>
    <p>Once a topic is set, it carries on until it changes, so it usually isn't repeated.</p>`, [
    ['えき:eki:the station は どこ:doko:where です:desu:is か', 'Where is the station?'],
    ['これ:kore:this は いくら:ikura:how much です:desu:is か', 'How much is this?'],
    ['これ:kore:this は なん:nan:what です:desu:is か', 'What is this?'],
    ['とうきょう:tōkyō:Tokyo は どう:dō:how でした:deshita:was か', 'How was Tokyo?'],
    ['わたし:watashi:I は にほんご:nihongo:Japanese を べんきょうしています:benkyō shite imasu:am studying', 'I\'m studying Japanese.'],
  ]),
  lesson('が: the spotlight', ['が'], `
    <p><b>が</b> (ga) marks the subject when it's <b>new information</b>, putting a spotlight on that word.</p>
    <p>When a question word is the <b>subject</b> ("<i>what</i> is recommended?", "<i>who</i> is going?"), it takes が, never は: なにが, だれが. But when you ask "X is where?", X is the topic: えき<b>は</b> どこですか.</p>
    <p>With すき (like), わかります (understand) and あります (there is), the thing liked, understood or existing takes <b>が</b>, not を. In negatives and contrasts it often switches to は: にほんご<b>は</b> わかりません.</p>`, [
    ['なに:nani:what が おすすめ:osusume:recommended です:desu:is か', 'What do you recommend?'],
    ['すし:sushi:sushi が:::は also works, for contrast ("sushi, I like") すき:suki:liked です:desu:is', 'I like sushi.'],
    ['にほんご:nihongo:Japanese が:::は also works, for contrast すこし:sukoshi:a little わかります:wakarimasu:understand', 'I understand a little Japanese.'],
    ['ちかく:chikaku:nearby に::in えき:eki:a station が:::は also works ("is there one at all?") あります:arimasu:there is か', 'Is there a station nearby?'],
  ]),
  lesson('は vs が', ['は', 'が'], `
    <p><b>は</b>: "as for X…". X is already known; the important part comes <i>after</i> it.</p>
    <p><b>が</b>: "<i>X</i> (not something else)". X itself is the important part.</p>
    <p>A quick test: which word answers the question? If that word is X, use が. If the answer comes after X, use は.</p>
    <p>They often appear together: "As for me (は), Japanese (が) is what I like."</p>`, [
    ['わたし:watashi:I は にほんご:nihongo:Japanese が すき:suki:liked です:desu:is', 'I like Japanese. (Topic: me. The liked thing: Japanese.)'],
    ['だれ:dare:who が いきます:ikimasu:goes か', 'Who\'s going? ("Who" is the subject.)'],
    ['わたし:watashi:I が いきます:ikimasu:go', 'I\'ll go. (I\'m the answer to "who?")'],
    ['わたし:watashi:I は いきます:ikimasu:go', 'Me, I\'m going. (Others maybe not.)'],
  ]),
  lesson('を: the object', ['を'], `
    <p><b>を</b> (said <b>o</b>) marks the thing the action is done <i>to</i>: what you eat, drink, buy, study.</p>
    <p>"X を ください" (X, please) is the most useful pattern you'll ever learn.</p>`, [
    ['みず:mizu:water を ください:kudasai:please (give)', 'Water, please.'],
    ['これ:kore:this を ください:kudasai:please (give)', 'This one, please.'],
    ['きっぷ:kippu:a ticket を かいます:kaimasu:buy', 'I\'ll buy a ticket.'],
  ]),
  lesson('に and で: where, when, how', ['に', 'で'], `
    <p><b>に</b> (ni) points at a <b>target</b>: the place you go to, the time something happens, and where something <b>is</b> (with あります / います).</p>
    <p><b>で</b> (de) marks where an <b>action happens</b>, or the <b>means</b> you use.</p>
    <p>Test: going there, being there, or a point in time → に. Doing something there, or using it → で.</p>`, [
    ['きょうと:kyōto:Kyoto に::to (destination):へ (e) also works いきます:ikimasu:go', 'I\'m going to Kyoto.'],
    ['くじ:kuji:9 o\'clock に::at (time) あいましょう:aimashō:let\'s meet', 'Let\'s meet at 9.'],
    ['おおさか:ōsaka:Osaka で::in (where it happened) たこやき:takoyaki:takoyaki を たべました:tabemashita:ate', 'I ate takoyaki in Osaka.'],
    ['でんしゃ:densha:train で::by (means) いきます:ikimasu:go', 'I\'ll go by train.'],
  ]),
  lesson('の and も: linking and "too"', ['の', 'も'], `
    <p><b>の</b> (no) links two nouns: A の B = "A's B" or "B of A". Read it backwards into English: わたしの しゅみ = "my hobby".</p>
    <p><b>も</b> (mo) = "also, too". It <i>replaces</i> は, が or を (never "はも").</p>`, [
    ['わたし:watashi:I の しゅみ:shumi:hobby は りょこう:ryokō:travel です:desu:is', 'My hobby is travelling.'],
    ['にほん:nihon:Japan の たべもの:tabemono:food は おいしい:oishii:delicious です:desu:is', 'Japanese food is delicious.'],
    ['わたし:watashi:I も です:desu:is', 'Me too!'],
    ['これ:kore:this も ください:kudasai:please (give)', 'This one too, please.'],
  ]),
  lesson('Sentence endings: か, ね, よ', ['ね', 'よ'], `
    <p>Japanese puts the <b>tone</b> at the very end with a tiny particle.</p>
    <p><b>か</b> turns a sentence into a question. No word order change, just add it.</p>
    <p><b>ね</b> = "…isn't it? / right?" It invites agreement and is the glue of small talk. Using ね is the easiest way to sound friendly.</p>
    <p><b>よ</b> = "…I'm telling you". It gives the other person new information.</p>`, [
    ['おいしい:oishii:delicious です:desu:is ね', 'This is delicious, isn\'t it!'],
    ['きょう:kyō:today は あつい:atsui:hot です:desu:is ね', 'Hot today, isn\'t it?'],
    ['そう:sō:so です:desu:is か', 'I see. (Said with a falling tone. With a rising tone it means "Really?")'],
    ['この:kono:this みせ:mise:place は おいしい:oishii:tasty です:desu:is よ', 'This place is really good, trust me.'],
  ]),
  lesson('Polite verbs: ます and です', [], `
    <p>As a visitor, use the <b>polite form</b> with everyone. です = "is / am / are" after nouns and adjectives. Verbs end in ます.</p>
    <p>Change only the ending:</p>
    <p><b>ます</b> do / will do · <b>ません</b> don't · <b>ました</b> did · <b>ませんか</b> won't you…? (an invitation) · <b>ましょう</b> let's</p>
    <p>For "isn't", です becomes <b>じゃないです</b>. In negatives, は usually replaces を and が: おさけ<b>は</b> のみません.</p>`, [
    ['ばんごはん:bangohan:dinner を たべます:tabemasu:will eat', 'I\'ll have dinner.'],
    ['おさけ:osake:alcohol (also: sake) は のみません:nomimasen:don\'t drink', 'I don\'t drink alcohol.'],
    ['さかな:sakana:fish は すき:suki:liked じゃないです:ja nai desu:is not', 'I don\'t like fish.'],
    ['きのう:kinō:yesterday なら:nara:Nara に::to いきました:ikimashita:went', 'Yesterday I went to Nara.'],
    ['いっしょに:issho ni:together のみません:nomimasen:not drink か', 'Want to get a drink together?'],
    ['いきましょう:ikimashō:let\'s go', 'Let\'s go!'],
  ]),
];

// One review card per example: blank a focus particle if the lesson has one, else recall the meaning.
// Blank cards show the English on the front (`prompt`), so each blank has one answer.
export function grammarCards(lesson) {
  return lesson.examples.map(ex => {
    const i = ex.parts.findIndex(p => p.particle && lesson.focus.includes(p.t));
    const base = { id: 'gram:' + ex.parts.map(p => p.t).join(''), say: ex.jp };
    if (i < 0) return { ...base, jp: ex.jp, romaji: ex.romaji, answer: ex.en };
    const blank = ex.parts[i];
    const parts = ex.parts.map((p, j) => (j === i ? { ...p, t: '＿', r: '___' } : p));
    return {
      ...base,
      jp: line(parts),
      romaji: parts.map(p => p.r).join(' '),
      prompt: ex.en,
      answer: `${blank.t} (${blank.r}): ${blank.g}${blank.also ? ` · ${blank.also}` : ''}`,
    };
  });
}
