#!/usr/bin/env python3
"""Brand guide helper: automates the manual steps of making a client guide.

Usage (run from the repo root):
  python3 tools/guide.py logo   assets/logo.svg [--accent-class st3] [--pad 20] [--write]
  python3 tools/guide.py cutout board.png --box X0,Y0,X1,Y1 --out assets/logo.png [--out-white assets/logo-white.png]
  python3 tools/guide.py images SRC_DIR assets/gallery [--max 1400] [--quality 82]
  python3 tools/guide.py pdf    file.pdf assets/applications [--dpi 110] [--prefix page]
  python3 tools/guide.py colors "#F4D13F" "#141414"
  python3 tools/guide.py pack   
  python3 tools/guide.py check

Needs Python 3. `images` and `pdf` need Pillow; `pdf` also needs `pdftoppm` (poppler).
"""
import argparse, glob, hashlib, json, os, re, subprocess, sys, zipfile

# ---------------------------------------------------------------- SVG geometry
def _tokens(d):
    return re.findall(r'[MmLlHhVvCcSsZz]|-?\d*\.?\d+(?:e-?\d+)?', d)

def path_points(d):
    """Sample an SVG path (M L H V C S Z, absolute or relative) into points."""
    t = _tokens(d); i = 0; x = y = sx = sy = 0.0; cmd = None; pts = []; last = None
    def num():
        nonlocal i
        v = float(t[i]); i += 1; return v
    def cubic(p0, p1, p2, p3):
        for k in range(1, 21):
            u = k / 20; w = 1 - u
            pts.append((w**3*p0[0] + 3*w*w*u*p1[0] + 3*w*u*u*p2[0] + u**3*p3[0],
                        w**3*p0[1] + 3*w*w*u*p1[1] + 3*w*u*u*p2[1] + u**3*p3[1]))
    while i < len(t):
        if re.match(r'[A-Za-z]', t[i]):
            cmd = t[i]; i += 1
        if cmd in 'Zz':
            x, y = sx, sy; last = None; continue
        if cmd in 'Mm':
            a, b = num(), num(); x, y = (x + a, y + b) if cmd == 'm' else (a, b)
            sx, sy = x, y; pts.append((x, y)); cmd = 'l' if cmd == 'm' else 'L'; last = None
        elif cmd in 'Ll':
            a, b = num(), num(); x, y = (x + a, y + b) if cmd == 'l' else (a, b); pts.append((x, y)); last = None
        elif cmd in 'Hh':
            a = num(); x = x + a if cmd == 'h' else a; pts.append((x, y)); last = None
        elif cmd in 'Vv':
            a = num(); y = y + a if cmd == 'v' else a; pts.append((x, y)); last = None
        elif cmd in 'Cc':
            v = [num() for _ in range(6)]
            if cmd == 'c': v = [x+v[0], y+v[1], x+v[2], y+v[3], x+v[4], y+v[5]]
            cubic((x, y), (v[0], v[1]), (v[2], v[3]), (v[4], v[5]))
            last = (v[2], v[3]); x, y = v[4], v[5]
        elif cmd in 'Ss':
            v = [num() for _ in range(4)]
            if cmd == 's': v = [x+v[0], y+v[1], x+v[2], y+v[3]]
            c1 = (2*x - last[0], 2*y - last[1]) if last else (x, y)
            cubic((x, y), c1, (v[0], v[1]), (v[2], v[3]))
            last = (v[0], v[1]); x, y = v[2], v[3]
        else:
            raise ValueError('unsupported path command: %s (convert text/arcs to outlines first)' % cmd)
    return pts

def bbox(points):
    xs = [p[0] for p in points]; ys = [p[1] for p in points]
    return min(xs), min(ys), max(xs), max(ys)

def svg_paths(svg):
    out = []
    for m in re.finditer(r'<path\b([^>]*?)/?>', svg, re.S):
        attrs = m.group(1)
        d = re.search(r'\sd="([^"]+)"', attrs)
        if d:
            c = re.search(r'class="([^"]+)"', attrs)
            out.append((c.group(1) if c else '', d.group(1), m.group(0)))
    return out

