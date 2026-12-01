/* ---------- pictures of lesson 4-2 drawn in code (the photographs and the book pictures are in photos.js) ---------- */

/* a shark silhouette in a 400 x 130 box (nose on the left); the tail's upper lobe is longer than the lower one (an asymmetrical tail) */
var SHARK_D='M8 72 C40 52 110 40 190 42 L206 14 L234 44 C282 48 332 58 372 66 L396 20 L388 70 L390 102 L370 80 C330 88 270 94 222 94 C196 94 170 100 150 112 L156 88 C104 92 44 90 8 72Z';
function sharkG(tr,sw,fill){
  return '<g transform="'+tr+'" fill="'+(fill||'none')+'" stroke="#0E2B45" stroke-width="'+(sw||2.4)+'" stroke-linejoin="round" stroke-linecap="round"><path d="'+SHARK_D+'"/><path d="M104 62 q5 9 0 18 M116 61 q5 9 0 18 M128 61 q5 9 0 17 M140 60 q5 9 0 16 M152 60 q5 8 0 15" stroke-width="1.6"/><circle cx="34" cy="66" r="3.4" fill="#0E2B45"/></g>';
}


/* the biological drawing of a bony fish: body, operculum, eye, lateral line, fins. Parts with their leader-line anchors (x, y in the 880 x 300 box) and the side of their label. */
var FISH_PARTS=[
  {k:'lat',a:'الخط الجانبي',x:283,y:100,s:'L'},
  {k:'eye',a:'العين',x:222,y:137,s:'L'},
  {k:'op',a:'الغطاء الخيشومي',x:260,y:178,s:'L'},
  {k:'pec',a:'الزعنفة الصدرية',x:302,y:225,s:'L'},
  {k:'pel',a:'الزعنفة الحوضية',x:392,y:258,s:'L'},
  {k:'dor',a:'الزعنفة الظهرية',x:440,y:42,s:'R'},
  {k:'cau',a:'الزعنفة الذيلية',x:670,y:150,s:'R'},
  {k:'ana',a:'الزعنفة الشرجية',x:546,y:238,s:'R'}
];
var FISH_FN={ /* the function of each part (student book p. 134-135) */
  lat:'يحسّ بتغيّرات المجال الكهربائي واهتزازات الماء: يساعد في التجمّع والتنقل واكتشاف الفرائس',
  eye:'الإبصار', op:'سديلة عظمية تغطي الخياشيم وتحميها، وبفتحها وإغلاقها يتدفق الماء إلى الخياشيم للتهوية وتبادل الغازات',
  pec:'تساعد في الاستدارة والتوازن والتوقف والسباحة', pel:'تساعد على الاستقرار (والتوازن)',
  dor:'للتوجيه والتوازن وحماية السمكة من الانقلاب، وتمكّنها من التوقف والانعطاف المفاجئ', cau:'المصدر الرئيسي لقوة الدفع', ana:'تساعد على استقرار السمكة في أثناء السباحة'
};
function fishBody(){
  return '<g fill="none" stroke="#0E2B45" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+
   '<path d="M200 150 C232 92 330 62 430 72 C510 80 560 112 600 142 L650 100 L672 150 L650 200 L600 158 C560 192 510 222 430 230 C330 238 232 208 200 150Z"/>'+
   '<path d="M275 100 C252 130 252 172 275 202"/><circle cx="232" cy="138" r="9"/><circle cx="232" cy="138" r="3.6" fill="#0E2B45"/>'+
   '<path d="M283 100 C380 128 480 144 598 150"/>'+
   '<path d="M360 74 C372 30 420 22 480 82"/><path d="M385 66 L392 40 M410 62 L418 30 M436 62 L446 32 M460 70 L472 46" stroke-width="1.8"/>'+
   '<path d="M290 182 C320 196 335 225 305 240 C288 222 280 200 290 182Z"/><path d="M380 228 L396 262 L420 229"/><path d="M500 216 C515 245 545 252 565 205"/>'+
   '<path d="M640 112 L652 150 L640 188 M624 124 L634 150 L624 176" stroke-width="1.8"/>'+
   '<path d="M312 130 q10 8 0 16 M334 128 q10 8 0 18 M356 130 q10 8 0 18 M378 133 q10 8 0 18 M400 134 q10 8 0 18 M422 135 q10 8 0 18 M444 136 q10 8 0 18 M466 138 q10 8 0 18 M488 140 q10 8 0 16" stroke-width="1.4" stroke-opacity=".55"/></g>';
}
/* mode: 'good' (labels with horizontal leader lines drawn by a ruler), 'game' (the same leader lines, no labels: the labels are slots over the picture), 'bad' (shaded, sketchy, labels written on the body with slanting lines) */
function fishSVG(mode,o){
  o=o||{}; var fs=o.fs||17, parts=FISH_PARTS.filter(function(p){ return !o.keys||o.keys.indexOf(p.k)>=0 });
  var h='<svg class="fgv" viewBox="'+(o.vb||'0 0 880 300')+'" role="img" aria-label="رسم بيولوجي لسمكة عظمية">';
  if(mode==='full'){ /* a drawing that fills the whole box: no room left for the labels */
    return h+'<g transform="translate(-196,-52) scale(1.43)">'+fishBody()+'</g></svg>';
  }
  if(mode==='bad'){
    h+='<defs><linearGradient id="shd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6f7a"/><stop offset="1" stop-color="#c3ced4"/></linearGradient></defs>'+
      '<g transform="translate(-60,6)"><path d="M200 150 C232 92 330 62 430 72 C510 80 560 112 600 142 L650 100 L672 150 L650 200 L600 158 C560 192 510 222 430 230 C330 238 232 208 200 150Z" fill="url(#shd)" stroke="#2b3a44" stroke-width="2.2"/>'+
      '<path d="M203 154 C236 96 332 68 432 78 C512 86 556 116 600 148" fill="none" stroke="#2b3a44" stroke-width="1.4" stroke-dasharray="7 5"/>'+
      '<path d="M360 74 C372 30 420 22 480 82Z" fill="#7d8e98" stroke="#2b3a44" stroke-width="2"/><path d="M290 182 C320 196 335 225 305 240 C288 222 280 200 290 182Z" fill="#7d8e98" stroke="#2b3a44" stroke-width="2"/>'+
      '<circle cx="232" cy="138" r="10" fill="#fff" stroke="#2b3a44" stroke-width="2"/></g>'+
      '<g stroke="#2b3a44" stroke-width="1.6" fill="none"><path d="M120 60 L215 120"/><path d="M130 240 L260 170"/><path d="M430 20 L360 115"/><path d="M700 60 L560 130"/><path d="M730 230 L585 170"/></g>'+
      '<g style="font-size:'+Math.round(fs*0.9)+'px;fill:#2b3a44"><text x="120" y="52" text-anchor="middle">زعنفة</text><text x="130" y="258" text-anchor="middle">زعنفة</text><text x="430" y="14" text-anchor="middle">ظهرية</text><text x="720" y="52" text-anchor="middle">ذيل</text><text x="745" y="248" text-anchor="middle">شرجية</text><text x="300" y="150" text-anchor="middle">سمكة</text></g></svg>';
    return h;
  }
  h+=fishBody();
  var sx=o.sx||150, ex=o.ex||712, tl=o.tl||80, tr=o.tr||782;
  h+='<g stroke="#0F8B9A" stroke-width="1.7" fill="none">'+parts.map(function(p){ return p.s==='L'?'<path d="M'+sx+' '+p.y+' H'+p.x+'"/>':'<path d="M'+p.x+' '+p.y+' H'+ex+'"/>' }).join('')+'</g>'+
    '<g fill="#EE6A4F">'+parts.map(function(p){ return '<circle cx="'+p.x+'" cy="'+p.y+'" r="4"/>' }).join('')+'</g>';
  if(mode==='good') h+='<g style="font-size:'+fs+'px;fill:#0E2B45;font-weight:700">'+parts.map(function(p){ return '<text x="'+(p.s==='L'?tl:tr)+'" y="'+(p.y+fs*0.35)+'" text-anchor="middle">'+p.a+'</text>' }).join('')+'</g>';
  return h+'</svg>';
}
/* the label slots of the game, positioned over the picture in percent of its 880 x 300 box */
function fishSlots(){
  return FISH_PARTS.map(function(p){
    var w=150, cx=p.s==='L'?78:792;
    return '<div class="mslot slot fsl" data-k="'+p.k+'" style="left:'+((cx-w/2)/8.8)+'%;top:'+((p.y-17)/3)+'%;width:'+(w/8.8)+'%"><span class="ph">؟</span></div>';
  }).join('');
}


