# The look and the motion

There are two looks that share one grammar (type, headline, motion, camera), plus blackline, which has its own. Pick one per reel and keep to its numbers; they are what
makes a new reel feel like the same channel.

| look | what it is | pick it for |
|---|---|---|
| **light** | white dotted page, royal blue accent, soft white cards. The original look (`references/example/`) | calm explainers, tutorials, a brand that is white and blue |
| **dark** | night studio: ink stage lit by orange and violet light, glass cards, a floor grid, an orange light-ray climax (`references/example-dark/`) | launches, AI and tech, big reveals; it stands out in a bright feed |
| **blackline** | pure black, glossy ceramic 3D objects that change shape through the story, full-screen word slams, a live HUD, captions at the bottom, a white follow card (`references/example-blackline/`) | technical explainers where the picture must teach more than the voice: system design, "A vs B vs C" |

Blackline has its own engine and rules: read `references/blackline.md` instead of the rest of this file for it.

`new-reel.sh <folder> light|dark` sets it. To switch later, change `data-theme` on the `<html>` tag in `src/index.html`; the kit
(`DARK`, `ACC` in kit.js) and the CSS follow it. Write scenes with the classes and variables (`.card`, `.ic`, `.chip`, `var(--acc)`,
`var(--mut)`, `var(--line)`, `var(--pic)`, `var(--hero)`) rather than fixed colours, and a scene works in both looks.

## Frame (both looks)

- 1080 x 1920, 30 fps, h264 CRF 14, bt709. Length = voice + about 2.5 s for the end card (`DUR` in data.js).
- Layers, back to front: `#bg` → `#blue` (the climax world, hidden until the climax) → `#cam` (`#stage` cards, the 3D canvas, `#front`)
  → `#heads` (headline) → `#flash`. The camera moves `#cam`; the headline only shares its shake.
- Never a flat background, never a photo background, never a frame where nothing moves.
- One accent colour per frame. The accent carries meaning ("this is the important word"), so never use it for decoration.

## Light look

- Background `#fdfdfd`, a 40 px dot grid (`#d9dee8`, 1.7 px dots) drifting up 14 px/s and swaying 14 px, and one soft blue glow
  (`rgba(37,99,235,.075)`) wandering slowly.

| token | value | use |
|---|---|---|
| ink | `#111` | headline, body text (`#3c424d` in cards) |
| blue (`--acc`) | `#2563eb` | the accent: emphasised words, badges, selection boxes, the climax world |
| pale | `#eaf0fe` | chips, highlights |
| spark | `#ec6f3c` | the brand object, "your idea" badges. One orange thing on screen at most |
| red | `#ef3e2e` | mistakes only: struck words, cuts, bad numbers |
| muted | `#6b7280` | labels, secondary lines |
| line | `#e7e9ef` | dividers |

- Cards: white, the 4-layer soft shadow in `.card`. Icon badges blue / black / orange gradients.
- Pictures: glossy 3D-illustration style (toy robots, blue scenes).
- Climax world: royal blue radial gradient with white dots. Headlines over it white (`{inv:1}`).
- Impact flashes are faint (22% at most): a light reel should feel crisp, not strobe.

## Dark look

The stage is dark and light is the accent. Every frame has one warm light behind the main object and one cooler light high in a corner.

| token | value | use |
|---|---|---|
| bg | `#07070b` | the stage, never pure black |
| ink | `#f5f4f8` (headline `#fff` with a soft dark shadow) | text |
| orange (`--acc`) | `#ff7a45` | the key object, keyword pill, buttons, progress bars, the climax world |
| gradient (`--grad`) | `#ffcf7a → #ff8a4c → #ff4f7b` | emphasised headline words (with a glow and a slow shimmer), `.acc` text |
| violet | `#8b6cff`, badge `#a58dff → #5a36e6` | icon badges, "the process", the cool light |
| hot red | `#ff3b4f` | "wrong", "Nope.", strike bars; always with a red glow |
| green | `#3ddc97` | "fixed", ticks, done |
| gold | `#ffc24b` | the payoff number, FREE, confetti |
| muted / line | `#9a98a8` / `rgba(255,255,255,.09)` | labels / dividers |

