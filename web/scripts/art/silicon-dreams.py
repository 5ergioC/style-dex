"""
Renders the art of the silicon-dreams sample with Blender (Cycles). Normally started by silicon-dreams.mjs:
  blender -b --factory-startup --python scripts/art/silicon-dreams.py -- <out dir> <title font.ttf> [scale] [job ...]

Early computer animation language on purpose: one hard light, no light bounces between matt surfaces, flat ambient
light, pure hues, procedural marble and wood, sweeps with visible rings, and a chequered plain to the horizon.
"""
import math
import random
import sys

import bpy
from mathutils import Matrix, Vector

ARGS = sys.argv[sys.argv.index("--") + 1:]
OUT, FONT = ARGS[0], ARGS[1]
SCALE = float(ARGS[2]) if len(ARGS) > 2 else 1
JOBS = ARGS[3:]
TAU = math.tau
ROOM = (800, 500)
TALL = (640, 680)
LANDING_LENS = 27


# ---------------------------------------------------------------- scene, render

def rgb(hex_color):
    channels = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return (*[c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels], 1)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.preferences.addon_enable(module="cycles")
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "OPTIX"
    prefs.get_devices()
    for device in prefs.devices:
        device.use = device.type != "CPU"
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    cycles = scene.cycles
    cycles.device = "GPU"
    cycles.samples = 160
    cycles.use_denoising = False
    cycles.diffuse_bounces = 0
    cycles.glossy_bounces = 6
    cycles.transmission_bounces = 10
    cycles.max_bounces = 12
    cycles.caustics_reflective = cycles.caustics_refractive = False
    scene.render.filter_size = 0.9
    scene.view_settings.view_transform = "Standard"
    scene.render.image_settings.file_format = "PNG"
    return scene


def render(name, width, height, transparent=False):
    scene = bpy.context.scene
    scene.render.resolution_x, scene.render.resolution_y = round(width * SCALE), round(height * SCALE)
    scene.render.film_transparent = transparent
    scene.render.image_settings.color_mode = "RGBA" if transparent else "RGB"
    scene.render.filepath = f"{OUT}/{name}.png"
    bpy.ops.render.render(write_still=True)


def render_wire(name, width, height, faces=420):
    """The same room as the modelling program shows it: green edges on black, with few faces per object."""
    for obj in bpy.context.scene.objects:
        if obj.type == "MESH" and len(obj.data.polygons) > faces and not obj.modifiers:
            obj.modifiers.new("coarse", "DECIMATE").ratio = faces / (2 * len(obj.data.polygons)) * 1.6
        elif obj.type == "META":
            obj.data.resolution = obj.data.render_resolution = 0.24
    material = bpy.data.materials.new("wire")
    nodes, links = material.node_tree.nodes, material.node_tree.links
    nodes.clear()
    wire = nodes.new("ShaderNodeWireframe")
    wire.use_pixel_size = True
    wire.inputs[0].default_value = 1.2
    glow = nodes.new("ShaderNodeEmission")
    glow.inputs[0].default_value = rgb("#5dff9b")
    out = nodes.new("ShaderNodeOutputMaterial")
    links.new(wire.outputs[0], glow.inputs[1])
    links.new(glow.outputs[0], out.inputs[0])
    layer = bpy.context.view_layer
    layer.material_override = material
    world, bpy.context.scene.world = bpy.context.scene.world, None
    render(name, width, height)
    layer.material_override = None
    bpy.context.scene.world = world