/* ---------- new drawings of lesson 4-2 (our own, from the descriptions and the biological drawings of the student book) ---------- */
var INK='#0E2B45', TEAL='#0F8B9A', CORAL='#EE6A4F', PALE='#E3F4F6';
/* a label with a leader line: text at (tx,ty), the leader ends in a coral dot at (px,py); s = the number of points after which it shows (ptSync); anch = text-anchor */
function lab(t,tx,ty,px,py,anch,s,fs){
  return '<g class="lb"'+(s?' data-s="'+s+'"':'')+'><path d="M'+tx+' '+(ty+4)+' L'+px+' '+py+'" stroke="'+TEAL+'" stroke-width="1.8" fill="none"/><circle cx="'+px+'" cy="'+py+'" r="4.2" fill="'+CORAL+'"/>'+
    '<text x="'+tx+'" y="'+ty+'" text-anchor="'+(anch||'middle')+'" style="font-size:'+(fs||19)+'px;fill:'+INK+';font-weight:700">'+t+'</text></g>';
}
/* a letter marker for the exam-style drawings: a small circle with a letter and a leader to the part */
function mk(l,tx,ty,px,py){
  return '<g><path d="M'+tx+' '+ty+' L'+px+' '+py+'" stroke="'+INK+'" stroke-width="2" fill="none"/><circle cx="'+px+'" cy="'+py+'" r="3.6" fill="'+INK+'"/><circle cx="'+tx+'" cy="'+ty+'" r="15" fill="#fff" stroke="'+INK+'" stroke-width="2"/><text x="'+tx+'" y="'+(ty+7)+'" text-anchor="middle" style="font-size:20px;font-weight:800;fill:'+INK+'">'+l+'</text></g>';
}

