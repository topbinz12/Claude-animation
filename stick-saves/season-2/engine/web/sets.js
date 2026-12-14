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

// supermarket aisle: cream wall, strip lights, hanging aisle sign, a long shelf of products, glossy grey floor. fy = floor line
const PROD_COLS = ['#e8352e', '#2f7fe0', '#ffd23a', '#2fb3a1', '#ff8a3d', '#ff5fa8', '#7a4bc4', '#3fa35b', '#ffffff'];
function sCan(ctx, x, y, s, col, lab) {   // y = bottom
  rrect(ctx, x - s * .28, y - s, s * .56, s, s * .08); fillStroke(ctx, col, s * .05);
  rrect(ctx, x - s * .28, y - s, s * .56, s * .12, s * .05); fillStroke(ctx, '#d7dbe3', s * .05);
  if (lab) text(ctx, lab, x, y - s * .48, s * .2, '#fff', INK, s * .04); else { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(x - s * .28 + s * .03, y - s * .62, s * .5, s * .16); }
}
function sBottle(ctx, x, y, s, col) {
  path(ctx, [[x - s * .22, y], [x - s * .22, y - s * .6], [x - s * .08, y - s * .78], [x - s * .08, y - s * .95], [x + s * .08, y - s * .95], [x + s * .08, y - s * .78], [x + s * .22, y - s * .6], [x + s * .22, y]]); fillStroke(ctx, col, s * .05);
  ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(x - s * .2, y - s * .45, s * .4, s * .18);
}
function sBox(ctx, x, y, w, h, col) { rrect(ctx, x - w / 2, y - h, w, h, w * .06); fillStroke(ctx, col, Math.max(3, w * .04)); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x - w * .35, y - h * .7, w * .7, h * .2); }
function sBag(ctx, x, y, s, col) {
  path(ctx, [[x - s * .35, y], [x - s * .3, y - s * .85], [x + s * .3, y - s * .85], [x + s * .35, y]]); fillStroke(ctx, col, s * .05);
  for (let i = 0; i < 5; i++) line(ctx, x - s * .3 + i * s * .15, y - s * .85, x - s * .3 + i * s * .15, y - s * .78, s * .03);
  circle(ctx, x, y - s * .42, s * .14); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
}
function juiceBox(ctx, x, y, s) { rrect(ctx, x - s * .3, y - s, s * .6, s, s * .05); fillStroke(ctx, '#ff8a3d', s * .05); path(ctx, [[x - s * .3, y - s], [x, y - s * 1.15], [x + s * .3, y - s]]); fillStroke(ctx, '#ffd23a', s * .05); circle(ctx, x, y - s * .5, s * .16); fillStroke(ctx, '#ffb347', s * .03); line(ctx, x + s * .12, y - s * 1.08, x + s * .2, y - s * 1.35, s * .05, '#ff5fa8'); }
function sweetsBag(ctx, x, y, s) { sBag(ctx, x, y, s, '#ff5fa8'); for (const [dx, dy, c] of [[-.08, -.45, '#ffd23a'], [.07, -.4, '#2fb3a1'], [0, -.5, '#e8352e']]) { circle(ctx, x + dx * s, y + dy * s, s * .06); fillStroke(ctx, c, s * .02); } }
function sandwich(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  path(ctx, [[-s * .5, s * .25], [s * .5, s * .25], [0, -s * .45]]); fillStroke(ctx, '#f6d28b', s * .05);
  path(ctx, [[-s * .42, s * .14], [s * .42, s * .14], [s * .3, s * .06], [-s * .3, s * .06]]); fillStroke(ctx, '#6cc35a', s * .03);
  path(ctx, [[-s * .4, s * .25], [s * .4, s * .25], [s * .36, s * .17], [-s * .36, s * .17]]); fillStroke(ctx, '#e8352e', s * .03);
  ctx.restore();
}
function trolley(ctx, x, y, s, flip = 1) {   // y = floor
  ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1);
  path(ctx, [[-s * .5, -s * .85], [s * .45, -s * .85], [s * .35, -s * .35], [-s * .42, -s * .35]]); ctx.fillStyle = 'rgba(200,210,225,.35)'; ctx.fill();
  ctx.strokeStyle = '#8a93a6'; ctx.lineWidth = s * .015;
  for (let i = 1; i < 8; i++) { const k = i / 8; ctx.beginPath(); ctx.moveTo(lerp(-s * .5, s * .45, k), -s * .85); ctx.lineTo(lerp(-s * .42, s * .35, k), -s * .35); ctx.stroke(); }
  for (let j = 1; j < 4; j++) { const k = j / 4; ctx.beginPath(); ctx.moveTo(lerp(-s * .5, -s * .42, k), lerp(-s * .85, -s * .35, k)); ctx.lineTo(lerp(s * .45, s * .35, k), lerp(-s * .85, -s * .35, k)); ctx.stroke(); }
  path(ctx, [[-s * .5, -s * .85], [s * .45, -s * .85], [s * .35, -s * .35], [-s * .42, -s * .35]]); ctx.lineWidth = s * .03; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, -s * .42, -s * .35, -s * .4, -s * .08, s * .03); line(ctx, s * .35, -s * .35, s * .3, -s * .08, s * .03); line(ctx, -s * .45, -s * .08, s * .35, -s * .08, s * .03);
  line(ctx, -s * .5, -s * .85, -s * .62, -s * 1.0, s * .03); rrect(ctx, -s * .7, -s * 1.04, s * .16, s * .07, s * .03); fillStroke(ctx, '#e8352e', s * .02);
  for (const wx of [-s * .36, s * .28]) { circle(ctx, wx, -s * .04, s * .045); fillStroke(ctx, '#3a3f4a', s * .02); }
  ctx.restore();
}
function shelfUnit(ctx, x0, x1, fy, seed, kind = 'mix') {
  const R = rng(seed);
  rrect(ctx, x0, fy - 760, x1 - x0, 760, 10); fillStroke(ctx, '#dfe4ec', 7);
  rrect(ctx, x0 - 10, fy - 800, x1 - x0 + 20, 50, 10); fillStroke(ctx, '#2f7fe0', 7);
  for (const sy of [fy - 560, fy - 380, fy - 200, fy - 20]) {
    let x = x0 + 30;
    while (x < x1 - 60) {
      const r = R(), col = PROD_COLS[Math.floor(R() * PROD_COLS.length)];
      const k = kind === 'mix' ? (r < .3 ? 'can' : r < .55 ? 'bottle' : r < .8 ? 'box' : 'bag') : kind;
      if (k === 'can') { sCan(ctx, x + 22, sy - 4, 84, col); x += 56; }
      else if (k === 'bottle') { sBottle(ctx, x + 26, sy - 4, 150, col); x += 62; }
      else if (k === 'box') { sBox(ctx, x + 40, sy - 4, 78, 120 + R() * 30, col); x += 86; }
      else { sBag(ctx, x + 34, sy - 4, 110, col); x += 76; }
    }
    rrect(ctx, x0 - 8, sy - 4, x1 - x0 + 16, 30, 6); fillStroke(ctx, '#f2f4f8', 6);
    for (let px = x0 + 50; px < x1 - 40; px += 170) { rrect(ctx, px, sy + 2, 56, 20, 4); ctx.fillStyle = '#ffd23a'; ctx.fill(); }
  }
}
function drawSupermarket(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000;
  applyCam(ctx, cam, .4);
  ctx.fillStyle = '#f4efe6'; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  ctx.fillStyle = '#e6dccd'; ctx.fillRect(-2000, fy - 1000, 5000, 18);
  for (let i = -3; i < 7; i++) { rrect(ctx, i * 360 + 40, -180, 260, 34, 17); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.save(); ctx.globalAlpha = .25; rrect(ctx, i * 360 + 10, -196, 320, 66, 30); ctx.fillStyle = '#fffbe0'; ctx.fill(); ctx.restore(); }
  if (o.sign !== false) { const sx = o.signX || 560; line(ctx, sx - 150, -160, sx - 150, 0, 5); line(ctx, sx + 150, -160, sx + 150, 0, 5); rrect(ctx, sx - 230, 0, 460, 110, 18); fillStroke(ctx, '#e8352e', 7); text(ctx, o.sign || 'DRINKS + SWEETS', sx, 58, 46, '#fff', INK, 7); }
  applyCam(ctx, cam, .8);
  shelfUnit(ctx, -900, 2000, fy - 10, o.seed || 11);
  applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, fy, 0, fy + 1400); g.addColorStop(0, '#d9dde6'); g.addColorStop(1, '#eef0f5'); ctx.fillStyle = g; ctx.fillRect(-1600, fy, 4300, 2600);
  ctx.strokeStyle = 'rgba(120,130,150,.25)'; ctx.lineWidth = 4; for (let i = -10; i < 22; i++) { ctx.beginPath(); ctx.moveTo(540 + (i * 200 - 540) * .35, fy); ctx.lineTo(540 + (i * 200 - 540) * 2.2, fy + 1600); ctx.stroke(); }
  for (let j = 0; j < 6; j++) { const yy = fy + Math.pow(j / 6, 1.6) * 1500; line(ctx, -1600, yy, 2700, yy, 3, 'rgba(120,130,150,.25)'); }
  ctx.save(); ctx.globalAlpha = .18; for (let i = -3; i < 7; i++) { rrect(ctx, i * 360 + 60, fy + 260, 200, 40, 20); ctx.fillStyle = '#ffffff'; ctx.fill(); } ctx.restore();
  line(ctx, -1600, fy, 2700, fy, 6);
}

