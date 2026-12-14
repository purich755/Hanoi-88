// og.jpg 1200×630: реальное фото фо-бо + название. node tools/og.mjs (нужен запущенный dev на 8880 для фото)
import { chromium } from 'playwright-core';
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Yeseva+One&family=Nunito+Sans:wght@700&display=block&subset=cyrillic" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;display:grid;grid-template-columns:560px 640px;background:#f4ebdd;font-family:'Nunito Sans'}
.t{padding:70px 0 0 70px;position:relative}
h1{font-family:'Yeseva One';font-weight:400;color:#b8261c;font-size:124px;line-height:.92;margin:40px 0 30px}
p{font-size:34px;line-height:1.25;color:#2a1a14;margin:0;max-width:440px}
small{display:block;margin-top:22px;font-size:24px;color:#6b544a}
.ph{background:url(http://localhost:8880/photos/hero-pho-960.webp) 30% 50%/cover}
.s{position:absolute;right:-70px;bottom:60px;width:150px;height:150px;border-radius:50%;background:#d9a032;display:grid;place-content:center;text-align:center;rotate:-9deg;font-weight:700;font-size:18px;color:#2a1a14}
.s b{font-family:'Yeseva One';font-weight:400;font-size:58px;line-height:.9;display:block}
.m{width:64px;height:64px}</style></head><body>
<div class="t"><svg class="m" viewBox="0 0 48 48"><rect x="20" y="1" width="8" height="5" rx="1.5" fill="#7e1912"/><ellipse cx="24" cy="26" rx="21" ry="19.5" fill="#b8261c"/><g fill="none" stroke="#f4ebdd" stroke-width="2.8"><circle cx="17.5" cy="21" r="3.6"/><circle cx="17.5" cy="30.6" r="4.4"/><circle cx="30.5" cy="21" r="3.6"/><circle cx="30.5" cy="30.6" r="4.4"/></g><rect x="20" y="44" width="8" height="3" rx="1.2" fill="#d9a032"/></svg>
<h1>Ханой 88</h1><p>Вьетнамское кафе на Карла Маркса, 30</p><small>Уфа, каждый день с 11:00 до 23:00</small><div class="s"><b>700</b>граммов</div></div>
<div class="ph"></div></body></html>`;
const b = await chromium.launch({ channel: 'chrome', headless: true });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 86 });
await b.close();
console.log('og ok');
