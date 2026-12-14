// ---------- S2E6: chemical in the eye (bathroom, countdown hook, Mom shouts "LEO!", myth-buster flip card) ----------
const L = LINE, LE = LINE_END;
const LEO = { cols: ['#ffd23a', '#ff8a3d'], hat: 'tuft', hatCol: '#d9692a', belt: false };
const STEPS = [['1', 'rinse 20+ min', '#2f7fe0'], ['2', 'no rubbing', '#ff5fa8'], ['3', 'call', '#e8352e'], ['4', 'bring bottle', '#ff8a3d']];
const FY = 1000, GY = 1200, SX = 620, SW = 420;
const T_SPRAY = 1.95, T_DOOR = 2.75;
const bath = (ctx, cam, t, o = {}) => drawBathroom(ctx, cam, t, Object.assign({ floor: FY, gy: GY, sinkX: SX, sinkW: SW }, o));
const STOOL = { x: 420, h: 170 };

// Leo on the stool leaning over the basin, head under the tap. returns rig + eye point
function leoRinse(ctx, o = {}) {
  stool(ctx, STOOL.x, GY, 190, STOOL.h);
  const s = 440, x = STOOL.x, y = GY - STOOL.h, lean = .72;
  const k = C(LEO, Object.assign({ x, y, s, lean, shadow: false, headTilt: .55, legs: { L: [.25, -.1], R: [-.05, -.05] }, arms: { L: { ik: [.25, -.42] }, R: { ik: [.32, -.5] } },
    face: { eyes: 'squint', mouth: 'flat', browAng: .3 } }, o));
  drawStick(ctx, k);
  const hx = x + .765 * s * Math.sin(lean), hy = y - .765 * s * Math.cos(lean);
  return { k, hx, hy, eye: [hx + 30, hy + 20] };
}
function mom(ctx, x, s, o = {}) { const m = C(MOM, Object.assign({ x, y: GY + 10, s }, o)); drawStick(ctx, m); return m; }
function waterDrops(ctx, x, y, t, a = 1) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 6; i++) { const k = (t * 1.6 + i / 6) % 1, dx = Math.sin(i * 2.3) * 60 * k; circle(ctx, x + dx, y + k * 140, 9 * (1 - k * .5)); ctx.fillStyle = '#8fd0ff'; ctx.fill(); } ctx.restore(); }
function tear(ctx, x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x + s * .8, y, x, y + s * .6); ctx.quadraticCurveTo(x - s * .8, y, x, y - s); fillStroke(ctx, '#8fd0ff', s * .25); ctx.restore(); }
function bigWord(ctx, str, x, y, size, fill, p) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); text(ctx, str, 0, 0, size, fill, INK, size * .16); text(ctx, str, 0, 0, size, fill, INK, 0); ctx.restore(); }

