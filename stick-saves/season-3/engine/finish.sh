#!/bin/bash
# usage: engine/finish.sh <episode dir> <out.mp4>  -> frames (3 workers), mux with audio/mix.wav, 2-pass -14 LUFS
set -e
ENG=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$1" && pwd); OUT=$2
F=${SCR:-/tmp/s3frames}/frames_$(basename "$EP"); rm -rf "$F"; mkdir -p "$F"
N=$(node -e "
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://$EP/web/index.html');console.log(await p.evaluate(()=>TOTAL_FRAMES));await b.close();})()")
C=$(( (N + 2) / 3 ))
for k in 0 1 2; do node "$ENG/render_frames.js" "$EP/web" "$F" $((k*C)) $(((k+1)*C)) > "$F.log$k" 2>&1 & done; wait
grep -h ERR "$F".log* | head -5 || true
RAW=$F.raw.mp4
ffmpeg -v error -y -framerate 30 -i "$F/f%05d.jpg" -i "$EP/audio/mix.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 20 -tune animation -pix_fmt yuv420p -c:a aac -b:a 192k -shortest "$RAW"
J=$(ffmpeg -hide_banner -i "$RAW" -af loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
MI=$(echo "$J" | python3 -c "import json,sys;d=json.load(sys.stdin);print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
ffmpeg -v error -y -i "$RAW" -c:v copy -af "loudnorm=I=-14:TP=-1.0:LRA=11:$MI:linear=true" -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$OUT"
ffmpeg -hide_banner -i "$OUT" -af ebur128=framelog=quiet -f null - 2>&1 | grep -E "^\s+I:" | tail -1
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
rm -rf "$F" "$RAW" "$F".log*