- Background (drawn by `world()`): two big soft lights (screen blend): the main one behind the hero at about y 1160, a cooler one top
  right; a perspective floor grid (140 px squares, rotateX 76°) from y 1330 fading into fog, with a horizon glow in the main light's
  colour; 44 dust motes drifting up with depth (near = bigger, brighter, sharper); a vignette.
- **Mood light**: the two lights change colour with the story, blending over 0.45 s. Hook warm (orange `#ff6a3d` + violet `#6d4cff`),
  problem / "wrong" red (`#ff2d4a`), the process violet + cyan (`#7c5cff`, `#1fb8e0`), fixed green (`#1fcf86`), the secret warm
  orange + gold, proof cyan, the payoff gold (`#ffb347`), the end card back to the hook colours (so the loop matches).
- Cards: dark glass, `linear-gradient(180deg, rgba(40,39,50,.94), rgba(17,17,24,.96))`, a 1.5 px light top edge and rim, a deep
  shadow and a coloured glow underneath: set `--cg` on the card (violet for process cards, orange for the hero, red for problems,
  grey for "their" paid thing). `.card.light` is one white hero card, used on the orange climax world.
- UI inside cards and phones is dark too: dark screens with a warm glow behind the subject, white text, gradient accent words.
  Buttons that matter are white with dark text, or the orange gradient.
- Pictures: glossy 3D illustrations lit from behind, on dark or warm backgrounds; never a white picture on the dark stage.
- Climax world: orange radial (`#ffb070 → #ff7a45 → #e2522a → #9e2f12`) with conic light rays turning 9°/s. Headlines over it white
  with near-black accent words (`{inv:1}`). Open it with a circle wipe from the object that "opens" (an unlocked tile) and a warm flash.
