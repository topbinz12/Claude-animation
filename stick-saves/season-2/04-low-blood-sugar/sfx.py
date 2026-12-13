# S2E4 sound: supermarket muzak (electric piano bossa, F major, 100 bpm) + store chime -> dizzy wobble, cans clatter
# -> Ep 1 scream -> calm: strings pad + marimba (C major, 92 bpm) -> payoff: bossa back with a reed tune
from audio_lib import *
import os
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music = np.zeros(N), np.zeros(N)
T_GRAB, T_SCREAM = 1.4, 2.45

def epiano(m, dur=.9, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 4) + .2 * np.sin(2 * np.pi * f * 7 * t) * np.exp(-t * 25)
    return x * np.exp(-t * 2.2) * (1 + .15 * np.sin(2 * np.pi * 5 * t)) * np.minimum(1, t / .004) * .35 * g
def chord(ms, at, dur, g, buf=None):
    for m in ms: place(buf if buf is not None else music, epiano(m, dur, g), at)
def storechime(): out = np.zeros(int(1.4 * SR)); place(out, chime(midi(76), 1.0), 0); place(out, chime(midi(72), 1.2), .38); return out
def wobble(dur=.8):
    n = int(dur * SR); t = T(n); f = 420 * (1 - .45 * t / dur) * (1 + .06 * np.sin(2 * np.pi * 7 * t))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) * .3
def canhit(f): n = int(.25 * SR); t = T(n); return (np.sin(2 * np.pi * f * t) + .6 * np.sin(2 * np.pi * f * 2.4 * t)) * np.exp(-t * 22) * .5 + hp(rng.standard_normal(n), 3000) * np.exp(-t * 60) * .3
def fizz(dur=.6): n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 2500) * (np.exp(-t * 18) * .9 + .25 * (rng.random(n) > .97) * np.exp(-t * 3))
def sweep(f0, f1, dur=.6, g=.35):
    n = int(dur * SR); t = T(n); f = f0 * (f1 / f0) ** (t / dur); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) * g

# A: muzak bossa, F major (Fmaj7 Dm7 Gm7 C7), 100 bpm
BA = 60 / 100; FM = [(53, (64, 69, 72, 76)), (50, (65, 69, 72, 77)), (55, (65, 70, 74, 77)), (48, (64, 67, 70, 76))]
t, bar = 0.0, 0
while t < T_SCREAM - .1:
    root, ch = FM[bar % 4]
    place(music, pizz(root - 12, .5, .8), t); place(music, pizz(root - 5, .4, .6), t + 1.5 * BA)
    for bt in (0, 1.5, 2.5): chord(ch, t + bt * BA, .7, .5)
    t += 4 * BA; bar += 1
