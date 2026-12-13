// ---------- Season 2 sets (each episode gets its own place) ----------
// living room: mint wall, orange sofa, round blue rug, toy blocks. fy = floor line
function drawLivingRoom(ctx, cam, t, o = {}) {
  const fy = o.floor || 900; applyCam(ctx, cam, 1);
  ctx.fillStyle = '#9ee0c8'; ctx.fillRect(-1600, -2600, 4300, fy + 2600);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let y = -600; y < fy; y += 110) for (let x = -1600 + ((y / 110) % 2) * 55; x < 2700; x += 110) { circle(ctx, x, y, 9); ctx.fill(); }
  // picture frame with a sun painting
  rrect(ctx, 120, fy - 700, 300, 220, 10); fillStroke(ctx, '#c98a52', 8); rrect(ctx, 145, fy - 675, 250, 170, 4); fillStroke(ctx, '#bfe6f8', 4);
  drawSun(ctx, 330, fy - 630, 28, t, .7); ellipse(ctx, 270, fy - 505, 150, 50); ctx.save(); rrect(ctx, 145, fy - 675, 250, 170, 4); ctx.clip(); fillStroke(ctx, '#5cc063', 4); ctx.restore();
  // window with yellow curtains
  rrect(ctx, 640, fy - 720, 300, 280, 10); fillStroke(ctx, '#ffffff', 6);
  const g = ctx.createLinearGradient(0, fy - 700, 0, fy - 460); g.addColorStop(0, '#47a9ef'); g.addColorStop(1, '#c9ecfb'); rrect(ctx, 658, fy - 702, 264, 244, 4); ctx.fillStyle = g; ctx.fill();
  ctx.save(); rrect(ctx, 658, fy - 702, 264, 244, 4); ctx.clip(); drawCloud(ctx, 740 + (t * 8) % 40, fy - 630, 45, 5); if (o.siren > 0) { ctx.globalAlpha = o.siren * .7; ctx.fillStyle = sirenColor(t); ctx.fillRect(650, fy - 710, 280, 260); } ctx.restore();
  line(ctx, 790, fy - 702, 790, fy - 458, 9, '#fff'); line(ctx, 658, fy - 580, 922, fy - 580, 9, '#fff'); rrect(ctx, 658, fy - 702, 264, 244, 4); fillStroke(ctx, null, 6);
  for (const s of [-1, 1]) { const cx = s < 0 ? 620 : 960; ctx.beginPath(); ctx.moveTo(cx, fy - 740); ctx.lineTo(cx - s * 80, fy - 740); ctx.quadraticCurveTo(cx - s * 30, fy - 580, cx - s * 60, fy - 420); ctx.lineTo(cx + s * 10, fy - 420); ctx.closePath(); fillStroke(ctx, '#ffc93d', 5); }
  rrect(ctx, 560, fy - 760, 460, 20, 10); fillStroke(ctx, '#8a5a3a', 5);
  // floor lamp
  line(ctx, 1120, fy - 20, 1120, fy - 520, 10); ctx.beginPath(); ctx.moveTo(1050, fy - 520); ctx.lineTo(1190, fy - 520); ctx.lineTo(1160, fy - 640); ctx.lineTo(1080, fy - 640); ctx.closePath(); fillStroke(ctx, '#ff8a65', 6);
  // baseboard + wooden floor
  ctx.fillStyle = '#fff'; ctx.fillRect(-1600, fy - 26, 4300, 26); line(ctx, -1600, fy - 26, 2700, fy - 26, 4);
  ctx.fillStyle = '#d9a066'; ctx.fillRect(-1600, fy, 4300, 2000);
  for (let i = 0; i < 34; i++) { const bx = -1600 + i * 140; line(ctx, 540 + (bx - 540) * .2, fy, bx, 2900, 4, '#b77c45'); }
  ctx.fillStyle = 'rgba(60,30,10,.2)'; ctx.fillRect(-1600, fy, 4300, 12);
  // rug
  ellipse(ctx, 540, fy + 420, 620, 170); fillStroke(ctx, '#5aa0e6', 6); ellipse(ctx, 540, fy + 420, 500, 125); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke();
  if (o.sofa !== false) drawSofa(ctx, o.sofaX || 300, fy + 40);
  if (o.siren > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const gg = ctx.createRadialGradient(780, 400, 50, 780, 500, 1300); gg.addColorStop(0, sirenColor(t)); gg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = o.siren * .3; ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
// sofa, front view. x = centre, by = floor contact. seat top at by - 230
function drawSofa(ctx, x, by, w = 620) {
  rrect(ctx, x - w / 2 + 40, by - 470, w - 80, 260, 40); fillStroke(ctx, '#f28c38', 7);
  rrect(ctx, x - w / 2 + 40, by - 250, w - 80, 120, 26); fillStroke(ctx, '#ff9f4d', 7);
  for (const s of [-1, 1]) { rrect(ctx, x + s * (w / 2 - 40) - 45, by - 330, 90, 300, 34); fillStroke(ctx, '#e57a28', 7); }
  rrect(ctx, x - w / 2 + 50, by - 135, w - 100, 110, 16); fillStroke(ctx, '#e57a28', 7);
  for (const s of [-1, 1]) { rrect(ctx, x + s * (w / 2 - 80) - 12, by - 28, 24, 30, 6); fillStroke(ctx, '#6b4430', 5); }
  rrect(ctx, x - 80, by - 430, 130, 110, 24); fillStroke(ctx, '#ffd23a', 6);
}
// toy block with a letter
function toyBlock(ctx, x, y, s, col, ch, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -s / 2, -s / 2, s, s, s * .14); fillStroke(ctx, col, s * .08); text(ctx, ch, 0, s * .04, s * .62, '#fff', INK, s * .08); ctx.restore();
}
// round stick baby. (x, y) = tummy centre, rot in radians. o.face: calm|happy|o|cry|back ; o.col onesie
// o.armL / o.armR: arm angles (0 = down, + = toward the body's right); o.armsFront draws arms over the head; o.prop(ctx, hx, hy) right hand
function drawBaby(ctx, x, y, s, o = {}) {
  const col = o.col || '#ffd23a', lw = s * .045, wig = o.wiggle || 0, t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); if (o.flipX) ctx.scale(o.flipX, 1);
  if (o.shadow) { ellipse(ctx, 0, s * .5, s * .45, s * .08); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill(); }
  const lim = (x0, y0, a, len) => { const x1 = x0 + Math.sin(a) * len, y1 = y0 + Math.cos(a) * len; line(ctx, x0, y0, x1, y1, s * .09); circle(ctx, x1, y1, s * .075); ctx.fillStyle = INK; ctx.fill(); return [x1, y1]; };
  const aA = o.armA != null ? o.armA : 1.1, aL = o.armL != null ? o.armL : aA, aR = o.armR != null ? o.armR : -aA;
  const arms = () => { lim(-s * .22, -s * .12, aL + Math.sin(t * 8) * .3 * wig, s * .26); const h = lim(s * .22, -s * .12, aR - Math.sin(t * 8 + 2) * .3 * wig, s * .26); if (o.prop) o.prop(ctx, h[0], h[1]); };
  lim(-s * .16, s * .25, .35 + Math.sin(t * 9) * .25 * wig, s * .3); lim(s * .16, s * .25, -.35 - Math.sin(t * 9 + 1) * .25 * wig, s * .3);
  if (!o.armsFront) arms();
  ellipse(ctx, 0, 0, s * .3, s * .36); fillStroke(ctx, col, lw);
  ctx.save(); ellipse(ctx, 0, 0, s * .3, s * .36); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.14)'; ctx.fillRect(s * .1, -s, s, s * 2); ctx.restore();
  if (o.face !== 'back') { circle(ctx, 0, s * .05, s * .07); fillStroke(ctx, '#ffffff', lw * .6); }
  const hy = -s * .58, hr = s * .34;
  circle(ctx, 0, hy, hr); fillStroke(ctx, HEAD, lw);
  ctx.save(); circle(ctx, 0, hy, hr); ctx.clip(); ctx.beginPath(); ctx.arc(0, hy, hr + 2, 0, TAU); ctx.arc(-hr * .25, hy - hr * .2, hr, 0, TAU, true); ctx.fillStyle = HEAD_SH; ctx.fill(); ctx.restore();
  if (o.face === 'back') {
    ctx.save(); circle(ctx, 0, hy, hr); ctx.clip(); ellipse(ctx, 0, hy - hr * .35, hr * 1.05, hr * .75); ctx.fillStyle = '#c98a52'; ctx.fill(); ctx.restore();
    circle(ctx, 0, hy, hr); fillStroke(ctx, null, lw); if (o.armsFront) arms(); ctx.restore(); return;
  }
  ctx.beginPath(); ctx.arc(hr * .05, hy - hr * .95, hr * .18, Math.PI * .9, Math.PI * 2.3); ctx.lineWidth = lw * .9; ctx.strokeStyle = INK; ctx.stroke();
  const f = o.face || 'calm', ex = hr * .38, ey = hy + hr * .02;
  ctx.lineWidth = lw * .8; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    if (f === 'happy' || f === 'cry') { ctx.beginPath(); if (f === 'happy') ctx.arc(sd * ex, ey + hr * .05, hr * .13, Math.PI * 1.1, Math.PI * 1.9); else { ctx.moveTo(sd * ex - hr * .14, ey + sd * hr * .03); ctx.lineTo(sd * ex + hr * .14, ey - sd * hr * .03); } ctx.lineWidth = lw * .8; ctx.strokeStyle = INK; ctx.stroke(); }
    else { circle(ctx, sd * ex, ey, hr * (f === 'o' ? .13 : .1)); ctx.fillStyle = INK; ctx.fill(); circle(ctx, sd * ex - hr * .03, ey - hr * .04, hr * .035); ctx.fillStyle = '#fff'; ctx.fill(); }
  }
  ellipse(ctx, -hr * .55, ey + hr * .3, hr * .14, hr * .08); ellipse(ctx, hr * .55, ey + hr * .3, hr * .14, hr * .08); ctx.fillStyle = 'rgba(240,120,120,.4)'; ctx.fill();
  const my = hy + hr * .45;
  if (f === 'cry') { ellipse(ctx, 0, my + hr * .05, hr * .22, hr * .18); fillStroke(ctx, '#5a1e24', lw * .7); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * ex, ey + hr * .1); ctx.quadraticCurveTo(sd * ex * 1.25, ey + hr * .45, sd * ex * 1.15, ey + hr * .65); ctx.lineWidth = lw * .8; ctx.strokeStyle = '#6fc3f5'; ctx.stroke(); } }
  else if (f === 'o') { ellipse(ctx, 0, my, hr * .09, hr * .11); fillStroke(ctx, '#5a1e24', lw * .6); }
  else { ctx.beginPath(); ctx.arc(0, my - hr * .12, hr * .16, .4, Math.PI - .4); ctx.lineWidth = lw * .8; ctx.strokeStyle = INK; ctx.stroke(); }
  if (o.armsFront) arms();
  ctx.restore();
}
// world point from a baby's local frame
function babyPt(x, y, rot, lx, ly) { return [x + lx * Math.cos(rot) - ly * Math.sin(rot), y + lx * Math.sin(rot) + ly * Math.cos(rot)]; }
// small red toy ball
function toyBall(ctx, x, y, r) { circle(ctx, x, y, r); fillStroke(ctx, '#e8352e', r * .22); circle(ctx, x - r * .35, y - r * .35, r * .28); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
// stick arm drawn on top (shoulder -> elbow -> hand) using the same IK as drawStick
function armOver(ctx, o, side, tx, ty, bend = 1, al = 1) {
  const [lx, ly] = loc(o, tx, ty); const [a1, a2] = ik(side, side * .1, -.535, lx, ly, .14 * al, .13 * al, bend);
  const p = limbPts(side * .1, -.535, side, a1, a2, .14 * al, .13 * al);
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.s * (o.flip || 1), o.s); ctx.rotate(o.lean || 0);
  ctx.beginPath(); ctx.moveTo(...p[0]); ctx.lineTo(...p[1]); ctx.lineTo(...p[2]); ctx.lineWidth = .028; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  circle(ctx, p[2][0], p[2][1], .03); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
}