- Phones: metal rim with a light edge, and a coloured glow under them that follows the story (red when it's wrong, green when fixed).

## Type (both looks)

- Headline: Inter 800, 100 px, line-height 1.08, letter-spacing -0.05em, centred, 2 lines (3 at most), no line over ~22 characters.
  Sits in the top third: centre y 410–500. A huge single line ("Nope.", a stat) uses 190 px (`big0`).
- Labels and file names: JetBrains Mono 700, letter-spacing -0.03em, lower-case-with-dashes (`video-edit`, `rough-cut.mp4`).
- Body text in cards: Inter 480–560, 36–37 px, line-height 1.36.

## The headline is the caption (both looks)

Every spoken word appears on screen, at the moment it is said, in the headline. There are no separate subtitles.

- Group words into phrases of 2–7 words, broken where the speaker breathes or a thought ends.
- Each word: from 0.08 s before it is spoken, over 0.3 s, opacity 0→1, blur 10→0 px, rise 34→0 px (ease-out quart).
  Accent words also land with a spring pop (scale 1.24 → 1); in the dark look they glow and their gradient shimmers.
- The phrase leaves 0.1 s before the next phrase's first word: 0.16 s, blur to 14 px, up 46 px, scale 0.96 (ease-in).
- First frame already shows the first three words (no empty opening frame: the scroll-stopper must be readable in the thumbnail).
- Markup: `*word*` accent (1–2 per phrase, the word that carries the meaning), `[word]` accent with a drawn selection box (names, the
  product), `~word~` red with a strike drawn through it (something wrong, a filler, the old way). Row options: `{inv:1}` white text on
  the climax world, `{hot:1}` accent words in red ("Nope.", "wrong"), `{big0:1}` huge first line.

## Cards (both looks)

- Radius 40 (tiles 56–64). Content: an icon badge + mono label header row, then one picture or one piece of UI, then at most one line
  of text. A card says one thing.
- A light sheen sweeps across every card as it lands (`card()` does it).
- Icon badges: gradient squares (`.ic` accent, `.ic.k` black, `.ic.o` orange) with lucide icons at 56%.
- Chips: pill, 30 px, 650 weight. `s` solid accent for the key claim ("Free"), `g` grey for facts, `r` red for problems.
- Pictures always move: a slow push-in, scale 1.02 → 1.09 over the shot (`kenBurns()`).

## Motion (both looks)

- Entrances are springs (`spr(t, at, freq, damping)`): cards `1.8, .62`; chips, tiles, badges `2.2–2.6, .5–.58`; big hero `1.6–1.7, .5`.
- Card entrance (`card()` in kit.js): from 420 px below, rotateX 34° → 0, scale 0.8 → 1, fade in over 0.15 s. Side entries: from
  960 px across with rotateY 28°.
- Exits are fast and ease-in: 0.35 s, blur to 8–10 px, fade, drift up 60 px, shrink 25%. The exit finishes as the next phrase starts.
- No empty stage: the next scene's first object starts entering before the last one has gone.
- Staggers: grid tiles 85 ms, list rows 90–100 ms, letters 35 ms, typed words 18 ms.
- Everything idles: cards sway (rotateY ±3°, 1.2 rad/s), 3D objects bob and turn, the background drifts.
- Emphasis is a pulse, not a new element: scale +7–14% for 0.3 s (`pulse()`), or a shake (`sin(t*40)*9` px, `sin(t*30)*1.7°`) on "crazy",
  "wrong", "broken".
- Continuity over cuts: when the topic carries on, the same object moves, shrinks into a tracker, or grows into the next scene.
  The reel has no hard cuts. Transitions are camera rushes, blur-outs, morphs, a circle wipe, or a shape growing to fill the screen.

## Camera and impacts (both looks)

`world(t, {bounds, impacts, mood, dur})` in kit.js runs the camera and the background. Call it first thing in `seek(t)`.

- **Push**: inside each scene the camera creeps in 3.5%.
- **Rush** at every scene change listed in `bounds`: the old scene zooms in 20% as it blurs away, the new one arrives from 86% over
  0.5 s, with a small roll (±1.6°) that alternates direction. In the dark look the floor speeds forward. Put each bound where one
  scene's exit meets the next one's entrance; 4–9 in a 45 s reel.
- **Impacts** `[time, strength 0–1, colour]` on the beats that hit: a screen shake (up to 30 px, 1.3°, gone in 0.13 s) and a flash
  in that colour (dark up to 50% in screen blend, light up to 22%, gone in 0.1 s); in the dark look the mood light also brightens.
  Red for "Nope." / "wrong", gold for the payoff number and FREE, warm white for the climax wipe, the accent for the comment keyword.
  5–10 per reel, never two within 0.5 s. Each impact gets a thud in the sound.
- **Mood** `[time, main colour, cool colour]` keyframes for the two dark-look lights (see Dark look). The light look ignores it.

## 3D (three.js, gl.js)

- Glossy clearcoat plastic, neutral tone mapping, room environment. Use for: the hook object (coin, logo, badge) and the brand mark
  that floats over the end card. One 3D object on screen at a time. In the dark look put it in front of the warm light.
- `G.ext(path)` extrudes any 24×24 SVG path (simple-icons brand logos, filled icons). `G.coin()` makes a two-sided coin for "A vs B".

## The climax

One moment per reel, about 55–65% of the way through, on the most surprising fact or the reveal of "the secret":

1. A circle wipe turns the world blue (light) or orange with light rays (dark) in 0.5 s, ease in-out, with ripple rings and an impact.
   `revealWipe()` (also called `blueWipe()`) does it; start the wipe from the object that opens it.
2. Headlines turn white. The proof or the reveal appears: a big framed picture, the product card, or a bar chart where one bar climbs
   past the others with its number counting up.
3. The way out: the hero bar grows until it covers the screen and the reel is back in its own world (white in light, ink in dark), or
   a camera rush into the next scene.

## Patterns worth reusing

- **Slot counter** for a number that climbs (views, money): each digit is a 0–9 strip that rolls to its value, so no paused frame shows
  a half-way number as if it were real. See `references/example-dark/main.js`.
- **Beam** (`.beam`): a glowing line that drops from one object to another ("the skill flows into the phone").
- **Loop** (recommended): replay the opening in the last 0.5 s so the last frame leads into the first. Compute the opening scene and its
  headline from `loopT(t) = t > DUR - .5 ? t - DUR : t`.

## End card

"Comment" (112 px) → the keyword in a big accent pill, letters bouncing in one by one → "I'll send you *the thing*" → a DM card
from the creator's handle sliding up with the icons of what they get. The brand 3D mark floats above, or a follow card sits under it.
Hold until the end; the last 0.6 s blurs everything out, or the loop replays the opening.
