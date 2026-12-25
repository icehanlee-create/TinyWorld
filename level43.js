/* 第 44 關以後會先載入這個檔（levels.js 的 pre），重複載入時跳過 */
if(!(window.TH&&window.TH.L43DONE)){
/* 奇幻小鎮大搜查．雲上小鎮（第 43 關，雲朵系列第 1 關；找路發現，入口在第 2 關東方農莊西北草坡的熱氣球）

   使用者定案（2026-12-23）：構圖 A「S 形雲階」放大版（2060×2640，約 8.8 畫面）——熱氣球碼頭 → 棉花雲市集（瀑布水池）→ 綿羊牧場／小島農園 → 上層住家；
   平台 B 霧邊棉花糖、D 薄雲絲、E 雲山靠背混搭（沒有框線）；屋頂 1 蓬蓬積雲、4 垂垂厚雲混用，5 高高雲塔兩棟；瀑布的水要落在池子裡面。
   物件＝老朋友風向雞（28）、菱形風箏（36）＋新 10；每種 2 露一角＋1 拿在手上＋1 融色（毛線球、沙袋、泡芙、風箏的第 4 個會移動）。
   小故事「多出來的一隻羊」：牧羊女孩 → 想當綿羊的小雲 → 剪羊毛師傅（羊毛線）→ 小雲 → 女孩（團聚，小雲飛回來）。過場 sky43。
   LIB43＝雲島、瀑布、房子、熱氣球的畫法（腳本在 templates/cloud43/）。 */
(function(){const H=window.TH;if(!H)return;
const INK='#2b2420';let R=H.mulberry32(43);const rr=(a,b)=>a+R()*(b-a),pk=a=>a[Math.floor(R()*a.length)],f=v=>(+v).toFixed(1);
const at=(x,y,s,g,fl)=>`<g transform="translate(${f(x)},${f(y)}) scale(${fl?-s:s},${s})">${g}</g>`;
const mix=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function smooth(P,n=14){const o=[];for(let i=0;i<P.length;i++){const a=P[(i-1+P.length)%P.length],b=P[i],c=P[(i+1)%P.length],d=P[(i+2)%P.length];for(let k=0;k<n;k++){const t=k/n,q=j=>.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t*t*t);o.push([q(0),q(1)])}}return o}
const inside=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){if((P[i][1]>y)!=(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c}return c};
const SH=(w,h=w*.22)=>`<ellipse cx="4" cy="1" rx="${w}" ry="${h}" fill="#5c4a7a" opacity=".18" stroke="none"/>`;
const swirl=(x,y,s,c)=>`<path d="M${x},${y} q${-9*s},${-1*s} ${-7*s},${-9*s} q${4*s},${-7*s} ${10*s},${-2*s} q${3*s},${6*s} ${-3*s},${6*s}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`;
const Z=[];let G='';
let STY='B';
function perim(P,step){const S=smooth(P,16);let L=0;const o=[];let nx=0;for(let i=0;i<S.length;i++){const a=S[i],b=S[(i+1)%S.length],d=Math.hypot(b[0]-a[0],b[1]-a[1]);while(L+d>nx){const t=(nx-L)/d;const tx=(b[0]-a[0])/d,ty=(b[1]-a[1])/d;o.push({x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,nx:ty,ny:-tx});nx+=step*(.6+R()*.8)}L+=d}return o}
const cp=(x,y,r)=>`M${f(x-r)},${f(y)} a${f(r)},${f(r)} 0 1 1 ${f(2*r)},0 a${f(r)},${f(r)} 0 1 1 ${f(-2*r)},0Z`;
const poly=P=>'M'+smooth(P,8).map(p=>f(p[0])+','+f(p[1])).join(' L')+'Z';
function uni(cs,extra,fill,line,w,op=1){const d=cs.map(c=>cp(c[0],c[1],c[2])).join('')+(extra||'');return `<g${op<1?` opacity="${op}"`:''}>`+(line?`<path d="${d}" fill="${line}" stroke="${line}" stroke-width="${w*2}"/>`:'')+`<path d="${d}" fill="${fill}" stroke="none"/></g>`}
const shiftP=(P,cx,k,dy)=>P.map(p=>[cx+(p[0]-cx)*k,p[1]+dy]);
let STYM=1;const PSF=()=>({A:{r:[22,56],n:5,st:40,lw:1.7,h:1.15,tp:.24},B:{r:[24,58],n:5,st:38,lw:0,h:1.1,tp:.26,fog:1},C:{r:[52,96],n:3,st:78,lw:2.2,h:1.1,tp:.16},D:{r:[14,42],n:5,st:30,lw:0,h:.8,tp:.3,tail:1,fog:1},E:{r:[24,58],n:5,st:42,lw:STYM?0:1.7,h:1.15,tp:.26,tower:1,fog:STYM}});
function softPlat(P,h,col,sz){const S=smooth(P),xs=S.map(p=>p[0]),ys=S.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,W=Math.max(...xs)-Math.min(...xs),D=PSF()[STY];h*=D.h;let g='';
 const sd='#a08fd0',lt=mix(col,'#ffffff',.72),line=mix(col,'#7a68b0',.6),rad=()=>(D.r[0]+Math.pow(R(),1.5)*(D.r[1]-D.r[0]))*sz;
 const bands=[];for(let b=0;b<D.n;b++){const t=1-b/D.n;/* b=0 最底 */const k=1-D.tp*Math.pow(t,1.7);bands.push({t,c:mix(col,sd,.12+.46*t),q:perim(shiftP(P,cx,k,0),D.st*sz).filter(q=>q.ny>.02||q.y>cy).map(q=>{const r=rad()*(1-.12*t),edge=Math.max(0,Math.min(1,(q.ny+.1)*1.3));return [q.x-q.nx*r*.4,q.y+h*t*(.35+.65*edge)*rr(.82,1.12)-q.ny*r*.45,r]})})}
 const rim=perim(P,D.st*.9*sz).map(q=>{const r=rad()*.86;return [q.x-q.nx*r*.42,q.y-q.ny*r*.42,r,q]});
 const all=bands.flatMap(b=>b.q).concat(rim),mid=poly(P)+bands.map(b=>poly(shiftP(P,cx,(1-D.tp*Math.pow(b.t,1.7))*.94,h*b.t*.72))).join('');
 if(D.tail){/* 往兩側拉開的長雲絲＋碎雲 */const y1=Math.max(...ys);let t='';for(let i=0;i<13;i++){const sd_=i%2?1:-1,x=cx+sd_*W*rr(.28,.56),y=cy+rr(.05,1)*(y1-cy)+h*rr(.2,.95),L=rr(50,130)*sz,e=rr(9,17)*sz;t+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(L)}" ry="${f(e)}"/><ellipse cx="${f(x-sd_*L*.25)}" cy="${f(y-e*.7)}" rx="${f(L*.42)}" ry="${f(e*.95)}"/>`}g+=`<g fill="${mix(mix(col,sd,.26),'#ffffff',.3)}" opacity=".75" stroke="none">${t}</g>`}
 if(D.fog){g+=`<path d="${all.map(c=>cp(c[0],c[1],c[2]*1.42)).join('')}" fill="${mix(col,'#ffffff',.4)}" opacity=".28" stroke="none"/><path d="${all.map(c=>cp(c[0],c[1],c[2]*1.2)).join('')}" fill="${mix(col,'#ffffff',.3)}" opacity=".45" stroke="none"/>`}
 let tw=[];if(D.tower){const back=perim(P,46*sz).filter(q=>q.ny<-.45);const pk_=[[-.62,.8],[.02,.55],[.6,1]].map(m=>[m[0]+rr(-.1,.1),m[1]*rr(.85,1.1)]);back.forEach(q=>{const u=(q.x-cx)/(W/2),H_=(.12+pk_.reduce((a,m)=>a+m[1]*Math.exp(-Math.pow((u-m[0])/.17,2)),0))*88*sz;for(let e=0;e<3;e++){const r=rr(24,44)*sz*(1-e*.14);tw.push([q.x+rr(-10,10),q.y+14*sz-H_*e/2.4,r])}})}
 if(D.lw)g+=`<path d="${all.concat(tw).map(c=>cp(c[0],c[1],c[2])).join('')+mid}" fill="${line}" stroke="${line}" stroke-width="${D.lw*2}"/>`;
 if(tw.length)g+=`<path d="${tw.map(c=>cp(c[0],c[1],c[2])).join('')}" fill="${mix(col,sd,.2)}" stroke="none"/><path d="${tw.map(c=>cp(c[0]-c[2]*.12,c[1]-c[2]*.16,c[2]*.8)).join('')}" fill="${mix(col,'#ffffff',.45)}" stroke="none"/>`;
 g+=`<path d="${mid}" fill="${bands[1].c}" stroke="none"/>`;
 bands.forEach(b=>{const hi=mix(b.c,'#ffffff',.3);g+=`<path d="${b.q.map(c=>cp(c[0],c[1],c[2])).join('')}" fill="${b.c}" stroke="none"/><path d="${b.q.map(c=>cp(c[0]-c[2]*.1,c[1]-c[2]*.17,c[2]*.79)).join('')}" fill="${hi}" stroke="none"/>`});
 /* 上緣：亮邊一圈，中間是平台底色 */
 g+=`<path d="${rim.map(c=>cp(c[0],c[1],c[2])).join('')+poly(P)}" fill="${lt}" stroke="none"/>`;
 const inn=perim(shiftP(P,cx,.955,0).map(p=>[p[0],cy+(p[1]-cy)*.93-7*sz]),D.st*sz).map(q=>{const r=rad()*.7;return cp(q.x-q.nx*r*.5,q.y-q.ny*r*.5,r)}).join('');
 g+=`<path d="${inn+poly(shiftP(P,cx,.93,0).map(p=>[p[0],cy+(p[1]-cy)*.9-7*sz]))}" fill="${col}" stroke="none"/>`;
 return {g}}
function softDeco(P,col,sz){/* 平台表面：蓬蓬的小雲丘 */const S=smooth(P),xs=S.map(p=>p[0]),ys=S.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);let g='';const n=(x1-x0)*(y1-y0)/26000;for(let i=0;i<n;i++){const x=rr(x0,x1),y=rr(y0,y1);if(!inside(S,x-50,y)||!inside(S,x+50,y)||!inside(S,x,y+26)||!inside(S,x,y-34))continue;const w=rr(.7,1.25);g+=`<path d="${cp(x-22*w,y,13*w)}${cp(x-3*w,y-7*w,18*w)}${cp(x+19*w,y-1*w,14*w)}" fill="${mix(col,'#a08fd0',.13)}" stroke="none"/><path d="${cp(x-24*w,y-4*w,11*w)}${cp(x-5*w,y-11*w,16*w)}${cp(x+17*w,y-5*w,12*w)}" fill="${mix(col,'#ffffff',.6)}" stroke="none"/>`}return g}
function island(P,h,col,o={},sty='B'){STY=sty;G='';const S=smooth(P),id='c43'+Math.random().toString(36).slice(2,7);
 {const z=softPlat(P,h,col,Math.min(1,o.step?.62:1));G+=z.g}
 G+=`<clipPath id="${id}"><path d="${poly(P)}"/></clipPath><g clip-path="url(#${id})">`;
 const xs=S.map(p=>p[0]),ys=S.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 (o.patch||[]).forEach(([x,y,rx,ry,c])=>{const q=[];for(let i=0;i<14;i++){const a=i/14*6.283;q.push([x+Math.cos(a)*(rx-26),y+Math.sin(a)*(ry-20),rr(24,38)])}G+=`<path d="${q.map(b=>cp(...b)).join('')}M${x-rx+26},${y} a${rx-26},${ry-20} 0 1 1 ${2*(rx-26)},0 a${rx-26},${ry-20} 0 1 1 ${-2*(rx-26)},0Z" fill="${c}" stroke="none"/>`});
 if(STY!='0')G+=softDeco(P,col,1);else{const area=(x1-x0)*(y1-y0);for(let i=0;i<area/9000;i++){const x=rr(x0,x1),y=rr(y0,y1);G+=R()<.35?swirl(x,y,rr(.8,1.3),mix(col,'#b59ccc',.35)):`<path d="M${f(x)},${f(y)} q6,-6 12,0 q6,-5 12,1" fill="none" stroke="${mix(col,'#b59ccc',.4)}" stroke-width="2" stroke-linecap="round"/>`}
 }if(o.path&&STY=='0')G+=`<path d="${o.path}" fill="none" stroke="${mix(col,'#c9a0a8',.32)}" stroke-width="66" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`;
 if(o.path&&STY!='0'){const pc=mix(col,'#c9a0a8',.2);G+=`<path d="${o.path}" fill="none" stroke="${pc}" stroke-width="74" stroke-linecap="round" opacity=".45"/><path d="${o.path}" fill="none" stroke="${pc}" stroke-width="52" stroke-linecap="round" opacity=".6"/>`}
 G+=`</g>`;return G;return {P:S,x0,x1,y0,y1}}
const FL_={A1:{H:.74,rows:4,r:[.13,.2],drop:-.1,pr:u=>Math.sqrt(Math.max(0,1-u*u*.82))},A2:{H:.66,rows:6,r:[.075,.115],drop:.05,curl:1,pr:u=>Math.sqrt(Math.max(0,1-u*u*.8))},A3:{H:.8,rows:3,r:[.2,.27],drop:-.28,pr:u=>1-u*.55},A4:{H:.62,rows:4,r:[.13,.19],drop:-.1,hang:1,pr:u=>Math.sqrt(Math.max(0,1-u*u*.7))},A5:{H:.98,rows:5,r:[.12,.2],drop:.05,tower:1,pr:u=>1-u*.72}};
function roofFluff(k,w,h,d,col){const D=FL_[k],q=H.mulberry32(Math.round(w*7+h*3)+k.charCodeAt(1)),rn=(a,b)=>a+q()*(b-a);const dy=d*.55,X=d/2,dk=mix(col,'#5a4390',.36),md=mix(col,'#6a54a4',.17),lt=mix(col,'#ffffff',.34),hh=mix(col,'#ffffff',.68),line=mix(col,'#33225a',.72);
 const HW=(w+d)/2+w*.03,rows=[];
 for(let i=D.rows-1;i>=0;i--){const u=i/(D.rows-1),rad=(D.r[0]+D.r[1])/2*w,half=Math.max(rad*.4,HW*D.pr(u)-rad*.45),yb=-h-w*.02-u*D.H*w*.72+(D.tower?0:0),n=(D.rows==3&&i==2)?1:Math.max(1,Math.round(half*2/(rad*1.25))+1),row=[];
  for(let j=0;j<n;j++){const v=n==1?0:j/(n-1)*2-1,rr_=rn(D.r[0],D.r[1])*w*(1-.12*u)*(D.rows==3&&i==2?1.12:1);let x=X+v*half+rn(-.02,.02)*w+(D.tower?-u*u*w*.16:0);
   /* 前簷跟著房子的邊走：右半邊沿側牆往後退 */const back=i==0?Math.max(0,(x-w/2)/d)*dy:dy*.5*Math.min(1,u*2.2)+(x>w/2?Math.min(1,(x-w/2)/d)*dy*.5*(1-u):0);
   let y=yb-back+rn(-.03,.03)*w+(i==0?D.drop*w*.4:0);if(D.hang&&i==0)y+=[.0,.08,-.02,.1,.01,.06,-.01][j%7]*w*(x>w/2?.6:1);row.push([x,y,rr_,x])}rows.push({u,row})}
 const all=rows.flatMap(a=>a.row),C=a=>a.map(c=>cp(c[0],c[1],c[2])).join(''),L=(a,ox,oy,k)=>a.map(c=>cp(c[0]+c[2]*ox,c[1]+c[2]*oy,c[2]*k)).join('');
 const top=`M${-w/2-2},${-h+3} L${w/2+2},${-h+3} L${w/2+d+2},${-h-dy+3} ${D.tower?`L${X+HW*.3},${-h-w*.45} L${X-w*.1},${-h-D.H*w*.72} L${X-w*.22},${-h-D.H*w*.72} L${X-HW*.5},${-h-w*.4}Z`:`L${X+HW*.5},${-h-D.H*w*.42} L${X-HW*.55},${-h-D.H*w*.42}Z`}`;
 let g=`<path d="M${-w/2},${-h} H${w/2} V${-h+w*.16} Q0,${-h+w*.24} ${-w/2},${-h+w*.17}Z" fill="#5c3f78" opacity=".17" stroke="none"/><path d="M${w/2},${-h} L${w/2+d},${-h-dy} V${-h-dy+w*.16} L${w/2},${-h+w*.18}Z" fill="#5c3f78" opacity=".2" stroke="none"/><path d="${C(all)+top}" fill="${line}" stroke="${line}" stroke-width="3.6"/><path d="${C(all)+top}" fill="${md}" stroke="none"/>`;
 /* 每排：先畫下緣淡影，再疊亮面；亮面往下一排淡淡融開 */
 const cR=t=>t>w*.42?1:0;rows.forEach(({u,row},ri)=>{const face=mix(col,'#ffffff',.1+u*.42),fr=mix(col,'#5a4390',.13-u*.05),sh=mix(col,'#6a54a4',.2-u*.09),shR=mix(col,'#5a4390',.3-u*.08),ord=row.slice().sort((a,b)=>b[0]-a[0]);
  const LL=ord.filter(c=>!cR(c[0])),RR=ord.filter(c=>cR(c[0]));
  if(RR.length)g+=`<path d="${C(RR)}" fill="${shR}" stroke="none"/><path d="${L(RR,-.05,-.13,.9)}" fill="${fr}" stroke="none"/>`;
  if(LL.length)g+=`<path d="${C(LL)}" fill="${sh}" stroke="none"/><path d="${L(LL,-.03,-.13,.91)}" fill="${face}" stroke="none"/><path d="${L(LL,-.12,-.3,.62)}" fill="${mix(face,'#ffffff',.13)}" stroke="none"/>`;
  if(D.curl)row.forEach((c,i)=>{if((i+Math.round(u*5))%2==0)g+=swirl(c[0]+c[2]*.1,c[1]+c[2]*.3,c[2]/17,dk)})});
 if(!D.curl){const m=rows[Math.max(0,rows.length-2)].row,c=m[Math.floor(m.length*.35)];g+=swirl(c[0],c[1],w/105,dk)}
 if(D.tower)g+=[[-.62,.95,.055],[-.72,.9,.04],[.62,1.05,.05],[.7,1.0,.035]].map(c=>`<circle cx="${X+c[0]*w}" cy="${-h-c[1]*w*.75}" r="${c[2]*w}" fill="${lt}" stroke="${line}" stroke-width="1.6"/>`).join('');
 return g}
function house(w,h,roof,RST='A1',wall='#fdf3e6',o={}){const d=w*.3,rh=h*.62,wd=mix(wall,'#7a5f96',.27),rd=mix(roof,'#4f3a6e',.3);const n=4,st=(w+16)/n;let sc=`M${-w/2-8},${-h}`;/* 屋頂：雲朵圓頂 */
 const top=-h-rh;const dome=`M${-w/2-8},${-h+4} A${w*.2},${w*.2} 0 0 1 ${-w*.42},${-h-rh*.5} A${w*.24},${w*.24} 0 0 1 ${-w*.1},${top} A${w*.24},${w*.24} 0 0 1 ${w*.34},${-h-rh*.68} A${w*.2},${w*.2} 0 0 1 ${w/2+8},${-h+4}Z`;
 return SH(w*.72,w*.15)+`<path d="M${w/2},0 l${d},${-d*.55} V${-h-d*.55} L${w/2},${-h}Z" fill="${wd}"/>${RST=='0'?`<path d="${dome}" transform="translate(${d},${-d*.55})" fill="${rd}"/>`:''}<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${wall}"/>${RST=='0'?`<path d="${dome}" fill="${roof}"/>`:''}${RST!='0'?'':swirl(-w*.12,-h-rh*.3,1.3,rd)}<path d="M${-w*.12},0 V${-h*.42} A${w*.13},${w*.13} 0 0 1 ${w*.14},${-h*.42} V0Z" fill="#a8704f"/><circle cx="${w*.09}" cy="${-h*.24}" r="2" fill="#f6d27a"/>${[-.33,.33].map(k=>`<circle cx="${w*k}" cy="${-h*.58}" r="${w*.085}" fill="#ffe3a3"/><path d="M${w*k-w*.085},${-h*.58} h${w*.17} M${w*k},${-h*.58-w*.085} v${w*.17}" stroke-width="1.4"/><path d="M${w*k-w*.12},${-h*.38} h${w*.24}" stroke-width="5" stroke="#d98a98"/>`).join('')}${RST!='0'?roofFluff(RST,w,h,d,roof):''}${o.g||''}`}
const balloon=(a,b,c)=>SH(44)+`<path d="M-26,-34 L-44,-104 M26,-34 L44,-104 M-9,-34 L-14,-94 M9,-34 L14,-94" stroke-width="2" fill="none"/><path d="M-78,-172 A78,82 0 0 1 78,-172 Q74,-126 40,-92 H-40 Q-74,-126 -78,-172Z" fill="${a}"/><path d="M-44,-92 Q-60,-170 -30,-247 Q0,-262 30,-247 Q60,-170 44,-92Z" fill="${b}"/><path d="M-15,-92 Q-24,-180 0,-254 Q24,-180 15,-92Z" fill="${a}"/><path d="M34,-245 A78,82 0 0 1 78,-172 Q74,-126 40,-92 H22 Q62,-160 34,-245Z" fill="#5c3f78" opacity=".2" stroke="none"/><path d="M-72,-150 q12,12 24,0 q12,12 24,0 q12,12 24,0 q12,12 24,0 q12,12 24,0 q12,12 24,0" fill="none" stroke="${c}" stroke-width="5"/><rect x="-29" y="-38" width="58" height="38" rx="6" fill="#c08a55"/><path d="M12,-38 H29 V0 H12Z" fill="#8a5a3c" opacity=".45" stroke="none"/><path d="M-29,-25 H29 M-29,-13 H29 M-14,-38 V0 M0,-38 V0 M14,-38 V0" stroke-width="1.2"/><rect x="-32" y="-43" width="64" height="8" rx="4" fill="#e2b77e"/>`;
const airship=c=>`<path d="M-40,-24 L-24,-6 M40,-24 L24,-6" fill="none"/><path d="M-74,-50 Q-60,-84 0,-84 Q58,-84 76,-50 Q58,-18 0,-18 Q-58,-18 -74,-50Z" fill="${c}"/><path d="M-74,-50 Q-30,-40 76,-50 Q58,-18 0,-18 Q-58,-18 -74,-50Z" fill="#5c3f78" opacity=".2" stroke="none"/><path d="M-66,-58 L-98,-78 V-24 L-66,-42Z" fill="#f6d27a"/><path d="M-28,-8 H28 L20,10 H-20Z" fill="#c08a55"/><circle cx="-8" cy="0" r="3.5" fill="#ffe3a3"/><circle cx="8" cy="0" r="3.5" fill="#ffe3a3"/>`;
const plot=(w,h,c)=>{/* 雲田：一壟一壟蓬蓬的雲，上面長小花苞（2026-12-23 使用者：不要硬邦邦的木板田） */
 const lite=mix(c,'#fffaf6',.62),sd=mix(mix(c,'#fffaf6',.3),'#8a78b8',.22),ed=mix(c,'#6a5a90',.55),bed=mix(c,'#fffaf6',.4);let g='';
 const strip=(x0,x1,y,r0,r1)=>{const n=Math.max(3,Math.round((x1-x0)/((r0+r1)*.72)));let d=`M${f(x0)},${f(y)}`,L=x0;const st=(x1-x0)/n;d+=` A${f(r0)},${f(r0)} 0 0 1 ${f(x0+1)},${f(y-r0*1.5)}`;for(let i=0;i<n;i++){const X=x0+1+(i+1)*(x1-x0-2)/n,Y=y-r0*1.5+(i===n-1?0:rr(-2.5,2.5)),q=st*rr(.54,.66);d+=` A${f(q)},${f(q)} 0 0 1 ${f(X)},${f(Y)}`}d+=` A${f(r0)},${f(r0)} 0 0 1 ${f(x1)},${f(y)}`;const m=Math.max(2,n-1);for(let i=0;i<m;i++){const X=x1-(i+1)*(x1-x0)/m,q=st*rr(.75,.95);d+=` A${f(q)},${f(q)} 0 0 1 ${f(X)},${f(y)}`}return d+'Z'};
 g+=`<path d="${strip(-w/2-8,w/2+8,5,h*.36,h*.4)}" transform="translate(0,0) scale(1,1)" fill="${bed}" stroke="none" opacity=".55"/>`;
 for(let j=0;j<3;j++){const y=-h*.62+j*h*.31,ins=(j===1?0:7)+rr(0,5),x0=-w/2+ins+(j-1)*-3,x1=w/2-ins+(j-1)*-3,r=h*.125,d=strip(x0,x1,y,r,r+3);
  g+=`<path d="${d}" fill="${j%2?lite:mix(lite,'#ffffff',.35)}" stroke="${ed}" stroke-width="1.7"/><path d="M${f(x0+3)},${f(y-r*.3)} Q${f((x0+x1)/2)},${f(y+r*.7)} ${f(x1-3)},${f(y-r*.3)} Q${f(x1-2)},${f(y+r*.7)} ${f(x1-9)},${f(y+r*.8)} H${f(x0+9)} Q${f(x0+2)},${f(y+r*.7)} ${f(x0+3)},${f(y-r*.3)}Z" fill="${sd}" stroke="none" opacity=".55"/>`;
  const n=Math.max(3,Math.floor((x1-x0-18)/27));for(let i=0;i<n;i++){const x=x0+16+(i+(j%2?.35:0))*(x1-x0-30)/(n-.4),Y=y-r*1.35+rr(-1.5,1.5),k=rr(.9,1.12);
   g+=`<g transform="translate(${f(x)},${f(Y)}) scale(${f(k)})"><path d="M0,1 q-9,-2 -9,-9 q7,0 9,7 q2,-7 9,-7 q0,7 -9,9Z" fill="#8fcf9c" stroke-width="1.4"/><path d="M-4.5,-6 a3.6,3.6 0 0 1 0,-6 a4.3,4.3 0 0 1 8.6,-.5 a3.5,3.5 0 0 1 .5,6.5 a5,4 0 0 1 -9.1,0Z" fill="${c}" stroke-width="1.4"/><path d="M-1.5,-10.5 q1.5,-2 3,-.5" fill="none" stroke="#fff" stroke-width="1.3"/></g>`}}
 return g};
const fence=(n)=>{let g='';for(let i=0;i<n;i++)g+=`<path d="M${i*22},0 V-24" stroke-width="7"/><path d="M${i*22},0 V-24" stroke="#fffaf2" stroke-width="4"/>`;return `<path d="M-4,-9 H${n*22-18} M-4,-18 H${n*22-18}" stroke-width="6.5"/><path d="M-4,-9 H${n*22-18} M-4,-18 H${n*22-18}" stroke="#fffaf2" stroke-width="3.5"/>`+g};
const RB=['#f08f96','#f6b77c','#f8e08e','#9fd8a8','#8fc6ea','#b9a2e0'];
function rainbow(x1,y1,x2,y2,up,w=60){G='';const E=[];/* 有厚度的彩虹橋，畫在島上面、人物下面 */const cx=(x1+x2)/2,cy=(y1+y2)/2-up,b=w/6;let g=`<path d="M${x1},${y1+14} Q${cx},${cy+14} ${x2},${y2+14}" fill="none" stroke-linecap="butt" stroke="${INK}" stroke-width="${w+5}"/><path d="M${x1},${y1+13} Q${cx},${cy+13} ${x2},${y2+13}" fill="none" stroke-linecap="butt" stroke="#8a78b8" stroke-width="${w}"/><path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" fill="none" stroke-linecap="butt" stroke="${INK}" stroke-width="${w+5}"/>`;RB.forEach((c,i)=>{const o=(i-2.5)*b,L=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/L,ny=(x2-x1)/L;g+=`<path d="M${f(x1+nx*o)},${f(y1+ny*o)} Q${f(cx+nx*o)},${f(cy+ny*o)} ${f(x2+nx*o)},${f(y2+ny*o)}" fill="none" stroke-linecap="butt" stroke="${c}" stroke-width="${b+1}"/>`});
 const cap=(x,y)=>`<path transform="translate(${x},${y}) scale(1.32) translate(${-x},${-y})" d="M${x-44},${y+14} A15,15 0 0 1 ${x-34},${y-10} A18,18 0 0 1 ${x},${y-14} A18,18 0 0 1 ${x+34},${y-10} A15,15 0 0 1 ${x+44},${y+14} A18,14 0 0 1 ${x+10},${y+18} A18,14 0 0 1 ${x-20},${y+18} A14,14 0 0 1 ${x-44},${y+14}Z" fill="#fffaf6" stroke="#b7a6dc"/>`;G+=g+cap(x1,y1)+cap(x2,y2);
 return G}
let FL=null;const WL='#7f9cc8';
function fall(x,y,w,h){Z.push([x-w/2-34,y-46,x+w/2+34,y+h+20]);FL=[x,y,w,h];return ''}
function pond(x,y,rx,ry){Z.push([x-rx-22,y-ry-6,x+rx+22,y+ry+34]);let g='';const rim=[];for(let i=0;i<46;i++){const a=(i+rr(-.3,.3))/46*6.283;rim.push([x+Math.cos(a)*(rx+7),y+Math.sin(a)*(ry+6)+3,rr(13,20)+(R()<.3?9:0)])}
 /* 雲做的池邊 */const cy1=c=>c.map(q=>cp(q[0],q[1],q[2])).join('');
 g+=`<path d="${cy1(rim.map(q=>[q[0],q[1]+9,q[2]]))}" fill="#d9cdee" stroke="none"/><path d="${cy1(rim)}" fill="#fffdfb" stroke="none"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#86bcdc" stroke="none"/><ellipse cx="${x}" cy="${y+7}" rx="${rx-3}" ry="${ry-6}" fill="#aedbee" stroke="none"/>`;
 if(FL){const [fx,fy,w]=FL;FL=null;const yb=y-ry*.12,a=fx-w/2,b=fx+w/2;/* 水落點在池子裡 */
  /* 上層小溪：從後面流過來，到雲邊彎下去 */const bank=[],sd1=(t)=>[fx+Math.sin(t*2.2)*26*t+18*t,fy-6-t*78,w*(.5-.3*t)];for(let i=0;i<=9;i++){const [X,Y,H1]=sd1(i/9);bank.push([X-H1-9,Y,rr(12,18)*(1-.35*i/9)],[X+H1+9,Y,rr(12,18)*(1-.35*i/9)])}
  const LS=[],RS=[];for(let i=0;i<=9;i++){const [X,Y,H1]=sd1(i/9);LS.push(f(X-H1)+','+f(Y));RS.unshift(f(X+H1)+','+f(Y))}
  g+=`<path d="${cy1(bank)}" fill="#fffdfb" stroke="none"/><path d="M${LS.join(' L')} L${RS.join(' L')} Z" fill="#aedbee" stroke="none"/>`;{const [X,Y,H1]=sd1(1),q=[];for(let i=0;i<=5;i++)q.push([X-H1-6+i/5*(2*H1+12),Y-6-Math.sin(i/5*3.14)*13,rr(13,20)]);g+=`<path d="${cy1(q.map(c=>[c[0],c[1]+5,c[2]]))}" fill="#e3d8f4" stroke="none"/><path d="${cy1(q)}" fill="#fffdfb" stroke="none"/>`}for(const t of [.2,.45,.68]){const [X,Y,H1]=sd1(t);g+=`<path d="M${f(X-H1*.45)},${f(Y)} q7,-5 14,0 q7,5 14,0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`}
  /* 池面漣漪 */for(const k of [1.5,1.2,.92])g+=`<ellipse cx="${fx}" cy="${yb+8}" rx="${w*.5*k+10}" ry="${(w*.5*k+10)*.24}" fill="none" stroke="#fff" stroke-width="3" opacity="${f(1.25-k*.55)}"/>`;
  g+=`<path d="M${a},${fy-8} C${a-3},${fy+26} ${a-7},${fy+60} ${a-8},${yb} Q${fx},${yb+w*.2} ${b+8},${yb} C${b+7},${fy+60} ${b+3},${fy+26} ${b},${fy-8} Z" fill="#c4e6f5" stroke="none"/><path d="M${b-w*.17},${fy+6} C${b-w*.13},${fy+60} ${b-w*.12},${yb-40} ${b-w*.12},${yb+w*.06} Q${b},${yb+5} ${b+8},${yb} C${b+7},${fy+60} ${b+3},${fy+26} ${b},${fy-2}Z" fill="#94c6e2" stroke="none"/><path d="M${a},${fy} C${a-3},${fy+26} ${a-7},${fy+60} ${a-8},${yb} M${b},${fy} C${b+3},${fy+26} ${b+7},${fy+60} ${b+8},${yb}" fill="none" stroke="${WL}" stroke-width="1.8"/>`;
  const L=yb-fy;for(let i=0;i<9;i++){const X=a+w*(.08+i*.1),y0=fy+14+rr(0,L*.42),l=rr(L*.2,L*.45);g+=`<path class="wf43" style="animation-delay:-${f(rr(0,1.5))}s" d="M${f(X)},${f(y0)} v${f(Math.min(l,yb-y0-64))}" fill="none" stroke="#fff" stroke-width="${f(rr(3,5.5))}" stroke-linecap="round" opacity=".9"/>`}
  g+=`<path d="M${a+3},${fy-3} Q${a+w*.25},${fy+9} ${fx},${fy+2} T${b-3},${fy-1}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".95"/>`;/* 水花蓋住落點 */const sp=[],sb=[];for(let i=0;i<13;i++){const t=i/12;sp.push([a-14+t*(w+28),yb+6+Math.sin(t*3.14)*w*.1+rr(-5,4),rr(11,19)]);if(i%2)sb.push([a-10+t*(w+20),yb-12+rr(-6,4),rr(7,12)])}
  g+=`<path class="sp43" d="${cy1(sb)}" fill="#eaf6fc" stroke="none"/><path d="${cy1(sp.map(q=>[q[0],q[1]+4,q[2]]))}" fill="#cfe8f4" stroke="none"/><path d="${cy1(sp)}" fill="#fff" stroke="none"/>`;
  for(let i=0;i<8;i++)g+=`<circle cx="${f(fx+rr(-.75,.75)*w)}" cy="${f(yb-rr(20,46))}" r="${f(rr(2,4.2))}" fill="#fff" stroke="none"/>`}
 for(let i=0;i<7;i++){const t=i/6,X=x-rx*.72+t*rx*1.35,Y=y+ry*rr(.42,.66)*Math.sqrt(Math.max(.1,1-Math.pow((X-x)/rx,2)))+6;g+=`<path d="M${f(X)},${f(Y)} q8,-5 16,0 q8,5 16,0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`}
 return g}
const pier=(x,y,w,h)=>{let g=`<rect x="${x}" y="${y+h}" width="${w}" height="14" fill="#8a5a3c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d9ab78"/>`;for(let i=1;i<w/26;i++)g+=`<path d="M${x+i*26},${y} v${h}" stroke-width="1.4"/>`;for(let i=0;i<=3;i++)g+=`<rect x="${x+i*(w-10)/3}" y="${y+h-22}" width="10" height="30" rx="4" fill="#a8704f"/>`;return g};
const stall0=(c,kind)=>SH(56,12)+`<path d="M50,0 l16,-9 V-34 L50,-28Z" fill="#8a5a3c"/><path d="M-48,-28 V-78 M48,-28 V-78" stroke-width="4"/><rect x="-50" y="-30" width="100" height="30" fill="#c48f63"/><path d="M-50,-15 H50" stroke-width="1.3"/>${[-34,-12,11,34].map((x,i)=>kind?`<path d="M${x-5},-32 L${x},-46 L${x+5},-32Z" fill="#f3dfb8"/><path d="M${x-10},-44 A7,7 0 0 1 ${x-6},-57 A7,7 0 0 1 ${x+6},-57 A7,7 0 0 1 ${x+10},-44Z" fill="${['#f7b8cc','#b9d8f2','#fff','#d5c0ee'][i]}"/>`:`<ellipse cx="${x}" cy="-36" rx="10" ry="8" fill="${['#f2a07a','#8fcfae','#f6d27a','#a9b9ec'][i]}"/>`).join('')}<path d="M-60,-76 L-46,-104 H52 L66,-76 A10.5,10 0 0 1 45,-76 A10.5,10 0 0 1 24,-76 A10.5,10 0 0 1 3,-76 A10.5,10 0 0 1 -18,-76 A10.5,10 0 0 1 -39,-76 A10.5,10 0 0 1 -60,-76Z" fill="${c}"/><path d="M-39,-76 L-28,-104 H-10 L-18,-76Z M3,-76 L8,-104 H26 L24,-76Z" fill="#fffaf2" stroke="none"/>`;
/* 攤位：c 棉花雲（甜筒座）、j 日出果醬、t 雲毯 */
const stall=(c,k)=>{let s=stall0(c,0);const goods=k==='c'?[-34,-12,11,34].map((x,i)=>{const q=['#f3e2f6','#dcebfa','#fff6e4','#e0f2e6'][i];return `<path d="${cp(x-6,-37,7)+cp(x+6,-37,7)+cp(x,-43,8)}" fill="${mix(q,'#6a54a4',.4)}" stroke="${mix(q,'#6a54a4',.4)}" stroke-width="2.6"/><path d="${cp(x-6,-37,7)+cp(x+6,-37,7)+cp(x,-43,8)}" fill="${q}" stroke="none"/>`}).join(''):k==='j'?[-36,-18,0,18,36].map((x,i)=>`<path d="M${x-6},-30 v-11 h12 v11Z" fill="${['#f2a07a','#f6d27a','#e58aa0','#a9b9ec','#8fcfae'][i]}"/><path d="M${x-7},-45 h14 v5 h-14Z" fill="#fff3da"/>`).join(''):[-30,0,30].map((x,i)=>`<path d="M${x-12},-30 v-6 a3,3 0 0 1 3,-3 h18 a3,3 0 0 1 3,3 v6Z" fill="${['#a9c4ec','#fff3da','#a9d9c0'][i]}"/><path d="M${x-10},-39 v-4 a3,3 0 0 1 3,-3 h14 a3,3 0 0 1 3,3 v4Z" fill="${['#e6dbf8','#a9d9c0','#f6d9a0'][i]}"/>`).join('');return s.replace(/<ellipse cx="[^"]*" cy="-36"[^>]*\/>/g,'').replace('</path>','')+goods};
const elip=(x,y,rx,ry,n=10,j=.08)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return [x+Math.cos(a)*rx*rr(1-j,1+j),y+Math.sin(a)*ry*rr(1-j,1+j)]});
H.LIB43={seed:n=>{R=H.mulberry32(n);STYM=1},R:()=>R(),smooth,inside,swirl,cp,mix,island,house,balloon,airship,plot,fence,rainbow,fall,pond,pier,stall,elip};
/* 雲上人服裝（使用者 12-23 定案：A 雲絮長袍、B 星星扣斗篷、F 小羽翼短袍混用；C 飄帶羽衣只給市集老闆、樂手）
   用法：top:{sky:'A'}。包一層 art.js 的 dressStart／bodyD／armLimb／legRect／legLimb，其他關卡的人不受影響。第 44 關以後沿用。 */
(()=>{if(H.WEAR43)return;const W=H.WEAR43={};
const mx=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const F=v=>(+v).toFixed(1),OLc='#2b2420';
const P=(d,f='none',x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const cir=(x,y,r)=>`M${F(x-r)},${F(y)} a${F(r)},${F(r)} 0 1 1 ${F(2*r)},0 a${F(r)},${F(r)} 0 1 1 ${F(-2*r)},0Z`;
/* 一串雲團：先畫外框再填色，中間沒有線 */
const puffs=(L,f,sh,w=1.5)=>`<path d="${L.map(q=>cir(...q)).join('')}" fill="${OLc}" stroke="${OLc}" stroke-width="${w*2}"/>`+(sh?`<path d="${L.map(q=>cir(...q)).join('')}" fill="${sh}" stroke="none"/><path d="${L.map(q=>cir(q[0]-q[2]*.1,q[1]-q[2]*.25,q[2]*.82)).join('')}" fill="${f}" stroke="none"/>`:`<path d="${L.map(q=>cir(...q)).join('')}" fill="${f}" stroke="none"/>`);
const row=(x0,x1,y,r,n,bow=0)=>[...Array(n)].map((_,i)=>{const t=n===1?.5:i/(n-1);return [x0+(x1-x0)*t,y+bow*Math.sin(t*Math.PI),r]});
const star=(x,y,R)=>`<path d="M${[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*.45:R;return F(x+Math.cos(a)*q)+','+F(y+Math.sin(a)*q)}).join(' L')}Z" fill="#f6d27a" stroke-width="1"/>`;
const WH='#fffdfb',WS='#d9d2ea';
const pts=d=>{const n=d.match(/-?[\d.]+/g).map(Number),p=[];for(let i=0;i+1<n.length;i+=2)p.push([n[i],n[i+1]]);return p};
/* 袖子：從肩膀往手腕變寬 */
let RBR='';
const sleeve=(d,sk,c,w0,w1,t,end)=>{const p=pts(d),a=p[0],e=p[p.length-1],L=Math.hypot(e[0]-a[0],e[1]-a[1])||1,nx=-(e[1]-a[1])/L,ny=(e[0]-a[0])/L,m=[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t];
 return `<circle cx="${e[0]}" cy="${e[1]}" r="2.3" fill="${sk}" stroke-width="1.3"/>`+P(`M${F(a[0]+nx*w0)},${F(a[1]+ny*w0)} L${F(m[0]+nx*w1)},${F(m[1]+ny*w1)} L${F(m[0]-nx*w1)},${F(m[1]-ny*w1)} L${F(a[0]-nx*w0)},${F(a[1]-ny*w0)}Z`,c,'stroke-width="1.5"')+(end?end(m,nx,ny):'')};
const shoe=x=>puffs([[x+1,-1.6,2.3],[x+4,-1.5,2.5]],WH,null,1);
const K={
/* A 雲絮長袍 */
A:{body:(c,v)=>{const lt=mx(c,'#ffffff',.35),bk=v==='back'||v==='bq';return P('M-6,-18.5 Q0,-20.5 6,-18.5 L11,-5 H-11Z',lt)+P('M2,-19 Q5,-19.5 6,-18.5 L11,-5 H5Z',mx(c,'#7a68b0',.12),'stroke="none"')+puffs(row(-10,10,-4,3.5,6,.8),WH,WS)+(bk?P('M-3,-18 V-8 M3,-18 V-8','none',`stroke="${mx(c,'#6a5a90',.35)}" stroke-width="1"`):puffs(row(-4.5,4.5,-17,2.3,4,1.2),WH,null,1.1))},
 arm:(d,c,sk)=>sleeve(d,sk,mx(c,'#ffffff',.35),2,3.6,.72,m=>puffs([[m[0]-2,m[1],1.9],[m[0]+2,m[1],1.9],[m[0],m[1]+1,2]],WH,null,1.1))},
/* B 星星扣斗篷 */
B:{body:(c,v)=>{const bk=v==='back'||v==='bq',dk=mx(c,'#7a68b0',.18);let g=P('M-6,-17 H6 L9,-3 Q0,0 -9,-3Z',WH)+P('M3,-10 L6,-17 L9,-3 L5,-2Z',WS,'stroke="none"');
  const y=bk?-3.5:-8.5,x=bk?11:10.5;g+=P(`M-5,-19 Q0,-21 5,-19 L${x},${y} a3.5,3.5 0 0 1 ${-x*2/3},0 a3.5,3.5 0 0 1 ${-x*2/3},0 a3.5,3.5 0 0 1 ${-x*2/3},0Z`,c)+P(`M2,-19.5 Q4,-20 5,-19 L${x},${y} a3.5,3.5 0 0 1 ${-x*2/3+1},.6Z`,dk,'stroke="none"');
  return g+(bk?star(0,-11,3.2):star(0,-15.5,3))},
 arm:(d,c,sk)=>sleeve(d,sk,WH,1.7,2.2,.8)},
/* C 飄帶羽衣：背後一圈浮起來的披帛 */
C:{body:(c,v)=>{const bk=v==='back'||v==='bq',lt=mx(c,'#ffffff',.5),sd=v==='side',rb=mx(c,'#ffffff',.12),
   R=(d,w)=>P(d,'none',`stroke-width="${w+2.6}"`)+P(d,'none',`stroke="${rb}" stroke-width="${w}"`),
   back=sd?R('M-3,-15 Q-20,-20 -21,-33 Q-22,-42 -16,-45',3.6)+R('M-4,-11 Q-15,-12 -20,-5 Q-23,-1 -27,-4',3.6):R(RBR,3.6)+R('M-9,-11 Q-17,-10 -18,-3 Q-19,1 -23,-1 M9,-11 Q17,-10 18,-3 Q19,1 23,-1',3.6);
   let g=(bk?'':back)+P('M-6,-18 Q0,-20 6,-18 L7,-11 L10.5,-2.5 Q6,-.5 3.5,-2.5 Q0,0 -3.5,-2.5 Q-6,-.5 -10.5,-2.5 L-7,-11Z',lt)+P('M4,-18.5 L6,-18 L7,-11 L10.5,-2.5 Q8,-1 6,-1.8Z',mx(c,'#8a78c0',.05),'stroke="none"');
   g+=bk?'':P('M-4,-18.5 L1,-12 L5,-18.5','none',`stroke="${WH}" stroke-width="2"`);return g+P('M-7.5,-12.5 H7.5 V-9.5 H-7.5Z',mx(c,'#6a5a90',.25),'stroke-width="1.1"')+(bk?P('M0,-11 q-6,-5 -6,0 q1,3 6,0 M0,-11 q6,-5 6,0 q-1,3 -6,0','#f6d27a','stroke-width="1"'):P('M2,-10 v5 M4,-10 v4','none','stroke="#f6d27a" stroke-width="1.5"'))},
 arm:(d,c,sk)=>sleeve(d,sk,mx(c,'#ffffff',.5),2,4.6,.78)},
/* D 泡泡燈籠裝 */
D:{body:(c,v)=>{const bk=v==='back'||v==='bq',L=[[-5.5,-6,4.6],[5.5,-6,4.6],[0,-6,4.2]];return puffs(L,mx(c,'#ffffff',.2),mx(c,'#7a68b0',.2))+P('M-6.5,-18.5 Q0,-20.5 6.5,-18.5 L6.8,-9.5 Q0,-8 -6.8,-9.5Z',WH)+P('M4,-19 L6.5,-18.5 L6.8,-9.5 L3.5,-9Z',WS,'stroke="none"')+P('M-7.2,-11.5 Q0,-9.8 7.2,-11.5 V-8.8 Q0,-7 -7.2,-8.8Z',mx(c,'#6a5a90',.3),'stroke-width="1.1"')+(bk?puffs([[-3,-9.5,2.3],[3,-9.5,2.3]],mx(c,'#ffffff',.2),null,1):`<circle cx="0" cy="-14" r="1.2" fill="#f6d27a" stroke-width=".8"/>`)},
 arm:(d,c,sk)=>{const p=pts(d),a=p[0],e=p[p.length-1],q=t=>[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t],m=q(.45);return sleeve(d,sk,WH,1.3,1.5,.85)+puffs([[m[0],m[1],3.6]],mx(c,'#ffffff',.2),mx(c,'#7a68b0',.2))},leg:'bare'},
/* E 三層雲浪裙袍，由深到白 */
E:{body:(c,v)=>{const bk=v==='back'||v==='bq',t=[mx(c,'#ffffff',.72),mx(c,'#ffffff',.36),c];let g=puffs(row(-10.5,10.5,-3.8,3.3,7,.8),t[0],mx(t[0],'#7a68b0',.15))+puffs(row(-8.5,8.5,-8.3,3.1,6,.8),t[1],mx(t[1],'#7a68b0',.15))+puffs(row(-6.5,6.5,-12.5,2.9,5,.8),t[2],mx(t[2],'#7a68b0',.15))+P('M-6,-18.5 Q0,-20.5 6,-18.5 L7,-13.5 Q0,-12 -7,-13.5Z',t[2]);return g+(bk?'':P('M-3.5,-17 a2,2 0 1 0 .1,0 M3.5,-17 a2,2 0 1 0 .1,0',WH,'stroke-width="1"'))},
 arm:(d,c,sk)=>sleeve(d,sk,c,1.9,2.4,.62,m=>puffs([[m[0],m[1],2.9]],mx(c,'#ffffff',.6),null,1.1))},
/* F 小羽翼短袍 */
F:{body:(c,v)=>{const bk=v==='back'||v==='bq',sd=v==='side',lt=mx(c,'#ffffff',.25);
  const wing=(k)=>`<g transform="scale(${k},1)">`+P('M5,-15 Q12,-25 23,-23 Q22,-19.5 20,-18.5 Q22,-16.5 20,-14 Q17.5,-13.5 16.5,-13 Q16.5,-10 13,-9.5 Q8,-9 5,-12Z',WH,'stroke-width="1.5"')+P('M10,-16 Q14,-19 18,-19 M10,-13.5 Q13,-15 16,-14.5','none','stroke="#b9a7cf" stroke-width="1.2"')+'</g>';
  const w=sd?wing(-1):wing(1)+wing(-1),b=P('M-6,-18.5 Q0,-20.5 6,-18.5 L9.5,-6 L6.5,-2.5 L3.5,-6 L0,-1.5 L-3.5,-6 L-6.5,-2.5 L-9.5,-6Z',lt)+P('M3.5,-19 L6,-18.5 L9.5,-6 L6.5,-2.5 L5,-4.5Z',mx(c,'#7a68b0',.15),'stroke="none"')+P('M-7.5,-11.5 Q0,-9.5 7.5,-11.5','none','stroke="#e2b34e" stroke-width="2"')+(bk?'':P('M-4,-18.5 Q0,-13.5 4,-18.5','none',`stroke="${WH}" stroke-width="2.4"`));
  return bk?b+w:w+b},
 arm:(d,c,sk)=>{const p=pts(d);return limb(d,sk,3)+sleeve(d,sk,mx(c,'#ffffff',.25),2,3,.45)}}};
/* 背面看：披帛飄在背後，離我們最近，所以蓋在頭髮和衣服前面 */
RBR='M-9,-13 Q-24,-18 -23,-33 Q-21,-51 0,-52 Q21,-51 23,-33 Q24,-18 9,-13';
W.backC=c=>{const rb=mx(c,'#ffffff',.12),dk=mx(c,'#6a5a90',.2),R=(d,w)=>P(d,'none',`stroke-width="${w+2.6}"`)+P(d,'none',`stroke="${rb}" stroke-width="${w}"`);
 return R('M-9,-11 Q-17,-10 -18,-3 Q-19,1 -23,-1 M9,-11 Q17,-10 18,-3 Q19,1 23,-1',3.6)+R(RBR,3.6)+P('M-15,-47 Q-8,-50.5 0,-50.7 M22,-37 Q22.5,-30 20.5,-24','none',`stroke="${dk}" stroke-width="1.2"`)};
W.K=K;let V='front',S=null;
const b0=window.dressStart,b1=window.bodyD,b2=window.armLimb,b3=window.legRect,b4=window.legLimb,kq=window.kid;
window.dressStart=function(o,sk,sh,pa){S=o.top&&o.top.sky?K[o.top.sky]:null;V=o.view||'front';b0(o,sk,sh,pa);W.sk=sk;if(o.top&&o.top.sky==='C'&&(V==='back'||V==='bq')&&!o._rb){o._rb=1;o.extra=(o.extra||'')+W.backC(sh)}};
window.bodyD=c=>S?S.body(c,V):b1(c);
window.armLimb=(d,c,w)=>S?S.arm(d,c,W.sk):b2(d,c,w);
window.legRect=(x,c)=>S?`<rect x="${x}" y="-7" width="5.5" height="7" rx="2.7" fill="${S.leg==='bare'?W.sk:'#efe9f7'}"/>`+shoe(x):b3(x,c);
window.legLimb=(d,c,w)=>{if(!S)return b4(d,c,w);const p=pts(d),e=p[p.length-1];return limb(d,S.leg==='bare'?W.sk:'#efe9f7',3.2)+puffs([[e[0]-1.2,e[1]-1,2.2],[e[0]+1.7,e[1]-1,2.4]],WH,null,1)};
})();
H.D43={AR43:{"cot43": "<path d=\"M-1.5,2 L-.5,20 H1.5 L1.5,2Z\" fill=\"#f3dfb8\" /><path d=\"M-13,2 A7,7 0 0 1 -12,-10 A8,8 0 0 1 -2,-18 A8,8 0 0 1 11,-12 A7,7 0 0 1 13,1 A7,7 0 0 1 3,5 A8,8 0 0 1 -7,5 A6,6 0 0 1 -13,2Z\" fill=\"#f9b9cf\" /><path d=\"M-13,2 A6,6 0 0 0 -7,5 A8,8 0 0 0 3,5 A7,7 0 0 0 13,1 A7,7 0 0 0 14,-6 Q6,2 -13,-2Z\" fill=\"#e592b2\" stroke=\"none\"/><path d=\"M-6,-6 q-1,-6 5,-6 q4,2 1,5\" fill=\"none\" stroke=\"#d97fa2\" stroke-width=\"1.6\"/><path d=\"M-9,-9 q2,-4 5,-5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "shr43": "<path d=\"M-2,2 L-7,-21 Q1,-15 2,1Z\" fill=\"#d9dfe8\" /><path d=\"M2,2 L7,-21 Q-1,-15 -2,1Z\" fill=\"#c0c8d6\" /><circle cx=\"0\" cy=\"1\" r=\"2\" fill=\"#f6d27a\" /><circle cx=\"-7\" cy=\"11\" r=\"7\" fill=\"#e58aa0\" /><circle cx=\"-7\" cy=\"11\" r=\"3.5\" fill=\"#fffaf2\" /><circle cx=\"7\" cy=\"11\" r=\"7\" fill=\"#e58aa0\" /><circle cx=\"7\" cy=\"11\" r=\"3.5\" fill=\"#fffaf2\" />", "yar43": "<path d=\"M-10,-12 L13,14 M10,-13 L-12,13\" fill=\"none\" stroke-width=\"4.6\"/><path d=\"M-10,-12 L13,14 M10,-13 L-12,13\" fill=\"none\" stroke=\"#e3b678\" stroke-width=\"2\"/><circle cx=\"-11\" cy=\"-13\" r=\"2.6\" fill=\"#e58aa0\" /><circle cx=\"11\" cy=\"-14\" r=\"2.6\" fill=\"#e58aa0\" /><circle cx=\"0\" cy=\"2\" r=\"13\" fill=\"#a5dcc6\" /><path d=\"M12,-3 A13,13 0 0 1 -8,12 Q8,12 12,-3Z\" fill=\"#7cbfa6\" stroke=\"none\"/><path d=\"M-11,-4 Q0,-10 9,-7 M-13,1 Q0,-6 12,-2 M-6,14 Q-6,2 4,-10 M0,15 Q2,4 9,-6\" fill=\"none\" stroke=\"#5a9d86\" stroke-width=\"1.5\"/><path d=\"M9,11 Q16,16 19,10\" fill=\"none\" stroke=\"#5a9d86\" stroke-width=\"2.2\"/>", "cap43": "<path d=\"M-15,4 Q-17,-16 0,-17 Q17,-16 15,4Z\" fill=\"#a86a45\" /><path d=\"M4,-16.5 Q17,-14 15,4 H7 Q10,-8 4,-16.5Z\" fill=\"#84492e\" stroke=\"none\"/><path d=\"M-15,3 Q-18,12 -11,17 Q-7,12 -8,4Z M15,3 Q18,12 11,17 Q7,12 8,4Z\" fill=\"#8f5636\" /><path d=\"M-15,3 Q0,8 15,3\" fill=\"none\" stroke=\"#f3e3c4\" stroke-width=\"4\"/><path d=\"M-17,-4 H17\" fill=\"none\" stroke-width=\"6\"/><path d=\"M-17,-4 H17\" fill=\"none\" stroke=\"#5c4030\" stroke-width=\"3\"/><circle cx=\"-6\" cy=\"-5\" r=\"6\" fill=\"#e6b84f\" /><circle cx=\"6\" cy=\"-5\" r=\"6\" fill=\"#e6b84f\" /><circle cx=\"-6\" cy=\"-5\" r=\"3.9\" fill=\"#aedbee\" /><circle cx=\"6\" cy=\"-5\" r=\"3.9\" fill=\"#aedbee\" /><path d=\"M-8,-6 l2,-2 M4,-6 l2,-2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "puf43": "<path d=\"M-15,8 Q-18,0 -12,-3 Q-12,-13 -2,-12 Q5,-18 11,-10 Q18,-8 15,0 Q18,8 10,10 H-10Z\" fill=\"#e9b063\" /><path d=\"M10,10 Q18,8 15,0 Q18,-7 12,-10 Q14,4 -10,10Z\" fill=\"#c98a42\" stroke=\"none\"/><path d=\"M-14,1 Q-10,6 -6,2 Q-2,7 2,2 Q6,7 10,2 Q13,5 15,1 L14,-3 Q0,2 -13,-3Z\" fill=\"#fffaf0\" /><path d=\"M-7,-7 q3,-4 7,-2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/><circle cx=\"4\" cy=\"-9\" r=\"0.9\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"-2\" cy=\"-6\" r=\"0.9\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"8\" cy=\"-6\" r=\"0.9\" fill=\"#fff\" stroke=\"none\"/>", "bot43": "<path d=\"M-9,18 Q-11,0 -7,-6 H7 Q11,0 9,18Z\" fill=\"#e4f1fb\" /><path d=\"M-10,8 Q0,5 10,8 L9,18 H-9Z\" fill=\"#fffaf2\" /><path d=\"M-9,-11 H9 V-5 H-9Z\" fill=\"#8fbbe6\" /><path d=\"M-6,-11 Q-6,-15 -2.5,-16 Q-3,-21 0,-21 Q3,-21 2.5,-16 Q6,-15 6,-11Z\" fill=\"#f3cfa0\" /><path d=\"M-5,2 A3,3 0 0 1 -2,-2 A3,3 0 0 1 4,-1 A3,3 0 0 1 4,5 H-4Z\" fill=\"#fff\" stroke-width=\"1.2\"/><path d=\"M5,0 q4,0 3,4 q-3,1 -4,-1Z\" fill=\"#6b5a72\" stroke-width=\"1\"/><path d=\"M-6,0 V13\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "pil43": "<path d=\"M-17,6 A7,7 0 0 1 -15,-6 A8,8 0 0 1 -5,-12 A8,8 0 0 1 9,-11 A8,8 0 0 1 17,-2 A7,7 0 0 1 14,9 A8,8 0 0 1 3,11 A8,8 0 0 1 -9,11 A6,6 0 0 1 -17,6Z\" fill=\"#a9cdf0\" /><path d=\"M17,-2 A7,7 0 0 1 14,9 A8,8 0 0 1 3,11 A8,8 0 0 1 -9,11 A6,6 0 0 1 -17,6 Q8,8 17,-2Z\" fill=\"#7faad6\" stroke=\"none\"/><path d=\"M-8,-2 q2,2.5 4,0 M4,-2 q2,2.5 4,0 M-2,3 q2,2 4,0\" fill=\"none\" stroke-width=\"1.6\"/><circle cx=\"-9\" cy=\"2\" r=\"2\" fill=\"#f4a9b5\" stroke=\"none\"/><circle cx=\"9\" cy=\"2\" r=\"2\" fill=\"#f4a9b5\" stroke=\"none\"/>", "wng43": "<path d=\"M-4,-6 Q-12,-19 -20,-14 Q-18,-9 -20,-5 Q-17,-2 -17,2 Q-13,3 -12,7 Q-6,6 -4,2Z\" fill=\"#fffaf6\" /><path d=\"M4,-6 Q12,-19 20,-14 Q18,-9 20,-5 Q17,-2 17,2 Q13,3 12,7 Q6,6 4,2Z\" fill=\"#fffaf6\" /><path d=\"M-6,-4 L-15,-8 M-5,0 L-13,0 M6,-4 L15,-8 M5,0 L13,0\" fill=\"none\" stroke=\"#b9a7cf\" stroke-width=\"1.5\"/><path d=\"M-7,-9 H7 Q9,-9 9,-6 V11 Q9,14 6,14 H-6 Q-9,14 -9,11 V-6 Q-9,-9 -7,-9Z\" fill=\"#f08f96\" /><path d=\"M5,-9 H7 Q9,-9 9,-6 V11 Q9,14 6,14 H5Z\" fill=\"#c9666f\" stroke=\"none\"/><path d=\"M-9,-2 H9 M-5,4 H5 V10 H-5Z\" fill=\"none\" stroke-width=\"1.6\"/><path d=\"M-3,-9 q3,-6 6,0\" fill=\"none\" /><circle cx=\"0\" cy=\"-1\" r=\"1.8\" fill=\"#f6d27a\" stroke-width=\"1.2\"/>", "snd43": "<path d=\"M-5,-9 Q-16,2 -13,13 Q0,20 13,13 Q16,2 5,-9Z\" fill=\"#d9b27c\" /><path d=\"M13,13 Q16,2 5,-9 H1 Q10,4 2,17 Q9,16 13,13Z\" fill=\"#b38a55\" stroke=\"none\"/><path d=\"M-7,-9 H7\" fill=\"none\" stroke-width=\"7\"/><path d=\"M-7,-9 H7\" fill=\"none\" stroke=\"#d9495a\" stroke-width=\"3.6\"/><path d=\"M-6,-11 L-9,-17 Q0,-14 9,-17 L6,-11Z\" fill=\"#d9b27c\" /><path d=\"M0,-14 V-21\" fill=\"none\" /><path d=\"M-4,-22 a4,4 0 0 1 8,0 q0,4 -4,4\" fill=\"none\" stroke-width=\"2.4\"/><path d=\"M-6,3 H6 L4,10 H-4Z\" fill=\"#fffaf2\" stroke-width=\"1.4\"/><path d=\"M0,4 V8 M-2,6.5 L0,9 L2,6.5\" fill=\"none\" stroke-width=\"1.4\"/>", "shp43": "<path d=\"M-14,-7 L-22,-14 V2 L-14,-3Z\" fill=\"#f6d27a\" /><path d=\"M-17,-5 Q-12,-16 1,-16 Q15,-15 18,-5 Q14,5 0,5 Q-13,5 -17,-5Z\" fill=\"#f2a3b3\" /><path d=\"M-17,-5 Q0,0 18,-5 Q14,5 0,5 Q-13,5 -17,-5Z\" fill=\"#cf7c92\" stroke=\"none\"/><path d=\"M-3,-16 Q-8,-5 -3,5 M6,-15.5 Q11,-5 5,5\" fill=\"none\" stroke-width=\"1.4\"/><path d=\"M-5,5 L-4,9 M6,5 L5,9\" fill=\"none\" /><path d=\"M-9,9 H10 L7,17 H-6Z\" fill=\"#c98f55\" /><circle cx=\"-2\" cy=\"13\" r=\"1.7\" fill=\"#ffe9ad\" stroke-width=\"1\"/><circle cx=\"4\" cy=\"13\" r=\"1.7\" fill=\"#ffe9ad\" stroke-width=\"1\"/>", "vane28": "<path d=\"M0,20 V6\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"5\"/><path d=\"M0,20 V6\" fill=\"none\" stroke=\"#5f6872\" stroke-width=\"2\"/><path d=\"M-16,13 H14\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"4.8\"/><path d=\"M-16,13 H14\" fill=\"none\" stroke=\"#5f6872\" stroke-width=\"1.8\"/><path d=\"M13,9 L20,13 L13,17Z\" fill=\"#5f6872\" stroke-width=\"1.4\" /><path d=\"M-14,13 l-5,-4 v8Z\" fill=\"#5f6872\" stroke-width=\"1.4\" /><path d=\"M-5,-3 Q-12,-8 -13,-17 Q-19,-10 -15,0 Q-11,8 -2,7 Q8,8 9,-3 L10,-9 L15,-8 L10.6,-12 Q9,-16 5,-15 Q1,-14 2,-7 Q0,-3 -5,-3Z\" fill=\"#d8a83c\" /><path d=\"M3,-15 q0,-4 2.4,-2.4 q1.6,-3 2.6,0 q2.6,-1 1.4,3Z\" fill=\"#c4473c\" stroke-width=\"1.2\" /><path d=\"M10.6,-7.8 q2.6,3 -.4,4.6 q-2,-2 .4,-4.6Z\" fill=\"#c4473c\" stroke-width=\"1\" /><circle cx=\"7.2\" cy=\"-11.6\" r=\"1.1\" fill=\"#2b2420\" stroke=\"none\"/>", "kite36": "<path d=\"M0,-18 L11,-2 L0,10 L-11,-2Z\" fill=\"#e86a5a\"/><path d=\"M0,-18 L11,-2 L0,-2Z\" fill=\"#f2c94c\" stroke=\"none\"/><path d=\"M0,-2 L11,-2 L0,10Z\" fill=\"#4fa5c8\" stroke=\"none\"/><path d=\"M0,-2 L-11,-2 L0,10Z\" fill=\"#6aa04a\" stroke=\"none\"/><path d=\"M0,-18 L11,-2 L0,10 L-11,-2Z M0,-18 V10 M-11,-2 H11\" fill=\"none\" stroke-width=\"1.4\"/><path d=\"M0,10 Q-4,14 0,17 Q4,20 1,23\" fill=\"none\" stroke-width=\"1.2\"/><path d=\"M-3,15 L3,13 L3,17Z\" fill=\"#e0483c\" stroke-width=\".8\"/><circle cx=\"-4\" cy=\"-6\" r=\"1.6\" fill=\"#fff\" stroke=\"none\" opacity=\".8\"/>"},DE43:{"dcot43": "<path d=\"M-1.5,0 L-1.5,20 H1.5 L1.5,0Z\" fill=\"#a8703f\" /><path d=\"M0,2 L-9,0 L-14,3 L-13,-5 L-17,-9 L-11,-11 L-11,-17 L-5,-14 L0,-20 L5,-14 L11,-17 L11,-11 L17,-9 L13,-5 L14,3 L9,0Z\" fill=\"#f9b9cf\" /><path d=\"M0,2 L0,-13 M0,-2 L-9,-8 M0,-2 L9,-8\" fill=\"none\" stroke=\"#d97fa2\" stroke-width=\"1.5\"/><path d=\"M-3,2 h6 v4 h-6Z\" fill=\"#d9a94a\" />", "dshr43": "<path d=\"M-10,-20 Q-9,-2 -2,0 Q-1,-10 -10,-20Z M10,-20 Q9,-2 2,0 Q1,-10 10,-20Z\" fill=\"#c0c8d6\" /><path d=\"M-3,0 Q-9,8 -9,20 M3,0 Q9,8 9,20\" fill=\"none\" stroke-width=\"7\"/><path d=\"M-3,0 Q-9,8 -9,20 M3,0 Q9,8 9,20\" fill=\"none\" stroke=\"#5f9a6a\" stroke-width=\"3.6\"/><circle cx=\"0\" cy=\"0\" r=\"2.5\" fill=\"#f6d27a\" />", "dyar43": "<circle cx=\"0\" cy=\"1\" r=\"14\" fill=\"#a5dcc6\" /><path d=\"M13,-4 A14,14 0 0 1 -9,12 Q8,12 13,-4Z\" fill=\"#7cbfa6\" stroke=\"none\"/><path d=\"M-14,1 Q0,8 14,1 M0,-13 Q-8,0 0,15\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\"/><path d=\"M-8,-7 q2,-3 5,-4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "dcap43": "<path d=\"M-14,6 V-4 Q-14,-14 0,-14 Q14,-14 14,-4 V6 Q0,12 -14,6Z\" fill=\"#a86a45\" /><path d=\"M-14,-1 Q0,5 14,-1\" fill=\"none\" stroke-width=\"1.5\"/><path d=\"M-3,0 h6 v7 h-6Z\" fill=\"#e6b84f\" /><path d=\"M-7,-13 Q-6,-21 0,-21 Q6,-21 7,-13\" fill=\"none\" stroke-width=\"5\"/><path d=\"M-7,-13 Q-6,-21 0,-21 Q6,-21 7,-13\" fill=\"none\" stroke=\"#84492e\" stroke-width=\"2\"/>", "dpuf43": "<path d=\"M-14,6 L-10,15 H10 L14,6Z\" fill=\"#f4a9b5\" /><path d=\"M-9,7 L-7,15 M-3,7 V15 M3,7 V15 M9,7 L7,15\" fill=\"none\" stroke-width=\"1.1\"/><path d=\"M-15,6 Q-17,-6 -8,-7 Q-4,-15 5,-11 Q15,-11 14,-3 Q18,3 14,7 Q0,11 -15,6Z\" fill=\"#e9b063\" /><path d=\"M-9,-6 A5,5 0 0 1 -5,-13 A6,6 0 0 1 5,-15 A5,5 0 0 1 10,-7 Q0,-3 -9,-6Z\" fill=\"#fffaf0\" /><circle cx=\"1\" cy=\"-17\" r=\"3\" fill=\"#d9495a\" />", "dbot43": "<path d=\"M-8,17 Q-14,6 -8,-1 L-5,-7 H5 L8,-1 Q14,6 8,17Z\" fill=\"#fffaf2\" /><path d=\"M8,17 Q14,6 8,-1 L5,-7 H2 Q8,6 2,17Z\" fill=\"#d8d4e4\" stroke=\"none\"/><path d=\"M-6,-12 H6 V-6 H-6Z\" fill=\"#f4a9b5\" /><path d=\"M-4,-12 Q-4,-16 -2,-17 Q-2,-21 0,-21 Q2,-21 2,-17 Q4,-16 4,-12Z\" fill=\"#f3cfa0\" /><path d=\"M-11,3 Q0,8 11,3\" fill=\"none\" stroke=\"#f4a9b5\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"7\" r=\"3.5\" fill=\"#f6d27a\" />", "dpil43": "<path d=\"M-17,3 Q-14,-10 0,-10 Q12,-10 14,0 L20,-6 Q22,0 20,8 L14,4 Q8,12 -3,11 Q-14,11 -17,3Z\" fill=\"#a9cdf0\" /><path d=\"M-16,5 Q0,9 14,3 Q8,12 -3,11 Q-13,11 -16,5Z\" fill=\"#eef6fd\" stroke=\"none\"/><circle cx=\"-9\" cy=\"0\" r=\"1.6\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-1,-10 q-1,-7 -6,-8 M-1,-10 q1,-7 6,-7\" fill=\"none\" stroke=\"#5e9ad0\" stroke-width=\"2\"/>", "dwng43": "<path d=\"M-1,-3 Q-8,-20 -19,-15 Q-20,-4 -9,2 Q-17,5 -13,13 Q-6,15 -1,4Z\" fill=\"#cfe2f7\" /><path d=\"M1,-3 Q8,-20 19,-15 Q20,-4 9,2 Q17,5 13,13 Q6,15 1,4Z\" fill=\"#cfe2f7\" /><circle cx=\"-12\" cy=\"-9\" r=\"3\" fill=\"#f6d27a\" stroke-width=\"1.2\"/><circle cx=\"12\" cy=\"-9\" r=\"3\" fill=\"#f6d27a\" stroke-width=\"1.2\"/><path d=\"M0,-8 V12\" fill=\"none\" stroke-width=\"5\"/><path d=\"M0,-8 q-2,-7 -6,-8 M0,-8 q2,-7 6,-8\" fill=\"none\" stroke-width=\"1.5\"/>", "dsnd43": "<path d=\"M-4,-10 Q-15,-3 -11,9 Q0,19 11,9 Q15,-3 4,-10 Q0,-7 -4,-10Z\" fill=\"#d99a55\" /><path d=\"M11,9 Q15,-3 4,-10 Q10,5 -8,12 Q3,17 11,9Z\" fill=\"#b3763a\" stroke=\"none\"/><path d=\"M0,-9 Q-1,-16 3,-20\" fill=\"none\" stroke=\"#7d5a3a\" stroke-width=\"3\"/><path d=\"M2,-14 q7,-6 12,-2 q-4,6 -12,2Z\" fill=\"#7dbb86\" />", "dshp43": "<path d=\"M-17,3 Q-16,-7 0,-7 Q15,-7 18,3 Q14,12 0,12 Q-15,12 -17,3Z\" fill=\"#f6c45a\" /><path d=\"M-17,4 Q0,8 18,4 Q14,12 0,12 Q-15,12 -17,4Z\" fill=\"#d29a35\" stroke=\"none\"/><path d=\"M-6,-7 V-14 H6 V-7Z\" fill=\"#f6c45a\" /><path d=\"M2,-14 V-20 H8\" fill=\"none\" stroke-width=\"3\"/><circle cx=\"-8\" cy=\"2\" r=\"2.8\" fill=\"#aedbee\" /><circle cx=\"0\" cy=\"2\" r=\"2.8\" fill=\"#aedbee\" /><circle cx=\"8\" cy=\"2\" r=\"2.8\" fill=\"#aedbee\" /><path d=\"M-17,-3 L-22,-8 V12 L-17,7Z\" fill=\"#d9495a\" />", "dvane43": "<path d=\"M0,20 V4\" fill=\"none\" stroke-width=\"5\"/><path d=\"M0,20 V4\" fill=\"none\" stroke=\"#5f6872\" stroke-width=\"2\"/><path d=\"M-15,13 H15\" fill=\"none\" stroke-width=\"4.8\"/><path d=\"M-15,13 H15\" fill=\"none\" stroke=\"#5f6872\" stroke-width=\"1.8\"/><path d=\"M-17,-5 L-8,-10 L12,-2 L19,-8 V7 L12,2 L-8,3Z\" fill=\"#c98f55\" /><path d=\"M-14,-4 l3,-1\" fill=\"none\" stroke-width=\"1.5\"/><circle cx=\"-10\" cy=\"-5\" r=\"1.2\" fill=\"#2b2420\" stroke=\"none\"/>", "dkite43": "<path d=\"M-16,-15 H16 V11 H-16Z\" fill=\"#e86a5a\" transform=\"rotate(8)\"/><path d=\"M-16,-15 H0 V-2 H-16Z M0,-2 H16 V11 H0Z\" fill=\"#f2c94c\" stroke=\"none\" transform=\"rotate(8)\"/><path d=\"M-16,-15 H16 V11 H-16Z M0,-15 V11 M-16,-2 H16\" fill=\"none\" transform=\"rotate(8)\"/><path d=\"M-11,-11 l6,0 M5,6 l6,0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" transform=\"rotate(8)\"/>"}};
})();
(function(){
const H=window.TH;if(!H)return;
const N=43;
const {T,f,r,sr,pk,ri,OL,act,pickView,walkPose,add,mark,canPlace,scatter,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,FOGFN,HERE,tone,toast,typeOf,HATS}=H;
if(!LEVELS[N])return;
const L_=H.LIB43,{AR43,DE43}=H.D43;

/* ================= 1. 場景範圍：八座雲島（場景內座標，實際 x 加 450） ================= */
const X0=450,X1=2510,Y1=2640; /* 2060×2640，約 8.8 畫面 */
const X=x=>x+X0;
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[X(800),700]}; /* 開場：上層住家、日出、瀑布頂 */
H.TARGET[N]=310;
H.SKYC[N]='#f7c3b4';H.SKYY[N]=330;H.EDGEM[N]='';H.EDGED[N]='';H.EDGEDECO[N]=[];H.FRINGE[N]=[];H.DENS[N]=1;
const el=L_.elip;
const ISL={
 top:{P:[[110,560],[420,400],[860,400],[1130,560],[1140,860],[840,990],[380,1000],[90,840]],h:110,c:'#ece2f6',sty:'E',o:{patch:[[330,840,190,75,'#e2eefa']],path:'M1050,880 Q800,820 620,900'}},
 mk:{P:[[60,1460],[300,1270],[760,1230],[1200,1310],[1290,1560],[1080,1770],[480,1810],[90,1710]],h:100,c:'#fde6dc',sty:'B',o:{path:'M280,1770 Q460,1590 720,1600 T1220,1440',patch:[[930,1440,170,65,'#fff6ea']]}},
 pa:{P:[[1260,760],[1560,590],[1880,650],[2010,900],[1990,1290],[1720,1440],[1420,1380],[1240,1120]],h:108,c:'#ddf0df',sty:'B',o:{patch:[[1600,860,250,115,'#c3e3bd'],[1700,1200,220,100,'#c3e3bd']]}},
 pr:{P:[[60,2110],[340,1960],[860,1960],[1160,2090],[1140,2370],[820,2520],[300,2520],[70,2390]],h:92,c:'#fff6ea',sty:'E',o:{path:'M330,2020 Q460,2180 820,2280'}},
 fm:{P:[[1390,1760],[1640,1630],[1920,1690],[2010,1900],[1900,2080],[1600,2110],[1390,1990]],h:86,c:'#fbdde6',sty:'D',o:{}},
 s1:{P:el(1390,2350,172,106,8),h:58,c:'#ddf0df',sty:'D',o:{step:52}},
 s2:{P:el(1790,2360,196,116,8),h:58,c:'#e2eefa',sty:'D',o:{step:52}},
 s3:{P:el(1262,430,126,84,8),h:58,c:'#fff6ea',sty:'D',o:{step:52}}};
const SM={};for(const k in ISL)SM[k]=L_.smooth(ISL[k].P);
const POND=[700,1430,205,78],FALL=[700,985,170,390];
const inIsl=(x,y,m=16)=>{for(const k in SM){const S=SM[k];if(L_.inside(S,x-m,y)&&L_.inside(S,x+m,y)&&L_.inside(S,x,y+m*.6)&&L_.inside(S,x,y-m*.6))return k}return null};
/* 不能放東西的地方：天空、水池、瀑布和小溪 */
const blockedL=(x,y)=>{
 if(!inIsl(x,y))return true;
 const dx=(x-POND[0])/(POND[2]+26),dy=(y-POND[1]-4)/(POND[3]+24);if(dx*dx+dy*dy<1)return true;
 if(Math.abs(x-FALL[0]-14)<FALL[2]/2+26&&y>FALL[1]-104&&y<POND[1])return true;
 return false};
const blocked=(gx,y)=>blockedL(gx-X0,y);
WATERFN[N]=blocked;
H.FRINGEX[N]=[[-600,0,4000,4000]];
/* 場地外：柔柔的雲（上面淡桃、下面淡藍），不用原本的米色霧 */
FOGFN[N]=({X0,X1,Y1,R})=>{const rr=(a,b)=>a+R()*(b-a),gd=(n,x1,x2,y1,y2,c)=>`<linearGradient id="${n}" x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}"><stop offset="0" stop-color="${c}"/><stop offset=".45" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
 const W=X1-X0+600,HH=Y1+600,c='#eef4fb';
 let g=`<defs>${gd('cL43',0,1,0,0,c)+gd('cR43',1,0,0,0,c)+gd('cT43',0,0,0,1,'#fbe3da')+gd('cB43',0,0,1,0,c)}</defs><path d="M-6000,-4000 H8800 V5800 H-6000Z M${X0-295},-295 V${Y1+295} H${X1+295} V-295Z" fill="${c}" fill-rule="evenodd"/><rect x="${X0-300}" y="-300" width="${W}" height="330" fill="url(#cT43)"/><rect x="${X0-300}" y="-300" width="330" height="${HH}" fill="url(#cL43)"/><rect x="${X1-30}" y="-300" width="330" height="${HH}" fill="url(#cR43)"/><rect x="${X0-300}" y="${Y1-40}" width="${W}" height="340" fill="url(#cB43)"/>`;
 const puff=(x,y,k,d)=>`<g class="drift" style="--d:${d}s;animation-delay:-${f(R()*d)}s"><g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" fill="#fffdfb" opacity=".88"><circle cx="-60" r="40"/><circle cx="-10" cy="-26" r="54"/><circle cx="50" cy="-8" r="44"/><circle cx="96" cy="8" r="30"/><rect x="-100" width="226" height="38" rx="19"/></g></g>`;
 for(let x=X0-200;x<X1+200;x+=rr(170,260))g+=puff(x,rr(Y1+110,Y1+190),rr(.9,1.4),rr(18,30))+puff(x+60,rr(-190,-110),rr(.9,1.3),rr(18,30));
 for(let y=100;y<Y1-60;y+=rr(190,280))g+=puff(X0-rr(150,240),y,rr(.9,1.3),rr(18,30))+puff(X1+rr(140,230),y,rr(.9,1.3),rr(18,30));
 return g};

/* ================= 2. 雲上人：三種雲朵頭髮（使用者選 A、B、C 混用；做成帽子，會跟著方向轉） ================= */
const curl=(x,y,s=.55)=>`<path d="M${x},${y} q${-9*s},${-s} ${-7*s},${-9*s} q${4*s},${-7*s} ${10*s},${-2*s} q${3*s},${6*s} ${-3*s},${6*s}" fill="none" stroke="#c3b3d6" stroke-width="1.5"/>`;
/* 2026-12-23 使用者：原本像假髮、帽子 → 重畫 6 款：耳朵畫在頭髮前面（所以每種膚色各一份）、有一撮一撮的瀏海、後面蓬 */
const mkHair=(()=>{
const arcs=(p,R)=>p.map((q,i)=>i?`A${q[2]||R},${q[2]||R} 0 0 1 ${q[0]},${q[1]}`:`M${q[0]},${q[1]}`).join(' ');
const ear=(x,y,sk)=>`<ellipse cx="${x}" cy="${y}" rx="2.4" ry="3" fill="${sk}"/>`;
const mk=(k,col)=>sk=>v=>{const [c,d,tip]=col;const back=v==='back',bq=v==='bq',fq=v==='fq',side=v==='side',front=v==='front';
 const P=(p,x='')=>`<path d="${p}" fill="${c}" ${x}/>`,D=p=>`<path d="${p}" fill="${d}" stroke="none"/>`,S=p=>`<path d="${p}" fill="none" stroke="${d}" stroke-width="1.5"/>`,O=p=>`<path d="${p}" fill="none" stroke-width="1.3"/>`;
 const T=p=>tip?`<path d="${p}" fill="${tip}" stroke="none"/>`:'';
 const puff=(x,y,s,rot=0)=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${P('M-6,4 A5,5 0 0 1 -7,-4 A5.5,5.5 0 0 1 1,-8 A5,5 0 0 1 8,-3 A5,5 0 0 1 6,5 A6,5 0 0 1 -6,4Z')}${T('M-6,3 A5,4.5 0 0 0 5,4.5 A5,5 0 0 0 7.5,0 Q3,3 -6.5,1Z')}${S('M-3,-2 Q0,-5 4,-3')}</g>`;
 const tie=(x,y,rot,cl)=>`<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-3.2" y="-1.6" width="6.4" height="3.2" rx="1.5" fill="${cl}" stroke-width="1.3"/></g>`;
 let g='';
 /* 側面瀏海：從額頭一撮一撮往後，最後是耳前的鬢角 */
 const fringeS='L12.5,-38 Q9.5,-40 8.5,-42.5 Q7.5,-39 4.5,-37.5 Q4,-40 3,-41 Q2.5,-37 .5,-33.5';
 const strS=S('M-8,-46 Q-2,-49 4,-47')+S('M-10,-41 Q-7,-44 -3,-44');
 const fringeF='L12.5,-34 Q11.5,-38 9,-41 Q8.5,-38 6,-37 Q5,-40 2,-42 Q0,-38.5 -3,-37.5 Q-4,-40 -5,-41.5 Q-7,-38 -10,-37 Q-11.5,-35.5 -12.5,-33';
 const strF=S('M-7,-46 Q-2,-49 3,-47')+S('M6,-46 Q9,-45 10.5,-42');
 const E=side?ear(-2,-33,sk):'';
 const topS=[[12.5,-41],[9,-48,6],[1,-52,7],[-8,-50.5,6],[-14.5,-44.5,6]],topF=[[-13,-34],[-15.5,-41,5],[-11,-48,5.5],[-3,-51.5,6],[6,-51,6],[13,-46,6],[15,-38.5,5.5],[13,-33,4]];
 const rev=a=>a; 
 if(k==='1'){ /* 蓬蓬短髮 */
  if(side)g+=P('M12.5,-38 L13,-42 A5.5,5.5 0 0 0 7,-49 A7,7 0 0 0 -4,-51.5 A6.5,6.5 0 0 0 -13,-46.5 A6,6 0 0 0 -16.5,-38 A5,5 0 0 0 -14,-30 A4.5,4.5 0 0 0 -7,-26.5 Q-5,-29 -5,-33 Q-3.5,-37 .5,-33.5 Q2.5,-37 3,-41 Q4,-40 4.5,-37.5 Q7.5,-39 8.5,-42.5 Q9.5,-40 12.5,-38Z')+D('M-15.5,-35 A5,5 0 0 0 -13.5,-30.5 A4.5,4.5 0 0 0 -7.5,-27.5 Q-6.5,-29 -6.2,-31 Q-11,-30 -15.5,-35Z')+strS+E;
  else if(front||fq)g+=P(arcs(topF,5)+fringeF+'Z')+strF;
  else g+=P('M-12,-27 A5,5 0 0 1 -15.5,-35 A5.5,5.5 0 0 1 -14,-45 A7,7 0 0 1 -4,-51.5 A7,7 0 0 1 7,-50.5 A6.5,6.5 0 0 1 14.5,-43 A5.5,5.5 0 0 1 15,-33.5 A5,5 0 0 1 11,-26.5 Q9,-25 7.5,-27 Q5,-23.5 2.5,-25.5 Q0,-22.5 -3,-25.5 Q-6,-23.5 -8,-27 Q-10,-25 -12,-27Z')+D('M-14.5,-33 Q-10,-28.5 0,-28.5 Q10,-28.5 14.5,-33 Q14,-29 11,-27 Q9,-26 7.5,-27.5 Q5,-24.5 2.5,-26.5 Q0,-23.5 -3,-26.5 Q-6,-24.5 -8,-27.5 Q-13,-27 -14.5,-33Z')+S('M-8,-44 Q-3,-48 3,-46')+S('M4,-40 Q8,-42 10,-39')}
 if(k==='2'){ /* 飄飄長髮：到背後，髮尾像雲 */
  if(side)g+=P('M12.5,-38 L13,-41 Q12.5,-50 1,-50.5 Q-13,-51 -15,-37 Q-16,-31 -18,-28 A5,5 0 0 0 -18.5,-20.5 A5,5 0 0 0 -13,-15.5 A4.5,4.5 0 0 0 -6,-17.5 Q-3,-21 -3.5,-27 Q-4.5,-31 -4.5,-34 Q-3,-37 .5,-33.5 Q2.5,-37 3,-41 Q7,-39.5 12.5,-38Z')+T('M-18,-26 A5,5 0 0 0 -18,-20.5 A5,5 0 0 0 -13,-16.5 A4.5,4.5 0 0 0 -6.5,-18.2 Q-5,-20 -4.7,-23 Q-11,-19 -18,-26Z')+S('M-9,-45 Q-12,-38 -12,-30 Q-12,-25 -14,-22')+S('M-3,-46 Q2,-48 7,-45.5')+E;
  else if(front||fq)g+=P('M0,-50.5 Q14,-50.5 14.5,-36 Q15,-31 17.5,-28 A4.5,4.5 0 0 1 16.5,-20.5 A4,4 0 0 1 10.5,-19.5 Q12.5,-27 12,-34 Q9,-37 6,-43 Q0,-37.5 -9.5,-37.5 Q-12,-35 -12,-32 Q-12,-26 -10.5,-19.5 A4,4 0 0 1 -16.5,-20.5 A4.5,4.5 0 0 1 -17.5,-28 Q-15,-31 -14.5,-36 Q-14,-50.5 0,-50.5Z')+T('M17,-27 A4.5,4.5 0 0 1 16,-21 A4,4 0 0 1 11,-20.2 L11.8,-24.5 Q15,-24 17,-27Z M-17,-27 A4.5,4.5 0 0 0 -16,-21 A4,4 0 0 0 -11,-20.2 L-11.8,-24.5 Q-15,-24 -17,-27Z')+S('M6,-43 Q7,-46 5,-48.5')+S('M-9,-43 Q-4,-44 0,-47');
  else g+='<g transform="translate(0,-50.5) scale(1,.82) translate(0,50.5)">'+P('M0,-50.5 Q14,-50.5 14,-37 Q14,-30 15.5,-25 Q16,-20 12.5,-16.5 Q11.5,-19 10,-20 Q9.5,-15.5 5.5,-12.5 Q4.5,-15.5 3,-17 Q1,-12.5 -3.5,-11.5 Q-3.5,-15 -4.5,-17 Q-7,-14 -10.5,-14 Q-9.5,-17 -10,-19.5 Q-12.5,-17.5 -15.5,-18.5 Q-13.5,-24 -14,-30 L-14,-37 Q-14,-50.5 0,-50.5Z')+T('M14.8,-23 Q15,-20 12.5,-17.5 Q11.5,-20 10,-21 Q9.5,-16.5 5.5,-13.5 Q4.5,-16.5 3,-18 Q1,-13.5 -2.7,-12.5 Q-3,-16 -4.5,-18 Q-7,-15 -9.5,-15 Q-8.5,-18 -9.5,-20.5 Q-12.5,-18.5 -14.5,-19.3 L-13.5,-23 Q-10,-23 -8,-25 Q-5,-20 -2,-22 Q1,-19 4,-22 Q7,-19 10,-24 Q12,-22 14.8,-23Z')+S('M1,-49 Q-2,-44 -7,-41 Q-10,-35 -10,-24')+S('M1,-49 Q5,-42 5,-34 Q5,-28 7,-23')+S('M-2,-40 Q-4,-32 -2,-24')+'</g>'}
 if(k==='3'){ /* 高馬尾：有髮圈，馬尾是一團雲 */
  const pf=side?puff(-15,-49,1.15,-20):front||fq?puff(9,-55,1,20):puff(0,-57,1.05);
  const head=side?P('M12.5,-38 Q13.5,-49 0,-49.5 Q-14,-49 -13.7,-35 Q-13,-29 -8,-28 Q-5,-29 -5,-33 Q-3.5,-37 .5,-33 Q2,-38 7,-42.5 Q9,-39 12.5,-38Z')+S('M-1,-37 Q-5,-42 -9,-44')+S('M5,-43 Q-1,-47 -7,-46')+E:front||fq?P('M0,-49.5 Q14,-49 13.5,-34 Q10,-36 7,-42.5 Q1,-36.5 -9,-37.5 Q-11.5,-36.5 -13,-33.5 Q-14,-49 0,-49.5Z')+S('M7,-42.5 Q8,-45 7,-47')+S('M-8,-41 Q-1,-42 4,-46'):P('M0,-49.5 Q14,-49 13.5,-34 Q13,-29 9,-26.5 Q7,-27.5 6,-25 Q4,-25.5 3,-23 Q0,-25 -3,-23 Q-4,-25.5 -6,-25 Q-7,-27.5 -9,-26.5 Q-13,-29 -13.5,-34 Q-14,-49 0,-49.5Z')+S('M-9,-32 Q-7,-40 -2,-44')+S('M9,-32 Q7,-40 2,-44')+S('M0,-31 V-41');
  g+=(back||bq)?head+pf+tie(0,-49.5,0,'#f2a3b3'):pf+head+(side?tie(-9.5,-46.5,-48,'#f2a3b3'):tie(6.5,-49.5,24,'#f2a3b3'))}
 if(k==='4'){ /* 雙馬尾：兩邊各一團小雲 */
  const head=side?P('M12.5,-38 Q13.5,-49.5 0,-49.5 Q-14,-49.5 -13.7,-35 Q-13,-29 -8,-28 Q-5,-29 -5,-33 Q-3.5,-37 .5,-33 Q2.5,-37 3,-41 Q4,-40 5,-38 Q8,-39 8.5,-42 Q10,-39.5 12.5,-38Z')+S('M-3,-46 Q2,-47.5 7,-45')+E:front||fq?P('M0,-49.5 Q14,-49 13.5,-34 '+fringeF.slice(fringeF.indexOf('Q11.5'))+' Q-14,-49 0,-49.5Z')+S('M0,-49 V-45'):P('M0,-49.5 Q14,-49 13.5,-34 Q13,-29 9,-26.5 Q7,-27.5 6,-25 Q4,-25.5 3,-23 Q0,-25 -3,-23 Q-4,-25.5 -6,-25 Q-7,-27.5 -9,-26.5 Q-13,-29 -13.5,-34 Q-14,-49 0,-49.5Z')+S('M0,-49 V-28')+S('M-6,-44 Q-9,-38 -10,-34')+S('M6,-44 Q9,-38 10,-34');
  g+=side?head+puff(-11.5,-24.5,.82,-15)+tie(-9.5,-30.5,-30,'#a9c4ec'):puff(-15,-26,.74,8)+puff(15,-26,.74,-8)+head+tie(-13,-32,-40,'#a9c4ec')+tie(13,-32,40,'#a9c4ec')}
 if(k==='5'){ /* 自然捲：遊戲原本的捲髮，但是捲捲大小不一 */
  const b=(x,y,R)=>`<circle cx="${x}" cy="${y}" r="${R}" fill="${c}"/>`,fill=p=>`<path d="${p}" fill="${c}" stroke="none"/>`;
  if(side)g+=b(-12,-31,4.5)+b(-13.5,-38.5,5)+b(-9.5,-45,5.6)+b(9.5,-44,4.2)+b(-2.5,-48.5,5.8)+b(4.5,-47.5,5)+fill('M-12,-32 L-5,-31 L-3,-38 L2,-41 L9,-43 L4,-48 L-8,-46Z')+S('M-10,-41 Q-8,-44 -5,-43')+S('M0,-46 Q3,-47 5,-45')+S('M-11,-34 Q-9,-36 -7,-35')+E;
  else if(front||fq)g+=b(-13.5,-37,4)+b(13.5,-37,4)+b(-10.5,-43.5,5)+b(10.5,-43.5,5)+b(-4.5,-48,5.6)+b(4.8,-48.5,5.2)+b(0,-43.5,4.4)+fill('M-11,-41 L0,-41 L11,-41 L6,-48 L-6,-48Z')+S('M-8,-44 Q-6,-47 -3,-46')+S('M3,-45 Q6,-47 8,-44');
  else g+=b(-12.5,-31,4.5)+b(12.5,-31,4.5)+b(-13,-39,5)+b(13,-39,5)+b(-8.5,-45.5,5.6)+b(8.5,-45.5,5.6)+b(0,-48,6)+b(-5,-28,5)+b(5,-28,5)+fill('M-13,-32 L-6,-26 L6,-26 L13,-32 L12,-40 L6,-47 L-6,-47 L-12,-40Z')+S('M-9,-38 Q-7,-41 -4,-40')+S('M2,-43 Q5,-45 7,-42')+S('M-3,-32 Q0,-35 3,-33')+S('M6,-35 Q8,-37 10,-35')}
 if(k==='6'){ /* 翹翹短髮＋頭頂一撮雲（男生款） */
  if(side)g+=P('M12.5,-38 Q14,-44 9.5,-47.5 Q5,-51 1,-50 Q3,-54.5 7,-55 A3.5,3.5 0 0 0 1,-58 A4.5,4.5 0 0 0 -5,-51 Q-12,-50 -14,-42 Q-15,-38 -18,-36.5 Q-15,-34.5 -14,-34 Q-15,-31 -16.5,-29.5 Q-11,-27 -7,-28.5 Q-5,-30 -5,-33 Q-3.5,-37 .5,-33.5 Q3,-37.5 3,-41 Q6,-38.5 8.5,-39 Q8,-41 7.5,-42 Q10,-39 12.5,-38Z')+S('M-9,-43 Q-5,-47 1,-46')+S('M-10,-36 Q-9,-39 -7,-40')+E;
  else if(front||fq)g+=P('M-12.5,-33 Q-13,-35 -17,-37 Q-14,-39 -13.5,-42 Q-11,-49 -3,-50 A4.5,4.5 0 0 1 2,-57.5 A3.5,3.5 0 0 1 7.5,-54 Q4,-54 3,-50 Q11,-49 13.5,-42 Q14,-39 17,-37 Q13,-35 12.5,-33 Q11,-38 8,-41 Q7,-37.5 3,-37 Q2.5,-40 1,-42 Q-2,-37.5 -7,-37.5 Q-6.5,-40 -7,-41 Q-11,-38 -12.5,-33Z')+S('M-8,-45 Q-3,-47.5 1,-46')+S('M7,-46 Q10,-44 10.5,-41');
  else g+=P('M-13,-29 Q-13,-33 -17,-35 Q-13.5,-37 -13.5,-41 Q-11,-49 -3,-50 A4.5,4.5 0 0 1 2,-57.5 A3.5,3.5 0 0 1 7.5,-54 Q4,-54 3,-50 Q11,-49 13.5,-41 Q13.5,-37 17,-35 Q13,-33 13,-29 Q10,-29 8,-26 Q6,-28 4,-24.5 Q0,-27 -3,-24.5 Q-5,-28 -8,-26 Q-10,-29 -13,-29Z')+S('M-8,-43 Q-4,-47 1,-45')+S('M5,-39 Q8,-41 9.5,-38')+S('M-6,-33 Q-4,-36 -1,-35')}
 return g};
return mk})();
if(!H.HATS43){const P_=fn=>HATS.push(fn)-1;
 const straw=(k,sk)=>v=>{const lo=mkHair(k,['#fffdfb','#d9cfe6',null])(sk)(v);
  return lo+`<ellipse cx="0" cy="-45" rx="22" ry="5.4" fill="#f3dfa8"/><path d="M-12,-46 Q-13,-61 0,-61 Q13,-61 12,-46 Q0,-42 -12,-46Z" fill="#f3dfa8"/><path d="M-12,-48.5 Q0,-44.5 12,-48.5" fill="none" stroke="#f08f96" stroke-width="3.2"/>`};
 const pilot=(col,puffy)=>v=>{const b=v==='bq'||v==='back',s=v==='fq'?3:0,g=(x)=>`<circle cx="${x}" cy="-52" r="5.6" fill="#e6b84f" stroke-width="1.4"/><circle cx="${x}" cy="-52" r="3.5" fill="#aedbee" stroke-width="1"/>`;
  const tuft=puffy&&!b?(v==='side'?'':`<path d="M${-13+s},-30 a6,6 0 0 1 -6,-8 l6,-2Z M${13+s},-30 a6,6 0 0 0 6,-8 l-6,-2Z" fill="#fffdfb" stroke-width="1.5"/>`):'';
  if(b)return `<path d="M-15,-26 Q-19,-58 0,-59 Q19,-58 15,-26 Q0,-20 -15,-26Z" fill="${col}"/><path d="M-16,-49 H16" stroke="#5c4030" stroke-width="3"/>`;
  if(v==='side')return tuft+`<path d="M-13,-29 Q-18,-57 -1,-58 Q13,-57 12,-45 Q3,-46 -2,-40 Q-1,-32 -4,-28 Q-8,-25 -13,-29Z" fill="${col}"/><path d="M-15,-48 L12,-50" stroke="#5c4030" stroke-width="3"/>`+g(9);
  return tuft+`<path d="M${-15+s},-30 Q${-19+s},-58 ${s},-59 Q${19+s},-58 ${15+s},-30 Q${13+s},-27 ${10+s},-30 Q${13+s},-44 ${7+s},-45 Q${s},-47 ${-7+s},-45 Q${-13+s},-44 ${-10+s},-30 Q${-13+s},-27 ${-15+s},-30Z" fill="${col}"/><path d="M${-16+s},-50 H${16+s}" stroke="#5c4030" stroke-width="3"/>`+g(-6+s)+g(7+s)};
 const W=['#fffdfb','#d9cfe6'],W2=['#eef3fd','#c0cbe8'],W3=['#fff3f6','#eccbd8'],TIP=['#f6cfdc','#cfe0f6','#dccff2'],SKS=['#fbdcc0','#f0c8a4','#e8b48a','#c98a5e','#a86a45'];
 const by={},stw={},one={};SKS.forEach(sk=>{by[sk]=[];one[sk]={};for(const k of ['1','2','3','4','5','6'])[W,W2,W3].forEach((q,i)=>{if(i&&(k==='3'||k==='4')&&i===2)return;const id=P_(mkHair(k,[...q,k==='2'?TIP[i]:null])(sk));by[sk].push(id);if(!i){by[sk].push(id);one[sk][k]=id}});stw[sk]=P_(straw(pk(['2','4']),sk))});stw.girl=P_(straw('4','#fbdcc0'));
 H.HATS43={by,one,stw,pilot:P_(pilot('#6f8fbf',1)),pilotR:P_(pilot('#a86a45',0))}}
const HT=H.HATS43;
const CSH=['#a9c9e8','#f2b7c6','#cdb7e6','#f6d9a0','#a8dcc8','#b8d0f0'],CPA=['#8f86bd','#7fa3c4','#c98fa6','#7fa898'],CSK=['#fbdcc0','#f0c8a4','#e8b48a','#c98a5e','#a86a45'];
const CLD=(o={})=>{const sk=o.skin||pk(CSK);const q={top:{sky:o.wear||pk(['A','B','F'])},bottom:'pants',skin:sk,hair:'#fffdfb',hs:0,shirt:pk(CSH),pants:pk(CPA),hat:pk(HT.by[sk]),plain:true,...o};if(q.hat==='straw')q.hat=HT.stw[sk];return q};
const VIS=(o={})=>({top:pk(['long','tee','long']),bottom:'pants',shirt:pk(['#c4573a','#5f7a9a','#d9a23a','#6a8f5a','#8a6a9a']),pants:pk(['#5a6b7a','#6b5a4a','#4a5a6a']),scarf:r()<.4?pk(['#f2a3b3','#f6d27a','#a9c4ec']):undefined,...o});
OUTFITS[N]=o=>{if(o.top||o.plain)return o;return r()<.6?{...o,...CLD()}:{...o,...VIS()}};
const PP=(x,y,d,view,pose,wear,o={},an)=>act(x,y,d,{view,pose,...wear,...o},an);
const hand=v=>v==='side'?[13,-18]:v==='fq'?[9,-18]:null;
const at=(v,s,dx=0,dy=0)=>{const h=hand(v);return h?`<g transform="translate(${h[0]+dx},${h[1]+dy})">${s}</g>`:''};
/* 角色（使用者 12-23 定案） */
const shO={top:{sky:'F'},bottom:'pants',skin:'#fbdcc0',hair:'#fbf7f2',hs:0,shirt:'#f6d27a',pants:'#8fb8a0',hat:HT.stw.girl,plain:true};
const crook=`<path d="M0,18 V-34 Q0,-46 9,-45 Q16,-42 13,-36" fill="none" stroke="${OL}" stroke-width="4.8"/><path d="M0,18 V-34 Q0,-46 9,-45 Q16,-42 13,-36" fill="none" stroke="#c98f55" stroke-width="2.6"/>`;
const crO={top:{sky:'A'},bottom:'pants',skin:'#c98a5e',hair:'#fbf7f2',hs:0,shirt:'#f08f96',pants:'#6f8fbf',hat:HT.one['#c98a5e']['3'],plain:true};
const apr=v=>v==='side'?`<path d="M1,-16 H7 L8,-3 H1Z" fill="#fff3da" stroke-width="1.4"/>`:v==='bq'||v==='back'?`<path d="M-8,-9 H8" stroke="#fff3da" stroke-width="2"/>`:`<path d="M-4,-16 H8 L10,-3 H-6Z" fill="#fff3da" stroke-width="1.4"/>`;
/* 師傅自己的灰藍大剪刀（和要找的粉紅握把剪刀不一樣） */
const shears=`<g transform="translate(3,-5) rotate(24) scale(.62)"><path d="M-4,0 L-9,-20 Q-1,-14 1,-2Z" fill="#d9dfe8"/><path d="M4,0 L9,-20 Q1,-14 -1,-2Z" fill="#c0c8d6"/><path d="M-4,-1 Q-14,6 -8,16 Q0,22 8,16 Q14,6 4,-1" fill="none" stroke="${OL}" stroke-width="7"/><path d="M-4,-1 Q-14,6 -8,16 Q0,22 8,16 Q14,6 4,-1" fill="none" stroke="#7d8aa3" stroke-width="3.6"/></g>`;
const piO={top:{sky:'B'},bottom:'pants',skin:'#fbdcc0',hair:'#fbf7f2',hs:0,shirt:'#f6d27a',pants:'#7fa3c4',hat:HT.pilot,scarf:'#f2a3b3',plain:true};
/* 小雲：淡粉色＋小星星 */
const babyBody=(f1='#fdeaf1',d='#eec3d5')=>`<path d="M-26,-14 A10,10 0 0 1 -24,-31 A10.5,10.5 0 0 1 -11,-43 A12.5,12.5 0 0 1 12,-43 A10.5,10.5 0 0 1 24,-31 A10,10 0 0 1 26,-14 A9,9 0 0 1 10,-9 A10,10 0 0 1 -10,-9 A9,9 0 0 1 -26,-14Z" fill="${f1}"/><path d="M-26,-14 A9,9 0 0 0 -10,-9 A10,10 0 0 0 10,-9 A9,9 0 0 0 26,-14 A10,10 0 0 0 28,-24 Q16,-12 -26,-14Z" fill="${d}" stroke="none"/>`;
const babyFace=m=>`<g stroke="none"><circle cx="-7" cy="-25" r="2.4" fill="${OL}"/><circle cx="8" cy="-25" r="2.4" fill="${OL}"/><circle cx="-6.2" cy="-25.8" r=".8" fill="#fff"/><circle cx="8.8" cy="-25.8" r=".8" fill="#fff"/><ellipse cx="-14" cy="-20" rx="4" ry="2.5" fill="#f4a0b4"/><ellipse cx="15" cy="-20" rx="4" ry="2.5" fill="#f4a0b4"/></g><path d="M-3,-20 ${m}" fill="none" stroke-width="1.7"/>`;
const starP=(x,y,R)=>`<path d="M${[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*.45:R;return f(x+Math.cos(a)*q)+','+f(y+Math.sin(a)*q)}).join(' L')}Z" fill="#f6d27a" stroke-width="1.4"/>`;
const drops=`<path d="M-15,-3 v4 M0,0 v4 M14,-3 v4" fill="none" stroke="#8fc6ea" stroke-width="2.4"/>`;
const bowT=`<path d="M-24,-15 Q0,-4 25,-15" fill="none" stroke="${OL}" stroke-width="5.6"/><path d="M-24,-15 Q0,-4 25,-15" fill="none" stroke="#7cc3a8" stroke-width="3.2"/><path d="M0,-9 q-10,-8 -11,1 q2,6 11,-1Z M0,-9 q10,-8 11,1 q-2,6 -11,-1Z" fill="#a5dcc6" stroke-width="1.5"/>`;
const babySad=()=>`<g class="bb43">${babyBody()}${babyFace('q3.5,-3 7,0')}${starP(20,-41,8)}${drops}</g>`;
const babyOK=()=>`<g class="bb43">${babyBody()}${babyFace('q3.5,5 7,0')}${starP(20,-41,8)}${bowT}</g>`;
/* 綿羊：黑臉羊為主，混一點有翅膀的（A 收在背上的羽毛翅膀）；不用粉色 */
const swl=(x,y,s,c)=>L_.swirl(x,y,s,c);
const wingA=`<path d="M3,-17 Q4,-27 -5,-31 Q-15,-35 -25,-33 Q-24,-28 -20,-26 Q-23,-24 -21,-21 Q-18,-19 -15,-19 Q-16,-16 -12,-14 Q-3,-11 3,-17Z" fill="#fffdfb" stroke-width="1.8"/><path d="M-19,-26 Q-12,-26 -7,-23 M-14,-19 Q-9,-20 -5,-19" fill="none" stroke="#b9a7cf" stroke-width="1.5"/>`;
const sheepA=(o={})=>{const w=o.wing,c=o.c||(w?'#e6dbf8':pk(['#fffaf4','#fffaf4','#eaf2fb','#f1eafa']));return `<ellipse cx="4" cy="1" rx="18" ry="4" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M-8,0 V-8 M7,0 V-8" stroke-width="3.4" fill="none"/><path d="M-16,-8 A8,8 0 0 1 -19,-20 A9,9 0 0 1 -9,-30 A10,10 0 0 1 8,-30 A9,9 0 0 1 18,-19 A8,8 0 0 1 14,-7 A9,9 0 0 1 0,-5 A9,9 0 0 1 -16,-8Z" fill="${c}"/>${w?'':swl(-3,-13,.8,'#cdb7d6')}<ellipse cx="19" cy="-20" rx="6.5" ry="8" fill="#6b5a72"/>${o.sleep?`<path d="M18,-20 q2.5,2 5,0" fill="none" stroke="#fff" stroke-width="1.3"/>`:`<circle cx="21" cy="-21" r="1.5" fill="#fff" stroke="none"/>`}<path d="M12,-26 q-6,-2 -7,3 q5,3 8,0Z" fill="#6b5a72"/>${w?wingA:''}`};
const shorn=`<ellipse cx="2" cy="1" rx="15" ry="3.5" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M-8,0 V-9 M7,0 V-9" stroke-width="3" fill="none"/><path d="M-13,-13 Q-13,-21 0,-21 Q12,-21 12,-13 Q11,-7 0,-7 Q-12,-7 -13,-13Z" fill="#f7e2d6"/><path d="M-13,-15 q-5,-1 -5,3" fill="none"/><ellipse cx="15" cy="-21" rx="6" ry="7.5" fill="#6b5a72"/><circle cx="17" cy="-22" r="1.5" fill="#fff" stroke="none"/><path d="M10,-30 a4,4 0 0 1 8,-1 a3,3 0 0 1 1,5 h-8Z" fill="#fffaf4" stroke-width="1.4"/>`;
H.CH43={shO,crO,piO,PP,at,babySad,babyOK,sheepA,shorn,CLD,VIS,crook,apr,shears};

/* ================= 3. 物件與干擾物（12 種 × 4 個；使用者 12-23 定案） ================= */
for(const k in AR43)if(!ART[k])ART[k]=AR43[k];
Object.assign(DECOY,DE43);
const OLD={vane28:{id:'vane28',name:'風向雞',short:'風向雞',r:16,rot:8},kite36:{id:'kite36',name:'菱形風箏',short:'風箏',r:16,rot:10}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const tW='tW43',tE='tE43',mW='mW43',mE='mE43',p1='p143',p2='p243',lW='lW43',lE='lE43',fA='fA43',wS='wS43',eS='eS43';
/* regions 的順序：前 2 個露一角、第 3 個拿在手上、第 4 個融進佈景（毛線球、沙袋、泡芙、風箏的第 4 個會動） */
LEVELS[N].types=[
 {id:'cot43',name:'棉花糖串',short:'棉花糖',r:16,rot:10,regions:[wS,tE,lE,mW]},
 {id:'shr43',name:'剪羊毛剪刀',short:'剪刀',r:16,rot:14,regions:[eS,mE,wS,p1]},
 {id:'yar43',name:'羊毛線球',short:'毛線球',r:16,rot:14,regions:[lW,eS,tW,p1]},
 {id:'cap43',name:'飛行員皮帽',short:'皮帽',r:16,rot:8,regions:[lE,wS,mE,eS]},
 {id:'puf43',name:'雲朵奶油泡芙',short:'泡芙',r:16,rot:8,regions:[mE,wS,fA,tW]},
 {id:'bot43',name:'小羊奶瓶',short:'奶瓶',r:15,rot:12,regions:[eS,lW,mW,fA]},
 {id:'pil43',name:'雲朵抱枕',short:'抱枕',r:17,rot:8,regions:[tW,p1,wS,mE]},
 {id:'wng43',name:'翅膀背包',short:'翅膀背包',r:17,rot:8,regions:[lE,eS,tE,wS]},
 {id:'snd43',name:'熱氣球沙袋',short:'沙袋',r:16,rot:8,regions:[fA,mW,p1,lE]},
 {id:'shp43',name:'小飛艇玩具',short:'小飛艇',r:17,rot:8,regions:[eS,lE,mW,tE]},
 old('vane28',[tE,fA,mE,wS]),
 old('kite36',[wS,mE,p2,tE])];

/* ================= 4. 地面：天空、雲島、瀑布、彩虹橋、碼頭 ================= */
const PIER=[860,2260,360,90];
let GR=null;
function ground(){if(!GR){L_.seed(43);const G=[];
 const rr=(a,b)=>a+L_.R()*(b-a);
 let s=`<defs><linearGradient id="sky43" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c3b4"/><stop offset=".13" stop-color="#fbe0cd"/><stop offset=".3" stop-color="#d3e6f3"/><stop offset="1" stop-color="#a5cdea"/></linearGradient></defs><rect x="-230" y="0" width="2520" height="2880" fill="url(#sky43)" stroke="none"/><circle cx="1500" cy="205" r="118" fill="#fff0cf" opacity=".6" stroke="none"/><circle cx="1500" cy="205" r="66" fill="#ffe0a0" stroke="none"/>`;
 for(let i=0;i<40;i++){const x=rr(-180,2240),y=rr(60,2800),k=rr(.7,1.8);s+=`<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" opacity=".55" stroke="none" fill="#fff"><ellipse rx="62" ry="13"/><ellipse cx="-16" cy="-9" rx="26" ry="13"/><ellipse cx="18" cy="-7" rx="21" ry="10"/></g>`}
 for(const[x,y]of [[1050,1175],[30,1900],[1180,1905],[1330,1545],[1590,2235]])s+=`<g transform="translate(${x},${y})" opacity=".55" stroke="none"><ellipse rx="95" ry="34" fill="#b5cf98"/><path d="M-50,4 h30 v-14 h-30Z M10,-4 h20 v-10 h-20Z" fill="#d6ad86"/><path d="M-54,-10 h38 l-19,-12Z M6,-14 h28 l-14,-9Z" fill="#c98474"/><path d="M-90,14 Q0,2 90,16" stroke="#e9dcae" stroke-width="5" fill="none"/></g>`;
 for(const k of ['s3','top','pa','mk','fm','pr','s1','s2']){const q=ISL[k];s+=L_.island(q.P,q.h,q.c,q.o,q.sty)}
 s+=L_.fall(...FALL)+L_.pond(...POND);
 s+=L_.rainbow(290,2030,250,1750,20)+L_.rainbow(1220,1480,1390,1330,90)+L_.rainbow(1310,860,1100,810,110)+L_.rainbow(1240,1640,1470,1790,70);
 s+=L_.pier(...PIER);GR=s}
 return `<style>
.bb43{animation:bb43 1.8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes bb43{from{transform:translateY(0) scale(1,1)}to{transform:translateY(-5px) scale(1.03,.97)}}
.wf43{animation:wf43 1.5s linear infinite}@keyframes wf43{from{transform:translateY(-34px);opacity:.25}30%{opacity:.95}70%{opacity:.95}to{transform:translateY(46px);opacity:.15}}
.sp43{animation:sp43 1s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes sp43{from{transform:translateY(1px) scale(1,.94)}to{transform:translateY(-3px) scale(1.02,1.05)}}
.jp43{animation:jp43 1.1s cubic-bezier(.3,0,.6,1) infinite alternate}@keyframes jp43{from{transform:translateY(0)}to{transform:translateY(-30px)}}
.fl43{animation:fl43 2.6s ease-in-out infinite alternate}@keyframes fl43{from{transform:translateY(0)}to{transform:translateY(-9px)}}
.sw43{animation:sw43 1.7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0%}@keyframes sw43{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.zz43{animation:zz43 2.4s ease-in-out infinite}@keyframes zz43{0%{opacity:0;transform:translateY(4px)}40%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
.rn43{animation:rn43 .8s linear infinite}@keyframes rn43{from{transform:translateY(-3px);opacity:0}40%{opacity:1}to{transform:translateY(8px);opacity:0}}
</style><g transform="translate(${X0},0)">${GR}</g>`}

/* ================= 5. 佈景 ================= */
const ROOF=['#f2a3b3','#a9c4ec','#f6c98a','#a9d9c0','#c3afe6'];
const TREEC=['#f6bccb','#bfe2cf','#cdbdea','#f8d9a8'];
const G2=s=>`<g stroke="${OL}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
const cp=L_.cp,mix=L_.mix;
/* 蓬蓬的矮雲丘：可以藏東西 */
const puffy=(cs,c,y0=0)=>{const ln=mix(c,'#6a54a4',.55),d=cs.map(q=>cp(q[0],q[1],q[2])).join('');return `<path d="${d}" fill="${ln}" stroke="${ln}" stroke-width="3.4"/><path d="${d}" fill="${mix(c,'#6a54a4',.2)}" stroke="none"/><path d="${cs.map(q=>cp(q[0]-q[2]*.05,q[1]-q[2]*.15,q[2]*.88)).join('')}" fill="${c}" stroke="none"/><path d="${cs.map(q=>cp(q[0]-q[2]*.15,q[1]-q[2]*.32,q[2]*.56)).join('')}" fill="${mix(c,'#ffffff',.4)}" stroke="none"/>`};
const moundA=c=>puffy([[-26,-11,13],[-10,-17,18],[10,-19,19],[27,-11,13],[0,-9,16]],c);
const bushA=c=>puffy([[-19,-10,12],[-7,-20,14],[10,-20,14],[20,-10,12],[1,-9,14]],c)+[[-12,-18],[4,-26],[13,-12],[-3,-8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#fff6d8" stroke="#d99a8a" stroke-width="1"/>`).join('');
const treeA=c=>`<ellipse cx="4" cy="1" rx="24" ry="5" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M-5,0 Q-3,-20 -5,-34 H6 Q4,-18 7,0Z" fill="#b98a78"/>`+puffy([[-19,-40,14],[-10,-58,16],[9,-61,17],[21,-46,14],[14,-33,13],[-6,-33,14],[1,-46,18]],c)+swl(1,-44,.9,mix(c,'#6a4f96',.4));
const woolP=puffy([[-20,-9,11],[-6,-10,12],[9,-10,12],[21,-8,10],[-12,-22,11],[4,-24,13],[15,-20,10]],'#fffaf4')+swl(2,-19,.9,'#cdb7d6')+swl(-13,-7,.6,'#cdb7d6')+swl(15,-7,.6,'#cdb7d6');
const crate=`<ellipse cx="4" cy="1" rx="22" ry="4" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M16,0 l7,-5 V-29 L16,-24Z" fill="#a8744c"/><path d="M-18,-24 l7,-5 H23 L16,-24Z" fill="#e3bd8c"/><rect x="-18" y="-24" width="34" height="24" fill="#d0a06a"/><path d="M-18,-16 H16 M-18,-8 H16" stroke-width="1.3"/><path d="M-18,-24 h6 v24 h-6Z M10,-24 h6 v24 h-6Z" fill="#b98554" stroke-width="1.3"/>`;
const sacksA=`<ellipse cx="2" cy="1" rx="26" ry="4" fill="#5c4a7a" opacity=".18" stroke="none"/>${[[-13,0,'#cfe0f2'],[13,0,'#e6d8f4'],[0,-15,'#dcefe2']].map(([x,y,c])=>`<g transform="translate(${x},${y})"><path d="M-13,0 Q-16,-13 -7,-18 H7 Q16,-13 13,0Z" fill="${c}"/><path d="M7,-18 Q16,-13 13,0 H6 Q11,-10 3,-18Z" fill="${mix(c,'#6a54a4',.25)}" stroke="none"/><path d="M-8,-18 a4,4 0 0 1 5,-5 a5,5 0 0 1 8,0 a4,4 0 0 1 4,5Z" fill="#fffaf4" stroke-width="1.4"/></g>`).join('')}`;
const basketA=`<ellipse cx="2" cy="1" rx="17" ry="3.5" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M-14,-14 A6,6 0 0 1 -5,-21 A7,7 0 0 1 7,-20 A5,5 0 0 1 14,-14Z" fill="#dfeefa" stroke-width="1.5"/><path d="M-16,-14 H16 L12,0 H-12Z" fill="#e0b27c"/><path d="M-14,-9 H14 M-13,-4 H13 M-6,-14 L-5,0 M6,-14 L5,0" stroke-width="1.1" fill="none"/>`;
const lampA=`<ellipse cx="2" cy="1" rx="9" ry="3" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M0,0 V-62" stroke="${OL}" stroke-width="5"/><path d="M0,0 V-62" stroke="#c98f55" stroke-width="2.6"/><circle cx="0" cy="-72" r="20" fill="#fff0b8" opacity=".35" stroke="none"/>${puffy([[-8,-70,7],[0,-76,9],[8,-70,7],[0,-68,7]],'#ffeeb0')}`;
const vegA=c=>`<path d="M-12,0 Q-15,-9 -7,-12 Q0,-17 8,-12 Q15,-9 12,0 Q0,4 -12,0Z" fill="#8fcba0"/>${puffy([[-5,-10,6],[4,-11,7],[0,-6,6]],c)}`;
const potA=`<ellipse cx="2" cy="1" rx="11" ry="3" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M-10,-14 H10 L7,0 H-7Z" fill="#e2a58e"/><path d="M0,-14 V-26 M-3,-14 L-8,-23 M3,-14 L8,-23" stroke="#7dbb86" stroke-width="2.2" fill="none"/>${[[0,-29,'#a9c4ec'],[-9,-25,'#f6d27a'],[9,-25,'#cdbdea']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4.4" fill="${c}" stroke-width="1.4"/>`).join('')}`;
const hedgeF=G2(L_.fence(5));
Object.assign(KIND,{tree43:{w:52,h:76,fn:()=>G2(treeA(pk(TREEC)))},bush43:{w:54,h:36,fn:()=>G2(bushA(pk(['#bfe2cf','#cfe6c0','#d5c8ee'])))},mound43:{w:70,h:38,fn:()=>G2(moundA(pk(['#fffdfb','#f3ecfb','#e9f2fb','#fff1e8'])))},
 wool43:{w:56,h:36,fn:()=>G2(woolP)},crate43:{w:42,h:30,fn:()=>G2(crate)},sacks43:{w:54,h:38,fn:()=>G2(sacksA)},basket43:{w:34,h:24,fn:()=>G2(basketA)},lamp43:{w:22,h:88,fn:()=>G2(lampA)},pot43:{w:24,h:34,fn:()=>G2(potA)},
 veg43:{w:28,h:20,fn:()=>G2(vegA(pk(['#fff6ea','#f6e2ee','#e6ecfa'])))},
 sheep43:{w:42,h:38,fn:()=>sheepA({wing:r()<.16})},sheepZ43:{w:42,h:38,fn:()=>sheepA({sleep:1})+`<g class="zz43"><path d="M26,-34 h6 l-6,7 h6" fill="none" stroke="#8a78b8" stroke-width="1.8"/></g>`},
 walker43:{w:30,h:62,fn:()=>{const v=pickView();return act(0,0,r()<.5?1:-1,{view:v,pose:walkPose(v)},'step')}},
 kid43:{w:24,h:50,fn:()=>{const v=pickView();return `<g transform="scale(.82)">${act(0,0,r()<.5?1:-1,{view:v,pose:walkPose(v)},'step')}</g>`}},
 pair43:{w:58,h:62,fn:()=>act(-14,0,1,{view:pk(['side','fq']),pose:pk(['stand','reach']),mood:2},'nod')+act(14,0,-1,{view:pk(['side','fq']),pose:pk(['stand','reach']),mood:2},'nod')},
 look43:{w:28,h:62,fn:()=>{const v=pk(['bq','back','fq']);return act(0,0,r()<.5?1:-1,{view:v,pose:pk(['up','stand']),mood:3},'nod')}},
 sit43:{w:32,h:44,fn:()=>act(0,-2,r()<.5?1:-1,{view:pk(['side','fq']),pose:'sit',mood:2})}});
const DK=Object.keys(DE43);DK.forEach(k=>KIND[k]={w:36,h:38,fn:()=>T(0,-16,1,DE43[k])});
H.ANIMX[N]={walker43:['bob'],kid43:['bob'],sheep43:['bob','sway'],look43:['nod']};
['house43','stall43','tree43','bush43','mound43','wool43','crate43','sacks43','basket43','balloon43','pot43','quilt43','well43'].forEach(k=>OCCK.add(k));
const RL=(x,y,w,h)=>({x:x+X0,y,w,h});
Object.assign(REG,{tW43:RL(400,470,320,490),tE43:RL(720,470,400,470),mW43:RL(400,1300,260,480),mE43:RL(660,1300,600,480),p143:RL(1270,680,380,700),p243:RL(1500,680,320,700),
 lW43:RL(400,2020,340,470),lE43:RL(740,2020,400,470),fA43:RL(1400,1690,560,390),wS43:RL(40,480,400,2010),eS43:RL(1650,660,370,1760),isl43:RL(1130,360,900,2120),all43:RL(40,440,1990,2070)});
H.SCREG[N]=['tW43','tE43','mW43','mE43','p143','p243','lW43','lE43','fA43','wS43','eS43'];
H.DECOYSKIP[N]=.12;
const Dc=(ids,w=.45)=>ids.map(k=>[k,w*.82]);
const GRS=[['bush43',.2],['mound43',.24]];
Object.assign(POOL,{
 tW43:[...GRS,['pot43',.16],['basket43',.08],...Dc(['dcot43','dyar43','dpuf43','dpil43','dkite43','dvane43'])],
 tE43:[...GRS,['pot43',.16],['crate43',.06],...Dc(['dwng43','dshp43','dcap43','dbot43','dkite43','dcot43'])],
 mW43:[['mound43',.16],['crate43',.14],['basket43',.14],['sacks43',.1],...Dc(['dcot43','dpuf43','dshr43','dsnd43','dbot43','dyar43'])],
 mE43:[['mound43',.16],['crate43',.14],['basket43',.14],['pot43',.1],...Dc(['dcot43','dpuf43','dpil43','dvane43','dcap43','dwng43'])],
 p143:[...GRS,['wool43',.2],['sheep43',4],['sheepZ43',.6],...Dc(['dshr43','dyar43','dbot43','dpil43'],.36)],
 p243:[...GRS,['wool43',.2],['sheep43',4],['sheepZ43',.6],...Dc(['dbot43','dyar43','dkite43','dwng43'],.36)],
 lW43:[...GRS,['crate43',.18],['sacks43',.12],...Dc(['dsnd43','dcap43','dshr43','dvane43','dshp43','dbot43'])],
 lE43:[['mound43',.18],['crate43',.18],['sacks43',.12],...Dc(['dsnd43','dcap43','dshp43','dkite43','dwng43','dcot43'])],
 fA43:[...GRS,['veg43',.3],['basket43',.16],...Dc(['dsnd43','dpuf43','dvane43','dbot43','dpil43'])],
 wS43:[...GRS,['crate43',.12],['basket43',.12],['pot43',.1],...Dc(['dcot43','dsnd43','dkite43','dshp43','dpuf43','dcap43','dwng43'],.6)],
 eS43:[...GRS,['wool43',.14],['basket43',.12],...Dc(['dyar43','dbot43','dshr43','dpil43','dshp43','dvane43'],.6)],
 decor43:[['mound43',.7],['bush43',.5],['pot43',.2]],dec43:Dc(DK,.9)});
Object.assign(VPLAN,{tW43:{walker43:3,chat:2,pair43:1,kid43:2,look43:2},tE43:{walker43:3,chat:2,pair43:2,kid43:2,look43:2,handInHand:1},
 mW43:{walker43:4,chat:2,pair43:2,kid43:2,carryBox:1},mE43:{walker43:6,chat:4,pair43:3,kid43:3,handInHand:1,dogWalk:1},
 p143:{walker43:2,chat:1,kid43:2,sit43:1},p243:{walker43:2,chat:1,kid43:2,sit43:1},
 lW43:{walker43:4,chat:2,pair43:2,kid43:2,carryBox:1,look43:1},lE43:{walker43:5,chat:3,pair43:2,kid43:2,look43:3,dogWalk:1},
 fA43:{walker43:3,chat:1,kid43:1},wS43:{walker43:6,chat:3,pair43:2,kid43:3,sit43:2,handInHand:1},eS43:{walker43:4,chat:2,kid43:2,look43:2}});

const A=(x,y,w,h,k,svg,o)=>add(X(x),y,w,h,k,svg,o);
const big=sp=>{if(sp)sp.shapeHit=true;return sp};
const tryA=(x,y,w,h,k,svg,o)=>(!blockedL(x,y)&&canPlace(X(x),y,w,h,false,.6))?A(x,y,w,h,k,svg,o):null;
/* 故事角色的固定位置：女孩在牧場南邊、小雲在牧場東北的羊群裡、師傅在市集西邊的羊毛攤 */
const FIX={giver:[X(1480),1330],target:[X(1770),1030],helper:[X(330),1650]};
/* 送貨綿羊走的小路（先佔起來，不放別的東西） */
const LANE=[[1330,1180],[1470,1130],[1640,1110],[1800,1130],[1930,1080]];
const cloudQ=c=>puffy([[-16,-5,7],[-5,-9,9],[7,-9,9],[17,-5,7]],c);
function structures(){
 mark(X(1010),590,96,190,1); /* 放風箏的小孩畫在最上層：四周不站人，才不會踩在別人頭上 */
 mark(FIX.giver[0],FIX.giver[1],70,72,1);mark(FIX.helper[0],FIX.helper[1],70,72,1);mark(FIX.target[0],FIX.target[1],80,64,1);
 for(let i=1;i<LANE.length;i++){const[a,b]=LANE[i-1],[c,d]=LANE[i];for(let t=0;t<=1;t+=.12)mark(X(a+(c-a)*t),b+(d-b)*t,44,34,1)}
 /* ---- 雲朵屋：1 蓬蓬積雲、4 垂垂厚雲混用，5 高高雲塔兩棟當高點 ---- */
 const roofP=(w,h,k)=>`<g transform="translate(${k==='A5'?w*.52:w*.02},${-h-w*(k==='A5'?.42:.66)})">${act(0,0,pk([1,-1]),{view:pk(['side','fq']),pose:pk(['sit','up','reach']),mood:3},'nod')}</g>`;
 const HS=[[250,720,122,88,0,'A1'],[450,630,104,98,1,'A4'],[770,640,134,102,2,'A5'],[985,740,106,82,3,'A4'],[205,905,98,72,4,'A1'],[620,770,96,74,0,'A4'],
  [190,1700,112,82,2,'A4'],[1100,1430,114,86,4,'A1'],[1820,850,134,86,3,'A4'],[220,2240,122,88,1,'A5'],[500,2140,104,78,0,'A1'],[1860,2000,104,76,2,'A1']];
 const HSAY=['雲朵屋：屋頂剛剛又長高了一點，今天早上要拿梳子梳一梳。','屋頂上的人：「從這裡看日出最清楚！順便幫屋頂拍一拍，才會蓬。」','雲朵屋的門口：「進門前請跳三下，把腳上的雲抖乾淨。」','雲朵屋：窗台上曬著小毯子，摸起來像剛出爐的麵包。','住戶：「昨天風大，隔壁的屋頂飄到我們家來了。」'];
 HS.forEach(([x,y,w,h,c,k],i)=>{const d=x<700?1:-1;const pe=i%2?roofP(w,h,k):'';
  const dr=PP(d*(w/2+16)+(d>0?w*.22:0),2,d,pk(['fq','side']),pk(['reach','stand','up']),CLD(),{mood:2},'nod');
  big(A(x,y,w*1.34,h+w*(k==='A5'?1.05:.8),'house43',G2(L_.house(w,h,ROOF[c],k))+pe+(i%3!==1?dr:''),{say:HSAY[i%5]}))});
 /* ---- 上層住家：曬雲被、澆花的雨雲、彈跳的小孩、看日出 ---- */
 big(A(870,860,130,84,'quilt43',G2(`<path d="M-58,0 V-70 M58,0 V-70" stroke-width="5"/><path d="M-58,0 V-70 M58,0 V-70" stroke="#d9ab78" stroke-width="2.6"/><path d="M-58,-66 Q0,-56 58,-66" fill="none" stroke-width="1.6"/><g class="sw43"><path d="M-44,-64 Q-24,-58 -6,-60 V-20 a5,5 0 0 1 -9,0 a5,5 0 0 1 -10,0 a5,5 0 0 1 -10,0 a5,5 0 0 1 -9,0Z" fill="#a9c4ec"/><path d="M8,-60 Q26,-58 46,-64 V-22 a5,5 0 0 1 -9,0 a5,5 0 0 1 -10,0 a5,5 0 0 1 -10,0 a5,5 0 0 1 -9,0Z" fill="#fff3da"/>${swl(-24,-38,.9,'#7f9cc8')}${swl(28,-38,.9,'#d9b98a')}</g>`)+PP(-74,2,1,'side','up',CLD(),{mood:3},'nod'),{say:'曬雲被的媽媽：「昨天下過雨的那床要多曬一下，不然晚上睡著會做游泳的夢。」'}));
 const rainC=`<g class="fl43"><g transform="translate(30,-58)">${cloudQ('#cfdff2')}<g class="rn43"><path d="M-10,6 v6 M0,8 v6 M10,6 v6" fill="none" stroke="#7fb4e0" stroke-width="2.2"/></g></g></g>`;
 [[370,520,1],[1040,590,-1],[1500,1980,1]].forEach(([x,y,d],i)=>tryA(x,y,76,76,'rain43',`<g transform="scale(${d},1)">${G2(`<g transform="translate(30,0)">${potA}</g>`+rainC)}</g>`+PP(-14*d,0,d,'side','reach',CLD(),{mood:2},'nod'),{say:['澆花的人：（拉著一小朵雨雲）「再左邊一點⋯⋯好，下！」','澆花的人：「這朵雨雲今天心情不好，只肯下一點點。」','澆菜的人：「雨雲累了，讓它休息五分鐘。」'][i]}));
 [[540,900,3],[1000,2440,2]].forEach(([x,y,n],i)=>big(A(x,y,130,96,'jump43',G2(moundA('#fffdfb')).replace('<g ','<g transform="scale(1.7,1)" ')+[...Array(n)].map((_,j)=>`<g transform="translate(${-34+j*(68/(n-1))},-26)"><g class="jp43" style="animation-delay:-${j*.46}s"><g transform="scale(.82)">${act(0,0,j%2?-1:1,{view:'fq',pose:'up',mood:3})}</g></g></g>`).join(''),{say:i?'在雲上跳的小孩：「導遊說跳三下可以許願，我已經跳三百下了！」':'在雲上跳的小孩：「再高一點就摸得到太陽了！」（媽媽：「不准摸。」）'})));
 [[700,500,3],[330,470,2]].forEach(([x,y,n],i)=>tryA(x,y,34*n,44,'dawn43',[...Array(n)].map((_,j)=>PP(-(n-1)*15+j*30,0,j%2?-1:1,pk(['bq','back']),'sit',j%2?VIS():CLD(),{mood:2})).join(''),{say:i?'看日出的人：「太陽每天都從我家後面上來，我從來沒睡過懶覺。」':'看日出的一家人：「噓——它快睡醒了。」'}));
 /* ---- 棉花雲市集：攤位、排隊、秤雲、街頭樂手 ---- */
 const SHOP=[[230,1500,'c',0],[425,1430,'j',1],[965,1540,'c',2],[1130,1620,'j',3],[590,1730,'c',4],[830,1730,'t',0],[330,1335,'t',1],[380,1570,'t',4]];
 const SSAY=['棉花雲攤的老闆：「剛摘的雲，還是熱的！要粉紅早晨味，還是藍藍下午味？」','果醬攤：「日出果醬，早上五點現撈的。抹在雲上，會發亮喔。」','棉花雲攤：「大朵還小朵？大朵的要繫繩子，不然會飛走。」','果醬攤：「這罐是雨後的味道，聞起來像剛洗好的衣服。」','棉花雲攤：「不好意思，剛剛那朵自己飄走了⋯⋯我再捲一朵給你。」','雲毯攤：「一條蓋肚子，兩條蓋全家，三條就會浮起來。」','雲毯攤：「摸摸看！⋯⋯摸太久會睡著，請小心。」','雲毯攤：「這條會自己跟著你走，不過它認床。」'];
 SHOP.forEach(([x,y,k,c],i)=>{const sp=big(A(x,y,120,106,'stall43',PP(0,-26,i%2?1:-1,'fq',pk(['up','reach']),CLD({wear:'C'}),{mood:3},'nod')+G2(L_.stall(ROOF[c],k))+PP(i%2?-72:74,2,i%2?1:-1,pk(['side','bq']),'reach',i%3?VIS():CLD(),{mood:2},'nod'),{say:SSAY[i]}))});
 for(let i=0;i<5;i++)tryA(300+i*29,1522+i*9,26,60,'queue43',act(0,0,-1,{view:pk(['side','bq','side']),pose:pk(['stand','hold','up']),mood:pk([1,2,2])},'nod'),{say:pk(['排隊的人：「聽說粉紅色那種，吃一口會打粉紅色的嗝。」','排隊的人：「我前面那位，已經跟老闆聊了十分鐘的雲。」','排隊的小孩：「媽媽，我可以吃隔壁那朵嗎？」「那是人家的頭髮。」'])});
 tryA(880,1650,80,66,'scale43',G2(`<path d="M16,0 V-34 M2,-34 H30" stroke-width="3"/><rect x="6" y="-6" width="20" height="6" fill="#c98f55"/><path d="M2,-34 v8 M30,-34 v14" stroke-width="1.3"/><path d="M-6,-26 h16 q-8,7 -16,0Z M22,-20 h16 q-8,7 -16,0Z" fill="#f6d27a"/><g transform="translate(2,-24) scale(.5)">${cloudQ('#fffdfb')}</g><rect x="26" y="-28" width="8" height="8" fill="#9aa0a8"/>`)+PP(-20,0,1,'side','reach',CLD(),{mood:1},'nod'),{say:'秤雲的人：「一朵雲⋯⋯零公克。再一朵⋯⋯還是零公克。這生意怎麼做？」'});
 tryA(620,1590,60,66,'music43',PP(0,0,1,'fq','hold',CLD({wear:'C'}),{mood:3,extra:`<g transform="translate(6,-15)"><path d="M-9,2 Q-9,-6 0,-6 Q9,-6 9,2 Q9,8 0,8 Q-9,8 -9,2Z" fill="#c98f55" stroke-width="1.5"/><path d="M7,-4 L20,-15" stroke-width="3"/><circle cx="0" cy="1" r="2.6" fill="#5a3a2a" stroke="none"/></g>`},'nod')+`<g transform="translate(20,-58)">${H.noteM?H.noteM(0,0):''}</g>`,{say:'街頭樂手：♪ 雲啊雲啊你別走，走了我就沒屋頂～'});
 [[520,1520,1],[905,1445,-1]].forEach(([x,y,d],i)=>tryA(x,y,40,62,'pool43',PP(0,0,d,'side',i?'reach':'crouch',i?VIS():CLD(),{mood:3},'nod'),{say:i?'遊客：「瀑布的水冰冰甜甜的！⋯⋯咦，可以喝嗎？」':'池邊的人：「水從上面那層流下來，樓上的人洗菜要先講一聲。」'}));
 /* ---- 雲朵綿羊牧場：剪毛站、數羊、跳柵欄、抱羊 ---- */
 [[1340,1010],[1520,980],[1600,1400],[1790,1190]].forEach(([x,y])=>{if(!blockedL(x,y))A(x,y,104,26,'fence43',`<g transform="translate(-44,0)">${hedgeF}</g>`,{say:'白色的柵欄：綿羊其實一跳就過，只是給牠們一點面子。'})});
 big(A(1660,800,120,70,'shear43',G2(`<g transform="translate(-34,0)">${woolP}</g>`)+`<g transform="translate(34,0)">${shorn}</g>`+PP(8,2,1,'side','reach',CLD(),{mood:3,extra:apr('side')},'nod'),{say:'剪毛站：剛剪完的綿羊輕飄飄的，正在找自己的衣服。'}));
 big(A(1520,985,60,70,'hop43',`<g class="jp43">${sheepA({wing:1})}</g>`,{mark:false,say:'跳柵欄的綿羊：（第一百零八隻）'}));
 tryA(1410,900,60,46,'sleep43',PP(-10,-2,1,'side','sit',CLD(),{mood:2})+`<g transform="translate(22,0)">${sheepA({sleep:1})}</g><g class="zz43"><path d="M4,-52 h7 l-7,8 h7" fill="none" stroke="#8a78b8" stroke-width="2"/></g>`,{say:'數羊的人：「⋯⋯三十七⋯⋯三十⋯⋯八⋯⋯呼⋯⋯」'});
 [[1700,960,1],[1880,1250,-1],[1590,700,1]].forEach(([x,y,d],i)=>tryA(x,y,60,60,'hug43',PP(-16*d,0,d,'side',i===1?'crouch':'reach',i===1?VIS():CLD(),{mood:3},'nod')+`<g transform="translate(${16*d},0) scale(${-d},1)">${sheepA({})}</g>`,{say:['抱羊的小孩：「軟——綿——綿——」（已經抱了二十分鐘）','梳羊毛的人：「梳一梳，才不會跟旁邊的雲打結。」','餵羊的人：「牠只吃早上的雲，下午的嫌鹹。」'][i]}));
 /* ---- 熱氣球碼頭 ---- */
 const BC=[['#f2a3b3','#fff3da','#f6c98a',1090,2385,1.05],['#a9c4ec','#fffaf0','#f2a3b3',930,2455,.9],['#a9d9c0','#fffaf0','#c3afe6',640,2470,.85]];
 BC.forEach(([a,b,c,x,y,s],i)=>big(A(x,y,170*s,270*s,'balloon43',`<g transform="scale(${s})"><g class="${i?'':'fl43'}">${PP(-11,-30,1,'fq','up',i===1?VIS():piO,{mood:3})}${PP(13,-30,-1,'fq','stand',i?CLD():VIS(),{mood:3})}${G2(L_.balloon(a,b,c))}</g></g>`,{mark:false,say:['粉紅色熱氣球：駕駛正在檢查繩子，「飛到農莊二十分鐘，順風的話十九分鐘。」','藍色熱氣球：乘客緊緊抓著籃子，「我、我只是來看看，還沒說要坐！」','綠色熱氣球：「下一班去彩虹工坊！還有兩個位子！」'][i]})));
 BC.forEach(([, , ,x,y,s])=>mark(X(x),y,164*s,262*s,1)); /* 氣球後面不站人、不放東西（物件永遠畫在最上層，會像浮在氣球上） */
 [[850,2330,-1,'拉繩子的人：「一、二、拉！⋯⋯等等，是我在被它拉。」'],[985,2260,1,'指揮的人：（揮著小旗）「往左！往左！⋯⋯那是我的左！」'],[790,2400,1,'碼頭工人：「行李請放籃子裡，雲請不要帶走。」']].forEach(([x,y,d,say],i)=>tryA(x,y,34,62,'dock43',PP(0,0,d,'side',i===1?'up':'hold',i===2?CLD({hat:HT.pilotR}):CLD(),{mood:2,extra:i===1?`<g transform="translate(20,-27)"><path d="M0,6 V-14" stroke-width="2"/><path d="M0,-14 l13,4 l-13,5Z" fill="#f08f96" stroke-width="1.3"/></g>`:at('side',i?`<rect x="-3" y="-7" width="16" height="13" rx="2" fill="#c98f55" stroke-width="1.5"/><path d="M1,-7 q4,-5 8,0" fill="none" stroke-width="1.5"/>`:`<path d="M0,0 Q14,-4 26,-22" fill="none" stroke-width="2"/>`)},'nod'),{say}));
 [[1090,2190],[1010,2130],[90,2300]].forEach(([x,y],i)=>tryA(x,y,34,62,'down43',PP(0,0,i%2?-1:1,'fq','reach',VIS(),{mood:3},'nod'),{say:['往下看的遊客：「哇！那個小小的屋頂，是不是我家？」','往下看的遊客：「下面的農莊好小喔⋯⋯我的早餐還在桌上！」','遊客：「不要往下看、不要往下看⋯⋯我看了。」'][i]}));
 /* ---- 小島農園 ---- */
 [[1580,1860,190,96,'#f6d27a'],[1800,1830,160,90,'#a9c4ec'],[1640,2040,200,92,'#f2a07a'],[1380,2388,176,92,'#cdbdea'],[1780,2402,196,100,'#f6d27a'],[1254,462,122,74,'#a9c4ec']].forEach(([x,y,w,h,c],i)=>big(A(x,y-h-20,w*1.15,h+12,'plot43',`<g transform="translate(0,${h+20})">${G2(L_.plot(w,h,c))}</g>`,{mark:false,say:['雲菜園：種的是雲朵高麗菜，太熟會自己飄起來，要用網子收。','花田：這種花一碰就「啵」一聲，變成一小朵雲。','菜園的牌子畫著一顆紅蘿蔔，可是長出來的是夕陽色的雲。','小島農園：離家最近的田，要坐飛艇來回。','小島農園：農夫忘了帶午餐，只好先吃雲。','最高的小島：這裡的花，每天最早曬到太陽。'][i]})));
 [[1580,1860,190,96],[1800,1830,160,90],[1640,2040,200,92],[1380,2388,176,92],[1780,2402,196,100],[1254,462,122,74]].forEach(([x,y,w,h])=>mark(X(x),y+4,w*1.28,h+22,1)); /* 菜園是平的：裡面不站人，才不會只露出半顆頭 */
 [[1690,1850,1],[1500,1930,-1],[1760,2050,1],[1262,2392,1],[1908,2402,-1],[1320,420,-1],[1700,2330,1]].forEach(([x,y,d],i)=>{if(blockedL(x,y))return;A(x,y,34,62,'farmer43',PP(0,0,d,pk(['side','fq']),i%2?'crouch':'reach',CLD(i%3?{}:{hat:'straw'}),{mood:2},'nod'),{say:['農夫：「這顆快飄走了，快幫我壓住！」','農夫：「拔起來要輕輕的，不然會哭成小雨。」','農夫：「今天澆水的雨雲請假。」','小島農夫：「我的鄰居？喔，在那邊那朵雲上，用喊的就好。」','小島農夫：「收成的時候最怕打噴嚏，一打全飛了。」','頂樓農夫：「這裡種什麼都早熟，連我都起得早。」','小島農夫：「你要買菜？飛艇半小時一班喔。」'][i]})});
 [[1512,2376,'sheep'],[1318,2440,'sheep'],[1846,2462,'sheep']].forEach(([x,y],i)=>A(x,y,46,40,'sheep43',G2(sheepA({c:['#fffaf4','#f3eefc','#eef5ff'][i]})),{say:['迷路的綿羊：「咩。」（牠是跟著一朵很香的菜飄過來的。）','綿羊：（假裝沒有在偷吃菜）','小島綿羊：「咩——」（隔壁島傳來一聲：「咩——」）'][i]}));
 [[1410,2446,-1],[1760,2452,1],[1640,2400,1]].forEach(([x,y,d],i)=>A(x,y,32,60,'look43',PP(0,0,d,'fq','up',CLD({}),{mood:2}),{say:['小島居民：（對著隔壁島揮手）「聽——得——到——嗎——」','小島居民：「今天風小，飛艇應該不會再停錯島了。」','小島居民：「聽得到——！你昨天就問過了——！」'][i]}));
 /* ---- 彩虹橋上的人（只走在橋上） ---- */
 const BR=[[290,2030,250,1750,20],[1220,1480,1390,1330,90],[1310,860,1100,810,110],[1240,1640,1470,1790,70]];
 BR.forEach(([x1,y1,x2,y2,up],b)=>{const cx=(x1+x2)/2,cy=(y1+y2)/2-up;[.36,.58].forEach((t,j)=>{const x=(1-t)*(1-t)*x1+2*t*(1-t)*cx+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*cy+t*t*y2;A(x,y+8,28,60,'bridge43',act(0,0,j?1:-1,{view:pk(['side','fq']),pose:'walk',mood:2},'step'),{mark:false,say:pk(['走彩虹橋的人：「我每天走紅色那條，今天想換走藍色的。」','走彩虹橋的人：「踩到黃色那條會暖暖的！」','走彩虹橋的人：「中間有點滑，彩虹剛洗過。」'])})})});
 /* ---- 樹、雲丘、路燈（每座島都要有能藏東西的佈景） ---- */
 [[330,600],[560,520],[930,540],[1080,680],[140,780],[700,930],[1090,860],[400,880],[120,1560],[1210,1450],[480,1640],[720,1690],[1050,1700],[140,1440],[880,1320],[1330,860],[1450,720],[1950,960],[1960,1180],[1300,1090],[1680,1340],[1840,700],[1560,1240],[110,2160],[380,2060],[700,2050],[980,2050],[120,2420],[420,2420],[330,2330],[760,2480],[1930,1800],[1460,1790],[1720,1720],[1560,2080],[1440,2300],[1880,2310],[1200,400],[1130,2230]].forEach(([x,y],i)=>{const k=i%3===2?'mound43':i%5===4?'bush43':'tree43',K=KIND[k];tryA(x,y,K.w,K.h,k,K.fn(),{sh:.6})});
 [[600,860],[930,900],[330,1760],[640,1640],[1160,1540],[380,2160],[620,2240],[1540,1880]].forEach(([x,y])=>tryA(x,y,22,88,'lamp43',KIND.lamp43.fn(),{sh:.4}));
 [['wool43',1360,1060],['wool43',1780,740],['wool43',1500,1220],['wool43',1920,1330],['wool43',1420,800],['sacks43',1730,870],['crate43',870,2400],['crate43',560,2380],['sacks43',1060,2480],['crate43',180,2480],['sacks43',300,2440],['crate43',700,2180],['crate43',1120,2130],['basket43',720,1540],['basket43',300,1740],['crate43',1190,1700],['sacks43',520,1760],['basket43',1490,2010],['basket43',1700,1900],['basket43',1960,1960],['crate43',100,2060]].forEach(([k,x,y])=>{const K=KIND[k];tryA(x,y,K.w,K.h,k,K.fn(),{sh:.6})});
 holders();
}
/* 拿著東西的角色：每種 4 位，這一局的物件在其中一位手上，其他人拿很像的干擾物 */
const HOLD={
 cot43:{deco:'dcot43',say:'粉紅早晨味的棉花糖，要在它飄走之前吃完。'},shr43:{deco:'dshr43',say:'這把剪刀是要還給牧場的，喀嚓喀嚓。'},yar43:{deco:'dyar43',say:'這顆毛線球一放手就會自己滾回羊群。'},
 cap43:{deco:'dcap43',say:'戴上皮帽，耳朵才不會被風吹走。'},puf43:{deco:'dpuf43',say:'咬一口，裡面的雲會跑出來沾到鼻子。'},bot43:{deco:'dbot43',say:'小羊的早餐，要搖三下才會有泡泡。'},
 pil43:{deco:'dpil43',say:'抱著它就會想睡⋯⋯不行，我還在上班。'},wng43:{deco:'dwng43',say:'新來的都要背這個，免得踩空。'},snd43:{deco:'dsnd43',say:'熱氣球要下來一點，就靠它了。'},
 shp43:{deco:'dshp43',say:'這是爺爺開的那艘飛艇的模型！'},vane28:{deco:'dvane43',say:'風往哪邊吹？雲上人每天出門都要先問它。'},kite36:{deco:'dkite43',say:'在雲上放風箏，線要往下放！'}};
function holders(){const Q=[];LEVELS[N].types.forEach(t=>{const h=HOLD[t.id];if(!h)return;t.regions.slice(0,4).forEach(k=>{const g=REG[k];
  for(let i=0;i<500;i++){const x=sr(g.x+20,g.x+g.w-20),y=sr(g.y+50,g.y+g.h-10);if(!canPlace(x,y,50,66,false,.85)||blocked(x,y))continue;if(Q.some(q=>Math.hypot(q[0]-x,q[1]-y)<104))continue;Q.push([x,y]);
   const d=r()<.5?1:-1,hx=d*13,hy=-25,dc=DE43[h.deco]||'';
   const sp=add(x,y,50,66,'h_'+t.id,PP(0,0,d,'side','hold',r()<.65?CLD():VIS(),{mood:2})+`<g class="hd43" opacity="0" transform="translate(${f(hx)},${f(hy)}) scale(.68)">${dc}</g>`,{sh:.9,say:h.say});if(sp){sp.hand=[hx,hy];sp.w=30}break}})})}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
const KEEP=/^(house43|stall43|balloon43|plot43|bridge43|hop43|farmer43|quilt43|jump43|fence43|shear43|storyGiver|storyTarget|storyHelper)$/;
function scatterAll(){const S=H.dbg.storySp();
 if(S){moveSp(S.giver,FIX.giver);moveSp(S.helper,FIX.helper);moveSp(S.target,FIX.target)}
 /* 小雲旁邊先圍幾隻羊，看起來像混在羊群裡 */
 [[-62,14,1],[60,20,-1],[-40,46,1],[48,-26,-1],[-6,58,1]].forEach(([dx,dy,d])=>{const x=FIX.target[0]+dx,y=FIX.target[1]+dy;add(x,y,42,38,'sheep43',`<g transform="scale(${d},1)">${sheepA({})}</g>`,{sh:.6})});
 ['mW43','mE43','lW43','lE43','tW43','tE43'].forEach(k=>scatter(k,POOL[k],2600,15));scatter('wS43',POOL.wS43,3400,24);
 ['p143','p243'].forEach(k=>scatter(k,POOL[k],3600,34));
 scatter('fA43',POOL.fA43,2400,12);scatter('eS43',POOL.eS43,3400,18);
 scatter('all43',POOL.decor43,3000,12);
 ['mW43','mE43','lW43','lE43','p143','p243','tW43','tE43','wS43','eS43','fA43','wS43','eS43','isl43'].forEach(k=>scatter(k,POOL.dec43,1800,5));
 const SP=H.sprites;if(Array.isArray(SP))for(let i=SP.length-1;i>=0;i--){const q=SP[i];if(KEEP.test(q.kind)||/^story/.test(q.kind))continue;if(blocked(q.x,q.y)||q.y>Y1-4)SP.splice(i,1)}
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
if(H.CHATSAY)H.CHATSAY[N]={dots:['踩起來軟軟的，我的鞋子不見一隻了。','聽說羊群裡多了一隻，怎麼數都對不起來。','昨天風大，我家往東邊飄了三步。','下面那個小鎮，看起來像掉在地上的積木。','雲上人的頭髮，到底是頭髮還是雲？','聽說再往上走，有一座做彩虹的工坊。','這裡下雨要往下看才看得到。','我的帽子飛走了，過一會兒應該會自己飄回來。'],
 heart:['跟你在一起，腳步都輕飄飄的。','等一下一起去看瀑布吧。','我把最軟的那朵雲留給你。'],
 note:['♪ 白雲白雲飄呀飄，飄到我家當棉被～','♪ 咩咩咩，數到三就睡著～','（跟著樂手一起搖頭）'],
 handInHand:['牽好，不要踩到邊邊。','走慢一點，雲會跟不上。'],dogWalk:['狗狗一直想咬雲，咬了一嘴空氣。','牠以為綿羊是比較蓬的狗。'],
 carryBox:['讓一讓！箱子裡是今天的早晨，會化掉！','這箱雲明明很輕，為什麼我在流汗？'],
 pair43:['「你坐熱氣球來的？」「不，我是被風吹來的。」','「早安！今天的雲好新鮮。」「剛出爐的！」','「你看那隻羊，有翅膀耶！」「牠只是懶得走路。」'],
 walker43:['（邊走邊彈）','今天要去市集買一條會浮的毯子。','走路要輕輕的，樓下有人在睡覺。'],look43:['哇——雲在腳底下！','太陽好近，臉都暖暖的。','從這裡看，風都是彩色的。'],
 sit43:['坐在雲上，屁股會慢慢沉下去。','再坐五分鐘就好⋯⋯'],sheep43:['咩——','咩？（以為你是一朵雲）','綿羊：（嚼嚼嚼，在吃一小片雲）','綿羊抖了抖身體，飄出一小撮毛。']};
Object.assign(HOSTN,{tree43:'雲朵樹',bush43:'小花叢',mound43:'小雲丘',wool43:'羊毛堆',crate43:'補給箱',sacks43:'羊毛袋',basket43:'竹籃',pot43:'花盆',house43:'雲朵屋',stall43:'市集攤位',balloon43:'熱氣球',plot43:'菜園',quilt43:'曬雲被的架子',lamp43:'雲朵路燈'});
['tree43','bush43','mound43','wool43','crate43','sacks43','basket43','pot43','house43','stall43','quilt43'].forEach(k=>HOSTK.add(k));
H.OCCX[N]=.5;
H.SPOTS[N]={};Object.keys(HOLD).forEach(id=>H.SPOTS[N][id]=[['h_'+id,sp=>sp.hand]]);
const rn=(a,b)=>a+Math.random()*(b-a),bx=(x0,x1,y0,y1)=>sp=>[rn(x0,x1)*sp.w,-rn(y0,y1)*sp.h],side_=(k,y=.04)=>[k,sp=>[pk([-.55,.55])*sp.w,-y*sp.h]];
const stB=['stall43',bx(-.32,.32,.3,.36)],hsB=side_('house43'),wlB=side_('wool43'),crB=side_('crate43'),bsB=side_('basket43'),skB=side_('sacks43'),bshB=side_('bush43'),mdB=side_('mound43'),ptB=side_('pot43'),plB=side_('plot43');
H.BLEND[N]={cot43:[stB,bshB,ptB],shr43:[wlB,crB,skB],yar43:[wlB,bshB,skB],cap43:[crB,skB,bsB],puf43:[stB,bsB,mdB],bot43:[wlB,mdB,bshB],pil43:[mdB,stB,hsB],wng43:[mdB,crB,stB],snd43:[crB,skB,bsB],shp43:[ptB,hsB,crB],vane28:[hsB,plB,crB],kite36:[ptB,plB,bshB]};

/* ================= 6. 移動中的物件（使用者 12-23：照原本玩法＋移動中的目標） =================
   毛線球＝綿羊背上（在牧場小路來回走）；沙袋＝掛在一顆升升降降的熱氣球籃子外面；泡芙＝外送小飛艇吊著的托盤；風箏＝上層小孩放的風箏。
   做法照第 36、37 關：另開一個小 svg 畫移動的東西和物件複本，前景層裡的原件先藏起來，找到時再放回去。 */
const segs=pts=>{const s=[];let L=0;for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);s.push([L,l,pts[i],pts[i+1]]);L+=l}return {s,L}};
const along=(Q,d)=>{d=Math.max(0,Math.min(Q.L,d));for(const [L0,l,a,b] of Q.s)if(d<=L0+l){const u=l?(d-L0)/l:0;return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]}return Q.s[Q.s.length-1][3]};
const pingpong=(t,L)=>{const m=t%(2*L);return m<L?[m,1]:[2*L-m,-1]};
const LN=segs(LANE.map(([x,y])=>[X(x),y])),AIR=segs([[1230,1130],[1190,1040],[1200,900],[1120,1100],[950,1170],[430,1130],[160,1180]].map(([x,y])=>[X(x),y])),AIR2=segs([[1980,2200],[1800,2225],[1590,2250],[1590,2470],[1420,2560],[1200,2590]].map(([x,y])=>[X(x),y]));
const OVID='mvo43';let MV=null;
function dropOverlay(){const o=document.getElementById(OVID);if(o)o.remove()}
function mkOverlay(){dropOverlay();const fg=document.getElementById('fgSvg');if(!fg)return null;const NS='http://www.w3.org/2000/svg';
 const o=document.createElementNS(NS,'svg');o.id=OVID;o.setAttribute('viewBox',fg.getAttribute('viewBox'));o.style.cssText=fg.style.cssText;o.style.pointerEvents='none';fg.parentNode.insertBefore(o,fg.nextSibling);
 const g=document.createElementNS(NS,'g');[['stroke',OL],['stroke-width','2'],['stroke-linejoin','round'],['stroke-linecap','round']].forEach(([a,b])=>g.setAttribute(a,b));o.appendChild(g);return g}
function moverStart(){try{if(H.scene()!==N)return;const lay=mkOverlay();if(!lay)return;const its=H.items();
 const hands=H.sprites.filter(sp=>sp.hand&&/^h_/.test(sp.kind)).map(sp=>[sp.x+sp.hand[0],sp.y+sp.hand[1]]),hd=i=>Math.min(1e9,...hands.map(h=>Math.hypot(i.x-h[0],i.y-h[1])));
 const pick=id=>{const c=its.filter(i=>i.t.id===id&&!i.occ&&!i.found);if(!c.length)return null;c.sort((a,b)=>hd(b)-hd(a));return c[0]};
 const mk=s=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=s;lay.appendChild(g);return g};
 const M={t0:performance.now()},yar=pick('yar43'),snd=pick('snd43'),puf=pick('puf43'),kit=pick('kite36');
 M.sheep=[[0,17,yar,''],[.55,14,null,'dyar43']].map(([ph,sp,it,dc])=>({ph:ph*2*LN.L,sp,it,g:mk(sheepA({c:'#fffaf4'})+(dc?`<g transform="translate(-3,-37) scale(.72)">${DE43[dc]}</g>`:''))}));
 const tray=`<path d="M-14,10 L-10,34 M14,10 L10,34" stroke-width="1.4"/><path d="M-16,34 H16 L13,39 H-13Z" fill="#fff3da" stroke-width="1.5"/>`;
 M.air=[[0,20,AIR,puf,'#a9d9c0',''],[.4,22,AIR2,null,'#c3afe6','dpuf43']].map(([ph,sp,Q,it,c,dc])=>({ph:ph*2*Q.L,sp,Q,it,g:mk(`<g class="ab43">${L_.airship(c)}${tray}</g>`),d:dc?mk(`<g transform="scale(.7)">${DE43[dc]}</g>`):null}));
 M.bal={g:mk(PP(-10,-30,1,'fq','up',piO,{mood:3})+L_.balloon('#c3afe6','#fffaf0','#f6d27a')),it:snd};
 M.kid={x:X(1010),y:500,g:mk(''),g2:mk(PP(0,0,-1,'side','up',CLD({shirt:'#f08f96'}),{mood:3})),it:kit};M.kid.g2.setAttribute('transform',`translate(${f(M.kid.x)},${M.kid.y})`);
 M.its=[yar,snd,puf,kit].filter(Boolean);
 M.its.forEach(it=>{it.how='move';it.rot=0;if(!it.el)return;const sc=((it.el.getAttribute('transform')||'').match(/scale\([^)]*\)/)||['scale(.8)'])[0];it._s=sc;it._c=mk(ART[it.t.id]||'');it._c.setAttribute('transform',`translate(${f(it.x)},${f(it.y)}) ${sc}`);it.el.style.visibility='hidden'});
 MV=M;requestAnimationFrame(moverTick)}catch(e){console.error(e)}}
const setIt=(it,x,y)=>{if(!it||it.found)return;it.x=x;it.y=y;if(it._c)it._c.setAttribute('transform',`translate(${f(x)},${f(y)}) ${it._s}`)};
function settle(it){if(it._done)return;it._done=1;if(it._c){it._c.remove();it._c=null}if(it.el){const tr=it.el.getAttribute('transform')||'';it.el.setAttribute('transform',tr.replace(/translate\([^)]*\)/,`translate(${f(it.x)},${f(it.y)})`).replace(/rotate\([^)]*\)/,'rotate(0)'));it.el.style.visibility=''}}
function moverTick(now){const M=MV;if(!M||H.scene()!==N||!document.getElementById(OVID)){if(H.scene()!==N)dropOverlay();return}
 const t=(now-M.t0)/1000;M.its.forEach(it=>{if(it.found)settle(it)});
 M.sheep.forEach(q=>{const [d,dir]=pingpong(q.ph+t*q.sp,LN.L),[x,y]=along(LN,d),b=Math.abs(Math.sin(t*4+q.ph))*2.5;q.x=x;q.y=y;q.g.setAttribute('transform',`translate(${f(x)},${f(y-b)}) scale(${dir},1)`);setIt(q.it,x-dir*3,y-38-b)});
 M.air.forEach(q=>{const [d,dir]=pingpong(q.ph+t*q.sp,q.Q.L),[x,y0]=along(q.Q,d),y=y0+Math.sin(t*1.3+q.ph)*6;q.x=x;q.y=y;q.g.setAttribute('transform',`translate(${f(x)},${f(y)}) scale(${dir},1)`);if(q.d)q.d.setAttribute('transform',`translate(${f(x)},${f(y+22)})`);setIt(q.it,x,y+22)});
 {const y=2105+Math.sin(t*.28)*90,x=X(1290)+Math.sin(t*.5)*8;M.bal.x=x;M.bal.y=y;M.bal.g.setAttribute('transform',`translate(${f(x)},${f(y)}) scale(.8)`);setIt(M.bal.it,x+27,y-6)}
 {const k=M.kid,x=k.x+36+Math.sin(t*.6)*62,y=k.y-172+Math.sin(t*1.1)*26;k.kx=x;k.ky=y;k.g.innerHTML=k.it&&k.it.found?'':`<path d="M${f(k.x-20)},${f(k.y-27)} Q${f((k.x+x)/2-30)},${f((k.y+y)/2+34)} ${f(x)},${f(y+8)}" fill="none" stroke="#8a7a9a" stroke-width="1.4"/>`+(k.it?'':`<g transform="translate(${f(x)},${f(y)}) scale(.8)">${DE43.dkite43}</g>`);setIt(k.it,x,y)}
 requestAnimationFrame(moverTick)}
H.NGHOOKS.push(sc_=>{MV=null;if(sc_!==N){dropOverlay();return}setTimeout(()=>{moverStart();try{const its=H.items();H.sprites.forEach(sp=>{if(!sp.hand||!/^h_/.test(sp.kind))return;const e=document.querySelector(`#bg [data-n="${sp.n}"] .hd43`);if(e)e.setAttribute('opacity',its.some(i=>!i.found&&i.how!=='move'&&Math.hypot(i.x-sp.x-sp.hand[0],i.y-sp.y-sp.hand[1])<8)?0:1)})}catch(e){console.error(e)}},110)});
H.MV43=()=>MV;

