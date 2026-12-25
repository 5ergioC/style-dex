"""Art for the indie-web-revival sample and emblem: "Not Your Sweater", a moth log kept at a porch light.

    python scripts/art/indie-web-revival.py <source-folder>

Run from web/. Needs Pillow, numpy and scipy. <source-folder> holds
  plates/p<N>.jpg  plates of W. J. Holland, "The Moth Book" (public domain; the scans are dated 1916), full size from
                   https://commons.wikimedia.org/wiki/Category:The_Moth_Book_-_W.J._Holland
  fonts/*.ttf      Caprasimo, Jersey 10, Jersey 15, Jacquard 12, Jacquarda Bastarda 9, Micro 5, Silkscreen
                   and Press Start 2P (SIL OFL,
                   https://github.com/google/fonts); only their outlines end up in the pictures.
Writes public/sample-img/ and samples/indie-web-revival/lettering.ts.
"""
import json
import random
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage as ndi

WEB = Path(__file__).resolve().parents[2]
SRC = Path(sys.argv[1])
SLUG = "indie-web-revival"
SAMPLE_IMG = WEB / "public" / "sample-img"

INDIGO, VIOLET, LILAC, YELLOW, NIGHT = "#271d74", "#5a2ca0", "#8d63e0", "#ffe830", "#120b38"
PINK, MINT, CREAM, WHITE, BLACK, ORANGE = "#ff8fd0", "#7dffb2", "#f6ecd0", "#ffffff", "#000000", "#ff9a3c"


def rgb(color):
    return tuple(int(color[i : i + 2], 16) for i in (1, 3, 5))


# --- Plates: cut single moths out of the public-domain pages -------------------------------------------------

# name: plate, box (left, top, right, bottom as fractions of the page), distance from the ground that counts as moth
CUTS = {
    "luna": (12, (0.13, 0.428, 0.84, 0.905), 18),
    "io": (9, (0.255, 0.39, 0.67, 0.625), 24),
    "regal": (10, (0.02, 0.23, 0.70, 0.72), 34),
    "sphinx": (2, (0.245, 0.435, 0.75, 0.68), 25),
    "clearwing": (2, (0.30, 0.025, 0.67, 0.225), 24),
    "tiger": (15, (0.32, 0.32, 0.675, 0.475), 30),
    "bella": (15, (0.215, 0.855, 0.495, 0.95), 17),
    "twinspot": (4, (0.265, 0.785, 0.70, 0.955), 24),
    "underwing": (32, (0.315, 0.48, 0.70, 0.63), 26),
    "devil": (1, (0.29, 0.20, 0.81, 0.575), 26),
}


# The luna is as pale as its ground, but far yellower. Its dark leading edge, head and white body are found inside
# this outline (in pixels of the crop).
LUNA_BODY = [(405, 92), (574, 128), (741, 394), (819, 487), (868, 434), (927, 487), (1045, 345), (1241, 110), (1437, 42),
             (1500, 120), (1475, 260), (1420, 330), (1182, 326), (967, 561), (957, 757), (912, 895), (829, 895), (794, 757), (780, 561), (555, 306), (390, 130)]


def luna_mask(image, distance, limit):
    blurred = np.asarray(image.filter(ImageFilter.GaussianBlur(3))).astype(int)
    yellow = (blurred[..., 0] + blurred[..., 1]) // 2 - blurred[..., 2] > 26
    body = Image.new("L", image.size)
    ImageDraw.Draw(body).polygon(LUNA_BODY, fill=1)
    return yellow | ((np.asarray(body) > 0) & (distance > limit))


def cut(name):
    """One specimen with a transparent ground: everything unlike the smooth paper around it."""
    plate, (x0, y0, x1, y1), limit = CUTS[name]
    page = Image.open(SRC / "plates" / f"p{plate}.jpg").convert("RGB")
    w, h = page.size
    image = page.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))
    lab = np.asarray(image.filter(ImageFilter.GaussianBlur(1.6)).convert("LAB")).astype(float)
    lab[..., 1:] = (lab[..., 1:] + 128) % 256 - 128
    edge = np.concatenate([lab[:12].reshape(-1, 3), lab[-12:].reshape(-1, 3), lab[:, :12].reshape(-1, 3), lab[:, -12:].reshape(-1, 3)])
    ground = np.median(edge, axis=0)
    distance = np.sqrt((((lab - ground) * [0.8, 1.6, 1.6]) ** 2).sum(-1))
    mask = ndi.binary_opening(luna_mask(image, distance, limit) if name == "luna" else distance > limit, iterations=2)
    mask = ndi.binary_closing(mask, iterations=9 if name == "luna" else 5)
    holes, count = ndi.label(~mask)
    small = ndi.sum(~mask, holes, range(count + 1)) < 9000
    mask |= small[holes] & (holes > 0)
    labels, count = ndi.label(mask)
    sizes = ndi.sum(mask, labels, range(1, count + 1))
    mask = ndi.binary_erosion(labels == 1 + int(np.argmax(sizes)), iterations=2)
    alpha = np.clip(ndi.gaussian_filter(mask.astype(float), 1.4) * 1.5 - 0.25, 0, 1)
    out = np.dstack([np.asarray(image), (alpha * 255).astype(np.uint8)])
    cutout = Image.fromarray(out.astype(np.uint8), "RGBA")
    if name == "luna":
        # A century of yellowing took the green out of this figure more than out of the others.
        red, green, blue, opacity = cutout.split()
        cutout = Image.merge("RGBA", (red.point(lambda v: v * 0.9), green.point(lambda v: min(255, v * 1.1)), blue.point(lambda v: v * 0.98), opacity))
    return cutout.crop(cutout.getchannel("A").point(lambda a: 255 * (a > 40)).getbbox())



# --- Pixel drawing helpers -------------------------------------------------------------------------------------

BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 + 1 / 32
FONTS = {
    "jersey": ("Jersey10-Regular", 1400 / 75), "jersey-l": ("Jersey15-Regular", 27), "black": ("Jacquard12-Regular", 21),
    "bastard": ("JacquardaBastarda9-Regular", 13), "micro": ("Micro5-Regular", 11), "caps": ("Silkscreen-Regular", 8),
    "caps-b": ("Silkscreen-Bold", 8), "arcade": ("PressStart2P-Regular", 8),
}


def font(name):
    file, size = FONTS[name]
    return ImageFont.truetype(str(SRC / "fonts" / f"{file}.ttf"), size)


def glyphs(text, name):
    """Text as a tight one-bit mask, at the size where the font's own pixels land on ours."""
    mask = Image.new("L", (600, 60))
    draw = ImageDraw.Draw(mask)
    draw.fontmode = "1"
    draw.text((8, 12), text, font=font(name), fill=255)
    return mask.crop(mask.getbbox())


