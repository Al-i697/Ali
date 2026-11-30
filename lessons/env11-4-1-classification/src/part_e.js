/* ---------- part E: practice for the exam: past-exam questions and the exit ticket, questions of the training exam and the final exam 2024/2025, exit ticket, summary and homework ---------- */

/* 20 training exam 2024/2025: question 2 (order of the ranks) and question 14 (an error in a drawing) */
slide({id:'exA',ch:5,title:'الاختبار التجريبي 2024/2025 (1)',tag:'اختر',
 html:function(){
  return '<div style="display:flex;gap:18px;flex:1;align-items:stretch"><div class="col" style="flex:1;min-width:0;gap:10px;justify-content:center">'+
   mcqPanel('q2','س2: ما الترتيب الصحيح للتسلسل الهرمي التصنيفي، من الأكبر إلى الأصغر؟',[{t:'النطاق، المملكة، الشعبة، الطائفة، الرتبة، العائلة، الجنس، النوع'},{t:'المملكة، النطاق، الطائفة، الشعبة، الرتبة، العائلة، الجنس، النوع'},{t:'النطاق، المملكة، الشعبة، الرتبة، الطائفة، العائلة، الجنس، النوع'},{t:'النطاق، المملكة، الجنس، الشعبة، الطائفة، الرتبة، العائلة، النوع'}])+'</div>'+
   '<div class="col" style="flex:1;min-width:0;gap:10px;justify-content:center">'+mcqPanel('q14','س14: يمثّل الشكل رسماً بيولوجياً رسمه أحد الطلبة لإحدى الأسماك. ما الخطأ الذي وقع فيه الطالب عند رسمه للسمكة؟',[{t:'لم يترك حيّزاً على الجانبين لكتابة المسمّيات'},{t:'كتب مسمّى العيّنة في أسفل الورقة'},{t:'ترك حيّزاً على الجانبين لكتابة المسمّيات'},{t:'أضاف المسمّيات والسمات الملاحظة للسمكة'}],'<div class="plate" style="padding:0;background-image:none;overflow:hidden;border-radius:10px;border:2px solid #0E2B45;width:68%;margin:0 auto">'+fishSVG('full')+'</div>')+'</div></div>';
 },
 init:function(el){
  bindMcqPanels(el,[['q2',[{t:'',ok:true,why:'صح: من النطاق (الأكبر) إلى النوع (الأصغر)'},{t:'',why:'النطاق أكبر من المملكة'},{t:'',why:'الطائفة تأتي قبل الرتبة'},{t:'',why:'الجنس قبل النوع مباشرة'}]],['q14',[{t:'',ok:true,why:'صح: الرسم يملأ الورقة فلا حيّز للمسمّيات'},{t:'',why:'كتابة مسمّى العيّنة في أعلى الورقة هي المطلوبة'},{t:'',why:'ترك الحيّز هو الصواب، فليس خطأ'},{t:'',why:'إضافة المسمّيات والسمات المُلاحظة هي المطلوبة'}]]]);
 },
 note:'<ul><li>الاختبار التجريبي (الدور الأول) للعام الدراسي ٢٠٢٤/٢٠٢٥: السؤال ٢ (ترتيب التسلسل الهرمي)، والسؤال ١٤ (الشكل رسم بيولوجي لسمكة رسمه أحد الطلبة: الخطأ أنه لم يترك حيّزاً على الجانبين لكتابة المسمّيات). الإجابات من ملف الأسئلة وتوافق الكتاب (ص١٢١ و١٢٣).</li><li>الرسم في س١٤ بالكود (من عندي) على نمط الشكل: سمكة تملأ الورقة بلا مسمّيات.</li><li>اختيار الإجابة يظهر تعليقاً؛ الإجابة الصحيحة تُغلق السؤال.</li></ul>'});

