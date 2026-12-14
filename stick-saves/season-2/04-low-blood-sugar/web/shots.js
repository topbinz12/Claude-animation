// ---------- S2E4: low blood sugar (supermarket, son hero, Ep 1 scream, "most people get this wrong: diet drinks") ----------
const L = LINE, LE = LINE_END;
const DAD = { cols: ['#c2662d', '#e39a5c'], hat: 'tuft', hatCol: '#6d6d78', stache: true, stacheCol: '#6d6d78', belt: false };
const PAL2 = { cols: ['#ffd23a', '#ffd23a'], hat: 'cap', hatCol: '#e8352e', belt: false };
const STEPS = [['1', 'sit + sugar', '#ff8a3d'], ['2', 'more + snack', '#2fb3a1'], ['3', 'no better? call', '#e8352e']];
const FY = 1000, GY = 1340;                 // shelf line; where feet touch the floor in front of it
const T_GRAB = 1.4, T_SCREAM = 2.45;
const shop = (ctx, cam, t, o = {}) => drawSupermarket(ctx, cam, t, Object.assign({ floor: FY }, o));
const phoneProp = (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0], h[1]); c.rotate(-.2); rrect(c, -.035, -.07, .07, .13, .015); fillStroke(c, '#23232b', .012); rrect(c, -.025, -.055, .05, .09, .008); c.fillStyle = '#8fd0ff'; c.fill(); c.restore(); } };

// Dad sitting on the floor, back against the shelf. x = centre, returns the rig
function dadSit(ctx, x, s, o = {}) {
  const jit = o.shake ? Math.sin((o.t || 0) * 38) * .012 * o.shake : 0;
  ellipse(ctx, x, GY - 8, .32 * s, .04 * s); ctx.fillStyle = 'rgba(30,20,40,.2)'; ctx.fill();
  const d = C(DAD, Object.assign({ x: x + jit * s, y: GY + .2 * s, s, shadow: false, legs: { L: [2.05, -2.45], R: [2.05, -2.45] }, arms: { L: [.25, -.4], R: [.25, -.4] },
    face: { eyes: 'normal', mouth: 'flat' } }, o.rig || {}));
  drawStick(ctx, d); return d;
}
function sonKneel(ctx, x, s, o = {}) {
  const k = C(SON, Object.assign({ x, y: GY + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] } }, o));
  ellipse(ctx, x, GY - 6, .26 * s, .035 * s); ctx.fillStyle = 'rgba(30,20,40,.2)'; ctx.fill(); drawStick(ctx, k); return k;
}
function sugarMeter(ctx, x, y, h, lvl, a = 1) {     // vertical gauge: lvl 0..1
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const w = 86;
  rrect(ctx, x - w / 2, y - h, w, h, 30); fillStroke(ctx, '#ffffff', 7);
  const col = lvl < .3 ? '#e8352e' : lvl < .6 ? '#ffd23a' : '#3fb35b', fh = Math.max(20, (h - 20) * lvl);
  rrect(ctx, x - w / 2 + 10, y - 10 - fh, w - 20, fh, 20); ctx.fillStyle = col; ctx.fill();
  text(ctx, 'SUGAR', x, y + 44, 34, '#fff', INK, 7); if (lvl < .3) text(ctx, 'LOW', x, y - h - 40, 44, '#e8352e', INK, 0);
  ctx.restore();
}
function noIcon(ctx, x, y, r, p, draw) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); circle(ctx, 0, 0, r); fillStroke(ctx, '#ffffff', 7); draw(ctx); ctx.restore(); noStamp(ctx, x, y, r * .95, clamp(p), -.3); }