def bayer(value, steps):
    """Ordered dithering: turns 0..1 into a whole step from 0 to steps - 1."""
    h, w = value.shape
    threshold = np.tile(BAYER, (h // 4 + 1, w // 4 + 1))[:h, :w]
    return np.clip(np.floor(np.clip(value, 0, 1) * (steps - 1) + threshold), 0, steps - 1).astype(int)


def shade(value, colors):
    """A dithered picture of `value` with the given ramp of colours."""
    return Image.fromarray(np.array([rgb(c) for c in colors], np.uint8)[bayer(value, len(colors))], "RGB").convert("RGBA")


def outline(image, color, diagonal=True):
    """The picture with a one-pixel line around it; it grows by one pixel on each side."""
    w, h = image.size
    grown = Image.new("RGBA", (w + 2, h + 2))
    grown.paste(image, (1, 1))
    solid = np.asarray(grown.getchannel("A")) > 0
    ring = ndi.binary_dilation(solid, ndi.generate_binary_structure(2, 2 if diagonal else 1)) & ~solid
    pixels = np.array(grown)
    pixels[ring] = (*rgb(color), 255)
    return Image.fromarray(pixels, "RGBA")


def tint(mask, color):
    image = Image.new("RGBA", mask.size, (*rgb(color), 255))
    image.putalpha(mask)
    return image


def pixel_moth(cutout, width, colors=10, turn=0):
    """A specimen as a small sprite: hard edge, few colours."""
    image = cutout.rotate(turn, expand=True, resample=Image.BICUBIC) if turn else cutout
    image = image.crop(image.getbbox())
    image = image.resize((width, round(width * image.height / image.width)), Image.LANCZOS)
    alpha = image.getchannel("A").point(lambda a: 255 * (a > 110))
    body = image.convert("RGB").filter(ImageFilter.UnsharpMask(1, 120, 0)).quantize(colors, dither=Image.Dither.NONE).convert("RGBA")
    body.putalpha(alpha)
    return body


INK = {
    "k": "#0b0720", "w": WHITE, "y": YELLOW, "o": ORANGE, "r": "#e0405e", "p": PINK, "v": VIOLET, "l": LILAC, "n": INDIGO,
    "g": "#5fc46a", "G": "#256b45", "b": "#a8673a", "B": "#5b3220", "c": CREAM, "s": "#b9b4cf", "S": "#6f6a8c", "m": MINT, "u": "#4aa3ff",
}


def sprite(rows, extra=None):
    rows = rows.split()
    colors = {**INK, **(extra or {})}
    image = Image.new("RGBA", (max(map(len, rows)), len(rows)))
    for y, row in enumerate(rows):
        for x, key in enumerate(row):
            if key != ".":
                image.putpixel((x, y), (*rgb(colors[key]), 255))
    return image


SPRITES = {
    "door": """.kkkkkkkkkk. .kbbbbbbbbk. .kbyyyyyybk. .kbyccccybk. .kbyccccybk. .kbyyyyyybk. .kbbbbbbbbk. .kbBBbbBBbk. .kbBBbbBBwk. .kbBBbbBBbk. .kbbbbbbbbk. kkkkkkkkkkkk""",
    "log": """..k.kk.kk.k. .kckcckcckck .kcccccccck. .kcvvvvvcck. .kcccccccck. .kcvvvvcccck .kcccccccck. .kcvvvvvvck. .kcccccccck. .kcvvvccyok. .kccccccyyk. .kkkkkkkkkk.""",
    "drawer": """kkkkkkkkkkkk kbbbbbbbbbbk kbBBBBBBBBbk kbBbbyybbBbk kbBBBBBBBBbk kbbbbbbbbbbk kccccccccccc kcpckkcgccgc kccpkcccggcc kcpckkcgccgc kccccccccccc kkkkkkkkkkkk""",
    "crawler": """......k..k.. .......kk... ......kgyk.. .....kgggkk. ....kgyggk.. ..kkkggkk... .kgkygkk.... kgggggk..... kygykk...... kgggk....... .kkkGGGGGGGG ....G..GG..G""",
    "boot": """...kkkkkk... ...kyyyyk... ...kyooyk... ...kyyyyk... ...kyyyyk... ...kyyyyk... ...kyyyykk.. ..kkyyyyyykk .kyyyyyyyyyk .kyyyyyyyyyk .koooooooook ..kkkkkkkkk.""",
    "letter": """............ kkkkkkkkkkkk kwwwwwwwwwwk kswwwwwwwwsk kwswwwwwwswk kwwswwwwswwk kwwwsrrswwwk kwwswrrwswwk kwswwwwwwswk kswwwwwwwwsk kkkkkkkkkkkk ............""",
    "moon": """....kkkk.... ..kkyyk..... .kyyyk...... .kyyk....... kyyyk....... kyoyk....... kyyyk....... kyyyyk....k. .kyyyykkkkyk .kyyoyyyyyk. ..kkyyyykk.. ....kkkk....""",
    "cellar": """kkkkkkkkkkkk kSSSSSSSSSSk kSkkkkkkkkSk kSkkrkkrkkSk kSkkkkkkkkSk kSkkkkkkkkSk kSkskkkkskSk kSksssssskSk kSkskkkkskSk kSksssssskSk kSkskkkkskSk kkkkkkkkkkkk""",
    "ring": """...ll..ll... ..l..ll..l.. ..l..ll..l.. .ll..ll..ll. l..ll..ll..l l..l....l..l .ll......ll. l..l....l..l l..ll..ll..l .ll..ll..ll. ..l..ll..l.. ...ll..ll...""",
    "ear": """...kkkkkk... ..kppppppk.. .kpprrrrppk. .kprkkkkrpk. .kprkppkrpk. .kpprkppkpk. ..kkpkkppk.. ...kpkpppk.. ...kpppk.... ...kppppk... ....kpppk... .....kkk....""",
    "cup": """...s...s.... ....s...s... ...s...s.... kkkkkkkkk... kwwwwwwwkkk. kBBBBBBwk.wk kwwwwwwwk.wk kwvwvwvwk.wk kwwvwvwwkkk. kwwwwwwwk... .kwwwwwk.... ..kkkkk.....""",
    "face": """...kkkkkk... ..kyyyyyyk.. .kyyyyyyyyk. kyykyyyykyyk kyykyyyykyyk kyyyyyyyyyyk kyyyyyyyyyyk kykyyyyyykyk kyykkkkkkyyk .kyyyyyyyyk. ..kyyyyyyk.. ...kkkkkk...""",
    "owl": """.b........b. .bb......bb. .bbbbbbbbbb. bwwwbbbbwwwb bwkwboobwkwb bwwwbyybwwwb bbbbbyybbbbb bBcbcbcbcbBb bBbcbcbcbcBb .Bcbcbcbcb.. ..bcbcbcb... ...oo..oo...""",
    "snail": """............ ......kkkk.. .....kpppvk. .k.kkpvvvpk. .kk.kpvkpvpk kggkkpvppvpk kgkgkpvvvppk kggggkpppppk .kgggggkkkgk .kgggggggggg ..kkkkkkkkk. ............""",
    "cap": """...rrrrrr... ..rrwrrrrr.. .rrrrrrwwrr. rrwwrrrrwwrr rrwwrrwrrrrr rrrrrrrrrrrr .bbccccccbb. ....cccc.... ....ccsc.... ....ccsc.... ...cccscc... ...ccccsc...""",
    "toast": """.BBBBBBBBBB. BbbbbbbbbbbB BbccccccccbB BbcccyycccbB .BcccyyyccB. .BccyyyyccB. .BcccyycccB. .BccccccccB. .BcccccoccB. .BccoccccoB. .BbbbbbbbbB. ..BBBBBBBB..""",
    "frog": """.ggg....ggg. gwwwg..gwwwg gwkwg..gwkwg gwwwggggwwwg ggggggggggggg ggggggggggggg gGGGGGGGGGGG ggggggggggggg .gggmmmmggg. ..gmmmmmmg..""",
    "ghost": """...wwwwww... ..wwwwwwww.. .wwwwwwwwww. .wwkkwwkkww. .wwkkwwkkww. .wwwwwwwwww. .wpwwkkwwpw. .wwwwkkwwww. .wwwwwwwwww. .wwwwwwwwww. .ww.www.www. .w...w...w..""",
    "heart": """.rr..rr. rwrrrrrr rrrrrrrr rrrrrrrr .rrrrrr. ..rrrr.. ...rr...""",
    "cat": """k........k.. kk......kk.. kkkkkkkkkk.. kkkkkkkkkk.. kyykkkkyyk.. kykykkykyk.. kkkkppkkkk.. ckckkkkckc.. .kkkkkkkk... ..kkkkkk....""",
    "beetle": """..k.kk.k.. ...kkkk... k.krrrrk.k .krrkkrrk. krkrkkrkrk krrrkkrrrk kkrrkkrrkk krrrkkrrrk .krkkkkrk. k.krkkrk.k ..kkkkkk..""",
    "bird": """..kk.... .kkwk... okkkk... ..kkkk.. ..kkkkk. ..kkkkkk ...k..kk""",
    "star": """...r... ...r... rrrrrrr .rrrrr. ..rrr.. .rr.rr. .r...r.""",
    "bulb": """..yyyy.. .yywwyy. yywwyyyy yywyyyyy yyyyyyyy .yyyyyy. ..yooy.. ..ssss.. ..SSSS.. ..ssss.. ...SS...""",
}


def icon(name):
    return sprite(SPRITES[name])


def flap(image, squeeze):
    """The same sprite with its wings partly closed."""
    w, h = image.size
    slim = image.resize((max(3, round(w * squeeze)), h), Image.NEAREST)
    out = Image.new("RGBA", (w, h))
    out.paste(slim, ((w - slim.width) // 2, 0))
    return out


# --- Knitting --------------------------------------------------------------------------------------------------

STITCH_W, STITCH_H = 6, 5


def knit(width, height, rows, phase=0):
    """Stockinette stitch. `rows` gives for each row of stitches its colours, repeated along the row."""
    y, x = np.mgrid[0:height, 0:width]
    u = x % STITCH_W
    slant = np.where(u < 3, u, 5 - u)
    line = y + slant + phase
    v = line % STITCH_H
    row = line // STITCH_H
    column = x // STITCH_W
    out = np.zeros((height, width, 3))
    for r in range(row.max() + 1):
        band = rows[r % len(rows)]
        for c, color in enumerate(band):
            out[(row == r) & (column % len(band) == c)] = rgb(color)
    light = np.choose(v, [0.62, 1.08, 1.0, 0.95, 0.82]) * np.where((u == 0) | (u == 5), 0.86, 1)
    return np.clip(out * light[..., None], 0, 255).astype(np.uint8)


JUMPER = [
    [ORANGE], [YELLOW], [YELLOW], [YELLOW, YELLOW, PINK, YELLOW], [PINK], [WHITE, PINK], [PINK], [YELLOW, YELLOW, PINK, YELLOW],
    [YELLOW], [YELLOW], [ORANGE], [ORANGE], [ORANGE],
]


def knitted_title(lines, seed, leading=50, size=58):
    """The site's name knitted in capital letters, with holes, and a thread that has come loose."""
    rand = random.Random(seed)
    face = ImageFont.truetype(str(SRC / "fonts" / "Caprasimo-Regular.ttf"), size)
    placed, y = [], 6
    for line in lines:
        x = 8 + 14 * (len(placed) > 0)
        for char in line:
            if char == " ":
                x += 13
                continue
            glyph = Image.new("L", (110, 110))
            ImageDraw.Draw(glyph).text((20, 10), char, font=face, fill=255)
            box = glyph.getbbox()
            baseline = 10 + face.getmetrics()[0]
            mask = np.asarray(glyph.crop(box)) > 128
            placed.append((mask, x, y + 48 + box[1] - baseline + rand.choice([-3, -1, 0, 1, 3]), y))
            x += mask.shape[1] + 2
        y += leading
    width = max(x + m.shape[1] for m, x, *_ in placed) + 14
    height = y + 40
    art = Image.new("RGBA", (width, height))
    for mask, left, top, line_top in placed:
        h, w = mask.shape
        yy, xx = np.mgrid[0:h, 0:w]
        # Moth holes: round ones inside the strokes, which keep the letter readable, and a nibble at the edge.
        core = np.argwhere(ndi.binary_erosion(mask, iterations=4))
        rim = np.argwhere(mask & ~ndi.binary_erosion(mask, iterations=2))
        for spots, radius in ((core, rand.uniform(2.2, 3.4)), (core, rand.uniform(1.2, 2.2)), (rim, rand.uniform(2, 3.2))):
            cy, cx = spots[rand.randrange(len(spots))]
            if rand.random() < 0.72:
                mask = mask & ((yy - cy) ** 2 + (xx - cx) ** 2 * rand.uniform(0.7, 1.4) > radius**2)
        cloth = knit(w, h, JUMPER, phase=max(0, top - line_top - 4))
        inner = ndi.binary_erosion(mask, iterations=1)
        cloth[mask & ~inner] = (cloth[mask & ~inner] * 0.7).astype(np.uint8)
        letter = Image.fromarray(np.dstack([cloth, mask * np.uint8(255)]), "RGBA")
        line = outline(outline(letter, NIGHT), NIGHT)
        shadow = tint(line.getchannel("A"), NIGHT)
        art.alpha_composite(shadow, (left - 2 + 2, top - 2 + 3))
        art.alpha_composite(line, (left - 2, top - 2))
    mask, left, top, _ = placed[-1]
    draw = ImageDraw.Draw(art)
    x, y = left + mask.shape[1] - 6, top + mask.shape[0] - 3
    points = [(x, y), (x + 3, y + 6), (x + 1, y + 13), (x - 6, y + 17), (x - 16, y + 15), (x - 20, y + 20), (x - 14, y + 26), (x - 4, y + 25), (x + 4, y + 30), (x + 3, y + 40)]
    for offset, color in ((1, NIGHT), (0, YELLOW)):
        draw.line([(a + offset, b + offset) for a, b in points], fill=color, width=1)
    return art.crop((0, 0, width, height))


# --- The porch at night ----------------------------------------------------------------------------------------

SCENE_W, SCENE_H = 640, 150
LAMP = (521, 46)


def ridge(rand, width, base, rough, spruce):
    """Heights of a line of trees, tooth by tooth."""
    heights = np.full(width, float(base))
    x = 0
    while x < width:
        half, tall = rand.randint(3, 7), rand.randint(spruce // 2, spruce)
        lift = rand.uniform(-rough, rough)
        for i in range(-half, half + 1):
            if 0 <= x + i < width:
                step = tall * (1 - abs(i) / (half + 1)) - (abs(i) % 2) * 2
                heights[x + i] = max(heights[x + i], base + lift + step)
        x += rand.randint(3, 9)
    return heights


def porch(moths):
    rand = random.Random(23)
    yy, xx = np.mgrid[0:SCENE_H, 0:SCENE_W]
    distance = np.hypot(xx - LAMP[0], (yy - LAMP[1]) * 1.05)
    glow = np.clip(1 - distance / 190, 0, 1) ** 2
    art = shade(yy / 116 * 0.8 + glow * 0.55, ["#0d0829", "#170e42", INDIGO, "#3a2490", "#5a2ca0", "#7c45b8"])
    draw = ImageDraw.Draw(art)
    for _ in range(150):
        x, y = rand.randrange(SCENE_W), int(rand.random() ** 1.5 * 92)
        art.putpixel((x, y), (*rgb(rand.choice([LILAC, LILAC, "#c9bcff", WHITE])), 255))
        if rand.random() < 0.07:
            draw.line((x - 2, y, x + 2, y), fill="#c9bcff")
            draw.line((x, y - 2, x, y + 2), fill="#c9bcff")
            art.putpixel((x, y), (255, 255, 255, 255))
    # An old moon, low in the gap between the title and the porch.
    moon = Image.new("RGBA", (27, 27))
    pen = ImageDraw.Draw(moon)
    pen.ellipse((0, 0, 26, 26), fill="#fff3a0")
    for x, y, r in ((6, 9, 2), (8, 17, 3), (3, 14, 1), (12, 22, 1)):
        pen.ellipse((x - r, y - r, x + r, y + r), fill="#e8cf5a")
    pen.ellipse((9, -3, 34, 24), fill=(0, 0, 0, 0))
    art.alpha_composite(moon, (388, 24))
    ground = 118
    for base, rough, spruce, color in ((16, 3, 16, "#2c1a73"), (6, 2, 22, "#1d1152")):
        heights = ridge(rand, SCENE_W, base, rough, spruce)
        layer = np.zeros((SCENE_H, SCENE_W), bool)
        layer[yy > ground - heights[None, :]] = True
        art.paste(Image.new("RGBA", art.size, (*rgb(color), 255)), (0, 0), Image.fromarray((layer * 255).astype(np.uint8)))
    # A neighbour is awake too.
    draw.rectangle((359, 107, 361, 110), fill="#ffd65a")
    draw.rectangle((364, 107, 366, 110), fill="#ffd65a")
    # Lawn, brighter where the lamp reaches it.
    lawn = shade(np.clip(1.05 - np.hypot((xx - 505) / 150, (yy - 120) / 34), 0, 1), ["#130b3a", "#1d3550", "#2a6152", "#5f9a56", "#b3c65a"])
    blade = np.array([ground + rand.choice([0, 0, 1, 1, 2, -1, -2]) for _ in range(SCENE_W)])
    art.paste(lawn, (0, 0), Image.fromarray(((yy > blade[None, :]) * 255).astype(np.uint8)))
    # House wall: boards that warm up toward the lamp.
    wall_x, floor = 446, 116
    warm = np.clip(0.98 - distance / 125, 0, 1)
    boards = (yy - 18) % 6
    warm = warm - (boards == 0) * 0.28 + (boards == 1) * 0.10
    wall = shade(warm, ["#1b1048", "#33206f", "#5a3a86", "#97618a", "#d79a6c", "#f6cf72", "#fff0a8"])
    art.paste(wall.crop((wall_x, 16, SCENE_W, floor)), (wall_x, 16))
    for x in range(wall_x + 20, SCENE_W, 43):
        for y in range(18, floor, 12):
            draw.line((x + (y * 7) % 19, y + 1, x + (y * 7) % 19, y + 5), fill="#6b4080")
    # Roof edge with shingles.
    draw.polygon([(424, 17), (432, 0), (SCENE_W, 0), (SCENE_W, 17)], fill="#1a1046")
    for row in range(3):
        for x in range(424 + row * 3, SCENE_W, 9):
            draw.arc((x - row * 2, 1 + (2 - row) * 5, x + 8 - row * 2, 7 + (2 - row) * 5), 0, 180, fill="#4a2d92")
    draw.rectangle((422, 16, SCENE_W, 18), fill="#7c5a9a")
    draw.line((422, 19, SCENE_W, 19), fill="#120b38")
    # Floor, steps and posts.
    draw.rectangle((420, floor, SCENE_W, floor + 3), fill="#c28a62")
    draw.line((420, floor, SCENE_W, floor), fill="#f0c878")
    draw.rectangle((420, floor + 4, SCENE_W, floor + 10), fill="#2a1858")
    for x in range(424, SCENE_W, 5):
        draw.line((x, floor + 4, x, floor + 10), fill="#160c3c")
    for i in range(3):
        draw.rectangle((548 - i * 4, floor + 4 + i * 5, 602 + i * 4, floor + 5 + i * 5), fill="#f0c878")
        draw.rectangle((548 - i * 4, floor + 6 + i * 5, 602 + i * 4, floor + 8 + i * 5), fill="#7a4c6a")
    draw.rectangle((428, 19, 432, floor), fill="#8d6aa0")
    draw.line((432, 19, 432, floor), fill="#f0c878")
    draw.line((428, 19, 428, floor), fill="#3a2478")
    # The sheet: every night starts by pegging it up.
    left, top, right, bottom = 446, 30, 500, 106
    draw.line((433, 26, 512, 28), fill="#f6ecd0")
    folds = 0.80 + 0.12 * np.sin(xx / 3.4 + yy / 30) - np.abs(xx - 482) / 150 - (yy - 60) / 420
    sheet = shade(folds, ["#8d78b8", "#c9b3cf", "#f2dfc0", "#fff6d2", "#ffffff"])
    hem = np.array([bottom + (x // 5) % 3 for x in range(SCENE_W)])
    crest = np.array([top - 2 + abs((x - left) % 27 - 13) // 5 * -1 + 2 for x in range(SCENE_W)])
    cloth = (xx >= left) & (xx <= right) & (yy >= crest[None, :]) & (yy <= hem[None, :])
    art.paste(sheet, (0, 0), Image.fromarray((cloth * 255).astype(np.uint8)))
    for x in (left + 1, left + 27, right - 1):
        draw.rectangle((x - 1, top - 6, x, top + 1), fill="#ff8fd0")
    for name, width, turn, x, y in (("io", 17, -14, 450, 36), ("tiger", 15, 8, 478, 40), ("underwing", 16, 80, 455, 58), ("sphinx", 21, -6, 473, 62), ("bella", 13, 20, 452, 84), ("clearwing", 14, -30, 480, 86)):
        art.alpha_composite(pixel_moth(moths[name], width, 8, turn), (x, y))
    # Screen door, somebody's cat behind it.
    draw.rectangle((551, 34, 597, floor - 1), fill="#2b174f")
    draw.rectangle((553, 36, 595, floor - 1), fill="#8a3f58")
    draw.line((553, 36, 553, floor - 1), fill="#d9806a")
    draw.rectangle((558, 41, 590, 80), fill="#ffcf5e")
    room = Image.new("RGBA", (33, 40), (*rgb("#ffd97a"), 255))
    pen = ImageDraw.Draw(room)
    pen.rectangle((0, 0, 32, 13), fill="#ffeeb0")
    pen.rectangle((4, 4, 13, 12), fill="#c96a5a")
    pen.rectangle((6, 6, 11, 10), fill="#7dbf8a")
    pen.line((24, 0, 24, 5), fill="#7a4c2a")
    pen.polygon([(20, 9), (28, 9), (26, 5), (22, 5)], fill="#5a2ca0")
    pen.rectangle((0, 30, 32, 39), fill="#c98a4a")
    room.alpha_composite(sprite(SPRITES["cat"]), (13, 23))
    pen.rectangle((14, 32, 21, 39), fill=INK["k"])
    art.paste(room, (558, 41))
    for x in range(558, 591, 2):
        for y in range(41, 81, 2):
            if (x + y) % 4 == 0:
                art.putpixel((x, y), (*rgb("#a86a4a"), 255))
    draw.rectangle((558, 86, 572, 109), outline="#5a2540")
    draw.rectangle((576, 86, 590, 109), outline="#5a2540")
    draw.rectangle((592, 80, 594, 84), fill="#ffe830")
    draw.rectangle((568, 24, 581, 32), fill="#120b38")
    art.alpha_composite(tint(glyphs("23", "micro"), YELLOW), (571, 26))
    # Window with a shelf of jars.
    draw.rectangle((612, 40, SCENE_W, 82), fill="#2b174f")
    draw.rectangle((615, 43, SCENE_W, 79), fill="#7a5aa8")
    draw.rectangle((615, 43, SCENE_W, 58), fill="#5d3f96")
    draw.line((615, 60, SCENE_W, 60), fill="#2b174f")
    for x, color in ((617, "#7dffb2"), (625, "#ff8fd0"), (633, "#ffe830")):
        draw.rectangle((x, 68, x + 5, 78), fill="#cfc4ff")
        draw.rectangle((x + 1, 73, x + 4, 77), fill=color)
        draw.rectangle((x, 66, x + 5, 67), fill="#8a6a4a")
    draw.rectangle((608, 83, SCENE_W, 86), fill="#d7a06c")
    # Things left on the porch: stool with the log book and a jar, boots, pot, broom.
    draw.rectangle((507, 96, 529, 98), fill="#e8b070")
    for x in (508, 526):
        draw.rectangle((x, 99, x + 2, floor - 1), fill="#6a3f6a")
    draw.line((510, 107, 526, 107), fill="#6a3f6a")
    draw.rectangle((509, 92, 519, 95), fill="#e0405e")
    draw.line((510, 94, 519, 94), fill="#fff6d2")
    draw.rectangle((521, 85, 527, 95), fill="#dcd2ff")
    draw.rectangle((521, 83, 527, 84), fill="#8a6a4a")
    draw.rectangle((523, 90, 525, 92), fill="#5a2ca0")
    draw.line((604, 58, 606, 100), fill="#e0b070")
    draw.polygon([(603, 100), (608, 100), (611, 115), (601, 115)], fill="#ffd65a")
    draw.line((602, 104, 609, 104), fill="#e0405e")
    art.alpha_composite(icon("boot"), (533, floor - 12))
    draw.polygon([(615, 105), (629, 105), (627, 115), (617, 115)], fill="#c9583f")
    draw.rectangle((614, 103, 630, 105), fill="#e98a5a")
    for x, h in ((616, 9), (619, 15), (622, 18), (625, 14), (628, 8)):
        draw.line((622, 103, x, 103 - h), fill="#5fc46a")
        draw.rectangle((x - 1, 102 - h, x + 1, 104 - h), fill="#ffffff")
        draw.point((x, 103 - h), fill="#ffe830")
    # Halo: loose dithered rings of light on top of everything near the lamp.
    halo = np.clip(1 - distance / 34, 0, 1) * 0.62
    pick = halo > np.tile(BAYER, (SCENE_H // 4 + 1, SCENE_W // 4 + 1))[:SCENE_H, :SCENE_W]
    pixels = np.array(art)
    pixels[pick] = (*rgb("#fff2a0"), 255)
    art = Image.fromarray(pixels, "RGBA")
    draw = ImageDraw.Draw(art)
    # The lamp.
    lx, ly = LAMP
    draw.rectangle((lx - 3, ly - 16, lx + 3, ly - 12), fill="#120b38")
    draw.polygon([(lx - 8, ly - 5), (lx + 8, ly - 5), (lx + 4, ly - 12), (lx - 4, ly - 12)], fill="#120b38")
    draw.rectangle((lx - 6, ly - 4, lx + 6, ly + 8), fill="#fff9c8")
    draw.rectangle((lx - 3, ly - 2, lx + 3, ly + 6), fill="#ffffff")
    for x in (lx - 6, lx + 6):
        draw.line((x, ly - 4, x, ly + 8), fill="#3a2478")
    draw.rectangle((lx - 7, ly + 9, lx + 7, ly + 10), fill="#120b38")
    # In flight, with the loops that brought them here.
    t = np.linspace(0, 1, 60)
    for cx, cy, rx, ry, turns, phase in ((398, 96, 60, 9, 1.0, 2.8), (425, 62, 46, 17, 1.2, 0.4)):
        for i, a in enumerate(t):
            if i % 2:
                x = cx + rx * np.cos(phase + a * turns * 6.28) * (0.5 + a / 2)
                y = cy + ry * np.sin(phase + a * turns * 6.28) + a * 6
                if x < 444:
                    draw.point((int(x), int(y)), fill="#ffe830")
    for name, width, turn, x, y in (("luna", 46, 18, 372, 56), ("twinspot", 22, 24, 540, 10), ("regal", 28, 40, 402, 86), ("io", 18, 30, 500, 60), ("bella", 12, -20, 530, 62), ("underwing", 15, 10, 512, 18)):
        art.alpha_composite(outline(pixel_moth(moths[name], width, 12, turn), NIGHT, False), (x, y))
    # The lawn ends in uneven grass, so the tiled page shows through between the blades.
    fringe = np.zeros(SCENE_W)
    for _ in range(420):
        x = rand.randrange(SCENE_W)
        tall = rand.randint(2, 12)
        for i in (-1, 0, 1):
            if 0 <= x + i < SCENE_W:
                fringe[x + i] = max(fringe[x + i], tall - abs(i) * 5)
    pixels = np.array(art)
    pixels[yy > SCENE_H - 13 + fringe[None, :]] = 0
    return Image.fromarray(pixels, "RGBA")


# --- Page furniture ---------------------------------------------------------------------------------------------


def tile(moths):
    """The wallpaper: silhouettes of the same specimens, printed tone on tone in a half-drop repeat."""
    size = 144
    art = Image.new("RGBA", (size, size), (*rgb(INDIGO), 255))
    ramp = [rgb(c) for c in ("#20175f", "#31248a", "#3b2c9c", "#4a38b0")]

    def stamp(image, x, y):
        grey = np.asarray(image.convert("L")).astype(float)
        solid = np.asarray(image.getchannel("A")) > 0
        low, high = np.percentile(grey[solid], [8, 92])
        level = np.clip((grey - low) / (high - low + 1) * 3.99, 0, 3).astype(int)
        printed = Image.fromarray(np.dstack([np.array(ramp, np.uint8)[level], solid * np.uint8(255)]), "RGBA")
        for dx in (-size, 0, size):
            for dy in (-size, 0, size):
                art.paste(printed, (x + dx, y + dy), printed)

    stamp(pixel_moth(moths["luna"], 46), 14, 6)
    stamp(pixel_moth(moths["io"], 32, turn=-10), 92, 22)
    stamp(pixel_moth(moths["sphinx"], 40, turn=12), 82, 82)
    stamp(pixel_moth(moths["tiger"], 30, turn=8), 24, 74)
    stamp(pixel_moth(moths["bella"], 24, turn=-24), 128, 122)
    stamp(pixel_moth(moths["clearwing"], 22, turn=30), 56, 116)
    draw = ImageDraw.Draw(art)
    for x, y in ((72, 8), (134, 66), (8, 58), (76, 62), (12, 124), (112, 126), (68, 96), (130, 8)):
        draw.line((x - 2, y, x + 2, y), fill="#4a38b0")
        draw.line((x, y - 2, x, y + 2), fill="#4a38b0")
    for x, y in ((62, 50), (118, 72), (40, 122), (98, 6), (4, 88), (88, 134)):
        art.putpixel((x, y), (*rgb("#6a55cf"), 255))
        art.putpixel((x + 1, y), (*rgb("#6a55cf"), 255))
    return art


def knit_frame():
    """Border picture of a knitted patch, drawn stitch for stitch at one pixel to one pixel: slice 12 15 12 15."""
    # Widths are whole stitches (6) and heights whole rows (5), so `round` repeats without a seam.
    w, h = 12 + 24 + 12, 10 + 20 + 10
    cloth = knit(w, h, [[YELLOW], [YELLOW, YELLOW, PINK, YELLOW], [YELLOW], [YELLOW, PINK]])
    solid = np.ones((h, w), bool)
    solid[10:-10, 12:-12] = False
    cloth[solid & ~ndi.binary_erosion(solid, border_value=0)] = rgb("#7a5a10")
    return Image.fromarray(np.dstack([cloth, solid * np.uint8(255)]), "RGBA")


def wood_frame():
    """Drawer front seen from above: slice 14."""
    size = 14 + 28 + 14
    yy, xx = np.mgrid[0:size, 0:size]
    depth = np.minimum(np.minimum(xx, size - 1 - xx), np.minimum(yy, size - 1 - yy))
    along = np.where(np.minimum(yy, size - 1 - yy) < np.minimum(xx, size - 1 - xx), xx, yy)
    grain = 0.55 + 0.16 * np.sin(depth * 2.2 + np.sin(along / 28 * 2 * np.pi) * 1.4) + 0.08 * np.sin(along / 28 * 6 * np.pi + depth)
    art = np.array(shade(grain, ["#4a2718", "#6e3d22", "#8f5530", "#b0713f", "#cc8f56"]))
    for d, color in ((0, "#1c0d12"), (1, "#d9a066"), (12, "#3a1d14"), (13, "#1c0d12")):
        art[depth == d] = (*rgb(color), 255)
    art[(np.abs(xx - yy) < 1) | (np.abs(xx + yy - size + 1) < 1)] = (*rgb("#3a1d14"), 255)
    art[depth >= 14] = 0
    for x in (6, size - 8):
        for y in (6, size - 8):
            art[y : y + 2, x : x + 2] = (*rgb("#f0d890"), 255)
            art[y + 1, x + 1] = (*rgb("#8a6a30"), 255)
    return Image.fromarray(art, "RGBA")


def sleeping_cat():
    """Two frames of the cat asleep on whatever box is nearest: only the ear and the tail move."""
    strip = Image.new("RGBA", (96, 24))
    for frame in range(2):
        cat = Image.new("RGBA", (48, 24))
        pen = ImageDraw.Draw(cat)
        fur, light = INK["k"], "#2a2050"
        pen.ellipse((10, 5 - frame, 40, 30), fill=fur)
        pen.ellipse((2, 9, 18, 24), fill=fur)
        pen.polygon([(3, 13), (3, 5), (9, 10)], fill=fur)
        pen.polygon([(10, 10), (15 + frame, 5), (17, 13)], fill=fur)
        pen.point([(4, 8), (5, 9), (14, 8)], fill=PINK)
        pen.line((5, 16, 7, 17), fill=YELLOW)
        pen.line((7, 17, 8, 16), fill=YELLOW)
        pen.line((12, 16, 14, 17), fill=YELLOW)
        pen.line((14, 17, 15, 16), fill=YELLOW)
        pen.point((10, 18), fill=PINK)
        pen.arc((15, 7 - frame, 37, 28), 210, 330, fill=light)
        pen.arc((18, 11, 34, 32), 215, 320, fill=light)
        pen.ellipse((30, 15, 45, 23 + frame), fill=fur)
        pen.line((33, 18, 41, 18 + frame), fill=light)
        pen.line((18, 23, 30, 23), fill=light)
        cat = cat.crop((0, 0, 48, 24))
        strip.paste(outline(cat, LILAC, False).crop((1, 1, 49, 25)), (48 * frame, 0))
    return strip


def inchworm():
    """Three frames of a geometer caterpillar measuring the page."""
    strip = Image.new("RGBA", (3 * 28, 14))
    for frame, (span, rise) in enumerate(((22, 1), (16, 6), (10, 10))):
        t = np.linspace(0, 1, 60)
        x = 25 - span + t * span
        y = 12 - rise * np.sin(np.pi * t) ** 1.2
        cell = Image.new("RGBA", (28, 14))
        pen = ImageDraw.Draw(cell)
        for i in range(60):
            pen.rectangle((round(x[i]) - 1, round(y[i]) - 1, round(x[i]), round(y[i])), fill="#7bd66a" if (i // 6) % 2 else "#4aa858")
        pen.rectangle((24, round(y[-1]) - 3, 26, round(y[-1])), fill="#ffb84a")
        pen.point((26, round(y[-1]) - 2), fill=INK["k"])
        strip.paste(cell, (28 * frame, 0))
    return strip


# --- The wall of 88x31 buttons ------------------------------------------------------------------------------------

BW, BH, FRAMES = 88, 31, 3


class Button:
    """A small canvas with the few things every button needs."""

    def __init__(self, ground):
        self.image = ground.copy() if isinstance(ground, Image.Image) else Image.new("RGBA", (BW, BH), (*rgb(ground), 255))
        self.pen = ImageDraw.Draw(self.image)

    def write(self, text, name, x, y, color, shadow=None, ring=None):
        """x may be a number or "c" (centred) or "r7" (7 pixels from the right edge)."""
        mask = glyphs(text, name)
        if isinstance(x, str):
            x = (BW - mask.width) // 2 if x == "c" else BW - mask.width - int(x[1:])
        if x < 1 or x + mask.width >= BW:
            raise ValueError(f"{text!r} is {mask.width} px wide and does not fit at x = {x}")
        if shadow:
            self.image.alpha_composite(tint(mask, shadow), (x + 1, y + 1))
        if ring:
            self.image.alpha_composite(outline(tint(mask, ring), ring), (x - 1, y - 1))
        self.image.alpha_composite(tint(mask, color), (x, y))
        return self

    def put(self, image, x, y):
        self.image.alpha_composite(image, (x, y))
        return self

    def edge(self, *rings):
        """Rings from the outside in: one colour, or (top-left, bottom-right) for a raised edge."""
        for i, ring in enumerate(rings):
            a, b = ring if isinstance(ring, tuple) else (ring, ring)
            self.pen.line((i, i, BW - 1 - i, i), fill=a)
            self.pen.line((i, i, i, BH - 1 - i), fill=a)
            self.pen.line((i, BH - 1 - i, BW - 1 - i, BH - 1 - i), fill=b)
            self.pen.line((BW - 1 - i, i, BW - 1 - i, BH - 1 - i), fill=b)
        return self


GRID_Y, GRID_X = np.mgrid[0:BH, 0:BW]


def scattered(seed, count, box=(2, 2, BW - 3, BH - 3)):
    rand = random.Random(seed)
    return [(rand.randint(box[0], box[2]), rand.randint(box[1], box[3])) for _ in range(count)]


def buttons(moths):
    """Every button is drawn by its own function, which gets the frame number (0 is the still one)."""

    def own(f):
        b = Button(Image.fromarray(np.dstack([knit(BW, BH, [[YELLOW], [YELLOW], [PINK, YELLOW], [YELLOW]]), np.full((BH, BW), 255, np.uint8)]), "RGBA"))
        b.pen.rectangle((32, 4, 84, 26), fill=NIGHT)
        moth = outline(pixel_moth(moths["luna"], 27, 10), NIGHT)
        b.put(flap(moth, [1, 0.72, 0.45][f]), 2, 2)
        return b.write("NOT YOUR", "caps", 36, 7, WHITE).write("SWEATER", "caps-b", 35, 16, YELLOW).edge(("#fff6a8", "#a8860c"))

    def lamp(f):
        reach = [24, 28, 21][f]
        glow = np.clip(1 - np.hypot(GRID_X - 15, GRID_Y - 14) / reach, 0, 1)
        b = Button(shade(glow, ["#0b0720", "#2a1f66", "#8a5a3a", "#ffb84a", "#fff3a0"]))
        b.put(icon("bulb"), 11, 9)
        return b.write("porch light", "micro", 36, 6, "#c9bcff").write("CLUB", "jersey-l", 36, 13, YELLOW).edge(YELLOW, "#0b0720")

    def snail(f):
        b = Button("#ffb3dc")
        for x in range(0, BW, 8):
            b.pen.line((x, 0, x + 15, BH), fill="#ffc7e6", width=3)
        b.pen.line((2, 27, 85, 27), fill="#d9559c")
        for x in range(4, 34 + f * 2, 4):
            b.pen.point((x - 2, 26), fill=WHITE)
        b.put(outline(icon("snail"), WHITE), 6 + f * 2, 13)
        return b.write("snail mail", "jersey", 25, 4, "#7a1f56").write("SOCIETY", "caps", 41, 17, "#7a1f56").edge("#7a1f56", WHITE)

    def lichen(f):
        rand = random.Random(8)
        b = Button("#6f7468")
        for color, count in (("#5c6156", 60), ("#838a7a", 60)):
            for x, y in scattered(count + len(color), count):
                b.pen.point((x, y), fill=color)
        for color in ("#c9d86a", "#e8a03a", "#a8c9b0", "#dfe8b8"):
            for _ in range(5):
                x, y = rand.randint(0, BW), rand.randint(0, BH)
                for _ in range(26):
                    dx, dy = int(rand.gauss(0, 4)), int(rand.gauss(0, 3))
                    b.pen.rectangle((x + dx, y + dy, x + dx + 1, y + dy), fill=color)
        return b.write("I", "jersey-l", 5, 9, WHITE, ring=INK["k"]).put(outline(icon("heart"), INK["k"]), 11, 11).write("lichen", "jersey-l", 24, 7, WHITE, ring=INK["k"]).edge(("#aeb59f", "#3a3f36"))

    def fog(f):
        drift = 0.5 + 0.28 * np.sin(GRID_X / 13 + GRID_Y / 5 + f * 0.7) + (GRID_Y - 15) / 60
        b = Button(shade(drift, ["#5e6a80", "#8b97aa", "#b9c3cf", "#e3e8ec"]))
        b.pen.polygon([(58, 30), (68, 12), (78, 30)], fill="#465066")
        b.pen.polygon([(70, 30), (79, 17), (87, 30)], fill="#59647a")
        for y in range(18, 30, 3):
            b.pen.line((56 + (y + f) % 5, y, 84, y), fill="#e3e8ec")
        return b.write("Ministry", "black", 5, 4, "#1d2436").write("OF FOG", "caps", 7, 21, "#1d2436").edge("#1d2436", "#e3e8ec")

    def toast(f):
        b = Button("#fff3d2")
        for y in range(0, BH, 6):
            for x in range(0, BW, 6):
                if (x + y) // 6 % 2:
                    b.pen.rectangle((x, y, x + 5, y + 5), fill="#ffe1a0")
        b.put(icon("toast"), 5, [10, 8, 9][f]).put(icon("toast"), 71, [10, 9, 8][f])
        return b.write("TOAST", "arcade", "c", 7, "#a33b14").write("index", "jersey", "c", 15, "#5b3220").edge("#a33b14", "#ffb84a")

    def bog(f):
        b = Button(shade(GRID_Y / 40 + 0.1 * np.sin(GRID_X / 5 + GRID_Y), ["#0d2b1e", "#1c5136", "#2f7a48", "#5da84f"]))
        for x, y in scattered(4, 9, (30, 21, 84, 28)):
            b.pen.ellipse((x - 3, y - 1, x + 3, y + 1), fill="#7bc95a")
        frog = icon("frog")
        if f == 2:
            ImageDraw.Draw(frog).rectangle((0, 1, 12, 3), fill="#5fc46a")
            ImageDraw.Draw(frog).line((1, 2, 3, 2), fill="#256b45")
            ImageDraw.Draw(frog).line((9, 2, 11, 2), fill="#256b45")
        b.put(outline(frog, "#0d2b1e"), 5, 14)
        for x in (76, 80, 84):
            b.pen.line((x, 6 + x % 5, x - 2, 28), fill="#a8d86a")
            b.pen.rectangle((x - 1, 4 + x % 5, x, 9 + x % 5), fill="#8a4a2a")
        return b.write("bog", "jersey-l", 23, 4, "#e6ff9a", shadow="#0d2b1e").write(".zone", "micro", 57, 12, WHITE, shadow="#0d2b1e").edge("#0d2b1e", "#7bc95a")

    def rock(f):
        b = Button(WHITE)
        b.pen.polygon([(38, 17), (42, 9), (50, 7), (56, 11), (58, 17), (54, 19), (41, 19)], fill="#9a98a3")
        b.pen.polygon([(42, 9), (50, 7), (52, 11), (44, 13)], fill="#c5c3cc")
        b.pen.line((41, 19, 55, 19), fill="#4a4855")
        b.pen.line((47, 14, 49, 17), fill="#6c6a78")
        return b.write("one (1) rock", "micro", "c", 22, "#222222").edge("#222222")

    def handmade(f):
        b = Button("#fffdf0")
        for y in range(6, BH, 5):
            b.pen.line((0, y, BW, y), fill="#bcd8ff")
        b.pen.line((13, 0, 13, BH), fill="#ff9aa8")
        for y in (5, 15, 25):
            b.pen.ellipse((4, y - 2, 8, y + 2), fill="#c9c4d8")
        b.write("hand made", "bastard", 19, 5, "#1f2a8a").write("typsos", "jersey", 19, 16, "#1f2a8a")
        b.pen.line((17, 21, 52, 19), fill="#e0405e")
        b.pen.line((17, 22, 52, 20), fill="#e0405e")
        b.pen.line((62, 27, 77, 19), fill="#ffb84a", width=3)
        b.pen.line((78, 18, 81, 17), fill="#ff8fd0", width=3)
        b.pen.point([(59, 28), (60, 28)], fill="#222222")
        return b.edge("#1f2a8a")

    def library(f):
        b = Button("#2a1420")
        rand = random.Random(3)
        x = 2
        while x < BW - 3:
            w, h = rand.randint(3, 6), rand.randint(17, 24)
            color = rand.choice(["#b8443f", "#d98a3a", "#3f7a6a", "#5a4aa0", "#c9b27a", "#7a3a5a"])
            b.pen.rectangle((x, 27 - h, x + w - 1, 26), fill=color)
            b.pen.line((x, 27 - h + 3, x + w - 1, 27 - h + 3), fill="#ffe9b0")
            b.pen.line((x + w - 1, 27 - h, x + w - 1, 26), fill="#1c0d12")
            x += w
        b.pen.rectangle((1, 27, 86, 29), fill="#8f5530")
        b.pen.rectangle((17, 4, 70, 25), fill="#ffe9b0")
        b.pen.rectangle((18, 5, 69, 24), outline="#7a3a5a")
        return b.write("night", "micro", "c", 7, "#b8443f").write("Library", "bastard", "c", 13, "#2a1420").edge("#1c0d12")

    def owls(f):
        b = Button("#10203f")
        for x, y in scattered(9, 26):
            b.pen.point((x, y), fill="#7a9ad8")
        for i in range(1, 3 + (f > 0) + (f > 1)):
            b.pen.arc((14 - i * 5, 12 - i * 5, 14 + i * 5, 12 + i * 5), 300, 60, fill=[YELLOW, "#ffb84a", "#ff8f5a", "#c9559c"][i - 1])
        b.pen.line((2, 26, 24, 26), fill="#6e3d22", width=2)
        b.put(icon("owl"), 4, 13)
        return b.write("RADIO", "jersey", 36, 4, YELLOW).write("BÚHO", "jersey", 46, 15, WHITE).write("fm", "micro", "r5", 7, "#ff8f5a").edge("#ffb84a", "#10203f")

    def birds(f):
        b = Button(YELLOW)
        b.pen.line((0, 9, 44, 11), fill="#000000")
        b.pen.line((44, 11, 88, 8), fill="#000000")
        for i, (x, y) in enumerate(((8, 6), (18, 6), (28, 7), (52, 7), (73, 5))):
            hop = 2 if f == i % 3 and f else 0
            b.put(icon("bird"), x, y - 3 - hop)
        return b.write("ONLY", "caps", 7, 17, "#000000").write("BIRDS", "arcade", 39, 17, "#000000").edge("#000000")

    def soup(f):
        b = Button("#c23a2a")
        for x in range(4, BW, 10):
            for y in range(3, BH, 8):
                b.pen.point((x + (y % 16 > 7) * 5, y), fill="#ff8a5a")
        b.pen.pieslice((3, 4, 29, 28), 0, 180, fill="#fff3d2")
        b.pen.rectangle((2, 15, 30, 17), fill=WHITE)
        b.pen.ellipse((6, 13, 26, 16), fill="#ffb84a")
        b.pen.point([(10, 14), (15, 15), (20, 14)], fill="#5fc46a")
        for x in (10, 16, 22):
            for y in range(3, 12):
                b.pen.point((x + [0, 1, 0, -1][(y + x + f) % 4], y), fill="#ffd9c9")
        return b.write("Club de", "bastard", 36, 4, "#ffe9b0").write("SOPA", "jersey-l", 36, 13, WHITE, shadow="#6a1410").edge(("#ff8a5a", "#6a1410"), ("#ff8a5a", "#6a1410"))

    def tide(f):
        b = Button("#bfe9ff")
        b.pen.ellipse((66, 4, 76, 14), fill="#fff3a0")
        for color, base, speed in (("#4aa3ff", 17, 1), ("#2565c9", 21, -1), ("#123a86", 25, 1)):
            crest = base + np.round(1.6 * np.sin((GRID_X + speed * f * 7) / 21 * 2 * np.pi)).astype(int)
            pixels = np.array(b.image)
            pixels[GRID_Y >= crest] = (*rgb(color), 255)
            pixels[GRID_Y == crest] = (255, 255, 255, 255)
            b.image = Image.fromarray(pixels, "RGBA")
            b.pen = ImageDraw.Draw(b.image)
        return b.write("tide", "jersey-l", 7, 4, "#123a86", ring=WHITE).write("table", "jersey", 48, 7, "#123a86", ring=WHITE).edge("#123a86")

    def yarn(f):
        b = Button("#3a1450")
        b.pen.line((3, 3, 25, 26), fill="#d9d2ea", width=1)
        b.pen.line((29, 3, 7, 26), fill="#d9d2ea", width=1)
        b.pen.ellipse((5, 6, 27, 28), fill="#ff8fd0")
        for i in range(4):
            b.pen.arc((5 + i * 3, 6, 27 + i * 3, 28), 110, 250, fill="#c9559c")
            b.pen.arc((5, 6 + i * 4, 27, 28 + i * 4), 200, 330, fill="#ffc7e6")
        b.pen.line([(26, 25), (34, 28), (50, 26), (66, 28), (85, 26)], fill="#ff8fd0")
        return b.write("KNIT", "jersey", 32, 3, WHITE).write("wits", "black", 51, 9, "#ffc7e6").edge(("#ff8fd0", "#c9559c"))

    def cat(f):
        b = Button("#ffb84a")
        for x in range(0, BW, 4):
            for y in range(x // 4 % 2 * 2, BH, 4):
                b.pen.point((x, y), fill="#ffd08a")
        face = icon("cat")
        if f == 1:
            ImageDraw.Draw(face).rectangle((1, 4, 8, 4), fill=INK["k"])
        b.put(outline(face, WHITE), 5, 13)
        b.write("reviewed by", "micro", 26, 4, INK["k"]).write("CAT", "jersey-l", 26, 11, INK["k"])
        for i in range(3):
            b.put(icon("star"), 62 + i * 8, 18 - i * 3)
        return b.edge(INK["k"])

    def markup(f):
        b = Button("#0d0829")
        for x, y in scattered(31, 34):
            b.pen.point((x, y), fill=[LILAC, WHITE, "#4a38b0"][(x + y + f) % 3])
        b.pen.ellipse((67, 6, 82, 21), fill="#fff3a0")
        b.pen.ellipse((62, 4, 77, 18), fill="#0d0829")
        return b.write("<moon>", "jersey", 7, 5, MINT).write("no div needed", "micro", 8, 21, "#c9bcff").edge(MINT, "#0d0829")

    def rain(f):
        b = Button("#38506e")
        b.pen.rectangle((4, 4, 27, 26), fill="#8fb0c9")
        for x, y in scattered(17, 20, (5, 4, 26, 22)):
            y = 4 + (y + f * 3) % 20
            b.pen.line((x, y, x, y + 2), fill="#dff1ff")
        for box in ((3, 3, 28, 27), (15, 3, 16, 27), (3, 14, 28, 15)):
            b.pen.rectangle(box, outline="#f6ecd0") if box[2] - box[0] > 20 and box[3] - box[1] > 20 else b.pen.rectangle(box, fill="#f6ecd0")
        return b.write("rain", "jersey-l", 34, 3, WHITE).write("diary", "bastard", 45, 16, "#bfe9ff").edge(("#8fb0c9", "#1a2a40"))

    def parking(f):
        b = Button("#1f56c9")
        b.pen.rectangle((2, 2, 85, 28), outline=WHITE)
        b.write("P", "jersey-l", 7, 8, WHITE)
        b.put(outline(icon("beetle"), WHITE), 21, 9)
        return b.write("beetle", "jersey", 38, 5, WHITE).write("parking", "micro", 46, 19, "#bfd6ff").edge("#0e2f7a")

    def ghost(f):
        b = Button("#241536")
        for x in range(0, BW, 11):
            b.pen.line((x, 0, x, BH), fill="#33204a", width=4)
        b.pen.rectangle((0, 25, BW, BH), fill="#160b24")
        b.put(icon("ghost"), 8, [12, 10, 11][f])
        b.pen.rectangle((68, 6, 81, 25), fill="#6e3d22")
        b.pen.rectangle((69, 7, 80, 25), outline="#a8673a")
        b.pen.point((79, 17), fill=YELLOW)
        return b.write("9", "micro", 73, 10, YELLOW).write("ghost", "black", 25, 3, "#e9dcff").write("in room", "micro", 29, 20, "#a78fd0").edge("#a78fd0")

    def worm(f):
        b = Button("#5b3220")
        for x, y in scattered(12, 60):
            b.pen.point((x, y), fill=["#3f2114", "#7a4a30"][x % 2])
        b.pen.rectangle((0, 0, BW, 6), fill="#5fc46a")
        for x in range(0, BW, 3):
            b.pen.line((x, 6, x, 7 + x % 4), fill="#5fc46a")
        for i in range(74):
            y = 24 + round(2.2 * np.sin(i / 5 + f * 2.1))
            b.pen.rectangle((7 + i, y, 8 + i, y + 2), fill="#ffb3c9" if i // 5 % 5 else "#e0809c")
        b.pen.point((79, 24 + round(2.2 * np.sin(72 / 5 + f * 2.1))), fill=INK["k"])
        return b.write("WORM", "arcade", 9, 11, "#ffd9e2", shadow="#2a120a").write("facts", "jersey", 46, 7, WHITE, shadow="#2a120a").edge("#2a120a")

    def spoons(f):
        b = Button("#7a1f3a")
        for y in range(0, BH, 2):
            b.pen.line((0, y, BW, y), fill="#6a1830")
        for i in range(7):
            x = 6 + i * 11
            metal = ["#e6e3ee", "#d9c27a", "#b9b4cf"][i % 3]
            size = [3, 2, 3, 2, 3, 3, 2][i]
            b.pen.ellipse((x, 3, x + size * 2, 9), fill=metal)
            b.pen.point((x + 1, 5), fill=WHITE)
            b.pen.line((x + size, 9, x + size, 15), fill=metal)
        return b.write("spoon museum", "micro", "c", 20, "#ffe9b0").edge("#d9c27a", "#7a1f3a", "#d9c27a")

    def swap(f):
        b = Button("#dff3c9")
        for x, y in scattered(77, 40):
            b.pen.line((x, y, x, y + 1), fill="#a9d68a")
        b.put(icon("cap"), 4, 13).put(icon("cap").resize((8, 8), Image.NEAREST), 17, 18)
        return b.write("mushroom", "micro", 30, 4, "#256b45").write("SWAP", "jersey-l", 29, 11, "#8a1f34").edge("#256b45", "#dff3c9", "#e0405e")

    def outside(f):
        b = Button("#7fd0ff")
        b.pen.rectangle((0, 20, BW, BH), fill="#5fc46a")
        b.pen.ellipse((40, 14, 100, 44), fill="#3f9a56")
        for x in (6 + f, 40 - f):
            b.pen.ellipse((x, 4, x + 11, 8), fill=WHITE)
            b.pen.ellipse((x + 3, 2, x + 8, 7), fill=WHITE)
        b.pen.line((72, 14, 72, 21), fill="#5b3220", width=2)
        b.pen.ellipse((66, 5, 79, 16), fill="#256b45")
        b.pen.ellipse((68, 6, 74, 11), fill="#3f9a56")
        return b.write("OUTDOORS", "arcade", 5, 11, WHITE, ring="#124a7a").write("the original site", "micro", 5, 22, "#0d2b1e").edge(("#dff3ff", "#256b45"))

    def lunch(f):
        b = Button("#ff8f5a")
        rays = (np.degrees(np.arctan2(GRID_Y - 40, GRID_X - 70)) // 9 % 2) > 0
        pixels = np.array(b.image)
        pixels[rays] = (*rgb("#ffb84a"), 255)
        b.image = Image.fromarray(pixels, "RGBA")
        b.pen = ImageDraw.Draw(b.image)
        b.put(icon("cup"), 71, 13)
        return b.write("SIESTA", "jersey-l", 5, 4, "#5a1040", shadow="#ffe9b0").write("web ring", "micro", 6, 21, "#5a1040").edge("#5a1040")

    return [
        ("Not Your Sweater", own), ("Porch Light Club", lamp), ("Snail Mail Society", snail), ("Ministry of Fog", fog), ("Toast Index", toast), ("bog.zone", bog),
        ("One (1) Rock", rock), ("Radio Búho FM", owls), ("I love lichen", lichen), ("Night Library", library), ("Only Birds", birds),
        ("Club de Sopa", soup), ("Tide Table", tide), ("Hand Made", handmade), ("Knit Wits", yarn), ("Reviewed by Cat", cat), ("Moon", markup),
        ("Rain Diary", rain), ("Beetle Parking", parking), ("Ghost in Room 9", ghost), ("Worm Facts", worm), ("Spoon Museum", spoons),
        ("Mushroom Swap", swap), ("Outdoors", outside), ("Siesta Web Ring", lunch),
    ]


def button_sheet(moths):
    """One row per button, one column per frame."""
    wall = buttons(moths)
    sheet = Image.new("RGBA", (BW * FRAMES, BH * len(wall)))
    for row, (_, draw) in enumerate(wall):
        for frame in range(FRAMES):
            sheet.paste(draw(frame).image, (BW * frame, BH * row))
    return sheet, [name for name, _ in wall]


# --- Output ----------------------------------------------------------------------------------------------------------


def moon_strip():
    """Eight phases in a row, from new to old."""
    strip = Image.new("RGBA", (8 * 19, 17))
    yy, xx = np.mgrid[0:17, 0:17]
    x, y = (xx - 8) / 7.6, (yy - 8) / 7.6
    disc = x**2 + y**2 <= 1
    rand = random.Random(9)
    seas = np.zeros((17, 17), bool)
    for _ in range(5):
        cx, cy, r = rand.uniform(-0.6, 0.6), rand.uniform(-0.6, 0.6), rand.uniform(0.12, 0.3)
        seas |= (x - cx) ** 2 + (y - cy) ** 2 < r**2
    for phase in range(8):
        limb = np.sqrt(np.clip(1 - y**2, 0, 1)) * np.cos(phase / 8 * 2 * np.pi)
        lit = x > limb if phase <= 4 else x < -limb
        pixels = np.zeros((17, 17, 4), np.uint8)
        pixels[disc] = (*rgb("#3a2c78"), 255)
        pixels[disc & lit] = (*rgb("#fff3a0"), 255)
        pixels[disc & lit & seas] = (*rgb("#e3c95a"), 255)
        strip.paste(Image.fromarray(pixels, "RGBA"), (phase * 19 + 1, 0))
    return strip


# Headings set in pixel type: key -> (font, English, Spanish).
HEADINGS = {
    "nav": ("jersey", "my house", "mi casa"),
    "now": ("jersey", "right now", "ahora mismo"),
    "drawer": ("black", "The Good Drawer", "El caj\u00f3n bueno"),
    "log": ("jersey-l", "porch log", "diario del porche"),
    "guests": ("jersey", "guestbook", "libro de visitas"),
    "rules": ("black", "House Rules", "Reglas de la casa"),
    "ring": ("jersey", "The Nightshift Ring", "El anillo nocturno"),
    "wall": ("jersey-l", "good neighbors", "buenos vecinos"),
}

ICONS = ["door", "log", "drawer", "crawler", "boot", "letter", "moon", "cellar", "face", "ear", "cup", "bulb", "owl", "cap", "snail", "heart"]

# Widths of the cut-outs on the page, at twice their largest size on screen.
PLATE_WIDTHS = {"luna": 500, "io": 290, "regal": 300, "sphinx": 310, "clearwing": 240, "tiger": 270, "bella": 250, "underwing": 280, "devil": 420}


def save_pixels(image, name):
    """Few colours, so an indexed PNG is both exact and small."""
    path = SAMPLE_IMG / f"{SLUG}-{name}.png"
    colors = len(image.getcolors(1 << 20))
    image = image.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE) if colors <= 256 else image
    image.save(path, optimize=True)


def words_sheet(column):
    """All headings of one language as white letters, doubled; the page uses them as a mask."""
    masks = {key: glyphs(entry[column], entry[0]) for key, entry in HEADINGS.items()}
    sheet = Image.new("L", (max(m.width for m in masks.values()), sum(m.height + 2 for m in masks.values())))
    boxes, y = {}, 0
    for key, mask in masks.items():
        sheet.paste(mask, (0, y))
        boxes[key] = [y * 2, mask.width * 2, mask.height * 2, HEADINGS[key][column]]
        y += mask.height + 2
    return tint(sheet, WHITE).resize((sheet.width * 2, sheet.height * 2), Image.NEAREST), boxes


def main():
    moths = {name: cut(name) for name in CUTS}
    for name, width in PLATE_WIDTHS.items():
        image = moths[name]
        small = image.resize((width, round(width * image.height / image.width)), Image.LANCZOS)
        small.save(SAMPLE_IMG / f"{SLUG}-{name}.webp", quality=80, method=6)
    scene = porch(moths)
    save_pixels(scene, "porch")
    save_pixels(knitted_title(["NOT YOUR", "SWEATER"], 5), "title-en")
    save_pixels(knitted_title(["NO FUE", "TU SU\u00c9TER"], 7, 54, 52), "title-es")
    save_pixels(tile(moths), "tile")
    save_pixels(knit_frame(), "knit")
    save_pixels(wood_frame(), "wood")
    save_pixels(sleeping_cat(), "cat")
    save_pixels(inchworm(), "inchworm")
    save_pixels(moon_strip(), "moons")
    icons = Image.new("RGBA", (12 * len(ICONS), 12))
    for i, name in enumerate(ICONS):
        icons.paste(icon(name).crop((0, 0, 12, 12)), (12 * i, 0))
    save_pixels(icons, "icons")
    sheet, names = button_sheet(moths)
    save_pixels(sheet, "buttons")
    boxes = {}
    for column, locale in ((1, "en"), (2, "es")):
        words, boxes[locale] = words_sheet(column)
        save_pixels(words, f"words-{locale}")
    lines = ["// Written by scripts/art/indie-web-revival.py. Do not edit by hand.", ""]
    lines += ["/** Headings in pixel type: [top, width, height, text] inside words-<locale>.png, in CSS pixels. */"]
    lines += [f"export const HEADINGS = {json.dumps(boxes, indent=2, ensure_ascii=False)} as const;", ""]
    lines += ["/** The 88x31 buttons, top to bottom as they stand in buttons.png; each row has three frames. */"]
    lines += [f"export const BUTTONS = {json.dumps(names, indent=2, ensure_ascii=False)} as const;", ""]
    lines += ["/** Pixel icons, left to right as they stand in icons.png. */", f"export const ICONS = {json.dumps(ICONS)} as const;", ""]
    (WEB / "samples" / SLUG / "lettering.ts").write_text("\n".join(lines), encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
