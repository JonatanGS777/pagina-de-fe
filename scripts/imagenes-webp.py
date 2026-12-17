"""Convierte a WebP las imágenes pesadas (>100 KB) que usan las páginas y cambia sus referencias.

Uso, desde la raíz del repo (necesita Pillow y cwebp):
    python3 scripts/imagenes-webp.py .            # solo muestra qué haría
    python3 scripts/imagenes-webp.py . --hacer    # crea los .webp y cambia las referencias

Los JPG/PNG originales no se borran. Las etiquetas <meta> (og:image, twitter:image) siguen
usando el JPG porque algunas redes sociales no muestran WebP en la vista previa. Si ya existe
un .webp con el mismo nombre, o la conversión ahorra menos del 25 %, la imagen se deja igual.
"""
import os, re, sys, json, subprocess, glob, urllib.parse
from PIL import Image
R = sys.argv[1]; HACER = '--hacer' in sys.argv
EXCL = {'dist','node_modules','_archive','.git','comunidad-app','web/dist','web/node_modules'}
def saltar(rel): return 'node_modules' in rel.split('/') or any(rel==e or rel.startswith(e+'/') for e in EXCL)
textos=[]; imgs={}
for d, ds, fs in os.walk(R):
    rel = os.path.relpath(d, R); rel = '' if rel=='.' else rel
    ds[:] = [x for x in ds if not saltar(os.path.join(rel,x) if rel else x)]
    for f in fs:
        p = os.path.join(d,f); ext=f.lower().rsplit('.',1)[-1]
        if ext in ('jpg','jpeg','png'): imgs[os.path.realpath(p)] = os.path.getsize(p)
        if ext in ('html','css','js','ts','tsx') and not f.endswith('.test.ts'): textos.append(p)
REF = re.compile(r'''(?:"([^"<>\n]*?\.(?:jpe?g|png))[?#"]|'([^'<>\n]*?\.(?:jpe?g|png))[?#']|`([^`<>\n]*?\.(?:jpe?g|png))[?#`]|url\(\s*([^)"'\n]*?\.(?:jpe?g|png))\s*\)|(?<=[\s,])([^"'()\s,`<>]+\.(?:jpe?g|png))(?=[\s,"]))''', re.I)
usos={}; sinresolver=set()
def resolver(ref, archivo):
    r = urllib.parse.unquote(ref.split('?')[0])
    if r.startswith(('http:','https:','data:','//')): return None
    if r.startswith('/'): cands=[os.path.join(R, r.lstrip('/'))]
    else:
        base=os.path.dirname(archivo)
        # Las entradas de web/page/... se sirven en /page/..., igual que el sitio viejo.
        relw=os.path.relpath(archivo, os.path.join(R,'web'))
        cands=[os.path.join(base,r)]
        if not relw.startswith('..'): cands.append(os.path.join(R, os.path.dirname(relw), r))
    for c in cands:
        c=os.path.realpath(c)
        if c in imgs: return c
    return False
for t in textos:
    s=open(t,encoding='utf-8',errors='ignore').read()
    for m in REF.finditer(s):
        ref=next(g for g in m.groups() if g)
        if 'favicon' in ref or 'apple-touch' in ref: continue
        x=resolver(ref,t)
        if x is None: continue
        if x is False: sinresolver.add((os.path.relpath(t,R),ref)); continue
        usos.setdefault(x,set()).add(os.path.relpath(t,R))
GALERIA = os.path.join(R, 'page/Figuras Bíblicas/images/imagen-de-fe/gallery')
candidatas = {x for x in usos if imgs[x] > 100 * 1024}
candidatas |= {os.path.realpath(p) for p in glob.glob(os.path.join(GALERIA, 'scene-*.jpg'))}
MAX = 1920
hechas = {}; saltadas = []
antes = despues = 0
for x in sorted(candidatas):
    destino = re.sub(r'\.(jpe?g|png)$', '.webp', x, flags=re.I)
    if os.path.exists(destino):
        saltadas.append((os.path.relpath(x, R), 'ya existe un .webp con ese nombre')); continue
    im = Image.open(x); w, h = im.size
    png = x.lower().endswith('.png')
    args = ['cwebp', '-quiet', '-mt', '-q', '85' if png else '80', '-m', '6', '-metadata', 'none']
    if w > MAX: args += ['-resize', str(MAX), '0']
    tmp = destino + '.tmp'
    subprocess.run(args + [x, '-o', tmp], check=True)
    a, b = os.path.getsize(x), os.path.getsize(tmp)
    if b > a * 0.75:
        os.remove(tmp); saltadas.append((os.path.relpath(x, R), f'ahorro bajo {a//1024}→{b//1024} KB')); continue
    if HACER: os.replace(tmp, destino)
    else: os.remove(tmp)
    hechas[x] = destino; antes += a; despues += b
print(f'convertidas {len(hechas)}: {antes/2**20:.1f} MB → {despues/2**20:.1f} MB')
for s in saltadas: print('  saltada', *s)
# Cambiar referencias (fuera de <meta>, que guardan el JPG para las vistas previas al compartir).
cambios = {}
for t in textos:
    s = open(t, encoding='utf-8', errors='ignore').read(); nuevo = []; ult = 0
    for m in REF.finditer(s):
        g = next(i for i, v in enumerate(m.groups(), 1) if v); ref = m.group(g)
        x = resolver(ref, t) if 'favicon' not in ref else None
        if not x or x not in hechas: continue
        ini = s.rfind('<', 0, m.start(g)); 
        if s.startswith('<meta', ini): continue
        nuevo.append(s[ult:m.start(g)] + re.sub(r'\.(jpe?g|png)$', '.webp', ref, flags=re.I)); ult = m.end(g)
    if nuevo:
        cambios[os.path.relpath(t, R)] = len(nuevo)
        if HACER: open(t, 'w', encoding='utf-8').write(''.join(nuevo) + s[ult:])
print('archivos con referencias cambiadas:', len(cambios), 'referencias:', sum(cambios.values()))
for k, v in sorted(cambios.items()): print(f'  {v:3d} {k}')
