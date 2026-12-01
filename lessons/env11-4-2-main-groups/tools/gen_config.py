"""Writes the click-by-click map (LESSON.pts in src/config.js) and the slide list (tools/ids.json) of lesson 4-2 from the source files, so they never drift apart.
   An explain() slide steps through its [data-pt] points; a slide() with cmpTable() steps through its rows; a slide() with question cards steps through its .rcard cards.
   python3 tools/gen_config.py"""
import glob, json, os, re
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, '..', 'src')
ids, pts = [], {}
for f in sorted(glob.glob(os.path.join(src, 'part_*.js'))):
    t = open(f, encoding='utf8').read()
    parts = re.split(r'\n(?=(?:explain|slide|ticketSlide|qaSlide)\(\{id:)', t)
    for b in parts:
        m = re.match(r"(explain|slide|ticketSlide|qaSlide)\(\{id:'([A-Za-z0-9_]+)'", b)
        if not m: continue
        kind, i = m.group(1), m.group(2); ids.append(i)
        if kind == 'explain': pts[i] = '[data-pt]'
        elif kind == 'qaSlide': pts[i] = '.rcard'
        elif kind == 'slide':
            if 'cmpTable(' in b: pts[i] = '[data-pt]'
            elif 'cardsHTML(' in b: pts[i] = '.rcard'
cfg = open(os.path.join(src, 'config.js'), encoding='utf8').read()
body = ','.join("%s:'%s'" % (k, v) for k, v in pts.items())
cfg = re.sub(r"pts:\{[^\n]*\},\n  stk", "pts:{" + body + "},\n  stk", cfg)
open(os.path.join(src, 'config.js'), 'w', encoding='utf8').write(cfg)
json.dump(ids, open(os.path.join(here, 'ids.json'), 'w'))
print(len(ids), 'slides,', len(pts), 'with click-by-click points')
