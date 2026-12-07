/* Printable worksheets for the students (teacher's request, November 2026).
   A «أوراق الطلاب للطباعة» button in the lesson index (or the key W) opens a page where the teacher chooses what to print:
   the activities, the exercises, the end-of-unit questions, the past-exam questions, the exit tickets and the homework of the lesson.
   Nothing is written twice: each sheet is made from the slide itself — its question text and figures — with every answer box turned into an empty line (with its unit),
   every choice into a tick box, and the feedback, hints, buttons and stickers removed.
   «نسخة المعلم» prints the same sheets with the answers written in green: numbers come from the answer boxes (bindNum), the right choice from bindMcq,
   and a choice button marked data-ok="1" (the past-exam cards) is ticked.
   Slides that cannot be answered on paper (drag and drop, the virtual labs) are left out.
   Shared by every lesson: build(..., worksheet=True) in _core/tools/u4build.py adds this file and u4/worksheet.css. */
(function(){
  var NUMS=new WeakMap(), MCQS=[];
  /* remember each answer box's exact answer and each choice group's right choice, for the teacher's copy */
  var _bn=bindNum; bindNum=function(box,ans){ try{ NUMS.set(box,ans) }catch(e){} return _bn.apply(this,arguments) };
  var _bm=bindMcq; bindMcq=function(root,opts){ MCQS.push({root:root,opts:opts}); return _bm.apply(this,arguments) };

  function cards(){ return typeof WSCARDS!=='undefined'&&WSCARDS }   /* (read when needed: the lesson's src/pages.js is loaded after this file) */
  /* a lesson that has question cards (press a card to show its answer) and true/false rows sets  var WSCARDS=true  in src/pages.js: they print too, and the lead-in questions and the enrichment get their own groups */
  var GROUPS=[['intro','أسئلة التمهيد'],['act','الأنشطة'],['ask','التدريبات والتمارين'],['eou','أسئلة نهاية الوحدة'],['exam','أسئلة الامتحانات'],['exit','تذاكر الخروج'],['extra','إثراء (لا يدخل الاختبار)'],['hw','الواجب'],['prac','النشاط العملي (ورقة جاهزة للطباعة)']];
  var MODE='s', SEL=null, LIST=null;   /* s = student's copy, t = teacher's copy */
  var CREDIT='إعداد: أ. علي الهنداسي  ©  جميع الحقوق محفوظة';

  /* the practical sheets of a lesson (WSEXTRA) can be edited in the preview, and the edit stays in this browser (localStorage) until «استرجاع الأصل».
     Typing in a sheet must not trigger the lesson's one-key shortcuts (space and arrows turn slides, P H E L T B C are the teacher's tools, W S open pages), so keys typed in a sheet stop here, in the first listener of the page. */
  function edKey(id,m){ return 'wsedit:'+String((typeof LESSON!=='undefined'&&(LESSON.short||LESSON.brand))||document.title)+':'+id+':'+m }
  function edGet(id,m){ try{ return localStorage.getItem(edKey(id,m)) }catch(e){ return null } }
  function edSet(id,m,v){ try{ if(v==null) localStorage.removeItem(edKey(id,m)); else localStorage.setItem(edKey(id,m),v) }catch(e){} }
  ['keydown','keyup','keypress'].forEach(function(ev){ window.addEventListener(ev,function(e){
    var t=e.target; if(t&&t.isContentEditable&&t.closest&&t.closest('.wspr')&&e.key!=='Escape') e.stopImmediatePropagation()
  },true) });

  function plain(h){ return String(h||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim() }
  function groupOf(s){
    if(s.kind==='hw') return 'hw';
    if(cards()&&s.kind==='intro') return 'intro';
    if(cards()&&s.kind==='extra') return 'extra';
    if(s.kind==='exam') return 'exam';
    if(s.kind==='exit') return 'exit';
    if(/نهاية الوحدة/.test(plain(s.title))) return 'eou';
    if(s.kind==='act'||s.kind==='ask') return s.kind;
    return null;
  }
  /* the slides that can be printed: a question or an activity with something to answer, no drag and drop, no virtual lab */
  function collect(){
    if(LIST) return LIST;
    LIST=[];
    SLIDES.forEach(function(s,i){
      var g=groupOf(s); if(!g) return;
      if(g!=='hw'){
        var el=build(i);
        if(!el.querySelector('input,.opts,.sel')&&!(cards()&&el.querySelector('.rcard,.cls'))) return;
        if(el.querySelector('.mslot,.mchip')) return;
        if(/^lab\d*$/.test(s.id)) return;
        if(typeof WSNO!=='undefined'&&WSNO.indexOf(s.id)>=0) return;   /* slides a lesson lists in src/pages.js  var WSNO=[...]  because they can only be answered on screen */
      }
      LIST.push({i:i,id:s.id,g:g,title:plain(s.title)});
    });
    /* a lesson with printed practical sheets lists them in  var WSEXTRA=[{id,title,s:'<html>',t:'<html>'}]  (s = student's copy, t = teacher's copy): A4 pages of their own, off by default */
    if(typeof WSEXTRA!=='undefined') WSEXTRA.forEach(function(x){ LIST.push({i:-1,id:x.id,g:'prac',title:x.title,x:x}) });
    return LIST;
  }
  function fmtAns(a){ var n=+Number(a).toPrecision(6); return String(n) }

  /* the slide's content as a sheet block */
  function block(i,teacher){
    var s=SLIDES[i], el=build(i), body=el.querySelector('.body')||el, c=body.cloneNode(true), k;
    var oN=[].slice.call(body.querySelectorAll('.nin')), cN=[].slice.call(c.querySelectorAll('.nin'));
    cN.forEach(function(n,j){
      var u=n.querySelector('.u'), a=NUMS.get(oN[j]), sp=document.createElement('span');
      if(a==null&&oN[j].getAttribute('data-a')!=null) a=+oN[j].getAttribute('data-a');   /* an answer known only later (it depends on the student's choice) is carried as data-a */
      sp.className='wsa'; sp.innerHTML='<span class="wsl'+(teacher&&a!=null?' key':'')+'">'+(teacher&&a!=null?fmtAns(a):'')+'</span>'+(u?'<span class="wsu">'+u.innerHTML+'</span>':'');
      n.parentNode.replaceChild(sp,n);
    });
    [].slice.call(c.querySelectorAll('input')).forEach(function(n){
      var sp=document.createElement('span'); sp.className='wsl cin'; n.parentNode.replaceChild(sp,n);
    });
    /* choices: the buttons of a question, in the order shown (data-i is the original index when the lesson shuffles them) */
    var oO=[].slice.call(body.querySelectorAll('.opt')), cO=[].slice.call(c.querySelectorAll('.opt'));
    cO.forEach(function(b,j){
      var d=document.createElement('div'), ok=false, o=oO[j], di=o&&+o.getAttribute('data-i');
      var found=false;
      for(k=MCQS.length-1;k>=0&&o;k--) if(MCQS[k].root.contains(o)&&MCQS[k].opts[di]){ ok=!!MCQS[k].opts[di].ok; found=true; break }
      if(!found&&o) ok=o.getAttribute('data-ok')==='1';   /* a choice list built by the slide itself marks the right ones with data-ok */
      d.className='wso'+(teacher&&ok?' ok':''); d.innerHTML=b.innerHTML; b.parentNode.replaceChild(d,b);
    });
    if(cards()){
      [].slice.call(c.querySelectorAll('.rcard')).forEach(function(b){
        var q=b.querySelector('.rt>b'), x=b.querySelector('.rx'), n=b.querySelector('.rn'), d=document.createElement('div'); d.className='wscard';
        d.innerHTML='<div class="wscq"><span class="wscn">'+(n?n.innerHTML:'')+'</span><span>'+(q?q.innerHTML:'')+'</span></div>'+(teacher?'<div class="wsca">'+(x?x.innerHTML:'')+'</div>':'<div class="wscl"></div><div class="wscl"></div>');
        b.parentNode.replaceChild(d,b);
      });
      [].slice.call(c.querySelectorAll('.cls')).forEach(function(r){
        var a=r.getAttribute('data-a'), box=document.createElement('span'); box.className='wsel';
        [].slice.call(r.querySelectorAll('button')).forEach(function(b){ var d=document.createElement('span'); d.className='wsc'+(teacher&&b.getAttribute('data-v')===a?' ok':''); d.textContent=b.textContent.trim(); box.appendChild(d); b.parentNode.removeChild(b) });
        r.appendChild(box);
      });
    }
    var oS=[].slice.call(body.querySelectorAll('.sel button')), cS=[].slice.call(c.querySelectorAll('.sel button'));
    cS.forEach(function(b,j){
      var d=document.createElement('span'), ok=oS[j]&&oS[j].getAttribute('data-ok')==='1';
      d.className='wsc'+(teacher&&ok?' ok':''); d.innerHTML=b.innerHTML; b.parentNode.replaceChild(d,b);
    });
    [].slice.call(c.querySelectorAll('.sel')).forEach(function(e){ e.className='wsel' });
    /* what a sheet does not need: feedback, hints, buttons, stickers, reading plates, answer reveals */
    [].slice.call(c.querySelectorAll('.fb,.fbg,.go,button,.hint,.stk,.tkbar,.score,.kd,.ck,.up.sm.muted,.teams')).forEach(function(e){ e.parentNode&&e.parentNode.removeChild(e) });
    if(!teacher) [].slice.call(c.querySelectorAll('.dfc.rem')).forEach(function(e){ e.parentNode&&e.parentNode.removeChild(e) });   /* the reminder cards check the working: not on the student's copy */
    [].slice.call(c.querySelectorAll('.hide')).forEach(function(e){ if(e.querySelector('.wsa,.wsl,.wso,.wsc')) e.classList.remove('hide'); else e.parentNode&&e.parentNode.removeChild(e) });
    [].slice.call(c.querySelectorAll('.pt-h,.ptn,.lock,.cur,.fx')).forEach(function(e){ e.classList.remove('pt-h','ptn','lock','cur','fx') });
    /* the on-screen instruction of the book-question slides («…ثم اضغط على السؤال لتظهر الإجابة النموذجية») means nothing on paper */
    [].slice.call(c.querySelectorAll('div,p,span,b')).forEach(function(e){
      if(e.children.length===0&&/أجب في دفترك ثم اضغط على السؤال لتظهر الإجابة النموذجية/.test(e.textContent))
        e.textContent=e.textContent.replace(/أجب في دفترك ثم اضغط على السؤال لتظهر الإجابة النموذجية/,teacher?'الإجابات النموذجية بالأخضر':'أجب في الأسطر الفارغة تحت كل سؤال');
    });
    var pg=(typeof BOOKPG!=='undefined'&&BOOKPG[s.id])?'<span class="wspg">'+plain(BOOKPG[s.id])+'</span>':'';
    var d=document.createElement('section'); d.className='wsq'; d.setAttribute('data-id',s.id);
    d.innerHTML='<h3><span>'+plain(s.title)+'</span>'+pg+'</h3><div class="wsbody"></div>';
    /* the slide's own selectors (.slide[data-id=…] …, the palette tokens) must still match, so the content sits in a plain .slide shell */
    var w=document.createElement('div'); w.className='slide'+(s.cls?' '+s.cls:''); w.setAttribute('data-id',s.id); w.setAttribute('data-pal',el.getAttribute('data-pal')||'emerald');
    w.appendChild(c); d.querySelector('.wsbody').appendChild(w);
    return d;
  }
  function pickedIds(){ return SEL }
  /* the teacher's credit (his own request, December 2026): printed on every worksheet, student's copy and teacher's copy, at the foot of every A4 page */
  function creditEl(){ var f=document.createElement('footer'); f.className='wscr'; f.textContent=CREDIT; return f }
  function sheetHTML(){
    var L=collect(), teacher=(MODE==='t'), box=document.createElement('div'), n=0;
    box.className='wsbox';
    var onlyPrac=L.some(function(x){return SEL[x.id]})&&L.every(function(x){return !SEL[x.id]||x.g==='prac'});   /* the practical sheets carry their own title and name line */
    var head=document.createElement('header');
    head.innerHTML='<div class="wsh1">'+(teacher?'نسخة المعلم (بالإجابات)':'ورقة عمل')+'</div><div class="wsh2">'+(LESSON.brand||LESSON.short||'')+'</div>'+
      (teacher?'':'<div class="wsname">الاسم: ................................................ الصف / الشعبة: ................ التاريخ: ................</div>');
    if(!onlyPrac) box.appendChild(head);
    GROUPS.forEach(function(G){
      var items=L.filter(function(x){return x.g===G[0]&&SEL[x.id]});
      if(!items.length) return;
      if(G[0]!=='prac'){ var h=document.createElement('h2'); h.className='wsg'; h.textContent=G[1]; box.appendChild(h) }
      items.forEach(function(x){
        if(x.g==='prac'){ var pr=document.createElement('section'); pr.className='wspr'; pr.setAttribute('data-id',x.id); pr.setAttribute('data-m',MODE);
          var bar=document.createElement('div'); bar.className='wsedbar'; bar.setAttribute('contenteditable','false');
          bar.innerHTML='<span>✎ اضغط على أي نص في الورقة لتعدّله قبل الطباعة (يُحفظ التعديل في هذا المتصفح)</span><button type="button" class="wsrst">استرجاع الأصل</button>';
          var bd=document.createElement('div'); bd.className='pr-body'; bd.setAttribute('contenteditable','true'); bd.setAttribute('spellcheck','false'); bd.innerHTML=edGet(x.id,MODE)||(teacher?x.x.t:x.x.s);
          pr.appendChild(bar); pr.appendChild(bd); box.appendChild(pr); n++; return }
        if(x.g==='hw'){
          var el=build(x.i), pl=el.querySelectorAll('.panel'), t=document.createElement('section'); t.className='wsq';
          var li=[].slice.call(el.querySelectorAll('.stp')).map(function(p){ var sp=p.querySelectorAll('span'); return '<li>'+(sp[sp.length-1]||p).innerHTML+'</li>' }).join('');
          t.innerHTML='<h3><span>'+x.title+'</span></h3><div class="wsbody"><ul class="wshw">'+li+'</ul></div>'; box.appendChild(t); n++; return;
        }
        box.appendChild(block(x.i,teacher)); n++;
      });
    });
    if(!n){ var e=document.createElement('p'); e.className='wsnone'; e.textContent='اختر من الأعلى ما تريد طباعته.'; box.appendChild(e) }
    else box.appendChild(creditEl());   /* the teacher's credit: the last line of the sheet on the screen, the foot of every A4 page on paper */
    return box;
  }
  /* a slide keeps some things hidden until the student answers (the worked calculation of a row, the next part of a question).
     They must not print on the student's copy, so every element that is hidden by the slide's own state (invisible, fully transparent, or collapsed to nothing) is removed.
     This runs while the sheet still shows the slide's own styles (class wsraw); the print look is applied afterwards. */
  function prune(sh){
    [].slice.call(sh.querySelectorAll('.wsbody *')).forEach(function(e){
      if(!e.parentNode||e.closest('svg')&&e.tagName.toLowerCase()!=='svg') return;
      var t=e.tagName; if(/^(BR|WBR|STYLE|SCRIPT|INPUT)$/.test(t)) return;
      var cs=getComputedStyle(e); if(cs.display==='none'||cs.display==='contents') return;
      var r=e.getBoundingClientRect();
      if(cs.opacity==='0'||cs.visibility==='hidden'||((r.width===0||r.height===0)&&/\S/.test(e.textContent))) e.parentNode.removeChild(e);
    });
  }
  function refresh(){
    var ov=document.getElementById('wsov'); if(!ov) return;
    var sh=ov.querySelector('.wsheet'); sh.innerHTML=''; sh.classList.add('wsraw'); sh.appendChild(sheetHTML()); prune(sh); sh.classList.remove('wsraw');
    ov.querySelectorAll('.wsmode button').forEach(function(b){ b.classList.toggle('on',b.getAttribute('data-m')===MODE) });
    var cnt=Object.keys(SEL).filter(function(k){return SEL[k]}).length; ov.querySelector('.wscount').textContent=cnt+' من '+LIST.length+' شريحة';
    GROUPS.forEach(function(G){
      var ids=LIST.filter(function(x){return x.g===G[0]}), on=ids.filter(function(x){return SEL[x.id]}).length, b=ov.querySelector('.wsgb[data-g="'+G[0]+'"]');
      if(b){ b.classList.toggle('on',on>0&&on===ids.length); b.classList.toggle('part',on>0&&on<ids.length) }
    });
    ov.querySelectorAll('.wsone input').forEach(function(i){ i.checked=!!SEL[i.getAttribute('data-id')] });
  }
  function open(){
    var L=collect();
    if(!SEL){ SEL={}; L.forEach(function(x){ SEL[x.id]=(x.g!=='hw'&&x.g!=='extra'&&x.g!=='prac') }) }
    var ov=document.getElementById('wsov');
    if(!ov){
      ov=document.createElement('div'); ov.id='wsov'; ov.className='wsov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-label','أوراق الطلاب للطباعة');
      var gb=GROUPS.filter(function(G){return L.some(function(x){return x.g===G[0]})}).map(function(G){
        var n=L.filter(function(x){return x.g===G[0]}).length;
        return '<button type="button" class="wsgb" data-g="'+G[0]+'">'+G[1]+' <i>'+n+'</i></button>';
      }).join('');
      var one=GROUPS.map(function(G){
        var items=L.filter(function(x){return x.g===G[0]}); if(!items.length) return '';
        return '<div class="wsgrp"><b>'+G[1]+'</b>'+items.map(function(x){ return '<label class="wsone"><input type="checkbox" data-id="'+x.id+'"><span>'+x.title+'</span></label>' }).join('')+'</div>';
      }).join('');
      ov.innerHTML='<div class="wsbar"><div class="wsrow"><div class="wsmode" role="group"><button type="button" data-m="s">نسخة الطالب</button><button type="button" data-m="t">نسخة المعلم (بالإجابات)</button></div>'+
        '<span class="wscount"></span><button type="button" class="wsprint">طباعة</button><button type="button" class="wsclose">إغلاق</button></div>'+
        '<div class="wsrow wsgroups">'+gb+'</div><details class="wsdet"><summary>اختيار شرائح بعينها</summary><div class="wsones">'+one+'</div></details></div><div class="wsheet"></div>';
      document.body.appendChild(ov);
      var shEl=ov.querySelector('.wsheet');
      shEl.addEventListener('input',function(e){ var b=e.target.closest&&e.target.closest('.pr-body'); if(b){ var w=b.closest('.wspr'); edSet(w.getAttribute('data-id'),w.getAttribute('data-m'),b.innerHTML) } });
      shEl.addEventListener('click',function(e){ var r=e.target.closest&&e.target.closest('.wsrst'); if(r){ var w=r.closest('.wspr'); edSet(w.getAttribute('data-id'),w.getAttribute('data-m'),null); refresh() } });
      shEl.addEventListener('paste',function(e){ if(e.target.closest&&e.target.closest('.pr-body')){ e.preventDefault(); var t=(e.clipboardData||window.clipboardData).getData('text/plain'); document.execCommand('insertText',false,t) } });
      ov.querySelector('.wsclose').addEventListener('click',close);
      ov.querySelector('.wsprint').addEventListener('click',function(){ try{ window.print() }catch(e){} });
      ov.addEventListener('click',function(e){ if(e.target===ov) close() });
      ov.querySelectorAll('.wsmode button').forEach(function(b){ b.addEventListener('click',function(){ MODE=b.getAttribute('data-m'); refresh() }) });
      ov.querySelectorAll('.wsgb').forEach(function(b){ b.addEventListener('click',function(){
        var g=b.getAttribute('data-g'), ids=LIST.filter(function(x){return x.g===g}), all=ids.every(function(x){return SEL[x.id]});
        ids.forEach(function(x){ SEL[x.id]=!all }); refresh() }) });
      ov.querySelectorAll('.wsone input').forEach(function(i){ i.addEventListener('change',function(){ SEL[i.getAttribute('data-id')]=i.checked; refresh() }) });
    }
    ov.classList.add('on'); document.documentElement.classList.add('ws-open'); refresh();
  }
  function close(){ var ov=document.getElementById('wsov'); if(ov) ov.classList.remove('on'); document.documentElement.classList.remove('ws-open') }
  var _boot=boot;
  boot=function(){
    _boot.apply(this,arguments);
    var sh=document.querySelector('#idx .sheet'), h3=sh&&sh.querySelector('h3');
    if(h3){
      var anchor=document.getElementById('bSum')||h3;
      anchor.insertAdjacentHTML('afterend','<button class="sumbtn wsbtn" id="bWs" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z"/></svg>أوراق الطلاب للطباعة <kbd>W</kbd></button>');
      document.getElementById('bWs').addEventListener('click',function(){ var i=document.getElementById('idx'); if(i) i.classList.remove('on'); open() });
    }
    document.addEventListener('keydown',function(e){
      var t=e.target&&e.target.tagName; if(t==='INPUT'||t==='TEXTAREA') return;
      if(e.ctrlKey||e.metaKey||e.altKey) return;
      if(e.code==='KeyW'){ var ov=document.getElementById('wsov'); if(ov&&ov.classList.contains('on')) close(); else open() }
      else if(e.key==='Escape') close();
    });
  };
  window.WORKSHEET={open:open,close:close,collect:collect,block:block,sheet:sheetHTML,setMode:function(m){MODE=m},select:function(f){ SEL={}; collect().forEach(function(x){ SEL[x.id]=!!f(x) }) }};
})();
