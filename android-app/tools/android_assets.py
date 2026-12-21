import sys, glob, os
from PIL import Image, ImageDraw
res = sys.argv[1]
def dumbbell(S, box, fg='white'):
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    c = S / 2; k = box / 1000
    def R(x0, y0, x1, y1): d.rounded_rectangle([c + x0 * k, c + y0 * k, c + x1 * k, c + y1 * k], radius=max(1, int(14 * k)), fill=fg)
    R(-300, -30, 300, 30); R(-260, -170, -180, 170); R(180, -170, 260, 170); R(-350, -110, -280, 110); R(280, -110, 350, 110)
    return im
def legacy(S, round_=False):
    im = Image.new('RGBA', (S * 4, S * 4), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if round_: d.ellipse([0, 0, S * 4 - 1, S * 4 - 1], fill='#5e8f3a')
    else: d.rounded_rectangle([0, 0, S * 4 - 1, S * 4 - 1], radius=S * 4 // 6, fill='#5e8f3a')
    im.alpha_composite(dumbbell(S * 4, S * 4 * 0.78))
    return im.resize((S, S), Image.LANCZOS)
for dens, (L, F) in {'mdpi': (48, 108), 'hdpi': (72, 162), 'xhdpi': (96, 216), 'xxhdpi': (144, 324), 'xxxhdpi': (192, 432)}.items():
    dd = f'{res}/mipmap-{dens}'
    legacy(L).save(f'{dd}/ic_launcher.png'); legacy(L, True).save(f'{dd}/ic_launcher_round.png')
    fg = dumbbell(F * 4, F * 4 * 0.5).resize((F, F), Image.LANCZOS); fg.save(f'{dd}/ic_launcher_foreground.png')
open(f'{res}/values/ic_launcher_background.xml', 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#5e8f3a</color>\n</resources>\n')
for f in glob.glob(f'{res}/drawable*/splash.png'):
    w, h = Image.open(f).size
    im = Image.new('RGBA', (w, h), '#0a0908'); s = min(w, h) // 4
    t = legacy(s); im.alpha_composite(t, ((w - s) // 2, (h - s) // 2)); im.convert('RGB').save(f)
print('ok')
