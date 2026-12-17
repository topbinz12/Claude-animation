// S3E7 Electric shock. Garage, wet floor: Dad picked a wet extension lead up out of a puddle and he's stuck to it. A/B = pull him off vs power off at the mains.
// Seizure-safe: the glow and zigzags are a steady yellow that only wiggles (no flashing); the light going off is one slow dim. Loop: last shot = Dad lifting the lead, landing on frame 1.
window.SOURCE = 'Mayo Clinic · AHA';
window.HOOK = { l1: 'Dad’s getting a shock.', l2: 'Do you grab him?', col: '#e8352e', word: 'DON’T\nTOUCH!', emoji: '⚡', wx: 250, wy: 660, wr: 165, wrot: -.1 };
const FY = 1150, TEND = window.TOTAL, TEAL = '#2fb3a1', DX = 640, DY = FY + 170, DS = 640;
const B = [0, cueIn(0, 'most') - .1, cueIn(1, 'youll') - .1, LINE(2) - .12, LINE(3) - .12, LINE(4) - .12, cueIn(4, 'stay') - .1, LINE(5) - .12, LINE(6) - .12,
  LINE(7) - .12, cueIn(7, 'still') - .25, LINE(8) - .12, TEND];
HOOK.end = B[1];
const OFF = cueIn(3, 'breaker') + .05;   // the main switch goes down
const SHOCK = { eyes: 'wide', mouth: 'teeth', browAng: .45 };
const SIT = { L: [-1.8, .9], R: [1.8, -.9] };
const toS = (ctx, x, y) => { const p = ctx.getTransform().transformPoint(new DOMPoint(x, y)), b = ctx._base || 1; return [p.x / b, p.y / b]; };
const wpt = (o, px, py) => { const a = o.lean || 0, f = o.flip || 1; return [o.x + o.s * f * (px * Math.cos(a) - py * Math.sin(a)), o.y + o.s * (px * Math.sin(a) + py * Math.cos(a))]; };
const garage = (c, cam, tt, o = {}) => drawGarage(c, cam, tt, Object.assign({ floor: FY }, o));
const dimmer = (ctx, a) => darkness(ctx, .2 * a, '#0b1030');
// Dad in the puddle. k: 0 hand down at the lead in the water .. 1 lifted; zap 0..1 shock (stiff, shaking, zigzags, glow)
function dad(ctx, tt, o = {}) {
  const k = o.k == null ? 1 : o.k, z = o.zap == null ? 1 : o.zap, dr = o.drop || 0, x = (o.x || DX) + Math.sin(tt * 47) * 3 * z;
  const hand = [lerp(lerp(.3, .36, k), .3, dr), lerp(lerp(.05, -.27, k), -.2, dr)];
  const me = C(DAD, { x, y: o.y || DY, s: o.s || DS, t: tt, flip: -1, lean: lerp(.3, -.03, k),
    legs: z > .5 ? { L: [.45, -.15], R: [-.32, -.2] } : POSE.idle.legs,
    arms: { R: { ik: hand }, L: z > .5 ? [2.05 + Math.sin(tt * 40) * .03, .35] : [.3, -.1] },
    face: o.face || (z > .5 ? SHOCK : { eyes: 'normal', mouth: 'flat', browAng: 0, look: [.4, .5] }) });
  drawStick(ctx, me);
  const [hx0, hy0] = wpt(me, ...hand), [cx, cy] = wpt(me, 0, -.5), f = easeIn(dr), hx = lerp(hx0, 400, f), hy = lerp(hy0, DY - 5, f);
  cable(ctx, hx - 60, hy + 20, 380, DY + 10, 40 * (1 - f)); cable(ctx, 380, DY + 10, -60, DY - 50, 30);
  socketBlock(ctx, hx - 10, hy + 6, 150, lerp(-.35, .08, f));
  if (z > 0) { glowAt(ctx, hx, hy, 190, z); zapLines(ctx, cx, cy, .44 * me.s, tt, z); for (let i = 0; i < 3; i++) star5(ctx, hx - 40 + i * 40, hy - 50 - (i % 2) * 30, 18 + 4 * Math.sin(tt * 5 + i), i, '#ffe14d'); }
  return { me, hx, hy, cx, cy };
}
// Dad sitting on the wet floor after the power is off
function dadSit(ctx, tt, o = {}) {
  const s = o.s || 600, x = o.x || 470, y = DY + .27 * s;
  ellipse(ctx, x + .1 * s, DY + 4, .3 * s, .035 * s); ctx.fillStyle = 'rgba(40,60,110,.2)'; ctx.fill();
  const me = C(DAD, { x, y, s, t: tt, shadow: false, legs: SIT, arms: { L: { ik: [-.33, -.3] }, R: { ik: [.2, -.33] } }, face: o.face || { eyes: 'normal', mouth: 'flat', browAng: .2, look: [.3, .1] }, bob: Math.sin(tt * 1.6) * .004 });
  drawStick(ctx, me); return me;
}
// you, kneeling (facing left). hand = world point for the right hand
function youKneel(ctx, x, tt, hand, o = {}) {
  const s = o.s || 600, me = C(YOU, { x, y: DY + 40 + .1 * s, s, t: tt, flip: -1, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, face: o.face || WORRY });
  me.arms = { L: [.4, -.3], R: hand ? { ik: loc(me, ...hand) } : [.3, -.1] }; drawStick(ctx, me); return me;
}
function frame1(ctx, lt) {
  const cam = camAt(lt, kf(lt, [[-2.5, 560], [0, 598], [2.6, 606]]), kf(lt, [[-2.5, 1080], [0, 1004], [2.6, 996]]), kf(lt, [[-2.5, 1.3], [0, 1.55], [2.6, 1.62]]), 2);
  garage(ctx, cam, lt);
  const k = ease(clamp((lt + 2.3) / 1.1)), z = lt < -1.1 ? 0 : clamp((lt + 1.1) / .15);
  dad(ctx, lt, { k: lt < -2.5 ? 1 : k, zap: z });
}
// back to the shock, blurred (for overlay shots)
const card = (ctx, t, dark = .4) => backdrop(ctx, c => { garage(c, camAt(t, 600, 1000, 1.4), t); dad(c, t); }, dark, 10);
window.SHOTS = [
  { start: B[0], end: B[1], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt); } },
  // most people grab him -> your hand stops an inch from his arm. Don't touch him
  { start: B[1], end: B[2], tr: 'cut', draw(ctx, lt, t) {
    garage(ctx, camAt(t, 610, 990, 1.45, 1.5), t);
    const d = dad(ctx, t), [sx, sy] = toS(ctx, ...wpt(d.me, .12, -.5)); scr(ctx);
    const dont = cueIn(1, 'dont'), reach = easeOut(clamp((t - B[1] - .15) / (dont - B[1] - .35))), back = t > dont ? easeOut(clamp((t - dont) / .25)) : 0;
    const hx = lerp(-80, sx - 95, reach) - back * 60, hy = lerp(1750, sy + 40, reach) + back * 30;
    povArm(ctx, -220, 2150, hx, hy, 44, TEAL, -60, .78);
    if (t > dont) { ctx.save(); ctx.setLineDash([12, 12]); line(ctx, hx + 50, hy - 10, sx - 20, sy + 5, 8, '#e8352e'); ctx.restore(); }
    slam(ctx, 'x', (hx + sx) / 2 + 10, hy - 120, 120, t - dont);
    plate(ctx, 'Most people grab him', t - cueIn(0, 'most') + .1, { y: 300, col: '#fff3d6', out: dont - cueIn(0, 'most') + .1 });
    plate(ctx, 'Don’t touch him', t - dont + .05, { y: 300, col: '#ffe3e3' });
  } },
  // you'll get it too
  { start: B[2], end: B[3], tr: 'cut', draw(ctx, lt, t) {
    garage(ctx, camAt(t, 520, 1000, 1.2, 2), t);
    const you = C(YOU, { x: 300 + Math.sin(t * 47) * 3, y: DY + 10, s: 600, t, legs: { L: [.3, -.2], R: [-.2, -.1] }, face: SHOCK });
    you.arms = { R: { ik: loc(you, ...wpt(C(DAD, { x: DX, y: DY, s: DS, flip: -1, lean: -.03 }), .1, -.46)) }, L: [2.0, .3] };
    const d = dad(ctx, t); drawStick(ctx, you);
    zapLines(ctx, ...wpt(you, 0, -.5), .44 * 600, t + 3, clamp(lt / .2), 8, 11);
    plate(ctx, 'You’ll get it too', lt - .05, { y: 300, col: '#ffe3e3' });
  } },
  // A/B: pull him off, or power off?
  { start: B[3], end: B[4], tr: 'whip', draw(ctx, lt, t) {
    card(ctx, t); plate(ctx, 'So what do you do?', lt - .05, { y: 520, col: '#fff3d6' });
    const rv = cueIn(2, 'power') + .85 - B[3];
    quizCard(ctx, 1000, 'pull him off', 'power off', 1, lt, rv, [c => { drawStick(c, C(DAD, { x: 40, y: 95, s: 190, t, flip: -1, shadow: false, legs: { L: [.45, -.15], R: [-.32, -.2] }, arms: { L: [2.05, .35], R: [.6, -.3] }, face: SHOCK })); zapLines(c, 40, 0, 90, t, 1, 6, 21);
        povArm(c, -200, 60, -12, -10, 16, TEAL, 10, .7); curvedArrow(c, -110, -40, 60, -2.6, -.9, '#e8352e', 1); },
      c => consumerUnit(c, 0, -10, 260, { off: easeOut(clamp((lt - rv) / .3)) })]);
  } },
  // switch off the power at the mains first -> the glow stops
  { start: B[4], end: B[5], tr: 'cut', draw(ctx, lt, t) {
    const cuX = 1150, cuY = FY - 780, pan = ease(clamp((t - OFF - .5) / .45));
    garage(ctx, camAt(t, lerp(cuX - 10, 640, pan), lerp(cuY + 60, 1000, pan), lerp(3.1, 1.35, pan), 1), t, { off: easeOut(clamp((t - OFF) / .15)), lit: 1 - clamp((t - OFF) / .4) });
    const z = 1 - clamp((t - OFF) / .2), d = dad(ctx, t, { zap: z, drop: clamp((t - OFF - .3) / .35), face: z > .5 ? SHOCK : { eyes: 'normal', mouth: 'o', browAng: .3, look: [-.3, .3] } });
    const [lx, ly] = toS(ctx, cuX - 64, cuY + lerp(-15, 15, clamp((t - OFF) / .15))); scr(ctx);
    if (pan < 1) { const reach = easeOut(clamp((lt - .1) / .7)), away = easeIn(clamp((t - OFF - .1) / .25)); povArm(ctx, -260, 2200, lerp(-100, lx + 20, reach) - away * 300, lerp(1900, ly + 40, reach) + away * 500, 46, TEAL, -80, .8); }
    dimmer(ctx, clamp((t - OFF) / .4));
    plate(ctx, 'Power OFF', t - OFF - .1, { y: 300, col: '#e3ffe9' }); if (t > OFF + .1) slam(ctx, 'check', 830, 300, 70, t - OFF - .25);
  } },
  // can't reach the switch?
  { start: B[5], end: B[6], tr: 'whip', draw(ctx, lt, t) {
    garage(ctx, camAt(t, 700, 1000, .86, 1.5), t);
    drawStick(ctx, C(YOU, { x: 230, y: DY + 10, s: 560, t, legs: POSE.idle.legs, arms: { L: [.4, -.2], R: [1.3, -.6] }, face: WORRY }));
    dad(ctx, t); const [ax, ay] = toS(ctx, 320, 1000), [bx, by] = toS(ctx, 1060, 450), [mx, my] = toS(ctx, 700, 600); scr(ctx);
    const a = clamp((lt - .1) / .3); ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my - 200, bx, by); ctx.lineWidth = 12; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.restore();
    slam(ctx, 'x', mx, my - 90, 90, t - cueIn(4, 'switch'));
    plate(ctx, 'Can’t reach the switch?', lt - .05, { y: 230, col: '#ffe3e3' });
  } },
  // stay away from him until you're sure it's off
  { start: B[6], end: B[7], tr: 'cut', draw(ctx, lt, t) {
    garage(ctx, camAt(t, 660, 1010, .86 + lt * .02, 1.5), t);
    const ring = easeOut(clamp((lt - .1) / .4)); ctx.save(); ctx.globalAlpha = ring; ellipse(ctx, DX, DY + 5, 400 * (.85 + .15 * ring), 105 * (.85 + .15 * ring)); ctx.fillStyle = 'rgba(232,53,46,.14)'; ctx.fill();
    ctx.setLineDash([30, 20]); ctx.lineDashOffset = -t * 50; ctx.lineWidth = 12; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.restore();
    const k = ease(clamp((lt - .1) / .9));
    drawStick(ctx, C(YOU, { x: lerp(260, 180, k), y: DY + 10, s: 560, t, legs: k > 0 && k < 1 ? walkLegs(t, 10, .35) : POSE.idle.legs, arms: { L: [2.4, .3], R: [2.4, .3] }, face: WORRY }));
    dad(ctx, t);
    plate(ctx, 'Stay away until it’s off', t - cueIn(4, 'stay') + .05, { y: 230, col: '#ffe3e3' });
  } },
  // power off? now check on him
  { start: B[7], end: B[8], tr: 'whip', draw(ctx, lt, t) {
    garage(ctx, camAt(t, 660, 1080, 1.45, 1.5), t, { off: 1, lit: 0 });
    const me = dadSit(ctx, t), [sx, sy] = wpt(me, .12, -.5); youKneel(ctx, 880, t, [sx + 10, sy + 10]);
    const [fx, fy] = toS(ctx, ...wpt(me, 0, -.765)); dimmer(ctx, 1); scr(ctx);
    const a = clamp((t - cueIn(5, 'check')) / .25); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 40; circle(ctx, fx, fy, 150); ctx.lineWidth = 10; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); ctx.restore(); }
    plate(ctx, 'Power off?', lt - .05, { y: 300, col: '#e3ffe9', out: cueIn(5, 'now') - B[7] - .1 });
    plate(ctx, 'Now check on him', t - cueIn(5, 'now') + .05, { y: 300, col: '#fff3d6' });
  } },
  // not breathing? call 999
  { start: B[8], end: B[9], tr: 'cut', draw(ctx, lt, t) {
    backdrop(ctx, c => { garage(c, camAt(t, 660, 1080, 1.45), t, { off: 1, lit: 0 }); const me = dadSit(c, t), [sx, sy] = wpt(me, .12, -.5); youKneel(c, 880, t, [sx + 10, sy + 10]); dimmer(c, 1); }, .4, 10);
    tint(ctx, '#9ac4ff', .25); plate(ctx, 'Not breathing?', t - cueIn(6, 'not') + .05, { y: 300, col: '#ffe3e3' }); phone3(ctx, lt - .25, t, '911');
  } },
  // even if he seems fine
  { start: B[9], end: B[10], tr: 'whip', draw(ctx, lt, t) {
    garage(ctx, camAt(t, 560, 1010, 1.3, 1.5), t, { puddle: false });
    drawStick(ctx, C(YOU, { x: 270, y: DY + 10, s: 580, t, legs: POSE.idle.legs, arms: POSE.idle.arms, face: WORRY }));
    drawStick(ctx, C(DAD, { x: 700, y: DY + 10, s: 620, t, flip: -1, legs: POSE.idle.legs, arms: { L: [.4, -.2], R: [1.8, 1.2 + Math.sin(t * 9) * .25] }, face: { eyes: 'happy', mouth: 'grin', browAng: 0 } }));
    scr(ctx); bubble3(ctx, 800, 540, 380, 130, 'I’m fine!', 745, 680, { a: clamp((lt - .1) / .2) });
    plate(ctx, 'Seems fine?', t - cueIn(7, 'seems') + .1, { y: 300, col: '#fff3d6' });
  } },
  // he still needs to see a doctor
  { start: B[10], end: B[11], tr: 'cut', draw(ctx, lt, t) {
    drawDentist(ctx, camAt(t, 560, 1010, .95, 1.5), t, { floor: 1240, day: 1, l1: 'DOCTOR', l2: 'GET CHECKED', icon: (c, x, y) => { rrect(c, x - 55, y - 55, 110, 110, 18); fillStroke(c, '#1f5fc4', 6); c.save(); c.lineCap = 'round'; c.beginPath(); c.arc(x, y - 18, 26, Math.PI, 0, true); c.lineWidth = 9; c.strokeStyle = '#ffffff'; c.stroke(); line(c, x, y + 8, x, y + 22, 9, '#ffffff'); circle(c, x, y + 32, 14); c.fillStyle = '#ffffff'; c.fill(); c.restore(); } });
    const k = easeOut(clamp(lt / 1.6)), x = lerp(180, 560, k), wl = walkLegs(t, 9, .45 * (1 - k * .7));
    drawStick(ctx, C(DAD, { x, y: 1340, s: 600, t, legs: wl, arms: walkArms(t, 9, .3 * (1 - k)), face: CALM }));
    drawStick(ctx, C(YOU, { x: x - 300, y: 1350, s: 580, t, legs: walkLegs(t + .2, 9, .45 * (1 - k * .7)), arms: walkArms(t + .2, 9, .3 * (1 - k)), face: CALM }));
    plate(ctx, 'Still see a doctor', t - cueIn(7, 'still') + .05, { y: 300, col: '#e3f0ff' });
  } },
  // loop: Dad lifts the wet lead out of the puddle, landing on frame 1
  { start: B[11], end: B[12], tr: 'whip', draw(ctx, lt) { frame1(ctx, lt - (B[12] - B[11])); } },
];
// sound: steady buzz while the power's on; music cuts dead when the mains go off
sfx(.02, 'zap', .16, B[2] - .1);
sfx(B[1] + .15, 'whoosh', .3); sfx(cueIn(1, 'dont'), 'x', .45);
sfx(B[2] + .05, 'zap', .2, B[3] - B[2] - .1);
sfx(B[3], 'whip', .4); sfx(B[3] + .05, 'pop', .35, 560); [0, 1, 2].forEach(i => sfx(B[3] + .5 + i * (cueIn(2, 'power') + .85 - B[3] - .4) / 3, 'tick', .35)); sfx(cueIn(2, 'power') + .85, 'ok', .5);
sfx(B[4] + .1, 'whoosh', .3); sfx(OFF, 'click', .7); sfx(OFF + .02, 'powerdown', .5); sfx(OFF + .3, 'ok', .4);
sfx(B[5], 'whip', .4); sfx(B[5] + .05, 'zap', .14, B[7] - B[5] - .1); sfx(cueIn(4, 'switch'), 'x', .45);
sfx(cueIn(4, 'stay'), 'steps', .35, 3); sfx(cueIn(4, 'stay') + .1, 'pop', .3, 520);
sfx(B[7], 'whip', .4); sfx(cueIn(5, 'power'), 'ok', .35); sfx(cueIn(5, 'check'), 'ding', .3);
sfxDial(B[8] + .25, '911');
sfx(B[9], 'whip', .4); sfx(B[9] + .15, 'pop', .35, 700);
sfx(B[10] + .05, 'steps', .3, 5); sfx(cueIn(7, 'still'), 'pop', .3, 600);
sfx(B[11], 'whoosh', .4); sfx(TEND - 1.1, 'zap', .16, 1.1);
window.MUSIC = [[0, 'drone'], [OFF, 'none'], [B[7], 'warm'], [B[11], 'drone']];
window.AMB = [['hum', 0, OFF, .4], ['room', OFF, B[5], .3], ['hum', B[5], B[7], .35], ['room', B[7], B[11], .3], ['hum', B[11], TEND, .4]];
