// S3E1 Carbon monoxide at home. Dad + Mom, evening lounge with a gas fire. Warm fire glow vs cold grey haze. Loop: last shot = frame 1.
window.SOURCE = 'CDC · NHS';
window.HOOK = { l1: 'Everyone feels sick…', l2: 'only at home?', col: '#e8352e', word: 'HEADACHE?', emoji: '☠️', wx: 210, wy: 790, wr: 205, wrot: -.1 };
const FY = 1150, TEND = window.TOTAL;
const B = [0, cueIn(0, 'and') - .1, LINE(1) - .1, LINE(2) - .1, cueIn(2, 'then') - .1, LINE(3) - .12, cueIn(3, 'dont') - .1, LINE(4) - .12,
  cueIn(4, 'call') - .12, LINE(5) - .1, LINE(6) - .1, cueIn(6, 'every') - .1, LINE(7) - .12, TEND];
HOOK.end = B[1];
const lounge = (c, cam, tt, o = {}) => drawLounge(c, cam, tt, Object.assign({ floor: FY, fireX: 130, sofaX: 720, treeX: 1360, lampX: -330 }, o));
const outside = (c, cam, tt, o = {}) => drawFrontDoor(c, cam, tt, Object.assign({ floor: 1250 }, o));
const SICK = { eyes: 'half', mouth: 'frown', browAng: .28 };
function sofaPair(ctx, tt, o = {}) {
  const rub = o.rub == null ? 1 : o.rub, sit = { L: [.32, -.12], R: [.32, -.12] };
  if (!o.noMom) drawStick(ctx, C(MOM, { x: 900, y: 1185, s: 700, t: tt, legs: sit, arms: { L: { ik: [-.03, -.43] }, R: { ik: [.08, -.4] } }, face: o.momFace || SICK, headTilt: .07 + .015 * Math.sin(tt * 1.7) }));
  drawStick(ctx, C(DAD, { x: 590, y: 1185, s: 800, t: tt, legs: sit, arms: { L: { ik: [-.14, -.3] }, R: { ik: [.18 + .014 * Math.sin(tt * 9) * rub, -.86 + .016 * Math.cos(tt * 9) * rub] } }, face: o.dadFace || HURT, headTilt: -.07 + .02 * Math.sin(tt * 2) }));
}
// frame 1 (also the loop's last shot, with lt <= 0): every moving thing runs on lt so the seam matches
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-3.6, 500], [0, 540], [3.2, 560]]), kf(lt, [[-3.6, 840], [0, 790], [3.2, 770]]), kf(lt, [[-3.6, 1.0], [0, 1.12], [3.2, 1.2]]), 2);
  lounge(ctx, cam, lt); sofaPair(ctx, lt);
  if (lt > 0) {   // the three symptoms land on the words
    const a = k => clamp((lt - (cue('headache', 1.04) - B[0]) - k) / .2);
    label(ctx, 'headache', 800, 470, 40, '#e8352e', a(0)); dizzy3(ctx, 590, 400, 130, lt, clamp((lt - (cue('dizzy', 1.5))) / .2)); label(ctx, 'feeling sick', 880, 1060, 40, '#3fa35b', clamp((lt - cue('feeling', 2.1)) / .2));
  }
  haze3(ctx, lt, .8, '135,135,150');
}
sfx(cue('headache', 1.04) - .05, 'pop', .4, 520); sfx(cue('dizzy', 1.5) - .05, 'pop', .4, 600); sfx(cue('feeling', 2.1) - .05, 'pop', .4, 680);
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // outside: they step out and feel better
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, 560, 900, 1.05 + lt * .03, 2); outside(ctx, cam, t, { open: 1 });
    const out = easeOut(clamp(lt / 1.2)), relax = clamp((t - cueIn(0, 'better')) / .4);
    const face = relax > .5 ? { eyes: 'happy', mouth: 'smile' } : HURT;
    drawStick(ctx, C(MOM, { x: lerp(520, 300, out), y: lerp(1250, 1420, out), s: 640, legs: walkLegs(t * (1 - out * .9)), arms: { L: [.4, -.2], R: [.4, -.2] }, face, t }));
    drawStick(ctx, C(DAD, { x: lerp(560, 760, out), y: lerp(1260, 1460, out), s: 720, legs: walkLegs(t * (1 - out * .9) + 1), arms: relax > .5 ? POSE.handsUp.arms : { L: [.4, -.2], R: { ik: [.16, -.84] } }, face, t }));
    breath3(ctx, lerp(560, 760, out) + 150, 1460 - 720 * .66, t, out, 1, .6); breath3(ctx, lerp(520, 300, out) - 130, 1420 - 640 * .66, t + .4, out, -1, .55);
    plate(ctx, 'Better outside?', t - cueIn(0, 'better'), { y: 640, col: '#dff3ff' });
  } },
  // the cause: grey haze rolls off the gas fire
  { start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, kf(lt, [[0, 300], [2.8, 260]]), 880, kf(lt, [[0, 1.5], [2.8, 1.65]]), 2); lounge(ctx, cam, t);
    for (let i = 0; i < 7; i++) { const k = ((t * .25 + i / 7) % 1); puff(ctx, 130 + Math.sin(t + i) * 60 + k * 160, 960 - k * 520, 50 + k * 90, t, '#9a9caa', 30 + i, .55 * Math.sin(Math.PI * k)); }
    haze3(ctx, t, .7);
    pop3(ctx, 'CARBON MONOXIDE', 540, 520, 96, t - cue('carbon', 6.4), { col: '#dfe3ee', rot: -.03 });
    const tp = t - cue('poisoning', 7.3); label(ctx, 'no colour', 360, 680, 46, '#55607a', clamp(tp / .2)); label(ctx, 'no smell', 720, 680, 46, '#55607a', clamp((tp - .25) / .2));
  } },
  // step 1: heater off (knob turns, flames die)
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    const off = clamp((t - cueIn(2, 'heater') - .2) / .35), fire = 1 - off;
    const cam = camAt(t, 230, 1040, 2.4, 1.5); lounge(ctx, cam, t, { fire });
    const kx = 130 + 280 * .42, ky = FY - 34 - 280 * .78 * .07;
    ctx.save(); ctx.translate(kx, ky); ctx.rotate(-off * 1.6); line(ctx, 0, 0, 0, -16, 5, '#fff'); ctx.restore();
    ctx.save(); scr(ctx); const hx = (kx - 230) * 2.4 + 540 + 30, hy = (ky - 1040) * 2.4 + 960 + 40 + 40 * (1 - easeOut(clamp(lt / .4))); povArm(ctx, 1150, 1750, hx, hy, 58, '#d0508f', 60); ctx.restore();
    plate(ctx, 'Heater OFF', lt - .15, { n: 1 });
  } },
  // step 2: everyone out into the cold air
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    const cam = camAt(t, 560, 930, 1.0, 2); outside(ctx, cam, t, { open: 1 });
    const who = [[SIS, 620, 1300, 560, 0], [DAD, 470, 1360, 700, .25], [MOM, 760, 1380, 650, .5], [YOU, 300, 1440, 600, .75]];
    who.forEach(([b, x, y, s, d]) => { const k = easeOut(clamp((lt - d) / 1.4)); drawStick(ctx, C(b, { x: lerp(530, x, k), y: lerp(1255, y, k), s: lerp(s * .8, s, k), legs: walkLegs(t * 1.1 + d * 3, 9, .55 * (1 - k * .8)), arms: walkArms(t * 1.1 + d * 3, 9, .5 * (1 - k)), face: k > .9 ? { eyes: 'normal', mouth: 'smile' } : WORRY, t })); breath3(ctx, lerp(530, x, k) + 40, lerp(1255, y, k) - s * .7, t + d, k, 1, .8); });
    for (let i = 0; i < 6; i++) sparkle(ctx, 200 + i * 140, 700 + Math.sin(t * 2 + i) * 30, 14, clamp((t - cueIn(2, 'fresh')) / .3));
    plate(ctx, 'Everyone OUT', lt - .1, { n: 2 });
  } },
  // myth: just flu?
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { lounge(c, cam0(t), t); sofaPair(c, t); }, .3);
    const p = popIn(lt, .05); ctx.save(); scr(ctx); ctx.translate(540, 1080); ctx.scale(p, p); tissueBox(ctx, 0, 0, 300); ctx.restore();
    myth3(ctx, 'JUST FLU?', lt, { at: cue('flu', 14.65) - B[5] + .1, y: 720 });
  } },
  // don't go back in
  { start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
    const cam = camAt(t, 520, 950, 1.25, 2); outside(ctx, cam, t, { open: .15 });
    const pull = easeOut(clamp((lt - .9) / .5));
    drawStick(ctx, C(DAD, { x: lerp(560, 640, pull), y: 1330, s: 760, legs: POSE.idle.legs, arms: { L: [.3, -.1], R: { ik: [lerp(-.45, -.1, pull), -.55] } }, face: pull > .5 ? { eyes: 'wide', mouth: 'o', browAng: .2 } : { eyes: 'normal', mouth: 'flat' }, flip: -1, t }));
    drawStick(ctx, C(MOM, { x: 860, y: 1350, s: 700, legs: POSE.idle.legs, arms: { L: { ik: [lerp(-.3, -.42, pull), -.5] }, R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'frown', browAng: -.25 }, t }));
    plate(ctx, "Don't go back in", lt - .1, { col: '#ffe3e3' });
    ctx.save(); applyCam(ctx, cam, 1); slam(ctx, 'x', 530, 900, 110, lt - .9); ctx.restore();
    label(ctx, 'until you get advice', 540, 1150, 44, '#2f7fe0', clamp((t - cueIn(3, 'until')) / .2));
  } },
  // 999 signs
  { start: B[7], end: B[8], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { lounge(c, cam0(t), t); sofaPair(c, t); }, .35); tint(ctx, '#ff9a9a', .35);
    tiles(ctx, [['🫁', 'breathing'], ['😵‍💫', 'confused'], ['💤', 'passed out']], lt, { y: 880, ts: [cue('breathe', 18.9) - B[7], cue('confused', 19.4) - B[7], cue('passed', 20.2) - B[7]], s: 260 });
    plate(ctx, 'Any of these?', lt, { col: '#ffe3e3' });
  } },
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) { backdrop(ctx, c => { lounge(c, cam0(t), t); }, .4); tint(ctx, '#ff9a9a', .3); phone3(ctx, lt, t, '911'); } },
  { start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
    backdrop(ctx, c => { outside(c, cam0(t), t, { open: .1 }); }, .3); tint(ctx, '#9ac4ff', .3);
    phone3(ctx, lt, t, 'Poison Control', { y: 980, chip: '1-800-222-1222' }); plate(ctx, 'Otherwise', lt - .05, { col: '#dff0ff' });
  } },
  // fit a CO alarm: clicks on
  { start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
    const on = clamp((t - cueIn(6, 'alarm')) / .15);
    ctx.fillStyle = '#b8aed8'; ctx.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 90) { ctx.fillStyle = 'rgba(255,255,255,.09)'; ctx.fillRect(x, 0, 36, H); }
    ctx.fillStyle = '#f4efe6'; ctx.fillRect(0, 0, W, 360); line(ctx, 0, 360, W, 360, 6); ctx.fillStyle = '#e6e0d4'; ctx.fillRect(0, 330, W, 30);
    const s = 520 * (1 + lt * .02); coAlarm(ctx, 540, 820, s, on, t);
    if (on > 0) for (let i = 0; i < 3; i++) { const k = ((lt * 1.2 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - k) * on; circle(ctx, 540, 820, s * (.55 + k * .5)); ctx.lineWidth = 10; ctx.strokeStyle = '#52e07a'; ctx.stroke(); ctx.restore(); }
    plate(ctx, 'CO alarm', lt - .2, { col: '#e3ffe9' });
  } },
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt, t) {
    ctx.fillStyle = '#2b2f5e'; ctx.fillRect(0, 0, W, H);
    const card = (x, d, draw, lab) => { const p = popIn(lt, d); if (p <= 0) return; ctx.save(); ctx.translate(x, 900); ctx.scale(p, p); rrect(ctx, -230, -330, 460, 560, 36); fillStroke(ctx, '#b8aed8', 8); ctx.save(); rrect(ctx, -230, -330, 460, 560, 36); ctx.clip(); draw(); ctx.restore(); rrect(ctx, -230, -330, 460, 560, 36); fillStroke(ctx, null, 8); label(ctx, lab, 0, 290, 48, '#e8352e'); ctx.restore(); };
    card(290, 0, () => { gasFire(ctx, 0, 160, 300, t, 1); coAlarm(ctx, 0, -230, 130, 1, t); }, 'gas fireplace');
    card(790, cue('furnace', 29) - B[11] - .1, () => { boiler(ctx, 0, -160, 330); coAlarm(ctx, 150, -260, 110, 1, t); }, 'furnace');
    plate(ctx, 'Every room with one', lt, { col: '#e3ffe9' });
  } },
  // loop: back to frame 1
  { start: B[12], end: B[13], tr: 'cut', draw(ctx, lt) { frame1(ctx, lt - (B[13] - B[12])); } },
];
sfx(B[1] + .05, 'door', .5); sfx(cue('better', 3.7) - .1, 'sparkle', .3);
sfx(B[2], 'whoosh', .5); sfx(cue('carbon', 6.4) - .05, 'hit', .7); sfx(cue('poisoning', 7.3) - .05, 'pop', .4, 560); sfx(cue('poisoning', 7.3) + .2, 'pop', .4, 640);
sfx(cueIn(2, 'heater') + .2, 'click', .8); sfx(cueIn(2, 'heater') + .25, 'down', .35);
sfx(B[4] + .05, 'door', .45); sfx(B[4] + .2, 'steps', .5, 5); sfx(cueIn(2, 'fresh') - .05, 'sparkle', .35);
sfx(B[5] + .05, 'pop', .4, 520); sfx(cue('flu', 14.65) + .1, 'stamp', .8);
sfx(B[6] + .95, 'x', .6); sfx(cueIn(3, 'until') - .05, 'pop', .35, 700);
[cue('breathe', 18.9), cue('confused', 19.4), cue('passed', 20.2)].forEach((c, i) => sfx(c - .05, 'pop', .45, 520 + i * 90));
sfxDial(B[8], '911'); sfxDial(B[9], 'Poison Control');
sfx(cueIn(6, 'alarm'), 'click', .7); sfx(cueIn(6, 'alarm') + .1, 'beep', .35, 1); sfx(B[11] + .05, 'pop', .4, 600); sfx(cue('furnace', 29) - .1, 'pop', .4, 720); sfx(cue('furnace', 29) + .3, 'ok', .35);
sfx(B[12] - .1, 'whoosh', .4);
window.MUSIC = [[0, 'drone']];
window.AMB = [['fire', 0, B[1], .5], ['wind', B[1], B[2], .55], ['fire', B[2], B[4], .5], ['wind', B[4], B[7], .55], ['room', B[7], B[12], .4], ["fire", B[12], TEND, .5]];
