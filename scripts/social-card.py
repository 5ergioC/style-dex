"""Build the 3D scene behind the social card in Blender: the Stylonym mark in front of a wall of real previews.

Usage: blender -b -P scripts/social-card.py, then python scripts/render-brand.py, which adds the name.
Writes brand/social-card-scene.jpg and brand/png/mark-3d.png. Tested with Blender 5.3 (Cycles).
It works in its own scene, so it can also be run from an open Blender file.
"""
import math
from pathlib import Path

import bmesh
import bpy
from mathutils import Matrix, Vector

ROOT = Path(__file__).resolve().parent.parent
SCENE = "Stylonym_Card"
INK, YELLOW, PINK, BLUE, PAPER = "#111111", "#FFD60A", "#FF4D8D", "#2F6BFF", "#f6f5f2"

# Three columns of the wall, top to bottom. Every name is a file in web/public/emblems/.
WALL = [
    ["pixel-art-ui", "bauhaus", "synthwave-outrun", "terminal-ui"],
    ["art-deco", "neubrutalism", "aurora-ui", "y2k"],
    ["op-art", "vaporwave", "ukiyo-e", "glassmorphism"],
]
COLUMN_TOPS = [3.04, 2.15, 1.6]
TILE_W, TILE_H, GAP = 2.55, 1.594, 0.2

UNIT = 0.04  # metres per unit of brand/mark.svg, whose geometry the 3D mark repeats
STROKE = 3.5


