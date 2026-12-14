// Статичная карта квартала из тайлов OpenStreetMap (z17), тонированная «под бумагу».
// Виджет Яндекса не используем: он подмешивает рейтинг и стороннюю рекламу.
//   node tools/build-map.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const LON = 55.943378, LAT = 54.730497, Z = 17, W = 1200, H = 1000;
const n = 2 ** Z;
const fx = ((LON + 180) / 360) * n;
const fy = ((1 - Math.log(Math.tan((LAT * Math.PI) / 180) + 1 / Math.cos((LAT * Math.PI) / 180)) / Math.PI) / 2) * n;
const px = fx * 256, py = fy * 256;
const x0 = Math.floor((px - W / 2) / 256), y0 = Math.floor((py - H / 2) / 256);
const x1 = Math.floor((px + W / 2) / 256), y1 = Math.floor((py + H / 2) / 256);
const comps = [];
for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
  const f = `raw/osm/${Z}-${x}-${y}.png`;
  if (!fs.existsSync(f)) {
    const r = await fetch(`https://tile.openstreetmap.org/${Z}/${x}/${y}.png`, { headers: { 'User-Agent': 'demo-site static map (one-off build)' } });
    if (!r.ok) throw new Error(`tile ${x},${y}: ${r.status}`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    await new Promise((r) => setTimeout(r, 150));
  }
  comps.push({ input: f, left: (x - x0) * 256, top: (y - y0) * 256 });
}
const big = await sharp({ create: { width: (x1 - x0 + 1) * 256, height: (y1 - y0 + 1) * 256, channels: 3, background: '#fff' } }).composite(comps).png().toBuffer();
const left = Math.round(px - W / 2 - x0 * 256), top = Math.round(py - H / 2 - y0 * 256);
const grey = await sharp(big).extract({ left, top, width: W, height: H }).removeAlpha().modulate({ saturation: 0.12 }).toBuffer();
const base = sharp(await sharp(grey).recomb([[1.0, 0.02, 0], [0, 0.97, 0], [0, 0.02, 0.88]]).toBuffer()).linear(0.92, 14);
fs.mkdirSync('public/map', { recursive: true });
await base.clone().resize(900).webp({ quality: 78 }).toFile('public/map/map-900.webp');
await base.clone().webp({ quality: 76 }).toFile('public/map/map-1200.webp');
console.log('map', W, H, 'center at 50%/50%');
