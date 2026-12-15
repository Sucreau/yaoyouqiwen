// x、y 为相对消失点的屏宽、屏高比例。height 是节点处的屏高比例。
const world={
 forest:[
 ...[['bone',-.18,.025],['robe',.19,.15],['horns',-.19,.28],['fire',.18,.41]].flatMap(([role,x,z])=>[
 {id:role,role,x,z,y:.31,height:.38,interactive:true,idle:'breath',paint:'puppet'},
 {id:role+'-hill',src:'art/l0.webp',x:Math.sign(x)*.39,z:z+.035,y:.36,height:.68,flip:x>0},
 {id:role+'-pine',src:'art/l5.webp',x:-Math.sign(x)*.37,z:z+.055,y:.39,height:.52,flip:x<0},
 {id:role+'-rock',paint:'rock',x:Math.sign(x)*.245,z:z-.022,y:.32,height:.14}
 ]),
 {id:'mist',paint:'mist',idle:'drift',x:0,z:.49,y:.06,height:.09,opacity:.75},
 {id:'sky',src:'art/sky.webp',x:0,y:.5,z:12,height:1,background:true}
 ]}


Object.assign(world.forest.find(o=>o.id==='bone'),{src:'art/bone.png',scale:1.16})


const sceneArt=name=>'art/v06/'+name+'.webp'
for(const o of [...world.forest]){
 if(o.role){
  if(o.id!=='bone')o.src=sceneArt(o.id)
  world.forest.push({id:o.id+'-stage',src:sceneArt('stage'),x:o.x,z:o.z+.0001,y:o.y,height:.14,anchor:[.5,.22]})
 }
 if(o.background)o.src=sceneArt('sky')
 if(o.id.endsWith('-hill'))Object.assign(o,{src:sceneArt('hill'),x:Math.sign(o.x)*.49,height:.57})
 if(o.id.endsWith('-pine'))Object.assign(o,{src:sceneArt('pine'),x:Math.sign(o.x)*.51,height:.62})
 if(o.id.endsWith('-rock'))Object.assign(o,{src:sceneArt('rock'),height:.16})
}
for(const side of [-1,1])world.forest.push({id:'ridge'+side,src:sceneArt('ridge'),x:side*1.08,y:.44,z:.81,height:1.82,flip:side>0,opacity:.55})

