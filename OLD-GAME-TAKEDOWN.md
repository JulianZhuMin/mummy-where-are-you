# Old game takedown — Look for Mommy / happy-maze

Time recorded: 2026-12-05 09:26:19 HKT (Asia/Hong_Kong)

## happy-maze live URL
- URL: https://julianzhumin.github.io/happy-maze/
- HTTP status: 200
- Content: redirect page only (meta refresh + JS `location.replace` to AstraGarten). Old game HTML gone (no `APP_VERSION`, no 顏色精靈 / COLORS maze script).
- Commit: `0de5c06` on `JulianZhuMin/happy-maze` — “Take Look for Mommy offline; redirect to AstraGarten”
- Git history kept; playable assets removed from the tree on that commit.

## Hub card removal
- Live hub: https://julianzhumin.github.io/AstraGarten/
- Hub commit: `05fe71b` — “Hub: remove Look for Mommy / happy-maze card”
- No `happy-maze` or `Look for Mommy` links remain on the live hub.
- Other cards were not reordered or renamed.

## Remaining hub cards (live order)
1. 兒歌彈彈樂 Tap-Tap Music
2. 嗌到我就出發 Say & Go
3. 快樂認色 Happy Colors
4. 快樂數字 Happy Numbers
5. 快樂字母 Happy Alphabet
6. 黑白花三隻小豬 Three Little Pigs
7. 聖者進行曲 When the Saints Go Marching In
8. 龜兔賽跑 The Tortoise and the Hare

(New card for Mummy Where Are You / 搵媽媽 will be appended after publication.)

## Follow-up (same morning)
- New game live: https://julianzhumin.github.io/mummy-where-are-you/ (HTTP 200, APP_VERSION 1.0, title Mummy Where Are You 搵媽媽, 搵=U+6435, no 搕/搗)
- Hub append commit: `d36a22e` — card 9 is 搵媽媽 Mummy Where Are You → `/mummy-where-are-you/` only. Still no Look for Mommy / happy-maze card.
