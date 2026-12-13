#!/bin/bash
# usage: engine/voice.sh <episode dir>  -> Kokoro lines, timeline, words.js, mix
set -e
PY=${KPY:-/tmp/claude-0/s/305841442450/scratchpad/kvenv/bin/python}
ENG=$(cd "$(dirname "$0")" && pwd); cd "$1"
HF_HUB_DISABLE_XET=1 $PY -I "$ENG/make_vo.py" 2>&1 | grep -viE "warn|WeightNorm|super\(\)|^\s*$" || true
$PY -I "$ENG/build_timeline.py"
PYTHONPATH="$ENG" $PY sfx.py
