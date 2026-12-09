---
name: instagram-reel
description: >
  Make a vertical motion-graphics reel (Instagram Reel, YouTube Short, TikTok) from a voiceover, in one fixed editing style with a
  choice of three looks (light: white and blue; dark: a night studio lit in orange and violet; blackline: pure black with glossy 3D
  objects, full-screen word slams and a live HUD, for technical explainers): a kinetic headline that writes each
  spoken word on screen as it is said, one animated card or 3D object per phrase that acts out the words, camera rushes and impacts,
  a circle-wipe climax with a stat or a reveal, a "Comment KEYWORD" end card, and synthesised sound effects on every move. Rendered from
  code (HTML, three.js, Puppeteer, ffmpeg) to a 1080x1920 MP4. Use this whenever someone wants a reel, short, explainer video,
  product launch video, animated captions or motion graphics made from a voice recording or a script, or says "make a reel like
  my last one", "animate this voiceover", "turn this script into a short". Not for cutting camera footage (talking head editing),
  adding music to a video, or thumbnails.
---

# Instagram reel

You plan and animate; the bundled scripts handle timing, rendering and sound. The style is fixed, in one of three looks, light, dark
or blackline: read `references/style.md` before the first reel in a conversation and keep to its numbers (for blackline, read
`references/blackline.md` instead). `references/beats.md` is how to turn a
script into scenes. Two finished reels show the style in use: `references/example/main.js` (light, the original) and
`references/example-dark/main.js` (dark); `references/example-blackline/main.js` is a long blackline explainer. When you need a scene the kit doesn't have (a waveform being cut, a tracker row, a
pipeline, a timeline, a phone, a Claude window, a "Nope." strike-out), copy the pattern from there.

## 1. Get the voiceover

The reel is timed to a recorded voice, so it needs `voice.mp3` (or any audio: convert with ffmpeg). If they only have a script,
ask them to record it (phone is fine, quiet room) or to make it with a text-to-speech tool they use. Aim for 40–55 seconds.
Also ask for: the comment keyword and what they send, their handle, and any screenshots or pictures to show.

Ask which look they want, unless they already said or their earlier reels show it:

- **light**: white dotted page, royal blue accent, white cards. Calm and clean; suits tutorials and explainers.
- **dark**: a night studio, orange and violet light, glass cards, a floor grid, an orange light-ray climax. More cinematic; suits
  launches, AI and tech, big reveals.
- **blackline**: pure black, glossy ceramic 3D objects that change shape through the story, full-screen word slams in the hook, a
  live system HUD, captions at the bottom, a white follow card with a verified tick and a 3D mascot. Suits technical explainers that
  should make sense with the sound off (system design, "A vs B vs C vs D"), and longer reels (1–3 minutes).

If they don't mind, pick the one that fits the topic and say which you picked.

Check `node`, `ffmpeg` and Google Chrome are there. Ask before installing anything.

## 2. Start the project

```bash
bash <this skill's folder>/scripts/new-reel.sh <folder> light    # or dark, or blackline
```

To switch between light and dark later, change `data-theme` on the `<html>` tag in `src/index.html`; everything else follows it.
Blackline has its own engine (`src/bl.js`), so pick it at the start.

Copy the voice to `<folder>/audio/voice.mp3`, then get word timings:

```bash
python3 <this skill's folder>/scripts/transcribe.py <folder>/audio/voice.mp3 <folder>/audio/words.json --script script.txt
```

It needs `faster-whisper`; if it is missing, offer to make a venv in the folder and install it there. Pass `--script` when you have
the text that was read, so names and numbers are spelled right. It keeps fillers ("um", "the..."), which the reel can show.
If they already have timings (Whisper JSON, ElevenLabs alignment), use `--from <file>` instead.

The script prints every word with its index. Those indices are how everything is timed. Check the spellings, fix `words.json` by
hand if needed, then:

```bash
cd <folder> && node mkdata.mjs
```

## 3. Plan the beats with them

