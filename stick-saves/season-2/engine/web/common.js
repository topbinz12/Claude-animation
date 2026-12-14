// ---------- Season 2 shared helpers (characters, camera, overlays) ----------
const SON = { cols: ['#2f7fe0', '#2f7fe0'], hat: 'tuft', hatCol: '#3a2a22', belt: false };
const MOM = { cols: ['#d0508f', '#d0508f'], hat: 'bun', hatCol: '#6b4430', belt: false };
const UNC = { cols: ['#3fa35b', '#3fa35b'], hat: 'bald', hatCol: '#5a3a26', belt: false, stache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const cam0 = (t, a = 3) => { const h = handheld(t, a); return { x: 540 + h[0], y: 960 + h[1], z: 1, r: 0 }; };
const camAt = (t, x, y, z, a = 2) => { const h = handheld(t, a); return { x: x + h[0], y: y + h[1], z, r: 0 }; };
const loc = (o, px, py) => { const dx = (px - o.x) / (o.s * (o.flip || 1)), dy = (py - o.y) / o.s, a = o.lean || 0; return [dx * Math.cos(a) + dy * Math.sin(a), -dx * Math.sin(a) + dy * Math.cos(a)]; };
function redVig(ctx, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 900, 380, 540, 960, 1200); g.addColorStop(0, 'rgba(255,0,0,0)'); g.addColorStop(1, `rgba(220,20,30,${.45 * a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function flash(ctx, col, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
const pop = (lt, t0, d = .22) => kf(lt, [[t0, 0], [t0 + d, 1, backOut]]);
// voice timing helpers: LINES[i] = [start, dur, audioAt]; cue(word, n) = start of the n-th matching spoken word
const LINE = i => (window.LINES && LINES[i]) ? LINES[i][0] : 0;
const LINE_END = i => (window.LINES && LINES[i]) ? LINES[i][0] + LINES[i][1] : 0;
const norm = w => w.toLowerCase().replace(/[^a-z0-9]/g, '');
const cue = (word, fb = 0, n = 0) => { const m = (window.WORDS || []).filter(w => norm(w.w) === word); return m[n] ? m[n].s : fb; };
const cueIn = (i, word, fb = 0) => { const m = (window.WORDS || []).find(w => w.line === i && norm(w.w) === word); return m ? m.s : fb; };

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
function tint(ctx, col, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// generic step tracker: steps = [[label, sub, colour], ...]; style 'tiles' | 'dots' | 'bar'
function tracker(ctx, steps, active, lt, a = 1, style = 'tiles', y = 225) {
  if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const p = kf(lt, [[0, .6], [.25, 1, backOut]]), n = steps.length;
  if (style === 'bar') {
    const x0 = 160, x1 = 920; rrect(ctx, x0, y - 14, x1 - x0, 28, 14); fillStroke(ctx, '#ffffff', 5);
    const f = (active + clamp(p)) / n; rrect(ctx, x0, y - 14, Math.max(28, (x1 - x0) * f), 28, 14); fillStroke(ctx, steps[Math.min(active, n - 1)][2], 5);
    label(ctx, steps[active][1], 540, y + 62, 34, steps[active][2], clamp(p)); ctx.restore(); return;
  }
  if (style === 'side') {
    steps.forEach(([n0, sub, col], i) => { const yy = y + i * 108, on = i === active, done = i < active, r = on ? 44 * p : 32;
      ctx.save(); ctx.globalAlpha = a * (on || done ? 1 : .6); circle(ctx, 86, yy, r); fillStroke(ctx, on ? col : done ? '#3fb35b' : '#ffffff', 6); text(ctx, done ? '' : n0, 86, yy + 3, r * 1.1, on ? '#fff' : INK); ctx.restore();
      if (done) badge(ctx, 86, yy, 26, 'check', a); if (on) { ctx.save(); ctx.textAlign = 'left'; ctx.font = '700 36px Poppins'; const w = ctx.measureText(sub).width + 40; rrect(ctx, 140, yy - 30, w * clamp(p), 60, 30); fillStroke(ctx, col, 4); ctx.globalAlpha = a * clamp(p); text(ctx, sub, 140 + w / 2, yy + 2, 36, '#fff'); ctx.restore(); } });
    ctx.restore(); return;
  }
  if (style === 'stickers') {   // die-cut skate stickers slapped down a column on the right
    steps.forEach(([n0, sub, col], i) => { if (i > active) return; const x = 960, yy = y + i * 118, on = i === active, rot = [-.12, .1, -.06, .14, -.1][i % 5];
      const k = on ? (lt < .22 ? lerp(1.8, 1, easeOut(lt / .22)) : 1) : .82, al = on ? clamp(lt / .12) : .9;
      ctx.save(); ctx.globalAlpha = a * al; ctx.translate(x, yy); ctx.rotate(rot); ctx.scale(k, k);
      const sc = (r, ri) => { const P = []; for (let j = 0; j < 24; j++) { const an = j / 24 * TAU, rr = j % 2 ? ri : r; P.push([Math.cos(an) * rr, Math.sin(an) * rr]); } path(ctx, P); };
      ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; sc(64, 56); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.shadowColor = 'transparent';
      sc(52, 46); fillStroke(ctx, done(i) ? '#3fb35b' : col, 5); text(ctx, n0, 0, 4, 48, '#fff', INK, 8); text(ctx, n0, 0, 4, 48, '#fff'); ctx.restore();
      if (i < active) badge(ctx, x + 40, yy - 36, 20, 'check', a);
      if (on && lt < 1.3) { ctx.save(); ctx.globalAlpha = a * clamp(p) * (1 - clamp((lt - 1.0) / .3)); ctx.font = '700 36px Poppins'; const w = ctx.measureText(sub).width + 44; ctx.translate(x - 74 - w / 2, yy); ctx.rotate(rot * .5); rrect(ctx, -w / 2, -32, w, 64, 14); fillStroke(ctx, '#ffffff', 5); text(ctx, sub, 0, 3, 36, col); ctx.restore(); } });
    function done(i) { return i < active; }
    ctx.restore(); return;
  }
  if (style === 'tags') {   // price tags hanging from a string (supermarket)
    ctx.beginPath(); ctx.moveTo(150, y - 70); ctx.quadraticCurveTo(540, y - 30, 930, y - 70); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    steps.forEach(([n0, sub, col], i) => { const x = 540 + (i - (n - 1) / 2) * 200, on = i === active, done = i < active, sw = on ? Math.sin(lt * 5) * .12 * Math.exp(-lt * 1.5) : 0, k = on ? p : .8;
      ctx.save(); ctx.globalAlpha = a * (on || done ? 1 : .6); ctx.translate(x, y - 52); ctx.rotate(sw); ctx.scale(k, k);
      line(ctx, 0, -10, 0, 18, 4); path(ctx, [[-56, 18], [56, 18], [56, 118], [0, 146], [-56, 118]]); fillStroke(ctx, on ? col : done ? '#3fb35b' : '#ffffff', 6);
      circle(ctx, 0, 36, 9); ctx.fillStyle = INK; ctx.fill(); text(ctx, done ? '' : n0, 0, 84, 56, on ? '#fff' : INK); ctx.restore();
      if (done) badge(ctx, x, y + 30, 26, 'check', a); if (on) label(ctx, sub, x, y + 150, 34, col, a * clamp(p)); });
    ctx.restore(); return;
  }
  steps.forEach(([n0, sub, col], i) => {
    const x = 540 + (i - (n - 1) / 2) * (style === 'dots' ? 150 : 160), on = i === active, done = i < active;
    ctx.save(); ctx.globalAlpha = a * (on || done ? 1 : .55);
    if (style === 'dots') { const r = on ? 52 * p : 36; circle(ctx, x, y, r); fillStroke(ctx, on ? col : done ? '#3fb35b' : '#ffffff', 6); text(ctx, done ? '' : n0, x, y + 3, r * 1.1, on ? '#fff' : INK); if (done) badge(ctx, x, y, 28, 'check', a); }
    else { const s = on ? 62 * p : 44; rrect(ctx, x - s, y - s, s * 2, s * 2, s * .3); fillStroke(ctx, on ? col : '#ffffff', 6); text(ctx, n0, x, y + 4, s * 1.2, on ? '#fff' : INK); }
    ctx.restore();
    if (done && style !== 'dots') badge(ctx, x + 38, y - 38, 20, 'check', a);
    if (on) label(ctx, sub, x, y + (style === 'dots' ? 92 : 92), style === 'dots' ? 38 : 30, col, a * clamp(p));
  });
  ctx.restore();
}
// count-up dots (e.g. 5 back blows)
function countDots(ctx, x, y, n, done, col = '#2f7fe0', a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) { const on = i < done; circle(ctx, x + (i - (n - 1) / 2) * 74, y, on ? 28 : 22); fillStroke(ctx, on ? col : '#ffffff', 5); if (on) text(ctx, String(i + 1), x + (i - (n - 1) / 2) * 74, y + 2, 30, '#fff'); }
  ctx.restore();
}
// big NO stamp card for myth-busters
function mythCard(ctx, x, y, w, str, p, drawIcon) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  rrect(ctx, -w / 2, -110, w, 220, 30); fillStroke(ctx, '#ffffff', 8);
  if (drawIcon) { ctx.save(); ctx.translate(-w / 2 + 120, 0); drawIcon(ctx); ctx.restore(); }
  text(ctx, str, 70, 0, 46, INK);
  ctx.restore();
}
function noStamp(ctx, x, y, r, p, rot = -.2) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1 + (1 - p) * 1.5, 1 + (1 - p) * 1.5); ctx.globalAlpha = clamp(p);
  circle(ctx, 0, 0, r); ctx.lineWidth = r * .16; ctx.strokeStyle = '#e8352e'; ctx.stroke();
  line(ctx, -r * .7, -r * .7, r * .7, r * .7, r * .16, '#e8352e'); ctx.restore();
}
// end card shot (same on every episode: disclaimer + numbers)
function endCardShot(start, end) {
  return { start, end, tr: 'cut', draw(ctx, lt, t) {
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
  } };
}
// phone in two stick hands (dial then call), used for "call emergency services"
function phoneUp(ctx, lt, t, y = 860, o = {}) {
  const rise = easeOut(inv(0, .45, lt));
  const digits = lt > .95 ? '911' : lt > .75 ? '91' : lt > .55 ? '9' : '';
  const press = lt > .95 && lt < 1.1 ? '1' : lt > .75 && lt < .9 ? '1' : lt > .55 && lt < .7 ? '9' : '';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(o.x || 540, lerp(2400, y, rise)); ctx.rotate(lerp(.25, -.04, rise) + Math.sin(t * 1.3) * .01);
  drawPhone(ctx, 0, 0, o.w || 400, { mode: lt > 1.3 ? 'call' : 'dial', digits, press, speaker: o.speaker || 0, t });
  ctx.restore();
}
// fast soft background + dark, for close-ups
const bgSoft = (ctx, fn, amt = 9) => softDraw(ctx, fn, amt, .12);
// A/B quiz card: two options, a 3-2-1 ring, then the answer lights up (ans = 0 or 1)
function quizCard(ctx, y, a, b, ans, lt, tReveal, icons = []) {
  const p = kf(lt, [[0, 0], [.3, 1, backOut]]); if (p <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(p);
  const rv = clamp((lt - tReveal) / .25);
  [a, b].forEach((str, i) => {
    const x = i ? 790 : 290, right = i === ans, sc = p * (rv > 0 ? (right ? 1 + .08 * backOut(rv) : 1 - .1 * rv) : 1);
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha = clamp(p) * (rv > 0 && !right ? 1 - .5 * rv : 1);
    rrect(ctx, -220, -200, 440, 400, 40); fillStroke(ctx, rv > 0 && right ? '#e9fbe9' : '#ffffff', 9);
    circle(ctx, -170, -150, 44); fillStroke(ctx, i ? '#2f7fe0' : '#ff8a3d', 7); text(ctx, i ? 'B' : 'A', -170, -146, 54, '#fff');
    if (icons[i]) { ctx.save(); ctx.translate(0, -20); icons[i](ctx); ctx.restore(); }
    text(ctx, str, 0, 145, 50, INK);
    if (rv > 0) badge(ctx, 170, -150, 46 * (right ? backOut(rv) : rv), right ? 'check' : 'x', 1);
    ctx.restore();
  });
  if (rv <= 0) { const k = clamp(lt / tReveal); ctx.save(); circle(ctx, 540, y, 70); fillStroke(ctx, '#ffd23a', 8); text(ctx, String(Math.max(1, 3 - Math.floor(k * 3))), 540, y + 6, 70, INK); ctx.restore(); }
  ctx.restore();
}
// generic NOOO scream: who = character base; bg(c, cam) draws the set; drop(c, lt) draws falling props
function screamShot(ctx, lt, t, o) {
  const calm = o.calm || 0, shakeOn = o.shakeOn == null ? 1 : o.shakeOn, gray = o.gray || 0;
  const zk = easeOut(clamp(lt / 1.8));
  const sh = shake(t, 22 * shakeOn * Math.exp(-lt * 1.4) * (lt > .12 ? 1 : 0), 2.2);
  const cam = { x: 540 + sh[0], y: 960 + sh[1], z: 1.05 + zk * .3 + calm * .06, r: Math.sin(lt * 3) * .01 * shakeOn };
  softDraw(ctx, c => o.bg(c, cam), 6);
  ctx.save(); applyCam(ctx, cam, 1);
  const drop = easeOut(clamp(lt / .3)), oy = lerp(1400, 1541, drop), HX = 540, HY = oy - .765 * 1100;
  const ba = (1 - calm) * kf(lt, [[.05, 0], [.25, 1, backOut]]);
  if (ba > 0) { ctx.save(); ctx.globalAlpha = .9 * ba; ctx.translate(HX, HY); ctx.rotate(lt * .4); burst(ctx, 0, 0, 560 * (.92 + .06 * Math.sin(lt * 20)), 14, o.burstA || '#ff4a3d', 4, .62); burst(ctx, 0, 0, 360, 12, o.burstB || '#ffd23a', 6, .6); ctx.restore(); }
  if (calm > 0) for (let i = 0; i < 3; i++) { const k = ((lt * .6 + i / 3) % 1); ctx.save(); ctx.globalAlpha = calm * (1 - k) * .6; circle(ctx, HX, HY, 240 + k * 420); ctx.lineWidth = 22; ctx.strokeStyle = '#8fd0ff'; ctx.stroke(); ctx.restore(); }
  if (o.drop) o.drop(ctx, lt);
  const A = (a0, a1) => lerp(a0, a1, calm > 0 ? 1 - calm : drop);
  const arms = { L: [A(.3, 2.6), A(-.1, .25)], R: [A(.3, 2.6), A(-.1, .25)] };
  const face = calm > .4 ? { eyes: 'normal', mouth: 'flat', browAng: .25, look: [0, .1] } : { eyes: 'squint', mouth: 'scream', browAng: -.35 };
  drawStick(ctx, C(o.who, { x: HX, y: oy, s: 1100, shadow: false, arms, armLen: 1.05, legs: { L: [.9, -1.8], R: [.9, -1.8] }, headTilt: (1 - calm) * (-.12 + Math.sin(lt * 18) * .02), face }));
  ctx.restore(); desat(ctx, gray);
  if (calm === 0 && gray === 0) { const fa = kf(lt, [[.1, 0], [.18, 1], [.5, 0]]); flash(ctx, '#ff2020', .35 * fa); }
}
