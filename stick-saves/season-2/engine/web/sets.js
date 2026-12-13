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
