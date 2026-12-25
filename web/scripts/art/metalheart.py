"""Metalheart art: a machined rib cage around an oxblood heart, seen through a milled interface shell.

Form and shell share one scene, so shadows, cables and ribs really cross the interface.
Run from web/ (Blender 5, Cycles):
  blender -b --factory-startup --python scripts/art/metalheart.py -- <shot> <out.png> [scale] [samples]
Shots: wide, tablet, phone, slab, emblem, p1..p5. scripts/art/metalheart-grade.mjs turns the PNGs into WebP.

Shell coordinates are CSS pixels, y down. The plate face lies on z = 0, where 100 px are one unit, so
decor.module.css can place text on the recesses with the same numbers.
"""
import math
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector, noise
from mathutils.geometry import delaunay_2d_cdt

args = sys.argv[sys.argv.index("--") + 1:]
SHOT, OUT = args[0], args[1]
SCALE = float(args[2]) if len(args) > 2 else 1.0
SAMPLES = int(args[3]) if len(args) > 3 else 64

SIZES = {"wide": (1200, 1180), "tablet": (782, 560), "phone": (343, 430), "slab": (300, 300), "emblem": (960, 600)}
WIDTH, HEIGHT = SIZES.get(SHOT, (480, 320))
CAMERA_Z = 15.0

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
rng = random.Random(7)


# ---------------------------------------------------------------- materials

