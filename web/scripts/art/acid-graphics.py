"""Acid graphics: the word VITRIOL and its companion pieces, cast in chrome with Blender and Cycles.

Run from web/:  blender -b --factory-startup --python scripts/art/acid-graphics.py -- <work> [word|release] [--draft]
scripts/art/acid-graphics.mjs lists the whole order, writes <work>/strokes.json and turns the PNG files into pictures.

Every letter is a set of strokes (x, height, radius) drawn for this sample. They become a distance field
with a smooth union, so joints web together like poured metal, and the field is meshed with OpenVDB.
"""
import json
import os
import sys

import bpy
import numpy as np
import openvdb

ARGS = sys.argv[sys.argv.index("--") + 1:]
DRAFT = "--draft" in ARGS
OUT, *PIECES = [a for a in ARGS if not a.startswith("--")]
with open(os.path.join(OUT, "strokes.json"), encoding="utf8") as source:
    STROKES = json.load(source)
TIP, WEIGHT, WORD = STROKES["tip"], STROKES["weight"], STROKES["word"]
FLATTEN = 0.72  # depth of a stroke relative to its width


def smooth_line(points, step=0.008):
    """Catmull-Rom through the control points, sampled evenly enough for cones between samples."""
    p = np.array(points, dtype=np.float64)
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    out = []
    for i in range(1, len(p) - 2):
        a, b, c, d = p[i - 1:i + 3]
        n = max(4, int(np.hypot(*(c - b)[:2]) / step / 2))
        for t in np.arange(n) / n:
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    out.append(p[-2])
    out = np.array(out)
    out[:, 2] = np.maximum(out[:, 2] * np.interp(out[:, 2], [0, 0.03, 0.06], [1, 1.12, WEIGHT]), TIP * 0.8)
    return out


def soften(field, passes):
    """Binomial blur along the three axes: takes the facets out of the cones, so reflections flow."""
    for _ in range(passes):
        for axis in range(3):
            f = np.moveaxis(field, axis, 0)
            f[1:-1] = (f[:-2] + 2 * f[1:-1] + f[2:]) / 4
    return field


def ripple(x, z):
    """Slow swell of the metal, so no reflection runs perfectly straight."""
    return (np.sin(x * 9.1 + 2.3 * np.sin(z * 5.3)) * np.sin(z * 8.7 + 1.9 * np.sin(x * 4.1)) * 0.0085
            + np.sin(x * 19.0 + z * 14.0 + 2.0 * np.sin(z * 9.0)) * 0.0016)


def cast(name, blend, depth, strokes, material, voxel):
    lines = [smooth_line(s) for s in strokes]
    every = np.vstack(lines)
    pad = 0.08 + every[:, 2].max()
    lo = np.array([every[:, 0].min() - pad, -pad, every[:, 1].min() - pad])
    hi = np.array([every[:, 0].max() + pad, pad, every[:, 1].max() + pad])
    n = np.ceil((hi - lo) / voxel).astype(int)
    xs, ys, zs = [(lo[i] + np.arange(n[i]) * voxel).astype(np.float32) for i in range(3)]
    total = None
    for line in lines:
        field = np.full(n, 0.2, dtype=np.float32)
        for a, b in zip(line[:-1], line[1:]):
            reach = max(a[2], b[2]) + 0.1
            i0, i1 = np.searchsorted(xs, [min(a[0], b[0]) - reach, max(a[0], b[0]) + reach])
            k0, k1 = np.searchsorted(zs, [min(a[1], b[1]) - reach, max(a[1], b[1]) + reach])
            x = xs[i0:i1, None]
            z = zs[None, k0:k1]
            dx, dz = b[0] - a[0], b[1] - a[1]
            t = np.clip(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz + 1e-12), 0, 1)
            flat2 = (x - a[0] - t * dx) ** 2 + (z - a[1] - t * dz) ** 2
            radius = a[2] + (b[2] - a[2]) * t
            d = np.sqrt(flat2[:, None, :] + (ys[None, :, None] / FLATTEN) ** 2) - radius[:, None, :]
            np.minimum(field[i0:i1, :, k0:k1], d, out=field[i0:i1, :, k0:k1])
        if total is None:
            total = field
        else:
            h = np.maximum(blend - np.abs(total - field), 0) / blend
            total = np.minimum(total, field) - h ** 3 * blend / 6
    body = np.clip((-total + 0.0) / 0.02 + 1.2, 0, 1)  # needles stay needles: the swell acts on the thick parts
    total = total + ripple(xs[:, None], zs[None, :])[:, None, :] * body
    total = soften(total, 3 if DRAFT else 10)
    grid = openvdb.FloatGrid(0.2)
    grid.copyFromArray(total)
    grid.transform = openvdb.createLinearTransform(voxel)
    points, quads = grid.convertToQuads(isovalue=0.0)
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata((points + lo).tolist(), [], quads[:, ::-1].tolist())
    mesh.shade_smooth()
    mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    obj.location.y = -depth
    bpy.context.collection.objects.link(obj)
    smooth = obj.modifiers.new("smooth", "SMOOTH")
    smooth.factor, smooth.iterations = 0.5, 12
    return obj


