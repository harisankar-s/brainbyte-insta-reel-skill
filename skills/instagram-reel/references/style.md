# The look and the motion

Every number here comes from the original reel (`references/example/main.js`). Keep to them; they are what makes a new reel feel like the same channel.

## Frame

- 1080 x 1920, 30 fps, h264 CRF 14, bt709. Length = voice + about 2.5 s for the end card (`DUR` in data.js).
- Background `#fdfdfd`, a 40 px dot grid (`#d9dee8`, 1.7 px dots) drifting up 14 px/s and swaying 14 px, and one soft blue glow
  (`rgba(37,99,235,.075)`) wandering slowly. Never a flat background, never a photo background.
- Layers, back to front: dots + glow → `#blue` world (hidden until the climax) → `#stage` (cards) → 3D canvas → `#front` → `#heads` (headline).

## Colour

| token | value | use |
|---|---|---|
| ink | `#111` | headline, body text |
| blue | `#2563eb` | the one accent: emphasised words, badges, selection boxes, the climax world |
| pale | `#eaf0fe` | chips, highlights |
| spark | `#ec6f3c` | the brand object, "your idea" badges. One orange thing on screen at most |
| red | `#ef3e2e` | mistakes only: struck words, cuts, bad numbers |
| muted | `#6b7280` | labels, secondary lines |
| line | `#e7e9ef` | dividers |

One accent colour per frame. Blue carries meaning ("this is the important word"), so never use it for decoration.

## Type

- Headline: Inter 800, 100 px, line-height 1.08, letter-spacing -0.05em, centred, 2 lines (3 at most), no line over ~22 characters.
  Sits in the top third: centre y 410–500. A huge stat line uses 190 px (`big0`).
- Labels and file names: JetBrains Mono 700, letter-spacing -0.03em, lower-case-with-dashes (`video-edit`, `rough-cut.mp4`).
- Body text in cards: Inter 480–560, 36–37 px, line-height 1.36, colour `#3c424d`.

## The headline is the caption

Every spoken word appears on screen, at the moment it is said, in the headline. There are no separate subtitles.

- Group words into phrases of 2–7 words, broken where the speaker breathes or a thought ends.
- Each word: from 0.08 s before it is spoken, over 0.3 s, opacity 0→1, blur 10→0 px, rise 34→0 px (ease-out quart).
- The phrase leaves 0.1 s before the next phrase's first word: 0.16 s, blur to 14 px, up 46 px, scale 0.96 (ease-in).
- First frame already shows the first three words (no empty opening frame: the scroll-stopper must be readable in the thumbnail).
- Markup: `*word*` blue (1–2 per phrase, the word that carries the meaning), `[word]` blue with a drawn selection box (names, the product),
  `~word~` red with a strike drawn through it (something wrong, a filler, the old way). `{inv:1}` for white text on the blue world.

## Cards

- White, radius 40 (tiles 64), the 4-layer shadow in `.card`. Content: an icon badge + mono label header row, then one picture or one
  piece of UI, then at most one line of text. A card says one thing.
- Icon badges: gradient squares (`.ic` blue, `.ic.k` black, `.ic.o` orange) with lucide icons at 56%.
- Chips: pill, 30 px, 650 weight. `s` solid blue for the key claim ("Free"), `g` grey for facts, `r` red for problems.
- Pictures: glossy 3D-illustration style (toy robots, blue scenes), always moving with a slow push-in, scale 1.02 → 1.09 over the shot.

## Motion

- Entrances are springs (`spr(t, at, freq, damping)`): cards `1.8, .62`; chips, tiles, badges `2.2–2.6, .5–.58`; big hero `1.6–1.7, .5`.
- Card entrance (`card()` in kit.js): from 420 px below, rotateX 34° → 0, scale 0.8 → 1, fade in over 0.15 s. Side entries: from
  960 px across with rotateY 28°.
- Exits are fast and ease-in: 0.35 s, blur to 8–10 px, fade, drift up 60 px, shrink 25%. The exit finishes as the next phrase starts.
- Staggers: grid tiles 85 ms, list rows 90–100 ms, letters 35 ms, typed words 18 ms.
- Everything idles: cards sway (rotateY ±3°, 1.2 rad/s), 3D objects bob and turn, dots drift. A frame where nothing moves looks frozen.
- Emphasis is a pulse, not a new element: scale +7–14% for 0.3 s (`pulse()`), or a shake (`sin(t*40)*9` px, `sin(t*30)*1.7°`) on "crazy",
  "wrong", "broken".
- Continuity over cuts: when the topic carries on, the same object moves, shrinks into a tracker, or grows into the next scene.
  The reel has no hard cuts. Transitions are blur-outs, morphs, a circle wipe, or a shape growing to fill the screen.

## 3D (three.js, gl.js)

- Glossy clearcoat plastic, neutral tone mapping, room environment. Use for: the hook object (coin, logo, badge) and the brand mark
  that floats over the end card. One 3D object on screen at a time.
- `G.ext(path)` extrudes any 24×24 SVG path (simple-icons brand logos, filled icons). `G.coin()` makes a two-sided coin for "A vs B".

## The climax

One moment per reel, about 55–65% of the way through, on the most surprising fact:

1. A circle wipe from the centre turns the world blue (0.5 s, ease in-out) with three white ripple rings.
2. Headlines turn white. The proof appears: a big framed picture, then a bar chart where one bar climbs past the others with its number
   counting up.
3. The way out: the hero bar grows until it covers the screen in white, and the reel is back on the white world.

## End card

"Comment" (112 px) → the keyword in a big blue pill, letters bouncing in one by one → "I'll send you *the thing*" → a DM card
from the creator's handle sliding up with the icons of what they get. The brand 3D mark floats above. Hold until the end;
the last 0.6 s blurs everything out and the hook object can return small (a loop back to the start).
