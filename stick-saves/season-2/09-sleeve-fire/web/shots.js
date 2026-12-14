// ---------- S2E9: sleeve catches fire (campsite at night, teammate hero, phone-POV hook + scream, real-stat scoreboard) ----------
const L = LINE, LE = LINE_END;
const KIT = '#16a2a0';
const KAI = { cols: [KIT, KIT], hat: 'cap', hatCol: '#ff8a3d', belt: false };
const JO = { cols: [KIT, KIT], hat: 'pigtails', hatCol: '#2b1d14', bowCol: '#ff8a3d', belt: false };
const MAX = { cols: [KIT, KIT], hat: 'beanie', hatCol: '#ffd23a', belt: false };
const STEPS = [['1', 'stop, drop, roll', '#e8352e'], ['2', 'cool 20 min', '#2f7fe0'], ['3', 'watch + rings off', '#7a4bc4'], ['4', 'cling film', '#16a2a0'], ['5', 'big burn? call', '#ff8a3d']];
const FY = 1000, GY = 1230;
const T_CATCH = .95, T_RUN = 1.55, T_FALL = 2.1, T_REAL = 2.45;
const camp = (ctx, cam, t, o = {}) => drawCampsite(ctx, cam, t, Object.assign({ floor: FY }, o));
const scr = (cam, x, y) => [(x - cam.x) * cam.z + 540, (y - cam.y) * cam.z + 960];
const TR = (t, a = 1, y = 225) => { const c = (w, l, fb) => cueIn(l, w, fb); const k = t < c('cool', 1, 7) ? 0 : t < L(4) ? 1 : t < L(5) ? 2 : t < c('call', 6, 26.6) ? 3 : 4;
  const t0 = [L(0) + .6, c('cool', 1, 7), L(4), L(5), c('call', 6, 26.6)][k]; tracker(ctx0, STEPS, k, t - t0, a, 'bar', y); };
let ctx0 = null;

function jersey(ctx, x, y, s, n) { text(ctx, n, x, y - .42 * s, .13 * s, '#ffffff', INK, .02 * s); text(ctx, n, x, y - .42 * s, .13 * s, '#ffffff'); }
function fwd(b, side) { return [side * Math.sin(b), Math.cos(b)]; }
function burnOn(c, h, b, side, k = 1) { if (k <= 0) return; const d = fwd(b, side), bx = h[0] - d[0] * .08, by = h[1] - d[1] * .08;
  c.save(); c.translate(bx, by); c.rotate(Math.atan2(d[1], d[0])); c.globalAlpha *= k; c.beginPath(); c.ellipse(0, 0, .06, .026, 0, 0, TAU); c.fillStyle = 'rgba(255,90,60,.9)'; c.fill(); c.beginPath(); c.ellipse(0, 0, .035, .013, 0, 0, TAU); c.fillStyle = 'rgba(255,190,150,.9)'; c.fill(); c.restore(); }
