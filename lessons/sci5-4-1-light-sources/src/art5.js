/* ---------- pictures of the Grade-5 lesson 4-1 (light sources and how we see), drawn in code in the same flat style as ART (dark-coffee outline, flat colours).
   They are ours, drawn from the worksheet's description, not copied from it. Every function returns <svg> markup (viewBox 600 x 420 unless noted);
   the arrows of light are  <g class="ray {id}">  (orange = the ray that falls on the object, blue = the ray that reflects to the eye); a slide turns one on with class «on». ---------- */
var ART5=(function(){
  var INK=ART.INK, S='stroke="'+INK+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  var OR='#E8770E', BL='#1D8FD0', SUN='#FFC93C', SKIN='#F3C79A', HAIR='#4A2A17', SHIRT='#46B6E8', DESK='#C98B4E';
  function svg(vb,inner){ return ART.svg(vb,inner,'sc5svg') }
  /* an arrow of light from (x1,y1) to (x2,y2): the line is drawn by CSS (pathLength 1), the head follows */
  function ray(cls,x1,y1,x2,y2,col,st){
    var dx=x2-x1, dy=y2-y1, L=Math.sqrt(dx*dx+dy*dy), ux=dx/L, uy=dy/L, h=20, w=10, bx=x2-ux*h, by=y2-uy*h;
    var hd='M'+(bx-uy*w).toFixed(1)+' '+(by+ux*w).toFixed(1)+'L'+x2+' '+y2+'L'+(bx+uy*w).toFixed(1)+' '+(by-ux*w).toFixed(1)+'Z';
    return '<g class="ray '+cls+(st?' st':'')+'"><line x1="'+x1+'" y1="'+y1+'" x2="'+bx.toFixed(1)+'" y2="'+by.toFixed(1)+'" stroke="'+col+'" stroke-width="7" stroke-linecap="round" pathLength="1"/><path d="'+hd+'" fill="'+col+'" stroke="'+col+'" stroke-width="3" stroke-linejoin="round"/></g>';
  }
  /* the girl who studies (faces right), her desk and the open book. Eye of the girl: (134,172); the middle of the book: (290,300) */
  function girl(){
    return '<path d="M44 330L56 252Q60 226 90 222H130Q158 226 162 252L170 330Z" fill="'+SHIRT+'" '+S+'/>'+
      '<rect x="98" y="204" width="24" height="24" fill="'+SKIN+'" '+S+'/>'+
      '<path d="M132 244Q176 262 204 312" fill="none" stroke="'+INK+'" stroke-width="28" stroke-linecap="round"/><path d="M132 244Q176 262 204 312" fill="none" stroke="'+SHIRT+'" stroke-width="19" stroke-linecap="round"/>'+
      '<circle cx="110" cy="176" r="38" fill="'+SKIN+'" '+S+'/>'+
      '<path d="M72 180Q64 128 112 133Q158 136 148 172Q134 150 108 154Q86 158 82 198Q68 194 72 180Z" fill="'+HAIR+'" '+S+'/>'+
      '<circle cx="132" cy="172" r="4.5" fill="'+INK+'"/><path d="M146 176l11 9-11 4" fill="'+SKIN+'" stroke="'+INK+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M128 194q8 6 16 0" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>'+
      '<circle cx="206" cy="316" r="12" fill="'+SKIN+'" '+S+'/>';
  }
  function desk(){
    return '<rect x="30" y="334" width="540" height="22" rx="6" fill="'+DESK+'" '+S+'/><rect x="64" y="356" width="18" height="58" fill="'+DESK+'" '+S+'/><rect x="518" y="356" width="18" height="58" fill="'+DESK+'" '+S+'/>'+
      '<path d="M206 292L290 300L374 292V330L290 338L206 330Z" fill="#2C8BC6" '+S+'/>'+
      '<path d="M214 298L288 305V329L214 323Z" fill="#fff" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/><path d="M292 305L366 298V323L292 329Z" fill="#fff" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>'+
      '<path d="M224 306l54 5M224 313l54 5M300 311l56-6M300 318l56-6" stroke="#B9A58E" stroke-width="3" stroke-linecap="round"/>';
  }
  function lampDesk(){   /* a desk lamp at the right, its head tilted toward the book; the bulb is at (432,162) */
    return '<ellipse cx="520" cy="334" rx="44" ry="9" fill="#6F7A8C" '+S+'/>'+
      '<path d="M520 326V200L452 128" fill="none" stroke="'+INK+'" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M520 326V200L452 128" fill="none" stroke="#9AA7BA" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'+
      '<path d="M448 96L500 118L462 172L414 150Z" fill="'+OR+'" '+S+'/>'+
      '<circle cx="432" cy="162" r="16" fill="#FFE066" '+S+'/>'+
      '<path d="M410 176l-14 12M428 184l-4 18M444 180l8 16M404 160l-18 4" stroke="#F2A33A" stroke-width="5" stroke-linecap="round"/>';
  }
  /* 1 activity 1: the student, the book and the lamp; rays «r1» (lamp to book) and «r2» (book to eye) */
  function reading(o){
    o=o||{};
    return svg('0 0 600 420',desk()+girl()+lampDesk()+
      ray('r1',422,176,300,294,OR,o.rays)+ray('r2',280,292,152,162,BL,o.rays));
  }
  /* 2 activity 2: the Sun at the horizon, its rays; viewBox 600 x 380 */
  function sunrise(){
    var r='', i, a, x1, y1, x2, y2;
    for(i=0;i<11;i++){ a=Math.PI*(1+(i+.5)/11); var L=(i%2?136:168); x1=300+Math.cos(a)*92; y1=250+Math.sin(a)*92; x2=300+Math.cos(a)*L; y2=250+Math.sin(a)*L;
      r+='<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="#F2A33A" stroke-width="8" stroke-linecap="round"/>' }
    var w=''; for(i=0;i<3;i++) w+='<path d="M'+(40+i*30)+' '+(282+i*28)+'q22-14 44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0" fill="none" stroke="#5BB5DE" stroke-width="5" stroke-linecap="round"/>';
    return svg('0 0 600 380',r+'<path d="M230 250A70 70 0 0 1 370 250Z" fill="'+SUN+'" '+S+'/><path d="M10 250H590" '+S+'/>'+w);
  }
  /* 3 activity 3: the Sun, a palm tree and a man; «p1» falls on the tree, «p2» reflects to the man; viewBox 600 x 380 */
  function palm(o){
    o=o||{};
    var fr='', k, ang=[-160,-125,-90,-55,-20,-185], c;
    for(k=0;k<ang.length;k++){ c=ang[k]*Math.PI/180; var ex=440+Math.cos(c)*84, ey=166+Math.sin(c)*58+24; fr+='<path d="M440 166Q'+(440+Math.cos(c)*46).toFixed(1)+' '+(166+Math.sin(c)*52-10).toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'Q'+(440+Math.cos(c)*50).toFixed(1)+' '+(166+Math.sin(c)*20+14).toFixed(1)+' 440 166Z" fill="#3FA34D" '+S+'/>' }
    var sunr=''; for(k=0;k<8;k++){ c=k*Math.PI/4; sunr+='<path d="M'+(76+Math.cos(c)*46).toFixed(1)+' '+(70+Math.sin(c)*46).toFixed(1)+'L'+(76+Math.cos(c)*62).toFixed(1)+' '+(70+Math.sin(c)*62).toFixed(1)+'" stroke="#F2A33A" stroke-width="6" stroke-linecap="round"/>' }
    return svg('0 0 600 380',
      sunr+'<circle cx="76" cy="70" r="34" fill="'+SUN+'" '+S+'/>'+
      '<path d="M10 334H590" '+S+'/>'+
      '<path d="M446 334Q428 250 440 166" fill="none" stroke="'+INK+'" stroke-width="26" stroke-linecap="round"/><path d="M446 334Q428 250 440 166" fill="none" stroke="#A8743C" stroke-width="17" stroke-linecap="round"/>'+
      '<path d="M530 334Q516 270 524 214" fill="none" stroke="'+INK+'" stroke-width="20" stroke-linecap="round"/><path d="M530 334Q516 270 524 214" fill="none" stroke="#A8743C" stroke-width="12" stroke-linecap="round"/>'+
      fr+'<path d="M524 214q-34-14-52 8M524 214q34-14 54 6M524 214q-6-34 12-50" fill="none" stroke="#3FA34D" stroke-width="12" stroke-linecap="round"/>'+
      /* the man: a white dishdasha and a cap, facing right */
      '<path d="M96 334L104 238Q106 226 124 226H146Q164 226 166 238L174 334Z" fill="#fff" '+S+'/>'+
      '<circle cx="134" cy="206" r="22" fill="'+SKIN+'" '+S+'/><path d="M113 202Q114 180 134 180Q154 180 155 202Q146 194 134 194Q122 194 113 202Z" fill="#fff" '+S+'/><circle cx="145" cy="208" r="3.5" fill="'+INK+'"/>'+
      ray('p1',112,84,408,200,OR,o.rays)+ray('p2',404,206,160,208,BL,o.rays));
  }
  /* 4 activity «تحدٍّ 1»: the lamp, a box and the head of a person; viewBox 600 x 380. Lamp (90,78) · box (360,130) · eye (170,272) */
  function lampBox(){
    var head='<circle cx="118" cy="286" r="42" fill="'+SKIN+'" '+S+'/><path d="M78 292Q66 238 120 242Q168 246 158 278Q142 258 118 262Q96 266 92 304Q76 304 78 292Z" fill="'+HAIR+'" '+S+'/><circle cx="144" cy="278" r="5" fill="'+INK+'"/><path d="M158 282l12 10-12 4" fill="'+SKIN+'" stroke="'+INK+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    return svg('0 0 600 380',
      '<path d="M90 8V40" '+S+'/><path d="M60 44H120L132 70H48Z" fill="'+OR+'" '+S+'/><circle cx="90" cy="82" r="14" fill="#FFE066" '+S+'/><path d="M62 96l-12 10M90 104v16M118 96l12 10" stroke="#F2A33A" stroke-width="5" stroke-linecap="round"/>'+
      '<path d="M286 104L330 84H478L434 104Z" fill="#E2B889" '+S+'/><path d="M434 104L478 84V190L434 210Z" fill="#B98A55" '+S+'/><rect x="286" y="104" width="148" height="106" fill="#D9A769" '+S+'/>'+
      '<path d="M310 138H410M310 160H388" stroke="'+INK+'" stroke-width="3" opacity=".35" stroke-linecap="round"/>'+head+
      ray('l1',108,92,284,140,OR)+ray('l2',288,180,178,262,BL));
  }
  /* 5 activity «تحدٍّ 3»: the girl at her desk with the book and three lamp positions; viewBox 600 x 420 */
  function positions(){
    return svg('0 0 600 420',desk()+girl()+
      /* 1: hanging above the book */
      '<path d="M310 0V38" '+S+'/><path d="M276 40H344L362 82H258Z" fill="'+OR+'" '+S+'/><circle cx="310" cy="92" r="13" fill="#FFE066" '+S+'/>'+
      /* 2: a small lamp on the desk behind the book, shining toward her */
      '<ellipse cx="500" cy="334" rx="36" ry="8" fill="#6F7A8C" '+S+'/><path d="M500 326V226" fill="none" stroke="'+INK+'" stroke-width="14" stroke-linecap="round"/><path d="M500 326V226" fill="none" stroke="#9AA7BA" stroke-width="7" stroke-linecap="round"/><path d="M466 196L524 190V232L466 226Z" fill="'+OR+'" '+S+'/><circle cx="456" cy="211" r="13" fill="#FFE066" '+S+'/>'+
      /* 3: hanging behind her, above her head */
      '<path d="M70 0V30" '+S+'/><path d="M38 32H102L118 72H22Z" fill="'+OR+'" '+S+'/><circle cx="70" cy="82" r="13" fill="#FFE066" '+S+'/>'+
      ray('k1a',308,108,298,288,OR)+ray('k1b',282,292,152,162,BL)+
      ray('k2',440,211,160,176,OR)+
      ray('k3',72,98,88,128,OR));
  }
  /* 6 activity «تحدٍّ 4»: two boxes with a slot on top; the second has a torch shining into it; inside the window of each: a ball. viewBox 600 x 380.
     The left box (screen) is the one with the torch. The window shows the ball only once class «lit» is on the svg wrapper (.box-in). */
  function boxes(){
    function box(x,lit){
      var t='<path d="M'+x+' 170L'+(x+40)+' 140H'+(x+240)+'L'+(x+200)+' 170Z" fill="#E2B889" '+S+'/><path d="M'+(x+200)+' 170L'+(x+240)+' 140V310L'+(x+200)+' 340Z" fill="#B98A55" '+S+'/><rect x="'+x+'" y="170" width="200" height="170" fill="#D9A769" '+S+'/>'+
        '<path d="M'+(x+66)+' 158L'+(x+80)+' 148H'+(x+144)+'L'+(x+130)+' 158Z" fill="'+INK+'"/>'+
        '<rect x="'+(x+34)+'" y="200" width="132" height="106" rx="12" fill="#2B1B12" '+S+'/>'+
        '<text x="'+(x+100)+'" y="272" text-anchor="middle" font-family="Cairo,Tajawal,sans-serif" font-weight="800" font-size="62" fill="#7A6A5A">?</text>';
      return t+(lit?'<g class="box-in"><rect x="'+(x+34)+'" y="200" width="132" height="106" rx="12" fill="#FFF3C4" '+S+'/><circle cx="'+(x+100)+'" cy="262" r="30" fill="#E8453C" '+S+'/><path d="M'+(x+84)+' 250q10-12 24-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>':'');
    }
    var torch='<path d="M143 30H187L193 92H137Z" fill="#6F7A8C" '+S+'/><path d="M133 92H197L203 116H127Z" fill="#9AA7BA" '+S+'/><path d="M143 118H187L203 152H127Z" fill="rgba(255,224,102,.7)"/><path d="M143 118L127 152M187 118L203 152" stroke="#F2A33A" stroke-width="4" stroke-linecap="round"/>';
    return svg('0 0 600 410',box(60,true)+box(330,false)+torch);
  }
  return {svg:svg,ray:ray,reading:reading,sunrise:sunrise,palm:palm,lampBox:lampBox,positions:positions,boxes:boxes,OR:OR,BL:BL};
})();
