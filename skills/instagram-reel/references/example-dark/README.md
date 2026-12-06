# The dark reel

The source of a 47 s reel in the dark look ("I don't know how to edit videos": how one sentence to Claude became this reel). It was
built before the dark look moved into the template, so it has its own copy of `world()` at the bottom of `main.js`. The template's
`world()` in kit.js does the same thing. The creator's name and photo are replaced with placeholders.

- `main.js`: all scenes. Read the scene you need, not the whole file.
  A hook: this reel on a phone, a word struck out, a "?" drops · B head fake: a template and a paid course, "Nope." strikes both out
  · C one sentence typed to Claude, then script, scenes and voice tick off · D AI gets the hook wrong (red light), hand-editing on a
  timeline gets "Nope", "make the hook bigger" fixes it (green light) · E a calendar flips seven days and shatters into three tiles,
  the third is locked · F the lock opens into the orange world with light rays, the skill card, a beam into the phone · G a view
  counter with spinning digit strips turns into "you've watched this for 35 seconds" · H "people sell this as courses", a FREE stamp,
  the kit · L comment keyword + DM card + follow card, then the opening replays (the loop)
- `mac.js`: small Mac and phone UI pieces (Claude Code window, typing, spinner, folder and file icons, an iPhone frame).
- `sfx.json`: its sound cue list, for timing reference (78 cues: whooshes on every rush, thuds and dings on impacts, pops on staggers, ticks, a rise into the reveal).

The things to copy from it: `ROWS` with `{hot:1}` and `{big0:1}`, the `MOOD` keyframes and `IMP` impacts list, `xBars()` (two red bars
that strike a card out), the slot-digit counter in G, `loopT()` for the loop, and the phone and Claude window pieces in `mac.js`.

Word indices in it (`W(23)`) refer to that reel's voice, not yours.
