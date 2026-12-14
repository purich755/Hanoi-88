// Клик-тесты и переполнение: node tools/interact.mjs [width] [url]
import { chromium } from 'playwright-core';

const W = Number(process.argv[2] || 1440);
const URL = process.argv[3] || 'http://localhost:8880/';
const mobile = W < 768;
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: { width: W, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile });
const p = await ctx.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await p.goto(URL, { waitUntil: 'networkidle' });
await p.waitForTimeout(2500);

let ok = 0, bad = 0;
const check = (name, cond, info = '') => { cond ? ok++ : bad++; console.log(`${cond ? '✓' : '✗'} ${name}${info ? '  ' + info : ''}`); };
const to = async (sel, off = -60) => {
  await p.evaluate(({ sel, off }) => {
    const el = document.querySelector(sel);
    const host = el.closest('.pin-spacer') || el;
    const y = host.getBoundingClientRect().top + scrollY + off;
    window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y);
  }, { sel, off });
  await p.waitForTimeout(700);
};
const clickEl = async (sel, i = 0) => {
  const box = await p.locator(sel).nth(i).boundingBox();
  await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await p.waitForTimeout(500);
};

// шрифты
const fonts = await p.evaluate(() => [getComputedStyle(document.querySelector('h1')).fontFamily, getComputedStyle(document.body).fontFamily]);
check('шрифты Yeseva/Nunito', /Yeseva/i.test(fonts[0]) && /Nunito/i.test(fonts[1]), fonts.join(' | '));
const vn = await p.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter((f) => f.status === 'loaded' && /1EA0|1E??|U\+1EA0-1EF9/i.test(f.unicodeRange)).map((f) => f.family + ' ' + f.style); });
check('вьетнамские сабсеты загружены', vn.some((f) => /Nunito/.test(f)), vn.join(', '));
check('Lenis запущен', await p.evaluate(() => !!window.__lenis));

// статус открыто/закрыто
check('статус работы', await p.evaluate(() => /открыто|закрыто/i.test(document.querySelector('#hero-title').parentElement.textContent)));

// exploded: пин и подписи
await to('#v-miske', 0);
const pinned = await p.evaluate(() => !!document.querySelector('#v-miske').closest('.pin-spacer'));
check('Exploded view закреплён', pinned);
await p.evaluate(() => { const h = document.querySelector('#v-miske').closest('.pin-spacer'); const y = h.getBoundingClientRect().top + scrollY + (h.offsetHeight - innerHeight) * 0.6; window.__lenis.scrollTo(y, { immediate: true, force: true }); });
await p.waitForTimeout(1800);
const op = await p.evaluate(() => [...document.querySelectorAll('[data-piece]')].map((e) => +getComputedStyle(e).opacity));
check('слои разлетелись на 60%', op.every((o) => o > 0.9), op.join(','));
await p.evaluate(() => { const h = document.querySelector('#v-miske').closest('.pin-spacer'); const y = h.getBoundingClientRect().top + scrollY + (h.offsetHeight - innerHeight) * 0.999; window.__lenis.scrollTo(y, { immediate: true, force: true }); });
await p.waitForTimeout(1800);
check('цена появилась в конце', await p.evaluate(() => +getComputedStyle(document.querySelector('[data-price]')).opacity > 0.9));

// весы: досчитали
await to('#scale-title', -100);
await p.waitForTimeout(1300);
const g = await p.evaluate(() => [...document.querySelectorAll('[data-g]')].map((e) => e.textContent));
check('граммы досчитались', g.join() === '700,650,700,500,500', g.join());

// меню: вкладки
await to('#menu', 0);
await clickEl('[role=tab]', 2);
const tabTxt = await p.evaluate(() => document.querySelector('[role=tabpanel]').textContent);
check('вкладка «Нэмы и закуски»', /Гой Куон Том/.test(tabTxt) && /Gỏi cuốn tôm/.test(tabTxt));
await p.keyboard.press('ArrowRight');
await p.waitForTimeout(300);
check('стрелки переключают вкладки', await p.evaluate(() => /Пирожок/.test(document.querySelector('[role=tabpanel]').textContent)));
if (!mobile) {
  await clickEl('[role=tab]', 1);
  const row = p.locator('[role=tabpanel] li').nth(1);
  const bb = await row.boundingBox();
  await p.mouse.move(bb.x + 40, bb.y + bb.height / 2);
  await p.waitForTimeout(500);
  const shown = await p.evaluate(() => [...document.querySelectorAll('[class*=MenuTabs_photoD] [class*=MenuTabs_on] img')].map((i) => i.currentSrc.split('/').pop()));
  check('наведение меняет фото', shown.some((s) => /m-misao/.test(s)), shown.join());
}
// подсветка вкладки не сдвигает текст
const tabX = await p.evaluate(() => { const t = document.querySelector('[role=tab][aria-selected=true]'); return [t.getBoundingClientRect().left, document.querySelector('#menu-title').getBoundingClientRect().left]; });
await p.evaluate(() => document.querySelector('[role=tab]').click());
await p.waitForTimeout(900);
const tab0 = await p.evaluate(() => [document.querySelector('[role=tab]').getBoundingClientRect().left, document.querySelector('#menu-title').getBoundingClientRect().left]);
check('первая вкладка на кромке заголовка', Math.abs(tab0[0] - tab0[1]) < 2, tab0.map(Math.round).join(' / '));

