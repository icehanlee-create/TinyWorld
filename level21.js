/* 奇幻小鎮大搜查．雪橇犬驛站（找路發現的關卡，編號 21；2026-11-23 做）
   入口：第 10 關高山滑雪場，山頂雪原東北的山口（使用者看 A～D 選 C），一間小狗屋＋趴在前面的雪橇犬（偶爾抬頭搖尾巴），頭上「…」——程式在這個檔案最後面（H.RESERVE[10]／H.EXITS[21]）。
   開放：第 10 關 2 星後。過場：雪橇犬隊載著人從滑雪場山頂翻過山口往北衝，樹冰慢慢變成雪松林、天色變午後（RIDES.sled21）。
   冒險地圖：北方雪國預留位置 TH.NSPOT[0]（map.north:true）。
   場景（上北下南）：午後天空、遠山、雪松林 → 圓木驛站、狗屋一排、雪橇犬起跑線 → 結冰小溪＋兩座木橋 → 西：伐木場＋燻魚架；東：馴鹿圍欄＋牧人帳篷 → 南：雪橇道入口。
   使用者選的造型（opt21）：雪橇犬 A 灰白＋B 黑白；馴鹿 A 褐色＋D 淺褐小一號（帳篷旁一隻掛紅挽具銅鈴）；北歐毛衣 A 紅底白雪花＋B 藏青白紅鋸齒；毛皮帽 A 褐色護耳＋C 紅毛線護耳＋D 藍色毛邊兜帽。
   為了不讓景物像要找的東西：驛站門口掛狗掌印木牌（使用者選 1D，不掛雪橇鈴）、劈柴比賽改成疊柴比賽（使用者選 2D，不拿斧頭）、營火煮熱湯（不烤香腸）、健行隊拿登山杖（雪鞋不掉在地上）、沒有路燈和提燈佈景；
   要找的毛皮帽是「灰色護耳毛帽」（使用者選 5B）。
   小故事「追雪兔的小哈士奇」。彩蛋：點起跑線的雪橇犬 → 全隊仰頭嚎叫。BORROW 不借。物件 id 和 kind 都以 21 結尾。 */