def camera(location, target, lens=28, ortho=None):
    data = bpy.data.cameras.new("camera")
    data.lens, data.sensor_fit = lens, "HORIZONTAL"
    data.clip_end = 6000
    if ortho:
        data.type, data.ortho_scale = "ORTHO", ortho
    obj = bpy.data.objects.new("camera", data)
    obj.location = location
    obj.rotation_euler = (Vector(target) - Vector(location)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(obj)
    bpy.context.scene.camera = obj
    return obj


def sun(direction, energy=3.1, color="#ffffff"):
    data = bpy.data.lights.new("sun", "SUN")
    data.energy, data.angle, data.color = energy, 0, rgb(color)[:3]
    obj = bpy.data.objects.new("sun", data)
    obj.rotation_euler = Vector(direction).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(obj)


# ---------------------------------------------------------------- materials

class Nodes:
    """Small helper: n("Type", input=value or socket) -> node."""

    def __init__(self, tree):
        self.tree = tree
        tree.nodes.clear()

    def __call__(self, kind, props=None, **inputs):
        node = self.tree.nodes.new(f"ShaderNode{kind}")
        for key, value in (props or {}).items():
            setattr(node, key, value)
        for key, value in inputs.items():
            socket = node.inputs[int(key[1:])] if key[0] == "i" and key[1:].isdigit() else node.inputs[key]
            if isinstance(value, bpy.types.NodeSocket):
                self.tree.links.new(value, socket)
            else:
                socket.default_value = value
        return node

    def math(self, operation, a, b=0.0):
        return self("Math", {"operation": operation}, i0=a, i1=b).outputs[0]

    def ramp(self, value, stops, constant=False):
        node = self.tree.nodes.new("ShaderNodeValToRGB")
        self.tree.links.new(value, node.inputs[0])
        elements = node.color_ramp.elements
        node.color_ramp.interpolation = "CONSTANT" if constant else "LINEAR"
        while len(elements) < len(stops):
            elements.new(0.5)
        for element, (position, color) in zip(elements, stops):
            element.position, element.color = position, rgb(color)
        return node.outputs[0]


def surface(name, color, ambient=0.3, shine=0.12, rough=0.16, mirror=0.0, tint="#ffffff"):
    """Ambient + diffuse + highlight + mirror. color is a hex string or a function Nodes -> colour socket."""
    material = bpy.data.materials.new(name)
    n = Nodes(material.node_tree)
    value = color(n) if callable(color) else rgb(color)
    glow = n("Emission", i0=value, i1=ambient).outputs[0]
    matt = n("BsdfDiffuse", i0=value).outputs[0]
    gloss = n("BsdfAnisotropic", i0=rgb(tint), i1=rough).outputs[0]
    body = n("MixShader", i0=shine, i1=matt, i2=gloss).outputs[0]
    body = n("AddShader", i0=glow, i1=body).outputs[0]
    if mirror:
        flat = n("BsdfAnisotropic", i0=rgb(tint), i1=0.0).outputs[0]
        body = n("MixShader", i0=mirror, i1=body, i2=flat).outputs[0]
    n("OutputMaterial", i0=body)
    return material


def metal(name, tint="#eef2ff", rough=0.0):
    material = bpy.data.materials.new(name)
    n = Nodes(material.node_tree)
    flat = n("BsdfAnisotropic", i0=rgb(tint), i1=rough).outputs[0]
    spot = n("BsdfAnisotropic", i0=rgb("#ffffff"), i1=0.18).outputs[0]
    n("OutputMaterial", i0=n("MixShader", i0=0.12, i1=flat, i2=spot).outputs[0])
    return material


def glass(name, tint="#eafcff"):
    material = bpy.data.materials.new(name)
    n = Nodes(material.node_tree)
    body = n("BsdfGlass", i0=rgb(tint), i1=0.0, i2=1.45).outputs[0]
    spot = n("BsdfAnisotropic", i0=rgb("#ffffff"), i1=0.12).outputs[0]
    clear = n("BsdfTransparent", i0=rgb("#b9d6e6")).outputs[0]
    body = n("MixShader", i0=0.1, i1=body, i2=spot).outputs[0]
    shadow = n("LightPath").outputs["Is Shadow Ray"]
    n("OutputMaterial", i0=n("MixShader", i0=shadow, i1=body, i2=clear).outputs[0])
    return material


def marble(stops, scale=1.0, warp=1.6):
    """Veins where a warped noise crosses its middle value; the first stop is the vein."""
    def build(n):
        coord = n("TexCoord").outputs["Object"]
        noise = n("TexNoise", Vector=coord, Scale=scale, Detail=6.0, Roughness=0.55, Distortion=warp).outputs[0]
        return n.ramp(n.math("MULTIPLY", n.math("ABSOLUTE", n.math("SUBTRACT", noise, 0.5)), 5.0), stops)
    return build


def bands(stops, scale=1.0, distortion=9.0, detail=1.6):
    def build(n):
        coord = n("TexCoord").outputs["Object"]
        wave = n("TexWave", {"bands_direction": "DIAGONAL"}, Vector=coord, Scale=scale, Distortion=distortion, Detail=2.0, **{"Detail Scale": detail})
        return n.ramp(wave.outputs[1], stops)
    return build


def wood(light="#c9803a", dark="#5f2a10", scale=1.6, distortion=3.0):
    def build(n):
        coord = n("Mapping", i0=n("TexCoord").outputs["Object"], Scale=(1, 1, 0.14)).outputs[0]
        rings = n("TexWave", {"wave_type": "RINGS", "rings_direction": "Z"}, Vector=coord, Scale=scale, Distortion=distortion, Detail=2.5)
        return n.ramp(rings.outputs[1], [(0, dark), (0.4, light), (0.75, light), (1, dark)])
    return build


def attribute(n):
    return n("VertexColor", {"layer_name": "tint"}).outputs[0]


def floor_material(light, dark, haze, size=1.0, mirror=0.16, reach=140):
    def build(n):
        coord = n("TexCoord").outputs["Object"]
        checks = n("TexChecker", Vector=coord, Color1=rgb(light), Color2=rgb(dark), Scale=1 / size).outputs[0]
        depth = n("CameraData").outputs[2]
        fog = n.math("SUBTRACT", 1.0, n.math("EXPONENT", n.math("DIVIDE", depth, -reach)))
        return n("MixRGB", i0=fog, i1=checks, i2=rgb(haze)).outputs[0]
    return surface("floor", build, ambient=0.34, shine=0.0, mirror=mirror)


def sky(stops, cloud=None, amount=0.6, stars=False, stretch=(0.5, 1.6, 1), seed=0.0):
    """A dome of colour bands with stretched noise clouds. Only cameras, mirrors and glass see it."""
    world = bpy.data.worlds.new("sky")
    bpy.context.scene.world = world
    n = Nodes(world.node_tree)
    direction = n("TexCoord").outputs["Generated"]
    parts = n("SeparateXYZ", i0=direction).outputs
    height = n.math("MAXIMUM", parts[2], 0.0)
    color = n.ramp(height, stops)
    if cloud:
        divisor = n.math("ADD", height, 0.12)
        flat = n("CombineXYZ", i0=n.math("DIVIDE", parts[0], divisor), i1=n.math("DIVIDE", parts[1], divisor), i2=seed).outputs[0]
        spread = n("Mapping", i0=flat, Scale=stretch).outputs[0]
        noise = n("TexNoise", Vector=spread, Scale=1.0, Detail=5.0, Roughness=0.52, Distortion=1.1).outputs[0]
        puff = n("MapRange", i0=noise, i1=0.5, i2=0.72, i3=0.0, i4=amount).outputs[0]
        color = n("MixRGB", i0=puff, i1=color, i2=rgb(cloud)).outputs[0]
    if stars:
        cells = n("TexVoronoi", Vector=direction, Scale=70.0).outputs[0]
        color = n("MixRGB", {"blend_type": "ADD"}, i0=n("MapRange", i0=cells, i1=0.075, i2=0.03, i3=0.0, i4=1.0).outputs[0], i1=color, i2=(1, 1, 1, 1)).outputs[0]
    n("OutputWorld", i0=n("Background", i0=color, i1=1.0).outputs[0])
    world.cycles.sampling_method = "NONE"
    world.cycles_visibility.diffuse = False


CHROME_SKY = [(0, "#dfe9ff"), (0.2, "#3f6cf0"), (0.6, "#2a21a8"), (1, "#2d0a6b")]


# ---------------------------------------------------------------- shapes

def add(obj_data, material=None, location=(0, 0, 0), rotation=(0, 0, 0), scale=1.0, name="shape"):
    obj = bpy.data.objects.new(name, obj_data)
    obj.location, obj.rotation_euler = location, rotation
    obj.scale = (scale,) * 3 if isinstance(scale, (int, float)) else scale
    if material:
        obj_data.materials.append(material) if not obj_data.materials else None
        obj.material_slots[0].link = "OBJECT"
        obj.material_slots[0].material = material
    bpy.context.collection.objects.link(obj)
    return obj


def mesh(vertices, faces, smooth=False, tints=None):
    data = bpy.data.meshes.new("mesh")
    data.from_pydata(vertices, [], faces)
    if tints:
        layer = data.color_attributes.new("tint", "FLOAT_COLOR", "POINT")
        for item, tint in zip(layer.data, tints):
            item.color = tint
    data.polygons.foreach_set("use_smooth", [smooth] * len(faces))
    data.update()
    return data


def ball(radius=1.0, segments=64):
    rows = segments // 2
    vertices = [(radius * math.sin(math.pi * r / rows) * math.cos(TAU * s / segments), radius * math.sin(math.pi * r / rows) * math.sin(TAU * s / segments), radius * math.cos(math.pi * r / rows)) for r in range(rows + 1) for s in range(segments)]
    faces = [(r * segments + s, (r + 1) * segments + s, (r + 1) * segments + (s + 1) % segments, r * segments + (s + 1) % segments) for r in range(rows) for s in range(segments)]
    return mesh(vertices, faces, True)


def box(x, y, z):
    x, y, z = x / 2, y / 2, z / 2
    corners = [(a, b, c) for a in (-x, x) for b in (-y, y) for c in (-z, z)]
    return mesh(corners, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)])


def pyramid(size, height):
    s = size / 2
    return mesh([(-s, -s, 0), (s, -s, 0), (s, s, 0), (-s, s, 0), (0, 0, height)], [(3, 2, 1, 0), (0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)])


def torus(major, minor, segments=96, sides=28, tint=None):
    vertices, tints = [], []
    for s in range(segments):
        a = TAU * s / segments
        for k in range(sides):
            b = TAU * k / sides
            r = major + minor * math.cos(b)
            vertices.append((r * math.cos(a), r * math.sin(a), minor * math.sin(b)))
            tints.append(tint(s / segments) if tint else (1, 1, 1, 1))
    faces = [(s * sides + k, ((s + 1) % segments) * sides + k, ((s + 1) % segments) * sides + (k + 1) % sides, s * sides + (k + 1) % sides) for s in range(segments) for k in range(sides)]
    return mesh(vertices, faces, True, tints)


def lathe(profile, segments=64, smooth=True):
    """Turns (radius, height) points around the z axis."""
    vertices = [(r * math.cos(TAU * s / segments), r * math.sin(TAU * s / segments), z) for r, z in profile for s in range(segments)]
    faces = [(i * segments + s, i * segments + (s + 1) % segments, (i + 1) * segments + (s + 1) % segments, (i + 1) * segments + s) for i in range(len(profile) - 1) for s in range(segments)]
    return mesh(vertices, faces, smooth)


def rounded(profile, steps=6):
    """Catmull-Rom through a lathe profile."""
    points, out = [profile[0], *profile, profile[-1]], []
    for i in range(1, len(points) - 2):
        for k in range(steps):
            t = k / steps
            out.append(tuple(max(0.0, 0.5 * (2 * points[i][a] + (points[i + 1][a] - points[i - 1][a]) * t + (2 * points[i - 1][a] - 5 * points[i][a] + 4 * points[i + 1][a] - points[i + 2][a]) * t * t + (3 * points[i][a] - points[i - 1][a] - 3 * points[i + 1][a] + points[i + 2][a]) * t ** 3)) if a == 0 else 0.5 * (2 * points[i][a] + (points[i + 1][a] - points[i - 1][a]) * t + (2 * points[i - 1][a] - 5 * points[i][a] + 4 * points[i + 1][a] - points[i + 2][a]) * t * t + (3 * points[i][a] - points[i - 1][a] - 3 * points[i + 1][a] + points[i + 2][a]) * t ** 3) for a in (0, 1)))
    return [*out, profile[-1]]


def sweep(points, profile, tint, smooth=True):
    """Extrudes profile(t) -> [(x, y)] along points; tint(t) colours each ring. Parallel transport, so no twist."""
    points = [Vector(p) for p in points]
    tangent = (points[1] - points[0]).normalized()
    normal = tangent.orthogonal().normalized()
    vertices, tints, count = [], [], 0
    for i, point in enumerate(points):
        ahead = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
        normal = (tangent.rotation_difference(ahead) @ normal).normalized()
        tangent = ahead
        side = tangent.cross(normal)
        t = i / (len(points) - 1)
        ring = profile(t)
        count = len(ring)
        vertices += [point + normal * x + side * y for x, y in ring]
        tints += [tint(t)] * count
    faces = [(i * count + k, i * count + (k + 1) % count, (i + 1) * count + (k + 1) % count, (i + 1) * count + k) for i in range(len(points) - 1) for k in range(count)]
    faces += [tuple(reversed(range(count))), tuple(range(len(vertices) - count, len(vertices)))]
    return mesh(vertices, faces, smooth, tints)


