# Kokoro VO (af_heart) for intro, chapter titles, recap and outro + a sting/bed per card. Writes audio/*.wav (44.1k) and audio/durs.json
import json, os, sys, numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/Claude-animation/stick-saves/season-2/engine')
from audio_lib import SR, place, whoosh, chime, marimba, midi, saw_pad, sparkle_sfx, pop
from kokoro import KPipeline
C = json.load(open('chapters.json')); os.makedirs('audio', exist_ok=True)
pipe = KPipeline(lang_code='a')
def vo(text):
    a = np.concatenate([np.asarray(r.audio) for r in pipe(text, voice='af_heart', speed=1.0)])
    n = int(len(a) * SR / 24000); return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.float32)
def bed(dur, root=57, g=.22):   # soft marimba arpeggio + pad
    x = np.zeros(int(dur * SR) + SR, np.float32); step = 60 / 96 / 2; prog = [0, 4, 7, 12, 7, 4]
    for i in range(int(dur / step)): place(x, marimba(root + 12 + prog[i % 6], .5, .55), i * step, g)
    place(x, saw_pad(midi(root), dur, .07), 0, 1); return x[:int(dur * SR)]
def card(name, text, minlen, lead=.45, tail=.6, root=57):
    v = vo(text); dur = max(minlen, lead + len(v) / SR + tail)
    x = bed(dur, root); place(x, whoosh(.35, True), 0, .5); place(x, chime(1568, .8), .1, .25)
    place(x, v, lead, 1.0)
    fade = int(.25 * SR); x[-fade:] *= np.linspace(1, 0, fade)
    sf.write(f'audio/{name}.wav', np.stack([x, x], 1), SR); return round(dur, 3)
D = {}
D['intro'] = card('intro', C['intro'], 8.5, .6, .8)
for i, ch in enumerate(C['chapters']): D[f'title_{i:02d}'] = card(f'title_{i:02d}', ch['say'], 3.4, .35, .9, 55 + (i % 3) * 2)
D['recap_intro'] = card('recap_intro', C['recap_intro'], 3.2, .35, .6)
for i, ch in enumerate(C['chapters']): D[f'recap_{i:02d}'] = card(f'recap_{i:02d}', ch['recap'], 3.0, .2, .45, 57)
D['outro'] = card('outro', C['outro'], 12.0, .5, 2.5)
json.dump(D, open('audio/durs.json', 'w'), indent=1); print(D)
