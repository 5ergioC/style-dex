"""
Renders the room of the lain-web sample with Blender (Cycles). Started by lain-web.mjs:
  blender -b --factory-startup --python scripts/art/lain-web.py -- <texture and output dir> [scale] [job ...]

One night room: a desk of old screens, stacked machines, far too many cables, a wet window with power lines
outside, and an invented woman seen from behind. `lines` is a second pass with one flat colour per lock of hair and
piece of clothing; lain-web.mjs turns its edges into ink so that the figure reads as a drawn cel.
"""
import math
import random
import sys

import bpy
from mathutils import Matrix, Vector

ARGS = sys.argv[sys.argv.index("--") + 1:]
OUT = ARGS[0]
SCALE = float(ARGS[1]) if len(ARGS) > 1 else 1
JOBS = ARGS[2:]
TAU = math.tau
rng = random.Random(417)


def rgb(hex_color):
    channels = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return (*[c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels], 1)


# ---------------------------------------------------------------- scene and materials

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
    scene.cycles.device = "GPU"
    scene.cycles.samples = 400
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 6
    scene.cycles.caustics_reflective = scene.cycles.caustics_refractive = False
    scene.view_settings.view_transform = "Standard"
    scene.render.image_settings.file_format = "PNG"
    scene.world = bpy.data.worlds.new("night")
    scene.world.color = (0, 0, 0)
    return scene


MATERIALS = {}


def paint(name, color, rough=0.6, metal=0.0, grime=0.0, bump=0.0, bump_scale=60):
    if name in MATERIALS:
        return MATERIALS[name]
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    nodes, links = material.node_tree.nodes, material.node_tree.links
    shader = nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = rgb(color)
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Metallic"].default_value = metal
    if grime:
        noise = nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = 9
        noise.inputs["Detail"].default_value = 9
        ramp = nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[1].position = 0.38, 0.62
        base = rgb(color)
        ramp.color_ramp.elements[0].color = (*[c * (1 - grime) for c in base[:3]], 1)
        ramp.color_ramp.elements[1].color = base
        links.new(noise.outputs[0], ramp.inputs[0])
        links.new(ramp.outputs[0], shader.inputs["Base Color"])
    if bump:
        noise = nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = bump_scale
        node = nodes.new("ShaderNodeBump")
        node.inputs["Strength"].default_value = bump
        node.inputs["Distance"].default_value = 0.01
        links.new(noise.outputs[0], node.inputs["Height"])
        links.new(node.outputs[0], shader.inputs["Normal"])
    MATERIALS[name] = material
    return material


def glow(name, color, strength, image=None):
    if name in MATERIALS:
        return MATERIALS[name]
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    nodes, links = material.node_tree.nodes, material.node_tree.links
    nodes.clear()
    emission = nodes.new("ShaderNodeEmission")
    emission.inputs[0].default_value = rgb(color)
    emission.inputs[1].default_value = strength
    if image:
        texture = nodes.new("ShaderNodeTexImage")
        texture.image = bpy.data.images.load(f"{OUT}/{image}.png")
        texture.extension = "EXTEND"
        links.new(texture.outputs[0], emission.inputs[0])
    links.new(emission.outputs[0], nodes.new("ShaderNodeOutputMaterial").inputs[0])
    MATERIALS[name] = material
    return material


def wet_glass():
    """Window glass with drops and runs: a transparent pane whose bump bends the lights outside."""
    material = bpy.data.materials.new("glass")
    material.use_nodes = True
    nodes, links = material.node_tree.nodes, material.node_tree.links
    shader = nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (0.9, 0.95, 1, 1)
    shader.inputs["Roughness"].default_value = 0.08
    shader.inputs["Transmission Weight"].default_value = 1
    shader.inputs["IOR"].default_value = 1.2
    position = nodes.new("ShaderNodeTexCoord")
    heights = []
    for size, stretch, radius in ((70, 1, 0.34), (26, 0.4, 0.26)):
        mapping = nodes.new("ShaderNodeMapping")
        mapping.inputs["Scale"].default_value = (1, 1, stretch)
        cells = nodes.new("ShaderNodeTexVoronoi")
        cells.inputs["Scale"].default_value = size
        drop = nodes.new("ShaderNodeMapRange")
        drop.interpolation_type = "SMOOTHSTEP"
        drop.inputs["From Min"].default_value, drop.inputs["From Max"].default_value = 0, radius
        drop.inputs["To Min"].default_value, drop.inputs["To Max"].default_value = 1, 0
        links.new(position.outputs["Object"], mapping.inputs[0])
        links.new(mapping.outputs[0], cells.inputs["Vector"])
        links.new(cells.outputs["Distance"], drop.inputs[0])
        heights.append(drop.outputs[0])
    total = nodes.new("ShaderNodeMath")
    links.new(heights[0], total.inputs[0])
    links.new(heights[1], total.inputs[1])
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.42
    bump.inputs["Distance"].default_value = 0.004
    links.new(total.outputs[0], bump.inputs["Height"])
    links.new(bump.outputs[0], shader.inputs["Normal"])
    return material


# ---------------------------------------------------------------- geometry helpers

def mesh(name, verts, faces, material, smooth=False):
    data = bpy.data.meshes.new(name)
    data.from_pydata([tuple(v) for v in verts], [], faces)
    data.update()
    data.materials.append(material)
    if smooth:
        data.shade_smooth()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    return obj


