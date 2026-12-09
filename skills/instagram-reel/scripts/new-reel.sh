#!/bin/bash
# new-reel.sh <folder> [light|dark|blackline]   copy the reel template into <folder>, set its look, and install its packages
#   light  white background, royal blue accents (the original look)
#   dark   night studio: ink stage, Claude-orange and violet light, glass cards, floor grid
#   blackline  pure black, glossy 3D objects, full-screen word slams, captions at the bottom, white follow card (its own engine: src/bl.js)
# Switch later by changing data-theme on the <html> tag in <folder>/src/index.html.
set -e
[ -z "$1" ] && { echo "usage: new-reel.sh <folder> [light|dark|blackline]"; exit 1; }
LOOK="${2:-light}"
case "$LOOK" in light|dark|blackline) ;; *) echo "look must be light, dark or blackline, not '$LOOK'"; exit 1;; esac
HERE="$(cd "$(dirname "$0")/.." && pwd)"
[ -e "$1/src/main.js" ] && { echo "$1 already has a reel in it"; exit 1; }
mkdir -p "$1"
cp -R "$HERE/template/." "$1/"
rm -rf "$1/blackline"
if [ "$LOOK" = blackline ]; then
  # blackline has its own engine: bl.js replaces kit.js and gl.js
  rm -f "$1/src/kit.js" "$1/src/gl.js"
  cp "$HERE/template/blackline/index.html" "$HERE/template/blackline/main.js" "$HERE/template/blackline/bl.js" "$HERE/template/blackline/sfx.json" "$1/src/"
fi
[ "$LOOK" = blackline ] || sed -i.bak "s/<html data-theme=\"[a-z]*\">/<html data-theme=\"$LOOK\">/" "$1/src/index.html" && rm -f "$1/src/index.html.bak"
cd "$1" && npm install --silent --no-audit --no-fund
echo "Reel project ready in $1 ($LOOK look). Next: put the voiceover at $1/audio/voice.mp3"
