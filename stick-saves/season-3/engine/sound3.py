# Season 3 sound: loop-safe music bed + ambience (both wrap around the end so a rewatch is seamless),
# cues from the shots (audio/shots.json: whip cuts + window.SFX from shots.js), then the voice mix -> audio/mix.wav.
# episode.json "sound": {"parts": [[start, style], ...], "key": semitones from C, "bpm": n,
#                        "amb": [[kind, start, end, gain], ...], "music_gain": .22, "amb_gain": .5}
# shots.js may set window.MUSIC (= parts) and window.AMB (= amb) instead, timed from its cuts.
# start/end = seconds, or "L3" (line 3 starts) / "E3" (line 3 ends). Styles: drone pulse piano pluck bounce steel rink strings twang warm
import json, os, numpy as np
from audio_lib import *
TL = load_timeline(); TOTAL = TL['total']; N = int(round(TOTAL * SR))
EP = json.load(open('episode.json')); S = EP.get('sound', {})
SH = json.load(open('audio/shots.json'))
R = np.random.default_rng(7)

def when(v):
    if isinstance(v, str): i = int(v[1:]); L = TL['lines'][i]; return L[0] + (L[1] if v[0] == 'E' else 0)
    return float(v)
def wplace(buf, x, at, g=1.0):
    """place x at time at, wrapping past the end back to the start (circular loop buffer)"""
    i = int(round(at * SR)) % len(buf); n = min(len(x), len(buf)); a = min(n, len(buf) - i)
    buf[i:i + a] += x[:a] * g
    if n > a: buf[:n - a] += x[a:n] * g

# ---------- instruments ----------
_pc = {}
def piano(m, dur=1.6, g=1.0):
    if m not in _pc:
        n = int(2.4 * SR); t = T(n); f = midi(m)
        x = sum(a * np.sin(2 * np.pi * f * h * t * (1 + .0004 * h)) * np.exp(-t * (1.6 + h * .9)) for h, a in ((1, .6), (2, .25), (3, .1), (4, .05)))
        x += lp(R.standard_normal(n), 900) * np.exp(-t * 80) * .05; _pc[m] = lp(x * np.minimum(1, t / .006), 2600)
    x = _pc[m][:int(dur * SR)].copy(); x[-300:] *= np.linspace(1, 0, 300); return x * g * .7
def steel(m, dur=.7, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.02 * t) * np.exp(-t * 5) + .3 * np.sin(2 * np.pi * f * 3.95 * t) * np.exp(-t * 9)
    return x * np.exp(-t * 3.2) * np.minimum(1, t / .002) * .32 * g
def kick(g=1.0): return thud(55, .3, 1) * g
def hat(g=1.0): n = int(.05 * SR); return hp(R.standard_normal(n), 7000) * np.exp(-T(n) * 90) * .25 * g
def shaker(g=1.0): n = int(.09 * SR); t = T(n); return bp(R.standard_normal(n), 4000, 9000) * np.sin(np.pi * t / .09) * .2 * g
def bass(m, dur, g=1.0):
    n = int(dur * SR); t = T(n); ph = np.cumsum(np.full(n, midi(m))) / SR
    return lp(2 * (ph % 1) - 1, 380) * np.minimum(1, t / .01) * np.exp(-t * 2.5) * .5 * g
def pad(ms, dur, g=1.0): return sum(saw_pad(midi(m), dur, .05) for m in ms) * g
def guitar(m, dur=.9, g=1.0): x = plk(m, dur); return bp(x, 120, 4000) * g * .8

MIN = [(0, (12, 15, 19)), (-4, (8, 12, 15)), (3, (10, 15, 19)), (-2, (10, 14, 17))]   # i VI III VII
MAJ = [(0, (12, 16, 19)), (-3, (9, 12, 16)), (5, (9, 12, 17)), (7, (11, 14, 19))]      # I vi IV V