def linear(hex_color):
    channels = [int(hex_color[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return [*(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels), 1]


def material(name, color="#ffffff", roughness=0.45, specular=0.5, image=None):
    mat = bpy.data.materials.new(f"SD_{name}")
    mat.use_nodes = True
    tree = mat.node_tree
    shader = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
    shader.inputs["Base Color"].default_value = linear(color)
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Specular IOR Level"].default_value = specular
    if image:
        texture = tree.nodes.new("ShaderNodeTexImage")
        texture.image = bpy.data.images.load(str(image), check_existing=True)
        texture.extension = "EXTEND"
        tree.links.new(texture.outputs[0], shader.inputs["Base Color"])
    return mat


def slab(name, collection, mat, w, h, radius, thickness, bevel=0.03):
    """Rounded card in the XZ plane: back at y=0, front at y=-thickness, with the image mapped to the front."""
    mesh = bmesh.new()
    outline = []
    for sx, sz, start in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        for step in range(25):
            angle = math.radians(start + step * 90 / 24)
            outline.append((sx * (w / 2 - radius) + radius * math.cos(angle), 0, sz * (h / 2 - radius) + radius * math.sin(angle)))
    back = mesh.faces.new([mesh.verts.new(point) for point in outline])
    front = bmesh.ops.extrude_face_region(mesh, geom=[back])["geom"]
    bmesh.ops.translate(mesh, verts=[v for v in front if isinstance(v, bmesh.types.BMVert)], vec=(0, -thickness, 0))
    bmesh.ops.remove_doubles(mesh, verts=mesh.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(mesh, faces=mesh.faces)
    data = bpy.data.meshes.new(name)
    mesh.to_mesh(data)
    mesh.free()
    data.materials.append(mat)
    uv = data.uv_layers.new()
    for loop in data.loops:
        point = data.vertices[loop.vertex_index].co
        uv.data[loop.index].uv = (point.x / w + 0.5, point.z / h + 0.5)
    obj = bpy.data.objects.new(name, data)
    collection.objects.link(obj)
    if bevel:
        modifier = obj.modifiers.new("Bevel", "BEVEL")
        modifier.width, modifier.segments, modifier.limit_method = bevel, 4, "ANGLE"
    return obj


def empty(name, collection):
    obj = bpy.data.objects.new(name, None)
    collection.objects.link(obj)
    return obj


def collection_in(scene, name):
    collection = bpy.data.collections.new(name)
    scene.collection.children.link(collection)
    return collection


def build_mark(scene):
    parts = collection_in(scene, "SD_Mark")
    root = empty("SD_Mark_Root", parts)
    ink = material("Ink", INK, 0.55, 0.2)
    pink, blue, yellow = material("Pink", PINK), material("Blue", BLUE), material("Yellow", YELLOW)
    at = lambda x, y: Vector(((x - 50) * UNIT, 0, (50 - y) * UNIT))
    pivot = at(50, 88)

    def card(name, x, y, w, h, radius, mat, depth, turn=0):
        place = Matrix.Translation(pivot) @ Matrix.Rotation(math.radians(turn), 4, "Y")
        place = place @ Matrix.Translation(at(x + w / 2, y + h / 2) - pivot)
        size = lambda extra: ((w + extra) * UNIT, (h + extra) * UNIT, (radius + extra / 2) * UNIT)
        for obj, y_offset in (
            (slab(f"SD_{name}_Edge", parts, ink, *size(STROKE), 0.20, 0.035), depth),
            (slab(f"SD_{name}_Face", parts, mat, *size(-STROKE), 0.10), depth - 0.15),
        ):
            obj.matrix_world = Matrix.Translation((0, y_offset, 0)) @ place
            obj.parent = root

    card("Left", 29, 28, 42, 60, 5, pink, 0, -17)
    card("Right", 29, 28, 42, 60, 5, blue, -0.24, 17)
    card("Tab", 52, 12, 18, 16, 4, pink, -0.42)
    card("Front", 28, 22, 44, 66, 5, yellow, -0.62)
    dot = slab("SD_Dot", parts, ink, 20 * UNIT, 20 * UNIT, 10 * UNIT, 0.12)
    dot.location = at(50, 58) + Vector((0, -0.84, 0))
    dot.parent = root
    root.location, root.scale = (-3.62, -0.45, 1.12), (0.86,) * 3
    root.rotation_euler = (math.radians(9), 0, math.radians(-7))
    return root


def build_wall(scene):
    parts = collection_in(scene, "SD_Gallery")
    root = empty("SD_Gallery_Root", parts)
    edge = material("Tile_Edge", INK, 0.55, 0.2)
    for column, (names, top) in enumerate(zip(WALL, COLUMN_TOPS)):
        for row, name in enumerate(names):
            x, z = column * (TILE_W + GAP), top - row * (TILE_H + GAP)
            image = material(name, roughness=0.8, specular=0.12, image=ROOT / "web/public/emblems" / f"{name}.webp")
            frame = slab(f"SD_{name}_Edge", parts, edge, TILE_W + 0.09, TILE_H + 0.09, 0.12, 0.16, 0.02)
            face = slab(f"SD_{name}", parts, image, TILE_W, TILE_H, 0.08, 0.04, 0.008)
            frame.location, face.location = (x, 0, z), (x, -0.14, z)
            frame.parent = face.parent = root
    root.location, root.rotation_euler = (1.05, -0.12, 0), (0, math.radians(-9), 0)
    slab("SD_Backdrop", parts, material("Paper", PAPER, 0.9), 60, 40, 1, 0.1, 0).location = (0, 0.1, 0)
    return parts


def light(scene, name, location, size, energy):
    data = bpy.data.lights.new(name, "AREA")
    data.size, data.energy = size, energy
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (-Vector(location)).to_track_quat("-Z", "Y").to_euler()


def render(scene, path, file_format, width, height):
    scene.render.resolution_x, scene.render.resolution_y = width, height
    scene.render.image_settings.file_format = file_format
    scene.render.image_settings.color_mode = "RGBA" if file_format == "PNG" else "RGB"
    scene.render.image_settings.quality = 94
    scene.render.filepath = str(path)
    bpy.ops.render.render(write_still=True, scene=scene.name)


def main():
    scene = bpy.data.scenes.new(SCENE)
    if bpy.context.window:
        bpy.context.window.scene = scene
    mark, wall = build_mark(scene), build_wall(scene)
    light(scene, "SD_Key", (-5, -11, 9), 4, 1100)
    light(scene, "SD_Fill", (8, -12, 2), 8, 500)
    scene.world = bpy.data.worlds.new("SD_World")
    scene.world.use_nodes = True
    background = next(n for n in scene.world.node_tree.nodes if n.type == "BACKGROUND")
    background.inputs[0].default_value, background.inputs[1].default_value = (1, 1, 1, 1), 0.6

    camera = bpy.data.objects.new("SD_Camera", bpy.data.cameras.new("SD_Camera"))
    scene.collection.objects.link(camera)
    camera.data.lens, camera.location, camera.rotation_euler = 85, (0, -28.33, 0), (math.pi / 2, 0, 0)
    scene.camera = camera

    scene.view_settings.view_transform = "Standard"
    scene.render.resolution_percentage = 100
    scene.render.engine = "CYCLES"
    scene.cycles.samples, scene.cycles.use_denoising = 160, True
    render(scene, ROOT / "brand/social-card-scene.jpg", "JPEG", 1200, 630)

    # The mark alone, turned a little more, on a transparent background.
    wall.hide_render = True
    scene.render.film_transparent = True
    placed = mark.location.copy(), mark.rotation_euler.copy()
    mark.location, mark.rotation_euler = (0, 0, 0), (math.radians(12), 0, math.radians(-16))
    camera.data.lens = 260
    render(scene, ROOT / "brand/png/mark-3d.png", "PNG", 1024, 1024)
    mark.location, mark.rotation_euler = placed
    camera.data.lens, wall.hide_render, scene.render.film_transparent = 85, False, False


main()