def circle(radius, sides=20):
    return [(radius * math.cos(TAU * k / sides), radius * math.sin(TAU * k / sides)) for k in range(sides)]


def hue(t, saturation=1.0, value=1.0):
    k = (t % 1) * 6
    f = [min(max(abs((k + o) % 6 - 3) - 1, 0), 1) for o in (0, 4, 2)]
    return (*[value * (1 - saturation + saturation * c) ** 1.6 for c in f], 1)


def cutout(outlines, depth, bevel=0.0):
    """Extrudes 2D outlines (the first is the outside, the rest are holes) standing on the xz plane."""
    curve = bpy.data.curves.new("cutout", "CURVE")
    curve.dimensions, curve.fill_mode = "2D", "BOTH"
    curve.extrude, curve.bevel_depth, curve.bevel_resolution = depth / 2, bevel, 1
    for outline in outlines:
        spline = curve.splines.new("POLY")
        spline.points.add(len(outline) - 1)
        for point, (x, y) in zip(spline.points, outline):
            point.co = (x, y, 0, 1)
        spline.use_cyclic_u = True
    return curve


def arch_outline(width, height, steps=28):
    r = width / 2
    return [(-r, 0), (r, 0), *[(r * math.cos(math.pi * k / steps), height - r + r * math.sin(math.pi * k / steps)) for k in range(steps + 1)]]


UPRIGHT = (math.pi / 2, 0, 0)


def fluted_column(height, radius, material, location, ball_material=None):
    flutes = [(radius * (1 - 0.09 * (0.5 + 0.5 * math.cos(TAU * k / 5)) ** 2) * math.cos(TAU * k / 100), radius * (1 - 0.09 * (0.5 + 0.5 * math.cos(TAU * k / 5)) ** 2) * math.sin(TAU * k / 100)) for k in range(100)]
    x, y, z = location
    add(sweep([(0, 0, h * height / 8) for h in range(9)], lambda t: [(a * (1 - 0.12 * t), b * (1 - 0.12 * t)) for a, b in flutes], lambda t: (1, 1, 1, 1), False), material, location)
    base = rounded([(radius * 1.5, 0), (radius * 1.55, 0.12 * radius), (radius * 1.45, 0.36 * radius), (radius * 1.12, 0.42 * radius), (radius * 1.22, 0.6 * radius), (radius * 1.0, 0.8 * radius)])
    add(lathe(base), material, location)
    add(lathe([(r, -h) for r, h in base][::-1]), material, (x, y, z + height + 0.1 * radius))
    add(box(radius * 3.2, radius * 3.2, radius * 0.4), material, (x, y, z + height + 0.3 * radius))
    add(box(radius * 3.4, radius * 3.4, radius * 0.4), material, (x, y, z + 0.1 * radius))
    if ball_material:
        add(ball(radius * 1.35), ball_material, (x, y, z + height + 1.8 * radius))


def figure(pose, material, location, rotation=0.0, scale=1.0, cell=0.022):
    """A mannequin of fused blobs. pose: joint name -> (x, y, z) with the body about 1.8 high."""
    meta = bpy.data.metaballs.new("figure")
    meta.resolution = meta.render_resolution = cell
    meta.threshold = 0.6
    bones = [("head", "head", 0.145, 0.145), ("crown", "crown", 0.13, 0.13), ("neck", "chest", 0.075, 0.09), ("chest", "waist", 0.185, 0.125), ("shoulder_l", "shoulder_r", 0.1, 0.1), ("waist", "hips", 0.125, 0.165), ("hip_l", "knee_l", 0.125, 0.082), ("knee_l", "foot_l", 0.085, 0.05), ("foot_l", "toe_l", 0.055, 0.045), ("hip_r", "knee_r", 0.125, 0.082), ("knee_r", "foot_r", 0.085, 0.05), ("foot_r", "toe_r", 0.055, 0.045), ("shoulder_l", "elbow_l", 0.078, 0.055), ("elbow_l", "hand_l", 0.056, 0.042), ("shoulder_r", "elbow_r", 0.078, 0.055), ("elbow_r", "hand_r", 0.056, 0.042)]
    for start, end, r0, r1 in bones:
        a, b = Vector(pose[start]), Vector(pose[end])
        steps = max(1, round((b - a).length / 0.035))
        for i in range(steps + 1):
            t = i / steps
            element = meta.elements.new()
            element.co = a.lerp(b, t)
            element.radius = 1.42 * (r0 + (r1 - r0) * t)
            element.stiffness = 2.6
    holder = bpy.data.objects.new("figure", meta)
    bpy.context.collection.objects.link(holder)
    bpy.context.view_layer.update()
    data = bpy.data.meshes.new_from_object(holder.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(holder)
    data.polygons.foreach_set("use_smooth", [True] * len(data.polygons))
    return add(data, material, location, (0, 0, rotation), scale, "figure")


STRIDE = {
    "crown": (0, -0.02, 1.76), "head": (0, -0.05, 1.68), "neck": (0, 0, 1.5), "chest": (0, 0, 1.32), "waist": (0, 0.02, 1.06), "hips": (0, 0, 0.93),
    "shoulder_l": (-0.19, 0, 1.4), "shoulder_r": (0.19, 0, 1.4), "hip_l": (-0.1, 0, 0.88), "hip_r": (0.1, 0, 0.88),
    "knee_l": (-0.12, -0.3, 0.58), "foot_l": (-0.12, -0.36, 0.1), "toe_l": (-0.13, -0.54, 0.05),
    "knee_r": (0.12, 0.08, 0.47), "foot_r": (0.12, 0.34, 0.16), "toe_r": (0.13, 0.24, 0.03),
    "elbow_l": (-0.46, -0.1, 1.5), "hand_l": (-0.66, -0.22, 1.76), "elbow_r": (0.44, -0.12, 1.2), "hand_r": (0.68, -0.36, 1.24),
}


def eyeball(radius, location, look, iris=("#0a1a6e", "#2f8cff", "#0c2c9c")):
    def build(n):
        coord = n("SeparateXYZ", i0=n("TexCoord").outputs["Object"]).outputs[2]
        noise = n("TexNoise", Vector=n("TexCoord").outputs["Object"], Scale=9.0 / radius).outputs[0]
        level = n.math("ADD", n.math("DIVIDE", coord, radius), n.math("MULTIPLY", n.math("SUBTRACT", noise, 0.5), 0.02))
        return n.ramp(level, [(0, "#ffffff"), (0.79, "#ffffff"), (0.8, iris[0]), (0.83, iris[1]), (0.9, iris[2]), (0.935, "#04040c")], True)
    rotation = Vector(look).to_track_quat("Z", "Y").to_euler()
    return add(ball(radius, 96), surface("eye", build, ambient=0.34, shine=0.18, rough=0.1), location, rotation)


def title(text, location, rotation, size, face, side, depth=0.16):
    curve = bpy.data.curves.new("title", "FONT")
    curve.body, curve.font = text, bpy.data.fonts.load(FONT)
    curve.size, curve.extrude, curve.bevel_depth, curve.bevel_resolution = size, depth, 0.022 * size, 1
    curve.align_x, curve.align_y = "CENTER", "CENTER"

    def build(n):
        normal = n("SeparateXYZ", i0=n("TexCoord").outputs["Normal"]).outputs[2]
        height = n("MapRange", i0=n("SeparateXYZ", i0=n("TexCoord").outputs["Object"]).outputs[1], i1=-0.42 * size, i2=0.42 * size).outputs[0]
        front = n.math("GREATER_THAN", normal, 0.9)
        return n("MixRGB", i0=front, i1=rgb(side), i2=n.ramp(height, face)).outputs[0]
    return add(curve, surface("title", build, ambient=0.42, shine=0.08, mirror=0.08), location, rotation)


def plain(material, z=0.0):
    s = 3000
    add(mesh([(-s, -s, 0), (s, -s, 0), (s, s, 0), (-s, s, 0)], [(0, 1, 2, 3)]), material, (0, 0, z))


def helix(turns, radius, rise, steps, center=(0, 0, 0), flare=0.0):
    x, y, z = center
    return [(x + (radius + flare * t) * math.cos(TAU * turns * t), y + (radius + flare * t) * math.sin(TAU * turns * t), z + rise * t) for t in (i / steps for i in range(steps + 1))]


# ---------------------------------------------------------------- rooms

VEINS_WHITE = [(0, "#4a4f6e"), (0.07, "#a9b0cc"), (0.24, "#eef0fa"), (0.6, "#ffffff"), (1, "#c3c9dd")]
VEINS_GREEN = [(0, "#e4fbe2"), (0.05, "#58c795"), (0.13, "#0b7a52"), (0.5, "#05553a"), (1, "#022a20")]
VEINS_RED = [(0, "#ffe4cf"), (0.05, "#ff9a78"), (0.14, "#d8301f"), (0.5, "#a81622"), (1, "#4f0714")]
VEINS_BLUE = [(0, "#f0f5ff"), (0.05, "#8fb0ff"), (0.14, "#2a55dc"), (0.5, "#1734a6"), (1, "#0a1660")]


def unproject(u, v, depth, size):
    """Picture position (0..1 from the top left, may lie outside) and distance -> world point."""
    view = bpy.context.scene.camera
    lens = view.data.lens / 36
    bpy.context.view_layer.update()
    return view.matrix_world @ Vector(((u - 0.5) / lens * depth, (0.5 - v) * size[1] / size[0] / lens * depth, -depth))


def serpent(tall):
    """Comes up from the plain. In the wide picture it leaves it; the part outside is rendered by job_escape."""
    keys = [(0.80, 0.70, 28), (0.785, 0.60, 23), (0.83, 0.50, 18), (0.90, 0.52, 14), (0.915, 0.66, 10.5), (0.88, 0.82, 7.6), (0.93, 0.97, 5.7), (1.03, 1.04, 4.8), (1.11, 0.97, 4.6), (1.125, 0.83, 4.5), (1.075, 0.75, 4.4), (1.03, 0.80, 4.4), (1.045, 0.875, 4.4)]
    if tall:
        keys = [(0.74, 0.64, 28), (0.72, 0.56, 23), (0.78, 0.5, 18), (0.86, 0.54, 14), (0.85, 0.66, 10.5), (0.74, 0.77, 7.4), (0.725, 0.87, 5.7), (0.83, 0.925, 5.0), (0.925, 0.86, 4.9), (0.915, 0.77, 4.8), (0.85, 0.765, 4.8), (0.835, 0.82, 4.8)]
    keys = [keys[0], *keys, keys[-1]]
    path, depths = [], []
    for i in range(1, len(keys) - 2):
        for k in range(26):
            t = k / 26
            u, v, depth = [0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3) for a, b, c, d in zip(*keys[i - 1:i + 3])]
            path.append(unproject(u, v, depth, TALL if tall else ROOM))
            depths.append(depth)
    count = len(path) - 1
    def ring(t):
        swell = math.sin(math.pi * min(1, t * 1.25) * 0.5) ** 0.8 * (1 - max(0, (t - 0.5) / 0.5) ** 2 * 0.86)
        return circle(0.108 * depths[round(t * count)] ** 0.7 * swell * (1 + 0.13 * abs(math.sin(math.pi * t * count / 5))) + 0.02, 28)
    stripes = [rgb("#ffcf00"), rgb("#e8231c"), rgb("#ffcf00"), rgb("#12109a")]
    skin = surface("serpent", attribute, shine=0.28, rough=0.12, mirror=0.06)
    add(sweep(path, ring, lambda t: stripes[int(t * count / 5) % 4]), skin)
    add(ball(0.1), metal("tip"), path[-1])