def chrome():
    material = bpy.data.materials.new("chrome")
    material.use_nodes = True
    shader = material.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (0.86, 0.88, 0.92, 1)
    shader.inputs["Metallic"].default_value = 1
    shader.inputs["Roughness"].default_value = 0.035
    return material


def studio(strength=1.0):
    """A studio painted straight into the environment: soft boxes, strips and two gels, seen only in reflections."""
    w, h = 2048, 1024
    u, v = np.meshgrid((np.arange(w) + 0.5) / w, (np.arange(h) + 0.5) / h)
    a = -(u - 0.5) * 2 * np.pi
    e = (v - 0.5) * np.pi
    x, y, z = np.cos(a) * np.cos(e), np.sin(a) * np.cos(e), np.sin(e)
    az = np.degrees(np.arctan2(x, -y))  # 0 behind the camera, 90 at the right
    el = np.degrees(e)
    image = np.zeros((h, w, 3))

    def box(az0, az1, el0, el1, color, soft=4.0, bend=0.0):
        level = el + bend * np.sin(np.radians(az * 2.2))
        edge = lambda q, lo_, hi_: np.clip((q - lo_) / soft + 0.5, 0, 1) * np.clip((hi_ - q) / soft + 0.5, 0, 1)
        mask = edge(az, az0, az1) * edge(level, el0, el1)
        image[:] = image * (1 - mask[..., None]) + np.array(color) * mask[..., None]

    image += (0.03 + 0.95 * np.clip(1 - np.abs(el - 13) / 13, 0, 1) ** 1.6)[..., None] * np.array([0.86, 0.93, 1.0])  # haze over the horizon
    image += (0.42 * np.clip(-(el + 4) / 60, 0, 1) ** 0.8)[..., None] * np.array([0.8, 0.9, 1.0])  # the floor
    box(-180, 180, 66, 90, (1.5, 1.6, 1.75), 10)                # ceiling
    box(-75, 44, 29, 54, (3.1, 3.2, 3.3), 3, 6)                 # key box
    box(-75, 44, 40.5, 42.5, (0.02, 0.02, 0.03), 1, 6)          # its bars
    box(-24, -21, 24, 60, (0.02, 0.02, 0.03), 1, 0)
    box(14, 20, -20, 24, (0.02, 0.02, 0.03), 2, 0)              # flags that cut the haze
    box(-38, -29, -22, 24, (0.02, 0.02, 0.03), 2, 0)
    box(24, 31, -18, 22, (1.9, 2.0, 2.2), 3, 0)                 # window strip
    box(56, 82, 5, 62, (2.0, 2.1, 2.3), 5, 0)                   # right strip
    box(-120, -98, -40, 66, (2.4, 2.5, 2.7), 5, 0)              # left rim
    box(112, 128, -50, 60, (2.2, 2.3, 2.5), 5, 0)               # right rim
    box(-95, 34, -50, -20, (0.50, 1.25, 0.0), 12, 7)            # acid gel, low left
    box(-95, 34, -30, -21, (0.20, 0.62, 0.0), 8, 7)
    box(-95, 34, -37.5, -35, (0.02, 0.05, 0.0), 1.5, 7)
    box(58, 108, -36, -10, (2.4, 0.08, 1.6), 7, 0)              # magenta gel, low right
    box(-180, 180, -90, -70, (0.55, 0.62, 0.72), 10)            # floor bounce
    pixels = np.dstack([image * strength, np.ones((h, w))]).astype(np.float32)
    picture = bpy.data.images.new("studio", w, h, float_buffer=True)
    picture.colorspace_settings.name = "Linear Rec.709"
    picture.pixels.foreach_set(pixels.ravel())
    picture.pack()
    world = bpy.data.worlds.new("studio")
    world.use_nodes = True
    nodes, links = world.node_tree.nodes, world.node_tree.links
    env = nodes.new("ShaderNodeTexEnvironment")
    env.image = picture
    links.new(env.outputs["Color"], nodes["Background"].inputs["Color"])
    bpy.context.scene.world = world


