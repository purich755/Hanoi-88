"""Верхний снимок фо-бо (A127) целиком: вырезка миски в квадрат + точки ингредиентов для «прожектора».

usage: python -I -X utf8 tools/bowl-top.py raw/gal/A127.jpg public/layers/top.webp
Печатает JSON с точками (доли от стороны квадрата) — их переносим в components/Layers.tsx.
Нужны: rembg, scikit-image, scipy, pillow, numpy.
"""
import sys, json
import numpy as np
from PIL import Image, ImageFilter
from rembg import remove, new_session
from scipy import ndimage as ndi
from skimage import color, measure

src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
cut = remove(im, session=new_session("isnet-general-use"))
a = np.array(cut)[:, :, 3] > 128
lab = measure.label(a)
a = lab == (np.argmax(np.bincount(lab.ravel())[1:]) + 1)
a = ndi.binary_fill_holes(a)
ys, xs = np.nonzero(a)
cy, cx = ys.mean(), xs.mean()
R = np.sqrt(a.sum() / np.pi)
pad = int(R * 0.04)
x0, y0 = max(0, int(cx - R - pad)), max(0, int(cy - R - pad))
x1, y1 = min(im.width, int(cx + R + pad)), min(im.height, int(cy + R + pad))
rgb = np.asarray(im, dtype=np.float32)[y0:y1, x0:x1] / 255.0
bowl = a[y0:y1, x0:x1]
H, W = bowl.shape
print("crop", W, H, "src", im.size, file=sys.stderr)
yy, xx = np.mgrid[0:H, 0:W]
r = np.hypot(xx - (cx - x0), yy - (cy - y0)) / R
hsv = color.rgb2hsv(rgb)
Hh, S, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]
inner = bowl & (r < 0.8)
green = inner & (Hh > 0.15) & (Hh < 0.45) & (S > 0.30) & (V > 0.25)
amber = inner & (Hh > 0.05) & (Hh < 0.17) & (S > 0.28) & (V > 0.42)
rest = inner & ~green & ~amber
white = rest & (V > 0.66) & (S < 0.26)
meat = rest & ~white & (V < 0.6)

picks = []
side = max(W, H)
ox, oy = side / 2 - (cx - x0), side / 2 - (cy - y0)  # сдвиг: центр миски — в центр квадрата
def best(mask, name):
    d = ndi.gaussian_filter(mask.astype(np.float32), R * 0.09)
    d[r > 0.7] = 0
    for (px, py) in picks:  # точки не должны слипаться
        d[np.hypot(xx - px, yy - py) < R * 0.42] = 0
    py, px = np.unravel_index(np.argmax(d), d.shape)
    picks.append((px, py))
    return {"k": name, "x": round((px + ox) / side, 3), "y": round((py + oy) / side, 3), "density": round(float(d[py, px]), 2)}

pts = [best(green, "greens"), best(meat, "beef"), best(white, "noodles"), best(amber, "broth")]
print(json.dumps(pts, ensure_ascii=False))

m = Image.fromarray((bowl * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
rgba = Image.fromarray(np.dstack([(rgb * 255).astype(np.uint8), np.array(m)]))
sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
sq.paste(rgba, (int(round(ox)), int(round(oy))))
sq.save(dst, quality=82, alpha_quality=85, method=6)
print("saved", dst, side, file=sys.stderr)
