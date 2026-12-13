import numpy as np, soundfile as sf
from scipy import signal
SR = 44100
# Timeline is in absolute film seconds. The narration starts at VO_AT (after the scream), so no warp.
VO_AT = 5.0  # unused here: lines are placed from audio/timeline.json
import json
TL = json.load(open("audio/timeline.json")); TM = TL["timing"]
DUR = TM["end"] + .6
N = int(DUR * SR)
def toNew(x): return x
rng = np.random.default_rng(3)
def T(n): return np.arange(n) / SR
def env(n, a=.005, d=.2, curve=4):
    t = T(n); e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * curve / max(d, 1e-4)); return e
def place(buf, x, at, g=1.0):
    i = int(toNew(at) * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)

# ---------------- SFX ----------------
def whoosh(dur=.35, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000); k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * (1 - k) + hi * k) * e * 1.6
def thud(f0=70, dur=.35, g=1):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
    x += lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .6
    return x * g
def clang(f0=520, dur=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k, (r, a, d) in enumerate([(1, 1, 5), (2.76, .6, 7), (5.4, .4, 10), (8.9, .25, 14), (1.5, .5, 6)]):
        x += a * np.sin(2 * np.pi * f0 * r * t + k) * np.exp(-t * d)
    x += hp(rng.standard_normal(n), 2000) * np.exp(-t * 60) * .8
    return x * .5 + thud(90, dur, .7)[:n]
def pluck(f, dur=.5, bright=.5):
    n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = bright * buf[i % p] + (1 - bright) * .5 * (buf[i % p] + buf[(i + 1) % p]) * .996 if False else .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out
def chime(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .5) * .5, i * .05)
    return out
def tick(): n = int(.04 * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4
def pop(f=600):
    n = int(.12 * SR); t = T(n); fr = f * (1 + 2 * t * 10); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)
def boing(f=220, dur=.5):
    n = int(dur * SR); t = T(n); fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5) * .6
def tweet():
    out = np.zeros(int(1.2 * SR))
    for i in range(4):
        n = int(.1 * SR); t = T(n); fr = 3200 + 900 * np.sin(2 * np.pi * 30 * t)
        place(out, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / .1) * .25, i * .25)
    return out
def scribble(dur=.18):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * (0.5 + .5 * np.sin(2 * np.pi * 30 * t)) * np.sin(np.pi * t / dur) * .5
def riser(dur=2.8):
    n = int(dur * SR); t = T(n); f = 200 * (2 ** (t / dur * 2.5))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + bp(rng.standard_normal(n), 800, 5000) * .3 * (t / dur)
    return x * (t / dur) ** 2
def waves(dur):
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 700, 2)
    return x * (0.5 + .5 * np.sin(2 * np.pi * t / 4.5) ** 2) * .5
def heartbeat():
    out = np.zeros(int(.8 * SR)); place(out, thud(55, .3, .8), 0); place(out, thud(50, .3, .6), .22); return out

def midi(m): return 440 * 2 ** ((m - 69) / 12)
def saw_pad(f, dur, g=.2):
    n = int(dur * SR); t = T(n); vib = 1 + .004 * np.sin(2 * np.pi * 5.5 * t)
    ph = np.cumsum(f * vib) / SR; x = 2 * (ph % 1) - 1 + .6 * (2 * ((ph * 1.005) % 1) - 1)
    x = lp(x, 1400); e = np.minimum(1, t / .06) * np.minimum(1, (dur - t) / .08)
    return x * e * g
plk_cache = {}
def plk(m, dur):
    k = (m, round(dur, 2))
    if k not in plk_cache: plk_cache[k] = pluck(midi(m), dur)
    return plk_cache[k]
BEAT = 60 / 104
def pizz(m, dur=.45, g=1.0):
    k = ('pz', m, round(dur, 2))
    if k not in plk_cache:
        x = pluck(midi(m), dur); n = len(x); t = T(n)
        x = bp(x, 180, 3500) * np.exp(-t * 7) + bp(rng.standard_normal(n), 1500, 5000) * np.exp(-t * 300) * .15
        plk_cache[k] = x / (np.max(np.abs(x)) + 1e-9)
    return plk_cache[k] * g