place(sfx, storechime(), .15, .45)
# dizzy: wobble tone, heartbeat, the muzak drags
place(sfx, wobble(.9), .6, .6); place(sfx, heartbeat(), .8, .5)
# grab: cans clatter, he slides down
place(sfx, thud(140, .12, .4), T_GRAB + .05)
for i, f in enumerate([1250, 980, 1430, 1100]): place(sfx, canhit(f), T_GRAB + .35 + i * .09, .7); place(sfx, canhit(f * 1.07), T_GRAB + .55 + i * .11, .35)
place(sfx, whoosh(.45, False), T_GRAB + .3, .45); place(sfx, thud(70, .35, .9), T_GRAB + .85)
cut = int((T_SCREAM - .1) * SR); music[cut:] *= 0; place(sfx, tapestop(.4), T_SCREAM - .45, .6)
# scream (Ep 1 take), boom, phone clatters
SC = scream_track(N, T_SCREAM - .16, os.path.join(os.path.dirname(__file__) or '.', '../engine/scream_ep1.wav'), 1.12, L(0) - .05)
place(sfx, boom(), T_SCREAM + .08, .7); place(sfx, canhit(700), T_SCREAM + .62, .5); place(sfx, click(), T_SCREAM + .64, .6)
place(sfx, whoosh(.7, True), L(0) - .1, .35)
# B: calm, C major (C Am F G), 92 bpm: strings pad + marimba arpeggio
BB = 60 / 92; CM = [(48, (60, 64, 67, 72)), (45, (57, 60, 64, 69)), (41, (57, 60, 65, 69)), (43, (59, 62, 67, 71))]
t0, t1 = L(0) + .2, LE(5) + .3; t = t0; k = 0
while t < t1:
    root, ch = CM[int((t - t0) // (BB * 4)) % 4]
    if k % 8 == 0: place(music, strings(ch[:3], BB * 4 + .3, .35), t); place(music, pizz(root, 1.0, .6), t)
    place(music, marimba(ch[[0, 1, 2, 3, 2, 1, 2, 3][k % 8]] + 12, .5, .45), t)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .3) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
music *= np.where(np.arange(N) < int(t0 * SR), 1, mf)
# line 0: symptom pops, sugar meter drops
for i, w in enumerate(['sweaty', 'shaky', 'confused']): place(sfx, pop(560 + i * 90), cue(W, w, line=0) - .05, .45)
place(sfx, ding(), cue(W, 'diabetes', line=0) - .05, .3); place(sfx, sweep(700, 180, .9), cue(W, 'sugar', line=0), 1)
# line 1: sit him up, reach, items fly in
place(sfx, whoosh(.3), L(1) + .1, .3); place(sfx, scribble(.25), cue(W, 'sugary', line=1) - .1, .35)
for i, w in enumerate(['juice', 'fizzy', 'sweets']): c0 = cue(W, w, line=1); place(sfx, whoosh(.25), c0 - .15, .3); place(sfx, pop(700 + i * 120), c0 + .2, .5)
# line 2: MOST PEOPLE GET THIS WRONG
place(sfx, buzzer(.35), L(2) - .05, .35); place(sfx, boom(.8), L(2) - .05, .25)
place(sfx, pop(520), cue(W, 'diet', line=2) - .15, .45); place(sfx, thud(90, .25, .8), cue(W, 'wont', line=2) - .05); place(sfx, buzzer(.2), cue(W, 'wont', line=2), .2)
place(sfx, ding(), cue(W, 'zero', line=2) + .25, .45)
# line 3: can opens, sugar climbs, sweets, sandwich
place(sfx, fizz(), L(3) - .1, .5); place(sfx, sweep(220, 880, 1.8, .25), L(3) + .3, 1)
place(sfx, pop(760), cue(W, 'more', line=3) - .1, .45); place(sfx, whoosh(.3), cue(W, 'sandwich', line=3) - .4, .3); place(sfx, pop(880), cue(W, 'sandwich', line=3), .4)
# line 4: no better -> dial
place(sfx, pop(480), L(4) + .05, .45); cE = cue(W, 'call', line=4)
for j, (lo, hi) in enumerate([(852, 1209), (941, 1336), (697, 1477)]): place(sfx, dtmf(lo, hi), cE + .1 + j * .17, .9)
for j in range(3): place(sfx, pop(620 + j * 80), cE + .05 + j * .12, .25)
place(sfx, ringback(.9), cE + .75, .5)
# line 5: passes out: low drone, heartbeat, NO stamps
place(sfx, lp(saw_pad(midi(36), LE(5) - L(5), .4), 400), L(5), .7)
for i in range(3): place(sfx, heartbeat(), L(5) + .2 + i * 1.1, .5)
place(sfx, pop(500), cue(W, 'passes', line=5), .4)
for w in ('food', 'drink'): place(sfx, thud(110, .2, .7), cue(W, w, line=5) - .05); place(sfx, buzzer(.15), cue(W, w, line=5), .15)
# C: payoff, the bossa returns (brighter) with a reed tune; friend slides in
t, bar = L(6) - .05, 0
while t < TL['end']:
    root, ch = FM[bar % 4]
    place(music, pizz(root - 12, .5, .9), t); place(music, pizz(root - 5, .4, .6), t + 1.5 * BA)
    for bt in (0, 1.5, 2.5): chord(ch, t + bt * BA, .6, .5)
    for j, m in enumerate([72, 74, 76, 79, 77, 76]): place(music, reed(m, .25, .7), t + j * BA * .5)
    t += 4 * BA; bar += 1
place(sfx, sparkle_sfx(), L(6) + .1, .45); place(sfx, whoosh(.4), cue(W, 'friend', line=6) - .3, .45); place(sfx, boing(300, .4), cue(W, 'friend', line=6) + .2, .3)
place(sfx, pop(900), cue(W, 'send', line=6), .5); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, scream=SC, music_gain=.26, sfx_gain=.7)
