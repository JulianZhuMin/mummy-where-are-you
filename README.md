# Mummy Where Are You 搵媽媽

A gentle Cantonese alphabet pathway game for toddlers around age 3. The Chinese name is 搵媽媽 (U+6435). The English title is **Mummy Where Are You**. It is a sibling of Look for Mommy in [星星學樂園 AstraGarten](https://julianzhumin.github.io/AstraGarten/), but a separate game and repository.

Play it: https://julianzhumin.github.io/mummy-where-are-you/

## What it is

Across three sessions (A–I, J–R, S–Z), the child guides a toddler avatar along wide scenic paths, collects glowing English letters, opens exit gates, and reunites with Mum. No timers, hazards, scores, or game-over screens.

## Technical notes

- One main page (`index.html`) with inline CSS and Canvas 2D. No CDN fonts or image assets.
- `window.speechSynthesis` for zh-HK (fallback zh-TW) and English letter names; Web Audio oscillator chimes as fallback.
- Service worker uses network-first HTML and a versioned cache (`mummy-where-are-you-v1.1`).
- `APP_VERSION` is `1.1` (spoken as v1.1). Version 2 audio: locked zh-HK female narrator + English letter/door narration.

## Local paths

- Working copy: `/workspace/mummy-where-are-you`
- Do **not** overwrite Look for Mommy at `/workspace/happy-maze` or https://julianzhumin.github.io/happy-maze/