(function(){
const H=window.TH;if(!H)return;
const N=21;
const {T,f,r,sr,pk,ri,OL,SNOW,SKIN,kid,act,wrapAn,pickView,walkPose,add,mark,canPlace,scatter,skyBirds,chaikin,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,HERE,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,
 tone,toast,typeOf,HATS,swirl,campfire,bench,pineS}=H;
const NS_='stroke="none"';
const WOOD='#a8703f',WOOD2='#c99a5b',LOG='#9a6a42',LOG2='#b88454';

/* ================= 1. 場景範圍、天空、場地邊緣 ================= */
const X0=450,X1=2250,Y1=2500; /* 2026-11-27 加寬：600～2100 → 450～2250（約 7.3 畫面） */
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[1350,1450]};
H.TARGET[N]=330;
H.SKYC[N]='#f1d9bd';H.SKYY[N]=380;
H.EDGEM[N]='B';H.EDGED[N]='B'; /* 加寬後左右不鏡像 */
H.EDGEDECO[N]=[['spruce21',3],['snowMound',1.4],['rockS',.5]];
H.FRINGE[N]=[['spruce21',2],['snowMound',2.2],['birch21',.8],['rockS',.6]];
H.DENS[N]=1;
H.FRINGEX[N]=[[-600,0,780,2700],[1980,0,3200,2700]]; /* 兩側新區有自己的佈景 */

/* ================= 2. 當地人：北歐毛衣（A 紅底白雪花、B 藏青白紅鋸齒）＋毛皮帽（A 褐色護耳、C 紅毛線護耳、D 藍色毛邊兜帽） ================= */
const sweater=(band,acc,kind)=>{let g=`<path d="M-8.4,-14.6 Q0,-11.8 8.4,-14.6 L8.2,-17.4 Q0,-19.6 -8.2,-17.4Z" fill="${band}" stroke-width="1.1"/>`;
 if(kind==='zig')g+=`<path d="M-7.6,-15.2 L-5.6,-17.2 L-3.6,-15.2 L-1.6,-17.4 L.4,-15.2 L2.4,-17.4 L4.4,-15.2 L6.4,-17.2 L7.8,-15.6" fill="none" stroke="${acc}" stroke-width=".9"/>`;
 else g+=[-5,0,5].map(x=>`<path d="M${x},-17.6 V-13.8 M${x-1.8},-15.7 H${x+1.8} M${x-1.3},-17 L${x+1.3},-14.4 M${x+1.3},-17 L${x-1.3},-14.4" fill="none" stroke="${acc}" stroke-width=".7" stroke-linecap="round"/>`).join('');
 return g+`<path d="M-8.2,-7.6 Q0,-5 8.2,-7.6" fill="none" stroke="${band}" stroke-width="1.6"/>`};
const SWA={shirt:'#c4473c',x:sweater('#fbf6ea','#4a6a9a','flake')},SWB={shirt:'#2f3f5f',x:sweater('#fbf6ea','#c4473c','zig')};
const furEdge=(x0,x1,y,c)=>{let d=`M${x0},${y}`;for(let x=x0;x<x1;x+=3)d+=` q1.5,-2.4 3,0`;return `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.2"/>`};
/* 2026-11-23 帽子跟著方向畫（art.js 會把方向傳進來：front／side／back／fq／bq；使用者：很多帽子沒有隨角度轉）。
   護耳：正面、背面左右各一片；斜前方／斜後方一片在臉的那一側往內縮；側面只看得到靠近耳朵的一片。兜帽：側面開口朝臉、背面整個包住。 */
const flapX=v=>v==='side'?[[-3,1]]:v==='fq'?[[-13,1]]:[[-15,1],[15,1]]; /* 斜前方只看得到左邊（耳朵那側）一片；斜後方的頭是背面，所以和背面一樣左右各一片（使用者 11-23） */
const flap=(x,c,w=1)=>`<path d="M${x-2*Math.sign(x||-1)},-38 Q${f(x+2*Math.sign(x||-1)*w)},-28 ${f(x-2*Math.sign(x||-1)*w)},-24 Q${f(x-5*Math.sign(x||-1)*w)},-26 ${f(x-4*Math.sign(x||-1)*w)},-38Z" fill="${c}"/>`;
const flapS=c=>`<path d="M-7,-38 Q-8,-28 -3,-23 Q1,-26 1,-38Z" fill="${c}"/>`;
const hatA=v=>(v==='side'?flapS('#c9a77a'):flapX(v).map(([x,w])=>flap(x,'#c9a77a',w)).join(''))+`<path d="M-13,-41 Q-13,-56 0,-56 Q13,-56 13,-41Z" fill="#7a5235"/><path d="M-15,-45 Q0,-49 15,-45 L15,-39 Q0,-42 -15,-39Z" fill="#c9a77a"/>`+furEdge(-14,14,-46,'#a8865a');
const hatC=v=>(v==='side'?flapS('#c4473c')+`<path d="M-3,-24 v5" fill="none" stroke="#c4473c" stroke-width="1.4"/>`:flapX(v).map(([x,w])=>flap(x,'#c4473c',w)+`<path d="M${f(x-3*Math.sign(x)*w)},-25 v5" fill="none" stroke="#c4473c" stroke-width="1.4"/>`).join(''))+
 `<path d="M-13,-40 Q-13,-56 0,-56 Q13,-56 13,-40Z" fill="#c4473c"/>`+(v==='back'||v==='bq'?'':`<path d="M-9,-52 l3,-3 l3,3 l3,-3 l3,3 l3,-3" fill="none" stroke="#fbf6ea" stroke-width="1.2"/>`)+`<path d="M-14.5,-44 Q0,-47.6 14.5,-44 L14.5,-39 Q0,-42 -14.5,-39Z" fill="#efe8da"/><circle cx="0" cy="-58" r="3.6" fill="#efe8da"/>`;
const hatD=v=>{
 if(v==='back'||v==='bq')return `<path d="M-16,-24 Q-19,-52 0,-56 Q19,-52 16,-24 Q0,-17 -16,-24Z" fill="#3f6a8a"/><path d="M0,-55 Q0,-40 0,-20" fill="none" stroke="#2f5272" stroke-width="1.4"/>`;
 if(v==='side')return `<path d="M-17,-24 Q-20,-52 -2,-56 Q9,-57 11,-49 Q3,-46 1,-38 Q-1,-29 -2,-22 Q-10,-17 -17,-24Z" fill="#3f6a8a"/><path d="M11,-49 Q3,-46 1,-38 Q-1,-29 -2,-22" fill="none" stroke="#efe8da" stroke-width="4.4"/>`+furEdge(-12,8,-53.4,'#c9bfae');
 if(v==='fq')return `<path d="M-16,-24 Q-19,-52 0,-56 Q19,-52 16,-24 Q15,-20 14,-24 Q15,-45 4,-48 Q-9,-46 -8,-26 Q-10,-20 -16,-24Z" fill="#3f6a8a"/><path d="M-6,-24 Q-8,-46 4,-49 Q16,-46 13,-24" fill="none" stroke="#efe8da" stroke-width="4.4"/>`+furEdge(-5,12,-50.6,'#c9bfae');
 return `<path d="M-16,-24 Q-19,-52 0,-56 Q19,-52 16,-24 Q13,-20 12,-26 Q13,-46 0,-48 Q-13,-46 -12,-26 Q-13,-20 -16,-24Z" fill="#3f6a8a"/><path d="M-13,-24 Q-15,-48 0,-50 Q15,-48 13,-24" fill="none" stroke="#efe8da" stroke-width="4.4"/>`+furEdge(-12,12,-48.6,'#c9bfae')};
if(!H.HATS21)H.HATS21=[HATS.push(hatA)-1,HATS.push(hatC)-1,HATS.push(hatD)-1];
const [HA,HC,HD]=H.HATS21;
OUTFITS[N]=o=>{if(o.top)return o;const S=SKIN;
 o.skin=o.skin||pk([S[0],S[0],S[1],S[1],S[2],S[3]]);
 const sw=r()<.5?SWA:SWB;o.top='long';o.bottom='pants';o.shirt=sw.shirt;o.extra=(o.extra||'')+sw.x;
 o.pants=o.pants||pk(['#3b4a6a','#4a4f5c','#5a4a3e','#2b3a55']);o.boots=o.boots||pk(['#6a4a30','#5a3a28','#3d3833']);
 if(o.hat==null&&!o.plain){const k=r();o.hat=k<.36?HA:k<.68?HC:k<.8?HD:-1}
 return o};

/* ================= 3. 動物：雪橇犬（A 灰白、B 黑白）、馴鹿（A 褐、D 淺褐小一號）、雪兔 ================= */
const DOGC=[{c:'#8e959c',l:'#fbf9f3',eye:'#5aa8d8'},{c:'#3d3833',l:'#fbf9f3',eye:'#5aa8d8',c2:'#4a4440'}];
/* 側面、面向右、原點在腳底；頭在 .hd21 裡（嚎叫時會仰頭） */
/* 第 21 關：哈士奇（站，v2）——選項照舊：c,l,eye,c2,splay,harness,collar,howl,sad；頭在 .hd21 */
function husky(o){const c=o.c,l=o.l||'#fbf9f3',e=o.eye||'#5aa8d8',dk=o.c2||shade(c,-.18),NS='stroke="none"';
 const SW=1.7,G=s=>`<g stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
 const lg=(x,top,col,sock,sp=0)=>{const d=`M${x-2},${top} C${x-2.2},${top+4} ${x-2+sp*.6},-3 ${x-1.9+sp},-1 Q${x-1.9+sp},.6 ${x+sp},.6 Q${x+2.1+sp},.6 ${x+2+sp},-1 C${x+2+sp*.6},-3 ${x+2.2},${top+4} ${x+2},${top}`;
  return `<path d="${d}Z" fill="${col}" ${NS}/>`+(sock?`<path d="M${x-1.95+sp*.9},-2.8 Q${x+sp},-3.5 ${x+2+sp*.9},-2.8 L${x+2+sp},-1 Q${x+2.1+sp},.6 ${x+sp},.6 Q${x-1.9+sp},.6 ${x-1.9+sp},-1Z" fill="${sock}" ${NS}/>`:'')+`<path d="${d}" fill="none"/>`};
 const S=o.splay?1:0;
 let g=`<ellipse cx="2" cy="1" rx="20" ry="3" fill="#b4c4d2" opacity=".6" ${NS}/>`;
 let s=lg(-8.8,-12,dk,l,S?-4:0)+lg(10.6,-12,l,0,S?4:0);
 /* 鐮刀形蓬鬆尾巴：往上翹、尖端往前彎，內側和尾尖白 */
 s+=`<path d="M-11.6,-21 C-17.6,-22 -20.6,-27.6 -19,-32.4 C-17.6,-36.6 -12.8,-38.2 -10,-35.8 C-8.6,-34.6 -8.8,-32.6 -10.4,-32.2 L-11.2,-33.2 L-11.6,-31.8 C-13.4,-31.6 -14.6,-30 -14.4,-27.8 C-14.2,-25.4 -12,-23.8 -9.6,-23.4Z" fill="${c}"/>`+
  `<path d="M-10.6,-32.4 C-12.8,-32.6 -14.6,-30.4 -14.4,-27.8 C-14.2,-25.4 -12,-23.8 -9.8,-23.6 L-10.6,-25.6 C-12.4,-26.4 -12.8,-28.4 -12.4,-29.8 C-12,-31 -11,-31.4 -10.6,-32.4Z M-10.2,-35.9 C-8.7,-34.6 -8.9,-32.7 -10.4,-32.3 L-11,-33.4 C-10.6,-34.4 -10.6,-35.2 -10.2,-35.9Z" fill="${l}" ${NS}/>`+
  `<path d="M-17.4,-31 l-1.4,.2 M-16.6,-34.4 l-1,-.8 M-13.8,-36.8 l-.4,-1.2" fill="none" stroke-width=".6"/>`;
 s+=`<path d="M13.4,-23 C6,-25.6 -8,-25.6 -13.4,-21.8 C-17,-19 -16.4,-12 -12.4,-10 C-4,-8.6 5,-8.6 11.2,-10 C15,-12 16,-19 13.4,-23Z" fill="${c}"/>`;
 s+=`<path d="M-12.2,-10.6 C-4,-9.1 5,-9.1 11,-10.4 C13.6,-12 14.6,-15.6 14.2,-19.2 C10,-15.2 4,-13.4 -2,-13.6 C-6,-13.8 -10,-13 -12.2,-10.6Z" fill="${l}" ${NS}/>`;
 s+=`<path d="M-13.6,-17.4 C-10.6,-18.4 -8.4,-16 -8.8,-12.8" fill="none" stroke="${dk}" stroke-width=".8"/>`;
 s+=lg(-12,-12,c,l,S?-5:0)+lg(7.4,-11,l,0,S?6:0);
 if(o.harness)s+=`<path d="M3,-25 Q5,-17 3,-9.6 M3,-17 H14.6" fill="none" stroke="${o.harness}" stroke-width="2.4"/>`;
 s+=`<path d="M12.6,-29.6 C11,-27.4 9.6,-25.8 7.6,-24.8 L14.6,-15.6 C16.8,-18.4 18.4,-21.6 19.2,-24.6Z" fill="${c}" ${NS}/><path d="M16.2,-25.2 C17.8,-25 18.8,-24.9 19.2,-24.6 C18.4,-21.6 16.8,-18.4 14.6,-15.6 C14,-18.8 14.8,-22.4 16.2,-25.2Z" fill="${l}" ${NS}/><path d="M12.6,-29.6 C11,-27.4 9.6,-25.8 7.6,-24.8 M19.2,-24.6 C18.4,-21.6 16.8,-18.4 14.6,-15.6" fill="none"/>`;
 let hd=`<path d="M13.6,-34 C13.4,-38.2 14,-41.8 15.2,-43.6 C17.4,-41.2 18.8,-38.6 19.2,-35.6Z" fill="${dk}"/><path d="M14.7,-35.6 C14.7,-38.2 15.1,-40.4 15.6,-41.6 C16.9,-40 17.6,-38.2 17.9,-36.2Z" fill="#f2c8c0" ${NS}/>`;
 hd+=`<path d="M11.8,-30.2 C11.6,-35.8 15.4,-38.2 19,-38 C22.6,-37.8 24.6,-35.2 24.6,-32.6 L29.8,-30.2 C31.2,-29.2 30.8,-26.8 28.8,-26.2 C25.8,-25 22.4,-24.6 19.4,-25 C14.6,-25.6 12,-27.2 11.8,-30.2Z" fill="${c}"/>`;
 hd+=`<path d="M19.4,-37.2 C20.6,-40.2 22.2,-42.6 23.6,-44 C24.6,-41 24.4,-37.8 23.6,-34.8Z" fill="${c}"/><path d="M20.5,-37.2 C21.3,-39.4 22.3,-41.2 23.1,-42 C23.6,-40.2 23.5,-38.2 23.1,-36.4Z" fill="#f2c8c0" ${NS}/>`;
 hd+=`<path d="M13.6,-28.8 C14.8,-31.8 17.8,-32.6 19.4,-31.4 C20.6,-33.4 22.8,-33.8 24.6,-32.4 L29.8,-30 C30.8,-29 30.4,-26.8 28.8,-26.3 C25.8,-25.1 22.4,-24.7 19.4,-25.1 C15.6,-25.6 13.6,-26.8 13.6,-28.8Z" fill="${l}" ${NS}/>`;
 hd+=`<path d="M19.6,-31.6 C19.2,-33.6 19.4,-35.6 20.4,-37.2 C21.2,-35.6 21.2,-33.6 20.6,-31.6Z" fill="${l}" ${NS}/><ellipse cx="22.6" cy="-34.4" rx="1.15" ry=".7" fill="${l}" ${NS}/>`;
 hd+=o.sad?`<path d="M21,-31 Q22.4,-29.8 23.8,-31" fill="none" stroke-width=".9"/><path d="M21.2,-33.4 l2.4,.8" fill="none" stroke-width=".8"/>`:
  `<ellipse cx="22.4" cy="-31.2" rx="1.55" ry="1.7" fill="${OL}" ${NS}/><ellipse cx="22.5" cy="-31.1" rx="1.1" ry="1.25" fill="${e}" ${NS}/><circle cx="22.6" cy="-31" r=".5" fill="${OL}" ${NS}/><circle cx="23" cy="-31.8" r=".45" fill="#fff" ${NS}/>`;
 hd+=`<ellipse cx="29.6" cy="-29.6" rx="1.3" ry="1.05" fill="${OL}" ${NS}/><ellipse cx="29.3" cy="-30" rx=".45" ry=".25" fill="#fff" opacity=".7" ${NS}/>`;
 hd+=o.howl?`<ellipse cx="27.4" cy="-26.4" rx="1.6" ry="1.2" fill="#b5403a" stroke-width=".8"/>`:o.sad?`<path d="M28.6,-27.4 C27.6,-27.8 26.4,-27.6 25.6,-27" fill="none" stroke-width=".8"/>`:`<path d="M29.2,-28.4 C28.6,-27 26.8,-26.6 25.2,-27.4" fill="none" stroke-width=".8"/>`;
 hd+=`<ellipse cx="21" cy="-28" rx="1.2" ry=".7" fill="#f4a0a0" opacity=".55" ${NS}/>`;
 if(o.collar)hd+=`<path d="M12.4,-27.8 C13.8,-25.4 15.8,-24.4 18.4,-24.4" fill="none" stroke="${OL}" stroke-width="3.4"/><path d="M12.4,-27.8 C13.8,-25.4 15.8,-24.4 18.4,-24.4" fill="none" stroke="${o.collar}" stroke-width="1.9"/><circle cx="15.8" cy="-23.6" r="1.6" fill="#e0b44a" stroke-width=".8"/>`;
 return g+G(s+`<g class="hd21">${hd}</g>`)}
/* 第 21 關：趴著的雪橇犬 */
const dogOf=k=>({...DOGC[k]});H.husky21=husky;
/* 趴著的雪橇犬（側面、面向右）：給狗屋前、入口用 */
/* 第 21 關：趴著的雪橇犬（v2）；尾巴在 .wag21（cls 有值時），頭在 cls */
function lyingDog(o,cls=''){const c=o.c,l=o.l||'#fbf9f3',e=o.eye||'#5aa8d8',dk=shade(c,-.18),NS='stroke="none"';
 const G=s=>`<g stroke="${OL}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
 let s=`<ellipse cx="0" cy="1" rx="22" ry="3" fill="#b4c4d2" opacity=".6" ${NS}/>`;
 s+=`<g class="${cls?'wag21':''}"><path d="M-15.6,-5.4 C-22.6,-5 -26.6,-8.6 -26.4,-13.4 C-26.2,-17 -23,-19 -20.4,-17.6 C-19.2,-16.8 -19.6,-15.2 -20.8,-15 L-21.8,-15.6 L-22,-14.4 C-23.4,-13.2 -22.8,-10.6 -20.6,-9.6 C-19,-9 -16.8,-9.2 -15,-9.8Z" fill="${c}"/><path d="M-21,-15 C-22.8,-14 -22.8,-11 -20.6,-9.8 C-19,-9.2 -17,-9.4 -15.2,-9.8 L-15.6,-8.2 C-18,-7.2 -21.6,-7.6 -22.8,-10.4 C-23.6,-12.6 -22.6,-14.4 -21,-15Z M-20.4,-17.6 C-19.2,-16.8 -19.6,-15.2 -20.8,-15 L-21.4,-16.6Z" fill="${l}" ${NS}/></g>`;
 s+=`<path d="M-18,-2 C-20,-9 -16,-15.4 -6,-15.4 L7,-14.6 C13,-14 14.6,-10 14.4,-6 L14,0 H-14 C-16.6,0 -17.6,-.8 -18,-2Z" fill="${c}"/><path d="M-12,0 C-6,-3.6 6,-3.6 12.6,-1.2 L13,0Z" fill="${l}" ${NS}/>`;
 s+=`<path d="M-14.6,-8 C-12,-9.6 -9.4,-8 -9.6,-4.6" fill="none" stroke="${dk}" stroke-width=".8"/>`;
 s+=`<path d="M5,0 H22.6 C25.4,0 25.6,-3.6 23,-3.8 L5,-4.2Z" fill="${l}"/><path d="M21,-.4 v-1.4 M22.8,-.4 v-1.4" fill="none" stroke-width=".5" opacity=".6"/>`;
 let h=`<path d="M17.4,-19.4 C18.2,-22.6 19.6,-25.2 21,-26.6 C22.4,-24.2 22.6,-21.6 22.2,-19.2Z" fill="${dk}"/><path d="M18.6,-19.8 C19.2,-22 20.2,-23.8 20.9,-24.6 C21.6,-23 21.6,-21.4 21.4,-20Z" fill="#f2c8c0" ${NS}/>`;
 h+=`<path d="M9.4,-11.8 C9.4,-17.6 13.4,-20.6 17.8,-20.4 C21.6,-20.2 23.8,-17.8 24,-15 L30.2,-13 C31.6,-12 31.2,-9.6 29.2,-9 C26,-8 22,-7.8 18.4,-8 C13.2,-8.4 9.6,-9.4 9.4,-11.8Z" fill="${c}"/>`;
 h+=`<path d="M22.6,-19.6 C23.6,-22.4 25,-24.8 26.4,-26 C27.4,-23.4 27.4,-20.6 26.6,-18Z" fill="${c}"/><path d="M23.6,-19.8 C24.4,-21.8 25.4,-23.6 26,-24.2 C26.6,-22.6 26.6,-20.8 26.2,-19.2Z" fill="#f2c8c0" ${NS}/>`;
 h+=`<path d="M14.6,-11.6 C15.8,-14.4 18.6,-15.4 20.4,-14.2 C21.6,-16 23.6,-16.4 25.2,-15 L30.2,-12.8 C31,-11.8 30.8,-9.8 29.2,-9.2 C26,-8.2 22,-8 18.4,-8.2 C15.8,-8.6 14.6,-9.8 14.6,-11.6Z" fill="${l}" ${NS}/><path d="M20.6,-14.4 C20.4,-16.4 20.8,-18.2 21.6,-19.6 C22.2,-18 22.2,-16.2 21.6,-14.4Z" fill="${l}" ${NS}/><ellipse cx="23.6" cy="-17.2" rx="1" ry=".6" fill="${l}" ${NS}/>`;
 h+=`<ellipse cx="23.4" cy="-14.2" rx="1.4" ry="1.55" fill="${OL}" ${NS}/><ellipse cx="23.5" cy="-14.1" rx="1" ry="1.1" fill="${e}" ${NS}/><circle cx="23.6" cy="-14" r=".45" fill="${OL}" ${NS}/><circle cx="24" cy="-14.7" r=".4" fill="#fff" ${NS}/>`;
 h+=`<ellipse cx="30" cy="-12.4" rx="1.25" ry="1" fill="${OL}" ${NS}/><path d="M29.6,-11.2 C29,-10 27.4,-9.6 26,-10.2" fill="none" stroke-width=".8"/>`;
 return G(s+`<g class="${cls}">${h}</g>`)}
function deer(o){const c=o.c,l=o.l||'#f4eee2',a=o.ant||'#a88a64';let g=`<g transform="scale(${o.big||1})">`;
 g+=`<ellipse cx="2" cy="1" rx="26" ry="3.4" fill="#b4c4d2" opacity=".6" ${NS_}/>`;
 const lg=d=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="5.2" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
 g+=lg('M-14,-22 L-16,0 M12,-22 L14,0');
 g+=`<path d="M-21,-28 Q-23,-40 -8,-40 L12,-41 Q22,-41 22,-31 Q22,-20 10,-20 L-12,-20 Q-21,-20 -21,-28Z" fill="${c}"/><path d="M-22,-36 Q-26,-38 -24,-32Z" fill="${l}" stroke-width="1.2"/><path d="M-16,-22 Q0,-26 14,-22 L10,-20 L-12,-20Z" fill="${l}" ${NS_} opacity=".7"/>`;
 g+=lg('M-9,-22 L-8,0 M17,-24 L19,0')+`<path d="M-9.6,-2.4 H-6.4 M18.4,-2.4 H21.6" fill="none" stroke="${l}" stroke-width="2" stroke-linecap="round"/>`;
 if(o.harness)g+=`<path d="M6,-41 Q9,-30 6,-20" fill="none" stroke="${o.harness}" stroke-width="3"/><circle cx="7" cy="-18" r="2.6" fill="#e0b44a" stroke-width="1.1"/>`;
 g+=`<g class="${o.cls||''}"><path d="M12,-36 Q14,-50 22,-54 Q30,-50 28,-40 Q24,-30 18,-28Z" fill="${c}"/><path d="M15,-38 Q14,-30 18,-26 L20,-31 L22,-26 L24,-32 L27,-30 Q28,-36 26,-40 Q21,-36 15,-38Z" fill="${l}"/>`;
 const an='M20,-58 Q16,-66 18,-76 M18,-68 L12,-72 M18,-74 L14,-80 M17,-62 Q12,-62 10,-66 M24,-58 Q28,-66 30,-74 M29,-70 L34,-74 M27,-64 L32,-64';
 g+=`<path d="${an}" fill="none" stroke="${OL}" stroke-width="4.6" stroke-linecap="round"/><path d="${an}" fill="none" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/>`;
 g+=`<path d="M17,-56 Q22,-62 28,-58 L36,-50 Q38,-46 34,-45 L26,-46 Q18,-48 17,-56Z" fill="${c}"/><path d="M28,-49 Q33,-48 35,-46 Q37,-45 34,-45 L28,-46Z" fill="${l}" ${NS_}/><ellipse cx="36" cy="-48" rx="2.2" ry="1.8" fill="#3d3833" stroke-width="1"/><path d="M18,-58 L12,-60 L16,-55Z" fill="${c}"/><ellipse cx="25.6" cy="-54" rx="1.4" ry="1.7" fill="${OL}" ${NS_}/></g>`;
 return g+`</g>`}
const DEERA={c:'#8a6446',l:'#f4eee2'},DEERD={c:'#b08a62',l:'#f4eee2',big:.85};
const hare21=()=>`<ellipse cx="2" cy="1" rx="14" ry="3" fill="#b4c4d2" opacity=".6" ${NS_}/><ellipse cx="2" cy="-8" rx="12" ry="9" fill="#fbf9f3"/><circle cx="-8" cy="-15" r="7" fill="#fbf9f3"/><path d="M-11,-20 Q-14,-34 -9,-34 Q-6,-30 -7,-20Z M-6,-20 Q-4,-34 0,-32 Q0,-26 -3,-19Z" fill="#fbf9f3"/><path d="M-12,-30 Q-11,-34 -9,-34 Q-8,-32 -8,-30Z M-2,-29 Q-1,-32 0,-32 Q0,-30 -1,-28Z" fill="#3d3833" ${NS_}/><circle cx="-10" cy="-16" r="1.4" fill="${OL}" ${NS_}/><circle cx="-14.4" cy="-13.5" r="1" fill="#e8a0a0" ${NS_}/><circle cx="14" cy="-9" r="3" fill="#fbf9f3"/>`;

/* ================= 4. 物件與干擾物（12 種 × 4 個） ================= */
Object.assign(ART,{
 /* 雪鞋：木框水滴形＋皮繩網＋腳的綁帶 */
 snowshoe21:`<g transform="rotate(-18)"><path d="M0,-21 Q12,-20 11,-2 Q10,12 3,20 L-3,20 Q-10,12 -11,-2 Q-12,-20 0,-21Z" fill="#efe4cc" stroke="${OL}" stroke-width="2.2"/><path d="M0,-21 Q12,-20 11,-2 Q10,12 3,20 L-3,20 Q-10,12 -11,-2 Q-12,-20 0,-21Z" fill="none" stroke="${WOOD}" stroke-width="2.2"/>`+
  `<path d="M-8,-14 L8,6 M-10,-4 L6,16 M-4,-19 L10,-2 M8,-14 L-8,6 M10,-4 L-6,16 M4,-19 L-10,-2" fill="none" stroke="#8a5a32" stroke-width="1"/><rect x="-7" y="-5" width="14" height="7" rx="2" fill="#6a4a30" stroke-width="1.3"/><path d="M-7,-1.5 H7" fill="none" stroke="#c4473c" stroke-width="1.2"/></g>`,
 /* 雪橇鈴：彎彎的皮帶串著五顆銅鈴 */
 bells21:`<path d="M-20,-6 Q0,10 20,-6" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M-20,-6 Q0,10 20,-6" fill="none" stroke="#8a4a2a" stroke-width="4.6" stroke-linecap="round"/>`+
  [[-14,-1],[-7,3.6],[0,5],[7,3.6],[14,-1]].map(([x,y])=>`<circle cx="${x}" cy="${y+3}" r="4.6" fill="#e8b84a" stroke-width="1.4"/><path d="M${x-3.4},${y+3.6} H${x+3.4}" fill="none" stroke="#b08020" stroke-width="1"/><circle cx="${x}" cy="${y+5}" r="1" fill="${OL}" ${NS_}/><circle cx="${x-1.4}" cy="${y+1.4}" r="1" fill="#fff6c8" ${NS_}/>`).join(''),
 /* 煤油提燈：紅色鐵框、玻璃燈罩、提把、小火苗 */
 lantern21:`<path d="M-8,-14 Q0,-26 8,-14" fill="none" stroke-width="1.8"/><rect x="-9" y="-15" width="18" height="4" rx="1.6" fill="#c4473c"/><path d="M-7,-11 Q-10,-2 -7,7 H7 Q10,-2 7,-11Z" fill="#f6efd8"/><path d="M0,-6 Q-3,-1 0,3 Q3,-1 0,-6Z" fill="#f2a03a" stroke-width="1"/>`+
  `<path d="M-6,-11 V7 M6,-11 V7" fill="none" stroke="#c4473c" stroke-width="1.6"/><path d="M-12,7 H12 L10,15 H-10Z" fill="#c4473c"/><circle cx="9" cy="11" r="2" fill="#e0b44a" stroke-width="1"/>`,
 /* 毛皮帽：白色圓筒毛帽（毛茸茸） */
 /* 毛皮帽（使用者選 5B）：灰色護耳毛帽 */
 furhat21:`<path d="M-18,6 Q-20,-10 -12,-6 L-12,2Z M18,6 Q20,-10 12,-6 L12,2Z" fill="#8a8f96"/><path d="M-13,2 Q-13,-17 0,-17 Q13,-17 13,2Z" fill="#6a6f78"/><path d="M-9,-12 q2,-2 4,0 M2,-14 q2,-2 4,0" fill="none" stroke="#8a8f96" stroke-width="1.1"/><path d="M-16,8 Q0,2 16,8 L16,2 Q0,-4 -16,2Z" fill="#a8aeb4"/>`+`<path d="M-15,4 q1.5,-2 3,0 q1.5,-2 3,0 q1.5,-2 3,0 q1.5,-2 3,0 q1.5,-2 3,0 q1.5,-2 3,0 q1.5,-2 3,0 q1.5,-2 3,0 q1.5,-2 3,0 q1.5,-2 3,0" fill="none" stroke="#8a8f96" stroke-width="1"/>`,
 /* 狗狗骨頭玩具：米白骨頭＋紅色蝴蝶結 */
 bone21:`<g transform="rotate(-20)"><path d="M-12,-4 Q-15,-11 -19,-8 Q-23,-5 -19,-1 Q-23,3 -19,6 Q-15,9 -12,3 H12 Q15,9 19,6 Q23,3 19,-1 Q23,-5 19,-8 Q15,-11 12,-4Z" fill="#f4ead2"/><path d="M-10,-1 H10" fill="none" stroke="#d8c8a4" stroke-width="1.4"/><path d="M-3,-5 L3,5 M3,-5 L-3,5" fill="none" stroke="#c4473c" stroke-width="2.4" stroke-linecap="round"/><circle cx="0" cy="0" r="2" fill="#c4473c" stroke-width="1"/></g>`,
 /* 木雕小馴鹿：淺木頭色、紅色鞍布、小鹿角 */
 deertoy21:`<path d="M-12,-1 L-12,12 M-6,-1 L-6,12 M6,-1 L6,12 M11,-1 L11,12" fill="none" stroke="${OL}" stroke-width="4.6" stroke-linecap="round"/><path d="M-12,-1 L-12,12 M-6,-1 L-6,12 M6,-1 L6,12 M11,-1 L11,12" fill="none" stroke="#e3c08a" stroke-width="2.6" stroke-linecap="round"/>`+
  `<rect x="-15" y="-7" width="29" height="10" rx="4" fill="#e3c08a"/><path d="M-6,-7 H6 V3 H-6Z" fill="#c4473c" stroke-width="1.2"/><path d="M-4,-4 h8 M-4,0 h8" fill="none" stroke="#fbf6ea" stroke-width="1"/><path d="M9,-5 L13,-15 Q15,-18 19,-15 L20,-11 Q17,-9 15,-9 L14,-4Z" fill="#e3c08a"/><path d="M14,-16 L12,-22 M12,-20 L9,-21 M17,-16 L19,-22 M18.5,-20 L21,-21" fill="none" stroke="#8a5a32" stroke-width="1.6" stroke-linecap="round"/><circle cx="16.5" cy="-13" r=".9" fill="${OL}" ${NS_}/><path d="M-15,-4 l-4,-3" fill="none" stroke-width="2"/>`,
 /* 北歐花紋毛線襪：一雙紅底白花紋 */
 socks21:[[-7,0,'#c4473c'],[6,3,'#c4473c']].map(([x,y,c])=>`<g transform="translate(${x},${y})"><path d="M-5,-17 H5 V3 Q5,7 9,8 L12,9 Q15,11 13,14 Q11,16 6,15 L-3,13 Q-6,12 -5,7Z" fill="${c}"/><path d="M-5,-17 H5 V-13 H-5Z" fill="#fbf6ea"/><path d="M-5,-8 L-2.5,-10.5 L0,-8 L2.5,-10.5 L5,-8" fill="none" stroke="#fbf6ea" stroke-width="1.2"/><circle cx="0" cy="-3" r="1.2" fill="#fbf6ea" ${NS_}/><path d="M9,8 Q15,10 13,14 Q11,16 6,15Z" fill="#fbf6ea" stroke-width="1"/></g>`).join(''),
 /* 伐木小斧：木柄＋銀色斧頭 */
 axe21:`<g transform="rotate(28)"><path d="M0,-18 V20" fill="none" stroke="${OL}" stroke-width="6.6" stroke-linecap="round"/><path d="M0,-18 V20" fill="none" stroke="${WOOD2}" stroke-width="4" stroke-linecap="round"/><path d="M-2,-18 Q-16,-21 -17,-10 Q-16,-4 -2,-8Z" fill="#b4bcc4"/><path d="M-14,-17 Q-16,-12 -15,-8" fill="none" stroke="#e8eef2" stroke-width="1.8" stroke-linecap="round"/><rect x="-2.4" y="-21" width="6" height="14" rx="1.4" fill="#7a828c"/><path d="M-1.6,14 H1.6" fill="none" stroke="#c4473c" stroke-width="3"/></g>`,
 /* 樺樹皮籃：白色樺樹皮編的籃子（黑色斑紋）＋提把 */
 basket21:`<path d="M-13,-4 Q-14,-20 0,-20 Q14,-20 13,-4" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-13,-4 Q-14,-20 0,-20 Q14,-20 13,-4" fill="none" stroke="#efe8da" stroke-width="2.6" stroke-linecap="round"/><path d="M-17,-5 H17 L14,13 H-14Z" fill="#efe8da"/>`+
  `<path d="M-16,1 H16 M-15,7 H15 M-10,-5 L-9,13 M-3,-5 V13 M3,-5 V13 M10,-5 L9,13" fill="none" stroke="#c9bfae" stroke-width="1.1"/><path d="M-12,-2 h3 M5,3 h4 M-7,9 h3 M9,10 h2" fill="none" stroke="#3d3833" stroke-width="1.6" stroke-linecap="round"/>`,
 /* 烤香腸串：木籤串兩條烤得焦焦的香腸 */
 sausage21:`<g transform="rotate(-30)"><path d="M0,-22 V22" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M0,-22 V22" fill="none" stroke="#d8b078" stroke-width="2" stroke-linecap="round"/>`+
  [-10,5].map(y=>`<rect x="-5" y="${y-6}" width="10" height="13" rx="5" fill="#b8553a"/><path d="M-3,${y-3} l6,2 M-3,${y+1} l6,2" fill="none" stroke="#7a3020" stroke-width="1.2"/><path d="M-3,${y-4} V${y+4}" fill="none" stroke="#e08a6a" stroke-width="1.2" stroke-linecap="round"/>`).join('')+`</g>`});
Object.assign(DECOY,{
 /* 干擾物（使用者選 3C）：藤編橢圓坐墊 */ racket21:`<g transform="rotate(-18)"><ellipse rx="11" ry="20" fill="#d9b878"/><ellipse rx="7" ry="14" fill="none" stroke="#a8803a" stroke-width="1.4"/><ellipse rx="3.6" ry="8" fill="none" stroke="#a8803a" stroke-width="1.4"/><path d="M0,-20 V20 M-11,0 H11" fill="none" stroke="#a8803a" stroke-width="1"/></g>`,
 beads21:`<path d="M-20,-6 Q0,10 20,-6" fill="none" stroke="#8a6a4a" stroke-width="1.4"/>`+[[-16,-3],[-10,1.6],[-4,4],[2,4.4],[8,2.6],[14,-1]].map(([x,y],i)=>`<circle cx="${x}" cy="${y+1}" r="3.6" fill="${i%2?'#c99a5b':'#a8703f'}" stroke-width="1.2"/>`).join(''),
 /* 干擾物（使用者選 5C）：玻璃罐蠟燭 */ kettle21:`<path d="M-10,-12 Q-12,0 -10,12 H10 Q12,0 10,-12Z" fill="#f6efd8"/><rect x="-5" y="0" width="10" height="11" fill="#fbf6ea" stroke-width="1.2"/><path d="M0,-1 q-3,-4 0,-8 q3,4 0,8Z" fill="#f2a03a" stroke-width="1"/><path d="M-11,-12 H11 M-11,-16 H11 V-12 H-11Z" fill="#c4473c"/>`,
 /* 干擾物（使用者選 6B）：灰色毛線帽（沒有護耳） */ yarn21:`<path d="M-13,4 Q-13,-17 0,-17 Q13,-17 13,4Z" fill="#6a6f78"/><rect x="-14" y="0" width="28" height="6" rx="2" fill="#8a8f96"/><path d="M-8,-10 v8 M-3,-13 v11 M2,-13 v11 M7,-10 v8" fill="none" stroke="#545862" stroke-width="1"/><circle cx="0" cy="-19" r="3.6" fill="#8a8f96"/>`,
 twig21:`<g transform="rotate(-20)"><path d="M-20,2 L18,-2 M2,0 L12,-10" fill="none" stroke="${OL}" stroke-width="5.4" stroke-linecap="round"/><path d="M-20,2 L18,-2 M2,0 L12,-10" fill="none" stroke="#f2efe6" stroke-width="3.2" stroke-linecap="round"/><path d="M-14,1.4 h3 M-4,.6 h2 M8,-1 h3 M7,-6 l2,-1" fill="none" stroke="#3d3833" stroke-width="1.4" stroke-linecap="round"/></g>`,
 horse21:`<path d="M-17,10 Q0,18 17,10" fill="none" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M-17,10 Q0,18 17,10" fill="none" stroke="#c4473c" stroke-width="2.4" stroke-linecap="round"/><path d="M-10,0 L-12,11 M8,0 L10,11" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M-10,0 L-12,11 M8,0 L10,11" fill="none" stroke="#d6b07a" stroke-width="2.2" stroke-linecap="round"/>`+
  `<rect x="-13" y="-6" width="24" height="9" rx="4" fill="#d6b07a"/><path d="M8,-4 L12,-15 Q15,-18 19,-14 L19,-10 L14,-9 L13,-3Z" fill="#d6b07a"/><path d="M11,-14 Q8,-10 9,-5" fill="none" stroke="#7a5235" stroke-width="2.2"/><circle cx="15.5" cy="-13" r=".9" fill="${OL}" ${NS_}/><path d="M-13,-3 Q-18,-2 -18,4" fill="none" stroke="#7a5235" stroke-width="2.2"/>`,
 /* 干擾物（使用者選 9B）：紅色花紋連指手套一雙 */ sleeve21:`<g transform="translate(-6,0)">`+`<path d="M-7,12 L-8,-2 Q-9,-14 0,-14 Q8,-14 7,-3 L9,-6 Q13,-9 14,-5 Q15,-1 9,4 L8,12Z" fill="#c4473c"/><rect x="-9" y="8" width="19" height="7" rx="2" fill="#fbf6ea"/><path d="M-6,-6 l3,-3 l3,3 l3,-3" fill="none" stroke="#fbf6ea" stroke-width="1.2"/>`+`</g><g transform="translate(7,3)">`+`<path d="M-7,12 L-8,-2 Q-9,-14 0,-14 Q8,-14 7,-3 L9,-6 Q13,-9 14,-5 Q15,-1 9,4 L8,12Z" fill="#c4473c"/><rect x="-9" y="8" width="19" height="7" rx="2" fill="#fbf6ea"/><path d="M-6,-6 l3,-3 l3,3 l3,-3" fill="none" stroke="#fbf6ea" stroke-width="1.2"/>`+`</g>`,
 /* 干擾物（使用者選 10B）：小鋤頭 */ mallet21:`<g transform="rotate(28)"><path d="M0,-16 V20" fill="none" stroke="${OL}" stroke-width="6.6" stroke-linecap="round"/><path d="M0,-16 V20" fill="none" stroke="#c99a5b" stroke-width="4" stroke-linecap="round"/><path d="M-2,-18 L-16,-12 L-15,-6 L-2,-12Z" fill="#9aa2aa"/></g>`,
 bamboo21:`<path d="M-13,-4 Q-14,-20 0,-20 Q14,-20 13,-4" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-13,-4 Q-14,-20 0,-20 Q14,-20 13,-4" fill="none" stroke="#d8b878" stroke-width="2.6" stroke-linecap="round"/><path d="M-17,-5 H17 L14,13 H-14Z" fill="#d8b878"/><path d="M-16,0 H16 M-15,5 H15 M-14,10 H14 M-12,-5 L-8,13 M-4,-5 L0,13 M4,-5 L8,13 M12,-5 L14,8" fill="none" stroke="#a8884a" stroke-width="1.1"/>`,
 /* 干擾物（使用者選 12D）：烤馬鈴薯串 */ carrot21:`<g transform="rotate(-30)"><path d="M0,-22 V22" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M0,-22 V22" fill="none" stroke="#d8b078" stroke-width="2" stroke-linecap="round"/>`+[-10,5].map(y=>`<ellipse cx="0" cy="${y}" rx="6.5" ry="6" fill="#d9a35f"/><circle cx="-2" cy="${y-2}" r=".9" fill="#8a5a32" ${NS_}/><circle cx="3" cy="${y+2}" r=".9" fill="#8a5a32" ${NS_}/>`).join('')+`</g>`,
 /* 干擾物（使用者選 1C）：紫色五指手套（四指＋大拇指） */ teacosy21:`<path d="M-8,12 L-9,-2 L-9,-12 Q-7,-15 -5,-12 L-5,-6 L-4,-15 Q-2,-17 0,-15 L0,-6 L1,-15 Q3,-17 5,-15 L5,-6 L6,-12 Q8,-14 9,-12 L9,-2 L11,-6 Q13,-8 15,-6 Q15,-2 9,4 L8,12Z" fill="#9a6fa8"/><rect x="-10" y="8" width="19" height="7" rx="2" fill="#fbf6ea"/><path d="M0,1 c-2,-3 -6,-1 -4,2 l4,4 4,-4 c2,-3 -2,-5 -4,-2z" fill="#fbf6ea" stroke-width="1"/>`});
/* 干擾物（使用者選 2D）：戴藍色毛線帽的小雪人 */
DECOY.snowB21=`<circle cy="7" r="9" fill="#fbf7ef"/><circle cy="-6" r="6.5" fill="#fbf7ef"/><path d="M-6.5,-9 Q-6,-17 0,-17 Q6,-17 6.5,-9Z" fill="#3f6a8a"/><circle cy="-18" r="2" fill="#fbf6ea" stroke-width="1"/><circle cx="-2" cy="-6" r=".9" fill="${OL}" ${NS_}/><circle cx="2" cy="-6" r=".9" fill="${OL}" ${NS_}/><path d="M0,-4 l5,1 l-5,1Z" fill="#e8823a" stroke-width=".8"/>`;
const SCL=(o,t)=>Object.entries(t).forEach(([k,v])=>{if(o[k])o[k]=`<g transform="scale(${v})">${o[k]}</g>`});
SCL(ART,{snowshoe21:.92,bells21:.9,lantern21:1.05,furhat21:1,bone21:.92,deertoy21:.98,socks21:.98,axe21:.92,basket21:.98,sausage21:.92});
SCL(DECOY,{racket21:.92,beads21:.9,kettle21:1,yarn21:.95,twig21:.92,horse21:.98,sleeve21:.95,mallet21:.92,bamboo21:.98,carrot21:.9,teacosy21:.95});
/* 老朋友：愛心毛線手套、戴帽小雪人（第 3 關）——跟著第 10 關一起載入時 typeOf 可能還拿不到，自己寫一份後備 */
if(!ART.mitten)ART.mitten=`<path d="M-7,12 L-8,-2 Q-9,-14 0,-14 Q8,-14 7,-3 L9,-6 Q13,-9 14,-5 Q15,-1 9,4 L8,12Z" fill="#9a6fa8"/><rect x="-9" y="8" width="19" height="7" rx="2" fill="#fbf6ea"/><path d="M0,-1 c-2,-3 -6,-1 -4,2 l4,4 4,-4 c2,-3 -2,-5 -4,-2z" fill="#fbf6ea" stroke-width="1"/>`;
if(!ART.snowman)ART.snowman=`<circle cy="7" r="9" fill="#fbf7ef"/><circle cy="-6" r="6.5" fill="#fbf7ef"/><rect x="-5" y="-20" width="10" height="9" fill="${OL}"/><rect x="-8" y="-12.5" width="16" height="2.6" rx="1" fill="${OL}"/><path d="M-5,-14.5 H5" fill="none" stroke="#c4473c" stroke-width="1.6"/><path d="M0,-5.5 l6.5,1.6 l-6.5,1.2Z" fill="#e07a32" stroke-width="1"/><g fill="${OL}" stroke="none"><circle cx="-2.6" cy="-8" r="1"/><circle cx="1.8" cy="-8" r="1"/><circle cy="4" r="1.1"/><circle cy="8.5" r="1.1"/></g><path d="M-8,4 L-15,-2 M8,4 L15,-1" fill="none" stroke="#7a5235" stroke-width="1.6"/>`;
const OLD={mitten:{id:'mitten',name:'愛心毛線手套',short:'手套',r:14,rot:30},snowman:{id:'snowman',name:'戴帽小雪人',short:'小雪人',r:15,rot:6}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const TYPES=[
 old('mitten',['station21','creek21','pupW21','rideE21']),old('snowman',['creek21','station21','rideE21','iceW21']),
 {id:'snowshoe21',name:'雪鞋',short:'雪鞋',r:16,rot:20,regions:['station21','trail21','repW21','finE21']},
 {id:'bells21',name:'雪橇鈴',short:'雪橇鈴',r:16,rot:12,regions:['repW21','deer21','trail21','station21']},
 {id:'lantern21',name:'煤油提燈',short:'提燈',r:15,rot:10,regions:['station21','deer21','iceW21','lumber21']},
 {id:'furhat21',name:'灰色護耳毛帽',short:'毛皮帽',r:15,rot:15,regions:['lumber21','finE21','station21','pupW21']},
 {id:'bone21',name:'狗狗骨頭玩具',short:'骨頭玩具',r:15,rot:25,regions:['station21','trail21','pupW21','foodE21']},
 {id:'deertoy21',name:'木雕小馴鹿',short:'小馴鹿',r:15,rot:10,regions:['deer21','finE21','rideE21','trail21']},
 {id:'socks21',name:'北歐花紋毛線襪',short:'毛線襪',r:15,rot:15,regions:['station21','lumber21','repW21','foodE21']},
 {id:'axe21',name:'伐木小斧',short:'小斧',r:16,rot:20,regions:['lumber21','repW21','station21','trail21']},
 {id:'basket21',name:'樺樹皮籃',short:'樺樹皮籃',r:15,rot:10,regions:['deer21','lumber21','iceW21','trail21']},
 {id:'sausage21',name:'烤香腸串',short:'香腸串',r:15,rot:20,regions:['trail21','iceW21','finE21','lumber21']}];
LEVELS[N].types=TYPES;
/* BORROW：不借（使用者確認） */

/* ================= 5. 地形：結冰小溪、木橋、步道、圍欄 ================= */
const CREEK=[[-120,1140],[220,1160],[480,1150],[700,1180],[900,1250],[1100,1230],[1300,1190],[1500,1260],[1700,1320],[1900,1290],[2220,1330],[2700,1350]]; /* 加寬：東端延伸到場景外 */
const CW=74; /* 小溪半寬 */
const creekY=x=>{for(let i=1;i<CREEK.length;i++){const[a,b]=CREEK[i-1],[c,d]=CREEK[i];if(x<=c){const t=(x-a)/(c-a),u=(1-Math.cos(t*Math.PI))/2;return b+(d-b)*u}}return CREEK[CREEK.length-1][1]};
const onIce=(x,y,m=0)=>Math.abs(y-creekY(x))<CW+m;
const BR=[1000,1720]; /* 兩座木橋的 x */
const onBridge=(x,y)=>BR.some(b=>Math.abs(x-b)<44&&Math.abs(y-creekY(b))<CW+46);
const POND={cx:560,cy:1180,rx:122,ry:40};const inPond=(x,y,m=0)=>((x-POND.cx)/(POND.rx+m))**2+((y-POND.cy)/(POND.ry+m))**2<1;
WATERFN[N]=(x,y)=>(onIce(x,y,8)||inPond(x,y,8))&&!onBridge(x,y);
const LODGE=[1350,780],PEN={cx:1790,cy:1830,rx:210,ry:118};
const inPen=(x,y,k=1)=>((x-PEN.cx)/(PEN.rx*k))**2+((y-PEN.cy)/(PEN.ry*k))**2<1;
Object.assign(REG,{station21:{x:760,y:560,w:1240,h:480},creek21:{x:640,y:1060,w:1420,h:380},lumber21:{x:660,y:1480,w:560,h:640},
 deer21:{x:1500,y:1480,w:560,h:640},trail21:{x:700,y:2120,w:1340,h:330},mid21:{x:1180,y:1480,w:340,h:640},all21:{x:480,y:520,w:1740,h:1940},
 pupW21:{x:470,y:620,w:290,h:430},iceW21:{x:470,y:1110,w:200,h:280},repW21:{x:470,y:1520,w:250,h:620},
 finE21:{x:1990,y:580,w:240,h:250},foodE21:{x:2000,y:960,w:230,h:200},rideE21:{x:2030,y:1560,w:200,h:600}});
H.SCREG[N]=['station21','creek21','lumber21','deer21','trail21','mid21','pupW21','iceW21','repW21','finE21','foodE21','rideE21'];

function ground(){let s='';const S=H.SCENES[N],GX=S.x0-500,GW=S.x1-S.x0+1000;
 s+=`<defs><linearGradient id="sky21" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b9cfe2"/><stop offset=".6" stop-color="#ead6c4"/><stop offset="1" stop-color="#f6d6b2"/></linearGradient></defs>`;
 s+=`<style>.howl21 .hd21{animation:howl21 1.9s ease-in-out;transform-box:fill-box;transform-origin:0% 90%}@keyframes howl21{0%,100%{transform:rotate(0)}22%,78%{transform:rotate(-32deg)}}</style>`;
 s+=`<rect x="${GX}" y="-400" width="${GW}" height="${S.y1+900}" fill="#f8f2e8" ${NS_}/>`;
 s+=`<rect x="${GX}" y="-400" width="${GW}" height="800" fill="url(#sky21)" ${NS_}/>`;
 /* 午後的太陽（西邊斜斜的） */
 s+=`<circle cx="760" cy="230" r="70" fill="#ffe7b8" opacity=".5" ${NS_}/><circle cx="760" cy="230" r="34" fill="#fff1cc" ${NS_}/>`;
 [[1050,110,.9],[1500,60,.8],[1880,150,1],[1250,200,.7]].forEach(([x,y,k])=>s+=`<g opacity=".7">${T(x,y,k,swirl())}</g>`);
 /* 遠山 */
 const peak=(x,y,w,h,c,cap)=>`<path d="M${x-w},${y} L${f(x-w*.35)},${f(y-h*.7)} L${x},${y-h} L${f(x+w*.4)},${f(y-h*.62)} L${x+w},${y}Z" fill="${c}"/><path d="M${x},${y-h} L${f(x+w*.4)},${f(y-h*.62)} L${x+w},${y} L${f(x+w*.15)},${y}Z" fill="#8c90b0" ${NS_} opacity=".35"/><path d="M${f(x-w*.35)},${f(y-h*.7)} L${x},${y-h} L${f(x+w*.4)},${f(y-h*.62)} L${f(x+w*.22)},${f(y-h*.52)} L${f(x+w*.06)},${f(y-h*.6)} L${f(x-w*.12)},${f(y-h*.5)}Z" fill="${cap}"/>`;
 [[350,400,300,300],[900,400,340,340],[1500,400,380,380],[2100,400,320,300],[2600,400,300,280]].forEach(([x,y,w,h])=>s+=`<g opacity=".55">${peak(x,y,w,h,'#c6c3d8','#f4f0f4')}</g>`);
 [[620,430,260,200],[1200,430,300,240],[1820,430,280,210],[2400,430,260,190],[100,430,260,190]].forEach(([x,y,w,h])=>s+=peak(x,y,w,h,'#a7adc4','#f6f3f2'));
 /* 雪原上緣＋最北的雪松林（地面層，一排排） */
 s+=`<path d="M${GX},440 Q600,420 900,436 Q1200,416 1500,434 Q1800,418 2100,432 Q2400,420 ${GX+GW},432 V${S.y1+500} H${GX}Z" fill="#f8f2e8"/>`;
 const tree=(x,y,k)=>`<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><path d="M0,-70 L14,-44 L7,-44 L20,-22 L10,-22 L24,-4 L-24,-4 L-10,-22 L-20,-22 L-7,-44 L-14,-44Z" fill="#3f5d48"/><path d="M0,-70 L7,-57 L2,-55 L-3,-52 L-7,-57Z M-7,-44 L-1,-40 L7,-44Z M-10,-22 L-2,-18 L10,-22Z" fill="${SNOW}" stroke-width="1.2"/><rect x="-3" y="-4" width="6" height="6" fill="#6a4a30"/></g>`;
 const rows=[];for(let row=0;row<3;row++)for(let x=GX+20;x<GX+GW;x+=sr(34,58))rows.push([x+sr(-10,10),466+row*26+sr(-6,6),.7+row*.12+sr(-.05,.08)]);
 rows.sort((a,b)=>a[1]-b[1]).forEach(([x,y,k])=>s+=tree(x,y,k));
 /* 暖暖的午後光（淡橘色大片） */
 [[1350,760,520,180],[900,1800,360,220],[1800,1800,360,220],[1350,2300,520,160]].forEach(([x,y,a,b])=>s+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#ffe2c0" opacity=".28" ${NS_}/>`);
 /* 雪地的淡影 */
 for(let i=0;i<80;i++){const x=sr(GX,GX+GW),y=sr(560,S.y1+300);s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sr(40,120))}" ry="${f(sr(10,26))}" fill="${pk(['#eee6da','#f2ebe0','#e9e4dc'])}" ${NS_} opacity=".8"/>`}
 /* 步道（被踩實的雪路，不畫框線）：南邊雪橇道 → 營火 → 兩座橋 → 驛站 */
 const P=[[[1350,2560],[1350,2300],[1360,2000],[1340,1700],[1300,1520],[1120,1440],[1000,1330],[1000,1100],[1080,960],[1250,880]],[[1340,1700],[1480,1560],[1640,1460],[1720,1360],[1720,1120],[1600,980],[1450,880]],[[1000,1440],[860,1560],[820,1700]],[[1640,1460],[1700,1620]],[[820,1700],[700,1780],[640,1850]],[[1720,1140],[1900,1120],[2040,1130]],[[1700,1620],[1900,1700],[2030,1740]],[[760,1010],[660,930]]];
 P.forEach((pts,k)=>{const d='M'+chaikin(pts,3).map(p=>p.map(f).join(',')).join(' L');s+=`<path d="${d}" fill="none" stroke="#efe6d8" stroke-width="${k?52:66}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><path d="${d}" fill="none" stroke="#f9f5ee" stroke-width="${k?26:34}" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`});
 /* 雪橇道：兩條平行的滑痕，從南邊一路往北 */
 {const d='M'+chaikin([[1330,2560],[1330,2300],[1345,2000],[1325,1700],[1290,1520]],3).map(p=>p.map(f).join(',')).join(' L');s+=`<g transform="translate(-9,0)"><path d="${d}" fill="none" stroke="#d8d2c8" stroke-width="2.4"/></g><g transform="translate(9,0)"><path d="${d}" fill="none" stroke="#d8d2c8" stroke-width="2.4"/></g>`}
 /* 起跑線：驛站東邊一條踩實的雪道 */
 s+=`<path d="M1520,900 Q1760,880 2080,900" fill="none" stroke="#efe6d8" stroke-width="70" stroke-linecap="round"/><path d="M1540,902 Q1760,884 2080,904" fill="none" stroke="#d8d2c8" stroke-width="2" stroke-dasharray="14 10"/>`;
 /* 結冰小溪 */
 {const pts=[];for(let x=CREEK[0][0];x<=CREEK[CREEK.length-1][0];x+=20)pts.push([x,creekY(x)]);
  const up=pts.map(([x,y])=>[x,y-CW]),dn=pts.map(([x,y])=>[x,y+CW]).reverse(),poly=up.concat(dn);
  const d=k=>'M'+pts.map(([x,y])=>[x,y-CW*k]).map(p=>p.map(f).join(',')).join(' L')+' L'+pts.slice().reverse().map(([x,y])=>[x,y+CW*k]).map(p=>p.map(f).join(',')).join(' L')+'Z';
  s+=`<path d="${d(1.18)}" fill="#e6edf0" ${NS_}/><path d="${d(1)}" fill="#bfdbe8" stroke-width="2.2"/><path d="${d(.7)}" fill="#cfe6ef" ${NS_}/>`;
  for(let i=0;i<46;i++){const x=sr(CREEK[0][0]+40,CREEK[CREEK.length-1][0]-40),y=creekY(x)+sr(-CW*.7,CW*.7);s+=`<path d="M${f(x)},${f(y)} l${f(sr(18,40))},${f(sr(-4,4))}" fill="none" stroke="#fff" stroke-width="${f(sr(1.6,3))}" stroke-linecap="round" opacity=".85"/>`}
  for(let i=0;i<16;i++){const x=sr(CREEK[0][0]+40,CREEK[CREEK.length-1][0]-40),y=creekY(x)+sr(-CW*.6,CW*.6);s+=`<path d="M${f(x)},${f(y)} l${f(sr(6,12))},${f(sr(4,9))} l${f(sr(6,12))},${f(sr(-6,2))} M${f(x+8)},${f(y+5)} l${f(sr(-4,4))},${f(sr(6,10))}" fill="none" stroke="#8fb6c8" stroke-width="1.2"/>`}
  /* 岸邊的雪堆（上下兩條淡淡的雪簷） */
  s+=`<path d="M${pts.map(([x,y])=>`${f(x)},${f(y-CW-4)}`).join(' L')}" fill="none" stroke="${SNOW}" stroke-width="12" stroke-linecap="round"/><path d="M${pts.map(([x,y])=>`${f(x)},${f(y-CW-4)}`).join(' L')}" fill="none" stroke="#2b2420" stroke-width="1.6" stroke-dasharray="40 26" opacity=".35"/>`;
  s+=`<path d="M${pts.map(([x,y])=>`${f(x)},${f(y+CW+4)}`).join(' L')}" fill="none" stroke="${SNOW}" stroke-width="10" stroke-linecap="round"/>`;}
 /* 加寬：西邊溪尾結冰的小水塘（冰釣小屋）、東邊比賽雪道＋終點線、馴鹿雪橇體驗道、西南雪橇修理工坊的木屑 */
 {const P=POND,e=k=>`<ellipse cx="${P.cx}" cy="${P.cy}" rx="${f(P.rx*k)}" ry="${f(P.ry*k)}"`;s+=`${e(1.12)} fill="#e6edf0" ${NS_}/>${e(1)} fill="#bfdbe8" stroke-width="2.2"/>${e(.7)} fill="#cfe6ef" ${NS_}/>`;
  [[480,1172,30],[540,1196,24],[600,1166,36]].forEach(([x,y,l])=>s+=`<path d="M${x},${y} l${l},-2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`)}
 {const d='M2060,902 Q2210,900 2215,830 Q2215,762 2120,760 L1990,762';s+=`<path d="${d}" fill="none" stroke="#efe6d8" stroke-width="56" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d8d2c8" stroke-width="2" stroke-dasharray="14 10"/>`;
  for(let i=0;i<6;i++)for(let j=0;j<2;j++)s+=`<rect x="${2066+j*8}" y="${736+i*8}" width="8" height="8" fill="${(i+j)%2?'#3d3833':'#fbf9f3'}" ${NS_}/>`;s+=`<rect x="2066" y="736" width="16" height="48" fill="none" stroke-width="1.2"/>`}
 s+=`<ellipse cx="2130" cy="1760" rx="96" ry="34" fill="none" stroke="#efe6d8" stroke-width="28"/><ellipse cx="2130" cy="1760" rx="96" ry="34" fill="none" stroke="#d8d2c8" stroke-width="1.4" stroke-dasharray="10 8"/>`;
 s+=`<ellipse cx="575" cy="1850" rx="120" ry="40" fill="#e8d8bc" opacity=".8" ${NS_}/>`;
 /* 兩座木橋（南北向，跨過小溪） */
 BR.forEach(bx=>{const by=creekY(bx),y0=by-CW-34,y1=by+CW+30;
  s+=`<path d="M${bx-40},${y0} H${bx+40} V${y1} H${bx-40}Z" fill="#000" opacity=".1" ${NS_} transform="translate(6,6)"/>`;
  s+=`<rect x="${bx-38}" y="${y0}" width="76" height="${y1-y0}" fill="${LOG2}" stroke-width="2"/>`;
  let pl='';for(let y=y0+10;y<y1;y+=11)pl+=`M${bx-38},${y} H${bx+38} `;s+=`<path d="${pl}" fill="none" stroke="#8a5a32" stroke-width="1.3"/>`;
  [[bx-38],[bx+38]].forEach(([x])=>{s+=`<path d="M${x},${y0-12} V${y1}" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M${x},${y0-12} V${y1}" fill="none" stroke="${LOG}" stroke-width="4.4" stroke-linecap="round"/>`;
   for(let y=y0;y<=y1;y+=48)s+=`<rect x="${x-5}" y="${y-18}" width="10" height="20" rx="2" fill="${LOG}" stroke-width="1.6"/><path d="M${x-5},${y-18} h10" stroke="${SNOW}" stroke-width="3"/>`});
  s+=`<path d="M${bx-36},${y0+3} H${bx+36}" stroke="${SNOW}" stroke-width="4"/>`});
 /* 伐木場的木屑地 */
 s+=`<ellipse cx="900" cy="1720" rx="230" ry="150" fill="#e8d8bc" opacity=".8" ${NS_}/>`;
 for(let i=0;i<40;i++){const x=900+sr(-200,200),y=1720+sr(-120,120);s+=`<path d="M${f(x)},${f(y)} l${f(sr(-5,5))},${f(sr(2,5))}" fill="none" stroke="#c49a6a" stroke-width="1.6" stroke-linecap="round"/>`}
 /* 馴鹿圍欄：裡面被踩過的雪地＋北半邊的柵欄（南半邊是 sprite，才會擋在馴鹿前面） */
 s+=`<ellipse cx="${PEN.cx}" cy="${PEN.cy}" rx="${PEN.rx}" ry="${PEN.ry}" fill="#ece2d2" ${NS_}/>`;
 for(let i=0;i<30;i++){const a=sr(0,6.28),k=sr(0,.85),x=PEN.cx+Math.cos(a)*PEN.rx*k,y=PEN.cy+Math.sin(a)*PEN.ry*k;s+=`<path d="M${f(x)},${f(y)} q2,-3 4,0" fill="none" stroke="#c9b89a" stroke-width="1.4"/>`}
 s+=fenceArc(Math.PI,2*Math.PI,true);
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round">${s}</g>`}
/* 圍欄的一段（a0～a1 弧度）。gate：西邊留門口（a≈π） */
function fenceArc(a0,a1,inGround,ox=0,oy=0){let s='';const pts=[],st=(a1-a0)/(inGround?10:2);for(let a=a0;a<=a1+.001;a+=st){if(Math.abs(a-Math.PI)<.18)continue;pts.push([PEN.cx+Math.cos(a)*PEN.rx-ox,PEN.cy+Math.sin(a)*PEN.ry-oy])}
 for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c,d]=pts[i];if(Math.hypot(c-a,d-b)>120)continue;s+=`<path d="M${f(a)},${f(b-26)} L${f(c)},${f(d-26)} M${f(a)},${f(b-12)} L${f(c)},${f(d-12)}" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M${f(a)},${f(b-26)} L${f(c)},${f(d-26)} M${f(a)},${f(b-12)} L${f(c)},${f(d-12)}" fill="none" stroke="${LOG2}" stroke-width="3.6" stroke-linecap="round"/>`}
 pts.forEach(([x,y])=>s+=`<rect x="${f(x-4)}" y="${f(y-36)}" width="8" height="38" rx="2" fill="${LOG}"/><path d="M${f(x-4)},${f(y-36)} h8" stroke="${SNOW}" stroke-width="3"/>`);
 return s}

/* ================= 6. 佈景美術 ================= */
const sh=(w,o=.12)=>`<ellipse cx="3" cy="1" rx="${w}" ry="${f(w*.18)}" fill="#7a8a9a" opacity="${o}" ${NS_}/>`;
/* 雪松：高高的深綠雪松，一層層積雪 */
function spruce21(k=1){const c=pk(['#3f5d48','#46634c','#3a5444']);let g=`<g transform="scale(${f(k)})">`+sh(26,.16)+`<rect x="-4" y="-12" width="8" height="13" fill="#6a4a30"/>`;
 [[28,-10,30],[24,-32,30],[20,-54,28],[15,-74,26],[10,-92,22]].forEach(([w,y,h])=>{g+=`<path d="M${-w},${y} L0,${y-h} L${w},${y}Z" fill="${c}"/><path d="M${f(-w*.75)},${f(y-h*.3)} Q${f(-w*.3)},${f(y-h*.16)} 0,${f(y-h*.34)} Q${f(w*.3)},${f(y-h*.16)} ${f(w*.75)},${f(y-h*.3)} L0,${y-h}Z" fill="${SNOW}" stroke-width="1.4"/>`});
 return g+`</g>`}
/* 樺樹：白樹幹黑斑，細細的枝（和要找的「白色樺樹枝」干擾物同色系） */
function birch21(){const h=sr(90,120);let g=sh(16)+`<path d="M-4,0 V${f(-h)} H4 V0Z" fill="#f2efe6"/>`;
 for(let y=-10;y>-h;y-=sr(10,18))g+=`<path d="M${f(sr(-4,0))},${f(y)} h${f(sr(2,4))}" stroke="#3d3833" stroke-width="2" stroke-linecap="round"/>`;
 g+=`<path d="M0,${f(-h*.55)} L-16,${f(-h*.78)} M0,${f(-h*.7)} L14,${f(-h*.9)} M0,${f(-h*.85)} L-10,${f(-h-8)}" fill="none" stroke="#8a7a6a" stroke-width="2"/>`;
 [[-16,-h*.8],[14,-h*.92],[-10,-h-8],[2,-h-4]].forEach(([x,y])=>g+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="9" ry="5" fill="${SNOW}" stroke-width="1.2"/>`);
 return g}
/* 圓木驛站主屋：圓木牆、積雪屋頂、冒煙煙囪、門口狗掌印木牌（使用者選 1D）、亮燈的窗 */
function lodge21(){const W=300,hw=150,Hw=96;let g=sh(170,.15);
 g+=`<rect x="${-hw}" y="${-Hw}" width="${W}" height="${Hw}" fill="${LOG}"/>`;
 for(let y=-Hw+12;y<0;y+=12)g+=`<path d="M${-hw},${y} H${hw}" fill="none" stroke="#7a4e2e" stroke-width="1.6"/>`;
 for(let y=-Hw+6;y<0;y+=12)[-hw,hw].forEach(x=>g+=`<circle cx="${x}" cy="${y}" r="6" fill="${LOG2}" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="2.2" fill="none" stroke="#8a5a32" stroke-width="1"/>`);
 /* 窗 */
 [-104,-60,60,104].forEach(x=>g+=`<rect x="${x-15}" y="${-70}" width="30" height="28" rx="3" fill="#ffd88a"/><path d="M${x},${-70} V${-42} M${x-15},${-56} H${x+15}" fill="none" stroke="#7a4e2e" stroke-width="2"/><rect x="${x-18}" y="${-44}" width="36" height="6" rx="2" fill="${LOG2}"/><path d="M${x-18},-44 h36" stroke="${SNOW}" stroke-width="3"/>`);
 /* 門＋狗掌印木牌 */
 g+=`<path d="M-20,0 V-58 Q0,-70 20,-58 V0Z" fill="#6a3e24"/><path d="M0,-62 V0" fill="none" stroke="#4a2a18" stroke-width="1.4"/><circle cx="9" cy="-28" r="2" fill="#e0b44a" stroke-width="1"/>`;
 g+=`<g transform="translate(0,-46)"><circle r="11" fill="#d6b07a" stroke-width="1.6"/><g fill="#6a3e24" ${NS_}><ellipse cx="0" cy="3" rx="4.4" ry="3.6"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.8" cy="-6" r="1.8"/><circle cx="1.8" cy="-6" r="1.8"/><circle cx="5" cy="-3" r="1.8"/></g></g>`;
 g+=`<path d="M-34,0 H34 L30,8 H-30Z" fill="${LOG2}"/><path d="M-34,0 H34" stroke="${SNOW}" stroke-width="3"/>`;
 /* 屋頂 */
 g+=`<path d="M${-hw-20},${-Hw+4} L${-hw+30},${-Hw-66} H${hw-30} L${hw+20},${-Hw+4}Z" fill="#8a3a2a"/><path d="M${-hw-24},${-Hw+2} Q${-hw},${-Hw-12} ${-hw+30},${-Hw-70} H${hw-30} Q${hw},${-Hw-12} ${hw+24},${-Hw+2} Q${hw},${-Hw-6} ${hw-20},${-Hw-4} Q0,${-Hw-16} ${-hw+20},${-Hw-4} Q${-hw},${-Hw-6} ${-hw-24},${-Hw+2}Z" fill="${SNOW}"/>`;
 [-130,-90,-50,-10,30,70,110].forEach(x=>g+=`<path d="M${x},${-Hw+2} q3,10 0,16 q-3,-6 0,-16Z" fill="#dff4fb" stroke="#6f9ab0" stroke-width="1.1"/>`);
 g+=`<rect x="70" y="${-Hw-96}" width="26" height="44" fill="#8a7a6e"/><path d="M68,${-Hw-96} h30" stroke="${SNOW}" stroke-width="6"/>`;
 g+=`<g fill="#fff" opacity=".85" ${NS_}>`+[0,1,2].map(i=>`<circle cx="83" cy="${-Hw-104}" r="${8+i*3}"><animate attributeName="cy" values="${-Hw-104};${-Hw-170}" dur="4s" begin="${i*1.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="4s" begin="${i*1.3}s" repeatCount="indefinite"/><animate attributeName="cx" values="83;66" dur="4s" begin="${i*1.3}s" repeatCount="indefinite"/></circle>`).join('')+`</g>`;
 return g}
/* 狗屋：紅褐小木屋＋積雪屋頂、圓門口；前面趴一隻雪橇犬（或空著，旁邊放狗碗） */
function doghouse21(withDog=true){const c=pk(['#a8452f','#8a5a32','#b8653a']);let g=sh(36);
 g+=`<rect x="-24" y="-38" width="48" height="38" fill="${c}"/><path d="M-24,-26 H24 M-24,-14 H24" fill="none" stroke="${H.shade?H.shade(c,-.25):'#6a3a22'}" stroke-width="1.2"/><path d="M-12,0 V-18 Q0,-32 12,-18 V0Z" fill="#3d3833"/>`;
 g+=`<path d="M-30,-34 L0,-58 L30,-34Z" fill="#7a4e2e"/><path d="M-32,-33 L0,-60 L32,-33 L26,-33 L0,-52 L-26,-33Z" fill="${SNOW}"/>`;
 if(withDog){const d=dogOf(ri(0,1));g+=T(14,8,.95,lyingDog(d))}
 else g+=`<ellipse cx="24" cy="2" rx="9" ry="3.6" fill="#5f86b0" stroke-width="1.4"/><ellipse cx="24" cy="0" rx="6" ry="2" fill="#c49a6a" ${NS_}/>`;
 return g}
/* 雪橇犬隊（起跑線）：三對六隻狗，前後用拖繩接起來，面向左（往北出發的方向）。頭在 .hd21，點了會仰頭嚎叫 */
function team21(){let g=sh(110,.1)+`<path d="M-110,-14 H118" fill="none" stroke="#5a3a28" stroke-width="2.4"/>`;
 [[-84,0],[-14,0],[56,0]].forEach(([x],i)=>{const a=dogOf(i%2),b=dogOf((i+1)%2);
  g+=T(x+6,-8,.88,wrapAn('hop',husky({...b,harness:'#c4473c'}),true),true)+T(x,2,.95,wrapAn('hop',husky({...a,harness:'#c4473c'}),true),true)});
 return g}
/* 雪橇：坐著的遊客（緊抓扶手）＋站在滑板上的馴犬手 */
function sled21(){let g=sh(46);
 g+=`<path d="M-44,2 H40 Q52,2 50,-8" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-44,2 H40 Q52,2 50,-8" fill="none" stroke="#7a5235" stroke-width="3" stroke-linecap="round"/>`;
 g+=`<path d="M-40,-4 V2 M-10,-4 V2 M20,-4 V2" fill="none" stroke-width="2.4"/><path d="M-42,-18 H24 L26,-4 H-42Z" fill="#c4473c"/><path d="M-42,-18 H24" stroke="#e8b84a" stroke-width="2.4"/>`;
 g+=act(-12,-14,-1,{view:'side',pose:'sit',mood:1,hat:HD,top:'long',shirt:SWB.shirt,extra:SWB.x,plain:true,legs:'sit'});
 g+=`<path d="M24,-18 V-46 M24,-46 H34" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M24,-18 V-46 M24,-46 H34" fill="none" stroke="#7a5235" stroke-width="3" stroke-linecap="round"/>`;
 g+=act(36,-2,-1,{view:'side',pose:'reach',mood:0,hat:HA,top:'long',shirt:SWA.shirt,extra:SWA.x,boots:'#3d3833',plain:true});
 return g}
/* 起跑線的旗桿（三角小旗串，不寫字） */
const post21=()=>sh(10)+`<path d="M0,0 V-80" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M0,0 V-80" fill="none" stroke="${LOG}" stroke-width="3.6" stroke-linecap="round"/><path d="M0,-80 l14,6 l-14,6Z" fill="#c4473c"/>`;
/* 晾衣繩：兩根木柱，掛著毛衣、毛巾（不掛手套、襪子） */
function clothes21(){let g=sh(60)+`<path d="M-56,0 V-62 M56,0 V-62" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-56,0 V-62 M56,0 V-62" fill="none" stroke="${LOG}" stroke-width="3.6" stroke-linecap="round"/><path d="M-56,-56 Q0,-44 56,-56" fill="none" stroke="#7a6a5a" stroke-width="1.4"/>`;
 g+=`<g transform="translate(-28,-50)"><path d="M-12,0 H12 L16,8 L11,10 V26 H-11 V10 L-16,8Z" fill="${SWA.shirt}"/><path d="M-11,4 Q0,8 11,4 L11,8 Q0,12 -11,8Z" fill="#fbf6ea" stroke-width="1"/></g>`;
 g+=`<g transform="translate(6,-48)"><rect x="-8" y="0" width="16" height="22" fill="#e8dcc4"/><path d="M-8,16 H8" stroke="#5f86b0" stroke-width="2"/></g>`;
 g+=`<g transform="translate(32,-50)"><path d="M-12,0 H12 L16,8 L11,10 V26 H-11 V10 L-16,8Z" fill="${SWB.shirt}"/><path d="M-11,4 Q0,8 11,4 L11,8 Q0,12 -11,8Z" fill="#fbf6ea" stroke-width="1"/></g>`;
 return g}
/* 伐木場：原木堆 */
function logs21(){let g=sh(56);const L=[[-36,-10],[-12,-10],[12,-10],[36,-10],[-24,-30],[0,-30],[24,-30],[-12,-50],[12,-50]];
 g+=`<path d="M-46,-6 H46 V-18 H-46Z" fill="${LOG}"/>`;
 L.forEach(([x,y])=>g+=`<circle cx="${x}" cy="${y}" r="11" fill="${LOG2}"/><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#8a5a32" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="2" fill="#8a5a32" ${NS_}/>`);
 g+=`<path d="M-30,-60 Q-12,-66 0,-60 Q12,-66 26,-58" fill="none" stroke="${SNOW}" stroke-width="6" stroke-linecap="round"/>`;
 return g}
/* 劈柴台（只有劈好的柴，沒有斧頭） */
const block21=()=>sh(22)+`<path d="M-16,0 V-20 H16 V0Z" fill="${LOG}"/><ellipse cx="0" cy="-20" rx="16" ry="5" fill="${LOG2}"/><circle cx="0" cy="-20" r="4" fill="none" stroke="#8a5a32" stroke-width="1"/><path d="M14,2 L30,-6 L32,0 L16,6Z M-14,2 L-28,-4 L-30,2 L-16,6Z" fill="${LOG2}"/>`;
/* 疊柴比賽（使用者選 2D）：兩個人各抱一根柴往自己的柴堆上疊，中間的人舉手加油；三個人之間留空隙 */
function stackG21(){let g=sh(96);
 [[-50,4],[50,3]].forEach(([x,n])=>{for(let r=0;r<n;r++)for(let c=0;c<(r<2?3:2);c++){const cx=x-10+c*10+(r>=2?5:0),cy=-6-r*9;g+=`<circle cx="${cx}" cy="${cy}" r="5" fill="${LOG2}" stroke-width="1.6"/><circle cx="${cx}" cy="${cy}" r="1.6" fill="#8a5a32" ${NS_}/>`}});
 const log=`<path d="M8,-19 h12" fill="none" stroke="${OL}" stroke-width="8.4" stroke-linecap="round"/><path d="M8,-19 h12" fill="none" stroke="${LOG2}" stroke-width="6" stroke-linecap="round"/>`;
 g+=act(-90,0,1,{view:'side',pose:'reach',extra:log},'nod')+act(90,0,-1,{view:'side',pose:'reach',extra:log},'nod');
 g+=act(0,-4,1,{view:'fq',pose:'stand',arm:2},'nod');
 return g}
/* 燻魚架：木架上掛一排燻魚（佈景，不當物件） */
function fishRack21(){let g=sh(52)+`<path d="M-46,0 L-40,-70 M46,0 L40,-70 M-44,-66 H44" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-46,0 L-40,-70 M46,0 L40,-70 M-44,-66 H44" fill="none" stroke="${LOG}" stroke-width="3.6" stroke-linecap="round"/>`;
 for(let x=-32;x<=32;x+=13)g+=`<g transform="translate(${x},-62)"><path d="M0,0 V4" fill="none" stroke-width="1.2"/><path d="M0,4 Q6,10 4,24 Q0,30 -4,24 Q-6,10 0,4Z" fill="#c48a4a"/><path d="M-4,24 L-6,30 L0,27 L6,30 L4,24" fill="#a86a3a" stroke-width="1.2"/></g>`;
 return g+`<path d="M-44,-68 H44" stroke="${SNOW}" stroke-width="3"/>`}
/* 燻魚小屋：小木屋，煙從屋頂縫冒出來 */
function smoke21(){let g=sh(46)+`<rect x="-34" y="-50" width="68" height="50" fill="#8a6446"/>`;
 for(let y=-42;y<0;y+=10)g+=`<path d="M-34,${y} H34" fill="none" stroke="#6a4a30" stroke-width="1.4"/>`;
 g+=`<rect x="-10" y="-30" width="20" height="30" fill="#4a3224"/><path d="M-42,-46 L0,-80 L42,-46Z" fill="#6a4a30"/><path d="M-44,-45 L0,-82 L44,-45 L36,-45 L0,-72 L-36,-45Z" fill="${SNOW}"/>`;
 g+=`<g fill="#e8e4de" opacity=".85" ${NS_}>`+[0,1].map(i=>`<circle cx="0" cy="-84" r="${7+i*3}"><animate attributeName="cy" values="-84;-140" dur="3.6s" begin="${i*1.8}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="3.6s" begin="${i*1.8}s" repeatCount="indefinite"/></circle>`).join('')+`</g>`;
 return g}
/* 牧人帳篷（圓錐形，冒煙） */
function lavvu21(){const c=pk(['#d8c8a8','#c9b494','#e2d4b8']);let g=sh(56);
 g+=`<path d="M-50,0 L0,-96 L50,0Z" fill="${c}"/><path d="M0,-96 L50,0 L18,0Z" fill="#000" opacity=".1" ${NS_}/><path d="M-46,-10 H46" fill="none" stroke="#c4473c" stroke-width="3"/><path d="M-44,-16 H44" fill="none" stroke="#3f5f8a" stroke-width="2.2"/>`;
 g+=`<path d="M-12,0 L0,-36 L12,0Z" fill="#5a4030"/><path d="M-4,-96 L-12,-118 M0,-96 L0,-120 M4,-96 L12,-118" fill="none" stroke="${LOG}" stroke-width="3" stroke-linecap="round"/>`;
 g+=`<g fill="#ece8e2" opacity=".8" ${NS_}>`+[0,1].map(i=>`<circle cx="0" cy="-118" r="${7+i*3}"><animate attributeName="cy" values="-118;-170" dur="4s" begin="${i*2}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;0" dur="4s" begin="${i*2}s" repeatCount="indefinite"/></circle>`).join('')+`</g>`;
 return g}
/* 營火煮熱湯（三腳架掛湯鍋，不烤香腸） */
function fireG21(){let g=sh(66)+campfire();
 g+=`<path d="M-24,4 L0,-46 L24,4 M0,-46 V-30" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-24,4 L0,-46 L24,4" fill="none" stroke="${LOG}" stroke-width="3" stroke-linecap="round"/>`;
 g+=`<path d="M-12,-30 H12 Q12,-16 0,-14 Q-12,-16 -12,-30Z" fill="#3d3833"/><ellipse cx="0" cy="-30" rx="12" ry="3" fill="#e0a060" stroke-width="1.2"/>`;
 g+=`<g fill="#fff" opacity=".8" ${NS_}><circle cx="-3" cy="-38" r="4"><animate attributeName="cy" values="-36;-60" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="2.4s" repeatCount="indefinite"/></circle></g>`;
 g+=act(-46,2,1,{view:'side',pose:'sit',legs:'sit'})+act(46,2,-1,{view:'fq',pose:'reach'},'nod')+act(-18,-36,1,{view:'bq',pose:'stand'},'nod');
 g+=T(62,-30,.85,husky({...dogOf(0)}),true);
 return g}
/* 冰上溜冰：小朋友手牽手溜；冰刀 */
const skate='<path d="M-9,1.6 H-1 M2,1.6 H10" fill="none" stroke="#9aa2ac" stroke-width="1.6" stroke-linecap="round"/>';
const skateG21=()=>sh(40)+act(-14,0,1,{view:'side',pose:'walk',extra:skate},'step')+act(14,0,1,{view:'side',pose:'reach',extra:skate},'step')+`<circle cx="2" cy="-12" r="3" fill="${pk(SKIN)}" stroke-width="1.4"/>`;
/* 冰上滑倒的大人（坐在冰上、兩手往後撐） */
const slipG21=()=>sh(30)+`<path d="M-24,-2 q6,-3 12,0 M14,2 q6,-3 12,0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`+act(0,0,1,{view:'side',pose:'sit',legs:'sit',mood:1,extra:skate})+`<path d="M-14,-56 q-3,-6 0,-10 M-20,-50 q-4,-4 -2,-9" fill="none" stroke="#5aa8d8" stroke-width="1.6" stroke-linecap="round"/>`;
/* 餵馴鹿：小朋友伸長手拿苔蘚，馴鹿一靠近就往後躲 */
const feedG21=()=>sh(50)+T(26,0,.9,deer({...DEERA,cls:'an a-nod'}),true)+act(-26,0,1,{view:'side',pose:'reach',extra:`<path d="M10,-18 q4,-4 8,0 q-4,4 -8,0Z" fill="#9ab86a" stroke-width="1"/>`},'lean')+act(-46,0,1,{view:'side',pose:'stand'},'nod');
/* 雪鞋健行隊：一列人拿登山杖往前走，最後一個腳陷進雪裡在跳 */
function hikeG21(){let g=sh(80);const pole=`<path d="M12,-18 L18,0" fill="none" stroke="#5a5f64" stroke-width="1.6"/>`;
 [[-60,0],[-20,0],[20,0]].forEach(([x])=>g+=act(x,0,1,{view:'side',pose:'walk',extra:pole},'step'));
 g+=act(62,-6,1,{view:'side',pose:'up',mood:1,extra:pole},'hop')+`<ellipse cx="62" cy="-2" rx="12" ry="5" fill="${SNOW}"/>`;
 return g}
/* 狗狗合照：遊客蹲下自拍，被雪橇犬舔臉 */
const photoG21=()=>sh(40)+act(-10,0,1,{view:'side',pose:'crouch',mood:1,extra:`<rect x="12" y="-30" width="7" height="11" rx="1.4" fill="#3d3833"/>`})+T(16,0,.95,husky({...dogOf(1)}),true)+`<path d="M2,-38 q-3,4 0,6" fill="none" stroke="#f0a0b0" stroke-width="2.4" stroke-linecap="round"/>`;
/* 圍欄南半邊（sprite：擋在馴鹿前面） */
const fenceSegs=[];{const n=6;for(let i=0;i<n;i++){const a0=i*Math.PI/n,a1=(i+1)*Math.PI/n,am=(a0+a1)/2;fenceSegs.push([PEN.cx+Math.cos(am)*PEN.rx,PEN.cy+Math.sin(am)*PEN.ry,a0,a1])}}

Object.assign(KIND,{
 spruce21:{w:56,h:120,fn:()=>spruce21(sr(.8,1.1))},birch21:{w:30,h:120,fn:birch21},lodge21:{w:340,h:200,fn:lodge21},
 doghouse21:{w:70,h:66,fn:()=>doghouse21(r()<.7)},team21:{w:240,h:50,fn:team21},sled21:{w:100,h:80,fn:sled21},post21:{w:24,h:84,fn:post21},
 clothes21:{w:120,h:70,fn:clothes21},logs21:{w:100,h:70,fn:logs21},block21:{w:44,h:30,fn:block21},stackG21:{w:200,h:70,fn:stackG21},
 fishRack21:{w:100,h:80,fn:fishRack21},smoke21:{w:90,h:90,fn:smoke21},lavvu21:{w:104,h:110,fn:lavvu21},fireG21:{w:150,h:70,fn:fireG21},
 deer21:{w:60,h:80,fn:()=>deer(r()<.6?DEERA:DEERD)},husky21:{w:40,h:40,fn:()=>husky(dogOf(ri(0,1)))},hareP21:{w:30,h:30,fn:hare21},
 skateG21:{w:70,h:64,fn:skateG21},slipG21:{w:60,h:60,fn:slipG21},feedG21:{w:120,h:80,fn:feedG21},hikeG21:{w:170,h:70,fn:hikeG21},photoG21:{w:70,h:56,fn:photoG21},
 racket21:{w:28,h:42,fn:()=>T(0,-19,.95,DECOY.racket21)},snowB21:{w:22,h:36,fn:()=>T(0,-15,.95,DECOY.snowB21)},beads21:{w:36,h:20,fn:()=>T(0,-8,.95,DECOY.beads21)},kettle21:{w:34,h:30,fn:()=>T(0,-12,.95,DECOY.kettle21)},
 yarn21:{w:28,h:28,fn:()=>T(0,-13,.95,DECOY.yarn21)},twig21:{w:36,h:20,fn:()=>T(0,-6,.95,DECOY.twig21)},horse21:{w:36,h:32,fn:()=>T(0,-14,.95,DECOY.horse21)},
 sleeve21:{w:20,h:36,fn:()=>T(0,-17,.95,DECOY.sleeve21)},mallet21:{w:30,h:36,fn:()=>T(0,-16,.95,DECOY.mallet21)},bamboo21:{w:32,h:32,fn:()=>T(0,-14,.95,DECOY.bamboo21)},
 carrot21:{w:26,h:36,fn:()=>T(0,-16,.95,DECOY.carrot21)},teacosy21:{w:32,h:30,fn:()=>T(0,-13,.95,DECOY.teacosy21)},
 walker21:{w:30,h:62,fn:()=>{const v=pickView(),p=walkPose(v);return act(0,0,r()<.5?1:-1,{view:v,pose:p},'step')}}});
if(!KIND.snowMound)KIND.snowMound={w:36,h:14,fn:()=>`<path d="M-18,0 Q-14,-12 0,-12 Q14,-12 18,0Z" fill="${SNOW}"/>`};
if(!KIND.rockS)KIND.rockS={w:34,h:22,fn:()=>`<path d="M-15,0 Q-16,-12 -4,-14 Q10,-15 14,-5 Q16,0 14,0Z" fill="#9aa3a8"/><path d="M-10,-11 Q-2,-16 8,-12" fill="none" stroke="${SNOW}" stroke-width="4" stroke-linecap="round"/>`};
H.ANIMX[N]={husky21:['bob','wig'],hareP21:['hop','wig'],deer21:['bob','nod'],doghouse21:['bob'],skateG21:['sway'],slipG21:['wig']};
['lodge21','logs21','smoke21','lavvu21','fishRack21','doghouse21','sled21','clothes21','team21'].forEach(k=>H.HEAVYX[N]?H.HEAVYX[N].add(k):(H.HEAVYX[N]=new Set([k])));
['spruce21','logs21','lavvu21','doghouse21','smoke21','snowMound','lodge21','fishRack21','repShed21','food21','fishHut21'].forEach(k=>OCCK.add(k));

H.L21={sh,husky,dogOf,lyingDog,deer,DEERA,DEERD,hare21,spruce21,birch21,sled21,team21,post21,doghouse21,logs21,lavvu21,clothes21,SWA,SWB,HA,HC,HD,LOG,LOG2,WOOD,WOOD2,skate,NS_};
/* ================= 6b. 加寬兩側（2026-11-27 使用者選：西＝冰釣小屋 D、幼犬訓練場 C、雪橇修理工坊 B；東＝馴鹿雪橇體驗道 B、比賽終點線 B、狗糧倉庫 B；小組 W1～W5、E1～E5 全要）
   畫的時候避開物件：沒有雪橇鈴（挽具不掛鈴）、提燈、骨頭、斧頭（只有鋸子）、樺樹皮籃（用麻袋、木桶） */
const X21=(()=>{
const WD3='#6a4228',RED='#c4473c';
const leg=(d,w=4.4,c=LOG)=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w-1.8}" stroke-linecap="round"/>`;
const P=(o,x,y,dir,an)=>act(x,y,dir,{hat:-1,...o},an||'nod');
const K=(o,x,y,dir,s=.8)=>T(x,y,s,kid({hat:-1,...o}),dir<0);
const pup=(k=0,o={})=>husky({...dogOf(k),...o});
const PUP=(x,y,k,flip,s=.62,o={})=>T(x,y,s,pup(k,o),flip);
const DOG=(x,y,k,flip,s=.95,o={})=>T(x,y,s,pup(k,o),flip);
const fish=(x,y,a=0,c='#8fa8b8')=>`<g transform="translate(${x},${y}) rotate(${a})"><path d="M-9,0 Q-2,-6 8,0 Q-2,6 -9,0Z" fill="${c}" stroke-width="1.2"/><path d="M-9,0 l-5,-4 v8Z" fill="${c}" stroke-width="1.2"/><circle cx="4" cy="-1" r=".9" fill="${OL}" ${NS_}/></g>`;
const hole=(x,y,r=9)=>`<ellipse cx="${x}" cy="${y}" rx="${r+3}" ry="${f((r+3)*.42)}" fill="${SNOW}" stroke-width="1.4"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r*.4)}" fill="#2f5a72" stroke-width="1.2"/>`;
const bucket=(x,y,c='#5f86b0',inner='')=>`<g transform="translate(${x},${y})"><path d="M-8,0 L-10,-16 H10 L8,0Z" fill="${c}"/><ellipse cx="0" cy="-16" rx="10" ry="3" fill="#3f5f7a" stroke-width="1.2"/>${inner}<path d="M-10,-16 Q0,-28 10,-16" fill="none" stroke-width="1.2"/></g>`;
const rod=(ex,ey,hx,hy)=>`<path d="M12,-16 L${ex},${ey}" fill="none" stroke="${OL}" stroke-width="3.2" stroke-linecap="round"/><path d="M12,-16 L${ex},${ey}" fill="none" stroke="#8a5a32" stroke-width="1.6" stroke-linecap="round"/><path d="M${ex},${ey} L${hx},${hy}" fill="none" stroke="#6a7078" stroke-width=".8"/>`;
const hutW=(c,w=70,h=54)=>`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${c}"/>`+[...Array(Math.floor(h/10))].map((_,i)=>`<path d="M${-w/2},${-h+10+i*10} H${w/2}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/>`).join('')+
 `<path d="M${-w/2-8},${-h+2} L0,${-h-26} L${w/2+8},${-h+2}Z" fill="#6a4a30"/><path d="M${-w/2-10},${-h+3} L0,${-h-28} L${w/2+10},${-h+3} L${w/2+2},${-h+3} L0,${-h-20} L${-w/2-2},${-h+3}Z" fill="${SNOW}"/>`;
/* 西 1：冰釣小屋 D（裝雪橇板的移動小屋＋爺孫一起釣；冰面畫在地面層） */
const fishHut=()=>{let s=`<g transform="translate(-44,-2)"><path d="M-40,8 H36 Q46,8 46,0" fill="none" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M-40,8 H36 Q46,8 46,0" fill="none" stroke="#7a5235" stroke-width="2.6" stroke-linecap="round"/><path d="M-30,8 V2 M22,8 V2" fill="none" stroke-width="2"/>`+
  hutW('#8a6446',64,52)+`<rect x="-10" y="-34" width="20" height="34" fill="#4a3224"/><rect x="18" y="-46" width="8" height="22" fill="#6a6f7a"/><path d="M17,-46 h10" stroke="${SNOW}" stroke-width="3"/></g>`;
 s+=`<g fill="#ece8e2" opacity=".85" ${NS_}>`+[0,1].map(i=>`<circle cx="-22" cy="-56" r="${7+i*3}"><animate attributeName="cy" values="-56;-100" dur="3.6s" begin="${i*1.8}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="3.6s" begin="${i*1.8}s" repeatCount="indefinite"/></circle>`).join('')+`</g>`;
 s+=hole(46,8)+bucket(16,8,RED)+P({hat:HA,hs:0,hair:'#bdb8b0',beard:true,view:'side',pose:'hold',legs:'sit',extra:rod(30,-28,32,24)},12,-8,1,'nod');
 s+=K({view:'fq',pose:'up',mood:2,shirt:'#d8413a',hat:HD},80,8,-1,.78)+fish(60,12,0)+fish(100,14,10,'#a8b8c0');
 return s};
/* 西 2：幼犬訓練場 C（小木圍欄裡小狗拔河） */
const fenceSq=w=>{let s='';for(let x=-w/2;x<=w/2;x+=w/4)s+=`<rect x="${x-3}" y="-26" width="6" height="28" rx="2" fill="${LOG}" stroke-width="1.6"/><path d="M${x-3},-26 h6" stroke="${SNOW}" stroke-width="3"/>`;
 return `<path d="M${-w/2},-20 H${w/2} M${-w/2},-9 H${w/2}" fill="none" stroke="${OL}" stroke-width="5"/><path d="M${-w/2},-20 H${w/2} M${-w/2},-9 H${w/2}" fill="none" stroke="${LOG2}" stroke-width="3"/>`+s};
const pupPen=()=>{let s=`<ellipse cx="0" cy="-30" rx="120" ry="36" fill="#ece2d2" ${NS_}/>`+T(0,-58,1,fenceSq(220));
 s+=PUP(-36,-24,0,false)+PUP(28,-22,1,true)+`<path d="M-14,-40 Q-4,-34 8,-40" fill="none" stroke="${OL}" stroke-width="4"/><path d="M-14,-40 Q-4,-34 8,-40" fill="none" stroke="#e0b44a" stroke-width="2.4"/>`;
 s+=PUP(70,-34,1,false,.55)+P({hat:HD,view:'side',pose:'crouch',mood:2},-78,-28,1,'nod');
 return s+fenceSq(240)};
/* 西 3：雪橇修理工坊 B（工作台＋牆上掛挽具，師傅鋸木頭） */
const shed=(w,h,inner='')=>`<path d="M${-w/2},0 V${-h} M${w/2},0 V${-h}" fill="none" stroke="${OL}" stroke-width="7"/><path d="M${-w/2},0 V${-h} M${w/2},0 V${-h}" fill="none" stroke="${LOG}" stroke-width="4.6"/>`+inner+
 `<path d="M${-w/2-14},${-h+4} L${-w/2+10},${-h-34} H${w/2-10} L${w/2+14},${-h+4}Z" fill="#7a4e2e"/><path d="M${-w/2-16},${-h+3} L${-w/2+10},${-h-36} H${w/2-10} L${w/2+16},${-h+3} L${w/2+6},${-h+3} L${w/2-14},${-h-26} H${-w/2+14} L${-w/2-6},${-h+3}Z" fill="${SNOW}"/>`;
const harness=(x,y,c=RED)=>`<g transform="translate(${x},${y})"><path d="M0,0 Q-8,16 -2,30 M0,0 Q8,16 2,30 M-6,16 H6" fill="none" stroke="${OL}" stroke-width="3.6"/><path d="M0,0 Q-8,16 -2,30 M0,0 Q8,16 2,30 M-6,16 H6" fill="none" stroke="${c}" stroke-width="2"/></g>`;
const saw=`<g transform="translate(14,-18)"><path d="M0,0 L22,-4 L22,2 L2,6Z" fill="#c4cad2" stroke-width="1.2"/><path d="M4,5 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2 l2,2" fill="none" stroke-width=".8"/><rect x="-6" y="-2" width="8" height="8" rx="2" fill="${WOOD}" stroke-width="1"/></g>`;
const repShed=()=>{let s=sh(90,.12)+shed(170,74,
  `<rect x="-85" y="-74" width="170" height="74" fill="#8a6446" opacity=".55" ${NS_}/>`+leg('M-70,-50 H70',3,'#6a4a30')+harness(-50,-50)+harness(-24,-50,'#3f6a8a')+harness(2,-50)+`<path d="M30,-50 l0,10 M44,-50 l0,10" fill="none" stroke-width="2"/><path d="M26,-40 h8 M40,-40 l8,8" fill="none" stroke="#6a6f7a" stroke-width="3"/>`+
  `<rect x="-60" y="-26" width="90" height="8" fill="${WOOD2}"/>`+leg('M-54,-18 V0 M24,-18 V0',3.6,LOG));
 s+=`<g transform="translate(60,0) rotate(-12)"><path d="M0,0 V-60" fill="none" stroke="${OL}" stroke-width="6"/><path d="M0,0 V-60" fill="none" stroke="#7a5235" stroke-width="4"/></g>`;
 return s+P({hat:HC,view:'side',pose:'reach',extra:saw},-22,-4,1,'work')};
/* 東 1：馴鹿雪橇體驗道 B（兩台馴鹿雪橇＋排隊等坐的遊客；雪道畫在地面層） */
const smallSled=(c=RED)=>`<path d="M-26,2 H22 Q30,2 30,-6" fill="none" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M-26,2 H22 Q30,2 30,-6" fill="none" stroke="#e0b44a" stroke-width="2.6" stroke-linecap="round"/><path d="M-24,-2 V-22 Q-24,-28 -16,-26 L-10,-16 H18 Q24,-16 24,-6 V-2Z" fill="${c}"/>`;
const rideSled=(c,kidShirt,adult)=>T(-20,0,.85,deer({...DEERA,harness:RED}),true)+`<path d="M-6,-28 L14,-16" fill="none" stroke="#7a5235" stroke-width="1.4"/>`+T(34,0,1,smallSled(c)+T(4,-10,1,kid({view:'side',pose:'hold',legs:'sit',mood:2,shirt:kidShirt,hat:HC}),true)+(adult?T(-12,-10,1,kid({view:'side',pose:'hold',legs:'sit',mood:1,hat:HD}),true):''),true);
const post=`${leg('M0,0 V-46',4.4,LOG)}<rect x="-14" y="-58" width="28" height="18" rx="2" fill="${WOOD2}"/><path d="M-6,-45 Q-8,-53 -2,-53 L4,-54 Q8,-54 8,-49 Q8,-45 4,-45Z" fill="#8a6446" stroke-width="1"/>`;
const ride=()=>T(-112,-30,.9,post)+T(0,-30,.86,P({hat:HC,view:'bq',pose:'stand'},-96,0,1,'nod')+K({view:'back',pose:'stand',shirt:'#d8413a'},-74,0,1,.74)+P({hat:HD,view:'bq',pose:'stand'},-52,0,1,'nod'))+
 T(-50,10,.82,rideSled('#3f6a8a','#4f86c4',true))+T(64,10,.82,rideSled(RED,'#f5d34a'));
/* 東 2：雪橇比賽終點線 B（木頭計時高台，裁判舉黑白格旗；終點線畫在地面層） */
const finish=()=>{let s=sh(60,.1)+`<g transform="translate(60,0)">${leg('M-26,0 V-60 M26,0 V-60',5,LOG)}${leg('M-26,0 L26,-30 M26,0 L-26,-30',3,LOG2)}<rect x="-32" y="-66" width="64" height="8" fill="${WOOD2}"/>${leg('M-30,-66 V-88 M30,-66 V-88 M-30,-82 H30',3,LOG2)}</g>`;
 s+=P({hat:HC,view:'side',pose:'up2',extra:`<path d="M21,-25 L24,-48" fill="none" stroke="${OL}" stroke-width="3"/><path d="M21,-25 L24,-48" fill="none" stroke="#7a5235" stroke-width="1.6"/><g transform="translate(24,-48)"><rect x="0" y="0" width="16" height="12" fill="#fbf9f3" stroke-width="1"/><rect x="0" y="0" width="8" height="6" fill="#3d3833" ${NS_}/><rect x="8" y="6" width="8" height="6" fill="#3d3833" ${NS_}/></g>`},46,-66,1,'nod');
 s+=`<g transform="translate(78,-90)"><circle r="7" fill="#e8dcc4" stroke-width="1.4"/><path d="M0,-4 V0 L3,2" fill="none" stroke-width="1.2"/></g>`;
 return s+P({hat:HD,view:'bq',pose:'up'},-60,6,1,'hop')+K({view:'back',pose:'up2',shirt:'#f5d34a'},-30,8,1,.74)};
/* 東 3：狗糧倉庫 B（開放木棚堆滿麻袋和木桶，有人扛麻袋） */
const sack=(x,y,c='#d8c49a',r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M-12,0 Q-15,-18 -8,-22 L-9,-27 H9 L8,-22 Q15,-18 12,0Z" fill="${c}"/><path d="M-9,-27 H9" fill="none" stroke="#7a5a3a" stroke-width="2"/><g transform="translate(0,-11) scale(.7)" fill="#8a5a32" ${NS_}><ellipse cx="0" cy="3" rx="4.4" ry="3.6"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.8" cy="-6" r="1.8"/><circle cx="1.8" cy="-6" r="1.8"/><circle cx="5" cy="-3" r="1.8"/></g></g>`;
const barrel=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-12,0 Q-15,-14 -12,-28 H12 Q15,-14 12,0Z" fill="${LOG}"/><path d="M-13,-6 H13 M-13,-22 H13" fill="none" stroke="#5a5f64" stroke-width="2.4"/><ellipse cx="0" cy="-28" rx="12" ry="3" fill="${LOG2}" stroke-width="1.2"/><path d="M-12,-30 Q0,-34 12,-30" stroke="${SNOW}" stroke-width="3"/></g>`;
const shoulder=`<g transform="translate(16,-24) rotate(80)">${sack(0,0,'#d8c49a')}</g>`;
const food=()=>sh(100,.12)+shed(150,70,`<rect x="-75" y="-70" width="150" height="70" fill="#8a6446" opacity=".6" ${NS_}/>`+sack(-50,0)+sack(-30,0,'#c9b48a')+sack(-40,-24,'#d8c49a',-6)+barrel(10,0)+barrel(36,0)+barrel(23,-28)+sack(58,0,'#c9b48a'))+
 P({hat:HC,view:'side',pose:'up',legs:'walk',extra:shoulder},-104,6,1,'step');
/* 小組 */
const medal=`<path d="M22,-24 l2,6 l2,-6" fill="none" stroke="${RED}" stroke-width="1.6"/><circle cx="24" cy="-16" r="3" fill="#f0c94a" stroke-width="1"/>`;
const flag=c=>`<path d="M21,-25 L23,-46" fill="none" stroke="${OL}" stroke-width="2.4"/><path d="M23,-46 l14,4 l-13,6Z" fill="${c}" stroke-width="1"/>`;
const cam=`<rect x="17" y="-32" width="11" height="8" rx="1.6" fill="#3d3833" stroke-width="1.2"/><circle cx="22" cy="-28" r="2" fill="#8fb6c8" stroke-width=".8"/>`;
const G={
 tail:()=>T(-16,0,.7,wrapAn('hop',pup(0),true))+`<path d="M-34,-14 a16,6 0 1 0 32,0" fill="none" stroke="#9aa2ac" stroke-width="1.2" stroke-dasharray="3 3"/>`+K({view:'fq',pose:'up2',mood:2,shirt:'#f5d34a',hat:HC},28,0,-1,.82),
 hug:()=>K({view:'side',pose:'hold',mood:2,shirt:'#4f86c4',hat:HA,extra:`<g transform="translate(-2,-6) scale(.56)">${pup(1)}</g>`},0,0,1,.9),
 carry:()=>P({hat:HA,view:'side',pose:'hold',legs:'walk'},-34,0,1,'step')+`<path d="M-30,-17 H54 Q64,-17 66,-25" fill="none" stroke="${OL}" stroke-width="5.4" stroke-linecap="round"/><path d="M-30,-17 H54 Q64,-17 66,-25" fill="none" stroke="${WOOD2}" stroke-width="3.6" stroke-linecap="round"/>`+P({hat:HC,view:'side',pose:'hold',legs:'walk'},30,0,1,'step'),
 bigFish:()=>P({hat:HD,view:'side',pose:'up',mood:2,extra:`<path d="M21,-25 v4" fill="none" stroke-width="1"/>`+fish(21,-14,90,'#c4a05a')},-14,0,1,'nod')+K({view:'side',pose:'up2',mood:2,shirt:'#d8413a'},28,0,-1,.78),
 snowball:()=>K({view:'side',pose:'up',mood:2,shirt:'#6fc06a',hat:HC,extra:`<circle cx="21" cy="-27" r="4" fill="${SNOW}" stroke-width="1.2"/>`},-36,0,1,.82)+`<circle cx="0" cy="-34" r="4" fill="${SNOW}" stroke-width="1.2"/><path d="M-12,-36 h-8 M-12,-32 h-6" fill="none" stroke="#c9d6de" stroke-width="1.4"/>`+K({view:'side',pose:'crouch',mood:1,shirt:'#f5d34a',hat:HD},36,0,-1,.82),
 brush:()=>T(-14,0,.9,deer(DEERA))+P({hat:HA,view:'side',pose:'reach',extra:`<g transform="translate(14,-18)"><rect x="0" y="-3" width="9" height="5" rx="2" fill="${WOOD2}" stroke-width="1"/></g>`},40,0,-1,'work'),
 champ:()=>P({hat:HC,view:'fq',pose:'hold',mood:2},-10,0,1,'nod')+T(10,4,.8,pup(0,{harness:RED})+medal),
 sackMan:()=>P({hat:HD,view:'side',pose:'up',legs:'walk',extra:shoulder},0,0,1,'step'),
 cheer:()=>P({hat:HA,view:'side',pose:'up',mood:2,extra:flag(RED)},-24,0,1,'hop')+K({view:'side',pose:'up',mood:2,shirt:'#4f86c4',extra:flag('#f0c94a')},20,0,1,.8),
 photo:()=>P({hat:HD,view:'side',pose:'up',extra:cam},-6,0,1,'nod')+K({view:'side',pose:'stand',mood:2,shirt:'#d8413a'},34,0,-1,.76)};
return {fishHut,pupPen,repShed,ride,finish,food,G}})();
H.X21=X21;
const ok=a=>a.filter(([k])=>KIND[k]);
Object.assign(POOL,{
 station21:ok([['snowB21',.12],['spruce21',.5],['snowMound',.5],['woodpile',.25],['bench',.4],['husky21',.6],['birch21',.3],['racket21',.15],['beads21',.15],['kettle21',.15],['sleeve21',.12],['teacosy21',.15],['yarn21',.1]]),
 creek21:ok([['snowB21',.12],['snowMound',.6],['rockS',.6],['birch21',.5],['spruce21',.4],['hareP21',.3],['twig21',.2],['teacosy21',.12],['kettle21',.1],['racket21',.1]]),
 lumber21:ok([['spruce21',.8],['woodpile',.4],['snowMound',.4],['birch21',.5],['mallet21',.25],['twig21',.2],['yarn21',.15],['bamboo21',.15],['carrot21',.12]]),
 deer21:ok([['snowB21',.12],['spruce21',.6],['snowMound',.5],['birch21',.4],['husky21',.3],['horse21',.2],['bamboo21',.18],['beads21',.15],['carrot21',.15],['kettle21',.12]]),
 trail21:ok([['snowB21',.12],['spruce21',1.4],['snowMound',.6],['rockS',.6],['birch21',.4],['hareP21',.3],['carrot21',.15],['racket21',.12],['sleeve21',.12],['yarn21',.12]]),
 mid21:ok([['snowMound',.5],['spruce21',.4],['bench',.4],['husky21',.3],['twig21',.15],['teacosy21',.12],['horse21',.1]]),
 decor21:ok([['snowMound',.6],['spruce21',.8],['rockS',.5],['birch21',.4]]),
 pupW21:ok([['husky21',.3],['snowMound',.4],['twig21',.25],['yarn21',.2],['teacosy21',.2],['snowB21',.15],['bench',.2],['sleeve21',.15]]),
 iceW21:ok([['rockS',.4],['snowMound',.4],['kettle21',.2],['bamboo21',.2],['beads21',.15],['sleeve21',.15],['twig21',.15]]),
 repW21:ok([['woodpile',.4],['mallet21',.3],['racket21',.25],['beads21',.2],['twig21',.2],['spruce21',.3],['carrot21',.15]]),
 finE21:ok([['bench',.3],['snowMound',.4],['racket21',.2],['yarn21',.2],['teacosy21',.2],['carrot21',.2],['snowB21',.15],['husky21',.2]]),
 foodE21:ok([['snowMound',.3],['woodpile',.2],['kettle21',.2],['bamboo21',.25],['beads21',.2],['husky21',.25],['mallet21',.15]]),
 rideE21:ok([['spruce21',.4],['snowMound',.4],['horse21',.25],['carrot21',.2],['sleeve21',.2],['bamboo21',.2],['birch21',.3]])});
const VP_P={station21:{walker21:6,chat:3,handInHand:2,dogWalk:2},creek21:{walker21:3,chat:2},lumber21:{walker21:4,chat:2,carryBox:2},
 deer21:{walker21:4,chat:2,handInHand:1},
 pupW21:{walker21:1,chat:1},iceW21:{walker21:1},repW21:{walker21:1,chat:1},finE21:{walker21:1,chat:1},foodE21:{walker21:1},rideE21:{walker21:1,chat:1},trail21:{walker21:5,chat:2,handInHand:2,dogWalk:1},mid21:{walker21:3,chat:2,benchPair:1}};Object.assign(VPLAN,VP_P);
/* 2026-12-01l 使用者：人太少 → 路人 ×PPLK（改這個數字就好） */const PPLK21=1.8;Object.values(VP_P).forEach(o=>{for(const j in o)o[j]=Math.round(o[j]*PPLK21)});

const TEAMS=[];
function structures(){
 skyBirds(N);
 /* 北：驛站主屋、狗屋一排、起跑線（雪橇犬隊＋雪橇＋旗桿）、晾衣繩 */
 add(LODGE[0],LODGE[1],320,200,'lodge21',lodge21(),{sh:.95});
 mark(LODGE[0],LODGE[1]+40,120,60,1);mark(LODGE[0],LODGE[1]-150,300,90,1);
 [[860,880],[940,900],[1020,890],[1100,906]].forEach(([x,y],i)=>add(x,y,70,66,'doghouse21',doghouse21(i!==2)));
 add(1180,930,70,56,'photoG21',photoG21(),{say:'來～跟雪橇犬自拍！⋯哇，被舔了一臉口水！'});
 TEAMS.push(add(1720,900,240,50,'team21',team21()));
 add(1890,908,100,80,'sled21',sled21(),{say:'（緊緊抓著扶手）狗狗們跳成這樣，等一下會不會衝太快啊⋯'});
 add(1580,920,24,84,'post21',post21());add(1580,860,24,84,'post21',post21());
 add(1580,700,120,70,'clothes21',clothes21());
 add(1960,760,40,40,'husky21',husky(dogOf(0)));add(780,760,40,40,'husky21',husky(dogOf(1)),{fl:true});
 /* 中：冰上溜冰、滑倒的大人 */
 add(1180,creekY(1180)+20,70,64,'skateG21',skateG21(),{say:'手牽好喔～一起轉圈圈！'});
 add(1540,creekY(1540)-6,60,60,'slipG21',slipG21(),{say:'哎唷！（在冰上滑倒，屁股好冰⋯）'});
 add(820,creekY(820)+10,70,64,'skateG21',skateG21(),{say:'看我們溜得好快～'});
 /* 西：伐木場（原木堆、劈柴台、鋸木比賽）、燻魚架、燻魚小屋 */
 add(760,1620,100,70,'logs21',logs21());add(1080,1600,100,70,'logs21',logs21());add(720,1900,100,70,'logs21',logs21());
 add(900,1640,44,30,'block21',block21());add(1010,1860,44,30,'block21',block21());
 add(900,1800,200,70,'stackG21',stackG21(),{say:'疊柴比賽：看誰先把柴疊到最高！中間的人舉手加油：「快倒了、快倒了！」'});
 add(760,2060,100,80,'fishRack21',fishRack21());add(980,2080,100,80,'fishRack21',fishRack21());add(1140,1990,90,90,'smoke21',smoke21());
 /* 東：馴鹿圍欄（裡面的馴鹿、南半邊柵欄 sprite）、餵馴鹿、牧人帳篷 */
 fenceSegs.forEach(([x,y,a0,a1])=>add(x,y+2,90,40,'fenceF21',fenceArc(a0,a1,false,x,y),{mark:false}));
 [[1700,1800,1],[1810,1760,-1],[1900,1830,1],[1760,1880,-1],[1640,1840,1]].forEach(([x,y,d],i)=>add(x,y,60,80,'deer21',deer(i%2?DEERD:DEERA),{fl:d<0,mark:false}));
 mark(PEN.cx,PEN.cy+PEN.ry,PEN.rx*2,PEN.ry*2,1);
 add(1540,1840,120,80,'feedG21',feedG21(),{say:'（伸長手拿苔蘚）來～吃吧⋯哇！牠靠過來了！（往後躲）'});
 add(1660,1600,104,110,'lavvu21',lavvu21());add(1980,1620,104,110,'lavvu21',lavvu21());add(1920,2100,104,110,'lavvu21',lavvu21());
 add(2010,2040,60,80,'deer21',deer({...DEERA,harness:'#c4473c'}),{fl:true});
 /* 中南：營火煮熱湯；南：雪鞋健行隊、雪橇道入口兩側大雪松 */
 add(1450,1900,150,70,'fireG21',fireG21(),{say:'營火邊：熱湯快好了⋯小狗一直探頭偷聞香味。'});
 add(1250,1960,52,24,'bench',bench());add(1560,1960,52,24,'bench',bench());
 add(900,2280,170,70,'hikeG21',hikeG21(),{say:'等等我～我的腳陷進雪裡拔不出來啦！'});
 [[1260,2420,1.2],[1440,2420,1.2],[1220,2300,1],[1480,2300,1]].forEach(([x,y,k])=>add(x,y,56*k,120*k,'spruce21',spruce21(k)));
 /* 加寬兩側（2026-11-27） */
 add(600,866,240,92,'pupPen21',X21.pupPen(),{say:'小狗們在練拔河，長大才拉得動雪橇喔！'});
 add(540,1188,180,90,'fishHut21',X21.fishHut(),{say:'噓⋯魚快上鉤了。——爺爺，我們已經釣到兩條了！'});
 add(575,1830,170,110,'repShed21',X21.repShed(),{say:'滑板裂了要換新的，挽具也一條一條檢查過。'});
 add(2140,762,170,100,'finish21',X21.finish(),{say:'衝線！計時停——這一隊是今天最快的！'});
 add(2150,1110,150,104,'food21',X21.food(),{say:'比賽完狗狗肚子都餓扁了，狗糧要一袋一袋搬過去。'});
 add(2130,1752,230,90,'ride21',X21.ride(),{say:'一次坐一家人，繞一圈就回來，排隊的小朋友等一下喔～'});
 [[650,1010,'tail','哈哈哈！牠一直追自己的尾巴！'],[510,960,'hug','好軟好暖的小狗～可以帶回家嗎？'],[650,1650,'carry','一、二、一、二，新滑板要送去工坊！'],
  [690,1310,'bigFish','看！這條有手臂這麼長！'],[560,2170,'snowball','看招——雪球！'],[2200,1990,'brush','刷一刷，毛亮亮，等一下才有精神拉雪橇。'],
  [2205,905,'champ','拿到冠軍了！你是最棒的領頭犬！'],[2000,1050,'sackMan','嘿咻——這袋好重！'],[2060,650,'cheer','加油、加油！快衝線了！'],[2195,620,'photo','衝線的那一瞬間一定要拍到！']]
  .forEach(([x,y,k,say])=>add(x,y,k==='carry'?110:70,64,k+'G21',X21.G[k](),{say}));
 /* 兩側森林（2026-11-27b 使用者：兩側空白處加森林樹木點綴）：沿著兩側外緣一叢一叢的雪松，偶爾夾樺樹 */
 {const groves=[[480,640],[470,1010],[500,1420],[470,1600],[700,2240],[500,2380],[2220,600],[2230,960],[2000,1330],[2230,1480],[2230,2140],[2050,2320],[2230,2400],[480,1240],[560,1520],[480,1960],[490,2160],[800,2440],[2120,1400],[2230,1250],[2230,1700],[2000,2180]];let n=0;
  groves.forEach(([cx,cy])=>{for(let k=0;k<9&&n<NF21;k++){const x=cx+sr(-70,70),y=cy+sr(-70,70);if(x<X0+12||x>X1-12||WATERFN[N](x,y)||inPen(x,y,1.2))continue;
   if(!canPlace(x,y,46,100,false,.7))continue;n++;if(r()<.22)add(x,y,30,120,'birch21',birch21(),{sh:.6});else add(x,y,56,120,'spruce21',spruce21(sr(.8,1.15)),{sh:.7})}})}
 mark(650,1446,110,100,1); /* 第 22 關馴鹿雪橇的領頭馴鹿西邊留空（加寬後隨機雪松會長到這裡） */
 /* 小故事的固定位置先佔好 */
 mark(1490,990,40,70,1);mark(860,1720,40,70,1);
 /* 雪松、樺樹補一些 */
 for(let i=0;i<NT21;i++){const x=sr(650,2060),y=sr(560,2440);if(!WATERFN[N](x,y)&&!inPen(x,y,1.15)&&canPlace(x,y,50,110,false,.7))add(x,y,56,120,'spruce21',spruce21(sr(.8,1.1)),{sh:.7})}
 for(let i=0;i<8;i++){const x=sr(650,2060),y=sr(560,2440);if(!WATERFN[N](x,y)&&!inPen(x,y,1.15)&&canPlace(x,y,30,110,false,.7))add(x,y,30,120,'birch21',birch21(),{sh:.6})}
}
/* 干擾物倍數（2026-11-27 加寬）：DM 中間各區干擾物權重、CM 中間各區 cap、DS 兩側干擾物權重、CS 兩側每區 cap、CD 全區裝飾 cap、NT 隨機雪松數 */
const DM21=1.3,CM21=.9,DS21=1.6,CS21=8,CD21=1,NT21=24,NF21=60; /* NF：兩側森林最多幾棵 */
const dm=(pool,m)=>pool.map(([k,w])=>[k,DECOY[k]!==undefined?w*m:w]);
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
function scatterAll(){
 const S=H.dbg.storySp();
 if(S){moveSp(S.giver,[1490,990]);moveSp(S.target,[1330,creekY(1330)+14]);moveSp(S.helper,[860,1720])}
 ['station21','creek21','lumber21','deer21','trail21','mid21'].forEach(k=>scatter(k,dm(POOL[k],DM21),2600,Math.round(34*CM21)));
 ['pupW21','iceW21','repW21','finE21','foodE21','rideE21'].forEach(k=>scatter(k,dm(POOL[k],DS21),1600,CS21));
 scatter('all21',POOL.decor21,6000,Math.round(60*CD21));
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
/* 2026-12-01l／12-02 頭上有對話框的路人補台詞：交給 core.js CHATSAY（對話框路人約 75% 有台詞；手牽手、遛狗等全部有） */
{const SAY21={"dots": ["聽說冠軍隊的領頭犬，一餐要吃三碗肉乾！", "我的手套呢？——咦？剛剛明明還在手上⋯", "等一下去坐狗拉雪橇好不好？——好啊，可是你要坐前面！", "這裡每隻狗狗都有名字耶，那隻白白的叫「棉花糖」。", "好冷喔⋯我的鼻子還在嗎？——在啦，紅紅的。", "小溪結冰了，可是底下好像還聽得到水在流。", "我剛剛被一隻哈士奇舔了一臉口水，好幸福。", "你有聽到嗎？遠遠的狗叫聲，比賽要開始了！", "馴鹿雪橇跟狗拉雪橇，你要坐哪一個？——都要！", "聽說冰釣小屋裡有人釣到比手臂還長的魚。"], "heart": ["那隻小狗一直蹭我的腿⋯我好想帶牠回家！——不行啦！", "你的毛帽好可愛，跟那隻小狗一模一樣。", "靠過來一點，這樣就不冷了～", "明年冬天，我們再一起來看狗狗比賽好不好？"], "note": ["♪ 白白的雪地，軟軟的腳印～", "♪ 一、二、三，往前衝～這是我們自己編的加油歌！", "♪ 狗狗跑呀跑，尾巴搖呀搖～"], "handInHand": ["跟緊喔，雪地很滑。", "等一下去小屋喝熱可可？", "我們數數看，這裡總共有幾隻狗狗？", "你看，雪地上有一串小小的爪印！"], "benchPair": ["坐一下就好⋯屁股好冰！", "從這裡看狗狗跑，最清楚了。"], "dogWalk": ["牠今天第一次看到雪，一直想咬雪花！", "慢一點、慢一點！你拉的是我，不是雪橇啦！", "牠看到雪橇犬好羨慕，一直跟著跑。"], "carryBox": ["這箱是狗狗的肉乾，可別被牠們聞到⋯", "嘿咻！新的雪橇零件送到了。"]};
 if(H.CHATSAY)H.CHATSAY[N]=SAY21;}

Object.assign(HOSTN,{pupPen21:'幼犬訓練場',fishHut21:'冰釣小屋',repShed21:'雪橇修理工坊',finish21:'終點計時台',food21:'狗糧倉庫',ride21:'馴鹿雪橇',spruce21:'雪松',birch21:'樺樹',lodge21:'驛站',doghouse21:'狗屋',sled21:'雪橇',logs21:'原木堆',block21:'劈柴台',fishRack21:'燻魚架',smoke21:'燻魚小屋',lavvu21:'帳篷',clothes21:'晾衣繩'});
['spruce21','birch21','doghouse21','sled21','logs21','block21','fishRack21','smoke21','lavvu21','clothes21','pupPen21','fishHut21','repShed21','finish21','food21','ride21'].forEach(k=>HOSTK.add(k));
/* 物件的合理位置：每種最多一個台子，其餘在人群、狗屋、樹下旁邊 */
H.SPOTS[N]={
 snowshoe21:[['repShed21',.03,.6],['finish21',.03,.6],['lodge21',.03,.36],['spruce21',.03,.6],['bench',.4,.25]],
 bells21:[['repShed21',.03,.6],['ride21',.03,.6],['sled21',.03,.6],['doghouse21',.03,.62],['fenceF21',.5,.3]],
 lantern21:[['fishHut21',.03,.6],['food21',.03,.6],['lodge21',.03,.3],['lavvu21',.03,.6],['fishRack21',.03,.6]],
 furhat21:[['finish21',.03,.6],['pupPen21',.03,.5],['bench',.4,.25],['lavvu21',.03,.6],['block21',.03,.7]],
 bone21:[['pupPen21',.03,.5],['food21',.03,.6],['doghouse21',.03,.62],['husky21',.03,.75],['photoG21',.03,.6]],
 deertoy21:[['ride21',.03,.6],['finish21',.03,.6],['lavvu21',.03,.6],['fenceF21',.5,.3],['lodge21',.03,.42]],
 socks21:[['food21',.03,.6],['repShed21',.03,.6],['clothes21',.03,.6],['lodge21',.03,.4],['fireG21',.03,.6]],
 axe21:[['repShed21',.03,.6],['block21',.03,.75],['logs21',.03,.6],['stackG21',.03,.6]],
 basket21:[['fishHut21',.03,.6],['food21',.03,.6],['lavvu21',.03,.6],['smoke21',.03,.6],['fishRack21',.03,.6]],
 sausage21:[['finish21',.03,.6],['fishHut21',.03,.6],['fireG21',.03,.62],['lavvu21',.03,.6],['bench',.4,.25]],
 mitten:[['ride21',.03,.6],['pupPen21',.03,.5],['clothes21',.03,.6],['bench',.4,.25],['lodge21',.03,.4]],
 snowman:[['pupPen21',.03,.5],['ride21',.03,.6],['doghouse21',.03,.7],['lavvu21',.03,.7],['spruce21',.03,.6]]};
H.BLEND[N]={snowshoe21:['racket21','woodpile'],bells21:['beads21'],lantern21:['kettle21'],furhat21:['yarn21','rockS'],bone21:['twig21','birch21'],
 deertoy21:['horse21','deer21'],socks21:['sleeve21'],axe21:['mallet21','woodpile'],basket21:['bamboo21','birch21'],sausage21:['carrot21'],mitten:['teacosy21'],snowman:['snowB21','snowMound']};

/* ================= 7. 連環小故事「追雪兔的小哈士奇」 ================= */
const plank=`<g transform="rotate(-6)"><rect x="-34" y="-22" width="78" height="7" rx="1.6" fill="${WOOD2}"/><path d="M-20,-22 v7 M2,-22 v7 M24,-22 v7" fill="none" stroke="#8a5a32" stroke-width="1"/></g>`;
STORIES[N]={title:'追雪兔的小哈士奇',who:'馴犬師阿伯',
 giver:()=>act(0,0,1,{view:'fq',pose:'reach',hat:HA,beard:true,hair:'#bdb8b0',hs:3,mood:2,top:'long',bottom:'pants',shirt:SWA.shirt,extra:SWA.x,pants:'#4a4f5c',boots:'#3d3833',skin:'#f0c8a0',plain:true}),
 target:()=>`<g transform="scale(.9)">${husky({...dogOf(0),collar:'#d8413a',splay:1,sad:1})}<path d="M-24,2 q6,-3 12,0 M14,3 q6,-3 12,0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`,tw:46,th:44,
 helper:()=>act(0,0,1,{view:'side',pose:'hold',hat:HC,beard:true,hair:'#6a4a30',mood:1,top:'long',bottom:'pants',shirt:SWB.shirt,extra:SWB.x+plank,pants:'#5a4a3e',boots:'#5a3a28',skin:'#d9a57a',plain:true}),hw:44,hh:66,
 ask:'馴犬師阿伯：出發前點名，少了領頭的小哈士奇！牠戴著紅色項圈，剛剛看到雪兔就衝出去了⋯',
 need:'小哈士奇：嗚汪⋯（在冰上四腳打滑，怎麼爬都站不起來）\n（伐木場那邊，好像有人扛著一塊長木板⋯）',
 got:'伐木大叔：冰上太滑啦？把這塊長木板鋪過去，牠就能踩著走回來！',
 ok:'小哈士奇：汪汪！（踩著木板跑回岸上，尾巴搖個不停）快帶牠回去找馴犬師阿伯！'};

/* ================= 8. 冒險地圖（北方雪國的第一個預留位置） ================= */
const NSP=(H.NSPOT&&H.NSPOT[0])||[196,-14];
HERE[N]=[NSP[0]-24,NSP[1]+2];
H.mapHook(2,({P,ink,FN,open})=>{if(!open(N))return '';const[x,y]=NSP;
 let g=H.mapRoute(`M236,30 Q226,12 ${x+10},${y+8}`,'road',ink);
 g+=`<g class="mnode" data-n="${N}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/>`;
 g+=P(`M${x-16},${y+6} V${y-6} L${x-6},${y-15} L${x+4},${y-6} V${y+6}Z`,'#9a6a42',1.4)+P(`M${x-19},${y-5} L${x-6},${y-17} L${x+7},${y-5}`,'#fbf9f3',1.3)+`<rect x="${x-9}" y="${y-2}" width="5" height="8" fill="${ink}"/><rect x="${x-14}" y="${y-3}" width="4" height="4" fill="#ffd88a" stroke="${ink}" stroke-width=".8"/>`;
 g+=P(`M${x+8},${y+6} V${y} L${x+13},${y-5} L${x+18},${y} V${y+6}Z`,'#a8452f',1.2)+`<path d="M${x+11},${y+6} V${y+2} Q${x+13},${y} ${x+15},${y+2} V${y+6}Z" fill="${ink}"/>`;
 g+=`<path d="M${x-22},${y+12} q8,-3 16,0 M${x+2},${y+13} q8,-3 16,0" fill="none" stroke="#9aa6ac" stroke-width="1.2" stroke-dasharray="3 2"/>`+H.MAPC.birds(x+30,y-44,.7);
 g+=`<g transform="translate(${x},${y-30})"><rect x="-36" y="-10" width="72" height="18" rx="9" fill="#fffaf0" stroke="${ink}" stroke-width="1.8"/><text y="4" text-anchor="middle" font-size="11" fill="${ink}" font-family="${FN}">雪橇犬驛站</text></g></g>`;
 return g});

/* ================= 9. 過場：雪橇犬隊載著人翻過山口往北衝（側面、往左跑）；樹冰慢慢變成雪松林、天色變午後 ================= */
RIDES.sled21={text:'雪橇犬隊衝過山口，往北方出發！',every:300,tick:k=>{try{tone(k%2?740:880,.06,'sine',.03)}catch(_){}},
 svg:()=>{const rime=x=>`<g transform="translate(${x},0)"><rect x="-3" y="-8" width="6" height="9" fill="#5a4a3e"/><path d="M0,-60 C12,-50 18,-28 16,-10 Q0,-4 -16,-10 C-18,-28 -12,-50 0,-60Z" fill="#f4f7f8"/><circle cx="-6" cy="-36" r="7" fill="#f4f7f8"/><circle cx="7" cy="-26" r="7" fill="#f4f7f8"/></g>`;
  const pine=x=>`<g transform="translate(${x},0)"><rect x="-3" y="-8" width="6" height="9" fill="#6a4a30"/><path d="M0,-70 L14,-44 L7,-44 L20,-22 L10,-22 L24,-6 L-24,-6 L-10,-22 L-20,-22 L-7,-44 L-14,-44Z" fill="#3f5d48"/><path d="M0,-70 L7,-57 L2,-55 L-3,-52 L-7,-57Z M-7,-44 L-1,-40 L7,-44Z" fill="${SNOW}" stroke-width="1.2"/></g>`;
  const KF=[];const lane=(dur,y,k,fn,gap)=>{let a='';const d=gap*Math.ceil(240/gap),nm='ln21_'+KF.length;KF.push(`.${nm}{animation:${nm} ${dur}s linear infinite}@keyframes ${nm}{from{transform:translateX(0)}to{transform:translateX(${d}px)}}`);for(let x=-d-60;x<480/k+60;x+=gap)a+=fn(x);return `<g transform="translate(0,${y}) scale(${k})"><g class="${nm}">${a}</g></g>`};
  const dogs=[0,1,2].map(i=>`<g transform="translate(${92+i*40},${452+(i%2)*2})"><g class="dg21" style="animation-delay:-${i*.12}s"><g transform="scale(-1,1)">${husky({...dogOf(i%2),harness:'#c4473c'})}</g></g></g>`).join('');
  const sled=`<g transform="translate(210,454)"><path d="M-4,0 H80 Q92,0 90,-10" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-4,0 H80 Q92,0 90,-10" fill="none" stroke="#7a5235" stroke-width="3" stroke-linecap="round"/><path d="M0,-18 H64 L66,-4 H0Z" fill="#c4473c"/>`+
   T(26,-14,1,act(0,0,-1,{view:'side',pose:'sit',legs:'sit',hat:HC,top:'long',shirt:SWA.shirt,extra:SWA.x,mood:1,plain:true}))+
   `<path d="M66,-18 V-44 M66,-44 H56" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`+T(76,0,1,act(0,0,-1,{view:'side',pose:'reach',hat:HA,beard:true,top:'long',shirt:SWB.shirt,extra:SWB.x,mood:0,plain:true}))+`</g>`;
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><style>
.l3_21{animation:ln21g 1.4s linear infinite}@keyframes ln21g{from{transform:translateX(0)}to{transform:translateX(240px)}}
.dg21{animation:dg21 .32s ease-in-out infinite alternate}@keyframes dg21{from{transform:translateY(0)}to{transform:translateY(-6px)}}
.warm21{animation:warm21 4.3s ease-in forwards}@keyframes warm21{0%,30%{opacity:0}100%{opacity:1}}
.rime21{animation:rime21 4.3s ease-in forwards}@keyframes rime21{0%,35%{opacity:1}75%,100%{opacity:0}}
.pine21{animation:pine21 4.3s ease-in forwards}@keyframes pine21{0%,35%{opacity:0}75%,100%{opacity:1}}
.sn21{animation:sn21 .9s linear infinite}@keyframes sn21{from{transform:translate(0,0)}to{transform:translate(60px,30px)}}
</style><g stroke="${OL}" stroke-width="2" stroke-linejoin="round">
<rect width="400" height="600" fill="#bcd6ee" stroke="none"/><rect class="warm21" width="400" height="600" fill="#f2d2b0" stroke="none"/>
<circle class="warm21" cx="80" cy="150" r="40" fill="#fff1cc" stroke="none"/>
<path d="M-20,330 L60,230 L120,300 L190,200 L270,290 L340,220 L420,320 V400 H-20Z" fill="#c8ccdc"/><path d="M60,230 L76,250 L66,252 Z M190,200 L208,224 L196,226Z M340,220 L356,240 L346,242Z" fill="#fbf9f3" stroke-width="1.2"/>
<g class="rime21">${lane(7,380,.7,rime,60)}</g><g class="pine21">${lane(7,380,.7,pine,54)}</g>
<rect y="380" width="400" height="220" fill="#f8f2e8" stroke="none"/>
<g class="rime21">${lane(3.2,420,1,rime,90)}</g><g class="pine21">${lane(3.2,420,1,pine,80)}</g>
<g class="l3_21">${[...Array(20)].map((_,i)=>`<path d="M${i*60-300},${470+(i%3)*14} h34" stroke="#d8d2c8" stroke-width="2.4" fill="none"/>`).join('')}</g>
<path d="M70,450 H214" stroke="#5a3a28" stroke-width="2"/>${dogs}${sled}
<g class="pine21">${lane(1.4,600,1.5,pine,150)}</g><g class="rime21">${lane(1.4,600,1.5,rime,150)}</g>
<g class="sn21" fill="#fff" stroke="none">${[...Array(30)].map((_,i)=>`<circle cx="${(i*53)%440-40}" cy="${(i*97)%600}" r="${1.5+(i%3)}"/>`).join('')}</g>
</g><style>${KF.join('')}</style></svg>`}};

/* ================= 10. 彩蛋：點起跑線的雪橇犬 → 全隊一起仰頭嚎叫「嗷嗚～」 ================= */
H.TAPHOOKS[N]=(x,y)=>{const sp=TEAMS.find(s=>Math.abs(x-s.x)<s.w/2&&y<s.y+8&&y>s.y-s.h-10);if(!sp)return false;
 const el=document.querySelector('#bg [data-n="'+sp.n+'"]');if(el){el.classList.remove('howl21');try{el.getBBox()}catch(_){}el.classList.add('howl21');clearTimeout(sp._t);sp._t=setTimeout(()=>el.classList.remove('howl21'),2000)}
 try{[0,.25,.5].forEach(d=>{tone(392,.9,'sine',.035,d);tone(523,.7,'sine',.03,d+.35)})}catch(_){}
 toast('雪橇犬全隊：嗷嗚～～！（一起仰頭大叫，迫不及待想出發）',2400);return true};
})();

/* ================= 出口：第 10 關高山滑雪場，山頂雪原東北的山口（引擎 11-17b「找路發現新關卡」） =================
   levels.js 這一關有 find:{after:10,from:10,hint:[…]}：第 10 關拿到 2 顆星之後，山口出現一間小狗屋，前面趴著一隻雪橇犬（偶爾抬頭、搖尾巴），頭上「…」；
   點牠 → 「要坐雪橇犬隊翻過山口嗎？」→ 出發才算發現。入口做得小小的、偶爾才有動靜（使用者 11-21s：入口不要太明顯）。 */
(function(){
const H=window.TH;if(!H)return;const N=21;const {T,f,OL,SNOW}=H;
const EX={x:1960,y:540};
(H.RESERVE[10]||(H.RESERVE[10]=[])).push([EX.x,EX.y+6,150,110]);
const dog={c:'#8e959c',l:'#fbf9f3',eye:'#5aa8d8'};
const lie=H.L21.lyingDog(dog,'lift21');
const house=`<ellipse cx="2" cy="2" rx="38" ry="6" fill="#7a8a9a" opacity=".14" stroke="none"/><rect x="-24" y="-38" width="48" height="38" fill="#a8452f"/><path d="M-24,-26 H24 M-24,-14 H24" fill="none" stroke="#7a2e1e" stroke-width="1.2"/><path d="M-12,0 V-18 Q0,-32 12,-18 V0Z" fill="#3d3833"/>`+
 `<path d="M-30,-34 L0,-58 L30,-34Z" fill="#7a4e2e"/><path d="M-32,-33 L0,-60 L32,-33 L26,-33 L0,-52 L-26,-33Z" fill="${SNOW}"/>`;
const css=`<style>.lift21{animation:lift21 7s ease-in-out infinite;transform-box:fill-box;transform-origin:10% 90%}@keyframes lift21{0%,76%,100%{transform:rotate(0)}82%,94%{transform:rotate(-20deg)}}`+
 `.wag21{animation:wag21 7s ease-in-out infinite;transform-box:fill-box;transform-origin:100% 80%}@keyframes wag21{0%,78%,100%{transform:rotate(0)}82%,90%{transform:rotate(18deg)}86%,94%{transform:rotate(-12deg)}}</style>`;
const svg=found=>css+T(-6,0,1,house)+`<g stroke="${OL}">`+T(18,8,.95,lie)+`</g>`+(found?'':T(30,8,1,`<g class="qbob">${H.bubble(14,-74,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`));
const pv=()=>`<svg viewBox="0 0 220 110" width="220" height="110" style="display:block"><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect width="220" height="110" rx="10" fill="#f0d6bc" stroke="none"/><path d="M0,70 L50,30 L90,58 L140,20 L190,52 L220,40 V110 H0Z" fill="#c8ccdc"/><path d="M0,80 Q110,70 220,82 V110 H0Z" fill="#f8f2e8"/>`+
 [20,52,170,200].map(x=>`<path d="M${x},78 L${x+9},58 L${x+18},78Z" fill="#3f5d48"/>`).join('')+`<path d="M40,92 H170" stroke="#5a3a28" stroke-width="1.4"/>`+
 [70,100,130].map((x,i)=>T(x,92,.62,H.husky21?H.husky21({c:i%2?'#3d3833':'#8e959c',l:'#fbf9f3',eye:'#5aa8d8',harness:'#c4473c'}):'',true)).join('')+`<path d="M150,92 H190 Q196,92 195,86" fill="none" stroke="#7a5235" stroke-width="3"/><path d="M152,84 H184 L185,90 H152Z" fill="#c4473c"/></g></svg>`;
H.EXITS[N]={x:EX.x,y:EX.y,w:110,h:80,svg,ask:{pv,title:'要坐雪橇犬隊翻過山口嗎？',
 text:'（小狗屋前的雪橇犬站起來搖尾巴，往北邊的山口看了一眼⋯）<br>翻過山口，北邊有一座<b>雪橇犬驛站</b>！要不要坐雪橇犬隊過去看看？',again:'雪橇犬：汪汪！（又要出發了嗎？尾巴搖個不停）',
 go:'🛷 坐雪橇犬隊出發',wait:'之後再說',waitMsg:'雪橇犬：汪！（又趴回小狗屋前，打了個大哈欠）'}};
})();