def bed(style, t0, t1, beat, k, buf):
    """one music style between t0 and t1 on the loop's beat grid (beat 0 at t = 0); k = key offset"""
    nb = int(round(TOTAL / beat))
    for b in range(nb):
        t = b * beat
        if t < t0 - 1e-6 or t >= t1 - 1e-6: continue
        bar, pos = divmod(b, 4)
        def P(x, at=t, g=1.0): wplace(buf, x, at, g)
        if style == 'drone':
            if pos == 0 and bar % 2 == 0:
                r, ch = MIN[(bar // 2) % 2 * 1]; P(pad([36 + k + r, 43 + k + r, 48 + k + r], beat * 8 + .6), g=.9); P(musicbox(72 + k + ch[1] - 12, 1.6), g=.25)
            if pos == 2 and bar % 2 == 1: P(piano(36 + k, 2.0), g=.35)
        elif style == 'pulse':
            r, ch = MIN[bar % 4]
            for h in (0, .5): P(bass(36 + k + r, beat * .45), t + h * beat, .8)
            if pos in (0, 2): P(kick(.55))
            P(hat(.6), t + beat * .5)
            if pos == 0: P(pad([60 + k + c - 12 for c in ch], beat * 4 + .3), g=.6)
        elif style == 'strings':
            r, ch = MIN[bar % 4]
            if pos == 0: P(strings([48 + k + r, 55 + k + r] + [60 + k + c - 12 for c in ch], beat * 4 + .5), g=.5)
            P(pizz(48 + k + r + (12 if pos % 2 else 0), .3), g=.5)
        elif style == 'piano':
            r, ch = MAJ[bar % 4]
            if pos == 0: P(piano(36 + k + r, 2.2), g=.8); P(pad([48 + k + r, 55 + k + r], beat * 4 + .4), g=.5)
            for h in (0, .5): P(piano(48 + k + ch[int(pos * 2 + h * 2) % 3], 1.0), t + h * beat, .3)
        elif style == 'pluck':
            r, ch = MIN[bar % 2]
            P(pizz(48 + k + r if pos % 2 == 0 else 55 + k + r, .35), g=.7)
            P(pizz(60 + k + ch[pos % 3], .3), t + beat * .5, .45)
            if pos == 0 and bar % 2 == 0: P(glock(72 + k + ch[2], .9), g=.35)
        elif style == 'bounce':
            r, ch = MAJ[bar % 4]
            if pos in (0, 2): P(kick(.4))
            P(marimba(60 + k + ch[(pos * 2) % 3] - 12, .4), g=.55); P(marimba(60 + k + ch[(pos * 2 + 1) % 3], .3), t + beat * .5, .4)
            if pos in (1, 3): P(ukulele(60 + k + ch[0] - 12, .4), g=.5)
            if pos == 0: P(bass(36 + k + r, beat * 1.5), g=.7)
        elif style == 'steel':
            r, ch = MAJ[bar % 4]
            if pos % 2 == 0:
                for h, c in ((0, 0), (.75, 1), (1.5, 2)): P(steel(60 + k + ch[c], .6), t + h * beat, .5)
            P(shaker(.8)); P(shaker(.5), t + beat * .5)
            if pos == 0: P(bass(36 + k + r, beat * 1.8), g=.7)
            if pos == 2: P(bass(43 + k + r, beat * 1.0), g=.5)
        elif style == 'rink':
            r, ch = MAJ[bar % 4]
            P(kick(.45))
            P(hat(.5), t + beat * .5)
            if pos == 0: P(pad([60 + k + c - 12 for c in ch], beat * 4 + .3), g=.6); P(bass(36 + k + r, beat * 2), g=.7)
            P(glock(72 + k + ch[(bar + pos) % 3], .5), t + beat * .5, .3)
        elif style == 'twang':
            r, ch = MIN[bar % 2]
            if pos == 0: P(guitar(40 + k + r, 2.2), g=.9)
            if pos == 2: P(guitar(47 + k + r, 1.2), g=.6)
            P(guitar(52 + k + ch[pos % 3] - 12, .6), t + beat * .5, .35)
            if pos == 0 and bar % 2 == 0: P(pad([48 + k + r, 55 + k + r], beat * 8), g=.5)
        elif style == 'warm':
            r, ch = MAJ[bar % 4]
            for h in (0, .5): P(guitar(52 + k + ch[int((pos + h) * 2) % 3] - 12, .8), t + h * beat, .45)
            if pos == 0: P(guitar(40 + k + r, 1.8), g=.8); P(pad([48 + k + r, 55 + k + r, 60 + k + ch[1] - 12], beat * 4 + .3), g=.45)

# ---------- ambience (wraps around the loop) ----------
def amb(kind, dur, seed=1):
    n = int(dur * SR); t = T(n); r = np.random.default_rng(seed); x = r.standard_normal(n)
    per = lambda k, ph=0: np.sin(2 * np.pi * k * t / TOTAL + ph)   # whole-loop LFOs stay seamless
    if kind == 'fire': return lp(x, 300) * .5 + bp(x, 900, 2500) * .06 * (1 + .3 * per(5))
    if kind == 'rain':
        y = bp(x, 800, 6000) * .35 + lp(x, 400) * .25
        for i in range(int(dur * 14)): m = int(.02 * SR); j = r.integers(0, max(1, n - m)); y[j:j + m] += hp(r.standard_normal(m), 2500) * np.exp(-T(m) * 220) * r.uniform(.1, .5)
        return y
    if kind == 'wind': return (bp(x, 250, 900) * .8 + bp(x, 1200, 2600) * .15) * (.55 + .45 * per(3, 1) * per(2))
    if kind in ('crowd', 'mall', 'rink'):
        y = np.zeros(n)
        for v in range(8):
            f = 140 + v * 23 + 40 * np.sin(2 * np.pi * (1.3 + v * .21) * t + v); ph = np.cumsum(2 * np.pi * f / SR)
            y += lp(np.sign(np.sin(ph)), 700 + v * 60) * (np.sin(2 * np.pi * (2.1 + v * .37) * t + v) > .1) * .03
        y = bp(y, 200, 2400) + bp(x, 300, 1500) * .08
        if kind == 'mall': y = y + np.roll(y, int(.09 * SR)) * .5 + np.roll(y, int(.21 * SR)) * .3
        if kind == 'rink':
            for i in range(int(dur * 1.2)): m = int(.5 * SR); j = r.integers(0, max(1, n - m)); y[j:j + m] += bp(r.standard_normal(m), 2500, 7000) * np.sin(np.pi * T(m) / .5) * .12
        return y
    if kind == 'sea': return lp(x, 700) * (.5 + .5 * per(int(TOTAL / 6) or 1) ** 2) * .9 + bp(x, 2000, 6000) * .05
    if kind == 'birds':
        y = lp(x, 300) * .05
        for i in range(int(dur / 2.2)): tw = tweet(); j = int(r.uniform(0, max(.1, dur - .5)) * SR); y[j:j + len(tw)] += tw[:n - j] * .25
        return y
    if kind == 'hum': return (np.sin(2 * np.pi * 50 * t) + .5 * np.sin(2 * np.pi * 100 * t) + .25 * np.sin(2 * np.pi * 150 * t)) * .09 + hp(x, 5000) * .01
    if kind == 'room': return lp(x, 250) * .18
    if kind == 'clock':
        y = lp(x, 200) * .05
        for i in range(int(dur)): tk = tick(); j = int(i * SR); y[j:j + len(tk)] += tk[:n - j] * (.5 if i % 2 else .35)
        return y
    if kind == 'traffic': return lp(x, 500) * (.6 + .4 * per(4) * per(3, 2)) * .5
    return np.zeros(n)

# ---------- cue sounds ----------
DT = {'1': (697, 1209), '2': (697, 1336), '3': (697, 1477), '4': (770, 1209), '5': (770, 1336), '6': (770, 1477),
      '7': (852, 1209), '8': (852, 1336), '9': (852, 1477), '0': (941, 1336)}
def add(*xs):
    out = np.zeros(max(len(x) for x in xs))
    for x in xs: out[:len(x)] += x
    return out
def noise_hit(lo, hi, dur, decay): n = int(dur * SR); return bp(R.standard_normal(n), lo, hi) * np.exp(-T(n) * decay)
def cue_sound(kind, p):
    if kind == 'whoosh': return whoosh(.35)
    if kind == 'whip': return whoosh(.3) * 1.1
    if kind == 'down': return whoosh(.45, up=False)
    if kind == 'pop': return pop(p or 600)
    if kind == 'ding': return ding()
    if kind == 'ok': return add(ding() * .8, pop(900) * .3)
    if kind == 'x': return add(buzzer(.2) * .55, thud(110, .15, .6))
    if kind == 'stamp': return add(thud(85, .35, 1), noise_hit(400, 2500, .12, 35) * .8)
    if kind == 'click': return add(click() * 1.4, thud(400, .05, .3))
    if kind == 'dtmf': lo, hi = DT.get(str(p), DT['9']); return dtmf(lo, hi)
    if kind == 'ring': return ringback(.9)
    if kind == 'tick': return tick()
    if kind == 'crack': return crack()
    if kind == 'splash': return noise_hit(300, 4000, .7, 6) * .8
    if kind == 'snow': return noise_hit(200, 2500, .25, 18)
    if kind == 'door': return add(creak(.6) * .6, np.pad(thud(120, .2, .6), (int(.45 * SR), 0)))
    if kind == 'steps': out = np.zeros(int(((p or 4) * .28 + .2) * SR)); [place(out, footstep(), i * .28, .8) for i in range(p or 4)]; return out
    if kind == 'heart': return heartbeat()
    if kind == 'gasp': return gasp(.55) * .5
    if kind in ('inhale', 'exhale'):
        d = p or 1.5; n = int(d * SR); t = T(n); e = np.sin(np.pi * t / d) ** 2
        return bp(R.standard_normal(n), 400 if kind == 'inhale' else 250, 2500 if kind == 'inhale' else 1600) * e * .25
    if kind == 'sparkle': return sparkle_sfx()
    if kind == 'boing': return boing()
    if kind == 'scratch': return scratch()
    if kind == 'rustle': d = p or .6; n = int(d * SR); t = T(n); return bp(R.standard_normal(n), 500, 3000) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 2.5 * t))) * np.minimum(1, (d - t) / .15) * .35
    if kind == 'water': d = p or 1.0; n = int(d * SR); t = T(n); return (bp(R.standard_normal(n), 800, 5000) * .3 + lp(R.standard_normal(n), 500) * .2) * np.minimum(1, t / .1) * np.minimum(1, (d - t) / .2)
    if kind == 'siren': d = p or 2.0; return lp(siren(d), 2500) * np.linspace(.3, 1, int(d * SR))[:len(siren(d))] * .5
    if kind == 'thud': return thud(p or 90, .3, 1)
    if kind == 'riser': return riser(p or 1.2)
    if kind == 'hit': return add(thud(45, .9, 1), noise_hit(60, 400, .6, 6) * .5)
    if kind == 'shutter': return add(click(), np.pad(click(), (int(.06 * SR), 0)) * .7)
    if kind == 'zap': d = p or 1.0; n = int(d * SR); t = T(n); return (np.sign(np.sin(2 * np.pi * 100 * t)) * .15 + hp(R.standard_normal(n), 3000) * .08) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .05)
    if kind == 'powerdown': d = .7; n = int(d * SR); t = T(n); f = 220 * np.exp(-t * 3); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3) * .4
    if kind == 'car': d = p or 1.4; n = int(d * SR); t = T(n); return lp(R.standard_normal(n), 300 + 900 * np.sin(np.pi * t / d).mean()) * np.sin(np.pi * t / d) ** 2 * .8
    if kind == 'beep': out = np.zeros(int(((p or 3) * .35) * SR)); n = int(.18 * SR); b = np.sin(2 * np.pi * 3100 * T(n)) * .3; [place(out, b, i * .35) for i in range(p or 3)]; return out
    if kind == 'woof':   # two short cartoon barks
        out = np.zeros(int(.5 * SR))
        for i, at in enumerate((0, .22)):
            n = int(.15 * SR); t = T(n); f = 340 * np.exp(-t * 4); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5 + R.standard_normal(n) * .3
            place(out, bp(x, 250, 1700) * np.minimum(1, t / .01) * np.exp(-t * 13), at, 1 - i * .25)
        return out
    if kind == 'gulp': return boing(140, .18) * .5
    if kind == 'zip': return noise_hit(2000, 7000, .25, 12) * .6
    if kind == 'bubbles': out = np.zeros(int(.8 * SR)); [place(out, pop(500 + 400 * R.random()) * .25, R.random() * .7) for _ in range(9)]; return out
    return np.zeros(10)
