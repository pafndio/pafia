// Génère assets/CV_Papa_FALL_FR.pdf et assets/CV_Papa_FALL_EN.pdf à partir de cv/print.html.
// Usage : node cv/build-pdf.js   (nécessite Playwright et Chromium)
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage();
  for (const lang of ['fr', 'en']) {
    await page.goto('file://' + path.join(__dirname, 'print.html') + '?lang=' + lang, { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-ready="1"]');
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(__dirname, '..', 'assets', 'CV_Papa_FALL_' + lang.toUpperCase() + '.pdf');
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log('écrit', out);
  }
  await browser.close();
})();
