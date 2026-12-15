const theatre=(()=>{
 const groups=new Map(chapters.flatMap(c=>c.groups).map(g=>[g.id,g]))
 const objects=world.forest.map(o=>({anchor:[.5,1],scale:1,opacity:1,interactive:false,...o}))
   .sort((a,b)=>b.z-a.z||a.id.localeCompare(b.id))
 const cache=new Map(), reduced=matchMedia('(prefers-reduced-motion: reduce)')
 reduced.onchange=refresh
 let hits=[]
 function sprite(o){
  const key=o.src||o.id
  if(cache.has(key))return cache.get(key)
  if(o.src){const img=load(o.src);cache.set(key,img);return img}
  const c=document.createElement('canvas'),g=groups.get(o.role)
  c.width=g?260:600;c.height=g?380:160
  const p=c.getContext('2d')
  function shape(path,color,line='#344641',width=6){
   const a=new Path2D(path);p.fillStyle=color;p.fill(a);p.lineWidth=width;p.lineJoin='round';p.strokeStyle=line;p.stroke(a)
  }
  if(g){
   const head=sprite({src:g.image})
   if(!head.naturalWidth)return null
   shape('M85 291h90v55q54 28 10 30h-45l-10-48-10 48H68q-32-6 17-30Z','#344641','#ffedc7')
   shape('M84 172L15 269l40 28 31-46-29 68Q130 349 203 319l-29-68 31 46 40-28-69-97Z',g.coat,'#fff1cd',10)
   shape('M78 185l58 64 44-64-50 37Z','#fff2ce')
   shape('M84 246h92v19H84Z','#eab657')
   shape('M135 254l23 53-18-5-12-41Z','#fdda81')
   p.beginPath();p.roundRect(24,8,212,191,75);p.strokeStyle='#fff1cd';p.lineWidth=13;p.stroke();p.clip();p.drawImage(head,24,8,212,191)
  }else if(o.paint==='rock'){
   shape('M8 151L71 83 155 70 206 26 310 6 413 61 472 59 589 147Z','#385e59')
   shape('M14 145L73 84 158 72 209 26 312 7 411 61 328 48 283 76 232 62 182 108 108 101Z','#92ae76')
   shape('M316 58l-56 82 82-29 73 16Z','#527e71')
  }else shape('M5 111Q140 100 205 64T350 67Q410 90 596 60Q450 119 300 94T5 111','#fff7dc','#fff7dc')
  if(o.role==='horns'){
   const pair=document.createElement('canvas');pair.width=410;pair.height=380
   const q=pair.getContext('2d')
   q.drawImage(c,0,0);q.translate(410,0);q.scale(-1,1);q.filter='grayscale(1)';q.drawImage(c,0,0)
   cache.set(key,pair);return pair
  }
  cache.set(key,c);return c
 }
 function project(o,im,time){
  const d=o.z-pos,k=(.78+.22*Math.min(zoom,1))/(1+7*d)
  if(k<=0||k>3)return
  const focus=o.role&&selected.id===o.role?clamp(zoom-1):0
  const wave=reduced.matches?0:Math.sin(time*(o.idle==='drift'?.00035:.002)+o.z*10)
  const unit=Math.min(H,W*1.18)
  let h=unit*o.height*k*o.scale*(1+.42*focus)*(1+(o.idle==='breath'?.014*wave:0))
  let x=W*(.5+k*(o.x+(o.idle==='drift'?.12*wave:0))),y=H*(.46+k*o.y)
  if(o.background){h=Math.max(H,W*im.height/im.width)*o.scale*o.height*(1+pos*.08);x=W*(.5+o.x);y=H*o.y+h/2}
  let w=h*im.width/im.height
  return {o,k,w,h,x:x-w*o.anchor[0],y:y-h*o.anchor[1]}
 }
 function paint(weight){
  hits=[]
  
  for(const o of objects){
   if(o.role&&level===2&&document.body.classList.contains('kids'))continue
   const im=sprite(o)
   if(!im?.width||o.z-pos>1.6)continue
   const r=project(o,im,performance.now())
   if(!r)continue
   const {k,w,h,x,y}=r
   // Let the incoming scenery and cast emerge across the chapter boundary in either direction.
   const t=o.ch && level===1 ? clamp((pos-(o.ch-.68))/.25) : 1
   const approach=.18+.82*t*t*(3-2*t)
   const alpha=weight*o.opacity*clamp((3-k)*2)*approach*(o.role?clamp(zoom):1)
   if(alpha<=0)continue
   const [symbol,,color,opacity]=o.role&&level===1?observe.style(o.role):['','','',1]
   ctx.save();ctx.globalAlpha=alpha*opacity
   ctx.save();ctx.translate(o.flip?x+w:x,y);ctx.scale(o.flip?-1:1,1);if(o.role){
    ctx.shadowColor='#fff4cf';ctx.shadowBlur=Math.min(12,w*.045);if(opacity===1&&document.body.classList.contains("kids")){ctx.shadowBlur=6;ctx.globalAlpha*=approach;ctx.drawImage(im,0,0,w,h);ctx.globalAlpha=alpha*opacity}
   }
   ctx.drawImage(im,0,0,w,h);ctx.restore()
   if(alpha>.08 && (o.role || !o.ch || pos>=o.ch-.5))hits.push(r)
   if(o.role){
    let a=clamp((k-.53)*6)*clamp(2-zoom),g=groups.get(o.role)
    ;(()=>{ctx.save();ctx.globalAlpha=alpha*opacity*a
    let fs=Math.min(22,w/(g.name.length+2))
    ctx.fillStyle=color||palettes[0][2]
    const labelW=fs*(g.name.length+1.5+symbol.length)
    const center=x+w/2-Math.sign(o.x)*Math.min(.15*w,Math.max(0,(w-labelW)/2))
    ctx.beginPath();ctx.roundRect(center-labelW/2,y+h*.81,labelW,fs*1.55,fs);ctx.fill()
    ctx.strokeStyle='#ffe1a0';ctx.lineWidth=2;ctx.stroke()
    ctx.fillStyle='#fff6db';ctx.font='bold '+fs+'px Han';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(symbol+g.name,center,y+h*.81+fs*.78)
    if(a>.15)r.label=[center-labelW/2,y+h*.81,labelW,fs*1.55]
    ctx.restore()})()
   }
   ctx.restore()
  }
  
  if(!reduced.matches&&level===1&&!document.hidden)refresh()
 }
 function pick(x,y){
  if(mode||level!==1)return
  for(let i=hits.length-1;i>=0;i--){
   const box=hits[i].label;if(box&&x>=box[0]&&x<=box[0]+box[2]&&y>=box[1]&&y<=box[1]+box[3])return groups.get(hits[i].o.role)
   let r=hits[i],u=(x-r.x)/r.w,v=(y-r.y)/r.h
   if(u<0||u>=1||v<0||v>=1)continue
   const bits=westMasks[r.o.src]||masks[r.o.src]
   const ix=(r.o.flip?191-Math.floor(u*192):Math.floor(u*192))+192*Math.floor(v*192)
   if(!bits||!(bits.charCodeAt(ix>>3)&(1<<(ix%8))))continue
   if(r.o.interactive)return groups.get(r.o.role)
   return
  }
 }
 scene.onclick=e=>{const g=pick(e.offsetX,e.offsetY);if(g)range(2,g)}
 scene.onpointermove=e=>scene.style.cursor=pick(e.offsetX,e.offsetY)?'pointer':'default'
 document.addEventListener('visibilitychange',refresh)
 return {pair:()=>sprite(objects.find(o=>o.role==='horns')),paint,pick,reduced,rects:()=>hits}
})()


