// bathroom: aqua tiled wall, mirror cabinet, door (left), bath + striped curtain (right), vanity sink with cupboard, checker floor.
// fy = wall/floor line; o.gy = floor contact for the vanity + people; o.cup = cupboard open 0..1; o.door = door open 0..1; o.water = tap flow 0..1
function sprayBottle(ctx, x, y, s, rot = 0, col = '#ffd23a', lab = 'CLEAN', flip = 1) {   // y = bottom; flip -1 = nozzle points left
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(flip, 1);
  rrect(ctx, -s * .22, -s * .62, s * .44, s * .62, s * .08); fillStroke(ctx, col, s * .04);
  path(ctx, [[-s * .12, -s * .62], [s * .12, -s * .62], [s * .1, -s * .78], [-s * .1, -s * .78]]); fillStroke(ctx, '#ffffff', s * .035);
  path(ctx, [[-s * .1, -s * .78], [s * .3, -s * .8], [s * .32, -s * .9], [-s * .12, -s * .92]]); fillStroke(ctx, '#2f7fe0', s * .035);
  path(ctx, [[s * .02, -s * .8], [s * .14, -s * .66], [s * .06, -s * .64]]); fillStroke(ctx, '#2f7fe0', s * .03);
  rrect(ctx, -s * .17, -s * .5, s * .34, s * .3, s * .04); fillStroke(ctx, '#ffffff', s * .025);
  ctx.save(); ctx.translate(0, -s * .38); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#ff8a3d'; ctx.fillRect(-s * .06, -s * .06, s * .12, s * .12); ctx.lineWidth = s * .015; ctx.strokeStyle = INK; ctx.strokeRect(-s * .06, -s * .06, s * .12, s * .12); ctx.restore();
  ctx.scale(flip, 1); text(ctx, '!', 0, -s * .37, s * .1, INK); text(ctx, lab, 0, -s * .25, s * .07, INK);
  ctx.restore();
}
function jug(ctx, x, y, s, col = '#ffffff', capCol = '#e8352e', lab = 'BLEACH') {
  rrect(ctx, x - s * .3, y - s * .8, s * .6, s * .8, s * .12); fillStroke(ctx, col, s * .04);
  rrect(ctx, x - s * .1, y - s * .95, s * .2, s * .17, s * .04); fillStroke(ctx, capCol, s * .035);
  rrect(ctx, x - s * .24, y - s * .55, s * .48, s * .34, s * .05); fillStroke(ctx, '#ffd23a', s * .025);
  text(ctx, lab, x, y - s * .38, s * .1, INK);
}
function vanity(ctx, x, gy, s, o = {}) {   // s = width
  const h = s * .95, top = gy - h, cup = o.cup || 0;
  rrect(ctx, x - s / 2, top + s * .12, s, h - s * .12, s * .03); fillStroke(ctx, '#f6efe4', s * .02);
  // inside of the cupboard (bottles), then doors
  rrect(ctx, x - s * .44, top + s * .2, s * .88, h - s * .3, s * .02); ctx.fillStyle = '#5a4a5f'; ctx.fill();
  if (cup > 0) { sprayBottle(ctx, x - s * .25, gy - s * .12, s * .3, 0, '#ffd23a'); jug(ctx, x + s * .05, gy - s * .12, s * .32); sprayBottle(ctx, x + s * .3, gy - s * .12, s * .28, 0, '#2fb3a1'); }
  for (const sd of [-1, 1]) { const w = s * .44 * (1 - cup * .85), x0 = sd < 0 ? x - s * .44 : x + s * .44 - w; rrect(ctx, x0, top + s * .2, w, h - s * .3, s * .02); fillStroke(ctx, '#bfe3ea', s * .015); circle(ctx, sd < 0 ? x0 + w - s * .05 : x0 + s * .05, top + s * .5, s * .018); ctx.fillStyle = INK; ctx.fill(); }
  // counter + basin + tap
  rrect(ctx, x - s * .56, top + s * .06, s * 1.12, s * .1, s * .03); fillStroke(ctx, '#ffffff', s * .02);
  ctx.beginPath(); ctx.ellipse(x, top + s * .08, s * .36, s * .05, 0, 0, TAU); ctx.fillStyle = '#d7e6ee'; ctx.fill(); ctx.lineWidth = s * .015; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, x - s * .04, top - s * .2, s * .08, s * .22, s * .03); fillStroke(ctx, '#c9d1dc', s * .015);
  rrect(ctx, x - s * .04, top - s * .2, s * .26, s * .07, s * .03); fillStroke(ctx, '#c9d1dc', s * .015);
  rrect(ctx, x - s * .12, top - s * .26, s * .24, s * .05, s * .02); fillStroke(ctx, '#e8352e', s * .012);
  const w = o.water || 0; if (w > 0) { const sx = x + s * .18, t = o.t || 0; ctx.save(); ctx.globalAlpha = .85 * w; ctx.fillStyle = '#8fd0ff';
    ctx.beginPath(); ctx.moveTo(sx - s * .025, top - s * .13); ctx.lineTo(sx + s * .025, top - s * .13); ctx.lineTo(sx + s * .02 + Math.sin(t * 20) * 2, top + s * .07); ctx.lineTo(sx - s * .02, top + s * .07); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = s * .006; for (let i = 0; i < 3; i++) { const yy = top - s * .1 + ((t * 2 + i / 3) % 1) * s * .17; line(ctx, sx - s * .008, yy, sx - s * .008, yy + s * .03, s * .006, '#ffffff'); } ctx.restore(); }
  return { tapX: x + s * .18, tapY: top - s * .13, rimY: top + s * .06 };
}
function drawBathroom(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000, gy = o.gy || 1200;
  applyCam(ctx, cam, .5);
  ctx.fillStyle = '#eaf8f7'; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  ctx.fillStyle = '#bfe9ee'; ctx.fillRect(-2000, fy - 760, 5000, 760);
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 5; for (let x = -2000; x < 3000; x += 90) line(ctx, x, fy - 760, x, fy, 5, 'rgba(255,255,255,.9)'); for (let y = fy - 760; y < fy; y += 90) line(ctx, -2000, y, 3000, y, 5, 'rgba(255,255,255,.9)');
  ctx.fillStyle = '#2fb3a1'; ctx.fillRect(-2000, fy - 780, 5000, 22);
  // door (left)
  const dx = o.doorX == null ? -40 : o.doorX, dw = 300, dop = o.door || 0;
  rrect(ctx, dx - 20, fy - 900, dw + 40, 900, 8); fillStroke(ctx, '#ffffff', 7); ctx.fillStyle = '#3a2f45'; ctx.fillRect(dx, fy - 880, dw, 880);
  if (o.doorFig) o.doorFig(ctx, dx + dw / 2, fy);
  const vis = dw * (1 - dop * .8); rrect(ctx, dx, fy - 880, vis, 880, 6); fillStroke(ctx, '#f2b76f', 6); circle(ctx, dx + vis - 30, fy - 430, 14); ctx.fillStyle = INK; ctx.fill();
  // mirror cabinet over the sink
  const mx = o.sinkX || 600; rrect(ctx, mx - 170, fy - 1080, 340, 300, 20); fillStroke(ctx, '#ffffff', 7); rrect(ctx, mx - 145, fy - 1055, 290, 250, 12); ctx.fillStyle = '#d7f2fb'; ctx.fill();
  ctx.save(); ctx.globalAlpha = .7; line(ctx, mx - 100, fy - 1020, mx - 40, fy - 960, 10, '#ffffff'); line(ctx, mx - 60, fy - 1030, mx - 20, fy - 990, 8, '#ffffff'); ctx.restore();
  // towel rail
  line(ctx, 1000, fy - 520, 1260, fy - 520, 10, '#9aa3b5'); rrect(ctx, 1030, fy - 525, 200, 260, 12); fillStroke(ctx, '#ff8fb8', 6); line(ctx, 1030, fy - 330, 1230, fy - 330, 8, '#ffffff');
  applyCam(ctx, cam, .8);
  // bath + curtain (right)
  rrect(ctx, 1150, fy - 330, 900, 360, 60); fillStroke(ctx, '#ffffff', 8); line(ctx, 1100, fy - 1200, 2100, fy - 1200, 10, '#9aa3b5');
  for (let i = 0; i < 6; i++) { const x0 = 1120 + i * 70 + Math.sin(t * 1.2 + i) * 4; rrect(ctx, x0, fy - 1190, 70, 820, 10); ctx.fillStyle = i % 2 ? '#ffffff' : '#5fd3ff'; ctx.fill(); }
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.strokeRect(1120, fy - 1190, 420, 820);
  applyCam(ctx, cam, 1);
  tileFloor(ctx, fy, 540, 2600, 16, 9, '#ffffff', '#bfe3ea');
  ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(-1600, fy, 4300, 14);
  return vanity(ctx, o.sinkX || 600, gy, o.sinkW || 420, { cup: o.cup || 0, water: o.water || 0, t });
}
function stool(ctx, x, gy, w, h) { rrect(ctx, x - w / 2, gy - h, w, h * .25, h * .08); fillStroke(ctx, '#5fd3ff', 6); for (const sd of [-1, 1]) line(ctx, x + sd * w * .35, gy - h * .75, x + sd * w * .4, gy, 10); }