/* ================= 7. 小故事「多出來的一隻羊」 ================= */
const giver=()=>PP(0,0,1,'side','hold',shO,{mood:1,extra:at('side',crook)},'nod');
const helper=()=>PP(0,0,1,'side','hold',crO,{mood:3,extra:apr('side')+at('side',shears)},'nod')+`<g transform="translate(-20,0) scale(.7)">${woolP}</g>`;
STORIES[N]={title:'多出來的一隻羊',who:'牧羊女孩',giver,target:babySad,tw:62,th:56,helper,hw:46,hh:66,
 ask:'牧羊女孩：怎麼數都多一隻！你幫我看看，哪一隻不會咩咩叫？\n好像混在牧場東邊、雲朵屋前面的羊群裡。',
 need:'小雲：咩⋯⋯咩？我是羊喔！⋯⋯啊，又被風吹散了。\n（它想當一朵綿羊雲。聽說棉花雲市集西邊，有一位剪羊毛師傅很會整理毛。）',
 got:'剪羊毛師傅：怕風吹？那簡單！用羊毛線繞一圈，打個蝴蝶結，就不會散了！\n拿去吧，這捲線是昨天剛剪的。',
 ok:'小雲：真的不會散了！⋯⋯可是線繞好以後，我好像更不像羊了。\n（它低頭想了想，掉下一顆亮晶晶的東西，「叮」一聲不見了。）',
 reunion:{fly:true,gap:52,card:()=>`<g transform="translate(94,200) scale(2.4)">${H.STORIES[43].giver()}</g><g transform="translate(198,196) scale(1.9)">${babyOK()}</g>`,after:()=>`<g transform="translate(0,2)">${babyOK()}</g>`,say:'牧羊女孩：原來多的是一朵雲！當不成羊也沒關係，當朋友就好。\n聽說彩虹工坊在找幫手，要不要去試試？'}};

