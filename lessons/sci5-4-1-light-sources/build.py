"""Build lessons541.html (the Grade-5 science lesson 4-1, light sources and how we see): the shared core and the light 'sci' look in ../_core plus this lesson's src/.   python3 build.py [--standalone] [--shared]"""
import sys
sys.path.insert(0, '../_core/tools')
from u4build import build
build('s541', 'مصادر الضوء ٤-١', ['art5.js', 'slides_a.js', 'slides_b.js', 'tail.js'], sys.argv, css_extra=['lesson.css'], skin='sci', digits=True, book=True, tools=True, kinds=True, summary=True)
