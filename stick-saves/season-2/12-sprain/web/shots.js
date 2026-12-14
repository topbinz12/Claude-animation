// ---------- S2E12: sprained ankle (floodlit football pitch, Mom hero, split-screen hook, A/B quiz, RICE letter dots) ----------
const L = LINE, LE = LINE_END;
const MILO = { cols: ['#e8352e', '#e8352e'], hat: 'tuft', hatCol: '#3a2a22', belt: false };
const MATES = [{ cols: ['#e8352e', '#e8352e'], hat: 'cap', hatCol: '#ffffff', belt: false }, { cols: ['#e8352e', '#e8352e'], hat: 'pigtails', hatCol: '#6b4430', belt: false }];
const STEPS = [['R', 'rest', '#ff8a3d'], ['I', 'ice', '#2f7fe0'], ['C', 'comfy support', '#7a4bc4'], ['E', 'elevate', '#3fb35b']];
const FY = 1000, GY = 1230, MS = 600;
const T_ROLL = 1.25, T_MERGE = 1.65;
const pitch = (ctx, cam, t, o = {}) => drawPitch(ctx, cam, t, Object.assign({ floor: FY, drizzle: true }, o));
const c_ = (l, w, fb) => cueIn(l, w, fb);
function TR(ctx, t) { const k = t < L(2) ? 0 : t < L(4) ? 1 : t < L(5) ? 2 : 3, t0 = [L(0), L(2), L(4), L(5)][k]; tracker(ctx, STEPS, k, t - t0, 1, 'dots', 230); }
function jersey(ctx, x, y, s, n, lean = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(lean); text(ctx, n, 0, -.42 * s, .13 * s, '#ffffff', INK, .02 * s); text(ctx, n, 0, -.42 * s, .13 * s, '#ffffff'); ctx.restore(); }
function sign(ctx, x, y, w, str, rot = 0, col = '#ffd23a', pole = false) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); if (pole) line(ctx, 0, 0, 0, w * .55, w * .03, '#8a5a3a'); rrect(ctx, -w / 2, -w * .32, w, w * .38, w * .05); fillStroke(ctx, col, w * .025); text(ctx, str, 0, -w * .12, w * .14, INK); ctx.restore(); }
function split(ctx, top, bottom) {   // two panels: draw fns get (ctx, yShift) and are clipped to their half
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, 952); ctx.clip(); top(ctx); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 968, W, H - 968); ctx.clip(); bottom(ctx); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 948, W, 24); ctx.fillStyle = INK; ctx.fillRect(0, 944, W, 5); ctx.fillRect(0, 971, W, 5); ctx.restore();
}
function momCheer(ctx, x, t, o = {}) {
  const jump = o.freeze ? 0 : Math.abs(Math.sin(t * 7)) * 30, mo = { x, y: GY + 20 - jump, s: 640 };
  drawStick(ctx, C(MOM, Object.assign(mo, { legs: POSE.idle.legs, arms: { L: { ik: [-.2, -1.05] }, R: { ik: [.2, -1.05] } }, face: o.freeze ? { eyes: 'wide', mouth: 'o', browAng: .35 } : { eyes: 'happy', mouth: 'grin' } })));
  sign(ctx, x, mo.y - 1.05 * 640 - 20, 380, 'GO MILO!', o.freeze ? .25 : Math.sin(t * 7) * .06);
}
function miloRun(ctx, x, t, o = {}) {
  drawStick(ctx, C(MILO, { x, y: GY + 20, s: MS, legs: walkLegs(t, 13, .5), arms: walkArms ? walkArms(t, 13, .6) : POSE.idle.arms, face: { eyes: 'normal', mouth: 'grin', look: [.8, .2] } }));
  jersey(ctx, x, GY + 20, MS, '9');
  football(ctx, x + 120 + Math.sin(t * 13) * 10, GY + 4 - Math.abs(Math.sin(t * 6.5)) * 14, 26, t * 8);
}
function miloSitHurt(ctx, x, t, o = {}) {   // sitting on the grass clutching the ankle
  const s = MS, y = GY + .21 * s;
  drawStick(ctx, C(MILO, Object.assign({ x, y, s, legs: { L: [1.45, -2.55], R: [.9, -1.3] }, arms: { L: { ik: [.18, -.1] }, R: { ik: [.26, -.12] } }, face: { eyes: 'squint', mouth: 'teeth', browAng: .3 }, headTilt: Math.sin(t * 9) * .04 }, o)));
  jersey(ctx, x, y, s, '9');
}
const SHOTS = [];
// 1 — SPLIT SCREEN: top, Mom on the sideline with her GO MILO! sign; bottom, Milo dribbling at goal
SHOTS.push({ start: 0, end: T_ROLL, tr: 'cut', draw(ctx, lt, t) {
  split(ctx, c => { const z = 1.05, cam = { x: 540, y: 820 + 480 / z, z, r: 0 }; pitch(c, cam, t, { cheer: true }); applyCam(c, cam, 1); momCheer(c, 540, t); },
    c => { const z = 1.0, mx = lerp(80, 560, t / T_ROLL), cam = { x: mx + 120, y: 960 - 480 / z, z, r: 0 }; pitch(c, cam, t, { goalX: 1100 }); applyCam(c, cam, 1); miloRun(c, mx, t); });
  label(ctx, 'MOM', 120, 70, 40, '#d0508f', clamp(pop(t, .1))); label(ctx, 'MILO', 120, 1030, 40, '#e8352e', clamp(pop(t, .15)));
} });
// 2 — the plant foot rolls over (close-up), Mom freezes, the sign tips
SHOTS.push({ start: T_ROLL, end: T_MERGE, tr: 'cut', draw(ctx, lt, t) {
  const k = easeOut(clamp(lt / .2));
  split(ctx, c => { const z = 1.6, cam = { x: 540, y: 600 + 480 / z, z, r: 0 }; pitch(c, cam, t, {}); applyCam(c, cam, 1); momCheer(c, 540, t, { freeze: true }); },
    c => { const cam = { x: 540, y: 960 - 480, z: 1, r: 0 }; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#3fae4f'; c.fillRect(0, 960, W, 960); c.restore();
      c.setTransform(1, 0, 0, 1, 0, 0); bigLeg(c, 520, 1020, 640, { roll: k, ang: -.08 * k, shorts: '#ffffff' });
      for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = k * (1 - clamp((lt - .25) / .15)); c.beginPath(); c.arc(560, 1640, 190 + i * 40, Math.PI * .1, Math.PI * .6); c.lineWidth = 10; c.strokeStyle = '#ffffff'; c.stroke(); c.restore(); }
      football(c, 760 + lt * 900, 1720, 60, lt * 10); });
  const p = pop(lt, .08); if (p > 0) { ctx.save(); ctx.translate(800, 1180); ctx.rotate(.1); ctx.scale(p, p); text(ctx, 'TWIST!', 0, 0, 110, '#ffd23a', INK, 16); text(ctx, 'TWIST!', 0, 0, 110, '#ffd23a'); ctx.restore(); }
} });
// 3 — full frame: Milo down on the grass holding his ankle, Mom drops the sign and runs on
SHOTS.push({ start: T_MERGE, end: L(0), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 980, 1.1, 3);
  pitch(ctx, cam, t, {});
  applyCam(ctx, cam, 1);
  sign(ctx, -60, GY + 40, 300, 'GO MILO!', 1.35, '#ffd23a', true);
  football(ctx, 980 + lt * 120, GY + 10, 26, lt * 4);
  miloSitHurt(ctx, 560, t);
  const mk = ease(clamp((lt - .3) / .6)), mx = lerp(-250, 300, mk);
  if (mk < 1) drawStick(ctx, C(MOM, { x: mx, y: GY + 20, s: 640, legs: walkLegs(t, 15, .55), arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'wide', mouth: 'o', browAng: .35, look: [.9, .1] } }));
  else drawStick(ctx, C(MOM, { x: 320, y: GY + .1 * 640, s: 640, legs: { L: [.9, -1.8], R: [.9, -1.8] }, arms: { L: [.4, -.3], R: { ik: loc({ x: 320, y: GY + 64, s: 640 }, 470, GY - 300), bend: 1 } }, face: { eyes: 'normal', mouth: 'flat', browAng: .3, look: [.9, .1] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const pb = pop(lt, .05); if (pb > 0 && lt < 1.1) { ctx.save(); ctx.translate(760, 470); ctx.scale(pb, pb); rrect(ctx, -150, -64, 300, 128, 50); fillStroke(ctx, '#ffffff', 8); path(ctx, [[-50, 60], [-100, 140], [20, 60]]); fillStroke(ctx, '#ffffff', 8); rrect(ctx, -70, 46, 90, 22, 6); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, 'OW OW!', 0, 6, 60, '#e8352e'); ctx.restore(); }
} });
// 4 — rolled ankle: stop playing, rest it (hobble to the bench)
SHOTS.push({ start: L(0), end: L(1), tr: 'whip', draw(ctx, lt, t) {
  const cR = c_(0, 'rest', 4.8), k = ease(clamp(lt / (cR - L(0)))), cam = camAt(t, lerp(400, 760, k), 960, 1.05, 2);
  pitch(ctx, cam, t, { bench: 1000 });
  applyCam(ctx, cam, 1);
  const mx = lerp(360, 960, k), sat = t > cR;
  if (!sat) { drawStick(ctx, C(MILO, { x: mx, y: GY + 20 - Math.abs(Math.sin(t * 5)) * 16, s: MS, legs: { L: walkLegs(t, 5, .3).L, R: [.6, -1.6] }, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'squint', mouth: 'flat', browAng: .2 } })); jersey(ctx, mx, GY + 20, MS, '9'); }
  else { const so = { x: 1000, y: FY - 120 + .28 * MS, s: MS }; drawStick(ctx, C(MILO, Object.assign(so, { shadow: false, legs: { L: [1.5, -1.6], R: [1.1, -.6] }, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat' } }))); jersey(ctx, 1000, so.y, MS, '9'); }
  const mo = { x: sat ? 770 : mx - 190, y: GY + 20, s: 640 };
  drawStick(ctx, C(MOM, Object.assign(mo, { legs: sat ? POSE.idle.legs : walkLegs(t + .2, 5, .3), arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'smile', look: [.9, 0] } })));
  if (!sat) armOver(ctx, mo, 1, mx - 40, GY + 20 - .58 * MS, 1, 1.45);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'rolled ankle', 300, 400, 54, '#e8352e', clamp(pop(t, c_(0, 'rolled', 3.14) - .1)));
  label(ctx, 'stop playing', 300, 490, 54, '#ff8a3d', clamp(pop(t, c_(0, 'stop', 4.01) - .1)));
  label(ctx, 'rest it', 300, 580, 54, '#ff8a3d', clamp(pop(t, cR - .1)));
  TR(ctx, t);
} });
// 5 — QUICK QUIZ: heat pack or ice pack? (3-2-1, then B)
const C_QUIZ = c_(1, 'quiz', 6.47) - .1, T_REVEAL = L(2) - .12;
SHOTS.push({ start: L(1), end: L(2), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 760, y: 960, z: 1.05, r: 0 }; pitch(c, cm, t, { bench: 1000 }); applyCam(c, cm, 1); const so = { x: 1000, y: FY - 120 + .28 * MS, s: MS }; drawStick(c, C(MILO, Object.assign(so, { shadow: false, legs: { L: [1.5, -1.6], R: [1.1, -.6] }, face: { eyes: 'normal', mouth: 'flat' } }))); }, 10);
  ctx.fillStyle = 'rgba(20,20,50,.3)'; ctx.fillRect(0, 0, W, H);
  const ph = pop(lt, 0); if (ph > 0) { ctx.save(); ctx.translate(540, 420); ctx.rotate(-.04); ctx.scale(ph, ph); rrect(ctx, -300, -70, 600, 140, 70); fillStroke(ctx, '#ffd23a', 8); text(ctx, 'QUICK QUIZ', 0, 6, 76, INK); ctx.restore(); }
  quizCard(ctx, 860, 'heat pack', 'ice pack', 1, t - C_QUIZ, T_REVEAL - C_QUIZ, [c => heatPack(c, 0, 10, 170, -.1, t), c => icePack(c, 0, 0, 200, .08, 0)]);
} });
// 6 — ice, wrapped in a towel, ten minutes max
SHOTS.push({ start: L(2), end: L(3), tr: 'cut', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 760, y: 900, z: 1.3, r: 0 }; pitch(c, cm, t, { bench: 900 }); }, 12);
  ctx.fillStyle = 'rgba(20,20,50,.2)'; ctx.fillRect(0, 0, W, H);
  const cW = c_(2, 'wrapped', 10.5), cT = c_(2, 'ten', 11.61), tw = ease(clamp((t - cW + .1) / .45)), on = ease(clamp((t - cW - .4) / .4));
  bigLeg(ctx, 360, 150, 900, { bare: true, sock: '#e8352e', shorts: '#ffffff' });
  icePack(ctx, lerp(820, 520, on), lerp(1150, 1000, on), 250, lerp(-.2, .1, on), tw);
  label(ctx, 'ice', 790, 440, 64, '#2f7fe0', clamp(pop(t, c_(2, 'ice', 10.18) - .1)));
  label(ctx, 'wrapped in a towel', 740, 540, 52, '#3fb35b', clamp(pop(t, cW - .1)));
  const pr = pop(t, cT - .1); if (pr > 0) { const rr = 120 * pr, pp = clamp((t - cT) / 1.2); circle(ctx, 800, 730, rr); fillStroke(ctx, '#ffffff', 9); ctx.beginPath(); ctx.arc(800, 730, rr * .8, -Math.PI / 2, -Math.PI / 2 + TAU * pp); ctx.lineWidth = rr * .2; ctx.strokeStyle = '#2f7fe0'; ctx.lineCap = 'round'; ctx.stroke(); text(ctx, '10', 800, 712, 64 * pr, INK); text(ctx, 'min', 800, 768, 30 * pr, '#2f7fe0'); label(ctx, '10 min max', 800, 900, 46, '#2f7fe0', clamp(pr)); }
  TR(ctx, t);
} });
// 7 — skip heat for the first couple of days
SHOTS.push({ start: L(3), end: L(4), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 760, y: 900, z: 1.3, r: 0 }; pitch(c, cm, t, { bench: 900 }); }, 12);
  ctx.fillStyle = 'rgba(20,20,50,.3)'; ctx.fillRect(0, 0, W, H);
  const cH = c_(3, 'heat', 13.58), ph = pop(t, cH - .2);
  if (ph > 0) { ctx.save(); ctx.translate(540, 720); ctx.scale(ph, ph); circle(ctx, 0, 0, 220); fillStroke(ctx, '#ffffff', 9); heatPack(ctx, 0, 40, 250, -.1, t); ctx.restore(); noStamp(ctx, 540, 720, 210, clamp(pop(t, cH + .15))); }
  label(ctx, 'skip heat', 540, 430, 64, '#e8352e', clamp(pop(t, c_(3, 'skip', 13.3) - .05)));
  [['DAY 1', c_(3, 'couple', 14.38)], ['DAY 2', c_(3, 'days', 14.71)]].forEach(([s, c0], i) => { const p = pop(t, c0 - .1); if (p <= 0) return; ctx.save(); ctx.translate(380 + i * 320, 1080); ctx.rotate((i ? .06 : -.06)); ctx.scale(p, p); rrect(ctx, -120, -110, 240, 220, 24); fillStroke(ctx, '#ffffff', 8); rrect(ctx, -120, -110, 240, 60, 24); ctx.fillStyle = '#e8352e'; ctx.fill(); rrect(ctx, -120, -110, 240, 220, 24); fillStroke(ctx, null, 8); text(ctx, s, 0, -76, 34, '#fff'); flame(ctx, 0, 70, 55, t, i + 3, 1); ctx.restore(); noStamp(ctx, 380 + i * 320, 1100, 80, clamp(pop(t, c0 + .1))); });
  TR(ctx, t);
} });
// 8 — wrap a bandage round it: snug, not tight
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 760, y: 900, z: 1.3, r: 0 }; pitch(c, cm, t, { bench: 900 }); }, 12);
  ctx.fillStyle = 'rgba(20,20,50,.2)'; ctx.fillRect(0, 0, W, H);
  const cB = c_(4, 'wrap', 16.09), bk = ease(clamp((t - cB) / 1.0));
  bigLeg(ctx, 360, 150, 900, { bare: true, sock: '#e8352e', bandage: bk, shorts: '#ffffff' });
  if (bk > 0 && bk < 1) { const yy = 150 + 900 * (.55 + .45 * bk); ctx.save(); ctx.globalAlpha = .9; rrect(ctx, 510, yy - 30, 120, 60, 30); fillStroke(ctx, '#f3e6cf', 6); ctx.restore(); }
  label(ctx, 'bandage', 790, 560, 58, '#7a4bc4', clamp(pop(t, c_(4, 'bandage', 16.36) - .1)));
  const ps = pop(t, c_(4, 'snug', 17.48) - .1); if (ps > 0) { label(ctx, 'snug', 790, 700, 58, '#3fb35b', clamp(ps)); badge(ctx, 920, 670, 30, 'check', clamp(ps)); }
  const pt = pop(t, c_(4, 'tight', 18.14) - .2); if (pt > 0) { label(ctx, 'not tight', 790, 830, 58, '#e8352e', clamp(pt)); badge(ctx, 960, 800, 30, 'x', clamp(pt)); }
  TR(ctx, t);
} });
// 9 — home: raise it up on a pillow
SHOTS.push({ start: L(5), end: L(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 490, 820, 1.1, 1), cR = c_(5, 'raise', 19.5), up = ease(clamp((t - cR) / .5));
  drawLivingRoom(ctx, cam, t, { sofaX: 380 });
  applyCam(ctx, cam, 1);
  const by = 940; rrect(ctx, 600, by - 330, 200, 80, 36); fillStroke(ctx, '#ffffff', 6); rrect(ctx, 610, by - 380 * up - 250 * (1 - up), 180, 70, 32); ctx.save(); ctx.globalAlpha = up; fillStroke(ctx, '#ffd23a', 6); ctx.restore();
  drawStick(ctx, C(MILO, { x: 600, y: by - 280 - 60 * up, s: 520, lean: -Math.PI / 2 + .1 + .18 * up, shadow: false, legs: { L: [.05, -.1], R: [.1, -.2] }, arms: { L: [.3, -.1], R: [.6, -.6] }, face: { eyes: 'happy', mouth: 'smile' } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'raise it up', 560, 420, 60, '#3fb35b', clamp(pop(t, cR - .1)));
  label(ctx, 'on a pillow', 560, 510, 56, '#3fb35b', clamp(pop(t, c_(5, 'pillow', 20.16) - .15)));
  TR(ctx, t);
} });
// 10 — heard a crack, or it looks bent? call emergency services
SHOTS.push({ start: L(6), end: L(7), tr: 'whip', draw(ctx, lt, t) {
  const cC = c_(6, 'call', 23.31);
  bgSoft(ctx, c => { const cm = { x: 560, y: 820, z: 1.1, r: 0 }; drawLivingRoom(c, cm, t, { sofaX: 380 }); }, 10);
  ctx.fillStyle = 'rgba(20,20,50,.3)'; ctx.fillRect(0, 0, W, H);
  if (t < cC + .2) {
    const p1 = pop(t, c_(6, 'crack', 21.77) - .1); if (p1 > 0) { ctx.save(); ctx.translate(300, 700); ctx.rotate(-.05); ctx.scale(p1, p1); rrect(ctx, -200, -220, 400, 440, 36); fillStroke(ctx, '#ffffff', 9);
      ctx.beginPath(); ctx.arc(-20, -20, 90, Math.PI * .6, Math.PI * 2.25); ctx.quadraticCurveTo(60, 120, -20, 110); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.arc(-20, -20, 40, Math.PI * .9, Math.PI * 2.1); ctx.lineWidth = 9; ctx.stroke();
      burst(ctx, 110, -130, 70, 9, '#ffd23a', 4); text(ctx, 'CRACK!', 0, 160, 54, '#e8352e'); ctx.restore(); }
    const p2 = pop(t, c_(6, 'bent', 22.62) - .1); if (p2 > 0) { ctx.save(); ctx.translate(780, 700); ctx.rotate(.05); ctx.scale(p2, p2); rrect(ctx, -200, -220, 400, 440, 36); fillStroke(ctx, '#ffffff', 9);
      ctx.save(); ctx.setLineDash([16, 12]); line(ctx, -20, -150, -20, 140, 8, '#9aa3ad'); ctx.restore(); line(ctx, -20, -150, -20, 0, 40, INK); line(ctx, -20, 0, 70, 100, 40, INK); line(ctx, -20, -150, -20, 0, 28, '#ffe0b8'); line(ctx, -20, 0, 70, 100, 28, '#ffe0b8'); ctx.save(); ctx.translate(70, 100); ctx.rotate(-.75); path(ctx, [[-22, -10], [22, -12], [70, 6], [70, 22], [-24, 22]]); fillStroke(ctx, '#2a2f3a', 6); ctx.restore(); text(ctx, '?', 110, -80, 90, '#e8352e', INK, 10); text(ctx, '?', 110, -80, 90, '#e8352e'); text(ctx, 'looks bent', 0, 170, 46, '#e8352e'); ctx.restore(); }
  }
  if (t > cC - .3) phoneUp(ctx, t - cC + .3, t, 860, { x: 540, w: 380 });
} });
// 11 — can't put weight on it? get it checked
SHOTS.push({ start: L(7), end: L(8), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 900, 1.1, 2), cG = c_(7, 'get', 26.6), wob = Math.sin(t * 10) * .06;
  drawLivingRoom(ctx, cam, t, { sofaX: 260 });
  applyCam(ctx, cam, 1);
  const mx = 560; drawStick(ctx, C(MILO, { x: mx, y: 1180, s: MS, lean: wob, legs: { L: POSE.idle.legs.L, R: [.5, -1.3] }, arms: { L: [1.6, .3], R: [1.6, -.3] }, face: { eyes: 'squint', mouth: 'teeth', browAng: .3 } })); jersey(ctx, mx, 1180, MS, '9', wob);
  drawStick(ctx, C(MOM, { x: 860, y: 1200, s: 640, legs: POSE.idle.legs, arms: { L: { ik: [-.4, -.5] }, R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat', browAng: .2, look: [-.9, 0] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, "can't put weight on it?", 540, 330, 54, '#e8352e', clamp(pop(t, c_(7, 'weight', 25.88) - .2)));
  const pg = pop(t, cG - .1); if (pg > 0) { ctx.save(); ctx.translate(540, 470); ctx.scale(pg, pg); rrect(ctx, -270, -60, 540, 120, 60); fillStroke(ctx, '#2f7fe0', 8); ctx.save(); ctx.translate(-200, 0); rrect(ctx, -26, -36, 52, 72, 8); fillStroke(ctx, '#ffffff', 5); line(ctx, -10, -36, 10, -36, 10); line(ctx, -14, -10, 14, -10, 5); line(ctx, -14, 6, 14, 6, 5); line(ctx, -14, 22, 6, 22, 5); ctx.restore(); text(ctx, 'get it checked', 40, 4, 50, '#fff'); ctx.restore(); }
} });
// 12 — payoff: next match, Milo cheering from the bench with his foot up; tag your team's ankle-roller
SHOTS.push({ start: L(8), end: window.END, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 960, 1.0, 2);
  pitch(ctx, cam, t, { bench: 330, cheer: true });
  applyCam(ctx, cam, 1);
  const so = { x: 300, y: FY - 120 + .28 * MS, s: MS };
  drawStick(ctx, C(MILO, Object.assign(so, { shadow: false, legs: { L: [1.5, -1.6], R: [1.9, -.2] }, arms: { L: [.9, -2.3], R: [.9 + Math.sin(t * 8) * .2, -2.3] }, face: { eyes: 'happy', mouth: 'grin' } }))); jersey(ctx, 300, so.y, MS, '9');
  
  MATES.forEach((m, i) => { const x = 720 + i * 230, hop = Math.abs(Math.sin(t * 7 + i)) * 24; drawStick(ctx, C(m, { x, y: GY + 20 - hop, s: 560, legs: POSE.idle.legs, arms: { L: [.9, -2.3], R: [.9, -2.3] }, face: { eyes: 'happy', mouth: 'grin' } })); jersey(ctx, x, GY + 20 - hop, 560, i ? '4' : '11'); });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 6; i++) { const k = (lt * .6 + i / 6) % 1; heart(ctx, 160 + i * 150, 1180 - k * 700, 22, ['#e8352e', '#ffd23a', '#2f7fe0'][i % 3], (1 - k) * .9); }
  const sp = pop(t, c_(8, 'tag', 28.18) - .05); if (sp > 0) { ctx.save(); ctx.translate(540, 1620); ctx.scale(sp, sp); rrect(ctx, -380, -64, 760, 128, 64); fillStroke(ctx, '#e8352e', 8); text(ctx, "@ tag your team's ankle-roller", 0, 4, 44, '#fff'); ctx.restore(); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: 'HE ROLLED HIS ANKLE.', l2: 'HEAT OR ICE?', col: '#2a2f3a', c2: '#ffb21a', y: 690, end: 1.6 };
