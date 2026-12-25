"""
Scene MySpace, 3D half: the invented people and the plush monster of the sample's profile page.

Hair is built strand by strand (roots on a scalp, a side part, gravity, clumps, razor-cut ends) and the face is
always behind a camera, a plush or the hair itself, so nobody real is shown. Cut-outs go to the folder given after
"--" (emblems/src/img); scripts/art/scene-myspace-page.py grades them and composes every picture of the page.

blender -b --factory-startup --python scripts/art/scene-myspace.py -- <out folder> [moxie kit bex plush] [--draft]
"""
import math
import os
import sys

import bpy
import numpy as np

ARGS = sys.argv[sys.argv.index("--") + 1:]
OUT = os.path.abspath(ARGS[0])
DRAFT = "--draft" in ARGS
WANTED = [a for a in ARGS[1:] if not a.startswith("--")] or ["moxie", "kit", "bex", "plush"]

HEAD = np.array([0.80, 0.96, 1.12])
PINK = (0.95, 0.012, 0.22)


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def smooth(lo, hi, v):
    t = np.clip((v - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    prefs = bpy.context.preferences
    bpy.ops.preferences.addon_enable(module="cycles")
    cycles = prefs.addons["cycles"].preferences
    cycles.compute_device_type = "OPTIX"
    cycles.get_devices()
    for device in cycles.devices:
        device.use = True
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "GPU"
    scene.cycles.samples = 40 if DRAFT else 220
    scene.cycles.use_denoising = True
    scene.render.film_transparent = True
    scene.view_settings.view_transform = "Standard"
    world = bpy.data.worlds.new("room")
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.9, 0.55, 0.75, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.22
    return scene


def material(name, color, rough=0.5, metal=0.0, emit=0.0, sss=0.0, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
        b.inputs["Subsurface Radius"].default_value = (0.1, 0.04, 0.025)
    if emit:
        b.inputs["Emission Color"].default_value = (*color, 1)
        b.inputs["Emission Strength"].default_value = emit
    return m


def hair_material(name, color, rough=0.28):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    nodes.clear()
    shader = nodes.new("ShaderNodeBsdfHairPrincipled")
    shader.parametrization = "COLOR"
    shader.inputs["Color"].default_value = (*color, 1)
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Radial Roughness"].default_value = 0.35
    out = nodes.new("ShaderNodeOutputMaterial")
    m.node_tree.links.new(shader.outputs[0], out.inputs[0])
    return m


def link(name, data):
    obj = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def mesh(name, verts, faces, mats, face_mats=None, subdiv=0):
    data = bpy.data.meshes.new(name)
    data.from_pydata([tuple(map(float, v)) for v in verts], [], faces)
    for m in mats if isinstance(mats, list) else [mats]:
        data.materials.append(m)
    for i, p in enumerate(data.polygons):
        p.use_smooth = True
        if face_mats is not None:
            p.material_index = face_mats[i]
    obj = link(name, data)
    if subdiv:
        mod = obj.modifiers.new("s", "SUBSURF")
        mod.levels = mod.render_levels = subdiv
    return obj


def ball(name, center, radii, mat, segments=40):
    verts, faces = [], []
    rings = segments // 2
    for i in range(rings + 1):
        a = math.pi * i / rings
        for j in range(segments):
            b = 2 * math.pi * j / segments
            verts.append((center[0] + radii[0] * math.sin(a) * math.cos(b), center[1] + radii[1] * math.sin(a) * math.sin(b), center[2] + radii[2] * math.cos(a)))
    for i in range(rings):
        for j in range(segments):
            k = (j + 1) % segments
            faces.append((i * segments + j, i * segments + k, (i + 1) * segments + k, (i + 1) * segments + j))
    return mesh(name, verts, faces, mat)


def spline(points, n):
    """Catmull-Rom through the points (rows may carry extra columns such as a radius)."""
    p = np.array(points, float)
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    out = []
    for t in np.linspace(0, len(p) - 3 - 1e-6, n):
        i = int(t)
        f = t - i
        a, b, c, d = p[i:i + 4]
        out.append(0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3))
    return np.array(out)


def tube(name, points, mats, stripe=0, n=90, sides=28, wrinkle=0.0, seed=1):
    """A tube along x, y, z, radius rows. `stripe` rings share a material before the next one starts."""
    path = spline(points, n)
    centre, radius = path[:, :3], path[:, 3]
    tangent = unit(np.gradient(centre, axis=0))
    side = unit(np.cross(tangent, np.array([0.13, 0.2, 1.0])))
    up = np.cross(side, tangent)
    rng = np.random.default_rng(seed)
    phase = rng.uniform(0, 6.28, 6)
    verts, faces, which = [], [], []
    for i in range(n):
        for j in range(sides):
            a = 2 * math.pi * j / sides
            r = radius[i] * (1 + wrinkle * (math.sin(i * 0.9 + 2 * a + phase[0]) + 0.7 * math.sin(i * 1.7 - a + phase[1])))
            verts.append(centre[i] + r * (math.cos(a) * side[i] + math.sin(a) * up[i]))
    for i in range(n - 1):
        for j in range(sides):
            k = (j + 1) % sides
            faces.append((i * sides + j, i * sides + k, (i + 1) * sides + k, (i + 1) * sides + j))
            which.append((i // stripe) % len(mats) if stripe else 0)
    for end in (0, n - 1):
        verts.append(centre[end])
        c = len(verts) - 1
        for j in range(sides):
            faces.append((end * sides + j, end * sides + (j + 1) % sides, c))
            which.append((end // stripe) % len(mats) if stripe else 0)
    return mesh(name, verts, faces, mats, which)


def strands(name, points, radius, mat):
    """points: (count, steps, 3). One Curves datablock, tapered to the tip."""
    count, steps, _ = points.shape
    data = bpy.data.hair_curves.new(name)
    data.add_curves([steps] * count)
    data.attributes["position"].data.foreach_set("vector", points.astype(np.float32).ravel())
    taper = np.tile(radius * (1 - 0.75 * np.linspace(0, 1, steps) ** 3), count)
    attr = data.attributes.get("radius") or data.attributes.new("radius", "FLOAT", "POINT")
    attr.data.foreach_set("value", taper.astype(np.float32))
    data.materials.append(mat)
    return link(name, data)


def grow(rng, part=0.28, clumps=900, per_clump=46, long=3.1, volume=0.3, fringe=1.75, steps=30):
    """Roots, flow, gravity and clumping. Returns points (clump, strand, step, 3) and facts about each clump."""
    roots = []
    while len(roots) < clumps:
        d = unit(rng.normal(size=3))
        if d[2] < -0.28 or (d[1] < -0.42 and d[2] < 0.34):
            continue
        roots.append(d)
    roots = np.array(roots)
    spread = unit(roots[:, None] + rng.normal(size=(clumps, per_clump, 3)) * 0.075)
    spread[:, 0] = roots
    p = spread * HEAD
    root = p.copy()
    left = roots[:, 0] < part
    front = smooth(-0.05, -0.55, roots[:, 1])
    top = smooth(0.25, 0.8, roots[:, 2])
    length = long * (0.42 + 0.58 * smooth(0.75, 0.05, roots[:, 2])) * rng.uniform(0.72, 1.12, clumps)
    length = np.where(front > 0.4, np.where(left, fringe, fringe * 0.95) * rng.uniform(0.78, 1.1, clumps), length)
    away = np.where(left, -1.0, 1.0)
    back = smooth(0.0, 0.5, roots[:, 1])
    flow = np.stack([(away * (0.9 + 0.5 * front)) * (1 - back) + roots[:, 0] * 0.9 * back, 0.35 * (1 - front) - 0.42 * front, -0.12 * np.ones(clumps)], -1)
    flow = unit(flow + rng.normal(size=flow.shape) * 0.16)
    lift = (0.35 + 0.9 * top * (1 - 0.55 * front)) * rng.uniform(0.6, 1.35, clumps)
    shell = 1.035 + volume * top * (1 - 0.6 * front) * rng.uniform(0.35, 1.0, clumps) + 0.05 * rng.uniform(0, 1, clumps)
    flick = rng.uniform(0.1, 1.0, clumps)
    wave = rng.uniform(0, 6.28, clumps)
    jitter = rng.normal(size=(clumps, per_clump, 3)) * 0.05
    step = (length[:, None] * rng.uniform(0.86, 1.05, (clumps, per_clump)))[..., None] / steps
    line = [p.copy()]
    shoulders, body = np.array([0, 0.25, -2.75]), np.array([1.95, 0.85, 1.0])
    for i in range(1, steps):
        t = i / (steps - 1)
        outward = unit(p / HEAD)
        g = float(smooth(0.02, 0.5, np.array(t)))
        v = flow[:, None] * (1 - g) + np.array([0, 0, -1.0]) * g
        v = v + outward * (lift[:, None, None] * math.exp(-7 * t))
        flat = outward * np.array([1, 1, 0.1])
        v = v + flat * (0.95 * flick[:, None, None] * float(smooth(0.68, 1.0, np.array(t))))
        v = v + np.stack([np.sin(wave + 7 * t), np.cos(wave * 1.7 + 6 * t), 0 * wave], -1)[:, None] * 0.10 + jitter
        p = p + unit(v) * step
        q = p / HEAD
        d = np.linalg.norm(q, axis=-1, keepdims=True)
        s = 1.02 + (shell[:, None, None] - 1.02) * min(1, t * 7)
        p = np.where(d < s, q / d * s * HEAD, p)
        q = (p - shoulders) / body
        d = np.linalg.norm(q, axis=-1, keepdims=True)
        p = np.where(d < 1.03, q / d * 1.03 * body + shoulders, p)
        line.append(p.copy())
    pts = np.stack(line, 2)
    t = np.linspace(0, 1, steps)[None, None, :, None]
    guide = pts[:, :1]
    keep = rng.uniform(0.5, 0.95, (clumps, 1, 1, 1))
    pts = pts + (guide - pts) * (t ** 0.8) * keep
    # A few flyaways: they sell it more than anything else.
    fly = rng.random((clumps, per_clump)) < 0.05
    pts[fly] += (rng.normal(size=(fly.sum(), 1, 3)) * 0.16) * t[0] ** 1.5
    return pts, dict(root=roots, front=front, top=top, left=left)


def style_hair(pts, colour, mats):
    """colour: (clumps, steps) index into mats, so one strand can change colour along its length."""
    steps = pts.shape[2]
    for m, mat in enumerate(mats):
        chosen = colour == m
        for c0 in range(0, steps - 1):
            starts = chosen[:, c0] & (~chosen[:, c0 - 1] if c0 else True)
            if not starts.any():
                continue
            ends = np.array([next((e for e in range(c0, steps) if not row[e]), steps) for row in chosen[starts]])
            for e in np.unique(ends):
                sel = np.where(starts)[0][ends == e]
                part = pts[sel][:, :, c0:min(e + 1, steps)]
                if part.shape[2] > 1:
                    strands(f"hair{m}-{c0}-{e}", part.reshape(-1, part.shape[2], 3), 0.0062, mat)


def body(skin, shirt, sleeve_mats, hands):
    ball("face", (0, 0.02, -0.02), HEAD * 0.985, skin, 64)
    ball("jaw", (0, -0.22, -0.62), (0.56, 0.62, 0.62), skin, 48)
    tube("neck", [(0, 0.15, -0.7, 0.44), (0, 0.18, -1.3, 0.42), (0, 0.2, -1.75, 0.5), (0, 0.2, -2.1, 0.8)], [skin])
    rows = [(-1.66, 0.62, 0.52), (-1.78, 0.98, 0.6), (-1.98, 1.5, 0.7), (-2.3, 1.78, 0.8), (-2.9, 1.7, 0.86), (-3.8, 1.55, 0.82), (-5.2, 1.6, 0.85)]
    n, verts, faces = 48, [], []
    for z, rx, ry in rows:
        for j in range(n):
            a = 2 * math.pi * j / n
            dip = {-1.66: 0.26, -1.78: 0.2, -1.98: 0.08}.get(z, 0) * max(0, -math.sin(a)) ** 2
            verts.append((rx * math.cos(a), 0.2 + ry * math.sin(a), z - dip))
    for i in range(len(rows) - 1):
        for j in range(n):
            faces.append((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))
    mesh("shirt", verts, faces, shirt, subdiv=2)
    nail = material("nail", (0.012, 0.01, 0.012), 0.15, coat=1)
    for k, (shoulder, elbow, wrist, grip) in enumerate(hands):
        tube(f"arm{k}", [(*shoulder, 0.5), (*(np.array(shoulder) * 0.45 + np.array(elbow) * 0.55), 0.41), (*elbow, 0.37), (*(np.array(elbow) * 0.45 + np.array(wrist) * 0.55), 0.31), (*wrist, 0.235)], sleeve_mats, stripe=7, n=126, wrinkle=0.016, seed=k + 3)
        centre = np.array(grip[0])
        ball(f"palm{k}", centre, grip[1], skin, 32)
        for f in grip[2]:
            path = np.array(f, float)
            tube(f"finger{k}", np.hstack([path, np.linspace(0.098, 0.078, len(path))[:, None]]), [skin], n=24, sides=16)
            tip, before = path[-1], path[-2]
            ball(f"tip{k}", tip, (0.078, 0.078, 0.078), skin, 16)
            d = unit(tip - before)
            ball(f"nail{k}", tip + d * 0.02 + np.array([0, -0.052, 0.012]), (0.056 + 0.03 * abs(d[0]), 0.036, 0.056 + 0.03 * abs(d[2])), nail, 16)


def beads(rng, mats, z=-1.62, drop=0.62, count=34, r=0.095):
    for i in range(count):
        a = math.pi * (i + 0.5) / count
        x = math.cos(a) * 0.92
        depth = math.sin(a)
        ball("bead", (x, 0.1 - 0.72 * depth ** 0.7 - 0.05, z - drop * depth ** 1.5 + 0.1), (r, r, r), mats[int(rng.integers(len(mats)))] if i % 2 else mats[0], 20)


def star_shape(name, centre, size, depth, mat, points=5, inner=0.5):
    pts = []
    for i in range(points * 2):
        a = math.pi / 2 + math.pi * i / points
        r = size * (1 if i % 2 == 0 else inner)
        pts.append((centre[0] + r * math.cos(a), centre[2] + r * math.sin(a)))
    n = len(pts)
    verts = [(x, centre[1] - depth, z) for x, z in pts] + [(x, centre[1] + depth, z) for x, z in pts]
    faces = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    obj = mesh(name, verts, faces, mat)
    bevel = obj.modifiers.new("b", "BEVEL")
    bevel.width = size * 0.12
    bevel.segments = 4
    return obj


def bow(centre, size, mat, dot, tilt):
    """A stuffed fabric bow: two pinched loops, a knot and polka dots sewn on."""
    c, s = math.cos(tilt), math.sin(tilt)
    centre = np.array(centre)

    def place(v):
        return centre + size * np.array([v[0] * c - v[2] * s, v[1], v[0] * s + v[2] * c])

    for side in (-1, 1):
        verts, faces, n, m = [], [], 26, 30
        shape = []
        for i in range(n + 1):
            u = i / n
            open_ = 0.16 + 0.62 * math.sin(math.pi * min(1, u * 0.86) ** 0.9) ** 0.8
            puff = 0.08 + 0.17 * math.sin(math.pi * u) ** 0.7
            shape.append((side * u * 1.12, open_, puff))
            for j in range(m):
                a = 2 * math.pi * j / m
                fold = 1 + 0.16 * math.sin(7 * a + 1.5 * u) * (1 - 0.75 * u)
                verts.append(place((side * u * 1.12, puff * math.cos(a) * fold, open_ * math.sin(a) * fold + 0.10 * u)))
        for i in range(n):
            for j in range(m):
                k = (j + 1) % m
                faces.append((i * m + j, i * m + k, (i + 1) * m + k, (i + 1) * m + j))
        faces.append(tuple(n * m + j for j in range(m)))
        mesh("loop", verts, faces, mat, subdiv=1)
        for u, v in ((0.42, 0.42), (0.5, -0.34), (0.8, 0.12), (0.74, 0.62), (0.82, -0.34), (0.3, 0.02)):
            i = round(u * n)
            x, open_, puff = shape[i]
            depth = puff * math.sqrt(max(0, 1 - (v / max(open_, 0.01)) ** 2)) if abs(v) < open_ else 0
            ball("dot", place((x, -depth - 0.0, v + 0.10 * u)), np.array([0.085, 0.02, 0.085]) * size, dot, 20)
    ball("knot", centre + np.array([0, -0.16 * size, 0]), np.array([0.2, 0.2, 0.25]) * size, mat, 32)


def gadget(centre, mats, phone=False):
    """The compact camera in front of the face."""
    x, y, z = centre
    silver, black, glass, flash, pink = mats

    def box(name, c, half, mat, bevel):
        v = [(c[0] + sx * half[0], c[1] + sy * half[1], c[2] + sz * half[2]) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
        f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
        o = mesh(name, v, f, mat)
        b = o.modifiers.new("b", "BEVEL")
        b.width, b.segments = bevel, 6
        return o

    box("cam", (x, y, z), (0.66, 0.17, 0.42), silver, 0.09)
    box("plate", (x + 0.02, y - 0.16, z - 0.03), (0.60, 0.03, 0.34), silver, 0.05)
    for r, d, m in ((0.31, 0.12, silver), (0.265, 0.24, silver), (0.22, 0.30, black), (0.15, 0.315, glass)):
        tube("lens", [(x + 0.12, y - 0.10, z - 0.05, r), (x + 0.12, y - 0.10 - d * 0.5, z - 0.05, r), (x + 0.12, y - 0.10 - d, z - 0.05, r)], [m], n=8, sides=48)
    ball("glass", (x + 0.12, y - 0.36, z - 0.05), (0.15, 0.07, 0.15), glass, 32)
    box("flash", (x - 0.36, y - 0.19, z + 0.24), (0.16, 0.03, 0.075), flash, 0.02)
    ball("lamp", (x - 0.1, y - 0.19, z + 0.27), (0.035, 0.02, 0.035), black, 16)
    star_shape("sticker", (x - 0.42, y - 0.2, z - 0.14), 0.16, 0.012, pink)
    tube("strap", [(x + 0.66, y, z - 0.2, 0.022), (x + 0.82, y - 0.05, z - 0.7, 0.022), (x + 0.7, y - 0.1, z - 1.35, 0.022), (x + 0.78, y - 0.06, z - 0.75, 0.022), (x + 0.66, y, z - 0.26, 0.022)], [pink], n=60, sides=10)


def light(name, location, energy, size, color=(1, 1, 1), target=(0, 0, -0.4)):
    data = bpy.data.lights.new(name, "AREA")
    data.energy, data.size, data.color = energy, size, color
    obj = link(name, data)
    aim(obj, location, target)
    return obj


def aim(obj, location, target, roll=0.0):
    from mathutils import Quaternion, Vector
    obj.location = location
    d = Vector(target) - Vector(location)
    q = d.to_track_quat("-Z", "Y")
    obj.rotation_mode = "QUATERNION"
    obj.rotation_quaternion = q @ Quaternion((0, 0, 1), roll)


def shoot(scene, name, size, location, target, lens=58, roll=0.0):
    data = bpy.data.cameras.new("view")
    data.lens = lens
    cam = link("view", data)
    aim(cam, location, target, roll)
    scene.camera = cam
    scene.render.resolution_x, scene.render.resolution_y = size
    scene.render.resolution_percentage = 50 if DRAFT else 100
    scene.render.image_settings.file_format = "WEBP"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.image_settings.quality = 88
    scene.render.filepath = os.path.join(OUT, f"scene-myspace-{name}.webp")
    bpy.ops.render.render(write_still=True)


def flash_light(location):
    """On-camera flash: hard, slightly cool, a bit off the lens axis."""
    light("flash", location, 520, 0.22, (1, 0.97, 0.98))
    light("rim-l", (-4.5, 2.5, 2.0), 260, 1.6, (1, 0.25, 0.6))
    light("rim-r", (4.5, 2.2, 1.5), 200, 1.6, (1, 0.55, 0.8))


def common():
    return dict(
        skin=material("skin", (0.80, 0.53, 0.42), 0.42, sss=0.25),
        black=material("cloth", (0.014, 0.012, 0.016), 0.85),
        pink=material("pink", PINK, 0.7),
        white=material("white", (0.88, 0.86, 0.88), 0.8),
        silver=material("silver", (0.72, 0.72, 0.75), 0.28, 0.9),
        dark=material("dark", (0.01, 0.01, 0.012), 0.3),
        glass=material("glass", (0.02, 0.01, 0.05), 0.03, coat=1),
        lamp=material("lamp", (1, 0.98, 1), emit=60),
        candy=material("candy", PINK, 0.12, coat=1),
        satin=material("satin", PINK, 0.42),
        satin_black=material("satin2", (0.02, 0.016, 0.02), 0.38),
        pearl=material("pearl", (0.9, 0.86, 0.9), 0.15, coat=1),
        jet=material("jet", (0.01, 0.01, 0.012), 0.1, coat=1),
        aqua=material("aqua", (0.01, 0.72, 0.44), 0.15, coat=1),
    )


def moxie():
    scene = reset()
    rng = np.random.default_rng(7)
    m = common()
    pts, info = grow(rng, part=0.60, clumps=1150, long=3.5, volume=0.5, fringe=2.15)
    steps = pts.shape[2]
    x, y, z = info["root"].T
    streak = ((info["front"] > 0.35) & info["left"] & (x > -0.1) & (x < 0.26)) | ((z < 0.18) & (rng.random(len(x)) < 0.55)) | (rng.random(len(x)) < 0.035)
    colour = np.repeat(streak.astype(int)[:, None], steps, 1)
    style_hair(pts, colour, [hair_material("ink", (0.010, 0.007, 0.011), 0.24), hair_material("hot", (0.97, 0.035, 0.17), 0.3)])
    c = (0.05, -1.72, -0.02)
    gadget(c, [m["silver"], m["dark"], m["glass"], m["lamp"], m["candy"]])

    def grip(s):
        wx = c[0] + s * 0.92
        fingers = [[(wx, c[1] + 0.12, c[2] + dz), (c[0] + s * 0.80, c[1] - 0.16, c[2] + dz), (c[0] + s * 0.58, c[1] - 0.29, c[2] + dz + 0.01)] for dz in (-0.05, -0.23, -0.40)]
        fingers.append([(wx, c[1] + 0.1, c[2] + 0.18), (c[0] + s * 0.82, c[1] - 0.02, c[2] + 0.47), (c[0] + s * 0.50, c[1] - 0.04, c[2] + 0.53)])
        return ((wx, c[1] + 0.2, c[2] - 0.16), (0.21, 0.24, 0.36), fingers)

    body(m["skin"], m["black"], [m["black"], m["pink"]], [
        ((-1.6, 0.15, -2.2), (-2.35, -1.0, -2.75), (-1.02, -1.45, -0.42), grip(-1)),
        ((1.6, 0.15, -2.2), (2.45, -1.0, -2.7), (1.10, -1.45, -0.42), grip(1)),
    ])
    beads(rng, [m["candy"], m["jet"], m["pearl"]], drop=0.72, r=0.105)
    beads(rng, [m["pearl"], m["jet"], m["pearl"], m["aqua"]], drop=1.15, count=40, r=0.085)
    star_shape("pendant", (0, -0.78, -2.95), 0.3, 0.05, m["candy"])
    bow((0.86, -0.62, 0.98), 0.60, m["satin"], m["white"], -0.42)
    flash_light((-0.6, -7.2, 3.4))
    shoot(scene, "moxie", (1000, 1200), (0.55, -8.2, 3.7), (0.05, -0.4, -0.72), 62, 0.16)


def kit():
    """Seen from behind and above: bleached hair with raccoon stripes, studded headband."""
    scene = reset()
    rng = np.random.default_rng(21)
    m = common()
    pts, info = grow(rng, part=-0.2, clumps=950, long=2.7, volume=0.55, fringe=1.8)
    steps = pts.shape[2]
    x, y, z = info["root"].T
    under = z < 0.22
    band = (np.arange(steps)[None] // 4) % 2
    colour = np.where(under[:, None], band, 0)
    style_hair(pts, colour, [hair_material("bleach", (0.93, 0.80, 0.62), 0.3), hair_material("ink", (0.010, 0.007, 0.011), 0.24)])
    body(m["skin"], m["black"], [m["white"], m["black"]], [])
    tube("band", [(1.24 * math.cos(a), 1.40 * math.sin(a), 0.36 + 0.16 * math.sin(a), 0.075) for a in np.linspace(0, math.pi, 14)], [m["pink"]], n=60)
    for a in np.linspace(0.15, math.pi - 0.15, 13):
        ball("stud", (1.31 * math.cos(a), 1.48 * math.sin(a), 0.36 + 0.16 * math.sin(a)), (0.065, 0.065, 0.065), m["silver"], 14)
    light("flash", (0.8, 7.2, 3.0), 520, 0.22, target=(0, 0, -0.4))
    light("rim-l", (-4.5, -2.5, 2.0), 240, 1.6, (1, 0.25, 0.6))
    shoot(scene, "kit", (800, 800), (0.9, 8.0, 3.2), (0, 0.1, -0.55), 66, -0.14)


def fuzzy(rng, centre, radii, count, length, mats, name, skip=None, droop=0.5):
    d = unit(rng.normal(size=(count, 3)))
    if skip is not None:
        d = d[~skip(d * radii + centre)]
    root = d * radii + centre
    tang = unit(np.stack([-d[:, 1], d[:, 0], 0 * d[:, 0]], -1) + 1e-3)
    clump = rng.normal(size=(40, 3))
    near = np.argmin(((d[:, None] - unit(clump)[None]) ** 2).sum(-1), 1)
    swirl = rng.normal(size=(40,))[near]
    steps, line = 8, []
    size = length * rng.uniform(0.6, 1.2, len(d))
    for i in range(steps):
        t = i / (steps - 1)
        line.append(root + size[:, None] * (d * t + np.array([0, 0, -1.0]) * droop * t * t + tang * swirl[:, None] * 0.35 * t * t + rng.normal(size=d.shape) * 0.05 * t))
    pts = np.stack(line, 1)
    pick = rng.random(len(d)) < 0.14
    strands(name, pts[~pick], 0.0085, mats[0])
    strands(name + "2", pts[pick], 0.0085, mats[1])


def plush_parts(m, rng, at=(0, 0, 0), scale=1.0):
    """Grubbs, the plush: a pink fuzzball with odd eyes, striped horns and a zip for a mouth."""
    hot = hair_material("fuzz", (0.97, 0.05, 0.20), 0.4)
    pale = hair_material("fuzz2", (0.99, 0.42, 0.55), 0.4)
    felt = material("felt", (0.55, 0.01, 0.14), 0.95)
    at = np.array(at, float)

    def p(v):
        return at + scale * np.array(v)

    def r(v):
        return scale * np.array(v)

    ball("core", p((0, 0, 0)), r((1.0, 0.86, 0.98)), felt)
    eyes = [((-0.36, -0.78, 0.28), 0.34), ((0.40, -0.80, 0.20), 0.23)]
    mouth = lambda q: (abs((q[:, 0] - at[0]) / scale) < 0.52) & (abs((q[:, 2] - at[2]) / scale + 0.30 + 0.12 * ((q[:, 0] - at[0]) / scale) ** 2) < 0.13) & (q[:, 1] < at[1])
    near_eye = lambda q: np.any([np.linalg.norm((q - p(c)) / scale, axis=1) < e * 0.98 for c, e in eyes], axis=0)
    count = 26000 if DRAFT else 60000
    fuzzy(rng, p((0, 0, 0)), r((1.0, 0.86, 0.98)), count, 0.24 * scale, [hot, pale], "fur", lambda q: mouth(q) | near_eye(q))
    for s in (-1, 1):
        fuzzy(rng, p((s * 1.02, -0.18, -0.28)), r((0.2, 0.2, 0.34)), 6000, 0.17 * scale, [hot, pale], "arm")
        ball("armcore", p((s * 1.02, -0.18, -0.28)), r((0.2, 0.2, 0.34)), felt, 24)
        fuzzy(rng, p((s * 0.45, -0.34, -0.98)), r((0.33, 0.42, 0.2)), 7000, 0.13 * scale, [hot, pale], "foot")
        ball("footcore", p((s * 0.45, -0.34, -0.98)), r((0.33, 0.42, 0.2)), felt, 24)
        horn = [(s * 0.50, 0, 0.72, 0.21), (s * 0.68, -0.03, 1.08, 0.165), (s * 0.70, -0.06, 1.38, 0.10), (s * 0.60, -0.08, 1.58, 0.035)]
        tube("horn", [(*p(h[:3]), h[3] * scale) for h in horn], [m["white"], m["black"]], stripe=9, n=72, sides=24)
    c, e = eyes[0]
    ball("eye", p(c), r((e, e * 0.55, e)), m["pearl"], 40)
    ball("iris", p((c[0] + 0.03, c[1] - 0.135, c[2] - 0.02)), r((0.19, 0.075, 0.19)), m["aqua"], 32)
    ball("pupil", p((c[0] + 0.035, c[1] - 0.185, c[2] - 0.025)), r((0.115, 0.045, 0.115)), m["jet"], 32)
    c, e = eyes[1]
    tube("button", [(*p((c[0], c[1] + 0.06, c[2])), e * scale), (*p((c[0], c[1] - 0.05, c[2])), e * scale)], [m["jet"]], n=6, sides=40)
    tube("rim", [(*p((c[0] + 0.19 * math.cos(a), c[1] - 0.06, c[2] + 0.19 * math.sin(a))), 0.036 * scale) for a in np.linspace(0, 2 * math.pi, 24)], [m["jet"]], n=60, sides=12)
    for a, b in ((-1, -1), (1, 1), (-1, 1), (1, -1)):
        ball("hole", p((c[0] + a * 0.062, c[1] - 0.05, c[2] + b * 0.062)), r((0.03, 0.02, 0.03)), m["white"], 14)
    for a in (-1, 1):
        tube("thread", [(*p((c[0] - 0.07, c[1] - 0.075, c[2] - a * 0.07)), 0.017 * scale), (*p((c[0], c[1] - 0.09, c[2])), 0.017 * scale), (*p((c[0] + 0.07, c[1] - 0.075, c[2] + a * 0.07)), 0.017 * scale)], [m["pink"]], n=10, sides=8)
    for i in range(23):
        u = -0.48 + 0.96 * i / 22
        z = -0.30 - 0.12 * u * u
        y = -0.86 * math.sqrt(max(0.02, 1 - u * u - (z / 0.98) ** 2)) - 0.03
        ball("zip", p((u, y, z + (0.032 if i % 2 else -0.032))), r((0.017, 0.03, 0.045)), m["silver"], 10)
    tube("tape", [(*p((u, -0.86 * math.sqrt(1 - u * u - ((0.30 + 0.12 * u * u) / 0.98) ** 2) + 0.0, -0.30 - 0.12 * u * u)), 0.07 * scale) for u in np.linspace(-0.52, 0.52, 12)], [m["dark"]], n=40, sides=12)
    ball("pull", p((0.50, -0.80, -0.44)), r((0.045, 0.03, 0.11)), m["silver"], 16)


def bex():
    """Fringe down, plush held up in front of the face."""
    scene = reset()
    rng = np.random.default_rng(5)
    m = common()
    pts, info = grow(rng, part=-0.35, clumps=950, long=2.5, volume=0.5, fringe=1.9)
    steps = pts.shape[2]
    x, y, z = info["root"].T
    tips = np.arange(steps)[None] / steps > (0.62 + 0.12 * rng.random((len(x), 1)))
    colour = np.where(tips & (rng.random((len(x), 1)) < 0.8), 1, 0)
    style_hair(pts, colour, [hair_material("cherry", (0.055, 0.008, 0.02), 0.25), hair_material("pale", (0.95, 0.55, 0.72), 0.3)])
    plush_parts(m, rng, (0.05, -1.95, -0.42), 0.72)

    def grip(s):
        cx, cy, cz = 0.05 + s * 0.82, -2.0, -0.62
        return ((cx + s * 0.1, cy + 0.12, cz), (0.2, 0.24, 0.3), [[(cx + s * 0.1, cy, cz + dz), (cx - s * 0.02, cy - 0.34, cz + dz), (cx - s * 0.24, cy - 0.46, cz + dz)] for dz in (0.17, 0.0, -0.17)])

    body(m["skin"], m["pink"], [m["white"], m["black"]], [
        ((-1.6, 0.15, -2.2), (-2.2, -1.1, -2.9), (-1.02, -1.75, -0.92), grip(-1)),
        ((1.6, 0.15, -2.2), (2.3, -1.1, -2.9), (1.12, -1.75, -0.92), grip(1)),
    ])
    flash_light((0.8, -7.2, 2.9))
    shoot(scene, "bex", (800, 800), (-0.5, -8.2, 3.3), (0.05, -0.5, -0.65), 60, -0.12)


def plush():
    scene = reset()
    m = common()
    plush_parts(m, np.random.default_rng(3))
    bow((0.66, -0.5, 0.86), 0.38, m["satin_black"], m["pink"], -0.45)
    flash_light((-1.0, -7.0, 2.6))
    shoot(scene, "plush", (900, 1000), (-0.5, -8.0, 1.0), (0, 0, 0.12), 88, 0.05)


os.makedirs(OUT, exist_ok=True)
for wanted in WANTED:
    {"moxie": moxie, "kit": kit, "bex": bex, "plush": plush}[wanted]()
