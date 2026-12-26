/* 奇幻小鎮大搜查．星星港（第 47 關，雲朵系列最後一關；找路發現，入口在第 46 關雷雲鼓場東邊小雲島的南岸）
   使用者定案（2026-12-24）：構圖 A「月牙港灣」（2120×2740，約 9.4 畫面）——進場的雲地、星星夜市、星星漁船碼頭、許願燈塔（最高點）、月亮船塢。
   會移動的目標：星星漁船上的玻璃浮球、繞海灣飛的流星載著的許願罐、船塢吊臂上的月亮小船、許願繩上滑動的星星糖紙袋。
   小故事「星星雨少了一朵雲」（集合找人）：港長 → 躲在漁網下的小雲 → 燈塔看守人 → 小雲 → 港長（團聚，小雲飛回來）。過場 star47；第一次過關播結局 WIN47，之後天空一直飄星星雨。
   需要先載入 level43.js（levels.js 的 pre）。LIB47＝月牙島、燈塔、月亮船、漁船、夜市的畫法（腳本在 templates/star47/）。 */
(function(){const H=window.TH;if(!H||!H.LIB43)return;
const INK='#2b2420';let R=H.mulberry32(47);const rr=(a,b)=>a+R()*(b-a),pk=a=>a[Math.floor(R()*a.length)],f=v=>(+v).toFixed(1);
const at=(x,y,s,g,fl)=>`<g transform="translate(${f(x)},${f(y)}) scale(${fl?-s:s},${s})">${g}</g>`;
const mix=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function smooth(P,n=14){const o=[];for(let i=0;i<P.length;i++){const a=P[(i-1+P.length)%P.length],b=P[i],c=P[(i+1)%P.length],d=P[(i+2)%P.length];for(let k=0;k<n;k++){const t=k/n,q=j=>.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t*t*t);o.push([q(0),q(1)])}}return o}
const inside=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){if((P[i][1]>y)!=(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c}return c};
const SH=(w,h=w*.22)=>`<ellipse cx="4" cy="1" rx="${w}" ry="${h}" fill="#1c2454" opacity=".2" stroke="none"/>`;
const swirl=(x,y,s,c)=>`<path d="M${x},${y} q${-9*s},${-1*s} ${-7*s},${-9*s} q${4*s},${-7*s} ${10*s},${-2*s} q${3*s},${6*s} ${-3*s},${6*s}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`;
const Z=[];let G='';
let STY='B';
function perim(P,step){const S=smooth(P,16);let L=0;const o=[];let nx=0;for(let i=0;i<S.length;i++){const a=S[i],b=S[(i+1)%S.length],d=Math.hypot(b[0]-a[0],b[1]-a[1]);while(L+d>nx){const t=(nx-L)/d;const tx=(b[0]-a[0])/d,ty=(b[1]-a[1])/d;o.push({x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,nx:ty,ny:-tx});nx+=step*(.6+R()*.8)}L+=d}return o}
const cp=(x,y,r)=>`M${f(x-r)},${f(y)} a${f(r)},${f(r)} 0 1 1 ${f(2*r)},0 a${f(r)},${f(r)} 0 1 1 ${f(-2*r)},0Z`;
const poly=P=>'M'+smooth(P,8).map(p=>f(p[0])+','+f(p[1])).join(' L')+'Z';
function uni(cs,extra,fill,line,w,op=1){const d=cs.map(c=>cp(c[0],c[1],c[2])).join('')+(extra||'');return `<g${op<1?` opacity="${op}"`:''}>`+(line?`<path d="${d}" fill="${line}" stroke="${line}" stroke-width="${w*2}"/>`:'')+`<path d="${d}" fill="${fill}" stroke="none"/></g>`}
const shiftP=(P,cx,k,dy)=>P.map(p=>[cx+(p[0]-cx)*k,p[1]+dy]);
let STYM=1;const PSF=()=>({A:{r:[22,56],n:5,st:40,lw:1.7,h:1.15,tp:.24},B:{r:[24,58],n:5,st:38,lw:0,h:1.1,tp:.26,fog:1},C:{r:[52,96],n:3,st:78,lw:2.2,h:1.1,tp:.16},D:{r:[14,42],n:5,st:30,lw:0,h:.8,tp:.3,tail:1,fog:1},E:{r:[24,58],n:5,st:42,lw:STYM?0:1.7,h:1.15,tp:.26,tower:1,fog:STYM}});
let NRM=0;function softPlat(P,h,col,sz){const S=smooth(P),xs=S.map(p=>p[0]),ys=S.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,W=Math.max(...xs)-Math.min(...xs),D=PSF()[STY];h*=D.h;let g='';
 const sd='#3f4a8c',lt=mix(col,'#ffffff',.5),line=mix(col,'#7a68b0',.6),rad=()=>(D.r[0]+Math.pow(R(),1.5)*(D.r[1]-D.r[0]))*sz;
 const bands=[];for(let b=0;b<D.n;b++){const t=1-b/D.n;/* b=0 最底 */const k=1-(NRM?.05:D.tp)*Math.pow(t,1.7);bands.push({t,c:mix(col,sd,.12+.46*t),q:perim(shiftP(P,cx,k,0),D.st*sz).filter(q=>NRM?q.ny>-.15:(q.ny>.02||q.y>cy)).map(q=>{const r=rad()*(1-.12*t),edge=Math.max(0,Math.min(1,(q.ny+.1)*1.3));return [q.x-q.nx*r*.4,q.y+h*t*(.35+.65*edge)*rr(.82,1.12)-q.ny*r*.45,r]})})}
 const rim=perim(P,D.st*.9*sz).map(q=>{const r=rad()*.86;return [q.x-q.nx*r*.42,q.y-q.ny*r*.42,r,q]});
 const all=bands.flatMap(b=>b.q).concat(rim),mid=poly(P)+bands.map(b=>poly(shiftP(P,cx,(1-(NRM?.05:D.tp)*Math.pow(b.t,1.7))*.94,h*b.t*.72))).join('');
 if(D.tail){/* 往兩側拉開的長雲絲＋碎雲 */const y1=Math.max(...ys);let t='';for(let i=0;i<13;i++){const sd_=i%2?1:-1,x=cx+sd_*W*rr(.28,.56),y=cy+rr(.05,1)*(y1-cy)+h*rr(.2,.95),L=rr(50,130)*sz,e=rr(9,17)*sz;t+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(L)}" ry="${f(e)}"/><ellipse cx="${f(x-sd_*L*.25)}" cy="${f(y-e*.7)}" rx="${f(L*.42)}" ry="${f(e*.95)}"/>`}g+=`<g fill="${mix(mix(col,sd,.26),'#ffffff',.3)}" opacity=".75" stroke="none">${t}</g>`}
 if(D.fog){g+=`<path d="${all.map(c=>cp(c[0],c[1],c[2]*1.42)).join('')}" fill="${mix(col,'#3f4a8c',.2)}" opacity=".28" stroke="none"/><path d="${all.map(c=>cp(c[0],c[1],c[2]*1.2)).join('')}" fill="${mix(col,'#ffffff',.3)}" opacity=".45" stroke="none"/>`}
 let tw=[];if(D.tower){const back=perim(P,46*sz).filter(q=>q.ny<-.45);const pk_=[[-.62,.8],[.02,.55],[.6,1]].map(m=>[m[0]+rr(-.1,.1),m[1]*rr(.85,1.1)]);back.forEach(q=>{const u=(q.x-cx)/(W/2),H_=(.12+pk_.reduce((a,m)=>a+m[1]*Math.exp(-Math.pow((u-m[0])/.17,2)),0))*88*sz;for(let e=0;e<3;e++){const r=rr(24,44)*sz*(1-e*.14);tw.push([q.x+rr(-10,10),q.y+14*sz-H_*e/2.4,r])}})}
 if(D.lw)g+=`<path d="${all.concat(tw).map(c=>cp(c[0],c[1],c[2])).join('')+mid}" fill="${line}" stroke="${line}" stroke-width="${D.lw*2}"/>`;
 if(tw.length)g+=`<path d="${tw.map(c=>cp(c[0],c[1],c[2])).join('')}" fill="${mix(col,sd,.2)}" stroke="none"/><path d="${tw.map(c=>cp(c[0]-c[2]*.12,c[1]-c[2]*.16,c[2]*.8)).join('')}" fill="${mix(col,'#ffffff',.45)}" stroke="none"/>`;
 g+=`<path d="${mid}" fill="${bands[1].c}" stroke="none"/>`;
 bands.forEach(b=>{const hi=mix(b.c,'#ffffff',.3);g+=`<path d="${b.q.map(c=>cp(c[0],c[1],c[2])).join('')}" fill="${b.c}" stroke="none"/><path d="${b.q.map(c=>cp(c[0]-c[2]*.1,c[1]-c[2]*.17,c[2]*.79)).join('')}" fill="${hi}" stroke="none"/>`});
 /* 上緣：亮邊一圈，中間是平台底色 */
 g+=`<path d="${rim.map(c=>cp(c[0],c[1],c[2])).join('')+poly(P)}" fill="${lt}" stroke="none"/>`;
 if(NRM){const q0=perim(P,22),dn=(q,d)=>[q.x-q.nx*d,q.y-q.ny*d*.86-5];g+=`<path d="${'M'+q0.map(q=>dn(q,42).map(f).join(',')).join(' L')+'Z'}${perim(P,D.st*sz).map(q=>{const r=rad()*.95,c=dn(q,24+r*.85);return cp(c[0],c[1],r)}).join('')}" fill="${col}" stroke="none"/>`;return {g}}
 const inn=perim(shiftP(P,cx,.955,0).map(p=>[p[0],cy+(p[1]-cy)*.93-7*sz]),D.st*sz).map(q=>{const r=rad()*.7;return cp(q.x-q.nx*r*.5,q.y-q.ny*r*.5,r)}).join('');
 g+=`<path d="${inn+poly(shiftP(P,cx,.93,0).map(p=>[p[0],cy+(p[1]-cy)*.9-7*sz]))}" fill="${col}" stroke="none"/>`;
 return {g}}
function softDeco(P,col,sz){/* 平台表面：蓬蓬的小雲丘 */const S=smooth(P),xs=S.map(p=>p[0]),ys=S.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);let g='';const n=(x1-x0)*(y1-y0)/26000;for(let i=0;i<n;i++){const x=rr(x0,x1),y=rr(y0,y1);if(!inside(S,x-50,y)||!inside(S,x+50,y)||!inside(S,x,y+26)||!inside(S,x,y-34))continue;const w=rr(.7,1.25);g+=`<path d="${cp(x-22*w,y,13*w)}${cp(x-3*w,y-7*w,18*w)}${cp(x+19*w,y-1*w,14*w)}" fill="${mix(col,'#a08fd0',.13)}" stroke="none"/><path d="${cp(x-24*w,y-4*w,11*w)}${cp(x-5*w,y-11*w,16*w)}${cp(x+17*w,y-5*w,12*w)}" fill="${mix(col,'#ffffff',.6)}" stroke="none"/>`}return g}
function island(P,h,col,o={},sty='B'){STY=sty;G='';const S=smooth(P),id='c47'+Math.random().toString(36).slice(2,7);
 {const z=softPlat(P,h,col,Math.min(1,o.step?.62:1));G+=z.g}
 G+=`<clipPath id="${id}"><path d="${poly(P)}"/></clipPath><g clip-path="url(#${id})">`;
 const xs=S.map(p=>p[0]),ys=S.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 (o.patch||[]).forEach(([x,y,rx,ry,c])=>{const q=[];for(let i=0;i<14;i++){const a=i/14*6.283;q.push([x+Math.cos(a)*(rx-26),y+Math.sin(a)*(ry-20),rr(24,38)])}G+=`<path d="${q.map(b=>cp(...b)).join('')}M${x-rx+26},${y} a${rx-26},${ry-20} 0 1 1 ${2*(rx-26)},0 a${rx-26},${ry-20} 0 1 1 ${-2*(rx-26)},0Z" fill="${c}" stroke="none"/>`});
 if(STY!='0')G+=softDeco(P,col,1);else{const area=(x1-x0)*(y1-y0);for(let i=0;i<area/9000;i++){const x=rr(x0,x1),y=rr(y0,y1);G+=R()<.35?swirl(x,y,rr(.8,1.3),mix(col,'#b59ccc',.35)):`<path d="M${f(x)},${f(y)} q6,-6 12,0 q6,-5 12,1" fill="none" stroke="${mix(col,'#b59ccc',.4)}" stroke-width="2" stroke-linecap="round"/>`}
 }if(o.path&&STY=='0')G+=`<path d="${o.path}" fill="none" stroke="${mix(col,'#c9a0a8',.32)}" stroke-width="66" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`;
 if(o.path&&STY!='0'){const pc=mix(col,'#c9a0a8',.2);G+=`<path d="${o.path}" fill="none" stroke="${pc}" stroke-width="74" stroke-linecap="round" opacity=".45"/><path d="${o.path}" fill="none" stroke="${pc}" stroke-width="52" stroke-linecap="round" opacity=".6"/>`}
 G+=`</g>`;return G;return {P:S,x0,x1,y0,y1}}
/* ---- 大件畫法 ---- */
const NS='stroke="none"',P=(d,c='none',x='')=>`<path d="${d}" fill="${c}" ${x}/>`,CI=(x,y,r,c,e='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" ${e}/>`;
let PNF=null;const person=(cl,e={})=>PNF?PNF(cl,e):'';
const SG='#ffe08a',SL='#fff6cf',MO='#ffe7a3',MO2='#e3bd6c',CL=['#e98f8a','#7fb2d8','#f0b765','#9b8bd0','#79bfa6','#e39ab8'];
const gl=(x,y,r,o=.16,c='#ffeaa6')=>CI(x,y,r,c,NS+` opacity="${o}"`)+CI(x,y,r*.6,c,NS+` opacity="${o*1.4}"`);
const EL=(x,y,rx,ry,c,e='')=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${c}" ${e}/>`;
const DSH=(w,h)=>EL(8,4,w,h,'#1c2454',NS+' opacity=".24"');
const fst=(x,y,r,c=SG,rot=0,sw=2.2)=>{let p=[];for(let i=0;i<10;i++){const a=-1.571+i*.6283,q=i%2?r*.56:r;p.push([Math.cos(a)*q,Math.sin(a)*q])}return `<g transform="translate(${f(x)},${f(y)}) rotate(${rot})"><path d="M${p.map(q=>f(q[0])+','+f(q[1])).join(' L')}Z" fill="${c}" stroke-width="${f(sw+r*.16)}" stroke-linejoin="round"/><path d="M${p.map(q=>f(q[0])+','+f(q[1])).join(' L')}Z" fill="${c}" stroke="${c}" stroke-width="${f(r*.14)}" stroke-linejoin="round"/>${EL(-r*.24,-r*.3,r*.16,r*.1,'#fffdf0',NS)}</g>`};
const light=()=>{let g=DSH(150,34);
 g+=P('M-128,2 V-34 A128,28 0 0 1 128,-34 V2 A128,28 0 0 1 -128,2Z','#8d99c8')+P('M40,30 V-8 A128,28 0 0 0 128,-34 V2 A128,28 0 0 1 40,30Z','#6d79ad',NS)+EL(0,-34,128,28,'#c3cce8');
 g+=P('M-72,-36 L-46,-372 H46 L72,-36 A72,16 0 0 1 -72,-36Z','#f6f3ff')+P('M20,-21 L14,-372 H46 L72,-36 A72,16 0 0 1 20,-21Z','#c6c8e6',NS);
 for(const [y0,y1]of[[-108,-160],[-226,-278]]){const w=y=>72-(-36-y)*(26/336);g+=P(`M${-w(y0)},${y0} A${w(y0)},14 0 0 0 ${w(y0)},${y0} L${w(y1)},${y1} A${w(y1)},12 0 0 1 ${-w(y1)},${y1}Z`,'#5b74c4')+P(`M${w(y0)*.28},${y0+13} A${w(y0)},14 0 0 0 ${w(y0)},${y0} L${w(y1)},${y1} A${w(y1)},12 0 0 1 ${w(y1)*.28},${y1+11}Z`,'#43589f',NS)}
 g+=P('M-22,-20 V-66 A22,24 0 0 1 22,-66 V-20Z','#7a5238')+P('M-15,-20 V-64 A15,17 0 0 1 15,-64 V-20Z',MO);for(const y of[-196,-318])g+=P(`M-11,${y+15} V${y-4} a11,12 0 0 1 22,0 V${y+15}Z`,MO);
 g+=P('M-74,-372 A74,16 0 0 0 74,-372 V-386 H-74Z','#8a97c9')+EL(0,-386,74,16,'#c3cce8');let r='';for(let i=0;i<9;i++){const a=3.14-i*3.14/8;r+=`M${f(Math.cos(a)*70)},${f(-386+Math.sin(a)*14)} v-26 `}
 g+='<g class="lt47">'+gl(0,-430,128,.17)+'</g>'+P('M-42,-388 V-470 H42 V-388 A42,9 0 0 1 -42,-388Z','#fff3c4')+fst(0,-428,31,SG)+P('M-42,-388 V-470 M42,-388 V-470 M-20,-381 V-470 M20,-381 V-470','none','stroke-width="2.6"')+P(r,'none','stroke-width="4.4"')+P('M-70,-412 A70,15 0 0 0 70,-412','none','stroke-width="5"')+P(r+'M-70,-412 A70,15 0 0 0 70,-412','none','stroke="#e8ecfa" stroke-width="2"');
 g+=P('M-56,-466 Q-30,-520 0,-540 Q30,-520 56,-466 A56,11 0 0 1 -56,-466Z','#5b74c4')+P('M16,-456 Q22,-510 0,-540 Q30,-520 56,-466 A56,11 0 0 1 16,-456Z','#43589f',NS)+P('M0,-540 V-560','none','stroke-width="4"')+fst(0,-568,11,MO);
 return g};
const wish=(x1,y1,x2,y2,n=9)=>{const cx=(x1+x2)/2,cy=(y1+y2)/2+52;let g=P(`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`,'none','stroke-width="3"');for(let i=1;i<n;i++){const t=i/n,x=(1-t)*(1-t)*x1+2*t*(1-t)*cx+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*cy+t*t*y2;g+=i%3==0?gl(x,y+11,17)+fst(x,y+11,9):`<g transform="translate(${f(x)},${f(y)}) rotate(${rr(-9,9)|0})">${P('M-6,2 H6 V26 L0,21 L-6,26Z',pk(CL),'stroke-width="1.8"')}</g>`}return g};
const post=()=>SH(9,3)+P('M-5,2 V-92 H5 V2Z','#8d7cc0')+CI(0,-96,7,SG);
const moonship=()=>{let g=EL(10,14,330,44,'#1c2454',NS+' opacity=".24"');
 /* 船台 */g+=P('M-300,16 L-262,-26 H286 L318,16Z','#a8764e')+P('M-300,16 H318 V32 H-300Z','#7a5238');for(let i=0;i<9;i++)g+=P(`M${-240+i*62},-24 L${-262+i*66},15`,'none','stroke-width="1.6"');
 for(const x of[-128,0,128])g+=P(`M${x-30},2 L${x-14},-44 H${x+14} L${x+30},2Z`,'#8a5a3c');
 /* 桅杆、帆 */g+=P('M-4,-120 V-452 H6 V-120Z','#b98556')+P('M10,-436 Q150,-380 164,-204 Q84,-232 10,-204Z','#f3f0ff')+P('M96,-352 Q148,-300 164,-204 Q138,-214 112,-218 Q124,-290 96,-352Z','#c9c9ea',NS)+P('M10,-436 Q150,-380 164,-204 Q84,-232 10,-204Z')+fst(66,-288,26,SG)+P('M-10,-410 Q-92,-340 -112,-208 Q-60,-226 -10,-206Z','#dcd8f6')+P('M1,-452 V-476 M1,-474 l34,8 l-34,10','#e98f8a');
 /* 月亮船身 */g+=gl(0,-90,250,.07)+P('M-262,-262 C-250,-86 -140,-22 0,-22 C140,-22 250,-86 262,-262 C206,-152 110,-126 0,-126 C-110,-126 -206,-152 -262,-262Z',MO)+P('M262,-262 C250,-86 140,-22 0,-22 C-60,-22 -112,-33 -154,-56 C-60,-34 60,-40 140,-84 C204,-120 240,-176 262,-262Z',MO2,NS)+P('M-262,-262 C-250,-86 -140,-22 0,-22 C140,-22 250,-86 262,-262 C206,-152 110,-126 0,-126 C-110,-126 -206,-152 -262,-262Z');
 g+=EL(-120,-92,19,10,'#efcc80',NS)+EL(60,-74,24,11,'#efcc80',NS)+EL(-32,-54,13,7,'#efcc80',NS)+EL(158,-112,12,7,'#d3aa58',NS);
 g+=P('M-206,-164 q9,8 18,3 M-176,-140 q9,8 18,3','none','stroke-width="3"')+P('M-196,-128 q8,8 17,8','none','stroke-width="2.6"')+EL(-212,-148,7,5,'#f2a08e',NS);
 /* 補丁 */g+=`<g transform="translate(104,-92) rotate(-12)">${P('M-30,-17 H30 V19 H-30Z','#fff3c4')}${[[-24,-11],[24,-11],[-24,13],[24,13]].map(q=>CI(q[0],q[1],2.6,'#8a5a3c',NS)).join('')}</g>`;
 /* 鷹架 */g+=P('M214,18 V-206 M300,18 V-206','none','stroke-width="9"')+P('M214,18 V-206 M300,18 V-206','none','stroke="#c99462" stroke-width="5"');for(const y of[-74,-150])g+=P(`M200,${y} H314 V${y+9} H200Z`,'#d9ab78');g+=P('M216,10 L298,-66 M216,-66 L298,10','none','stroke="#a87048" stroke-width="4"');
 g+=at(240,-74,.95,person(1,{view:'side',pose:'reach'}),1)+at(262,-150,.95,person(1,{view:'side',pose:'up'}),1);
 /* 船上的人 */g+=at(-66,-124,.95,person(1,{view:'front'}))+at(60,-124,.95,person(1,{view:'fq',pose:'reach'}));g=g.replace('<!--rail-->','');
 g+=P('M-206,-172 C-140,-130 -70,-116 0,-116 C70,-116 140,-130 206,-172','none','stroke-width="12"')+P('M-206,-172 C-140,-130 -70,-116 0,-116 C70,-116 140,-130 206,-172','none','stroke="#fff3c4" stroke-width="7"');
 g+=at(-148,20,1,person(1,{view:'bq',pose:'up'}))+at(38,22,1,person(1,{view:'bq',pose:'reach'}))+P('M-230,22 L-206,-150 M-206,22 L-182,-140','none','stroke-width="6"')+P('M-230,22 L-206,-150 M-206,22 L-182,-140','none','stroke="#d9ab78" stroke-width="3"');for(let i=1;i<8;i++)g+=P(`M${-230+i*3.2},${22-i*21} h24`,'none','stroke-width="3"');
 return g};
const crane=()=>SH(46,12)+P('M-30,2 L-9,-236 H9 L30,2Z','#8d99c8')+P('M-24,-40 L20,-86 M24,-40 L-20,-86 M-17,-110 L14,-150 M17,-110 L-14,-150','none','stroke-width="3"')+P('M-52,-236 L150,-268 V-254 L-52,-216Z','#d8a85c')+P('M-60,-246 h30 v38 h-30Z','#6d79ad')+CI(136,-256,5,'#6d79ad');
const boat=(c=CL[0],k=0,load=1)=>{const d=mix(c,'#26336e',.35);let g=EL(0,6,66,11,'#eaf1ff',NS+' opacity=".45"')+P('M-4,-24 V-126','none','stroke-width="7"')+P('M-4,-24 V-126','none','stroke="#b98556" stroke-width="3.6"');
 if(k==0)g+=P('M2,-122 Q50,-92 52,-40 Q26,-48 2,-40Z','#f7f4ff')+fst(24,-68,11,SG);else if(k==1)g+=at(-4,-124,1,gl(0,0,26)+fst(0,0,12))+P('M0,-108 L42,-24','none','stroke-width="1.6"');else g+=P('M-6,-118 Q-46,-88 -46,-42 Q-26,-48 -6,-42Z','#ffe9c2')+P('M2,-118 Q36,-92 40,-42 Q20,-48 2,-42Z','#f7f4ff');
 g+=at(-28,-12,.92,person(1,{view:'side',pose:'reach'}),1);if(load)g+=[[14,-24],[28,-26],[22,-36],[38,-22]].map((q,i)=>fst(q[0],q[1],8,[SG,SL,'#ffd0a0','#cfe0ff'][i],i*17)).join('');
 return g+P('M-66,-32 Q-52,4 -28,4 H28 Q52,4 66,-32 Q40,-18 0,-18 Q-40,-18 -66,-32Z',c)+P('M66,-32 Q52,4 28,4 H-20 Q26,-2 44,-22 Q56,-26 66,-32Z',d,NS)+P('M-66,-32 Q-52,4 -28,4 H28 Q52,4 66,-32 Q40,-18 0,-18 Q-40,-18 -66,-32Z')};
const netter=()=>boat(CL[1],1)+P('M-10,-34 Q-70,-70 -112,-22','none','stroke-width="2.4"')+P('M-112,-24 Q-150,-14 -160,16 Q-118,30 -78,14 Q-86,-14 -112,-24Z','#dfe8ff','fill-opacity=".4" stroke="#f4f7ff" stroke-width="3"')+P('M-112,-24 Q-122,0 -124,22 M-112,-24 Q-102,0 -98,20 M-146,0 Q-116,10 -84,-2','none','stroke="#f4f7ff" stroke-width="1.8"')+fst(-128,6,8)+fst(-104,10,7,SL);
const basket=(k=0)=>SH(26,7)+[[-11,-26],[4,-30],[14,-24],[-2,-20]].map((q,i)=>fst(q[0],q[1],9,[SG,SL,'#ffd0a0','#cfe0ff'][i],i*20)).join('')+P('M-24,-20 L-18,2 H18 L24,-20 Q0,-12 -24,-20Z','#b98556')+P('M-21,-11 Q0,-4 21,-11 M-10,-15 L-8,2 M8,-15 L6,2','none','stroke-width="1.5"');
const netrack=()=>EL(0,3,92,11,'#1c2454',NS+' opacity=".2"')+P('M-78,2 V-88 M78,2 V-88 M-86,-84 H86','none','stroke-width="8"')+P('M-78,2 V-88 M78,2 V-88 M-86,-84 H86','none','stroke="#b98556" stroke-width="4.4"')+P('M-70,-82 Q-64,-34 -38,-26 Q-8,-14 18,-26 Q58,-28 70,-82Z','#e8efff','fill-opacity=".35" stroke="#eef3ff" stroke-width="2.6"')+P('M-50,-82 L-20,-22 M-24,-82 L12,-24 M4,-82 L44,-30 M50,-82 L16,-24 M24,-82 L-14,-20 M-4,-82 L-42,-28 M-66,-58 Q0,-40 67,-58','none','stroke="#eef3ff" stroke-width="1.7"')+fst(-30,-46,7)+fst(34,-52,7,SL);
const nstall=(c=CL[0],k=0)=>{const d=mix(c,'#26336e',.34);let g=DSH(78,16)+gl(0,-64,74,.1)+P('M-56,0 V-98 M56,0 V-98','none','stroke-width="7"')+P('M-56,0 V-98 M56,0 V-98','none','stroke="#b98556" stroke-width="3.6"')+at(0,-20,1,person(1,{view:'front'}));
 g+=P('M-64,-34 H64 V2 H-64Z','#c99462')+P('M30,-34 H64 V2 H30Z','#a87048',NS)+P('M-64,-34 H64 V2 H-64Z')+P('M-68,-42 H68 V-32 H-68Z','#e6b884');
 const it=[()=>[-44,-24,-4,16,36].map((x,i)=>P(`M${x},-42 v-26`,'none','stroke-width="2.4"')+fst(x,-62,8,[SG,'#ffb9a8','#cfe0ff'][i%3])).join(''),()=>[-42,-18,8,34].map((x,i)=>EL(x,-48,11,7,['#f7d9a0','#f2b9c4','#cfd8f6','#f7d9a0'][i])+fst(x,-52,4,SL,0,.6)).join(''),()=>[-40,-12,16,42].map((x,i)=>P(`M${x-8},-42 V-58 q8,-8 16,0 V-42Z`,CL[(i*2+1)%6])).join('')][k%3];g+=it();
 g+=P('M-76,-92 L-58,-124 H58 L76,-92Z',c);for(let i=0;i<7;i++){const x=-76+i*21.7;g+=P(`M${f(x)},-92 h21.7 v7 a10.85,9 0 0 1 -21.7,0Z`,i%2?'#fdf8ff':c)}g+=P('M58,-124 L76,-92 H48 L38,-124Z',d,NS);return g+[-52,-26,0,26,52].map((x,i)=>fst(x,-70,5,i%2?SL:SG,0,.8)).join('')};
const strL=(x1,y1,x2,y2,n=8)=>{const cx=(x1+x2)/2,cy=(y1+y2)/2+44;let g=P(`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`,'none','stroke-width="2.6"');for(let i=1;i<n;i++){const t=i/n,x=(1-t)*(1-t)*x1+2*t*(1-t)*cx+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*cy+t*t*y2;g+=gl(x,y+10,18,.15)+fst(x,y+9,8,[SG,'#ffc4a8','#cfe0ff'][i%3])}return g};
const lamp=(h=70)=>gl(0,-h-10,26,.15)+SH(9,3)+P(`M0,2 V${-h}`,'none','stroke-width="6.5"')+P(`M0,2 V${-h}`,'none','stroke="#8a97c9" stroke-width="3.2"')+CI(0,-h-9,9,'#fff3c4')+P(`M-10,${-h-15} Q0,${-h-27} 10,${-h-15}Z M-7,${-h} H7`,'#5b74bd');
/* 海灣 */
const bay=PT=>{const S=smooth(PT),d=poly(PT),xs=S.map(p=>p[0]),ys=S.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),cx=(x0+x1)/2,cy=(y0+y1)/2;let g=`<path d="${d}" fill="#4c62b8" stroke="#4a5cb0" stroke-width="46" stroke-linejoin="round"/><path d="${d}" fill="#5e79cc" stroke="none"/>`;for(const [k,c,o]of[[.82,'#6a86d3',.8],[.6,'#7a97dc',.7],[.34,'#93aee8',.6]])g+=`<path d="${poly(PT.map(p=>[cx+(p[0]-cx)*k,cy+(p[1]-cy)*k]))}" fill="${c}" opacity="${o}" stroke="none"/>`;
 let w='';for(let i=0,k=0;i<120&&k<3000;k++){const x=rr(x0,x1),y=rr(y0,y1);if(!inside(S,x,y))continue;i++;if(i%3)w+=`M${f(x-20)},${f(y)} q10,-6 20,0 q10,6 20,0`;else g+=CI(x,y,f(rr(1.6,3.4)),pk(['#fff','#ffeeb8','#cfdcff']),NS)}return g+P(w,'none','stroke="#e6efff" stroke-width="3" opacity=".5"')};
const spier=(x,y,w,h=46)=>{let g=`<rect x="${x-3}" y="${y+h}" width="${w+6}" height="15" fill="#6b4630"/>`;const n=Math.floor(w/70);for(let i=0;i<=n;i++)g+=P(`M${f(x+i*(w-12)/n)},${y+h+4} v30 h12 v-30Z`,'#7a5238');g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c99462"/>`;for(let i=1;i<w/24;i++)g+=P(`M${x+i*24},${y} v${h}`,'none','stroke-width="1.4"');return g};
const plank=i=>CI(0,2,52,'#ffeaa6',NS+' opacity=".12"')+`<g transform="scale(1,.52)">${fst(0,20,46,MO2,i*24)}${fst(0,0,46,[SG,'#ffd9a0',SL][i%3],i*24)}</g>`;
const beamL=(x,y)=>[[-.16,0],[2.98,3.14]].map(([a,b])=>P(`M${x},${y} L${f(x+Math.cos(a)*2600)},${f(y+Math.sin(a)*2600)} L${f(x+Math.cos(b)*2600)},${f(y+Math.sin(b)*2600+60)}Z`,'#fff0b0',NS+' opacity=".16"')).join('');
const mstar=(big=1)=>`<g transform="rotate(-32)">${P('M0,-11 Q90,-9 250,0 Q90,9 0,11Z','#fff3c0',NS+' opacity=".4"')}${P('M0,-5 Q70,-4 160,0 Q70,4 0,5Z','#fff',NS+' opacity=".7"')}${CI(0,0,f(6*big),'#fff6cf',NS)}</g>`;
const crate=()=>SH(28,5)+P('M-24,-24 l6,-8 H30 L24,-24Z','#6b4230')+[[-12,-26],[2,-28],[15,-26]].map((q,i)=>CI(q[0],q[1],6,['#fff0a8','#cfe0ff','#ffd9b0'][i],'stroke-width="1.4"')).join('')+P('M24,0 l6,-8 V-32 L24,-24Z','#5a6fae')+P('M-24,-24 H24 V0 H-24Z','#7f95d4')+P('M-24,-16 H24 M-24,-8 H24','none','stroke-width="1.4"')+P('M-24,-24 h7 v24 h-7Z M17,-24 h7 v24 h-7Z','#a9b6dc','stroke-width="1.3"');
const barrel=(c='#8d7cc0')=>SH(21,5)+P('M-17,-38 Q-23,-19 -17,0 Q0,6 17,0 Q23,-19 17,-38Z',c)+P('M6,-38 H17 Q23,-19 17,0 Q12,2 7,3 Q12,-18 6,-38Z',mix(c,'#26336e',.35),NS)+P('M-20,-28 Q0,-22 20,-28 M-20,-10 Q0,-4 20,-10','none','stroke="#dfe6f7" stroke-width="3"')+P('M-17,-38 Q-23,-19 -17,0 Q0,6 17,0 Q23,-19 17,-38Z')+EL(0,-38,17,5,mix(c,'#ffffff',.35));
const coil=()=>SH(25,5)+[0,1,2].map(i=>EL(0,-5-i*7,23-i*2,8,'#e6c88f')+P(`M${-18+i*2},${-6-i*7} q18,8 ${36-i*4},0`,'none','stroke="#b98f52" stroke-width="1.5"')).join('')+EL(0,-20,8,3,'#7a5a3a')+P('M20,-6 q10,2 11,8','none','stroke-width="5.4"')+P('M20,-6 q10,2 11,8','none','stroke="#e6c88f" stroke-width="2.8"');
const gull=()=>SH(17,4)+P('M-4,0 V-6 M4,0 V-6','none','stroke="#e0913f" stroke-width="2.4"')+P('M-20,-14 Q-10,-6 2,-5 Q14,-6 14,-18 Q14,-28 6,-29 Q-2,-29 -2,-20 Q-10,-20 -20,-14Z','#fffdfb')+P('M-20,-14 Q-8,-22 5,-15 Q-4,-7 -20,-14Z','#a9b6dc')+CI(8,-23,1.7,INK,NS)+P('M13,-22 L21,-19 L13,-17Z','#f0b765');
H.LIB47={seed:n=>{R=H.mulberry32(n)},R:()=>R(),pn:fn=>{PNF=fn},isl:(P_,h,c,o,sty,cv)=>{NRM=cv?1:0;const g=island(P_,h,c,o,sty);NRM=0;return g},P,CI,NS,gl,EL,fst,SG,SL,CL,light,wish,post,moonship,crane,boat,netter,basket,netrack,nstall,strL,lamp,bay,spier,plank,beamL,mstar,crate,barrel,coil,gull,smooth,inside,uni,cp,mix};
H.D47={AR47:{"flo47": "<circle cx=\"0\" cy=\"3\" r=\"15\" fill=\"#5fb8b4\" /><path d=\"M12,-6 A15,15 0 0 1 -9,15 Q10,14 12,-6Z\" fill=\"#3c8f92\" stroke=\"none\"/><circle cx=\"0\" cy=\"3\" r=\"15\" fill=\"none\" /><path d=\"M-14,-2 Q0,6 14,-2 M-14,9 Q0,17 14,8 M-6,-11 Q-12,4 -5,17 M6,-11 Q12,4 5,17\" fill=\"none\" stroke-width=\"3.6\"/><path d=\"M-14,-2 Q0,6 14,-2 M-14,9 Q0,17 14,8 M-6,-11 Q-12,4 -5,17 M6,-11 Q12,4 5,17\" fill=\"none\" stroke=\"#e6c88f\" stroke-width=\"1.7\"/><path d=\"M-5,-13 Q0,-24 5,-13\" fill=\"none\" stroke-width=\"5\"/><path d=\"M-5,-13 Q0,-24 5,-13\" fill=\"none\" stroke=\"#e6c88f\" stroke-width=\"2\"/><path d=\"M-9,-4 q1,-4 4,-5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\"/>", "wsh47": "<path d=\"M-12,-9 Q-15,-5 -15,2 V13 Q-15,18 -10,18 H10 Q15,18 15,13 V2 Q15,-5 12,-9Z\" fill=\"#e2f1fb\" /><g transform=\"translate(-8,12) rotate(8)\"><path d=\"M-0.0,-5.4L1.7,-2.4L5.1,-1.7L2.8,0.9L3.2,4.4L0.0,3.0L-3.2,4.4L-2.8,0.9L-5.1,-1.7L-1.7,-2.4Z\" fill=\"#ffd84f\" stroke-width=\"1.2\"/></g><g transform=\"translate(2,13) rotate(-10)\"><path d=\"M-0.0,-5.2L1.7,-2.3L4.9,-1.6L2.7,0.9L3.1,4.2L0.0,2.9L-3.1,4.2L-2.7,0.9L-4.9,-1.6L-1.7,-2.3Z\" fill=\"#f59fb0\" stroke-width=\"1.2\"/></g><g transform=\"translate(10,11) rotate(20)\"><path d=\"M-0.0,-4.8L1.6,-2.1L4.6,-1.5L2.5,0.8L2.8,3.9L0.0,2.6L-2.8,3.9L-2.5,0.8L-4.6,-1.5L-1.6,-2.1Z\" fill=\"#8fc6ee\" stroke-width=\"1.2\"/></g><g transform=\"translate(-4,4) rotate(30)\"><path d=\"M-0.0,-5.0L1.6,-2.2L4.8,-1.5L2.6,0.8L2.9,4.0L0.0,2.7L-2.9,4.0L-2.6,0.9L-4.8,-1.5L-1.6,-2.2Z\" fill=\"#b9a2e6\" stroke-width=\"1.2\"/></g><g transform=\"translate(6,3) rotate(0)\"><path d=\"M-0.0,-5.0L1.6,-2.2L4.8,-1.5L2.6,0.8L2.9,4.0L0.0,2.7L-2.9,4.0L-2.6,0.9L-4.8,-1.5L-1.6,-2.2Z\" fill=\"#ffd84f\" stroke-width=\"1.2\"/></g><g transform=\"translate(-10,1) rotate(10)\"><path d=\"M-0.0,-4.0L1.3,-1.8L3.8,-1.2L2.1,0.7L2.4,3.2L0.0,2.2L-2.4,3.2L-2.1,0.7L-3.8,-1.2L-1.3,-1.8Z\" fill=\"#9ddcae\" stroke-width=\"1.2\"/></g><path d=\"M-12,-9 H12 V-14 H-12Z\" fill=\"#dfe4ec\" /><path d=\"M-9,-14 H9 V-20 H-9Z\" fill=\"#c98f58\" /><path d=\"M-11.500,3 V10\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\"/>", "mbo47": "<path d=\"M-19,-3 Q-14,18 1,18 Q15,18 19,-3 Q12,8 0,8 Q-12,8 -19,-3Z\" fill=\"#ffe08a\" /><path d=\"M19,-3 Q15,18 1,18 Q-4,18 -8,16 Q12,15 19,-3Z\" fill=\"#dcae52\" stroke=\"none\"/><path d=\"M-19,-3 Q-14,18 1,18 Q15,18 19,-3 Q12,8 0,8 Q-12,8 -19,-3Z\" fill=\"none\" /><path d=\"M0,8 V-20\" fill=\"none\" stroke-width=\"4.8\"/><path d=\"M0,8 V-20\" fill=\"none\" stroke=\"#b98556\" stroke-width=\"1.8\"/><path d=\"M2,-19 Q15,-10 14,3 H2Z\" fill=\"#f7f4ff\" /><g transform=\"translate(7,-4) rotate(0)\"><path d=\"M-0.0,-4.2L1.4,-1.9L4.0,-1.3L2.2,0.7L2.5,3.4L0.0,2.3L-2.5,3.4L-2.2,0.7L-4.0,-1.3L-1.4,-1.9Z\" fill=\"#7f9ae0\" stroke-width=\"1.1\"/></g><path d=\"M-2,-15 Q-11,-7 -11,3 H-2Z\" fill=\"#cfd8f6\" /><circle cx=\"-8\" cy=\"12.5\" r=\"1.1\" fill=\"#2b2420\" stroke=\"none\"/>", "can47": "<path d=\"M-12,-6 L-9,18 H9 L12,-6Z\" fill=\"#7f9ae0\" /><path d=\"M5,-6 H12 L9,18 H5Z\" fill=\"#5b74bd\" stroke=\"none\"/><path d=\"M-7,-6 L-5.500,18 M0,-6 V18 M7,-6 L5.500,18\" fill=\"none\" stroke=\"#fff6e2\" stroke-width=\"2.600\"/><g transform=\"translate(-8,-9) rotate(5)\"><path d=\"M-0.0,-5.5L1.8,-2.4L5.2,-1.7L2.9,0.9L3.2,4.4L0.0,3.0L-3.2,4.5L-2.9,0.9L-5.2,-1.7L-1.8,-2.4Z\" fill=\"#f59fb0\" stroke-width=\"1.3\"/></g><g transform=\"translate(0,-11) rotate(-10)\"><path d=\"M-0.0,-6.0L1.9,-2.7L5.7,-1.9L3.1,1.0L3.5,4.9L0.0,3.3L-3.5,4.9L-3.1,1.0L-5.7,-1.9L-1.9,-2.7Z\" fill=\"#ffd84f\" stroke-width=\"1.3\"/></g><g transform=\"translate(8,-9) rotate(15)\"><path d=\"M-0.0,-5.5L1.8,-2.4L5.2,-1.7L2.9,0.9L3.2,4.4L0.0,3.0L-3.2,4.5L-2.9,0.9L-5.2,-1.7L-1.8,-2.4Z\" fill=\"#9ddcae\" stroke-width=\"1.3\"/></g><g transform=\"translate(-4,-17) rotate(25)\"><path d=\"M-0.0,-5.0L1.6,-2.2L4.8,-1.5L2.6,0.8L2.9,4.0L0.0,2.7L-2.9,4.0L-2.6,0.9L-4.8,-1.5L-1.6,-2.2Z\" fill=\"#fff\" stroke-width=\"1.3\"/></g><g transform=\"translate(5,-17) rotate(0)\"><path d=\"M-0.0,-5.0L1.6,-2.2L4.8,-1.5L2.6,0.8L2.9,4.0L0.0,2.7L-2.9,4.0L-2.6,0.9L-4.8,-1.5L-1.6,-2.2Z\" fill=\"#b9a2e6\" stroke-width=\"1.3\"/></g><path d=\"M-12,-6 L-9,-3 L-6,-6 L-3,-3 L0,-6 L3,-3 L6,-6 L9,-3 L12,-6 L9,18 H-9Z\" fill=\"none\" />", "tak47": "<path d=\"M-19,3 L-13,14 H13 L19,3Z\" fill=\"#e6c088\" /><path d=\"M6,3 H19 L13,14 H4Z\" fill=\"#c79a5c\" stroke=\"none\"/><circle cx=\"-11\" cy=\"-1\" r=\"7\" fill=\"#c9803e\" /><path d=\"M-17,-3 Q-15,-9 -11,-8 Q-5,-8 -5,-2 q-3,3 -5,0 q-3,4 -7,1Z\" fill=\"#7a3f22\" stroke-width=\"1.200\"/><path d=\"M-15,-5 l3,2 l2,-3 l3,3\" fill=\"none\" stroke=\"#fff6e2\" stroke-width=\"1.500\"/><circle cx=\"0\" cy=\"-2\" r=\"7\" fill=\"#c9803e\" /><path d=\"M-6,-4 Q-4,-10 0,-9 Q6,-9 6,-3 q-3,3 -5,0 q-3,4 -7,1Z\" fill=\"#7a3f22\" stroke-width=\"1.200\"/><path d=\"M-4,-6 l3,2 l2,-3 l3,3\" fill=\"none\" stroke=\"#fff6e2\" stroke-width=\"1.500\"/><circle cx=\"11\" cy=\"-1\" r=\"7\" fill=\"#c9803e\" /><path d=\"M5,-3 Q7,-9 11,-8 Q17,-8 17,-2 q-3,3 -5,0 q-3,4 -7,1Z\" fill=\"#7a3f22\" stroke-width=\"1.200\"/><path d=\"M7,-5 l3,2 l2,-3 l3,3\" fill=\"none\" stroke=\"#fff6e2\" stroke-width=\"1.500\"/><path d=\"M-19,3 H19 L13,14 H-13Z\" fill=\"#e6c088\" /><path d=\"M10,-6 L17,-21\" fill=\"none\" stroke-width=\"4.5\"/><path d=\"M10,-6 L17,-21\" fill=\"none\" stroke=\"#f0d8a8\" stroke-width=\"1.5\"/>", "lif47": "<path d=\"M-14,17 V-1 Q-13,-8 -10,-18 H-4 Q-4,-7 0,-4 Q4,-7 4,-18 H10 Q13,-8 14,-1 V17Z\" fill=\"#f28a3c\" /><path d=\"M8,-18 H10 Q13,-8 14,-1 V17 H8Z\" fill=\"#c9651f\" stroke=\"none\"/><path d=\"M0,-4 V17\" fill=\"none\" /><path d=\"M-14,2 H14 M-14,10 H14\" fill=\"none\" stroke-width=\"4.600\"/><path d=\"M-14,2 H14 M-14,10 H14\" fill=\"none\" stroke=\"#fff6e2\" stroke-width=\"2.200\"/><path d=\"M-3,0 H3 V4.500 H-3Z M-3,8 H3 V12.500 H-3Z\" fill=\"#5b74bd\" stroke-width=\"1.200\"/><path d=\"M-14,17 V-1 Q-13,-8 -10,-18 H-4 Q-4,-7 0,-4 Q4,-7 4,-18 H10 Q13,-8 14,-1 V17Z\" fill=\"none\" />", "sig47": "<path d=\"M-8,-12 Q0,-24 8,-12\" fill=\"none\" stroke-width=\"5.6\"/><path d=\"M-8,-12 Q0,-24 8,-12\" fill=\"none\" stroke=\"#4a5a8c\" stroke-width=\"2.6\"/><path d=\"M-14,-12 H9 V12 H-14Z\" fill=\"#5b74bd\" /><path d=\"M-14,4 H9 V12 H-14Z\" fill=\"#43589f\" stroke=\"none\"/><path d=\"M-14,-12 H9 V12 H-14Z\" fill=\"none\" /><path d=\"M9,-13 L16,-16 V16 L9,13Z\" fill=\"#8a97c9\" /><ellipse cx=\"16\" cy=\"0\" rx=\"3.6\" ry=\"15\" fill=\"#fff0a8\" /><path d=\"M-11,-7 H4\" fill=\"none\" stroke=\"#c3cce8\" stroke-width=\"2.200\"/><path d=\"M-11,0 H4\" fill=\"none\" stroke=\"#c3cce8\" stroke-width=\"2.200\"/><path d=\"M-11,7 H4\" fill=\"none\" stroke=\"#c3cce8\" stroke-width=\"2.200\"/><path d=\"M-10,12 V17 H-6 V12 M1,12 V17 H5 V12\" fill=\"#4a5a8c\" />", "pla47": "<path d=\"M-20,3 Q-20,-2 -15,-2 H14 Q21,-2 20,6 L19,13 H-20Z\" fill=\"#c1814c\" /><path d=\"M-20,9 H19.500 L19,13 H-20Z\" fill=\"#8a5232\" stroke=\"none\"/><path d=\"M-20,3 Q-20,-2 -15,-2 H14 Q21,-2 20,6 L19,13 H-20Z\" fill=\"none\" /><path d=\"M-4,-2 L-10,-17 H-4 L4,-2Z\" fill=\"#dfe4ec\" /><path d=\"M9,-2 q0,-12 9,-12\" fill=\"none\" stroke-width=\"7\"/><path d=\"M9,-2 q0,-12 9,-12\" fill=\"none\" stroke=\"#8a5232\" stroke-width=\"4\"/><g transform=\"translate(-13,5) rotate(0)\"><path d=\"M-0.0,-3.6L1.2,-1.6L3.4,-1.1L1.9,0.6L2.1,2.9L0.0,2.0L-2.1,2.9L-1.9,0.6L-3.4,-1.1L-1.2,-1.6Z\" fill=\"#ffe08a\" stroke-width=\"1.1\"/></g><path d=\"M4,-4 q8,-8 3,-12 q-6,-1 -3,4\" fill=\"none\" stroke-width=\"4.8\"/><path d=\"M4,-4 q8,-8 3,-12 q-6,-1 -3,4\" fill=\"none\" stroke=\"#f3dcb0\" stroke-width=\"1.8\"/>", "rod47": "<path d=\"M-17,18 Q-2,0 11,-19\" fill=\"none\" stroke-width=\"5.4\"/><path d=\"M-17,18 Q-2,0 11,-19\" fill=\"none\" stroke=\"#c98f58\" stroke-width=\"2.4\"/><path d=\"M-17,18 L-10,9\" fill=\"none\" stroke-width=\"7\"/><path d=\"M-17,18 L-10,9\" fill=\"none\" stroke=\"#5b74bd\" stroke-width=\"4\"/><circle cx=\"-6\" cy=\"8\" r=\"4\" fill=\"#c3cbd8\" /><path d=\"M11,-19 Q17,-8 14,3\" fill=\"none\" stroke-width=\"1.400\"/><g transform=\"translate(14,8) rotate(8)\"><path d=\"M-0.0,-6.5L2.1,-2.9L6.2,-2.0L3.4,1.1L3.8,5.3L0.0,3.6L-3.8,5.3L-3.4,1.1L-6.2,-2.0L-2.1,-2.9Z\" fill=\"#ffd84f\" stroke-width=\"1.5\"/></g>", "hbd47": "<path d=\"M-14,18 Q-19,-4 0,-5 Q19,-4 14,18\" fill=\"none\" stroke-width=\"6.4\"/><path d=\"M-14,18 Q-19,-4 0,-5 Q19,-4 14,18\" fill=\"none\" stroke=\"#8f9fe0\" stroke-width=\"3.4\"/><path d=\"M-7,-4 Q-9,-10 -11,-12\" fill=\"none\" stroke-width=\"4.4\"/><path d=\"M-7,-4 Q-9,-10 -11,-12\" fill=\"none\" stroke=\"#c3cbd8\" stroke-width=\"1.4\"/><path d=\"M7,-4 Q9,-10 11,-12\" fill=\"none\" stroke-width=\"4.4\"/><path d=\"M7,-4 Q9,-10 11,-12\" fill=\"none\" stroke=\"#c3cbd8\" stroke-width=\"1.4\"/><g transform=\"translate(-12,-15) rotate(-12)\"><path d=\"M-0.0,-7.0L2.3,-3.1L6.7,-2.2L3.7,1.2L4.1,5.7L0.0,3.8L-4.1,5.7L-3.7,1.2L-6.7,-2.2L-2.3,-3.1Z\" fill=\"#ffd84f\" stroke-width=\"1.5\"/></g><g transform=\"translate(12,-15) rotate(12)\"><path d=\"M-0.0,-7.0L2.3,-3.1L6.7,-2.2L3.7,1.2L4.1,5.7L0.0,3.8L-4.1,5.7L-3.7,1.2L-6.7,-2.2L-2.3,-3.1Z\" fill=\"#ffd84f\" stroke-width=\"1.5\"/></g>"},DE47:{"dflo47": "<circle cx=\"0\" cy=\"3\" r=\"15\" fill=\"#6fae62\" /><path d=\"M12,-6 A15,15 0 0 1 -9,15 Q10,14 12,-6Z\" fill=\"#4b8548\" stroke=\"none\"/><path d=\"M-5,-11 q-5,7 -1,13 t-1,15 M4,-11 q5,7 1,13 t1,15 M-12,-4 q-2,6 1,14 M12,-4 q2,6 -1,14\" fill=\"none\" stroke=\"#2f5f38\" stroke-width=\"2.8\"/><circle cx=\"0\" cy=\"3\" r=\"15\" fill=\"none\" /><path d=\"M0,-12 q0,-6 5,-7\" fill=\"none\" stroke-width=\"5\"/><path d=\"M0,-12 q0,-6 5,-7\" fill=\"none\" stroke=\"#8fae5a\" stroke-width=\"2\"/>", "dwsh47": "<path d=\"M-12,-9 Q-15,-5 -15,2 V13 Q-15,18 -10,18 H10 Q15,18 15,13 V2 Q15,-5 12,-9Z\" fill=\"#eaf3dc\" /><path d=\"M-11.5,0 Q-8,-6 -4.5,0 V13 Q-8,18 -11.5,13Z\" fill=\"#8fb65a\" stroke-width=\"1.4\"/><path d=\"M-3.5,-1 Q0,-7 3.5,-1 V13 Q0,18 -3.5,13Z\" fill=\"#a6c86c\" stroke-width=\"1.4\"/><path d=\"M4.5,0 Q8,-6 11.5,0 V13 Q8,18 4.5,13Z\" fill=\"#8fb65a\" stroke-width=\"1.4\"/><path d=\"M-12,-9 H12 V-14 H-12Z\" fill=\"#dfe4ec\" /><path d=\"M-13,-14 H13 V-20 H-13Z\" fill=\"#5f9a63\" />", "dmbo47": "<g transform=\"translate(0,3) rotate(0)\"><path d=\"M0 0V-24\" fill=\"none\" stroke-width=\"3.2\"/><path d=\"M0 0V-24\" fill=\"none\" stroke=\"#d9b27a\" stroke-width=\"1.5\"/><path d=\"M.8 -23.5Q5 -25.5 9 -22.5Q12 -20.5 16 -21Q12 -15 .8 -13Z\" fill=\"#e0685f\" stroke-width=\"1.6\"/><path d=\"M2 -19.6Q6 -21.6 8.500 -19.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.4\"/></g><path d=\"M-20 2Q-15 17 0 17Q15 17 20 2Q12 8 0 8Q-12 8 -20 2Z\" fill=\"#a9b86a\"/><path d=\"M20 2Q15 17 0 17Q-4 17 -8 16Q12 14 20 2Z\" fill=\"#7f9148\" stroke=\"none\"/><path d=\"M-20 2Q-14 13.6 0 13.6Q14 13.6 20 2Q12 8 0 8Q-12 8 -20 2Z\" fill=\"#dfe39a\" stroke-width=\"1\"/><path d=\"M-20 2Q-14 10.600 0 10.600Q14 10.600 20 2Q12 -.5 0 -.5Q-12 -.5 -20 2Z\" fill=\"#ffc14a\"/><path d=\"M20 2Q14 10.600 0 10.600Q10 7 12 .4Z\" fill=\"#ee9f2c\" stroke=\"none\"/><path d=\"M-10 1.600Q-6 5.400 0 5.400Q6 5.400 10 1.600Q6 .4 0 .4Q-6 .4 -10 1.600Z\" fill=\"#ffe08c\" stroke-width=\"1\"/><ellipse cx=\"-5\" cy=\"2.6\" rx=\"1\" ry=\"1.4\" fill=\"#fffaf0\" stroke-width=\"0.8\"/><ellipse cx=\"5\" cy=\"2.6\" rx=\"1\" ry=\"1.4\" fill=\"#fffaf0\" stroke-width=\"0.8\"/><path d=\"M-20 2Q-15 17 0 17Q15 17 20 2\" fill=\"none\"/><g transform=\"translate(0,3) rotate(0)\"><path d=\"M0 0V-24\" fill=\"none\" stroke-width=\"3.2\"/><path d=\"M0 0V-24\" fill=\"none\" stroke=\"#d9b27a\" stroke-width=\"1.5\"/><path d=\"M.8 -23.5Q5 -25.5 9 -22.5Q12 -20.5 16 -21Q12 -15 .8 -13Z\" fill=\"#e0685f\" stroke-width=\"1.6\"/><path d=\"M2 -19.6Q6 -21.6 8.500 -19.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.4\"/></g>", "dcan47": "<path d=\"M-12,-6 L-9,18 H9 L12,-6Z\" fill=\"#e0685f\" /><path d=\"M5,-6 H12 L9,18 H5Z\" fill=\"#b34842\" stroke=\"none\"/><path d=\"M-7,-6 L-5.500,18 M0,-6 V18 M7,-6 L5.500,18\" fill=\"none\" stroke=\"#fff6e2\" stroke-width=\"2.600\"/><path d=\"M-12,-6 a3,3 0 0 1 0,-5 a3.500,3.500 0 0 1 5,-3 a3.500,3.500 0 0 1 4,4 a3,3 0 0 1 -1,5Z\" fill=\"#fff0bd\" stroke-width=\"1.400\"/><path d=\"M-4,-8 a3,3 0 0 1 0,-5 a3.500,3.500 0 0 1 5,-3 a3.500,3.500 0 0 1 4,4 a3,3 0 0 1 -1,5Z\" fill=\"#fff0bd\" stroke-width=\"1.400\"/><path d=\"M4,-6 a3,3 0 0 1 0,-5 a3.500,3.500 0 0 1 5,-3 a3.500,3.500 0 0 1 4,4 a3,3 0 0 1 -1,5Z\" fill=\"#fff0bd\" stroke-width=\"1.400\"/><path d=\"M-8,-13 a3,3 0 0 1 0,-5 a3.500,3.500 0 0 1 5,-3 a3.500,3.500 0 0 1 4,4 a3,3 0 0 1 -1,5Z\" fill=\"#fff0bd\" stroke-width=\"1.400\"/><path d=\"M1,-13 a3,3 0 0 1 0,-5 a3.500,3.500 0 0 1 5,-3 a3.500,3.500 0 0 1 4,4 a3,3 0 0 1 -1,5Z\" fill=\"#fff0bd\" stroke-width=\"1.400\"/><path d=\"M-12,-6 L-9,18 H9 L12,-6\" fill=\"none\" />", "dtak47": "<g transform=\"translate(-8,-1) rotate(-14)\"><ellipse cx=\"0\" cy=\"0\" rx=\"6\" ry=\"8\" fill=\"#d3a878\" /><circle cx=\"-2\" cy=\"-2\" r=\"1\" fill=\"#8a5232\" stroke=\"none\"/><circle cx=\"2\" cy=\"-4\" r=\"1\" fill=\"#8a5232\" stroke=\"none\"/></g><g transform=\"translate(1,-3) rotate(3)\"><ellipse cx=\"0\" cy=\"0\" rx=\"6\" ry=\"8\" fill=\"#f2dcc0\" /><circle cx=\"-2\" cy=\"-2\" r=\"1\" fill=\"#8a5232\" stroke=\"none\"/><circle cx=\"2\" cy=\"-4\" r=\"1\" fill=\"#8a5232\" stroke=\"none\"/></g><g transform=\"translate(9,0) rotate(14)\"><ellipse cx=\"0\" cy=\"0\" rx=\"6\" ry=\"8\" fill=\"#c98f58\" /><circle cx=\"-2\" cy=\"-2\" r=\"1\" fill=\"#8a5232\" stroke=\"none\"/><circle cx=\"2\" cy=\"-4\" r=\"1\" fill=\"#8a5232\" stroke=\"none\"/></g><path d=\"M-19,1 Q-17,15 0,15 Q17,15 19,1 Q10,8 0,7 Q-10,8 -19,1Z\" fill=\"#b98a5a\" /><path d=\"M-14,6 l8,5 M-4,8 l9,4 M6,8 l8,-2 M-10,11 l7,1\" fill=\"none\" stroke-width=\"1.300\"/>", "dlif47": "<path d=\"M-8,-18 L-19,-9 L-14,-1 L-11,-3 V17 H11 V-3 L14,-1 L19,-9 L8,-18 Q0,-11 -8,-18Z\" fill=\"#f28a3c\" /><path d=\"M11,-3 L14,-1 L19,-9 L8,-18 Q7,0 7,17 H11Z\" fill=\"#c9651f\" stroke=\"none\"/><path d=\"M-11,3 H11 M-11,9 H11\" fill=\"none\" stroke=\"#fff6e2\" stroke-width=\"2.600\"/><path d=\"M-8,-18 L-19,-9 L-14,-1 L-11,-3 V17 H11 V-3 L14,-1 L19,-9 L8,-18 Q0,-11 -8,-18Z\" fill=\"none\" />", "dsig47": "<path d=\"M-16,-9 Q-16,-14 -11,-14 H11 Q16,-14 16,-9 V14 H-16Z\" fill=\"#8fb8e0\" /><path d=\"M9,-14 H11 Q16,-14 16,-9 V14 H9Z\" fill=\"#6289b8\" stroke=\"none\"/><path d=\"M-10,-14 V-20 H-1 V-14Z M2,-14 V-20 H10 V-14Z\" fill=\"#d9a066\" /><path d=\"M-16,-9 Q-16,-14 -11,-14 H11 Q16,-14 16,-9 V14 H-16Z\" fill=\"none\" /><path d=\"M-10,14 v4 h4 v-4 M6,14 v4 h4 v-4\" fill=\"#4a5a8c\" /><path d=\"M-9,-5 H5 M-9,1 H5\" fill=\"none\" stroke-width=\"1.500\"/><circle cx=\"12\" cy=\"3\" r=\"2.6\" fill=\"#fff6e2\" stroke-width=\"1.300\"/>", "dpla47": "<path d=\"M-20,12 Q-22,0 -14,-6 Q-8,-9 -4,-3 Q4,3 16,3 Q22,6 20,12Z\" fill=\"#d9a066\" /><path d=\"M-20,9 Q0,12 20.500,9 L20,12 H-20Z\" fill=\"#a8733f\" stroke=\"none\"/><ellipse cx=\"-12\" cy=\"-3\" rx=\"7\" ry=\"3.6\" fill=\"#7a4a2a\" /><path d=\"M5,5 q3,-4 6,0 M2,4 q0,-3 3,-3\" fill=\"none\" stroke=\"#fff6e2\" stroke-width=\"1.800\"/><path d=\"M-20,12 Q-22,0 -14,-6 Q-8,-9 -4,-3 Q4,3 16,3 Q22,6 20,12Z\" fill=\"none\" />", "drod47": "<path d=\"M-17,18 Q-2,0 11,-19\" fill=\"none\" stroke-width=\"5.4\"/><path d=\"M-17,18 Q-2,0 11,-19\" fill=\"none\" stroke=\"#8fc6ae\" stroke-width=\"2.4\"/><path d=\"M-17,18 L-10,9\" fill=\"none\" stroke-width=\"6.6\"/><path d=\"M-17,18 L-10,9\" fill=\"none\" stroke=\"#5f9a7c\" stroke-width=\"3.6\"/><path d=\"M11,-19 Q17,-10 14,-3\" fill=\"none\" stroke-width=\"1.400\"/><path d=\"M14,-4 Q6,2 9,12 Q12,6 14,13 Q17,6 20,11 Q21,1 14,-4Z\" fill=\"#f59fb0\" /><circle cx=\"14\" cy=\"-3\" r=\"2.6\" fill=\"#ffd84f\" stroke-width=\"1.200\"/>", "dhbd47": "<path d=\"M-14,18 Q-19,-4 0,-5 Q19,-4 14,18\" fill=\"none\" stroke-width=\"6.4\"/><path d=\"M-14,18 Q-19,-4 0,-5 Q19,-4 14,18\" fill=\"none\" stroke=\"#8f9fe0\" stroke-width=\"3.4\"/><g transform=\"translate(-8,-6) rotate(-14)\"><ellipse cx=\"0\" cy=\"-6\" rx=\"4.6\" ry=\"10\" fill=\"#fff6f2\" /><ellipse cx=\"0\" cy=\"-6\" rx=\"2\" ry=\"6.5\" fill=\"#f5b3c0\" stroke=\"none\"/></g><g transform=\"translate(8,-6) rotate(14)\"><ellipse cx=\"0\" cy=\"-6\" rx=\"4.6\" ry=\"10\" fill=\"#fff6f2\" /><ellipse cx=\"0\" cy=\"-6\" rx=\"2\" ry=\"6.5\" fill=\"#f5b3c0\" stroke=\"none\"/></g>", "dstar47": "<g transform=\"translate(0,3) rotate(0)\"><path d=\"M-0.0,-17.0L5.5,-7.6L16.2,-5.3L8.9,2.9L10.0,13.8L0.0,9.3L-10.0,13.8L-8.9,2.9L-16.2,-5.2L-5.5,-7.6Z\" fill=\"#dfb544\" stroke-width=\"1.5\"/></g><circle cx=\"0\" cy=\"-17\" r=\"4\" fill=\"none\" stroke-width=\"2\"/>", "dbot47": "<g transform=\"rotate(-14)\"><path d=\"M-6,-13 H6 L5,-6 Q12,0 10,14 Q0,19 -10,14 Q-12,0 -5,-6Z\" fill=\"#bfe3dc\"/><path d=\"M0,-13 V8\" stroke=\"#6fae62\" stroke-width=\"2.2\"/><path d=\"M0,-14 q-8,-2 -5,-8 q5,-3 5,2 q0,-5 5,-2 q3,6 -5,8Z\" fill=\"#f59fb0\" stroke-width=\"1.6\"/></g>"},OLDART47:{"star": "<path d=\"M0,-16L4.4,-6.1L15.2,-4.9L7.1,2.3L9.4,12.9L0,7.5L-9.4,12.9L-7.1,2.3L-15.2,-4.9L-4.4,-6.1Z\" fill=\"#e3bb4a\"/><g stroke=\"none\" fill=\"#2b2420\"><circle cx=\"-3\" cy=\"-1\" r=\"1.3\"/><circle cx=\"3\" cy=\"-1\" r=\"1.3\"/></g><path d=\"M-1.5,2.5 Q0,4 1.5,2.5\" fill=\"none\" stroke-width=\"1.1\"/>", "bottle": "<g transform=\"rotate(-35)\"><rect x=\"-6.5\" y=\"-12\" width=\"13\" height=\"24\" rx=\"5\" fill=\"#bfe3d6\" fill-opacity=\".9\"/><rect x=\"-3\" y=\"-19\" width=\"6\" height=\"8\" fill=\"#bfe3d6\"/><rect x=\"-3.6\" y=\"-23\" width=\"7.2\" height=\"5\" rx=\"1.5\" fill=\"#c99a5b\"/><rect x=\"-3.2\" y=\"-7\" width=\"6.4\" height=\"14\" rx=\"2.4\" fill=\"#fbf6ea\" stroke-width=\"1.2\"/><path d=\"M-3.2,0 h6.4\" fill=\"none\" stroke=\"#d8413a\" stroke-width=\"1.8\"/><path d=\"M-3.6,-9 v12\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".85\"/></g>"}};
})();
(function(){
const H=window.TH;if(!H||!H.LIB43||!H.CH43||!H.LIB47)return;
const N=47;
const {T,f,r,sr,pk,ri,OL,act,pickView,walkPose,add,mark,canPlace,scatter,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,FOGFN,HERE,tone,toast,typeOf,HATS}=H;
if(!LEVELS[N])return;
const L_=H.LIB43,Q_=H.LIB47,{AR47,DE47,OLDART47}=H.D47,{CLD,VIS,PP,at}=H.CH43,HT=H.HATS43,{cp,mix,P,CI,fst,gl,CL}=Q_;
const TR=(x,y,s,g,d=1)=>`<g transform="translate(${f(x)},${f(y)}) scale(${d<0?-s:s},${s})">${g}</g>`;

/* ================= 1. 場景範圍（場景內座標，實際 x 加 450） ================= */
const X0=450,X1=2570,Y1=2740;
const X=x=>x+X0;
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[X(760),2300]};
H.TARGET[N]=330;
H.SKYC[N]='#1f2a62';H.SKYY[N]=330;H.EDGEM[N]='';H.EDGED[N]='';H.EDGEDECO[N]=[];H.FRINGE[N]=[];H.DENS[N]=1;
const el=(x,y,rx,ry,n=10)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry]});
/* 月牙島（cv＝凹進去的形狀）＋海灣裡三座小島 */
const ISL={
 m:{P:[[1930,470],[1500,330],[1000,300],[540,430],[200,800],[70,1330],[130,1880],[420,2330],[900,2580],[1500,2640],[1960,2540],[2070,2360],[1800,2230],[1330,2150],[1000,1920],[850,1560],[900,1190],[1180,930],[1600,780],[1960,660]].reverse(),h:112,c:'#c7d0ee',sty:'E',o:{},cv:1},
 i:{P:el(1640,1480,360,215),h:62,c:'#d3cfee',sty:'B',o:{step:60}},
 j:{P:el(1945,1000,152,98),h:44,c:'#d8d9f2',sty:'D',o:{step:52}},
 k:{P:el(1955,1965,136,84),h:42,c:'#c4dae8',sty:'D',o:{step:52}}};
