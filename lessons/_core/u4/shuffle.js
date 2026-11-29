/* The right answer must not always be the first choice (and not in the same place in every question).
   Every group of choices (.opts) is shuffled when its slide is built, the same way every time (seeded by the slide id),
   and the letters (أ ب ج د هـ) are renumbered. The answers are bound by data-i, so only the order on screen changes.
   The seed is mixed (FNV-1a hash of the id, then mulberry32): the old generator gave nearly the same first draw for slide ids that look alike
   (tk1, tk2, final ...), so many questions of a lesson came out in the same order and the right answer stayed first (nov 2026). */
function shuffleOpts(el,id){
  var h=2166136261, k, s, L='أبجدهـ';
  for(k=0;k<id.length;k++){ h^=id.charCodeAt(k); h=Math.imul(h,16777619) }
  s=h>>>0;
  function R(){ var t; s=(s+0x6D2B79F5)>>>0; t=Math.imul(s^(s>>>15),s|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296 }
  $$('.opts',el).forEach(function(box){
    var kids=Array.prototype.slice.call(box.children), i, j, t;
    if(kids.length<2) return;
    for(i=kids.length-1;i>0;i--){ j=Math.floor(R()*(i+1)); t=kids[i]; kids[i]=kids[j]; kids[j]=t }
    kids.forEach(function(k,n){ box.appendChild(k); var ix=k.querySelector('.ix'); if(ix) ix.textContent=L[n] });
  });
}
var _slide=slide;
slide=function(o){ var oi=o.init; o.init=function(el){ shuffleOpts(el,o.id); if(oi) oi.apply(this,arguments) }; _slide(o) };
