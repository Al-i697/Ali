/* ---------- data and small helpers of lesson 4-2 (the main groups of marine organisms) ---------- */

/* the eight groups (student book p. 125): key, Arabic name, English name, the book's definition («مصطلحات علمية») */
var GRP=[
  {k:'phyto',ar:'العوالق النباتية',en:'Phytoplankton',def:'منتجات مجهرية تحصل على غذائها بواسطة التمثيل الضوئي؛ وتشمل الطحالب المجهرية مثل الدياتومات والسوطيات الدوّارة.'},
  {k:'zoo',ar:'العوالق الحيوانية',en:'Zooplankton',def:'عوالق مستهلكة، وهي حيوانات إما أن تطفو أو تسبح ببطء.'},
  {k:'ech',ar:'شوكيات الجلد',en:'Echinoderms',def:'مجموعة من اللافقاريات البحرية أجسامها ذات تماثل خماسي ولها أقدام أنبوبية.'},
  {k:'cru',ar:'القشريات',en:'Crustaceans',def:'مجموعة من اللافقاريات البحرية مع هيكل خارجي صُلب، وعشر أرجل مفصلية ومرحلة يرقة نوبليوس (يرقة صغيرة جداً وشفافة).'},
  {k:'bony',ar:'الأسماك العظمية',en:'Bony fish',def:'الأسماك التي لها هيكل عظمي وهي تمثّل طائفة الأسماك العظمية <span class="lat">Osteichthyes</span>.'},
  {k:'car',ar:'الأسماك الغضروفية',en:'Cartilaginous fish',def:'الأسماك التي لديها فكوك وهياكل من الغضاريف وهي تمثّل طائفة الأسماك الغضروفية <span class="lat">Chondrichthyes</span>.'},
  {k:'mac',ar:'الطحالب الكبيرة',en:'Macroalgae',def:'منتجات بحرية، منها طحلب الكِلْب وعشب البحر.'},
  {k:'plant',ar:'النباتات البحرية',en:'Marine plants',def:'نباتات مائية زهرية توجد غالباً في مصبّات الأنهار والبيئات الساحلية.'}
];
function grp(k){ return GRP.filter(function(g){ return g.k===k })[0] }

/* a multiple-choice question inside a slide: a panel with its own feedback line; opts [{t,ok,why}] */
function mcqPanel(id,q,opts,extra,row){
  return '<div class="panel lq'+(row?' row':'')+'" id="'+id+'" style="padding:10px 16px;gap:6px"><div class="q">'+q+'</div>'+(extra||'')+optsHTML(opts)+'<div class="fb" style="min-height:22px"></div></div>';
}
function bindMcqPanels(el,list,done){
  var left=list.length;
  list.forEach(function(p){ bindMcq($('#'+p[0],el),p[1],$('#'+p[0]+' .fb',el),function(){ left--; if(!left&&done) done() }) });
}

/* a drawing in a plate, with a caption under it */
function plate(svg,cap,w){
  return '<div class="col" style="gap:4px;align-items:stretch'+(w?';width:'+w+'px;flex:none':'')+'"><div class="plate" style="padding:6px 8px;background-image:none">'+svg+'</div>'+(cap?'<div class="sm" style="text-align:center;font-size:15px">'+cap+'</div>':'')+'</div>';
}
/* a book picture (cut from the book) in a flat frame: key of PHOTO, h = height in px, cap = the caption (figure number and page) */
function bkPic(key,h,cap,fit){
  return photoFrame(key,{h:h,fit:fit||'contain',cr:cap||''}).replace('class="ofr"','class="ofr flat"');
}
/* a chain of steps (cause and effect): every box appears with its point; steps [html] */
function flowHTML(steps,cls){
  return '<div class="flow'+(cls?' '+cls:'')+'">'+steps.map(function(t,i){ return '<span class="fs" data-pt>'+t+'</span>'+(i<steps.length-1?'<span class="fa" aria-hidden="true">◀</span>':'') }).join('')+'</div>';
}
/* a table that fills in as the rows are pressed: rows [[th, td, td...]], head [th...] */
function cmpTable(head,rows,cls){
  return '<table class="ktab cmp'+(cls?' '+cls:'')+'"><thead><tr>'+head.map(function(h){ return '<th>'+h+'</th>' }).join('')+'</tr></thead><tbody>'+
    rows.map(function(r){ return '<tr data-pt>'+r.map(function(c,i){ return i?'<td>'+c+'</td>':'<th>'+c+'</th>' }).join('')+'</tr>' }).join('')+'</tbody></table>';
}
/* a group chip: the icon and the name */
function gchip(k,sz){ var g=grp(k); return '<span class="gch">'+grpIcon(k,sz||26)+'<b>'+g.ar+'</b></span>' }

