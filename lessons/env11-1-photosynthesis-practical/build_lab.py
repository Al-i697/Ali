"""Build photosynthesis-lab.html: the interactive virtual lab of practical investigation (1) «تجربة التمثيل الضوئي» (spinach leaf discs),
   ONE self-contained page (no platform, no libraries): lab/lab.css + lab/lab.js inlined into the shell below.   python3 build_lab.py"""
import os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
rd = lambda p: open(p, encoding='utf8').read()
css, js = rd(HERE + 'lab/lab.css'), rd(HERE + 'lab/lab.js')
html = '''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>مختبر التمثيل الضوئي: أقراص السبانخ</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
<style>
%s
</style>
</head>
<body>
<div class="app">
  <header class="top">
    <div><h1>مختبر التمثيل الضوئي: أقراص السبانخ</h1><p>الاستقصاء العملي (1) · العلوم البيئية · الصف الحادي عشر · ثمانِ مراحل تتبع خطوات ورقة التنفيذ</p></div>
    <button type="button" class="rst" id="restart">ابدأ من جديد</button>
  </header>
  <ol id="steps" aria-label="مراحل التجربة"></ol>
  <main id="main"><div id="grid" class="grid">
    <div class="col">
      <section class="card sc" id="scene" aria-label="مشهد المختبر"></section>
      <section class="card task" id="task"></section>
    </div>
    <div class="col" id="recbox"><section class="card" id="rec"></section></div>
  </div></main>
  <p class="credit">إعداد: أ. علي الهنداسي  ©  جميع الحقوق محفوظة</p>
</div>
<noscript><p style="padding:20px">هذا المختبر التفاعلي يحتاج إلى تفعيل JavaScript.</p></noscript>
<script>
%s
</script>
</body>
</html>
''' % (css, js)
open(HERE + 'photosynthesis-lab.html', 'w', encoding='utf8').write(html)
print('photosynthesis-lab.html', len(html) // 1024, 'KB')

# python3 build_lab.py --artifact <path>: the same page as a fragment for publishing as a claude.ai artifact (the publisher adds <html>, <head> and <body> itself)
import sys
if '--artifact' in sys.argv:
    out = sys.argv[sys.argv.index('--artifact') + 1]
    frag = '''<title>مختبر أقراص السبانخ</title>
<meta name="claude:search" content="مختبر افتراضي تفاعلي لتجربة التمثيل الضوئي بأقراص السبانخ (الاستقصاء العملي 1، علوم بيئية، الصف الحادي عشر). يحضّر الطالب المحاليل، ويقطع الأقراص، ويُخرج الهواء بالمحقن، ثم يعدّ الأقراص الطافية كل دقيقة ويرى الجدول والمنحنى، ويجرّب تغيير الضوء وتركيز البيكربونات. يشبه مختبرات المحاكاة التعليمية.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
<style>
%s
</style>
''' % css + html[html.index('<div class="app">'):html.index('</body>')].replace('<div class="app">', '<div class="app" lang="ar" dir="rtl">', 1)
    open(out, 'w', encoding='utf8').write(frag)
    print('artifact fragment', out, len(frag) // 1024, 'KB')
