# JAPANESE.md: reference for the trip app's Japanese content

Long-term memory for every agent that writes or reviews Japanese in this app. Read it before you draft or check anything.
Append to it; don't rewrite history. Source keys like [TK-polite] point to §9.

---

## 1. Purpose

- **Learner:** an English-speaking adult beginner in Japan in May/June 2027, on a second trip. They can already order food, ask "where is…", and follow directions.
- **What "practical" means here:** real back-and-forth with staff and locals. That covers introductions, the trip, likes and opinions, izakaya small talk, plans, past experiences, keeping a conversation going, and recovering when lost. Content should explain *why* the grammar works. No Duolingo filler ("I watch soccer").
- **How to use this file:** writers follow §2 (house rules) and §6 (unit guide), and use §3–§5 for accuracy. Reviewers check drafts against §2, §3 and the §8 mistakes log. Add every new error you find to §8.

---

## 2. House rules for app content

1. **Politeness.** Everything the learner *says* uses the polite です/ます form. The learner only needs to *recognise* plain/casual forms (だ, 〜ない, 〜た, 〜てる, ほんと?, いいね). Locals at a bar may drop into casual speech with them, and staff talking to each other use it. When content shows plain form, label it "(casual)". Staff speak *keigo* to customers (§4). The learner recognises it and never produces it.
2. **Romaji: modified Hepburn** [HEP]
   - Long vowels inside one word get macrons: おう/おお → ō (tōkyō, ōsaka), うう → ū (yūmei), ああ → ā (okāsan), ええ → ē (onēsan).
   - **いい stays "ii"** (oishii, ii desu, chiisai). Use **ī only for katakana ー** (bīru, kōhī). えい stays **"ei"** (sensei, eigo).
   - Particles: は → **wa**, へ → **e**, を → **o**.
   - ん before a vowel or y → **n'**, only where it would otherwise be misread: きんえん kin'en (non-smoking), not "kinen". ん before b/m/p stays **n** (shinbun, sanpo, not "m").
   - っ doubles the next consonant (kitte, ippai); before ch it becomes **tch** (matcha, kotchi).
   - A mark or small kana named on its own (not read as part of a word): ゛ **dakuten**, ゜ **handakuten**, ー **chōonpu**, っ/ッ **small tsu** (it has no sound of its own; plain "tsu" only when the text already says "small" right beside it). Small ゃゅょ/ァィェ take their vowel reading (ya, a) since they're always shown merging with a kana.
   - In-text romaji tags (`data-r`): a bare suffix or particle cut out of a phrase has no hyphen or name (さん → san, は? → wa?); a 〜 in the kana becomes ~ (〜ています → ~te imasu).
   - Katakana foreign-sound combos: ファ fa, フィ fi, フェ fe, フォ fo, ティ ti, ディ di, トゥ tu, ドゥ du, ウィ wi, ウェ we, ウォ wo, シェ she, ジェ je, チェ che, ヴ vu (usually pronounced b). Write words as spelled on the sign: ウイスキー uisukī, not wisukī.
   - Compound loanwords split in romaji where the English words split: pointo kādo, mineraru wōtā, famirī māto.
   - Romaji word spacing follows the kana spacing (eki wa doko desu ka).
   - Honorific suffixes after a name take a hyphen: tanaka-san, nanmei-sama. Suffixes that form one word don't: benkyōchū, igirisujin.
3. **Script**
   - Learner-facing sentences use **hiragana only** until katakana is taught (build step 5). After that, loanwords go in katakana.
   - **No kanji** in learner-facing examples until a later step. This reference may use kanji, with readings.
   - Before step 5, a needed loanword (ビール) is either avoided or written in katakana with a flagged note. Don't write it in hiragana (びいる is wrong). See §7.
4. **grammar.js word format:** `kana:romaji:meaning[:also]`, with no colons inside meanings. A bare particle takes its default meaning; override it like `に::at (time)`.
   - Kana spacing: a space between words. Particles and です/でした/じゃないです attach to the word before (えきは どこですか).
5. **Fill-the-particle cards** show the English on the front.
   - Given that English, a card must have exactly ONE fair answer.
   - If another particle is also natural (へ for に with "go"; は for が in contrast, negatives or existence questions), put it in the `also` field.
   - If two particles are equally natural and the English can't separate them, pick a different sentence.
6. **No false absolutes.** Never write "always/never" unless it is literally true. Give the beginner rule plus its main exception, e.g. "すき takes が, but は in negatives or contrast".
7. **Plausibility.** Every example must be something this traveller would really say or hear in Japan: in a konbini, izakaya, hotel or station, or chatting with a local. No "the cat is under the desk".
8. **Natural sentences.** Drop obvious subjects (わたしは) and avoid あなた (§5.3). Use ね for small talk. ます covers the future too ("I'll go tomorrow" = あした いきます).

---

## 3. Grammar reference

Each entry gives the beginner rule, the nuance that matters, and the classic mistakes (✗).

### 3.1 Word order and dropping the subject
- The verb or です comes **last**. Before it, order is flexible because particles mark each word's role: time → topic → place → object → verb is the usual order. [TK-particles]
- **Drop whatever is obvious**, usually "I" and "you". わたしは in every sentence sounds robotic and textbook-like. It's fine once, to set or contrast the topic (わたしは イギリスから きました).
- Questions keep the same order and add か: いきます → いきますか.
- ✗ English order: ✗たべます すしを → すしを たべます.

### 3.2 は wa: topic ("as for X")
- Sets what the sentence is about. The new information comes **after** は. A topic carries over and isn't repeated.
- Key patterns: X は どこですか (where is X?), X は いくらですか (how much?), X は どうでしたか (how was X?).
- Also used for **contrast** (にくは たべます, I eat meat (but not something else)) and in **negatives** (§3.4).
- ✗ "Question words always take が, never は": false. See §8.

### 3.3 が ga: subject as new info / spotlight
- Marks the subject when it is new information or the answer: だれが いきますか (who's going?), わたしが いきます (*I'll* go).
- **A question word that is the subject takes が**: なにが おすすめですか, どれが いちばん にんきですか. When the question asks about something already known ("X is where/what?"), X takes は: トイレは どこですか.
- **が instead of を** with すき (like), きらい (dislike), じょうず/へた (good/bad at), わかります (understand), できます (can do), ほしい (want a thing). Also for what exists with あります/います.
  - **But は replaces が in negatives and contrast:** にほんごは わかりません. さかなは すきじゃないです.
- ✗ ✗すしを すきです → すしが すきです.

### 3.4 は vs が
- Test: if the word itself is the answer or the new information, use が. If the new information comes after it, use は.
- They combine: わたしは にほんごが すきです ("As for me, Japanese is what I like").
- **Negatives:** は is the norm for the thing negated: おさけは のみません, にくは たべません. が/を here sound odd or emphatic.
- **Existence questions:** both ちかくに コンビニが ありますか and ちかくに コンビニは ありますか are natural. は is very common when you half-expect a "no", so fill-cards must list it as `also`.
- Sources treat は/が as nuance, not a hard rule. Give learners the test, not a law.