const BAY=[[1010,1010],[1400,830],[1900,740],[2190,900],[2210,1500],[2200,2120],[1800,2220],[1300,2130],[960,1860],[850,1420]];
const SM={};for(const k in ISL)SM[k]=L_.smooth(ISL[k].P);
const inIsl=(x,y,m=16)=>{for(const k in SM){const S=SM[k];if(L_.inside(S,x-m,y)&&L_.inside(S,x+m,y)&&L_.inside(S,x,y+m*.6)&&L_.inside(S,x,y-m*.6))return k}return null};
const blockedL=(x,y)=>!inIsl(x,y);
const blocked=(gx,y)=>blockedL(gx-X0,y);
WATERFN[N]=blocked;
H.FRINGEX[N]=[[-600,0,4000,4000]];
FOGFN[N]=a=>FOGFN[43](a).replace(/#[0-9a-f]{6}\b/gi,q=>mix(q,'#26336e',.78));

/* ================= 2. 港口的人（使用者選 1ABC 混用、2C 船童、3A 港長、4C 躲漁網、5B 燈塔看守人、6A 糖攤老闆、6C 月亮船師傅、7A 暖金光） ================= */
const SKS=['#fbdcc0','#f0c8a4','#e8b48a','#c98a5e','#a86a45'],BKV=v=>v==='back'||v==='bq',n_='stroke="none"';
const HATN=(()=>{if(H.HATS47)return H.HATS47;const P_=fn=>HATS.push(fn)-1,O={scarf:{},straw:{},gogg:{}},hr=(s,k)=>HATS[HT.one[s][k]];
 const scarf=(s,k,q)=>P_(v=>hr(s,k)(v)+P('M-17.5,-39 Q-19.5,-58 0,-58.5 Q19.5,-58 17.5,-39 Q0,-46 -17.5,-39Z',q)+P('M8,-57 Q19,-54 17.5,-39 L10,-42Z','#26336e',n_+' opacity=".25"')+(BKV(v)?P('M-2,-42 l-8,9 l6,1 l3,-5 l4,6 l5,-3Z',q,'stroke-width="1.4"'):v==='side'?P('M-16,-41 l-9,5 l5,3 l-2,5 l8,-7Z',q,'stroke-width="1.4"'):'')+(BKV(v)?'':fst(v==='side'?6:v==='fq'?4:0,-50,4.4,'#ffe08a',0,.5)));
 const straw=(s,k)=>P_(v=>hr(s,k)(v)+P('M-13,-46 Q-12,-59 0,-59 Q12,-59 13,-46Z','#8fb8e0')+P('M-22,-42 Q-14,-50 0,-50 Q14,-50 22,-42 Q12,-45 0,-45 Q-12,-45 -22,-42Z','#8fb8e0')+P('M-13,-48 Q0,-52.5 13,-48','none','stroke="#fff6e2" stroke-width="2.6"'));
 const gog=(s,k)=>P_(v=>{const x=v==='side'?3:v==='fq'?3:0,g=(q,R)=>`<circle cx="${q}" cy="-46.5" r="${R}" fill="#8a8fa8" stroke-width="1.5"/><circle cx="${q}" cy="-46.5" r="${R-2.1}" fill="#cfe6ff" stroke-width="1"/>`;return hr(s,k)(v)+P('M-15,-45 Q0,-51 15,-45','none','stroke-width="5.4"')+P('M-15,-45 Q0,-51 15,-45','none','stroke="#7a4a2a" stroke-width="3.2"')+(BKV(v)?'':v==='side'?g(8,5):g(-6+x,5.2)+g(6+x,5))});
 for(const s of SKS){O.scarf[s]=[['1','#e0685f'],['5','#5b74bd'],['1','#79bfa6']].map(([k,q])=>scarf(s,k,q));O.straw[s]=straw(s,'6');O.gogg[s]=gog(s,pk(['1','5']))}
 O.candy=scarf('#fbdcc0','4','#f0b765');
 /* 港長大盤帽 */
 O.cap=P_(v=>{const o=v==='fq'?1:v==='bq'?-1:0,x=v==='side'?7:v==='fq'?4:0,b=BKV(v);return hr('#fbdcc0','1')(v)+`<g transform="translate(${o},-2.5)">`+P('M-17,-45 Q-22,-57 -12,-59 Q0,-63 12,-59 Q22,-57 17,-45 Q0,-51 -17,-45Z','#fffdf6')+P('M10,-59.5 Q22,-57 17,-45 L10,-47.5Z','#26336e',n_+' opacity=".2"')+P('M-16.5,-46 Q0,-52 16.5,-46 L16.5,-39.5 Q0,-45.5 -16.5,-39.5Z','#33458c','stroke-width="1.6"')+(b?'':v==='side'?P('M3,-42 Q14,-44 18,-39.5 Q24,-38 25,-34.5 Q15,-39 3,-39.5Z','#26336e','stroke-width="1.5"'):P(v==='fq'?'M-9,-41 Q4,-45 17,-41 Q20,-37.5 20,-35.5 Q4,-41 -11,-35.5 Q-14,-38.5 -9,-41Z':'M-13,-41 Q0,-45 13,-41 Q15,-37.5 14,-35.5 Q0,-41 -14,-35.5 Q-14,-38.5 -13,-41Z','#26336e','stroke-width="1.5"'))+(b?'':fst(x,-51.5,5,'#ffd84f',0,.6))+'</g>'});
 /* 船童睡帽 */
 O.night=P_(v=>{const m=v==='side'||v==='fq'?-1:1;return hr('#fbdcc0','6')(v)+P(`M${-15*m},-42 Q${-14*m},-58 ${2*m},-59 Q${20*m},-58 ${24*m},-36 Q${17*m},-46 ${13*m},-42 Q0,-48 ${-15*m},-42Z`,'#8f9fe0')+P(`M${-8*m},-53 Q${4*m},-50 ${15*m},-51`,'none','stroke="#fff6e2" stroke-width="2.4"')+P('M-16,-43 Q0,-50 16,-43 L16,-37.5 Q0,-44.5 -16,-37.5Z','#fff6e2','stroke-width="1.5"')+fst(24*m,-32,5.3,'#ffd84f',0,.6)});
 return H.HATS47=O})();
const stripe=(v,q='#5b74bd')=>[-16.5,-12.5,-8.5].map(y=>P(`M-6.5,${y} Q1,${y+2} ${v==='side'?6.5:8},${y}`,'none',`stroke="${q}" stroke-width="1.9"`)).join('');
const bib=(v,q)=>BKV(v)?P('M-6,-20 L5,-9 M6,-20 L-5,-9','none','stroke-width="3.6"')+P('M-6,-20 L5,-9 M6,-20 L-5,-9','none',`stroke="${q}" stroke-width="1.7"`):P(v==='side'?'M0,-17 H7 L8.5,-5 H-1Z':'M-5,-17 H7 L9,-5 H-7Z',q,'stroke-width="1.4"');
/* 手上的道具 */
const dbl=(d,q,w,o=2.4)=>P(d,'none',`stroke-width="${w+o}"`)+P(d,'none',`stroke="${q}" stroke-width="${w}"`);
const TL={rope:P('','none')+`<circle cy="4" r="7" fill="none" stroke-width="6"/><circle cy="4" r="7" fill="none" stroke="#e6c88f" stroke-width="3.4"/>`+dbl('M5,9 q6,3 5,9','#e6c88f',1.8),
 mal:`<g transform="rotate(24)">${dbl('M0,8 V-14','#d9a066',2)}${P('M-8,-24 H8 V-13 H-8Z','#8a5a3c','stroke-width="1.5"')}</g>`,
 bask:P('M-9,2 L-6,13 H8 L11,2Z','#c98f58','stroke-width="1.5"')+CI(-4,0,3.6,'#fff0a8','stroke-width="1.1"')+CI(4,-1,3.6,'#cfe0ff','stroke-width="1.1"')+dbl('M-8,2 Q1,-14 10,2','#c98f58',1.5),
 list:P('M-3,-10 H13 V11 H-3Z','#fff6e2','stroke-width="1.5"')+P('M0,-5 H10 M0,0 H10 M0,5 H6','none','stroke="#7f8fc8" stroke-width="1.5"')+P('M2,-12 H8 V-8 H2Z','#ffd84f','stroke-width="1.2"'),
 key:`<g transform="rotate(-18)">${dbl('M0,8 V-14','#ffd84f',2)}${P('M1,-13 h7 v3 h-3 v3 h-4Z','#ffd84f','stroke-width="1.3"')}${fst(0,11,6,'#ffd84f',0,.7)}</g>`,
 lolly:dbl('M0,10 V-8','#fff6e2',1.4)+CI(0,-13,6.5,'#ffb9a8','stroke-width="1.5"')+P('M0,-13 q3,-3 4,1 q-1,5 -5,4 q-5,-3 -3,-7','none','stroke="#fff" stroke-width="1.6"')};
const tool=(v,s)=>at(v,s);
/* A 條紋衫＋頭巾／B 吊帶褲＋藍漁夫帽／C 船塢工人 */
const DR=(v,o={})=>{const {ac,extra,...q}=o,k=ac||pk(['A','A','B','B','C']),sk=q.skin||pk(SKS),i=ri(0,2);
 const c=CLD({skin:sk,...(k==='A'?{wear:'B',shirt:pk(['#fffaf2','#f6e2ee','#e6f0fb'])}:k==='B'?{wear:'F',shirt:pk(['#fff0c8','#fffaf2','#f2d6e2'])}:{wear:'F',shirt:pk(['#c9d6f4','#f3dcb8','#d6e8dc'])}),...q});
 if(!('hat' in q))c.hat=k==='A'?HATN.scarf[sk][i]:k==='B'?HATN.straw[sk]:HATN.gogg[sk];
 return {...c,extra:(k==='A'?stripe(v,['#e0685f','#5b74bd','#5a9a86'][i]):bib(v,k==='B'?pk(['#5b74bd','#8d7cc0','#5a9a86']):'#b9824e'))+(extra||'')}};
OUTFITS[N]=o=>{if(o.top||o.plain)return o;const x=r();return x<.5?{...o,...DR(o.view||'side',{extra:o.extra})}:x<.8?{...o,...CLD()}:{...o,...VIS()}};
Q_.pn((cl,e)=>{const v=e.view||'fq';return act(0,0,1,{mood:2,...DR(v),...e},'nod')});
const base={bottom:'pants',hair:'#fffdfb',hs:0,plain:true};
const boO={...base,top:{sky:'F'},skin:'#fbdcc0',shirt:'#f6c98a',pants:'#5b74bd',hat:HATN.night};
const caO={...base,top:{sky:'A'},skin:'#fbdcc0',shirt:'#33458c',pants:'#fffaf2',hat:HATN.cap};
const keO={...base,top:{sky:'A'},skin:'#fbdcc0',shirt:'#c3afe6',pants:'#6f7fb4',hat:HT.one['#fbdcc0']['3']};
const suO={...base,top:{sky:'C'},skin:'#fbdcc0',shirt:'#f2b7c6',pants:'#6f7fb4',hat:HATN.candy};
const smO={...base,top:{sky:'A'},skin:'#c98a5e',shirt:'#f6c98a',pants:'#6f6a7a',hat:HATN.gogg['#c98a5e']};
const boy=(o={})=>PP(0,0,1,'side',o.pose||'hold',{...boO},{mood:o.mood??3,extra:o.bare?'':tool('side',TL.bask)},'nod');
const capt=(o={})=>PP(0,0,1,'side','hold',{...caO},{mood:o.mood??2,extra:[0,1,2].map(i=>CI(4,-15+i*3.6,1.2,'#ffd84f',n_)).join('')+P('M1,-30 Q8,-25.5 14,-30 Q14,-18 7,-14 Q0,-18 1,-30Z','#fffdfb','stroke-width="1.4"')+tool('side',TL.list)},'nod');
const keep=(o={})=>PP(0,0,1,'side','hold',{...keO},{mood:o.mood??3,extra:P('M-9,-20 Q0,-15 9,-20 L12,-10 Q0,-4 -11,-10Z','#5b74bd','stroke-width="1.5"')+CI(6,-14,2.2,'#ffe08a','stroke-width="1"')+`<circle cx="8.5" cy="-33" r="4.3" fill="none" stroke-width="1.5"/><path d="M4.2,-33.5 L-3,-35" fill="none" stroke-width="1.3"/>`+tool('side',TL.key)},'nod');
const sugar=()=>PP(0,0,1,'front','stand',{...suO},{arm:1,mood:3,extra:bib('front','#fff6e2')},'nod');
const wright=(x=0,y=0,d=1)=>PP(x,y,d,'side','hold',{...smO},{mood:3,extra:bib('side','#8a5a3c')+tool('side',TL.mal)},'nod');
/* 小雲：躲在漁網底下／全身暖金光、下著星星雨 */
const BD='M-26,-14 A10,10 0 0 1 -24,-31 A10.5,10.5 0 0 1 -11,-43 A12.5,12.5 0 0 1 12,-43 A10.5,10.5 0 0 1 24,-31 A10,10 0 0 1 26,-14 A9,9 0 0 1 10,-9 A10,10 0 0 1 -10,-9 A9,9 0 0 1 -26,-14Z';
const cloud=(q,d,m)=>P(BD,q)+P('M-26,-14 A9,9 0 0 0 -10,-9 A10,10 0 0 0 10,-9 A9,9 0 0 0 26,-14 A10,10 0 0 0 28,-24 Q16,-12 -26,-14Z',d,n_)+P(BD)+`<g stroke="none"><circle cx="-7" cy="-24" r="2.4" fill="${OL}"/><circle cx="8" cy="-24" r="2.4" fill="${OL}"/><circle cx="-6.2" cy="-24.8" r=".8" fill="#fff"/><circle cx="8.8" cy="-24.8" r=".8" fill="#fff"/><ellipse cx="-14" cy="-19" rx="4" ry="2.5" fill="#f4a0b4"/><ellipse cx="15" cy="-19" rx="4" ry="2.5" fill="#f4a0b4"/></g>`+P('M-3,-19 '+m,'none','stroke-width="1.7"');
const spk=(x,y,q)=>CI(x,y,f(q*2),'#ffe98f',n_+' opacity=".35"')+fst(x,y,q,'#fff3b8',x*3,.3);
const babyNet=()=>`<g class="bb47">${cloud('#fdeaf1','#eec3d5','q3.5,-2.5 7,0')}${P('M-31,-20 Q-20,-52 0,-53 Q22,-52 32,-20 Q16,-31 0,-31 Q-16,-31 -31,-20Z','#e8efff','fill-opacity=".45" stroke="#7f92cc" stroke-width="2.2"')}${P('M-22,-38 Q0,-30 23,-38 M-10,-51 L-16,-26 M10,-51 L17,-26 M0,-53 V-31','none','stroke="#7f92cc" stroke-width="1.5"')}<g class="tw47">${spk(31,-44,3.6)+spk(-33,-47,3.2)+spk(17,-61,3.6)}</g></g>`;
const babyStar=()=>`<g class="bb47">${CI(0,-28,40,'#ffeaa6',n_+' opacity=".3"')}${cloud('#fff3c4','#f0cf86','q3.5,5 7,0')}<g class="tw47">${[[-20,0,4.4],[-8,5,3.6],[5,1,4.4],[17,6,3.6],[31,-44,3.6],[-33,-47,3.4],[2,-64,4]].map(q=>spk(...q)).join('')}</g></g>`;
H.CH47={boO,caO,keO,suO,smO,boy,capt,keep,sugar,wright,babyNet,babyStar,DR,TL};

/* ================= 3. 物件與干擾物（使用者 12-24 定案） ================= */
for(const k in AR47)if(!ART[k])ART[k]=AR47[k];for(const k in OLDART47)if(!ART[k])ART[k]=OLDART47[k];
Object.assign(DECOY,DE47);
const OLD={star:{"id": "star", "name": "笑臉星星", "short": "星星", "r": 16, "rot": 30},bottle:{"id": "bottle", "name": "瓶中信", "short": "瓶中信", "r": 14, "rot": 25}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const nW='nW47',nE='nE47',kN='kN47',kS='kS47',sW='sW47',sE='sE47',is='is47',wS='wS47',eS='eS47';
/* regions：前 2 個露一角、第 3 個拿在手上、第 4 個融色（浮球、許願罐、月亮小船、星星糖的第 4 個會移動） */
LEVELS[N].types=[
 {id:'flo47',name:'玻璃浮球',short:'浮球',r:17,rot:8,regions:[wS,sE,is,eS]},
 {id:'wsh47',name:'星星許願罐',short:'許願罐',r:17,rot:6,regions:[nE,wS,nW,is]},
 {id:'mbo47',name:'月亮小船',short:'小船',r:17,rot:8,regions:[nW,eS,kS,sE]},
 {id:'can47',name:'星星糖紙袋',short:'星星糖',r:17,rot:8,regions:[kN,sW,wS,nE]},
 {id:'tak47',name:'章魚燒',short:'章魚燒',r:17,rot:6,regions:[kS,wS,eS,kN]},
 {id:'lif47',name:'橘色救生背心',short:'救生背心',r:17,rot:8,regions:[eS,sW,nW,is]},
 {id:'sig47',name:'手提訊號燈',short:'訊號燈',r:17,rot:5,regions:[nE,wS,sE,sW]},
 {id:'pla47',name:'船匠鉋刀',short:'鉋刀',r:17,rot:6,regions:[sE,nW,eS,kS]},
 {id:'rod47',name:'星星釣竿',short:'釣竿',r:18,rot:12,regions:[is,kS,wS,sW]},
 {id:'hbd47',name:'星星髮箍',short:'髮箍',r:17,rot:8,regions:[kN,nE,sW,wS]},
 old('star',[nW,eS,kN,sE]),
 old('bottle',[wS,is,nE,kS])];

/* ================= 4. 地面：夜空、海灣、月牙島、棧橋、星星踏板橋 ================= */
const PIER=[[845,1330,320],[860,1650,300]];
const BR=[[1200,1372,1330,1420,8],[1890,1330,1925,1110,0]];
const brS=([x1,y1,x2,y2,up])=>{const cx=(x1+x2)/2,cy=(y1+y2)/2-up,n=Math.max(2,Math.round(Math.hypot(x2-x1,y2-y1)/62)),S=[];for(let i=0;i<=n;i++){const t=i/n;S.push([(1-t)*(1-t)*x1+2*t*(1-t)*cx+t*t*x2,(1-t)*(1-t)*y1+2*t*(1-t)*cy+t*t*y2,i])}return S};
const LHP=[1500,640],MS=[1590,2470],CR={x:1130,y:2450,k:1.1};
let GR=null;
function ground(){if(!GR){Q_.seed(47);const rr=(a,b)=>a+Q_.R()*(b-a),pq=a=>a[Math.floor(Q_.R()*a.length)];
 let s=`<defs><linearGradient id="sky47" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2a62"/><stop offset=".5" stop-color="#2d3b7e"/><stop offset="1" stop-color="#3b4a92"/></linearGradient></defs><rect x="-230" y="0" width="2580" height="2980" fill="url(#sky47)" stroke="none"/>`;
 for(let i=0;i<34;i++){const x=rr(-200,2320),y=rr(20,2900),k=rr(1,3);s+=`<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" opacity=".4" stroke="none" fill="${pq(['#34458c','#43549c','#3a4183'])}"><ellipse rx="62" ry="13"/><ellipse cx="-16" cy="-9" rx="26" ry="13"/><ellipse cx="18" cy="-7" rx="21" ry="10"/></g>`}
 /* 星空：同色的小點合併成一條 path */const D=['','',''];for(let i=0;i<460;i++)D[i%3]+=cp(rr(-200,2320),rr(0,2900),rr(1.1,3.2));s+=D.map((d,i)=>`<path d="${d}" fill="${['#fff','#ffeeb8','#cfdcff'][i]}" opacity=".75" stroke="none"/>`).join('');
 for(const [x,y,k]of[[330,236,1],[1150,150,.8],[820,96,.55]])s+=`<g transform="translate(${x},${y}) scale(${k})" opacity=".8">${Q_.mstar(1.4)}</g>`;
 s+=Q_.bay(BAY);for(const k in ISL){const q=ISL[k];s+=Q_.isl(q.P,q.h,q.c,q.o,q.sty,q.cv)}
 PIER.forEach(([x,y,w])=>s+=Q_.spier(x,y,w));
 BR.forEach((b,j)=>brS(b).sort((a,c)=>a[1]-c[1]).forEach(([x,y,i])=>s+=TR(x,y,1,Q_.plank(i+j))));
 s+=`<g class="lt47">${Q_.beamL(LHP[0],LHP[1]-430)}</g>`;GR=s}
 return `<style>
.bb47{animation:bb47 1.7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes bb47{from{transform:translateY(0) scale(1,1)}to{transform:translateY(-5px) scale(1.030,.97)}}
.tw47{animation:tw47 1.5s ease-in-out infinite alternate}@keyframes tw47{from{opacity:.55}to{opacity:1}}
.bo47{animation:bo47 2.6s ease-in-out infinite alternate;transform-origin:0 0}@keyframes bo47{from{transform:translateY(0) rotate(-1.6deg)}to{transform:translateY(-5px) rotate(1.6deg)}}
.lt47{transition:opacity 1.2s}.off47{opacity:0}
</style><g transform="translate(${X0},0)" fill="none">${GR}</g>`}

/* ================= 5. 佈景 ================= */
const G2=s=>`<g fill="none" stroke="${OL}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
Object.assign(KIND,{crate47:{w:58,h:46,fn:()=>G2(Q_.crate())},barrel47:{w:46,h:46,fn:()=>G2(Q_.barrel(pk(['#8d7cc0','#5b74bd','#c98f58','#79a9a0'])))},coil47:{w:50,h:30,fn:()=>G2(Q_.coil())},bask47:{w:52,h:42,fn:()=>G2(Q_.basket())},lamp47:{w:26,h:92,fn:()=>G2(Q_.lamp(ri(58,72)))},gull47:{w:42,h:32,fn:()=>G2(Q_.gull())},
 walker47:{w:30,h:62,fn:()=>{const v=pickView();return act(0,0,r()<.5?1:-1,{view:v,pose:walkPose(v)},'step')}},
 kid47:{w:24,h:50,fn:()=>{const v=pickView();return `<g transform="scale(.82)">${act(0,0,r()<.5?1:-1,{view:v,pose:walkPose(v)},'step')}</g>`}},
 pair47:{w:58,h:62,fn:()=>act(-14,0,1,{view:pk(['side','fq']),pose:pk(['stand','reach']),mood:2},'nod')+act(14,0,-1,{view:pk(['side','fq']),pose:pk(['stand','reach']),mood:2},'nod')},
 look47:{w:28,h:62,fn:()=>{const v=pk(['bq','back','fq']);return act(0,0,r()<.5?1:-1,{view:v,pose:pk(['up','stand']),mood:3},'nod')}},
 carry47:{w:46,h:62,fn:()=>{const d=r()<.5?1:-1,k=pk(['rope','bask','bask','mal']);return PP(0,0,d,'side','hold',DR('side',{ac:k==='mal'?'C':pk(['A','B']),extra:tool('side',TL[k])}),{mood:2},'step')}}});
const DK=Object.keys(DE47);DK.forEach(k=>KIND[k]={w:36,h:38,fn:()=>T(0,-16,1,DE47[k])});
H.ANIMX[N]={walker47:['bob'],kid47:['bob'],look47:['nod'],carry47:['bob']};
['house47','nstall47','crate47','barrel47','coil47','bask47','tree43','bush43','mound43'].forEach(k=>OCCK.add(k));
const RL=(x,y,w,h)=>({x:x+X0,y,w,h});
Object.assign(REG,{nW47:RL(230,330,920,570),nE47:RL(1150,350,810,520),kN47:RL(90,900,900,460),kS47:RL(80,1360,850,520),sW47:RL(200,1880,880,700),sE47:RL(1080,2140,950,490),is47:RL(1290,1270,700,420),
 wS47:RL(60,700,364,1640),eS47:RL(1696,440,390,2180),ij47:RL(1800,910,290,180),ik47:RL(1825,1885,260,160),all47:RL(60,320,2020,2310)});
H.SCREG[N]=['nW47','nE47','kN47','kS47','sW47','sE47','is47','wS47','eS47'];
H.DECOYSKIP[N]=.12;
const Dc=(ids,w=.42)=>ids.map(k=>[k,w*.82]),GRS=[['bush43',.14],['mound43',.16]],DRS=[['crate47',.24],['barrel47',.24],['coil47',.14],['bask47',.16]];
Object.assign(POOL,{
 nW47:[...DRS,...GRS,['lamp47',.08],...Dc(['dwsh47','dmbo47','dpla47','dlif47','dbot47','dstar47'])],
 nE47:[...DRS,...GRS,['gull47',.08],...Dc(['dwsh47','dcan47','dsig47','dhbd47','drod47','dstar47'])],
 kN47:[...DRS,['mound43',.1],...Dc(['dcan47','dtak47','dhbd47','dstar47','drod47','dsig47'])],
 kS47:[...DRS,['mound43',.1],...Dc(['dtak47','dpla47','drod47','dflo47','dlif47','dhbd47'])],
 sW47:[...DRS,...GRS,['gull47',.06],...Dc(['dlif47','dsig47','drod47','dhbd47','dflo47','dcan47'])],
 sE47:[...DRS,['mound43',.12],...Dc(['dflo47','dpla47','dsig47','dstar47','dwsh47'])],
 is47:[['crate47',.2],['coil47',.16],['barrel47',.16],['mound43',.1],['gull47',.1],...Dc(['drod47','dlif47','dbot47','dwsh47'])],
 wS47:[...GRS,['crate47',.2],['barrel47',.14],...Dc(['dtak47','dbot47','dsig47','dhbd47','dflo47','drod47'],.5)],
 eS47:[...GRS,['crate47',.18],['barrel47',.16],...Dc(['dpla47','dlif47','dstar47','dtak47','dsig47','dflo47'],.5)],
 decor47:[['mound43',.5],['bask47',.3],['barrel47',.3],['gull47',.3]],dec47:Dc(DK,.9)});
Object.assign(VPLAN,{nW47:{walker47:4,chat:3,pair47:2,kid47:3,look47:2,carry47:1,handInHand:1},nE47:{walker47:4,chat:2,pair47:1,kid47:2,look47:4,benchPair:1},
 kN47:{walker47:5,chat:3,pair47:2,kid47:3,carry47:2,handInHand:1},kS47:{walker47:4,chat:3,pair47:2,kid47:2,carry47:2,dogWalk:1},
 sW47:{walker47:5,chat:3,pair47:2,kid47:3,carry47:3,carryBox:1},sE47:{walker47:4,chat:2,pair47:2,look47:3,carry47:3},is47:{walker47:3,chat:2,pair47:1,carry47:2,look47:1},
 wS47:{walker47:4,chat:2,kid47:2,look47:1,carry47:1},eS47:{walker47:4,chat:1,pair47:1,look47:2}});

const A=(x,y,w,h,k,svg,o)=>add(X(x),y,w,h,k,svg,o);
const big=sp=>{if(sp)sp.shapeHit=true;return sp};
const tryA=(x,y,w,h,k,svg,o)=>(!blockedL(x,y)&&canPlace(X(x),y,w,h,false,.6))?A(x,y,w,h,k,svg,o):null;
/* 故事固定位置：港長在進場的雲地、小雲在海灣小島的漁網旁、看守人在燈塔腳下 */
const FIX={giver:[X(880),2392],target:[X(1560),1566],helper:[X(1398),788]};
/* 會移動的東西（畫在最上層）：漁船、流星、吊臂、許願繩上的籃子 */
const BT=[{x:1575,y:1090,rx:120,ry:26,w:.24,p:0,c:0,k:2},{x:1330,y:1890,rx:96,ry:34,w:-.22,p:2,c:3,k:2},{x:1690,y:1905,rx:70,ry:20,w:.2,p:4,c:4,k:0}],
 MT={x:1640,y:1475,rx:452,ry:262,w:.13},RP=[{a:[1556,248],b:[1800,576],p:0},{a:[1444,248],b:[1200,576],p:2.4}];
const rpt=(q,t)=>{const cx=(q.a[0]+q.b[0])/2,cy=(q.a[1]+q.b[1])/2+52;return [(1-t)*(1-t)*q.a[0]+2*t*(1-t)*cx+t*t*q.b[0],(1-t)*(1-t)*q.a[1]+2*t*(1-t)*cy+t*t*q.b[1]]};
function structures(){
 mark(FIX.giver[0],FIX.giver[1],82,84,1);mark(FIX.helper[0],FIX.helper[1],82,80,1);mark(FIX.giver[0]+72,FIX.giver[1],70,70,1);mark(FIX.target[0],FIX.target[1],96,72,1);
 mark(X(CR.x+150),CR.y-60,120,90,1);PIER.forEach(([x,y,w])=>mark(X(x+w/2),y+56,w+30,70,1));BR.forEach(b=>brS(b).forEach(([x,y])=>mark(X(x),y+24,96,54,1)));
 /* ---- 許願燈塔 ---- */
 big(A(LHP[0],LHP[1],256,560,'light47',G2(Q_.light()),{say:pk(['許願燈塔：（一圈一圈慢慢轉，把每個願望都照一遍）','許願燈塔：「許願請小聲一點，星星已經聽到了。」'])}));
 [[-300,30],[300,30],[-190,96],[196,100]].forEach(([dx,dy],i)=>{A(LHP[0]+dx,LHP[1]+dy,22,104,'post47',G2(Q_.post()));A(LHP[0]+dx,LHP[1]+dy+2,14,14,'wish47',G2(TR(-dx,-dy-2,1,Q_.wish(Math.sign(dx)*56,-392,dx,dy-94,10))),{mark:false})});
 [[1180,744,1],[1610,780,-1],[1500,806,1],[1270,800,1],[1740,760,-1]].forEach(([x,y,d],i)=>tryA(x,y,60,62,'fan47',PP(-13*d,0,d,pk(['bq','fq']),pk(['up','stand']),i%2?VIS():CLD(),{mood:3},'nod')+PP(15*d,2,-d,'fq',pk(['reach','stand']),i%2?CLD():VIS(),{mood:3},'nod'),{say:['「你許了什麼願？」「說出來就不靈了⋯⋯好啦，是章魚燒。」','「掛高一點比較靈嗎？」「掛高一點比較難拿下來改。」','「聽說今晚有星星雨！」「那我要先借一把傘。」','「這張寫得好長。」「我把下輩子的也先寫了。」','「紙條飛走了！」「那表示它急著去實現。」'][i]}));
 /* ---- 月亮船塢 ---- */
 big(A(MS[0],MS[1],636,480,'moon47',G2(Q_.moonship()),{say:pk(['月亮船：（打了一個好長好長的呵欠）','月亮船：「輕一點敲，我怕癢。」'])}));
 big(A(CR.x,CR.y,100,270,'crane47',G2(TR(0,0,CR.k,Q_.crane())),{say:'吊臂：（嘎——嘎——）今天吊的東西特別輕，風一吹就晃。'}));
 A(1350,2520,62,70,'wright47',wright(),{say:'月亮船師傅：「月亮今天是彎的，不是我敲彎的！」'});
 [[1420,2560,1],[1660,2560,-1],[1840,2560,1],[1300,2250,1],[1960,2470,-1]].forEach(([x,y,d],i)=>tryA(x,y,62,62,'dock47',PP(-14*d,0,d,'side',pk(['reach','stand']),DR('side',{ac:'C'}),{mood:2},'nod')+PP(16*d,2,-d,'fq',pk(['reach','stand']),DR('fq'),{mood:3},'nod'),{say:['「這塊補丁要補哪裡？」「補在它上次撞到太陽的地方。」','「擦亮一點，今晚要出航。」「再擦就變滿月了。」','「船底刻了誰的名字？」「刻了每一個迷過路的人。」','「月亮船會暈船嗎？」「只有陰天的時候會。」','「換你爬梯子了。」「我昨天爬過⋯⋯好吧，那是前天。」'][i]}));
 /* ---- 星星夜市 ---- */
 const SS=['糖攤：「現拉的星星糖，會在嘴巴裡眨眼睛！」','點心攤：「剛出爐的雲朵餅，再等一下就飄走了。」','小燈攤：「這盞怕黑，買回去要陪它睡。」','點心攤：「星星不能吃，這個可以。」','糖攤：「甜的是黃色，酸的是藍色，紅色是驚喜。」','小燈攤：「買一盞，送一個好夢。」','小燈攤：「不亮？跟它說個笑話看看。」','點心攤：「排隊的人請往前一步，往後就掉下去了。」'];
 [[290,1040,0,0],[520,1026,2,1],[750,1040,3,2],[230,1300,4,1],[460,1312,5,0],[690,1300,1,2],[270,1596,2,2],[500,1612,0,1]].forEach(([x,y,c,k],i)=>big(A(x,y,150,130,'nstall47',G2(Q_.nstall(CL[c],k)),{say:SS[i]})));
 [[190,860,1096],[130,810,1366],[170,620,1668]].forEach(([a,b,y])=>{[a,b].forEach(x=>A(x,y,18,152,'pole47',G2(P('M-4.5,2 V-150 H4.5 V2Z','#8d7cc0')+CI(0,-153,5,'#fff3c4')),{sh:.5}));A((a+b)/2,y+2,14,14,'string47',G2(TR(-(a+b)/2,-y-2,1,Q_.strL(a,y-146,b,y-146,Math.round((b-a)/42)))),{mark:false})});
 A(400,1180,46,64,'sugar47',sugar(),{say:'星星糖老闆：「小心，這顆還會眨眼睛！」'});
 [[600,1190,1],[820,1200,-1],[330,1420,1],[580,1440,-1],[400,1730,1],[640,1740,1]].forEach(([x,y,d],i)=>tryA(x,y,62,62,'eat47',PP(-14*d,0,d,'fq',pk(['reach','hold']),i%2?VIS():CLD(),{mood:3},'nod')+PP(16*d,2,-d,'side',pk(['reach','stand']),i%2?DR('side'):VIS(),{mood:3},'nod'),{say:['「這個好吃嗎？」「我吃了三份才確定，好吃。」','「你的錢包呢？」「它說它也想逛夜市。」','「先吃甜的還是鹹的？」「先吃你的。」','「快點，慶典要開始了！」「再一口，最後一口。」','「老闆說買五送一。」「所以你買了十個？」','「這攤排好久。」「其實我們排的是垃圾桶。」'][i]}));
 /* ---- 雲朵屋 ---- */
 [[690,560,0,1],[960,490,1,1],[880,740,2,1],[460,760,3,1],[320,2010,1,1],[610,2230,0,1],[1870,560,3,.85],[1800,1420,0,.85],[1190,560,2,.88]].forEach(([x,y,c,k],i)=>big(A(x,y,138*k,150*k,'house47',G2(`<g transform="scale(${k})">${L_.house(96,84,['#8fa2dc','#a99adb','#7fa9cc','#c19acb'][c],['A1','A4','A1','A5','A4','A1','A4','A1','A4'][i],['#f3efff','#e9f0fb','#f8efe6','#efe9fb'][c])}</g>`),{say:['雲朵屋：主人出海撈星星，鑰匙放在花盆底下。','雲朵屋：窗戶亮著，有人在寫許願紙條。','雲朵屋：門口貼著「慶典中，明天再敲門」。','雲朵屋：屋裡傳來打呼聲，跟海浪同一個節拍。','雲朵屋：這戶人家的燈，永遠比月亮晚睡。','雲朵屋：聞起來有剛曬好的漁網味道。','雲朵屋：離燈塔最近，睡覺要戴眼罩。','小島上的雲朵屋：漁夫說，這裡聽得到星星落水的聲音。','雲朵屋：信箱裡塞滿了流星寄來的信。'][i]})));
 /* ---- 漁船碼頭 ---- */
 [[760,1960],[930,2180],[1470,1480]].forEach(([x,y],i)=>big(A(x,y,176,92,'netrack47',G2(Q_.netrack()),{say:['曬漁網的架子：網子上還黏著兩顆小星星。','曬漁網的架子：（滴下來的不是水，是一點一點的光）','曬漁網的架子：這張網補過很多次，底下好像有誰在發抖。'][i]})));
 [[1090,1200,0,1],[1100,1560,5,0],[2030,1735,2,2],[2050,1245,1,0]].forEach(([x,y,c,k],i)=>big(A(x,y,130,126,'boat47',`<g class="bo47" style="animation-delay:-${i*.7}s">${G2(Q_.boat(CL[c],k))}</g>`,{mark:false,say:['漁夫：「今天的星星特別滑，剛抓到就溜走了。」','漁夫：「噓——星星要睡著了才好撈。」','漁夫：「太小的要放回去，等它長大。」','漁夫：「我撈到一顆會打嗝的，放牠走了。」'][i]})));
 big(A(1310,1120,130,126,'boat47',`<g class="bo47" style="animation-delay:-1.5s">${G2(Q_.netter())}</g>`,{mark:false,say:'撒網的漁夫：「看我的——嘿！⋯⋯撈到自己的帽子。」'}));
 PIER.forEach(([x,y,w],j)=>{[14,w/2,w-14].forEach(q=>A(x+q,y+6,20,84,'lamp47',G2(Q_.lamp(58)),{mark:false}));[[.24,'「釣到了嗎？」「釣到一個願望，太小，放回去了。」'],[.74,'「船什麼時候回來？」「等網子裝滿，或是肚子餓。」']].forEach(([q,t],i)=>A(x+w*q,y+36,54,62,'pier47',PP(-13,0,1,pk(['fq','side']),pk(['stand','reach']),DR('fq',{ac:'A'}),{mood:2},'nod')+PP(14,2,-1,'fq',pk(['stand','up']),i%2?VIS():DR('fq',{ac:'B'}),{mood:3},'nod'),{mark:false,say:j?['「你看，那顆流星又繞回來了。」「它迷路了，跟我一樣。」','「水裡也有星星耶！」「那是倒影。⋯⋯咦，它游走了。」'][i]:t}))});
 BR.forEach((b,j)=>{const S=brS(b),q=S[Math.floor(S.length/2)];A(q[0],q[1]+8,28,60,'bridge47',act(0,0,j?1:-1,{view:pk(['side','fq']),pose:'walk',mood:3},'step'),{mark:false,say:['走星星橋的人：「踩五下，剛好五個角。」','走星星橋的人：「這顆會亮！那顆也會亮！」'][j]})});
 /* ---- 進場的雲地 ---- */
 [[700,2360,1],[1010,2478,-1],[640,2460,1],[860,2520,-1],[480,2260,1],[1080,2300,1]].forEach(([x,y,d],i)=>tryA(x,y,62,62,'crew47',PP(-14*d,0,d,'side','hold',DR('side',{ac:'A',extra:tool('side',TL.rope)}),{mood:3},'nod')+PP(17*d,2,-d,'fq',pk(['reach','up']),i%2?DR('fq'):VIS(),{mood:3},'nod'),{say:['「歡迎來到星星港！」「請小心腳邊，剛剛掉了一顆。」','「港長在點名。」「他每次都忘記點自己。」','「繩子要打幾個結？」「打到你忘記怎麼解。」','「聽說雷雲鼓場那朵小雲也來了。」「在哪裡？牠一直躲著。」','「慶典還缺什麼？」「缺一朵會下星星雨的雲。」','「今晚燈塔好亮。」「太亮了，星星都不好意思出來。」'][i]}));
 /* ---- 港口雜物、樹 ---- */
 [['crate47',560,900],['barrel47',610,890],['crate47',330,900],['coil47',860,900],['barrel47',980,820],['crate47',790,640],['bask47',1060,600],['barrel47',560,640],['crate47',1260,480],['coil47',1330,520],['crate47',1760,620],['barrel47',1690,500],['bask47',1610,470],['crate47',1840,660],['barrel47',160,1180],['crate47',380,1200],['crate47',860,1120],['barrel47',610,1180],['bask47',160,1420],['crate47',800,1460],['coil47',780,1560],['barrel47',390,1480],['crate47',140,1700],['barrel47',360,1770],['crate47',620,1830],['coil47',850,1830],['bask47',520,1900],['barrel47',180,1960],['crate47',460,2100],['coil47',760,2110],['crate47',900,2050],['barrel47',1040,2110],['crate47',420,2210],['bask47',780,2280],['barrel47',540,2400],['crate47',960,2300],['coil47',720,2500],['crate47',1000,2530],['barrel47',1080,2560],['crate47',1240,2570],['coil47',1230,2420],['barrel47',1280,2300],['crate47',1200,2210],['crate47',1960,2370],['barrel47',2010,2420],['coil47',1900,2380],['crate47',1560,2590],['bask47',1760,2590],['barrel47',1900,2560],['crate47',1400,1420],['barrel47',1660,1360],['coil47',1700,1600],['crate47',1880,1540],['barrel47',1400,1560],['crate47',1960,1010],['gull47',1880,980],['barrel47',1950,1980],['gull47',2010,1960],['crate47',1890,1970],['gull47',1240,750],['gull47',900,1420],['gull47',1120,2180]].forEach(([k,x,y])=>{const K=KIND[k];tryA(x,y,K.w,K.h,k,K.fn(),{sh:.6})});
 [[420,560],[560,470],[820,400],[1090,410],[1330,400],[1680,430],[1820,460],[1100,700],[1010,900],[650,800],[300,760],[260,920],[120,1080],[120,1500],[660,1500],[860,1500],[160,1840],[560,1760],[700,1900],[240,2130],[400,2360],[520,2500],[300,2200],[820,2430],[1160,2620],[1700,2620],[1440,2230],[1660,2250],[1860,2290],[2010,2520],[1420,1330],[1560,1310],[1820,1600],[1520,1640],[1980,1050],[2020,2000]].forEach(([x,y],i)=>{const k=i%4===1?'mound43':i%7===4?'bush43':'tree43',K=KIND[k];tryA(x,y,K.w,K.h,k,K.fn(),{sh:.6})});
 {let c=0;for(let i=0;i<900&&c<20;i++){const x=sr(80,2060),y=sr(340,2600);if(blockedL(x,y)||!canPlace(X(x),y,70,92,false,.7))continue;const kd=c%4===3?'mound43':c%6===4?'bush43':'tree43',K=KIND[kd];if(tryA(x,y,K.w,K.h,kd,K.fn(),{sh:.6}))c++}}
 holders();
}
/* 拿著東西的角色：每種 4 位，這一局的物件在其中一位手上，其他人拿很像的干擾物 */
const HOLD={
 flo47:{deco:'dflo47',say:'「綁在網子上，它就會幫你顧著海。」'},wsh47:{deco:'dwsh47',say:'「裝滿一罐，就可以許一個大的。」'},mbo47:{deco:'dmbo47',say:'「長大以後，我要換一艘真的！」'},
 can47:{deco:'dcan47',say:'「一口一顆，不可以一次倒進去。」'},tak47:{deco:'dtak47',say:'「呼——呼——還很燙！」'},lif47:{deco:'dlif47',say:'「穿好再上船，這是港長的規定。」'},
 sig47:{deco:'dsig47',say:'「長、短、短⋯⋯意思是『我肚子餓』。」'},pla47:{deco:'dpla47',say:'「刨下來的木屑，捲得跟頭髮一樣。」'},rod47:{deco:'drod47',say:'「釣星星要用什麼當餌？用耐心。」'},
 hbd47:{deco:'dhbd47',say:'「戴這個，走夜路不會撞到人。」'},star:{deco:'dstar47',say:'「它一直對我笑，我只好帶它回家。」'},bottle:{deco:'dbot47',say:'「漂了好久才漂到這裡，得好好收著。」'}};
function holders(){const Q=[];LEVELS[N].types.forEach(t=>{const h=HOLD[t.id];if(!h)return;t.regions.slice(0,4).forEach(k=>{const g=REG[k];
  for(let i=0;i<900;i++){const x=sr(g.x+16,g.x+g.w-16),y=sr(g.y+50,g.y+g.h-10);if(!canPlace(x,y,50,66,false,.85)||blocked(x,y))continue;if(Q.some(q=>Math.hypot(q[0]-x,q[1]-y)<104))continue;Q.push([x,y]);
   const d=r()<.5?1:-1,hx=d*13,hy=-25,dc=DE47[h.deco]||'',u=r();
   const sp=add(x,y,50,66,'h_'+t.id,PP(0,0,d,'side','hold',u<.5?DR('side'):u<.78?CLD():VIS(),{mood:2})+`<g class="hd47" opacity="0" transform="translate(${f(hx)},${f(hy)}) scale(.68)">${dc}</g>`,{sh:.9,say:h.say});if(sp){sp.hand=[hx,hy];sp.w=30}break}})})}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
const KEEP=/^(light47|post47|wish47|moon47|crane47|wright47|nstall47|pole47|string47|sugar47|house47|netrack47|boat47|lamp47|pier47|bridge47|storyGiver|storyTarget|storyHelper)$/;
function scatterAll(){const S=H.dbg.storySp();
 if(S){moveSp(S.giver,FIX.giver);moveSp(S.helper,FIX.helper);moveSp(S.target,FIX.target)}
 [['nW47',15],['nE47',14],['kN47',14],['kS47',14],['sW47',18],['sE47',15],['is47',9]].forEach(([k,n])=>scatter(k,POOL[k],2600,n));scatter('wS47',POOL.wS47,3400,16);scatter('eS47',POOL.eS47,4200,18);
 scatter('all47',POOL.decor47,3000,8);
 [['wS47',10],['eS47',12],['nW47',7],['nE47',7],['kN47',7],['kS47',6],['sW47',9],['sE47',8],['is47',5],['ij47',2],['ik47',2]].forEach(([k,n])=>scatter(k,POOL.dec47,2200,n));
 const SP=H.sprites;if(Array.isArray(SP))for(let i=SP.length-1;i>=0;i--){const q=SP[i];if(KEEP.test(q.kind)||/^story/.test(q.kind))continue;if(blocked(q.x,q.y)||q.y>Y1-4)SP.splice(i,1)}
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
if(H.CHATSAY)H.CHATSAY[N]={dots:['燈塔今晚特別亮，亮到星星都躲起來了。','聽說慶典少了一朵雲，港長急得名冊都拿反了。','月亮船明天出航，今天先把呵欠打完。','那顆流星繞了一整晚，好像在找停車位。','昨天撈到的星星，今天早上變成露水了。','夜市最裡面那攤最好吃，可是我不能告訴你。','小島的漁網底下，剛剛好像動了一下。','許願紙條寫太多字，會飛不高喔。'],
 heart:['我的願望不用寫，你已經站在這裡了。','等一下星星雨，我們共撐一把傘。','你比燈塔還亮，我一下就找到你了。'],
 note:['♪ 划呀划，划過銀河邊～','♪ 一閃一閃，跟著我回家～','（用船槳敲甲板打拍子）'],
 handInHand:['牽好，這裡的路會發光，很容易分心。','走慢一點，月亮還沒跟上來。'],dogWalk:['牠以為流星是別人丟的球。','牠剛剛對著月亮船汪了一聲，船也回了一聲。'],
 carryBox:['讓一讓！這箱星星還活蹦亂跳！','小心輕放，倒過來會變成流星。'],benchPair:['「你看，那顆在動。」「那是船。」「喔，那顆呢？」「也是船。」','坐在這裡，可以看到全世界最慢的流星。'],
 pair47:['「你今天撈了幾顆？」「七顆，放了八顆。」','「願望要寫名字嗎？」「要，不然星星會送錯。」','「聽說那朵小雲只會『叮』。」「叮也很好聽啊。」'],
 walker47:['沿著海灣走，一定走得到燈塔。','（一邊走一邊數腳邊的光點）','今晚不能早睡，會有好事發生。'],look47:['從這裡看，港口真的是一彎月亮耶。','銀河好近，好像伸手就撈得到。','天再暗一點就好了，星星會更多。'],
 carry47:['剛補好的，要趕快送去船塢。','借過借過，會眨眼睛！','這趟送完，我要去吃三份點心。']};
Object.assign(HOSTN,{house47:'雲朵屋',nstall47:'夜市攤位',crate47:'星星箱',barrel47:'星光木桶',coil47:'纜繩堆',bask47:'星星籃',gull47:'海鷗',lamp47:'路燈',tree43:'雲朵樹',bush43:'小花叢',mound43:'小雲丘'});
['house47','nstall47','crate47','barrel47','coil47','bask47','tree43','bush43','mound43'].forEach(k=>HOSTK.add(k));
H.OCCX[N]=.5;
H.SPOTS[N]={};Object.keys(HOLD).forEach(id=>H.SPOTS[N][id]=[['h_'+id,sp=>sp.hand]]);
const side_=(k,y=.04)=>[k,sp=>[pk([-.55,.55])*sp.w,-y*sp.h]],B_={};['house47','nstall47','crate47','barrel47','coil47','bask47','netrack47','bush43','mound43','tree43'].forEach(k=>B_[k]=side_(k));
const bl=(...a)=>a.map(k=>B_[k]);
H.BLEND[N]={flo47:bl('barrel47','netrack47','coil47'),wsh47:bl('bask47','crate47','nstall47'),mbo47:bl('bask47','crate47','barrel47'),can47:bl('crate47','nstall47','bask47'),tak47:bl('bask47','coil47','nstall47'),lif47:bl('barrel47','coil47','crate47'),sig47:bl('crate47','barrel47','house47'),pla47:bl('coil47','bask47','barrel47'),rod47:bl('netrack47','coil47','tree43'),hbd47:bl('nstall47','crate47','bush43'),star:bl('bask47','crate47','coil47'),bottle:bl('barrel47','crate47','tree43')};

/* ================= 6. 移動中的物件（使用者 12-24：星星漁船、流星、船塢吊臂、許願繩上滑動的籃子） ================= */
const OVID='mvo47';let MV=null;
const NSV='http://www.w3.org/2000/svg';
function dropOverlay(){const o=document.getElementById(OVID);if(o)o.remove()}
function mkOverlay(){dropOverlay();const fg=document.getElementById('fgSvg');if(!fg)return null;
 const o=document.createElementNS(NSV,'svg');o.id=OVID;o.setAttribute('viewBox',fg.getAttribute('viewBox'));o.style.cssText=fg.style.cssText;o.style.pointerEvents='none';fg.parentNode.insertBefore(o,fg.nextSibling);
 const g=document.createElementNS(NSV,'g');[['fill','none'],['stroke',OL],['stroke-width','2'],['stroke-linejoin','round'],['stroke-linecap','round']].forEach(([a,b])=>g.setAttribute(a,b));o.appendChild(g);return g}
/* 星星雨：第一次過關看完結局之後，天空一直飄；小故事第 4 步後也會開始下 */
const FKEY='townhunt-rain47',rainOn=()=>{try{return !!localStorage.getItem(FKEY)}catch(_){return false}};
const rainSvg=()=>{let s='';const q=H.mulberry32(4747);for(let i=0;i<22;i++){const x=X(20+i*97+q()*40),d=13+q()*9;s+=`<g transform="translate(${f(x)},-80)"><g class="rn47" style="animation-duration:${d.toFixed(1)}s;animation-delay:-${(q()*d).toFixed(1)}s"><path d="M16,-54 L2,-6" stroke="#fff3c0" stroke-width="2.4" opacity=".55"/><circle r="3.4" fill="${['#fff6cf','#cfe0ff','#ffe9a8'][i%3]}" stroke="none"/><circle r="8" fill="#fff3b8" opacity=".25" stroke="none"/></g></g>`}return s};
if(!document.getElementById('rn47css')){const st=document.createElement('style');st.id='rn47css';st.textContent='.rn47{animation:rn47 16s linear infinite;will-change:transform}@keyframes rn47{from{transform:translate(260px,0)}to{transform:translate(-260px,2900px)}}';document.head.appendChild(st)}
function moverStart(){try{if(H.scene()!==N)return;const lay=mkOverlay();if(!lay)return;const its=H.items();
 const hands=H.sprites.filter(sp=>sp.hand&&/^h_/.test(sp.kind)).map(sp=>[sp.x+sp.hand[0],sp.y+sp.hand[1]]),hd=i=>Math.min(1e9,...hands.map(h=>Math.hypot(i.x-h[0],i.y-h[1])));
 const pick=id=>{const c=its.filter(i=>i.t.id===id&&!i.occ&&!i.found);if(!c.length)return null;c.sort((a,b)=>hd(b)-hd(a));return c[0]};
 const mk=s=>{const g=document.createElementNS(NSV,'g');g.innerHTML=s;lay.appendChild(g);return g},dcy=(k,y=0,s=.72)=>`<g transform="translate(0,${y}) scale(${s})">${DE47[k]}</g>`;
 const M={t0:performance.now(),stp:-1},flo=pick('flo47'),wsh=pick('wsh47'),mbo=pick('mbo47'),can=pick('can47');Q_.seed(79);
 M.rn=mk('');if(rainOn()){M.rn.innerHTML=rainSvg();M.rain=1}
 M.bt=BT.map((q,i)=>({...q,it:i?null:flo,g:mk(G2(Q_.boat(CL[q.c],q.k,0))),d:mk(i===1?dcy('dflo47'):i===2?dcy('drod47'):'')}));
 M.mt=[0,1].map(i=>({it:i?null:wsh,p:i*Math.PI,g:mk(Q_.mstar(1.6)),d:mk(i?dcy('dwsh47'):'')}));
 M.cr={it:mbo,g:mk('<path d="M0,0 V96" stroke-width="2.6"/>')};
 const bk=P('M-17,-6 L-12,14 H12 L17,-6Z','#c98f58')+P('M-14,3 Q0,9 14,3','none','stroke-width="1.4"')+P('M-15,-6 L0,-38 L15,-6','none','stroke-width="1.8"')+CI(0,-39,3.6,'#8a97c9');
 M.rp=RP.map((q,i)=>({...q,it:i?null:can,d:mk(i?dcy('dcan47'):''),g:mk(bk)}));
 M.its=[flo,wsh,mbo,can].filter(Boolean);
 M.its.forEach(it=>{it.how='move';it.rot=0;if(!it.el)return;const sc=((it.el.getAttribute('transform')||'').match(/scale\([^)]*\)/)||['scale(.8)'])[0];it._s=sc;it._c=mk(ART[it.t.id]||'');it._c.setAttribute('transform',`translate(${f(it.x)},${f(it.y)}) ${sc}`);it.el.style.visibility='hidden'});
 /* 糖果袋放在籃子裡：籃子畫在前面 */M.rp.forEach(q=>lay.appendChild(q.g));
 MV=M;requestAnimationFrame(moverTick)}catch(e){console.error(e)}}
const setIt=(it,x,y)=>{if(!it||it.found)return;it.x=x;it.y=y;if(it._c)it._c.setAttribute('transform',`translate(${f(x)},${f(y)}) ${it._s}`)};
function settle(it){if(it._done)return;it._done=1;if(it._c){it._c.remove();it._c=null}if(it.el){const tr=it.el.getAttribute('transform')||'';it.el.setAttribute('transform',tr.replace(/translate\([^)]*\)/,`translate(${f(it.x)},${f(it.y)})`).replace(/rotate\([^)]*\)/,'rotate(0)'));it.el.style.visibility=''}}
const mv=(g,x,y,e='')=>g.setAttribute('transform',`translate(${f(x)},${f(y)})${e}`);
function moverTick(now){const M=MV;if(!M||H.scene()!==N||!document.getElementById(OVID)){if(H.scene()!==N)dropOverlay();return}
 const t=(now-M.t0)/1000;M.its.forEach(it=>{if(it.found)settle(it)});
 M.bt.forEach(q=>{const a=t*q.w+q.p,x=X(q.x)+Math.cos(a)*q.rx,y=q.y+Math.sin(a)*q.ry,b=Math.sin(t*1.3+q.p)*2;q.cx=x;q.cy=y;mv(q.g,x,y,` rotate(${f(b)})`);const ix=x+30,iy=y-42+b;setIt(q.it,ix,iy);mv(q.d,ix,iy)});
 M.mt.forEach(q=>{const a=-t*MT.w+q.p+2,x=X(MT.x)+Math.cos(a)*MT.rx,y=MT.y+Math.sin(a)*MT.ry,g=Math.atan2(-Math.cos(a)*MT.ry,Math.sin(a)*MT.rx)*57.2958;q.x=x;q.y=y;mv(q.g,x,y,` rotate(${f(g+180+32)}) scale(.62)`);setIt(q.it,x,y);mv(q.d,x,y)});
 {const q=M.cr,a=Math.sin(t*.9)*.36,x0=X(CR.x+136*CR.k),y0=CR.y-256*CR.k;mv(q.g,x0,y0,` rotate(${f(-a*57.2958)})`);setIt(q.it,x0+Math.sin(a)*114,y0+Math.cos(a)*114)}
 M.rp.forEach(q=>{const u=.12+.56*(.5-.5*Math.cos(t*.34+q.p)),[x,y]=rpt(q,u),w=Math.sin(t*1.6+q.p)*3;q.x=X(x);q.y=y+38;mv(q.g,X(x),y+38,` rotate(${f(w)})`);setIt(q.it,X(x),y+26);mv(q.d,X(x),y+26)});
 /* 小故事：第 4 步後燈塔的燈關掉、開始下星星雨 */const s=H.dbg.step?H.dbg.step():0,on=s>=4?1:0;if(on!==M.stp){M.stp=on;document.querySelectorAll('#bg .lt47').forEach(e=>e.classList.toggle('off47',!!on));if(on&&!M.rain){M.rain=1;M.rn.innerHTML=rainSvg()}}
 requestAnimationFrame(moverTick)}
H.NGHOOKS.push(sc_=>{MV=null;if(sc_!==N){dropOverlay();return}setTimeout(()=>{moverStart();try{const its=H.items();H.sprites.forEach(sp=>{if(!sp.hand||!/^h_/.test(sp.kind))return;const e=document.querySelector(`#bg [data-n="${sp.n}"] .hd47`);if(e)e.setAttribute('opacity',its.some(i=>!i.found&&i.how!=='move'&&Math.hypot(i.x-sp.x-sp.hand[0],i.y-sp.y-sp.hand[1])<8)?0:1)})}catch(e){console.error(e)}},110)});
H.MV47=()=>MV;

/* ================= 7. 小故事「星星雨少了一朵雲」 ================= */
STORIES[N]={title:'星星雨少了一朵雲',who:'港長',giver:()=>capt(),target:babyNet,tw:78,th:68,helper:()=>keep(),hw:46,hh:72,
 ask:'港長：星星雨慶典就要開始了！\n名冊上的雲都到了，\n只剩最後一格還空著⋯⋯\n你幫我找找是哪一朵，好嗎？',
 need:'小雲：噓⋯⋯我只是來看熱鬧的。\n我只會「叮」，光點又這麼小，\n港口這麼亮，誰看得見呢？\n（燈塔腳下，好像有位看守人。）',
 got:'燈塔看守人：看不見，是因為我的燈太亮啦！\n來，鑰匙借你轉一下。\n一、二、三，關燈！',
 ok:'小雲：哇，暗下來了⋯⋯咦，我的光點！\n一顆、兩顆、好多顆⋯⋯\n原來我下的是星星雨！',
 reunion:{fly:true,gap:70,card:()=>`<g transform="translate(94,204) scale(2.150)">${H.STORIES[47].giver()}</g><g transform="translate(212,188) scale(1.6)">${babyStar()}</g>`,after:()=>`<g transform="translate(0,-4)">${babyStar()}</g>`,say:'港長：最後一格，等的就是你！\n名字我早就寫好了，\n就寫「小雲」。'}};

/* ================= 8. 過場：坐上星星漁船，沿著銀河航行 ================= */
HERE[N]=HERE[43]||HERE[2]||[240,190];
const PVs=()=>{Q_.seed(9);return `<defs><linearGradient id="pv47" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2a62"/><stop offset="1" stop-color="#4a5cb0"/></linearGradient></defs><rect width="120" height="84" fill="url(#pv47)"/><g fill="none" stroke="${OL}" stroke-linejoin="round" stroke-linecap="round"><path d="${[[12,12],[34,8],[52,20],[80,10],[70,26],[20,28]].map(q=>cp(q[0],q[1],1.3)).join('')}" fill="#fff6cf" stroke="none"/><path d="M0,56 Q60,46 120,56 V84 H0Z" fill="#6a86d3" stroke="none"/><path d="${cp(8,80,15)+cp(26,74,13)+cp(12,64,12)+cp(44,82,12)+cp(62,86,12)}" fill="#c7d0ee" stroke="none"/><path d="${cp(100,62,12)+cp(114,60,13)+cp(88,65,9)}" fill="#c7d0ee" stroke="none"/><g transform="translate(103,62) scale(.092)" stroke-width="7">${Q_.light()}</g><g transform="translate(60,68) scale(.3)" stroke-width="3.5">${Q_.boat(CL[0],2,0)}</g><g transform="translate(19,76) scale(.2)" stroke-width="4.5">${Q_.nstall(CL[2],0)}</g></g>`};
H.PV47=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true">${PVs()}</svg>`;
RIDES.star47={text:'坐穩囉！沿著銀河，往星星港出發～',every:460,ms:5800,tick:k=>{try{if(k<11&&k%2===0)tone([523,659,587,784,698,880][k/2%6],.3,'sine',.035);if(k%3===0)tone(196,.4,'sine',.02,.05);if(k===10)[523,659,784,1047].forEach((q,i)=>tone(q,.3,'triangle',.045,i*.12))}catch(_){}},
 svg:()=>{Q_.seed(12);const me=act(0,0,1,{view:'side',pose:'up',...VIS({shirt:'#c4573a'}),hs:0,hair:'#7a4a2a',skin:'#f0c8a4',hat:-1,mood:3}),b0=Q_.boat(CL[1],0,0),hull=b0.slice(b0.lastIndexOf('<path d="M-66,-32 Q-52,4 -28,4 H28'));
  const i=b0.indexOf('<g transform="translate(-28'),e=b0.indexOf('<path d="M-66,-32'),bt=b0.slice(0,i)+TR(-32,-12,.95,boy({mood:3}))+TR(18,-12,.95,me)+b0.slice(e);
  const riv=k=>`<path d="M-460,330 q115,-46 230,0 t230,0 t230,0 t230,0 t230,0 t230,0 t230,0 V760 H-460Z" fill="${k}"/>`,st=(n,y0,h,R)=>{let d='';const q=H.mulberry32(n);for(let i=0;i<26;i++)d+=cp(q()*400,y0+q()*h,R*(.6+q()));return d};
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><style>
.dkx47{animation:dkx47 5.8s linear both}@keyframes dkx47{0%{opacity:0}28%{opacity:1}100%{opacity:1}}
.wa47{animation:wa47 3s linear infinite}@keyframes wa47{from{transform:translateX(0)}to{transform:translateX(-460px)}}.wa47.w2{animation-duration:4.6s}.wa47.w3{animation-duration:2.2s}
.sx47{animation:sx47 9s linear infinite}@keyframes sx47{from{transform:translateX(0)}to{transform:translateX(-400px)}}
.bx47{animation:bx47 1.3s ease-in-out infinite alternate}@keyframes bx47{from{transform:translateY(5px) rotate(-3deg)}to{transform:translateY(-7px) rotate(3deg)}}
.lx47{animation:lx47 2.2s ease-out 3.3s both}@keyframes lx47{from{transform:translate(260px,30px) scale(.6)}to{transform:translate(0,0) scale(1)}}
.mx47{animation:mx47 1.9s ease-in 1.5s both}@keyframes mx47{from{transform:translate(260px,-160px);opacity:0}15%{opacity:1}85%{opacity:1}to{transform:translate(-420px,220px);opacity:0}}
</style><defs><linearGradient id="ra47" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4f90"/><stop offset="1" stop-color="#9a8cc4"/></linearGradient><linearGradient id="rb47" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2458"/><stop offset="1" stop-color="#3b4a92"/></linearGradient></defs>
<rect width="400" height="600" fill="url(#ra47)"/><rect class="dkx47" width="400" height="600" fill="url(#rb47)"/>
<g class="sx47"><path d="${st(3,20,300,2)}" fill="#fff6cf"/><path transform="translate(400,0)" d="${st(3,20,300,2)}" fill="#fff6cf"/></g>
<g class="mx47"><g transform="translate(210,130) scale(.7)">${Q_.mstar(1.6)}</g></g>
<g stroke="${OL}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none"><g class="lx47"><path d="${cp(250,356,34)+cp(290,346,40)+cp(336,350,42)+cp(384,354,36)}" fill="#c7d0ee" stroke="none"/><g transform="translate(318,340) scale(.42)">${Q_.light()}</g></g></g>
<g stroke="none"><g class="wa47 w2">${riv('#4c62b8')}</g><g transform="translate(0,46)"><g class="wa47">${riv('#6a86d3')}</g></g></g>
<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none"><g transform="translate(176,420) scale(1.750)"><g class="bx47">${bt}</g></g></g>
<g stroke="none"><g transform="translate(0,100)"><g class="wa47 w3">${riv('#8fabe8')}</g></g><g class="sx47" style="animation-duration:3s"><path d="${st(8,470,120,3)}" fill="#fff6cf"/><path transform="translate(400,0)" d="${st(8,470,120,3)}" fill="#fff6cf"/></g></g></svg>`}};

/* ================= 9. 系列結局：第一次過關播一次，之後天空一直飄星星雨 ================= */
const pal=(n,fb)=>{try{const s=H.STORIES[n]&&H.STORIES[n].giver;if(s)return s()}catch(_){}return fb()};
function finale(){try{if(document.getElementById('fin47'))return;const d=document.createElement('div');d.id='fin47';d.className='overlay';d.style.background='linear-gradient(#10173d,#3b4a92)';Q_.seed(5);
 let rn='';const q=H.mulberry32(77);for(let i=0;i<34;i++){const x=q()*430,u=2.2+q()*1.8;rn+=`<g transform="translate(${f(x)},-30)"><g class="frn47" style="animation-duration:${u.toFixed(2)}s;animation-delay:${(6.6+q()*2.4).toFixed(2)}s"><path d="M8,-30 L1,-4" stroke="#fff3c0" stroke-width="2" opacity=".7"/>${fst(0,0,4+i%3*1.5,['#ffe08a','#fff6cf','#cfe0ff','#ffd0b0'][i%4],i*21,.2)}</g></g>`}
 const F=[[52,()=>pal(43,()=>PP(0,0,1,'side','up',CLD(),{mood:3},'nod')),1],[116,()=>pal(44,()=>PP(0,0,1,'side','up',CLD(),{mood:3},'nod')),1],[284,()=>pal(45,()=>PP(0,0,1,'side','up',CLD(),{mood:3},'nod')),-1],[346,()=>pal(46,()=>PP(0,0,1,'side','up',CLD(),{mood:3},'nod')),-1]];
 const hill=(y,c)=>`<path d="${[-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10].map(i=>cp(i*68,y+Math.abs(i%2)*10,46+Math.abs(i%3)*8)).join('')} M-400,${y+8} H800 V1500 H-400Z" fill="${c}" stroke="none"/>`;
 let sk='';for(let i=0;i<70;i++)sk+=cp(q()*400,q()*430,.8+q()*1.5);
 d.innerHTML=`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><svg viewBox="0 0 400 560" style="width:min(100vw,440px);max-height:74vh;overflow:visible;transition:max-height .5s"><style>
.flt47{animation:flt47 1s ease-in 1.5s both}@keyframes flt47{from{opacity:1}to{opacity:0}}
.fup47{animation:fup47 2.6s ease-in-out 3s both}@keyframes fup47{from{transform:translate(0,0) scale(1)}to{transform:translate(20px,-280px) scale(1.5)}}
.fgo47{opacity:0;animation:fgo47 1.3s ease-out 5.2s both}@keyframes fgo47{from{opacity:0}to{opacity:1}}
.fpk47{animation:fpk47 .6s linear 5.4s both}@keyframes fpk47{from{opacity:1}to{opacity:0}}
.frn47{opacity:0;animation:frn47 3s linear infinite}@keyframes frn47{0%{transform:translate(50px,0);opacity:0}8%{opacity:1}88%{opacity:1}100%{transform:translate(-60px,540px);opacity:0}}
.fpl47{opacity:0;animation:fpl47 .8s ease-out both}@keyframes fpl47{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.ftx47{opacity:0;animation:ftx47 .6s ease-out both}@keyframes ftx47{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
</style>
<path d="${sk}" fill="#fff6cf" opacity=".8"/>
<g stroke="${OL}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none"><g transform="translate(330,470) scale(.42)">${Q_.light().replace(/<g class="lt47">/g,'<g class="flt47">')}<g class="flt47">${CI(0,-430,170,'#ffeaa6',n_+' opacity=".25"')}</g><path class="fgo47" style="animation-delay:1.5s" d="M-42,-388 V-470 H42 V-388 A42,9 0 0 1 -42,-388Z" fill="#26336e" opacity=".8"/></g></g>${hill(480,'#8f9cd0')}
<g>${rn}</g>
<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none">
<g transform="translate(200,420)"><g class="fup47"><g class="fpk47">${cloud('#fdeaf1','#eec3d5','q3.5,2 7,0')}</g><g class="fgo47"><circle cy="-28" r="64" fill="#ffeaa6" opacity=".2" stroke="none"/>${babyStar()}</g></g></g>
${F.map(([x,g,s],i)=>`<g transform="translate(${x},510)"><g class="fpl47" style="animation-delay:${7.4+i*.25}s"><g transform="scale(${1.250*s},1.250)">${g()}</g></g></g>`).join('')}
<g transform="translate(166,528) scale(1.3)">${act(0,0,1,{view:'back',pose:'up',...VIS({shirt:'#c4573a',scarf:undefined}),hs:0,hair:'#7a4a2a',skin:'#f0c8a4',hat:-1},'nod')}</g><g transform="translate(228,528) scale(-1.3,1.3)">${capt({mood:3})}</g></g>
</svg><div id="fin47t" style="color:#fff6e0;text-align:center;font-size:17px;line-height:1.7;max-width:330px;padding:6px 14px;min-height:5.2em"></div></div>`;
 document.body.appendChild(d);
 const LINES=[[0,'燈塔的燈關掉了，整個港口都安靜下來⋯⋯'],[2900,'小雲深深吸了一口氣，飛到最高、最高的地方。'],[5300,'小雲：「原來我下的，是<b>星星雨</b>！」'],[7800,'前面遇過的朋友們都來了，大家一起抬頭看。'],[11200,'']];
 const tx=d.querySelector('#fin47t');LINES.forEach(([t,s])=>setTimeout(()=>{if(!document.getElementById('fin47'))return;if(s){tx.innerHTML=`<span class="ftx47" style="display:inline-block">${s}</span>`;try{[523,659,784].forEach((q,i)=>tone(q,.18,'sine',.035,i*.08))}catch(_){}}},t));
 setTimeout(()=>{if(document.getElementById('fin47'))try{[523,659,784,1047,1319,1568].forEach((q,i)=>tone(q,.34,'triangle',.045,i*.13))}catch(_){}},5400);
 setTimeout(()=>{if(!document.getElementById('fin47'))return;d.querySelector('svg').style.maxHeight='46vh';tx.innerHTML=`<div class="pcard" style="padding:16px;color:#3a2a20;text-align:center"><b style="display:block;font-size:19px;margin-bottom:6px">小雲的故事　完</b><span style="font-size:15px;line-height:1.6">雲上小鎮、彩虹工坊、天空圖書館、雷雲鼓場、星星港⋯⋯<br>謝謝你陪小雲找到自己的天氣。<br><span style="color:#7a6a8a">（以後抬頭看到流星，說不定就是牠在打招呼。）</span></span><br><button class="pbtn" id="fin47ok" style="margin-top:12px">好</button></div>`;d.querySelector('#fin47ok').onclick=()=>{d.remove();const M=MV;if(M&&M.rn&&!M.rain){M.rain=1;M.rn.innerHTML=rainSvg()}}},11200)}catch(e){console.error(e)}}
H.WIN47=finale;
H.NGHOOKS.push(sc_=>{if(sc_!==N)return;const iv=setInterval(()=>{if(H.scene()!==N){clearInterval(iv);return}const g=H.game&&H.game();if(g&&!g.running&&H.items().length&&H.items().every(i=>i.found)){clearInterval(iv);if(!rainOn()){try{localStorage.setItem(FKEY,'1')}catch(_){}setTimeout(finale,2600)}}},800)});
if(H.RESETKEYS&&!H.RESETKEYS.includes(FKEY))H.RESETKEYS.push(FKEY);

/* ================= 10. 彩蛋 ================= */
const prevHook=H.TAPHOOKS[N];
const burst=(x,y,s,ms=1100,to=-90)=>{const fx=document.getElementById('fx');if(!fx)return;const g=document.createElementNS(NSV,'g');g.innerHTML=`<g transform="translate(${f(x)},${f(y)})" stroke="${OL}" stroke-width="2" stroke-linejoin="round"><g>${s}</g></g>`;fx.appendChild(g);const e=g.firstChild.firstChild;if(e.animate)e.animate([{transform:'translateY(0)',opacity:1},{transform:`translateY(${to}px)`,opacity:0}],{duration:ms,fill:'forwards'});setTimeout(()=>g.remove(),ms)};
const hop=(sp,s=.8)=>{const e=document.querySelector(`#bg [data-n="${sp.n}"]>g`);if(e&&e.animate)e.animate([{transform:'scale(1,1)'},{transform:`scale(${2-s-.06},${s})`},{transform:'scale(.95,1.080)'},{transform:'scale(1,1)'}],{duration:420})};
const tw=(L,v=.04)=>{try{L.forEach((q,i)=>tone(q,.14,'sine',v,i*.08))}catch(_){}};
H.TAPHOOKS[N]=(x,y)=>{let hit=null;try{hit=H.dbg.pick?H.dbg.pick(x,y):null}catch(_){}
 if(hit&&/^story/.test(hit.kind))return prevHook?prevHook(x,y):false;
 /* 藏著幸運草的東西先讓引擎處理，不要被彩蛋吃掉 */
 try{const cl=H.dbg.clover?H.dbg.clover():{};if(hit&&[cl.story,cl.bonus].some(c=>c&&!c.revealed&&!c.found&&c.host===hit))return prevHook?prevHook(x,y):false}catch(_){}
 if(H.items().some(i=>!i.found&&Math.hypot(i.x-x,i.y-y)<30))return prevHook?prevHook(x,y):false;
 const M=MV;
 if(M){if(M.mt.some(q=>Math.hypot(q.x-x,q.y-y)<34)){tw([1047,1319,1568,2093],.03);toast(pk(['流星：「借過借過，我快遲到了！」','流星：（咻——留下一串亮晶晶的尾巴）']),1300);return true}
  const b=M.bt.find(q=>Math.abs(q.cx-x)<62&&y<q.cy+10&&y>q.cy-116);if(b){tw([392,494],.04);toast(pk(['漁夫：「嘿咻，嘿咻，跟著星星划！」','漁夫：「今晚風平浪靜，連魚都在看星星。」']),1300);return true}
  if(M.rp.some(q=>Math.hypot(q.x-x,q.y-y)<28)){tw([659,784,988],.03);toast(pk(['小籃子：（咻——順著許願繩滑下去）','小籃子：（叩、叩，把願望一張一張送上去）']),1300);return true}}
 if(hit&&hit.kind==='light47'){tw([523,784,1047],.04);[-60,0,60].forEach((d,i)=>burst(hit.x+d,hit.y-440,fst(0,0,11,'#ffe08a',d),1200,-60-i*24))}
 if(hit&&hit.kind==='moon47')tw([330,262,196],.05);
 if(hit&&(hit.kind==='crate47'||hit.kind==='bask47'||hit.kind==='barrel47')){hop(hit);tw([784,988],.04);burst(hit.x,hit.y-34,fst(0,0,8,'#fff0a8',12),900,-60);toast(pk(['叮！一顆小星星跳出來，又跳回去了。','裡面的星星擠來擠去，好像在搶位子。','（輕輕敲一下，亮了一下）']),1000);return true}
 if(hit&&hit.kind==='gull47'){hop(hit);try{tone(880,.1,'triangle',.05);tone(660,.16,'triangle',.05,.1)}catch(_){}toast(pk(['海鷗：「嘎？」（以為你手上有章魚燒）','海鷗：（歪頭看你，又歪另一邊）']),1100);return true}
 if(hit&&hit.kind==='mound43'){hop(hit,.7);tw([392,587],.05);toast(pk(['啵！小雲丘彈了一下。','軟綿綿的——裡面藏著一點星光。']),1100);return true}
 return prevHook?prevHook(x,y):false};
})();

/* ================= 11. 入口：雷雲鼓場（第 46 關）東邊小雲島南岸，睡帽船童的星星漁船（第 46 關 2 星後） ================= */
(function(){const H=window.TH;if(!H)return;const N=47,FROM=46;if(!H.LEVELS[N]||!H.CH47)return;const {OL}=H,Q_=H.LIB47,CH=H.CH47;
const EX={x:2345,y:842};
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([EX.x,EX.y+8,170,120]);
const svg=found=>{Q_.seed(21);const b=Q_.boat(Q_.CL[1],0,0),i=b.indexOf('<g transform="translate(-28'),e=b.indexOf('<path d="M-66,-32');
 return `<style>.ex47{animation:ex47 2.4s ease-in-out infinite alternate;transform-origin:0 0}@keyframes ex47{from{transform:translateY(0) rotate(-1.5deg)}to{transform:translateY(-5px) rotate(1.5deg)}}</style><g class="ex47" stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none">${b.slice(0,i)}<g transform="translate(-30,-12) scale(.95)">${CH.boy({mood:3})}${found?'':`<g class="qbob" transform="translate(-14,0)">${H.bubble(14,-74,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`}</g>${b.slice(e)}</g>`};
const pv=()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV47?H.PV47():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 12 120 70" preserveAspectRatio="xMidYMid slice"')}</div>`;
H.EXITS[N]={x:EX.x,y:EX.y,w:128,h:122,svg,ask:{pv,title:'要搭星星漁船嗎？',
 text:'戴睡帽的船童：「我是從<b>星星港</b>來送貨的，剛好要回去。<br>你也在找一朵會冒小光點的雲嗎？今晚港口有慶典，說不定牠也去了喔！<br>船很小，可是銀河很寬，不會撞到。」',
 again:'船童：「你又來啦！我幫你留了靠窗的位子。」',
 go:'⛵ 跟著銀河出發',wait:'之後再說',waitMsg:'船童：「沒關係，我先補個覺⋯⋯呼。」'}};
})();