def room_landing(tall=False, near=False):
    """A door stands alone on the plain, on seven steps. Somebody made of mirror walks out of it."""
    reset()
    sky([(0, "#cfe0ff"), (0.05, "#7ea6ff"), (0.2, "#1f4fd8"), (0.5, "#2a1fae"), (0.9, "#3c0a78")], "#dfe8ff", 0.72, seed=3.1)
    sun((0.62, 0.55, -0.62))
    if tall:
        camera((1.3, -13.5, 2.5), (1.3, 0, 4.4), 33)
    elif near:
        camera((0.55, -13.5, 2.5), (0.55, 0, 3.9), 34)
    else:
        camera((0, -13.5, 2.5), (0, 0, 3.7), LANDING_LENS)
    left = 2.1 if tall else 1.7 if near else 0
    plain(floor_material("#ffffff", "#0b0b12", "#a9c2ff", 1.25))
    chrome, gold = metal("chrome"), surface("gold", "#f2b705", shine=0.3, mirror=0.22, tint="#fff0b0")
    stone = surface("stone", marble(VEINS_WHITE, 1.1), mirror=0.05)
    timber = surface("timber", wood())
    red = surface("red", "#e8231c")

    # Steps and door.
    for i in range(6):
        add(box(5.4 - i * 0.55, 4.4 - i * 0.55, 0.3), stone if i % 2 == 0 else surface("riser", marble(VEINS_GREEN, 1.0)), (2.3, 1.2 + i * 0.12, 0.15 + i * 0.3))
    top = 1.8
    frame = [arch_outline(2.9, 4.5), [(x, y + 0.02) for x, y in arch_outline(2.1, 4.02)]]
    add(cutout(frame, 0.55, 0.05), gold, (2.3, 2.3, top), UPRIGHT)
    # What is behind the door is another sky, and it is morning there.
    def beyond(n):
        coord = n("TexCoord").outputs["Object"]
        height = n("MapRange", i0=n("SeparateXYZ", i0=coord).outputs[1], i1=0.0, i2=4.0).outputs[0]
        noise = n("TexNoise", Vector=n("Mapping", i0=coord, Scale=(0.7, 2.2, 1)).outputs[0], Scale=1.3, Detail=5.0, Distortion=0.8).outputs[0]
        return n("MixRGB", i0=n("MapRange", i0=noise, i1=0.48, i2=0.62).outputs[0], i1=n.ramp(height, [(0, "#1d8f3a"), (0.16, "#4fc23d"), (0.17, "#fff6b8"), (0.6, "#ffd21f"), (1, "#ff9d00")]), i2=(1, 1, 1, 1)).outputs[0]
    add(cutout([arch_outline(2.12, 4.03)], 0.02), surface("beyond", beyond, ambient=1.0, shine=0), (2.3, 2.42, top), UPRIGHT)
    figure(STRIDE, chrome, (2.15, 1.2, top), -0.35, 1.66)

    # A colonnade that goes to the horizon, each column cut from a different log.
    for i in range(12):
        fluted_column(4.6, 0.46, timber if i % 2 == 0 else stone, (left - 6.4, -2.6 + i * 5.2, 0), red if i % 2 == 0 else gold)
        if i % 3 != 2:
            add(box(0.7, 4.4, 0.34), timber, (left - 6.4, i * 5.2, 5.05))

    # The other sleepers, far away.
    for x, y, turn in ((-1.7, 13, 0.4), (6.8, 21, -0.7), (-3.2, 36, 0.2), (11.5, 46, 0.9), (1.2, 62, 0)):
        figure(STRIDE, red, (x, y, 0), turn, 1.5)

    planet_at = (112, 300, 158) if tall else (112, 300, 100) if near else (150, 300, 118)
    planet = surface("planet", bands([(0, "#7a1a5e"), (0.35, "#e0593a"), (0.6, "#ffcf7a"), (0.8, "#b03a6a"), (1, "#5a1060")], 0.05, 3.5, 0.4), ambient=0.12)
    add(ball(34), planet, planet_at, (0.4, 0.5, 0))
    ring = lathe([(46, 0), (52, 0.1), (53, 0.1), (62, 0)], 128)
    def grooves(n):
        parts = n("SeparateXYZ", i0=n("TexCoord").outputs["Object"]).outputs
        radius = n.math("SQRT", n.math("ADD", n.math("MULTIPLY", parts[0], parts[0]), n.math("MULTIPLY", parts[1], parts[1])))
        return n.ramp(n("MapRange", i0=radius, i1=46.0, i2=62.0).outputs[0], [(0, "#f3e2b0"), (0.2, "#b98a5e"), (0.35, "#fff1cf"), (0.55, "#7d4a68"), (0.65, "#f3d59a"), (1, "#c98a6a")], True)
    add(ring, surface("ring", grooves, shine=0), planet_at, (1.25, 0.42, 0))

    # Things that hang in the air because nobody typed a floor for them.
    rainbow = surface("rainbow", attribute, shine=0.14)
    strip = [(0.34, 0.03), (-0.34, 0.03), (-0.34, -0.03), (0.34, -0.03)]
    path = [(left * 0.6 - 2.9 + 1.15 * math.cos(TAU * 2.6 * t) * (1.1 - 0.5 * t), 4 + 1.15 * math.sin(TAU * 2.6 * t) * (1.1 - 0.5 * t), 0.75 + 4.1 * t) for t in (i / 170 for i in range(171))]
    add(sweep(path, lambda t: strip, lambda t: hue(t * 0.83), False), rainbow)
    add(ball(0.52), glass("glass"), (left * 0.6 - 2.9, 4, 5.4))
    eyeball(0.72, (left * 0.95 - 3.55, -6.1, 1.35), (0.55, -0.75, 0.05))
    add(ball(0.5), chrome, (0.45, -4.2, 0.5) if near else (left * 0.75 - 1.35, -6.4, 0.5))
    add(pyramid(0.8, 0.95), surface("blue", "#1636e0", mirror=0.1), (left * 0.8 - 0.35, -7.3, 0), (0, 0, 0.5))
    knot = surface("teal", "#00b8a9", shine=0.3, mirror=0.12)
    add(torus(0.75, 0.2), knot, (7.6, 3.5, 5.2), (1.2, 0.3, 0.2))
    add(torus(0.75, 0.2), gold, (8.45, 3.5, 4.9), (0.2, 0.5, 0.2))
    add(pyramid(3, 3.6), surface("inverted", marble(VEINS_RED, 1.1), mirror=0.05), (-1.2, 26, 9.4), (math.pi, 0, 0.6))
    obelisk = surface("obelisk", marble(VEINS_BLUE, 0.5), mirror=0.06)
    for x, y, h in ((13, 16, 7), (19, 30, 10), (9.5, 40, 8), (28, 54, 13)):
        add(box(1.5, 1.5, h), obelisk, (x, y, h / 2), (0, 0, 0.5))
        add(pyramid(1.5, 1.4), gold, (x, y, h), (0, 0, 0.5))
    serpent(tall)
    gilt = [(0, "#ff8a00"), (0.3, "#ffe14a"), (0.5, "#fffbe0"), (0.53, "#c01c00"), (0.72, "#ff9d00"), (1, "#fff3a0")]
    if tall:
        title("ORBIS", (-0.15, -2.2, 8.35), (math.pi / 2 + 0.05, 0, 0.13), 1.75, gilt, "#8a0f1c")
        title("SOMNI", (0.75, -2.2, 6.75), (math.pi / 2 + 0.05, 0, 0.13), 1.75, gilt, "#8a0f1c")
    elif near:
        title("ORBIS", (-1.75, -3.0, 6.3), (math.pi / 2 + 0.03, 0, 0.13), 1.55, gilt, "#8a0f1c")
        title("SOMNI", (-1.3, -3.0, 4.95), (math.pi / 2 + 0.03, 0, 0.13), 1.55, gilt, "#8a0f1c")
    else:
        title("ORBIS SOMNI", (-0.8, -2.2, 6.3), (math.pi / 2 - 0.02, 0, 0.13), 1.56, gilt, "#8a0f1c")


