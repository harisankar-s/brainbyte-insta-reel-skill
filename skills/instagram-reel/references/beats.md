# Planning the beats

A beat is one headline phrase plus the one visual under it. The visual **acts out** what the words say, literally. If the voice says
"cuts the silences", the viewer watches a waveform get cut. If it says "48 times the usual views", a bar grows to 48 while the others sit at 3.

## Beat sheet

Before writing code, make a table and show it to the person:

| # | words (index) | headline (with *emphasis*) | on screen | moves on | sound |
|---|---|---|---|---|---|
| 1 | 0–4 | Starting a\|*YouTube* channel\|today | red 3D coin, year card "2026" | – | whoosh |
| 2 | 5–10 | is like buying\|*Bitcoin* in *2010.* | coin flips to orange, year rolls back to 2010 | "Bitcoin" | ding, ticks |

Rules:

- A new visual idea every 2–4 seconds. Never hold one picture through more than two phrases unless something changes inside it.
- One idea per beat. If the line lists three things, the three things appear one by one on their words.
- Anchor every start to a word: `W(i)` (word start) or `WE(i)` (word end), with small offsets: `W(i)-.08` for things the word
  names, `W(i)+.25` for consequences of it. Never hard-code seconds that drift away from the voice.
- Visual hierarchy: the headline says it, the visual proves or shows it. Don't repeat the headline's words in the card.
- Real numbers only. If a number appears on screen, it must come from the script or the person; label example numbers "Example numbers".

## The arc (about 45–50 s)

| part | share | what happens | in the original |
|---|---|---|---|
| Hook | 0–8% | a bold comparison or claim, with one 3D object doing something | coin flips YouTube → Bitcoin, year rolls 2026 → 2010 |
| Setup | 8–20% | what you made / what this is: a product card, then the set of parts | GitHub repo card, six tiles pop in with "Free" chips |
| Tease | ~20% | "the last one is crazy": focus pulls to one item, the rest blur, the item shakes and gets a lock | viral-finder tile grows, others fade, lock badge |
| Walkthrough | 20–45% | each part shown working, one beat each. The parts shrink to a tracker row at the top that lights up the current one | script card types on; waveform gets cut; outputs fly in |
| Payoff / climax | 45–65% | the surprising result in the blue world, with a number | blue wipe, rocket picture, bar climbs to 48.5x |
| How it helps you | 65–90% | turn the result into the viewer's gain: what's in common → your idea → the rest happens | highlighted titles, "your next video" card, pipeline with ticks, Shorts popping out of a timeline |
| CTA | last 10% | Comment KEYWORD → DM card | YOUTUBE pill, DM with the six icons |

## Visual metaphors that worked

- **Comparison / "A is like B"**: a two-sided 3D coin that flips on the B word; a number that rolls like an odometer.
- **"I built X"**: a clean repo/product card with name in mono, one sentence, and chips (Free, Open source, MIT).
- **"Six of them"**: tiles popping in a 3×2 grid with an 85 ms stagger, each with an icon badge and mono name.
- **"All free"**: a solid blue "Free" chip springs onto the corner of each tile.
- **"The last one is…"**: focus pull. Others blur 7 px and fade to 28%, the chosen one moves centre, grows 1.5×, a blue halo glows behind it.
- **A list being walked through**: the set shrinks into a row of small icons at the top (a tracker) and the current one gets a blue ring.
- **"Writes your script"**: a card where the text types on word by word, each word flashing blue as it lands.
- **"Cuts the silences / ums"**: live waveform scrolling past a playhead; the silence gets a red highlight and closes up; the "um" bars
  turn red, a scissors badge snips, and the bars fall away with gravity. The duration counter ticks down (3:22 → 3:18).
- **Struck-out filler**: in the headline, `~um...~` wobbles, gets struck, then drops off the screen rotating.
- **"You get X, Y and Z"**: a video player card, then file chips (`rough-cut.mp4`, `captions.srt`) popping out from it, then an editor
  timeline whose clips slide in from the right.
- **A surprising number**: the blue world + bar chart (see style.md, "The climax"). Under it, the raw numbers and the source and date.
- **"What they have in common"**: rows of real titles with the shared phrase highlighted by a marker that wipes across, left to right.
- **"Ideas only you could make"**: the rows collapse into one orange-badged "Your next video" card, then chips "Your own test", "Your own voice".
- **"The others take over"**: a pipeline of step cards joined by a line that fills with an orange-to-blue gradient; each step gets a green tick on its word.
- **"Shorts hiding inside"**: chapter blocks on a timeline; three of them lift out and grow into vertical Short cards.
- **"Reads your numbers, tells you what to fix"**: a table of videos with small bar meters, a scan line sweeps down, one row is picked
  and the others blur away, then a solid blue "Fix this next" card rises with the single recommendation.

## Pictures

Each picture-holding card needs an image in `src/img/`. Ask the person for theirs (screenshots, thumbnails, product shots). If they want
generated ones, the original used one consistent style: glossy 3D render, cute toy robots, saturated blue backgrounds with orange/red
accents, soft studio light, no text. Same style across the whole reel. Never put a picture of a real person in without their say.