// utility room: lavender wall, window, high cupboard (o.lock), counter over a washing machine + open dishwasher, laundry basket, vinyl floor
function pod(ctx, x, y, s, rot = 0, bite = false) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .5, -s * .4, s, s * .8, s * .3); fillStroke(ctx, '#ffffff', s * .07);
  ctx.save(); rrect(ctx, -s * .5, -s * .4, s, s * .8, s * .3); ctx.clip();
  ctx.fillStyle = '#2f7fe0'; ctx.beginPath(); ctx.ellipse(-s * .2, 0, s * .32, s * .5, .3, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3fb35b'; ctx.beginPath(); ctx.ellipse(s * .25, s * .05, s * .25, s * .45, -.2, 0, TAU); ctx.fill();
  if (bite) { ctx.globalCompositeOperation = 'destination-out'; for (const [bx, by] of [[s * .5, -s * .3], [s * .38, -s * .44], [s * .58, -s * .12]]) { circle(ctx, bx, by, s * .16); ctx.fill(); } }
  ctx.restore();
  rrect(ctx, -s * .5, -s * .4, s, s * .8, s * .3); ctx.lineWidth = s * .07; ctx.strokeStyle = INK; if (!bite) ctx.stroke();
  ctx.restore();
}
function podTub(ctx, x, y, s, open = 0, lab = 'PODS') {   // y = bottom
  rrect(ctx, x - s * .5, y - s * .8, s, s * .8, s * .1); fillStroke(ctx, '#ff8a3d', s * .04);
  rrect(ctx, x - s * .36, y - s * .62, s * .72, s * .36, s * .05); fillStroke(ctx, '#ffffff', s * .025); text(ctx, lab, x, y - s * .44, s * .2, INK);
  ctx.save(); ctx.translate(x - s * .52, y - s * .8); ctx.rotate(-open * 1.2); rrect(ctx, 0, -s * .12, s * 1.04, s * .14, s * .05); fillStroke(ctx, '#2f7fe0', s * .035); ctx.restore();
}
function drawUtility(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000;
  applyCam(ctx, cam, .5);
  ctx.fillStyle = '#e6dcf7'; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-2000, fy - 330, 5000, 330); for (let x = -2000; x < 3000; x += 70) line(ctx, x, fy - 330, x, fy, 4, 'rgba(120,100,160,.25)'); line(ctx, -2000, fy - 330, 3000, fy - 330, 6);
  // window
  rrect(ctx, 820, fy - 1020, 360, 380, 16); fillStroke(ctx, '#ffffff', 8); rrect(ctx, 845, fy - 995, 310, 330, 8); ctx.fillStyle = '#bfe9ff'; ctx.fill(); line(ctx, 1000, fy - 995, 1000, fy - 665, 8, '#ffffff'); line(ctx, 845, fy - 830, 1155, fy - 830, 8, '#ffffff');
  drawCloud(ctx, 940 + (t * 8) % 40, fy - 900, 40, 3);
  // high cupboard (pods go up here, with a lock)
  rrect(ctx, 120, fy - 1160, 520, 300, 14); fillStroke(ctx, '#ffd27a', 8); line(ctx, 380, fy - 1160, 380, fy - 860, 6);
  for (const kx of [350, 410]) { circle(ctx, kx, fy - 1010, 12); ctx.fillStyle = INK; ctx.fill(); }
  if (o.lock) { const p = o.lock; ctx.save(); ctx.translate(380, fy - 990); ctx.scale(p, p); rrect(ctx, -34, -10, 68, 56, 10); fillStroke(ctx, '#ffd23a', 6); ctx.beginPath(); ctx.arc(0, -10, 22, Math.PI, 0); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  if (o.tubUp) podTub(ctx, 250, fy - 1175, 150);
  // drying rack + socks
  line(ctx, 1250, fy - 700, 1600, fy - 700, 6, '#9aa3b5'); for (let i = 0; i < 4; i++) { const sx = 1280 + i * 80; rrect(ctx, sx, fy - 700, 40, 110, 14); fillStroke(ctx, ['#ff5fa8', '#5fd3ff', '#ffd23a', '#7dd321'][i], 5); }
  applyCam(ctx, cam, .85);
  // counter over washing machine + dishwasher
  rrect(ctx, -300, fy - 470, 1300, 50, 10); fillStroke(ctx, '#c98a52', 7);
  // washing machine
  rrect(ctx, -260, fy - 420, 400, 420, 16); fillStroke(ctx, '#ffffff', 7); rrect(ctx, -240, fy - 405, 360, 60, 8); fillStroke(ctx, '#eef0f5', 5); circle(ctx, 80, fy - 375, 14); fillStroke(ctx, '#e8352e', 4);
  circle(ctx, -60, fy - 180, 120); fillStroke(ctx, '#d7dbe3', 8); circle(ctx, -60, fy - 180, 92); ctx.fillStyle = '#9fc7e8'; ctx.fill();
  ctx.save(); circle(ctx, -60, fy - 180, 92); ctx.clip(); for (let i = 0; i < 4; i++) { const a = t * 3 + i * 1.6; rrect(ctx, -60 + Math.cos(a) * 45 - 30, fy - 180 + Math.sin(a) * 45 - 18, 60, 36, 14); ctx.fillStyle = ['#ff5fa8', '#ffd23a', '#7dd321', '#ffffff'][i]; ctx.fill(); } ctx.restore();
  circle(ctx, -60, fy - 180, 92); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  // dishwasher (o.dw open 0..1: door drops down toward the viewer)
  const dx = 180, dwW = 420, dop = o.dw == null ? 1 : o.dw;
  rrect(ctx, dx, fy - 420, dwW, 420, 10); ctx.fillStyle = '#3a3f4a'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  if (dop > .3) { for (const ry of [fy - 330, fy - 160]) { line(ctx, dx + 20, ry, dx + dwW - 20, ry, 6, '#c9d1dc'); for (let i = 0; i < 6; i++) { circle(ctx, dx + 60 + i * 60, ry - 50, 42); fillStroke(ctx, '#ffffff', 5); } } }
  const dh = 400 * (1 - dop) + 90 * dop; rrect(ctx, dx - 10, fy - dh * (1 - dop) - (dop > .5 ? 0 : 0) - 10 * dop, dwW + 20, dh, 12);
  if (dop > .5) { path(ctx, [[dx - 30, fy - 10], [dx + dwW + 30, fy - 10], [dx + dwW + 80, fy + 120], [dx - 80, fy + 120]]); fillStroke(ctx, '#d7dbe3', 7); rrect(ctx, dx + dwW / 2 - 70, fy + 70, 140, 24, 10); fillStroke(ctx, '#9aa3b5', 5); }
  else { rrect(ctx, dx - 10, fy - 420, dwW + 20, 420, 12); fillStroke(ctx, '#d7dbe3', 7); rrect(ctx, dx + dwW / 2 - 70, fy - 395, 140, 24, 10); fillStroke(ctx, '#9aa3b5', 5); }
  if (o.tubCounter) podTub(ctx, 700, fy - 470, 170, o.tubOpen || 0);
  // laundry basket
  path(ctx, [[1150, fy], [1450, fy], [1480, fy - 200], [1120, fy - 200]]); fillStroke(ctx, '#7dd3e8', 7); for (let i = 1; i < 5; i++) line(ctx, 1120 + i * 72, fy - 190, 1150 + i * 60, fy - 10, 4, 'rgba(0,0,0,.3)');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#c9cfe0'; ctx.fillRect(-1600, fy, 4300, 2600); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(-1600, fy, 4300, 14);
  for (let j = 0; j < 7; j++) { const yy = fy + Math.pow(j / 7, 1.6) * 1500; line(ctx, -1600, yy, 2700, yy, 3, 'rgba(90,90,130,.18)'); }
  for (let i = -10; i < 22; i++) line(ctx, 540 + (i * 180 - 540) * .4, fy, 540 + (i * 180 - 540) * 2.4, fy + 1600, 3, 'rgba(90,90,130,.14)');
  line(ctx, -1600, fy, 2700, fy, 6);
}

