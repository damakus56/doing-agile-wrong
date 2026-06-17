#!/usr/bin/env python3
"""Build js/comic-data.js (window.COMIC) from story/script.json so the site
works over file:// and GitHub Pages without any fetch()."""
import json, os

ROOT = os.path.dirname(os.path.abspath(__file__))
src = json.load(open(os.path.join(ROOT, "story", "script.json")))

# per-character display colour + accent for speech attribution
COLORS = {
    "reg":   "#1F2A44",
    "priya": "#2A9D8F",
    "dieter":"#5B6472",
    "fatima":"#E8743B",
    "joe":   "#3E7C4F",
    "kwame": "#1C6E8C",
    "linda": "#8E3B6B",
    "tyler": "#0E8C7F",
    "bea":   "#C99A2E",
}

chars = []
for c in src["characters"]:
    chars.append({
        "id": c["id"],
        "name": c["name"],
        "role": c["role"],
        "demographics": c["demographics"],
        "personality": c["personality"],
        "signatureProps": c["signatureProps"],
        "color": COLORS.get(c["id"], "#1F2A44"),
        "image": "assets/characters/char_%s.jpg" % c["id"],
    })

# Maturity / throughput HUD values per act (the running-gag dashboard)
ACT_HUD = {
    1: {"maturity": "Level 0", "throughput": "100%", "invoice": "£0",          "note": "Pre-transformation baseline"},
    2: {"maturity": "Level 3", "throughput": "82%",  "invoice": "£500,000",    "note": "Ceremonies deployed"},
    3: {"maturity": "Level 7", "throughput": "50%",  "invoice": "£1,000,000",  "note": "Doubling down"},
    4: {"maturity": "Level ∞", "throughput": "0%",   "invoice": "£64,000,000", "note": "Hyper-Agile achieved"},
}

panels = []
seq = 0
for act in src["acts"]:
    for p in act["panels"]:
        seq += 1
        panels.append({
            "id": p["id"],
            "seq": seq,
            "act": act["act"],
            "actTitle": act["title"],
            "image": "assets/panels/panel_%02d.jpg" % seq,
            "characters": p["characters"],
            "setting": p["setting"],
            "caption": p.get("caption", ""),
            "dialogue": p.get("dialogue", []),
            "jokeBeat": p.get("jokeBeat", ""),
        })

out = {
    "meta": src["meta"],
    "characters": chars,
    "runningGags": src["runningGags"],
    "acts": [{"act": a["act"], "title": a["title"]} for a in src["acts"]],
    "actHud": ACT_HUD,
    "panels": panels,
}

js = "// AUTO-GENERATED from story/script.json by build_data.py — do not edit by hand.\n"
js += "window.COMIC = " + json.dumps(out, ensure_ascii=False, indent=2) + ";\n"
open(os.path.join(ROOT, "js", "comic-data.js"), "w").write(js)
print("Wrote js/comic-data.js with", len(panels), "panels,", len(chars), "characters,", len(out["runningGags"]), "gags")
