// Пережимает выбранные кадры галереи Я.Карт в AVIF + WebP с srcset и пишет lib/photos.ts.
// node tools/build-photos.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'raw/gal';
const OUT = 'public/photos';
fs.mkdirSync(OUT, { recursive: true });

// crop: доли [left, top, width, height] от исходника; ratio: w/h итогового кадра (обрезка по attention)
const M = [
  // первый экран и сцена «Что в миске»
  { key: 'hero-pho', src: 'A127', crop: [0, 0.17, 1, 0.78], q: 40, widths: [480, 640, 800, 960], alt: 'Фо-бо в белой миске сверху: говядина, лапша, зелёный лук' },
  { key: 'bowl-pho', src: 'A149', crop: [0.03, 0.235, 0.9, 0.66], widths: [360, 560, 900], alt: 'Собранная миска фо-бо' },
  // весы
  { key: 'w-phobo', src: 'A147', crop: [0.05, 0.3, 0.9, 0.62], ratio: 1, widths: [160, 320], alt: 'Фо-бо' },
  { key: 'w-tomyam', src: 'E030', ratio: 1, widths: [160, 320], alt: 'Том ям' },
  { key: 'w-bunhaisan', src: 'E106', ratio: 1, widths: [160, 320], alt: 'Бун Хай Сан' },
  { key: 'w-comchien', src: 'E051', ratio: 1, widths: [160, 320], alt: 'Жареный рис' },
  { key: 'w-luclak', src: 'E060', ratio: 1, widths: [160, 320], alt: 'Говядина с перцем и луком' },
  // меню
  { key: 'm-phobo', src: 'A147', ratio: 4 / 5, widths: [420, 720], alt: 'Фо-бо' },
  { key: 'm-tomyam', src: 'E069', ratio: 4 / 5, widths: [420, 720], alt: 'Том ям в чёрной миске' },
  { key: 'm-bunhaisan', src: 'E106', ratio: 4 / 5, widths: [420, 720], alt: 'Бун Хай Сан с кальмарами' },
  { key: 'm-bunnem', src: 'E083', ratio: 4 / 5, widths: [420, 720], alt: 'Рисовая лапша с жареными роллами' },
  { key: 'm-luclak', src: 'E060', ratio: 4 / 5, widths: [420, 720], alt: 'Говядина с перцем, луком и картофелем' },
  { key: 'm-comchien', src: 'E038', ratio: 4 / 5, widths: [420, 720], alt: 'Жареный рис с овощами и яйцом' },
  { key: 'm-misao', src: 'E059', ratio: 4 / 5, widths: [420, 720], alt: 'Жареная лапша с говядиной' },
  { key: 'm-sweetsour', src: 'E064', ratio: 4 / 5, widths: [420, 720], alt: 'Рис и мясо в кисло-сладком соусе' },
  { key: 'm-goicuon', src: 'E048', ratio: 4 / 5, widths: [420, 720], alt: 'Свежие роллы с креветкой на плетёном подносе' },
  { key: 'm-nem', src: 'E026', ratio: 4 / 5, widths: [420, 720], alt: 'Жареные нэмы' },
  { key: 'm-banhbao', src: 'E027', ratio: 4 / 5, widths: [420, 720], alt: 'Бань бао в разрезе' },
  { key: 'm-tofu', src: 'E034', ratio: 4 / 5, widths: [420, 720], alt: 'Жареный тофу с кунжутом и соусом' },
  { key: 'm-tomchien', src: 'E100', ratio: 4 / 5, widths: [420, 720], alt: 'Креветки в хрустящей панировке' },
  { key: 'm-sweet', src: 'A134', ratio: 4 / 5, widths: [420, 720], alt: 'Пирожок из рисового теста' },
  // напитки
  { key: 'd-taro', src: 'E080', ratio: 3 / 4, widths: [360, 640], alt: 'Сиреневый бабл ти в стакане «Ханой 88»' },
  { key: 'd-salt', src: 'A140', ratio: 3 / 4, widths: [360, 640], alt: 'Кофе с кремом в стакане «Ханой 88»' },
  { key: 'd-coffee', src: 'A141', ratio: 3 / 4, widths: [360, 640], alt: 'Холодный кофе со сгущёнкой в руке' },
  { key: 'd-mojito', src: 'E070', ratio: 3 / 4, widths: [360, 640], alt: 'Синий мохито со льдом и мятой' },
  // залы
  { key: 'h-lanterns', src: 'I002', widths: [480, 960], alt: 'Стена красных бумажных фонарей' },
  { key: 'h-aqua', src: 'I010', widths: [480, 960], alt: 'Кабинка у большого аквариума' },
  { key: 'h-neon', src: 'I012', widths: [480, 960], alt: 'Неон Phở Bò над баром' },
  { key: 'h-window', src: 'I009', widths: [480, 960], alt: 'Стол у окна с цветами' },
  { key: 'h-red', src: 'I011', widths: [480, 960], alt: 'Белые диваны у красной стены с медальонами' },
  { key: 'x-lanterns-2', src: 'A132', widths: [480, 960], alt: 'Красная резная стена' },
  { key: 'x-lanterns-3', src: 'I005', widths: [480, 960], alt: 'Длинный стол, накрытый на праздник' },
  { key: 'x-aqua-2', src: 'A115', widths: [480, 960], alt: 'Золотая рыбка в аквариуме' },
  { key: 'x-aqua-3', src: 'A128', widths: [480, 960], alt: 'Рыбки в аквариуме' },
  { key: 'x-aqua-4', src: 'A119', widths: [480, 960], alt: 'Аквариум и цветы у стойки' },
  { key: 'x-neon-2', src: 'A120', widths: [480, 960], alt: 'Неоновая вывеска Phở Bò' },
  { key: 'x-neon-3', src: 'I004', widths: [480, 960], alt: 'Подсвеченное панно с пагодой' },
  { key: 'x-neon-4', src: 'I001', widths: [480, 960], alt: 'Барная стойка с панно' },
  { key: 'x-window-2', src: 'I008', widths: [480, 960], alt: 'Общий зал с окнами' },
  { key: 'x-window-3', src: 'I018', widths: [480, 960], alt: 'Кресла и столы у окна' },
  { key: 'x-red-2', src: 'I016', widths: [480, 960], alt: 'Красный зал с решётчатыми панелями' },
  { key: 'x-red-3', src: 'I013', widths: [480, 960], alt: 'Стена цвета куркумы с фонариками' },
  // компания и финал
  { key: 'party', src: 'I005', ratio: 4 / 5, widths: [480, 800], alt: 'Длинный стол на праздник с белыми цветами и шарами' },
  { key: 'facade', src: 'A151', crop: [0, 0.3, 1, 0.7], ratio: 3 / 2, widths: [480, 900], alt: 'Фасад: чёрная вывеска «Ханой 88» над окнами' },
];

