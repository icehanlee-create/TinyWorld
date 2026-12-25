/* 奇幻小鎮大搜查．彩虹工坊（第 44 關，雲朵系列第 2 關；找路發現，入口在第 43 關雲上小鎮的彩虹橋）
   使用者定案（2026-12-23）：構圖 A「大滑梯貫穿」放大版（2060×2640，約 8.8 畫面）——水晶稜鏡塔 → 彩虹大滑梯 → 裝瓶線；兩旁是調色實驗室、染色大桶、晾雲布曬場、七色花圃，加兩座小島。
   雲上人穿第 43 關的新服裝（H.WEAR43），工坊職人外面加三種圍裙。會移動的目標：滑梯、輸送帶、兩顆顏料泡泡。
   小故事「少了一條的彩虹」：補色學徒 → 吸了一肚子藍色的小雲 → 裝瓶師傅（漏斗）→ 小雲 → 學徒（團聚，小雲飛回來）。過場 slide44。
   需要先載入 level43.js（levels.js 的 pre）。LIB44＝滑梯、大桶、塔、裝瓶線、曬布架的畫法（腳本在 templates/rainbow44/）。 */
(function(){const H=window.TH;if(!H||!H.LIB43)return;
const L_=H.LIB43,{cp,mix,swirl}=L_,INK='#2b2420';let R=H.mulberry32(44);const rr=(a,b)=>a+R()*(b-a),f=v=>(+v).toFixed(1);
const SH=(w,h=w*.22)=>`<ellipse cx="4" cy="1" rx="${w}" ry="${h}" fill="#5c4a7a" opacity=".18" stroke="none"/>`;
const RB7=['#ee8a93','#f5b078','#f6dc84','#98d3a2','#86c4e8','#8b9fe0','#b79be0'];
/* 開放曲線取樣＋法線 */
function curve(P,n=22){const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let k=0;k<n;k++){const t=k/n,q=j=>.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t*t*t);o.push([q(0),q(1)])}}o.push(P[P.length-1]);return o.map((p,i)=>{const a=o[Math.max(0,i-1)],b=o[Math.min(o.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [p[0],p[1],-(b[1]-a[1])/L,(b[0]-a[0])/L]})}
const line=(S,o,dy=0)=>'M'+S.map(p=>f(p[0]+p[2]*o)+','+f(p[1]+p[3]*o+dy)).join(' L');
const band=(S,a,b,dy=0)=>line(S,a,dy)+' L'+S.slice().reverse().map(p=>f(p[0]+p[2]*b)+','+f(p[1]+p[3]*b+dy)).join(' L')+'Z';
/* 彩虹溜滑梯：有兩側護欄和厚度，下面用雲柱撐著 */
function slide(P,w,o={}){const S=curve(P),b=w/7;let g='';
 (o.sup||[]).forEach(t=>{const p=S[Math.floor(t*(S.length-1))],L=rr(80,120);let c='',c2='';for(let i=0;i<5;i++){const y=p[1]+24+i*L/5,r=30-i*2.5;c+=cp(p[0]+rr(-7,7),y,r);c2+=cp(p[0]-6,y-5,r*.72)}g+=`<path d="${c}" fill="#d5c8ee" stroke="none"/><path d="${c2}" fill="#f4eefc" stroke="none"/>`});
 g+=`<path d="${line(S,0,30)}" fill="none" stroke="#5c4a7a" stroke-width="${w+22}" opacity=".12"/>`;
 g+=`<path d="${line(S,0,20)}" fill="none" stroke="${INK}" stroke-width="${w+25}"/><path d="${line(S,0,19)}" fill="none" stroke="#a597d6" stroke-width="${w+20}"/>`;
 g+=`<path d="${line(S,0)}" fill="none" stroke="${INK}" stroke-width="${w+25}"/><path d="${line(S,0)}" fill="none" stroke="#fffaf6" stroke-width="${w+20}"/>`;
 RB7.forEach((c,i)=>g+=`<path d="${band(S,(i-3.5)*b-.6,(i-2.5)*b+.6)}" fill="${c}" stroke="none"/>`);
 g+=`<path d="${band(S,w/2-7,w/2+1)}" fill="#5c3f78" opacity=".16" stroke="none"/><path d="${line(S,-w/2+b*1.5)}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="46 90 20 130" opacity=".7"/>`;
 return g}
/* 染色大桶 */
const vat=(c,who='',empty)=>{const w=66,h=78,dk=mix(c,'#4f3a6e',.22);let st='';for(let i=-2;i<=2;i++)st+=`M${i*24},${-h+18-Math.abs(i)*2} V${2+14-Math.abs(i)*3.4}`;
 return `<ellipse cx="8" cy="8" rx="84" ry="24" fill="#5c4a7a" opacity=".18" stroke="none"/>`+who+`<path d="M${-w},${-h} L${-w+7},0 A${w-7},17 0 0 0 ${w-7},0 L${w},${-h}Z" fill="#e2b184"/><path d="M24,${-h+15} L22,16 A${w-7},17 0 0 0 ${w-7},0 L${w},${-h} Q48,${-h+13} 24,${-h+15}Z" fill="#b98560" stroke="none"/><path d="${st}" stroke-width="1.2" fill="none" opacity=".6"/><path d="M${-w+1.5},${-h+22} A${w-1},19 0 0 0 ${w-1.5},${-h+22} M${-w+5},-20 A${w-5},18 0 0 0 ${w-5},-20" fill="none" stroke="${INK}" stroke-width="9"/><path d="M${-w+1.5},${-h+22} A${w-1},19 0 0 0 ${w-1.5},${-h+22} M${-w+5},-20 A${w-5},18 0 0 0 ${w-5},-20" fill="none" stroke="#f3d58c" stroke-width="5"/><ellipse cx="0" cy="${-h}" rx="${w}" ry="20" fill="#f0c89d"/><ellipse cx="0" cy="${-h+2}" rx="${w-8}" ry="15" fill="${c}"/><path d="M${-w+10},${-h+1} A${w-10},13 0 0 1 ${w-10},${-h+1} A${w-10},8 0 0 0 ${-w+10},${-h+1}Z" fill="${dk}" stroke="none" opacity=".7"/>${empty?"":`<path d="M-20,${-h+6} q10,-5 20,0 q10,5 20,0" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M34,${-h+15} q0,16 5,26 q6,3 6,-4 q0,-12 3,-25Z" fill="${c}" stroke-width="1.6"/><circle cx="16" cy="${-h-6}" r="6" fill="${mix(c,'#ffffff',.45)}" stroke-width="1.5"/><circle cx="28" cy="${-h-17}" r="4" fill="${mix(c,'#ffffff',.45)}" stroke-width="1.4"/>`}`+(who?`<path d="M-31,${-h-20} L-8,${-h+6}" stroke-width="7"/><path d="M-31,${-h-20} L-8,${-h+6}" stroke="#c48f63" stroke-width="3.8"/>`:'')};
/* 水晶稜鏡塔 */
const tower=()=>{let g=`<ellipse cx="14" cy="6" rx="130" ry="30" fill="#5c4a7a" opacity=".17" stroke="none"/>`;
 g+=`<path d="M-84,0 L-58,-208 H58 L84,0 A84,20 0 0 1 -84,0Z" fill="#f7f1ff"/><path d="M26,-208 H58 L84,0 Q62,15 34,18Z" fill="#cdbfe8" stroke="none"/>`;
 for(let i=0;i<4;i++){const y=-44-i*46,k=84-(-y/208)*26;g+=`<path d="M${-k},${y} A${k},13 0 0 0 ${k},${y}" fill="none" stroke-width="1.5" opacity=".5"/>`}
 RB7.forEach((c,i)=>{const x=-42+i*13;g+=`<path d="M${x*.95},-196 L${x*1.3},10" stroke="${c}" stroke-width="6" fill="none"/>`});
 g+=`<path d="M-24,18 V-32 A24,26 0 0 1 24,-32 V18 Q0,22 -24,18Z" fill="#8b6fc0"/><path d="M-15,18 V-30 A15,17 0 0 1 15,-30 V18Z" fill="#ffe9ae"/><circle cx="-36" cy="-112" r="12" fill="#ffe3a3"/><circle cx="34" cy="-150" r="12" fill="#ffe3a3"/>`;
 g+=`<path d="M-80,-208 A80,20 0 0 0 80,-208 V-226 H-80Z" fill="#cdbfe8"/><ellipse cy="-226" rx="80" ry="20" fill="#fffaff"/>`;
 g+=`<path d="M-42,-250 L-50,-352 L0,-436 L50,-352 L42,-250 L0,-222Z" fill="#c9ecf6"/><path d="M0,-222 L42,-250 L50,-352 L0,-436 L14,-346Z" fill="#8fc3e2" stroke="none"/><path d="M-50,-352 L-16,-338 L14,-346 L50,-352 M-16,-338 L0,-222 M-16,-338 L0,-436 L14,-346 L0,-222" fill="none" stroke-width="1.6"/><path d="M-40,-342 L-22,-334 L-10,-262 L-32,-262Z" fill="#fff" opacity=".65" stroke="none"/><path d="M-42,-250 L-50,-352 L0,-436 L50,-352 L42,-250 L0,-222Z" fill="none"/>`;return g};
function beams(x,y,s,L=700){let g='';const X=x+36*s,Y=y-330*s;g+=`<path d="M${x-30*s},${y-335*s} L${x-1240},${Y-470} L${x-1240},${Y-385} L${x-30*s},${y-315*s}Z" fill="url(#sun44)" stroke="none"/><defs><linearGradient id="sun44" x1="0" x2="1" y1="0" y2="0"><stop offset=".25" stop-color="#fff3bf" stop-opacity="0"/><stop offset=".8" stop-color="#fff3bf" stop-opacity=".9"/></linearGradient>`+RB7.map((c,i)=>`<radialGradient id="bm${i}" gradientUnits="userSpaceOnUse" cx="${X}" cy="${Y}" r="${L}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".55" stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')+'</defs>';RB7.forEach((c,i)=>{const A=-.52+i*.075,B=A+.077;g+=`<path d="M${X},${Y} L${f(X+Math.cos(A)*L)},${f(Y+Math.sin(A)*L)} L${f(X+Math.cos(B)*L)},${f(Y+Math.sin(B)*L)}Z" fill="url(#bm${i})" stroke="none"/>`});return g}
/* 雨滴裝瓶線 */
const bottle=(c,k=1)=>`<g transform="scale(${k})"><path d="M-5,-34 V-27 Q-12,-22 -12,-14 V-4 Q-12,0 -8,0 H8 Q12,0 12,-4 V-14 Q12,-22 5,-27 V-34Z" fill="#f2fbff"/><path d="M-11,-13 H11 V-4 Q11,-1 8,-1 H-8 Q-11,-1 -11,-4Z" fill="${c}" stroke="none"/><path d="M4,-22 Q11,-19 11,-13 V-3 H5Z" fill="#5c3f78" opacity=".17" stroke="none"/><rect x="-6" y="-40" width="12" height="7" rx="2" fill="#c48f63"/><path d="M-7,-18 V-7" stroke="#fff" stroke-width="2.5"/></g>`;
const rainM=()=>`<path d="M-46,-62 V0 M46,-62 V0" stroke-width="8"/><path d="M-46,-62 V0 M46,-62 V0" stroke="#f3d58c" stroke-width="4.5"/><path d="M-30,-86 H30 L11,-58 H-11Z" fill="#f3d58c"/><path d="M6,-86 H30 L11,-58 H4Z" fill="#c99a55" stroke="none"/><path d="M-58,-92 A20,20 0 0 1 -52,-130 A28,28 0 0 1 -6,-156 A28,28 0 0 1 44,-138 A23,23 0 0 1 58,-94 A18,18 0 0 1 24,-88 A20,20 0 0 1 -14,-88 A20,20 0 0 1 -58,-92Z" fill="#b9cbe6"/><path d="M-58,-92 Q0,-104 62,-112 A23,23 0 0 1 58,-94 A18,18 0 0 1 24,-88 A20,20 0 0 1 -14,-88 A20,20 0 0 1 -58,-92Z" fill="#8ea6cf" stroke="none"/><path d="M-3,-54 q-6,9 0,12 q6,-3 0,-12Z M8,-50 q-5,8 0,10 q5,-2 0,-10Z" fill="#9ed4ee" stroke-width="1.3"/>`;
const conveyor=(L)=>{const n=Math.floor(L/44);let g=`<path d="M${-L/2},0 V-22 M${-L/4},4 V-22 M0,4 V-22 M${L/4},4 V-22 M${L/2-4},0 V-22" stroke-width="9"/><path d="M${-L/2},0 V-22 M${-L/4},4 V-22 M0,4 V-22 M${L/4},4 V-22 M${L/2-4},0 V-22" stroke="#c48f63" stroke-width="5"/><path d="M${-L/2-10},-26 L${-L/2+12},-48 H${L/2+16} L${L/2-6},-26Z" fill="#8d9cc4"/><path d="M${-L/2-10},-26 H${L/2-6} V-14 H${-L/2-10}Z" fill="#5f6c98"/><path d="M${L/2-6},-26 L${L/2+16},-48 V-36 L${L/2-6},-14Z" fill="#495580"/>`;for(let i=0;i<n*2;i++)g+=`<circle cx="${f(-L/2+i*L/n/2)}" cy="-20" r="3.6" fill="#f3d58c" stroke-width="1.2"/>`;return `<ellipse cx="4" cy="4" rx="${L*.54}" ry="15" fill="#5c4a7a" opacity=".17" stroke="none"/>`+g};
const crate=()=>SH(34,9)+`${[-20,0,20].map((x,i)=>`<g transform="translate(${x},-17)">${bottle(RB7[(i*2+1)%7],.9)}</g>`).join('')}<path d="M34,0 l10,-8 V-30 L34,-22Z" fill="#9a6a45"/><path d="M-34,-23 H34 V0 H-34Z" fill="#d9ab78"/><path d="M-34,-12 H34" stroke-width="1.3"/>`;
/* 曬布場 */
const drying=(n,off=0)=>{const w=54,L=n*w;let g=`<ellipse cx="0" cy="3" rx="${L/2+10}" ry="10" fill="#5c4a7a" opacity=".13" stroke="none"/><path d="M${-L/2-8},2 V-108 M${L/2+8},2 V-108" stroke-width="9"/><path d="M${-L/2-8},2 V-108 M${L/2+8},2 V-108" stroke="#d9ab78" stroke-width="5"/><path d="M${-L/2-8},-103 Q0,-92 ${L/2+8},-103" fill="none"/>`;for(let i=0;i<n;i++){g+=`<g class="cl44" style="animation-delay:-${f(rr(0,2))}s">`;const x=-L/2+4+i*w,c=RB7[(i+off)%7],h=rr(66,80),y=-99+Math.sin((i+.5)/n*3.14)*5.5;g+=`<path d="M${x},${f(y)} H${x+w-8} Q${x+w-1},${f(y+h*.5)} ${x+w-6},${f(y+h)} q-8,-8 -14,0 q-8,8 -14,0 q-8,-7 -15,1 Q${x-6},${f(y+h*.5)} ${x},${f(y)}Z" fill="${c}"/><path d="M${x+w-20},${f(y+1)} Q${x+w-14},${f(y+h*.5)} ${x+w-19},${f(y+h)} l13,0 Q${x+w-1},${f(y+h*.5)} ${x+w-8},${f(y+1)}Z" fill="${mix(c,'#4f3a6e',.2)}" stroke="none"/><path d="M${x+8},${f(y+10)} q-4,24 0,48" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/><path d="M${x+6},${f(y-4)} v9 M${x+w-14},${f(y-4)} v9" stroke-width="3.2"/></g>`}return g};
/* 調色實驗室 */
const lab44=()=>{let g=`<path d="M46,-112 V-190 H74 V-126Z" fill="#cdbfe8"/><ellipse cx="60" cy="-190" rx="15" ry="5" fill="#8b7ab8"/>`;[['#98d3a2',62,-212,17],['#b79be0',78,-238,21],['#ee8a93',62,-272,25]].forEach(([c,x,y,r])=>g+=`<path d="${cp(x,y,r)}${cp(x+r*.8,y+5,r*.7)}" fill="${INK}" stroke="${INK}" stroke-width="3.5"/><path d="${cp(x,y,r)}${cp(x+r*.8,y+5,r*.7)}" fill="${c}" stroke="none"/><path d="${cp(x-r*.2,y-r*.25,r*.55)}" fill="#fff" opacity=".4" stroke="none"/>`);
 g+=L_.house(158,104,'#a9d9c0','A4');
 g+=`<g transform="translate(-112,0)">${SH(34,8)}<path d="M-26,0 L-16,-22 H16 L26,0 M0,-22 V0" fill="none" stroke-width="4"/><path d="M-10,-92 V-72 A34,34 0 1 0 10,-72 V-92Z" fill="#eefaff"/><path d="M-32,-46 Q-16,-52 0,-46 T32,-46 A33,33 0 0 1 -32,-46Z" fill="#b79be0" stroke-width="1.5"/><path d="M-13,-93 H13" stroke-width="5"/><circle cx="-6" cy="-36" r="4" fill="#fff" opacity=".7" stroke="none"/><circle cx="8" cy="-30" r="3" fill="#fff" opacity=".7" stroke="none"/><circle cx="2" cy="-108" r="7" fill="#d9c8f2" stroke-width="1.5"/></g>`;return g};
const pots=()=>SH(36,8)+[-24,0,24].map((x,i)=>{const c=RB7[(i*2+(R()<.5?0:1))%7];return `<path d="M${x-13},-22 L${x-10},0 H${x+10} L${x+13},-22Z" fill="#fffaf2"/><path d="M${x+4},-22 L${x+3},0 H${x+10} L${x+13},-22Z" fill="#cbbfe0" stroke="none"/><ellipse cx="${x}" cy="-22" rx="13" ry="4.5" fill="${c}"/><path d="M${x-9},-20 q1,10 5,9 q3,-2 3,-7Z" fill="${c}" stroke-width="1.2"/>`}).join('');
H.LIB44={seed:n=>{R=H.mulberry32(n)},R:()=>R(),RB7,curve,slide,vat,tower,beams,bottle,rainM,conveyor,crate,drying,lab44,pots};
H.D44={AR44:{"jar44": "<path d=\"M-13,-11 Q-17,-7 -17,0 V12 Q-17,18 -11,18 H11 Q17,18 17,12 V0 Q17,-7 13,-11Z\" fill=\"#eefaff\" /><path d=\"M-12.5,11 A12.5,12.5 0 0 1 12.5,11\" fill=\"none\" stroke=\"#ee6f7c\" stroke-width=\"2.1999999999999997\" stroke-linecap=\"butt\"/><path d=\"M-10.6,11 A10.6,10.6 0 0 1 10.6,11\" fill=\"none\" stroke=\"#f5a45c\" stroke-width=\"2.1999999999999997\" stroke-linecap=\"butt\"/><path d=\"M-8.7,11 A8.7,8.7 0 0 1 8.7,11\" fill=\"none\" stroke=\"#f6d765\" stroke-width=\"2.1999999999999997\" stroke-linecap=\"butt\"/><path d=\"M-6.800000000000001,11 A6.800000000000001,6.800000000000001 0 0 1 6.800000000000001,11\" fill=\"none\" stroke=\"#86cc93\" stroke-width=\"2.1999999999999997\" stroke-linecap=\"butt\"/><path d=\"M-4.9,11 A4.9,4.9 0 0 1 4.9,11\" fill=\"none\" stroke=\"#6cb8e2\" stroke-width=\"2.1999999999999997\" stroke-linecap=\"butt\"/><path d=\"M-3,11 A3,3 0 0 1 3,11\" fill=\"none\" stroke=\"#a78adb\" stroke-width=\"2.1999999999999997\" stroke-linecap=\"butt\"/><path d=\"M-16,11 Q-10,6 -5,10 Q0,6 5,10 Q10,6 16,11 V13 Q16,17 11,17 H-11 Q-16,17 -16,13Z\" fill=\"#fff\" stroke-width=\"1.3\"/><path d=\"M-13,-18 H13 V-11 H-13Z\" fill=\"#d99a55\" /><path d=\"M5,-18 H13 V-11 H5Z\" fill=\"#b3763a\" stroke=\"none\"/><path d=\"M-13,-3 V5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "bru44": "<path d=\"M-3,3 L-4,18 Q0,22 4,18 L3,3Z\" fill=\"#d99a55\" /><circle cx=\"0\" cy=\"16\" r=\"1.4\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-11,-5 H11 V3 Q0,7 -11,3Z\" fill=\"#c3cbd8\" /><path d=\"M4,-5 H11 V3 Q8,4.6 4,5Z\" fill=\"#96a1b5\" stroke=\"none\"/><path d=\"M-11,-5 L-10,-17 L-5,-19 L-2,-17 L2,-20 L5,-17 L10,-18 L11,-5Z\" fill=\"#6cb8e2\" /><path d=\"M4,-5 L5,-17 L10,-18 L11,-5Z\" fill=\"#4a93bf\" stroke=\"none\"/><path d=\"M-6,-15 V-8 M-1,-14 V-8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "rol44": "<path d=\"M13,-15 H18 V1 L4,5\" fill=\"none\" stroke-width=\"5.4\"/><path d=\"M13,-15 H18 V1 L4,5\" fill=\"none\" stroke=\"#a9b4c6\" stroke-width=\"2.4\"/><path d=\"M0,3 L6,6 L1,20 Q-4,21 -5,18Z\" fill=\"#6c7fb8\" /><path d=\"M-17,-21 H-12 V-8 H-17Z\" fill=\"#ee6f7c\" stroke=\"none\"/><path d=\"M-12,-21 H-7 V-8 H-12Z\" fill=\"#f5a45c\" stroke=\"none\"/><path d=\"M-7,-21 H-2 V-8 H-7Z\" fill=\"#f6d765\" stroke=\"none\"/><path d=\"M-2,-21 H3 V-8 H-2Z\" fill=\"#86cc93\" stroke=\"none\"/><path d=\"M3,-21 H8 V-8 H3Z\" fill=\"#6cb8e2\" stroke=\"none\"/><path d=\"M8,-21 H13 V-8 H8Z\" fill=\"#a78adb\" stroke=\"none\"/><path d=\"M-17,-21 H13 Q15,-14.500 13,-8 H-17 Q-19,-14.500 -17,-21Z\" fill=\"none\" /><path d=\"M-17,-11 H13 V-8 H-17Z\" fill=\"#5c3f78\" opacity=\".22\" stroke=\"none\"/>", "pal44": "<path d=\"M-2,-15 Q17,-17 19,-2 Q20,8 11,8 Q5,8 6,13 Q7,18 -2,17 Q-19,15 -19,0 Q-18,-13 -2,-15Z\" fill=\"#e2b27c\" /><path d=\"M19,-2 Q20,8 11,8 Q5,8 6,13 Q7,18 -2,17 Q-13,16 -17,8 Q-6,14 0,10 Q2,2 12,3 Q17,3 19,-2Z\" fill=\"#bd8a55\" stroke=\"none\"/><circle cx=\"-1\" cy=\"4\" r=\"3.6\" fill=\"#f6f1fa\" /><circle cx=\"-11\" cy=\"3\" r=\"3.6\" fill=\"#ee6f7c\" stroke-width=\"1.3\"/><circle cx=\"-10\" cy=\"-6\" r=\"3.6\" fill=\"#f5a45c\" stroke-width=\"1.3\"/><circle cx=\"-2\" cy=\"-9\" r=\"3.6\" fill=\"#f6d765\" stroke-width=\"1.3\"/><circle cx=\"6\" cy=\"-9\" r=\"3.6\" fill=\"#86cc93\" stroke-width=\"1.3\"/><circle cx=\"12\" cy=\"-3\" r=\"3.6\" fill=\"#6cb8e2\" stroke-width=\"1.3\"/>", "dro44": "<g transform=\"rotate(28)\"><path d=\"M-4,-6 V10 L-1,16 H1 L4,10 V-6Z\" fill=\"#eefaff\" /><path d=\"M-4,2 H4 V10 L1,16 H-1 L-4,10Z\" fill=\"#a78adb\" stroke=\"none\"/><path d=\"M-4,-6 V10 L-1,16 H1 L4,10 V-6Z\" fill=\"none\" /><path d=\"M-7,-9 H7 V-5 H-7Z\" fill=\"#f6d765\" /><path d=\"M-5,-9 Q-8,-21 0,-21 Q8,-21 5,-9Z\" fill=\"#ee6f7c\" /><path d=\"M1,-9 Q5,-15 1,-21 Q8,-20 5,-9Z\" fill=\"#c54f5d\" stroke=\"none\"/></g><path d=\"M-10,14 q-4,6 0,8 q4,-2 0,-8Z\" fill=\"#a78adb\" stroke-width=\"1.4\"/>", "boo44": "<path d=\"M-15,-17 H-4 V3 Q3,3 3,10 V13 H-15Z\" fill=\"#6cb8e2\" /><path d=\"M-16,12 H4 V16 H-16Z\" fill=\"#fffaf2\" /><circle cx=\"-10\" cy=\"-9\" r=\"2\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"-8\" cy=\"1\" r=\"2\" fill=\"#fff\" stroke=\"none\"/><path d=\"M-3,-14 H9 V6 Q20,6 20,13 V15 H-3Z\" fill=\"#86cc93\" /><path d=\"M5,-14 H9 V6 Q20,6 20,13 V15 H15 Q15,9 5,9Z\" fill=\"#5da36c\" stroke=\"none\"/><path d=\"M-4,14 H21 V19 H-4Z\" fill=\"#fffaf2\" /><circle cx=\"1\" cy=\"-5\" r=\"2\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"4\" cy=\"3\" r=\"2\" fill=\"#fff\" stroke=\"none\"/>", "pri44": "<path d=\"M0,-17 L17,13 H-17Z\" fill=\"#dff4fb\" /><path d=\"M0,-17 L17,13 H4Z\" fill=\"#a9d5ea\" stroke=\"none\"/><path d=\"M0,-17 L4,13\" fill=\"none\" stroke-width=\"1.300\"/><path d=\"M-21,3 L-7,-2\" fill=\"none\" stroke=\"#f6d765\" stroke-width=\"3\"/><path d=\"M7,-3 L22,-4\" fill=\"none\" stroke=\"#ee6f7c\" stroke-width=\"2.600\"/><path d=\"M7,-1.4 L22,-0.6000000000000001\" fill=\"none\" stroke=\"#f5a45c\" stroke-width=\"2.600\"/><path d=\"M7,0.20000000000000018 L22,2.8\" fill=\"none\" stroke=\"#f6d765\" stroke-width=\"2.600\"/><path d=\"M7,1.8000000000000007 L22,6.199999999999999\" fill=\"none\" stroke=\"#86cc93\" stroke-width=\"2.600\"/><path d=\"M7,3.4000000000000004 L22,9.6\" fill=\"none\" stroke=\"#6cb8e2\" stroke-width=\"2.600\"/><path d=\"M-6,-2 L-10,6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "lol44": "<path d=\"M0,6 V21\" fill=\"none\" stroke-width=\"5.4\"/><path d=\"M0,6 V21\" fill=\"none\" stroke=\"#fffaf2\" stroke-width=\"2.4\"/><path d=\"M-15,8 V-3 A15,15 0 0 1 15,-3 V8 H7 V-2 A7,7 0 0 0 -7,-2 V8Z\" fill=\"#ee6f7c\" /><path d=\"M-12,7 V-3 A12,12 0 0 1 12,-3 V7\" fill=\"none\" stroke=\"#f6d765\" stroke-width=\"2.800\"/><path d=\"M-9.200,7 V-2.500 A9.200,9.200 0 0 1 9.200,-2.500 V7\" fill=\"none\" stroke=\"#6cb8e2\" stroke-width=\"2.800\"/><path d=\"M-17,9 a4,4 0 0 1 3,-6 a5,5 0 0 1 9,2 a3,3 0 0 1 -1,5 H-15Z M5,9 a4,4 0 0 1 3,-6 a5,5 0 0 1 9,2 a3,3 0 0 1 -1,5 H7Z\" fill=\"#fff\" stroke-width=\"1.500\"/>", "cak44": "<path d=\"M-18,-6 L12,-15 L18,-7 V13 L-18,16Z\" fill=\"#fffaf2\" /><path d=\"M-18,-3 L18,-4.5 V-2 L-18,-0.4Z\" fill=\"#ee6f7c\" stroke=\"none\"/><path d=\"M-18,0.7999999999999998 L18,-0.8999999999999999 V1.6 L-18,3.4Z\" fill=\"#f5a45c\" stroke=\"none\"/><path d=\"M-18,4.6 L18,2.7 V5.2 L-18,7.199999999999999Z\" fill=\"#f6d765\" stroke=\"none\"/><path d=\"M-18,8.399999999999999 L18,6.300000000000001 V8.8 L-18,10.999999999999998Z\" fill=\"#86cc93\" stroke=\"none\"/><path d=\"M-18,12.2 L18,9.9 V12.4 L-18,14.799999999999999Z\" fill=\"#6cb8e2\" stroke=\"none\"/><path d=\"M-18,-6 L18,-7 V13 L-18,16Z\" fill=\"none\" /><path d=\"M-18,-6 L12,-15 L18,-7Z\" fill=\"#fffaf2\" /><path d=\"M-18,-6 q3,6 6,0 q3,6 6,0 q3,6 6,0 q3,6 6,0 q3,5 6,0 q3,5 6,-1\" fill=\"#fffaf2\" stroke-width=\"1.500\"/><circle cx=\"4\" cy=\"-13\" r=\"3.6\" fill=\"#ee6f7c\" />", "spr44": "<g transform=\"translate(-13.0,8.0) rotate(-90)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#ee6f7c\" stroke-width=\"2.700\"/></g><g transform=\"translate(-12.0,2.3) rotate(-68)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#f5a45c\" stroke-width=\"2.700\"/></g><g transform=\"translate(-9.2,-2.6) rotate(-45)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#f6d765\" stroke-width=\"2.700\"/></g><g transform=\"translate(-5.0,-5.9) rotate(-23)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#86cc93\" stroke-width=\"2.700\"/></g><g transform=\"translate(0.0,-7.0) rotate(0)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#6cb8e2\" stroke-width=\"2.700\"/></g><g transform=\"translate(5.0,-5.9) rotate(23)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#a78adb\" stroke-width=\"2.700\"/></g><g transform=\"translate(9.2,-2.6) rotate(45)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#ee6f7c\" stroke-width=\"2.700\"/></g><g transform=\"translate(12.0,2.3) rotate(68)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#f5a45c\" stroke-width=\"2.700\"/></g><g transform=\"translate(13.0,8.0) rotate(90)\"><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke-width=\"5\"/><ellipse rx=\"3.200\" ry=\"8\" fill=\"none\" stroke=\"#f6d765\" stroke-width=\"2.700\"/></g>"},DE44:{"djar44": "<path d=\"M-14,-10 Q-18,-6 -18,1 V12 Q-18,18 -12,18 H12 Q18,18 18,12 V1 Q18,-6 14,-10Z\" fill=\"#eefaff\" /><circle cx=\"-10\" cy=\"12\" r=\"4.4\" fill=\"#ee6f7c\" stroke-width=\"1.3\"/><circle cx=\"-1\" cy=\"13\" r=\"4.4\" fill=\"#f6d765\" stroke-width=\"1.3\"/><circle cx=\"9\" cy=\"12\" r=\"4.4\" fill=\"#6cb8e2\" stroke-width=\"1.3\"/><circle cx=\"-6\" cy=\"5\" r=\"4.4\" fill=\"#86cc93\" stroke-width=\"1.3\"/><circle cx=\"4\" cy=\"5\" r=\"4.4\" fill=\"#f5a45c\" stroke-width=\"1.3\"/><circle cx=\"12\" cy=\"4\" r=\"4.4\" fill=\"#a78adb\" stroke-width=\"1.3\"/><circle cx=\"-12\" cy=\"3\" r=\"4.4\" fill=\"#6cb8e2\" stroke-width=\"1.3\"/><path d=\"M-14,-11 Q-13,-17 0,-17 Q13,-17 14,-11Z\" fill=\"#e58aa0\" /><circle cx=\"0\" cy=\"-19\" r=\"2.6\" fill=\"#e58aa0\" />", "dbru44": "<path d=\"M-2,0 L-3,19 Q0,22 3,19 L2,0Z\" fill=\"#f6d765\" /><path d=\"M-6,-6 H6 L4,2 H-4Z\" fill=\"#c3cbd8\" /><path d=\"M-6,-6 Q-11,-13 0,-22 Q11,-13 6,-6Z\" fill=\"#ee6f7c\" /><path d=\"M2,-6 Q6,-13 0,-22 Q11,-13 6,-6Z\" fill=\"#c54f5d\" stroke=\"none\"/><path d=\"M-4,-9 q-1,-4 2,-7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "drol44": "<path d=\"M15,-13 H19 V0 H0 V6\" fill=\"none\" stroke-width=\"5.4\"/><path d=\"M15,-13 H19 V0 H0 V6\" fill=\"none\" stroke=\"#a9b4c6\" stroke-width=\"2.4\"/><path d=\"M-3,5 H3 L4,19 Q0,22 -4,19Z\" fill=\"#ee6f7c\" /><path d=\"M-15,-20 H13 Q16,-20 16,-13 Q16,-6 13,-6 H-15 Q-18,-6 -18,-13 Q-18,-20 -15,-20Z\" fill=\"#86cc93\" /><path d=\"M-15,-10 H15.500 Q15,-6 13,-6 H-15 Q-17,-6 -17.500,-10Z\" fill=\"#5da36c\" stroke=\"none\"/><path d=\"M-12,-16.500 H4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "dpal44": "<circle cx=\"0\" cy=\"1\" r=\"16.5\" fill=\"#e2b27c\" /><path d=\"M15,-6 A16.500,16.500 0 0 1 -14,10 Q8,14 15,-6Z\" fill=\"#bd8a55\" stroke=\"none\"/><circle cx=\"-7\" cy=\"-5\" r=\"2.8\" fill=\"#ee6f7c\" stroke-width=\"1.2\"/><circle cx=\"3\" cy=\"-8\" r=\"2.8\" fill=\"#f6d765\" stroke-width=\"1.2\"/><circle cx=\"8\" cy=\"1\" r=\"2.8\" fill=\"#86cc93\" stroke-width=\"1.2\"/><circle cx=\"-3\" cy=\"4\" r=\"2.8\" fill=\"#6cb8e2\" stroke-width=\"1.2\"/><circle cx=\"4\" cy=\"10\" r=\"2.8\" fill=\"#f5a45c\" stroke-width=\"1.2\"/><circle cx=\"-10\" cy=\"6\" r=\"2.8\" fill=\"#a78adb\" stroke-width=\"1.2\"/>", "ddro44": "<path d=\"M-9,2 Q-9,-2 -5,-2 H5 Q9,-2 9,2 V15 Q9,19 5,19 H-5 Q-9,19 -9,15Z\" fill=\"#6cb8e2\" /><path d=\"M3,-2 H5 Q9,-2 9,2 V15 Q9,19 5,19 H3Z\" fill=\"#4a93bf\" stroke=\"none\"/><path d=\"M-6,5 H6 V13 H-6Z\" fill=\"#fffaf2\" stroke-width=\"1.3\"/><path d=\"M-6,-8 H6 V-2 H-6Z\" fill=\"#3f4a63\" /><path d=\"M-4,-8 Q-6,-20 0,-20 Q6,-20 4,-8Z\" fill=\"#5d6a88\" /><path d=\"M0,7 q-3,4 0,5 q3,-1 0,-5Z\" fill=\"#6cb8e2\" stroke=\"none\"/>", "dboo44": "<path d=\"M-8,-18 H5 V0 Q17,2 17,10 Q17,17 9,17 Q-2,17 -8,8Z\" fill=\"#ee6f7c\" /><path d=\"M5,0 Q17,2 17,10 Q17,17 9,17 Q3,17 -2,14 Q10,12 5,0Z\" fill=\"#c54f5d\" stroke=\"none\"/><path d=\"M-10,-20 H7 V-12 H-10Z\" fill=\"#fffaf2\" /><path d=\"M-8,-3 H5 M-8,3 H6\" fill=\"none\" stroke=\"#fffaf2\" stroke-width=\"2.6\"/>", "dlol44": "<path d=\"M0,8 V21\" fill=\"none\" stroke-width=\"5.4\"/><path d=\"M0,8 V21\" fill=\"none\" stroke=\"#fffaf2\" stroke-width=\"2.4\"/><circle cx=\"0\" cy=\"-5\" r=\"14\" fill=\"#fffaf2\" /><path d=\"M0,-5 Q6.9,-10.8 13.2,-5.0 A13.2,13.2 0 0 1 6.6,6.4 Q8.5,-1.9 0,-5Z\" fill=\"#ee6f7c\" stroke=\"none\"/><path d=\"M0,-5 Q8.5,-1.9 6.6,6.4 A13.2,13.2 0 0 1 -6.6,6.4 Q1.6,3.9 0,-5Z\" fill=\"#f5a45c\" stroke=\"none\"/><path d=\"M0,-5 Q1.6,3.9 -6.6,6.4 A13.2,13.2 0 0 1 -13.2,-5.0 Q-6.9,0.8 0,-5Z\" fill=\"#f6d765\" stroke=\"none\"/><path d=\"M0,-5 Q-6.9,0.8 -13.2,-5.0 A13.2,13.2 0 0 1 -6.6,-16.4 Q-8.5,-8.1 0,-5Z\" fill=\"#86cc93\" stroke=\"none\"/><path d=\"M0,-5 Q-8.5,-8.1 -6.6,-16.4 A13.2,13.2 0 0 1 6.6,-16.4 Q-1.6,-13.9 0,-5Z\" fill=\"#6cb8e2\" stroke=\"none\"/><path d=\"M0,-5 Q-1.6,-13.9 6.6,-16.4 A13.2,13.2 0 0 1 13.2,-5.0 Q6.9,-10.8 0,-5Z\" fill=\"#a78adb\" stroke=\"none\"/><circle cx=\"0\" cy=\"-5\" r=\"14\" fill=\"none\" /><path d=\"M-8,-12 q3,-4 7,-4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>", "dcak44": "<path d=\"M-15,-9 V13 Q0,20 15,13 V-9Z\" fill=\"#fffaf2\" /><path d=\"M-15,-6 Q0,1 15,-6 V-3 Q0,4 -15,-3Z\" fill=\"#ee6f7c\" stroke=\"none\"/><path d=\"M-15,-2.6 Q0,4.4 15,-2.6 V0.3999999999999999 Q0,7.4 -15,0.3999999999999999Z\" fill=\"#f5a45c\" stroke=\"none\"/><path d=\"M-15,0.7999999999999998 Q0,7.8 15,0.7999999999999998 V3.8 Q0,10.8 -15,3.8Z\" fill=\"#f6d765\" stroke=\"none\"/><path d=\"M-15,4.199999999999999 Q0,11.2 15,4.199999999999999 V7.199999999999999 Q0,14.2 -15,7.199999999999999Z\" fill=\"#86cc93\" stroke=\"none\"/><path d=\"M-15,7.6 Q0,14.6 15,7.6 V10.6 Q0,17.6 -15,10.6Z\" fill=\"#6cb8e2\" stroke=\"none\"/><path d=\"M-15,11 Q0,18 15,11 V14 Q0,21 -15,14Z\" fill=\"#a78adb\" stroke=\"none\"/><path d=\"M-15,-9 V13 Q0,20 15,13 V-9\" fill=\"none\" /><ellipse cx=\"0\" cy=\"-9\" rx=\"15\" ry=\"5.500\" fill=\"#fffaf2\"/><path d=\"M-7,-9 a4,4 0 0 1 3,-6 a5,5 0 0 1 9,1 a3,3 0 0 1 1,5Z\" fill=\"#fff\" stroke-width=\"1.500\"/><circle cx=\"1\" cy=\"-17\" r=\"2.6\" fill=\"#ee6f7c\" stroke-width=\"1.500\"/>", "dspr44": "<circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"#d99a55\" /><path d=\"M-14,-3 Q-14,-15 0,-15 Q14,-15 14,-3 Q15,6 9,4 Q6,10 1,7 Q-5,12 -8,5 Q-15,6 -14,-3Z\" fill=\"#f4a9c0\" /><circle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#f6f1fa\" /><path d=\"M-10.5,-5 l3,1.500\" fill=\"none\" stroke=\"#f6d765\" stroke-width=\"2.400\"/><path d=\"M-5.5,-11 l3,1.500\" fill=\"none\" stroke=\"#6cb8e2\" stroke-width=\"2.400\"/><path d=\"M3.5,-10 l3,1.500\" fill=\"none\" stroke=\"#86cc93\" stroke-width=\"2.400\"/><path d=\"M8.5,-4 l3,1.500\" fill=\"none\" stroke=\"#a78adb\" stroke-width=\"2.400\"/><path d=\"M5.5,3 l3,1.500\" fill=\"none\" stroke=\"#f6d765\" stroke-width=\"2.400\"/><path d=\"M-9.5,2 l3,1.500\" fill=\"none\" stroke=\"#86cc93\" stroke-width=\"2.400\"/>", "dumb44": "<path d=\"M0,-2 Q2,10 -2,21\" fill=\"none\" stroke-width=\"5.6\"/><path d=\"M0,-2 Q2,10 -2,21\" fill=\"none\" stroke=\"#5da36c\" stroke-width=\"2.6\"/><path d=\"M-18,-3 Q-17,-17 0,-17 Q17,-17 18,-3 Q12,1 6,-2 Q0,3 -6,-2 Q-12,1 -18,-3Z\" fill=\"#86cc93\" /><path d=\"M0,-16 V-3 M0,-14 Q-8,-11 -11,-3 M0,-14 Q8,-11 11,-3\" fill=\"none\" stroke=\"#5da36c\" stroke-width=\"1.600\"/><circle cx=\"-6\" cy=\"-10\" r=\"2\" fill=\"#dff4fb\" stroke-width=\"1\"/>", "dpri44": "<path d=\"M-10,-13 H10 L18,-3 L0,17 L-18,-3Z\" fill=\"#bfe6f5\" /><path d=\"M10,-13 L18,-3 L0,17 L6,-3Z\" fill=\"#7fbedc\" stroke=\"none\"/><path d=\"M-10,-13 H10 L18,-3 L0,17 L-18,-3Z M-18,-3 H18 M-10,-13 L-6,-3 L0,17 L6,-3 L10,-13 M-6,-3 L0,-13 L6,-3\" fill=\"none\" stroke-width=\"1.5\"/><path d=\"M-10,-13 H10 L18,-3 L0,17 L-18,-3Z\" fill=\"none\" />"},JARB:"<path d=\"M-6,-12 V-6 Q-17,-1 -17,7 Q-17,18 0,18 Q17,18 17,7 Q17,-1 6,-6 V-12Z\" fill=\"#eefaff\" /><path d=\"M-10,-2 H10 V1.3 H-10Z\" fill=\"#ee6f7c\" stroke=\"none\"/><path d=\"M-14,1.1 H14 V4.4 H-14Z\" fill=\"#f5a45c\" stroke=\"none\"/><path d=\"M-15.6,4.2 H15.6 V7.5 H-15.6Z\" fill=\"#f6d765\" stroke=\"none\"/><path d=\"M-15.8,7.300000000000001 H15.8 V10.600000000000001 H-15.8Z\" fill=\"#86cc93\" stroke=\"none\"/><path d=\"M-15,10.4 H15 V13.700000000000001 H-15Z\" fill=\"#6cb8e2\" stroke=\"none\"/><path d=\"M-12,13.5 H12 V16.8 H-12Z\" fill=\"#a78adb\" stroke=\"none\"/><path d=\"M-6,-12 V-6 Q-17,-1 -17,7 Q-17,18 0,18 Q17,18 17,7 Q17,-1 6,-6 V-12Z\" fill=\"none\" /><path d=\"M-5,-19 H5 L6,-12 H-6Z\" fill=\"#d99a55\" /><path d=\"M-12,5 V9\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/>"};
})();
(function(){
const H=window.TH;if(!H||!H.LIB43||!H.CH43)return;
const N=44;
const {T,f,r,sr,pk,ri,OL,act,pickView,walkPose,add,mark,canPlace,scatter,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,FOGFN,HERE,tone,toast,typeOf,HATS}=H;
if(!LEVELS[N])return;
const L_=H.LIB43,Q_=H.LIB44,{AR44,DE44,JARB}=H.D44,{CLD,VIS,PP,at}=H.CH43,HT=H.HATS43,{cp,mix}=L_,RB=Q_.RB7;

/* ================= 1. 場景範圍（場景內座標，實際 x 加 450） ================= */
const X0=450,X1=2510,Y1=2640;
const X=x=>x+X0,sx=x=>x*1.1444,sy=y=>y*1.1;
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[X(1290),760]};
H.TARGET[N]=310;
H.SKYC[N]='#cfe9e6';H.SKYY[N]=330;H.EDGEM[N]='';H.EDGED[N]='';H.EDGEDECO[N]=[];H.FRINGE[N]=[];H.DENS[N]=1;
const grow=(P,k)=>{const q=P.map(p=>[sx(p[0]),sy(p[1])]),cx=q.reduce((a,p)=>a+p[0],0)/q.length,cy=q.reduce((a,p)=>a+p[1],0)/q.length;return q.map(p=>[Math.max(28,Math.min(2032,cx+(p[0]-cx)*k)),cy+(p[1]-cy)*k])};
const el=(x,y,rx,ry)=>Array.from({length:8},(_,i)=>{const a=i/8*6.283;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry]});
const ISL={
 e2:{P:el(300,640,156,86),h:58,c:'#fce2ea',sty:'D',o:{step:52}},
 n:{P:grow([[640,540],[920,430],[1300,420],[1540,560],[1520,770],[1240,880],[900,880],[660,750]],1.07),h:110,c:'#ebe3f7',sty:'E',o:{}},
 la:{P:grow([[60,900],[290,790],[560,850],[640,1010],[560,1170],[280,1220],[70,1110]],1.1),h:92,c:'#dcf1f1',sty:'B',o:{}},
 va:{P:grow([[1000,1010],[1300,930],[1640,960],[1770,1150],[1710,1380],[1380,1450],[1070,1390],[950,1200]],1.06),h:102,c:'#fff7ea',sty:'B',o:{}},
 dr:{P:grow([[50,1420],[320,1310],[640,1350],[790,1510],[700,1710],[380,1770],[70,1690]],1.08),h:96,c:'#fce2ea',sty:'E',o:{}},
 fl:{P:grow([[1030,1690],[1340,1570],[1650,1610],[1780,1800],[1700,2030],[1380,2110],[1070,2000]],1.09),h:94,c:'#d9f0e4',sty:'D',o:{}},
 bo:{P:grow([[70,1990],[380,1870],[800,1890],[1090,2040],[1050,2240],[700,2320],[280,2310],[60,2190]],1.07),h:92,c:'#e0edfa',sty:'B',o:{}},
 ex:{P:el(1680,2465,222,102),h:60,c:'#fbf5dc',sty:'D',o:{step:52}}};
const SM={};for(const k in ISL)SM[k]=L_.smooth(ISL[k].P);
const inIsl=(x,y,m=16)=>{for(const k in SM){const S=SM[k];if(L_.inside(S,x-m,y)&&L_.inside(S,x+m,y)&&L_.inside(S,x,y+m*.6)&&L_.inside(S,x,y-m*.6))return k}return null};
/* 彩虹大滑梯的路線 */
const SLP=[[1060,765],[820,960],[770,1150],[930,1330],[960,1520],[860,1680],[850,1800],[800,1960]].map(p=>[sx(p[0]),sy(p[1])]),SLW=108,SLC=Q_.curve(SLP);
const nearSl=(x,y,m)=>{for(let i=0;i<SLC.length;i+=3){const dx=SLC[i][0]-x,dy=SLC[i][1]-y;if(dx*dx+dy*dy<m*m)return true}return false};
const blockedL=(x,y)=>!inIsl(x,y)||nearSl(x,y-22,SLW/2+42);
const blocked=(gx,y)=>blockedL(gx-X0,y);
WATERFN[N]=blocked;
H.FRINGEX[N]=[[-600,0,4000,4000]];
FOGFN[N]=a=>FOGFN[43](a).split('#eef4fb').join('#e0f1f0').split('#fbe3da').join('#d2ebe7');

/* ================= 2. 工坊職人：新服裝外面加圍裙（使用者選 A 彩點白圍裙、B 背帶工作服、C 七色圍裙＋頭巾混用） ================= */
const AP={A:'M-4,-15.5 H7 L9,-4.5 Q1,-2.5 -6,-4.5Z',S:'M0,-15.5 H6.5 L8,-4.5 H0Z'};
const apn=(k,v)=>{if(v==='bq'||v==='back')return `<path d="M-7.5,-10.5 Q0,-9 7.5,-10.5" fill="none" stroke="${k==='B'?'#6f8fbf':k==='C'?'#7dbb86':'#fffaf2'}" stroke-width="2.2"/>`;
 const side=v==='side',d=side?AP.S:AP.A,cx=v==='front'?-1.5:0,c=k==='B'?'#7f9fce':k==='C'?'#a5d8b4':'#fffaf2';
 let g=`<path d="${d}" fill="${c}" stroke-width="1.3"/>`;
 if(k==='A')g+=(side?[[3,-12,0],[5,-8.5,4],[2.5,-7,2]]:[[-1.5,-8,0],[3.5,-12.5,4],[5.5,-7.5,2],[-.5,-13,3]]).map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="1.3" fill="${RB[q[2]]}" stroke="none"/>`).join('');
 if(k==='B')g+=side?`<circle cx="4.5" cy="-13" r="1.1" fill="#f6dc84" stroke-width=".8"/>`:`<circle cx="-2" cy="-13.5" r="1.1" fill="#f6dc84" stroke-width=".8"/><circle cx="5" cy="-13.5" r="1.1" fill="#f6dc84" stroke-width=".8"/>`;
 if(k==='C')g+=(side?[1.5,3.2,4.9,6.4]:[-3.6,-1.4,.8,3,5.2,7]).map((x,i)=>`<path d="M${x},-7.5 V-5" stroke="${RB[side?i*2:i]}" stroke-width="2.1" fill="none"/>`).join('');
 return `<g transform="translate(${cx},0)">${g}</g>`};
const WK=(v,o={})=>{const {ap,extra,...q}=o;return {...CLD(q),extra:apn(ap||pk(['A','B','C']),v)+(extra||'')}};
const PW=(x,y,d,v,pose,o={},an)=>act(x,y,d,{view:v,pose,mood:2,...WK(v,o)},an);
OUTFITS[N]=o=>{if(o.top||o.plain)return o;const x=r();return x<.5?{...o,...WK(o.view||'side',{extra:o.extra})}:x<.78?{...o,...CLD()}:{...o,...VIS()}};
/* 故事角色（使用者定案：報紙帽學徒、護目鏡大叔、七色爆炸頭博士） */
const HATN=(()=>{if(H.HATS44)return H.HATS44;const P_=fn=>HATS.push(fn)-1,B=HATS[HT.one['#fbdcc0']['1']],G=HATS[HT.one['#c98a5e']['1']],D=HATS[HT.one['#e8b48a']['5']],dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="1.6" fill="${c}" stroke="none"/>`;
 const paper=v=>{const s=v==='side',bk=v==='back'||v==='bq',o=v==='fq'?1:0;return B(v)+`<g transform="translate(${o},0) rotate(${bk?4:-4} 0 -44)"><path d="${s?'M-12,-43 L12,-43 L8,-51 L1,-59 L-8,-52Z':'M-14,-42.5 L14,-42.5 L10.5,-51 L0,-60 L-10.5,-51Z'}" fill="#fffaf2"/><path d="${s?'M-12,-43 L12,-43 L10.5,-47 L-10.5,-47Z':'M-14,-42.5 L14,-42.5 L12.5,-46.5 L-12.5,-46.5Z'}" fill="#dcd4ea"/>${dot(-3,-51,RB[0])+dot(3,-53.5,RB[4])+dot(6,-49.5,RB[2])}</g>`};
 const gog=v=>{const bk=v==='back'||v==='bq',x=v==='side'?[8]:v==='fq'?[-2,8]:[-5,5],y=-46.5;return G(v)+`<path d="M-14,${y+1} Q0,${y-3} 14,${y+1}" fill="none" stroke="#8a5a3c" stroke-width="3"/>`+(bk?'':x.map(q=>`<circle cx="${q}" cy="${y-1}" r="4.2" fill="#e6b84f" stroke-width="1.3"/><circle cx="${q}" cy="${y-1}" r="2.5" fill="#aedbee" stroke-width=".9"/>`).join(''))};
 const seven=v=>D(v)+[[-11,-44,0],[-7,-49.5,1],[-1,-52.5,2],[5.5,-51.5,3],[10.5,-47,4],[12.5,-41,6]].map(q=>`<circle cx="${q[0]-(v==='side'?2.5:0)}" cy="${q[1]}" r="4.1" fill="${RB[q[2]]}" stroke-width="1.3"/>`).join('');
 return H.HATS44={paper:P_(paper),gog:P_(gog),seven:P_(seven)}})();
const base={bottom:'pants',hair:'#fffdfb',hs:0,plain:true};
const apO={...base,top:{sky:'F'},skin:'#fbdcc0',shirt:'#a8dcc8',pants:'#8f86bd',hat:HATN.paper};
const boO={...base,top:{sky:'A'},skin:'#c98a5e',shirt:'#a9c9e8',pants:'#6f6a7a',hat:HATN.gog};
const drO={...base,top:{sky:'B'},skin:'#e8b48a',shirt:'#fffaf2',pants:'#8f86bd',hat:HATN.seven};
const tool=(v,s,dx=0,dy=0,k=.6,rot=0)=>at(v,`<g transform="translate(${dx},${dy}) rotate(${rot}) scale(${k})">${s}</g>`);
/* 手上的大刷子（刷毛是綠的，和要找的藍色油漆刷不同）、漏斗 */
const wetBrush=`<path d="M-3,3 L-4,18 Q0,22 4,18 L3,3Z" fill="#8a6fc0"/><path d="M-12,-6 H12 V3 Q0,7 -12,3Z" fill="#f3d58c"/><path d="M-12,-6 L-11,-18 L-6,-20 L-2,-18 L2,-21 L6,-18 L11,-19 L12,-6Z" fill="#98d3a2"/>`;
const funnel=`<path d="M-15,-11 H15 L5,4 V13 H-5 V4Z" fill="#f3d58c"/><path d="M6,-11 H15 L5,4 V13 H1 V4Z" fill="#c99a55" stroke="none"/>`;
const appr=(o={})=>PP(0,0,1,'side','hold',{...apO,...o},{mood:o.mood??1,extra:apn('A','side')+tool('side',wetBrush,9,-3,.62,58)},'nod');
/* 小雲：吸了半肚子藍色／恢復粉紅色 */
const BD='M-26,-14 A10,10 0 0 1 -24,-31 A10.5,10.5 0 0 1 -11,-43 A12.5,12.5 0 0 1 12,-43 A10.5,10.5 0 0 1 24,-31 A10,10 0 0 1 26,-14 A9,9 0 0 1 10,-9 A10,10 0 0 1 -10,-9 A9,9 0 0 1 -26,-14Z';
const starP=(x,y,R)=>`<path d="M${[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*.45:R;return f(x+Math.cos(a)*q)+','+f(y+Math.sin(a)*q)}).join(' L')}Z" fill="#f6d27a" stroke-width="1.4"/>`;
const eyes=`<g stroke="none"><circle cx="-7" cy="-25" r="2.4" fill="${OL}"/><circle cx="8" cy="-25" r="2.4" fill="${OL}"/><circle cx="-6.2" cy="-25.8" r=".8" fill="#fff"/><circle cx="8.8" cy="-25.8" r=".8" fill="#fff"/></g>`;
const babyBlue=()=>`<g class="bb44"><path d="${BD}" fill="#fdeaf1"/><path d="M-25.5,-21 Q-20,-25 -14,-21 T-2,-21 T10,-21 T25.5,-21 A10,10 0 0 1 26,-14 A9,9 0 0 1 10,-9 A10,10 0 0 1 -10,-9 A9,9 0 0 1 -26,-14 Q-27.5,-18 -25.5,-21Z" fill="#7fc0e8" stroke="none"/><path d="M-25,-13 Q0,-7 26,-15 A9,9 0 0 1 10,-9 A10,10 0 0 1 -10,-9 A9,9 0 0 1 -25,-13Z" fill="#5fa8d6" stroke="none"/><circle cx="-16" cy="-15" r="1.8" fill="#d3ecfa" stroke="none"/><circle cx="17" cy="-17" r="2.2" fill="#d3ecfa" stroke="none"/><path d="${BD}" fill="none"/>${eyes}<path d="M-3,-17.5 q3.5,-3 7,0" fill="none" stroke="#fff" stroke-width="1.9"/>${starP(20,-42,8)}<g class="hc44"><circle cx="34" cy="-24" r="4.5" fill="#a9d9f3" stroke-width="1.4"/><circle cx="40" cy="-36" r="3" fill="#a9d9f3" stroke-width="1.2"/></g></g>`;
const babyPink=()=>`<g class="bb44"><path d="${BD}" fill="#fdeaf1"/><path d="M-26,-14 A9,9 0 0 0 -10,-9 A10,10 0 0 0 10,-9 A9,9 0 0 0 26,-14 A10,10 0 0 0 28,-24 Q16,-12 -26,-14Z" fill="#eec3d5" stroke="none"/>${eyes}<g stroke="none" fill="#f4a0b4"><ellipse cx="-14" cy="-20" rx="4" ry="2.5"/><ellipse cx="15" cy="-20" rx="4" ry="2.5"/></g><path d="M-3,-20 q3.5,5 7,0" fill="none" stroke-width="1.7"/>${starP(20,-41,8)}<path d="M-15,-3 v4 M0,0 v4 M14,-3 v4" fill="none" stroke="#8fc6ea" stroke-width="2.4"/>${starP(-9,4,3)}${starP(8,5,2.6)}</g>`;
H.CH44={apO,boO,drO,appr,babyBlue,babyPink,apn,wetBrush};

/* ================= 3. 物件與干擾物（使用者 12-23 定案） ================= */
for(const k in AR44)if(!ART[k])ART[k]=AR44[k];
DE44.dwhl44=DECOY.dpil43||'';
Object.assign(DECOY,DE44);
const OLD={umbrella:{id:'umbrella',name:'綠雨傘',short:'雨傘',r:16,rot:35},pil43:{id:'pil43',name:'雲朵抱枕',short:'抱枕',r:17,rot:8}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const nW='nW44',nE='nE44',la='la44',vW='vW44',vE='vE44',dr='dr44',fW='fW44',fE='fE44',bW='bW44',bE='bE44',wS='wS44',eS='eS44';
/* regions：前 2 個露一角、第 3 個拿在手上、第 4 個融色（彩虹罐、彈簧、棒棒糖、抱枕的第 4 個會移動） */
LEVELS[N].types=[
 {id:'jar44',name:'彩虹罐',short:'彩虹罐',r:16,rot:8,regions:[nE,bE,vW,bW]},
 {id:'bru44',name:'油漆刷',short:'油漆刷',r:16,rot:16,regions:[eS,dr,nW,la]},
 {id:'rol44',name:'滾筒刷',short:'滾筒刷',r:17,rot:12,regions:[wS,vE,fW,bE]},
 {id:'pal44',name:'調色盤',short:'調色盤',r:17,rot:12,regions:[la,vE,bE,fE]},
 {id:'dro44',name:'顏料滴管',short:'滴管',r:16,rot:12,regions:[fW,wS,la,vW]},
 {id:'boo44',name:'彩色雨靴',short:'雨靴',r:17,rot:8,regions:[bE,vW,eS,dr]},
 {id:'pri44',name:'三角稜鏡',short:'稜鏡',r:17,rot:8,regions:[nW,eS,dr,nE]},
 {id:'lol44',name:'彩虹棒棒糖',short:'棒棒糖',r:16,rot:10,regions:[fE,la,wS,nW]},
 {id:'cak44',name:'彩虹千層蛋糕',short:'千層蛋糕',r:17,rot:6,regions:[wS,fW,eS,vE]},
 {id:'spr44',name:'彩虹彈簧',short:'彈簧',r:17,rot:8,regions:[vE,bW,nE,dr]},
 old('umbrella',[eS,nE,wS,fE]),
 old('pil43',[dr,fE,vW,la])];

/* ================= 4. 地面：天空、七色光、雲島、彩虹橋、大滑梯 ================= */
const TOW=[sx(1200),sy(700),1.08],BR4=[[sx(630),sy(950),sx(730),sy(810),40],[sx(1650),sy(1400),sx(1640),sy(1620),14],[sx(1180),sy(2190),sx(1330),sy(2235),26],[sx(250),sy(640),sx(270),sy(815),14]];
let GR=null;
/* 補色中的彩虹橋：藍色那條是空的，故事第 4 步後補回來 */
const blueBand=(()=>{const [x1,y1,x2,y2,up]=BR4[0],w=60,b=w/6,cx=(x1+x2)/2,cy=(y1+y2)/2-up,o=1.5*b,L=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/L,ny=(x2-x1)/L;return `M${f(x1+nx*o)},${f(y1+ny*o)} Q${f(cx+nx*o)},${f(cy+ny*o)} ${f(x2+nx*o)},${f(y2+ny*o)}`})();
function ground(){if(!GR){L_.seed(44);Q_.seed(44);const rr=(a,b)=>a+Q_.R()*(b-a);
 let s=`<defs><linearGradient id="sky44" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe9e6"/><stop offset=".3" stop-color="#d9f0ea"/><stop offset="1" stop-color="#9fd0dc"/></linearGradient></defs><rect x="-230" y="0" width="2520" height="2880" fill="url(#sky44)" stroke="none"/>`;
 RB.forEach((c,i)=>s+=`<path d="M-130,1010 A1170,1000 0 0 1 2190,1010" fill="none" stroke="${c}" stroke-width="27" opacity=".2" transform="translate(0,${i*26})"/>`);
 for(let i=0;i<42;i++){const x=rr(-180,2240),y=rr(60,2800),k=rr(.7,1.9),d=rr(0,1)<.24,c=d?'#a9bfd6':'#fff';s+=`<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" opacity=".6" stroke="none" fill="${c}"><ellipse rx="62" ry="13"/><ellipse cx="-16" cy="-9" rx="26" ry="13"/><ellipse cx="18" cy="-7" rx="21" ry="10"/></g>`;if(d)s+=`<path d="${[0,1,2,3,4,5].map(j=>`M${f(x-44*k+j*16*k)},${f(y+20*k)} l-5,${f(18*k)}`).join(' ')}" stroke="#8fb4d4" stroke-width="3" opacity=".6"/>`}
 s+=`<g id="bm44g">${Q_.beams(TOW[0],TOW[1],TOW[2])}</g>`;
 for(const k of ['e2','n','la','va','dr','fl','bo','ex']){const q=ISL[k];s+=L_.island(q.P,q.h,q.c,q.o,q.sty)}
 BR4.forEach((b,i)=>s+=L_.rainbow(...b)+(i?'':`<path d="${blueBand}" fill="none" stroke="#f4f1f8" stroke-width="10.5"/><path d="${blueBand}" fill="none" stroke="#b9b3c8" stroke-width="1.5" stroke-dasharray="5 6"/><path id="blu44" d="${blueBand}" fill="none" stroke="#8fc6ea" stroke-width="11" opacity="0"/>`));
 s+=Q_.slide(SLP,SLW,{sup:[.2,.42,.62,.8]});GR=s}
 return `<style>
.bb44{animation:bb44 1.8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes bb44{from{transform:translateY(0) scale(1,1)}to{transform:translateY(-5px) scale(1.030,.97)}}
.hc44{animation:hc44 2.2s ease-out infinite}@keyframes hc44{0%{transform:translate(-8px,4px);opacity:0}30%{opacity:1}100%{transform:translate(4px,-14px);opacity:0}}
.cl44{animation:cl44 1.9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0%}@keyframes cl44{from{transform:skewX(-3deg)}to{transform:skewX(4deg)}}
.st44{animation:st44 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0%}@keyframes st44{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
.pf44{animation:pf44 2.6s ease-in-out infinite}@keyframes pf44{0%{transform:translateY(6px);opacity:.2}50%{opacity:1}100%{transform:translateY(-12px);opacity:0}}
.rd44{animation:rd44 .8s linear infinite}@keyframes rd44{from{transform:translateY(-4px);opacity:0}40%{opacity:1}to{transform:translateY(14px);opacity:0}}
</style><g transform="translate(${X0},0)">${GR}</g>`}

/* ================= 5. 佈景（樹、花叢、雲丘、籃子沿用第 43 關的畫法） ================= */
const ROOF=['#f2a3b3','#a9c4ec','#f6c98a','#a9d9c0','#c3afe6'];
const G2=s=>`<g stroke="${OL}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
const powder=()=>`<ellipse cx="2" cy="1" rx="28" ry="4" fill="#5c4a7a" opacity=".18" stroke="none"/>`+[[-15,0],[14,0],[0,-13]].map(([x,y])=>{const c=pk(RB);return `<g transform="translate(${x},${y})"><path d="M-13,0 Q-16,-12 -9,-17 H9 Q16,-12 13,0Z" fill="#fff6e6"/><path d="M9,-17 Q16,-12 13,0 H6 Q11,-10 4,-17Z" fill="#dccdb8" stroke="none"/><path d="M-9,-17 Q0,-28 9,-17Z" fill="${c}"/></g>`}).join('');
const petals=c=>`<ellipse cx="2" cy="1" rx="19" ry="4" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M-17,0 Q-14,-9 -6,-12 Q0,-18 7,-12 Q15,-9 17,0 Q0,4 -17,0Z" fill="${c}"/><path d="M-9,-4 q4,-4 7,0 M1,-8 q4,-4 7,0 M4,-2 q4,-4 7,0 M-4,-10 q3,-3 5,0" fill="none" stroke="${mix(c,'#4f3a6e',.35)}" stroke-width="1.3"/>`;
const bolt=c=>`<ellipse cx="2" cy="1" rx="22" ry="4" fill="#5c4a7a" opacity=".18" stroke="none"/><rect x="-20" y="-15" width="38" height="15" rx="7" fill="${c}"/><path d="M-20,-6 H18 V-5 Q18,0 12,0 H-14 Q-20,0 -20,-5Z" fill="${mix(c,'#4f3a6e',.22)}" stroke="none"/><ellipse cx="18" cy="-7.5" rx="5" ry="7.5" fill="#fffaf2"/><path d="M18,-11 a3,4 0 1 1 -1,7" fill="none" stroke-width="1.2"/>`;
const basinA=c=>`<ellipse cx="2" cy="2" rx="28" ry="6" fill="#5c4a7a" opacity=".18" stroke="none"/><path d="M-26,-12 Q-24,2 0,3 Q24,2 26,-12Z" fill="#fffaf2"/><path d="M8,2.5 Q24,0 26,-12 H16 Q15,-2 8,2.5Z" fill="#d6cbe6" stroke="none"/><ellipse cy="-12" rx="26" ry="7" fill="#fffaf2"/><ellipse cy="-11" rx="22" ry="5" fill="${c}"/><path d="M-10,-11 q5,-3 10,0 q5,3 10,0" fill="none" stroke="#fff" stroke-width="1.7"/>`;
Object.assign(KIND,{pots44:{w:74,h:32,fn:()=>G2(Q_.pots())},crate44:{w:72,h:48,fn:()=>G2(Q_.crate())},powder44:{w:58,h:40,fn:()=>G2(powder())},petal44:{w:38,h:20,fn:()=>G2(petals(pk(RB)))},bolt44:{w:46,h:20,fn:()=>G2(bolt(pk(RB)))},basin44:{w:56,h:24,fn:()=>G2(basinA(pk(RB)))},
 walker44:{w:30,h:62,fn:()=>{const v=pickView();return act(0,0,r()<.5?1:-1,{view:v,pose:walkPose(v)},'step')}},
 kid44:{w:24,h:50,fn:()=>{const v=pickView();return `<g transform="scale(.82)">${act(0,0,r()<.5?1:-1,{view:v,pose:walkPose(v)},'step')}</g>`}},
 pair44:{w:58,h:62,fn:()=>act(-14,0,1,{view:pk(['side','fq']),pose:pk(['stand','reach']),mood:2},'nod')+act(14,0,-1,{view:pk(['side','fq']),pose:pk(['stand','reach']),mood:2},'nod')},
 look44:{w:28,h:62,fn:()=>{const v=pk(['bq','back','fq']);return act(0,0,r()<.5?1:-1,{view:v,pose:pk(['up','stand']),mood:3},'nod')}},
 sit44:{w:32,h:44,fn:()=>act(0,-2,r()<.5?1:-1,{view:pk(['side','fq']),pose:'sit',mood:2})},
 carry44:{w:46,h:62,fn:()=>{const d=r()<.5?1:-1,c=pk(RB);return PW(0,0,d,'side','hold',{extra:at('side',`<path d="M-3,-9 H15 V5 H-3Z" fill="#d9ab78" stroke-width="1.5"/><path d="M-3,-9 Q6,-17 15,-9Z" fill="${c}" stroke-width="1.5"/>`)},'step')}}});
const DK=Object.keys(DE44);DK.forEach(k=>KIND[k]={w:36,h:38,fn:()=>T(0,-16,1,DE44[k])});
H.ANIMX[N]={walker44:['bob'],kid44:['bob'],look44:['nod'],carry44:['bob']};
['house44','vat44','lab44','dry44','pots44','crate44','powder44','bolt44','basin44','tree43','bush43','mound43','basket43'].forEach(k=>OCCK.add(k));
const RL=(x,y,w,h)=>({x:x+X0,y,w,h});
Object.assign(REG,{nW44:RL(720,470,420,450),nE44:RL(1240,470,520,470),la44:RL(60,850,650,470),vW44:RL(1080,1030,420,550),vE44:RL(1480,1030,540,550),dr44:RL(40,1450,720,490),fW44:RL(1150,1700,420,620),fE44:RL(1560,1700,470,620),bW44:RL(50,2070,560,480),bE44:RL(600,2070,680,480),
 wS44:RL(30,850,420,1710),eS44:RL(1640,660,390,1700),isl44:RL(30,560,430,160),ext44:RL(1460,2370,440,190),all44:RL(30,440,2000,2120)});
H.SCREG[N]=['nW44','nE44','la44','vW44','vE44','dr44','fW44','fE44','bW44','bE44','wS44','eS44'];
H.DECOYSKIP[N]=.12;
const Dc=(ids,w=.45)=>ids.map(k=>[k,w*.82]),GRS=[['bush43',.2],['mound43',.24]];
Object.assign(POOL,{
 nW44:[...GRS,['pots44',.12],['basket43',.08],...Dc(['dpri44','dbru44','dlol44','dumb44','dspr44','djar44'])],
 nE44:[...GRS,['pots44',.12],['crate44',.08],...Dc(['dpri44','djar44','dspr44','dumb44','dcak44','drol44'])],
 la44:[['mound43',.18],['pots44',.2],['powder44',.14],...Dc(['ddro44','dpal44','djar44','dlol44','dwhl44','dbru44'])],
 vW44:[['mound43',.14],['pots44',.2],['powder44',.14],...Dc(['dboo44','drol44','ddro44','dbru44','djar44'])],
 vE44:[['mound43',.14],['pots44',.2],['powder44',.12],...Dc(['drol44','dspr44','dcak44','dboo44','dpal44'])],
 dr44:[...GRS,['bolt44',.24],['basin44',.1],...Dc(['dboo44','dbru44','dwhl44','dspr44','dumb44','dpri44'])],
 fW44:[...GRS,['petal44',.3],['basket43',.14],...Dc(['dlol44','ddro44','dcak44','drol44','dumb44'])],
 fE44:[...GRS,['petal44',.3],['basket43',.14],...Dc(['dpal44','dlol44','dwhl44','dumb44','dcak44'])],
 bW44:[['mound43',.16],['crate44',.14],['basket43',.1],...Dc(['djar44','dspr44','ddro44','dbru44','dlol44'])],
 bE44:[['mound43',.18],['crate44',.14],['pots44',.1],...Dc(['dpal44','dboo44','drol44','djar44','dcak44'])],
 wS44:[...GRS,['pots44',.1],['basket43',.12],...Dc(['djar44','drol44','dcak44','ddro44','dumb44','dlol44','dwhl44'],.6)],
 eS44:[...GRS,['pots44',.1],['basket43',.12],...Dc(['dbru44','dpal44','dpri44','dboo44','dcak44','dumb44'],.6)],
 decor44:[['mound43',.7],['bush43',.5],['pots44',.2]],dec44:Dc(DK,.9)});
Object.assign(VPLAN,{nW44:{walker44:3,chat:2,pair44:1,kid44:1,look44:2},nE44:{walker44:3,chat:2,pair44:2,kid44:2,look44:2,handInHand:1},
 la44:{walker44:4,chat:2,pair44:2,kid44:1,carry44:2},vW44:{walker44:4,chat:2,pair44:1,carry44:2,kid44:1},vE44:{walker44:5,chat:2,pair44:2,carry44:2,kid44:2},
 dr44:{walker44:5,chat:2,pair44:2,kid44:3,carry44:1,handInHand:1},fW44:{walker44:4,chat:2,pair44:1,kid44:2,sit44:1},fE44:{walker44:4,chat:2,pair44:2,kid44:2,sit44:1,dogWalk:1},
 bW44:{walker44:5,chat:2,pair44:2,carry44:2,kid44:2},bE44:{walker44:6,chat:3,pair44:2,kid44:2,carryBox:1,handInHand:1},wS44:{walker44:4,chat:2,kid44:2,sit44:1,carry44:1},eS44:{walker44:4,chat:2,kid44:2,look44:1,carry44:1}});

const A=(x,y,w,h,k,svg,o)=>add(X(x),y,w,h,k,svg,o);
const big=sp=>{if(sp)sp.shapeHit=true;return sp};
const tryA=(x,y,w,h,k,svg,o)=>(!blockedL(x,y)&&canPlace(X(x),y,w,h,false,.6))?A(x,y,w,h,k,svg,o):null;
/* 故事固定位置：學徒在缺色的彩虹橋頭（塔島西南）、小雲在空掉的藍色大桶旁、裝瓶師傅在輸送帶右邊 */
const FIX={giver:[X(945),872],target:[X(1398),1486],helper:[X(858),2398]};
const VATS=[[1130,1130,0],[1330,1070,1],[1540,1100,2],[1100,1310,3],[1300,1290,4],[1490,1310,5],[1660,1240,6]].map(([x,y,c])=>[sx(x),sy(y),c]).concat([[1605,2478,6]]);
const BELT={x:sx(395),y:sy(2130),L:540};
const VSAY=['紅色大桶：「攪到手痠才算紅！」（攪拌的人臉也紅了）','橘色大桶：聞起來像橘子，但是舔了會被罵。','黃色大桶：「太陽借我們三匙，明天要還。」','綠色大桶：剛剛有隻青蛙來應徵，被婉拒了。','藍色大桶：空空的！桶底只剩一個吸管大小的水漬⋯⋯','靛色大桶：「它不是藍也不是紫，請不要再問了。」','紫色大桶：「藍的加紅的，再加一點秘密。」','小染坊的紫色大桶：這裡專門染雲朵的晚霞。'];
function structures(){
 mark(FIX.giver[0],FIX.giver[1],78,74,1);mark(FIX.helper[0],FIX.helper[1],78,74,1);mark(FIX.target[0],FIX.target[1],86,64,1);
 /* ---- 水晶稜鏡塔 ---- */
 big(A(TOW[0],TOW[1],188,478,'tower44',G2(`<g transform="scale(${TOW[2]})">${Q_.tower()}</g>`)+PP(58,10,-1,'side','up',CLD({wear:'C'}),{mood:3},'nod'),{say:'水晶稜鏡塔：陽光從左邊進去，七種顏色從右邊出來。管理員：「陰天公休。」'}));
 /* ---- 雲朵屋 ---- */
 const HS=[[1400,770,110,82,4,'A1'],[830,640,100,78,1,'A4'],[960,560,92,70,0,'A1'],[1470,620,92,70,3,'A4'],[520,930,92,70,2,'A1'],[1700,1650,96,74,0,'A4'],[985,2120,110,82,2,'A1'],[130,1990,92,70,4,'A4']].map(q=>[sx(q[0]),sy(q[1]),...q.slice(2)]).concat([[300,655,96,74,4,'A5']]);
 const HSAY=['顏料師傅的家：門口的腳印有七種顏色，看得出來他忘了換鞋。','雲朵屋：屋頂昨天被風吹來的顏料染了一角，主人說「這叫設計」。','雲朵屋的窗台：曬著一排洗乾淨的刷子。','住戶：「我家的牆每天換一個顏色，郵差都找不到。」'];
 HS.forEach(([x,y,w,h,c,k],i)=>{const d=x<1000?1:-1,pe=i%3===1?`<g transform="translate(${w*.02},${-h-w*.64})">${act(0,0,d,{view:'fq',pose:pk(['sit','up']),mood:3},'nod')}</g>`:'';
  big(A(x,y,w*1.34,h+w*(k==='A5'?1.05:.8),'house44',G2(L_.house(w,h,ROOF[c],k))+pe+(i%2?'':PW(d*(w/2+16)+(d>0?w*.22:0),2,d,pk(['fq','side']),pk(['reach','stand','up']),{},'nod')),{say:HSAY[i%4]}))});
 /* ---- 調色實驗室 ---- */
 const LB=[sx(290),sy(1010)];
 big(A(LB[0],LB[1],250,180,'lab44',G2(`<g transform="scale(1.120)">${Q_.lab44()}</g>`)+PP(-66,4,-1,'side','reach',drO,{mood:3},'nod')+PW(112,4,-1,'side','up',{ap:'A'},'nod'),{say:'調色博士：「這次一定是新顏色！⋯⋯啊，又是咖啡色。」\n（煙囪冒出一朵三色的煙）'}));
 [[LB[0]-150,LB[1]+92,1],[LB[0]+96,LB[1]+104,-1],[LB[0]+10,LB[1]+176,1]].forEach(([x,y,d],i)=>tryA(x,y,76,64,'mix44',PW(-18*d,0,d,'side',i===1?'up':'reach',{},'nod')+`<g transform="translate(${20*d},0)">${KIND.basin44.fn()}</g>`,{say:['調色的學徒：「一滴紅、一滴黃⋯⋯哈啾！⋯⋯好，現在是一整瓶。」','記錄員：「第一百零一次混合，結果：咖啡色。」','試色的人：「這個顏色叫『下課五分鐘前的天空』。」'][i]}));
 /* ---- 染色大桶：攪拌的人站在桶邊 ---- */
 const stir=c=>`<g transform="translate(-40,-80)">${PW(0,0,1,'fq','reach',{},'nod')}</g>`;
 VATS.forEach(([x,y,c],i)=>{const k=i===7?.9:1.12;let v=Q_.vat(c===4?'#9c7650':RB[c],c===4?`<g transform="translate(-40,-80)">${PW(0,0,1,'fq','up',{mood:1},'nod')}</g>`:stir(c),c===4);
  if(c===4)v+=`<g class="fil44" opacity="0"><ellipse cx="0" cy="-76" rx="58" ry="15" fill="${RB[4]}"/><path d="M-20,-72 q10,-5 20,0 q10,5 20,0" fill="none" stroke="#fff" stroke-width="2.6"/></g>`;
  big(A(x,y,150*k,150*k,'vat44',`<g transform="scale(${k})">${G2(v)}</g>`,{say:VSAY[i]}))});
 [[sx(1230),sy(1190),1],[sx(1420),sy(1180),-1],[sx(1590),sy(1390),1],[sx(1200),sy(1400),-1]].forEach(([x,y,d],i)=>tryA(x,y,72,64,'dye44',PW(-16*d,0,d,'side','reach',{},'nod')+`<g transform="translate(${18*d},0) scale(.8)">${KIND.pots44.fn()}</g>`,{say:['分裝的人：「倒慢一點，倒太快會滴成彩虹。」','送顏料的人：「紅的重、藍的輕，黃色會自己跑。」','洗刷子的人：「洗到第七遍，水比顏料還漂亮。」','試染的人：「我只是把手放進去一下下⋯⋯」（整隻手是綠的）'][i]}));
 /* ---- 晾雲布曬場：布後面有小孩躲貓貓 ---- */
 [[240,1490,7,0],[430,1610,7,3],[220,1710,5,5],[630,1480,4,2]].forEach(([x,y,n,o],i)=>{const X_=sx(x),Y_=sy(y),W=n*54;const peek=[[-W*.28,0],[W*.2,3],[-W*.1,2],[W*.12,4]][i];
  big(A(X_,Y_,W+24,112,'dry44',`<g transform="translate(${f(peek[0])},-6)">${act(0,0,i%2?-1:1,{view:'fq',pose:'up',mood:3},'nod')}</g>`+G2(Q_.drying(n,o))+PW((i%2?-1:1)*(W/2+26),4,i%2?1:-1,'side','up',{},'nod'),{say:['曬布的人：「這一排是早上染的，下午就會飄起來。」','躲在布後面的小孩：「噓——不要說我在紅色後面。」','收布的人：「風太大的時候，要用三個夾子和一個人。」','躲貓貓的小孩：「我數到七種顏色就去找你們喔！」'][i]}))});
 [[sx(120),sy(1590),1],[sx(560),sy(1700),-1],[sx(650),sy(1590),1]].forEach(([x,y,d],i)=>tryA(x,y,80,62,'fold44',PP(-22,0,1,'side','reach',WK('side'),{mood:2})+PP(22,0,-1,'side','reach',WK('side'),{mood:2})+`<path d="M-9,-21 Q0,-13 9,-21 L9,-9 Q0,-1 -9,-9Z" fill="${RB[i*2]}" stroke-width="1.5"/>`,{say:['摺布的兩個人：「你往左，我往右⋯⋯我們為什麼打結了？」','摺布的兩個人：「對摺、再對摺⋯⋯再摺就變手帕了。」','摺布的兩個人：「拉緊！這塊是要做晚霞的。」'][i]}));
 /* ---- 七色花圃 ---- */
 const PL=[[1220,1730],[1450,1700],[1650,1780],[1160,1860],[1400,1840],[1290,1980],[1570,1940]].map(([x,y])=>[sx(x),sy(y)]);
 const PSAY=['紅色花圃：走過去，腳底會辣辣的。','橘色花圃：這裡的花，下午三點會一起打哈欠。','黃色花圃：開得太亮了，花農都戴墨鏡來澆水。','綠色花圃：花和葉子一樣綠，常常採到葉子。','藍色花圃：要跟它講悶悶的話，才會開得藍。','靛色花圃：只有黃昏的十分鐘看得出來它不是藍色。','紫色花圃：聽說這種花會作夢。'];
 PL.forEach(([x,y],i)=>big(A(x,y-112,226,104,'plot44',`<g transform="translate(0,112)">${G2(L_.plot(196,92,RB[i]))}</g>`,{mark:false,say:PSAY[i]})));
 PL.forEach(([x,y])=>mark(X(x),y+4,252,114,1));
 [[PL[0][0]+136,PL[0][1]+2,-1],[PL[1][0]-10,PL[1][1]+34,1],[PL[2][0]-128,PL[2][1]+26,1],[PL[4][0]+130,PL[4][1]+26,-1],[PL[5][0]-128,PL[5][1]-6,1],[PL[6][0]+6,PL[6][1]+38,-1]].forEach(([x,y,d],i)=>{if(blockedL(x,y))return;A(x,y,36,62,'farm44',PP(0,0,d,'side',i%2?'crouch':'reach',CLD(i%3?{}:{hat:'straw'}),{mood:2},'nod')+(i%2?'':`<g transform="translate(${17*d},0) scale(.8)">${KIND.basket43.fn()}</g>`),{say:['花圃婆婆：「慢慢走，踩到紅色的會辣腳喔！」','採花的人：「一朵做一滴，一滴塗一片天。」','採花的人：「橘色的今天特別有精神。」','花農：「它剛剛是不是對我眨眼睛？」','磨花瓣的人：「磨到像麵粉一樣細，才不會塞住彩虹。」','花農：「紫色的還在睡，小聲一點。」'][i]})});
 /* ---- 雨滴裝瓶線 ---- */
 [-.32,.18].forEach((t,i)=>A(BELT.x+BELT.L*t,BELT.y-14,120,160,'rain44',G2(Q_.rainM())+`<g class="rd44"><path d="M0,-52 q-5,8 0,10 q5,-2 0,-10Z" fill="#9ed4ee" stroke-width="1.2"/></g>`,{mark:false,say:i?'小雨雲：（專心地一滴一滴下，不敢分心）':'小雨雲：「一瓶三十滴。我剛剛數到二十九⋯⋯還是三十？」'}));
 big(A(BELT.x,BELT.y,BELT.L+30,50,'belt44',G2(Q_.conveyor(BELT.L)),{mark:false,say:'輸送帶：喀啦喀啦——雨滴加上顏色，就是一瓶彩虹。'}));
 mark(X(BELT.x),BELT.y+6,BELT.L+76,176,1);
 [[-.42,0],[-.2,1],[.05,2],[.34,3]].forEach(([t,i])=>A(BELT.x+BELT.L*t,BELT.y+52,30,62,'work44',PW(0,0,i%2?-1:1,'bq',pk(['reach','stand']),{},'nod'),{say:['蓋瓶蓋的人：「一、二、三圈！下一瓶！」','貼標籤的人：「紅的貼『勇敢』，藍的貼『想家』。」','檢查的人：「這瓶有泡泡⋯⋯過關！泡泡比較可愛。」','裝箱的人：「輕輕放，彩虹怕摔。」'][i]}));
 [[BELT.x+BELT.L/2+72,BELT.y+18],[BELT.x+BELT.L/2+50,BELT.y+70],[BELT.x-BELT.L/2-8,BELT.y+92]].forEach(([x,y])=>tryA(x,y,72,48,'crate44',KIND.crate44.fn(),{sh:.6}));
 /* ---- 滑梯起點、終點 ---- */
 [[SLP[0][0]+92,SLP[0][1]+48,-1],[SLP[0][0]+128,SLP[0][1]+66,-1],[SLP[0][0]+164,SLP[0][1]+82,-1]].forEach(([x,y,d],i)=>tryA(x,y,28,60,'queue44',act(0,0,d,{view:pk(['side','fq']),pose:pk(['stand','up']),mood:3},'nod'),{say:['排隊溜滑梯的小孩：「我要坐紅色那條，紅色比較快！」','排隊的小孩：「我已經溜第六次了，褲子變成彩色的。」','排隊的大人：「我、我是陪小孩來的。」（旁邊沒有小孩）'][i]}));
 [[SLP[7][0]+118,SLP[7][1]+34,-1],[SLP[7][0]-112,SLP[7][1]+22,1]].forEach(([x,y,d],i)=>tryA(x,y,34,62,'catch44',PP(0,0,d,'side','up',i?WK('side'):VIS(),{mood:3},'nod'),{say:i?'滑梯管理員：「到站請讓開，後面還有人要下來！」':'等小孩的媽媽：「慢一點——！⋯⋯唉，彩虹又沒有煞車。」'}));
 /* ---- 看塔的人、畫畫的人 ---- */
 [[TOW[0]-130,TOW[1]+34,1],[TOW[0]+118,TOW[1]+60,-1]].forEach(([x,y,d],i)=>tryA(x,y,64,62,'view44',PP(-12*d,0,d,'bq','up',VIS(),{mood:3},'nod')+PP(16*d,2,d,pk(['bq','fq']),'stand',CLD(),{mood:3},'nod'),{say:i?'導遊：「各位請看，陽光進去是一種，出來是七種。買一送六！」':'遊客：「它好亮喔⋯⋯我可以把它搬回家嗎？」'}));
 /* ---- 彩虹橋上的人 ---- */
 BR4.forEach(([x1,y1,x2,y2,up],b)=>{const cx=(x1+x2)/2,cy=(y1+y2)/2-up,t=b?.55:.3,x=(1-t)*(1-t)*x1+2*t*(1-t)*cx+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*cy+t*t*y2;A(x,y+8,28,60,'bridge44',b?act(0,0,b%2?1:-1,{view:pk(['side','fq']),pose:'walk',mood:2},'step'):PW(0,0,1,'side','crouch',{mood:1},'nod'),{mark:false,say:b?pk(['走彩虹橋的人：「這座剛漆好，腳印會留下來喔。」','走彩虹橋的人：「我負責試走，沒掉下去就是合格。」']):'補漆的人：「紅橙黃綠都好了，就是藍色⋯⋯奇怪，藍色怎麼不見了？」'})});
 /* ---- 樹、雲丘、花叢 ---- */
 [[760,560],[860,820],[1180,520],[1560,520],[1720,760],[1640,900],[1240,900],[1080,960],[90,960],[70,1150],[420,900],[650,980],[690,1150],[540,1290],[330,1330],[140,1290],[1120,1130],[1240,1080],[1660,1080],[1900,1120],[1990,1300],[1930,1500],[1700,1560],[1360,1580],[1130,1500],[80,1560],[360,1500],[560,1500],[880,1560],[760,1930],[480,1950],[330,1960],[90,1900],[1240,1840],[1540,1760],[1990,1900],[1960,2140],[1840,2280],[1500,2330],[1230,2260],[1190,2120],[1700,2010],[90,2190],[330,2110],[620,2110],[560,2540],[330,2530],[120,2430],[800,2540],[1000,2520],[1180,2420],[1230,2300],[1080,2180],[1820,2440],[1520,2470],[200,640],[400,650]].forEach(([x,y],i)=>{const k=i%3===2?'mound43':i%5===4?'bush43':'tree43',K=KIND[k];tryA(x,y,K.w,K.h,k,K.fn(),{sh:.6})});
 [['powder44',1240,1230],['powder44',1720,1290],['powder44',1400,1130],['pots44',1580,1300],['pots44',1160,1600],['pots44',620,1240],['powder44',470,1130],['pots44',250,1240],['bolt44',330,1720],['bolt44',700,1700],['bolt44',130,1780],['basin44',600,1840],['basin44',430,1850],['basket43',1480,2010],['basket43',1760,1900],['petal44',1560,1960],['petal44',1340,2060],['crate44',1000,2440],['crate44',250,2500],['crate44',1130,2360],['pots44',1500,960],['pots44',960,680],['crate44',1700,840],['pots44',1770,2470],['powder44',1860,1420],['pots44',90,1080],['bolt44',90,1680],['basket43',1960,2020],['crate44',90,2340]].forEach(([k,x,y])=>{const K=KIND[k];tryA(x,y,K.w,K.h,k,K.fn(),{sh:.6})});
 holders();
}
/* 拿著東西的角色：每種 4 位，這一局的物件在其中一位手上，其他人拿很像的干擾物 */
const HOLD={
 jar44:{deco:'djar44',say:'「打開以前要先許願。⋯⋯我已經許了三個。」'},bru44:{deco:'dbru44',say:'「師傅說刷平一點，可是天空本來就是彎的啊？」'},rol44:{deco:'drol44',say:'「滾一下，一條彩虹。滾兩下，被罵。」'},
 pal44:{deco:'dpal44',say:'「紅色快用完了，今天的夕陽只好淡一點。」'},dro44:{deco:'ddro44',say:'「一滴就好、一滴就好⋯⋯啊，兩滴。」'},boo44:{deco:'dboo44',say:'「踩顏料一定要穿這個，不然回家會被認出來。」'},
 pri44:{deco:'dpri44',say:'「對著太陽看，會看到七個我。」'},lol44:{deco:'dlol44',say:'「舔到黃色了！再來是橘色！」'},cak44:{deco:'dcak44',say:'「七層要從哪一層開始吃？這是工坊最大的難題。」'},
 spr44:{deco:'dspr44',say:'「它會自己下樓梯，可是不會自己上來。」'},umbrella:{deco:'dumb44',say:'「工坊裡會下顏料雨，帶著比較保險。」'},pil43:{deco:'dwhl44',say:'「午休時間！誰都不要叫我。」'}};
function holders(){const Q=[];LEVELS[N].types.forEach(t=>{const h=HOLD[t.id];if(!h)return;t.regions.slice(0,4).forEach(k=>{const g=REG[k];
  for(let i=0;i<500;i++){const x=sr(g.x+20,g.x+g.w-20),y=sr(g.y+50,g.y+g.h-10);if(!canPlace(x,y,50,66,false,.85)||blocked(x,y))continue;if(Q.some(q=>Math.hypot(q[0]-x,q[1]-y)<104))continue;Q.push([x,y]);
   const d=r()<.5?1:-1,hx=d*13,hy=-25,dc=DE44[h.deco]||'',u=r();
   const sp=add(x,y,50,66,'h_'+t.id,PP(0,0,d,'side','hold',u<.55?WK('side'):u<.8?CLD():VIS(),{mood:2})+`<g class="hd44" opacity="0" transform="translate(${f(hx)},${f(hy)}) scale(.68)">${dc}</g>`,{sh:.9,say:h.say});if(sp){sp.hand=[hx,hy];sp.w=30}break}})})}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
const KEEP=/^(house44|tower44|lab44|vat44|dry44|plot44|farm44|belt44|rain44|work44|bridge44|storyGiver|storyTarget|storyHelper)$/;
function scatterAll(){const S=H.dbg.storySp();
 if(S){moveSp(S.giver,FIX.giver);moveSp(S.helper,FIX.helper);moveSp(S.target,FIX.target)}
 ['nW44','nE44','la44','vW44','vE44','dr44','bW44','bE44'].forEach(k=>scatter(k,POOL[k],2600,15));scatter('wS44',POOL.wS44,3400,24);
 ['fW44','fE44'].forEach(k=>scatter(k,POOL[k],2600,14));scatter('eS44',POOL.eS44,3400,20);
 scatter('all44',POOL.decor44,3000,12);
 ['nW44','nE44','la44','vW44','vE44','dr44','fW44','fE44','bW44','bE44','wS44','ext44','isl44'].forEach(k=>scatter(k,POOL.dec44,1800,k==='ext44'||k==='isl44'?2:4));
 const SP=H.sprites;if(Array.isArray(SP))for(let i=SP.length-1;i>=0;i--){const q=SP[i];if(KEEP.test(q.kind)||/^story/.test(q.kind))continue;if(blocked(q.x,q.y)||q.y>Y1-4)SP.splice(i,1)}
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
if(H.CHATSAY)H.CHATSAY[N]={dots:['今天的彩虹怎麼還沒掛出去？','我的手洗了三次，還是綠的。','聽說七種顏色全倒在一起，會變成咖啡色。','溜滑梯是交通工具，不是玩具⋯⋯再溜一次就好。','你聞，紫色有葡萄的味道。','雨停之後五分鐘，是我們最忙的時候。','塔上那顆水晶，晚上會自己打呼。','剛剛有朵小雲來應徵，好像很緊張。'],
 heart:['我把你畫進彩虹裡了，在紅色和橘色中間。','等下班，我們一起溜滑梯回家。','你的臉紅了，剛好是我缺的那個顏色。'],
 note:['♪ 紅橙黃綠藍靛紫，一桶一桶攪呀攪～','♪ 滴答滴答裝成瓶，蓋子轉三圈～','（跟著攪拌的節奏一起搖）'],
 handInHand:['走慢一點，地上那灘是黃色。','牽好，不然會溜下去。'],dogWalk:['狗狗早上是白的，中午是花的。','牠踩過的地方，都有四個小腳印。'],
 carryBox:['讓一讓！這箱是明天的晨光！','箱子上寫「小心輕放」，可是它一直想飛。'],
 pair44:['「你覺得這是藍還是紫？」「這是你上次問過的顏色。」','「今天染了幾朵？」「三朵雲，兩隻手，一件衣服。」','「彩虹有幾層？」「看今天有幾個人上班。」'],
 walker44:['（鞋底一步一個顏色）','刷子要趁濕洗，不然會變成硬的彩虹。','下午要送一瓶晚霞到海邊。'],look44:['哇——塔頂的光轉彎了！','原來彩虹是這樣漆出來的。','那邊飄過去的是泡泡還是顏料？'],
 sit44:['休息五分鐘，等頭上的顏料乾。','坐在雲上看彩虹，剛剛好平視。'],carry44:['顏料來囉——沾到不負責！','這桶是今天的夕陽，不能灑。','小心後面！⋯⋯啊，滴到了。']};
Object.assign(HOSTN,{house44:'雲朵屋',vat44:'染色大桶',lab44:'調色實驗室',dry44:'曬布架',pots44:'顏料罐',crate44:'彩虹瓶箱子',powder44:'色粉袋',bolt44:'布捲',basin44:'顏料盆',petal44:'花瓣堆',tree43:'雲朵樹',bush43:'小花叢',mound43:'小雲丘',basket43:'竹籃'});
['house44','vat44','pots44','crate44','powder44','bolt44','basin44','tree43','bush43','mound43','basket43'].forEach(k=>HOSTK.add(k));
H.OCCX[N]=.5;
H.SPOTS[N]={};Object.keys(HOLD).forEach(id=>H.SPOTS[N][id]=[['h_'+id,sp=>sp.hand]]);
const side_=(k,y=.04)=>[k,sp=>[pk([-.55,.55])*sp.w,-y*sp.h]],B_={};['house44','vat44','pots44','crate44','powder44','bolt44','basin44','petal44','bush43','mound43','basket43','dry44'].forEach(k=>B_[k]=side_(k));
const bl=(...a)=>a.map(k=>B_[k]);
H.BLEND[N]={jar44:bl('crate44','pots44','basket43'),bru44:bl('pots44','basin44','powder44'),rol44:bl('pots44','dry44','bolt44'),pal44:bl('powder44','basket43','petal44'),dro44:bl('pots44','basin44','powder44'),boo44:bl('basin44','bolt44','dry44'),pri44:bl('mound43','crate44','house44'),lol44:bl('petal44','mound43','bush43'),cak44:bl('bolt44','basket43','pots44'),spr44:bl('bolt44','pots44','petal44'),umbrella:bl('bush43','petal44','bolt44'),pil43:bl('mound43','basin44','house44')};

/* ================= 6. 移動中的物件（使用者 12-23：滑梯、輸送帶、顏料泡泡） =================
   彈簧＝坐在小雲墊上從滑梯一直溜下來；彩虹罐＝在裝瓶輸送帶上往右走；棒棒糖、抱枕＝包在透明七彩泡泡裡飄。
   做法同第 43 關：另開一個小 svg，前景層裡的原件先藏起來，找到時再放回去。 */
const OVID='mvo44';let MV=null;
const NSV='http://www.w3.org/2000/svg';
function dropOverlay(){const o=document.getElementById(OVID);if(o)o.remove()}
function mkOverlay(){dropOverlay();const fg=document.getElementById('fgSvg');if(!fg)return null;
 const o=document.createElementNS(NSV,'svg');o.id=OVID;o.setAttribute('viewBox',fg.getAttribute('viewBox'));o.style.cssText=fg.style.cssText;o.style.pointerEvents='none';fg.parentNode.insertBefore(o,fg.nextSibling);
 const g=document.createElementNS(NSV,'g');[['stroke',OL],['stroke-width','2'],['stroke-linejoin','round'],['stroke-linecap','round']].forEach(([a,b])=>g.setAttribute(a,b));o.appendChild(g);return g}
/* 滑梯照長度走 */
const SLL=(()=>{const s=[0];for(let i=1;i<SLC.length;i++)s.push(s[i-1]+Math.hypot(SLC[i][0]-SLC[i-1][0],SLC[i][1]-SLC[i-1][1]));return s})(),SLT=SLL[SLL.length-1];
const slAt=d=>{let i=1;while(i<SLL.length-1&&SLL[i]<d)i++;const u=(d-SLL[i-1])/((SLL[i]-SLL[i-1])||1),a=SLC[i-1],b=SLC[i];return [X(a[0]+(b[0]-a[0])*u),a[1]+(b[1]-a[1])*u,b[0]-a[0]]};
const cush=`<path d="${cp(-13,6,8)+cp(-2,8,10)+cp(11,6,8)}" fill="${OL}" stroke="${OL}" stroke-width="3"/><path d="${cp(-13,6,8)+cp(-2,8,10)+cp(11,6,8)}" fill="#fffdfb" stroke="none"/>`;
const BUB=R=>`<circle r="${R}" fill="#eaf6fb" fill-opacity=".25" stroke="#8fb9d0" stroke-width="2"/>`+[['#ee8a93',-2.8,-1.9],['#f6dc84',-1.9,-1],['#98d3a2',.2,1],['#b79be0',1,1.9]].map(q=>`<path d="M${f(Math.cos(q[1])*(R-3))},${f(Math.sin(q[1])*(R-3))} A${R-3},${R-3} 0 0 1 ${f(Math.cos(q[2])*(R-3))},${f(Math.sin(q[2])*(R-3))}" fill="none" stroke="${q[0]}" stroke-width="3"/>`).join('')+`<path d="M${f(-R*.55)},${f(-R*.45)} A${f(R*.72)},${f(R*.72)} 0 0 1 ${f(-R*.12)},${f(-R*.7)}" fill="none" stroke="#fff" stroke-width="3.4"/>`;
const BP=[[1010,1180,70,150,.11,0],[1080,1720,80,110,.09,2],[640,720,90,110,.1,4],[1230,1620,110,50,.12,1]]; /* 泡泡繞的橢圓：中心、半徑、速度、相位（都在雲島之間的天空附近） */
function moverStart(){try{if(H.scene()!==N)return;const lay=mkOverlay();if(!lay)return;const its=H.items();
 const hands=H.sprites.filter(sp=>sp.hand&&/^h_/.test(sp.kind)).map(sp=>[sp.x+sp.hand[0],sp.y+sp.hand[1]]),hd=i=>Math.min(1e9,...hands.map(h=>Math.hypot(i.x-h[0],i.y-h[1])));
 const pick=id=>{const c=its.filter(i=>i.t.id===id&&!i.occ&&!i.found);if(!c.length)return null;c.sort((a,b)=>hd(b)-hd(a));return c[0]};
 const mk=s=>{const g=document.createElementNS(NSV,'g');g.innerHTML=s;lay.appendChild(g);return g};
 const M={t0:performance.now(),stp:-1},jar=pick('jar44'),spr=pick('spr44'),lol=pick('lol44'),pil=pick('pil43');
 const rider=()=>act(0,8,1,{view:'fq',pose:'sit',mood:3,...(r()<.6?CLD():VIS())});
 M.sl=[[0,spr,cush],[.26,null,cush+rider()],[.5,null,cush+`<g transform="translate(0,-12) scale(.7)">${DE44.dspr44}</g>`],[.76,null,cush+rider()]].map(([ph,it,s])=>({ph:ph*SLT,it,g:mk(s)}));
 const nb=12,gap=BELT.L/nb;M.belt=[...Array(nb)].map((_,i)=>({ph:i*gap,it:i===5?jar:null,dc:i===5?'':i===10?'djar44':'',g:mk(i===5&&jar?'':i===10?`<g transform="translate(0,-15) scale(.72)">${DE44.djar44}</g>`:Q_.bottle(RB[i%7]))}));
 M.bub=BP.map((b,i)=>{const it=[lol,pil,null,null][i],dc=['','','dlol44','dwhl44'][i];return {b,it,g:mk((dc?`<g transform="scale(.7)">${DE44[dc]}</g>`:'')+`<g class="bb">${BUB(25)}</g>`)}});
 M.its=[jar,spr,lol,pil].filter(Boolean);
 M.its.forEach(it=>{it.how='move';it.rot=0;if(!it.el)return;const sc=((it.el.getAttribute('transform')||'').match(/scale\([^)]*\)/)||['scale(.8)'])[0];it._s=sc;it._c=mk(ART[it.t.id]||'');it._c.setAttribute('transform',`translate(${f(it.x)},${f(it.y)}) ${sc}`);it.el.style.visibility='hidden'});
 M.bub.forEach(q=>lay.appendChild(q.g)); /* 泡泡蓋在東西前面 */
 MV=M;requestAnimationFrame(moverTick)}catch(e){console.error(e)}}
const setIt=(it,x,y,o)=>{if(!it||it.found)return;it.x=x;it.y=y;if(it._c){it._c.setAttribute('transform',`translate(${f(x)},${f(y)}) ${it._s}`);if(o!=null)it._c.setAttribute('opacity',f(o))}};
function settle(it){if(it._done)return;it._done=1;if(it._c){it._c.remove();it._c=null}if(it.el){const tr=it.el.getAttribute('transform')||'';it.el.setAttribute('transform',tr.replace(/translate\([^)]*\)/,`translate(${f(it.x)},${f(it.y)})`).replace(/rotate\([^)]*\)/,'rotate(0)'));it.el.style.visibility=''}}
function moverTick(now){const M=MV;if(!M||H.scene()!==N||!document.getElementById(OVID)){if(H.scene()!==N)dropOverlay();return}
 const t=(now-M.t0)/1000;M.its.forEach(it=>{if(it.found)settle(it)});
 M.sl.forEach(q=>{const d=(q.ph+t*40)%SLT,[x,y,dx]=slAt(d),o=Math.min(1,d/50,(SLT-d)/50),w=Math.sin(t*2.2+q.ph)*7;q.x=x+w;q.y=y;q.g.setAttribute('transform',`translate(${f(x+w)},${f(y)}) rotate(${f(Math.max(-14,Math.min(14,dx*2)))})`);q.g.setAttribute('opacity',f(o));setIt(q.it,x+w,y-12,o)});
 M.belt.forEach(q=>{const d=(q.ph+t*16)%BELT.L,x=X(BELT.x-BELT.L/2+4)+d,y=BELT.y-33,o=Math.min(1,d/16,(BELT.L-d)/16);q.x=x;q.y=y;q.g.setAttribute('transform',`translate(${f(x)},${f(y)})`);q.g.setAttribute('opacity',f(o));setIt(q.it,x,y-15,o)});
 M.bub.forEach(q=>{if(q.gone)return;const [cx,cy,rx,ry,w,p]=q.b,x=X(cx)+Math.cos(t*w*1.7+p)*rx,y=cy+Math.sin(t*w*2.3+p)*ry+Math.sin(t*1.4+p)*4;q.x=x;q.y=y;if(q.it&&q.it.found){q.gone=1;q.g.remove();return}q.g.setAttribute('transform',`translate(${f(x)},${f(y)})`);setIt(q.it,x,y)});
 /* 小故事：藍色補回來 */const s=H.dbg.step?H.dbg.step():0,on=s>=4?1:0;if(on!==M.stp){M.stp=on;document.querySelectorAll('#blu44,#bg .fil44').forEach(e=>e.setAttribute('opacity',on))}
 requestAnimationFrame(moverTick)}
