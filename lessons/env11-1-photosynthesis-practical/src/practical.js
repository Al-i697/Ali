/* ---------- Printable practical sheets for practical investigation (1) «تجربة التمثيل الضوئي (إثرائي)», the spinach leaf-disc experiment, December 2026.
   Grade 11 environmental science, semester 1, unit 1 «مقدمة في الإدارة البيئية», lesson 1-3 «النظم البيئية» (the platform's lesson env11:1_3c «التمثيل الضوئي وصافي الانبعاثات» has no page of its own yet).
   A STANDALONE page (build.py here), not a lesson of the platform: the sheets are the same kind as the practical sheets of the lessons 3-5, 4-2, 4-3 and e4-1 (u4/pracsheet.js) and are printed as A4 pages, student's copy and teacher's copy (answers in green).
   Two sheets:
     prace1a  ورقة التنفيذ: everything is written for the student (aims, introduction, materials, preparation, the 13 steps with the figures, Table 1-1 and the questions after the investigation).
     prace1b  الاختبار العملي (من ١٠ درجات): the student writes the materials and the steps himself, names the parts of the set-up in the figure, plots the given results of Table 1-1 and answers five of the questions.
              The mark of each part is printed on the student's copy; the teacher's copy shows the mark scheme. The marks add up to exactly 10 (checked when the page loads).
   Source of the wording: the investigation pack supplied by the teacher (pp. 2-5: aims, introduction, materials, preparation, the 13 steps, Table 1-1 and its data, the questions أ-ز and their model answers).
   It is NOT the official activity book (which has no unit-1 investigation). Where the pack has an evident slip it is corrected here and flagged in the README: the syringe's size «10 mm²» is printed 10 mL, and the number of syringes is added (2: أ and ب).
   Added by these sheets, not in the pack: every drawing (redrawn, not copied), the mark scheme, the exam's wording of its tasks and the short list of main steps in the exam's teacher copy.
   Styles: _core/u4/pracsheet.css. ---------- */
