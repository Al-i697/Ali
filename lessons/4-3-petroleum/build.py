"""Build lesson43.html: the shared core and unit-4 helpers in ../_core plus this lesson's src/.   python3 build.py [--standalone] [--shared]"""
import sys
sys.path.insert(0, '../_core/tools')
from u4build import build
build('43', 'البترول والوقود الأحفوري ٤-٣', ['alk.js', 'part_a.js', 'part_b.js', 'part_c.js', 'part_d.js', 'past.js', 'practical.js', 'tail.js'], sys.argv, css_extra=['print.css'], skin='cards', shuffle=True, digits=True, book=True, tools=True, kinds=True, predict=True, summary=True, fill=True, worksheet=True, prac=True)