/* the objectives of the lesson (activity book pp. 138-139, numbered 4-5 to 4-23; the student book's self-assessment list (pp. 153-154) adds the importance of the crustaceans, which has no number in the activity book).
   g = the group it belongs to; a = the wording in the self-assessment list (first person) */
var OBJ=[
  {g:'plankton',n:'4-5',t:'يعرّف العوالق على أنها مجموعة متنوعة من الكائنات الحية المجهرية بشكل عام والتي لديها قدرة محدودة على الحركة، وتنجرف مع التيارات المائية.',a:'أعرّف العوالق على أنها مجموعة متنوعة من الكائنات الحية المجهرية'},
  {g:'plankton',n:'4-6',t:'يصف العوالق النباتية كمنتجات تمتص المغذيات من بيئتها وتحصل على غذائها بواسطة عملية التمثيل الضوئي؛ وتشمل الطحالب المجهرية مثل الدياتومات والسوطيات الدوارة.',a:'أصف العوالق النباتية كمنتجات'},
  {g:'plankton',n:'4-7',t:'يذكر أن العوالق الحيوانية هي مستهلكات؛ ومنها اليرقات ومجدافيات الأرجل وحيوانات كبيرة مثل قنديل البحر.',a:'أذكر أن العوالق الحيوانية مستهلكات'},
  {g:'ech',n:'4-8',t:'يصف ويحدّد السمات الرئيسية لشوكيات الجلد النموذجية البالغة، والتي تقتصر على التماثل الخماسي والأقدام الأنبوبية.',a:'أصف السمات الرئيسية لشوكيات الجلد'},
  {g:'ech',n:'4-9',t:'يلخّص وظائف الأقدام الأنبوبية في شوكيات الجلد النموذجية البالغة.',a:'ألخّص وظائف الأقدام الأنبوبية'},
  {g:'ech',n:'4-10',t:'يلخّص الأهمية البيئية والاقتصادية لشوكيات الجلد، بما في ذلك نجم البحر المكلل بالأشواك.',a:'ألخّص أهمية شوكيات الجلد'},
  {g:'cru',n:'4-11',t:'يصف ويحدّد السمات الرئيسية للقشريات البالغة النموذجية، بما في ذلك الدرع، والبطن المجزأ، والأرجل المفصلية وزوجان من قرون الاستشعار.',a:'أصف السمات الرئيسية للقشريات'},
  {g:'cru',n:'4-12',t:'يلخّص وظائف الدرع، والأرجل المفصلية في القشريات البالغة النموذجية.',a:'ألخّص وظائف الدرع والأرجل المفصلية'},
  {g:'cru',n:'',t:'يلخّص الأهمية البيئية والاقتصادية للقشريات، بما في ذلك كريل القطب الجنوبي.',a:'ألخّص أهمية القشريات'},
  {g:'bony',n:'4-13',t:'يصف ويحدّد السمات الداخلية والخارجية الرئيسية لسمكة عظمية بالغة نموذجية، بما في ذلك الخياشيم، والغطاء الخيشومي، والخط الجانبي المرئي من الخارج، والحراشف، والزعانف (الصدرية والذيلية والحوضية والشرجية والظهرية)، والهيكل العظمي، ومثانة العوم.',a:'أصف السمات الداخلية والخارجية للسمكة العظمية'},
  {g:'bony',n:'4-14',t:'يلخّص وظائف الخياشيم، والغطاء الخيشومي، والخط الجانبي المرئي من الخارج، والحراشف، والزعانف، والهيكل العظمي، ومثانة العوم في الأسماك العظمية النموذجية البالغة.',a:'ألخّص وظائف سمات الأسماك العظمية'},
  {g:'bony',n:'4-15',t:'يلخّص الأهمية البيئية والاقتصادية للأسماك العظمية، بما في ذلك سمكة الأنشوجة البيروفية.',a:'ألخّص أهمية الأسماك العظمية'},
  {g:'car',n:'4-16',t:'يصف ويحدّد السمات الداخلية والخارجية الرئيسية لسمكة غضروفية بالغة نموذجية، بما في ذلك الهيكل الغضروفي، والزعانف (الصدرية والذيلية والحوضية والشرجية والظهرية)، والسنينات، والخط الجانبي، والخياشيم، والشقوق الخيشومية.',a:'أصف السمات الرئيسية للسمكة الغضروفية'},
  {g:'car',n:'4-17',t:'يلخّص وظائف الهيكل الغضروفي، والزعانف، والسنينات، والخط الجانبي، والخياشيم، والشقوق الخيشومية لسمكة غضروفية بالغة نموذجية.',a:'ألخّص وظائف سمات الأسماك الغضروفية'},
  {g:'mac',n:'4-18',t:'يصف ويحدّد السمات الرئيسية للطحالب الكبيرة النموذجية، مثل طحلب الكِلْب، بما في ذلك المثبت، والستيب، والأنصال.',a:'أصف السمات الرئيسية للطحالب الكبيرة'},
  {g:'mac',n:'4-19',t:'يلخّص وظائف المثبت، والستيب، والمثانات الهوائية، والأنصال للطحالب الكبيرة النموذجية.',a:'ألخّص وظائف أجزاء الطحلب الكبير'},
  {g:'mac',n:'4-20',t:'يلخّص الأهمية البيئية والاقتصادية للطحالب الكبيرة الحجم، بما في ذلك طحلب الكِلْب.',a:'ألخّص أهمية الطحالب الكبيرة'},
  {g:'plant',n:'4-21',t:'يصف ويحدّد السمات الرئيسية لنبات بحري نموذجي، مثل حشائش البحر، بما في ذلك الجذور والرايزومات والأوراق والأزهار.',a:'أصف السمات الرئيسية للنبات البحري'},
  {g:'plant',n:'4-22',t:'يلخّص وظائف الجذر، والرايزوم، والأوراق، والأزهار لنبات بحري نموذجي.',a:'ألخّص وظائف أجزاء النبات البحري'},
  {g:'plant',n:'4-23',t:'يلخّص الأهمية البيئية والاقتصادية للنباتات البحرية، بما في ذلك حشائش البحر.',a:'ألخّص أهمية النباتات البحرية'}
];
/* the groups of objectives, in teaching order, with the icon key and the title */
var OBJG=[['plankton','العوالق','phyto'],['ech','شوكيات الجلد','ech'],['cru','القشريات','cru'],['bony','الأسماك العظمية','bony'],['car','الأسماك الغضروفية','car'],['mac','الطحالب الكبيرة','mac'],['plant','النباتات البحرية','plant']];
function objCards(groups){
  return groups.map(function(gk){
    var og=OBJG.filter(function(x){return x[0]===gk})[0];
    return '<div class="panel ogc"><div class="ogh">'+grpIcon(og[2],30)+'<b>'+og[1]+'</b></div>'+OBJ.filter(function(o){return o.g===gk}).map(function(o){
      return '<button type="button" class="gi" data-short="'+o.a+(o.n?' ('+o.n+')':'')+'"><span class="ck">✓</span><span>'+o.t+(o.n?' <b class="num">('+o.n+')</b>':'')+'</span></button>' }).join('')+'</div>';
  }).join('');
}