/* the icons of the eight groups (a small flat drawing each, in a 64 x 64 box) */
function grpIcon(k,sz){
  var P={
   phyto:'<g fill="none" stroke="#1F9D55" stroke-width="3" stroke-linecap="round"><circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="7"/><path d="M32 8v10M32 46v10M8 32h10M46 32h10M15 15l7 7M42 42l7 7M49 15l-7 7M22 42l-7 7"/></g>',
   zoo:'<g fill="none" stroke="#C7771B" stroke-width="3" stroke-linecap="round"><ellipse cx="32" cy="26" rx="15" ry="11" fill="#FCE9C8"/><path d="M20 36c-2 8 0 14-4 20M27 38c0 8-1 12 0 18M36 38c0 8 1 12 0 18M44 36c2 8 0 14 4 20"/></g>',
   ech:'<path d="M32 5 L39 24 L59 25 L43 37 L49 57 L32 45 L15 57 L21 37 L5 25 L25 24Z" fill="#F7A55B" stroke="#B35A18" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="32" r="4.5" fill="#fff" stroke="#B35A18" stroke-width="2"/>',
   cru:'<g fill="#F4948A" stroke="#B14A31" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M10 30 C14 16 34 12 44 22 C52 26 56 32 58 40 L48 38 L52 46 L42 42 C32 48 18 44 10 30Z"/><path d="M12 38 L6 46 M20 42 L16 54 M30 44 L28 56 M40 44 L42 56" fill="none"/><circle cx="17" cy="27" r="2" fill="#fff"/></g>',
   bony:'<g fill="#7BC4E8" stroke="#1F6C9C" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"><path d="M6 32 C16 16 38 14 48 28 L60 18 L58 32 L60 46 L48 36 C38 50 16 48 6 32Z"/><path d="M26 18 C30 8 38 8 40 20 M30 46 L36 54 L42 44" fill="none"/><circle cx="16" cy="30" r="2.6" fill="#fff" stroke="none"/><path d="M24 22 C20 28 20 36 24 42" fill="none"/></g>',
   car:'<g fill="#9DB5C9" stroke="#3E5C78" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"><path d="M4 36 C14 28 28 26 40 28 L52 12 L50 30 L60 46 L48 42 C38 46 24 44 14 44 L18 52 L10 44Z"/><path d="M22 20 L30 8 L36 27" /><circle cx="11" cy="35" r="2.2" fill="#fff" stroke="none"/></g>',
   mac:'<g fill="none" stroke="#8A5A1E" stroke-width="3" stroke-linecap="round"><path d="M32 58 C30 44 36 36 32 24 C30 16 34 10 36 6"/><path d="M32 40 C22 36 18 28 20 18 C28 20 32 30 32 40Z M33 30 C42 28 48 20 46 10 C38 12 33 20 33 30Z" fill="#8FB04A" stroke="#4E7A22"/><circle cx="36" cy="38" r="3.4" fill="#C9E091" stroke="#4E7A22" stroke-width="2"/><path d="M26 58 H40 M28 58 L24 62 M36 58 L40 62 M32 58 V62"/></g>',
   plant:'<g fill="none" stroke="#2E8A3E" stroke-width="3" stroke-linecap="round"><path d="M22 44 C16 30 18 18 20 8 M32 44 C32 30 34 16 32 4 M42 44 C48 30 46 18 44 10"/><path d="M8 46 H56" stroke="#A87C3C"/><path d="M26 46 C24 54 22 56 20 60 M32 46 V58 M38 46 C40 54 42 56 44 60" stroke="#A87C3C"/><circle cx="32" cy="9" r="4" fill="#F7B6C8" stroke="#D8517A" stroke-width="2"/></g>'
  };
  return '<svg class="gic" viewBox="0 0 64 64" width="'+(sz||44)+'" height="'+(sz||44)+'" aria-hidden="true">'+(P[k]||'')+'</svg>';
}

/* from the microscopic to the blue whale: one ruler, the sizes grow to the right (the book gives only the blue whale's: 30 m, 180 000 kg) */
function sizeRulerSVG(){
  var items=[['phyto','العوالق النباتية'],['zoo','العوالق الحيوانية'],['cru','القشريات'],['bony','الأسماك'],['car','القرش']];
  var h='<svg class="fgv" viewBox="0 0 860 230" role="img" aria-label="من الكائنات المجهرية إلى الحوت الأزرق: الحجم يزداد من اليمين إلى اليسار">'+
   '<defs><marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="'+INK+'"/></marker></defs>'+
   '<path d="M830 170 H30" stroke="'+INK+'" stroke-width="3" marker-end="url(#ar)"/>';
  items.forEach(function(it,i){
    var x=800-i*118, s=0.95+i*0.17, ic=grpIcon(it[0],64).replace(/<svg[^>]*>/,'').replace('</svg>','');
    h+='<g transform="translate('+(x-32*s).toFixed(1)+','+(160-64*s).toFixed(1)+') scale('+s.toFixed(2)+')">'+ic+'</g><path d="M'+x+' 164 V176" stroke="'+INK+'" stroke-width="2.4"/>'+
      '<text x="'+x+'" y="200" text-anchor="middle" style="font-size:16px;fill:'+INK+'">'+it[1]+'</text>';
  });
  h+='<g transform="translate(30,76)"><path d="M204 62 C184 24 114 8 54 28 C34 36 22 50 8 38 L0 24 L0 66 L8 52 C20 68 36 74 58 78 C108 90 180 92 204 62Z" fill="#7BA9D4" stroke="'+INK+'" stroke-width="2.6" stroke-linejoin="round"/><path d="M184 70 C144 80 94 80 64 74" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="178" cy="58" r="3" fill="'+INK+'"/></g>'+
   '<path d="M130 164 V176" stroke="'+INK+'" stroke-width="2.4"/><text x="130" y="200" text-anchor="middle" style="font-size:18px;font-weight:800;fill:#B14A31">الحوت الأزرق: 30 m</text></svg>';
  return h;
}

