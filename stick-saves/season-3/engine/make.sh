#!/bin/bash
# usage: engine/make.sh <episode dir> [voice|stills|render|all] [stills times...]
#   voice  : Kokoro lines + timeline + shot/sound-cue dump + sound mix (audio/mix.wav; sound3.py unless the episode has sfx.py)
#   stills : contact sheet stills.jpg (default: every shot's middle)
#   render : frames -> MP4 (-14 LUFS)
# env: KPY (python with kokoro-onnx + misaki), KOKORO_DIR (kokoro-ts.onnx, voices-v1.0.bin), SCR (scratch dir for frames)
set -e
ENG=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$1" && pwd); STEP=${2:-all}; shift 2 || true
KPY=${KPY:-python3}; export SCR=${SCR:-/tmp/s3frames}
cd "$EP"; NAME=$(basename "$EP")
if [[ $STEP == voice || $STEP == all ]]; then
  $KPY -I "$ENG/make_vo.py" 2>&1 | grep -viE "warn|^\s*$" || true
  $KPY -I "$ENG/build_timeline.py"
  node -e "
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://$EP/web/index.html');const d=await p.evaluate(()=>({spans:SHOT_SPANS,tr:SHOTS.map(s=>s.tr),sfx:window.SFX||[],music:window.MUSIC||null,amb:window.AMB||[],total:DUR}));
require('fs').writeFileSync('audio/shots.json',JSON.stringify(d));await b.close();})()"
  if [ -f sfx.py ]; then PYTHONPATH="$ENG" $KPY sfx.py; else PYTHONPATH="$ENG" $KPY "$ENG/sound3.py"; fi
fi
if [[ $STEP == stills || $STEP == all ]]; then
  if [ $# -gt 0 ]; then TS="$@"; else TS=$(node -e "
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://$EP/web/index.html');
console.log((await p.evaluate(()=>SHOT_SPANS.map(s=>((s[0]+s[1])/2).toFixed(2)))).join(' '));await b.close();})()"); fi
  node "$ENG/stills.js" "$EP/web" "$EP/stills.jpg" $TS
fi
if [[ $STEP == render || $STEP == all ]]; then
  "$ENG/finish.sh" "$EP" "$EP/$NAME.mp4"
fi
