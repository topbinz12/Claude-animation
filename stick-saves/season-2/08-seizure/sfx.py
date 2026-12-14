# S2E8 sound: the game's synthwave arp is already stuttering when we open (glitch loop, pitch sinks, cuts at the voice);
# chair clatter + controller + headset clack; no scream (sister's frozen silence) -> calm: kalimba in A (A F#m D E) 76 bpm
# + soft pad -> "spot the mistakes": tick-tock + pizz bass, a game "bwomp" per mistake -> stopwatch ticks, 911 dial
# -> payoff: synthwave back with gated snare + a level-complete jingle
from audio_lib import *
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music, amb = np.zeros(N), np.zeros(N), np.zeros(N)
def sq(m, dur, g=1.0, cut=2400):   # soft square lead
    n = int(dur * SR); t = T(n); x = np.sign(np.sin(2 * np.pi * midi(m) * t)) * .5 + np.sin(2 * np.pi * midi(m) * t) * .5
    return lp(x, cut) * np.exp(-t * 5) * np.minimum(1, t / .005) * g * .22
def kalimba(m, dur=1.2, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.2) + .35 * np.sin(2 * np.pi * f * 5.95 * t) * np.exp(-t * 16) + .15 * hp(rng.standard_normal(n), 3000) * np.exp(-t * 120)
    return x * np.minimum(1, t / .002) * g * .4
def kick(): n = int(.25 * SR); t = T(n); return np.sin(2 * np.pi * (50 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 12) * .9
def snare(g=1.0): n = int(.2 * SR); t = T(n); return (bp(rng.standard_normal(n), 1200, 7000) * np.exp(-t * 14) * .5 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 35) * .3) * g
def hat(g=1.0): n = int(.05 * SR); t = T(n); return hp(rng.standard_normal(n), 7000) * np.exp(-t * 90) * .25 * g
def bwomp(): n = int(.45 * SR); t = T(n); f = 330 * (110 / 330) ** (t / .45); x = np.sign(np.sin(np.cumsum(2 * np.pi * f / SR))); return lp(x, 1500) * np.exp(-t * 4) * .3
def clack(): n = int(.06 * SR); t = T(n); return bp(rng.standard_normal(n), 2000, 6000) * np.exp(-t * 90) * .6
def jingle():
    x = np.zeros(int(1.2 * SR))
    for i, m in enumerate([69, 73, 76, 81, 85, 88]): place(x, sq(m, .25, 1.2, 4000), i * .07)
    place(x, sq(93, .6, 1.4, 5000), .45); return x

# room tone + faint rain on the window
place(amb, hp(rng.standard_normal(N), 2500) * .015, 0)
# HOOK: synthwave arp loop in A minor at 128, stutter-repeating a 1/8 slice, pitch sinking, cut at the voice
BA = 60 / 128; arp = [57, 60, 64, 69, 64, 60, 57, 64]
slc = np.zeros(int(BA / 2 * SR) + 400)
for j in range(2): place(slc, sq(arp[j] + 12, BA / 4, 1.0, 3000), j * BA / 4)
place(slc, kick() * .6, 0)
t, k = 0.0, 0
while t < L(0) - .08:
    rate = 1 - .35 * (t / L(0)); seg = np.interp(np.arange(0, len(slc) - 1, rate), np.arange(len(slc)), slc)
    place(music, seg * (1 - .3 * (t / L(0))), t); t += BA / 2 * (1.0 if k < 3 else .5); k += 1
place(music, saw_pad(midi(45), L(0), .12), 0)
place(sfx, thud(90, .3, .9), .0); place(sfx, clang(420, .5) * .35, .02); place(sfx, clack(), .12); place(sfx, clack(), .2, .7)
place(sfx, whoosh(.3), L(0) - .12, .4)
# CALM BED: kalimba in A, 76 bpm (A F#m D E), soft pad + light kick; ducked under the quiz search
BB = 60 / 76; CH = [(57, 61, 64, 69), (54, 57, 61, 66), (50, 54, 57, 62), (52, 56, 59, 64)]
t0, t1 = L(0) - .05, LE(7) + .4; mb = np.zeros(N); t = t0; k = 0
while t < t1:
    bar = int((t - t0) // (BB * 4)) % 4; c = CH[bar]
    pat = [0, 2, 1, 3, 2, 1, 3, 2][k % 8]; place(mb, kalimba(c[pat] + 12, 1.0, .9 if k % 2 == 0 else .6), t)
    if k % 8 == 0: place(mb, saw_pad(midi(c[0] - 12), BB * 4, .1), t); place(mb, pluck(midi(c[0] - 12), .9) * .5, t)
    if k % 4 == 0: place(mb, kick() * .35, t)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .35) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
