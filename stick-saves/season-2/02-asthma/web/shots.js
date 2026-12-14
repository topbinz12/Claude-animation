// ---------- S2E2: asthma attack (friend Jay, park, phone-call hook, scream, A/B quiz) ----------
const L = LINE, LE = LINE_END;
const JAY = { cols: ['#ff8a3d', '#ff8a3d'], hat: 'cap', hatCol: '#2f7fe0', belt: false };
const LILY = { cols: ['#2fb3a1', '#2fb3a1'], hat: 'pigtails', hatCol: '#6b4430', bowCol: '#ff5fa8', belt: false };
const STEPS = [['1', 'sit up straight', '#2fb3a1'], ['2', 'reliever: 1 puff / 30-60 s', '#2f7fe0'], ['3', 'call if worse', '#e8352e']];
const T_SLIDE = 1.85, T_SCREAM = 2.9, FY = 1000;
const BENCH = [560, 1330, 520];                       // bench x, ground y, size (seat top = y - .3 s)

// ---------- props ----------
function inhaler(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .22, -s * .9, s * .44, s * .9, s * .12); fillStroke(ctx, '#2f7fe0', s * .06);            // body
  rrect(ctx, -s * .14, -s * 1.12, s * .28, s * .3, s * .06); fillStroke(ctx, '#dfe8ff', s * .05);          // canister
  rrect(ctx, -s * .22, -s * .14, s * .62, s * .3, s * .1); fillStroke(ctx, '#2f7fe0', s * .06);           // mouthpiece
  ctx.save(); rrect(ctx, -s * .22, -s * .9, s * .44, s * .9, s * .12); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-s * .18, -s * .9, s * .1, s); ctx.restore();
  ctx.restore();
}
function wheeze(ctx, x, y, t, a = 1, dir = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 3; i++) { const k = ((t * 1.3 + i / 3) % 1); ctx.save(); ctx.globalAlpha = a * Math.sin(Math.PI * k); ctx.beginPath();
    for (let j = 0; j <= 12; j++) { const px = x + dir * (20 + k * 120 + j * 6), py = y - 10 + i * 18 + Math.sin(j * 1.4 + t * 9) * 7; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.lineWidth = 7; ctx.strokeStyle = '#8fd0ff'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function lilySit(ctx, x, seatY, s, o = {}) {
  const l = C(LILY, Object.assign({ x, y: seatY + .3 * s, s, shadow: false, legs: { L: [.2, .25], R: [.2, .25] } }, o));
  drawStick(ctx, l); return l;
}
function jayKneel(ctx, x, gy, s, o = {}) {
  const j = C(JAY, Object.assign({ x, y: gy + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] } }, o));
  ellipse(ctx, x, gy, .28 * s, .04 * s); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  drawStick(ctx, j); return j;
}
// incoming call screen
function callScreen(ctx, cx, cy, w, t, answered, a = 1) {
  const h = w * 2.05, x = cx - w / 2, y = cy - h / 2;
  ctx.save(); ctx.globalAlpha = a;
  if (!answered) for (let i = 0; i < 3; i++) { const k = ((t * 1.8 + i / 3) % 1); ctx.save(); ctx.globalAlpha = a * (1 - k); rrect(ctx, x - k * 60, y - k * 60, w + k * 120, h + k * 120, w * .14 + k * 40); ctx.lineWidth = 10; ctx.strokeStyle = '#3fb35b'; ctx.stroke(); ctx.restore(); }
  rrect(ctx, x, y, w, h, w * .14); fillStroke(ctx, '#23232b', 8);
  const sx = x + w * .06, sy = y + w * .1, sw = w * .88, sh = h - w * .2;
  rrect(ctx, sx, sy, sw, sh, w * .09); const g = ctx.createLinearGradient(0, sy, 0, sy + sh); g.addColorStop(0, '#2a57c8'); g.addColorStop(1, '#173a8f'); ctx.fillStyle = g; ctx.fill();
  // avatar
  ctx.save(); circle(ctx, cx, sy + sh * .25, w * .22); ctx.fillStyle = '#9ee0c8'; ctx.fill(); ctx.clip();
  drawStick(ctx, C(LILY, { x: cx, y: sy + sh * .25 + .765 * w * .85 + 8, s: w * .85, shadow: false, face: { eyes: 'happy', mouth: 'smile' } })); ctx.restore();
  circle(ctx, cx, sy + sh * .25, w * .22); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke();
  text(ctx, 'Lily', cx, sy + sh * .47, w * .14, '#fff');
  if (!answered) {
    text(ctx, 'calling…', cx, sy + sh * .55, w * .07, '#cfe0ff', null, 0);
    circle(ctx, cx - w * .22, sy + sh * .82, w * .1); fillStroke(ctx, '#e8352e', 5); circle(ctx, cx + w * .22, sy + sh * .82 + Math.sin(t * 20) * 4, w * .1); fillStroke(ctx, '#3fb35b', 5);
  } else {
    const sec = Math.floor(t * 2) % 60; text(ctx, '0:0' + Math.min(9, sec % 10), cx, sy + sh * .55, w * .07, '#cfe0ff', null, 0);
    // wheeze waveform instead of words
    ctx.beginPath(); for (let i = 0; i <= 40; i++) { const px = sx + sw * .1 + i * sw * .02, amp = (Math.sin(i * .6 + t * 14) * .5 + .5) * Math.pow(Math.sin(Math.PI * ((t * 1.3 + i / 40) % 1)), 3) * w * .12; i ? ctx.lineTo(px, sy + sh * .7 - amp) : ctx.moveTo(px, sy + sh * .7); }
    ctx.lineWidth = 8; ctx.strokeStyle = '#8fd0ff'; ctx.lineCap = 'round'; ctx.stroke();
    circle(ctx, cx, sy + sh * .88, w * .1); fillStroke(ctx, '#e8352e', 5);
  }
  ctx.restore();
}
const parkBg = (ctx, t, z = 1.1, x = 540, y = 960, o = {}) => softDraw(ctx, c => drawPark(c, { x, y, z, r: 0 }, t, Object.assign({ floor: FY, bench: BENCH }, o)), 8, .06);

