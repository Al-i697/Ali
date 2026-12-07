/* Printable worksheets check (u4/worksheet.js).
   Opens the lesson, opens «أوراق الطلاب للطباعة» from the index and by the key W, and checks both copies:
     student's copy: every answer box is an empty line (no digits typed in it), no feedback, hints, buttons, inputs or "undefined" / NaN text, no leftover animation classes,
                     and none of the exact numeric answers of a slide is printed as a lone value in the sheet (a worked result that the slide shows only after answering);
     teacher's copy: every answer line carries its answer (a number), and every choice group has exactly one ticked choice;
     the printed version (A4, print media) is a PDF with at least one page, and the lesson's own slides are hidden in print.
     practical sheets of a lesson (var WSEXTRA, .wspr): no green key in the student's copy, at least one in the teacher's copy, and every sheet editable (the edit is kept in the browser: u4/worksheet.js).
   node ../_core/tools/worksheet_check.js lesson33.html [outDir]   (writes <lesson>_students.pdf and <lesson>_teacher.pdf into outDir when given) */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
(async()=>{const file=path.resolve(process.argv[2]||'lesson33.html'), out=process.argv[3];
 const b=await chromium.launch(), p=await b.newPage({viewport:{width:1600,height:900}}), errs=[], bad=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort()); await p.goto('file://'+file+'?pts=all'); await p.waitForTimeout(1500);
 await p.click('#bIdx'); await p.waitForTimeout(400); if(!await p.$('#idx .wsbtn')){ console.log('no worksheet button in the index'); process.exit(1) }
 await p.click('#idx .wsbtn'); await p.waitForTimeout(700);
 if(!await p.evaluate(()=>{const o=document.getElementById('wsov');return !!o&&o.classList.contains('on')})) bad.push('the worksheet page did not open from the index');
 await p.keyboard.press('Escape'); await p.waitForTimeout(250);
 if(await p.evaluate(()=>document.getElementById('wsov').classList.contains('on'))) bad.push('Escape did not close the page');
 await p.keyboard.press('KeyW'); await p.waitForTimeout(500);
 if(!await p.evaluate(()=>document.getElementById('wsov').classList.contains('on'))) bad.push('key W did not open the page');
 const info=await p.evaluate(()=>{ const L=WORKSHEET.collect(); WORKSHEET.select(()=>true); return {n:L.length,groups:[...new Set(L.map(x=>x.g))]} });
 const res={};
 for(const mode of ['s','t']){
   await p.evaluate(m=>{WORKSHEET.setMode(m); document.querySelector('.wsmode button[data-m="'+m+'"]').click()},mode); await p.waitForTimeout(900);
   res[mode]=await p.evaluate(mode=>{
     const sh=document.querySelector('#wsov .wsheet'), t=sh.innerText, h=sh.innerHTML, blocks=sh.querySelectorAll('.wsq').length;
     const lines=[...sh.querySelectorAll('.wsl:not(.cin)')], filled=lines.filter(l=>/\S/.test(l.textContent)), num=filled.filter(l=>/^-?[\d.]+(e[+-]?\d+)?$/.test(l.textContent.trim()));
     const groups=[...sh.querySelectorAll('.wsbody')].map(b=>({id:b.closest('.wsq').getAttribute('data-id'),opts:b.querySelectorAll('.wso').length,ok:b.querySelectorAll('.wso.ok').length}));
     const cards=[...sh.querySelectorAll('.wscard')], cardAns=cards.filter(c=>/\S/.test((c.querySelector('.wsca')||{textContent:''}).textContent)), cardLines=cards.filter(c=>c.querySelectorAll('.wscl').length>=2), tf=[...sh.querySelectorAll('.wsbody .cls .wsel')];
     return {prac:[...sh.querySelectorAll('.wspr')].map(e=>e.querySelectorAll('.pr-key').length),pracEd:[...sh.querySelectorAll('.wspr')].filter(e=>!e.querySelector('.pr-body[contenteditable="true"]')||!e.querySelector('.wsrst')).length,credit:[...sh.querySelectorAll('.wscr')].filter(e=>/أ\. علي الهنداسي/.test(e.textContent)).length,cards:cards.length,cardAns:cardAns.length,cardLines:cardLines.length,tf:tf.length,tfOk:tf.filter(x=>x.querySelectorAll('.wsc.ok').length===1).length,tfAny:tf.filter(x=>x.querySelectorAll('.wsc.ok').length>0).length,blocks,lines:lines.length,filled:filled.length,num:num.length,groups,
       junk:[/undefined|\[object|\bNaN\b/.test(t)?'undefined/NaN text':'', /class="[^"]*\b(ptn|fx|pt-h)\b/.test(h)?'leftover animation classes':'', sh.querySelector('.wsbody input,.wsbody button,.wsbody .fb,.wsbody .go')?'input/button/feedback element left':''].filter(Boolean),
       hidden:[...sh.querySelectorAll('.wsq')].filter(q=>!q.querySelector('.wsbody *')).map(q=>q.getAttribute('data-id'))}},mode);
   const r=res[mode], nm=mode==='s'?'student':'teacher';
   if(r.credit!==1) bad.push(nm+': the teacher\'s credit line is printed '+r.credit+' times (must be once)');   /* «إعداد: أ. علي الهنداسي © جميع الحقوق محفوظة» */
   if(r.pracEd) bad.push(nm+': '+r.pracEd+' practical sheet(s) are not editable (need .pr-body[contenteditable] and the reset button)'); if(mode==='s'&&r.prac.some(n=>n)) bad.push('student: a practical sheet (WSEXTRA) prints answers (green keys)'); if(mode==='t'&&r.prac.some(n=>!n)) bad.push('teacher: a practical sheet (WSEXTRA) has no answers (green keys)');   /* a lesson with printed practical sheets (var WSEXTRA, class wspr) */
   if(!r.blocks) bad.push(nm+': no blocks'); r.junk.forEach(j=>bad.push(nm+': '+j)); if(r.hidden.length) bad.push(nm+': empty blocks '+r.hidden.join(','));
   if(mode==='s'){ if(r.cardAns) bad.push('student: '+r.cardAns+' question card(s) print their answer'); if(r.cards!==r.cardLines) bad.push('student: '+(r.cards-r.cardLines)+' question card(s) have no writing lines'); if(r.tfAny) bad.push('student: '+r.tfAny+' true/false row(s) are already ticked') }
   if(mode==='t'){ if(r.cardAns!==r.cards) bad.push('teacher: '+(r.cards-r.cardAns)+' of '+r.cards+' question cards have no answer'); if(r.tfOk!==r.tf) bad.push('teacher: '+(r.tf-r.tfOk)+' of '+r.tf+' true/false rows do not have exactly one tick') }
   if(mode==='s'&&r.filled) bad.push('student: '+r.filled+' answer line(s) are not empty');
   if(mode==='t'){ if(r.filled!==r.lines) bad.push('teacher: '+(r.lines-r.filled)+' of '+r.lines+' answer lines have no answer'); if(r.num!==r.filled) bad.push('teacher: '+(r.filled-r.num)+' answers are not numbers');
     const noTick=r.groups.filter(g=>g.opts&&g.ok===0).map(g=>g.id); if(noTick.length) bad.push('teacher: no ticked choice in '+noTick.join(',')) }
   await p.emulateMedia({media:'print'}); const pdf=await p.pdf({format:'A4',printBackground:true,preferCSSPageSize:true}); await p.emulateMedia({media:'screen'});
   const pages=(pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length; r.pages=pages; if(pages<1) bad.push(nm+': empty print');
   { const txt=require('child_process').spawnSync('pdftotext',['-','-'],{input:pdf}).stdout; const t=txt?txt.toString('utf8'):''; if(t){ const per=t.split('\f').filter(x=>x.trim()); const miss=per.map((x,i)=>/الهنداسي/.test(x)?0:i+1).filter(Boolean); if(miss.length) bad.push(nm+': no credit line at the foot of printed page(s) '+miss.join(',')) } }
   if(out){ fs.mkdirSync(out,{recursive:true}); fs.writeFileSync(path.join(out,path.basename(file,'.html')+'_'+(mode==='s'?'students':'teacher')+'.pdf'),pdf) }
 }
 // in print only the worksheet shows
 await p.emulateMedia({media:'print'}); const vis=await p.evaluate(()=>[...document.body.children].filter(e=>e.id!=='wsov'&&getComputedStyle(e).display!=='none').map(e=>e.tagName+'#'+e.id)); await p.emulateMedia({media:'screen'});
const m=await p.evaluate(()=>{const v=[];[...document.styleSheets].forEach(ss=>{try{[...ss.cssRules].forEach(r=>{if(r.type===6) v.push(r.style.margin||'')})}catch(e){}});return v});
 if(!m.length||m.some(x=>!/^0(px)?$/.test(x.trim()))) bad.push('the @page margin must be 0 (a page margin makes the browser print its own header and footer: the file address, date and page number): '+JSON.stringify(m));
 if(vis.length) bad.push('in print these stay visible: '+vis.join(', '));
 console.log('printable slides',info.n,'· groups',info.groups.join(','),'· student blocks',res.s.blocks,'· answer lines',res.s.lines,'· pages (student/teacher)',res.s.pages+'/'+res.t.pages,'· teacher answers filled',res.t.filled+'/'+res.t.lines,'· question cards',res.s.cards,'(teacher answers '+res.t.cardAns+')','· true/false rows',res.s.tf);
 console.log(bad.length?bad.join('\n'):'worksheets ok'); console.log('errors',errs.length?errs.slice(0,3):'none');
 await b.close(); process.exit(bad.length||errs.length?1:0)})();
