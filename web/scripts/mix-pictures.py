"""Makes the pictures of the mixer (public/sample-img/mix) out of each style's own art in public/sample-img.

Seven per style: 0 to 5 for cards, and wide. Every source is public domain, CC0 or made for this site (see ATTRIBUTION.md):
photographs and drawings of the styles' own pages, and the objects mix-renders.py makes with Blender.
Needs Python with Pillow and numpy. Usage, from web/: python scripts/mix-pictures.py [style ...]
"""
import math, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageOps

ART = Path("public/sample-img")
RENDERS = Path("scripts/renders")
OUT = ART / "mix"
CARD, WIDE = (840, 600), (1500, 620)
rng = np.random.default_rng(7)


def art(name):
    return Image.open(next(file for folder in (ART, RENDERS) for file in folder.glob(f"{name}.*"))).convert("RGBA")


def dyed(name, colour):
    """A cut-out drawing in another ink."""
    piece = Image.new("RGBA", art(name).size, colour)
    piece.putalpha(art(name).getchannel("A"))
    return piece


def rgb(name):
    picture = art(name)
    ground = Image.new("RGBA", picture.size, "#000")
    return Image.alpha_composite(ground, picture).convert("RGB")


def fit(picture, size=CARD, at=(0.5, 0.5), zoom=1.0):
    """Covers the size; `at` is the point of the picture that matters, zoom > 1 gets closer."""
    w, h = picture.size
    scale = max(size[0] / w, size[1] / h) * zoom
    cw, ch = size[0] / scale, size[1] / scale
    x, y = min(max(at[0] * w - cw / 2, 0), w - cw), min(max(at[1] * h - ch / 2, 0), h - ch)
    return picture.resize(size, Image.LANCZOS, (x, y, x + cw, y + ch))


def put(ground, piece, centre, height, turn=0, shadow=None):
    """Pastes a cut-out by its centre (fractions) and height (fraction)."""
    h = int(ground.height * height)
    piece = piece.resize((max(1, int(piece.width * h / piece.height)), h), Image.LANCZOS)
    if turn:
        piece = piece.rotate(turn, Image.BICUBIC, expand=True)
    x, y = int(ground.width * centre[0] - piece.width / 2), int(ground.height * centre[1] - piece.height / 2)
    if shadow:
        dx, dy, blur, colour = shadow
        dark = Image.new("RGBA", ground.size)
        dark.paste(Image.new("RGBA", piece.size, colour), (x + dx, y + dy), piece)
        ground.paste(dark.filter(ImageFilter.GaussianBlur(blur)), (0, 0), dark.filter(ImageFilter.GaussianBlur(blur)))
    ground.paste(piece, (x, y), piece)
    return ground


def grey(picture, contrast=1.0, cut=1):
    g = ImageOps.autocontrast(picture.convert("L"), cutoff=cut)
    return ImageEnhance.Contrast(g).enhance(contrast)


def inks(g, dark, light, middle=None):
    return ImageOps.colorize(g.convert("L"), dark, light, mid=middle)


BAYER = np.array([[0]])
for _ in range(3):
    BAYER = np.block([[4 * BAYER, 4 * BAYER + 2], [4 * BAYER + 3, 4 * BAYER + 1]])
BAYER = (BAYER + 0.5) / 64


