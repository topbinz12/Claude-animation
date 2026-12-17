// S3E11 Tick bite. Kitchen after a woodland walk: a tick on Grandpa's leg, under a magnifying glass. A/B = grab the fat body vs right by the skin.
// Script follows NHS "Lyme disease" (tick removal + when to see a GP). The voice never says burn or smother. Loop: last shot = Grandpa back in the kitchen chair = frame 1.
window.SOURCE = 'NHS';
window.HOOK = { l1: 'A tick on Grandpa’s leg.', l2: 'Pull it, squeeze it, burn it?', col: '#e8352e', word: 'TICK!', emoji: '🔍', wx: 840, wy: 620, wr: 150, wrot: .1 };
const FY = 1250, TEND = window.TOTAL, GS = 640, CHX = 330, SEAT = FY - 112;
const B = [0, cueIn(0, 'most') - .1, LINE(1) - .12, LINE(2) - .12, LINE(3) - .12, LINE(4) - .12, LINE(5) - .12, LINE(6) - .12, LINE(7) - .12, cueIn(7, 'see') - .1,
  LINE(8) - .12, cueIn(8, 'because') - .1, TEND];
HOOK.end = B[1];
const kitchen = (c, cam, tt) => drawKitchen(c, cam, tt, { floor: FY });
const LENS = [CHX + 10 + .055 * GS + .23 * GS, SEAT], LR = 120;   // lens over the middle of his shin (world)
function stool(ctx, x, gy) { rrect(ctx, x - 80, gy - 112, 160, 28, 12); fillStroke(ctx, '#b07a4a', 6); line(ctx, x - 60, gy - 86, x - 74, gy, 14); line(ctx, x + 60, gy - 86, x + 74, gy, 14); line(ctx, x - 60, gy - 86, x - 74, gy, 7, '#b07a4a'); line(ctx, x + 60, gy - 86, x + 74, gy, 7, '#b07a4a'); }
// Grandpa in the kitchen chair, right leg up on the stool. up: 0 = foot on the floor .. 1 = leg on the stool
function grandpaSit(ctx, tt, o = {}) {
  const up = o.up == null ? 1 : easeOut(clamp(o.up));
  const me = C(GRANDPA, { x: CHX + 10, y: SEAT + .3 * GS, s: GS, t: tt, shadow: false, legs: { L: [-1.57, 1.57], R: [lerp(1.57, 1.52, up), lerp(-1.57, .03, up)] },
    face: o.face || Object.assign({}, SCARED, { look: [.6, .55] }) });
  me.arms = { L: { ik: [.12, -.34] }, R: o.point ? { ik: [.2, -.44] } : { ik: [.17, -.33] } };
  drawStick(ctx, me); return me;
}
function lensView(ctx, x, y, r, tt, clean) { lens3(ctx, x, y, r, c => { skinPatch(c, x, y, r * 2, r * 2, 11); if (!clean) tick3(c, x - r * .08, y, r * .62, -.3, tt); }, .75); }
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-2.5, 520], [0, 470], [3, 470]]), kf(lt, [[-2.5, 1040], [0, 1060], [3, 1070]]), kf(lt, [[-2.5, 1.28], [0, 1.45], [3, 1.52]]), 2);
  kitchen(ctx, cam, lt);
  boots3(ctx, 790, FY, 150); chair3(ctx, CHX, FY, 112); stool(ctx, 565, FY + 12);
  grandpaSit(ctx, lt, { up: (lt + 2.4) / .5, point: lt > -1.6, face: lt < -1.95 ? Object.assign({}, WORRY, { look: [.6, .55] }) : null });
  const p = popIn(lt, -2.0, .3); if (p > 0) { ctx.save(); ctx.translate(...LENS); ctx.scale(p, p); lensView(ctx, 0, 0, LR, lt); ctx.restore(); }
}
// blurred kitchen behind overlay shots
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { kitchen(c, camAt(t, 470, 1060, 1.35), t); chair3(c, CHX, FY, 112); grandpaSit(c, t); }, dark, 10);
// close-up of the calf, tick in the middle of the frame
const LEGX = 212, LEGY = 1000, LEGS = 780;
const legBg = (ctx, t) => backdrop(ctx, c => drawKitchen(c, camAt(t, 520, 1180, 2.2), t, { floor: FY }), .12, 12);
const TICK = [LEGX + Math.cos(-.03) * LEGS * .42 + Math.sin(-.03) * LEGS * .36 * .08, LEGY + Math.sin(-.03) * LEGS * .42 - Math.cos(-.03) * LEGS * .36 * .08];
// draws the close-up (zoomed by z around the tick) and leaves that transform set for props; returns the tick spot
function leg(ctx, t, o = {}, z = 1) { legBg(ctx, t); scr(ctx); ctx.translate(...TICK); ctx.scale(z, z); ctx.translate(-TICK[0], -TICK[1]); bigLeg(ctx, LEGX, LEGY, LEGS, -.03, Object.assign({ t }, o)); return TICK; }
// fingertip from above: tip at (x, y), pointing along rot
// a hand from the top of the frame: 'pinch' (thumb + finger close on the spot) or 'press' (thumb pushes down on it)
function hand(ctx, x, y, mode, k) {
  k = easeOut(clamp(k)); const d = mode === 'press' ? 0 : lerp(190, 40, k), dy = lerp(-300, 0, mode === 'press' ? k : clamp(k * 1.5)), py = y - 330 + dy;
  rrect(ctx, x - 175, py - 900, 350, 700, 60); fillStroke(ctx, '#2fb3a1', 8);   // sleeve
  const F = mode === 'press' ? [[[x, py + 40], [x, y - 30 + dy]]] : [[[x - 80, py + 60], [x - d, y - 30 + dy]], [[x + 85, py + 50], [x + d, y - 30 + dy]]];
  for (const [[rx, ry], [fx, fy]] of F) { line(ctx, rx, ry, fx, fy, 104); line(ctx, rx, ry, fx, fy, 88, SKIN); const a = Math.atan2(fy - ry, fx - rx); ellipse(ctx, fx - Math.cos(a) * 18, fy - Math.sin(a) * 18, 26, 20, a); ctx.fillStyle = '#fff3ea'; ctx.fill(); }
  rrect(ctx, x - 150, py - 250, 300, 300, 100); fillStroke(ctx, SKIN, 8);
  for (let i = 0; i < 3; i++) line(ctx, x - 80 + i * 70, py - 30, x - 70 + i * 70, py + 10, 6, 'rgba(0,0,0,.22)');
}
const upArrow = (ctx, x, y, h, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); line(ctx, x, y, x, y - h, 30); line(ctx, x, y, x, y - h, 16, '#2fb3a1'); ctx.beginPath(); ctx.moveTo(x - 50, y - h + 30); ctx.lineTo(x, y - h - 40); ctx.lineTo(x + 50, y - h + 30); ctx.closePath(); fillStroke(ctx, '#2fb3a1', 8); ctx.restore(); };
const forest = (c, cam, tt) => { drawWinterPark(c, cam, tt, { floor: 1100 }); for (const [x, h, s] of [[-140, 760, 3], [1180, 820, 9], [980, 640, 14]]) bareTree(c, x, 1180, h, s, '#5b4a56'); };
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people squeeze it
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    const [tx, ty] = leg(ctx, t); hand(ctx, tx, ty, 'pinch', (t - cueIn(0, 'squeeze') + .45) / .55);
    plate(ctx, 'Most people squeeze it…', lt - .05, { y: 300, col: '#fff3d6' });
  } },
  // don't squeeze it, or crush it
  { start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
    const [tx, ty] = leg(ctx, t), d = cueIn(1, 'dont'), cr = cueIn(1, 'crush');
    if (t < d + .35) hand(ctx, tx, ty, 'pinch', 1 - clamp((t - d - .1) / .25)); else if (t > cr - .35) hand(ctx, tx, ty, 'press', (t - cr + .35) / .3);
    slam(ctx, 'x', tx, ty, 170, t - d + .02); if (t > cr) slam(ctx, 'x', tx + 260, ty - 230, 110, t - cr - .1);
    plate(ctx, 'Don’t squeeze it', t - d + .05, { y: 300, col: '#ffe3e3', out: cr - .2 - B[2] });
    plate(ctx, '…or crush it', t - cr + .1, { y: 300, col: '#ffe3e3' });
  } },
  // use fine tweezers, or a tick tool
  { start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t); const at = w => cueIn(2, w) - B[3];
    tiles(ctx, [[(c, s) => tweezers3(c, s * .28, s * .26, s * .78, .82, .3), 'fine tweezers', '#e3f0ff'], [(c, s) => tickTool3(c, s * .26, s * .22, s * .68, .82), 'tick tool', '#e3ffe9']], lt,
      { y: 930, s: 400, gap: 60, ts: [at('tweezers') - .2, at('tool') - .3] });
    plate(ctx, 'Use one of these', lt - .05, { y: 560, col: '#e3f0ff' });
  } },
  // where do you grab it? the fat body, or right by the skin?
  { start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); plate(ctx, 'Where do you grab it?', lt - .05, { y: 520, col: '#fff3d6' });
    const ic = gripAt => c => { c.save(); c.translate(0, -10); c.fillStyle = SKIN; c.fillRect(-170, 50, 340, 50); line(c, -170, 50, 170, 50, 6); tick3(c, 0, -12, 130, Math.PI / 2, t); tweezers3(c, 10, gripAt, 150, 2.2, 0); c.restore(); };
    const q0 = cueIn(3, 'the') - .2;
    quizCard(ctx, 1000, 'fat body', 'by the skin', 1, t - q0, cueIn(3, 'skin') + .55 - q0, [ic(-30), ic(42)]);
  } },
  // right by the skin, as close as you can
  { start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
    const z = 1 + easeInOutQ(clamp((t - cueIn(4, 'as') + .1) / .8)) * .35, [tx, ty] = leg(ctx, t, {}, z);
    const g = cueIn(4, 'skin'), k = easeOut(clamp((t - B[5] - .1) / (g - B[5] - .1))), hx = tx + 30, hy = ty + 8;
    tweezers3(ctx, lerp(hx + 420, hx, k), lerp(hy - 520, hy, k), 620, 2.24, 1 - clamp((t - g + .05) / .15)); scr(ctx);
    plate(ctx, 'Right by the skin', t - cueIn(4, 'right') + .05, { y: 300, col: '#e3ffe9' });
    slam(ctx, 'check', 870, 520, 90, t - g - .1);
  } },
  // pull up, slowly
  { start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
    const [tx, ty] = leg(ctx, t, { tick: 0, bite: clamp((t - B[6] - .4) / .3) }), k = easeInOutQ(clamp((t - cueIn(5, 'up')) / 1.6)), up = k * 330;
    upArrow(ctx, tx + 300, ty - 40, 260, clamp((t - cueIn(5, 'pull')) / .2));
    tick3(ctx, tx, ty - up - 30, 70, lerp(-.3, Math.PI / 2, clamp(k * 5)), t); tweezers3(ctx, tx + 30, ty - up - 30 + 8, 620, 2.24, 0);
    plate(ctx, 'Pull up, slowly', lt - .05, { y: 300, col: '#e3f0ff' });
  } },
  // then wash the bite, soap and water
  { start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
    const sp = cueIn(6, 'soap'), [tx, ty] = leg(ctx, t, { tick: 0, bite: 1, wet: clamp(lt / .3) });
    bubbles3(ctx, tx, ty, 150, t, 16, clamp((t - sp + .2) / .3));
    foldedCloth(ctx, tx + Math.sin(t * 7) * 90, ty - 10, 230, 150, -.15, '#bfe2ff');
    for (let i = 0; i < 6; i++) { const k = ((t * .9 + i / 6) % 1); ellipse(ctx, tx - 200 + i * 80, ty - 260 + k * 200, 10, 16); ctx.fillStyle = `rgba(120,190,255,${.8 * (1 - k)})`; ctx.fill(); }
    plate(ctx, 'Wash the bite', lt - .05, { y: 300, col: '#e3f0ff', out: sp - .15 - B[7] });
    plate(ctx, 'Soap and water', t - sp + .05, { y: 300, col: '#e3f0ff' });
  } },
  // next three months: a round rash, or feeling fluey?
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
    card(ctx, t); plate(ctx, 'Next 3 months', t - cueIn(7, 'next') + .05, { y: 300, col: '#fff3d6' });
    ctx.save(); scr(ctx); months3(ctx, 540, 620, 360, t - cueIn(7, 'three') + .1); ctx.restore();
    tiles(ctx, [[(c, s) => rashIcon(c, s), 'round rash', '#ffe3e3'], ['🤒', 'feeling fluey', '#ffe3e3']], lt, { y: 1030, s: 280, gap: 60, ts: [cueIn(7, 'round') - .15 - B[8], cueIn(7, 'fluey') - .2 - B[8]] });
  } },
  // see a GP, or call 111
  { start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t, .4); const c = cueIn(7, 'call');
    if (t < c - .25) { tiles(ctx, [['🩺', '', '#e3f0ff']], lt, { y: 900, s: 380 }); plate(ctx, 'See a GP', lt - .05, { y: 520, col: '#e3f0ff' }); }
    phone3(ctx, t - c + .5, t, '111');
  } },
  // and check your legs after every walk
  { start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
    const lg = cueIn(8, 'legs'), stop = lg - .25, wk = t < stop, x = wk ? lerp(260, 470, (t - B[10]) / (stop - B[10])) : 470;
    forest(ctx, camAt(t, 520, 900, 1.25), t);
    const me = C(GRANDPA, { x, y: 1180, s: 620, t, legs: wk ? walkLegs(t, 5, .35) : POSE.idle.legs, lean: wk ? 0 : .12, face: wk ? CALM : Object.assign({}, CALM, { look: [.4, .7] }) });
    me.arms = { L: wk ? [.3 - Math.sin(t * 5) * .3, -.3] : { ik: [.12, -.4] }, R: { ik: [.3, -.32] } }; drawStick(ctx, me);
    const [hx, hy] = [x + .3 * 620 * Math.cos(me.lean) + .32 * 620 * Math.sin(me.lean), 1180 + .3 * 620 * Math.sin(me.lean) - .32 * 620 * Math.cos(me.lean)]; line(ctx, hx, hy, hx + 30, 1180, 14); line(ctx, hx, hy, hx + 30, 1180, 7, '#8a5a3a');
    const p = popIn(t - lg + .05, 0, .3); if (p > 0) { ctx.save(); ctx.translate(x + 120, 1080); ctx.scale(p, p); lensView(ctx, 0, 0, 105, t, 1); ctx.restore(); }
    slam(ctx, 'check', x + 250, 960, 70, t - cueIn(8, 'every') - .1);
    plate(ctx, 'Check your legs', t - cueIn(8, 'check') + .05, { y: 300, col: '#e3ffe9', out: cueIn(8, 'after') - .1 - B[10] });
    plate(ctx, '…after every walk', t - cueIn(8, 'after') + .05, { y: 300, col: '#e3ffe9' });
  } },
  // loop: back in the kitchen chair = frame 1
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[12] - B[11])); } },
];
const easeInOutQ = k => k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
// sound
sfx(B[1], 'whoosh', .3); sfx(cueIn(0, 'squeeze') - .1, 'pop', .3, 420);
sfx(cueIn(1, 'dont'), 'x', .5); sfx(cueIn(1, 'crush') + .1, 'x', .4);
sfx(B[3], 'whip', .35); sfx(cueIn(2, 'tweezers') - .2, 'pop', .35, 560); sfx(cueIn(2, 'tool') - .3, 'pop', .35, 640);
sfx(B[4], 'whoosh', .3); sfx(cueIn(3, 'the') - .2, 'pop', .3, 520); sfx(cueIn(3, 'skin') + .55, 'ok', .45);
sfx(B[5], 'whip', .35); sfx(cueIn(4, 'skin'), 'click', .45); sfx(cueIn(4, 'skin') + .1, 'ding', .3);
sfx(B[6], 'whoosh', .25); sfx(cueIn(5, 'up'), 'riser', .25); sfx(cueIn(5, 'up') + 1.5, 'pop', .35, 700);
sfx(B[7], 'whip', .35); sfx(B[7] + .1, 'water', .3, 2.6); sfx(cueIn(6, 'soap') - .1, 'bubbles', .35);
sfx(B[8], 'whoosh', .3); [0, .18, .36].forEach(d => sfx(cueIn(7, 'three') - .1 + d, 'pop', .3, 500 + d * 400)); sfx(cueIn(7, 'round') - .15, 'pop', .35, 520); sfx(cueIn(7, 'fluey') - .2, 'pop', .35, 600);
sfx(B[9], 'whip', .35); sfx(B[9] + .05, 'pop', .35, 560); sfxDial(cueIn(7, 'call') - .5, '111');
sfx(B[10], 'whoosh', .3); sfx(B[10] + .1, 'steps', .2, 4); sfx(cueIn(8, 'legs') - .05, 'pop', .35, 600); sfx(cueIn(8, 'every') + .1, 'ding', .35);
sfx(B[11], 'whoosh', .3); sfx(TEND - 2.0, 'pop', .35, 560);
window.MUSIC = [[0, 'pluck'], [B[4], 'bounce'], [B[8], 'pulse'], [B[10], 'pluck']];
window.AMB = [['clock', 0, B[10], .25], ['birds', B[10], B[11], .4], ['clock', B[11], TEND, .25]];
