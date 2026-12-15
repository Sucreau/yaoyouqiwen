const ctx=scene.getContext('2d'), clamp=(v,max=1)=>Math.max(0,Math.min(max,v))
let pos=0,target=0,mode=0,level=1,zoom=1,back=1,selected=null,key='',W,H,mobile,frame
function refresh(){if(!frame)frame=requestAnimationFrame(render)}
function load(src){let im=new Image;im.onload=refresh;im.src=src;return im}
const sky=load('art/sky.webp'),lands=chapters.map(c=>load(c.art)),pine=load('art/l5.webp')
chapters.forEach(c=>c.groups.forEach(g=>load(g.image)))
function button(parent,html,fn){let b=document.createElement('button');b.innerHTML=html;b.onclick=()=>{fn();refresh()};parent.append(b);return b}
let prior=null
function go(v){if(!mode&&level===2)return;target=clamp(v,4);refresh()}
function range(v,g){if(v===2&&level!==2){back=level;prior=selected;go(pos)}else if(!mode&&level===2&&v!==2)selected=prior;level=v;selected=g||selected;refresh()}
;['层叠纸雕剧场','透视道路','悬浮地貌岛屿'].forEach((s,i)=>button(modes,'<b>'+'ABC'[i]+'</b>'+s,()=>{mode=i;if(!i&&level===2)target=pos}))
;['远观','中观','近观'].forEach((s,i)=>button(levels,'<span>'+['◎','◉','⊕'][i]+' </span>'+s,()=>range(i)))
chapters.forEach((c,i)=>button(stops,'<span>'+c.label+' · </span>'+c.title,()=>go(i)).style.left=i*25+'%')
reset.onclick=()=>{range(1);selected=null;go(0)}
slider.oninput=()=>go(+slider.value)
prev.onclick=()=>go(Math.ceil(target)-1)
next.onclick=()=>go(Math.floor(target)+1)
stage.onwheel=e=>{if(e.ctrlKey||file.contains(e.target))return;e.preventDefault();travelSlide(target+Math.max(-.35,Math.min(.35,e.deltaY*(e.deltaMode?24:1)/(!mode&&target<=.56?3500:850))))}
let touch
stage.ontouchstart=e=>touch=file.contains(e.target)?null:e.touches[0].clientY
stage.addEventListener('touchmove',e=>{if(touch==null||e.touches.length!==1)return;e.preventDefault();let y=e.touches[0].clientY;travelSlide(target+(touch-y)/(!mode&&target<=.56?1700:430));touch=y},{passive:false})
document.onkeydown=e=>{if(e.key==='Escape'&&level===2)range(back)}
function ui(i,c){
 if(level!==2&&!c.groups.includes(selected)||!selected)selected=c.groups[c.core]
 let k=[i,mode,level,selected.name].join()
 if(k===key)return
 key=k;theme(i)
 ;[[modes,mode],[levels,level],[stops,i]].forEach(([el,n])=>Array.from(el.children).forEach((b,j)=>{b.className=j===n?(el===stops?'active':'on'):'';b.setAttribute('aria-pressed',j===n)}))
 stage.style.setProperty('--accent',c.color)
 caption.innerHTML='<em>'+c.label+'</em><h1>'+c.title+'</h1>'+[18,c.groups.length,1][level]+' 组妖怪　|　'+(level===0?'全程五章':c.terrain)
 hint.textContent=['滚轮或上下滑动行进　·　点章节进入中观','滚轮或上下滑动行进　·　点头像查看档案','点击 × 或按 Esc 返回'][level]
 marks.replaceChildren();file.hidden=level!==2
 if(!level)chapters.forEach((a,j)=>button(marks,'<strong>'+a.title+'<sub>'+encoding.repeat(a.groups.length)+' '+a.groups.length+' 组</sub></strong>',()=>{range(1);go(j)}).className=i===j?'core':'')
 const forest=!mode
 cast.hidden=!forest||level!==1
 stage.classList.toggle('forest',forest)
 if(!cast.hidden){
 cast.replaceChildren()
 world.forest.filter(o=>c.groups.some(g=>g.id===o.role)).sort((a,b)=>a.z-b.z).forEach(o=>{
 const g=c.groups.find(g=>g.id===o.role)
 button(cast,(g.id==='bone'?'◆ ':'')+g.name,()=>range(2,g)).dataset.role=g.id
 })
 hint.textContent='上下滑动或滚轮行进 · 点纸偶或下方名字'
 }
 if(level===1&&!forest)c.groups.forEach((g,j)=>{
 let b=button(marks,'<img alt="" src="'+g.image+'">'+(j===c.core?'<i>核心</i>':'')+'<strong>'+(encoding.forms[g.form]||encoding.symbols[j])+' '+g.name+encoding.repeat(g.members)+g.abilities.map(a=>encoding.abilities[a]||'').join('')+'</strong>',()=>range(2,g))
 b.title='原形：'+(g.form||'待补充（临时符号）');b.style.setProperty('--accent',encoding.origins[g.origin]||c.color);if(j===c.core)b.className='core'
 })
 if(level===2){
 file.classList.toggle("left",forest&&world.forest.find(o=>o.role===selected.id).x>0)
 let g=selected,values=[g.form,g.origin,g.place,g.abilities.join('、'),g.items.join('、'),g.relations.map(r=>r.name).join('、')]
 file.innerHTML='<button aria-label="关闭档案">×</button><img alt="角色示意" src="'+g.image+'"><section>妖怪档案 · 示意形象<h2>'+g.name+'</h2>'+['原形','来历','活动地点','代表能力','法宝或武器','相关角色'].map((s,j)=>'<div><b>'+s+'</b>'+(values[j]||'待补充')+'</div>').join('')+'</section>'
 file.firstChild.onclick=()=>range(back)
 }
 observe.renderUI(c); childrenUI(c)
 if(!mode&&i&&level===1)Array.from(marks.children,(b,j)=>b.querySelector('img').src=artPath('cast',c.groups[j].id+'_full'))
}
function draw(im,x,y,w,h,alpha=1,flip=1){
 if(!im.naturalWidth||alpha<=0)return
 ctx.save();ctx.globalAlpha*=clamp(alpha);ctx.translate(x*W,y*H);ctx.scale(flip,1);ctx.drawImage(im,-w*W/2,-h*H,w*W,h*H);ctx.restore()
}
function fill(color){ctx.fillStyle=color;ctx.fillRect(0,0,W,H)}
function layers(z){
 for(let n=14;n>=-2;n--)for(let side of [-1,1]){
 let d=n/3-pos+(side===1?.09:0)
 if(d<-.53||d>1.35)continue
 let s=z/(1+d*1.53),tree=(n+3)%3===2
 let im=tree?pine:lands[clamp(Math.round(n/3),4)]
 draw(im,.5+side*s*(mode?.42:.39),.48+s*(mode?.34:.54),s*(mode?.38:(side<0?.49:.56)),s*(tree?.53:(side<0?.64:.74)),clamp((1.35-d)*2)*clamp((d+.53)*10),-side)
 }
}
function render(){
 frame=null; if(!W)return
 function ease(a,b){if(Math.abs(a-b)<.001)return b;refresh();return a+(b-a)*.113}
 pos=!mode&&theatre.reduced.matches?target:ease(pos,target);zoom=!mode&&theatre.reduced.matches?level:ease(zoom,level)
 if(document.body.classList.contains("kids")) discovery(); let i=Math.round(pos),c=chapters[i],delta=pos-i,z=1+.29*(zoom-1)
 ui(i,c);slider.value=target;percent.textContent=Math.round(pos*25)+'%';stops.style.setProperty('--p',target*25+'%')
 let lock=!mode&&level===2
 slider.disabled=lock;for(const b of stops.children)b.disabled=lock
 prev.disabled=lock||!target;next.disabled=lock||target===4
 let s=1+pos*.025+zoom*.035
 draw(sky,.5,.5+s*.5,Math.max(1,H/W*1.35)*s,s)
 if(mode===1)road(z)
 if(!mode)westBackdrop(z)
 else if(mode===1)layers(z)
 else islands(z)
 if(!mode&&level!==0)theatre.paint(1)
 travelSpeech.update(i)
 if(zoom>1)fill('rgba(14,40,39,'+((!mode&&!i?.22:.5)*(zoom-1))+')')
 Array.from(marks.children).forEach((b,j)=>{
 let sign=j%2?1:-1, row=j>>1
 let [x,y]=level===0?overview(j):mobile?[.5+sign*.232,.78-row*.21-(j%2)*.055]:[.5+sign*([.29,.17,0][row]),.72-row*.225-(j%2)*.07]
 if(level===1){
 if(!mobile&&mode===2)x=.5+(x-.5)*.81
 let scale=1+delta*(mobile?.08:.24)
 x=.5+(x-.5)*scale;y=.44+(y-.44)*scale
 b.style.transform='translate(-50%,-50%) scale('+(mobile?1:scale*(1-row*.09))+')'
 }
 b.style.left=x*100+'%';b.style.top=y*100+'%'
 })
}
function overview(j){return mobile?[j%2?.73:.28,.83-j*.123]:mode===2?[.14+j*.18,.79-j*.075+(j%2?-.12:0)]:[.5+(j%2?1:-1)*(.32-j*.067),.79-j*.135]}
window.addEventListener("load",()=>new ResizeObserver(()=>{W=stage.clientWidth;H=stage.clientHeight;mobile=W<=760;let r=Math.min(devicePixelRatio,1.5);scene.width=W*r;scene.height=H*r;ctx.scale(r,r);refresh()}).observe(stage))