/* 21 training exam 2024/2025 question 3 and final exam 2024/2025 question 10 (hierarchies) */
slide({id:'exB',ch:5,title:'الاختبار 2024/2025: جداول التصنيف',tag:'اضغط لتظهر',
 html:function(){
  /* rows [rank, value, mark]: mark 'blank' = a gap to fill (an empty box), 'ask' = a name whose level is asked (the rank shows ؟); both are outlined */
  function lad(rows){ return ladderHTML(rows.map(function(r,i){ return {a:r[2]==='ask'?'؟':RANKS[i][0],e:r[2]==='ask'?'':RANKS[i][1],v:r[2]==='blank'?'&nbsp;':r[1],w:100-i*6,hl:!!r[2]} }),{}).replace('class="ladder"','class="ladder sm"') }
  var shark=BLUE_SHARK.map(function(v,i){ return [RANKS[i][0],v,i<3||i===4?'blank':''] }); shark[3][2]='';   /* the gaps: domain, kingdom, phylum, order (rows 1, 2, 3, 5) */
  var sard=['حقيقية النوى','الحيوانية','الحبليات','العظمية','صابوغيات','رنكات','<span class="lat">Sardina</span>','<span class="lat">pilchardus</span>'].map(function(v,i){ return [RANKS[i][0],v,i%2?'ask':''] });
  var Q=[['س3 (الاختبار التجريبي): اكتب اسم الكائن الحي (القرش الأزرق) باستخدام نظام التسمية الثنائية يدوياً. ثم أكمل: النطاق، المملكة، الشعبة، الرتبة. <span style="display:block;font-size:.8em;font-weight:500;margin-top:2px">(الفراغات الأربعة المحاطة في الشكل 3-1)</span>','<span class="lat hand"><span class="w">Prionace</span> <span class="w">glauca</span></span> · النطاق: حقيقية النوى · المملكة: الحيوانية · الشعبة: الحبليات · الرتبة: قرشيات الشكل'],
   ['س10 (الاختبار النهائي): حدّد من الشكل 10-1 المستوى التصنيفي لكل من: الحيوانية، العظمية، رنكات، <span class="lat">pilchardus</span>. <span style="display:block;font-size:.8em;font-weight:500;margin-top:2px">(الأسماء المحاطة في الشكل)</span>','المملكة: الحيوانية · الطائفة: العظمية · العائلة: رنكات · النوع: <span class="lat">pilchardus</span>']];
  return '<div style="display:flex;gap:16px;flex:1;align-items:stretch"><div class="col" style="width:300px;flex:none;gap:6px;justify-content:center"><div class="sm" style="text-align:center;font-size:15px">الشكل 3-1: القرش الأزرق <span class="lat">Prionace glauca</span></div>'+lad(shark)+'</div>'+
   '<div class="col" style="width:300px;flex:none;gap:6px;justify-content:center"><div class="sm" style="text-align:center;font-size:15px">الشكل 10-1: السردين <span class="lat">Sardina pilchardus</span></div>'+lad(sard)+'</div>'+
   '<div class="col grow" style="gap:10px;justify-content:center;min-width:0">'+cardsHTML(Q,'qa')+'</div></div>';
 },
 init:function(el){ bindCards(el,function(){}) },
 note:'<ul><li>الاختبار التجريبي (الدور الأول) ٢٠٢٤/٢٠٢٥ السؤال ٣ (القرش الأزرق؛ الإجابة: <em>Prionace glauca</em> بخط تحت كل كلمة، وحقيقية النوى، الحيوانية، الحبليات، قرشيات الشكل) والاختبار النهائي (الدور الأول) ٢٠٢٤/٢٠٢٥ السؤال ١٠ (سمك السردين <em>Sardina pilchardus</em>؛ الإجابة: المملكة الحيوانية، الطائفة العظمية، العائلة رنكات، النوع <em>pilchardus</em>). الإجابات من ملف الأسئلة وتوافق الكتاب.</li><li>الشكلان بالكود (من عندي) على نمط شكلي الاختبار، وقد عُدّلا بعد ملاحظة المعلم (المطلوب غير واضح): في الشكل ٣-١ أسماء الرتب ظاهرة والفراغات الأربعة (النطاق، المملكة، الشعبة، الرتبة) محاطة بالأحمر لتُكتب؛ وفي الشكل ١٠-١ الأسماء الأربعة المطلوبة محاطة والمستوى مخفي (؟) ليحدّده الطالب. ترتيب الأسماء في الشكل ٣-١ من الكتاب (الشكل ١-٤).</li></ul>'});

