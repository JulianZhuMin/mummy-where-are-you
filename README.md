# 搵媽媽 / Mummy Where Are You

Toddler Cantonese letter-door game for AstraGarten (星星學樂園).

Live: https://julianzhumin.github.io/mummy-where-are-you/

## v3.2

Owner feedback on v3.1, three fixes:
- **Intro only on the front page.** The bilingual intro sits under 開始 / Play on the front page only. After Play there is no intro screen and the front page is removed from view and from VoiceOver (`hidden` + `aria-hidden` + `inert`); only the scene caption (scene name + narrator cue, e.g. 「室內花園：A A」) is shown.
- **Background music that plays on iPhone.** v3.1 played `audio/bgm-soft-park.mp3` through Web Audio (decoded buffer source, gain 0.15). iPhone Safari treats Web Audio as an "ambient" audio session, which the Ring/Silent switch mutes, while `<audio>` keeps playing; the old code also waited for fetch + decode before starting. v3.2 plays the same file through an `<audio>` element, started synchronously inside the Play tap, looping, volume 0.4. It also sets `navigator.audioSession.type = 'playback'` (Safari 16.4+) so the Web Audio narrator cues and jingle are not muted by the silent switch, and drops the speechSynthesis warm-up. If iOS pauses the element, the next touch restarts it. BGM stops before Mum’s line and stays off on the front page.
- **Scene 2 is a pond / pool (水池), not an ancestral hall (祠堂).** Labels, VoiceOver announcements, caption and artwork changed to a pond with water, lily pads, fish and a duck. DEF doors and 「F 門」 cues unchanged.

`APP_VERSION` 3.2; cache `mummy-where-are-you-v3.2`.

## v3.1

Restored the soft looping park BGM from v2.x (`audio/bgm-soft-park.mp3`, identical file). It starts when 開始 / Play is pressed and loops through all three play scenes (garden, ancestral hall, Halloween), including scene 1 before any door is pushed. The festive jingle still plays only when a correct door opens; wrong doors stay total no-ops. Park BGM stops before the roadside reunion so Mum’s 「BB 你好叻呀，終於搵到你啦」 has no background music, and it stays off on the front page. `APP_VERSION` 3.1; cache `mummy-where-are-you-v3.1`.

## v3.0

Remake: front page (same before play and after ending) with Chinese title 《搵媽媽》, English title Mummy Where Are You, bilingual intro, Play/開始 first for VoiceOver. Three scenes only — indoor garden ABC (cue like 「A A」), ancestral hall DEF (cue like 「F 門」), Halloween playroom GHI (cue like 「H 門」). Each scene randomly picks one correct door; wrong doors are total no-ops (no sound/animation). Narrator cues and Mum’s line are **pre-recorded** zh-HK MP3 (edge-tts HiuGaai/HiuMaan fallback; no authentic 長耳朵 GitHub clips found). Correct door opens with a few seconds of Web Audio festive jingle only; no looping park BGM. After GHI, roadside reunion: Mum says 「BB 你好叻呀，終於搵到你啦」 with no background music, then return to the same front page. `APP_VERSION` 3.0; cache `mummy-where-are-you-v3.0`.

Chinese 「搵」 is always U+6435 (never U+6415 / U+6417). Praise uses 「叻」 U+53FB.
