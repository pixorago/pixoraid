#!/usr/bin/env python3
"""Builds a complete, stand-alone brand guide for a client from one data file.

  python3 tools/new_client.py client.json ../client-brand-guide     create a guide
  python3 tools/new_client.py clients/acme ../acme-brand-guide      the same, from a filled copy of template/starter
  python3 tools/new_client.py --kit ../brand-guide-template         export the template alone, ready to be its own repository
  python3 tools/new_client.py --update ../client-brand-guide        bring an older guide up to the current page and tools

Start from template/client.example.json. Paths inside the file are relative to it.
Needs Python 3, and Node with Playwright to measure and export the logo.
"""
import json, os, re, shutil, subprocess, sys
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(HERE, 'tools'))
from guide import cmyk
ENGINE = ['index.html', 'tools/guide.py', 'tools/export-logos.js', 'tools/measure-logo.js']
DEFAULT_FONTS = {'latin': ('Poppins', {500: 'Medium', 600: 'SemiBold', 700: 'Bold'}), 'arabic': ('Cairo', {500: 'Medium', 700: 'Bold', 800: 'ExtraBold'})}

def lum(h):
    v = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]
    v = [c/12.92 if c <= .03928 else ((c+.055)/1.055)**2.4 for c in v]
    return .2126*v[0] + .7152*v[1] + .0722*v[2]
def ratio(a, b):
    a, b = lum(a), lum(b); return (max(a, b)+.05)/(min(a, b)+.05)
def stop(m): sys.exit('ERROR  ' + m)
def two(v, both=True):
    return v if isinstance(v, dict) else {'ar': v, 'en': v}
def copy_engine(dst):
    os.makedirs(os.path.join(dst, 'tools'), exist_ok=True)
    for f in ENGINE: shutil.copyfile(os.path.join(HERE, f), os.path.join(dst, f))

def blank(v):
    """Fields left empty in the starter count as not given."""
    if isinstance(v, dict): v = {k: blank(x) for k, x in v.items()}; return {k: x for k, x in v.items() if x not in ('', None, {}, [])}
    if isinstance(v, list): return [x for x in map(blank, v) if x not in ('', None, {}, [])]
    return v.strip() if isinstance(v, str) else v

def kit(dst):
    if os.path.exists(dst) and os.listdir(dst): stop('%s already exists and is not empty' % dst)
    copy_engine(dst)
    shutil.copyfile(os.path.join(HERE, 'tools/new_client.py'), os.path.join(dst, 'tools/new_client.py'))
    shutil.copytree(os.path.join(HERE, 'template'), os.path.join(dst, 'template'))
    os.makedirs(os.path.join(dst, 'assets/fonts'))
    for fam, ws in DEFAULT_FONTS.values():
        for n in ws.values():
            for e in ('woff2', 'ttf'): shutil.copyfile(os.path.join(HERE, 'assets/fonts/%s-%s.%s' % (fam, n, e)), os.path.join(dst, 'assets/fonts/%s-%s.%s' % (fam, n, e)))
    shutil.copyfile(os.path.join(HERE, 'assets/fonts/LICENSE.txt'), os.path.join(dst, 'assets/fonts/LICENSE.txt'))
    shutil.copyfile(os.path.join(HERE, 'template/README.md'), os.path.join(dst, 'README.md'))
    open(os.path.join(dst, '.gitignore'), 'w').write('__pycache__/\n/clients/\n')
    print('exported the template to ' + dst)

