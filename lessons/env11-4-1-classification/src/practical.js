/* ---------- Printable practical sheets for practical investigation 4-1 «تصميم مفتاح تشعيب ثنائي» (designing a dichotomous key), teacher's request, December 2026.
   Not slides: they are listed by u4/worksheet.js (the «النشاط العملي» group of «أوراق الطلاب للطباعة») through  var WSEXTRA  and printed as A4 pages, student's copy and teacher's copy (answers in green).
   Built with the shared helpers of u4/pracsheet.js (PRAC.kit; this lesson is built with prac=True; grade and subject are passed to the kit). Two sheets:
     prace41a  ورقة التنفيذ: everything is written for the student (aims, introduction, materials, safety, the three questions before the investigation, the five steps, the figure, Table 4-6 and the questions after it);
               the student studies his own shells, designs his own key in Table 4-6 and answers the questions.
     prace41b  الاختبار العملي: like a practical exam. The student writes the materials, the safety precaution and the steps himself and names the parts of the shell in the figure; the observations are given
               (five species with their traits) and he builds the key from them in Table 4-6, then answers the questions after the investigation.
   Wording: the aims, the introduction, the materials, the safety point, the questions before the investigation (أ-ج), the five steps, the two «مهم» boxes, the figure's caption and labels, Table 4-6's frame and the
   questions 1-3 are the practical activity book's own (grade 11 environmental science, semester 1, pp. 154-156: «استقصاء عملي 4-1: تصميم مفتاح تشعيب ثنائي»).
   The book prints no model answers. The teacher's copy's answers are OURS (not from the book): the ideas on the lesson's slides inv1 / inv2 (part_f.js), the given species and the sample key below.
   The book's figure (4-5) is redrawn here (not copied). In the book, step 1 says «الشكل 4-1» while the printed figure is 4-5: kept as printed.
   Added by this sheet, not in the book: the exam sheet's given species and their traits (invented, not measured: five species of gastropods, أ-هـ, four traits) and the key built from them.
   Styles: _core/u4/pracsheet.css (the key table is styled inline here). ---------- */
