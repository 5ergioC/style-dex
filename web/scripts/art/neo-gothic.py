"""Pictures for the neo-gothic sample and emblem, cut out of public-domain prints and one manuscript leaf.

    python scripts/art/neo-gothic.py [cache-dir]        (from web/; needs numpy, scipy, opencv, pillow, fonttools)

Sources are downloaded once into the cache dir (default: .art-cache in the system temp folder):
- Martin Schongauer, A Censer, c. 1480-90. Cleveland Museum of Art 1951.429, CC0. https://clevelandart.org/art/1951.429
- Leaf from a Psalter: Initial D: A Fool Rebuked by God, c. 1300-1320. Cleveland 2011.55, CC0. https://clevelandart.org/art/2011.55
- Master W with the Key, An Oak Leaf Ornament, c. 1470. Cleveland 1952.100, CC0. https://clevelandart.org/art/1952.100
- Ortus sanitatis, Mainz: Jacob Meydenbach, 1491. Wellcome Collection, Public Domain Mark.
  https://wellcomecollection.org/works/zuph7pum
- Lettering: Manufacturing Consent by Fredrick R. Brennan, SIL OFL 1.1, outlined to paths; the font is not shipped.
  https://github.com/google/fonts/tree/main/ofl/manufacturingconsent
"""
import json
import math
import sys
import tempfile
import urllib.request
from pathlib import Path

import cv2
import numpy as np
from fontTools.misc.transform import Transform
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image
from scipy import ndimage as ndi

WEB = Path(__file__).resolve().parents[2]
SAMPLE = WEB / "public" / "sample-img"
EMBLEM = WEB / "emblems" / "src" / "img"
CACHE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.gettempdir()) / ".art-cache"
AGENT = {"User-Agent": "Mozilla/5.0 (compatible; image-research)"}

INK = np.array([15, 14, 13], float)
BONE = np.array([232, 223, 200], float)


def fetch(name, url):
    path = CACHE / name
    if not path.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        path.write_bytes(urllib.request.urlopen(urllib.request.Request(url, headers=AGENT), timeout=120).read())
    return path


def cleveland(accession, name):
    if not (CACHE / name).exists():
        api = f"https://openaccess-api.clevelandart.org/api/artworks/{accession}"
        record = json.load(urllib.request.urlopen(urllib.request.Request(api, headers=AGENT), timeout=60))["data"]
        if record["share_license_status"] != "CC0":
            raise SystemExit(f"{accession} is no longer CC0")
        fetch(name, record["images"]["print"]["url"])
    return np.asarray(Image.open(CACHE / name).convert("RGB"), float)


def herbal(page):
    """A page of the Ortus sanitatis, 2400 px wide. `page` counts from 1."""
    image = f"https://iiif.wellcomecollection.org/image/b12954500_hin-wel-all-00012811_{page:04d}.jp2"
    return np.asarray(Image.open(fetch(f"ortus-{page}.jpg", f"{image}/full/2400,/0/default.jpg")).convert("RGB"), float)


def tone(grey, dark, light, gamma=1.0):
    return np.clip((grey - dark) / (light - dark), 0, 1) ** gamma


def silhouette(paper, gap):
    """Everything the paper around the figure cannot reach. `gap` closes breaks in the outline."""
    ink = ~paper
    walls = cv2.morphologyEx(ink.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (gap, gap)))
    walls = np.pad(walls, 1)
    labels, _ = ndi.label(walls == 0)
    keep = labels != labels[0, 0]
    return keep[1:-1, 1:-1]


def largest(mask, share=0.02):
    labels, count = ndi.label(mask)
    sizes = np.asarray(ndi.sum(mask, labels, range(1, count + 1)))
    return np.isin(labels, 1 + np.flatnonzero(sizes > sizes.max() * share))


