"""Cuts the pictures of the books into art/bk_*.jpg (rendered at 200 dpi from the teacher's PDFs; the pictures keep their captions out).
   The boxes are in pixels of a 100 dpi render (827 x 1103); the script renders at 200 dpi and scales them. Run only where the PDFs are available:
   python3 tools/crop_book.py <student book pdf> <activity book pdf> <output dir>"""
import os, subprocess, sys, tempfile
from PIL import Image

SB, AB, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
# key: (book 'sb' or 'ab', pdf page, (x0, y0, x1, y1) in 100 dpi pixels, max width)
CUTS = {
  'bk_diatom': ('sb', 10, (55, 85, 385, 295), 760), 'bk_dino': ('sb', 10, (55, 315, 385, 745), 560),
  'bk_larvae': ('sb', 11, (553, 845, 748, 975), 520), 'bk_copepod': ('sb', 11, (316, 845, 510, 975), 520), 'bk_jelly2': ('sb', 11, (80, 845, 272, 975), 520),
  'bk_ech5': ('sb', 12, (55, 850, 750, 995), 1100), 'bk_star': ('sb', 12, (55, 440, 392, 655), 760),
  'bk_tubefeet': ('sb', 13, (440, 200, 770, 480), 760), 'bk_cuke': ('sb', 13, (78, 795, 410, 995), 700),
  'bk_krill': ('sb', 14, (55, 350, 388, 548), 760), 'bk_shrimp': ('sb', 14, (55, 700, 750, 975), 1100),
  'bk_fish8': ('sb', 15, (80, 735, 745, 975), 1100),
  'bk_handfish': ('sb', 16, (535, 830, 750, 975), 520), 'bk_flyfish': ('sb', 16, (295, 830, 510, 975), 520), 'bk_frogfish': ('sb', 16, (55, 830, 270, 975), 520),
  'bk_bear': ('sb', 17, (78, 388, 410, 578), 760),
  'bk_reefshark': ('sb', 19, (160, 592, 682, 935), 900),
  'bk_kelpfig': ('sb', 20, (440, 355, 750, 610), 700),
  'bk_kelpforest': ('sb', 21, (440, 165, 772, 418), 760), 'bk_harvest': ('sb', 21, (440, 708, 772, 952), 760),
  'bk_oman': ('sb', 22, (68, 442, 385, 628), 760),
  'bk_seagrassmap': ('sb', 24, (55, 85, 750, 418), 1000), 'bk_seagrass': ('sb', 24, (440, 662, 750, 990), 640),
  'bk_turtle': ('sb', 25, (78, 685, 410, 895), 700), 'bk_seagrassweb': ('sb', 25, (440, 825, 750, 995), 700),
  'bk_kelpweb': ('sb', 9, (80, 685, 440, 1015), 760),
  'bk_cukedraw': ('sb', 32, (155, 165, 650, 365), 900), 'bk_crabgraph': ('sb', 33, (265, 250, 632, 512), 760),
  'bk_seagrass2': ('sb', 34, (255, 175, 622, 507), 720), 'bk_krillweb': ('sb', 35, (210, 195, 702, 625), 900),
  'bk_ray': ('ab', 58, (308, 190, 610, 645), 600), 'bk_chagos': ('ab', 53, (95, 185, 600, 620), 900), 'bk_sargassum': ('ab', 61, (335, 240, 690, 505), 640),
}
tmp = tempfile.mkdtemp(prefix='cut_')
done = {}
def page(book, p):
    k = (book, p)
    if k not in done:
        pdf = SB if book == 'sb' else AB
        subprocess.run(['pdftoppm', '-r', '200', '-f', str(p), '-l', str(p), '-png', pdf, os.path.join(tmp, '%s%d' % (book, p))], check=True)
        f = [x for x in os.listdir(tmp) if x.startswith('%s%d-' % (book, p))][0]
        done[k] = Image.open(os.path.join(tmp, f)).convert('RGB')
    return done[k]
for key, (book, p, box, mw) in CUTS.items():
    im = page(book, p).crop(tuple(v * 2 for v in box))
    if im.width > mw: im = im.resize((mw, round(im.height * mw / im.width)), Image.LANCZOS)
    im.save(os.path.join(OUT, key + '.jpg'), quality=84, optimize=True)
    print(key, im.size)