Write the beat sheet from `references/beats.md`: each phrase, its word range, which words are in the accent colour, what is on
screen, the scene changes and impacts, and the sound. Show it and agree on it before animating. This is where the reel is made; the code just follows it.

## 4. Build it

Everything for one reel lives in `src/main.js`. It runs as a draft straight away (auto headlines, demo scenes spread over the voice),
so render a sheet first to see the machine works, then replace it beat by beat:

- `ROWS`: the headline rows, hand-written, with `*accent*`, `[boxed]`, `~struck~`, and row options `{hot:1}` (accent words red),
  `{inv:1}` (on the climax world), `{big0:1}` (huge first line). The script warns in the page log when a row's word count doesn't
  match its range.
- One `scene()` per beat or group of beats, each with an update function `sX(t)` called from `window.seek`. Use the kit
  (`src/kit.js`): `card()`, `pop()`, `kenBurns()`, `typeOn()`, `burst()`, `revealWipe()` (same as `blueWipe()`), `ripple()`,
  `bars()`, `cta()`. Use classes and variables (`.card`, `.ic`, `.chip`, `var(--acc)`, `var(--mut)`) rather than fixed colours,
  and `DARK` / `ACC` from kit.js where code needs a colour, so scenes work in both looks.
- `world(t, {bounds, impacts, mood, dur})` runs first in `seek`: it moves the camera (a push in each scene, a rush at each time in
  `BOUNDS`), shakes and flashes on each `IMPACTS` entry, and in the dark look lights the stage with the `MOOD` keyframes. Fill all
  three from the beat sheet (style.md, "Camera and impacts").
- Time everything from words: `W(i)`, `WE(i)`. Each scene's exit should end when the next headline starts.
- Icons: lucide names in `ICONS` in `mkdata.mjs`; brand logos: simple-icons slugs in `BRANDS`. Re-run `node mkdata.mjs` after changes.
- Pictures go in `src/img/` and are used with `im('name')`.

**Blackline** works differently (`references/blackline.md`). Its `src/main.js` imports from `src/bl.js`, not kit.js:
`slams()` (the hook's full-screen word slams, with a `form()` callback that draws the object acting out each word), `headlines()`
(big word-by-word blocks), `D(i,{...})` (pooled glossy 3D cylinders placed by their base on screen), `discStack()`, `split4()`,
`plinth()`, `stream()` / `leader()` / `corners()` (SVG packets and annotations), `ap()` (spring in, blur out), `captions()`,
`camera()`, `followCard()` and `mascot()`, and `start(RUN, every)` to boot. Scenes are `SCN(a,b)` time windows. The draft runs with
any voice; for the HUD, problem slabs, maps, replicas and clusters copy from `references/example-blackline/main.js`.

Keep `seek(t)` pure: every frame is computed from `t` alone, with no state carried between frames. That is what lets the renderer
draw frames out of order in parallel.

## 5. Look at it

```bash
node render.mjs stills 0,1.5,3,4.5,6,8 sheet.png
```

Open the sheet and check each beat at its key moments: the frame just after a word lands, the middle of a transition, the held
state. Look for text wider than the frame, cards overlapping the headline (headline centre is y 410–500, cards start below ~620),
two accents at once, a frame where nothing moves, words appearing late, an empty stage between scenes, and in the dark look,
text that sinks into a dark card. `node render.mjs frame 12.4 f.png` for one frame at full size.
Fix and repeat. Show the person the sheets as you go.

## 6. Sound

Write `src/sfx.json` from `references/sound.md` (whoosh for each entrance and camera rush, pops for staggers, a thud on each
impact) and run `node sfx.mjs`.

## 7. Render

```bash
node render.mjs video silent.mp4
node render.mjs mux silent.mp4 reel.mp4
```

The video render takes a few minutes; run it in the background. `video silent.mp4 3` adds motion blur and takes three times as long:
use it for the final version. Then pull a contact sheet from the finished file to check it, and send them `reel.mp4`.

Also offer a cover image: `node render.mjs frame <t> cover.png` on the frame with the hook.