def glock(m, dur=1.2, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5 * g
def reed(m, dur=.22, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m); ph = (f * t) % 1
    x = lp(np.sign(np.sin(2 * np.pi * ph)) * .6 + (2 * ph - 1) * .4, 900)
    return x * np.minimum(1, t / .015) * np.exp(-t * 6) * np.minimum(1, (dur - t) / .03) * .5 * g
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
# progressions (root, chord tones) in midi
DM = [(38, (62, 65, 69)), (43, (62, 67, 71)), (38, (62, 65, 69)), (45, (61, 64, 67))]   # Dm G Dm A7
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]  # D G A D
motif = [(0, 74), (.5, 77), (1, 81), (2, 79), (2.5, 77), (3, 76)]  # glock line over 1 bar
def playful(t0, t1, prog, g=1.0, glock_on=True, stabs=True):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        if stabs:
            for bt in (1, 3): 
                for m in ch: place(music, pizz(m - 12, .3, .28), t + bt * BEAT, g)
        if glock_on and bar % 2 == 0:
            for (bt, m) in motif:
                mm = m if prog is DM else m + (1 if m % 12 in (5,) else 0)
                if t + bt * BEAT < t1: place(music, glock(mm, 1.0, .35), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1

# ---------------- extra SFX for this reel ----------------
def creak(dur=.7):
    n = int(dur * SR); t = T(n); f = 170 + 60 * np.sin(2 * np.pi * 1.3 * t) + 25 * rng.standard_normal(n).cumsum() / np.sqrt(n)
    ph = np.cumsum(f) / SR; x = (2 * (ph % 1) - 1) * (0.6 + .4 * (np.sin(2 * np.pi * 23 * t) > 0))
    return bp(x, 300, 2500) * np.sin(np.pi * t / dur) * .8
def keys():
    out = np.zeros(int(.6 * SR))
    for i in range(7):
        f = rng.uniform(3000, 6500); n = int(.18 * SR); t = T(n)
        place(out, (np.sin(2 * np.pi * f * t) + hp(rng.standard_normal(n), 4000) * .5) * np.exp(-t * 30) * .35, i * .06 + rng.uniform(0, .03))
    return out
def whistle(notes, d=.17):
    out = np.zeros(int((len(notes) * d + .3) * SR))
    for i, m in enumerate(notes):
        n = int(d * 1.15 * SR); t = T(n); f = midi(m) * (1 + .012 * np.sin(2 * np.pi * 6 * t))
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .08 * bp(rng.standard_normal(n), 1500, 4000)
        place(out, x * np.minimum(1, t / .02) * np.minimum(1, (d * 1.15 - t) / .04) * .4, i * d)
    return out
def scratch():
    n = int(.42 * SR); t = T(n); f = 900 * (1 - .8 * t / .42) * (1 + .6 * np.sin(2 * np.pi * 14 * t))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + bp(rng.standard_normal(n), 800, 4000) * .6
    return x * np.minimum(1, t / .01) * np.exp(-t * 3)
def boom(dur=1.6):
    n = int(dur * SR); t = T(n); f = 55 * (1 + 2 * np.exp(-t * 18))
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2) + lp(rng.standard_normal(n), 300) * np.exp(-t * 5) * .8) * .9
def tapestop(dur=.45):
    n = int(dur * SR); t = T(n); f = 220 * (1 - t / dur) ** 2 + 20
    return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 600) * (1 - t / dur) * .35
def dtmf(lo, hi, dur=.13):
    n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * lo * t) + np.sin(2 * np.pi * hi * t)) * np.minimum(1, t / .005) * np.minimum(1, (dur - t) / .005) * .3
def ringback(dur=.9):
    n = int(dur * SR); t = T(n); x = np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)
    return bp(x, 300, 3400) * np.minimum(1, t / .01) * np.minimum(1, (dur - t) / .01) * .25
