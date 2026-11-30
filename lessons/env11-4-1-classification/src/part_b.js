/* ---------- part B: the taxonomic hierarchy (student book p. 121, figure 1-4; question 1 p. 124; activity book activity 4-1) ---------- */

/* 5 the taxonomic hierarchy with the blue shark (student book p. 121, figure 1-4) */
explain({id:'hier1',ch:1,title:'التسلسل الهرمي التصنيفي',tag:'اضغط لتظهر',
 lead:{q:'أي هذه المجموعات أكبر: الجنس أم العائلة أم النوع؟',
  opts:[{t:'العائلة، فهي تضم عدة أجناس متشابهة',ok:true,why:'صح: الجنس يضم أنواعاً، والعائلة تضم أجناساً'},{t:'الجنس، فهو يضم عدة عائلات متشابهة',why:'العكس: العائلة هي التي تضم عدة أجناس'},{t:'النوع، فهو يضم الأجناس المتشابهة كلها',why:'النوع هو أصغر مجموعة في التسلسل'}]},
 leadTop:true,leadRow:true,pgrid:true,gap:10,
 figTop:'<div data-pt>'+dfcHTML({t:'التسلسل الهرمي التصنيفي',en:'Taxonomic hierarchy',sm:true,h:'تصنيف نوع من أنواع الكائنات الحية عن طريق وصف النطاق، والمملكة، والشعبة، والطائفة، والرتبة، والعائلة، والجنس، والنوع.'})+'</div>',
 pts:['يُفرز كل نوع ضمن مجموعات متشابهة تسمى <b>الأصنوفات</b> <span class="en">Taxa</span>: الأنواع في <b>جنس</b>، والأجناس في <b>عائلة</b>، ثم رتبة فطائفة فشعبة فمملكة فنطاق.',
  'كلما نزلنا في السلّم من النطاق نحو النوع <b>قلّ عدد الأنواع</b> في المجموعة وزاد التشابه بينها.',
  'يوضّح <b>الشكل 1-4</b> التسلسل الهرمي التصنيفي للقرش الأزرق <span class="lat">Prionace glauca</span>.'],
 fig2:photoFrame('shark',{h:104,lat:'Prionace glauca',ar:'القرش الأزرق',pos:'50% 55%'})+
   ladderHTML(RANKS.map(function(r,i){ return {a:r[0],e:r[1],v:BLUE_SHARK[i],w:100-i*5} }),{step:function(i){ return Math.floor(i/2)+1 }}),
 fw:420,sync:true,
 note:'<ul><li>كتاب الطالب ص١٢١: تصنيف الكائنات الحية فرع مهم من علم الأحياء؛ التسلسل الهرمي التصنيفي يفرز كل نوع ضمن سلسلة من مجموعات الكائنات المتشابهة (الأصنوفات): تُجمَّع الأنواع المتشابهة في جنس، وهو بدوره مع غيره في عائلة، ثم رتبة، ثم طائفة، ثم شعبة، ثم مملكة، ثم نطاق. الشكل ١-٤: التسلسل الهرمي للقرش الأزرق (حقيقيات النوى، الحيوانية، الحبليات، الغضروفية، قرشيات الشكل، القروشية، <em>Prionace</em>، <em>glauca</em>).</li><li>النقطة الثالثة (قلّة الأنواع وزيادة التشابه كلما نزلنا) استنتاج من عندي لتوضيح السلّم. سؤال البداية من عندي.</li><li>الصورة: القرش الأزرق من ويكيميديا كومنز (CC BY-SA 4.0).</li><li>الأرقام ١–٤ للنقاط تُظهر صفّين من الرتب في كل نقرة.</li></ul>'});

/* 5b the taxonomic pyramid: the further down, the fewer species in the group and the more alike they are (teacher's request) */
explain({id:'pyr',ch:1,title:'الهرم التصنيفي: من العام إلى الخاص',tag:'اضغط لتظهر',
 lead:{q:'أي مجموعة تكون كائناتها أكثر تشابهاً؟',
  opts:[{t:'الجنس',ok:true,why:'صح: الجنس يضم أنواعاً قليلة متشابهة جداً'},{t:'النطاق',why:'بل النطاق أكبر مجموعة وأفرادها أكثر اختلافاً'},{t:'المملكة',why:'المملكة كبيرة، وأفرادها مختلفون كثيراً'}]},
 leadTop:true,leadRow:true,gap:8,fs:18,
 pts:['في <b>أعلى الهرم</b> مجموعة ضخمة (النطاق) تضم أنواعاً كثيرة جداً ومختلفة.',
  'كلما نزلنا في السلّم من النطاق نحو النوع <b>قلّ عدد الأنواع</b> في المجموعة.',
  'وكلما نزلنا <b>زاد التشابه</b> بين الأنواع في المجموعة.',
  'في الأسفل <b>النوع</b>: أصغر مجموعة، ويُكتب اسمه العلمي من الجنس والنوع.'],
 fig2:pyramidHTML(),fw:742,sync:true,
 note:'<ul><li>الفكرة (كلما نزلنا في السلّم من النطاق نحو النوع قلّ عدد الأنواع في المجموعة وزاد التشابه بينها) بصياغة المعلم، وتوضّح ما في كتاب الطالب ص١٢١ عن تجميع الأنواع المتشابهة في جنس ثم عائلة فرتبة فطائفة فشعبة فمملكة فنطاق. أسماء الرتب والقرش الأزرق من الشكل ١-٤.</li><li>رسم الهرم بالكود، والكائنات المرسومة تخطيطية للتوضيح وأعدادها غير دقيقة. السهمان يظهران مع النقطتين الثانية والثالثة.</li></ul>'});

