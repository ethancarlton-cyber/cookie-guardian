// Captures landing page + privacy page screenshots at desktop/tablet/mobile
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const outDir = path.resolve(__dirname, 'review-screenshots');
  fs.mkdirSync(outDir, { recursive: true });

  const pages = [
    { name: 'index', url: 'file:///' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/') },
    { name: 'privacy', url: 'file:///' + path.resolve(__dirname, 'PRIVACY.html').replace(/\\/g, '/') },
  ];

  const viewports = [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 390, height: 844 },
  ];

  const browser = await chromium.launch({ headless: true });

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const p of pages) {
      await page.goto(p.url);
      await page.waitForLoadState('networkidle');
      await page.waitForFunction(() => document.fonts.ready);
      await page.waitForTimeout(500);

      // Viewport (above-fold)
      await page.screenshot({
        path: path.join(outDir, `${p.name}-${vp.name}-fold.png`),
      });

      // Full page
      await page.screenshot({
        path: path.join(outDir, `${p.name}-${vp.name}-full.png`),
        fullPage: true,
      });

      console.log(`${p.name} @ ${vp.name} (${vp.width}x${vp.height}) captured`);
    }
    await context.close();
  }

  await browser.close();
  console.log('\nAll screenshots in ' + outDir);
})();
