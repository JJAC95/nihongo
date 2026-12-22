# Japanese for the trip: plan (draft)

## Problem
- Duolingo teaches sentences I won't need ("I watch soccer", "I live here").
- Hiragana comes too slowly: I pick a few up, then lose them.
- I want to understand *why* sentences are built the way they are, not just memorise them.

## Three tracks, one app

### 1. Conversation units (the main track)
Not a phrasebook. Ordering and directions are already covered from the last trip.
The aim is to hold a real back-and-forth: understand the reply and keep it going.

Units by conversation topic, each teaching 2–3 sentence patterns (see track 3):
1. Introducing yourself properly: name, where from, job, "I'm learning Japanese"
2. Talking about the trip: how long, where I've been, where I'm going next
3. Likes and opinions: food, places, "what do you recommend?", "it was delicious/amazing"
4. Small talk with staff/locals at a bar or izakaya: "are you from here?", "how long have you…"
5. Plans and wants: "I want to go to…", "what should I see in…?", "let's…"
6. Past experiences: "yesterday I went…", "have you ever…?"
7. Asking follow-up questions and keeping a conversation alive (hē, sō desu ka, naruhodo…)
8. Surviving when lost in the conversation: "what does X mean?", "once more, slowly", "how do you say…?"

Each unit = a few core patterns + ~20 words + short dialogues.
Practice modes:
- **Dialogue drill**: the app speaks the other person's line, you say your reply, then tap to check.
- **Sentence builder**: one pattern, swap the words in and out ("I want to go to ___", "___ is delicious").
- **Listening**: hear a native-style reply and pick what it meant. This is the part phrasebooks skip.

Audio uses the phone's built-in Japanese voice (free, offline).
Reviews are spaced: things you get wrong come back sooner.
Pace: as fast as I like. Daily review, and the next unit opens when I finish one.

### 2. Hiragana with the theory behind it
Learn the system, not 46 separate shapes:
- The grid: 5 vowels (a i u e o) × consonant rows (k, s, t, n, h, m, y, r, w). Learn the grid and you can *work out* most sounds.
- The odd ones that break the pattern: shi, chi, tsu, fu, n
- Dakuten (゛) turns k→g, s→z, t→d, h→b; handakuten (゜) turns h→p. One rule, 20+ new sounds.
- Combos: きゃ kya, しゅ shu (yōon); small っ (double consonant); long vowels
- Daily short drill (5 min), spaced, so nothing gets lost.

### 3. How sentences work (grammar from the inside)
Explained with the travel phrases from track 1, so the theory fits what you actually say:
- Word order: verb at the end (subject, object, verb), and why that's flexible
- Particles as "role tags": は wa (topic), が ga (subject), を o (object), に ni (target/time), で de (place of action/means), の no (possession/linking), も mo (also), へ e, と to, か ka (question)
- は vs が, the classic confusion, with side-by-side examples
- Politeness levels: です/ます vs plain form, and which one a tourist uses
- Verb forms you need: ~ます, ~ません, ~ました, ~たい (want to), ~てください (please do)
- Phrase breakdowns: e.g. 駅はどこですか = eki (station) + wa (as for) + doko (where) + desu (is) + ka (?)

## Tech (proposed)
- Trip: May/June 2027. Phone first.
- One static web page (HTML + JS), no build step, designed for a phone screen.
  "Add to home screen" makes it behave like an app and work offline.
- Progress saved on the phone (localStorage).
- Content kept in plain data files so it's easy to add units, words and dialogues.
- Later, maybe: speech recognition to check what you say (works on Android Chrome, patchy on iPhone),
  or an AI conversation partner (needs an API key and a small server, so not for v1).

## Build steps (draft)
1. App shell: phone layout, three tabs, spaced-review engine, progress saved.
2. Hiragana: interactive grid + rule lessons + daily drill.
3. Grammar explainers: particles, word order, です/ます, with tap-to-break-down sentences.
4. Japanese reference (JAPANESE.md), then Katakana: a second kana course taught as "same grid and
   rules, new shapes", next to the hiragana twins (menus, signs, loanwords).
