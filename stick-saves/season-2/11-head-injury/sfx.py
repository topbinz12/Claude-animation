# S2E11 sound: lo-fi skate beat (boom-bap 88 + Rhodes) with board rolling on concrete -> ollie pop, air whoosh, board clatter,
# music cuts dead, crowd "OOOH!" + a faint ring -> phone shutter clicks -> Sam's whistle blast -> calm: Rhodes lo-fi in F, 80 bpm,
# brushed kit + vinyl crackle -> myth buzzer / truth ding -> payoff: beat returns brighter at 96 with claps, a clean landing, cheer
from audio_lib import *
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music, amb = np.zeros(N), np.zeros(N), np.zeros(N)
T_LAND, T_CROWD, T_SAM = 1.0, 1.3, 2.35
_rc = {}
def rhodes(m, dur=1.2, g=1.0):
    if m not in _rc:
        n = int(2.4 * SR); t = T(n); f = midi(m)
        x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3) + .2 * np.sin(2 * np.pi * 7 * f * t) * np.exp(-t * 30)) * np.exp(-t * 1.4)
        _rc[m] = x * (1 + .18 * np.sin(2 * np.pi * 4.8 * t)) * np.minimum(1, t / .004)
    x = _rc[m][:int(dur * SR)].copy(); x[-300:] *= np.linspace(1, 0, 300); return x * g * .4
def kick(): return thud(55, .32, 1.0)
def snare(br=False):
    n = int(.2 * SR); t = T(n); x = bp(rng.standard_normal(n), 1200, 7000) * np.exp(-t * (18 if br else 28)) * (.35 if br else .6)
    return x + (0 if br else np.sin(2 * np.pi * 185 * t) * np.exp(-t * 35) * .4)
def hat(): n = int(.05 * SR); t = T(n); return hp(rng.standard_normal(n), 7000) * np.exp(-t * 90) * .25
def clap(): n = int(.14 * SR); t = T(n); return bp(rng.standard_normal(n), 900, 5000) * (np.exp(-t * 40) + .5 * np.exp(-np.abs(t - .012) * 300)) * .6
def beat(buf, t0, t1, bpm, g=1.0, swing=.06, brush=False, claps=False):
    b = 60 / bpm; k = 0; t = t0
    while t < t1:
        st = k % 8; sw = swing * b if k % 2 else 0
        if st in (0, 5) and not brush: place(buf, kick(), t, .8 * g)
        if brush and st in (0, 4): place(buf, kick(), t, .45 * g)
        if st in (2, 6): place(buf, snare(brush), t, (.6 if brush else .7) * g);
        if claps and st in (2, 6): place(buf, clap(), t + .01, .5 * g)
        place(buf, hat(), t + sw, (.5 if k % 2 else .7) * g * (.6 if brush else 1))
        t += b / 2; k += 1
def chords(buf, t0, t1, bpm, prog, g=1.0):
    b = 60 / bpm; t = t0; i = 0
    while t < t1:
        for j, m in enumerate(prog[i % len(prog)]): place(buf, rhodes(m, b * 3.6, g * (.8 if j else 1)), t + j * .012)
        place(buf, rhodes(prog[i % len(prog)][0] - 12, b * 3.6, g * .9), t)
        t += b * 4; i += 1
def roll(dur): n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 220) * 1.6 + bp(rng.standard_normal(n), 900, 2500) * .08 * (1 + np.sin(2 * np.pi * 9 * t)); return x * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .05) * .5
def ollie(): x = np.zeros(int(.2 * SR)); place(x, click(), 0, 1.0); place(x, thud(160, .1, .8), 0); return x
def clack(f=900): n = int(.09 * SR); t = T(n); return (bp(rng.standard_normal(n), f * .6, f * 2) * .6 + np.sin(2 * np.pi * f * t) * .3) * np.exp(-t * 45)
def crowd_ooh(dur=1.0, n_v=9):
    n = int(dur * SR); t = T(n); out = np.zeros(n)
    for v in range(n_v):
        f0 = 170 + v * 14 + rng.random() * 10; f = f0 * (1.12 - .2 * t / dur); ph = np.cumsum(2 * np.pi * f / SR)
        x = 2 * ((ph / (2 * np.pi)) % 1) - 1; x = bp(x, 260, 950) + .3 * bp(x, 950, 1300)
        out += x * np.minimum(1, t / (.05 + rng.random() * .08))
    return lp(out, 1400) * np.minimum(1, (dur - t) / .35) * .08
