const westFiles=new Set(["assets/cast/bone_full_v01.webp", "assets/cast/brow_full_v01.webp", "assets/cast/bull-fan_full_v01.webp", "assets/cast/fire_full_v01.webp", "assets/cast/horns_full_v01.webp", "assets/cast/jiuling_full_v01.webp", "assets/cast/linggan_full_v01.webp", "assets/cast/macaque_full_v01.webp", "assets/cast/mouse_full_v01.webp", "assets/cast/nine-head_full_v01.webp", "assets/cast/rabbit_full_v01.webp", "assets/cast/robe_full_v01.webp", "assets/cast/sages_full_v01.webp", "assets/cast/scorpion_full_v01.webp", "assets/cast/shituo_full_v01.webp", "assets/cast/si_full_v01.webp", "assets/cast/thorns_full_v01.webp", "assets/cast/web_full_v01.webp", "assets/ch01/ch01_far_v01.webp", "assets/ch01/ch01_hill_v01.webp", "assets/ch01/ch01_pine_v01.webp", "assets/ch01/ch01_rock_v01.webp", "assets/ch01/ch01_sky_v01.webp", "assets/ch01/ch01_stage_v01.webp", "assets/ch02/ch02_far_v01.webp", "assets/ch02/ch02_hill_v01.webp", "assets/ch02/ch02_pine_v01.webp", "assets/ch02/ch02_rock_v01.webp", "assets/ch02/ch02_sky_v01.webp", "assets/ch02/ch02_stage_v01.webp", "assets/ch03/ch03_far_v01.webp", "assets/ch03/ch03_hill_v01.webp", "assets/ch03/ch03_pine_v01.webp", "assets/ch03/ch03_rock_v01.webp", "assets/ch03/ch03_sky_v01.webp", "assets/ch03/ch03_stage_v01.webp", "assets/ch04/ch04_far_v01.webp", "assets/ch04/ch04_hill_v01.webp", "assets/ch04/ch04_pine_v01.webp", "assets/ch04/ch04_rock_v01.webp", "assets/ch04/ch04_sky_v01.webp", "assets/ch04/ch04_stage_v01.webp", "assets/ch05/ch05_far_v01.webp", "assets/ch05/ch05_hill_v01.webp", "assets/ch05/ch05_pine_v01.webp", "assets/ch05/ch05_rock_v01.webp", "assets/ch05/ch05_sky_v01.webp", "assets/ch05/ch05_stage_v01.webp", "assets/forms/bone_v01.webp", "assets/forms/brow_v01.webp", "assets/forms/bull-fan-01_v01.webp", "assets/forms/centipede_v01.webp", "assets/forms/gold_v01.webp", "assets/forms/horns_v01.webp", "assets/forms/jiuling-01_v01.webp", "assets/forms/jiuling-02_v01.webp", "assets/forms/jiuling_v01.webp", "assets/forms/linggan_v01.webp", "assets/forms/macaque_v01.webp", "assets/forms/mixed_v01.webp", "assets/forms/mouse_v01.webp", "assets/forms/nine-head_v01.webp", "assets/forms/rabbit_v01.webp", "assets/forms/robe_v01.webp", "assets/forms/sages-01_v01.webp", "assets/forms/sages-02_v01.webp", "assets/forms/sages-03_v01.webp", "assets/forms/sages_v01.webp", "assets/forms/scorpion_v01.webp", "assets/forms/shituo-01_v01.webp", "assets/forms/shituo-02_v01.webp", "assets/forms/shituo-03_v01.webp", "assets/forms/shituo_v01.webp", "assets/forms/si_v01.webp", "assets/forms/silver_v01.webp", "assets/forms/spider_v01.webp", "assets/forms/thorns-01_v01.webp", "assets/forms/thorns-02_v01.webp", "assets/forms/thorns-03_v01.webp", "assets/forms/thorns-04_v01.webp", "assets/forms/thorns-05_v01.webp", "assets/forms/thorns_v01.webp", "assets/forms/web_v01.webp", "assets/icons/ability0_v01.webp", "assets/icons/ability1_v01.webp", "assets/icons/ability2_v01.webp", "assets/icons/ability3_v01.webp", "assets/icons/ability4_v01.webp", "assets/icons/ability5_v01.webp", "assets/icons/ability6_v01.webp", "assets/icons/ability7_v01.webp", "assets/icons/ability8_v01.webp", "assets/members/bull-fan-01_avatar_v01.webp", "assets/members/bull-fan-01_full_v01.webp", "assets/members/bull-fan-02_avatar_v01.webp", "assets/members/bull-fan-02_full_v01.webp", "assets/members/gold_avatar_v01.webp", "assets/members/gold_full_v01.webp", "assets/members/jiuling-01_avatar_v01.webp", "assets/members/jiuling-01_full_v01.webp", "assets/members/jiuling-02_avatar_v01.webp", "assets/members/jiuling-02_full_v01.webp", "assets/members/jiuling-03_avatar_v01.webp", "assets/members/jiuling-03_full_v01.webp", "assets/members/jiuling-04_avatar_v01.webp", "assets/members/jiuling-04_full_v01.webp", "assets/members/jiuling-05_avatar_v01.webp", "assets/members/jiuling-05_full_v01.webp", "assets/members/jiuling-06_avatar_v01.webp", "assets/members/jiuling-06_full_v01.webp", "assets/members/jiuling-07_avatar_v01.webp", "assets/members/jiuling-07_full_v01.webp", "assets/members/jiuling-08_avatar_v01.webp", "assets/members/jiuling-08_full_v01.webp", "assets/members/sages-01_avatar_v01.webp", "assets/members/sages-01_full_v01.webp", "assets/members/sages-02_avatar_v01.webp", "assets/members/sages-02_full_v01.webp", "assets/members/sages-03_avatar_v01.webp", "assets/members/sages-03_full_v01.webp", "assets/members/shituo-01_avatar_v01.webp", "assets/members/shituo-01_full_v01.webp", "assets/members/shituo-02_avatar_v01.webp", "assets/members/shituo-02_full_v01.webp", "assets/members/shituo-03_avatar_v01.webp", "assets/members/shituo-03_full_v01.webp", "assets/members/silver_avatar_v01.webp", "assets/members/silver_full_v01.webp", "assets/members/thorns-01_avatar_v01.webp", "assets/members/thorns-01_full_v01.webp", "assets/members/thorns-02_avatar_v01.webp", "assets/members/thorns-02_full_v01.webp", "assets/members/thorns-03_avatar_v01.webp", "assets/members/thorns-03_full_v01.webp", "assets/members/thorns-04_avatar_v01.webp", "assets/members/thorns-04_full_v01.webp", "assets/members/thorns-05_avatar_v01.webp", "assets/members/thorns-05_full_v01.webp", "assets/members/web-01_avatar_v01.webp", "assets/members/web-01_full_v01.webp", "assets/members/web-02_avatar_v01.webp", "assets/members/web-02_full_v01.webp", "assets/members/web-03_avatar_v01.webp", "assets/members/web-03_full_v01.webp", "assets/members/web-04_avatar_v01.webp", "assets/members/web-04_full_v01.webp", "assets/members/web-05_avatar_v01.webp", "assets/members/web-05_full_v01.webp", "assets/members/web-06_avatar_v01.webp", "assets/members/web-06_full_v01.webp", "assets/members/web-07_avatar_v01.webp", "assets/members/web-07_full_v01.webp", "assets/members/web-08_avatar_v01.webp", "assets/members/web-08_full_v01.webp", "assets/overview/paper_v01.webp", "assets/places/bone_v01.webp", "assets/places/brow_v01.webp", "assets/places/bull-fan-01_v01.webp", "assets/places/bull-fan-02_v01.webp", "assets/places/bull-fan_v01.webp", "assets/places/fire_v01.webp", "assets/places/horns_v01.webp", "assets/places/jiuling-01_v01.webp", "assets/places/jiuling-02_v01.webp", "assets/places/linggan_v01.webp", "assets/places/macaque_v01.webp", "assets/places/mouse_v01.webp", "assets/places/nine-head_v01.webp", "assets/places/palace_v01.webp", "assets/places/rabbit_v01.webp", "assets/places/robe_v01.webp", "assets/places/sages_v01.webp", "assets/places/scorpion_v01.webp", "assets/places/shituo-03_v01.webp", "assets/places/shituo_v01.webp", "assets/places/si_v01.webp", "assets/places/thorns_v01.webp", "assets/places/web-01_v01.webp", "assets/places/web-08_v01.webp", "assets/portraits/bone_v01.webp", "assets/portraits/brow_v01.webp", "assets/portraits/bull-fan_v01.webp", "assets/portraits/fire_v01.webp", "assets/portraits/horns_v01.webp", "assets/portraits/jiuling_v01.webp", "assets/portraits/laojun_v01.webp", "assets/portraits/linggan_v01.webp", "assets/portraits/macaque_v01.webp", "assets/portraits/mouse_v01.webp", "assets/portraits/nine-head_v01.webp", "assets/portraits/rabbit_v01.webp", "assets/portraits/robe_v01.webp", "assets/portraits/sages_v01.webp", "assets/portraits/scorpion_v01.webp", "assets/portraits/shituo_v01.webp", "assets/portraits/si_v01.webp", "assets/portraits/tangseng_v01.webp", "assets/portraits/thorns_v01.webp", "assets/portraits/web_v01.webp", "assets/portraits/wukong_v01.webp", "assets/props/bottle_v01.webp", "assets/props/cord_v01.webp", "assets/props/fan_v01.webp", "assets/props/gourd_v01.webp", "assets/props/sword_v01.webp", "assets/ui/bone_change0_v01.webp", "assets/ui/bone_change1_v01.webp", "assets/ui/bone_change2_v01.webp", "assets/ui/mirror_v01.webp", "assets/ui/place_v01.webp", "assets/ui/power_v01.webp", "assets/ui/ties_v01.webp"]);
const westMemberSize=new ResizeObserver(entries=>{
 for(const {target} of entries){
 const active=target.querySelector('[aria-pressed=true]');
 if(active)target.scrollLeft=active.offsetLeft-(target.clientWidth-active.offsetWidth)/2;
 }
});
// The scene selects a group; a member choice is local to the open observation room.
room=function(record){
 const group=YW2.subjects[record.id],close=file.firstChild;
 file.replaceChildren(close);file.classList.remove('datafile','left');file.classList.add('westRoom');
 let who=group.id,tab=-1;
 const add=(parent,tag,txt,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;parent.append(n);return n};
 const pic=(parent,folder,key,label)=>{const url=artPath(folder,key);if(!westFiles.has(url))return;const im=add(parent,'img');im.src=url;im.alt=label||'';return im};
 const shell=add(file,'div',null,'westDossier room boneRoom');
 function show(){
 westMemberSize.disconnect();shell.replaceChildren();const v=YW2.subjects[who],ids=v.members||[who],people=ids.map(id=>YW_BOOK.facts['个体档案'][id]),solo=ids.length===1,first=ids[0];
 const display=add(shell,'div',null,'westPortrait display');

 add(display,'h2',v.name);
 let painted;
if(tab===-1&&v.kind==='individual')painted=pic(display,'members',who+'_full',v.name);
 if(tab===-1&&!painted)pic(display,'cast',group.id+'_full',group.name);
 const body=add(shell,'div',null,'boneStamp');
 const choose=index=>{
   tab=tab===index?-1:index;
   show();
   shell.querySelector('.sector[data-i="'+index+'"]')?.focus({preventScroll:true})
 };
 add(body,'div',group.id==='bone'?'白骨纹章':v.name+'纹章','stampName');
 body.insertAdjacentHTML('beforeend',personalSeals.wheel(v,tab));
 bindWheel(body,choose);
 const origins=[...new Set(ids.map(id=>originLabels[YW2.subjects[id].origin]||'来历待核'))];
 const forms=[...new Set(people.map(p=>p['本相事实']||'本相待核'))];
 add(body,'div',group.id==='bone'?'骨纹 · 尸骨　灰环 · 来历待核':(solo?forms[0]:ids.length+' 位成员')+'　·　'+origins.join('、'),'stampKey');
 if(group.members.length>1){const nav=add(body,'div',null,'westMembers');for(const id of [group.id,...group.members]){
 const b=add(nav,'button',id===group.id?'整组':YW2.subjects[id].name);if(id!==group.id)pic(b,'members',id+'_avatar','');b.setAttribute('aria-pressed',id===who);b.onclick=()=>{who=id;show()}
 }}
 const nav=add(shell,'div',null,'westTabs controls');
 ['照妖镜','看本领','看住处','看关系','想知道更多'].forEach((name,i)=>{const b=add(nav,'button',name);if(i===4)b.insertAdjacentHTML('afterbegin',icon('book'));b.classList.toggle('chosen',tab===i);b.setAttribute('aria-pressed',tab===i);b.onclick=()=>{tab=tab===i?-1:i;show()}})
 const active=shell.querySelector('.westMembers [aria-pressed=true]');
 if(active)westMemberSize.observe(active.parentNode);
 if(tab<0)return;
 display.classList.add(tab===0?'mirrorMode':'paperMode');
 const panel=add(display,'section',null,'westPanel');
 panel.tabIndex=0;

 const avatar=(parent,id,name)=>{
   const key=({'孙悟空':'wukong','唐僧':'tangseng','太上老君':'laojun'})[name]||id;
   const face=add(parent,'div',null,'westFace');
   if(!pic(face,'members',id+'_avatar',name)&&!pic(face,'portraits',key,name)&&!pic(face,'portraits',Object.values(YW2.subjects).find(g=>g.members?.length===1&&g.members.includes(id))?.id,name))face.textContent=name.slice(0,1);
 };
 if(tab<4)panel.classList.add('illustrated');
 if(tab===0){
   const mirror=add(panel,'div',null,'glass');
   let key=solo&&group.members.length>1?who:group.id;
   if(group.id==='web'&&solo)key=who==='web-08'?'centipede':'spider';
   if(solo&&forms[0].includes('未知'))key='';
   if(!pic(mirror,'forms',key,'本相示意')){
     if(!solo)for(const id of ids)avatar(mirror,id,YW2.subjects[id].name);
     else mirror.textContent=key?forms[0]:'？';
   }
   add(panel,'h3',forms.join(' · '));
   add(panel,'span','再点照妖镜，变回来');
 }
 if(tab===1){
   const cards=add(panel,'div',null,'powerCards');
   if(group.id==='bone'){
     let step=0;
     const change=add(cards,'button'),escape=add(cards,'button');
     function draw(){change.innerHTML='<strong>变化 ↻</strong>'+silhouette(step)+'第'+['一','二','三'][step]+'变 · '+['少女','老妇人','老翁'][step]}
     draw();change.onclick=()=>{step=(step+1)%3;draw()};
     escape.innerHTML='<strong>脱身 ↗</strong><span class="escape">'+silhouette(0)+'</span>点一下，留下假身';
     pic(escape.querySelector('.escape'),'cast','bone_full','白骨精');
     escape.onclick=()=>escape.classList.toggle('gone');
     add(panel,'p','第 27 回，前两次变化后，她都脱身了。')
   }else{
     const hint=add(panel,'p','');
     for(const [i,s] of v.slots.entries())if(s.state==='yes'){
       const card=add(cards,'button');add(card,'strong',s.key);pic(card,'icons','ability'+i,s.key);
       add(card,'span',solo?'看故事':s.owners.map(id=>YW2.subjects[id].name).join('、'));
       card.onclick=()=>{for(const c of cards.children)c.setAttribute('aria-pressed',c===card);
         hint.textContent=s.owners.map(id=>YW_BOOK.facts['个体档案'][id]).map(p=>p.name+' · '+(p['原著表现']||'待核')).join('　')}
     }
     if(!cards.children.length)hint.textContent=people.map(p=>p['原著表现']||'本领待核').join('　');
   }
 }
 if(tab===2){
   display.classList.add('homeScene');
   const keys=locationKeys[group.id]||[group.id];
   const spots=keys.map((key,i)=>({key,name:locations[group.id][i]})).filter(x=>people.some(p=>YW2.subjects[p.id].places.some(l=>l.raw.includes(x.name)||x.key==='palace'&&l.raw.includes('王宫'))));
   const caption=add(panel,'div',null,'placeCaption');
   function scene(i){
     const spot=spots[i];
     if(spot)display.style.setProperty('background','url("'+artPath('places',spot.key)+'") center/cover no-repeat,var(--far) center/cover,var(--sky) center/cover','important');
     caption.replaceChildren();
     const lines=new Set();
     for(const p of people){
       const places=YW2.subjects[p.id].places;
       if(spot&&!places.some(l=>l.raw.includes(spot.name)||spot.key==='palace'&&l.raw.includes('王宫')))continue;
       for(const l of places)lines.add((solo?'':p.name+' · ')+l.scope+'　'+l.raw);
     }
     add(caption,'strong',spot?.name||'居所未知');
     for(const line of lines)add(caption,'div',line)
   }
   scene(0);
   if(spots.length>1){const row=add(panel,'div',null,'placeRow');spots.forEach((s,i)=>{add(row,'button',s.name).onclick=()=>scene(i)})}
 }
 if(tab===3){
   for(const id of new Set(v.edges.map(e=>e.subject))){
     const graph=add(panel,'div',null,'kinGraph'),root=add(graph,'div'),branches=add(graph,'div');
     const name=YW2.subjects[id].name;avatar(root,id,name);add(root,'div',name);
     for(const e of v.edges.filter(e=>e.subject===id)){
       const row=add(branches,'div',null,'kinRow'),wire=add(row,'span',e.raw);
       const [,line,color]=YW2.relations[e.type]||['','solid','#70695d'];
       wire.style.color=color;
       wire.innerHTML+='<svg viewBox="0 0 100 20" fill="none" stroke="currentColor" stroke-width="2.5"><path d="'+(line==='wave'?'M0 10 Q12 0 24 10 T48 10 T72 10 T96 10':line==='double'?'M0 7H95M0 13H95':'M0 10H96')+'" stroke-dasharray="'+({dotted:'2 4',dashed:'8 4'}[line]||'none')+'"/><path d="M89 3L97 10 89 17"/></svg>';
       const target=add(row,'div');avatar(target,e.target,e.name);add(target,'div',e.name);
     }
   }
   if(!v.edges.length)add(panel,'p','关系资料待核')
 }
 if(tab===4){if(!solo){const g=YW_BOOK.facts['组总表'][group.id];add(panel,'h3','这一回的故事');add(panel,'p',g['剧情概括']);add(panel,'p','出场 · 第'+g['episodes主线回']+'回');
 for(const q of YW_BOOK.supporting['台词'].filter(q=>q['主体ID']===group.id))add(panel,'blockquote',q['说话人']+'「'+q['原文节选']+'」 · 第'+q['回数']+'回（'+q['归属']+'）')}
 for(const p of people){const det=add(panel,'details');det.open=solo;add(det,'summary',p.name+' · 原著档案');add(det,'p','本相　'+p['本相事实']+'　来历　'+p['来历事实']);add(det,'p','本领　'+p['原著表现']+'　器物　'+(p.items||'待核'));add(det,'p','待核本领　'+YW2.subjects[p.id].slots.filter(s=>s.state==='unknown').map(s=>s.key).join('、'));for(const [title,key] of [['别名','别名或称谓'],['出场回目','episodes行动回'],['故事','剧情概括'],['结局','ending'],['归属','destination'],['仍待核','待核字段']])add(det,'p',title+'　'+(p[key]??'待核'));
 for(const q of YW_BOOK.supporting['台词'].filter(q=>q['主体ID']===p.id))add(det,'blockquote',q['说话人']+'「'+q['原文节选']+'」 · 第'+q['回数']+'回（'+q['归属']+'）');
 for(const e of YW_BOOK.supporting['原文证据'].filter(e=>e['主体ID']===p.id)){const note=add(det,'details');add(note,'summary',e['证据ID']+' · 第'+e['回数']+'回');add(note,'p',e['原文上下文']);const link=add(note,'a','查看原文');link.href=e.URL;link.target='_blank';link.rel='noopener'}
 }}
 }
 show()
}




