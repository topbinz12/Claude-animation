# S2E5 sound: music-box lullaby -> record scratch -> silent ticks -> marimba bed (A minor, 96 bpm) -> lullaby payoff
from audio_lib import *
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music = np.zeros(N), np.zeros(N)
T_SCRATCH, T_TICK, T_MOM = 1.15, [1.35, 1.95, 2.55], 2.5

def babble(f=520, dur=.16):
    n = int(dur * SR); t = T(n); ph = np.cumsum(f * (1 + .25 * t / dur)) / SR; x = 2 * (ph % 1) - 1
    x = bp(x, 500, 1600) + .4 * bp(x, 2000, 3200); return x * np.sin(np.pi * t / dur) * .55
def pat():  # firm back blow: soft low thump + cloth
    n = int(.16 * SR); return thud(120, .16, .7)[:n] + bp(rng.standard_normal(n), 300, 1800) * np.exp(-T(n) * 45) * .35

# --- hook: lullaby, babble, block clack, then the scratch and silence
LUL = [(0, 72), (1, 69), (2, 65), (3, 72), (4, 69), (5, 65), (6, 74), (7, 72), (8, 70), (9, 69)]
BT = 60 / 92
for b, m in LUL:
    if b * BT < T_SCRATCH: place(music, musicbox(m, 1.2, .9), b * BT)
for b in range(0, 3): place(music, musicbox(53, 1.4, .5), b * 3 * BT)
place(sfx, babble(540), .05); place(sfx, babble(600), .4)
place(sfx, click(), .42, .6); place(sfx, pop(900), .93, .25)
fade = np.ones(N); i0 = int(T_SCRATCH * SR); fade[i0:] = 0; music *= fade
place(sfx, scratch(), T_SCRATCH - .03, 1.0)
for k, tk in enumerate(T_TICK): place(sfx, tick(), tk, 1.2); place(sfx, thud(48, .4, .55), tk + .02)
place(sfx, whoosh(.3), L(0) + .75 - .22, .5)
place(sfx, thud(260, .12, .35), T_MOM + .3 + .45)                      # phone lands on the sofa

# --- the steps: marimba arpeggio over a soft bass pulse (A minor), ducked under the voice
BEAT = 60 / 96
AM = [(57, 60, 64, 69), (53, 57, 60, 65), (48, 52, 55, 60), (55, 59, 62, 67)]   # Am F C G (marimba voicing)
ROOTS = [33, 29, 36, 31]
t0 = L(0) + .1; t1 = LE(5) + .3
arp(music, t0, t1, [[m + 12 for m in ch] for ch in AM], BEAT, marimba, .5, .5)
t = t0; k = 0
while t < t1:
    place(music, pizz(ROOTS[(k // 4) % 4], .5, .6), t); t += BEAT; k += 1
for i in range(int((t1 - L(4)) / BEAT)): place(music, tick(), L(4) + i * BEAT, .12)  # a clock-like pulse under the call
mf = np.ones(N); a, b = int((t1 - .3) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
music[int(t0 * SR):] *= mf[int(t0 * SR):]

# step 1: back blows
place(sfx, whoosh(.3), L(1) - .2, .4)
b0 = cue(W, 'five', line=2) + .15
for i in range(5): place(sfx, pat(), b0 + i * .46 + .11, 1.0); place(sfx, pop(700 + i * 60), b0 + i * .46 + .25, .12)
# step 2: turn over, chest pushes
place(sfx, whoosh(.45), cue(W, 'turn', line=3) - .05, .45)
cup = cue(W, 'up', line=3) + .15
for i in range(5): place(sfx, thud(180, .1, .45), cup + i * .36 + .09); place(sfx, pop(800 + i * 60), cup + i * .36 + .2, .12)
# step 3: call
place(sfx, whoosh(.3), L(4) - .2, .4)
for k, (lo, hi) in enumerate([(852, 1477), (697, 1209), (697, 1209)]): place(sfx, dtmf(lo, hi), L(4) + .55 + k * .2)
place(sfx, ringback(1.0), L(4) + 1.4, .7); place(sfx, siren(LE(4) - L(4) - 1.5), L(4) + 1.5, .18)
place(sfx, pop(520), cue(W, 'repeating', line=4), .4)
# myth-buster: stamps
cs, cu = cue(W, 'squeeze', line=5), cue(W, 'upside', line=5); cf = LE(5) - .5
for c, d in ((cs, .35), (cu, .3), (cf, .2)): place(sfx, whoosh(.22), c - .25, .3); place(sfx, buzzer(.3), c + d, .45); place(sfx, thud(90, .2, .5), c + d)
# payoff: ball pops out, the cry, the lullaby comes back
place(sfx, pop(1200), L(6) - .02, .7); place(sfx, crying(1.7), L(6) + .05, .8); place(sfx, sparkle_sfx(), L(6) + .4, .5)
for b, m in LUL + [(10, 72), (11, 77)]:
    if L(6) + b * BT < TL['end']: place(music, musicbox(m + 0, 1.2, 1.0), L(6) + .1 + b * BT); place(music, glock(m + 12, 1.0, .18), L(6) + .1 + b * BT)
for b in range(0, 5): place(music, strings([53, 57, 60], 3 * BT + .3, .25), L(6) + .1 + b * 3 * BT)
place(sfx, whoosh(.5, True), cue(W, 'send', line=6), .5)
place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, music_gain=.26, sfx_gain=.7)
