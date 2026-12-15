const palettes=[["#E5F2DE","#77B887","#205747"],["#E2F2FA","#68ADD4","#194E78"],["#FFE8D9","#EB8050","#923922"],["#F0E8F8","#A184BF","#55396F"],["#FFF3BE","#E7B83F","#795009"],["#F4EBDD","#C5AB8B","#584534"]]
const artPath=(folder,name)=>'assets/'+folder+'/'+name+'_v01.webp'
const layer=(i,n)=>artPath('ch0'+(i+1),'ch0'+(i+1)+'_'+n)
const scenery=chapters.map((c,i)=>Object.fromEntries(['sky','far','hill','pine','rock','stage'].map(n=>[n,load(layer(i,n))])))
world.forest=world.forest.filter(o=>!o.background&&!o.id.startsWith('ridge'))
for(const o of world.forest){
 if(o.id.endsWith('-stage'))o.height=.095
 if(o.id.endsWith('-rock')){o.height=.085;o.x=Math.sign(o.x)*.30}
 if(o.id.endsWith('-hill'))o.height=.49
 if(o.role)o.src=artPath('cast',o.role+'_full')
 else if(o.src)o.src=layer(0,o.id.split('-').at(-1))
}
function theme(i){
 document.body.classList.toggle('painted',mode===0)
 if(mode)return
 const p=palettes[level===0?5:i]
 ;['light','mid','deep'].forEach((k,j)=>stage.style.setProperty('--'+k,p[j]))
 for(let n of ['sky','far','stage'])stage.style.setProperty('--'+n,'url("'+layer(i,n)+'")')
}
function backdrop(z){
 for(let i=0;i<5;i++){
  const d=pos-i
  if(d<-.61||d>.61)continue
  ctx.save();ctx.globalAlpha=clamp((d+.61)/.22)
  const a=scenery[i],s=1.06+d*.08
  draw(a.sky,.5,.5+s/2,Math.max(1,H*1.4/W)*s,s)
  draw(a.far,.5,.51+s*(1+.09*d)/2,Math.max(1,H/W)*s*(1+.09*d),s*(1+.09*d))
  if(i)for(let j=3;j>=-2;j--){
   const k=z/(1+1.5*(j*.34-d))
   if(k<=0||k>2.7)continue
   for(const side of [-1,1]){
    const im=j%2?a.pine:a.rock
    const h=k*(j%2?.55:.19)
    draw(im,.5+side*k*.5,.5+k*.42,h*H/W*(im.width/im.height||1),h,clamp((k-.33)*4),-side)
   }
  }
  ctx.restore()
 }
}
const locations={"bone":["白虎岭"],"robe":["波月洞"],"horns":["莲花洞"],"fire":["火云洞"],"sages":["三清观"],"linggan":["水鼋之第"],"si":["金兜洞"],"scorpion":["琵琶洞"],"macaque":["水帘洞"],"bull-fan":["火焰山","摩云洞","芭蕉洞"],"nine-head":["碧波潭龙宫"],"thorns":["荆棘岭"],"brow":["小雷音寺"],"web":["盘丝洞","黄花观"],"shituo":["狮驼洞","狮驼国"],"mouse":["无底洞"],"jiuling":["九曲盘桓洞","虎口洞"],"rabbit":["月宫","天竺国王宫"]}
const locationKeys={web:['web-01','web-08'],jiuling:['jiuling-01','jiuling-02'],rabbit:['rabbit','palace'],shituo:['shituo','shituo-03'],'bull-fan':['bull-fan','bull-fan-01','bull-fan-02']}
function paintPlaces(pane,r){
 const strip=node('div',pane,'places')
 for(let [i,n] of (locationKeys[r.id]||[r.id]).entries()){
  const pic=node('figure',strip,'')
  const img=node('img',pic,'');img.src=artPath('places',n)
  const activity=['bone','sages','macaque','bull-fan','thorns','palace'].includes(n)
  node('figcaption',pic,'',(activity?'活动处':'住处')+' · '+locations[r.id][i])
 }
}
function paintMirror(glass,r){
 if(r.id==='fire')return
 glass.replaceChildren()
 const partial=r.id==='bull-fan'
 const img=node('img',glass,'')
 img.src=artPath('forms',partial?'bull-fan-01':r.id)
 if(partial){img.style.width='60%';img.style.left='5%';node('span',glass,'unresolved','?')}
}

