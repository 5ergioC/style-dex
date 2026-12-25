"""The harbour radio room of the PC-98 sample, rendered as data instead of as a picture.

Writes four small passes that pc-98.mjs turns into 16-colour art: ids (object + material), normals, and the
light of each lamp group alone (warm lamp, cool night). Run through pc-98.mjs, or by hand:
  blender -b --factory-startup --python scripts/art/pc-98.py -- <output folder>
"""
import json
import math
import os
import sys

import bmesh
import bpy
from mathutils import Euler, Vector

OUT = sys.argv[sys.argv.index("--") + 1]
W, H = 432, 288

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
MATERIALS = ["wall", "trim", "steel", "teal", "wood", "paper", "brass", "dark", "red", "screen", "lampglow", "cream", "glass", "amber", "green", "pinkglow", "floor", "book1", "book2", "book3", "cable"]
objects = []


def register(obj, mat):
    obj["mat"] = MATERIALS.index(mat)
    objects.append(obj)
    return obj


def link(mesh, mat, loc=(0, 0, 0), rot=(0, 0, 0)):
    obj = bpy.data.objects.new(mat, mesh)
    scene.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    return register(obj, mat)


def box(loc, size, mat, rot=(0, 0, 0)):
    x, y, z = (s / 2 for s in size)
    verts = [(sx * x, sy * y, sz * z) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    mesh = bpy.data.meshes.new("box")
    mesh.from_pydata(verts, [], faces)
    return link(mesh, mat, loc, rot)


def lathe(profile, loc, mat, rot=(0, 0, 0), steps=28):
    """Turns a list of (radius, height) around z."""
    verts, faces = [], []
    for r, z in profile:
        verts += [(r * math.cos(a), r * math.sin(a), z) for a in (i / steps * math.tau for i in range(steps))]
    for k in range(len(profile) - 1):
        for i in range(steps):
            j = (i + 1) % steps
            faces.append((k * steps + i, k * steps + j, (k + 1) * steps + j, (k + 1) * steps + i))
    faces.append(tuple(range((len(profile) - 1) * steps, len(profile) * steps)))
    faces.append(tuple(reversed(range(steps))))
    mesh = bpy.data.meshes.new("lathe")
    mesh.from_pydata(verts, [], faces)
    return link(mesh, mat, loc, rot)


def cyl(loc, r, h, mat, rot=(0, 0, 0)):
    return lathe([(r, -h / 2), (r, h / 2)], loc, mat, rot)


def tube(points, r, mat):
    curve = bpy.data.curves.new("tube", "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = r
    curve.bevel_resolution = 2
    spline = curve.splines.new("NURBS")
    spline.points.add(len(points) - 1)
    for p, co in zip(spline.points, points):
        p.co = (*co, 1)
    spline.use_endpoint_u = True
    obj = bpy.data.objects.new("tube", curve)
    scene.collection.objects.link(obj)
    return register(obj, mat)


BACK = 2.6  # window wall
SIDE = 1.28  # rack wall
FACE = (math.pi / 2, 0, 0)  # a disc that looks at the camera from the window wall
LEFT = (0, -math.pi / 2, 0)  # a disc on the rack wall

# Shell: floor, ceiling, rack wall and the window wall built around its opening.
box((0, 0, -0.05), (8, 8, 0.1), "floor")
box((0, 0, 2.55), (8, 8, 0.1), "wall")
box((SIDE + 0.45, 0, 1.25), (0.1, 8, 2.6), "wall")
WX0, WX1, WZ0, WZ1 = -2.9, 0.72, 1.02, 2.12
box((0, BACK + 0.1, WZ0 / 2), (8, 0.2, WZ0), "wall")
box((0, BACK + 0.1, (WZ1 + 2.5) / 2), (8, 0.2, 2.5 - WZ1), "wall")
box(((WX1 + 4) / 2, BACK + 0.1, 1.25), (4 - WX1, 0.2, 2.5), "wall")
glass = box(((WX0 + WX1) / 2, BACK + 0.16, (WZ0 + WZ1) / 2), (WX1 - WX0, 0.01, WZ1 - WZ0), "glass")

# Window frame, mullions, handles, sill.
for x in (-1.78, -0.98, -0.14, WX1 - 0.03):
    box((x, BACK + 0.06, (WZ0 + WZ1) / 2), (0.055, 0.12, WZ1 - WZ0), "steel")
for z in (WZ0 + 0.02, WZ1 - 0.02, 1.80):
    box(((WX0 + WX1) / 2, BACK + 0.06, z), (WX1 - WX0, 0.1, 0.045), "steel")
box(((WX0 + WX1) / 2, BACK - 0.06, WZ0 - 0.02), (WX1 - WX0 + 0.12, 0.26, 0.04), "cream")
for x in (-1.02, -0.18):
    box((x, BACK - 0.03, 1.42), (0.025, 0.05, 0.12), "brass")

# Blind, half pulled up over two bays.
for i in range(9):
    z = 2.10 - i * 0.036
    box((-0.56, BACK - 0.06, z), (0.80, 0.05, 0.008), "cream", (0.5, 0, 0))
    box((0.30, BACK - 0.06, z), (0.80, 0.05, 0.008), "cream", (0.5, 0, 0))
tube([(-0.2, BACK - 0.09, 2.1), (-0.2, BACK - 0.09, 1.7), (-0.19, BACK - 0.09, 1.52)], 0.005, "cream")

# Wall above the window: clock, conduit, tannoy.
cyl((0.98, BACK - 0.03, 1.93), 0.165, 0.06, "steel", FACE)
cyl((0.98, BACK - 0.065, 1.93), 0.14, 0.01, "paper", FACE)
for angle, reach, thick in ((1.19, 0.075, 0.016), (1.78, 0.11, 0.011)):  # 2:17
    box((0.98 + math.sin(angle) * reach / 2, BACK - 0.075, 1.93 + math.cos(angle) * reach / 2), (thick, 0.004, reach), "dark", (0, angle, 0))
for k in range(12):
    a = k / 12 * math.tau
    box((0.98 + 0.115 * math.sin(a), BACK - 0.073, 1.93 + 0.115 * math.cos(a)), (0.008, 0.004, 0.024), "dark", (0, a, 0))
tube([(-3, BACK - 0.05, 2.32), (0.6, BACK - 0.05, 2.32), (1.2, BACK - 0.05, 2.32), (1.25, BACK - 0.05, 2.1), (1.25, BACK - 0.05, 1.2)], 0.018, "steel")
tube([(-3, BACK - 0.05, 2.25), (0.5, BACK - 0.05, 2.25), (1.05, BACK - 0.05, 2.25), (1.1, BACK - 0.05, 2.12)], 0.011, "cable")
for x in (-1.5, -0.6, 0.3):
    box((x, BACK - 0.04, 2.285), (0.03, 0.09, 0.13), "brass")

# Ceiling lamp, switched off, on its chains; loudspeaker and beams.
for x in (-1.75, -0.75, 0.25):
    box((x + 0.1, 1.2, 2.47), (0.10, 2.8, 0.09), "trim")
box((-0.95, 1.95, 2.275), (1.15, 0.17, 0.045), "cream", (0, 0.015, 0))
cyl((-0.95, 1.93, 2.235), 0.017, 1.02, "paper", (0, math.pi / 2 + 0.015, 0))
for x in (-1.40, -0.50):
    tube([(x, 1.95, 2.29), (x, 1.95, 2.4), (x, 1.95, 2.5)], 0.007, "brass")
    box((x, 1.95, 2.235), (0.03, 0.10, 0.05), "dark")
box((0.42, BACK - 0.14, 2.27), (0.34, 0.24, 0.26), "wood", (0.15, 0, 0))
cyl((0.42, BACK - 0.27, 2.25), 0.10, 0.02, "dark", (math.pi / 2 + 0.15, 0, 0))
cyl((0.42, BACK - 0.285, 2.25), 0.04, 0.03, "brass", (math.pi / 2 + 0.15, 0, 0))

# Desk under the window, with drawers.
DESK = 0.76
box((-0.75, BACK - 0.45, DESK), (4.6, 0.95, 0.05), "wood")
box((-0.75, BACK - 0.05, DESK / 2), (4.4, 0.05, DESK), "dark")
for x in (-1.75, -0.35):
    box((x, BACK - 0.45, 0.38), (0.5, 0.8, 0.68), "steel")
    for k in range(3):
        box((x, BACK - 0.87, 0.6 - k * 0.2), (0.44, 0.03, 0.17), "teal")
        box((x, BACK - 0.90, 0.63 - k * 0.2), (0.14, 0.03, 0.018), "brass")

# Under the desk: rolled charts in a bin.
lathe([(0.13, 0), (0.17, 0.42), (0.155, 0.42), (0.12, 0.05)], (-1.05, BACK - 0.55, 0.16), "steel")
for k, (dx, dy, lean) in enumerate(((-0.07, 0, -0.16), (0.0, 0.03, 0.05), (0.06, -0.02, 0.2), (0.02, -0.07, -0.05))):
    cyl((-1.05 + dx * 1.4, BACK - 0.55 + dy, 0.46), 0.035, 0.42, "paper" if k != 2 else "red", (0, lean, 0))


def knob(x, y, z, r, mat="dark"):
    lathe([(r * 1.25, 0), (r * 1.25, 0.006), (r, 0.008), (r * 0.85, 0.035)], (x, y, z), mat, FACE)
    box((x, y - 0.037, z + r * 0.45), (r * 0.22, 0.004, r * 0.8), "paper")


def meter(x, y, z, w, h, needle, face="amber"):
    box((x, y, z), (w + 0.024, 0.02, h + 0.024), "dark")
    box((x, y - 0.012, z), (w, 0.006, h), face)
    box((x + needle * w * 0.2, y - 0.017, z), (0.006, 0.003, h * 0.72), "red", (0, needle, 0))
    box((x, y - 0.017, z - h * 0.42), (w * 0.5, 0.003, h * 0.1), "dark")


# The transceiver: main dial, meters, switches, speaker slots, handles.
RX, RY, RZ = -0.72, BACK - 0.62, DESK + 0.025
box((RX, RY + 0.2, RZ + 0.175), (0.86, 0.4, 0.35), "teal")
front = RY - 0.006
box((RX, front, RZ + 0.175), (0.82, 0.012, 0.31), "steel")
lathe([(0.082, 0), (0.082, 0.01), (0.07, 0.015), (0.066, 0.05), (0.058, 0.055)], (RX + 0.02, front, RZ + 0.115), "dark", FACE)
cyl((RX + 0.045, front - 0.06, RZ + 0.14), 0.012, 0.016, "cream", FACE)
box((RX + 0.02, front - 0.008, RZ + 0.262), (0.30, 0.02, 0.075), "dark")
box((RX + 0.02, front - 0.02, RZ + 0.262), (0.27, 0.006, 0.05), "screen")
for k in range(11):
    box((RX - 0.10 + k * 0.024, front - 0.025, RZ + 0.254), (0.004, 0.003, 0.028 if k % 5 == 0 else 0.016), "dark")
box((RX + 0.055, front - 0.026, RZ + 0.262), (0.006, 0.003, 0.05), "red")
meter(RX - 0.29, front - 0.01, RZ + 0.245, 0.15, 0.085, 0.4)
meter(RX + 0.31, front - 0.01, RZ + 0.245, 0.12, 0.085, -0.5)
for k in range(4):
    knob(RX + 0.18 + k * 0.066, front, RZ + 0.13, 0.021)
for k in range(5):
    cyl((RX + 0.17 + k * 0.055, front - 0.006, RZ + 0.055), 0.011, 0.02, ["red", "cream", "cream", "green", "amber"][k], FACE)
for k in range(6):
    box((RX - 0.29, front - 0.006, RZ + 0.05 + k * 0.022), (0.19, 0.006, 0.009), "dark")
for s in (-1, 1):
    tube([(RX + s * 0.40, front, RZ + 0.05), (RX + s * 0.40, front - 0.07, RZ + 0.05), (RX + s * 0.40, front - 0.07, RZ + 0.3), (RX + s * 0.40, front, RZ + 0.3)], 0.009, "brass")

# On top of it: a tape recorder with two reels, a tin of pencils.
TZ = RZ + 0.35
box((RX - 0.12, RY + 0.17, TZ + 0.05), (0.50, 0.26, 0.10), "cream", (0, 0, 0))
box((RX - 0.12, RY + 0.29, TZ + 0.19), (0.50, 0.08, 0.27), "dark", (-0.1, 0, 0))
for s in (-1, 1):
    cyl((RX - 0.12 + s * 0.12, RY + 0.235, TZ + 0.21), 0.095, 0.014, "steel", (math.pi / 2 - 0.1, 0, 0))
    cyl((RX - 0.12 + s * 0.12, RY + 0.224, TZ + 0.21), 0.06 if s < 0 else 0.04, 0.012, "wood", (math.pi / 2 - 0.1, 0, 0))
    cyl((RX - 0.12 + s * 0.12, RY + 0.214, TZ + 0.21), 0.018, 0.012, "cream", (math.pi / 2 - 0.1, 0, 0))
for k in range(6):
    box((RX - 0.29 + k * 0.045, RY + 0.035, TZ + 0.05), (0.034, 0.012, 0.045), "red" if k == 4 else "steel")
box((RX + 0.03, RY + 0.035, TZ + 0.055), (0.09, 0.01, 0.055), "amber")
lathe([(0.035, 0), (0.035, 0.11)], (RX + 0.27, RY + 0.14, TZ), "red")
for k, (dx, a) in enumerate([(-0.012, -0.2), (0.0, 0.08), (0.014, 0.28)]):
    cyl((RX + 0.27 + dx * 2, RY + 0.14, TZ + 0.14), 0.006, 0.13, ["amber", "green", "cream"][k], (0, a, 0))

# Desk lamp with a bent arm, left of the radio.
LX, LY = -1.62, BACK - 0.55
lathe([(0.10, 0), (0.10, 0.015), (0.03, 0.03), (0.015, 0.05)], (LX, LY, RZ), "red")
tube([(LX, LY, RZ + 0.03), (LX - 0.10, LY, RZ + 0.24), (LX - 0.12, LY, RZ + 0.36), (LX + 0.02, LY - 0.03, RZ + 0.50), (LX + 0.16, LY - 0.05, RZ + 0.53)], 0.011, "brass")
TILT = (0.25, -0.50, 0)
shade = lathe([(0.145, -0.10), (0.13, -0.06), (0.08, 0.02), (0.035, 0.06), (0.03, 0.10)], (LX + 0.21, LY - 0.06, RZ + 0.47), "red", TILT)
# Open mouth: without its lower cap the bulb is seen.
bm = bmesh.new()
bm.from_mesh(shade.data)
bm.faces.ensure_lookup_table()
bmesh.ops.delete(bm, geom=[bm.faces[-1]], context="FACES_ONLY")
bm.to_mesh(shade.data)
bulb = Vector((LX + 0.21, LY - 0.06, RZ + 0.47)) + Euler(TILT).to_matrix() @ Vector((0, 0, -0.055))
lathe([(0.0, -0.05), (0.035, -0.035), (0.045, 0), (0.03, 0.035), (0.012, 0.05)], bulb, "lampglow", TILT)

# Papers, open log, mug, telephone, ashtray of paper clips, ruler.
box((-1.22, BACK - 0.72, RZ + 0.012), (0.34, 0.26, 0.022), "book1", (0, 0, 0.12))
box((-1.305, BACK - 0.73, RZ + 0.027), (0.165, 0.24, 0.012), "paper", (0, 0.05, 0.12))
box((-1.137, BACK - 0.71, RZ + 0.027), (0.165, 0.24, 0.012), "paper", (0, -0.05, 0.12))
for k in range(6):
    box((-1.30 - k * 0.004, BACK - 0.82 + k * 0.032, RZ + 0.036), (0.12 if k % 3 else 0.08, 0.004, 0.002), "steel", (0, 0.05, 0.12))
    box((-1.14 - k * 0.004, BACK - 0.80 + k * 0.032, RZ + 0.036), (0.12 if k % 2 else 0.07, 0.004, 0.002), "steel", (0, -0.05, 0.12))
box((-0.52, BACK - 0.83, RZ + 0.004), (0.36, 0.2, 0.006), "paper", (0, 0, -0.2))
box((-0.10, BACK - 0.80, RZ + 0.004), (0.22, 0.28, 0.006), "paper", (0, 0, 0.35))
box((-0.45, BACK - 0.86, RZ + 0.012), (0.30, 0.028, 0.006), "amber", (0, 0, 0.1))
MUG = (-1.00, BACK - 0.50, RZ)
lathe([(0.042, 0), (0.046, 0.01), (0.046, 0.10), (0.04, 0.10), (0.038, 0.085)], MUG, "cream")
tube([(MUG[0] + 0.045, MUG[1], RZ + 0.08), (MUG[0] + 0.09, MUG[1], RZ + 0.08), (MUG[0] + 0.09, MUG[1], RZ + 0.025), (MUG[0] + 0.045, MUG[1], RZ + 0.025)], 0.008, "cream")
box((MUG[0] - 0.005, MUG[1] - 0.046, RZ + 0.055), (0.05, 0.006, 0.02), "red")

# Telephone switchboard right of the radio, against the window wall.
box((0.18, BACK - 0.30, RZ + 0.21), (0.60, 0.34, 0.42), "wood")
box((0.18, BACK - 0.475, RZ + 0.24), (0.54, 0.012, 0.32), "dark")
for row in range(4):
    for col in range(8):
        cyl((-0.03 + col * 0.06, BACK - 0.485, RZ + 0.35 - row * 0.055), 0.013, 0.01, "amber" if (row * 5 + col * 3) % 7 == 0 else "brass", FACE)
for k, (a, b) in enumerate([(0, 4), (2, 7), (5, 6)]):
    x0, x1 = -0.03 + a * 0.06, -0.03 + b * 0.06
    tube([(x0, BACK - 0.49, RZ + 0.295 - k * 0.05), (x0, BACK - 0.56, RZ + 0.26), ((x0 + x1) / 2, BACK - 0.56, RZ + 0.06), (x1, BACK - 0.56, RZ + 0.10), (x1, BACK - 0.49, RZ + 0.18)], 0.007, ["red", "cream", "green"][k])
for k in range(5):
    lathe([(0.032, 0), (0.028, 0.05), (0.0, 0.055)], (-0.02 + k * 0.1, BACK - 0.35, RZ + 0.42), ["steel", "brass", "steel", "red", "steel"][k])

# Racks along the side wall, receding: receivers, tape decks, breakers, patch panels.
for r, y in enumerate((2.15, 1.50, 0.85)):
    x = SIDE - 0.05
    box((x + 0.25, y, 1.02), (0.5, 0.60, 2.04), "teal" if r != 1 else "steel")
    f = x - 0.006
    for u in range(8):
        z = 1.90 - u * 0.235
        kind = (r * 3 + u) % 5
        box((f, y, z), (0.02, 0.53, 0.215), "steel" if (u + r) % 3 else "dark")
        g = f - 0.012
        for s in (-1, 1):
            box((g - 0.004, y + s * 0.25, z + 0.07), (0.008, 0.016, 0.016), "brass")
            box((g - 0.004, y + s * 0.25, z - 0.07), (0.008, 0.016, 0.016), "brass")
        if kind == 0:
            for s in (-1, 1):
                cyl((g, y + s * 0.12, z), 0.085, 0.02, "cream", LEFT)
                cyl((g - 0.012, y + s * 0.12, z), 0.05, 0.02, "wood", LEFT)
                cyl((g - 0.02, y + s * 0.12, z), 0.016, 0.02, "dark", LEFT)
        elif kind == 1:
            for k in range(3):
                box((g, y - 0.15 + k * 0.15, z + 0.02), (0.014, 0.12, 0.11), "amber" if (k + r) % 2 else "screen")
                box((g - 0.01, y - 0.15 + k * 0.15, z + 0.02), (0.004, 0.008, 0.09), "red", (0.5 - k * 0.4, 0, 0))
        elif kind == 2:
            for a in range(3):
                for k in range(8):
                    cyl((g, y - 0.19 + k * 0.054, z + 0.055 - a * 0.055), 0.014, 0.016, ["green", "brass", "red", "brass", "amber"][(a * 3 + k * (r + 2)) % 5], LEFT)
        elif kind == 3:
            for k in range(7):
                box((g, y, z + 0.075 - k * 0.025), (0.014, 0.42, 0.011), "dark" if (u + r) % 3 else "steel")
        else:
            for k in range(3):
                cyl((g - 0.012, y - 0.16 + k * 0.12, z - 0.02), 0.036, 0.04, "dark" if (u + r) % 3 else "cream", LEFT)
            box((g, y + 0.17, z), (0.014, 0.10, 0.14), "screen")
tube([(1.10, 2.3, 2.08), (1.10, 1.8, 2.20), (1.05, 1.4, 2.12), (1.10, 1.0, 2.24), (1.15, 0.6, 2.1)], 0.02, "cable")
tube([(1.17, 2.3, 2.08), (1.15, 1.9, 2.28), (1.15, 1.2, 2.2), (1.15, 0.6, 2.3)], 0.016, "red")

# Between window and racks: chart, key board, fire bucket hook, shelf of logs.
box((1.02, BACK - 0.012, 1.42), (0.50, 0.012, 0.56), "paper")
for k in range(9):
    a = k * 0.7
    box((0.92 + 0.09 * math.sin(a) + k * 0.018, BACK - 0.022, 1.22 + k * 0.045), (0.07, 0.004, 0.012), "teal", (0, a, 0))
box((1.15, BACK - 0.022, 1.52), (0.13, 0.004, 0.10), "book2", (0, 0.5, 0))
cyl((1.17, BACK - 0.024, 1.30), 0.045, 0.004, "red", FACE)
cyl((1.17, BACK - 0.028, 1.30), 0.034, 0.004, "paper", FACE)
for x, z in ((0.82, 1.68), (1.28, 1.68), (0.82, 1.16), (1.28, 1.16)):
    cyl((x, BACK - 0.03, z), 0.012, 0.02, "red", FACE)

# ---------------------------------------------------------------------------------------------- camera
cam_data = bpy.data.cameras.new("cam")
cam_data.sensor_width = 36
cam_data.lens = 26
cam = bpy.data.objects.new("cam", cam_data)
scene.collection.objects.link(cam)
cam.location = (-0.55, -0.12, 1.50)
cam.rotation_euler = (Vector((-0.28, 2.6, 1.40)) - cam.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = cam

scene.render.engine = "CYCLES"
scene.cycles.device = "GPU"
bpy.ops.preferences.addon_enable(module="cycles")
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "OPTIX"
prefs.get_devices()
scene.render.resolution_x, scene.render.resolution_y = W, H
scene.render.resolution_percentage = 100
scene.view_settings.view_transform = "Raw"
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.render.dither_intensity = 0
scene.world = bpy.data.worlds.new("world")
scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0


def emission(color=None, normal=False):
    mat = bpy.data.materials.new("pass")
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    nodes.clear()
    out = nodes.new("ShaderNodeOutputMaterial")
    emit = nodes.new("ShaderNodeEmission")
    links.new(emit.outputs[0], out.inputs[0])
    if normal:
        geo = nodes.new("ShaderNodeNewGeometry")
        half = nodes.new("ShaderNodeVectorMath")
        half.operation = "MULTIPLY_ADD"
        half.inputs[1].default_value = half.inputs[2].default_value = (0.5, 0.5, 0.5)
        links.new(geo.outputs["Normal"], half.inputs[0])
        links.new(half.outputs[0], emit.inputs[0])
    else:
        emit.inputs[0].default_value = (*color, 1)
    return mat


def dress(pick):
    for obj in objects:
        obj.data.materials.clear()
        obj.data.materials.append(pick(obj))


def shoot(name, samples, depth="8"):
    scene.cycles.samples = samples
    scene.cycles.use_denoising = samples > 1
    # One sample in the middle of the pixel keeps ids whole; light passes use the normal filter.
    scene.cycles.pixel_filter_type = "BOX" if samples > 1 else "BLACKMAN_HARRIS"
    scene.cycles.filter_width = 1.0 if samples > 1 else 0.01
    scene.render.image_settings.color_depth = depth
    scene.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True)


for n, obj in enumerate(objects):
    obj["pid"] = n + 1
dress(lambda o: emission(((o["pid"] % 256) / 255, (o["pid"] // 256) / 255, o["mat"] / 255)))
shoot("ids", 1)
normal_mat = emission(normal=True)
dress(lambda o: normal_mat)
shoot("normals", 1)

clay = bpy.data.materials.new("clay")
clay.use_nodes = True
clay.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.75, 0.75, 0.75, 1)
clay.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.55
dress(lambda o: clay)
for obj in objects:
    if MATERIALS[obj["mat"]] in ("glass", "lampglow"):
        obj.hide_render = True


def light(kind, loc, power, target=None, **kw):
    data = bpy.data.lights.new(kind, kind)
    data.energy = power
    for key, value in kw.items():
        setattr(data, key, value)
    obj = bpy.data.objects.new(kind, data)
    scene.collection.objects.link(obj)
    obj.location = loc
    if target is not None:
        obj.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return obj


warm = [light("POINT", bulb, 7.5, shadow_soft_size=0.02), light("POINT", (1.0, 0.0, 1.9), 5, shadow_soft_size=0.1)]
cool = [
    light("AREA", (-2.6, 5.2, 3.0), 420, (0.3, 1.0, 0.7), size=0.7),
    light("AREA", (-1.0, -1.2, 2.2), 7, (0.2, 2.6, 1.1), size=1.6),
    light("POINT", (-0.95, 1.0, 0.75), 1.6, shadow_soft_size=0.05),
]
for name, on, off in (("warm", warm, cool), ("cool", cool, warm)):
    for lamp in on:
        lamp.hide_render = False
    for lamp in off:
        lamp.hide_render = True
    shoot(name, 256, "16")

with open(os.path.join(OUT, "materials.json"), "w", encoding="utf-8") as f:
    json.dump(MATERIALS, f)
print("objects", len(objects))
