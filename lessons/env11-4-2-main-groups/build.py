"""Build lessone42.html (environmental science, grade 11, unit 4 "Classification", lesson 2 "The main groups of marine organisms", objectives 4-5 to 4-23): the shared core and unit helpers in ../_core plus this lesson's src/
   (the light "ocean" look: ../_core/u4/ocean.css and ../_core/u4/envkit.js).   python3 build.py [--standalone] [--shared]"""
import sys
sys.path.insert(0, '../_core/tools')
from u4build import build
build('e42', 'المجموعات الرئيسية للكائنات الحية البحرية ٤-٢', ['photos.js', 'helpers.js', 'svgs.js', 'part_a.js', 'part_b.js', 'part_c.js', 'part_d.js', 'part_e.js', 'part_f.js', 'part_g.js', 'part_h.js', 'part_i.js', 'tail.js'], sys.argv, css_extra=['unit4.css'], skin='cards', shuffle=True, digits=True, book=True, tools=True, kinds=True, predict=False, summary=True, worksheet=True, ocean=True)