const out = {};
for (const m of M) {
  const file = path.join(SRC, m.src + '.jpg');
  const meta = await sharp(file).rotate().metadata();
  let base = sharp(file).rotate();
  let W = meta.width, H = meta.height;
  if (m.crop) {
    const [l, t, w, h] = m.crop;
    const ext = { left: Math.round(l * W), top: Math.round(t * H), width: Math.round(w * W), height: Math.round(h * H) };
    base = sharp(await base.extract(ext).toBuffer());
    W = ext.width; H = ext.height;
  }
  let buf = await base.toBuffer();
  if (m.ratio) {
    const r = m.ratio;
    let w = W, h = Math.round(W / r);
    if (h > H) { h = H; w = Math.round(H * r); }
    buf = await sharp(buf).resize(w, h, { fit: 'cover', position: sharp.strategy.attention }).toBuffer();
    W = w; H = h;
  }
  // лёгкий тёплый сдвиг, без обесцвечивания (см. грабли sharp.tint)
  const widths = m.widths.filter((w) => w <= W).concat(m.widths.some((w) => w > W) ? [W] : []);
  const uniq = [...new Set(widths)].sort((a, b) => a - b);
  for (const w of uniq) {
    const p = sharp(buf).resize(w).modulate({ saturation: 1.04 });
    await p.clone().webp({ quality: m.q ? m.q + 22 : 74, effort: 5 }).toFile(`${OUT}/${m.key}-${w}.webp`);
    await p.clone().avif({ quality: m.q ?? 52, effort: 6 }).toFile(`${OUT}/${m.key}-${w}.avif`);
  }
  out[m.key] = { w: W, h: H, widths: uniq, alt: m.alt, src: m.src };
  process.stdout.write('.');
}
fs.writeFileSync(
  'lib/photos.ts',
  '// Сгенерировано tools/build-photos.mjs — не править руками.\n' +
    '// src — имя кадра в raw/gal (галерея Яндекс Карт, см. raw/gal-index.json).\n' +
    'export const photos = ' + JSON.stringify(out, null, 2) + ' as const;\n' +
    'export type PhotoKey = keyof typeof photos;\n'
);
console.log('\n', Object.keys(out).length, 'photos');
