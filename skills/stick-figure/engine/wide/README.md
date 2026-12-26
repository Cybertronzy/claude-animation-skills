# Wide-screen films (1920x1080, 5 minutes or longer)
First film: `reels/eel-mystery`. Copy that reel's `web/` for a new film, then replace `s0.js` to `s3.js`.

1. `script.json`: `[[chapter, sentence(s), pause after in seconds], ...]`
2. `voice.py 1.05`: records each line, joins them, writes word times. `phonemes.json` fixes mispronounced names; `timing.json` fixes word times in lines made of numbers.
3. Shots: `S(line, transition, draw)`; chapters: `CH(line, transition, draw)`. Transitions: `cut`, `whip`, `fade`, `wave`.
4. `sheet.sh out.jpg 4 1.5,3,8`: contact sheet of stills.
5. Save the shot list to `audio/shots.json` ([[start, end, transition], ...]), then `render.sh` (all shots) or `render.sh 3,7` (some shots).
6. `audio.py` (uses `sound.py`), then `finish.sh`.