def material(name, color, metallic=1.0, rough=0.3, wear=0.12, coat=0.0, brushed=False, bump=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    bsdf = nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Coat Weight"].default_value = coat
    bsdf.inputs["Coat Roughness"].default_value = 0.08
    coords = nodes.new("ShaderNodeTexCoord")
    mapping = nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (0.5, 60, 60) if brushed else (1, 1, 1)
    tex = nodes.new("ShaderNodeTexNoise")
    tex.inputs["Scale"].default_value = 3.0
    tex.inputs["Detail"].default_value = 8
    ramp = nodes.new("ShaderNodeMapRange")
    ramp.inputs["From Min"].default_value = 0.3
    ramp.inputs["From Max"].default_value = 0.7
    ramp.inputs["To Min"].default_value = max(0.04, rough - wear)
    ramp.inputs["To Max"].default_value = rough + wear
    links.new(coords.outputs["Object"], mapping.inputs["Vector"])
    links.new(mapping.outputs["Vector"], tex.inputs["Vector"])
    links.new(tex.outputs["Fac"], ramp.inputs["Value"])
    links.new(ramp.outputs["Result"], bsdf.inputs["Roughness"])
    grime = nodes.new("ShaderNodeTexNoise")
    grime.inputs["Scale"].default_value = 1.3
    grime.inputs["Detail"].default_value = 10
    grime.inputs["Roughness"].default_value = 0.7
    shade = nodes.new("ShaderNodeMix")
    shade.data_type = "RGBA"
    shade.inputs[6].default_value = (*[c * 0.62 for c in color], 1)
    shade.inputs[7].default_value = (*[c * 1.25 for c in color], 1)
    links.new(coords.outputs["Object"], grime.inputs["Vector"])
    links.new(grime.outputs["Fac"], shade.inputs[0])
    links.new(shade.outputs[2], bsdf.inputs["Base Color"])
    if bump:
        node = nodes.new("ShaderNodeBump")
        node.inputs["Strength"].default_value = bump
        node.inputs["Distance"].default_value = 0.02
        links.new(tex.outputs["Fac"], node.inputs["Height"])
        links.new(node.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


OIL = material("oil", (0.06, 0.08, 0.12), rough=0.24, wear=0.14, bump=0.12)
STEEL = material("steel", (0.34, 0.4, 0.5), rough=0.27, wear=0.12, bump=0.06)
BRIGHT = material("bright", (0.68, 0.74, 0.82), rough=0.16, wear=0.08)
RUBBER = material("rubber", (0.012, 0.016, 0.026), metallic=0.0, rough=0.42, wear=0.1)
BLOOD = material("blood", (0.12, 0.006, 0.009), metallic=0.6, rough=0.34, wear=0.1, coat=0.7, bump=0.08)
PLATE = material("plate", (0.105, 0.14, 0.205), metallic=0.45, rough=0.44, wear=0.07, brushed=True, bump=0.05)
RAISED = material("raised", (0.2, 0.25, 0.34), metallic=0.5, rough=0.38, wear=0.08, brushed=True, bump=0.05)
FLOOR = material("floor", (0.008, 0.012, 0.021), metallic=0.0, rough=0.7, wear=0.05)
FLOOR.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.15


# ---------------------------------------------------------------- geometry helpers

def link(name, data, mat=None):
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    if mat:
        data.materials.append(mat)
    return obj


def bevel(obj, width, segments=2):
    mod = obj.modifiers.new("bevel", "BEVEL")
    mod.width, mod.segments, mod.limit_method = width, segments, "ANGLE"
    return obj


def tube(points, radius, mat, taper=None):
    curve = bpy.data.curves.new("tube", "CURVE")
    curve.dimensions, curve.bevel_depth, curve.bevel_resolution, curve.resolution_u = "3D", radius, 3, 10
    curve.use_fill_caps = True
    spline = curve.splines.new("NURBS")
    spline.points.add(len(points) - 1)
    for i, p in enumerate(points):
        spline.points[i].co = (*p, 1)
        spline.points[i].radius = taper(i / (len(points) - 1)) if taper else 1
    spline.use_endpoint_u, spline.order_u = True, 4
    return link("tube", curve, mat)


def sweep(points, wide, widths, thick, mat):
    """Chamfered bar along `points`. `wide` is the direction of its broad side."""
    mesh = bpy.data.meshes.new("sweep")
    bm = bmesh.new()
    rings = []
    for i, p in enumerate(points):
        t = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
        w = (wide - t * wide.dot(t)).normalized()
        n = t.cross(w)
        a, b = widths[i] / 2, thick * (0.45 + 0.55 * widths[i] / max(widths)) / 2
        c = min(a, b) * 0.55
        shape = [(a, b - c), (a - c, b), (-a + c, b), (-a, b - c), (-a, -b + c), (-a + c, -b), (a - c, -b), (a, -b + c)]
        rings.append([bm.verts.new(p + w * x + n * y) for x, y in shape])
    for r0, r1 in zip(rings, rings[1:]):
        for k in range(8):
            bm.faces.new((r0[k], r0[(k + 1) % 8], r1[(k + 1) % 8], r1[k]))
    bm.faces.new(rings[0])
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    return link("sweep", mesh, mat)


def add_box(bm, size, at, rot=None):
    m = Matrix.Translation(at) @ (rot or Matrix.Identity(4)) @ Matrix.Diagonal((*size, 1))
    bmesh.ops.create_cube(bm, size=1, matrix=m)


def add_cyl(bm, r1, r2, depth, at, rot=None, seg=24):
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r1, radius2=r2, depth=depth,
                          matrix=Matrix.Translation(at) @ (rot or Matrix.Identity(4)))


def finish(bm, name, mat, width=0.012):
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bevel(link(name, mesh, mat), width)
    return obj


def copy(obj, matrix):
    dup = obj.copy()
    scene.collection.objects.link(dup)
    dup.matrix_world = matrix
    return dup


def frame(z_axis, up):
    z = z_axis.normalized()
    x = up.cross(z).normalized()
    return Matrix((x, z.cross(x), z)).transposed().to_4x4()


# ---------------------------------------------------------------- the form

SPINE = [Vector(p) for p in [(10.5, 4.6, -6.0), (7.0, 3.3, -5.2), (3.6, 1.5, -4.4), (0.4, 0.5, -4.2), (-2.6, 0.7, -4.6), (-5.2, -0.6, -5.2), (-6.4, -3.4, -5.0), (-3.8, -5.5, -3.6), (-0.4, -5.5, -2.9), (2.6, -6.6, -3.6), (6.0, -9.0, -5.0)]]
HEART = Vector((1.75, 0.35, -2.7))


def spine_at(t):
    """Catmull-Rom through SPINE, t in 0..1."""
    f = t * (len(SPINE) - 1)
    i = min(int(f), len(SPINE) - 2)
    u = f - i
    p0, p1, p2, p3 = SPINE[max(i - 1, 0)], SPINE[i], SPINE[i + 1], SPINE[min(i + 2, len(SPINE) - 1)]
    return 0.5 * ((2 * p1) + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u ** 3)


def build_vertebra():
    ry = Matrix.Rotation(math.pi / 2, 4, "Y")
    bm = bmesh.new()
    add_cyl(bm, 0.34, 0.27, 0.16, (0, 0, 0), seg=10)
    add_cyl(bm, 0.22, 0.22, 0.36, (0, 0, 0), seg=20)
    add_box(bm, (0.13, 0.5, 0.12), (0, 0.42, 0.02), Matrix.Rotation(0.35, 4, "X"))
    add_box(bm, (0.07, 0.3, 0.07), (0, 0.76, 0.13), Matrix.Rotation(0.6, 4, "X"))
    for s in (-1, 1):
        add_box(bm, (0.42, 0.14, 0.1), (0.4 * s, 0.04, 0), Matrix.Rotation(0.3 * s, 4, "Z"))
        add_cyl(bm, 0.09, 0.09, 0.2, (0.62 * s, 0.1, 0), ry, 12)
        add_box(bm, (0.06, 0.2, 0.22), (0.27 * s, -0.2, 0.02))
    dark = finish(bm, "vertebra", OIL, 0.018)
    bm = bmesh.new()
    add_cyl(bm, 0.285, 0.285, 0.05, (0, 0, 0.13), seg=32)
    for k in range(8):
        a = k * math.tau / 8
        add_cyl(bm, 0.022, 0.022, 0.05, (0.25 * math.cos(a), 0.25 * math.sin(a), 0.16), seg=6)
    for s in (-1, 1):
        add_cyl(bm, 0.045, 0.045, 0.26, (0.62 * s, 0.1, 0), ry, 10)
    light = finish(bm, "vertebra-ring", BRIGHT, 0.006)
    return dark, light


def rib(t, side, radius, reach, width, mat):
    p = spine_at(t)
    tangent = (spine_at(min(t + 0.01, 1)) - spine_at(max(t - 0.01, 0))).normalized()
    front = Vector((0.12, -0.05, 1))
    front = (front - tangent * front.dot(tangent)).normalized()
    out = tangent.cross(front).normalized() * side
    lean = rng.uniform(-0.12, 0.4)
    pts, widths, n = [], [], 34
    for i in range(n):
        u = i / (n - 1)
        phi = 0.18 + reach * u
        q = p + front * radius * 1.1 * (1 - math.cos(phi)) + out * radius * 1.12 * math.sin(phi) - tangent * lean * radius * u * u
        pts.append(q)
        widths.append(width * (0.55 + 0.75 * math.sin(math.pi * min(1, u * 0.9 + 0.08))) * (1 - 0.45 * u ** 3))
    sweep(pts, tangent, widths, 0.1, mat)
    # Inner push rod with collars, and a clevis at the cut end.
    inner = [q - (q - (p + front * radius)).normalized() * 0.13 + tangent * 0.03 for q in pts[2:-3]]
    tube(inner[::3], 0.022, BRIGHT)
    bm = bmesh.new()
    for i in range(4, n - 4, rng.choice((4, 5, 7))):
        d = (pts[i + 1] - pts[i]).normalized()
        n_out = (pts[i] - (p + front * radius)).normalized()
        rot = frame(d, n_out)
        at = pts[i] + n_out * 0.055
        add_box(bm, (widths[i] * rng.uniform(0.3, 0.75), 0.05, rng.uniform(0.05, 0.16)), at, rot)
        if rng.random() < 0.6:
            add_cyl(bm, 0.022, 0.022, 0.09, at + d * 0.13, frame(n_out, d), 8)
    d = (pts[-1] - pts[-2]).normalized()
    add_cyl(bm, 0.075, 0.075, widths[-1] * 1.7, pts[-1], frame(tangent, d), 16)
    finish(bm, "rib-greeble", rng.choice((STEEL, OIL, STEEL)), 0.006)
    return pts


def wander(a, b, sway, seed, n=9):
    pts = []
    for i in range(n):
        u = i / (n - 1)
        k = math.sin(math.pi * u) * sway
        pts.append(a.lerp(b, u) + noise.noise_vector(Vector((u * 2.2, seed * 3.1, seed))) * k * 2)
    return pts


def build_heart():
    balls = bpy.data.metaballs.new("heart")
    balls.resolution = balls.render_resolution = 0.05
    for x, y, z, r in [(-0.3, 0.3, 0, 0.72), (0.34, 0.36, 0.08, 0.66), (0.05, -0.12, 0.12, 0.8), (0.22, -0.55, 0.12, 0.6), (0.38, -0.92, 0.08, 0.4), (-0.42, -0.05, 0.18, 0.5), (0.1, 0.62, -0.1, 0.45)]:
        e = balls.elements.new()
        e.co, e.radius = (x, y, z), r
    obj = link("heart", balls, BLOOD)
    obj.location = HEART
    obj.rotation_euler = (0.1, 0.25, 0.32)
    base = Matrix.Translation(HEART) @ obj.rotation_euler.to_matrix().to_4x4()
    # Arteries: flanged pipes leaving the top.
    runs = [
        ((-0.2, 0.55, 0), (-0.35, 1.25, 0.1), (-1.0, 1.75, 0.1), (-1.9, 1.7, -0.5), (-3.0, 2.2, -1.4), 0.15),
        ((0.15, 0.7, 0), (0.25, 1.4, 0.15), (0.9, 1.9, 0.3), (1.9, 1.7, 0.1), (3.6, 2.4, -0.9), 0.19),
        ((0.45, 0.5, 0), (0.95, 0.95, 0.35), (1.6, 0.8, 0.5), (2.2, 0.1, 0.2), (3.4, -0.5, -0.8), 0.12),
        ((-0.55, 0.15, 0.1), (-1.1, 0.35, 0.4), (-1.5, -0.2, 0.6), (-1.5, -1.0, 0.5), (-2.4, -1.9, -0.2), 0.1),
        ((0.35, -0.85, 0.1), (0.6, -1.5, 0.3), (0.3, -2.1, 0.5), (0.7, -2.9, 0.4), (0.4, -4.2, 0.2), 0.11),
    ]
    for *raw, r in runs:
        pts = [base @ Vector(p) for p in raw]
        tube(pts, r, OIL)
        bm = bmesh.new()
        for k, u in ((0, 0.75), (1, 0.05), (1, 0.6), (2, 0.4)):
            at = pts[k].lerp(pts[k + 1], u)
            d = pts[k + 1] - pts[k]
            rot = frame(d, Vector((0.3, 0.2, 1)))
            if k == 0:
                add_cyl(bm, r * 1.5, r * 1.5, 0.07, at, rot, 28)
                for j in range(8):
                    a = j * math.tau / 8
                    add_cyl(bm, 0.02, 0.02, 0.12, at + rot.to_3x3() @ Vector((r * 1.3 * math.cos(a), r * 1.3 * math.sin(a), 0)), rot, 6)
        finish(bm, "flange", BRIGHT, 0.006)
    # Valve port bolted to the front.
    port = base @ Matrix.Translation((-0.06, 0.1, 0.66)) @ Matrix.Rotation(-0.25, 4, "X") @ Matrix.Rotation(-0.2, 4, "Y")
    bm = bmesh.new()
    add_cyl(bm, 0.3, 0.27, 0.1, (0, 0, 0), seg=40)
    add_cyl(bm, 0.19, 0.19, 0.2, (0, 0, 0.02), seg=32)
    for j in range(10):
        a = j * math.tau / 10
        add_cyl(bm, 0.024, 0.024, 0.06, (0.24 * math.cos(a), 0.24 * math.sin(a), 0.06), seg=6)
    finish(bm, "port", STEEL, 0.01).matrix_world = port
    bm = bmesh.new()
    add_cyl(bm, 0.15, 0.15, 0.02, (0, 0, 0.125), seg=32)
    for j in range(5):
        add_box(bm, (0.05, 0.13, 0.03), (0.075 * math.cos(j * math.tau / 5), 0.075 * math.sin(j * math.tau / 5), 0.14), Matrix.Rotation(j * math.tau / 5 + 0.5, 4, "Z"))
    finish(bm, "valve", OIL, 0.004).matrix_world = port
    # Steel straps that hold it.
    for tilt, r, w in ((0.25, 0.86, 0.09), (-0.5, 0.9, 0.05)):
        ring = [base @ (Matrix.Rotation(tilt, 4, "Z") @ Vector((r * math.cos(a), -0.12 + 0.12 * math.sin(a * 2), 0.1 + r * 0.92 * math.sin(a)))) for a in [k * math.tau / 40 for k in range(41)]]
        sweep(ring, Vector((0.1, 1, 0)), [w] * 41, 0.04, STEEL)


def build_form():
    dark, light = build_vertebra()
    count = 46
    for i in range(count):
        t = i / (count - 1)
        d = spine_at(min(t + 0.01, 1)) - spine_at(max(t - 0.01, 0))
        size = 0.85 + 0.35 * math.sin(math.pi * min(1, t * 1.5))
        m = Matrix.Translation(spine_at(t)) @ frame(d, Vector((0.1, 0.5, -1))) @ Matrix.Rotation(rng.uniform(-0.12, 0.12), 4, "Z") @ Matrix.Scale(size, 4)
        copy(dark, m)
        copy(light, m)
    dark.hide_render = light.hide_render = True

    # The cage opens around the heart, is crowded on its right and broken on its left.
    for i in range(17):
        t = 0.13 + i * 0.033
        k = math.sin(math.pi * i / 16)
        rib(t, 1, 1.5 + 0.75 * k + rng.uniform(-0.12, 0.2), rng.uniform(1.9, 2.5) if i not in (6, 7, 11) else rng.uniform(1.0, 1.3), rng.uniform(0.24, 0.46), rng.choice((OIL, OIL, STEEL)))
        rib(t + 0.012, -1, 1.35 + 0.8 * k + rng.uniform(-0.12, 0.25), rng.uniform(1.5, 2.3) if i not in (5, 9) else 0.95, rng.uniform(0.2, 0.42), rng.choice((OIL, STEEL, OIL)))
    for i in range(12):
        rib(0.68 + i * 0.026, rng.choice((-1, 1)), rng.uniform(1.1, 1.9), rng.uniform(1.2, 2.2), rng.uniform(0.13, 0.26), rng.choice((OIL, OIL, STEEL)))

    build_heart()

    # Long blades thrown out from behind the heart.
    for i in range(46):
        a = rng.gauss(0.5, 0.5) if i % 3 else rng.gauss(3.7, 0.45)
        direction = Vector((math.cos(a), math.sin(a) * 0.8, rng.uniform(-0.5, 0.32))).normalized()
        start = HEART + Vector((0, 0, -1.4)) + direction * rng.uniform(0.7, 1.9)
        length = rng.uniform(1.4, 6.5)
        wide = Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(-1, 1)))
        sweep([start + direction * length * u for u in (0, 0.12, 0.5, 1)], wide, [w * rng.uniform(0.6, 1.5) for w in (0.05, 0.19, 0.13, 0.012)], 0.03, rng.choice((OIL, OIL, OIL, STEEL)))

    # Cable loom along the spine and loose wires through the cage.
    for i in range(9):
        offset = Vector((rng.gauss(0, 0.3), rng.gauss(-0.15, 0.3), rng.uniform(-0.2, 0.3)))
        pts = [spine_at(k / 26) + offset + noise.noise_vector(Vector((k * 0.45, i * 2.3, 1))) * 0.55 for k in range(27)]
        tube(pts, rng.choice((0.02, 0.028, 0.045, 0.06)), rng.choice((RUBBER, RUBBER, OIL, STEEL)))
    for i in range(34):
        a = spine_at(rng.uniform(0.1, 0.62)) + Vector((0, 0, 0.4))
        b = HEART + Vector((rng.gauss(0, 0.9), rng.gauss(0, 0.8), rng.uniform(-0.6, 0.9))) if i % 2 else spine_at(rng.uniform(0.2, 0.9)) + Vector((0, 0, 1))
        tube(wander(a, b, rng.uniform(0.7, 1.9), i), rng.choice((0.01, 0.014, 0.022, 0.034)), rng.choice((RUBBER, BRIGHT, OIL)))

    # Swarf: small cut parts drifting off the machine.
    bm = bmesh.new()
    for i in range(260):
        p = HEART + Vector((rng.gauss(0.6, 3.0), rng.gauss(0.2, 1.5), rng.uniform(-4, 1.4)))
        s = rng.uniform(0.012, 0.06)
        rot = Matrix.Rotation(rng.uniform(0, 6), 4, (rng.random(), rng.random(), 1))
        add_box(bm, (s, s * rng.uniform(0.6, 3), s * 0.5), p, rot)
    finish(bm, "swarf", STEEL, 0.003)

    # Far lattice, out of focus: the hall it hangs in.
    bm = bmesh.new()
    for i in range(30):
        x = -13 + i * 0.95
        add_box(bm, (0.09 if i % 4 else 0.34, 26, 0.3), (x, 0, -13 - (i % 3)))
    for j in range(16):
        add_box(bm, (34, 0.08 if j % 3 else 0.3, 0.3), (0, -11 + j * 1.5, -14.5))
    hall = finish(bm, "hall", RUBBER, 0.01)
    hall.rotation_euler = (0.12, -0.32, 0.16)
    hall.location = (0, 0, -1)


