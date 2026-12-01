/* ---------- kit of the "ocean" environmental-science lessons (unit 4): explanation slide, framed photographs with a credit line, the rank ladder, the dichotomous-key walker.
   Shared by the lessons built with build(..., ocean=True). Needs the engine (slide, optsHTML, bindMcq, ...) and u4/helpers.js (cardsHTML, bindCards, clsHTML, ...). A lesson that shows photographs defines  var PHOTO={key:'data:image/jpeg;base64,...'}. ---------- */

/* a term: Arabic name with its English form (the book gives both) */
function tm(a,e){ return '<b>'+a+'</b>'+(e?' <span class="en">'+e+'</span>':'') }
/* a Latin name in italics */
function lat(s){ return '<span class="lat">'+s+'</span>' }

/* a photograph in a framed window: key of PHOTO, options {fit: 'contain' (show the whole picture, e.g. a labelled figure), lat: Latin name, ar: Arabic name (the specimen label), cr: credit line, h: height in px, w: width in px, arch: true, pos: background position} */
function photoFrame(key,o){
  o=o||{}; var cr=o.cr!==undefined?o.cr:(typeof PHOTO_CREDIT!=='undefined'&&PHOTO_CREDIT[key]?PHOTO_CREDIT[key]:'');
  var lab=(o.lat||o.ar)?'<div class="sl">'+(o.lat?'<span class="lat">'+o.lat+'</span>':'')+(o.ar?'<small>'+o.ar+'</small>':'')+'</div>':'';
  return '<figure class="ofr'+(o.arch?' arch':'')+'"'+(o.w?' style="width:'+o.w+'px"':'')+'>'+lab+'<div class="ph" role="img" aria-label="'+(o.alt||o.ar||'')+'" style="background-image:url('+PHOTO[key]+');height:'+(o.h||260)+'px;'+(o.pos?'background-position:'+o.pos+';':'')+(o.fit?'background-size:'+o.fit+';background-repeat:no-repeat;background-color:#fff;':'')+'"></div>'+(cr?'<figcaption class="cr">'+cr+'</figcaption>':'')+'</figure>';
}

/* a picture that follows the points: its parts carry data-s="n" and show (class "on") when n points are showing or fewer */
function ptSync(el){
  var pts=$$('[data-pt]',el);
  function upd(){
    var n=pts.filter(function(p){return !p.classList.contains('pt-h')}).length;
    $$('[data-s]',el).forEach(function(g){ g.classList.toggle('on',+g.getAttribute('data-s')<=n) });
  }
  if(window.MutationObserver){ var mo=new MutationObserver(upd); pts.forEach(function(p){ mo.observe(p,{attributes:true,attributeFilter:['class']}) }) }
  upd();
}
/* show every part of a picture that follows the points (for slides where the points are not used) */
function allOn(el){ $$('[data-s]',el).forEach(function(g){ g.classList.add('on') }) }

/* where the right choice of a lead-in question sits (first, middle or last): a fixed rotation so it is not always in the same place (teacher's rule); o.lead.at overrides */
var AT_SEQ=[1,2,0,0,2,1,2,0,1], AT_N=0;
function placeOk(root,opts,at){
  var box=$('.opts',root); if(!box) return;
  var ok=-1; opts.forEach(function(x,i){ if(x.ok) ok=i });
  var kids=Array.prototype.slice.call(box.children), me=kids.filter(function(k){return +k.getAttribute('data-i')===ok})[0];
  if(!me) return;
  box.removeChild(me); var rest=Array.prototype.slice.call(box.children);
  if(at>=rest.length) box.appendChild(me); else box.insertBefore(me,rest[at]);
  Array.prototype.slice.call(box.children).forEach(function(k,n){ var ix=k.querySelector('.ix'); if(ix) ix.textContent='أبجدهـ'[n] });
}

/* Explanation slide, the way the teacher teaches it: a lead-in question first, then the points one click at a time, and, when the slide has a picture, the picture in its own column.
   o: {id,ch,title,tag,lead:{q,opts:[{t,ok,why}],gbar},fig:html under the question,fig2:html in the picture column,fw:its width,pts:[html or {h}],lw:width of the question column,leadTop:true (the question above the points),
       sync:true (the picture follows the points),fs:font size of the points,gap,figTop:html above the points,leadRow:true (the choices of the question side by side),pgrid:true (the points in two columns),
       leadEnd:true (the question comes AFTER the points, as the last click, with a «تحقّق» tag: for questions that can only be answered once the points are explained),init,note} */
