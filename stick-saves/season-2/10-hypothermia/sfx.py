# S2E10 sound: wintry glockenspiel waltz + sleigh-bell shakes (F, 3/4) and wind -> slow-mo: music pitch-drops, low drone,
# slowed heartbeat + Ben's slowed gasp -> oranges thump at real speed -> calm: felt piano in Eb (Eb Cm Ab Bb), 70 bpm + soft pad
# -> indoors: clock tick + radiator hum, door creak, blanket rustle, call tones, siren arriving -> payoff: piano + vibraphone 96 bpm
from audio_lib import *
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music, amb = np.zeros(N), np.zeros(N), np.zeros(N)
T_SLOW, T_SNAP = 1.0, 2.35
def slowed(x, k): n = int(len(x) / k); return np.interp(np.arange(n) * k, np.arange(len(x)), x)
def wind(dur, seed=3):
    n = int(dur * SR); t = T(n); r = np.random.default_rng(seed); x = r.standard_normal(n)
    gust = .55 + .45 * np.sin(2 * np.pi * .23 * t + 1) * np.sin(2 * np.pi * .11 * t)
    return (bp(x, 250, 900) * .8 + bp(x, 1200, 2600) * .15) * gust * np.minimum(1, t / .4) * np.minimum(1, (dur - t) / .4)
def bells(): n = int(.18 * SR); t = T(n); return hp(rng.standard_normal(n), 6000) * np.exp(-t * 18) * (1 + .6 * np.sin(2 * np.pi * 55 * t)) * .45
_pc = {}
def piano(m, dur=1.6, g=1.0):
    if m not in _pc:
        n = int(2.2 * SR); t = T(n); f = midi(m)
        x = sum(a * np.sin(2 * np.pi * f * h * t * (1 + .0004 * h)) * np.exp(-t * (1.6 + h * .9)) for h, a in ((1, .6), (2, .25), (3, .1), (4, .05)))
        x += lp(rng.standard_normal(n), 900) * np.exp(-t * 80) * .05; _pc[m] = lp(x * np.minimum(1, t / .006), 2600)
    x = _pc[m][:int(dur * SR)].copy(); x[-300:] *= np.linspace(1, 0, 300); return x * g * .7
def vibes(m, dur=1.0, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    return (np.sin(2 * np.pi * f * t) + .2 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 8)) * np.exp(-t * 2.2) * (1 + .25 * np.sin(2 * np.pi * 5.5 * t)) * np.minimum(1, t / .003) * g * .35
def drone(dur): n = int(dur * SR); t = T(n); x = sum(np.sin(2 * np.pi * f * t) for f in (43.65, 87.3, 130.8)); return lp(x, 400) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .2) * .3
def rustle(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 500, 3000) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 2.5 * t))) * np.minimum(1, (dur - t) / .2) * .35
def knock(): x = thud(180, .12, 1); x[:int(.06 * SR)] += bp(rng.standard_normal(int(.06 * SR)), 300, 1500) * np.exp(-T(int(.06 * SR)) * 70) * .5; return x
def wrapper(dur=.6):
    out = np.zeros(int(dur * SR))
    for i in range(10): m = int(.03 * SR); place(out, bp(rng.standard_normal(m), 2500, 8000) * np.exp(-T(m) * 90) * .5, rng.random() * (dur - .05))
    return out
def clink(): n = int(.5 * SR); t = T(n); return (np.sin(2 * np.pi * 2350 * t) + .6 * np.sin(2 * np.pi * 3710 * t)) * np.exp(-t * 14) * .25
def steam(dur): n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .2) * .12
def murmur(dur):
    n = int(dur * SR); t = T(n); f = 180 + 40 * np.sin(2 * np.pi * 1.7 * t); ph = np.cumsum(2 * np.pi * f / SR)
    return lp(np.sign(np.sin(ph)), 900) * (np.sin(2 * np.pi * 3.2 * t) > -.2) * np.minimum(1, (dur - t) / .2) * .05