def room_corridor():
    """Twelve arches in a row. Each one leans a little more than the one before."""
    reset()
    sky([(0, "#ffe9a8"), (0.1, "#f2b93a"), (0.35, "#0f8f86"), (1, "#053b57")], "#fff4cf", 0.7, seed=8.4)
    sun((0.45, 0.7, -0.5))
    camera((1.2, -12.4, 3.0), (0.25, 6, 2.75), 25)
    plain(floor_material("#f4e6c8", "#8c1420", "#f0cf84", 1.25, 0.12), -4.2)
    kinds = [surface("a", marble(VEINS_GREEN, 0.4), mirror=0.06), surface("b", wood("#d99548", "#6b2d10", 1.1)), surface("c", marble(VEINS_WHITE, 0.4), mirror=0.05), surface("d", marble(VEINS_BLUE, 0.6))]
    tile_light, tile_dark = surface("light", "#fbf6e6", mirror=0.12, shine=0), surface("dark", "#14141c", mirror=0.12, shine=0)
    centre = Vector((0, 0, 2.7))
    for i in range(15):
        lean = Matrix.Translation(centre) @ Matrix.Rotation(math.radians(9.5 * i), 4, "Y") @ Matrix.Translation(-centre)
        y = -4.6 + i * 2.6
        parts = [add(cutout([[(-3.1, -0.4), (3.1, -0.4), (3.1, 5.9), (-3.1, 5.9)], arch_outline(4.4, 5.1)], 0.6, 0.05), kinds[i % 4], (0, y, 0), UPRIGHT)]
        for x in range(-2, 2):
            for d in range(2):
                parts.append(add(box(1.1, 1.3, 0.12), tile_light if (x + d) % 2 else tile_dark, (x * 1.1 + 0.55, y + d * 1.3, -0.06)))
        for part in parts:
            bpy.context.view_layer.update()
            part.matrix_world = lean @ part.matrix_world
    figure(STRIDE, metal("chrome"), (-0.95, -3.2, 0), 2.7, 1.3)
    for x, y in ((7.5, 3), (9.2, 9.5), (10.6, 17), (12.5, 27)):
        figure(STRIDE, surface("queue", "#1636e0", shine=0.3), (x, y, -4.2), -0.6, 1.5)
    red, gold = surface("red", "#e8231c", shine=0.25), surface("gold", "#f2b705", shine=0.3, mirror=0.2)
    add(ball(0.62), red, (1.15, -4.6, 0.62))
    add(ball(0.36), gold, (0.4, 1.4, 2.9))
    add(ball(0.5), glass("glass"), (-0.5, 7.5, 3.1))
    add(ball(1.5), metal("mirror"), (0, 34, 2.7))
    for x, y, z, r in ((-9, 9, 6.5, 1.1), (9.4, 14, 1.5, 1.6), (-11, 22, 1, 2), (12, 30, 9, 1.8)):
        add(ball(r), gold if x < 0 else red, (x, y, z))
    add(pyramid(5, 6), kinds[0], (15, 32, -4.2), (0, 0, 0.4))
    add(pyramid(7, 8), kinds[1], (-20, 44, -4.2), (0, 0, 0.2))


