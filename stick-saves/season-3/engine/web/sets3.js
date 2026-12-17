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
  if (open > 0 && !o.clean) { ctx.save(); rrect(ctx, dx, fy - dh, dw, dh, 4); ctx.clip(); ctx.fillStyle = 'rgba(150,150,160,.55)'; ctx.fillRect(dx, fy - dh, dw, dh); for (let i = 0; i < 4; i++) { puff(ctx, dx + 60 + i * 60, fy - 200 - i * 90 - Math.sin(t + i) * 20, 60, t, '#b9bcc8', 20 + i, .5); } ctx.restore(); }
  const lw = dw * (1 - open * .82);
  path(ctx, [[dx, fy - dh], [dx + lw, fy - dh + open * 30], [dx + lw, fy - open * 10], [dx, fy]]); fillStroke(ctx, '#2f6b4f', 7);
  if (open < .8) { circle(ctx, dx + lw * .85, fy - dh * .48, 12); fillStroke(ctx, '#ffd23a', 4); rrect(ctx, dx + lw * .4, fy - dh * .3, lw * .3, 14, 4); fillStroke(ctx, '#ffd23a', 4);
    ctx.save(); ctx.translate(dx + lw * .5, fy - dh * .74); ctx.scale(lw / dw, 1); circle(ctx, 0, 0, 66); ctx.lineWidth = 30; ctx.strokeStyle = '#2f8a4f'; ctx.stroke(); circle(ctx, 0, 0, 66); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, 0, 0, 51); ctx.stroke(); path(ctx, [[-16, 50], [16, 50], [0, 72]]); fillStroke(ctx, '#e8352e', 4); ctx.restore(); }
  rrect(ctx, dx + 40, fy - dh - 90, dw - 80, 60, 6); fillStroke(ctx, '#ffd98a', 5); text(ctx, '29', dx + dw / 2, fy - dh - 60, 40, '#8a5a3a');
  // window with warm light + haze
  rrect(ctx, 820, fy - 760, 420, 380, 8); fillStroke(ctx, '#f4efe6', 7); rrect(ctx, 842, fy - 738, 376, 336, 4); ctx.fillStyle = '#ffcf7a'; ctx.fill();
  if (!o.clean) { ctx.save(); rrect(ctx, 842, fy - 738, 376, 336, 4); ctx.clip(); ctx.fillStyle = 'rgba(140,140,155,.45)'; ctx.fillRect(842, fy - 738, 376, 336); ctx.restore(); }   // o.clean: no CO haze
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

// ===== E2: floodlit frosty 5-a-side cage at night =====
function drawCage(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000;
  applyCam(ctx, cam, .2);
  const g = ctx.createLinearGradient(0, -900, 0, fy); g.addColorStop(0, '#0c1236'); g.addColorStop(1, '#2c3478'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  for (let i = 0; i < 40; i++) { const R = rng(i + 90); circle(ctx, -700 + R() * 2400, -800 + R() * 1200, 2 + R() * 3); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }
  applyCam(ctx, cam, .4);   // houses far away, a few lit windows
  for (let i = 0; i < 9; i++) { const R = rng(i + 140), x = -900 + i * 330, h = 260 + R() * 160; path(ctx, [[x, fy - 200], [x, fy - 200 - h], [x + 150, fy - 290 - h], [x + 300, fy - 200 - h], [x + 300, fy - 200]]); ctx.fillStyle = '#1f2552'; ctx.fill();
    for (let w = 0; w < 3; w++) if (R() > .45) { rrect(ctx, x + 40 + w * 80, fy - 170 - h * .6, 46, 56, 4); ctx.fillStyle = '#ffd98a'; ctx.fill(); } }
  applyCam(ctx, cam, .6);   // floodlights
  for (const fx of [-420, 1500]) { line(ctx, fx, fy - 60, fx, fy - 1150, 18, '#4a4f78'); rrect(ctx, fx - 130, fy - 1270, 260, 120, 12); fillStroke(ctx, '#4a4f78', 6);
    for (let c = 0; c < 4; c++) { rrect(ctx, fx - 110 + c * 56, fy - 1250, 48, 80, 8); ctx.fillStyle = '#fffbe2'; ctx.fill(); }
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const lg = ctx.createRadialGradient(fx, fy - 1210, 20, fx, fy - 1210, 620); lg.addColorStop(0, 'rgba(255,250,220,.8)'); lg.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = lg; ctx.fillRect(fx - 700, fy - 1900, 1400, 1400);
    const cg = ctx.createLinearGradient(0, fy - 1200, 0, fy + 200); cg.addColorStop(0, 'rgba(255,250,220,.16)'); cg.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = cg;
    path(ctx, [[fx - 60, fy - 1200], [fx + 60, fy - 1200], [fx + (fx < 540 ? 900 : 200), fy + 200], [fx - (fx < 540 ? 200 : 900), fy + 200]]); ctx.fill(); ctx.restore(); }
  applyCam(ctx, cam, .85);   // back fence: posts, chain-link, green kickboards
  const top = fy - 760; ctx.save(); ctx.beginPath(); ctx.rect(-1600, top, 4300, 700); ctx.clip(); ctx.globalAlpha = .28; ctx.lineWidth = 3; ctx.strokeStyle = '#c9d3e8';
  for (let x = -1600; x < 2800; x += 46) { ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x + 700, top + 700); ctx.moveTo(x, top); ctx.lineTo(x - 700, top + 700); ctx.stroke(); } ctx.restore();
  line(ctx, -1600, top, 2700, top, 9, '#8a93ad'); for (let x = -1500; x < 2700; x += 380) line(ctx, x, top - 10, x, fy - 40, 12, '#8a93ad');
  for (let x = -1600; x < 2700; x += 300) { rrect(ctx, x, fy - 190, 296, 150, 6); fillStroke(ctx, '#2f7a4a', 5); }
  rrect(ctx, 380, fy - 330, 360, 110, 10); fillStroke(ctx, '#ffffff', 6); text(ctx, '5-A-SIDE', 560, fy - 275, 58, '#2f7a4a');
  applyCam(ctx, cam, 1);   // astroturf, frosty
  ctx.fillStyle = '#3a9a58'; ctx.fillRect(-1600, fy - 40, 4300, 2800);
  for (let i = 0; i < 14; i++) { const bx = -1600 + i * 320; ctx.beginPath(); ctx.moveTo(540 + (bx - 540) * .3, fy - 40); ctx.lineTo(540 + (bx + 160 - 540) * .3, fy - 40); ctx.lineTo(bx + 160, 2900); ctx.lineTo(bx, 2900); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fill(); }
  const fr = ctx.createLinearGradient(0, fy - 40, 0, fy + 900); fr.addColorStop(0, 'rgba(210,230,255,.45)'); fr.addColorStop(1, 'rgba(210,230,255,.12)'); ctx.fillStyle = fr; ctx.fillRect(-1600, fy - 40, 4300, 2800);
  line(ctx, -1600, fy + 60, 2700, fy + 60, 9, 'rgba(255,255,255,.85)');
  ctx.beginPath(); ctx.ellipse(540, fy + 330, 520, 140, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
  if (o.goalX != null) { const gx = o.goalX, gw = 420, gh = 300; ctx.save(); ctx.globalAlpha = .45; for (let i = 0; i <= 10; i++) line(ctx, gx + i * gw / 10, fy + 40 - gh, gx + i * gw / 10 + 24, fy + 20, 2, '#ffffff'); for (let j = 0; j <= 6; j++) line(ctx, gx, fy + 40 - gh + j * gh / 6, gx + gw + 24, fy + 40 - gh + j * gh / 6 + 8, 2, '#ffffff'); ctx.restore();
    path(ctx, [[gx, fy + 40], [gx, fy + 40 - gh], [gx + gw, fy + 40 - gh], [gx + gw, fy + 40]]); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#ffffff'; ctx.stroke(); }
  for (let i = 0; i < 30; i++) { const R = rng(i + 400); sparkle(ctx, -500 + R() * 2100, fy + 20 + R() * 900, 5 + R() * 8, .35 + .35 * Math.sin(t * 2.2 + i * 1.7)); }
}
// cartoon tooth, crown up (o.down: crown down, root up). y = centre. o: { dirt, glowTop, glowRoot, baby }
function tooth(ctx, x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); if (o.down) ctx.scale(1, -1);
  const rl = o.baby ? .35 : .85;   // root length (baby teeth have short roots)
  const root = () => { ctx.beginPath(); ctx.moveTo(-s * .3, 0); ctx.quadraticCurveTo(-s * .26, s * rl * .7, -s * .02, s * rl); ctx.quadraticCurveTo(s * .04, s * rl * 1.02, s * .08, s * rl * .9); ctx.quadraticCurveTo(s * .28, s * rl * .5, s * .3, 0); ctx.closePath(); };
  const crown = () => { ctx.beginPath(); ctx.moveTo(-s * .34, s * .04); ctx.quadraticCurveTo(-s * .44, -s * .42, -s * .3, -s * .62); ctx.quadraticCurveTo(0, -s * .72, s * .3, -s * .62); ctx.quadraticCurveTo(s * .44, -s * .42, s * .34, s * .04); ctx.closePath(); };
  if (o.glowRoot) { ctx.save(); ctx.globalAlpha = o.glowRoot; ctx.shadowColor = '#ff2d2d'; ctx.shadowBlur = s * .25; root(); ctx.fillStyle = '#ff6b5e'; ctx.fill(); ctx.restore(); }
  if (o.glowTop) { ctx.save(); ctx.globalAlpha = o.glowTop; ctx.shadowColor = '#3fe07a'; ctx.shadowBlur = s * .25; crown(); ctx.fillStyle = '#7dffaa'; ctx.fill(); ctx.restore(); }
  root(); fillStroke(ctx, o.glowRoot ? `rgb(255,${Math.round(236 - 120 * o.glowRoot)},${Math.round(200 - 110 * o.glowRoot)})` : '#f3e2c4', s * .05);
  crown(); fillStroke(ctx, '#ffffff', s * .05);
  ellipse(ctx, -s * .14, -s * .4, s * .07, s * .14, .2); ctx.fillStyle = 'rgba(160,200,255,.35)'; ctx.fill();
  if (o.dirt) { ctx.save(); ctx.globalAlpha = o.dirt; for (let i = 0; i < 7; i++) { const R = rng(i + 77); circle(ctx, (R() - .5) * s * .5, -s * .5 + R() * s * 1.1, s * (.03 + R() * .03)); ctx.fillStyle = '#7a5a3a'; ctx.fill(); } ctx.restore(); }
  ctx.restore();
}
function milkCarton(ctx, x, y, s, rot = 0) {   // y = bottom
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .3, -s, s * .6, s, s * .04); fillStroke(ctx, '#ffffff', s * .035);
  path(ctx, [[-s * .3, -s], [0, -s * 1.22], [s * .3, -s]]); fillStroke(ctx, '#e9f2ff', s * .035); rrect(ctx, -s * .06, -s * 1.3, s * .12, s * .1, s * .02); fillStroke(ctx, '#2f7fe0', s * .025);
  rrect(ctx, -s * .3, -s * .62, s * .6, s * .3, 0); fillStroke(ctx, '#2f7fe0', s * .03); text(ctx, 'MILK', 0, -s * .46, s * .18, '#ffffff');
  ctx.restore();
}
function milkCup(ctx, x, y, s, fill = .7, col = '#fbfbf6') {   // y = bottom, clear glass (col = drink)
  path(ctx, [[x - s * .32, y - s], [x + s * .32, y - s], [x + s * .26, y], [x - s * .26, y]]); ctx.fillStyle = 'rgba(220,240,255,.55)'; ctx.fill();
  const fy = y - s * fill; path(ctx, [[x - s * (.26 + .06 * fill), fy], [x + s * (.26 + .06 * fill), fy], [x + s * .26, y], [x - s * .26, y]]); ctx.fillStyle = col; ctx.fill();
  path(ctx, [[x - s * .32, y - s], [x + s * .32, y - s], [x + s * .26, y], [x - s * .26, y]]); ctx.lineWidth = s * .04; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, x - s * .2, y - s * .85, x - s * .17, y - s * .2, s * .03, 'rgba(255,255,255,.8)');
}
// close-up open mouth: upper teeth with one gap at index 2 (fill = 0..1, tooth sliding up into the gap)
function bigMouth(ctx, x, y, s, fill = 0, t = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-s * .62, 0); ctx.quadraticCurveTo(0, -s * .42, s * .62, 0); ctx.quadraticCurveTo(0, s * .62, -s * .62, 0); ctx.closePath(); fillStroke(ctx, '#5a1f2e', s * .03);
  ctx.save(); ctx.clip();
  ellipse(ctx, 0, s * .32, s * .34, s * .16); ctx.fillStyle = '#d0546a'; ctx.fill();   // tongue
  ctx.fillStyle = '#ef8b9b'; ctx.fillRect(-s, -s * .5, s * 2, s * .27);   // upper gum
  const n = 6, tw = s * .17;
  for (let i = 0; i < n; i++) { const tx = (i - (n - 1) / 2) * tw, ty = -s * .24, h = s * (.2 - Math.abs(i - 2.5) * .02);
    if (i === 2) { ellipse(ctx, tx, ty + s * .01, tw * .3, s * .03); ctx.fillStyle = '#b8495d'; ctx.fill(); if (fill > 0) tooth(ctx, tx, ty + h * .5 + (1 - fill) * s * .5, tw * 1.05, 0, { down: 1 }); continue; }
    rrect(ctx, tx - tw * .46, ty - s * .05, tw * .92, h + s * .05, tw * .3); fillStroke(ctx, '#ffffff', s * .016); }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-s * .62, 0); ctx.quadraticCurveTo(0, -s * .42, s * .62, 0); ctx.quadraticCurveTo(0, s * .62, -s * .62, 0); ctx.closePath(); ctx.lineWidth = s * .07; ctx.strokeStyle = '#c45a6e'; ctx.stroke(); ctx.lineWidth = s * .02; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function foldedCloth(ctx, x, y, w, h, rot = 0, col = '#ffffff') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -h / 2, w, h, Math.min(w, h) * .25); fillStroke(ctx, col, Math.max(4, Math.min(w, h) * .08)); const v = h > w; line(ctx, v ? -w * .2 : -w * .42, v ? -h * .42 : -h * .05, v ? -w * .2 : w * .42, v ? h * .42 : -h * .05, Math.max(3, Math.min(w, h) * .06), 'rgba(47,127,224,.45)'); ctx.restore(); }
// night street: emergency dentist shopfront with a glowing tooth sign
function drawDentist(ctx, cam, t, o = {}) {
  const fy = o.floor || 1200; applyCam(ctx, cam, .3);
  const g = ctx.createLinearGradient(0, -900, 0, fy); g.addColorStop(0, o.day ? '#5fb6ff' : '#10153f'); g.addColorStop(1, o.day ? '#d8f0ff' : '#34397c'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#d9d2c4'; ctx.fillRect(-1600, fy - 1500, 4300, 1500); for (let y = fy - 1500; y < fy; y += 120) line(ctx, -1600, y, 2700, y, 4, 'rgba(0,0,0,.08)');
  rrect(ctx, 60, fy - 1180, 960, 170, 16); fillStroke(ctx, '#1f5fc4', 8);
  const gl = ctx.createRadialGradient(540, fy - 1095, 0, 540, fy - 1095, 700); gl.addColorStop(0, 'rgba(120,200,255,.35)'); gl.addColorStop(1, 'rgba(120,200,255,0)'); ctx.fillStyle = gl; ctx.fillRect(-200, fy - 1800, 1500, 1400);
  if (o.icon) o.icon(ctx, 170, fy - 1095); else tooth(ctx, 170, fy - 1110, 110, -.1); text(ctx, o.l1 || 'EMERGENCY', 600, fy - 1130, 70, '#ffffff'); text(ctx, o.l2 || 'DENTIST', 600, fy - 1060, 62, '#9fe0ff');
  rrect(ctx, 60, fy - 960, 960, 960, 10); fillStroke(ctx, '#2a3550', 8);
  rrect(ctx, 100, fy - 920, 520, 640, 6); ctx.fillStyle = '#fff3c9'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 2; i++) { rrect(ctx, 160 + i * 230, fy - 700, 170, 230, 20); fillStroke(ctx, '#ffffff', 5); circle(ctx, 245 + i * 230, fy - 760, 40); fillStroke(ctx, '#ffffff', 5); }
  rrect(ctx, 660, fy - 920, 320, 920, 6); fillStroke(ctx, '#bfe6ff', 7); circle(ctx, 700, fy - 450, 14); fillStroke(ctx, '#ffd23a', 4);
  text(ctx, 'OPEN', 820, fy - 820, 54, '#3fae4f');
  ctx.fillStyle = '#7b8194'; ctx.fillRect(-1600, fy, 4300, 1600); ctx.fillStyle = '#9aa0b3'; ctx.fillRect(-1600, fy, 4300, 60); line(ctx, -1600, fy, 2700, fy, 6);
  for (let i = 0; i < 20; i++) { const R = rng(i + 600); sparkle(ctx, -300 + R() * 1700, fy + 120 + R() * 600, 5 + R() * 7, .3 + .3 * Math.sin(t * 2 + i)); }
}