def box(name, center, size, material, turn=0.0, bevel=0.004):
    x, y, z = (s / 2 for s in size)
    verts = [(sx * x, sy * y, sz * z) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    obj = mesh(name, verts, faces, material)
    obj.location, obj.rotation_euler = center, (0, 0, turn)
    if bevel:
        mod = obj.modifiers.new("bevel", "BEVEL")
        mod.width, mod.segments = min(bevel, min(size) * 0.3), 2
    return obj


def group(objects, location, turn=0.0, scale=1.0):
    """Moves parts modelled around the origin as one object."""
    place = Matrix.Translation(location) @ Matrix.Rotation(turn, 4, "Z") @ Matrix.Scale(scale, 4)
    for obj in objects:
        obj.matrix_world = place @ Matrix.LocRotScale(obj.location, obj.rotation_euler, obj.scale)
    return objects


def tube(name, points, radius, material, taper=None, flat=1.0, resolution=10):
    """A smooth curve through the points; `taper(t)` scales the radius, `flat` squeezes nothing but the bevel depth."""
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = radius
    curve.bevel_resolution = 3
    curve.resolution_u = resolution
    curve.use_fill_caps = True
    spline = curve.splines.new("NURBS")
    spline.points.add(len(points) - 1)
    for i, point in enumerate(points):
        spline.points[i].co = (*point, 1)
        spline.points[i].radius = taper(i / (len(points) - 1)) if taper else 1
    spline.use_endpoint_u = True
    spline.order_u = min(4, len(points))
    curve.materials.append(material)
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    return obj


def loft(name, rings, material, around=40):
    """Closed skin over rings of (centre, half width, half depth, squareness)."""
    verts, faces = [], []
    for center, a, b, square in rings:
        for i in range(around):
            t = TAU * i / around
            c, s = math.cos(t), math.sin(t)
            verts.append((center[0] + a * math.copysign(abs(c) ** square, c),
                          center[1] + b * math.copysign(abs(s) ** square, s), center[2]))
    for r in range(len(rings) - 1):
        for i in range(around):
            j = (i + 1) % around
            faces.append((r * around + i, r * around + j, (r + 1) * around + j, (r + 1) * around + i))
    faces.append(tuple(reversed(range(around))))
    faces.append(tuple(range((len(rings) - 1) * around, len(rings) * around)))
    obj = mesh(name, verts, faces, material, smooth=True)
    mod = obj.modifiers.new("smooth", "SUBSURF")
    mod.levels = mod.render_levels = 2
    return obj


def cable(start, end, sag, radius=0.004, material=None, loops=0):
    a, b = Vector(start), Vector(end)
    points = []
    for i in range(7):
        t = i / 6
        p = a.lerp(b, t)
        p.z -= sag * 4 * t * (1 - t)
        if 0 < i < 6:
            p += Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(-0.6, 0.6))) * 0.035
        p.z = max(p.z, radius)
        points.append(p)
    if loops:
        mid = points[3]
        ring = [mid + Vector((math.cos(k * 0.9) * 0.07, math.sin(k * 0.9) * 0.045, k * 0.002)) for k in range(7 * loops)]
        points[3:4] = ring
    return tube("cable", points, radius, material or CABLES[rng.randrange(len(CABLES))])


# ---------------------------------------------------------------- props

