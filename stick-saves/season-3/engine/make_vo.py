# Season 3 narrator: Kokoro-82M (Apache-2.0) via ONNX, voice af_heart, misaki G2P (Kokoro's own pronouncer),
# word timings from the model's predicted phoneme durations (kokoro-ts.onnx = kokoro-v1.0.onnx + its duration output).
# Reads episode.json "lines" (str, "/" = short pause) -> audio/line_XX.wav (24 kHz) + audio/line_XX.json {"key","words":[{w,s,e}]}.
# Env: KOKORO_DIR (kokoro-ts.onnx, voices-v1.0.bin). Unchanged lines are kept.
import json, os, re, sys, numpy as np, soundfile as sf, onnxruntime as ort
from misaki import en, espeak

KD = os.environ.get('KOKORO_DIR', '.')
VOICE, SPEED, LEAD, TAIL = 'af_heart', 0.92, 0.04, 0.12
SR, FRAME = 24000, 600  # one predicted duration unit = 600 samples (25 ms)
# said right, shown right: (caption text, spoken text with misaki phoneme overrides)
SAY = [('911', 'nine one one'), ('ER', '[E](/ˈi/) [R](/ˈɑɹ/)'), ('999', 'nine nine nine'), ('111', 'one one one'), ('A&E', '[A](/ˈA/) and [E](/ˈi/)'), ('CO', '[C](/sˈi/) [O](/ˈO/)'),
       ('GP', '[G](/ʤˈi/) [P](/pˈi/)'), ('5 to 20', 'five to twenty'), ('20', 'twenty'), ('30', 'thirty'), ('5', 'five')]
import kokoro_onnx
VOCAB = json.load(open(os.path.join(os.path.dirname(kokoro_onnx.__file__), 'config.json')))['vocab']
_g2p = _sess = _voices = None

def setup():
    global _g2p, _sess, _voices
    if _sess is None:
        _g2p = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))
        _sess = ort.InferenceSession(os.path.join(KD, 'kokoro-ts.onnx'), providers=['CPUExecutionProvider'])
        _voices = np.load(os.path.join(KD, 'voices-v1.0.bin'))

def spoken(s):
    s = s.replace('…', '...').replace('“', '"').replace('”', '"').replace('’', "'")
    for show, say in SAY: s = re.sub(r'(?<![\w&])' + re.escape(show) + r'(?![\w&])', say, s)
    s = re.sub(r'\[(\w)\]\(/([^)]*)/\)([.,?!;:])', r'[\1\3](/\2\3/)', s)   # keep the full stop after "A&E." in the phonemes
    return s.strip()

def synth(text):
    """one phrase -> (audio, [(word, start_s, end_s)]) using the model's own durations"""
    setup()
    _, toks = _g2p(spoken(text))
    ids, spans = [], []
    for t in toks:
        ph = ''.join(c for c in (t.phonemes or '') if c in VOCAB)
        a = len(ids); ids += [VOCAB[c] for c in ph]; b = len(ids)
        ws = None
        if t.whitespace and ids and ids[-1] != VOCAB[' ']: ws = len(ids); ids.append(VOCAB[' '])
        spans.append((t.text, a, b, ws))
    while ids and ids[-1] == VOCAB[' ']: ids.pop()
    style = _voices[VOICE][min(len(ids), 510) - 1]
    audio, dur = _sess.run(None, {'tokens': np.array([[0, *ids, 0]], np.int64), 'style': style.astype(np.float32), 'speed': np.array([SPEED], np.float32)})
    audio, dur = np.asarray(audio).ravel(), np.asarray(dur).ravel().astype(float)
    k = len(audio) / (dur.sum() * FRAME)          # should be 1.0; tiny drift is spread evenly
    edge = np.concatenate([[0], np.cumsum(dur)]) * FRAME * k / SR   # edge[i] = start of input token i (0 = BOS pad)
    words = []
    for w, a, b, ws in spans:
        if b <= a: continue
        s, e = edge[a + 1], edge[b + 1]
        if ws is not None and ws + 1 < len(dur): e += .5 * dur[ws + 1] * FRAME * k / SR
        words.append((w, s, e))
    return audio.astype(np.float32), words

def merge_shown(words):
    """put caption forms back: nine nine nine -> 999, A and E -> A&E ..."""
    out, i = [], 0
    norm = lambda x: re.sub(r'[^a-z0-9]', '', x.lower())
    pats = [(show, [norm(re.sub(r'\[(\w)\]\(/[^)]*/\)', r'\1', x)) for x in say.split()]) for show, say in SAY]
    while i < len(words):
        for show, seq in pats:
            got = [norm(w['w']) for w in words[i:i + len(seq)]]
            if len(seq) > 1 and got == seq:
                out.append({'w': show, 's': words[i]['s'], 'e': words[i + len(seq) - 1]['e']}); i += len(seq); break
        else: out.append(words[i]); i += 1
    return out

def line_audio(line):
    """one script line in a single pass (natural intonation); "/" becomes a comma where no punctuation marks the pause.
    Edges trimmed to LEAD / TAIL seconds so the timeline sets the gaps."""
    text = re.sub(r'\s*/\s*', lambda m: ' ', re.sub(r'(?<![.,?!…:;"])\s*/', ',', line)).strip()
    a, ws = synth(text)
    words = [{'w': w, 's': s, 'e': e} for w, s, e in ws]
    t0 = max(0.0, words[0]['s'] - LEAD); t1 = min(len(a) / SR, words[-1]['e'] + TAIL)
    a = a[int(t0 * SR):int(t1 * SR)]
    words = [{'w': x['w'], 's': round(x['s'] - t0, 3), 'e': round(x['e'] - t0, 3)} for x in words]
    return a, merge_shown(words)

if __name__ == '__main__':
    EP = json.load(open('episode.json')); os.makedirs('audio', exist_ok=True)
    for i, L in enumerate(EP['lines']):
        L = {'text': L} if isinstance(L, str) else L
        key = f"{L['text']}|{VOICE}|{SPEED}|{LEAD}|{TAIL}|misaki1"
        meta = f'audio/line_{i:02d}.json'
        if os.path.exists(meta) and json.load(open(meta)).get('key') == key: continue
        a, w = line_audio(L['text'])
        sf.write(f'audio/line_{i:02d}.wav', a, SR)
        json.dump({'key': key, 'words': w}, open(meta, 'w'))
        print(i, round(len(a) / SR, 2), L['text'])