const SHOTS = [];
// 1 — COUNTDOWN: Leo found the cleaner and is peering into the nozzle. 3... 2... 1...
SHOTS.push({ start: 0, end: T_SPRAY, tr: 'cut', draw(ctx, lt, t) {
  const beat = Math.min(3, Math.floor((lt - .15) / .6) + 1), push = 1.25 + .12 * Math.max(0, beat) + .02 * Math.sin(lt * 12) * (lt > .15 ? 1 : 0);
  const cam = { x: 470, y: 1010, z: push, r: 0 };
  bath(ctx, cam, t, { cup: 1 });
  applyCam(ctx, cam, 1);
  const s = 460, x = 400, y = GY + 40, hx = x, hy = y - .765 * s;
  drawStick(ctx, C(LEO, { x, y, s, shadow: true, legs: POSE.idle.legs, arms: { L: { ik: loc({ x, y, s }, hx + 120, hy + 70) }, R: { ik: loc({ x, y, s }, hx + 150, hy + 40) } },
    face: { eyes: 'wide', mouth: 'o', look: [.9, 0] }, headTilt: .05 }));
  sprayBottle(ctx, hx + 210, hy + 160, 230, .05, '#ffd23a', 'CLEAN', -1);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 3; i++) { const t0 = .15 + i * .6, p = kf(lt, [[t0, 0], [t0 + .12, 1, backOut], [t0 + .5, 1], [t0 + .6, 0]]); if (p <= 0) continue;
    ctx.save(); ctx.translate(540, 360); ctx.scale(p, p); circle(ctx, 0, 0, 150); fillStroke(ctx, ['#2fb3a1', '#ffd23a', '#e8352e'][i], 10); text(ctx, String(3 - i), 0, 10, 190, '#fff', INK, 14); text(ctx, String(3 - i), 0, 10, 190, '#fff'); ctx.restore(); }
  redVig(ctx, .15 + .1 * Math.max(0, beat));
} });
// 2 — psst! the mist hits; eyes squeezed shut, hands up
SHOTS.push({ start: T_SPRAY, end: T_DOOR, tr: 'cut', draw(ctx, lt, t) {
  const sh = shake(t, 14 * Math.exp(-lt * 4), 2), cam = { x: 470 + sh[0], y: 960 + sh[1], z: 1.6, r: 0 };
  bath(ctx, cam, t, { cup: 1 });
  applyCam(ctx, cam, 1);
  const s = 460, x = 400 - easeOut(clamp(lt / .4)) * 50, y = GY + 40, hx = x, hy = y - .765 * s;
  drawStick(ctx, C(LEO, { x, y, s, lean: -.12 * easeOut(clamp(lt / .3)), legs: POSE.idle.legs, arms: { L: { ik: [-.08, -.8] }, R: { ik: [.08, -.8] } }, face: { eyes: 'squint', mouth: 'scream', browAng: .35 }, headTilt: Math.sin(t * 20) * .04 }));
  const fall = clamp(lt / .5); sprayBottle(ctx, 560 + fall * 60, hy + 160 + fall * 600 * fall, 230, fall * 4, '#ffd23a', 'CLEAN', -1);
  for (let i = 0; i < 9; i++) { const R = rng(i + 2), k = clamp(lt / .6); puff(ctx, hx + 60 + R() * 120 * k, hy - 40 + (R() - .5) * 160 * k, 30 + R() * 30, t, '#e9f7ee', i, (1 - k) * .9); }
  tear(ctx, hx - 70, hy + 40 + lt * 60, 18, 1); tear(ctx, hx + 70, hy + 50 + lt * 50, 16, 1);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  flash(ctx, '#ffffff', .6 * (1 - clamp(lt / .2)));
} });
// 3 — the door flies open: Mom. "LEO!!"
SHOTS.push({ start: T_DOOR, end: L(0), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 300, 820, 1.35 + lt * .1, 5);
  const op = easeOut(clamp(lt / .2));
  bath(ctx, cam, t, { cup: 1, doorX: 80, door: op, doorFig: (c, cx, fy) => drawStick(c, C(MOM, { x: cx, y: fy - 10, s: 700, arms: { L: [2.2, .3], R: [2.2, .3] }, face: { eyes: 'wide', mouth: 'scream', browAng: -.3 }, legs: POSE.idle.legs })) });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  shoutBubble(ctx, 720, 420, 220, 'LEO!', clamp(pop(lt, .12)), [520, 620]);
} });
// 4 — "Chemical in the eye? Water. Right now." Mom gets him to the sink, tap on
SHOTS.push({ start: L(0), end: L(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 960, 1.2, 2);
  const cW = cueIn(0, 'water', L(0) + 1.1), w = ease(inv(cW - .2, cW + .2, t));
  const tap = bath(ctx, cam, t, { cup: 1, water: w });
  applyCam(ctx, cam, 1);
  const r = leoRinse(ctx);
  if (w > 0) waterDrops(ctx, r.hx + 40, r.hy + 30, t, w);
  const m = mom(ctx, 230, 700, { face: { eyes: 'normal', mouth: 'flat', browAng: .25, look: [.8, .2] } });
  armOver(ctx, m, 1, r.hx - 30, r.hy - 20, -1, 1.3);
  armOver(ctx, m, -1, SX + 80, tap.tapY - 30, 1, 1.6);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  bigWord(ctx, 'WATER.', 540, 300, 130, '#5fd3ff', pop(t, cW - .05));
  bigWord(ctx, 'NOW.', 540, 450, 130, '#ffffff', pop(t, cueIn(0, 'now', L(0) + 1.8) - .05));
} });
// 5 — close-up: clean water, not hot; hold the eye open; let it run gently
SHOTS.push({ start: L(1), end: L(2), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 600, 800, 2.1, 1.5);
  bath(ctx, cam, t, { cup: 1, water: 1 });
  applyCam(ctx, cam, 1);
  const r = leoRinse(ctx, { face: { eyes: 'squint', eyesR: 'normal', mouth: 'flat', browAng: .25 } });
  waterDrops(ctx, r.hx + 40, r.hy + 30, t, 1);
  const m = C(MOM, { x: 230, y: GY + 10, s: 700 });
  const cH = cueIn(1, 'hold', L(1) + 1.7), hold = ease(inv(cH - .2, cH + .3, t));
  if (hold > 0) { armOver(ctx, m, 1, lerp(r.hx - 40, r.eye[0] - 10, hold), lerp(r.hy - 40, r.eye[1] - 30, hold), -1, 1.3); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 0, t - L(1), 1, 'dots', 225);
  label(ctx, 'clean water', 300, 470, 52, '#2f7fe0', clamp(pop(t, cueIn(1, 'clean', L(1)) - .05)));
  const cN = cueIn(1, 'not', L(1) + .7), pn = pop(t, cN - .05);
  if (pn > 0) { label(ctx, 'not hot', 780, 470, 52, '#e8352e', clamp(pn)); badge(ctx, 930, 420, 34 * clamp(pn), 'x'); }
  label(ctx, 'hold eye open', 300, 1560, 50, '#ff5fa8', clamp(pop(t, cH - .05)));
  label(ctx, 'gentle flow', 780, 1560, 50, '#2fb3a1', clamp(pop(t, cueIn(1, 'gently', L(1) + 3.5) - .05)));
} });
// 6 — MYTH / TRUTH flip card: a quick splash? no: at least 20 minutes
SHOTS.push({ start: L(2), end: L(3), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 560, y: 900, z: 1.5, r: 0 }; bath(c, cm, t, { cup: 1, water: 1 }); applyCam(c, cm, 1); leoRinse(c); }, 9);
  const cT = cueIn(2, 'truth', L(2) + 1.9), fl = clamp((t - cT + .15) / .35), sx = Math.abs(Math.cos(Math.PI * fl)), front = fl < .5, a = pop(lt, 0, .3);
  ctx.save(); ctx.translate(540, 820); ctx.scale(sx * a * .94, a * .94); ctx.rotate(-.02);
  rrect(ctx, -400, -480, 800, 960, 50); fillStroke(ctx, front ? '#e8352e' : '#3fb35b', 10);
  rrect(ctx, -360, -300, 720, 740, 36); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  if (front) {
    text(ctx, 'MYTH', 0, -380, 110, '#fff', INK, 12); text(ctx, 'MYTH', 0, -380, 110, '#fff');
    for (let i = 0; i < 6; i++) { const a2 = -Math.PI + i * Math.PI / 5; ctx.save(); ctx.translate(Math.cos(a2) * 120, -60 + Math.sin(a2) * 90); ctx.rotate(a2 + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, 0, 18, 34, 0, 0, TAU); fillStroke(ctx, '#8fd0ff', 6); ctx.restore(); }
    circle(ctx, 0, 0, 40); fillStroke(ctx, '#8fd0ff', 6);
    text(ctx, 'a quick splash', 0, 200, 64, INK); text(ctx, 'is enough', 0, 280, 64, INK);
  } else {
    text(ctx, 'TRUTH', 0, -380, 110, '#fff', INK, 12); text(ctx, 'TRUTH', 0, -380, 110, '#fff');
    const p = clamp((t - cueIn(2, 'twenty', L(2) + 3.6) + .2) / 1.2); circle(ctx, 0, -40, 190); fillStroke(ctx, '#eef6ff', 10);
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.arc(0, -40, 170, -Math.PI / 2, -Math.PI / 2 + TAU * p); ctx.closePath(); ctx.fillStyle = 'rgba(47,127,224,.45)'; ctx.fill();
    text(ctx, '20', 0, -60, 140, INK); text(ctx, 'minutes +', 0, 50, 44, '#55607a');
    text(ctx, 'keep rinsing', 0, 290, 70, '#2f7fe0', INK, 0);
  }
  ctx.restore();
  if (!front) badge(ctx, 860, 410, 70 * clamp((fl - .5) * 3), 'check');
} });
// 7 — and don't let them rub it
SHOTS.push({ start: L(3), end: L(4), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 880, 1.6, 1.5);
  bath(ctx, cam, t, { cup: 1, water: 1 });
  applyCam(ctx, cam, 1);
  const reach = ease(inv(.1, .6, lt)), stop = ease(inv(.55, .85, lt));
  const r = leoRinse(ctx, { arms: { L: { ik: [lerp(.25, .1, reach * (1 - stop * .5)), lerp(-.42, -.66, reach * (1 - stop * .4))] }, R: { ik: [.32, -.5] } } });
  waterDrops(ctx, r.hx + 40, r.hy + 30, t, 1);
  const m = C(MOM, { x: 230, y: GY + 10, s: 700 }); drawStick(ctx, C(m, { face: { eyes: 'normal', mouth: 'flat', browAng: .2, look: [.8, .3] } }));
  if (stop > 0) armOver(ctx, m, 1, r.hx - 90, r.hy + 120 - 60 * stop, -1, 1.35);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 1, t - L(3), 1, 'dots', 225);
  const cR = cueIn(3, 'rub', L(3) + .8), p = pop(t, cR - .15);
  if (p > 0) { label(ctx, 'no rubbing', 540, 470, 66, '#ff5fa8', clamp(p)); noStamp(ctx, 540, 1580, 100, clamp(p)); ctx.save(); ctx.translate(540, 1580); ctx.scale(p, p); text(ctx, '✋', 0, 8, 90, INK, INK, 0); ctx.restore(); }
} });
// 8 — bleach / oven cleaner: call emergency services, keep rinsing
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 470, 980, 1.15, 2);
  const tap = bath(ctx, cam, t, { cup: 1, water: 1 });
  applyCam(ctx, cam, 1);
  const r = leoRinse(ctx); waterDrops(ctx, r.hx + 40, r.hy + 30, t, 1);
  const cC = cueIn(4, 'call', L(4) + 2.6), ph = ease(inv(cC - .3, cC + .1, t));
  const m = C(MOM, { x: 230, y: GY + 10, s: 700, face: { eyes: 'normal', mouth: ph > 0 && Math.sin(t * 13) > 0 ? 'o' : 'flat', browAng: .2, look: [.6, -.2] },
    arms: { L: ph > 0 ? { ik: [-.13, -.74], bend: 1 } : [.3, -.3], R: [.3, -.3] }, prop: (c, k, h) => { if (k === 'L' && ph > 0) { c.save(); c.translate(h[0], h[1]); c.rotate(.2); rrect(c, -.035, -.07, .07, .13, .015); fillStroke(c, '#23232b', .012); c.restore(); } } });
  drawStick(ctx, m); armOver(ctx, m, 1, r.hx - 30, r.hy - 20, -1, 1.3);
  if (ph > 0) for (let i = 0; i < 3; i++) { const k = (lt * 1.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * ph; ctx.beginPath(); ctx.arc(230 - .13 * 700, GY + 10 - .74 * 700, 40 + k * 80, 2.9, 4.4); ctx.lineWidth = 8; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 2, t - L(4), 1, 'dots', 225);
  const cB = cueIn(4, 'bleach', L(4) + 1), cO = cueIn(4, 'oven', L(4) + 1.5);
  for (const [c0, x0, fn] of [[cB, 330, c => jug(c, 0, 90, 200)], [cO, 750, c => sprayBottle(c, 0, 90, 220, 0, '#7a4bc4', 'OVEN')]]) { const p = pop(t, c0 - .1); if (p <= 0) continue; ctx.save(); ctx.translate(x0, 520); ctx.scale(p, p); circle(ctx, 0, 0, 125); fillStroke(ctx, '#fff3dc', 8); fn(ctx); ctx.restore(); }
  label(ctx, 'strong chemicals', 540, 700, 48, '#7a4bc4', clamp(pop(t, cueIn(4, 'strong', L(4)) - .05)));
  label(ctx, 'call emergency services', 540, 1520, 48, '#e8352e', clamp(pop(t, cC)));
  label(ctx, '+ keep rinsing', 540, 1610, 48, '#2f7fe0', clamp(pop(t, cueIn(4, 'keep', L(4) + 4.3))));
} });
// 9 — take the bottle: the label helps the doctors
SHOTS.push({ start: L(5), end: L(6), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 470, y: 980, z: 1.15, r: 0 }; bath(c, cm, t, { cup: 1, water: 1 }); }, 9);
  const a = pop(lt, 0, .3), sw = Math.sin(lt * 3) * .04;
  ctx.save(); ctx.translate(400, 1250); ctx.rotate(sw); ctx.scale(a, a); sprayBottle(ctx, 0, 0, 760, 0, '#ffd23a'); ctx.restore();
  const cLb = cueIn(5, 'label', L(5) + 1.5), g = clamp((t - cLb + .1) / .3);
  if (g > 0) { ctx.save(); ctx.globalAlpha = g * (.6 + .4 * Math.sin(t * 8)); rrect(ctx, 400 - .2 * 760, 1250 - .52 * 760, .4 * 760, .34 * 760, 24); ctx.lineWidth = 18; ctx.strokeStyle = '#e8352e'; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha = g; line(ctx, 590, 990, 760, 820, 14, INK); path(ctx, [[790, 790], [730, 810], [770, 850]]); fillStroke(ctx, INK, 6); ctx.restore(); }
  const cD = cueIn(5, 'doctors', L(5) + 2.3), pd = pop(t, cD - .2);
  if (pd > 0) { ctx.save(); ctx.translate(840, 700); ctx.scale(pd, pd); rrect(ctx, -120, -150, 240, 300, 26); fillStroke(ctx, '#ffffff', 8); rrect(ctx, -50, -170, 100, 50, 14); fillStroke(ctx, '#9aa3b5', 6);
    ctx.fillStyle = '#e8352e'; ctx.fillRect(-20, -90, 40, 110); ctx.fillRect(-55, -55, 110, 40); for (let i = 0; i < 2; i++) line(ctx, -70, 70 + i * 40, 70, 70 + i * 40, 8, '#9aa3b5'); ctx.restore(); }
  tracker(ctx, STEPS, 3, t - L(5), 1, 'dots', 225);
  label(ctx, 'take the bottle', 540, 440, 58, '#ff8a3d', clamp(pop(t, cueIn(5, 'bottle', L(5) + .3) - .1)));
} });
// 10 — payoff: Leo with a towel, eyes open, smiling; cupboard gets a lock. Follow
SHOTS.push({ start: L(6), end: window.END, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 940, 1.15 - lt * .02, 3);
  bath(ctx, cam, t, { cup: 0, water: 0 });
  applyCam(ctx, cam, 1);
  const lk = pop(lt, .35); if (lk > 0) { ctx.save(); ctx.translate(SX, GY - SW * .5); ctx.scale(lk, lk); rrect(ctx, -34, -10, 68, 56, 10); fillStroke(ctx, '#ffd23a', 6); ctx.beginPath(); ctx.arc(0, -10, 22, Math.PI, 0); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  drawStick(ctx, C(LEO, { x: 420, y: GY + 60, s: 460, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [2.5, .3], R: [.4, -.3] }, bob: -Math.abs(Math.sin(t * 6)) * .02, legs: POSE.idle.legs }));
  for (let i = 0; i < 4; i++) { const a = t * 2 + i * 1.57; star5(ctx, 420 + Math.cos(a) * 130, GY + 60 - .8 * 460 + Math.sin(a) * 50, 16, a, '#ffe14d'); }
  drawStick(ctx, C(MOM, { x: 180, y: GY + 40, s: 700, face: { eyes: 'happy', mouth: 'smile' }, arms: { L: [.4, -.3], R: { ik: [.3, -.55] } }, legs: POSE.idle.legs }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const R = rng(5); for (let i = 0; i < 18; i++) { const x = R() * 1080, y = ((lt * (120 + R() * 140) + R() * 1900) % 1900) - 60; circle(ctx, x, y, 10 + R() * 14); ctx.save(); ctx.globalAlpha = .7; fillStroke(ctx, '#bfe9ff', 4); ctx.restore(); }
  const cf = cueIn(6, 'follow', L(6)), fp = pop(t, cf);
  if (fp > 0) { ctx.save(); ctx.translate(540, 1620); ctx.scale(fp, fp); rrect(ctx, -200, -64, 400, 128, 64); fillStroke(ctx, '#e8352e', 8); text(ctx, '+ follow', 0, 4, 58, '#fff'); ctx.restore(); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: 'SPRAY IN HIS EYE!', l2: 'WHAT FIRST?', col: '#f28c28', c2: '#ffffff' };