5. Conversation unit 1 (introductions): say cards (with 🎤), listen cards, and your own details filled in. (done)
6. Units 2–8, added over the following weeks.
7. Later: survival kanji (入口 entrance, 出口 exit, 駅 station, 円 yen, 男/女 toilets…).

## Later: polish
- ~~Bottom tab bar shifts sideways on PC~~ (step 5: `scrollbar-gutter: stable`).
- Say cards show the English of their line, and the same phrase can come up as a listen card in the same
  round (よろしく…), which gives the answer away. Content pass when writing unit 2.
- u1-l-nodoko always asks イギリスの どこですか, whatever country is set.
- Hiragana lesson titles that start with a lone ゛ look broken at the start of a line.
- Romaji in explanations (step 5b) covers lesson intros and Talk card notes. Not yet tagged: kana/katakana tile notes
  ("twin of が"), notes in katakana word lessons (きっぷ), Talk word meanings (イギリスじん = British).
  Extend intro-romaji.test.mjs when they're tagged.
- grammar.js: "question-word subjects take が, never は" is close to a false absolute (JAPANESE.md §2.6).

## Test week (Dec 2026 / Jan 2027)
First real use on the phone, away from the PC. Notes go here when back: pain points, what felt slow,
what was confusing, Japanese that felt wrong or unnatural.

## QA
Before each step's commit, fresh reviewers (no memory of how it was built) read the plan and everything
built so far, then report: code bugs and how older pieces fit the new ones, Japanese accuracy, and how
the screens look on a phone. Small fixes go in before the commit; bigger ones go in the step report.

### Rules from the step 1–3 review
- Lessons are only ever **added at the end** of a course: progress is stored as "lessons done" counts,
  so inserting one in the middle would shift everyone's ticks.
- Bump `VERSION` in sw.js on every release, and add any new file to its `FILES` list.
- Step 4: romaji Auto mode should count finished Talk units (`done('talk')`), replacing the unused `unitsDone`.
- Step 4: give dialogue lines short explicit ids, so fixing a typo doesn't reset that card's progress.
- ~~Make the Kana screens take the course as a parameter~~ (done in step 4).

### Rules from the step 4 review (for step 5, Talk)
- Talk units use `needs: { kana: n, kata: n, grammar: n }` for their prerequisites (already built: nudges link to where you're up to).
  Course key `kana` means hiragana; `NAMES` in app.js gives the display names.
- Listening ("pick the meaning") and the sentence builder don't fit the flip-card review: give cards a `type` and branch in reviewView.
- The "me" screen's saved object needs the same defaults-merge as `settings`, and dialogue card ids come from a
  stable line id, never from text filled in with personal details.

## Decided
- Kana (hiragana + katakana) is its own section, separate from the Talk units. Katakana is suggested,
  not forced, once the basic hiragana grid is done.
- Talk units list the kana/grammar lessons they lean on and nudge ("try katakana 1–3 first") if those
  aren't done. A nudge with a link, never a lock.
- Personal details (country, city, job) stay on the phone (an in-app "me" screen), never in the public repo.
  Unit 1's word options must include イギリス / イングランド and エンジニア / ソフトウェアエンジニア / IT関係.
- Teach じゃないです; recognise じゃありません. Unverified staff phrases in JAPANESE.md stay marked until checked on the trip.
- Every content writer and Japanese reviewer reads JAPANESE.md first; reviewers add new errors to its mistakes log.
- Hiragana starts from zero (あいうえお), taught as a system. The ones I already know will just be easy reviews.
- Android, so speech recognition (Chrome, ja-JP) is on the table for checking what I say.
- Pace is mine: units unlock as I finish them, no schedule. More units get added when I run out.
- Romaji: shown at first. A setting with three modes: Show / Hidden behind an eye icon (tap to peek) /
  Auto (shown early, switches to the eye icon once I'm past an early unit).
