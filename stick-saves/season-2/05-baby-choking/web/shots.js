// ---------- S2E5: baby choking (Mom, living room, silent hook, myth-buster) ----------
// timing comes from the voice: LINE(i) / LINE_END(i) / cueIn(i, word)
const L = LINE, LE = LINE_END;
const FY = 900;                          // living-room floor line at cam z = 1
const STEPS = [['1', 'back blows', '#2f7fe0'], ['2', 'chest pushes', '#d0508f'], ['3', 'call', '#e8352e']];
const T_SCRATCH = 1.15, T_TICK = [1.35, 1.95, 2.55], T_MOM = 2.5;

// ---------- characters ----------
function momSofa(ctx, x, seatY, s, o = {}) {
  const m = C(MOM, Object.assign({ x, y: seatY + .3 * s, s, shadow: false, legs: { L: [1.45, -2.55], R: [1.45, -2.55] } }, o));
  drawStick(ctx, m); return m;
}
function momKneel(ctx, x, gy, s, o = {}) {
  const m = C(MOM, Object.assign({ x, y: gy + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] } }, o));
  ellipse(ctx, x, gy + .005 * s, .3 * s, .04 * s); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  drawStick(ctx, m); return m;
}
function phoneSmall(ctx, x, y, s, rot = 0, glow = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -s * .32, -s * .55, s * .64, s * 1.1, s * .1); fillStroke(ctx, '#23232b', s * .08);
  rrect(ctx, -s * .24, -s * .45, s * .48, s * .88, s * .05); ctx.fillStyle = glow ? '#8fd0ff' : '#3a3a48'; ctx.fill(); ctx.restore();
}
// baby lying across Mom's lap. k = 0 face down (back blows), 1 face up (chest pushes); flip anim through 0.5
const LAP = { x: 500, gy: 1290, s: 1000, bs: 320, rot: Math.PI / 2 + .42 };
function lapScene(ctx, t, o = {}) {
  const { x, gy, s, bs, rot } = LAP;
  const bx = x + 25, by = gy - .29 * s;                   // baby tummy centre
  const head = babyPt(bx, by, rot, 0, -.58 * bs), jaw = babyPt(bx, by, rot, .28 * bs, -.6 * bs);
  const back = babyPt(bx, by, rot, -.34 * bs, -.2 * bs), chest = babyPt(bx, by, rot, -.33 * bs, -.14 * bs);
  const m = C(MOM, { x, y: gy + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, armLen: 1.2,
    face: o.face || { eyes: 'normal', mouth: 'flat', look: [.6, .8], browAng: .22 }, headTilt: .12 });
  m.arms = { L: [.3, -.2], R: { ik: loc(m, jaw[0], jaw[1]), bend: -1 } };
  ellipse(ctx, x, gy, .3 * s, .04 * s); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  drawStick(ctx, m);
  const flipK = o.flip == null ? 1 : Math.cos(Math.PI * clamp(o.flip));      // 1 -> -1
  drawBaby(ctx, bx, by, bs, { rot, flipX: Math.abs(flipK) < .05 ? .05 : flipK, face: flipK > 0 ? 'back' : (o.babyFace || 'o'), t, wiggle: o.wiggle || 0, armA: 1.3 });
  circle(ctx, jaw[0], jaw[1], .034 * s); ctx.fillStyle = INK; ctx.fill();          // hand under the jaw, on top
  if (o.handL) armOver(ctx, m, -1, o.handL[0], o.handL[1], o.bendL || 1, 1.2);
  return { m, head, jaw, back, chest, bx, by };
}
// two-finger hand (pointing along ang), drawn at the fingertip point
function twoFingers(ctx, x, y, s, ang, press = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.translate(-(1 - press) * s * .15, 0);
  for (const dy of [-.1, .1]) { line(ctx, -s * .6, dy * s, -s * .04, dy * s, s * .16); }
  circle(ctx, -s * .7, 0, s * .2); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
}
// icons
function tearIcon(ctx, x, y, r) { ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x + r * .8, y + r * .1, x + r * .55, y + r * .45); ctx.arc(x, y + r * .35, r * .55, .2, Math.PI - .2); ctx.quadraticCurveTo(x - r * .8, y + r * .1, x, y - r); fillStroke(ctx, '#6fc3f5', r * .12); }
function coughIcon(ctx, x, y, r) { for (const [dx, dy, rr] of [[-.35, .1, .45], [.15, -.15, .55], [.5, .25, .4]]) { circle(ctx, x + dx * r, y + dy * r, rr * r); fillStroke(ctx, '#e9eef7', r * .1); } }
function bellIcon(ctx, x, y, r, t, ring = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 22) * .18 * ring);
  ctx.beginPath(); ctx.moveTo(-r * .75, r * .45); ctx.quadraticCurveTo(-r * .7, -r * .7, 0, -r * .75); ctx.quadraticCurveTo(r * .7, -r * .7, r * .75, r * .45); ctx.lineTo(r * .9, r * .6); ctx.lineTo(-r * .9, r * .6); ctx.closePath(); fillStroke(ctx, '#e8352e', r * .1);
  circle(ctx, 0, r * .72, r * .17); fillStroke(ctx, '#ffd23a', r * .08); circle(ctx, 0, -r * .82, r * .1); fillStroke(ctx, '#e8352e', r * .08);
  ctx.restore();
}
function iconPill(ctx, x, y, w, str, p, icon, crossed) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  rrect(ctx, -w / 2, -64, w, 128, 64); fillStroke(ctx, '#ffffff', 7); icon(ctx, -w / 2 + 70, 0, 40);
  text(ctx, str, 34, 4, 46, INK); if (crossed) badge(ctx, -w / 2 + 104, -38, 24, 'x', 1); ctx.restore();
}
function paperPlane(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  path(ctx, [[s, 0], [-s, -s * .55], [-s * .45, 0]]); fillStroke(ctx, '#ffffff', s * .08);
  path(ctx, [[s, 0], [-s * .45, 0], [-s * .7, s * .55]]); fillStroke(ctx, '#dfe8ff', s * .08); ctx.restore();
}
// background: the room, soft and a bit dark, for the lap close-ups
const lapBg = (ctx, t, z = 1.15, dark = .1) => softDraw(ctx, c => drawLivingRoom(c, { x: 560, y: 820, z, r: 0 }, t, { sofaX: 520 }), 8, dark);
const lapCam = (t, z, x = 540, y = 960) => camAt(t, x, y, z, 2);

