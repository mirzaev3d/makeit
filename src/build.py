"""Build dist/MakeIt.html, one self-contained file, from the modules in src/.

Usage: npm ci --ignore-scripts && python3 src/build.py
"""
import base64, glob, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = ROOT + '/node_modules/'; M = ROOT + '/src/'; OUT = ROOT + '/dist/'
if not os.path.isdir(V): raise SystemExit('node_modules is missing. Run: npm ci --ignore-scripts')

# ---------- fonts ----------
FONT_SPEC = [('inter', 'Inter', [400, 500, 600, 700, 800, 900]), ('playfair-display', 'Playfair Display', [400, 700]), ('unbounded', 'Unbounded', [400, 700]), ('montserrat', 'Montserrat', [400, 600, 800]), ('lora', 'Lora', [500, 700]), ('manrope', 'Manrope', [400, 600, 700])]
RANGES = {'cyrillic': 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116', 'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'}
fonts = ''
for pkg, fam, ws in FONT_SPEC:
    for sub in ('cyrillic', 'latin'):
        for w in ws:
            p = f'{V}@fontsource/{pkg}/files/{pkg}-{sub}-{w}-normal.woff2'
            b = base64.b64encode(open(p, 'rb').read()).decode()
            fonts += f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{RANGES[sub]}}}\n"

# interface face: Geist, as on ui.shadcn.com (SIL OFL)
UIF = ''.join(f"@font-face{{font-family:'Geist UI';font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(open(f'{V}@fontsource-variable/geist/files/geist-{s}-wght-normal.woff2','rb').read()).decode()}) format('woff2');unicode-range:{RANGES[s]}}}\n" for s in ('cyrillic', 'latin'))
D2 = {k: open(M + f'd2/{k}.b64').read() for k in ('st', 'va', 'px', 'sl', 'sb')}

