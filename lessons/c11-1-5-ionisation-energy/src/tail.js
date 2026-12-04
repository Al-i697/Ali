/* ---------- final ticket, summary and homework, then start ---------- */
(function(){
  var items=[
   {q:'ما المعادلة التي تمثّل طاقة التأيّن الأولى للصوديوم؟',opts:[{t:ieEq('Na',1),ok:true,why:'نزع إلكترون واحد من ذرة غازية متعادلة: Na(g) ← Na⁺(g) + e⁻'},{t:ieEq('Na',2),why:'هذه طاقة التأيّن الثانية: تبدأ من الأيون +1'},{t:'<span class="num lbl eq">Na(s) → Na<sup>+</sup>(g) + e<sup>−</sup></span>',why:'يجب أن تكون الذرة في الحالة الغازية (g) لا الصلبة'}]},
   {q:'أي العناصر الآتية له أقل طاقة تأيّن أولى؟',opts:[{t:'K',ok:true,why:'الأبعد عن النواة والأكثر حجباً بين الثلاثة'},{t:'Na',why:'أعلى من البوتاسيوم لأنه أصغر حجماً'},{t:'Li',why:'الأعلى بين الثلاثة'}]},
   {type:'num',q:'ما رقم المجموعة لعنصر طاقاته المتتالية (kJ/mol): 496، 4563، 6913، 9544؟',unit:'',ans:1,tol:.01,why:'قفزة كبيرة بعد الإلكترون الأول: إلكترون واحد في المستوى الخارجي',hint:'أين القفزة الكبيرة؟'},
   {q:'ما سبب انخفاض طاقة التأيّن الأولى من Be إلى B؟',opts:[{t:'إلكترون B الأخير في فلك 2p الأبعد قليلاً عن النواة',ok:true,why:'نزعه أسهل من نزع إلكترون 2s'},{t:'شحنة نواة البورون أقل من شحنة نواة البريليوم',why:'للبورون بروتون إضافي'},{t:'البورون يقع في دورة أخرى غير دورة البريليوم',why:'العنصران في الدورة الثانية'}]},
   {q:'لماذا طاقة التأيّن الأولى للأكسجين أقل من النيتروجين؟',opts:[{t:'لأن في أحد أفلاك 2p زوج إلكترونات متنافرة فينزع أحدهما بسهولة',ok:true,why:'التنافر بين الإلكترونين في الفلك نفسه'},{t:'لأن للنيتروجين مستوى طاقة رئيسياً إضافياً عن الأكسجين',why:'العنصران في الدورة الثانية'},{t:'لأن شحنة نواة الأكسجين أقل من شحنة نواة النيتروجين',why:'للأكسجين شحنة نووية أكبر'}]}
  ];
  slide({id:'final',ch:5,title:'تذكرة الخروج النهائية',tag:'تذكرة خروج',
   html:function(){return ticketHTML(items)},
   init:function(el){bindTicket(el,items,'final')},
   note:'<ul><li>الإجابات: Na(g) → Na⁺(g) + e⁻، K، ١، إلكترون B الأخير في 2p، التنافر بين زوج إلكترونات في فلك 2p للأكسجين.</li></ul>'});
})();

slide({id:'hw',ch:5,title:'ماذا تعلّمنا؟ والواجب',
 html:function(){
  var hw=['كتاب الطالب ص<bdi dir="ltr">40–45</bdi>: الأسئلة ١٢ إلى ١٨','كتاب الطالب ص<bdi dir="ltr">47–49</bdi>: نهاية الوحدة (الأسئلة ٤ و٥ و٧ و٨)','كتاب النشاط ص<bdi dir="ltr">27–28</bdi>: النشاط ١-٥ (الأسئلة ١ إلى ٧)','كتاب النشاط ص<bdi dir="ltr">29–32</bdi>: النشاط ١-٦، وأسئلة نهاية الوحدة (٣ و٤ و٥)'];
  return `<div class="col grow" style="gap:14px;flex-direction:row">
   <div class="panel dark" style="flex:1;padding:20px 26px"><h3 style="margin:0 0 10px;font-family:var(--font-display);font-size:30px;color:var(--accent)">خلاصة الدرس</h3>
    <ul style="margin:0;padding-inline-start:26px;font-size:22px;line-height:1.55"><li><b>طاقة التأيّن الأولى</b>: الطاقة اللازمة لنزع إلكترون واحد من كل ذرة في مول من الذرات الغازية لتكوين أيونات +1.</li><li>تُكتب بمعادلة مع رموز الحالة، مثل <b class="num">Na(g) → Na<sup>+</sup>(g) + e<sup>−</sup></b>.</li><li>تقل بزيادة <b>نصف القطر</b> و<b>الحجب</b>، وتزداد بزيادة <b>الشحنة النووية</b>.</li><li>القفزة الكبيرة في طاقات التأيّن المتتالية تدلّ على <b>المستوى الخارجي</b> ورقم المجموعة.</li><li>تزداد عبر الدورة وتقل نزولاً في المجموعة، مع شذوذ <b>Be→B</b> و<b>N→O</b>.</li></ul></div>
   <div class="col" style="width:430px;flex:none;gap:12px"><div class="panel" style="padding:12px 18px"><h3 style="margin:0 0 6px;font-family:var(--font-display);font-size:26px">الواجب</h3><div class="steps" style="gap:6px">${hw.map(function(h,i){return `<button type="button" class="stp" style="padding:5px 12px;font-size:18px"><span class="sn">${ar(i+1)}</span><span>${h}</span></button>`}).join('')}</div></div>
    <div class="panel" style="padding:8px 16px"><div class="sm" style="font-size:19px;color:var(--cyan);font-weight:800">الدرس التالي</div><p style="margin:0;font-size:20px;line-height:1.35">الوحدة ١: الروابط الأيونية والتساهمية (الدرس التالي حسب خطة المعلم)</p></div></div></div>`;},
 init:function(el){ $$('.stp',el).forEach(function(b,i){b.addEventListener('click',function(){var on=b.classList.toggle('final'); $('.sn',b).textContent=on?'✓':ar(i+1)})}) },
 note:'<ul><li>الواجب مقترح من أسئلة الكتب: كتاب الطالب ص٤٠–٤٥ (الأسئلة ١٢–١٨) وأسئلة نهاية الوحدة ٤ و٥ و٧ و٨، وكتاب النشاط ص٢٧–٣٢. اضغط على البند لتظليله.</li><li>عنوان الدرس التالي يُحدّده المعلم.</li></ul>'});
