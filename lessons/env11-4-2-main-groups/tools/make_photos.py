"""Packs the pictures of art/ into src/photos.js (data URIs) with their credit lines.
   art/*.jpg are photographs from Wikimedia Commons (free licences; the credit line is shown under each picture and listed in the README) and pictures cut from the books (bk_*, see tools/crop_book.py).
   python3 tools/make_photos.py"""
import base64, glob, json, os
CR = {  # key: (photographer, licence, Commons file)
  'cots': ('Nick Hobgood', 'CC BY-SA 3.0', 'Acanthaster planci (Crown of thorns) starfish and hard coral damage after feeding.jpg'),
  'mangrove': ('Alex Sergeev', 'CC BY-SA 3.0', 'Mangrove forest in Al Shamal.jpg'),
  'otter': ('Mike Baird', 'CC BY 2.0', 'A newborn baby Sea Otter, Enhydra lutris, Morro Bay.jpg'),
  'seagrass': ('Ghofar Ismail Putra', 'CC BY-SA 4.0', 'Lamun.jpg'),
  'kelp': ('Daderot', 'CC0', 'Kelp Forest - MBA - DSC06952.JPG'),
  'shark': ('Diego Delso', 'CC BY-SA 4.0', 'Tiburón azul (Prionace glauca), canal Fayal-Pico, islas Azores, Portugal, 2020-07-27, DD 28.jpg'),
  'jelly': ('Luc Viatour', 'CC BY-SA 3.0', 'Aurelia aurita (Cnidaria) Luc Viatour.jpg'),
  'snapper': ('Geeklikepi', 'CC BY-SA 3.0', 'Red Snapper.jpg'),
}
out = {}; cred = {}
_src = ''.join(open(f, encoding='utf8').read() for f in glob.glob(os.path.join(os.path.dirname(__file__), '..', 'src', '*.js')) if not f.endswith('photos.js'))
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), '..', 'art', '*.*'))):
    k = os.path.splitext(os.path.basename(f))[0]
    if "'%s'" % k not in _src: print('not used, left out:', k); continue
    mime = 'image/png' if f.endswith('.png') else 'image/jpeg'
    out[k] = 'data:%s;base64,%s' % (mime, base64.b64encode(open(f, 'rb').read()).decode())
    if k in CR: cred[k] = 'Photo: %s · %s · Wikimedia Commons' % (CR[k][0], CR[k][1])
    elif k.startswith('bk_'): cred[k] = 'كتاب الطالب / كتاب النشاط'
src = '/* the pictures of this lesson (made by tools/make_photos.py from art/): photographs from Wikimedia Commons with their credit lines, and pictures of the books (bk_*) */\n'
src += 'var PHOTO=' + json.dumps(out, ensure_ascii=False) + ';\nvar PHOTO_CREDIT=' + json.dumps(cred, ensure_ascii=False) + ';\n'
open(os.path.join(os.path.dirname(__file__), '..', 'src', 'photos.js'), 'w', encoding='utf8').write(src)
print(len(out), 'pictures,', len(src), 'bytes')