def monitor(location, turn, width, screen, strength, shell="shell"):
    """A cathode ray tube screen that faces -y; `screen` is a texture name or None when it is off."""
    w, h, d = width, width * 0.82, width * 0.9
    case = MATERIALS[shell]
    dark = MATERIALS["dark"]
    parts = [
        box("bezel_l", (-w * 0.46, 0, 0), (w * 0.08, 0.05, h), case),
        box("bezel_r", (w * 0.46, 0, 0), (w * 0.08, 0.05, h), case),
        box("bezel_t", (0, 0, h * 0.46), (w * 0.86, 0.05, h * 0.08), case),
        box("bezel_b", (0, 0, -h * 0.42), (w * 0.86, 0.05, h * 0.16), case),
        box("lip", (0, 0.02, 0.02 * h), (w * 0.86, 0.02, h * 0.82), dark),
        box("foot", (0, d * 0.4, -h * 0.56), (w * 0.6, w * 0.6, h * 0.1), case),
        box("knob", (w * 0.32, -0.03, -h * 0.42), (0.018, 0.012, 0.018), dark),
        box("knob", (w * 0.24, -0.03, -h * 0.42), (0.018, 0.012, 0.018), dark),
        box("led", (w * 0.4, -0.028, -h * 0.42), (0.007, 0.006, 0.007), MATERIALS["led_cold" if screen else "led_red"], bevel=0),
    ]
    back = [(sx * w * s, y, sz * h * s) for s, y in ((0.5, 0.025), (0.46, d * 0.5), (0.3, d)) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    back = [(x, y, z) for x, y, z in back]
    faces = [(r * 4 + i, r * 4 + (i + 1) % 4, r * 4 + 4 + (i + 1) % 4, r * 4 + 4 + i) for r in range(2) for i in range(4)] + [(8, 9, 10, 11)]
    parts.append(mesh("back", back, faces, case))
    for i in range(9):
        parts.append(box("vent", (0, d * (0.12 + i * 0.045), h * 0.475 - i * 0.0035 * h), (w * 0.6, 0.006, 0.012), dark, bevel=0))
    # The glass: a gently bulged grid with its own texture coordinates.
    n, sw, sh = 16, w * 0.84, h * 0.76
    verts = [((i / n - 0.5) * sw, -0.004 - 0.03 * (1 - (2 * i / n - 1) ** 2) * (1 - (2 * j / n - 1) ** 2) + 0.02, (j / n - 0.5) * sh + 0.04 * h) for j in range(n + 1) for i in range(n + 1)]
    faces = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(n) for i in range(n)]
    glass = mesh("screen", verts, faces, glow(f"on_{screen}", "#ffffff", strength, screen) if screen else MATERIALS["off"], smooth=True)
    uv = glass.data.uv_layers.new()
    for loop in glass.data.loops:
        i = loop.vertex_index
        uv.data[loop.index].uv = ((i % (n + 1)) / n, (i // (n + 1)) / n)
    parts.append(glass)
    return group(parts, Vector(location) + Vector((0, 0, h * 0.61)), turn)


def machine(location, size, turn=0.0, shell="shell", kind="desk"):
    """A computer case facing -y: seams, vents, drive slots, a badge plate, lights and sockets."""
    w, d, h = size
    dark, front = MATERIALS["dark"], -d / 2 - 0.001
    parts = [box("case", (0, 0, 0), size, MATERIALS[shell], bevel=0.006)]
    if kind == "tower":
        for i in range(4):
            z = h * 0.4 - i * 0.052
            parts.append(box("bay", (0, front, z), (w * 0.82, 0.006, 0.044), MATERIALS[shell if i != 1 else "dark"]))
            parts.append(box("slot", (0, front - 0.004, z), (w * 0.66, 0.004, 0.005), dark, bevel=0))
            parts.append(box("eject", (w * 0.3, front - 0.005, z - 0.012), (0.014, 0.006, 0.006), dark, bevel=0))
        for i in range(12):
            parts.append(box("vent", (0, front, -h * 0.12 - i * 0.014), (w * 0.7, 0.004, 0.006), dark, bevel=0))
        lights = [(-w * 0.3, h * 0.0), (-w * 0.18, h * 0.0)]
    else:
        parts.append(box("slot", (w * 0.22, front, h * 0.12), (w * 0.34, 0.006, 0.008), dark, bevel=0))
        parts.append(box("panel", (w * 0.22, front, -h * 0.14), (w * 0.36, 0.005, h * 0.3), MATERIALS[shell]))
        for i in range(10):
            parts.append(box("vent", (-w * 0.42 + i * 0.016, front, 0), (0.006, 0.004, h * 0.6), dark, bevel=0))
        lights = [(w * 0.44, h * 0.28), (w * 0.44, h * 0.05)]
    for i, (x, z) in enumerate(lights):
        color = rng.choice(["led_red", "led_red", "led_cold", "led_amber", "dark"]) if i else "led_cold"
        parts.append(box("led", (x, front - 0.003, z), (0.009, 0.006, 0.006), MATERIALS[color], bevel=0))
    return group(parts, location, turn)


def fan(location, radius, turn=0.0):
    """An open case fan with a wire guard, facing -y."""
    dark = MATERIALS["dark"]
    parts = [box("frame", (sx * radius, 0, 0), (radius * 0.14, 0.03, radius * 2.14), dark) for sx in (-1, 1)]
    parts += [box("frame", (0, 0, sz * radius), (radius * 2.14, 0.03, radius * 0.14), dark) for sz in (-1, 1)]
    for r in (0.3, 0.55, 0.8):
        parts.append(tube("guard", [(math.cos(TAU * i / 24) * radius * r, -0.018, math.sin(TAU * i / 24) * radius * r) for i in range(25)], 0.0012, MATERIALS["steel"]))
    for i in range(7):
        t = TAU * i / 7
        blade = box("blade", (math.cos(t) * radius * 0.5, 0, math.sin(t) * radius * 0.5), (radius * 0.8, 0.004, radius * 0.34), MATERIALS["grey"], bevel=0)
        blade.rotation_euler = (0.5, -t, 0)
        parts.append(blade)
    return group(parts, location, turn)


def office_chair(location, turn):
    cloth, dark = MATERIALS["cloth"], MATERIALS["dark"]
    parts = [loft("seat", [((0, 0, 0.43), 0.2, 0.2, 0.6), ((0, 0, 0.45), 0.24, 0.23, 0.6), ((0, 0, 0.49), 0.24, 0.23, 0.6), ((0, 0, 0.51), 0.2, 0.19, 0.6)], cloth),
             box("post", (0, 0, 0.26), (0.05, 0.05, 0.32), dark), box("spine", (0, -0.25, 0.62), (0.06, 0.02, 0.36), dark)]
    back = loft("backrest", [((0, 0, -0.14), 0.13, 0.025, 0.6), ((0, 0, -0.11), 0.19, 0.035, 0.6), ((0, 0, 0.09), 0.2, 0.035, 0.6), ((0, 0, 0.13), 0.14, 0.025, 0.6)], cloth)
    back.location, back.rotation_euler = (0, -0.25, 0.78), (0.1, 0, 0)
    parts.append(back)
    for i in range(5):
        t = TAU * i / 5 + 0.3
        leg = box("leg", (math.cos(t) * 0.14, math.sin(t) * 0.14, 0.09), (0.28, 0.04, 0.03), dark, turn=t)
        parts += [leg, box("wheel", (math.cos(t) * 0.27, math.sin(t) * 0.27, 0.03), (0.05, 0.03, 0.05), dark, turn=t)]
    return group(parts, location, turn)


def street(origin_y):
    """Outside: a graded sky, roofs with a few lit windows, and utility poles that recede with their wires."""
    sky = mesh("sky", [(-15, origin_y + 14, -3), (3, origin_y + 14, -3), (3, origin_y + 14, 9), (-15, origin_y + 14, 9)], [(0, 1, 2, 3)], glow("sky", "#ffffff", 1.0, "sky"))
    uv = sky.data.uv_layers.new()
    for loop, value in zip(sky.data.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
        uv.data[loop.index].uv = value
    black = MATERIALS["silhouette"]
    for i in range(17):
        x, h = -11.5 + i * 0.8 + rng.uniform(-0.3, 0.3), rng.uniform(0.2, 1.3)
        y = origin_y + rng.uniform(8, 13)
        box("roof", (x, y, h / 2 - 1.4), (rng.uniform(0.7, 1.4), 0.6, h + 1.2), black, bevel=0)
        for _ in range(rng.randrange(3)):
            box("lit", (x + rng.uniform(-0.25, 0.25), y - 0.32, h - rng.uniform(1.1, 1.7)), (0.07, 0.01, 0.09), MATERIALS[rng.choice(["lit_warm", "lit_warm", "lit_cold"])], bevel=0)
    poles = [Vector((-2.7, origin_y + 3.4, -0.2)), Vector((-3.75, origin_y + 6.0, 0)), Vector((-4.6, origin_y + 8.6, 0.1)), Vector((-5.5, origin_y + 11.5, 0.2))]
    arms = []
    for p in poles:
        box("pole", (p.x, p.y, 0.9), (0.09, 0.09, 5.2), black, bevel=0)
        ends = []
        for z, half in ((2.75, 0.62), (2.42, 0.5), (2.05, 0.34)):
            box("arm", (p.x, p.y - 0.05, z + p.z), (half * 2, 0.05, 0.05), black, bevel=0)
            for k in (-1, -0.45, 0.45, 1):
                box("insulator", (p.x + k * half * 0.92, p.y - 0.05, z + p.z + 0.07), (0.035, 0.035, 0.09), black, bevel=0)
                ends.append(Vector((p.x + k * half * 0.92, p.y - 0.05, z + p.z + 0.11)))
        box("can", (p.x + 0.17, p.y - 0.05, 1.62), (0.2, 0.2, 0.36), black, bevel=0.03)
        arms.append(ends)
    arms.insert(0, [e + Vector((0.9, -3.4, 0.5)) for e in arms[0]])
    for a, b in zip(arms, arms[1:]):
        for p, q in zip(a, b):
            cable(p, q, 0.16 + rng.uniform(0, 0.12), 0.008, black)
    for z in (2.2, 1.9, 1.55):
        cable((-2.7, origin_y + 3.4, z), (3.2, origin_y + 5, z + 0.9), 0.3, 0.01, black)
    box("beacon", (-7.6, origin_y + 12.8, 2.3), (0.09, 0.05, 0.09), MATERIALS["beacon"], bevel=0)
    box("mast", (-7.6, origin_y + 12.9, 0.4), (0.05, 0.05, 3.7), black, bevel=0)


# ---------------------------------------------------------------- the keeper of the node

FIGURE = []


def keeper(origin):
    """An invented adult woman from behind: hair pinned up around a pencil, headphones, a loose heavy jumper."""
    ox, oy, oz = origin
    skin, knit, hair, dark = MATERIALS["skin"], MATERIALS["knit"], MATERIALS["hair"], MATERIALS["phones"]
    at = lambda x, y, z: Vector((ox + x, oy + y, oz + z))
    parts = [
        loft("body", [(at(0, 0, -0.62), 0.185, 0.13, 0.85), (at(0, 0, -0.5), 0.195, 0.135, 0.85), (at(0, -0.005, -0.36), 0.187, 0.125, 0.85),
                      (at(0.004, 0, -0.27), 0.188, 0.112, 0.85), (at(0.006, 0.005, -0.215), 0.158, 0.098, 0.9), (at(0.008, 0.012, -0.18), 0.108, 0.082, 1),
                      (at(0.009, 0.016, -0.155), 0.082, 0.07, 1), (at(0.01, 0.02, -0.12), 0.07, 0.066, 1)], knit),
        loft("collar", [(at(0.009, 0.014, -0.175), 0.075, 0.07, 1), (at(0.01, 0.016, -0.165), 0.084, 0.078, 1), (at(0.01, 0.02, -0.13), 0.078, 0.073, 1), (at(0.011, 0.022, -0.12), 0.066, 0.062, 1)], knit),
        loft("neck", [(at(0.01, 0.02, -0.18), 0.066, 0.06, 1), (at(0.011, 0.022, -0.125), 0.053, 0.051, 1), (at(0.012, 0.024, -0.085), 0.046, 0.047, 1), (at(0.014, 0.03, -0.02), 0.052, 0.055, 1)], skin),
        loft("skull", [(at(0.014, 0.045, -0.085), 0.036, 0.04, 1), (at(0.014, 0.04, -0.06), 0.06, 0.07, 1), (at(0.014, 0.034, -0.02), 0.073, 0.088, 1),
                       (at(0.014, 0.03, 0.035), 0.079, 0.096, 1), (at(0.014, 0.03, 0.08), 0.066, 0.082, 1), (at(0.014, 0.03, 0.108), 0.034, 0.044, 1)], skin),
    ]
    for side in (-1, 1):
        parts.append(tube("sleeve", [at(side * 0.1, 0.005, -0.232), at(side * 0.185, 0.0, -0.268), at(side * 0.238, 0.01, -0.4), at(side * 0.25, 0.08, -0.52), at(side * 0.2, 0.26, -0.485), at(side * 0.15, 0.34, -0.47)],
                          0.062, knit, taper=lambda t: 0.92 + 0.18 * math.sin(t * 9) * t * 0.5 - 0.22 * t))
        ear = loft("ear", [(at(side * 0.09, 0.03, -0.022), 0.007, 0.012, 1), (at(side * 0.092, 0.03, 0.0), 0.009, 0.019, 1), (at(side * 0.092, 0.03, 0.022), 0.008, 0.016, 1)], skin, 16)
        parts.append(ear)

    # Skull shape that the hair follows, and the knot it is pulled into.
    creases = bpy.data.textures.new("creases", "CLOUDS")
    creases.noise_scale = 0.11
    for i, obj in enumerate(parts):
        if obj.name.startswith("sleeve"):  # curves take no displacement
            data = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
            data.shade_smooth()
            bpy.data.objects.remove(obj)
            obj = parts[i] = bpy.data.objects.new("sleeve", data)
            bpy.context.collection.objects.link(obj)
            obj.modifiers.new("smooth", "SUBSURF").render_levels = 2
        elif i:
            continue
        fold = obj.modifiers.new("folds", "DISPLACE")
        fold.texture, fold.texture_coords, fold.strength = creases, "GLOBAL", 0.05
    parts.append(loft("cap", [(at(0.014, 0.012, 0.0), 0.06, 0.062, 1), (at(0.014, 0.018, 0.02), 0.082, 0.09, 1), (at(0.014, 0.022, 0.06), 0.08, 0.09, 1), (at(0.014, 0.022, 0.1), 0.05, 0.06, 1), (at(0.014, 0.022, 0.12), 0.02, 0.025, 1)], hair))
    center, radii = at(0.014, 0.03, 0.025), Vector((0.088, 0.106, 0.1))
    knot = at(0.032, -0.062, 0.142)
    on_skull = lambda v, lift: center + Vector([a * b * (1 + lift) for a, b in zip(v.normalized(), radii)])
    knot_dir = Vector([(a - b) / c for a, b, c in zip(knot, center, radii)]).normalized()

    def lock(points, radius, taper, clump=None):
        strand = tube("lock", points, radius, hair, taper=taper, resolution=8)
        strand["clump"] = clump if clump is not None else rng.uniform(0.02, 1)
        parts.append(strand)

    edges = sorted(rng.uniform(0, 1) for _ in range(17))  # uneven clumps: locks between two edges share one outline
    tints = [(i * 0.37) % 1 * 0.9 + 0.05 for i in range(18)]
    sweep = lambda t: 0.2 + 1.05 * math.sin(math.pi * min(1, t * 0.75 + 0.06)) - 0.3 * t
    for ring, count, lift in ((0, 46, 0.0), (1, 40, 0.035)):
        for i in range(count):
            t = TAU * (i + rng.uniform(-0.3, 0.3)) / count
            # Hairline: low at the nape, above the ears, round the forehead.
            nape = max(0, math.cos(t))
            start = Vector((math.sin(t), -math.cos(t), -0.62 * nape ** 1.5 + 0.12 * (1 - nape) + (0.42 if ring else 0) * nape + rng.uniform(-0.06, 0.06)))
            points = []
            bend = rng.uniform(-0.12, 0.12)
            for k in range(7):
                s = k / 6
                v = start.normalized().slerp(knot_dir, s * 0.96)
                v += Vector((bend * math.sin(math.pi * s), 0, 0.05 * math.sin(math.pi * s)))
                points.append(on_skull(v, lift + 0.05 * math.sin(math.pi * s) * rng.uniform(0.4, 1)))
            lock(points, rng.uniform(0.0075, 0.0125), sweep, tints[sum(e < i / count for e in edges)])
    for i in range(26):
        t0, tilt, r = rng.uniform(0, TAU), rng.uniform(-0.9, 0.9), rng.uniform(0.028, 0.042)
        spin = Matrix.Rotation(tilt, 3, "X") @ Matrix.Rotation(rng.uniform(-0.8, 0.8), 3, "Z")
        points = [knot + spin @ Vector((math.cos(t0 + a * 0.62) * r, -0.012 - 0.01 * math.sin(a), math.sin(t0 + a * 0.62) * r * 0.86)) for a in range(8)]
        lock(points, rng.uniform(0.007, 0.012), lambda t: 0.35 + 0.9 * math.sin(math.pi * t))
    for i in range(11):  # tips that escaped from the knot
        a = rng.uniform(-0.4, 3.6)
        reach = rng.uniform(0.04, 0.085)
        out = Vector((math.cos(a), -0.25, math.sin(a)))
        lock([knot + out * 0.02, knot + out * 0.04 + Vector((0, 0, 0.008)), knot + out * reach + Vector((rng.uniform(-0.01, 0.01), 0, -0.012))], 0.0058, lambda t: 1.1 - t * 1.05)
    for x, length in ((-0.052, 0.05), (-0.03, 0.03), (0.012, 0.028), (0.04, 0.062), (0.054, 0.04)):  # nape
        top = at(0.014 + x, -0.045 + abs(x) * 0.6, -0.028)
        lock([top + Vector((0, 0, 0.03)), top + Vector((0, -0.012, 0)), top + Vector((rng.uniform(-0.01, 0.01), -0.012, -length * 0.6)), top + Vector((rng.uniform(-0.022, 0.022), -0.004, -length))], 0.0028, lambda t: 1.1 - t * 1.05)
    for side, drop in ((-1, 0.16), (-1, 0.11), (1, 0.19), (1, 0.12), (1, 0.08)):  # beside the face
        top = at(0.014 + side * 0.082, 0.075 + rng.uniform(-0.01, 0.02), 0.03)
        lock([top + Vector((-side * 0.01, 0, 0.04)), top + Vector((side * 0.018, 0, 0)), top + Vector((side * rng.uniform(0.02, 0.034), -0.004, -drop * 0.55)), top + Vector((side * rng.uniform(0.0, 0.02), 0, -drop))], 0.0062, lambda t: 1.1 - t * 1.02)

    pencil = tube("pencil", [knot + Vector((-0.082, -0.01, 0.062)), knot, knot + Vector((0.068, 0.0, -0.05))], 0.0036, MATERIALS["pencil"])
    parts.append(pencil)
    band = [at(0.014 + math.cos(t) * 0.116, 0.02, 0.01 + math.sin(t) * 0.138) for t in [math.pi * i / 12 for i in range(13)]]
    parts.append(tube("band", band, 0.0085, dark))
    for side in (-1, 1):
        cup = tube("cup", [at(0.014 + side * 0.09, 0.038, 0.002), at(0.014 + side * 0.106, 0.038, 0.002), at(0.014 + side * 0.121, 0.038, 0.002)], 0.037, dark, taper=lambda t: 1.05 - 0.3 * t * t)
        parts.append(cup)
    # The coiled lead, from the left cup to a machine.
    lead, start, end = [], at(-0.108, 0.03, -0.035), at(-0.42, 0.42, -0.36)
    for i in range(150):
        t = i / 149
        p = start.lerp(end, t) + Vector((-0.02 * math.sin(math.pi * t), -0.06 * math.sin(math.pi * t), -0.24 * math.sin(math.pi * t)))
        coil = 0.011 * min(1, t * 8, (1 - t) * 8)
        lead.append(p + Vector((math.cos(i * 1.25) * coil, 0, math.sin(i * 1.25) * coil)))
    parts.append(tube("lead", lead, 0.0024, dark))
    FIGURE.extend(parts)


# ---------------------------------------------------------------- the room

SCREENS = {}


def build(person=True, chair=(0.02, 0.62, 0.0), lit=("a", "b", "c", "d", "e"), figure_seat=(-0.02, 0.66, 1.2), camera_lamp=False):
    global CABLES
    paint("shell", "#a89f8c", 0.55, grime=0.45, bump=0.12, bump_scale=220)
    paint("shell_dark", "#4d4c50", 0.5, grime=0.5, bump=0.12, bump_scale=220)
    paint("shell_grey", "#7d7c7a", 0.5, grime=0.5)
    paint("dark", "#0b0b0d", 0.5)
    paint("grey", "#3a3a40", 0.4)
    paint("steel", "#9a9aa2", 0.3, metal=1)
    paint("wall", "#565560", 0.9, grime=0.5, bump=0.25, bump_scale=30)
    paint("floor", "#2a2224", 0.45, grime=0.6, bump=0.1)
    paint("wood", "#3b2b27", 0.45, grime=0.6)
    paint("cloth", "#5a5a70", 0.95, bump=0.5, bump_scale=400)
    paint("paper", "#c8bfa8", 0.9, grime=0.2)
    paint("mug", "#8a2f3e", 0.25)
    paint("silhouette", "#000000", 1)
    paint("off", "#08090c", 0.12)
    paint("skin", "#e8c7b4", 0.7)
    paint("knit", "#6a6f86", 0.95)
    paint("hair", "#6a5a78", 0.42)
    paint("phones", "#1b1c22", 0.4)
    paint("pencil", "#d8b23c", 0.4)
    glow("led_red", "#ff2a2a", 14)
    glow("led_cold", "#6fd8ff", 9)
    glow("led_amber", "#ffab3d", 9)
    glow("beacon", "#ff2030", 26)
    glow("lit_warm", "#ffbe72", 2.4)
    glow("lit_cold", "#8fdcff", 1.8)
    CABLES = [paint("cable_black", "#0d0d10", 0.4), paint("cable_black", "#0d0d10", 0.4), paint("cable_grey", "#6a6863", 0.5), paint("cable_beige", "#a59a82", 0.5), paint("cable_red", "#6d1f2c", 0.4), paint("cable_blue", "#20356b", 0.4)]
    rng.seed(417)

    wall, wall_y = MATERIALS["wall"], 2.0
    # Back wall around a window that spans x -1.75..-0.72, z 0.95..2.05.
    x0, x1, z0, z1 = -1.75, -0.72, 0.95, 2.05
    box("floor", (0, 0, -0.05), (6, 6, 0.1), MATERIALS["floor"], bevel=0)
    box("ceiling", (0, 0, 2.65), (6, 6, 0.1), wall, bevel=0)
    box("wall", ((x1 + 3) / 2, wall_y + 0.06, 1.3), (3 - x1, 0.12, 2.7), wall, bevel=0)
    box("wall", ((x0 - 3) / 2, wall_y + 0.06, 1.3), (3 + x0, 0.12, 2.7), wall, bevel=0)
    box("wall", ((x0 + x1) / 2, wall_y + 0.06, z0 / 2), (x1 - x0, 0.12, z0), wall, bevel=0)
    box("wall", ((x0 + x1) / 2, wall_y + 0.06, (z1 + 2.65) / 2), (x1 - x0, 0.12, 2.65 - z1), wall, bevel=0)
    box("wall_l", (-2.25, 0, 1.3), (0.1, 6, 2.7), wall, bevel=0)
    box("wall_r", (2.6, 0, 1.3), (0.1, 6, 2.7), wall, bevel=0)
    frame = MATERIALS["shell_grey"]
    for x in (x0, (x0 + x1) / 2 - 0.02, (x0 + x1) / 2 + 0.03, x1):
        box("frame", (x, wall_y + 0.03, (z0 + z1) / 2), (0.04, 0.06, z1 - z0), frame)
    for z in (z0, z1, 1.62):
        box("frame", ((x0 + x1) / 2, wall_y + 0.035, z), (x1 - x0, 0.05, 0.035), frame)
    box("sill", ((x0 + x1) / 2, wall_y - 0.05, z0 - 0.01), (x1 - x0 + 0.12, 0.18, 0.03), frame)
    pane = mesh("pane", [(x0, wall_y + 0.05, z0), (x1, wall_y + 0.05, z0), (x1, wall_y + 0.05, z1), (x0, wall_y + 0.05, z1)], [(0, 1, 2, 3)], wet_glass())
    pane.visible_shadow = False
    street(wall_y)

    # Desk, shelf and what stands on them.
    wood = MATERIALS["wood"]
    box("desk", (0.55, 1.5, 0.72), (2.7, 0.82, 0.04), wood)
    for x in (-0.76, 1.86):
        box("side", (x, 1.5, 0.35), (0.04, 0.78, 0.7), wood)
    for z in (1.62, 2.12):
        box("shelf", (1.05, 1.8, z), (2.1, 0.38, 0.03), wood)
    for x in (0.02, 1.0, 2.08):
        box("bracket", (x, 1.96, 1.87), (0.03, 0.04, 0.6), MATERIALS["steel"])

    screens = {"a": ((0.12, 1.42, 0.74), 0.05, 0.46, "screen-a", 3.2, "shell"), "b": ((-0.42, 1.52, 0.74), 0.38, 0.38, "screen-b", 2.4, "shell_dark"),
               "c": ((0.62, 1.55, 0.92), -0.28, 0.36, "screen-c", 2.0, "shell_grey"), "d": ((1.32, 1.5, 0.94), -0.22, 0.42, "screen-d", 1.6, "shell"), "e": ((0.32, 1.72, 1.635), -0.06, 0.26, "screen-e", 1.8, "shell_dark")}
    for key, (location, turn, width, texture, strength, shell) in screens.items():
        monitor(location, turn, width, texture if key in lit else None, strength, shell)
    machine((0.64, 1.52, 0.83), (0.46, 0.4, 0.16), -0.2, "shell_grey")
    machine((1.32, 1.5, 0.84), (0.48, 0.42, 0.18), -0.16)
    machine((1.76, 1.52, 0.97), (0.2, 0.44, 0.46), -0.1, "shell_dark", "tower")
    z = 1.635
    for x, w, h, shell in ((0.78, 0.44, 0.11, "shell"), (0.8, 0.42, 0.09, "shell_dark"), (0.76, 0.43, 0.12, "shell_grey")):
        machine((x, 1.78, z + h / 2), (w, 0.34, h), rng.uniform(-0.05, 0.05), shell)
        z += h + 0.004
    machine((1.36, 1.78, 1.72), (0.5, 0.34, 0.17), 0.04, "shell_dark")
    machine((1.36, 1.78, 1.855), (0.46, 0.34, 0.09), -0.03, "shell")
    machine((1.88, 1.78, 1.8), (0.18, 0.34, 0.33), 0.05, "shell", "tower")
    for i in range(9):
        x, h = 0.12 + i * 0.2 + rng.uniform(-0.03, 0.03), rng.uniform(0.12, 0.3)
        box("box", (x, 1.8, 2.135 + h / 2), (rng.uniform(0.13, 0.19), 0.28, h), MATERIALS[rng.choice(["shell_dark", "paper", "shell_grey", "dark"])], rng.uniform(-0.12, 0.12))
    fan((1.02, 1.36, 0.84), 0.08, 0.3)
    fan((1.08, 1.58, 1.74), 0.06, -0.1)
    # Under the desk: the node itself, open, with its fans.
    machine((-0.5, 1.45, 0.26), (0.22, 0.5, 0.52), 0.08, "shell", "tower")
    machine((0.95, 1.5, 0.25), (0.22, 0.5, 0.5), -0.06, "shell_dark", "tower")
    machine((1.28, 1.5, 0.25), (0.22, 0.5, 0.5), 0.04, "shell", "tower")
    fan((1.6, 1.42, 0.14), 0.12, -0.2)
    fan((-0.2, 1.3, 0.14), 0.12, 0.35)
    fan((-0.22, 1.36, 0.4), 0.1, 0.2)
    note = box("note", (-0.545, 1.183, 0.31), (0.085, 0.002, 0.085), MATERIALS["paper"], 0.08, bevel=0)
    note.rotation_euler = (0.05, 0.12, 0.08)
    for i in range(9):
        x = rng.choice([rng.uniform(-0.72, -0.6), rng.uniform(-0.36, -0.2)])
        cable((x, 1.12, 0.71), (x + rng.uniform(-0.12, 0.12), 1.2 + rng.uniform(-0.15, 0.1), 0.01), rng.uniform(-0.05, 0.08), rng.choice([0.004, 0.006, 0.009]))
    light("low", "AREA", (-0.1, 0.7, 0.66), (-0.45, 1.3, 0.2), "#6fc4e6", 1.6, 0.12)
    # Small things on the desk.
    keyboard = [box("keys", (0, 0, 0), (0.42, 0.15, 0.022), MATERIALS["shell"])]
    keyboard += [box("key", (-0.19 + c * 0.0262, -0.05 + r * 0.025, 0.015), (0.021, 0.019, 0.012), MATERIALS["shell" if (c * 7 + r * 3) % 11 else "shell_dark"], bevel=0.002) for r in range(5) for c in range(15)]
    group(keyboard, Vector((0.06, 1.17, 0.755)), 0.03)
    for i in range(3):
        parts = [loft("mug", [((0, 0, 0), 0.035, 0.035, 1), ((0, 0, 0.004), 0.038, 0.038, 1), ((0, 0, 0.085), 0.04, 0.04, 1), ((0, 0, 0.088), 0.034, 0.034, 1), ((0, 0, 0.03), 0.032, 0.032, 1)], MATERIALS["mug" if i == 0 else "shell_dark"], 24)]
        group(parts, Vector(((-0.66, 1.22, 0.74), (0.48, 1.2, 0.74), (0.55, 1.13, 0.74))[i]))
    for i in range(14):
        box("sheet", (rng.uniform(-0.7, 1.7), rng.uniform(1.14, 1.3), 0.742 + i * 0.0006), (0.148, 0.21, 0.0006), MATERIALS["paper"], rng.uniform(-0.8, 0.8), bevel=0)
    for i in range(9):  # notes stuck to the wall and to the screens
        box("note", (rng.uniform(-0.55, -0.1) if i < 6 else rng.uniform(0.0, 0.2), 1.995, rng.uniform(1.38, 1.95)), (0.07, 0.002, rng.choice([0.07, 0.1])), MATERIALS["paper"], bevel=0).rotation_euler = (0, rng.uniform(-0.15, 0.15), 0)
    for i in range(5):
        machine((rng.uniform(-1.9, -1.2), 1.3 + i * 0.05, 0.08 + i * 0.13), (0.44, 0.38, 0.12), rng.uniform(-0.3, 0.3), rng.choice(["shell", "shell_grey", "shell_dark"]))

    # Cables: down from the shelves, along the wall, between the machines, over the floor, across the ceiling.
    for _ in range(34):
        x = rng.uniform(0.05, 2.05)
        cable((x, 1.63 + rng.uniform(0, 0.4), rng.uniform(1.6, 1.9)), (x + rng.uniform(-0.5, 0.5), 1.72 + rng.uniform(0, 0.2), rng.uniform(0.76, 1.1)), rng.uniform(0, 0.25), rng.choice([0.003, 0.004, 0.006]))
    for _ in range(26):
        x = rng.uniform(-0.7, 1.8)
        cable((x, 1.12 + rng.uniform(0, 0.25), 0.735), (x + rng.uniform(-0.6, 0.6), rng.uniform(1.05, 1.3), rng.uniform(0.02, 0.4)), rng.uniform(0.0, 0.2), rng.choice([0.004, 0.005, 0.007]))
    for _ in range(12 if camera_lamp else 46):
        a, b = (rng.uniform(-2, 2.2), rng.uniform(0.2, 1.4), 0.01), (rng.uniform(-2, 2.2), rng.uniform(0.3, 1.5), 0.01)
        cable(a, b, 0, rng.choice([0.005, 0.007, 0.01]), loops=rng.choice([0, 0, 1, 2]))
    for i in range(16):
        y = rng.uniform(1.1, 1.98)
        cable((-2.2, y, 2.42 + rng.uniform(-0.1, 0.15)), (rng.uniform(0.2, 2.5), y - rng.uniform(-0.2, 0.3), 2.35 + rng.uniform(-0.05, 0.2)), rng.uniform(0.08, 0.42), rng.choice([0.005, 0.008, 0.012]))
    for i in range(10):
        x = rng.uniform(-0.66, 0.0)
        cable((x, 1.97, 2.55), (x + rng.uniform(-0.15, 0.3), 1.9, rng.uniform(0.75, 1.3)), 0.02, rng.choice([0.005, 0.008, 0.012]))
    for start, end, sag, count in (((-2.2, 1.7, 2.5), (0.1, 1.85, 2.2), 0.3, 9), ((-0.62, 1.9, 2.6), (-0.42, 1.75, 1.05), 0.03, 8), ((-0.3, 1.9, 2.6), (0.1, 1.75, 1.05), -0.02, 6),
                                   ((-2.2, 1.2, 2.35), (0.3, 1.5, 2.45), 0.5, 7), ((0.05, 1.62, 1.6), (-0.4, 1.7, 1.05), 0.12, 7), ((-0.78, 1.12, 0.72), (-0.6, 1.0, 0.02), -0.05, 8), ((0.3, 1.1, 0.72), (0.9, 0.9, 0.02), 0.1, 8)):
        for _ in range(count):  # tied bundles
            shift = Vector((rng.gauss(0, 0.022), rng.gauss(0, 0.022), rng.gauss(0, 0.022)))
            cable(Vector(start) + shift, Vector(end) + shift * 2, sag + rng.uniform(-0.03, 0.05), rng.choice([0.005, 0.007, 0.009]))
    for i in range(7):
        cable((-0.72 + i * 0.05, 1.93, 1.0), (-2.2, 1.9, 1.0 - i * 0.03), 0.12 + i * 0.03, 0.006)

    office_chair((chair[0], chair[1], 0), chair[2])
    if person:
        keeper(figure_seat)
    if camera_lamp:  # the ceiling camera brings its own dim infrared light
        light("camera_lamp", "AREA", (1.2, -0.7, 2.4), (0.1, 0.6, 0.6), "#ffffff", 22, 0.15)

    # One red lamp low behind the racks, a breath of street light, a dim fill from the screens' side.
    light("rim", "AREA", (-0.05, 1.32, 1.85), (0, 0.66, 1.2), "#9fe6ff", 5.5, 0.3)
    light("rim_window", "AREA", (-0.95, 1.5, 1.5), (0, 0.66, 1.1), "#7f9bff", 3.2, 0.4)
    light("wall", "AREA", (-0.2, 0.9, 2.5), (0.5, 2.0, 1.6), "#3c6a86", 5.0, 0.8)
    light("red", "AREA", (2.2, 1.0, 0.5), (0.9, 1.7, 1.2), "#ff2238", 9.0, 0.4)
    light("street", "AREA", (-1.6, 3.0, 2.2), (-0.8, 0.6, 0.3), "#5b7dff", 26, 0.9)
    light("fill", "AREA", (0.5, -1.2, 2.5), (0.2, 1.4, 0.8), "#4a62a8", 6.0, 2.0)


def light(name, kind, location, target, color, energy, size):
    data = bpy.data.lights.new(name, kind)
    data.color, data.energy, data.size = rgb(color)[:3], energy, size
    obj = bpy.data.objects.new(name, data)
    obj.location = location
    obj.rotation_euler = (Vector(target) - Vector(location)).to_track_quat("-Z", "Y").to_euler()
    obj.visible_camera = obj.visible_transmission = obj.visible_glossy = False
    bpy.context.collection.objects.link(obj)


def shoot(name, size, location, target, lens, focus=None, fstop=2.0, samples=None):
    scene = bpy.context.scene
    data = bpy.data.cameras.new(name)
    data.lens, data.clip_start = lens, 0.02
    if focus:
        data.dof.use_dof, data.dof.focus_distance, data.dof.aperture_fstop = True, focus, fstop
    camera = bpy.data.objects.new(name, data)
    camera.location = location
    camera.rotation_euler = (Vector(target) - Vector(location)).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(camera)
    scene.camera = camera
    if samples:
        scene.cycles.samples = samples
    scene.render.resolution_x, scene.render.resolution_y = round(size[0] * SCALE), round(size[1] * SCALE)
    scene.render.filepath = f"{OUT}/{name}.png"
    bpy.ops.render.render(write_still=True)
    return camera


def lines_pass(name, camera_args):
    """Everything but the figure turns black; each part of the figure gets its own flat colour."""
    scene = bpy.context.scene
    figure = {obj.name for obj in FIGURE}
    black = glow("flat_black", "#000000", 0)
    for index, obj in enumerate(bpy.context.scene.objects):
        if obj.type not in ("MESH", "CURVE"):
            continue
        if obj.name in figure:
            kind = obj.name.split(".")[0]
            # red: which part; green: what it is made of; blue: inside the figure
            flat = glow(f"flat_{index}", "#000000", 1)
            tone = {"lock": 0.2, "cap": 0.2, "body": 0.5, "collar": 0.5, "sleeve": 0.5, "neck": 0.8, "skull": 0.8, "ear": 0.8}.get(kind, 1.0)
            tone = {"cup": 1.0, "band": 1.0}.get(kind, 0.94) if tone == 1 else tone
            part = {"body": 0.3, "sleeve": 0.3, "collar": 0.6, "neck": 0.8, "skull": 0.8, "ear": 0.4}.get(kind, obj.get("clump", rng.uniform(0.02, 1)))
            flat.node_tree.nodes["Emission"].inputs[0].default_value = (part, tone, 1, 1)
        else:
            flat = black
        obj.data.materials.clear()
        obj.data.materials.append(flat)
    for obj in list(scene.objects):
        if obj.type == "LIGHT":
            bpy.data.objects.remove(obj)
    scene.cycles.use_denoising = False
    scene.view_settings.view_transform = "Raw"
    scene.render.filter_size = 0.01
    shoot(name, *camera_args, samples=1)


ROOM_VIEW = ((1200, 800), (0.1, -0.46, 1.42), (0.18, 1.5, 1.2), 26)
CORNER = ((320, 240), (1.35, -0.85, 2.05), (0.14, 0.85, 0.72), 33)


def fresh(**options):
    MATERIALS.clear()
    FIGURE.clear()
    reset()
    build(**options)


def main():
    wants = lambda job: not JOBS or job in JOBS
    if wants("room"):
        fresh()
        shoot("room", *ROOM_VIEW)
        lines_pass("room-lines", ROOM_VIEW)
    if wants("window"):
        fresh(person=False)
        shoot("window", (640, 480), (-1.02, 1.05, 1.42), (-1.36, 2.6, 1.66), 34, focus=1.05, fstop=5.6)
    if wants("node"):
        fresh(person=False, chair=(0.9, 0.1, 0.4))
        shoot("node", (640, 480), (-0.3, 0.52, 0.42), (-0.42, 1.4, 0.27), 30, focus=0.72, fstop=2.2)
    if wants("frames"):
        away = dict(person=False, chair=(0.12, 0.5, 0.35))
        for i, options in enumerate((dict(), dict(away, lit=("b",)), dict(person=False, chair=(0.42, 0.3, 3.75)), dict(away, lit=("b",)))):
            fresh(**options, camera_lamp=True)
            shoot(f"frame-{i + 1}", *CORNER, samples=200)


main()
