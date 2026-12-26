#!/usr/bin/env python3
"""Render brand/*.svg to PNG and favicon.ico with headless Chrome (no extra dependencies).

Usage: python scripts/render-brand.py [name ...]   (all files when no name is given)
The scene behind social-card comes from Blender: see scripts/social-card.py.
Set CHROME_PATH if Chrome is not in a default location.
"""
import base64
import os
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

BRAND = Path(__file__).resolve().parent.parent / "brand"
OUT = BRAND / "png"

CANDIDATES = [
    os.environ.get("CHROME_PATH", ""),
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "/usr/bin/google-chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
]
chrome = next((c for c in CANDIDATES if c and Path(c).exists()), None)
if not chrome:
    sys.exit("Chrome not found; set CHROME_PATH")

# name, svg, canvas w, h, image size, background css, padding handled by image size
JOBS = [
    ("favicon-16", "favicon.svg", 16, 16, 16, "transparent"),
    ("favicon-32", "favicon.svg", 32, 32, 32, "transparent"),
    ("favicon-48", "favicon.svg", 48, 48, 48, "transparent"),
    ("apple-touch-icon", "mark.svg", 180, 180, 132, "#ffffff"),
    ("icon-192", "mark.svg", 192, 192, 160, "transparent"),
    ("icon-512", "mark.svg", 512, 512, 432, "transparent"),
    ("mark-1024", "mark.svg", 1024, 1024, 1024, "transparent"),
    ("lockup", "lockup.svg", 1600, 400, 1600, "transparent"),
]


def mark_page(svg, w, h, size, bg):
    svg_url = (BRAND / svg).resolve().as_uri()
    return f"""<!doctype html><meta charset=utf-8><style>html,body{{margin:0;width:{w}px;height:{h}px;background:{bg};}}
body{{display:grid;place-items:center}}img{{width:{size}px;height:auto;display:block}}</style><img src="{svg_url}">"""


def social_card_page():
    scene = (BRAND / "social-card-scene.jpg").as_uri()
    font = base64.b64encode((BRAND.parent / "third_party/archivo-black/ArchivoBlack-Regular.ttf").read_bytes()).decode()
    return f"""<!doctype html><meta charset=utf-8><style>@font-face{{font-family:Archivo Black;src:url(data:font/ttf;base64,{font})}}
html,body{{margin:0;width:1200px;height:630px;overflow:hidden}}body{{background:url({scene});font-family:Archivo Black;color:#111}}
h1,p{{position:absolute;left:56px;margin:0;font-weight:400}}h1{{top:404px;font-size:88px;line-height:1;letter-spacing:-.02em}}
p{{top:508px;font-size:30px;line-height:1.2}}</style><h1>Stylonym</h1><p>Web design styles,<br>named and live</p>"""


def render(name, html, w, h):
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "p.html"
        page.write_text(html, encoding="utf-8")
        target = OUT / f"{name}.png"
        cmd = [chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
               "--default-background-color=00000000", f"--window-size={w},{h}", f"--screenshot={target}", page.resolve().as_uri()]
        subprocess.run(cmd, check=True, capture_output=True, timeout=60)
    print("wrote", target.name)


def build_ico(sizes):
    pngs = [(s, (OUT / f"favicon-{s}.png").read_bytes()) for s in sizes]
    header = struct.pack("<HHH", 0, 1, len(pngs))
    offset = 6 + 16 * len(pngs)
    entries, data = b"", b""
    for s, png in pngs:
        entries += struct.pack("<BBBBHHII", s % 256, s % 256, 0, 0, 1, 32, len(png), offset + len(data))
        data += png
    (BRAND / "favicon.ico").write_bytes(header + entries + data)
    print("wrote favicon.ico", sizes)


OUT.mkdir(parents=True, exist_ok=True)
wanted = sys.argv[1:]
for name, svg, w, h, size, bg in JOBS:
    if not wanted or name in wanted:
        render(name, mark_page(svg, w, h, size, bg), w, h)
if not wanted or "social-card" in wanted:
    render("social-card", social_card_page(), 1200, 630)
if not wanted:
    build_ico([16, 32, 48])