### 3.5 を o: direct object
- Marks the thing acted on: みずを のみます, きっぷを かいます.
- X を ください (X, please). X を おねがいします is softer and preferred for orders and services (チェックインを おねがいします).
- **Casual speech often drops を** (みず ください). It's fine to recognise; teach it with を.
- を also marks the route or place you move through or leave: こうえんを さんぽします (walk *through/in* the park), でんしゃを おります (get off the train). This is rare at this level.
- ✗ を with すき/わかります (§3.3).

### 3.6 に vs で, and existence with あります/います
| Use | Particle | Example |
|---|---|---|
| destination ("to") | に (へ also natural) | きょうとに いきます |
| point in time | に | くじに あいましょう |
| **where something is** (with あります/います/すんでいます) | に | ちかくに えきが あります / とうきょうに すんでいます |
| target of an action ("to someone") | に | ともだちに あいます (meet a friend) |
| **where an action happens** | で | おおさかで たこやきを たべました |
| means / tool / language | で | でんしゃで いきます / にほんごで なんですか |

- Test: being there, going there, or a point in time → に. **Doing** something there, or using something → で.
- **あります** is for things and plants. **います** is for people and animals: ねこが います, ともだちが います.
- Relative time words take **no** に: ✗あしたに → あした, きのう, きょう, こんばん, らいしゅう. Clock times, dates and days of the week take に: しちじに, げつようびに (optional with days).
- ✗ ✗レストランに たべます → レストランで たべます. ✗とうきょうで すんでいます → とうきょうに すんでいます.

### 3.7 の no: linking nouns
- A の B = "A's B / B of A / B from or about A". Read it backwards into English: わたしの なまえ (my name), にほんの ビール (Japanese beer), きょうとの おてら (temples in Kyoto).
- It also links a noun to an "adjective-like" noun: にほんごの せんせい (Japanese teacher).
- ✗ の between an い-adjective and a noun: ✗おいしいの ラーメン → おいしい ラーメン.

### 3.8 も mo: also / too
- **Replaces** は, が or を: わたしも (me too), これも ください. With other particles it stacks after them: きょうとにも いきました (I went to Kyoto too).
- In negatives it means "(not) either": わたしも わかりません.
- With a question word plus a negative, it means "nothing / nowhere": なにも ありません. Recognise only.
- ✗ ✗わたしはも.

### 3.9 Sentence endings か / ね / よ
- **か**: makes a question with no word-order change. Rising intonation is normal.
- **ね**: "isn't it? / right?". Invites agreement, and is the glue of small talk (いい てんきですね). Replying with そうですね agrees with them. Overusing ね is fine; using it on information only *you* know sounds odd.
- **よ**: "I'm telling you". Gives the listener new information (この みせ、おいしいですよ). Overused, it can sound pushy or lecturing.
- **よね**: "…right?". Checks something you believe the listener also knows.
- **そうですか**: falling tone = "I see / oh, OK". Rising tone = "really?". **そうですね** = "that's right / yes, true", or a thinking filler ("hmm, let's see").

### 3.10 Polite verbs: ます / ません / ました / ませんでした / ませんか / ましょう
| Form | Meaning | Example |
|---|---|---|
| 〜ます | do / will do (non-past: covers present habits AND future) | あした ひろしまに いきます |
| 〜ません | don't / won't | おさけは のみません |
| 〜ました | did | きのう ならに いきました |
| 〜ませんでした | didn't | きのうは どこにも いきませんでした (didn't go anywhere yesterday) |
| 〜ませんか | won't you…? (an invitation) | いっしょに のみませんか |
| 〜ましょう | let's | いきましょう |
| 〜ましょうか | shall we / shall I? | しゃしんを とりましょうか (shall I take a photo?) |

- Use ませんか to invite. It's softer than ましょう, which assumes they already agree.
- "Haven't done X **yet**" is まだ 〜ていません or simply まだです, **not** ませんでした: ふじさんは まだ みていません.
- Ongoing actions and states use **〜ています** (§3.13).

### 3.11 です / じゃないです (nouns and な-adjectives)
| | Present | Past |
|---|---|---|
| positive | がくせいです | がくせいでした |
| negative | がくせいじゃないです (conversational) / じゃありません / ではありません (more formal) | じゃなかったです / じゃありませんでした |
- Tae Kim: the ない+です forms are what everyday polite speech uses. ありません is more formal and better in writing. Learners should recognise both [TK-polite]. The app teaches じゃないです and should mention じゃありません once.

### 3.12 い- and な-adjectives (polite forms) [TK-adj][TK-polite]
| | い-adj おいしい | いい (irregular) | な-adj きれい |
|---|---|---|---|
| now | おいしいです | いいです | きれいです |
| not | おいしくないです (/くありません) | **よくないです** | きれいじゃないです |
| was | **おいしかったです** | **よかったです** | きれいでした |
| wasn't | おいしくなかったです | よくなかったです | きれいじゃなかったです |
| before a noun | おいしい ラーメン | いい みせ | きれいな まち |
- ✗ **✗おいしいでした**. This is the classic error; Tae Kim calls it "a very common mistake" [TK-polite][LJUNK].
- **Lookalikes that are な-adjectives:** きれい, きらい, ゆうめい (famous), げんき, しずか, にぎやか (lively), すき, だいじょうぶ, ひま, かんたん. ✗きれくない.
- ✗ ✗いかったです → よかったです. かっこいい follows the same pattern: かっこよかったです.
- Useful set: おいしい, たのしい (fun), すごい (amazing), おもしろい (interesting), たかい (expensive/tall), やすい (cheap), あつい (hot weather/food), さむい (cold weather), つめたい (cold to touch), からい (spicy), あまい (sweet), ひろい/せまい (spacious/cramped), ちかい/とおい (near/far), おおい (many/a lot). Note ✗おおい ひと is wrong; use たくさんの ひと, or ひとが おおいです.

