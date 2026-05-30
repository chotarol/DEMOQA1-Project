const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://demoqa.com/alertsWindows', { waitUntil: 'networkidle' });
  await page.waitForTimeout(5000);
  const candidates = await page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6, div, span'));
    return elements.slice(0, 120).map(el => ({
      tag: el.tagName,
      class: el.className || null,
      id: el.id || null,
      text: el.textContent && el.textContent.trim().slice(0, 120)
    })).filter(item => item.text && item.text.length > 0);
  });
  console.log(JSON.stringify(candidates, null, 2));
  await browser.close();
})();
