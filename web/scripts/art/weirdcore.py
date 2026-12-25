"""Pictures for the weirdcore sample and emblem: real photographs of empty places with one thing wrong in each.

Run from web/:  python scripts/art/weirdcore.py [folder with the lettering renders]
Needs numpy, opencv-python and Pillow. The sources (all CC0 or public domain, checked on their Wikimedia Commons
pages) are downloaded once to the system temp folder. The 3D line comes from weirdcore-word.py.
"""
import sys
import tempfile
import time
import urllib.parse
import urllib.request
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

SAMPLE = Path("public/sample-img")
EMBLEM = Path("emblems/src/img")
CACHE = Path(tempfile.gettempdir()) / "weirdcore-sources"

SOURCES = {
    "hall": "Ridgewood hallway 01.jpg",
    "grass": "Mowed fresh green seamless healthy lawn grass turf texture.jpg",
    "sky": "Clouds 07.jpg",
    "house": "House in Anchorage, Alaska.jpg",
    "pool": "Access ramp on indoor pool, Runcorn Swimming Pool, Runcorn DSCF6203.jpg",
    "wait": "Lounge at the Summit Community Center in Summit, New Jersey.jpg",
    "bed": "Merida - Consulate Office Building - 1976 - Bedroom.jpg",
    "slide": "Slide for children.jpg",
    "eye": "Brown eye.jpg",
    "wings": "Martin Schongauer - The Angel of the Annunciation - 1958.173 - Cleveland Museum of Art.jpg",
    "wall": "Babcock Theatre Building, Upstairs Hallway 1, Billings MT, 2026.jpg",
    "stairs": "Stairwell - NÄL hospital 1.jpg",
    "class": "Classroom with chairs and blackboard at Cornell University.jpg",
    "park": "Empty 6th-floor retail parking garage at Legacy West, Plano, TX.jpg",
}
# Photographs wider than this are fetched at this width; every coordinate below refers to that size.
WIDTH = 1920
NARROW = {"grass", "eye", "slide", "class"}

rng = np.random.default_rng(1998)


def load(name):
    CACHE.mkdir(exist_ok=True)
    path = CACHE / f"{name}.jpg"
    if not path.exists():
        query = "" if name in NARROW else f"?width={WIDTH}"
        url = "https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(SOURCES[name]) + query
        request = urllib.request.Request(url, headers={"User-Agent": "sample-art-script/1.0"})
        with urllib.request.urlopen(request, timeout=60) as response:
            path.write_bytes(response.read())
        time.sleep(1)
    image = cv2.imread(str(path))
    if image is None:
        raise SystemExit(f"{path} is not a picture; delete it and run again")
    return image.astype(np.float32) / 255


def polygon(shape, points, soft=0.0):
    mask = np.zeros(shape[:2], np.float32)
    cv2.fillPoly(mask, [np.array(points, np.int32)], 1.0, cv2.LINE_AA)
    return cv2.GaussianBlur(mask, (0, 0), soft) if soft else mask


def over(base, layer, mask):
    return base * (1 - mask[..., None]) + layer * mask[..., None]


def warp(image, source, target, shape):
    matrix = cv2.getPerspectiveTransform(np.float32(source), np.float32(target))
    size = (shape[1], shape[0])
    inside = polygon(shape, target)
    return cv2.warpPerspective(image, matrix, size, flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE), inside


