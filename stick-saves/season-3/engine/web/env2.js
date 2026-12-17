// ---------- kitchen, hallway and first-aid props ----------
const KIT_WALL = '#ffd36e', KIT_TEAL = '#2fb3a1', TILE_A = '#fff3dc', TILE_B = '#f6b38a';

function tileFloor(ctx, fy, vx = 540, bottom = 2600, cols = 14, rows = 9, a = TILE_A, b = TILE_B) {
  const vy = fy - 900;
  const X = (bx, y) => vx + (bx - vx) * (y - vy) / (bottom - vy);
  const ys = []; for (let j = 0; j <= rows; j++) ys.push(fy + (bottom - fy) * Math.pow(j / rows, 1.7));
  ctx.fillStyle = a; ctx.fillRect(-1600, fy, 4300, bottom - fy + 400);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if ((i + j) % 2) continue;
    const b0 = -1600 + i * 4300 / cols, b1 = -1600 + (i + 1) * 4300 / cols;
    path(ctx, [[X(b0, ys[j]), ys[j]], [X(b1, ys[j]), ys[j]], [X(b1, ys[j + 1]), ys[j + 1]], [X(b0, ys[j + 1]), ys[j + 1]]]); ctx.fillStyle = b; ctx.fill();
  }
  ctx.fillStyle = 'rgba(80,40,20,.18)'; ctx.fillRect(-1600, fy, 4300, 16);
}
function topFloor(ctx, cam, size = 230) {
  applyCam(ctx, cam, 1);
  ctx.fillStyle = TILE_A; ctx.fillRect(-1000, -1000, 3100, 4000);
  ctx.fillStyle = TILE_B;
  for (let i = -5; i < 10; i++) for (let j = -5; j < 14; j++) if ((i + j) % 2 === 0) ctx.fillRect(i * size, j * size, size, size);
  ctx.strokeStyle = 'rgba(120,70,40,.12)'; ctx.lineWidth = 3;
  for (let i = -5; i < 10; i++) line(ctx, i * size, -1000, i * size, 3000, 3, 'rgba(120,70,40,.12)');
  for (let j = -5; j < 14; j++) line(ctx, -1000, j * size, 2100, j * size, 3, 'rgba(120,70,40,.12)');
}
function sirenColor(t) { return Math.floor(t * 3) % 2 ? '#2d6bff' : '#ff2d3a'; }
function drawWindow(ctx, x, y, w, h, t, siren = 0) {
  rrect(ctx, x - 18, y - 18, w + 36, h + 36, 10); fillStroke(ctx, '#ffffff', 6);
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#47a9ef'); g.addColorStop(1, '#c9ecfb');
  rrect(ctx, x, y, w, h, 4); ctx.fillStyle = g; ctx.fill();
  ctx.save(); rrect(ctx, x, y, w, h, 4); ctx.clip();
  drawCloud(ctx, x + 90 + (t * 8) % 60, y + 80, 55, 2); drawCloud(ctx, x + 250, y + 150, 40, 3);
  ellipse(ctx, x + w * .5, y + h + 30, w * .8, 90); fillStroke(ctx, '#57b85f', 5);
  if (siren > 0) { ctx.globalAlpha = siren * .7; ctx.fillStyle = sirenColor(t); ctx.fillRect(x, y, w, h); }
  ctx.restore();
  rrect(ctx, x, y, w, h, 4); fillStroke(ctx, null, 6);
  line(ctx, x + w / 2, y, x + w / 2, y + h, 10, '#ffffff'); line(ctx, x, y + h / 2, x + w, y + h / 2, 10, '#ffffff');
  // curtains
  for (const s of [-1, 1]) {
    const cx = s < 0 ? x - 30 : x + w + 30;
    ctx.beginPath(); ctx.moveTo(cx, y - 40); ctx.lineTo(cx - s * 90, y - 40); ctx.quadraticCurveTo(cx - s * 40, y + h * .5, cx - s * 70, y + h + 40); ctx.lineTo(cx + s * 10, y + h + 40); ctx.closePath(); fillStroke(ctx, '#e0453a', 5);
  }
  rrect(ctx, x - 140, y - 56, w + 280, 22, 10); fillStroke(ctx, '#8a5a3a', 5);
  rrect(ctx, x - 30, y + h + 18, w + 60, 26, 6); fillStroke(ctx, '#ffffff', 5);
}
function drawKitchen(ctx, cam, t, o = {}) {
  const fy = o.floor || 900;
  applyCam(ctx, cam, 1);
  ctx.fillStyle = KIT_WALL; ctx.fillRect(-1600, -2600, 4300, fy + 2600);
  ctx.fillStyle = 'rgba(255,255,255,.2)'; for (let x = -1600; x < 2700; x += 130) ctx.fillRect(x, -2600, 52, fy + 2600);
  drawWindow(ctx, 560, fy - 640, 300, 270, t, o.siren || 0);
  // clock
  circle(ctx, 330, fy - 560, 62); fillStroke(ctx, '#fff', 7); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, 330 + Math.cos(a) * 48, fy - 560 + Math.sin(a) * 48, 330 + Math.cos(a) * 54, fy - 560 + Math.sin(a) * 54, 4); }
  line(ctx, 330, fy - 560, 330 + Math.sin(t * .4) * 30, fy - 560 - Math.cos(t * .4) * 30, 7); line(ctx, 330, fy - 560, 330 + Math.sin(t * 4) * 42, fy - 560 - Math.cos(t * 4) * 42, 4, '#e0453a');
  // upper cabinets
  for (let i = 0; i < 2; i++) { rrect(ctx, -160 + i * 190, fy - 760, 180, 250, 10); fillStroke(ctx, KIT_TEAL, 6); circle(ctx, -160 + i * 190 + (i ? 26 : 154), fy - 560, 10); fillStroke(ctx, '#ffd36e', 4); }
  // counter + base cabinets + sink
  rrect(ctx, -160, fy - 290, 560, 290, 6); fillStroke(ctx, KIT_TEAL, 6);
  for (let i = 0; i < 3; i++) { rrect(ctx, -140 + i * 180, fy - 250, 160, 220, 8); fillStroke(ctx, '#38c4b1', 5); rrect(ctx, -140 + i * 180 + 60, fy - 210, 40, 12, 6); fillStroke(ctx, '#ffd36e', 3); }
  rrect(ctx, -190, fy - 320, 620, 40, 10); fillStroke(ctx, '#f4f4f2', 6);
  ctx.beginPath(); ctx.moveTo(220, fy - 320); ctx.lineTo(220, fy - 400); ctx.quadraticCurveTo(220, fy - 440, 270, fy - 440); ctx.lineTo(300, fy - 440); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#cfd6dc'; ctx.stroke();
  // fridge
  rrect(ctx, 900, fy - 680, 320, 680, 26); fillStroke(ctx, '#eaf4f8', 6);
  line(ctx, 900, fy - 440, 1220, fy - 440, 6); rrect(ctx, 925, fy - 600, 18, 120, 9); fillStroke(ctx, '#9fb3bf', 4); rrect(ctx, 925, fy - 400, 18, 160, 9); fillStroke(ctx, '#9fb3bf', 4);
  star5(ctx, 1010, fy - 560, 22, .2, '#ffe14d'); circle(ctx, 1060, fy - 520, 16); fillStroke(ctx, '#e0453a', 4);
  ctx.fillStyle = 'rgba(30,40,60,.08)'; ctx.fillRect(1100, fy - 680, 120, 680);
  // baseboard
  ctx.fillStyle = '#fff'; ctx.fillRect(-1600, fy - 30, 4300, 30); line(ctx, -1600, fy - 30, 2700, fy - 30, 4);
  tileFloor(ctx, fy, 540);
  if (o.siren > 0) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(700, 400, 50, 700, 500, 1300); const c = sirenColor(t);
    g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = o.siren * .35; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
}
// hallway with the front door, hinge on the left
function drawHall(ctx, cam, t, open, o = {}) {
  const fy = 1180, dx = 330, dw = 420, dt = 360;
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#8fd0f5'; ctx.fillRect(-1600, -2600, 4300, fy + 2600);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (let y = 120; y < fy; y += 120) ctx.fillRect(-1600, y, 4300, 14);
  // outside through the door
  ctx.save(); rrect(ctx, dx, dt, dw, fy - dt, 0); ctx.clip();
  const g = ctx.createLinearGradient(0, dt, 0, fy); g.addColorStop(0, '#3ea6ee'); g.addColorStop(1, '#d4f1ff'); ctx.fillStyle = g; ctx.fillRect(dx, dt, dw, fy - dt);
  drawSun(ctx, dx + 320, dt + 110, 40, t, .8); drawCloud(ctx, dx + 120, dt + 160, 50, 4);
  ellipse(ctx, dx + dw / 2, fy + 40, dw, 180); fillStroke(ctx, '#5cc063', 6);
  circle(ctx, dx + 60, fy - 210, 70); fillStroke(ctx, '#3f9e4c', 6); circle(ctx, dx + 360, fy - 170, 55); fillStroke(ctx, '#4fae5c', 6);
  if (o.inside) o.inside(ctx);
  ctx.restore();
  // frame
  rrect(ctx, dx - 30, dt - 30, dw + 60, fy - dt + 30, 8); ctx.lineWidth = 36; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, dx, dt, dw, fy - dt, 2); fillStroke(ctx, null, 6);
  // wooden floor
  ctx.fillStyle = '#c98a52'; ctx.fillRect(-1600, fy, 4300, 1800);
  for (let i = 0; i < 30; i++) { const bx = -1600 + i * 160; line(ctx, 540 + (bx - 540) * .15, fy, bx, 2600, 4, '#9a5f30'); }
  ctx.fillStyle = 'rgba(60,30,10,.25)'; ctx.fillRect(-1600, fy, 4300, 14);
  // doormat
  ellipse(ctx, dx + dw / 2, fy + 90, 260, 46); fillStroke(ctx, '#d94a3d', 6);
  // the door leaf swings in toward the camera
  const a = open * 1.35, wv = dw * Math.cos(a), grow = Math.sin(a) * 120;
  if (wv > 4) {
    path(ctx, [[dx, dt], [dx + wv, dt - grow * .5], [dx + wv, fy + grow * .7], [dx, fy]]); fillStroke(ctx, '#d8473b', 6);
    ctx.save(); path(ctx, [[dx, dt], [dx + wv, dt - grow * .5], [dx + wv, fy + grow * .7], [dx, fy]]); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(dx + wv * .12, dt, wv * .2, fy - dt + grow);
    ctx.restore();
    circle(ctx, dx + wv * .85, (dt + fy) / 2 + grow * .1, 14); fillStroke(ctx, '#ffd23a', 4);
  }
  // coat hook + plant
  line(ctx, 880, 560, 980, 560, 10, '#8a5a3a'); ellipse(ctx, 930, 700, 60, 130); fillStroke(ctx, '#e8c04a', 6);
  rrect(ctx, 100, fy - 150, 130, 150, 14); fillStroke(ctx, '#e0703a', 6);
  for (let i = 0; i < 5; i++) { ellipse(ctx, 165 + (i - 2) * 34, fy - 210 - Math.abs(i - 2) * -20, 26, 70, (i - 2) * .35); fillStroke(ctx, '#4fae5c', 5); }
}

