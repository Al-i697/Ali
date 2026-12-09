/* ---------- Printable practical sheets for activity 3-4 (titration of hydrochloric acid with sodium hydroxide), teacher's request, December 2026.
   Not slides: they are listed by u4/worksheet.js (the «النشاط العملي» group of «أوراق الطلاب للطباعة») through  var WSEXTRA  and printed as A4 pages, student's copy and teacher's copy (answers in green).
   Built with the shared helpers of u4/pracsheet.js (PRAC.kit; lesson 3-5 is built with prac=True). Two sheets:
     prac34a  ورقة التنفيذ: everything is written for the student (about the activity, apparatus, safety, steps); the student labels the apparatus, records his own readings and answers the book's two questions.
     prac34b  الاختبار العملي: like a practical exam. The student writes the apparatus, the safety precautions and the steps himself; the readings are given and he answers from them.
   Wording: the activity text, the apparatus, the safety points, the 14 steps, the captions of the figure and the two questions are the student book's own (unit 3, p74-75); the answers are the teacher's guide's (p62-63).
   The guide prints the equation with 2HCl: that is a misprint (the book's own equation, p72, and the 1:1 ratio are used here).
   The book's figure (four drawings a-d) is redrawn here (not copied); the student names the parts A-D.
   Added by this sheet, not in the book: questions 4 and 5 of the exam sheet (the purpose of the indicator, why the titration is repeated), and the given readings of the exam sheet, which are invented (not measured):
   25.6 mL (rough run), 24.8 mL and 24.9 mL -> mean 24.85 mL -> C(HCl) = 0.1 x 25.0 / 24.85 = 0.1006 mol/L.
   Styles: _core/u4/pracsheet.css. ---------- */
