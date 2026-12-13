# S2E3 sound: festival EDM (124 bpm, A minor) -> slow-mo: music drags down, muffled heartbeat, slowed gasp -> thump
# -> calm bed: soft saw pad + glock arpeggio (D major, 90 bpm) -> payoff: the beat comes back, crowd cheers
from audio_lib import *
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music = np.zeros(N), np.zeros(N)
T_SLOW, T_DOWN = 1.0, 2.55

def kick(): n = int(.28 * SR); t = T(n); f = 50 * (1 + 3 * np.exp(-t * 40)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)
def hat(): n = int(.05 * SR); return hp(rng.standard_normal(n), 7000) * np.exp(-T(n) * 90) * .35
def clap(): n = int(.18 * SR); t = T(n); return bp(rng.standard_normal(n), 900, 4000) * (np.exp(-t * 25) + .5 * np.exp(-np.maximum(0, t - .012) * 30) * (t > .012)) * .5
def sawlead(m, dur, g=.3): return saw_pad(midi(m), dur, g)
def crowd(dur, g=1.0):  # murmur / cheer: band-limited noise with slow swells
    n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 300, 2600) * (0.6 + .4 * np.sin(2 * np.pi * .6 * t) ** 2)
    return x * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .35 * g
def breath(dur=1.4, g=.5):  # soft in/out breath
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 400, 2200) * np.sin(np.pi * t / dur) ** 2 * g

# A: festival drop, A minor (Am F C G), 124 bpm, crowd under it
BA = 60 / 124; AM = [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]
t, k = 0.0, 0
while t < T_SLOW:
    place(music, kick(), t, .9); place(music, hat(), t + BA / 2, 1)
    if k % 2: place(music, clap(), t, .8)
    ch = AM[(k // 4) % 4]; place(music, saw_pad(midi(ch[0] - 24), BA * .9, .5), t)
    for j, m in enumerate([ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]): place(music, glock(m, .3, .35), t + j * BA / 4)
    t += BA; k += 1
place(sfx, crowd(T_SLOW + .3), 0, .9)
# B: slow-mo. tape-stop, then everything low and muffled: a dragging pad, heartbeat, slowed gasp
place(sfx, tapestop(.6), T_SLOW - .05, .8); place(sfx, whoosh(.5, False), T_SLOW, .4)
sl = lp(saw_pad(midi(33), T_DOWN - T_SLOW + .3, .5), 300); place(music, sl, T_SLOW + .05, .9)
place(sfx, lp(crowd(T_DOWN - T_SLOW + .2, .9), 500), T_SLOW, 1)
for i in range(2): place(sfx, heartbeat(), T_SLOW + .25 + i * .85, .7)
g = gasp(.55); g = signal.resample_poly(g, 3, 2); place(sfx, lp(g, 2500), T_SLOW + .25, 1.0)   # gasp, dragged ~1.5x slower
place(sfx, thud(55, .5, 1.2), T_DOWN, 1); place(sfx, boom(1.0), T_DOWN + .02, .5); place(sfx, thud(120, .15, .5), T_DOWN + .18)
place(sfx, whoosh(.5, True), L(0) - .35, .35); place(sfx, chime(1175, 1.2), L(0) + .1, .2)
# C: calm bed, D major (D A Bm G), 90 bpm: soft pad + glock arpeggio
BB = 60 / 90; DM = [(50, 62, 66, 69), (45, 61, 64, 69), (47, 62, 66, 71), (43, 62, 67, 71)]
t0, t1 = L(0) + .2, LE(5) + .3; t = t0; k = 0
while t < t1:
    ch = DM[int((t - t0) // (BB * 4)) % 4]
    if k % 8 == 0: place(music, saw_pad(midi(ch[0]), BB * 3.9, .22), t); place(music, pizz(ch[0] - 12, 1.2, .5), t)
    place(music, glock(ch[1 + (k % 3)] + 12, .9, .2), t)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .3) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
music *= np.where(np.arange(N) < int(t0 * SR), 1, mf)
place(sfx, crowd(LE(4) - L(0), .45), L(0), .6)   # festival murmur far away
place(sfx, pop(620), cue(W, 'thirty', line=0) - .1, .45); [place(sfx, tick(), cue(W, 'thirty', line=0) + .1 + i * .3, .3) for i in range(4)]
# shake + ask
cS = cue(W, 'shake', line=1)
for i in range(5): place(sfx, whoosh(.12, i % 2 == 0), cS + i * .13, .25)
place(sfx, pop(700), cue(W, 'are', line=1) - .1, .5)
# no answer: question pop; HELP! shout burst; head tilt
place(sfx, boing(260, .35), L(2) + .05, .3)
place(sfx, pop(520), cue(W, 'shout', line=2) - .05, .5); place(sfx, crowd(.9, 1.2), cue(W, 'help', line=2), .7)
place(sfx, creak(.5), cue(W, 'tilt', line=2), .25); place(sfx, pop(860), cue(W, 'lift', line=2), .35)
# breathing check: ticks each second + soft breaths
for i in range(int(LE(3) - L(3)) + 1): place(sfx, tick(), L(3) + i * .5, .3)
place(sfx, breath(1.2, .5), L(3) + .4, .6)
# legs up: lift, cooler slides under, thump
place(sfx, pop(620), cue(W, 'back', line=4), .35)
cR = cue(W, 'raise', line=4)
place(sfx, whoosh(.35, True), cR - .15, .45); place(sfx, scribble(.3), cR + .35, .4); place(sfx, thud(150, .14, .5), cR + .8)
# call triggers + phone (different digits from S2E2)
place(sfx, whoosh(.3), L(5) - .2, .4)
for c0 in (cue(W, 'not', 0, line=5), cue(W, 'not', 1, line=5)): place(sfx, pop(560), c0, .45)
for i in range(4): place(sfx, tick(), cue(W, 'minute', line=5) - .2 + i * .18, .3)
cE = cue(W, 'call', line=5) - .35
for j, (lo, hi) in enumerate([(941, 1336), (697, 1209), (770, 1336)]): place(sfx, dtmf(lo, hi), cE + .55 + j * .18)
place(sfx, ringback(.9), cE + 1.3, .55)
# D: payoff. the beat comes back (lighter), crowd cheers
t, k = L(6) - .05, 0
while t < TL['end']:
    place(music, kick(), t, .6); place(music, hat(), t + BA / 2, .8)
    ch = AM[(k // 4) % 4]
    for j, m in enumerate([ch[0] + 12, ch[2] + 12, ch[1] + 24, ch[2] + 12]): place(music, glock(m, .35, .3), t + j * BA / 4)
    t += BA; k += 1
place(sfx, crowd(TL['end'] - L(6) + .4, 1.3), L(6) - .1, .8); place(sfx, sparkle_sfx(), L(6) + .1, .5)
place(sfx, pop(900), cue(W, 'save', line=6), .5); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, music_gain=.24, sfx_gain=.7)