function explain(o){
  var at=(o.lead&&o.lead.at!=null)?o.lead.at:AT_SEQ[AT_N++%AT_SEQ.length];
  slide({id:o.id,ch:o.ch,title:o.title,tag:o.tag,
   html:function(){
    var L='', LE=!!o.leadEnd;
    if(o.lead){
      L+='<div '+(LE?'data-pt ':'')+'class="panel lq'+((o.fig||o.leadTop)?' cmp':'')+(o.leadRow?' row':'')+'" style="padding:'+(o.leadRow?'10px 14px':'14px 18px')+';gap:8px"><div class="q">'+(LE?'<b class="lqk">تحقّق ·</b> ':'')+o.lead.q+'</div>'+optsHTML(o.lead.opts)+'<div class="fb" style="min-height:26px"></div></div>';
      if(o.lead.gbar) L+='<div class="gbar hide" id="gb" style="font-size:21px">'+o.lead.gbar+'</div>';
    }
    if(o.fig) L+=o.fig;
    var PT=o.pts.map(function(h){return typeof h==='string'&&h.indexOf('<div data-pt')===0?h:typeof h==='string'?'<div class="panel pb" data-pt'+(o.fs?' style="font-size:'+o.fs+'px"':'')+'>'+h+'</div>':(h.h||h.html)}).join('');
    var P='<div class="col" style="flex:1;min-width:0;gap:'+(o.gap||10)+'px;justify-content:center">'+(o.leadTop&&!LE?L:'')+(o.figTop||'')+(o.pgrid?'<div class="pgrid">'+PT+'</div>':PT)+(LE?L:'')+'</div>';
    var F=o.fig2?'<div class="col" style="width:'+(o.fw||430)+'px;flex:none;gap:10px;justify-content:center">'+o.fig2+'</div>':'';
    return '<div style="display:flex;gap:20px;flex:1;align-items:stretch">'+(L&&!o.leadTop&&!LE?'<div class="col" style="width:'+(o.lw||440)+'px;flex:none;gap:12px;justify-content:center">'+L+'</div>':'')+P+F+'</div>';
   },
   init:function(el){
    if(o.lead){ bindMcq($('.lq',el),o.lead.opts,$('.fb',el),function(){ unhide(el) }); placeOk($('.lq',el),o.lead.opts,at) }
    if(o.sync) ptSync(el);
    if(o.init) o.init(el);
   },
   note:o.note});
}

/* question cards: each card is a question; pressing it shows the model answer. items [question, answer] */
function qaHTML(items,x){ return cardsHTML(items,'qa'+(x?' '+x:'')) }

/* the rank ladder: rows [{a: Arabic name, e: English name, v: html of the value, w: width in %}], shown from the top; with  step:n  a row shows its value when n points are showing (ptSync) */
function ladderHTML(rows,o){
  o=o||{};
  var cols=['#D2ECF0','#BFE3E8','#ACDAE1','#99D1D9','#86C8D2','#74BFCB','#63B6C3','#52ADBB'];
  return '<div class="ladder">'+rows.map(function(r,i){
    var s=o.step?o.step(i):0;
    return '<div class="rk'+(r.hl?' hl':'')+'" '+(s?'data-s="'+s+'"':'')+' style="width:'+(r.w||(100-i*7))+'%;background:'+cols[i%cols.length]+';color:#0E2B45"><div class="r">'+r.a+'<small>'+r.e+'</small></div><div class="v">'+r.v+'</div></div>';
  }).join('')+'</div>';
}

/* the dichotomous-key walker. spec: {start:'1', steps:{'1':{a:{t:'text',go:'2'},b:{t:'text',res:'result'}}, ...}, truth:{'1':'b','3':'b',...} (the right choice at each step for the specimen shown),
   bad: message when a choice does not fit the specimen, done: function(result)}. el holds  <div class="kwk"><div class="ktrail"></div><div class="kcur"></div></div>  and a  .fb  line. */
function keyHTML(){ return '<div class="kwk"><div class="ktrail"><span class="kt0">المسار</span></div><div class="kcur"></div></div>' }
function bindKey(el,spec,fb){
  var cur=spec.start||'1', trail=$('.ktrail',el), box=$('.kcur',el);
  function render(){
    var st=spec.steps[cur];
    box.innerHTML='<div class="kst">'+(spec.stepWord||'الخطوة')+' <b class="num">'+cur+'</b></div><div class="kch">'+['a','b'].map(function(k){
      return '<button type="button" class="kbtn" data-k="'+k+'"><span class="kl">'+(k==='a'?'أ':'ب')+'</span><span>'+st[k].t+'</span></button>'}).join('')+'</div>';
    $$('.kbtn',box).forEach(function(b){ b.addEventListener('click',function(){ pick(b.getAttribute('data-k'),b) }) });
  }
  function pick(k,b){
    var st=spec.steps[cur];
    if(spec.truth[cur]!==k){ b.classList.add('bad-b','shake'); later(function(){ b.classList.remove('bad-b','shake') },420); say(fb,st[k].no||spec.bad||'هذه السمة لا تنطبق على الكائن المعروض: انظر إلى الصورة مرة ثانية','bad'); return }
    var c=document.createElement('span'); c.className='kc1'; c.textContent=cur+(k==='a'?'أ':'ب'); trail.appendChild(c);
    if(st[k].go){ cur=st[k].go; render(); say(fb,st[k].ok||'صح، انتقل إلى الخطوة التالية','ok') }
    else{ box.innerHTML='<div class="kres">'+st[k].res+'</div>'; say(fb,'✓ '+(st[k].ok||'حدّدنا النوع'),'ok'); unhide(el.closest('.slide')||el); if(spec.done) spec.done(st[k].res) }
  }
  render();
}
