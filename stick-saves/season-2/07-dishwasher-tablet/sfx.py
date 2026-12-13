# S2E7 sound: music-box lullaby (all calm) -> record scratch + buzzer + silence (WRONG) -> VHS rewind whirr + tape clunk
# -> calm: 8-bit chiptune (square arps, triangle bass, soft hats) in Bb, 96 bpm -> payoff: whistle tune + claps, 112 bpm
from audio_lib import *
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music = np.zeros(N), np.zeros(N)
T_RUSH, T_WRONG, T_REW = 1.15, 2.3, 3.6
T_LOCK = L(6) + 1.35

def sq(m, dur=.3, g=1.0, duty=.25):
    n = int(dur * SR); t = T(n); ph = (midi(m) * t) % 1
    return lp(np.where(ph < duty, 1.0, -1.0), 3200) * np.minimum(1, t / .004) * np.exp(-t * 7) * .22 * g
def tri(m, dur=.3, g=1.0):
    n = int(dur * SR); t = T(n); ph = (midi(m) * t) % 1
    return (4 * np.abs(ph - .5) - 1) * np.minimum(1, t / .004) * np.minimum(1, (dur - t) / .02) * .5 * g
def hat(): n = int(.05 * SR); t = T(n); return hp(rng.standard_normal(n), 6000) * np.exp(-t * 90) * .35
def clap(): n = int(.14 * SR); t = T(n); return bp(rng.standard_normal(n), 900, 5000) * (np.exp(-t * 40) + .5 * np.exp(-np.abs(t - .012) * 300)) * .7
def rewind(dur):
    n = int(dur * SR); t = T(n); f = 700 + 900 * ((t * 9) % 1)        # fast repeating up-chirps
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .25 + bp(rng.standard_normal(n), 1500, 6000) * (.5 + .5 * np.sin(2 * np.pi * 18 * t)) * .35
    return x * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .05)
def slosh(): n = int(.35 * SR); t = T(n); return lp(rng.standard_normal(n), 900) * np.sin(np.pi * t / .35) * (1 + np.sin(2 * np.pi * 7 * t)) * .3

# A: calm music box (G major lullaby) while Mae plays with the pods
mb = [67, 71, 74, 71, 72, 76, 74, 71, 67, 71, 74, 79]
for i, m in enumerate(mb):
    if i * .19 < T_WRONG - .1: place(music, musicbox(m + 12, .9, .8), .05 + i * .19)
for t0 in (.25, .85, 1.45): place(sfx, chew(), t0, .5)
for i in range(4): place(sfx, footstep(), .05 + i * .18, .6)
place(sfx, pop(880), .72, .45); place(sfx, gasp(.35), .74, .25)
# rush in with the water: whoosh, quick steps, slosh
place(sfx, whoosh(.35), T_RUSH - .1, .5)
for i in range(3): place(sfx, footstep(), T_RUSH + i * .12, .5)
place(sfx, slosh(), T_RUSH + .4, .6)
# WRONG: record scratch, buzzer, music stops dead
place(sfx, scratch(), T_WRONG - .05, 1.0); place(sfx, buzzer(.45), T_WRONG + .05, .45); place(sfx, thud(90, .25, .8), T_WRONG + .05)
place(sfx, pop(520), T_WRONG + .5, .35); place(sfx, pop(440), T_WRONG + .7, .35)
# VHS rewind whirr, then the tape clunks into play
place(sfx, click(), T_REW, .8); place(sfx, rewind(1.25), T_REW + .02, .75)
place(sfx, thud(160, .1, .6), T_REW + 1.27); place(sfx, click(), T_REW + 1.28, .9)
# B: chiptune bed, Bb major (Bb Gm Eb F), 96 bpm
BB = 60 / 96
CH = [(46, (70, 74, 77, 82)), (43, (67, 70, 74, 79)), (39, (67, 70, 75, 79)), (41, (69, 72, 77, 81))]
t0, t1 = L(1) - .1, LE(5) + .3; t = t0; k = 0
while t < t1:
    root, ch = CH[int((t - t0) // (BB * 4)) % 4]
    place(music, sq(ch[[0, 1, 2, 3, 2, 1, 2, 1][k % 8]], .28, .7), t)
    if k % 2 == 0: place(music, tri(root, BB * .9, .8), t)
    if k % 2 == 1: place(music, hat(), t, .6)
    if k % 8 == 0: place(music, thud(60, .15, .35), t)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .3) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
music *= np.where(np.arange(N) < int(t0 * SR), 1, mf)
# quiz: game-show countdown, buttons, reveal (NO = right)
place(sfx, whoosh(.3), L(1) - .15, .45)
dq = L(2) - L(1)
for i in range(3): place(sfx, tick(), L(1) + i * dq / 3, .9); place(sfx, pop([760, 640, 520][i]), L(1) + i * dq / 3 + .02, .3)
place(sfx, pop(600), cue(W, 'yes', line=1) - .1, .45); place(sfx, pop(700), cue(W, 'no', line=1) - .1, .45)
place(sfx, click(), L(2) - .05, .8); place(sfx, ding(), L(2), .5); place(sfx, buzzer(.12), L(2) + .02, .12)
# why not: throat, airway, stamp
place(sfx, pop(560), cue(W, 'throat', line=2) - .1, .4); place(sfx, pop(660), cue(W, 'airway', line=2) - .1, .4)
place(sfx, thud(110, .18, .7), L(2) + 1.0 + .8)
# nothing to eat or drink
place(sfx, whoosh(.3), L(3) - .15, .4)
for w in ('eat', 'drink'): place(sfx, pop(620), cue(W, w, line=3) - .1, .45); place(sfx, thud(120, .15, .5), cue(W, w, line=3) + .05)
place(sfx, click(), L(3) + .7, .5)
# find the packet: what, when, how much; call
place(sfx, pop(520), cue(W, 'packet', line=4) - .1, .4)
for w, f in (('what', 600), ('when', 700), ('how', 800)): place(sfx, pop(f), cue(W, w, line=4) - .05, .4)
cC = cue(W, 'call', line=4)
for j, (lo, hi) in enumerate([(852, 1209), (852, 1209), (941, 1336)]): place(sfx, dtmf(lo, hi), cC - .2 + j * .17, .8)
place(sfx, ringback(.9), cC + .5, .45); place(sfx, sparkle_sfx(), cue(W, 'even', line=4) - .1, .35)
# keep checking, take the packet
place(sfx, whoosh(.3), L(5) - .15, .4); place(sfx, pop(720), cue(W, 'checking', line=5) - .1, .4); place(sfx, whoosh(.25), cue(W, 'take', line=5) - .1, .35)
# C: payoff. Tub goes up, cupboard shuts, lock clicks; whistle tune + claps
place(sfx, whoosh(.4), L(6) - .1, .45); place(sfx, thud(200, .1, .5), L(6) + .75); place(sfx, click(), L(6) + .85, .9); place(sfx, sparkle_sfx(), L(6) + .9, .45)
BC = 60 / 112; t = L(6) - .05; k = 0
while t < TL['end']:
    root, ch = CH[(k // 8) % 4]
    place(music, sq(ch[k % 4] + 12, .2, .45), t)
    if k % 2 == 0: place(music, tri(root, BC * .9, .7), t)
    if k % 4 == 2: place(music, clap(), t, .6)
    t += BC / 2; k += 1
place(music, whistle([77, 79, 81, 82, 81, 77, 74, 77], BC / 2) * 1.3, T_LOCK)
place(sfx, pop(900), cue(W, 'send', line=6) - .05, .5); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, music_gain=.26, sfx_gain=.7)
