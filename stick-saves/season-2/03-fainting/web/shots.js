// ---------- S2E3: fainting (festival, slow-mo fall, stranger hero Sam, no scream, 30-second stat) ----------
const L = LINE, LE = LINE_END;
const MIA = { cols: ['#e0392f', '#e0392f'], hat: 'bandana', hatCol: '#ffd23a', dotCol: '#e0392f', belt: false };
const SAM = { cols: ['#f2b52a', '#f2b52a'], hat: 'beanie', hatCol: '#2a3f8f', belt: false };
const STEPS = [['1', 'shake + ask', '#2f7fe0'], ['2', 'help + airway', '#ff5fa8'], ['3', 'breathing?', '#2fb3a1'], ['4', 'legs up', '#f2b52a']];
const FY = 1000, GY = 1230;               // festival ground line; ground contact for the close-ups
const T_SLOW = 1.0, T_DOWN = 2.55;        // slow-mo starts; she lands
const fest = (ctx, cam, t, o = {}) => drawFestival(ctx, cam, t, Object.assign({ floor: FY }, o));

// Mia lying on her back, head left. x = hip point, returns key points
function miaLying(ctx, x, s, o = {}) {
  const y = GY - .19 * s, fx = x + .3 * s;          // origin at the feet end (rig rotates around the feet)
  ellipse(ctx, x - .25 * s, GY + 2, .55 * s, .05 * s); ctx.fillStyle = 'rgba(30,20,40,.25)'; ctx.fill();
  const legUp = o.legUp || 0;
  const m = C(MIA, { x: fx, y, s, lean: -Math.PI / 2, shadow: false, headTilt: o.tilt || 0,
    face: o.face || { eyes: 'x', mouth: 'flat' }, legs: { L: [-legUp + .04, 0], R: [legUp + .04, 0] }, arms: o.arms || { L: [.25, -.1], R: [.25, -.1] } });
  drawStick(ctx, m);
  const head = [fx - .765 * s, y], chin = [fx - .6 * s, y - .06 * s], fore = [fx - .9 * s, y - .1 * s];
  return { m, head, chin, fore, fx, y, shL: [fx - .535 * s, y - .1 * s], chest: [fx - .45 * s, y - .125 * s], feet: [fx - .3 * s + .31 * s * Math.cos(legUp), y - .31 * s * Math.sin(legUp)] };
}
function samKneel(ctx, x, gy, s, o = {}) {
  const k = C(SAM, Object.assign({ x, y: gy + .1 * s, s, shadow: false, legs: { L: [.9, -1.8], R: [.9, -1.8] } }, o));
  ellipse(ctx, x, gy, .28 * s, .04 * s); ctx.fillStyle = 'rgba(30,20,40,.25)'; ctx.fill();
  drawStick(ctx, k); return k;
}
function bubble(ctx, x, y, w, str, size, col = '#ffffff', txt = INK, p = 1, tail = -1) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
  path(ctx, [[tail * w * .2, 40], [tail * w * .32, 110], [tail * w * .05, 46]]); fillStroke(ctx, col, 7);
  rrect(ctx, -w / 2, -60, w, 120, 50); fillStroke(ctx, col, 7); rrect(ctx, tail * w * .2 - 30, 20, 60, 30, 8); ctx.fillStyle = col; ctx.fill();
  text(ctx, str, 0, 4, size, txt); ctx.restore();
}
function stopwatch(ctx, x, y, r, p, label1, label2, col = '#2fb3a1') {
  circle(ctx, x, y - r * 1.08, r * .14); fillStroke(ctx, '#ffffff', r * .06);
  circle(ctx, x, y, r); fillStroke(ctx, '#ffffff', r * .08);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * .8, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); ctx.closePath(); ctx.fillStyle = col; ctx.globalAlpha = .35; ctx.fill(); ctx.globalAlpha = 1;
  text(ctx, label1, x, y - r * .08, r * .55, INK); if (label2) text(ctx, label2, x, y + r * .42, r * .24, '#55607a');
}

