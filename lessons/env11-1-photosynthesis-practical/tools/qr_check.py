"""qr_check.py: decodes the output of src/qr.js with OpenCV, so the printed code is proved to be readable.   python3 tools/qr_check.py"""
import json, subprocess, os, sys, random
import numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
random.seed(7)
texts = ['A', 'https://claude.ai/artifact/UQ9P5P4w2JEisveEB4pFDT', 'https://example.org/lab?x=1&y=2', 'الأقراص ٢٠٢٦ ✓']
for n in (10, 20, 34, 58, 77, 120, 150, 214, 300, 600):
    texts.append(''.join(random.choice('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/:.-_') for _ in range(n)))
js = "const Q=require(%r);const t=JSON.parse(process.argv[1]);console.log(JSON.stringify(t.map(s=>Q.matrix(s).map(r=>r.map(v=>v?1:0).join('')))))" % (HERE + '../src/qr.js')
out = json.loads(subprocess.check_output(['node', '-e', js, json.dumps(texts)]))
det, bad = cv2.QRCodeDetector(), 0
for t, rows in zip(texts, out):
    m = np.array([[int(c) for c in r] for r in rows], dtype=np.uint8)
    img = np.pad(255 - m * 255, 4, constant_values=255).astype(np.uint8)
    img = cv2.resize(img, None, fx=8, fy=8, interpolation=cv2.INTER_NEAREST)
    got, pts, _ = det.detectAndDecode(img)
    ok = got == t
    bad += not ok
    print('v%-2d %3d bytes  %s' % ((len(rows) - 17) // 4, len(t.encode()), 'OK' if ok else 'FAIL  got=%r' % got[:40]))
print('all readable' if not bad else '%d FAILED' % bad)
sys.exit(1 if bad else 0)