const kaiProps = (o) => (c, k, h, b, side) => {
  if (k !== 'R') return;
  if (o.stick) { const tx = h[0] + .5, ty = h[1] - .16; line(c, h[0], h[1], tx, ty, .016, '#8a5a3a'); rrect(c, tx - .03, ty - .04, .08, .07, .025); fillStroke(c, '#fff8ee', .01); }
  if (o.burn) burnOn(c, h, b, side, o.burn);
  if (o.film) { const d = fwd(b, side); c.save(); c.translate(h[0] - d[0] * .08, h[1] - d[1] * .08); c.rotate(Math.atan2(d[1], d[0])); rrect(c, -.09, -.04, .18, .08, .02); c.fillStyle = 'rgba(225,245,255,.55)'; c.fill(); c.lineWidth = .006; c.strokeStyle = '#ffffff'; c.stroke(); line(c, -.05, -.02, .02, -.02, .006, '#ffffff'); c.restore(); }
  if (o.fire > 0) flame(c, h[0] - .02, h[1] + .02, .3 * o.fire, o.t, 3);
};
function smoke(ctx, x, y, t, a = 1, n = 4) { for (let i = 0; i < n; i++) { const k = (t * .6 + i / n) % 1; puff(ctx, x + Math.sin(t * 2 + i) * 20, y - k * 220, 20 + k * 40, t, '#9aa0b5', i + 2, a * (1 - k) * .8); } }
function phoneUI(ctx, lt) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  rrect(ctx, -20, -20, W + 40, H + 40, 110); ctx.lineWidth = 60; ctx.strokeStyle = '#0d0d12'; ctx.stroke();
  for (const [x, y, sx, sy] of [[110, 330, 1, 1], [970, 330, -1, 1], [110, 1520, 1, -1], [970, 1520, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x, y + sy * 80); ctx.lineTo(x, y); ctx.lineTo(x + sx * 80, y); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke(); }
  if (Math.sin(lt * 7) > -.4) { circle(ctx, 120, 175, 17); ctx.fillStyle = '#ff3b30'; ctx.fill(); }
  text(ctx, 'REC', 200, 178, 44, '#ffffff', INK, 0, 'Poppins', 700); text(ctx, '00:0' + Math.floor(lt + 4), 540, 178, 44, '#ffffff');
  rrect(ctx, 880, 156, 80, 40, 8); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); rrect(ctx, 886, 162, 50, 28, 4); ctx.fillStyle = '#7dd321'; ctx.fill();
  circle(ctx, 540, 1720, 72); ctx.lineWidth = 10; ctx.strokeStyle = '#fff'; ctx.stroke(); rrect(ctx, 510, 1690, 60, 60, 12); ctx.fillStyle = '#ff3b30'; ctx.fill();
  ctx.restore();
}
function kaiSit(ctx, x, s, o = {}) {
  const k = C(KAI, Object.assign({ x, y: GY + .21 * s, s, shadow: false, legs: { L: [1.45, -2.55], R: [1.45, -2.55] }, arms: { L: [.4, -.3], R: [.4, -.3] }, face: { eyes: 'normal', mouth: 'flat' } }, o));
  ellipse(ctx, x, GY - 4, .32 * s, .045 * s); ctx.fillStyle = 'rgba(10,10,30,.3)'; ctx.fill(); drawStick(ctx, k); return k;
}
function joKneel(ctx, x, s, o = {}) { const j = C(JO, Object.assign({ x, y: GY + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, arms: { L: [.3, -.3], R: [.3, -.3] }, face: { eyes: 'normal', mouth: 'flat', look: [-.7, .3] } }, o)); drawStick(ctx, j); return j; }
function pourScene(ctx, lt, t, o = {}) {   // Kai sits with his arm out, Jo pours a big bottle of water over it
  const cam = camAt(t, 560, 1040, 1.1, 2);
  camp(ctx, cam, t, { fireX: 110, fireY: 1150, fireS: 210 });
  applyCam(ctx, cam, 1);
  logSeat(ctx, 380, GY - 40, 420, 300);
  cooler(ctx, 1010, GY + 10, 190); for (let i = 0; i < 3; i++) waterBottle(ctx, 950 + i * 55, GY - 85, 70);
  const ks = 560, ko = { x: 400, y: GY + .21 * ks, s: ks }, hx = 650, hy = 1075;
  kaiSit(ctx, 400, ks, { arms: { L: [.5, -.4], R: { ik: loc(ko, hx, hy), bend: -1 } }, face: { eyes: 'normal', mouth: 'flat', look: [.7, .4], browAng: .2 }, prop: kaiProps({ burn: 1, t }) });
  const js = 620, jo = joKneel(ctx, 820, js, { face: { eyes: 'normal', mouth: o.talk && Math.sin(t * 13) > 0 ? 'o' : 'flat', look: [-.7, .4], browAng: .2 },
    arms: { L: [.3, -.3], R: o.phone ? { ik: [.22, -.6], bend: -1 } : [.3, -.3] }, prop: o.phone ? (c, k, h) => { if (k === 'R') { rrect(c, h[0] - .03, h[1] - .1, .07, .14, .015); fillStroke(c, '#2a2f3a', .01); } } : null });
  const bx = 740 + Math.sin(t * 3) * 6, by = 950, br = -2.1;
  waterBottle(ctx, bx, by, 170, br); armOver(ctx, jo, -1, bx - 70, by + 40, 1, 1.4);
  const mx = bx + Math.sin(br) * 170 * 1.05, my = by - Math.cos(br) * 170 * 1.05;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(mx - 6 + i * 6, my); ctx.quadraticCurveTo(mx - 20 + i * 6 + Math.sin(t * 20 + i) * 4, (my + hy) / 2, hx - 40 + i * 8, hy - 18); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(120,210,255,.85)'; ctx.stroke(); }
  for (let i = 0; i < 6; i++) { const k = (t * 2.2 + i / 6) % 1; circle(ctx, hx - 50 + i * 12 + Math.sin(i * 3) * 20, hy + k * 160, 6 * (1 - k * .5)); ctx.fillStyle = 'rgba(120,210,255,.8)'; ctx.fill(); }
  const f = scr(cam, 110, 1080); nightGrade(ctx, f[0] + 200, f[1], 1000, .75);
  return cam;
}
// illustrated close-up of Kai's forearm (shots 7-8)
function armClose(ctx, t, o = {}) {
  bgSoft(ctx, c => { const cm = { x: 560, y: 1040, z: 1.1, r: 0 }; camp(c, cm, t, { fireX: 110, fireY: 1150, fireS: 210 }); nightGrade(c, 300, 1100, 1000, .7); }, 10);
  ctx.save(); ctx.translate(0, Math.sin(t * 1.3) * 6);
  const ax0 = -80, ay0 = 1010, ax1 = 860, ay1 = 900;
  line(ctx, ax0, ay0, ax1, ay1, 70, INK);
  ctx.save(); ctx.translate(ax0, ay0); ctx.rotate(Math.atan2(ay1 - ay0, ax1 - ax0)); rrect(ctx, -60, -82, 340, 164, 40); fillStroke(ctx, KIT, 9);
  ctx.beginPath(); ctx.moveTo(278, -82); for (let i = 0; i <= 8; i++) ctx.lineTo(278 + (i % 2 ? 22 : 0), -82 + i * 20.5); ctx.lineTo(240, 82); ctx.lineTo(240, -82); ctx.closePath(); ctx.fillStyle = '#3a3240'; ctx.fill();
  ctx.restore();
  const bx = 470, by = ay0 + (ay1 - ay0) * ((bx - ax0) / (ax1 - ax0));
  ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.atan2(ay1 - ay0, ax1 - ax0)); ctx.beginPath(); ctx.ellipse(0, 0, 150, 52, 0, 0, TAU); ctx.fillStyle = 'rgba(255,85,60,.95)'; ctx.fill(); ctx.beginPath(); ctx.ellipse(-10, -6, 90, 26, 0, 0, TAU); ctx.fillStyle = 'rgba(255,180,140,.95)'; ctx.fill();
  if (o.film > 0) { const w = 360 * o.film; rrect(ctx, -180, -95, w, 190, 26); ctx.fillStyle = 'rgba(225,245,255,.5)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke(); for (let i = 0; i < 3; i++) { const x0 = -150 + i * 100; if (x0 < -180 + w - 40) line(ctx, x0, -60, x0 + 50, -20, 7, 'rgba(255,255,255,.8)'); } }
  ctx.restore();
  if (o.watch != null && o.watch < 1) { const k = ease(o.watch), wx = 770 + k * 260, wy = 912 - k * 240; ctx.save(); ctx.translate(wx, wy); ctx.rotate(-.1 + k * 1.2); ctx.globalAlpha = 1 - k * .3;
    rrect(ctx, -34, -60, 68, 120, 14); fillStroke(ctx, '#ff8a3d', 7); circle(ctx, 0, 0, 44); fillStroke(ctx, '#ffffff', 7); line(ctx, 0, 0, 0, -26, 6); line(ctx, 0, 0, 18, 6, 6); ctx.restore(); }
  circle(ctx, ax1 + 20, ay1 - 6, 58); ctx.fillStyle = INK; ctx.fill(); line(ctx, ax1 + 10, ay1 - 40, ax1 + 40, ay1 - 95, 30, INK);
  ctx.restore();
  return [bx, by];
}
function butter(ctx, x, y) { ellipse(ctx, x, y + 40, 90, 22); fillStroke(ctx, '#ffffff', 6); rrect(ctx, x - 60, y - 30, 120, 66, 10); fillStroke(ctx, '#ffe07a', 6); line(ctx, x - 40, y - 12, x + 10, y - 12, 5, '#fff6c8'); }
function creamTube(ctx, x, y) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.5); path(ctx, [[-70, -34], [70, -26], [70, 26], [-70, 34]]); fillStroke(ctx, '#ffffff', 6); rrect(ctx, 66, -18, 34, 36, 6); fillStroke(ctx, '#ff5fa8', 6); line(ctx, -40, -8, 30, -6, 5, '#ff8fb8'); line(ctx, -40, 8, 20, 7, 5, '#ff8fb8'); ctx.restore(); }

