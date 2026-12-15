const icons={
 scroll:'<path fill="#ffe39c" d="M9 10h30v28H9z"/><path d="M8 6v36M40 6v36" stroke="#ab582a" stroke-width="6"/><path d="m14 29 7-12 6 9 4-5 4 8" fill="#70b39a"/>',
 foot:'<path fill="#f9bb51" d="M13 23C6 9 42 10 35 24L27 39Q18 46 15 36Z"/><g fill="#fff0b8"><circle cx="12" cy="10" r="5"/><circle cx="23" cy="7" r="4"/><circle cx="32" cy="8" r="3"/><circle cx="39" cy="12" r="2.5"/></g>',
 mirror:'<path d="M23 24L7 41" stroke="#864528" stroke-width="8"/><circle cx="29" cy="19" r="16" fill="#ffc555"/><circle cx="29" cy="19" r="12" fill="#8ed5cd"/><path d="M22 18q2-6 7-6" stroke="white"/>',
 compass:'<circle cx="24" cy="24" r="22" fill="#ffbf53"/><circle cx="24" cy="24" r="17" fill="#fff1cc"/><path fill="#ce452a" d="M35 11L28 28 20 20Z"/><path fill="#479494" d="M13 37L28 28 20 20Z"/>',
 尸骨:'<path fill="#fff4d6" d="M13 32C-3 23 6 5 24 5S51 23 35 32L33 41H15Z"/><g fill="#354846"><circle cx="16" cy="23" r="4"/><circle cx="32" cy="23" r="4"/><path d="m22 31 2-3 2 3M21 37v4m6-4v4"/></g>',
 仙灵身份:'<path fill="#ffcb54" d="M24 3L30 17 45 20 33 30 36 45 24 37 11 45 15 30 3 20 18 17Z"/>',
 power:'<path fill="#ffbf42" d="M19 6h10l-2 4q12 7 2 12c20 10 8 22-5 22S-1 32 19 22q-10-5 2-12Z"/><path stroke="#cf402c" stroke-width="4" d="M17 22h15l9 8"/>',
 place:'<circle cx="33" cy="13" r="8" fill="#ef693c"/><path fill="#68ab91" d="M2 39L17 9 28 31 35 21 46 39Z"/>',
 ties:'<path d="M10 24L36 10M10 24L36 38"/><circle fill="#fcb43b" cx="11" cy="24" r="9"/><g fill="#7abdb2"><circle cx="36" cy="10" r="8"/><circle cx="36" cy="38" r="8"/></g>',
 book:'<path fill="#ffdf8c" d="M3 9Q14 5 24 12Q34 5 45 9V37Q34 32 24 40Q14 32 3 37ZM24 12V40"/>'
}
const icon=k=>'<svg aria-hidden="true" class="artIcon" viewBox="0 0 48 48">'+icons[k]+'</svg>'
function node(tag,parent,cls,html=''){
 const el=document.createElement(tag);el.className=cls;el.innerHTML=html;parent.append(el);return el
}
const shell=node('div',stage,'shell'),toolsBar=node('div',shell,'toolsBar')
button(toolsBar,'←',()=>range(level===2?back:level?0:1)).ariaLabel='返回'
button(toolsBar,'↺',()=>reset.click()).title='回到起点'
const route=node('div',shell,'route')
chapters.forEach((c,i)=>button(route,'<img src="'+layer(i,'hill')+'"><b>'+c.title.slice(0,2)+'</b>',()=>{range(1);go(i)}).ariaLabel=c.title)
const oldLevels=Array.from(levels.children,b=>b.innerHTML)
function developer(){
 const kids=document.body.classList.toggle('kids')
 if(kids){mode=0;observe.demo.checked=false;observe.options();if(level===2)target=pos}
 key='';refresh()
}
document.addEventListener('keydown',e=>{if(e.altKey&&e.shiftKey&&e.code==='KeyD'){e.preventDefault();developer()}})
button(document.querySelector('header'),'儿童版',developer)
const tip=node('button',shell,'tip'),seen=new Set()
let timer
function guide(id,text){
 if(seen.has(id))return
 tip.dataset.guide=id;seen.add(id);tip.hidden=false;tip.dataset.level=level
 tip.innerHTML='<img src="assets/portraits/wukong_v01.webp">'+text+' ×'
 tip.onclick=()=>tip.hidden=true
 clearTimeout(timer);timer=setTimeout(tip.onclick,6500)
}
function discovery(){if(level===1&&pos>.009&&pos<.5)guide('found','点妖怪，看看本相！')}
function childrenUI(c){
 const kids=document.body.classList.contains('kids')
 Array.from(levels.children,(b,i)=>b.innerHTML=kids?icon(['scroll','foot','mirror'][i])+['全览','旅行','观察'][i]:oldLevels[i])
 if(!kids)return
 stage.dataset.view=level
 caption.innerHTML='<b>妖有其纹</b><h1>'+[ '妖怪全览',c.title,'妖怪观察室'][level]+'</h1><em>'+[ '五章 · 18 组',c.label,c.title][level]+'</em>'
 route.hidden=level===2
 Array.from(route.children,(b,i)=>b.classList.toggle('here',chapters[i]===c))
 if(+tip.dataset.level!==level)tip.hidden=true
 if(level===1)guide('start','滚轮向下或上滑，往前走！')
 if(level===2&&typeof room==='function')room(records[selected.id])
 if(typeof compassUI==='function')compassUI(c)
 if(level===0&&typeof atlas==='function')atlas()
}