// ===== E3: rainy junction on New Year's Eve =====
// small hatchback, side view facing right. gy = ground, s = length. o: { col, dent, haz (0..1 glow), driver(ctx) drawn inside the driver window, lights, flip }
function car3(ctx, x, gy, s, t, o = {}) {
  ctx.save(); ctx.translate(x, gy); ctx.scale((o.flip || 1) * s / 600, s / 600);
  const col = o.col || '#e8352e', haz = o.haz || 0;
  ellipse(ctx, 0, -6, 330, 26); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fill();
  if (o.lights) { const g = ctx.createLinearGradient(300, 0, 760, 0); g.addColorStop(0, 'rgba(255,240,190,.55)'); g.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = g; path(ctx, [[290, -170], [760, -260], [760, 10], [290, -120]]); ctx.fill(); }
  const cab = () => path(ctx, [[-215, -205], [-160, -335], [120, -335], [215, -205]]);
  cab(); fillStroke(ctx, col, 8);
  path(ctx, [[-180, -215], [-140, -315], [-20, -315], [-20, -215]]); fillStroke(ctx, '#9fd3ff', 6);   // rear window
  const win = () => path(ctx, [[0, -215], [0, -315], [108, -315], [188, -215]]);
  win(); ctx.fillStyle = '#9fd3ff'; ctx.fill();
  if (o.driver) { ctx.save(); win(); ctx.clip(); ctx.fillStyle = '#2a3550'; ctx.fillRect(-10, -330, 220, 130); o.driver(ctx); ctx.restore(); }
  win(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-300, -70); ctx.lineTo(-300, -190); ctx.quadraticCurveTo(-300, -215, -270, -215); ctx.lineTo(260, -215); ctx.quadraticCurveTo(300, -210, 305, -160); ctx.lineTo(305, -70); ctx.closePath(); fillStroke(ctx, col, 8);
  line(ctx, -10, -210, -10, -80, 5, 'rgba(0,0,0,.35)'); rrect(ctx, 20, -175, 46, 12, 5); fillStroke(ctx, '#ffffff', 3);
  rrect(ctx, 270, -185, 38, 40, 10); fillStroke(ctx, '#fff6c9', 5);   // headlight
  rrect(ctx, -306, -190, 22, 46, 6); fillStroke(ctx, '#ff6b6b', 5);   // tail light
  for (const [hx, hy] of [[296, -135], [-300, -132]]) { if (haz > 0) { const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, 120); g.addColorStop(0, `rgba(255,170,40,${.75 * haz})`); g.addColorStop(1, 'rgba(255,170,40,0)'); ctx.fillStyle = g; ctx.fillRect(hx - 120, hy - 120, 240, 240); }
    circle(ctx, hx, hy, 15); fillStroke(ctx, haz > .1 ? '#ffb02e' : '#c98a3a', 4); }
  if (o.dent === 'front') { ctx.save(); ctx.scale(-1, 1); }
  if (o.dent) { ctx.fillStyle = 'rgba(0,0,0,.22)'; path(ctx, [[-300, -200], [-262, -178], [-292, -150], [-252, -126], [-288, -98], [-300, -90]]); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = INK; path(ctx, [[-300, -200], [-262, -178], [-292, -150], [-252, -126], [-288, -98], [-300, -90]]); ctx.stroke(); line(ctx, -240, -170, -200, -150, 4, 'rgba(0,0,0,.4)'); line(ctx, -236, -118, -196, -128, 4, 'rgba(0,0,0,.4)'); }
  if (o.dent === 'front') ctx.restore();
  rrect(ctx, -310, -92, 70, 26, 8); fillStroke(ctx, '#5a5f70', 5); rrect(ctx, 250, -92, 66, 26, 8); fillStroke(ctx, '#5a5f70', 5);
  for (const wx of [-185, 185]) { circle(ctx, wx, -58, 60); fillStroke(ctx, '#2b2730', 8); circle(ctx, wx, -58, 26); fillStroke(ctx, '#c9cfe0', 5); }
  ctx.restore();
}
function fairyLights(ctx, x0, y0, x1, y1, sag, n, t, seed = 1) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); ctx.lineWidth = 4; ctx.strokeStyle = '#1b1d33'; ctx.stroke();
  const cols = ['#ffd23a', '#ff5fa8', '#5fd3ff', '#7dffaa', '#ff8a3d'];
  for (let i = 1; i < n; i++) { const k = i / n, x = (1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * (x0 + x1) / 2 + k * k * x1, y = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * ((y0 + y1) / 2 + sag * 2) + k * k * y1, c = cols[(i + seed) % 5];
    const g = ctx.createRadialGradient(x, y + 8, 0, x, y + 8, 34); g.addColorStop(0, c + '99'); g.addColorStop(1, c + '00'); ctx.fillStyle = g; ctx.fillRect(x - 34, y - 26, 68, 68);
    ellipse(ctx, x, y + 10, 8, 12); ctx.fillStyle = c; ctx.fill(); }
}
function drawJunction(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000; applyCam(ctx, cam, .2);
  const g = ctx.createLinearGradient(0, -900, 0, fy); g.addColorStop(0, '#0b1030'); g.addColorStop(1, '#2a2f6a'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  applyCam(ctx, cam, .55);   // shops + houses with warm windows
  const fronts = [['#5a4a7a', 0], ['#3f5a7a', 1], ['#6a4a5a', 0], ['#4a6a6a', 1], ['#5a4a7a', 0], ['#3f5a7a', 1]];
  fronts.forEach(([c, shop], i) => { const x = -900 + i * 480; rrect(ctx, x, fy - 1000, 470, 960, 4); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.stroke();
    for (let w = 0; w < 2; w++) { rrect(ctx, x + 60 + w * 200, fy - 880, 140, 170, 6); ctx.fillStyle = rng(i * 3 + w)() > .3 ? '#ffd98a' : '#2a2f55'; ctx.fill(); }
    if (shop) { rrect(ctx, x + 30, fy - 560, 410, 380, 6); ctx.fillStyle = '#ffe7a8'; ctx.fill(); rrect(ctx, x + 20, fy - 650, 430, 80, 8); fillStroke(ctx, i === 3 ? '#e8352e' : '#2f7fe0', 5); text(ctx, i === 3 ? 'HAPPY NEW YEAR' : 'OPEN LATE', x + 235, fy - 608, 44, '#ffffff'); } });
  applyCam(ctx, cam, .75);
  for (let i = 0; i < 4; i++) fairyLights(ctx, -700 + i * 700, fy - 1080 + (i % 2) * 40, 0 + i * 700, fy - 1060 - (i % 2) * 30, 90, 11, t, i);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#7d8294'; ctx.fillRect(-1600, fy - 40, 4300, 140); ctx.fillStyle = '#9aa0b3'; ctx.fillRect(-1600, fy - 40, 4300, 20);   // pavement
  rrect(ctx, -1600, fy + 92, 4300, 22, 4); fillStroke(ctx, '#c9cfe0', 4);   // kerb
  const rg = ctx.createLinearGradient(0, fy + 110, 0, fy + 1600); rg.addColorStop(0, '#2a2d40'); rg.addColorStop(1, '#3b3f58'); ctx.fillStyle = rg; ctx.fillRect(-1600, fy + 110, 4300, 2200);   // wet road
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [rx, c] of [[-300, '255,220,150'], [260, '255,210,120'], [900, '255,95,168'], [1400, '95,211,255']]) { const lg = ctx.createLinearGradient(0, fy + 120, 0, fy + 900); lg.addColorStop(0, `rgba(${c},.35)`); lg.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = lg; ctx.fillRect(rx - 40 + Math.sin(t * 1.3 + rx) * 6, fy + 120, 80, 780); } ctx.restore();
  for (let i = 0; i < 9; i++) rrect(ctx, -1500 + i * 480, fy + 600, 240, 22, 8), ctx.fillStyle = 'rgba(255,255,255,.75)', ctx.fill();
  if (o.lamp !== false) streetLamp(ctx, o.lampX || 980, fy + 20, 1150, 1);
}

// ===== E4: January sales shopping centre (upper walkway, glass railing, crowd) =====
const SALE_COLS = ['#e8352e', '#ffd23a', '#ff5fa8', '#2f7fe0', '#2fb3a1', '#ff8a3d'];
function drawMall(ctx, cam, t, o = {}) {
  const fy = o.floor || 1150; applyCam(ctx, cam, .3);
  ctx.fillStyle = '#f3ead8'; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  for (let i = 0; i < 6; i++) { rrect(ctx, -700 + i * 420, fy - 1500, 300, 200, 20); ctx.fillStyle = '#cfe9ff'; ctx.fill(); }   // skylights
  applyCam(ctx, cam, .6);   // shopfronts with SALE signs
  for (let i = 0; i < 7; i++) { const x = -1000 + i * 520, c = SALE_COLS[i % 6]; rrect(ctx, x, fy - 1000, 500, 860, 8); fillStroke(ctx, '#ffffff', 6);
    rrect(ctx, x + 20, fy - 980, 460, 120, 10); fillStroke(ctx, c, 6); text(ctx, i % 2 ? 'SALE' : 'UP TO 70% OFF', x + 250, fy - 918, i % 2 ? 78 : 48, c === '#ffd23a' ? INK : '#ffffff');
    rrect(ctx, x + 40, fy - 820, 420, 560, 6); ctx.fillStyle = '#fff6e0'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    for (let k = 0; k < 3; k++) { rrect(ctx, x + 80 + k * 130, fy - 700, 90, 140, 10); ctx.fillStyle = SALE_COLS[(i + k + 2) % 6]; ctx.fill(); } }
  for (let i = 0; i < 4; i++) { const x = -600 + i * 760; line(ctx, x, fy - 1300, x, fy - 1150, 4, '#8a8f9c'); rrect(ctx, x - 150, fy - 1160, 300, 110, 12); fillStroke(ctx, '#e8352e', 5); text(ctx, 'JANUARY SALE', x, fy - 1104, 34, '#ffffff'); }
  applyCam(ctx, cam, .8);   // bustling shoppers (silhouettes)
  ctx.fillStyle = '#e6dccb'; ctx.fillRect(-1600, fy - 140, 4300, 600);
  for (let i = 0; i < 12; i++) { const R = rng(i + 500), sp = (R() > .5 ? 1 : -1) * (60 + R() * 70), x = ((R() * 3000 + t * sp) % 3000 + 3000) % 3000 - 1100;
    drawStick(ctx, { x, y: fy - 40 + R() * 40, s: 300 + R() * 80, t, sil: SALE_COLS[i % 6] + '55', shadow: false, legs: walkLegs(t + i, 9, .45), arms: walkArms(t + i, 9, .4), flip: sp < 0 ? -1 : 1 }); }
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#d8cfbf'; ctx.fillRect(-1600, fy - 60, 4300, 2400); for (let x = -1600; x < 2700; x += 160) line(ctx, x, fy - 60, x + (x - 540) * .6, fy + 800, 3, 'rgba(0,0,0,.06)');
}
// glass balustrade + steel top rail in front of the characters (y = rail height)
function mallRail(ctx, y, x0 = -1600, x1 = 2700) {
  ctx.fillStyle = 'rgba(190,230,255,.28)'; ctx.fillRect(x0, y, x1 - x0, 1200); for (let x = x0; x < x1; x += 420) line(ctx, x, y, x, y + 1200, 6, 'rgba(255,255,255,.5)');
  rrect(ctx, x0, y - 16, x1 - x0, 32, 14); fillStroke(ctx, '#c9d0dc', 6);
}
// little month calendar: o.marks = day indexes with a red cross (past attacks)
function calendar3(ctx, x, y, s, lt, marks = [3, 9, 17]) {
  const p = popIn(lt, 0, .3); if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  rrect(ctx, -s / 2, -s * .45, s, s * .9, s * .06); fillStroke(ctx, '#ffffff', s * .02); rrect(ctx, -s / 2, -s * .45, s, s * .18, s * .06); fillStroke(ctx, '#e8352e', s * .02); text(ctx, 'DEC', 0, -s * .36, s * .1, '#ffffff');
  for (let i = 0; i < 21; i++) { const cx = -s * .4 + (i % 7) * s * .133, cy = -s * .15 + Math.floor(i / 7) * s * .2; circle(ctx, cx, cy, s * .025); ctx.fillStyle = '#c9cfe0'; ctx.fill();
    if (marks.includes(i)) { const k = clamp((lt - .3 - marks.indexOf(i) * .2) / .15); if (k > 0) { ctx.save(); ctx.globalAlpha = k; line(ctx, cx - s * .045, cy - s * .045, cx + s * .045, cy + s * .045, s * .025, '#e8352e'); line(ctx, cx + s * .045, cy - s * .045, cx - s * .045, cy + s * .045, s * .025, '#e8352e'); ctx.restore(); } } }
  ctx.restore();
}
// calm beach inside a clip region (call after clipping)
function beach3(ctx, x, y, w, h, t) {
  const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#7fd3ff'); g.addColorStop(1, '#d8f4ff'); ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  circle(ctx, x + w * .25, y - h * .22, h * .12); ctx.fillStyle = '#ffe27a'; ctx.fill();
  ctx.fillStyle = '#2fa3c9'; ctx.fillRect(x - w / 2, y + h * .02, w, h * .2); for (let i = 0; i < 4; i++) line(ctx, x - w * .4 + i * w * .22 + Math.sin(t + i) * 8, y + h * .1, x - w * .3 + i * w * .22 + Math.sin(t + i) * 8, y + h * .1, 5, 'rgba(255,255,255,.7)');
  ctx.fillStyle = '#f4dca0'; ctx.fillRect(x - w / 2, y + h * .2, w, h * .3);
  line(ctx, x - w * .28, y + h * .32, x - w * .22, y - h * .12, 8, '#8a5a3a'); for (const a of [-1.2, -.6, 0, .6]) { ctx.save(); ctx.translate(x - w * .22, y - h * .12); ctx.rotate(a); ellipse(ctx, h * .1, 0, h * .11, h * .03); ctx.fillStyle = '#3fa35b'; ctx.fill(); ctx.restore(); }
}

// ===== E5: icy front path, cold morning (house front, frosty lawn, garden wall + gate, street behind) =====
function drawIcyPath(ctx, cam, t, o = {}) {
  const fy = o.floor || 1150; applyCam(ctx, cam, .3);
  const g = ctx.createLinearGradient(0, -900, 0, fy); g.addColorStop(0, '#6fa8e6'); g.addColorStop(.7, '#bcd9f3'); g.addColorStop(1, '#ffd9b0'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  drawSun(ctx, 1350, fy - 820, 80, t, .8);
  applyCam(ctx, cam, .55);   // houses across the road, snowy roofs
  for (let i = 0; i < 6; i++) { const x = 700 + i * 420, h = 520 + (i % 2) * 90; rrect(ctx, x, fy - h, 400, h + 200, 4); ctx.fillStyle = i % 2 ? '#9a8fc4' : '#8aa0cc'; ctx.fill();
    path(ctx, [[x - 20, fy - h], [x + 200, fy - h - 160], [x + 420, fy - h]]); ctx.fillStyle = '#6f6a9a'; ctx.fill(); snowCap(ctx, x - 14, fy - h - 8, 428, 26);
    for (let k = 0; k < 2; k++) { rrect(ctx, x + 70 + k * 160, fy - h + 120, 100, 110, 6); ctx.fillStyle = (i + k) % 3 ? '#ffe0a0' : '#c8d6f0'; ctx.fill(); } }
  applyCam(ctx, cam, 1);
  if (o.behind) o.behind(ctx);   // e.g. the ambulance in the street, behind the garden wall
  // low garden wall + white gate (right), snowy hedge
  for (let x = 1050; x < 2700; x += 140) { rrect(ctx, x, fy - 120, 140, 180, 3); fillStroke(ctx, '#b5654a', 5); }
  snowCap(ctx, 1040, fy - 128, 1660, 22);
  const gx = o.gateX || 1380; ctx.fillStyle = '#e9eef7'; ctx.fillRect(gx, fy - 140, 260, 200);   // gap for the gate
  for (const px of [gx - 40, gx + 260]) { rrect(ctx, px, fy - 220, 60, 280, 6); fillStroke(ctx, '#a24f38', 6); snowCap(ctx, px - 6, fy - 226, 72, 18); }
  const open = o.gateOpen || 0; ctx.save(); ctx.translate(gx + 20, 0); ctx.scale(1 - open * .7, 1);
  for (let k = 0; k < 6; k++) { rrect(ctx, k * 38, fy - 170, 26, 200, 6); fillStroke(ctx, '#ffffff', 5); } rrect(ctx, -4, fy - 130, 230, 22, 6); fillStroke(ctx, '#ffffff', 5); rrect(ctx, -4, fy - 20, 230, 22, 6); fillStroke(ctx, '#ffffff', 5); ctx.restore();
  // house front: brick, door with wreath, warm windows with snowy sills
  ctx.fillStyle = '#b5654a'; ctx.fillRect(-1700, fy - 1700, 2700, 1700);
  for (let y = fy - 1700, r = 0; y < fy; y += 60, r++) { line(ctx, -1700, y, 1000, y, 4, 'rgba(70,25,15,.3)'); for (let x = -1700 + (r % 2) * 70; x < 1000; x += 140) line(ctx, x, y, x, y + 60, 4, 'rgba(70,25,15,.3)'); }
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const sl = ctx.createLinearGradient(1000, fy - 900, 200, fy); sl.addColorStop(0, 'rgba(255,200,120,.9)'); sl.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = sl; ctx.fillRect(-1700, fy - 1700, 2700, 1700); ctx.restore();
  line(ctx, 1000, fy - 1700, 1000, fy, 8, INK);
  const dx = 100, dw = 300, dh = 640;
  rrect(ctx, dx - 24, fy - dh - 24, dw + 48, dh + 24, 6); fillStroke(ctx, '#f4efe6', 7); rrect(ctx, dx, fy - dh, dw, dh, 4); fillStroke(ctx, '#c8423a', 7);
  for (const [ry, rh] of [[fy - dh + 50, 230], [fy - dh + 330, 250]]) { rrect(ctx, dx + 40, ry, dw - 80, rh, 6); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke(); }
  circle(ctx, dx + dw - 40, fy - dh * .48, 12); fillStroke(ctx, '#ffd23a', 4); rrect(ctx, dx + 110, fy - dh * .42, 80, 16, 4); fillStroke(ctx, '#ffd23a', 4);
  ctx.save(); ctx.translate(dx + dw / 2, fy - dh * .72); circle(ctx, 0, 0, 62); ctx.lineWidth = 28; ctx.strokeStyle = '#2f8a4f'; ctx.stroke(); circle(ctx, 0, 0, 62); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, 0, 0, 48); ctx.stroke(); path(ctx, [[-16, 46], [16, 46], [0, 68]]); fillStroke(ctx, '#e8352e', 4); ctx.restore();
  rrect(ctx, dx - 60, fy - 8, dw + 120, 46, 6); fillStroke(ctx, '#cfc9bf', 6); snowCap(ctx, dx - 64, fy - 12, dw + 128, 12);
  for (const [wx, ww] of [[-700, 420], [520, 420]]) { rrect(ctx, wx, fy - 800, ww, 380, 8); fillStroke(ctx, '#f4efe6', 7); rrect(ctx, wx + 22, fy - 778, ww - 44, 336, 4); ctx.fillStyle = '#ffd98a'; ctx.fill();
    line(ctx, wx + ww / 2, fy - 778, wx + ww / 2, fy - 442, 8, '#f4efe6'); rrect(ctx, wx - 14, fy - 420, ww + 28, 26, 6); fillStroke(ctx, '#f4efe6', 6); snowCap(ctx, wx - 18, fy - 424, ww + 36, 16); }
  if (o.bottles !== false) { milkBottle(ctx, dx + dw + 20, fy - 6, 70); }
  // ground: frosty bed by the wall, icy path, frosty lawn
  ctx.fillStyle = '#eef3fa'; ctx.fillRect(-1700, fy + 34, 4400, 2600); ctx.fillStyle = 'rgba(90,110,160,.22)'; ctx.fillRect(-1700, fy + 34, 4400, 12);
  const p0 = fy + 90, p1 = fy + 470;
  const pg = ctx.createLinearGradient(0, p0, 0, p1); pg.addColorStop(0, '#c4d9ee'); pg.addColorStop(1, '#a9c6e2'); ctx.fillStyle = pg; ctx.fillRect(-1700, p0, 4400, p1 - p0);
  line(ctx, -1700, p0, 2700, p0, 6, 'rgba(70,100,150,.45)'); line(ctx, -1700, p1, 2700, p1, 6, 'rgba(70,100,150,.45)');
  for (let x = -1600; x < 2700; x += 260) line(ctx, x, p0, x - 60, p1, 4, 'rgba(70,100,150,.22)');
  ctx.save(); ctx.beginPath(); ctx.rect(-1700, p0, 4400, p1 - p0); ctx.clip();
  for (let i = 0; i < 16; i++) { const R = rng(i + 640), x = -1500 + R() * 4000, y = p0 + 40 + R() * (p1 - p0 - 80); ellipse(ctx, x, y, 140 + R() * 160, 26 + R() * 18, -.06); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill(); }
  for (let i = 0; i < 10; i++) { const R = rng(i + 700), x = -1500 + R() * 4000, y = p0 + 30 + R() * (p1 - p0 - 60); line(ctx, x, y, x + 160, y - 40, 7, 'rgba(255,255,255,.7)'); }
  const glint = ctx.createRadialGradient(900, p0 + 160, 0, 900, p0 + 160, 520); glint.addColorStop(0, 'rgba(255,225,170,.55)'); glint.addColorStop(1, 'rgba(255,225,170,0)'); ctx.fillStyle = glint; ctx.fillRect(300, p0, 1200, p1 - p0);
  ctx.restore();
  for (let i = 0; i < 24; i++) { const R = rng(i + 230); sparkle(ctx, -800 + R() * 2600, (R() > .5 ? p1 + 40 + R() * 500 : fy + 50 + R() * 30), 6 + R() * 8, .45 + .35 * Math.sin(t * 2 + i)); }
}
// glass milk bottle (y = bottom centre when upright); spill = white puddle when knocked over
function milkBottle(ctx, x, y, s, rot = 0, spill = 0) {
  if (spill > 0) { ctx.save(); ctx.translate(x + Math.sin(rot) * s * 1.3, y - Math.cos(rot) * s * .1 + s * .25); const r = s * (.4 + spill * 1.3); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.bezierCurveTo(-r, -r * .32, -r * .2, -r * .3, r * .15, -r * .28); ctx.bezierCurveTo(r * .9, -r * .3, r * 1.1, 0, r * .6, r * .12); ctx.bezierCurveTo(r * .2, r * .3, -r * .9, r * .25, -r, 0); fillStroke(ctx, '#fbfbff', 5); ellipse(ctx, -r * .2, -r * .1, r * .3, r * .06); ctx.fillStyle = 'rgba(180,200,230,.5)'; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-s * .28, 0); ctx.lineTo(-s * .28, -s * .62); ctx.quadraticCurveTo(-s * .28, -s * .86, -s * .14, -s * .98); ctx.lineTo(-s * .14, -s * 1.12); ctx.lineTo(s * .14, -s * 1.12); ctx.lineTo(s * .14, -s * .98); ctx.quadraticCurveTo(s * .28, -s * .86, s * .28, -s * .62); ctx.lineTo(s * .28, 0); ctx.closePath();
  ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(160,200,230,.35)'; ctx.fillRect(s * .08, -s * 1.2, s * .3, s * 1.3); ctx.restore(); ctx.lineWidth = Math.max(4, s * .06); ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, -s * .17, -s * 1.22, s * .34, s * .14, s * .04); fillStroke(ctx, '#2fa35b', Math.max(3, s * .05)); ctx.restore();
}
// rolled-up coat (cylinder with a spiral end), x,y = centre
function rolledCoat(ctx, x, y, w, h, rot = 0, col = '#2f6fd0') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, h / 2); fillStroke(ctx, col, 6);
  for (let i = -2; i <= 2; i++) line(ctx, i * w * .16, -h / 2 + 6, i * w * .16 + 10, h / 2 - 6, 4, 'rgba(0,0,0,.18)');
  ellipse(ctx, w / 2 - h * .28, 0, h * .3, h / 2 - 2); fillStroke(ctx, col, 5); ctx.beginPath(); for (let a = 0; a < 9; a += .3) { const r = a / 9 * (h / 2 - 8); ctx.lineTo(w / 2 - h * .28 + Math.cos(a) * r * .6, Math.sin(a) * r); } ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}