// ---------- campsite at night (S2E9) ----------
function flame(ctx, x, y, s, t, seed = 1, a = 1) {   // y = base; flickering cartoon flame, s = height
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const f = (k, w, h, col) => { const wob = Math.sin(t * 13 + seed * 2.1 + k) * .1, hh = h * (1 + .12 * Math.sin(t * 17 + seed * 3 + k * 2));
    ctx.beginPath(); ctx.moveTo(x - w * s, y); ctx.bezierCurveTo(x - w * s * 1.2, y - hh * s * .45, x + (wob - w * .4) * s, y - hh * s * .7, x + wob * s, y - hh * s);
    ctx.bezierCurveTo(x + (wob + w * .4) * s, y - hh * s * .7, x + w * s * 1.2, y - hh * s * .45, x + w * s, y); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  f(0, .42, 1, '#ff5a1f'); f(1, .3, .72, '#ffb21f'); f(2, .16, .42, '#fff3a8');
  ctx.restore();
}
function campfire(ctx, x, y, s, t, fire = 1) {   // y = ground, s = ring width
  const g = ctx.createRadialGradient(x, y - s * .3, 0, x, y - s * .3, s * 2.4); g.addColorStop(0, `rgba(255,160,60,${.5 * fire})`); g.addColorStop(1, 'rgba(255,160,60,0)');
  ctx.fillStyle = g; ctx.fillRect(x - s * 2.4, y - s * 2.7, s * 4.8, s * 4.8);
  for (const [r, c] of [[.35, '#7a4a2a'], [-.35, '#8a5a3a']]) { ctx.save(); ctx.translate(x, y - s * .1); ctx.rotate(r); rrect(ctx, -s * .42, -s * .07, s * .84, s * .14, s * .06); fillStroke(ctx, c, s * .025); ctx.restore(); }
  if (fire > 0) { flame(ctx, x - s * .14, y - s * .14, s * .62 * fire, t, 1); flame(ctx, x + s * .16, y - s * .14, s * .55 * fire, t, 4); flame(ctx, x, y - s * .14, s * .9 * fire, t, 7);
    for (let i = 0; i < 6; i++) { const k = (t * .7 + i / 6) % 1, R = rng(i + 11); circle(ctx, x + (R() - .5) * s * .6 + Math.sin(t * 3 + i) * s * .08, y - s * (.4 + k * 1.6), s * .018 * (1 - k)); ctx.fillStyle = `rgba(255,220,120,${(1 - k) * fire})`; ctx.fill(); } }
  for (let i = -3; i <= 3; i++) { ellipse(ctx, x + i * s * .16, y + s * .02 + Math.abs(i) * -s * .01, s * .1, s * .07); fillStroke(ctx, i % 2 ? '#8b8f9c' : '#a3a8b5', s * .02); }
}
function logSeat(ctx, x, y, w, s) { rrect(ctx, x - w / 2, y - s * .3, w, s * .3, s * .14); fillStroke(ctx, '#8a5a3a', s * .04); ellipse(ctx, x + w / 2 - s * .06, y - s * .15, s * .1, s * .14); fillStroke(ctx, '#e0b07a', s * .03); circle(ctx, x + w / 2 - s * .06, y - s * .15, s * .05); ctx.lineWidth = s * .015; ctx.strokeStyle = '#8a5a3a'; ctx.stroke(); }
function waterBottle(ctx, x, y, s, rot = 0) {   // y = bottom; big 5 l camping bottle
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .3, -s, s * .6, s, s * .1); fillStroke(ctx, 'rgba(190,235,255,.9)', s * .035);
  ctx.save(); rrect(ctx, -s * .3, -s, s * .6, s, s * .1); ctx.clip(); ctx.fillStyle = 'rgba(95,200,255,.75)'; ctx.fillRect(-s * .3, -s * .62, s * .6, s); ctx.restore();
  rrect(ctx, -s * .3, -s * .55, s * .6, s * .2, s * .03); fillStroke(ctx, '#2f7fe0', s * .02); text(ctx, 'WATER', 0, -s * .44, s * .12, '#fff');
  rrect(ctx, -s * .1, -s * 1.12, s * .2, s * .14, s * .03); fillStroke(ctx, '#2f7fe0', s * .025);
  ctx.restore();
}
function nightGrade(ctx, fx, fy, r, k = 1) {   // screen space: darken toward the edges, warm near the fire
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply';
  const g = ctx.createRadialGradient(fx, fy, r * .2, fx, fy, r * 1.6); g.addColorStop(0, '#ffffff'); g.addColorStop(1, k > 0 ? '#5b64a8' : '#ffffff'); ctx.globalAlpha = k; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'screen'; const w = ctx.createRadialGradient(fx, fy, 0, fx, fy, r); w.addColorStop(0, 'rgba(255,140,40,.28)'); w.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = w; ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
function drawCampsite(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000;
  applyCam(ctx, cam, .2);
  const g = ctx.createLinearGradient(0, -800, 0, fy); g.addColorStop(0, '#0f1638'); g.addColorStop(.7, '#2b2f6e'); g.addColorStop(1, '#4b3f7e'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  for (let i = 0; i < 60; i++) { const R = rng(i + 21), tw = .5 + .5 * Math.sin(t * (1 + R() * 2) + i); circle(ctx, -600 + R() * 2400, -900 + R() * 1500, 2 + R() * 3.5); ctx.fillStyle = `rgba(255,255,230,${.35 + .6 * tw})`; ctx.fill(); }
  circle(ctx, 820, fy - 900, 90); ctx.fillStyle = '#fff6d8'; ctx.fill(); circle(ctx, 860, fy - 930, 80); ctx.fillStyle = '#1b2150'; ctx.fill();
  applyCam(ctx, cam, .45);
  ctx.fillStyle = '#1d2a4a'; ctx.beginPath(); ctx.moveTo(-1500, fy); for (let x = -1500; x <= 2600; x += 200) ctx.lineTo(x, fy - 260 - 90 * Math.sin(x * .004)); ctx.lineTo(2600, fy); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 26; i++) { const R = rng(i + 40), x = -1300 + i * 150 + R() * 60, h = 330 + R() * 260; path(ctx, [[x - h * .26, fy - 60], [x, fy - 60 - h], [x + h * .26, fy - 60]]); ctx.fillStyle = i % 2 ? '#142038' : '#18263f'; ctx.fill(); }
  applyCam(ctx, cam, .75);
  // tents + string lights
  for (const [tx, col, w] of [[-120, '#ff8a3d', 420], [1180, '#2fb3a1', 380]]) { path(ctx, [[tx - w / 2, fy - 10], [tx, fy - w * .78], [tx + w / 2, fy - 10]]); fillStroke(ctx, col, 8); path(ctx, [[tx - w * .12, fy - 10], [tx, fy - w * .5], [tx + w * .12, fy - 10]]); ctx.fillStyle = 'rgba(20,15,30,.6)'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-200, fy - 470); ctx.quadraticCurveTo(540, fy - 330, 1300, fy - 470); ctx.lineWidth = 4; ctx.strokeStyle = '#2a2440'; ctx.stroke();
  for (let i = 0; i <= 14; i++) { const u = i / 14, x = -200 + u * 1500, y = (1 - u) * (1 - u) * (fy - 470) + 2 * u * (1 - u) * (fy - 330) + u * u * (fy - 470) + 14; circle(ctx, x, y, 11); ctx.fillStyle = ['#ffd23a', '#ff8fb8', '#7dd3e8'][i % 3]; ctx.fill(); }
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#2c4a3e'; ctx.fillRect(-1600, fy, 4300, 2600);
  for (let j = 0; j < 40; j++) { const R = rng(j + 70), x = -900 + R() * 2600, y = fy + 30 + R() * 700; for (const d of [-14, 0, 14]) line(ctx, x, y, x + d, y - 26, 5, '#3f6b55'); }
  line(ctx, -1600, fy, 2700, fy, 6);
  if (o.fireX != null) campfire(ctx, o.fireX, o.fireY || fy + 160, o.fireS || 300, t, o.fire == null ? 1 : o.fire);
}

// ---------- snowy street at dusk + cottage front room (S2E10) ----------
function snowfall(ctx, t, n = 70, a = 1, seed = 5, big = 1) {   // screen space
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const R = rng(i * 7 + seed), sp = 60 + R() * 90, r = (3 + R() * 7) * big, x = (R() * 1200 + Math.sin(t * .8 + i) * 30) % 1200 - 60, y = ((R() * 2100 + t * sp) % 2100) - 90;
    circle(ctx, x, y, r); ctx.fillStyle = `rgba(255,255,255,${(.55 + R() * .4) * a})`; ctx.fill(); }
  ctx.restore();
}
function snowCap(ctx, x, y, w, h = 26) { ctx.beginPath(); ctx.moveTo(x - 8, y + 6); for (let i = 0; i <= 6; i++) ctx.quadraticCurveTo(x + (i - .5) * w / 6, y - h, x + i * w / 6, y + (i % 2 ? 4 : -2)); ctx.lineTo(x + w + 8, y + 6); ctx.closePath(); ctx.fillStyle = '#f4f8ff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
function orange(ctx, x, y, r, rot = 0) { circle(ctx, x, y, r); fillStroke(ctx, '#ff9a2e', r * .14); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ellipse(ctx, r * .2, -r * .95, r * .32, r * .14); ctx.fillStyle = '#3fa35b'; ctx.fill(); ctx.restore(); circle(ctx, x - r * .3, y - r * .3, r * .18); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill(); }
function streetLamp(ctx, x, gy, h, on = 1) {
  const g = ctx.createRadialGradient(x + 40, gy - h + 40, 0, x + 40, gy - h + 40, 320); g.addColorStop(0, `rgba(255,214,120,${.45 * on})`); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - 300, gy - h - 280, 680, 640);
  line(ctx, x, gy, x, gy - h, 16, '#2d3550'); line(ctx, x, gy - h, x + 60, gy - h + 10, 12, '#2d3550'); path(ctx, [[x + 30, gy - h + 10], [x + 90, gy - h + 10], [x + 76, gy - h + 60], [x + 44, gy - h + 60]]); fillStroke(ctx, '#ffe9a6', 6);
}
function busStop(ctx, x, gy, w) {
  rrect(ctx, x - w / 2, gy - 560, w, 40, 10); fillStroke(ctx, '#2d3550', 6); snowCap(ctx, x - w / 2, gy - 562, w, 22);
  for (const sx of [-1, 1]) line(ctx, x + sx * (w / 2 - 20), gy - 520, x + sx * (w / 2 - 20), gy, 12, '#2d3550');
  rrect(ctx, x - w / 2 + 30, gy - 500, w - 60, 300, 8); ctx.fillStyle = 'rgba(190,225,255,.35)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#2d3550'; ctx.stroke();
  rrect(ctx, x - w / 2 + 50, gy - 190, w - 100, 26, 8); fillStroke(ctx, '#8a5a3a', 5); line(ctx, x - w / 2 + 80, gy - 170, x - w / 2 + 80, gy, 8, '#2d3550'); line(ctx, x + w / 2 - 80, gy - 170, x + w / 2 - 80, gy, 8, '#2d3550');
  circle(ctx, x + w / 2 + 40, gy - 600, 54); fillStroke(ctx, '#2f7fe0', 7); text(ctx, 'BUS', x + w / 2 + 40, gy - 596, 36, '#fff'); line(ctx, x + w / 2 + 40, gy - 546, x + w / 2 + 40, gy, 10, '#2d3550');
}
function drawSnowStreet(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000;
  applyCam(ctx, cam, .2);
  const g = ctx.createLinearGradient(0, -800, 0, fy); g.addColorStop(0, '#1f2b6b'); g.addColorStop(.6, '#6d5aa8'); g.addColorStop(1, '#f0a3a8'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  for (let i = 0; i < 30; i++) { const R = rng(i + 90); circle(ctx, -500 + R() * 2200, -700 + R() * 700, 2 + R() * 3); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }
  applyCam(ctx, cam, .5);
  for (let i = 0; i < 12; i++) { const x = -900 + i * 300, h = 380 + (i % 3) * 70; rrect(ctx, x, fy - h, 280, h, 4); ctx.fillStyle = '#3a3870'; ctx.fill(); snowCap(ctx, x, fy - h, 280, 18); for (let k = 0; k < 2; k++) { rrect(ctx, x + 50 + k * 120, fy - h + 80, 60, 70, 6); ctx.fillStyle = (i + k) % 3 ? '#ffd27a' : '#4a4888'; ctx.fill(); } }
  applyCam(ctx, cam, .82);
  const cols = ['#c96a4a', '#5f8fd0', '#e0b04a', '#8ac06a', '#c96a4a'];
  for (let i = 0; i < 5; i++) { const x = -420 + i * 400, h = 640;
    rrect(ctx, x, fy - h, 390, h, 6); fillStroke(ctx, cols[i], 7); path(ctx, [[x - 20, fy - h], [x + 195, fy - h - 150], [x + 410, fy - h]]); fillStroke(ctx, '#5a4a6a', 7); snowCap(ctx, x - 10, fy - h - 10, 410, 30);
    for (const wx of [x + 50, x + 230]) { rrect(ctx, wx, fy - h + 110, 110, 130, 8); fillStroke(ctx, '#ffd27a', 6); line(ctx, wx + 55, fy - h + 110, wx + 55, fy - h + 240, 5); snowCap(ctx, wx - 6, fy - h + 240, 122, 12); }
    const dx = x + 140;
    if (i === 3) { if (o.doorOpen) { rrect(ctx, dx, fy - 300, 110, 300, 6); ctx.fillStyle = '#ffd98a'; ctx.fill(); path(ctx, [[dx, fy - 300], [dx - 50 * o.doorOpen, fy - 290], [dx - 50 * o.doorOpen, fy + 10], [dx, fy]]); fillStroke(ctx, '#e8352e', 6); } else { rrect(ctx, dx, fy - 300, 110, 300, 6); fillStroke(ctx, '#e8352e', 6); circle(ctx, dx + 88, fy - 150, 8); ctx.fillStyle = '#ffd23a'; ctx.fill(); }
      rrect(ctx, dx - 10, fy - 330, 130, 30, 6); fillStroke(ctx, '#ffffff', 5); }
    else { rrect(ctx, dx, fy - 300, 110, 300, 6); fillStroke(ctx, ['#2f7fe0', '#2fb3a1', '#7a4bc4', '', '#2f7fe0'][i], 6); circle(ctx, dx + 88, fy - 150, 8); ctx.fillStyle = '#ffd23a'; ctx.fill(); }
  }
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#e9effa'; ctx.fillRect(-1600, fy, 4300, 2600); ctx.fillStyle = 'rgba(110,130,190,.25)'; ctx.fillRect(-1600, fy, 4300, 18);
  line(ctx, -1600, fy + 60, 2700, fy + 60, 5, 'rgba(110,130,190,.5)');
  for (let i = 0; i < 18; i++) { const R = rng(i + 120); ellipse(ctx, -600 + R() * 2400, fy + 260 + R() * 600, 26, 12); ctx.fillStyle = 'rgba(120,140,200,.22)'; ctx.fill(); }
  for (const [bx, bw] of [[-300, 520], [1250, 600]]) { ellipse(ctx, bx, fy + 70, bw / 2, 70); fillStroke(ctx, '#f7faff', 6); }
  if (o.lamp !== false) streetLamp(ctx, o.lampX || 640, fy + 40, 760);
  if (o.bus !== false) busStop(ctx, o.busX || 230, fy + 60, 460);
}
function armchair(ctx, x, by, w = 440, col = '#3f9a6b') {
  rrect(ctx, x - w / 2 + 30, by - 560, w - 60, 360, 60); fillStroke(ctx, col, 7);
  rrect(ctx, x - w / 2 + 40, by - 250, w - 80, 120, 26); fillStroke(ctx, '#56b583', 7);
  for (const s of [-1, 1]) rrect(ctx, x + s * (w / 2 - 30) - 50, by - 360, 100, 330, 40), fillStroke(ctx, '#348659', 7);
  rrect(ctx, x - w / 2 + 50, by - 135, w - 100, 110, 16); fillStroke(ctx, '#348659', 7);
}
function drawCottage(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000; applyCam(ctx, cam, 1);
  ctx.fillStyle = '#f4d9a8'; ctx.fillRect(-1600, -2600, 4300, fy + 2600);
  for (let y = -500; y < fy - 30; y += 120) for (let x = -1600 + ((y / 120) % 2 ? 60 : 0); x < 2700; x += 120) { ellipse(ctx, x, y, 10, 18); ctx.fillStyle = 'rgba(214,150,90,.35)'; ctx.fill(); }
  // window with snow outside
  const wx = 680, wy = fy - 760, ww = 340, wh = 330;
  rrect(ctx, wx, wy, ww, wh, 10); fillStroke(ctx, '#ffffff', 7);
  ctx.save(); rrect(ctx, wx + 16, wy + 16, ww - 32, wh - 32, 4); ctx.clip(); const sg = ctx.createLinearGradient(0, wy, 0, wy + wh); sg.addColorStop(0, '#1f2b6b'); sg.addColorStop(1, '#6d5aa8'); ctx.fillStyle = sg; ctx.fillRect(wx, wy, ww, wh);
  ellipse(ctx, wx + ww / 2, wy + wh, ww * .7, 60); ctx.fillStyle = '#e9effa'; ctx.fill();
  for (let i = 0; i < 16; i++) { const R = rng(i + 3); circle(ctx, wx + 20 + R() * (ww - 40), wy + ((R() * wh + t * (40 + R() * 40)) % wh), 4 + R() * 4); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); }
  if (o.siren > 0) { ctx.globalAlpha = o.siren * .6; ctx.fillStyle = sirenColor(t); ctx.fillRect(wx, wy, ww, wh); ctx.globalAlpha = 1; }
  ctx.restore();
  line(ctx, wx + ww / 2, wy + 16, wx + ww / 2, wy + wh - 16, 8, '#fff'); line(ctx, wx + 16, wy + wh / 2, wx + ww - 16, wy + wh / 2, 8, '#fff');
  for (const s of [-1, 1]) { const cx = s < 0 ? wx - 20 : wx + ww + 20; path(ctx, [[cx, wy - 30], [cx - s * 90, wy - 30], [cx - s * 50, wy + wh + 30], [cx + s * 10, wy + wh + 30]]); fillStroke(ctx, '#d94a4a', 6); for (let k = 1; k < 4; k++) line(ctx, cx - s * (90 - k * 22), wy - 26, cx - s * (50 - k * 14), wy + wh + 26, 4, 'rgba(255,255,255,.45)'); }
  rrect(ctx, wx - 120, wy - 44, ww + 240, 18, 9); fillStroke(ctx, '#8a5a3a', 5);
  // radiator (off to the side, just a room prop)
  rrect(ctx, wx + 20, fy - 300, ww - 40, 170, 10); fillStroke(ctx, '#ffffff', 6); for (let k = 1; k < 8; k++) line(ctx, wx + 20 + k * (ww - 40) / 8, fy - 290, wx + 20 + k * (ww - 40) / 8, fy - 140, 4, '#c9cfe0');
  // door + coat hooks
  const dx = o.doorX == null ? -60 : o.doorX; rrect(ctx, dx - 130, fy - 620, 260, 620, 8); fillStroke(ctx, '#c94a3a', 7); circle(ctx, dx + 90, fy - 300, 12); ctx.fillStyle = '#ffd23a'; ctx.fill();
  rrect(ctx, dx + 170, fy - 640, 220, 30, 8); fillStroke(ctx, '#8a5a3a', 5); for (let k = 0; k < 3; k++) { line(ctx, dx + 205 + k * 75, fy - 612, dx + 205 + k * 75, fy - 585, 8); }
  // floor: blue-grey carpet + rug
  ctx.fillStyle = '#fff'; ctx.fillRect(-1600, fy - 26, 4300, 26); line(ctx, -1600, fy - 26, 2700, fy - 26, 4);
  ctx.fillStyle = '#8c9ec4'; ctx.fillRect(-1600, fy, 4300, 2000); ctx.fillStyle = 'rgba(30,30,70,.15)'; ctx.fillRect(-1600, fy, 4300, 12);
  ellipse(ctx, 540, fy + 380, 560, 150); fillStroke(ctx, '#e0b04a', 6); ellipse(ctx, 540, fy + 380, 440, 108); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
  // side table + lamp
  const tx = o.tableX || 860; rrect(ctx, tx - 90, fy - 230, 180, 26, 8); fillStroke(ctx, '#8a5a3a', 5); line(ctx, tx - 70, fy - 204, tx - 70, fy + 30, 9); line(ctx, tx + 70, fy - 204, tx + 70, fy + 30, 9);
  line(ctx, tx, fy - 230, tx, fy - 380, 8); path(ctx, [[tx - 70, fy - 380], [tx + 70, fy - 380], [tx + 50, fy - 470], [tx - 50, fy - 470]]); fillStroke(ctx, '#ffd27a', 6);
  if (o.chair !== false) armchair(ctx, o.chairX || 420, fy + 60);
}
// ---------- S2E11 skate park ----------
// skateboard, side view: (x, y) = middle of the deck underside, s = deck length
function skateboard(ctx, x, y, s, rot = 0, col = '#ff5fa8') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  for (const sx of [-.3, .3]) { rrect(ctx, sx * s - s * .07, s * .02, s * .14, s * .05, s * .02); ctx.fillStyle = '#9aa3ad'; ctx.fill(); circle(ctx, sx * s - s * .045, s * .09, s * .05); fillStroke(ctx, '#ffd23a', s * .015); circle(ctx, sx * s + s * .045, s * .09, s * .05); fillStroke(ctx, '#ffd23a', s * .015); }
  ctx.beginPath(); ctx.moveTo(-s * .5, -s * .07); ctx.quadraticCurveTo(-s * .44, s * .02, -s * .36, s * .02); ctx.lineTo(s * .36, s * .02); ctx.quadraticCurveTo(s * .44, s * .02, s * .5, -s * .07); ctx.lineTo(s * .5, -s * .1); ctx.quadraticCurveTo(s * .44, -s * .02, s * .36, -s * .02); ctx.lineTo(-s * .36, -s * .02); ctx.quadraticCurveTo(-s * .44, -s * .02, -s * .5, -s * .1); ctx.closePath(); fillStroke(ctx, col, s * .02);
  ctx.restore();
}
// kicker ramp (wedge): x0 = low end, rises to the right
function kicker(ctx, x0, gy, w, h) { path(ctx, [[x0, gy], [x0 + w, gy - h], [x0 + w, gy]]); fillStroke(ctx, '#c48a52', 7); line(ctx, x0 + w, gy - h, x0 + w, gy, 7); for (let i = 1; i < 4; i++) line(ctx, x0 + w * i / 4, gy - h * i / 4, x0 + w * i / 4, gy, 4, 'rgba(0,0,0,.2)'); line(ctx, x0 + 10, gy - 4, x0 + w, gy - h - 2, 9, '#7d8a96'); }
function peasBag(ctx, x, y, s, rot = 0, towel = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .5, -s * .36, s, s * .72, s * .16); fillStroke(ctx, '#3fb35b', s * .04);
  for (let i = 0; i < 9; i++) { const R = rng(i + 50); circle(ctx, (R() - .5) * s * .75, (R() - .3) * s * .45, s * .07); fillStroke(ctx, '#8be06a', s * .02); }
  rrect(ctx, -s * .32, -s * .3, s * .64, s * .2, s * .06); fillStroke(ctx, '#ffffff', s * .025); text(ctx, 'PEAS', 0, -s * .19, s * .15, '#2c8a3e');
  if (towel > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-s * .7, -s * .6, s * 1.4 * towel, s * 1.2); ctx.clip(); rrect(ctx, -s * .62, -s * .48, s * 1.24, s * .96, s * .2); fillStroke(ctx, '#f6f2ea', s * .04);
    for (let i = 0; i < 3; i++) line(ctx, -s * .62, -s * .2 + i * s * .2, s * .62, -s * .2 + i * s * .2, s * .05, i === 1 ? '#e8352e' : '#2f7fe0'); ctx.restore(); }
  ctx.restore();
}
function iceCube(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -s / 2, -s / 2, s, s, s * .18); fillStroke(ctx, '#d6f1ff', s * .06); path(ctx, [[-s * .3, -s * .3], [-s * .05, -s * .3], [-s * .3, -s * .05]]); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); }
function drawSkatePark(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000;
  applyCam(ctx, cam, .25);
  const g = ctx.createLinearGradient(0, -800, 0, fy); g.addColorStop(0, '#46b6f5'); g.addColorStop(1, '#fff0c2'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  drawSun(ctx, 820, 60, 80, t, .9); drawCloud(ctx, 160 + (t * 9) % 60, 180, 65, 2); drawCloud(ctx, 640 - (t * 5) % 40, 320, 45, 8);
  applyCam(ctx, cam, .5);
  const sk = ['#9db4e8', '#b7a6e6', '#8fc3e0', '#a9b8d8'];
  for (let i = 0; i < 14; i++) { const x = -1000 + i * 240, h = 420 + ((i * 7) % 5) * 90; rrect(ctx, x, fy - h - 120, 220, h + 200, 4); ctx.fillStyle = sk[i % 4]; ctx.fill(); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { rrect(ctx, x + 26 + c * 64, fy - h - 80 + r * 90, 36, 50, 4); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill(); } }
  for (const tx of [-500, 300, 1100, 1700]) drawTree(ctx, tx, fy - 60, 200, '#4fb86a');
  applyCam(ctx, cam, .8);
  // graffiti wall
  const wx0 = -900, wx1 = 2400, wy = fy - 420;
  ctx.fillStyle = '#c9cdd3'; ctx.fillRect(wx0, wy, wx1 - wx0, 460); line(ctx, wx0, wy, wx1, wy, 7); for (let x = wx0; x < wx1; x += 260) line(ctx, x, wy, x, fy + 40, 4, 'rgba(0,0,0,.15)');
  const tags = [['SK8', '#ff5fa8', '#ffd23a'], ['RAD', '#2fb3a1', '#ffffff'], ['GO!', '#7a4bc4', '#ff8a3d'], ['WOW', '#ff8a3d', '#2f7fe0'], ['YO', '#e8352e', '#ffd23a'], ['FLY', '#2f7fe0', '#8be06a']];
  tags.forEach(([w, c1, c2], i) => { const x = -600 + i * 470, y = wy + 300 + (i % 2) * 30; ctx.save(); ctx.globalAlpha = .5; ctx.translate(x, y); ctx.rotate((i % 2 ? .08 : -.1)); ellipse(ctx, 0, 0, 120, 60); ctx.fillStyle = c2; ctx.fill(); text(ctx, w, 0, 8, 80, c1, INK, 8); text(ctx, w, 0, 8, 80, c1); ctx.restore(); });
  // chain-link fence on top of the wall
  ctx.save(); ctx.globalAlpha = .55; for (let x = wx0; x < wx1; x += 36) { line(ctx, x, wy - 260, x + 130, wy, 2.5, '#5d6670'); line(ctx, x + 130, wy - 260, x, wy, 2.5, '#5d6670'); } ctx.restore();
  line(ctx, wx0, wy - 262, wx1, wy - 262, 6, '#5d6670'); for (let x = wx0; x < wx1; x += 400) line(ctx, x, wy - 270, x, wy, 9, '#5d6670');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#d9dde3'; ctx.fillRect(-1600, fy, 4300, 2600); ctx.fillStyle = 'rgba(80,90,110,.18)'; ctx.fillRect(-1600, fy, 4300, 16);
  for (let i = 0; i < 12; i++) { const bx = -1600 + i * 400; line(ctx, 540 + (bx - 540) * .3, fy, bx, 2900, 4, 'rgba(80,90,110,.25)'); }
  for (let j = 0; j < 4; j++) line(ctx, -1600, fy + 140 + j * j * 90, 2700, fy + 140 + j * j * 90, 4, 'rgba(80,90,110,.2)');
  if (o.kicker !== false) kicker(ctx, o.kickX == null ? 300 : o.kickX, o.kickY || fy + 90, 230, 130);
  if (o.rail !== false) { const rx = o.railX == null ? 1150 : o.railX; line(ctx, rx - 200, fy + 20, rx + 200, fy + 20, 12, '#ff5f5f'); for (const px of [rx - 150, rx + 150]) line(ctx, px, fy + 20, px, fy + 90, 10, '#7d8a96'); }
  if (o.bench) drawBench(ctx, o.bench, fy + 60, 420);
}
// ---------- S2E12 football pitch ----------
function football(ctx, x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); circle(ctx, 0, 0, r); fillStroke(ctx, '#ffffff', r * .12);
  const pent = (px, py, rr) => { const P = []; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; P.push([px + Math.cos(a) * rr, py + Math.sin(a) * rr]); } path(ctx, P); ctx.fillStyle = INK; ctx.fill(); };
  pent(0, 0, r * .32); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r * .96, 0, TAU); ctx.clip(); pent(Math.cos(a) * r * .86, Math.sin(a) * r * .86, r * .26); ctx.restore(); } ctx.restore(); }