/* a sea star seen from below (student book figure 4-6). Steps (ptSync): 1 five arms with the same shape (axes), 2 the water-filled tubes, 3 the tube feet, 4 mouth, stomach and anus */
function starPath(cx,cy,R,r){
  var v=[]; for(var i=0;i<10;i++){ var a=-Math.PI/2+i*Math.PI/5, d=i%2?r:R; v.push([cx+d*Math.cos(a),cy+d*Math.sin(a)]) }
  var m=v.map(function(p,i){ var q=v[(i+1)%10]; return [(p[0]+q[0])/2,(p[1]+q[1])/2] });
  var d='M'+m[9][0].toFixed(1)+' '+m[9][1].toFixed(1);
  for(var j=0;j<10;j++){ d+=' Q'+v[j][0].toFixed(1)+' '+v[j][1].toFixed(1)+' '+m[j][0].toFixed(1)+' '+m[j][1].toFixed(1) }
  return d+'Z';
}
function starSVG(o){
  o=o||{}; var cx=260, cy=222, R=176, h='<svg class="fgv" viewBox="0 0 520 440" role="img" aria-label="رسم لنجم بحر: خمس أذرع تتفرع من تجويف مركزي، وأقدام أنبوبية على الجانب السفلي">';
  h+='<path d="'+starPath(cx,cy,R,58)+'" fill="#FBD9A8" stroke="#B35A18" stroke-width="3" stroke-linejoin="round"/>';
  var ang=[0,1,2,3,4].map(function(i){ return -Math.PI/2+i*2*Math.PI/5 });
  h+='<g data-s="1" class="lb"><g stroke="'+TEAL+'" stroke-width="1.8" stroke-dasharray="7 6" fill="none">'+ang.map(function(a){ return '<path d="M'+cx+' '+cy+' L'+(cx+(R+14)*Math.cos(a)).toFixed(1)+' '+(cy+(R+14)*Math.sin(a)).toFixed(1)+'"/>' }).join('')+'</g>'+
    ang.map(function(a,i){ var x=cx+(R+26)*Math.cos(a), y=cy+(R+26)*Math.sin(a); return '<circle cx="'+x.toFixed(1)+'" cy="'+(y-5).toFixed(1)+'" r="12" fill="#fff" stroke="'+TEAL+'" stroke-width="2"/><text x="'+x.toFixed(1)+'" y="'+(y).toFixed(1)+'" text-anchor="middle" style="font-size:16px;font-weight:800;fill:'+INK+'">'+(i+1)+'</text>' }).join('')+'</g>';
  h+='<g data-s="2" class="lb" stroke="#3A8FC4" stroke-width="4.5" stroke-linecap="round" opacity=".85">'+ang.map(function(a){ return '<path d="M'+(cx+30*Math.cos(a)).toFixed(1)+' '+(cy+30*Math.sin(a)).toFixed(1)+' L'+(cx+(R-30)*Math.cos(a)).toFixed(1)+' '+(cy+(R-30)*Math.sin(a)).toFixed(1)+'"/>' }).join('')+'</g>';
  var feet=''; ang.forEach(function(a){ var nx=-Math.sin(a), ny=Math.cos(a); for(var k=0;k<7;k++){ var d=44+k*17; [-1,1].forEach(function(sd){ feet+='<circle cx="'+(cx+d*Math.cos(a)+sd*11*nx).toFixed(1)+'" cy="'+(cy+d*Math.sin(a)+sd*11*ny).toFixed(1)+'" r="4.4"/>' }) } });
  h+='<g data-s="3" class="lb" fill="#fff" stroke="#B14A31" stroke-width="2">'+feet+'</g>';
  h+='<g data-s="4" class="lb"><circle cx="'+cx+'" cy="'+cy+'" r="30" fill="#FFF4E2" stroke="#B35A18" stroke-width="2.6"/><circle cx="'+cx+'" cy="'+cy+'" r="11" fill="#7A2E10"/><circle cx="'+(cx+62)+'" cy="'+(cy-58)+'" r="6" fill="#7A2E10"/></g>';
  h+=lab('أقدام أنبوبية',440,60,cx+120*Math.cos(ang[1])+16,cy+120*Math.sin(ang[1])+8,'middle',3)+lab('أنابيب ممتلئة بالماء',92,70,cx+90*Math.cos(ang[4]),cy+90*Math.sin(ang[4]),'middle',2)+
    lab('الفم',50,300,cx-11,cy+4,'middle',4)+lab('المعدة',60,352,cx-22,cy+22,'middle',4)+lab('فتحة الشرج',440,168,cx+62,cy-58,'middle',4);
  return h+'</svg>';
}

/* a shrimp / lobster (student book figure 4-7). mode 'full' labels (steps 1..4 for ptSync), 'abcd' four letter markers for the exam question: A claw, B antenna, C carapace, D abdomen */
function shrimpBody(){
  return '<g fill="#F7C9BE" stroke="'+INK+'" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">'+
   /* carapace (cephalothorax) with a pointed beak at the front (left) */
   '<path d="M150 150 L205 128 C260 90 360 86 420 126 C446 146 452 176 440 204 C410 226 330 232 262 214 C220 202 186 180 150 150Z"/>'+
   /* abdomen: six segments curving down to the right */
   '<path d="M420 128 C470 124 520 140 548 168 C566 190 568 212 556 232 L502 226 C508 206 494 188 468 176 C450 168 440 170 438 200Z"/>'+
   '<path d="M446 134 C452 156 450 180 442 202 M474 134 C482 158 480 178 470 196 M502 144 C512 166 508 186 498 204 M530 160 C540 180 534 204 524 222" fill="none" stroke-width="2"/>'+
   /* tail fan */
   '<path d="M556 232 L596 248 L582 214Z M556 232 L612 232 L596 196Z M556 232 L584 274 L548 262Z"/>'+
   /* eye */
   '<circle cx="190" cy="140" r="9" fill="#fff"/><circle cx="190" cy="140" r="4" fill="'+INK+'"/>'+
   /* walking legs (four pairs) */
   '<g fill="none" stroke-width="3.2"><path d="M236 214 L214 262 L196 290"/><path d="M268 220 L252 270 L238 304"/><path d="M302 224 L296 276 L292 308"/><path d="M336 226 L342 278 L350 306"/></g>'+
   /* claw legs with small pincers */
   '<g fill="none" stroke-width="3.6"><path d="M180 186 L142 226 L112 244"/></g><path d="M112 244 L92 232 L96 256Z M112 244 L88 262 L100 270Z" fill="#F4948A" stroke-width="2.4"/>'+
   /* swimming legs under the abdomen */
   '<g fill="#F4948A" stroke-width="2.2"><path d="M456 206 L448 236 L470 232Z"/><path d="M484 214 L478 246 L500 240Z"/><path d="M512 222 L508 252 L530 244Z"/></g>'+
   /* antennae: a long one over the back, a short one in front */
   '<g fill="none" stroke-width="2.6"><path d="M170 138 C120 70 230 30 360 42 C470 52 560 90 640 150"/><path d="M174 150 C140 120 120 118 96 126"/></g></g>';
}
function shrimpSVG(mode){
  var h='<svg class="fgv" viewBox="-130 0 900 350" role="img" aria-label="رسم بيولوجي لقشري: درع، رأس صدري، بطن مجزأة، أرجل مفصلية وقرنا استشعار">'+shrimpBody();
  if(mode==='abcd'){
    return h+mk('A',60,300,102,246)+mk('B',50,70,100,125)+mk('C',330,26,330,96)+mk('D',640,86,540,176)+'</svg>';
  }
  h+=lab('قرن استشعار طويل',590,30,500,64,'middle',1,25)+lab('قرن استشعار قصير',-20,92,98,126,'middle',1,25);
  h+=lab('الدرع',270,38,262,98,'middle',2,25)+'<g class="lb" data-s="2"><path d="M150 168 H452" stroke="'+CORAL+'" stroke-width="2.4" stroke-dasharray="7 5" fill="none"/></g>'+lab('رأس صدري',300,170,340,180,'middle',2,24);
  h+=lab('رجل كلابية (مخلب)',-10,300,110,246,'middle',3,25)+lab('أرجل المشي',210,340,250,296,'middle',3,25)+lab('أرجل السباحة',480,300,484,246,'middle',3,25)+
    lab('البطن المجزأة',660,100,520,150,'middle',4,25)+lab('ذيل على شكل مروحة',650,326,590,262,'middle',4,25);
  return h+'</svg>';
}