function room(r){
 const detail=file.querySelector('section'),figure=file.querySelector('img,canvas')
 const close=file.firstChild
 file.replaceChildren(close)
 const wrap=node('div',file,'room'),display=node('div',wrap,'display')
 node('h2',display,'',r.name)
 const exhibit=node('div',display,'exhibit'),controls=node('div',wrap,'controls')
 let stamp=null
 if(r.id==='bone'){
  wrap.classList.add('boneRoom')
  stamp=node('div',wrap,'boneStamp')
 }
 let active=-1
 const pending='? 还在查找'
 function show(index){
  active=active===index?-1:index
  Array.from(controls.children,(b,i)=>{b.classList.toggle('chosen',active===i);b.setAttribute('aria-pressed',active===i)})
  if(stamp){
   stamp.innerHTML='<div class="stampName">白骨纹章</div>'+sealArt.wheel(true,active)+'<div class="stampKey">骨纹 · 尸骨　<span>灰环 · 来历待核</span></div>'
   bindWheel(stamp,show)
  }
  exhibit.replaceChildren()
  const pane=node('div',exhibit,'pane')
  if(active===-1){pane.append(figure);return}
  tip.hidden=true
  if(active===0){
   const form=facts(r,'form').values[0]
   const glass=node('div',pane,'glass',icons[form]?icon(form):form?observe.glyph('form',form):'?')
   paintMirror(glass,r)
   if(r.id!=='fire')node('img',glass,'veil').src=artPath('cast',r.id+'_full')
   node('h3',pane,'',form||pending)
   node('span',pane,'','再点照妖镜，变回来')
  }
  if(active===1){
   const abilities=facts(r,'abilities').values
   if(r.id==='bone'){
    const deck=node('div',pane,'deck')
    let step=0
    const change=button(deck,'',()=>{step=(step+1)%3;drawStep()})
    function drawStep(){change.innerHTML='<b>变化 ↻</b>'+silhouette(step)+'第'+['一','二','三'][step]+'变 · '+['少女','老妇人','老翁'][step]}
    drawStep()
    const escape=button(deck,'<b>脱身 ↗</b><span class="escape">'+silhouette(0)+'<img src="'+r.figure+'"></span>点一下，留下假身',()=>escape.classList.toggle('gone'))
    node('p',pane,'','第 27 回，前两次变化后，她都脱身了。')
   }else{
    const picks=r.id==='horns'?abilities.filter(a=>a!=='飞行'):abilities.slice(0,2)
    node('div',pane,'powers',picks.map(v=>observe.badge('abilities',v)).join(' ')||pending)
    if(r.members)node('p',pane,'','整组的本领，每人可能不同。')
    if(r.id==='horns')node('div',pane,'props',['gourd','bottle'].map(n=>'<img src="'+artPath('props',n)+'">').join(''))
    if(r.items?.length)node('p',pane,'','代表法宝 · '+r.items.slice(0,2).join('、'))
   }
  }
  if(active===2){
   paintPlaces(pane,r)
   node('span',pane,'','相遇地点')
   node('h3',pane,'',r.verified.place?r.place:pending)
   if(r.episodes)node('p',pane,'','第 '+[...new Set([r.episodes[0],r.episodes.at(-1)])].join('–')+' 回')
  }
  if(active===3){
   const tree=node('div',pane,'tree')
   node('div',tree,'rootPerson','<img src="'+artPath('portraits',r.id)+'">'+r.name)
   const branches=node('div',tree,'branches')
   for(const link of r.relations||[]){
    const name=link.name||records[link.target]?.name
    const person='<img src="'+artPath('portraits',({'孙悟空':'wukong','唐僧':'tangseng','太上老君':'laojun'})[name])+'">'
    const label=r.id==='bone'&&name==='唐僧'?'迷惑':link.type
    const d=label==='迷惑'?'M1 14Q12 1 24 14T48 14T72 14L86 14m-7-6 7 6-7 6':label==='敌对'?'M1 14H36L48 3L42 25L54 14H88':label==='原属'?'M1 14H88m-8-6 8 6-8 6':'M1 10H88M1 18H88'
    node('div',branches,'branch','<span>'+label+'<svg viewBox="0 0 90 28"><path d="'+d+'"/></svg></span><div>'+person+name+'</div>')
   }
   if(r.id==='bone')node('p',pane,'','她变成人的模样，想骗过唐僧。')
   if(!r.relations)branches.textContent=pending
  }
  if(active===4){pane.classList.add('reading');pane.append(detail)}
 }
 ;['照妖镜','看本领','看住处','看关系','想知道更多'].forEach((title,i)=>button(controls,icon(['mirror','power','place','ties','book'][i])+title,()=>show(i)))
 const previews=['mirror','power','place','ties'].map(n=>'<img alt="" src="'+artPath('ui',n)+'">')
 previews.forEach((html,i)=>{const b=controls.children[i];b.innerHTML='<span class="preview">'+html+'</span>'+b.textContent})
 show(-1)
 guide('mirror','点照妖镜，看看本相！')
}
function elder(monk){
 return '<svg viewBox="0 0 60 60"><circle cx="30" cy="32" r="19" fill="#ffdeb0"/><path d="M22 31v3m16-3v3m-12 6q4 4 8 0"/>'+(monk?'<path fill="#da5432" d="M12 24L8 10l13 5L30 3l9 12 13-5-4 14Z"/><circle cx="30" cy="17" r="4" fill="gold"/>':'<path fill="white" d="M12 35Q30 50 48 35L30 59Z"/><circle cx="30" cy="10" r="8" fill="white"/>')+'</svg>'
}
function silhouette(i){
 return '<svg viewBox="0 0 768 1024"><image width="768" height="1024" href="'+artPath('ui','bone_change'+i)+'"/></svg>'
}