/* 22 questions on the names (written on the pattern of final exam 2024/2025 question 9; training exam 2024/2025 question 24 b) */
slide({id:'exC',ch:5,title:'أسئلة على الأسماء العلمية',tag:'اختر',
 html:function(){
  return '<div style="display:flex;gap:18px;flex:1;align-items:stretch"><div class="col" style="flex:1;min-width:0;gap:10px;justify-content:center">'+
   mcqPanel('q9','على نمط س9 (الاختبار النهائي): ما الكتابة الصحيحة للاسم الثنائي للدب الأسود الآسيوي (الجنس Ursus والنوع thibetanus) عند الطباعة؟',[{t:'<span class="lat">Ursus thibetanus</span>'},{t:'<span class="lat">Ursus Thibetanus</span>'},{t:'<span class="lat">ursus thibetanus</span>'},{t:'<span class="lat">ursus Thibetanus</span>'}])+'</div>'+
   '<div class="col" style="flex:1;min-width:0;gap:10px;justify-content:center">'+mcqPanel('q24','س24 (ب) (الاختبار التجريبي): ما جنس الكائن البحري <span class="lat">Eumetopias jubatus</span>؟',[{t:'<span class="lat">Eumetopias</span>'},{t:'<span class="lat">Jubatus</span>'},{t:'<span class="lat">Eumetopias jubatus</span>'},{t:'<span class="lat">Jubatus eumetopias</span>'}])+'</div></div>';
 },
 init:function(el){
  bindMcqPanels(el,[['q9',[{t:'',ok:true,why:'صح: الجنس بحرف كبير والنوع بحرف صغير، ومائل عند الطباعة'},{t:'',why:'النوع يُكتب بحرف صغير'},{t:'',why:'الجنس يُكتب بحرف كبير'},{t:'',why:'الجنس بحرف كبير والنوع بحرف صغير'}]],['q24',[{t:'',ok:true,why:'صح: الجنس هو الجزء الأول من الاسم الثنائي'},{t:'',why:'<em>jubatus</em> هو النوع، وليس الجنس'},{t:'',why:'هذا هو الاسم الثنائي كله (الجنس والنوع)'},{t:'',why:'الجنس يأتي أولاً ثم النوع'}]]]);
 },
 note:'<ul><li>السؤال الأول على نمط السؤال ٩ في الاختبار النهائي (الدور الأول) ٢٠٢٤/٢٠٢٥ (الخيارات الأربعة نفسها: <em>Ursus thibetanus</em> بحروف كبيرة وصغيرة)؛ <b>صيغة السؤال كُتبت من عندي</b> لأن ملف الأسئلة كتب لها نصّاً لا يطابق الخيارات (عن العلاقة التكافلية). السؤال الثاني السؤال ٢٤ (ب) من الاختبار التجريبي: جنس <em>Eumetopias jubatus</em> هو <em>Eumetopias</em>.</li><li>الإجابات توافق قاعدة الكتاب ص١٢١–١٢٢ (الجنس أولاً بحرف كبير، والنوع بحرف صغير، والمائل عند الطباعة).</li></ul>'});

