"""
Scene MySpace, 2D half: grades the renders and CC0 photos and draws every small graphic of the profile page.

python scripts/art/scene-myspace-page.py <folder with RubikWetPaint-Regular.ttf, Silkscreen-Regular.ttf and Silkscreen-Bold.ttf>

Reads emblems/src/img/scene-myspace-{moxie,kit,bex,plush}.webp (from scene-myspace.py) and the source photos next to
them; writes public/sample-img/scene-myspace-*. The fonts are SIL OFL and stay out of the repository.
"""
import io
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps
from scipy import ndimage

FONTS = Path(sys.argv[1])
SRC = Path("emblems/src/img")
OUT = Path("public/sample-img")
INK, PINK, PALE, AQUA, WHITE = (10, 10, 10), (255, 20, 147), (255, 214, 234), (31, 224, 179), (255, 255, 255)
SS = 4


def font(name, size):
    return ImageFont.truetype(str(FONTS / f"{name}.ttf"), size)


def save(im, name, quality=82, lossless=False, folder=OUT):
    path = folder / f"scene-myspace-{name}"
    if path.suffix == ".png":
        im.save(path, optimize=True)
    else:
        im.save(path, quality=quality, method=6, lossless=lossless)
    print(path, im.size, path.stat().st_size // 1024, "KB")


# ---------------------------------------------------------------- textures

def wrap_noise(rng, h, w, cells):
    """Smooth noise from 0 to 1 that tiles; `cells` is (rows, columns)."""
    grid = rng.random(cells)
    y = np.arange(h) / h * cells[0]
    x = np.arange(w) / w * cells[1]
    yy, xx = np.meshgrid(y, x, indexing="ij")
    return ndimage.map_coordinates(grid, [yy, xx], order=3, mode="grid-wrap")


def leopard(w, h, spacing, seed, ground, inner, ink=INK):
    """Fur, not dots: broken rosettes, then the whole coat is smeared along a hair direction."""
    rng = np.random.default_rng(seed)
    points = []
    tries = 0
    while tries < 6000:
        tries += 1
        q = rng.random(2) * (w, h)
        if all(math.hypot(min(abs(q[0] - p[0]), w - abs(q[0] - p[0])) * 0.86, min(abs(q[1] - p[1]), h - abs(q[1] - p[1])) * 1.14) > spacing * p[3] for p in points):
            points.append((*q, rng.uniform(0, 6.28), rng.uniform(0.72, 1.12)))
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    warp = spacing * 0.42
    xx += (wrap_noise(rng, h, w, (h * 3 // spacing, w * 3 // spacing)) - 0.5) * warp * 0.8
    yy += (wrap_noise(rng, h, w, (h * 3 // spacing, w * 3 // spacing)) - 0.5) * warp * 0.8
    dark = np.zeros((h, w))
    heart = np.zeros((h, w))
    for px, py, turn, size in points:
        dx = (xx - px + w / 2) % w - w / 2
        dy = (yy - py + h / 2) % h - h / 2
        r = np.hypot(dx * 0.88, dy * 1.12) / (spacing * 0.43 * size)
        a = np.arctan2(dy, dx)
        gaps = 0.5 + 0.5 * np.cos(a * 3 + turn) * np.cos(a * 2 - turn * 1.7)
        width = 0.17 + 0.20 * gaps
        ring = np.clip((width - np.abs(r - 0.78)) * 9, 0, 1) * (gaps > 0.16)
        dark = np.maximum(dark, ring)
        heart = np.maximum(heart, np.clip((0.72 - r) * 5, 0, 1))
    speck = wrap_noise(rng, h, w, (h * 7 // spacing, w * 7 // spacing))
    dark = np.maximum(dark, np.clip((speck - 0.86) * 14, 0, 1) * (heart < 0.05))
    coat = np.array(ground)[None, None] * (0.80 + 0.40 * wrap_noise(rng, h, w, (5, 7)))[..., None]
    coat = coat * (1 - 0.75 * heart[..., None]) + np.array(inner) * 0.75 * heart[..., None]
    coat = coat * (1 - dark[..., None]) + np.array(ink) * dark[..., None]
    angle = 1.15 + (wrap_noise(rng, h, w, (3, 4)) - 0.5) * 1.5
    strands = rng.normal(size=(h, w))
    strands = ndimage.gaussian_filter(strands, 0.55, mode="wrap") * 1.6
    y0, x0 = np.mgrid[0:h, 0:w].astype(float)
    total, grain = np.zeros((h, w, 3)), np.zeros((h, w))
    steps = 9
    for i in range(steps):
        at = [y0 - np.sin(angle) * i * 0.9, x0 - np.cos(angle) * i * 0.9]
        weight = 1 - i / steps * 0.6
        for c in range(3):
            total[..., c] += weight * ndimage.map_coordinates(coat[..., c], at, order=1, mode="grid-wrap")
        grain += ndimage.map_coordinates(strands, at, order=1, mode="grid-wrap")
    total /= sum(1 - i / steps * 0.6 for i in range(steps))
    grain = grain / grain.std()
    lit = total * (1 + 0.16 * grain[..., None]) + np.clip(grain - 1.25, 0, 2)[..., None] * 26
    return Image.fromarray(np.clip(lit, 0, 255).astype(np.uint8))


def zebra(w, h, seed=4):
    rng = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    bend = (wrap_noise(rng, h, w, (3, 5)) - 0.5) * 2.4 + (wrap_noise(rng, h, w, (7, 11)) - 0.5) * 0.7
    v = np.sin(xx / w * 2 * math.pi * max(2, round(w / 58)) + bend * 4 + yy / h * 2 * math.pi)
    m = np.clip(v * 7 + 0.4, 0, 1)[..., None]
    return Image.fromarray((np.array(INK) * (1 - m) + np.array(WHITE) * m).astype(np.uint8))


def glitter(w, h, seed, cell=2, bright=1.0):
    """Packed flakes, each one its own pink; about one in twenty catches the light."""
    rng = np.random.default_rng(seed)
    gh, gw = math.ceil(h / cell), math.ceil(w / cell)
    stops = np.array([(150, 0, 84), (214, 8, 122), (255, 20, 147), (255, 70, 172), (255, 140, 205), (255, 236, 247)])
    pick = rng.choice(6, size=(gh, gw), p=[0.13, 0.22, 0.31, 0.19, 0.10, 0.05])
    im = np.kron(stops[pick], np.ones((cell, cell, 1)))[:h, :w] * bright
    return Image.fromarray(np.clip(im, 0, 255).astype(np.uint8))


# ---------------------------------------------------------------- photographs

def camera_2007(im, pink=0.35, contrast=1.18, size=None):
    """Point-and-shoot look: crushed blacks, blown whites, a pink cast, over-sharpened and saved once too often."""
    im = im.convert("RGB")
    if size:
        im = ImageOps.fit(im, size, Image.LANCZOS)
    lum = ImageOps.autocontrast(im.convert("L"), cutoff=(2, 2))
    tone = ImageOps.colorize(lum, INK, (255, 240, 248), mid=(214, 22, 120), midpoint=118)
    im = Image.blend(ImageOps.autocontrast(im, cutoff=(1, 1)), tone, pink)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = im.filter(ImageFilter.UnsharpMask(1.4, 90, 2))
    noise = np.random.default_rng(9).normal(size=(im.height, im.width, 1)) * 5
    im = Image.fromarray(np.clip(np.asarray(im, float) + noise, 0, 255).astype(np.uint8))
    data = io.BytesIO()
    im.save(data, "JPEG", quality=74)
    return Image.open(data).convert("RGB")


def bloom(im, at, radius, strength=1.0):
    """The flash going off in the mirror: core, halo and a faint cross."""
    yy, xx = np.mgrid[0:im.height, 0:im.width].astype(float)
    dx, dy = xx - at[0], yy - at[1]
    d = np.hypot(dx, dy) / radius
    glow = 1.5 * np.exp(-(d / 0.30) ** 2) + 0.55 * np.exp(-d * 1.7)
    for ax, ay in ((dx, dy), (dy, dx), ((dx + dy) * 0.71, (dx - dy) * 0.71), ((dx - dy) * 0.71, (dx + dy) * 0.71)):
        glow += 0.32 * np.exp(-(np.abs(ay) / (radius * 0.022)) ** 1.2) * np.exp(-np.abs(ax) / (radius * 0.55))
    g = np.clip(glow * strength, 0, 1)[..., None]
    a = np.asarray(im.convert("RGB"), float)
    return Image.fromarray(np.clip(a + (255 - a) * g * np.array([1, 0.97, 0.99]), 0, 255).astype(np.uint8))


def cutout(name):
    im = Image.open(SRC / f"scene-myspace-{name}.webp").convert("RGBA")
    rgb = im.convert("RGB")
    rgb = ImageEnhance.Color(rgb).enhance(1.25)
    rgb.putalpha(im.getchannel("A"))
    return rgb


def bedroom(w, h, seed=3):
    """Wall behind the mirror pictures: posters taped edge to edge, fairy lights, all a little out of focus."""
    rng = np.random.default_rng(seed)
    wall = Image.new("RGB", (w, h), (112, 14, 70))
    unit = w / 5
    papers = [leopard(240, 180, 46, 5, (255, 90, 175), (255, 20, 147)), zebra(240, 200), glitter(240, 200, 8, 4), Image.new("RGB", (240, 200), (24, 16, 24)), Image.new("RGB", (240, 200), PALE)]
    shapes = ["star", "skull", "bolt", "heart"]
    k = 0
    for row in range(5):
        for col in range(5):
            pw, ph = int(unit * rng.uniform(0.86, 1.25)), int(unit * rng.uniform(1.0, 1.45))
            paper = papers[int(rng.integers(5))].resize((pw, ph))
            icon = shape_image(shapes[k % 4], int(pw * 0.62), WHITE if k % 3 else PINK, INK)
            if k % 2 == 0:
                paper.paste(icon, ((pw - icon.width) // 2, (ph - icon.height) // 2), icon)
            paper = ImageOps.expand(paper, 3, (238, 226, 234)) if k % 3 == 0 else paper
            card = paper.convert("RGBA").rotate(rng.uniform(-8, 8), expand=True, resample=Image.BICUBIC)
            wall.paste(card, (int(col * unit * 1.02 - unit * 0.2 + rng.uniform(-6, 6)), int(row * unit * 1.2 - unit * 0.3)), card)
            k += 1
    d = ImageDraw.Draw(wall)
    for i in range(15):
        x = w * (i + 0.4) / 14
        y = h * 0.09 + math.sin(i * 1.1) * h * 0.035
        r = w * 0.011
        d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 244, 250))
    wall = ImageEnhance.Brightness(wall).enhance(0.62)
    return wall.filter(ImageFilter.GaussianBlur(w / 260))


def stamp_date(im, text, size):
    d = ImageDraw.Draw(im)
    f = font("Silkscreen-Regular", size)
    d.fontmode = "1"
    w = d.textlength(text, font=f)
    x, y = im.width - w - size * 0.7, im.height - size * 1.7
    for dx, dy in ((2, 2), (0, 2), (2, 0)):
        d.text((x + dx, y + dy), text, font=f, fill=(90, 0, 40))
    d.text((x, y), text, font=f, fill=(255, 170, 214))
    return im


def portrait(name, size, zoom, shift, seed, date=None, flash=None):
    w, h = size
    im = bedroom(w, h, seed)
    who = cutout(name)
    box = who.getbbox()
    k = w * zoom / (box[2] - box[0])
    who = who.resize((int(who.width * k), int(who.height * k)), Image.LANCZOS)
    x = int(w * shift[0] - (box[0] + box[2]) / 2 * k)
    y = int(h * shift[1] - box[1] * k)
    shade = Image.new("RGBA", who.size, (8, 0, 6, 255))
    shade.putalpha(who.getchannel("A").filter(ImageFilter.GaussianBlur(w * 0.012)).point(lambda v: v * 0.75))
    im.paste(shade, (x + int(w * 0.035), y + int(w * 0.02)), shade)
    im.paste(who, (x, y), who)
    if flash:
        im = bloom(im, (x + flash[0] * who.width, y + flash[1] * who.height), w * flash[2], 0.95)
    im = camera_2007(im, pink=0.12, contrast=1.1)
    return stamp_date(im, date, max(8, round(w / 26 / 8) * 8)) if date else im


# ---------------------------------------------------------------- drawn shapes

def star_points(cx, cy, r, turn=0.0, inner=0.46):
    return [(cx + r * (1 if i % 2 == 0 else inner) * math.sin(turn + math.pi * i / 5), cy - r * (1 if i % 2 == 0 else inner) * math.cos(turn + math.pi * i / 5)) for i in range(10)]


def heart_points(cx, cy, r):
    return [(cx + r * 0.062 * 16 * math.sin(t) ** 3, cy - r * 0.062 * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))) for t in np.linspace(0, 2 * math.pi, 60)]


def bolt_points(cx, cy, r):
    return [(cx + r * x, cy + r * y) for x, y in ((0.18, -1), (-0.62, 0.12), (-0.08, 0.10), (-0.34, 1), (0.62, -0.26), (0.06, -0.20), (0.52, -1))]


def draw_skull(d, cx, cy, r, bone, ink, bow=None, wink=False, shade=None):
    """A round, worried little skull. `r` is the half width of the cranium."""
    def oval(x, y, a, b, fill):
        d.ellipse((cx + (x - a) * r, cy + (y - b) * r, cx + (x + a) * r, cy + (y + b) * r), fill=fill)

    o = 0.13
    oval(0, -0.12, 1 + o, 0.90 + o, ink)
    d.rounded_rectangle((cx - (0.60 + o) * r, cy + 0.3 * r, cx + (0.60 + o) * r, cy + (1.12 + o) * r), 0.3 * r, fill=ink)
    oval(0, -0.12, 1, 0.90, bone)
    d.rounded_rectangle((cx - 0.60 * r, cy + 0.3 * r, cx + 0.60 * r, cy + 1.12 * r), 0.22 * r, fill=bone)
    if shade:
        d.arc((cx - 0.9 * r, cy - 0.92 * r, cx + 0.92 * r, cy + 0.7 * r), 18, 82, fill=shade, width=max(1, int(0.12 * r)))
    oval(-0.42, 0.06, 0.28, 0.33, ink)
    if wink:
        d.arc((cx + 0.14 * r, cy - 0.12 * r, cx + 0.72 * r, cy + 0.42 * r), 190, 350, fill=ink, width=max(1, int(0.13 * r)))
    else:
        oval(0.42, 0.06, 0.28, 0.33, ink)
        oval(0.50, -0.06, 0.08, 0.09, bone)
    oval(-0.34, -0.06, 0.08, 0.09, bone)
    d.polygon(heart_points(cx, cy + 0.50 * r, -0.13 * r), fill=ink)
    for x in (-0.3, 0, 0.3):
        d.line((cx + x * r, cy + 0.80 * r, cx + x * r, cy + 1.10 * r), fill=ink, width=max(1, int(0.09 * r)))
    if bow:
        bx, by = cx + 0.62 * r, cy - 0.86 * r
        for s in (-1, 1):
            loop = [(0.0, -0.08), (0.62, -0.42), (0.74, 0.0), (0.62, 0.40), (0.0, 0.10)]
            turned = [(bx + (s * x * 0.94 - y * 0.34) * r, by + (s * x * 0.34 + y * 0.94) * r) for x, y in loop]
            d.polygon(turned, fill=bow, outline=ink, width=max(1, int(0.10 * r)))
            d.line((*turned[0], *[(a + b) / 2 for a, b in zip(turned[1], turned[2])]), fill=ink, width=max(1, int(0.05 * r)))
        d.ellipse((bx - 0.2 * r, by - 0.2 * r, bx + 0.2 * r, by + 0.2 * r), fill=bow, outline=ink, width=max(1, int(0.1 * r)))


def shape_image(kind, size, fill, ink):
    big = Image.new("RGBA", (size * SS, size * SS))
    d = ImageDraw.Draw(big)
    c, r = size * SS / 2, size * SS * 0.40
    if kind == "skull":
        draw_skull(d, c, c - r * 0.05, r * 0.9, fill, ink)
    else:
        make = {"star": star_points, "heart": heart_points, "bolt": bolt_points}[kind]
        d.polygon(make(c, c, r * 1.18), fill=ink)
        d.polygon(make(c, c, r * 0.94), fill=fill)
    return big.resize((size, size), Image.LANCZOS)


def tile():
    """The page background. Every motif is drawn nine times so the edges meet."""
    n = 384
    big = Image.new("RGB", (n * SS, n * SS), INK)
    d = ImageDraw.Draw(big)
    rng = np.random.default_rng(12)

    def everywhere(x, y, reach, draw):
        for ox in (-n, 0, n):
            for oy in (-n, 0, n):
                if -reach < x + ox < n + reach and -reach < y + oy < n + reach:
                    draw((x + ox) * SS, (y + oy) * SS)

    def nested(x, y, r, turn, colours):
        def go(cx, cy):
            for k, colour in zip((1, 0.80, 0.56, 0.34), colours):
                d.polygon(star_points(cx, cy + (1 - k) * r * SS * 0.02, r * k * SS, turn, 0.47), fill=colour)
        everywhere(x, y, r, go)

    deep = (122, 6, 70)
    for x, y, r, turn, colours in (
        (74, 80, 66, -0.22, (PINK, INK, PINK, INK)), (286, 206, 74, 0.30, (PINK, INK, (255, 96, 184), PINK)),
        (196, 40, 27, 0.5, (PALE, INK, PALE)), (120, 240, 36, 0.1, (PINK, (255, 120, 196))), (352, 58, 32, -0.4, (deep, INK, PINK)),
        (40, 330, 48, 0.35, (deep, INK, PINK, INK)), (208, 338, 30, -0.1, (PINK, INK, PINK)), (330, 330, 20, 0.2, (WHITE,)),
        (150, 150, 13, 0.4, (WHITE,)), (14, 190, 17, -0.3, (PINK,)), (264, 112, 12, 0.6, (PINK,)), (168, 296, 10, 0.0, (PALE,)),
    ):
        nested(x, y, r, turn, colours)
    for x, y, r, bow, wink in ((276, 68, 27, PINK, False), (40, 226, 26, None, True), (268, 352, 0, None, False), (134, 350, 29, PINK, False), (196, 180, 24, None, False)):
        if r:
            everywhere(x, y, r * 2, lambda cx, cy, r=r, bow=bow, wink=wink: draw_skull(d, cx, cy, r * SS, WHITE if bow else PALE, INK, bow, wink, (236, 168, 204)))
    for x, y, r in ((344, 128, 21), (92, 170, 15), (244, 290, 17)):
        everywhere(x, y, r, lambda cx, cy, r=r: (d.polygon(bolt_points(cx, cy, r * SS * 1.0), fill=PINK), d.polygon(bolt_points(cx + SS, cy + SS, r * SS * 0.62), fill=PALE)))
    for x, y, r in ((148, 18, 9), (368, 268, 11), (8, 26, 8), (92, 292, 8)):
        everywhere(x, y, r, lambda cx, cy, r=r: d.polygon(heart_points(cx, cy, r * SS), fill=PINK))
    im = big.resize((n, n), Image.LANCZOS)
    # Dust: single pixels and little plus signs, as sharp as the screen allows.
    a = np.asarray(im).copy()
    for i in range(330):
        x, y = rng.integers(0, n, 2)
        if a[y, x].max() < 24:
            colour = (PINK, PALE, WHITE, deep)[int(rng.integers(4))]
            a[y, x] = colour
            if i % 7 == 0:
                for ox, oy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    a[(y + oy) % n, (x + ox) % n] = (np.array(colour) * 0.6).astype(np.uint8)
    save(Image.fromarray(a).quantize(48, dither=Image.Dither.NONE), "tile.png")


def studs():
    """One pyramid stud of a belt: four lit facets, a rim and its shadow on black leather."""
    n = 28 * 8
    im = Image.new("RGB", (n, n), (17, 14, 17))
    d = ImageDraw.Draw(im)
    a, b, c = int(n * 0.12), int(n * 0.88), n // 2
    d.rectangle((a + 7, a + 9, b + 9, b + 11), fill=(0, 0, 0))
    peak = (c - 6, c - 6)
    for quad, colour in ((((a, a), (b, a)), (250, 250, 252)), (((a, a), (a, b)), (190, 186, 196)), (((b, a), (b, b)), (108, 102, 116)), (((a, b), (b, b)), (62, 56, 70))):
        d.polygon([*quad, peak], fill=colour)
    d.line((a, a, *peak), fill=WHITE, width=5)
    d.line((*peak, b, b), fill=(40, 34, 46), width=4)
    d.rectangle((a, a, b, b), outline=(34, 30, 38), width=4)
    save(im.resize((56, 56), Image.LANCZOS), "stud.png")


# ---------------------------------------------------------------- lettering

def rings(mask, layers):
    """Outlines grown from a mask: [(radius, colour), …] from the inside out."""
    pad = int(max(r for r, _ in layers)) + 6
    m = np.pad(np.asarray(mask, float) / 255, pad)
    away = ndimage.distance_transform_edt(m < 0.5)
    out = np.zeros((*m.shape, 4))
    for r, colour in sorted(layers, key=lambda x: -x[0]):
        a = np.clip(r + 0.5 - away, 0, 1)[..., None]
        out[..., :3] = out[..., :3] * (1 - a) + np.array(colour) * a
        out[..., 3:] = np.maximum(out[..., 3:], a * 255)
    return Image.fromarray(out.astype(np.uint8), "RGBA"), pad


def word_mask(lines, size, seed, wobble=5.0, squeeze=0.0, leading=0.86):
    """Each letter is set by hand: turned, nudged and slightly bigger or smaller than its neighbour."""
    rng = np.random.default_rng(seed)
    rows = []
    for text in lines:
        x, row = size, Image.new("L", (int(size * (len(text) * 0.9 + 2.5)), int(size * 2.1)))
        for ch in text:
            f = font("RubikWetPaint-Regular", int(size * rng.uniform(0.93, 1.1)))
            if ch != " ":
                g = Image.new("L", (int(size * 2), int(size * 2)))
                ImageDraw.Draw(g).text((size * 0.5, size * 0.25), ch, font=f, fill=255)
                g = g.rotate(rng.uniform(-wobble, wobble), resample=Image.BICUBIC)
                row.paste(ImageChops.lighter(g, row.crop((int(x - size * 0.5), 0, int(x - size * 0.5) + g.width, g.height))), (int(x - size * 0.5), int(rng.uniform(-0.03, 0.05) * size)))
            x += f.getlength(ch) - size * squeeze
        rows.append(row.crop((*[row.getbbox()[0], 0], row.getbbox()[2], row.height)))
    w = max(r.width for r in rows)
    out = Image.new("L", (w, int(size * leading * (len(rows) - 1) + size * 2.1)))
    for i, r in enumerate(rows):
        x = (w - r.width) // 2
        y = int(i * size * leading)
        out.paste(ImageChops.lighter(r, out.crop((x, y, x + r.width, y + r.height))), (x, y))
    return out.crop(out.getbbox())


def glitter_word(lines, size, seed=1, unit=1.0, **set_):
    mask = word_mask(lines, size, seed, **set_)
    back, pad = rings(mask, [(3.4 * unit, INK), (8.5 * unit, WHITE), (12 * unit, PINK), (15.5 * unit, INK)])
    w, h = mask.size
    cell = max(1, round(1.6 * unit))
    g = np.asarray(glitter(w, h, seed + 1, cell), float)
    edge = ndimage.distance_transform_edt(np.asarray(mask) > 127)
    light = 0.78 + 0.34 * np.clip(edge / (size * 0.10), 0, 1) - 0.20 * (np.linspace(0, 1, h)[:, None] ** 2)
    fill = Image.fromarray(np.clip(g * light[..., None], 0, 255).astype(np.uint8))
    back.paste(fill, (pad, pad), mask)
    glint = Image.new("RGBA", back.size)
    d = ImageDraw.Draw(glint)
    rng = np.random.default_rng(seed + 5)
    solid = np.argwhere(edge > size * 0.045)
    for i, (y, x) in enumerate(solid[rng.choice(len(solid), int(26 + len(lines) * 14), replace=False)]):
        r = float(rng.choice([2, 3, 4.5, 9], p=[0.4, 0.3, 0.2, 0.1])) * unit
        sparkle(d, x + pad, y + pad, r)
    return back, glint


def sparkle(d, x, y, r, colour=WHITE):
    k = max(1.0, r * 0.13)
    d.polygon([(x, y - r), (x + k, y - k), (x + r, y), (x + k, y + k), (x, y + r), (x - k, y + k), (x - r, y), (x - k, y - k)], fill=colour)


# ---------------------------------------------------------------- pixel graphics

GRIDS = {
    "heart": ".kk.kk.|kppkppk|kpwpppk|kpppppk|.kpppk.|..kpk..|...k...",
    "skull": "..kkkkk..|.kwwwwwk.|kwwwwwwwk|kwkkwkkwk|kwkkwkkwk|kwwwkwwwk|.kwwwwwk.|.kwkwkwk.|..kkkkk..",
    "star": "....k....|...kpk...|...kpk...|kkkkpkkkk|kpppwpppk|.kpppppk.|..kpppk..|.kppkppk.|.kpk.kpk.|.kk...kk.",
    "bolt": "...kkkk|..kppk.|.kppk..|kpppkk.|kkkppk.|..kpk..|.kpk...|.kk....",
    "bow": "kkk...kkk|kppk.kppk|kpppkpppk|kppkwkppk|kpppkpppk|kppk.kppk|kkk...kkk",
}
ICONS = [
    # message, forward, add, favourite, chat, block, group, rank
    "...............|kkkkkkkkkkkkkk.|kwkwwwwwwwwkwk.|kwwkwwwwwwkwwk.|kwwwkwwwwkwwwk.|kwwkwkkkkwkwwk.|kwkwwwwwwwwkwk.|kkwwwwppwwwwkk.|kwwwwwppwwwwwk.|kkkkkkkkkkkkkk.|...............",
    "..........k....|kkkkkkkkkkpk...|kwkwwwwkpppppk.|kwwkwwwkpppppk.|kwwwkwwkkkpkk..|kwwkwkkkwkkwk..|kwkwwwwwwwkwk..|kkwwwwwwwwwkk..|kwwwwwwwwwwwk..|kkkkkkkkkkkkk..|...............",
    "...kkkk........|..kkkkkk.......|..kwwwwk...kk..|..kwkwkk..kppk.|...kwwk.kkkppkk|..kkkkk.kpppppp|.kpppppkkkkppkk|kppppppk..kppk.|kppppppk...kk..|kppppppk.......|kkkkkkkk.......",
    "......kk.......|.....kppk......|.....kppk......|.kkkkppppkkkkk.|.kppppwwppppk..|..kppwppppkk...|...kpppppk.....|..kpppkpppk....|..kppk.kppk....|.kpk.....kpk...|.kk.......kk...",
    ".kkkkkkkkkk....|kwwwwwwwwwwk...|kwpwpwpwpwwk...|kwwwwwwwwwwkkk.|kwwwwwwwwwwkppk|.kkkwwkkkkkkppk|...kwkkpppppppk|...kkkppppppppk|....kkkkkkpkkk.|..........kpk..|...........kk..",
    "....kkkkkk.....|..kkppppppkk...|.kppkkkkkkppk..|.kpkwwwwkpppk..|kppkwwwkpppkpk.|kpkwwwkpppwkpk.|kpkwwkpppwwkpk.|kppkkpppwwkppk.|.kpppppkkkppk..|..kkppppppkk...|....kkkkkk.....",
    "..kkkk...kkkk..|.kkkkkk.kpppkk.|.kwwwwk.kwwwwk.|.kwkwwk.kwkwwk.|..kwwk...kwwk..|.kkkkkkkkkkkkk.|kpppppkkwwwwwk.|kpppppkkwwwwwwk|kpppppkkwwwwwwk|kpppppkkwwwwwwk|kkkkkkkkkkkkkkk",
    "...............|k.....k......k.|kk...kpk....kk.|kpk.kpppk..kpk.|kppkppwppkkppk.|kpppppppppppppk|kppwppkkkppwpk.|kpppppkakpppppk|kkkkkkkkkkkkkkk|kpppppppppppppk|kkkkkkkkkkkkkkk",
]
KEY = {"k": INK, "p": PINK, "w": WHITE, "l": PALE, "a": AQUA}


def grid(text, scale=1):
    rows = text.split("|")
    im = Image.new("RGBA", (max(map(len, rows)), len(rows)))
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            if ch in KEY:
                im.putpixel((x, y), (*KEY[ch], 255))
    return im.resize((im.width * scale, im.height * scale), Image.NEAREST)


def icons():
    sheet = Image.new("RGBA", (16 * len(ICONS), 12))
    for i, text in enumerate(ICONS):
        g = grid(text)
        sheet.paste(g, (i * 16, 0), g)
    save(sheet.resize((sheet.width * 2, 24), Image.NEAREST), "icons.png")


BLINKIES = {
    "en": [("hair by hairspray", "bow"), ("exact change only", "bolt"), ("my cat is my #1", "heart"), ("50% eyeliner", "skull"), ("hands off my crimper", "star"), ("fueled by nachos", "heart")],
    "es": [("peinado por la laca", "bow"), ("solo cambio exacto", "bolt"), ("mi gato es mi #1", "heart"), ("50% delineador", "skull"), ("no toques mi plancha", "star"), ("funciono con nachos", "heart")],
}


def blinkies():
    """150 x 20, the real size, two frames side by side. The border is a marching row of 3 px dashes."""
    f = font("Silkscreen-Regular", 8)
    for lang, items in BLINKIES.items():
        sheet = Image.new("RGB", (300, 20 * len(items)))
        for row, (text, icon) in enumerate(items):
            for frame in (0, 1):
                kind = row % 3
                ground, letters = ((INK, PINK), (PINK, WHITE), (PALE, INK))[kind]
                b = Image.new("RGB", (150, 20), ground)
                d = ImageDraw.Draw(b)
                d.fontmode = "1"
                if kind == 1:
                    for x in range(0, 150, 4):
                        for y in range(0, 20, 4):
                            b.putpixel(((x + (y // 4 % 2) * 2) % 150, y), (190, 0, 100))
                edge = [(x, 0) for x in range(150)] + [(149, y) for y in range(1, 20)] + [(x, 19) for x in range(148, -1, -1)] + [(0, y) for y in range(18, 0, -1)]
                a, z = ((PINK, PALE), (INK, WHITE), (PINK, INK))[kind]
                for i, at in enumerate(edge):
                    b.putpixel(at, a if ((i + frame * 3) // 3) % 2 else z)
                d.rectangle((1, 1, 148, 18), outline=INK if kind != 0 else (90, 4, 52))
                g = grid(GRIDS[icon])
                y = (20 - g.height) // 2
                lift = frame if kind != 1 else 0
                b.paste(g, (6, y - lift), g)
                b.paste(g, (144 - g.width, y - (1 - lift if kind != 1 else 0)), g)
                w = d.textlength(text, font=f)
                x, ty = int(75 - w / 2 + 1), 5
                if kind == 1:
                    d.text((x + 1, ty + 1), text, font=f, fill=(120, 0, 62))
                d.text((x, ty), text, font=f, fill=letters)
                sheet.paste(b, (150 * frame, 20 * row))
        save(sheet.resize((600, 40 * len(items)), Image.NEAREST).quantize(32, dither=Image.Dither.NONE), f"blinkies-{lang}.png")


# ---------------------------------------------------------------- compositions

def banner(photo_word, glint, w, h, layout, name):
    fur = leopard(w, h, round(h * 0.33), 31, (255, 62, 165), (214, 6, 118))
    im = fur.convert("RGBA")
    shade = Image.new("L", (w, h), 0)
    ImageDraw.Draw(shade).ellipse((layout["word"][0] - photo_word.width * 0.62, layout["word"][1] - photo_word.height * 0.8, layout["word"][0] + photo_word.width * 0.62, layout["word"][1] + photo_word.height * 0.8), fill=150)
    im.paste(Image.new("RGB", (w, h), INK), (0, 0), shade.filter(ImageFilter.GaussianBlur(h * 0.14)))
    layers = []
    for who, height, x, y, mirror in layout["people"]:
        c = cutout(who)
        c = c.crop(c.getbbox())
        c = ImageOps.mirror(c) if mirror else c
        c = c.resize((int(c.width * height * h / c.height), int(height * h)), Image.LANCZOS)
        halo, pad = rings(c.getchannel("A"), [(h * 0.012, WHITE), (h * 0.024, INK)])
        layers.append((halo, (int(x * w) - pad, int(y * h) - pad)))
        layers.append((c, (int(x * w), int(y * h))))
    for layer, at in layers:
        im.alpha_composite(layer, (max(0, at[0]), max(0, at[1])), (max(0, -at[0]), max(0, -at[1])))
    at = (int(layout["word"][0] - photo_word.width / 2), int(layout["word"][1] - photo_word.height / 2))
    im.alpha_composite(photo_word, at)
    over = Image.new("RGBA", (w, h))
    over.alpha_composite(glint, at)
    d = ImageDraw.Draw(over)
    for x, y, r in layout["sparkles"]:
        sparkle(d, x * w, y * h, r * h)
    still = im.copy()
    faint = over.copy()
    faint.putalpha(over.getchannel("A").point(lambda v: v * 0.6))
    still.alpha_composite(faint)
    save(still.convert("RGB"), f"{name}.webp", 72)
    save(over, f"{name}-glint.webp", 80)


def thanks(lang):
    """The graphic Bex pastes on every wall she visits."""
    lines = {"en": ["thanks 4", "the add"], "es": ["gracias", "por el add"]}[lang]
    w, h = 720, 260
    im = zebra(w, h, 11).convert("RGBA")
    ImageDraw.Draw(im).rectangle((10, 10, w - 11, h - 11), outline=(*PINK, 255), width=8)
    word, glint = glitter_word(lines, 92, 14, 1.4, leading=0.98)
    k = min(1, 440 / word.width)
    word, glint = (x.resize((int(x.width * k), int(x.height * k)), Image.LANCZOS) for x in (word, glint))
    c = cutout("plush")
    c = c.crop(c.getbbox()).resize((236, 236 * c.getbbox()[3] // c.getbbox()[2]), Image.LANCZOS)
    halo, pad = rings(c.getchannel("A"), [(5, WHITE), (9, INK)])
    im.alpha_composite(halo, (26 - 9, max(0, h - c.height - 6)))
    im.alpha_composite(c, (26 - 9 + pad, max(0, h - c.height - 6) + pad))
    at = (int(484 - word.width / 2), int(h / 2 - word.height / 2))
    im.alpha_composite(word, (at[0], max(0, at[1])))
    im.alpha_composite(glint, (at[0], max(0, at[1])))
    save(im.convert("RGB").resize((500, 180), Image.LANCZOS), f"thanks-{lang}.webp", 76)


def pet():
    """Grubbs in his box: checkerboard floor, pink wall."""
    n = 260
    im = Image.new("RGB", (n, n), (255, 120, 196))
    d = ImageDraw.Draw(im)
    for row in range(5):
        top, low = 150 + 110 * (row / 5) ** 1.5, 150 + 110 * ((row + 1) / 5) ** 1.5
        spread = lambda y: 0.55 + 1.1 * (y - 150) / 110
        for col in range(-8, 8):
            x = [n / 2 + c * 34 * spread(y) for c, y in ((col, top), (col + 1, top), (col + 1, low), (col, low))]
            d.polygon([(x[0], top), (x[1], top), (x[2], low), (x[3], low)], fill=INK if (row + col) % 2 else WHITE)
    for i, (x, y, r) in enumerate(((36, 40, 14), (222, 30, 17), (232, 104, 10), (24, 112, 9))):
        d.polygon(heart_points(x, y, r) if i % 2 else star_points(x, y, r, 0.2), fill=PALE)
    c = cutout("plush")
    c = c.crop(c.getbbox())
    c = c.resize((204, 204 * c.height // c.width), Image.LANCZOS)
    im.paste(c, ((n - c.width) // 2, n - c.height - 12), c)
    save(im, "pet.webp", 82)


def flyer(lang, skate):
    """Photocopied show flyer, posted by the roller rink."""
    t = {
        "en": ["goodnight,", "vending machine", "live at Rollerama", "SAT 27 OCT - 8 PM", "free if you rent skates"],
        "es": ["goodnight,", "vending machine", "en vivo en Rollerama", "SÁB 27 OCT - 20 H", "gratis si alquilas patines"],
    }[lang]
    w, h = 480, 600
    im = Image.new("RGB", (w, h), (255, 70, 168))
    d = ImageDraw.Draw(im)
    for i in range(28):
        a, b = math.radians(i * 360 / 28), math.radians((i + 0.5) * 360 / 28)
        d.polygon([(w / 2, 350), (w / 2 + 700 * math.cos(a), 350 + 700 * math.sin(a)), (w / 2 + 700 * math.cos(b), 350 + 700 * math.sin(b))], fill=PALE)
    s = ImageOps.autocontrast(ImageOps.fit(skate.convert("L"), (400, 400)), cutoff=4)
    s = s.crop((0, 15, 400, 385))
    im.paste(INK, (44, 178), ImageOps.invert(s).point(lambda v: 255 if v > 92 else 0))
    word, _ = glitter_word(t[:2], 60, 3, 1.0, leading=0.98)
    word = word.resize((440, int(word.height * 440 / word.width)), Image.LANCZOS)
    im.paste(word, (20, 14), word)
    d.rectangle((0, 498, w, h), fill=INK)
    d.fontmode = "1"
    for text, f, y, colour in ((t[2], font("Silkscreen-Regular", 24), 505, WHITE), (t[3], font("Silkscreen-Bold", 32), 530, PINK), (t[4], font("Silkscreen-Regular", 16), 570, PALE)):
        size = f
        while d.textlength(text, font=size) > w - 20:
            size = f.font_variant(size=size.size - 8)
        d.text(((w - d.textlength(text, font=size)) / 2, y), text, font=size, fill=colour)
    rng = np.random.default_rng(2)
    a = np.asarray(im, float)
    dirt = ndimage.gaussian_filter(rng.normal(size=(h, w)), 0.8)
    a[dirt > 1.05] = 245
    a[dirt < -1.12] = 20
    save(Image.fromarray(a.astype(np.uint8)).resize((360, 450), Image.LANCZOS), f"flyer-{lang}.webp", 70)


def main():
    tile()
    studs()
    icons()
    blinkies()
    save(glitter(96, 96, 4, 2).quantize(8, dither=Image.Dither.NONE), "glitter.png")
    save(leopard(480, 240, 62, 8, (255, 62, 165), (214, 6, 118)), "leopard.webp", 74)

    me = portrait("moxie", (440, 520), 1.12, (0.50, 0.035), 3, "10 21 2007", (0.345, 0.425, 0.3))
    save(me, "moxie.webp", 80)
    big = portrait("moxie", (660, 780), 1.12, (0.50, 0.035), 3, None, (0.345, 0.425, 0.3))
    save(big, "photo.webp", 84, folder=SRC)

    n = 220
    photo = {k: Image.open(SRC / f"scene-myspace-src-{k}.jpg") for k in ("shoes", "skate", "hamster")}
    cat = Image.open(SRC / "gray-cat-stocksnap-OU5O7ZUVH7.jpg").crop((90, 90, 720, 640))
    amp = Image.open(SRC / "punk-zine-src-amp.jpg").crop((40, 20, 740, 720))
    w, h = photo["shoes"].size
    shoes = photo["shoes"].crop((int(w * 0.26), int(h * 0.12), int(w * 0.26 + h * 0.84), int(h * 0.96)))
    dog = Image.open(SRC / "punk-zine-src-dog.jpg").convert("L").crop((70, 30, 800, 760))
    skate = ImageOps.colorize(ImageOps.autocontrast(photo["skate"].convert("L"), cutoff=4), INK, PINK)
    faces = [
        camera_2007(cat, 0.35, 1.05, (n, n)),
        camera_2007(amp, 0.72, 1.35, (n, n)),
        camera_2007(shoes, 0.38, 1.3, (n, n)),
        portrait("bex", (n, n), 0.98, (0.5, 0.05), 6),
        camera_2007(photo["hamster"], 0.22, 1.15, (n, n)),
        portrait("kit", (n, n), 0.86, (0.5, 0.04), 9),
        skate.resize((n, n), Image.LANCZOS),
        ImageOps.colorize(ImageOps.autocontrast(dog, cutoff=3), INK, PALE).resize((n, n), Image.LANCZOS),
    ]
    strip = Image.new("RGB", (n * 8, n))
    for i, f in enumerate(faces):
        strip.paste(f, (i * n, 0))
    save(strip.resize((1440, 180), Image.LANCZOS), "friends.webp", 74)
    save(strip, "friends.webp", 82, folder=SRC)

    word, glint = glitter_word(["moxie", "meltdown"], 128, 21, 1.5, squeeze=0.02, leading=0.84)
    save(word.resize((900, 900 * word.height // word.width), Image.LANCZOS), "word.webp", 84, folder=SRC)
    save(leopard(960, 600, 118, 31, (255, 62, 165), (214, 6, 118)), "fur.webp", 80, folder=SRC)
    k = 292 / word.height
    word, glint = (x.resize((int(x.width * k), int(x.height * k)), Image.LANCZOS) for x in (word, glint))
    banner(word, glint, 1560, 312, dict(word=(800, 156), people=[("moxie", 1.75, -0.004, 0.04, False), ("plush", 0.98, 0.765, 0.08, False)], sparkles=[(0.31, 0.18, 0.09), (0.735, 0.80, 0.07), (0.965, 0.16, 0.10), (0.70, 0.16, 0.045), (0.335, 0.86, 0.05), (0.25, 0.62, 0.04)]), "banner")
    k = 470 / word.width
    small, spark = (x.resize((int(x.width * k), int(x.height * k)), Image.LANCZOS) for x in (word, glint))
    banner(small, spark, 720, 300, dict(word=(262, 150), people=[("plush", 0.96, 0.655, 0.10, False)], sparkles=[(0.95, 0.14, 0.09), (0.05, 0.14, 0.07), (0.64, 0.86, 0.06)]), "banner-small")
    pet()
    for lang in ("en", "es"):
        thanks(lang)
        flyer(lang, photo["skate"])


main()
