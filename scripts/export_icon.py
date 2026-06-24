"""Export Wanderly icon assets from the premium square artwork."""

from __future__ import annotations

import os

from PIL import Image

SIZE = 1024
BG = (251, 247, 244)
# Padding around artwork (larger = smaller icon content on home screen).
CONTENT_INSET = 0.24
ANDROID_EXTRA_INSET = 0.04
# Pixels near cream in the source are made transparent.
BG_TOLERANCE = 28

ROOT = os.path.join(os.path.dirname(__file__), '..')
ASSETS = os.path.join(ROOT, 'assets')
SCRIPT_DIR = os.path.dirname(__file__)
SOURCE_CANDIDATES = [
    os.path.join(SCRIPT_DIR, 'icon-source.png'),
    os.path.join(ASSETS, 'wanderly-premium-icon.png'),
]


def find_source() -> str:
    for path in SOURCE_CANDIDATES:
        if os.path.isfile(path):
            return path
    raise FileNotFoundError('Premium icon source not found')


def to_square_icon(source: Image.Image) -> Image.Image:
    rgb = source.convert('RGB')
    w, h = rgb.size
    side = min(w, h)
    left = (w - side) // 2
    top = (h - side) // 2
    cropped = rgb.crop((left, top, left + side, top + side))
    return cropped.resize((SIZE, SIZE), Image.Resampling.LANCZOS)


def strip_cream_background(image: Image.Image) -> Image.Image:
    rgba = image.convert('RGBA')
    pixels = rgba.load()
    width, height = rgba.size
    for y in range(height):
        for x in range(width):
            red, green, blue, alpha = pixels[x, y]
            if (
                abs(red - BG[0]) <= BG_TOLERANCE
                and abs(green - BG[1]) <= BG_TOLERANCE
                and abs(blue - BG[2]) <= BG_TOLERANCE
            ):
                pixels[x, y] = (red, green, blue, 0)
    return rgba


def fit_with_padding(source: Image.Image, inset_ratio: float) -> Image.Image:
    artwork = strip_cream_background(to_square_icon(source))
    inset = int(SIZE * inset_ratio)
    inner = SIZE - inset * 2
    fitted = artwork.resize((inner, inner), Image.Resampling.LANCZOS)
    canvas = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
    canvas.paste(fitted, (inset, inset), fitted)
    return canvas


def flatten_on_background(rgba_icon: Image.Image) -> Image.Image:
    flat = Image.new('RGB', (SIZE, SIZE), BG)
    flat.paste(rgba_icon, (0, 0), rgba_icon)
    return flat


def save_assets(source: Image.Image) -> None:
    icon_rgba = fit_with_padding(source, CONTENT_INSET)
    android_fg = fit_with_padding(source, CONTENT_INSET + ANDROID_EXTRA_INSET)
    icon_rgb = flatten_on_background(icon_rgba)

    icon_rgb.save(os.path.join(ASSETS, 'icon.png'), optimize=True)
    icon_rgb.save(os.path.join(ASSETS, 'splash-icon.png'), optimize=True)
    android_fg.save(os.path.join(ASSETS, 'android-icon-foreground.png'), optimize=True)
    icon_rgb.resize((128, 128), Image.Resampling.LANCZOS).save(
        os.path.join(ASSETS, 'android-icon-monochrome.png'), optimize=True
    )
    icon_rgb.resize((48, 48), Image.Resampling.LANCZOS).save(
        os.path.join(ASSETS, 'favicon.png'), optimize=True
    )


if __name__ == '__main__':
    source_path = find_source()
    save_assets(Image.open(source_path))
    print(
        f'Exported icons from {source_path} '
        f'(transparent foreground, inset {CONTENT_INSET:.0%})'
    )
