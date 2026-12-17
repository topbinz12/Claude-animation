// ---------- Season 3: the Stick Family, shared overlays, sound cues ----------
// cast (MOM comes from common.js). Same look every episode: people subscribe to characters.
const DAD = { cols: ['#2f6fd0', '#2f6fd0'], hat: 'tuft', hatCol: '#4a3426', belt: false };
const GRANDMA = { cols: ['#a77be0', '#a77be0'], hat: 'bun', hatCol: '#d9d9e3', belt: false, glasses: true };
const GRANDPA = { cols: ['#3f9a6b', '#3f9a6b'], hat: 'grandpa', hatCol: '#e9e6ef', belt: false, stache: true, stacheCol: '#e9e6ef', glasses: true };
const SIS = { cols: ['#ff8a3d', '#ff8a3d'], hat: 'ponytail', hatCol: '#3a2a22', belt: false };
const YOU = { cols: ['#2fb3a1', '#2fb3a1'], hat: 'beanie', hatCol: '#ffd23a', belt: false };   // the viewer
const SCARED = { eyes: 'wide', mouth: 'o', browAng: .35 };
const HURT = { eyes: 'squint', mouth: 'teeth', browAng: .3 };
const WORRY = { eyes: 'normal', mouth: 'frown', browAng: .3 };
const CALM = { eyes: 'normal', mouth: 'smile', browAng: 0 };

// sound cues, collected while shots.js loads (times come from the voice timeline); engine/sound3.py renders them
const SFX = []; window.SFX = SFX;
function sfx(t, kind, g = 1, p = null) { if (isFinite(t)) SFX.push([Math.round(t * 1000) / 1000, kind, g, p]); }
function sfxDial(t0, num = '911') { if (!/^\d+$/.test(num)) num = ''; for (let i = 0; i < num.length; i++) sfx(t0 + .45 + i * .16, 'dtmf', .7, num[i]); sfx(t0 + .5 + num.length * .16 + .25, 'ring', .45); }

const scr = ctx => ctx.setTransform(1, 0, 0, 1, 0, 0);
function fitSize(ctx, str, size, maxW, weight = 700) { ctx.font = `${weight} ${size}px Poppins`; const w = ctx.measureText(str).width; return w > maxW ? size * maxW / w : size; }
const popIn = (lt, t0 = 0, d = .28) => kf(lt, [[t0, 0], [t0 + d, 1, backOut]]);