H.NGHOOKS.push(sc_=>{MV=null;if(sc_!==N){dropOverlay();return}setTimeout(()=>{moverStart();try{const its=H.items();H.sprites.forEach(sp=>{if(!sp.hand||!/^h_/.test(sp.kind))return;const e=document.querySelector(`#bg [data-n="${sp.n}"] .hd44`);if(e)e.setAttribute('opacity',its.some(i=>!i.found&&i.how!=='move'&&Math.hypot(i.x-sp.x-sp.hand[0],i.y-sp.y-sp.hand[1])<8)?0:1)})}catch(e){console.error(e)}},110)});
H.MV44=()=>MV;

/* ================= 7. 小故事「少了一條的彩虹」 ================= */
const helper=()=>PP(0,0,1,'side','hold',boO,{mood:3,extra:`<path d="M0,-15.5 H6.5 L8,-4.5 H0Z" fill="#e2b27c" stroke-width="1.3"/><path d="M2,-27.5 Q8,-25 14,-28 Q11,-31 7,-30 Q3,-31 2,-27.5Z" fill="#fffdfb" stroke-width="1.2"/>`+tool('side',funnel,9,-6,.8)},'nod');
STORIES[N]={title:'少了一條的彩虹',who:'補色學徒',giver:()=>appr(),target:babyBlue,tw:74,th:58,helper,hw:46,hh:66,
 ask:'補色學徒：紅橙黃綠⋯⋯藍色呢？我才去拿個刷子，整桶藍色就不見了！\n你幫我去染色大桶那邊看看，藍色的桶子旁邊是不是有人？',
 need:'小雲：我、我第一天上班太緊張，深呼吸了一下⋯⋯嗝。\n（吐出一顆藍色的泡泡。聽說雨滴裝瓶線那邊，有一位師傅什麼都裝得進去、也倒得出來。）',
 got:'裝瓶師傅：吸得進去就擠得出來！漏斗你拿好，\n叫牠數到三，想一件好笑的事。',
 ok:'小雲：噗——哈哈哈！出來了出來了！⋯⋯可是別的雲下雨，我只會漏顏料。\n（藍色回到桶子裡，裡面混著一點一點亮晶晶的東西。）',
 reunion:{fly:true,gap:56,card:()=>`<g transform="translate(94,200) scale(2.4)">${H.STORIES[44].giver()}</g><g transform="translate(206,196) scale(1.9)">${babyPink()}</g>`,after:()=>`<g transform="translate(0,2)">${babyPink()}</g>`,say:'補色學徒：七條到齊！咦，這條藍色怎麼會閃？比原本的還漂亮！\n天空圖書館的書什麼都知道，去查查你是什麼雲吧！'}};