const SHOTS = [];
// 1 — cold open: baby babbling with blocks on the rug, Mom on the sofa on her phone. Baby pops a little red ball in its mouth
SHOTS.push({ start: 0, end: T_SCRATCH, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, 2); cam.z = 1.05 + lt * .05; cam.y += 40;
  drawLivingRoom(ctx, cam, t, { floor: FY, sofaX: 720 });
  applyCam(ctx, cam, 1);
  momSofa(ctx, 720, 700, 560, { face: { eyes: 'normal', mouth: 'smile', look: [.2, .9] }, headTilt: .12,
    arms: { L: { ik: [-.02, -.42] }, R: { ik: [.03, -.43] } }, prop: (c, k, h) => { if (k === 'R') phoneSmall(c, h[0] - .02, h[1] - .03, .09, .1); } });
  const bx = 360, by = 1270, bs = 250, grab = ease(inv(.35, .75, lt)), toMouth = ease(inv(.7, 1.0, lt));
  toyBlock(ctx, 560, 1395, 120, '#2f7fe0', 'A', -.15); toyBlock(ctx, 620, 1290, 95, '#3fb35b', 'B', .2); toyBlock(ctx, 180, 1420, 100, '#ff8a3d', 'C', .1);
  const ballOn = lt < .45; if (ballOn) toyBall(ctx, 470, 1395, 26);
  drawBaby(ctx, bx, by, bs, { face: lt > .9 ? 'o' : 'happy', t, wiggle: 1 - grab, armL: .9, armR: lerp(-1.1, lerp(-.2, -2.7, toMouth), grab), armsFront: toMouth > .5, shadow: true,
    prop: lt >= .45 && toMouth < .95 ? (c, hx, hy) => toyBall(c, hx, hy + 6, 26) : null });
  for (let i = 0; i < 2; i++) { const nt = lt - i * .35; if (nt < 0 || nt > .6) continue; ctx.save(); ctx.globalAlpha = clamp(1 - nt / .6); text(ctx, i ? 'da!' : 'ba!', bx + 120 + i * 60, by - 260 - nt * 120, 54, '#ffd23a', INK, 8); ctx.restore(); }
} });
// 2 — record scratch. Freeze on the baby: no cry, no cough. Silent count 1, 2
SHOTS.push({ start: T_SCRATCH, end: T_MOM, tr: 'cut', draw(ctx, lt, t) {
  const z = 1.7 + lt * .1, cam = { x: 390, y: 1150, z, r: -.02 };
  softDraw(ctx, c => { drawLivingRoom(c, cam, T_SCRATCH, { floor: FY, sofaX: 720 }); }, 6, .05, .5);
  applyCam(ctx, cam, 1);
  toyBlock(ctx, 560, 1395, 120, '#2f7fe0', 'A', -.15); toyBlock(ctx, 620, 1290, 95, '#3fb35b', 'B', .2);
  const sh = shake(t, 3 * clamp(1 - lt * 3), 3);
  drawBaby(ctx, 360 + sh[0], 1270 + sh[1], 250, { face: 'o', t, armA: 2.55, armsFront: true, shadow: true });
  desat(ctx, .35 + lt * .2);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // the silence: a flat sound line with a mute icon
  const fa = kf(lt, [[0, 0], [.2, 1, backOut]]);
  ctx.save(); ctx.globalAlpha = clamp(fa); rrect(ctx, 220, 1520, 640, 110, 55); fillStroke(ctx, '#ffffff', 7);
  line(ctx, 300, 1575, 700, 1575, 10, '#8a93a6'); bellIcon(ctx, 770, 1572, 34, t, 0); line(ctx, 735, 1540, 805, 1608, 10, '#e8352e'); ctx.restore();
  T_TICK.slice(0, 2).forEach((tk, i) => { const p = kf(t, [[tk, 0], [tk + .2, 1, backOut]]), off = clamp((t - tk - .45) * 4); if (p <= 0 || off >= 1) return;
    ctx.save(); ctx.globalAlpha = 1 - off; circle(ctx, 540, 330, 120 * p); fillStroke(ctx, '#ffffff', 10); text(ctx, String(i + 1), 540, 342, 150 * p, INK); ctx.restore(); });
} });
// 3 — "3": Mom looks up from her phone. Realises
SHOTS.push({ start: T_MOM, end: L(0) + .75, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 700, y: 520, z: 1.75 - ease(inv(0, .3, lt)) * .12, r: 0 }; const h = shake(t, 6 * kf(lt, [[.05, 0], [.12, 1], [.6, 0]]), 3); cam.x += h[0]; cam.y += h[1];
  softDraw(ctx, c => drawLivingRoom(c, cam, t, { floor: FY, sofaX: 720 }), 5, .04);
  applyCam(ctx, cam, 1);
  const up = ease(inv(.08, .22, lt)), drop = lt > .3;
  momSofa(ctx, 720, 700, 560, { face: up > .5 ? { eyes: 'wide', mouth: 'o', look: [-.85, .5], browUp: 1, turn: -.4 } : { eyes: 'normal', mouth: 'smile', look: [.2, .9] }, headTilt: lerp(.12, -.08, up),
    arms: drop ? { L: [.5, -.6], R: [.6, -.5] } : { L: { ik: [-.02, -.42] }, R: { ik: [.03, -.43] } }, prop: !drop ? (c, k, hh) => { if (k === 'R') phoneSmall(c, hh[0] - .02, hh[1] - .03, .09, .1); } : null });
  if (drop) { const ft = lt - .3; phoneSmall(ctx, 770 + ft * 80, 540 + 200 * ft + 1600 * ft * ft, 46, .1 + ft * 6); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const p = kf(t, [[T_TICK[2], 0], [T_TICK[2] + .2, 1, backOut]]), off = clamp((t - T_TICK[2] - .5) * 4);
  if (p > 0 && off < 1) { ctx.save(); ctx.globalAlpha = 1 - off; circle(ctx, 540, 330, 120 * p); fillStroke(ctx, '#ffd23a', 10); text(ctx, '3', 540, 342, 150 * p, INK); ctx.restore(); }
  const ex = kf(lt, [[.15, 0], [.3, 1, backOut]]);
  if (ex > 0) { ctx.save(); ctx.globalAlpha = clamp(ex); ctx.translate(250, 700); ctx.scale(ex, ex); burst(ctx, 0, 0, 120, 11, '#ffd23a', 4, .6); text(ctx, '!', 0, 14, 130, INK); ctx.restore(); }
  redVig(ctx, .7 * up);
} });
// 4 — "can't cry or cough. Silence is the alarm." Mom on her knees with the baby
SHOTS.push({ start: L(0) + .75, end: L(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = lapCam(t, 1.0 + lt * .02, 540, 960);
  lapBg(ctx, t, 1.1, .12);
  applyCam(ctx, cam, 1);
  const { x, gy, s } = LAP;
  const m = C(MOM, { x: x - 20, y: gy + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, face: { eyes: 'wide', mouth: 'flat', look: [.4, .9], browAng: .3 }, headTilt: .1,
    arms: { L: { ik: [-.1, -.36] }, R: { ik: [.25, -.36] } } });
  ellipse(ctx, x - 20, gy, .3 * s, .04 * s); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  drawStick(ctx, m);
  const sh = shake(t, 2, 3);
  drawBaby(ctx, 545 + sh[0], 1010 + sh[1], 300, { face: 'o', t, armA: 2.55, armsFront: true });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const c1 = cueIn(0, 'cry', L(0) + 1.4), c2 = cueIn(0, 'cough', L(0) + 1.8), c3 = cueIn(0, 'silence', L(0) + 2.6);
  const out = clamp((t - c3 + .05) * 5);
  iconPill(ctx, 300, 230, 400, 'cry', pop(t, c1) * (1 - out), tearIcon, true);
  iconPill(ctx, 780, 230, 400, 'cough', pop(t, c2) * (1 - out), coughIcon, true);
  const b = pop(t, c3, .3);
  if (b > 0) { ctx.save(); ctx.translate(540, 250); ctx.scale(b * .85, b * .85);
    for (let i = 0; i < 3; i++) { const k = ((t * 1.4 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - k) * .8; circle(ctx, 0, 0, 110 + k * 160); ctx.lineWidth = 16; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.restore(); }
    circle(ctx, 0, 0, 120); fillStroke(ctx, '#ffffff', 9); bellIcon(ctx, 0, 0, 78, t, 1); ctx.restore(); }
  redVig(ctx, .5 + .3 * Math.sin(t * 6) * out);
} });
// 5 — step 1: face down along the thigh, head low, support the head
SHOTS.push({ start: L(1), end: L(2), tr: 'cut', draw(ctx, lt, t) {
  const cam = lapCam(t, 1.02 + lt * .02);
  lapBg(ctx, t);
  applyCam(ctx, cam, 1);
  const r = lapScene(ctx, t, { handL: [400, 860] });
  ctx.setTransform(1, 0, 0, 1, 0, 0); applyCam(ctx, cam, 1);
  const a1 = pop(t, cueIn(1, 'face', L(1) + .1)), a2 = pop(t, cueIn(1, 'head', L(1) + 1.6)), a3 = pop(t, cueIn(1, 'support', L(1) + 2.4));
  // labels
  label(ctx, 'face down', 215, 880, 50, '#2f7fe0', clamp(a1));
  if (a2 > 0) { const f0 = babyPt(r.bx, r.by, LAP.rot, 0, .55 * LAP.bs), f1 = babyPt(r.bx, r.by, LAP.rot, 0, -1.05 * LAP.bs); ctx.save(); ctx.globalAlpha = clamp(a2); ctx.setLineDash([18, 14]); line(ctx, f0[0], f0[1], lerp(f0[0], f1[0], a2), lerp(f0[1], f1[1], a2), 10, '#ffd23a'); ctx.restore(); label(ctx, 'head low', 880, 880, 50, '#e8352e', clamp(a2)); }
  if (a3 > 0) { for (let i = 0; i < 2; i++) { const k = ((t * 1.2 + i / 2) % 1); ctx.save(); ctx.globalAlpha = clamp(a3) * (1 - k); circle(ctx, r.jaw[0], r.jaw[1], 30 + k * 50); ctx.lineWidth = 9; ctx.strokeStyle = '#3fb35b'; ctx.stroke(); ctx.restore(); } label(ctx, 'support head', 860, 1205, 46, '#3fb35b', clamp(a3)); }
  tracker(ctx, STEPS, 0, t - L(1), 1, 'dots', 180);
} });
// 6 — up to five firm back blows between the shoulder blades
SHOTS.push({ start: L(2), end: L(3), tr: 'whip', draw(ctx, lt, t) {
  const cam = lapCam(t, 1.25, 570, 980);
  lapBg(ctx, t, 1.3);
  applyCam(ctx, cam, 1);
  const b0 = cueIn(2, 'five', L(2) + .5) + .15, gapB = .46;
  const k = (t - b0) / gapB, i = Math.floor(k), f = k - i, on = i >= 0 && i < 5;
  // hand: up high, then a quick firm drop onto the back
  const sc = { x: LAP.x + 25, y: LAP.gy - .29 * LAP.s };
  const back = babyPt(sc.x, sc.y, LAP.rot, -.34 * LAP.bs, -.25 * LAP.bs), hi = [back[0] - 70, back[1] - 190];
  const drop = on ? (f < .25 ? easeIn(f / .25) : 1 - ease(inv(.35, 1, f))) : 0;
  const hand = [lerp(hi[0], back[0], drop), lerp(hi[1], back[1], drop)];
  const hit = on && f < .3;
  const r = lapScene(ctx, t, { handL: hand, wiggle: 0 });
  if (cueIn(2, 'shoulder', 99) - .1 < t) { ctx.save(); ctx.globalAlpha = .9; ctx.setLineDash([10, 10]); circle(ctx, back[0], back[1], 52); ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); ctx.restore(); }
  if (hit) { const q = f / .3; ctx.save(); ctx.globalAlpha = 1 - q; circle(ctx, back[0], back[1], 40 + q * 90); ctx.lineWidth = 14; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore();
    for (let j = 0; j < 5; j++) { const an = -2.2 + j * .45; line(ctx, back[0] + Math.cos(an) * (60 + q * 30), back[1] + Math.sin(an) * (60 + q * 30), back[0] + Math.cos(an) * (95 + q * 40), back[1] + Math.sin(an) * (95 + q * 40), 10 * (1 - q), '#ffd23a'); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 0, t - L(1), 1, 'dots', 180);
  countDots(ctx, 540, 1620, 5, clamp(Math.floor(k + .75), 0, 5), '#2f7fe0', kf(t, [[b0 - .3, 0], [b0, 1]]));
} });
// 7 — still stuck: turn baby over (lap view)...
const T_TWO = () => cueIn(3, 'two', L(3) + 2.2) - .12;
SHOTS.push({ start: L(3), end: T_TWO(), tr: 'cut', draw(ctx, lt, t) {
  const cam = lapCam(t, 1.1 + lt * .03, 560, 960);
  lapBg(ctx, t, 1.2);
  applyCam(ctx, cam, 1);
  const ct = cueIn(3, 'turn', L(3) + 1), flip = ease(inv(ct - .05, ct + .55, t));
  lapScene(ctx, t, { flip, babyFace: 'o', handL: [400, 860] });
  if (flip > 0 && flip < 1) { ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * flip); curvedArrow(ctx, 600, 960, 190, -2.4, -.6, '#d0508f', 1); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 1, t - L(3), 1, 'dots', 180);
} });
// ...then a clean top-down view: two fingers, middle of the chest just below the nipple line, up to five sharp pushes
SHOTS.push({ start: T_TWO(), end: L(4), tr: 'cut', draw(ctx, lt, t) {
  bgSoft(ctx, c => drawLivingRoom(c, { x: 540, y: 1300, z: 1.6, r: 0 }, t, { sofa: false }), 10);
  tint(ctx, '#ffd9ea', .25);
  const cam = camAt(t, 540, 960, 1 + lt * .02, 1.5); applyCam(ctx, cam, 1);
  const cUp = cueIn(3, 'up', L(3) + 4.0) + .15, gapP = .36;
  const k = (t - cUp) / gapP, i = Math.floor(k), f = k - i, on = i >= 0 && i < 5, press = on ? Math.sin(Math.PI * clamp(f / .5)) : 0;
  const bs = 520, bx = 540, by = 1000, rot = 0;
  // baby face up along Mom's thigh, her hand under the head
  line(ctx, bx, 1560, bx, 640, 58);
  circle(ctx, bx + 165, by - .62 * bs, 38); ctx.fillStyle = INK; ctx.fill();
  drawBaby(ctx, bx, by, bs, { rot, face: 'o', armA: 1.75, t });
  // nipple line + target
  const ny = by - .2 * bs, cy = by - .1 * bs;
  ctx.save(); ctx.setLineDash([16, 12]); line(ctx, bx - .26 * bs, ny, bx + .26 * bs, ny, 7, '#d0508f'); ctx.restore();
  for (const sd of [-1, 1]) { circle(ctx, bx + sd * .12 * bs, ny, 10); ctx.fillStyle = '#e88aa8'; ctx.fill(); }
  if (on && f < .5) { ctx.save(); ctx.globalAlpha = 1 - f * 2; circle(ctx, bx, cy, 40 + f * 120); ctx.lineWidth = 12; ctx.strokeStyle = '#d0508f'; ctx.stroke(); ctx.restore(); }
  // Mom's hand from the right: two fingers across the middle of the chest
  const dn = 16 * press, mx = bx + 175 - dn, my = cy + 6;
  ellipse(ctx, bx + 40, cy + 26, 90 - press * 16, 20 - press * 5); ctx.fillStyle = `rgba(40,20,30,${.1 + .14 * press})`; ctx.fill();
  line(ctx, 1200, my - 120, mx + 40, my, 40);
  for (const dy of [-15, 15]) line(ctx, mx, my + dy, bx - 18 - dn * .3, cy + dy * .8, 26);
  circle(ctx, mx + 18, my, 50); ctx.fillStyle = INK; ctx.fill();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 1, t - L(3), 1, 'dots', 180);
  const lb = pop(t, T_TWO() + .15);
  if (lb > 0) label(ctx, 'just below the nipple line', 540, 1500, 46, '#d0508f', clamp(lb));
  countDots(ctx, 540, 1620, 5, clamp(Math.floor(k + .75), 0, 5), '#d0508f', kf(t, [[cUp - .3, 0], [cUp, 1]]));
} });
// 8 — still choking: call emergency services, keep repeating
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 560, y: 900, z: 1.2, r: 0 }; drawLivingRoom(c, cm, t, { sofaX: 520, siren: clamp(lt - 1.5) }); applyCam(c, cm, 1); lapScene(c, t, { flip: 1, handL: [400, 860] }); }, 9);
  phoneUp(ctx, lt, t, 800, { speaker: clamp((lt - 1.4) * 3) });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 2, t - L(4), 1, 'dots', 180);
  const rp = pop(t, cueIn(4, 'repeating', L(4) + 2.6));
  if (rp > 0) { ctx.save(); ctx.translate(540, 1640); ctx.scale(rp, rp); ctx.globalAlpha = clamp(rp);
    rrect(ctx, -500, -90, 1000, 180, 50); fillStroke(ctx, '#ffffff', 7);
    label(ctx, '5 back blows', -215, 0, 40, '#2f7fe0'); label(ctx, '5 chest pushes', 215, 0, 40, '#d0508f');
    const sp = t * 2.2; curvedArrow(ctx, 0, -6, 60, -2.6 + Math.sin(sp) * .1, -.5, '#3fb35b', 1); curvedArrow(ctx, 0, 6, 60, .55, 2.6, '#3fb35b', 1);
    ctx.restore(); }
} });
// 9 — myth-buster: never squeeze the tummy, never hold upside down (and no blind finger sweeps)
function tummyIcon(ctx) { drawBaby(ctx, 0, 30, 120, { face: 'o', armA: 1.2 }); for (const sd of [-1, 1]) { line(ctx, sd * 110, 30, sd * 50, 30, 18); circle(ctx, sd * 45, 30, 16); ctx.fillStyle = INK; ctx.fill(); } }
function upsideIcon(ctx) { drawBaby(ctx, 0, 0, 110, { rot: Math.PI, face: 'o', armA: .4 }); line(ctx, -20, -80, -20, -110, 14); circle(ctx, -20, -112, 16); ctx.fillStyle = INK; ctx.fill(); }
function fingerIcon(ctx) { drawBaby(ctx, -10, 70, 115, { face: 'o' }); line(ctx, 95, -30, 12, -4, 16); circle(ctx, 100, -32, 20); ctx.fillStyle = INK; ctx.fill(); text(ctx, '?', 70, -80, 50, '#e8352e'); }
SHOTS.push({ start: L(5), end: L(6), tr: 'cut', draw(ctx, lt, t) {
  softDraw(ctx, c => drawLivingRoom(c, { x: 540, y: 900, z: 1.1, r: 0 }, t, { sofaX: 520 }), 10, .25);
  tint(ctx, '#ffb0b0', .35);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const h = pop(t, L(5));
  if (h > 0) { ctx.save(); ctx.translate(540, 300); ctx.scale(h, h); rrect(ctx, -230, -80, 460, 160, 40); fillStroke(ctx, '#e8352e', 9); text(ctx, 'NEVER', 0, 6, 96, '#fff'); ctx.restore(); }
  const cs = cueIn(5, 'squeeze', L(5) + .6), cu = cueIn(5, 'upside', L(5) + 2.4), cf = LE(5) - .5;
  mythCard(ctx, 540, 590, 900, 'squeeze the tummy', pop(t, cs - .2), tummyIcon); noStamp(ctx, 220, 590, 105, pop(t, cs + .35, .18));
  mythCard(ctx, 540, 860, 900, 'hold upside down', pop(t, cu - .2), upsideIcon); noStamp(ctx, 220, 860, 105, pop(t, cu + .3, .18));
  mythCard(ctx, 540, 1130, 900, 'blind finger sweeps', pop(t, cf - .2), fingerIcon); noStamp(ctx, 220, 1130, 105, pop(t, cf + .2, .18));
} });
// 10 — payoff: the toy pops out, baby cries. Best sound ever. Send it to a new parent
SHOTS.push({ start: L(6), end: window.END, tr: 'cut', draw(ctx, lt, t) {
  const cam = lapCam(t, 1.05 - lt * .02);
  softDraw(ctx, c => drawLivingRoom(c, { x: 560, y: 820, z: 1.1, r: 0 }, t, { sofaX: 520 }), 6, 0);
  applyCam(ctx, cam, 1);
  const { x, gy, s } = LAP;
  const sway = Math.sin(lt * 3) * .04;
  const m = C(MOM, { x, y: gy + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] }, lean: sway * .5, face: { eyes: 'happy', mouth: 'grin' }, headTilt: .14 + sway,
    arms: { L: { ik: [-.06, -.36] }, R: { ik: [.1, -.3] } } });
  ellipse(ctx, x, gy, .3 * s, .04 * s); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  drawStick(ctx, m);
  drawBaby(ctx, x + 75, 1010 + Math.sin(lt * 9) * 6, 300, { face: 'cry', t, wiggle: 1, armA: 2.2, rot: .2 + sway });
  armOver(ctx, m, -1, x + 110, 1100, 1, 1);
  // the little ball flies out
  const bt = lt; if (bt < 1.2) toyBall(ctx, x + 60 - bt * 520, 800 - bt * 900 + 1100 * bt * bt, 26);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  shoutBubble(ctx, 840, 330, 165, 'WAAH!', clamp(pop(t, L(6) + .05)), [700, 560]);
  for (let i = 0; i < 6; i++) { const k = ((lt * .45 + i / 6) % 1); heart(ctx, 160 + i * 150 + Math.sin(k * 8 + i) * 30, 1250 - k * 900, 30 + i % 2 * 12, '#ff4d6d', Math.sin(Math.PI * k) * clamp((lt - .8) * 2)); }
  const cs = cueIn(6, 'send', L(6) + 2), pp = clamp((t - cs) / 1.1);
  if (pp > 0) { const px = lerp(300, 1180, easeIn(pp)), py = lerp(1620, 1100, pp) - Math.sin(Math.PI * pp) * 150; paperPlane(ctx, px, py, 90, -.35); label(ctx, 'new parent? send it', 540, 1640, 40, '#2f7fe0', clamp(pp * 4)); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: 'THE BABY WENT QUIET.', l2: 'IS THAT CHOKING?', col: '#d0508f', c2: '#ffd23a' };
