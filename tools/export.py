"""Rebuild WebP assets from a local PDF (Python 3.9+, Pillow, Poppler)."""
import io
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'images'


def render(pdf, page):
    data = subprocess.check_output([
        'pdftoppm', '-f', str(page), '-l', str(page), '-singlefile',
        '-scale-to', '2480', '-png', str(pdf)
    ])
    return Image.open(io.BytesIO(data)).convert('RGB')


def crop_image(sheet, crop):
    if not crop:
        return sheet
    left, top, right, bottom = crop
    if not (0 <= left < right <= 100 and 0 <= top < bottom <= 100):
        raise ValueError(f'Invalid crop {crop}')
    bounds = [round(percent * size / 100)
              for percent, size in zip(crop, sheet.size * 2)]
    return sheet.crop(bounds)


def write_ratios(files):
    ratios = {}
    for file in files:
        with Image.open(file) as img:
            ratios[file.name.removesuffix('-full.webp')] = round(img.width / img.height, 5)
    (ROOT / 'ratios.js').write_text('const ratios = ' + json.dumps(ratios) + ';\n')


def export(pdf):
    source = (ROOT / 'gallery.js').read_text(encoding='utf-8')
    data = json.loads(source.strip().removeprefix('const gallery = ').removesuffix(';'))
    keys = []
    for project in data['projects'].values():
        views = [key for row in project['rows'] for key in row]
        if not views or project.get('mobileCover', views[0]) not in views:
            raise ValueError(f"Check main views for {project['title']}")
        keys.extend(views)
        keys.extend(project.get('drawings', []))
    if len(keys) != len(set(keys)) or set(keys) != data['images'].keys():
        raise ValueError('List each image exactly once in project rows or drawings')

    # Finish all renders before replacing live assets. Never copy the source PDF.
    with tempfile.TemporaryDirectory() as temp:
        last_page = None
        full_views = []
        expected = set()
        for key, (page, crop, _, _) in data['images'].items():
            if not re.fullmatch('[a-z0-9-]+', key):
                raise ValueError(f'Check image ID: {key}')
            expected.update(f'{key}-{kind}.webp' for kind in ('full', 'small', 'thumb'))
            # A null page marks a separate, already sanitised WebP. Preserve it.
            if page is None:
                for kind in ('full', 'small', 'thumb'):
                    if not (OUT / f'{key}-{kind}.webp').is_file():
                        raise FileNotFoundError(f'Missing {kind} image for {key}')
                full_views.append(OUT / f'{key}-full.webp')
                continue
            full_views.append(Path(temp) / f'{key}-full.webp')
            if not isinstance(page, int) or page < 1:
                raise ValueError(f'Check image ID and page number for {key}')
            if page != last_page:
                sheet = render(pdf, page)
                last_page = page
            picture = crop_image(sheet, crop)
            sizes = [('full', 2480, 87), ('small', 800, 79), ('thumb', 176, 76)]
            for variant, width, quality in sizes:
                img = picture.copy()
                img.thumbnail((width, width if variant == 'thumb' else width * 2), Image.Resampling.LANCZOS)
                img.save(Path(temp) / f'{key}-{variant}.webp', quality=quality)
            print(f'Page {page}: {key}  {picture.width} × {picture.height}', flush=True)
        write_ratios(full_views)
        OUT.mkdir(exist_ok=True)
        for file in Path(temp).glob('*.webp'):
            (OUT / file.name).write_bytes(file.read_bytes())
        for file in OUT.glob('*.webp'):
            if file.name not in expected:
                print(f'No longer used, review before publishing: {file.name}')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Usage: python3 tools/export.py /path/to/portfolio.pdf')
    export(Path(sys.argv[1]).resolve(strict=True))