/* the internal and external view of a bony fish used by the labelled slides: the body outline of fishBody() drawn lightly, with the inside: backbone, gills, swim bladder, gut */
function fishInSVG(mode){
  var h='<svg class="fgv" viewBox="0 0 880 300" role="img" aria-label="رسم للسمات الداخلية لسمكة عظمية: الهيكل العظمي والخياشيم ومثانة العوم">'+
   '<g fill="#F4FAFB" stroke="'+INK+'" stroke-width="2.6" stroke-linejoin="round"><path d="M200 150 C232 92 330 62 430 72 C510 80 560 112 600 142 L650 100 L672 150 L650 200 L600 158 C560 192 510 222 430 230 C330 238 232 208 200 150Z"/></g>'+
   /* backbone with vertebrae and ribs */
   '<g stroke="#6B7C86" stroke-width="3.2" fill="none" stroke-linecap="round"><path d="M270 126 C380 112 500 124 604 148"/>'+[0,1,2,3,4,5,6,7,8,9,10,11,12].map(function(i){ var x=290+i*24, y=124-Math.sin(i*0.25)*2+ (i*1.7); return '<path d="M'+x+' '+(y-8)+' V'+(y+8)+'" stroke-width="2.4"/>' }).join('')+'</g>'+
   '<g stroke="#8B9AA3" stroke-width="2" fill="none">'+[0,1,2,3,4,5,6].map(function(i){ var x=300+i*26; return '<path d="M'+x+' '+(126+i*1.5)+' C'+(x+8)+' '+(160+i*1)+' '+(x+10)+' '+(180)+' '+(x+2)+' 196"/>' }).join('')+'</g>'+
   /* gills behind the head */
   '<g fill="none" stroke="#D8453C" stroke-width="4" stroke-linecap="round">'+[0,1,2,3].map(function(i){ return '<path d="M'+(250+i*8)+' 112 C'+(236+i*8)+' 140 '+(236+i*8)+' 170 '+(252+i*8)+' 194"/>' }).join('')+'</g>'+
   /* swim bladder above the gut */
   '<ellipse cx="425" cy="162" rx="80" ry="22" fill="#CDEAF7" stroke="#2E7CA8" stroke-width="2.6"/>'+
   /* stomach and gut */
   '<path d="M318 198 C340 182 372 186 388 202 C404 218 440 222 470 208 C500 198 520 204 540 196" fill="none" stroke="#C7771B" stroke-width="7" stroke-linecap="round" opacity=".8"/>'+
   '<circle cx="232" cy="138" r="9" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/><circle cx="232" cy="138" r="3.6" fill="'+INK+'"/>';
  if(mode==='abcd') return h+mk('A',300,34,282,112)+mk('B',470,38,440,148)+mk('C',640,44,560,132)+mk('D',380,276,360,196)+'</svg>';
  h+=lab('خياشيم',150,60,258,128,'middle',1)+lab('هيكل عظمي',330,28,330,118,'middle',2)+lab('مثانة العوم',500,282,455,172,'middle',3)+lab('جهاز هضمي',240,270,350,196,'middle',4,17);
  return h+'</svg>';
}

/* a shark with its eight fins, the gill slits, the spiracle and the lateral line (student book pp. 135-136). Steps: 1 fins, 2 gill slits and spiracle, 3 lateral line under the skin, 4 denticles */
function sharkLabSVG(){
  var h='<svg class="fgv" viewBox="0 0 880 420" role="img" aria-label="قرش بزعانفه الثماني وشقوقه الخيشومية">';
  h+='<g transform="translate(40,86) scale(1.95)">'+sharkG('translate(0,0)',1.6,'#E3F4F6')+
    /* the second dorsal, pelvic and anal fins that the silhouette does not carry */
    '<g fill="#E3F4F6" stroke="'+INK+'" stroke-width="1.6" stroke-linejoin="round"><path d="M300 53 L312 40 L324 58Z"/><path d="M262 92 L276 110 L292 90Z"/><path d="M330 86 L340 100 L350 84Z"/></g></g>';
  h+='<g class="lb" data-s="3"><path d="M96 232 C220 214 360 220 560 244" stroke="'+CORAL+'" stroke-width="2.4" stroke-dasharray="8 6" fill="none"/></g>';
  h+=lab('زعنفة ظهرية (1)',470,60,452,118,'middle',1)+lab('زعنفة ظهرية (2)',640,110,688,160,'middle',1)+lab('زعنفة ذيلية',790,52,790,138,'middle',1)+
    lab('زعنفة صدرية',250,396,356,302,'middle',1)+lab('زعنفة حوضية',600,396,584,292,'middle',1)+lab('زعنفة شرجية',750,360,706,268,'middle',1);
  h+=lab('شقوق خيشومية',150,50,258,170,'middle',2)+lab('فتحة تنفسية',60,108,160,162,'middle',2,17)+lab('خط جانبي (تحت الجلد)',440,396,440,236,'middle',3,17);
  return h+'</svg>';
}

