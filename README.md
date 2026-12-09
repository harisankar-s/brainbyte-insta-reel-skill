# BrainByte Insta Reel Skill

**Give Claude a voiceover. Get back an animated vertical reel for Instagram, YouTube Shorts or TikTok.** Every spoken word appears
on screen as it is said, each line gets its own animated card or 3D object, and every move has a sound effect. It's all made from code,
so nothing is hand-edited and nothing needs a video editor.

![Frames from a reel made with this skill](examples/preview.png)

[Watch the example reel](examples/brainbyte-youtube-reel.mp4) (50 s, the launch reel for
[BrainByte YouTube](https://github.com/harisankar-s/brainbyte-youtube)).

## What you get

| You give it | You get |
|---|---|
| A voiceover (`.mp3`, `.wav`, a phone recording) | `reel.mp4`, 1080x1920, 30 fps, with your voice and sound effects mixed in |
| The script you read, if you have it | Names and numbers spelled right on screen |
| Screenshots or pictures, if you want them | Shown inside animated cards |
| A comment keyword and your handle | The "Comment KEYWORD" end card, with the DM you'll send |

Before any animation is built, Claude shows you a beat sheet: each line, the highlighted words, and what moves on screen. You agree on it
first, then it gets animated.

## The style

Pick one of three looks for each reel (Claude asks):

| light | dark | blackline |
|---|---|---|
| White dotted page, royal blue accent, soft white cards. Calm and clean. | A night studio: orange and violet light, glass cards, a floor grid, an orange light-ray reveal. More cinematic. | Pure black, glossy 3D objects, full-screen word slams, a live system HUD. For technical explainers. |

Light and dark share the same motion:

- **The headline is the caption.** Words fade in from a blur at the moment they're spoken. Key words pop in the accent colour, names get a box drawn
  round them, and mistakes or "um"s get struck through in red.
- **Each line is acted out.** "Like buying Bitcoin in 2010" flips a 3D coin and rolls the year back. "Cuts the silences" cuts a live
  waveform.
- **No hard cuts.** Cards spring in with a tilt and blur away, the camera rushes into each new scene, and objects move or change
  shape into the next scene. Big lines land with a screen shake and a flash.
- **One big moment.** The screen wipes to blue (or to orange light rays in the dark look) for the most surprising number or the
  reveal.
- **Sound on every move.** Whooshes, pops, ticks, thuds and dings, all made by code, so there's nothing to license.

The full rules (colours, sizes, timings) are in [style.md](skills/instagram-reel/references/style.md).

### Blackline

![Frames from a blackline reel](examples/blackline-preview.png)

Made for explainers people should understand with the sound off (system design, "A vs B vs C vs D"):

- **A hook that stops the scroll.** Each key term slams in across the whole screen, letter by letter, with a 3D object under it that
  acts it out. Then the four shapes shuffle with scrambled labels, snap back in order, and one object slams in and breaks into four.
- **One object tells the story.** A glossy 3D database grows, slices into partitions, clones into replicas, splits into shards that
  fly to their regions, and lines up into a cluster, instead of cutting between pictures.
- **A live HUD**: status light, story clock, a step tracker and one live metric, so the viewer always knows where the story is.
- **Captions at the bottom** that light up word by word, with the key terms in orange.
- **A white follow card**: your photo, a blue verified tick, a Follow button that a cursor taps, and a 3D mascot that drops onto the
  corner.

The rules are in [blackline.md](skills/instagram-reel/references/blackline.md).

## Install

In [Claude Code](https://code.claude.com/docs), run these one at a time:

```
/plugin marketplace add harisankar-s/brainbyte-insta-reel-skill
```

```
/plugin install brainbyte-insta-reel-skill@brainbyte-insta-reel-skill
```

Then start a new session and ask in plain words.

<details>
<summary><b>Installing by hand</b></summary>

Copy `skills/instagram-reel` into `~/.claude/skills/`. Claude finds it in your next session.

</details>

## Try saying

- "Make a reel from voice.mp3. Here's the script I read."
- "Animate this voiceover. Comment keyword is GUIDE, my handle is @me."
- "Turn this script into a Short like my last reel."
- "Make a blackline explainer from voice.mp3 about caching vs CDNs."

## Autopilot

The skill stops in three places: to ask for your keyword and handle, to ask before installing anything, and to show you the beat sheet.
Answer all three in your first message and it goes straight through to `reel.mp4`. In Claude Code, switch the permission mode to
**Auto** as well, so Claude doesn't ask before each command.

1. Make a folder with `voice.mp3` in it, plus `script.txt` and any pictures if you have them.
2. Open Claude Code in that folder and send one message:

```
/instagram-reel Make a reel from voice.mp3 on autopilot.
Script: script.txt. Pictures: the images in this folder.
Comment keyword: GUIDE. Handle: @yourhandle. I send them: the free guide.
You can install faster-whisper if needed.
Don't stop to show me the beat sheet. Pick the beats yourself, check the stills,
and render the final reel.mp4 and cover.png.
```

Come back in 10 to 15 minutes. To change something afterwards, just ask, for example "make line 3 bigger".

The beat sheet is where you shape the reel, so for your first few reels let it show you the plan. Use autopilot once you trust the style.

## What you need

- [Claude Code](https://code.claude.com/docs)
- Node.js 18 or newer, `ffmpeg`, and Google Chrome (or Chromium) to draw the frames
- Python 3 with `faster-whisper` to get word timings from your voice. Claude asks before installing it, and puts it in a
  separate environment inside the reel's folder. If you already have word timings from Whisper or ElevenLabs, you don't need it.

A 50-second reel takes a few minutes to render on a recent Mac.

## Questions

**Can I change the colours or font?** Yes. Tell Claude, or edit the tokens at the top of `template/src/index.html`. The motion is
the same whatever the colours.

**Does it work without a voiceover?** It needs a recording, because everything is timed to the voice. Record yourself on your phone,
or use a text-to-speech tool you already have.

**Is anything uploaded?** No. Transcribing and rendering both run on your computer. Claude reads what you give it, as it does in any chat.

**Does it post for me?** No. You get an MP4 and a cover image, and you post them yourself.

## Help it get better

If it saved you an afternoon of editing, **a star helps other people find it.** Something broke, or a frame looks wrong?
[Open an issue](https://github.com/harisankar-s/brainbyte-insta-reel-skill/issues) and attach the contact sheet.

Made by [Harisankar Sivankutty](https://harisankarsivankutty.in). [MIT licence](LICENSE). Not made or endorsed by Anthropic,
Instagram, YouTube or TikTok.
