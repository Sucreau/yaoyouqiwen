/* 个体专属剪影，与共用的编码母纹分离。 */
const Cores=(()=>{
 const {path:p,at,orbit,mirror,group:g,beast,bone,diamond,cloud,leaf,circ}=M;
 const furnace=mirror(p('M0 19Q-13 20 -15 9L-12 2Q-22 4 -22 -8Q-20 -14 -18 -14Q-20 -3 -11 -3L-7 -8H0Z'));
 const engraving=g(p('M-10 5Q0 9 10 5L8 8Q0 12 -8 8Z M-6 12Q0 15 6 12L4 15H-4Z'),'',M.ink);
 const gold=furnace+engraving+p('M-13 -10Q-7 -16 -3 -14Q0 -17 0 -23Q8 -20 5 -15L13 -10Z');
 const silver=mirror(p('M0 19Q-13 16 -13 8L-9 -1Q-21 3 -18 11Q-25 6 -20 -4Q-18 -8 -9 -6L-6 -12Q-15 -13 -13 -18Q-7 -16 0 -17Z'))+engraving;
 const trunks=[
 p('M-4 21L1 9 -2 4 -13 5 -18 1 -5 0 -1 -5 -11 -5 -15 -10 -2 -9 5 -18 14 -17 18 -13 7 -12 3 -6 15 -7 21 -2 5 0 4 8 17 5 23 10 4 13 2 21Z'),
 p('M-2 22V8L-16 5 -18 -3 -4 1 -14 -8 -13 -13 -1 -6 0 -23 7 -12 6 -5 15 -13 16 -5 6 4 17 1 14 9 4 12 3 22Z'),
 p('M-12 21Q7 9 -1 3Q-14 -4 -7 -12L-17 -10 -13 -16 -4 -18Q9 -24 16 -16L4 -14Q-4 -11 1 -7L14 -11 19 -7 5 -2Q18 8 0 21Z'),
 p('M-15 22L-9 9 -6 10 -11 22ZM-8 7L-3 -5 0 -4 -5 8ZM-2 -8L5 -22 7 -20 1 -7ZM2 -5Q14 -17 21 -16Q17 -4 2 -1ZM-6 8Q-19 5 -20 -8Q-10 -4 -6 8Z'),
 orbit(5,8,at(0,0,.66,leaf))+circ(3,'currentColor')+p('M-18 21L-8 9 -4 10 -13 22Z')
 ];
 const bull=mirror(p('M0 19L-8 14 -10 3Q-23 1 -26 -16Q-18 -7 -8 -9L-3 -5 0 -6V1L-6 -1 -4 4 0 3Z'));
 const fan=p('M-19 21L-4 3Q-14 0 -16 -9L-11 -17 -2 -16 4 -22 12 -18 19 -17 21 -7 14 -2 11 7Q5 11 -1 6L-15 23ZM-1 2Q8 -4 13 -12Q4 -8 -1 2Z');
 const lionMane=[
 orbit(9,13,at(0,0,.44,beast)),
 orbit(10,12,p('M-4 3L0 -10 5 3Z')),
 orbit(5,10,at(0,0,.57,cloud)),
 orbit(6,12,at(0,0,.6,diamond)),
 orbit(3,11,at(0,0,.75,cloud)),
 mirror(p('M-4 17Q-26 14 -23 -2L-15 -14 -10 -12 -13 1 -7 9Z')),
 p('M-25 0L0 -16 25 0 0 17Z M-9 0L0 7 9 0 0 -7Z'),
 mirror(p('M0 12Q-24 14 -25 -5Q-17 1 -8 -8L0 -5V2L-14 2Q-10 7 0 6Z'))
 ];
 const lions=lionMane.map((m,i)=>i===0?m:m+at(0,i===7?2:0,.52,beast));
 const art={'bone-01':bone,gold,silver,'bull-fan-01':bull,'bull-fan-02':fan};
 trunks.forEach((t,i)=>art['thorns-0'+(i+1)]=t);lions.forEach((l,i)=>art['jiuling-0'+(i+1)]=l);
 const accent=x=>g(x,'',M.red);
 const frames={
  bone:ids=>art[ids[0]],
  horns:ids=>at(-8,-6,.78,art[ids[0]],-38)+at(8,7,.75,accent(art[ids[1]]),140),
  thorns:ids=>orbit(5,13,i=>at(0,0,.56,i%2?accent(art[ids[i]]):art[ids[i]]))+circ(3,M.paper),
  'bull-fan':ids=>at(-5,-7,.81,art[ids[0]],-18)+at(6,9,.73,accent(art[ids[1]]),-10),
  jiuling:ids=>at(0,0,.65,art[ids[0]])+orbit(7,21,i=>at(0,0,.27,accent(art[ids[i+1]])),false)
 };
 return {art,frames}
})();
