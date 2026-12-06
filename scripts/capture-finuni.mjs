import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../public/projects/elk');
fs.mkdirSync(outDir, { recursive: true });

const targets = [
  {
    name: 'finuni-login',
    file: 'login.png',
    url: 'https://lk.fa.ru/elk',
    waitMs: 3500,
    localeCookie: true,
  },
  {
    name: 'finpay',
    file: 'admin.png',
    url: 'https://asr-finpay.fa.ru',
    waitMs: 4000,
  },
];

const browser = await chromium.launch({
  headless: true,
  channel: 'chrome',
  args: ['--disable-blink-features=AutomationControlled'],
});

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  locale: 'ru-RU',
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
});

for (const target of targets) {
  const page = await context.newPage();
  console.log('open', target.url);
  try {
    await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(target.waitMs);

    // Prefer Russian Keycloak theme if redirected to auth
    if (page.url().includes('auth.fa.ru') && !page.url().includes('kc_locale=ru')) {
      const withLocale = page.url().includes('?')
        ? `${page.url()}&kc_locale=ru`
        : `${page.url()}?kc_locale=ru`;
      await page.goto(withLocale, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(2000);
    }

    const out = path.join(outDir, target.file);
    await page.screenshot({ path: out, type: 'png' });
    console.log('saved', out, 'url=', page.url(), 'title=', await page.title());
  } catch (error) {
    console.error('failed', target.name, error.message);
  } finally {
    await page.close();
  }
}

await browser.close();
console.log('done');