def noise(shape, cell):
    small = rng.random((shape[0] // cell + 2, shape[1] // cell + 2)).astype(np.float32)
    return cv2.resize(small, (shape[1], shape[0]), interpolation=cv2.INTER_CUBIC)


def fit(image, width, height):
    """Cover, centred."""
    scale = max(width / image.shape[1], height / image.shape[0])
    big = cv2.resize(image, (round(image.shape[1] * scale), round(image.shape[0] * scale)), interpolation=cv2.INTER_AREA)
    top, left = (big.shape[0] - height) // 2, (big.shape[1] - width) // 2
    return big[top : top + height, left : left + width]


def cheap_camera(image, balance=(1.0, 1.0, 1.0), flash=0.35, grain=0.024, quality=26, centre=(0.5, 0.55), gamma=1.0, saturation=0.8):
    """What a small camera of the late nineties, its flash and two rounds of JPEG do to a photograph."""
    height, width = image.shape[:2]
    out = np.clip(image, 0, 1) ** gamma
    grey = out.mean(axis=2, keepdims=True)
    out = grey + (out - grey) * saturation
    y, x = np.mgrid[0:height, 0:width].astype(np.float32)
    distance = np.hypot((x / width - centre[0]) * 1.1, y / height - centre[1])
    out *= (1 + flash * (0.55 - distance * 1.5))[..., None]
    out *= np.float32(balance)
    # The sensor is noisiest in the blue channel, and in blotches rather than dots.
    out += (cv2.resize(rng.normal(0, 1, (height // 2 + 1, width // 2 + 1, 3)).astype(np.float32), (width, height))) * np.float32([1.3, 0.8, 1.0]) * grain
    out = np.clip(0.045 + out * 0.95, 0, 1)
    # In-camera sharpening leaves a light line around every edge.
    out = np.clip(out + (out - cv2.GaussianBlur(out, (0, 0), 1.1)) * 0.9, 0, 1)
    data = (out * 255).astype(np.uint8)
    for q in (quality + 20, quality):
        data = cv2.imdecode(cv2.imencode(".jpg", data, [cv2.IMWRITE_JPEG_QUALITY, q])[1], cv2.IMREAD_COLOR)
    return data


def save(image, name, quality=62, folders=(SAMPLE,)):
    data = image if image.dtype == np.uint8 else (np.clip(image, 0, 1) * 255).astype(np.uint8)
    code = cv2.COLOR_BGRA2RGBA if data.shape[2] == 4 else cv2.COLOR_BGR2RGB
    for folder in folders:
        path = folder / f"weirdcore-{name}.webp"
        Image.fromarray(cv2.cvtColor(data, code)).save(path, quality=quality, method=6)
        print(path, data.shape[1], data.shape[0], f"{path.stat().st_size / 1024:.0f} KB")


# The corridor -----------------------------------------------------------------------------------------------------

HALL_HEIGHT = 2240  # the lawn runs on below the photograph (1440 px tall), under the rest of the page
VANISH = (634.0, 649.0)
DOOR = ((945, 477), (1114, 477), (1116, 836), (943, 836))


def ground(shape, tile):
    """The lawn in the floor's own perspective: one tile is about a metre, seen from eye height."""
    y, x = np.mgrid[0 : shape[0], 0 : shape[1]].astype(np.float32)
    depth = 1500.0 / np.maximum(y - VANISH[1], 1.0)
    side = (x - VANISH[0]) * depth / 1500.0
    size = tile.shape[0]
    levels = [tile]
    for _ in range(5):
        half = cv2.resize(levels[-1], None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
        levels.append(half)
    out = np.zeros((*shape[:2], 3), np.float32)
    # Texture pixels per screen pixel decides the level, as in a game of the time.
    level = np.clip(np.log2(np.maximum(depth * depth * size / 1500.0 / 1.5, 1.0)), 0, 4.999)
    for i, texture in enumerate(levels):
        weight = np.clip(1 - np.abs(level - i), 0, 1)
        if weight.max() == 0:
            continue
        s = texture.shape[0]
        u = np.mod(side * s * 0.9, s).astype(np.float32)
        v = np.mod(depth * s * 0.9, s).astype(np.float32)
        out += cv2.remap(texture, u, v, cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP) * weight[..., None]
    return out


def dull(grass):
    """An overcast lawn: less green, less contrast than the texture."""
    grey = grass.mean(axis=2, keepdims=True)
    return (0.16 + (grey + (grass - grey) * 0.5) * 0.66) * np.float32([0.92, 1.08, 1.08])


def corridor():
    photo = load("hall")
    scene = np.zeros((HALL_HEIGHT, WIDTH, 3), np.float32)
    scene[:1440] = photo

    # The loudspeaker goes, and the left wall, which held notices, becomes the right wall mirrored.
    box = polygon(scene.shape, [(1740, 30), (1920, -10), (1920, 215), (1740, 215)], 12)
    below = np.roll(scene, (-215, 0), (0, 1))
    scene = over(scene, below * 0.97, box)
    right = [(1132, 405), (1132, 905), (1918, 1299), (1918, 24)]
    left = [(476, 385), (488, 948), (-4, 1962), (-4, -404)]
    copy, inside = warp(scene, right, left, scene.shape)
    scene = over(scene, copy, inside)
    # The pillar beside the door is the one across the corridor.
    scene[440:884, 476:572] = cv2.resize(photo[475:838, 1004:1032], (96, 444)) * 0.94
    end = cv2.resize(photo[480:560, 1040:1125], (110, 150))
    scene[610:760, 660:770] = end * 0.96

    # Sky behind the ceiling grid. The tiles' own light and seams stay on it, and so do the lamps.
    ceiling = polygon(scene.shape, [(240, 0), (470, 392), (470, 470), (565, 551), (840, 551), (1003, 472), (1130, 470), (1130, 405), (1515, 216), (1765, 96), (1920, 18), (1920, 0)])
    lum = scene.mean(axis=2)
    lamp = cv2.GaussianBlur((lum > 0.9).astype(np.float32) * ceiling, (0, 0), 1.2)
    tiles = np.minimum(lum, 0.72)
    local = cv2.GaussianBlur(tiles, (0, 0), 22)
    seams = np.clip(1 + (tiles - local) * 5, 0.55, 1.1)
    sky = np.zeros_like(scene)
    sky[:560] = cv2.resize(load("sky")[330:850], (WIDTH, 560), interpolation=cv2.INTER_AREA)
    sky = np.clip((sky - 0.16) * 1.1, 0, 1) * seams[..., None]
    scene = over(scene, sky, ceiling * (1 - np.clip(lamp * 1.4, 0, 1)))

    # Lawn instead of vinyl, with blades that climb the skirting board.
    edge = noise(scene.shape, 5) - 0.5
    floor = polygon(scene.shape, [(0, 1950), (250, 1434), (486, 942), (486, 872), (568, 768), (842, 768), (1005, 838), (1132, 832), (1132, 900), (1920, 1290), (1920, HALL_HEIGHT), (0, HALL_HEIGHT)], 4)
    reach = np.linspace(0.25, 1.0, HALL_HEIGHT, dtype=np.float32)[:, None]
    floor = np.clip((floor + edge * 0.9 * reach - 0.34) * 6, 0, 1)
    lawn = ground(scene.shape, load("grass"))
    shine = np.ones(scene.shape[:2], np.float32)
    shine[:1440] = cv2.GaussianBlur(photo.mean(axis=2), (0, 0), 14)
    shine[1440:] = shine[1439]
    shine = 0.55 + 0.75 * cv2.GaussianBlur(shine, (0, 0), 20)
    patches = 0.82 + 0.36 * noise(scene.shape, 170)
    lawn = dull(lawn) * (shine * patches)[..., None]
    scene = over(scene, lawn, floor)

    # Somebody's front door, with its frame and step, upright in the grass and a little too large.
    house = load("house")
    left, top, width, height = 566, 404, 216, 462
    target = [(left, top), (left + width, top), (left + width + 2, top + height), (left - 2, top + height)]
    shade = polygon(scene.shape, [(left - 6, top + height - 8), (left + width + 4, top + height - 8), (left + width + 150, top + height + 54), (left + 70, top + height + 62)], 9)
    scene *= (1 - 0.6 * shade)[..., None]
    door, inside = warp(house, DOOR, target, scene.shape)
    lit = polygon(scene.shape, [(left + 46, top + 44), (left + 170, top + 44), (left + 170, top + 244), (left + 46, top + 244)], 2)
    door = door * 1.12 + lit[..., None] * np.float32([0.10, 0.26, 0.34])
    tufts = np.clip((edge[..., None][..., 0] + 0.5) * 1.6, 0, 1)
    foot = np.clip((np.arange(HALL_HEIGHT, dtype=np.float32)[:, None] - (top + height - 14)) / 10, 0, 1) * tufts
    scene = over(scene, door, inside * (1 - foot))
    glow = np.zeros(scene.shape[:2], np.float32)
    cv2.circle(glow, (left + 108, top + 150), 120, 1.0, -1)
    scene += cv2.GaussianBlur(glow, (0, 0), 70)[..., None] * np.float32([0.03, 0.10, 0.15])
    return scene


# The rooms --------------------------------------------------------------------------------------------------------

ROOM = (380, 285)


def room(image, box, name, **camera):
    """Crop, shrink to what the camera could store, and develop badly."""
    left, top, width = box
    crop = image[top : top + round(width * 0.75), left : left + width]
    small = cv2.resize(crop, ROOM, interpolation=cv2.INTER_AREA)
    save(cheap_camera(small, **camera), name, 58)
    return small


def clone(image, source, target):
    """Paint one rectangle (x, y, w, h) over another, stretched, with a soft edge."""
    x, y, w, h = source
    tx, ty, tw, th = target
    patch = cv2.resize(image[y : y + h, x : x + w], (tw, th))
    mask = np.zeros((th, tw), np.float32)
    mask[2:-2, 2:-2] = 1
    mask = cv2.GaussianBlur(mask, (0, 0), 1.5)[..., None]
    image[ty : ty + th, tx : tx + tw] = image[ty : ty + th, tx : tx + tw] * (1 - mask) + patch * mask


BED = [(0, 640), (0, 1235), (420, 1361), (985, 1361), (1395, 1140), (1405, 1090), (1460, 1105), (1440, 1010), (1370, 925), (900, 850), (520, 805), (505, 575), (0, 625)]


def rooms():
    # Waiting room: every picture on its walls is a picture of this waiting room.
    waiting = load("wait").copy()
    clone(waiting, (230, 640, 60, 60), (285, 315, 60, 70))
    for _ in range(2):
        small = waiting.copy()
        for target in ([(1213, 327), (1387, 345), (1380, 458), (1209, 446)], [(1548, 341), (1757, 347), (1755, 478), (1545, 462)]):
            copy, inside = warp(small, [(300, 0), (1740, 0), (1740, 1079), (300, 1079)], target, waiting.shape)
            waiting = over(waiting, copy, inside)
    clone(waiting, (600, 190, 40, 90), (558, 285, 100, 165))
    room(waiting, (450, 0, 1438), "waiting", balance=(0.82, 1.02, 1.06), flash=0.3)

    # Pool: filled with sky. The swimmers at the far end are painted out.
    pool = load("pool").copy()
    clone(pool, (330, 590, 100, 90), (435, 590, 160, 90))
    clone(pool, (330, 590, 100, 40), (510, 560, 130, 60))
    water = polygon(pool.shape, [(210, 990), (250, 948), (1010, 812), (1440, 765), (1840, 775), (905, 1195)], 1.5)
    rail = ((pool.max(axis=2) - pool.min(axis=2)) < 0.10).astype(np.float32) * (pool.mean(axis=2) > 0.42)
    rail *= polygon(pool.shape, [(1030, 780), (1900, 740), (1900, 830), (1240, 1130), (1130, 1130)])
    rail = cv2.GaussianBlur(cv2.morphologyEx(rail, cv2.MORPH_CLOSE, np.ones((9, 5))), (0, 0), 1)
    clouds, _ = warp(load("sky"), [(300, 250), (1920, 250), (1920, 840), (300, 840)], [(100, 760), (1900, 740), (2100, 1240), (-100, 1240)], pool.shape)
    pool = over(pool, clouds * 1.02, water * (1 - np.clip(rail, 0, 1)))
    room(pool, (130, 380, 1340), "pool", balance=(1.08, 1.05, 0.86), flash=0.25, saturation=0.9)

    # Bedroom: a playground slide comes down from the ceiling and ends on the blanket.
    bedroom = load("bed").copy()
    slide = load("slide")
    hue = cv2.cvtColor((slide * 255).astype(np.uint8), cv2.COLOR_BGR2HSV)
    yellow = ((hue[..., 0] > 17) & (hue[..., 0] < 29) & (hue[..., 1] > 165) & (hue[..., 2] > 120)).astype(np.uint8)
    chute = polygon(slide.shape, [(20, 322), (25, 366), (70, 372), (122, 366), (400, 142), (398, 104), (352, 112), (85, 318)])
    mask = cv2.morphologyEx(yellow, cv2.MORPH_CLOSE, np.ones((7, 7))).astype(np.float32) * chute
    source = [(20, 100), (400, 100), (400, 372), (20, 372)]
    target = [(560, -260), (1920, -260), (1900, 1040), (545, 1040)]
    copy, _ = warp(slide, source, target, bedroom.shape)
    matte, _ = warp(mask, source, target, bedroom.shape)
    shadow = np.roll(cv2.GaussianBlur(matte, (0, 0), 16), (46, 30), (0, 1))
    bedroom *= (1 - 0.45 * shadow)[..., None]
    bedroom = over(bedroom, copy * 0.96, np.clip(cv2.GaussianBlur(matte, (0, 0), 2) * 1.5 - 0.25, 0, 1))
    room(bedroom, (60, 0, 1816), "bedroom", balance=(0.92, 1.0, 1.05), flash=0.45, gamma=0.85, centre=(0.4, 0.5))

    # Stairs: the same photograph the other way up. The handrail does not seem to mind.
    stairs = load("stairs")
    room(stairs[::-1, ::-1], (0, 700, 1920), "stairs", balance=(0.9, 1.06, 0.95), flash=0.2)

    # Classroom: one window, too many times, and one of them where the blackboard was.
    lecture = load("class").copy()
    wall = lecture.copy()
    for x in (212, 640, 795):
        clone(wall, (425, 0, 195, 197), (x, 0, 150 if x != 212 else 172, 197))
    clone(wall, (425, 0, 195, 197), (10, 20, 190, 190))
    room(wall, (60, 0, 940), "classroom", balance=(0.9, 1.04, 0.98), flash=0.3, gamma=0.9)

    # Corridor: it ends out of doors.
    passage = load("wall").copy()
    outside = cv2.resize(load("house")[560:1079, 1240:1920], (120, 150))
    passage[508:684, 402:532] = cv2.resize(outside, (130, 176)) * 1.35
    glow = polygon(passage.shape, [(402, 508), (532, 508), (532, 684), (402, 684)], 45)
    passage += glow[..., None] * np.float32([0.10, 0.22, 0.20])
    room(passage, (0, 200, 1500), "corridor", balance=(0.86, 1.02, 1.04), flash=0.3)

    # The room too many: the bed, made, on the top floor of a car park.
    park = load("park").copy()
    bed = load("bed")
    mask = polygon(bed.shape, BED, 1.5)
    clone(park, (560, 640, 180, 300), (905, 590, 150, 489))
    scale = 0.60
    move = np.float32([[scale, 0, 560], [0, scale, 215]])
    size = (WIDTH, park.shape[0])
    placed = cv2.warpAffine(bed, move, size, flags=cv2.INTER_AREA)
    matte = cv2.warpAffine(mask, move, size, flags=cv2.INTER_AREA)
    shadow = polygon(park.shape, [(560, 950), (815, 1040), (1150, 1045), (1480, 880), (1620, 930), (1330, 1079), (700, 1079)], 14)
    park *= (1 - 0.6 * shadow)[..., None]
    park = over(park, placed * np.float32([1.12, 1.0, 0.92]), matte)
    room(park, (330, 0, 1438), "carpark", balance=(1.04, 1.02, 0.92), flash=0.15, saturation=0.7)

    # The house, after its front door was handed in: siding where the door was.
    house = load("house").copy()
    clone(house, (640, 676, 60, 60), (936, 476, 188, 100))
    clone(house, (1118, 676, 20, 90), (936, 560, 188, 280))
    for x in range(948, 1120, 36):
        house[478:838, x : x + 3] *= 0.8
    clone(house, (930, 300, 60, 100), (660, 108, 180, 370))
    house[455:480, 875:920] = house[455:480, 830:875]
    room(house, (420, 40, 1330), "house", balance=(0.88, 1.03, 1.02), flash=0.1, saturation=0.75, gamma=0.95)


# The eye ----------------------------------------------------------------------------------------------------------


def cut_out(image, outline):
    """Scissors: straight snips, a white paper rim and no patience."""
    mask = polygon(image.shape, outline)
    return np.dstack([image, mask])


def eye():
    """A flash photograph of an eye between two wings of a fifteenth-century engraving."""
    print_ = load("wings")
    scale = print_.shape[1] / 1635
    outline = [(212, 640), (222, 470), (262, 318), (330, 205), (400, 158), (425, 200), (418, 330), (424, 432), (528, 500), (590, 545), (586, 720), (500, 790), (425, 806), (290, 884), (268, 990), (262, 1215), (235, 1110), (212, 860)]
    points = [(round(x * scale), round(y * scale)) for x, y in outline]
    wing = cut_out(np.clip((print_ - 0.10) * 1.16, 0, 1), points)
    x0, y0 = min(p[0] for p in points), min(p[1] for p in points)
    wing = wing[y0 : max(p[1] for p in points), x0 : max(p[0] for p in points)]

    canvas = np.zeros((1000, 1500, 4), np.float32)

    def paste(layer, matrix):
        size = (canvas.shape[1], canvas.shape[0])
        placed = cv2.warpAffine(np.dstack([layer[..., :3] * layer[..., 3:], layer[..., 3:]]), np.float32(matrix), size, flags=cv2.INTER_AREA)
        canvas[:] = placed + canvas * (1 - placed[..., 3:])

    h, w = wing.shape[:2]
    root = (w - 10, 420)
    for sign, turn, size, at in ((-1, 34, 0.78, (600, 420)), (1, 27, 0.82, (905, 410))):
        layer = wing if sign == -1 else wing[:, ::-1]
        pivot = (root[0] if sign == -1 else w - root[0], root[1])
        matrix = cv2.getRotationMatrix2D(pivot, sign * turn, size)
        matrix[0, 2] += at[0] - pivot[0]
        matrix[1, 2] += at[1] - pivot[1]
        paste(layer, matrix)

    photo = load("eye")
    lids = [(30, 262), (96, 176), (190, 96), (300, 52), (430, 46), (560, 66), (668, 150), (735, 268), (706, 352), (560, 392), (420, 420), (300, 408), (170, 356)]
    lid = cut_out(np.clip((photo - 0.05) * 1.12, 0, 1), lids)
    paste(lid, [[0.86, 0.03, 410], [-0.03, 0.86, 250]])
    rgb = canvas[..., :3] / np.maximum(canvas[..., 3:], 1e-3)
    small = cv2.resize(rgb, (480, 320), interpolation=cv2.INTER_AREA)
    alpha = cv2.resize(canvas[..., 3], (480, 320), interpolation=cv2.INTER_AREA)
    developed = cheap_camera(small, balance=(1.0, 1.0, 0.98), flash=0.1, grain=0.02, quality=40, saturation=0.9)
    # The selection was made with a hard tool on a small picture, so its edge shows steps.
    hard = (cv2.resize(alpha, (240, 160), interpolation=cv2.INTER_AREA) > 0.5).astype(np.uint8) * 255
    hard = cv2.resize(hard, (480, 320), interpolation=cv2.INTER_NEAREST)
    save(np.dstack([developed, hard]), "eye", 70, (SAMPLE, EMBLEM))


def word(folder):
    """The rendered line, taken through the same camera and cut with the same hard edge."""
    for locale in ("en", "es"):
        path = Path(folder) / f"word-{locale}.png"
        render = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
        if render is None:
            raise SystemExit(f"{path} is missing; run weirdcore-word.py first")
        render = cv2.resize(render.astype(np.float32) / 255, (1000, 750), interpolation=cv2.INTER_AREA)
        # Pixels outside the letters take the letters' pink, so that JPEG does not draw a dark line round them.
        matte = render[..., 3:]
        colour = render[..., :3] * matte + np.float32([0.45, 0.1, 0.75]) * (1 - matte)
        developed = cheap_camera(colour, flash=0.05, grain=0.015, quality=50, saturation=1.25)
        alpha = (np.clip((matte - 0.35) * 3.3, 0, 1) * 255).astype(np.uint8)
        save(np.dstack([developed, alpha]), f"word-{locale}", 55, (SAMPLE, EMBLEM) if locale == "en" else (SAMPLE,))


def main():
    scene = corridor()
    photo = cv2.resize(scene, (840, 980), interpolation=cv2.INTER_AREA)
    developed = cheap_camera(photo, balance=(0.90, 1.05, 0.98), flash=0.28, grain=0.03, quality=30, centre=(0.42, 0.42), gamma=0.95, saturation=0.88)
    save(developed, "corridor-lawn", 44)
    save(developed[:620], "corridor-lawn", 80, (EMBLEM,))
    # The same grass seen from straight above, for pages longer than the photograph.
    tile = cv2.resize(load("grass"), (360, 360), interpolation=cv2.INTER_AREA)
    save(cheap_camera(np.tile(dull(tile) * 0.95, (3, 3, 1)), balance=(0.90, 1.05, 0.98), flash=0, quality=30, gamma=0.95, saturation=0.88)[360:720, 360:720], "lawn", 32)
    rooms()
    eye()
    if len(sys.argv) > 1:
        word(sys.argv[1])


if __name__ == "__main__":
    main()
