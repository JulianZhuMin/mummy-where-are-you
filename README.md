# Mummy Where Are You 搵媽媽

Chinese title: 搵媽媽 (U+6435). English: **Mummy Where Are You**.

Play: https://julianzhumin.github.io/mummy-where-are-you/

## v1.2 behaviour
- Multi-door choice: walk up to several letter doors; narrator speaks **only** the English letter of the door to push.
- No welcome / praise / idle / gate-open / Mum TTS narration. Short Web Audio chimes on correct push only.
- `APP_VERSION` 1.2; service-worker cache `mummy-where-are-you-v1.2`.

Audio silence fix vs v1.1: unlock no longer does speak()+immediate cancel() (that stuck iOS speechSynthesis); AudioContext resumes on gestures; only one speech path (`speakDoorLetter`).