def cutout(rgb, alpha, width):
    """Crops to the figure and scales it. Colour is spread under the soft edge so no paper shows."""
    ys, xs = np.where(alpha > 0.02)
    box = slice(ys.min(), ys.max() + 1), slice(xs.min(), xs.max() + 1)
    rgba = np.dstack([rgb[box], alpha[box] * 255]).clip(0, 255).astype(np.uint8)
    image = Image.fromarray(rgba, "RGBA")
    return image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)


def duotone(t):
    return INK + (BONE - INK) * t[..., None]


def save(image, name, folder=SAMPLE, quality=80):
    path = folder / f"neo-gothic-{name}.webp"
    image.save(path, "WEBP", quality=quality, alpha_quality=90, method=6)
    print(f"{path.name:36} {image.width}x{image.height} {path.stat().st_size / 1024:.0f} KB")


# Woodcuts of the Ortus sanitatis: page, crop box, how wide a break in the outline to bridge, and polygons
# (in crop pixels) with neighbouring text, stains or ground to drop.
BEASTS = {
    "owls": (628, (1630, 945, 2235, 1750), 17, [[(110, 170), (250, 170), (200, 330), (60, 260)]]),
    "cock": (609, (130, 980, 900, 1955), 19, [[(0, 0), (330, 0), (330, 62), (0, 62)], [(300, 0), (770, 0), (770, 48), (300, 48)], [(90, 950), (560, 950), (560, 975), (90, 975)]]),
    "hive": (589, (935, 1680, 1660, 2595), 9, [[(0, 380), (60, 380), (60, 915), (0, 915)], [(0, 865), (725, 865), (725, 915), (0, 915)], [(655, 260), (725, 260), (725, 915), (655, 915)], [(0, 370), (215, 370), (215, 405), (0, 405)], [(205, 290), (655, 283), (655, 640), (560, 640), (510, 560), (500, 478), (420, 470), (420, 440), (350, 420), (205, 420)]]),
    "salamander": (565, (865, 350, 1640, 1185), 13, []),
    "bears": (575, (95, 445, 865, 1310), 27, [[(250, 840), (770, 840), (770, 865), (250, 865)]]),
    "bats": (639, (915, 280, 1670, 1210), 9, [[(0, 775), (330, 775), (400, 720), (755, 720), (755, 930), (0, 930)]]),
    "geese": (635, (915, 1630, 1685, 2655), 15, [[(0, 690), (105, 690), (110, 850), (190, 930), (75, 940), (75, 1025), (0, 1025)], [(0, 968), (770, 968), (770, 1025), (0, 1025)], [(500, 780), (770, 680), (770, 880), (500, 880)], [(575, 830), (770, 700), (770, 1025), (575, 1025)]]),
    "lions": (540, (860, 1600, 1580, 2435), 7, [[(0, 0), (85, 0), (85, 330), (55, 480), (20, 700), (40, 745), (200, 810), (200, 835), (0, 835)], [(440, 805), (600, 720), (720, 690), (720, 835), (440, 835)]]),
}
RED = np.array([216, 67, 59], float)


def beast(name):
    """One woodcut as bone and ink on nothing, with the old red wash kept as the page's red."""
    page, (x0, y0, x1, y1), gap, drops = BEASTS[name]
    rgb = herbal(page)[y0:y1, x0:x1]
    soft = cv2.GaussianBlur(rgb.astype(np.float32), (0, 0), 5)
    light = cv2.GaussianBlur(rgb.max(axis=2).astype(np.float32), (0, 0), 1.0)
    # The washes are bright in at least one channel; the printed line is dark in all three.
    local = cv2.GaussianBlur(light, (0, 0), 25)
    line = light < np.minimum(local * 0.72, 125)
    r, g, b = soft[..., 0], soft[..., 1], soft[..., 2]
    green = (g > r + 4) & (g > b + 18) & ~line
    ground = cv2.morphologyEx(green.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8)) > 0
    drop = np.zeros(line.shape, np.uint8)
    for polygon in drops:
        cv2.fillPoly(drop, [np.array(polygon)], 1)
    wash = soft.max(axis=2) - soft.min(axis=2)
    paper = (~line & (wash < 74)) | ground | (drop > 0)
    figure = largest(silhouette(paper, gap), 0.004)
    figure = ndi.binary_opening(figure, iterations=1)
    alpha = cv2.GaussianBlur(figure.astype(np.float32), (0, 0), 1.2)
    ink = 1 - tone(light, 78, 150)
    colour = duotone(1 - ink)
    start, reach = (38, 26) if name == "salamander" else (62, 40)
    red = np.clip((r - np.maximum(g, b) - start) / reach, 0, 1) * (1 - ink)
    colour = colour * (1 - red[..., None]) + RED * red[..., None]
    return colour, alpha


