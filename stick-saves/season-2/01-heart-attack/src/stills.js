// node stills.js out.jpg t1 t2 ... -> contact sheet of frames at those times
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const [out, ...ts] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.goto('file://' + path.resolve(__dirname, 'web/index.html')); await p.evaluate(async () => { await document.fonts.load('700 70px Poppins'); await document.fonts.load('400 40px Lora'); await document.fonts.ready; });
  const imgs = [];
  for (const t of ts) { const d = await p.evaluate(t => { renderFrame(Math.round(t * 30)); return grab(.9); }, +t); imgs.push(d); }
  const html = `<body style="margin:0;background:#111;display:flex;flex-wrap:wrap;width:${360 * Math.min(4, imgs.length)}px">` + imgs.map((d, i) => `<div style="position:relative"><img src="${d}" width=360><span style="position:absolute;left:8px;top:6px;color:#fff;font:bold 22px sans-serif;text-shadow:0 0 4px #000">${ts[i]}s</span></div>`).join('') + '</body>';
  const q = await b.newPage({ viewport: { width: 360 * Math.min(4, imgs.length), height: 640 * Math.ceil(imgs.length / 4) }, deviceScaleFactor: 1 }); await q.setContent(html); await q.waitForTimeout(300);
  await q.screenshot({ path: out, type: 'jpeg', quality: 88, fullPage: true }); await b.close();
})();