/* a kelp (student book figure 4-10). mode 'full': labels in steps (1 blades, 2 gas bladder, 3 stipe, 4 holdfast); 'ab': letters A (gas bladder) and B (holdfast) for the exam question */
function kelpInner(){
  var h='';
  h+='<path d="M10 500 C90 470 170 484 230 478 C300 472 380 486 450 498 V520 H10Z" fill="#C9B79A" stroke="#8A7556" stroke-width="2.4"/>';
  /* holdfast: root-like claws on the rock */
  h+='<g fill="none" stroke="#6B4A1C" stroke-width="4" stroke-linecap="round"><path d="M232 468 C206 462 188 470 176 484 M232 468 C214 478 206 490 200 500 M232 468 C240 480 242 492 244 502 M232 468 C256 462 276 470 290 484 M232 468 C252 480 266 490 272 500"/></g>';
  /* stipe */
  h+='<path d="M232 468 C226 420 244 380 236 330 C230 290 242 250 238 200 C236 160 240 130 244 96" fill="none" stroke="#6B4A1C" stroke-width="9" stroke-linecap="round"/>';
  /* blades with gas bladders at their bases */
  var bl=[[240,120,-1,60],[240,150,1,70],[238,196,-1,86],[240,226,1,78],[236,272,-1,96],[238,306,1,84]];
  bl.forEach(function(b,i){ var x=b[0],y=b[1],d=b[2],L=b[3];
    h+='<path d="M'+x+' '+y+' C'+(x+d*L*0.6)+' '+(y-L*0.18)+' '+(x+d*L*1.15)+' '+(y-L*0.22)+' '+(x+d*L*1.5)+' '+(y-L*0.5)+' C'+(x+d*L*1.2)+' '+(y+L*0.05)+' '+(x+d*L*0.7)+' '+(y+L*0.2)+' '+x+' '+y+'Z" fill="#8FB04A" stroke="#4E7A22" stroke-width="2.4" stroke-linejoin="round"/>';
    h+='<circle cx="'+(x+d*8)+'" cy="'+(y+6)+'" r="8" fill="#C9E091" stroke="#4E7A22" stroke-width="2.2"/>'; });
  return h;
}
function kelpSVG(mode){
  var h='<svg class="fgv" viewBox="0 0 460 520" role="img" aria-label="رسم لطحلب كبير: أنصال ومثانات هوائية وستيب ومثبّت">'+kelpInner();
  if(mode==='ab') return h+mk('A',110,296,224,312)+mk('B',360,440,262,484)+'</svg>';
  h+=lab('أنصال',360,92,330,134,'middle',1)+lab('مثانة هوائية',100,214,224,208,'middle',2)+lab('ستيب',390,300,246,284,'middle',3)+lab('مثبِّت',380,448,262,480,'middle',4);
  return h+'</svg>';
}

/* a seagrass (student book figure 4-13): leaves, flower, rhizome and roots in the sand. Steps: 1 leaves, 2 flower, 3 rhizome, 4 roots */
function seagrassInner(){
  var h='';
  h+='<path d="M0 230 C80 218 170 236 260 226 C340 218 410 232 460 226 V400 H0Z" fill="#E7D3A5" stroke="#B49A5E" stroke-width="2.4"/>';
  /* rhizome (horizontal, in the sand) */
  h+='<path d="M70 276 C150 262 230 290 330 270 C370 262 392 266 410 274" fill="none" stroke="#8A5A2B" stroke-width="10" stroke-linecap="round"/><g stroke="#B57F4C" stroke-width="3" opacity=".7"><path d="M120 266 V286 M200 280 V298 M280 280 V296 M356 266 V284"/></g>';
  /* roots */
  h+='<g fill="none" stroke="#A8743C" stroke-width="3.2" stroke-linecap="round"><path d="M110 272 C100 304 92 326 80 356 M130 274 C132 310 124 336 126 372 M210 284 C206 312 214 336 208 366 M290 280 C284 314 296 340 290 372 M340 272 C350 304 346 330 358 356 M370 268 C380 292 390 312 396 338"/></g>';
  /* leaves: long thin blades rising from the rhizome nodes */
  var L=[[100,276,-24,180],[118,274,-8,215],[134,274,12,196],[204,284,-14,205],[220,284,4,170],[286,278,-18,200],[300,276,0,224],[318,274,18,190],[352,268,-6,170],[370,268,12,150]];
  h+='<g fill="none" stroke="#2E8A3E" stroke-width="7" stroke-linecap="round">'+L.map(function(l){ return '<path d="M'+l[0]+' '+l[1]+' C'+(l[0]+l[2]*0.4)+' '+(l[1]-l[3]*0.4)+' '+(l[0]+l[2]*0.9)+' '+(l[1]-l[3]*0.7)+' '+(l[0]+l[2])+' '+(l[1]-l[3]*0.92)+'"/>' }).join('')+'</g>';
  /* flower at the base of a leaf group */
  h+='<g><circle cx="232" cy="206" r="9" fill="#F7B6C8" stroke="#D8517A" stroke-width="2.4"/><circle cx="244" cy="200" r="7" fill="#F7B6C8" stroke="#D8517A" stroke-width="2.2"/><path d="M226 214 L222 262" stroke="#2E8A3E" stroke-width="3"/></g>';
  return h;
}
function seagrassSVG(){
  var h='<svg class="fgv" viewBox="0 0 460 400" role="img" aria-label="رسم لحشيشة بحر: أوراق وزهرة ورايزوم وجذور">'+seagrassInner();
  var L=[[100,276,-24,180],[118,274,-8,215],[134,274,12,196],[204,284,-14,205],[220,284,4,170],[286,278,-18,200],[300,276,0,224],[318,274,18,190],[352,268,-6,170],[370,268,12,150]];
  h+=lab('أوراق',390,50,L[7][0]+L[7][2],L[7][1]-L[7][3]*0.92,'middle',1)+lab('زهرة',100,170,222,200,'middle',2)+lab('رايزوم',60,330,150,272,'middle',3)+lab('جذور',410,380,350,350,'middle',4);
  return h+'</svg>';
}