// park / playground: sky, hills, trees, grass, path, slide, swings, bench. fy = grass line
function drawTree(ctx, x, y, s, col = '#3fa35b') {
  rrect(ctx, x - s * .08, y - s * .7, s * .16, s * .72, s * .05); fillStroke(ctx, '#8a5a3a', s * .025);
  for (const [dx, dy, r] of [[-.25, -.85, .32], [.25, -.85, .32], [0, -1.1, .38], [0, -.75, .3]]) { circle(ctx, x + dx * s, y + dy * s, r * s); fillStroke(ctx, col, s * .025); }
  ctx.save(); circle(ctx, x + .1 * s, y - 1.0 * s, .3 * s); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x - s, y - 2 * s, 2 * s, 2 * s); ctx.restore();
}
function drawSlide(ctx, x, y, s) {
  // ladder left, slide going down to the right. y = ground
  line(ctx, x - s * .45, y, x - s * .35, y - s * .9, s * .05, '#e8352e'); line(ctx, x - s * .2, y, x - s * .15, y - s * .9, s * .05, '#e8352e');
  for (let i = 1; i < 6; i++) line(ctx, x - s * (.45 - i * .017), y - i * s * .15, x - s * (.2 - i * .008), y - i * s * .15, s * .03, '#ffd23a');
  rrect(ctx, x - s * .4, y - s * .97, s * .3, s * .1, s * .03); fillStroke(ctx, '#2f7fe0', s * .02);
  ctx.beginPath(); ctx.moveTo(x - s * .12, y - s * .95); ctx.quadraticCurveTo(x + s * .25, y - s * .8, x + s * .45, y - s * .2); ctx.quadraticCurveTo(x + s * .5, y - s * .05, x + s * .7, y - s * .04);
  ctx.lineTo(x + s * .7, y + s * .04); ctx.quadraticCurveTo(x + s * .42, y + s * .02, x + s * .37, y - s * .17); ctx.quadraticCurveTo(x + s * .2, y - s * .7, x - s * .12, y - s * .84); ctx.closePath(); fillStroke(ctx, '#ffd23a', s * .025);
}
function drawSwing(ctx, x, y, s, t, swing = 1) {
  line(ctx, x - s * .55, y, x - s * .4, y - s, s * .05, '#2f7fe0'); line(ctx, x + s * .55, y, x + s * .4, y - s, s * .05, '#2f7fe0'); line(ctx, x - s * .45, y - s, x + s * .45, y - s, s * .06, '#2f7fe0');
  for (const [k, ph] of [[-.2, 0], [.2, 1.8]]) { const a = Math.sin(t * 2.4 + ph) * .25 * swing, sx = x + k * s + Math.sin(a) * s * .7, sy = y - s + Math.cos(a) * s * .7;
    line(ctx, x + k * s - s * .06, y - s, sx - s * .07, sy, s * .012); line(ctx, x + k * s + s * .06, y - s, sx + s * .07, sy, s * .012); rrect(ctx, sx - s * .09, sy - s * .015, s * .18, s * .04, s * .015); fillStroke(ctx, '#e8352e', s * .015); }
}
function drawBench(ctx, x, y, s) {
  for (const sd of [-1, 1]) line(ctx, x + sd * s * .4, y, x + sd * s * .4, y - s * .25, s * .04);
  rrect(ctx, x - s * .5, y - s * .3, s, s * .07, s * .02); fillStroke(ctx, '#c98a52', s * .02);
  for (let i = 0; i < 2; i++) { rrect(ctx, x - s * .5, y - s * (.48 + i * .1), s, s * .07, s * .02); fillStroke(ctx, '#c98a52', s * .02); }
}
function drawPark(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000; applyCam(ctx, cam, .3);
  const g = ctx.createLinearGradient(0, -600, 0, fy); g.addColorStop(0, '#3ea6ee'); g.addColorStop(1, '#c9ecfb'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  drawSun(ctx, 860, 120, 70, t, .8); drawCloud(ctx, 200 + (t * 10) % 60, 220, 70, 3); drawCloud(ctx, 720 - (t * 6) % 40, 360, 50, 7);
  applyCam(ctx, cam, .6);
  ctx.beginPath(); ctx.moveTo(-1600, fy - 60); for (let x = -1600; x <= 2700; x += 100) ctx.lineTo(x, fy - 140 - Math.sin(x * .004) * 70 - Math.sin(x * .011) * 25); ctx.lineTo(2700, fy + 400); ctx.lineTo(-1600, fy + 400); ctx.closePath(); fillStroke(ctx, '#8fd16a', 6);
  for (const tx of [-300, 60, 980, 1350]) drawTree(ctx, tx, fy - 90, 230, '#4fb86a');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#6cc35a'; ctx.fillRect(-1600, fy - 20, 4300, 2600); line(ctx, -1600, fy - 20, 2700, fy - 20, 6);
  const R = rng(4); ctx.strokeStyle = 'rgba(40,110,40,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 90; i++) { const gx = -1200 + R() * 3400, gy = fy + R() * 1500; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 8, gy - 20); ctx.moveTo(gx, gy); ctx.lineTo(gx + 8, gy - 18); ctx.stroke(); }
  // sandy path
  ctx.beginPath(); ctx.moveTo(380, fy - 20); ctx.lineTo(700, fy - 20); ctx.lineTo(1500, 2800); ctx.lineTo(-400, 2800); ctx.closePath(); fillStroke(ctx, '#f2d59a', 6);
  if (o.slide !== false) drawSlide(ctx, o.slideX || 120, fy + 60, 520);
  if (o.swing !== false) drawSwing(ctx, o.swingX || 900, fy + 40, 480, t, o.swingOn == null ? 1 : o.swingOn);
  if (o.bench) drawBench(ctx, o.bench[0], o.bench[1], o.bench[2] || 420);
}

// festival at sunset: purple-orange sky, stage with truss + light beams, crowd silhouettes, bunting, grass. fy = ground line
function drawFestival(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000, beat = o.beat == null ? t * 124 / 60 : o.beat;
  applyCam(ctx, cam, .3);
  const g = ctx.createLinearGradient(0, -700, 0, fy); g.addColorStop(0, '#4a2f9e'); g.addColorStop(.55, '#ff7a59'); g.addColorStop(1, '#ffd27a'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  circle(ctx, 300, fy - 330, 150); ctx.fillStyle = '#ffb347'; ctx.fill(); circle(ctx, 300, fy - 330, 110); ctx.fillStyle = '#ffd27a'; ctx.fill();
  for (let i = 0; i < 14; i++) { const R = rng(i + 3); circle(ctx, -400 + R() * 2000, -500 + R() * 600, 3 + R() * 3); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
  applyCam(ctx, cam, .55);
  // stage
  const sx = 640, sy = fy - 220, sw = 1100;
  rrect(ctx, sx - sw / 2, sy - 520, sw, 520, 10); fillStroke(ctx, '#2a1f45', 8);
  for (let k = 0; k < 2; k++) { const lx = sx - sw / 2 + 20 + k * (sw - 40); line(ctx, lx, sy, lx, sy - 600, 14, '#8a93a6'); }
  line(ctx, sx - sw / 2, sy - 590, sx + sw / 2, sy - 590, 16, '#8a93a6');
  for (let i = 0; i < 10; i++) { const x0 = sx - sw / 2 + i * sw / 10; line(ctx, x0, sy - 600, x0 + sw / 20, sy - 580, 5, '#8a93a6'); line(ctx, x0 + sw / 20, sy - 580, x0 + sw / 10, sy - 600, 5, '#8a93a6'); }
  rrect(ctx, sx - 260, sy - 500, 520, 90, 20); fillStroke(ctx, '#ff5fa8', 7); text(ctx, 'STICK FEST', sx, sy - 452, 62, '#fff', INK, 8);
  for (const sd of [-1, 1]) { rrect(ctx, sx + sd * 430 - 70, sy - 300, 140, 300, 12); fillStroke(ctx, '#1a1426', 6); for (const yy of [-230, -110]) { circle(ctx, sx + sd * 430, sy + yy, 46 + 3 * Math.max(0, Math.sin(beat * Math.PI * 2))); fillStroke(ctx, '#3a2f55', 6); } }
  // light beams
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ['#ff5fa8', '#5fd3ff', '#ffd23a', '#7dff8a'].forEach((col, i) => { const a = Math.sin(t * .9 + i * 1.7) * .5, x0 = sx - 390 + i * 260, y0 = sy - 560; ctx.save(); ctx.translate(x0, y0); ctx.rotate(a); ctx.globalAlpha = .28; const bg = ctx.createLinearGradient(0, 0, 0, 1300); bg.addColorStop(0, col); bg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = bg; path(ctx, [[-14, 0], [14, 0], [170, 1300], [-170, 1300]]); ctx.fill(); ctx.restore(); });
  ctx.restore();
  rrect(ctx, sx - sw / 2 - 30, sy - 10, sw + 60, 60, 8); fillStroke(ctx, '#3a2f55', 6);
  applyCam(ctx, cam, .8);
  // crowd silhouettes, bouncing on the beat
  const R2 = rng(9);
  for (let row = 0; row < 2; row++) for (let i = 0; i < 16; i++) {
    const x = -500 + i * 150 + row * 75 + R2() * 40, by = fy - 120 + row * 70, b = Math.abs(Math.sin((beat + R2()) * Math.PI)) * 18 * (o.crowd == null ? 1 : o.crowd), up = R2() > .55;
    ctx.fillStyle = row ? '#3a2558' : '#2a1b40';
    rrect(ctx, x - 34, by - 150 - b, 68, 150, 30); ctx.fill(); circle(ctx, x, by - 185 - b, 34); ctx.fill();
    if (up) { line(ctx, x - 26, by - 135 - b, x - 50, by - 230 - b - b * .5, 14, ctx.fillStyle); line(ctx, x + 26, by - 135 - b, x + 50, by - 230 - b - b * .5, 14, ctx.fillStyle); }
  }
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#4caf50'; ctx.fillRect(-1600, fy - 40, 4300, 2600); line(ctx, -1600, fy - 40, 2700, fy - 40, 6);
  const R = rng(5); ctx.strokeStyle = 'rgba(20,80,20,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 80; i++) { const gx = -1200 + R() * 3400, gy = fy + R() * 1500; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 8, gy - 20); ctx.moveTo(gx, gy); ctx.lineTo(gx + 8, gy - 18); ctx.stroke(); }
  // bunting across the top
  if (o.bunting !== false) { ctx.beginPath(); ctx.moveTo(-200, 120); ctx.quadraticCurveTo(540, 300, 1280, 120); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    const cols = ['#ff5fa8', '#ffd23a', '#5fd3ff', '#7dff8a']; for (let i = 0; i < 12; i++) { const k = i / 11, x = lerp(-200, 1280, k), y = (1 - k) * (1 - k) * 120 + 2 * (1 - k) * k * 300 + k * k * 120; path(ctx, [[x - 30, y], [x + 30, y], [x + Math.sin(t * 3 + i) * 4, y + 70]]); fillStroke(ctx, cols[i % 4], 5); } }
}
function cooler(ctx, x, y, s) { rrect(ctx, x - s * .5, y - s * .5, s, s * .5, s * .06); fillStroke(ctx, '#2f7fe0', s * .03); rrect(ctx, x - s * .54, y - s * .6, s * 1.08, s * .14, s * .05); fillStroke(ctx, '#ffffff', s * .03); }
