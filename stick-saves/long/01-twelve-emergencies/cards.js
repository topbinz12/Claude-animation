const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('console', m.text()));
  await p.goto('file://' + path.join(__dirname, 'cards.html')); await p.waitForFunction(() => window.READY, null, { timeout: 20000 });
  fs.mkdirSync(path.join(__dirname, 'cards'), { recursive: true });
  const jobs = [['intro'], ['recap_intro'], ['outro']]; for (let i = 0; i < 12; i++) jobs.push(['title', i], ['panel', i], ['recap', i]);
  for (const [n, i] of jobs) { const d = await p.evaluate(([n, i]) => drawCard(n, i), [n, i]); fs.writeFileSync(path.join(__dirname, 'cards', i == null ? `${n}.png` : `${n}_${String(i).padStart(2, '0')}.png`), Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); console.log('cards', jobs.length); })();
