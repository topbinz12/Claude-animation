// S3E8 Dog bite on a walk. Winter park path: a dog nips your big sister's forearm and runs off. Myth = "just a plaster".
// Bite = two small red dots + a soft glow (no blood on the arm). Script follows NHS "Animal and human bites". Loop: last shot = the dog running past, landing on frame 1.
window.SOURCE = 'Mayo Clinic · NHS';
window.HOOK = { l1: 'A dog just bit her.', l2: 'Bandage and done?', col: '#e8352e', word: 'DOG\nBITE!', emoji: '🐕', wx: 830, wy: 650, wr: 165, wrot: .1 };
const FY = 1000, TEND = window.TOTAL, TEAL = '#2fb3a1', SX = 480, SY = 1390, SS = 640;
const B = [0, cueIn(0, 'most') - .1, cueIn(1, 'wash') - .1, LINE(2) - .12, LINE(3) - .12, cueIn(3, 'gently') - .1, LINE(4) - .12, LINE(5) - .12,
  cueIn(5, 'hot') - .3, cueIn(5, 'call') - .1, LINE(6) - .12, cueIn(6, 'go') - .1, LINE(7) - .12, TEND];
HOOK.end = B[1];
const park = (c, cam, tt, o = {}) => drawWinterPark(c, cam, tt, Object.assign({ floor: FY }, o));
const toS = (ctx, x, y) => { const p = ctx.getTransform().transformPoint(new DOMPoint(x, y)), b = ctx._base || 1; return [p.x / b, p.y / b]; };
const wpt = (o, px, py) => { const a = o.lean || 0, f = o.flip || 1; return [o.x + o.s * f * (px * Math.cos(a) - py * Math.sin(a)), o.y + o.s * (px * Math.sin(a) + py * Math.cos(a))]; };
// her bitten left forearm held in front; the right hand holds it near the elbow (stick units)
const SL = [.12, -.42];
const ARM = (() => { const [a1, a2] = ik(-1, -.1, -.535, SL[0], SL[1], .14, .13, 1), p = limbPts(-.1, -.535, -1, a1, a2, .14, .13);
  return { bite: [lerp(p[1][0], p[2][0], .55), lerp(p[1][1], p[2][1], .55)], grip: [lerp(p[1][0], p[2][0], .12), lerp(p[1][1], p[2][1], .12) + .012], ang: Math.atan2(p[2][1] - p[1][1], p[2][0] - p[1][0]) }; })();
