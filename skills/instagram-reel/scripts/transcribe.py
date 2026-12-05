#!/usr/bin/env python3
"""Word-level timings for the voiceover -> audio/words.json  ([[word, start, end], ...]).

  python3 transcribe.py audio/voice.mp3 audio/words.json [--model small.en] [--script script.txt]

Uses faster-whisper (pip install faster-whisper). Fillers ("um", "the...") are kept on purpose: the reel can show them.
--script: the text that was read. Whisper's words are then replaced by the script's spelling where the counts line up,
so brand names and numbers come out right ("BrainByte", "2010."). Times always come from the audio.

Also converts timings you already have:
  python3 transcribe.py --from whisper.json audio/words.json   (openai-whisper / faster-whisper JSON with word timestamps)
  python3 transcribe.py --from alignment.json audio/words.json (ElevenLabs "alignment" with characters + times)
"""
import json, re, sys, argparse


def from_existing(path):
    d = json.load(open(path))
    if isinstance(d, list) and d and isinstance(d[0], list):
        return d
    if "alignment" in d or "characters" in d:  # ElevenLabs character alignment -> words
        a = d.get("alignment", d)
        ch, st, en = a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"]
        out, cur, s = [], "", None
        for c, a0, a1 in zip(ch, st, en):
            if c.isspace():
                if cur: out.append([cur, s, last]); cur = ""
                continue
            if not cur: s = a0
            cur += c; last = a1
        if cur: out.append([cur, s, last])
        return [[w, round(a, 3), round(b, 3)] for w, a, b in out]
    segs = d.get("segments", d if isinstance(d, list) else [])
    return [[w["word"].strip(), round(w["start"], 3), round(w["end"], 3)] for sg in segs for w in sg.get("words", [])]


def transcribe(audio, model):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit("faster-whisper is not installed. Run: python3 -m venv .venv && .venv/bin/pip install faster-whisper")
    m = WhisperModel(model, device="auto", compute_type="int8")
    segs, _ = m.transcribe(audio, word_timestamps=True, vad_filter=False, language="en",
                           initial_prompt="Umm, so, uh... I built the, um... thing. Like, hmm.")
    return [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for s in segs for w in s.words]


def apply_script(words, script):
    toks = re.sub(r"\s+", " ", open(script).read()).strip().split(" ")
    if len(toks) != len(words):
        print(f"script has {len(toks)} words, audio {len(words)}: kept Whisper's spelling. Fix words.json by hand if needed.")
        return words
    return [[t, a, b] for t, (_, a, b) in zip(toks, words)]


ap = argparse.ArgumentParser()
ap.add_argument("audio", nargs="?")
ap.add_argument("out")
ap.add_argument("--model", default="small.en")
ap.add_argument("--script")
ap.add_argument("--from", dest="src")
a = ap.parse_args()
words = from_existing(a.src) if a.src else transcribe(a.audio, a.model)
if a.script: words = apply_script(words, a.script)
json.dump(words, open(a.out, "w"))
print(f"{a.out}: {len(words)} words, {words[0][1]:.2f}s to {words[-1][2]:.2f}s")
print(" ".join(f"{i}:{w}" for i, (w, _, _) in enumerate(words)))
