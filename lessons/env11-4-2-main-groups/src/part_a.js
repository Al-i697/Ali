/* ---------- part A: goals and lead-in (student book unit 4, pp. 125 and 153-154; activity book pp. 138-139) ---------- */

/* 1 the cover: the lesson, the eight groups */
slide({id:'goals',ch:0,bare:true,title:'الدرس 4-2: المجموعات الرئيسية',
 html:function(){
  var chips=GRP.map(function(g){ return '<div class="gtile">'+grpIcon(g.k,40)+'<b>'+g.ar+'</b><i dir="ltr">'+g.en+'</i></div>' }).join('');
  return '<div class="cv"><div class="cvt"><div class="cvu">الوحدة الرابعة · التصنيف</div><div class="cvn">4<i>–</i>2</div>'+
   '<h1>المجموعات الرئيسية للكائنات الحية البحرية</h1><div class="cven">The main groups of marine organisms</div>'+
   '<p class="cvp">ثماني مجموعات نقارن خصائصها وأهميتها البيئية والاقتصادية:</p><div class="g8">'+chips+'</div></div>'+
   '<div class="cva">'+photoFrame('kelp',{arch:true,h:520,lat:'Macrocystis pyrifera',ar:'طحلب الكِلْب العملاق',cr:'Photo: Daderot · CC0 · Wikimedia Commons',pos:'38% 50%'})+'</div></div>';
 },
 note:'<ul><li>الدرس هو القسم ٤-٢ «المجموعات الرئيسية للكائنات الحية البحرية» (كتاب الطالب ص١٢٥–١٤٦) مع نشاط ٤-٢ (كتاب النشاط ص١٤٦–١٥٣) وأسئلة نهاية الوحدة الخاصة به. الدرس درس واحد كبير بطلب المعلم، وهو الثاني من الوحدة ٤ بعد «تصنيف الكائنات الحية البحرية».</li><li>ترتيب الدرس: الأهداف والتمهيد ← العوالق ← شوكيات الجلد ← القشريات ← الأسماك العظمية ← الأسماك الغضروفية ← الطحالب الكبيرة ← النباتات البحرية ← نشاط ٤-٢ ← تدريب الاختبار ← إثراء (دراستا الحالة والمشروع، لا تدخل الاختبار).</li><li>صورة الطحلب من ويكيميديا كومنز (CC0) بعدسة Daderot.</li></ul>'});

/* 2 and 3 the objectives, grouped by the groups (activity book pp. 138-139: 4-5 to 4-23; the self-assessment list of the student book p. 153 adds the importance of the crustaceans) */
slide({id:'goalsA',ch:0,title:'أهداف الدرس (1)',tag:'اضغط لتظليل',
 html:function(){ return '<div class="ogg g2">'+objCards(['plankton','ech','cru','bony'])+'</div>' },
 init:function(el){ $$('.gi',el).forEach(function(b){ b.addEventListener('click',function(){ b.classList.toggle('done') }) }) },
 note:'<ul><li>الأهداف ٤-٥ إلى ٤-١٥ بنصها من كتاب التجارب العملية والأنشطة ص١٣٨–١٣٩، ومعها هدف أهمية القشريات من قائمة التقييم الذاتي في كتاب الطالب ص١٥٣ (لا رقم له في كتاب النشاط).</li><li>اضغط على هدف لتظليله وأنت تراجع في نهاية الدرس.</li></ul>'});
slide({id:'goalsB',ch:0,title:'أهداف الدرس (2)',tag:'اضغط لتظليل',
 html:function(){ return '<div class="ogg g3">'+objCards(['car','mac','plant'])+'</div>' },
 init:function(el){ $$('.gi',el).forEach(function(b){ b.addEventListener('click',function(){ b.classList.toggle('done') }) }) },
 note:'<ul><li>الأهداف ٤-١٦ إلى ٤-٢٣ بنصها من كتاب التجارب العملية والأنشطة ص١٣٨–١٣٩.</li></ul>'});

