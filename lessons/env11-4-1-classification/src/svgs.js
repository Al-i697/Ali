/* ---------- pictures of lesson 4-1 drawn in code (the photographs are in photos.js) ---------- */

/* a shark silhouette in a 400 x 130 box (nose on the left); the tail's upper lobe is longer than the lower one (an asymmetrical tail) */
var SHARK_D='M8 72 C40 52 110 40 190 42 L206 14 L234 44 C282 48 332 58 372 66 L396 20 L388 70 L390 102 L370 80 C330 88 270 94 222 94 C196 94 170 100 150 112 L156 88 C104 92 44 90 8 72Z';
function sharkG(tr,sw,fill){
  return '<g transform="'+tr+'" fill="'+(fill||'none')+'" stroke="#0E2B45" stroke-width="'+(sw||2.4)+'" stroke-linejoin="round" stroke-linecap="round"><path d="'+SHARK_D+'"/><path d="M104 62 q5 9 0 18 M116 61 q5 9 0 18 M128 61 q5 9 0 17 M140 60 q5 9 0 16 M152 60 q5 8 0 15" stroke-width="1.6"/><circle cx="34" cy="66" r="3.4" fill="#0E2B45"/></g>';
}

/* why we classify: a great white shark (4 m) and a dwarf lanternshark (16 cm) at the same scale; both have a skeleton of cartilage and denticles */
function sharkScaleSVG(){
  return '<svg class="fgv" viewBox="0 0 440 262" role="img" aria-label="قرش أبيض كبير طوله 4 أمتار وقرش الفانوس القزم طوله 16 سنتيمتراً بالمقياس نفسه">'+
    ''+
    sharkG('translate(20,20) scale(1)',2.6,'#E3F4F6')+
    '<path d="M24 140 H388" stroke="#EE6A4F" stroke-width="2.4"/><path d="M24 132 V148 M388 132 V148" stroke="#EE6A4F" stroke-width="2.4"/>'+
    '<text x="206" y="172" text-anchor="middle" style="font-size:22px;fill:#B14A31">القرش الأبيض الكبير: 4 m</text>'+
    sharkG('translate(190,196) scale(.1)',3.5,'#E3F4F6')+
    '<path d="M190 226 H230" stroke="#EE6A4F" stroke-width="2"/><path d="M190 221 V231 M230 221 V231" stroke="#EE6A4F" stroke-width="2"/>'+
    '<text x="210" y="252" text-anchor="middle" style="font-size:17px;fill:#B14A31">قرش الفانوس القزم: 16 cm (بحجم كف اليد)</text></svg>';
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

/* the blue shark (biological drawing, student book figure 2-4) with the four features the key uses */
function sharkDrawSVG(){
  return '<svg class="fgv" viewBox="0 0 440 210" role="img" aria-label="رسم بيولوجي لقرش أزرق">'+
    sharkG('translate(20,56) scale(1)',2.6,'none')+
    '<g stroke="#0F8B9A" stroke-width="1.6" fill="none"><path d="M54 122 V70"/><path d="M28 128 V168"/><path d="M140 118 V168"/><path d="M416 76 V34 H404"/></g>'+
    '<g fill="#EE6A4F"><circle cx="54" cy="122" r="3.6"/><circle cx="28" cy="128" r="3.6"/><circle cx="140" cy="118" r="3.6"/><circle cx="416" cy="76" r="3.6"/></g>'+
    '<g style="font-size:17px;fill:#0E2B45;font-weight:700" text-anchor="middle"><text x="58" y="62">عين</text><text x="40" y="190">خطم</text><text x="150" y="190">شقوق خيشومية</text><text x="316" y="26">زعنفة ذيلية (غير متناظرة)</text></g></svg>';
}

/* a small key as a flow chart (our own example, not the book's): three questions, three animals */
function keyFlowSVG(){
  function box(x,y,w,t,c){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="46" rx="12" fill="'+(c||'#fff')+'" stroke="#0F8B9A" stroke-width="2"/><text x="'+(x+w/2)+'" y="'+(y+30)+'" text-anchor="middle" style="font-size:19px">'+t+'</text>' }
  function ar2(x1,y1,x2,y2,t,tx,ty){ return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="#0E2B45" stroke-width="2" marker-end="url(#ah)"/>'+(t?'<text x="'+tx+'" y="'+ty+'" text-anchor="middle" style="font-size:16px;fill:#B14A31">'+t+'</text>':'') }
  return '<svg class="fgv" viewBox="0 0 520 330" role="img" aria-label="مفتاح تشعيب بسيط في ثلاث خطوات"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#0E2B45"/></marker></defs>'+
    box(150,10,220,'1. له لوامس؟')+
    ar2(150,56,95,118,'نعم',108,92)+ar2(370,56,420,118,'لا',414,92)+
    box(20,118,150,'قنديل البحر','#E3F4F6')+
    box(330,118,170,'2. له أرجل مفصلية؟')+
    ar2(350,164,290,226,'نعم',312,200)+ar2(480,164,440,226,'لا',470,200)+
    box(200,226,140,'سرطان البحر','#E3F4F6')+box(380,226,130,'سمكة','#E3F4F6')+'</svg>';
}

/* small icons for the five features of the six-animals key (student book table 4-1 style key, end-of-unit question 4): what "tentacles", "antennae", "vertical swimming with a dorsal fin", "long body" and "stripes" look like.
   Drawn in code (our own): the feature is coral, the animal teal. n = 1..5 (the step of the key) */
function featIcon(n,sz){
  var T='#0C7A88', L='#CDEAEE', C='#EE6A4F', I='#0E2B45', s='';
  if(n===1) s='<path d="M7 24 A17 15 0 0 1 41 24 Z" fill="'+L+'" stroke="'+T+'" stroke-width="2.4"/><g fill="none" stroke="'+C+'" stroke-width="3" stroke-linecap="round"><path d="M13 25 q-3 7 0 12 t0 8"/><path d="M20 25 q-3 7 0 12 t0 8"/><path d="M27 25 q3 7 0 12 t0 8"/><path d="M34 25 q3 7 0 12 t0 8"/></g>';
  if(n===2) s='<ellipse cx="22" cy="34" rx="18" ry="8" fill="'+L+'" stroke="'+T+'" stroke-width="2.4"/><g stroke="'+C+'" stroke-width="4" stroke-linecap="round"><path d="M34 29 L37 13"/><path d="M40 31 L45 17"/></g>';
  if(n===3) s='<ellipse cx="22" cy="27" rx="8" ry="17" fill="'+L+'" stroke="'+T+'" stroke-width="2.4"/><path d="M29 14 L41 22 L29 32 Z" fill="'+C+'" stroke="'+C+'" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 42 V9 M3 14 L7 9 L11 14" fill="none" stroke="'+I+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
  if(n===4) s='<path d="M5 36 C12 14 20 14 24 27 S36 40 43 17" fill="none" stroke="'+C+'" stroke-width="8" stroke-linecap="round"/><circle cx="41" cy="16" r="2.2" fill="#fff"/><path d="M5 45 H43 M9 41 L5 45 L9 49 M39 41 L43 45 L39 49" fill="none" stroke="'+I+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  if(n===5) s='<defs><clipPath id="fic5"><ellipse cx="22" cy="26" rx="17" ry="11"/></clipPath></defs><path d="M37 26 L46 17 V35 Z" fill="'+T+'"/><ellipse cx="22" cy="26" rx="17" ry="11" fill="#F3A07F"/><g clip-path="url(#fic5)" fill="#fff"><rect x="12" y="10" width="5" height="32"/><rect x="25" y="10" width="5" height="32"/></g><ellipse cx="22" cy="26" rx="17" ry="11" fill="none" stroke="'+T+'" stroke-width="2.2"/><circle cx="9" cy="23" r="1.8" fill="'+I+'"/>';
  return '<svg class="fic" viewBox="0 0 48 50" width="'+(sz||44)+'" height="'+(sz||44)+'" aria-hidden="true">'+s+'</svg>';
}

/* ---- the taxonomic pyramid (slide "pyr"): an upside-down funnel of eight rows, from the domain (all eukaryotes) to the species (the blue shark). Small drawn animals and plants in each row: fewer as we go down.
   The drawings are our own, schematic; only the ranks and the blue shark's names are from the student book (figure 1-4). ---- */
function pyrIcon(k,w){
  var S=' stroke="#0E2B45" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', F=' fill="#fff"', N=' fill="none"', I='<svg class="pi" viewBox="0 0 60 40" width="'+(w||48)+'" height="'+Math.round((w||48)*2/3)+'" aria-hidden="true"'+S+'>', P={
    leaf:'<path d="M8 32C8 12 28 6 52 9C52 28 34 36 8 32Z"'+F+'/><path d="M8 32L42 15"'+N+'/>',
    mush:'<path d="M8 24C8 6 52 6 52 24Z"'+F+'/><rect x="24" y="24" width="12" height="12" rx="3"'+F+'/>',
    amoeba:'<path d="M12 22C8 10 24 6 32 10C44 4 54 16 48 26C52 34 38 38 30 32C20 38 8 32 12 22Z"'+F+'/><circle cx="30" cy="21" r="4.5" fill="#EE6A4F"/>',
    crab:'<ellipse cx="30" cy="24" rx="14" ry="9"'+F+'/><path d="M16 22L9 15M14 26L6 29M44 22L51 15M46 26L54 29M22 31L18 37M38 31L42 37"'+N+'/><circle cx="8" cy="12" r="4"'+F+'/><circle cx="52" cy="12" r="4"'+F+'/>',
    fish:'<ellipse cx="26" cy="20" rx="18" ry="10"'+F+'/><path d="M42 20L56 9V31Z"'+F+'/><circle cx="16" cy="17" r="2" fill="#0E2B45" stroke="none"/>',
    bird:'<ellipse cx="27" cy="23" rx="15" ry="9"'+F+'/><circle cx="45" cy="14" r="6"'+F+'/><path d="M50 12L58 15L50 17"'+F+'/><path d="M13 22L3 15L6 27Z"'+F+'/><path d="M17 22Q27 9 37 21"'+N+'/><path d="M25 32L25 38M31 32L31 38"'+N+'/><circle cx="46" cy="13" r="1.3" fill="#0E2B45" stroke="none"/>',
    dolphin:'<path d="M4 27C10 15 26 10 40 14C46 16 52 14 58 8C56 16 55 20 51 22C55 26 57 30 58 35C50 32 44 29 38 30C26 36 12 36 4 27Z"'+F+'/><path d="M24 12L29 3L35 13"'+F+'/><circle cx="14" cy="22" r="1.5" fill="#0E2B45" stroke="none"/>',
    jelly:'<path d="M10 22A20 16 0 0 1 50 22Z"'+F+'/><path d="M16 23q-3 6 0 11M25 23q-3 6 0 11M35 23q3 6 0 11M44 23q3 6 0 11"'+N+'/>',
    snail:'<circle cx="35" cy="17" r="12"'+F+'/><path d="M35 17m-5 0a5 5 0 1 1 5 5"'+N+'/><path d="M4 34C4 28 44 28 56 34Z"'+F+'/><path d="M9 30L7 22M14 30L15 22"'+N+'/>',
    ray:'<path d="M30 6L57 22L30 31L3 22Z"'+F+'/><path d="M30 31L30 39"'+N+'/><circle cx="25" cy="17" r="1.4" fill="#0E2B45" stroke="none"/><circle cx="35" cy="17" r="1.4" fill="#0E2B45" stroke="none"/>'
  };
  if(k==='shark'||k==='blue') return '<svg class="pi sh'+(k==='blue'?' bl':'')+'" viewBox="0 0 400 120" width="'+(w||(k==='blue'?66:58))+'" height="'+Math.round((w||(k==='blue'?66:58))*0.3)+'" aria-hidden="true">'+sharkG('translate(0,0) scale(1)',9,k==='blue'?'#BFE0F3':'#fff')+'</svg>';
  return I+P[k]+'</svg>';
}
var PYR_ICONS=[['leaf','mush','amoeba','crab','fish','bird','dolphin'],['crab','jelly','snail','fish','bird','dolphin'],['bird','dolphin','fish','ray','shark'],['ray','shark','shark','shark'],['shark','shark','shark'],['shark','shark'],['blue'],['blue']];
var PYR_W=[[50,0],[50,0],[50,62],[48,64],[0,66],[0,74],[0,86],[0,60]];   /* icon width per row: [plain icons, sharks] */
var PYR_COL=[['#7FC4E8','#DDF0FA'],['#7BD3A6','#DCF4E8'],['#C3DF73','#EEF6D3'],['#F7D86B','#FDF3C9'],['#F8B878','#FDE6CF'],['#F4948A','#FCE0DC'],['#D99CCB','#F3E1EE'],['#8FA9F0','#E1E8FC']];
/* the pyramid with its labels (the ranks and the blue shark from RANKS and BLUE_SHARK) and two arrows that show with the 2nd and 3rd points */
function pyramidHTML(){
  var FW=420, H=50, ST=46, rows='', labs='';
  RANKS.forEach(function(r,i){
    var t=FW-ST*i, c=PYR_COL[i];
    rows+='<div class="pyr-w" style="height:'+H+'px"><i class="pyr-c" style="width:'+Math.round((FW-t)/2+ST/4+10)+'px"></i><div class="pyr-r" style="width:'+t+'px;background:'+c[0]+';clip-path:polygon(0 0,100% 0,calc(100% - '+(ST/2)+'px) 100%,'+(ST/2)+'px 100%)">'+PYR_ICONS[i].map(function(k){ return pyrIcon(k,PYR_W[i][k==='shark'||k==='blue'?1:0]) }).join('')+'</div></div>';
    labs+='<div class="pyr-l" style="--c:'+c[0]+';--t:'+c[1]+'"><div><b>'+r[0]+'</b><em>'+r[1]+'</em></div><span>'+BLUE_SHARK[i]+'</span></div>';
  });
  return '<div class="pyr"><div class="pyr-lb">'+labs+'</div><div class="pyr-fn">'+rows+'</div><div class="pyr-ar"><div class="bar b1" data-s="2">عدد الأنواع في المجموعة يقلّ</div><div class="bar b2" data-s="3">التشابه بين الأنواع يزداد</div></div></div>';
}
