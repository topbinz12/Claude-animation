// ---------- Season 3 sets: every episode gets its own place (Variety rules) ----------
// all sets: (ctx, cam, t, o) with o.floor = floor line in world y; world x ~ -600..1680 around the 540,960 centre

// ===== E1: evening lounge with a gas fire =====
function sofa3(ctx, x, by, w = 640, c1 = '#3f8f8a', c2 = '#4fa8a2', c3 = '#337a75') {
  rrect(ctx, x - w / 2 + 40, by - 470, w - 80, 260, 40); fillStroke(ctx, c1, 7);
  for (let i = 0; i < 2; i++) { rrect(ctx, x - w / 2 + 60 + i * (w - 120) / 2, by - 455, (w - 120) / 2 - 10, 225, 30); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill(); }
  rrect(ctx, x - w / 2 + 40, by - 250, w - 80, 120, 26); fillStroke(ctx, c2, 7); line(ctx, x, by - 245, x, by - 135, 5, 'rgba(0,0,0,.25)');
  for (const s of [-1, 1]) { rrect(ctx, x + s * (w / 2 - 40) - 45, by - 330, 90, 300, 34); fillStroke(ctx, c3, 7); }
  rrect(ctx, x - w / 2 + 50, by - 135, w - 100, 110, 16); fillStroke(ctx, c3, 7);
  for (const s of [-1, 1]) { rrect(ctx, x + s * (w / 2 - 80) - 12, by - 28, 24, 30, 6); fillStroke(ctx, '#5a3a26', 5); }
}
function gasFire(ctx, x, y, w, t, on = 1) {   // y = top of the hearth, x = centre
  const h = w * .78;
  if (on > 0) { const g = ctx.createRadialGradient(x, y - h * .35, 0, x, y - h * .35, w * 2.2); g.addColorStop(0, `rgba(255,150,60,${.42 * on})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - w * 2.2, y - h * 2.4, w * 4.4, w * 4.4); }
  rrect(ctx, x - w / 2, y - h, w, h, w * .06); fillStroke(ctx, '#c9ccd6', 7);
  rrect(ctx, x - w * .4, y - h * .86, w * .8, h * .72, w * .04); fillStroke(ctx, '#1d1a22', 6);
  ctx.save(); rrect(ctx, x - w * .4, y - h * .86, w * .8, h * .72, w * .04); ctx.clip();
  if (on > 0) { const g2 = ctx.createLinearGradient(0, y - h * .14, 0, y - h * .86); g2.addColorStop(0, `rgba(255,120,40,${.55 * on})`); g2.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g2; ctx.fillRect(x - w * .4, y - h * .86, w * .8, h * .72);
    for (let i = -2; i <= 2; i++) flame(ctx, x + i * w * .14, y - h * .26, w * (.34 + (i % 2 ? .06 : .12)) * on, t, i + 5); }
  for (let i = -3; i <= 3; i++) { ellipse(ctx, x + i * w * .105, y - h * .2 + Math.abs(i % 2) * 6, w * .07, w * .05); fillStroke(ctx, on > 0 ? (i % 2 ? '#ffcf9a' : '#f1e6dc') : (i % 2 ? '#9a9aa6' : '#b9b9c4'), 4); }
  ctx.restore();
  circle(ctx, x + w * .42, y - h * .07, w * .045); fillStroke(ctx, '#8b8f9c', 4);   // control knob
}
function xmasTree(ctx, x, gy, s, t) {
  rrect(ctx, x - s * .08, gy - s * .16, s * .16, s * .16, 4); fillStroke(ctx, '#8a5a3a', 6);
  for (let i = 0; i < 3; i++) { const yy = gy - s * (.15 + i * .26), ww = s * (.42 - i * .1); path(ctx, [[x - ww, yy], [x, yy - s * .42], [x + ww, yy]]); fillStroke(ctx, ['#2f8a4f', '#35995a', '#3fa863'][i], 6); }
  const cols = ['#ffd23a', '#ff5fa8', '#5fd3ff', '#ff8a3d'];
  for (let i = 0; i < 12; i++) { const R = rng(i + 7), yy = gy - s * (.2 + R() * .75), ww = s * .38 * (1 - (gy - yy) / (s * 1.02)); circle(ctx, x + (R() - .5) * 2 * ww * .8, yy, s * .022); ctx.fillStyle = cols[i % 4]; ctx.fill(); }
  star5(ctx, x, gy - s * 1.0, s * .07, 0, '#ffd23a');
}
function photoFrame(ctx, x, y, w, h, col = '#c98a52') { rrect(ctx, x - w / 2, y - h, w, h, 6); fillStroke(ctx, col, 6); rrect(ctx, x - w / 2 + 10, y - h + 10, w - 20, h - 20, 3); fillStroke(ctx, '#f6efe0', 3);
  for (let i = 0; i < 3; i++) { const fx = x - w / 2 + (i + 1) * w / 4, fy = y - h * .3; circle(ctx, fx, fy - h * .28, w * .055); fillStroke(ctx, '#fff', 3); rrect(ctx, fx - w * .05, fy - h * .2, w * .1, h * .22, 4); ctx.fillStyle = ['#2f6fd0', '#d0508f', '#ff8a3d'][i]; ctx.fill(); } }
function drawLounge(ctx, cam, t, o = {}) {
  const fy = o.floor || 1150, fire = o.fire == null ? 1 : o.fire; applyCam(ctx, cam, 1);
  ctx.fillStyle = '#a99fcb'; ctx.fillRect(-1600, -2600, 4300, fy + 2600);   // dusky lilac wallpaper
  for (let x = -1600; x < 2700; x += 90) { ctx.fillStyle = 'rgba(255,255,255,.09)'; ctx.fillRect(x, -2600, 36, fy + 2600); }
  // window, night outside, curtains
  const wx = 760, wy = fy - 860;
  rrect(ctx, wx, wy, 320, 300, 10); fillStroke(ctx, '#ffffff', 7);
  const g = ctx.createLinearGradient(0, wy, 0, wy + 300); g.addColorStop(0, '#141a45'); g.addColorStop(1, '#3a3f86'); rrect(ctx, wx + 16, wy + 16, 288, 268, 4); ctx.fillStyle = g; ctx.fill();
  for (let i = 0; i < 7; i++) { const R = rng(i + 30); circle(ctx, wx + 30 + R() * 260, wy + 30 + R() * 150, 2 + R() * 3); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); }
  line(ctx, wx + 160, wy + 16, wx + 160, wy + 284, 8, '#fff'); line(ctx, wx + 16, wy + 150, wx + 304, wy + 150, 8, '#fff');
  for (const s of [-1, 1]) { const cx = s < 0 ? wx - 20 : wx + 340; path(ctx, [[cx, wy - 40], [cx - s * 100, wy - 40], [cx - s * 60, wy + 340], [cx + s * 10, wy + 340]]); fillStroke(ctx, '#7d3a5a', 6); }
  rrect(ctx, wx - 140, wy - 54, 600, 18, 9); fillStroke(ctx, '#8a5a3a', 5);
  // chimney breast + mantel + gas fire
  const cx = o.fireX || 150;
  ctx.fillStyle = '#b8aed8'; ctx.fillRect(cx - 260, -2600, 520, fy + 2600); line(ctx, cx - 260, -2600, cx - 260, fy, 5, 'rgba(0,0,0,.18)'); line(ctx, cx + 260, -2600, cx + 260, fy, 5, 'rgba(0,0,0,.18)');
  rrect(ctx, cx - 230, fy - 470, 460, 470, 8); fillStroke(ctx, '#f4efe6', 7);
  rrect(ctx, cx - 270, fy - 500, 540, 40, 8); fillStroke(ctx, '#f4efe6', 7);
  rrect(ctx, cx - 160, fy - 400, 320, 400, 6); fillStroke(ctx, '#2a2530', 6);
  rrect(ctx, cx - 260, fy - 30, 520, 50, 6); fillStroke(ctx, '#55505e', 6);
  gasFire(ctx, cx, fy - 34, 280, t, fire);
  // mantel things: clock, family photo, cards
  circle(ctx, cx - 150, fy - 560, 48); fillStroke(ctx, '#ffe9b8', 6); line(ctx, cx - 150, fy - 560, cx - 150, fy - 595, 5); line(ctx, cx - 150, fy - 560, cx - 125, fy - 560, 5);
  rrect(ctx, cx - 190, fy - 515, 80, 15, 4); fillStroke(ctx, '#8a5a3a', 4);
  photoFrame(ctx, cx + 30, fy - 500, 150, 120);
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(cx + 150 + i * 36, fy - 500); ctx.rotate((i - 1) * .12); path(ctx, [[-22, 0], [22, 0], [14, -70], [-14, -70]]); fillStroke(ctx, ['#e8352e', '#3fa35b', '#ffffff'][i], 4); ctx.restore(); }
  // garland
  ctx.beginPath(); ctx.moveTo(cx - 270, fy - 498); ctx.quadraticCurveTo(cx, fy - 440, cx + 270, fy - 498); ctx.lineWidth = 16; ctx.strokeStyle = '#2f8a4f'; ctx.stroke();
  if (o.tree !== false) xmasTree(ctx, o.treeX || 1250, fy + 30, 620, t);
  // floor lamp (warm)
  const lx = o.lampX || -330; line(ctx, lx, fy - 10, lx, fy - 600, 10);
  const lg = ctx.createRadialGradient(lx, fy - 640, 0, lx, fy - 640, 380); lg.addColorStop(0, 'rgba(255,220,150,.45)'); lg.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = lg; ctx.fillRect(lx - 380, fy - 1020, 760, 760);
  path(ctx, [[lx - 75, fy - 600], [lx + 75, fy - 600], [lx + 45, fy - 720], [lx - 45, fy - 720]]); fillStroke(ctx, '#ffd27a', 6);
  // skirting + carpet + rug
  ctx.fillStyle = '#fff'; ctx.fillRect(-1600, fy - 26, 4300, 26); line(ctx, -1600, fy - 26, 2700, fy - 26, 4);
  ctx.fillStyle = '#c9a77f'; ctx.fillRect(-1600, fy, 4300, 2200); ctx.fillStyle = 'rgba(60,30,10,.18)'; ctx.fillRect(-1600, fy, 4300, 12);
  ellipse(ctx, 600, fy + 330, 640, 150); fillStroke(ctx, '#b4505f', 6); ellipse(ctx, 600, fy + 330, 520, 112); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.stroke();
  if (o.sofa !== false) sofa3(ctx, o.sofaX || 700, fy + 50, 720);
}
// ===== front of a terraced house at night, frosty (E1 outside) =====
function drawFrontDoor(ctx, cam, t, o = {}) {
  const fy = o.floor || 1250, open = o.open || 0; applyCam(ctx, cam, .35);
  const g = ctx.createLinearGradient(0, -900, 0, fy); g.addColorStop(0, '#0f1440'); g.addColorStop(1, '#3a3f86'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  for (let i = 0; i < 40; i++) { const R = rng(i + 70); circle(ctx, -600 + R() * 2300, -700 + R() * 1100, 2 + R() * 3); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
  circle(ctx, 1150, -120, 70); ctx.fillStyle = '#fff6d8'; ctx.fill();
  applyCam(ctx, cam, 1);
  // brick wall
  ctx.fillStyle = '#a4553f'; ctx.fillRect(-1600, fy - 1500, 4300, 1500);
  for (let y = fy - 1500, r = 0; y < fy; y += 60, r++) { line(ctx, -1600, y, 2700, y, 4, 'rgba(60,20,10,.35)'); for (let x = -1600 + (r % 2) * 70; x < 2700; x += 140) line(ctx, x, y, x, y + 60, 4, 'rgba(60,20,10,.35)'); }
  // porch light glow
  const pl = ctx.createRadialGradient(240, fy - 860, 0, 240, fy - 860, 520); pl.addColorStop(0, 'rgba(255,214,130,.55)'); pl.addColorStop(1, 'rgba(255,214,130,0)'); ctx.fillStyle = pl; ctx.fillRect(-300, fy - 1400, 1100, 1100);
  rrect(ctx, 220, fy - 900, 40, 70, 8); fillStroke(ctx, '#ffe9a6', 5);
  // door frame + door (opens inward, hinge left): warm hall + haze inside
  const dx = 380, dw = 300, dh = 640;
  rrect(ctx, dx - 24, fy - dh - 24, dw + 48, dh + 24, 6); fillStroke(ctx, '#f4efe6', 7);
  rrect(ctx, dx, fy - dh, dw, dh, 4); ctx.fillStyle = '#ffd98a'; ctx.fill();
  if (open > 0) { ctx.save(); rrect(ctx, dx, fy - dh, dw, dh, 4); ctx.clip(); ctx.fillStyle = 'rgba(150,150,160,.55)'; ctx.fillRect(dx, fy - dh, dw, dh); for (let i = 0; i < 4; i++) { puff(ctx, dx + 60 + i * 60, fy - 200 - i * 90 - Math.sin(t + i) * 20, 60, t, '#b9bcc8', 20 + i, .5); } ctx.restore(); }
  const lw = dw * (1 - open * .82);
  path(ctx, [[dx, fy - dh], [dx + lw, fy - dh + open * 30], [dx + lw, fy - open * 10], [dx, fy]]); fillStroke(ctx, '#2f6b4f', 7);
  if (open < .8) { circle(ctx, dx + lw * .85, fy - dh * .48, 12); fillStroke(ctx, '#ffd23a', 4); rrect(ctx, dx + lw * .4, fy - dh * .3, lw * .3, 14, 4); fillStroke(ctx, '#ffd23a', 4);
    ctx.save(); ctx.translate(dx + lw * .5, fy - dh * .74); ctx.scale(lw / dw, 1); circle(ctx, 0, 0, 66); ctx.lineWidth = 30; ctx.strokeStyle = '#2f8a4f'; ctx.stroke(); circle(ctx, 0, 0, 66); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, 0, 0, 51); ctx.stroke(); path(ctx, [[-16, 50], [16, 50], [0, 72]]); fillStroke(ctx, '#e8352e', 4); ctx.restore(); }
  rrect(ctx, dx + 40, fy - dh - 90, dw - 80, 60, 6); fillStroke(ctx, '#ffd98a', 5); text(ctx, '29', dx + dw / 2, fy - dh - 60, 40, '#8a5a3a');
  // window with warm light + haze
  rrect(ctx, 820, fy - 760, 420, 380, 8); fillStroke(ctx, '#f4efe6', 7); rrect(ctx, 842, fy - 738, 376, 336, 4); ctx.fillStyle = '#ffcf7a'; ctx.fill();
  ctx.save(); rrect(ctx, 842, fy - 738, 376, 336, 4); ctx.clip(); ctx.fillStyle = 'rgba(140,140,155,.45)'; ctx.fillRect(842, fy - 738, 376, 336); ctx.restore();
  line(ctx, 1030, fy - 738, 1030, fy - 402, 8, '#f4efe6'); rrect(ctx, 806, fy - 380, 448, 26, 6); fillStroke(ctx, '#f4efe6', 6);
  // doorstep, frosty path, snow
  rrect(ctx, dx - 50, fy - 6, dw + 100, 40, 6); fillStroke(ctx, '#c9c4bc', 6);
  ctx.fillStyle = '#dfe6f5'; ctx.fillRect(-1600, fy + 30, 4300, 1600); ctx.fillStyle = 'rgba(80,100,160,.25)'; ctx.fillRect(-1600, fy + 30, 4300, 14);
  path(ctx, [[dx - 30, fy + 34], [dx + dw + 30, fy + 34], [dx + dw + 260, fy + 1400], [dx - 260, fy + 1400]]); ctx.fillStyle = '#b9bfd0'; ctx.fill();
  for (let i = 0; i < 26; i++) { const R = rng(i + 200); sparkle(ctx, -400 + R() * 1900, fy + 80 + R() * 700, 6 + R() * 8, .5 + .4 * Math.sin(t * 2 + i)); }
}
// CO alarm (wall/ceiling) + boiler
function coAlarm(ctx, x, y, s, on = 1, t = 0) {
  ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, s * .5); fillStroke(ctx, '#ffffff', s * .04); circle(ctx, 0, 0, s * .36); ctx.lineWidth = s * .02; ctx.strokeStyle = '#c9cfe0'; ctx.stroke();
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rrect(ctx, Math.cos(a) * s * .22 - s * .03, Math.sin(a) * s * .22 - s * .03, s * .06, s * .06, s * .02); ctx.fillStyle = '#b5bccd'; ctx.fill(); }
  text(ctx, 'CO', 0, s * .02, s * .18, '#55607a');
  if (on > 0) { const gl = ctx.createRadialGradient(s * .3, -s * .3, 0, s * .3, -s * .3, s * .3); gl.addColorStop(0, `rgba(80,230,120,${.7 * on})`); gl.addColorStop(1, 'rgba(80,230,120,0)'); ctx.fillStyle = gl; ctx.fillRect(0, -s * .6, s * .6, s * .6); }
  circle(ctx, s * .3, -s * .3, s * .05); fillStroke(ctx, on > 0 ? '#52e07a' : '#6b7080', s * .015);
  ctx.restore();
}
function boiler(ctx, x, y, s) {   // y = top
  rrect(ctx, x - s * .35, y, s * .7, s, s * .04); fillStroke(ctx, '#f4f6fa', s * .02);
  rrect(ctx, x - s * .25, y + s * .7, s * .5, s * .18, s * .03); fillStroke(ctx, '#dde2ec', s * .015);
  rrect(ctx, x - s * .1, y + s * .74, s * .2, s * .09, s * .02); fillStroke(ctx, '#2a3550', s * .01); text(ctx, '60°', x, y + s * .785, s * .06, '#7fe0ff');
  for (const dx of [-.18, -.06, .06, .18]) line(ctx, x + dx * s, y + s, x + dx * s, y + s * 1.25, s * .035, '#b8bcc8');
}
function tissueBox(ctx, x, y, s) {   // y = bottom
  rrect(ctx, x - s * .5, y - s * .45, s, s * .45, s * .05); fillStroke(ctx, '#5fd3ff', s * .03);
  for (let i = 0; i < 4; i++) { circle(ctx, x - s * .35 + i * s * .23, y - s * .22, s * .06); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(x - s * .12, y - s * .45); ctx.quadraticCurveTo(x - s * .2, y - s * .75, x, y - s * .8); ctx.quadraticCurveTo(x + s * .1, y - s * .7, x + s * .14, y - s * .45); fillStroke(ctx, '#ffffff', s * .025);
}
