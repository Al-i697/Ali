/* ---------- u4/pracsheet.js: building blocks of the printable PRACTICAL sheets (December 2026).
   A lesson's src/practical.js calls  PRAC.kit({unit,unitName,lesson,lessonName[,grade,subject]})  and composes its sheets from the returned helpers; the sheets are handed to
   u4/worksheet.js through  var WSEXTRA=[{id,title,s,t}]  (the «النشاط العملي» group of «أوراق الطلاب للطباعة»), student's copy (s) and teacher's copy (t, answers in green).
   Every helper takes T (true = teacher's copy) where an answer may appear. The styles are in u4/pracsheet.css (everything under .wsheet .wspr).
   Used by the lessons 3-5 (activity 3-4), 4-2 and 4-3 (activities 4-1 to 4-3) and the environmental-science lesson e4-1 (grade and subject are passed to the kit; the defaults are grade 10 chemistry), and the photosynthesis investigation (env11-1-photosynthesis-practical; a standalone page, whose exam is marked out of 10: fields(10), h2(t,mark), q(n,t,mark)). ---------- */
var PRAC=(function(){
  var INK='#14202b', GL='#eef4f8', ST='#8a96a0';
  function L(t){ return '<span class="pr-l">'+t+'</span>' }                 /* a left-to-right run: numbers, units, formulas */
  function key(T,txt){ return T?'<span class="pr-key">'+txt+'</span>':'' }   /* an answer: only on the teacher's copy */
  function tag(c,cx,cy,x1,y1,x2,y2){                                          /* a circled letter with its leader line, for labelling a drawing */
    return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+INK+'" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="15" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/><text x="'+cx+'" y="'+(cy+6)+'" text-anchor="middle" font-size="18" font-weight="800" fill="'+INK+'">'+c+'</text>';
  }
  /* a glass tube drawn along a path (a white core inside a dark wall) */
  function glass(d,w){ w=w||8; return '<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="#fff" stroke-width="'+(w-4)+'" stroke-linecap="round" stroke-linejoin="round"/>' }

  function kit(M){
    function ln(T,txt){ return '<div class="pr-ln'+(T&&txt?' kl':'')+'">'+(T&&txt?'<span class="pr-key">'+txt+'</span>':'')+'</div>' }   /* a writing line; the teacher's copy writes the answer on it */
    function lines(T,arr,n){ var h='',i; if(T&&arr) n=arr.length; for(i=0;i<n;i++) h+=ln(T,arr&&arr[i]); return h }   /* n blank lines; the teacher's copy has just the lines of the answer */
    function fl(t){ return '<div class="pr-fl">'+t+'</div>' }                  /* a centred left-to-right line (an equation, a calculation) */
    function inl(T,txt){ return '<span class="pr-f">'+key(T,txt)+'</span>' }   /* an inline blank */
    /* a mark badge for an EXAM sheet («نصف درجة» ... «درجتان»); h2(t,v) and q(n,t,v) take the mark v (a number of marks) as an optional last argument and print it on the left of the line */
    function mk(v){ var W={0.5:'نصف درجة',1:'درجة',1.5:'درجة ونصف',2:'درجتان',2.5:'درجتان ونصف'}; return '<span class="pr-mk">'+(W[v]||L(v)+' درجات')+'</span>' }
    function h2(t,v){ return '<h4 class="pr-h">'+t+(v?mk(v):'')+'</h4>' }
    function q(n,t,v){ return '<div class="pr-q"><i>'+n+'</i><span>'+t+'</span>'+(v?mk(v):'')+'</div>' }
    function sub(t){ return '<div class="pr-sq">'+t+'</div>' }                  /* a lettered part of a question */
    function head(T,t1,t2){
      return '<div class="pr-top"><div><div class="pr-t1">'+t1+'</div><div class="pr-t2">'+t2+'</div></div>'+
        '<div class="pr-meta">'+(M.grade||'الصف العاشر')+' · '+(M.subject||'الكيمياء')+'<br>الوحدة '+L(M.unit)+': '+M.unitName+'<br>الدرس '+L(M.lesson)+': '+M.lessonName+'</div></div>'+
        (T?'<div class="pr-badge">نسخة المعلم: الإجابات النموذجية بالأخضر</div>':'');
    }
    function fields(mx){ return '<div class="pr-fields"><span>الاسم: </span><span class="s">الصف / الشعبة: </span><span class="s">التاريخ: </span><span class="s">الدرجة: '+(mx?'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;':'&nbsp;&nbsp;&nbsp;&nbsp;')+'/'+(mx?L(mx):'')+'</span></div>' }   /* fields(10): «الدرجة: ... /10» on an exam sheet */
    function pg(h){ return '<div class="pr-pg">'+h+'</div>' }
    function ul(cls,arr){ return '<ul class="'+cls+'">'+arr.map(function(a){ return '<li>'+a+'</li>' }).join('')+'</ul>' }
    function ol(arr){ return '<ol class="pr-st">'+arr.map(function(a){ return '<li><span>'+a+'</span></li>' }).join('')+'</ol>' }
    function two(a,b,w){ return '<div class="pr-two"><div class="pr-a">'+a+'</div><div class="pr-b"'+(w?' style="width:'+w+'mm"':'')+'>'+b+'</div></div>' }
    function fig(svg,cap){ return '<div class="pr-fig">'+svg+(cap?'<div class="pr-cap">'+cap+'</div>':'')+'</div>' }
    /* naming lines under a labelled drawing: tags = ['A','B',...], names = the teacher's answers */
    function nm(T,tags,names){ return tags.map(function(c,i){ return '<div class="pr-nm"><b>'+c+'</b><span>'+key(T,names[i])+'</span></div>' }).join('') }
    /* a results table. heads: column titles; rows: arrays of cells. A cell is a string (printed on both copies), {k:'..'} (an answer: teacher's copy only) or {} (an empty cell).
       The first column is the row label (grey). */
    function tbl(T,heads,rows,cls){
      return '<table class="pr-rs'+(cls?' '+cls:'')+'"><thead><tr>'+heads.map(function(h){ return '<th>'+h+'</th>' }).join('')+'</tr></thead><tbody>'+
        rows.map(function(r){ return '<tr>'+r.map(function(c,i){
          var v=(c&&typeof c==='object')?(c.k!=null?key(T,c.k):''):c;
          return '<td'+(i===0?' class="l"':'')+'>'+v+'</td>' }).join('')+'</tr>' }).join('')+'</tbody></table>';
    }
    function given(t){ return '<div class="pr-giv">'+t+'</div>' }              /* the box that introduces the given results of an exam sheet */
    function aim(t){ return '<div class="pr-aim">'+t+'</div>' }
    function row(){ return '<div class="pr-row">'+[].slice.call(arguments).join('')+'</div>' }
    function ans(T,label,k,unit){ return '<div class="pr-ans"><span>'+label+'</span><span class="pr-f">'+key(T,k)+'</span>'+(unit||'')+'</div>' }
    function work(T,keyHTML,cls,empty){ return '<div class="pr-work'+(cls?' '+cls:'')+'">'+(T?'<div class="pr-key">'+keyHTML+'</div>':(empty||'')) +'</div>' }
    function note(T,t){ return T?'<div class="pr-note"><span class="pr-key">'+t+'</span></div>':'' }       /* a note to the teacher */
    function tnote(T,t){ return T?'<div class="pr-tn">'+t+'</div>':'' }                                      /* a boxed note to the teacher (for example how to prepare a material) */
    return {L:L,key:key,ln:ln,lines:lines,fl:fl,inl:inl,mk:mk,h2:h2,q:q,sub:sub,head:head,fields:fields,pg:pg,ul:ul,ol:ol,two:two,fig:fig,nm:nm,tbl:tbl,given:given,aim:aim,row:row,ans:ans,work:work,note:note,tnote:tnote};
  }
  return {INK:INK,GL:GL,ST:ST,L:L,key:key,tag:tag,glass:glass,kit:kit};
})();
