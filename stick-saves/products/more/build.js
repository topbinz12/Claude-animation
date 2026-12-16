// node build.js [product]  ->  out/<product>/ PDFs (letter + A4) and PNG page previews
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const NAMES = { outdoor: 'stick-saves-outdoor-travel-first-aid', home: 'stick-saves-home-hazards', sitter: 'stick-saves-babysitter-emergency-sheet' };
(async () => {
  const only = process.argv[2]; const b = await chromium.launch();
  for (const prod of Object.keys(NAMES)) { if (only && only !== prod) continue;
    const out = path.join(__dirname, 'out', prod); fs.mkdirSync(out, { recursive: true });
    for (const size of ['letter', 'a4']) {
      const p = await b.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
      p.on('console', m => { if (m.text().startsWith('OVERFLOW') || m.text().includes('ERR')) console.log(prod, size, m.text()); }); p.on('pageerror', e => console.log('ERR', e.message));
      await p.goto('file://' + path.join(__dirname, 'poster.html') + `?size=${size}&product=${prod}`);
      await p.waitForFunction(() => window.DONE, null, { timeout: 20000 });
      const name = `${NAMES[prod]}-${size === 'a4' ? 'A4' : 'US-letter'}`;
      await p.pdf({ path: path.join(out, name + '.pdf'), format: size === 'a4' ? 'A4' : 'Letter', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
      if (size === 'letter') { const pages = await p.$$('.page'); for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: path.join(out, `preview-p${i + 1}.png`) }); }
      await p.close(); console.log('made', name);
    }
  }
  await b.close();
})();
