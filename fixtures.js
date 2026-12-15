// Synthetic overlay. Never mutates records.
const demoVisual={...visual,form:{甲形:'▲',乙形:'◆'},origin:{甲源:{color:'#963522',badge:'壹'},乙源:{color:'#225d85',badge:'贰'}},abilities:{甲能:'☀',乙能:'✦'},relations:{示例:'dashed'}}
const fixtures=structuredClone(records)
function mock(r,i){
 Object.assign(r,{form:i?'乙形':'甲形',origin:i?'乙源':'甲源',abilities:i?['乙能']:['甲能','乙能']})
 Object.assign(r.verified,{form:true,origin:true,abilities:true})
}
Object.values(fixtures).forEach((r,i)=>{if(r.id!=='horns'&&i%4!==3)mock(r,i%2)})
fixtures.horns.members.forEach(mock)
fixtures.horns.verified.count=true
fixtures.horns.members[1].verified.abilities=false
fixtures.horns.relations=[{target:'bone',type:'示例'}]
fixtures.horns.verified.relations=true
