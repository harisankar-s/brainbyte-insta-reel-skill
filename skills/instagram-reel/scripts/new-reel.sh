#!/bin/bash
# new-reel.sh <folder>   copy the reel template into <folder> and install its packages
set -e
[ -z "$1" ] && { echo "usage: new-reel.sh <folder>"; exit 1; }
HERE="$(cd "$(dirname "$0")/.." && pwd)"
[ -e "$1/src/main.js" ] && { echo "$1 already has a reel in it"; exit 1; }
mkdir -p "$1"
cp -R "$HERE/template/." "$1/"
cd "$1" && npm install --silent --no-audit --no-fund
echo "Reel project ready in $1. Next: put the voiceover at $1/audio/voice.mp3"
