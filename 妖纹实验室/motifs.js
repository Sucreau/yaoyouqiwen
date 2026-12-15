/* 本文件只描述可复用的纹样几何。坐标原点位于组件中心。 */
const M = (() => {
 const paper='#f6ecd5', ink='#244d40', red='#ae5236', gold='#b89558', gray='#87867c';
 const path=(d,more='')=>'<path d="'+d+'" fill-rule="evenodd" '+more+'/>';
 const circ=(r,fill,more='')=>'<circle r="'+r+'" fill="'+fill+'" '+more+'/>';
 const group=(body,t='',color='currentColor')=>'<g transform="'+t+'" fill="'+color+'" color="'+color+'">'+body+'</g>';
 const at=(x,y,s,b,rot=0)=>group(b,'translate('+x+' '+y+') rotate('+rot+') scale('+s+')');
 const orbit=(n,r,b,orient=true)=>Array.from({length:n},(_,i)=>group(group(typeof b==='function'?b(i):b,'translate(0 '+(-r)+')'+(orient?'':' rotate('+(-i*360/n)+')')),'rotate('+i*360/n+')')).join('');
 const mirror=b=>b+group(b,'scale(-1 1)');
 const svg=(b,box=100)=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+[-box,-box,box*2,box*2].join(' ')+'">'+b+'</svg>';
 const text=(s,y,size,color=ink)=>'<text text-anchor="middle" y="'+y+'" font-size="'+size+'" fill="'+color+'">'+s+'</text>';
 const cloud=path('M-18 5Q-12 5 -11 -2Q-10 -11 -2 -9Q3 -8 1 -3Q-1 0 -4 -3Q-5 2 -1 3Q5 5 9 -1Q15 -8 19 -4Q16 -4 15 0Q12 10 2 8Q-7 5 -18 5Z');
 const leaf=path('M0 16Q-17 4 -12 -9Q-8 -18 0 -23Q10 -17 13 -7Q16 6 0 16ZM0 8Q6 -4 1 -13Q-3 -3 0 8Z');
 const diamond=path('M0 -19L16 0 0 19 -16 0Z M0 -7L-5 0 0 7 5 0Z');
 const beast=mirror(path('M0 -11Q-7 -18 -16 -15Q-18 -9 -13 -5L-20 -7Q-18 3 -12 6L-15 8Q-7 16 0 18V8Q-7 6 -8 0Q-4 -1 0 2Z'));
 const ribCage=mirror(path('M-2 -17Q-7 -22 -9 -18Q-9 -14 -4 -13L-3 -5Q-16 -4 -20 -15Q-22 -4 -15 0Q-9 3 -3 0V4Q-16 8 -22 -2Q-22 11 -13 10L-3 6V10Q-13 17 -19 11Q-17 23 -9 18L-3 13V17Q-9 22 -5 24Q-2 25 0 22V-17Z'));
 const bone=ribCage+path('M-2.8 -10Q0 -8 2.8 -10L2.1 -8Q0 -7 -2.1 -8Z M-2.5 2Q0 3.4 2.5 2L1.9 3.8H-1.9Z','fill="'+ink+'"');
 const plant=path('M-3 22L-1 0Q-17 4 -20 -12Q-5 -12 1 -3Q-1 -20 8 -24Q14 -8 5 -1Q17 -11 22 -8Q18 6 4 9L3 22Z');
 const abilities=[
 cloud+at(0,4,.72,cloud,180),
 path('M-20 11Q-8 8 -6 -8Q-3 -21 13 -19Q3 -14 4 -4Q4 9 -9 13ZM1 14Q12 7 11 -4Q13 -12 21 -12Q17 -8 18 0Q18 10 1 14Z'),
 mirror(path('M-1 17Q-21 4 -21 -17Q-15 -9 -3 -9L-4 -2L-15 -8L-4 2Z')),
 path('M-15 12Q-25 0 -11 -12Q-12 -4 -6 -6Q2 -12 -1 -24Q10 -19 9 -5L16 -12Q25 2 15 13Q11 19 4 19Q12 10 5 0Q4 7 -2 10Q-7 14 -4 19Z'),
 path('M-22 3Q-15 -12 -6 -9Q0 -8 -1 -4Q-4 0 -7 -4Q-9 4 -1 4Q5 6 12 -3Q17 -10 23 -8Q19 -5 17 1Q11 15 -2 11Q-14 5 -22 9Z'),
 orbit(3,7,path('M0 -15L5 -2Q7 5 0 7Q-6 5 -4 -1Z'))+circ(4,paper),
 at(0,-8,1,circ(7,'currentColor'))+mirror(path('M0 17Q-7 9 -17 8Q-26 7 -19 -4Q-16 2 -8 1Q-2 1 0 7Z')),
 path('M-19 -18L-8 -14 14 12 12 16 -14 -8Z M19 -18L16 -7 -13 17 -16 14 7 -13Z'),
 path('M-21 4L-11 -10 -6 -5 2 -18 19 4Z M-19 10Q0 18 18 9Q7 25 -8 19Z')
 ];
 const habitats=[
 path('M-24 13L-13 -6 -8 0 1 -18 11 -5 15 -9 25 13ZM-3 -6L-9 6 1 0 6 3 1 -9Z'),
 path('M-24 16Q-20 -11 -4 -17Q13 -23 24 16H10Q11 1 3 -3Q-6 -4 -9 16Z'),
 abilities[4], plant,
 path('M-23 14V-11H-16V-5H-9V-11H-2V-5H6V-11H13V-5H18V-11H23V14H6V4Q0 -4 -6 4V14Z'),
 path('M-24 -4Q-8 -6 0 -17Q8 -6 24 -5L18 0H-18ZM-16 3H-11V13H11V3H16V13H20V17H-20V13H-16Z')
 ];
 const knots=[
 mirror(path('M0 14Q-23 8 -18 -6Q-14 -16 -6 -12Q1 -9 0 -1Q-4 -10 -10 -7Q-17 -1 0 8Z')),
 path('M-17 15Q-16 4 -4 0Q11 -5 6 -12Q3 -16 -2 -13Q1 -22 10 -18Q22 -10 8 1L0 7Q-7 10 -7 17Z'),
 mirror(path('M-2 -16Q-18 -4 -16 8Q-14 18 -6 14Q-11 11 -8 4L-1 -4Z')),
 orbit(3,5,at(0,0,.7,cloud)),
 mirror(path('M-19 -16L-3 -4 -10 0 -1 5 -14 14 -10 5 -20 1 -10 -5Z'))
 ];
 const forms=[beast,plant,bone,abilities[6],orbit(4,9,at(0,0,.48,diamond))];
 const bases=[circ(23,'none','stroke="currentColor"'),path('M0 -24L24 18H-24Z','fill="none" stroke="currentColor"'),path('M0 -25L25 0 0 25 -25 0Z','fill="none" stroke="currentColor"'),path('M0 -24L23 -7 15 21H-15L-23 -7Z','fill="none" stroke="currentColor"'),path('M-21 -21H21V21H-21Z','fill="none" stroke="currentColor"')];
 const unknown=circ(17,'none','stroke="currentColor" stroke-width="2" stroke-dasharray="14 6"')+text('?',7,20,gray);
 const base=orbit(4,9,at(0,0,.52,leaf))+diamond;
 const origins=[cloud,leaf,habitats[0],diamond,unknown];
 const originColors=['#356A87','#B18A3C','#597A55','#805B88',gray];
 const relColors=['#AC5546','#B08B42','#63836A','#63859B','#857487'], dashes=['','7 3','3 3','9 3 2 3','2 4'];
 const polar=(r,a)=>[r*Math.sin(a*Math.PI/180),-r*Math.cos(a*Math.PI/180)];
 function band(r,R,a,b){const arc=(rad,angle)=>polar(rad,angle).join(' ');return 'M'+arc(R,a)+'A'+R+' '+R+' 0 '+(b-a>180?1:0)+' 1 '+arc(R,b)+'L'+arc(r,b)+'A'+r+' '+r+' 0 '+(b-a>180?1:0)+' 0 '+arc(r,a)+'Z'}
 function ring(values,expanded=false){
 const distinct=[...new Set(values)], parts=distinct.length===1?distinct:values.length>=5&&!expanded?distinct:values;
 if(values.length>=5&&distinct.length>1&&expanded)return orbit(values.length,47,i=>circ(7.4,originColors[values[i]])+group(at(0,0,.25,origins[values[i]]),'',paper));
 return parts.map((k,i)=>{const a=360*i/parts.length,b=360*(i+1)/parts.length,n=Math.max(1,Math.round((b-a)/24));
 return (parts.length===1&&k!==4?circ(47,'none','stroke="'+originColors[k]+'" stroke-width="14"'):Array.from({length:k===4?n:1},(_,j)=>path(band(40,54,a+j*(b-a)/n+1,k===4?a+(j+1)*(b-a)/n-3:b-1),'fill="'+originColors[k]+'"')).join(''))+
 Array.from({length:n},(_,j)=>{const angle=a+(j+.5)*(b-a)/n;return at(...polar(47,angle),.23,k===4?path('M-12 0H12V3H-12Z','fill="'+paper+'"'):group(origins[k],'',paper),angle)}).join('')}).join('')
 }
 return {paper,ink,red,gold,gray,path,circ,group,at,orbit,mirror,svg,text,cloud,leaf,diamond,beast,bone,plant,abilities,habitats,knots,forms,bases,unknown,base,origins,originColors,relColors,dashes,polar,band,ring}
})();
