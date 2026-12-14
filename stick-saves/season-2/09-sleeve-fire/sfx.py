# S2E9 sound: campfire acoustic-guitar strum (G C D, 100 bpm), crackle + crickets -> Ep 1 scream, tape-stop, phone thud
# -> calm: fingerpicked acoustic guitar in D (D A Bm G), 76 bpm, crickets -> stadium horn on the stat -> payoff: strum + tambourine 112
from audio_lib import *
import os
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music, amb = np.zeros(N), np.zeros(N), np.zeros(N)
T_CATCH, T_RUN, T_FALL, T_REAL = .95, 1.55, 2.1, 2.45
_pk = {}
def gtr(m, dur=.9, g=1.0):
    if m not in _pk: x = pluck(midi(m), 1.2); _pk[m] = bp(x, 90, 6000) * np.exp(-T(len(x)) * 2.2)
    x = _pk[m][:int(dur * SR)].copy(); x[-200:] *= np.linspace(1, 0, 200); return x * g * .7
def strum(buf, ch, at, g=1.0, up=False, dur=.9):
    for i, m in enumerate(ch[::-1] if up else ch): place(buf, gtr(m, dur, g * (.7 if up else 1)), at + i * .012)
def crackle(dur):
    n = int(dur * SR); x = np.zeros(n); k = rng.random(n) > .9993; x[k] = rng.uniform(-1, 1, k.sum()); return bp(x, 800, 6000) * 6 + lp(rng.standard_normal(n), 300) * .05
def crickets(dur):
    n = int(dur * SR); t = T(n); g = (np.sin(2 * np.pi * 2.2 * t) > .55) * (np.sin(2 * np.pi * 38 * t) > 0)
    return np.sin(2 * np.pi * 4300 * t) * lp(g.astype(float), 200) * .05
def fwoomp(): n = int(.6 * SR); t = T(n); return lp(rng.standard_normal(n), 500) * np.sin(np.pi * np.minimum(1, t / .6)) * .9
def horn(dur=.9):
    n = int(dur * SR); t = T(n); x = sum(np.sign(np.sin(2 * np.pi * f * t)) for f in (233, 294, 349))
    return lp(x, 1800) * np.minimum(1, t / .02) * np.minimum(1, (dur - t) / .1) * .18
def jingle(): n = int(.12 * SR); t = T(n); return hp(rng.standard_normal(n), 5000) * np.exp(-t * 25) * (1 + .5 * np.sin(2 * np.pi * 60 * t)) * .5
def clap(): n = int(.14 * SR); t = T(n); return bp(rng.standard_normal(n), 900, 5000) * (np.exp(-t * 40) + .5 * np.exp(-np.abs(t - .012) * 300)) * .7
def pour(dur): n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 400, 3000) * (0.75 + .25 * np.sin(2 * np.pi * 11 * t)); return x * np.minimum(1, t / .15) * np.minimum(1, (dur - t) / .2) * .22
def crinkle(dur):
    out = np.zeros(int(dur * SR))
    for i in range(14): m = int(.03 * SR); place(out, bp(rng.standard_normal(m), 2500, 8000) * np.exp(-T(m) * 90) * .5, rng.random() * (dur - .05))
    return out
def rustle(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 600, 3500) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 3 * t))) * np.minimum(1, (dur - t) / .2) * .35

# ambience the whole way: fire crackle + crickets
place(amb, crackle(TL['end']), 0, .7); place(amb, crickets(TL['end']), 0, 1)
# A: campfire strum, G C D, 100 bpm, until the scream
BA = 60 / 100; G, Cc, D = (55, 59, 62, 67, 71), (48, 55, 60, 64, 67), (50, 57, 62, 66, 69)
t, k = .02, 0
while t < T_RUN - .05:
    ch = [G, G, Cc, D][int(t / (BA * 2)) % 4]; strum(music, ch, t, .9 if k % 2 == 0 else .6, up=k % 2 == 1); t += BA / 2; k += 1
