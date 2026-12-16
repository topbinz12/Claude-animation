// ---------- Season 3 covers: big scared face + 1-3 words + red burst (Cover style note) ----------
// thumb.html sets window.COVER = { scene(ctx) -> draws a full 1080x1920 frame, wideScene(ctx) (same, centred for the 16:9 band), inset(ctx, x, y, r), words: 'TOOTH\nOUT!', emoji, burst: '#e8352e',
//   ty (tall words y), crop: { x, y, w } (16:9 part of the tall frame used for the wide thumb), side: 'right'|'left' (wide words) }
function bigWords(ctx, x, y, maxW, str, emoji, col = '#e8352e', maxSize = 190) {
  const lines = str.split('\n'), size = Math.min(maxSize, ...lines.map(s => fitSize(ctx, s, maxSize, maxW * .78)));
  const h = size * (1.08 * lines.length + .55), w = Math.min(maxW, Math.max(...lines.map(s => { ctx.font = `700 ${size}px Poppins`; return ctx.measureText(s).width; })) + size * 1.3);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.05);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 12; ctx.scale(w / 2, h / 1.2);
  const R = rng(9), pts = []; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU, rr = i % 2 ? .86 + R() * .05 : 1.04 + R() * .1; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  path(ctx, pts); ctx.fillStyle = col; ctx.fill(); ctx.shadowColor = 'transparent'; path(ctx, pts); ctx.lineWidth = .035; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  lines.forEach((s, i) => { const yy = (i - (lines.length - 1) / 2) * size * 1.04 + size * .06; text(ctx, s, 0, yy, size, '#ffffff', INK, size * .2); text(ctx, s, 0, yy, size, '#ffffff'); });
  if (emoji) text(ctx, emoji, w * .46, -h * .42, size * .9, INK, null, 0, 'Poppins', 400);
  ctx.restore();
}
function coverGrade(ctx, w, h) { const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .35, w / 2, h / 2, Math.max(w, h) * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,5,30,.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
async function makeCovers() {
  await document.fonts.load('700 80px Poppins'); await document.fonts.ready;
  const CV = window.COVER, tall = document.getElementById('tall').getContext('2d'), wide = document.getElementById('wide').getContext('2d');
  const off = document.createElement('canvas'); off.width = 1080; off.height = 1920; const o = off.getContext('2d');
  CV.scene(o);
  tall.drawImage(off, 0, 0); coverGrade(tall, 1080, 1920);
  bigWords(tall, 540, CV.ty || 330, 1000, CV.words, CV.emoji, CV.burst);
  if (CV.inset) { tall.save(); CV.inset(tall, CV.ix || 850, CV.iy || 1250, CV.ir || 175); tall.restore(); }
  // wide: wideScene draws a full frame centred on the subject; its middle 16:9 band becomes the thumb
  let src = off, cr = CV.crop || { x: 0, y: 420, w: 1080 };
  if (CV.wideScene) { src = document.createElement('canvas'); src.width = 1080; src.height = 1920; CV.wideScene(src.getContext('2d')); cr = { x: 0, y: 656, w: 1080 }; }
  wide.drawImage(src, cr.x, cr.y, cr.w, cr.w * 9 / 16, 0, 0, 1280, 720); coverGrade(wide, 1280, 720);
  const right = (CV.side || 'right') === 'right';
  bigWords(wide, right ? 920 : 360, CV.wy || 330, 660, CV.words, CV.emoji, CV.burst, 150);
  if (CV.inset) { wide.save(); CV.inset(wide, right ? 1010 : 270, 590, 105); wide.restore(); }
  window.DONE = true;
}
// round inset (white ring) with a drawing inside: draw(ctx) in a -1..1 box scaled to r
function insetCircle(ctx, x, y, r, draw, bg = '#2b2f5e') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(.06); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
  circle(ctx, 0, 0, r); ctx.fillStyle = '#fff'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); circle(ctx, 0, 0, r * .9); ctx.clip(); ctx.fillStyle = bg; ctx.fillRect(-r, -r, r * 2, r * 2); draw(ctx, r * .9); ctx.restore();
  circle(ctx, 0, 0, r); ctx.lineWidth = r * .05; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, 0, 0, r * .9); ctx.lineWidth = r * .03; ctx.stroke(); ctx.restore();
}