const SHOTS = [];
// 1 — phone rings on the bench: "Lily calling". He answers
SHOTS.push({ start: 0, end: 1.05, tr: 'cut', draw(ctx, lt, t) {
  parkBg(ctx, t, 1.25, 560, 1000);
  const rise = easeOut(clamp(lt / .3)), ans = lt > .7;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, lerp(1300, 900, rise)); ctx.rotate(lerp(.2, -.04, rise) + Math.sin(t * 40) * .02 * (ans ? 0 : 1));
  callScreen(ctx, 0, 0, 440, t, ans);
  for (const sd of [-1, 1]) { line(ctx, sd * 400, 900, sd * 250, 200, 30); circle(ctx, sd * 232, 180, 33); ctx.fillStyle = INK; ctx.fill(); }
  if (lt > .62 && lt < .8) { circle(ctx, 97, 375, 60 * clamp((lt - .62) * 8)); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke(); }
} });
// 2 — phone to his ear: only wheezing on the line. He turns
SHOTS.push({ start: 1.05, end: T_SLIDE, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 560, y: 760, z: 1.9 + lt * .1, r: 0 }; const h = handheld(t, 3); cam.x += h[0]; cam.y += h[1];
  drawPark(ctx, cam, t, { floor: FY, bench: BENCH });
  applyCam(ctx, cam, 1);
  const worry = ease(inv(.25, .55, lt));
  const j = C(JAY, { x: BENCH[0], y: BENCH[1] - .3 * BENCH[2] + .3 * 560, s: 560, shadow: false, legs: { L: [.2, .25], R: [.2, .25] },
    face: worry > .5 ? { eyes: 'wide', mouth: 'flat', look: [-.8, 0], browUp: 1, turn: -.3 } : { eyes: 'happy', mouth: 'smile' }, headTilt: lerp(.08, -.05, worry),
    arms: { L: [.3, -.1], R: { ik: [.2, -.76], bend: -1 } }, prop: (c, k, hh) => { if (k === 'R') { c.save(); c.translate(hh[0], hh[1]); c.rotate(-.3); rrect(c, -.03, -.06, .06, .12, .015); fillStroke(c, '#23232b', .012); c.restore(); } } });
  drawStick(ctx, j);
  // what he hears: a bubble with the wheeze line
  const bp = kf(lt, [[.05, 0], [.25, 1, backOut]]);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (bp > 0) { ctx.save(); ctx.translate(690, 330); ctx.scale(bp, bp); rrect(ctx, -150, -70, 300, 140, 60); fillStroke(ctx, '#ffffff', 7); path(ctx, [[-90, 60], [-150, 120], [-40, 66]]); fillStroke(ctx, '#ffffff', 7); rrect(ctx, -146, -66, 292, 128, 56); ctx.fillStyle = '#fff'; ctx.fill(); wheeze(ctx, -130, 0, t, 1, 1); text(ctx, '…', 100, -12, 60, INK); ctx.restore(); }
} });
// 3 — whip to the slide: Lily, phone in hand, hunched, wheezing, can't talk
SHOTS.push({ start: T_SLIDE, end: T_SCREAM, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 470, y: 860, z: 1.7 + lt * .15, r: .01 }; const h = handheld(t, 3); cam.x += h[0]; cam.y += h[1];
  drawPark(ctx, cam, t, { floor: FY, slideX: 150, swingOn: .3 });
  applyCam(ctx, cam, 1);
  const l = C(LILY, { x: 520, y: FY + 60, s: 420, lean: .18 + Math.sin(t * 6) * .02, headTilt: .15, face: { eyes: 'squint', mouth: 'o', browAng: .35 },
    legs: { L: [.9, -1.8], R: [.9, -1.8] }, arms: { L: { ik: [.0, -.5] }, R: { ik: [.25, -.35] } },
    prop: (c, k, hh) => { if (k === 'R') { c.save(); c.translate(hh[0], hh[1]); rrect(c, -.03, -.06, .06, .12, .015); fillStroke(c, '#23232b', .012); c.restore(); } } });
  l.y = FY + 60 + .1 * 420; drawStick(ctx, l);
  wheeze(ctx, 560, FY + 60 - .68 * 420, t, 1, 1);
  for (let i = 0; i < 2; i++) sweat(ctx, 520 + [-90, 90][i], FY + 60 - .85 * 420 + ((lt * 1.2 + i * .4) % 1) * 30, 18, 1);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const p = pop(lt, .15); label(ctx, "can't talk", 540, 1560, 56, '#e8352e', clamp(p));
  redVig(ctx, .5 + .2 * Math.sin(t * 8));
} });
// 4 — NOOOO (Jay). The phone flies
SHOTS.push({ start: T_SCREAM, end: L(0), tr: 'cut', draw(ctx, lt, t) {
  screamShot(ctx, lt, t, { who: JAY, bg: (c, cam) => drawPark(c, cam, t, { floor: FY, bench: BENCH }), burstA: '#ff4a3d', burstB: '#ffd23a',
    drop: (c, lt) => { const ft = Math.max(0, lt - .04); const px = 760 + ft * 300, py = 1100 - 900 * ft + 2600 * ft * ft; if (py < 2000) { c.save(); c.translate(px, py); c.rotate(ft * 9); rrect(c, -40, -80, 80, 160, 16); fillStroke(c, '#23232b', 8); c.restore(); } } });
} });
// 5 — "Deep breath. Your calm is her calm."
SHOTS.push({ start: L(0), end: L(1), tr: 'whip', draw(ctx, lt, t) {
  const k = ease(inv(.05, .7, lt));
  screamShot(ctx, 1.95 + lt * .4, t, { who: JAY, calm: k, shakeOn: 0, gray: 1 - k, bg: (c, cam) => drawPark(c, cam, t, { floor: FY, bench: BENCH }) });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const c2 = cueIn(0, 'calm', L(0) + 1.1);
  const a = pop(t, c2);
  if (a > 0) { ctx.save(); ctx.translate(540, 200); ctx.scale(a, a); heart(ctx, -60, 0, 44, '#ff8a3d'); text(ctx, '=', 0, 6, 70, '#fff', INK, 10); heart(ctx, 60, 0, 44, '#2fb3a1'); ctx.restore(); }
} });
// 6 — quiz: lie her down, or sit her up?
function lieIcon(ctx) { drawStick(ctx, C(LILY, { x: 10, y: 20, s: 260, lean: -Math.PI / 2, shadow: false, face: { eyes: 'squint', mouth: 'o' } })); line(ctx, -160, 30, 160, 30, 8, '#8a93a6'); }
function sitIcon(ctx) { rrect(ctx, -110, 20, 220, 26, 10); fillStroke(ctx, '#c98a52', 6); drawStick(ctx, C(LILY, { x: 0, y: 20 + .3 * 230, s: 230, shadow: false, legs: { L: [.2, .25], R: [.2, .25] }, face: { eyes: 'normal', mouth: 'flat' } })); }
SHOTS.push({ start: L(1), end: L(2) + 1.0, tr: 'whip', draw(ctx, lt, t) {
  parkBg(ctx, t, 1.15, 540, 900);
  tint(ctx, '#bfe6ff', .25);
  quizCard(ctx, 820, 'lie down', 'sit up', 1, lt, L(2) - L(1) + .05, [lieIcon, sitIcon]);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const h = pop(lt, .05); if (h > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(h, h); rrect(ctx, -260, -70, 520, 140, 40); fillStroke(ctx, '#ffd23a', 8); text(ctx, 'QUICK QUIZ', 0, 6, 64, INK); ctx.restore(); }
} });
// 7 — sit up straight on the bench, Jay calm beside her
function benchScene(ctx, t, o = {}) {
  const [bx, by, bsz] = BENCH;
  drawBench(ctx, bx, by, bsz);
  const seat = by - .3 * bsz, up = o.up == null ? 1 : o.up;
  const l = lilySit(ctx, bx - 40, seat, 470, { lean: lerp(.25, 0, up), headTilt: lerp(.2, 0, up), face: o.lilyFace || { eyes: up > .5 ? 'normal' : 'squint', mouth: 'o', browAng: .25 },
    arms: o.lilyArms || { L: [.4, -.4], R: [.4, -.4] }, prop: o.lilyProp });
  const j = jayKneel(ctx, bx + 330, by + 120, 560, { face: o.jayFace || { eyes: 'normal', mouth: 'smile', look: [-.8, -.2], turn: -.4 }, headTilt: -.06,
    arms: o.jayArms || { L: { ik: loc({ x: bx + 330, y: by + 120 + 56, s: 560 }, bx + 40, seat - .45 * 470) }, R: [.3, -.3] } });
  return { l, j, seat, mouth: [bx - 40 + .02 * 470, seat + .3 * 470 - .68 * 470] };
}
SHOTS.push({ start: L(2) + 1.0, end: L(3), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 600, 1010, 1.25, 2);
  drawPark(ctx, cam, t, { floor: FY, bench: null, swingOn: .2 });
  applyCam(ctx, cam, 1);
  const up = ease(inv(0, .5, lt));
  const r = benchScene(ctx, t, { up });
  wheeze(ctx, r.mouth[0] + 30, r.mouth[1], t, 1 - up * .5, 1);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 0, t - L(2), 1, 'bar', 200);
  const a = pop(lt, .3); if (a > 0) { ctx.save(); ctx.globalAlpha = clamp(a); ctx.setLineDash([14, 12]); applyCam(ctx, cam, 1); line(ctx, BENCH[0] - 200, r.seat + 10, BENCH[0] - 200, r.seat - .95 * 470, 9, '#2fb3a1'); ctx.setLineDash([]); ctx.translate(BENCH[0] - 200, r.seat - .98 * 470); path(ctx, [[0, -30], [-22, 8], [22, 8]]); fillStroke(ctx, '#2fb3a1', 5); ctx.restore(); }
} });
// 8 — blue reliever: one puff every 30-60 s, up to 10
SHOTS.push({ start: L(3), end: L(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 900, 1.6, 1.5);
  drawPark(ctx, cam, t, { floor: FY, bench: null });
  applyCam(ctx, cam, 1);
  const cP = cueIn(3, 'puff', L(3) + 1.6), per = .42;
  const k = (t - cP) / per, n = clamp(Math.floor(k) + 1, 0, 10), f = k - Math.floor(k);
  const toMouth = ease(inv(.1, .5, lt));
  const r = benchScene(ctx, t, { up: 1, lilyArms: { L: [.4, -.4], R: { ik: [lerp(.3, .1, toMouth), lerp(-.3, -.66, toMouth)], bend: -1 } },
    lilyProp: (c, kk, hh) => { if (kk === 'R') inhaler(c, hh[0] + .015, hh[1] + .07, .12, -.25); }, lilyFace: { eyes: 'normal', mouth: 'flat' } });
  if (k >= 0 && n <= 10 && f < .5) { for (let i = 0; i < 2; i++) puff(ctx, r.mouth[0] + 40 + i * 30, r.mouth[1] - f * 60, 26 + f * 40, t, '#e8f4ff', 5 + i, (1 - f * 2) * .9); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 1, t - L(3), 1, 'bar', 200);
  // puff counter: 10 small dots + clock ring
  const ca = kf(t, [[cP - .4, 0], [cP - .1, 1]]);
  if (ca > 0) { ctx.save(); ctx.globalAlpha = ca; rrect(ctx, 110, 1500, 860, 170, 50); fillStroke(ctx, '#ffffff', 7);
    for (let i = 0; i < 10; i++) { const on = i < n; circle(ctx, 200 + i * 62, 1585, on ? 24 : 18); fillStroke(ctx, on ? '#2f7fe0' : '#e3e8f2', 5); }
    text(ctx, `${n}/10`, 870, 1590, 52, INK); ctx.restore();
    const cs = pop(t, cueIn(3, 'every', L(3) + 2) - .05); if (cs > 0) { ctx.save(); ctx.translate(880, 420); ctx.scale(cs, cs); circle(ctx, 0, 0, 105); fillStroke(ctx, '#ffffff', 8);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 80, -Math.PI / 2, -Math.PI / 2 + TAU * ((t * .9) % 1)); ctx.closePath(); ctx.fillStyle = '#bfe0ff'; ctx.fill(); text(ctx, '30-60', 0, -6, 40, INK); text(ctx, 'sec', 0, 38, 30, '#55607a'); ctx.restore(); } }
  const sh = pop(lt, .6); if (sh > 0) label(ctx, 'shake it first', 250, 420, 40, '#2f7fe0', clamp(sh));
} });
// 9 — getting worse / no better after 10 / no inhaler -> call
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 600, y: 1010, z: 1.25, r: 0 }; drawPark(c, cm, t, { floor: FY, bench: null }); applyCam(c, cm, 1); benchScene(c, t, { up: 1 }); }, 9);
  const items = [['getting worse', 'getting'], ['no better after 10', 'no'], ['no inhaler', 'inhaler']];
  items.forEach(([s, w], i) => { const c0 = i === 1 ? cue('no', L(4) + 1.2, 0) : i === 2 ? cue('no', L(4) + 2.4, 1) : cueIn(4, w, L(4)); const a = pop(t, c0); label(ctx, s, 540, 300 + i * 120, 52, '#e8352e', clamp(a)); });
  const cE = cueIn(4, 'call', L(4) + 3.8) - .3;
  if (t > cE) phoneUp(ctx, t - cE, t, 1080, { speaker: clamp((t - cE - 1.4) * 3), w: 360 });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 2, t - L(4), 1, 'bar', 170);
} });
// 10 — help not there in 10 minutes? repeat the puffs
SHOTS.push({ start: L(5), end: L(6), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 600, 1010, 1.2, 1.5);
  drawPark(ctx, cam, t, { floor: FY, bench: null });
  applyCam(ctx, cam, 1);
  benchScene(ctx, t, { up: 1, lilyArms: { L: [.4, -.4], R: { ik: [.1, -.66], bend: -1 } }, lilyProp: (c, kk, hh) => { if (kk === 'R') inhaler(c, hh[0] + .015, hh[1] + .07, .12, -.25); }, lilyFace: { eyes: 'normal', mouth: 'flat' } });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const a = pop(lt, 0);
  if (a > 0) { ctx.save(); ctx.translate(540, 380); ctx.scale(a, a); circle(ctx, 0, 0, 150); fillStroke(ctx, '#ffffff', 9);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 118, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(lt / 1.4)); ctx.closePath(); ctx.fillStyle = '#ffd23a'; ctx.fill();
    text(ctx, '10', 0, -10, 84, INK); text(ctx, 'min', 0, 60, 40, INK); ctx.restore(); }
  const rp = pop(t, cueIn(5, 'repeat', L(5) + 1.8));
  if (rp > 0) { ctx.save(); ctx.translate(540, 1600); ctx.scale(rp, rp); rrect(ctx, -380, -80, 760, 160, 50); fillStroke(ctx, '#ffffff', 7);
    curvedArrow(ctx, -270, 0, 48, -2.8, 1.6 + (t * 4) % 1 * .01, '#2f7fe0', 1); text(ctx, 'repeat: up to 10', 40, 4, 50, INK); ctx.restore(); }
} });
// 11 — payoff: breathing easy. Send it to someone with asthma
SHOTS.push({ start: L(6), end: window.END, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 600, 1000, 1.2 - lt * .03, 2);
  drawPark(ctx, cam, t, { floor: FY, bench: null, swingOn: 1 });
  applyCam(ctx, cam, 1);
  const r = benchScene(ctx, t, { up: 1, lilyFace: { eyes: 'happy', mouth: 'grin' }, lilyArms: { L: [2.4, .3], R: [.4, -.4] }, jayFace: { eyes: 'happy', mouth: 'grin', turn: -.3 }, jayArms: { L: [2.5, .4], R: [.3, -.3] } });
  for (let i = 0; i < 3; i++) { const k = ((lt * .7 + i / 3) % 1); ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * k) * .8; circle(ctx, r.mouth[0] + 60 + k * 120, r.mouth[1] - 10 - k * 30, 10 + k * 18); ctx.lineWidth = 6; ctx.strokeStyle = '#8fd0ff'; ctx.stroke(); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 5; i++) { const k = ((lt * .4 + i / 5) % 1); heart(ctx, 160 + i * 190, 1200 - k * 800, 28 + (i % 2) * 10, i % 2 ? '#ff8a3d' : '#2fb3a1', Math.sin(Math.PI * k) * clamp(lt * 2)); }
  const cs = cueIn(6, 'send', L(6) + 1.6), sp = pop(t, cs);
  if (sp > 0) { ctx.save(); ctx.translate(540, 1610); ctx.scale(sp, sp); circle(ctx, 0, 0, 80); fillStroke(ctx, '#2f7fe0', 8);
    ctx.beginPath(); ctx.moveTo(-30, 25); ctx.quadraticCurveTo(-25, -20, 20, -20); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.stroke(); path(ctx, [[15, -45], [45, -20], [15, 5]]); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: "SHE CAN'T BREATHE.", l2: 'LIE HER DOWN?', col: '#2f7fe0', c2: '#ffd23a' };