/* ================= 8. 過場：沿著彩虹滑進工坊 ================= */
HERE[N]=HERE[43]||HERE[2]||[240,190];
const PVs=()=>`<defs><linearGradient id="pv44" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe9e6"/><stop offset="1" stop-color="#a3d2dd"/></linearGradient></defs><rect width="120" height="84" fill="url(#pv44)"/><g stroke="${OL}" stroke-width="1" stroke-linejoin="round" stroke-linecap="round">${RB.map((c,i)=>`<path d="M${66-i*2.3},22 Q${40-i*2.3},38 ${58-i*2.3},54 T${46-i*2.3},84" fill="none" stroke="${c}" stroke-width="2.6"/>`).join('')}<path d="${cp(84,66,11)+cp(100,68,12)+cp(114,64,10)+cp(92,58,10)+cp(108,57,10)}" fill="#fffdfb" stroke="none"/><path d="${cp(6,66,11)+cp(20,70,11)+cp(12,60,9)+cp(28,64,8)}" fill="#fce2ea" stroke="none"/><g transform="translate(76,44) scale(.105)">${G2(Q_.tower())}</g><g transform="translate(99,70) scale(.25)">${G2(Q_.vat(RB[0]))}</g><g transform="translate(16,68) scale(.19)">${G2(Q_.drying(3,3))}</g></g>`;
H.PV44=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true">${PVs()}</svg>`;
RIDES.slide44={text:'坐好囉⋯⋯彩虹沒有煞車！',every:480,ms:5600,tick:k=>{try{if(k===1)[784,698,659,587].forEach((q,i)=>tone(q,.16,'sine',.035,i*.09));if(k===4)[988,880,784,698,587].forEach((q,i)=>tone(q,.14,'sine',.035,i*.08));if(k===8)[523,659,784,1047].forEach((q,i)=>tone(q,.28,'triangle',.045,i*.12))}catch(_){}},
 svg:()=>{const me=act(-34,-2,1,{view:'side',pose:'sit',...VIS({shirt:'#c4573a'}),hs:0,hat:-1,mood:3}),ap=PP(30,-2,1,'side','sit',apO,{mood:3});
  const cl=(y,s,o,sd,c='#fffdfb')=>{let q=sd;const R=()=>(q=(q*9301+49297)%233280)/233280;let d='';for(let i=0;i<9;i++)d+=cp(-60+i*62+R()*20,y+R()*30,(26+R()*24)*s);return `<path d="${d}" fill="${c}" opacity="${o}"/>`};
  const puff=(x,y,s)=>`<path d="${cp(x-30*s,y,18*s)+cp(x-6*s,y-10*s,24*s)+cp(x+22*s,y-2*s,20*s)}" fill="#fffdfb" opacity=".95"/>`;
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><style>
.stx44{animation:stx44 .7s linear infinite}@keyframes stx44{from{stroke-dashoffset:0}to{stroke-dashoffset:-260}}
.cux44{animation:cux44 1.5s linear infinite}@keyframes cux44{from{transform:translate(260px,260px)}to{transform:translate(-420px,-420px)}}
.rix44{animation:rix44 .5s ease-in-out infinite alternate}@keyframes rix44{from{transform:translateY(0) rotate(0)}to{transform:translateY(-6px) rotate(-3deg)}}
.isx44{animation:isx44 1.9s ease-out 2.7s both}@keyframes isx44{from{transform:translate(70px,520px)}to{transform:translate(0,0)}}
.dox44{animation:dox44 5.6s ease-in both}@keyframes dox44{0%{transform:translate(-90px,-110px)}35%{transform:translate(0,0)}72%{transform:translate(0,0)}100%{transform:translate(20px,120px)}}
</style><defs><linearGradient id="rk44" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe9e6"/><stop offset=".6" stop-color="#dff2ec"/><stop offset="1" stop-color="#9fd0dc"/></linearGradient></defs><rect width="400" height="600" fill="url(#rk44)"/>
${cl(90,1.1,.7,5)}${cl(560,1.5,.6,23,'#e9f5f6')}
<g class="cux44"><g>${puff(40,150,1.1)}${puff(330,300,.9)}${puff(170,520,1.2)}</g></g><g class="cux44" style="animation-delay:-.75s">${puff(300,110,.9)}${puff(60,420,1)}</g>
<g transform="translate(200,330) rotate(45)"><path d="M-520,34 H520" stroke="#a597d6" stroke-width="200" /><path d="M-520,20 H520" stroke="#fffaf6" stroke-width="196"/>${RB.map((c,i)=>`<path d="M-520,${-52+i*24} H520" stroke="${c}" stroke-width="24.6" fill="none"/>`).join('')}<path class="stx44" d="M-520,-40 H520 M-440,32 H520 M-500,80 H520" stroke="#fff" stroke-width="6" stroke-dasharray="70 190" stroke-linecap="round" fill="none" opacity=".75"/></g>
<g class="isx44"><g transform="translate(262,520) scale(.74)" stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${[[-190,60,60],[-110,84,70],[0,94,76],[110,84,70],[190,58,58],[-120,30,60],[110,30,60],[0,30,70]].map(q=>cp(q[0],q[1]+40,q[2])).join('')}" fill="#cdbfe4" stroke="none"/><path d="${[[-190,60,60],[-110,84,70],[0,94,76],[110,84,70],[190,58,58],[-120,30,60],[110,30,60],[0,30,70]].map(q=>cp(...q)).join('')}" fill="#fffdfb" stroke="none"/><g transform="translate(10,30) scale(.95)">${Q_.tower()}</g><g transform="translate(-140,60)">${Q_.vat(RB[0])}</g><g transform="translate(150,64)">${Q_.vat(RB[4])}</g></g></g>
<g class="dox44"><g transform="translate(200,322) rotate(26)"><g class="rix44"><g transform="scale(1.9)" stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${cp(-44,4,13)+cp(-20,8,15)+cp(8,8,15)+cp(34,5,13)}" fill="${OL}" stroke-width="3.4"/><path d="${cp(-44,4,13)+cp(-20,8,15)+cp(8,8,15)+cp(34,5,13)}" fill="#fffdfb" stroke="none"/>${me}${ap}</g></g></g></g></svg>`}};

/* ================= 9. 彩蛋：點塔會更亮、點大桶冒泡、點泡泡、點滑梯咻一聲 ================= */
const prevHook=H.TAPHOOKS[N];
const burst=(x,y,s)=>{const fx=document.getElementById('fx');if(!fx)return;const g=document.createElementNS(NSV,'g');g.innerHTML=`<g transform="translate(${f(x)},${f(y)})">${s}</g>`;fx.appendChild(g);setTimeout(()=>g.remove(),1100)};
H.TAPHOOKS[N]=(x,y)=>{let hit=null;try{hit=H.dbg.pick?H.dbg.pick(x,y):null}catch(_){}
 if(hit&&/^story/.test(hit.kind))return prevHook?prevHook(x,y):false;
 /* 2026-12-24 修：藏著幸運草的東西先讓引擎處理，不要被彩蛋吃掉 */
 try{const cl=H.dbg.clover?H.dbg.clover():{};if(hit&&[cl.story,cl.bonus].some(c=>c&&!c.revealed&&!c.found&&c.host===hit))return prevHook?prevHook(x,y):false}catch(_){}
 if(H.items().some(i=>!i.found&&Math.hypot(i.x-x,i.y-y)<30))return prevHook?prevHook(x,y):false;
 const lx=x-X0,M=MV;
 if(M){const nb=(q,dy,R)=>Math.hypot(q.x-x,q.y+dy-y)<R;
  const b=M.bub.find(q=>!q.gone&&nb(q,0,27));if(b){burst(b.x,b.y,`<g>${RB.map((c,i)=>`<circle cx="${f(Math.cos(i*.9)*24)}" cy="${f(Math.sin(i*.9)*24)}" r="4" fill="${c}" stroke="none"/>`).join('')}</g>`);try{tone(1175,.08,'sine',.04);tone(1568,.1,'sine',.03,.07)}catch(_){}toast(pk(['顏料泡泡：（晃了一下，沒有破）','泡泡裡好像映著一個小小的你。']),1300);return true}
  const s=M.sl.find(q=>nb(q,-14,28));if(s){try{[880,784,659].forEach((q,i)=>tone(q,.1,'sine',.035,i*.06))}catch(_){}toast(pk(['溜滑梯的人：「咻——！停不下來——！」','溜滑梯的人：「前面的，借過借過！」']),1300);return true}}
 if(!hit&&nearSl(lx,y,SLW/2+6)){try{[988,880,784,698].forEach((q,i)=>tone(q,.1,'sine',.035,i*.06))}catch(_){}toast(pk(['彩虹大滑梯：咻——（滑滑的，剛打過蠟）','彩虹大滑梯：紅色那條最快，紫色那條最會轉彎。']),1300);return true}
 if(hit&&hit.kind==='tower44'){const g=document.getElementById('bm44g');if(g&&g.animate)g.animate([{opacity:1},{opacity:.25},{opacity:1},{opacity:.25},{opacity:1}],{duration:900});try{[523,587,659,698,784,880,988].forEach((q,i)=>tone(q,.16,'sine',.03,i*.07))}catch(_){}}
 if(hit&&hit.kind==='vat44'){burst(hit.x,hit.y-96,[-18,0,17].map((q,i)=>`<circle class="pf44" cx="${q}" cy="${-i%2*8}" r="${6-i}" fill="#fff" fill-opacity=".8" stroke-width="1.5" stroke="${OL}"/>`).join(''));try{[330,392,494].forEach((q,i)=>tone(q,.09,'sine',.04,i*.08))}catch(_){}}
 if(hit&&hit.kind==='mound43'){const e=document.querySelector(`#bg [data-n="${hit.n}"]>g`);if(e&&e.animate)e.animate([{transform:'scale(1,1)'},{transform:'scale(1.150,.7)'},{transform:'scale(.92,1.180)'},{transform:'scale(1,1)'}],{duration:480});try{tone(392,.1,'sine',.05);tone(587,.14,'sine',.04,.09)}catch(_){}toast(pk(['啵！小雲丘彈了一下。','軟綿綿的——手指沾到一點點粉紅色。']),1100);return true}
 return prevHook?prevHook(x,y):false};
})();