# ambience: wind outdoors, clock + radiator indoors, wind again for the payoff
place(amb, wind(L(2) + .1), 0, .9)
IN0, IN1 = L(2) - .05, L(7) - .05; n = int((IN1 - IN0) * SR); tt = T(n)
place(amb, (np.sin(2 * np.pi * 50 * tt) + .4 * np.sin(2 * np.pi * 100 * tt)) * .02 * np.minimum(1, tt / .2), IN0)
k = 0
while IN0 + k * .5 < IN1: place(amb, tick() * (.5 if k % 2 else .35), IN0 + k * .5, .5); k += 1
place(amb, wind(TL['total'] - L(7) + .2, 9), L(7) - .1, .7)
# A: glockenspiel waltz in F, 3/4 at 138 bpm, sleigh-bell shakes, until the slow-mo
BA = 60 / 138; MEL = [72, 76, 79, 77, 76, 74, 72, 74]
for i in range(int(T_SLOW / BA) + 1):
    t = .02 + i * BA
    if t >= T_SLOW: break
    place(music, glock(MEL[i % 8], .9, .8), t)
    if i % 3 == 0: place(music, piano([41, 46][i // 3 % 2], 1.0, .6), t)
    else: place(music, piano([60, 62][i // 3 % 2], .4, .25), t); place(music, piano([65, 65][i // 3 % 2], .4, .25), t)
    place(music, bells(), t, .7)
place(sfx, footstep(), .2, .4); place(sfx, footstep(), .55, .4); place(sfx, sparkle_sfx(), .1, .15)
# slow-mo: tape-stop pitch drop, drone, slowed heartbeat, Ben's gasp stretched
place(music, tapestop(.5), T_SLOW - .02, .8); place(sfx, whoosh(.6, up=False), T_SLOW - .05, .5)
place(sfx, drone(T_SNAP - T_SLOW + .15), T_SLOW, 1.0)
for i in range(3): place(sfx, slowed(heartbeat(), 1.6), T_SLOW + .1 + i * .45, .7)
place(sfx, slowed(gasp(), 1.8), T_SLOW + .12, .9)
# real speed: three oranges thump into the snow, Ben runs in, "Gran?!"
for i, d in enumerate((.02, .1, .2)): place(sfx, thud(110 + i * 20, .18, .8), T_SNAP + d)
place(sfx, thud(80, .25, 1), T_SNAP + .05, .6)
for i in range(3): place(sfx, footstep(), T_SNAP + .1 + i * .13, .6)
place(sfx, pop(620), T_SNAP + .1, .45)
# B: felt piano in Eb, Eb Cm Ab Bb, 70 bpm + soft pad
BB = 60 / 70; PR = [(39, (63, 67, 70)), (36, (63, 67, 72)), (44, (63, 68, 72)), (46, (62, 65, 70))]
t0, t1 = L(0) - .15, LE(6) + .4; t = t0; k = 0
while t < t1:
    root, ch = PR[int((t - t0) // (BB * 4)) % 4]
    if k % 8 == 0: place(music, piano(root, 2.2, .8), t); place(music, saw_pad(midi(root + 12), BB * 4, .05), t)
    if k % 8 == 4: place(music, piano(root + 7, 1.4, .4), t)
    place(music, piano(ch[[0, 1, 2, 1][k % 4]] + (12 if k % 8 == 6 else 0), 1.2, .32), t)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .35) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0
music *= np.where(np.arange(N) < int(t0 * SR), 1, mf)
# the signs
for w, f in (('shivering', 520), ('pale', 600), ('confused', 680)): place(sfx, pop(f), cue(W, w, line=0) - .08, .4)
place(sfx, whoosh(.3), cue(W, 'thats', line=0) - .1, .35); place(sfx, ding(), cue(W, 'hypothermia', line=0), .3)
c = cue(W, 'hypothermia', line=0)
for i in range(6): place(sfx, tick(), c + .1 + i * .12, .2)
# inside, fast: door creak
place(sfx, whoosh(.35), L(1) - .15, .45)
for i in range(6): place(sfx, footstep(), L(1) + .2 + i * .3, .35)
place(sfx, pop(560), cue(W, 'inside', line=1) - .1, .4); place(sfx, creak(.7), cue(W, 'sheltered', line=1) - .05, .4); place(sfx, pop(660), cue(W, 'sheltered', line=1) - .1, .4)
place(sfx, pop(880), cue(W, 'fast', line=1) - .05, .5); place(sfx, thud(70, .3, .8), cue(W, 'fast', line=1))
# wet coat off (splat), blanket, hat
place(sfx, whoosh(.3), L(2) - .15, .45); cw = cue(W, 'wet', line=2)
place(sfx, whoosh(.35), cw + .05, .4); place(sfx, thud(150, .15, .7), cw + .55); place(sfx, bp(rng.standard_normal(int(.15 * SR)), 600, 2500) * np.exp(-T(int(.15 * SR)) * 30) * .4, cw + .55)
place(sfx, pop(600), cw - .1, .4); place(sfx, rustle(1.0), cue(W, 'wrap', line=2) - .05, .8); place(sfx, pop(700), cue(W, 'blanket', line=2) - .1, .4)
place(sfx, sparkle_sfx(), cue(W, 'cover', line=2) + .05, .3); place(sfx, pop(800), cue(W, 'cover', line=2) - .1, .4)
# call
cC = cue(W, 'call', line=3); place(sfx, whoosh(.3), L(3) - .15, .45)
for j, (lo, hi) in enumerate([(852, 1477), (697, 1209), (697, 1209)]): place(sfx, dtmf(lo, hi), L(3) + .6 + j * .2, .6)
place(sfx, ringback(.9), L(3) + 1.35, .35)
# most people get this wrong: no hot bath, don't rub
place(sfx, whoosh(.35), L(4) - .15, .5); place(sfx, buzzer(.2), L(4) + .05, .22)
cb = cue(W, 'hot', line=4); place(sfx, pop(600), cb - .1, .45); place(sfx, steam(.8), cb, .8); place(sfx, thud(110, .15, .6), cb + .2); place(sfx, buzzer(.12), cb + .2, .15)
cr = cue(W, 'rub', line=4); place(sfx, pop(700), cr - .1, .45); place(sfx, rustle(.5), cr, .6); place(sfx, thud(110, .15, .6), cr + .2); place(sfx, buzzer(.12), cr + .2, .15)
# warm drink + chocolate, no alcohol
place(sfx, whoosh(.3), L(5) - .15, .4); place(sfx, pop(640), cue(W, 'fully', line=5) - .1, .4)
place(sfx, clink(), cue(W, 'warm', line=5), .8); place(sfx, wrapper(.6), cue(W, 'chocolate', line=5) - .15, .7); place(sfx, pop(760), cue(W, 'chocolate', line=5) - .1, .4)
ca = cue(W, 'alcohol', line=5); place(sfx, pop(560), cue(W, 'no', line=5) - .1, .4); place(sfx, thud(110, .15, .6), ca); place(sfx, buzzer(.12), ca, .15)
# keep talking, stay: soft murmur, siren arriving
place(sfx, murmur(1.2), cue(W, 'talking', line=6) - .1, .8); place(sfx, pop(660), cue(W, 'talking', line=6) - .1, .35); place(sfx, pop(760), cue(W, 'stay', line=6) - .1, .35)
place(sfx, siren(L(7) - cue(W, 'help', line=6) + .3) * np.linspace(.2, 1, int((L(7) - cue(W, 'help', line=6) + .3) * SR)), cue(W, 'help', line=6) - .2, .25)
# C: payoff, piano + vibraphone 96 bpm in Eb (Eb Bb Cm Ab), knock knock, door, hearts
BC = 60 / 96; PC = [(39, (67, 70, 75)), (46, (65, 70, 74)), (36, (63, 67, 72)), (44, (63, 68, 72))]
t, k = L(7) - .05, 0; MV = [75, 74, 72, 70, 72, 74, 75, 79]
while t < TL['end']:
    root, ch = PC[int((t - L(7)) / (BC * 2)) % 4]
    if k % 4 == 0: place(music, piano(root, 1.2, .7), t)
    place(music, piano(ch[k % 3], .5, .35), t)
    if k % 2 == 0: place(music, vibes(MV[(k // 2) % 8], .9, .8), t)
    t += BC / 2; k += 1
place(sfx, whoosh(.35), L(7) - .1, .4)
cK = cue(W, 'knock', line=7)
for d in (0, .14, .45, .59): place(sfx, knock(), cK + d, .9)
place(sfx, creak(.6), cK + .6, .35); place(sfx, sparkle_sfx(), cK + .9, .3)
place(sfx, pop(900), cue(W, 'winter', line=7) - .2, .5); place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, extra=amb * .5, music_gain=.26, sfx_gain=.7)
