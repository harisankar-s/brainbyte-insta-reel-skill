# The blackline look

A third look with its own engine (`src/bl.js` instead of `kit.js` and `gl.js`). Pick it for explainers where the picture has to teach
more than the voice: system design, how things work, "A vs B vs C vs D". The viewer should understand the idea with the sound off.
`new-reel.sh <folder> blackline` sets it up; `references/example-blackline/main.js` is a finished 154 s reel in it (sharding,
replication, partitioning and clustering, told with one train-booking database).

## What makes it

- **Pure black stage.** `#000`, one soft white key light behind the middle, faint drafting dots that fade out at the edges, a vignette.
  No grain, no texture: grain lifts the blacks and turns to mush after Instagram's compression.
- **Glossy ceramic 3D objects** (three.js, mapped so 1 unit = 1 px at z 0; place objects by their base on screen). Clearcoat white
  bodies (`#e2e5eb`), chrome rings, an LED ring that carries the state (lime healthy, red failing, orange the hero), a dark plinth with
  three LEDs, a coloured glow underneath. Tilted `RX = .36` so the tops show. Neutral tone mapping, pixel ratio 1.5, a strong key light
  and a warm and a cool rim light: crisp, not washed out.
- **Object continuity.** One hero object carries the whole story and changes shape instead of cutting: it grows, slices into discs, clones
  into copies, breaks into four wedges that fly to their places, lines up in a grid, then collapses back into one for the recap.
- **Annotations, not cards.** Leader lines (a dot on the object, an elbow, a mono tag), packet streams along curves for traffic,
  viewfinder corners, a dashed orange frame round a group, red stamps for warnings. Text on screen is short and technical (real SQL,
  real numbers from the script).
- **A live HUD** at the top for stories about a system: status LED and word (HEALTHY / OVERLOADED / FAILOVER ✓), a progress bar, a
  story clock, a step tracker that lights the current chapter, one live metric on the right, problem badges on the left.
  A big red problem slab lands in the middle at each chapter, the stage blurs behind it, then it flies into the badge.
- **Captions at the bottom** (y ≈ 1525), not a headline: 52 px Inter 750, phrases of up to 6 words, karaoke: unspoken words wait at
  22% opacity and light up as they are said; key terms in orange.
- **Palette**: black, ceramic white, one orange accent `#ff7a2f`, lime `#a3e635` for healthy, red `#ff4757` for failing, amber
  `#ffb020` for warnings. Four group colours when something splits in four: `#5b8cff #ffb020 #c084fc #ff5fa2`. No teal.

## The hook (first ~10 s)

It has to stop the scroll with the sound off, so it is big, fast and changes every second.

1. **Word slams** (`slams()`): each key term fills the width (fitted to 940 px, up to 205 px tall, Inter 900), rolls up letter by
   letter (18 ms stagger), with an orange underline that draws in, a mono `01 / 04` counter above and a huge outlined number behind.
   The first word is already on screen in frame 0. Under each word an object acts it out (`form()`): it splits apart, copies, slices,
   machines fly in and snap into a frame. Each slam gets a thud, a short whoosh and a tick run.
2. **Kinetic headline blocks** (`headlines()`): the next lines land word by word at 96 px in the top third (blur 10 → 0, rise 50 px,
   scale 1.25 → 1), with the one word that carries the meaning in orange or red. Captions stay off while these run.
3. **Show the confusion, then the order.** The four shapes sit in a grid, swap places twice with red scrambled labels and "?" tags,
   then snap back in order on "but each one…". Problem tags appear under each.
4. **One object slams in** with an orange burst and a big impact, breaks into four on "four", snaps back, and four step tags fly up
   into the HUD tracker. The story starts.

## Camera

`camera(t, {cuts, impacts, dim, tint})`: a slow 1.5% push after every cut and a 3% settle into it (keep it small, scaling the whole
stage softens text), a shake and an overlay flash on each impact, `dim` blurs and darkens the stage behind a slab, `tint` washes the
key light red when the system is failing. Impacts: every slam (.35), the object slam (1.2), the break (.8), each problem, each crash.

## End card

`followCard()`: SAVE / SHARE / FOLLOW glass icons pop on their words, slide up and blur away; a **white card** rises with a slight
tilt: centred black-and-white photo in an orange ring, a logo badge on its corner, the name with a blue verified tick that spins in,
the grey handle, a full-width blue **Follow** button. A cursor taps it and it turns into a grey **Following ✓**. A 3D mascot (a glossy
block with googly eyes and an antenna bulb, `mascot({label})`) drops onto the card's top-right corner, squashes as it lands, looks
at the button, then at the viewer, and blinks. Photo and logo go in `src/img/`; without a photo the card shows initials.

## Sound

The same `sfx.mjs` cues as the other looks (`references/sound.md`). Blackline is busier than the others, so expect 120–150 cues in
a 2–3 minute reel: a thud on every slam and impact, whooshes on moves, pops on staggers, ticks on scrambles and clocks, a rise before
a big slam, a snip when something splits. `references/example-blackline/sfx-cues.py` writes them anchored to spoken phrases.

## Checklist

- Frame 0 is readable (the first slam is already there).
- Nothing in the hook is smaller than ~40 px; the objects fill the lower two thirds.
- An object never overlaps the slam word above it (stacks: check their top with `dbTop()`).
- Captions are hidden while a headline block or the end card is on screen.
- The blacks are black: no grain, no grey haze from glows stacked on glows.
