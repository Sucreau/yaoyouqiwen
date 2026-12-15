// 纹章设计版「专属纹心」：以半径 25 为界。轮廓直接索引稳定 ID，不从姓名猜本相。
const personalSeals=(()=>{
 const {at,orbit,mirror,path:p,circ:c,group:g,ink,paper,red,diamond,beast}=M;
 const cut=s=>g(s,'',ink), pair=d=>mirror(p(d)), dot=(x,y,r)=>at(x,y,1,c(r,ink));
 const art={...Cores.art};
 const eye=pair('M2 0L13 -4 9 2 4 3Z');
 const muzzle=pair('M0 -8L9 -12 13 -2 6 11 0 15V6L4 4 0 3Z')+cut(eye);
 const wings=pair('M2 11Q16 13 23 -10L15 -4 16 -9 5 -3Z');
 const beak=p('M-2 5L-4 -2Q-3 -8 2 -6L6 -3 2 -2 1 5Z')+dot(-1,-4,1);
 Object.assign(art,{
 'robe-01':pair('M0 -5L7 -13 21 -6 24 6 14 2 15 16Q6 12 0 20Z')+at(0,-12,.36,diamond)+cut(p('M-11 4Q-2 15 12 2Q6 20 -11 4Z')),
 'fire-01':p('M-16 16Q-25 5 -13 -10L-10 1Q-2 -6 -4 -24Q10 -14 8 0L17 -12Q28 9 12 18Q0 24 -16 16Z')+cut(c(5,ink)+p('M-9 14Q-8 1 0 4Q9 2 9 14Z')),
 'sages-01':pair('M0 -14L17 -18 15 -9 22 -4 15 0 23 4 10 16 0 18V11L7 8 0 7Z')+cut(eye+p('M-10 -10H10V-7H-10ZM-6 -5H6V-3H-6Z')),
 'sages-02':pair('M0 20L-6 8 -15 1 -8 0 -18 -10 -17 -19 -13 -11 -8 -7 -9 -20 -5 -14 -4 -5 -1 1Z')+dot(0,15,2),
 'sages-03':at(0,3,.85,muzzle)+pair('M0 -5Q-19 -28 -22 -5Q-21 8 -12 2Q-9 -6 -16 -6Q-10 -2 -16 -1Q-21 -12 -12 -12L-5 -2ZM0 22L-4 12H0Z'),
 'linggan-01':p('M-23 0Q-9 -24 10 -6L22 -14 19 -4 14 -1 24 0 15 3 21 6 22 15 10 6Q-10 21 -23 0Z')+dot(-14,-2,2.4)+cut(p('M-6 -9Q4 0 -7 9Q-2 0 -6 -9Z')),
 'si-01':p('M-21 -3L-19 -21 -11 -8Q10 -16 21 0L19 12H13L10 7H-1L-5 13H-9L-8 4 -19 8 -24 2Z')+dot(-16,1,3)+dot(-9,-4,1.6),
 'scorpion-01':at(-4,0,.72,pair('M-1 2L-18 -6Q-25 -16 -14 -24L-15 -14 -6 -18 -10 -7 -1 -4ZM-1 1L-17 4 -20 11 -15 8 -1 6ZM0 9L-12 12 -14 19 -9 16 0 14Z'))+at(-4,5,1,c(7,'currentColor'))+p('M-9 9Q0 32 18 11Q29 -11 9 -16L12 -7 17 -9Q20 14 2 14L1 7Z'),
 'macaque-01':[-11,0,11].map(y=>at(0,y,1,pair('M-10 6Q-27 3 -19 -5Q-13 -8 -11 -1L-17 -2 -11 3Z'))).join('')+p('M0 -10Q-14 -21 -12 2L-6 15Q0 20 6 15L12 2Q14 -21 0 -10Z')+cut(eye)+dot(0,8,2),
 'nine-head-01':at(0,6,.93,wings)+Array.from({length:9},(_,i)=>at(0,8,1,at(0,-23,.53,beak+p('M-2 3H1L2 37H-1Z')),(i-4)*15)).join(''),
 'brow-01':pair('M0 -6Q-16 -14 -22 7Q-14 -2 -4 -1L0 -4ZM0 4L-12 9 -19 5 -13 17 0 11Z')+at(0,-14,1,c(4,'currentColor')),
 'web-08':Array.from({length:6},(_,i)=>at(0,-15+i*6,1,pair('M0 -2L-11 -3 -17 3 -10 0 -6 3 0 2Z')+dot(-6,0,1.5)+dot(6,0,1.5))).join('')+pair('M0 -15L-9 -22 -2 -20Z'),
 'shituo-01':p('M-21 -7L-6 -17 8 -21 6 -15 20 -11 14 -4 24 0 14 5 16 14 3 11 -7 20 -19 12 0 5 -3 -4 -15 1Z')+dot(-4,-10,2),
 'shituo-02':p('M-18 -9Q-9 -21 3 -13Q21 -22 21 -1Q18 18 3 6L0 -4 -4 11Q-15 26 -22 10L-16 11Q-12 17 -11 4Z')+dot(-9,-6,2)+cut(p('M4 -9Q13 -1 5 5Z')),
 'shituo-03':pair('M0 6L-6 -3 -22 -14 -18 3 -13 -3 -10 8 -3 14Z')+p('M-4 1Q0 -14 10 -4L4 -3 0 10Z'),
 'mouse-01':p('M-19 5L-6 -8Q-12 -19 0 -17Q7 -16 3 -9Q12 -9 13 4Q23 1 15 -13Q32 2 10 11L-10 10Z')+at(-22,6,1,c(2,'currentColor'))+dot(-9,1,2),
 'rabbit-01':p('M-9 0Q-19 -20 -9 -22Q-4 -21 -3 -1L3 -1Q3 -29 17 -15L11 -14 9 2Q22 17 0 20Q-21 15 -9 0Z')+dot(-6,8,2)+dot(6,8,2)
 });
 const spider=pair('M-5 -8L-15 -18 -13 -6H-7L-20 -10 -22 0 -17 -5 -6 -2 -20 3 -19 12 -16 6 -5 3 -14 14 -11 21 -10 14 -3 8Z')+c(11,'currentColor')+at(0,-12,1,c(4,'currentColor'));
 [0,45,90,135,225,270,315].forEach((a,i)=>{
   art['web-0'+(i+1)]=spider+cut(c(9,ink))+orbit(8,5,p('M-.55 -4H.55V5H-.55Z'))+at(0,0,1,p('M0 2L-5 -10H5Z')+at(0,-14,1,c(4,'currentColor')+dot(0,0,2)),a);
 });
 const tri=ids=>orbit(3,13,i=>at(0,0,.51,art[ids[i]]));
  // 九个独立兽首和七个外围成员分别计数。
 art['jiuling-01']=orbit(9,17,at(0,0,.255,beast))+at(0,0,.32,diamond);
 art['jiuling-03']=orbit(5,15,at(0,0,.45,M.cloud,34))+at(-2,0,.49,beast,-24);
 art['jiuling-05']=orbit(3,15,at(0,0,.71,M.cloud))+at(0,0,.51,beast);
 art['jiuling-07']=p('M-25 0L0 -17 25 0 0 18Z')+cut(p('M0 -12L4 -3 0 5 -4 -3Z M-18 0L-5 3 -8 6Z M18 0L5 3 8 6Z'));
 const split=(ids,turn)=>at(-10,-6,.57,art[ids[0]],turn)+at(10,7,.57,g(art[ids[1]],'','#e4b770'),turn===-30?150:0);
 const frames={...Cores.frames,
 horns:ids=>split(ids,-30),
 'bull-fan':ids=>split(ids,-20),
 thorns:ids=>orbit(5,14,i=>at(0,0,.46,art[ids[i]]))+c(3,ink),
 jiuling:ids=>at(0,0,.56,art[ids[0]])+orbit(7,20,i=>at(0,0,.235,g(art[ids[i+1]],'','#ebc58a')),false),
 sages:ids=>at(0,-10,.59,art[ids[1]])+at(-10,8,.51,art[ids[0]])+at(11,8,.51,art[ids[2]]),
 shituo:tri,web:ids=>at(0,0,.63,art[ids[7]])+orbit(7,20,i=>at(0,0,.20,art[ids[i]]),false)};
 const unique=a=>[...new Set(a)];
 const formNames=['圆·百兽纹','三角·生枝纹','菱·白骨纹','五边·灵华纹','方·万象纹'];
 const originNames=['天游纹','莲华纹','山川纹','玄象纹','灰色缺环纹'];
 const rels=['亲属','师承','同伴','原属','敌对'];
 const tagged=(key,value,body)=>'<g data-'+key+'="'+value+'">'+body+'</g>';
 function formMark(name){
   const i=formNames.indexOf(name);
   if(i<0)return c(20,'#6b7371','stroke="#dfddd1" stroke-width="2" stroke-dasharray="12 5"')+p('M-9 -6C-9 -17 11 -16 9 -5Q8 0 2 3V6H-2V0Q6 -5 3 -8Q-2 -11 -4 -6Z')+at(0,11,1,c(2.6,paper));
   return '<g stroke-width="2">'+M.bases[i]+'</g>'+at(0,0,.69,M.forms[i]);
 }
 function arrange(list){
   return list.length===1?list[0]:list.map((s,i)=>at((i-(list.length-1)/2)*31,0,.59,s)).join('');
 }
 function flower(slots){
   return orbit(9,16,i=>{
     const {state,key}=slots[i],yes=state==='yes',pending=state==='unknown';
     const petal=p('M0 -10Q-11 0 0 10Q11 0 0 -10Z','fill="'+(yes?paper:pending?'#77756e':'none')+'" stroke="'+(pending?'#ddd9cc':paper)+'" stroke-width="1" '+(pending?'stroke-dasharray="3 2"':''));
     return tagged('slot',key+'-'+state,petal+at(0,0,1,pending?g(p('M-3 -2C-3 -7 4 -6 3 -2Q3 0 1 1V2H-1V0Q2 -2 1 -3Q0 -5 -1 -2Z')+at(0,4,1,c(1,'currentColor')),'',paper):yes?at(0,0,.23,cut(M.abilities[i])):'',-40*i));
   })+c(4,paper);
 }
 function landscape(id){
   const note=YW_BOOK.individuals[id]['下·栖景窗'].split('活动地点另标')[0];
   const open=note.includes('住所窗缺景');
   const layers=[/叠峰|层峰/,/岩壁|洞口/,/波纹|水纹/,/枝冠/,/城墙|城门/,/宫檐|立柱/].flatMap((re,i)=>re.test(note)?[i]:[]);
   const frame=p('M-23 -11L-13 -21H13L23 -11V11L13 21H-13L-23 11Z','fill="none" stroke="currentColor" stroke-width="2.4" '+(open?'stroke-dasharray="6 4"':''));
   return tagged('window',open?'uncertain':layers.join('-'),frame+(open?at(-6,0,.48,diamond)+at(7,0,1,M.text('?',6,18,paper)):layers.map((n,i)=>at(0,(i-(layers.length-1)/2)*10,layers.length===1?.77:.55,g(M.habitats[n],'',i%2?'#f4ba75':paper))).join('')));
 }
 function bonds(edges){
   return orbit(5,15,i=>{
     const type=rels[i],on=edges.some(e=>e.type===type);
     return tagged('bond',type+'-'+on,on?c(9,paper)+at(0,0,.4,g(M.knots[i],'',YW2.relations[type][2])):c(5,'none','stroke="#d5d2bb" stroke-width="1.6" stroke-dasharray="4 3"'));
   })+(edges.some(e=>!e.type)?at(0,0,.32,diamond):c(3,paper));
 }
 function wheel(v,tab){
   const ids=v.members||[v.id],persons=ids.map(id=>YW2.subjects[id]);
   const key=ids.length===1?ids[0]:v.id;
   const core=ids.length===1?art[key]:frames[key](ids);
   const origins=persons.map(s=>originNames.indexOf(s.origin));
   const marks=[arrange(unique(persons.map(s=>s.form)).map(formMark)),flower(v.slots),arrange(unique(ids.map(landscape))),bonds(v.edges)];
   const center=c(78,paper)+c(76,ink)+at(0,0,1.39,M.ring(origins,true))+c(56,paper)+c(53,ink)+tagged('core',key,at(0,0,key==='jiuling'?1.83:1.97,g(core,'',paper)));
   return sealArt.wheel(true,tab,'',{center,marks:marks.map(m=>g(m,'',paper))});
 }
 return {wheel,art,frames};
})();

