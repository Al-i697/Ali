/* qr.js: a small QR-code generator (byte mode, error-correction level M, versions 1-40, automatic mask), no libraries, works offline.
   QR.matrix(text) -> array of rows (true = dark module);  QR.svg(text, mm) -> an <svg> string (a white square with the quiet zone of 4 modules, drawn at mm millimetres).
   Written from the public QR-code specification (ISO/IEC 18004), the same layout that Nayuki's open-source generator follows; checked by decoding its output with OpenCV (tools/qr_check.py). */
var QR=(function(){
  var ECC_PER_BLOCK=[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28];
  var NUM_BLOCKS=[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
  function rawModules(v){ var r=(16*v+128)*v+64; if(v>=2){ var n=Math.floor(v/7)+2; r-=(25*n-10)*n-55; if(v>=7) r-=36 } return r }
  function dataCodewords(v){ return Math.floor(rawModules(v)/8)-ECC_PER_BLOCK[v]*NUM_BLOCKS[v] }
  function gmul(x,y){ var z=0; for(var i=7;i>=0;i--){ z=(z<<1)^((z>>>7)*0x11D); z^=((y>>>i)&1)*x } return z }
  function rsDivisor(deg){ var r=[],i,j,root=1; for(i=0;i<deg-1;i++) r.push(0); r.push(1);
    for(i=0;i<deg;i++){ for(j=0;j<r.length;j++){ r[j]=gmul(r[j],root); if(j+1<r.length) r[j]^=r[j+1] } root=gmul(root,2) } return r }
  function rsRemainder(data,div){ var r=div.map(function(){ return 0 }); data.forEach(function(b){ var f=b^r.shift(); r.push(0); div.forEach(function(c,i){ r[i]^=gmul(c,f) }) }); return r }
  function utf8(s){ var out=[],i,c; s=unescape(encodeURIComponent(s)); for(i=0;i<s.length;i++){ c=s.charCodeAt(i); out.push(c) } return out }
  function bit(x,i){ return ((x>>>i)&1)!==0 }

  function encode(bytes){
    var ver,cap,i;
    for(ver=1;ver<=40;ver++){ var cc=ver<=9?8:16, need=4+cc+bytes.length*8; if(need<=dataCodewords(ver)*8) break }
    if(ver>40) throw new Error('QR: text too long');
    cap=dataCodewords(ver)*8; var bits=[];
    function put(v,n){ for(var k=n-1;k>=0;k--) bits.push((v>>>k)&1) }
    put(4,4); put(bytes.length,ver<=9?8:16); bytes.forEach(function(b){ put(b,8) });
    put(0,Math.min(4,cap-bits.length)); put(0,(8-bits.length%8)%8);
    for(var pad=0xEC;bits.length<cap;pad^=0xEC^0x11) put(pad,8);
    var data=[]; for(i=0;i<bits.length;i+=8){ var b=0; for(var k=0;k<8;k++) b=(b<<1)|bits[i+k]; data.push(b) }
    /* error correction and interleaving */
    var nb=NUM_BLOCKS[ver], el=ECC_PER_BLOCK[ver], raw=Math.floor(rawModules(ver)/8), nShort=nb-raw%nb, shortLen=Math.floor(raw/nb), blocks=[], div=rsDivisor(el), k0=0;
    for(i=0;i<nb;i++){ var d=data.slice(k0,k0+shortLen-el+(i<nShort?0:1)); k0+=d.length; var e=rsRemainder(d,div); if(i<nShort) d.push(0); blocks.push(d.concat(e)) }
    var out=[]; for(i=0;i<blocks[0].length;i++) blocks.forEach(function(blk,j){ if(i!==shortLen-el||j>=nShort) out.push(blk[i]) });
    return {ver:ver,codewords:out};
  }

  function build(ver,cw){
    var size=ver*4+17, m=[], fn=[], x, y, i, j;
    for(y=0;y<size;y++){ m.push([]); fn.push([]); for(x=0;x<size;x++){ m[y].push(false); fn[y].push(false) } }
    function setF(x,y,v){ m[y][x]=v; fn[y][x]=true }
    for(i=0;i<size;i++){ setF(6,i,i%2===0); setF(i,6,i%2===0) }
    function finder(cx,cy){ for(var dy=-4;dy<=4;dy++) for(var dx=-4;dx<=4;dx++){ var dist=Math.max(Math.abs(dx),Math.abs(dy)), xx=cx+dx, yy=cy+dy; if(xx>=0&&xx<size&&yy>=0&&yy<size) setF(xx,yy,dist!==2&&dist!==4) } }
    finder(3,3); finder(size-4,3); finder(3,size-4);
    var pos=[]; if(ver>1){ var na=Math.floor(ver/7)+2, step=ver===32?26:Math.ceil((ver*4+4)/(na*2-2))*2; pos=[6]; for(var p=size-7;pos.length<na;p-=step) pos.splice(1,0,p) }
    pos.forEach(function(ay,a){ pos.forEach(function(ax,b){ if((a===0&&b===0)||(a===0&&b===pos.length-1)||(a===pos.length-1&&b===0)) return;
      for(var dy=-2;dy<=2;dy++) for(var dx=-2;dx<=2;dx++) setF(ax+dx,ay+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1) }) });
    function format(mask){ var d=(0<<3)|mask, rem=d, k; for(k=0;k<10;k++) rem=(rem<<1)^((rem>>>9)*0x537); var bits=((d<<10)|rem)^0x5412;
      for(k=0;k<=5;k++) setF(8,k,bit(bits,k)); setF(8,7,bit(bits,6)); setF(8,8,bit(bits,7)); setF(7,8,bit(bits,8)); for(k=9;k<15;k++) setF(14-k,8,bit(bits,k));
      for(k=0;k<8;k++) setF(size-1-k,8,bit(bits,k)); for(k=8;k<15;k++) setF(8,size-15+k,bit(bits,k)); setF(8,size-8,true) }
    format(0);
    if(ver>=7){ var rem=ver,k; for(k=0;k<12;k++) rem=(rem<<1)^((rem>>>11)*0x1F25); var vb=(ver<<12)|rem; for(k=0;k<18;k++){ var c=bit(vb,k), a=size-11+k%3, b=Math.floor(k/3); setF(a,b,c); setF(b,a,c) } }
    /* the codewords, zig-zag from the bottom right */
    i=0; for(var right=size-1;right>=1;right-=2){ if(right===6) right=5;
      for(var vert=0;vert<size;vert++) for(j=0;j<2;j++){ x=right-j; var up=((right+1)&2)===0; y=up?size-1-vert:vert; if(!fn[y][x]&&i<cw.length*8){ m[y][x]=bit(cw[i>>>3],7-(i&7)); i++ } } }
    function mask(k){ for(var yy=0;yy<size;yy++) for(var xx=0;xx<size;xx++){ var inv; switch(k){ case 0:inv=(xx+yy)%2===0;break; case 1:inv=yy%2===0;break; case 2:inv=xx%3===0;break; case 3:inv=(xx+yy)%3===0;break;
      case 4:inv=(Math.floor(xx/3)+Math.floor(yy/2))%2===0;break; case 5:inv=xx*yy%2+xx*yy%3===0;break; case 6:inv=(xx*yy%2+xx*yy%3)%2===0;break; default:inv=((xx+yy)%2+xx*yy%3)%2===0 }
      if(!fn[yy][xx]&&inv) m[yy][xx]=!m[yy][xx] } }
    function penalty(){ var s=0,r,c,run,dark=0,pat=[1,0,1,1,1,0,1,0,0,0,0], rp=pat.slice().reverse();
      function lines(get){ for(var a=0;a<size;a++){ var cur=get(a,0); run=1; var seq=[]; for(var b=0;b<size;b++){ var v=get(a,b)?1:0; seq.push(v); if(b>0){ if(get(a,b)===get(a,b-1)){ run++; if(run===5) s+=3; else if(run>5) s++ } else run=1 } }
        for(var q=0;q+11<=size;q++){ var f=true,g=true; for(var t=0;t<11;t++){ if(seq[q+t]!==pat[t]) f=false; if(seq[q+t]!==rp[t]) g=false } if(f||g) s+=40 } } }
      lines(function(a,b){ return m[a][b] }); lines(function(a,b){ return m[b][a] });
      for(r=0;r<size-1;r++) for(c=0;c<size-1;c++){ var v=m[r][c]; if(v===m[r][c+1]&&v===m[r+1][c]&&v===m[r+1][c+1]) s+=3 }
      for(r=0;r<size;r++) for(c=0;c<size;c++) if(m[r][c]) dark++;
      var tot=size*size, kk=Math.ceil(Math.abs(dark*20-tot*10)/tot)-1; return s+Math.max(0,kk)*10 }
    var best=0,bp=1e9; for(var mk=0;mk<8;mk++){ mask(mk); format(mk); var pn=penalty(); if(pn<bp){ bp=pn; best=mk } mask(mk) }
    mask(best); format(best); return m;
  }
  function matrix(text){ var e=encode(utf8(text)); return build(e.ver,e.codewords) }
  function svg(text,mm){ var m=matrix(text), n=m.length, q=4, w=n+2*q, d='';
    m.forEach(function(row,y){ var x=0; while(x<n){ if(row[x]){ var s=x; while(x<n&&row[x]) x++; d+='M'+(s+q)+' '+(y+q)+'h'+(x-s)+'v1h-'+(x-s)+'z' } else x++ } });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+w+'" width="'+mm+'mm" height="'+mm+'mm" shape-rendering="crispEdges" role="img" aria-label="رمز QR"><rect width="'+w+'" height="'+w+'" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>' }
  return {matrix:matrix,svg:svg};
})();
if(typeof module!=='undefined') module.exports=QR;
