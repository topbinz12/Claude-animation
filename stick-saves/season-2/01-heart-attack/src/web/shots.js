// ---------- S2E1: if your uncle grabs his chest ----------
const SON = { cols: ['#2f7fe0', '#2f7fe0'], hat: 'tuft', hatCol: '#3a2a22', belt: false };
const UNC = { cols: ['#3fa35b', '#3fa35b'], hat: 'bald', hatCol: '#5a3a26', belt: false, stache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const cam0 = (t, a = 3) => { const h = handheld(t, a); return { x: 540 + h[0], y: 960 + h[1], z: 1, r: 0 }; };
const loc = (o, px, py) => { const dx = (px - o.x) / (o.s * (o.flip || 1)), dy = (py - o.y) / o.s, a = o.lean || 0; return [dx * Math.cos(a) + dy * Math.sin(a), -dx * Math.sin(a) + dy * Math.cos(a)]; };
function redVig(ctx, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 900, 380, 540, 960, 1200); g.addColorStop(0, 'rgba(255,0,0,0)'); g.addColorStop(1, `rgba(220,20,30,${.45 * a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function flash(ctx, col, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// shot boundaries (seconds). timing.js (made from the voice) can override them.
const TM = Object.assign({ s2: 1.6, s3: 3.0, s4: 5.0, s5: 8.6, s6: 13.0, s7: 16.5, s8: 19.5, s9: 23.0, s10: 27.0, s11: 30.0, end: 32.6 }, window.TIMING || {});
// word cue: time of the n-th spoken word that matches (falls back to a guide time)
const cue = (word, fb, n = 0) => { if (!window.WORDS) return fb; const m = WORDS.filter(w => w.w.toLowerCase().replace(/[^a-z0-9]/g, '') === word); return m[n] ? m[n].s : fb; };

// ---------- props ----------
const UX = 330, UY = 1190, US = 640; // uncle standing spot in the kitchen
function drawStove(ctx, x, y, t, heat = 1, burgers = 2) {
  // hob sitting on the counter top (y = counter top)
  rrect(ctx, x - 150, y - 26, 300, 30, 8); fillStroke(ctx, '#2b2a33', 6);
  for (const k of [-1, 1]) { ellipse(ctx, x + k * 70, y - 26, 50, 10); fillStroke(ctx, heat > 0 ? '#ff6a3d' : '#55525e', 4); }
  // pan
  const px = x - 70, py = y - 40;
  line(ctx, px + 70, py + 4, px + 190, py - 14, 22); line(ctx, px + 70, py + 4, px + 190, py - 14, 10, '#3d3b46');
  ctx.beginPath(); ctx.moveTo(px - 85, py - 12); ctx.lineTo(px + 85, py - 12); ctx.quadraticCurveTo(px + 80, py + 22, px + 55, py + 22); ctx.lineTo(px - 55, py + 22); ctx.quadraticCurveTo(px - 80, py + 22, px - 85, py - 12); ctx.closePath(); fillStroke(ctx, '#3d3b46', 6);
  for (let i = 0; i < burgers; i++) { ellipse(ctx, px - 38 + i * 76, py - 20, 34, 13); fillStroke(ctx, '#8a4a25', 5); }
  for (let i = 0; i < 3; i++) { const k = (t * .7 + i / 3) % 1; puff(ctx, px - 40 + i * 40 + Math.sin(k * 6 + i) * 12, py - 60 - k * 160, 22 + k * 26, t, '#ffffff', 11 + i, heat * .75 * Math.sin(Math.PI * k)); }
}
function drawSpatula(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 100, s / 100);
  line(ctx, 0, 0, 0, -90, 14); line(ctx, 0, 0, 0, -90, 6, '#c9873f');
  rrect(ctx, -24, -140, 48, 54, 8); fillStroke(ctx, '#b9c3cc', 5); line(ctx, -8, -130, -8, -96, 3); line(ctx, 8, -130, 8, -96, 3);
  ctx.restore();
}
// chest squeeze: a cartoon heart with pressure lines closing in
function squeeze(ctx, x, y, r, t, a = 1) {
  if (a <= 0) return; const p = Math.pow(Math.max(0, Math.sin(t * 7)), 4);
  heart(ctx, x, y, r * (1 - .12 * p), '#ff4d6d', a);
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + .3, r0 = r * (2.1 - .35 * p), r1 = r0 + r * .55; line(ctx, x + Math.cos(an) * r0, y + Math.sin(an) * r0, x + Math.cos(an) * r1, y + Math.sin(an) * r1, r * .16, '#e8352e'); }
  ctx.restore();
}
// fat yellow arrow along a quadratic curve, drawn up to progress p
function flowArrow(ctx, x0, y0, cx, cy, x1, y1, p, a = 1) {
  if (a <= 0 || p <= 0) return;
  const P = k => [(1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * cx + k * k * x1, (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * cy + k * k * y1];
  const pts = []; for (let i = 0; i <= 24; i++) pts.push(P(i / 24 * p));
  ctx.save(); ctx.globalAlpha = a;
  for (const [lw, col] of [[34, INK], [20, '#ffd23a']]) { ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
  const e = P(p), b = P(Math.max(0, p - .06)), an = Math.atan2(e[1] - b[1], e[0] - b[0]);
  path(ctx, [[e[0] + Math.cos(an) * 34, e[1] + Math.sin(an) * 34], [e[0] + Math.cos(an + 2.3) * 32, e[1] + Math.sin(an + 2.3) * 32], [e[0] + Math.cos(an - 2.3) * 32, e[1] + Math.sin(an - 2.3) * 32]]); fillStroke(ctx, '#ffd23a', 6);
  ctx.restore();
}
function breathPuff(ctx, x, y, t, a = 1) { for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i / 2) % 1; puff(ctx, x + k * 70, y - k * 30, 16 + k * 14, t, '#e8f4ff', 21 + i, a * Math.sin(Math.PI * k) * .9); } }
function pill(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#ffffff', r * .12);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip(); ctx.fillStyle = 'rgba(40,50,80,.12)'; ctx.fillRect(r * .2, -r, r, r * 2); ctx.restore();
  line(ctx, -r * .55, 0, r * .55, 0, r * .1, '#b8c0cc'); ctx.restore();
}
// the step tracker across the top (like the F A S T tiles in S1E5)
const STEPS = [['1', 'signs', '#2f7fe0'], ['2', 'call', '#e8352e'], ['3', 'sit', '#2f7fe0'], ['4', 'aspirin', '#2f7fe0']];
function tracker(ctx, active, lt, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const pop = kf(lt, [[0, .6], [.25, 1, backOut]]);
  STEPS.forEach(([n, sub, col], i) => {
    const x = 300 + i * 160, y = 225, on = i === active, done = i < active;
    const s = on ? 62 * pop : 44;
    ctx.save(); ctx.globalAlpha = a * (on || done ? 1 : .55);
    rrect(ctx, x - s, y - s, s * 2, s * 2, s * .3); fillStroke(ctx, on ? col : '#ffffff', 6);
    text(ctx, n, x, y + 4, s * 1.2, on ? '#fff' : INK);
    ctx.restore();
    if (done) badge(ctx, x + 38, y - 38, 20, 'check', a);
    if (on) label(ctx, sub, x, y + s + 30, 30, col, a * clamp(pop));
  });
  ctx.restore();
}
// uncle standing at the stove; hold = 0..1 hand to chest
function uncleStanding(ctx, x, y, s, lt, o = {}) {
  const hold = o.hold || 0;
  const u = C(UNC, { x, y, s, face: o.face || { eyes: 'happy', mouth: 'smile' }, headTilt: o.tilt || 0, lean: o.lean || 0 });
  u.arms = { L: o.armL || [lerp(.3, .55, hold), lerp(-.1, -1.6, hold)], R: hold > 0 ? { ik: [lerp(.33, .02, hold), lerp(-.25, -.53, hold)], bend: -1 } : [.3, -.1] };
  u.legs = o.legs || { L: [.12 + hold * .08, -.05], R: [.12 + hold * .08, -.05] };
  if (o.prop) u.prop = o.prop;
  drawStick(ctx, u);
  return { chest: [x + .02 * s, y - .53 * s], head: [x, y - .765 * s], armL: [x - .3 * s, y - .5 * s] };
}
// uncle sitting on the floor, knees up, back to the cabinets. gy = floor contact
function uncleSitting(ctx, x, gy, s, o = {}) {
  ellipse(ctx, x, gy + .01 * s, .28 * s, .045 * s); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  const u = C(UNC, { x, y: gy + .27 * s, s, shadow: false, face: o.face || { eyes: 'normal', mouth: 'flat', browAng: .25 }, headTilt: o.tilt || 0,
    legs: { L: [2.0, -2.1], R: [2.0, -2.1] }, arms: o.arms || { L: [.5, -.3], R: { ik: [.02, -.53], bend: -1 } } });
  drawStick(ctx, u);
  return Object.assign(u, { chest: [x + .02 * s, gy + .27 * s - .53 * s], head: [x, gy + .27 * s - .765 * s], shoulder: [x + .1 * s, gy + .27 * s - .535 * s] });
}
function sonKneel(ctx, x, gy, s, o = {}) {
  const so = C(SON, Object.assign({ x, y: gy + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] } }, o));
  if (typeof o.armsFn === 'function') so.arms = o.armsFn(so);
  drawStick(ctx, so); return so;
}

// fast soft blur: draw small, scale up (canvas filter blur is very slow in headless Chrome)
const _soft = { a: document.createElement('canvas'), b: document.createElement('canvas') };
function softDraw(ctx, fn, amt = 6, dark = 0, gray = 0) {
  const k = 1 / Math.max(2, amt * 1.4), A = _soft.a, B = _soft.b;
  A.width = Math.round(W * k * 2); A.height = Math.round(H * k * 2); B.width = Math.round(W * k); B.height = Math.round(H * k);
  const a = A.getContext('2d'); a._base = k * 2; a.setTransform(k * 2, 0, 0, k * 2, 0, 0); fn(a);
  const b = B.getContext('2d'); b.imageSmoothingQuality = 'high'; b.filter = 'blur(1.6px)'; b.drawImage(A, 0, 0, B.width, B.height); b.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(B, 0, 0, W, H);
  if (dark > 0) { ctx.fillStyle = `rgba(0,0,0,${dark})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); if (gray > 0) desat(ctx, gray);
}
function desat(ctx, g) { if (g <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = clamp(g); ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

const SHOTS = [];
// 1 — cold open: the door swings open, he walks in whistling with groceries
SHOTS.push({ start: 0, end: TM.s2, tr: 'whip', draw(ctx, lt, t) {
  const cam = cam0(t, 3); cam.z = 1 + lt * .06; cam.y -= lt * 20;
  const open = kf(lt, [[0, 0], [.55, 1, backOut]]);
  const k = ease(inv(.35, 1.6, lt)), s = lerp(500, 760, k), y = lerp(1180, 1250, k);
  const walking = lt > .35;
  const son = C(SON, { x: 540 + Math.sin(lt * 4) * 6, y, s, bob: walking ? -Math.abs(Math.sin(lt * 9)) * .012 : 0,
    legs: walking ? walkLegs(lt) : POSE.idle.legs, arms: { L: [.25, -.35], R: walking ? walkArms(lt).R : [.3, -.1] },
    prop: (c, kk, h) => { if (kk === 'L') drawBag(c, h[0] - .02, h[1] + .2, .22); },
    face: { eyes: 'happy', mouth: 'o', look: [0, 0] }, headTilt: Math.sin(lt * 5) * .06 });
  drawHall(ctx, cam, t, open, { inside: lt < .55 ? c => drawStick(c, son) : null });
  applyCam(ctx, cam, 1);
  if (lt >= .55) drawStick(ctx, son);
  for (let i = 0; i < 4; i++) { const nt = lt - .3 - i * .28; if (nt < 0) continue; drawNote(ctx, 540 + s * .2 + nt * 160 + i * 10, y - s * .72 - nt * 260, 46, clamp(1 - nt / 1.1), Math.sin(nt * 6) * .3); }
} });
// 2 — he stops dead: uncle at the stove drops the spatula and grips his chest
SHOTS.push({ start: TM.s2, end: TM.s3, tr: 'cut', draw(ctx, lt, t) {
  const cam = cam0(t, 2); cam.z = 1 + ease(inv(0, 1.4, lt)) * .1; cam.x += 30;
  drawKitchen(ctx, cam, t, { floor: 900 });
  applyCam(ctx, cam, 1);
  drawStove(ctx, 170, 580, t, 1);
  const hold = ease(inv(.05, .35, lt)), wob = Math.sin(lt * 30) * .02 * hold;
  const sp = lt < .15;
  uncleStanding(ctx, UX + 120, UY - 40, US * .9, lt, { hold, tilt: -.12 * hold + wob, lean: .05 * hold, face: hold > .3 ? { eyes: 'squint', mouth: 'teeth', browAng: .35 } : { eyes: 'happy', mouth: 'smile' },
    prop: sp ? (c, kk, h) => { if (kk === 'L') drawSpatula(c, h[0], h[1], .0016, -.3); } : null });
  if (!sp) { const ft = lt - .15; drawSpatula(ctx, UX - 10 - ft * 90, 860 + 1500 * ft * ft, 70, -.3 - ft * 9); }
  for (let i = 0; i < 3; i++) sweat(ctx, UX + 120 + [-90, 95, 70][i], UY - 40 - US * .9 * .85 + i * 40 + ((lt * 1.2 + i * .3) % 1) * 30, 22, hold);
  const pop = kf(lt, [[.15, 0], [.35, 1, backOut]]);
  drawStick(ctx, C(SON, { x: 990, y: 2230, s: 1500, face: { eyes: 'wide', mouth: 'o', look: [-.9, .1], turn: -.6, browUp: 1 }, arms: POSE.idle.arms, headTilt: -.05 }));
  for (let i = 0; i < 5; i++) { const a = -2.75 + i * .3, r0 = 320, r1 = 320 + 80 * pop; line(ctx, 990 + Math.cos(a) * r0, 1080 + Math.sin(a) * r0, 990 + Math.cos(a) * r1, 1080 + Math.sin(a) * r1, 14 * pop); }
  const hb = Math.max(0, Math.sin(lt * 7)) ** 6; flash(ctx, '#200008', .14 * hb * inv(.4, 1, lt));
} });
// 3/4 — NOOOO (same as S1)
function drawScream(ctx, lt, t, calm = 0, shakeOn = 1, gray = 0) {
  const zk = easeOut(clamp(lt / 1.8));
  const sh = shake(t, 22 * shakeOn * Math.exp(-lt * 1.4) * (lt > .12 ? 1 : 0), 2.2);
  const cam = { x: 540 + sh[0], y: 960 + sh[1], z: 1.05 + zk * .3 + calm * .06, r: Math.sin(lt * 3) * .01 * shakeOn };
  softDraw(ctx, c => drawKitchen(c, cam, t, { floor: 900 }), 6);
  ctx.save();
  applyCam(ctx, cam, 1);
  const drop = easeOut(clamp(lt / .3)), oy = lerp(1400, 1541, drop), HX = 540, HY = oy - .765 * 1100;
  const ba = (1 - calm) * kf(lt, [[.05, 0], [.25, 1, backOut]]);
  if (ba > 0) { ctx.save(); ctx.globalAlpha = .9 * ba; ctx.translate(HX, HY); ctx.rotate(lt * .4); burst(ctx, 0, 0, 560 * (.92 + .06 * Math.sin(lt * 20)), 14, '#ff4a3d', 4, .62); burst(ctx, 0, 0, 360, 12, '#ffd23a', 6, .6); ctx.restore(); }
  if (calm > 0) for (let i = 0; i < 3; i++) { const k = ((lt * .6 + i / 3) % 1); ctx.save(); ctx.globalAlpha = calm * (1 - k) * .6; circle(ctx, HX, HY, 240 + k * 420); ctx.lineWidth = 22; ctx.strokeStyle = '#8fd0ff'; ctx.stroke(); ctx.restore(); }
  const ft = Math.max(0, lt - .04), bagY = 1150 + 900 * ft * ft * 2.2, bagX = 250 - ft * 120;
  if (bagY < 1900) drawBag(ctx, bagX, bagY, 260, -ft * 2.2, ft > .15 ? 0 : 3);
  for (let i = 0; i < 3; i++) { const at = lt - .2; if (at < 0) break; const vx = [-420, -150, 260][i], vy = [-900, -1150, -800][i]; const ax = bagX + 20 + vx * at, ay = 1060 + vy * at + 2600 * at * at; if (ay < 1900) drawApple(ctx, ax, ay, 38, at * 9 + i); }
  const A = (a0, a1) => lerp(a0, a1, calm > 0 ? 1 - calm : drop);
  const arms = { L: [A(.3, 2.6), A(-.1, .25)], R: [A(.3, 2.6), A(-.1, .25)] };
  const face = calm > .4 ? { eyes: 'normal', mouth: 'flat', browAng: .25, look: [0, .1] } : { eyes: 'squint', mouth: 'scream', browAng: -.35 };
  drawStick(ctx, C(SON, { x: HX, y: oy, s: 1100, shadow: false, arms, armLen: 1.05,
    legs: { L: [.9, -1.8], R: [.9, -1.8] }, headTilt: (1 - calm) * (-.12 + Math.sin(lt * 18) * .02), face }));
  ctx.restore(); desat(ctx, gray);
  if (calm === 0 && gray === 0) { const fa = kf(lt, [[.1, 0], [.18, 1], [.5, 0]]); flash(ctx, '#ff2020', .35 * fa); }
}
SHOTS.push({ start: TM.s3, end: TM.s4, tr: 'cut', draw(ctx, lt, t) { drawScream(ctx, lt, t); } });
SHOTS.push({ start: TM.s4, end: TM.s5, tr: 'whip', draw(ctx, lt, t) {
  const kb = cue('but', TM.s4 + 1.28) - TM.s4 - .03;
  const k = ease(inv(kb, kb + .65, lt));
  if (k <= 0) drawScream(ctx, 1.95, TM.s4 - .05, 0, 0, 1); else drawScream(ctx, 1.95 + (lt - kb) * .4, t, k, 0, 1 - k);
  flash(ctx, '#1a3a8a', .3 * (1 - k));
  if (lt < kb) label(ctx, 'pause', 540, 300, 46, '#1d2a4a', clamp(lt * 4) * clamp((kb - lt) * 6));
} });
// 5 — the signs: crushing chest pain, spreading to arm, neck, jaw; sweaty, short of breath
SHOTS.push({ start: TM.s5, end: TM.s6, tr: 'whip', draw(ctx, lt, t) {
  const d = TM.s6 - TM.s5;
  const cam = { x: 470, y: 900, z: 1.32 + lt / d * .1, r: 0 }; const h = handheld(t, 2); cam.x += h[0]; cam.y += h[1];
  drawKitchen(ctx, cam, t, { floor: 900 });
  applyCam(ctx, cam, 1);
  drawStove(ctx, 170, 580, t, .6);
  const ux = UX + 120, uy = UY - 40, us = US * .9;
  const m = uncleStanding(ctx, ux, uy, us, lt, { hold: 1, tilt: -.1 + Math.sin(t * 2) * .02, lean: .05, face: { eyes: 'squint', mouth: 'teeth', browAng: .35 } });
  const c1 = cue('spreading', TM.s5 + 1.6) - TM.s5, c2 = cue('sweaty', TM.s5 + 3.2) - TM.s5;
  squeeze(ctx, m.chest[0] - 30, m.chest[1] - 15, 34, t, kf(lt, [[.05, 0], [.3, 1, backOut]]));
  const ap = k => kf(lt, [[c1 + k * .3, 0], [c1 + k * .3 + .25, 1, backOut]]);
  const pts = [[ux - .14 * us, uy - .47 * us], [ux + .01 * us, uy - .56 * us], [ux + .15 * us, uy - .64 * us]]; // arm, neck, jaw
  pts.forEach((q, k) => { const a = ap(k); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(a); ctx.setLineDash([14, 14]); line(ctx, m.chest[0] - 30, m.chest[1] - 15, q[0], q[1], 8, '#e8352e'); ctx.restore();
    for (let r = 0; r < 2; r++) { const kk = (lt * 1.3 + r / 2) % 1; ctx.save(); ctx.globalAlpha = clamp(a) * (1 - kk); circle(ctx, q[0], q[1], 20 + kk * 45); ctx.lineWidth = 9; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.restore(); }
    circle(ctx, q[0], q[1], 15 * a); fillStroke(ctx, '#ff4d6d', 5); });
  const sw = clamp((lt - c2) * 3);
  for (let i = 0; i < 4; i++) sweat(ctx, ux + [-150, 150, 120, -120][i], uy - us * .9 + i * 30 + ((lt * 1.1 + i * .27) % 1) * 40, 26, sw);
  breathPuff(ctx, ux + 80, uy - .68 * us, t, clamp((lt - c2 - .6) * 3));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, 0, lt);
  label(ctx, 'crushing pain', 540, 420, 46, '#e8352e', kf(lt, [[.1, 0], [.3, 1, backOut]]) * (lt < c1 ? 1 : 0));
  label(ctx, 'arm · neck · jaw', 540, 420, 46, '#e8352e', kf(lt, [[c1, 0], [c1 + .2, 1, backOut]]) * (lt < c2 ? 1 : 0));
  label(ctx, 'sweaty · out of breath', 540, 420, 46, '#e8352e', kf(lt, [[c2, 0], [c2 + .2, 1, backOut]]));
} });
// 6 — call emergency services now, even if he says it's nothing
SHOTS.push({ start: TM.s6, end: TM.s7, tr: 'whip', draw(ctx, lt, t) {
  const cam = cam0(t, 2); cam.z = 1.15; cam.y += 20;
  softDraw(ctx, c => { drawKitchen(c, cam, t, { floor: 900 }); applyCam(c, cam, 1); drawStove(c, 170, 580, t, .4);
    uncleStanding(c, UX + 120, UY - 40, US * .9, lt, { hold: 1, tilt: -.1, face: { eyes: 'squint', mouth: 'teeth', browAng: .35 } }); }, 9, .15);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const rise = easeOut(inv(0, .45, lt));
  const digits = lt > .95 ? '911' : lt > .75 ? '91' : lt > .55 ? '9' : '';
  const press = lt > .95 && lt < 1.1 ? '1' : lt > .75 && lt < .9 ? '1' : lt > .55 && lt < .7 ? '9' : '';
  ctx.save(); ctx.translate(540, lerp(2400, 860, rise)); ctx.rotate(lerp(.25, -.04, rise) + Math.sin(t * 1.3) * .01);
  drawPhone(ctx, 0, 0, 400, { mode: lt > 1.3 ? 'call' : 'dial', digits, press, speaker: 0, t });
  ctx.restore();
  tracker(ctx, 1, lt);
  const ce = cue('even', TM.s6 + 1.9) - TM.s6;
  label(ctx, 'call now', 540, 420, 48, '#e8352e', kf(lt, [[.15, 0], [.35, 1, backOut]]) * (lt < ce ? 1 : 0));
  label(ctx, 'even if he says no', 540, 420, 48, '#e8352e', kf(lt, [[ce, 0], [ce + .2, 1, backOut]]));
} });
// 7 — sit him on the floor, back supported, knees bent
SHOTS.push({ start: TM.s7, end: TM.s8, tr: 'whip', draw(ctx, lt, t) {
  const d = TM.s8 - TM.s7;
  const cam = cam0(t, 2); cam.z = 1.18 + lt / d * .06; cam.x += 10; cam.y += 80;
  drawKitchen(ctx, cam, t, { floor: 900 });
  applyCam(ctx, cam, 1);
  drawStove(ctx, 170, 580, t, 0);
  const sk = ease(inv(.2, 1.3, lt)), ux = 300, s = 600, gy = 1000;
  if (sk < 1) {
    // lowering him down: blend from standing to sitting
    ctx.save(); ctx.globalAlpha = 1 - sk; uncleStanding(ctx, ux + 60, lerp(1120, gy + 60, sk), s * .95, lt, { hold: 1, tilt: -.1, face: { eyes: 'squint', mouth: 'teeth', browAng: .35 } }); ctx.restore();
    ctx.save(); ctx.globalAlpha = sk;
  }
  const u = uncleSitting(ctx, ux, gy, s, { face: { eyes: 'normal', mouth: 'flat', browAng: .25, look: [.6, 0] }, tilt: .05 });
  if (sk < 1) ctx.restore();
  sonKneel(ctx, 590, 1190, 600, { face: { eyes: 'normal', mouth: 'smile', look: [-.8, 0], browAng: .2 }, armsFn: so => ({ L: { ik: loc(so, u.shoulder[0] + 10, u.shoulder[1] + 10), bend: 1 }, R: [.3, -.2] }) });
  // supports: back arrow to the cabinets, bent-knee check
  const sa = kf(lt, [[1.3, 0], [1.5, 1, backOut]]);
  if (sa > 0) { ctx.save(); ctx.globalAlpha = sa; flowArrow(ctx, ux - 260, gy - 300, ux - 220, gy - 380, ux - 120, gy - 400, 1); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, 2, lt);
  label(ctx, 'sit on the floor', 540, 420, 48, '#2f7fe0', kf(lt, [[.15, 0], [.35, 1, backOut]]));
  const ck = kf(lt, [[1.5, 0], [1.7, 1, backOut]]); label(ctx, 'back supported', 540, 1540, 40, '#3fb35b', ck); badge(ctx, 840, 1540, 40 * ck, 'check');
  const ck2 = kf(lt, [[2.1, 0], [2.3, 1, backOut]]); label(ctx, 'knees bent', 540, 1640, 40, '#3fb35b', ck2); badge(ctx, 790, 1640, 40 * ck2, 'check');
} });
// 8 — not allergic? one adult aspirin to chew slowly
SHOTS.push({ start: TM.s8, end: TM.s9, tr: 'whip', draw(ctx, lt, t) {
  const cam = cam0(t, 2); cam.z = 1.25; cam.y += 80;
  softDraw(ctx, c => { drawKitchen(c, cam, t, { floor: 900 }); applyCam(c, cam, 1); uncleSitting(c, 300, 1000, 600); }, 9, .15);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const rise = easeOut(inv(0, .45, lt)), hy = lerp(2300, 930, rise);
  // aspirin pack rises up; one tablet pops out
  ctx.save(); ctx.translate(540, hy + 160); ctx.rotate(-.06 + Math.sin(t * 1.2) * .02);
  rrect(ctx, -230, -150, 460, 300, 30); fillStroke(ctx, '#ffffff', 9);
  ctx.save(); rrect(ctx, -230, -150, 460, 300, 30); ctx.clip(); ctx.fillStyle = '#2f7fe0'; ctx.fillRect(-240, 60, 480, 100); ctx.fillStyle = 'rgba(30,40,80,.08)'; ctx.fillRect(120, -160, 120, 320); ctx.restore();
  rrect(ctx, -230, -150, 460, 300, 30); fillStroke(ctx, null, 9);
  text(ctx, 'aspirin', 0, -60, 86, INK); text(ctx, '300 mg', 0, 108, 60, '#ffffff', INK, 8);
  ctx.restore();
  const pb = kf(lt, [[.35, 0], [.6, 1, backOut]]);
  if (pb > 0) { pill(ctx, 540 + 200 * pb, hy - 60 - 150 * pb, 80, pb * 2 + Math.sin(t * 2) * .15); for (let i = 0; i < 3; i++) sparkle(ctx, 740 + [-120, 110, 90][i], hy - 210 + [-80, -110, 60][i], 26, clamp(Math.sin(lt * 3 + i * 2) * 1.3) * pb); }
  tracker(ctx, 3, lt);
  const cn = cue('not', TM.s8 + .1) - TM.s8, cg = cue('give', TM.s8 + 1.0) - TM.s8, cc = cue('chew', TM.s8 + 2.2) - TM.s8;
  const al = kf(lt, [[cn, 0], [cn + .2, 1, backOut]]); label(ctx, 'not if allergic', 540, 420, 46, '#e8352e', al); badge(ctx, 820, 420, 34 * al, 'x');
  const mg = kf(lt, [[cg + .3, 0], [cg + .5, 1, backOut]]); label(ctx, '1 adult tablet', 540, 1540, 44, '#1d2a4a', mg);
  const ch = kf(lt, [[cc, 0], [cc + .2, 1, backOut]]); label(ctx, 'chew slowly', 540, 1650, 44, '#3fb35b', ch); badge(ctx, 760, 1650, 38 * ch, 'check');
} });
// 9 — stay with him; if he stops breathing, start CPR
SHOTS.push({ start: TM.s9, end: TM.s10, tr: 'cut', draw(ctx, lt, t) {
  const d = TM.s10 - TM.s9;
  const cam = { x: 500, y: 900, z: 1.25 + lt / d * .1, r: 0 }; const h = handheld(t, 2); cam.x += h[0]; cam.y += h[1];
  const siren = ease(inv(d - 1.4, d, lt)) * .6;
  drawKitchen(ctx, cam, t, { floor: 900, siren });
  applyCam(ctx, cam, 1);
  const u = uncleSitting(ctx, 300, 1000, 600, { face: { eyes: 'normal', mouth: 'flat', look: [.7, -.1], browAng: .15 }, arms: { L: [.5, -.3], R: [.9, -.5] } });
  sonKneel(ctx, 640, 1170, 600, { face: { eyes: 'normal', mouth: 'smile', look: [-.8, -.1], browAng: .15 }, armsFn: so => ({ L: { ik: loc(so, 445, 990), bend: 1 }, R: [.3, -.2] }) });
  heart(ctx, 470, 940, 26, '#ff4d6d', clamp(Math.sin(lt * 2.5) * 1.5));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'stay with him', 540, 230, 48, '#3fb35b', kf(lt, [[.05, 0], [.25, 1, backOut]]));
  // inset card: stops breathing? -> CPR
  const ci = cue('stops', TM.s9 + 1.4) - TM.s9 - .3, cc = kf(lt, [[ci, 0], [ci + .3, 1, backOut]]);
  if (cc > 0) {
    ctx.save(); ctx.globalAlpha = clamp(cc); ctx.translate(540, 470); ctx.scale(cc, cc);
    rrect(ctx, -330, -120, 660, 240, 36); fillStroke(ctx, '#ffffff', 8);
    text(ctx, 'stops breathing?', -20, -50, 50, INK);
    label(ctx, 'start CPR', -60, 45, 46, '#e8352e');
    text(ctx, 'see ep 1', 210, 45, 34, '#55607a');
    // tiny hands-on-chest pictogram
    const ph = Math.pow(Math.max(0, Math.sin(t * 1.83 * TAU)), 2);
    ctx.save(); ctx.translate(255, -48); circle(ctx, 0, 0, 44); fillStroke(ctx, '#ffe9ea', 5);
    rrect(ctx, -26, 2 + ph * 6, 52, 14, 7); ctx.fillStyle = INK; ctx.fill(); line(ctx, -14, 4 + ph * 6, -20, -30, 8); line(ctx, 14, 4 + ph * 6, 20, -30, 8); ctx.restore();
    ctx.restore();
  }
} });
// 10 — help is on the way; save this
SHOTS.push({ start: TM.s10, end: TM.s11, tr: 'cut', draw(ctx, lt, t) {
  const d = TM.s11 - TM.s10;
  const cam = { x: 520, y: 900, z: 1.3 - ease(inv(0, d, lt)) * .12, r: 0 }; const h = handheld(t, 2); cam.x += h[0]; cam.y += h[1];
  drawKitchen(ctx, cam, t, { floor: 900, siren: 1 });
  applyCam(ctx, cam, 1);
  uncleSitting(ctx, 300, 1000, 600, { face: { eyes: 'happy', mouth: 'smile' }, tilt: .12, arms: { L: [.5, -.3], R: [.9, -.5] } });
  const so = sonKneel(ctx, 560, 1170, 600, { lean: -.25, face: { eyes: 'happy', mouth: 'smile' }, headTilt: -.15, blush: true, armsFn: so => ({ L: { ik: loc(so, 360, 860), bend: 1 }, R: { ik: loc(so, 430, 980), bend: -1 } }) });
  for (let i = 0; i < 5; i++) { const ht = lt - i * .3; if (ht < 0) continue; heart(ctx, 330 + i * 55 + Math.sin(ht * 3 + i) * 20, 520 - ht * 200, 34, '#ff4d6d', clamp(1.6 - ht)); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'help is on the way', 540, 230, 44, '#3fb35b', kf(lt, [[.05, 0], [.25, 1, backOut]]));
  const cs = cue('save', TM.s10 + .5) - TM.s10, sv = kf(lt, [[cs, 0], [cs + .25, 1, backOut]]);
  label(ctx, 'save this', 480, 360, 50, '#1d2a4a', sv); bookmark(ctx, 760, 360, 110 * sv, 1);
} });
// 11 — end card
SHOTS.push({ start: TM.s11, end: TM.end, tr: 'cut', draw(ctx, lt, t) {
  endCard(ctx);
  const a = k => kf(lt, [[k, 0], [k + .25, 1, backOut]]);
  ctx.save(); ctx.globalAlpha = clamp(a(0)); ctx.translate(540, 520); ctx.scale(a(0), a(0));
  circle(ctx, 0, 0, 120); fillStroke(ctx, '#ffffff', 10);
  rrect(ctx, -26, -78, 52, 156, 8); ctx.fillStyle = '#e8352e'; ctx.fill(); rrect(ctx, -78, -26, 156, 52, 8); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(a(.15)); text(ctx, 'Not medical training.', 540, 760, 64, '#fff', INK, 10); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(a(.35)); text(ctx, 'Take a certified', 540, 880, 56, '#dfe8ff', INK, 8); text(ctx, 'first-aid course.', 540, 950, 56, '#dfe8ff', INK, 8); ctx.restore();
  label(ctx, 'Emergency', 540, 1090, 48, '#ffd23a', clamp(a(.6)), INK);
  ctx.save(); ctx.globalAlpha = clamp(a(.8)); text(ctx, '911 US · 999 UK · 112 EU', 540, 1200, 54, '#fff', INK, 8); ctx.restore();
} });
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: "HE SAYS IT'S HEARTBURN.", l2: 'OR IS IT HIS HEART?', col: '#2a3f8f', c2: '#ffd23a', end: 3.0 };