# Bare paper and cast shadow inside the loops of chain and beside the foot, in pixels of the museum's 2706x3400 file.
CENSER_HOLES = [
    [(2075, 2345), (2200, 2352), (2400, 2378), (2560, 2412), (2595, 2440), (2560, 2490), (2480, 2553), (2420, 2558), (2330, 2508), (2200, 2468), (2145, 2478), (2110, 2400)],
    [(815, 2190), (850, 2240), (880, 2290), (775, 2290)],
    [(460, 2400), (600, 2375), (650, 2380), (560, 2460), (530, 2540), (480, 2570), (290, 2570), (400, 2520), (455, 2470)],
    [(1805, 2375), (2010, 2342), (2040, 2400), (2060, 2460), (1980, 2466), (1945, 2500), (1930, 2505), (1850, 2475), (1805, 2420)],
    [(2005, 1860), (2020, 2000), (2022, 2270), (1900, 2308), (1700, 2320), (1835, 2238), (1935, 2125), (1990, 1985), (2000, 1900)],
    [(680, 2690), (960, 2665), (920, 2738), (800, 2778), (722, 2782)],
    [(805, 2875), (980, 2895), (1008, 2960), (960, 3005), (865, 2998), (815, 2940)],
    [(1062, 2885), (1180, 2945), (1290, 3005), (1315, 3055), (1220, 3058), (1000, 3052), (890, 3060), (1000, 3042), (1060, 2995), (1068, 2930)],
    [(175, 2940), (300, 2932), (365, 2942), (340, 2998), (300, 3012), (205, 3012), (168, 2980)],
    [(112, 2690), (165, 2680), (190, 2760), (130, 2740)],
    [(1962, 2540), (1815, 2690), (1835, 2800), (2000, 2900), (2200, 2620)],
]
CENSER_RINGS = [((368, 3130), (160, 82)), ((1645, 3234), (100, 62))]


def censer(width):
    """The whole censer without the finial on its spire, as bone and ink."""
    grey = cleveland("1951.429", "censer.jpg").mean(axis=2)
    paper_light = cv2.GaussianBlur(cv2.morphologyEx(grey.astype(np.float32), cv2.MORPH_CLOSE, np.ones((61, 61))), (0, 0), 60)
    flat = grey / paper_light
    line = cv2.GaussianBlur(flat.astype(np.float32), (0, 0), 1.2) < 0.86
    line[:520] = False
    line[:, :45] = line[:, 2660:] = line[3310:] = line[3262:, 1765:] = False
    line[3150:3222, 1230:1490] = False  # the monogram
    figure = largest(silhouette(~line, 7), 0.02)
    holes = np.zeros(line.shape, np.uint8)
    for polygon in CENSER_HOLES:
        cv2.fillPoly(holes, [np.array(polygon)], 1)
    for centre, axes in CENSER_RINGS:
        cv2.ellipse(holes, centre, axes, 4, 0, 360, 1, -1)
    figure &= holes == 0
    alpha = cv2.GaussianBlur(ndi.binary_opening(figure, iterations=1).astype(np.float32), (0, 0), 1.4)
    return cutout(duotone(tone(flat, 0.3, 0.93, 1.05)), alpha, width)


PSALTER_SCALE = 2536 / 1118  # the polygons below were read off a 1118 px wide proof
BLOOD = np.array([104, 22, 20], float)
GOLD = np.array([200, 160, 84], float)