def cmd_logo(a):
    svg = open(a.svg, encoding='utf-8').read().replace('\r\n', '\n')
    if re.search(r'<(text|image)\b', svg):
        sys.exit('The logo contains <text> or <image>. Convert text to outlines and embed no bitmaps first.')
    # drop an opaque full-canvas background rectangle
    vb = re.search(r'viewBox="([^"]+)"', svg)
    vbv = [float(v) for v in vb.group(1).split()] if vb else [0, 0, 100, 100]
    def strip(m):
        w = re.search(r'\swidth="([\d.]+)"', m.group(0)); h = re.search(r'\sheight="([\d.]+)"', m.group(0))
        if w and h and float(w.group(1)) >= .95*vbv[2] and float(h.group(1)) >= .95*vbv[3]:
            print('removed background rect'); return ''
        return m.group(0)
    svg = re.sub(r'<rect\b[^>]*/>\n?', strip, svg)
    paths = svg_paths(svg)
    if not paths: sys.exit('No <path> elements found.')
    pts = [p for _, d, _ in paths for p in path_points(d)]
    x0, y0, x1, y1 = bbox(pts)
    unit = None
    if a.accent_class:
        acc = [d for c, d, _ in paths if a.accent_class in c.split()]
        if not acc: sys.exit('No path with class "%s".' % a.accent_class)
        ax0, ay0, ax1, ay1 = bbox([p for d in acc for p in path_points(d)])
        unit = max(ax1 - ax0, ay1 - ay0)
        side = unit; cx, cy = (ax0 + ax1)/2, (ay0 + ay1)/2
        if a.write:
            mark = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%.2f %.2f %.2f %.2f" role="img" aria-label="mark">%s</svg>\n' % (
                cx - side/2, cy - side/2, side, side,
                ''.join(re.sub(r'\sclass="[^"]*"', ' fill="ACCENT"', m) for c, d, m in paths if a.accent_class in c.split()))
            acc_fill = re.search(r'\.%s\s*\{[^}]*fill:\s*(#[0-9A-Fa-f]{3,8})' % re.escape(a.accent_class), svg)
            mark = mark.replace('ACCENT', acc_fill.group(1) if acc_fill else '#000000')
            open(os.path.join(os.path.dirname(a.svg), 'x-mark.svg'), 'w', encoding='utf-8').write(mark)
            print('wrote x-mark.svg')
    if unit is None:
        unit = round((x1 - x0) * a.unit_ratio, 1)
        print('unit estimated as %.1f%% of logo width (pass --accent-class to measure the accent letter instead)' % (a.unit_ratio*100))
    pad = a.pad
    new_vb = [x0 - pad, y0 - pad, (x1 - x0) + 2*pad, (y1 - y0) + 2*pad]
    if a.write:
        svg = re.sub(r'viewBox="[^"]+"', 'viewBox="%.1f %.1f %.1f %.1f"' % tuple(new_vb), svg, count=1)
        svg = re.sub(r'\s(width|height)="[\d.]+(px)?"(?=[^>]*>)', '', svg, count=2) if False else svg
        open(a.svg, 'w', encoding='utf-8').write(svg)
        print('cropped viewBox and saved', a.svg)
        img = new_vb
    else:
        img = vbv
    r = lambda v: round(v, 1)
    print('\nPaste into brand.js -> logo:')
    print('    geometry: { src: "%s", img: [%s], box: [%s], unit: %s },' % (
        a.svg, ', '.join(str(r(v)) for v in img),
        ', '.join(str(r(v)) for v in (x0, y0, x1 - x0, y1 - y0)), r(unit)))
    print('\nClear space = %.1f units (the accent letter height).' % unit)


