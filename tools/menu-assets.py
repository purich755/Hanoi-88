"""Картинки и вектор из двух PDF владельца: «БЛ … внутреннее» (бизнес-ланч) и «банкетное меню».
Текст в PDF переведён в кривые, поэтому состав и цены перенесены в lib/lunch.ts и lib/banquet.ts руками.
Запуск: python -I tools/menu-assets.py <БЛ.pdf> <банкет.pdf>
"""
import sys, os, io, json
import fitz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BL, BQ = sys.argv[1], sys.argv[2]

def pix(doc, xref):
    p = fitz.Pixmap(doc, xref)
    if p.n - p.alpha > 3:
        p = fitz.Pixmap(fitz.csRGB, p)
    sm = doc.xref_get_key(xref, 'SMask')[1]
    if sm and sm != 'null':
        p = fitz.Pixmap(p, fitz.Pixmap(doc, int(sm.split()[0])))
    return Image.open(io.BytesIO(p.tobytes('png')))

def save(im, rel, q=82, maxw=None):
    if maxw and im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    path = os.path.join(ROOT, 'public', rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=q, method=6)
    return im.size

def trim(im):
    """Обрезать прозрачные поля у вырезки."""
    bb = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    return im.crop(bb) if bb else im

sizes = {}
# ── бизнес-ланч: страницы 1–2 с горячим чаем, 3–4 с холодным; фото блюд одинаковые ──
bl = fitz.open(BL)
LUNCH = {
    'd108': 21, 'd109': 34, 'd110': 29, 'd111-soup': 24, 'd111-bun': 25, 'd111-bun-green': 26,
    'd112': 35, 'roll': 36, 'd115': 31, 'd128': 39, 'd129': 42, 'd131': 44,
    'd118': 55, 'd119': 52, 'bun': 50, 'bun-green': 51, 'd132': 54, 'tea-ginger': 53,
    'd130-a': 59, 'd130-b': 58, 'd116': 57, 'roll-2': 56, 'd117-salad': 64, 'd117': 65,
    'tea-hot': 61, 'tea-cold': 73,
}
for name, x in LUNCH.items():
    im = pix(bl, x)
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA') else 'RGB')
    if name == 'd118':  # в листовке это склейка: суп и рис слева, булочки справа — берём левую часть
        im = im.convert('RGB').crop((0, 0, 338, im.height))
    sizes['lunch/' + name] = save(im, f'lunch/{name}.webp', q=84)

# ── банкет: вырезки блюд с прозрачностью + фон и фото стола ──
bq = fitz.open(BQ)
BANQUET = {
    'bo-sao': 17, 'ga-sao': 19, 'rolls-beef': 28, 'rolls-pork': 30, 'veg-grill': 39, 'fruit': 41,
    'tofu': 50, 'bo-kube': 52, 'ca-tam-muoi': 61, 'ca-tam-rieng': 63, 'spring': 72,
    'shrimp': 89, 'salad': 91, 'bread': 93,
}
for name, x in BANQUET.items():
    im = trim(pix(bq, x).convert('RGBA'))
    sizes['banket/' + name] = save(im, f'banket/{name}.webp', q=80, maxw=900)
    save(im, f'banket/{name}-480.webp', q=78, maxw=480)
    save(im, f'banket/{name}-160.webp', q=80, maxw=160)
sizes['banket/table'] = save(pix(bq, 81).convert('RGB'), 'banket/table.webp', q=80)
save(pix(bq, 81).convert('RGB'), 'banket/table-480.webp', q=78, maxw=480)
save(pix(bq, 81).convert('RGB'), 'banket/table-160.webp', q=80, maxw=160)
sizes['banket/cover'] = save(pix(bq, 98).convert('RGB'), 'banket/cover.webp', q=78)
save(pix(bq, 98).convert('RGB'), 'banket/cover-720.webp', q=76, maxw=720)
sizes['banket/room'] = save(pix(bq, 16).convert('L'), 'banket/room.webp', q=70)

print(json.dumps(sizes))
