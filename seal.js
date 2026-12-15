// The rosette moves as one piece. Petals use stage coordinates relative to its centre.
const compass = { active:false, sector:-1, wheelKey:null, revision:0 }
function sealCompass(chapter){
 const {field,value,state}=observe
 const keys=Array.from(field.options,o=>o.value)
 finder.classList.add('medallion')
 toggle.hidden=true
 tray.hidden=false
 if(!compass.disk){
  compass.disk=node('div',tray,'finderDisk')
  compass.petals=node('div',tray,'petalLayer')
  compass.caption=button(tray,'寻妖罗盘',()=>activateCompass(!compass.active))
  compass.caption.className='finderCaption'
  compass.status=node('div',tray,'sealStatus')
  compass.disk.onclick=e=>{if(!e.target.closest('.sector'))activateCompass(!compass.active)}
  window.addEventListener('resize',placeCompass)
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&compass.active)activateCompass(false)})
 }
 compass.keys=keys
 if(compass.wheelKey!==field.value+'|'+value.value){
  compass.wheelKey=field.value+'|'+value.value
  compass.disk.innerHTML=sealArt.wheel(false,value.value?keys.indexOf(field.value):-1,value.value)
  bindWheel(compass.disk,i=>{if(compass.active)openPetals(i);else activateCompass(true)})
 }
 const list=level?chapter.groups:chapters.flatMap(c=>c.groups)
 compass.status.replaceChildren()
 compass.status.hidden=!value.value||compass.active
 if(value.value){
  button(compass.status,value.value+' ×',()=>choosePetal(field.value,'')).ariaLabel='取消'+value.value
  button(compass.status,'清除全部',()=>choosePetal(field.value,''))
  node('small',compass.status,'',['yes','no','unknown'].map((s,i)=>['✓','−','?'][i]+' '+list.filter(g=>state(g.id)===s).length).join('　'))
 }
 placeCompass()
}
function measurements(){
 const width=stage.clientWidth,height=stage.clientHeight,small=width<=760
 const resting=small?108:Math.min(168,Math.max(135,width*.12))
 return {width,height,small,resting,diameter:Math.min(resting*1.72,height*.37,width*.48),tag:small?48:58}
}
function petalSites(){
 if(compass.sector<0)return []
 const {diameter,tag}=measurements()
 const values=Object.keys(visual[compass.keys[compass.sector]])
 const bearing=compass.sector*120*Math.PI/180
 return values.map((name,index)=>{
  const inner=values.length>5?4:values.length
  const outer=index>=inner, count=outer?values.length-inner:inner
  const radius=diameter/2+tag*.67+(outer?tag*1.14:0)
  const angle=bearing+((outer?index-inner:index)-(count-1)/2)*2*Math.asin((tag+7)/(2*radius))
  return {name,x:Math.sin(angle)*radius,y:-Math.cos(angle)*radius,fromX:Math.sin(bearing)*diameter*.42,fromY:-Math.cos(bearing)*diameter*.42}
 })
}
function placeCompass(){
 if(!compass.disk)return
 const {width,height,small,resting,diameter,tag}=measurements(),sites=petalSites()
 const pad=tag/2+10
 const extents=axis=>Math.max(diameter/2+8,...sites.map(s=>s[axis]+pad))
 const before=axis=>Math.max(diameter/2+8,...sites.map(s=>-s[axis]+pad))
 const x=compass.active?Math.max(before('x'),Math.min(width-extents('x'),width*(small?.52:.69))):width-resting/2-(small?12:32)
 const y=compass.active?Math.max(before('y')+8,Math.min(height-extents('y')-15,height*.48)):Math.min(height*.36,(small?92:125)+resting/2)
 for(const [k,v] of Object.entries({cx:x,cy:y,disc:compass.active?diameter:resting,tag}))finder.style.setProperty('--'+k,v+'px')
 for(const b of compass.petals.children){
  const s=sites.find(p=>p.name===b.dataset.name)
  if(s&&!b.classList.contains('retiring'))coords(b,s)
 }
}
function coords(b,s){for(const k of ['x','y','fromX','fromY'])b.style.setProperty('--'+k,s[k]+'px')}
function retire(){
 for(const b of [...compass.petals.children]){
  b.classList.add('retiring');b.disabled=true;b.tabIndex=-1
  setTimeout(()=>b.remove(),330)
 }
}
function activateCompass(active){
 ++compass.revision;retire();compass.active=active;compass.sector=-1
 finder.classList.toggle('openFan',active)
 compass.caption.textContent=active?'收起 ↑':'寻妖罗盘 ⌄'
 compass.caption.setAttribute('aria-expanded',active)
 compass.disk.querySelectorAll('.unfold').forEach(g=>g.classList.remove('unfold'))
 compass.status.hidden=active||!observe.value.value
 placeCompass()
}
function openPetals(index){
 const version=++compass.revision
 const switching=compass.petals.childElementCount>0
 retire();compass.sector=compass.sector===index?-1:index
 compass.disk.querySelectorAll('.sector').forEach((g,i)=>g.classList.toggle('unfold',compass.sector===i))
 placeCompass()
 const launch=()=>{
  if(version!==compass.revision||compass.sector<0)return
  const key=compass.keys[compass.sector]
  petalSites().forEach((site,i)=>{
   const b=button(compass.petals,sealArt.icon(site.name)+'<span>'+site.name+'</span>',()=>choosePetal(key,site.name))
   b.className='roundTag';b.dataset.name=site.name;coords(b,site)
   b.style.setProperty('--delay',i*9+'ms')
   b.style.setProperty('--tagInk',visual.origin[site.name]?.color||'#31594e')
   b.setAttribute('aria-pressed',observe.field.value===key&&observe.value.value===site.name)
  })
 }
 if(switching)setTimeout(launch,190);else launch()
}
function choosePetal(key,name){
 const {value,field,options,update}=observe
 const next=(key===field.value&&name===value.value)?'':name
 retire();field.value=key;options();value.value=next;update()
 const revision=++compass.revision
 setTimeout(()=>{if(compass.revision===revision)activateCompass(false)},compass.active?285:0)
}

