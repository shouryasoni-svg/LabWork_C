# "Haseena" lyric reel, version 2

A 1080x1920, 30 fps paper-collage lyric reel for the 0:15 to 0:46 part of the song.
Every frame is drawn in WebGL by a headless Chromium page and encoded with ffmpeg.

## Render

Needs Node with Playwright (Chromium) and ffmpeg. The song is not in this repository: pass your own copy.

```bash
node render.js video out.mp4 A song.wav 15
```

- `A` is exactly 31.0 s. `B` is 32.54 s: it lets the last line finish and loops on the beat.
- The last number is where the clip starts inside the audio file, in seconds. The audio is only cut, never filtered.
- `WORK=folder` keeps finished pieces, so a stopped render continues and the two versions share their common part.
- `SC=.34 N=2` gives a quick small preview.

Single moments as one contact sheet:

```bash
node render.js still sheet.png 2.3 16 28.9
```

## Files

| File | What it holds |
|---|---|
| `scenes.js` | the 12 lyric lines, one scene each, with the word times |
| `kit.js` | lettering, the paper puppet, the eyes, small props |
| `gl.js` | the WebGL layer engine: camera, shadows, motion blur, grain |
| `env.json` | loudness of the voice and the drums, used to move things with the music |
| `parts.json` | where each puppet part sits |
| `art/`, `fonts/` | artwork and typefaces |

## Credits

- Song: "Haseena" by SHASHXNK. All rights belong to the owners. No audio is included here.
- Deer: from "Sita asks Rama to fetch the golden deer, from the 'Shangri' Ramayana", The Cleveland Museum of Art, 2025.7, CC0. https://clevelandart.org/art/2025.7
- Glass: "Goblet (Berkemeyer)", The Cleveland Museum of Art, 1991.16, CC0. https://clevelandart.org/art/1991.16
- Portrait, eyes, hand and prince: made with Canva's image generator. They do not show real people.
- Fonts: Anton, Mr Dafoe, Khand and Space Mono, SIL Open Font License 1.1 (texts in `fonts/`).
