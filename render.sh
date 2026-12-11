#!/usr/bin/env bash
# İstifadə:  ./render.sh <məhsul-slug> [bitra|notepal]
#   1) python3 scripts/voice.py <slug>   (səs + söz vaxtları, yalnız dəyişən cümlələr yenidən yaradılır)
#   2) Remotion render  →  out/<brand>-<slug>.mp4  (-14 LUFS)
set -e
SLUG=$1; BRAND=${2:-bitra}
[ -f public/products/$SLUG/timeline.json ] || python3 scripts/voice.py "$SLUG"
CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
EXTRA=(); [ -x "$CHROME" ] && EXTRA=(--browser-executable="$CHROME")
mkdir -p out
npx remotion render src/index.ts ProductReel out/.raw.mp4 --props="{\"slug\":\"$SLUG\",\"brand\":\"$BRAND\"}" "${EXTRA[@]}"
ffmpeg -y -v error -i out/.raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -movflags +faststart "out/$BRAND-$SLUG.mp4"
rm -f out/.raw.mp4; echo "Hazır: out/$BRAND-$SLUG.mp4"
