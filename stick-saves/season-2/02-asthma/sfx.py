# S2E2 sound: ukulele park tune -> marimba ringtone -> wheeze on the line -> Ep 1 scream -> calm ukulele (E minor, 84 bpm) -> bright G payoff
from audio_lib import *
import os
TL = load_timeline(); W = load_words(); LN = TL['lines']; N = int((TL['total'] + .3) * SR)
L = lambda i: LN[i][0]; LE = lambda i: LN[i][0] + LN[i][1]
sfx, music = np.zeros(N), np.zeros(N)
T_SLIDE, T_SCREAM = 1.85, 2.9

def wheeze_sfx(dur, phone=False):
    n = int(dur * SR); t = T(n); br = np.abs(np.sin(np.pi * t / .75)) ** 1.5
    f = 880 + 60 * np.sin(2 * np.pi * 3 * t); tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * .25
    x = (bp(rng.standard_normal(n), 1200, 4000) * .6 + tone) * br
    return bp(x, 400, 3000) * .5 if phone else x * .55
def psst():
    n = int(.25 * SR); t = T(n); return hp(rng.standard_normal(n), 2500) * np.exp(-t * 14) * np.minimum(1, t / .01) * .6
def strum(chord, at, beat, g=.5, down=True):
    for i, m in enumerate(chord if down else chord[::-1]): place(music, ukulele(m, .9, g), at + i * .018)

# A: park tune (G C D G), 112 bpm, until he answers
BA = 60 / 112; GM = [(55, 59, 62, 67), (60, 64, 67, 72), (62, 66, 69, 74), (55, 59, 62, 67)]
t = 0; k = 0
while t < 1.05: strum(GM[(k // 4) % 4], t, BA, .4, k % 2 == 0); t += BA / 2; k += 1
# marimba ringtone, then answer click
for r in range(2):
    for j, m in enumerate([84, 88, 91, 88]): place(sfx, marimba(m, .3, .9), r * .5 + j * .1)
place(sfx, click(), .7, .8)
cut = int(1.05 * SR); music[cut:] *= 0
place(sfx, wheeze_sfx(.8, True), 1.08, .8)
place(sfx, whoosh(.3), T_SLIDE - .2, .5)
place(sfx, wheeze_sfx(1.1), T_SLIDE, .9)
place(sfx, heartbeat(), T_SLIDE + .1, .5); place(sfx, heartbeat(), T_SLIDE + .7, .6)
# scream (Ep 1 take), boom, the phone hits the ground
SC = scream_track(N, T_SCREAM - .16, os.path.join(os.path.dirname(__file__) or '.', '../engine/scream_ep1.wav'), 1.12, L(0) - .05)
place(sfx, boom(), T_SCREAM + .08, .7); place(sfx, thud(240, .15, .5), T_SCREAM + .62); place(sfx, click(), T_SCREAM + .64, .6)
place(sfx, tapestop(), L(0) - .02, .6); place(sfx, whoosh(.7, True), L(0) - .1, .35); place(sfx, chime(1175, 1.2), L(0) + .5, .25)
# B: calm ukulele arpeggio, E minor, 84 bpm
BB = 60 / 84; EM = [(52, 55, 59, 64, 67), (48, 52, 55, 60, 64), (43, 47, 50, 55, 59), (50, 54, 57, 62, 66)]
t0, t1 = L(0) + .3, LE(5) + .3; t = t0; k = 0
while t < t1:
    ch = EM[int((t - t0) // (BB * 4)) % 4]
    place(music, ukulele(ch[[0, 2, 3, 4, 3, 2, 1, 2][k % 8]] + 12, .8, .42), t)
    if k % 4 == 0: place(music, pizz(ch[0] - 12, .9, .55), t)
    t += BB / 2; k += 1
mf = np.ones(N); a, b = int((t1 - .3) * SR), int(t1 * SR); mf[a:b] = np.linspace(1, 0, b - a); mf[b:] = 0; music *= np.where(np.arange(N) < int(t0 * SR), 1, mf)
# quiz: tick-tock, reveal
for i in range(int((L(2) - L(1)) / .5)): place(sfx, tick(), L(1) + .3 + i * .5, .5)
place(sfx, buzzer(.25), L(2) + .02, .25); place(sfx, ding(), L(2) + .08, .5)
place(sfx, whoosh(.3), L(2) + 1.0 - .2, .3); place(sfx, pop(620), L(2) + 1.3, .35)
# puffs: shake rattle, then a psst per puff
for j in range(3): place(sfx, click(), L(3) + .3 + j * .08, .35)
cP = cue(W, 'puff', line=3)
for i in range(10): place(sfx, psst(), cP + i * .42, .8); place(sfx, pop(700 + i * 40), cP + i * .42 + .05, .1)
place(sfx, pop(880), cue(W, 'every', line=3) - .05, .3)
# call triggers + phone
place(sfx, whoosh(.3), L(4) - .2, .4)
for c0 in (cue(W, 'getting', line=4), cue(W, 'no', 0, line=4), cue(W, 'no', 1, line=4)): place(sfx, pop(560), c0, .45)
cE = cue(W, 'call', line=4) - .3
for j, (lo, hi) in enumerate([(852, 1477), (697, 1209), (697, 1209)]): place(sfx, dtmf(lo, hi), cE + .55 + j * .2)
place(sfx, ringback(.9), cE + 1.4, .6)
# ten minutes: clock ticks, repeat
for i in range(6): place(sfx, tick(), L(5) + .1 + i * .25, .35)
place(sfx, pop(620), cue(W, 'repeat', line=5), .4)
# C: payoff, bright G major
BC = 60 / 112; t = L(6) - .05; k = 0
while t < TL['end']: strum(GM[(k // 4) % 4], t, BC, .45, k % 2 == 0); (place(music, glock([74, 79, 83, 86][(k // 2) % 4], 1.0, .25), t) if k % 2 == 0 else None); t += BC / 2; k += 1
place(sfx, sparkle_sfx(), L(6) + .1, .5); place(sfx, tweet(), L(6) + .4, .35); place(sfx, pop(900), cue(W, 'send', line=6), .5)
place(sfx, ding(), TL['end'] + .1, .4)
mix(sfx, music, scream=SC, music_gain=.26, sfx_gain=.7)
