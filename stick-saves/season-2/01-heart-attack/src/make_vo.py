# Kokoro af_heart narrator lines with word timings. Lines 0 and 6 reuse the Ep 1 takes.
import json, sys, numpy as np, soundfile as sf
from kokoro import KPipeline
LINES = json.load(open('lines.json'))
pipe = KPipeline(lang_code='a')
out = []
for i, text in enumerate(LINES):
    if i in (0, len(LINES) - 1):
        continue
    audio, words = [], []
    t0 = 0.0
    for r in pipe(text, voice='af_heart', speed=1.0):
        a = r.audio.numpy() if hasattr(r.audio, 'numpy') else np.asarray(r.audio)
        for tk in r.tokens:
            if tk.start_ts is None: continue
            words.append({'w': tk.text + (tk.whitespace and '' or ''), 's': round(t0 + tk.start_ts, 3), 'e': round(t0 + tk.end_ts, 3)})
        audio.append(a); t0 += len(a) / 24000
    sf.write(f'audio/line_{i:02d}.wav', np.concatenate(audio), 24000)
    json.dump(words, open(f'audio/line_{i:02d}.json', 'w'))
    print(i, round(t0, 2), [w['w'] for w in words])
