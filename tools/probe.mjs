// node tools/probe.mjs <width> "<js expression>"
import { chromium } from 'playwright-core';
const W = Number(process.argv[2]); const expr = process.argv[3];
const b = await chromium.launch({ channel: 'chrome', headless: true });
const p = await (await b.newContext({ viewport: { width: W, height: W < 768 ? 844 : 900 }, isMobile: W < 768, hasTouch: W < 768 })).newPage();
await p.goto(process.env.URL || 'http://localhost:8880/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
console.log(JSON.stringify(await p.evaluate(expr), null, 1));
await b.close();
