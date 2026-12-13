const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const [wideOut, tallOut] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'web/thumb.html')); await p.waitForFunction(() => window.DONE);
  for (const [id, out] of [['wide', wideOut], ['tall', tallOut]]) { const d = await p.evaluate(id => document.getElementById(id).toDataURL('image/jpeg', .92), id); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close();
})();