// two little red dots + soft glow + ouch ticks at a world point
function biteMark(ctx, x, y, s, ang, a = 1, t = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a);
  const g = ctx.createRadialGradient(x, y, 0, x, y, .09 * s); g.addColorStop(0, `rgba(255,90,60,${.42 + .06 * Math.sin(t * 2.5)})`); g.addColorStop(1, 'rgba(255,90,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - .1 * s, y - .1 * s, .2 * s, .2 * s);
  for (const sd of [-1, 1]) { circle(ctx, x - Math.sin(ang) * sd * .026 * s, y + Math.cos(ang) * sd * .026 * s, .011 * s); ctx.fillStyle = '#d8323a'; ctx.fill(); }
  for (let i = 0; i < 3; i++) { const an = -2.4 + i * .55; line(ctx, x + Math.cos(an) * .06 * s, y + Math.sin(an) * .06 * s, x + Math.cos(an) * .095 * s, y + Math.sin(an) * .095 * s, .012 * s, '#ff8a3d'); }
  ctx.restore();
}
// big sister. hold: 0 walking .. 1 holding her bitten arm
function sis(ctx, tt, o = {}) {
  const hold = o.hold == null ? 1 : o.hold, x = o.x || SX, y = o.y || SY, s = o.s || SS, walk = o.walk || 0;
  const wa = walkArms(tt, 7, .35 * walk), me = C(SIS, { x, y, s, t: tt, legs: walk > 0 ? walkLegs(tt, 7, .35 * walk) : POSE.idle.legs, scarf: '#e8352e',
    face: o.face || (hold > .5 ? Object.assign({ look: [.45, .55] }, SCARED) : { eyes: 'normal', mouth: 'smile', browAng: 0 }) });
  me.arms = hold > .5 ? { L: { ik: SL }, R: { ik: ARM.grip } } : wa;
  drawStick(ctx, me);
  if (hold > .5) { const [bx, by] = wpt(me, ...ARM.bite); biteMark(ctx, bx, by, s, ARM.ang, o.mark == null ? 1 : o.mark, tt); }
  return me;
}
// dog run: x along the path at frame-1 time lt (nips her hand at lt = -.35, then runs off to the right)
const dogX = lt => 515 + 250 * lt;
const dogJump = lt => Math.max(0, 1 - Math.abs(lt + .35) / .2);
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-2.4, 545], [0, 590], [2.6, 600]]), kf(lt, [[-2.4, 1110], [0, 1080], [2.6, 1070]]), kf(lt, [[-2.4, 1.25], [0, 1.45], [2.6, 1.55]]), 2);
  park(ctx, cam, lt);
  const hold = lt < -.3 ? 0 : 1;
  sis(ctx, lt, { hold, walk: lt < -.35 ? 1 : 0, face: lt < -.35 ? { eyes: 'normal', mouth: 'smile', browAng: 0, look: [-.5, .2] } : undefined, mark: clamp((lt + .3) / .2) });
  const j = dogJump(lt);
  dog3(ctx, dogX(lt), 1405 - j * 120, 300, lt, { run: 1, lead: true, mouth: j > .3 });
  if (lt > -.45 && lt < .1) pop3(ctx, 'SNAP!', ...toS(ctx, SX + 160, 1010), 80, lt + .4, { col: '#ffd23a', rot: -.12 });
}
// blurred park behind overlay shots
const card = (ctx, t, dark = .35) => backdrop(ctx, c => { park(c, camAt(t, 560, 1060, 1.35), t); sis(c, t); }, dark, 10);
// the arm close-up on a soft background: bg(c) draws the set
const armBg = (ctx, t, fn) => backdrop(ctx, fn || (c => park(c, camAt(t, 560, 1060, 1.35), t)), .25, 14);
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people slap a plaster on it -> myth X on "first"
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    armBg(ctx, t); scr(ctx);
    const slap = cueIn(0, 'slap') + .05, k = clamp((t - slap) / .12), hand = t < slap ? easeOut(clamp((t - B[1]) / (slap - B[1]))) : 1 - easeIn(clamp((t - slap - .15) / .3));
    const m = bigArm(ctx, 60, 1120, 720, -.04, { marks: 1, glow: .7, plaster: t > slap ? lerp(.5, 1, easeOut(k)) : 0 });
    if (hand > 0) { const hx = lerp(1300, m.mx + 60, hand), hy = lerp(500, m.my - 30, hand); povArm(ctx, 1500, 300, hx, hy, 46, TEAL, 40, .7); }
    plate(ctx, 'Most people…', lt - .05, { y: 300, col: '#fff3d6', out: cueIn(0, 'it') + .2 - B[1] });
    myth3(ctx, 'JUST A\nBANDAGE?', t - cueIn(0, 'it') - .15, { y: 600, size: 110, at: cueIn(1, 'first') - cueIn(0, 'it') - .15, tx: -110, tw: 560, xx: 300, xr: 170 });
  } },
  // first, wash it with soap and warm water
  { start: B[2], end: B[3], tr: 'whip', draw(ctx, lt, t) {
    const sk = sinkCU(ctx, t, { water: clamp(lt / .2) });
    const m = bigArm(ctx, 380, 1060, 760, -.06, { marks: 1, glow: .5, wet: clamp((lt - .3) / .4) });
    bubbles3(ctx, m.mx, m.my, 170, t, 16, clamp((t - cueIn(1, 'soap')) / .3), 5);
    plate(ctx, 'Soap + warm water', t - cueIn(1, 'wash') + .05, { y: 260, col: '#e3ffe9' }); slam(ctx, 'check', 950, 260, 60, t - cueIn(1, 'water') - .1);
  } },
  // bleeding a lot? press a clean pad on it
  { start: B[3], end: B[4], tr: 'cut', draw(ctx, lt, t) {
    armBg(ctx, t, c => sinkCU(c, t, { water: 0 })); scr(ctx);
    const pr = cueIn(2, 'press'), k = easeOut(clamp((t - pr + .25) / .3)), push = t > pr ? Math.sin(Math.min(1, (t - pr) / .4) * Math.PI) * 10 : 0;
    const m = bigArm(ctx, 80, 1120, 720, -.04, { marks: 1, glow: .5 });
    if (k > 0) { const px = lerp(m.mx + 300, m.mx, k), py = lerp(m.my - 400, m.my + push, k); gauzePad(ctx, px, py, 230, -.1); povArm(ctx, 1500, 200, px + 30, py - 20, 50, TEAL, 40, .7); }
    if (t > pr + .1) for (const sd of [-1, 1]) { const yy = m.my - 230 + Math.sin(t * 6) * 8; path(ctx, [[m.mx + sd * 190 - 26, yy], [m.mx + sd * 190 + 26, yy], [m.mx + sd * 190, yy + 34]]); fillStroke(ctx, '#ffd23a', 5); }
    plate(ctx, 'Bleeding a lot?', lt - .05, { y: 300, col: '#ffe3e3', out: pr - B[3] - .1 });
    plate(ctx, 'Press a clean pad on it', t - pr + .05, { y: 300, col: '#e3f0ff' });
  } },
  // not bleeding?
  { start: B[4], end: B[5], tr: 'whip', draw(ctx, lt, t) {
    armBg(ctx, t, c => sinkCU(c, t, { water: 0 })); scr(ctx); const z = 1 + lt * .06;
    ctx.save(); ctx.translate(540, 1100); ctx.scale(z, z); ctx.translate(-540, -1100); const m = bigArm(ctx, 20, 1120, 780, -.04, { marks: 1, glow: .5 }); ctx.restore();
    pop3(ctx, '?', 760, 900, 150, lt - .25, { col: '#ffd23a', rot: .1 });
    plate(ctx, 'Not bleeding?', lt - .05, { y: 300, col: '#fff3d6' });
  } },
  // gently squeeze it, so it bleeds a little
  { start: B[5], end: B[6], tr: 'cut', draw(ctx, lt, t) {
    armBg(ctx, t, c => sinkCU(c, t, { water: 0 })); scr(ctx);
    const m = bigArm(ctx, 20, 1120, 780, -.04, { marks: 1, glow: .5 });
    const sq = t > cueIn(3, 'squeeze') - .1 ? (1 - Math.cos((t - cueIn(3, 'squeeze') + .1) * 3.2)) / 2 : 0, gap = 175 - sq * 45;
    for (const sd of [-1, 1]) { const fx = m.mx + sd * gap, fy = m.my + 10; povArm(ctx, fx + sd * 140, 1900, fx, fy, 36, TEAL, sd * 30, .6);
      const ax = m.mx + sd * (gap + 90); path(ctx, [[ax + sd * 30, m.my - 90], [ax + sd * 30, m.my - 50], [ax - sd * 12, m.my - 70]]); fillStroke(ctx, TEAL, 5); }
    plate(ctx, 'Gently squeeze', t - cueIn(3, 'gently') + .05, { y: 300, col: '#e3f0ff' });
    label(ctx, 'so it bleeds a little', 540, 780, 52, TEAL, clamp((t - cueIn(3, 'so')) / .2));
  } },
  // then pat it dry, and cover it
  { start: B[6], end: B[7], tr: 'whip', draw(ctx, lt, t) {
    armBg(ctx, t); scr(ctx);
    const cov = cueIn(4, 'cover'), m = bigArm(ctx, 20, 1120, 780, -.04, { marks: 1, glow: .4 * (1 - clamp((t - cov) / .3)), plaster: t > cov ? easeOut(clamp((t - cov) / .25)) : 0 });
    if (t < cov) { const pat = Math.abs(Math.sin((t - B[6]) * 7)), a = clamp((t - B[6]) / .15) * (1 - clamp((t - cov + .2) / .2)); ctx.save(); ctx.globalAlpha = a; paperTowel(ctx, m.mx + 10, m.my - 30 - pat * 70, 300, 220, -.08); povArm(ctx, 1500, 200, m.mx + 40, m.my - 60 - pat * 70, 50, TEAL, 40, .7); ctx.restore(); }
    plate(ctx, 'Pat dry + cover', t - cueIn(4, 'pat') + .05, { y: 300, col: '#e3ffe9' }); slam(ctx, 'check', 880, 300, 60, t - cov - .3);
  } },
  // bitten on the hands, feet, face, or head?
  { start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t); const at = w => cueIn(5, w) - B[7];
    tiles(ctx, [['✋', 'hands', '#fff3d6'], ['🦶', 'feet', '#fff3d6'], ['🙂', 'face', '#fff3d6'], ['🧑', 'head', '#fff3d6']], lt,
      { y: 620, s: 250, gap: 60, cols: 2, ts: [at('hands') - .15, at('feet') - .15, at('face') - .15, at('head') - .15] });
    plate(ctx, 'Bitten here?', lt - .05, { y: 300, col: '#fff3d6' });
  } },
  // or hot and swollen later?
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
    armBg(ctx, t); scr(ctx); const k = easeOut(clamp((t - cueIn(5, 'hot')) / .5));
    bigArm(ctx, 20, 1160, 780, -.04, { marks: 1, glow: .5 + .5 * k + .1 * Math.sin(t * 3), swell: easeOut(clamp((t - cueIn(5, 'swollen')) / .4)) });
    clock3(ctx, 830, 620, 120, lt - .1, 'later', { dur: 1.4, frac: .5, size: 46 });
    plate(ctx, 'Hot + swollen later?', t - cueIn(5, 'hot') + .1, { y: 300, col: '#ffe3e3' });
  } },
  // call 111
  { start: B[9], end: B[10], tr: 'cut', draw(ctx, lt, t) { card(ctx, t, .4); tint(ctx, '#9ac4ff', .25); phone3(ctx, lt, t, 'Your doctor'); } },
  // large or deep, or won't stop bleeding?
  { start: B[10], end: B[11], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t); wash(ctx, '#ff9a9a', .15); const at = w => cueIn(6, w) - B[10];
    tiles(ctx, [['📏', 'large or deep', '#ffe3e3'], [(c, s) => gauzePad(c, 0, 0, s * .62, -.12, 1), 'won’t stop bleeding', '#ffe3e3']], lt,
      { y: 860, s: 320, gap: 70, ts: [at('large') - .15, at('wont') - .2] });
    plate(ctx, 'Any of these?', lt - .05, { y: 520, col: '#ffe3e3' });
  } },
  // go to A&E
  { start: B[11], end: B[12], tr: 'cut', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 560, 1010, .95, 1.5), t, { floor: 1240, day: 1, l1: 'ER', l2: 'HOSPITAL', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); text(c, 'H', x, y + 4, 86, '#ffffff'); } });
    const k = easeOut(clamp(lt / 1.5)), x = lerp(200, 560, k);
    const me = sis(ctx, t, { x, y: 1340, s: 600, face: WORRY, mark: 0 }); const [bx, by] = wpt(me, ...ARM.bite); gauzePad(ctx, bx, by, 70, ARM.ang);
    drawStick(ctx, C(YOU, { x: x - 300, y: 1350, s: 580, t, legs: walkLegs(t + .2, 9, .45 * (1 - k * .7)), arms: walkArms(t + .2, 9, .3 * (1 - k)), face: CALM }));
    plate(ctx, 'Go to the ER', t - cueIn(6, 'go') + .05, { y: 520, col: '#ffe3e3' });
  } },
  // loop: the dog runs in, nips her arm, runs off = frame 1
  { start: B[12], end: B[13], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[13] - B[12])); } },
];
// sound
sfx(.1, 'woof', .55); sfx(1.2, 'woof', .35);
sfx(B[1] + .05, 'whoosh', .3); sfx(cueIn(0, 'slap') + .05, 'hit', .3); sfx(cueIn(0, 'it') + .15, 'pop', .35, 520); sfx(cueIn(1, 'first'), 'x', .45);
sfx(B[2], 'whip', .4); sfx(B[2] + .05, 'water', .35, B[3] - B[2] - .1); sfx(cueIn(1, 'soap'), 'bubbles', .4); sfx(cueIn(1, 'water') + .1, 'ok', .4);
sfx(B[3] + .05, 'pop', .3, 560); sfx(cueIn(2, 'press') - .1, 'whoosh', .25); sfx(cueIn(2, 'press') + .2, 'thud', .3, 140);
sfx(B[4], 'whip', .4); sfx(B[4] + .3, 'pop', .35, 700);
sfx(cueIn(3, 'gently'), 'pop', .3, 520);
sfx(B[6], 'whip', .4); sfx(cueIn(4, 'pat'), 'rustle', .35, .8); sfx(cueIn(4, 'cover') + .05, 'pop', .4, 600); sfx(cueIn(4, 'cover') + .3, 'ok', .4);
sfx(B[7], 'whip', .4); ['hands', 'feet', 'face', 'head'].forEach((w, i) => sfx(cueIn(5, w) - .15, 'pop', .35, 520 + i * 60));
sfx(cueIn(5, 'hot'), 'pop', .3, 440);
sfxDial(B[9], 'Your doctor');
sfx(B[10], 'whip', .4); sfx(cueIn(6, 'large') - .15, 'pop', .35, 520); sfx(cueIn(6, 'wont') - .2, 'pop', .35, 640);
sfx(B[11] + .05, 'steps', .3, 5); sfx(cueIn(6, 'go'), 'pop', .35, 600);
sfx(B[12], 'whoosh', .4); sfx(TEND - .45, 'woof', .5); sfx(TEND - .35, 'click', .5);
window.MUSIC = [[0, 'bounce'], [B[2], 'pluck'], [B[7], 'pulse'], [B[12], 'bounce']];
window.AMB = [['birds', 0, B[2], .25], ['room', B[2], B[7], .3], ['birds', B[7], B[11], .2], ['traffic', B[11], B[12], .25], ['birds', B[12], TEND, .25]];