# ---------- image library ----------
# every library picture is a generated colour gradient (gen_grad.py); no photos or illustrations are bundled
LIB = {'gr_' + os.path.basename(f)[:-4]: 'data:image/jpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode() for f in sorted(glob.glob(M + 'grad/*.jpg'))}

LIB.update({'mk_' + os.path.basename(f)[:-4]: 'data:image/jpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode() for f in sorted(glob.glob(M + 'deckimg/*.jpg'))})  # screenshots for the MakeIt decks

# ---------- assemble ----------
LOGO_PATH = 'M1 19V5h14v14zm16-8V5h6v6zM4 15h8l-2.625-3.5L7.5 14l-1.375-1.825zm13 4v-6h6v6z'  # material-symbols:gallery-thumbnail-sharp
LOGOSVG = f'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="{LOGO_PATH}"/></svg>'
_fav = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#111"/><path transform="translate(3 3) scale(.75)" fill="#fff" d="{LOGO_PATH}"/></svg>'
LOGO64 = LOGO256 = 'data:image/svg+xml;base64,' + base64.b64encode(_fav.encode()).decode()
CORE = open(M + 'core.js').read().replace('/*@@THEMES40@@*/{}', open(M + 'themes40.json').read())
js = lambda o: json.dumps(o, ensure_ascii=False).replace('<', '\\u003c')
lib = lambda p: open(V + p).read().replace('</script', '<\\/script')
head = '<!DOCTYPE html>\n<html lang="en" data-ui="light">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>MakeIt</title>\n<link rel="icon" href="' + LOGO64 + '">\n' \
       '<meta name="claude:search" content="A browser-based layout and presentation editor in the style of InDesign and Canva. People drag, resize and rotate text frames, images, shapes, charts, tables and carousels, add entrance animations, hover effects and page transitions, use rulers, guides, master pages and paragraph styles, then export an interactive HTML presentation, PDF or PNG. Named MakeIt, with a minimal sharp-edged dark or light interface, a pen tool for vector paths, PDF, image and video placement with a contextual frame bar, rich tables with merging and CSV import, Unsplash and Iconify search, save prompts, and PPTX and Google Drive export.">\n' \
       f'<style id="css-fonts">{fonts}</style>\n<style id="css-core">{open(M + "core.css").read()}</style>\n<style id="css-editor">{open(M + "editor.css").read()}</style>\n<style id="css-v9">{open(M + "editor_v9.css").read()}</style>\n<style id="css-v10">{open(M + "editor_v10.css").read()}{open(M + "editor_v12.css").read()}</style>\n<style id="css-shadcn">{UIF}{open(M + "shadcn.css").read()}{open(M + "nuxt.css").read()}</style>\n</head>\n'
body = open(M + 'editor_body.html').read()
editor = open(M + 'i18n.js').read() + '\n' + open(M + 'i18n_ext.js').read() + '\n' + open(M + 'i18n_v3.js').read() + '\n' + open(M + 'i18n_v4.js').read() + '\n' + open(M + 'i18n_v5.js').read() + '\n' + open(M + 'i18n_v6.js').read() + '\n' + open(M + 'i18n_v7.js').read() + '\n' + open(M + 'i18n_v8.js').read() + '\n' + open(M + 'i18n_v9.js').read() + '\n' + open(M + 'i18n_v10.js').read() + '\n' + open(M + 'i18n_v11.js').read() + '\n' + open(M + 'i18n_v13.js').read() + '\n' + open(M + 'editor.js').read().replace('/*@@EXT@@*/', open(M + 'editor_ext.js').read() + '\n' + open(M + 'editor_tpl.js').read() + '\n' + open(M + 'editor_v3.js').read() + '\n' + open(M + 'editor_v4.js').read() + '\n' + open(M + 'editor_v5.js').read() + '\n' + open(M + 'editor_v6.js').read() + '\n' + open(M + 'editor_v7.js').read() + '\n' + open(M + 'editor_v8.js').read() + '\n' + open(M + 'editor_v9.js').read() + '\n' + open(M + 'editor_ai.js').read() + '\n' + open(M + 'editor_v10.js').read() + '\nconst MKDECK = ' + open(M + 'deck_text.json').read() + ';\n' + open(M + 'editor_decks.js').read() + '\nconst GF = ' + open(M + 'gfonts.json').read() + ', D2I = ' + open(M + 'd2/info.json').read() + ';\n' + open(M + 'editor_v11.js').read() + '\n' + open(M + 'editor_v12.js').read() + '\n' + open(M + 'editor_v13.js').read())
for s in (open(M + 'core.js').read(), open(M + 'player.js').read(), editor): assert '</script' not in s
parts = {'library': js(LIB), 'project': '{}', 'core': CORE, 'player': open(M + 'motion.js').read() + '\n' + open(M + 'player.js').read(),
         'htmltoimage': lib('html-to-image/dist/html-to-image.js'), 'jspdf': lib('jspdf/dist/jspdf.umd.min.js'), 'editor': editor,
         'pdfjs': lib('pdfjs-dist/build/pdf.min.js'), 'pdfworker': lib('pdfjs-dist/build/pdf.worker.min.js'), 'pptxgen': lib('pptxgenjs/dist/pptxgen.bundle.js'), 'jszip': lib('jszip/dist/jszip.min.js'),
         'three': open(M + 'three_bundle.js').read().replace('</script', '<\\/script'), 'rt3d': open(M + 'three_rt.js').read(), 'd2st': D2['st'], 'd2va': D2['va'], 'd2px': D2['px'], 'd2sl': D2['sl'], 'd2sb': D2['sb'], 'd2lic': open(M + 'd2/NOTICE.txt').read(), 'riicons': open(M + 'ri_icons.json').read().replace('<', '\\u003c'), 'logo64': LOGO64, 'logo256': LOGO256, 'logosvg': LOGOSVG}
# replace placeholders in one pass so inserted code is never re-scanned
out = re.sub(r'\{\{(library|project|core|player|htmltoimage|jspdf|editor|pdfjs|pdfworker|pptxgen|jszip|three|rt3d|riicons|d2st|d2va|d2px|d2sl|d2sb|d2lic|logo64|logo256|logosvg)\}\}', lambda m: parts[m.group(1)], body)
os.makedirs(OUT, exist_ok=True)
open(OUT + 'MakeIt.html', 'w', encoding='utf-8').write(head + out)
print('dist/MakeIt.html', len(head + out) // 1024, 'KB')