def main():
    a = sys.argv[1:]
    if len(a) == 2 and a[0] == '--update':
        if not os.path.exists(os.path.join(a[1], 'brand.js')): stop('no brand.js in ' + a[1])
        copy_engine(a[1]); print('updated the page and tools in %s; brand.js and assets were not touched' % a[1]); return
    if len(a) == 2 and a[0] == '--kit': return kit(a[1])
    if len(a) != 2 or a[0].startswith('-'): sys.exit(__doc__)
    cfg, dst = a
    if os.path.isdir(cfg): cfg = os.path.join(cfg, 'client.json')
    if not os.path.exists(cfg): stop('file not found: ' + cfg)
    try: c = json.load(open(cfg, encoding='utf-8'))
    except ValueError as x: stop('%s is not valid JSON: %s' % (cfg, x))
    c = blank(c)
    base = os.path.dirname(os.path.abspath(cfg)); src = lambda p: os.path.join(base, p)
    if os.path.exists(dst) and os.listdir(dst): stop('%s already exists and is not empty. Choose a new folder, or use --update.' % dst)
    warn = []

    # ---- validate first, write later
    if not c.get('name'): stop('"name" is missing')
    name = two(c['name']); langs = c.get('languages', ['ar', 'en'])
    if not langs or set(langs) - {'ar', 'en'}: stop('"languages" must be "ar", "en", or both')
    cols = c.get('colors') or stop('"colors" is empty')
    for x in cols:
        if not re.fullmatch(r'#[0-9A-Fa-f]{6}', x.get('hex', '')): stop('the "%s" colour needs a hex like #1A2B3C' % (x.get('as') or x.get('name')))
        x['hex'] = x['hex'].upper(); x.setdefault('name', x['hex'])
    use = {x['as']: x['hex'] for x in cols if x.get('as')}
    for k in ('background', 'text', 'accent'):
        if k not in use: stop('one colour must have "as": "%s"' % k)
    bg, text, accent = use['background'], use['text'], use['accent']
    dark = lum(bg) < .5
    mix = lambda h, o, k: '#' + ''.join('%02X' % round(int(h[i:i+2], 16)*(1-k) + int(o[i:i+2], 16)*k) for i in (1, 3, 5))
    surface = use.get('surface') or mix(bg, text, .06)
    on = max([bg, text, '#141414', '#FFFFFF'], key=lambda h: ratio(h, accent) + (.01 if h in (bg, text) else 0))
    if ratio(text, bg) < 4.5: warn.append('text on background is only %.1f:1; body text needs 4.5:1' % ratio(text, bg))
    if ratio(accent, bg) < 3: warn.append('the accent is hard to read on the background (%.1f:1), so highlighted words use the text colour. Set "accentText" for another colour' % ratio(accent, bg))
    lg = c.get('logo', {}); files = {}
    for key, n in (('onDark', 'logo-on-dark'), ('onLight', 'logo-on-light'), ('wordmarkOnDark', 'wordmark-on-dark'), ('wordmarkOnLight', 'wordmark-on-light')):
        if not lg.get(key):   # files with the starter's names are picked up on their own
            lg.update({key: n + e for e in ('.png', '.svg') if os.path.exists(src(n + e))})
    for key, out in (('onDark', 'logo'), ('onLight', 'logo-dark'), ('wordmarkOnDark', 'wordmark'), ('wordmarkOnLight', 'wordmark-dark')):
        if lg.get(key):
            if not os.path.exists(src(lg[key])): stop('logo file not found: ' + lg[key])
            ext = os.path.splitext(lg[key])[1].lower()
            if ext not in ('.svg', '.png'): stop('logo must be SVG or PNG: ' + lg[key])
            files[key] = (src(lg[key]), 'assets/%s%s' % (out, ext))
    if not files: warn.append('no logo files yet: the name is shown as text')
    fonts, fcopy, own = [], [], False
    for kind in ('latin', 'arabic'):
        f = (c.get('fonts') or {}).get(kind)
        if kind == 'arabic' and 'ar' not in langs and not f: continue
        if f:
            own = True; ws = {int(w): p for w, p in f['files'].items()}
            for w, p in ws.items():
                if not os.path.exists(src(p)): stop('font file not found: ' + p)
            fl = [{'w': w, 'file': 'assets/fonts/' + os.path.basename(p)} for w, p in sorted(ws.items())]
            fcopy += [(src(p), 'assets/fonts/' + os.path.basename(p)) for p in ws.values()]; fam = f['family']
        else:
            fam, ws = DEFAULT_FONTS[kind]
            fl = [{'w': w, 'file': 'assets/fonts/%s-%s.woff2' % (fam, n)} for w, n in ws.items()]
            fcopy += [(os.path.join(HERE, 'assets/fonts/%s-%s.%s' % (fam, n, e)), 'assets/fonts/%s-%s.%s' % (fam, n, e)) for n in ws.values() for e in ('woff2', 'ttf')]
        tag = two(c.get('tagline') or name)
        fonts.append({'family': fam, 'weights': [x['w'] for x in fl], 'files': fl,
                      'role': {'ar': 'النصوص اللاتينية', 'en': 'Latin text'} if kind == 'latin' else {'ar': 'النصوص العربية', 'en': 'Arabic text'},
                      'sample': re.sub(r'[*|]', ' ', tag.get('en' if kind == 'latin' else 'ar') or fam).replace('  ', ' ').strip()})
    if own: warn.append('client fonts: check that the licence allows web use. They are not offered for download unless "fonts.redistribute" is true')

    # ---- write
    copy_engine(dst)
    for s, d in list(files.values()) + fcopy:
        os.makedirs(os.path.dirname(os.path.join(dst, d)), exist_ok=True); shutil.copyfile(s, os.path.join(dst, d))
    if not own: shutil.copyfile(os.path.join(HERE, 'assets/fonts/LICENSE.txt'), os.path.join(dst, 'assets/fonts/LICENSE.txt'))
    node = lambda *x: subprocess.run(['node'] + list(x), cwd=dst, capture_output=True, text=True)
    geo = {}
    if files:
        r = node('tools/measure-logo.js', *[d for _, d in files.values()])
        if r.returncode: warn.append('could not measure the logo (%s): clear space is left out' % (r.stderr.strip().splitlines() or ['node missing'])[-1])
        else:
            geo = json.loads(r.stdout)
            for k, (s, d) in files.items():
                g = geo[d]
                if g.get('error'): stop('%s has no viewBox or size' % lg[k])
                if not g['box']: stop('%s is empty' % lg[k])
                if g['opaque']: warn.append('%s has a solid background; ask for a transparent file' % lg[k])
                if g.get('text'): warn.append('%s contains live text; convert it to outlines or it can change on other devices' % lg[k])
        r = node('tools/export-logos.js')
        if r.returncode: warn.append('PNG and PDF logos were not exported: ' + (r.stderr.strip().splitlines() or ['?'])[-1])
    has = lambda p: os.path.exists(os.path.join(dst, p))
    def get(d):
        n, e = os.path.splitext(os.path.basename(d)); o = {e[1:].upper(): d}
        for x in ('PNG', 'PDF'):
            p = 'assets/exports/%s.%s' % (n, x.lower())
            if x not in o and has(p): o[x] = p
        return o
    dbg = bg if dark else (text if lum(text) < .5 else '#141414'); lbg = '#FFFFFF' if dark else bg
    B = {'meta': {'name': name, 'title': {'ar': 'دليل الهوية', 'en': 'Brand guide'}, 'version': str(c.get('version', '1.0')), 'defaultLang': langs[0], 'langs': langs}}
    if c.get('tagline'): B['tagline'] = two(c['tagline'])
    if c.get('footer'): B['footer'] = c['footer']
    B['heads'] = {'logo': {'ar': 'شعار واحد،|*بقواعد واضحة.*', 'en': 'One logo,|*clear rules.*'}, 'color': {'ar': 'لكل لون|*دور.*', 'en': 'Every color|*has a job.*'},
                  'type': {'ar': 'خط واحد|*في كل مكان.*' if len(fonts) == 1 else 'خطّان|*في كل مكان.*', 'en': 'The same type|*everywhere.*'}, 'files': {'ar': 'كل الملفات،|*جاهزة للاستخدام.*', 'en': 'Every file,|*ready to use.*'}}
    B['heads'].update(c.get('heads', {}))
    if c.get('story'): B['story'] = dict({'title': {'ar': 'القصة', 'en': 'Story'}}, **c['story'])
    B['theme'] = {'bg': bg, 'surface': surface, 'text': text, 'accent': accent, 'onAccent': on}
    if c.get('accentText'): B['theme']['accentText'] = c['accentText']
    B['fonts'] = {'list': fonts}
    L = {'wordmark': {'parts': [{'t': name.get('en') or name['ar']}]}}
    lab = {'onDark': ('الشعار على خلفية داكنة', 'Logo on dark', dbg), 'onLight': ('الشعار على خلفية فاتحة', 'Logo on light', lbg), 'wordmarkOnDark': ('الاسم وحده على خلفية داكنة', 'Wordmark on dark', dbg), 'wordmarkOnLight': ('الاسم وحده على خلفية فاتحة', 'Wordmark on light', lbg)}
    main_k = next((k for k in (('onDark', 'onLight') if dark else ('onLight', 'onDark')) if k in files), None)
    if main_k:
        d = files[main_k][1]; L['hero'] = d
        if (main_k == 'onDark') != dark: warn.append('there is no logo for the %s page background; the %s version is used' % ('dark' if dark else 'light', 'light-background' if dark else 'dark-background'))
        if geo.get(d):
            g = geo[d]; part = float(lg.get('clearSpace', .5)); L['geometry'] = {'src': d, 'img': g['img'], 'box': g['box'], 'unit': round(g['box'][3]*part, 1)}
            pct = round(part*100); share = {50: ('نصف', 'half'), 100: ('', 'the full')}.get(pct, ('%d%% من' % pct, '%d%% of' % pct))
            L['sizeRules'] = [{'ar': 'المساحة الآمنة (X) حول الشعار من كل جهة تساوي %s ارتفاعه، ولا يدخلها نص أو صورة أو حافة' % share[0], 'en': 'The clear space (X) on every side equals %s height of the logo; no text, image or edge enters it' % (share[1] + (' the' if pct == 50 else ' its' if pct != 100 else ''))}]
        px, mm = lg.get('minScreen', 120), lg.get('minPrint', 25)
        L['min'] = [{'w': '%gpx' % px, 'label': {'ar': 'الشاشات: %g بكسل عرضاً' % px, 'en': 'Screen: %g px wide' % px}}, {'w': '%gmm' % mm, 'label': {'ar': 'الطباعة: %g ملم عرضاً' % mm, 'en': 'Print: %g mm wide' % mm}}]
        L.setdefault('sizeRules', []).append({'ar': 'يُكبَّر ويُصغَّر بنسبة ثابتة دائماً', 'en': 'Always scale it proportionally'})
        light_logo = main_k == 'onDark'
        L['misuse'] = [{'style': 'transform:scale(1.3,.7)', 'label': {'ar': 'لا تمدّده ولا تضغطه', 'en': "Don't stretch or squash it"}}, {'style': 'transform:rotate(-14deg)', 'label': {'ar': 'لا تُدِره', 'en': "Don't rotate it"}},
                       {'style': 'filter:sepia(1) saturate(6) hue-rotate(150deg)', 'label': {'ar': 'لا تغيّر ألوانه', 'en': "Don't recolor it"}}, {'style': 'filter:drop-shadow(6px 8px 5px rgba(%s,.55))' % ('255,255,255' if light_logo else '0,0,0'), 'label': {'ar': 'لا تضف ظلالاً أو تأثيرات', 'en': "Don't add shadows or effects"}},
                       {'bg': '#D9D9D9' if light_logo else '#3A3A3A', 'label': {'ar': 'لا تضعه على خلفية تُخفيه', 'en': "Don't place it on a background that hides it"}}]
    if files: L['files'] = [{'label': {'ar': lab[k][0], 'en': lab[k][1]}, 'src': d, 'bg': lab[k][2], 'get': get(d)} for k, (s, d) in files.items()]
    else: L['files'] = [{'label': {'ar': 'الاسم نصاً إلى حين تسليم الشعار', 'en': 'Name as text until the logo is delivered'}, 'src': 'assets/logo.svg', 'bg': bg, 'pending': True}]
    small = files.get('wordmarkOnDark' if dark else 'wordmarkOnLight')
    if small: L['small'] = small[1]
    for k in ('do', 'dont'):
        if lg.get(k): L[k] = lg[k]
    B['logo'] = L
    B['colors'] = [dict({'name': two(x['name']), 'hex': x['hex'], 'cmyk': cmyk(x['hex']), 'role': two(x.get('role', ''))}, **{k: x[k] for k in ('pantone', 'usage') if x.get(k)}) for x in cols]
    if any(x.get('usage') for x in cols) and not all(x.get('usage') for x in cols): warn.append('"usage" is set on some colours only, so the proportion strip is hidden')
    B['colorsNote'] = {'ar': 'قيم CMYK محوّلة حسابياً من RGB. اعتمد الألوان بعد تجربة طباعة.', 'en': 'CMYK values are converted arithmetically from RGB. Approve colors after a print proof.'}
    hx = list(dict.fromkeys(x['hex'] for x in cols)); P = [[f, b] for b in hx for f in hx if f != b]
    P.sort(key=lambda p: (p[1] != bg, -ratio(*p))); B['pairs'] = [p for p in P if ratio(*p) >= 3][:7] + sorted([p for p in P if ratio(*p) < 3 and accent in p], key=lambda p: ratio(*p))[:1]
    if c.get('guides'): B['guides'] = c['guides']
    if c.get('galleries'):
        B['galleries'] = c['galleries']
        for g in B['galleries']:
            for gr in g['groups']:
                for it in gr['items']:
                    if not os.path.exists(src(it['src'])): stop('image not found: ' + it['src'])
                    d = 'assets/%s/%s' % (g['id'], os.path.basename(it['src'])); os.makedirs(os.path.dirname(os.path.join(dst, d)), exist_ok=True); shutil.copyfile(src(it['src']), os.path.join(dst, d)); it['src'] = d
                    try:
                        from PIL import Image
                        it['size'] = list(Image.open(os.path.join(dst, d)).size)
                    except ImportError: pass
    slug = re.sub(r'[^a-z0-9]+', '-', (name.get('en') or 'brand').lower()).strip('-') or 'brand'
    dl = []
    if files: dl.append({'label': {'ar': 'حزمة الشعار', 'en': 'Logo pack'}, 'note': {'ar': 'كل نسخ الشعار', 'en': 'Every logo version'}, 'href': 'assets/downloads/%s-logo-pack.zip' % slug})
    if not own or c['fonts'].get('redistribute'): dl.append({'label': {'ar': 'الخطوط', 'en': 'Fonts'}, 'note': {'ar': ' و'.join(f['family'] for f in fonts), 'en': ' and '.join(f['family'] for f in fonts)}, 'href': 'assets/downloads/%s-fonts.zip' % slug})
    dl.append({'label': {'ar': 'متغيرات الهوية', 'en': 'Design tokens'}, 'note': {'ar': 'الألوان والخطوط للمطورين (CSS وJSON)', 'en': 'Colors and fonts for developers (CSS and JSON)'}, 'href': 'assets/downloads/%s-tokens.zip' % slug})
    B['downloads'] = dl
    os.makedirs(os.path.join(dst, 'assets/tokens'), exist_ok=True)
    ck = lambda i, x: re.sub(r'[^a-z0-9]+', '-', two(x['name']).get('en', '').lower()).strip('-') or 'color-%d' % (i+1)
    open(os.path.join(dst, 'assets/tokens/%s.css' % slug), 'w', encoding='utf-8').write(':root {\n' + ''.join('  --%s-%s: %s;\n' % (slug, ck(i, x), x['hex']) for i, x in enumerate(cols)) + ''.join('  --%s-font-%s: "%s", sans-serif;\n' % (slug, 'latin' if i == 0 else 'arabic', f['family']) for i, f in enumerate(fonts)) + '}\n')
    json.dump({'color': {ck(i, x): x['hex'] for i, x in enumerate(cols)}, 'font': [f['family'] for f in fonts]}, open(os.path.join(dst, 'assets/tokens/%s.json' % slug), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    open(os.path.join(dst, 'brand.js'), 'w', encoding='utf-8').write('/* بيانات هوية العميل: هذا هو الملف الوحيد الذي يُعدَّل بعد الإنشاء.\n   Client brand data: the only file to edit after creation.\n   *text* = accent colour, | = new line. Delete a key and its section disappears. */\nwindow.BRAND = ' + json.dumps(B, ensure_ascii=False, indent=2) + ';\n')
    open(os.path.join(dst, 'README.md'), 'w', encoding='utf-8').write('# %s\n\nدليل هوية تفاعلي مستقل. المحتوى كله في `brand.js`.\n\nللمعاينة: `python3 -m http.server` ثم افتح `http://localhost:8000`.\n\nبعد تغيير الشعار أو الخطوط أو الألوان:\n\n```bash\nnode tools/export-logos.js && python3 tools/guide.py pack && python3 tools/guide.py check\n```\n' % (name.get('ar') or name['en']))
    for k in ('pack', 'check'):
        r = subprocess.run([sys.executable, 'tools/guide.py', k], cwd=dst, capture_output=True, text=True)
        if r.returncode: sys.exit('ERROR  %s failed:\n%s%s' % (k, r.stdout, r.stderr))
    print('created %s for %s' % (dst, name.get('en') or name['ar']))
    miss = [n for n, ok in (('tagline', c.get('tagline')), ('story', c.get('story')), ('voice or other guides', c.get('guides')), ('applications gallery', c.get('galleries')), ('logo do and don\'t', lg.get('do') or lg.get('dont'))) if not ok]
    if miss: print('left out (no data yet): ' + ', '.join(miss))
    for w in warn: print('CHECK  ' + w)

if __name__ == '__main__': main()
