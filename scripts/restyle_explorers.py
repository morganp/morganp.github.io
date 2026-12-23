#!/usr/bin/env python3
"""Give built explorer pages the site fonts, header and a light and dark palette.

The explorer sources are dark only, with literal oklch() colours. Each literal in
the BUILT copy becomes light-dark(light, dark), so the page follows the site theme.
Compiled bundles keep their markup in a JSON string, where the same text matches.
Usage: restyle_explorers.py <directory of built explorer pages>
"""
import base64
import gzip
import json
import pathlib
import re
import sys

MARK = '<!--kit-restyled-->'
HEAD = ('<link rel="stylesheet" href="/kit/tokens.css">'
        '<script src="/kit/header.js" defer></script>' + MARK)

OKLCH = re.compile(r'(?P<prop>(?<![-\w])color\s*:\s*)?'
                   r'oklch\(\s*(?P<l>[\d.]+)\s+(?P<c>[\d.]+)\s+(?P<h>[\d.]+)\s*(?:/\s*(?P<a>[\d.]+%?)\s*)?\)')

# (dark lightness, light lightness) for greys
# Light end is the cream of the site artwork (#F6F0E5); ink stops short of black.
NEUTRALS = [(0, .98), (.145, .956), (.175, .937), (.2, .922), (.28, .865), (.34, .81),
            (.45, .67), (.55, .56), (.68, .47), (.8, .38), (.93, .29), (1, .22)]


def interpolate(x, points):
    for (x0, y0), (x1, y1) in zip(points, points[1:]):
        if x0 <= x <= x1:
            return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return points[-1][1]


def fmt(l, c, h, a):
    alpha = f' / {a}' if a else ''
    return f'oklch({l:.3f} {c:.3f} {h:g}{alpha})'


def pair(m):
    prop = m['prop'] or ''
    l, c, h, a = float(m['l']), float(m['c']), float(m['h']), m['a']
    if l < .1 and a:  # shadows stay black
        return m[0]
    if c < .04:  # greys: match the site's neutral paper and ink
        if prop and .4 <= l < .66:
            l = .68  # small grey text was hard to read on dark
        light = interpolate(l, NEUTRALS)
        dark_l = l + .025 if l < .4 else l
        dark = fmt(dark_l, .003, 130, a)
        day = fmt(light, .016 if light > .8 else .01, 83, a)
    else:  # signal colours keep their hue, so they mean the same in both themes
        dark = fmt(l, c, h, a)
        if l < .45:  # tinted fills
            day = fmt(1 - l * .3, c * .5, h, a)
        else:
            day = fmt(max(.47, min(.56, l - .25)), min(c, .18), h, a)
    return f'{prop}light-dark({day}, {dark})'


MANIFEST = re.compile(r'(<script type="__bundler/manifest">)(.*?)(</script>)', re.S)


# A bundle's embedded copies of the old fonts. Renaming them along with the other
# references would register the old glyphs under the new name, so drop them.
OLD_FACES = re.compile(r'@font-face\s*\{[^}]*(?:JetBrains Mono|IBM Plex Sans)[^}]*\}')


def recolour(text):
    text = OLD_FACES.sub('', text)
    text = OKLCH.sub(pair, text)
    text = text.replace('JetBrains Mono', 'Atkinson Hyperlegible Mono')
    return text.replace('IBM Plex Sans', 'Atkinson Hyperlegible Next')


def bundle_assets(m):
    """Bundles keep their stylesheets and scripts compressed inside a JSON manifest."""
    manifest = json.loads(m[2])
    for asset in manifest.values():
        if asset['mime'] not in ('text/css', 'application/javascript', 'text/javascript'):
            continue
        data = base64.b64decode(asset['data'])
        if asset.get('compressed'):
            data = gzip.decompress(data)
        source = data.decode('utf-8')
        if not re.search('oklch\\(|JetBrains Mono|IBM Plex Sans', source):
            continue
        data = recolour(source).encode('utf-8')
        if asset.get('compressed'):
            data = gzip.compress(data, mtime=0)
        asset['data'] = base64.b64encode(data).decode('ascii')
    return m[1] + json.dumps(manifest).replace('</', '<\\/') + m[3]


def restyle(text):
    text = MANIFEST.sub(bundle_assets, text)
    text = re.sub(r'<link href="https://fonts\.googleapis\.com/css2\?family=IBM\+Plex[^>]*>', '', text)
    return recolour(text).replace('</head>', HEAD + '</head>', 1)


def main(directory):
    count = 0
    for page in sorted(pathlib.Path(directory).glob('*.html')):
        text = page.read_text(encoding='utf-8')
        if MARK in text:
            continue
        page.write_text(restyle(text), encoding='utf-8')
        count += 1
    print(f'restyled {count} explorer pages')


if __name__ == '__main__':
    main(sys.argv[1])