def room_lagoon():
    """The sea is a mirror with a wave added. A temple keeps its own piece of ground."""
    reset()
    sky([(0, "#f4fff0"), (0.06, "#a6f0c0"), (0.22, "#22b07d"), (0.5, "#0b5f86"), (1, "#141a66")], "#ffffff", 0.66, seed=5.3)
    sun((-0.6, 0.6, -0.55))
    camera((0, -13, 2.2), (0, 0, 3.0), 27)
    water = bpy.data.materials.new("water")
    n = Nodes(water.node_tree)
    coord = n("TexCoord").outputs["Object"]
    wave = n("TexNoise", Vector=n("Mapping", i0=coord, Scale=(0.35, 1.5, 1)).outputs[0], Scale=0.8, Detail=1.0).outputs[0]
    bump = n("Bump", Strength=0.35, Distance=0.35, Height=wave).outputs[0]
    mirror = n("BsdfAnisotropic", i0=rgb("#7fd0d8"), i1=0.0, Normal=bump).outputs[0]
    n("OutputMaterial", i0=n("AddShader", i0=mirror, i1=n("Emission", i0=rgb("#04304a"), i1=1.0).outputs[0]).outputs[0])
    plain(water)
    chrome, gold = metal("chrome"), surface("gold", "#f2b705", shine=0.3, mirror=0.22, tint="#fff0b0")
    stone, green = surface("stone", marble(VEINS_WHITE, 0.6), mirror=0.05), surface("serpentine", marble(VEINS_GREEN, 0.5), mirror=0.05)

    # Floating ground with a round temple on it.
    rng = random.Random(7)
    x0, y0, z0 = 3.4, 2.5, 3.1
    rock = lathe([(0.02, -2.6), (0.35, -2.2), (0.8, -1.7), (1.5, -1.05), (2.2, -0.5), (2.65, -0.12), (2.7, 0), (0, 0)], 22, False)
    for vertex in rock.vertices:
        if vertex.co.z < -0.05:
            vertex.co *= 1 + rng.uniform(-0.17, 0.17)
    add(rock, surface("rock", marble([(0, "#3d1d10"), (0.2, "#8a4b26"), (0.8, "#c98a4e")], 1.4), shine=0), (x0, y0, z0))
    add(lathe([(2.72, 0), (2.72, 0.12), (0, 0.12)], 48, False), surface("grass", "#27b02a", shine=0), (x0, y0, z0))
    for i, r in enumerate((2.2, 2.0, 1.8)):
        add(lathe([(r, 0), (r, 0.14), (0, 0.14)], 64, False), stone, (x0, y0, z0 + 0.12 + i * 0.14))
    for i in range(8):
        a = TAU * i / 8 + 0.2
        fluted_column(1.9, 0.17, stone, (x0 + 1.45 * math.cos(a), y0 + 1.45 * math.sin(a), z0 + 0.55))
    add(lathe([(1.25, 0), (1.78, 0), (1.78, 0.26), (1.86, 0.3), (1.86, 0.38), (0, 0.38)], 64, False), stone, (x0, y0, z0 + 2.55))
    add(lathe(rounded([(1.62, 0), (1.55, 0.45), (1.25, 0.95), (0.7, 1.35), (0, 1.5)])), surface("dome", "#1f3fe0", shine=0.3, mirror=0.15), (x0, y0, z0 + 2.92))
    add(ball(0.2), gold, (x0, y0, z0 + 4.55))
    figure(STRIDE, surface("red", "#e8231c", shine=0.3), (x0, y0, z0 + 0.55), 0.2, 0.86)

    # A shape that has not decided yet.
    meta = bpy.data.metaballs.new("morph")
    meta.resolution = meta.render_resolution = 0.05
    for x, y, z, r in ((0, 0, 0.2, 1.5), (0.25, 0, 1.4, 1.15), (-0.35, 0.1, 2.4, 1.0), (-0.95, 0, 3.1, 0.7), (-1.5, -0.1, 2.75, 0.5), (0.75, 0, 2.75, 0.62), (1.2, 0, 3.45, 0.5), (1.15, 0, 4.15, 0.36), (-1.3, 0, 0.9, 0.62), (-1.95, 0, 1.35, 0.42)):
        element = meta.elements.new()
        element.co, element.radius = (x, y, z), r * 1.3
    add(meta, chrome, (-3.3, -1.5, -0.1))
    add(ball(0.3), chrome, (-5.75, -1.5, 2.6))
    add(ball(0.2), chrome, (-1.95, -1.5, 5.0))
    eyeball(0.46, (-3.25, -2.3, 1.95), (0.5, -1, 0.1), ("#3a0a52", "#b04cff", "#5a1590"))

    add(pyramid(5, 4.6), gold, (-9.5, 14, -0.5), (0, 0, 0.5))
    add(pyramid(8, 7.4), green, (13, 30, -0.7), (0, 0, 0.3))
    for i in range(7):
        add(torus(0.85, 0.17), [gold, surface("r", "#e8231c", shine=0.3), surface("v", "#7a28d8", shine=0.3)][i % 3], (-0.9 + i * 0.32, 5 + i * 3.2, 0.25), (math.pi / 2, 0, 0.25 + i * 0.12))
    for i in range(5):
        add(cutout([arch_outline(3.2, 4.4), arch_outline(2.2, 3.7)], 0.7, 0.04), stone, (-6 + i * 0.6, 20 + i * 7, -0.2), (math.pi / 2, 0, 0.1))
    add(ball(26), surface("moon", marble([(0, "#7d84b4"), (0.12, "#b9c0e4"), (0.4, "#eef0ff"), (1, "#a4acd8")], 0.06, 0.6), ambient=0.1), (-90, 260, 98))


PAWN = [(0, 0), (0.62, 0), (0.66, 0.1), (0.6, 0.24), (0.5, 0.3), (0.52, 0.4), (0.34, 0.56), (0.24, 0.9), (0.2, 1.2), (0.36, 1.27), (0.37, 1.34), (0.2, 1.4), (0.3, 1.52), (0.36, 1.72), (0.3, 1.92), (0.14, 2.05), (0, 2.08)]
QUEEN = [(0, 0), (0.8, 0), (0.84, 0.14), (0.76, 0.32), (0.62, 0.4), (0.64, 0.54), (0.42, 0.78), (0.3, 1.3), (0.25, 2.1), (0.27, 2.5), (0.5, 2.6), (0.5, 2.7), (0.32, 2.78), (0.34, 2.95), (0.56, 3.5), (0.5, 3.56), (0.34, 3.46), (0.16, 3.62), (0, 3.66)]
BISHOP = [(0, 0), (0.7, 0), (0.74, 0.12), (0.66, 0.28), (0.54, 0.35), (0.56, 0.47), (0.36, 0.68), (0.25, 1.15), (0.21, 1.8), (0.42, 1.9), (0.42, 1.99), (0.24, 2.06), (0.36, 2.3), (0.38, 2.52), (0.24, 2.86), (0.1, 3.04), (0.14, 3.14), (0, 3.24)]


def room_game():
    """A game with no other player, at night, on a board without an edge."""
    reset()
    sky([(0, "#8f7bff"), (0.04, "#5a2fd0"), (0.18, "#26107a"), (0.45, "#0c0638"), (1, "#03020f")], "#6a2fb8", 0.5, stars=True, seed=1.7)
    sun((0.75, 0.42, -0.5))
    camera((0, -9, 1.75), (0.1, 0, 2.35), 26)
    plain(floor_material("#f4f6ff", "#101a78", "#6a55e0", 2.0, 0.26, 90))
    white = surface("white", marble(VEINS_WHITE, 1.1), mirror=0.06)
    red = surface("red", marble(VEINS_RED, 0.8), mirror=0.08)
    gold = surface("gold", "#f2b705", shine=0.3, mirror=0.22, tint="#fff0b0")
    clear, chrome = glass("clear"), metal("chrome")
    def piece(profile, material, x, y, scale=1.0, tilt=(0, 0, 0)):
        return add(lathe(rounded(profile), 72), material, (x, y, 0 if not any(tilt) else 0.75 * scale), tilt, scale)
    piece(QUEEN, red, -3, 1, 1.32)
    for i in range(9):
        a = TAU * i / 9
        add(ball(0.11), gold, (-3 + 0.7 * math.cos(a), 1 + 0.7 * math.sin(a), 4.76))
    piece(BISHOP, clear, 1, -1, 1.1)
    piece(PAWN, white, 3.05, -3, 0.95)
    piece(PAWN, red, -1, 5)
    piece(PAWN, red, -5, 5)
    piece(PAWN, white, 5, 3)
    piece(BISHOP, white, 7, 7, 1.2)
    piece(QUEEN, white, 3, 11, 1.3)
    piece(BISHOP, red, -9, 11, 1.2)
    piece(PAWN, white, -3, 15)
    piece(PAWN, red, 11, 17)
    piece(PAWN, gold, -4.6, -3.2, 0.72, (0, math.pi / 2, 0.7))
    figure(STRIDE, chrome, (-1.05, -3.6, 0), 0.4, 0.95)
    # The clock of the game: a face with every hour and no hands.
    add(torus(1.55, 0.17), gold, (4.9, 9, 5.7), (math.pi / 2, 0, -0.25))
    face = lathe([(0, 0), (1.5, 0), (1.5, -0.12), (0, -0.12)], 96, False)
    add(face, surface("face", "#fff8e6", ambient=0.5, shine=0), (4.9, 9, 5.7), (math.pi / 2, 0, -0.25))
    turn = Matrix.Translation((4.9, 9, 5.7)) @ Matrix.Rotation(-0.25, 4, "Z") @ Matrix.Rotation(math.pi / 2, 4, "X")
    ink = surface("ink", "#101018", shine=0)
    for i in range(60):
        big = i % 5 == 0
        mark = add(box(0.3 if big else 0.1, 0.085 if big else 0.03, 0.04), ink)
        mark.matrix_world = turn @ Matrix.Rotation(TAU * i / 60, 4, "Z") @ Matrix.Translation((1.2 if big else 1.32, 0, 0.03))
    for i in range(5):
        add(torus(0.5 - i * 0.05, 0.1), [gold, chrome][i % 2], (-0.5 + i * 0.5, 7, 7.6 - i * 0.6), (0.2 + 1.35 * (i % 2), 0.6, 0.3))
    add(ball(20), surface("world", marble([(0, "#e9f6ff"), (0.1, "#1e86d8"), (0.3, "#0a4d9c"), (0.42, "#1b9a5a"), (1, "#7a6a2a")], 0.05, 0.5), ambient=0.06), (-45, 200, 78))


