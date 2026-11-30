/* ---------- data and small helpers of lesson 4-1 (classification of marine organisms) ---------- */

/* the eight ranks of the taxonomic hierarchy, from the largest group to the species (student book p. 121) */
var RANKS=[['النطاق','Domain'],['المملكة','Kingdom'],['الشعبة','Phylum'],['الطائفة','Class'],['الرتبة','Order'],['العائلة','Family'],['الجنس','Genus'],['النوع','Species']];

/* the blue shark Prionace glauca (student book, figure 1-4) */
var BLUE_SHARK=['حقيقيات النوى','الحيوانية','الحبليات','الغضروفية','قرشيات الشكل','القروشية','<span class="lat">Prionace</span>','<span class="lat">glauca</span>'];

/* the Galapagos penguin Spheniscus mendiculus (student book, question 1; table 2-4) */
var PENGUIN=[['حقيقية النواة','Eukarya'],['الحيوانات','Animalia'],['الحبليات','Chordata'],['الطيور','Aves'],['بطريقيات الشكل','Sphenisciformes'],['البطريقيات','Spheniscidae'],['Spheniscus','Spheniscus'],['mendiculus','mendiculus']];

/* the two lines of a scientific name, printed (italics) and handwritten (each word underlined) */
function sciName(g,s,hand){ return '<span class="lat'+(hand?' hand':'')+'"><span class="w">'+g+'</span> <span class="w">'+s+'</span></span>' }

/* a multiple-choice question inside a slide: a panel with its own feedback line; opts [{t,ok,why}] */
function mcqPanel(id,q,opts,extra){
  return '<div class="panel lq" id="'+id+'" style="padding:10px 16px;gap:6px"><div class="q">'+q+'</div>'+(extra||'')+optsHTML(opts)+'<div class="fb" style="min-height:22px"></div></div>';
}
function bindMcqPanels(el,list,done){
  var left=list.length;
  list.forEach(function(p){ bindMcq($('#'+p[0],el),p[1],$('#'+p[0]+' .fb',el),function(){ left--; if(!left&&done) done() }) });
}
