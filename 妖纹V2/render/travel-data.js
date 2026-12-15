const formalViews=YW2.subjects;
const formKeys=['圆','三角','菱','五边','方'];
const formLabels=['动物','植物','尸骨','仙灵身份','其他'];
const originLabels={'天游纹':'天界','莲华纹':'佛门','山川纹':'凡间','玄象纹':'特殊来历'};
const legacyFacts=facts,legacyClassify=classify;
facts=function(r,field){
 const v=formalViews[r.id];
 if(!v||r!==records[r.id])return legacyFacts(r,field);
 const people=v.members.map(id=>formalViews[id]);
 if(field==='abilities')return {values:YW2.abilities.filter((n,i)=>v.slots[i].state==='yes'),complete:v.slots.every(s=>s.state!=='unknown')};
 if(field==='form'||field==='origin'){
 const all=people.map(p=>field==='origin'?originLabels[p.origin]:formLabels[formKeys.findIndex(k=>p.form.startsWith(k))]);
 return {values:[...new Set(all.filter(Boolean))],complete:all.every(Boolean)}
 }
 return legacyFacts(r,field)
};
classify=function(r,field,value){
 if(field==='abilities'&&r===records[r.id]&&YW2.abilities.includes(value))return formalViews[r.id].slots[YW2.abilities.indexOf(value)].state;
 if(r===records[r.id]){const f=facts(r,field);return value==='?'?(f.complete?'no':'unknown'):f.values.includes(value)?'yes':f.complete?'no':'unknown'}
 return legacyClassify(r,field,value)
};
for(const id of YW2.groups){
 const v=formalViews[id],r=records[id],f=YW_BOOK.facts['组总表'][id];
 Object.assign(r,{members:null,count:v.members.length,verified:{count:true},abilities:facts(r,'abilities').values,place:f.place,origin:null,form:null,items:null,ending:f.ending,destination:f.destination,episodes:null,sources:null,relations:null});
}
