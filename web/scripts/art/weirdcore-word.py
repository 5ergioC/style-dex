"""The one line of clumsy 3D type of the weirdcore sample, in English and Spanish, rendered with Cycles.

Run from web/:
  blender -b --factory-startup --python scripts/art/weirdcore-word.py -- <LiberationSans-Bold.ttf> <output folder>
Then:  python scripts/art/weirdcore.py <output folder>
The font is Liberation Sans Bold 2.1.5 (SIL OFL 1.1, github.com/liberationfonts/liberation-fonts); it is not in the repo.
The camera is the corridor photograph's own, so the words come out of the door along its perspective.
"""
import math
import sys
from pathlib import Path

import bpy

FONT, OUT = sys.argv[sys.argv.index("--") + 1 :][:2]
LINES = {"en": "you left the light on", "es": "dejaste la luz encendida"}
WIDTH, HEIGHT = 1200, 900
VANISH = (396, 406)  # pixels, where the corridor's lines meet
FOCAL = 937  # pixels
START, END = (0.84, 4.5), (1.74, 2.12)  # (right, away) of the first and last letter, in eye heights


def pink(name, colour, roughness):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    shader = material.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*colour, 1)
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Emission Color"].default_value = (*colour, 1)
    shader.inputs["Emission Strength"].default_value = 0.25
    return material


def light(kind, location, energy, size, colour):
    data = bpy.data.lights.new("light", kind)
    data.energy, data.size, data.color = energy, size, colour
    item = bpy.data.objects.new("light", data)
    item.location = location
    bpy.context.collection.objects.link(item)
    return item


def aim(item, target):
    from mathutils import Vector

    item.rotation_euler = (Vector(target) - item.location).to_track_quat("-Z", "Y").to_euler()


def scene_for(text):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    camera_data = bpy.data.cameras.new("camera")
    camera_data.sensor_width = 36
    camera_data.lens = 36 * FOCAL / WIDTH
    camera_data.shift_x = (WIDTH / 2 - VANISH[0]) / WIDTH
    camera_data.shift_y = (VANISH[1] - HEIGHT / 2) / WIDTH
    camera = bpy.data.objects.new("camera", camera_data)
    camera.rotation_euler = (math.radians(90), 0, 0)
    scene.collection.objects.link(camera)
    scene.camera = camera

    curve = bpy.data.curves.new("line", "FONT")
    curve.body = text
    curve.font = bpy.data.fonts.load(FONT)
    curve.extrude = 0.13
    curve.bevel_depth = 0.012
    curve.bevel_resolution = 2
    curve.space_character = 1.04
    curve.align_y = "CENTER"
    word = bpy.data.objects.new("line", curve)
    scene.collection.objects.link(word)
    word.data.materials.append(pink("face", (1.0, 0.13, 0.55), 0.22))
    bpy.context.view_layer.objects.active = word
    word.select_set(True)
    bpy.ops.object.convert(target="MESH")
    mesh = word.data
    side = pink("side", (0.36, 0.02, 0.18), 0.5)
    mesh.materials.append(side)
    for face in mesh.polygons:
        if abs(face.normal.z) < 0.5:
            face.material_index = 1

    # The wave of a word-art gallery: letters rise, dip and lean as they go.
    left = min(v.co.x for v in mesh.vertices)
    span = max(v.co.x for v in mesh.vertices) - left
    for vertex in mesh.vertices:
        t = (vertex.co.x - left) / span
        vertex.co.y = vertex.co.y * (1 + 0.18 * math.sin(t * math.pi)) + 0.34 * math.sin(t * math.pi * 2 + 0.4)
        vertex.co.x -= left

    run, rise = END[0] - START[0], END[1] - START[1]
    size = math.hypot(run, rise) / span
    word.scale = (size, size * 1.45, size)
    word.rotation_euler = (math.radians(90), 0, math.atan2(rise, run))
    word.location = (START[0], START[1], 0.40)

    # The flash beside the lens, and what comes through the door.
    aim(light("AREA", (-0.5, 0.2, 0.7), 60, 0.4, (1, 1, 1)), (1.4, 3, 0.4))
    aim(light("AREA", (0.0, 5.2, 0.6), 60, 0.6, (1, 0.86, 0.62)), (1.3, 3, 0.4))
    world = bpy.data.worlds.new("world")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.85, 1, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.55
    scene.world = world
    return scene


def use_gpu(scene):
    bpy.ops.preferences.addon_enable(module="cycles")
    preferences = bpy.context.preferences.addons["cycles"].preferences
    preferences.compute_device_type = "OPTIX"
    preferences.get_devices()
    for device in preferences.devices:
        device.use = True
    scene.cycles.device = "GPU"


for locale, text in LINES.items():
    scene = scene_for(text)
    scene.render.engine = "CYCLES"
    use_gpu(scene)
    scene.cycles.samples = 96
    scene.render.film_transparent = True
    scene.view_settings.view_transform = "Standard"
    scene.render.resolution_x, scene.render.resolution_y = WIDTH, HEIGHT
    scene.render.filepath = str(Path(OUT) / f"word-{locale}.png")
    bpy.ops.render.render(write_still=True)