def cmd_cutout(a):
    """Cut a single-colour logo out of a light raster (e.g. a brand board) into a transparent PNG."""
    from PIL import Image
    import numpy as np
    x0, y0, x1, y1 = [int(v) for v in a.box.split(',')]
    im = Image.open(a.src).convert('RGB').crop((x0, y0, x1, y1))
    arr = np.asarray(im).astype('float32')
    lum = arr @ np.array([.299, .587, .114], dtype='float32')
    edge = np.concatenate([lum[0], lum[-1], lum[:, 0], lum[:, -1]])
    bg = float(np.median(edge))
    dark = lum <= np.percentile(lum, 3)
    fg_rgb = np.median(arr[dark], axis=0) if a.fg == 'auto' else np.array([int(a.fg.lstrip('#')[i:i+2], 16) for i in (0, 2, 4)], dtype='float32')
    fg_lum = float(np.median(lum[dark])) if a.fg == 'auto' else float(fg_rgb @ np.array([.299, .587, .114]))
    alpha = np.clip((bg - lum) / max(bg - fg_lum, 1.0), 0, 1)
    alpha[alpha < 0.04] = 0
    A = Image.fromarray((alpha * 255).astype('uint8'), 'L')
    if a.scale != 1:
        A = A.resize((round(A.width * a.scale), round(A.height * a.scale)), Image.LANCZOS)
    bb = A.point(lambda v: 255 if v > 24 else 0).getbbox()
    pad = a.pad
    bb = (max(bb[0] - pad, 0), max(bb[1] - pad, 0), min(bb[2] + pad, A.width), min(bb[3] + pad, A.height))
    A = A.crop(bb)
    def save(path, rgb):
        out = Image.new('RGBA', A.size, tuple(int(round(c)) for c in rgb) + (0,)); out.putalpha(A)
        os.makedirs(os.path.dirname(path) or '.', exist_ok=True); out.save(path); return path
    save(a.out, fg_rgb); print('wrote %s  size %dx%d  colour #%02X%02X%02X' % (a.out, A.width, A.height, *[int(round(c)) for c in fg_rgb]))
    if a.out_white: save(a.out_white, (255, 255, 255)); print('wrote', a.out_white)
    # ink bands: helps choose the clear-space unit and the minimum size
    arr_a = np.asarray(A).astype('uint8') > 24; rows = arr_a.any(axis=1); bands = []; start = None
    for y, v in enumerate(rows):
        if v and start is None: start = y
        if not v and start is not None: bands.append((start, y)); start = None
    if start is not None: bands.append((start, len(rows)))
    print('ink bands (top-bottom, height) in px:', ', '.join('%d-%d (%d)' % (b0, b1, b1 - b0) for b0, b1 in bands))
    w, h = A.size
    print('\nPaste into brand.js -> logo (set unit to the band height you choose):')
    print('    geometry: { src: "%s", img: [0, 0, %d, %d], box: [%d, %d, %d, %d], unit: %d },' % (a.out, w, h, pad, pad, w - 2*pad, h - 2*pad, bands[-2][1]-bands[-2][0] if len(bands) > 1 else h // 4))

# ---------------------------------------------------------------- images
def cmd_images(a):
    from PIL import Image
    os.makedirs(a.out, exist_ok=True); n = 0
    for f in sorted(glob.glob(os.path.join(a.src, '*'))):
        if not f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')): continue
        im = Image.open(f); im.load()
        im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
        if im.width > a.max: im = im.resize((a.max, round(im.height * a.max / im.width)), Image.LANCZOS)
        name = re.sub(r'[^A-Za-z0-9_-]+', '-', os.path.splitext(os.path.basename(f))[0]).strip('-').lower()
        out = os.path.join(a.out, name + '.webp')
        im.save(out, 'WEBP', quality=a.quality, method=6)
        print('{ src: "%s", label: { ar: "", en: "" } },   // %d KB' % (out.replace(os.sep, '/'), os.path.getsize(out)//1024)); n += 1
    print('\n%d images converted. Paste the lines above into a gallery group in brand.js.' % n)

def cmd_pdf(a):
    from PIL import Image
    tmp = os.path.join(a.out, '_tmp'); os.makedirs(tmp, exist_ok=True)
    subprocess.run(['pdftoppm', '-r', str(a.dpi), '-png', a.pdf, os.path.join(tmp, 'p')], check=True)
    for i, f in enumerate(sorted(glob.glob(os.path.join(tmp, 'p-*.png'))), 1):
        out = os.path.join(a.out, '%s-%02d.webp' % (a.prefix, i))
        Image.open(f).convert('RGB').save(out, 'WEBP', quality=82, method=6)
        print('{ src: "%s", label: { ar: "", en: "" } },' % out.replace(os.sep, '/')); os.remove(f)
    os.rmdir(tmp)

# ---------------------------------------------------------------- colors
def cmyk(h):
    r, g, b = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]; k = 1 - max(r, g, b)
    if k >= 1: return '0 0 0 100'
    return ' '.join(str(round(v*100)) for v in ((1-r-k)/(1-k), (1-g-k)/(1-k), (1-b-k)/(1-k), k))

def cmd_colors(a):
    for h in a.hex:
        h = h.upper() if h.startswith('#') else '#' + h.upper()
        print('{ hex: "%s", cmyk: "%s", pantone: "", /* rgb %s */ },' % (h, cmyk(h), ' '.join(str(int(h[i:i+2], 16)) for i in (1, 3, 5))))
    print('\nCMYK is an arithmetic conversion. Choose Pantone by matching a printed guide, then approve with a print proof.')

# ---------------------------------------------------------------- pack
def _zip(path, entries):
    if not path: return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        for arc, src in entries:
            z.write(src, arc) if not src.startswith('::') else z.writestr(arc, src[2:])
    print('wrote %s (%d files, %d KB)' % (path, len(entries), os.path.getsize(path)//1024))

LOGO_NAMES = {'logo': 'logo-for-dark-backgrounds', 'logo-dark': 'logo-for-light-backgrounds',
              'wordmark': 'wordmark-for-dark-backgrounds', 'wordmark-dark': 'wordmark-for-light-backgrounds'}

def _linked(kind, fallback):
    """Output path for a pack: the matching zip that brand.js links to, so the page and the packs never drift."""
    if os.path.exists('brand.js'):
        for h in re.findall(r'href"?\s*:\s*"([^"]+\.zip)"', open('brand.js', encoding='utf-8').read()):
            if kind in os.path.basename(h): return h
        return None   # brand.js does not offer this pack (for example, fonts whose licence forbids sharing)
    return 'assets/downloads/' + fallback

def cmd_pack(a):
    names = LOGO_NAMES
    logos = []
    for f in sorted(glob.glob('assets/logo*.*') + glob.glob('assets/wordmark*.*') + glob.glob('assets/x-mark.svg') + glob.glob('assets/exports/*.*')):
        n, ext = os.path.splitext(os.path.basename(f))
        if ext in ('.svg', '.png', '.pdf'): logos.append(('%s/%s%s' % (ext[1:], names.get(n, n), ext), f))
    if logos and os.path.exists('assets/logo-usage.txt'): logos.append(('README.txt', 'assets/logo-usage.txt'))
    if logos: _zip(_linked('logo', 'logo-pack.zip'), logos)
    fonts = sorted(glob.glob('assets/fonts/*.ttf') + glob.glob('assets/fonts/*.otf')) or sorted(glob.glob('assets/fonts/*.woff2'))
    if fonts:
        lic = 'assets/fonts/LICENSE.txt'
        if not os.path.exists(lic): print('WARNING  no %s: the font pack ships without a licence' % lic)
        _zip(_linked('font', 'fonts.zip'), [('fonts/' + os.path.basename(f), f) for f in fonts] +
             ([('fonts/LICENSE.txt', lic)] if os.path.exists(lic) else []))
    icons = sorted(glob.glob('assets/icons/*.svg'))
    if icons:
        js = open('brand.js', encoding='utf-8').read()
        th = {k: re.search(r'\b%s["\']?\s*:\s*"(#[0-9A-Fa-f]{6})"' % k, js[js.index('theme'):]).group(1) for k in ('text', 'accent', 'onAccent')}
        tone = lambda h: 'white' if sum(int(h[i:i+2], 16) for i in (1, 3, 5)) > 382 else 'black'
        ent = []
        for f in icons:
            n = os.path.basename(f)[:-4]; t = open(f, encoding='utf-8').read()
            ent += [('icons/%s.svg' % n, f),
                    ('icons/%s_%s.svg' % (n, tone(th['text'])), '::' + t.replace(th['accent'], th['text']))]
            if tone(th['onAccent']) != tone(th['text']): ent.append(('icons/%s_%s.svg' % (n, tone(th['onAccent'])), '::' + t.replace(th['accent'], th['onAccent'])))
        _zip(_linked('icon', 'icons.zip'), ent)
    tokens = sorted(glob.glob('assets/tokens/*.*'))
    if tokens: _zip(_linked('token', 'tokens.zip'), [(os.path.basename(f), f) for f in tokens])
    if not (logos or fonts or icons or tokens): print('Nothing to pack yet: add files to assets/ first.')

# ---------------------------------------------------------------- check
def cmd_check(a):
    bad = 0
    for js in ('brand.js', 'team.js'):
        if not os.path.exists(js): continue
        txt = open(js, encoding='utf-8').read()
        txt = re.sub(r'/\*.*?\*/', '', txt, flags=re.S); txt = re.sub(r'(?m)^\s*//.*$', '', txt); txt = re.sub(r'"(\w+)"\s*:', r'\1:', txt)
        refs = set(re.findall(r'(?:src|file|href|mark|hero|wordmark|SVG|PNG|PDF)\s*:\s*"([^"]+)"', txt)) | set(re.findall(r'dir\s*:\s*"([^"]+)"', txt))
        for names in re.findall(r'names\s*:\s*\[([^\]]*)\]', txt):
            d = re.search(r'dir\s*:\s*"([^"]+)"', txt)
            for n in re.findall(r'"([^"]+)"', names): refs.add((d.group(1) if d else 'assets/icons/') + n + '.svg')
        for r in sorted(refs):
            if r.startswith(('http', '#', 'mailto')) or r.endswith('/'): continue
            if not os.path.exists(r) and re.search(r'pending\s*:\s*true', txt) and r.startswith('assets/logo.'):
                print('WAITING  %s  (the client has not delivered the logo; the name is shown as text)' % r); continue
            if not os.path.exists(r): print('MISSING  %s  (in %s)' % (r, js)); bad += 1
    # packs must hold the current source files
    for z, pat in ((_linked('font', 'fonts.zip'), 'assets/fonts/*.ttf'), (_linked('icon', 'icons.zip'), 'assets/icons/*.svg'), (_linked('token', 'tokens.zip'), 'assets/tokens/*')):
        if not z or not os.path.exists(z): continue
        with zipfile.ZipFile(z) as zf:
            have = {os.path.basename(n): zf.read(n) for n in zf.namelist()}
        for f in sorted(glob.glob(pat)):
            if have.get(os.path.basename(f)) != open(f, 'rb').read(): print('STALE    %s in %s (run: guide.py pack)' % (os.path.basename(f), z)); bad += 1
    # the logo pack, and the PNG/PDF exports, must come from the current SVGs
    z = _linked('logo', 'logo-pack.zip')
    if z and os.path.exists(z):
        with zipfile.ZipFile(z) as zf:
            have = {n: zf.read(n) for n in zf.namelist()}
        for f in sorted(glob.glob('assets/logo*.svg') + glob.glob('assets/wordmark*.svg') + glob.glob('assets/x-mark.svg') + glob.glob('assets/exports/*.p*')):
            n, ext = os.path.splitext(os.path.basename(f))
            if have.get('%s/%s%s' % (ext[1:], LOGO_NAMES.get(n, n), ext)) != open(f, 'rb').read():
                print('STALE    %s in %s (run: guide.py pack)' % (f, z)); bad += 1
    if os.path.exists('assets/exports/source.json'):
        for n, h in json.load(open('assets/exports/source.json')).items():
            if not os.path.exists('assets/%s.svg' % n) or hashlib.sha256(open('assets/%s.svg' % n, 'rb').read()).hexdigest() != h:
                print('STALE    PNG/PDF of %s.svg (run: node tools/export-logos.js)' % n); bad += 1
    # every brand colour must also be in the tokens
    tok = ''.join(open(f, encoding='utf-8').read().upper() for f in glob.glob('assets/tokens/*'))
    if tok and os.path.exists('brand.js'):
        for h in sorted(set(re.findall(r'\bhex"?\s*:\s*"(#[0-9A-Fa-f]{6})"', open('brand.js', encoding='utf-8').read()))):
            if h.upper() not in tok: print('TOKENS   %s is in brand.js but not in assets/tokens' % h); bad += 1
    print('check passed: files, packs and tokens agree' if not bad else '\n%d problem(s)' % bad)
    sys.exit(1 if bad else 0)

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(dest='c', required=True)
    x = s.add_parser('logo'); x.add_argument('svg'); x.add_argument('--accent-class'); x.add_argument('--pad', type=float, default=20)
    x.add_argument('--unit-ratio', type=float, default=0.18); x.add_argument('--write', action='store_true'); x.set_defaults(f=cmd_logo)
    x = s.add_parser('cutout'); x.add_argument('src'); x.add_argument('--box', required=True); x.add_argument('--out', required=True)
    x.add_argument('--out-white'); x.add_argument('--fg', default='auto'); x.add_argument('--scale', type=float, default=2); x.add_argument('--pad', type=int, default=12); x.set_defaults(f=cmd_cutout)
    x = s.add_parser('images'); x.add_argument('src'); x.add_argument('out'); x.add_argument('--max', type=int, default=1400)
    x.add_argument('--quality', type=int, default=82); x.set_defaults(f=cmd_images)
    x = s.add_parser('pdf'); x.add_argument('pdf'); x.add_argument('out'); x.add_argument('--dpi', type=int, default=110)
    x.add_argument('--prefix', default='page'); x.set_defaults(f=cmd_pdf)
    x = s.add_parser('colors'); x.add_argument('hex', nargs='+'); x.set_defaults(f=cmd_colors)
    x = s.add_parser('pack'); x.set_defaults(f=cmd_pack)
    x = s.add_parser('check'); x.set_defaults(f=cmd_check)
    a = p.parse_args(); a.f(a)

if __name__ == '__main__':
    main()