/* the lead-in question of an explanation slide: the right choice first (the slide moves it), then the wrong ones; each choice [text, message] */
function LQ(q,right,w1,w2){
  var o=[{t:right[0],ok:true,why:right[1]||'صح'},{t:w1[0],why:w1[1]||'فكّر مرة ثانية'}]; if(w2) o.push({t:w2[0],why:w2[1]||'فكّر مرة ثانية'});
  return {q:q,opts:o};
}

/* the eight ranks (student book p. 121) */
var RANKS=[['النطاق','Domain'],['المملكة','Kingdom'],['الشعبة','Phylum'],['الطائفة','Class'],['الرتبة','Order'],['العائلة','Family'],['الجنس','Genus'],['النوع','Species']];

/* a question-and-answer slide: an optional figure column and the question cards (press a card to show the model answer).
   o: {id,ch,title,tag,fig:html,fw:width of the figure column,intro:html above the cards,Q:[[question,answer]],cls:card classes,note} */
function qaSlide(o){
  slide({id:o.id,ch:o.ch,title:o.title,tag:o.tag||'اضغط لتظهر',
   html:function(){
    var C='<div class="col grow" style="gap:8px;justify-content:center;min-width:0">'+(o.intro?'<div class="panel" style="padding:9px 14px;font-size:'+(o.fs||17.5)+'px;line-height:1.5">'+o.intro+'</div>':'')+cardsHTML(o.Q,o.cls||'qa tn')+'</div>';
    return o.fig?'<div style="display:flex;gap:16px;flex:1;align-items:stretch"><div class="col" style="width:'+(o.fw||440)+'px;flex:none;gap:6px;justify-content:center">'+o.fig+'</div>'+C+'</div>':C;
   },
   init:function(el){ bindCards(el,function(){}); if(o.init) o.init(el) },
   note:o.note});
}
/* a letter badge over a picture (the exam figures mark a part with R) */
function badge(fig,t,x,y){ return '<div style="position:relative">'+fig+'<span class="rbd" style="left:'+x+'%;top:'+y+'%">'+t+'</span></div>' }