place(sfx, fwoomp(), T_CATCH - .1, .7); place(sfx, pop(700), T_CATCH + .3, .3)
# scream, tape-stop, panic steps, the phone hits the ground
SC = scream_track(N, T_RUN - .08, os.path.join(os.path.dirname(__file__) or '.', '../engine/scream_ep1.wav'), 1.12, L(0) - .05)
place(music, tapestop(.45), T_RUN - .02, .8); place(sfx, boom(1.2), T_RUN, .45)
for i in range(4): place(sfx, footstep(), T_RUN + .1 + i * .15, .6)
place(sfx, whoosh(.3), T_FALL, .5); place(sfx, thud(140, .2, 1), T_REAL - .12); place(sfx, click(), T_REAL - .1, .8)
# stop, drop, roll
for w, f in (('dont', 520), ('stop', 600), ('drop', 700), ('roll', 820)): place(sfx, pop(f), cue(W, w, line=0) - .05, .45)
place(sfx, thud(90, .25, .9), cue(W, 'drop', line=0) + .15); place(sfx, rustle(.9), cue(W, 'roll', line=0), .9); place(sfx, sizzle(1.1), cue(W, 'roll', line=0) + .3, 1.2)
# B: fingerpicked guitar, D A Bm G, 76 bpm
BB = 60 / 76; PR = [(38, (62, 66, 69, 74)), (45, (61, 64, 69, 73)), (47, (62, 66, 71, 74)), (43, (62, 67, 71, 74))]
t0, t1 = L(1) - .1, LE(6) + .3; t = t0; k = 0
while t < t1:
    root, ch = PR[int((t - t0) // (BB * 4)) % 4]
    if k % 8 == 0: place(music, gtr(root, 1.6, .9), t)
    if k % 8 == 4: place(music, gtr(root + 7, 1.2, .5), t)
    place(music, gtr(ch[[0, 2, 1, 3, 2, 1, 3, 2][k % 8]], 1.0, .55), t)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .3) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
music *= np.where(np.arange(N) < int(t0 * SR), 1, mf)
# flames out, campsite tap, 20 min timer
place(sfx, ding(), cue(W, 'out', line=1) - .05, .35)
cC = cue(W, 'cool', line=1); place(sfx, whoosh(.3), cC - .25, .4); place(sfx, click(), cC - .05, .6); place(sfx, pour(L(2) - cC), cC, .9)
place(sfx, pop(640), cue(W, 'running', line=1) - .1, .4); place(sfx, pop(760), cue(W, 'twenty', line=1) - .05, .45)
for i in range(6): place(sfx, tick(), cue(W, 'twenty', line=1) + .1 + i * .2, .35)
# no tap: bottled water
place(sfx, whoosh(.3), L(2) - .15, .4); place(sfx, buzzer(.12), cue(W, 'tap', line=2) - .05, .2); place(sfx, pour(LE(2) - L(2) + .3), L(2) + .1, .8)
place(sfx, pop(700), cue(W, 'bottled', line=2) - .1, .45)
# real stat: digits flicker, stadium horn
place(sfx, whoosh(.3), L(3) - .15, .4); c3 = cue(W, 'three', line=3)
for i in range(int((c3 - L(3)) / .08)): place(sfx, tick(), L(3) + .1 + i * .08, .15)
place(sfx, horn(.8), c3 - .05, .9); place(sfx, pop(620), cue(W, 'cooling', line=3) - .1, .35)
# watch off, stuck: leave it
place(sfx, whoosh(.3), L(4) - .15, .4); place(sfx, whoosh(.25), cue(W, 'take', line=4) + .2, .35); place(sfx, pop(860), cue(W, 'anything', line=4) - .1, .4)
place(sfx, buzzer(.15), cue(W, 'stuck', line=4) - .1, .2)
# cling film, no butter, no cream
place(sfx, crinkle(.7), cue(W, 'lay', line=5), .8); place(sfx, pop(640), cue(W, 'film', line=5) - .1, .35)
for w in ('butter', 'cream'): c0 = cue(W, w, line=5); place(sfx, pop(600), c0 - .1, .45); place(sfx, thud(120, .15, .5), c0 + .05)
# big burn, face, call + keep cooling
place(sfx, whoosh(.3), L(6) - .15, .4); place(sfx, pop(560), cue(W, 'big', line=6) - .1, .45); place(sfx, pop(680), cue(W, 'face', line=6) - .15, .45)
cK = cue(W, 'call', line=6)
for j, (lo, hi) in enumerate([(852, 1477), (852, 1477), (852, 1477)]): place(sfx, dtmf(lo, hi), cK - .15 + j * .17, .7)
place(sfx, ringback(.9), cK + .45, .4); place(sfx, pour(L(7) - cK), cK, .6); place(sfx, pop(760), cue(W, 'keep', line=6) - .1, .35)
# C: payoff strum + tambourine, 112 bpm, high-five claps
BC = 60 / 112; Dm, A, Bm, Gm = (50, 57, 62, 66, 69), (45, 52, 57, 61, 64), (47, 54, 59, 62, 66), (43, 50, 55, 59, 62)
t, k = L(7) - .05, 0
while t < TL['end']:
    ch = [Dm, A, Bm, Gm][int((t - L(7)) / (BC * 2)) % 4]; strum(music, ch, t, .8 if k % 2 == 0 else .5, up=k % 2 == 1, dur=.6)
    if k % 2 == 1: place(music, jingle(), t, .8)
    t += BC / 2; k += 1
place(sfx, whoosh(.35), L(7) - .1, .4); place(sfx, clap(), L(7) + .35, .8); place(sfx, clap(), L(7) + 1.0, .6)
place(sfx, pop(900), cue(W, 'tag', line=7), .5); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, scream=SC, extra=amb * .5, music_gain=.26, sfx_gain=.7)
