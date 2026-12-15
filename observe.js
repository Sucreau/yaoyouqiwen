const observe=(()=>{
 const panel=document.createElement('details')
 panel.id='filters'
 panel.innerHTML='<summary></summary><label><input type="checkbox">测试模式 · 非原著资料</label><select aria-label="属性"></select><select aria-label="筛选值"></select><button>清除</button><p></p>'
 stage.append(panel)
 const [field,value]=panel.querySelectorAll('select'),demo=panel.querySelector('input')
 const db=()=>demo.checked?fixtures:records, config=()=>demo.checked?demoVisual:visual
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const names={form:'本相',origin:'来历',abilities:'能力',items:'武器法宝',place:'地点',episodes:'回目',relations:'相关角色',ending:'结局',destination:'归属'}
 for(let k of ['form','origin','abilities'])field.add(new Option(names[k],k))
 function update(){key='';refresh()}
 function options(){
  value.replaceChildren(new Option('全部',''),new Option('查看待核','?'))
  const keys=new Set(Object.keys(config()[field.value]))
  for(const r of Object.values(db()))facts(r,field.value).values.forEach(v=>keys.add(v))
  keys.forEach(v=>value.add(new Option(v,v)))
  update()
 }
 field.onchange=demo.onchange=options
 value.onchange=update
 panel.querySelector('button').onclick=()=>{value.value='';update()}
 panel.onwheel=e=>e.stopPropagation()
 panel.ontouchstart=panel.ontouchmove=e=>e.stopPropagation()
 options()
 function state(id){
  if(!value.value)return ''
  return classify(db()[id],field.value,value.value)
 }
 function style(id){return visual.states[state(id)]||['','','',1]}
 function badge(k,v){
  return '<span class="chip">'+glyph(k,v)+' '+esc(v)+'</span>'
 }
 function glyph(k,v){
  const m=config()[k]?.[v]
  if(!m)return ''
  if(k==='abilities'&&!demo.checked)return '<svg viewBox="0 0 512 512"><image width="512" height="512" href="'+artPath('icons','ability'+Object.keys(visual.abilities).indexOf(v))+'"/></svg>'
  if(k==='origin')return '<i style="background:'+m.color+'">'+m.badge+'</i>'
  if(m==='⬟')return '<svg viewBox="0 0 24 24"><path style="fill:currentColor" d="M12 2L22 10L18 22H6L2 10Z"/></svg>'
  return m
 }
 function rows(r){
  const unknown='<span class="pending">? 待核</span>'
  const chips=k=>{
   const f=facts(r,k)
   return f.values.map(v=>badge(k,v)).join(' ')|| (f.complete?'无':unknown)
  }
  const block=(title,body)=>'<p><b>'+title+'</b>'+body+'</p>'
  const refs=(r.sources||[]).map(a=>typeof a==='string'?esc(a):'<p><a target="_blank" rel="noopener" href="'+esc(a.url)+'">第'+a.episode+'回 ↗</a> · '+esc(a.fields)+'<br>'+esc(a.event)+'</p>').join('')
  const links=(r.relations||[]).map(a=>'<span class="link" style="text-decoration-style:'+(config().relations[a.type]||'solid')+'">'+esc(a.type+' · '+(db()[a.target]?.name||a.name||a.target))+'</span>').join('　')
  const member=!r.chapter
  return (r.identity?'<p>'+esc(r.identity)+'</p>':'')+
   '<p>本相 '+chips('form')+'　来历 '+chips('origin')+'</p>'+
   block('代表能力',chips('abilities'))+
   (r.members?'<span class="note">整组汇总，不代表每位成员都会。</span>':'')+
   block('武器法宝',esc(r.itemNote||r.items?.join('、')||'')||unknown)+
   (member?'':block('相遇地点',(r.place?esc(r.place)+(r.verified.place?'':'（待核）'):unknown)+' · '+(r.episodes?'第'+r.episodes.join('、')+'回': '回目待核'))+
    block('相关角色',links||unknown)+block('故事结局',r.ending?esc(r.ending)+'。'+esc(r.destination||'归属待核')+(r.verified.destination?'':'（限本回）'):unknown))+
   '<details><summary>原文出处</summary>'+(refs||unknown)+'</details>'
 }
 function dossier(r){
  file.classList.add('datafile')
  const pic=artPath('cast',r.id+'_full')
  file.querySelector('img').src=pic
  if(r.id==='horns'&&pic===r.portrait){
   const pair=theatre.pair()
   if(pair){const copy=document.createElement('canvas');copy.width=pair.width;copy.height=pair.height;copy.getContext('2d').drawImage(pair,0,0);file.querySelector('img').replaceWith(copy)}
  }
  file.querySelector('section').innerHTML=(demo.checked?'测试模式 · 非原著资料':'正式资料 · 妖怪档案')+'<h2>'+esc(r.name)+'</h2>'+visual.repeat(r.count)+(r.count!=null&&!r.verified.count?'（待核）':'')+
  rows(r)+'<p class="note">本相与来历为设计标签。能力、法宝、关系仅列代表项，其余待核。</p>'+(r.members||[]).map(m=>'<details><summary>'+esc(m.name)+' · 成员资料</summary>'+rows(m)+'</details>').join('')
  file.scrollTop=0
 }
 function tally(list){
  const unknown=list.filter(g=>value.value?state(g.id)==='unknown':!facts(db()[g.id],field.value).complete).length
  const hits=list.filter(g=>state(g.id)==='yes').length
  return (value.value&&value.value!=='?'?'✓ '+hits+'/'+list.length:list.length+' 组')+' · 待核 '+unknown
 }
 function renderUI(c){
  stage.classList.toggle('overview',!mode&&!level)
  panel.hidden=!!mode||level===2
  file.classList.remove('datafile')
  if(mode)return
  if(level===2){dossier(db()[selected.id]);return}
  const f=field.value
  panel.querySelector('summary').textContent=(demo.checked?'测试 · 非原著｜':'正式｜')+names[f]+' · '+(value.value==='?'?'查看待核':value.value||'全部')+'｜'+tally(level?c.groups:chapters.flatMap(a=>a.groups))
  panel.querySelector('p').innerHTML='每格 1 组　✓ 匹配　− 不匹配　? 待核<br>'+Object.keys(config()[f]).map(v=>badge(f,v)).join('　')+'　＋ 多值 · 分类为设计标签'
  if(!level){
   chapters.forEach((a,j)=>{
    const icons=a.groups.map(g=>{
     const [symbol,label,color]=style(g.id),data=facts(db()[g.id],f)
     const v=data.values.includes(value.value)?value.value:data.values[0]
     const icon=!v?(data.complete?'∅':'?'):data.values.length>1&&!symbol?'＋':glyph(f,v)||'●'
     return '<span class="unit" title="'+esc(g.name+' '+label+' '+data.values.join('、'))+'" style="color:'+(color||(!v?'#656973':'#184f48'))+'">'+icon+(symbol&&icon!=='?'?'<sup>'+symbol+'</sup>':'')+'</span>'
    }).join('')
    marks.children[j].innerHTML='<strong>'+a.title+'<sub>'+icons+'</sub><sub>'+tally(a.groups)+'</sub></strong>'
   })
  }else{
   const list=cast.hidden?marks:cast
   Array.from(list.children).forEach((b,j)=>{
    const id=b.dataset.role||c.groups[j].id,[s,label,color,opacity]=style(id)
    if(cast.hidden)b.querySelector('strong').textContent=s+' '+db()[id].name
    else b.prepend(s)
    const vals=facts(db()[id],f).values
    const host=cast.hidden?b.querySelector('strong'):b
    if(vals.length)host.insertAdjacentHTML('afterbegin','<span class="tiny">'+glyph(f,vals.includes(value.value)?value.value:vals[0])+'</span>')
    b.style.opacity=opacity;b.title=label||names[f]+' · '+(facts(db()[id],f).complete?'已核':'待核')
    if(s)b.style.borderBottom='3px solid '+color
   })
  }
 }
 return {renderUI,style,glyph,badge,field,value,demo,options,update,state}
})()






