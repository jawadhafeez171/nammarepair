"""Convert the source PNGs in public/images into web-sized WebP files.

Run once after changing a source image:  npm run images
Output goes to src/assets/img and is copied into dist/ by the build.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "images"
OUT = ROOT / "src" / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)

# name -> widths to generate
PHOTOS = {
    "homepage-hero": [560, 1120],
    "washing-machine": [640, 1280],
    "refrigerator": [640, 1280],
    "ac-hero": [640, 1280],
    "about-technician": [640, 1280],
    "bengaluru-coverage": [640, 1280],
    "technician-inspection": [640, 1280],
    "ac-alternate": [640, 1280],
}


def save_webp(im, path, quality=78):
    im.save(path, "WEBP", quality=quality, method=6)
    print(f"{path.relative_to(ROOT)}  {path.stat().st_size // 1024} KB")


for name, widths in PHOTOS.items():
    src = Image.open(SRC / f"{name}.png").convert("RGB")
    for w in widths:
        h = round(src.height * w / src.width)
        save_webp(src.resize((w, h), Image.LANCZOS), OUT / f"{name}-{w}.webp")

# Brand icons (logo.svg, favicon-32.png, apple-touch-icon.png) are exported from
# src/assets/img/logo.svg (rendered once in a browser). Re-export them if the logo changes.
