#!/usr/bin/env python3
"""Install the repository icon into the Capacitor-generated Android launcher resources."""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
res = root / "android" / "app" / "src" / "main" / "res"
source = root / "icon-512.png"
if not source.exists():
    raise SystemExit(f"Missing source icon: {source}")

# Android launcher raster sizes. The source is already a square PNG with the
# complete artwork, so use the same image for legacy, round and adaptive
# foreground resources. Android applies the launcher mask to adaptive icons.
sizes = {
    "mdpi": 48,
    "hdpi": 72,
    "xhdpi": 96,
    "xxhdpi": 144,
    "xxxhdpi": 192,
}
image = Image.open(source).convert("RGBA")
for density, pixels in sizes.items():
    target_dir = res / f"mipmap-{density}"
    target_dir.mkdir(parents=True, exist_ok=True)
    rendered = image.resize((pixels, pixels), Image.Resampling.LANCZOS)
    for name in ("ic_launcher.png", "ic_launcher_round.png", "ic_launcher_foreground.png"):
        rendered.save(target_dir / name, format="PNG", optimize=True)

# Keep the generated adaptive-icon XML, but make its background match the
# supplied artwork rather than Capacitor's default background color.
values = res / "values"
values.mkdir(parents=True, exist_ok=True)
background = values / "ic_launcher_background.xml"
background.write_text(
    '''<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#07111F</color>\n</resources>\n''',
    encoding="utf-8",
)
print(f"Installed Android launcher icon from {source}")