def psalter(polygon, width, chroma=26, dark=118, gap=5):
    """A painted piece of the psalter leaf, regraded to the page's palette: blue to blood, orange to red, pink to bone."""
    whole = cleveland("2011.55", "psalter.jpg")
    points = (np.array(polygon) * PSALTER_SCALE).astype(int)
    (x0, y0), (x1, y1) = points.min(axis=0), points.max(axis=0)
    rgb = whole[y0:y1, x0:x1]
    inside = cv2.fillPoly(np.zeros(rgb.shape[:2], np.uint8), [points - [x0, y0]], 1) > 0
    soft = cv2.GaussianBlur(rgb.astype(np.float32), (0, 0), 2.2)
    value = cv2.GaussianBlur(rgb.astype(np.float32), (0, 0), 0.8).mean(axis=2)
    r, g, b = soft[..., 0], soft[..., 1], soft[..., 2]
    painted = ((soft.max(axis=2) - soft.min(axis=2)) > chroma) | (value < dark) | (b > r + 4)
    figure = largest(silhouette(~(painted & inside), gap) & inside, 0.05)
    figure = ndi.binary_opening(figure, iterations=2)
    alpha = cv2.GaussianBlur(figure.astype(np.float32), (0, 0), 1.6)

    t = tone(value, 38, 200)[..., None]
    plain = duotone(tone(value, 45, 178))
    out = plain.copy()

    def tint(weight, colour, mid):
        # Darker than `mid` goes to ink, lighter to bone, so brush strokes and white filigree survive.
        nonlocal out
        low = INK + (colour - INK) * np.clip(t / mid, 0, 1)
        high = colour + (BONE - colour) * np.clip((t - mid) / (1 - mid), 0, 1) ** 1.6
        w = weight[..., None]
        out = out * (1 - w) + np.where(t < mid, low, high) * w

    tint(np.clip((r - b - 62) / 40, 0, 1) * np.clip((g - b - 18) / 30, 0, 1), GOLD, 0.6)
    tint(np.clip((r - g - 34) / 26, 0, 1), RED, 0.5)
    tint(np.clip((b - r - 2) / 16, 0, 1), BLOOD, 0.24)
    return cutout(out, alpha, width)


BAR = [(64, 145), (145, 103), (158, 120), (198, 150), (203, 205), (190, 330), (207, 445), (206, 515), (616, 517), (604, 908), (216, 924), (212, 1060), (208, 1100), (224, 1132), (262, 1150), (246, 1168), (238, 1190), (200, 1186), (118, 1199), (130, 1140), (100, 1105), (64, 1100), (62, 985), (90, 900), (72, 850), (80, 838), (128, 838), (128, 642), (78, 640), (62, 630), (85, 560), (85, 480), (66, 410), (100, 350), (118, 250), (66, 225), (74, 205), (64, 180)]
DROLLS = {
    "sitter": [(205, 60), (275, 60), (300, 105), (345, 118), (372, 150), (350, 163), (285, 160), (225, 158), (212, 110)],
    "hood": [(410, 175), (418, 140), (500, 130), (500, 90), (545, 58), (615, 62), (612, 128), (590, 158), (500, 158), (470, 178)],
    "fiddler": [(905, 285), (990, 285), (1040, 360), (1036, 395), (1000, 390), (995, 450), (978, 500), (930, 495), (925, 440), (915, 350)],
}


