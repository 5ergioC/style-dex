"""Art for the seapunk sample and emblem: the blog of a night lifeguard who has never seen the sea.

Two steps, both run from web/ (<work> is any scratch folder, kept out of the repo):

    blender -b --factory-startup --python scripts/art/seapunk.py -- <work> [piece ...]
    python scripts/art/seapunk.py <work>

The first renders the 3D pieces to <work>/raw. The second needs Pillow and numpy, reads <work>/src
(prosobranchia.jpg, a plate of Haeckel's "Kunstformen der Natur", and lanes.jpg, a CC0 photo from StockSnap), makes the water and
the fractals, cuts everything out with hard GIF-like edges and writes public/sample-img and emblems/src/img.
"""
import math
import random
import sys
from pathlib import Path

try:
    import bpy
except ImportError:
    bpy = None

WEB = Path(__file__).resolve().parents[2]


# =============================================== Blender: the 3D pieces ===============================================


def hex_linear(color):
    values = [int(color[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in values) + (1.0,)


def ramp_node(nodes, stops, interpolation="LINEAR"):
    node = nodes.new("ShaderNodeValToRGB")
    ramp = node.color_ramp
    ramp.interpolation = interpolation
    while len(ramp.elements) < len(stops):
        ramp.elements.new(0.5)
    for element, (position, color) in zip(ramp.elements, stops):
        element.position = position
        element.color = hex_linear(color)
    return node


def reset(width, height, samples=96, transparent=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "OPTIX"
    prefs.get_devices()
    for device in prefs.devices:
        device.use = device.type == "OPTIX"
    scene.cycles.device = "GPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.film_transparent = transparent
    scene.render.resolution_x, scene.render.resolution_y = width, height
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "Standard"
    scene.world = bpy.data.worlds.new("pool hall")
    return scene


CHROME_SKY = [
    (0.00, "#06283a"), (0.20, "#0b7f93"), (0.34, "#7fe9e4"), (0.40, "#ffffff"), (0.44, "#0b4f6c"), (0.52, "#19b5c9"),
    (0.62, "#c9fff8"), (0.70, "#8a6cf0"), (0.80, "#3b2a9c"), (0.86, "#ff4fd0"), (0.90, "#bff7ff"), (1.00, "#1a7fae"),
]


def world_bands(stops=CHROME_SKY, strength=1.0, twist=0.55):
    """Bent colour bands all round: what every chrome and glossy piece reflects."""
    world = bpy.context.scene.world
    world.use_nodes = True
    nodes, links = world.node_tree.nodes, world.node_tree.links
    nodes.clear()
    coords = nodes.new("ShaderNodeTexCoord")
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 1.7
    noise.inputs["Detail"].default_value = 1.5
    split = nodes.new("ShaderNodeSeparateXYZ")
    links.new(coords.outputs["Generated"], noise.inputs["Vector"])
    links.new(coords.outputs["Generated"], split.inputs[0])
    height = nodes.new("ShaderNodeMapRange")
    height.inputs["From Min"].default_value, height.inputs["From Max"].default_value = -1, 1
    links.new(split.outputs["Z"], height.inputs["Value"])
    bend = nodes.new("ShaderNodeMath")
    bend.operation = "MULTIPLY_ADD"
    links.new(noise.outputs[0], bend.inputs[0])
    bend.inputs[1].default_value = twist
    shift = nodes.new("ShaderNodeMath")
    shift.operation = "SUBTRACT"
    links.new(height.outputs[0], shift.inputs[0])
    shift.inputs[1].default_value = twist / 2
    links.new(shift.outputs[0], bend.inputs[2])
    ramp = ramp_node(nodes, stops)
    links.new(bend.outputs[0], ramp.inputs[0])
    background = nodes.new("ShaderNodeBackground")
    background.inputs["Strength"].default_value = strength
    links.new(ramp.outputs[0], background.inputs["Color"])
    links.new(background.outputs[0], nodes.new("ShaderNodeOutputWorld").inputs[0])


def principled(name, color, metallic=0.0, roughness=0.2, coat=0.0, **extra):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    shader = next(n for n in material.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    shader.inputs["Base Color"].default_value = hex_linear(color)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Coat Weight"].default_value = coat
    shader.inputs["Coat Roughness"].default_value = 0.04
    for key, value in extra.items():
        shader.inputs[key.replace("_", " ")].default_value = value
    return material, shader


def iridescent(name, stops, attribute=None, metallic=0.35, roughness=0.22, strength=0.75, coat=0.8):
    """Colour that turns with the angle; `attribute` names a vertex colour kept under the shimmer."""
    material, shader = principled(name, "#19b5c9", metallic, roughness, coat)
    nodes, links = material.node_tree.nodes, material.node_tree.links
    facing = nodes.new("ShaderNodeLayerWeight")
    facing.inputs["Blend"].default_value = 0.45
    ramp = ramp_node(nodes, stops)
    links.new(facing.outputs["Facing"], ramp.inputs[0])
    if attribute:
        paint = nodes.new("ShaderNodeVertexColor")
        paint.layer_name = attribute
        mix = nodes.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        mix.inputs["Factor"].default_value = strength
        links.new(paint.outputs["Color"], mix.inputs["A"])
        links.new(ramp.outputs[0], mix.inputs["B"])
        links.new(mix.outputs["Result"], shader.inputs["Base Color"])
    else:
        links.new(ramp.outputs[0], shader.inputs["Base Color"])
    return material


def chrome(name="chrome", tint="#ffffff", roughness=0.03):
    return principled(name, tint, 1.0, roughness)[0]


def mesh_object(name, vertices, faces, material=None, smooth=False, colors=None):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    if colors:
        layer = mesh.color_attributes.new("paint", "FLOAT_COLOR", "POINT")
        for i, color in enumerate(colors):
            layer.data[i].color = color
    mesh.polygons.foreach_set("use_smooth", [smooth] * len(mesh.polygons))
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if material:
        mesh.materials.append(material)
    return obj


def primitive(kind, material, smooth=True, **options):
    getattr(bpy.ops.mesh, f"primitive_{kind}_add")(**options)
    obj = bpy.context.object
    obj.data.materials.append(material)
    obj.data.polygons.foreach_set("use_smooth", [smooth] * len(obj.data.polygons))
    return obj


def tube(points, radius, material, cyclic=False, resolution=8, radii=None):
    curve = bpy.data.curves.new("tube", "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = radius
    curve.bevel_resolution = resolution
    curve.use_fill_caps = True
    spline = curve.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for i, point in enumerate(points):
        spline.points[i].co = (*point, 1)
        spline.points[i].radius = radii[i] if radii else 1
    spline.use_cyclic_u = cyclic
    spline.use_smooth = True
    obj = bpy.data.objects.new("tube", curve)
    bpy.context.collection.objects.link(obj)
    curve.materials.append(material)
    return obj


def bevel(obj, width, segments=2):
    modifier = obj.modifiers.new("bevel", "BEVEL")
    modifier.width, modifier.segments = width, segments
    return obj


def group(objects, location=(0, 0, 0), rotation=(0, 0, 0), scale=1.0):
    empty = bpy.data.objects.new("group", None)
    bpy.context.collection.objects.link(empty)
    for obj in objects:
        if obj.parent is None:
            obj.parent = empty
    empty.location, empty.rotation_euler, empty.scale = location, rotation, (scale,) * 3
    return empty


def look(eye, target, lens=50, ortho=None):
    from mathutils import Vector

    data = bpy.data.cameras.new("camera")
    data.lens = lens
    if ortho:
        data.type, data.ortho_scale = "ORTHO", ortho
    camera = bpy.data.objects.new("camera", data)
    bpy.context.collection.objects.link(camera)
    camera.location = eye
    camera.rotation_euler = (Vector(target) - Vector(eye)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = camera


def look_and_fit(eye, target, margin=1.05):
    """Flat camera from `eye`, zoomed and shifted so everything in the scene just fits."""
    from mathutils import Vector

    look(eye, target, ortho=1)
    camera, scene = bpy.context.scene.camera, bpy.context.scene
    graph = bpy.context.evaluated_depsgraph_get()
    graph.update()
    placed = camera.evaluated_get(graph).matrix_world.copy()
    to_camera = placed.inverted()
    points = []
    for obj in scene.objects:
        if obj.type in {"MESH", "CURVE"}:
            solid = obj.evaluated_get(graph)
            points += [to_camera @ (solid.matrix_world @ v.co) for v in solid.to_mesh().vertices]
            solid.to_mesh_clear()
    left, right = min(p.x for p in points), max(p.x for p in points)
    low, high = min(p.y for p in points), max(p.y for p in points)
    width, height = scene.render.resolution_x, scene.render.resolution_y
    longest = max(width, height)
    camera.data.ortho_scale = margin * max((right - left) * longest / width, (high - low) * longest / height)
    camera.location = placed @ Vector(((left + right) / 2, (low + high) / 2, 0))


def lamp(kind, location, energy, color="#ffffff", size=0.2, target=(0, 0, 0)):
    from mathutils import Vector

    data = bpy.data.lights.new("lamp", kind)
    data.energy = energy
    data.color = hex_linear(color)[:3]
    if kind == "AREA":
        data.size = size
    elif kind == "SUN":
        data.angle = size
    else:
        data.shadow_soft_size = size
    obj = bpy.data.objects.new("lamp", data)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (Vector(target) - Vector(location)).to_track_quat("-Z", "Y").to_euler()


def studio():
    """The hard key and coloured fills of a first try at 3D."""
    lamp("SUN", (-3, -5, 7), 3.2, size=0.03)
    lamp("AREA", (5, -2, 1), 260, "#ff5fd2", 2)
    lamp("AREA", (-5, -1, -3), 240, "#4ff0e8", 3)


# --- Dolphin: rings lofted along a bent spine, fins as separate thin wedges ------------------------------------------

# distance from the snout, half height above and below the spine, half width
BODY = [
    (0.00, 0.012, 0.012, 0.012), (0.03, 0.034, 0.032, 0.040), (0.12, 0.044, 0.042, 0.056), (0.24, 0.054, 0.058, 0.070),
    (0.32, 0.072, 0.080, 0.096), (0.38, 0.150, 0.100, 0.136), (0.46, 0.200, 0.125, 0.172), (0.60, 0.228, 0.168, 0.206),
    (0.80, 0.258, 0.226, 0.238), (1.05, 0.276, 0.256, 0.250), (1.32, 0.258, 0.246, 0.226), (1.58, 0.206, 0.200, 0.172),
    (1.84, 0.148, 0.146, 0.110), (2.08, 0.100, 0.100, 0.062), (2.28, 0.066, 0.064, 0.036), (2.40, 0.046, 0.044, 0.028),
]


class Spine:
    """Curve in the xz plane: x runs from snout to tail, `bend(s)` is its slope angle at distance s."""

    def __init__(self, bend, step=0.01):
        self.step, self.samples = step, []
        x = z = 0.0
        for i in range(int(3.0 / step) + 1):
            angle = bend(i * step)
            self.samples.append((x, z, angle))
            x += math.cos(angle) * step
            z += math.sin(angle) * step

    def place(self, s, side, up):
        x, z, angle = self.samples[min(int(s / self.step), len(self.samples) - 1)]
        return (x - math.sin(angle) * up, side, z + math.cos(angle) * up)


def fin(spine, sections, material, paint, smooth):
    """Sections run from root to tip: (front, back) points as (s, side, up) and a thickness vector."""
    vertices, faces = [], []
    for front, back, thick in sections:
        middle = [f + (b - f) * 0.38 for f, b in zip(front, back)]
        for point, side in ((front, 0), (middle, 1), (back, 0), (middle, -1)):
            vertices.append(spine.place(*[p + t * side for p, t in zip(point, thick)]))
    for i in range(len(sections) - 1):
        for j in range(4):
            a, b = i * 4 + j, i * 4 + (j + 1) % 4
            faces.append((a, b, b + 4, a + 4))
    end = (len(sections) - 1) * 4
    faces += [(3, 2, 1, 0), (end, end + 1, end + 2, end + 3)]
    return mesh_object("fin", vertices, faces, material, smooth, [paint] * len(vertices))


def dolphin(bend, skin, eye, line, sides=14, smooth=False, back="#1f5fd0", flank="#28c6d8", belly="#e9fffb"):
    spine = Spine(bend)
    vertices, faces, colors = [], [], []
    shades = [hex_linear(c) for c in (belly, flank, back)]
    for s, top, bottom, width in BODY:
        for j in range(sides):
            a = j / sides * math.tau
            up = math.sin(a) * (top if math.sin(a) > 0 else bottom)
            vertices.append(spine.place(s, math.cos(a) * width, up))
            height = math.sin(a) + 0.22 * math.sin(s * 2.6)
            colors.append(shades[0] if height < -0.42 else shades[1] if height < 0.36 else shades[2])
    for i in range(len(BODY) - 1):
        for j in range(sides):
            a, b = i * sides + j, i * sides + (j + 1) % sides
            faces.append((a, a + sides, b + sides, b))
    faces += [tuple(range(sides)), tuple(reversed(range(len(vertices) - sides, len(vertices))))]
    parts = [mesh_object("body", vertices, faces, skin, smooth, colors)]
    blue = shades[2]
    parts.append(fin(spine, [
        ((1.05, 0, 0.24), (1.42, 0, 0.20), (0, 0.032, 0)),
        ((1.19, 0, 0.36), (1.43, 0, 0.31), (0, 0.022, 0)),
        ((1.32, 0, 0.45), (1.47, 0, 0.40), (0, 0.012, 0)),
        ((1.46, 0, 0.50), (1.53, 0, 0.475), (0, 0.004, 0)),
    ], skin, blue, smooth))
    for side in (-1, 1):
        parts.append(fin(spine, [
            ((0.66, side * 0.16, -0.12), (0.93, side * 0.17, -0.14), (0, 0, 0.03)),
            ((0.76, side * 0.32, -0.26), (1.02, side * 0.31, -0.28), (0, 0, 0.022)),
            ((0.93, side * 0.45, -0.42), (1.11, side * 0.43, -0.43), (0, 0, 0.014)),
            ((1.13, side * 0.52, -0.55), (1.18, side * 0.51, -0.55), (0, 0, 0.004)),
        ], skin, blue, smooth))
        parts.append(fin(spine, [
            ((2.26, 0, 0.0), (2.52, 0, 0.0), (0, 0, 0.032)),
            ((2.36, side * 0.20, 0.0), (2.58, side * 0.17, 0.0), (0, 0, 0.020)),
            ((2.51, side * 0.38, 0.01), (2.67, side * 0.36, 0.01), (0, 0, 0.012)),
            ((2.70, side * 0.50, 0.02), (2.76, side * 0.49, 0.02), (0, 0, 0.004)),
        ], skin, blue, smooth))
        parts.append(primitive("uv_sphere", eye, radius=0.027, segments=16, ring_count=10, location=spine.place(0.455, side * 0.158, 0.012)))
        mouth = [(0.015, 0.028, -0.004), (0.12, 0.0565, -0.008), (0.24, 0.0705, -0.010), (0.33, 0.102, -0.022), (0.39, 0.139, -0.018), (0.42, 0.153, 0.0)]
        parts.append(tube([spine.place(s, side * w, up) for s, w, up in mouth], 0.006, line, resolution=2))
    return parts


def leap(depth=0.95, middle=1.15):
    """Slope of a jumping arc: the nose points down, the tail trails."""
    return lambda s: depth * math.tanh((middle - s) * 1.05)


SHIMMER = [(0.0, "#2ee6dc"), (0.3, "#1c8fe0"), (0.55, "#7a55ee"), (0.8, "#ff4fd0"), (1.0, "#d8fffb")]
PEARL = [(0.0, "#eafffb"), (0.25, "#8ff0ea"), (0.5, "#9a8cf5"), (0.75, "#ff7ddb"), (1.0, "#ffffff")]


def dolphin_materials(strength=0.45, roughness=0.18, metallic=0.3):
    return {
        "skin": iridescent("skin", SHIMMER, "paint", metallic, roughness, strength, 1.0),
        "eye": principled("eye", "#03090f", 0, 0.05, 1)[0],
        "line": principled("line", "#0a2f55", 0, 0.5)[0],
    }


# --- Shells: one growth law, three animals ---------------------------------------------------------------------------


def shell(turns, growth, climb, aperture, material, sides=20, steps_per_turn=26, relief=None, paint=None, smooth=True, flare=None):
    """A tube that grows as it coils. `relief(t, a)` swells it, `paint(t, a)` colours it (t in turns, a in turns)."""
    vertices, faces, colors = [], [], []
    count = int(turns * steps_per_turn)
    for i in range(count + 1):
        t = i / steps_per_turn
        size = math.exp(growth * (t - turns) * math.tau)
        angle = t * math.tau
        for j in range(sides):
            a = j / sides
            swell = relief(t, a) if relief else 1
            if flare:
                swell *= flare(t, a)
            out = 1 + math.cos(a * math.tau) * aperture[0] * swell
            vertices.append((math.cos(angle) * out * size, math.sin(angle) * out * size, (climb + math.sin(a * math.tau) * aperture[1] * swell) * size))
            colors.append(hex_linear(paint(t, a)) if paint else (1, 1, 1, 1))
    for i in range(count):
        for j in range(sides):
            a, b = i * sides + j, i * sides + (j + 1) % sides
            faces.append((a, b, b + sides, a + sides))
    faces.append(tuple(range(sides)))
    obj = mesh_object("shell", vertices, faces, material, smooth, colors)
    solid = obj.modifiers.new("wall", "SOLIDIFY")
    solid.thickness = 0.02
    return obj


def nautilus(material):
    def paint(t, a):
        flame = math.sin(t * math.tau * 5.5 + math.sin(a * math.tau * 2) * 0.9)
        outer = math.cos(a * math.tau) > -0.35 and t < 2.8
        return "#ff2fc0" if flame > 0.25 and outer else "#eafffb"

    return shell(3.0, 0.172, 0.0, (0.52, 0.42), material, paint=paint, sides=26, steps_per_turn=40)


def conch(material, smooth=False):
    def relief(t, a):
        spike = max(0, math.cos((t * 8) * math.tau)) ** 5 * max(0, math.cos((a - 0.2) * math.tau)) ** 6
        return 1 + 0.75 * spike

    def flare(t, a):
        return 1 + 0.7 * max(0, (t - 4.72) / 0.28) ** 2 * max(0, math.cos((a - 0.02) * math.tau))

    def paint(t, a):
        return "#ff8be0" if t > 4.8 else ("#8ff0ea" if math.sin(a * math.tau * 3 + t * 2) > 0.3 else "#cbbcff")

    return shell(5.0, 0.098, -2.5, (0.62, 1.18), material, sides=22, steps_per_turn=32, relief=relief, paint=paint, smooth=smooth, flare=flare)


# --- Small props -----------------------------------------------------------------------------------------------------


def coral(material, tip, seed=4):
    rng, parts = random.Random(seed), []

    def grow(point, angle, lean, length, radius, depth):
        points, radii = [point], [radius]
        for _ in range(4):
            angle += rng.uniform(-0.16, 0.16)
            lean += rng.uniform(-0.12, 0.12)
            x, y, z = points[-1]
            step = length / 4
            points.append((x + math.sin(angle) * step, y + math.sin(lean) * step * 0.6, z + math.cos(angle) * step))
            radii.append(radii[-1] * 0.94)
        parts.append(tube(points, 1, material, resolution=3, radii=radii))
        parts.append(primitive("ico_sphere", material if depth else tip, radius=radii[-1] * (1.02 if depth else 1.35), subdivisions=2, location=points[-1]))
        if depth:
            for side in (-1, 1) if rng.random() < 0.8 else (-1, 0.1, 1):
                grow(points[-1], angle + side * rng.uniform(0.3, 0.62), lean + rng.uniform(-0.5, 0.5), length * rng.uniform(0.66, 0.9), radii[-1] * 0.86, depth - 1)

    for lean in (-0.75, -0.15, 0.6):
        grow((lean * 0.2, 0, 0), lean, rng.uniform(-0.3, 0.3), 0.62, 0.13, 4)
    return parts


def palm(trunk, leaf, seed=2):
    rng, parts = random.Random(seed), []
    points = [(0.34 * (i / 9) ** 2, 0, i / 9 * 2.0) for i in range(10)]
    for i, (x, _, z) in enumerate(points):
        parts.append(primitive("cone", trunk, False, vertices=7, radius1=0.085 - i * 0.003, radius2=0.115 - i * 0.004, depth=0.24, location=(x, 0, z), rotation=(0, 0.06 * i / 2, i)))
    top = points[-1]
    for k in range(9):
        heading = k / 9 * math.tau + rng.uniform(-0.15, 0.15)
        droop = rng.uniform(0.85, 1.25)
        vertices, faces = [], []
        for i in range(9):
            u = i / 8
            reach, lift = 1.15 * u, 0.42 * u - droop * u * u * 0.95
            half = 0.24 * math.sin(math.pi * min(1, u * 0.93 + 0.09)) * (1 if i % 2 else 0.45)
            for side in (-1, 0, 1):
                fold = -abs(side) * half * 0.6
                vertices.append((math.cos(heading) * reach - math.sin(heading) * half * side, math.sin(heading) * reach + math.cos(heading) * half * side, lift + fold))
        for i in range(8):
            for j in range(2):
                a = i * 3 + j
                faces.append((a, a + 1, a + 4, a + 3))
        frond = mesh_object("frond", vertices, faces, leaf, False)
        frond.location = (top[0], 0, top[2] + 0.08)
        parts.append(frond)
    return parts


def hashtag(material, size=1.0, bar=0.27, slant=0.2, depth=0.34):
    """A number sign from four bars. The middle opening is where the dolphin goes through."""
    parts = []
    gap, reach = 0.62 * size, 1.42 * size

    def block(points):
        n = len(points)
        vertices = [(x, -depth / 2, z) for x, z in points] + [(x, depth / 2, z) for x, z in points]
        faces = [tuple(range(n)), tuple(reversed(range(n, 2 * n)))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
        obj = bevel(mesh_object("bar", vertices, faces, material, True), 0.085, 5)
        parts.append(obj)

    half = bar / 2
    for side in (-1, 1):
        x = side * gap
        block([(x - half - reach * slant, -reach), (x + half - reach * slant, -reach), (x + half + reach * slant, reach), (x - half + reach * slant, reach)])
        z = side * gap * 0.98
        block([(-reach + z * slant, z - half), (reach + z * slant, z - half), (reach + z * slant, z + half), (-reach + z * slant, z + half)])
    return parts


def lifebuoy(white, stripe, rope):
    parts = []
    for i in range(8):
        points = [(math.cos(a), math.sin(a), 0) for a in [(i + k / 8) / 8 * math.tau for k in range(9)]]
        parts.append(tube(points, 0.30, stripe if i % 2 else white, resolution=8))
    knots = [(math.cos(a) * r, math.sin(a) * r, 0.05) for a, r in [(k / 96 * math.tau, 1.30 + 0.16 * abs(math.sin(k / 96 * math.tau * 2)) ** 0.7) for k in range(96)]]
    parts.append(tube(knots, 0.035, rope, True, 3))
    return parts


def yin_yang(light, dark, rim):
    def drop(turn):
        points = []
        for i in range(25):
            a = math.pi / 2 - i / 24 * math.pi
            points.append((math.cos(a), math.sin(a)))
        for i in range(1, 14):
            a = -math.pi / 2 - i / 13 * math.pi
            points.append((math.cos(a) * 0.5, -0.5 + math.sin(a) * 0.5))
        for i in range(1, 13):
            a = -math.pi / 2 + i / 13 * math.pi
            points.append((math.cos(a) * 0.5, 0.5 + math.sin(a) * 0.5))
        return [(x * turn * 0.97, y * turn * 0.97) for x, y in points]

    parts = []
    for turn, material in ((1, light), (-1, dark)):
        outline = drop(turn)
        n = len(outline)
        vertices = [(x, y, -0.1) for x, y in outline] + [(x, y, 0.12) for x, y in outline]
        faces = [tuple(reversed(range(n))), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
        parts.append(bevel(mesh_object("drop", vertices, faces, material), 0.04, 3))
        parts.append(primitive("uv_sphere", dark if turn == 1 else light, radius=0.17, location=(0, 0.5 * turn, 0.1)))
    parts.append(primitive("torus", rim, major_radius=1.04, minor_radius=0.1, major_segments=64, minor_segments=14))
    return parts


def water_ribbon(material, path, width=0.3, twist=2.0, steps=150):
    """A sheet of water pulled along a path, wrinkled like the first fluid demos."""
    from mathutils import Vector

    vertices, faces, across = [], [], 14
    centres = [Vector(path(i / steps)) for i in range(steps + 1)]
    for i, centre in enumerate(centres):
        ahead = (centres[min(i + 1, steps)] - centres[max(i - 1, 0)]).normalized()
        side = ahead.cross(Vector((0, 0, 1))).normalized()
        up = side.cross(ahead)
        u = i / steps
        turn = u * twist * math.tau
        taper = math.sin(math.pi * u) ** 0.4
        for j in range(across):
            v = j / (across - 1) * 2 - 1
            half = width * taper * (1 + 0.25 * math.sin(u * 37 + v * 3))
            ripple = 0.045 * math.sin(v * 9 + u * 31) + 0.035 * math.sin(u * 83 - v * 5)
            vertices.append(centre + (side * math.cos(turn) + up * math.sin(turn)) * v * half + (up * math.cos(turn) - side * math.sin(turn)) * ripple)
    for i in range(steps):
        for j in range(across - 1):
            a = i * across + j
            faces.append((a, a + 1, a + across + 1, a + across))
    obj = mesh_object("ribbon", vertices, faces, material, True)
    solid = obj.modifiers.new("wall", "SOLIDIFY")
    solid.thickness = 0.03
    return obj


def bubble_material():
    material, shader = principled("bubble", "#ffffff", 0, 0.0, 1, Transmission_Weight=1.0, IOR=1.12, Specular_IOR_Level=1.0)
    shader.inputs["Thin Film Thickness"].default_value = 420
    shader.inputs["Thin Film IOR"].default_value = 1.6
    return material


def drops(material, seed, count, box):
    rng = random.Random(seed)
    for _ in range(count):
        location = [rng.uniform(lo, hi) for lo, hi in box]
        primitive("ico_sphere", material, radius=0.018 + 0.07 * rng.random() ** 3, subdivisions=2, location=location)


# --- Pieces ----------------------------------------------------------------------------------------------------------


def piece_hero():
    """The dolphin that jumps through the hashtag."""
    reset(1520, 1240, 160)
    world_bands()
    studio()
    group(hashtag(chrome()), rotation=(0, 0, 0))
    paint = dolphin_materials(0.3, 0.2, 0.08)
    body = dolphin(leap(0.95, 1.2), paint["skin"], paint["eye"], paint["line"], sides=20, smooth=True, back="#2b78ee", flank="#3fdbe0")
    group(body, location=(0.10, -1.45, 0.12), rotation=(0, 0, math.radians(90)), scale=1.24)
    water = principled("water", "#5fe6e6", 0.55, 0.03, 1)[0]
    water_ribbon(water, lambda u: (math.cos(u * 4.5 + 2.3) * (1.75 - 0.15 * u), math.sin(u * 4.5 + 2.3) * 0.95 - 0.1, -1.25 + 1.5 * u + 0.22 * math.sin(u * 11)), 0.26, 1.6)
    drops(water, 8, 60, ((-1.9, 1.9), (-1.6, 1.2), (-1.7, 0.9)))
    look((7.1, -6.25, 1.4), (0.0, -0.05, 0.0), 80)


def piece_spin(frame, frames):
    reset(208, 176, 48)
    world_bands()
    studio()
    paint = dolphin_materials(0.35, 0.3)
    parts = dolphin(leap(0.8, 1.25), paint["skin"], paint["eye"], paint["line"], sides=8)
    holder = group(parts, location=(-1.12, 0, 0.42))
    group([holder], rotation=(0, 0, math.tau * frame / frames))
    look((0, -9, 2.2), (0, 0, 0.36), ortho=2.75)


def piece_flip():
    """The second dolphin: seen from below, coming at you."""
    reset(640, 560, 96)
    world_bands()
    studio()
    paint = dolphin_materials(0.5, 0.2)
    parts = dolphin(lambda s: -0.85 * math.tanh((1.3 - s) * 0.9), paint["skin"], paint["eye"], paint["line"], sides=9, back="#6a3fe0", flank="#ff6bd6", belly="#dffffb")
    group(parts, location=(-1.0, 0, 0.55), rotation=(math.radians(18), math.radians(-28), math.radians(-32)))
    look_and_fit((0.2, -8, -1.2), (0.02, 0, 0.0))


def piece_nautilus():
    reset(560, 480, 96)
    world_bands()
    studio()
    obj = nautilus(iridescent("shell", PEARL, "paint", 0.15, 0.2, 0.42))
    group([obj], rotation=(math.radians(74), 0, math.radians(14)))
    group([bpy.data.objects["shell"].parent], rotation=(0, math.radians(200), 0))
    look_and_fit((0.3, -8, 1.4), (-0.1, 0, 0.02))


def piece_conch():
    reset(560, 560, 96)
    world_bands()
    studio()
    group([conch(iridescent("shell", PEARL, "paint", 0.2, 0.25, 0.35))], rotation=(math.radians(-104), math.radians(38), math.radians(28)))
    look_and_fit((0, -9, 0.8), (-0.42, 0, 0.78))


def piece_coral():
    reset(560, 480, 96)
    world_bands()
    studio()
    base = iridescent("coral", [(0.0, "#ff2fb6"), (0.5, "#d02ee0"), (1.0, "#8df5ff")], None, 0.1, 0.35, 1, 0.6)
    coral(base, principled("tip", "#d9fffb", 0, 0.3, 1)[0])
    look_and_fit((0.1, -8, 2.2), (0.05, 0, 1.22))


def piece_yinyang():
    reset(400, 400, 96)
    world_bands()
    studio()
    parts = yin_yang(principled("light", "#c9fffa", 0.2, 0.08, 1)[0], principled("dark", "#3a1fb8", 0.5, 0.08, 1)[0], chrome())
    group(parts, rotation=(math.radians(62), math.radians(-14), math.radians(20)))
    look_and_fit((0, -8, 0), (0, 0, 0))


def piece_wire():
    reset(420, 420, 64)
    world_bands()
    studio()
    obj = primitive("uv_sphere", principled("wire", "#ff1fb8", 0.1, 0.3, 1)[0], radius=1, segments=16, ring_count=9, rotation=(0.45, 0.3, 0.2))
    wire = obj.modifiers.new("wire", "WIREFRAME")
    wire.thickness = 0.03
    primitive("uv_sphere", chrome(), radius=0.46, segments=48, ring_count=24)
    look_and_fit((0, -8, 0), (0, 0, 0))


def piece_pyramid():
    reset(480, 420, 96)
    world_bands()
    studio()
    glass = iridescent("glass", [(0.0, "#19d3d6"), (0.4, "#5b6df2"), (0.7, "#b04df0"), (1.0, "#d8fffb")], None, 0.6, 0.08, 1, 1)
    for i in range(6):
        width = 1.45 - i * 0.235
        bevel(primitive("cube", glass, False, size=1, location=(0, 0, i * 0.27)), 0.015).scale = (width * 1.3, width * 1.3, 0.27)
    primitive("cone", principled("tip", "#ff1fb8", 0.3, 0.1, 1)[0], False, vertices=4, radius1=0.26, radius2=0, depth=0.4, location=(0, 0, 1.75), rotation=(0, 0, math.pi / 4))
    bpy.context.scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value = 1.1
    look_and_fit((4.2, -7, 3.2), (0, 0, 0.75))


def piece_palm():
    reset(420, 520, 96)
    world_bands()
    studio()
    palm(principled("trunk", "#7a55ee", 0.2, 0.35, 0.6)[0], iridescent("leaf", [(0.0, "#12d6b4"), (0.6, "#0fa3c8"), (1.0, "#b8fff0")], None, 0.2, 0.3))
    look_and_fit((1.5, -8, 2.2), (0.28, 0, 1.18))


def piece_buoy():
    reset(480, 440, 96)
    world_bands()
    studio()
    parts = lifebuoy(principled("white", "#f4ffff", 0, 0.2, 1)[0], principled("magenta", "#ff14b0", 0, 0.2, 1)[0], principled("rope", "#5a34d8", 0, 0.5)[0])
    group(parts, rotation=(math.radians(56), math.radians(18), math.radians(-12)))
    look_and_fit((0, -8, 1), (0, 0, 0))


def piece_bubbles():
    reset(420, 420, 128)
    world_bands()
    studio()
    glass = bubble_material()
    for x, z, r in ((-0.35, 0.1, 0.62), (0.52, 0.52, 0.34), (0.48, -0.42, 0.42), (-0.55, 0.88, 0.17), (0.02, -0.82, 0.16), (0.93, 0.05, 0.11), (0.1, 1.02, 0.1)):
        primitive("uv_sphere", glass, radius=r, segments=48, ring_count=24, location=(x, r, z))
    look_and_fit((0, -8, 0), (0.05, 0, 0.08))


def piece_ribbon():
    reset(1000, 260, 96)
    world_bands()
    studio()
    water_ribbon(principled("water", "#5fe6e6", 0.6, 0.03, 1)[0], lambda u: (-3.7 + 7.4 * u, 0.3 * math.sin(u * 9), 0.32 * math.sin(u * 13)), 0.34, 3.0, 260)
    look_and_fit((0, -9, 1.5), (0, 0, 0))


def low_sea(material, size=60, cells=64, height=0.16, seed=3):
    rng = random.Random(seed)
    waves = [(rng.uniform(0.4, 2.6), rng.uniform(0, math.tau), rng.uniform(0, math.tau)) for _ in range(9)]
    vertices, faces = [], []
    for j in range(cells + 1):
        for i in range(cells + 1):
            v = j / cells
            y = -4 + size * v**1.9
            x = (i / cells - 0.5) * (12 + y * 1.6)
            z = sum(math.sin((math.cos(d) * x + math.sin(d) * y) * f + p) / (0.7 + f) for f, d, p in waves) * height
            vertices.append((x, y, z))
    for j in range(cells):
        for i in range(cells):
            a = j * (cells + 1) + i
            faces.append((a, a + 1, a + cells + 2, a + cells + 1))
    return mesh_object("sea", vertices, faces, material, False)


def piece_scene():
    """The post in the middle: the sea as somebody imagines it who only knows a pool."""
    reset(1100, 700, 192, transparent=False)
    world_bands([(0.0, "#0a5f78"), (0.46, "#1a9fb4"), (0.50, "#dffff8"), (0.56, "#7fe9e4"), (0.68, "#38b6d8"), (0.82, "#5a6fe0"), (1.0, "#4a2fb0")], 1.0, 0.05)
    lamp("SUN", (-6, -4, 7), 3.4, size=0.02)
    lamp("AREA", (6, -3, 3), 300, "#ff5fd2", 3)
    low_sea(principled("sea", "#0fb3c4", 0.25, 0.08, 1)[0])
    steel = chrome()
    for x in (-0.42, 0.42):
        ladder = [(x, 1.3, -0.8), (x, 1.3, 0.75)] + [(x, 1.3 - 0.42 + math.cos(a) * 0.42, 0.75 + math.sin(a) * 0.42) for a in [k / 10 * math.pi for k in range(1, 11)]] + [(x, 0.46, 0.35)]
        group([tube(ladder, 0.055, steel)], location=(-2.95, 0.1, 0.0), rotation=(0, 0, math.radians(-38)), scale=1.25)
    for z in (0.0, 0.34):
        group([tube([(-0.42, 1.3, z), (0.42, 1.3, z)], 0.05, steel)], location=(-2.95, 0.1, 0.0), rotation=(0, 0, math.radians(-38)), scale=1.25)
    pink, white = principled("pink", "#ff14b0", 0, 0.25, 1)[0], principled("white", "#f4ffff", 0, 0.25, 1)[0]
    for x0, x1 in ((1.4, 4.2), (-3.6, -7.5), (6.2, 15.0)):
        for k in range(120):
            y = -3.6 + k * 0.30
            t = (y + 3.6) / 36
            primitive("cylinder", pink if k // 4 % 2 else white, True, vertices=12, radius=0.135, depth=0.24, location=(x0 + (x1 - x0) * t, y, 0.10 + 0.06 * math.sin(k * 0.55)), rotation=(math.pi / 2, 0, 0))
    glass = iridescent("glass", [(0.0, "#19d3d6"), (0.4, "#5b6df2"), (0.7, "#b04df0"), (1.0, "#d8fffb")], None, 0.6, 0.08, 1, 1)
    for i in range(7):
        width = 7.0 - i
        bevel(primitive("cube", glass, False, size=1, location=(-3.4, 24, i * 0.72 + 0.1), rotation=(0, 0, 0.5)), 0.03).scale = (width, width, 0.72)
    trunk, leaf = principled("trunk", "#6b48e0", 0.1, 0.5)[0], principled("leaf", "#0fc9a8", 0.1, 0.35, 0.6)[0]
    for x, y, size, seed in ((-7.6, 21, 1.9, 1), (0.9, 20, 1.6, 5), (1.9, 22, 2.1, 7)):
        group(palm(trunk, leaf, seed), location=(x, y, -0.2), rotation=(0, 0, seed), scale=size)
        primitive("uv_sphere", white, location=(x, y, -0.5), radius=1.1).scale = (1.4, 1.4, 0.7)
    moon = nautilus(iridescent("moon", PEARL, "paint", 0.1, 0.25, 0.42))
    group([moon], location=(-7.2, 30, 11.4), rotation=(math.radians(74), 0, math.radians(200)), scale=2.6)
    paint = dolphin_materials(0.35, 0.2)
    for location, turn, size, tone in (((1.75, 1.7, 1.42), 8, 1.25, "#1f5fd0"), ((2.7, 6.2, 1.15), 12, 1.2, "#6a3fe0"), ((3.6, 11.5, 1.1), 14, 1.2, "#1f5fd0")):
        parts = dolphin(leap(0.92, 1.2), paint["skin"], paint["eye"], paint["line"], sides=9, back=tone)
        group(parts, location=(location[0] - 1.2, location[1], location[2]), rotation=(0, 0, math.radians(turn)), scale=size)
    look((0.1, -6.2, 1.75), (0.0, 6, 1.45), 31)


PIECES = {name[6:]: value for name, value in list(globals().items()) if name.startswith("piece_") and name != "piece_spin"}
SPIN_FRAMES = 14


def render_pieces(work, names):
    raw = Path(work) / "raw"
    raw.mkdir(parents=True, exist_ok=True)

    def save(name):
        bpy.context.scene.render.filepath = str(raw / f"{name}.png")
        bpy.ops.render.render(write_still=True)

    for name in names or [*PIECES, "spin"]:
        if name == "spin":
            for frame in range(SPIN_FRAMES):
                piece_spin(frame, SPIN_FRAMES)
                save(f"spin-{frame:02d}")
        else:
            PIECES[name]()
            save(name)


# ============================================ Plain Python: water, cuts, files =============================================


def rgb(color):
    return tuple(int(color[i : i + 2], 16) for i in (1, 3, 5))


def tone_map(values, stops):
    """Colours an array of 0..1 values through [position, colour] stops."""
    import numpy as np

    positions = [p for p, _ in stops]
    return np.stack([np.interp(values, positions, [rgb(c)[k] for _, c in stops]) for k in range(3)], -1)


def pool_water(size=560, seed=11, depth=30.0):
    """Light refracted by a rippled surface, caught on the pool floor. Every wave wraps, so the tile has no seam."""
    import numpy as np
    from PIL import Image

    rng = np.random.default_rng(seed)
    dense = size * 5
    y, x = np.mgrid[0:dense, 0:dense].astype(np.float32) / dense
    slope_x, slope_y = np.zeros_like(x), np.zeros_like(x)
    # Long swell first, then a band of short chop that breaks the cells up.
    for lowest, highest, count, power in ((1.5, 9, 40, 1.15), (10, 22, 46, 1.62)):
        for _ in range(count):
            k, heading = rng.uniform(lowest, highest), rng.uniform(0, math.tau)
            kx, ky = round(math.cos(heading) * k), round(math.sin(heading) * k)
            wave = np.cos(math.tau * (kx * x + ky * y) + rng.uniform(0, math.tau)) * (1.0 / max(1, math.hypot(kx, ky)) ** power)
            slope_x += kx * wave
            slope_y += ky * wave
    light = []
    for refraction in (0.94, 1.0, 1.07):
        px = np.floor(x * size + slope_x * depth * refraction / 9.5).astype(int) % size
        py = np.floor(y * size + slope_y * depth * refraction / 9.5).astype(int) % size
        light.append(np.bincount((py * size + px).ravel(), minlength=size * size).reshape(size, size) / 25.0)
    caught = np.stack(light, -1)
    glow = np.clip(np.log1p(caught * 1.5) / 2.6, 0, 1)
    base = tone_map(glow.mean(-1), [(0, "#0a93ad"), (0.22, "#14aac0"), (0.42, "#2cc3d0"), (0.62, "#6fe2e0"), (0.82, "#d2fbf5"), (1, "#ffffff")])
    fringe = (glow - glow.mean(-1, keepdims=True)) * 150
    return Image.fromarray(np.clip(base + fringe, 0, 255).astype("uint8"))


def fractal_band(width, height, centre=(-0.745, 0.1125), span=0.021, steps=420):
    import numpy as np
    from PIL import Image

    w, h = width * 2, height * 2
    re = centre[0] + (np.arange(w) / w - 0.5) * span
    im = centre[1] + (np.arange(h) / h - 0.5) * span * h / w
    c = re[None, :] + 1j * im[:, None]
    z, count = np.zeros_like(c), np.full(c.shape, np.nan)
    for i in range(steps):
        alive = np.isnan(count)
        z[alive] = z[alive] ** 2 + c[alive]
        out = alive & (np.abs(z) > 32)
        count[out] = i + 1 - np.log2(np.log2(np.abs(z[out])))
    phase = (np.nan_to_num(np.sqrt(count), nan=0) * 0.42) % 1
    stops = [(0, "#06364c"), (0.16, "#0fa5bd"), (0.34, "#a5fff2"), (0.5, "#6a4be8"), (0.62, "#2a1a86"), (0.76, "#ff2fbd"), (0.86, "#c8fff6"), (1, "#06364c")]
    picture = tone_map(phase, stops)
    picture[np.isnan(count)] = rgb("#031f2e")
    return Image.fromarray(picture.astype("uint8")).resize((width, height), Image.LANCZOS)


def trim(image):
    return image.crop(image.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox())


def hard_cut(image, width, threshold=110):
    """Scales a cut-out and gives it a GIF edge: no half-transparent pixels, and the pale fringe of a white matte."""
    from PIL import Image

    height = round(image.height * width / image.width)
    small = image.resize((width, height), Image.LANCZOS)
    alpha = small.getchannel("A")
    matte = Image.new("RGBA", small.size, "#ffffff")
    matte.alpha_composite(small)
    matte.putalpha(alpha.point(lambda a: 255 if a > threshold else 0))
    return matte


SHELL_INK = [(0, "#04172a"), (0.18, "#1c1478"), (0.38, "#5b34dc"), (0.52, "#e03cc4"), (0.62, "#38c6dc"), (0.8, "#8ff5ec"), (1, "#ffffff")]


def compose(work):
    import numpy as np
    from PIL import Image

    raw, src = Path(work) / "raw", Path(work) / "src"
    sample, emblem = WEB / "public" / "sample-img", WEB / "emblems" / "src" / "img"

    def save(image, name, quality=80, folder=sample):
        path = folder / f"seapunk-{name}.webp"
        image.save(path, quality=quality, method=6, exact=False)
        print(f"{path.name:30} {image.size} {path.stat().st_size // 1024} KB")

    water = pool_water()
    save(water, "water", 72)
    save(water, "water", 88, emblem)
    half = fractal_band(300, 132, (-0.7443, 0.1302), 0.0074)
    band = Image.new("RGB", (600, 132))
    band.paste(half, (0, 0))
    band.paste(half.transpose(Image.FLIP_LEFT_RIGHT), (300, 0))
    save(band, "fractal", 70)
    save(band, "fractal", 85, emblem)
    save(fractal_band(220, 220, (-0.7443, 0.1318), 0.0062), "avatar", 78)

    hero = trim(Image.open(raw / "hero.png"))
    save(hard_cut(hero, 900), "hero", 80)
    save(hero, "hero", 90, emblem)
    save(Image.open(raw / "scene.png").convert("RGB").resize((880, 560), Image.LANCZOS), "scene", 76)
    for name, width in (("nautilus", 190), ("conch", 200), ("coral", 230), ("yinyang", 112), ("wire", 132), ("pyramid", 128), ("palm", 150), ("buoy", 190), ("bubbles", 170), ("flip", 250)):
        save(hard_cut(trim(Image.open(raw / f"{name}.png")), width), name, 82)
    for name in ("conch", "coral"):
        save(trim(Image.open(raw / f"{name}.png")), name, 88, emblem)

    frames = [Image.open(raw / f"spin-{i:02d}.png") for i in range(SPIN_FRAMES)]
    sheet = Image.new("RGBA", (208 * SPIN_FRAMES, 176))
    for i, frame in enumerate(frames):
        sheet.paste(hard_cut(frame, 208), (208 * i, 0))
    save(sheet, "spin", 74)

    plate = Image.open(src / "prosobranchia.jpg").convert("L")
    plate = plate.crop((90, 90, 2290, 3200))
    small = plate.resize((436, round(436 * plate.height / plate.width)), Image.LANCZOS)
    save(Image.fromarray(tone_map(np.asarray(small) / 255, SHELL_INK).astype("uint8")), "plate", 74)

    lanes = Image.open(src / "lanes.jpg").convert("RGB")
    save(lanes.resize((720, 405), Image.LANCZOS), "lanes", 72)


if __name__ == "__main__":
    if bpy:
        render_pieces(sys.argv[sys.argv.index("--") + 1], sys.argv[sys.argv.index("--") + 2 :])
    else:
        compose(sys.argv[1])