# ---------------------------------------------------------------- console parts, seen from above; 1 unit = 100 px

def bench(width, height):
    """Straight-down camera over a width x height px table, with the light at the top left."""
    reset()
    sky(CHROME_SKY, "#ffffff", 0.8, seed=2.0)
    sun((0.55, -0.6, -0.75), 3.0)
    camera((0, 0, 40), (0, 0, 0), ortho=max(width, height) / 100)


def brushed(name, color="#c4ccd6", mirror=0.12):
    def build(n):
        coord = n("Mapping", i0=n("NewGeometry").outputs["Position"], Scale=(3, 90, 3)).outputs[0]
        noise = n("TexNoise", Vector=coord, Scale=1.0, Detail=3.0).outputs[0]
        return n("MixRGB", {"blend_type": "MULTIPLY"}, i0=1.0, i1=rgb(color), i2=n.ramp(noise, [(0.3, "#c9ced8"), (0.7, "#ffffff")])).outputs[0]
    return surface(name, build, ambient=0.2, shine=0.14, rough=0.25, mirror=mirror)


def moulding(half, profile, material, z=0.0):
    """A square picture frame: profile is (distance from the outer edge, height) in px."""
    points = [((half - d) / 100 * math.sqrt(2), h / 100) for d, h in profile]
    return add(lathe(points, 4, False), material, (0, 0, z), (0, 0, math.pi / 4))


def rect(width, height, x=0.0, y=0.0):
    w, h = width / 200, height / 200
    return [(x - w, y - h), (x + w, y - h), (x + w, y + h), (x - w, y + h)]


def bolt(x, y, radius, material, turn):
    add(lathe(rounded([(radius, 0), (radius * 0.96, radius * 0.3), (radius * 0.6, radius * 0.55), (0, radius * 0.62)], 5), 40), material, (x, y, 0.1))
    add(box(radius * 1.5, radius * 0.26, 0.02), surface("slot", "#20140a", ambient=0.1, shine=0), (x, y, 0.1 + radius * 0.62), (0, 0, turn))


def job_frames():
    # Viewport frame: 192 px, sliced at 40.
    bench(192, 192)
    silver, gold = brushed("silver"), surface("brass", "#e8ae1c", shine=0.3, mirror=0.25, tint="#fff0b0")
    moulding(96, [(0, 0), (6, 9), (8, 10), (24, 10), (26, 8)], silver)
    moulding(96, [(26, 8), (26, 2), (29, 2), (29, 8)], surface("groove", "#0b0b12", shine=0))
    moulding(96, [(29, 6), (30.2, 9.4), (32.5, 11), (34.8, 9.4), (36, 6)], gold)
    moulding(96, [(36, 6), (40, -4)], surface("lip", "#39405a", shine=0))
    for i, (x, y) in enumerate(((-1, 1), (1, 1), (1, -1), (-1, -1))):
        bolt(x * 0.8, y * 0.8, 0.062, gold, 0.4 + i * 1.1)
    render("frame", 192, 192, True)

    # Panel frame: 96 px, sliced at 14.
    bench(96, 96)
    moulding(48, [(0, 0), (4, 6), (8, 6), (10, 3)], brushed("silver"))
    moulding(48, [(10, 3), (14, -3)], surface("lip", "#4b5470", shine=0))
    render("panel", 96, 96, True)

    # Plate for keys and buttons: 96 px, sliced at 12, filled.
    for name, color in (("plate", "#d3dae4"), ("plate-red", "#d8281a")):
        bench(96, 96)
        moulding(48, [(0, 0), (1, 0), (7, 8), (9, 8.6), (11, 8.6), (48, 8.6)], brushed(name, color, 0.08))
        render(name, 96, 96)


def job_stone():
    """Seamless marble: the noise is read on a torus in four dimensions."""
    name, stops, size = "marble", [(0, "#6f55b8"), (0.05, "#472a8c"), (0.16, "#2f1769"), (0.5, "#220e52"), (1, "#160736")], 0.3
    bench(320, 320)

    def build(n):
        parts = n("SeparateXYZ", i0=n("TexCoord").outputs["Object"]).outputs
        around = [n.math(f, n.math("MULTIPLY", parts[axis], TAU / 3.2)) for axis in (0, 1) for f in ("COSINE", "SINE")]
        place = n("CombineXYZ", i0=around[0], i1=around[1], i2=around[2]).outputs[0]
        noise = n("TexNoise", {"noise_dimensions": "4D"}, Vector=place, W=around[3], Scale=size * 2, Detail=8.0, Roughness=0.6, Distortion=1.1).outputs[0]
        return n.ramp(n.math("MULTIPLY", n.math("ABSOLUTE", n.math("SUBTRACT", noise, 0.5)), 5.0), stops)
    add(mesh([(-2, -2, 0), (2, -2, 0), (2, 2, 0), (-2, 2, 0)], [(0, 1, 2, 3)]), surface("stone", build, ambient=1.0, shine=0))
    bpy.context.scene.objects["sun"].data.energy = 0
    render(name, 320, 320)


def job_keys():
    """Transport keys, 64 x 52 each: back, play, pause, next."""
    bench(256, 52)
    silver, ink = brushed("silver", "#d3dae4", 0.08), surface("ink", "#14142a", shine=0.2)
    def triangle(x, direction, size=9):
        s = size / 100
        return [(x - direction * s * 0.8, -s), (x + direction * s, 0), (x - direction * s * 0.8, s)][::direction]
    symbols = [[rect(4, 20, -0.1), triangle(0.02, -1)], [triangle(0.0, 1, 11)], [rect(6, 20, -0.06), rect(6, 20, 0.06)], [triangle(-0.02, 1), rect(4, 20, 0.1)]]
    for i, shapes in enumerate(symbols):
        x = -0.96 + i * 0.64
        add(cutout([rect(64, 52)], 0.02), surface("well", "#0b0b12", shine=0), (x, 0, -0.2))
        add(cutout([rect(48, 36)], 0.06, 0.055), silver, (x, 0, 0))
        for shape in shapes:
            add(cutout([shape], 0.03, 0.012), ink, (x, 0, 0.1))
    render("keys", 256, 52)


def job_disc():
    bench(240, 240)
    ring = [(1.18, 0), (1.16, 0.09), (1.12, 0.1), (1.08, 0.07), (1.04, -0.12)]
    add(lathe(ring, 160), brushed("silver"))
    add(lathe([(1.05, -0.12), (0, -0.12)], 96, False), surface("well", "#0b0b12", shine=0))

    def sheen(n):
        parts = n("SeparateXYZ", i0=n("TexCoord").outputs["Object"]).outputs
        angle = n.math("ARCTAN2", parts[1], parts[0])
        glint = n.math("POWER", n.math("ABSOLUTE", n.math("COSINE", n.math("ADD", angle, -0.75))), 5.0)
        radius = n.math("SQRT", n.math("ADD", n.math("MULTIPLY", parts[0], parts[0]), n.math("MULTIPLY", parts[1], parts[1])))
        spectrum = n.ramp(n.math("FRACT", n.math("ADD", n.math("MULTIPLY", angle, 0.95), n.math("MULTIPLY", radius, 0.8))), [(0, "#ff5a4a"), (0.2, "#ffe14a"), (0.4, "#5fe08a"), (0.6, "#58b4ff"), (0.8, "#a07bff"), (1, "#ff5a4a")])
        grey = n.ramp(glint, [(0, "#7f8798"), (0.5, "#cfd5e0"), (1, "#ffffff")])
        return n("MixRGB", i0=n.math("MULTIPLY", glint, 0.62), i1=grey, i2=spectrum).outputs[0]
    add(lathe([(1.0, 0), (1.0, 0.012), (0.15, 0.012), (0.15, 0)], 160, False), surface("disc", sheen, ambient=0.75, shine=0), (0, 0, -0.06))
    add(lathe(rounded([(0.12, 0), (0.12, 0.08), (0.07, 0.12), (0, 0.13)]), 48), metal("hub"), (0, 0, -0.06))
    render("disc", 240, 240, True)

    bench(72, 72)
    grip = lathe([(0.3, 0), (0.3, 0.05), (0.24, 0.22), (0.2, 0.24), (0, 0.24)], 48, False)
    add(lathe([(0.34, 0), (0.34, 0.02), (0, 0.02)], 64, False), surface("skirt", "#101018", shine=0.2))
    add(grip, brushed("knob"))
    add(box(0.035, 0.15, 0.02), surface("mark", "#e8231c", ambient=0.6, shine=0), (0.08, 0.1, 0.25), (0, 0, -0.66))
    render("knob", 72, 72, True)


