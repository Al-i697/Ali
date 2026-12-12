"""Build photosynthesis-practical.html: the printable practical sheets of practical investigation (1) «تجربة التمثيل الضوئي (إثرائي)» (grade 11 environmental science, unit 1)
   as ONE standalone page (no platform, no lesson): the sheets of src/practical.js laid out with the platform's own worksheet look (../_core/u4/worksheet.css + pracsheet.css + pracsheet.js).
   Open the page, choose the sheet and the copy (student / teacher), press «طباعة / حفظ PDF».   python3 build.py"""
import os
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
CORE = HERE + '../_core/'
rd = lambda p: open(p, encoding='utf8').read()
css = rd(CORE + 'u4/worksheet.css') + '\n' + rd(CORE + 'u4/pracsheet.css') + '''
/* the empty frame where the teacher pastes the QR code (page 1 of the performing sheet) */
.wsheet .wspr .pr-qrslot:empty::before{content:"الصق الباركود هنا"; font-size:7.5pt; color:#7d8b94; padding:0 1mm}
.wsheet .wspr .pr-qrslot:not(:empty){border-color:transparent !important}
.wsheet .wspr .pr-qrslot img{max-width:100%; max-height:100%; object-fit:contain; display:block}
@media print{.wsheet .wspr .pr-qrslot:empty::before{content:""}}
'''
js = rd(CORE + 'u4/pracsheet.js') + '\n' + rd(HERE + 'src/qr.js') + '\n' + rd(HERE + 'src/practical.js')
page_js = r'''
(function(){
  var CREDIT='إعداد: أ. علي الهنداسي  ©  جميع الحقوق محفوظة', SEL=WSEXTRA[0].id, MODE='s';
  function show(){
    var x=WSEXTRA.filter(function(w){ return w.id===SEL })[0], box=document.createElement('div'), sec=document.createElement('section'), f=document.createElement('footer');
    box.className='wsbox'; sec.className='wspr'; sec.setAttribute('data-id',x.id); sec.setAttribute('data-m',MODE);
    var bd=document.createElement('div'); bd.className='pr-body'; bd.setAttribute('contenteditable','true'); bd.setAttribute('spellcheck','false'); bd.innerHTML=(MODE==='t'?x.t:x.s); sec.appendChild(bd);
    f.className='wscr'; f.textContent=CREDIT; box.appendChild(sec); box.appendChild(f);
    var sh=document.querySelector('.wsheet'); sh.innerHTML=''; sh.appendChild(box);
    [].forEach.call(document.querySelectorAll('.wsmode button'),function(b){ b.classList.toggle('on',b.getAttribute('data-m')===MODE) });
    [].forEach.call(document.querySelectorAll('.wsgb'),function(b){ b.classList.toggle('on',b.getAttribute('data-id')===SEL) });
    document.title=x.title+(MODE==='t'?' - نسخة المعلم':' - نسخة الطالب');
  }
  window.PSHEET={ select:function(id){ SEL=id; show() }, setMode:function(m){ MODE=m; show() }, list:function(){ return WSEXTRA.map(function(w){ return w.id }) } };
  var g=document.querySelector('.wsgroups');
  WSEXTRA.forEach(function(w){ var b=document.createElement('button'); b.type='button'; b.className='wsgb'; b.setAttribute('data-id',w.id); b.textContent=w.title; b.onclick=function(){ PSHEET.select(w.id) }; g.appendChild(b) });
  [].forEach.call(document.querySelectorAll('.wsmode button'),function(b){ b.onclick=function(){ PSHEET.setMode(b.getAttribute('data-m')) } });
  document.querySelector('.wsprint').onclick=function(){ window.print() };
  show();
})();
'''
html = '''<!doctype html>
<html lang="ar" dir="rtl" class="ws-open">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>الاستقصاء العملي (1): تجربة التمثيل الضوئي</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
<style>
body{margin:0; background:#0b1220}
%s
</style>
</head>
<body>
<div id="wsov" class="wsov on">
  <div class="wsbar">
    <div class="wsrow"><div class="wsmode"><button type="button" data-m="s" class="on">نسخة الطالب</button><button type="button" data-m="t">نسخة المعلم (بالإجابات)</button></div>
      <span class="wscount">اضغط على أي نص في الورقة لتعدّله قبل الطباعة</span><button type="button" class="wsprint">طباعة / حفظ PDF</button></div>
    <div class="wsrow wsgroups"></div>
  </div>
  <div class="wsheet"></div>
</div>
<script>
%s
%s
</script>
</body>
</html>
''' % (css, js, page_js)
open(HERE + 'photosynthesis-practical.html', 'w', encoding='utf8').write(html)
print('photosynthesis-practical.html', len(html) // 1024, 'KB')