var WSEXTRA=(function(){
  var K=PRAC.kit({unit:'3',unitName:'الكيمياء الكمية',lesson:'3-5',lessonName:'حسابات تتضمن محاليل متفاعلة'});
  var L=K.L, INK=PRAC.INK, GL=PRAC.GL, ST=PRAC.ST, key=K.key;
  var T0='النشاط العملي '+L('3-4'), TT='تحديد تركيز محلول من حمض الهيدروكلوريك', T1=T0+': '+TT;

  /* ---- the printed text of the book (student book p74-75) ---- */
  var INTRO='تتمّ في هذا النشاط مُعايَرة قياسية لمحلول من حمض الهيدروكلوريك، تركيزه مجهول، بمحلول من هيدروكسيد الصوديوم تركيزه معلوم. ويتمّ ذلك باستخدام طريقة المُعايَرة.';
  var APP=['سحاحة ('+L('50 mL')+')','ماصّة ('+L('25 mL')+')','قمع ترشيح صغير','دوارق مخروطية ('+L('250 mL')+')','لوحة خزفية بيضاء','حامل سحاحة معدني وملقط','عبوة غسيل تحتوي على ماء مُقطَّر','ماصّة قطّارة',
    'حمض هيدروكلوريك مُخفَّف (بتركيز '+L('0.1 mol/L')+')','محلول هيدروكسيد الصوديوم (بتركيز '+L('0.1 mol/L')+')','كاشف الميثيل البرتقالي'];
  var SAFE=['ضع النظّارة الواقية لحماية عينَيك.','ارتدِ معطف المُختبَر.','البسِ القُفّازَين الواقيَين عند الضرورة، أثناء إجراء هذه التجربة.','اغسل يدَيك بعد انتهاء التجربة.',
    'يعدُّ محلول حمض الهيدروكلوريك المُخفَّف ومحلول هيدروكسيد الصوديوم من المواد التي تُسبِّب تهيُّجًا للجلد عند استخدامهما.','امسح أي انسكابات عند انتهاء التجربة.'];
  var STEPS=['اغسل السحاحة بقليل من الحمض.',
    'املأ السحاحة بالحمض مستخدمًا القمع الصغير كما هو موضّح في الرسم التخطيطي (أ)، وتأكّد من إزالة القمع بعد التعبئة.',
    'أزل فقّاعات الهواء من نافث السحاحة عن طريق فتح الصنبور، للسماح للقليل من الحمض بالنفاذ إلى وعاء المخلّفات.',
    'سجّل القراءة الابتدائية للسحاحة، وأنشئ جدول نتائج مناسبًا لنتائج المعايرة، التي تُظهر الكمّيات الابتدائية والنهائية المضافة من الحمض، مع ترك خانات للتكرار.',
    'اغسل الماصّة بكمّية قليلة من محلول هيدروكسيد الصوديوم.',
    'استخدم الماصّة القطّارة، لسحب '+L('25.0 mL')+' من هيدروكسيد الصوديوم وضعها في الدورق المخروطي، كما يظهر في الرسم (ب).',
    'أضف خمس قطرات من كاشف الميثيل البرتقالي إلى المحلول الموجود في الدورق المخروطي، كما هو مبيّن في الرسم (ج). لاحظ لون المحلول.',
    'حضّر الجهاز كما هو موضّح في الرسم التخطيطي (د)، وتأكّد من أن طرف السحاحة موضوع داخل عنق الدورق المخروطي. ثم أضف الحمض من السحاحة. ينبغي أن تتمّ إضافة الحمض بكمّيات تتناقص تدريجيًّا.',
    'حرّك دائريًّا وبانتظام، دون تطايُر رذاذ (رش)، محتويات الدورق المخروطي خلال إضافة الحمض. إذا علقت بعض قطرات من المحلول على جوانب الدورق المخروطي، ادفعها نحو داخل الدورق بقليل من الماء المُقطَّر من عبوة الغسيل.',
    'تابع إضافة الحمض إلى أن يتغيّر لون المحلول بشكل واضح وحادّ من الأصفر إلى الوردي، وبشكل مثالي. يحدث هذا التغيُّر في اللون بإضافة <b>قطرة واحدة</b> فقط.',
    'سجّل القراءة النهائية للسحاحة وحجم الحمض المستخدَم.',
    'كرِّر الخطوات السابقة باستخدام عيّنات جديدة من '+L('25.0 mL')+' من محلول هيدروكسيد الصوديوم حتى تحصل على حجمَين متطابقَين من الحمض، بفرق لا يتجاوز '+L('0.10 mL')+'.',
    'سجّل بياناتك مباشرة في جدولك مع تقدُّمك تدريجيًّا في تنفيذ التجربة.',
    'استخدم على الأقلّ <b>قيمتَين</b> متناسقتَين لحساب متوسّط حجم الحمض اللازم للمعايرة. لا تستخدم قيمة المُعايَرة الابتدائية العشوائية.'];
  var CAPS=['إضافة حمض الهيدروكلوريك إلى السحاحة','إضافة الكمّية المُحدّدة من محلول هيدروكسيد الصوديوم إلى الدورق المخروطي باستخدام ماصّة','إضافة بضع قطرات من الكاشف إلى محلول هيدروكسيد الصوديوم','إضافة الحمض إلى المادة القلوية في الدورق المخروطي حتى يتغيّر لون المحلول'];
  var Q1='اكتب المعادلة اللفظية والمعادلة الكيميائية الرمزية الموزونة للتفاعُل.';
  var Q2='احسب القيمة الدقيقة للتركيز المولي بالـ '+L('mol/L')+' للحمض الذي استخدمته.';

  /* ---- the teacher's guide's answers (p62-63) and notes ---- */
  var EQ=L('NaOH(aq) + HCl(aq) → NaCl(aq) + H<sub>2</sub>O(l)');
  var EQW='هيدروكسيد الصوديوم + حمض الهيدروكلوريك ← كلوريد الصوديوم + ماء';
  var AF='التركيز المولي لحمض الهيدروكلوريك ('+L('mol/L')+') = التركيز المولي لهيدروكسيد الصوديوم ('+L('mol/L')+') × '+L('0.025 L')+' / متوسّط المعيار الحجمي لحمض الهيدروكلوريك ('+L('L')+')';
  var TN1='يجب توضيح كيفية استخدام الأدوات والأجهزة المُتنوِّعة للطلاب قبل استخدامها، والتشديد على ضرورة التعامُل مع المعدّات الزجاجية بعناية. يجب شرح الجوانب المختلفة للطريقة، كتنظيف الأجهزة والمعدّات، وأهمية إزالة فقّاعات الهواء، وأخذ القراءات عند أسفل السطح «الهلالي» للسائل، والخلط والغسل باستخدام القطرات، وعند البدء بالمعايرة يُضاف المحلول من السحاحة بالتنقيط.';
  var TN2='توضّح هذه التجربة أهمّية المُعايَرة كطريقة تحليل للمحاليل المجهولة.';
  var NAMES=['السحّاحة','الماصّة','الدورق المخروطي','الماصّة القطّارة'];

  /* ---- the figure: the book's four drawings (a-d), redrawn; tags A-D are for the student to name ---- */
  var LIQ='#e3eef5', YEL='#f2dc3d';
  function flask(y0,liq){   /* conical flask, neck centred at x=100, neck top at y0, 92 high */
    var q=function(n){ return (y0+n) };
    return '<path d="M73.6 '+q(58)+'H126.4L142 '+q(84)+'Q146 '+q(92)+' 136 '+q(92)+'H64Q54 '+q(92)+' 58 '+q(84)+'Z" fill="'+liq+'"/>'+
      '<path d="M88 '+y0+'V'+q(34)+'L58 '+q(84)+'Q54 '+q(92)+' 64 '+q(92)+'H136Q146 '+q(92)+' 142 '+q(84)+'L112 '+q(34)+'V'+y0+'" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function burette(y1,y2){   /* centred at x=100: graduated tube, tap with handle, tip */
    var t='',y;
    for(y=y1+8;y<y2-4;y+=8) t+='<line x1="92" y1="'+y+'" x2="'+(((y-y1)%16===8)?100:97)+'" y2="'+y+'" stroke="'+INK+'" stroke-width="1.4"/>';
    return '<rect x="92" y="'+y1+'" width="16" height="'+(y2-y1)+'" rx="2" fill="'+GL+'" stroke="'+INK+'" stroke-width="2.6"/>'+t+
      '<rect x="95" y="'+y2+'" width="10" height="10" fill="'+ST+'"/><rect x="84" y="'+(y2+3)+'" width="32" height="5" rx="2.5" fill="#fff" stroke="'+INK+'" stroke-width="2"/>'+
      '<path d="M96 '+(y2+10)+'L100 '+(y2+26)+'L104 '+(y2+10)+'Z" fill="'+ST+'"/>';
  }
  function pa(){   /* (a) acid poured through a small funnel into the burette */
    return '<svg viewBox="0 0 200 220" width="100%" aria-hidden="true">'+burette(54,150)+
      '<path d="M66 26H134L106 54H94Z" fill="'+GL+'" stroke="'+INK+'" stroke-width="2.8" stroke-linejoin="round"/>'+
      '<g transform="rotate(-48 46 38)"><path d="M26 12V58H66V12" fill="'+LIQ+'" stroke="'+INK+'" stroke-width="2.8" stroke-linecap="round"/><rect x="28" y="30" width="36" height="27" fill="#cfe2ee"/></g>'+
      '<path d="M66 44Q86 46 94 36" fill="none" stroke="#9bc4dc" stroke-width="3.4" stroke-linecap="round"/>'+
      PRAC.tag('A',166,104,151,104,110,104)+'</svg>';
  }
  function pb(){   /* (b) pipette delivering the measured sodium hydroxide into the conical flask */
    return '<svg viewBox="0 0 200 220" width="100%" aria-hidden="true">'+flask(118,LIQ)+
      '<ellipse cx="100" cy="36" rx="11" ry="17" fill="'+GL+'" stroke="'+INK+'" stroke-width="2.6"/><rect x="96.5" y="52" width="7" height="100" fill="'+GL+'" stroke="'+INK+'" stroke-width="2.6"/><path d="M96.5 152L100 172L103.5 152Z" fill="'+GL+'" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/>'+
      PRAC.tag('B',162,64,147,66,106,66)+PRAC.tag('C',172,176,157,176,133,176)+'</svg>';
  }
  function pc(){   /* (c) a few drops of the indicator from a dropper pipette into the flask */
    return '<svg viewBox="0 0 200 220" width="100%" aria-hidden="true">'+flask(118,YEL)+
      '<ellipse cx="100" cy="34" rx="13" ry="20" fill="#4a3a30"/><rect x="93" y="52" width="14" height="9" rx="2" fill="'+ST+'"/><rect x="96.5" y="61" width="7" height="62" fill="'+GL+'" stroke="'+INK+'" stroke-width="2.6"/><path d="M96.5 123L100 142L103.5 123Z" fill="'+GL+'" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="100" cy="156" rx="3.2" ry="4.4" fill="#d9a21b"/>'+
      PRAC.tag('D',162,86,147,88,108,88)+'</svg>';
  }
  function pd(){   /* (d) the apparatus: stand and clamp, burette over the flask, white tile */
    return '<svg viewBox="0 0 200 220" width="100%" aria-hidden="true">'+
      '<rect x="6" y="208" width="64" height="9" rx="3" fill="'+ST+'"/><rect x="32" y="12" width="9" height="204" rx="3" fill="'+ST+'"/><rect x="40" y="46" width="54" height="7" rx="3" fill="'+ST+'"/>'+
      flask(108,YEL)+burette(20,96)+
      '<rect x="48" y="200" width="104" height="8" rx="2" fill="#fff" stroke="'+INK+'" stroke-width="2"/></svg>';
  }
  var LET=['أ','ب','ج','د'];
  function panels(caps){
    var P=[pa(),pb(),pc(),pd()];
    return '<div style="display:grid; grid-template-columns:repeat(4,1fr); gap:2mm; margin-top:1mm">'+P.map(function(s,i){
      return '<div style="border:1.5px solid #b9c4cb; border-radius:8px; padding:1mm 1.5mm 1.5mm; text-align:center"><div style="text-align:start; font-weight:800; font-size:10pt; line-height:1.2">('+LET[i]+')</div>'+s+
        (caps?'<div style="font-size:8.5pt; line-height:1.3; font-weight:600; margin-top:.5mm; min-height:14mm">'+CAPS[i]+'</div>':'')+'</div>' }).join('')+'</div>';
  }
  function naming(T){ return '<div style="display:grid; grid-template-columns:1fr 1fr; gap:0 6mm">'+NAMES.map(function(n,i){ return K.nm(T,['ABCD'[i]],[n]) }).join('')+'</div>' }

  /* ===== A: the performing sheet ===== */
  function sheetA(T){
    var p1=K.head(T,T0,TT)+K.fields()+
      K.h2('عن النشاط')+K.aim(INTRO)+
      K.two(K.h2('المواد والأدوات والأجهزة')+K.ul('pr-ap',APP),K.h2('سمِّ الأجزاء '+L('A')+' – '+L('D')+' في الرسم')+K.nm(T,['A','B','C','D'],NAMES),64)+
      K.h2('الرسم التخطيطي')+panels(true)+
      K.h2('احتياطات الأمن والسلامة')+K.ul('pr-sf',SAFE);
    var p2=K.head(T,'الطريقة','النشاط العملي '+L('3-4')+': '+TT)+
      K.h2('الطريقة')+K.ol(STEPS)+
      K.h2('الملاحظات')+K.row('<span>لون المحلول في الدورق بعد إضافة الكاشف (الخطوة '+L('7')+'):</span>',K.inl(T,'أصفر'))+K.row('<span>لون المحلول عند نقطة النهاية (الخطوة '+L('10')+'):</span>',K.inl(T,'وردي'))+
      K.h2('جدول النتائج')+
      K.tbl(T,['المعايرة','القراءة الابتدائية للسحاحة ('+L('mL')+')','القراءة النهائية للسحاحة ('+L('mL')+')','حجم الحمض المستخدَم ('+L('mL')+')'],
        [['1 (أوّلية)',{},{},{}],['2',{},{},{}],['3',{},{},{}],['4',{},{},{}]])+
      K.row('<span>القيمتان المتناسقتان:</span>','<span class="pr-f sm"></span>'+L('mL'),'<span>و</span>','<span class="pr-f sm"></span>'+L('mL'),'<span>، متوسّط الحجم =</span>','<span class="pr-f sm"></span>'+L('mL'));
    var p3=K.head(T,'الأسئلة','النشاط العملي '+L('3-4')+': '+TT)+
      K.h2('أسئلة')+
      K.q(1,Q1)+
      K.row('<span>المعادلة اللفظية:</span>',K.inl(T,EQW))+K.row('<span>المعادلة الرمزية الموزونة:</span>','<span class="pr-f">'+(T?'<span class="pr-key pr-ltr">'+EQ+'</span>':'')+'</span>')+
      K.q(2,Q2)+
      K.work(T,K.fl(AF)+K.fl(L('C(HCl) = (0.1 × 0.025) / V(HCl)'))+'<div>حيث '+L('V')+' = متوسّط حجم '+L('HCl')+' بالـ '+L('L')+' (قراءاتك أنت مقسومة على '+L('1000')+'). تُعوَّض قراءات الطالب نفسه فتختلف النتيجة بحسب الحمض المحضَّر؛ وتُقبل النتيجة المقرّبة تقريبًا معقولًا، ويُصحَّح الحل بالقانون والتعويض والوحدة.</div>','','الحل: اكتب القانون المستخدم، والتعويض، والناتج مع الوحدة.')+
      K.ans(T,'تركيز '+L('HCl')+' =','حسب قراءات الطالب',L('mol/L'))+
      K.note(T,'يسجّل الطالب قراءاته هو في جدول النتائج: الحجم المستخدَم = القراءة النهائية − الابتدائية. لا تُستخدم المعايرة الأولى العشوائية في المتوسط، ويؤخذ متوسط قيمتَين متناسقتَين على الأقل (فرقهما لا يتجاوز '+L('0.10 mL')+').')+
      K.tnote(T,'<b>ملاحظات دليل المعلم:</b> '+TN1+'<br>'+TN2);
    return K.pg(p1)+K.pg(p2)+K.pg(p3);
  }

  /* ===== B: the practical exam ===== */
  function sheetB(T){
    var p1=K.head(T,T0+' (اختبار عملي)',TT)+K.fields()+
      K.h2('عن النشاط')+K.aim(INTRO)+
      K.h2('اكتب المواد والأدوات والأجهزة')+K.lines(T,APP,11)+
      K.h2('الرسم التخطيطي: سمِّ الأجزاء '+L('A')+' – '+L('D'))+panels(false)+naming(T)+
      K.h2('اكتب احتياطات الأمن والسلامة')+K.lines(T,SAFE,6);
    var p2=K.head(T,'الطريقة','النشاط العملي '+L('3-4')+': '+TT+' (اختبار عملي)')+
      K.h2('اكتب خطوات تنفيذ التجربة')+K.lines(T,STEPS,16);
    var rows=[['1 (أوّلية)',L('0.0'),L('25.6'),{k:L('25.6')}],['2',L('0.4'),L('25.2'),{k:L('24.8')}],['3',L('0.2'),L('25.1'),{k:L('24.9')}]];
    var p3=K.head(T,'النتائج والتحليل',T1)+
      K.h2('نتائج الاستقصاء (معطاة)')+
      K.given('في الدورق المخروطي '+L('25.0 mL')+' من محلول هيدروكسيد الصوديوم تركيزه '+L('0.1 mol/L')+' مع خمس قطرات من الميثيل البرتقالي (لونه أصفر)، وفي السحاحة محلول حمض الهيدروكلوريك المُخفَّف. تغيّر لون المحلول عند نقطة النهاية من الأصفر إلى الوردي. وهذه قراءات السحاحة في ثلاث معايرات (المعايرة الأولى عشوائية):')+
      K.tbl(T,['المعايرة','القراءة الابتدائية ('+L('mL')+')','القراءة النهائية ('+L('mL')+')','حجم الحمض المستخدَم ('+L('mL')+')'],rows)+
      K.h2('الأسئلة')+
      K.q(1,Q1)+
      K.row('<span>المعادلة اللفظية:</span>',K.inl(T,EQW))+K.row('<span>المعادلة الرمزية الموزونة:</span>','<span class="pr-f">'+(T?'<span class="pr-key pr-ltr">'+EQ+'</span>':'')+'</span>')+
      K.q(2,'احسب حجم الحمض المستخدَم في كل معايرة وأكمل الجدول، ثم حدّد القيمتَين المتناسقتَين (بفرق لا يتجاوز '+L('0.10 mL')+') واحسب متوسّط حجم الحمض.')+
      K.row('<span>القيمتان المتناسقتان: معايرة رقم</span>',K.inl(T,'2'),'<span>ومعايرة رقم</span>',K.inl(T,'3'))+K.row('<span>متوسّط حجم الحمض =</span>',K.inl(T,L('24.85')),L('mL'))+
      K.note(T,L('(24.8 + 24.9) ÷ 2 = 24.85 mL')+' (المعايرة 1 عشوائية فلا تُستخدَم، كما في الخطوة '+L('14')+')')+
      K.q(3,Q2)+
      K.work(T,K.fl(AF)+K.fl(L('n(NaOH) = C × V = 0.1 × 0.025 = 0.0025 mol'))+K.fl(L('n(HCl) = n(NaOH) = 0.0025 mol'))+'<div>(النسبة المولية '+L('1 : 1')+')</div>'+K.fl(L('C(HCl) = n ÷ V = 0.0025 ÷ 0.02485 = 0.1006 ≈ 0.101 mol/L')),'sm','الحل: اكتب القانون المستخدم، والتعويض، والناتج مع الوحدة.')+
      K.ans(T,'تركيز '+L('HCl')+' =',L('0.101'),L('mol/L'))+
      K.q(4,'ما فائدة إضافة الميثيل البرتقالي في المعايرة؟')+K.lines(T,['يُبيِّن نقطة نهاية المعايرة بتغيّر لونه (من الأصفر إلى الوردي).'],2)+
      K.q(5,'لماذا نكرّر المعايرة ونأخذ المتوسط؟')+K.lines(T,['لتقليل الأخطاء العشوائية وزيادة دقة النتيجة، فنأخذ متوسط قيمتَين متناسقتَين على الأقل.'],2);
    return K.pg(p1)+K.pg(p2)+K.pg(p3);
  }
  return [
    {id:'prac34a', title:'النشاط العملي ٣-٤: ورقة التنفيذ (التجربة والنتائج)', s:sheetA(false), t:sheetA(true)},
    {id:'prac34b', title:'النشاط العملي ٣-٤: اختبار عملي (الأدوات والخطوات يكتبها الطالب، والنتائج معطاة)', s:sheetB(false), t:sheetB(true)}
  ];
})();
