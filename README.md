# Mummy Where Are You 搵媽媽

Chinese: 搵媽媽 (U+6435). English: **Mummy Where Are You**.

Play: https://julianzhumin.github.io/mummy-where-are-you/

## v1.8
Door-letter cue still speaks only the English letter, but uses an iOS-audible form such as "A." at a slower rate with an English voice (or en-US fallback). Captions stay the bare letter. Fixes silent letter speech on iPhone/iPad Safari. Other scenes and the v1.7 door-tap / run / transition flow unchanged. `APP_VERSION` 1.8; cache `mummy-where-are-you-v1.8`.

## v1.7
Three-door scene speaks only the correct door letter in English (A, B, or C), once on arrival and about every 6 seconds. No other cue words and no LINES.gate. Tapping the spoken door (including its letter, a nearby miss, the caption, or the matching letter-row chip) opens it. After a correct choice the toddler runs to that door with 咕咕咕 footsteps, then a few seconds of ding-ding-dang transition music, then the next scene (after 公園小路 comes 花園小橋). Path retargeting is locked during this transition so a lingering pointer cannot cancel it. Other scenes unchanged. `APP_VERSION` 1.7; cache `mummy-where-are-you-v1.7`.

## v1.6
Three doors at path end. Narrator cue is exactly 「開 A 門啦」(開 + English letter + 門啦). Wrong-door taps are total no-ops. Correct door opens with surprise jingle then LINES.gate. Letters no longer auto-open the exit. `APP_VERSION` 1.6; cache `mummy-where-are-you-v1.6`.
