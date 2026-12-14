"""Режет верхний снимок фо-бо (A127) на слои для exploded view:
миска с чистым бульоном (низ), лапша и лук, говядина, зелень (верх).

usage: python -I -X utf8 tools/bowl-layers.py raw/gal/A127.jpg public/layers
Нужны: rembg, scikit-image, scipy, pillow, numpy.
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
from rembg import remove, new_session
from scipy import ndimage as ndi
from skimage import color, measure

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
im = Image.open(src).convert("RGB")

# 1) миска целиком
cut = remove(im, session=new_session("isnet-general-use"))
a = np.array(cut)[:, :, 3] > 128
lab = measure.label(a)
a = lab == (np.argmax(np.bincount(lab.ravel())[1:]) + 1)
a = ndi.binary_fill_holes(a)
ys, xs = np.nonzero(a)
cy, cx = ys.mean(), xs.mean()
R = np.sqrt(a.sum() / np.pi)  # радиус круга той же площади
print("bowl", cx, cy, R, im.size)

# квадратный кадр вокруг миски
pad = int(R * 0.04)
x0, y0 = int(cx - R - pad), int(cy - R - pad)
x1, y1 = int(cx + R + pad), int(cy + R + pad)
x0, y0 = max(0, x0), max(0, y0)
x1, y1 = min(im.width, x1), min(im.height, y1)
rgb = np.asarray(im, dtype=np.float32)[y0:y1, x0:x1] / 255.0
bowl = a[y0:y1, x0:x1]
H, W = bowl.shape
yy, xx = np.mgrid[0:H, 0:W]
cxx, cyy = cx - x0, cy - y0
r = np.hypot(xx - cxx, yy - cyy) / R

# 2) внутренняя часть: белый обод — светлый и бесцветный у края
hsv = color.rgb2hsv(rgb)
Hh, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]
RIN = float(os.environ.get("RIN", "0.84"))
inner = bowl & (r < RIN)

green = inner & (Hh > 0.15) & (Hh < 0.45) & (S > 0.30) & (V > 0.25)
# янтарный прозрачный бульон — его не берём ни в один слой
amber = inner & (Hh > 0.05) & (Hh < 0.17) & (S > 0.28) & (V > 0.42)
rest = inner & ~green & ~amber
white = rest & (V > 0.66) & (S < 0.26)
meat = rest & ~white

def clean(m, open_it=1, min_size=40):
    m = ndi.binary_opening(m, iterations=open_it)
    lab = measure.label(m)
    sizes = np.bincount(lab.ravel())
    keep = sizes >= min_size
    keep[0] = False
    return keep[lab]

green = clean(green, 1, 30)
meat = clean(meat, 1, 80)
white = clean(white, 1, 30)

# 3) чистый бульон рисуем сами: янтарь светлее к центру, тень у стенки, блик сверху-слева
amb = np.median(rgb[amber], axis=0) if amber.sum() > 500 else np.array([0.72, 0.55, 0.30])
# в кадре бульон сероватый от зелени сверху — уводим к золотистому, как он выглядит в миске
amb = amb * 0.35 + np.array([0.80, 0.60, 0.31]) * 0.65
deep = amb * np.array([0.62, 0.52, 0.42])
light = np.clip(amb * np.array([1.18, 1.15, 1.05]), 0, 1)
rr = np.clip(r / RIN, 0, 1)[..., None]
fill = light * (1 - rr ** 1.6) + deep * rr ** 1.6
hx, hy = cxx - R * 0.28, cyy - R * 0.32
hl = np.exp(-(((xx - hx) / (R * 0.22)) ** 2 + ((yy - hy) / (R * 0.12)) ** 2))[..., None]
fill = fill + hl * 0.22
rng = np.random.default_rng(8)
noise = ndi.gaussian_filter(rng.standard_normal((H, W)), 6)[..., None] * 0.015
fill = np.clip(fill + noise, 0, 1)
edge_soft = np.clip((RIN - r) / 0.03, 0, 1)[..., None]  # мягкий стык бульона с ободом
base = rgb.copy()
base = base * (1 - edge_soft * inner[..., None]) + fill * edge_soft * inner[..., None]

SIZE = int(os.environ.get("SIZE", "0"))  # 0 = как есть

def save(rgbimg, mask, name, feather=1.2):
    m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(feather))
    rgba = Image.fromarray(np.dstack([(rgbimg * 255).astype(np.uint8), np.array(m)]))
    if SIZE:
        rgba = rgba.resize((SIZE, SIZE), Image.LANCZOS)
    if name.endswith(".webp"):
        rgba.save(os.path.join(out, name), quality=80, alpha_quality=85, method=6)
    else:
        rgba.save(os.path.join(out, name))

ext = os.environ.get("EXT", "png")
save(base, bowl, "l0-bowl." + ext, 1.0)
save(rgb, white, "l1-noodles." + ext)
save(rgb, meat, "l2-beef." + ext)
save(rgb, green, "l3-greens." + ext)
for n, m in [("white", white), ("meat", meat), ("green", green)]:
    print(n, round(m.sum() / inner.sum(), 3))
