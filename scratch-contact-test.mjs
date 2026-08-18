import { chromium } from 'playwright';
const outDir = 'C:/Users/User/AppData/Local/Temp/claude/d--medcollage/6cb728c1-1ba7-47e0-815b-8808f9c3cb1c/scratchpad';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`); });

await page.goto('http://localhost:5173/contact', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);

await page.fill('input[name="name"]', 'Азиз Каримов');
await page.fill('input[name="phone"]', '+992 900 00 00 00');
await page.fill('input[name="email"]', 'aziz.karimov@example.com');
await page.fill('input[name="subject"]', 'Вопрос по поступлению на специальность "Стоматология"');
await page.fill('textarea[name="message"]', 'Здравствуйте! Хочу узнать какие документы нужны для поступления на специальность стоматология в этом году.');

await page.click('button[type="submit"]');
await page.waitForTimeout(2000);
await page.screenshot({ path: `${outDir}/contact_after_submit.png`, fullPage: true });

console.log('ERRORS:', errors.join('\n') || '(none)');
await browser.close();
