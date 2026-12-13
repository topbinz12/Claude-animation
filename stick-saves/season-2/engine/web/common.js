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
