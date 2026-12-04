"""Build lesson115.html (grade 11 chemistry, unit 1, topic 1-5 ionisation energy): the shared core and unit-4 helpers in ../_core plus this lesson's src/.   python3 build.py [--standalone] [--shared]"""
import sys
sys.path.insert(0, '../_core/tools')
from u4build import build
build('115', 'طاقة التأين ١-٥', ['ie.js', 'part_a.js', 'part_b.js', 'part_c.js', 'part_d.js', 'part_e.js', 'tail.js','enr.js'], sys.argv, css_extra=['ie.css'], skin='cards', shuffle=True, digits=True, book=True, tools=True, kinds=True, summary=True, fill=True, light=True)
