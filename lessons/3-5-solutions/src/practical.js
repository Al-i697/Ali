/* ---------- Printable practical sheets for activity 3-4 (titration of HCl with NaOH), teacher's request, December 2026.
   Not slides: they are listed by u4/worksheet.js (the «النشاط العملي» group of «أوراق الطلاب للطباعة») through  var WSEXTRA  and printed as A4 pages, student's copy and teacher's copy (answers in green).
   Two sheets:
     prac34a  ورقة التنفيذ: everything is written for the student (aim, apparatus, safety, steps); the student labels the apparatus, records his own readings and calculates.
     prac34b  الاختبار العملي: like a practical exam. The student writes the apparatus, the safety precautions and the steps himself; the readings are given and he answers the questions from them.
   The wording of the method is rebuilt from the lesson slides (tsteps, lab0) and the teacher's guide notes, not copied from the student book p74-75: compare with the book before handing out (see README).
   The given readings of the exam sheet are invented for the sheet (not measured): 25.6 mL (rough run), 24.8 mL and 24.9 mL -> mean 24.85 mL -> C(HCl) = 0.1 x 25 / 24.85 = 0.1006 mol/L.
   Styles: src/practical.css (everything under .wspr). ---------- */
var WSEXTRA=(function(){
  var INK='#14202b', GL='#eef4f8', ST='#8a96a0';
  function L(t){ return '<span class="pr-l">'+t+'</span>' }
  function ticks(){ var t='',y,i; for(i=0;i<=50;i++){ y=(52+i*4.6).toFixed(1);
    t+='<line x1="170" y1="'+y+'" x2="'+(i%10===0?154:(i%5===0?160:165))+'" y2="'+y+'" stroke="'+INK+'" stroke-width="'+(i%10===0?2:1)+'"/>'+(i%10===0?'<text x="148" y="'+(+y+5).toFixed(1)+'" text-anchor="end" font-size="14" font-weight="700" fill="'+INK+'">'+i+'</text>':'') } return t }
  function tag(c,cx,cy,x1,y1,x2,y2){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+INK+'" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="15" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/><text x="'+cx+'" y="'+(cy+6)+'" text-anchor="middle" font-size="18" font-weight="800" fill="'+INK+'">'+c+'</text>' }
  /* the titration rig (stand, burette A, conical flask B, pipette C, indicator bottle D): same geometry as the lesson's own drawing (part_d.js, titrSVG) */
  var SVG='<svg viewBox="0 0 460 460" width="100%" style="max-height:62mm" aria-hidden="true">'+
    '<rect x="24" y="446" width="270" height="10" rx="4" fill="'+ST+'"/><rect x="44" y="34" width="10" height="414" rx="3" fill="'+ST+'"/><rect x="52" y="112" width="124" height="8" rx="3" fill="'+ST+'"/>'+
    '<rect x="170" y="40" width="40" height="262" rx="6" fill="'+GL+'" stroke="'+INK+'" stroke-width="3.2"/>'+ticks()+
    '<path d="M170 296V304L186 318H194L210 304V296" fill="'+GL+'" stroke="'+INK+'" stroke-width="3.2" stroke-linejoin="round"/>'+
    '<rect x="186" y="314" width="8" height="26" fill="'+ST+'"/><rect x="156" y="322" width="68" height="9" rx="4" fill="#fff" stroke="'+INK+'" stroke-width="2.2"/><path d="M186 340L190 362L194 340Z" fill="'+ST+'"/>'+
    '<path d="M168 384H212V404L262 440Q266 446 258 446H122Q114 446 118 440L168 404Z" fill="'+GL+'" stroke="'+INK+'" stroke-width="3.2" stroke-linejoin="round"/>'+
    '<ellipse cx="356" cy="146" rx="19" ry="28" fill="'+GL+'" stroke="'+INK+'" stroke-width="3"/><rect x="351" y="172" width="10" height="180" fill="'+GL+'" stroke="'+INK+'" stroke-width="3"/><line x1="346" y1="222" x2="366" y2="222" stroke="'+INK+'" stroke-width="3"/><path d="M351 352L356 376L361 352Z" fill="'+ST+'"/>'+
    '<rect x="384" y="424" width="40" height="30" rx="6" fill="'+GL+'" stroke="'+INK+'" stroke-width="3"/><rect x="396" y="404" width="16" height="20" rx="3" fill="'+ST+'" stroke="'+INK+'" stroke-width="2"/>'+
    tag('A',262,128,247,128,212,128)+tag('B',300,418,285,424,258,430)+tag('C',432,128,417,132,378,142)+tag('D',404,372,404,387,404,403)+'</svg>';

  /* a writing line; the teacher's copy writes the answer on it (green) */
  function ln(T,txt){ return '<div class="pr-ln'+(T&&txt?' kl':'')+'">'+(T&&txt?'<span class="pr-key">'+txt+'</span>':'')+'</div>' }
  function lines(T,arr,n){ var h='',i; for(i=0;i<n;i++) h+=ln(T,arr&&arr[i]); return h }
  function fl(t){ return '<div class="pr-fl">'+t+'</div>' }
  function key(T,txt){ return T?'<span class="pr-key">'+txt+'</span>':'' }
  function inl(T,txt){ return '<span class="pr-f">'+key(T,txt)+'</span>' }   /* an inline blank */
  function head(T,t1,t2){
    return '<div class="pr-top"><div><div class="pr-t1">'+t1+'</div><div class="pr-t2">'+t2+'</div></div>'+
      '<div class="pr-meta">الصف العاشر · الكيمياء<br>الوحدة '+L('3')+': الكيمياء الكمية<br>الدرس '+L('3-5')+': حسابات تتضمن محاليل متفاعلة</div></div>'+
      (T?'<div class="pr-badge">نسخة المعلم: الإجابات النموذجية بالأخضر</div>':'');
  }
  function fields(){ return '<div class="pr-fields"><span>الاسم: </span><span class="s">الصف / الشعبة: </span><span class="s">التاريخ: </span><span class="s">الدرجة: &nbsp;&nbsp;&nbsp;&nbsp;/</span></div>' }
  function h2(t){ return '<h4 class="pr-h">'+t+'</h4>' }
  function q(n,t){ return '<div class="pr-q"><i>'+n+'</i><span>'+t+'</span></div>' }
  var EQ='NaOH(aq) + HCl(aq) → NaCl(aq) + H<sub>2</sub>O(l)';
  var EQW='هيدروكسيد الصوديوم + حمض الهيدروكلوريك ← كلوريد الصوديوم + ماء';
  var APP=['سحّاحة ('+L('50 mL')+')','ماصّة ('+L('25 mL')+')','قمع ترشيح صغير','دوارق مخروطية ('+L('250 mL')+')','لوحة خزفية بيضاء','حامل','ماء مقطّر','ماصّة قطّارة',
    'محلول حمض الهيدروكلوريك المخفّف '+L('HCl')+' (تركيزه غير معروف)','محلول هيدروكسيد الصوديوم '+L('NaOH')+' (تركيزه '+L('0.1 mol/L')+')','كاشف الميثيل البرتقالي'];
  var SAFE=['ارتدِ نظارة واقية ومعطف المختبر، وقفازين واقيين عند الضرورة.','المحلولان (الحمض والقاعدة) مهيِّجان للجلد: تعامل معهما بحذر، واغسل يديك بعد انتهاء التجربة.','تعامل مع الأدوات الزجاجية بعناية.','لا تشفط المحاليل بالماصّة بالفم أبداً؛ استخدم ماصّة مزوّدة بمنفاخ.','امسح أي انسكاب فوراً.'];
  var STEPS=['اغسل الماصّة والسحّاحة، ثم ثبّت السحّاحة في الحامل.',
    'استعمل القمع الصغير لتملأ السحّاحة بمحلول حمض '+L('HCl')+'، وأزل فقاعات الهواء، ثم سجّل القراءة الابتدائية عند أسفل السطح الهلالي للسائل (وعينك في مستواه).',
    'انقل بالماصّة '+L('25 mL')+' من محلول '+L('NaOH')+' ('+L('0.1 mol/L')+') إلى دورق مخروطي، وأضف إليه بضع قطرات من الميثيل البرتقالي بالماصّة القطّارة.',
    'ضع الدورق تحت السحّاحة فوق اللوحة الخزفية البيضاء.',
    'أضف الحمض من السحّاحة بالتنقيط (قطرةً قطرةً عند اقتراب نقطة النهاية) مع تحريك الدورق دائرياً برفق، حتى يتغيّر لون الكاشف من الأصفر إلى البرتقالي: هذه نقطة النهاية.',
    'سجّل القراءة النهائية، واحسب حجم الحمض المستهلك = القراءة النهائية − القراءة الابتدائية.',
    'نظّف الدورق والمعدّات، وكرّر المعايرة حتى تحصل على نتيجتين متقاربتين (الفرق بينهما لا يزيد على '+L('0.1 mL')+')، ثم احسب متوسطهما.'];
  var NAMES=['السحّاحة','الدورق المخروطي','الماصّة','قارورة الكاشف (الميثيل البرتقالي)'];
  function nm(T){ return ['A','B','C','D'].map(function(c,i){ return '<div class="pr-nm"><b>'+c+'</b><span>'+key(T,NAMES[i])+'</span></div>' }).join('') }
  function steps(T){ return STEPS.map(function(s,i){ return ln(T,L(String(i+1))+'. '+s) }).join('') }

  /* ===== A: the performing sheet ===== */
  function sheetA(T){
    var p1=head(T,'النشاط العملي '+L('3-4')+': المعايرة','تحديد تركيز محلول حمض الهيدروكلوريك '+L('HCl')+' بالمعايرة')+fields()+
      h2('المطلوب')+'<div class="pr-aim">تحديد تركيز محلول حمض الهيدروكلوريك '+L('HCl')+' (غير معروف التركيز) بمعايرته بمحلول هيدروكسيد الصوديوم '+L('NaOH')+' تركيزه '+L('0.1 mol/L')+'.<div class="pr-eq">'+EQ+'</div></div>'+
      '<div class="pr-two"><div class="pr-a">'+h2('الأدوات والمواد')+'<ul class="pr-ap">'+APP.map(function(a){ return '<li>'+a+'</li>' }).join('')+'</ul></div>'+
      '<div class="pr-b"><div class="pr-fig">'+SVG+'<div class="pr-cap">جهاز المعايرة</div></div>'+nm(T)+'</div></div>'+
      h2('احتياطات الأمن والسلامة')+'<ul class="pr-sf">'+SAFE.map(function(a){ return '<li>'+a+'</li>' }).join('')+'</ul>'+
      h2('الخطوات')+'<ol class="pr-st">'+STEPS.map(function(a){ return '<li><span>'+a+'</span></li>' }).join('')+'</ol>';
    var p2=head(T,'النتائج والتحليل','النشاط العملي '+L('3-4')+': معايرة '+L('HCl')+' بمحلول '+L('NaOH'))+
      h2('الملاحظات')+'<div class="pr-row"><span>لون الكاشف في الدورق قبل إضافة الحمض:</span>'+inl(T,'أصفر')+'<span>وعند نقطة النهاية:</span>'+inl(T,'برتقالي')+'</div>'+
      h2('جدول النتائج')+'<table class="pr-rs"><thead><tr><th>المعايرة</th><th>القراءة الابتدائية للسحّاحة ('+L('mL')+')</th><th>القراءة النهائية للسحّاحة ('+L('mL')+')</th><th>حجم '+L('HCl')+' المستهلك ('+L('mL')+')</th></tr></thead><tbody>'+
        [1,2,3].map(function(n){ return '<tr><td class="l">'+n+'</td><td></td><td></td><td></td></tr>' }).join('')+'</tbody></table>'+
      (T?'<div class="pr-note"><span class="pr-key">تُسجَّل قراءات الطالب نفسه: الحجم المستهلك = القراءة النهائية − الابتدائية، ويُقبل أخذ متوسط نتيجتين متقاربتين (الفرق ≤ '+L('0.1 mL')+').</span></div>':'')+
      '<div class="pr-row"><span>النتيجتان المتقاربتان (الفرق ≤ '+L('0.1 mL')+'):</span><span class="pr-f sm"></span>'+L('mL')+'<span>و</span><span class="pr-f sm"></span>'+L('mL')+'</div>'+
      '<div class="pr-row"><span>متوسط حجم '+L('HCl')+' المستهلك =</span><span class="pr-f sm"></span>'+L('mL')+'</div>'+
      h2('الأسئلة')+q(1,'اكتب المعادلة اللفظية والمعادلة الكيميائية الرمزية الموزونة للتفاعُل.')+
      '<div class="pr-row"><span>المعادلة اللفظية:</span>'+inl(T,EQW)+'</div><div class="pr-row"><span>المعادلة الرمزية الموزونة:</span><span class="pr-f">'+(T?'<span class="pr-key pr-ltr">'+EQ+'</span>':'')+'</span></div>'+
      q(2,'احسب القيمة الدقيقة للتركيز المولي بالـ '+L('mol/L')+' للحمض الذي استخدمته.')+
      '<div class="pr-work">'+(T?'<div class="pr-key">'+fl('n(NaOH) = C × V = 0.1 × 0.025 = 0.0025 mol')+fl('n(HCl) = n(NaOH) = 0.0025 mol')+'<div>(النسبة المولية '+L('1 : 1')+')</div>'+fl('C(HCl) = n ÷ V = 0.0025 ÷ (V ÷ 1000)')+'<div>حيث '+L('V')+' = متوسط حجم '+L('HCl')+' بالـ '+L('mL')+' (يُقسم على '+L('1000')+' للتحويل إلى '+L('L')+'). تُعوَّض قراءات الطالب نفسه فتختلف النتيجة بحسب الحمض المحضَّر، ويُصحَّح الحل بالقانون والتعويض والوحدة.</div></div>':'الحل: اكتب القانون المستخدم، والتعويض، والناتج مع الوحدة.')+'</div>'+
      '<div class="pr-ans"><span>تركيز '+L('HCl')+' =</span><span class="pr-f">'+key(T,'حسب قراءات الطالب')+'</span>'+L('mol/L')+'</div>';
    return '<div class="pr-pg">'+p1+'</div><div class="pr-pg">'+p2+'</div>';
  }

  /* ===== B: the practical exam ===== */
  function sheetB(T){
    var p1=head(T,'النشاط العملي '+L('3-4')+': المعايرة (اختبار عملي)','تحديد تركيز محلول حمض الهيدروكلوريك '+L('HCl')+' بالمعايرة')+fields()+
      h2('المطلوب')+'<div class="pr-aim">تحديد تركيز محلول حمض الهيدروكلوريك '+L('HCl')+' (غير معروف التركيز) بمعايرته بمحلول هيدروكسيد الصوديوم '+L('NaOH')+' تركيزه '+L('0.1 mol/L')+'.</div>'+
      '<div class="pr-two"><div class="pr-a">'+h2('اكتب الأدوات والمواد')+lines(T,APP,11)+'</div>'+
      '<div class="pr-b"><div class="pr-fig">'+SVG+'<div class="pr-cap">سمِّ الأجزاء: '+L('A')+' – '+L('D')+'</div></div>'+nm(T)+'</div></div>'+
      h2('اكتب احتياطات الأمن والسلامة')+lines(T,SAFE,5)+
      h2('اكتب خطوات تنفيذ التجربة')+(T?steps(T):lines(false,null,11));
    var rows=[[1,'0.0','25.6','25.6'],[2,'0.4','25.2','24.8'],[3,'0.2','25.1','24.9']];
    var p2=head(T,'النتائج والتحليل','النشاط العملي '+L('3-4')+': معايرة '+L('HCl')+' بمحلول '+L('NaOH'))+
      h2('نتائج الاستقصاء (معطاة)')+
      '<div class="pr-giv">في الدورق المخروطي '+L('25 mL')+' من محلول '+L('NaOH')+' تركيزه '+L('0.100 mol/L')+' مع الميثيل البرتقالي (لونه أصفر)، وفي السحّاحة محلول '+L('HCl')+' غير معروف التركيز. تغيّر لون الكاشف إلى البرتقالي عند نقطة النهاية. وهذه قراءات السحّاحة في ثلاث معايرات:</div>'+
      '<table class="pr-rs"><thead><tr><th>المعايرة</th><th>القراءة الابتدائية ('+L('mL')+')</th><th>القراءة النهائية ('+L('mL')+')</th><th>حجم '+L('HCl')+' المستهلك ('+L('mL')+')</th></tr></thead><tbody>'+
        rows.map(function(r){ return '<tr><td class="l">'+r[0]+'</td><td>'+L(r[1])+'</td><td>'+L(r[2])+'</td><td>'+(T?'<span class="pr-key">'+L(r[3])+'</span>':'')+'</td></tr>' }).join('')+'</tbody></table>'+
      h2('الأسئلة')+
      q(1,'اكتب المعادلة اللفظية والمعادلة الكيميائية الرمزية الموزونة للتفاعُل.')+
      '<div class="pr-row"><span>المعادلة اللفظية:</span>'+inl(T,EQW)+'</div><div class="pr-row"><span>المعادلة الرمزية الموزونة:</span><span class="pr-f">'+(T?'<span class="pr-key pr-ltr">'+EQ+'</span>':'')+'</span></div>'+
      q(2,'احسب حجم '+L('HCl')+' المستهلك في كل معايرة وأكمل الجدول، ثم حدّد المعايرتين المتقاربتين (الفرق لا يزيد على '+L('0.1 mL')+') واحسب متوسط حجم '+L('HCl')+'.')+
      '<div class="pr-row"><span>المعايرتان المتقاربتان: رقم</span>'+inl(T,'2')+'<span>و رقم</span>'+inl(T,'3')+'<span>، متوسط الحجم =</span>'+inl(T,L('24.85'))+L('mL')+'</div>'+(T?'<div class="pr-note"><span class="pr-key">'+L('(24.8 + 24.9) ÷ 2 = 24.85 mL')+' (المعايرة 1 تُستبعد: بعيدة عن الباقيتين)</span></div>':'')+
      q(3,'احسب التركيز المولي لمحلول حمض '+L('HCl')+' بالـ '+L('mol/L')+'.')+
      '<div class="pr-work sm">'+(T?'<div class="pr-key">'+fl('n(NaOH) = C × V = 0.100 × 0.0250 = 0.00250 mol')+fl('n(HCl) = n(NaOH) = 0.00250 mol')+'<div>(النسبة المولية '+L('1 : 1')+')</div>'+fl('C(HCl) = n ÷ V = 0.00250 ÷ 0.02485 = 0.1006 ≈ 0.101 mol/L')+'</div>':'الحل: اكتب القانون المستخدم، والتعويض، والناتج مع الوحدة.')+'</div>'+
      '<div class="pr-ans"><span>تركيز '+L('HCl')+' =</span><span class="pr-f">'+key(T,L('0.101'))+'</span>'+L('mol/L')+'</div>'+
      q(4,'ما فائدة إضافة الميثيل البرتقالي في المعايرة؟')+lines(T,['يُبيِّن نقطة نهاية المعايرة بتغيّر لونه (من الأصفر إلى البرتقالي).'],2)+
      q(5,'لماذا نكرّر المعايرة ونأخذ المتوسط؟')+lines(T,['لتقليل الأخطاء العشوائية وزيادة دقة النتيجة، فنأخذ متوسط نتيجتين متقاربتين.'],2);
    return '<div class="pr-pg">'+p1+'</div><div class="pr-pg">'+p2+'</div>';
  }
  return [
    {id:'prac34a', title:'النشاط العملي ٣-٤: ورقة التنفيذ (التجربة والنتائج)', s:sheetA(false), t:sheetA(true)},
    {id:'prac34b', title:'النشاط العملي ٣-٤: اختبار عملي (الأدوات والخطوات يكتبها الطالب، والنتائج معطاة)', s:sheetB(false), t:sheetB(true)}
  ];
})();