/* ================= 8. 過場：熱氣球從農莊升空，穿過雲層 ================= */
HERE[N]=HERE[2]||[240,190];
const PVs=()=>`<defs><linearGradient id="pv43" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9cbbb"/><stop offset=".5" stop-color="#d8e8f4"/><stop offset="1" stop-color="#a9cfeb"/></linearGradient></defs><rect width="120" height="84" fill="url(#pv43)"/><circle cx="98" cy="16" r="8" fill="#ffe0a0"/><g stroke="${OL}" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"><path d="${cp(20,62,11)+cp(36,66,12)+cp(54,67,12)+cp(72,65,12)+cp(84,60,9)+cp(28,52,10)+cp(74,52,10)}" fill="#cdbfe4" stroke="none"/><path d="${cp(18,54,10)+cp(34,57,11)+cp(52,58,12)+cp(70,56,11)+cp(84,52,9)+cp(30,48,10)+cp(48,46,10)+cp(66,47,10)}" fill="#fffdfb" stroke="none"/><g transform="translate(40,54) scale(.21)">${L_.house(110,80,'#f2a3b3','A1')}</g><g transform="translate(62,58) scale(.4)">${sheepA({c:'#fffaf4'})}</g><g transform="translate(101,72) scale(.2)">${L_.balloon('#a9c4ec','#fffaf0','#f2a3b3')}</g></g>`;
H.PV43=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true">${PVs()}</svg>`;
RIDES.sky43={text:'抓緊籃子⋯⋯要穿過雲層囉！',every:480,ms:5800,tick:k=>{try{if(k===1)tone(196,.5,'sawtooth',.02);if(k===3)[392,494,587].forEach((q,i)=>tone(q,.2,'sine',.04,i*.14));if(k===7)[523,659,784,1047].forEach((q,i)=>tone(q,.28,'triangle',.045,i*.12))}catch(_){}},
 svg:()=>{const me=act(14,-30,-1,{view:'fq',pose:'up',...VIS({shirt:'#c4573a'}),hs:0,hat:-1,mood:3}),pi=PP(-12,-30,1,'fq','reach',piO,{mood:3});
  const puffs=(y,s,o,sd)=>{let q=sd;const R=()=>(q=(q*9301+49297)%233280)/233280;let d='';for(let x=-40;x<=440;x+=34)d+=cp(x+R()*16,y+R()*26,(34+R()*26)*s);return `<path d="${d}" fill="#fffdfb" opacity="${o}"/>`};
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><style>
.bgx43{animation:bgx43 5.6s ease-in-out both}@keyframes bgx43{from{transform:translateY(0)}to{transform:translateY(980px)}}
.bax43{animation:bax43 5.6s ease-in-out both}@keyframes bax43{0%{transform:translateY(120px)}30%{transform:translateY(20px)}100%{transform:translateY(-10px)}}
.swx43{animation:swx43 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0%}@keyframes swx43{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
.c1x43{animation:c1x43 5.6s ease-in both}@keyframes c1x43{0%,18%{transform:translateY(-900px)}60%{transform:translateY(60px)}100%{transform:translateY(1100px)}}
.isx43{animation:isx43 1.9s ease-out 3.7s both}@keyframes isx43{from{transform:translateY(-190px);opacity:0}to{transform:translateY(0);opacity:1}}
</style><defs><linearGradient id="rk43" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c3b4"/><stop offset=".45" stop-color="#fbe6d6"/><stop offset="1" stop-color="#b8d8ee"/></linearGradient></defs><rect width="400" height="600" fill="url(#rk43)"/><circle cx="312" cy="96" r="60" fill="#fff0cf" opacity=".6"/><circle cx="312" cy="96" r="34" fill="#ffe0a0"/>
<g class="isx43"><g transform="translate(110,250) scale(.62)" stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${[[-130,20,40],[-80,34,46],[-20,40,50],[46,36,48],[104,20,40],[-70,-6,40],[60,-6,40],[0,-4,46]].map(q=>cp(q[0],q[1]+34,q[2])).join('')}" fill="#cdbfe4" stroke="none"/><path d="${[[-130,20,40],[-80,34,46],[-20,40,50],[46,36,48],[104,20,40],[-70,-6,40],[60,-6,40],[0,-4,46]].map(q=>cp(...q)).join('')}" fill="#fffdfb" stroke="none"/><g transform="translate(-60,24)">${L_.house(110,80,'#f2a3b3','A1')}</g><g transform="translate(66,28)">${sheepA({c:'#fffaf4'})}</g></g></g>
<g class="bgx43"><path d="M-20,430 Q80,380 200,410 Q320,380 420,420 V640 H-20Z" fill="#a9b768"/><path d="M-20,500 Q140,470 420,506 V640 H-20Z" fill="#8f9f52"/><g stroke="${OL}" stroke-width="2" stroke-linejoin="round"><g transform="translate(84,486) scale(.9)">${H.barn?'':''}<path d="M-40,0 V-38 L-26,-56 H26 L40,-38 V0Z" fill="#b14d3a"/><path d="M-44,-38 L-28,-60 H28 L44,-38Z" fill="#6a7488"/><path d="M-12,0 V-26 H12 V0Z" fill="#fbf6ea"/></g>${[[190,470],[240,490],[330,476]].map(([x,y])=>`<path d="M${x},${y} v-14" stroke-width="4"/><circle cx="${x}" cy="${y-24}" r="16" fill="#7f8f4a"/>`).join('')}</g></g>
<g class="bax43"><g transform="translate(200,470)"><g class="swx43"><g transform="scale(1.35)" stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${pi}${me}${L_.balloon('#f2a3b3','#fff3da','#f6c98a')}</g></g></g></g>
<g class="c1x43">${puffs(80,1.5,.95,7)}${puffs(170,1.7,1,19)}${puffs(270,1.7,1,31)}${puffs(370,1.7,1,43)}${puffs(460,1.5,.9,57)}</g></svg>`}};

/* ================= 9. 彩蛋：點瀑布／水池濺水花、點小雲丘會彈、點天上的東西會回話 ================= */
const prevHook=H.TAPHOOKS[N];
const burst=(x,y,s)=>{const fx=document.getElementById('fx');if(!fx)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<g transform="translate(${f(x)},${f(y)})">${s}</g>`;fx.appendChild(g);setTimeout(()=>g.remove(),900)};
H.TAPHOOKS[N]=(x,y)=>{let hit=null;try{hit=H.dbg.pick?H.dbg.pick(x,y):null}catch(_){}
 if(hit&&/^story/.test(hit.kind))return prevHook?prevHook(x,y):false;
 /* 2026-12-24 修：藏著幸運草的東西先讓引擎處理，不要被彩蛋吃掉 */
 try{const cl=H.dbg.clover?H.dbg.clover():{};if(hit&&[cl.story,cl.bonus].some(c=>c&&!c.revealed&&!c.found&&c.host===hit))return prevHook?prevHook(x,y):false}catch(_){}
 if(H.items().some(i=>!i.found&&Math.hypot(i.x-x,i.y-y)<30))return prevHook?prevHook(x,y):false;
 const lx=x-X0,M=MV;
 if(M){const nb=(a,b,R)=>Math.hypot(a-x,b-y)<R;
  if(M.sheep.some(q=>nb(q.x,q.y-20,26))){try{tone(330,.18,'sawtooth',.02)}catch(_){}toast(pk(['送貨綿羊：咩！（趕時間）','送貨綿羊：（背上的球晃了一下，又站穩了）']),1400);return true}
  if(M.air.some(q=>nb(q.x,q.y-40,52))){try{tone(220,.3,'triangle',.03)}catch(_){}toast(pk(['外送小飛艇：「點心來囉——請把手伸高一點！」','外送小飛艇：「三號雲島的泡芙！三號⋯⋯它又飄走了？」']),1500);return true}
  if(nb(M.bal.x,M.bal.y-130,64)){toast('練習中的熱氣球：「上升——下降——上升——我好像有點暈。」',1500);return true}
  if(nb(M.kid.x,M.kid.y-28,28)){toast('放風箏的小孩：「風箏比我還高！⋯⋯可是我已經在雲上了耶？」',1500);return true}}
 const wet=((lx-POND[0])/POND[2])**2+((y-POND[1])/POND[3])**2<1||(Math.abs(lx-FALL[0])<FALL[2]/2&&y>FALL[1]&&y<POND[1]);
 if(wet&&!hit){burst(x,y,`<g class="sp43">${[...Array(7)].map((_,i)=>`<circle cx="${f(Math.cos(i*.9)*18)}" cy="${f(-Math.abs(Math.sin(i*.9))*22)}" r="${4+i%3}" fill="#fff" stroke="#8fc6ea" stroke-width="1.5"/>`).join('')}</g>`);try{[880,1175,988].forEach((q,i)=>tone(q,.1,'sine',.035,i*.06))}catch(_){}toast(pk(['嘩啦！水花濺起來，變成一朵很小很小的雲。','瀑布：嘩——（冰冰的，有一點甜）']),1400);return true}
 if(hit&&hit.kind==='mound43'){const e=document.querySelector(`#bg [data-n="${hit.n}"]>g`);if(e&&e.animate)e.animate([{transform:'scale(1,1)'},{transform:'scale(1.15,.7)'},{transform:'scale(.92,1.18)'},{transform:'scale(1,1)'}],{duration:480});try{tone(392,.1,'sine',.05);tone(587,.14,'sine',.04,.09)}catch(_){}toast(pk(['啵！小雲丘彈了一下。','軟綿綿的——手指陷進去了。']),1100);return true}
 return prevHook?prevHook(x,y):false};
})();