def crack():
    out = np.zeros(int(.8 * SR))
    for i in range(5): place(out, noise_hit(1500, 9000, .05, 100), i * .06 + R.random() * .03, 1 - i * .12)
    place(out, thud(60, .5, .8), .02); return out

# ---------- build ----------
music, ambb, fx = np.zeros(N), np.zeros(N), np.zeros(N)
k, bpm = S.get('key', 0), S.get('bpm', 92)
b0 = 60 / bpm; beat = TOTAL / (4 * max(1, round(TOTAL / (4 * b0))))   # whole bars in the loop
parts = [[when(a), s] for a, s in (SH.get('music') or S.get('parts', [[0, 'drone']]))] + [[TOTAL, None]]
cuts = [a for a, s in parts if s == 'none']   # 'none' = hard cut to silence: earlier pads stop dead there (30 ms fade)
for (a, s), (b, _) in zip(parts, parts[1:]):
    tmp = np.zeros(N); bed(s, a, b, beat, k, tmp)
    c = next((x for x in cuts if x >= b - 1e-6), None)
    if c is not None: i0 = int(c * SR); f0 = max(0, i0 - int(.03 * SR)); tmp[i0:] = 0; tmp[f0:i0] *= np.linspace(1, 0, i0 - f0)
    music += tmp
