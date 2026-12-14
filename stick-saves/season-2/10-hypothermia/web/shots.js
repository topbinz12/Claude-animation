// ---------- S2E10: hypothermia (snowy street at dusk + Gran's front room, grandson hero, slow-mo hook + gasp, "most people get this wrong") ----------
const L = LINE, LE = LINE_END;
const GRAN = { cols: ['#e05a6d', '#e05a6d'], hat: 'bun', hatCol: '#d9d9e3', glasses: true, belt: false };
const WET = ['#a9445a', '#a9445a'], DRY = ['#f0e2c8', '#f0e2c8'];
const BEN = { cols: ['#2f7fe0', '#2f7fe0'], hat: 'beanie', hatCol: '#e8352e', belt: false };
const NEIGH = { cols: ['#5f8fd0', '#5f8fd0'], hat: 'bald', hatCol: '#d9d9e3', stache: true, stacheCol: '#e9e6ef', belt: false };
const STEPS = [['1', 'get inside', '#2f7fe0'], ['2', 'dry + wrap', '#7a4bc4'], ['3', 'call', '#e8352e'], ['4', 'warm drink', '#ff8a3d'], ['5', 'talk + stay', '#16a2a0']];
const FY = 1000, GY = 1230;
const T_SLOW = 1.0, T_SNAP = 2.35, SLOWK = .22, U_SNAP = T_SLOW + (T_SNAP - T_SLOW) * SLOWK;
const street = (ctx, cam, t, o = {}) => drawSnowStreet(ctx, cam, t, Object.assign({ floor: FY }, o));
const room = (ctx, cam, t, o = {}) => drawCottage(ctx, cam, t, Object.assign({ floor: FY }, o));
const c_ = (l, w, fb) => cueIn(l, w, fb);
const stepAt = t => t < L(2) ? 0 : t < L(3) ? 1 : t < L(5) ? 2 : t < L(6) ? 3 : 4;
const stepT0 = [L(1), L(2), L(3), L(5), L(6)];
function TR(ctx, t) { const k = stepAt(t); tracker(ctx, STEPS, k, t - stepT0[k], 1, 'side', 250); }
const shiver = t => Math.sin(t * 55) * 4;
function drips(ctx, x, y, w, t, a = 1) { if (a <= 0) return; for (let i = 0; i < 6; i++) { const R = rng(i + 7), k = (t * (.9 + R() * .5) + R()) % 1; ctx.save(); ctx.globalAlpha = a * (1 - k); ctx.beginPath(); const dx = x + (R() - .5) * w, dy = y + k * 220; ctx.moveTo(dx, dy - 14); ctx.quadraticCurveTo(dx + 8, dy, dx, dy + 6); ctx.quadraticCurveTo(dx - 8, dy, dx, dy - 14); ctx.fillStyle = '#7cc8ff'; ctx.fill(); ctx.restore(); } }
function breath(ctx, x, y, t, a = 1) { const k = (t * .7) % 1; puff(ctx, x + k * 60, y - k * 40, 16 + k * 26, t, '#ffffff', 4, a * (1 - k) * .8); }
function shopBag(ctx, x, y, s, rot, n = 3) {   // (x, y) = handle top
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  for (let i = 0; i < n; i++) orange(ctx, -s * .22 + i * s * .22, s * .25, s * .14);
  path(ctx, [[-s * .4, s * .3], [s * .4, s * .3], [s * .34, s * 1.05], [-s * .34, s * 1.05]]); fillStroke(ctx, '#d9a066', s * .03);
  ctx.beginPath(); ctx.arc(0, s * .3, s * .22, Math.PI, 0); ctx.lineWidth = s * .035; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
function granO(x, y, s, o = {}) { return C(GRAN, Object.assign({ x, y, s, legs: POSE.idle.legs }, o)); }
function mug(ctx, x, y, s, t) { rrect(ctx, x - s * .4, y - s * .5, s * .8, s, s * .14); fillStroke(ctx, '#2fb3a1', s * .07); ctx.beginPath(); ctx.arc(x + s * .45, y, s * .22, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = s * .1; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 3; i++) { const k = (t * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * .8; ctx.beginPath(); ctx.moveTo(x - s * .2 + i * s * .2, y - s * .6 - k * s); ctx.quadraticCurveTo(x - s * .05 + i * s * .2, y - s * .8 - k * s, x - s * .2 + i * s * .2, y - s * 1.0 - k * s); ctx.lineWidth = s * .06; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); } }
function choc(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -s * .5, -s * .25, s, s * .5, s * .06); fillStroke(ctx, '#7a4a2a', s * .05); for (let i = 1; i < 4; i++) line(ctx, -s * .5 + i * s * .25, -s * .22, -s * .5 + i * s * .25, s * .22, s * .03, '#5a3218'); rrect(ctx, s * .05, -s * .28, s * .5, s * .56, s * .05); fillStroke(ctx, '#e8352e', s * .05); text(ctx, 'CHOC', s * .3, s * .02, s * .14, '#fff'); ctx.restore(); }
function blanket(ctx, x, top, bot, w, k = 1) {   // plaid blanket draped from the shoulders down
  if (k <= 0) return; ctx.save(); const b = lerp(top, bot, k);
  ctx.beginPath(); ctx.moveTo(x - w * .3, top + 30); ctx.quadraticCurveTo(x, top - 10, x + w * .3, top + 30); ctx.lineTo(x + w * .52, b); ctx.quadraticCurveTo(x, b + 40, x - w * .52, b); ctx.closePath(); ctx.fillStyle = '#7a4bc4'; ctx.fill();
  ctx.save(); ctx.clip(); for (let i = -6; i <= 6; i++) { line(ctx, x + i * w * .09, top - 60, x + i * w * .09, b + 60, w * .025, 'rgba(255,210,80,.55)'); } for (let j = 0; j < 12; j++) line(ctx, x - w, top + j * w * .09, x + w, top + j * w * .09, w * .025, 'rgba(255,255,255,.25)'); ctx.restore();
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
function granChair(ctx, x, t, o = {}) {   // Gran sitting in the armchair (drawn by the set at x), wrapped
  const s = 520, seat = FY + 60 - 250, y = seat + .09 * s;
  const g = C(GRAN, Object.assign({ x, y, s, shadow: false, cols: DRY, legs: { L: [1.45, -2.55], R: [1.45, -2.55] }, arms: { L: { ik: [-.1, -.42] }, R: { ik: [.1, -.42] } }, face: { eyes: 'normal', mouth: 'smile' } }, o.g || {}));
  drawStick(ctx, g);
  blanket(ctx, x, y - .5 * s, y + .02 * s, s, o.wrap == null ? 1 : o.wrap);
  return { g, s, y, hands: [x, y - .4 * s] };
}

const SHOTS = [];
// scene time for the hook (slow-mo in the middle)
const uOf = t => t < T_SLOW ? t : t < T_SNAP ? T_SLOW + (t - T_SLOW) * SLOWK : U_SNAP + (t - T_SNAP);
function hookScene(ctx, t, cam, o = {}) {
  const u = uOf(t);
  street(ctx, cam, u, {});
  applyCam(ctx, cam, 1);
  const gx = 300 + shiver(u), gs = 580, go = { x: gx, y: GY + 20, s: gs }, hx = 400, hy = 1000;
  // bag + oranges physics in scene time
  const ud = u - 1.0, by = ud < 0 ? hy : Math.min(GY - 20, hy + 1500 * ud * ud), brot = ud < 0 ? 0 : Math.min(1.3, ud * 2.6);
  const holding = ud < 0;
  drawStick(ctx, granO(gx, GY + 20, gs, { cols: WET, arms: { L: [.35, -.2], R: holding ? { ik: loc(go, hx, hy), bend: -1 } : [.5, -.4] }, face: { eyes: u > 1.1 ? 'wide' : 'squint', mouth: 'teeth', browAng: .25 } }));
  drips(ctx, gx, GY + 20 - .4 * gs, 120, u);
  breath(ctx, gx + 50, GY + 20 - .7 * gs, u);
  shopBag(ctx, hx + (ud < 0 ? 0 : ud * 60), by, 160, brot, ud < .05 ? 3 : 0);
  if (ud > .05) [[-260, -420], [40, -520], [300, -380]].forEach(([vx, vy], i) => { const tt = ud - .05, gr = 2600, fy0 = GY + 30 + i * 16; let ox = hx + vx * tt, oy = hy - 20 + vy * tt + .5 * gr * tt * tt; if (oy > fy0) { const land = (-vy + Math.sqrt(vy * vy + 2 * gr * (fy0 - hy + 20))) / gr; ox = hx + vx * land + vx * .3 * Math.min(.6, tt - land); oy = fy0 - Math.abs(Math.sin((tt - land) * 12)) * 30 * Math.exp(-(tt - land) * 6); }
    if (o.trail) for (let k = 1; k <= 3; k++) { ctx.save(); ctx.globalAlpha = .18; const tk = Math.max(0, tt - k * .03); orange(ctx, hx + vx * tk, Math.min(fy0, hy - 20 + vy * tk + .5 * gr * tk * tk), 22); ctx.restore(); }
    orange(ctx, ox, oy, 22, tt * 3); });
  // Ben
  const bx = t < T_SLOW ? lerp(1040, 840, ease(clamp(t / .9))) : t < T_SNAP ? 840 : lerp(840, 560, ease(clamp((t - T_SNAP) / .45))), shocked = u > 1.12;
  drawStick(ctx, C(BEN, { x: bx, y: GY + 20, s: 640, legs: t < T_SLOW - .1 || (t > T_SNAP && t < T_SNAP + .45) ? walkLegs(u, t > T_SNAP ? 13 : 8, .45) : POSE.idle.legs,
    arms: shocked ? { L: [.9, -2.3], R: [.9, -2.3] } : { L: [2.3 + Math.sin(u * 8) * .2, .4], R: [.3, -.1] }, face: shocked ? { eyes: 'wide', mouth: 'o', browAng: .35, look: [-.8, .2] } : { eyes: 'happy', mouth: 'grin' } }));
}
// 1 — Gran soaked and shaking at the bus stop; Ben strolls up, waving
SHOTS.push({ start: 0, end: T_SLOW, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 1000, 1.0 + lt * .05, 2);
  hookScene(ctx, t, cam); ctx.setTransform(1, 0, 0, 1, 0, 0); snowfall(ctx, t, 70);
} });
// 2 — SLOW-MO: her shaking hands drop the bag, oranges float down, snow hangs in the air; Ben gasps
SHOTS.push({ start: T_SLOW, end: T_SNAP, tr: 'cut', draw(ctx, lt, t) {
  const k = ease(clamp(lt / (T_SNAP - T_SLOW))), cam = { x: lerp(560, 580, k), y: lerp(1000, 1020, k), z: lerp(1.05, 1.3, k), r: 0 };
  hookScene(ctx, t, cam, { trail: true }); ctx.setTransform(1, 0, 0, 1, 0, 0);
  snowfall(ctx, T_SLOW + lt * .12, 70, 1, 5, 1.15);
  tint(ctx, '#9fb8ff', .18);
  const g = ctx.createRadialGradient(540, 960, 400, 540, 960, 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,20,60,.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const p = clamp(pop(lt, .05)); label(ctx, '0.25x', 900, 170, 46, '#2f7fe0', p);
} });
// 3 — real speed: the oranges thump into the snow, Ben rushes in: "Gran?!"
SHOTS.push({ start: T_SNAP, end: L(0), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 470, 1000, 1.2, 4);
  hookScene(ctx, t, cam); ctx.setTransform(1, 0, 0, 1, 0, 0); snowfall(ctx, t, 70);
  const p = pop(lt, .08); if (p > 0) { ctx.save(); ctx.translate(780, 420); ctx.scale(p, p); rrect(ctx, -170, -70, 340, 140, 50); fillStroke(ctx, '#ffffff', 8); path(ctx, [[-40, 66], [-90, 150], [30, 66]]); fillStroke(ctx, '#ffffff', 8); rrect(ctx, -70, 52, 90, 22, 6); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, 'GRAN?!', 0, 8, 66, INK); ctx.restore(); }
} });
// 4 — the signs: shivering, pale, confused -> HYPOTHERMIA (below 35°C)
SHOTS.push({ start: L(0), end: L(1), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 330, 900, 1.7, 2);
  street(ctx, cam, t, {});
  applyCam(ctx, cam, 1);
  const gx = 300 + shiver(t), gs = 580;
  drawStick(ctx, granO(gx, GY + 20, gs, { cols: WET, arms: { L: [.35, -.2], R: [.35, -.2] }, face: { eyes: 'squint', mouth: 'teeth', browAng: .3, look: [.3, .2] }, headTilt: Math.sin(t * 1.3) * .06 }));
  drips(ctx, gx, GY + 20 - .4 * gs, 120, t); breath(ctx, gx + 50, GY + 20 - .7 * gs, t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); snowfall(ctx, t, 50);
  const cT = c_(0, 'thats', 5.01), fade = 1 - clamp((t - cT) / .25);
  const cf = c_(0, 'confused', 4.09); if (t > cf - .1) for (let i = 0; i < 3; i++) { const k = (t * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * clamp((t - cf + .1) * 4); text(ctx, '?', 760 + i * 90 + Math.sin(t * 3 + i) * 10, 680 - k * 120, 70, '#ffd23a', INK, 10); text(ctx, '?', 760 + i * 90 + Math.sin(t * 3 + i) * 10, 680 - k * 120, 70, '#ffd23a'); ctx.restore(); }
  label(ctx, 'shivering', 330, 300, 56, '#2f7fe0', clamp(pop(t, c_(0, 'shivering', 3.04) - .05)) * fade);
  label(ctx, 'pale', 770, 390, 56, '#7a4bc4', clamp(pop(t, c_(0, 'pale', 3.55) - .1)) * fade);
  label(ctx, 'confused', 430, 480, 56, '#ff8a3d', clamp(pop(t, cf - .1)) * fade);
  const tp = pop(t, cT - .05); if (tp > 0) {
    label(ctx, 'HYPOTHERMIA', 540, 380, 72, '#2f7fe0', clamp(tp));
    ctx.save(); ctx.translate(880, 820); ctx.scale(tp, tp); rrect(ctx, -60, -300, 120, 520, 60); fillStroke(ctx, '#ffffff', 9); circle(ctx, 0, 240, 85); fillStroke(ctx, '#ffffff', 9);
    const lvl = lerp(-200, 40, ease(clamp((t - cT) / .9))); rrect(ctx, -26, lvl, 52, 240 - lvl, 26); ctx.fillStyle = '#5fb6ff'; ctx.fill(); circle(ctx, 0, 240, 62); ctx.fillStyle = '#5fb6ff'; ctx.fill();
    for (let i = 0; i < 6; i++) line(ctx, 28, -240 + i * 50, 48, -240 + i * 50, 5);
    ctx.restore(); label(ctx, 'below 35°C', 860, 1160, 46, '#2f7fe0', clamp(pop(t, cT + .4)));
  }
} });
// 5 — get her inside, fast
SHOTS.push({ start: L(1), end: L(2), tr: 'whip', draw(ctx, lt, t) {
  const d = L(2) - L(1), k = ease(clamp(lt / (d - .2))), cam = camAt(t, lerp(430, 800, k), 1000, 1.05, 2);
  street(ctx, cam, t, { doorOpen: ease(clamp((t - c_(1, 'sheltered', 8.26)) / .5)) });
  applyCam(ctx, cam, 1);
  const gx = lerp(320, 820, k) + shiver(t) * .6, gs = 580, walking = k < 1;
  drawStick(ctx, granO(gx, GY + 20, gs, { cols: WET, legs: walking ? walkLegs(t, 6, .3) : POSE.idle.legs, arms: { L: [.35, -.2], R: [.35, -.2] }, face: { eyes: 'squint', mouth: 'teeth', browAng: .2, look: [.6, 0] } }));
  drips(ctx, gx, GY + 20 - .4 * gs, 120, t, .7);
  const b = C(BEN, { x: gx + 230, y: GY + 20, s: 640, legs: walking ? walkLegs(t + .3, 6, .3) : POSE.idle.legs, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat', browAng: .2, look: [-.6, .1] } });
  drawStick(ctx, b); armOver(ctx, b, -1, gx + 70, GY + 20 - .55 * gs, 1, 1.45);
  ctx.setTransform(1, 0, 0, 1, 0, 0); snowfall(ctx, t, 60);
  label(ctx, 'inside', 420, 430, 56, '#2f7fe0', clamp(pop(t, c_(1, 'inside', 7.27) - .1)));
  label(ctx, 'or sheltered', 640, 520, 56, '#2f7fe0', clamp(pop(t, c_(1, 'sheltered', 8.26) - .1)));
  const pf = pop(t, c_(1, 'fast', 9.1) - .05); if (pf > 0) { ctx.save(); ctx.translate(700, 300); ctx.rotate(-.08); ctx.scale(pf, pf); text(ctx, 'FAST!', 0, 0, 130, '#ffd23a', INK, 16); text(ctx, 'FAST!', 0, 0, 130, '#ffd23a'); ctx.restore(); }
  TR(ctx, t);
} });
// 6a — wet coat off
const C_WRAP = c_(2, 'wrap', 11.76) - .1;
SHOTS.push({ start: L(2), end: C_WRAP, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 980, 1.05, 2);
  room(ctx, cam, t, { chairX: 820, tableX: 1120 });
  applyCam(ctx, cam, 1);
  const cW = c_(2, 'wet', 10.72), off = ease(clamp((t - cW) / .55)), gx = 480 + shiver(t) * (1 - off * .5), gs = 600;
  drawStick(ctx, granO(gx, GY + 20, gs, { cols: off > .5 ? DRY : WET, arms: off > 0 && off < 1 ? { L: [2.6, .3], R: [2.6, .3] } : { L: [.35, -.2], R: [.35, -.2] }, face: { eyes: 'squint', mouth: 'teeth', browAng: .2 } }));
  if (off < .5) drips(ctx, gx, GY + 20 - .4 * gs, 120, t);
  if (off > 0) { const cx = lerp(gx, 290, off), cy = lerp(GY + 20 - .45 * gs, GY - 10, off) - Math.sin(off * Math.PI) * 260; ctx.save(); ctx.translate(cx, cy); ctx.rotate(off * 1.57); rrect(ctx, -90, -120, 180, 240, 50); fillStroke(ctx, '#a9445a', 8); line(ctx, 0, -110, 0, 110, 5); ctx.restore(); if (off >= 1) { for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = .6; ellipse(ctx, 290 + (i - 1) * 70, GY + 60, 40 + i * 6, 10); ctx.fillStyle = '#7cc8ff'; ctx.fill(); ctx.restore(); } } }
  drawStick(ctx, C(BEN, { x: 800, y: GY + 20, s: 640, legs: POSE.idle.legs, arms: { L: { ik: [-.4, -.5] }, R: [.3, -.1] }, face: { eyes: 'normal', mouth: 'flat', look: [-.8, .1] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'wet clothes off', 540, 440, 58, '#7a4bc4', clamp(pop(t, cW - .1)));
  TR(ctx, t);
} });
// 6b — wrap her in a blanket, cover her head
SHOTS.push({ start: C_WRAP, end: L(3), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 470, 820, 1.1, 2);
  room(ctx, cam, t, { chairX: 420 });
  applyCam(ctx, cam, 1);
  const cC = c_(2, 'cover', 12.93), hat = t > cC + .05;
  const r = granChair(ctx, 420, t, { wrap: ease(clamp(lt / .6)), g: { hat: hat ? 'beanie' : 'bun', hatCol: hat ? '#2fb3a1' : '#d9d9e3', face: { eyes: 'squint', mouth: 'flat', browAng: .15 }, arms: { L: [.3, -.2], R: [.3, -.2] } } });
  if (hat) { const p = pop(t, cC + .05); sparkle(ctx, 420 + 90, r.y - .9 * r.s, 30 * p, clamp(p)); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'blanket', 640, 330, 58, '#7a4bc4', clamp(pop(t, c_(2, 'blanket', 12.25) - .1)));
  label(ctx, 'cover her head', 640, 230, 58, '#2fb3a1', clamp(pop(t, cC - .1)));
  TR(ctx, t);
} });
// 7 — then call emergency services
SHOTS.push({ start: L(3), end: L(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 960, 1.05, 2);
  room(ctx, cam, t, { chairX: 470, tableX: 1250 });
  applyCam(ctx, cam, 1);
  granChair(ctx, 470, t, { g: { hat: 'beanie', hatCol: '#2fb3a1', face: { eyes: 'squint', mouth: 'flat' }, arms: { L: [.3, -.2], R: [.3, -.2] } } });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  phoneUp(ctx, lt, t, 900, { x: 760, w: 330 });
  TR(ctx, t);
} });
// 8 — MOST PEOPLE GET THIS WRONG: no hot bath, don't rub her hands
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 470, y: 880, z: 1.25, r: 0 }; room(c, cm, t, { chairX: 420 }); applyCam(c, cm, 1); granChair(c, 420, t, { g: { hat: 'beanie', hatCol: '#2fb3a1' } }); }, 10);
  ctx.fillStyle = 'rgba(20,10,40,.25)'; ctx.fillRect(0, 0, W, H);
  const ph = pop(lt, 0, .3); if (ph > 0) { ctx.save(); ctx.translate(540, 430); ctx.rotate(-.04); ctx.scale(ph, ph); rrect(ctx, -440, -110, 880, 220, 30); fillStroke(ctx, '#ffffff', 10); text(ctx, 'MOST PEOPLE', 0, -36, 62, '#e8352e'); text(ctx, 'GET THIS WRONG', 0, 44, 62, '#e8352e'); ctx.restore(); }
  const cB = c_(4, 'hot', 18.84), cR = c_(4, 'rub', 19.84);
  const pb = pop(t, cB - .1); if (pb > 0) { ctx.save(); ctx.translate(300, 820); ctx.scale(pb, pb); circle(ctx, 0, 0, 175); fillStroke(ctx, '#ffffff', 9);
    rrect(ctx, -120, -10, 240, 90, 40); fillStroke(ctx, '#e9f4ff', 8); rrect(ctx, -104, 0, 208, 30, 12); ctx.fillStyle = '#7cc8ff'; ctx.fill(); line(ctx, -90, 80, -100, 110, 9); line(ctx, 90, 80, 100, 110, 9); line(ctx, 100, -10, 100, -80, 9); line(ctx, 100, -80, 70, -80, 9);
    for (let i = 0; i < 3; i++) { const k = (t * .9 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.moveTo(-50 + i * 50, -30 - k * 60); ctx.quadraticCurveTo(-30 + i * 50, -60 - k * 60, -50 + i * 50, -90 - k * 60); ctx.lineWidth = 9; ctx.strokeStyle = '#ff8a3d'; ctx.stroke(); ctx.restore(); }
    ctx.restore(); noStamp(ctx, 300, 820, 165, clamp(pop(t, cB + .15))); label(ctx, 'no hot bath', 300, 1060, 54, '#e8352e', clamp(pb)); }
  const pr = pop(t, cR - .1); if (pr > 0) { ctx.save(); ctx.translate(780, 820); ctx.scale(pr, pr); circle(ctx, 0, 0, 175); fillStroke(ctx, '#ffffff', 9);
    const w = Math.sin(t * 22) * 22; const mit = (mx, my, r, col) => { ctx.save(); ctx.translate(mx, my); ctx.rotate(r); rrect(ctx, -40, -60, 80, 110, 38); fillStroke(ctx, col, 7); ellipse(ctx, -44, -10, 18, 30); fillStroke(ctx, col, 6); rrect(ctx, -44, 40, 88, 30, 10); fillStroke(ctx, '#ffffff', 6); ctx.restore(); }; mit(-48 + w, 0, -.35, '#f2c9a8'); mit(48 - w, -10, .35, '#f2c9a8');
    for (const s of [-1, 1]) { line(ctx, s * 100, -90, s * 130, -120, 8, '#ff8a3d'); line(ctx, s * 120, -60, s * 160, -70, 8, '#ff8a3d'); }
    ctx.restore(); noStamp(ctx, 780, 820, 165, clamp(pop(t, cR + .15))); label(ctx, "don't rub", 780, 1060, 54, '#e8352e', clamp(pr)); }
} });
// 9 — fully awake? warm drink + chocolate. No alcohol
SHOTS.push({ start: L(5), end: L(6), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 560, 840, 1.05, 2);
  room(ctx, cam, t, { chairX: 420 });
  applyCam(ctx, cam, 1);
  const r = granChair(ctx, 420, t, { g: { hat: 'beanie', hatCol: '#2fb3a1', face: { eyes: t > c_(5, 'awake', 21.59) ? 'normal' : 'squint', mouth: 'smile', look: [.5, .1] }, arms: { L: { ik: [-.05, -.44] }, R: { ik: [.08, -.44] } } } });
  mug(ctx, r.hands[0] + 10, r.hands[1] - 10, 70, t);
  const cC = c_(5, 'chocolate', 23.29), ch = ease(clamp((t - cC + .2) / .5));
  const b = C(BEN, { x: 900, y: GY + 20, s: 640, legs: POSE.idle.legs, arms: { L: { ik: [-.35, -.5] }, R: [.3, -.1] }, face: { eyes: 'happy', mouth: 'smile', look: [-.7, .1] } }); drawStick(ctx, b);
  choc(ctx, lerp(760, 560, ch), lerp(900, 760, ch), 90, -.2);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  label(ctx, 'fully awake?', 600, 240, 56, '#16a2a0', clamp(pop(t, c_(5, 'fully', 21.34) - .1)));
  label(ctx, 'chocolate', 760, 340, 54, '#7a4a2a', clamp(pop(t, cC - .1)));
  const pn = pop(t, c_(5, 'no', 24.16) - .1); if (pn > 0) { ctx.save(); ctx.translate(900, 560); ctx.scale(pn, pn); circle(ctx, 0, 0, 110); fillStroke(ctx, '#ffffff', 8); path(ctx, [[-22, -80], [22, -80], [22, -40], [40, -10], [40, 70], [-40, 70], [-40, -10], [-22, -40]]); fillStroke(ctx, '#3fa35b', 6); rrect(ctx, -30, 0, 60, 40, 6); fillStroke(ctx, '#ffd23a', 4); ctx.restore(); noStamp(ctx, 900, 560, 104, clamp(pop(t, c_(5, 'alcohol', 24.39) - .05))); }
  TR(ctx, t);
} });
// 10 — keep her talking, stay with her until help arrives
SHOTS.push({ start: L(6), end: L(7), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 600, 820, 1.0, 2), cH = c_(6, 'help', 27.7);
  room(ctx, cam, t, { chairX: 420, siren: clamp((t - cH + .2) / .4) });
  applyCam(ctx, cam, 1);
  granChair(ctx, 420, t, { g: { hat: 'beanie', hatCol: '#2fb3a1', face: { eyes: 'happy', mouth: Math.sin(t * 7) > .3 ? 'o' : 'smile', look: [.6, .1] } } });
  drawStick(ctx, C(BEN, { x: 760, y: GY + .21 * 600, s: 600, shadow: false, legs: { L: [1.45, -2.55], R: [1.45, -2.55] }, arms: { L: { ik: [-.3, -.35] }, R: [.4, -.3] }, face: { eyes: 'happy', mouth: Math.sin(t * 9) > 0 ? 'grin' : 'smile', look: [-.7, -.1] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const b1 = pop(t, c_(6, 'talking', 26.05) - .1), b2 = pop(t, c_(6, 'talking', 26.05) + .4);
  if (b1 > 0) { ctx.save(); ctx.translate(520, 450); ctx.scale(b1, b1); rrect(ctx, -110, -60, 220, 120, 50); fillStroke(ctx, '#ffffff', 7); for (let i = 0; i < 3; i++) { circle(ctx, -50 + i * 50, 0, 14 + 4 * Math.max(0, Math.sin(t * 8 - i))); ctx.fillStyle = INK; ctx.fill(); } ctx.restore(); }
  if (b2 > 0) { ctx.save(); ctx.translate(860, 800); ctx.scale(b2, b2); rrect(ctx, -110, -60, 220, 120, 50); fillStroke(ctx, '#ffffff', 7); text(ctx, 'ha!', 0, 6, 64, '#ff8a3d'); ctx.restore(); }
  label(ctx, 'keep her talking', 620, 230, 54, '#16a2a0', clamp(b1));
  label(ctx, 'stay with her', 620, 320, 54, '#16a2a0', clamp(pop(t, c_(6, 'stay', 26.86) - .1)));
  TR(ctx, t);
} });
// 11 — payoff: knock on an older neighbour's door this winter
SHOTS.push({ start: L(7), end: window.END, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 300, 1000, 1.1, 2), cK = c_(7, 'knock', 30.71), open = ease(clamp((t - cK - .6) / .4));
  street(ctx, cam, t, { lamp: false, bus: false });
  applyCam(ctx, cam, 1);
  const dx0 = -20, dw = 200, dtop = GY - 600; rrect(ctx, dx0 - 24, dtop - 24, dw + 48, GY - dtop + 24, 12); fillStroke(ctx, '#f4efe6', 8); ctx.fillStyle = '#3a2a3a'; ctx.fillRect(dx0, dtop, dw, GY - dtop);
  if (open > 0) { ctx.save(); ctx.globalAlpha = open; drawStick(ctx, C(NEIGH, { x: 80, y: GY - 10, s: 560, legs: POSE.idle.legs, arms: { L: [.3, -.1], R: [2.4 + Math.sin(t * 8) * .3, .4] }, face: { eyes: 'happy', mouth: 'grin', look: [.6, 0] } })); ctx.restore(); }
  { const dwp = dw * (1 - open * .8); rrect(ctx, dx0 + dw - dwp, dtop, dwp, GY - dtop, 6); fillStroke(ctx, '#2f9e8f', 7); if (dwp > 60) { circle(ctx, dx0 + dw - dwp + 30, dtop + 320, 10); ctx.fillStyle = '#ffd23a'; ctx.fill(); rrect(ctx, dx0 + dw - dwp * .5 - 30, dtop + 60, 60, 70, 10); fillStroke(ctx, '#bfe6ff', 6); } }
  const knock = t > cK - .1 && t < cK + .6 ? Math.max(0, Math.sin((t - cK) * 30)) : 0;
  drawStick(ctx, C(BEN, { x: 470, y: GY + 20, s: 640, legs: POSE.idle.legs, arms: open > 0 ? { L: [.3, -.1], R: [2.4 + Math.sin(t * 9) * .3, .4] } : { L: { ik: [-.42 - knock * .05, -.62] }, R: [.3, -.1] }, face: { eyes: 'happy', mouth: 'smile', look: [-.8, 0] } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0); snowfall(ctx, t, 60);
  const pk = pop(t, cK - .05); if (pk > 0 && t < cK + 1.2) { ctx.save(); ctx.globalAlpha = 1 - clamp((t - cK - .9) / .3); ctx.translate(330, 380); ctx.rotate(-.12); ctx.scale(pk, pk); text(ctx, 'knock knock', 0, 0, 64, '#ffd23a', INK, 12); text(ctx, 'knock knock', 0, 0, 64, '#ffd23a'); ctx.restore(); }
  for (let i = 0; i < 5; i++) { const k = (lt * .5 + i / 5) % 1; heart(ctx, 160 + i * 190, 1250 - k * 800, 24, ['#ff5fa8', '#2f7fe0', '#ffd23a'][i % 3], (1 - k) * .9 * open); }
  const sp = pop(t, c_(7, 'winter', 31.6) - .2); if (sp > 0) { ctx.save(); ctx.translate(540, 1620); ctx.scale(sp, sp); rrect(ctx, -300, -64, 600, 128, 64); fillStroke(ctx, '#2f7fe0', 8); text(ctx, '❄', -220, 4, 64, '#ffffff'); text(ctx, 'check on them', 40, 4, 50, '#fff'); ctx.restore(); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: "GRAN'S SHAKING.", l2: 'IS SHE JUST COLD?', col: '#3d8fd1', c2: '#ffffff' };