var WSEXTRA=(function(){
  var K=PRAC.kit({grade:'الصف الحادي عشر',subject:'العلوم البيئية',unit:'1',unitName:'مقدمة في الإدارة البيئية',lesson:'1-3',lessonName:'النظم البيئية'});
  var L=K.L, INK=PRAC.INK, GL=PRAC.GL, key=K.key;
  var T0='استقصاء عملي ('+L('1')+')', TT='تجربة التمثيل الضوئي (إثرائي)', T1=T0+': '+TT;
  var KG='#0a6b2c', LEAF='#7fae6b', LEAFD='#2c5a26', WATER='#cfe6f3';

  /* ---- the printed text of the pack ---- */
  var AIMS=['جمع الملاحظات والقياسات والتقديرات وتسجيلها وتقديمها.','تحليل البيانات الناتجة من التجارب للوصول إلى استنتاجات وتفسيرها.'];
  var INTRO='تلتقط الكائنات الحية التي تقوم بعملية التمثيل الضوئي طاقتها من الشمس لتكوين الجلوكوز وإطلاق الأكسجين. في هذه التجربة ستختبر معدل عملية التمثيل الضوئي في النبات، ويطلب العمل ضمن مجموعة ثنائية أو ثلاثية.';
  var MATS=['أوراق سبانخ طازجة (احفظها في الماء للإبقاء على نضارتها).',
    'مثقاب أو مصاصة شرب معدنية أو (يمكن استخدام خرامة ورق).',
    'بيكربونات الصوديوم (صودا الجير).',
    'ماء صنبور يترك جانبًا لمدة '+L('24')+' ساعة.',
    'سائل تنظيف الأطباق.',
    'محقن طبي عدد '+L('2')+' ('+L('10 mL')+' أو أكبر - لا حاجة إلى إبرة).',
    'كأس زجاجية شفافة عدد '+L('4')+'.',
    'أقلام للكتابة على الزجاج.',
    'مخبار مدرج.',
    'ملعقة كيماويات / ميزان إلكتروني.',
    'ساعة إيقاف.',
    'مصدر ضوء (ضوء الشمس أو ضوء مصباح).'];
  var CAP11='<b>الصورة '+L('1-1')+':</b> صورة توضح كيفية قطع أقراص من ورقة السبانخ بمصاصة الشرب.';
  var PREP=['قبل البدء، تأكد من أن جميع الأدوات الزجاجية مسمّاة بوضوح.',
    'اكتب مسمّيات المحاقن أ و ب.',
    'جهّز أية محاليل ستستخدمها واحفظها في أوعية مع مسميات كل وعاء.',
    'تأكد من أن المصباح جاهز للاستخدام فور الانتهاء من التحضير.',
    '<b>تنبأ '+L('Predict')+':</b> اقترح ما قد يحدث بناءً على المعلومات المتاحة.',
    '<b>برّر '+L('Justify')+':</b> ادعم الموضوع بالأدلة والحجة.'];
  var PQ1='تنبأ بما سيحدث لأقراص أوراق السبانخ عند وضعها في ماء يحتوي على بيكربونات الصوديوم معرضة لضوء الشمس.';
  var PQ2='برّر إجابتك.';
  var PQ3='أعد النظر فيما تنبأت به عندما تنهي التجربة. هل كان تنبؤك صحيحًا؟';
  var A_PQ=['تطفو الأقراص بعد فترة من تعريضها للضوء.','لأن البيكربونات تعطي ثاني أكسيد الكربون والضوء يعطي الطاقة، فيحدث التمثيل الضوئي ويتحرر الأكسجين الذي يتجمع حول القرص فيرفعه.','يعتمد على ما لاحظه الطالب في نتائجه؛ ويُقبل كل تقويم مبرّر.'];
  var STEPS=['اكتب مسمّيات الكؤوس الزجاجية: (أ) ماء، (ب) محلول البيكربونات، (ج) محلول منظف، (د) بيكربونات ومحلول منظف.',
    'اخلط في كأس زجاجية '+L('0.6 g')+' (ثُمن ملعقة صغيرة) من بيكربونات الصوديوم في '+L('300 mL')+' ماء الصنبور الذي ترك جانبًا لمدة '+L('24')+' ساعة قبل الاستخدام.',
    'ضع في الكأس الزجاجية الثانية '+L('200 mL')+' ماء وقطرة من سائل تنظيف الأطباق لتكوين محلول. اخلط بلطف لتفادي تكوّن فقاعات في المحلول.',
    'اسكب نصف ('+L('150 mL')+') محلول البيكربونات في الكأس الزجاجية الثالثة وأضف قطرة واحدة من محلول تنظيف الأطباق. تأكد مرة أخرى من عدم وجود فقاعات.',
    'استخدم المثقاب لتكوين '+L('20-30')+' قرصًا من أوراق السبانخ. تجنّب عروق الأوراق وحوافها، واثقب في المناطق المسطحة.',
    'اكتب مسميات المحقنَين: (أ) ماء، (ب) بيكربونات ومحلول سائل تنظيف الأطباق. أزل المكبس من المحقن ثم ضع نصف الأقراص في كل محقن. أعد المكبس إلى مكانه واضغطه ببطء لإخراج أكبر كمية ممكنة من الهواء. احرص على عدم سحق أوراق السبانخ.',
    'استخدم المحقنَين لسحب '+L('3 mL')+' من ماء الصنبور في المحقن (أ)، وخليط البيكربونات وخليط السائل المنظف في المحقن (ب). انقر بلطف على المحقنَين لتعليق الأوراق في المحلول.',
    'ضع أصابعك على نهاية كل محقن، واسحب المكبس لتكوين فراغ. حافظ على الفراغ لمدة '+L('10')+' ثوانٍ تقريبًا، بينما تحرّك المحلول بلطف. كرّر هذه الخطوة حتى ترى أن جميع الأقراص أخذت تغطس إلى قاع المحقن. ابدأ مرة أخرى بأقراص غضّة ومحلول جديد إذا لم يحدث ذلك.',
    'انزع مكبس المحقن وصبّ الأقراص من المحقن (أ) في الكأس الزجاجية المحتوية على الماء، ومن المحقن (ب) في الكأس الزجاجية المحتوية على البيكربونات وسائل تنظيف الأطباق. تأكد من إسقاط جميع الأقراص إلى القاع وعدم التصاقها بالجوانب.',
    'عرّض الكؤوس لمصدر ضوء (أشعة الشمس أو ضوء المصباح)، وشغّل ساعة الإيقاف.',
    'راقب أقراص الأوراق في الكؤوس، ولاحظ تكوّن أي فقاعات صغيرة حول الأقراص.',
    'سجّل في الجدول الآتي عدد الأقراص الطافية كل دقيقة، حتى تطفو جميع الأقراص في الكأس الزجاجية.',
    'عندما تطفو جميع الأقراص، ضع الكأس في خزانة مظلمة لمدة '+L('15')+' دقيقة، ولاحظ ما يحدث.'];
  var CAP24='<b>الصور '+L('1-2')+' إلى '+L('1-4')+':</b> تحضير المحقن باستخدام أقراص السبانخ والماء أو محلول البيكربونات.';
  var CAP57='<b>الصور '+L('1-5')+' إلى '+L('1-7')+':</b> صبّ أقراص السبانخ في كأس زجاجية وتعريضها لمصدر ضوء بحسب الخطوتين '+L('9')+' و'+L('10')+'.';
  var TCAP='<b>الجدول '+L('1-1')+':</b> جدول النتائج للاستقصاء '+L('1-1')+'.';
  var QH='أسئلة نهاية الاستقصاء العملي';
  var Q=[['أ','اذكر سبب استخدام بيكربونات الصوديوم في هذه التجربة.','توفر مصدرًا لثاني أكسيد الكربون لعملية التمثيل الضوئي.'],
    ['ب','حدّد التجربة الضابطة في هذا الاستقصاء. لماذا ينبغي إجراء التجربتَين في الوقت نفسه؟','اختبار معدل التمثيل الضوئي في الماء هو التجربة الضابطة. تُجرى التجربتان في الوقت نفسه بحيث تتعرضان للظروف نفسها (درجة الحرارة والرطوبة ومستويات شدة الضوء). ويضمن ذلك إمكانية مقارنة النتائج بشكل عادل فيما بينها بما يجعلها تجربة دقيقة وفعالة.'],
    ['ج','ماذا حدث لأقراص السبانخ عندما أطلقت الأكسجين أثناء التمثيل الضوئي؟','تلتصق فقاعات الأكسجين بأقراص الأوراق من الأسفل، ما يجعلها تطفو.'],
    ['د','ماذا يحدث لأقراص السبانخ عند إيقاف مصدر الإضاءة؟','تغوص / تغرق إلى القاع.'],
    ['هـ','ما المركبان الضروريان لحدوث عملية التمثيل الضوئي؟','ثاني أكسيد الكربون والماء.'],
    ['و','ما العوامل غير المعروفة والتي تؤثر في نتائج التجربة؟','قد تؤثر بيكربونات الصوديوم ومحلول التنظيف على الرقم الهيدروجيني '+L('pH')+' للمحلول. بالإضافة إلى ذلك، هناك تحيّز ذاتي عند تحديد ما إذا كان القرص يطفو: وهذا يعني أنه لا يوجد معيار علمي دقيق لتحديد ما إذا كان القرص يطفو أم لا. فما قد يعتبره شخص ما «طافيًا» قد يراه شخص آخر غارقًا جزئيًا أو على سبيل المثال: الشخص الأول: يرى أن القرص يطفو بشكل كامل على سطح الماء. الشخص الثاني: يرى أن القرص غارق جزئيًا، لكنه يطفو بشكل كافٍ لاعتباره طافيًا. الشخص الثالث: يرى أن القرص غارق جزئيًا، ولا يعتبره طافيًا.'],
    ['ز','اعرض نتائجك في تمثيل بياني باستخدام رموز مختلفة للتجربتَين. تأكد من كتابة مسمّى المحورين والرموز.',null]];
  var HEADS=['الزمن / دقائق','1','2','3','4','5','6'];
  var WATERV=[0,0,0,0,1,2], BICV=[0,3,6,8,10,10];          /* the data of Table 1-1 as printed in the pack */
  var ROWW='عدد الأقراص الطافية في الماء', ROWB='عدد الأقراص الطافية في البيكربونات';

  /* ---- the drawings (all redrawn; each SVG's own direction is left-to-right so that its coordinates are absolute; its Arabic labels are set right-to-left one by one by txt()). No HTML (L()) inside an SVG: it would end the SVG. ---- */
  function disc(x,y,rx,ry,rot){ return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(rx||7)+'" ry="'+(ry||3)+'" fill="'+LEAF+'" stroke="'+LEAFD+'" stroke-width="1.4"'+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':'')+'/>' }
  function bub(x,y,r){ return '<circle cx="'+x+'" cy="'+y+'" r="'+(r||2.4)+'" fill="#fff" stroke="'+INK+'" stroke-width="1.1"/>' }
  /* an Arabic label: anchor 'start' / 'end' / 'middle' mean the LEFT end / RIGHT end / centre of the text at x (absolute, like the rest of the drawing) */
  function txt(x,y,t,sz,anchor,fill){ var a=anchor==='start'?'end':(anchor==='end'?'start':'middle'); return '<text x="'+x+'" y="'+y+'" direction="rtl" text-anchor="'+a+'" font-size="'+(sz||14)+'" font-weight="700" fill="'+(fill||INK)+'">'+t+'</text>' }
  function arrow(x1,y1,x2,y2){ var a=Math.atan2(y2-y1,x2-x1), h=7; return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+INK+'" stroke-width="2"/><path d="M'+x2+' '+y2+'L'+(x2-h*Math.cos(a-.5))+' '+(y2-h*Math.sin(a-.5))+'M'+x2+' '+y2+'L'+(x2-h*Math.cos(a+.5))+' '+(y2-h*Math.sin(a+.5))+'" stroke="'+INK+'" stroke-width="2" fill="none" stroke-linecap="round"/>' }
  function svgW(vb,w,body){ return '<svg viewBox="'+vb+'" style="direction:ltr; width:'+w+'" aria-hidden="true">'+body+'</svg>' }

  /* a syringe plunger: the stopper at sy, the rod rising rod above it to a thumb rest */
  function plunger(cx,sy,rod){ return '<rect x="'+(cx-3)+'" y="'+(sy-rod)+'" width="6" height="'+rod+'" fill="#fff" stroke="'+INK+'" stroke-width="1.8"/><rect x="'+(cx-15)+'" y="'+sy+'" width="30" height="7" rx="2" fill="#37464f"/><rect x="'+(cx-19)+'" y="'+(sy-rod-5)+'" width="38" height="6" rx="3" fill="#fff" stroke="'+INK+'" stroke-width="2"/>' }
  /* a medical syringe, nozzle down. cx: its centre, top: the top of the barrel; o: {sy, rod: the plunger (omitted = no plunger), liq: height of the liquid, discs: [[dx, height above the nozzle end, tilt]], bubbles: [[dx,y]]} */
  function syr(cx,top,o){ o=o||{}; var bot=top+88, s='';
    if(o.liq) s+='<rect x="'+(cx-15)+'" y="'+(bot-o.liq)+'" width="30" height="'+o.liq+'" fill="'+WATER+'"/>';
    (o.discs||[]).forEach(function(d){ s+=disc(cx+d[0],bot-d[1],6.5,2.8,d[2]) });
    (o.bubbles||[]).forEach(function(b){ s+=bub(cx+b[0],b[1],2.2) });
    s+='<path d="M'+(cx-16)+' '+top+'V'+bot+'L'+(cx-4)+' '+(bot+8)+'V'+(bot+20)+'H'+(cx+4)+'V'+(bot+8)+'L'+(cx+16)+' '+bot+'V'+top+'" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/>';
    s+='<rect x="'+(cx-27)+'" y="'+(top-3)+'" width="54" height="5" rx="2" fill="#fff" stroke="'+INK+'" stroke-width="2"/>';
    if(o.rod) s+=plunger(cx,o.sy,o.rod);
    return s;
  }
  /* a glass beaker: x,y = top-left, w, h; level = height of the liquid */
  function beaker(x,y,w,h,level){ return '<rect x="'+(x+2)+'" y="'+(y+h-level)+'" width="'+(w-4)+'" height="'+(level-2)+'" fill="'+WATER+'"/><path d="M'+x+' '+y+'V'+(y+h-6)+'Q'+x+' '+(y+h)+' '+(x+6)+' '+(y+h)+'H'+(x+w-6)+'Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-6)+'V'+y+'" fill="none" stroke="'+INK+'" stroke-width="2.6" stroke-linejoin="round"/><line x1="'+(x+2)+'" y1="'+(y+h-level)+'" x2="'+(x+w-2)+'" y2="'+(y+h-level)+'" stroke="'+INK+'" stroke-width="1.2" stroke-dasharray="3 3"/>' }
  function lamp(x){ return '<rect x="'+(x-10)+'" y="66" width="20" height="16" rx="2" fill="#6b7780" stroke="'+INK+'" stroke-width="1.6"/><circle cx="'+x+'" cy="104" r="24" fill="#fff6bf" stroke="'+INK+'" stroke-width="2.4"/><path d="M'+(x-8)+' 96Q'+x+' 112 '+(x+8)+' 96" fill="none" stroke="'+INK+'" stroke-width="1.6"/>'+
    [-1,0,1].map(function(k){ return '<line x1="'+(x+k*16)+'" y1="134" x2="'+(x+k*30)+'" y2="196" stroke="'+INK+'" stroke-width="1.6" stroke-dasharray="5 5"/>' }).join('') }
  /* the whole set-up of figure 1-7 (local box 0..300 x 0..322): a stand with a lamp over a beaker with the leaf discs */
  function setup(){ var s='';
    s+='<line x1="10" y1="312" x2="292" y2="312" stroke="'+INK+'" stroke-width="2.4"/>';
    s+='<rect x="28" y="298" width="96" height="14" rx="3" fill="#37464f" stroke="'+INK+'" stroke-width="1.6"/>';
    s+='<rect x="68" y="40" width="9" height="260" fill="#d5dde2" stroke="'+INK+'" stroke-width="2"/>';
    s+='<rect x="60" y="46" width="25" height="16" rx="2" fill="#6b7780" stroke="'+INK+'" stroke-width="1.6"/><rect x="85" y="49" width="130" height="9" fill="#d5dde2" stroke="'+INK+'" stroke-width="2"/>';
    s+=lamp(212);
    s+=beaker(162,206,100,106,70);
    [[186,302],[208,304],[232,301],[196,296]].forEach(function(p){ s+=disc(p[0],p[1],8,3.2,p[0]%2?8:-6) });
    [[190,250],[224,252],[246,247]].forEach(function(p){ s+=disc(p[0],p[1],8,3.2,p[0]%2?10:-8)+bub(p[0]-5,p[1]+9)+bub(p[0]+4,p[1]+13,2) });
    s+=bub(176,266)+bub(214,274,2)+bub(252,268,2.2);
    return s;
  }
  /* figure 1-1: a spinach leaf, the straw that cuts a disc, and the discs already cut */
  function cutFig(){ var s='';
    s+='<path d="M18 128C14 70 62 22 128 20C190 18 222 52 232 78C214 128 168 168 98 168C58 168 24 154 18 128Z" fill="'+LEAF+'" stroke="'+LEAFD+'" stroke-width="3" stroke-linejoin="round"/>';
    s+='<path d="M20 126C70 112 150 92 230 78" fill="none" stroke="'+LEAFD+'" stroke-width="2.6"/>';
    [[60,112,50,70],[88,106,92,60],[120,100,134,52],[146,94,176,52],[70,114,66,150],[104,108,100,152],[140,102,142,144],[170,92,184,128]].forEach(function(v){ s+='<line x1="'+v[0]+'" y1="'+v[1]+'" x2="'+v[2]+'" y2="'+v[3]+'" stroke="'+LEAFD+'" stroke-width="1.6"/>' });
    [[64,72],[106,150],[158,132]].forEach(function(p){ s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="#fff" stroke="'+LEAFD+'" stroke-width="2"/>' });
    s+='<rect x="104" y="-10" width="26" height="62" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/><ellipse cx="117" cy="-10" rx="13" ry="4" fill="#eef4f8" stroke="'+INK+'" stroke-width="2.2"/><ellipse cx="117" cy="52" rx="13" ry="4.5" fill="#d5dde2" stroke="'+INK+'" stroke-width="2.2"/>';
    s+=arrow(166,6,166,38)+txt(176,16,'اضغط',14,'start');
    return svgW('-4 -18 250 192','52mm',s);
  }
  /* figures 1-2 .. 1-4: preparing the syringe (steps 6, 7, 8); a strip of three panels, each 200 wide */
  function syrFig(){ var s='';
    /* panel 1 (step 6): the plunger taken out, the discs put into the barrel; the plunger lies beside it */
    s+='<g transform="translate(400 0)">'+syr(70,40,{discs:[[-6,6],[6,8,10],[0,13,-8]]})+disc(70,12,7,3)+arrow(70,18,70,34)+plunger(150,96,56)+txt(100,178,'الخطوة 6',14)+'</g>';
    /* panel 2 (step 7): the liquid drawn in, the discs suspended; tap gently */
    s+='<g transform="translate(200 0)">'+syr(70,40,{sy:76,rod:50,liq:60,discs:[[-7,26],[6,40,12],[-2,52,-10],[8,16]]})+arrow(122,104,104,104)+arrow(122,120,104,120)+txt(128,112,'انقر بلطف',13,'start')+txt(100,178,'الخطوة 7',14)+'</g>';
    /* panel 3 (step 8): a finger closes the nozzle and the plunger is pulled out: a vacuum; bubbles rise from the discs */
    s+='<g>'+syr(70,40,{sy:60,rod:50,liq:44,discs:[[-6,6],[6,8,8],[0,12,-8]],bubbles:[[-8,104],[4,98],[10,110],[-2,88]]})+'<ellipse cx="70" cy="150" rx="13" ry="9" fill="#f0c9a6" stroke="'+INK+'" stroke-width="2"/>'+arrow(122,76,122,32)+txt(128,100,'10 ثوانٍ',13,'start')+txt(100,178,'الخطوة 8',14)+'</g>';
    return svgW('0 0 600 186','168mm',s);
  }
  /* figures 1-5 .. 1-7: pouring the discs into the beaker (step 9), the discs at the bottom, the lamp over the beaker (step 10) */
  function pourFig(){ var s='';
    s+='<g transform="translate(400 0)">'+beaker(52,118,96,84,46)+[[84,194],[104,196],[126,193]].map(function(p){ return disc(p[0],p[1],7,3) }).join('')+
      '<g transform="translate(180 46) rotate(50)">'+syr(0,0,{sy:6,rod:30,liq:34,discs:[[-6,6],[6,8,8]]})+'</g>'+
      [[96,128],[100,144]].map(function(p){ return disc(p[0],p[1],5,2.2,20) }).join('')+txt(100,222,'الخطوة 9',14)+'</g>';
    s+='<g transform="translate(200 0)">'+beaker(52,118,96,84,56)+[[80,192],[100,196],[122,193],[92,188]].map(function(p){ return disc(p[0],p[1],7.5,3.1) }).join('')+txt(100,222,'الأقراص كلها في القاع',13)+'</g>';
    s+='<g transform="translate(4 6) scale(.62)">'+setup()+'</g>'+txt(100,222,'الخطوة 10',14);
    return svgW('0 0 600 230','168mm',s);
  }
  /* the exam's figure: the same set-up with circled letters A-D to be named (mode 'lab': with the names printed) */
  var PARTS=[['مصدر الضوء (المصباح)','A',248,98,330,40],['الحامل','B',77,160,28,120],['محلول بيكربونات الصوديوم','C',250,280,350,232],['أقراص السبانخ','D',190,304,300,316]];
  function examFig(mode){ var s='<g transform="translate(60 6)">'+setup()+'</g>';
    PARTS.forEach(function(p){ var tx=p[2]+60,ty=p[3]+6,ax=p[4]+60,ay=p[5]+6;
      var dx=tx-ax,dy=ty-ay,d=Math.sqrt(dx*dx+dy*dy)||1;
      s+=PRAC.tag(p[1],ax,ay,(ax+dx/d*15).toFixed(1),(ay+dy/d*15).toFixed(1),tx,ty);
      if(mode==='lab') s+=txt(ax+(ax>200?22:-22),ay+6,p[0],16,ax>200?'start':'end');
    });
    return svgW('0 0 520 340','150mm',s);
  }
  function naming(T){ return '<div style="display:grid; grid-template-columns:1fr 1fr; grid-template-rows:repeat(2,auto); grid-auto-flow:column; gap:0 6mm">'+PARTS.map(function(p){ return K.nm(T,[p[1]],[p[0]]) }).join('')+'</div>' }

  /* the graph: a sheet of graph paper (30 x 12 cells of 20). mode: 'guided' = the axes and their numbers are printed (the performing sheet), 'blank' = graph paper only (the exam: the student draws the axes and chooses the scale).
     The teacher's copy plots the results of Table 1-1: water = hollow circles with a dashed line, bicarbonate = squares with a full line, with the axes' titles and the key. */
  function graph(T,mode){
    var X0=54,Y1=262,W=600,H=240,s='',i,x,y;
    for(i=0;i<=30;i++){ x=X0+i*20; s+='<line x1="'+x+'" y1="'+(Y1-H)+'" x2="'+x+'" y2="'+Y1+'" stroke="'+(i%5?'#d3dce2':'#a9b6bf')+'" stroke-width="'+(i%5?.8:1.1)+'"/>' }
    for(i=0;i<=12;i++){ y=Y1-i*20; s+='<line x1="'+X0+'" y1="'+y+'" x2="'+(X0+W)+'" y2="'+y+'" stroke="'+(i%5?'#d3dce2':'#a9b6bf')+'" stroke-width="'+(i%5?.8:1.1)+'"/>' }
    s+='<rect x="'+X0+'" y="'+(Y1-H)+'" width="'+W+'" height="'+H+'" fill="none" stroke="'+INK+'" stroke-width="1.6"/>';
    if(mode==='guided'||T){
      s+='<line x1="'+X0+'" y1="'+(Y1-H)+'" x2="'+X0+'" y2="'+Y1+'" stroke="'+INK+'" stroke-width="2.6"/><line x1="'+X0+'" y1="'+Y1+'" x2="'+(X0+W)+'" y2="'+Y1+'" stroke="'+INK+'" stroke-width="2.6"/>';
      for(i=0;i<=6;i++) s+='<line x1="'+(X0+i*100)+'" y1="'+Y1+'" x2="'+(X0+i*100)+'" y2="'+(Y1+6)+'" stroke="'+INK+'" stroke-width="2"/>'+txt(X0+i*100,Y1+22,i,14);
      for(i=0;i<=10;i++) s+='<line x1="'+(X0-6)+'" y1="'+(Y1-i*20)+'" x2="'+X0+'" y2="'+(Y1-i*20)+'" stroke="'+INK+'" stroke-width="2"/>'+txt(X0-10,Y1-i*20+5,i,13,'end');
    }
    if(mode==='guided'&&!T){   /* dotted places for the titles of the axes */
      s+='<line x1="'+(X0+190)+'" y1="'+(Y1+36)+'" x2="'+(X0+410)+'" y2="'+(Y1+36)+'" stroke="#6b7780" stroke-width="1.5" stroke-dasharray="1 5" stroke-linecap="round"/>';
      s+='<line x1="14" y1="'+(Y1-H/2-80)+'" x2="14" y2="'+(Y1-H/2+80)+'" stroke="#6b7780" stroke-width="1.5" stroke-dasharray="1 5" stroke-linecap="round"/>';
    }
    if(T){
      var px=function(m){ return X0+m*100 }, py=function(v){ return Y1-v*20 };
      var pts=function(a){ return a.map(function(v,k){ return px(k+1)+','+py(v) }).join(' ') };
      s+='<polyline points="'+pts(BICV)+'" fill="none" stroke="'+KG+'" stroke-width="2.6"/><polyline points="'+pts(WATERV)+'" fill="none" stroke="'+KG+'" stroke-width="2.6" stroke-dasharray="7 4"/>';
      BICV.forEach(function(v,k){ s+='<rect x="'+(px(k+1)-6)+'" y="'+(py(v)-6)+'" width="12" height="12" fill="'+KG+'"/>' });
      WATERV.forEach(function(v,k){ s+='<circle cx="'+px(k+1)+'" cy="'+py(v)+'" r="6.5" fill="#fff" stroke="'+KG+'" stroke-width="2.6"/>' });
      s+=txt(X0+300,Y1+46,'الزمن (دقائق)',16,'middle',KG);
      s+='<g transform="translate(16 '+(Y1-H/2)+') rotate(-90)">'+txt(0,0,'عدد الأقراص الطافية',16,'middle',KG)+'</g>';
      s+='<rect x="'+(X0+16)+'" y="'+(Y1-H+10)+'" width="236" height="62" rx="6" fill="#fff" stroke="'+KG+'" stroke-width="1.6"/>';
      s+='<rect x="'+(X0+26)+'" y="'+(Y1-H+20)+'" width="12" height="12" fill="'+KG+'"/>'+txt(X0+46,Y1-H+31,'في محلول البيكربونات',14,'start',KG);
      s+='<circle cx="'+(X0+32)+'" cy="'+(Y1-H+53)+'" r="6.5" fill="#fff" stroke="'+KG+'" stroke-width="2.6"/>'+txt(X0+46,Y1-H+58,'في الماء',14,'start',KG);
    }
    return '<div class="pr-gr">'+svgW('0 0 668 '+(mode==='guided'||T?318:274),'100%',s)+'</div>';
  }
  /* Table 1-1: the pack's frame; the student's own counts (blank) on the performing sheet, the pack's data in green on its teacher's copy; given in print on the exam */
  function table(T,given){
    var rowW=[ROWW].concat(WATERV.map(function(v){ return given?String(v):{k:String(v)} })), rowB=[ROWB].concat(BICV.map(function(v){ return given?String(v):{k:String(v)} }));
    return K.tbl(T,HEADS,[rowW,rowB],given?'tx':'');
  }

  /* ---- the teacher's copy of the exam: the main steps (OURS: a short list of the thirteen printed steps) and the mark scheme ---- */
  var KSTEPS=['تسمية الكؤوس الزجاجية (أ ماء، ب محلول بيكربونات، ج محلول منظف، د بيكربونات ومحلول منظف) وتجهيز المحاليل: '+L('0.6 g')+' بيكربونات في '+L('300 mL')+' ماء صنبور، و'+L('200 mL')+' ماء مع قطرة سائل أطباق.',
    'صب '+L('150 mL')+' من محلول البيكربونات في الكأس الثالثة وإضافة قطرة من سائل تنظيف الأطباق.',
    'قطع '+L('20-30')+' قرصًا من أوراق السبانخ بالمثقاب مع تجنّب العروق والحواف.',
    'تسمية المحقنَين (أ ماء، ب بيكربونات ومنظف) ووضع نصف الأقراص في كل محقن ثم إعادة المكبس وإخراج الهواء.',
    'سحب '+L('3 mL')+' من المحلول المناسب في كل محقن والنقر بلطف لتعليق الأقراص.',
    'سحب المكبس وإغلاق الفوهة بالإصبع لتكوين فراغ نحو '+L('10')+' ثوانٍ، وتكراره حتى تغوص كل الأقراص.',
    'صب أقراص كل محقن في الكأس المناسبة والتأكد من وصولها إلى القاع.',
    'تعريض الكؤوس لمصدر ضوء وتشغيل ساعة الإيقاف.',
    'تسجيل عدد الأقراص الطافية كل دقيقة حتى تطفو كلها.',
    'وضع الكأس في خزانة مظلمة '+L('15')+' دقيقة وملاحظة ما يحدث.'];
  var SCHEME=[['المواد والأدوات',1,'تُمنح الدرجة لكتابة ثمانية مواد فأكثر من الاثنتي عشرة؛ ونصفها لأربع إلى سبع.'],
    ['تسمية أجزاء الرسم',2,'نصف درجة لكل مسمّى صحيح من الأربعة.'],
    ['خطوات التنفيذ',2,'درجتان لثماني خطوات رئيسية فأكثر بالترتيب الصحيح؛ ودرجة لأربع إلى سبع.'],
    ['التمثيل البياني',2,'نصف درجة لكل مما يأتي: المحوران ومسمّياهما والوحدة؛ تدريج مناسب منتظم؛ تمثيل نقاط الماء برمز؛ تمثيل نقاط البيكربونات برمز آخر.'],
    ['الأسئلة أ-هـ',3,'أ نصف درجة، ب درجة (التجربة الضابطة نصف درجة وسبب الوقت نفسه نصف درجة)، ج نصف درجة، د نصف درجة، هـ نصف درجة.']];
  function scheme(T){
    return K.tnote(T,'<b>توزيع الدرجات (من '+L('10')+'):</b><br>'+SCHEME.map(function(r){ return '• '+r[0]+' ('+(r[1]===1?'درجة':(r[1]===2?'درجتان':L(r[1])+' درجات'))+'): '+r[2] }).join('<br>')+'<br>المجموع: '+L('10')+' درجات. تُقبل كل صياغة علمية صحيحة تؤدي المعنى.');
  }

  var TOT=0;
  function mk(v){ TOT+=v; return v }                          /* adds a mark to the running total of the exam sheet and returns it (checked to be 10 at the end of sheetB) */

  /* ===== A: the performing sheet ===== */
  /* the place of the QR code of the interactive lab (photosynthesis-lab.html), under the figure of the materials on page 1 of the performing sheet (both copies).
     By default an EMPTY frame (QR_SLOT): the teacher pastes his own code into it (click inside the frame, then paste the picture; the frame's CSS is in build.py).
     LAB_URL = a published address: then the code itself is printed instead (src/qr.js, checked by tools/qr_check.py); the frame is not shown when both are off. */
  var LAB_URL='', QR_SLOT=true;
  function qrBox(){
    var code=LAB_URL?QR.svg(LAB_URL,20):(QR_SLOT?'<div class="pr-qrslot" style="width:20mm; height:20mm; flex:none; box-sizing:border-box; border:1.5px dashed #9aa7b0; border-radius:3px; display:flex; align-items:center; justify-content:center; text-align:center; overflow:hidden"></div>':'');
    if(!code) return '';
    var shown=LAB_URL.replace(/^https?:\/\//,'');
    return '<div style="display:flex; gap:2mm; align-items:center; margin-top:2mm; border:1.5px solid '+INK+'; border-radius:6px; padding:1mm 2mm; break-inside:avoid">'+code+
      '<div style="flex:1; min-width:0; line-height:1.3"><b style="font-size:9.5pt">جرّب التجربة افتراضياً</b><div style="font-size:8pt">امسح الرمز بكاميرا الجوال.</div>'+
      (LAB_URL?'<div style="font-size:5.5pt; direction:ltr; text-align:left; word-break:break-all; margin-top:.8mm; color:#52626d">'+shown+'</div>':'')+'</div></div>';
  }

  function sheetA(T){
    var p1=K.head(T,T0,TT)+K.fields()+
      K.h2('أهداف الاستقصاء العملي')+K.aim(AIMS.join('<br>'))+
      K.h2('مقدمة')+K.aim(INTRO)+
      K.two(K.h2('المواد والأدوات')+K.ul('pr-ap',MATS),K.fig(cutFig(),CAP11)+qrBox(),56)+
      K.h2('التمهيد للاستقصاء')+K.ul('pr-sf',PREP)+
      K.ul('pr-sf',[PQ1])+K.lines(T,[A_PQ[0]],2)+K.ul('pr-sf',[PQ2])+K.lines(T,[A_PQ[1]],2)+K.ul('pr-sf',[PQ3])+K.lines(T,[A_PQ[2]],2)+
      K.note(T,'لا يعطي الملف إجابات نموذجية لأسئلة التمهيد؛ الأجوبة الخضراء فيها من إعدادنا، ويُقبل ما يبرّره الطالب.');
    var p2=K.head(T,'الطريقة',T1)+
      K.h2('خطوات العمل')+K.ol(STEPS)+K.fig(syrFig(),CAP24);
    var p3=K.head(T,'النتائج والتحليل',T1)+
      K.fig(pourFig(),CAP57)+
      K.h2('النتائج')+table(T,false)+'<div class="pr-cap" style="text-align:center; margin-top:1mm">'+TCAP+'</div>'+
      K.note(T,'الأرقام الخضراء هي نتائج الجدول '+L('1-1')+' كما في الملف الذي تعتمد عليه الورقة، مثال لما قد يحصل عليه الطالب؛ تختلف نتائج الطلاب بحسب الضوء والأوراق والمحاليل. المهم أن تزيد الأقراص الطافية في البيكربونات أسرع منها في الماء.')+
      K.h2(QH)+
      Q.slice(0,5).map(function(x){ return K.q(x[0],x[1])+K.lines(T,[x[2]],x[0]==='ب'?3:2) }).join('');
    var p4=K.head(T,QH,T1)+
      K.q(Q[5][0],Q[5][1])+K.lines(T,[Q[5][2]],6)+
      K.q(Q[6][0],Q[6][1])+graph(T,'guided')+
      K.row('رمز تجربة الماء: <span class="pr-f sm"></span>','رمز تجربة البيكربونات: <span class="pr-f sm"></span>');
    return K.pg(p1)+K.pg(p2)+K.pg(p3)+K.pg(p4);
  }

  /* ===== B: the practical exam, out of 10 ===== */
  function sheetB(T){
    TOT=0;
    var p1=K.head(T,T0+' (اختبار عملي)',TT)+K.fields(10)+
      K.h2('عن الاستقصاء')+K.aim(INTRO)+
      K.h2('اكتب المواد والأدوات',mk(1))+K.work(T,'<ul style="margin:0; padding-inline-start:5mm; columns:2; column-gap:8mm; font-size:9pt; line-height:1.35; font-weight:600">'+MATS.map(function(m){ return '<li>'+m+'</li>' }).join('')+'</ul>','sm').replace('class="pr-work sm"','class="pr-work" style="min-height:62mm"')+
      K.h2('الرسم: سمِّ الأجزاء '+L('A')+' – '+L('D')+' من التجربة',mk(2))+K.fig(examFig('tag'))+naming(T);
    var p2=K.head(T,'الطريقة',T1+' (اختبار عملي)')+
      K.h2('اكتب خطوات تنفيذ الاستقصاء بالترتيب',mk(2))+
      (T?'<div class="pr-work" style="min-height:0"><ol style="margin:0; padding-inline-start:6mm; font-size:9.5pt; line-height:1.4">'+KSTEPS.map(function(x){ return '<li class="pr-key">'+x+'</li>' }).join('')+'</ol></div>'+K.note(T,'خلاصة من إعدادنا للخطوات الثلاث عشرة المطبوعة في ورقة التنفيذ؛ تُقبل صياغة الطالب بترتيب صحيح.'):K.lines(false,null,16))+
      K.h2('نتائج التجربة (معطاة)')+
      K.given('أجرى طالب الاستقصاء ودوّن عدد الأقراص الطافية في كل كأس كل دقيقة، فحصل على الجدول الآتي:')+
      table(T,true)+'<div class="pr-cap" style="text-align:center; margin:1mm 0">'+TCAP+'</div>'+
      scheme(T);
    var p3=K.head(T,'النتائج والتحليل',T1+' (اختبار عملي)')+
      K.q('١','اعرض النتائج المعطاة في الجدول '+L('1-1')+' في تمثيل بياني باستخدام رموز مختلفة للتجربتَين. اختر التدريج المناسب وارسم المحورين على ورق الرسم أدناه، وتأكد من كتابة مسمّى المحورين والرموز.',mk(2))+
      graph(T,'blank')+
      K.h2('أسئلة بعد الاستقصاء')+
      [[0,.5],[1,1],[2,.5],[3,.5],[4,.5]].map(function(p){ var x=Q[p[0]]; return K.q(x[0],x[1],mk(p[1]))+K.lines(T,[x[2]],x[0]==='ب'?3:2) }).join('');
    if(TOT!==10) throw new Error('the exam marks add up to '+TOT+', not 10');
    return K.pg(p1)+K.pg(p2)+K.pg(p3);
  }
  return [
    {id:'prace1a', title:'الاستقصاء العملي (١): ورقة التنفيذ (التمثيل الضوئي، أقراص السبانخ)', s:sheetA(false), t:sheetA(true)},
    {id:'prace1b', title:'الاستقصاء العملي (١): اختبار عملي من ١٠ درجات (الأدوات والخطوات يكتبها الطالب، والنتائج معطاة)', s:sheetB(false), t:sheetB(true)}
  ];
})();