function road(z){
 ctx.save();ctx.scale(W,H)
 ctx.beginPath();ctx.moveTo(.5,.49);ctx.lineTo(.5+.39*z,1);ctx.lineTo(.5-.39*z,1);ctx.closePath()
 let g=ctx.createLinearGradient(0,.49,0,1);g.addColorStop(0,'#fff7da');g.addColorStop(1,'#e3b979')
 ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#ae8054';ctx.lineWidth=.004;ctx.stroke()
 for(let j=0;j<30;j++){
 let t=((j+pos*22)%30/30)**3
 ctx.fillStyle='#b4875559';ctx.fillRect(.5+t*Math.sin(j*7)*.29*z,.49+t*.51,t*.039,t*.005)
 }
 ctx.restore()
}
function islands(z){
 fill('#e7f0e4bb')
 let t=clamp(zoom)
 chapters.map((_,j)=>j).sort((a,b)=>Math.abs(b-pos)-Math.abs(a-pos)).forEach(j=>{
 let d=j-pos,s=z/(1+Math.abs(d)*1.65),[x,y]=overview(j)
 let mix=(a,b)=>a*(1-t)+b*t
 x=mix(x,.5+.4*Math.tanh(d*2))
 y=mix(y-.035,.41+.36*s-.12*d)
 let w=mix((mobile?.41:.235)*(1-j*.06)*(1+.12/(1+Math.abs(d))),s*(mobile?.94:.61))
 let h=Math.min(w*W/H*.64,mix(.31,.57*s))
 ctx.save();ctx.globalAlpha=mix(1,clamp(2.1-Math.abs(d)))
 ctx.beginPath();ctx.moveTo((x-w*.45)*W,y*H)
 for(let [a,b] of [[-.32,.16],[-.18,.18],[-.09,.32],[.1,.23],[.23,.26],[.45,0]])ctx.lineTo((x+w*a)*W,(y+h*b)*H)
 ctx.fillStyle=chapters[j].color;ctx.fill()
 ctx.beginPath();ctx.ellipse(x*W,y*H,w*W*.46,h*H*.124,0,0,7);ctx.fillStyle='#ddc78e';ctx.fill()
 draw(lands[j],x,y+h*.06,w*.94,h)
 ctx.restore()
 })
}










