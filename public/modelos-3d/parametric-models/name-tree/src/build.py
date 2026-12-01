"""Assemble name-tree-maker.html from template.html + shared code/fonts of the jersey keychain maker.

Run:  python3 name-tree/src/build.py   (from the Parametric Models folder or anywhere)
"""
from pathlib import Path

here = Path(__file__).resolve().parent
root = here.parent.parent
jersey = (root / "jersey-keychain" / "jersey-keychain-maker.html").read_text().split("\n")


def block(start_marker, end_marker):
    """Lines from the one starting with start_marker up to (not including) the one starting with end_marker."""
    s = next(i for i, l in enumerate(jersey) if l.startswith(start_marker))
    e = next(i for i, l in enumerate(jersey) if i > s and l.startswith(end_marker))
    return "\n".join(jersey[s:e])


shared = "\n".join([
    block("function toMesh(", "// per-object print overrides"),   # toMesh, fixTJunctions, enc, uuid, meshXML
    next(l for l in jersey if l.startswith("const esc = ")),
    block("// ---------- minimal ZIP", "// ---------- batch layout"),  # CRC, crc32, zip (buildSTL lives in template.html)
])
fonts_line = next(l for l in jersey if l.startswith("const FONT_DATA = "))
fonts = fonts_line[len("const FONT_DATA = "):].rstrip().rstrip(";")

# Impact (default font) comes from macOS — embedded for personal use; it is not a free font, so don't publish the
# built file. If it's missing, the maker falls back to Bebas Neue.
import base64, json
impact = Path("/System/Library/Fonts/Supplemental/Impact.ttf")
if impact.exists():
    data = json.loads(fonts)
    fonts = json.dumps({"impact": {"label": "Impact", "data": base64.b64encode(impact.read_bytes()).decode()}, **data})

tpl = (here / "template.html").read_text()
out = tpl.replace("/*@@INJECT@@*/", shared).replace("/*@@FONTS@@*/", fonts)
assert "@@" not in out
(root / "name-tree" / "name-tree-maker.html").write_text(out)
print("wrote", root / "name-tree" / "name-tree-maker.html", len(out) // 1024, "KB")
