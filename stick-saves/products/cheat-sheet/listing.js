const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2100, height: 1700 } });
  await p.goto('file://' + path.join(__dirname, 'listing.html')); await p.waitForFunction(() => window.DONE);
  for (const [id, name] of [['etsy', 'listing-main-2000x1600.jpg'], ['cover', 'gumroad-cover-1280x720.jpg'], ['coverfree', 'gumroad-cover-FREE-1280x720.jpg'], ['thumb', 'thumbnail-1000x1000.jpg']]) await (await p.$('#' + id)).screenshot({ path: path.join(__dirname, 'out', name), type: 'jpeg', quality: 90 });
  await b.close(); })();
