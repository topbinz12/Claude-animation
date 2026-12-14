// Renders the 16:9 YouTube thumbnail for the compilation -> thumbnail-16x9.jpg (1280x720) via cards.html's thumb()
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'cards.html')); await p.waitForFunction(() => window.READY, null, { timeout: 20000 });
  const d = await p.evaluate(() => drawCard('thumb')); const png = path.join(__dirname, 'build', 'thumb.png'); fs.mkdirSync(path.dirname(png), { recursive: true });
  fs.writeFileSync(png, Buffer.from(d.split(',')[1], 'base64')); await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', path.join(__dirname, 'thumbnail-16x9.jpg')]); console.log('thumb ok'); })();
