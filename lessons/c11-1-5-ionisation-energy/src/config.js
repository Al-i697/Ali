/* ---------- lesson settings: chapters, a background scene and a colour palette for each chapter or slide ---------- */
var LESSON={
  short:'طاقة التأين', brand:'الكيمياء ١١ · الدرس ١-٥ · طاقة التأين', home:'index.html',
  chapters:['مدخل: ما طاقة التأين؟','التعريف والمعادلات','العوامل المؤثرة','طاقات التأين المتتالية','التدرج في الجدول الدوري','أسئلة وامتحان','إثراء (خارج الامتحان)'],
  /* Backgrounds: the atomic and periodic-table pictures behind the explanation slides, plain pale grounds behind the question slides */
  bgMap:['p_atom_bubbles','p_atom_formulas','p_plain_a','p_periodic_neon','p_periodic_purple','p_plain_b','p_blue_lab'],
  palCh:['violet','navy','emerald','gold','ember','navy','violet'],
  bgId:{goals:'p_atom_bubbles',hook:'p_plain_a',tf:'p_plain_b',def:'p_atom_formulas',eqspot:'p_plain_c',ca:'p_blue_lab',eqb:'p_plain_d',q12:'p_plain_a',
        fac4:'p_plain_b',sim:'p_atom_bubbles',shield:'p_plain_c',facq:'p_plain_d',
        succ:'p_atom_formulas',tbl14:'p_plain_a',na:'p_blue_lab',na16:'p_plain_b',ex3:'p_plain_c',grp:'p_plain_d',q13:'p_plain_a',q14:'p_plain_b',act16:'p_plain_c',
        per:'p_periodic_neon',perwhy:'p_plain_d',cloze:'p_plain_a',bbe:'p_plain_b',no:'p_plain_c',hinge:'p_plain_d',group:'p_periodic_purple',act15:'p_plain_a',q15:'p_plain_b',q16:'p_plain_c',q17:'p_plain_d',q18:'p_plain_a',
        eou4:'p_plain_b',eou5:'p_plain_c',eou7:'p_plain_d',eou8:'p_plain_a',ab3:'p_plain_b',ab4:'p_plain_c',ab5:'p_plain_d',pe1:'p_plain_a',pe2:'p_plain_b',pe3:'p_plain_c',nm1:'p_plain_a',nm2:'p_plain_b',final:'p_blue_lab',hw:'p_atom_bubbles',enr1:'p_periodic_purple',enr2:'p_plain_a'},
  palId:{goals:'violet',hook:'ember',tf:'gold',def:'navy',eqspot:'gold',ca:'emerald',eqb:'violet',q12:'navy',fac4:'emerald',sim:'ember',shield:'violet',facq:'gold',
         succ:'gold',tbl14:'navy',na:'emerald',na16:'violet',ex3:'ember',grp:'navy',q13:'gold',q14:'navy',act16:'ember',
         per:'ember',perwhy:'navy',cloze:'gold',bbe:'emerald',no:'violet',hinge:'gold',group:'emerald',act15:'navy',q15:'gold',q16:'navy',q17:'ember',q18:'violet',
         eou4:'gold',eou5:'navy',eou7:'gold',eou8:'navy',ab3:'gold',ab4:'navy',ab5:'gold',pe1:'navy',pe2:'gold',pe3:'navy',nm1:'ember',nm2:'ember',final:'ember',hw:'violet',enr1:'violet',enr2:'gold'},
  /* points that appear one click at a time (slide id: selector) */
  pts:{goals:'.gi', hw:'.panel.dark li'},
  stk:{
    goals:[['m_atom',40,556,100,-5,1.0]], def:[['m_flask',1130,556,96,5,1.0]], ca:[['m_bulb',1130,556,96,5,1.0]], fac4:[['m_star',1130,556,90,6,1.0]],
    na:[['m_atom',40,556,100,-5,1.0]], ex3:[['m_mole',40,556,100,-5,1.0]], per:[['m_star',1130,556,90,6,1.0]],
    final:[['kids_duo',50,486,200,-3,1.0],['m_trophy',1090,550,140,5,1.25]], hw:[['m_mole',1120,552,110,5,1.0]]
  }
};
