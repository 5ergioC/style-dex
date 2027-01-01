"""Renders the objects of the mixer's pictures with Blender, without its window.

Every model is made here, out of basic shapes. They are saved in scripts/renders, and mix-pictures.py takes them from there.
Usage, from web/: blender -b --factory-startup --python scripts/mix-renders.py -- [name ...]
"""
import math, random, sys
from pathlib import Path
import bpy
from mathutils import Vector

OUT = Path("scripts/renders").resolve()
SCENES = {}


def scene(make):
    SCENES[make.__name__.replace("_", "-")] = make
    return make


def rgb(code):
    """A colour as written on the page, in the linear light Blender works in."""
    parts = [int(code[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return (*(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in parts), 1)


def mat(colour="#ffffff", rough=0.5, metal=0.0, glass=0.0, coat=0.0, glow=0.0, bumps=0.0, size=40.0, soft=0.0, film=0.0):
    m = bpy.data.materials.new("m")
    m.use_nodes = True
    nodes, links = m.node_tree.nodes, m.node_tree.links
    b = nodes["Principled BSDF"]
    for name, value in {"Base Color": rgb(colour), "Roughness": rough, "Metallic": metal, "Transmission Weight": glass, "Coat Weight": coat, "Coat Roughness": 0.06, "Emission Color": rgb(colour), "Emission Strength": glow, "Subsurface Weight": soft, "Subsurface Scale": 0.15, "Thin Film Thickness": film}.items():
        b.inputs[name].default_value = value
    if bumps:
        noise, bump = nodes.new("ShaderNodeTexNoise"), nodes.new("ShaderNodeBump")
        noise.inputs["Scale"].default_value = size
        bump.inputs["Strength"].default_value = bumps
        bump.inputs["Distance"].default_value = 0.02
        place = nodes.new("ShaderNodeTexCoord")
        links.new(place.outputs["Object"], noise.inputs["Vector"])
        links.new(noise.outputs["Fac"], bump.inputs["Height"])
        links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def wood(dark="#4a2411", light="#8b4d25", stretch=(1, 9, 9)):
    m = mat(dark, 0.38, coat=0.25)
    nodes, links = m.node_tree.nodes, m.node_tree.links
    place, turn, noise, ramp = (nodes.new(f"ShaderNode{n}") for n in ("TexCoord", "Mapping", "TexNoise", "ValToRGB"))
    turn.inputs["Scale"].default_value = stretch
    noise.inputs["Scale"].default_value = 2.2
    noise.inputs["Detail"].default_value = 8
    noise.inputs["Distortion"].default_value = 1.2
    ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[1].position = 0.35, 0.65
    ramp.color_ramp.elements[0].color, ramp.color_ramp.elements[1].color = rgb(dark), rgb(light)
    links.new(place.outputs["Object"], turn.inputs["Vector"])
    links.new(turn.outputs["Vector"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], nodes["Principled BSDF"].inputs["Base Color"])
    return m


def done(ob, m, bevel=0.0, smooth=True, turn=(0, 0, 0), parts=4):
    ob.data.materials.append(m)
    ob.rotation_euler = [math.radians(a) for a in turn]
    if smooth and hasattr(ob.data, "shade_smooth"):
        ob.data.shade_smooth()
    if bevel:
        edge = ob.modifiers.new("edge", "BEVEL")
        edge.width, edge.segments, edge.limit_method, edge.harden_normals = bevel, parts, "ANGLE", True
        edge.angle_limit = math.radians(40)
    return ob


def box(m, at, size, bevel=0.03, turn=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at)
    ob = bpy.context.object
    ob.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return done(ob, m, bevel, True, turn, 6)


def rod(m, at, r, h, bevel=0.02, turn=(0, 0, 0), top=None, sides=96):
    bpy.ops.mesh.primitive_cone_add(vertices=sides, radius1=r, radius2=r if top is None else top, depth=h, location=at)
    return done(bpy.context.object, m, bevel, True, turn)


def ball(m, at, r, squash=(1, 1, 1), turn=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, radius=r, location=at)
    ob = bpy.context.object
    ob.scale = squash
    return done(ob, m, 0, True, turn)


def ring(m, at, r, thick, turn=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=thick, major_segments=128, minor_segments=32, location=at)
    return done(bpy.context.object, m, 0, True, turn)


def mesh(points, faces, m, at=(0, 0, 0), bevel=0.0, smooth=True, turn=(0, 0, 0)):
    data = bpy.data.meshes.new("mesh")
    data.from_pydata(points, [], faces)
    data.update()
    ob = bpy.data.objects.new("mesh", data)
    ob.location = at
    bpy.context.collection.objects.link(ob)
    return done(ob, m, bevel, smooth, turn)


def lathe(m, outline, at=(0, 0, 0), sides=128, turn=(0, 0, 0)):
    """Turns an outline of (radius, height) points around the vertical axis, smoothed."""
    fine = []
    for i in range(len(outline) - 1):
        p0, p1, p2, p3 = outline[max(i - 1, 0)], outline[i], outline[i + 1], outline[min(i + 2, len(outline) - 1)]
        for k in range(10):
            t = k / 10
            fine.append(tuple(0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t**2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t**3) for j in (0, 1)))
    fine.append(outline[-1])
    points = [(max(r, 0.001) * math.cos(2 * math.pi * s / sides), max(r, 0.001) * math.sin(2 * math.pi * s / sides), z) for r, z in fine for s in range(sides)]
    faces = [(i * sides + s, i * sides + (s + 1) % sides, (i + 1) * sides + (s + 1) % sides, (i + 1) * sides + s) for i in range(len(fine) - 1) for s in range(sides)]
    return mesh(points, faces, m, at, turn=turn)


def slab(m, points, depth, at=(0, 0, 0), bevel=0.03, turn=(0, 0, 0)):
    """A flat shape (x, z) with thickness, facing the camera."""
    n = len(points)
    verts = [(x, -depth / 2, z) for x, z in points] + [(x, depth / 2, z) for x, z in points]
    faces = [tuple(range(n)), tuple(reversed(range(n, 2 * n)))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    return mesh(verts, faces, m, at, bevel, turn=turn)


def tube(m, points, r, widths=None, smooth=True):
    curve = bpy.data.curves.new("tube", "CURVE")
    curve.dimensions, curve.bevel_depth, curve.bevel_resolution, curve.resolution_u, curve.use_fill_caps = "3D", r, 12, 24, True
    line = curve.splines.new("NURBS" if smooth else "POLY")
    line.points.add(len(points) - 1)
    for i, p in enumerate(points):
        line.points[i].co = (*p, 1)
        line.points[i].radius = widths[i] if widths else 1
    line.use_endpoint_u, line.order_u = True, 4
    ob = bpy.data.objects.new("tube", curve)
    bpy.context.collection.objects.link(ob)
    curve.materials.append(m)
    return ob


def blob(m, balls, at=(0, 0, 0)):
    """Drops that melt into each other: (x, y, z, radius)."""
    data = bpy.data.metaballs.new("blob")
    data.resolution = data.render_resolution = 0.035
    data.threshold = 0.25
    for x, y, z, r in balls:
        e = data.elements.new()
        e.co, e.radius = (x, y, z), r
    ob = bpy.data.objects.new("blob", data)
    ob.location = at
    bpy.context.collection.objects.link(ob)
    data.materials.append(m)
    return ob


def floor(colour, rough=0.6, back=5.0, m=None):
    """A ground that curves up into a wall, so there is no horizon."""
    outline = [(-12, 0), (back - 1.6, 0), *((back - 1.6 + 1.6 * math.sin(a * math.pi / 32), 1.6 - 1.6 * math.cos(a * math.pi / 32)) for a in range(1, 17)), (back, 14)]
    points = [(x, y, z) for y, z in outline for x in (-20, 20)]
    return mesh(points, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(outline) - 1)], m or mat(colour, rough))


def light(at, power, size=3.0, colour="#ffffff", to=(0, 0, 1)):
    data = bpy.data.lights.new("l", "AREA")
    data.energy, data.size, data.color = power, size, rgb(colour)[:3]
    ob = bpy.data.objects.new("l", data)
    ob.location = at
    ob.rotation_euler = (Vector(to) - Vector(at)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(ob)


def air(colour, power=1.0):
    back = bpy.context.scene.world.node_tree.nodes["Background"]
    back.inputs[0].default_value, back.inputs[1].default_value = rgb(colour), power


def bands(*stops, scale=1.3, twist=3.0, power=1.0):
    """Surroundings of light and dark bands, which is what polished metal shows."""
    nodes, links = bpy.context.scene.world.node_tree.nodes, bpy.context.scene.world.node_tree.links
    place, wave, ramp = nodes.new("ShaderNodeTexCoord"), nodes.new("ShaderNodeTexWave"), nodes.new("ShaderNodeValToRGB")
    wave.bands_direction = "Z"
    wave.inputs["Scale"].default_value, wave.inputs["Distortion"].default_value, wave.inputs["Detail"].default_value = scale * 0.11, twist * 0.5, 0
    while len(ramp.color_ramp.elements) < len(stops):
        ramp.color_ramp.elements.new(0.5)
    for e, (at, colour) in zip(ramp.color_ramp.elements, stops):
        e.position = at
    for e, (at, colour) in zip(ramp.color_ramp.elements, stops):
        e.color = rgb(colour)
    links.new(place.outputs["Generated"], wave.inputs["Vector"])
    links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
    back = nodes["Background"]
    links.new(ramp.outputs["Color"], back.inputs[0])
    back.inputs[1].default_value = power


ACID = ((0, "#000000"), (0.3, "#20242c"), (0.42, "#8dff00"), (0.5, "#ffffff"), (0.68, "#c9d2e2"), (0.8, "#7a2cff"), (1, "#050505"))
STEEL = ((0, "#050507"), (0.35, "#3a3d44"), (0.5, "#ffffff"), (0.72, "#b8bcc6"), (1, "#0a0a0c"))


def camera(at=(0, -8, 2), to=(0, 0, 1), lens=60):
    data = bpy.data.cameras.new("c")
    data.lens = lens
    ob = bpy.data.objects.new("c", data)
    ob.location = at
    ob.rotation_euler = (Vector(to) - Vector(at)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(ob)
    bpy.context.scene.camera = ob


def studio(ground, power=1.0, sky="#ffffff", fill=0.55):
    floor(ground)
    air(sky, fill)
    light((-4, -4, 6), 520 * power, 3)
    light((5, -3, 3), 130 * power, 4)


def burst(n, out, inn, turn=0.0):
    return [((out if k % 2 == 0 else inn) * math.cos(turn + math.pi * k / n), (out if k % 2 == 0 else inn) * math.sin(turn + math.pi * k / n)) for k in range(2 * n)]


def spikes(m, arms, thick, at=(0, 0, 0)):
    """A solid star whose arms end in points: (angle, length)."""
    for angle, length in arms:
        a = math.radians(angle)
        side = Vector((-math.sin(a), 0, math.cos(a)))
        tip = Vector((math.cos(a), 0, math.sin(a))) * length
        steps = [(t, thick * (1 - t) ** 2.4) for t in (0, 0.08, 0.16, 0.26, 0.38, 0.52, 0.68, 0.84, 0.97, 1)]
        tube(m, [Vector(at) + tip * t for t, _ in steps], 1, [max(w, 0.004) for _, w in steps])


# Chrome for acid graphics, and for the other styles that shine
@scene
def chrome_star():
    bands(*ACID)
    m = mat("#f4f6ff", 0.03, 1)
    spikes(m, [(90, 2.5), (270, 2.5), (0, 2.1), (180, 2.1), (45, 1.3), (135, 1.3), (225, 1.3), (315, 1.3)], 0.62)
    ring(m, (0, 0, 0), 1.3, 0.08, (68, 18, 0))
    camera((0, -9, 0.6), (0, 0, 0), 62)


@scene
def chrome_smile():
    bands(*ACID, scale=1.0, twist=2.0)
    m = mat("#f4f6ff", 0.04, 1)
    petals = [(1.25 * math.cos(k * math.pi / 4), 0, 1.25 * math.sin(k * math.pi / 4), 1.05) for k in range(8)]
    blob(m, [(0, 0, 0, 1.7), *petals])
    black = mat("#050505", 0.2)
    ball(black, (-0.42, -1.5, 0.45), 0.24, (0.8, 0.5, 1.7))
    ball(black, (0.42, -1.5, 0.45), 0.24, (0.8, 0.5, 1.7))
    tube(black, [(0.85 * math.cos(math.radians(a)), -1.62 + 0.22 * abs(math.cos(math.radians(a))), 0.05 + 0.85 * math.sin(math.radians(a))) for a in range(200, 345, 10)], 0.1)
    camera((0, -9, 0.2), (0, 0, 0), 66)


@scene
def chrome_sigil():
    bands(*ACID, scale=1.6)
    m = mat("#f4f6ff", 0.03, 1)
    thin = [0.02, 0.35, 0.8, 1, 0.9, 0.55, 0.25, 0.02]
    for side in (1, -1):
        for points in (
            [(0, 1.1), (0.7, 1.9), (1.7, 1.7), (1.9, 0.8), (1.2, 0.5), (0.7, 0.9), (0.9, 1.3), (1.3, 1.25)],
            [(0, 0.6), (0.9, 0.2), (1.9, 0.1), (2.6, 0.6), (3.0, 1.3), (3.0, 1.9), (2.9, 2.2), (2.7, 2.6)],
            [(0, -0.2), (0.8, -0.5), (1.6, -0.3), (2.2, -0.7), (2.5, -1.3), (2.3, -1.8), (1.9, -1.9), (1.6, -1.6)],
            [(0, -0.8), (0.4, -1.2), (0.9, -1.1), (1.2, -1.5), (1.1, -2), (0.8, -2.3), (0.5, -2.5), (0.3, -2.9)],
        ):
            tube(m, [(side * x, 0.25 * math.sin(i), z) for i, (x, z) in enumerate(points)], 0.26, thin)
    spikes(m, [(90, 2.7), (270, 2.9)], 0.36)
    ball(m, (0, -0.12, 0.25), 0.42)
    camera((0, -12.5, 0), (0, 0, -0.1), 62)


@scene
def chrome_globe():
    bands(*ACID, scale=0.8)
    m = mat("#f4f6ff", 0.04, 1)
    for k in range(6):
        ring(m, (0, 0, 0), 1.6, 0.045, (90, 0, k * 30))
    for z in (-1.1, -0.58, 0, 0.58, 1.1):
        ring(m, (0, 0, z), math.sqrt(1.6**2 - z * z), 0.045)
    ball(m, (0, 0, 0), 0.72)
    spikes(m, [(24, 2.9), (204, 2.9)], 0.16)
    camera((0, -9, 2.4), (0, 0, 0), 60)


@scene
def chrome_heart():
    bands(*STEEL, scale=2.2)
    points = [(0.1 * 16 * math.sin(t) ** 3, 0.1 * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))) for t in (2 * math.pi * k / 90 for k in range(90))]
    ob = slab(mat("#f4f6ff", 0.04, 1), points, 0.7, bevel=0, turn=(0, 0, 16))
    for name, kind, values in (("grid", "REMESH", {"mode": "VOXEL", "voxel_size": 0.05}), ("soft", "SMOOTH", {"factor": 0.9, "iterations": 60})):
        change = ob.modifiers.new(name, kind)
        for key, value in values.items():
            setattr(change, key, value)
    camera((0, -9, 0.5), (0, 0, 0), 66)


def drops(seed, n, spread, sizes):
    r = random.Random(seed)
    return [(r.uniform(-spread, spread) * 1.5, r.uniform(-0.5, 0.5), r.uniform(-spread, spread), r.uniform(*sizes)) for _ in range(n)]


def quicksilver(balls, scale):
    bands(*STEEL, scale=scale, twist=4)
    blob(mat("#f2f3f6", 0.03, 1), balls)
    camera((0, -9, 0.4), (0, 0, 0), 62)


@scene
def metal_drops():
    quicksilver([(-1.5, 0, 0.5, 1.5), (-0.1, 0, -0.1, 1.1), (1.2, 0, -0.5, 1.5), (2.5, 0.2, 0.9, 0.6), (-2.6, 0, -1.1, 0.5), (0.4, 0, 1.3, 0.5)], 1.2)


@scene
def metal_ring():
    quicksilver([(1.5 * math.cos(a), 0.3 * math.sin(2 * a), 1.3 * math.sin(a), 0.62 + 0.14 * math.sin(2 * a + 1)) for a in (k * math.pi / 9 for k in range(18))], 1.0)


@scene
def metal_splash():
    quicksilver([(0, 0, -0.3, 1.3), *((d * math.cos(a), 0, d * math.sin(a) - 0.2, 0.95 - d * 0.24) for k in range(7) for a in [k * 0.9 + 0.2] for d in (0.8, 1.35, 1.9, 2.3 + 0.2 * (k % 3)))], 1.5)


# Y2K gadgets: candy plastic
def candy():
    air("#ffffff", 0.55)
    light((-3, -4, 5), 300, 2)
    light((4, -3, 2), 160, 2, "#ffd0f4")
    camera((0, -11.5, 1.8), (0, 0, 0.05), 66)


@scene
def candy_phone():
    candy()
    shell, chrome, glow = mat("#ff6fc4", 0.16, coat=1), mat("#e9ecf5", 0.08, 1), mat("#b8f4ff", 0.3, glow=0.9)
    for z, tilt in ((-1.02, 0), (1.0, -14)):
        box(shell, (0, 0.06 if z > 0 else 0, z), (1.55, 0.3, 1.95), 0.14, (tilt, 0, 0))
    rod(chrome, (0, 0, 0), 0.17, 1.62, 0.03, (0, 90, 0))
    box(glow, (0, -0.1, 1.06), (1.2, 0.06, 1.25), 0.03, (-14, 0, 0))
    ink = mat("#3b5bdb", 0.4)
    for k in range(5):
        box(ink, (-0.4 + k * 0.2, -0.17 + 0.0, 0.72 + 0.06 * (k * 7 % 5)), (0.12, 0.03, 0.2 + 0.1 * (k * 7 % 5)), 0.01, (-14, 0, 0))
    ring(chrome, (0, -0.16, -0.55), 0.24, 0.05, (90, 0, 0))
    ball(mat("#ffffff", 0.2, coat=1), (0, -0.14, -0.55), 0.13, (1, 0.5, 1))
    for i in range(12):
        box(mat("#ffe6f6", 0.2, coat=1), (-0.45 + i % 3 * 0.45, -0.16, -1.02 - i // 3 * 0.24), (0.34, 0.08, 0.16), 0.05)
    tube(chrome, [(0.62, 0.1, 1.9), (0.62, 0.1, 2.25), (0.62, 0.1, 2.5), (0.62, 0.1, 2.62)], 0.06)


@scene
def candy_camera():
    candy()
    shell, chrome = mat("#7fd4ff", 0.14, coat=1), mat("#eef0f7", 0.07, 1)
    box(shell, (0, 0, 0), (3.1, 0.75, 2.0), 0.32)
    box(chrome, (0, -0.02, 0.82), (3.14, 0.76, 0.14), 0.06)
    rod(chrome, (0.35, -0.48, -0.08), 0.78, 0.4, 0.06, (90, 0, 0))
    rod(mat("#1a1a2e", 0.1, coat=1), (0.35, -0.66, -0.08), 0.6, 0.12, 0.03, (90, 0, 0))
    ball(mat("#6a5cff", 0.02, coat=1), (0.35, -0.62, -0.08), 0.42, (1, 0.4, 1))
    box(mat("#ffffff", 0.2, glow=0.7), (-1.0, -0.38, 0.45), (0.62, 0.08, 0.32), 0.05)
    ball(mat("#ff5cc0", 0.15, coat=1), (-1.05, -0.38, -0.5), 0.17, (1, 0.5, 1))
    rod(chrome, (-0.95, 0, 1.06), 0.26, 0.2, 0.06)


@scene
def candy_star():
    candy()
    ob = slab(mat("#ffe25c", 0.1, coat=1), burst(5, 1.9, 0.95, math.pi / 2), 0.7, bevel=0, turn=(0, 0, 18))
    grid, soft = ob.modifiers.new("grid", "REMESH"), ob.modifiers.new("soft", "SMOOTH")
    grid.mode, grid.voxel_size, soft.factor, soft.iterations = "VOXEL", 0.05, 0.9, 50
    ring(mat("#eef0f7", 0.06, 1), (0, 0, 0), 2.1, 0.07, (70, 20, 0))


# Products for the 3D scene
def shop(ground="#ece4d8"):
    floor(ground, 0.8)
    air("#fff6ea", 0.45)
    light((-4.5, -3.5, 6.5), 620, 1.6, "#fff0dc")
    light((5, -5, 3), 90, 4)
    camera((0, -9.5, 2.5), (0, 0, 1.15), 62)


@scene
def product_lamp():
    shop()
    paint, brass = mat("#c65a32", 0.45, coat=0.2), mat("#c9a25a", 0.25, 1)
    rod(paint, (-0.5, 0, 0.07), 0.72, 0.14, 0.05)
    tube(brass, [(-0.5, 0, 0.1), (-1.15, 0, 1.45)], 0.045, smooth=False)
    tube(brass, [(-1.15, 0, 1.45), (0.35, 0, 2.3)], 0.045, smooth=False)
    ball(brass, (-1.15, 0, 1.45), 0.1)
    lathe(paint, [(0.12, 0.5), (0.2, 0.46), (0.34, 0.25), (0.62, -0.18), (0.6, -0.2), (0.32, 0.2), (0.1, 0.4)], (0.5, 0, 2.15), turn=(0, -28, 0))
    ball(mat("#fff2c9", 0.4, glow=7), (0.5, 0, 2.14), 0.2)
    light((0.62, 0, 1.9), 45, 0.3, "#ffdf9e", (1.0, 0, 0))


@scene
def product_headphones():
    shop("#e3e6e2")
    shell, pad, steel = mat("#2f5d4a", 0.42, coat=0.2), mat("#d8cdb8", 0.8, bumps=0.3), mat("#cfd2d6", 0.2, 1)
    arc = [(1.12 * math.cos(math.radians(a)), 0, 1.15 + 1.25 * math.sin(math.radians(a))) for a in range(0, 181, 12)]
    tube(shell, arc, 0.1)
    tube(pad, arc[4:-4], 0.15)
    for side in (1, -1):
        tube(steel, [(side * 1.12, 0, 1.35), (side * 1.14, 0, 0.85)], 0.05, smooth=False)
        rod(shell, (side * 1.16, 0, 0.72), 0.58, 0.3, 0.1, (0, 90, 0))
        ring(pad, (side * 0.94, 0, 0.72), 0.4, 0.17, (0, 90, 0))
        rod(steel, (side * 1.32, 0, 0.72), 0.3, 0.04, 0.01, (0, 90, 0))
    bpy.context.scene.camera.location = (-3.6, -8.8, 2.9)
    bpy.context.scene.camera.rotation_euler = (Vector((0, 0, 1.2)) - Vector((-3.6, -8.8, 2.9))).to_track_quat("-Z", "Y").to_euler()


@scene
def product_kettle():
    shop("#eadfd6")
    paint, dark, steel = mat("#e9dfcd", 0.35, coat=0.4), mat("#2b2622", 0.5), mat("#cfd2d6", 0.18, 1)
    rod(dark, (0, 0, 0.06), 0.92, 0.12, 0.04)
    lathe(paint, [(0.0, 0.12), (0.84, 0.12), (0.9, 0.3), (0.78, 1.1), (0.6, 1.62), (0.54, 1.7), (0.0, 1.72)])
    rod(steel, (0, 0, 1.74), 0.5, 0.06, 0.02)
    ball(dark, (0, 0, 1.88), 0.13)
    tube(paint, [(0.66, 0, 0.75), (1.0, 0, 0.85), (1.05, 0, 1.25), (1.2, 0, 1.6), (1.45, 0, 1.68)], 0.1, [1.5, 1.1, 0.8, 0.7, 0.7])
    tube(dark, [(-0.62, 0, 1.55), (-1.1, 0, 1.68), (-1.38, 0, 1.3), (-1.2, 0, 0.72), (-0.95, 0, 0.5), (-0.8, 0, 0.5)], 0.09)


# Vases for the museum
def museum(m, outline, extra=None):
    studio("#8b8b8b", 0.55, fill=0.3)
    top = max(z for _, z in outline)
    lathe(m, outline)
    if extra:
        extra()
    camera((0, -10, 2.2), (0, 0, top / 2), 62)


@scene
def vase_celadon():
    museum(mat("#6f9d86", 0.12, coat=1, bumps=0.12, size=3), [(0, 0), (0.5, 0), (0.56, 0.08), (0.62, 0.35), (1.02, 1.05), (0.98, 1.6), (0.5, 2.05), (0.3, 2.35), (0.34, 2.75), (0.56, 2.95), (0.5, 2.96), (0.27, 2.7)])


@scene
def vase_black():
    def bands_of_clay():
        clay = mat("#b5562c", 0.5)
        for z, r in ((0.62, 0.775), (1.72, 0.985), (1.86, 0.93)):
            ring(clay, (0, 0, z), r, 0.035)
        for side in (1, -1):
            tube(mat("#15110f", 0.25, coat=0.6), [(side * 0.28, 0, 2.5), (side * 0.85, 0, 2.6), (side * 1.05, 0, 2.2), (side * 0.9, 0, 1.75)], 0.075)

    museum(mat("#15110f", 0.25, coat=0.6), [(0, 0), (0.52, 0), (0.5, 0.1), (0.36, 0.2), (0.6, 0.42), (0.92, 1.0), (1.0, 1.5), (0.8, 2.0), (0.34, 2.25), (0.3, 2.6), (0.5, 2.85), (0.44, 2.86), (0.26, 2.6)], bands_of_clay)


@scene
def vase_cobalt():
    museum(mat("#1c3fa8", 0.08, coat=1, bumps=0.25, size=6), [(0, 0), (0.62, 0), (0.95, 0.4), (1.08, 0.95), (0.9, 1.5), (0.5, 1.82), (0.46, 1.95), (0.62, 2.12), (0.56, 2.14), (0.4, 1.95)])


# Clay toys
def toys(ground):
    studio(ground, 0.75, fill=0.6)
    camera((0, -9.5, 2.6), (0, 0, 1.2), 62)


def clay(colour):
    return mat(colour, 0.55, coat=0.15, soft=0.15, bumps=0.1, size=5)


@scene
def clay_rocket():
    toys("#c3dcff")
    lathe(clay("#ffffff"), [(0, 0.55), (0.42, 0.55), (0.66, 1.0), (0.68, 1.6), (0.48, 2.3), (0, 2.85)])
    lathe(clay("#ff8f86"), [(0.5, 2.24), (0.46, 2.4), (0.24, 2.72), (0, 2.9)])
    ring(clay("#7fb2ff"), (0, -0.62, 1.68), 0.26, 0.085, (84, 0, 0))
    ball(clay("#345a9c"), (0, -0.56, 1.68), 0.24, (1, 0.4, 1))
    for a in (200, 340, 90):
        t = math.radians(a)
        ball(clay("#ff8f86"), (0.72 * math.cos(t), 0.72 * math.sin(t), 0.72), 0.36, (0.75, 0.45, 1.25), (0, 0, a))
    ball(clay("#ffc95c"), (0, 0, 0.38), 0.3, (1, 1, 1.3))
    for x, y, r in ((-0.7, -0.1, 0.34), (-1.15, 0, 0.26), (0.65, -0.2, 0.38), (1.15, 0.1, 0.27), (0, -0.45, 0.36)):
        ball(clay("#ffffff"), (x, y, r * 0.7), r)


@scene
def clay_mushroom():
    toys("#bff0d6")
    lathe(clay("#fff3df"), [(0, 0), (0.62, 0), (0.56, 0.5), (0.46, 1.1), (0.5, 1.5), (0, 1.55)])
    lathe(clay("#ff8f86"), [(0, 1.25), (1.1, 1.28), (1.36, 1.5), (1.2, 2.05), (0.68, 2.5), (0, 2.66)])
    for a, e, r in ((250, 30, 0.24), (300, 48, 0.2), (275, 66, 0.16), (215, 50, 0.18), (330, 18, 0.17)):
        t, u = math.radians(a), math.radians(e)
        ball(clay("#ffffff"), (1.24 * math.cos(u) * math.cos(t), 1.24 * math.cos(u) * math.sin(t), 1.42 + 1.2 * math.sin(u)), r, (1, 1, 0.8))
    box(clay("#b98a62"), (0, -0.55, 0.38), (0.42, 0.14, 0.72), 0.07)
    for x, h in ((-1.35, 0.5), (1.4, 0.42), (1.7, 0.3)):
        ball(clay("#5fcf9a"), (x, -0.1, h * 0.6), h)


@scene
def clay_boat():
    toys("#d9ccff")
    r = random.Random(2)
    for k in range(18):
        ball(clay("#8fb8ff"), (-3.2 + k * 0.38, r.uniform(-0.7, 0.5), 0.05), r.uniform(0.34, 0.46))
    lathe(clay("#ffb35c"), [(0, 0.25), (0.6, 0.27), (1.0, 0.6), (1.16, 0.98), (1.04, 1.0), (0, 0.9)]).scale = (1.25, 0.6, 1)
    tube(clay("#b98a62"), [(0, 0, 0.8), (0, 0, 2.95)], 0.07, smooth=False)
    slab(clay("#ffffff"), [(0.12, 1.15), (1.15, 1.15), (0.12, 2.8)], 0.16, bevel=0.07)
    slab(clay("#ff8f86"), [(-0.12, 1.15), (-0.85, 1.15), (-0.12, 2.35)], 0.16, bevel=0.07)
    ball(clay("#ffe07a"), (-2.0, 1.5, 2.6), 0.42)


# Frosted glass
def frost(colour="#ffffff", rough=0.28):
    return mat(colour, rough, glass=1)


def neon_room(a, b, c):
    """A wall of colour and coloured balls for the glass to blur."""
    m = mat("#000000", 1, glow=1.0)
    nodes, links = m.node_tree.nodes, m.node_tree.links
    place, mixing, ramp = nodes.new("ShaderNodeTexCoord"), nodes.new("ShaderNodeSeparateXYZ"), nodes.new("ShaderNodeValToRGB")
    add = nodes.new("ShaderNodeMath")
    add.operation = "ADD"
    ramp.color_ramp.elements.new(0.5)
    for e, (at, colour) in zip(ramp.color_ramp.elements, ((0.25, a), (0.5, b), (0.8, c))):
        e.position, e.color = at, rgb(colour)
    links.new(place.outputs["Window"], mixing.inputs[0])
    links.new(mixing.outputs[0], add.inputs[0])
    links.new(mixing.outputs[1], add.inputs[1])
    half = nodes.new("ShaderNodeMath")
    half.operation, half.inputs[1].default_value = "MULTIPLY", 0.5
    links.new(add.outputs[0], half.inputs[0])
    links.new(half.outputs[0], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], nodes["Principled BSDF"].inputs["Emission Color"])
    box(m, (0, 6, 1), (40, 0.1, 30), 0)
    air("#cfd8ff", 0.5)
    light((-4, -4, 6), 380, 2)
    light((4, -5, 1), 120, 3, "#ffb7ea")
    camera((0, -9, 1.3), (0, 0, 1), 62)


@scene
def glass_lock():
    neon_room("#5b2bff", "#0a7bff", "#18c4b8")
    ball(mat("#ff2f9a", 0.25, coat=1), (-1.15, 1.2, 1.9), 0.85)
    ball(mat("#ffb13c", 0.25, coat=1), (1.35, 1.0, 0.1), 0.6)
    box(frost(), (0, 0, 0.55), (2.3, 0.45, 1.75), 0.2)
    tube(mat("#ffffff", 0.08, 1), [(-0.68, 0, 1.4), (-0.68, 0, 2.1), (-0.6, 0, 2.6), (0, 0, 2.85), (0.6, 0, 2.6), (0.68, 0, 2.1), (0.68, 0, 1.4)], 0.13)
    ball(mat("#ffffff", 0.2, glow=0.5), (0, -0.26, 0.7), 0.2, (1, 0.3, 1))
    box(mat("#ffffff", 0.2, glow=0.5), (0, -0.26, 0.35), (0.15, 0.08, 0.5), 0.03)


@scene
def glass_layers():
    neon_room("#ff1f8f", "#8b2bff", "#1f6bff")
    ball(mat("#27d6c3", 0.25, coat=1), (1.2, 1.5, 2.0), 0.75)
    ball(mat("#ffb13c", 0.25, coat=1), (-1.5, 1.2, 0.2), 0.7)
    for k in range(3):
        box(frost(["#ffffff", "#ffd6f0", "#cfe0ff"][k], 0.22), (0, 0, 0.2 + k * 0.72), (2.5, 2.5, 0.2), 0.09, (24, 0, 45))


@scene
def glass_ring():
    neon_room("#0aa6a0", "#1670ff", "#7a1fff")
    ball(mat("#ff2f9a", 0.25, coat=1), (0, 0.2, 1.05), 0.72)
    ring(frost("#ffffff", 0.16), (0, 0, 1.05), 1.35, 0.36, (62, 24, 0))
    ball(frost("#ffffff", 0.1), (1.85, -0.4, 2.2), 0.34)
    ball(mat("#ffb13c", 0.25, coat=1), (-1.9, 0.5, 0.0), 0.4)


# Soft plastic in one tone, seen from above
def soft_panel():
    floor("#dde3ec", 0.75, 40)
    air("#eef3ff", 0.75)
    light((-7, 6, 7), 900, 2.5, to=(0, 0, 0))
    camera((0, -3.2, 10), (0, -0.05, 0), 62)
    return mat("#dfe5ee", 0.6), mat("#ff6a2b", 0.4, glow=0.35)


@scene
def soft_dial():
    tone, warm = soft_panel()
    rod(tone, (0, 0, 0.14), 1.85, 0.28, 0.13)
    rod(tone, (0, 0, 0.42), 1.15, 0.42, 0.16)
    for k in range(25):
        a = math.radians(220 - k * 10.5)
        box(warm if k < 15 else mat("#b9c3d3", 0.6), (1.5 * math.cos(a), 1.5 * math.sin(a), 0.3), (0.2, 0.05, 0.05), 0.02, (0, 0, math.degrees(a)))
    a = math.radians(220 - 14 * 10.5)
    ball(warm, (0.8 * math.cos(a), 0.8 * math.sin(a), 0.62), 0.1, (1, 1, 0.5))


@scene
def soft_switches():
    tone, warm = soft_panel()
    well = mat("#cfd7e3", 0.7)
    for i, on in enumerate((1, 0, 1)):
        y = 1.15 - i * 1.15
        box(well, (0, y, 0.04), (2.3, 0.86, 0.1), 0.05)
        ob = box(warm if on else mat("#c2ccda", 0.6), (0, y, 0.08), (2.1, 0.66, 0.1), 0.04)
        box(tone, (0.62 if on else -0.62, y, 0.3), (0.95, 0.78, 0.4), 0.17)


@scene
def soft_player():
    tone, warm = soft_panel()
    for x, r in ((-1.75, 0.55), (0, 0.95), (1.75, 0.55)):
        rod(tone, (x, 0.25, 0.2), r, 0.4, 0.17)
    dark = mat("#7d8ba1", 0.6)
    ob = slab(warm, [(-0.24, -0.34), (0.38, 0), (-0.24, 0.34)], 0.12, (0, 0.25, 0.43), 0.05, (-90, 0, 0))
    for side in (1, -1):
        for dx in (0, 0.2):
            slab(dark, [(-0.12 * side, -0.17), (0.12 * side, 0), (-0.12 * side, 0.17)][:: side], 0.08, (side * (1.66 + dx), 0.25, 0.42), 0.02, (-90, 0, 0))
    box(mat("#c9d2df", 0.7), (0, -1.2, 0.04), (4.2, 0.18, 0.1), 0.05)
    box(warm, (-0.85, -1.2, 0.1), (2.5, 0.18, 0.1), 0.05)
    ball(tone, (0.4, -1.2, 0.2), 0.26, (1, 1, 0.7))


# Real materials
def desk():
    floor("", m=wood("#3a1c0d", "#6d3b1b", (0.5, 3, 3)), back=40)
    air("#ffe9cf", 0.5)
    light((-7, 3, 5), 760, 1.6, "#fff0d8", (0, 0, 0))
    light((4, -4, 4), 120, 3)
    camera((0, -6.6, 6.6), (0, 0, 0.1), 60)


@scene
def real_turntable():
    desk()
    black, steel = mat("#0c0c0d", 0.22, coat=0.5), mat("#d9dadd", 0.2, 1)
    box(wood("#5a2c12", "#a8622f"), (0, 0, 0.2), (4.3, 3.1, 0.4), 0.06)
    box(mat("#d7d2c6", 0.35, 0.8), (0, 0, 0.42), (4.1, 2.9, 0.05), 0.02)
    rod(steel, (-0.5, 0, 0.5), 1.36, 0.12, 0.03)
    rod(black, (-0.5, 0, 0.58), 1.3, 0.05, 0.01)
    for k in range(14):
        ring(mat("#2a2a2c", 0.15, coat=1), (-0.5, 0, 0.605), 0.55 + k * 0.052, 0.006)
    rod(mat("#d8432b", 0.5), (-0.5, 0, 0.61), 0.42, 0.02, 0)
    rod(steel, (-0.5, 0, 0.66), 0.035, 0.14, 0.01)
    rod(steel, (1.55, 0.95, 0.6), 0.3, 0.3, 0.04)
    tube(steel, [(1.55, 0.95, 0.85), (1.5, 0.1, 0.86), (1.3, -0.5, 0.84), (0.72, -0.82, 0.72)], 0.05)
    box(black, (0.62, -0.88, 0.69), (0.4, 0.2, 0.12), 0.03, (0, 0, 30))
    for y in (-0.55, -1.05):
        rod(steel, (1.6, y, 0.52), 0.16, 0.16, 0.03)


@scene
def real_watch():
    desk()
    gold, face, ink = mat("#d9a441", 0.16, 1), mat("#f7f0dc", 0.5), mat("#1c1612", 0.4)
    rod(gold, (0, -0.15, 0.2), 1.6, 0.4, 0.15)
    rod(face, (0, -0.15, 0.41), 1.36, 0.04, 0)
    ring(gold, (0, -0.15, 0.43), 1.4, 0.07)
    for k in range(60):
        a, long = math.radians(k * 6), k % 5 == 0
        box(ink, (1.18 * math.cos(a), -0.15 + 1.18 * math.sin(a), 0.435), (0.2 if long else 0.07, 0.045 if long else 0.015, 0.01), 0, (0, 0, k * 6))
    for angle, length, wide in ((145, 0.72, 0.09), (38, 1.05, 0.06)):
        a = math.radians(angle)
        box(ink, (0.5 * length * math.cos(a), -0.15 + 0.5 * length * math.sin(a), 0.47), (length, wide, 0.02), 0.005, (0, 0, angle))
    rod(gold, (0, -0.15, 0.49), 0.08, 0.06, 0.02)
    rod(gold, (0, 1.58, 0.2), 0.17, 0.3, 0.04, (90, 0, 0))
    ring(gold, (0, 1.95, 0.2), 0.3, 0.06)
    for k in range(13):
        ring(gold, (0.25 + k * 0.24, 2.15 + 0.35 * math.sin(k * 0.55), 0.1), 0.13, 0.035, (0 if k % 2 else 75, 0, 20))


@scene
def real_books():
    desk()
    page = mat("#eadfc4", 0.8)
    gold = mat("#d9a441", 0.25, 1)
    for i, (colour, turn, w) in enumerate((("#6b1f1a", 4, 3.5), ("#1f4034", -9, 3.2), ("#8a5a2b", 13, 2.9))):
        z = 0.28 + i * 0.5
        leather = mat(colour, 0.45, coat=0.15, bumps=0.5, size=28)
        for dz in (-0.21, 0.21):
            box(leather, (0, 0, z + dz), (w, w * 0.7, 0.07), 0.025, (0, 0, turn))
        box(page, (0.05, 0.03, z), (w - 0.25, w * 0.7 - 0.2, 0.38), 0.01, (0, 0, turn))
        t = math.radians(turn)
        box(leather, (0.5 * w * 0.7 * math.sin(t), -0.5 * w * 0.7 * math.cos(t), z), (w, 0.1, 0.49), 0.05, (0, 0, turn))
        for dx in (-0.36, -0.3, 0.3, 0.36):
            box(gold, (dx * w * math.cos(t) + 0.5 * (w * 0.7 + 0.1) * math.sin(t), dx * w * math.sin(t) - 0.5 * (w * 0.7 + 0.1) * math.cos(t), z), (0.035, 0.02, 0.44), 0, (0, 0, turn))
    for x in (-0.62, 0.62):
        ring(gold, (x, -0.1, 1.62), 0.46, 0.04)
        rod(mat("#ffffff", 0.02, glass=1), (x, -0.1, 1.62), 0.44, 0.03, 0.01)
    tube(gold, [(-0.18, -0.1, 1.64), (0, -0.02, 1.7), (0.18, -0.1, 1.64)], 0.035)


# Cut paper
def sheets(ground):
    floor(ground, 0.9, 40)
    air("#ffffff", 0.7)
    light((-5, 5, 9), 900, 1.4, to=(0, 0, 0))
    camera((0, -0.01, 12.5), (0, 0.15, 0), 62)


def sheet(colour, points, z):
    """A flat piece of paper lying at a height."""
    n = len(points)
    return mesh([(x, y, z + dz) for dz in (0, 0.03) for x, y in points], [tuple(reversed(range(n))), tuple(range(n, 2 * n)), *((i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n))], mat(colour, 0.9), smooth=False)


def circle(r, x=0.0, y=0.0):
    return [(x + r * math.cos(2 * math.pi * k / 120), y + r * math.sin(2 * math.pi * k / 120)) for k in range(120)]


@scene
def paper_waves():
    sheets("#1a237e")
    sheet("#ff4081", circle(0.95, 0.9, 0.95), 0.1)
    for i, colour in enumerate(("#3949ab", "#5c6bc0", "#9fa8da", "#e8eaf6")):
        top = [(-4 + k * 0.1, 0.65 - i * 0.72 + 0.38 * math.sin(k * 0.1 * (1.1 + i * 0.13) + i * 1.9)) for k in range(81)]
        sheet(colour, [(-4, -4), (4, -4), *reversed(top)], 0.3 + i * 0.28)


@scene
def paper_envelope():
    sheets("#009688")
    sheet("#ffffff", [(-1.9, -1.4), (1.9, -1.4), (1.9, 1.2), (-1.9, 1.2)], 0.12)
    sheet("#fafafa", [(-1.5, -0.6), (1.5, -0.6), (1.5, 1.95), (-1.5, 1.95)], 0.28)
    for k, w in enumerate((2.2, 2.2, 1.4)):
        sheet("#b2dfdb" if k else "#ff4081", [(-1.1, 1.45 - k * 0.38), (-1.1 + w, 1.45 - k * 0.38), (-1.1 + w, 1.6 - k * 0.38), (-1.1, 1.6 - k * 0.38)], 0.32)
    sheet("#e0f2f1", [(-1.9, -1.4), (0, -0.1), (-1.9, 1.2)], 0.42)
    sheet("#e0f2f1", [(1.9, -1.4), (1.9, 1.2), (0, -0.1)], 0.42)
    sheet("#ffffff", [(-1.9, -1.4), (1.9, -1.4), (0, 0.25)], 0.58)
    sheet("#ff4081", circle(0.36, 1.75, 1.75), 0.75)


@scene
def paper_plane():
    sheets("#3f51b5")
    for x, y, s in ((-1.9, 1.3, 0.5), (1.9, -1.35, 0.62)):
        for dx, r in ((-1, 0.62), (0, 1), (1.05, 0.7)):
            sheet("#9fa8da", circle(r * s, x + dx * s, y), 0.14 + 0.05 * abs(dx))
    white, shade, fold = mat("#ffffff", 0.9), mat("#e3e6f5", 0.9), mat("#ff4081", 0.9)
    nose, tail = (1.75, 1.1, 1.0), (-1.1, -0.55, 1.0)
    for m, points in ((white, [nose, (-1.75, 0.45, 1.15), tail]), (shade, [nose, tail, (-0.75, -0.85, 0.45)]), (white, [nose, (-0.75, -0.85, 0.45), (-0.15, -1.55, 1.15)]), (fold, [nose, tail, (-0.95, -0.72, 0.5)])):
        mesh(points, [(0, 1, 2)], m, smooth=False)


# Evening light, for grain
def dusk():
    floor("#a8452f", 0.9)
    air("#5a1f2c", 0.7)
    light((-5, -2.5, 4.5), 720, 0.8, "#ffcf9a", (0, 0, 0.8))
    light((5, 2, 3), 160, 3, "#c0392b")
    camera((0, -9, 2.3), (0, 0, 1.15), 60)
    return mat("#e59a6b", 0.9), mat("#7c2a2f", 0.9), mat("#f6d8b4", 0.9)


@scene
def dusk_stairs():
    sand, wine, cream = dusk()
    for k in range(6):
        box(sand, (-0.3 + k * 0.42, 0.4, 0.17 + k * 0.17), (0.43, 1.7, 0.35 + k * 0.34), 0.015)
    ball(cream, (-1.35, -0.1, 0.5), 0.5)
    box(wine, (2.5, 1.0, 1.7), (0.7, 1.0, 3.4), 0.02)


@scene
def dusk_columns():
    sand, wine, cream = dusk()
    for x, h in ((-1.7, 1.5), (-0.55, 2.4), (0.65, 1.9)):
        rod(sand, (x, 0.3, h / 2), 0.42, h, 0.03)
    ball(wine, (-1.7, 0.3, 1.92), 0.42)
    lathe(cream, [(0, 0), (0.62, 0), (0.0, 1.3)], (1.85, -0.2, 0))
    ring(cream, (0.65, 0.3, 2.42), 0.38, 0.13, (90, 0, 20))


@scene
def dusk_fruit():
    sand, wine, cream = dusk()
    lathe(cream, [(0, 0), (0.45, 0), (0.5, 0.1), (1.25, 0.55), (1.42, 0.9), (1.34, 0.9), (1.1, 0.55), (0, 0.3)])
    for x, y, z, r in ((-0.55, -0.1, 0.95, 0.48), (0.5, -0.2, 0.95, 0.5), (0, 0.45, 1.0, 0.46), (0.02, 0.0, 1.62, 0.45)):
        ball(mat("#d9662f", 0.75, bumps=0.15, size=14), (x, y, z), r)
    slab(wine, [(0, 0), (0.35, 0.2), (0.75, 0.1), (0.4, -0.12)], 0.04, (0.05, -0.1, 2.06), 0.01)


# For the sky of vaporwave and the first computer worlds
@scene
def marble_column():
    air("#ffd9f6", 0.6)
    light((-4, -5, 5), 520, 2, "#ffe3fb")
    light((5, -2, 2), 340, 2, "#7fd8ff")
    m = mat("#f3ecf7", 0.35, coat=0.3, bumps=0.1, size=3)
    flutes = 20
    points, rows = [], 30
    for j in range(rows + 1):
        z = -1.7 + 3.1 * j / rows
        for k in range(flutes * 8):
            a = 2 * math.pi * k / (flutes * 8)
            r = 0.66 - 0.05 * j / rows - 0.055 * abs(math.sin(a * flutes / 2)) ** 0.6
            points.append((r * math.cos(a), r * math.sin(a), z))
    n = flutes * 8
    mesh(points, [(j * n + k, j * n + (k + 1) % n, (j + 1) * n + (k + 1) % n, (j + 1) * n + k) for j in range(rows) for k in range(n)], m)
    for z, r, h in ((-1.78, 0.78, 0.2), (1.46, 0.66, 0.12)):
        rod(m, (0, 0, z), r, h, 0.05)
    box(m, (0, 0, -2.02), (1.75, 1.75, 0.3), 0.04)
    box(m, (0, 0, 2.02), (1.9, 1.5, 0.2), 0.04)
    for side in (1, -1):
        for depth in (-0.62, 0.62):
            tube(m, [(side * (0.72 + (0.34 - t * 0.02) * math.cos(t * 0.55) * 1), depth, 1.62 + (0.34 - t * 0.02) * math.sin(t * 0.55)) for t in range(0, 15)], 0.06)
        rod(m, (side * 0.72, 0, 1.62), 0.28, 1.2, 0.03, (90, 0, 0))
    camera((-2.6, -12, 1.0), (0, 0, 0), 60)


@scene
def old_computer():
    air("#ffe6fb", 0.7)
    light((-4, -5, 5), 480, 2)
    light((5, -2, 2), 260, 2, "#7fd8ff")
    shell, dark = mat("#e6dcc8", 0.5, bumps=0.05), mat("#3a3348", 0.4)
    box(shell, (0, 0, 0.55), (2.5, 1.9, 2.0), 0.16)
    box(dark, (0, -0.93, 0.68), (2.1, 0.12, 1.55), 0.1)
    screen = mat("#ff5fd0", 0.3, glow=1.2)
    nodes, links = screen.node_tree.nodes, screen.node_tree.links
    place, part, ramp = nodes.new("ShaderNodeTexCoord"), nodes.new("ShaderNodeSeparateXYZ"), nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color, ramp.color_ramp.elements[1].color = rgb("#27e0f0"), rgb("#ff4fc4")
    links.new(place.outputs["Generated"], part.inputs[0])
    links.new(part.outputs[2], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], nodes["Principled BSDF"].inputs["Emission Color"])
    box(screen, (0, -0.99, 0.68), (1.8, 0.05, 1.26), 0.06)
    ball(mat("#ffe98a", 0.5, glow=1.3), (0, -1.0, 0.72), 0.36, (1, 0.08, 1))
    box(shell, (0, -0.05, -0.68), (2.9, 2.1, 0.5), 0.09)
    for k in range(2):
        box(dark, (0.72, -1.1, -0.58 - k * 0.19), (0.95, 0.05, 0.07), 0.01)
    box(shell, (0, -1.95, -0.86), (2.7, 1.0, 0.16), 0.06, (6, 0, 0))
    for i in range(44):
        box(mat("#f4eedf", 0.5), (-1.15 + i % 11 * 0.23, -1.62 - i // 11 * 0.21, -0.74 - i // 11 * 0.02), (0.19, 0.17, 0.09), 0.03, (6, 0, 0))
    camera((-2.6, -9.5, 2.6), (0, -0.3, 0.1), 60)


@scene
def first_spheres():
    """What everyone rendered first: mirror balls over a chessboard."""
    bpy.context.scene.render.film_transparent = False
    board = mat("#ffffff", 0.06)
    nodes, links = board.node_tree.nodes, board.node_tree.links
    check, place = nodes.new("ShaderNodeTexChecker"), nodes.new("ShaderNodeTexCoord")
    check.inputs["Scale"].default_value = 1
    check.inputs["Color1"].default_value, check.inputs["Color2"].default_value = rgb("#f3ecff"), rgb("#3a1f8a")
    links.new(place.outputs["Object"], check.inputs["Vector"])
    links.new(check.outputs["Color"], nodes["Principled BSDF"].inputs["Base Color"])
    mesh([(-60, -12, 0), (60, -12, 0), (60, 90, 0), (-60, 90, 0)], [(0, 1, 2, 3)], board)
    world = bpy.context.scene.world.node_tree
    place, part, ramp = (world.nodes.new(f"ShaderNode{n}") for n in ("TexCoord", "SeparateXYZ", "ValToRGB"))
    for e, (at, colour) in zip(ramp.color_ramp.elements, ((0.0, "#ffb27a"), (0.55, "#3b1d9c"))):
        e.position, e.color = at, rgb(colour)
    world.links.new(place.outputs["Generated"], part.inputs[0])
    world.links.new(part.outputs[2], ramp.inputs["Fac"])
    world.links.new(ramp.outputs["Color"], world.nodes["Background"].inputs[0])
    light((-5, -5, 8), 900, 0.4)
    ball(mat("#ffffff", 0.0, 1), (0, 0.4, 1.5), 1.5)
    ball(mat("#ffd24a", 0.02, 1), (-2.2, -0.9, 0.65), 0.65)
    ball(mat("#ffffff", 0.0, glass=1), (1.75, -1.5, 0.55), 0.55)
    lathe(mat("#18c9b0", 0.1, coat=1), [(0, 0), (0.8, 0), (0, 1.9)], (2.9, 1.6, 0))
    ring(mat("#ff4a6e", 0.1, coat=1), (-3.0, 2.2, 1.9), 0.75, 0.24, (70, 20, 0))
    camera((0, -8.5, 2.1), (0, 0, 1.35), 46)


# The same four families, for the first three pictures and the wide one
@scene
def clay_cactus():
    toys("#ffe3a8")
    green, pink = clay("#5fcf9a"), clay("#ff9fb0")
    lathe(clay("#ff8f6b"), [(0, 0), (0.55, 0), (0.74, 0.78), (0.86, 0.8), (0.86, 1.0), (0.72, 1.02), (0, 0.9)])
    tube(green, [(0, 0, 0.8), (0, 0, 1.4), (0, 0, 2.0), (0, 0, 2.45)], 0.46, [1, 1.05, 1.05, 1])
    ball(green, (0, 0, 2.45), 0.46)
    for side, z in ((1, 1.45), (-1, 1.7)):
        tube(green, [(0, 0, z), (side * 0.6, 0, z - 0.02), (side * 0.9, 0, z + 0.06), (side * 0.92, 0, z + 0.6)], 0.22)
        ball(green, (side * 0.92, 0, z + 0.6), 0.22)
    for a in range(5):
        t = a * 2 * math.pi / 5
        ball(pink, (0.17 * math.cos(t), 0.17 * math.sin(t) - 0.05, 2.95), 0.15)
    for x in (-0.16, 0.16):
        ball(mat("#3b3556", 0.3), (x, -0.43, 1.95), 0.05)
    camera((0, -10.5, 2.8), (0, 0, 1.45), 62)
    tube(mat("#3b3556", 0.3), [(-0.1, -0.47, 1.78), (-0.04, -0.49, 1.73), (0.04, -0.49, 1.73), (0.1, -0.47, 1.78)], 0.022)


@scene
def clay_icecream():
    toys("#ffc9dc")
    lathe(clay("#f0b36b"), [(0, 0.1), (0.1, 0.12), (0.72, 1.55), (0.78, 1.62), (0, 1.5)])
    for x, y, z, r, c in ((-0.36, 0, 1.85, 0.56, "#ff9fb8"), (0.38, 0, 1.88, 0.56, "#fff3df"), (0.0, 0, 2.55, 0.56, "#8fd8c4")):
        ball(clay(c), (x, y, z), r)
    ball(clay("#e8475b"), (0, -0.05, 3.2), 0.2)
    r = random.Random(3)
    for _ in range(26):
        a, u = r.uniform(math.pi, 2 * math.pi), r.uniform(0.1, 1.2)
        rod(clay(r.choice(("#7fb2ff", "#ffc95c", "#ff8f86", "#ffffff"))), (0.56 * math.cos(u) * math.cos(a), 0.56 * math.cos(u) * math.sin(a), 2.55 + 0.56 * math.sin(u)), 0.03, 0.14, 0.012, (r.uniform(0, 90), r.uniform(0, 90), 0))
    light((0, -6, 1), 60, 3)
    camera((0, -11.5, 2.9), (0, 0, 1.72), 62)


@scene
def clay_cloud():
    toys("#bcd6ff")
    ball(clay("#ffd25c"), (0.85, 0.7, 2.25), 0.72)
    for k in range(10):
        t = k * math.pi / 5
        ball(clay("#ffb35c"), (0.85 + 1.0 * math.cos(t), 0.75, 2.25 + 1.0 * math.sin(t)), 0.13)
    for x, y, z, r in ((-1.1, 0, 1.25, 0.56), (-0.35, 0, 1.6, 0.78), (0.55, 0, 1.4, 0.68), (1.15, 0, 1.15, 0.46), (0, -0.1, 1.05, 0.6), (-0.6, -0.1, 1.02, 0.5), (0.62, -0.1, 1.02, 0.5)):
        ball(clay("#ffffff"), (x, y, z), r)
    for x in (-0.9, -0.2, 0.5):
        lathe(clay("#5f9bff"), [(0, 0), (0.13, 0.06), (0.14, 0.18), (0.05, 0.36), (0, 0.44)], (x, -0.2, 0.06 + 0.12 * (x > -0.5)))


@scene
def clay_wide():
    toys("#cfe3ff")
    bpy.context.scene.render.resolution_x, bpy.context.scene.render.resolution_y = 1500, 620
    for x, y, r, c in ((-4.6, 2.2, 1.9, "#a8ecc8"), (-1.6, 2.6, 1.6, "#8fe0b8"), (3.0, 2.4, 2.1, "#a8ecc8"), (5.6, 2.0, 1.5, "#8fe0b8")):
        ball(clay(c), (x, y, -0.2), r, (1.5, 0.6, 0.85))
    lathe(clay("#ff8f86"), [(0, 1.35), (0.28, 1.35), (0.55, 1.7), (0.92, 2.3), (0.8, 2.95), (0, 3.25)])
    for a in range(0, 360, 60):
        t = math.radians(a + 90)
        ball(clay("#fff3df"), (0.45 * math.cos(t), 0.45 * math.sin(t), 2.4), 0.53, (0.5, 1, 1.52), (0, 0, a + 90 + 90))
    for side in (-0.2, 0.2):
        tube(clay("#b98a62"), [(side, -0.1, 0.95), (side * 1.3, -0.1, 1.5)], 0.03, smooth=False)
    box(clay("#d99a5c"), (0, 0, 0.8), (0.56, 0.5, 0.42), 0.12)
    for x, z, k in ((-3.1, 2.6, 0.5), (3.3, 2.9, 0.42), (-4.9, 3.1, 0.34)):
        for dx, r in ((-0.9, 0.7), (0, 1), (0.9, 0.75)):
            ball(clay("#ffffff"), (x + dx * k, 0.5, z), r * k)
    for x, h in ((-2.5, 0.9), (-2.0, 0.65), (2.2, 0.8), (4.2, 0.95)):
        rod(clay("#b98a62"), (x, 0.2, h * 0.25), 0.07, h * 0.5)
        lathe(clay("#4fc28c"), [(0, h * 0.4), (h * 0.36, h * 0.45), (0.0, h * 1.35)], (x, 0.2, 0))
    camera((0, -12, 2.5), (0, 0, 1.75), 48)


@scene
def glass_chart():
    neon_room("#ff1f8f", "#8b2bff", "#1f6bff")
    ball(mat("#ff5fb0", 0.25, coat=1), (-1.5, 1.2, 2.1), 0.8)
    ball(mat("#27d6c3", 0.25, coat=1), (1.6, 1.0, 0.1), 0.62)
    box(frost(rough=0.24), (0, 0, 1.05), (3.0, 0.24, 2.1), 0.12)
    for k, h in enumerate((0.55, 0.95, 0.75, 1.3, 1.1)):
        box(mat("#ffffff", 0.3, glow=0.35), (-0.92 + k * 0.46, -0.2, 0.3 + h / 2), (0.26, 0.14, h), 0.06)


@scene
def glass_card():
    neon_room("#0aa6a0", "#1670ff", "#7a1fff")
    ball(mat("#ff2f9a", 0.25, coat=1), (-1.5, 1.3, 1.9), 0.85)
    ball(mat("#ffb13c", 0.25, coat=1), (1.6, 1.1, 0.2), 0.66)
    back = box(frost("#cfe6ff", 0.22), (0.25, 0.5, 1.3), (2.9, 0.1, 1.8), 0.045, (0, 10, 0))
    box(frost(rough=0.22), (-0.1, -0.1, 0.85), (2.9, 0.1, 1.8), 0.045, (0, -7, 0))
    shine = mat("#ffffff", 0.3, glow=0.5)
    box(mat("#ffc94a", 0.25, 1), (-1.0, -0.2, 1.1), (0.42, 0.06, 0.32), 0.03, (0, -7, 0))
    for k in range(4):
        box(shine, (-0.98 + k * 0.5, -0.2, 0.52 + k * 0.061), (0.36, 0.04, 0.08), 0.015, (0, -7, 0))
    ring(shine, (0.85, -0.2, 1.36), 0.17, 0.045, (90, 0, 0))


@scene
def glass_play():
    neon_room("#5b2bff", "#c02bff", "#ff5a3c")
    ball(mat("#27d6c3", 0.25, coat=1), (1.35, 1.1, 1.95), 0.66)
    ball(mat("#3a8bff", 0.25, coat=1), (-1.5, 1.2, 0.3), 0.8)
    box(frost(rough=0.24), (0, 0, 1.0), (2.1, 0.5, 2.1), 0.48)
    play = slab(mat("#ffffff", 0.25, glow=0.45), [(-0.32, -0.46), (0.52, 0), (-0.32, 0.46)], 0.2, (0, -0.32, 1.0), 0.08)
    for x, z, r in ((1.75, 0.2, 0.26), (-1.8, 2.1, 0.2)):
        ball(frost(rough=0.08), (x, -0.4, z), r)


@scene
def glass_wide():
    neon_room("#ff1f8f", "#7a2bff", "#0a8bff")
    bpy.context.scene.render.resolution_x, bpy.context.scene.render.resolution_y = 1500, 620
    for x, y, z, r, c in ((-3.1, 1.3, 1.7, 0.95, "#ff5fb0"), (-0.9, 1.6, 0.1, 0.6, "#ffb13c"), (1.2, 1.4, 2.1, 0.75, "#27d6c3"), (3.5, 1.2, 0.5, 0.9, "#5b5bff")):
        ball(mat(c, 0.25, coat=1), (x, y, z), r)
    shine = mat("#ffffff", 0.3, glow=0.45)
    box(frost(rough=0.22), (-2.3, 0, 0.95), (2.3, 0.2, 1.7), 0.1, (0, -6, 0))
    box(frost(rough=0.22), (0.25, -0.3, 1.0), (2.1, 0.22, 2.1), 0.11)
    box(frost(rough=0.22), (2.75, 0, 1.0), (2.2, 0.2, 1.6), 0.1, (0, 6, 0))
    for k in range(3):
        box(shine, (-2.4 + 0.15 * (k > 1), -0.18, 1.35 - k * 0.32), (1.5 - 0.5 * (k > 1), 0.05, 0.1), 0.02, (0, -6, 0))
    ring(shine, (0.25, -0.46, 1.05), 0.6, 0.09, (90, 0, 0))
    for k, h in enumerate((0.45, 0.8, 0.6, 1.05)):
        box(shine, (2.15 + k * 0.4, -0.18, 0.45 + h / 2 - k * 0.04), (0.22, 0.1, h), 0.05, (0, 6, 0))
    camera((0, -10.5, 1.3), (0, 0, 1.0), 62)


@scene
def real_meter():
    desk()
    steel, black, cream = mat("#d6d7da", 0.25, 1, bumps=0.06, size=60), mat("#121110", 0.35, coat=0.4), mat("#ffedbd", 0.6, glow=0.25)
    box(steel, (0, 0, 0.25), (4.1, 3.0, 0.5), 0.12)
    box(black, (0, 0.42, 0.5), (3.1, 1.75, 0.16), 0.06)
    box(cream, (0, 0.42, 0.57), (2.85, 1.5, 0.06), 0.02)
    ink, red = mat("#1c1612", 0.5), mat("#c8281c", 0.5)
    at = lambda a, r: (r * math.cos(math.radians(a)), -0.25 + r * math.sin(math.radians(a)), 0.61)
    for k in range(13):
        a = 145 - k * 9.2
        box(red if k > 9 else ink, at(a, 1.05), (0.18 if k % 3 == 0 else 0.1, 0.025, 0.01), 0, (0, 0, a))
    tube(ink, [at(a, 0.94) for a in range(145, 60, -5)], 0.012)
    tube(red, [at(a, 0.94) for a in range(62, 33, -4)], 0.022)
    box(ink, at(74, 0.56), (1.0, 0.025, 0.012), 0, (0, 0, 74))
    rod(black, (0, -0.28, 0.62), 0.16, 0.1, 0.03)
    for x in (-1.2, 0, 1.2):
        rod(black, (x, -0.98, 0.66), 0.29, 0.34, 0.05)
        rod(steel, (x, -0.98, 0.84), 0.22, 0.03, 0.01)
        box(cream, (x, -0.86, 0.86), (0.04, 0.16, 0.02), 0)
    for x in (-1.87, 1.87):
        for y in (-1.32, 1.32):
            rod(steel, (x, y, 0.51), 0.08, 0.05, 0.02)
            box(black, (x, y, 0.535), (0.12, 0.02, 0.01), 0, (0, 0, 40 * x))


@scene
def real_notebook():
    desk()
    leather, page, gold = mat("#7a3b1c", 0.5, bumps=0.5, size=26), mat("#f4ead0", 0.85), mat("#d9a441", 0.2, 1)
    box(leather, (-0.25, 0, 0.1), (4.4, 3.0, 0.14), 0.05, (0, 0, 7))
    for side in (-1, 1):
        t = math.radians(7)
        box(page, (-0.25 + side * 1.06 * math.cos(t), side * 1.06 * math.sin(t), 0.24), (2.05, 2.75, 0.2), 0.04, (0, side * -2, 7))
        for k in range(9):
            y = 1.05 - k * 0.26
            box(mat("#a9bccb", 0.8), (-0.25 + side * 1.06 * math.cos(t) - y * math.sin(t), side * 1.06 * math.sin(t) + y * math.cos(t), 0.345 + 0.0), (1.75, 0.012, 0.006), 0, (0, side * -2, 7))
    ink = mat("#1d3c8a", 0.5)
    r = random.Random(6)
    for k in range(5):
        y = 1.1 - k * 0.26
        points = [(-1.28 - 0.8 + i * 0.075, y - 0.13 + r.uniform(-0.06, 0.09), 0.37) for i in range(int(22 - 4 * (k % 3)))]
        tube(ink, points, 0.012)
    a = math.radians(38)
    place = lambda d, z=0.5: (1.25 + d * math.cos(a), -0.35 + d * math.sin(a), z)
    rod(mat("#16161a", 0.12, coat=1), place(0), 0.13, 2.1, 0.05, (0, 90, 38))
    for d in (-0.95, -0.15, 0.95):
        rod(gold, place(d), 0.137, 0.07, 0.01, (0, 90, 38))
    rod(gold, place(-1.28), 0.02, 0.5, 0, (0, 90, 38), top=0.11)
    box(gold, place(0.52, 0.66), (0.85, 0.05, 0.03), 0.01, (0, 0, 38))
    tube(mat("#a51f1f", 0.6), [(-0.3, 1.4, 0.36), (-0.22, 0.2, 0.37), (-0.1, -1.3, 0.36), (-0.05, -1.75, 0.1), (0.1, -2.1, 0.05)], 0.035)


@scene
def real_camera():
    desk()
    leather, steel, black = mat("#141212", 0.6, bumps=0.7, size=30), mat("#d9dadd", 0.2, 1), mat("#0b0b0c", 0.25, coat=0.6)
    box(leather, (0, 0.1, 0.75), (3.3, 0.95, 1.35), 0.2)
    box(steel, (0, 0.1, 1.5), (3.3, 0.95, 0.3), 0.1)
    box(steel, (0, 0.1, 0.08), (3.3, 0.95, 0.16), 0.05)
    box(steel, (0, 0.05, 1.78), (1.0, 0.8, 0.42), 0.14)
    for z, r, h, m in ((-0.5, 0.78, 0.3, steel), (-0.75, 0.7, 0.35, black), (-0.98, 0.66, 0.2, steel), (-1.1, 0.58, 0.1, black)):
        rod(m, (0, z, 0.78), r, h, 0.04, (90, 0, 0))
    ball(mat("#2b2f6e", 0.0, coat=1), (0, -1.0, 0.78), 0.44, (1, 0.45, 1))
    rod(steel, (1.15, 0.1, 1.74), 0.3, 0.2, 0.04)
    rod(steel, (-1.15, 0.1, 1.72), 0.24, 0.16, 0.03)
    rod(steel, (0.75, 0.0, 1.72), 0.1, 0.16, 0.02)
    for x in (-1.05, 1.05):
        box(black, (x, -0.38, 1.5), (0.5, 0.08, 0.18), 0.03)
    camera((-1.9, -7.6, 4.0), (0, 0, 0.85), 60)


@scene
def real_wide():
    desk()
    bpy.context.scene.render.resolution_x, bpy.context.scene.render.resolution_y = 1500, 620
    steel, black, cream = mat("#d6d7da", 0.25, 1, bumps=0.06, size=60), mat("#121110", 0.45, coat=0.3), mat("#ffedbd", 0.6, glow=0.3)
    box(wood("#6a3415", "#b06a34"), (0, 0, 0.35), (8.4, 3.0, 0.7), 0.16)
    box(steel, (0, 0, 0.7), (7.9, 2.55, 0.1), 0.04)
    for side in (-1, 1):
        rod(steel, (side * 2.8, 0, 0.77), 1.08, 0.08, 0.03)
        rod(black, (side * 2.8, 0, 0.8), 1.0, 0.07, 0.02)
        for i in range(-7, 8):
            for j in range(-7, 8):
                if math.hypot(i, j) < 7.2:
                    rod(mat("#2e2c2a", 0.3, 0.8) if (i + j) % 2 else steel, (side * 2.8 + i * 0.125, j * 0.125, 0.84), 0.033, 0.02, 0, sides=12)
    box(black, (0, 0.5, 0.76), (2.7, 1.0, 0.08), 0.03)
    box(cream, (0, 0.5, 0.79), (2.55, 0.86, 0.05), 0.01)
    for k in range(21):
        box(mat("#2a1c10", 0.5), (-1.1 + k * 0.11, 0.62, 0.82), (0.016, 0.3 if k % 5 == 0 else 0.16, 0.01), 0)
    box(mat("#c8281c", 0.4), (0.36, 0.5, 0.83), (0.03, 0.84, 0.02), 0)
    for x in (-1.0, 0, 1.0):
        rod(steel, (x, -0.65, 0.9), 0.33, 0.34, 0.05)
        rod(black, (x, -0.65, 1.08), 0.25, 0.02, 0.005)
        box(cream, (x, -0.5, 1.1), (0.04, 0.17, 0.02), 0)
    camera((0, -7.6, 10.2), (0, -0.05, 0.3), 52)


@scene
def dusk_ball():
    sand, wine, cream = dusk()
    ball(sand, (0, 0, 1.25), 1.25)
    ball(cream, (1.75, -0.7, 0.35), 0.35)
    ball(wine, (-1.9, 0.5, 0.55), 0.55)


@scene
def dusk_vase():
    sand, wine, cream = dusk()
    lathe(cream, [(0, 0), (0.5, 0), (0.86, 0.5), (0.9, 1.0), (0.5, 1.55), (0.26, 1.85), (0.3, 2.15), (0.38, 2.2), (0.3, 2.2), (0.18, 1.9)])
    for x, y, z in ((0.55, 0.1, 3.0), (-0.35, 0.1, 3.25), (0.12, 0, 2.95)):
        tube(wine, [(0, 0, 2.0), (x * 0.3, y, 2.4), (x, y, z)], 0.025)
        ball(sand, (x, y, z), 0.17, (0.8, 0.8, 1.2))
    lathe(sand, [(0, 0), (0.5, 0), (0.55, 0.3), (0.5, 0.62), (0.44, 0.6), (0.4, 0.2)], (1.6, -0.4, 0))
    camera((0, -11.5, 2.8), (0, 0, 1.6), 60)


@scene
def dusk_arch():
    sand, wine, cream = dusk()
    for r, y, m in ((1.55, 0.9, wine), (1.15, 0.5, sand), (0.75, 0.1, cream)):
        tube(m, [(-r, y, 0), (-r, y, 1.1), *((r * math.cos(math.radians(a)), y, 1.1 + r * math.sin(math.radians(a))) for a in range(180, -1, -10)), (r, y, 0)], 0.19, smooth=False)
    ball(sand, (0, -0.5, 0.36), 0.36)


@scene
def dusk_wide():
    bpy.context.scene.render.resolution_x, bpy.context.scene.render.resolution_y = 1500, 620
    sand, wine, cream = dusk()
    ball(mat("#ffd9a6", 0.8, glow=0.9), (1.4, 3.2, 2.0), 1.25)
    for y, h, c, seed in ((2.4, 1.15, "#b9512f", 1), (1.2, 0.8, "#8c3330", 5), (0.0, 0.45, "#5f2029", 9)):
        r = random.Random(seed)
        a, b, c1, c2 = (r.uniform(0, 6) for _ in range(4))
        top = [(x * 0.1, h + 0.3 * math.sin(x * 0.07 + a) + 0.14 * math.sin(x * 0.17 + b)) for x in range(-90, 91)]
        slab(mat(c, 0.95), [(-9, -1), (9, -1), *reversed(top)], 0.9, (0, y, 0), 0.18)
    camera((0, -9.5, 1.7), (0, 0, 1.45), 50)


def render(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.world = bpy.data.worlds.new("w")
    s.world.use_nodes = True
    s.render.engine = "CYCLES"
    s.cycles.device, s.cycles.samples, s.cycles.use_denoising = "GPU", 96, True
    s.cycles.denoiser = "OPTIX"
    s.render.resolution_x, s.render.resolution_y = 1050, 750
    s.view_settings.view_transform = "Standard"
    s.render.film_transparent = True
    SCENES[name]()
    s.render.image_settings.file_format, s.render.image_settings.color_mode, s.render.image_settings.quality = "WEBP", "RGBA", 88
    s.render.filepath = str(OUT / f"{name}.webp")
    bpy.ops.render.render(write_still=True)


bpy.ops.wm.read_factory_settings(use_empty=True)
import addon_utils

addon_utils.enable("cycles", default_set=True)
gpu = bpy.context.preferences.addons["cycles"].preferences
gpu.compute_device_type = "OPTIX"
gpu.get_devices()
for device in gpu.devices:
    device.use = device.type == "OPTIX"
OUT.mkdir(parents=True, exist_ok=True)
for name in sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []:
    render(name)
if sys.argv[-1] == "--" or "--" not in sys.argv:
    for name in SCENES:
        render(name)
