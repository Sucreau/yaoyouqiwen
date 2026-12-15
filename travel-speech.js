function travelSlide(value){
 const before=target;
 go(value);
 if(mode||level!==1||!document.body.classList.contains('kids'))return;
 const edge=value<=0 && value<before?'front':value>=4 && value>before?'end':'';
 if(!edge){
   if(target>0&&target<4&&['front','end'].includes(tip.dataset.guide))tip.hidden=true;
   return;
 }
 if(!tip.hidden&&tip.dataset.guide===edge)return;
 seen.delete(edge);
 guide(edge,edge==='front'?'再往前滑也没有啦！':'再往后滑也没有啦！');
}

const travelSpeech=(()=>{
 const bubble=node('div',stage,'travelSpeech'),name=node('strong',bubble,''),words=node('span',bubble,'');
 bubble.hidden=true;
 const lines=new Map();
 for(const chapter of chapters)for(const group of chapter.groups){
   const ids=[group.id,...YW2.subjects[group.id].members];
   lines.set(group.id,YW_BOOK.supporting['台词'].filter(q=>ids.includes(q['主体ID'])&&
     ['个人','合说','群体'].includes(q['归属'])&&q['原文节选']));
 }
 let chapter=-1,active=null,last=null,second=false,alarm;
 const pick=list=>list[Math.floor(Math.random()*list.length)];
 function schedule(ms,fn){
   clearTimeout(alarm);
   alarm=setTimeout(fn,ms);
 }
 function available(){
   return theatre.rects().filter(({o,x,w,y,h})=>o.role&&chapters[chapter].groups.some(g=>g.id===o.role)
     &&lines.get(o.role).length&&x+w*.7>0&&x+w*.3<W&&y+h*.35>0&&y+h*.25<H*.85);
 }
 function stop(){
   bubble.hidden=true;active=null;
   if(second){second=false;schedule(550,()=>speak(true))}
   else schedule(3200+Math.random()*2800,speak);
 }
 function speak(follow=false){
   if(chapter<0)return;
   const candidates=available().flatMap(r=>lines.get(r.o.role).map(q=>({role:r.o.role,q})));
   const others=candidates.filter(item=>item.q!==last);
   if(!candidates.length||follow&&!others.length){schedule(2000,speak);return}
   active=pick(others.length?others:candidates);
   last=active.q;
   second=!follow&&candidates.length>1&&Math.random()<.5;
   name.textContent=last['说话人'];
   words.textContent=last['原文节选'];
   bubble.hidden=false;
   schedule(3000,stop);
   refresh();
 }
 function update(i){
   const next=!mode&&level===1&&document.body.classList.contains('kids')&&!document.hidden?i:-1;
   if(chapter!==next){
     clearTimeout(alarm);chapter=next;second=false;active=null;bubble.hidden=true;
     if(next>=0)schedule(1600,speak);
   }
   if(!active)return;
   const r=available().find(r=>r.o.role===active.role);
   if(!r){second=false;stop();return}
   const x=r.x+r.w*.5,y=r.y+r.h*.1;
   const w=bubble.offsetWidth,h=bubble.offsetHeight;
   const left=Math.max(10,Math.min(W-w-10,x-w/2));
   let ceiling=y;
   for(const other of available()){
     const center=other.x+other.w/2;
     if(center>left-24&&center<left+w+24&&other.y>0)ceiling=Math.min(ceiling,other.y);
   }
   const top=Math.max(Math.min(110,H*.21),ceiling-h-12);
   bubble.style.transform='translate('+Math.round(left)+'px,'+Math.round(top)+'px)';
   bubble.style.setProperty('--tail',Math.max(20,Math.min(w-24,x-left))+'px');
 }
 return {update};
})();

