# Sound

The voice carries the reel. Effects sit well under it (gains 0.04–0.36, the voice is at 1) and are synthesised by `sfx.mjs`, so they never
need licensing. There is no music bed in the original: the effects are the rhythm.

Write cues in `src/sfx.json`, anchored to words like the visuals are: `["w:12-0.1", "whoosh", 0.2, {"d": 0.45}]`.
Then `node sfx.mjs`.

## Which sound for which motion

| motion on screen | sound | typical |
|---|---|---|
| a card or scene enters | `whoosh` | 0.16–0.22, d .4–.55, starting ~0.25 s before the card lands |
| a big transition (wipe, scene change) | `whoosh` wider | 0.26–0.36, d .55–.6, lo 150, hi 5000 |
| chips, tiles, badges popping in | `pops` run | 0.12–0.2, gap = the visual stagger, f 420, step 50, spread .4 |
| typing, counting, staggered small things | `ticks` run | 0.035–0.12, gap .035–.09 |
| something heavy lands, a reveal | `thud` | 0.34–0.6, f 52–70 |
| a positive moment (unlock, result, tick) | `ding` | 0.06–0.1, f 1046–1760 |
| cut, delete, scissors | `snip` | 0.2–0.34, then a reverse whoosh (lo 2500 → hi 250) |
| build-up just before the climax | `rise` | 0.2, d .75, ending on a `thud` + `ding` |
| a row of four steps getting ticks | `ding` + `pop` per step | ding f rising by a whole tone each (784, 880, 988…) |
| a camera rush (each time in `bounds`) | `whoosh` low | 0.12–0.18, d .5–.6, lo 150, hi 1500, starting ~0.3 s before the bound |
| an impact (each time in `impacts`) | `thud` + `snip` (wrong, "Nope.") or `thud` + `ding` (payoff, FREE) | thud 0.3–0.5 scaled by the impact's strength |

## Rules

- Every visual entrance gets a sound; nothing sounds without something moving.
- Keep the loudest effects (thud, the climax whoosh) on the beats that matter: 2–3 per reel. Smaller impacts get quieter thuds.
- Pan staggered runs across the stereo field (`spread`) so a row of tiles sounds like it moves left to right.
- The last effect is one soft whoosh as the end card blurs out.

The original's full cue list is in `references/example/sfx-cues.py` (times in seconds, same sound names). The dark reel's is
`references/example-dark/sfx.json` (anchored to words, the format `sfx.mjs` reads). Both looks use the same sounds.