def click(): n = int(.03 * SR); t = T(n); return hp(rng.standard_normal(n), 2500) * np.exp(-t * 300) * .9
def buzzer(dur=.35):
    n = int(dur * SR); t = T(n); ph = (150 * t) % 1
    return lp(2 * ph - 1, 2000) * np.minimum(1, t / .01) * np.minimum(1, (dur - t) / .03) * .5
def ding(): return chime(1568, 1.0) + chime(2093, 1.0) * .6
def siren(dur):
    n = int(dur * SR); t = T(n); f = 950 + 350 * np.sin(2 * np.pi * t / 1.6)  # wail
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(2 * np.pi * np.cumsum(f * 2) / SR)
    return lp(x, 1800) * .35
def footstep(): return thud(130, .09, .35) + bp(rng.standard_normal(int(.09 * SR)), 800, 3000) * np.exp(-T(int(.09 * SR)) * 60) * .12
def echoed(x, taps=((.19, .38), (.38, .18), (.6, .08))):
    out = np.zeros(len(x) + int(.8 * SR)); out[:len(x)] += x
    for d, g in taps: i = int(d * SR); out[i:i + len(x)] += lp(x, 3000) * g
    return out

WORDS = json.loads(open('web/words.js').read().split('const WORDS=')[1].split(';\n')[0])
def cue(word, n=0):
    m = [w for w in WORDS if ''.join(c for c in w['w'].lower() if c.isalnum()) == word]; return m[n]['s']
def sizzle(dur):
    n = int(dur * SR); t = T(n); x = hp(rng.standard_normal(n), 3000) * (0.6 + .4 * (rng.random(n) > .985))
    return x * (0.5 + .5 * np.sin(2 * np.pi * .7 * t) ** 2) * .25
def chew():
    out = np.zeros(int(.6 * SR))
    for k in range(3): place(out, bp(rng.standard_normal(int(.07 * SR)), 900, 4000) * np.exp(-T(int(.07 * SR)) * 50) * .6, k * .18)
    return out

sfx = np.zeros(N)
s = TM
for w in [s['s2'], s['s5'], s['s6'], s['s7'], s['s8'], s['s9']]: place(sfx, whoosh(.36), w - .22, .35)
# 1 hallway
place(sfx, creak(.75), 0.0, .5); place(sfx, keys(), 0.02, .5)
for k in range(4): place(sfx, footstep(), .45 + k * .35, .7)
place(sfx, whistle([84, 88, 86, 91, 89]), .32, .55)
# 2 uncle at the stove: sizzle, spatula clatter, scratch, heartbeats
place(sfx, sizzle(1.5), 1.6, .8); place(sfx, scratch(), 1.58, .7); place(sfx, clang(900, .5), 2.0, .25)
place(sfx, heartbeat(), 2.02, .7); place(sfx, heartbeat(), 2.68, .8)
# 3 scream (Ep 1 take), boom, bag + apples
sc, ssr = sf.read('audio/scream_a.wav'); sc = sc.mean(1) if sc.ndim > 1 else sc
sc = signal.resample_poly(sc, 112, 100) if ssr == SR else signal.resample_poly(sc, int(SR * 1.12), ssr)
sc = echoed(hp(sc, 120)); sc = sc / np.max(np.abs(sc))
fo = np.ones(len(sc)); a, b = int((4.95 - 2.84) * SR), int((5.08 - 2.84) * SR); fo[a:b] = np.linspace(1, 0, b - a); fo[b:] = 0
SCREAM = np.zeros(N); place(SCREAM, sc * fo, 2.84, 1.0)
place(sfx, boom(), 3.08, .7); place(sfx, thud(90, .3, .7), 3.42, .6)
for k, at in enumerate([3.55, 3.68, 3.86]): place(sfx, boing(320 + k * 60, .25), at, .25)
# 4 freeze, breath back on "But"
place(sfx, tapestop(), 4.98, .6); place(sfx, whoosh(.7, True), cue('but') - .2, .35); place(sfx, chime(1175, 1.2), cue('but') + .5, .25)
# 5 signs: heart pulse under, pops on each sign
k = 0
while s['s5'] + .3 + k * .75 < s['s6'] - .2: place(sfx, heartbeat(), s['s5'] + .3 + k * .75, .45); k += 1
place(sfx, pop(520), s['s5'] + .15, .4); place(sfx, pop(700), cue('spreading'), .4); place(sfx, pop(880), cue('sweaty'), .4)
# 6 phone
for at, (lo, hi) in [(.55, (852, 1477)), (.75, (697, 1209)), (.95, (697, 1209))]: place(sfx, dtmf(lo, hi), s['s6'] + at, .8)
place(sfx, ringback(.9), s['s6'] + 1.45, .6); place(sfx, pop(650), cue('even'), .4)
# 7 sit down
place(sfx, whoosh(1.0, False), s['s7'] + .25, .35); place(sfx, ding(), s['s7'] + 1.5, .35); place(sfx, chime(1568, .8), s['s7'] + 2.1, .3)
# 8 aspirin
place(sfx, pop(380), cue('not', 0), .35); place(sfx, pop(900), s['s8'] + .4, .45); place(sfx, sparkle_sfx(), s['s8'] + .45, .25)
place(sfx, chew(), cue('chew') + .1, .5); place(sfx, chime(1319, .8), cue('chew'), .25)
# 9 stay with him + CPR card; siren comes in
place(sfx, pop(600), s['s9'] + .05, .35); place(sfx, pop(800), cue('if', 0) if False else cue('stops') - .3, .4)
sir_len = DUR - (s['s10'] - 1.4); sn = int(sir_len * SR); sir = siren(sir_len); tt = T(sn)
sir *= np.clip(tt / 2.6, 0, 1) ** 1.5 * np.clip((sir_len - tt) / 2.2, 0, 1); place(sfx, sir, s['s10'] - 1.4, .5)
# 10 help is on the way, save this
place(sfx, sparkle_sfx(), s['s10'] + .1, .35); place(sfx, pop(800), cue('save'), .5)
for k in range(5): place(sfx, pop(1100 + k * 120), s['s10'] + k * .3, .15)
# 11 end card
place(sfx, pop(500), s['s11'] + .02, .4)