qa, qb = int((L(2) - .1) * SR), int((L(3) + .2) * SR); mf[qa:qb] *= .4
music += mb * mf
# line 0: seizure, don't hold him down
place(sfx, pop(600), cue(W, 'seizure', line=0) - .1, .45); place(sfx, buzzer(.1), cue(W, 'hold', line=0) - .05, .12)
# line 1: chair + controller slide away, pillow fwump
cm = cue(W, 'move', line=1); place(sfx, whoosh(.5), cm, .5); place(sfx, creak(.5) * .3, cm + .05); place(sfx, pop(640), cm - .1, .35)
cc = cue(W, 'cushion', line=1); place(sfx, whoosh(.35), cc - .2, .4); place(sfx, lp(rng.standard_normal(int(.3 * SR)), 300) * np.exp(-T(int(.3 * SR)) * 14) * .8, cc + .2); place(sfx, pop(760), cc - .1, .35)
# line 2 + pause: SPOT THE MISTAKES, tick-tock + pizz bass while you look
place(sfx, whoosh(.4), L(2) - .12, .45); place(sfx, pop(700), L(2) + .05, .5)
cs = cue(W, 'mistakes', line=2) + .4
t = cs; i = 0
while t < L(3) - .1: place(sfx, tick(), t, .5 if i % 2 == 0 else .3); place(music, pizz([45, 52][i % 2], .3) * .5, t); t += .3; i += 1
# line 3: three "bwomps", ALL WRONG
for w in ('holding', 'spoon', 'drink'): place(sfx, bwomp(), cue(W, w, line=3) - .05, .6)
place(sfx, thud(80, .3, 1.0), cue(W, 'all', line=3) - .02); place(sfx, buzzer(.25), cue(W, 'all', line=3), .2)
# line 4: two NO stamps
place(sfx, whoosh(.3), L(4) - .12, .4)
for w, d in (('nothing', .25), ('fingers', .05)): place(sfx, whoosh(.25), cue(W, w, line=4) - .3, .35); place(sfx, thud(120, .15, .7), cue(W, w, line=4) + d)
# line 5: stopwatch ticks, 5 min ding, dial 911
place(sfx, whoosh(.3), L(5) - .12, .4); ct = cue(W, 'time', line=5); cC = cue(W, 'call', line=5)
place(sfx, click(), ct - .05, .6); t = ct
while t < cC: place(sfx, tick(), t, .35); t += .25
place(sfx, ding(), cue(W, 'five', line=5) - .05, .3); place(sfx, pop(620), cue(W, 'first', line=5) - .1, .4)
for j, (lo, hi) in enumerate([(852, 1477), (697, 1209), (697, 1209)]): place(sfx, dtmf(lo, hi), cC + .45 + j * .2, .6)
place(sfx, ringback(.9), cC + 1.2, .35)
# line 6: two cards
place(sfx, whoosh(.3), L(6) - .12, .4); place(sfx, pop(560), L(6), .35)
for w in ('hurt', 'wake'): place(sfx, pop(700), cue(W, w, line=6) - .15, .45); place(sfx, pop(900), cue(W, w, line=6) + .25, .3)
# line 7: shaking stops (soft settle), roll, I'm here
place(sfx, whoosh(.3), L(7) - .12, .4); place(sfx, whoosh(.6, up=False), cue(W, 'stops', line=7) - .2, .35)
place(sfx, whoosh(.5), cue(W, 'roll', line=7), .5); place(sfx, chime(1319, .8), cue(W, 'side', line=7) - .05, .3); place(sfx, sparkle_sfx(), cue(W, 'stay', line=7), .3)
# PAYOFF: synthwave back (arp + gated snare) + level-complete jingle
place(sfx, jingle(), L(8) - .05, .55); t, k = L(8) + .1, 0
while t < TL['end']:
    place(music, sq(arp[k % 8] + 12, BA / 2, .9, 3500), t)
    if k % 4 == 0: place(music, kick() * .8, t)
    if k % 4 == 2: place(music, snare(.8), t)
    place(music, hat(.7), t + BA / 4); t += BA / 2; k += 1
place(music, saw_pad(midi(57), TL['end'] - L(8), .1), L(8))
for d in (0, .35, .7): place(sfx, pop(900 + d * 300), cue(W, 'spot', line=8) + d, .35)
place(sfx, pop(1000), cue(W, 'comment', line=8) - .2, .4); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, extra=amb, music_gain=.26, sfx_gain=.7)