// big close-up leg: knee at (x, y) going down to the boot; s = shin length. roll = ankle turned over (0..1). bandage 0..1, swell 0..1
function bigLeg(ctx, x, y, s, o = {}) {
  const roll = o.roll || 0, ang = o.ang || 0; ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  rrect(ctx, -s * .13, -s * .1, s * .26, s * .92, s * .12); fillStroke(ctx, '#ffe0b8', s * .03);
  if (o.shorts) { rrect(ctx, -s * .22, -s * .6, s * .44, s * .58, s * .08); fillStroke(ctx, o.shorts, s * .03); line(ctx, -s * .22, -s * .1, s * .22, -s * .1, s * .03, '#ffffff'); }
  rrect(ctx, -s * .14, s * .35, s * .28, s * .5, s * .06); fillStroke(ctx, o.sock || '#e8352e', s * .03); for (let i = 0; i < 2; i++) line(ctx, -s * .14, s * .45 + i * s * .08, s * .14, s * .45 + i * s * .08, s * .03, '#ffffff');
  if (o.swell) { ctx.save(); ctx.globalAlpha = o.swell; ellipse(ctx, s * .1, s * .86, s * .1, s * .08); ctx.fillStyle = '#ffb3a0'; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(0, s * .88); ctx.rotate(roll * .9);
  path(ctx, [[-s * .15, -s * .04], [s * .15, -s * .06], [s * .5, s * .08], [s * .52, s * .16], [-s * .17, s * .16]]); fillStroke(ctx, o.bare ? (o.sock || '#e8352e') : (o.boot || '#2a2f3a'), s * .03);
  if (!o.bare) { line(ctx, -s * .05, s * .02, s * .25, s * .02, s * .025, '#ffd23a'); for (let i = 0; i < 4; i++) line(ctx, -s * .1 + i * s * .18, s * .16, -s * .1 + i * s * .18, s * .21, s * .04, '#9aa3ad'); }
  ctx.restore();
  if (o.bandage > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-s * .4, s * .55, s * .9, s * .45 * o.bandage); ctx.clip(); rrect(ctx, -s * .16, s * .55, s * .32, s * .4, s * .08); fillStroke(ctx, '#f3e6cf', s * .025);
    for (let i = 0; i < 5; i++) { const yy = s * .6 + i * s * .07; line(ctx, -s * .16, yy, s * .16, yy + s * .05, s * .015, '#d8c6a6'); } ctx.restore(); }
  ctx.restore();
}
function icePack(ctx, x, y, s, rot = 0, towel = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .5, -s * .32, s, s * .64, s * .18); fillStroke(ctx, '#7cc8ff', s * .04); text(ctx, '❄', 0, s * .03, s * .38, '#ffffff');
  if (towel > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-s * .7, -s * .6, s * 1.4 * towel, s * 1.2); ctx.clip(); rrect(ctx, -s * .62, -s * .42, s * 1.24, s * .84, s * .2); fillStroke(ctx, '#f6f2ea', s * .04);
    for (let i = 0; i < 3; i++) line(ctx, -s * .62, -s * .2 + i * s * .2, s * .62, -s * .2 + i * s * .2, s * .05, i === 1 ? '#2f7fe0' : '#3fb35b'); ctx.restore(); }
  ctx.restore();
}
function heatPack(ctx, x, y, s, rot = 0, t = 0) {   // hot-water-bottle style
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .38, -s * .4, s * .76, s * .86, s * .22); fillStroke(ctx, '#ff6b4a', s * .04); rrect(ctx, -s * .12, -s * .58, s * .24, s * .2, s * .05); fillStroke(ctx, '#ff6b4a', s * .04);
  for (let i = 0; i < 4; i++) line(ctx, -s * .26, -s * .18 + i * s * .14, s * .26, -s * .18 + i * s * .14, s * .03, 'rgba(0,0,0,.15)');
  for (let i = 0; i < 3; i++) { const k = (t * .9 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.moveTo(-s * .2 + i * s * .2, -s * .7 - k * s * .3); ctx.quadraticCurveTo(-s * .1 + i * s * .2, -s * .82 - k * s * .3, -s * .2 + i * s * .2, -s * .95 - k * s * .3); ctx.lineWidth = s * .04; ctx.strokeStyle = '#ff8a3d'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function goal(ctx, x, gy, w, h) { ctx.save(); ctx.globalAlpha = .5; for (let i = 0; i <= 14; i++) line(ctx, x + i * w / 14, gy - h, x + i * w / 14 + 30, gy - 20, 2, '#ffffff'); for (let j = 0; j <= 8; j++) line(ctx, x, gy - h + j * h / 8, x + w + 30, gy - h + j * h / 8 + 10, 2, '#ffffff'); ctx.restore();
  line(ctx, x, gy, x, gy - h, 14, '#ffffff'); line(ctx, x + w, gy, x + w, gy - h, 14, '#ffffff'); line(ctx, x - 7, gy - h, x + w + 7, gy - h, 14, '#ffffff'); }
function drawPitch(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000;
  applyCam(ctx, cam, .2);
  const g = ctx.createLinearGradient(0, -900, 0, fy); g.addColorStop(0, '#24205e'); g.addColorStop(.55, '#7a4bc4'); g.addColorStop(1, '#ff9e6b'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  applyCam(ctx, cam, .45);
  for (const fx of [-500, 1600]) { line(ctx, fx, fy - 40, fx, fy - 980, 16, '#5a5a7a'); rrect(ctx, fx - 120, fy - 1100, 240, 130, 10); fillStroke(ctx, '#5a5a7a', 6); for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { circle(ctx, fx - 84 + c * 56, fy - 1064 + r * 56, 20); ctx.fillStyle = '#fff6c9'; ctx.fill(); }
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const lg = ctx.createRadialGradient(fx, fy - 1035, 20, fx, fy - 1035, 520); lg.addColorStop(0, 'rgba(255,246,200,.75)'); lg.addColorStop(1, 'rgba(255,246,200,0)'); ctx.fillStyle = lg; ctx.fillRect(fx - 600, fy - 1600, 1200, 1200); ctx.restore(); }
  applyCam(ctx, cam, .6);
  path(ctx, [[-1400, fy - 60], [-1400, fy - 420], [2600, fy - 420], [2600, fy - 60]]); fillStroke(ctx, '#3a3a68', 6);
  const cc = ['#ff5fa8', '#ffd23a', '#2fb3a1', '#ffffff', '#ff8a3d', '#5fb6ff'];
  for (let r = 0; r < 6; r++) for (let i = 0; i < 70; i++) { const R = rng(i * 7 + r * 131), x = -1380 + i * 57 + (r % 2) * 28, y = fy - 390 + r * 56 + Math.sin(t * 6 + i + r) * (o.cheer ? 6 : 1.5); circle(ctx, x, y, 17); ctx.fillStyle = cc[Math.floor(R() * cc.length)]; ctx.fill(); }
  applyCam(ctx, cam, .85);
  const ads = [['GO TEAM', '#e8352e'], ['PLAY FAIR', '#2f7fe0'], ['SNACKS', '#ffd23a'], ['GOAL!', '#3fb35b'], ['HYDRATE', '#7a4bc4'], ['GO TEAM', '#e8352e'], ['PLAY FAIR', '#2f7fe0']];
  ads.forEach(([s, col], i) => { const x = -1100 + i * 560; rrect(ctx, x, fy - 120, 540, 100, 6); fillStroke(ctx, col, 6); text(ctx, s, x + 270, fy - 66, 56, col === '#ffd23a' ? INK : '#ffffff'); });
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#3fae4f'; ctx.fillRect(-1600, fy - 20, 4300, 2700);
  for (let i = 0; i < 16; i++) { const bx = -1600 + i * 300; ctx.beginPath(); ctx.moveTo(540 + (bx - 540) * .25, fy - 20); ctx.lineTo(540 + (bx + 150 - 540) * .25, fy - 20); ctx.lineTo(bx + 150, 2900); ctx.lineTo(bx, 2900); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fill(); }
  line(ctx, -1600, fy + 50, 2700, fy + 50, 9, 'rgba(255,255,255,.85)');
  if (o.goalX != null) goal(ctx, o.goalX, fy + 40, 520, 300);
  if (o.bench != null) { const bx = o.bench; rrect(ctx, bx - 300, fy - 340, 600, 330, 30); ctx.fillStyle = 'rgba(200,230,255,.35)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); rrect(ctx, bx - 260, fy - 120, 520, 40, 10); fillStroke(ctx, '#2f7fe0', 6); for (const s of [-1, 1]) line(ctx, bx + s * 220, fy - 80, bx + s * 220, fy - 20, 8); }
  if (o.drizzle) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .22; for (let i = 0; i < 70; i++) { const R = rng(i + 300), x = (R() * 1300 + t * 260) % 1300 - 100, y = (R() * 2100 + t * 1500) % 2100 - 100; line(ctx, x, y, x - 10, y + 40, 3, '#ffffff'); } ctx.restore(); }
}

// ---------- S2E8: gamer's bedroom (periwinkle wall, steady cyan LED strip, desk + monitor, night window, bed) ----------
// no flicker anywhere in this set: the seizure episode must not flash
function gamingChair(ctx, x, gy, rot = 0, s = 1) {
  ctx.save(); ctx.translate(x, gy); ctx.rotate(rot); ctx.scale(s, s);
  for (const dx of [-90, 0, 90]) { line(ctx, 0, -40, dx, -8, 12); circle(ctx, dx, -4, 14); fillStroke(ctx, '#2a2f3a', 5); }
  rrect(ctx, -12, -190, 24, 150, 8); fillStroke(ctx, '#9aa3b5', 5);
  rrect(ctx, -130, -250, 260, 70, 26); fillStroke(ctx, '#e8352e', 7);
  ctx.save(); ctx.translate(-70, -240); ctx.rotate(-.12); rrect(ctx, -70, -390, 140, 400, 50); fillStroke(ctx, '#e8352e', 7);
  rrect(ctx, -22, -380, 44, 380, 18); ctx.fillStyle = '#2a2f3a'; ctx.fill(); rrect(ctx, -46, -330, 92, 60, 24); fillStroke(ctx, '#ffffff', 5); ctx.restore();
  rrect(ctx, 100, -320, 26, 90, 10); fillStroke(ctx, '#2a2f3a', 5);
  ctx.restore();
}
function headset(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.arc(0, 0, s * .5, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = s * .1; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = s * .05; ctx.strokeStyle = '#5fffe0'; ctx.stroke();
  for (const sd of [-1, 1]) { rrect(ctx, sd * s * .5 - s * .16, -s * .08, s * .32, s * .42, s * .14); fillStroke(ctx, '#2a2f3a', s * .05); circle(ctx, sd * s * .5, s * .13, s * .08); ctx.fillStyle = '#5fffe0'; ctx.fill(); }
  ctx.restore();
}
function controller(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-s * .5, -s * .15); ctx.quadraticCurveTo(0, -s * .3, s * .5, -s * .15); ctx.quadraticCurveTo(s * .7, s * .3, s * .45, s * .32); ctx.quadraticCurveTo(s * .25, s * .3, s * .15, s * .08); ctx.lineTo(-s * .15, s * .08); ctx.quadraticCurveTo(-s * .25, s * .3, -s * .45, s * .32); ctx.quadraticCurveTo(-s * .7, s * .3, -s * .5, -s * .15); ctx.closePath(); fillStroke(ctx, '#ffffff', s * .06);
  circle(ctx, -s * .28, 0, s * .07); ctx.fillStyle = INK; ctx.fill(); [['#e8352e', .28, -.07], ['#3fb35b', .38, .02], ['#2f7fe0', .18, .02], ['#ffd23a', .28, .1]].forEach(([c, bx, by]) => { circle(ctx, bx * s, by * s, s * .045); ctx.fillStyle = c; ctx.fill(); });
  ctx.restore();
}
function pillowProp(ctx, x, y, w, h, col = '#ffffff', rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.quadraticCurveTo(0, -h * .75, w / 2, -h / 2); ctx.quadraticCurveTo(w * .62, 0, w / 2, h / 2); ctx.quadraticCurveTo(0, h * .75, -w / 2, h / 2); ctx.quadraticCurveTo(-w * .62, 0, -w / 2, -h / 2); ctx.closePath(); fillStroke(ctx, col, Math.max(4, h * .07)); ctx.restore(); }
function spoon(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -s * .05, 0, s * .1, s * .75, s * .05); fillStroke(ctx, '#d6dbe6', s * .04); ellipse(ctx, 0, -s * .08, s * .16, s * .22); fillStroke(ctx, '#e9edf5', s * .045); ctx.restore(); }
function stopwatch(ctx, x, y, r, secs, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y);
  rrect(ctx, -r * .14, -r * 1.22, r * .28, r * .22, r * .06); fillStroke(ctx, '#9aa3b5', r * .05); rrect(ctx, -r * .26, -r * 1.34, r * .52, r * .14, r * .06); fillStroke(ctx, '#e8352e', r * .05);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#ffffff', r * .07);
  ctx.beginPath(); ctx.arc(0, 0, r * .82, -Math.PI / 2, -Math.PI / 2 + TAU * ((secs % 60) / 60)); ctx.lineWidth = r * .14; ctx.strokeStyle = '#2f7fe0'; ctx.lineCap = 'round'; ctx.stroke();
  const m = Math.floor(secs / 60), sc = Math.floor(secs % 60); text(ctx, `${m}:${String(sc).padStart(2, '0')}`, 0, r * .04, r * .5, INK);
  ctx.restore();
}
function drawBedroom(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000;
  applyCam(ctx, cam, .6);
  ctx.fillStyle = '#8fa2f0'; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let y = -700; y < fy; y += 120) for (let x = -2000 + ((y / 120) % 2) * 60; x < 3000; x += 120) star5(ctx, x, y, 9, .3, 'rgba(255,255,255,.22)');
  ctx.save(); ctx.shadowColor = '#5fffe0'; ctx.shadowBlur = 30; rrect(ctx, -2000, fy - 990, 5000, 18, 9); ctx.fillStyle = '#7ffff0'; ctx.fill(); ctx.restore();
  // night window with moon, yellow curtains
  rrect(ctx, 760, fy - 800, 290, 300, 10); fillStroke(ctx, '#ffffff', 6);
  const g = ctx.createLinearGradient(0, fy - 780, 0, fy - 520); g.addColorStop(0, '#2a2f6e'); g.addColorStop(1, '#6a63c0'); rrect(ctx, 776, fy - 784, 258, 268, 4); ctx.fillStyle = g; ctx.fill();
  circle(ctx, 960, fy - 710, 36); ctx.fillStyle = '#fff6c9'; ctx.fill(); circle(ctx, 975, fy - 722, 30); ctx.fillStyle = '#2f3478'; ctx.fill();
  [[810, -750], [870, -690], [840, -600], [1000, -610], [930, -560]].forEach(([sx, sy]) => star5(ctx, sx, fy + sy, 8, 0, '#fff6c9'));
  line(ctx, 905, fy - 784, 905, fy - 516, 8, '#fff'); line(ctx, 776, fy - 650, 1034, fy - 650, 8, '#fff'); rrect(ctx, 776, fy - 784, 258, 268, 4); fillStroke(ctx, null, 6);
  for (const s of [-1, 1]) { const cx = s < 0 ? 740 : 1070; ctx.beginPath(); ctx.moveTo(cx, fy - 820); ctx.lineTo(cx - s * 70, fy - 820); ctx.quadraticCurveTo(cx - s * 25, fy - 660, cx - s * 50, fy - 480); ctx.lineTo(cx + s * 10, fy - 480); ctx.closePath(); fillStroke(ctx, '#ffcf5a', 5); }
  // posters
  ctx.save(); ctx.translate(560, fy - 760); ctx.rotate(.04); rrect(ctx, -90, -120, 180, 240, 8); fillStroke(ctx, '#ff8a3d', 6); circle(ctx, 0, -20, 50); fillStroke(ctx, '#ffd23a', 5); text(ctx, 'LVL 99', 0, 80, 34, '#fff', INK, 6); text(ctx, 'LVL 99', 0, 80, 34, '#fff'); ctx.restore();
  // door (left)
  if (o.door != null) { const dx = o.doorX == null ? -140 : o.doorX, dw = 300; rrect(ctx, dx - 20, fy - 900, dw + 40, 900, 8); fillStroke(ctx, '#ffffff', 7); ctx.fillStyle = '#ffe9b8'; ctx.fillRect(dx, fy - 880, dw, 880); if (o.doorFig) o.doorFig(ctx, dx + dw / 2, fy); const vis = dw * (1 - o.door * .85); rrect(ctx, dx, fy - 880, vis, 880, 6); fillStroke(ctx, '#5a6fd0', 6); circle(ctx, dx + vis - 30, fy - 430, 14); ctx.fillStyle = INK; ctx.fill(); }
  applyCam(ctx, cam, .85);
  // desk + monitor + keyboard + mug
  const dX = o.deskX == null ? 320 : o.deskX;
  rrect(ctx, dX - 240, fy - 330, 480, 34, 10); fillStroke(ctx, '#f4f4fb', 6); for (const sd of [-1, 1]) { rrect(ctx, dX + sd * 210 - 14, fy - 300, 28, 300, 8); fillStroke(ctx, '#d0d4e6', 5); }
  rrect(ctx, dX - 20, fy - 420, 40, 95, 6); fillStroke(ctx, '#2a2f3a', 5); rrect(ctx, dX - 80, fy - 340, 160, 16, 6); fillStroke(ctx, '#2a2f3a', 5);
  rrect(ctx, dX - 190, fy - 640, 380, 240, 18); fillStroke(ctx, '#2a2f3a', 7);
  ctx.save(); rrect(ctx, dX - 172, fy - 622, 344, 204, 8); ctx.clip();
  const sg = ctx.createLinearGradient(0, fy - 622, 0, fy - 418); sg.addColorStop(0, '#5fc8ff'); sg.addColorStop(1, '#c9f0ff'); ctx.fillStyle = sg; ctx.fillRect(dX - 172, fy - 622, 344, 204);
  ellipse(ctx, dX - 80, fy - 420, 160, 60); ctx.fillStyle = '#5cc063'; ctx.fill(); ellipse(ctx, dX + 100, fy - 410, 180, 70); ctx.fillStyle = '#4aa852'; ctx.fill();
  rrect(ctx, dX - 10, fy - 500, 34, 44, 6); ctx.fillStyle = '#e8352e'; ctx.fill(); circle(ctx, dX + 7, fy - 512, 14); ctx.fillStyle = '#ffd9b0'; ctx.fill();
  if (o.screen === 'paused' || o.screen === 'quest') { ctx.fillStyle = 'rgba(20,20,50,.55)'; ctx.fillRect(dX - 172, fy - 622, 344, 204); text(ctx, o.screen === 'paused' ? 'PAUSED' : 'QUEST', dX, fy - (o.screen === 'quest' ? 550 : 520), 50, '#ffffff'); if (o.screen === 'quest') text(ctx, 'COMPLETE', dX, fy - 490, 50, '#ffd23a'); }
  ctx.restore();
  rrect(ctx, dX - 130, fy - 360, 200, 26, 6); fillStroke(ctx, '#ffffff', 5); if (o.mug !== false) { rrect(ctx, dX + 120, fy - 400, 56, 70, 10); fillStroke(ctx, '#ffd23a', 5); ctx.beginPath(); ctx.arc(dX + 180, fy - 365, 18, -1.3, 1.3); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  // bed (right)
  const bX = o.bedX == null ? 1060 : o.bedX;
  rrect(ctx, bX + 230, fy - 420, 60, 440, 14); fillStroke(ctx, '#b77c45', 6);
  rrect(ctx, bX - 300, fy - 210, 560, 200, 18); fillStroke(ctx, '#c98a52', 6);
  rrect(ctx, bX - 290, fy - 260, 540, 90, 30); fillStroke(ctx, '#ffffff', 6);
  if (o.blanket !== false) { rrect(ctx, bX - 300, fy - 250, 430, 150, 30); fillStroke(ctx, '#ff8a3d', 6); for (let i = 0; i < 3; i++) line(ctx, bX - 260 + i * 130, fy - 240, bX - 260 + i * 130, fy - 110, 6, 'rgba(255,255,255,.5)'); }
  pillowProp(ctx, bX + 170, fy - 280, 140, 70, '#ffffff');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-2000, fy - 24, 5000, 24); line(ctx, -2000, fy - 24, 3000, fy - 24, 4);
  ctx.fillStyle = '#d79b62'; ctx.fillRect(-2000, fy, 5000, 2200);
  for (let i = 0; i < 40; i++) { const bx = -2000 + i * 130; line(ctx, 540 + (bx - 540) * .2, fy, bx, 3000, 4, '#bb7f48'); }
  ctx.fillStyle = 'rgba(60,30,10,.18)'; ctx.fillRect(-2000, fy, 5000, 12);
  if (o.rug !== false) { ellipse(ctx, 560, fy + 230, 600, 150); fillStroke(ctx, '#a77be0', 6); ellipse(ctx, 560, fy + 230, 480, 110); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
}
