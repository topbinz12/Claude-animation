# S2E12 sound: match-day marching snare + brass stabs (Bb, 120) over a crowd bed -> the twist: rubber-band twang,
# slide whistle down, crowd hush, music drops out -> calm: ukulele strum in G (G Em C D), 92 bpm + shaker + soft bass
# -> quiz: three ticks, correct-answer chime -> payoff: drums + brass back with the crowd and claps
from audio_lib import *
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music, amb = np.zeros(N), np.zeros(N), np.zeros(N)
T_ROLL, T_MERGE = 1.25, 1.65
def brass(ms, dur=.35, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms: f = midi(m); ph = np.cumsum(2 * np.pi * f * (1 + .003 * np.sin(2 * np.pi * 5 * t)) / SR); x += 2 * ((ph / (2 * np.pi)) % 1) - 1
    x = lp(x, 1600) * .6 + lp(x, 3500) * .4 * np.exp(-t * 6)
    return x * np.minimum(1, t / .025) * np.minimum(1, (dur - t) / .06) * g * .12
def snare(g=1.0): n = int(.16 * SR); t = T(n); return (bp(rng.standard_normal(n), 1500, 8000) * np.exp(-t * 30) * .6 + np.sin(2 * np.pi * 200 * t) * np.exp(-t * 40) * .3) * g
def bass_drum(): return thud(60, .3, 1.0)
def shaker(): n = int(.07 * SR); t = T(n); return hp(rng.standard_normal(n), 5000) * np.exp(-((t - .02) / .02) ** 2) * .3
def crowd(dur, g=1.0): n = int(dur * SR); t = T(n); x = bp(rng.standard_normal(n), 400, 3000) * (.8 + .2 * np.sin(2 * np.pi * .7 * t)); return x * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .25 * g
def slide_down(dur=.6): n = int(dur * SR); t = T(n); f = 1700 * (380 / 1700) ** (t / dur); return np.sin(np.cumsum(2 * np.pi * f / SR)) * np.minimum(1, t / .02) * np.minimum(1, (dur - t) / .05) * .3
def twang(): n = int(.5 * SR); t = T(n); f = 180 + 60 * np.exp(-t * 12); return np.sin(np.cumsum(2 * np.pi * f / SR) + 2 * np.sin(2 * np.pi * 30 * t) * np.exp(-t * 6)) * np.exp(-t * 6) * .5
def kick_ball(): return thud(150, .1, .6)
def fwump(): n = int(.3 * SR); t = T(n); return lp(rng.standard_normal(n), 300) * np.exp(-t * 14) * .9
def snap(): n = int(.08 * SR); t = T(n); return (hp(rng.standard_normal(n), 1500) * np.exp(-t * 80) + np.sin(2 * np.pi * 900 * t) * np.exp(-t * 60) * .3) * .6
def swish(dur=.3): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * np.sin(np.pi * t / dur) * .3
def frost(): out = np.zeros(int(.8 * SR)); [place(out, chime(2000 + i * 330, .5) * .4, i * .06) for i in range(6)]; return out
def correct(): x = np.zeros(int(.9 * SR)); place(x, chime(1319, .6), 0); place(x, chime(1760, .8), .12); return x * .8
def clap(): n = int(.14 * SR); t = T(n); return bp(rng.standard_normal(n), 900, 5000) * (np.exp(-t * 40) + .5 * np.exp(-np.abs(t - .012) * 300)) * .6

# crowd bed on the pitch; hushed after the twist; back for the payoff
place(amb, crowd(T_ROLL + .1, 1.2), 0); place(amb, crowd(L(1) - T_MERGE, .35), T_MERGE)
place(amb, crowd(TL['total'] - L(8) + .2, 1.3), L(8) - .1)
# A: marching snare + bass drum + brass stabs in Bb at 120 until the twist
BA = 60 / 120; t = .02; k = 0
while t < T_ROLL - .02:
    place(music, snare(.9 if k % 4 == 0 else .55), t)
    if k % 4 in (0, 3): place(music, snare(.4), t + BA / 4)
    if k % 2 == 0: place(music, bass_drum(), t, .7)
    if k % 4 == 0: place(music, brass([58, 62, 65, 70] if (k // 4) % 2 == 0 else [60, 63, 67, 72], .3), t)
    t += BA / 2; k += 1
for i in range(5): place(sfx, kick_ball(), .15 + i * .22, .5)
# the twist: twang, slide whistle, music drops out, crowd hush; Mom runs on
place(sfx, twang(), T_ROLL + .03, .9); place(sfx, slide_down(.6), T_ROLL + .05, .8); place(sfx, whoosh(.3), T_ROLL - .05, .4)
place(sfx, thud(100, .25, .8), T_MERGE + .02); place(sfx, pop(640), T_MERGE + .08, .45)
for i in range(5): place(sfx, footstep(), T_MERGE + .35 + i * .12, .55)
# B: ukulele strum in G, 92 bpm (G Em C D) + shaker + soft bass
BB = 60 / 92; CH = [(55, 59, 62, 67), (52, 55, 59, 64), (48, 52, 55, 60), (50, 54, 57, 62)]; RT = [43, 40, 36, 38]
t0, t1 = L(0) - .1, LE(7) + .4; t = t0; k = 0
mb = np.zeros(N)
while t < t1:
    bar = int((t - t0) // (BB * 4)) % 4; pat = [1, 0, 1, 1, 0, 1, 1, 0][k % 8]
    if pat: [place(mb, ukulele(m, .4, .55 if k % 2 else .8), t + j * .01) for j, m in enumerate(CH[bar])]
    place(mb, shaker(), t, .6)
    if k % 8 in (0, 5): place(mb, pluck(midi(RT[bar]), .5) * .6, t)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .35) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
# duck the uke under the quiz countdown so the ticks read
qa, qb = int((cue(W, 'quiz', line=1)) * SR), int((L(2) - .1) * SR); mf[qa:qb] *= .45
music += mb * mf
# line 0: rolled ankle, stop playing, rest it
place(sfx, whoosh(.3), L(0) - .12, .4); place(sfx, pop(520), cue(W, 'rolled', line=0) - .1, .4); place(sfx, pop(620), cue(W, 'stop', line=0) - .1, .4)
for i in range(4): place(sfx, footstep(), L(0) + .3 + i * .35, .35)
place(sfx, thud(90, .15, .6), cue(W, 'rest', line=0) - .05); place(sfx, pop(720), cue(W, 'rest', line=0) - .1, .4)
# line 1 + gap: QUICK QUIZ, ticks, correct chime
place(sfx, whoosh(.35), L(1) - .12, .45); cq = cue(W, 'quiz', line=1); place(sfx, pop(700), cq - .1, .5)
tr = L(2) - .12
for i in range(3): place(sfx, tick(), cq + (tr - cq) * i / 3, .7)
place(sfx, correct(), tr + .02, .7); place(sfx, sparkle_sfx(), tr + .05, .3)
# line 2: ice, towel, 10 min
place(sfx, frost(), cue(W, 'ice', line=2) - .1, .5); place(sfx, swish(.35), cue(W, 'wrapped', line=2) - .05, .7); place(sfx, pop(660), cue(W, 'wrapped', line=2) - .1, .35)
place(sfx, fwump(), cue(W, 'wrapped', line=2) + .45, .5); ct = cue(W, 'ten', line=2); place(sfx, pop(760), ct - .1, .4)
for i in range(8): place(sfx, tick(), ct + .05 + i * .15, .25)
# line 3: skip heat, two days
place(sfx, whoosh(.3), L(3) - .12, .4); ch = cue(W, 'heat', line=3); place(sfx, sizzle(.5) * .5, ch - .15, .6); place(sfx, thud(110, .15, .6), ch + .15); place(sfx, buzzer(.12), ch + .15, .15)
for w in ('couple', 'days'): c0 = cue(W, w, line=3); place(sfx, swish(.2), c0 - .1, .6); place(sfx, thud(120, .12, .4), c0 + .1)
# line 4: bandage wraps, snug yes, tight no
place(sfx, whoosh(.3), L(4) - .12, .4); cb = cue(W, 'wrap', line=4)
for i in range(4): place(sfx, swish(.22), cb + i * .24, .6)
place(sfx, pop(640), cue(W, 'bandage', line=4) - .1, .35); place(sfx, ding(), cue(W, 'snug', line=4) - .05, .25); place(sfx, buzzer(.12), cue(W, 'tight', line=4) - .1, .15)
# line 5: raise it on a pillow
place(sfx, whoosh(.3), L(5) - .12, .4); place(sfx, whoosh(.4), cue(W, 'raise', line=5), .35); place(sfx, fwump(), cue(W, 'pillow', line=5) - .05, .6); place(sfx, pop(760), cue(W, 'pillow', line=5) - .15, .35)
# line 6: crack, bent, call
place(sfx, whoosh(.3), L(6) - .12, .4); place(sfx, snap(), cue(W, 'crack', line=6) - .05, .5); place(sfx, pop(600), cue(W, 'crack', line=6) - .1, .4); place(sfx, pop(700), cue(W, 'bent', line=6) - .1, .4)
cC = cue(W, 'call', line=6)
for j, (lo, hi) in enumerate([(852, 1477), (697, 1209), (697, 1209)]): place(sfx, dtmf(lo, hi), cC + j * .2, .6)
place(sfx, ringback(.9), cC + .75, .35)
# line 7: can't put weight on it (wobble), get it checked
place(sfx, whoosh(.3), L(7) - .12, .4); place(sfx, boing(200, .5), cue(W, 'weight', line=7) - .1, .4); place(sfx, pop(780), cue(W, 'get', line=7) - .1, .45)
# C: payoff, drums + brass back with the crowd
t, k = L(8) - .05, 0
while t < TL['end']:
    place(music, snare(.8 if k % 4 == 0 else .5), t)
    if k % 2 == 0: place(music, bass_drum(), t, .7)
    if k % 4 == 0: place(music, brass([[58, 62, 65, 70], [60, 63, 67, 72], [62, 65, 69, 74], [65, 69, 72, 77]][(k // 4) % 4], .4), t)
    if k % 4 == 2: place(sfx, clap(), t, .5)
    t += BA / 2; k += 1
place(sfx, whoosh(.35), L(8) - .1, .4); place(sfx, pop(900), cue(W, 'tag', line=8) - .05, .5); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, extra=amb * .5, music_gain=.26, sfx_gain=.7)