// ---------- props ----------
function drawApple(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(0, -r * .7); ctx.bezierCurveTo(r * 1.1, -r * 1.2, r * 1.3, r * .7, 0, r); ctx.bezierCurveTo(-r * 1.3, r * .7, -r * 1.1, -r * 1.2, 0, -r * .7);
  fillStroke(ctx, '#e8352e', r * .12);
  ellipse(ctx, -r * .4, -r * .25, r * .18, r * .3, .4); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
  line(ctx, 0, -r * .7, r * .1, -r * 1.1, r * .12);
  ellipse(ctx, r * .35, -r * 1.0, r * .28, r * .13, -.5); fillStroke(ctx, '#4fae5c', r * .08);
  ctx.restore();
}
function drawBag(ctx, x, y, s, rot = 0, apples = 3) {
  // x,y = bottom centre; s = height in px
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 200, s / 200);
  // baguette + apples peeking out
  ctx.save(); ctx.translate(40, -200); ctx.rotate(.35); rrect(ctx, -18, -90, 36, 130, 18); fillStroke(ctx, '#e8b35a', 6); for (let i = 0; i < 3; i++) line(ctx, -10, -70 + i * 30, 10, -60 + i * 30, 5); ctx.restore();
  for (let i = 0; i < apples; i++) drawApple(ctx, -50 + i * 35, -190 - (i % 2) * 15, 30, i * .4);
  ctx.beginPath(); ctx.moveTo(-85, -200); ctx.lineTo(85, -200); ctx.lineTo(95, 0); ctx.lineTo(-95, 0); ctx.closePath(); fillStroke(ctx, '#c9935a', 7);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-85, -200); ctx.lineTo(85, -200); ctx.lineTo(95, 0); ctx.lineTo(-95, 0); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(80,40,10,.18)'; ctx.fillRect(30, -210, 80, 220); ctx.fillStyle = '#b07a45'; ctx.fillRect(-100, -200, 200, 18); ctx.restore();
  ctx.restore();
}
function drawGlass(ctx, x, y, s, tipped = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tipped * Math.PI / 2); ctx.scale(s / 100, s / 100);
  ctx.beginPath(); ctx.moveTo(-32, -100); ctx.lineTo(32, -100); ctx.lineTo(25, 0); ctx.lineTo(-25, 0); ctx.closePath();
  ctx.fillStyle = 'rgba(210,240,255,.85)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, -18, -85, -14, -15, 6, 'rgba(255,255,255,.9)');
  ctx.restore();
}
function drawPuddle(ctx, x, y, rx, ry) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.moveTo(x + rx * .9, y + ry * .4); ctx.ellipse(x + rx * .7, y + ry * .5, rx * .4, ry * .5, 0, 0, TAU);
  ctx.fillStyle = 'rgba(90,180,240,.75)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(40,110,180,.7)'; ctx.stroke();
  ellipse(ctx, x - rx * .3, y - ry * .3, rx * .25, ry * .2); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
}
function drawNote(ctx, x, y, s, a = 1, rot = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
  ellipse(ctx, 0, 0, s * .32, s * .24, -.4); ctx.fillStyle = INK; ctx.fill(); line(ctx, s * .28, -s * .05, s * .28, -s, s * .09);
  ctx.beginPath(); ctx.moveTo(s * .28, -s); ctx.quadraticCurveTo(s * .7, -s * .8, s * .55, -s * .45); ctx.lineWidth = s * .09; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
function heart(ctx, x, y, r, col = '#ff4d6d', a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x, y + r * .9);
  ctx.bezierCurveTo(x - r * 1.6, y - r * .1, x - r * .6, y - r * 1.3, x, y - r * .4); ctx.bezierCurveTo(x + r * .6, y - r * 1.3, x + r * 1.6, y - r * .1, x, y + r * .9);
  fillStroke(ctx, col, r * .14); ellipse(ctx, x - r * .45, y - r * .45, r * .2, r * .12, -.6); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); ctx.restore();
}
function badge(ctx, x, y, r, kind, a = 1) {
  if (a <= 0 || r <= 1) return; ctx.save(); ctx.globalAlpha = a;
  circle(ctx, x, y, r); fillStroke(ctx, kind === 'check' ? '#3fb35b' : '#e8352e', r * .12);
  ctx.lineWidth = r * .2; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (kind === 'check') { ctx.moveTo(x - r * .45, y); ctx.lineTo(x - r * .1, y + r * .35); ctx.lineTo(x + r * .5, y - r * .35); }
  else { ctx.moveTo(x - r * .38, y - r * .38); ctx.lineTo(x + r * .38, y + r * .38); ctx.moveTo(x + r * .38, y - r * .38); ctx.lineTo(x - r * .38, y + r * .38); }
  ctx.stroke(); ctx.restore();
}
function label(ctx, str, x, y, size, fill, a = 1, txt = '#fff') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size * 1.1;
  rrect(ctx, x - w / 2, y - size * .85, w, size * 1.7, size * .85); fillStroke(ctx, fill, size * .1);
  text(ctx, str, x, y + size * .04, size, txt); ctx.restore();
}
function shoutBubble(ctx, x, y, r, str, a = 1, tail) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  if (tail) { path(ctx, [[x - r * .25, y + r * .5], [tail[0], tail[1]], [x + r * .2, y + r * .6]]); fillStroke(ctx, '#fff', r * .07); }
  burst(ctx, x, y, r, 12, '#ffffff', 9, .78); text(ctx, str, x, y + 4, r * .42, INK); ctx.restore();
}
function timerRing(ctx, x, y, r, p, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  circle(ctx, x, y, r); fillStroke(ctx, '#ffffff', r * .08);
  ctx.beginPath(); ctx.arc(x, y, r * .78, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); ctx.lineWidth = r * .22; ctx.strokeStyle = '#2f7fe0'; ctx.lineCap = 'round'; ctx.stroke();
  text(ctx, String(Math.max(0, Math.ceil(10 * (1 - p)))), x, y + r * .04, r * .7, INK);
  ctx.restore();
}
function curvedArrow(ctx, x, y, r, a0, a1, col = '#2f7fe0', a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.lineWidth = r * .14; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = r * .08; ctx.strokeStyle = col; ctx.stroke();
  const ex = x + Math.cos(a1) * r, ey = y + Math.sin(a1) * r, ta = a1 + Math.PI / 2 * Math.sign(a1 - a0);
  path(ctx, [[ex + Math.cos(ta) * r * .28, ey + Math.sin(ta) * r * .28], [ex + Math.cos(ta + 2.3) * r * .2, ey + Math.sin(ta + 2.3) * r * .2], [ex + Math.cos(ta - 2.3) * r * .2, ey + Math.sin(ta - 2.3) * r * .2]]); fillStroke(ctx, col, r * .05);
  ctx.restore();
}
function bookmark(ctx, x, y, s, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s / 100, s / 100);
  path(ctx, [[-40, -60], [40, -60], [40, 60], [0, 30], [-40, 60]]); fillStroke(ctx, '#ffd23a', 7);
  ctx.restore();
}
// phone held in a big ink hand. st: { digits, mode: 'dial'|'call', press, speaker, t }
function drawPhone(ctx, cx, cy, w, st) {
  const h = w * 2.05, x = cx - w / 2, y = cy - h / 2, t = st.t || 0;
  // sound waves when on speaker
  if (st.speaker > 0) for (let i = 0; i < 3; i++) { const k = ((t * 1.6 + i / 3) % 1); ctx.save(); ctx.globalAlpha = st.speaker * (1 - k); for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(cx, y + h * .82, w * (.6 + k * .5), s < 0 ? Math.PI * .8 : -Math.PI * .2, s < 0 ? Math.PI * 1.2 : Math.PI * .2); ctx.lineWidth = 14; ctx.strokeStyle = '#2f7fe0'; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore(); }
  rrect(ctx, x, y, w, h, w * .14); fillStroke(ctx, '#23232b', 8);
  const sx = x + w * .06, sy = y + w * .1, sw = w * .88, sh = h - w * .2;
  rrect(ctx, sx, sy, sw, sh, w * .09); ctx.fillStyle = '#f4f7ff'; ctx.fill();
  rrect(ctx, cx - w * .14, sy + w * .03, w * .28, w * .06, w * .03); ctx.fillStyle = '#23232b'; ctx.fill();
  if (st.mode === 'dial') {
    text(ctx, st.digits || '', cx, sy + sh * .16, st.digits ? fitSize(ctx, st.digits, w * .2, sw * .9) : w * .2, INK);
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    keys.forEach((k, i) => { const kx = cx + ((i % 3) - 1) * w * .26, ky = sy + sh * .33 + Math.floor(i / 4 * 4 / 3 * 0 + i / 3) * sh * .12; const on = st.press === k;
      circle(ctx, kx, ky, w * .1); fillStroke(ctx, on ? '#2f7fe0' : '#e3e8f2', 4); text(ctx, k, kx, ky + 2, w * .085, on ? '#fff' : INK); });
    circle(ctx, cx, sy + sh * .87, w * .1); fillStroke(ctx, '#3fb35b', 5);
  } else {
    circle(ctx, cx, sy + sh * .2, w * .16); fillStroke(ctx, '#e8352e', 6);
    rrect(ctx, cx - w * .035, sy + sh * .2 - w * .1, w * .07, w * .2, 4); ctx.fillStyle = '#fff'; ctx.fill(); rrect(ctx, cx - w * .1, sy + sh * .2 - w * .035, w * .2, w * .07, 4); ctx.fill();
    const nm = st.digits || '911'; text(ctx, nm, cx, sy + sh * .4, fitSize(ctx, nm, w * .2, sw * .9), INK);
    const dots = '.'.repeat(1 + Math.floor(t * 3) % 3);
    text(ctx, 'calling' + dots, cx, sy + sh * .5, w * .075, '#55607a', null, 0, 'Poppins', 700);
    const sp = st.speaker || 0;
    circle(ctx, cx - w * .22, sy + sh * .72, w * .11 * (1 + .25 * Math.sin(clamp(sp) * Math.PI))); fillStroke(ctx, sp > .5 ? '#2f7fe0' : '#e3e8f2', 5);
    // speaker icon
    ctx.save(); ctx.translate(cx - w * .22, sy + sh * .72); const c = sp > .5 ? '#fff' : INK; ctx.fillStyle = c; ctx.strokeStyle = c;
    path(ctx, [[-w * .05, -w * .025], [-w * .02, -w * .025], [w * .02, -w * .055], [w * .02, w * .055], [-w * .02, w * .025], [-w * .05, w * .025]]); ctx.fill();
    ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(w * .03, 0, w * .04, -.8, .8); ctx.stroke(); ctx.restore();
    text(ctx, 'speaker', cx - w * .22, sy + sh * .8, w * .05, '#55607a');
    circle(ctx, cx + w * .22, sy + sh * .72, w * .11); fillStroke(ctx, '#e8352e', 5);
    line(ctx, cx + w * .16, sy + sh * .72, cx + w * .28, sy + sh * .72, 9, '#fff');
  }
  // stick arms come up from below; round ink hands grip the sides
  for (const sd of [-1, 1]) {
    const hx = cx + sd * (w * .5 + 6), hy = y + h * .7;
    ctx.beginPath(); ctx.moveTo(cx + sd * w * .95, y + h * 1.5); ctx.lineTo(cx + sd * w * .8, y + h * .95); ctx.lineTo(hx, hy);
    ctx.lineWidth = w * .07; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    circle(ctx, hx, hy, w * .075); ctx.fillStyle = INK; ctx.fill();
  }
}
function endCard(ctx) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a57c8'); g.addColorStop(1, '#173a8f'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
