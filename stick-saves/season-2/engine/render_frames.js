// node render_frames.js outDir from to  -> writes frame JPEGs f00000.jpg ...
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const [web, dir, from, to] = [process.argv[2], process.argv[3], +process.argv[4], +process.argv[5]];
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(web, 'index.html'));
  await p.evaluate(async () => { await document.fonts.load('700 70px Poppins'); await document.fonts.load('400 40px Lora'); await document.fonts.ready; });
  const N = await p.evaluate(() => TOTAL_FRAMES); const end = Math.min(to, N); const t0 = Date.now();
  for (let f = from; f < end; f++) {
    const out = path.join(dir, `f${String(f).padStart(5, '0')}.jpg`); if (fs.existsSync(out)) continue;
    const d = await p.evaluate(f => { renderFrame(f); return grab(.95); }, f);
    fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64'));
    if ((f - from) % 50 === 0) console.log(from, 'frame', f, ((Date.now() - t0) / (f - from + 1) / 1000).toFixed(2), 's/frame');
  }
  await b.close(); console.log('done', from, end, 'of', N);
})();