// напитки: лента прокручивается
await to('#drinks-title', -60);
const r0 = await p.evaluate(() => document.querySelector('[aria-label^="Напитки"]').scrollLeft);
if (mobile) {
  await p.evaluate(() => (document.querySelector('[aria-label^="Напитки"]').scrollLeft = 300));
} else {
  const rb = await p.locator('[aria-label^="Напитки"]').boundingBox();
  await p.mouse.move(rb.x + rb.width * 0.7, rb.y + 200);
  await p.mouse.down();
  await p.mouse.move(rb.x + rb.width * 0.3, rb.y + 200, { steps: 8 });
  await p.mouse.up();
}
await p.waitForTimeout(900);
const r1 = await p.evaluate(() => document.querySelector('[aria-label^="Напитки"]').scrollLeft);
check('лента напитков тянется', r1 > r0 + 100, `${r0} → ${Math.round(r1)}`);
check('тапиока осела', await p.evaluate(() => !!document.querySelector('[class*=DrinksRail_fall]')));

// залы
await to('#zaly', 0);
if (mobile) await clickEl('[data-strip] button', 2);
else { const hb = await p.locator('[data-strip] button').nth(2).boundingBox(); await p.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); }
await p.waitForTimeout(900);
const act = await p.evaluate(() => [...document.querySelectorAll('[data-strip] button')].map((b) => b.getAttribute('aria-expanded')).indexOf('true'));
check('полоса «Н» раскрылась', act === 2);
const w = await p.evaluate((mobile) => [...document.querySelectorAll('[data-strip]')].map((e) => Math.round(mobile ? e.offsetHeight : e.offsetWidth)).join(','), mobile);
check('активная полоса больше остальных', (() => { const a = w.split(',').map(Number); return a[2] > 2 * Math.max(a[0], a[1], a[3], a[4]); })(), w);
await clickEl('[data-strip] button', 2);
await p.waitForTimeout(700);
check('лайтбокс открылся', await p.evaluate(() => !!document.querySelector('[role=dialog]')));
const c1 = await p.evaluate(() => document.querySelector('[role=dialog]').getAttribute('aria-label'));
await p.keyboard.press('ArrowRight');
await p.waitForTimeout(400);
const c2 = await p.evaluate(() => document.querySelector('[role=dialog]').getAttribute('aria-label'));
check('стрелка листает лайтбокс', c1 !== c2, `${c1} → ${c2}`);
check('фокус внутри лайтбокса', await p.evaluate(() => !!document.activeElement.closest('[role=dialog]')));
await p.mouse.click(W / 2, mobile ? 300 : 450);
await p.keyboard.press('Tab');
check('Tab после клика по фото остаётся в лайтбоксе', await p.evaluate(() => !!document.activeElement.closest('[role=dialog]')));
await p.keyboard.press('Escape');
await p.waitForTimeout(400);
check('Esc закрывает лайтбокс', await p.evaluate(() => !document.querySelector('[role=dialog]')));

// Сколько вас
await to('#kompaniya', 0);
const res = [];
for (const n of [2, 5, 8, 12]) {
  await p.evaluate((n) => { const i = document.querySelector('#guests'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(i, String(n)); i.dispatchEvent(new Event('input', { bubbles: true })); }, n);
  await p.waitForTimeout(600);
  res.push(await p.evaluate(() => document.querySelector('[class*=GuestsCombo_name]').textContent + ' / ' + document.querySelector('[class*=GuestsCombo_price]').textContent));
}
check('подбор комбо по гостям', /Комбо №4/.test(res[0]) && /Комбо №3/.test(res[1]) && /Комбо №8/.test(res[2]) && /2 × Комбо №3/.test(res[3]), '\n    ' + res.join('\n    '));

// якорь «Как добраться»
await p.evaluate(() => window.__lenis.scrollTo(0, { immediate: true, force: true }));
await p.waitForTimeout(400);
if (!mobile || true) {
  await p.evaluate(() => document.querySelector('a[href="#doroga"]').click());
  await p.waitForTimeout(2200);
  const top = await p.evaluate(() => Math.round(document.querySelector('#doroga').getBoundingClientRect().top));
  check('якорь «Как добраться» доезжает', Math.abs(top) < 6, 'top=' + top);
}

// фокус-кольцо
await p.keyboard.press('Tab');
const ring = await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
check('видимое кольцо фокуса', ring !== 'none', ring);

// переполнение
const ov = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
check('нет горизонтального скролла', ov.sw <= ov.iw, JSON.stringify(ov));
check('без ошибок в консоли', errors.length === 0, errors.slice(0, 3).join(' | '));
console.log(`\n${W}px: ${ok} ✓, ${bad} ✗`);
await b.close();
process.exit(bad ? 1 : 0);
