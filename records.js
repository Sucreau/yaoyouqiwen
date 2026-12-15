// Explicit name -> stable key and legacy portrait. B/C keep their legacy view.
const identities={
 白骨精:['bone',0],黄袍怪:['robe',1],金角银角:['horns',2],红孩儿:['fire',3],
 虎鹿羊三大仙:['sages',4],灵感大王:['linggan',5],独角兕大王:['si',6],蝎子精:['scorpion',7],六耳猕猴:['macaque',8],
 牛魔王与铁扇公主:['bull-fan',9],九头虫:['nine-head',10],荆棘岭群妖:['thorns',11],黄眉大王:['brow',12],
 蜘蛛精与百眼魔君:['web',13],狮驼岭三魔:['shituo',14],金鼻白毛老鼠精:['mouse',15],
 九灵元圣与狮妖群体:['jiuling',16],玉兔精:['rabbit',17]
}
function subject(id,name){
 return {id,name,episodes:null,place:null,form:null,origin:null,abilities:null,items:null,
 ending:null,destination:null,relations:null,sources:null,verified:{},figure:null}
}
const records=Object.create(null)
chapters.forEach((c,i)=>{
 c.id=['forest','water','flame','ridge','west'][i]
 c.groups.forEach(g=>{
  const [id,n]=identities[g.name]
  g.id=id;g.image='art/m'+n+'.webp'
  records[id]={...subject(id,g.name),chapter:c.id,portrait:g.image,place:g.place,members:null,count:null}
 })
 c.core=c.groups.findIndex(g=>g.id===['bone','linggan','bull-fan','web','rabbit'][i])
})
Object.assign(records.horns,{count:2,members:[subject('gold','金角'),subject('silver','银角')]})