/* ================= 10. 入口：雲上小鎮（第 43 關）住家島和牧場之間的彩虹橋，橋頭褪色，補色學徒在刷漆（第 43 關 2 星後） ================= */
(function(){const H=window.TH;if(!H)return;const N=44,FROM=43;if(!H.LEVELS[N]||!H.CH44)return;const {OL}=H,L_=H.LIB43,Q_=H.LIB44,CH=H.CH44;
const EX={x:450+1052,y:866};
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([EX.x-4,EX.y+6,120,86]);
/* 褪色的一段：蓋在彩虹橋靠住家島這頭 */
const fade=(()=>{const [x1,y1,x2,y2,up]=[1310,860,1100,810,110],cx=(x1+x2)/2,cy=(y1+y2)/2-up,b=10,L=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/L,ny=(x2-x1)/L,P=(t,o)=>[(1-t)*(1-t)*x1+2*t*(1-t)*cx+t*t*x2+nx*o+450-EX.x,(1-t)*(1-t)*y1+2*t*(1-t)*cy+t*t*y2+ny*o-EX.y];
 return [0,1,2,3,4,5].map(i=>{const o=(i-2.5)*b,a=.66+(i*7%4)*.03;let d='';for(let k=0;k<=8;k++){const p=P(a+(.93-a)*k/8,o);d+=(k?' L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)}return `<path d="${d}" fill="none" stroke="${['#e9e2ea','#efe9e4','#f1efe4','#e4ebe5','#e2e8ee','#e7e2ee'][i]}" stroke-width="10.6" stroke-linecap="butt"/>`}).join('')})();
const svg=found=>`<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${fade}<g transform="translate(-40,4) scale(.8)">${Q_.pots()}</g><g>${CH.appr({mood:3})}${found?'':`<g class="qbob">${H.bubble(14,-74,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`}</g></g>`;
const pv=()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV44?H.PV44():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 8 120 70" preserveAspectRatio="xMidYMid slice"')}</div>`;
H.EXITS[N]={x:EX.x-4,y:EX.y,w:92,h:76,svg,ask:{pv,title:'要去看彩虹是怎麼做的嗎？',
 text:'戴著報紙帽的學徒：「這座橋褪色了，我來補漆⋯⋯咦，顏料又用完了。<br>我要溜回<b>彩虹工坊</b>拿，就在橋的那一頭往下。<br>很快的，彩虹是滑梯嘛！要不要一起？」',
 again:'補色學徒：「又滴到了⋯⋯走，我們再溜一趟！」',
 go:'🌈 沿著彩虹滑下去',wait:'之後再說',waitMsg:'補色學徒：「好，那我先把紅色這條刷完。」'}};
})();
