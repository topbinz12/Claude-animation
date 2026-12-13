# Kokoro narrator/character lines with word timings, from episode.json in the current folder.
# Each line: {"text", "voice" (default af_heart), "speed" (1.0)}. Existing audio/line_XX.wav files are kept
# unless their text changed.
import json, os, numpy as np, soundfile as sf
from kokoro import KPipeline
EP = json.load(open('episode.json')); os.makedirs('audio', exist_ok=True)
pipe = None
for i, L in enumerate(EP['lines']):
    L = {'text': L} if isinstance(L, str) else L
    key = f"{L['text']}|{L.get('voice', 'af_heart')}|{L.get('speed', 1.0)}"
    meta = f'audio/line_{i:02d}.json'
    if os.path.exists(meta) and json.load(open(meta)).get('key') == key: continue
    if pipe is None: pipe = KPipeline(lang_code='a')
    audio, words, t0 = [], [], 0.0
    for r in pipe(L['text'], voice=L.get('voice', 'af_heart'), speed=L.get('speed', 1.0)):
        a = r.audio.numpy() if hasattr(r.audio, 'numpy') else np.asarray(r.audio)
        for tk in r.tokens:
            if tk.start_ts is None: continue
            words.append({'w': tk.text, 's': round(t0 + tk.start_ts, 3), 'e': round(t0 + tk.end_ts, 3)})
        audio.append(a); t0 += len(a) / 24000
    sf.write(f'audio/line_{i:02d}.wav', np.concatenate(audio), 24000)
    json.dump({'key': key, 'words': words}, open(meta, 'w'))
    print(i, round(t0, 2), L['text'])
