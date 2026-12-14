// Скриншоты секций: node tools/shot.mjs [width] [url]
// Пишет в .shots/<w>-NN-<name>.jpg; в консоль — ошибки страницы и горизонтальный overflow.
// ONLY=hero,menu — снять только эти кадры. RM=1 — prefers-reduced-motion.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const W = Number(process.argv[2] || 1440);
const URL = process.argv[3] || 'http://localhost:8880/';
const H = W < 768 ? 844 : 900;
const OUT = path.resolve(import.meta.dirname, '..', '.shots');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--disable-renderer-backgrounding'] });
const ctx = await browser.newContext({
  viewport: { width: W, height: H },
  deviceScaleFactor: 1,
  isMobile: W < 768,
  hasTouch: W < 768,
  reducedMotion: process.env.RM ? 'reduce' : 'no-preference',
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => m.type() === 'error' && errors.push('console: ' + m.text()));
await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

const go = async (sel, frac = 0, off = 0) => {
  await page.evaluate(({ sel, frac, off }) => {
    const el = document.querySelector(sel);
    const host = el.closest('.pin-spacer') || el;
    const r = host.getBoundingClientRect();
    const y = r.top + scrollY + (r.height - innerHeight) * frac + off;
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
    else scrollTo(0, y);
  }, { sel, frac, off });
  await page.waitForTimeout(1500);
};

const plan = [
  ['hero', '#top', 0],
  ['bowl-0', '#v-miske', 0.02],
  ['bowl-1', '#v-miske', 0.25],
  ['bowl-2', '#v-miske', 0.6],
  ['bowl-3', '#v-miske', 0.99],
  ['scale', '#scale-title', 0, -80],
  ['scale2', '#scale-title', 0, 500],
  ['menu', '#menu', 0, 0],
  ['menu2', '#menu', 0, 600],
  ['sauce', '#sauce-title', 0, -120],
  ['drinks', '#drinks-title', 0, -100],
  ['drinks2', '#drinks-title', 0, 400],
  ['halls', '#zaly', 0, 0],
  ['halls2', '#zaly', 0, 400],
  ['guests', '#kompaniya', 0, 0],
  ['guests2', '#kompaniya', 0, 700],
  ['road', '#doroga', 0, 0],
  ['road2', '#doroga', 0, 800],
  ['foot', '#doroga', 0, 1700],
];
const only = process.env.ONLY?.split(',');
let i = 0;
for (const [name, sel, frac, off = 0] of plan) {
  i++;
  if (only && !only.includes(name)) continue;
  try {
    await go(sel, frac, off);
    await page.screenshot({ path: path.join(OUT, `${W}-${String(i).padStart(2, '0')}-${name}.jpg`), quality: 70, type: 'jpeg' });
  } catch (e) {
    errors.push(name + ': ' + e.message.split('\n')[0]);
  }
}
const ov = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, h: document.documentElement.scrollHeight }));
console.log(JSON.stringify(ov), '\n' + (errors.length ? errors.join('\n') : 'без ошибок'));
await browser.close();
