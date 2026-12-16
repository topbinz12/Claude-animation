// node listing.js  ->  out/<product>/ etsy-main-2000x1600.jpg, cover-1280x720.jpg, thumbnail-1000x1000.jpg
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2100, height: 1700 } });
  await p.goto('file://' + path.join(__dirname, 'listing.html')); await p.waitForFunction(() => window.DONE);
  for (const k of ['outdoor', 'home', 'sitter', 'bundle']) { const d = path.join(__dirname, 'out', k); fs.mkdirSync(d, { recursive: true });
    for (const [id, name] of [['etsy', 'etsy-main-2000x1600.jpg'], ['cover', 'cover-1280x720.jpg'], ['thumb', 'thumbnail-1000x1000.jpg']]) await (await p.$(`#${k}-${id}`)).screenshot({ path: path.join(d, name), type: 'jpeg', quality: 90 }); }
  await b.close(); })();
