"""Build lesson24.html: the shared core and unit helpers in ../_core plus this lesson's src/.   python3 build.py [--standalone] [--shared]"""
import sys
sys.path.insert(0, '../_core/tools')
from u4build import build
build('24', 'تآكل الفلزات وحمايتها ٢-٤', ['pages.js', 'helpers.js', 'part_a.js', 'part_b.js', 'part_c.js', 'part_d.js', 'tail.js'], sys.argv, css_extra=['lesson.css'], skin='cards', eqlab=True, shuffle=True, digits=True, tools=True, kinds=True, summary=True, fill=True, worksheet=True)
