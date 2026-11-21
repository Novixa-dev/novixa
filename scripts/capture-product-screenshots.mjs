/**
 * Captures real screenshots of Novixa's public product demos for the product
 * pages. Replaces scripts/generate-product-images.js, which rendered invented
 * HTML "dashboards" — a fake product UI presented as the real one.
 *
 * Only products with a public build are captured. Everything shown is the
 * demo exactly as a visitor sees it, with its synthetic data.
 *
 *   node scripts/capture-product-screenshots.mjs
 *
 * Writes public/images/products/screens/<name>.jpg. Re-run after a demo
 * changes, review the images, and commit them.
 */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../public/images/products/screens/', import.meta.url));

export const SHOTS = [
  { name: 'aqar-demo', url: 'https://aqar-demo.novixa.dev/' },
  { name: 'aqar-demo2', url: 'https://aqar-demo2.novixa.dev/' },
  { name: 'restaurant-pizza-demo', url: 'https://pizza-demo.novixa.dev/' },
  { name: 'muhajim', url: 'https://muhajim.novixa.dev/' },
];

const VIEWPORT = { width: 1440, height: 900 };

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({
      viewport: VIEWPORT,
      deviceScaleFactor: 1,
      locale: 'ar',
      // Demos are noindex; identify the capture honestly.
      userAgent: 'NovixaScreenshotBot/1.0 (+https://novixa.dev)',
      reducedMotion: 'reduce',
    });
    for (const shot of SHOTS) {
      const page = await context.newPage();
      await page.goto(shot.url, { waitUntil: 'networkidle', timeout: 60_000 });
      // Let fonts and above-the-fold images settle.
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1500);
      const path = `${OUT}${shot.name}.jpg`;
      await page.screenshot({ path, type: 'jpeg', quality: 78 });
      console.log(`captured ${shot.url} -> ${path}`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