def icon_scene(target=1.0, lens=66, distance=8.0):
    reset()
    sky([(0, "#cfe0ff"), (0.1, "#7ea6ff"), (0.4, "#1f4fd8"), (1, "#3c0a78")], "#ffffff", 0.7, seed=3.1)
    sun((0.55, 0.6, -0.7))
    camera((-2.6, -distance, target + 1.7), (0, 0, target), lens)


def job_icons():
    stone, green = (lambda: surface("stone", marble(VEINS_WHITE, 1.2))), (lambda: surface("green", marble(VEINS_GREEN, 1.1), mirror=0.06))
    gold = lambda: surface("gold", "#f2b705", shine=0.3, mirror=0.22, tint="#fff0b0")

    icon_scene(1.45)
    for i in range(3):
        add(box(2.9 - i * 0.55, 2.4 - i * 0.55, 0.28), stone() if i % 2 == 0 else green(), (0, i * 0.12, 0.14 + i * 0.28))
    add(cutout([arch_outline(1.7, 2.5), [(x, y + 0.02) for x, y in arch_outline(1.15, 2.2)]], 0.4, 0.04), gold(), (0, 0.3, 0.84), UPRIGHT)
    add(cutout([arch_outline(1.17, 2.21)], 0.02), surface("beyond", lambda n: n.ramp(n("MapRange", i0=n("SeparateXYZ", i0=n("TexCoord").outputs["Object"]).outputs[1], i1=0.0, i2=2.2).outputs[0], [(0, "#25a53a"), (0.24, "#4fd23d"), (0.25, "#fff6b8"), (1, "#ff9d00")]), ambient=1, shine=0), (0, 0.4, 0.84), UPRIGHT)
    add(ball(0.3), metal("chrome"), (-0.75, -1.2, 0.3))
    render("icon-1", 176, 176, True)

    icon_scene(1.5)
    for i, material in enumerate((green(), surface("wood", wood("#e0a058", "#7a3512", 2.4)), stone(), surface("blue", marble(VEINS_BLUE, 1.2)))):
        turn = Matrix.Translation((0, 0, 1.5)) @ Matrix.Rotation(math.radians(24 * i), 4, "Y") @ Matrix.Translation((0, 0, -1.5))
        size = 1 - i * 0.05
        part = add(cutout([[(-1.35 * size, 0), (1.35 * size, 0), (1.35 * size, 3), (-1.35 * size, 3)], [(x, y + 0.25) for x, y in arch_outline(1.9 - i * 0.12, 2.45 - i * 0.1)]], 0.4, 0.04), material)
        part.matrix_world = turn @ Matrix.Translation((0, i * 0.75 - 0.9, 0)) @ Matrix.Rotation(math.pi / 2, 4, "X")
    add(ball(0.42), surface("red", "#e8231c", shine=0.3), (0, -0.6, 0.72))
    render("icon-2", 176, 176, True)

    icon_scene(0.35)
    add(lathe([(0.02, -1.7), (0.5, -1.1), (1.1, -0.5), (1.55, 0), (0, 0)], 11, False), surface("rock", marble([(0, "#3d1d10"), (0.2, "#8a4b26"), (0.8, "#c98a4e")], 1.6), shine=0))
    add(lathe([(1.57, 0), (1.57, 0.1), (0, 0.1)], 48, False), surface("grass", "#27b02a", shine=0))
    add(lathe([(1.25, 0.1), (1.25, 0.24), (0, 0.24)], 48, False), stone())
    for i in range(6):
        fluted_column(0.95, 0.13, stone(), (0.86 * math.cos(TAU * i / 6), 0.86 * math.sin(TAU * i / 6), 0.24))
    add(lathe([(1.1, 1.32), (1.1, 1.52), (0, 1.52)], 48, False), stone())
    add(lathe(rounded([(1, 1.52), (0.92, 1.85), (0.6, 2.2), (0, 2.35)])), surface("dome", "#1f3fe0", shine=0.3, mirror=0.15))
    add(ball(0.13), gold(), (0, 0, 2.42))
    render("icon-3", 176, 176, True)

    icon_scene(1.75, 62)
    add(lathe(rounded(QUEEN), 72), surface("red", marble(VEINS_RED, 1.3), mirror=0.08), (0.15, 0, 0), scale=0.98)
    for i in range(9):
        add(ball(0.1), gold(), (0.15 + 0.53 * math.cos(TAU * i / 9), 0.53 * math.sin(TAU * i / 9), 3.52))
    add(lathe(rounded(PAWN), 72), stone(), (-1.0, -1.1, 0), scale=0.8)
    render("icon-4", 176, 176, True)

    # Studio mark: a mirror dish that looks at a red ball.
    icon_scene(0.05, 92)
    dish = [(r / 20, 0.55 * (r / 20) ** 2) for r in range(1, 27)]
    add(lathe(dish + [(1.32, 0.98)] + [(r, h - 0.07) for r, h in dish[::-1]], 96), metal("chrome"), (0.1, 0.2, -0.5), (0.75, -0.5, 0))
    add(ball(0.33), surface("red", "#e8231c", shine=0.3), (-0.35, -0.75, 0.55))
    add(torus(1.32, 0.06), gold(), tuple(Vector((0.1, 0.2, -0.5)) + Matrix.Rotation(-0.5, 3, "Y") @ Matrix.Rotation(0.75, 3, "X") @ Vector((0, 0, 0.94))), (0.75, -0.5, 0))
    render("mark", 176, 176, True)


TURN_FRAMES = 24


def job_turn():
    """The sleeper as a coarse wire model on a turntable."""
    icon_scene(0.92, 95)
    camera((0, -8, 1.9), (0, 0, 0.88), 118)
    model = figure(STRIDE, surface("any", "#ffffff"), (0, 0, 0))
    base = add(lathe([(0.62, 0), (0, 0)], 24, False), surface("any", "#ffffff"))
    for frame in range(TURN_FRAMES):
        model.rotation_euler.z = base.rotation_euler.z = TAU * frame / TURN_FRAMES
        render_wire(f"turn-{frame:02d}", 420, 420)


# ---------------------------------------------------------------- jobs

def job_rooms(name, build):
    build()
    render(name, *ROOM)
    render_wire(f"{name}-wire", 816, 510)


def job_landing_tall():
    """The same place in upright format, for phones."""
    room_landing(True)
    render("landing-tall", *TALL)


def job_escape(name="escape", near=False):
    """The serpent alone, on a picture a quarter wider and taller than the room, so it can cross the frame."""
    room_landing(near=near)
    scene, view = bpy.context.scene, bpy.context.scene.camera.data
    keep = {obj for obj in scene.objects if obj.type == "MESH" and obj.material_slots[0].material.name.split(".")[0] in ("serpent", "tip")}
    for obj in scene.objects:
        if obj.type in ("MESH", "CURVE", "META", "FONT") and obj not in keep:
            obj.visible_camera = False
    view.lens, view.shift_x, view.shift_y = view.lens / 1.25, 0.1, -0.1 * ROOM[1] / ROOM[0]
    render(name, ROOM[0] * 1.25, ROOM[1] * 1.25, True)


def job_emblem():
    room_landing(near=True)
    render("emblem", *ROOM)
    job_escape("emblem-escape", True)


ALL = {
    "landing-tall": job_landing_tall,
    "escape": job_escape,
    "emblem": job_emblem,
    "frames": job_frames,
    "stone": job_stone,
    "keys": job_keys,
    "disc": job_disc,
    "icons": job_icons,
    "turn": job_turn,
    "landing": lambda: job_rooms("landing", room_landing),
    "corridor": lambda: job_rooms("corridor", room_corridor),
    "lagoon": lambda: job_rooms("lagoon", room_lagoon),
    "game": lambda: job_rooms("game", room_game),
}

for job in JOBS or ALL:
    ALL[job]()