def bayer(g, dot, dark, light):
    w, h = g.size
    small = np.asarray(g.resize((w // dot, h // dot), Image.LANCZOS)) / 255
    sh = small.shape
    on = small > np.tile(BAYER, (sh[0] // 8 + 1, sh[1] // 8 + 1))[: sh[0], : sh[1]]
    return inks(Image.fromarray((on * 255).astype("uint8")).resize((w, h), Image.NEAREST), dark, light)


def diffuse(g, dot):
    w, h = g.size
    return g.resize((w // dot, h // dot), Image.LANCZOS).convert("1").convert("L").resize((w, h), Image.NEAREST).convert("RGB")


def screen(g, cell, angle, ink, paper):
    """Round dots, larger where it is darker, drawn at twice the size so they have clean edges."""
    w, h = g.size
    tone = 1 - np.asarray(g.resize((w * 2, h * 2), Image.BICUBIC).filter(ImageFilter.GaussianBlur(cell / 2))) / 255.0
    y, x = np.mgrid[0 : h * 2, 0 : w * 2]
    a, c = math.radians(angle), math.pi / cell
    u, v = x * math.cos(a) + y * math.sin(a), -x * math.sin(a) + y * math.cos(a)
    wave = (np.cos(u * c) + np.cos(v * c)) / 4 + 0.5
    mask = Image.fromarray(((wave < tone) * 255).astype("uint8")).resize((w, h), Image.LANCZOS)
    return inks(mask, paper, ink)


def grain(picture, amount):
    a = np.asarray(picture.convert("RGB")).astype(float)
    return Image.fromarray(np.clip(a + rng.normal(0, amount, a.shape[:2])[..., None], 0, 255).astype("uint8"))


def multiply(*layers):
    done = layers[0].convert("RGB")
    for layer in layers[1:]:
        done = ImageChops.multiply(done, layer.convert("RGB"))
    return done


def shift(picture, dx, dy=0):
    return ImageChops.offset(picture, dx, dy)


def tile(picture, size):
    done = Image.new("RGB", size)
    for x in range(0, size[0], picture.width):
        for y in range(0, size[1], picture.height):
            done.paste(picture, (x, y))
    return done


def whole(name, size=CARD, height=0.94):
    """An object photographed on a plain ground, entire: the ground goes on to the sides."""
    p = rgb(name)
    h = int(size[1] * height)
    p = p.resize((int(p.width * h / p.height), h), Image.LANCZOS)
    x, y = (size[0] - p.width) // 2, (size[1] - h) // 2
    a = np.pad(np.asarray(p), ((y, size[1] - h - y), (x, size[0] - p.width - x), (0, 0)), mode="edge")
    done = Image.fromarray(a)
    soft = done.filter(ImageFilter.GaussianBlur(14))
    mask = Image.new("L", size, 255)
    ImageDraw.Draw(mask).rectangle((x + 24, y + 24, x + p.width - 24, y + h - 24), fill=0)
    return Image.composite(soft, done, mask.filter(ImageFilter.GaussianBlur(10)))


def photos(*choices):
    """Plain photographs: (name, point, zoom) for each picture; the fourth is the wide one."""
    return lambda: [fit(rgb(name), WIDE if i == 3 else CARD, at, zoom) for i, (name, at, zoom) in enumerate(choices)]


def treated(change, *choices):
    return lambda: [change(picture, i) for i, picture in enumerate(photos(*choices)())]


MID = (0.5, 0.5)
STYLES = {}


def style(slug):
    def keep(make):
        STYLES[slug] = make
        return make

    return keep


# Photographs as they are, or nearly
STYLES["bento-box-grid"] = photos(("bento-box-grid-canyon", MID, 1), ("bento-box-grid-dunes", MID, 1), ("bento-box-grid-cafe", (0.45, 0.6), 1), ("bento-box-grid-canyon", (0.5, 0.45), 1), ("fluent-design-lake", MID, 1), ("flowers-sill", (0.45, 0.35), 1), ("frutiger-aero-valley", MID, 1))
STYLES["broken-grid-layout"] = photos(("library-books", MID, 1), ("sneakers", (0.6, 0.5), 1), ("cat-pet", (0.45, 0.6), 1.15), ("library-books", (0.5, 0.55), 1), ("model-pose", (0.45, 0.3), 1.05), ("desert-canyons", MID, 1), ("ceramics", MID, 1))
STYLES["card-based-layout"] = photos(("card-based-layout-strawberries", (0.5, 0.65), 1.5), ("card-based-layout-greens", (0.85, 0.55), 1.3), ("card-based-layout-breakfast", (0.5, 0.45), 1), ("card-based-layout-breakfast", (0.5, 0.5), 1), ("masonry-layout-cafe", (0.45, 0.6), 1), ("flowers-sill", (0.45, 0.35), 1.1), ("product-kettle", MID, 1))
STYLES["masonry-layout"] = None
STYLES["parallax-scrolling"] = None
STYLES["quiet-luxury"] = treated(
    lambda p, i: Image.blend(ImageEnhance.Color(p).enhance(0.45), Image.new("RGB", p.size, "#e9e1d3"), 0.12),
    ("quiet-luxury-shelves", (0.3, 0.3), 1.6), ("view-transitions-stoneware", (0.5, 0.5), 1), ("quiet-luxury-shelves", (0.75, 0.85), 1.7), ("quiet-luxury-shelves", (0.5, 0.55), 1),
    ("product-kettle", (0.48, 0.5), 1.1), ("vase-celadon", MID, 1.1), ("ceramics", MID, 1.2),
)
STYLES["split-screen-layout"] = photos(("model-pose", (0.45, 0.3), 1.05), ("sneakers", (0.75, 0.6), 1.2), ("custom-cursor-3", (0.45, 0.35), 1), ("model-pose", (0.45, 0.28), 1), ("editorial-layout-portrait", (0.6, 0.35), 1.25), ("product-lamp", MID, 1), ("quiet-luxury-shelves", (0.35, 0.35), 1.5))
STYLES["fluent-design"] = photos(("fluent-design-lake", MID, 1), ("frutiger-aero-valley", MID, 1), ("infinite-canvas-dunes", MID, 1), ("fluent-design-lake", (0.5, 0.45), 1), ("scroll-driven-animation-waves", MID, 1), ("parallax-scrolling-fog", MID, 1), ("desert-canyons", MID, 1))
STYLES["view-transitions"] = None
STYLES["webgl-image-distortion"] = photos(("webgl-image-distortion-3", (0.6, 0.45), 1), ("webgl-image-distortion-2", (0.35, 0.5), 1.2), ("webgl-image-distortion-4", (0.45, 0.7), 1.4), ("webgl-image-distortion-1", MID, 1), ("scroll-driven-animation-waves", MID, 1), ("flowers-sill", (0.45, 0.35), 1), ("colorful-flower", MID, 1))
STYLES["lain-web"] = photos(("lain-web-room", (0.5, 0.6), 1.25), ("lain-web-window", MID, 1), ("lain-web-node", MID, 1), ("lain-web-room", (0.5, 0.55), 1), ("lain-web-dump", MID, 1), ("lain-web-room", (0.85, 0.5), 2.2), ("lain-web-window", (0.3, 0.75), 2))
STYLES["metalheart"] = photos(("metalheart-p1", MID, 1), ("metalheart-p5", MID, 1), ("metalheart-p3", MID, 1), ("metalheart-tablet", (0.66, 0.5), 1.05), ("metalheart-p2", MID, 1), ("metalheart-phone", (0.5, 0.3), 1), ("metalheart-p4", MID, 1))
STYLES["weirdcore"] = None
STYLES["silicon-dreams"] = photos(("silicon-dreams-lagoon", MID, 1), ("silicon-dreams-game", (0.6, 0.5), 1), ("silicon-dreams-corridor", MID, 1), ("silicon-dreams-game", (0.5, 0.6), 1), ("first-spheres", MID, 1), ("silicon-dreams-landing", (0.5, 0.45), 1), ("silicon-dreams-landing-tall", (0.5, 0.9), 1))
STYLES["ukiyo-e"] = treated(
    # The fifth is an indigo print, which was a fashion of its own
    lambda p, i: inks(grey(p), "#16305e", "#f0e6cf") if i == 5 else p,
    ("great-wave", (0.3, 0.4), 1.25), ("collage-roses", (0.5, 0.5), 1.25), ("great-wave", (0.72, 0.75), 1.9), ("great-wave", (0.5, 0.55), 1), ("great-wave", (0.2, 0.8), 2.1), ("collage-roses", (0.35, 0.45), 1.7), ("great-wave", (0.62, 0.62), 3),
)
STYLES["pointillism"] = treated(
    lambda p, i: ImageEnhance.Color(ImageEnhance.Brightness(ImageOps.autocontrast(p, cutoff=0.5)).enhance(1.15)).enhance(1.35),
    ("pointillism-sideshow", (0.55, 0.45), 1.7), ("pointillism-sideshow", (0.15, 0.6), 2), ("pointillism-sideshow", (0.88, 0.6), 2), ("pointillism-sideshow", (0.5, 0.45), 1),
    ("pointillism-sideshow", (0.35, 0.3), 2.3), ("pointillism-sideshow", (0.7, 0.75), 2.3), ("pointillism-sideshow", (0.68, 0.2), 1.9),
)
STYLES["scroll-driven-animation"] = photos(("scroll-driven-animation-waves", MID, 1), ("parallax-scrolling-fog", MID, 1), ("fluent-design-lake", MID, 1), ("scroll-driven-animation-waves", (0.5, 0.4), 1), ("frutiger-aero-valley", MID, 1), ("infinite-canvas-dunes", MID, 1), ("desert-canyons", MID, 1))
STYLES["editorial-layout"] = treated(
    lambda p, i: inks(grey(p, 1.05), "#161412", "#f4f0e8"),
    ("editorial-layout-portrait", (0.6, 0.35), 1.25), ("quiet-luxury-shelves", (0.35, 0.35), 1.5), ("custom-cursor-3", (0.45, 0.35), 1), ("editorial-layout-portrait", (0.55, 0.3), 1),
    ("model-pose", (0.45, 0.3), 1.05), ("flowers-sill", (0.45, 0.35), 1.1), ("library-books", MID, 1),
)


@style("masonry-layout")
def _():
    board = Image.new("RGB", WIDE, "#ffffff")
    columns = [["desert-canyons", "ceramics"], ["flowers-sill", "sneakers"], ["masonry-layout-cafe", "masonry-layout-dunes"], ["cat-pet", "salad"], ["library-books", "colorful-flower"]]
    w = (WIDE[0] - 4 * 18) // 5
    for i, (top, low) in enumerate(columns):
        cut = [380, 250, 330, 230, 360][i]
        for name, y, h in ((top, 0, cut), (low, cut + 18, WIDE[1] - cut - 18)):
            board.paste(fit(rgb(name), (w, h)), (i * (w + 18), y))
    return [fit(rgb("desert-canyons")), fit(rgb("flowers-sill")), fit(rgb("masonry-layout-cafe"), at=(0.45, 0.6)), board, fit(rgb("ceramics")), fit(rgb("colorful-flower")), fit(rgb("sneakers"), at=(0.6, 0.5))]


@style("parallax-scrolling")
def _():
    def ridge(size, seed, base, rough, colour, blur=0):
        r = np.random.default_rng(seed)
        x = np.linspace(0, 1, size[0])
        y = sum(r.uniform(0.3, 1) * rough / k * np.sin(2 * math.pi * (k * x * r.uniform(0.8, 1.3) + r.random())) for k in (1, 2, 3, 6, 13))
        teeth = np.repeat(r.uniform(0, 1, size[0] // 9 + 1), 9)[: size[0]] * np.abs(((np.arange(size[0]) % 9) - 4.5) / 4.5)
        layer = Image.new("RGBA", size)
        top = size[1] * (base + y - 0.05 * teeth)
        ImageDraw.Draw(layer).polygon([(0, size[1]), *zip(range(size[0]), top.tolist()), (size[0], size[1])], fill=colour)
        return layer.filter(ImageFilter.GaussianBlur(blur)) if blur else layer

    def scene(name, size, at, tints, seed):
        back = fit(rgb(name), size, at).convert("RGBA")
        for i, tint in enumerate(tints):
            back.alpha_composite(ridge(size, seed + i, 0.72 + i * 0.11, 0.05, tint, 1.2 if i == len(tints) - 1 else 0))
        return back.convert("RGB")

    return [
        scene("parallax-scrolling-fog", CARD, (0.5, 0.35), ["#3d4b43", "#1c2621", "#0b110e"], 3),
        scene("fluent-design-lake", CARD, (0.5, 0.3), ["#33525c", "#172b33", "#081217"], 9),
        scene("frutiger-aero-valley", CARD, (0.5, 0.4), ["#4b5a2c", "#27321a", "#0f150a"], 15),
        scene("parallax-scrolling-fog", WIDE, (0.5, 0.4), ["#4a5850", "#222d27", "#0b110e"], 21),
        scene("masonry-layout-dunes", CARD, (0.5, 0.45), ["#a2431c", "#5e2413", "#260d08"], 27),
        scene("desert-canyons", CARD, (0.5, 0.3), ["#8a5f50", "#4a2f2a", "#1c1211"], 33),
        scene("scroll-driven-animation-waves", CARD, (0.5, 0.4), ["#24485a", "#122a38", "#071018"], 39),
    ]


@style("view-transitions")
def _():
    names = ["view-transitions-flambe", "view-transitions-rooster", "view-transitions-stoneware"]
    cards = [whole(n, height=1) for n in names]
    row = Image.new("RGB", WIDE, "#e7e3dc")
    for i, n in enumerate(names):
        row.paste(fit(rgb(n), (488, 620), (0.5, 0.5)), (i * 506, 0))
    return cards + [row] + [fit(rgb(f"vase-{n}"), at=(0.5, 0.52), zoom=1.12) for n in ("celadon", "black", "cobalt")]


@style("weirdcore")
def _():
    eye = art("weirdcore-eye")
    first = fit(rgb("weirdcore-pool"))
    second = fit(rgb("weirdcore-carpark"))
    third = fit(rgb("weirdcore-stairs"))
    wide = fit(rgb("weirdcore-corridor-lawn"), WIDE, (0.5, 0.3))
    put(wide, eye, (0.72, 0.36), 0.5)
    put(second, eye, (0.66, 0.24), 0.34)
    house = put(fit(rgb("weirdcore-house")), eye, (0.44, 0.22), 0.3)
    return [first, second, third, wide, fit(rgb("weirdcore-bedroom")), house, fit(rgb("weirdcore-waiting"))]


@style("acid-graphics")
def _():
    word, hand, release = art("acid-graphics-word"), art("acid-graphics-hand"), art("acid-graphics-release")

    def contours(size, ink, ground, seed, step=15):
        """Lines of equal height of a soft relief, as on the style's own poster."""
        r = np.random.default_rng(seed)
        y, x = np.mgrid[0 : size[1] * 2, 0 : size[0] * 2] / 2.0
        h = sum(r.uniform(40, 90) * np.sin(x / r.uniform(70, 210) + r.uniform(0, 6)) * np.cos(y / r.uniform(70, 190) + r.uniform(0, 6)) for _ in range(5))
        slope = np.hypot(*np.gradient(h)) * 2 + 1e-3
        away = np.abs((h / step + 0.5) % 1 - 0.5) * step / slope
        line = np.clip(1.6 - away, 0, 1)
        return inks(Image.fromarray((line * 255).astype("uint8")).resize(size, Image.LANCZOS), ground, ink)

    first = contours(CARD, "#5f8600", "#050505", 1)
    put(first, release, (0.5, 0.52), 0.98, 0, (0, 10, 18, "#000000"))
    second = contours(CARD, "#93d100", "#b6ff00", 5)
    dark = Image.new("RGBA", hand.size, "#050505")
    dark.putalpha(hand.getchannel("A"))
    put(second, dark, (0.5, 0.54), 0.86, -4)
    third = contours(CARD, "#7a1f6a", "#050505", 8)
    put(third, art("chrome-star"), (0.5, 0.5), 1.42, -14, (0, 14, 16, "#000000"))
    wide = contours(WIDE, "#5f8600", "#050505", 12)
    put(wide, word.crop((20, 60, 1980, 880)), (0.5, 0.52), 0.82, 0, (0, 14, 16, "#000000"))
    fourth = put(contours(CARD, "#93d100", "#b6ff00", 15), art("chrome-sigil"), (0.5, 0.5), 0.94)
    fifth = put(contours(CARD, "#e03fc0", "#ff5ee0", 19), art("chrome-smile"), (0.5, 0.5), 0.9, 10)
    sixth = put(contours(CARD, "#5f8600", "#050505", 23), art("chrome-globe"), (0.5, 0.5), 1.16)
    return [first, second, third, wide, fourth, fifth, sixth]


# The ground of a page, for styles whose own page stands on a photograph or a texture. Words are read on it, so it is quiet.
GROUNDS = {}


def quiet(name, base, strength, blur, at=MID, colour=1.0):
    """A photograph sunk into the base colour, which takes over completely towards the foot."""

    def make_ground():
        size = (1400, 900)
        p = ImageEnhance.Color(fit(rgb(name), size, at).filter(ImageFilter.GaussianBlur(blur))).enhance(colour)
        a, b = np.asarray(p).astype(float), np.array([int(base[i : i + 2], 16) for i in (1, 3, 5)])
        keep = strength * np.clip((1 - np.linspace(0, 1, size[1])) / 0.45, 0, 1)[:, None, None]
        return Image.fromarray((b + (a - b) * keep).clip(0, 255).astype("uint8"))

    return make_ground


GROUNDS["liquid-glass"] = quiet("colorful-flower", "#f6f4fc", 0.3, 5)
GROUNDS["fluent-design"] = quiet("fluent-design-lake", "#eaf0fa", 0.26, 16)
GROUNDS["cyberpunk-ui"] = quiet("cyberpunk-ui-street", "#0d0d0d", 0.26, 3, (0.5, 0.55))
GROUNDS["metalheart"] = quiet("metalheart-p5", "#1a2436", 0.22, 1)


GROUNDS["lain-web"] = quiet("lain-web-room", "#14060b", 0.34, 2, (0.5, 0.3))
GROUNDS["weirdcore"] = quiet("weirdcore-corridor-lawn", "#d3d6d2", 0.34, 2, (0.5, 0.25))


def acid_ground():
    """Lines of equal height that repeat every 700 pixels without a seam."""
    n, r = 700, np.random.default_rng(4)
    y, x = np.mgrid[0 : n * 2, 0 : n * 2] * math.pi / n
    h = sum(r.uniform(0.5, 1) * np.sin(r.integers(1, 4) * x + r.uniform(0, 6)) * np.cos(r.integers(1, 4) * y + r.uniform(0, 6)) for _ in range(6))
    slope = np.hypot(np.roll(h, -1, 0) - h, np.roll(h, -1, 1) - h) * 2 + 1e-5
    away = np.abs((h / 0.2 + 0.5) % 1 - 0.5) * 0.2 / slope
    line = np.clip(1.5 - away, 0, 1)
    return inks(Image.fromarray((line * 255).astype("uint8")).resize((n, n), Image.LANCZOS), "#050505", "#253700")


GROUNDS["acid-graphics"] = acid_ground


# One or two inks
STYLES["duotone"] = treated(
    lambda p, i: inks(grey(p, 1.15), "#1d2a5c", "#ff4f7b", "#a3215c"),
    ("duotone-face", (0.35, 0.45), 1), ("halftone-singer", (0.55, 0.35), 1), ("custom-cursor-2", (0.5, 0.45), 1), ("glitch-effect-man", (0.5, 0.45), 1),
    ("model-pose", (0.45, 0.3), 1.05), ("bust-woman", (0.5, 0.25), 1.1), ("sneakers", (0.6, 0.5), 1),
)
STYLES["classic-mac-ui"] = treated(
    lambda p, i: p.resize(p.size) if i == 0 else diffuse(grey(p, 1.25), 3),
    ("classic-mac-ui-augustus", (0.5, 0.45), 1), ("great-wave", (0.35, 0.4), 1.2), ("view-transitions-flambe", (0.5, 0.4), 1), ("desert-canyons", (0.5, 0.45), 1),
    ("old-computer", (0.48, 0.5), 1.1), ("dithering-cat", (0.5, 0.45), 1.15), ("product-kettle", (0.48, 0.5), 1.2),
)
STYLES["dithering"] = treated(
    lambda p, i: bayer(grey(p, 1.3), 4, "#07203c", "#1aa9ff"),
    ("dithering-cat", (0.5, 0.45), 1.15), ("bust-woman", (0.5, 0.25), 1.15), ("great-wave", (0.35, 0.4), 1.2), ("dithering-cat", (0.55, 0.45), 1),
    ("real-watch", (0.5, 0.55), 1.1), ("desert-canyons", MID, 1), ("classic-mac-ui-augustus", (0.5, 0.45), 1),
)
STYLES["halftone"] = lambda: [
    screen(grey(fit(rgb("halftone-singer"), at=(0.55, 0.35)), 1), 9, 45, "#16130f", "#ffc928"),
    screen(grey(fit(rgb("bust-woman"), at=(0.5, 0.25), zoom=1.1), 1.2), 10, 45, "#1c5fd4", "#f4efe4"),
    screen(grey(fit(rgb("dithering-cat"), at=(0.55, 0.45), zoom=1.2), 1.2), 10, 45, "#16130f", "#f0474b"),
    screen(grey(fit(rgb("glitch-effect-man"), WIDE, (0.5, 0.45)), 1.15), 10, 45, "#16130f", "#ffc928"),
    screen(grey(fit(rgb("duotone-face"), at=(0.35, 0.45)), 1.15), 10, 45, "#f0474b", "#f4efe4"),
    screen(grey(fit(rgb("great-wave"), at=(0.35, 0.4), zoom=1.2), 1.2), 9, 45, "#1c5fd4", "#ffc928"),
    screen(grey(fit(rgb("custom-cursor-3"), at=(0.45, 0.35)), 1.2), 9, 45, "#16130f", "#f4efe4"),
]


@style("pop-art")
def _():
    face = rgb("pop-art-smile").convert("L")

    def print_in(size, colour, light, at=(0.72, 0.4), zoom=1.15, of=None):
        g = fit(of or face, size, at, zoom)
        done = Image.new("RGB", size, colour)
        done.paste(screen(Image.new("L", size, 190), 9, 45, colour, light), (0, 0), g.point(lambda v: 255 if 90 < v < 200 else 0))
        done.paste(Image.new("RGB", size, light), (0, 0), g.point(lambda v: 255 if v >= 200 else 0))
        done.paste(Image.new("RGB", size, "#0a0a0a"), (0, 0), g.point(lambda v: 255 if v <= 90 else 0))
        return done

    pairs = [("#e6007e", "#ffd1ea"), ("#0083d6", "#c9ecff"), ("#e4002b", "#ffe600"), ("#00a34a", "#e2ff9e")]
    cards = [print_in(CARD, *pair) for pair in pairs[:3]]
    row = Image.new("RGB", WIDE, "#0a0a0a")
    for i, pair in enumerate(pairs):
        row.paste(print_in((366, 620), *pair, at=(0.72, 0.4), zoom=1), (i * 378, 0))
    kettle, stone = (grey(rgb(name).filter(ImageFilter.GaussianBlur(2)), 1.2) for name in ("product-kettle", "bust-woman"))
    return cards + [row, print_in(CARD, "#e4002b", "#ffe600", (0.48, 0.5), 1.15, kettle), print_in(CARD, "#00a34a", "#ffd1ea", (0.5, 0.25), 1.1, stone), print_in(CARD, "#7a2cd6", "#9be8ff", (0.45, 0.45), 1.15, grey(rgb("dithering-cat"), 1.4))]


@style("risograph")
def _():
    def press(name, at, zoom, plates, sun):
        """Two drums: the light of the photograph decides the first ink, its shadows the second."""
        g = grey(fit(rgb(name), CARD, at, zoom), 1.15)
        first = grain(inks(g.point(lambda v: int(40 + v * 0.84)), plates[0], "#f6f1e4"), 16)
        second = grain(inks(shift(g, 7, 4).point(lambda v: min(255, int(v * 1.9))), plates[1], "#ffffff"), 16)
        return multiply(first, second, disc(CARD, sun))

    def flower(size, at, zoom, sun):
        pink, blue = (fit(Image.alpha_composite(Image.new("RGBA", art(f"risograph-{ink}").size, paper), art(f"risograph-{ink}")), size, at, zoom) for ink, paper in (("pink", "#f6f1e4"), ("blue", "#ffffff")))
        return grain(multiply(pink, shift(blue, 6, 3), disc(size, sun)), 7)

    def disc(size, sun):
        yellow = Image.new("RGB", size, "#ffffff")
        x, y, d = sun[0] * size[0], sun[1] * size[1], sun[2] * size[1] / 2
        ImageDraw.Draw(yellow).ellipse((x - d, y - d, x + d, y + d), fill="#ffe100")
        return yellow

    return [
        flower(CARD, (0.55, 0.45), 1, (0.84, 0.78, 0.6)),
        press("cat-pet", (0.45, 0.6), 1.1, ("#ff48b0", "#3d5588"), (0.5, 0.82, 0.5)),
        press("flowers-sill", (0.45, 0.45), 1, ("#00a95c", "#ff665e"), (0.78, 0.26, 0.55)),
        flower(WIDE, (0.5, 0.45), 1, (0.86, 0.42, 0.8)),
        press("salad", (0.85, 0.55), 1.5, ("#ff665e", "#00838a"), (0.2, 0.28, 0.6)),
        press("desert-canyons", MID, 1, ("#0078bf", "#ff48b0"), (0.72, 0.24, 0.42)),
        press("product-lamp", MID, 1, ("#ff48b0", "#0078bf"), (0.68, 0.6, 0.55)),
    ]


@style("constructivism")
def _():
    paper, ink, red = "#efe4cc", "#141210", "#d1261b"

    def poster(name, size, at, zoom, disc, bar, cut=105):
        done = Image.new("RGB", size, paper)
        d = ImageDraw.Draw(done)
        w, h = size
        x, y, r = disc[0] * w, disc[1] * h, disc[2] * h / 2
        d.ellipse((x - r, y - r, x + r, y + r), fill=red)
        figure = grey(rgb(name), 1.2).point(lambda v: 255 if v > cut else 0)
        fh = int(h * zoom)
        figure = figure.resize((int(figure.width * fh / figure.height), fh), Image.LANCZOS)
        card = inks(figure, ink, paper).convert("RGBA").rotate(-6, Image.BICUBIC, expand=True)
        done.paste(card, (int(at[0] * w - card.width / 2), int(at[1] * h - card.height / 2)), card)
        d = ImageDraw.Draw(done)
        bx, by, t = bar
        d.polygon([(bx * w, by * h), (w, (by - 0.34) * h), (w, (by - 0.34 + t) * h), (bx * w, (by + t) * h)], fill=red)
        d.polygon([(0, 0.97 * h), (w * 0.3, 0.86 * h), (w * 0.3, 0.93 * h), (0, 1.04 * h)], fill=ink)
        return grain(done, 6)

    return [
        poster("constructivism-reader", CARD, (0.5, 0.5), 1.02, (0.62, 0.45, 0.95), (0.62, 0.98, 0.06), 128),
        poster("custom-cursor-2", CARD, (0.55, 0.5), 1.1, (0.28, 0.36, 0.7), (0.5, 0.92, 0.1)),
        poster("punk-zine-knees", CARD, (0.48, 0.5), 1.05, (0.72, 0.4, 0.8), (0.55, 0.9, 0.08), 128),
        poster("constructivism-reader", WIDE, (0.5, 0.5), 1.08, (0.62, 0.48, 1.05), (0.64, 0.98, 0.08), 128),
        poster("bust-woman", CARD, (0.42, 0.5), 1.5, (0.7, 0.4, 0.9), (0.55, 0.94, 0.09), 110),
        poster("smooth-scroll-skylight", CARD, (0.5, 0.5), 1.06, (0.24, 0.62, 0.75), (0.5, 0.5, 0.07), 110),
        poster("punk-zine-amp", CARD, (0.5, 0.48), 0.86, (0.34, 0.5, 0.95), (0.6, 0.96, 0.08), 128),
    ]


# Signals and screens
@style("glitch-effect")
def _():
    def broken(name, size, at, zoom, seed):
        r = np.random.default_rng(seed)
        a = np.asarray(grey(fit(rgb(name), size, at, zoom)).point(lambda v: int(255 * (v / 255) ** 0.8))).copy()
        y = 0
        while y < size[1]:
            h = int(r.integers(6, 64))
            if r.random() < 0.45:
                a[y : y + h] = np.roll(a[y : y + h], int(r.normal(0, 46)), axis=1)
            y += h
        red, cyan = np.roll(a, -11, 1), np.roll(a, 11, 1)
        done = np.dstack([red, cyan, cyan]).astype(float)
        done[::4] *= 0.55
        for _ in range(4):
            top = int(r.integers(0, size[1] - 20))
            done[top : top + int(r.integers(4, 18))] = (5, 5, 8)
        return Image.fromarray(np.clip(done, 0, 255).astype("uint8"))

    return [broken("glitch-effect-man", CARD, (0.5, 0.5), 1.2, 2), broken("bust-woman", CARD, (0.5, 0.25), 1.1, 5), broken("duotone-face", CARD, (0.35, 0.45), 1, 11), broken("glitch-effect-man", WIDE, (0.5, 0.45), 1, 8), broken("classic-mac-ui-augustus", CARD, (0.5, 0.45), 1, 14), broken("halftone-singer", CARD, (0.55, 0.35), 1, 17), broken("old-computer", CARD, (0.48, 0.5), 1.1, 23)]


@style("cybercore")
def _():
    def night(size, seed):
        r = np.random.default_rng(seed)
        y, x = np.mgrid[0 : size[1], 0 : size[0]]
        glow = np.exp(-(((x / size[0] - 0.5) * 2) ** 2 + ((y / size[1] - 0.5) * 2) ** 2) * 1.5)[..., None]
        ground = Image.fromarray((np.array([2, 5, 38]) + glow * np.array([8, 42, 170])).clip(0, 255).astype("uint8"))
        d = ImageDraw.Draw(ground)
        for k in range(-20, 21):
            d.line((size[0] / 2 + k * 22, size[1] * 0.68, size[0] / 2 + k * 190, size[1]), fill="#1d5cff")
        for k in range(1, 9):
            v = size[1] * (0.68 + 0.32 * (k / 8) ** 2)
            d.line((0, v, size[0], v), fill="#1d5cff")
        for _ in range(26):
            sx, sy, s = r.uniform(0, size[0]), r.uniform(0, size[1] * 0.62), r.choice([2, 3, 9])
            d.line((sx - s, sy, sx + s, sy), fill="#d8f4ff")
            d.line((sx, sy - s, sx, sy + s), fill="#d8f4ff")
        return ground

    def lines(picture):
        a = np.asarray(picture.convert("RGB")).astype(float)
        a[::4] *= 0.72
        return Image.fromarray(a.astype("uint8"))

    def halo(ground, centre, radius, tilt):
        ring = Image.new("RGBA", ground.size)
        x, y, r = centre[0] * ground.width, centre[1] * ground.height, radius * ground.height
        ImageDraw.Draw(ring).ellipse((x - r * 1.5, y - r * 0.34, x + r * 1.5, y + r * 0.34), outline="#5df2ff", width=7)
        ring = ring.rotate(tilt, Image.BICUBIC, center=(x, y))
        ground.paste(ring.filter(ImageFilter.GaussianBlur(9)), (0, 0), ring.filter(ImageFilter.GaussianBlur(9)))
        ground.paste(ring, (0, 0), ring)

    earth = art("blue-marble")
    d = Image.new("L", earth.size)
    ImageDraw.Draw(d).ellipse((32, 28, earth.width - 32, earth.height - 32), fill=255)
    earth.putalpha(d.filter(ImageFilter.GaussianBlur(1)))
    bust = art("bust-woman-cutout")
    cold = inks(grey(bust.convert("RGB"), 1.2), "#020a4a", "#e6fbff", "#2c7bff").convert("RGBA")
    cold.putalpha(bust.getchannel("A"))
    disc = art("silicon-dreams-disc")

    def icy(name):
        piece = art(name)
        tinted = inks(grey(piece.convert("RGB"), 1.1), "#03104f", "#f0fdff", "#3f8cff").convert("RGBA")
        tinted.putalpha(piece.getchannel("A"))
        return tinted

    out = []
    for size, piece, height, centre, ring in ((CARD, earth, 0.78, (0.5, 0.48), True), (CARD, cold, 1.25, (0.5, 0.72), False), (CARD, disc, 0.74, (0.5, 0.47), False), (WIDE, earth, 0.86, (0.5, 0.48), True), (CARD, icy("chrome-globe"), 1.0, MID, False), (CARD, icy("candy-phone"), 0.9, MID, True), (CARD, icy("chrome-heart"), 0.96, MID, False)):
        ground = night(size, len(out))
        put(ground, piece, centre, height, 0, (0, 0, 26, "#1aa0ff"))
        if ring:
            halo(ground, centre, height / 2, 16)
        out.append(lines(ground))
    return out


@style("cyberpunk-ui")
def _():
    def hud(name, size, at, zoom, grade=None):
        p = ImageEnhance.Contrast(fit(rgb(name), size, at, zoom)).enhance(1.12)
        if grade:
            p = Image.blend(p, inks(grey(p, 1.2), "#05020f", "#39f3ff", "#c01a8f"), grade)
        d = ImageDraw.Draw(p, "RGBA")
        w, h = size
        for y in range(0, h, 4):
            d.line((0, y, w, y), fill=(0, 0, 0, 70))
        for x, y, sx, sy in ((28, 28, 1, 1), (w - 28, 28, -1, 1), (28, h - 28, 1, -1), (w - 28, h - 28, -1, -1)):
            d.line((x, y, x + 46 * sx, y), fill="#00f0ff", width=4)
            d.line((x, y, x, y + 46 * sy), fill="#00f0ff", width=4)
        return p

    return [hud("cyberpunk-ui-street", CARD, (0.5, 0.82), 1), hud("cyberpunk-ui-street", CARD, (0.6, 0.35), 1.1), hud("custom-cursor-2", CARD, (0.5, 0.45), 1, 0.9), hud("cyberpunk-ui-street", WIDE, (0.5, 0.62), 1), hud("lain-web-node", CARD, MID, 1, 0.9), hud("cyberpunk-ui-street", CARD, (0.15, 0.5), 2), hud("glitch-effect-man", CARD, (0.5, 0.5), 1.2, 0.95)]


# Cut and paste
@style("collage")
def _():
    torn = art("punk-zine-scrap-torn")

    def paper(piece, width=26):
        """A white torn edge around a rectangular picture."""
        w, h = piece.size
        big = torn.crop(torn.getbbox()).resize((w + width * 2, h + width * 2), Image.LANCZOS)
        edge = Image.new("RGBA", big.size, "#fbf7ec")
        edge.putalpha(big.getchannel("A"))
        inner = big.getchannel("A").resize((w, h), Image.LANCZOS)
        edge.paste(piece.convert("RGB"), (width, width), inner)
        return edge

    def tape(ground, x, y, turn):
        strip = Image.new("RGBA", (int(ground.height * 0.26), int(ground.height * 0.07)), (240, 219, 140, 205)).rotate(turn, Image.BICUBIC, expand=True)
        ground.paste(strip, (int(ground.width * x - strip.width / 2), int(ground.height * y - strip.height / 2)), strip)

    dark = (6, 10, 10, "#00000066")
    fenton, roses = rgb("fenton").crop((40, 40, 441, 560)), rgb("collage-roses").crop((30, 30, 870, 626))
    marble = art("bust-woman-cutout")
    stone = inks(grey(marble.convert("RGB"), 1.1), "#3a332b", "#fbf6ea").convert("RGBA")
    stone.putalpha(marble.getchannel("A"))
    first = Image.new("RGB", CARD, "#2f7f78")
    put(first, paper(roses), (0.68, 0.6), 0.72, 7, dark)
    put(first, paper(fenton), (0.36, 0.5), 0.94, -4, dark)
    tape(first, 0.36, 0.07, 5)
    second = Image.new("RGB", CARD, "#e9b93c")
    ImageDraw.Draw(second).ellipse((220, 40, 640, 460), fill="#c8313a")
    put(second, paper(fit(rgb("library-books"), (700, 300))), (0.5, 0.86), 0.42, -3, dark)
    put(second, stone, (0.5, 0.56), 1.0, 3, dark)
    third = Image.new("RGB", CARD, "#d98f86")
    put(third, paper(fit(rgb("great-wave"), (600, 420))), (0.42, 0.46), 0.74, -6, dark)
    put(third, paper(rgb("collage-roses").crop((60, 200, 460, 600))), (0.74, 0.62), 0.6, 8, dark)
    tape(third, 0.3, 0.12, -12)
    wide = Image.new("RGB", WIDE, "#2f7f78")
    ImageDraw.Draw(wide).ellipse((640, 20, 1180, 560), fill="#e9b93c")
    put(wide, paper(roses), (0.78, 0.52), 0.84, 6, dark)
    put(wide, paper(fenton), (0.22, 0.52), 0.94, -5, dark)
    put(wide, stone, (0.51, 0.62), 1.15, 2, dark)
    tape(wide, 0.22, 0.08, 6)
    fourth = Image.new("RGB", CARD, "#e8ddc4")
    ImageDraw.Draw(fourth).rectangle((0, 0, 300, 600), fill="#c8313a")
    put(fourth, paper(fit(rgb("desert-canyons"), (560, 400))), (0.56, 0.5), 0.72, 4, dark)
    put(fourth, art("indie-web-revival-luna"), (0.34, 0.46), 0.62, -12, dark)
    fifth = Image.new("RGB", CARD, "#3a5fa8")
    put(fifth, paper(fit(rgb("library-books"), (620, 420))), (0.4, 0.44), 0.74, -7, dark)
    put(fifth, dyed("acid-graphics-hand", "#f6efd9"), (0.66, 0.66), 0.66, 6, dark)
    tape(fifth, 0.22, 0.12, 14)
    sixth = Image.new("RGB", CARD, "#2b2b2b")
    ImageDraw.Draw(sixth).ellipse((60, 60, 520, 520), fill="#e9b93c")
    put(sixth, paper(fit(rgb("flowers-sill"), (460, 520))), (0.68, 0.5), 0.9, 5, dark)
    put(sixth, paper(fit(rgb("dithering-cat"), (420, 380), (0.5, 0.45))), (0.3, 0.56), 0.66, -6, dark)
    return [first, second, third, wide, fourth, fifth, sixth]


@style("punk-zine")
def _():
    paper, ink, red = "#f3f0e6", "#111111", "#c4161c"
    dog, amp, knees, oxen = (art(f"punk-zine-{n}") for n in ("singer", "amp", "knees", "oxen"))

    def rays(size, a, b, centre=(0.5, 0.6), n=18):
        done = Image.new("RGB", size, a)
        d = ImageDraw.Draw(done)
        x, y, r = centre[0] * size[0], centre[1] * size[1], sum(size)
        for k in range(n):
            t = 2 * math.pi * k / n
            d.polygon([(x, y), (x + r * math.cos(t), y + r * math.sin(t)), (x + r * math.cos(t + math.pi / n), y + r * math.sin(t + math.pi / n))], fill=b)
        return done

    def toner(p, seed=1):
        r = np.random.default_rng(seed)
        a = np.asarray(p.convert("RGB")).copy()
        for _ in range(900):
            x, y, s = r.integers(0, p.width - 4), r.integers(0, p.height - 4), r.integers(1, 4)
            a[y : y + s, x : x + s] = (243, 240, 230) if r.random() < 0.55 else (17, 17, 17)
        return Image.fromarray(a)

    first = put(rays(CARD, paper, red), dog, (0.52, 0.56), 1.06)
    second = put(rays(CARD, ink, paper, (0.5, 0.5), 22), amp, (0.5, 0.52), 0.86, -5)
    third = put(Image.new("RGB", CARD, red), knees, (0.5, 0.5), 1.02, 4)
    wide = rays(WIDE, ink, paper, (0.5, 0.7), 26)
    put(wide, oxen, (0.5, 0.93), 0.3, -1)
    put(wide, amp, (0.2, 0.55), 0.74, -7)
    put(wide, knees, (0.82, 0.5), 0.92, 6)
    put(wide, dog, (0.53, 0.5), 1.02)
    boot = art("punk-zine-knees")
    boot = boot.crop((0, int(boot.height * 0.55), boot.width, boot.height))

    def red_label(piece):
        """A drawing printed on a red sheet."""
        sheet = Image.new("RGBA", (piece.width + 80, piece.height + 60), red)
        sheet.paste(piece, (40, 30), piece)
        return sheet

    fourth = put(rays(CARD, red, ink, (0.5, 0.9), 20), oxen, (0.5, 0.56), 0.46, -4)
    fifth = put(rays(CARD, paper, ink, (0.5, 0.45), 16), red_label(dyed("acid-graphics-hand", ink)), (0.52, 0.52), 0.8, -8)
    sixth = put(Image.new("RGB", CARD, paper), boot, (0.5, 0.52), 0.94, -5)
    return [toner(p, i) for i, p in enumerate((first, second, third, wide, fourth, fifth, sixth))]


@style("neo-gothic")
def _():
    def chapel(size, arch=None):
        """A dark wall with a pattern of lozenges, and a red pointed arch."""
        done = Image.new("RGB", size, "#14100e")
        d = ImageDraw.Draw(done)
        for x in range(-size[1], size[0] + size[1], 34):
            d.line((x, 0, x + size[1], size[1]), fill="#241c17", width=2)
            d.line((x, size[1], x + size[1], 0), fill="#241c17", width=2)
        if arch:
            mask = Image.new("L", size)
            m = ImageDraw.Draw(mask)
            x, w, top = arch[0] * size[0], arch[1] * size[1], arch[2] * size[1]
            for grow, colour in ((26, "#b79a5b"), (18, "#14100e"), (11, "#8f1d1f")):
                half, spring = w / 2 + grow, top + w * 0.85
                left = Image.new("L", size)
                ImageDraw.Draw(left).ellipse((x - half, spring - half * 2, x + half * 3, spring + half * 2), fill=255)
                right = Image.new("L", size)
                ImageDraw.Draw(right).ellipse((x - half * 3, spring - half * 2, x + half, spring + half * 2), fill=255)
                shape = ImageChops.multiply(left, right)
                ImageDraw.Draw(shape).rectangle((0, spring, size[0], size[1]), fill=0)
                ImageDraw.Draw(shape).rectangle((x - half, spring, x + half, size[1]), fill=255)
                done.paste(Image.new("RGB", size, colour), (0, 0), shape)
        return done

    first = put(chapel(CARD, (0.5, 0.72, 0.06)), art("neo-gothic-censer"), (0.5, 0.56), 0.94)
    second = put(chapel(CARD, (0.5, 0.72, 0.06)), art("neo-gothic-lions"), (0.5, 0.6), 0.74)
    third = put(chapel(CARD, (0.5, 0.72, 0.06)), art("neo-gothic-owls"), (0.5, 0.58), 0.84)
    wide = chapel(WIDE, (0.5, 0.8, 0.05))
    put(wide, art("neo-gothic-bears"), (0.17, 0.56), 0.72)
    put(wide, ImageOps.mirror(art("neo-gothic-salamander")), (0.83, 0.56), 0.76)
    put(wide, art("neo-gothic-censer"), (0.5, 0.56), 0.98)
    others = [put(chapel(CARD, (0.5, 0.72, 0.06)), art(f"neo-gothic-{name}"), (0.5, 0.6), height) for name, height in (("bears", 0.74), ("salamander", 0.72), ("cock", 0.76))]
    return [first, second, third, wide, *others]


@style("indie-web-revival")
def _():
    def drawer(names, size, heights):
        """Moths pinned in a wooden drawer lined with cream paper."""
        done = Image.new("RGB", size, "#8a5127")
        d = ImageDraw.Draw(done)
        for k, c in enumerate(("#5b2f12", "#b87437", "#8a5127", "#5b2f12")):
            d.rectangle((k * 9, k * 9, size[0] - 1 - k * 9, size[1] - 1 - k * 9), outline=c, width=9)
        d.rectangle((36, 36, size[0] - 37, size[1] - 37), fill="#f7edcf")
        for i, name in enumerate(names):
            x = (i + 0.5) / len(names) * 0.9 + 0.05
            put(done, art(f"indie-web-revival-{name}"), (x, 0.47), heights[i], 0, (4, 8, 6, "#3a240f88"))
            lx, ly = x * size[0], size[1] * 0.86
            d.rectangle((lx - 70, ly - 15, lx + 70, ly + 15), fill="#ffffff", outline="#8a5127", width=3)
            d.line((lx - 46, ly, lx + 46, ly), fill="#5b2f12", width=3)
        return done

    porch = art("indie-web-revival-porch")
    wide = Image.new("RGB", WIDE, "#2a1a6e")
    wide.paste(porch.convert("RGB").resize((2640, 620), Image.NEAREST).crop((1140, 0, 2640, 620)), (0, 0))
    return [drawer(["luna"], CARD, [0.68]), drawer(["io"], CARD, [0.5]), drawer(["tiger", "underwing"], CARD, [0.3, 0.28]), wide, drawer(["regal"], CARD, [0.5]), drawer(["sphinx"], CARD, [0.44]), drawer(["clearwing", "bella"], CARD, [0.28, 0.28])]


@style("infinite-canvas")
def _():
    blue = "#4f63f0"

    def board(size, pieces, note=None, pointer=None):
        done = Image.new("RGB", size, "#f6f6f4")
        d = ImageDraw.Draw(done)
        for x in range(14, size[0], 28):
            for y in range(14, size[1], 28):
                d.ellipse((x - 1.5, y - 1.5, x + 1.5, y + 1.5), fill="#cfd0cc")
        if note:
            x, y, s, c = note
            x, y, s = x * size[0], y * size[1], s * size[1]
            d.rectangle((x + 4, y + 7, x + s + 4, y + s + 7), fill="#dcdcd6")
            d.rectangle((x, y, x + s, y + s), fill=c)
            for k, w in enumerate((0.7, 0.55, 0.62)):
                d.line((x + s * 0.13, y + s * (0.25 + k * 0.2), x + s * (0.13 + w), y + s * (0.25 + k * 0.2)), fill="#33322e", width=5)
        for name, (x, y, w, h), chosen in pieces:
            x, y, w, h = (int(v) for v in (x * size[0], y * size[1], w * size[0], h * size[1]))
            done.paste(fit(rgb(name), (w, h)), (x, y))
            if chosen:
                d.rectangle((x - 3, y - 3, x + w + 2, y + h + 2), outline=blue, width=4)
                for hx in (x - 2, x + w):
                    for hy in (y - 2, y + h):
                        d.rectangle((hx - 8, hy - 8, hx + 8, hy + 8), fill="#ffffff", outline=blue, width=4)
        if pointer:
            x, y = pointer[0] * size[0], pointer[1] * size[1]
            d.polygon([(x, y), (x + 13, y + 40), (x + 20, y + 22), (x + 39, y + 15)], fill="#e2542b", outline="#ffffff")
        return done

    return [
        board(CARD, [("infinite-canvas-dunes", (0.1, 0.12, 0.66, 0.7), True)], (0.72, 0.6, 0.3, "#ffe27a"), (0.79, 0.44)),
        board(CARD, [("flowers-sill", (0.24, 0.1, 0.62, 0.78), True)], (0.05, 0.14, 0.32, "#bdf0d0"), (0.9, 0.82)),
        board(CARD, [("ceramics", (0.07, 0.1, 0.48, 0.48), False), ("library-books", (0.42, 0.42, 0.5, 0.48), True)], (0.62, 0.08, 0.26, "#ffc2d4")),
        board(WIDE, [("infinite-canvas-dunes", (0.05, 0.12, 0.32, 0.58), False), ("flowers-sill", (0.42, 0.1, 0.33, 0.8), True)], (0.8, 0.2, 0.34, "#ffe27a"), (0.755, 0.8)),
        board(CARD, [("product-lamp", (0.3, 0.1, 0.6, 0.62), True)], (0.07, 0.5, 0.34, "#ffd0a8"), (0.84, 0.66)),
        board(CARD, [("great-wave", (0.08, 0.2, 0.54, 0.6), True), ("salad", (0.66, 0.1, 0.27, 0.34), False)], (0.68, 0.54, 0.3, "#cfe0ff"), (0.57, 0.76)),
        board(CARD, [("cat-pet", (0.07, 0.08, 0.4, 0.84), False), ("sneakers", (0.51, 0.08, 0.42, 0.4), True)], (0.56, 0.54, 0.32, "#d9f5b0"), (0.88, 0.42)),
    ]


@style("maximalism-web")
def _():
    def ground(size, a, b, kind):
        done = Image.new("RGB", size, a)
        d = ImageDraw.Draw(done)
        if kind == "dots":
            for i, x in enumerate(range(0, size[0] + 40, 40)):
                for y in range(0 if i % 2 else 20, size[1] + 40, 40):
                    d.ellipse((x - 11, y - 11, x + 11, y + 11), fill=b)
        elif kind == "stripes":
            for x in range(-size[1], size[0], 76):
                d.polygon([(x, size[1]), (x + 38, size[1]), (x + 38 + size[1], 0), (x + size[1], 0)], fill=b)
        else:
            for x in range(0, size[0], 50):
                for y in range(0, size[1], 50):
                    if (x + y) // 50 % 2:
                        d.rectangle((x, y, x + 49, y + 49), fill=b)
        return done

    def cut(name, size, at, shape, zoom=1):
        """A photograph in a shape with a thick black line."""
        p = ImageEnhance.Color(fit(rgb(name), (size, size), at, zoom)).enhance(1.5).convert("RGBA")
        mask = Image.new("L", (size, size))
        d = ImageDraw.Draw(mask)
        c = size / 2
        if shape == "round":
            points = [(c + (c - 6) * math.cos(t), c + (c - 6) * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 90)]
        else:
            points = [(c + (c - 6) * (1 if k % 2 else 0.8) * math.cos(math.pi * k / 14), c + (c - 6) * (1 if k % 2 else 0.8) * math.sin(math.pi * k / 14)) for k in range(28)]
        d.polygon(points, fill=255)
        ImageDraw.Draw(p).line([*points, points[0], points[1]], fill="#0c0c0c", width=14, joint="curve")
        p.putalpha(mask)
        return p

    hard = (10, 10, 0, "#0c0c0c")
    first = put(ground(CARD, "#ff5cb8", "#ffffff", "dots"), cut("flowers-sill", 560, (0.45, 0.35), "round", 1.2), (0.5, 0.5), 0.9, 0, hard)
    second = put(ground(CARD, "#c6ff00", "#0c0c0c", "check"), cut("sneakers", 560, (0.6, 0.45), "star"), (0.5, 0.5), 0.98, 8, hard)
    third = put(ground(CARD, "#ff7a00", "#ffd400", "stripes"), cut("cat-pet", 560, (0.45, 0.6), "round"), (0.5, 0.5), 0.9, 0, hard)
    wide = ground(WIDE, "#7b4dff", "#ff7a00", "stripes")
    put(wide, cut("sneakers", 600, (0.6, 0.45), "star"), (0.2, 0.52), 0.94, -6, hard)
    put(wide, cut("cat-pet", 600, (0.45, 0.6), "star"), (0.8, 0.5), 0.94, 7, hard)
    put(wide, cut("flowers-sill", 640, (0.45, 0.35), "round", 1.2), (0.5, 0.5), 0.97, 0, hard)
    fourth = put(ground(CARD, "#7b4dff", "#ffd400", "dots"), cut("salad", 560, (0.85, 0.55), "star", 1.7), (0.5, 0.5), 0.98, -6, hard)
    fifth = put(ground(CARD, "#00c2b8", "#ff5cb8", "stripes"), cut("colorful-flower", 560, MID, "round"), (0.5, 0.5), 0.9, 0, hard)
    sixth = put(ground(CARD, "#ffd400", "#ff2b2b", "check"), cut("desert-canyons", 560, MID, "star"), (0.5, 0.5), 0.98, 5, hard)
    return [first, second, third, wide, fourth, fifth, sixth]


@style("scene-myspace")
def _():
    leopard = rgb("scene-myspace-leopard")
    wide = fit(leopard, WIDE)
    wide = multiply(wide, Image.new("RGB", WIDE, "#c9c9c9"))
    frame = lambda p, colour="#000000": ImageOps.expand(p.convert("RGB"), 12, colour).convert("RGBA")
    put(wide, frame(fit(rgb("scene-myspace-moxie"), (460, 520), (0.5, 0.45))), (0.27, 0.5), 0.9, -4, (8, 8, 0, "#000000"))
    put(wide, frame(rgb("scene-myspace-pet")), (0.7, 0.5), 0.9, 5, (8, 8, 0, "#000000"))
    friends = rgb("scene-myspace-friends")
    side = friends.height
    more = []
    for k in (2, 6, 0):
        g = multiply(fit(leopard), Image.new("RGB", CARD, "#d9d9d9")) if k != 6 else Image.new("RGB", CARD, "#ff1493")
        more.append(put(g, frame(friends.crop((k * side, 0, (k + 1) * side, side))), (0.5, 0.5), 0.88, (-5, 4, 6)[len(more)], (10, 10, 0, "#000000")))
    return [fit(rgb("scene-myspace-moxie"), at=(0.5, 0.45)), fit(rgb("scene-myspace-pet"), at=(0.5, 0.45)), fit(rgb("scene-myspace-flyer-en"), at=(0.5, 0.45)), wide, *more]


@style("seapunk")
def _():
    water = tile(rgb("seapunk-water"), WIDE)
    first = put(water.crop((0, 0, *CARD)).copy(), art("seapunk-hero"), (0.5, 0.5), 1.08)
    sky = fit(rgb("seapunk-avatar"))
    second = put(sky, art("seapunk-nautilus"), (0.5, 0.52), 0.82, 0, (0, 16, 16, "#10005a88"))
    third = Image.new("RGB", CARD, "#d4108f")
    for y in range(CARD[1]):
        t = y / CARD[1]
        ImageDraw.Draw(third).line((0, y, CARD[0], y), fill=(int(255 - 190 * t), int(95 + 130 * t), int(190 + 45 * t)))
    for name, c, h in (("palm", (0.2, 0.58), 0.72), ("palm", (0.82, 0.6), 0.66), ("pyramid", (0.5, 0.6), 0.74), ("buoy", (0.76, 0.83), 0.3)):
        put(third, art(f"seapunk-{name}"), c, h, 0, (0, 8, 10, "#10005a66"))
    def dive(seed, a, b):
        r = np.random.default_rng(seed)
        t = np.linspace(0, 1, CARD[1])[:, None, None]
        ca, cb = (np.array([int(c[i : i + 2], 16) for i in (1, 3, 5)]) for c in (a, b))
        g = Image.fromarray(np.broadcast_to(ca + (cb - ca) * t, (CARD[1], CARD[0], 3)).astype("uint8"))
        for _ in range(4):
            put(g, art("seapunk-bubbles"), (r.uniform(0, 1), r.uniform(0, 1)), r.uniform(0.15, 0.4))
        return g

    soft = (0, 14, 14, "#10005a77")
    fourth = put(put(dive(3, "#00e5d0", "#2b1aa8"), art("seapunk-coral"), (0.24, 0.72), 0.66), art("seapunk-flip"), (0.56, 0.44), 0.66, 8, soft)
    fifth = put(tile(rgb("seapunk-water"), CARD), art("seapunk-yinyang"), (0.5, 0.5), 0.74, 0, soft)
    sixth = put(put(dive(8, "#ff8ad8", "#4a1ad0"), art("seapunk-wire"), (0.5, 0.42), 0.72), art("seapunk-conch"), (0.76, 0.76), 0.42, 0, soft)
    return [first, second, third, fit(rgb("seapunk-scene"), WIDE, (0.5, 0.62)), fourth, fifth, sixth]


@style("vaporwave")
def _():
    def plaza(size, top="#ff8ad8", low="#8fd3ff"):
        w, h = size
        t = np.linspace(0, 1, h)[:, None, None]
        a, b = (np.array([int(c[i : i + 2], 16) for i in (1, 3, 5)]) for c in (top, low))
        done = Image.fromarray(np.broadcast_to(a + (b - a) * t, (h, w, 3)).astype("uint8"))
        d = ImageDraw.Draw(done)
        flat = h * 0.66
        rows = [flat + (h - flat) * (k / 9) ** 1.8 for k in range(10)]
        for r in range(9):
            for c in range(-16, 16):
                if (r + c) % 2:
                    continue
                spread = lambda y: w * (0.03 + 0.16 * (y - flat) / (h - flat))
                s, e = spread(rows[r]), spread(rows[r + 1])
                d.polygon([(w / 2 + c * s, rows[r]), (w / 2 + (c + 1) * s, rows[r]), (w / 2 + (c + 1) * e, rows[r + 1]), (w / 2 + c * e, rows[r + 1])], fill="#ffd9f4")
        return done

    def windows(done, x, y, w, h, n):
        d = ImageDraw.Draw(done)
        for k in range(n):
            px, py = int((x + k * 0.035) * done.width), int((y + k * 0.06) * done.height)
            pw, ph = int(w * done.height), int(h * done.height)
            d.rectangle((px, py, px + pw, py + ph), fill="#c9c9cf", outline="#3c1a66", width=2)
            d.rectangle((px + 4, py + 4, px + pw - 4, py + 26), fill="#5b2bd0")
            d.rectangle((px + 5, py + 30, px + pw - 5, py + ph - 5), fill="#27c7e8" if k % 2 else "#ff7fd0")

    bust, palm, pyramid = art("bust-woman-cutout"), art("seapunk-palm"), art("seapunk-pyramid")
    first = plaza(CARD)
    windows(first, 0.12, 0.08, 0.62, 0.62, 5)
    put(first, bust, (0.58, 0.64), 1.22)
    second = plaza(CARD, "#b18cff", "#ffb3e6")
    ImageDraw.Draw(second).ellipse((250, 50, 590, 390), fill="#ffe08a")
    put(second, palm, (0.24, 0.5), 0.82)
    put(second, palm, (0.8, 0.54), 0.74)
    put(second, pyramid, (0.52, 0.56), 0.5)
    third = plaza(CARD, "#7fe0ff", "#ff9ade")
    for dx, tint in ((-70, "#00e5ff"), (70, "#ff3fb4")):
        ghost = Image.new("RGBA", bust.size, tint)
        ghost.putalpha(bust.getchannel("A").point(lambda v: v * 0.55))
        put(third, ghost, (0.5 + dx / CARD[0], 0.78), 1.6)
    put(third, bust, (0.5, 0.78), 1.6)
    wide = plaza(WIDE)
    windows(wide, 0.06, 0.1, 0.66, 0.6, 5)
    put(wide, palm, (0.9, 0.5), 0.9)
    put(wide, pyramid, (0.76, 0.58), 0.52)
    put(wide, bust, (0.48, 0.66), 1.24)
    fourth = plaza(CARD, "#ffb0c8", "#b9a0ff")
    ImageDraw.Draw(fourth).ellipse((300, 60, 680, 440), fill="#ff6fb5")
    put(fourth, art("marble-column"), (0.46, 0.5), 1.14)
    put(fourth, palm, (0.8, 0.56), 0.7)
    fifth = put(plaza(CARD, "#5ad0ff", "#ffb3e6"), art("old-computer"), (0.52, 0.52), 0.98)
    sixth = plaza(CARD, "#7a5cff", "#ff8fd0")
    windows(sixth, 0.44, 0.08, 0.6, 0.5, 4)
    put(sixth, art("seapunk-flip"), (0.38, 0.5), 0.66, 10)
    return [first, second, third, wide, fourth, fifth, sixth]


@style("frutiger-aero")
def _():
    def bubbles(p, places):
        for x, y, size in places:
            s = int(size * p.height)
            yy, xx = np.mgrid[0:s, 0:s] / s - 0.5
            r = np.hypot(xx, yy) * 2
            rim = np.clip((r - 0.62) / 0.38, 0, 1) ** 2 * 0.75
            shine = np.exp(-(((xx + 0.2) / 0.13) ** 2 + ((yy + 0.24) / 0.09) ** 2)) * 0.95
            low = np.exp(-(((xx - 0.18) / 0.2) ** 2 + ((yy - 0.3) / 0.07) ** 2)) * 0.5
            alpha = np.where(r < 1, np.clip(rim + shine + low + 0.07, 0, 1), 0)
            b = np.dstack([np.full((s, s), 236), np.full((s, s), 250), np.full((s, s), 255), alpha * 255]).astype("uint8")
            b = Image.fromarray(b, "RGBA")
            p.paste(b, (int(x * p.width - s / 2), int(y * p.height - s / 2)), b)
        return p

    def bright(name, size, at, zoom=1, flare=(0.8, 0.12)):
        p = ImageEnhance.Color(ImageEnhance.Brightness(fit(rgb(name), size, at, zoom)).enhance(1.22)).enhance(1.45)
        y, x = np.mgrid[0 : size[1], 0 : size[0]]
        glow = np.exp(-(((x / size[0] - flare[0]) * size[0] / size[1]) ** 2 + (y / size[1] - flare[1]) ** 2) * 7)
        sky = np.clip(1 - y / size[1] * 2, 0, 1) * 0.45
        a = np.asarray(p).astype(float)
        a += (np.array([90, 200, 255]) - a) * sky[..., None]
        a += (255 - a) * glow[..., None]
        return Image.fromarray(a.clip(0, 255).astype("uint8"))

    return [
        bubbles(bright("frutiger-aero-valley", CARD, (0.6, 0.6)), [(0.3, 0.4, 0.44), (0.62, 0.24, 0.2), (0.78, 0.62, 0.3), (0.12, 0.76, 0.16)]),
        bubbles(bright("fluent-design-lake", CARD, (0.5, 0.45), 1, (0.2, 0.1)), [(0.66, 0.44, 0.5), (0.3, 0.68, 0.24), (0.16, 0.34, 0.14)]),
        bubbles(bright("colorful-flower", CARD, (0.6, 0.5), 1.2), [(0.34, 0.5, 0.42), (0.7, 0.3, 0.24), (0.84, 0.74, 0.2)]),
        bubbles(bright("frutiger-aero-valley", WIDE, (0.6, 0.55)), [(0.2, 0.44, 0.48), (0.42, 0.24, 0.2), (0.62, 0.6, 0.34), (0.9, 0.5, 0.24), (0.07, 0.76, 0.18)]),
        bubbles(bright("scroll-driven-animation-waves", CARD, MID, 1, (0.3, 0.08)), [(0.5, 0.5, 0.56), (0.18, 0.7, 0.22), (0.82, 0.26, 0.26)]),
        bubbles(bright("flowers-sill", CARD, (0.45, 0.35), 1.1), [(0.2, 0.3, 0.3), (0.66, 0.62, 0.4)]),
        bubbles(bright("blue-marble", CARD, MID, 1, (0.2, 0.15)), [(0.16, 0.66, 0.3), (0.84, 0.3, 0.34), (0.74, 0.8, 0.18)]),
    ]


@style("liquid-glass")
def _():
    def lens(p, x, y, w, h):
        """A drop of glass: what is under it is larger, sharper at the edge, and has a light rim."""
        W, H = int(w * p.height), int(h * p.height)
        px, py = int(x * p.width - W / 2), int(y * p.height - H / 2)
        a = np.asarray(p).astype(float)
        yy, xx = np.mgrid[0:H, 0:W].astype(float)
        r = min(W, H) / 2
        dx = np.clip(np.abs(xx - W / 2) - (W / 2 - r), 0, None) / r
        dy = np.clip(np.abs(yy - H / 2) - (H / 2 - r), 0, None) / r
        d = np.hypot(dx, dy)
        bend = np.clip(d, 0, 1) ** 4 * r * 0.75
        nx, ny = np.where(d > 0, dx / (d + 1e-6), 0) * np.sign(xx - W / 2), np.where(d > 0, dy / (d + 1e-6), 0) * np.sign(yy - H / 2)
        sx = np.clip(px + W / 2 + (xx - W / 2) * 0.82 - nx * bend, 0, p.width - 1).astype(int)
        sy = np.clip(py + H / 2 + (yy - H / 2) * 0.82 - ny * bend, 0, p.height - 1).astype(int)
        glass = a[sy, sx] * 1.05 + 14
        rim = np.clip((d - 0.93) / 0.07, 0, 1) * (0.35 + 0.65 * np.clip(-(nx + ny) * 0.9, 0, 1))
        glass += (255 - glass) * rim[..., None]
        mask = Image.fromarray((np.clip((1 - d) * r, 0, 1) * 255).astype("uint8"))
        dark = Image.new("L", p.size)
        dark.paste(mask, (px + 4, py + 16))
        p = Image.composite(ImageEnhance.Brightness(p).enhance(0.62), p, dark.filter(ImageFilter.GaussianBlur(18)))
        p.paste(Image.fromarray(glass.clip(0, 255).astype("uint8")), (px, py), mask)
        return p

    first = lens(lens(fit(rgb("colorful-flower"), at=(0.35, 0.4), zoom=1.2), 0.42, 0.48, 0.62, 0.62), 0.76, 0.7, 0.3, 0.3)
    second = lens(fit(rgb("flowers-sill"), at=(0.45, 0.35), zoom=1.15), 0.5, 0.52, 0.98, 0.36)
    third = lens(lens(fit(rgb("colorful-flower"), at=(0.75, 0.7), zoom=1.3), 0.34, 0.5, 0.44, 0.7), 0.7, 0.5, 0.5, 0.5)
    wide = fit(rgb("colorful-flower"), WIDE, (0.5, 0.45))
    for place in ((0.18, 0.5, 0.64, 0.64), (0.52, 0.66, 1.0, 0.3), (0.84, 0.42, 0.46, 0.46)):
        wide = lens(wide, *place)
    fourth = lens(lens(fit(rgb("fluent-design-lake")), 0.5, 0.46, 0.9, 0.34), 0.5, 0.8, 0.4, 0.22)
    fifth = lens(fit(rgb("frutiger-aero-valley")), 0.52, 0.5, 0.66, 0.66)
    sixth = lens(lens(fit(rgb("desert-canyons")), 0.32, 0.5, 0.42, 0.42), 0.68, 0.5, 0.42, 0.42)
    return [first, second, third, wide, fourth, fifth, sixth]


@style("liquid-metal")
def _():
    still = rgb("liquid-metal-still")
    dark = ImageOps.autocontrast(still, cutoff=0.2)

    def pour(name):
        t = np.linspace(238, 188, CARD[1])[:, None, None]
        return put(Image.fromarray(np.broadcast_to(t, (CARD[1], CARD[0], 3)).astype("uint8")), art(name), MID, 0.98, 0, (0, 24, 26, "#00000077"))

    return [fit(still, at=(0.72, 0.36), zoom=1.9), ImageOps.mirror(fit(still, at=(0.75, 0.3), zoom=3.4)), ImageOps.flip(fit(dark, at=(0.7, 0.42), zoom=2.7)), fit(still, WIDE, (0.72, 0.36), 1.35), *(pour(f"metal-{name}") for name in ("drops", "ring", "splash"))]


@style("smooth-scroll")
def _():
    def glide(name, size, at, zoom=1, length=90):
        """Sharp above, and trailing down as the page does when it slows."""
        p = ImageEnhance.Brightness(fit(rgb(name), size, at, zoom)).enhance(0.95)
        a = np.asarray(p).astype(float)
        trail = sum(np.roll(a, k, 0) * (1 - k / length) for k in range(0, length, 3)) / sum(1 - k / length for k in range(0, length, 3))
        mix = np.clip((np.linspace(0, 1, size[1]) - 0.5) * 2.4, 0, 1)[:, None, None]
        return Image.fromarray((a * (1 - mix) + trail * mix).clip(0, 255).astype("uint8"))

    return [glide("smooth-scroll-skylight", CARD, (0.5, 0.35)), glide("smooth-scroll-brick", CARD, MID), glide("smooth-scroll-site", CARD, MID), glide("smooth-scroll-site", WIDE, (0.5, 0.4)), glide("library-books", CARD, MID), glide("scroll-driven-animation-waves", CARD, MID), glide("desert-canyons", CARD, MID)]


@style("custom-cursor")
def _():
    def look(name, size, at, disc):
        """The photograph, with the cursor's disc turning it negative."""
        p = fit(rgb(name), size, at)
        x, y, r = disc[0] * size[0], disc[1] * size[1], disc[2] * size[1] / 2
        mask = Image.new("L", (size[0] * 2, size[1] * 2))
        ImageDraw.Draw(mask).ellipse(((x - r) * 2, (y - r) * 2, (x + r) * 2, (y + r) * 2), fill=255)
        return Image.composite(ImageOps.invert(p), p, mask.resize(size, Image.LANCZOS))

    return [look("custom-cursor-2", CARD, (0.5, 0.45), (0.6, 0.5, 0.42)), look("custom-cursor-3", CARD, (0.45, 0.35), (0.3, 0.62, 0.36)), look("custom-cursor-4", CARD, (0.5, 0.7), (0.56, 0.44, 0.4)), look("smooth-scroll-site", WIDE, (0.5, 0.45), (0.6, 0.5, 0.56)), look("model-pose", CARD, (0.45, 0.3), (0.52, 0.44, 0.44)), look("colorful-flower", CARD, MID, (0.4, 0.5, 0.4)), look("smooth-scroll-skylight", CARD, (0.5, 0.35), (0.62, 0.4, 0.4))]


@style("webgl-3d-scene")
def _():
    still = rgb("webgl-3d-scene-still")

    def clay(hue, strength, size=CARD, at=(0.52, 0.48), zoom=1.5):
        """The speaker in another of its colours; the room stays."""
        a = np.asarray(fit(still, size, at, zoom)).astype(float)
        red = np.clip((a[..., 0] / (a[..., 2] + 1) - 1.25) / 0.35, 0, 1)[..., None]
        light = a.mean(-1, keepdims=True) / 100
        return Image.fromarray((a * (1 - red * strength) + np.array(hue) * light * red * strength).clip(0, 255).astype("uint8"))

    return [clay((0, 0, 0), 0), clay((52, 92, 74), 1), clay((196, 184, 168), 1), clay((0, 0, 0), 0, WIDE, (0.52, 0.47), 1), *(fit(rgb(f"product-{name}"), zoom=1.06) for name in ("headphones", "lamp", "kettle"))]


@style("shader-mesh-gradient")
def _():
    still = rgb("shader-mesh-gradient-still")

    def flow(size, seed, colours):
        r = np.random.default_rng(seed)
        y, x = np.mgrid[0 : size[1], 0 : size[0]].astype(float)
        x, y = x / size[1], y / size[1]
        u = x + 0.28 * np.sin(y * 3.1 + seed) + 0.1 * np.sin(x * 5 + y * 2)
        v = y + 0.25 * np.cos(x * 2.3 + seed * 2)
        total, weight = np.zeros((*x.shape, 3)), np.zeros(x.shape)
        for c in colours:
            px, py, s = r.uniform(0, size[0] / size[1]), r.uniform(0, 1), r.uniform(0.13, 0.26)
            w = np.exp(-((u - px) ** 2 + (v - py) ** 2) / (2 * s * s)) + 1e-4
            total += w[..., None] * np.array([int(c[i : i + 2], 16) for i in (1, 3, 5)])
            weight += w
        return grain(Image.fromarray((total / weight[..., None]).clip(0, 255).astype("uint8")), 2)

    return [
        flow(CARD, 4, ["#1f1a9e", "#ff5d8f", "#ffb36b", "#c9d6ff", "#4a2be0", "#ffe3ef", "#1f1a9e"]),
        flow(CARD, 9, ["#1f1a9e", "#3aa7ff", "#dff6ff", "#7a5cff", "#ff8bc2", "#1f1a9e", "#eef2ff"]),
        fit(still, at=(0.75, 0.6), zoom=1.3),
        flow(WIDE, 6, ["#1f1a9e", "#ff5d8f", "#ffb36b", "#c9d6ff", "#4a2be0", "#3aa7ff", "#ffe3ef", "#1f1a9e", "#ff8bc2"]),
        flow(CARD, 14, ["#ff5d8f", "#ffb36b", "#1f1a9e", "#ffe3ef", "#7a5cff", "#ffb36b"]),
        flow(CARD, 18, ["#3aa7ff", "#1f1a9e", "#c9d6ff", "#4a2be0", "#dff6ff", "#1f1a9e"]),
        flow(CARD, 25, ["#4a2be0", "#ff8bc2", "#1f1a9e", "#3aa7ff", "#ffb36b", "#eef2ff", "#1f1a9e"]),
    ]


@style("psychedelic")
def _():
    inkset = np.array([[255, 45, 205], [255, 106, 19], [45, 80, 255], [60, 235, 70], [255, 106, 19], [120, 20, 200]])

    def swirl(size, arms, twist, wobble, centre=(0.5, 0.5), rings=0.0):
        s = 2
        y, x = np.mgrid[0 : size[1] * s, 0 : size[0] * s] / (size[1] * s)
        dx, dy = x - centre[0] * size[0] / size[1], y - centre[1]
        dx, dy = dx + wobble * np.sin(dy * 9) * 0.5, dy + wobble * np.sin(dx * 8 + 1) * 0.5
        r, t = np.hypot(dx, dy), np.arctan2(dy, dx)
        phase = t / (2 * math.pi) * arms + twist * np.log(r + 0.05) + rings * r + 0.25 * np.sin(r * 16)
        band = np.floor(phase * len(inkset) / max(1, arms / 2)).astype(int) % len(inkset)
        return Image.fromarray(inkset[band].astype("uint8")).resize(size, Image.LANCZOS)

    return [swirl(CARD, 4, 1.6, 0.14), swirl(CARD, 2, 0.5, 0.3, (0.3, 0.75), 2.2), swirl(CARD, 6, -1.1, 0.1, (0.55, 0.45)), swirl(WIDE, 4, 1.5, 0.16), swirl(CARD, 8, 0.3, 0.05, (0.5, 0.5), 0.6), swirl(CARD, 2, 2.4, 0.2, (0.7, 0.4)), swirl(CARD, 2, 0.1, 0.45, (0.5, 1.1), 3.2)]


@style("ascii-rendering")
def _():
    from PIL import ImageFont

    marks = " .:-=+*#%@"
    font = ImageFont.truetype("consolab.ttf", 15)
    cw, ch = 8.25, 15

    def text(name, size, at, zoom, floor=0.1):
        cols, rows = int(size[0] / cw) + 1, int(size[1] / ch) + 1
        g = np.asarray(grey(fit(rgb(name), size, at, zoom), 1.15).resize((cols, rows), Image.LANCZOS)) / 255
        done = Image.new("RGB", size, "#000000")
        d = ImageDraw.Draw(done)
        for r in range(rows):
            for c in range(cols):
                v = max(0, g[r, c] - floor) / (1 - floor)
                mark = marks[min(9, int(v * 10))]
                if mark != " ":
                    d.text((c * cw, r * ch), mark, font=font, fill=(int(120 * v**4), int(140 + 115 * v), int(50 + 60 * v)))
        return done

    return [text("bust-woman", CARD, (0.5, 0.25), 1.1), text("dithering-cat", CARD, (0.5, 0.45), 1.15, 0.05), text("great-wave", CARD, (0.35, 0.4), 1.15, 0.3), text("bust-woman", WIDE, (0.5, 0.24), 1), text("old-computer", CARD, (0.48, 0.5), 1.1), text("blue-marble", CARD, MID, 1), text("duotone-face", CARD, (0.35, 0.45), 1, 0.15)]


@style("pc-98")
def _():
    scene, chart = (rgb(f"pc-98-{n}") for n in ("scene", "chart"))

    def pixels(picture, box, size):
        return picture.crop(box).resize(size, Image.NEAREST)

    # The things on the desk, on a dithered night blue
    night = np.indices((75, 105)).sum(0) % 2
    shelf = Image.fromarray(np.array([[28, 26, 92], [38, 52, 140]])[night].astype("uint8")).resize((840, 600), Image.NEAREST)
    items = art("pc-98-items")
    items = items.resize((items.width * 8, items.height * 8), Image.NEAREST)
    for row in range(2):
        half = items.crop((row * items.width // 2, 0, (row + 1) * items.width // 2, items.height))
        half = half.crop(half.getbbox())
        shelf.paste(half, ((840 - half.width) // 2, 160 + row * 280 - half.height // 2), half)

    return [
        pixels(scene, (192, 8, 388, 148), (980, 700)),
        pixels(scene, (4, 10, 200, 150), (980, 700)),
        pixels(chart, (36, 0, 156, 86), (960, 688)),
        pixels(scene, (0, 20, 432, 200), (1728, 720)),
        pixels(scene, (56, 92, 196, 192), (980, 700)),
        pixels(chart, (0, 0, 98, 70), (980, 700)),
        shelf,
    ]


@style("net-art")
def _():
    house, street = rgb("net-art-house"), rgb("net-art-street")
    return [fit(house, at=(0.32, 0.3), zoom=1.75), fit(house, at=(0.33, 0.66), zoom=1.9), fit(street, at=(0.45, 0.5)), fit(house, WIDE, (0.5, 0.58)), fit(house, at=(0.78, 0.25), zoom=1.75), fit(house, at=(0.75, 0.9), zoom=1.9), fit(street, at=(0.9, 0.5), zoom=1.5)]


@style("y2k")
def _():
    player = art("y2k-player")

    def candy(size, a, b, seed):
        """Glossy bubbles over two candy colours."""
        r = np.random.default_rng(seed)
        y, x = np.mgrid[0 : size[1], 0 : size[0]]
        t = ((x / size[0] + y / size[1]) / 2)[..., None]
        ca, cb = (np.array([int(c[i : i + 2], 16) for i in (1, 3, 5)]) for c in (a, b))
        ground = Image.fromarray((ca + (cb - ca) * t).astype("uint8"))
        for _ in range(13 if size == WIDE else 8):
            s = int(r.uniform(0.1, 0.34) * size[1])
            yy, xx = np.mgrid[0:s, 0:s] / s - 0.5
            d = np.hypot(xx, yy) * 2
            shine = np.exp(-(((xx + 0.18) / 0.12) ** 2 + ((yy + 0.22) / 0.09) ** 2))
            shade = np.clip(0.9 + 0.3 * (-(xx + yy)), 0, 1)[..., None]
            tint = np.array([[215, 190, 255], [255, 176, 226], [186, 232, 255]][int(r.integers(0, 3))])
            ball = tint * shade + (255 - tint * shade) * np.clip(shine + np.clip(d - 0.82, 0, 1) * 1.6, 0, 1)[..., None]
            alpha = np.clip((1 - d) * s / 3, 0, 1) * 245
            ball = Image.fromarray(np.dstack([ball.clip(0, 255), alpha]).astype("uint8"), "RGBA")
            ground.paste(ball, (int(r.uniform(-0.03, 0.95) * size[0]), int(r.uniform(-0.05, 0.85) * size[1])), ball)
        return ground

    def orbit(ground, centre, width, turn):
        ring = Image.new("RGBA", ground.size)
        x, y, w = centre[0] * ground.width, centre[1] * ground.height, width * ground.height
        ImageDraw.Draw(ring).ellipse((x - w, y - w * 0.36, x + w, y + w * 0.36), outline="#ffffff", width=6)
        ring = ring.rotate(turn, Image.BICUBIC, center=(x, y))
        ground.paste(ring, (0, 0), ring)

    soft = (0, 22, 24, "#5b1a9a88")
    first = candy(CARD, "#ffb8e6", "#b79bff", 3)
    orbit(first, (0.5, 0.5), 0.62, 24)
    put(first, player, (0.5, 0.51), 0.94, 0, soft)
    second = candy(CARD, "#c8f2ff", "#8fb6ff", 11)
    put(second, player, (0.55, 0.9), 1.75, -14, soft)
    third = candy(CARD, "#d8ff7a", "#8fe3d8", 5)
    put(third, art("silicon-dreams-disc"), (0.5, 0.5), 0.84, 0, soft)
    wide = candy(WIDE, "#ffb8e6", "#a9c8ff", 21)
    orbit(wide, (0.5, 0.5), 0.66, 10)
    put(wide, art("silicon-dreams-disc"), (0.25, 0.5), 0.44, 0, soft)
    put(wide, art("silicon-dreams-disc"), (0.75, 0.5), 0.44, 0, soft)
    put(wide, player, (0.5, 0.5), 0.5, 0, soft)
    fourth = put(candy(CARD, "#bff4ff", "#c9a8ff", 27), art("candy-phone"), (0.5, 0.52), 0.98, 12, soft)
    fifth = put(candy(CARD, "#ffd0ea", "#ffb07a", 33), art("candy-camera"), (0.5, 0.52), 1.26, -8, soft)
    sixth = put(candy(CARD, "#ff8fd0", "#8f7bff", 41), art("candy-star"), (0.5, 0.5), 1.0, 8, soft)
    return [first, second, third, wide, fourth, fifth, sixth]


@style("art-nouveau")
def _():
    poster = rgb("mucha-lorenzaccio")

    def panel(size, at, zoom):
        return ImageEnhance.Color(ImageOps.autocontrast(fit(poster, size, at, zoom), cutoff=0.4)).enhance(1.15)

    # The third picture and the wide one stay drawn: mixer/drawings/art-nouveau-2.svg and -wide.svg.
    return [panel(CARD, (0.5, 0.36), 1.75), panel(CARD, (0.5, 0.17), 1.75), None, None, panel(CARD, (0.5, 0.57), 1.75), panel(CARD, (0.5, 0.82), 1.75), panel(CARD, (0.5, 0.33), 3.2)]


# Renders as they are, or nearly
for slug, names in {
    "claymorphism": ("clay-cactus", "clay-icecream", "clay-cloud", "clay-wide", "clay-rocket", "clay-mushroom", "clay-boat"),
    "glassmorphism": ("glass-chart", "glass-card", "glass-play", "glass-wide", "glass-lock", "glass-layers", "glass-ring"),
    "skeuomorphism": ("real-meter", "real-notebook", "real-camera", "real-wide", "real-turntable", "real-watch", "real-books"),
}.items():
    STYLES[slug] = photos(*((name, MID, 1) for name in names))
STYLES["grain-noise-texture"] = treated(lambda p, i: grain(p, 20), *((f"dusk-{name}", MID, 1) for name in ("ball", "vase", "arch", "wide", "stairs", "columns", "fruit")))


# Styles whose first three pictures and wide one are drawn (mixer/drawings): only the other three are made here
def rest(make_three):
    return lambda: [None, None, None, None, *make_three()]


STYLES["material-design"] = rest(lambda: [fit(rgb(f"paper-{name}")) for name in ("waves", "envelope", "plane")])


def one_tone(name):
    """The ground of the render in the colour of the style's page, so that the piece grows out of it."""
    a = np.asarray(fit(rgb(name))).astype(float)
    tone = np.array([224, 229, 236])
    y, x = np.mgrid[-1 : 1 : CARD[1] * 1j, -1 : 1 : CARD[0] * 1j]
    keep = np.clip((1 - np.maximum(np.abs(x), np.abs(y))) / 0.3, 0, 1)[..., None]
    a *= tone / np.median(a, (0, 1))
    return Image.fromarray((tone + (a - tone) * keep).clip(0, 255).astype("uint8"))


STYLES["neumorphism"] = rest(lambda: [one_tone(f"soft-{name}") for name in ("dial", "switches", "player")])


def mixed(a, b, t):
    ca, cb = (np.array([int(c[i : i + 2], 16) for i in (1, 3, 5)]) for c in (a, b))
    return ca + (cb - ca) * t[..., None]


@style("aurora-ui")
@rest
def _():
    def sky(seed, colours, foot):
        """Curtains of light over a dark line of hills."""
        r = np.random.default_rng(seed)
        w, h = CARD
        y, x = np.mgrid[0:h, 0:w] / h
        a = mixed("#080818", "#1b1b46", y)
        for _ in range(130):
            sx, sy = r.integers(0, w - 2), r.integers(0, h - 2)
            a[sy : sy + 2, sx : sx + 2] = 120 + r.integers(0, 130)
        for c in colours:
            path = r.uniform(0.3, 0.6) + sum(r.uniform(0.05, 0.13) * np.sin(x * r.uniform(2, 7) + r.uniform(0, 6)) for _ in range(3))
            rays = 0.55 + 0.45 * np.sin(x * r.uniform(40, 70) + 4 * np.sin(x * 9)) * np.sin(x * r.uniform(13, 23))
            up = np.where(y < path, np.exp(-((path - y) / 0.3)), np.exp(-(((y - path) / 0.035) ** 2)))
            a += np.array([int(c[i : i + 2], 16) for i in (1, 3, 5)]) * (up * rays * 0.75)[..., None]
        line = 0.84 + sum(foot / k * np.sin(x * k * 4.1 + r.uniform(0, 6)) for k in (1, 2, 5, 11))
        a = np.where((y > line)[..., None], np.array([6, 6, 20]), a)
        return Image.fromarray(a.clip(0, 255).astype("uint8"))

    return [sky(2, ["#34f5c5", "#22d3ee", "#3d5afe"], 0.04), sky(7, ["#ec4899", "#8b5cf6", "#3d5afe"], 0.05), sky(12, ["#22d3ee", "#8b5cf6", "#34f5c5", "#ec4899"], 0.03)]


@style("op-art")
@rest
def _():
    w, h = CARD[0] * 2, CARD[1] * 2
    y, x = np.mgrid[0:h, 0:w] / h - 0.5
    x = x - (w / h - 1) / 2
    d = np.hypot(x, y)
    # A ball that pushes the stripes out, a tunnel of squares, and rays that turn inside rings
    push = np.where(d < 0.42, np.sin(d / 0.42 * math.pi / 2) ** 1.6 / (d / 0.42 + 1e-6), 1)
    stripes = np.sin((x * push + y * push) * 62) > 0
    a = np.where(stripes[..., None], [0, 0, 0], [255, 255, 255])
    turn = np.log(np.maximum(np.abs(x * np.cos(0.5) + y * np.sin(0.5)), np.abs(y * np.cos(0.5) - x * np.sin(0.5))) + 0.004) * 5
    b = np.where((np.floor(turn) % 2 == 0)[..., None], [0, 0, 0], [240, 78, 35])
    rings = np.floor(d * 11)
    c = np.where((np.sin(np.arctan2(y, x) * 22 + rings * math.pi) > 0)[..., None], [0, 0, 0], [255, 255, 255])
    return [Image.fromarray(p.astype("uint8")).resize(CARD, Image.LANCZOS) for p in (a, b, c)]


@style("particle-effects")
@rest
def _():
    def cloud(points, colours, size=1.0):
        """Thousands of points of light, the near ones larger."""
        w, h = CARD
        a = np.array(inks(Image.fromarray((np.exp(-(((np.mgrid[0:h, 0:w][1] / w - 0.5) * 2) ** 2 + ((np.mgrid[0:h, 0:w][0] / h - 0.5) * 2) ** 2)) * 255).astype("uint8")), "#0b1026", "#1b2f6e")).astype(float)
        layer = Image.new("RGB", (w * 2, h * 2))
        d = ImageDraw.Draw(layer)
        for (px, py, pz), c in zip(points, colours):
            near = 1 / (2.6 - pz)
            sx, sy, s = w + px * near * h * 1.9, h + py * near * h * 1.9, near**2 * 11 * size
            d.ellipse((sx - s, sy - s, sx + s, sy + s), fill=tuple(int(v * min(1, near * 2.3)) for v in c))
        sharp = np.asarray(layer.resize(CARD, Image.LANCZOS)).astype(float)
        glow = np.asarray(layer.resize(CARD, Image.LANCZOS).filter(ImageFilter.GaussianBlur(9))).astype(float)
        return Image.fromarray((a + sharp + glow * 1.3).clip(0, 255).astype("uint8"))

    r = np.random.default_rng(5)
    hues = np.array([[92, 225, 230], [255, 255, 255], [255, 184, 107], [255, 107, 154]])
    pick = lambda n, odds: hues[r.choice(4, n, p=odds)]
    n = 5200
    t, u = r.uniform(0, 2 * math.pi, n), r.uniform(0, 2 * math.pi, n)
    ring = np.stack([(0.95 + 0.3 * np.cos(u)) * np.cos(t), 0.3 * np.sin(u), (0.95 + 0.3 * np.cos(u)) * np.sin(t)], 1)
    c, sn = math.cos(0.9), math.sin(0.9)
    ring = np.stack([ring[:, 0], ring[:, 1] * c - ring[:, 2] * sn, ring[:, 1] * sn + ring[:, 2] * c], 1)
    arm = r.exponential(0.42, n)
    a = arm * 4.4 + r.integers(0, 2, n) * math.pi + r.normal(0, 0.28, n)
    galaxy = np.stack([arm * np.cos(a), r.normal(0, 0.05, n) + arm * np.sin(a) * 0.45, arm * np.sin(a) * 0.9], 1)
    k = r.uniform(-1.3, 1.3, n)
    strand = k * 4.2 + r.integers(0, 2, n) * math.pi
    helix = np.stack([k * 1.1, 0.42 * np.sin(strand) + r.normal(0, 0.022, n), 0.42 * np.cos(strand) + r.normal(0, 0.022, n)], 1)
    return [cloud(ring, pick(n, [0.7, 0.15, 0.1, 0.05])), cloud(galaxy, pick(n, [0.35, 0.3, 0.25, 0.1])), cloud(helix, pick(n, [0.5, 0.2, 0.05, 0.25]), 1.3)]


STYLES["brutalism"] = rest(
    lambda: [
        bayer(grey(fit(rgb(name), at=at, zoom=zoom), 1.3), 5, dark, "#ffffff")
        for name, at, zoom, dark in (("old-computer", (0.48, 0.5), 1.1, "#0000ee"), ("smooth-scroll-site", MID, 1, "#000000"), ("vase-black", MID, 1.1, "#0000ee"))
    ]
)


@style("terminal-ui")
@rest
def _():
    def dots(name, at, zoom, low, high, floor=0.0):
        """Two by four dots in each character, as terminals draw pictures."""
        cols, rows = 140, 100
        g = np.asarray(grey(fit(rgb(name), CARD, at, zoom), 1.25).resize((cols, rows), Image.LANCZOS)) / 255
        on = g > np.tile(BAYER, (rows // 8 + 1, cols // 8 + 1))[:rows, :cols] * (1 - floor) + floor
        done = Image.new("RGB", CARD, "#0c0c0c")
        d = ImageDraw.Draw(done)
        for row in range(rows):
            for col in range(cols):
                if on[row, col]:
                    d.rectangle((col * 6 + 1, row * 6 + 1, col * 6 + 4, row * 6 + 4), fill=high if g[row, col] > 0.72 else low)
        return done

    return [dots("blue-marble", MID, 1, "#5fa8f0", "#f5f0e0"), dots("dithering-cat", (0.5, 0.45), 1.15, "#c9a050", "#f6d98a"), dots("old-computer", (0.48, 0.5), 1.1, "#5fa8f0", "#f6d98a", 0.12)]


@style("kinetic-typography")
@rest
def _():
    from PIL import ImageFont

    black, orange, pink = "#111111", "#e84a1b", "#f6d6c8"
    face = lambda size: ImageFont.truetype("ariblk.ttf", size)

    def line(word, size, colour):
        box = face(size).getbbox(word)
        piece = Image.new("RGBA", (box[2] - box[0], box[3] - box[1]))
        ImageDraw.Draw(piece).text((-box[0], -box[1]), word, font=face(size), fill=colour)
        return piece

    # A word that grows line by line, one that turns around a point, and a letter that leaves a trail
    first = Image.new("RGB", CARD, orange)
    y = 14
    for k, h in enumerate((26, 44, 70, 106, 150, 120)):
        piece = line("XONA", 200, black if k % 2 == 0 else pink).resize((812, h), Image.LANCZOS)
        first.paste(piece, (14, y), piece)
        y += h + 11
    second = Image.new("RGB", CARD, black)
    for k in range(12):
        layer = Image.new("RGBA", CARD)
        piece = line("XONA", 92, orange if k % 2 else pink)
        layer.paste(piece, (470, 300 - piece.height // 2))
        layer = layer.rotate(k * 30, Image.BICUBIC, center=(420, 300))
        second.paste(layer, (0, 0), layer)
    third = Image.new("RGB", CARD, pink)
    letter = line("A", 470, black)
    for k in range(9, -1, -1):
        piece = line("A", 470, black if k == 0 else orange if k % 2 else pink)
        third.paste(piece, (70 + k * 36, 300 - letter.height // 2 + int(26 * math.sin(k * 0.7))), piece)
    return [first, second, third]


def make(slug):
    for name, picture in zip(("0", "1", "2", "wide", "3", "4", "5"), STYLES[slug]()):
        if picture:
            picture.convert("RGB").save(OUT / f"{slug}-{name}.webp", quality=78, method=6)
    if slug in GROUNDS:
        GROUNDS[slug]().save(OUT / f"{slug}-ground.webp", quality=70, method=6)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for slug in sys.argv[1:] or STYLES:
        make(slug)