def oak(width):
    """The oak spray as bone leaves with ink shading, without its blank sheet."""
    grey = cleveland("1952.100", "oak.jpg").mean(axis=2)
    sheet = [(100, 85), (2000, 110), (2556, 140), (2572, 1600), (2560, 3300), (1500, 3300), (1500, 1880), (1300, 1880), (1300, 1760), (100, 1760)]
    sheet = cv2.fillPoly(np.zeros(grey.shape, np.uint8), [np.array(sheet)], 1) > 0
    grey[~sheet] = np.percentile(grey[sheet], 80)
    paper_light = cv2.GaussianBlur(cv2.morphologyEx(grey.astype(np.float32), cv2.MORPH_CLOSE, np.ones((81, 81))), (0, 0), 50)
    flat = grey / paper_light
    line = cv2.GaussianBlur(flat.astype(np.float32), (0, 0), 1.6) < 0.86
    line &= ndi.binary_erosion(sheet, iterations=6)
    line[2440:2700, 2350:] = False  # a stain beside the acorn
    figure = largest(silhouette(~line, 5), 0.02)
    alpha = cv2.GaussianBlur(ndi.binary_opening(figure, iterations=2).astype(np.float32), (0, 0), 1.6)
    return cutout(duotone(tone(flat, 0.42, 0.92, 1.1)), alpha, width)


def outline(font, word, size=300, tracking=0):
    """A word as one SVG path, cropped to its ink."""
    glyphs, cmap, metrics = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
    scale = size / font["head"].unitsPerEm
    placed, x = [], 0
    for char in word:
        placed.append((cmap[ord(char)], x))
        x += metrics[cmap[ord(char)]][0] + tracking
    bounds = BoundsPen(glyphs)
    for glyph, at in placed:
        glyphs[glyph].draw(TransformPen(bounds, Transform(1, 0, 0, 1, at, 0)))
    left, bottom, right, top = bounds.bounds
    pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    for glyph, at in placed:
        glyphs[glyph].draw(TransformPen(pen, Transform(scale, 0, 0, -scale, (at - left) * scale, top * scale)))
    return {"d": pen.getCommands(), "w": round((right - left) * scale), "h": round((top - bottom) * scale)}


def polyline(points):
    return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in points)


def smoke(width=420, height=620, strands=15):
    """A ribbon of hairlines that twists and widens as it climbs, like an engraver's smoke."""
    paths = []
    for k in range(strands):
        u = k / (strands - 1) * 2 - 1
        points = []
        for step in range(81):
            t = step / 80
            centre = width * 0.5 + math.sin(t * 7.2 + 0.2) * 74 * t**0.7 - 40 * t
            spread = 1 + 78 * t**0.9
            points.append((centre + u * spread * math.cos(t * 8.6 + 0.35 * u), height * (1 - t) + 14 * u * math.sin(t * 8.6) * t))
        paths.append(polyline(points))
    return {"d": "".join(paths), "w": width, "h": height}


def lettering():
    source = "https://raw.githubusercontent.com/google/fonts/main/ofl/manufacturingconsent/ManufacturingConsent-Regular.ttf"
    font = TTFont(fetch("manufacturing-consent.ttf", source))
    words = {"title": outline(font, "Vesperal", 400), "hours": outline(font, "Horae", 120), "kl": outline(font, "KL", 120), "smoke": smoke()}
    (WEB / "samples" / "neo-gothic" / "lettering.json").write_text(json.dumps(words, separators=(",", ":")) + "\n", encoding="utf8")
    glyphs = outline(font, "Aa Gg", 120)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {glyphs["w"]} {glyphs["h"]}"><path fill="#e8dfc8" d="{glyphs["d"]}"/></svg>\n'
    (SAMPLE / "neo-gothic-glyphs.svg").write_text(svg, encoding="utf8")
    print({name: (w["w"], w["h"], len(w["d"])) for name, w in words.items()}, glyphs["w"], glyphs["h"])


if __name__ == "__main__":
    lettering()
    save(psalter(BAR, 460), "bar", quality=76)
    for name, polygon in DROLLS.items():
        save(psalter(polygon, 200, chroma=30, dark=140, gap=7), name, quality=74)
    save(oak(420), "oak", quality=68)
    save(censer(640), "censer", quality=66)
    for name in BEASTS:
        save(cutout(*beast(name), 230), name, quality=70)
    save(censer(820), "censer", EMBLEM, 80)
    for name in ("owls", "salamander"):
        save(cutout(*beast(name), 340), name, EMBLEM, 80)