/* 6 put the ranks in order (our own activity on student book p. 121) */
slide({id:'rankord',ch:1,title:'رتّب المجموعات التصنيفية',tag:'رتّب',
 html:function(){
  var cells=RANKS.map(function(r,i){ return '<div class="mslot slot" data-k="'+(i+1)+'" style="min-height:62px;justify-content:center"><span class="ph" style="font-size:21px">'+(i+1)+'</span></div>' }).join('');
  return '<div class="col grow" style="gap:12px;justify-content:center">'+
   '<div class="panel" style="padding:10px 20px"><p class="lead" style="font-size:23px;margin:0 0 4px">رتّب المجموعات من <b>الأكبر</b> (رقم 1) إلى <b>الأصغر</b> (رقم 8).</p><div class="sm" style="font-size:18px">اسحب كل مجموعة إلى مكانها، أو اضغط عليها ثم اضغط على الخانة.</div></div>'+
   '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;direction:rtl">'+cells+'</div>'+
   '<div id="tray" class="tray"></div><div class="fb" style="min-height:28px;text-align:center"></div>'+
   '<div class="gbar hide" id="gb" style="font-size:21px;line-height:1.5">النطاق ← المملكة ← الشعبة ← الطائفة ← الرتبة ← العائلة ← الجنس ← النوع</div></div>';
 },
 init:function(el){
  bindMatch(el,RANKS.map(function(r,i){ return [String(i+1),r[0]+' <span class="en">'+r[1]+'</span>'] }).sort(function(a,b){ return (a[0]*7)%11-(b[0]*7)%11 }),{more:'صح! كمّل',done:'ممتاز! هذا هو ترتيب التسلسل الهرمي التصنيفي',bad:'ليس هنا: فكّر أيّ المجموعات أكبر'});
 },
 note:'<ul><li>نشاط من عندي على الترتيب الوارد في كتاب الطالب ص١٢١ (النطاق، المملكة، الشعبة، الطائفة، الرتبة، العائلة، الجنس، النوع)، ويتصل بالسؤال ١ من أسئلة نهاية الوحدة (ص١٤٧) واختبار تجريبي ٢٠٢٤/٢٠٢٥ (ما الترتيب الصحيح من الأكبر إلى الأصغر؟).</li><li>يمكن للطلاب ابتكار جملة تساعد على الحفظ (من عندي، ليست من الكتاب).</li></ul>'});

/* 7 classify the Galapagos penguin (student book question 1, table 2-4 on p. 124) */
slide({id:'hier2',ch:1,title:'كوّن تصنيف بطريق جالاباجوس',tag:'اسحب',
 html:function(){
  var rows=RANKS.map(function(r,i){
    return '<div class="rkrow"><div class="rkn">'+r[0]+' <span class="en">'+r[1]+'</span></div><div class="mslot slot" data-k="'+(i+1)+'" style="min-height:48px;justify-content:center"><span class="ph" style="font-size:19px">؟</span></div></div>';
  }).join('');
  return '<div style="display:flex;gap:22px;flex:1;align-items:stretch">'+
   '<div class="col" style="width:330px;flex:none;gap:10px;justify-content:center">'+photoFrame('penguin',{h:200,lat:'Spheniscus mendiculus',ar:'بطريق جالاباجوس'})+
   '<div class="panel" style="padding:10px 14px;font-size:19px;line-height:1.45">استخدم المجموعات الظاهرة تحت لتكمل <b>التسلسل الهرمي التصنيفي</b> للبطريق.</div></div>'+
   '<div class="col grow" style="gap:8px;justify-content:center"><div class="rkrows">'+rows+'</div><div id="tray" class="tray"></div><div class="fb" style="min-height:26px;text-align:center"></div>'+
   '<div class="gbar hide" id="gb" style="font-size:20px;line-height:1.45">الاسم الثنائي: '+sciName('Spheniscus','mendiculus')+'</div></div></div>';
 },
 init:function(el){
  var it=PENGUIN.map(function(p,i){ return [String(i+1),p[0]+(p[0]===p[1]?'':' <span class="en">'+p[1]+'</span>')] });
  var order=[3,0,6,2,5,1,7,4]; /* a fixed shuffle of the chips */
  bindMatch(el,order.map(function(i){ return it[i] }),{more:'صح! كمّل',done:'ممتاز! أكملت التسلسل الهرمي',bad:'ليس هنا: لاحظ أن الجنس والنوع هما الاسم العلمي'});
 },
 note:'<ul><li>كتاب الطالب ص١٢٤ السؤال ١: «انقل الجدول ٢-٤ وأكمله لوصف التسلسل الهرمي التصنيفي لبطريق جالاباجوس <em>Spheniscus mendiculus</em>». الإجابة (من عندي ومطابقة لمعطيات الجدول): حقيقية النواة <em>Eukarya</em>، الحيوانات <em>Animalia</em>، الحبليات <em>Chordata</em>، الطيور <em>Aves</em>، بطريقيات الشكل <em>Sphenisciformes</em>، البطريقيات <em>Spheniscidae</em>، الجنس <em>Spheniscus</em>، النوع <em>mendiculus</em>.</li><li>الصورة: بطريق جالاباجوس من ويكيميديا كومنز (CC BY-SA 3.0).</li></ul>'});