/* 4 from the plankton to the blue whale (student book p. 125) */
explain({id:'world2',ch:0,title:'من العوالق المجهرية إلى الحوت الأزرق',tag:'اضغط لتظهر',
 lead:LQ('ما أكبر حيوان على وجه الأرض؟',['الحوت الأزرق: أكثر من 30 m طولاً','صح: ويوجد منه في بحر العرب وبحر عمان'],['الفيل الأفريقي: أكبر حيوان بري وبحري','الفيل أكبر حيوانات اليابسة، أما الحوت الأزرق فأكبر منه بكثير'],['القرش الأبيض الكبير: نحو 4 m طولاً','هذا قرش كبير، لكن الحوت الأزرق أكبر منه بمرات']),
 pts:['يتراوح حجم الكائنات الحية البحرية من <b>البكتيريا</b> و<b>العوالق</b> <span class="en">Plankton</span> المجهرية، وصولاً إلى أكبر حيوان على وجه الأرض: <b>الحوت الأزرق</b>.',
  '<b>المنتجات البحرية</b> (العوالق النباتية والطحالب الكبيرة والنباتات البحرية) ضرورية للإنتاجية الأولية للبيئة البحرية، وهي تدعم كائنات حية أخرى كثيرة.',
  'في هذا الموضوع نقارن خصائص <b>ثماني مجموعات</b> من الكائنات البحرية، ونستكشف <b>الأهمية البيئية والاقتصادية</b> لكل مجموعة.',
  'ونستخدم أمثلة لكائنات تؤدي أدواراً أساسية في مواطنها: نجم البحر المكلّل بالأشواك، والأنشوجة البيروفية، وطحلب الكِلْب، والحشائش البحرية.'],
 figTop:'<div class="plate" style="padding:6px 8px;background-image:none">'+sizeRulerSVG()+'</div>',gap:9,lw:430,fs:19,
 note:'<ul><li>كتاب الطالب ص١٢٥ (بداية القسم ٤-٢): «هناك تنوع هائل في الكائنات الحية البحرية؛ إذ يتراوح حجمها من البكتيريا والعوالق المجهرية وصولاً إلى أكبر حيوان على وجه الأرض، الحوت الأزرق، الذي يمكن أن تصل كتلته إلى 180 000 kg وطوله إلى ما يزيد على 30 m والذي يوجد منه في سلطنة عمان في بحر العرب وبحر عمان.» والمنتجات البحرية ضرورية للإنتاجية الأولية. الأرقام والعبارات من النص.</li><li>مقياس الأحجام في الرسم تدرّجي وليس بأرقام (الكتاب لا يذكر أحجام المجموعات الأخرى).</li></ul>'});

/* 5 the eight groups and what each one means (student book p. 125, «مصطلحات علمية») */
slide({id:'eight',ch:0,title:'المجموعات الرئيسية الثماني',tag:'اضغط لتظهر',
 html:function(){
  var Q=GRP.map(function(g){ return ['<span class="gq">'+grpIcon(g.k,34)+'<b>'+g.ar+'</b> <span class="en">'+g.en+'</span></span>',g.def] });
  return '<div class="col grow" style="gap:8px;justify-content:center"><div class="sm" style="font-size:19px;color:var(--muted)">ما المقصود بكل مجموعة؟ اضغط على الاسم ليظهر تعريفها كما في الكتاب.</div>'+cardsHTML(Q,'two qa')+'</div>';
 },
 init:function(el){ bindCards(el,function(){}) },
 note:'<ul><li>كتاب الطالب ص١٢٥ («مصطلحات علمية» وقائمة المجموعات الثماني). الوصف بنص الكتاب؛ وتعريف العوالق النباتية بحسب الهدف ٤-٦ (ص١٢٧ في الكتاب: العوالق النباتية منتجات تحصل على غذائها بالتمثيل الضوئي).</li><li>الأسئلة المقابلة في ملف الأسئلة: «ما المقصود بالمجموعات الرئيسية الثمانية للكائنات الحية البحرية؟».</li></ul>'});
