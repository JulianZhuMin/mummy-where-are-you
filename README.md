# Mummy Where Are You 搵媽媽

Chinese: 搵媽媽 (U+6435). English: **Mummy Where Are You**.

Play: https://julianzhumin.github.io/mummy-where-are-you/

## v2.2
Letter quizzes progress by fixed groups of three with no skips or repeats: ABC → DEF → GHI → JKL → MNO → PQR → STU → VWX → YZ. Each scene picks one hidden correct letter at random from that group's letters (not always the first). The three doors show the group's letters shuffled (YZ pads with one decoy that is never correct and prefers not to reuse X from VWX). Door cue still plays only the correct letter's pre-recorded MP3. Wrong doors loudly speak 「唔啱」 and stay shut (v2.1 drag-leak / gesture-cancel kept); wrong letter-row chips do the same. Correct-door glow during choice removed. Per-device resume via `localStorage` key `mummy-where-are-you:v2:nextGroup` (same browser/origin only): after a group is completed (correct door + run + transition), the next Play starts at the following group; unfinished groups are not skipped; after YZ wraps to ABC; missing/invalid storage starts at ABC. Parent session picker does not clear this progress; Play honors the resume group rather than always restarting at ABC. Letter MP3s, footsteps, transition music, and BGM unchanged. `APP_VERSION` 2.2; cache `mummy-where-are-you-v2.2`.

## v2.1
Wrong-door taps now loudly speak Cantonese 「唔啱」 (`audio/wrong-m4.mp3`, edge-tts `zh-HK-HiuGaaiNeural`) and leave the door shut — no open, no footsteps, no transition music. A slide from a wrong door onto the correct door no longer counts as correct (gesture cancel). Wrong letter-row chips do the same. Correct door (always `sc.letters[0]`) still opens with the existing 咕咕咕 run and ding-ding-dang transition. Caption tap on the announced letter still accepts. Door hit padding tightened. Letter MP3s, footsteps, transition music, and BGM unchanged. `APP_VERSION` 2.1; cache `mummy-where-are-you-v2.1`.

## v2.0
Retitles the live game from v1.10 to v2.0 so the version is not misread as v1.1 (screen readers often speak 1.10 like 1.1). Gameplay, audio, door-letter MP3 cues, footsteps, transition music, and background-music behavior are unchanged from v1.10. `APP_VERSION` 2.0; cache `mummy-where-are-you-v2.0`.

## v1.10
Adds a soft looping park background bed (`audio/bgm-soft-park.mp3`). It starts when the toddler taps Play (user gesture, so iOS Safari allows it), loops quietly under speech / letter clips / SFX, ducks lower while those play, continues across scenes, and stops when returning to the title. Letter door cues, footsteps, transition music, and other scene speech are unchanged. `APP_VERSION` 1.10; cache `mummy-where-are-you-v1.10`.

## v1.9
Three-door letter cues play pre-recorded English letter MP3s (`audio/letter-A.mp3` … `letter-Z.mp3`), reused from 快樂字母 (letter-street) `intro-A` … `intro-Z` clips. Those clips were originally generated with Microsoft edge-tts (`en-US-AnaNeural` at a slower rate for drawn-out letter names; A is spoken as "ay"; Z uses en-GB Maisie saying "Zed"). Door cues no longer use Web Speech / speechSynthesis. Captions still show only the letter. Other scenes, door-tap handling, 咕咕咕 run, and transition music unchanged. `APP_VERSION` 1.9; cache `mummy-where-are-you-v1.9`.

## v1.8
Door-letter cue still speaks only the English letter, but uses an iOS-audible form such as "A." at a slower rate with an English voice (or en-US fallback). Captions stay the bare letter. Fixes silent letter speech on iPhone/iPad Safari. Other scenes and the v1.7 door-tap / run / transition flow unchanged. `APP_VERSION` 1.8; cache `mummy-where-are-you-v1.8`.

## v1.7
Three-door scene speaks only the correct door letter in English (A, B, or C), once on arrival and about every 6 seconds. No other cue words and no LINES.gate. Tapping the spoken door (including its letter, a nearby miss, the caption, or the matching letter-row chip) opens it. After a correct choice the toddler runs to that door with 咕咕咕 footsteps, then a few seconds of ding-ding-dang transition music, then the next scene (after 公園小路 comes 花園小橋). Path retargeting is locked during this transition so a lingering pointer cannot cancel it. Other scenes unchanged. `APP_VERSION` 1.7; cache `mummy-where-are-you-v1.7`.

## v1.6
Three doors at path end. Narrator cue is exactly 「開 A 門啦」(開 + English letter + 門啦). Wrong-door taps are total no-ops. Correct door opens with surprise jingle then LINES.gate. Letters no longer auto-open the exit. `APP_VERSION` 1.6; cache `mummy-where-are-you-v1.6`.