### 3.13 〜ています: ongoing actions and states
- Ongoing action: いま たべています (I'm eating now). Ongoing state or result: すんでいます (live), けっこんしています (am married), しっています (know), はたらいています (work), べんきょうしています.
- **Know:** しっています / **しりません** (✗しっていません). This is a frequent learner error.
- "I live in London" = ロンドンに すんでいます (✗すみます).
- In casual speech 〜ている becomes 〜てる (しってる). Recognise only.

### 3.14 て-form and た-form (needed for §3.16–3.18) [TK-requests]
| Verb ending | て / た | Example |
|---|---|---|
| る-verbs (たべる, みる) | drop る → て / た | たべて, たべた |
| う / つ / る (う-verb) | って / った | かって, まって, のって |
| む / ぶ / ぬ | んで / んだ | のんで, あそんで |
| く | いて / いた | かいて (**exception いく → いって / いった**) |
| ぐ | いで / いだ | およいで |
| す | して / した | はなして |
| する / くる | して / きて | べんきょうして, きて |
- Watch: かえる (go home), はいる (enter) and しる (know) look like る-verbs but are う-verbs: かえって, はいって.

### 3.15 〜たいです: want to [TK-desire]
- ます-stem + たいです: いきたいです, たべたいです. たい conjugates as an い-adjective: いきたくないです, いきたかったです.
- The object can take が or を (すしが/を たべたいです). Both are natural, so cards need `also`.
- たいです is about **your own** wants. Asking 〜たいですか directly can feel blunt. To offer or invite, use 〜ませんか.
- "I want (a thing)" = ほしいです (あたらしい くつが ほしいです). Don't mix with たい.

### 3.16 〜てください / 〜て もらえますか / 〜て もいいですか [TK-requests][TK-must]
- 〜てください = "please do". It's a request or instruction: ゆっくり はなしてください. Correct and polite enough, but to strangers asking a favour, **〜て もらえますか** (could you…?) is softer: しゃしんを とって もらえますか.
- Ordering things: X を ください / X を おねがいします, not てください.
- 〜て もいいですか = "may I…?": しゃしんを とっても いいですか. Replies: どうぞ / いいですよ (yes), and ちょっと… / すみません、ちょっと (no).

### 3.17 〜たことが あります: have done before [TK-koto]
- た-form + ことが あります: すしを たべたことが あります. Question: 〜たことが ありますか (have you ever…?).
- Replies: はい、あります. Negative: いいえ、ありません, or **まだ ありません / まだです** (not yet) when you'd like to.
- In the question は often replaces が: いったことは ありますか.
- It's about life experience, not a specific recent event. "Did you go to Nara yesterday?" uses ました: きのう ならに いきましたか.

### 3.18 Giving reasons with から
- Reason + から, result after: あついですから、ビールが のみたいです. In polite speech です/ます before から is fine.
- To answer "why?" (どうして / なんで): 〜から です, e.g. にほんの たべものが すきですから.
- ので is softer and more explanatory; recognise it. Don't put から after a bare な-adjective or noun: ✗きれいから → きれいですから (or casual きれいだから).

### 3.19 こそあど words
| | こ- (near me) | そ- (near you / just mentioned) | あ- (over there / both know) | ど- (which?) |
|---|---|---|---|---|
| thing | これ | それ | あれ | どれ |
| + noun | この〜 | その〜 | あの〜 | どの〜 |
| place | ここ | そこ | あそこ | どこ |
| polite / direction | こちら | そちら | あちら | どちら |
- この/その/あの **must** take a noun: この ラーメン. ✗この ください → これを ください.
- こちら is polite "this way / this person / here". Staff use it constantly (こちらへ どうぞ). どちらからですか is the polite "where from?".
- それ also refers back to what was just said (それは いいですね).

### 3.20 Asking for recommendations
- おすすめは なんですか (what do you recommend?). なにが おすすめですか means the same thing.
- [place]で おすすめの [thing]は ありますか (any recommended X in [place]?), e.g. きょうとで おすすめの ばしょは ありますか.
- この へんで おいしい みせを しっていますか (know a good place around here?).
- Follow up with なんと いう みせですか / どこに ありますか, then ありがとうございます、いって みます (I'll try going).

### 3.21 いくら / いくつ / なんにん
- いくら = how much (price). いくつ = how many (things), and おいくつ = how old (polite). なんにん = how many people.
- Staff say **なんめいさま** for "how many people" (§4).

### 3.22 Counters a traveller needs [TK-numbers]
| | 1 | 2 | 3 | 4 | 5 | how many? |
|---|---|---|---|---|---|---|
| people 〜にん | ひとり | ふたり | さんにん | **よにん** | ごにん | なんにん / なんめい |
| things 〜つ | ひとつ | ふたつ | みっつ | よっつ | いつつ | いくつ |
| glasses/cups 〜はい | いっぱい | にはい | さんばい | よんはい | ごはい | なんばい |
| bottles, long things 〜ほん | いっぽん | にほん | さんぼん | よんほん | ごほん | なんぼん |
| flat things (tickets) 〜まい | いちまい | にまい | さんまい | よんまい | ごまい | なんまい |
| times / floors | いっかい | にかい | さんかい / さんがい (floor) | よんかい | ごかい | なんかい / なんがい |
- ひとつ…とお (6 むっつ, 7 ななつ, 8 やっつ, 9 ここのつ, 10 とお) works for almost any item when ordering. It's the beginner's safe default.
- Staff use 〜めい (ふためい = 2 people). The learner answers ふたりです.
- Durations: 〜にち/〜かかん (days: ふつか 2, みっか 3, よっか 4, いつか 5, いっしゅうかん 1 week, にしゅうかん 2 weeks, いっかげつ 1 month). Next is にかいめ (2nd time).
- ✗ ✗よんにん, ✗にひと, ✗いちはい.

### 3.23 Self-introduction patterns
- はじめまして。 [name]です。 [country]から きました。 よろしく おねがいします。
- 〜と もうします (humble "I'm called") is fine in formal settings but not needed. Never use さん on your own name.
- Job: [job]です or [job]を しています (エンジニアを しています). Recognise おしごとは なんですか and おしごとは なにを されていますか (keigo).
- Nationality: イギリスじんです, which works alongside 〜から きました.
- にほんごを べんきょうしています / まだ べんきょうちゅうです (still studying).
- 〜に すんでいます (I live in), 〜は はじめてです (it's my first X), にほんは にかいめです (2nd time in Japan).

---

## 4. What you'll actually hear

Staff use keigo (honorific/humble polite language). The learner only needs to recognise it; short replies are fine. Wording varies by chain and shop. These are the common versions [LJ-konbini][MIGAKU][COTO-rest].

### 4.1 Everywhere
| Japanese | Romaji | Meaning | Learner reply |
|---|---|---|---|
| いらっしゃいませ | irasshaimase | Welcome (to the shop) | none needed; a nod |
| しょうしょう おまちください (少々お待ちください) | shōshō omachi kudasai | One moment please | はい |
| おまたせしました / おまたせいたしました | omatase shimashita / itashimashita | Sorry to keep you waiting | (none) |
| かしこまりました | kashikomarimashita | Certainly (order understood) | (none) |
| おつぎの かた どうぞ (お次の方どうぞ) | otsugi no kata dōzo | Next customer, please | step up |
| ありがとうございました | arigatō gozaimashita | Thank you (past form, as you leave) | ありがとうございます / ごちそうさまでした (restaurants) |

### 4.2 Konbini / shop checkout [LJ-konbini][MIGAKU]
| Japanese | Romaji | Meaning | Learner reply |
|---|---|---|---|
| ポイントカードは おもちですか | pointo kādo wa omochi desu ka | Do you have a point card? (often the first question) | いいえ / だいじょうぶです / ないです |
| (お)あたためますか / おあたため しますか (温めますか) | (o)atatamemasu ka / o-atatame shimasu ka | Shall I heat it up? | はい、おねがいします / いいえ、だいじょうぶです |
| ふくろは ごりようですか / ふくろ おつけしますか / ふくろは いりますか | fukuro wa goriyō desu ka / fukuro otsuke shimasu ka / fukuro wa irimasu ka | Do you want a bag? (bags cost a few yen since 2020) | おねがいします / だいじょうぶです / いりません |
| ふくろに おいれしますか | fukuro ni oire shimasu ka | Shall I put it in a bag? | だいじょうぶです / そのままで いいです (as is) |
| ふくろは おわけしますか | fukuro wa owake shimasu ka | Separate bags (hot/cold)? | はい / いいえ、いっしょで いいです |
| シールで よろしいでしょうか | shīru de yoroshii deshō ka | Is a sticker OK (no bag)? | はい、だいじょうぶです |
| おはし / スプーン おつけしますか | ohashi / supūn otsuke shimasu ka | Chopsticks / spoon? | おねがいします / だいじょうぶです |
| ねんれいかくにん ボタンを おしてください | nenrei kakunin botan o oshite kudasai | Press the age-check button (alcohol) | press it |
| 〜えんに なります / 〜えんです | ~en ni narimasu / ~en desu | That's ¥… | (pay) |
| おしはらいは どうなさいますか | oshiharai wa dō nasaimasu ka | How will you pay? | カードで / げんきんで (cash) / ICカードで / ペイペイで |
| 〜えん おあずかりします | ~en oazukari shimasu | (I'm) taking ¥… from you | (none) |
| 〜えんの おかえしです / おつりです | ~en no okaeshi desu / otsuri desu | Here's your ¥… change | ありがとうございます |
| レシートは ごりようですか / よろしいですか | reshīto wa goriyō desu ka / yoroshii desu ka | Want the receipt? / OK without? | だいじょうぶです / おねがいします |
| (tax-free) パスポートを おねがいします | pasupōto o onegai shimasu | Passport, please | はい |
- **〜に なります / 〜の ほう** ("バイト敬語") is staff-speak that purists criticise. Recognise it; don't teach it as the learner's own.
- **だいじょうぶです = "no thanks, I'm fine"**. It's the standard polite refusal at the till.

### 4.3 Restaurant / café / fast food [COTO-rest][LIKEJP-ff][MIT]
| Japanese | Romaji | Meaning | Learner reply |
|---|---|---|---|
| なんめいさまですか (何名様ですか) | nanmei-sama desu ka | How many people? | ふたりです (or hold up fingers) |
| おたばこは すわれますか | otabako wa suwaremasu ka | Do you smoke? (rarer since the 2020 indoor-smoking law) | いいえ / きんえんせきで おねがいします (non-smoking seat). Note すいません here = "I don't smoke", easily confused with すみません |
| こちらへ どうぞ | kochira e dōzo | This way, please | (follow) |
| ごよやくは されていますか | goyoyaku wa sarete imasu ka | Do you have a reservation? | はい、〜です / いいえ、していません |
| ただいま まんせきです | tadaima manseki desu | We're full right now | どのくらい まちますか (how long's the wait?) |
| おきまりに なりましたら およびください | okimari ni narimashitara oyobi kudasai | Call me when you've decided | すみません! (to call later) |
| ごちゅうもんは おきまりですか | gochūmon wa okimari desu ka | Ready to order? | はい、〜を ください / もう すこし まってください |
| おのみものは いかがですか | onomimono wa ikaga desu ka | Anything to drink? | 〜を おねがいします / みずで いいです |
| ごちゅうもんは いじょうで よろしいですか | gochūmon wa ijō de yoroshii desu ka | Is that everything? | はい |
| こちらで おめしあがりですか、おもちかえりですか | kochira de omeshiagari desu ka, omochikaeri desu ka | Eat in or take away? | ここで たべます / もちかえりで |
| おさげしても よろしいですか | osage shitemo yoroshii desu ka | May I clear this? | はい、どうぞ |
| おかいけいは レジで おねがいします | okaikei wa reji de onegai shimasu | Please pay at the register | はい |
| ごいっしょで よろしいですか | goissho de yoroshii desu ka | All on one bill? | いっしょで / べつべつで おねがいします |
- Customer: すみません (to call staff), おかいけい おねがいします (the bill), ごちそうさまでした (on leaving; staff love it) [ALC-izk]. Paying is almost always at the register [COTO-rest].

### 4.4 Izakaya / bar [GT-izk][ALC-izk]
| Japanese | Romaji | Meaning | Learner reply / note |
|---|---|---|---|
| おのみものは どうしますか / なにに しますか | onomimono wa dō shimasu ka / nani ni shimasu ka | What would you like to drink? | とりあえず なまで (a draft beer to start) |
| おとおし (お通し) | otōshi | Small unordered starter, charged as a cover (roughly ¥200–1,000) [GT-izk] | not a mistake; just eat it. Mention allergies early |
| おしぼり | oshibori | hot/cold hand towel | (hands only, not face, in polite company) |
| のみほうだい / たべほうだい | nomihōdai / tabehōdai | all-you-can-drink / -eat (usually time-limited) | |
| ラストオーダーに なります | rasuto ōdā ni narimasu | Last orders (about 30 min before a nomihōdai ends) | もう だいじょうぶです / 〜を もう ひとつ |
| おかわり いかがですか | okawari ikaga desu ka | Another (refill)? | おねがいします / だいじょうぶです |
| かんぱい | kanpai | cheers | かんぱい! |
- Customer lines: おなじ ものを もう ひとつ (same again), おすすめは なんですか, これは なんですか, なにが はいっていますか (what's in it?) [ALC-izk].

### 4.5 Hotel (partly verified; see §9)
| Japanese | Romaji | Meaning | Learner reply |
|---|---|---|---|
| チェックインですか | chekkuin desu ka | Checking in? | はい、よやくしています (I have a booking) |
| おなまえを おねがいします / ごよやくの おなまえは | onamae o onegai shimasu / goyoyaku no onamae wa | Your name, please | 〜です |
| パスポートを おねがいします / はいけん します | pasupōto o onegai shimasu / haiken shimasu | Passport please / may I see it | はい、どうぞ |
| こちらに ごきにゅう ください | kochira ni gokinyū kudasai | Please fill this in | はい |
| おへやは 〜がいの 〜ごうしつです | oheya wa ~gai no ~gōshitsu desu | Your room is no. ~ on floor ~ | ありがとうございます |
| チェックアウトは 〜じです | chekkuauto wa ~ji desu | Checkout is at ~ | |
| にもつを おあずかり しましょうか | nimotsu o oazukari shimashō ka | Shall we hold your luggage? | おねがいします |

### 4.6 Station / train announcements [COTO-train][ELON]
| Japanese | Romaji | Meaning |
|---|---|---|
| まもなく 〜ばんせんに でんしゃが まいります | mamonaku ~bansen ni densha ga mairimasu | A train is arriving shortly on platform ~ (まいります = humble くる) |
| きいろい せんの うちがわまで おさがりください | kiiroi sen no uchigawa made osagari kudasai | Please stand behind the yellow line |
| つぎは 〜、〜です | tsugi wa ~, ~ desu | Next stop is ~ |
| 〜ゆき / 〜いき | ~yuki / ~iki | bound for ~ |
| 〜は のりかえです | ~ wa norikae desu | Change here for ~ |
| ドアが しまります、ごちゅうい ください | doa ga shimarimasu, gochūi kudasai | Doors closing, please be careful |
| でぐちは みぎがわです | deguchi wa migigawa desu | Exit is on the right |

### 4.7 Small-talk questions locals ask foreigners
Common openers: where from, first time, food, chopsticks [search summary: Japan Today, taiken.co]. The polite (〜ですか) form is shown. At a bar they may come in casual form (どこから きたの? はじめて?).

| Question | Romaji | Meaning | Natural reply |
|---|---|---|---|
| どちらからですか / どこから きましたか / おくには どちらですか | dochira kara desu ka / doko kara kimashita ka / okuni wa dochira desu ka | Where are you from? | イギリスから きました / ロンドンからです |
| にほんは はじめてですか | nihon wa hajimete desu ka | First time in Japan? | いいえ、にかいめです / はい、はじめてです |
| どのくらい いますか / いつまで いますか | dono kurai imasu ka / itsu made imasu ka | How long are you here? / until when? | にしゅうかんです / ろくがつまでです |
| かんこうですか / おしごとですか | kankō desu ka / oshigoto desu ka | Sightseeing or work? | かんこうです / りょこうです |
| どこに いきましたか / これから どこに いきますか | doko ni ikimashita ka / korekara doko ni ikimasu ka | Where have you been / where next? | きょうとと ならに いきました / あした ひろしまに いきます |
| にほんは どうですか | nihon wa dō desu ka | How do you like Japan? | すごく たのしいです / だいすきです |
| にほんごが じょうずですね / おじょうずですね | nihongo ga jōzu desu ne / ojōzu desu ne | Your Japanese is good! | いえいえ、まだまだです / ありがとうございます。まだ べんきょうちゅうです [JOZU] |
| おはし、じょうずですね | ohashi, jōzu desu ne | You're good with chopsticks | ありがとうございます (laugh it off) |
| 〜は たべられますか | ~ wa taberaremasu ka | Can you eat ~ (natto, raw fish…)? | はい、だいすきです / だいじょうぶです / ちょっと にがてです |
| にほんの たべもので なにが すきですか | nihon no tabemono de nani ga suki desu ka | Which Japanese food do you like? | ラーメンが いちばん すきです |
| おさけは つよいですか | osake wa tsuyoi desu ka | Can you hold your drink? | まあまあです / よわいです |
| ひとりですか | hitori desu ka | Are you travelling alone? | はい、ひとりです / ともだちと きました |
| たのしんで ください / きを つけて | tanoshinde kudasai / ki o tsukete | Enjoy! / Take care! | ありがとうございます |
- On compliments: beginners can just say ありがとうございます. まだまだです (still a long way to go) is the stock modest reply. Japanese speakers don't always reject compliments, so either is fine [JOZU].
- **にがて** (not good with / not keen on) is the polite way to dislike a food. It's softer than きらい.

---

## 5. Conversation skills

### 5.1 Aizuchi (listening noises and reactions) [TOFU-aiz]
Japanese listeners give frequent short feedback while the other person talks, typically after particles, after て-forms and after ね. Silence can read as confusion or disagreement. Polite forms suit strangers and staff; casual forms are marked.

| Japanese | Romaji | When it fits |
|---|---|---|
| はい / ええ | hai / ee | "I'm listening". **Not necessarily "yes, I agree"** [TOFU-aiz] |
| へー / へえ | hē | interested "oh?/huh!" for new info (casual but fine anywhere) |
| そうですか ↘ | sō desu ka | "I see" (falling). Rising ↗ = "really?" |
| そうなんですか | sō nan desu ka | "oh, is that so?" More engaged than そうですか when you've just learned something |
| そうですね | sō desu ne | "yes, true" (agreeing), or "hmm, let's see" (stalling) |
| なるほど | naruhodo | "I see, that makes sense". After an explanation. Can sound evaluative to a superior; fine with staff and peers |
| いいですね | ii desu ne | "sounds great!" for their plans or suggestions |
| ほんとうですか / ほんとに? (casual) | hontō desu ka / honto ni | "really?" for surprise |
| すごいですね | sugoi desu ne | "amazing!" |
| たいへんですね | taihen desu ne | "that sounds tough" (sympathy) |
| うん / そっか / そうなんだ | un / sokka / sō nan da | casual equivalents. Recognise; use only once they're casual with you |
- Keep it going by **asking back**: 〜さんは? (and you?), echo-question the key word (きょうと? いいですね!), or follow up with どうでしたか.

### 5.2 Conversation repair
| Japanese | Romaji | Meaning |
|---|---|---|
| すみません、もう いちど おねがいします | sumimasen, mō ichido onegai shimasu | Once more, please |
| ゆっくり おねがいします / ゆっくり はなして もらえますか | yukkuri onegai shimasu / yukkuri hanashite moraemasu ka | Slowly, please / could you speak slowly? |
| 〜って どういう いみですか | ~tte dōiu imi desu ka | What does ~ mean? (って is a conversational quote marker; 〜は どういう いみですか is more formal) |
| 〜って なんですか | ~tte nan desu ka | What's ~? |
| 〜は にほんごで なんと いいますか | ~ wa nihongo de nan to iimasu ka | How do you say ~ in Japanese? (なんて is slightly more casual) |
| えいごで なんですか | eigo de nan desu ka | What is it in English? |
| すみません、わかりません | sumimasen, wakarimasen | Sorry, I don't understand |
| ちょっと わかりません | chotto wakarimasen | I don't quite understand (softer) |
| すこしだけ わかります | sukoshi dake wakarimasu | I understand only a little |
| かいて もらえますか | kaite moraemasu ka | Could you write it down? |
| えいごは だいじょうぶですか | eigo wa daijōbu desu ka | Is English OK? (last resort) |
| えっと… / あのう… | etto / anō | Um… (fillers while thinking; better than silence) |

### 5.3 Politeness norms
- **Avoid あなた.** It isn't inherently rude, but face-to-face it sounds distant or can sound patronising [TOFU-anata]. Use the person's name + さん, or drop "you" entirely: おしごとは? not あなたの しごとは?.
- **さん** goes after other people's names (family or given), **never your own**. Staff are addressed with すみません, not a pronoun.
- **すみません vs ありがとうございます:** すみません both gets attention and thanks someone who went to trouble for you ("sorry for the bother"). ありがとうございます is plain thanks. Saying both is common and safe: すみません、ありがとうございます.
- **Declining:** a trailing ちょっと… (with a wince or a smile) is the standard polite "no". You don't finish the sentence. To an offer, use だいじょうぶです / けっこうです. けっこうです is firmer and can sound cold. Avoid a flat いいえ where a softer form exists. いいです is ambiguous (yes or no); avoid it alone.
- **Bowing:** a small nod or bow with greetings and thanks is enough for a visitor. No need to calibrate depth.
- **Meals:** いただきます before eating, ごちそうさまでした after or on leaving.
- **Polite question forms:** どちら (polite どこ), どなた (polite だれ). Learners should recognise both.

---

## 6. Unit content guide

Each unit: 2–3 core patterns, ~20 words, the lines the learner will hear, and pitfalls. Words marked ᴷ need katakana (§7).

### Unit 1: Introducing yourself
- **Patterns:** [name]です / 〜から きました · [job]です / 〜を しています · にほんごを べんきょうしています
- **Vocab:** はじめまして hajimemashite (nice to meet you), よろしく おねがいします yoroshiku onegai shimasu (pleased to meet you), なまえ namae (name), 〜じん ~jin (nationality), くに kuni (country), すんでいます sunde imasu (live), しごと shigoto (job), かいしゃいん kaishain (office worker), がくせい gakusei (student), せんせい sensei (teacher), いしゃ isha (doctor), エンジニアᴷ enjinia (engineer), たいしょくしています taishoku shite imasu (retired), にほんご nihongo, べんきょう benkyō (study), すこし sukoshi (a little), まだまだ madamada (still a long way), りょこう ryokō (trip), イギリス/アメリカ/オーストラリアᴷ.
- **Will hear:** おなまえは? · どちらからですか · おしごとは なんですか · にほんごが じょうずですね.
- **Pitfalls:** no さん on your own name. Don't repeat わたしは. 〜から きました is the safest full answer to "where from". In reply to that question, イギリスです / イギリスからです (and a local's わたしは おおさかです) are also natural: context supplies "from" (an "unagi sentence"). Just don't open with わたしは イギリスです out of the blue. Hepburn: せんせい → "sensei" (not sensē).

### Unit 2: Talking about the trip
- **Patterns:** 〜に いきました / いきます · [duration]です / 〜まで います · 〜は はじめてです / にかいめです
- **Vocab:** かんこう kankō (sightseeing), りょこう ryokō (trip), はじめて hajimete (first time), にかいめ nikaime (2nd time), いっしゅうかん isshūkan (1 week), にしゅうかん nishūkan (2 weeks), 〜にち/〜かかん (days), 〜まで ~made (until), ごがつ gogatsu (May), ろくがつ rokugatsu (June), きのう kinō, あした ashita, これから korekara (from now / next), つぎ tsugi (next), もう mō (already), まだ mada (not yet), ひとりで hitori de (alone), ともだちと tomodachi to (with a friend), しんかんせん shinkansen, ホテルᴷ hoteru.
- **Will hear:** にほんは はじめてですか · どのくらい いますか · どこに いきましたか · これから どこに?
- **Pitfalls:** ます = future (あした いきます). Destinations take に (or へ), with no particle on あした/きのう. "Haven't been yet" = まだ いっていません / まだです, not ませんでした. Place names may need kanji or katakana later; keep them in hiragana for now (きょうと, おおさか, ひろしま, ほっかいどう).

### Unit 3: Likes and opinions
- **Patterns:** 〜が すきです / だいすきです · 〜は どうでしたか → 〜かったです / 〜でした · おすすめは なんですか
- **Vocab:** すき suki, だいすき daisuki, にがて nigate (not keen on), おいしい oishii, おいしかった oishikatta, たのしい tanoshii, すごい sugoi, きれい kirei (pretty/clean; な-adj), おもしろい omoshiroi, にぎやか nigiyaka (lively), しずか shizuka (quiet), からい karai, あまい amai, たかい takai, やすい yasui, おすすめ osusume, いちばん ichiban (most/best), たべもの tabemono, ばしょ basho (place), まち machi (town).
- **Will hear:** なにが すきですか · 〜は どうでしたか · にほんの たべもので なにが いちばん すきですか.
- **Pitfalls:** ✗おいしいでした → おいしかったです. いい → よかったです. きれい is な (きれいでした). すき takes が, but は in negatives (なっとうは ちょっと…). Fill-cards: すし＿すきです needs `also: は (contrast)`.

### Unit 4: Izakaya / bar small talk
- **Patterns:** 〜は このへんの かたですか (are you from round here?) · どのくらい 〜ていますか / 〜は ながいですか · 〜を もう ひとつ / とりあえず 〜
- **Vocab:** かんぱい kanpai, なま nama (draft beer), おさけ osake (alcohol; also sake), にほんしゅ nihonshu (sake specifically), ビールᴷ bīru, ハイボールᴷ haibōru (highball), おかわり okawari (refill), おすすめ osusume, おいしい oishii, このへん kono hen (around here), じもと jimoto (hometown, local), ずっと zutto (all along), ながい nagai (long), じょうれん jōren (regular customer), マスターᴷ masutā (bar owner), よわい / つよい yowai / tsuyoi (can't / can hold drink), よっぱらい yopparai (drunk), つまみ tsumami (bar snacks), おとおし otōshi.
- **Will hear:** どこから きたの? (casual) · おさけ つよいですか · なに のみますか · これ たべて みて (try this, casual).
- **Pitfalls:** "Are you from here?" in polite form is じもとの かたですか / このへんの かたですか. ✗あなたは ここから ですか is unnatural. Locals switch to casual; the learner can stay polite. Drink-ordering katakana needs step 5.

### Unit 5: Plans and wants
- **Patterns:** 〜に いきたいです · 〜で なにを みたら いいですか / おすすめの ばしょは ありますか · いっしょに 〜ませんか / 〜ましょう
- **Vocab:** いきたい ikitai, みたい mitai (want to see), たべたい tabetai, よてい yotei (plan), あした ashita, こんしゅう konshū (this week), らいしゅう raishū (next week), ばしょ basho, おてら otera (temple), じんじゃ jinja (shrine), おしろ oshiro (castle), おんせん onsen, うみ umi (sea), やま yama (mountain), まつり matsuri (festival), いっしょに issho ni, ぜひ zehi (definitely), じかん jikan (time), ひま hima (free; な-adj).
- **Will hear:** あした なにを しますか · どこに いきたいですか · 〜は いいですよ (~ is great, I tell you).
- **Pitfalls:** たい is an い-adj (いきたかったです). To invite someone, use ませんか, not たいですか. ✗ "I want to go Kyoto" with no particle; it needs に. 〜たら いいですか (what should I…?) uses the た-form; teach it as a set phrase.

### Unit 6: Past experiences
- **Patterns:** きのう 〜ました · 〜たことが ありますか / あります · まだ ありません / まだです
- **Vocab:** きのう kinō, せんしゅう senshū (last week), このまえ kono mae (the other day), いちど ichido (once), はじめて hajimete, まだ mada, もう mō, いきました ikimashita, たべました tabemashita, のみました nomimashita, みました mimashita, のぼりました noborimashita (climbed), とまりました tomarimashita (stayed at), かいました kaimashita, たのしかった tanoshikatta, すごかった sugokatta, つかれました tsukaremashita (got tired), ふじさん fujisan.
- **Will hear:** 〜に いったことが ありますか · 〜は どうでしたか · もう 〜を たべましたか.
- **Pitfalls:** 〜たことが あります is for life experience. Specific past events use ました. Watch the た-form irregulars (いった, した, きた). Hepburn: もう → mō.

### Unit 7: Keeping a conversation alive
- **Patterns:** 〜さんは? (and you?) · aizuchi (§5.1) · echo + どうでしたか / なんで? (casual why)
- **Vocab:** へー hē, そうですか sō desu ka, そうなんですか sō nan desu ka, なるほど naruhodo, いいですね ii desu ne, すごいですね sugoi desu ne, ほんとうですか hontō desu ka, たいへんですね taihen desu ne, わたしも watashi mo (me too), ちなみに chinami ni (by the way), ところで tokorode (anyway, changing topic), それで sorede (and then?), どうして dōshite (why), たとえば tatoeba (for example), えっと etto, あのう anō.
- **Will hear:** long answers. The skill is reacting, then asking back.
- **Pitfalls:** そうですか tone (§3.9). Too many なるほど can sound like you're evaluating them. Echo-questions with ね/よ need the English context on cards.

### Unit 8: Surviving when lost
- **Patterns:** もう いちど / ゆっくり おねがいします · 〜って どういう いみですか · 〜は にほんごで なんと いいますか
- **Vocab:** もう いちど mō ichido, ゆっくり yukkuri, いみ imi (meaning), ことば kotoba (word), にほんごで nihongo de, えいごで eigo de, わかります wakarimasu, わかりません wakarimasen, ちょっと chotto, すこし sukoshi, かいて kaite (write it), だいじょうぶ daijōbu, すみません sumimasen, えっと etto, もう すこし mō sukoshi (a bit more).
- **Will hear:** わかりますか · えいごで いいですよ (English is fine).
- **Pitfalls:** わかりません alone can sound like "I don't know". Precede it with すみません. ✗しっていません → しりません. Teach かいて もらえますか as a chunk.

---

## 7. Script note: where katakana is unavoidable

The units can't avoid loanwords. **Open question for the owner:** teach katakana (build step 5) **before** units 2–8, or alongside unit 1? Unit 1 already needs country names and some jobs. Suggestion: move step 5 before Unit 2, or introduce ~20 "sight" katakana words in Unit 1 with a note.

| Area | Key katakana words |
|---|---|
| Countries | イギリス igirisu (UK), アメリカ amerika, オーストラリア ōsutoraria, カナダ kanada, ニュージーランド nyūjīrando, アイルランド airurando, イングランド ingurando (England only) |
| Cities | ロンドン rondon, ニューヨーク nyūyōku, シドニー shidonī |
| Jobs | エンジニア enjinia, デザイナー dezainā, プログラマー puroguramā, サラリーマン sararīman |
| Drinks | ビール bīru, ハイボール haibōru, ワイン wain, コーヒー kōhī, ジュース jūsu, ウーロンちゃ ūroncha, ソフトドリンク sofuto dorinku |
| Food | ラーメン rāmen, カレー karē, メニュー menyū, セット setto, ランチ ranchi |
| Shops / payment | コンビニ konbini, レジ reji, レシート reshīto, ポイントカード pointo kādo, カード kādo, ICカード aishī kādo, トイレ toire |
| Travel | ホテル hoteru, チェックイン chekkuin, ホーム hōmu (platform), タクシー takushī, バス basu, パスポート pasupōto, ガイドブック gaidobukku |
| Signs (later kanji step) | 入口 iriguchi entrance, 出口 deguchi exit, 禁煙 kin'en no smoking, お手洗い otearai toilet |

---

## 8. Mistakes log

Add a row whenever a writer or reviewer finds a Japanese error. Newest at the bottom.

| Date | What was wrong | Correction | Rule learned |
|---|---|---|---|
| 2026-12-20 | "Question words always take が, never は" | A question word that is the subject takes が (だれが, なにが). When asking "X is where/what?", X takes は: トイレは どこですか | Don't state は/が as absolutes (§3.3) |
| 2026-12-20 | "すき/わかります/あります always use が" | They take が rather than を, but は replaces it in negatives/contrast: にほんごは わかりません | Overstated rule. Give the exception |
| 2026-12-20 | に/で explanation missed に for location of existence | ちかくに えきが あります; とうきょうに すんでいます | Existence (あります/います/すんでいます) takes に (§3.6) |
| 2026-12-20 | おさけを のみません | おさけは のみません. おさけ = alcohol in general, also sake | は is the norm for the negated thing (§3.4) |
| 2026-12-20 | おかあさん note described the long vowel backwards | The あ after か lengthens it: ka-a → kā (okāsan) | The second kana lengthens the first |
| 2026-12-20 | Particle-blank cards without English had two valid answers (ね/よ, は/が) | Show English on the front; put genuinely interchangeable particles in "also" | One fair answer per card (§2.5) |
| 2026-12-20 | そうですか intonation unspecified | Falling = "I see"; rising = "really?" | Intonation changes meaning (§3.9) |
| 2026-12-20 | (research) い-adj past ✗おいしいでした | おいしかったです; いい → よかったです | い-adjs carry tense themselves [TK-polite][LJUNK] |
| 2026-12-20 | (research) ✗きれくない / ✗きれいかった | きれいじゃないです / きれいでした | きれい, きらい, ゆうめい are な-adjs (§3.12) |
| 2026-12-20 | (research) ✗しっていません | しりません (positive しっています) | "Know" is asymmetric (§3.13) |
| 2026-12-20 | (research) "not yet" as ✗まだ いきませんでした | まだ いっていません / まだです | ませんでした = didn't (on an occasion), not "haven't yet" |
| 2026-12-20 | (research) ✗よんにん / ✗いちはい / ✗さんほん | よにん / いっぱい / さんぼん | Counters have sound changes (§3.22) |
| 2026-12-20 | (research) あなた and わたしは in every line (typical of AI/textbook Japanese) | Drop the obvious; use name + さん | Natural Japanese omits pronouns [TOFU-anata] |
| 2026-12-20 | (research) Using きらいです for food dislikes | ちょっと にがてです | きらい is strong; にがて is polite |
| 2026-12-20 | (research) ✗あしたに いきます | あした いきます | Relative time words take no に (§3.6) |
| 2026-12-20 | (research) Fill card "ちかくに えき＿ ありますか" with only が | が, with `also: は` | Existence questions take both (§3.4) |
| 2026-12-20 | (research) Romaji "oishī" / "sensē" | oishii / sensei. ī only for katakana ー | Modified Hepburn [HEP] |
| 2026-12-20 | (research) Hiragana for loanwords (びいる) | ビール, or avoid the word until step 5 | Loanwords are katakana (§2.3) |
| 2026-12-20 | (research) Treating だいじょうぶです as "yes" | At the till it usually means "no thanks" | Context: offer → decline |
| 2026-12-20 | Katakana lookalike tip: "ウ has a dot, ワ a left stroke, フ neither" | ウ has the dot AND the left stroke: ウ = ワ + dot, ワ = フ + left stroke, フ has neither (strokes: ウ 3, ワ 2, フ 1) | Check shape tips against the real strokes |
| 2026-12-20 | "Particles are always written in hiragana, so ハ is always ha and ヘ always he" | "In normal text particles are hiragana, so inside a katakana word ハ is ha and ヘ is he." All-katakana text (old documents, telegrams, some stylised signs) writes particles as ハ/ヘ/ヲ | No false absolutes (§2.6) |
| 2026-12-20 | ウィ taught with ウィスキー wisukī as the main example | Labels and menus mostly say ウイスキー uisukī. Use a word normally spelled with ウィ (ゴールデンウィーク, ハロウィン) | Pick examples whose usual spelling actually uses the combo (§2.2) |
| 2026-12-20 | Romaji spacing of katakana compounds inconsistent: pointo kādo vs mineraruwōtā / jettokōsutā / famirīmāto in the same course; §2 says follow kana spacing, but §4.2/§7 split (pointo kādo, sofuto dorinku) | Pick one rule and state it in §2. Suggested: split loanword compounds at the source-word boundary (pointo kādo, mineraru wōtā, famirī māto) | One spacing rule for loanword compounds |
| 2026-12-20 | "Katakana doesn't add a vowel to make it long, it uses a line" | Usually. Some loanwords keep a written vowel: ペイペイ peipei (PayPay), メイン mein | No false absolutes (§2.6) |
| 2026-12-22 | §6 pitfall: "✗わたしは イギリスです sounds like 'I am Britain'"; talk.js repeated it while its own dialogue has わたしは おおさかです | As a reply to どちらからですか, (わたしは) イギリスです / イギリスからです is natural; から きました is just the safest full sentence | X は Y です leans on context ("unagi sentence"); don't mark it ✗ [UNAGI] |
| 2026-12-22 | Kanji in learner-facing Unit 1 content: IT関係 (JOBS, word card, intro) | ITかんけい (Latin "IT" is normal in Japanese) | No kanji before the kanji step (§2.3) |
| 2026-12-22 | JAPANESE.md wrote どちらから ですか / ろくがつ まで です / すこし だけ / よやく して います, against §2.4 | どちらからですか / ろくがつまでです / すこしだけ / よやくしています | Particles and です attach to the word before (§2.4) |
| 2026-12-22 | "〜を しています suits fields and roles more than job titles" | It's "I work as": エンジニアを しています, せんせいを しています. Not for status nouns (✗がくせいを しています, ✗かいしゃいんを しています). Fields use 〜の しごとを しています | Say which nouns a pattern takes |
| 2026-12-22 | Why-question taught as どうして にほんごを べんきょうしていますか | どうして にほんごを べんきょうしているんですか (〜んですか asks for an explanation) | Why-questions normally take の/んですか [BUNPRO-no] |

---

## 9. Sources

Inline keys → URLs. All were consulted for this file on 2026-12-20, except where noted.

- **[TK-polite]** Tae Kim, *Guide to Japanese Grammar*, "Polite form and verb stems" (じゃないです vs じゃありません; ✗かわいいでした): https://guidetojapanese.org/learn/grammar/polite
- **[TK-particles]** Tae Kim, "Introduction to particles" (は/が/も): https://guidetojapanese.org/learn/grammar/particlesintro
- **[TK-verbparticles]** Tae Kim, "Particles used with verbs" (を/に/へ/で): https://guidetojapanese.org/learn/grammar/verbparticles
- **[TK-adj]** Tae Kim, "Adjectives": https://guidetojapanese.org/learn/grammar/adjectives
- **[TK-desire]** Tae Kim, "Desire and suggestions" (〜たい): https://guidetojapanese.org/learn/grammar/desire
- **[TK-requests]** Tae Kim, "Making requests" (〜てください): https://guidetojapanese.org/learn/grammar/requests
- **[TK-numbers]** Tae Kim, "Numbers and counting": https://guidetojapanese.org/learn/grammar/numbers
- **[TK-koto]** Tae Kim, "Generic nouns" (〜たことが ある): https://guidetojapanese.org/learn/grammar/genericnouns
- **[TK-must]** Tae Kim, "Expressing must or have to" (〜てもいい): https://guidetojapanese.org/learn/grammar/must
- **[HEP]** Wikipedia, "Hepburn romanization" (macrons, "ii", n', tch): https://en.wikipedia.org/wiki/Hepburn_romanization
- **[TOFU-aiz]** Tofugu, "Aizuchi: Does Your Listening Make Japanese People Uncomfortable?": https://www.tofugu.com/japanese/aizuchi-japanese-listening/
- **[TOFU-anata]** Tofugu, "Anata": https://www.tofugu.com/japanese/anata/
- **[LJ-konbini]** LIVE JAPAN, "10 Important Japanese Phrases… Convenience Store": https://livejapan.com/en/article-a0001719/
- **[MIGAKU]** Migaku, "Japanese Convenience Store Phrases" (bag charge, 袋はいりますか): https://migaku.com/blog/japanese/japanese-convenience-store-phrases
- **[COTO-rest]** Coto Academy, "Japanese Restaurant Phrases": https://cotoacademy.com/how-order-food-restaurant-japanese/
- **[COTO-train]** Coto Academy, "Japanese train announcements": https://cotoacademy.com/japanese-train-announcements-meaning-でんしゃ-アナウンス/
- **[ELON]** elon.io, "駅のアナウンス: A Station Announcement in Keigo": https://elon.io/grammar/japanese/texts/station-announcement
- **[ALC-izk]** ALC, "Must-Know Phrases for Enjoying an Izakaya": https://ej.alc.co.jp/tag/fun-fun-nihongo/20260411-izakaya-japanese-phrases
- **[GT-izk]** GO TOKYO (Tokyo Convention & Visitors Bureau), "Pub grub decoded: a guide to Japanese izakaya": https://www.gotokyo.org/en/story/guide/pub-grub-decoded-a-guide-to-japanese-izakaya/index.html
- **[LIKEJP-ff]** LIKE JAPAN, fast-food ordering (こちらでお召し上がりですか): https://www.likejapan.com/en/?p=59820
- **[MIT]** MIT Global Languages, Japanese "Eating & drinking": https://gljapanese.mit.edu/?p=23
- **[JOZU]** Replies to 日本語上手ですね: italki https://www.italki.com/post/question-207713 · Nihongo Shark https://nihongoshark.teachable.com/courses/76714/lectures/1127398 · Japanese Level Up https://japaneselevelup.com/?p=12631 · CARLA (U. Minnesota) https://archive.carla.umn.edu/speechacts/japanese/compliments/ex6.html
- **[UNAGI]** Mango Languages, "What are unagi sentences in Japanese?": https://mangolanguages.com/resources/learn/grammar/japanese/what-are-unagi-sentences-in-japanese- · ダ・ヴィンチWeb (「僕は東京都だ」 for birthplace): https://ddnavi.com/news/696085/a/ (consulted 2026-12-22)
- **[BUNPRO-no]** Bunpro, "Explain, contextualize, and ask questions with の": https://bunpro.jp/topics/context-is-king · elon.io "どう / どうして / なぜ": https://elon.io/grammar/japanese/questions/how-why-dou-doushite-naze (consulted 2026-12-22)
- **[LJUNK]** LinguaJunkie, "Top 52 Japanese Mistakes That Beginners Make": https://www.linguajunkie.com/japanese/japanese-mistakes-by-learners
- Small-talk question set (search summaries, not read in full): Japan Today https://japantoday.com/category/features/lifestyle/answering-the-tricky-'where-are-you-from-'-question-in-japan · taiken.co https://taiken.co/single/questions-youre-likely-to-be-asked-if-youre-a-foreigner-in-japan/
- Hotel check-in (search summaries): YOLO Japan https://discover.yolo-japan.com/?p=1374 · japanhandbook https://japanhandbook.com/japanese-phrases-for-hotel-check-in-and-requests/
- Further reading, not yet consulted: NHK World "Easy Japanese" https://www.nhk.or.jp/lesson/en/ · JLPT Sensei N5 grammar https://jlptsensei.com/jlpt-n5-grammar-list/ · Imabi https://www.imabi.org/
- **Unverified / from general knowledge. Verify before relying on it:** hotel staff lines in §4.5 beyond "passport/name", the smoking question in §4.3, and izakaya staff lines (なにに しますか, おかわり いかがですか). Their gist is standard, but exact wording varies by shop.