// top plate: the shot's on-screen words, optional step number. o: { n, y, col, txt, ncol, size, out, rot }
function plate(ctx, str, lt, o = {}) {
  const p = popIn(lt, o.at || 0); if (p <= 0) return;
  const out = o.out != null ? clamp((o.out - lt) / .2) : 1; if (out <= 0) return;
  const y = o.y || 300, s0 = o.size || 64;
  ctx.save(); scr(ctx); ctx.globalAlpha = clamp(p) * out; ctx.translate(540, y); ctx.rotate(o.rot != null ? o.rot : -.02); ctx.scale(p, p);
  const size = fitSize(ctx, str, s0, o.n ? 720 : 860); ctx.font = `700 ${size}px Poppins`;
  const tw = ctx.measureText(str).width, h = size * 1.62, nW = o.n ? h * .82 : 0, w = tw + size * .95 + nW, L = -w / 2;
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 7;
  rrect(ctx, L, -h / 2, w, h, h * .32); ctx.fillStyle = o.col || '#ffffff'; ctx.fill(); ctx.shadowColor = 'transparent';
  rrect(ctx, L, -h / 2, w, h, h * .32); fillStroke(ctx, null, 7);
  if (o.n) { circle(ctx, L + size * .45 + h * .34, 0, h * .34); fillStroke(ctx, o.ncol || '#e8352e', 6); text(ctx, String(o.n), L + size * .45 + h * .34, size * .05, size * .78, '#fff'); }
  text(ctx, str, L + size * .475 + nW + tw / 2, size * .06, size, o.txt || INK);
  ctx.restore();
}
// big word with a thick outline that pops in (CARBON MONOXIDE, 999 ...)
function pop3(ctx, str, x, y, size, lt, o = {}) {
  const p = popIn(lt, o.at || 0, o.d || .3); if (p <= 0) return;
  ctx.save(); scr(ctx); ctx.globalAlpha = clamp(p) * (o.a == null ? 1 : o.a); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(p, p);
  const sz = fitSize(ctx, str, size, o.maxW || 940);
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; text(ctx, str, 0, 0, sz, o.col || '#ffffff', INK, sz * .2); ctx.shadowColor = 'transparent';
  text(ctx, str, 0, 0, sz, o.col || '#ffffff'); ctx.restore();
}
// big red X (or green tick) slammed on at lt = 0
function slam(ctx, kind, x, y, r, lt) {
  if (lt <= 0) return; const p = clamp(lt / .14), k = 1 + (1 - easeOut(p)) * 1.4;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.12);
  if (kind === 'x') { for (const [a, b] of [[-1, 1], [1, 1]]) { line(ctx, -r * .7 * a, -r * .7, r * .7 * a, r * .7 * b, r * .34, INK); } for (const [a, b] of [[-1, 1], [1, 1]]) line(ctx, -r * .7 * a, -r * .7, r * .7 * a, r * .7 * b, r * .22, '#e8352e'); }
  else { ctx.beginPath(); ctx.moveTo(-r * .62, 0); ctx.lineTo(-r * .15, r * .5); ctx.lineTo(r * .7, -r * .55); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = r * .34; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = r * .22; ctx.strokeStyle = '#3fb35b'; ctx.stroke(); }
  ctx.restore();
}
// myth card: the question on a white card, a big red X slams on at o.at (s into the shot)
function myth3(ctx, str, lt, o = {}) {
  const p = popIn(lt, 0, .3); if (p <= 0) return; const at = o.at != null ? o.at : .7, hit = lt - at;
  const sh = hit > 0 ? shake(lt, 18 * Math.exp(-hit * 7), 3) : [0, 0];
  ctx.save(); scr(ctx); ctx.translate((o.x || 540) + sh[0], (o.y || 760) + sh[1]); ctx.rotate(o.rot != null ? o.rot : -.04); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  const lines = str.split('\n'), size = Math.min(...lines.map(s => fitSize(ctx, s, o.size || 100, o.tw || 760))), h = size * (1.25 * lines.length + .9);
  ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10; rrect(ctx, -440, -h / 2, 880, h, 34); ctx.fillStyle = '#fffdf6'; ctx.fill(); ctx.shadowColor = 'transparent';
  rrect(ctx, -440, -h / 2, 880, h, 34); fillStroke(ctx, null, 9);
  label(ctx, o.tag || 'MYTH', -300, -h / 2, 40, '#ffd23a', 1, INK);
  lines.forEach((s, i) => text(ctx, s, o.tx || 0, (i - (lines.length - 1) / 2) * size * 1.2 + size * .05, size, INK));
  if (hit > 0) slam(ctx, 'x', o.xx != null ? o.xx : 250, 0, o.xr || 230, hit);   // tx/tw/xx/xr: keep a long claim readable beside the X
  ctx.restore();
}
// question banner + cover-word burst: frame 1 until line 1 ends, and back for the last HK.back s so the loop is seamless
// window.HOOK = { l1, l2, col, c2, y, rot, end, back, word, wx, wy, wr, wrot, emoji }
function hookAlpha(t, dur) {
  const HK = window.HOOK; if (!HK) return 0;
  const end = HK.end != null ? HK.end : clamp(LINE_END(0) + .15, 2.2, 4.6), back = HK.back != null ? HK.back : .45;
  const NO = window.NOOO; if (NO && t >= NO[0] && t < NO[0] + NO[1]) return 0;   // banner off while YOU screams
  return Math.max(t < end ? clamp((end - t) / .25) : 0, back > 0 ? clamp((t - (dur - back)) / (back * .7)) : 0);
}
function coverWord(ctx, str, x, y, r, rot = .12, a = 1, emoji = '') {
  if (a <= 0) return; ctx.save(); scr(ctx); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 9; burst(ctx, 0, 0, r, 14, '#e8352e', 7, .76); ctx.shadowColor = 'transparent';
  burst(ctx, 0, 0, r * .86, 14, '#ff4a3d', 7, .78);
  const lines = str.split('\n'), size = Math.min(r * .5, ...lines.map(s => fitSize(ctx, s, r * .5, r * 1.42)));
  lines.forEach((s, i) => { const yy = (i - (lines.length - 1) / 2) * size * 1.08 + size * .06; text(ctx, s, 0, yy, size, '#ffffff', INK, size * .2); text(ctx, s, 0, yy, size, '#ffffff'); });
  if (emoji) text(ctx, emoji, r * .72, -r * .62, r * .58, INK, null, 0, 'Poppins', 400);
  ctx.restore();
}
function drawHook3(ctx, t, dur) {
  const HK = window.HOOK; if (!HK) return; const a = hookAlpha(t, dur); if (a <= 0) return;
  ctx.save(); scr(ctx); ctx.globalAlpha = a; ctx.translate(540, HK.y || 330); ctx.rotate(HK.rot != null ? HK.rot : -.03);
  const s1 = fitSize(ctx, HK.l1, 78, 840), s2 = fitSize(ctx, HK.l2, 70, 840);
  ctx.font = `700 ${s1}px Poppins`; let w = ctx.measureText(HK.l1).width; ctx.font = `700 ${s2}px Poppins`; w = Math.max(w, ctx.measureText(HK.l2).width);
  const bw = Math.min(960, w + 110);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; rrect(ctx, -bw / 2, -122, bw, 244, 40); ctx.fillStyle = HK.col || '#e8352e'; ctx.fill(); ctx.restore();
  rrect(ctx, -bw / 2, -122, bw, 244, 40); fillStroke(ctx, null, 9);
  text(ctx, HK.l1, 0, -46, s1, '#ffffff', INK, s1 * .1); text(ctx, HK.l1, 0, -46, s1, '#ffffff');
  text(ctx, HK.l2, 0, 52, s2, HK.c2 || '#ffd23a', INK, s2 * .1); text(ctx, HK.l2, 0, 52, s2, HK.c2 || '#ffd23a');
  ctx.restore();
  if (HK.word) coverWord(ctx, HK.word, HK.wx || 800, HK.wy || 650, HK.wr || 175, HK.wrot != null ? HK.wrot : .12, a, HK.emoji);
}
// "Source: NHS" pill, bottom-left, whole video (fact-check rule)
function sourceBadge(ctx) {
  const s = window.SOURCE; if (!s) return; const str = 'Source: ' + s;
  ctx.save(); scr(ctx); ctx.font = '700 34px Poppins'; const w = ctx.measureText(str).width + 48;
  rrect(ctx, 36, 1420, w, 60, 30); ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, str, 36 + w / 2, 1451, 34, INK); ctx.restore();
}
// phone: dials num, then calls. A name instead of digits ("Your doctor") skips the keypad and goes straight to calling.
function phone3(ctx, lt, t, num = '911', o = {}) {
  const x = o.x || 540, y = o.y || 930, w = o.w || 400, n = /^\d+$/.test(num) ? num.length : -3, dt = .16;
  const rise = easeOut(inv(0, .4, lt)), k = Math.floor((lt - .45) / dt);
  const digits = lt < .45 || n < 0 ? '' : num.slice(0, Math.min(n, k + 1)), press = lt >= .45 && k < n && ((lt - .45) % dt) < .1 ? num[k] : '';
  const call = lt > .5 + n * dt + .2;
  ctx.save(); scr(ctx); ctx.translate(x, lerp(2500, y, rise)); ctx.rotate(lerp(.25, -.04, rise) + Math.sin(t * 1.3) * .01);
  drawPhone(ctx, 0, 0, w, { mode: call ? 'call' : 'dial', digits: call ? num : digits, press, speaker: o.speaker || 0, t });
  ctx.restore();
  const chip = o.chip || '';
  if (chip) label(ctx, chip, x, y - w * 1.14, 46, num === '911' ? '#e8352e' : '#2f7fe0', clamp((lt - .25) / .2));
}
// emoji tiles popping in one by one: items = [[emoji, label, tileColour], ...]; o: { y, s, gap, cols, ts, labCol }
function tiles(ctx, items, lt, o = {}) {
  const n = items.length, cols = o.cols || n, s = o.s || 230, gap = o.gap || 34, y0 = o.y || 1000;
  items.forEach(([em, lab, col], i) => {
    const t0 = o.ts ? o.ts[i] : i * .35, p = popIn(lt, t0, .25); if (p <= 0) return;
    const r = Math.floor(i / cols), c = i % cols, nr = Math.min(cols, n - r * cols);
    const x = (o.x || 540) + (c - (nr - 1) / 2) * (s + gap), y = y0 + r * (s + gap + (lab ? 70 : 0));
    ctx.save(); scr(ctx); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
    ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; rrect(ctx, -s / 2, -s / 2, s, s, s * .22); ctx.fillStyle = col || '#ffffff'; ctx.fill(); ctx.shadowColor = 'transparent';
    rrect(ctx, -s / 2, -s / 2, s, s, s * .22); fillStroke(ctx, null, 7);
    if (typeof em === 'function') em(ctx, s); else text(ctx, em, 0, s * .05, s * .56, INK, null, 0, 'Poppins', 400);
    if (o.marks && o.marks[i]) slam(ctx, o.marks[i], s * .34, -s * .34, s * .2, lt - (o.markAt ? o.markAt[i] : t0 + .4));
    if (lab) label(ctx, lab, 0, s / 2 + 46, Math.min(38, fitSize(ctx, lab, 38, s + gap - 20)), o.labCol || INK, 1, '#fff');
    ctx.restore();
  });
}
// clock with a sweeping colour arc + label (e.g. "5–20 min")
function clock3(ctx, x, y, r, lt, str, o = {}) {
  const p = popIn(lt, 0, .3); if (p <= 0) return;
  ctx.save(); scr(ctx); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; circle(ctx, 0, 0, r); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.shadowColor = 'transparent';
  const sweep = clamp((lt - .2) / (o.dur || 2.2)) * (o.frac || .75);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * .9, -Math.PI / 2, -Math.PI / 2 + TAU * sweep); ctx.closePath(); ctx.fillStyle = o.col || 'rgba(47,127,224,.35)'; ctx.fill();
  circle(ctx, 0, 0, r); fillStroke(ctx, null, r * .07);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * r * .78, Math.sin(a) * r * .78, Math.cos(a) * r * .9, Math.sin(a) * r * .9, r * .04); }
  const ha = -Math.PI / 2 + TAU * sweep; line(ctx, 0, 0, Math.cos(ha) * r * .7, Math.sin(ha) * r * .7, r * .07); line(ctx, 0, 0, 0, -r * .45, r * .08);
  circle(ctx, 0, 0, r * .08); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
  if (str) label(ctx, str, x, y + r + 70, o.size || 56, o.labCol || '#2f7fe0', clamp(p));
}
// ER / hospital sign
function aeSign(ctx, x, y, s, str = 'ER', lt = 1) {
  const p = popIn(lt, 0, .3); if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; rrect(ctx, -s / 2, -s * .21, s, s * .42, s * .05); ctx.fillStyle = '#1f5fc4'; ctx.fill(); ctx.shadowColor = 'transparent';
  rrect(ctx, -s / 2, -s * .21, s, s * .42, s * .05); fillStroke(ctx, null, s * .02);
  rrect(ctx, -s / 2 + s * .05, -s * .15, s * .3, s * .3, s * .04); fillStroke(ctx, '#ffffff', s * .012); text(ctx, 'H', -s / 2 + s * .2, s * .015, s * .24, '#1f5fc4');
  text(ctx, str, s * .17, s * .015, fitSize(ctx, str, s * .2, s * .56), '#ffffff');
  ctx.restore();
}
// UK ambulance, side view (yellow/green chequers), blue light glows steadily (no flashing). gy = ground, s = length
// blue six-armed Star of Life (US EMS mark)
function starOfLife(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate(i * Math.PI / 3); rrect(ctx, -r * .26, -r, r * .52, r * 2, r * .06); fillStroke(ctx, '#1f5fc4', 4); ctx.restore(); }
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate(i * Math.PI / 3); rrect(ctx, -r * .26 + 3, -r + 3, r * .52 - 6, r * 2 - 6, r * .05); ctx.fillStyle = '#1f5fc4'; ctx.fill(); ctx.restore(); }
  line(ctx, 0, -r * .7, 0, r * .7, 5, '#ffffff'); ctx.restore();
}
function ambulance(ctx, x, gy, s, t, o = {}) {
  ctx.save(); ctx.translate(x, gy); ctx.scale((o.flip || 1) * s / 600, s / 600);
  const glow = .6 + .25 * Math.sin(t * 2.4);   // slow pulse, under 1 Hz
  const g = ctx.createRadialGradient(150, -330, 0, 150, -330, 260); g.addColorStop(0, `rgba(255,70,60,${.55 * glow})`); g.addColorStop(1, 'rgba(255,70,60,0)'); ctx.fillStyle = g; ctx.fillRect(-120, -600, 540, 520);
  rrect(ctx, -300, -300, 470, 250, 18); fillStroke(ctx, '#fbfbf2', 8);
  path(ctx, [[170, -300], [230, -300], [300, -190], [300, -50], [170, -50]]); fillStroke(ctx, '#fbfbf2', 8);
  path(ctx, [[186, -282], [228, -282], [278, -196], [186, -196]]); fillStroke(ctx, '#9fd3ff', 6);
  ctx.fillStyle = '#d8262b'; ctx.fillRect(-300, -150, 600, 46);   // US: white body, red stripe
  line(ctx, -300, -150, 300, -150, 5); line(ctx, -300, -104, 300, -104, 5);
  rrect(ctx, 100, -330, 50, 30, 8); fillStroke(ctx, `rgb(255,${50 + 60 * glow},${40 + 50 * glow})`, 6); rrect(ctx, 150, -330, 50, 30, 8); fillStroke(ctx, '#fff4e0', 6);
  starOfLife(ctx, -175, -225, 58); ctx.save(); ctx.translate(20, -225); ctx.scale(o.flip || 1, 1); text(ctx, 'AMBULANCE', 0, 0, 40, '#d8262b'); ctx.restore();
  for (const wx of [-190, 190]) { circle(ctx, wx, -50, 58); fillStroke(ctx, '#2b2730', 8); circle(ctx, wx, -50, 24); fillStroke(ctx, '#c9cfe0', 5); }
  ctx.restore();
}
// rain streaks (screen space), a = strength
function rain3(ctx, t, a = 1, n = 90, seed = 3) {
  if (a <= 0) return; ctx.save(); scr(ctx); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const R = rng(i * 13 + seed), sp = 1500 + R() * 900, x = (R() * 1300 + t * 160) % 1300 - 110, y = ((R() * 2200 + t * sp) % 2200) - 140, l = 40 + R() * 50;
    ctx.globalAlpha = a * (.25 + R() * .4); ctx.strokeStyle = '#cfe3ff'; ctx.lineWidth = 3 + R() * 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - l * .18, y + l); ctx.stroke(); }
  ctx.restore();
}
// drifting grey haze (carbon monoxide), screen space
function haze3(ctx, t, a = 1, col = '150,150,160') {
  if (a <= 0) return; ctx.save(); scr(ctx);
  for (let i = 0; i < 9; i++) { const R = rng(i + 41), x = (R() * 1400 + t * (14 + R() * 20)) % 1500 - 200, y = 300 + R() * 1400 + Math.sin(t * .5 + i) * 40, r = 260 + R() * 260;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${.3 * a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  ctx.restore();
}
// cold breath clouds from a mouth at (x, y); dir = 1 right / -1 left
function breath3(ctx, x, y, t, a = 1, dir = 1, s = 1) {
  if (a <= 0) return; for (let i = 0; i < 2; i++) { const k = ((t * .7 + i * .5) % 1); puff(ctx, x + dir * k * 120 * s, y - k * 30 * s, (18 + k * 42) * s, t, '#ffffff', 7 + i, a * (1 - k) * .85); }
}
// little stars circling a head (dizzy)
function dizzy3(ctx, x, y, r, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const an = t * 3 + i * TAU / 3; star5(ctx, x + Math.cos(an) * r, y + Math.sin(an) * r * .32, r * .16, an, '#ffe14d'); } ctx.restore(); }
// short wobble lines either side of a point (shaking / trembling)
function shakeLines(ctx, x, y, s, t, a = 1, col = INK) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const o = Math.sin(t * 30 + i) * s * .04; ctx.beginPath(); ctx.arc(x, y, s * (.7 + i * .22), sd > 0 ? -.5 + o : Math.PI - .5 + o, sd > 0 ? .5 + o : Math.PI + .5 + o); ctx.lineWidth = s * .05; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore(); }
// speech (o.think = thought) bubble; (tx, ty) = tail tip
function bubble3(ctx, x, y, w, h, str, tx, ty, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  if (o.think) { for (let i = 0; i < 3; i++) { const k = (i + 1) / 4; circle(ctx, lerp(tx, x, k), lerp(ty, y + h / 2, k), 10 + i * 9); fillStroke(ctx, '#fff', 5); } }
  else { path(ctx, [[x - w * .12, y + h * .3], [tx, ty], [x + w * .1, y + h * .35]]); fillStroke(ctx, '#fff', 6); }
  rrect(ctx, x - w / 2, y - h / 2, w, h, Math.min(w, h) * .42); fillStroke(ctx, '#fff', 7);
  if (!o.think) { path(ctx, [[x - w * .12, y + h * .3], [x + w * .1, y + h * .35], [x, y + h * .3]]); ctx.fillStyle = '#fff'; ctx.fill(); }
  if (str) text(ctx, str, x, y + 3, fitSize(ctx, str, o.size || 46, w - 50), o.col || INK);
  if (o.draw) o.draw(ctx);
  ctx.restore();
}
// POV arm reaching in from off screen: shoulder (sx, sy) -> hand (hx, hy), sleeve colour = YOU
function povArm(ctx, sx, sy, hx, hy, w = 34, sleeve = '#2fb3a1', bend = 0, sl = .55) {
  const mx = (sx + hx) / 2 + bend, my = (sy + hy) / 2;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, hx, hy); ctx.lineWidth = w * 1.9; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, lerp(sx, hx, sl), lerp(sy, hy, sl)); ctx.lineWidth = w * 1.9 - 12; ctx.strokeStyle = sleeve; ctx.stroke();
  circle(ctx, hx, hy, w * 1.05); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
}
// big close-up hand (fist-ish blob) for detail shots
function bigHand(ctx, x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ellipse(ctx, 0, 0, r, r * .82); ctx.fillStyle = INK; ctx.fill(); ellipse(ctx, -r * .25, -r * .3, r * .25, r * .12, -.5); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill(); ctx.restore(); }
// quick blurred-set backdrop for overlay shots
function backdrop(ctx, fn, dark = .25, amt = 9) { softDraw(ctx, fn, amt, dark); }
// soft colour wash over the frame (screen space)
function wash(ctx, col, a) { if (a <= 0) return; ctx.save(); scr(ctx); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