/* 23 final exam 2024/2025: drawing questions (15 and 16) and the function of the pectoral fin (12) */
slide({id:'exD',ch:5,title:'الاختبار النهائي 2024/2025: الرسم والزعانف',tag:'اضغط لتظهر',
 html:function(){
  var Q=[['س15 و16: توضح الصورة سمكة (أو حوتاً). ارسم رسماً بيولوجياً صحيحاً لها، مستوفياً ثلاثة شروط للرسم البيولوجي على الأقل.','(اذكر ثلاثة) خطوط متصلة واضحة · عدم التظليل · مقياس رسم مناسب وحجم أكبر من نصف المساحة · دقة رسم السمات (كالزعانف) والعلامات المميزة · ترك حيّز على الجانبين لكتابة المسمّيات · خطوط مسمّيات أفقية مرسومة بالمسطرة.'],
   ['س12 (ب): اذكر وظيفة واحدة للزعنفة الصدرية في السمكة العظمية.','الاستدارة · التوازن · التوقف · السباحة (إحداها).']];
  return '<div style="display:flex;gap:18px;flex:1;align-items:stretch"><div class="col" style="width:350px;flex:none;justify-content:center">'+photoFrame('snapper',{h:250,ar:'الصورة (س15 وس16)',pos:'42% 50%'})+'</div>'+
   '<div class="col grow" style="gap:10px;justify-content:center;min-width:0"><div class="exstrip"><div class="tg">الاختبار النهائي<small>2024/2025</small></div><p>أسئلة الرسم البيولوجي من أكثر ما يأتي في الاختبار.<span>اضغط على السؤال لتظهر الإجابة النموذجية.</span></p></div>'+cardsHTML(Q,'qa')+'</div></div>';
 },
 init:function(el){ bindCards(el,function(){}) },
 note:'<ul><li>الاختبار النهائي (الدور الأول) ٢٠٢٤/٢٠٢٥: السؤالان ١٥ و١٦ (رسم بيولوجي صحيح لسمكة / حوت من صورة مع ثلاثة شروط على الأقل) والسؤال ١٢ (ب) (وظيفة الزعنفة الصدرية). الإجابات من ملف الأسئلة وتوافق الكتاب ص١٢٣ وص١٣٣.</li><li>السؤال ١٢ بتفاصيله في درس الأسماك العظمية (الدرس التالي)؛ صورة السؤال ١٥ في الاختبار سمكة حمراء ملتقطة من كتاب آخر لم تُنسخ، فعُرضت بدلها صورة سمكة النهاش الأحمر (ويكيميديا كومنز، CC BY-SA 3.0).</li></ul>'});

/* 24 exit ticket (ours) */
ticketSlide({id:'tk',ch:5,title:'تذكرة الخروج',tag:'تذكرة خروج',
 items:[
  {q:'أيّ هذه الأسماء العلمية مكتوب بطريقة صحيحة عند الطباعة؟',opts:[{t:'<span class="lat">Spheniscus mendiculus</span>',ok:true,why:'الجنس بحرف كبير والنوع بحرف صغير'},{t:'<span class="lat">spheniscus mendiculus</span>',why:'الجنس يبدأ بحرف كبير'},{t:'<span class="lat">Spheniscus Mendiculus</span>',why:'النوع يبدأ بحرف صغير'}]},
  {q:'ما الذي يحدّد النوع عند استخدام مفتاح التشعيب الثنائي؟',opts:[{t:'سلسلة من الاختيارات بين سمات مميزة بديلة',ok:true,why:'نختار في كل خطوة بين سمتين إلى أن يتحدد النوع'},{t:'عدد الأفراد الذين نراهم من هذا النوع في المحيط',why:'لا علاقة للعدد بتحديد النوع'},{t:'اسم عالم الأحياء الذي اكتشف هذا النوع أولاً',why:'التحديد يتم بسمات الكائن'}]},
  {type:'num',q:'كم مجموعة تصنيفية في التسلسل الهرمي التصنيفي من النطاق إلى النوع؟',unit:'مجموعات',ans:8,tol:0,why:'النطاق، المملكة، الشعبة، الطائفة، الرتبة، العائلة، الجنس، النوع',hint:'عُدّ الأسماء من النطاق إلى النوع'},
  {q:'أيّ مما يأتي يجوز في الرسم البيولوجي؟',opts:[{t:'خطوط مسمّيات أفقية مرسومة بالمسطرة',ok:true,why:'خطوط المسمّيات أفقية وتُرسم بالمسطرة'},{t:'تظليل أجزاء الجسم لإظهار العمق والحجم',why:'التظليل غير مسموح'},{t:'كتابة المسمّيات داخل الجسم بخطوط مائلة',why:'المسمّيات على الجانبين بخطوط أفقية'}]}],
 note:'<ul><li>الإجابات: <em>Spheniscus mendiculus</em>، سلسلة اختيارات بين سمات مميزة، ٨ مجموعات، خطوط المسمّيات الأفقية المسطّرة. الأسئلة من عندي على الهدفين ٤-١ إلى ٤-٤.</li></ul>'});

