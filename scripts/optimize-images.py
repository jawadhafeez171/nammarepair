"""Convert the source PNGs in design/source-images into web-sized WebP files.

Run once after changing a source image:  npm run images
Output goes to public/img, which Next.js serves as /img/...
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design" / "source-images"
OUT = ROOT / "public" / "img"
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

# Brand: logo and favicons from design/source-images/logo-house.png (transparent PNG).
logo = Image.open(SRC / "logo-house.png").convert("RGBA")
alpha = logo.getchannel("A").point(lambda v: 255 if v > 16 else 0)
logo = logo.crop(alpha.getbbox())  # trim the invisible margin
side = max(logo.size)
square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
square.paste(logo, ((side - logo.width) // 2, (side - logo.height) // 2))


def icon(size, pad=0.0, background=None):
    """The logo at `size` px, with `pad` (fraction of size) around it."""
    inner = round(size * (1 - 2 * pad))
    canvas = Image.new("RGBA", (size, size), background or (0, 0, 0, 0))
    canvas.alpha_composite(square.resize((inner, inner), Image.LANCZOS), ((size - inner) // 2,) * 2)
    return canvas


# Header logo: shown at 36px, so 108px covers 3x screens.
save_webp(icon(108), OUT / "logo.webp", quality=90)
# Large copy for WhatsApp Business, Google Business Profile, print.
icon(512, pad=0.06).save(ROOT / "design" / "logo-512.png", optimize=True)
print("design/logo-512.png")
# Favicons. Browsers ask for /favicon.ico by default; PNGs for those that prefer them.
icon(48).save(ROOT / "public" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("public/favicon.ico")
icon(32).save(OUT / "favicon-32.png", optimize=True)
icon(192, pad=0.08).save(OUT / "icon-192.png", optimize=True)
icon(512, pad=0.08).save(OUT / "icon-512.png", optimize=True)
# iPhone home screen: needs an opaque background, so use the site's ivory.
icon(180, pad=0.12, background=(250, 247, 240, 255)).convert("RGB").save(OUT / "apple-touch-icon.png", optimize=True)
print("public/img/favicon-32.png, icon-192.png, icon-512.png, apple-touch-icon.png")
