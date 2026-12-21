import sys, os, re, json, hashlib
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
h = open(f'{src}/index.html').read()
h = re.sub(r'<meta name="claude:search"[^>]*>\n', '', h)
h = h.replace('<title>Ganzkörper-Trainingsplaner</title>', '''<title>Trainingsplaner</title>
<meta name="theme-color" content="#0a0908">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-192.png">''')
h = re.sub(r'<link href="https://fonts.googleapis.com[^>]*>', '', h)
h = h.replace('<style>', "<style>\n@font-face{font-family:'Archivo';font-style:normal;font-weight:100 900;font-display:swap;src:url(fonts/archivo-latin.woff2) format('woff2')}", 1)
h = h.replace('https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.2/Sortable.min.js', 'vendor/Sortable.min.js')
h = h.replace('<script src="app.js"></script>', '''<script src="app.js"></script>
<script>if ('serviceWorker' in navigator && !window.Capacitor) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});</script>''')
assert 'cdnjs' not in h and 'googleapis' not in h
open(f'{out}/index.html', 'w').write(h)
json.dump({"name": "Trainingsplaner", "short_name": "Training", "lang": "de", "start_url": "./", "scope": "./", "display": "standalone",
  "orientation": "portrait", "background_color": "#0a0908", "theme_color": "#0a0908",
  "icons": [{"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]},
  open(f'{out}/manifest.webmanifest', 'w'), ensure_ascii=False, indent=1)
# Icon: grüne Kachel mit Hantel, im Stil der App
def icon(size, pad):
    S = 1024; im = Image.new('RGB', (S, S), '#0a0908'); d = ImageDraw.Draw(im)
    p = int(S * pad); d.rectangle([p, p, S - p, S - p], fill='#5e8f3a')
    c = S // 2; k = (S - 2 * p) / 1000
    def R(x0, y0, x1, y1): d.rounded_rectangle([c + x0 * k, c + y0 * k, c + x1 * k, c + y1 * k], radius=int(14 * k), fill='white')
    R(-300, -30, 300, 30); R(-260, -170, -180, 170); R(180, -170, 260, 170); R(-350, -110, -280, 110); R(280, -110, 350, 110)
    return im.resize((size, size), Image.LANCZOS)
icon(192, 0.0).save(f'{out}/icons/icon-192.png'); icon(512, 0.0).save(f'{out}/icons/icon-512.png'); icon(512, 0.1).save(f'{out}/icons/maskable-512.png')
# Service Worker: alles vorab speichern, dann offline aus dem Speicher
files = []
for r, _, fs in os.walk(out):
    for f in fs:
        rel = os.path.relpath(os.path.join(r, f), out)
        if rel != 'sw.js': files.append(rel)
files.sort()
ver = hashlib.sha1(b''.join(open(os.path.join(out, f), 'rb').read() for f in files)).hexdigest()[:10]
sw = f"""// Offline-Speicher der App. Version wechselt automatisch bei jeder Änderung.
const CACHE = 'tp-{ver}';
const FILES = {json.dumps(['./'] + files)};
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {{
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {{ignoreSearch: true}}).then(r => r || fetch(e.request)));
}});
"""
open(f'{out}/sw.js', 'w').write(sw)
print(len(files), 'Dateien, Version', ver)
