#!/usr/bin/env python3
"""Rebuild board-preview.html from the board template, the collage pictures and the sample data.

For maintainers only: this is not part of the plugin, and the board needs no Python.
Run after changing any of them: python3 scripts/build-board-preview.py
"""
import json
import re
from pathlib import Path

here = Path(__file__).resolve().parent
assets = here.parent / "plugins/new-year-resolution/skills/new-year-resolution/assets"

sample = json.loads((here / "board-sample.json").read_text(encoding="utf-8"))
block = json.dumps(sample, ensure_ascii=False, indent=2).replace("<", "\\u003c")
template = (assets / "board-template.html").read_text(encoding="utf-8")
page, count = re.subn(
    r'(<script type="application/json" id="data">\n).*?(\n</script>)',
    lambda m: m.group(1) + block + m.group(2),
    template,
    count=1,
    flags=re.S,
)
if count != 1:
    raise SystemExit("Data block not found in board-template.html")
# The preview can switch themes, so it carries the collage pictures too.
page += (assets / "collage-pictures.html").read_text(encoding="utf-8")
(assets / "board-preview.html").write_text(page, encoding="utf-8")
print("Wrote", assets / "board-preview.html")
