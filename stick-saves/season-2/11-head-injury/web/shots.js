// ---------- S2E11: head injury (skate park, stranger hero, "everyone's filming" crowd hook + crowd "oooh", myth-buster) ----------
const L = LINE, LE = LINE_END;
const LEO = { cols: ['#ff8a3d', '#ff8a3d'], hat: 'cap', hatCol: '#ffd23a', belt: false };
const SAM = { cols: ['#2fb3a1', '#2fb3a1'], hat: 'bun', hatCol: '#2b2b3a', belt: false };
const KIDS = [{ cols: ['#e8352e', '#e8352e'], hat: 'beanie', hatCol: '#2f7fe0', belt: false }, { cols: ['#2f7fe0', '#2f7fe0'], hat: 'tuft', hatCol: '#3a2a22', belt: false }, { cols: ['#ffd23a', '#ffd23a'], hat: 'pigtails', hatCol: '#6b4430', belt: false }];
const STEPS = [['1', 'sit + rest', '#ff8a3d'], ['2', 'cold pack', '#3fb35b'], ['3', 'watch him', '#2f7fe0'], ['4', 'adult 24h', '#7a4bc4']];
const FY = 1000, GY = 1230, LS = 560;
const park = (ctx, cam, t, o = {}) => drawSkatePark(ctx, cam, t, Object.assign({ floor: FY, kickY: GY }, o));
const c_ = (l, w, fb) => cueIn(l, w, fb);
const T_LAND = 1.0, T_CROWD = 1.3, T_SAM = 2.35;
function TR(ctx, t) { const k = t < L(1) ? 0 : t < L(3) ? 1 : t < L(5) ? 2 : 3, t0 = [L(0), L(1), L(3), L(6)][k]; tracker(ctx, STEPS, k, t - t0, 1, 'stickers', 250); }
function dazeStars(ctx, x, y, r, t, a = 1) { for (let i = 0; i < 4; i++) { const an = t * 3 + i * TAU / 4; ctx.save(); ctx.globalAlpha = a; star5(ctx, x + Math.cos(an) * r, y + Math.sin(an) * r * .35, 16 + 4 * Math.sin(an), an, '#ffd23a'); ctx.restore(); } }
const phoneProp = (t, seed) => (c, k, h) => { if (k !== 'R') return; c.save(); c.translate(h[0], h[1] - .05); rrect(c, -.055, -.09, .11, .17, .02); fillStroke(c, '#2a2f3a', .012); if ((t * 1.7 + seed * .37) % 1 < .12) { c.beginPath(); c.arc(0, -.03, .09, 0, TAU); c.fillStyle = 'rgba(255,255,255,.9)'; c.fill(); } c.restore(); };
// Leo on his board: hook physics. Returns where his head is.
function leoHook(ctx, t) {
  const s = LS; let hx, hy, th = 0;
  if (t < .45) { hx = lerp(-150, 330, t / .45); hy = GY - .3 * s; }
  else if (t < .62) { const k = (t - .45) / .17; hx = lerp(330, 540, k); hy = GY - .3 * s - k * 130; th = -.15 * k; }
  else if (t < T_LAND) { const k = (t - .62) / (T_LAND - .62); hx = lerp(540, 760, k); hy = GY - .3 * s - 130 - 220 * k + 260 * k * k + k * k * 60; th = lerp(-.15, -1.45, easeIn(k)); }
  else { hx = 760; hy = GY - .12 * s; th = -Math.PI / 2 + Math.sin((t - T_LAND) * 30) * .05 * Math.exp(-(t - T_LAND) * 8); }
  const fx = hx - .3 * s * Math.sin(th), fy = hy + .3 * s * Math.cos(th);
  // the board: under his feet until take-off, then it shoots out and clatters down
  if (t < .62) { const k = clamp((t - .45) / .17); skateboard(ctx, fx, fy + 8, 200, -.55 * k * (t > .45 ? 1 : 0)); }
  else { const k = t - .62, bx = 560 + 700 * k, by = Math.min(GY + 8, GY - 120 - 400 * k + 1800 * k * k); skateboard(ctx, bx, by, 200, by >= GY + 8 ? 0 : -.6 + k * 6); }
  const air = t >= .62 && t < T_LAND, down = t >= T_LAND;
  drawStick(ctx, C(LEO, { x: fx, y: fy, s, lean: th, shadow: !air && !down,
    legs: down ? { L: [.5, -.4], R: [.3, -.9] } : air ? { L: [.6, -1.6], R: [1.0, -1.4] } : { L: [.25, -.4], R: [-.2, .3] },
    arms: down ? { L: [2.4, .3], R: [.6, -.4] } : air ? { L: [2.6, .5], R: [2.9, .2] } : { L: [1.2, .3], R: [1.0, -.4] },
    face: down ? { eyes: 'squint', mouth: 'o' } : air ? { eyes: 'wide', mouth: 'o', browAng: .3 } : { eyes: 'happy', mouth: 'grin' } }));
  const head = [fx + .765 * s * Math.sin(th), fy - .765 * s * Math.cos(th)];
  return head;
}
function leoSit(ctx, x, t, o = {}) {   // Leo sitting up on the ground, dazed; returns head centre
  const s = LS, y = GY + .21 * s;
  drawStick(ctx, C(LEO, Object.assign({ x, y, s, legs: { L: [1.45, -2.55], R: [1.45, -2.55] }, arms: { L: [.4, -.3], R: { ik: [.12, -.72], bend: -1 } }, face: { eyes: 'squint', mouth: 'flat', look: [.4, .1] } }, o)));
  return [x, y - .765 * s];
}
const SHOTS = [];
// 1 — sunny skate park; Leo (no helmet) pumps toward the kicker, launches, over-rotates and lands on his back
SHOTS.push({ start: 0, end: T_CROWD, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, lerp(330, 520, ease(clamp(t / 1.0))), 980, 1.0, 2);
  const sh = t > T_LAND ? shake(t, 14 * Math.exp(-(t - T_LAND) * 7), 40) : [0, 0];
  cam.x += sh[0]; cam.y += sh[1];
  park(ctx, cam, t, { rail: false });
  applyCam(ctx, cam, 1);
  const hd = leoHook(ctx, t);
  if (t > T_LAND - .02) { const p = pop(t, T_LAND - .02, .2); burst(ctx, hd[0] - 30, hd[1] + 40, 70 * p * (1 - clamp((t - T_LAND - .15) / .15)), 9, '#ffffff', 3); dazeStars(ctx, hd[0], hd[1] - 60, 90, t, clamp((t - T_LAND) / .1)); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (t < .6) label(ctx, 'no helmet', 300, 420, 50, '#e8352e', clamp(pop(t, .15)));
  const po = pop(t, T_LAND + .02); if (po > 0) { ctx.save(); ctx.translate(560, 430); ctx.rotate(-.06); ctx.scale(po, po); text(ctx, 'OOOH!', 0, 0, 120, '#ffffff', INK, 16); text(ctx, 'OOOH!', 0, 0, 120, '#ffffff'); ctx.restore(); }
} });
// 2 — the crowd rushes in… and films. Phones up, flashes.
function crowdScene(ctx, t, cam, o = {}) {
  park(ctx, cam, t, { rail: false });
  applyCam(ctx, cam, 1);
  const kx = [[1350, 960], [1500, 1110], [1450, 600]], kid = i => { const [x0, x1] = kx[i], k = ease(clamp((t - T_CROWD - i * .1) / .45)), x = lerp(x0, x1, k), down = o.down || 0;
    drawStick(ctx, C(KIDS[i], { x, y: GY + 20 + (i === 1 ? -40 : i === 2 ? -110 : 0), s: i === 2 ? 470 : 520, legs: k < 1 ? walkLegs(t, 12, .45) : POSE.idle.legs,
      arms: down > .5 ? { L: [.3, -.1], R: [.4, -.2] } : { L: [.3, -.1], R: { ik: [(i === 2 ? 1 : -1) * .3, -.78], bend: -1 } }, face: down > .5 ? { eyes: 'normal', mouth: 'flat', look: [i === 2 ? 1 : -1, .2] } : { eyes: 'happy', mouth: 'smirk', look: [i === 2 ? 1 : -1, .3] }, prop: down > .5 ? null : phoneProp(t, i) })); };
  kid(2); leoHook(ctx, Math.max(t, T_LAND + .5));
  const hd = [760 - .765 * LS, GY - .12 * LS]; dazeStars(ctx, hd[0], hd[1] - 60, 90, t); kid(0); kid(1);
}
SHOTS.push({ start: T_CROWD, end: T_SAM, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 640, 1000, 1.05, 2);
  crowdScene(ctx, t, cam); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const p = pop(t, T_CROWD + .45); if (p > 0) { ctx.save(); ctx.translate(540, 360); ctx.rotate(-.04); ctx.scale(p, p); rrect(ctx, -400, -70, 800, 140, 30); fillStroke(ctx, '#2a2f3a', 8); text(ctx, "everyone's filming…", 0, 4, 58, '#ffffff'); ctx.restore(); }
  for (let i = 0; i < 6; i++) { const R = rng(i + 9), k = ((t * 2.2 + R()) % 1); if (k < .1 && t > T_CROWD + .4) { ctx.save(); ctx.globalAlpha = 1 - k * 10; flash(ctx, '#ffffff', .25 * (1 - k * 10)); ctx.restore(); } }
} });
// 3 — Sam (a stranger out jogging) pushes through: "PHONES DOWN!"
SHOTS.push({ start: T_SAM, end: L(0), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1000, 1.1, 3);
  crowdScene(ctx, t, cam, { down: clamp((lt - .35) / .1) });
  applyCam(ctx, cam, 1);
  const sx = lerp(-200, 240, ease(clamp(lt / .35)));
  drawStick(ctx, C(SAM, { x: sx, y: GY + 20, s: 640, legs: lt < .35 ? walkLegs(t, 14, .5) : POSE.idle.legs, arms: { L: [.4, -.2], R: [.9, -2.2] }, face: { eyes: 'normal', mouth: 'scream', browAng: -.3, look: [.9, 0] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const p = pop(lt, .1); if (p > 0) { ctx.save(); ctx.translate(460, 420); ctx.rotate(-.05); ctx.scale(p, p); rrect(ctx, -300, -80, 600, 160, 50); fillStroke(ctx, '#ffffff', 9); path(ctx, [[-150, 76], [-230, 170], [-60, 76]]); fillStroke(ctx, '#ffffff', 9); rrect(ctx, -170, 60, 120, 24, 6); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, 'PHONES DOWN!', 0, 6, 64, '#e8352e'); ctx.restore(); }
} });
// 4 — he hit his head: sit him down, no more skating today
SHOTS.push({ start: L(0), end: L(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 860, 1.15, 2), cS = c_(0, 'sit', 4.05), up = ease(clamp((t - cS + .1) / .5));
  park(ctx, cam, t, { rail: false, kickX: 1100 });
  applyCam(ctx, cam, 1);
  let hd;
  if (up < 1) { ctx.save(); ctx.globalAlpha = 1; drawStick(ctx, C(LEO, { x: 640, y: GY - .12 * LS + 0, s: LS, lean: lerp(-Math.PI / 2, -Math.PI / 2 + .6, up), shadow: false, legs: { L: [.5, -.4], R: [.3, -.9] }, arms: { L: [2.4, .3], R: [.6, -.4] }, face: { eyes: 'squint', mouth: 'o' } })); ctx.restore(); hd = [640 - .765 * LS * Math.cos(lerp(0, .6, up)), GY - .12 * LS - .765 * LS * Math.sin(lerp(0, .6, up))]; }
  if (up >= 1) hd = leoSit(ctx, 430, t);
  dazeStars(ctx, hd[0], hd[1] - 70, 90, t, 1 - clamp((t - c_(0, 'today', 5.69)) / .6) * .6);
  drawStick(ctx, C(SAM, { x: 700, y: GY + .1 * 640, s: 640, legs: { L: [.9, -1.8], R: [.9, -1.8] }, arms: { L: { ik: loc({ x: 700, y: GY + .1 * 640, s: 640 }, hd[0] + 90, hd[1] + 160), bend: 1 }, R: [.4, -.3] }, face: { eyes: 'normal', mouth: 'smile', look: [-.9, .1] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'hit his head', 330, 320, 54, '#e8352e', clamp(pop(t, c_(0, 'hit', 3.27) - .1)));
  label(ctx, 'sit him down', 330, 410, 54, '#ff8a3d', clamp(pop(t, cS - .1)));
  const pn = pop(t, c_(0, 'no', 4.93) - .1); if (pn > 0) { ctx.save(); ctx.translate(300, 600); ctx.scale(pn, pn); circle(ctx, 0, 0, 100); fillStroke(ctx, '#ffffff', 7); skateboard(ctx, 0, -6, 150, -.1); ctx.restore(); noStamp(ctx, 300, 600, 96, clamp(pop(t, c_(0, 'skating', 5.29)))); label(ctx, 'no more skating today', 540, 720, 48, '#e8352e', clamp(pn)); }
  TR(ctx, t);
} });
// 5 — frozen peas, wrapped in a towel, held on the bump
SHOTS.push({ start: L(1), end: L(2), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 880, 1.3, 2), cW = c_(1, 'wrapped', 8.42), tw = ease(clamp((t - cW + .1) / .5)), hold = ease(clamp((t - cW - .45) / .45));
  park(ctx, cam, t, { rail: false, kicker: false });
  applyCam(ctx, cam, 1);
  const hd = leoSit(ctx, 430, t, { face: { eyes: 'squint', mouth: hold > .5 ? 'smile' : 'flat', look: [.4, .1] } });
  dazeStars(ctx, hd[0], hd[1] - 70, 90, t, .4 * (1 - hold));
  const px = lerp(570, hd[0] + 20, hold), py = lerp(700, hd[1] - 90, hold), so = { x: 720, y: GY + .1 * 640, s: 640 };
  drawStick(ctx, C(SAM, Object.assign(so, { legs: { L: [.9, -1.8], R: [.9, -1.8] }, arms: { L: { ik: loc(so, px + 40, py + 20), bend: 1 }, R: [.4, -.3] }, face: { eyes: 'normal', mouth: 'smile', look: [-.9, -.1] } })));
  peasBag(ctx, px, py, lerp(170, 130, hold), lerp(-.1, .4, hold), tw);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'frozen peas', 330, 300, 56, '#3fb35b', clamp(pop(t, c_(1, 'frozen', 7.29) - .1)));
  label(ctx, 'wrapped in a towel', 400, 390, 56, '#2f7fe0', clamp(pop(t, cW - .1)));
  label(ctx, 'up to 20 min', 330, 480, 48, '#2a2f3a', clamp(pop(t, cW + .7)));
  TR(ctx, t);
} });
// 6 — never ice straight on skin
SHOTS.push({ start: L(2), end: L(3), tr: 'cut', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 450, y: 900, z: 1.5, r: 0 }; park(c, cm, t, { rail: false, kicker: false }); applyCam(c, cm, 1); leoSit(c, 430, t); }, 10);
  ctx.fillStyle = 'rgba(20,20,40,.25)'; ctx.fillRect(0, 0, W, H);
  const p = pop(lt, .05); if (p > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(p, p); circle(ctx, 0, 0, 280); fillStroke(ctx, '#ffffff', 10);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 270, 0, TAU); ctx.clip(); rrect(ctx, -320, 40, 640, 200, 100); fillStroke(ctx, '#f2c9a8', 8); ctx.restore();
    const dy = Math.min(0, -60 + lt * 120); iceCube(ctx, 0, dy - 20, 130, -.15); for (let i = 0; i < 3; i++) line(ctx, -90 + i * 90, -140, -100 + i * 90, -180, 7, '#7cc8ff');
    ctx.restore(); noStamp(ctx, 540, 760, 270, clamp(pop(t, c_(2, 'ice', 10.46) + .05))); }
  label(ctx, 'never ice on bare skin', 500, 420, 58, '#e8352e', clamp(pop(t, c_(2, 'never', 10.07) - .05)));
  TR(ctx, t);
} });
// 7 — watch him: very sleepy / being sick / confused -> call emergency services
SHOTS.push({ start: L(3), end: L(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 470, 860, 1.0, 2), cC = c_(3, 'call', 15.87);
  park(ctx, cam, t, { rail: false, kicker: false, bench: 1150 });
  applyCam(ctx, cam, 1);
  leoSit(ctx, 360, t, { face: { eyes: 'normal', mouth: 'flat', look: [.6, 0] }, arms: { L: [.4, -.3], R: { ik: [.1, -.74], bend: -1 } }, prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0] + .02, h[1] - .06); c.rotate(.4); c.scale(1 / LS, 1 / LS); peasBag(c, 0, 0, 120, 0, 1); c.restore(); } } });
  drawStick(ctx, C(SAM, { x: 660, y: GY + .1 * 640, s: 640, legs: { L: [.9, -1.8], R: [.9, -1.8] }, arms: { L: [.4, -.3], R: [.4, -.3] }, face: { eyes: 'wide', mouth: 'flat', look: [-.9, 0] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const pw = pop(t, c_(3, 'watch', 12.55) - .1); if (pw > 0 && t < cC) { ctx.save(); ctx.translate(540, 300); ctx.scale(pw, pw); ellipse(ctx, 0, 0, 110, 62); fillStroke(ctx, '#ffffff', 8); circle(ctx, Math.sin(t * 2) * 30, 0, 36); ctx.fillStyle = '#2f7fe0'; ctx.fill(); circle(ctx, Math.sin(t * 2) * 30, 0, 16); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
  const cards = [['very sleepy', 'sleepy', 13.67, '#7a4bc4'], ['being sick', 'sick', 14.43, '#3fb35b'], ['confused', 'confused', 14.88, '#ff8a3d']];
  if (t < cC + .1) cards.forEach(([s, w, fb, col], i) => { const p = pop(t, c_(3, w, fb) - .1); if (p <= 0) return; const x = 180 + i * 300, y = 600; ctx.save(); ctx.translate(x, y); ctx.rotate((i - 1) * .05); ctx.scale(p * .92, p * .92); rrect(ctx, -150, -120, 300, 240, 30); fillStroke(ctx, '#ffffff', 8);
    circle(ctx, 0, -20, 62); fillStroke(ctx, i === 1 ? '#bfe8a8' : '#ffe0b8', 6);
    if (i === 0) { line(ctx, -32, -24, -12, -24, 6); line(ctx, 12, -24, 32, -24, 6); text(ctx, 'z', 70, -80, 40, col); text(ctx, 'z', 98, -110, 30, col); line(ctx, -14, 12, 14, 12, 6); }
    if (i === 1) { circle(ctx, -22, -28, 7); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 22, -28, 7); ctx.fill(); ellipse(ctx, 0, 10, 20, 12); fillStroke(ctx, '#8fcf6a', 5); }
    if (i === 2) { circle(ctx, -22, -28, 7); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 22, -28, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-20, 14); ctx.quadraticCurveTo(-8, 4, 0, 14); ctx.quadraticCurveTo(8, 24, 20, 14); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); text(ctx, '?', 78, -86, 56, col, INK, 8); text(ctx, '?', 78, -86, 56, col); }
    text(ctx, s, 0, 84, 36, col); ctx.restore(); });
  if (t > cC - .3) phoneUp(ctx, t - cC + .3, t, 860, { x: 720, w: 340 });
  TR(ctx, t);
} });
// 8 — clear fluid from the nose or ears: emergency too
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  const cE = c_(4, 'emergency', 20.76), sir = clamp((t - cE + .3) / .3);
  bgSoft(ctx, c => { const cm = { x: 460, y: 940, z: 1.15, r: 0 }; park(c, cm, t, { rail: false, kicker: false }); }, 12);
  ctx.fillStyle = 'rgba(20,20,40,.3)'; ctx.fillRect(0, 0, W, H);
  if (sir > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .35 * sir; ctx.fillStyle = sirenColor(t); ctx.fillRect(0, 0, W, H); ctx.restore(); }
  const p = pop(lt, .05); if (p > 0) { ctx.save(); ctx.translate(540, 780); ctx.scale(p, p);
    rrect(ctx, -330, -330, 660, 660, 60); fillStroke(ctx, '#ffffff', 10);
    // side-profile head: face looks right
    circle(ctx, -10, -10, 190); fillStroke(ctx, '#ffe0b8', 9);
    ctx.beginPath(); ctx.arc(176, 26, 34, -Math.PI / 2, Math.PI / 2); ctx.fillStyle = '#ffe0b8'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.arc(-10, -10, 190, -Math.PI * .95, -Math.PI * .05); ctx.lineTo(150, -60); ctx.quadraticCurveTo(-10, -150, -170, -40); ctx.closePath(); fillStroke(ctx, '#6b4430', 8);
    ctx.beginPath(); ctx.arc(-60, 20, 42, Math.PI * .5, Math.PI * 1.5, true); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.arc(-60, 20, 20, Math.PI * .6, Math.PI * 1.4, true); ctx.lineWidth = 6; ctx.stroke();
    circle(ctx, 110, -10, 14); ctx.fillStyle = INK; ctx.fill(); line(ctx, 110, 100, 150, 96, 8);
    const drop = (x, y, k) => { const yy = y + k * 70; ctx.save(); ctx.globalAlpha = 1 - k * .6; ctx.beginPath(); ctx.moveTo(x, yy - 22); ctx.quadraticCurveTo(x + 16, yy, x, yy + 12); ctx.quadraticCurveTo(x - 16, yy, x, yy - 22); fillStroke(ctx, '#bfe8ff', 5); ctx.restore(); };
    const cN = c_(4, 'nose', 19.04), cR = c_(4, 'ears', 19.62);
    if (t > cN - .1) { drop(200, 90, (t * .8) % 1); circle(ctx, 196, 50, 60); ctx.lineWidth = 7; ctx.strokeStyle = '#2f7fe0'; ctx.setLineDash([14, 10]); ctx.stroke(); ctx.setLineDash([]); }
    if (t > cR - .1) { drop(-40, 90, (t * .8 + .5) % 1); circle(ctx, -50, 20, 80); ctx.lineWidth = 7; ctx.strokeStyle = '#2f7fe0'; ctx.setLineDash([14, 10]); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore(); }
  label(ctx, 'clear fluid', 540, 300, 60, '#2f7fe0', clamp(pop(t, c_(4, 'clear', 18.11) - .05)));
  label(ctx, 'nose or ears', 540, 390, 54, '#2f7fe0', clamp(pop(t, c_(4, 'nose', 19.04) - .1)));
  const pe = pop(t, cE - .15); if (pe > 0) { ctx.save(); ctx.translate(540, 1180); ctx.rotate(-.04); ctx.scale(pe, pe); rrect(ctx, -270, -60, 540, 120, 60); fillStroke(ctx, '#e8352e', 8); text(ctx, 'EMERGENCY', 0, 4, 64, '#fff'); ctx.restore(); }
} });
// 9 — MYTH: keep them awake  ->  TRUTH: they can sleep (home, on the sofa)
const C_TRUTH = c_(5, 'truth', 24.05) - .15;
SHOTS.push({ start: L(5), end: C_TRUTH, tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 540, y: 860, z: 1.1, r: 0 }; drawLivingRoom(c, cm, t, { sofaX: 420 }); }, 9);
  ctx.fillStyle = 'rgba(20,20,40,.25)'; ctx.fillRect(0, 0, W, H);
  const pm = pop(lt, .02); if (pm > 0) { ctx.save(); ctx.translate(540, 380); ctx.rotate(-.06); ctx.scale(pm, pm); rrect(ctx, -170, -70, 340, 140, 24); fillStroke(ctx, '#e8352e', 9); text(ctx, 'MYTH', 0, 6, 92, '#fff'); ctx.restore(); }
  mythCard(ctx, 540, 820, 760, 'keep them awake', pop(t, c_(5, 'keep', 23.02) - .1), c => { circle(c, 0, 0, 64); fillStroke(c, '#ffe0b8', 6); for (const s of [-1, 1]) { circle(c, s * 24, -10, 18); fillStroke(c, '#ffffff', 5); circle(c, s * 24, -10, 7); c.fillStyle = INK; c.fill(); line(c, s * 24, -40, s * 24, -10, 5, '#ff8a3d'); } line(c, -16, 30, 16, 30, 6); });
  noStamp(ctx, 540, 820, 150, clamp(pop(t, c_(5, 'awake', 23.32) + .1)));
} });
SHOTS.push({ start: C_TRUTH, end: L(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 500, 820, 1.2, 1);
  drawLivingRoom(ctx, cam, t, { sofaX: 420 });
  applyCam(ctx, cam, 1);
  const by = 940, s = 520; drawStick(ctx, C(LEO, { x: 640, y: by - 235, s, lean: -Math.PI / 2 + .12, shadow: false, legs: { L: [.1, -.2], R: [.2, -.4] }, arms: { L: [.3, -.1], R: [.5, -.6] }, face: { eyes: 'normal', mouth: 'smile', eyesL: 'happy', eyesR: 'happy' }, hat: 'tuft', hatCol: '#6b4430' }));
  ctx.save(); ctx.beginPath(); ctx.moveTo(300, by - 330); ctx.quadraticCurveTo(470, by - 380, 690, by - 300); ctx.lineTo(690, by - 230); ctx.lineTo(300, by - 230); ctx.closePath(); fillStroke(ctx, '#5aa0e6', 7); ctx.restore();
  for (let i = 0; i < 3; i++) { const k = (t * .6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; text(ctx, 'z', 190 + k * 80 + i * 10, 560 - k * 180, 46 + i * 10, '#7a4bc4', INK, 6); text(ctx, 'z', 190 + k * 80 + i * 10, 560 - k * 180, 46 + i * 10, '#7a4bc4'); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const pt = pop(lt, .02); if (pt > 0) { ctx.save(); ctx.translate(540, 300); ctx.rotate(.04); ctx.scale(pt, pt); rrect(ctx, -190, -70, 380, 140, 24); fillStroke(ctx, '#3fb35b', 9); text(ctx, 'TRUTH', 0, 6, 92, '#fff'); ctx.restore(); }
  label(ctx, 'they can sleep', 540, 440, 60, '#3fb35b', clamp(pop(t, c_(5, 'sleep', 24.88) - .15)));
} });
// 10 — an adult stays with them for the first 24 hours
SHOTS.push({ start: L(6), end: L(7), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 800, 1.0, 1), c24 = c_(6, 'twentyfour', 28.64);
  drawLivingRoom(ctx, cam, t, { sofaX: 330 });
  applyCam(ctx, cam, 1);
  const by = 940, s = 520; drawStick(ctx, C(LEO, { x: 550, y: by - 235, s, lean: -Math.PI / 2 + .12, shadow: false, legs: { L: [.1, -.2], R: [.2, -.4] }, arms: { L: [.3, -.1], R: [.5, -.6] }, face: { eyes: 'happy', mouth: 'smile' }, hat: 'tuft', hatCol: '#6b4430' }));
  ctx.beginPath(); ctx.moveTo(210, by - 330); ctx.quadraticCurveTo(380, by - 380, 600, by - 300); ctx.lineTo(600, by - 230); ctx.lineTo(210, by - 230); ctx.closePath(); fillStroke(ctx, '#5aa0e6', 7);
  armchair(ctx, 760, by + 40, 340, '#7a4bc4');
  const ms = 520, mo = { x: 760, y: by + 40 - 250 + .09 * ms, s: ms };
  drawStick(ctx, C(MOM, Object.assign(mo, { shadow: false, legs: { L: [1.45, -2.55], R: [1.45, -2.55] }, arms: { L: { ik: [-.12, -.45] }, R: { ik: [.08, -.45] } }, face: { eyes: 'normal', mouth: 'smile', look: [-.8, .2] } })));
  rrect(ctx, 690, mo.y - .52 * ms, 110, 80, 8); fillStroke(ctx, '#ffd23a', 6); line(ctx, 745, mo.y - .52 * ms, 745, mo.y - .52 * ms + 80, 4);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'an adult stays with them', 540, 300, 52, '#7a4bc4', clamp(pop(t, c_(6, 'adult', 26.67) - .1)));
  const pc = pop(t, c24 - .3); if (pc > 0) { ctx.save(); ctx.translate(340, 500); ctx.scale(pc, pc); circle(ctx, 0, 0, 110); fillStroke(ctx, '#ffffff', 9); const f = ease(clamp((t - c24) / 1.0));
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 94, -Math.PI / 2, -Math.PI / 2 + TAU * f); ctx.closePath(); ctx.fillStyle = 'rgba(122,75,196,.3)'; ctx.fill(); line(ctx, 0, 0, Math.cos(-Math.PI / 2 + TAU * f) * 70, Math.sin(-Math.PI / 2 + TAU * f) * 70, 9); circle(ctx, 0, 0, 10); ctx.fillStyle = INK; ctx.fill();
    ctx.restore(); text(ctx, '24 hrs', 340, 670, 64, '#7a4bc4', '#ffffff', 12); text(ctx, '24 hrs', 340, 670, 64, '#7a4bc4'); }
  TR(ctx, t);
} });
// 11 — payoff: helmet on, Leo lands it, everyone cheers: "send this to a skater"
SHOTS.push({ start: L(7), end: window.END, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 600, 980, 1.0, 2), cH = c_(7, 'helmet', 30.62);
  park(ctx, cam, t, { rail: false, kickX: 330 });
  applyCam(ctx, cam, 1);
  // Leo clicks the helmet strap, then rides and lands the kicker clean
  const rt = lt - .9, s = LS; let fx = 250, fy = GY, th = 0, air = false;
  if (rt > 0) { if (rt < .35) fx = lerp(250, 360, rt / .35); else if (rt < .5) { const k = (rt - .35) / .15; fx = lerp(360, 560, k); fy = GY - k * 130; th = -.12 * k; } else if (rt < .9) { const k = (rt - .5) / .4; fx = lerp(560, 760, k); fy = GY - 130 - 200 * k + 330 * k * k; th = lerp(-.12, 0, k); air = true; } else { fx = 760 - Math.min(.4, rt - .9) * 60; fy = GY; } }
  skateboard(ctx, fx, fy + 8, 200, rt > .35 && rt < .5 ? -.55 : 0);
  drawStick(ctx, C(LEO, { x: fx, y: fy, s, lean: th, shadow: !air, hat: 'helmet', hatCol: '#2fb3a1', legs: air ? { L: [.6, -1.4], R: [.8, -1.3] } : { L: [.25, -.4], R: [-.2, .3] },
    arms: rt < 0 ? { L: { ik: [-.12, -.66] }, R: { ik: [.12, -.66] } } : rt > .9 ? { L: [2.6, .4], R: [2.6, -.4] } : { L: [1.4, .3], R: [1.2, -.3] }, face: rt > .9 ? { eyes: 'happy', mouth: 'grin' } : { eyes: 'normal', mouth: 'smile' } }));
  if (rt < 0) { const p = pop(t, cH + .3); if (p > 0) sparkle(ctx, 250 + 80, GY - .9 * s, 34 * p, clamp(p)); }
  const cheer = rt > .9;
  drawStick(ctx, C(SAM, { x: 1010, y: GY + 20, s: 640, legs: POSE.idle.legs, arms: cheer ? { L: [.9, -2.3], R: [.9, -2.3] } : { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'happy', mouth: cheer ? 'grin' : 'smile', look: [-.8, 0] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'helmet on', 330, 420, 58, '#2fb3a1', clamp(pop(t, cH - .1)) * (1 - clamp((lt - 1.6) / .3)));
  if (cheer) for (let i = 0; i < 6; i++) { const k = ((lt - 1.8) * .6 + i / 6) % 1; heart(ctx, 160 + i * 150, 1150 - k * 700, 22, ['#ff5fa8', '#2fb3a1', '#ffd23a'][i % 3], (1 - k) * .9); }
  const sp = pop(t, c_(7, 'send', 31.41) - .1); if (sp > 0) { ctx.save(); ctx.translate(540, 1620); ctx.scale(sp, sp); rrect(ctx, -320, -64, 640, 128, 64); fillStroke(ctx, '#ff5fa8', 8); path(ctx, [[-250, -24], [-180, 0], [-250, 24], [-236, 0]]); fillStroke(ctx, '#ffffff', 4); text(ctx, 'send this to a skater', 40, 4, 46, '#fff'); ctx.restore(); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: 'HE HIT HIS HEAD.', l2: 'FILM IT OR HELP?', col: '#ff2d95', c2: '#ffd23a' };
