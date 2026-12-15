// Route coordinates share the original forest camera's unit and foot anchor.
const westStops=[
 ['sages',1,.62,-.19],['linggan',1,.83,.2],['si',1,1.04,-.16],['scorpion',1,1.23,.23],['macaque',1,1.40,-.19],
 ['bull-fan',2,1.62,.16],['nine-head',2,1.88,-.21],['thorns',2,2.14,.18],['brow',2,2.4,-.18],
 ['web',3,2.66,.18],['shituo',3,3,-.19],['mouse',3,3.38,.19],
 ['jiuling',4,3.65,-.18],['rabbit',4,4.025,.17]
];
for(const [role,ch,z,x] of westStops){
 const side=Math.sign(x);
 const add=(kind,d,dx,y,height,extra={})=>world.forest.push({id:role+'-'+kind,ch,src:layer(ch,kind),x:dx,z:z+d,y,height,flip:side>0,...extra});
 add('hill',.14,side*.48,.35,.64);
 add('pine',.08,-side*.48,.36,.49);
 add('stage',.001,x,.31,.095,{anchor:[.5,.22]});
 add('rock',-.032,side*.33,.35,.13);
 world.forest.push({id:role,role,ch,z,x,y:.31,height:.40,src:artPath('cast',role+'_full'),interactive:true,idle:'breath'})
}
function westBackdrop(){
 const blend=(offset,span)=>{const q=clamp(pos+offset,4),a=Math.floor(q),b=Math.min(4,a+1),v=clamp((q-a-.5)/span+.5);return [a,b,v*v*(3-2*v)]};
 for(const [kind,offset,span] of [['sky',.02,.72],['far',.16,.72]]){
 const [a,b,t]=blend(offset,span);
 for(const [i,alpha] of [[a,1],[b,t]]){
 if(!alpha)continue;
 const im=scenery[i][kind],d=pos-i,k=(kind==='far'?1.11+.10*d:1.1);
 draw(im,.5+(kind==='far'?.017*d:0),.5+k/2,Math.max(1.06,H/W*(im.width/im.height||1.4))*k,k,alpha)
 }}
 const [a,b,t]=blend(0,.7);
 for(const [j,key] of ['light','mid','deep'].entries()){
 const rgb=i=>palettes[i][j].slice(1).match(/../g).map(v=>parseInt(v,16));
 const A=rgb(level===0?5:a),B=rgb(level===0?5:b);
 stage.style.setProperty('--'+key,'rgb('+A.map((v,n)=>Math.round(v+(B[n]-v)*t)).join(',')+')')
 }
}


