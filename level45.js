/* 奇幻小鎮大搜查．天空圖書館（第 45 關，雲朵系列第 3 關；找路發現，入口在第 44 關彩虹工坊的彩色雲布曬場）
   使用者定案（2026-12-24）：構圖 C「攤開的大書」＋A「書階往上爬」（2120×2740，約 9.4 畫面）——閱覽區 → 茶館／天球儀 → 攤開的大書（雲朵圖鑑）→ 棲木林 → 天氣檔案塔。
   會移動的目標：飛書背上的口哨、升降書架上的書擋、推書小雲車上的天氣瓶、天球儀環上的星座盤。
   小故事「缺了一頁的雲朵圖鑑」：小館員 → 抱著書頁的小雲 → 修書師傅 → 小雲 → 小館員（團聚，小雲飛回來）。過場 fly45。
   需要先載入 level43.js（levels.js 的 pre）。LIB45＝書架、檔案塔、天球儀、飛書、大書的畫法（腳本在 templates/library45/）。 */
(function(){const H=window.TH;if(!H||!H.LIB43)return;
const L_=H.LIB43,{cp,mix}=L_,INK='#2b2420';let R=H.mulberry32(45),PNF=null;const rr=(a,b)=>a+R()*(b-a),pk=a=>a[Math.floor(R()*a.length)],f=v=>(+v).toFixed(1);
const at=(x,y,s,g,fl)=>`<g transform="translate(${f(x)},${f(y)}) scale(${fl?-s:s},${s})">${g}</g>`;const person=(cl,e={})=>PNF?PNF(cl,e):'';
const SH=(w,h=w*.22)=>`<ellipse cx="4" cy="1" rx="${w}" ry="${h}" fill="#5c4a7a" opacity=".18" stroke="none"/>`;
function uni(cs,extra,fill,line,w,op=1){const d=cs.map(c=>cp(c[0],c[1],c[2])).join('')+(extra||'');return `<g${op<1?` opacity="${op}"`:''}>`+(line?`<path d="${d}" fill="${line}" stroke="${line}" stroke-width="${w*2}"/>`:'')+`<path d="${d}" fill="${fill}" stroke="none"/></g>`}
const BK=['#d9796c','#e0a24e','#7fa886','#6f93bd','#a583b8','#c98a9c','#e6c36a','#5f8f95'],WD='#c99462',WD2='#a87048',WD3='#8a5a3c',PG='#fff8e6',GOLD='#f0c768',LX={cream:'#fff5e0',honey:'#fdebc9',mint:'#e3f0d9',lil:'#ece4f5',pink:'#fce6dc',blue:'#e2ecf6',lemon:'#fbf2cf'};
const NS='stroke="none"',P=(d,c='none',x='')=>`<path d="${d}" fill="${c}" ${x}/>`,CI=(x,y,r,c,e='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" ${e}/>`;
/* 飛書 */
const fbook=(c,s=1,load='')=>{const d=mix(c,'#4a3560',.3),w=k=>P(`M0,4 Q${k*18},-24 ${k*48},-20 L${k*46},8 Q${k*20},2 0,20Z`,c)+P(`M0,0 Q${k*18},-26 ${k*43},-23 L${k*42},2 Q${k*20},-3 0,15Z`,PG)+P(`M${k*10},-9 Q${k*22},-19 ${k*36},-17 M${k*10},-2 Q${k*22},-12 ${k*36},-10 M${k*10},5 Q${k*22},-5 ${k*36},-3`,'none','stroke-width="1.3" opacity=".45"');return `<g transform="scale(${s})">${w(-1)}${w(1)}${P('M-3,2 L0,20 L3,2',d)}${P('M3,18 q5,9 -1,16','none',`stroke="${d}" stroke-width="3"`)}${load}</g>`};
const row=(x0,x1,y,h,q=R)=>{const C={};let L='',x=x0;while(x<x1-6){const w=Math.min(6+q()*7,x1-x),hh=h*(.62+q()*.34),c=BK[Math.floor(q()*8)];if(q()<.07){x+=9;continue}C[c]=(C[c]||'')+`M${f(x)},${f(y)} v${f(-hh)} h${f(w)} v${f(hh)}Z`;if(q()<.45)L+=`M${f(x+1)},${f(y-hh*.72)} h${f(w-2)}`;x+=w}return Object.keys(C).map(c=>`<path d="${C[c]}" fill="${c}" stroke-width="1.2"/>`).join('')+P(L,'none','stroke="#fbe6b0" stroke-width="2"')};
const cloudlet=(w,c='#fffdf8')=>uni([[-w*.42,4,w*.17],[-w*.2,-2,w*.21],[w*.05,2,w*.22],[w*.28,-2,w*.2],[w*.46,5,w*.15],[-w*.05,12,w*.24],[w*.22,13,w*.2],[-w*.28,12,w*.17]],'',c,'#b9a78f',2.4);
/* 書架；fl＝浮空（底下有小雲和影子） */
const shelf=(w=130,h=140,o={})=>{const n=o.n||3,d=w*.2,rh=(h-14)/n;let g=o.fl?`<ellipse cx="6" cy="${o.fl+10}" rx="${w*.55}" ry="15" fill="#5c4a7a" opacity=".17" ${NS}/>`:SH(w*.62,w*.14);if(o.fl)g+=at(4,4,1,cloudlet(w*1.15));
 g+=P(`M${w/2},0 l${d},${-d*.5} V${-h-d*.5} L${w/2},${-h}Z`,WD3)+P(`M${-w/2},${-h} l${d},${-d*.5} H${w/2+d} L${w/2},${-h}Z`,'#e0b07c')+`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${WD}"/>`;
 for(let i=0;i<n;i++){const y=-7-i*rh;g+=`<rect x="${-w/2+7}" y="${f(y-rh+7)}" width="${w-14}" height="${f(rh-7)}" fill="#7a4c34" stroke-width="1.4"/>`+row(-w/2+9,w/2-9,y,rh-9)}
 if(o.wing)for(const k of [-1,1])g+=at(k*w/2+(k>0?d*.6:0),-h*.55,1,P(`M0,0 q${k*16},-26 ${k*40},-24 q${k*-3},9 ${k*-9},12 q${k*8},1 ${k*7},3 q${k*-6},9 ${k*-14},9 q${k*4},3 ${k*2},5 q${k*-12},7 ${k*-26},-1Z`,'#fffdf8'));return g};
const stack=(n=5,s=1)=>{let g=SH(26,7),y=0;for(let i=0;i<n;i++){const w=46-rr(0,14),x=rr(-4,4),c=BK[Math.floor(R()*8)];g+=`<rect x="${f(x-w/2)}" y="${y-10}" width="${f(w)}" height="10" rx="2" fill="${c}"/>`+P(`M${f(x+w/2-9)},${y-8} h9 v6 h-9Z`,PG,'stroke-width="1.2"');y-=10}return `<g transform="scale(${s})">${g}</g>`};
const STK=()=>stack(2+Math.floor(R()*4),.95);
/* 天氣檔案塔 */
const mini=(k)=>[`${uni([[-9,0,7],[0,-5,9],[9,0,7]],'','#fff','#9a8fb8',2)}`,`${CI(0,-3,8,'#ffd766')}${P('M0,-16 v-4 M11,-9 l4,-3 M-11,-9 l-4,-3 M13,0 h4 M-13,0 h-4','none','stroke="#e8a63c" stroke-width="2.6"')}`,P('M3,-18 L-8,-2 H-1 L-4,10 L9,-7 H2Z','#ffe066'),`${uni([[-9,-5,7],[0,-10,9],[9,-5,7]],'','#b9c9dd','#7487a5',2)}${P('M-7,5 l-2,7 M1,5 l-2,7 M9,5 l-2,7','none','stroke="#6fa3cf" stroke-width="2.6"')}`,P('M-15,4 A15,15 0 0 1 15,4','none','stroke="#ee8a93" stroke-width="4"')+P('M-11,4 A11,11 0 0 1 11,4','none','stroke="#f6dc84" stroke-width="4"')+P('M-7,4 A7,7 0 0 1 7,4','none','stroke="#86c4e8" stroke-width="4"')][k%5];
const arch=()=>{const w=100,h=390;let g=`<ellipse cx="16" cy="8" rx="158" ry="36" fill="#5c4a7a" opacity=".17" ${NS}/>`;
 g+=P(`M-128,-8 A128,30 0 0 0 128,-8 V-24 H-128Z`,'#e6cfa6')+`<ellipse cy="-24" rx="128" ry="30" fill="#fdf0d2"/>`;
 g+=P(`M${-w},-24 V${-h} H${w} V-24 A${w},24 0 0 1 ${-w},-24Z`,'#d9a66f')+P(`M${w*.45},${-h} H${w} V-24 A${w},24 0 0 1 ${w*.45},-3Z`,'#b27d50',NS);
 const X=t=>w*Math.sin(t);let o='';for(let r=0;r<8;r++){const y=-52-r*41;for(let c=0;c<6;c++){const a=X(-1.32+c*.44),b=X(-1.32+(c+1)*.44),s=t=>24*Math.sqrt(Math.max(0,1-(t/w)*(t/w))),x0=a+2,x1=b-2,m=(a+b)/2;if(r<2&&(c==2||c==3))continue;const op=[[2,1],[3,4],[5,2],[6,3],[4,1],[7,2],[1,4]].findIndex(q=>q[0]==r&&q[1]==c);
  g+=P(`M${f(x0)},${f(y+s(x0))} L${f(x1)},${f(y+s(x1))} V${f(y+s(x1)-32)} L${f(x0)},${f(y+s(x0)-32)}Z`,op>=0?'#6b4230':c>=4?'#cf9a64':'#efc48f','stroke-width="1.5"')+(op>=0?'':CI(m,y+s(m)-16,2.6,GOLD,'stroke-width="1.2"'));
  if(op>=0)o+=at(m,y+s(m),1,'<g class="dw45">'+P('M-17,-6 L-21,12 H21 L17,-6Z','#efc48f')+P('M-21,12 v-15 h42 v15Z','#f7d5a4')+CI(0,5,3,GOLD)+at(0,-15,1.15,mini(op))+'</g>')}}
 g+=P('M-32,0 V-76 A32,34 0 0 1 32,-76 V0 Q0,6 -32,0Z','#8a5a3c')+P('M-22,2 V-74 A22,24 0 0 1 22,-74 V2Z','#ffe9ae')+o;
 for(const y of [-h*.52]){}
 g+=P(`M${-w-22},${-h+4} A${w+22},28 0 0 0 ${w+22},${-h+4} V${-h-14} H${-w-22}Z`,'#e6cfa6')+`<ellipse cy="${-h-14}" rx="${w+22}" ry="28" fill="#fdf0d2"/>`;
 g+=P(`M-58,${-h-10} V${-h-66} H58 V${-h-10} A58,14 0 0 1 -58,${-h-10}Z`,'#fdf3e6')+[-34,0,34].map(x=>P(`M${x-10},${-h-10} v-26 a10,11 0 0 1 20,0 v26Z`,'#ffe3a3','stroke-width="1.6"')).join('');
 g+=at(0,-h-72,1,uni([[-70,4,22],[-46,-14,30],[-14,-30,38],[26,-26,36],[56,-6,28],[76,6,18],[0,0,34],[-30,4,26],[34,6,26]],'','#f8c98c','#a9743f',3)+uni([[-38,-46,22],[-6,-62,28],[26,-50,22]],'','#fbd9a6','#a9743f',3)+P('M-3,-88 V-122','none','stroke-width="5"')+CI(-3,-134,14,'#ffd766')+P('M-3,-156 v-7 M-25,-134 h-7 M19,-134 h7 M-19,-150 l-5,-5 M13,-150 l5,-5','none','stroke="#e8a63c" stroke-width="4"'));
 g+=P('M96,14 L62,-250 M122,8 L88,-256','none','stroke-width="8"')+P('M96,14 L62,-250 M122,8 L88,-256 '+Array.from({length:11},(_,i)=>{const t=.05+i*.085;return `M${f(96-34*t)},${f(14-264*t)} L${f(122-34*t)},${f(8-264*t)}`}).join(' '),'none',`stroke="#e9c08a" stroke-width="4.4"`)+at(84,-140,1,person(1,{view:'bq',pose:'reach'}));return g};
/* 大天球儀圓頂：剖開的星空圓頂＋會轉的環 */
const star=(x,y,r,c='#ffe9a8')=>{let d='';for(let i=0;i<10;i++){const a=-1.571+i*.6283,q=i%2?r*.45:r;d+=(i?'L':'M')+f(x+Math.cos(a)*q)+','+f(y+Math.sin(a)*q)}return P(d+'Z',c,'stroke-width="1.2"')};
const dome=()=>{const Q=H.mulberry32(9);let g=`<ellipse cx="14" cy="14" rx="270" ry="56" fill="#5c4a7a" opacity=".17" ${NS}/>`+P('M-240,0 A240,50 0 0 0 240,0 V-22 H-240Z','#e0c79c')+`<ellipse cy="-22" rx="240" ry="50" fill="#fdf0d2"/>`;
 g+=P('M-222,-30 V-150 A222,235 0 0 1 222,-150 V-30 A222,44 0 0 0 -222,-30Z','#f3d9a8')+P('M-198,-36 V-150 A198,212 0 0 1 198,-150 V-36 A198,38 0 0 0 -198,-36Z','#46558f')+P('M-198,-36 V-150 A198,212 0 0 1 -60,-352 Q-150,-240 -140,-62Z','#38467c',NS);
 for(let i=0;i<34;i++){const a=Q()*3.14,r=60+Q()*125;const x=Math.cos(a)*r,y=-150-Math.sin(a)*r*1.05;g+=CI(x,y,1.6+Q()*1.8,'#fff4c8',NS)}g+=star(-140,-215,10)+star(118,-290,12)+star(150,-160,9)+star(-60,-330,8)+P('M-140,-215 L-104,-262 L-60,-330 M118,-290 L150,-228 L150,-160','none','stroke="#fff4c8" stroke-width="1.6" stroke-dasharray="4 6"');
 g+=P('M-34,-20 Q-18,-60 -14,-72 H14 Q18,-60 34,-20 A34,9 0 0 1 -34,-20Z',GOLD);
 const ring=(rx,ry,a,w,half)=>`<g transform="translate(0,-190) rotate(${a})">${half?P(`M${-rx},0 A${rx},${ry} 0 0 ${half>0?0:1} ${rx},0`,'none',`stroke="${INK}" stroke-width="${w+4}"`)+P(`M${-rx},0 A${rx},${ry} 0 0 ${half>0?0:1} ${rx},0`,'none',`stroke="${half>0?GOLD:'#cf9d46'}" stroke-width="${w}"`):`<ellipse rx="${rx}" ry="${ry}" stroke-width="${w+4}"/><ellipse rx="${rx}" ry="${ry}" stroke="${GOLD}" stroke-width="${w}"/>`}</g>`;
 g+=ring(122,122,0,9)+ring(118,36,-24,8,-1)+ring(116,44,32,8,-1)+at(0,-190,1,CI(0,0,34,'#ffd766')+P('M-18,-14 Q-6,-26 10,-22','none','stroke="#fff" stroke-width="5"'))+ring(118,36,-24,8,1)+ring(116,44,32,8,1);
 g+=at(38,-306,1,P('M6,-14 A15,15 0 1 0 12,10 A12,12 0 0 1 6,-14Z','#fff1b8'));
 g+=P('M-222,-30 V-150 A222,235 0 0 1 222,-150 V-30','none')+[-210,210].map(x=>`<rect x="${x-17}" y="-160" width="34" height="140" rx="6" fill="#fdf0d2"/><rect x="${x-23}" y="-172" width="46" height="16" rx="5" fill="#f0d29a"/>`).join('')+at(0,-385,1,P('M-26,0 Q0,-36 26,0Z',GOLD)+star(0,-38,18));return g};
/* 飛書棲木 */
const pbook=c=>P('M-15,0 L-13,-22 Q-6,-26 0,-21 Q6,-26 13,-22 L15,0 Q7,-5 0,0 Q-7,-5 -15,0Z',c)+P('M-11,-4 L-10,-19 Q-5,-22 0,-18 Q5,-22 10,-19 L11,-4 Q5,-8 0,-4 Q-5,-8 -11,-4Z',PG,'stroke-width="1.3"')+CI(-5,-13,1.6,INK,NS)+CI(5,-13,1.6,INK,NS)+P('M-4,1 v5 M4,1 v5','none','stroke="#d98f3c" stroke-width="2.4"');
const nest=()=>P('M-24,-6 Q-20,12 0,12 Q20,12 24,-6Z','#b98a5a')+P('M-20,0 q12,6 24,0 M-14,6 q12,5 26,0','none','stroke-width="1.3"')+at(-8,-4,.55,pbook(BK[4]))+at(9,-4,.55,pbook(BK[1]));
const btree=(c,v=0,s=1)=>{const bs=v%2?-1:1,dk=mix(c,'#6a5a3a',.32);let g=SH(62,15)+`<g transform="scale(${bs},1)">`+P('M-20,2 Q-10,-50 -16,-96 Q-40,-112 -84,-112 L-86,-122 Q-44,-126 -14,-116 L-10,-160 H10 L10,-128 Q40,-140 76,-138 L78,-128 Q42,-126 14,-104 Q12,-50 26,2 Q2,-6 -20,2Z',WD2)+P('M6,-100 Q4,-50 14,-1 L26,2 Q12,-50 14,-104Z',WD3,NS)+'</g>';
 g+=uni([[-46,-168,32],[-14,-196,40],[30,-190,38],[56,-162,28],[0,-160,36]],'',c,dk,3)+uni([[-30,-180,14],[8,-210,16],[38,-192,14]],'',mix(c,'#ffffff',.45),mix(c,'#ffffff',.45),0)+uni([[bs*-88,-138,16],[bs*-70,-144,14],[bs*84,-156,15]],'',c,dk,2.4);
 g+=at(bs*-62,-124,1,pbook(BK[(v*3)%8]))+at(bs*-34,-122,.85,pbook(BK[(v*3+2)%8]))+at(bs*48,-140,1,v%3?pbook(BK[(v*3+5)%8]):nest())+(v%2?at(4,-228,1,pbook(BK[(v+3)%8])):'');return `<g transform="scale(${s})">${g}</g>`};
/* 魔法茶館 */
const teapot=()=>P('M-26,0 Q-36,-14 -26,-28 Q-12,-38 6,-38 Q26,-36 28,-20 Q30,-6 18,2 Q-6,8 -26,0Z','#7fb2c4')+P('M26,-24 Q42,-24 48,-40 L56,-36 Q50,-12 26,-10Z','#7fb2c4')+P('M-28,-26 Q-52,-32 -46,-12 Q-40,0 -26,-4','none','stroke-width="9"')+P('M-28,-26 Q-52,-32 -46,-12 Q-40,0 -26,-4','none','stroke="#7fb2c4" stroke-width="5"')+P('M-16,-35 Q0,-48 16,-37Z','#a7d0dc')+CI(0,-46,4.5,GOLD)+P('M-14,-22 q6,-8 14,0 q8,-8 14,0','none','stroke="#fff" stroke-width="3"');
const cup=c=>P('M-10,-12 H10 Q9,0 0,0 Q-9,0 -10,-12Z',c)+P('M10,-10 q8,1 1,8','none')+`<ellipse cy="-12" rx="10" ry="3" fill="#c98f58" stroke-width="1.4"/>`;
const teaT=()=>SH(76,19)+P('M-10,0 L-8,-34 H8 L10,0Z',WD3)+P('M-70,-36 A70,18 0 0 0 70,-36 V-44 H-70Z',WD2)+`<ellipse cy="-44" rx="70" ry="18" fill="#fff3df"/>`+P('M-52,-44 A52,12 0 0 0 52,-44','none','stroke="#e6a08c" stroke-width="3"')+at(-34,-42,1,cup('#f3b7a6'))+at(48,-41,1,cup('#a9cfa8'))+at(2,-50,.8,stack(2))+P('M45,-101 Q50,-92 49,-54','none','stroke="#8f5a34" stroke-width="7.5"')+P('M45,-101 Q50,-92 49,-54','none','stroke="#d9a066" stroke-width="4.6"')+P('M45,-98 Q50,-90 49,-56','none','class="tf45" stroke="#f3cf9b" stroke-width="1.8" stroke-dasharray="7 9"')+at(-20,-104,1,`<g transform="rotate(40)">${teapot()}</g>`)+P('M-60,-134 l4,-9 l4,9 l9,4 l-9,4 l-4,9 l-4,-9 l-9,-4Z M44,-142 l3,-7 l3,7 l7,3 l-7,3 l-3,7 l-3,-7 l-7,-3Z','#ffe680','stroke-width="1.3"');
const sofa=(c='#fffaf2')=>SH(58,15)+uni([[-46,-20,20],[-32,-40,22],[-4,-50,25],[26,-42,23],[46,-20,20]],'',c,'#c9a98c',3)+at(0,-12,1,person(1,{view:'front',arm:1}))+uni([[-40,-8,17],[-16,-4,18],[12,-3,18],[38,-8,17]],'',mix(c,'#f6d9b8',.35),'#c9a98c',3)+at(0,-26,.6,fbook(BK[0]));
const chained=()=>shelf(150,150,{n:3})+P('M-72,-140 L72,-10 M72,-140 L-72,-10','none',`stroke="${INK}" stroke-width="9" stroke-dasharray="12 5"`)+P('M-72,-140 L72,-10 M72,-140 L-72,-10','none','stroke="#d9d5cf" stroke-width="5" stroke-dasharray="12 5"')+`<rect x="-15" y="-88" width="30" height="26" rx="4" fill="${GOLD}"/>`+P('M-9,-88 v-8 a9,9 0 0 1 18,0 v8','none','stroke-width="4"')+at(22,-168,1,`<rect x="-20" y="-32" width="40" height="42" rx="4" fill="#8f6aa8"/>`+CI(-8,-18,4,'#fff')+CI(8,-18,4,'#fff')+CI(-7,-18,1.6,INK,NS)+CI(9,-18,1.6,INK,NS)+P('M-12,-8 Q0,8 12,-8Z','#5b2f3f')+P('M-8,-6 l3,3 l3,-3 M2,-6 l3,3 l3,-3','#fff','stroke-width="1"'));
/* 借還書大櫃台、閱覽長桌、推書小雲車 */
const desk=(L=300)=>SH(L*.55,22)+P(`M${L/2},0 l26,-14 V-66 L${L/2},-52Z`,WD3)+at(-L*.25,-34,1,person(1,{view:'front'}))+at(L*.18,-34,1,person(1,{view:'front'}))+`<rect x="${-L/2}" y="-52" width="${L}" height="52" fill="${WD}"/>`+Array.from({length:Math.round(L/50)},(_,i)=>`<rect x="${-L/2+8+i*50}" y="-42" width="36" height="34" rx="3" fill="#dcae7a" stroke-width="1.4"/>`).join('')+P(`M${-L/2-8},-52 l22,-14 H${L/2+34} L${L/2+8},-52Z`,'#f0cb98')+at(-L*.42,-56,.85,stack(4))+at(-L*.03,-56,.85,stack(6))+at(L*.4,-56,.85,stack(3));
const table=(L=230)=>SH(L*.55,18)+at(-L*.3,-30,1,person(1,{view:'front'}))+at(L*.05,-30,1,person(0,{view:'front'}))+at(L*.34,-30,1,person(1,{view:'front'}))+P(`M${-L/2+10},0 V-30 M${L/2-10},0 V-30`,'none','stroke-width="9"')+P(`M${-L/2+10},0 V-30 M${L/2-10},0 V-30`,'none',`stroke="${WD2}" stroke-width="5"`)+P(`M${-L/2},-30 l16,-16 H${L/2-16} l16,16 v9 H${-L/2}Z`,'#e6b884')+[-.3,.05,.34].map((k,i)=>at(L*k,-36,.5,fbook(BK[i*2]))).join('');
const cart=(c=BK[3])=>SH(56,13)+at(0,-6,1,cloudlet(110))+P('M-46,-14 L-52,-50 H52 L46,-14Z',WD)+row(-44,44,-46,34)+P('M-52,-50 H52 V-42 H-52Z','#e6b884')+P('M52,-46 L78,-66','none','stroke-width="6"')+at(92,0,1,person(1,{view:'side',pose:'reach'}),1);
function bbridge(x1,y1,x2,y2,up=40,N=0,k=1){let G='';const cx=(x1+x2)/2,cy=(y1+y2)/2-up,L=Math.hypot(x2-x1,y2-y1),n=Math.max(4,Math.round(L/40)),S=[];for(let i=0;i<=n;i++){const t=i/n;S.push([(1-t)*(1-t)*x1+2*t*(1-t)*cx+t*t*x2,(1-t)*(1-t)*y1+2*t*(1-t)*cy+t*t*y2,i])}S.sort((a,b)=>a[1]-b[1]);const v=Math.abs(y2-y1)>Math.abs(x2-x1),W=v?47:32;
 S.forEach(([x,y,i])=>{const c=BK[(i*3+N)%8];G+=at(x,y,k,P(`M${-W},12 L${-W+8},-16 H${W+4} L${W-4},12Z`,INK,'transform="translate(3,16)" opacity=".12" stroke="none"')+P(`M${-W},10 H${W-4} V24 H${-W}Z`,PG)+P(`M${-W},15 H${W-4} M${-W},19 H${W-4}`,'none','stroke-width=".9" opacity=".5"')+P(`M${W-4},10 L${W+4},-16 V-3 L${W-4},24Z`,mix(c,'#4a3560',.35))+P(`M${-W},10 L${-W+8},-16 H${W+4} L${W-4},10Z`,c)+P(`M${-W+9},5 L${-W+15},-11 H${W-5} L${W-11},5Z`,'none',`stroke="${mix(c,'#fff6da',.6)}" stroke-width="1.8"`))});
 return G}
const bigBook=()=>{let G='';const pg=(k,o)=>P(`M1030,${1150+o} Q${1030+k*200},${1070+o} ${1030+k*650},${1120+o} L${1030+k*790},${1700+o} Q${1030+k*300},${1640+o} 1030,${1740+o}Z`,o?'#efdcb4':'#fffaea');
 G+=P('M340,1130 L190,1760 Q700,1730 1030,1800 Q1360,1730 1870,1760 L1720,1130 Q1300,1100 1030,1170 Q760,1100 340,1130Z','#b9584e','transform="translate(0,14)"');for(const o of[24,16,8,0])G+=pg(-1,o)+pg(1,o);G+=P('M1030,1150 V1740 Q1000,1690 930,1682 L955,1125 Q1010,1128 1030,1150Z','#d9bf92',NS+' opacity=".4"')+P('M1030,1150 V1740 Q1060,1690 1130,1682 L1105,1125 Q1050,1128 1030,1150Z','#d9bf92',NS+' opacity=".25"');
 for(let i=0;i<13;i++){const y=1190+i*37,x0=940-i*2,x1=430-i*9;G+=P(`M${x0},${y-8} Q${x0-200},${y-52} ${x1+rr(0,120)},${y-20}`,'none',`stroke="#c9ab7c" stroke-width="7" opacity=".42" stroke-dasharray="${f(rr(60,120))} 16 ${f(rr(30,70))} 14"`)}
 [[1230,1235,0],[1470,1225,3],[1235,1440,4],[1500,1440,1],[1270,1625,2]].forEach(([x,y,k])=>G+=`<g transform="translate(${x},${y})" opacity=".66"><rect x="-96" y="-82" width="192" height="150" rx="14" stroke="#d2b484" stroke-width="5"/><g transform="scale(4.3)" stroke-width="1">${mini(k)}</g></g>`);
 G+=`<g transform="translate(1540,1632)"><g class="pgq45"><rect x="-110" y="-86" width="220" height="158" rx="14" fill="#f3e2bb" stroke="#b9895a" stroke-width="6" stroke-dasharray="20 13"/>${P('M-110,-86 l24,18 l-10,26 l16,20 l-14,30 l12,26 l-28,38','none','stroke="#b9895a" stroke-width="4"')}<path d="M-22,-24 Q-22,-52 4,-52 Q30,-50 28,-26 Q26,-10 4,-2 V14 M4,32 V34" fill="none" stroke="#b9895a" stroke-width="12"/></g><g class="pgf45" opacity="0"><rect x="-110" y="-86" width="220" height="158" rx="14" fill="#fffaea" stroke="#d2b484" stroke-width="5"/><g transform="translate(-20,-18)">${uni([[-44,14,26],[-16,-6,34],[20,-2,32],[48,14,24],[0,18,28]],'','#fbd3df','#c98aa4',4)}</g>${[[-78,-52,12],[62,-54,14],[84,-4,10],[-86,18,9]].map(q=>star(q[0],q[1],q[2])).join('')}<path d="M-88,50 H-10 M8,50 H40" stroke="#c9ab7c" stroke-width="7" fill="none"/><ellipse cx="66" cy="40" rx="34" ry="20" fill="#b98a55" opacity=".45" stroke="none"/><ellipse cx="66" cy="40" rx="26" ry="14" fill="none" stroke="#a5743f" stroke-width="3" opacity=".5"/></g></g>`;
 G+=P('M1000,1140 L1012,1830 L1034,1800 L1056,1834 L1046,1140Z','#e0a24e');
 {const q=[];const ed=(x0,y0,x1,y1,n)=>{for(let i=0;i<=n;i++){const u=i/n;q.push([x0+(x1-x0)*u+rr(-8,8),y0+(y1-y0)*u+rr(-6,6),rr(20,40)])}};ed(330,1140,185,1765,13);ed(1730,1140,1880,1765,13);ed(185,1772,1000,1806,17);ed(1070,1806,1880,1772,17);G+=uni(q.map(c=>[c[0],c[1]+9,c[2]]),'','#e3d5ea','#e3d5ea',0)+uni(q,'','#fffdf8','#fffdf8',0)}
 return G};
H.LIB45={seed:n=>{R=H.mulberry32(n)},R:()=>R(),pn:fn=>{PNF=fn},BK,PG,GOLD,fbook,shelf,stack,arch,mini,star,dome,pbook,nest,btree,teapot,teaT,sofa,chained,desk,table,cart,bbridge,bigBook,cloudlet,row,uni};
H.D45={AR45:{"whi45": "<path d=\"M-19,-11 H5 A12,12 0 1 1 -6,6 V-1 H-19Z\" fill=\"#f2c65a\" /><path d=\"M16,-3 A12,12 0 0 1 -6,6 Q8,12 16,-3Z\" fill=\"#c9942c\" stroke=\"none\"/><path d=\"M-19,-4 H-8 V-1 H-19Z\" fill=\"#c9942c\" stroke=\"none\"/><path d=\"M-19,-11 H5 A12,12 0 1 1 -6,6 V-1 H-19Z\" fill=\"none\" /><path d=\"M-9,-11 H-1 L-4,-5 H-9Z\" fill=\"#5a3d2c\" stroke-width=\"1.3\"/><circle cx=\"6\" cy=\"2\" r=\"4.6\" fill=\"#fff7dc\" stroke-width=\"1.4\"/><path d=\"M12,-9 q6,-9 9,-4 q1,3 -5,7\" fill=\"none\" stroke-width=\"2.6\"/><path d=\"M-14,-8.500 h3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "net45": "<path d=\"M-19,19 L-1,1\" fill=\"none\" stroke-width=\"5.8\"/><path d=\"M-19,19 L-1,1\" fill=\"none\" stroke=\"#c98f55\" stroke-width=\"2.8\"/><path d=\"M-3,2 Q-3,-12 8,-17 Q19,-19 20,-9 Q19,2 -3,2Z\" fill=\"#fffaf0\" /><path d=\"M-3,2 Q2,12 13,11 Q21,5 20,-9 Q19,2 -3,2Z\" fill=\"#ddeaf2\" /><path d=\"M2,3 Q6,8 14,10 M8,2 Q12,5 18,4 M4,8 L10,-2 M11,11 L17,-3\" fill=\"none\" stroke-width=\".9\" opacity=\".6\"/><ellipse cx=\"8.500\" cy=\"-7\" rx=\"13\" ry=\"8\" transform=\"rotate(-38 8.500 -7)\" fill=\"none\" stroke-width=\"5\"/><ellipse cx=\"8.500\" cy=\"-7\" rx=\"13\" ry=\"8\" transform=\"rotate(-38 8.500 -7)\" fill=\"none\" stroke=\"#f2c65a\" stroke-width=\"2.400\"/>", "crd45": "<g transform=\"rotate(-8)\"><path d=\"M-18,-12 H18 V13 H-18Z\" fill=\"#fff6de\" /><path d=\"M-18,-12 H18 V-6 H-18Z\" fill=\"#7fa886\" /><path d=\"M-15,-3 H-1 V10 H-15Z\" fill=\"#cfe6f2\" stroke-width=\"1.400\"/><g transform=\"translate(-8,4) scale(0.52)\"><path d=\"M-10,5 A5,5 0 0 1 -10,-4 A6,6 0 0 1 -2,-9 A7,7 0 0 1 8,-5 A5,5 0 0 1 10,5Z\" fill=\"#fff\" stroke-width=\"2.7\"/></g><path d=\"M3,-1 H15 M3,4 H15 M3,9 H11\" fill=\"none\" stroke=\"#c9a878\" stroke-width=\"2\"/><circle cx=\"14\" cy=\"-9\" r=\"1.5\" fill=\"#fff6de\" stroke-width=\"1\"/></g>", "lmp45": "<path d=\"M-17,9 H-3 V14 H-17Z M-17,15 H-3 V20 H-17Z\" fill=\"#6f93bd\" /><path d=\"M-10,9 Q-13,-12 3,-13\" fill=\"none\" stroke-width=\"5.2\"/><path d=\"M-10,9 Q-13,-12 3,-13\" fill=\"none\" stroke=\"#c3cbd8\" stroke-width=\"2.2\"/><path d=\"M-1,-5 L11,-17 Q19,-12 17,0 Q8,3 -1,-5Z\" fill=\"#6f93bd\" /><path d=\"M11,-17 Q19,-12 17,0 Q15,-9 8,-14Z\" fill=\"#4c6d94\" stroke=\"none\"/><path d=\"M0,-4 L16,1 L12,17 L-6,9Z\" fill=\"#ffe58a\" stroke=\"none\" opacity=\".75\"/><path d=\"M-1,-5 Q8,3 17,0\" fill=\"none\" stroke=\"#ffe07a\" stroke-width=\"3.400\"/>", "plani23": "<circle cx=\"0\" cy=\"0\" r=\"18.5\" fill=\"#e8bd58\" /><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"#3d4d8a\" /><path d=\"M13,-8 A15,15 0 0 1 -9,12 Q8,10 13,-8Z\" fill=\"#2f3b70\" stroke=\"none\"/><path d=\"M-8,-6 L-2,-9 L5,-4 L9,3 M-8,-6 L-9,4\" fill=\"none\" stroke=\"#cfe0ff\" stroke-width=\"1\"/><path d=\"M-8.0,-9.0L-7.2,-7.1L-5.1,-6.9L-6.7,-5.6L-6.2,-3.6L-8.0,-4.7L-9.8,-3.6L-9.3,-5.6L-10.9,-6.9L-8.8,-7.1Z\" fill=\"#ffe9a0\" stroke-width=\"0.7\"/><path d=\"M5.0,-7.2L5.8,-5.2L8.0,-5.0L6.4,-3.6L6.9,-1.4L5.0,-2.6L3.1,-1.4L3.6,-3.6L2.0,-5.0L4.2,-5.2Z\" fill=\"#ffe9a0\" stroke-width=\"0.7\"/><path d=\"M9.0,1.4L9.7,3.1L11.5,3.2L10.1,4.4L10.5,6.1L9.0,5.2L7.5,6.1L7.9,4.4L6.5,3.2L8.3,3.1Z\" fill=\"#ffe9a0\" stroke-width=\"0.7\"/><circle cx=\"-2\" cy=\"-9\" r=\"1.2\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"-9\" cy=\"4\" r=\"1.3\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"1\" cy=\"9\" r=\"1.2\" fill=\"#fff\" stroke=\"none\"/><g transform=\"rotate(0)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(30)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(60)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(90)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(120)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(150)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(180)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(210)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(240)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(270)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(300)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><g transform=\"rotate(330)\"><path d=\"M0,-18 V-16\" fill=\"none\" stroke-width=\"1.200\"/></g><circle cx=\"0\" cy=\"0\" r=\"2.2\" fill=\"#e8bd58\" stroke-width=\"1.100\"/>", "moo45": "<path d=\"M7,-18 A19,19 0 1 0 17,11 A15,15 0 0 1 7,-18Z\" fill=\"#e2a860\" /><path d=\"M17,11 A19,19 0 0 1 -14,10 Q0,18 17,11Z\" fill=\"#b87c3a\" stroke=\"none\"/><path d=\"M2,-14 A15,15 0 1 0 8,13 A17,17 0 0 1 2,-14Z\" fill=\"#fff3cf\" stroke-width=\"1.300\"/><circle cx=\"-10\" cy=\"-3\" r=\"1.6\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"-3\" cy=\"-1\" r=\"1.6\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-9,4 q3,3 6,1\" fill=\"none\" stroke-width=\"1.500\"/><circle cx=\"-4\" cy=\"-9\" r=\"1.3\" fill=\"#ee8a93\" stroke=\"none\"/><circle cx=\"-8\" cy=\"10\" r=\"1.3\" fill=\"#7fb6dc\" stroke=\"none\"/><circle cx=\"1\" cy=\"11\" r=\"1.3\" fill=\"#ee8a93\" stroke=\"none\"/>", "glb45": "<path d=\"M-12,13 H12 L10,20 H-10Z\" fill=\"#a8663c\" /><path d=\"M0,-21 Q5,-15 9,-7 Q16,4 10,13 H-10 Q-16,4 -9,-7 Q-5,-15 0,-21Z\" fill=\"#eaf6fb\" /><path d=\"M-12,3 Q0,-2 12,3 Q13,8 10,13 H-10 Q-13,8 -12,3Z\" fill=\"#bfe0f0\" stroke=\"none\"/><path d=\"M-7,12 L-4,3 L-1,11 L2,0 L5,11 L8,5 L9,12Z\" fill=\"#fff\" stroke-width=\"1.200\"/><path d=\"M0,-21 Q5,-15 9,-7 Q16,4 10,13 H-10 Q-16,4 -9,-7 Q-5,-15 0,-21Z\" fill=\"none\" /><path d=\"M-7,-5 Q-10,0 -9,4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "era45": "<g transform=\"rotate(-16)\"><path d=\"M-19,-8 H14 L19,-4 V9 H-14 L-19,5Z\" fill=\"#fffaf2\" /><path d=\"M-19,-8 H14 L19,-4 H-14Z\" fill=\"#fff\" /><path d=\"M-14,-4 H19 V9 H-14Z\" fill=\"#efe8f2\" /><path d=\"M-4,-8 H14 L19,-4 V9 H1 V-4Z\" fill=\"#7fb6dc\" /><path d=\"M1,-4 H19 V9 H1Z\" fill=\"#5c97c2\" stroke-width=\"1.400\"/><g transform=\"translate(10,3) scale(0.5)\"><path d=\"M-10,5 A5,5 0 0 1 -10,-4 A6,6 0 0 1 -2,-9 A7,7 0 0 1 8,-5 A5,5 0 0 1 10,5Z\" fill=\"#fff\" stroke-width=\"2.0\"/></g></g>", "bkd45": "<path d=\"M-17,-18 H-11 V12 H17 V18 H-17Z\" fill=\"#d9a066\" /><path d=\"M-17,15 H17 V18 H-17Z\" fill=\"#a8703c\" stroke=\"none\"/><g transform=\"translate(0,3) scale(1.25)\"><path d=\"M-10,5 A5,5 0 0 1 -10,-4 A6,6 0 0 1 -2,-9 A7,7 0 0 1 8,-5 A5,5 0 0 1 10,5Z\" fill=\"#fff\" stroke-width=\"1.6\"/></g><path d=\"M-7,11 Q2,14 12,10\" fill=\"none\" stroke=\"#cfd9ec\" stroke-width=\"2.200\"/><circle cx=\"-2\" cy=\"1\" r=\"1.3\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"5\" cy=\"1\" r=\"1.3\" fill=\"#2b2420\" stroke=\"none\"/>", "tap45": "<path d=\"M-18,14 Q-19,-2 -9,-5 H2 Q6,2 17,0 L20,-3 V14 Q20,17 17,17 H-15 Q-18,17 -18,14Z\" fill=\"#d9796c\" /><path d=\"M-18,9 H20 V14 Q20,17 17,17 H-15 Q-18,17 -18,14Z\" fill=\"#ad5449\" stroke=\"none\"/><circle cx=\"-4\" cy=\"-3\" r=\"13\" fill=\"#fbe9b8\" /><circle cx=\"-4\" cy=\"-3\" r=\"7\" fill=\"#fff6de\" /><circle cx=\"-4\" cy=\"-3\" r=\"3\" fill=\"#d9796c\" stroke-width=\"1.400\"/><path d=\"M7,-9 L19,-3\" fill=\"none\" stroke-width=\"4.500\"/><path d=\"M7,-9 L19,-3\" fill=\"none\" stroke=\"#fbe9b8\" stroke-width=\"2\"/>", "glass19": "<path d=\"M-17,-3 L-21,-10 M17,-3 L21,-10\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M-17,-3 L-21,-10 M17,-3 L21,-10\" fill=\"none\" stroke=\"#c99a3a\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"-9\" cy=\"2\" r=\"8.4\" fill=\"#dcecf4\" stroke=\"#2b2420\" stroke-width=\"4\"/><circle cx=\"9\" cy=\"2\" r=\"8.4\" fill=\"#dcecf4\" stroke=\"#2b2420\" stroke-width=\"4\"/><circle cx=\"-9\" cy=\"2\" r=\"8.4\" fill=\"none\" stroke=\"#e0b44a\" stroke-width=\"2\"/><circle cx=\"9\" cy=\"2\" r=\"8.4\" fill=\"none\" stroke=\"#e0b44a\" stroke-width=\"2\"/><path d=\"M-2,0 Q0,-3 2,0\" fill=\"none\" stroke=\"#e0b44a\" stroke-width=\"2\"/><path d=\"M-13,-1 l3,-3 M5,-1 l3,-3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>"},DE45:{"dwhi45": "<path d=\"M-19,-8 Q-5,-10 2,3\" fill=\"none\" stroke-width=\"6.4\"/><path d=\"M-19,-8 Q-5,-10 2,3\" fill=\"none\" stroke=\"#7a4a30\" stroke-width=\"3.4\"/><path d=\"M-3,-4 H17 V6 Q17,17 7,17 Q-3,17 -3,6Z\" fill=\"#a8663c\" /><path d=\"M10,-4 H17 V6 Q17,17 7,17 Q13,10 10,-4Z\" fill=\"#7d4527\" stroke=\"none\"/><ellipse cx=\"7\" cy=\"-4\" rx=\"10\" ry=\"3\" fill=\"#4a2f22\"/><path d=\"M7,-9 q-4,-4 0,-7 q3,-3 0,-6\" fill=\"none\" stroke=\"#b9b2c4\" stroke-width=\"2.200\"/>", "dnet45": "<path d=\"M-18,18 L-2,2\" fill=\"none\" stroke-width=\"6\"/><path d=\"M-18,18 L-2,2\" fill=\"none\" stroke=\"#8a5a3c\" stroke-width=\"3\"/><g transform=\"rotate(45)\"><ellipse cx=\"0\" cy=\"-10\" rx=\"10\" ry=\"13\" fill=\"#fffaf0\" stroke-width=\"5\"/><ellipse cx=\"0\" cy=\"-10\" rx=\"10\" ry=\"13\" fill=\"#fffaf0\" stroke=\"#d8685e\" stroke-width=\"2.400\"/><path d=\"M-6,-19 V-1 M-2,-22 V2 M2,-22 V2 M6,-19 V-1 M-9,-15 H9 M-9,-10 H9 M-9,-5 H9\" fill=\"none\" stroke-width=\".8\" opacity=\".65\"/></g>", "dcrd45": "<g transform=\"rotate(-8)\"><path d=\"M-17,-13 q3,3 5.700,0 q3,3 5.700,0 q3,3 5.700,0 q3,3 5.700,0 q3,3 5.700,0 q3,3 5.700,0 q-3,3 0,6.500 q-3,3 0,6.500 q-3,3 0,6.500 q-3,3 0,6.500 q-3,-3 -5.700,0 q-3,-3 -5.700,0 q-3,-3 -5.700,0 q-3,-3 -5.700,0 q-3,-3 -5.700,0 q-3,-3 -5.700,0 q3,-3 0,-6.500 q3,-3 0,-6.500 q3,-3 0,-6.500 q3,-3 0,-6.500Z\" fill=\"#fff6de\" /><path d=\"M-12,-8 H12 V9 H-12Z\" fill=\"#a9d3bc\" stroke-width=\"1.300\"/><path d=\"M-8,3 Q-3,-6 4,-2 L9,-5 L7,2 Q2,8 -8,3Z\" fill=\"#e8a24e\" stroke-width=\"1.300\"/><circle cx=\"5\" cy=\"-1\" r=\"1\" fill=\"#2b2420\" stroke=\"none\"/></g>", "dlmp45": "<path d=\"M-10,20 Q-14,-8 2,-10\" fill=\"none\" stroke-width=\"5.2\"/><path d=\"M-10,20 Q-14,-8 2,-10\" fill=\"none\" stroke=\"#6fae74\" stroke-width=\"2.2\"/><path d=\"M-12,10 Q-22,6 -19,-4 Q-11,0 -12,10Z\" fill=\"#8fcb8c\" /><g transform=\"rotate(48)\"><path d=\"M-1,-6 Q-11,-8 -9,-21 L-4,-16 L0,-23 L4,-16 L9,-21 Q11,-8 -1,-6Z\" fill=\"#6f93bd\" /><path d=\"M4,-16 L9,-21 Q11,-8 0,-6 Q6,-10 4,-16Z\" fill=\"#4c6d94\" stroke=\"none\"/></g>", "ddia45": "<circle cx=\"0\" cy=\"0\" r=\"18.5\" fill=\"#35323f\" /><circle cx=\"0\" cy=\"0\" r=\"14.5\" fill=\"none\" stroke=\"#5f5a6e\" stroke-width=\"1.200\"/><circle cx=\"0\" cy=\"0\" r=\"11\" fill=\"none\" stroke=\"#5f5a6e\" stroke-width=\"1.200\"/><circle cx=\"0\" cy=\"0\" r=\"7\" fill=\"#e8bd58\" stroke-width=\"1.400\"/><circle cx=\"0\" cy=\"0\" r=\"1.7\" fill=\"#fffaf0\" stroke-width=\"1\"/><path d=\"M-13,-7 A15,15 0 0 1 -6,-13\" fill=\"none\" stroke=\"#a9a4b8\" stroke-width=\"2.200\"/>", "dmoo45": "<path d=\"M7,-18 A19,19 0 1 0 17,11 A15,15 0 0 1 7,-18Z\" fill=\"#efc07c\" /><path d=\"M-17,3 A19,19 0 0 0 17,11 A15,15 0 0 1 0,1 Q-5,6 -9,2 Q-13,6 -17,3Z\" fill=\"#7a4a30\" /><path d=\"M-7.0,-11.0L-5.9,-8.5L-3.2,-8.2L-5.3,-6.4L-4.6,-3.8L-7.0,-5.2L-9.4,-3.8L-8.7,-6.4L-10.8,-8.2L-8.1,-8.5Z\" fill=\"#fffaf0\" stroke-width=\"1\"/><circle cx=\"-9\" cy=\"9\" r=\"1.5\" fill=\"#ffe07a\" stroke=\"none\"/><circle cx=\"-2\" cy=\"13\" r=\"1.5\" fill=\"#ee8a93\" stroke=\"none\"/><circle cx=\"6\" cy=\"12\" r=\"1.5\" fill=\"#a9d3bc\" stroke=\"none\"/>", "dglb45": "<path d=\"M0,-20 Q14,-20 14,-7 Q14,0 7,6 V10 H-7 V6 Q-14,0 -14,-7 Q-14,-20 0,-20Z\" fill=\"#fff3b8\" /><path d=\"M-7,10 H7 V17 Q0,22 -7,17Z\" fill=\"#b7bfcc\" /><path d=\"M-7,13.500 H7\" fill=\"none\" stroke-width=\"1.300\"/><path d=\"M-4,8 L-5,-4 L0,-1 L5,-4 L4,8\" fill=\"none\" stroke=\"#e09a3c\" stroke-width=\"1.800\"/><path d=\"M-10,-8 Q-9,-14 -4,-16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "dera45": "<g transform=\"rotate(-10)\"><path d=\"M-17,1 Q-18,12 -12,12 H13 Q18,12 17,1Z\" fill=\"#fffdf6\" /><path d=\"M-19,-9 H15 L19,-5 V3 H-15 L-19,0Z\" fill=\"#f6d765\" /><path d=\"M-15,-5 H19 V3 H-15Z\" fill=\"#dcb23e\" stroke-width=\"1.400\"/><path d=\"M-4,-9 H4 L7,-5 V12 H-1 V-5Z\" fill=\"#3c4a44\" stroke-width=\"1.500\"/><path d=\"M-12,8 h3 M11,8 h3\" fill=\"none\" stroke=\"#d8d0de\" stroke-width=\"1.600\"/></g>", "dbkd45": "<path d=\"M-18,-14 Q-18,-19 -12,-18 Q-7,-17 -8,-3 H14 Q19,-3 18,3 V14 H-18Z\" fill=\"#e8b27a\" /><path d=\"M-18,6 H18 V14 H-18Z\" fill=\"#b87e48\" stroke=\"none\"/><path d=\"M-8,-3 H14 Q19,-3 18,3 V5 H-10Z\" fill=\"#f6cf9e\" /><path d=\"M-14,14 v5 M14,14 v5\" fill=\"none\" stroke-width=\"3.600\"/>", "dtap45": "<path d=\"M-17,-6 Q-17,-17 -6,-17 H4 Q14,-17 14,-6 V14 H-14 Q-17,14 -17,11Z\" fill=\"#d9796c\" /><path d=\"M-17,7 H14 V14 H-14 Q-17,14 -17,11Z\" fill=\"#ad5449\" stroke=\"none\"/><circle cx=\"-2\" cy=\"-3\" r=\"8.5\" fill=\"#fbe9b8\" /><circle cx=\"-2\" cy=\"-3\" r=\"3\" fill=\"#d9796c\" stroke-width=\"1.400\"/><path d=\"M14,8 H21 V18 H18 V13 H14Z\" fill=\"#ffe07a\" stroke-width=\"1.700\"/><path d=\"M16.500,8 v2.500 M19,8 v2.500\" fill=\"none\" stroke-width=\"1\"/>", "dgla45": "<circle cx=\"-8\" cy=\"2\" r=\"7\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"3.6\"/><circle cx=\"-8\" cy=\"2\" r=\"7\" fill=\"none\" stroke=\"#c99a3a\" stroke-width=\"1.8\"/><circle cx=\"9\" cy=\"4\" r=\"7\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"3.6\"/><circle cx=\"9\" cy=\"4\" r=\"7\" fill=\"none\" stroke=\"#c99a3a\" stroke-width=\"1.8\"/><circle cx=\"-8\" cy=\"9\" r=\"2\" fill=\"#d8413a\" stroke-width=\"1\"/><circle cx=\"9\" cy=\"11\" r=\"2\" fill=\"#4f86c4\" stroke-width=\"1\"/>", "dwng45": "<path d=\"M-1,-3 Q-8,-20 -19,-15 Q-20,-4 -9,2 Q-17,5 -13,13 Q-6,15 -1,4Z\" fill=\"#cfe2f7\" /><path d=\"M1,-3 Q8,-20 19,-15 Q20,-4 9,2 Q17,5 13,13 Q6,15 1,4Z\" fill=\"#cfe2f7\" /><circle cx=\"-12\" cy=\"-9\" r=\"3\" fill=\"#f6d27a\" stroke-width=\"1.2\"/><circle cx=\"12\" cy=\"-9\" r=\"3\" fill=\"#f6d27a\" stroke-width=\"1.2\"/><path d=\"M0,-8 V12\" fill=\"none\" stroke-width=\"5\"/><path d=\"M0,-8 q-2,-7 -6,-8 M0,-8 q2,-7 6,-8\" fill=\"none\" stroke-width=\"1.5\"/>"}};
})();
(function(){
const H=window.TH;if(!H||!H.LIB43||!H.CH43)return;
const N=45;
const {T,f,r,sr,pk,ri,OL,act,pickView,walkPose,add,mark,canPlace,scatter,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,FOGFN,HERE,tone,toast,typeOf,HATS}=H;
if(!LEVELS[N])return;
const L_=H.LIB43,Q_=H.LIB45,{AR45,DE45}=H.D45,{CLD,VIS,PP,at}=H.CH43,HT=H.HATS43,{cp,mix}=L_,BK=Q_.BK;

/* ================= 1. 場景範圍（場景內座標，實際 x 加 450） ================= */
const X0=450,X1=2570,Y1=2740;
const X=x=>x+X0;
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[X(560),2380]};
H.TARGET[N]=320;
H.SKYC[N]='#fbd596';H.SKYY[N]=330;H.EDGEM[N]='';H.EDGED[N]='';H.EDGEDECO[N]=[];H.FRINGE[N]=[];H.DENS[N]=1;
const sq=H.mulberry32(4545),sup=(x,y,rx,ry,j=.04)=>Array.from({length:12},(_,i)=>{const a=i/12*6.283,c=Math.cos(a),s=Math.sin(a),k=()=>1-j+sq()*2*j;return [Math.max(30,Math.min(2090,x+Math.sign(c)*Math.pow(Math.abs(c),.78)*rx*k())),y+Math.sign(s)*Math.pow(Math.abs(s),.78)*ry*k()]});
const el=(x,y,rx,ry)=>Array.from({length:8},(_,i)=>{const a=i/8*6.283;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry]});
const ISL={
 fo:{P:sup(395,930,385,268),h:94,c:'#e3f0d9',sty:'D',o:{}},
 n:{P:sup(1390,660,590,272),h:108,c:'#fdebc9',sty:'E',o:{}},
 bk:{P:sup(1290,1510,790,395,.02),h:100,c:'#fff5e0',sty:'B',o:{}},
 te:{P:sup(415,2010,395,290),h:94,c:'#fce6dc',sty:'E',o:{}},
 ar:{P:sup(1540,2250,540,292),h:98,c:'#ece4f5',sty:'D',o:{}},
 de:{P:sup(560,2520,490,150),h:70,c:'#e2ecf6',sty:'B',o:{}},
 e1:{P:el(235,1470,178,100),h:58,c:'#fbf2cf',sty:'D',o:{step:52}},
 e2:{P:el(1960,1012,134,78),h:50,c:'#fbf2cf',sty:'D',o:{step:52}}};
const SM={};for(const k in ISL)SM[k]=L_.smooth(ISL[k].P);
const inIsl=(x,y,m=16)=>{for(const k in SM){const S=SM[k];if(L_.inside(S,x-m,y)&&L_.inside(S,x+m,y)&&L_.inside(S,x,y+m*.6)&&L_.inside(S,x,y-m*.6))return k}return null};
const blockedL=(x,y)=>!inIsl(x,y);
const blocked=(gx,y)=>blockedL(gx-X0,y);
WATERFN[N]=blocked;
H.FRINGEX[N]=[[-600,0,4000,4000]];
FOGFN[N]=a=>FOGFN[43](a).split('#eef4fb').join('#fdf3df').split('#fbe3da').join('#fbe2b8');

/* ================= 2. 館員：新服裝外面加圍裙、背心、書包（使用者選 A、B、C 混用） ================= */
const apn=(k,v)=>{const bk=v==='bq'||v==='back',sd=v==='side',cx=v==='front'?-1.5:0;let g='';
 if(k==='A')g=bk?`<path d="M-7.5,-10.5 Q0,-9 7.5,-10.5" fill="none" stroke="#3f5f7f" stroke-width="2.2"/>`:`<path d="${sd?'M0,-15.5 H6.5 L8,-4.5 H0Z':'M-4,-15.5 H7 L9,-4.5 Q1,-2.5 -6,-4.5Z'}" fill="#4a6d90" stroke-width="1.3"/><path d="${sd?'M2,-10 H6.5 V-6.5 H2Z':'M-2.5,-9.5 H4.5 V-6 H-2.5Z'}" fill="#6f93b8" stroke-width="1"/>`;
 if(k==='B')g=bk?`<path d="M-6,-18 H6 L7.5,-7 H-7.5Z" fill="#a8663c" stroke-width="1.3"/>`:`<path d="${sd?'M-4,-18 H3 L4,-7 H-5Z':'M-6,-18 H-1 L1,-11 L4,-18 H7.5 L9,-7 Q5,-5.5 1,-6 Q-4,-5.5 -7,-7Z'}" fill="#a8663c" stroke-width="1.3"/>`+(sd?'':`<circle cx="1" cy="-9.5" r="1.1" fill="#f2c65a" stroke-width=".8"/>`);
 if(k==='C')g=`<path d="${bk?'M6,-18 L-8,-8':'M-6,-18 L8,-8'}" fill="none" stroke-width="3.8"/><path d="${bk?'M6,-18 L-8,-8':'M-6,-18 L8,-8'}" fill="none" stroke="#a8663c" stroke-width="1.8"/><g transform="translate(${bk?-13:sd?-11:3},0)"><path d="M2,-13 V-8 M6,-14 V-8" stroke="#d9796c" stroke-width="2.6" fill="none"/><path d="M0,-10 H10 V-1.5 H0Z" fill="#c98f55" stroke-width="1.3"/><path d="M0,-10 H10 V-7 H0Z" fill="#a8663c" stroke-width="1"/></g>`;
 return `<g transform="translate(${cx},0)">${g}</g>`};
const WK=(v,o={})=>{const {ap,extra,...q}=o;return {...CLD(q),extra:apn(ap||pk(['A','B','C']),v)+(extra||'')}};
const PW=(x,y,d,v,pose,o={},an)=>act(x,y,d,{view:v,pose,mood:2,...WK(v,o)},an);
OUTFITS[N]=o=>{if(o.top||o.plain)return o;const x=r();return x<.42?{...o,...WK(o.view||'side',{extra:o.extra})}:x<.76?{...o,...CLD()}:{...o,...VIS()}};
Q_.pn((cl,e)=>{const v=e.view||'fq';return act(0,0,1,{mood:2,...(cl?WK(v):VIS()),...e},'nod')});
/* 故事角色的帽子：小館員的館員帽、修書師傅的放大鏡頭箍、檔案塔管理員的雲朵尖帽 */
const HATN=(()=>{if(H.HATS45)return H.HATS45;const P_=fn=>HATS.push(fn)-1,B=HATS[HT.one['#e8b48a']['4']],G=HATS[HT.one['#e8b48a']['1']],D=HATS[HT.one['#c98a5e']['2']],W='#fffdfb';
 const lib=v=>{const bk=v==='back'||v==='bq',sd=v==='side',o=v==='fq'?1:0;
  let g=B(v);if(!bk)g+=`<path d="${sd?'M-13,-45 L-12,-38 L-6,-40 L-1,-37 L4,-40.5 L9,-37.5 L13,-43 Q0,-50 -13,-45Z':'M-14,-45 L-12.5,-37 L-7,-40 L-3,-36.5 L2,-40 L6,-36.5 L10,-40 L13,-37 L14,-45 Q0,-50 -14,-45Z'}" fill="${W}" stroke-width="1.4"/>`;
  g+=`<g transform="translate(${o},-2.2)"><path d="M-14.5,-42 Q-15,-57 0,-57 Q15,-57 14.5,-42 Q0,-47 -14.5,-42Z" fill="#a8663c"/><path d="M6,-56 Q15,-54 14.5,-42 L9,-44Z" fill="#7d4527" stroke="none"/>`;
  g+=bk?`<path d="M-14.5,-42 Q0,-46.5 14.5,-42 L14,-39.5 Q0,-43.5 -14,-39.5Z" fill="#7d4527" stroke-width="1.5"/>`:sd?`<path d="M-14,-42 Q0,-47 14,-42.5 Q21,-42 23,-38.5 Q12,-42 -14,-39.5Z" fill="#7d4527" stroke-width="1.5"/>`:`<path d="M-14.5,-42 Q0,-47 14.5,-42 Q18,-38 ${v==='fq'?20:15},-37 Q0,-42.5 ${v==='fq'?-13:-15},-37Z" fill="#7d4527" stroke-width="1.5"/><path d="M-3,-54 h6.5 v6 q-3.2,-2 -6.5,0Z" fill="#fff8e6" stroke-width="1.1"/>`;return g+'</g>'};
 const loup=v=>{const bk=v==='back'||v==='bq',x=v==='side'?8:v==='fq'?6:3;return G(v)+`<path d="M-14,-46 Q0,-50.5 14,-46" fill="none" stroke-width="4.4"/><path d="M-14,-46 Q0,-50.5 14,-46" fill="none" stroke="#8a5a3c" stroke-width="2.4"/>`+(bk?'':`<circle cx="${x}" cy="-47" r="5.2" fill="#e6b84f" stroke-width="1.4"/><circle cx="${x}" cy="-47" r="3.2" fill="#cfe9f5" stroke-width=".9"/>`)};
 const cone=v=>{const bk=v==='back'||v==='bq',t=v==='side'?-3:v==='fq'?2:0;return D(v)+`<path d="M-14.5,-43 Q0,-49 14.5,-43 L${t+2},-73 Q-6,-60 -14.5,-43Z" fill="#6f93bd"/><path d="M8,-45.5 L14.5,-43 L${t+2},-73 Q8,-58 8,-45.5Z" fill="#4c6d94" stroke="none"/>`+(bk?'':`<path transform="translate(${t*.5-1},-53)" d="M-6,3 A3,3 0 0 1 -6,-2.5 A3.5,3.5 0 0 1 -1,-5 A4,4 0 0 1 5,-2.5 A3,3 0 0 1 6,3Z" fill="#fff" stroke-width="1.1"/>`)+`<circle cx="${t+2}" cy="-74" r="2.9" fill="#ffe07a" stroke-width="1.2"/>`};
 return H.HATS45={lib:P_(lib),loup:P_(loup),cone:P_(cone)}})();
const base={bottom:'pants',hair:'#fffdfb',hs:0,plain:true};
const liO={...base,top:{sky:'A'},skin:'#e8b48a',shirt:'#f6c98a',pants:'#8f6a4a',hat:HATN.lib};
const fxO={...base,top:{sky:'A'},skin:'#e8b48a',shirt:'#9cc3a2',pants:'#6f6a7a',hat:HATN.loup};
const kpO={...base,top:{sky:'C'},skin:'#c98a5e',shirt:'#a9c4ec',pants:'#6f8fbf',hat:HATN.cone};
const tool=(v,s,dx=0,dy=0,k=.6,rot=0)=>at(v,`<g transform="translate(${dx},${dy}) rotate(${rot}) scale(${k})">${s}</g>`);
/* 雲朵框的捕書網（和要找的金色圓框捕書網不同）：手在原點 */
const CLF='M-17.3,6.9 A8,8 0 0 1 -16.1,-6.9 A10.4,10.4 0 0 1 -1.2,-15 A10.4,10.4 0 0 1 15,-8 A8,8 0 0 1 17.3,6.9 A8,8 0 0 1 4.6,10.4 A8,8 0 0 1 -6.9,10.4 A8,8 0 0 1 -17.3,6.9Z';
const cloudNet=(()=>{let q='';for(let i=-10;i<=10;i+=5)q+=`M${i-9},-9 L${i+9},9 M${i+9},-9 L${i-9},9 `;return `<path d="M0,7 V-28" fill="none" stroke-width="5"/><path d="M0,7 V-28" fill="none" stroke="#c99462" stroke-width="2.6"/><g transform="translate(0,-42)"><path d="${CLF}" fill="#eef6fb"/><path d="M-11,-4 L4,8 M-4,-10 L11,5 M3,-12 L15,-2 M11,-5 L-3,9 M4,-12 L-12,4 M-5,-11 L-15,-2" fill="none" stroke="#8fb4d4" stroke-width="1"/><path d="${CLF}" fill="none" stroke-width="5.4"/><path d="${CLF}" fill="none" stroke="#fffaf2" stroke-width="2.8"/><circle cx="-6" cy="-3" r="1.6" fill="${OL}" stroke="none"/><circle cx="6" cy="-3" r="1.6" fill="${OL}" stroke="none"/><path d="M-3,1.5 q3,2.5 6,0" fill="none" stroke-width="1.3"/></g>`})();
const libr=(o={})=>PP(0,0,1,'side','hold',{...liO},{mood:o.mood??1,extra:apn('A','side')+tool('side',cloudNet,0,0,.86,24)},'nod');
const glue=`<path d="M-1.8,3 H1.8 V-16 H-1.8Z" fill="#d99a55" stroke-width="1.5"/><path d="M-6,3 H6 V7 H-6Z" fill="#c3cbd8" stroke-width="1.5"/><path d="M-6,7 H6 L4,16 Q0,20 -4,16Z" fill="#fff3cf" stroke-width="1.5"/>`;
const keysA=`<circle r="7" fill="none" stroke-width="4.6"/><circle r="7" fill="none" stroke="#f2c65a" stroke-width="2.2"/>`+[-22,8,36].map(a=>`<path transform="rotate(${a}) translate(0,7)" d="M-1.6,0 H1.6 V12 H4.5 V15.5 H-1.6Z" fill="#f2c65a" stroke-width="1.2"/>`).join('');
/* 小雲：抱著書頁／放手以後 */
const BD='M-26,-14 A10,10 0 0 1 -24,-31 A10.5,10.5 0 0 1 -11,-43 A12.5,12.5 0 0 1 12,-43 A10.5,10.5 0 0 1 24,-31 A10,10 0 0 1 26,-14 A9,9 0 0 1 10,-9 A10,10 0 0 1 -10,-9 A9,9 0 0 1 -26,-14Z';
const starP=(x,y,R)=>Q_.star(x,y,R,'#f6d27a');
const face=m=>`<g stroke="none"><circle cx="-7" cy="-27" r="2.4" fill="${OL}"/><circle cx="8" cy="-27" r="2.4" fill="${OL}"/><circle cx="-6.2" cy="-27.8" r=".8" fill="#fff"/><circle cx="8.8" cy="-27.8" r=".8" fill="#fff"/><ellipse cx="-14" cy="-22" rx="4" ry="2.5" fill="#f4a0b4"/><ellipse cx="15" cy="-22" rx="4" ry="2.5" fill="#f4a0b4"/></g><path d="M-3,-22 ${m}" fill="none" stroke-width="1.7"/>`;
const bodyB=`<path d="${BD}" fill="#fdeaf1"/><path d="M-26,-14 A9,9 0 0 0 -10,-9 A10,10 0 0 0 10,-9 A9,9 0 0 0 26,-14 A10,10 0 0 0 28,-24 Q16,-12 -26,-14Z" fill="#eec3d5" stroke="none"/><path d="${BD}" fill="none"/>`;
const pageA=(w=24,h=22)=>`<path d="M${-w/2},${-h/2} Q0,${-h/2-3} ${w/2},${-h/2} L${w/2-1},${h/2} Q0,${h/2-3} ${-w/2+1},${h/2} l2,-4 l-3,-4 l3,-4 l-3,-4Z" fill="#fff8e2" stroke-width="1.6"/><path d="M${-w/2+4},${-h/2+3.5} H${w/2-4} V${h*.08} H${-w/2+4}Z" fill="#cfe0f2" stroke-width="1"/><path d="${cp(-3.5,-3.2,2.6)+cp(0,-4.6,3)+cp(3.5,-3.2,2.6)}" fill="#f7b9cc" stroke="none"/><path d="M${-w/2+4},${h/2-6} H${w/2-5}" fill="none" stroke="#c9a878" stroke-width="1.5"/>`;
const hands=(x,y)=>`<circle cx="${-x}" cy="${y}" r="3.4" fill="#fbd3df" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="3.4" fill="#fbd3df" stroke-width="1.4"/>`;
const babyPg=()=>`<g class="bb45">${bodyB}${face('q3.5,-2.5 7,0')}${starP(20,-42,8)}<g transform="translate(0,-5)">${pageA()}</g>${hands(12.5,-6)}</g>`;
const babyOK=()=>`<g class="bb45">${bodyB}${face('q3.5,5 7,0')}${starP(20,-42,8)}<path d="M-15,-3 v4 M0,0 v4 M14,-3 v4" fill="none" stroke="#8fc6ea" stroke-width="2.4"/>${starP(-9,4,3.4)}${starP(8,6,3)}</g>`;
H.CH45={liO,fxO,kpO,libr,cloudNet,babyPg,babyOK,apn};

/* ================= 3. 物件與干擾物（使用者 12-24 定案） ================= */
for(const k in AR45)if(!ART[k])ART[k]=AR45[k];
Object.assign(DECOY,DE45);
const OLD={glass19:{id:'glass19',name:'圓框眼鏡',short:'眼鏡',r:16,rot:15},wng43:{id:'wng43',name:'翅膀背包',short:'翅膀背包',r:17,rot:8}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const fo='fo45',nW='nW45',nE='nE45',kW='kW45',kE='kE45',te='te45',aW='aW45',aE='aE45',de='de45',wS='wS45',eS='eS45';
/* regions：前 2 個露一角、第 3 個拿在手上、第 4 個融色（口哨、書擋、天氣瓶、星座盤的第 4 個會移動） */
LEVELS[N].types=[
 {id:'whi45',name:'飛書口哨',short:'口哨',r:16,rot:10,regions:[fo,nE,kW,nW]},
 {id:'net45',name:'捕書網',short:'捕書網',r:17,rot:10,regions:[nW,kE,fo,te]},
 {id:'crd45',name:'借書證',short:'借書證',r:16,rot:12,regions:[de,wS,nE,kW]},
 {id:'lmp45',name:'夾書小燈',short:'小燈',r:17,rot:6,regions:[te,aE,kW,fo]},
 {id:'plani23',name:'星座盤',short:'星座盤',r:17,rot:15,regions:[aW,kW,eS,aE]},
 {id:'moo45',name:'月亮餅乾',short:'月亮餅乾',r:17,rot:14,regions:[wS,nW,te,aW]},
 {id:'glb45',name:'天氣瓶',short:'天氣瓶',r:16,rot:6,regions:[nE,te,aW,kE]},
 {id:'era45',name:'雲朵橡皮擦',short:'橡皮擦',r:16,rot:14,regions:[kW,de,kE,aE]},
 {id:'bkd45',name:'雲朵書擋',short:'書擋',r:17,rot:4,regions:[kE,aW,de,nE]},
 {id:'tap45',name:'膠帶台',short:'膠帶台',r:17,rot:4,regions:[eS,kW,aE,de]},
 old('glass19',[kE,fo,nW,te]),
 old('wng43',[nW,aE,wS,kW])];

/* ================= 4. 地面：午後天空、雲島、攤開的大書、書階橋 ================= */
const TOW=[1390,700],DOM=[1560,2310,1.05],BKT={s:.865,x:1290-1030*.865,y:1505-1455*.865},bx=x=>x*BKT.s+BKT.x,by=y=>y*BKT.s+BKT.y;
const BR=[[760,860,850,790,16],[1420,935,1400,1130,0],[640,1160,730,1270,16],[1850,860,1905,955,6],[1945,1085,1880,1200,14],[330,1190,280,1380,0],[400,1500,520,1530,14],[660,1840,720,1760,10],[1210,1890,1240,2010,0],[790,2090,1010,2170,40],[520,2290,560,2400,0],[1010,2470,1110,2410,14]];
let GR=null;
function ground(){if(!GR){L_.seed(45);Q_.seed(45);const rr=(a,b)=>a+Q_.R()*(b-a);
 let s=`<defs><linearGradient id="sky45" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd596"/><stop offset=".22" stop-color="#fdebc6"/><stop offset=".5" stop-color="#dbe9ea"/><stop offset="1" stop-color="#a9cfe2"/></linearGradient></defs><rect x="-230" y="0" width="2580" height="2980" fill="url(#sky45)" stroke="none"/><circle cx="230" cy="230" r="150" fill="#fff3cf" opacity=".6" stroke="none"/><circle cx="230" cy="230" r="84" fill="#ffe08f" stroke="none"/>`;
 for(const [a,b]of [[.35,.5],[.62,.72],[.9,1.08],[1.22,1.32]])s+=`<path d="M230,230 L${f(230+Math.cos(a)*2600)},${f(230+Math.sin(a)*2600)} L${f(230+Math.cos(b)*2600)},${f(230+Math.sin(b)*2600)}Z" fill="#fff2c4" opacity=".28" stroke="none"/>`;
 for(let i=0;i<46;i++){const x=rr(-180,2300),y=rr(60,2900),k=rr(.7,2);s+=`<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" opacity=".6" stroke="none" fill="#fffaf0"><ellipse rx="62" ry="13"/><ellipse cx="-16" cy="-9" rx="26" ry="13"/><ellipse cx="18" cy="-7" rx="21" ry="10"/></g>`}
 for(const k of ['fo','n','bk','te','ar','de','e1','e2']){const q=ISL[k];s+=L_.island(q.P,q.h,q.c,q.o,q.sty);if(k==='bk')s+=`<g transform="translate(${f(BKT.x)},${f(BKT.y)}) scale(${BKT.s})">${Q_.bigBook()}</g>`}
 BR.forEach((b,i)=>s+=Q_.bbridge(...b,i));GR=s}
 return `<style>
.bb45{animation:bb45 1.8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes bb45{from{transform:translateY(0) scale(1,1)}to{transform:translateY(-5px) scale(1.030,.97)}}
.tf45{animation:tf45 .6s linear infinite}@keyframes tf45{from{stroke-dashoffset:16}to{stroke-dashoffset:0}}
.bw45{animation:bw45 .5s ease-in-out infinite alternate;transform-box:fill-box}.bwl45{transform-origin:100% 80%}.bwr45{transform-origin:0% 80%}@keyframes bw45{from{transform:scale(1,1)}to{transform:scale(.86,.35)}}
</style><g transform="translate(${X0},0)" fill="none">${GR}</g>`}

/* ================= 5. 佈景 ================= */
const G2=s=>`<g fill="none" stroke="${OL}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
const FC=['#cfe0a0','#f3d68a','#b9d8a8','#f2c49a'],SH_=(w,h=4)=>`<ellipse cx="2" cy="1" rx="${w}" ry="${h}" fill="#5c4a7a" opacity=".18" stroke="none"/>`;
const crateB=()=>SH_(28,5)+`<path d="M-24,-26 l6,-8 H30 L24,-26Z" fill="#6b4230"/>`+Q_.row(-20,22,-20,20)+`<path d="M24,0 l6,-8 V-34 L24,-26Z" fill="#8a5a3c"/><path d="M-24,-26 H24 V0 H-24Z" fill="#d9a96f"/><path d="M-24,-17 H24 M-24,-9 H24" fill="none" stroke-width="1.4"/>`;
const loose=()=>SH_(20,4)+[0,1,2].map(i=>`<path transform="translate(${-12+i*11},${-1-(i%2)*4}) rotate(${-16+i*17})" d="M-8,-5 H8 V5 H-8Z" fill="#fff8e6" stroke-width="1.4"/><path transform="translate(${-12+i*11},${-1-(i%2)*4}) rotate(${-16+i*17})" d="M-5,-2 H5 M-5,1.5 H2" fill="none" stroke="#c9a878" stroke-width="1.2"/>`).join('');
const cush=()=>{const c=pk(['#f2b7c6','#a9c9e8','#c9b6e2','#a8dcc8']);return SH_(24,5)+`<path d="M-22,-3 Q-24,-15 0,-15 Q24,-15 22,-3 Q18,2 0,2 Q-18,2 -22,-3Z" fill="${c}"/><path d="M-22,-3 Q-18,2 0,2 Q18,2 22,-3 Q10,-1 -22,-3Z" fill="${mix(c,'#5a4390',.25)}" stroke="none"/><circle cx="0" cy="-10" r="1.8" fill="#fffaf2" stroke-width="1"/>`};
const steps=()=>SH_(24,5)+`<path d="M-20,0 V-14 H-6 V-28 H20 V0Z" fill="#d9a066"/><path d="M-20,-14 l5,-4 H-6 M-6,-28 l5,-4 H25 L20,-28" fill="#f0cb98"/><path d="M20,0 l5,-4 V-32 L20,-28Z" fill="#a8703c"/>`;
Object.assign(KIND,{stack45:{w:52,h:52,fn:()=>G2(Q_.stack(ri(3,6),1))},crateb45:{w:58,h:42,fn:()=>G2(crateB())},loose45:{w:44,h:18,fn:()=>G2(loose())},cush45:{w:50,h:22,fn:()=>G2(cush())},steps45:{w:48,h:36,fn:()=>G2(steps())},
 walker45:{w:30,h:62,fn:()=>{const v=pickView();return act(0,0,r()<.5?1:-1,{view:v,pose:walkPose(v)},'step')}},
 kid45:{w:24,h:50,fn:()=>{const v=pickView();return `<g transform="scale(.82)">${act(0,0,r()<.5?1:-1,{view:v,pose:walkPose(v)},'step')}</g>`}},
 pair45:{w:58,h:62,fn:()=>act(-14,0,1,{view:pk(['side','fq']),pose:pk(['stand','reach']),mood:2},'nod')+act(14,0,-1,{view:pk(['side','fq']),pose:pk(['stand','reach']),mood:2},'nod')},
 look45:{w:28,h:62,fn:()=>{const v=pk(['bq','back','fq']);return act(0,0,r()<.5?1:-1,{view:v,pose:pk(['up','stand']),mood:3},'nod')}},
 read45:{w:34,h:46,fn:()=>{const d=r()<.5?1:-1;return act(0,-2,d,{view:'side',pose:'sit',mood:2,...(r()<.6?CLD():VIS())})+`<g transform="translate(${15*d},-17) rotate(${-14*d}) scale(.36)">${G2(Q_.fbook(pk(BK)))}</g>`}},
 carry45:{w:46,h:62,fn:()=>{const d=r()<.5?1:-1,n=ri(2,4);return PW(0,0,d,'side','hold',{extra:at('side',Array.from({length:n},(_,i)=>`<path d="M${-5+(i%2)*2},${3-i*5} h18 v-5 h-18Z" fill="${pk(BK)}" stroke-width="1.3"/>`).join(''))},'step')}}});
const DK=Object.keys(DE45);DK.forEach(k=>KIND[k]={w:36,h:38,fn:()=>T(0,-16,1,DE45[k])});
H.ANIMX[N]={walker45:['bob'],kid45:['bob'],look45:['nod'],carry45:['bob']};
['shelf45','fshelf45','btree45','sofa45','chain45','stack45','crateb45','cush45','steps45','desk45','tree43','bush43','mound43'].forEach(k=>OCCK.add(k));
const RL=(x,y,w,h)=>({x:x+X0,y,w,h});
Object.assign(REG,{fo45:RL(40,690,720,490),nW45:RL(830,430,470,480),nE45:RL(1470,430,480,480),kW45:RL(520,1150,680,730),kE45:RL(1230,1150,810,730),te45:RL(50,1750,740,530),aW45:RL(1020,2000,400,520),aE45:RL(1700,2000,380,520),de45:RL(90,2390,940,270),
 wS45:RL(40,700,380,1960),eS45:RL(1700,440,380,2060),isl45:RL(70,1380,330,190),islE45:RL(1840,950,240,130),all45:RL(40,440,2040,2220)});
H.SCREG[N]=['fo45','nW45','nE45','kW45','kE45','te45','aW45','aE45','de45','wS45','eS45'];
H.DECOYSKIP[N]=.12;
const Dc=(ids,w=.42)=>ids.map(k=>[k,w*.82]),GRS=[['bush43',.16],['mound43',.2]],BKS=[['stack45',.3],['crateb45',.14],['loose45',.16]];
Object.assign(POOL,{
 fo45:[...GRS,['stack45',.14],['loose45',.14],...Dc(['dwhi45','dnet45','dlmp45','dglb45','dgla45','dmoo45'])],
 nW45:[...BKS,['mound43',.14],...Dc(['dmoo45','dnet45','dwng45','dcrd45','dera45'])],
 nE45:[...BKS,['mound43',.14],...Dc(['dglb45','dwhi45','dcrd45','dbkd45','dtap45'])],
 kW45:[...BKS,['cush45',.16],...Dc(['dera45','ddia45','dtap45','dcrd45','dlmp45','dwng45'])],
 kE45:[...BKS,['steps45',.12],...Dc(['dbkd45','dnet45','dgla45','dglb45','dera45','ddia45'])],
 te45:[['cush45',.26],['stack45',.18],...GRS,...Dc(['dlmp45','dglb45','dmoo45','dgla45','dtap45'])],
 aW45:[['stack45',.2],['cush45',.14],...GRS,...Dc(['ddia45','dbkd45','dmoo45','dwhi45'])],
 aE45:[['stack45',.2],['crateb45',.14],...GRS,...Dc(['dlmp45','dera45','dwng45','ddia45'])],
 de45:[...BKS,['cush45',.12],...Dc(['dcrd45','dera45','dtap45','dbkd45'])],
 wS45:[...GRS,['stack45',.12],['cush45',.12],...Dc(['dcrd45','dmoo45','dwng45','dgla45','dwhi45','dnet45'],.5)],
 eS45:[...GRS,['stack45',.12],['crateb45',.12],...Dc(['ddia45','dtap45','dglb45','dbkd45','dlmp45'],.5)],
 decor45:[['mound43',.6],['stack45',.5],['loose45',.4]],dec45:Dc(DK,.9)});
Object.assign(VPLAN,{fo45:{walker45:4,chat:2,pair45:2,kid45:3,look45:2,read45:2,handInHand:1},nW45:{walker45:3,chat:2,pair45:1,look45:2,carry45:2,read45:1},nE45:{walker45:3,chat:2,pair45:1,kid45:1,look45:2,carry45:2},
 kW45:{walker45:6,chat:3,pair45:2,kid45:2,carry45:3,read45:2,handInHand:1},kE45:{walker45:6,chat:3,pair45:2,kid45:3,look45:2,carry45:2,read45:2},
 te45:{walker45:4,chat:2,pair45:2,kid45:1,read45:3,carryBox:1},aW45:{walker45:3,chat:2,kid45:2,look45:2,read45:1},aE45:{walker45:3,chat:2,pair45:1,look45:2,carry45:1},de45:{walker45:4,chat:2,pair45:1,carry45:2,read45:2,dogWalk:1},wS45:{walker45:3,chat:1,kid45:2,read45:1},eS45:{walker45:3,chat:1,pair45:1,look45:1}});

const A=(x,y,w,h,k,svg,o)=>add(X(x),y,w,h,k,svg,o);
const big=sp=>{if(sp)sp.shapeHit=true;return sp};
const tryA=(x,y,w,h,k,svg,o)=>(!blockedL(x,y)&&canPlace(X(x),y,w,h,false,.6))?A(x,y,w,h,k,svg,o):null;
/* 故事固定位置：小館員在閱覽區、小雲在東邊的小雲島、修書師傅在檔案塔西側的修書桌 */
const FIX={giver:[X(430),2576],target:[X(1968),1026],helper:[X(968),822]};
const BL=[bx(1540),by(1632)]; /* 缺一頁的那格 */
/* 移動的東西：升降書架兩座、推書小雲車的路線、飛書繞的圈 */
const LIFT=[{x:1850,y:1430,a:34,p:0},{x:1052,y:1352,a:30,p:2.2}],CART={x0:830,x1:1150,y:1790};
function structures(){
 mark(FIX.giver[0],FIX.giver[1],82,76,1);mark(FIX.helper[0],FIX.helper[1],82,76,1);mark(FIX.target[0],FIX.target[1],92,66,1);
 mark(X(BL[0]),BL[1]+72,206,146,1);LIFT.forEach(q=>mark(X(q.x),q.y+14,176,150,1));mark(X((CART.x0+CART.x1)/2+30),CART.y+16,CART.x1-CART.x0+230,88,1);
 /* ---- 天氣檔案塔 ---- */
 big(A(TOW[0],TOW[1],206,540,'tower45',G2(Q_.arch())+PP(-150,18,1,'fq','hold',kpO,{mood:3,extra:tool('fq',keysA,4,4,.8)},'nod'),{say:'檔案塔管理員：「第幾格？第幾格？啊，開錯了，下雨了！」'}));
 mark(X(TOW[0]-158),TOW[1]+30,70,92,1);
 /* ---- 書架 ---- */
 const SSAY=['書架：最上面那排是「還沒下的雨」，請不要搖。','書架：這本《如何安靜》，是全館最吵的一本。','書架：缺了一本，借書的人說它自己飛走了。','書架：按照顏色排的，找書的人都快哭了。'];
 [[1080,640,130,140],[1700,630,130,140],[140,2566,120,116],[1104,2216,120,130]].forEach(([x,y,w,h],i)=>big(A(x,y,w+26,h+14,'shelf45',G2(Q_.shelf(w,h))+PW((i%2?-1:1)*(w/2+22)+(i%2?0:14),3,i%2?1:-1,'side',pk(['up','reach']),{},'nod'),{say:SSAY[i]})));
 /* ---- 飛書棲木林 ---- */
 const TSAY=['飛書停在樹枝上：（翻了一頁，又睡著了）','樹上的書巢：兩本小小的繪本擠在一起。','飛書：（拍拍封面，掉下一張書籤）','棲木：樹枝磨得好光滑，常客很多。','飛書：（歪著頭看你，好像在看你是哪一類）','小島上的棲木：這裡住的都是遊記，喜歡看風景。'];
 [[190,880,0,1.08],[430,800,1,1],[640,900,2,.95],[300,1070,3,1],[545,1115,0,1.04],[235,1468,1,.9]].forEach(([x,y,c,k],i)=>big(A(x,y,130*k,238*k,'btree45',`<g transform="scale(${k})">${G2(Q_.btree(FC[c],i,1))}</g>`,{say:TSAY[i]})));
 [[330,905,1,0],[700,1010,-1,1],[430,975,1,2],[150,1010,1,3]].forEach(([x,y,d,i])=>tryA(x,y,60,72,'catch45',PP(-8*d,0,d,'side','up',i%2?VIS():WK('side'),{mood:3,extra:i%2?'':`<g transform="translate(19,-27) rotate(20) scale(.62)">${cloudNet}</g>`},'nod')+(i%2?PP(18*d,2,d,'fq','up',CLD(),{mood:3},'nod'):''),{say:['追書的館員：「下來——！你已經逾期三天了！」','餵書的小孩：「牠最喜歡吃書籤，尤其是有流蘇的。」','追書的館員：「不要怕，我只是要幫你蓋章⋯⋯」','賞書的人：「噓，那本是稀有的初版。」'][i]}));
 /* ---- 攤開的大書：浮空書架、借還書櫃台 ---- */
 [[846,1392,64],[796,1640,64],[1976,1630,56]].forEach(([x,y,u],i)=>big(A(x,y,150,120+u,'fshelf45',G2(`<g transform="translate(0,${-u})">${Q_.shelf(130,120,{n:3,fl:u,wing:1})}</g>`),{say:['浮空書架：（拍了兩下翅膀，書都沒掉）','浮空書架：「請按樓層。」⋯⋯它只有一層。','浮空書架：懶得走路的人最喜歡它。'][i]})));
 big(A(1120,1612,310,96,'desk45',G2(Q_.desk(290)),{say:'借還書櫃台：「借幾本？」「牠自己跟來的，算借嗎？」'}));
 [[1010,1668,1],[1060,1674,1],[1112,1670,1]].forEach(([x,y,d],i)=>tryA(x,y,28,60,'queue45',act(0,0,d,{view:pk(['bq','back']),pose:pk(['stand','hold']),mood:2},'nod'),{say:['排隊還書的人：「我看完了，可是它不想回去。」','排隊的小孩：「我要借會飛的那種！」','排隊的人：「請問，看到睡著算看完嗎？」'][i]}));
 [[1262,1330,1],[1470,1300,-1],[1300,1500,1],[1510,1510,-1],[1350,1690,1],[620,1290,1],[940,1500,-1],[1130,1450,1]].forEach(([x,y,d],i)=>tryA(x,y,62,62,'atlas45',PP(-13*d,0,d,'fq',pk(['up','stand']),i%2?CLD():VIS(),{mood:3},'nod')+PP(16*d,2,-d,'side',pk(['reach','stand']),WK('side'),{mood:2},'nod'),{say:['「這朵是什麼雲？」「第三頁的雲。」','「雨雲這一頁怎麼濕濕的？」「⋯⋯它太入戲了。」','「踩在書上沒關係嗎？」「脫鞋就好。」「可是大家都沒脫。」','「閃電這頁不要摸喔。」「（頭髮豎起來）太晚了。」','「彩虹這頁剛從工坊送來，還沒乾。」','「這行字好長⋯⋯走了三分鐘還沒讀完。」','「我讀到第幾行了？」「你站的那一行。」','「書縫是滑梯嗎？」「不是！⋯⋯好吧，溜一次。」'][i]}));
 /* ---- 閱讀長桌 ---- */
 [[1196,828,240,0],[856,2552,210,1],[1190,2440,210,2],[1430,1742,230,3]].forEach(([x,y,L,i])=>big(A(x,y,L+14,84,'table45',G2(Q_.table(L)),{say:['閱讀長桌：三個人在看同一本，只是翻到不同頁。','閱讀長桌：「噓——」「你的噓比較大聲。」','觀星社的長桌：「今晚第幾顆是你的？」','閱讀長桌：有人把書立起來，後面在吃餅乾。'][i]})));
 /* ---- 魔法茶館 ---- */
 big(A(400,1992,170,150,'tea45',`<g transform="scale(1.12)">${G2(Q_.teaT())}</g>`+PP(104,10,-1,'side','up',CLD({shirt:'#f2b7c6'}),{mood:3,extra:apn('A','side')},'nod'),{say:'茶館老闆：「茶壺自己會倒，錢要你自己付。」'}));
 big(A(400,2204,150,130,'tea45',G2(`<g transform="scale(.94)">${Q_.teaT()}</g>`),{say:'茶壺：（咕嚕咕嚕，杯子滿了還在倒）'}));
 ['#fffaf2','#fbe3e8','#e6f0dc'].forEach((c,i)=>{const [x,y]=[[172,1922],[640,1952],[190,2172]][i];big(A(x,y,118,78,'sofa45',G2(Q_.sofa(c)),{say:['雲朵閱讀窩：坐下去就不想起來，已經有人看了三天。','雲朵閱讀窩：「再一章就好。」（第七次）','雲朵閱讀窩：書看到一半，人睡到一半。'][i]}))});
 big(A(634,2176,176,214,'chain45',G2(Q_.chained()),{say:pk(['愛說話的書：「你知道兇手是誰嗎？我知道喔！就是——」（被大家摀住）','愛說話的書：「把我放出來嘛，我保證只講結局。」'])}));
 [[290,2060,1],[520,2080,-1],[300,1880,1],[520,1880,-1]].forEach(([x,y,d],i)=>tryA(x,y,34,60,'guest45',PP(0,0,d,'side','hold',i%2?VIS():CLD(),{mood:2,extra:at('side',`<path d="M-4,-6 H6 Q5.5,1 1,1 Q-3.5,1 -4,-6Z" fill="${['#f3b7a6','#a9cfa8','#a9c9e8','#f6d9a0'][i]}" stroke-width="1.3"/>`)},'nod'),{say:['喝茶的人：「我說半杯，它聽成半桶。」','喝茶的遊客：「這杯喝起來有故事的味道。」','喝茶的人：「茶葉在杯底排成一個『再』字⋯⋯再來一杯？」','喝茶的遊客：「我只是進來躲太陽的，已經喝五杯了。」'][i]}));
 /* ---- 大天球儀圓頂 ---- */
 big(A(DOM[0],DOM[1],500,462,'dome45',G2(`<g transform="scale(${DOM[2]})">${Q_.dome()}</g>`),{say:'大天球儀：環會自己轉。旁邊的牌子畫著一座掛滿星星的港口。'}));
 [[DOM[0]-150,DOM[1]+52,1],[DOM[0]-30,DOM[1]+70,1],[DOM[0]+130,DOM[1]+56,-1],[DOM[0]+220,DOM[1]+84,-1]].forEach(([x,y,d],i)=>tryA(x,y,64,62,'sky45k',PP(-13*d,0,d,'bq','up',i%2?VIS():CLD(),{mood:3},'nod')+PP(16*d,2,d,pk(['bq','fq']),'stand',WK('fq',{}),{mood:3},'nod'),{say:['觀星老師：「那顆紅的脾氣不好，不要指著它。」','「太陽在中間不會累嗎？」「它有午休，叫做晚上。」','觀星社：「白天看星星，要用想的。」','「聽說順著那條線走，會走到星星靠岸的地方。」'][i]}));
 /* ---- 推書車（停著的）、書箱、梯子、書堆 ---- */
 [[1650,826,1],[600,2596,-1],[1960,2392,-1]].forEach(([x,y,d],i)=>tryA(x,y,150,92,'cart45',`<g transform="scale(${d},1)">${G2(Q_.cart())}</g>`,{say:['推書的館員：「右邊輪子不聽話⋯⋯喔，它沒有輪子。」','推書的館員：「這車是今天飛回來的，都要先擦翅膀。」','推書的館員：「讓一讓，這本會咬人。」'][i]}));
 [['stack45',930,640],['stack45',1870,700],['steps45',1190,560],['crateb45',1600,540],['stack45',1240,800],['crateb45',1530,860],['stack45',1330,860],['steps45',1010,560],['stack45',90,830],['stack45',760,960],['loose45',390,900],['loose45',240,960],['stack45',560,1330],['crateb45',640,1420],['cush45',980,1480],['cush45',760,1700],['steps45',1010,1290],['stack45',1300,1230],['stack45',1560,1230],['crateb45',1700,1500],['stack45',1420,1420],['cush45',1240,1560],['stack45',1940,1290],['crateb45',1990,1760],['stack45',1560,1840],['stack45',1330,1840],['crateb45',1010,1850],['cush45',300,1990],['cush45',520,2010],['cush45',90,2050],['stack45',740,2060],['stack45',300,2230],['crateb45',560,1830],['stack45',1130,2300],['crateb45',1330,2480],['cush45',1450,2470],['stack45',1880,2250],['stack45',2020,2200],['crateb45',1880,2090],['steps45',1330,2070],['stack45',1700,2500],['stack45',150,2540],['crateb45',690,2470],['stack45',930,2470],['loose45',360,2480],['cush45',650,2620],['stack45',330,1440],['loose45',160,1500]].forEach(([k,x,y])=>{const K=KIND[k];tryA(x,y,K.w,K.h,k,K.fn(),{sh:.6})});
 [[860,560],[880,820],[1250,470],[1560,470],[1870,560],[1930,800],[90,1080],[430,1180],[700,1100],[160,760],[560,740],[560,1200],[1230,1170],[1660,1180],[2040,1420],[2050,1700],[1800,1850],[720,1850],[540,1700],[60,1980],[120,1820],[560,1760],[110,2230],[480,2270],[740,1990],[1040,2230],[1120,2090],[1450,2530],[1800,2510],[2050,2330],[1990,2090],[90,2480],[980,2560],[470,2650],[830,2650],[110,1430],[350,1510],[1880,990]].forEach(([x,y],i)=>{const k=i%3===1?'mound43':i%5===4?'bush43':'tree43',K=KIND[k];tryA(x,y,K.w,K.h,k,K.fn(),{sh:.6})});
 /* ---- 書階橋上的人 ---- */
 BR.forEach(([x1,y1,x2,y2,up],b)=>{const cx=(x1+x2)/2,cy=(y1+y2)/2-up,t=.5,x=(1-t)*(1-t)*x1+2*t*(1-t)*cx+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*cy+t*t*y2;A(x,y+3,28,60,'bridge45',act(0,0,b%2?1:-1,{view:pk(['side','fq','bq']),pose:'walk',mood:2},'step'),{mark:false,say:['走書階的人：「每踩一本，就覺得自己聰明了一點。」','走書階的人：「第八階是字典，特別厚。」','走書階的人：「不要踩到書名，會癢。」','走書階的人：「往下是續集，往上是前傳。」'][b%4]})});
 holders();
}
/* 拿著東西的角色：每種 4 位，這一局的物件在其中一位手上，其他人拿很像的干擾物 */
const HOLD={
 whi45:{deco:'dwhi45',say:'「吹一聲，書會排隊。吹兩聲，館長會來。」'},net45:{deco:'dnet45',say:'「我不是在打球，我是在追第三集！」'},crd45:{deco:'dcrd45',say:'「照片拍得太好了，每次都被問是不是本人。」'},
 lmp45:{deco:'dlmp45',say:'「晚上看書用的。白天看書也用，比較有氣氛。」'},plani23:{deco:'ddia45',say:'「轉到今天⋯⋯今天的星座說：不要遲還書。」'},moo45:{deco:'dmoo45',say:'「館內不能吃東西。所以我只是⋯⋯拿著。」'},
 glb45:{deco:'dglb45',say:'「搖一搖就知道明天的天氣。啊，現在下雨了。」'},era45:{deco:'dera45',say:'「擦掉重寫就好，雲都是這樣做的。」'},bkd45:{deco:'dbkd45',say:'「沒有它，書就會一本靠一本，全部躺下。」'},
 tap45:{deco:'dtap45',say:'「書頁破了先找我，心情破了也可以。」'},glass19:{deco:'dgla45',say:'「戴上去，字就變大了。人也變聰明了。」'},wng43:{deco:'dwng45',say:'「背著它，借十本書也不會重。」'}};
function holders(){const Q=[];LEVELS[N].types.forEach(t=>{const h=HOLD[t.id];if(!h)return;t.regions.slice(0,4).forEach(k=>{const g=REG[k];
  for(let i=0;i<600;i++){const x=sr(g.x+20,g.x+g.w-20),y=sr(g.y+50,g.y+g.h-10);if(!canPlace(x,y,50,66,false,.85)||blocked(x,y))continue;if(Q.some(q=>Math.hypot(q[0]-x,q[1]-y)<104))continue;Q.push([x,y]);
   const d=r()<.5?1:-1,hx=d*13,hy=-25,dc=DE45[h.deco]||'',u=r();
   const sp=add(x,y,50,66,'h_'+t.id,PP(0,0,d,'side','hold',u<.5?WK('side'):u<.78?CLD():VIS(),{mood:2})+`<g class="hd45" opacity="0" transform="translate(${f(hx)},${f(hy)}) scale(.68)">${dc}</g>`,{sh:.9,say:h.say});if(sp){sp.hand=[hx,hy];sp.w=30}break}})})}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
const KEEP=/^(shelf45|fshelf45|tower45|btree45|desk45|table45|tea45|sofa45|chain45|dome45|bridge45|storyGiver|storyTarget|storyHelper)$/;
function scatterAll(){const S=H.dbg.storySp();
 if(S){moveSp(S.giver,FIX.giver);moveSp(S.helper,FIX.helper);moveSp(S.target,FIX.target)}
 ['nW45','nE45','kW45','kE45','te45','aW45','aE45','de45','fo45'].forEach(k=>scatter(k,POOL[k],2600,k[0]==='k'?19:12));scatter('wS45',POOL.wS45,3400,13);scatter('eS45',POOL.eS45,3400,16);
 scatter('all45',POOL.decor45,3000,10);
 ['nW45','nE45','kW45','kE45','te45','aW45','aE45','de45','fo45','isl45','islE45'].forEach(k=>scatter(k,POOL.dec45,1800,/^k/.test(k)?6:/^isl/.test(k)?1:4));
 const SP=H.sprites;if(Array.isArray(SP))for(let i=SP.length-1;i>=0;i--){const q=SP[i];if(KEEP.test(q.kind)||/^story/.test(q.kind))continue;if(blocked(q.x,q.y)||q.y>Y1-4)SP.splice(i,1)}
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
if(H.CHATSAY)H.CHATSAY[N]={dots:['我借的書昨天自己飛回來了，比我還準時。','聽說有一格抽屜，裝的是「明天的風」。','你有沒有覺得，那本書一直在看我們？','這裡的「請安靜」牌子，自己會說話。','天氣檔案塔又開錯格了，帶傘比較好。','有張書頁飛走了，小館員追了一個上午。','茶館那個茶壺，講多少次都不停。','逾期一天，罰唸一首詩給書聽。'],
 heart:['我們借同一本，這樣就要一起看完。','你像書籤，讓我知道看到哪裡。','下一章，也要坐在我旁邊。'],
 note:['♪ 一頁一頁翻過去，翻到雲裡去～','♪ 嘩啦嘩啦，書在飛～','（用很小很小的聲音哼歌）'],
 handInHand:['小聲一點走，書在睡覺。','等一下你選一本，我選一本，交換看。'],dogWalk:['狗狗也有借書證，照片是背面。','牠只借有骨頭插圖的。'],
 carryBox:['這箱是退回來的結局，大家都不滿意。','讓一讓！裡面的書等不及要飛了！'],
 pair45:['「你看完了嗎？」「看完了，可是還沒懂。」','「這本好看嗎？」「它說它很好看。」','「你在找哪一類？」「會自己走過來的那一類。」'],
 walker45:['（踮著腳尖走路）','聽說越往上，書越輕。','我剛剛走過一個很長的句子。'],look45:['好高⋯⋯那些抽屜要怎麼開？','那本飛得好漂亮，是詩集吧。','從這裡看，字好像會動。'],
 read45:['（完全沒聽到你在叫他）','再一頁就好，真的。','原來是他！⋯⋯啊，對不起，太大聲了。'],carry45:['十本是上限，我拿的是十本「上下集」。','小心，最上面那本會打噴嚏。','這些要送回第三層雲。']};
Object.assign(HOSTN,{shelf45:'書架',fshelf45:'浮空書架',btree45:'飛書棲木',sofa45:'雲朵閱讀窩',chain45:'鐵鏈書櫃',stack45:'書堆',crateb45:'書箱',cush45:'坐墊',steps45:'小踏梯',desk45:'借還書櫃台',table45:'閱讀長桌',tea45:'茶桌',tree43:'雲朵樹',bush43:'小花叢',mound43:'小雲丘'});
['shelf45','btree45','sofa45','stack45','crateb45','cush45','steps45','tree43','bush43','mound43'].forEach(k=>HOSTK.add(k));
H.OCCX[N]=.5;
H.SPOTS[N]={};Object.keys(HOLD).forEach(id=>H.SPOTS[N][id]=[['h_'+id,sp=>sp.hand]]);
const side_=(k,y=.04)=>[k,sp=>[pk([-.55,.55])*sp.w,-y*sp.h]],B_={};['shelf45','btree45','stack45','crateb45','cush45','steps45','loose45','sofa45','bush43','mound43','tree43','table45','desk45'].forEach(k=>B_[k]=side_(k));
const bl=(...a)=>a.map(k=>B_[k]);
H.BLEND[N]={whi45:bl('crateb45','stack45','steps45'),net45:bl('steps45','tree43','stack45'),crd45:bl('loose45','stack45','crateb45'),lmp45:bl('btree45','stack45','bush43'),plani23:bl('stack45','crateb45','cush45'),moo45:bl('cush45','stack45','mound43'),glb45:bl('mound43','stack45','crateb45'),era45:bl('loose45','cush45','stack45'),bkd45:bl('crateb45','steps45','stack45'),tap45:bl('stack45','crateb45','loose45'),glass19:bl('cush45','steps45','sofa45'),wng43:bl('cush45','mound43','stack45')};

/* ================= 6. 移動中的物件（使用者 12-23：飛書、升降書架、推書小雲車、天球儀的環） =================
   口哨＝站在飛書背上；書擋＝在升降書架頂上；天氣瓶＝在推書小雲車上；星座盤＝沿著天球儀的環轉。 */
const OVID='mvo45';let MV=null;
const NSV='http://www.w3.org/2000/svg';
function dropOverlay(){const o=document.getElementById(OVID);if(o)o.remove()}
function mkOverlay(){dropOverlay();const fg=document.getElementById('fgSvg');if(!fg)return null;
 const o=document.createElementNS(NSV,'svg');o.id=OVID;o.setAttribute('viewBox',fg.getAttribute('viewBox'));o.style.cssText=fg.style.cssText;o.style.pointerEvents='none';fg.parentNode.insertBefore(o,fg.nextSibling);
 const g=document.createElementNS(NSV,'g');[['fill','none'],['stroke',OL],['stroke-width','2'],['stroke-linejoin','round'],['stroke-linecap','round']].forEach(([a,b])=>g.setAttribute(a,b));o.appendChild(g);return g}
/* 會拍封面的飛書：左右兩片分開動 */
const flyB=c=>{const d=mix(c,'#4a3560',.3),w=k=>`<g class="bw45 ${k<0?'bwl45':'bwr45'}"><path d="M0,4 Q${k*18},-24 ${k*48},-20 L${k*46},8 Q${k*20},2 0,20Z" fill="${c}"/><path d="M0,0 Q${k*18},-26 ${k*43},-23 L${k*42},2 Q${k*20},-3 0,15Z" fill="#fff8e6"/><path d="M${k*20},-14 Q${k*29},-18 ${k*36},-17 M${k*19},-7 Q${k*28},-11 ${k*36},-10" fill="none" stroke-width="1.3" opacity=".45"/></g>`;return w(-1)+w(1)+`<path d="M-3,2 L0,20 L3,2" fill="${d}"/><path d="M3,18 q5,9 -1,16" fill="none" stroke="${d}" stroke-width="3"/>`};
/* 飛書的圈：中心、半徑、速度、相位、顏色（都在島和島之間的天空附近） */
const FP=[[790,560,170,120,.16,0],[960,2130,95,190,.15,2],[1985,1880,60,170,.17,1],[300,1650,150,70,.18,4],[1990,700,70,180,.15,3],[620,400,240,60,.13,5],[1170,1010,190,46,.17,1.5]];
const RING=(t,rx,ry,a)=>{const q=a*Math.PI/180,x=Math.cos(t)*rx,y=Math.sin(t)*ry,k=DOM[2];return [X(DOM[0])+(x*Math.cos(q)-y*Math.sin(q))*k,DOM[1]+(-190+x*Math.sin(q)+y*Math.cos(q))*k]};
function moverStart(){try{if(H.scene()!==N)return;const lay=mkOverlay();if(!lay)return;const its=H.items();
 const hands=H.sprites.filter(sp=>sp.hand&&/^h_/.test(sp.kind)).map(sp=>[sp.x+sp.hand[0],sp.y+sp.hand[1]]),hd=i=>Math.min(1e9,...hands.map(h=>Math.hypot(i.x-h[0],i.y-h[1])));
 const pick=id=>{const c=its.filter(i=>i.t.id===id&&!i.occ&&!i.found);if(!c.length)return null;c.sort((a,b)=>hd(b)-hd(a));return c[0]};
 const mk=s=>{const g=document.createElementNS(NSV,'g');g.innerHTML=s;lay.appendChild(g);return g},dcy=(k,y,s=.72)=>`<g transform="translate(0,${y}) scale(${s})">${DE45[k]}</g>`;
 const M={t0:performance.now(),stp:-1},whi=pick('whi45'),bkd=pick('bkd45'),glb=pick('glb45'),dia=pick('plani23');Q_.seed(77);
 M.lift=LIFT.map((q,i)=>({...q,it:i?null:bkd,sh:mk(`<ellipse cx="4" cy="6" rx="66" ry="14" fill="#5c4a7a" opacity=".16" stroke="none"/>`),g:mk(Q_.shelf(124,112,{n:3,fl:1,wing:1}).replace(/<ellipse[^>]*>/,'')+(i?dcy('dbkd45',-138,.8):''))}));
 M.cart={it:glb,g:mk(`<g class="ct45">${Q_.cart()}</g>`)};
 M.ring=[[dia,'',0,118,36,-24],[null,`<circle r="14" fill="#9fc6e6"/><path d="M-8,-4 q8,-5 16,0" fill="none" stroke="#fff" stroke-width="2"/>`,2.6,118,36,-24],[null,dcy('ddia45',0,.7),1.2,116,44,32],[null,`<circle r="15" fill="#ee9c8a"/><path d="M-23,5 Q0,15 23,-7" fill="none" stroke-width="4"/>`,4.2,116,44,32]].map(([it,s,p,rx,ry,a])=>({it,p,rx,ry,a,g:mk(s)}));
 M.fly=FP.map((b,i)=>({b,it:i===0?whi:null,g:mk(flyB(BK[i%8])+(i===1?dcy('dwhi45',-17):i===4?dcy('dgla45',-13):''))}));
 M.its=[whi,bkd,glb,dia].filter(Boolean);
 M.its.forEach(it=>{it.how='move';it.rot=0;if(!it.el)return;const sc=((it.el.getAttribute('transform')||'').match(/scale\([^)]*\)/)||['scale(.8)'])[0];it._s=sc;it._c=mk(ART[it.t.id]||'');it._c.setAttribute('transform',`translate(${f(it.x)},${f(it.y)}) ${sc}`);it.el.style.visibility='hidden'});
 MV=M;requestAnimationFrame(moverTick)}catch(e){console.error(e)}}
const setIt=(it,x,y)=>{if(!it||it.found)return;it.x=x;it.y=y;if(it._c)it._c.setAttribute('transform',`translate(${f(x)},${f(y)}) ${it._s}`)};
function settle(it){if(it._done)return;it._done=1;if(it._c){it._c.remove();it._c=null}if(it.el){const tr=it.el.getAttribute('transform')||'';it.el.setAttribute('transform',tr.replace(/translate\([^)]*\)/,`translate(${f(it.x)},${f(it.y)})`).replace(/rotate\([^)]*\)/,'rotate(0)'));it.el.style.visibility=''}}
function moverTick(now){const M=MV;if(!M||H.scene()!==N||!document.getElementById(OVID)){if(H.scene()!==N)dropOverlay();return}
 const t=(now-M.t0)/1000;M.its.forEach(it=>{if(it.found)settle(it)});
 M.lift.forEach(q=>{const u=46+Math.sin(t*.55+q.p)*q.a,x=X(q.x),y=q.y-u;q.cy=y;q.sh.setAttribute('transform',`translate(${f(x)},${f(q.y)}) scale(${f(1.15-u/200)})`);q.g.setAttribute('transform',`translate(${f(x)},${f(y)})`);setIt(q.it,x+8,y-134)});
 {const q=M.cart,L=CART.x1-CART.x0,c=(t*30)%(2*L),fw=c<L,x=X(CART.x0+(fw?c:2*L-c)),d=fw?-1:1,y=CART.y+Math.abs(Math.sin(t*5))*-2.5;q.x=x;q.g.setAttribute('transform',`translate(${f(x)},${f(y)}) scale(${d},1)`);setIt(q.it,x,y-92)}
 M.ring.forEach(q=>{const [x,y]=RING(t*.3+q.p,q.rx,q.ry,q.a);q.x=x;q.y=y;q.g.setAttribute('transform',`translate(${f(x)},${f(y)})`);setIt(q.it,x,y)});
 M.fly.forEach((q,i)=>{const [cx,cy,rx,ry,w,p]=q.b,a=t*w*1.5+p,x=X(cx)+Math.cos(a)*rx,y=cy+Math.sin(a)*ry+Math.sin(t*2.2+p)*5,tl=Math.max(-14,Math.min(14,-Math.sin(a)*12));q.x=x;q.y=y;q.g.setAttribute('transform',`translate(${f(x)},${f(y)}) rotate(${f(tl)}) scale(.92)`);setIt(q.it,x,y-18)});
 /* 小故事：缺的那一頁補回來 */const s=H.dbg.step?H.dbg.step():0,on=s>=4?1:0;if(on!==M.stp){M.stp=on;document.querySelectorAll('#bg .pgf45,#bgSvg .pgf45').forEach(e=>e.setAttribute('opacity',on));document.querySelectorAll('#bg .pgq45,#bgSvg .pgq45').forEach(e=>e.setAttribute('opacity',1-on))}
 requestAnimationFrame(moverTick)}
H.NGHOOKS.push(sc_=>{MV=null;if(sc_!==N){dropOverlay();return}setTimeout(()=>{moverStart();try{const its=H.items();H.sprites.forEach(sp=>{if(!sp.hand||!/^h_/.test(sp.kind))return;const e=document.querySelector(`#bg [data-n="${sp.n}"] .hd45`);if(e)e.setAttribute('opacity',its.some(i=>!i.found&&i.how!=='move'&&Math.hypot(i.x-sp.x-sp.hand[0],i.y-sp.y-sp.hand[1])<8)?0:1)})}catch(e){console.error(e)}},110)});
H.MV45=()=>MV;

/* ================= 7. 小故事「缺了一頁的雲朵圖鑑」 ================= */
const helper=()=>PP(0,0,1,'side','hold',fxO,{mood:2,extra:`<path d="M0,-15.5 H6.5 L8,-4.5 H0Z" fill="#c98f55" stroke-width="1.3"/><path d="M-1,-29 Q7,-25 14,-29.5 Q14,-19 6,-16 Q-1,-19 -1,-29Z" fill="#fffdfb" stroke-width="1.4"/><path d="M6,-27 q3,2 6,-.5" fill="none" stroke-width="1.3"/>`+tool('side',glue,6,-4,.86,24)},'nod');
STORIES[N]={title:'缺了一頁的雲朵圖鑑',who:'小館員',giver:()=>libr(),target:babyPg,tw:74,th:60,helper,hw:46,hh:66,
 ask:'小館員：我撿到一張會飛的書頁！才一鬆手，它就溜走了⋯⋯\n你有看到它飛去哪裡嗎？好像是往東邊的小雲島去了。',
 need:'小雲：是它自己飛過來抱住我的！上面畫的雲跟我好像⋯⋯\n這一定是在寫我，我不要放手。\n（聽說天氣檔案塔旁邊，有一位什麼書都修得好的師傅。）',
 got:'修書師傅：這個撕痕我認得！是外面那本大書缺的那一頁。\n漿糊拿去，貼回去才看得到後半段。',
 ok:'小雲：貼好了！「這種雲很少見，白天看不出來，要等到晚上⋯⋯」\n咦，後面被茶漬蓋住了！',
 reunion:{fly:true,gap:70,card:()=>`<g transform="translate(94,200) scale(2.3)">${H.STORIES[45].giver()}</g><g transform="translate(212,196) scale(1.8)">${babyOK()}</g>`,after:()=>`<g transform="translate(0,2)">${babyOK()}</g>`,say:'小館員：圖鑑終於到齊了！後半段看不到也沒關係，\n雷雲鼓場的鼓手見過的天氣最多，去問問他們吧！'}};

/* ================= 8. 過場：被一群飛書帶著往上飛 ================= */
HERE[N]=HERE[43]||HERE[2]||[240,190];
const PVs=()=>{Q_.seed(9);return `<defs><linearGradient id="pv45" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd596"/><stop offset=".6" stop-color="#fdebc6"/><stop offset="1" stop-color="#cfe3ea"/></linearGradient></defs><rect width="120" height="84" fill="url(#pv45)"/><circle cx="18" cy="16" r="9" fill="#ffe08f"/><g fill="none" stroke="${OL}" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"><path d="${cp(30,76,16)+cp(56,80,18)+cp(84,76,17)+cp(108,80,15)+cp(8,82,14)}" fill="#fffaf0" stroke="none"/><g transform="translate(84,70) scale(.125)" stroke-width="3">${Q_.arch()}</g><path d="M22,66 Q38,60 50,67 Q62,60 76,66 L80,78 Q62,72 50,79 Q36,72 18,78Z" fill="#fff8e6"/><path d="M50,67 V79 M28,69 Q38,66 45,70 M27,73 Q37,70 45,74" fill="none" stroke-width=".8"/><g transform="translate(36,34) scale(.34) rotate(-8)" stroke-width="2.5">${Q_.fbook(BK[0])}</g><g transform="translate(56,22) scale(.24) rotate(10)" stroke-width="2.5">${Q_.fbook(BK[3])}</g><g transform="translate(18,50) scale(.24)" stroke-width="2.5">${Q_.fbook(BK[2])}</g></g>`};
H.PV45=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true">${PVs()}</svg>`;
RIDES.fly45={text:'抓緊書籤繩！要翻頁囉⋯⋯',every:480,ms:5600,tick:k=>{try{if(k===1||k===3||k===5)[392,523].forEach((q,i)=>tone(q,.08,'triangle',.03,i*.12));if(k===4)[523,659,784].forEach((q,i)=>tone(q,.16,'sine',.035,i*.09));if(k===8)[659,784,988,1319].forEach((q,i)=>tone(q,.28,'triangle',.045,i*.12))}catch(_){}},
 svg:()=>{Q_.seed(12);const me=act(-34,0,1,{view:'side',pose:'up',...VIS({shirt:'#c4573a'}),hs:0,hat:-1,mood:3}),lb=PP(34,-4,1,'side','up',liO,{mood:3});
  const cl=(y,s,o,sd,c='#fffaf0')=>{let q=sd;const R=()=>(q=(q*9301+49297)%233280)/233280;let d='';for(let i=0;i<9;i++)d+=cp(-60+i*62+R()*20,y+R()*30,(26+R()*24)*s);return `<path d="${d}" fill="${c}" opacity="${o}"/>`};
  const puff=(x,y,s)=>`<path d="${cp(x-30*s,y,18*s)+cp(x-6*s,y-10*s,24*s)+cp(x+22*s,y-2*s,20*s)}" fill="#fffdf6" opacity=".95"/>`;
  const B=[[-80,-190,1,0],[-8,-226,1.050,3],[66,-206,1,2],[132,-180,.9,4]];
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><style>
.cux45{animation:cux45 1.7s linear infinite}@keyframes cux45{from{transform:translateY(-420px)}to{transform:translateY(560px)}}
.fbx45{animation:bw45x .42s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 90%}@keyframes bw45x{from{transform:scale(1,1)}to{transform:scale(.92,.55)}}
.rix45{animation:rix45 1.1s ease-in-out infinite alternate}@keyframes rix45{from{transform:translate(-8px,0) rotate(-3deg)}to{transform:translate(8px,-12px) rotate(3deg)}}
.isx45{animation:isx45 2s ease-out 2.8s both}@keyframes isx45{from{transform:translate(0,-520px)}to{transform:translate(0,0)}}
.dox45{animation:dox45 5.6s ease-in-out both}@keyframes dox45{0%{transform:translate(-60px,330px)}35%{transform:translate(0,20px)}70%{transform:translate(0,0)}100%{transform:translate(-20px,-70px)}}
</style><defs><linearGradient id="rk45" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd596"/><stop offset=".5" stop-color="#fdebc6"/><stop offset="1" stop-color="#b9d8e4"/></linearGradient></defs><rect width="400" height="600" fill="url(#rk45)"/><circle cx="318" cy="96" r="70" fill="#fff3cf" opacity=".7"/><circle cx="318" cy="96" r="42" fill="#ffe08f"/>
${cl(560,1.5,.6,23,'#e6eff0')}
<g class="cux45">${puff(60,120,1.1)}${puff(330,330,.9)}</g><g class="cux45" style="animation-delay:-.85s">${puff(300,60,1)}${puff(80,380,.9)}</g>
<g class="isx45"><g transform="translate(120,232) scale(.42)" fill="none" stroke="${OL}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="${[[-190,50,60],[-100,76,72],[0,88,78],[110,78,72],[200,52,60],[-110,20,60],[110,20,60],[0,20,70]].map(q=>cp(q[0],q[1]+40,q[2])).join('')}" fill="#e2cfa8" stroke="none"/><path d="${[[-190,50,60],[-100,76,72],[0,88,78],[110,78,72],[200,52,60],[-110,20,60],[110,20,60],[0,20,70]].map(q=>cp(...q)).join('')}" fill="#fffaf0" stroke="none"/><g transform="translate(20,20)">${Q_.arch()}</g><g transform="translate(-170,40)">${Q_.shelf(120,120)}</g><g transform="translate(200,40)">${Q_.btree('#cfe0a0',1,.9)}</g></g></g>
<g class="dox45"><g transform="translate(200,420)"><g class="rix45"><g stroke="${OL}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${B.map(([x,y,s],i)=>{const tx=i<2?-25:104,ty=i<2?-47:-55;return `<path d="M${x},${y+20} Q${(x+tx)/2+10},${(y-60)/2} ${tx},${ty}" fill="none" stroke="#c4573a" stroke-width="3.4"/>`}).join('')}<g transform="scale(1.9)">${me}${lb}</g>${B.map(([x,y,s,c],i)=>`<g transform="translate(${x},${y}) scale(${s})"><g class="fbx45" style="animation-delay:-${(i*.13).toFixed(2)}s">${Q_.fbook(BK[c])}</g></g>`).join('')}</g></g></g></g>
<g class="cux45" style="animation-duration:1.2s">${puff(20,300,1.3)}${puff(390,120,1.3)}</g></svg>`}};

/* ================= 9. 彩蛋：檔案塔拉抽屜、棲木驚飛、茶壺、天球儀、愛說話的書、飛書 ================= */
const prevHook=H.TAPHOOKS[N];
const burst=(x,y,s,ms=1100)=>{const fx=document.getElementById('fx');if(!fx)return null;const g=document.createElementNS(NSV,'g');g.innerHTML=`<g transform="translate(${f(x)},${f(y)})" stroke="${OL}" stroke-width="2" stroke-linejoin="round">${s}</g>`;fx.appendChild(g);setTimeout(()=>g.remove(),ms);return g.firstChild};
H.TAPHOOKS[N]=(x,y)=>{let hit=null;try{hit=H.dbg.pick?H.dbg.pick(x,y):null}catch(_){}
 if(hit&&/^story/.test(hit.kind))return prevHook?prevHook(x,y):false;
 /* 2026-12-24 修：藏著幸運草的東西先讓引擎處理，不要被彩蛋吃掉 */
 try{const cl=H.dbg.clover?H.dbg.clover():{};if(hit&&[cl.story,cl.bonus].some(c=>c&&!c.revealed&&!c.found&&c.host===hit))return prevHook?prevHook(x,y):false}catch(_){}
 if(H.items().some(i=>!i.found&&Math.hypot(i.x-x,i.y-y)<30))return prevHook?prevHook(x,y):false;
 const M=MV;
 if(M){const b=M.fly.find(q=>Math.hypot(q.x-x,q.y-y)<34);if(b){try{[523,392].forEach((q,i)=>tone(q,.07,'triangle',.04,i*.09))}catch(_){}toast(pk(['飛書：（啪啪啪，繞了你一圈）','飛書：（翻到有你的那一頁，又闔起來）','飛書：（掉下一根書籤的流蘇）']),1300);return true}
  if(Math.hypot(M.cart.x-x,CART.y-34-y)<56){toast(pk(['推書小雲車：「借過借過，這車趕著上架！」','推書的館員：「雲沒有輪子，所以也不會爆胎。」']),1400);return true}
  if(M.lift.some(q=>Math.abs(X(q.x)-x)<74&&y<q.cy+10&&y>q.cy-124)){try{tone(440,.12,'sine',.04);tone(660,.14,'sine',.035,.1)}catch(_){}toast(pk(['升降書架：「上樓——請拿好您的書。」','升降書架：「下樓——第一層，雲。第二層，還是雲。」']),1400);return true}}
 if(hit&&hit.kind==='tower45'){const W=[['☀️','晴天'],['🌧️','小雨'],['⚡','雷陣雨'],['🌈','彩虹'],['❄️','雪']],k=ri(0,4),g=burst(hit.x+pk([-40,0,40]),hit.y-260,`<g transform="scale(1.8)">${Q_.mini([1,3,2,4,0][k])}</g>`,1500);if(g&&g.animate)g.animate([{transform:g.getAttribute('transform')?`translate(${hit.x}px,${hit.y-240}px)`:'none',opacity:1},{transform:`translate(${hit.x+20}px,${hit.y-420}px)`,opacity:0}],{duration:1500});try{tone(330,.06,'square',.02);[659,784].forEach((q,i)=>tone(q,.14,'sine',.035,.08+i*.09))}catch(_){}toast(`檔案塔管理員：「第幾格？啊，開到『${['晴天','小雨','雷陣雨','彩虹','大雲'][k]}』了！」`,1700);return true}
 if(hit&&hit.kind==='btree45'){[0,1,2].forEach(i=>{const g=burst(hit.x,hit.y-150,`<g transform="scale(.6)">${Q_.fbook(BK[(i*3+1)%8])}</g>`,1300);if(g&&g.animate)g.animate([{transform:`translate(${hit.x-30+i*30}px,${hit.y-140}px)`,opacity:1},{transform:`translate(${hit.x-120+i*120}px,${hit.y-330}px)`,opacity:0}],{duration:1300})});try{[784,659,880].forEach((q,i)=>tone(q,.06,'triangle',.035,i*.08))}catch(_){}}
 if(hit&&hit.kind==='tea45'){try{[523,587,494,523].forEach((q,i)=>tone(q,.07,'sine',.035,i*.08))}catch(_){}}
 if(hit&&hit.kind==='dome45'){try{[523,659,784,988,1175].forEach((q,i)=>tone(q,.22,'sine',.03,i*.1))}catch(_){}[0,1,2,3,4].forEach(i=>burst(hit.x-120+i*60,hit.y-330+(i%2)*50,Q_.star(0,0,12),900+i*120))}
 if(hit&&hit.kind==='chain45'){try{[392,440,494,392,330].forEach((q,i)=>tone(q,.12,'square',.018,i*.12))}catch(_){}}
 if(hit&&hit.kind==='mound43'){const e=document.querySelector(`#bg [data-n="${hit.n}"]>g`);if(e&&e.animate)e.animate([{transform:'scale(1,1)'},{transform:'scale(1.150,.7)'},{transform:'scale(.92,1.180)'},{transform:'scale(1,1)'}],{duration:480});try{tone(392,.1,'sine',.05);tone(587,.14,'sine',.04,.09)}catch(_){}toast(pk(['啵！小雲丘彈了一下。','軟綿綿的——夾著一張忘記拿走的書籤。']),1100);return true}
 return prevHook?prevHook(x,y):false};
})();

/* ================= 10. 入口：彩虹工坊（第 44 關）彩色雲布曬場，館員在抓一本纏在布上的飛書（第 44 關 2 星後） ================= */
(function(){const H=window.TH;if(!H)return;const N=45,FROM=44;if(!H.LEVELS[N]||!H.CH45)return;const {OL}=H,Q_=H.LIB45,CH=H.CH45;
const EX={x:1290,y:1692};
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([EX.x+34,EX.y+8,170,104]);
const book=`<g transform="translate(66,-66) rotate(-12)"><g class="ex45"><g transform="scale(.78)">${Q_.fbook('#d9796c')}</g><path d="M-26,-24 Q0,-8 26,-22 L30,0 Q14,16 10,38 Q-2,28 -14,36 Q-12,8 -26,-24Z" fill="#8fc6ea" opacity=".88"/><path d="M-16,-14 Q0,-4 18,-12 M-8,2 Q2,10 14,4" fill="none" stroke-width="1.3" opacity=".55"/></g></g>`;
const svg=found=>`<style>.ex45{animation:ex45 .7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 60%}@keyframes ex45{from{transform:rotate(-7deg) translateY(2px)}to{transform:rotate(8deg) translateY(-5px)}}</style><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${book}<g>${CH.libr({mood:3})}${found?'':`<g class="qbob" transform="translate(-30,0)">${H.bubble(14,-74,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`}</g></g>`;
const pv=()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV45?H.PV45():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 8 120 70" preserveAspectRatio="xMidYMid slice"')}</div>`;
H.EXITS[N]={x:EX.x+30,y:EX.y,w:130,h:104,svg,ask:{pv,title:'要去書會飛的圖書館看看嗎？',
 text:'拿著雲朵網子的小館員：「別跑！⋯⋯呼，總算纏住了。<br>牠是從<b>天空圖書館</b>飛出來的，每次曬布的日子都跑來這裡玩。<br>抓著書籤繩，牠會自己飛回家。要不要一起來？」',
 again:'小館員：「牠又跑出來了⋯⋯走，我們再飛一趟！」',
 go:'📖 抓住書籤繩飛上去',wait:'之後再說',waitMsg:'小館員：「好，那我先幫牠把布解開。」'}};
})();