function ccwArrow(ctx, x, y, r, a0, a1, col, a = 1) {   // counter-clockwise arc from a0 to a1 (a1 < a0)
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, r, a0, a1, true); ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.stroke();
  const ex = x + Math.cos(a1) * r, ey = y + Math.sin(a1) * r, ta = a1 - Math.PI / 2;
  path(ctx, [[ex + Math.cos(ta) * 44, ey + Math.sin(ta) * 44], [ex + Math.cos(ta + 2.3) * 32, ey + Math.sin(ta + 2.3) * 32], [ex + Math.cos(ta - 2.3) * 32, ey + Math.sin(ta - 2.3) * 32]]); fillStroke(ctx, col, 8);
  ctx.restore();
}
const SHOTS = [];
// 1 — the festival: crowd bouncing, Mia dancing... then she sways
SHOTS.push({ start: 0, end: T_SLOW, tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 540, 900, 1.1, 4);
  fest(ctx, cam, t);
  applyCam(ctx, cam, 1);
  const beat = t * 124 / 60, b = Math.abs(Math.sin(beat * Math.PI)), dizzy = ease(inv(.45, .95, lt));
  drawStick(ctx, C(SAM, { x: 800, y: 1330, s: 620, bob: -b * .03, arms: { L: [2.6, .3], R: [2.6, .3] }, legs: POSE.idle.legs, face: { eyes: 'happy', mouth: 'grin' } }));
  drawStick(ctx, C(MIA, { x: 340, y: 1280 + Math.sin(t * 5) * 6 * dizzy, s: 600, bob: -b * .03 * (1 - dizzy), lean: Math.sin(t * 4) * .1 * dizzy,
    arms: { L: [lerp(2.6, .4, dizzy), .3], R: dizzy > .4 ? { ik: [.05, -.95] } : [2.6, .3] }, headTilt: Math.sin(t * 5) * .15 * dizzy,
    face: dizzy > .4 ? { eyes: 'spiral', mouth: 'o' } : { eyes: 'happy', mouth: 'grin' }, t }));
  if (dizzy > 0) for (let i = 0; i < 3; i++) { const a = t * 3 + i * 2.1; star5(ctx, 340 + Math.cos(a) * 110, 1280 - .98 * 600 + Math.sin(a) * 30, 18, a, '#ffe14d'); }
} });
// 2 — slow motion: she tips back and falls. Colour drains, ghost trail, a gasp
SHOTS.push({ start: T_SLOW, end: T_DOWN + .55, tr: 'cut', draw(ctx, lt, t) {
  const sl = T_SLOW + lt * .25;                                  // slowed clock for the world
  const k = ease(clamp(lt / (T_DOWN - T_SLOW))), land = lt > T_DOWN - T_SLOW;
  const cam = { x: lerp(440, 300, k), y: lerp(900, 1020, k), z: 1.22 + lt * .1, r: -.03 * k };
  softDraw(ctx, c => fest(c, cam, sl, { beat: sl * 124 / 60 * .25, crowd: .3 }), 4, .05);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(SAM, { x: 820, y: 1330, s: 620, arms: k > .6 ? { L: [.6, -.4], R: [.6, -.4] } : { L: [2.6, .3], R: [2.6, .3] }, legs: POSE.idle.legs, face: k > .6 ? { eyes: 'wide', mouth: 'o', look: [-.8, .3] } : { eyes: 'happy', mouth: 'grin' } }));
  const fall = a => C(MIA, { x: 340 + a * 260, y: 1280, s: 600, lean: -a * 1.45, arms: { L: [lerp(.4, 2.2, a), .3], R: [lerp(.4, 2.4, a), .2] }, legs: { L: [.1 + a * .3, -.05], R: [.1 + a * .3, -.05] }, headTilt: -a * .3, face: { eyes: a > .5 ? 'x' : 'spiral', mouth: 'o' }, t: sl, shadow: false });
  for (let g = 3; g >= 1; g--) { const a = ease(clamp((lt - g * .12) / (T_DOWN - T_SLOW))); if (a <= 0 || land) continue; ctx.save(); ctx.globalAlpha = .12 * (4 - g); drawStick(ctx, fall(a)); ctx.restore(); }
  drawStick(ctx, fall(k));
  desat(ctx, .65 * k);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sp = kf(lt, [[.05, 0], [.25, 1, backOut]]); if (sp > 0 && !land) label(ctx, 'slow-mo', 540, 330, 44, '#4a2f9e', clamp(sp) * .9);
  if (land) { const q = clamp((lt - (T_DOWN - T_SLOW)) / .3); flash(ctx, '#ffffff', .5 * (1 - q)); }
} });
// 3 — "Stay calm. Most people wake up within 30 seconds." Sam kneels beside her
SHOTS.push({ start: T_DOWN + .55, end: L(1), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 450, 990, 1.35, 2);
  softDraw(ctx, c => fest(c, cam, t, { crowd: .4 }), 5, .08);
  applyCam(ctx, cam, 1);
  samKneel(ctx, 500, GY - 50, 700, { face: { eyes: 'normal', mouth: 'flat', look: [0, .9], browAng: .25 }, headTilt: .12, arms: { L: [.5, -.6], R: [.5, -.6] } });
  miaLying(ctx, 560, 620);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const c30 = cueIn(0, 'thirty', L(0) + 2.4), a = pop(t, c30 - .3);
  if (a > 0) { ctx.save(); ctx.translate(250, 330); ctx.scale(a, a); stopwatch(ctx, 0, 0, 130, clamp((t - c30) / 2.5), '30', 'seconds', '#2fb3a1'); ctx.restore();
    label(ctx, 'usually wake up', 250, 530, 44, '#2fb3a1', clamp(a)); }
} });
// 4 — gently shake the shoulders, ask loudly
SHOTS.push({ start: L(1), end: L(2), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 420, 1020, 1.3, 2);
  softDraw(ctx, c => fest(c, cam, t, { crowd: .4 }), 6, .08);
  applyCam(ctx, cam, 1);
  const sh = Math.sin(t * 22) * 8 * clamp(lt * 3) * (lt < 2.2 ? 1 : 0);
  const k = samKneel(ctx, 500, GY - 50, 700, { face: { eyes: 'normal', mouth: lt > 1.8 ? 'scream' : 'flat', look: [0, .9], browAng: .2 }, headTilt: .1 });
  const r = miaLying(ctx, 560, 620);
  armOver(ctx, k, -1, r.shL[0] - 40 + sh, r.shL[1] - 20, 1, 1.25); armOver(ctx, k, 1, r.shL[0] + 60 + sh, r.shL[1] - 20, -1, 1.25);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 0, t - L(1), 1, 'side', 420);
  const ca = cueIn(1, 'are', L(1) + 2.2) - .1; bubble(ctx, 640, 330, 520, 'ARE YOU OK?!', 62, '#ffffff', INK, pop(t, ca), 1);
} });
// 5 — no answer: shout for help, then head back + chin lift (close-up)
SHOTS.push({ start: L(2), end: L(3), tr: 'cut', draw(ctx, lt, t) {
  const cT = cueIn(2, 'tilt', L(2) + 2) - .15, close = ease(inv(cT - .2, cT + .15, t));
  const cam = camAt(t, lerp(420, 330, close), lerp(1020, 1080, close), lerp(1.3, 1.8, close), 1.5);
  softDraw(ctx, c => fest(c, cam, t, { crowd: .4 }), 6, .08);
  applyCam(ctx, cam, 1);
  const tilt = ease(inv(cT, cT + .6, t)), shout = t < cT;
  const k = samKneel(ctx, lerp(500, 390, close), GY - 60, 700, { lean: -.3 * close, face: shout ? { eyes: 'wide', mouth: 'scream', turn: .4, look: [.8, -.3] } : { eyes: 'normal', mouth: 'flat', look: [-.4, .9] }, headTilt: shout ? -.1 : .12,
    arms: shout ? { L: { ik: [-.05, -.7] }, R: [2.4, .3] } : { L: [.5, -.6], R: [.5, -.6] } });
  const r = miaLying(ctx, 560, 620, { tilt: -.35 * tilt });
  if (!shout) { armOver(ctx, k, -1, r.fore[0], r.fore[1] + 15 * tilt, 1, 1.45); armOver(ctx, k, 1, r.chin[0], r.chin[1] - 18 * tilt, -1, 1.45);
    if (tilt > 0) { ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * tilt) * .9 + .1 * tilt; curvedArrow(ctx, r.head[0], r.head[1], 150, -2.2, -1.2, '#ff5fa8', 1); ctx.restore(); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 1, t - L(2), 1, 'side', 420);
  const cq = pop(t, L(2)); if (shout) { ctx.save(); ctx.globalAlpha = clamp(cq); text(ctx, '?', 300, 700, 150, '#ffffff', INK, 14); ctx.restore(); }
  const cH = cueIn(2, 'shout', L(2) + .8); if (shout) shoutBubble(ctx, 780, 330, 150, 'HELP!', clamp(pop(t, cH)), [700, 470]);
  if (!shout) { label(ctx, 'head back', 850, 330, 50, '#ff5fa8', clamp(pop(t, cT))); label(ctx, 'chin up', 850, 440, 50, '#ff5fa8', clamp(pop(t, cueIn(2, 'lift', cT + 1)))); }
} });
// 6 — check breathing for ten seconds: look, listen, feel
SHOTS.push({ start: L(3), end: L(4), tr: 'cut', draw(ctx, lt, t) {
  const cam = camAt(t, 450, 1040, 1.4, 1.5);
  softDraw(ctx, c => fest(c, cam, t, { crowd: .3 }), 7, .1);
  applyCam(ctx, cam, 1);
  samKneel(ctx, 675, 1220, 700, { lean: -.7, face: { eyes: 'normal', mouth: 'flat', look: [.9, .4], turn: .5, browAng: .2 }, headTilt: .35, arms: { L: [.3, -.3], R: [.6, -.5] } });
  const breath = Math.max(0, Math.sin(t * 2.4));
  const r = miaLying(ctx, 560, 620, { tilt: -.35 });
  ctx.save(); ctx.globalAlpha = breath; ctx.lineCap = 'round'; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(r.chest[0], r.chest[1] + 30, 70 + i * 34, -2.3, -.85); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#7dffd8'; ctx.stroke(); } ctx.restore();
  puff(ctx, r.chin[0] - 30, r.chin[1] - 30 - breath * 20, 18 + breath * 10, t, '#e8f4ff', 3, breath * .8);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 2, t - L(3), 1, 'side', 420);
  const a = pop(lt, 0); if (a > 0) { ctx.save(); ctx.translate(780, 330); ctx.scale(a, a); stopwatch(ctx, 0, 0, 130, clamp(lt / (L(4) - L(3))), String(Math.min(10, 1 + Math.floor(lt / (L(4) - L(3)) * 10))), 'seconds', '#2fb3a1'); ctx.restore(); }
} });
// 7 — breathing: keep her on her back, raise her legs (on the cooler)
SHOTS.push({ start: L(4), end: L(5), tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 545, 1010, 1.08, 2);
  softDraw(ctx, c => fest(c, cam, t, { crowd: .4 }), 5, .06);
  applyCam(ctx, cam, 1);
  const rT = cueIn(4, 'raise', L(4) + 1.8), up = ease(inv(rT - .2, rT + .4, t)), cx = lerp(1350, 700, ease(inv(rT + .3, rT + .8, t)));
  const kx = 940, kgy = GY + 10, ks = 640;
  samKneel(ctx, kx, kgy, ks, { face: { eyes: 'normal', mouth: 'smile', look: [-.8, .5], turn: -.4 }, arms: { L: [.3, -.2], R: [.3, -.2] } });
  cooler(ctx, cx, GY, 330);
  const r = miaLying(ctx, 520, 620, { legUp: up * .5, face: { eyes: 'normal', mouth: 'flat', blink: Math.max(0, Math.sin(t * 3)) * .8 } });
  const ko = { x: kx, y: kgy + .1 * ks, s: ks }; armOver(ctx, ko, -1, r.feet[0] + 10, r.feet[1] + 5, 1, 1.35); armOver(ctx, ko, 1, r.feet[0] + 40, r.feet[1] + 10, -1, 1.35);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  tracker(ctx, STEPS, 3, t - L(4), 1, 'side', 420);
  const cB = cueIn(4, 'back', L(4) + 1), cR = cueIn(4, 'raise', L(4) + 1.8);
  label(ctx, 'on her back', 600, 360, 50, '#2fb3a1', clamp(pop(t, cB)));
  if (up > 0) { applyCam(ctx, cam, 1); ctx.save(); ctx.globalAlpha = Math.min(1, Math.sin(Math.PI * up) * 2); ccwArrow(ctx, r.fx - .3 * 620, r.y, 250, -.12, -.75, '#f2b52a', 1); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); label(ctx, 'legs up', 760, 470, 50, '#f2b52a', clamp(pop(t, cR))); }
} });
// 8 — not breathing, or not awake in a minute? call
SHOTS.push({ start: L(5), end: L(6), tr: 'whip', draw(ctx, lt, t) {
  bgSoft(ctx, c => { const cm = { x: 560, y: 1000, z: 1.1, r: 0 }; fest(c, cm, t, { crowd: .3 }); applyCam(c, cm, 1); miaLying(c, 520, 620, { legUp: .55, face: { eyes: 'x', mouth: 'flat' } }); }, 9);
  const c1 = cueIn(5, 'breathing', L(5) + .2), c2 = cueIn(5, 'awake', L(5) + 1.4);
  label(ctx, 'not breathing', 540, 260, 54, '#e8352e', clamp(pop(t, c1 - .1)));
  label(ctx, 'not awake in 1 min', 540, 380, 54, '#e8352e', clamp(pop(t, c2 - .1)));
  const sw = pop(t, c2 + .3); if (sw > 0) { ctx.save(); ctx.translate(880, 560); ctx.scale(sw * .8, sw * .8); stopwatch(ctx, 0, 0, 110, clamp((t - c2) / 1.6), '1:00', 'min', '#e8352e'); ctx.restore(); }
  const cE = cueIn(5, 'call', L(5) + 2.8) - .35;
  if (t > cE) phoneUp(ctx, t - cE, t, 1120, { speaker: clamp((t - cE - 1.4) * 3), w: 340 });
} });
// 9 — payoff: she comes round, sips water, thumbs up; the crowd cheers. Save this
SHOTS.push({ start: L(6), end: window.END, tr: 'whip', draw(ctx, lt, t) {
  const cam = camAt(t, 540, 960, 1.12 - lt * .03, 3);
  fest(ctx, cam, t);
  applyCam(ctx, cam, 1);
  const sit = C(MIA, { x: 420, y: GY + .21 * 620, s: 620, shadow: false, legs: { L: [1.45, -2.55], R: [1.45, -2.55] }, face: { eyes: 'happy', mouth: 'smile' }, headTilt: -.06,
    arms: { L: [2.5, .4], R: { ik: [.24, -.62], bend: -1 } }, prop: (c, kk, h) => { if (kk === 'R') { c.save(); c.translate(h[0] - .01, h[1] - .02); c.rotate(-.7); rrect(c, -.03, -.09, .06, .14, .015); fillStroke(c, '#8fd0ff', .01); rrect(c, -.02, -.12, .04, .035, .01); fillStroke(c, '#2f7fe0', .01); c.restore(); } } });
  ellipse(ctx, 420, GY, .3 * 620, .04 * 620); ctx.fillStyle = 'rgba(30,20,40,.25)'; ctx.fill(); drawStick(ctx, sit);
  drawStick(ctx, C(SAM, { x: 790, y: GY + 120, s: 760, arms: { L: [2.5, .4], R: [2.5, .4] }, legs: POSE.idle.legs, face: { eyes: 'happy', mouth: 'grin' }, bob: -Math.abs(Math.sin(t * 6)) * .02 }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const R = rng(3); for (let i = 0; i < 40; i++) { const x = R() * 1080, sp = 200 + R() * 300, y = ((lt * sp + R() * 1900) % 1900) - 100; ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 4 + i); ctx.fillStyle = ['#ff5fa8', '#ffd23a', '#5fd3ff', '#7dff8a'][i % 4]; ctx.fillRect(-10, -5, 20, 10); ctx.restore(); }
  const cs = cueIn(6, 'save', L(6)), b = pop(t, cs); if (b > 0) { bookmark(ctx, 540, 1610, 110 * b, clamp(b)); }
} });
SHOTS.push(endCardShot(window.END, window.TOTAL));
// first-second hook banner (growth plan, added Dec 2026)
window.HOOK = { l1: "SHE'S GOING DOWN!", l2: 'WOULD YOU KNOW?', col: '#ff5fa8', c2: '#ffffff' };