const SHOTS = [];
// 1 — phone POV: Jo is filming the marshmallows; Kai waves, sleeve gets too close to the fire
SHOTS.push({ start: 0, end: T_RUN, tr: 'cut', draw(ctx, lt, t) {
  const h = shake(t, 10, .6), cam = { x: 560 + h[0], y: 990 + h[1], z: 1.12, r: h[0] * .001 };
  camp(ctx, cam, t, { fireX: 610, fireY: 1180, fireS: 260 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(MAX, { x: 880, y: GY + .21 * 520, s: 520, shadow: false, legs: { L: [1.45, -2.55], R: [1.45, -2.55] }, arms: { L: { ik: [-.45, -.45] }, R: [.4, -.3] }, face: { eyes: 'happy', mouth: 'smile', look: [-.6, 0] },
    prop: (c, k, h) => { if (k === 'L') { const tx = h[0] - .5, ty = h[1] - .12; line(c, h[0], h[1], tx, ty, .016, '#8a5a3a'); rrect(c, tx - .05, ty - .04, .08, .07, .025); fillStroke(c, '#fff8ee', .01); } } }));
  const ks = 620, ko = { x: 300, y: GY + 20, s: ks }, see = lt > T_CATCH + .3, fire = clamp((lt - T_CATCH) / .6);
  drawStick(ctx, C(KAI, { x: 300, y: GY + 20, s: ks, legs: POSE.idle.legs, arms: { L: see ? [.5, -.3] : [2.4 + Math.sin(t * 9) * .3, .4], R: { ik: loc(ko, 500, 985), bend: -1 } },
    face: see ? { eyes: 'wide', mouth: 'o', look: [.8, .2], browAng: .3 } : { eyes: 'happy', mouth: 'grin' }, prop: kaiProps({ stick: true, fire: fire * .8, t }) }));
  if (!see) jersey(ctx, 300, GY + 20, ks, '7');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const f = scr(cam, 610, 1060); nightGrade(ctx, f[0], f[1], 900, .7);
  phoneUI(ctx, lt);
} });
// 2 — POV: Kai screams and runs; the phone drops
SHOTS.push({ start: T_RUN, end: T_REAL, tr: 'cut', draw(ctx, lt, t) {
  const fall = ease(inv(T_FALL - T_RUN, T_REAL - T_RUN, lt)), h = shake(t, 26, 1.4), cam = { x: 520 + h[0], y: 990 + h[1] + fall * 500, z: 1.12 + fall * .4, r: h[0] * .002 + fall * 1.3 };
  camp(ctx, cam, t, { fireX: 610, fireY: 1180, fireS: 260 });
  applyCam(ctx, cam, 1);
  const kx = lerp(300, 120, ease(clamp(lt / .8))), ks = 620;
  drawStick(ctx, C(KAI, { x: kx, y: GY + 20, s: ks, legs: walkLegs(t, 14, .6), arms: { L: [2.6 + Math.sin(t * 19) * .4, .5], R: [2.2 + Math.sin(t * 17 + 1) * .5, .6] }, face: { eyes: 'wide', mouth: 'scream', browAng: -.35 }, prop: kaiProps({ fire: 1, t }) }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const f = scr(cam, 610, 1060); nightGrade(ctx, f[0], f[1], 900, .7);
  if (fall < .6) phoneUI(ctx, lt + T_RUN);
  ctx.fillStyle = `rgba(0,0,0,${clamp((lt - (T_REAL - T_RUN - .18)) / .18)})`; ctx.fillRect(0, 0, W, H);
} });
// 3 — real view: Jo: "Don't run!" Stop, drop, and roll
SHOTS.push({ start: T_REAL, end: L(1), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1000, 1.0, 3);
  camp(ctx, cam, t, { fireX: 1090, fireY: 1120, fireS: 230 });
  applyCam(ctx, cam, 1);
  const cS = cueIn(0, 'stop', 3.7), cD = cueIn(0, 'drop', 4.09), cR = cueIn(0, 'roll', 4.57), ks = 560;
  const fireK = 1 - clamp((t - cR - .1) / .8);
  if (t < cD) {
    const panic = t < cS, kx = panic ? 360 + Math.sin(t * 6) * 50 : 400;
    drawStick(ctx, C(KAI, { x: kx, y: GY + 20, s: ks, legs: panic ? walkLegs(t, 14, .5) : POSE.idle.legs, arms: panic ? { L: [2.6 + Math.sin(t * 19) * .4, .5], R: [2.2 + Math.sin(t * 17) * .5, .6] } : { L: [.6, -.2], R: [.6, -.2] },
      face: { eyes: 'wide', mouth: panic ? 'scream' : 'o', browAng: .3, look: panic ? [0, 0] : [.8, 0] }, prop: kaiProps({ fire: 1, t }) }));
  } else {
    const d = ease(clamp((t - cD) / .35)), roll = t > cR ? t - cR : 0, cx = 400 + Math.sin(roll * 4.2) * 120 * Math.min(1, roll * 2), bodyY = GY - .12 * ks;
    const fx = lerp(400, cx + .47 * ks, d), fyy = lerp(GY + 20, bodyY, d);
    ctx.save(); if (roll > 0) { const ph = Math.cos(roll * 9); ctx.translate(0, bodyY); ctx.scale(1, Math.sign(ph) * Math.max(.25, Math.abs(ph))); ctx.translate(0, -bodyY); }
    drawStick(ctx, C(KAI, { x: fx, y: fyy, s: ks, shadow: false, lean: -Math.PI / 2 * d, legs: { L: [.1, 0], R: [-.1, 0] }, arms: { L: [2.9, 0], R: [2.9, 0] }, face: { eyes: roll > 1 ? 'squint' : 'wide', mouth: 'flat' }, prop: kaiProps({ fire: fireK, t }) }));
    ctx.restore();
    if (fireK < 1) smoke(ctx, cx + 120, bodyY - 60, t, 1 - fireK);
  }
  const js = 640, pointing = t < cR + .3;
  drawStick(ctx, C(JO, { x: 820, y: GY + 20, s: js, legs: POSE.idle.legs, arms: { L: pointing ? { ik: [-.5, -.58] } : [.4, -.3], R: pointing ? [.9, -2.2] : [2.4 + Math.sin(t * 8) * .2, .4] },
    face: { eyes: 'normal', mouth: t < cS + .2 ? 'scream' : Math.sin(t * 12) > 0 && t < LE(0) ? 'o' : 'smile', browAng: -.3, look: [-.9, .2] } }));
  if (t < cD) jersey(ctx, 820, GY + 20, js, '10');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const f = scr(cam, 1090, 1000); nightGrade(ctx, f[0], f[1], 1000, .7);
  const dr = clamp(pop(t, cueIn(0, 'dont', 2.99) - .15)) * (1 - clamp((t - cS) / .25));
  if (dr > 0) { ctx.save(); ctx.globalAlpha = dr; ctx.translate(560, 420); ctx.rotate(-.05); ctx.scale(.6 + .4 * dr, .6 + .4 * dr); rrect(ctx, -330, -90, 660, 180, 50); fillStroke(ctx, '#ffd23a', 9); path(ctx, [[150, 80], [250, 190], [60, 85]]); fillStroke(ctx, '#ffd23a', 9); rrect(ctx, 60, 64, 110, 26, 6); ctx.fillStyle = '#ffd23a'; ctx.fill(); text(ctx, "DON'T RUN!", 0, 10, 96, INK); ctx.restore(); }
  [['STOP', '#e8352e', cS, 360], ['DROP', '#ff8a3d', cD, 480], ['ROLL', '#ffd23a', cR, 600]].forEach(([s, col, c0, y]) => { const p = pop(t, c0 - .05); if (p <= 0) return; ctx.save(); ctx.translate(400, y); ctx.scale(p, p); text(ctx, s, 0, 0, 110, col, INK, 16); text(ctx, s, 0, 0, 110, col); ctx.restore(); });
  ctx0 = ctx; if (t > L(0) + .6) TR(t);
} });
// 4a — flames out
SHOTS.push({ start: L(1), end: cueIn(1, 'cool', 7.11) - .1, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1030, 1.15, 2);
  camp(ctx, cam, t, { fireX: 1090, fireY: 1120, fireS: 230 });
  applyCam(ctx, cam, 1);
  const ks = 560, ko = { x: 420, y: GY + .21 * ks, s: ks };
  kaiSit(ctx, 420, ks, { arms: { L: { ik: loc(ko, 560, 1080) }, R: { ik: loc(ko, 600, 1090), bend: -1 } }, face: { eyes: 'squint', mouth: 'flat', look: [.6, .5] }, prop: kaiProps({ burn: 1, t }) });
  smoke(ctx, 600, 1050, t, .7, 3);
  const jo = joKneel(ctx, 760, 620, { face: { eyes: 'normal', mouth: 'smile', look: [-.7, .4], browAng: .15 } }); armOver(ctx, jo, -1, 490, 1060, 1, 1.4);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const f = scr(cam, 1090, 1000); nightGrade(ctx, f[0], f[1], 1000, .7);
  const p = pop(t, cueIn(1, 'out', 6.25) - .1); if (p > 0) { label(ctx, 'flames out', 540, 470, 60, '#3fb35b', clamp(p)); badge(ctx, 760, 440, 34 * clamp(p), 'check'); }
  ctx0 = ctx; TR(t);
} });
// 4b — cool running water for 20 minutes (campsite tap)
SHOTS.push({ start: cueIn(1, 'cool', 7.11) - .1, end: L(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1000, 1.05, 2);
  camp(ctx, cam, t, {});
  applyCam(ctx, cam, 1);
  rrect(ctx, 680, 520, 44, GY + 20 - 520, 8); fillStroke(ctx, '#8a5a3a', 7); rrect(ctx, 590, 586, 120, 30, 10); fillStroke(ctx, '#b8bfcc', 6); rrect(ctx, 590, 586, 30, 56, 8); fillStroke(ctx, '#b8bfcc', 6); circle(ctx, 660, 572, 20); fillStroke(ctx, '#e8352e', 6);
  ellipse(ctx, 650, GY + 30, 160, 34); ctx.fillStyle = 'rgba(95,200,255,.4)'; ctx.fill();
  const ks = 640, ko = { x: 360, y: GY + 20, s: ks }, hx = 650, hy = 870;
  drawStick(ctx, C(KAI, { x: 360, y: GY + 20, s: ks, legs: POSE.idle.legs, arms: { L: [.4, -.2], R: { ik: loc(ko, hx, hy), bend: -1 } }, face: { eyes: 'normal', mouth: 'flat', look: [.8, .3], browAng: .15 }, prop: kaiProps({ burn: 1, t }) }));
  jersey(ctx, 360, GY + 20, ks, '7');
  for (let i = 0; i < 3; i++) { line(ctx, 600 + i * 6, 642, 600 + i * 6 + Math.sin(t * 30 + i) * 2, hy - 14, 7, 'rgba(120,210,255,.9)'); line(ctx, 598 + i * 8, hy + 14, 592 + i * 10 + Math.sin(t * 25 + i) * 3, GY + 20, 6, 'rgba(120,210,255,.7)'); }
  for (let i = 0; i < 5; i++) { const k = (t * 3 + i / 5) % 1; circle(ctx, 600 + (i - 2) * 30 * k, hy - 10 - Math.sin(k * Math.PI) * 50, 7); ctx.fillStyle = 'rgba(160,225,255,.9)'; ctx.fill(); }
  drawStick(ctx, C(JO, { x: 900, y: GY + 20, s: 640, legs: POSE.idle.legs, arms: { L: [.4, -.2], R: [.9, -2.2] }, face: { eyes: 'normal', mouth: 'smile', look: [-.8, .2] } }));
  jersey(ctx, 900, GY + 20, 640, '10');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  nightGrade(ctx, 640, 900, 1100, .55);
  label(ctx, 'cool running water', 360, 450, 52, '#2f7fe0', clamp(pop(t, cueIn(1, 'running', 8.32) - .15)));
  const tp = pop(t, cueIn(1, 'twenty', 9.24) - .1); if (tp > 0) { ctx.save(); ctx.translate(840, 470); ctx.scale(tp, tp); circle(ctx, 0, 0, 105); fillStroke(ctx, '#ffffff', 9); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 88, -Math.PI / 2, -Math.PI / 2 + TAU * clamp((t - cueIn(1, 'twenty', 9.24)) / 1.2)); ctx.closePath(); ctx.fillStyle = 'rgba(47,127,224,.25)'; ctx.fill(); text(ctx, '20', 0, -8, 82, '#2f7fe0'); text(ctx, 'MIN', 0, 52, 34, INK); ctx.restore(); }
  ctx0 = ctx; TR(t);
} });
// 5 — no tap? pour cool bottled water
SHOTS.push({ start: L(2), end: L(3), tr: 'whip', draw(ctx, lt, t) {
  pourScene(ctx, lt, t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const p1 = pop(t, cueIn(2, 'tap', 10.9) - .1); if (p1 > 0) { label(ctx, 'no tap?', 330, 430, 58, '#e8352e', clamp(p1)); badge(ctx, 470, 400, 30 * clamp(p1), 'x'); }
  label(ctx, 'cool bottled water', 640, 530, 56, '#2f7fe0', clamp(pop(t, cueIn(2, 'bottled', 12.25) - .15)));
  ctx0 = ctx; TR(t);
} });
// 6 — REAL STAT scoreboard: cooling still helps up to 3 hours later
SHOTS.push({ start: L(3), end: L(4), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { pourScene(c, lt, t); }, 10);
  ctx.fillStyle = 'rgba(10,10,30,.25)'; ctx.fillRect(0, 0, W, H);
  const p = pop(lt, 0, .3), c3 = cueIn(3, 'three', 16.17);
  if (p > 0) { label(ctx, 'REAL STAT', 540, 380, 62, '#ff8a3d', clamp(p));
    ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); rrect(ctx, -400, -210, 800, 420, 40); fillStroke(ctx, '#16141b', 12); rrect(ctx, -370, -180, 740, 360, 26); ctx.lineWidth = 5; ctx.strokeStyle = '#3a3642'; ctx.stroke();
    for (const sx of [-1, 1]) { circle(ctx, sx * 330, -150, 12); ctx.fillStyle = '#ffd23a'; ctx.fill(); }
    const n = t < c3 - .05 ? String(Math.floor((t * 12) % 10)) : '3', lit = t >= c3 - .05;
    ctx.shadowColor = '#ffb21f'; ctx.shadowBlur = lit ? 40 : 10; text(ctx, n, -120, 20, 280, lit ? '#ffb21f' : '#6b5420'); text(ctx, 'HRS', 170, 70, 120, lit ? '#ffb21f' : '#6b5420'); ctx.restore(); }
  label(ctx, 'cooling still helps', 540, 1020, 54, '#2f7fe0', clamp(pop(t, cueIn(3, 'cooling', 14.94) - .1)));
  label(ctx, 'up to 3 hours later', 540, 1110, 54, '#2f7fe0', clamp(pop(t, c3 - .1)));
} });
// 7 — take off anything near the burn, but not if it's stuck
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  const cT = cueIn(4, 'take', 17.91), cS = cueIn(4, 'stuck', 20.11);
  armClose(ctx, t, { watch: clamp((t - cT - .2) / .6) });
  label(ctx, 'watch + rings off', 760, 560, 52, '#7a4bc4', clamp(pop(t, cueIn(4, 'anything', 18.34) - .1)));
  const ps = pop(t, cS - .1); if (ps > 0) { ctx.save(); ctx.globalAlpha = clamp(ps); ctx.setLineDash([18, 14]); circle(ctx, 220, 1080, 150); ctx.lineWidth = 9; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.setLineDash([]); ctx.restore(); label(ctx, 'stuck? leave it', 280, 1250, 54, '#e8352e', clamp(ps)); }
  ctx0 = ctx; TR(t);
} });
// 8 — lay cling film over it. No butter, no cream
SHOTS.push({ start: L(5), end: L(6), tr: 'cut', draw(ctx, lt, t) {
  const cL = cueIn(5, 'lay', 21.46), fk = ease(clamp((t - cL) / .7));
  armClose(ctx, t, { film: fk });
  if (fk < 1 && t > cL - .3) { const rx = 290 + fk * 360, ry = 900 + (1 - fk) * 30; ctx.save(); ctx.translate(rx, ry - 170); rrect(ctx, -40, -110, 80, 220, 30); fillStroke(ctx, '#e9f4ff', 7); ellipse(ctx, 0, -110, 40, 14); fillStroke(ctx, '#c9d8e8', 6); ctx.restore(); }
  label(ctx, "lay it on, don't wrap", 540, 1160, 52, '#16a2a0', clamp(pop(t, cueIn(5, 'film', 22) - .1)));
  for (const [w, x, fn] of [['butter', 320, butter], ['cream', 760, creamTube]]) { const c0 = cueIn(5, w, w === 'butter' ? 23.19 : 23.71), p = pop(t, c0 - .1); if (p <= 0) continue;
    ctx.save(); ctx.translate(x, 520); ctx.scale(p, p); circle(ctx, 0, 0, 120); fillStroke(ctx, '#ffffff', 8); fn(ctx, 0, 0); ctx.restore(); noStamp(ctx, x, 520, 112, clamp(pop(t, c0 + .05))); }
  ctx0 = ctx; TR(t);
} });
// 9a — big burn, or on the face?
SHOTS.push({ start: L(6), end: cueIn(6, 'call', 26.61) - .15, tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 560, y: 1040, z: 1.1, r: 0 }; camp(c, cm, t, { fireX: 300, fireY: 1150, fireS: 260 }); nightGrade(c, 300, 1100, 1000, .7); }, 10);
  const pa = pop(t, cueIn(6, 'big', 24.89) - .1), pb = pop(t, cueIn(6, 'face', 25.8) - .15);
  if (pa > 0) { ctx.save(); ctx.translate(300, 760); ctx.scale(pa, pa); circle(ctx, 0, 0, 180); fillStroke(ctx, '#ffffff', 9); line(ctx, -150, 60, 140, -50, 46, INK); ctx.save(); ctx.rotate(-.36); ctx.beginPath(); ctx.ellipse(0, 0, 120, 44, 0, 0, TAU); ctx.fillStyle = 'rgba(255,85,60,.95)'; ctx.fill(); ctx.restore(); ctx.restore(); label(ctx, 'big burn?', 300, 990, 58, '#ff8a3d', clamp(pa)); }
  if (pb > 0) { ctx.save(); ctx.translate(780, 760); ctx.scale(pb, pb); circle(ctx, 0, 0, 180); fillStroke(ctx, '#ffffff', 9); circle(ctx, 0, 10, 115); fillStroke(ctx, HEAD, 8); for (const sx of [-1, 1]) { circle(ctx, sx * 40, -5, 13); ctx.fillStyle = INK; ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, 40, 34, .2, Math.PI - .2); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.ellipse(55, 45, 30, 20, 0, 0, TAU); ctx.fillStyle = 'rgba(255,85,60,.9)'; ctx.fill(); ctx.restore(); label(ctx, 'on the face?', 780, 990, 58, '#ff8a3d', clamp(pb)); }
  ctx0 = ctx; TR(t);
} });
// 9b — call emergency services and keep cooling
SHOTS.push({ start: cueIn(6, 'call', 26.61) - .15, end: L(7), tr: 'cut', draw(ctx, lt, t) {
  pourScene(ctx, lt, t, { phone: true, talk: true });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'call emergency services', 540, 430, 54, '#ff8a3d', clamp(pop(lt, .1)));
  label(ctx, 'keep cooling', 540, 530, 54, '#2f7fe0', clamp(pop(t, cueIn(6, 'keep', 28.2) - .1)));
  ctx0 = ctx; TR(t);
} });
// 10 — payoff: Kai ok (cling film on), high-fives, tag a teammate
SHOTS.push({ start: L(7), end: window.END, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1000, 1.0 + lt * .02, 2);
  camp(ctx, cam, t, { fireX: 430, fireY: 1100, fireS: 210 });
  applyCam(ctx, cam, 1);
  const ks = 600, hi = clamp(Math.sin(lt * 5) * 2);
  drawStick(ctx, C(KAI, { x: 230, y: GY + 20, s: ks, legs: POSE.idle.legs, arms: { L: [2.2, .9], R: [.3, -.1] }, face: { eyes: 'happy', mouth: 'grin' }, prop: kaiProps({ film: true, burn: .6, t }), bob: -Math.abs(Math.sin(t * 5)) * .015 }));
  jersey(ctx, 230, GY + 20, ks, '7');
  drawStick(ctx, C(JO, { x: 640, y: GY + 20, s: 620, legs: POSE.idle.legs, arms: { L: [.4, -.2], R: [2.6 - hi * .3, .3] }, face: { eyes: 'happy', mouth: 'grin', look: [.4, 0] } }));
  jersey(ctx, 640, GY + 20, 620, '10');
  drawStick(ctx, C(MAX, { x: 900, y: GY + 20, s: 600, legs: POSE.idle.legs, arms: { L: [2.6 - hi * .3, .3], R: [.4, -.2] }, face: { eyes: 'happy', mouth: 'grin', look: [-.4, 0] } }));
  jersey(ctx, 900, GY + 20, 600, '23');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const f = scr(cam, 430, 1000); nightGrade(ctx, f[0], f[1], 1000, .6);
  for (let i = 0; i < 6; i++) { const k = (lt * .5 + i / 6) % 1; star5(ctx, 160 + i * 150, 1250 - k * 900, 18, k * 3, `rgba(255,210,80,${(1 - k) * .9})`); }
  const sp = pop(t, cueIn(7, 'tag', 29.65));
  if (sp > 0) { ctx.save(); ctx.translate(540, 1620); ctx.scale(sp, sp); rrect(ctx, -300, -64, 600, 128, 64); fillStroke(ctx, KIT, 8); text(ctx, '@', -220, 4, 72, '#ffd23a'); text(ctx, 'tag a teammate', 40, 4, 50, '#fff'); ctx.restore(); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: "HIS SLEEVE'S ON FIRE!", l2: 'SHOULD HE RUN?', col: '#e8352e', c2: '#ffd23a' };
