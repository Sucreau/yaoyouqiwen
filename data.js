const encoding={forms:{},origins:{},abilities:{},relations:{},repeat:n=>'●'.repeat(n||0),symbols:['◇','○','△','□','☆']}
let serial=0
const chapters=[
['山林洞府','山林 · 岩石 · 洞穴','#287568',0,'白骨精 黄袍怪 金角银角 红孩儿'],
['奇国险水','河流 · 城池 · 水下洞府','#287491',1,'虎鹿羊三大仙 灵感大王 独角兕大王 蝎子精 六耳猕猴'],
['烈焰奇境','火焰山 · 湖泊 · 植物 · 寺庙','#b45333',0,'牛魔王与铁扇公主 九头虫 荆棘岭群妖 黄眉大王'],
['群妖险岭','蛛网 · 洞穴 · 道观 · 险峰','#755582',0,'蜘蛛精与百眼魔君 狮驼岭三魔 金鼻白毛老鼠精'],
['西天在望','城郭 · 宫殿 · 远山','#986c22',1,'九灵元圣与狮妖群体 玉兔精']
].map(([title,terrain,color,core,list],i)=>({title,terrain,color,core,label:'第'+'一二三四五'[i]+'章',art:'art/l'+i+'.webp',groups:list.split(' ').map(name=>({name,image:'art/m'+serial+++'.webp',form:null,origin:null,place:null,abilities:[],items:[],relations:[],members:null}))}))

const firstCast={
 白骨精:['bone',0,'白虎岭','#bd6770'],
 黄袍怪:['robe',1,'碗子山波月洞、宝象国相关区域','#cd9231'],
 金角银角:['horns',2,'平顶山莲花洞','#447887'],
 红孩儿:['fire',3,'号山枯松涧火云洞','#cc4932']
}
for(const g of chapters[0].groups){
 const [id,n,place,coat]=firstCast[g.name]
 Object.assign(g,{id,image:'art/m'+n+'.webp',place,coat})
}
chapters[0].core=chapters[0].groups.findIndex(g=>g.id==='bone')