/* ================= 10. 入口：東方農莊（第 2 關）西北邊草坡的熱氣球（第 2 關 2 星後；前 20 關都完成的規則照舊） ================= */
(function(){const H=window.TH;if(!H)return;const N=43,FROM=2;if(!H.LEVELS[N]||!H.CH43)return;const {OL}=H,L_=H.LIB43,{piO,PP}=H.CH43;
const EX={x:2010,y:520};
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([EX.x+14,EX.y+6,150,90]);
const svg=found=>`<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><g transform="scale(.8)">${L_.balloon('#f2a3b3','#fff3da','#f6c98a')}</g><g transform="translate(52,6)">${PP(0,0,-1,'side','up',piO,{mood:3},'nod')}${found?'':`<g class="qbob">${H.bubble(14,-74,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`}</g></g>`;
const pv=()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV43?H.PV43():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 8 120 70" preserveAspectRatio="xMidYMid slice"')}</div>`;
H.EXITS[N]={x:EX.x+10,y:EX.y,w:150,h:205,svg,ask:{pv,title:'要搭熱氣球到雲上看看嗎？',
 text:'白頭髮蓬得像雲的駕駛：「出發囉！⋯⋯等等，繩子還沒解。<br>我從<b>雲上小鎮</b>來的，下來買幾根紅蘿蔔。<br>回程還有一個位子，要不要一起上去？」',
 again:'熱氣球駕駛：「又要上去啦？今天的雲特別軟喔！」',
 go:'🎈 搭熱氣球出發',wait:'之後再說',waitMsg:'熱氣球駕駛：「不急不急，紅蘿蔔還沒挑好。」'}};
})();

if(window.TH)window.TH.L43DONE=1;
}