// ===== E6: snowy back garden, bright day (fence, shed, snowman, bird table) =====
function drawSnowGarden(ctx, cam, t, o = {}) {
  const fy = o.floor || 1150; applyCam(ctx, cam, .3);
  const g = ctx.createLinearGradient(0, -900, 0, fy); g.addColorStop(0, '#4fa3ea'); g.addColorStop(1, '#d6eeff'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  drawSun(ctx, 1250, fy - 1150, 70, t, .6);
  applyCam(ctx, cam, .5);   // rooftops + snowy trees beyond the fence
  for (let i = 0; i < 7; i++) { const x = -700 + i * 420, h = 360 + (i % 3) * 60; rrect(ctx, x, fy - h, 380, h + 200, 4); ctx.fillStyle = ['#c98f7a', '#b9a3c9', '#9fb5d6'][i % 3]; ctx.fill(); path(ctx, [[x - 20, fy - h], [x + 190, fy - h - 140], [x + 400, fy - h]]); ctx.fillStyle = '#8a7f9a'; ctx.fill(); snowCap(ctx, x - 14, fy - h - 6, 408, 26); }
  for (let i = 0; i < 6; i++) { const x = -500 + i * 520, y = fy - 330; for (const [dx, dy, r] of [[0, 0, 120], [-80, 50, 90], [90, 40, 95], [0, -90, 90]]) { circle(ctx, x + dx, y + dy, r); ctx.fillStyle = '#e8f2ff'; ctx.fill(); } line(ctx, x, y + 60, x, fy, 26, '#7a5a48'); }
  applyCam(ctx, cam, .82);   // wooden fence with snow on top
  ctx.fillStyle = '#a8703f'; ctx.fillRect(-1600, fy - 470, 4400, 770);
  for (let x = -1600; x < 2800; x += 110) { line(ctx, x, fy - 470, x, fy, 5, 'rgba(70,35,15,.45)'); }
  line(ctx, -1600, fy - 360, 2800, fy - 360, 8, 'rgba(70,35,15,.35)'); line(ctx, -1600, fy - 120, 2800, fy - 120, 8, 'rgba(70,35,15,.35)');
  snowCap(ctx, -1610, fy - 478, 4420, 28);
  applyCam(ctx, cam, 1);
  // shed (left) + bird table, snowman (right), snowy bushes
  const sx = o.shedX == null ? -360 : o.shedX; rrect(ctx, sx - 260, fy - 560, 520, 560, 6); fillStroke(ctx, '#3f9a6b', 7); for (let x = sx - 260; x < sx + 260; x += 52) line(ctx, x, fy - 560, x, fy, 4, 'rgba(0,0,0,.18)');
  path(ctx, [[sx - 300, fy - 560], [sx, fy - 720], [sx + 300, fy - 560]]); fillStroke(ctx, '#5a4a6a', 7); snowCap(ctx, sx - 300, fy - 570, 600, 34);
  rrect(ctx, sx - 90, fy - 400, 180, 400, 6); fillStroke(ctx, '#2f7a52', 6); circle(ctx, sx + 60, fy - 200, 10); ctx.fillStyle = '#ffd23a'; ctx.fill();
  if (o.snowman !== false) snowman(ctx, o.snowmanX || 1280, fy + 60, 520, t);
  for (const [bx, bw] of [[-900, 420], [180, 300], [1700, 460]]) { ellipse(ctx, bx, fy - 40, bw / 2, 120); fillStroke(ctx, '#3f8f5a', 6); ellipse(ctx, bx, fy - 120, bw / 2 - 20, 50); ctx.fillStyle = '#f4f8ff'; ctx.fill(); }
  // snowy lawn: blue shadows, footprints, spare snowballs
  ctx.fillStyle = '#f4f8ff'; ctx.fillRect(-1700, fy, 4500, 2600); ctx.fillStyle = 'rgba(110,140,200,.25)'; ctx.fillRect(-1700, fy, 4500, 16);
  for (let i = 0; i < 14; i++) { const R = rng(i + 820); ellipse(ctx, -900 + R() * 3000, fy + 140 + R() * 700, 160 + R() * 200, 26); ctx.fillStyle = 'rgba(140,170,220,.18)'; ctx.fill(); }
  for (let i = 0; i < 12; i++) { const R = rng(i + 860), x = -200 + i * 150, y = fy + 260 + (i % 2) * 50; ellipse(ctx, x, y, 22, 11, .2); ctx.fillStyle = 'rgba(120,150,210,.35)'; ctx.fill(); }
  for (const [bx, by] of [[150, 1250], [210, 1270], [175, 1225]]) { circle(ctx, bx + (o.ballsX || 0), by + (fy - 1150), 26); fillStroke(ctx, '#ffffff', 5); }
  for (let i = 0; i < 20; i++) { const R = rng(i + 900); sparkle(ctx, -800 + R() * 2800, fy + 40 + R() * 800, 6 + R() * 8, .4 + .35 * Math.sin(t * 2 + i)); }
}
function snowman(ctx, x, gy, s, t) {   // gy = ground; carrot nose, scarf, stick arms
  for (const [dy, r] of [[-.2, .2], [-.52, .15], [-.77, .11]]) { circle(ctx, x, gy + dy * s, r * s); fillStroke(ctx, '#ffffff', s * .012); }
  line(ctx, x - .14 * s, gy - .55 * s, x - .32 * s, gy - .68 * s, s * .014, '#6a4a32'); line(ctx, x + .14 * s, gy - .55 * s, x + .3 * s, gy - .66 * s, s * .014, '#6a4a32');
  for (const d of [-1, 1]) { circle(ctx, x + d * .04 * s, gy - .8 * s, .012 * s); ctx.fillStyle = INK; ctx.fill(); }
  path(ctx, [[x, gy - .77 * s], [x + .12 * s, gy - .755 * s], [x, gy - .745 * s]]); fillStroke(ctx, '#ff8a3d', s * .008);
  rrect(ctx, x - .13 * s, gy - .68 * s, .26 * s, .05 * s, .02 * s); fillStroke(ctx, '#e8352e', s * .01); rrect(ctx, x + .04 * s, gy - .66 * s, .05 * s, .14 * s, .02 * s); fillStroke(ctx, '#e8352e', s * .01);
  for (let i = 0; i < 3; i++) { circle(ctx, x, gy - (.43 + i * .07) * s, .014 * s); ctx.fillStyle = INK; ctx.fill(); }
}
// snowball in flight (k 0..1 squash on hit) + burst of powder (p 0..1 after impact)
function snowball(ctx, x, y, r) { circle(ctx, x, y, r); fillStroke(ctx, '#ffffff', Math.max(4, r * .14)); ellipse(ctx, x - r * .3, y - r * .3, r * .3, r * .18, -.5); ctx.fillStyle = 'rgba(160,190,230,.5)'; ctx.fill(); }
function snowBurst(ctx, x, y, r, p, seed = 3) {
  if (p <= 0 || p >= 1) return; const R = rng(seed), k = .75 + easeOut(clamp(p * 3)) * .5;
  ctx.save(); ctx.globalAlpha = clamp((1 - p) * 1.6);
  ctx.beginPath(); for (let i = 0; i <= 16; i++) { const ang = i / 16 * TAU, rr = r * k * (.55 + (i % 2 ? .2 : 0) + R() * .12), px = x + Math.cos(ang) * rr, py = y + Math.sin(ang) * rr; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath();
  ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(110,140,200,.85)'; ctx.lineJoin = 'round'; ctx.stroke();
  for (let i = 0; i < 10; i++) { const ang = R() * TAU, d = r * (.45 + easeOut(p) * (1.1 + R() * .8)); circle(ctx, x + Math.cos(ang) * d, y + Math.sin(ang) * d + p * p * r * .8, r * (.08 + R() * .1) * (1 - p * .5)); fillStroke(ctx, '#ffffff', 4); }
  for (let i = 0; i < 5; i++) sparkle(ctx, x + Math.cos(i * 1.3) * r * (.8 + p), y + Math.sin(i * 1.3) * r * (.8 + p), r * .14, 1);
  ctx.restore();
}
// cartoon eye (icons): o.blood (red patch), o.odd (irregular pupil), o.ghost (second offset eye), o.arrows (crossed look arrows)
function eyeIcon(ctx, x, y, s, o = {}) {
  const one = (dx, al) => { ctx.save(); ctx.globalAlpha *= al; ctx.translate(x + dx, y);
    ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.quadraticCurveTo(0, -s * .48, s * .5, 0); ctx.quadraticCurveTo(0, s * .48, -s * .5, 0); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.save(); ctx.clip(); if (o.blood) { ellipse(ctx, -s * .27, s * .02, s * .16 * o.blood, s * .12 * o.blood, .3); ctx.fillStyle = '#e8352e'; ctx.fill(); }
    circle(ctx, 0, 0, s * .2); ctx.fillStyle = '#4a8fe0'; ctx.fill(); ctx.lineWidth = s * .02; ctx.strokeStyle = INK; ctx.stroke();
    if (o.odd) { ctx.beginPath(); ctx.moveTo(-s * .06, -s * .07); ctx.quadraticCurveTo(s * .1, -s * .1, s * .07, 0); ctx.lineTo(s * .02, s * .15); ctx.quadraticCurveTo(-s * .1, s * .06, -s * .06, -s * .07); ctx.fillStyle = INK; ctx.fill(); } else { circle(ctx, 0, 0, s * .09); ctx.fillStyle = INK; ctx.fill(); }
    circle(ctx, -s * .06, -s * .07, s * .04); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.quadraticCurveTo(0, -s * .48, s * .5, 0); ctx.quadraticCurveTo(0, s * .48, -s * .5, 0); ctx.closePath(); ctx.lineWidth = s * .05; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };
  if (o.ghost) one(s * .2, .45); one(0, 1);
  if (o.arrows) { for (const d of [-1, 1]) { line(ctx, x + d * s * .6, y + s * .42, x + d * s * .3, y + s * .42, s * .06, INK); path(ctx, [[x + d * s * .66, y + s * .42], [x + d * s * .52, y + s * .33], [x + d * s * .52, y + s * .51]]); ctx.fillStyle = INK; ctx.fill(); }
    line(ctx, x - s * .14, y + s * .3, x + s * .14, y + s * .54, s * .06, '#e8352e'); line(ctx, x + s * .14, y + s * .3, x - s * .14, y + s * .54, s * .06, '#e8352e'); }
}
// medicine box (y = centre)
function pillBox(ctx, x, y, s, lab, col = '#2f7fe0', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -s * .5, -s * .3, s, s * .6, s * .06); fillStroke(ctx, '#ffffff', s * .03);
  rrect(ctx, -s * .5, -s * .3, s, s * .17, s * .06); fillStroke(ctx, col, s * .03); text(ctx, lab, 0, s * .06, fitSize(ctx, lab, s * .17, s * .86), INK);
  for (let i = 0; i < 3; i++) { ellipse(ctx, -s * .22 + i * s * .22, s * .2, s * .07, s * .035); fillStroke(ctx, i % 2 ? col : '#ffffff', s * .015); }
  ctx.restore();
}

// ===== E7: garage, wet floor, extension lead =====
// fuse box on the wall. x,y = centre, s = width. o.off: 0 main switch up (ON) .. 1 down (OFF)
function consumerUnit(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); const u = s / 400; ctx.scale(u, u);
  rrect(ctx, -200, -150, 400, 300, 24); fillStroke(ctx, '#f4f4ef', 9);
  text(ctx, 'MAIN SWITCH', -112, -108, 26, INK);
  rrect(ctx, -180, -78, 360, 156, 14); fillStroke(ctx, '#d9dce3', 6);
  rrect(ctx, -168, -66, 112, 132, 12); fillStroke(ctx, '#e8352e', 6);   // big red main switch
  const k = clamp(o.off || 0), ly = lerp(-26, 26, k);
  rrect(ctx, -150, ly - 22, 76, 44, 10); fillStroke(ctx, '#ffffff', 5); text(ctx, k < .5 ? 'ON' : 'OFF', -112, ly + 2, 24, k < .5 ? '#2a8a3e' : '#e8352e');
  for (let i = 0; i < 6; i++) { const bx = -40 + i * 36; rrect(ctx, bx, -60, 28, 120, 6); fillStroke(ctx, '#ffffff', 4); rrect(ctx, bx + 7, -38, 14, 26, 4); ctx.fillStyle = INK; ctx.fill(); }
  path(ctx, [[150, 95], [182, 140], [118, 140]]); fillStroke(ctx, '#ffd23a', 5);   // warning sticker
  path(ctx, [[154, 105], [142, 122], [152, 122], [146, 136], [162, 116], [152, 116]]); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
// 4-way extension socket block. x,y = centre, s = length
function socketBlock(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const u = s / 300; ctx.scale(u, u);
  rrect(ctx, -150, -42, 300, 84, 22); fillStroke(ctx, '#ffffff', 8);
  for (let i = 0; i < 3; i++) { const sx = -95 + i * 80; rrect(ctx, sx - 28, -26, 56, 52, 10); fillStroke(ctx, '#eef0f5', 4); line(ctx, sx - 10, -8, sx - 10, 8, 6); line(ctx, sx + 10, -8, sx + 10, 8, 6); }
  ctx.restore();
}
// orange cable reel on the floor. x = centre, gy = floor, s = diameter
function cableReel(ctx, x, gy, s) {
  ctx.save(); ctx.translate(x, gy - s * .5);
  line(ctx, -s * .42, s * .5, -s * .3, 0, s * .06); line(ctx, s * .42, s * .5, s * .3, 0, s * .06);
  circle(ctx, 0, 0, s * .5); fillStroke(ctx, '#ff8a3d', s * .04);
  circle(ctx, 0, 0, s * .38); fillStroke(ctx, '#ffb070', s * .03);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, 0, s * (.2 + i * .045), 0, TAU); ctx.lineWidth = s * .025; ctx.strokeStyle = '#ff8a3d'; ctx.stroke(); }
  circle(ctx, 0, 0, s * .12); fillStroke(ctx, '#ffffff', s * .03);
  rrect(ctx, -s * .18, -s * .62, s * .36, s * .14, s * .05); fillStroke(ctx, INK, s * .02);
  ctx.restore();
}
// electric-shock zigzags around a body: steady yellow (no flashing), they only wiggle. x,y = chest centre, r = radius
function zapLines(ctx, x, y, r, t, a = 1, n = 8, seed = 3) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.lineJoin = 'miter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const R = rng(seed + i * 7), an = i / n * TAU + R() * .4, r0 = r * (.78 + R() * .12), r1 = r * (1.12 + R() * .18), w = r * .09;
    const pts = []; for (let j = 0; j <= 3; j++) { const k = j / 3, rr = lerp(r0, r1, k), off = (j % 2 ? 1 : -1) * w * (1 + .3 * Math.sin(t * 7 + i * 2.1 + j)); pts.push([x + Math.cos(an) * rr - Math.sin(an) * off, y + Math.sin(an) * rr + Math.cos(an) * off]); }
    for (const [lw, col] of [[r * .07, INK], [r * .036, '#ffd23a']]) { ctx.beginPath(); pts.forEach((p, j) => j ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.stroke(); }
  }
  ctx.restore();
}
// steady yellow glow (no flashing)
function glowAt(ctx, x, y, r, a = 1) {
  if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,226,80,${.85 * a})`); g.addColorStop(.35, `rgba(255,210,60,${.45 * a})`); g.addColorStop(1, 'rgba(255,210,60,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// cable: a sagging curve between two points
function cable(ctx, x0, y0, x1, y1, sag = 60, w = 14, col = '#ff8a3d') {
  ctx.save(); ctx.lineCap = 'round'; for (const [lw, c] of [[w + 9, INK], [w, col]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.stroke(); } ctx.restore();
}
// garage, one depth (shallow room). o: { floor, lit 0..1 strip light, off 0..1 main switch, cuX, puddleX, reelX }
function drawGarage(ctx, cam, t, o = {}) {
  const fy = o.floor || 1150, lit = o.lit == null ? 1 : o.lit; applyCam(ctx, cam, 1);
  ctx.fillStyle = '#cdd2dc'; ctx.fillRect(-2000, -2600, 5000, fy + 2600);
  for (let r = 1; r < 22; r++) { const y = fy - 70 - r * 105; line(ctx, -2000, y, 3200, y, 4, 'rgba(90,96,115,.28)'); for (let x = -2000 + (r % 2) * 125; x < 3200; x += 250) line(ctx, x, y, x, y + 105, 4, 'rgba(90,96,115,.28)'); }
  ctx.fillStyle = '#8f96a6'; ctx.fillRect(-2000, fy - 70, 5000, 70); line(ctx, -2000, fy - 70, 3200, fy - 70, 5, 'rgba(0,0,0,.25)');
  // high window, snowy evening outside
  const wx = 700; rrect(ctx, wx - 210, fy - 1130, 420, 330, 12); fillStroke(ctx, '#ffffff', 9);
  ctx.save(); rrect(ctx, wx - 190, fy - 1110, 380, 290, 6); ctx.clip();
  const g = ctx.createLinearGradient(0, fy - 1110, 0, fy - 820); g.addColorStop(0, '#5b7fd6'); g.addColorStop(1, '#c9dcff'); ctx.fillStyle = g; ctx.fillRect(wx - 200, fy - 1120, 400, 310);
  for (let i = 0; i < 4; i++) { const hx = wx - 220 + i * 130; rrect(ctx, hx, fy - 930, 110, 140, 4); ctx.fillStyle = '#8a8fb5'; ctx.fill(); snowCap(ctx, hx - 6, fy - 934, 122, 20); }
  for (let i = 0; i < 14; i++) { const R = rng(i + 70); circle(ctx, wx - 190 + R() * 380, fy - 1110 + ((R() * 290 + t * 40) % 290), 5); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  ctx.restore(); line(ctx, wx, fy - 1110, wx, fy - 820, 8, '#ffffff'); rrect(ctx, wx - 230, fy - 810, 460, 26, 8); fillStroke(ctx, '#ffffff', 6); snowCap(ctx, wx - 186, fy - 826, 372, 14);
  // pegboard + tools, workbench (left)
  rrect(ctx, -470, fy - 1060, 520, 380, 10); fillStroke(ctx, '#c99a62', 7);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { circle(ctx, -440 + i * 58, fy - 1030 + j * 62, 5); ctx.fillStyle = 'rgba(70,40,20,.4)'; ctx.fill(); }
  ctx.save(); ctx.fillStyle = '#3a3f4a';
  rrect(ctx, -410, fy - 1000, 22, 200, 8); ctx.fill(); rrect(ctx, -440, fy - 1010, 82, 50, 10); ctx.fill();   // hammer
  ctx.translate(-270, fy - 880); ctx.rotate(.15); rrect(ctx, -14, -110, 28, 200, 10); ctx.fill(); circle(ctx, 0, -120, 34); ctx.fill(); ctx.restore();   // spanner
  ctx.save(); ctx.fillStyle = '#3a3f4a'; path(ctx, [[-170, fy - 1010], [-20, fy - 960], [-20, fy - 880], [-170, fy - 940]]); ctx.fill(); rrect(ctx, -210, fy - 1020, 60, 90, 16); ctx.fill(); ctx.restore();   // saw
  rrect(ctx, -500, fy - 440, 600, 50, 8); fillStroke(ctx, '#b07a45', 7);
  for (const lx of [-470, 60]) { rrect(ctx, lx, fy - 395, 30, 325, 4); fillStroke(ctx, '#8a5a32', 6); }
  rrect(ctx, -460, fy - 250, 560, 26, 4); fillStroke(ctx, '#8a5a32', 5);
  rrect(ctx, -400, fy - 540, 220, 100, 12); fillStroke(ctx, '#e8352e', 7); rrect(ctx, -330, fy - 572, 80, 36, 10); fillStroke(ctx, '#3a3f4a', 6);   // toolbox
  sCan(ctx, -60, fy - 440, 110, '#2f7fe0'); sCan(ctx, 30, fy - 440, 80, '#ffd23a');
  // consumer unit + conduit, broom, shelves (right)
  const cx = o.cuX || 1150; line(ctx, cx, fy - 1500, cx, fy - 900, 16, '#e9ebf0'); line(ctx, cx - 9, fy - 1500, cx - 9, fy - 900, 3, 'rgba(0,0,0,.25)');
  consumerUnit(ctx, cx, fy - 780, 230, { off: o.off || 0 });
  ctx.save(); ctx.translate(1390, fy - 70); ctx.rotate(.12); rrect(ctx, -8, -720, 16, 720, 6); fillStroke(ctx, '#c98a52', 4); rrect(ctx, -70, -40, 140, 50, 12); fillStroke(ctx, '#2fb3a1', 6); ctx.restore();
  for (const sy of [fy - 900, fy - 560]) { rrect(ctx, 1450, sy, 560, 24, 4); fillStroke(ctx, '#b07a45', 6); }
  sCan(ctx, 1520, fy - 900, 120, '#e8352e', 'PAINT'); sCan(ctx, 1640, fy - 900, 100, '#3fa35b'); sBox(ctx, 1820, fy - 900, 200, 150, '#d9b382');
  sBox(ctx, 1560, fy - 560, 200, 190, '#d9b382'); sBottle(ctx, 1730, fy - 560, 150, '#2f7fe0'); sCan(ctx, 1850, fy - 560, 110, '#ffd23a');
  // strip light
  rrect(ctx, 300, fy - 1330, 600, 44, 20); fillStroke(ctx, lit > .5 ? '#fffbe0' : '#c9ccd4', 7);
  if (lit > 0) { ctx.save(); ctx.globalAlpha = .35 * lit; const gl = ctx.createRadialGradient(600, fy - 1300, 0, 600, fy - 1300, 900); gl.addColorStop(0, '#fff6c9'); gl.addColorStop(1, 'rgba(255,246,201,0)'); ctx.fillStyle = gl; ctx.fillRect(-300, fy - 2200, 1800, 1800); ctx.restore(); }
  // concrete floor, stains, joints
  ctx.fillStyle = '#a9aeb8'; ctx.fillRect(-2000, fy, 5200, 2600); ctx.fillStyle = 'rgba(0,0,0,.1)'; ctx.fillRect(-2000, fy, 5200, 16);
  for (let i = -6; i < 12; i++) line(ctx, 540 + (i * 420 - 540) * .5, fy, 540 + (i * 420 - 540) * 2.2, fy + 1600, 4, 'rgba(70,75,90,.18)');
  for (const yy of [fy + 230, fy + 620]) line(ctx, -2000, yy, 3200, yy, 4, 'rgba(70,75,90,.18)');
  ellipse(ctx, 1250, fy + 330, 190, 40); ctx.fillStyle = 'rgba(60,60,70,.18)'; ctx.fill();
  if (o.puddle !== false) drawPuddle(ctx, o.puddleX || 640, fy + 175, 330, 70);
  cableReel(ctx, o.reelX || -120, fy + 120, 190);
  line(ctx, -2000, fy, 3200, fy, 6);
}

// ===== E8: winter park path, dog, forearm close-ups =====
function bareTree(ctx, x, gy, h, seed = 1, col = '#6b5a66') {
  const R = rng(seed); ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col;
  const br = (x0, y0, a, len, w, d) => { const x1 = x0 + Math.sin(a) * len, y1 = y0 - Math.cos(a) * len; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    if (d > 0) for (let i = 0; i < 2; i++) br(x1, y1, a + (i ? 1 : -1) * (.35 + R() * .3), len * (.62 + R() * .12), w * .62, d - 1); };
  br(x, gy, (R() - .5) * .1, h * .42, h * .05, 4); ctx.restore();
}
// winter park: low sun, bare trees, snow patches, tarmac path, lamp, bench, café kiosk in the distance. fy = horizon of the grass
function drawWinterPark(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000; applyCam(ctx, cam, .3);
  const g = ctx.createLinearGradient(0, -700, 0, fy); g.addColorStop(0, '#8fb3e0'); g.addColorStop(.7, '#f3d9c4'); g.addColorStop(1, '#ffd9a8'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  drawSun(ctx, -80, fy - 260, 80, t, .7);
  applyCam(ctx, cam, .55);
  for (let i = 0; i < 9; i++) bareTree(ctx, -900 + i * 330 + (i % 2) * 60, fy - 40, 300 + (i % 3) * 70, i + 5, '#8a7a8c');
  ctx.beginPath(); ctx.moveTo(-1700, fy - 40); for (let x = -1700; x <= 2900; x += 100) ctx.lineTo(x, fy - 50 - Math.sin(x * .004) * 20); ctx.lineTo(2900, fy + 500); ctx.lineTo(-1700, fy + 500); ctx.closePath(); ctx.fillStyle = '#a7c48f'; ctx.fill();
  // café kiosk
  const kx = o.cafeX == null ? 1350 : o.cafeX; rrect(ctx, kx - 170, fy - 300, 340, 260, 8); fillStroke(ctx, '#d9c3a0', 6); path(ctx, [[kx - 200, fy - 300], [kx, fy - 400], [kx + 200, fy - 300]]); fillStroke(ctx, '#8a5a6a', 6); snowCap(ctx, kx - 200, fy - 306, 400, 22);
  rrect(ctx, kx - 140, fy - 250, 160, 110, 6); fillStroke(ctx, '#ffe6a6', 5); rrect(ctx, kx + 50, fy - 240, 90, 200, 6); fillStroke(ctx, '#3f9a6b', 5); text(ctx, 'CAFÉ', kx, fy - 340, 40, '#ffffff', INK, 6); text(ctx, 'CAFÉ', kx, fy - 340, 40, '#ffffff');
  applyCam(ctx, cam, .8);
  for (const [tx, h, sd] of [[-700, 760, 2], [140, 640, 3], [1050, 820, 4], [1900, 700, 6]]) bareTree(ctx, tx, fy + 60, h, sd, '#5e4b55');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#9dbb83'; ctx.fillRect(-1800, fy, 4800, 2600); line(ctx, -1800, fy, 3000, fy, 5, 'rgba(0,0,0,.25)');
  for (let i = 0; i < 16; i++) { const R = rng(i + 950); ellipse(ctx, -1200 + R() * 3600, fy + 80 + R() * 900, 120 + R() * 220, 28 + R() * 30); ctx.fillStyle = '#f4f8ff'; ctx.fill(); }
  // path: curves from the distance down to the bottom of the frame
  ctx.beginPath(); ctx.moveTo(470, fy); ctx.lineTo(650, fy); ctx.quadraticCurveTo(900, fy + 500, 1500, 2700); ctx.lineTo(-500, 2700); ctx.quadraticCurveTo(300, fy + 500, 470, fy); ctx.closePath(); fillStroke(ctx, '#8d8f9e', 6);
  ctx.save(); ctx.clip(); for (let i = 0; i < 30; i++) { const R = rng(i + 990); circle(ctx, -300 + R() * 1900, fy + 40 + R() * 1500, 3 + R() * 4); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fill(); } ctx.restore();
  if (o.lamp !== false) streetLamp(ctx, o.lampX || 1150, fy + 380, 900, 0);
  if (o.bench) drawBench(ctx, o.bench[0], o.bench[1], o.bench[2] || 460);
  for (let i = 0; i < 18; i++) { const R = rng(i + 930); sparkle(ctx, -800 + R() * 2800, fy + 60 + R() * 900, 5 + R() * 7, .35 + .3 * Math.sin(t * 2 + i)); }
}
// cartoon dog, side view facing right (flip -1 = left). gy = ground, s = body length. o: { run (0 standing .. 1 full gallop), col, lead, mouth }
function dog3(ctx, x, gy, s, t, o = {}) {
  const run = o.run == null ? 1 : o.run, ph = t * 14, col = o.col || '#d79a52', dk = '#a96b34';
  ctx.save(); ctx.translate(x, gy); ctx.scale((o.flip || 1) * s / 300, s / 300);
  ellipse(ctx, 0, 0, 150, 16); ctx.fillStyle = 'rgba(40,30,50,.22)'; ctx.fill();
  const bob = -Math.abs(Math.sin(ph)) * 14 * run;
  ctx.translate(0, bob);
  // legs (back pair, then body, then front pair)
  const leg = (lx, a) => { const fx = lx + Math.sin(a) * 46, fy = -8 - Math.max(0, Math.cos(a)) * 0; ctx.lineCap = 'round'; line(ctx, lx, -70, fx, fy, 24, INK); line(ctx, lx, -70, fx, fy, 14, col); ellipse(ctx, fx + 6, fy, 16, 10); ctx.fillStyle = INK; ctx.fill(); };
  leg(-80, Math.sin(ph + 1.2) * .9 * run); leg(70, Math.sin(ph + 3.6) * .9 * run);
  // tail
  ctx.beginPath(); ctx.moveTo(-120, -110); ctx.quadraticCurveTo(-175, -150 - Math.sin(t * 9) * 12, -160, -205); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.stroke();
  rrect(ctx, -140, -150, 270, 100, 50); fillStroke(ctx, col, 8);
  ellipse(ctx, -40, -120, 50, 26, .1); ctx.fillStyle = dk; ctx.fill();
  leg(-60, Math.sin(ph) * .9 * run); leg(95, Math.sin(ph + 2.4) * .9 * run);
  // head
  ctx.save(); ctx.translate(140, -175); ctx.rotate(-.08 * run);
  rrect(ctx, 20, -10, 95, 62, 28); fillStroke(ctx, col, 7);   // snout
  circle(ctx, 0, 0, 62); fillStroke(ctx, col, 8);
  ellipse(ctx, 110, 2, 16, 12); ctx.fillStyle = INK; ctx.fill();
  if (o.mouth) { ctx.beginPath(); ctx.moveTo(60, 38); ctx.lineTo(108, 30); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  circle(ctx, 22, -16, 13); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, 26, -16, 6); ctx.fillStyle = INK; ctx.fill();
  ctx.save(); ctx.translate(-26, -30); ctx.rotate(.5 + Math.sin(ph) * .2 * run); ellipse(ctx, 0, 34, 22, 44); fillStroke(ctx, dk, 7); ctx.restore();
  rrect(ctx, -58, 30, 70, 18, 8); fillStroke(ctx, '#e8352e', 5); circle(ctx, -18, 54, 9); fillStroke(ctx, '#ffd23a', 4);
  ctx.restore();
  if (o.lead) { ctx.beginPath(); ctx.moveTo(122, -118); ctx.quadraticCurveTo(-60, -40, -260, -bob + 2); ctx.lineWidth = 8; ctx.strokeStyle = '#e8352e'; ctx.stroke(); }
  ctx.restore();
}
// big forearm close-up (screen space): elbow at (x, y), pointing along rot, s = forearm length. o: { sleeve, marks 0..1, glow, swell, plaster 0..1, wet }
function bigArm(ctx, x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const w = s * .3, skin = '#ffe0b8';
  rrect(ctx, -s * .2, -w / 2, s * 1.12, w, w / 2); fillStroke(ctx, skin, s * .016);
  ctx.save(); ctx.translate(s * 1.05, 0); ellipse(ctx, s * .12, 0, s * .17, w * .62); fillStroke(ctx, skin, s * .016); ellipse(ctx, s * .06, -w * .58, s * .07, w * .2, -.5); fillStroke(ctx, skin, s * .014); ctx.restore();   // hand + thumb
  rrect(ctx, -s * .55, -w * .62, s * .5, w * 1.24, w * .3); fillStroke(ctx, o.sleeve || '#ff8a3d', s * .016); line(ctx, -s * .1, -w * .6, -s * .1, w * .6, s * .012, 'rgba(0,0,0,.25)');
  const mx = s * .55, my = -w * .05;
  if (o.glow > 0) { const g = ctx.createRadialGradient(mx, my, 0, mx, my, s * .3); g.addColorStop(0, `rgba(255,80,50,${.5 * o.glow})`); g.addColorStop(1, 'rgba(255,80,50,0)'); ctx.fillStyle = g; ctx.fillRect(mx - s * .3, my - s * .3, s * .6, s * .6); }
  if (o.swell > 0) { ellipse(ctx, mx, -w * .5, s * .2 * o.swell, w * .16 * o.swell); fillStroke(ctx, '#ffc9a8', s * .012); }
  if ((o.marks || 0) > 0) { ctx.save(); ctx.globalAlpha = o.marks; for (const [dx, dy] of [[-.07, -.24], [.07, -.26], [-.06, .2], [.08, .22]]) { circle(ctx, mx + dx * s, my + dy * w * 1.6, s * .028); ctx.fillStyle = '#ff9a9a'; ctx.fill(); circle(ctx, mx + dx * s, my + dy * w * 1.6, s * .016); ctx.fillStyle = '#d8323a'; ctx.fill(); } ctx.restore(); }
  if (o.wet > 0) { ctx.save(); ctx.globalAlpha = o.wet; for (let i = 0; i < 6; i++) { const R = rng(i + 40); ellipse(ctx, s * (.1 + R() * .8), (R() - .5) * w * .7, s * .02, s * .012); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); } ctx.restore(); }
  if ((o.plaster || 0) > 0) { ctx.save(); ctx.globalAlpha = clamp(o.plaster); ctx.translate(mx, my); ctx.rotate(-.12); ctx.scale(1 + (1 - o.plaster) * .4, 1 + (1 - o.plaster) * .4); plaster3(ctx, 0, 0, s * .42); ctx.restore(); }
  ctx.restore();
  return { mx: x + Math.cos(rot) * mx - Math.sin(rot) * my, my: y + Math.sin(rot) * mx + Math.cos(rot) * my };
}
function plaster3(ctx, x, y, s, rot = 0) {   // s = length
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -s / 2, -s * .17, s, s * .34, s * .15); fillStroke(ctx, '#f2c79a', s * .03);
  rrect(ctx, -s * .18, -s * .13, s * .36, s * .26, s * .04); fillStroke(ctx, '#fff1de', s * .02);
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { circle(ctx, sd * s * (.28 + i * .06), 0, s * .012); ctx.fillStyle = 'rgba(120,70,30,.4)'; ctx.fill(); }
  ctx.restore();
}
function gauzePad(ctx, x, y, s, rot = 0, spot = 0) {   // folded white pad
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -s / 2, -s * .36, s, s * .72, s * .08); fillStroke(ctx, '#ffffff', s * .03);
  for (let i = 1; i < 4; i++) { line(ctx, -s / 2 + i * s / 4, -s * .36, -s / 2 + i * s / 4, s * .36, s * .01, 'rgba(120,140,170,.35)'); line(ctx, -s / 2, -s * .36 + i * s * .18, s / 2, -s * .36 + i * s * .18, s * .01, 'rgba(120,140,170,.35)'); }
  if (spot > 0) { ellipse(ctx, 0, 0, s * .14 * spot, s * .1 * spot); ctx.fillStyle = 'rgba(216,50,58,.75)'; ctx.fill(); }
  ctx.restore();
}
function paperTowel(ctx, x, y, w, h, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -h / 2, w, h, w * .06); fillStroke(ctx, '#ffffff', w * .02);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { circle(ctx, -w * .36 + i * w * .18, -h * .32 + j * h * .21, w * .015); ctx.fillStyle = 'rgba(120,140,170,.35)'; ctx.fill(); } ctx.restore(); }
// café washroom sink close-up (screen space): tiles, basin, tap with warm water, soap pump. returns the stream point
function sinkCU(ctx, t, o = {}) {
  scr(ctx); ctx.fillStyle = '#cfeee9'; ctx.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 120) line(ctx, x, 0, x, H, 4, 'rgba(255,255,255,.8)'); for (let y = 0; y < H; y += 120) line(ctx, 0, y, W, y, 4, 'rgba(255,255,255,.8)');
  rrect(ctx, -60, 1180, 1200, 900, 40); fillStroke(ctx, '#ffffff', 9);
  ctx.beginPath(); ctx.ellipse(540, 1290, 470, 150, 0, 0, TAU); ctx.fillStyle = '#e3eef4'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, 520, 420, 80, 330, 30); fillStroke(ctx, '#c9d1dc', 8); rrect(ctx, 520, 420, 330, 80, 30); fillStroke(ctx, '#c9d1dc', 8); rrect(ctx, 760, 480, 80, 70, 16); fillStroke(ctx, '#c9d1dc', 7);
  rrect(ctx, 440, 380, 240, 46, 20); fillStroke(ctx, '#e8352e', 6);   // warm (red) handle
  const sx = 800, w = o.water == null ? 1 : o.water;
  if (w > 0) { ctx.save(); ctx.globalAlpha = .8 * w; ctx.fillStyle = '#8fd0ff'; ctx.beginPath(); ctx.moveTo(sx - 24, 550); ctx.lineTo(sx + 24, 550); ctx.lineTo(sx + 30 + Math.sin(t * 20) * 3, 1290); ctx.lineTo(sx - 30, 1290); ctx.fill();
    for (let i = 0; i < 5; i++) { const yy = 560 + ((t * 2.4 + i / 5) % 1) * 700; line(ctx, sx - 8, yy, sx - 8, yy + 50, 7, '#ffffff'); } ctx.restore();
    for (let i = 0; i < 3; i++) { const k = (t * .6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = .5 * (1 - k) * w; ctx.beginPath(); ctx.moveTo(sx - 120 + i * 60, 760 - k * 260); ctx.quadraticCurveTo(sx - 90 + i * 60, 700 - k * 260, sx - 120 + i * 60, 640 - k * 260); ctx.lineWidth = 12; ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); } }
  // soap pump (left)
  rrect(ctx, 40, 830, 360, 24, 8); fillStroke(ctx, '#ffffff', 6);   // little shelf
  rrect(ctx, 130, 560, 170, 270, 40); fillStroke(ctx, '#ff9fc4', 8); rrect(ctx, 190, 480, 50, 90, 10); fillStroke(ctx, '#ffffff', 6); rrect(ctx, 190, 460, 130, 34, 12); fillStroke(ctx, '#ffffff', 6); text(ctx, 'SOAP', 215, 705, 44, '#ffffff', INK, 6); text(ctx, 'SOAP', 215, 705, 44, '#ffffff');
  return { sx, sy: 1000 };
}
function bubbles3(ctx, x, y, r, t, n = 14, a = 1, seed = 3) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a);
  for (let i = 0; i < n; i++) { const R = rng(seed + i * 5), an = R() * TAU, d = r * Math.sqrt(R()), rr = 10 + R() * 26, wob = Math.sin(t * 3 + i) * 4;
    circle(ctx, x + Math.cos(an) * d + wob, y + Math.sin(an) * d * .6, rr); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,170,220,.9)'; ctx.stroke();
    circle(ctx, x + Math.cos(an) * d + wob - rr * .3, y + Math.sin(an) * d * .6 - rr * .3, rr * .25); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  ctx.restore();
}

// ===== E9: outdoor Christmas ice rink at dusk (town roofs, market huts, big tree, fairy lights, skaters, white boards) =====
function marketHut(ctx, x, gy, col) {   // x = centre, gy = ground
  const w = 420, h = 300;
  const gl = ctx.createRadialGradient(x, gy - h + 140, 0, x, gy - h + 140, 340); gl.addColorStop(0, 'rgba(255,210,120,.4)'); gl.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = gl; ctx.fillRect(x - 340, gy - h - 200, 680, 540);
  rrect(ctx, x - w / 2, gy - h, w, h, 6); fillStroke(ctx, '#8a5a3a', 6);
  for (let i = 1; i < 6; i++) line(ctx, x - w / 2, gy - h + i * 50, x + w / 2, gy - h + i * 50, 3, 'rgba(0,0,0,.15)');
  rrect(ctx, x - w / 2 + 40, gy - h + 70, w - 80, 140, 6); ctx.fillStyle = '#ffd98a'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();   // lit counter
  path(ctx, [[x - w / 2 - 50, gy - h + 14], [x, gy - h - 150], [x + w / 2 + 50, gy - h + 14]]); fillStroke(ctx, '#6b4430', 6);
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2 - 44, gy - h + 6); ctx.lineTo(x, gy - h - 142); ctx.lineTo(x + w / 2 + 44, gy - h + 6); ctx.lineWidth = 26; ctx.strokeStyle = '#f4f8ff'; ctx.stroke(); ctx.restore();   // snow on the roof
  for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : col; ctx.fillRect(x - w / 2 - 20 + i * (w + 40) / 7, gy - h + 14, (w + 40) / 7 + 1, 46); }   // striped awning
  rrect(ctx, x - w / 2 - 20, gy - h + 14, w + 40, 46, 4); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
}
function drawRink(ctx, cam, t, o = {}) {
  const fy = o.floor || 1000; applyCam(ctx, cam, .2);
  const g = ctx.createLinearGradient(0, -1400, 0, fy); g.addColorStop(0, '#0d1540'); g.addColorStop(.65, '#2a3c8c'); g.addColorStop(1, '#6f63b8'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  for (let i = 0; i < 46; i++) { const R = rng(i + 900); circle(ctx, -1400 + R() * 3900, -1300 + R() * 1500, 2 + R() * 3.5); ctx.fillStyle = `rgba(255,255,255,${.3 + .4 * R()})`; ctx.fill(); }   // still stars (no twinkle)
  applyCam(ctx, cam, .4);   // town roofs, warm windows
  for (let i = 0; i < 10; i++) { const R = rng(i + 950), x = -1500 + i * 420, h = 620 + R() * 420, w = 380;
    rrect(ctx, x, fy - h, w, h + 400, 4); ctx.fillStyle = ['#262c66', '#30377a', '#372f6c'][i % 3]; ctx.fill();
    path(ctx, [[x - 24, fy - h + 2], [x + w / 2, fy - h - 140], [x + w + 24, fy - h + 2]]); ctx.fillStyle = '#20245a'; ctx.fill();
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 20, fy - h); ctx.lineTo(x + w / 2, fy - h - 136); ctx.lineTo(x + w + 20, fy - h); ctx.lineWidth = 22; ctx.strokeStyle = '#e9efff'; ctx.stroke(); ctx.restore();
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rrect(ctx, x + 45 + c * 110, fy - h + 70 + r * 150, 70, 92, 8); ctx.fillStyle = R() > .35 ? '#ffd98a' : '#1c2150'; ctx.fill(); } }
  applyCam(ctx, cam, .6);   // Christmas market + the big tree
  xmasTree(ctx, o.treeX || 1300, fy - 40, 1050, t);
  marketHut(ctx, -350, fy - 40, '#e8352e'); marketHut(ctx, 300, fy - 40, '#2fb3a1'); marketHut(ctx, 2050, fy - 40, '#ffd23a');
  applyCam(ctx, cam, .75);
  for (let i = 0; i < 6; i++) fairyLights(ctx, -1100 + i * 650, fy - 980 + (i % 2) * 50, -450 + i * 650, fy - 960 - (i % 2) * 40, 70, 10, t, i);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-1600, fy - 170, 4300, 170);   // far boards
  for (let x = -1600; x < 2700; x += 320) line(ctx, x, fy - 165, x, fy, 4, 'rgba(40,60,110,.22)');
  for (let i = 0; i < 7; i++) text(ctx, '❄', -1040 + i * 640, fy - 80, 70, '#9fd3ff', null, 0, 'Poppins', 400);
  rrect(ctx, -1600, fy - 186, 4300, 30, 10); fillStroke(ctx, '#5fb6ff', 5);   // blue cap rail
  const ig = ctx.createLinearGradient(0, fy, 0, fy + 1400); ig.addColorStop(0, '#cfe4fa'); ig.addColorStop(1, '#f3f9ff'); ctx.fillStyle = ig; ctx.fillRect(-1600, fy, 4300, 2400);   // ice
  line(ctx, -1600, fy, 2700, fy, 5, 'rgba(40,60,110,.35)');
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; for (let i = 0; i < 9; i++) { const R = rng(i + 970), x = -700 + i * 360 + R() * 100, c = ['255,226,140', '255,170,210', '150,215,255', '255,190,140'][i % 4];
    const lg = ctx.createLinearGradient(0, fy, 0, fy + 650); lg.addColorStop(0, `rgba(${c},.8)`); lg.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = lg; ctx.fillRect(x - 28, fy, 56, 650); } ctx.restore();   // light reflections
  ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 16; i++) { const R = rng(i + 990), x = -900 + R() * 3000, y = fy + 120 + R() * 1000, w = 200 + R() * 500;
    ctx.beginPath(); ctx.ellipse(x, y, w, w * .12, 0, Math.PI * (1.1 + R() * .2), Math.PI * (1.6 + R() * .3)); ctx.lineWidth = 3 + R() * 3; ctx.strokeStyle = `rgba(255,255,255,${.5 + R() * .4})`; ctx.stroke(); } ctx.restore();   // skate marks
  if (o.skaters !== false) for (let i = 0; i < 7; i++) { const R = rng(i + 1010), sp = (R() > .5 ? 1 : -1) * (90 + R() * 80), x = ((R() * 3200 + t * sp) % 3200 + 3200) % 3200 - 1100, w = Math.sin(t * 2 + i) * .1;
    drawStick(ctx, { x, y: fy + 50 + R() * 70, s: 330 + R() * 60, t, sil: ['#5fb6ff', '#ff5fa8', '#ffd23a', '#7dd88a', '#ff8a3d', '#b48aff', '#5fd3ff'][i] + '77', shadow: false, flip: sp < 0 ? -1 : 1, lean: .12,
      legs: walkLegs(t * .55 + i, 5, .5), arms: { L: [1.1 + w, -.3], R: [1.1 - w, -.3] } }); }
}
// ice skates on a stick figure's feet (me = its drawStick options). rot tilts the boots (sitting: toes up)
function skates3(ctx, me, rot = 0, col = '#ffffff') {
  const s = me.s, f = me.flip || 1, a = me.lean || 0, legs = me.legs || { L: [.12, -.05], R: [.12, -.05] };
  for (const [k, side] of [['L', -1], ['R', 1]]) {
    const p = limbPts(side * .055, -.3, side, legs[k][0], legs[k][1], .155, .155)[2], px = p[0] + side * .022, py = p[1] + (me.bob || 0);
    ctx.save(); ctx.translate(me.x + s * f * (px * Math.cos(a) - py * Math.sin(a)), me.y + s * (px * Math.sin(a) + py * Math.cos(a))); ctx.scale(f * s / 600, s / 600); ctx.rotate(a + rot);
    rrect(ctx, -32, -40, 64, 46, 14); fillStroke(ctx, col, 5);
    line(ctx, -24, 6, -24, 17, 5); line(ctx, 26, 6, 26, 17, 5); line(ctx, -36, 18, 42, 18, 8, INK); line(ctx, -34, 18, 40, 18, 4, '#d8dee8');
    ctx.restore(); }
}
// movie clapperboard (screen space): l1 small chalk line, l2 big. The clapper snaps shut at lt = .25
function clapper3(ctx, x, y, w, lt, l1, l2, o = {}) {
  const p = popIn(lt, 0, .3); if (p <= 0) return; const ang = lerp(-.45, 0, easeIn(clamp((lt - .05) / .2))), h = w * .62, bh = w * .14;
  ctx.save(); scr(ctx); ctx.translate(x, y); ctx.rotate(o.rot != null ? o.rot : -.05); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  const bar = yy => { ctx.save(); rrect(ctx, -w / 2, yy, w, bh, 8); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(-w / 2, yy, w, bh); ctx.fillStyle = '#2b2730';
    for (let i = -1; i < 7; i++) { path(ctx, [[-w / 2 + i * w / 6, yy + bh], [-w / 2 + i * w / 6 + w / 12, yy + bh], [-w / 2 + (i + 1) * w / 6 + w / 12, yy], [-w / 2 + (i + 1) * w / 6, yy]]); ctx.fill(); }
    ctx.restore(); rrect(ctx, -w / 2, yy, w, bh, 8); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); };
  ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10; rrect(ctx, -w / 2, -h / 2, w, h, 18); ctx.fillStyle = '#2b2730'; ctx.fill(); ctx.shadowColor = 'transparent';
  rrect(ctx, -w / 2, -h / 2, w, h, 18); fillStroke(ctx, null, 8); bar(-h / 2 - bh);
  ctx.save(); ctx.translate(-w / 2, -h / 2 - bh); ctx.rotate(ang); ctx.translate(w / 2, h / 2 + bh); bar(-h / 2 - bh * 2 - 4); ctx.restore();
  line(ctx, -w / 2 + 30, -h * .06, w / 2 - 30, -h * .06, 4, 'rgba(255,255,255,.45)');
  text(ctx, l1, 0, -h * .27, fitSize(ctx, l1, w * .075, w * .8), '#d8d8e6');
  text(ctx, l2, 0, h * .2, fitSize(ctx, l2, w * .15, w * .86), '#ffffff');
  ctx.restore();
}
// X-ray lightbox (screen space) with a cartoon shoulder: ball on the upper arm + cup. k: 0 out of place .. 1 back in
function xray3(ctx, x, y, w, k) {
  const h = w * 1.05, bone = 'rgba(235,248,255,.92)';
  ctx.save(); scr(ctx); ctx.translate(x, y);
  ctx.shadowColor = 'rgba(80,170,255,.7)'; ctx.shadowBlur = 70; rrect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fillStyle = '#0e2a4f'; ctx.fill(); ctx.shadowColor = 'transparent';
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w * .7); g.addColorStop(0, 'rgba(120,200,255,.45)'); g.addColorStop(1, 'rgba(120,200,255,.05)'); ctx.fillStyle = g; rrect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fill();
  rrect(ctx, -w / 2, -h / 2, w, h, 26); fillStroke(ctx, null, 10); rrect(ctx, -w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 14); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(200,235,255,.5)'; ctx.stroke();
  ctx.lineCap = 'round'; line(ctx, -w * .4, -h * .32, w * .14, -h * .24, w * .07, bone);
  ctx.beginPath(); ctx.arc(w * .14, -h * .06, w * .14, -Math.PI * .42, Math.PI * .5); ctx.lineWidth = w * .055; ctx.strokeStyle = bone; ctx.stroke();
  const bx = lerp(-w * .06, w * .11, k), by = lerp(h * .14, -h * .06, k);
  line(ctx, bx - w * .01, by + w * .05, bx - w * .08, h * .46, w * .13, bone); circle(ctx, bx, by, w * .1); ctx.fillStyle = bone; ctx.fill();
  ctx.restore();
}

// ===== E10: Grandma's bedroom at night (lit en-suite door on the left, bedside lamp, bed on the right) =====
function bucket3(ctx, x, gy, s, col = '#2f7fe0') {   // empty plastic bucket, gy = floor
  ctx.save(); ctx.translate(x, gy); ctx.scale(s / 200, s / 200);
  ellipse(ctx, 0, 2, 95, 14); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -150, 92, 118, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();   // handle
  path(ctx, [[-85, -150], [85, -150], [66, 0], [-66, 0]]); fillStroke(ctx, col, 6);
  ellipse(ctx, 0, -150, 85, 18); fillStroke(ctx, '#1f4f9a', 6); line(ctx, -52, -112, -42, -28, 9, 'rgba(255,255,255,.3)');
  ctx.restore();
}
function drawBedroom(ctx, cam, t, o = {}) {
  const fy = o.floor || 1300, lamp = o.lamp == null ? 1 : o.lamp; applyCam(ctx, cam, 1);
  ctx.fillStyle = '#3b3a70'; ctx.fillRect(-1600, fy - 2600, 4300, 2600);
  for (let x = -1600; x < 2700; x += 110) line(ctx, x, fy - 2600, x, fy, 4, 'rgba(255,255,255,.04)');
  const lx = o.lampX || 560, gl = ctx.createRadialGradient(lx, fy - 500, 0, lx, fy - 500, 760); gl.addColorStop(0, `rgba(255,196,120,${.42 * lamp})`); gl.addColorStop(1, 'rgba(255,196,120,0)'); ctx.fillStyle = gl; ctx.fillRect(lx - 760, fy - 1300, 1520, 1300);
  const wx = o.winX || 1050;   // window, moon, curtains
  rrect(ctx, wx - 220, fy - 1380, 440, 420, 10); fillStroke(ctx, '#151d4d', 8);
  circle(ctx, wx + 95, fy - 1260, 46); ctx.fillStyle = '#fff3cf'; ctx.fill();
  for (let i = 0; i < 9; i++) { const R = rng(i + 1200); circle(ctx, wx - 195 + R() * 390, fy - 1360 + R() * 380, 2.5 + R() * 3); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
  line(ctx, wx, fy - 1380, wx, fy - 960, 8); line(ctx, wx - 220, fy - 1170, wx + 220, fy - 1170, 8);
  rrect(ctx, wx - 300, fy - 1450, 600, 26, 12); fillStroke(ctx, '#c98a52', 6);
  for (const sd of [-1, 1]) { path(ctx, [[wx + sd * 285, fy - 1430], [wx + sd * 160, fy - 1430], [wx + sd * 200, fy - 1150], [wx + sd * 175, fy - 900], [wx + sd * 290, fy - 900]]); fillStroke(ctx, '#8a4f9a', 7); }
  photoFrame(ctx, o.lampX || 560, fy - 760, 170, 210, '#c98a52');   // photo over the bedside table
  const dx = o.doorX || 160, dw = 340, dh = 820;   // en-suite door, light on
  rrect(ctx, dx - dw / 2 - 26, fy - dh - 26, dw + 52, dh + 26, 6); fillStroke(ctx, '#f2ece2', 7);
  ctx.fillStyle = '#fff1c8'; ctx.fillRect(dx - dw / 2, fy - dh, dw, dh);
  for (let yy = fy - dh + 60; yy < fy; yy += 70) line(ctx, dx - dw / 2, yy, dx + dw / 2, yy, 3, 'rgba(120,160,190,.3)');
  for (let xx = dx - dw / 2 + 70; xx < dx + dw / 2; xx += 70) line(ctx, xx, fy - dh, xx, fy, 3, 'rgba(120,160,190,.3)');
  rrect(ctx, dx + 10, fy - 470, 160, 42, 14); fillStroke(ctx, '#ffffff', 6); line(ctx, dx + 90, fy - 428, dx + 90, fy - 300, 12, '#d8dee8');   // sink
  path(ctx, [[dx - dw / 2, fy - dh], [dx - dw / 2 + 110, fy - dh + 44], [dx - dw / 2 + 110, fy - 34], [dx - dw / 2, fy]]); fillStroke(ctx, '#e6ddcd', 6); circle(ctx, dx - dw / 2 + 88, fy - dh / 2, 11); fillStroke(ctx, '#c9a24a', 4);
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.strokeRect(dx - dw / 2, fy - dh, dw, dh);
  ctx.fillStyle = '#4a3a66'; ctx.fillRect(-1600, fy - 36, 4300, 36); line(ctx, -1600, fy - 36, 2700, fy - 36, 4, 'rgba(0,0,0,.3)');   // skirting
  ctx.fillStyle = '#5b4472'; ctx.fillRect(-1600, fy, 4300, 1600); line(ctx, -1600, fy, 2700, fy, 6);
  const sp = ctx.createLinearGradient(0, fy, 0, fy + 650); sp.addColorStop(0, 'rgba(255,236,180,.45)'); sp.addColorStop(1, 'rgba(255,236,180,0)'); ctx.fillStyle = sp;
  path(ctx, [[dx - dw / 2, fy], [dx + dw / 2, fy], [dx + dw / 2 + 300, fy + 650], [dx - dw / 2 - 140, fy + 650]]); ctx.fill();   // light spill
  ellipse(ctx, 980, fy + 250, 540, 92); fillStroke(ctx, '#7a5c96', 6); ellipse(ctx, 980, fy + 250, 440, 64); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.stroke();   // rug
  // bedside table: lamp + clock
  rrect(ctx, lx - 110, fy - 300, 220, 300, 10); fillStroke(ctx, '#a8714a', 6); line(ctx, lx - 110, fy - 170, lx + 110, fy - 170, 5); circle(ctx, lx, fy - 235, 9); fillStroke(ctx, '#e8c04a', 4); circle(ctx, lx, fy - 105, 9); fillStroke(ctx, '#e8c04a', 4);
  rrect(ctx, lx - 50, fy - 330, 100, 30, 8); fillStroke(ctx, '#8a5a3a', 5); line(ctx, lx - 20, fy - 330, lx - 20, fy - 440, 8);
  path(ctx, [[lx - 95, fy - 440], [lx + 55, fy - 440], [lx + 25, fy - 540], [lx - 65, fy - 540]]); fillStroke(ctx, lamp > .5 ? '#ffe2a6' : '#d8c8a8', 6);
  rrect(ctx, lx + 30, fy - 380, 74, 50, 10); fillStroke(ctx, '#2b2730', 5); text(ctx, o.time || '3:12', lx + 67, fy - 354, 26, '#ff6b4a');
  // bed: side view, headboard on the right
  const bx = o.bedX || 1060;
  rrect(ctx, bx + 330, fy - 560, 70, 560, 14); fillStroke(ctx, '#8a5a3a', 7);   // headboard
  rrect(ctx, bx - 400, fy - 120, 50, 120, 8); fillStroke(ctx, '#8a5a3a', 6); rrect(ctx, bx + 290, fy - 120, 50, 120, 8); fillStroke(ctx, '#8a5a3a', 6);
  rrect(ctx, bx - 420, fy - 300, 760, 190, 30); fillStroke(ctx, '#f4f0ff', 7);   // mattress
  rrect(ctx, bx + 120, fy - 380, 200, 110, 46); fillStroke(ctx, '#ffffff', 6);   // pillow
  ctx.beginPath(); ctx.moveTo(bx - 430, fy - 290); ctx.quadraticCurveTo(bx - 120, fy - 340, bx + 140, fy - 300); ctx.lineTo(bx + 140, fy - 70); ctx.quadraticCurveTo(bx - 140, fy - 50, bx - 440, fy - 90); ctx.closePath(); fillStroke(ctx, '#b48ad8', 7);   // duvet
  for (let i = 0; i < 5; i++) { circle(ctx, bx - 360 + i * 110, fy - 190 + (i % 2) * 40, 14); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); }
}
// water-drop gauge: level 1 full .. 0 empty (blue -> red when low)
function dropMeter(ctx, x, y, s, level, lt = 1) {
  const p = popIn(lt, 0, .3); if (p <= 0) return; const lv = clamp(level);
  ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
  const drop = () => { ctx.beginPath(); ctx.moveTo(0, -s * .62); ctx.bezierCurveTo(s * .14, -s * .38, s * .42, -s * .1, s * .42, s * .14); ctx.arc(0, s * .14, s * .42, 0, Math.PI); ctx.bezierCurveTo(-s * .42, -s * .1, -s * .14, -s * .38, 0, -s * .62); ctx.closePath(); };
  ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; drop(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); drop(); ctx.clip(); const top = s * .56 - lv * s * 1.18; ctx.fillStyle = lv > .35 ? '#5fb6ff' : '#ff6b4a'; ctx.fillRect(-s, top, s * 2, s * 2);
  ctx.beginPath(); ctx.moveTo(-s, top); for (let i = 0; i <= 20; i++) ctx.lineTo(-s + i * s / 10, top + Math.sin(i * 1.3 + lt * 5) * s * .015); ctx.lineWidth = s * .02; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke(); ctx.restore();
  drop(); ctx.lineWidth = s * .05; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
// oral rehydration sachet (no brand): s = width
function sachet3(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s / 2, -s * .7, s, s * 1.4, s * .06); fillStroke(ctx, '#ffffff', s * .03);
  for (let i = 0; i < 9; i++) line(ctx, -s / 2 + 8 + i * (s - 16) / 8, -s * .7 + 4, -s / 2 + 8 + i * (s - 16) / 8, -s * .62, s * .012, 'rgba(0,0,0,.25)');   // crimp
  rrect(ctx, -s / 2, -s * .3, s, s * .42, 0); ctx.fillStyle = '#2f7fe0'; ctx.fill();
  text(ctx, 'REHYDRATION', 0, -s * .09, fitSize(ctx, 'REHYDRATION', s * .14, s * .86), '#ffffff');
  ctx.beginPath(); ctx.moveTo(0, s * .22); ctx.bezierCurveTo(s * .06, s * .3, s * .14, s * .38, s * .14, s * .46); ctx.arc(0, s * .46, s * .14, 0, Math.PI); ctx.bezierCurveTo(-s * .14, s * .38, -s * .06, s * .3, 0, s * .22); ctx.fillStyle = '#5fb6ff'; ctx.fill(); ctx.lineWidth = s * .02; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, -s / 2, -s * .7, s, s * 1.4, s * .06); ctx.lineWidth = s * .03; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// ---- S3E11 tick bite ----
const SKIN = '#ffe0b8';
// cartoon tick, top view, head toward +x (rotate with rot); s = body length; t wiggles the legs
function tick3(ctx, x, y, s, rot = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) {
    const w = Math.sin(t * 8 + i * 1.7 + sd) * s * .02, bx = s * (.22 - i * .1), by = sd * s * .16, kx = bx + s * (.16 - i * .1), ky = by + sd * s * .2, fx = kx + s * (.14 - i * .09) + w, fy = ky + sd * s * .14;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.lineWidth = s * .055; ctx.strokeStyle = INK; ctx.stroke();
  }
  ellipse(ctx, -s * .08, 0, s * .4, s * .29); fillStroke(ctx, '#7a4430', s * .04);
  ellipse(ctx, s * .14, 0, s * .17, s * .17); ctx.fillStyle = '#2e1d17'; ctx.fill();
  rrect(ctx, s * .28, -s * .055, s * .14, s * .11, s * .04); ctx.fillStyle = '#2e1d17'; ctx.fill();
  ellipse(ctx, -s * .18, -s * .1, s * .12, s * .05, -.3); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  ctx.restore();
}
// zoomed skin (lens / tile background)
function skinPatch(ctx, x, y, w, h, seed = 7) {
  ctx.fillStyle = SKIN; ctx.fillRect(x - w / 2, y - h / 2, w, h); const R = rng(seed);
  for (let i = 0; i < 9; i++) { const px = x - w / 2 + R() * w, py = y - h / 2 + R() * h, a = -.9 + R() * .4; line(ctx, px, py, px + Math.cos(a) * w * .07, py + Math.sin(a) * w * .07, Math.max(2, w * .008), 'rgba(120,80,50,.45)'); }
}
// magnifying glass: inner(ctx) is drawn clipped inside the lens; ha = handle angle
function lens3(ctx, x, y, r, inner, ha = .8) {
  ctx.save(); const c = Math.cos(ha), s = Math.sin(ha);
  line(ctx, x + c * r * 1.02, y + s * r * 1.02, x + c * r * 1.75, y + s * r * 1.75, r * .24, INK); line(ctx, x + c * r * 1.08, y + s * r * 1.08, x + c * r * 1.7, y + s * r * 1.7, r * .14, '#8a5a3a');
  ctx.save(); circle(ctx, x, y, r); ctx.clip(); inner(ctx); ctx.restore();
  circle(ctx, x, y, r); ctx.lineWidth = r * .12; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, x, y, r * .985); ctx.lineWidth = r * .05; ctx.strokeStyle = '#d9dde3'; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r * .78, -2.5, -1.7); ctx.lineWidth = r * .06; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
// close-up calf, horizontal: rolled trouser on the left, sock on the right. Returns the tick spot in screen space.
function bigLeg(ctx, x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const w = s * .36;
  rrect(ctx, s * .95, -w * .42, s * .7, w * .84, w * .2); fillStroke(ctx, '#e9e6ef', s * .014);   // sock
  for (let i = 0; i < 2; i++) { ctx.fillStyle = '#e8352e'; ctx.fillRect(s * (1.02 + i * .1), -w * .41, s * .045, w * .82); }
  ctx.beginPath(); ctx.moveTo(-s * .5, -w * .52); ctx.bezierCurveTo(s * .2, -w * .56, s * .7, -w * .44, s * 1.0, -w * .4); ctx.lineTo(s * 1.0, w * .4); ctx.bezierCurveTo(s * .6, w * .46, s * .2, w * .7, -s * .5, w * .55); ctx.closePath(); fillStroke(ctx, SKIN, s * .016);
  const R = rng(5); for (let i = 0; i < 12; i++) { const px = -s * .4 + R() * s * 1.3, py = (R() - .5) * w * .8; line(ctx, px, py, px + s * .03, py - s * .012, s * .005, 'rgba(120,80,50,.35)'); }
  rrect(ctx, -s * .75, -w * .66, s * .42, w * 1.32, w * .22); fillStroke(ctx, o.trouser || '#6d7486', s * .016);   // rolled trouser
  line(ctx, -s * .44, -w * .6, -s * .44, w * .6, s * .01, 'rgba(0,0,0,.25)');
  const tx = s * .42, ty = -w * .08;
  if (o.wet > 0) { ctx.save(); ctx.globalAlpha = clamp(o.wet); for (let i = 0; i < 8; i++) { const R2 = rng(i + 60); ellipse(ctx, s * (.05 + R2() * .8), (R2() - .5) * w * .7, s * .022, s * .013); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); } ctx.restore(); }
  if (o.bite > 0) { circle(ctx, tx, ty, s * .012); ctx.fillStyle = `rgba(230,110,110,${o.bite})`; ctx.fill(); }
  if ((o.tick == null ? 1 : o.tick) > 0) tick3(ctx, tx, ty, s * .09, -.3, o.t || 0);
  ctx.restore();
  return [x + Math.cos(rot) * tx - Math.sin(rot) * ty, y + Math.sin(rot) * tx + Math.cos(rot) * ty];
}
// fine-tipped tweezers, tips at (x, y), pointing along rot; open 0..1
function tweezers3(ctx, x, y, s, rot = 0, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const o = open * s * .05;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-s, sd * s * .025); ctx.lineTo(-s * .4, sd * (s * .06 + o)); ctx.lineTo(0, sd * (o * .5 + s * .004));
    ctx.lineWidth = s * .05; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = s * .03; ctx.strokeStyle = '#cfd8e3'; ctx.stroke(); }
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) line(ctx, -s * (.62 - i * .05), sd * s * .055, -s * (.62 - i * .05), sd * s * .07, s * .008, 'rgba(0,0,0,.35)');
  circle(ctx, -s, 0, s * .04); fillStroke(ctx, '#cfd8e3', s * .014);
  ctx.restore();
}
// tick removal tool: plastic hook with a V-notch at the tip (toward +x)
function tickTool3(ctx, x, y, s, rot = 0, col = '#3fae4f') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-s, -s * .09); ctx.lineTo(-s * .25, -s * .08); ctx.quadraticCurveTo(-s * .02, -s * .08, s * .02, -s * .16); ctx.lineTo(s * .1, -s * .12); ctx.lineTo(-s * .02, s * .0); ctx.lineTo(s * .1, s * .12); ctx.lineTo(s * .02, s * .16); ctx.quadraticCurveTo(-s * .02, s * .08, -s * .25, s * .08); ctx.lineTo(-s, s * .09); ctx.quadraticCurveTo(-s * 1.08, 0, -s, -s * .09); ctx.closePath();
  fillStroke(ctx, col, s * .03); circle(ctx, -s * .82, 0, s * .035); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
// kitchen chair, side view, facing +x (back post on the left); seat top at gy - h
function chair3(ctx, x, gy, h, col = '#b07a4a') {
  const w = h * .9; line(ctx, x - w * .42, gy - h, x - w * .46, gy, h * .1); line(ctx, x + w * .42, gy - h, x + w * .46, gy, h * .1);
  line(ctx, x - w * .42, gy - h, x - w * .46, gy, h * .06, col); line(ctx, x + w * .42, gy - h, x + w * .46, gy, h * .06, col);
  rrect(ctx, x - w * .55, gy - h * 2.3, h * .16, h * 1.38, h * .06); fillStroke(ctx, col, h * .04);
  for (let i = 0; i < 2; i++) { rrect(ctx, x - w * .55, gy - h * (2.1 - i * .4), h * .16, h * .12, 4); fillStroke(ctx, '#8a5a3a', h * .03); }
  rrect(ctx, x - w * .55, gy - h - h * .12, w * 1.1, h * .14, h * .05); fillStroke(ctx, col, h * .04);
}
// pair of muddy wellies, side view, gy = floor
function boots3(ctx, x, gy, s, col = '#3f6b3a') {
  for (let i = 0; i < 2; i++) { const bx = x + i * s * .55;
    ctx.beginPath(); ctx.moveTo(bx - s * .18, gy - s); ctx.lineTo(bx + s * .14, gy - s); ctx.lineTo(bx + s * .14, gy - s * .3); ctx.quadraticCurveTo(bx + s * .5, gy - s * .28, bx + s * .5, gy - s * .05); ctx.lineTo(bx + s * .5, gy); ctx.lineTo(bx - s * .2, gy); ctx.closePath(); fillStroke(ctx, col, s * .05);
    ctx.save(); ctx.clip(); ctx.fillStyle = '#7a5434'; ctx.fillRect(bx - s * .3, gy - s * .16, s, s * .2); for (let j = 0; j < 4; j++) { circle(ctx, bx - s * .12 + j * s * .17, gy - s * (.2 + (j % 2) * .08), s * .045); ctx.fill(); } ctx.restore();
    rrect(ctx, bx - s * .2, gy - s * 1.02, s * .36, s * .08, s * .03); fillStroke(ctx, '#2e4f2a', s * .03); }
}
// round rash on a skin tile (no blood, just a pink ring)
function rashIcon(ctx, s) { ctx.save(); rrect(ctx, -s * .38, -s * .38, s * .76, s * .76, s * .18); ctx.clip(); skinPatch(ctx, 0, 0, s * .76, s * .76, 3); circle(ctx, 0, 0, s * .22); ctx.lineWidth = s * .07; ctx.strokeStyle = 'rgba(235,90,90,.75)'; ctx.stroke(); circle(ctx, 0, 0, s * .05); ctx.fillStyle = 'rgba(235,90,90,.6)'; ctx.fill(); ctx.restore(); }
// three calendar pages fanned out, numbered 1-3
function months3(ctx, x, y, s, lt) {
  for (let i = 0; i < 3; i++) { const p = popIn(lt, i * .18, .25); if (p <= 0) continue; ctx.save(); ctx.translate(x + (i - 1) * s * .62, y + Math.abs(i - 1) * s * .06); ctx.rotate((i - 1) * .12); ctx.scale(p, p); ctx.globalAlpha = clamp(p);
    rrect(ctx, -s * .3, -s * .36, s * .6, s * .72, s * .06); fillStroke(ctx, '#ffffff', s * .025); rrect(ctx, -s * .3, -s * .36, s * .6, s * .18, s * .06); fillStroke(ctx, '#e8352e', s * .025);
    text(ctx, 'MONTH', 0, -s * .27, s * .085, '#ffffff'); text(ctx, String(i + 1), 0, s * .1, s * .3, INK); ctx.restore(); }
}
// ---- S3E12 frozen pond ----
// snowy park with a frozen pond. o: hx, hy (hole), hole (false = no hole), crack 0..1, snow
function drawPond(ctx, cam, t, o = {}) {
  const py = o.pondY || 1150, hx = o.hx == null ? 560 : o.hx, hy = o.hy == null ? py - 30 : o.hy;
  applyCam(ctx, cam, .3);
  const g = ctx.createLinearGradient(0, -600, 0, 640); g.addColorStop(0, '#8fb2da'); g.addColorStop(1, '#e8eff7'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, 3400);
  applyCam(ctx, cam, .55);
  ellipse(ctx, 200, 700, 1500, 170); ctx.fillStyle = '#e4ecf5'; ctx.fill();
  for (let i = 0; i < 12; i++) bareTree(ctx, -1200 + i * 300 + (i % 2) * 70, 660, 260 + (i % 3) * 60, i + 21, '#8a8199');
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#f5f8fc'; ctx.fillRect(-2000, 640, 5000, 3000);
  for (let i = 0; i < 6; i++) { const R = rng(i + 90); ellipse(ctx, -600 + i * 420 + R() * 100, 700 + R() * 60, 260, 40); ctx.fillStyle = 'rgba(160,190,220,.18)'; ctx.fill(); }
  line(ctx, 90, 760, 90, 420, 14); line(ctx, 90, 760, 90, 420, 7, '#3f4a5e'); rrect(ctx, 60, 380, 60, 60, 12); fillStroke(ctx, '#fff3c9', 6);   // park lamp
  rrect(ctx, 880, 690, 260, 26, 8); fillStroke(ctx, '#a0663c', 6); rrect(ctx, 880, 640, 260, 22, 8); fillStroke(ctx, '#a0663c', 6); line(ctx, 900, 716, 900, 760, 10); line(ctx, 1120, 716, 1120, 760, 10);   // bench
  ellipse(ctx, 560, py, 1250, 330); const ig = ctx.createLinearGradient(0, py - 330, 0, py + 330); ig.addColorStop(0, '#c6e2f3'); ig.addColorStop(1, '#e6f4fb'); ctx.fillStyle = ig; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = '#9cc3dd'; ctx.stroke();
  ctx.save(); ellipse(ctx, 560, py, 1250, 330); ctx.clip(); for (let i = 0; i < 9; i++) { const R = rng(i + 30), x0 = -500 + R() * 2000, y0 = py - 250 + R() * 500; line(ctx, x0, y0, x0 + 160 + R() * 160, y0 - 18, 5, 'rgba(255,255,255,.7)'); } ctx.restore();
  for (let i = 0; i < 7; i++) { const x = 1500 + i * 26, h = 120 + (i % 3) * 40, sw = Math.sin(t + i) * 6; line(ctx, x, py - 120, x + sw, py - 120 - h, 6, '#8a7a4a'); ellipse(ctx, x + sw, py - 120 - h, 9, 22); ctx.fillStyle = '#7a4f2a'; ctx.fill(); }
  const ck = o.crack == null ? 1 : o.crack;
  if (ck > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (let i = 0; i < 9; i++) { const R = rng(i + 7), a0 = i / 9 * TAU + R() * .4; let x = hx + Math.cos(a0) * 150, y = hy + Math.sin(a0) * 45; ctx.beginPath(); ctx.moveTo(x, y); const len = (160 + R() * 260) * ck; for (let j = 0; j < 5; j++) { const a = a0 + (R() - .5) * .9; x += Math.cos(a) * len / 5; y += Math.sin(a) * len / 5 * .32; ctx.lineTo(x, y); } ctx.lineWidth = 5; ctx.strokeStyle = '#6f9cc0'; ctx.stroke(); } ctx.restore(); }
  if (o.hole !== false) { ellipse(ctx, hx, hy, 190, 56); ctx.fillStyle = '#1f4a74'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#5f8fb8'; ctx.stroke(); }
}
// front lip of the ice hole, drawn over whoever is in it; wy = water line
function holeFront(ctx, hx, hy, wy, t) {
  for (let i = 0; i < 3; i++) { const k = ((t * .5 + i / 3) % 1 + 1) % 1; ctx.beginPath(); ctx.ellipse(hx, wy, 70 + k * 100, 10 + k * 14, 0, .15, Math.PI - .15); ctx.lineWidth = 4; ctx.strokeStyle = `rgba(190,225,255,${.7 * (1 - k)})`; ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(hx, hy, 190, 56, 0, .5, Math.PI - .5); ctx.lineWidth = 26; ctx.strokeStyle = '#e6f4fb'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(hx, hy + 13, 203, 63, 0, .5, Math.PI - .5); ctx.lineWidth = 5; ctx.strokeStyle = '#8fb9d8'; ctx.stroke();
  for (const [dx, dy, r] of [[-120, 74, 24], [110, 78, 20], [10, 92, 16]]) { path(ctx, [[hx + dx - r, hy + dy], [hx + dx - r * .3, hy + dy - r * .7], [hx + dx + r, hy + dy - r * .2], [hx + dx + r * .6, hy + dy + r * .5]]); fillStroke(ctx, '#eef8fd', 4, '#8fb9d8'); }
}
// snowy near shore (side view) covering everything right of x0; gy = its top
function shore3(ctx, x0, gy) { ctx.beginPath(); ctx.moveTo(x0 - 420, gy + 900); ctx.bezierCurveTo(x0 - 260, gy + 300, x0 - 120, gy + 10, x0 + 120, gy - 8); ctx.lineTo(x0 + 4000, gy - 10); ctx.lineTo(x0 + 4000, gy + 900); ctx.closePath(); ctx.fillStyle = '#f5f8fc'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x0 - 250, gy + 260); ctx.quadraticCurveTo(x0 - 110, gy + 5, x0 + 120, gy - 8); ctx.lineTo(x0 + 4000, gy - 10); ctx.lineWidth = 7; ctx.strokeStyle = '#b9cde0'; ctx.stroke(); for (let i = 0; i < 5; i++) { ellipse(ctx, x0 + 200 + i * 300, gy + 80 + (i % 2) * 50, 120, 18); ctx.fillStyle = 'rgba(160,190,220,.2)'; ctx.fill(); } }
function ball3(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); circle(ctx, 0, 0, r); fillStroke(ctx, '#ffffff', r * .1);
  const pent = (cx, cy, rr) => { ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); ctx.fillStyle = INK; ctx.fill(); };
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip(); pent(0, 0, r * .3); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5 + TAU / 10; pent(Math.cos(a) * r * .95, Math.sin(a) * r * .95, r * .3); } ctx.restore();
  circle(ctx, 0, 0, r); ctx.lineWidth = r * .1; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
// empty plastic water jug (s = height, centred)
function jug3(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(s * .08, -s * .36); ctx.quadraticCurveTo(s * .46, -s * .42, s * .34, -s * .02); ctx.lineWidth = s * .08; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = s * .045; ctx.strokeStyle = '#d6ecff'; ctx.stroke();
  rrect(ctx, -s * .3, -s * .38, s * .6, s * .84, s * .14); fillStroke(ctx, '#d6ecff', s * .04);
  rrect(ctx, -s * .12, -s * .56, s * .24, s * .2, s * .05); fillStroke(ctx, '#2f7fe0', s * .04);
  rrect(ctx, -s * .2, -s * .26, s * .08, s * .56, s * .04); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  ctx.restore();
}
function rope3(ctx, x0, y0, x1, y1, sag = 80) { const mx = (x0 + x1) / 2, my = Math.max(y0, y1) + sag; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#e0b25a'; ctx.stroke(); }
function branch3(ctx, x0, y0, x1, y1) {
  line(ctx, x0, y0, x1, y1, 28); line(ctx, x0, y0, x1, y1, 17, '#8a5a3a');
  for (const k of [.35, .62]) { const x = lerp(x0, x1, k), y = lerp(y0, y1, k); line(ctx, x, y, x + 40, y - 60, 14); line(ctx, x, y, x + 40, y - 60, 7, '#8a5a3a'); }
}
// tartan blanket wrapped round someone sitting: x = centre, top = shoulder line, w, h
function blanket3(ctx, x, top, w, h, col = '#c8443c') {
  ctx.save(); rrect(ctx, x - w / 2, top, w, h, w * .28); ctx.fillStyle = col; ctx.fill(); ctx.clip();
  for (let i = -3; i < 6; i++) { ctx.fillStyle = 'rgba(255,230,160,.35)'; ctx.fillRect(x - w / 2 + i * w * .22, top, w * .06, h); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fillRect(x - w / 2, top + i * h * .18, w, h * .05); }
  ctx.restore(); rrect(ctx, x - w / 2, top, w, h, w * .28); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); line(ctx, x + w * .12, top + h * .1, x + w * .02, top + h * .9, 5, 'rgba(0,0,0,.3)');
}
// arm being rubbed (tile icon)
function rubIcon(ctx, s, t) {
  rrect(ctx, -s * .38, -s * .08, s * .76, s * .2, s * .1); fillStroke(ctx, '#ffe0b8', 6);
  const hx = Math.sin(t * 9) * s * .12; ellipse(ctx, hx, -s * .1, s * .14, s * .11); fillStroke(ctx, '#ffe0b8', 6);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(hx, -s * .1, s * .22, sd < 0 ? Math.PI * .8 : -.25, sd < 0 ? Math.PI * 1.15 : .15); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); }
}

// ===== E13: kitchen table, pills and button batteries =====
// kitchen table, side view: top from x0 to x1 at y = top, legs down to the floor gy
function table3(ctx, x0, x1, top, gy, col = '#d99a5e') {
  for (const lx of [x0 + 60, x1 - 60]) { rrect(ctx, lx - 17, top + 20, 34, gy - top - 20, 8); fillStroke(ctx, '#a86c3c', 6); }
  rrect(ctx, x0, top, x1 - x0, 40, 12); fillStroke(ctx, col, 7); line(ctx, x0 + 20, top + 12, x1 - 20, top + 12, 5, 'rgba(255,255,255,.35)');
}
// button battery face-on: silver disc with a + (o.tab = coloured sticker, as on hearing-aid cells; o.glow 0..1 = orange warning glow)
function coinCell(ctx, x, y, r, o = {}) {
  ctx.save();
  if (o.glow > 0) { const g = ctx.createRadialGradient(x, y, r * .8, x, y, r * 2.2); g.addColorStop(0, `rgba(255,140,40,${.55 * o.glow})`); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 2.3, y - r * 2.3, r * 4.6, r * 4.6); }
  const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#f6f8fb'); g.addColorStop(.5, '#b4bbc8'); g.addColorStop(1, '#e6e9ef');
  circle(ctx, x, y, r); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = Math.max(3, r * .09); ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, x, y, r * .78); ctx.lineWidth = Math.max(2, r * .04); ctx.strokeStyle = 'rgba(60,70,90,.4)'; ctx.stroke();
  if (o.tab) { circle(ctx, x, y, r * .55); fillStroke(ctx, o.tab, Math.max(2, r * .06)); rrect(ctx, x + r * .3, y - r * .2, r * .62, r * .4, r * .15); fillStroke(ctx, o.tab, Math.max(2, r * .06)); }
  else text(ctx, '+', x, y + r * .05, r * .95, 'rgba(40,50,70,.8)');
  ctx.beginPath(); ctx.arc(x, y, r * .86, -2.6, -1.9); ctx.lineWidth = Math.max(2, r * .07); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
// hearing-aid battery card, front view: coloured band with the size, 2 x 3 cells. y = bottom, s = width, gone = index of the missing cell (-1 none)
function cellCard(ctx, x, y, s, gone = -1, o = {}) {
  const h = s * 1.25, L = x - s / 2, T = y - h, col = o.col || '#ff8a1f', lab = o.lab || '13';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.translate(-x, -y);
  ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = s * .08; ctx.shadowOffsetY = s * .03; rrect(ctx, L, T, s, h, s * .08); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); rrect(ctx, L, T, s, h, s * .08); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(L, T, s, h * .3); ctx.restore();
  rrect(ctx, L, T, s, h, s * .08); fillStroke(ctx, null, Math.max(3, s * .03));
  text(ctx, lab, x, T + h * .155, s * .27, '#ffffff', INK, s * .06); text(ctx, lab, x, T + h * .155, s * .27, '#ffffff');
  for (let i = 0; i < 6; i++) {
    const cx = L + s * (.22 + (i % 3) * .28), cy = T + h * (.5 + Math.floor(i / 3) * .3), r = s * .115;
    if (i === gone) { ctx.save(); ctx.setLineDash([r * .4, r * .3]); circle(ctx, cx, cy, r); ctx.lineWidth = Math.max(2, s * .02); ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.stroke(); ctx.restore();
      if (o.mark > 0) { circle(ctx, cx, cy, r * 1.5); ctx.lineWidth = s * .035; ctx.strokeStyle = `rgba(232,53,46,${o.mark})`; ctx.stroke(); } continue; }
    coinCell(ctx, cx, cy, r, { tab: col });
  }
  ctx.restore();
}
// weekly pill box, front view: 7 lids with day letters. y = bottom, s = width, open = index of the open lid (-1 none)
function pillOrg(ctx, x, y, s, open = -1, col = '#8fc3ff') {
  const w = s / 7, h = s * .24, L = x - s / 2;
  if (open >= 0) { const cx = L + w * (open + .5); ctx.save(); ctx.translate(cx, y - h); ctx.rotate(-.25); rrect(ctx, -w * .45, -w * .95, w * .9, w * .9, w * .14); fillStroke(ctx, col, Math.max(3, s * .012)); ctx.restore(); }
  rrect(ctx, L, y - h, s, h, s * .03); fillStroke(ctx, '#ffffff', Math.max(3, s * .016));
  'MTWTFSS'.split('').forEach((d, i) => {
    const cx = L + w * (i + .5);
    if (i === open) { rrect(ctx, cx - w * .4, y - h * .92, w * .8, h * .8, w * .12); fillStroke(ctx, '#eef3fa', Math.max(2, s * .01)); for (let j = 0; j < 2; j++) { ellipse(ctx, cx - w * .14 + j * w * .28, y - h * .78, w * .15, w * .1, j ? .4 : -.4); fillStroke(ctx, j ? '#ffd23a' : '#ffffff', Math.max(2, s * .008)); } return; }
    rrect(ctx, cx - w * .42, y - h * .94, w * .84, h * .82, w * .12); fillStroke(ctx, col, Math.max(2, s * .01)); text(ctx, d, cx, y - h * .52, w * .48, INK);
  });
}
// round white tablet (looks a lot like a button battery at a glance)
function pill3(ctx, x, y, r, rot = 0, col = '#ffffff') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); circle(ctx, 0, 0, r); fillStroke(ctx, col, Math.max(3, r * .09)); line(ctx, -r * .62, 0, r * .62, 0, Math.max(2, r * .08), 'rgba(0,0,0,.22)'); ctx.restore(); }
// hourglass: k = share of the sand already fallen (0..1). x,y = centre, s = height
function hourglass3(ctx, x, y, s, k) {
  const w = s * .3, h = s * .45; ctx.save(); ctx.translate(x, y);
  const glass = () => { ctx.beginPath(); ctx.moveTo(-w, -h); ctx.lineTo(w, -h); ctx.bezierCurveTo(w, -h * .35, w * .12, -h * .15, w * .1, 0); ctx.bezierCurveTo(w * .12, h * .15, w, h * .35, w, h); ctx.lineTo(-w, h); ctx.bezierCurveTo(-w, h * .35, -w * .12, h * .15, -w * .1, 0); ctx.bezierCurveTo(-w * .12, -h * .15, -w, -h * .35, -w, -h); ctx.closePath(); };
  glass(); ctx.fillStyle = 'rgba(225,242,255,.75)'; ctx.fill();
  ctx.save(); glass(); ctx.clip(); ctx.fillStyle = '#f2b94a';
  const up = (1 - k) * h * .8, dn = k * h * .75; if (up > 1) ctx.fillRect(-w, -up, w * 2, up);
  if (dn > 1) { ctx.fillRect(-w, h - dn, w * 2, dn); path(ctx, [[-w * .8, h - dn + 2], [0, h - dn - h * .14 * Math.min(1, k * 5)], [w * .8, h - dn + 2]]); ctx.fill(); }
  ctx.restore();
  if (k > 0 && k < 1) line(ctx, 0, -2, 0, h - dn - h * .1, Math.max(3, s * .014), '#e0a13a');
  glass(); ctx.lineWidth = s * .025; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-w * .7, -h * .85); ctx.quadraticCurveTo(-w * .75, -h * .4, -w * .2, -h * .12); ctx.lineWidth = s * .018; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineCap = 'round'; ctx.stroke();
  for (const sx of [-1, 1]) { rrect(ctx, sx * w * 1.18 - s * .025, -h, s * .05, h * 2, s * .02); fillStroke(ctx, '#b07a4a', s * .015); }
  for (const sy of [-1, 1]) { rrect(ctx, -w * 1.4, sy * h - s * .05, w * 2.8, s * .1, s * .035); fillStroke(ctx, '#c98a52', s * .02); }
  ctx.restore();
}
// open drawer, seen from the front and a little above; junk flies out while k > 0. x,y = centre of the drawer front, s = width
function drawer3(ctx, x, y, s, t, k = 1) {
  const h = s * .3;
  path(ctx, [[x - s * .5, y - h * .5], [x + s * .5, y - h * .5], [x + s * .44, y - h * 1.35], [x - s * .44, y - h * 1.35]]); fillStroke(ctx, '#8a5a36', Math.max(3, s * .012));
  path(ctx, [[x - s * .44, y - h * 1.35], [x + s * .44, y - h * 1.35], [x + s * .4, y - h * 1.55], [x - s * .4, y - h * 1.55]]); fillStroke(ctx, '#6e4426', Math.max(3, s * .012));
  ['🥄', '🔑', '📎', '🧷', '🔦', '🧻', '✏️'].forEach((em, i) => {
    const R = rng(i + 90), ph = ((t * 1.25 + R()) % 1 + 1) % 1, a = -Math.PI / 2 + (R() - .5) * 1.8, d = ph * s * .75;
    if (k <= 0) return; ctx.save(); ctx.globalAlpha = k * (1 - ph * ph);
    ctx.translate(x + Math.cos(a) * d, y - h + Math.sin(a) * d + ph * ph * s * .55); ctx.rotate(ph * 7 * (R() - .5)); text(ctx, em, 0, 0, s * .13, INK, null, 0, 'Poppins', 400); ctx.restore();
  });
  rrect(ctx, x - s * .5, y - h * .5, s, h, s * .03); fillStroke(ctx, '#38c4b1', Math.max(3, s * .012));
  rrect(ctx, x - s * .13, y - h * .1, s * .26, h * .2, h * .1); fillStroke(ctx, '#ffd36e', Math.max(2, s * .008));
}

// open hand, fingers up, palm to camera (o.back = back of the hand, with nails). x,y = palm centre, s = palm width
// o: tips (fingertip colour, e.g. pale with cold), flip (mirror: thumb on the left), ring (0..1: a ring slides up and off the ring finger), rot
function palm3(ctx, x, y, s, sleeve = '#d0508f', o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); if (o.flip) ctx.scale(-1, 1); ctx.translate(-x, -y);
  rrect(ctx, x - s * .46, y + s * .3, s * .92, s * (o.sleeve || 1.8), s * .2); fillStroke(ctx, sleeve, 8);
  const F = [];
  for (let i = 0; i < 4; i++) { const fx = x - s * .33 + i * s * .22, len = s * (i === 1 || i === 2 ? .78 : .66), a = -Math.PI / 2 + (i - 1.5) * .13; F.push([fx, y - s * .2, fx + Math.cos(a) * len, y - s * .3 + Math.sin(a) * len, s * .2]); }
  F.push([x + s * .38, y + s * .18, x + s * .72, y - s * .26, s * .22]);   // thumb
  for (const [ax, ay, bx, by, w] of F) { line(ctx, ax, ay, bx, by, w + 16); line(ctx, ax, ay, bx, by, w, SKIN); if (o.tips) line(ctx, lerp(ax, bx, .6), lerp(ay, by, .6), bx, by, w, o.tips); }
  rrect(ctx, x - s * .5, y - s * .42, s, s * .92, s * .3); fillStroke(ctx, SKIN, 8);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(160,100,70,.35)'; ctx.lineWidth = 6;
  if (o.back) { for (const [ax, ay, bx, by, w] of F) { const a = Math.atan2(by - ay, bx - ax); ellipse(ctx, bx - Math.cos(a) * w * .3, by - Math.sin(a) * w * .3, w * .27, w * .36, a + Math.PI / 2); ctx.fillStyle = o.tips ? '#f4f8ff' : '#ffeef0'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke(); }
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - s * .27 + i * s * .22, y - s * .3); ctx.lineTo(x - s * .2 + i * s * .22, y - s * .3); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(160,100,70,.35)'; ctx.stroke(); } }
  else { ctx.beginPath(); ctx.moveTo(x - s * .38, y - s * .16); ctx.quadraticCurveTo(x, y - s * .26, x + s * .34, y - s * .12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s * .05, y - s * .16); ctx.quadraticCurveTo(x - s * .02, y + s * .2, x + s * .22, y + s * .42); ctx.stroke(); }
  ctx.restore();
  if (o.ring != null && o.ring < 1.2) { const [ax, ay, bx, by, w] = F[1], k = lerp(.42, 1.15, clamp(o.ring)), a = Math.atan2(by - ay, bx - ax);
    ctx.save(); ctx.globalAlpha = clamp((1.2 - o.ring) / .25); ctx.translate(lerp(ax, bx, k), lerp(ay, by, k)); ctx.rotate(a + Math.PI / 2); rrect(ctx, -w * .62, -w * .17, w * 1.24, w * .34, w * .12); fillStroke(ctx, '#ffd23a', 6); ctx.restore(); }
  ctx.restore();
}

// ===== E14: sledging hill at dusk, frostbite =====
// sledging hill at dusk: pink sky, far snowy hills with lit houses, a slope rising on the right with sledge tracks; flat snow from fy down
function drawSledgeHill(ctx, cam, t, o = {}) {
  const fy = o.floor || 1300; applyCam(ctx, cam, .25);
  const g = ctx.createLinearGradient(0, -800, 0, fy); g.addColorStop(0, '#47468f'); g.addColorStop(.6, '#c77fae'); g.addColorStop(1, '#ffc49a'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  const sg = ctx.createRadialGradient(-150, fy - 330, 0, -150, fy - 330, 700); sg.addColorStop(0, 'rgba(255,226,170,.85)'); sg.addColorStop(1, 'rgba(255,226,170,0)'); ctx.fillStyle = sg; ctx.fillRect(-900, fy - 1100, 1500, 1500);
  for (let i = 0; i < 14; i++) { const R = rng(i + 400); circle(ctx, -700 + R() * 2400, -600 + R() * 700, 2 + R() * 2.5); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }
  applyCam(ctx, cam, .45);
  for (const [cx, w, h, col] of [[-300, 1500, 330, '#d8d2ee'], [1100, 1900, 430, '#e7e3f7']]) { ctx.beginPath(); ctx.ellipse(cx, fy - 30, w / 2, h, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
  for (let i = 0; i < 5; i++) { const x = -620 + i * 300, y = fy - 175 - (i % 2) * 34; rrect(ctx, x, y, 140, 120, 4); ctx.fillStyle = '#5e5687'; ctx.fill(); path(ctx, [[x - 14, y + 2], [x + 70, y - 58], [x + 154, y + 2]]); ctx.fillStyle = '#f3f1ff'; ctx.fill(); ctx.fillStyle = '#ffd98a'; ctx.fillRect(x + 22, y + 36, 30, 28); ctx.fillRect(x + 88, y + 36, 30, 28); }
  for (const [tx, h, sd] of [[-900, 520, 4], [-760, 440, 9], [1600, 480, 12]]) bareTree(ctx, tx, fy - 40, h, sd, '#6a5a82');
  applyCam(ctx, cam, .75);
  ctx.beginPath(); ctx.moveTo(150, fy + 200); ctx.lineTo(150, fy - 20); ctx.quadraticCurveTo(1300, fy - 120, 2700, fy - 780); ctx.lineTo(2700, fy + 200); ctx.closePath(); ctx.fillStyle = '#eef0fb'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(150, fy - 20); ctx.quadraticCurveTo(1300, fy - 120, 2700, fy - 780); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(70,60,110,.3)'; ctx.stroke();
  for (const dx of [0, 36]) { ctx.beginPath(); ctx.moveTo(2400 + dx, fy - 640); ctx.quadraticCurveTo(1500 + dx, fy - 190, 640 + dx, fy - 20); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(120,130,190,.35)'; ctx.stroke(); }
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#f6f8ff'; ctx.fillRect(-1800, fy - 10, 4800, 2800);
  for (let i = 0; i < 10; i++) { const R = rng(i + 470); ellipse(ctx, -1000 + R() * 3200, fy + 70 + R() * 800, 160 + R() * 240, 22 + R() * 22); ctx.fillStyle = 'rgba(120,130,190,.16)'; ctx.fill(); }
  line(ctx, -1800, fy - 10, 3000, fy - 10, 5, 'rgba(70,60,110,.2)');
  if (o.lamp !== false) streetLamp(ctx, o.lampX == null ? -280 : o.lampX, fy + 30, 900, 1);
  for (let i = 0; i < 16; i++) { const R = rng(i + 520); sparkle(ctx, -800 + R() * 2800, fy + 40 + R() * 900, 5 + R() * 7, .35 + .3 * Math.sin(t * 2 + i)); }
}
// wooden sledge, side view facing right. gy = ground, s = length
function sledge3(ctx, x, gy, s, col = '#d8473b') {
  ctx.save(); ctx.translate(x, gy); ctx.scale(s / 400, s / 400);
  ellipse(ctx, 0, 4, 200, 14); ctx.fillStyle = 'rgba(60,50,100,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-190, 0); ctx.lineTo(170, 0); ctx.quadraticCurveTo(232, 0, 226, -62); ctx.lineCap = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#8a8fa6'; ctx.stroke();
  for (const px of [-140, 0, 130]) { line(ctx, px, 0, px + 10, -72, 18); line(ctx, px, 0, px + 10, -72, 9, '#a86c3c'); }
  rrect(ctx, -185, -94, 390, 32, 10); fillStroke(ctx, col, 7);
  ctx.restore();
}
// mitten: x,y = centre, s = length, rot. o.wet: dark, dripping
function mitten3(ctx, x, y, s, rot = 0, col = '#3f7fd0', o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 200, s / 200);
  ellipse(ctx, 58, 0, 24, 42, .5); fillStroke(ctx, col, 8);
  ctx.beginPath(); ctx.moveTo(-50, 80); ctx.lineTo(-56, -36); ctx.bezierCurveTo(-60, -112, 52, -112, 52, -36); ctx.lineTo(50, 80); ctx.closePath(); fillStroke(ctx, col, 8);
  if (o.wet) { ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(20,30,80,.28)'; ctx.fillRect(-70, -120, 140, 220); ctx.restore(); }
  rrect(ctx, -62, 62, 124, 48, 14); fillStroke(ctx, '#f4f2ff', 8); for (let i = 0; i < 4; i++) line(ctx, -40 + i * 26, 70, -40 + i * 26, 102, 4, 'rgba(0,0,0,.18)');
  if (o.wet) for (let i = 0; i < 3; i++) { const k = ((o.t || 0) * .9 + i / 3) % 1; ellipse(ctx, -30 + i * 30, 116 + k * 60, 7, 10); ctx.fillStyle = `rgba(90,150,230,${1 - k})`; ctx.fill(); }
  ctx.restore();
}
// bowl of water, front view: x,y = rim centre, s = width. inside(ctx) draws what's in the water (hands), clipped above the rim
function bowl3(ctx, x, y, s, inside, o = {}) {
  ellipse(ctx, x, y, s * .5, s * .13); fillStroke(ctx, '#bfe2ff', 6);
  if (inside) inside(ctx);
  ctx.beginPath(); ctx.moveTo(x - s * .5, y); ctx.bezierCurveTo(x - s * .48, y + s * .5, x + s * .48, y + s * .5, x + s * .5, y); ctx.closePath(); ctx.fillStyle = 'rgba(191,226,255,.55)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .5, y); ctx.bezierCurveTo(x - s * .48, y + s * .5, x + s * .48, y + s * .5, x + s * .5, y); ctx.ellipse(x, y, s * .5, s * .13, 0, 0, Math.PI, false); ctx.closePath(); fillStroke(ctx, o.col || '#ffffff', 7);
  line(ctx, x - s * .4, y + s * .12, x + s * .4, y + s * .12, s * .03, o.band || '#2fb3a1');
}
// mug with gentle steam. y = bottom, s = height
function mug3(ctx, x, y, s, t, col = '#e8352e') {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const k = ((t * .5 + i / 3) % 1 + 1) % 1; ctx.globalAlpha = Math.sin(k * Math.PI) * .8; ctx.beginPath(); for (let j = 0; j <= 10; j++) { const yy = y - s * (1.05 + k * .6) - j * s * .05; const xx = x + (i - 1) * s * .2 + Math.sin(j * .9 + t * 2 + i) * s * .05; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = s * .05; ctx.strokeStyle = '#ffffff'; ctx.stroke(); }
  ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(x + s * .4, y - s * .45, s * .18, -1.3, 1.3); ctx.lineWidth = s * .13; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = s * .06; ctx.strokeStyle = col; ctx.stroke();
  rrect(ctx, x - s * .38, y - s * .85, s * .76, s * .85, s * .12); fillStroke(ctx, col, Math.max(4, s * .04)); ellipse(ctx, x, y - s * .85, s * .38, s * .07); fillStroke(ctx, '#8a5a3a', Math.max(3, s * .03));
  ctx.restore();
}
// radiator icon for tiles (heat waves above)
function radiatorIcon(ctx, s) {
  const w = s * .6, h = s * .4; rrect(ctx, -w / 2, -h / 2 + s * .06, w, h, s * .05); fillStroke(ctx, '#f1f1f4', 6);
  for (let i = 1; i < 6; i++) line(ctx, -w / 2 + i * w / 6, -h / 2 + s * .1, -w / 2 + i * w / 6, h / 2 + s * .02, 5, 'rgba(0,0,0,.3)');
  for (const sx of [-1, 1]) line(ctx, sx * w * .36, h / 2 + s * .06, sx * w * .36, h / 2 + s * .13, 9);
  ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j <= 8; j++) { const xx = -s * .14 + i * s * .14 + Math.sin(j * 1.2) * s * .025, yy = -h / 2 - j * s * .02; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = 6; ctx.strokeStyle = '#ff7a3d'; ctx.stroke(); } ctx.restore();
}
// small hand for tiles (back view, clipped to the tile): 'frozen' (pale blue-white tips, ice crystals) or 'blister' (two clear bubbles). Cartoon, nothing graphic
function fingerIcon(ctx, s, kind, sleeve = '#ff8a3d') {
  ctx.save(); rrect(ctx, -s / 2 + 4, -s / 2 + 4, s - 8, s - 8, s * .2); ctx.clip();
  const ps = s * .36; palm3(ctx, 0, s * .12, ps, sleeve, { back: 1, tips: kind === 'frozen' ? '#cfe0f4' : null, sleeve: 1 });
  if (kind === 'frozen') for (const [cx, cy, r] of [[-s * .3, -s * .26, s * .05], [s * .3, -s * .3, s * .045], [s * .02, -s * .42, s * .04]]) for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; line(ctx, cx - Math.cos(a) * r, cy - Math.sin(a) * r, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5, '#6fa8de'); }
  else for (const [cx, cy, r] of [[-ps * .1, -ps * .72, ps * .11], [ps * .13, -ps * .5, ps * .09]]) { ellipse(ctx, cx, cy, r, r * .85); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(110,130,170,.95)'; ctx.stroke(); ellipse(ctx, cx - r * .3, cy - r * .3, r * .25, r * .18); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  ctx.restore();
}
// dial: cold (blue) / warm (green) / hot (red), needle at k (0..1). x,y = centre of the arc
function gauge3(ctx, x, y, r, k) {
  ctx.save(); ctx.translate(x, y);
  [['#7fb6e6', 0, 1 / 3], ['#5fc46a', 1 / 3, 2 / 3], ['#ef5a4a', 2 / 3, 1]].forEach(([c, a, b]) => { ctx.beginPath(); ctx.arc(0, 0, r, Math.PI * (1 + a), Math.PI * (1 + b)); ctx.lineWidth = r * .3; ctx.strokeStyle = c; ctx.stroke(); });
  ctx.beginPath(); ctx.arc(0, 0, r * 1.15, Math.PI, 0); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * .85, Math.PI, 0); ctx.stroke(); line(ctx, -r * 1.15, 0, r * 1.15, 0, 6);
  const a = Math.PI * (1 + clamp(k)); line(ctx, 0, 0, Math.cos(a) * r * .95, Math.sin(a) * r * .95, r * .09); circle(ctx, 0, 0, r * .12); ctx.fillStyle = INK; ctx.fill();
  text(ctx, 'HOT', r * .78, r * .25, r * .22, '#e8352e'); text(ctx, 'COLD', -r * .74, r * .25, r * .2, '#2f7fe0');
  ctx.restore();
}

// ===== E15: heath trail on a sunny winter day, adder =====
// silver birch: bare branches + white trunk with dark marks
function birch3(ctx, x, gy, h, seed = 1) {
  bareTree(ctx, x, gy, h, seed, '#6e6170');
  rrect(ctx, x - h * .025, gy - h * .5, h * .05, h * .5, h * .02); fillStroke(ctx, '#f6f3ee', 5);
  for (let i = 0; i < 5; i++) { const R = rng(seed * 7 + i); line(ctx, x - h * .02, gy - h * (.08 + R() * .4), x + h * (.0 + R() * .02), gy - h * (.08 + R() * .4), 5, '#3a3038'); }
}
// heather clump (purple, pink flower dots) or gorse (green, yellow flowers): a bumpy mound, x,y = base centre, s = width
function heathClump(ctx, x, y, s, gorse = false, seed = 1) {
  const R = rng(seed), col = gorse ? '#4f7a3a' : '#b78fd8', dk = gorse ? '#3c5f2c' : '#7d5a9c';
  ctx.beginPath(); ctx.moveTo(x - s / 2, y);
  for (let i = 0; i < 5; i++) { const x0 = x - s / 2 + i * s / 5, x1 = x0 + s / 5, hh = s * (.28 + R() * .16) * (1 - Math.abs(i - 2) * .18); ctx.bezierCurveTo(x0, y - hh, x1, y - hh, x1, y - (i < 4 ? hh * .45 : 0)); }
  ctx.closePath(); fillStroke(ctx, col, 5);
  for (let i = 0; i < 9; i++) { circle(ctx, x - s * .38 + R() * s * .76, y - s * (.06 + R() * .22), s * .022 + 1.5); ctx.fillStyle = gorse ? '#ffd23a' : (i % 2 ? '#e7a6d8' : dk); ctx.fill(); }
}
// grey boulder: x = centre, gy = ground, w, h
function rock3(ctx, x, gy, w, h) {
  ctx.beginPath(); ctx.moveTo(x - w / 2, gy); ctx.bezierCurveTo(x - w / 2, gy - h * .7, x - w * .3, gy - h, x, gy - h); ctx.bezierCurveTo(x + w * .32, gy - h, x + w / 2, gy - h * .6, x + w / 2, gy); ctx.closePath(); fillStroke(ctx, '#a7a2ad', 7);
  ctx.beginPath(); ctx.moveTo(x - w * .3, gy - h * .78); ctx.quadraticCurveTo(x - w * .05, gy - h * .95, x + w * .18, gy - h * .85); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.stroke();
  ellipse(ctx, x, gy, w * .55, 14); ctx.fillStyle = 'rgba(40,30,60,.18)'; ctx.fill();
}
// heath: pale winter sky, low sun, purple heather hills, birches, heather + gorse clumps, a sandy trail winding down to the frame bottom. fy = ground line
function drawHeath(ctx, cam, t, o = {}) {
  const fy = o.floor || 1250; applyCam(ctx, cam, .25);
  const g = ctx.createLinearGradient(0, -800, 0, fy); g.addColorStop(0, '#8ec3ef'); g.addColorStop(.72, '#f4e4cc'); g.addColorStop(1, '#ffd79a'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  drawSun(ctx, o.sunX == null ? 1200 : o.sunX, fy - 430, 90, t, .8);
  applyCam(ctx, cam, .45);
  for (const [cx, w, h, col] of [[-500, 1900, 300, '#b29ccd'], [1350, 2300, 360, '#a18ac2']]) { ctx.beginPath(); ctx.ellipse(cx, fy - 20, w / 2, h, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
  for (let i = 0; i < 70; i++) { const R = rng(i + 1500); circle(ctx, -1400 + R() * 3900, fy - 30 - R() * 240, 4 + R() * 5); ctx.fillStyle = 'rgba(110,70,140,.3)'; ctx.fill(); }
  applyCam(ctx, cam, .7);
  for (const [bx, h, sd] of [[-640, 640, 21], [-430, 520, 22], [1700, 700, 23], [1930, 560, 24]]) birch3(ctx, bx, fy + 10, h, sd);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#8f6daa'; ctx.fillRect(-1800, fy, 4800, 2600); line(ctx, -1800, fy, 3000, fy, 5, 'rgba(0,0,0,.2)');
  for (let i = 0; i < 70; i++) { const R = rng(i + 1600), y = fy + 20 + R() * 1150; heathClump(ctx, -900 + R() * 2700, y, 70 + (y - fy) * .3, R() > .78, i + 1700); }
  ctx.beginPath(); ctx.moveTo(570, fy); ctx.lineTo(680, fy); ctx.quadraticCurveTo(900, fy + 500, 1250, 2700); ctx.lineTo(-50, 2700); ctx.quadraticCurveTo(470, fy + 500, 570, fy); ctx.closePath(); fillStroke(ctx, '#ead5a6', 6);
  ctx.save(); ctx.clip(); for (let i = 0; i < 30; i++) { const R = rng(i + 1800); ellipse(ctx, -300 + R() * 1900, fy + 40 + R() * 1500, 5 + R() * 7, 3 + R() * 4); ctx.fillStyle = 'rgba(150,120,80,.35)'; ctx.fill(); } ctx.restore();
  for (let i = 0; i < 14; i++) { const R = rng(i + 1900); sparkle(ctx, -800 + R() * 2800, fy + 60 + R() * 900, 4 + R() * 6, .3 + .25 * Math.sin(t * 2 + i)); }
}
// cartoon adder (grey-brown, dark zigzag), slithering on the ground. Head at (x, y), o.dir 1 = heading right / -1 left, s = length.
// o: { lift (head up, world units), tongue 0..1, speed (wave phase speed), col }
function snake3(ctx, x, y, s, t, o = {}) {
  const dir = o.dir || 1, N = 28, w0 = s * (o.w || .075), P = [];
  for (let i = 0; i <= N; i++) { const u = i / N, amp = s * .05 * Math.min(1, u * 3); P.push([x - dir * u * s, y + Math.sin(u * 13 - t * (o.speed || 7)) * amp * .55 - (o.lift || 0) * Math.max(0, 1 - u * 5)]); }
  const wid = i => w0 * (i < 3 ? .8 + i * .07 : 1 - (i - 3) / (N - 3) * .92);
  ctx.save(); ctx.lineCap = 'round';
  ellipse(ctx, x - dir * s * .5, y + w0 * .7, s * .5, w0 * .5); ctx.fillStyle = 'rgba(50,30,60,.18)'; ctx.fill();
  for (let pass = 0; pass < 2; pass++) for (let i = N - 1; i >= 0; i--) { ctx.beginPath(); ctx.moveTo(...P[i + 1]); ctx.lineTo(...P[i]); ctx.lineWidth = wid(i) + (pass ? 0 : 12); ctx.strokeStyle = pass ? (o.col || '#c4ae8a') : INK; ctx.stroke(); }
  ctx.beginPath(); for (let i = 2; i < N - 2; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], a = Math.atan2(by - ay, bx - ax) + Math.PI / 2, k = (i % 2 ? 1 : -1) * wid(i) * .3; const px = ax + Math.cos(a) * k, py = ay + Math.sin(a) * k; i === 2 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
  ctx.lineWidth = w0 * .2; ctx.lineJoin = 'miter'; ctx.strokeStyle = '#3b2b25'; ctx.stroke();
  const a = Math.atan2(P[0][1] - P[2][1], P[0][0] - P[2][0]);
  ctx.translate(P[0][0], P[0][1]); ctx.rotate(a);
  if (o.tongue > 0) { const L = w0 * (.8 + .9 * o.tongue); ctx.beginPath(); ctx.moveTo(w0 * .9, 0); ctx.lineTo(w0 * .9 + L, 0); ctx.lineTo(w0 * 1.15 + L, -w0 * .22); ctx.moveTo(w0 * .9 + L, 0); ctx.lineTo(w0 * 1.15 + L, w0 * .22); ctx.lineWidth = w0 * .1; ctx.strokeStyle = '#e8352e'; ctx.stroke(); }
  ellipse(ctx, w0 * .1, 0, w0 * 1.05, w0 * .72); fillStroke(ctx, o.col || '#c4ae8a', 6);
  ctx.beginPath(); ctx.moveTo(-w0 * .6, -w0 * .22); ctx.lineTo(-w0 * .2, 0); ctx.lineTo(-w0 * .6, w0 * .22); ctx.lineWidth = w0 * .09; ctx.lineJoin = 'round'; ctx.strokeStyle = '#3b2b25'; ctx.stroke();   // open V mark on the head
  for (const sd of [-1, 1]) { circle(ctx, w0 * .45, sd * w0 * .38, w0 * .2); fillStroke(ctx, '#ffffff', 4); ellipse(ctx, w0 * .5, sd * w0 * .38, w0 * .05, w0 * .13); ctx.fillStyle = INK; ctx.fill(); }
  ctx.restore();
}
// blister pack of pills (tile icon). s = tile size
function pillPack3(ctx, s, col = '#ffffff') {
  ctx.save(); ctx.rotate(-.12); rrect(ctx, -s * .26, -s * .3, s * .52, s * .6, s * .05); fillStroke(ctx, '#dfe3ea', 6);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const px = (c - .5) * s * .22, py = (r - 1) * s * .17; ellipse(ctx, px, py, s * .085, s * .06); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke(); pill3(ctx, px, py, s * .05, .4, col); }
  ctx.restore();
}
// wrist watch, front view: x,y = face centre, s = strap width
function watch3(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s / 2, -s * .17, s, s * .34, s * .1); fillStroke(ctx, '#3a3f52', 6);
  circle(ctx, 0, 0, s * .26); fillStroke(ctx, '#d9dde6', 6); circle(ctx, 0, 0, s * .19); fillStroke(ctx, '#ffffff', 3);
  line(ctx, 0, 0, 0, -s * .13, 4); line(ctx, 0, 0, s * .09, 0, 4);
  ctx.restore();
}

// ===== E16: winter-sun holiday beach, jellyfish =====
// palm tree: curved trunk leaning left, fronds, coconuts. x = base, gy = ground, h = height
function palmTree3(ctx, x, gy, h, t) {
  const tx = x - h * .22, ty = gy - h;
  for (let i = 0; i < 9; i++) { const u = i / 9, u2 = (i + 1) / 9, px = (k) => lerp(x, tx, k) + Math.sin(k * Math.PI) * h * .08, py = k => lerp(gy, ty, k);
    ctx.beginPath(); ctx.moveTo(px(u), py(u)); ctx.lineTo(px(u2), py(u2)); ctx.lineCap = 'round'; ctx.lineWidth = h * (.075 - u * .03) + 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = h * (.075 - u * .03); ctx.strokeStyle = i % 2 ? '#b07a45' : '#9b6838'; ctx.stroke(); }
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .52 + Math.sin(t * 1.5 + i) * .04, L = h * (.42 + (i % 2) * .08);
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(L * .5, -L * .22, L, L * .18); ctx.quadraticCurveTo(L * .55, L * .02, 0, 0); ctx.closePath(); fillStroke(ctx, i % 2 ? '#3fae4f' : '#2f9a45', 6);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(L * .5, -L * .1, L, L * .18); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke(); ctx.restore(); }
  for (const [dx, dy] of [[-18, 26], [20, 30], [2, 44]]) { circle(ctx, tx + dx, ty + dy, h * .035); fillStroke(ctx, '#6b4a2a', 5); }
}
// beach: blue sky, sun, turquoise sea with a moving foam line, wet + dry sand, palm tree. fy = where people stand (wet sand by the water)
function drawBeach(ctx, cam, t, o = {}) {
  const fy = o.floor || 1250, sea = fy - 70; applyCam(ctx, cam, .25);
  const g = ctx.createLinearGradient(0, -800, 0, fy - 420); g.addColorStop(0, '#3fb1ec'); g.addColorStop(1, '#c4f0ff'); ctx.fillStyle = g; ctx.fillRect(-2000, -2600, 5000, fy + 2700);
  drawSun(ctx, o.sunX == null ? 1100 : o.sunX, fy - 1000, 100, t, 1);
  for (const [cx, cy, r] of [[-300, fy - 900, 70], [420, fy - 1050, 55], [1500, fy - 820, 80]]) { ctx.fillStyle = 'rgba(255,255,255,.9)'; for (const [dx, dy, k] of [[0, 0, 1], [r * .9, r * .2, .75], [-r * .9, r * .25, .7]]) { circle(ctx, cx + dx + t * 6, cy + dy, r * k); ctx.fill(); } }
  applyCam(ctx, cam, .45);
  const sg = ctx.createLinearGradient(0, fy - 420, 0, sea); sg.addColorStop(0, '#1597b8'); sg.addColorStop(1, '#4fd0cb'); ctx.fillStyle = sg; ctx.fillRect(-2000, fy - 420, 5000, 600);
  line(ctx, -2000, fy - 420, 3000, fy - 420, 4, 'rgba(255,255,255,.5)');
  for (let i = 0; i < 16; i++) { const R = rng(i + 2100), x = -1200 + ((R() * 3600 + t * 30) % 3600), y = fy - 400 + R() * 300; ctx.beginPath(); ctx.arc(x, y, 26 + R() * 20, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#6fdccf'; ctx.fillRect(-1800, sea - 140, 4800, 160);
  ctx.fillStyle = '#dcbb78'; ctx.fillRect(-1800, sea, 4800, 2700); ctx.fillStyle = '#f2d592'; ctx.fillRect(-1800, sea + 110, 4800, 2700);
  ctx.beginPath(); ctx.moveTo(-1800, sea + 110); for (let x = -1800; x <= 3000; x += 60) ctx.lineTo(x, sea + 110 + Math.sin(x * .01) * 10); ctx.lineTo(3000, sea + 140); ctx.lineTo(-1800, sea + 140); ctx.closePath(); ctx.fill();
  const fo = Math.sin(t * 1.3) * 22;   // foam line washing in and out
  ctx.beginPath(); ctx.moveTo(-1800, sea - 20); for (let x = -1800; x <= 3000; x += 40) ctx.lineTo(x, sea + fo + Math.sin(x * .03 + t * 2) * 8); ctx.lineTo(3000, sea - 30); ctx.closePath(); ctx.fillStyle = 'rgba(111,220,207,.85)'; ctx.fill();
  ctx.beginPath(); for (let x = -1800; x <= 3000; x += 40) { const y = sea + fo + Math.sin(x * .03 + t * 2) * 8; x === -1800 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineCap = 'round'; ctx.stroke();
  for (let i = 0; i < 24; i++) { const R = rng(i + 2200); ellipse(ctx, -900 + R() * 2900, sea + 160 + R() * 1100, 6 + R() * 6, 3 + R() * 3); ctx.fillStyle = 'rgba(170,130,70,.35)'; ctx.fill(); }
  for (let i = 0; i < 5; i++) { const R = rng(i + 2300); text(ctx, i % 2 ? '🐚' : '⭐', -500 + R() * 2000, sea + 260 + R() * 800, 40 + R() * 20, INK, null, 0, 'Poppins', 400); }
  if (o.palm !== false) palmTree3(ctx, o.palmX == null ? -120 : o.palmX, sea + 60, 1000, t);
}
// cartoon moon jellyfish: see-through bell, pink rings, frilly edge, waving tentacles. x,y = middle of the bell's base, s = bell width
function jelly3(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.2) * s * .05); ctx.globalAlpha = o.a == null ? 1 : o.a;
  const p = 1 + Math.sin(t * 3) * .05; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const x0 = (i - 2.5) * s * .15; ctx.beginPath(); ctx.moveTo(x0, 0); for (let j = 1; j <= 9; j++) ctx.lineTo(x0 + Math.sin(j * .8 + t * 3 + i) * s * .05, j * s * .1); ctx.lineWidth = s * .026; ctx.strokeStyle = 'rgba(170,100,210,.75)'; ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-s * .5 * p, 0); ctx.bezierCurveTo(-s * .5 * p, -s * .5 / p, s * .5 * p, -s * .5 / p, s * .5 * p, 0);
  for (let k = 0; k < 6; k++) { const xa = s * .5 * p - k * s * p / 6, xb = xa - s * p / 6; ctx.quadraticCurveTo((xa + xb) / 2, s * .07, xb, 0); }
  ctx.closePath(); ctx.fillStyle = 'rgba(214,186,255,.78)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  for (const [dx, dy] of [[-.13, -.15], [.13, -.15], [-.06, -.26], [.06, -.26]]) { circle(ctx, dx * s, dy * s, s * .06); ctx.lineWidth = s * .022; ctx.strokeStyle = 'rgba(235,110,170,.8)'; ctx.stroke(); }
  ctx.beginPath(); ctx.arc(-s * .1, -s * .2, s * .22, Math.PI * 1.1, Math.PI * 1.45); ctx.lineWidth = s * .03; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
  ctx.restore();
}
// lower-leg close-up (screen space): knee at (x, y), pointing along rot, s = calf length; the foot bends up at the end.
// o: { shorts, welt 0..1 (red wiggly sting lines), bits 0..1 (see-through tentacle bits on the welt), wet 0..1 }. Returns the welt centre.
function bigLeg(ctx, x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const w = s * .27;
  ctx.save(); ctx.translate(s * 1.0, 0); ctx.rotate(-.15); rrect(ctx, -w * .45, -w * 1.25, w * .9, w * 1.4, w * .42); fillStroke(ctx, SKIN, s * .016);
  for (let i = 0; i < 4; i++) { circle(ctx, -w * .3 + i * w * .2, -w * 1.22, w * .11); fillStroke(ctx, SKIN, s * .01); } ctx.restore();   // foot + toes
  rrect(ctx, -s * .1, -w / 2, s * 1.1, w, w / 2); fillStroke(ctx, SKIN, s * .016);
  rrect(ctx, -s * .5, -w * .66, s * .44, w * 1.32, w * .3); fillStroke(ctx, o.shorts || '#d0508f', s * .016);
  const mx = s * .5;
  if ((o.welt || 0) > 0) { ctx.save(); ctx.globalAlpha = o.welt; ctx.lineCap = 'round';
    for (const [dy, ph] of [[-w * .18, 0], [w * .02, 1.3], [w * .2, 2.4]]) { ctx.beginPath(); for (let k = 0; k <= 20; k++) { const xx = mx - s * .26 + k * s * .026, yy = dy + Math.sin(k * .9 + ph) * w * .07; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.lineWidth = s * .05; ctx.strokeStyle = 'rgba(255,120,120,.35)'; ctx.stroke(); ctx.lineWidth = s * .018; ctx.strokeStyle = '#e0444f'; ctx.stroke(); }
    ctx.restore(); }
  if ((o.bits || 0) > 0) { ctx.save(); ctx.globalAlpha = o.bits; for (const [bx, by, a] of [[-.12, -.05, .3], [.04, .1, -.4], [.16, -.1, .1]]) { ctx.save(); ctx.translate(mx + bx * s, by * s); ctx.rotate(a); ctx.beginPath(); for (let k = 0; k <= 8; k++) { const xx = -s * .07 + k * s * .0175, yy = Math.sin(k * 1.4) * s * .012; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = s * .014; ctx.strokeStyle = 'rgba(160,90,210,.85)'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); } ctx.restore(); }
  if ((o.wet || 0) > 0) { ctx.save(); ctx.globalAlpha = o.wet; for (let i = 0; i < 8; i++) { const R = rng(i + 77); ellipse(ctx, s * (.05 + R() * .9), (R() - .5) * w * .7, s * .016, s * .011); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill(); } ctx.restore(); }
  ctx.restore();
  return { mx: x + Math.cos(rot) * mx, my: y + Math.sin(rot) * mx };
}
// bank card (x,y = centre of its leading edge when rot = 0 it lies flat, edge on the right), s = width
function bankCard3(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s, -s * .315, s, s * .63, s * .06); const g = ctx.createLinearGradient(-s, 0, 0, 0); g.addColorStop(0, '#2f6fd0'); g.addColorStop(1, '#6a4fd0'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, -s * .82, -s * .12, s * .16, s * .12, s * .02); fillStroke(ctx, '#ffd23a', 4); line(ctx, -s * .85, s * .14, -s * .3, s * .14, 6, 'rgba(255,255,255,.7)');
  ctx.restore();
}
// tweezers: tips at (x, y), pointing along rot, s = length
function tweezers3(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.lineCap = 'round';
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, sd * 3); ctx.lineTo(-s * .55, sd * s * .07); ctx.lineTo(-s, sd * s * .02); ctx.lineWidth = s * .06; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = s * .035; ctx.strokeStyle = '#cfd5df'; ctx.stroke(); }
  ctx.restore();
}
// tile icons: cold pack, chest pain (mini figure with a pain burst on the chest), bottle of water
function coldPackIcon(ctx, s) { ctx.save(); ctx.rotate(-.1); rrect(ctx, -s * .3, -s * .22, s * .6, s * .44, s * .1); fillStroke(ctx, '#7fc4f0', 6); text(ctx, '❄️', 0, s * .02, s * .26, INK, null, 0, 'Poppins', 400); ctx.restore(); }
function chestIcon(ctx, s, col = '#d0508f') {
  rrect(ctx, -s * .17, -s * .2, s * .34, s * .46, s * .16); fillStroke(ctx, col, 6);
  circle(ctx, 0, -s * .3, s * .12); fillStroke(ctx, '#f6f3ee', 6);
  burst(ctx, 0, -s * .06, s * .11, 9, '#ffd23a'); for (const sd of [-1, 1]) line(ctx, sd * s * .24, -s * .14, sd * s * .32, -s * .2, 6, '#e8352e');
}
function bottleIcon(ctx, s) { ctx.save(); ctx.rotate(.08); rrect(ctx, -s * .13, -s * .2, s * .26, s * .5, s * .07); fillStroke(ctx, '#bfe6ff', 6); rrect(ctx, -s * .07, -s * .3, s * .14, s * .1, s * .03); fillStroke(ctx, '#2f7fe0', 5); rrect(ctx, -s * .13, -s * .02, s * .26, s * .14, 4); ctx.fillStyle = '#2f7fe0'; ctx.fill(); ctx.restore(); }