var WSEXTRA=(function(){
  var K=PRAC.kit({grade:'الصف الحادي عشر',subject:'العلوم البيئية',unit:'4',unitName:'التصنيف',lesson:'4-1',lessonName:'تصنيف الكائنات الحية البحرية'});
  var L=K.L, INK=PRAC.INK, GL=PRAC.GL, key=K.key;
  var T0='استقصاء عملي '+L('4-1'), TT='تصميم مفتاح تشعيب ثنائي', T1=T0+': '+TT;

  /* ---- the printed text of the book (practical activity book pp. 154-156) ---- */
  var AIMS='جمع الملاحظات والقياسات والتقديرات وتسجيلها وتقديمها.';
  var INTRO='تتنوّع الكائنات الحية تنوّعًا مذهلاً، مع وجود تشابهات واختلافات عديدة بينها. قد يكون التصنيف مفيدًا لمساعدتنا في تحديد نوع بيولوجي غير مألوف عند إجراء عمل ميداني. يتضمن هذا النشاط تصميم مفتاح تشعيب ثنائي، وهو أداة تساعد في تحديد عيّنة من خلال سلسلة من الأسئلة التي تفصل الأنواع بحسب سماتها وخصائصها. على الرغم من أن هذا النشاط يصف رخويات بطنية القدم، إلا أنه يمكن إجراؤه لتعرّف أي مجموعة أخرى من الكائنات الحية، ويمكن إكماله في الميدان (حقل العمل) أو في الداخل (غرفة الصف أو المختبر).';
  var APP=['مجموعة أصداف لأنواع مختلفة من الرخويات بطنية القدم (على سبيل المثال، خمسة أنواع)','عدسة مكبّرة يدوية'];
  var SAFE=['لا توجد مخاطر مرتبطة بهذا الاستقصاء العملي.'];
  var PRE=[['أ','لماذا من المهم أن تكون المصطلحات العلمية المستخدمة للسمات والخصائص محددة بوضوح؟'],
    ['ب','لماذا تُعدّ الحجوم الفعلية للكائنات الحية وأطوالها غالبًا خيارات غير جيدة لمفاتيح التصنيف؟'],
    ['ج','كيف يمكنك اختبار مفتاحك للتحقق من أنه يعمل بشكل جيد ويؤدي الغرض؟']];
  var STEPS=['ادرس مجموعة الأصداف التي أُعطيت لك بدقة، باستخدام الشكل '+L('4-1')+' كدليل مرشد، محاولاً تحديد السمات التي يمكنك استخدامها لفصل الأصداف إلى مجموعات.',
    'اختر إحدى السمات والصفات الظاهرة في الشكل، ثم سجّلها في مفتاح تشعيب ثنائي (انظر الجدول '+L('4-6')+' لمعرفة كيفية تصميم هذا المفتاح). قسم المجموعة إلى قسمَين: مجموعة لها هذه السمة (نعم)، ومجموعة ليس لها هذه السمة (لا).',
    'كرّر هذه العملية بتحديد سمة لتقسيم كل مجموعة فرعية إلى أن يتم فصل كل نوع على حدة. وعندما تصل إلى هذه المرحلة حدد النوع في العمود الأخير عوضًا من تدوين السمة التالية للانتقال إليها.',
    'تبادل مفتاح التشعيب الثنائي الذي صممته ومجموعة الأصداف التي عملت عليها مع مجموعة أخرى. هل بإمكان أفراد هذه المجموعة استخدام مفتاحك لتحديد كل نوع على نحوٍ صحيح؟ إذا لم يكن كذلك، فحاول تحسين مفتاحك لجعله أسهل استخدامًا من قبل الآخرين.',
    'إحدى الطرائق البديلة لعرض المفتاح هي أن تقوم بإنشاء مخطط تدفق، مع طرح أسئلة في مربعات متبوعة بأسهم تشير إلى أزواج الأسئلة التي تلي، إلى أن يتم في النهاية تحديد كل نوع. أعد رسم مفتاحك باستخدام هذه الطريقة.'];
  var IMP1='حاول تقسيم المجموعة بالتساوي قدر الإمكان في كل مرة، بدلاً من انتقاء ميزات فريدة وفصل كل نوع على حدة.';
  var IMP2='لإكمال نسخة منقولة لهذا الجدول، اكتب السمة التي تستخدمها لفصل الكائنات إلى مجموعتَين في المربع / الصندوق الرئيسي. أكمل العمود الأخير لتوجيه الشخص الذي يستخدم المفتاح إلى السمة التي يجب عليه النظر إليها بعد ذلك. لاحظ أنه قد تم صنع ذلك في الجدول للسمة '+L('1')+'. عندما تفصل السمة نوعًا واحدًا، يجب أن يحدد العمود الأخير اسم هذا النوع.';
  var CAP='<b>الشكل '+L('4-5')+':</b> رسم تخطيطي مع المسميات لصدفة رخويّ بطنيّ القدم.';
  var TCAP='<b>الجدول '+L('4-6')+':</b> تصميم مفتاح تشعيبي ثنائي.';
  var AN1='التسمية الثنائية هي اتفاقية دولية لتسمية الأنواع. اقترح: لماذا من المهم أن يتم استخدام الأسماء العلمية (التسمية الثنائية) للأنواع في مفاتيح التصنيف المعدّة؟';
  var AN2='لقد استَخدمتَ في هذا النشاط مفاتيح تشعيب ثنائية لتصنيف أنواع مختلفة من الكائنات الحية. هل تعتقد أن هذه المفاتيح يمكن استخدامها لتصنيف الكائنات الحية على أي مستوى من مستويات التصنيف (أي لتحديد المملكة، والشعبة، والطائفة، والرتبة، إلخ...)؟';
  var AN3='باعتقادك، أي طريقة تعتمدها لإنشاء مفتاح تصنيفي أفضل للاستخدام؟ هل ستكون الطريقة التي اخترتها هي ذاتها المفضّلة لدى الجميع؟';

  /* ---- the teacher's copy: OUR ideas (the book prints no answers; they are the ideas of the lesson's slides inv1 / inv2) ---- */
  var A_PRE=['ليفهمها كل مستخدم للمفتاح بالمعنى نفسه فلا يخطئ في الاختيار، مثل «قمّة الصدفة» و«الشفة الخارجية».',
    'حجم الفرد يتغيّر مع العمر والبيئة، فقد يقع الصغير والكبير من النوع نفسه في فرعين مختلفين.',
    'نتبادل المفتاح والأصداف مع مجموعة أخرى لتحدّد الأنواع به، فإن أخطأت حسّنّاه.'];
  var A_AN=['التسمية الثنائية اتفاقية دولية، فيفهم الاسم الباحثون في كل اللغات ولا يلتبس نوع بآخر.',
    'نعم؛ فكل مستوى تصنيفي مجموعات تختلف في سمات يمكن فصلها بسلسلة أسئلة (نعم / لا)، مثل مفتاح يبدأ بالحيوان وغير الحيوان ثم الحبليات ثم الطائفة والرتبة.',
    'رأي شخصي: يُقبل ما يبرّره الطالب (الجدول مرتّب وسهل الكتابة، ومخطط التدفق أوضح بصريًّا)؛ وقد لا تكون الطريقة ذاتها مفضّلة لدى الجميع.'];
  var NOTE_A='لا يعطي كتاب النشاط إجابات نموذجية. الإجابات الخضراء أفكار مقترحة من إعدادنا (مأخوذة من شريحتَي الدرس inv1 و inv2). المفتاح يصمّمه الطالب بحسب الأصداف التي بين يديه، ويُقبل أي مفتاح يفصل كل نوع بسمات واضحة ظاهرة (لا الأحجام الفعلية)، ويفضّل التقسيم المتوازن؛ والصف الأول مثال من الكتاب (نعم ← الرقم ٢، لا ← الرقم ٣).';

  /* ---- the figure: the book's figure 4-5 redrawn (a gastropod shell). mode 'lab': the book's labels in print; mode 'tag': circled letters A-H for the student to name ---- */
  var PARTS=[ /* name, tag, target (x,y) on the shell, label anchor (x,y), side of the label ('r' = text to the right of the anchor, 'l' = to the left) */
    ['حوية الجسم','A',250,112,210,26,'t'],
    ['رأس القوقعة','B',459,54,459,22,'t'],
    ['قمّة','C',525,166,572,166,'r'],
    ['حواف لولية','D',441,184,572,234,'r'],
    ['حواف طولية','E',425,214,572,288,'r'],
    ['فتحة','F',212,222,52,232,'l'],
    ['شفة خارجية','G',140,244,52,296,'l'],
    ['ارتفاع القوقعة','H',314,326,314,356,'t']];
  var NAMES=PARTS.map(function(p){ return p[0] });
  function shell(mode){
    var s='<svg viewBox="-70 0 780 372" style="direction:ltr; width:168mm" aria-hidden="true">',i;
    /* the spire (head): whorls cut by sutures */
    s+='<path d="M395 90C445 98 495 128 526 158Q532 166 526 174C496 200 446 224 395 238Z" fill="#fff" stroke="'+INK+'" stroke-width="2.6" stroke-linejoin="round"/>';
    ['M442 98Q454 165 440 228','M472 111Q482 166 470 214','M494 126Q502 166 492 200','M510 142Q516 166 508 188'].forEach(function(d){ s+='<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="2"/>' });
    /* the ridge grid on the first whorl: spiral ridges (along the whorl) and longitudinal ridges (across it) */
    for(i=0;i<5;i++) s+='<path d="M399 '+(158+i*15)+'Q420 '+(163+i*15)+' 440 '+(160+i*15)+'" fill="none" stroke="'+INK+'" stroke-width="1.6"/>';
    for(i=0;i<5;i++) s+='<path d="M'+(403+i*9)+' '+(150)+'Q'+(407+i*9)+' 190 '+(402+i*9)+' 226" fill="none" stroke="'+INK+'" stroke-width="1.6"/>';
    /* the body whorl */
    s+='<path d="M395 90C330 48 228 52 168 108C140 134 122 166 126 196C130 232 176 262 232 268C300 276 360 262 396 238C406 200 410 130 395 90Z" fill="#fff" stroke="'+INK+'" stroke-width="2.6" stroke-linejoin="round"/>';
    /* the aperture and its outer lip (a double line) */
    s+='<path d="M146 204C158 178 210 178 242 196C266 210 304 214 340 240C304 258 252 262 208 254C168 246 138 230 146 204Z" fill="'+GL+'" stroke="'+INK+'" stroke-width="2.2"/>';
    s+='<path d="M128 200C126 238 178 268 236 272C300 278 350 262 372 242" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/>';
    s+='<path d="M137 202C136 234 184 262 236 264C292 268 338 254 356 240" fill="none" stroke="'+INK+'" stroke-width="2" stroke-linecap="round"/>';
    /* the two brackets: the head (spire) above and the height of the shell below */
    s+='<path d="M398 74V64H455L459 55L463 64H520V74" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/>';
    s+='<path d="M120 308V318H310L314 327L318 318H512V308" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/>';
    /* the labels */
    PARTS.forEach(function(p){
      var tx=p[2],ty=p[3],ax=p[4],ay=p[5],side=p[6];
      if(mode==='tag'){
        var dx=tx-ax,dy=ty-ay,d=Math.sqrt(dx*dx+dy*dy)||1,ex=ax+dx/d*15,ey=ay+dy/d*15;
        s+=PRAC.tag(p[1],ax,ay,ex.toFixed(1),ey.toFixed(1),tx,ty);
      }else{
        var anchor=side==='l'?'end':(side==='r'?'start':'middle'), lx=side==='l'?ax+4:(side==='r'?ax-4:ax), tyl=side==='t'?ay-2:ay+6;
        if(side==='t'){ if(p[0]==='ارتفاع القوقعة'){ s+='<text x="'+ax+'" y="'+(ay+4)+'" text-anchor="middle" font-size="21" font-weight="700" fill="'+INK+'">'+p[0]+'</text>' }
          else{ s+='<line x1="'+ax+'" y1="'+(ay+8)+'" x2="'+tx+'" y2="'+ty+'" stroke="'+INK+'" stroke-width="1.8"/><text x="'+ax+'" y="'+(ay+4)+'" text-anchor="middle" font-size="21" font-weight="700" fill="'+INK+'">'+p[0]+'</text>' } }
        else{ s+='<line x1="'+(side==='l'?ax+6:ax-6)+'" y1="'+ay+'" x2="'+tx+'" y2="'+ty+'" stroke="'+INK+'" stroke-width="1.8"/><text x="'+(side==='l'?ax:ax)+'" y="'+tyl+'" text-anchor="'+anchor+'" font-size="21" font-weight="700" fill="'+INK+'">'+p[0]+'</text>' }
      }
    });
    return s+'</svg>';
  }
  function naming(T){ return '<div style="display:grid; grid-template-columns:1fr 1fr; grid-template-rows:repeat(4,auto); grid-auto-flow:column; gap:0 6mm">'+PARTS.map(function(p,i){ return K.nm(T,[p[1]],[NAMES[i]]) }).join('')+'</div>' }

  /* ---- small pieces ---- */
  function imp(t){ return '<div style="flex:1; min-width:0; border:1.5px solid #14202b; border-radius:6px; font-size:9.5pt; line-height:1.4; break-inside:avoid"><div style="background:#37464f; color:#fff; font-weight:800; padding:.3mm 3mm; border-radius:4px 4px 0 0">مهم</div><div style="padding:1.5mm 3mm">'+t+'</div></div>' }
  function two2(a,b){ return '<div style="display:flex; gap:4mm; margin-top:2mm; align-items:stretch">'+a+b+'</div>' }
  /* Table 4-6 (dichotomous key): rows = [trait, go-to for «نعم», go-to for «لا»]; a string is printed on both copies, {k:..} is an answer (teacher's copy only), null is an empty cell */
  function keyTbl(T,rows){
    function c(v){ return v==null?'':(typeof v==='object'?key(T,v.k):v) }
    var td='style="border:1.5px solid #14202b; padding:1mm 2mm; text-align:center; height:7.6mm; font-weight:700; font-size:10pt"',h='<table class="pr-rs" style="width:100%; border-collapse:collapse"><colgroup><col style="width:48%"><col style="width:12%"><col style="width:40%"></colgroup><tbody>';
    rows.forEach(function(r,i){
      h+='<tr><td rowspan="2" style="border:1.5px solid #14202b; padding:1mm 3mm; text-align:start; vertical-align:top; background:#f6f9fb; font-weight:800; font-size:10pt"><span>'+L(i+1)+'.</span> السمة: '+c(r[0])+'</td><td '+td+'>نعم</td><td '+td+'>'+c(r[1])+'</td></tr><tr><td '+td+'>لا</td><td '+td+'>'+c(r[2])+'</td></tr>';
    });
    return h+'</tbody></table>';
  }
  /* the book's Table 4-6: five rows, the first row's «اذهب إلى» cells filled in as the example (printed on both copies); ans = the teacher's rows [trait, go-to «نعم», go-to «لا»] */
  function keyBlank(T,ans){
    var rows=[],i,a;
    for(i=0;i<5;i++){
      a=ans&&ans[i];
      if(i===0) rows.push([a?{k:a[0]}:null,'اذهب إلى الرقم '+L('2'),'اذهب إلى الرقم '+L('3')]);
      else rows.push(a?[{k:a[0]},{k:a[1]},{k:a[2]}]:[null,null,null]);
    }
    return keyTbl(T,rows);
  }

  /* ---- the exam's given species (INVENTED for the exam, not from the book) and the sample key built from them ---- */
  var SPEC=[['النوع أ','طويل','موجودة','موجودة','ضيقة'],['النوع ب','طويل','موجودة','غير موجودة','ضيقة'],['النوع ج','طويل','غير موجودة','غير موجودة','ضيقة'],['النوع د','قصير','غير موجودة','غير موجودة','واسعة'],['النوع هـ','قصير','غير موجودة','غير موجودة','ضيقة']];
  var KEY=[['رأس القوقعة طويل'],
    ['الحواف اللولبية موجودة','اذهب إلى الرقم '+L('4'),'النوع ج'],
    ['الفتحة واسعة','النوع د','النوع هـ'],
    ['الحواف الطولية موجودة','النوع أ','النوع ب']];

  /* ===== A: the performing sheet ===== */
  function sheetA(T){
    var p1=K.head(T,T0,TT)+K.fields()+
      K.h2('أهداف الاستقصاء العملي')+K.aim(AIMS)+
      K.h2('مقدمة')+K.aim(INTRO)+
      K.two(K.h2('ستحتاج إلى: المواد والأدوات')+K.ul('pr-ap',APP),K.h2('احتياطات الأمان والسلامة')+K.ul('pr-sf',SAFE),70)+
      K.h2('التمهيد للاستقصاء')+PRE.map(function(x,i){ return K.q(x[0],x[1])+K.lines(T,[A_PRE[i]],2) }).join('');
    var p2=K.head(T,'الطريقة',T1)+
      K.h2('الطريقة')+K.ol(STEPS)+
      two2(imp(IMP1),imp(IMP2))+
      K.fig(shell('lab'),CAP);
    var p3=K.head(T,'النتائج والتحليل',T1)+
      K.h2('النتائج')+
      keyBlank(T)+'<div class="pr-cap" style="text-align:center; margin-top:1mm">'+TCAP+'</div>'+
      K.note(T,NOTE_A)+
      K.h2('التحليل والاستنتاج والتقويم')+
      K.q(1,AN1)+K.lines(T,[A_AN[0]],2)+
      K.q(2,AN2)+K.lines(T,[A_AN[1]],3)+
      K.h2('تأمّل')+
      K.q(3,AN3)+K.lines(T,[A_AN[2]],3);
    return K.pg(p1)+K.pg(p2)+K.pg(p3);
  }

  /* ===== B: the practical exam ===== */
  function sheetB(T){
    var p1=K.head(T,T0+' (اختبار عملي)',TT)+K.fields()+
      K.h2('عن الاستقصاء')+K.aim(INTRO)+
      K.h2('اكتب المواد والأدوات')+K.lines(T,APP,3)+
      K.h2('اكتب احتياطات الأمان والسلامة')+K.lines(T,SAFE,2)+
      K.h2('الرسم: سمِّ الأجزاء '+L('A')+' – '+L('H')+' من صدفة الرخويّ بطنيّ القدم')+K.fig(shell('tag'))+naming(T);
    var p2=K.head(T,'الطريقة',T1+' (اختبار عملي)')+
      K.h2('اكتب خطوات تنفيذ الاستقصاء')+K.lines(T,STEPS,10)+
      K.h2('التمهيد للاستقصاء')+PRE.map(function(x,i){ return K.q(x[0],x[1])+K.lines(T,[A_PRE[i]],2) }).join('');
    var p3=K.head(T,'النتائج والتحليل',T1+' (اختبار عملي)')+
      K.h2('نتائج الدراسة (معطاة)')+
      K.given('درس طالب خمسة أنواع من الرخويات بطنية القدم (أ، ب، ج، د، هـ) بالعدسة المكبّرة، وسجّل سماتها الظاهرة في الجدول الآتي:')+
      K.tbl(T,['','رأس القوقعة','الحواف اللولبية','الحواف الطولية','الفتحة'],SPEC,'tx')+
      K.q(1,'استخدم هذه السمات لتصميم مفتاح تشعيب ثنائي في الجدول أدناه، كما في الخطوتين '+L('2')+' و'+L('3')+' من الطريقة: اكتب السمة في كل خطوة وإلى أين يذهب مستخدم المفتاح عند «نعم» وعند «لا»، واكتب اسم النوع عندما يُفصل.')+
      keyBlank(T,KEY)+
      '<div class="pr-cap" style="text-align:center; margin-top:1mm">'+TCAP+'</div>'+
      K.note(T,'السمات المعطاة من إعدادنا لغرض الاختبار (ليست من الكتاب)، وهذا مفتاح نموذجي واحد: يُقبل أي مفتاح آخر يفصل الأنواع الخمسة كلها بسمات من الجدول، ويحدّد كل نوع بوضوح. الصف الأول (اذهب إلى الرقم '+L('2')+' / '+L('3')+') مطبوع كما في الكتاب، فيكون الصف '+L('2')+' للمجموعة ذات القمّة الطويلة (أ، ب، ج) والصف '+L('3')+' للقصيرة (د، هـ).')+
      K.h2('التحليل والاستنتاج والتقويم')+
      K.q(2,AN1)+K.lines(T,[A_AN[0]],2)+
      K.q(3,AN2)+K.lines(T,[A_AN[1]],2);
    return K.pg(p1)+K.pg(p2)+K.pg(p3);
  }
  return [
    {id:'prace41a', title:'الاستقصاء العملي ٤-١: ورقة التنفيذ (مفتاح التشعيب الثنائي)', s:sheetA(false), t:sheetA(true)},
    {id:'prace41b', title:'الاستقصاء العملي ٤-١: اختبار عملي (الأدوات والخطوات يكتبها الطالب، والنتائج معطاة)', s:sheetB(false), t:sheetB(true)}
  ];
})();