const SHOTS = [];
// 1 — the aisle: Dad pushes the trolley, son on his phone. Dad gets shaky, sweaty, confused
SHOTS.push({ start: 0, end: T_GRAB, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 600, 1080, 1.15 + lt * .05, 3);
  shop(ctx, cam, t);
  applyCam(ctx, cam, 1);
  const wob = ease(inv(.55, 1.2, lt)), dx = 470 + lt * 90 * (1 - wob * .7);
  drawStick(ctx, C(SON, { x: 200 + lt * 40, y: GY + 30, s: 560, legs: walkLegs(t, 8, .35), arms: { L: [.3, -.2], R: { ik: [.08, -.6], bend: -1 } }, prop: phoneProp, face: { eyes: 'normal', mouth: 'smile', look: [.3, .8] } }));
  trolley(ctx, dx + 260, GY, 380);
  const jit = Math.sin(t * 40) * 5 * wob;
  drawStick(ctx, C(DAD, { x: dx + jit, y: GY, s: 620, lean: Math.sin(t * 3) * .08 * wob, legs: wob > .3 ? POSE.idle.legs : walkLegs(t, 8, .4),
    arms: { L: { ik: loc({ x: dx, y: GY, s: 620 }, dx + 150, GY - 400) }, R: { ik: loc({ x: dx, y: GY, s: 620 }, dx + 150, GY - 400) } },
    face: wob > .3 ? { eyes: 'spiral', mouth: 'o', browAng: .3 } : { eyes: 'normal', mouth: 'smile' }, t, headTilt: Math.sin(t * 4) * .1 * wob }));
  for (let i = 0; i < 3; i++) if (wob > .2) sweat(ctx, dx + [-80, 90, 40][i], GY - .9 * 620 + ((lt * 1.4 + i * .33) % 1) * 60, 18, wob);
  if (wob > .4) { ctx.save(); ctx.globalAlpha = wob; for (let i = 0; i < 2; i++) text(ctx, '?', dx - 60 + i * 120, GY - 680 - Math.sin(t * 6 + i) * 14, 70, '#ffffff', INK, 10); ctx.restore(); }
} });
// 2 — he grabs the shelf, cans tumble, he slides down to the floor
SHOTS.push({ start: T_GRAB, end: T_SCREAM, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 470, 1130, 1.3, 4);
  shop(ctx, cam, t);
  applyCam(ctx, cam, 1);
  const sl = ease(inv(.3, .85, lt)), x = 470;
  // falling cans
  for (let i = 0; i < 4; i++) { const ft = Math.max(0, lt - .1 - i * .07), yy = Math.min(GY - 10, 640 + 2600 * ft * ft), bx = 600 + i * 60 + ft * 120 * (i % 2 ? 1 : -1);
    ctx.save(); ctx.translate(bx, yy); ctx.rotate(ft * (6 + i)); sCan(ctx, 0, 40, 84, ['#e8352e', '#2f7fe0', '#ffd23a', '#3fa35b'][i]); ctx.restore(); }
  if (sl < 1) {
    const st = C(DAD, { x: x + Math.sin(t * 40) * 5, y: GY, s: 620, lean: .05 + sl * .1, legs: { L: [.2 + sl * 1.6, -sl * 2.2], R: [.2 + sl * 1.6, -sl * 2.2] },
      arms: { L: [.4, -.3], R: { ik: loc({ x, y: GY, s: 620 }, 650, 640 + sl * 300) } }, face: { eyes: 'spiral', mouth: 'o', browAng: .3 }, t });
    st.y = lerp(GY, GY + .2 * 620, sl * sl); drawStick(ctx, st);
  } else dadSit(ctx, x, 620, { t, shake: 1, rig: { face: { eyes: 'spiral', mouth: 'o' }, arms: { L: [.3, -.3], R: [.6, -.5] } } });
  for (let i = 0; i < 2; i++) sweat(ctx, x + [-80, 80][i], GY - .8 * 620 + sl * 120 + ((lt * 1.4 + i * .5) % 1) * 50, 18, 1);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
} });
// 3 — son's NOOOO (Ep 1 scream), the phone flies
SHOTS.push({ start: T_SCREAM, end: L(0), tr: 'cut', draw(ctx, lt, t) {
  screamShot(ctx, lt, t, { who: SON, bg: (c, cam) => shop(c, cam, t), burstA: '#ff4a3d', burstB: '#ffd23a',
    drop: (c, lt) => { const ft = Math.max(0, lt - .04); const px = 760 + ft * 260, py = 1150 - 900 * ft + 2600 * ft * ft; if (py < 2000) { c.save(); c.translate(px, py); c.rotate(ft * 9); rrect(c, -40, -80, 80, 160, 16); fillStroke(c, '#23232b', 8); c.restore(); } } });
} });
// 4 — "Sweaty, shaky, confused, and he has diabetes? His sugar is crashing."
SHOTS.push({ start: L(0), end: L(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 470, 1150, 1.45, 2);
  softDraw(ctx, c => shop(c, cam, t), 5, .05);
  applyCam(ctx, cam, 1);
  const x = 470; dadSit(ctx, x, 620, { t, shake: 1, rig: { face: { eyes: 'spiral', mouth: 'o', browAng: .3 }, arms: { L: [.3, -.3], R: [.3, -.3] } } });
  for (let i = 0; i < 3; i++) sweat(ctx, x + [-90, 95, 20][i], GY - .62 * 620 + ((lt * 1.3 + i * .33) % 1) * 50, 20, 1);
  const cD = cueIn(0, 'diabetes', L(0) + 2), bd = pop(t, cD - .1);
  if (bd > 0) { const wx = x - .27 * 620 + .2 * 620, wy = GY + .2 * 620 - .32 * 620; circle(ctx, wx, wy, 26 * bd); fillStroke(ctx, '#e8352e', 6); text(ctx, '+', wx, wy + 2, 40 * bd, '#fff'); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cs = [['sweaty', 'sweaty', 250, 440, '#2f7fe0'], ['shaky', 'shaky', 830, 520, '#ff8a3d'], ['confused', 'confused', 300, 640, '#7a4bc4']];
  for (const [w, s, lx, ly, col] of cs) label(ctx, s, lx, ly, 54, col, clamp(pop(t, cueIn(0, w, L(0)) - .05)));
  label(ctx, '+ diabetes', 760, 300, 54, '#e8352e', clamp(pop(t, cD - .05)));
  const cS = cueIn(0, 'sugar', L(0) + 3), ma = pop(t, cS - .3), lvl = lerp(.7, .12, ease(inv(cS, cS + .9, t)));
  sugarMeter(ctx, 960, 1180, 380, lvl, clamp(ma));
} });
// 5 — sit him down; something sugary: juice, fizzy drink, sweets
SHOTS.push({ start: L(1), end: L(2), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 500, 1150, 1.3, 2);
  softDraw(ctx, c => shop(c, cam, t), 4, .03);
  applyCam(ctx, cam, 1);
  const up = ease(inv(.1, .8, lt)), x = 430;
  dadSit(ctx, x, 620, { t, shake: .6, rig: { lean: lerp(.35, 0, up), face: { eyes: 'normal', mouth: 'flat', browAng: .3 }, arms: { L: [.3, -.3], R: [.3, -.3] } } });
  const cR = cueIn(1, 'sugary', L(1) + 1.5), reach = ease(inv(cR - .2, cR + .3, t)) * (1 - ease(inv(cR + 1.8, cR + 2.4, t)));
  sonKneel(ctx, 720, 640, { face: { eyes: 'normal', mouth: 'smile', look: [-.7, .3], turn: -.3, browAng: .15 },
    arms: { L: { ik: loc({ x: 720, y: GY + 64, s: 640 }, lerp(x + 40, 760, reach), lerp(GY - 300, 560, reach)) }, R: { ik: loc({ x: 720, y: GY + 64, s: 640 }, x + 120, GY - 260) } } });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 0, t - L(1), 1, 'tags', 200);
  const items = [['juice', 'juice', juiceBox, 250], ['fizzy', 'fizzy drink', (c, x, y, s) => sCan(c, x, y, s, '#e8352e'), 540], ['sweets', 'sweets', sweetsBag, 830]];
  for (const [w, lab, fn, ix] of items) { const c0 = cueIn(1, w, L(1) + 2.5), p = pop(t, c0 - .15); if (p <= 0) continue;
    const fly = ease(clamp((t - c0 + .15) / .35)), sx = lerp(760, ix, fly), sy = lerp(900, 540, fly) - Math.sin(Math.PI * fly) * 160;
    ctx.save(); ctx.translate(sx, sy); ctx.scale(p, p); circle(ctx, 0, -60, 100); fillStroke(ctx, '#fff7e0', 7); fn(ctx, 0, 10, 125); ctx.restore();
    label(ctx, lab, ix, 630, 44, '#ff8a3d', clamp(p) * fly); }
} });
// 6 — MOST PEOPLE GET THIS WRONG: diet drinks won't help, zero sugar
SHOTS.push({ start: L(2), end: L(3), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 540, y: 960, z: 1, r: 0 }; shop(c, cm, t); }, 9);
  const bp = pop(lt, 0, .3), sh = Math.sin(lt * 30) * 6 * Math.exp(-lt * 3);
  if (bp > 0) { ctx.save(); ctx.translate(540 + sh, 300); ctx.rotate(-.03); ctx.scale(bp, bp); rrect(ctx, -470, -90, 940, 180, 30); fillStroke(ctx, '#e8352e', 8);
    text(ctx, 'MOST PEOPLE', 0, -28, 74, '#fff', INK, 9); text(ctx, 'GET THIS WRONG', 0, 52, 62, '#ffd23a', INK, 9); ctx.restore(); }
  const cD = cueIn(2, 'diet', L(2) + 1.6), cW = cueIn(2, 'wont', L(2) + 2.3), cZ = cueIn(2, 'zero', L(2) + 3.2);
  const a1 = pop(t, cD - .15), a2 = pop(t, cZ + .25);
  if (a1 > 0) { ctx.save(); ctx.translate(300, 880); ctx.scale(a1, a1); sCan(ctx, 0, 220, 420, '#dfe4ec', 'DIET'); ctx.restore(); }
  noStamp(ctx, 300, 760, 220, pop(t, cW - .05), -.25);
  label(ctx, '0 g sugar', 300, 1200, 56, '#55607a', clamp(pop(t, cZ)));
  if (a2 > 0) { ctx.save(); ctx.translate(780, 880); ctx.scale(a2, a2); sCan(ctx, 0, 220, 420, '#e8352e', 'FIZZ'); ctx.restore(); badge(ctx, 900, 600, 70 * clamp(a2), 'check'); label(ctx, 'real sugar', 780, 1200, 56, '#3fb35b', clamp(a2)); }
} });
// 7 — getting better: more sugary food, then a snack like a sandwich
SHOTS.push({ start: L(3), end: L(4), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 1150, 1.3, 2);
  shop(ctx, cam, t);
  applyCam(ctx, cam, 1);
  const x = 430, cM = cueIn(3, 'more', L(3) + 1.1), cS = cueIn(3, 'sandwich', L(3) + 3.1), hand = ease(inv(cS - .4, cS + .1, t));
  dadSit(ctx, x, 620, { rig: { face: { eyes: lt > .8 ? 'happy' : 'normal', mouth: 'smile' }, arms: { L: [.3, -.3], R: { ik: [.24, -.6], bend: -1 } },
    prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0] - .01, h[1]); c.rotate(-.8); c.scale(1 / 620, 1 / 620); sCan(c, 0, 50, 90, '#e8352e'); c.restore(); } } } });
  sonKneel(ctx, 730, 640, { face: { eyes: 'happy', mouth: 'smile', turn: -.3 }, arms: { L: { ik: loc({ x: 730, y: GY + 64, s: 640 }, lerp(660, x + 150, hand), GY - 330) }, R: [.3, -.3] },
    prop: (c, k, h) => { if (k === 'L' && t > cS - .6) { c.save(); c.translate(h[0], h[1] - .02); c.scale(1 / 640, 1 / 640); sandwich(c, 0, 0, 120, -.2); c.restore(); } } });
  if (t > cM - .1) { const p = pop(t, cM - .1); ctx.save(); ctx.translate(x - 230, GY - 60); ctx.scale(p, p); sweetsBag(ctx, 0, 0, 150); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 1, t - L(3), 1, 'tags', 230);
  sugarMeter(ctx, 960, 1180, 380, lerp(.15, .8, ease(inv(L(3), L(3) + 2.5, t))), 1);
  label(ctx, 'more sugar', 300, 470, 52, '#ff8a3d', clamp(pop(t, cM)));
  label(ctx, 'then a snack', 700, 560, 52, '#2fb3a1', clamp(pop(t, cueIn(3, 'snack', L(3) + 2.4))));
} });
// 8 — not improving? call
SHOTS.push({ start: L(4), end: L(5), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 540, 1130, 1.15, 2);
  softDraw(ctx, c => shop(c, cam, t), 5, .06);
  applyCam(ctx, cam, 1);
  dadSit(ctx, 330, 620, { t, shake: .8, rig: { face: { eyes: 'spiral', mouth: 'o', browAng: .3 } } });
  for (let i = 0; i < 2; i++) sweat(ctx, 330 + [-90, 90][i], GY - .62 * 620 + ((lt * 1.3 + i * .5) % 1) * 50, 20, 1);
  drawStick(ctx, C(SON, { x: 740, y: GY + 20, s: 680, face: { eyes: 'normal', mouth: Math.sin(t * 14) > 0 ? 'o' : 'flat', browAng: .25, look: [-.5, .2] }, arms: { L: [.4, -.4], R: { ik: [.13, -.74], bend: -1 } }, prop: phoneProp }));
  for (let i = 0; i < 3; i++) { const k = (lt * 1.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(740 + .13 * 680, GY + 20 - .74 * 680, 40 + k * 90, -1.1, .2); ctx.lineWidth = 8; ctx.strokeStyle = '#2fb3a1'; ctx.stroke(); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 2, t - L(4), 1, 'tags', 230);
  sugarMeter(ctx, 120, 1480, 300, .15, 1);
  label(ctx, 'no better?', 540, 560, 58, '#e8352e', clamp(pop(t, L(4) + .05)));
  const cC = cueIn(4, 'call', L(4) + 1); const nums = [['911', 'US'], ['999', 'UK'], ['112', 'EU']];
  nums.forEach(([n, r], i) => { const p = pop(t, cC + i * .12); if (p <= 0) return; ctx.save(); ctx.translate(300 + i * 240, 1620); ctx.scale(p, p); rrect(ctx, -100, -60, 200, 120, 30); fillStroke(ctx, '#e8352e', 7); text(ctx, n, 0, -8, 58, '#fff'); text(ctx, r, 0, 38, 28, '#ffd9d6'); ctx.restore(); });
} });
// 9 — passes out: nothing in his mouth. recovery position, call
SHOTS.push({ start: L(5), end: L(6), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 520, 1180, 1.2, 1.5);
  softDraw(ctx, c => shop(c, cam, t), 5, .1);
  applyCam(ctx, cam, 1);
  const s = 600, fx = 720, y = GY - .17 * s;
  ellipse(ctx, fx - .35 * s, GY + 2, .6 * s, .05 * s); ctx.fillStyle = 'rgba(30,20,40,.25)'; ctx.fill();
  drawStick(ctx, C(DAD, { x: fx, y, s, lean: -Math.PI / 2, shadow: false, headTilt: -.2, face: { eyes: 'x', mouth: 'flat' }, legs: { L: [.15, -.05], R: [.95, -1.7] }, arms: { L: { ik: [-.08, -.86] }, R: [1.3, -.4] } }));
  sonKneel(ctx, 880, 640, { face: { eyes: 'wide', mouth: 'flat', look: [-.8, .5], browAng: .3 }, arms: { L: [.3, -.3], R: [.3, -.3] } });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  redVig(ctx, .45 + .15 * Math.sin(t * 6));
  label(ctx, 'passed out', 540, 330, 62, '#e8352e', clamp(pop(t, cueIn(5, 'passes', L(5) + .3))));
  const cF = cueIn(5, 'food', L(5) + 1.7), cDk = cueIn(5, 'drink', L(5) + 2.2);
  noIcon(ctx, 330, 560, 110, pop(t, cF - .1), c => sandwich(c, 0, 10, 130));
  noIcon(ctx, 750, 560, 110, pop(t, cDk - .1), c => sCan(c, 0, 55, 120, '#e8352e'));
  label(ctx, 'recovery position + call', 540, 1560, 46, '#2f7fe0', clamp(pop(t, cueIn(5, 'mouth', L(5) + 2.8))));
} });
// 10 — payoff: Dad laughing with his sandwich; the friend who always has sweets pops in
SHOTS.push({ start: L(6), end: window.END, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 540, 1100, 1.08 - lt * .02, 3);
  shop(ctx, cam, t);
  applyCam(ctx, cam, 1);
  const cF = cueIn(6, 'friend', L(6) + .6), fin = easeOut(clamp((t - cF + .1) / .45));
  trolley(ctx, 160, GY, 380, -1);
  drawStick(ctx, C(DAD, { x: 350, y: GY, s: 640, bob: -Math.abs(Math.sin(t * 7)) * .015, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [2.4, .4], R: { ik: [.1, -.64], bend: -1 } },
    prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0], h[1] - .02); c.scale(1 / 640, 1 / 640); sandwich(c, 0, 0, 110, -.4); c.restore(); } } }));
  drawStick(ctx, C(SON, { x: 640, y: GY + 10, s: 620, face: { eyes: 'happy', mouth: 'smile', turn: -.2 }, arms: { L: [.4, -.3], R: [2.5, .3] } }));
  if (fin > 0) drawStick(ctx, C(PAL2, { x: lerp(1300, 900, fin), y: GY, s: 620, lean: (1 - fin) * -.3, face: { eyes: 'happy', eyesR: 'happy', mouth: 'grin' }, arms: { L: { ik: [-.25, -.62] }, R: [2.3, .3] },
    prop: (c, k, h) => { if (k === 'L') { c.save(); c.translate(h[0], h[1]); c.scale(1 / 620, 1 / 620); sweetsBag(c, 0, 60, 150); c.restore(); } } }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const R = rng(7); for (let i = 0; i < 34; i++) { const x = R() * 1080, sp = 180 + R() * 260, y = ((lt * sp + R() * 1900) % 1900) - 100; circle(ctx, x, y, 12 + R() * 6); fillStroke(ctx, PROD_COLS[i % 8], 4); }
  const cs = cueIn(6, 'send', L(6)), sp = pop(t, cs);
  if (sp > 0) { ctx.save(); ctx.translate(540, 1620); ctx.scale(sp, sp); rrect(ctx, -170, -60, 340, 120, 60); fillStroke(ctx, '#2f7fe0', 7); path(ctx, [[-120, -12], [-60, -12], [-60, -38], [-10, 0], [-60, 38], [-60, 12], [-120, 12]]); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, 'send', 70, 4, 52, '#fff'); ctx.restore(); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: "DAD'S ACTING WEIRD.", l2: "WHAT'S WRONG?", col: '#3fa35b', c2: '#ffd23a' };