/* 25 summary (student book p. 145), self-assessment (p. 153) and homework */
slide({id:'hw',ch:5,title:'ماذا تعلّمنا؟ والواجب',
 html:function(){
  var S=['يمكن تصنيف الكائنات الحية باستخدام <b>التسلسل الهرمي التصنيفي</b>: النطاق، المملكة، الشعبة، الطائفة، الرتبة، العائلة، الجنس، النوع.',
   'يُشار إلى الأنواع بـ<b>التسمية الثنائية</b> (الجنس ثم النوع) وبخط <b>مائل</b>.',
   'يمكن استخدام <b>مفتاح التشعيب الثنائي</b> لتحديد النوع باستخدام الخصائص الجسمية.',
   '<b>الرسوم البيولوجية</b> تسجّل صورة العيّنة وسماتها وتراكيبها المهمة: بخطوط واضحة متصلة وبمقياس مناسب، وتُضاف إليها مسمّيات السمات الرئيسية (ويمكن إضافة شروح عند الحاجة).'];
  var SA=['أصف تصنيف الأنواع في التسلسل الهرمي التصنيفي','أصف وأستخدم نظام التسمية الثنائية لتسميات الأنواع','أصمّم وأستخدم مفاتيح التشعيب الثنائية البسيطة','أسجّل ملاحظات وأنفّذ رسوماً بيولوجية لكائنات بحرية رئيسية'];
  var hw=['كتاب الطالب ص<bdi dir="ltr">124</bdi>: الأسئلة 1 و2 و3 (ص<bdi dir="ltr">143</bdi> للسؤال 3)','كتاب النشاط ص<bdi dir="ltr">140–145</bdi>: نشاط 4-1 كاملاً','كتاب الطالب ص<bdi dir="ltr">147–148</bdi>: نهاية الوحدة، السؤالان 1 و4','كتاب النشاط ص<bdi dir="ltr">157–158</bdi>: نهاية الوحدة، السؤال 1'];
  return '<div class="col" style="flex:1;gap:12px;flex-direction:row"><div class="col" style="flex:1;min-width:0;gap:10px"><div class="panel dark" style="flex:none;padding:10px 20px"><h3 style="margin:0 0 2px;font-family:var(--font-display);font-size:24px">خلاصة الدرس</h3><ul style="margin:0;padding-inline-start:24px;font-size:17px;line-height:1.4">'+S.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul></div>'+
   '<div class="panel hw3" style="padding:8px 14px"><h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:22px">الواجب</h3><div class="steps" style="gap:4px">'+hw.map(function(h,i){return '<button type="button" class="stp" style="padding:4px 10px;font-size:16px"><span class="sn">'+ar(i+1)+'</span><span>'+h+'</span></button>'}).join('')+'</div></div></div>'+
   '<div class="panel" style="width:470px;flex:none;padding:10px 14px"><h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:23px">قائمة التقييم الذاتي</h3><div class="sm" style="font-size:14px;margin-bottom:3px">اضغط لتغيير الحالة: أحتاج جهداً · أقترب · واثق · أراجع</div>'+SA.map(function(r,i){return '<div class="sa" data-i="'+i+'" style="display:flex;gap:7px;align-items:center;margin:8px 0"><button type="button" class="pill sab" style="min-width:82px;min-height:34px;font-size:14px">—</button><span style="font-size:17px;line-height:1.3">'+r+' <b class="num">(4-'+(i+1)+')</b></span></div>'}).join('')+'</div></div>';
 },
 init:function(el){
  var ST=['—','أحتاج جهداً','أقترب','واثق','أراجع'];
  $$('.sab',el).forEach(function(b){ var k=0; b.addEventListener('click',function(){ k=(k+1)%ST.length; b.textContent=ST[k]; b.classList.toggle('on',k>0) }) });
  $$('.stp',el).forEach(function(b,i){ b.addEventListener('click',function(){ var on=b.classList.toggle('final'); $('.sn',b).textContent=on?'✓':ar(i+1) }) });
 },
 note:'<ul><li>الخلاصة من «ملخّص» الوحدة في كتاب الطالب ص١٤٥ (الفقرات الثلاث الأولى التي تخص هذا الدرس) بتصرف يسير؛ وقائمة التقييم الذاتي من كتاب الطالب ص١٥٣ (الأهداف ٤-١ إلى ٤-٤). الواجب من عندي: عدّله حسب خطة الصف (لا يوجد دليل معلم). اضغط على بند الواجب لتظليله.</li><li>الاستقصاء العملي ٤-١ ودراسات الحالة في فصل «إثراء» بعد هذه الشريحة، ولا تدخل الاختبار.</li></ul>'});