def setup(width, height, samples):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "OPTIX"
    prefs.get_devices()
    for device in prefs.devices:
        device.use = device.type == "OPTIX"
    scene.cycles.device = "GPU"
    scene.cycles.samples = 24 if DRAFT else samples
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 10
    scene.render.film_transparent = True
    scene.render.resolution_x, scene.render.resolution_y = width, height
    scene.render.resolution_percentage = 50 if DRAFT else 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    return scene


def shoot(scene, target, distance, view_width, name, lens=85, offset=(0, 0)):
    camera = bpy.data.objects.new("camera", bpy.data.cameras.new("camera"))
    bpy.context.collection.objects.link(camera)
    camera.location = (target[0] + offset[0], target[1] - distance, target[2] + offset[1])
    direction = np.array(target) - np.array(camera.location)
    from mathutils import Vector
    camera.rotation_euler = Vector(direction).to_track_quat("-Z", "Y").to_euler()
    camera.data.sensor_width = 36
    camera.data.lens = 36 * distance / view_width
    scene.camera = camera
    scene.render.filepath = os.path.join(os.path.abspath(OUT), name + ".png")
    bpy.ops.render.render(write_still=True)


def word():
    scene = setup(2200, 1100, 160)
    studio()
    metal = chrome()
    for name, (blend, depth, strokes) in WORD.items():
        cast(name, blend, depth, strokes, metal, 0.006 if DRAFT else 0.003)
    shoot(scene, (2.16, 0, 0.36), 14, 4.95, "word")
    scene.cycles.samples = 16  # the same word without the crop; only its silhouette is used, for the logo
    shoot(scene, (2.2, 0, 0.42), 14, 6.0, "mark")


def picture(name, colorspace="sRGB"):
    image = bpy.data.images.load(os.path.join(os.path.abspath(OUT), name))
    image.colorspace_settings.name = colorspace
    return image


def surface(name, image, roughness, metallic=0.0, coat=0.0):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    nodes, links = material.node_tree.nodes, material.node_tree.links
    shader = nodes["Principled BSDF"]
    texture = nodes.new("ShaderNodeTexImage")
    texture.image = image
    links.new(texture.outputs["Color"], shader.inputs["Base Color"])
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Coat Weight"].default_value = coat
    shader.inputs["Specular IOR Level"].default_value = 0.25
    return material, shader, texture


def spectrum(size=1024):
    """Diffraction on a disc: pairs of bright wedges whose colour runs through the spectrum along the radius."""
    axis = (np.arange(size) + 0.5) / size * 2 - 1
    x, y = np.meshgrid(axis, axis)
    r, a = np.hypot(x, y), np.arctan2(y, x)
    image = np.full((size, size, 3), 0.05)
    for angle, width, shift, gain in [(0.55, 0.30, 0.0, 1.0), (0.55 + np.pi, 0.24, 0.35, 0.8), (2.15, 0.16, 0.6, 0.7), (2.15 + np.pi, 0.2, 0.15, 0.6), (-0.35, 0.09, 0.8, 0.5)]:
        gap = np.angle(np.exp(1j * (a - angle)))
        glow = np.exp(-(gap / width) ** 2) * gain
        hue = r * 1.7 + gap * 0.9 + shift
        for channel, phase in enumerate((0.0, 0.36, 0.68)):
            image[..., channel] += glow * (0.55 + 0.45 * np.cos(2 * np.pi * (hue - phase))) ** 1.4
    pixels = np.dstack([image, np.ones((size, size))]).astype(np.float32)
    result = bpy.data.images.new("spectrum", size, size, float_buffer=True)
    result.colorspace_settings.name = "Linear Rec.709"
    result.pixels.foreach_set(pixels.ravel())
    result.pack()
    return result


