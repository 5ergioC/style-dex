#!/usr/bin/env python3
"""Rebuild brand/lockup.svg: the mark plus "Stylonym" outlined from Archivo Black (SIL OFL, third_party/archivo-black).

Usage: python scripts/build-lockup.py   (needs fontTools)
The text becomes vector paths, so the file does not depend on any installed font.
"""
import re
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "third_party" / "archivo-black" / "ArchivoBlack-Regular.ttf"
MARK = ROOT / "brand" / "mark.svg"
OUT = ROOT / "brand" / "lockup.svg"

TEXT = "Stylonym"
SIZE = 56  # font size in lockup units (the mark is 100 tall)
TRACKING = -0.02  # em, tightens the heavy face a little
GAP = 14  # space between the mark and the text

font = TTFont(FONT)
glyphs = font.getGlyphSet()
cmap = font.getBestCmap()
upem = font["head"].unitsPerEm
cap = getattr(font["OS/2"], "sCapHeight", 0) or int(upem * 0.7)
scale = SIZE / upem

pen = SVGPathPen(glyphs)
x = 0.0
for ch in TEXT:
    name = cmap[ord(ch)]
    glyphs[name].draw(TransformPen(pen, (1, 0, 0, 1, x, 0)))
    x += glyphs[name].width + TRACKING * upem
text_width = (x - TRACKING * upem) * scale
path = pen.getCommands()

mark_inner = re.search(r"</title>(.*)</svg>", MARK.read_text(encoding="utf-8"), re.S).group(1).strip()
text_x = 100 + GAP  # the mark spans about 100 units
baseline = 56 + cap * scale / 2  # centre the capitals on the front card
width = round(text_x + text_width + 6, 1)

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 100" width="{round(width * 2)}" height="200" role="img" aria-labelledby="t">
  <title id="t">Stylonym</title>
  <g>
    {mark_inner}
  </g>
  <path fill="#111" transform="translate({text_x} {round(baseline, 2)}) scale({round(scale, 5)} {round(-scale, 5)})" d="{path}"/>
</svg>
"""
OUT.write_text(svg, encoding="utf-8")
print(f"wrote {OUT.name}: viewBox width {width}, text width {round(text_width, 1)}, cap height {round(cap * scale, 1)}")
