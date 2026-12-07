"""Build lesson35.html: the shared core and unit helpers in ../_core plus this lesson's src/ (new look: photo backgrounds behind solid cards).   python3 build.py [--standalone] [--shared]"""
import sys
sys.path.insert(0, '../_core/tools')
from u4build import build
build('35', 'محاليل ومعايرة ٣-٥', ['helpers.js', 'part_a.js', 'part_b.js', 'part_c.js', 'part_d.js', 'part_e.js', 'part_f.js', 'past.js', 'practical.js', 'tail.js'], sys.argv, css_extra=['lesson.css', 'practical.css'], skin='cards', shuffle=True, digits=True, book=True, tools=True, kinds=True, predict=True, summary=True, fill=True, numtol=True, worksheet=True)
