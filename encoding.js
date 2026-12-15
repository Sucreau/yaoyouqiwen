const visual={
 form:{动物:'●',植物:'▲',尸骨:'◆',仙灵身份:'⬟',其他:'■'},
 origin:{天界:{color:'#356A87',badge:'星'},佛门:{color:'#B18A3C',badge:'莲'},凡间:{color:'#597A55',badge:'山'},特殊来历:{color:'#805B88',badge:'灵'}},
 abilities:Object.fromEntries(Object.entries({
  变化:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z',
  脱身:'M10 4H4v16h6M9 12h12l-5-5m5 5-5 5',
  飞行:'M3 20L21 3Q4 3 5 18Q16 19 21 3M10 12h6',
  火术:'M12 2Q2 13 6 18Q12 25 18 18Q21 14 17 8L14 12Z',
  水术:'M12 2Q-2 20 12 21Q26 20 12 2Z',
  毒术:'M8 3h8m-6 0v7l-6 10h16l-6-10V3M8 15h8',
  法宝御使:'M9 3h6l-1 3q6 3 1 6q10 9-3 9t-3-9q-5-3 1-6Z',
  武艺:'M4 20L17 7M4 12l8 8M10 14l3 1 7-9V3h-3L8 11Z',
  移山控物:'M2 20l7-11 5 8 3-5 5 8ZM13 6l4-4 4 4m-4-4v7'
 }).map(([k,d])=>[k,'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'])),
 relations:{亲属:'double',师承:'solid',同伴:'dotted',原属:'dashed',敌对:'wavy'},
 states:{yes:['✓','匹配','#ad3822',1],no:['−','不匹配','#626458',.42],unknown:['?','待核','#656973',.85]},
 repeat:n=>n==null?'人数待核':'●'.repeat(Math.min(n,6))+' '+n+' 人'
}
// A verified group field describes the entire group. Otherwise use member evidence.
function facts(r,field){
 const known=a=>a?.verified?.[field]===true&&a[field]!=null
 if(known(r))return {values:[r[field]].flat(),complete:true}
 const list=r.members||[]
 return {values:[...new Set([r,...list].filter(a=>known(a)||(a.partial?.[field]===true&&a[field]!=null)).flatMap(a=>a[field]))],
 complete:list.length>0&&r.verified?.count===true&&r.count===list.length&&new Set(list.map(a=>a.id)).size===list.length&&list.every(known)}
}
function classify(r,field,value){
 const f=facts(r,field)
 if(value==='?')return f.complete?'no':'unknown'
 if(f.values.includes(value))return 'yes'
 return f.complete?'no':'unknown'
}