def annulus(name, inner, outer, y, material, steps=256):
    """Flat ring facing the camera (-y), with UVs that span the full disc."""
    angle = np.linspace(0, 2 * np.pi, steps, endpoint=False)
    ring = lambda r: [(r * np.cos(t), y, r * np.sin(t)) for t in angle]
    faces = [(i, (i + 1) % steps, steps + (i + 1) % steps, steps + i) for i in range(steps)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(ring(inner) + ring(outer), [], faces)
    layer = mesh.uv_layers.new()
    for loop in mesh.loops:
        x, _, z = mesh.vertices[loop.vertex_index].co
        layer.data[loop.index].uv = (x / 1.2 + 0.5, z / 1.2 + 0.5)
    mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def release():
    """VTR-014: the printed sleeve with its disc half out."""
    scene = setup(1300, 1100, 256)
    studio(0.62)
    rig = bpy.data.objects.new("rig", None)
    bpy.context.collection.objects.link(rig)

    card, shader, texture = surface("card", picture("sleeve.png"), 0.5, coat=0.06)
    card.node_tree.links.new(texture.outputs["Color"], shader.inputs["Emission Color"])  # fluorescent ink
    shader.inputs["Emission Strength"].default_value = 0.42
    w, t, b = 0.63, 0.011, 0.004
    bpy.ops.mesh.primitive_cube_add(size=1)
    sleeve = bpy.context.object
    sleeve.scale = (2 * w, 2 * t, 2 * w)
    bpy.ops.object.transform_apply(scale=True)
    layer = sleeve.data.uv_layers.active
    for loop in sleeve.data.loops:
        x, _, z = sleeve.data.vertices[loop.vertex_index].co
        layer.data[loop.index].uv = (x / (2 * w) + 0.5, z / (2 * w) + 0.5)
    bevel = sleeve.modifiers.new("bevel", "BEVEL")
    bevel.width, bevel.segments = b, 3
    sleeve.data.materials.append(card)
    sleeve.parent = rig

    disc_material, shader, texture = surface("disc", spectrum(), 0.2, metallic=1.0)
    nodes, links = disc_material.node_tree.nodes, disc_material.node_tree.links
    lift = nodes.new("ShaderNodeMix")
    lift.data_type = "RGBA"
    lift.inputs[0].default_value = 0.55
    lift.inputs[7].default_value = (0.75, 0.78, 0.84, 1)
    label = nodes.new("ShaderNodeTexImage")
    label.image = picture("disc.png")
    printed = nodes.new("ShaderNodeMix")
    printed.data_type = "RGBA"
    printed.inputs[7].default_value = (0.004, 0.004, 0.004, 1)
    links.new(texture.outputs["Color"], lift.inputs[6])
    links.new(lift.outputs[2], printed.inputs[6])
    links.new(label.outputs["Alpha"], printed.inputs[0])
    links.new(printed.outputs[2], shader.inputs["Base Color"])
    glow = nodes.new("ShaderNodeMix")
    glow.data_type = "RGBA"
    glow.inputs[7].default_value = (0, 0, 0, 1)
    links.new(label.outputs["Alpha"], glow.inputs[0])
    links.new(texture.outputs["Color"], glow.inputs[6])
    links.new(glow.outputs[2], shader.inputs["Emission Color"])
    shader.inputs["Emission Strength"].default_value = 0.55

    clear = bpy.data.materials.new("hub")
    clear.use_nodes = True
    glass = clear.node_tree.nodes["Principled BSDF"]
    glass.inputs["Base Color"].default_value = (0.25, 0.27, 0.3, 1)
    glass.inputs["Roughness"].default_value = 0.12
    glass.inputs["Alpha"].default_value = 0.32
    disc = bpy.data.objects.new("disc", None)
    bpy.context.collection.objects.link(disc)
    disc.parent = rig
    for part in (annulus("data", 0.23, 0.592, 0, disc_material), annulus("rim", 0.592, 0.6, 0, clear), annulus("clamp", 0.075, 0.23, 0, clear),
                 annulus("stack ring", 0.165, 0.172, -0.001, disc_material), annulus("hole", 0.075, 0.08, -0.001, disc_material)):
        part.parent = disc
    disc.location = (0.56, 0.0, 0.02)
    disc.rotation_euler = (0, 0.5, 0)

    rig.rotation_euler = (np.radians(-14), np.radians(-7), np.radians(-9))
    shoot(scene, (0.30, 0, 0.0), 5, 2.15, "release")


BUILD = {"word": word, "release": release}
for piece in PIECES or BUILD:
    BUILD[piece]()