def cheer(dur=1.6): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 500, 3500) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .5) * .3 + crowd_ooh(dur, 6) * .6
def shutter(): x = np.zeros(int(.12 * SR)); place(x, click(), 0, .9); place(x, click(), .06, .6); return x
def blast(dur=.45): n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 2900 * t + 3 * np.sin(2 * np.pi * 38 * t)) * np.minimum(1, t / .01) * np.minimum(1, (dur - t) / .04) * .35
def ring(dur=1.2): n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 4200 * t) * np.exp(-t * 2.5) * np.minimum(1, t / .05) * .05
def crackle(dur): n = int(dur * SR); x = np.zeros(n); k = rng.random(n) > .9992; x[k] = rng.uniform(-1, 1, k.sum()); return bp(x, 1000, 6000) * 4 + lp(rng.standard_normal(n), 400) * .01
def birds(dur):
    out = np.zeros(int(dur * SR))
    for i in range(int(dur / 1.3)): place(out, tweet(), .3 + i * 1.3 + rng.random() * .4, .25)
    return out

# park ambience outdoors: distant birds + wheels on concrete; indoor scenes: clock
place(amb, birds(L(5) - .2), 0, .8); place(amb, birds(TL['total'] - L(7)), L(7), .8)
n = int((L(7) - L(5)) * SR); k = 0
while L(5) + k * .5 < L(7) - .1: place(amb, tick(), L(5) + k * .5, .25); k += 1
# A: lo-fi boom-bap at 88 + Rhodes (Dm9 G13 Cmaj9 A7), until the landing
PA = [(62, 65, 69, 72, 76), (55, 59, 64, 65, 71), (60, 64, 67, 71, 74), (57, 61, 64, 67, 71)]
beat(music, .02, T_LAND, 88); chords(music, .02, T_LAND, 88, PA, .8)
place(sfx, roll(.62), 0, .9); place(sfx, ollie(), .6, .9); place(sfx, whoosh(.4), .64, .45)
# landing: soft body thud, board clatter, music cuts dead, crowd OOOH, faint ring
mute = np.ones(N); a = int((T_LAND - .01) * SR); mute[a:a + int(.03 * SR)] = np.linspace(1, 0, int(.03 * SR)); mute[a + int(.03 * SR):] = 0; music *= mute
place(sfx, thud(85, .3, .9), T_LAND); place(sfx, thud(140, .12, .5), T_LAND + .02)
for i, d in enumerate((.05, .16, .24, .36)): place(sfx, clack(800 + i * 120), T_LAND + d, .7 - i * .12)
place(sfx, roll(.6) * np.linspace(1, 0, int(.6 * SR)), T_LAND + .38, .6)
place(sfx, crowd_ooh(1.1), T_LAND + .05, 1.0); place(sfx, ring(1.4), T_LAND + .05, 1.0)
# crowd rushes in, phones up, shutter clicks
for i in range(5): place(sfx, footstep(), T_CROWD + i * .1, .5)
for i, d in enumerate((.45, .6, .72, .9, 1.0)): place(sfx, shutter(), T_CROWD + d, .6)
place(sfx, pop(560), T_CROWD + .45, .4)
# Sam: whistle blast, "PHONES DOWN!"
place(sfx, blast(.45), T_SAM + .05, .9); place(sfx, pop(700), T_SAM + .1, .45)
for i in range(3): place(sfx, footstep(), T_SAM + i * .11, .55)
# B: Rhodes lo-fi in F, 80 bpm (Fmaj7 Em7 Dm7 Cmaj7), brushed kit + vinyl crackle
PB = [(53, 57, 60, 64), (52, 55, 59, 62), (50, 53, 57, 60), (48, 52, 55, 59)]
t0, t1 = L(0) - .1, LE(6) + .4
mb = np.zeros(N); beat(mb, t0 + 60 / 80 * 4, t1, 80, .6, brush=True); chords(mb, t0, t1, 80, PB, .75); place(mb, crackle(t1 - t0), t0, 1.0)
mf = np.ones(N); a, b = int((t1 - .35) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0; music += mb * mf
# line 0: sit him down, no more skating
place(sfx, whoosh(.3), L(0) - .12, .4); place(sfx, pop(520), cue(W, 'hit', line=0) - .1, .4); place(sfx, pop(620), cue(W, 'sit', line=0) - .1, .4)
place(sfx, pop(720), cue(W, 'no', line=0) - .1, .4); place(sfx, thud(110, .15, .6), cue(W, 'skating', line=0)); place(sfx, buzzer(.12), cue(W, 'skating', line=0), .15)
# line 1: peas + towel
place(sfx, whoosh(.3), L(1) - .15, .4); place(sfx, sparkle_sfx(), cue(W, 'frozen', line=1) - .1, .3); place(sfx, pop(640), cue(W, 'frozen', line=1) - .1, .4)
for i in range(8): place(sfx, bp(rng.standard_normal(int(.03 * SR)), 2500, 8000) * np.exp(-T(int(.03 * SR)) * 90) * .4, cue(W, 'peas', line=1) - .05 + i * .05)
place(sfx, whoosh(.35), cue(W, 'wrapped', line=1) - .05, .4); place(sfx, pop(760), cue(W, 'wrapped', line=1) - .1, .4); place(sfx, pop(860), cue(W, 'wrapped', line=1) + .6, .3)
# line 2: never ice on bare skin
place(sfx, whoosh(.3), L(2) - .12, .4); place(sfx, clink := np.sin(2 * np.pi * 2600 * T(int(.4 * SR))) * np.exp(-T(int(.4 * SR)) * 16) * .25, cue(W, 'ice', line=2) - .15, .8)
place(sfx, thud(110, .15, .6), cue(W, 'ice', line=2) + .05); place(sfx, buzzer(.12), cue(W, 'ice', line=2) + .05, .15)
# line 3: watch him, the three signs, call
place(sfx, whoosh(.3), L(3) - .15, .4); place(sfx, pop(560), cue(W, 'watch', line=3) - .1, .4)
for w, f in (('sleepy', 600), ('sick', 680), ('confused', 760)): place(sfx, pop(f), cue(W, w, line=3) - .1, .45)
cC = cue(W, 'call', line=3)
for j, (lo, hi) in enumerate([(852, 1477), (697, 1209), (697, 1209)]): place(sfx, dtmf(lo, hi), cC + .25 + j * .2, .6)
place(sfx, ringback(.9), cC + .95, .35)
# line 4: clear fluid, emergency
place(sfx, whoosh(.3), L(4) - .12, .4); place(sfx, pop(620), cue(W, 'clear', line=4) - .05, .4)
place(sfx, pop(720), cue(W, 'nose', line=4) - .1, .4); place(sfx, pop(820), cue(W, 'ears', line=4) - .1, .4)
cE = cue(W, 'emergency', line=4); place(sfx, siren(LE(4) - cE + .4) * .8, cE - .2, .3); place(sfx, thud(90, .2, .7), cE - .1)
# line 5: MYTH buzzer, TRUTH ding
place(sfx, whoosh(.35), L(5) - .12, .45); place(sfx, buzzer(.3), L(5) + .02, .25); place(sfx, thud(110, .15, .6), cue(W, 'awake', line=5) + .1)
place(sfx, whoosh(.3), cue(W, 'truth', line=5) - .25, .4); place(sfx, ding(), cue(W, 'truth', line=5) - .1, .35); place(sfx, pop(640), cue(W, 'sleep', line=5) - .15, .35)
# line 6: an adult stays, 24 hrs clock sweep
place(sfx, pop(600), cue(W, 'adult', line=6) - .1, .35); c24 = cue(W, 'twentyfour', line=6)
for i in range(10): place(sfx, tick(), c24 + i * .1, .3)
place(sfx, ding(), c24 + 1.05, .25)
# C: payoff: beat returns brighter at 96 with claps + Rhodes (Dm9 G13 Cmaj9 A7); helmet click, clean landing, cheer
beat(music, L(7) - .05, TL['end'], 96, .9, claps=True); chords(music, L(7) - .05, TL['end'], 96, PA, .8)
cH = cue(W, 'helmet', line=7); place(sfx, click(), cH + .3, .9); place(sfx, sparkle_sfx(), cH + .32, .3); place(sfx, pop(700), cH - .1, .4)
r0 = L(7) + .9; place(sfx, roll(.5), r0, .8); place(sfx, ollie(), r0 + .48, .9); place(sfx, whoosh(.35), r0 + .5, .4); place(sfx, thud(150, .12, .8), r0 + .9); place(sfx, clack(900), r0 + .92, .4)
place(sfx, cheer(1.6), r0 + .95, .9); place(sfx, pop(900), cue(W, 'send', line=7) - .1, .5); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, extra=amb * .5, music_gain=.26, sfx_gain=.7)
