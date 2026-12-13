# S2E6 sound: countdown (clock ticks + low synth pulse + riser) -> psst + stinger, ringing -> door bang, Mom's "LEO!" (af_sarah)
# -> calm: harp-like plucks + soft pad in E major, 80 bpm, running tap under the rinse -> payoff: bright plucks + claps
from audio_lib import *
import os
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music = np.zeros(N), np.zeros(N)
T_SPRAY, T_DOOR = 1.95, 2.75

def pulse(f=55, dur=.45): n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 6) * .8
def hiss(dur=.5): n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 2000) * np.exp(-t * 6) * np.minimum(1, t / .01) * .7
def ring(dur=.9): n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 3100 * t) * np.exp(-t * 2.5) * .08
def tap_water(dur): n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 500, 4000) * (0.8 + .2 * np.sin(2 * np.pi * 9 * t)); return x * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .22
def harp(m, dur=1.2, g=1.0): return pluck(midi(m), dur) * g * .8

# A: countdown 3-2-1
for i in range(3):
    t0 = .15 + i * .6
    place(sfx, tick(), t0, .8); place(sfx, tick(), t0 + .3, .5); place(music, pulse(55 + i * 6), t0, 1)
    place(sfx, pop([520, 620, 760][i]), t0 + .02, .4)
place(music, riser(1.8) * .8, .15)
# spray: hiss + stinger, then a ringing ear-whine; bottle clatters
place(sfx, hiss(.6), T_SPRAY, 1); place(sfx, boom(1.0), T_SPRAY + .02, .55); place(sfx, ring(1.0), T_SPRAY + .1, 1)
place(sfx, thud(160, .12, .5), T_SPRAY + .5); place(sfx, click(), T_SPRAY + .52, .5)
# door bangs open, Mom shouts his name
place(sfx, thud(80, .3, 1), T_DOOR + .02); place(sfx, whoosh(.3), T_DOOR - .15, .4)
SH = scream_track(N, T_DOOR + .12 - .48, os.path.join(os.path.dirname(__file__) or '.', 'audio/shout_af_sarah.wav'), 1.0, L(0) - .05)
place(sfx, whoosh(.6, True), L(0) - .1, .35)
# B: calm harp + pad, E major (E C#m A B), 80 bpm
BB = 60 / 80; EM = [(52, (64, 68, 71, 76)), (49, (61, 64, 68, 73)), (45, (61, 64, 69, 73)), (47, (63, 66, 71, 75))]
t0, t1 = L(0) + .2, LE(5) + .3; t = t0; k = 0
while t < t1:
    root, ch = EM[int((t - t0) // (BB * 4)) % 4]
    if k % 8 == 0: place(music, saw_pad(midi(root), BB * 3.9, .16), t); place(music, pizz(root - 12, 1.0, .5), t)
    place(music, harp(ch[[0, 1, 2, 3, 2, 1, 3, 2][k % 8]], 1.0, .5), t)
    if k % 6 == 3: place(music, glock(ch[3] + 12, .6, .12), t + BB / 4)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .3) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
music *= np.where(np.arange(N) < int(t0 * SR), 1, mf)
# running tap from "water" through the rinsing scenes
cW = cue(W, 'water', line=0); place(sfx, click(), cW - .2, .6); place(sfx, tap_water(LE(4) - cW + .2), cW - .15, 1)
place(sfx, pop(620), cW - .05, .4); place(sfx, pop(780), cue(W, 'now', line=0) - .05, .4)
# rinse labels
for w, f in (('clean', 600), ('not', 520), ('hold', 680), ('gently', 760)): place(sfx, pop(f), cue(W, w, line=1) - .05, .35)
# myth -> flip -> truth: 20 minutes, clock ticks
place(sfx, buzzer(.25), L(2) + .02, .3); place(sfx, whoosh(.3), cue(W, 'truth', line=2) - .15, .45); place(sfx, ding(), cue(W, 'truth', line=2) + .2, .45)
for i in range(8): place(sfx, tick(), cue(W, 'twenty', line=2) - .2 + i * .2, .3)
# no rubbing
place(sfx, boing(240, .3), L(3) + .4, .25); place(sfx, thud(110, .2, .7), cue(W, 'rub', line=3) - .15); place(sfx, buzzer(.15), cue(W, 'rub', line=3) - .1, .15)
# bleach / oven cleaner, call
for w in ('bleach', 'oven'): place(sfx, pop(560), cue(W, w, line=4) - .1, .45)
cC = cue(W, 'call', line=4)
for j, (lo, hi) in enumerate([(770, 1209), (852, 1336), (941, 1477)]): place(sfx, dtmf(lo, hi), cC - .2 + j * .17, .8)
place(sfx, ringback(.9), cC + .5, .5); place(sfx, pop(700), cue(W, 'keep', line=4), .35)
# bottle + label + doctors
place(sfx, whoosh(.35), L(5) - .15, .4); place(sfx, sparkle_sfx(), cue(W, 'label', line=5) - .1, .4); place(sfx, pop(900), cue(W, 'doctors', line=5) - .2, .4)
# C: payoff, bright plucks + claps, lock click
BC = 60 / 108; t = L(6) - .05; k = 0
while t < TL['end']:
    root, ch = EM[(k // 8) % 4]
    place(music, harp(ch[k % 4] + 12, .8, .5), t)
    if k % 4 == 2: place(music, bp(rng.standard_normal(int(.12 * SR)), 900, 4000) * np.exp(-T(int(.12 * SR)) * 30) * .5, t)
    if k % 8 == 0: place(music, pizz(root, .8, .7), t)
    t += BC / 2; k += 1
place(sfx, click(), L(6) + .35, .8); place(sfx, thud(300, .08, .4), L(6) + .37)
place(sfx, pop(900), cue(W, 'follow', line=6), .5); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, scream=SH, music_gain=.26, sfx_gain=.7)
