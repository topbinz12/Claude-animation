// node build.js [store-link]  ->  PDFs (letter + A4, full + free) and PNG previews in out/
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const store = process.argv[2] || ''; const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const ver of ['full', 'free']) for (const size of ['letter', 'a4']) {
    const p = await b.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
    p.on('console', m => { if (m.text().startsWith('OVERFLOW') || m.text().includes('ERR')) console.log(ver, size, m.text()); }); p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('file://' + path.join(__dirname, 'sheet.html') + `?size=${size}&ver=${ver}` + (store ? '&store=' + encodeURIComponent(store) : ''));
    await p.waitForFunction(() => window.DONE, null, { timeout: 20000 });
    const name = `stick-saves-emergency-cheat-sheet-${ver === 'free' ? 'FREE-' : ''}${size === 'a4' ? 'A4' : 'US-letter'}`;
    await p.pdf({ path: path.join(out, name + '.pdf'), format: size === 'a4' ? 'A4' : 'Letter', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    if (size === 'letter') { const pages = await p.$$('.page'); for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: path.join(out, `preview-${ver}-p${i + 1}.png`) }); }
    await p.close(); console.log('made', name);
  }
  await b.close();
})();