const finder=node('div',shell,'finder'),toggle=button(finder,'',()=>{tray.hidden=!tray.hidden;toggle.setAttribute('aria-expanded',!tray.hidden)})
const tray=node('div',finder,'tray')
tray.hidden=true
finder.onwheel=finder.ontouchmove=finder.ontouchstart=e=>e.stopPropagation()
function compassUI(c){
 finder.hidden=level===2
 if(finder.hidden)return
 const {field,value,state,style,options,update,glyph}=observe
 const k=field.value,v=value.value
 const list=level?c.groups:chapters.flatMap(c=>c.groups)
 const n=s=>list.filter(g=>state(g.id)===s).length
 sealCompass(c)
 if(!cast.hidden)for(const b of cast.children){
  const r=records[b.dataset.role],[symbol,label]=style(r.id)
  b.innerHTML='<img src="'+artPath('portraits',r.id)+'">'+(symbol?'<b>'+symbol+'</b>':'')
  b.title=r.name+' '+label;b.ariaLabel=b.title
 }
}

function atlas(){
 chapters.forEach((c,i)=>{
  const b=marks.children[i]
  b.innerHTML='<img class="isle" src="'+layer(i,'hill')+'"><div class="isleTitle">'+(i+1)+' · '+c.title+'</div><div class="total">'+c.groups.length+' 组</div>'
  b.style.setProperty('--chapter',palettes[i][2])
  const strip=node('div',b,'strip')
  for(const g of c.groups){
   const [symbol,label,color,opacity]=observe.style(g.id)
   const t=node('span',strip,'token','<img src="'+artPath('portraits',g.id)+'">'+(symbol?'<b>'+symbol+'</b>':''))
   t.title=g.name+' '+label;t.style.color=color;t.firstChild.style.opacity=opacity
   if(symbol==='✓')t.classList.add('hit')
  }
 })
 if(observe.value.value){
  const ids=Object.keys(records),n=s=>ids.filter(id=>observe.state(id)===s).length
  node('p',caption,'score','✓ 找到 '+n('yes')+'　− 不符 '+n('no')+'　? 待查 '+n('unknown'))
 }
}




Object.assign(icons,{
 mirror:'<path fill="#ba422d" d="M19 26L4 39Q1 44 8 45L23 30Z"/><circle cx="29" cy="19" r="16" fill="#f6b946"/><circle cx="29" cy="19" r="12" fill="#7cbabd"/><path stroke="white" fill="white" d="M27 11l2 5 5 2-5 1-2 5-1-5-5-1 5-2Z"/>',
 power:'<path fill="#eda742" d="M16 29Q8 17 21 12L19 6H29L27 12Q40 17 32 25C50 42 26 47 15 42Q5 36 16 29Z"/><path stroke="#b93825" stroke-width="4" d="M16 27L32 24Q37 21 42 30"/><path fill="#73ada1" d="M4 13Q6 5 16 8Q13 15 4 13Z"/><path stroke="white" d="M16 35l3-4"/>',
 place:'<circle cx="32" cy="12" r="8" fill="#cf452f"/><path fill="#83bca4" d="M2 38Q10 28 14 12Q16 7 19 16L29 36L35 21Q37 17 39 24L46 38Z"/><path d="M9 42h23M14 33l4-9 3 9" stroke="#296262"/>',
 ties:'<path stroke="#af412b" stroke-width="3" d="M12 24L34 11M12 24L34 37"/>'+[[12,24,'#efb242'],[35,11,'#85bda4'],[35,37,'#ee8057']].map(([x,y,c])=>'<g transform="translate('+x+' '+y+')"><circle r="9" fill="'+c+'"/><circle cy="-2" r="2" fill="white"/><path d="M-4 5Q0 0 4 5"/></g>').join('')
})
document.fonts.ready.then(refresh)