/* figure 4-3 of the activity book: a macroalga (blade, stipe, holdfast on a rock) and a marine plant (leaves, flower, rhizome, roots in mud), side by side */
function fig43SVG(){
  return '<svg class="fgv" viewBox="0 0 960 430" role="img" aria-label="الشكل 4-3: الطحالب الكبيرة والنباتات البحرية">'+
   '<g transform="translate(10,40) scale(.74)">'+kelpInner()+'</g>'+
   lab('نصل',330,100,196,160,'middle')+lab('ستيب',350,200,186,260,'middle')+lab('مثبت',350,300,184,366,'middle')+lab('ركيزة',60,358,100,380,'middle')+
   '<text x="190" y="30" text-anchor="middle" style="font-size:24px;font-weight:800;fill:#0B6572">طحلب كبير</text>'+
   '<g transform="translate(470,34) scale(.98)">'+seagrassInner()+'</g>'+
   lab('أوراق',900,70,820,86,'middle')+lab('زهرة',900,140,716,208,'middle')+lab('رايزوم',900,250,760,318,'middle')+lab('جذور',900,350,820,386,'middle')+
   '<text x="690" y="30" text-anchor="middle" style="font-size:24px;font-weight:800;fill:#0B6572">نبات بحري</text></svg>';
}

/* ---------- charts drawn in code (values read from the books' figures and tables) ---------- */
/* a histogram: touching bars (the activity book asks for a histogram, not a bar chart), labels under the bars */
function histSVG(labels,vals,o){
  o=o||{}; var W=560,H=330,L=64,B=44,T=18,max=o.max||850,min=o.min||600, bw=(W-L-14)/vals.length, y=function(v){ return T+(H-T-B)*(1-(v-min)/(max-min)) };
  var h='<svg class="fgv" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(o.alt||'مدرج تكراري')+'">';
  for(var g=min;g<=max;g+=(o.step||50)){ h+='<path d="M'+L+' '+y(g).toFixed(1)+' H'+(W-8)+'" stroke="#D5E5EA" stroke-width="1"/><text x="'+(L-8)+'" y="'+(y(g)+5).toFixed(1)+'" text-anchor="end" style="font-size:14px;fill:'+INK+'">'+g+'</text>'; }
  vals.forEach(function(v,i){ h+='<rect x="'+(L+i*bw).toFixed(1)+'" y="'+y(v).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(H-B-y(v)).toFixed(1)+'" fill="#7BC4E8" stroke="'+INK+'" stroke-width="2"/><text x="'+(L+(i+.5)*bw).toFixed(1)+'" y="'+(H-B+20)+'" text-anchor="middle" style="font-size:14px;fill:'+INK+'">'+labels[i]+'</text>' });
  h+='<path d="M'+L+' '+T+' V'+(H-B)+' H'+(W-8)+'" stroke="'+INK+'" stroke-width="2.6" fill="none"/><text x="'+(L+(W-L)/2)+'" y="'+(H-8)+'" text-anchor="middle" style="font-size:16px;fill:'+INK+';font-weight:700">'+(o.xl||'العام')+'</text>'+
    '<text transform="translate(16,'+(T+(H-T-B)/2)+') rotate(-90)" text-anchor="middle" style="font-size:15px;fill:'+INK+';font-weight:700">'+(o.yl||'مقدار الصيد (آلاف الأطنان)')+'</text>';
  return h+'</svg>';
}
/* two lines (the Chagos sharks, activity book figure 4-4; values read roughly from the figure) */
function linesSVG(){
  var W=620,H=340,L=74,B=44,T=18, x=function(yr){ return L+(yr-1976)/(2012-1976)*(W-L-20) }, y=function(v){ return T+(H-T-B)*(1-v/800000) };
  var A=[[1976,200000],[1980,262000],[1984,320000],[1988,358000],[1992,372000],[1996,398000],[2000,470000],[2004,520000],[2008,565000],[2012,590000]];
  var S=[[1976,355000],[1980,315000],[1984,225000],[1988,150000],[1992,85000],[1996,40000],[2000,38000],[2004,34000],[2008,31000],[2012,28000]];
  function pl(P,c){ return '<polyline fill="none" stroke="'+c+'" stroke-width="4" stroke-linejoin="round" points="'+P.map(function(p){ return x(p[0]).toFixed(1)+','+y(p[1]).toFixed(1) }).join(' ')+'"/>' }
  var h='<svg class="fgv" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="أعداد القرش فضيّ الطرف وقرش الشعاب الرمادي بين 1976 و2012">';
  [0,200000,400000,600000,800000].forEach(function(v){ h+='<path d="M'+L+' '+y(v).toFixed(1)+' H'+(W-12)+'" stroke="#D5E5EA"/><text x="'+(L-8)+'" y="'+(y(v)+5).toFixed(1)+'" text-anchor="end" style="font-size:13px;fill:'+INK+'">'+v.toLocaleString('en')+'</text>' });
  [1976,1984,1992,2000,2008].forEach(function(yr){ h+='<text x="'+x(yr).toFixed(1)+'" y="'+(H-B+20)+'" text-anchor="middle" style="font-size:14px;fill:'+INK+'">'+yr+'</text>' });
  h+='<path d="M'+L+' '+T+' V'+(H-B)+' H'+(W-12)+'" stroke="'+INK+'" stroke-width="2.6" fill="none"/>'+pl(A,'#2E8A3E')+pl(S,'#C4452B')+
   '<text x="'+x(2002)+'" y="'+(y(560000)-10)+'" style="font-size:17px;font-weight:800;fill:#2E8A3E" text-anchor="middle">قرش الشعاب الرمادي</text><text x="'+x(2006)+'" y="'+(y(110000))+'" style="font-size:17px;font-weight:800;fill:#C4452B" text-anchor="middle">القرش فضيّ الطرف</text>'+
   '<text x="'+(L+(W-L)/2)+'" y="'+(H-6)+'" text-anchor="middle" style="font-size:15px;font-weight:700;fill:'+INK+'">العام</text><text transform="translate(14,'+(T+(H-T-B)/2)+') rotate(-90)" text-anchor="middle" style="font-size:14px;font-weight:700;fill:'+INK+'">وفرة الجماعة الأحيائية</text>';
  return h+'</svg>';
}
/* the aquaculture of Oman 2000-2021 (student book figure 4-11; values read roughly from the figure) */
function aquaSVG(){
  var yrs=[],vals=[]; var V={2003:350,2004:510,2005:210,2006:110,2007:95,2008:125,2009:120,2010:120,2011:160,2012:165,2013:355,2014:280,2015:165,2016:100,2017:85,2018:450,2019:1050,2020:1300,2021:1700};
  for(var y=2000;y<=2021;y++){ yrs.push(y); vals.push(V[y]||0) }
  var W=640,H=350,L=64,B=62,T=14, bw=(W-L-14)/yrs.length, yy=function(v){ return T+(H-T-B)*(1-v/1800) };
  var h='<svg class="fgv" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="إنتاج الاستزراع المائي في سلطنة عُمان 2000-2021">';
  [0,200,400,600,800,1000,1200,1400,1600,1800].forEach(function(v){ h+='<path d="M'+L+' '+yy(v).toFixed(1)+' H'+(W-8)+'" stroke="#D5E5EA"/><text x="'+(L-8)+'" y="'+(yy(v)+5).toFixed(1)+'" text-anchor="end" style="font-size:12px;fill:'+INK+'">'+v+'</text>' });
  yrs.forEach(function(yr,i){ var v=vals[i]; if(v) h+='<rect x="'+(L+i*bw+2).toFixed(1)+'" y="'+yy(v).toFixed(1)+'" width="'+(bw-4).toFixed(1)+'" height="'+(H-B-yy(v)).toFixed(1)+'" fill="#4C86C6" stroke="'+INK+'" stroke-width="1.4"/>'; h+='<text transform="translate('+(L+(i+.5)*bw).toFixed(1)+','+(H-B+8)+') rotate(-90)" text-anchor="end" style="font-size:12px;fill:'+INK+'">'+yr+'</text>' });
  h+='<path d="M'+L+' '+T+' V'+(H-B)+' H'+(W-8)+'" stroke="'+INK+'" stroke-width="2.6" fill="none"/><text transform="translate(16,'+(T+(H-T-B)/2)+') rotate(-90)" text-anchor="middle" style="font-size:14px;font-weight:700;fill:'+INK+'">إنتاج الاستزراع المائي (طن متري)</text>'+
   '<text x="'+(L+(W-L)/2)+'" y="'+(H-2)+'" text-anchor="middle" style="font-size:15px;font-weight:700;fill:'+INK+'">السنوات</text>';
  return h+'</svg>';
}