# ---------------- music (same palette as Ep 1) ----------------
music = np.zeros(N)
playful(0, 1.6, DMAJ, .7, glock_on=False)
place(music, strings((74, 75), 1.4, .18), 1.6)
place(music, strings((38, 45, 50), 3.6, .45), 5.0)
for k in range(4): place(music, pizz([38, 45][k % 2], .6, .5), 6.3 + k * BEAT * 1.5)
playful(s['s5'], s['s9'], DM, .55, glock_on=False, stabs=False)
place(music, strings((50, 57, 62, 66), s['s10'] - s['s9'] + .2, .4), s['s9'])
for k, m in enumerate([62, 66, 69, 74, 78, 81, 86]): place(music, glock(m, 1.0, .25 + k * .02), s['s10'] + .1 + k * .3)
playful(s['s10'], s['s11'], DMAJ, .8)
place(music, strings((50, 57, 62, 66, 69), DUR - s['s11'], .55), s['s11'])
for m in (62, 66, 69, 74): place(music, pizz(m - 12, .8, .5), s['s11'] + .02); place(music, glock(m + 12, 1.3, .25), s['s11'] + .02)
music = lp(music, 6000)

# ---------------- VO + mix ----------------
VO = np.zeros(N)
for i, (st, du, at) in enumerate(TL['lines']):
    x, vsr = sf.read(f'audio/line_{i:02d}.wav'); x = x.mean(1) if x.ndim > 1 else x
    x = signal.resample_poly(x, SR, vsr) if vsr != SR else x
    place(VO, x, at)
VO = hp(VO, 90)
envv = lp(np.abs(signal.hilbert(VO)), 20)
gain = np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); VO = VO * gain
VO = VO / np.max(np.abs(VO)) * .9
venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .55 * vtrack
mixL = VO * 1.0 + SCREAM * .5 + music * .22 * duck + sfx * .7 * (1 - .35 * vtrack)
out = np.stack([mixL, mixL.copy()], 1)
fade = np.ones(N); fl = int(.5 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
out = out / np.max(np.abs(out)) * .89
sf.write('audio/mix.wav', out, SR)
print('mix', out.shape[0] / SR)