for kind, a, b, g in S.get('amb', []) + SH.get('amb', []):
    a, b = when(a), min(when(b), TOTAL); x = amb(kind, b - a + .01, seed=int(a * 10) + 3)[:int((b - a) * SR)]
    e = np.ones(len(x)); f = int(.35 * SR)
    if a > 0: e[:f] = np.linspace(0, 1, f)
    if b < TOTAL - .01: e[-f:] = np.minimum(e[-f:], np.linspace(1, 0, f))
    wplace(ambb, x * e, a, g)
# whoosh into every whip cut, plus the cues from shots.js
for i, (s, e) in enumerate(SH['spans'][:-1]):
    if SH['tr'][i] == 'whip': place(fx, whoosh(.32), max(0, e - .17), .55)
for t, kind, g, p in SH['sfx']:
    x = cue_sound(kind, p)
    if t < TOTAL: place(fx, x[:max(1, int((TOTAL - t) * SR))], t, g)

# ---------- mix (voice ducking from audio_lib, but loop-safe: no fade-out, 8 ms edges) ----------
VO = np.zeros(N)
for i, (st, du, at) in enumerate(TL['lines']):
    x, vsr = sf.read(f'audio/line_{i:02d}.wav'); x = x.mean(1) if x.ndim > 1 else x
    x = signal.resample_poly(x, SR, vsr) if vsr != SR else x
    place(VO, x[:max(1, N - int(at * SR))], at)
VO = hp(VO, 90); envv = lp(np.abs(signal.hilbert(VO)), 20)
VO = VO * np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); VO = VO / np.max(np.abs(VO)) * .9
vtrack = np.clip(lp(np.abs(VO), 6) / .05, 0, 1)
if EP.get('nooo'):   # NOOOO! right after the hook (Season 1-2 scream sample)
    a0, d0 = EP['nooo']; VO = VO + scream_track(N, a0 + .05, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scream.wav'), 1.12, a0 + d0 - .1) * .5
m = VO + music * S.get('music_gain', .22) * (1 - .55 * vtrack) + fx * .7 * (1 - .35 * vtrack) + ambb * S.get('amb_gain', .5) * (1 - .25 * vtrack)
e = int(.008 * SR); m[:e] *= np.linspace(0, 1, e); m[-e:] *= np.linspace(1, 0, e)
out = np.stack([m, m.copy()], 1); out = out / np.max(np.abs(out)) * .89
sf.write('audio/mix.wav', out, SR); print('mix', round(N / SR, 2), 's, beat', round(beat, 3), 's')
