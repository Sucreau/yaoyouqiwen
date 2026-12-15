const sealArt=(()=>{
 const cream='#ffedca',ink='#254e42',rust='#ab5632'
 const path=(d,c=cream)=>'<path d="'+d+'" fill="'+c+'"/>',G=(s,t)=>'<g transform="'+t+'">'+s+'</g>',C=(r,c)=>'<circle r="'+r+'" fill="'+c+'"/>'
 const pair=s=>s+G(s,'scale(-1 1)')
 const curl=path('M0 0C10 0 8 -17 23 -16C35 -15 31 -2 23 -5Q29 -10 22 -11C14 -11 16 5 0 5Z')
 const bud=path('M0 0Q-11 -9 0 -25Q11 -9 0 0Z')
 const tile=path('M0 -6L5 0 0 6 -5 0Z',rust)
 const radial=(s,n)=>Array.from({length:n},(_,i)=>G(s,'rotate('+i*360/n+')')).join('')
 const ribs=pair(path('M3 -11Q16 -1 23 -16Q23 4 5 -5ZM4 0Q19 10 27 -4Q26 16 5 7ZM4 11Q18 21 26 9Q24 28 5 18Z'))+path('M0 -18C-6 -24 -11 -16 -5 -12L-3 17Q-11 27 -1 26Q9 29 4 18L3 -11Q12 -20 4 -21Z')+G(tile,'translate(0,6) scale(.65)')
 const cloud=pair(G(curl,'translate(0,3)'))+G(bud,'scale(.6)')
 const wave=path('M-28 10Q-16 8 -10 -6Q-1 -24 12 -14Q18 -8 9 -6Q13 -14 4 -12Q-4 -9 -2 1Q5 13 28 3Q10 25 -6 9Q-13 0 -19 10Z')
 const mountain=path('M-29 17L-9 -7 -4 1 7 -20 29 17 10 0 7 -7 -3 12 -9 5Z')
 const knot='<g fill="none" stroke="'+cream+'" stroke-width="4" stroke-linejoin="round"><path d="M0 -23L15 -8 0 7 -15 -8ZM0 -7L15 8 0 23 -15 8Z"/></g>'
 const mirror=C(18,cream)+C(14,ink)+path('M-11 6L6 -12 11 -8 -6 12Z')
 const flame=path('M-18 18Q-29 2 -10 -10Q-12 0 -5 0Q4 -4 -1 -25Q23 -13 15 3Q24 -1 23 -8Q32 14 12 22Q20 8 9 3Q9 15 -3 14Q-9 10 -7 6Q-17 13 -9 23Z')
 const motifs={尸骨:ribs,动物:pair(path('M3 13Q-1 -4 10 -12Q19 -16 22 -8Q15 -9 13 -1Q24 -6 26 -1Q23 9 12 8L8 17Z')),植物:radial(bud,3),仙灵身份:cloud,其他:path('M-16 -16H16V16H-16Z')+tile,天界:radial(bud,5),佛门:pair(G(bud,'rotate(48)'))+bud,凡间:mountain,特殊来历:knot,变化:wave+G(tile,'translate(19,-16)'),脱身:G(wave,'translate(-6,-6) scale(.73)')+G(wave,'translate(7,8) scale(.65)'),飞行:pair(G(curl,'rotate(-32)')),火术:flame,水术:G(wave,'translate(0,-4)')+G(wave,'translate(0,10) scale(.68)'),毒术:radial(G(curl,'rotate(-35)'),3),法宝御使:path('M-6 -20H5Q1 -17 3 -13C17 -7 6 0 6 0C30 15 8 29 -6 23Q-28 16 -8 1Q-21 -9 -6 -14Z')+tile,武艺:pair(path('M-1 18L4 11 -1 7 2 4 6 8 21 -16 26 -21 25 -13 10 11 14 14 11 16 7 14 2 21Z')),移山控物:mountain+G(curl,'translate(-6,-16) scale(.65)')}
 const pt=(a,r)=>[Math.sin(a*Math.PI/180)*r,-Math.cos(a*Math.PI/180)*r].join(' ')
 function wheel(person,sel=-1,v='',design=null){
 const seals=person?['相','术','居','缘']:['相','源','术']
 const names=person?['照妖镜','看本领','看住处','看关系']:['本相','来历','能力'],n=names.length,step=360/n
 let s=C(177,'var(--deep)')+C(173,cream)+C(170,ink)+C(143,cream)+C(140,ink)
 for(let i=0;i<n;i++){
 const a=i*step,b=step/2-.8,on=i===sel
 const wedge=path('M'+pt(-b,138)+'A138 138 0 0 1 '+pt(b,138)+'L'+pt(b,78)+'A78 78 0 0 0 '+pt(-b,78)+'Z',on?rust:person?['#335849','#98583a','#63774d','#476b66'][i]:'var(--deep)')
 const motif=design?design.marks[i]:person?[mirror,wave,mountain,knot][i]:on?motifs[v]||cloud:cloud
 const seal=G(C(16,cream)+C(13.8,on?rust:ink)+'<text class="rimWord" text-anchor="middle" y="7.3">'+seals[i]+'</text>','translate('+pt(a,157)+')')
 s+='<g role="button" class="sector '+(on?'current':'')+'" tabindex="0" aria-label="'+names[i]+'" aria-pressed="'+on+'" data-i="'+i+'">'+G(wedge+pair(G(path('M9 0Q23 -4 25 -19Q29 -8 20 -2Q15 1 9 0Z','#d9a167'),'translate(28,-101) rotate(23)'))+pair(G(curl,'translate(22,-99) rotate(25) scale(1.15)'))+G(motif,'translate(0,-111) rotate('+(-a)+') scale(.93)'),'rotate('+a+')')+seal+'</g>'
 }
 if(design)s+=design.center;else{
 s+=C(78,cream)+C(74,person?'#676c68':'var(--mid)')+radial(G(curl,'translate(0,-63) scale(.49)'),16)+C(60,cream)+C(56,ink)
 s+=person?G(ribs,'translate(0,-4) scale(1.48)')+G(cloud,'translate(0,39) scale(.49)'):radial(G(bud,'translate(0,-9) scale(1.25)'),8)+C(11,rust)+G(tile,'scale(.75)')
 }
 s+=radial(G(tile,'rotate('+step/2+') translate(0,-157)'),n)
 return '<svg class="sealWheel" viewBox="-179 -179 358 358">'+s+'</svg>'
 }
 return {wheel,icon:k=>'<svg class="sealMark" viewBox="-32 -32 64 64">'+(motifs[k]||cloud)+'</svg>'}
})()
function bindWheel(el,fn){for(const g of el.querySelectorAll('.sector')){
 g.onclick=()=>fn(+g.dataset.i)
 g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(+g.dataset.i)}}
}}






