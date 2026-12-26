#!/usr/bin/env python3
"""One-off seed: turn 15 rows of the UI/UX Pro Max styles.csv (MIT) into draft Stylonym entries.

Usage: python scripts/seed-from-csv.py <path/to/styles.csv>
Entries are written to data/styles/<slug>.json with status "draft". Spanish fields are left for the research chat.
"""
import csv
import json
import re
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "data" / "styles"

# csv "Style Category" -> (slug, kinds, related, derived_from)
PICK = {
    "Minimalism & Swiss Style": ("minimalism-swiss", ["visual-style", "art-movement"], ["flat-design", "bento-box-grid"], []),
    "Neumorphism": ("neumorphism", ["visual-style"], ["skeuomorphism", "claymorphism", "flat-design"], ["skeuomorphism"]),
    "Glassmorphism": ("glassmorphism", ["visual-style", "effect"], ["liquid-glass", "aurora-ui"], []),
    "Brutalism": ("brutalism", ["visual-style", "art-movement"], ["neubrutalism"], []),
    "Claymorphism": ("claymorphism", ["visual-style"], ["neumorphism", "memphis-design"], ["neumorphism"]),
    "Aurora UI": ("aurora-ui", ["visual-style", "effect"], ["glassmorphism", "vaporwave"], []),
    "Flat Design": ("flat-design", ["visual-style"], ["skeuomorphism", "minimalism-swiss"], []),
    "Skeuomorphism": ("skeuomorphism", ["visual-style"], ["flat-design", "neumorphism"], []),
    "Liquid Glass": ("liquid-glass", ["visual-style", "effect"], ["glassmorphism"], ["glassmorphism"]),
    "Neubrutalism": ("neubrutalism", ["visual-style"], ["brutalism", "memphis-design"], ["brutalism"]),
    "Bento Box Grid": ("bento-box-grid", ["layout-pattern"], ["minimalism-swiss"], []),
    "Y2K Aesthetic": ("y2k", ["visual-style"], ["vaporwave", "cyberpunk-ui"], []),
    "Cyberpunk UI": ("cyberpunk-ui", ["visual-style"], ["y2k", "vaporwave"], []),
    "Memphis Design": ("memphis-design", ["art-movement", "visual-style"], ["neubrutalism", "claymorphism"], []),
    "Vaporwave": ("vaporwave", ["visual-style"], ["y2k", "aurora-ui"], []),
}

PERF = {"excellent": "excellent", "good": "good", "moderate": "moderate", "medium": "moderate", "heavy": "heavy", "poor": "heavy", "low": "heavy"}
A11Y = {"aaa": "aaa", "aa": "aa"}


def split(value, sep=","):
    return [p.strip() for p in value.split(sep) if p.strip()]


def rating(value, table):
    low = value.lower()
    for key, mapped in table.items():
        if key in low:
            return mapped
    return None


def tokens(value):
    out = {}
    for part in re.split(r",\s*(?=--)", value):
        if ":" in part:
            key, val = part.split(":", 1)
            key = key.strip()
            if re.fullmatch(r"--[a-z0-9-]+", key):
                out[key] = val.strip()
    return out


def build(row, slug, kinds, related, derived):
    ratings = {}
    cx = row["Complexity"].strip().lower()
    if cx in ("low", "medium", "high"):
        ratings["complexity"] = cx
    if (p := rating(row["Performance"], PERF)):
        ratings["performance"] = p
    if (a := rating(row["Accessibility"], A11Y)):
        ratings["accessibility"] = a
    ratings["notes"] = f"Source values: performance {row['Performance']!r}, accessibility {row['Accessibility']!r}, mobile {row['Mobile-Friendly']!r}."
    swatches = sorted(set(re.findall(r"#[0-9A-Fa-f]{6}\b", row["Primary Colors"] + " " + row["Secondary Colors"])))
    entry = {
        "slug": slug,
        "name": {"en": row["Style Category"]},
        "aliases": {"en": [], "es": []},
        "kinds": kinds,
        "tags": [],
        "summary": {"en": f"{row['Style Category']}: " + ", ".join(split(row["Keywords"])[:6]) + "."},
        "traits": {"en": split(row["Keywords"])},
        "origin": {"era": row["Era/Origin"].strip() or "Unknown"},
        "use_when": {"en": split(row["Best For"])},
        "avoid_when": {"en": split(row["Do Not Use For"])},
        "palette": {"guidance": {"en": f"Primary: {row['Primary Colors']}. Secondary: {row['Secondary Colors']}."}, "swatches": swatches},
        "motion": {"en": row["Effects & Animation"]},
        "tokens": tokens(row["Design System Variables"]),
        "css_hints": split(row["CSS/Technical Keywords"]),
        "checklist": {"en": [c.strip(" ,") for c in row["Implementation Checklist"].split("☐") if c.strip(" ,")]},
        "ratings": ratings,
        "prompt": {"en": row["AI Prompt Keywords"]},
        "examples": [],
        "related": related,
        "derived_from": derived,
        "sources": [
            {
                "title": "UI/UX Pro Max Skill, styles dataset",
                "url": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
                "type": "dataset",
                "license": "MIT",
                "note": "Seed data; see ATTRIBUTION.md and third_party/ui-ux-pro-max/LICENSE.",
            }
        ],
        "provenance": {"origin": "ui-ux-pro-max", "license": "MIT", "note": "Auto-seeded draft. Needs research, a Spanish translation and at least one real example."},
        "status": "draft",
    }
    return entry


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    rows = {r["Style Category"]: r for r in csv.DictReader(open(sys.argv[1], encoding="utf-8"))}
    missing = [name for name in PICK if name not in rows]
    if missing:
        sys.exit(f"rows not found in CSV: {missing}")
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (slug, kinds, related, derived) in PICK.items():
        entry = build(rows[name], slug, kinds, related, derived)
        (OUT / f"{slug}.json").write_text(json.dumps(entry, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote {len(PICK)} draft styles to {OUT}")


if __name__ == "__main__":
    main()