# ---------------------------------------------------------------- the shell

def at(px, py, z=0.0):
    return Vector(((px - WIDTH / 2) / 100, (HEIGHT / 2 - py) / 100, z))


def inside(point, ring):
    x, y = point
    hit = False
    for (x0, y0), (x1, y1) in zip(ring, ring[1:] + ring[:1]):
        if (y0 > y) != (y1 > y) and x < (x1 - x0) * (y - y0) / (y1 - y0) + x0:
            hit = not hit
    return hit


def flat(outline, holes, top, thick, mat, edge=0.018):
    """Slab with holes and a bevelled edge; its face sits at `top`."""
    verts, edges = [], []
    for ring in [outline, *holes]:
        base = len(verts)
        verts += [Vector(p) for p in ring]
        edges += [(base + k, base + (k + 1) % len(ring)) for k in range(len(ring))]
    points, _, triangles, *_ = delaunay_2d_cdt(verts, edges, [], 0, 1e-4)
    bm = bmesh.new()
    made = [bm.verts.new(at(p.x, p.y, top)) for p in points]
    for tri in triangles:
        mid = sum((points[k] for k in tri), Vector((0, 0))) / len(tri)
        if inside(mid, outline) and not any(inside(mid, hole) for hole in holes):
            bm.faces.new([made[k] for k in tri])
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if sum(f.normal.z for f in bm.faces) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    skirt = bmesh.ops.extrude_edge_only(bm, edges=[e for e in bm.edges if e.is_boundary])["geom"]
    bmesh.ops.translate(bm, vec=(0, 0, -thick), verts=[g for g in skirt if isinstance(g, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return finish(bm, "flat", mat, edge)


def cut(x0, y0, x1, y1, nw=0, ne=0, se=0, sw=0):
    """Rectangle with cut corners."""
    ring = [(x0, y0 + nw), (x0 + nw, y0), (x1 - ne, y0), (x1, y0 + ne), (x1, y1 - se), (x1 - se, y1), (x0 + sw, y1), (x0, y1 - sw)]
    return [p for i, p in enumerate(ring) if p != ring[i - 1]]


def groove(points, w=1.6):
    """Closed thin outline along a polyline: a milled seam."""
    left, right = [], []
    for i, (x, y) in enumerate(points):
        a, b = points[max(i - 1, 0)], points[min(i + 1, len(points) - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        k = w / 2 / math.hypot(dx, dy)
        left.append((x - dy * k, y + dx * k))
        right.append((x + dy * k, y - dx * k))
    return left + right[::-1]


def screws(points, r=0.045):
    bm = bmesh.new()
    slot = bmesh.new()
    for x, y in points:
        a = rng.uniform(0, 3)
        add_cyl(bm, r * 1.05, r * 0.86, 0.035, at(x, y, 0.014), seg=24)
        add_box(slot, (r * 1.5, r * 0.26, 0.012), at(x, y, 0.0285), Matrix.Rotation(a, 4, "Z"))
        add_box(slot, (r * 0.26, r * 1.5, 0.012), at(x, y, 0.0285), Matrix.Rotation(a, 4, "Z"))
    finish(bm, "screws", STEEL, 0.006)
    finish(slot, "slots", RUBBER, 0.0)


def shell(outline, windows, recesses, seams, caps, screw_points, vents=()):
    """windows go through to the form; recesses and seams end on a dark floor."""
    holes = windows + recesses + [groove(s) for s in seams]
    for x, y, n, step, w, h in vents:
        holes += [[(x + i * step, y + h), (x + i * step + h * 0.5, y), (x + i * step + h * 0.5 + w, y), (x + i * step + w, y + h)] for i in range(n)]
    flat(outline, holes, 0.0, 0.16, PLATE)
    flat(outline, windows, -0.115, 0.1, FLOOR, 0.01)
    # A rougher under-frame peeks out around every window edge.
    for ring in caps:
        flat(ring, [], 0.055, 0.12, RAISED, 0.014)
    screws(screw_points)


def lead(points, r, mat=RUBBER):
    """Cable that leaves a window and plugs into the shell."""
    tube([at(x, y, z) for x, y, z in points], r, mat)


def socket(px, py, r=0.13):
    bm = bmesh.new()
    add_cyl(bm, r * 1.6, r * 1.45, 0.08, at(px, py, 0.03), seg=6)
    add_cyl(bm, r, r, 0.26, at(px, py, 0.1), seg=24)
    for k in range(3):
        add_cyl(bm, r * 1.14, r * 1.14, 0.03, at(px, py, 0.1 + k * 0.05), seg=24)
    finish(bm, "socket", STEEL, 0.008)


def claw(points, width):
    """Rib that has climbed out of the window and holds on to the shell."""
    pts = [at(*p) for p in points]
    dense = [pts[0]]
    for i in range(len(pts) - 1):
        a, b, c, d = pts[max(i - 1, 0)], pts[i], pts[i + 1], pts[min(i + 2, len(pts) - 1)]
        for k in range(1, 9):
            u = k / 8
            dense.append(0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3))
    n = len(dense) - 1
    side = (pts[-1] - pts[0]).cross(Vector((0, 0, 1))).normalized()
    sweep(dense, side, [width * (1.15 - 0.75 * (i / n) ** 2) for i in range(n + 1)], 0.1, STEEL)
    tube([p + Vector((0, 0, 0.09)) for p in dense[2:-6:3]], 0.02, BRIGHT)
    bm = bmesh.new()
    for i in range(5, n - 6, 6):
        d = (dense[i + 1] - dense[i]).normalized()
        up = d.cross(side).normalized()
        up = up if up.z > 0 else -up
        add_box(bm, (width * 0.6, 0.06, 0.14), dense[i] + up * 0.055, frame(d, up))
        add_cyl(bm, 0.03, 0.03, 0.05, dense[i] + up * 0.1, frame(up, d), 12)
    finish(bm, "claw-greeble", OIL, 0.008)


def wide_shell():
    outline = [(-30, -30), (1230, -30), (1230, 102), (966, 102), (938, 74), (404, 74), (374, 104), (62, 104), (46, 120), (46, 226), (58, 238), (58, 352), (46, 364), (46, 440), (72, 466),
               (590, 466), (624, 500), (806, 500), (838, 532), (1088, 532), (1112, 508), (1230, 508), (1230, 1210), (-30, 1210)]
    windows = [
        [(562, 736), (690, 736), (706, 752), (706, 852), (670, 888), (670, 1086), (656, 1100), (644, 1100), (632, 1088), (632, 934), (562, 864)],
    ]
    nav = [cut(410 + i * 88, 16, 494 + i * 88, 56, 0, 9 if i == 5 else 0, 0, 9 if i == 0 else 0) for i in range(6)]
    recesses = [
        *nav,
        cut(26, 18, 366, 84, 0, 0, 22, 12),
        cut(980, 14, 1176, 82, 12, 0, 0, 12),
        cut(640, 634, 1176, 692, 0, 14, 0, 14),
        # contact sheet and volume index, both cut back for the wedge window
        cut(30, 754, 286, 938, 0, 0, 22, 0), cut(296, 754, 414, 838, 0, 0, 0, 0), cut(424, 754, 544, 838, 0, 14, 0, 0),
        cut(296, 848, 376, 938, 10, 0, 0, 0), [(386, 848), (544, 848), (544, 868), (608, 932), (608, 938), (386, 938)],
        cut(30, 966, 614, 1100, 0, 0, 0, 16),
        # type release and desktops
        [(726, 754), (884, 754), (900, 770), (900, 900), (694, 900), (694, 894), (726, 862)], cut(690, 946, 900, 1100, 0, 0, 16, 0),
        # log and mailing list
        cut(926, 738, 1176, 926, 16, 0, 0, 0), cut(926, 962, 1176, 1100, 0, 0, 0, 14),
        cut(26, 1126, 300, 1160, 0, 0, 0, 0),
    ]
    seams = [[(-20, 706), (524, 706), (546, 728), (548, 760)], [(720, 716), (908, 716), (912, 720), (912, 1108)], [(912, 712), (1210, 712)], [(388, 92), (388, 0)], [(960, 86), (960, 0)],
             [(-10, 1114), (1210, 1114)], [(628, 524), (628, 620), (614, 634), (614, 716)], [(-10, 300), (46, 300)], [(912, 944), (1210, 944)]]
    caps = [cut(414 + i * 88, 20, 490 + i * 88, 52, 0, 7 if i == 5 else 0, 0, 7 if i == 0 else 0) for i in range(6)]
    caps += [cut(1100, 544, 1176, 552), cut(1130, 520, 1176, 536, 8)]
    caps += [cut(8, 128, 34, 212, 0, 10, 0, 0), cut(8, 376, 34, 428, 0, 0, 10, 0)]
    points = [(14, 14), (14, 92), (394, 64), (952, 14), (1188, 14), (1188, 92), (22, 250), (22, 340), (60, 484), (560, 484), (644, 520), (822, 548), (1188, 562), (14, 720), (506, 720), (712, 728), (900, 734), (924, 726), (1188, 726), (14, 1100), (1188, 1100), (622, 952), (684, 912), (902, 922), (1188, 952), (1188, 1166), (14, 1166), (684, 1092)]
    vents = [(676, 514, 9, 13, 5, 18), (330, 1132, 14, 11, 4, 20)]
    perforation = [(1112 + i * 11 + (j % 2) * 5.5, 574 + j * 9.5) for j in range(5) for i in range(6)]
    recesses += [[(x + 3.2 * math.cos(k * math.pi / 4), y + 3.2 * math.sin(k * math.pi / 4)) for k in range(8)] for x, y in perforation]
    shell(outline, windows, recesses, seams, caps, points, vents)
    lead([(700, 330, -2.4), (770, 420, -0.6), (840, 480, 0.35), (905, 520, 0.42), (960, 575, 0.4), (985, 596, 0.25), (992, 604, 0.1)], 0.055)
    lead([(740, 300, -2.2), (850, 400, -0.4), (930, 470, 0.45), (1000, 500, 0.5), (1040, 548, 0.4), (1048, 584, 0.25), (1050, 600, 0.1)], 0.04)
    claw([(700, 250, -3.4), (560, 330, -1.0), (520, 420, 0.42), (512, 470, 0.4), (508, 498, 0.06)], 0.3)
    claw([(760, 260, -3.4), (650, 360, -0.9), (622, 440, 0.5), (640, 506, 0.5), (658, 540, 0.06)], 0.34)
    claw([(1000, 250, -3.2), (1090, 360, -0.8), (1120, 450, 0.45), (1118, 505, 0.4), (1112, 534, 0.06)], 0.24)
    lead([(520, 850, -0.9), (610, 800, -0.7), (660, 752, -0.1), (690, 726, 0.3), (740, 728, 0.3), (800, 732, 0.2), (846, 732, 0.08)], 0.032)
    claw([(500, 930, -1.6), (590, 890, -1.2), (664, 840, -0.4), (706, 806, 0.4), (724, 800, 0.36), (738, 798, 0.06)], 0.2)
    socket(992, 602, 0.1)
    socket(1050, 600, 0.075)


def tablet_shell():
    outline = [(-30, -30), (812, -30), (812, 96), (610, 96), (584, 70), (346, 70), (316, 100), (54, 100), (38, 116), (38, 220), (50, 232), (50, 340), (38, 352), (38, 484), (62, 508), (430, 508), (458, 536), (640, 536), (664, 512), (812, 512), (812, 600), (-30, 600)]
    recesses = [cut(18, 16, 306, 80, 0, 0, 20, 12), cut(622, 14, 764, 78, 12, 0, 0, 12), *[cut(336 + i * 68, 16, 400 + i * 68, 52) for i in range(4)]]
    caps = [cut(340 + i * 68, 20, 396 + i * 68, 48) for i in range(4)] + [cut(8, 128, 28, 206, 0, 8), cut(8, 370, 28, 440, 0, 0, 8)]
    shell(outline, [], recesses, [[(-10, 290), (38, 290)], [(0, 548), (420, 548)], [(327, 88), (327, 0)], [(604, 80), (604, 0)]], caps, [(10, 10), (10, 90), (772, 10), (772, 86), (19, 236), (19, 336), (54, 528), (416, 526), (770, 530)], [(664, 526, 7, 12, 5, 16)])
    lead([(480, 330, -2.4), (520, 440, -0.4), (560, 500, 0.4), (600, 520, 0.4), (632, 540, 0.3), (640, 549, 0.1)], 0.05)
    socket(640, 548, 0.08)


def phone_shell():
    outline = [(-30, -30), (373, -30), (373, 62), (250, 62), (232, 80), (30, 80), (18, 92), (18, 200), (28, 210), (28, 290), (18, 300), (18, 366), (38, 386), (190, 386), (208, 404), (300, 404), (318, 386), (373, 386), (373, 470), (-30, 470)]
    recesses = [cut(12, 12, 222, 66, 0, 0, 14, 8), cut(256, 12, 331, 48, 8, 0, 0, 0)]
    shell(outline, [], recesses, [[(-10, 250), (18, 250)], [(240, 66), (240, 0)]], [cut(3, 104, 12, 170, 0, 4), cut(3, 310, 12, 350, 0, 0, 4)], [(8, 74), (336, 55), (32, 400), (182, 400), (334, 402)], [(226, 414, 6, 11, 4, 11)])
    lead([(200, 240, -2.2), (232, 340, -0.4), (262, 380, 0.35), (286, 396, 0.35), (302, 410, 0.25), (308, 416, 0.1)], 0.045)
    socket(308, 414, 0.07)


def emblem_shell():
    outline = [(-30, -30), (990, -30), (990, 34), (640, 34), (612, 62), (96, 62), (74, 84), (74, 232), (90, 248), (90, 420), (118, 448), (430, 448), (462, 480), (700, 480), (730, 510), (990, 510), (990, 630), (-30, 630)]
    recesses = [cut(28, 482, 404, 576, 0, 18, 0, 18), *[cut(748 + i * 48, 536, 790 + i * 48, 574, 0, 0, 10 if i == 3 else 0, 0) for i in range(4)]]
    shell(outline, [], recesses, [[(-10, 330), (90, 330)], [(424, 460), (424, 610)]], [cut(14, 96, 52, 214, 0, 14), cut(14, 350, 52, 440, 0, 0, 14), *[cut(753 + i * 48, 541, 785 + i * 48, 569) for i in range(4)]], [(24, 30), (600, 24), (930, 14), (30, 250), (30, 310), (112, 466), (446, 588), (930, 586), (724, 530)], [(470, 516, 12, 18, 7, 30)])
    claw([(500, 230, -3.2), (400, 300, -1.0), (352, 390, 0.42), (344, 440, 0.4), (340, 474, 0.06)], 0.36)
    claw([(560, 250, -3.2), (476, 350, -0.9), (446, 430, 0.5), (462, 486, 0.5), (478, 512, 0.06)], 0.4)
    claw([(760, 230, -3.2), (868, 340, -0.8), (900, 430, 0.45), (900, 486, 0.4), (894, 520, 0.06)], 0.3)
    lead([(560, 300, -2.2), (640, 400, -0.4), (690, 460, 0.45), (704, 500, 0.4), (706, 540, 0.25), (706, 556, 0.1)], 0.055)
    socket(706, 552, 0.11)


def slab_shell():
    """Nine-slice plate for the narrow layouts: rim, screws and one recess, meant to stretch."""
    shell(cut(6, 6, 294, 294, 0, 26, 0, 26), [], [cut(20, 44, 280, 280, 0, 0, 14, 14)], [], [], [(20, 26), (272, 32), (283, 286), (15, 256)])


# ---------------------------------------------------------------- light, camera, render

def area(loc, target, size, power, color, visible=False):
    data = bpy.data.lights.new("area", "AREA")
    data.shape, data.size, data.size_y, data.energy, data.color = "RECTANGLE", size[0], size[1], power, color
    obj = link("area", data)
    obj.location = loc
    obj.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    obj.visible_camera = visible
    return obj


ICE, SLATE = (0.8, 0.89, 1.0), (0.46, 0.6, 0.88)


def form_lights(offset):
    o = Vector(offset)
    area(o + Vector((7.5, 6.5, -8.5)), o + HEART, (7, 1.2), 2600, ICE)
    area(o + Vector((-6.5, 5.0, -8.0)), o + HEART, (5, 1.0), 620, SLATE)
    area(o + Vector((3.0, -5.5, -3.0)), o + HEART, (6, 0.5), 420, SLATE)
    area(o + Vector((-3.0, 5.5, 1.0)), o + HEART, (6, 0.35), 520, ICE)
    area(o + Vector((9.0, 0.5, -1.0)), o + HEART, (0.6, 5), 480, ICE)
    area(o + Vector((2.5, 2.5, 5.0)), o + HEART, (1.6, 1.6), 110, ICE)
    if SHOT == "wide":  # The second, lower window needs its own light.
        area(o + Vector((-0.5, -3.2, -0.6)), o + Vector((-0.4, -5.5, -3)), (3, 0.6), 160, ICE)
        area(o + Vector((1.8, -6.6, -6.0)), o + Vector((-0.4, -5.5, -3)), (3, 1), 320, SLATE)
    # Glow at the back that the haze picks up.
    area(o + Vector((3.4, 1.4, -11.0)), o + Vector((2.0, 0, 0)), (2.6, 1.6), 1500, SLATE)


def haze(offset):
    bm = bmesh.new()
    add_box(bm, (30, 24, 13), Vector(offset) + Vector((0, 0, -7.2)))
    mesh = bpy.data.meshes.new("haze")
    bm.to_mesh(mesh)
    bm.free()
    mat = bpy.data.materials.new("haze")
    mat.use_nodes = True
    tree = mat.node_tree
    tree.nodes.remove(tree.nodes["Principled BSDF"])
    vol = tree.nodes.new("ShaderNodeVolumeScatter")
    vol.inputs["Color"].default_value = (0.62, 0.74, 1, 1)
    vol.inputs["Density"].default_value = 0.0045
    vol.inputs["Anisotropy"].default_value = 0.35
    tree.links.new(vol.outputs["Volume"], tree.nodes["Material Output"].inputs["Volume"])
    link("haze", mesh, mat)


def camera(loc, target, width_at_target, fstop, focus):
    data = bpy.data.cameras.new("camera")
    obj = link("camera", data)
    loc, target = Vector(loc), Vector(target)
    obj.location = loc
    obj.rotation_euler = (target - loc).to_track_quat("-Z", "Y").to_euler()
    data.sensor_fit = "HORIZONTAL"
    data.angle = 2 * math.atan(width_at_target / 2 / (target - loc).length)
    data.dof.use_dof = fstop > 0
    if fstop > 0:
        data.dof.aperture_fstop = fstop
        data.dof.focus_distance = focus
    scene.camera = obj


FORM_AT = {"wide": (0.9, 2.55, 0), "tablet": (-0.6, -0.2, 0), "phone": (-1.6, 0.1, -3.2), "emblem": (-0.35, 0.3, -0.25)}
CLOSE_UPS = {
    "p1": ((3.6, 1.6, 3.2), (1.7, 0.4, -2.7), 2.9),
    "p2": ((-3.4, 2.6, 0.4), (0.0, 0.3, -3.6), 3.2),
    "p3": ((1.4, 5.4, -0.4), (1.7, 0.7, -3.4), 3.0),
    "p4": ((7.4, 0.8, -0.6), (4.0, 1.4, -4.0), 3.0),
    "p5": ((-1.2, -4.4, 0.2), (1.2, 0.0, -3.2), 3.4),
}

if SHOT != "slab":
    build_form()
    offset = FORM_AT.get(SHOT, (0, 0, 0))
    shift = Matrix.Translation(offset)
    bpy.context.view_layer.update()
    for obj in list(scene.objects):
        obj.matrix_world = shift @ obj.matrix_world
    form_lights(offset)
    haze(offset)

if SHOT in SIZES:
    globals()[f"{SHOT}_shell"]()
    w = WIDTH / 100
    # Long low softboxes: they draw the bevels without glaring on the plate face.
    area((-w * 0.7, HEIGHT / 200 + 3.5, 5.5), (0, 0, 0), (w, 1.4), 15 * w, ICE)
    area((0, HEIGHT / 200, 9), (0, -HEIGHT / 400, 0), (w, 3), 24 * w, ICE)
    area((-w * 0.2, -HEIGHT / 200 - 1.5, 8), (0, -HEIGHT / 300, 0), (w, 2), 22 * w, ICE)
    area((w * 0.9, -HEIGHT / 200 - 1, 4.0), (0, 0, 0), (1.2, 7), 10 * w, SLATE)
    fstop, focus = {"wide": (0.9, 1.7), "tablet": (1.0, 1.4), "phone": (2.4, 3.0), "emblem": (0.9, 1.4), "slab": (0, 0)}[SHOT]
    camera((0, 0, CAMERA_Z), (0, 0, 0), w, fstop, CAMERA_Z + focus)
else:
    loc, target, width = CLOSE_UPS[SHOT]
    camera(loc, target, width, 0.45, (Vector(target) - Vector(loc)).length - 0.7)

world = bpy.data.worlds.new("world")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.05, 0.075, 0.12, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.16

prefs = bpy.context.preferences.addons
if "cycles" not in prefs:
    bpy.ops.preferences.addon_enable(module="cycles")
cycles = prefs["cycles"].preferences
cycles.compute_device_type = "OPTIX"
cycles.get_devices()
for device in cycles.devices:
    device.use = device.type == "OPTIX"
scene.render.engine = "CYCLES"
scene.cycles.device = "GPU"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.cycles.denoiser = "OPENIMAGEDENOISE"
scene.cycles.sample_clamp_indirect = 6
scene.cycles.volume_bounces = 0
scene.render.film_transparent = SHOT == "slab"
scene.render.resolution_x, scene.render.resolution_y = round(WIDTH * SCALE), round(HEIGHT * SCALE)
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = 0.35
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = OUT
bpy.ops.render.render(write_still=True)