/* plankton drifting with the current in the sunlit surface water (our own scene) */
function driftSVG(){
  var h='<svg class="fgv" viewBox="0 0 560 360" role="img" aria-label="عوالق تنجرف مع التيار في المياه السطحية المضاءة">'+
   '<defs><linearGradient id="dw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE8F5"/><stop offset="1" stop-color="#4C86C6"/></linearGradient></defs><rect width="560" height="360" rx="18" fill="url(#dw)"/>'+
   '<circle cx="470" cy="46" r="26" fill="#FFE27A" stroke="#E9A93B" stroke-width="3"/><g stroke="#E9A93B" stroke-width="3" stroke-linecap="round"><path d="M470 8v-6M470 90v-6M432 46h-8M516 46h-8M443 19l-5-5M497 19l5-5"/></g>';
  var seed=7; function r(){ seed=(seed*16807)%2147483647; return (seed-1)/2147483646 }
  for(var i=0;i<26;i++){ var x=30+r()*500, y=84+r()*230, z=r()<0.55; h+=z?'<ellipse cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" rx="8" ry="6" fill="#F7A55B" stroke="#B35A18" stroke-width="1.6"/><path d="M'+(x-4).toFixed(0)+' '+(y+5).toFixed(0)+' l-2 9 M'+(x+4).toFixed(0)+' '+(y+5).toFixed(0)+' l2 9" stroke="#B35A18" stroke-width="1.5"/>':'<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="6" fill="#7BD38A" stroke="#1F7A3A" stroke-width="1.6"/>'; }
  h+='<g stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".9"><path d="M40 330 C160 300 260 350 380 318 L530 322" marker-end="url(#da)"/></g><defs><marker id="da" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#fff"/></marker></defs>'+
   '<text x="280" y="352" text-anchor="middle" style="font-size:17px;font-weight:800;fill:#fff">تيار الماء</text>'+
   '<g style="font-size:15px;font-weight:700"><circle cx="30" cy="22" r="7" fill="#7BD38A" stroke="#1F7A3A" stroke-width="1.6"/><text x="44" y="27" fill="#0E2B45">عوالق نباتية</text><ellipse cx="170" cy="22" rx="8" ry="6" fill="#F7A55B" stroke="#B35A18" stroke-width="1.6"/><text x="184" y="27" fill="#0E2B45">عوالق حيوانية</text></g></svg>';
  return h;
}

/* denticles: overlapping tooth-like scales that all point backwards (shark skin) */
function denticlesSVG(){
  var h='<svg class="fgv" viewBox="0 0 420 150" role="img" aria-label="سنينات: حراشف متداخلة شبيهة بالأسنان تتجه إلى الخلف"><rect width="420" height="150" rx="14" fill="#E3F4F6"/>';
  for(var r=0;r<3;r++){ for(var i=0;i<7;i++){ var x=30+i*52+(r%2)*26, y=18+r*34; h+='<path d="M'+x+' '+(y+30)+' Q'+(x+16)+' '+(y-8)+' '+(x+46)+' '+(y+14)+' Q'+(x+22)+' '+(y+30)+' '+x+' '+(y+30)+'Z" fill="#CFE3F0" stroke="#3E5C78" stroke-width="2"/>' } }
  h+='<path d="M360 130 H70" stroke="'+CORAL+'" stroke-width="3" marker-end="url(#dnar)"/><defs><marker id="dnar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="'+CORAL+'"/></marker></defs><text x="215" y="146" text-anchor="middle" style="font-size:14px;font-weight:700;fill:#B14A31">اتجاه الماء: الحراشف تقلّل الاحتكاك</text></svg>';
  return h;
}
