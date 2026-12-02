/* 奇幻小鎮大搜查．冰湖雪祭（找路發現的關卡，編號 22；2026-11-23 做）
   入口：第 21 關雪橇犬驛站。起跑線旁的馴犬師阿伯身邊立一塊雪祭海報木牌（只畫圖不寫字），頭上「…」；點木牌 → 阿伯帶路（畫面跟著他走過西邊木橋）
         → 西邊溪畔（使用者選 D）停著馴鹿雪橇，車夫問要不要出發。去過之後也可以直接點雪橇。程式在這個檔案最後面（H.RESERVE[21]／H.EXITS[22]／TAPHOOKS[21] 包一層）。
   開放：第 21 關 2 星後。過場：坐馴鹿雪橇沿湖邊進城，天色變黃昏、冰燈一盞盞亮起來（RIDES.deer22）。
   冒險地圖：北方雪國預留位置 TH.NSPOT[1]（冰湖，map.north:true）；第二關出現後加大區「北國雪嶺」。
   場景（上北下南）：黃昏天空、遠山、對岸小鎮燈火 → 北岸冰燈步道、東北冰屋村 → 中央大冰湖（溜冰、冰釣角落）→ 西岸大冰雕廣場（城堡、熊、鯨魚、企鵝群）
         → 南岸市集（熱湯、椒鹽捲餅、蠟燭、毛線帽攤，不賣要找的東西）、東南雪溜滑梯 → 最南：馴鹿雪橇下車處＋冰磚拱門。
   使用者選的：穿著 A 紅綠節慶毛衣＋毛球帽（帽子要蓋住頭髮）、少數 B 鹿角髮箍；路人不戴耳罩（耳罩是要找的）。
   物件（opt22a～c）：老朋友熱可可、烤棉花糖＋新 10；干擾物 4 軟木塞玻璃瓶、5 同色直排輪、6 挖冰淇淋匙、7 冰晶、8 兩顆毛線球（使用者選 B）。BORROW 不借。
   場景小景（使用者加的）：小女孩用黃色小鴨雪球夾夾出一整排小鴨雪雕——小女孩用第 10 關「下一個！」彩蛋裡滑單板下來的那個女生的造型（粉紅粉藍格紋外套、黃褲、白安全帽＋桃紅護目鏡）。
   小故事「假裝是冰雕的小企鵝」。彩蛋：點大冰雕城堡 → 裡面的燈依序變色＋小煙火。物件 id 和 kind 都以 22 結尾。
   2026-12-01 難度調整加寬：600～2100 → 450～2250（約 7.13 畫面）。西＝冰雕比賽（皇冠、馴鹿頭、貓頭鷹＋長桌評審＋圍觀）、冰磚小迷宮、雪人一家＋滾雪球；
   東＝冒煙圓木桑拿屋＋撲雪堆、紅帳篷冰燈工作坊、三排木看台＋加油＋拉雪橇（造型在 X22）。西邊 x 600 以東留給第 23 關大姊帶路。干擾物倍數 DM22… */
(function(){
const H=window.TH;if(!H)return;
const N=22;
const {T,f,r,sr,pk,ri,OL,SNOW,SKIN,kid,act,wrapAn,pickView,walkPose,add,mark,canPlace,scatter,skyBirds,chaikin,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,HERE,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,
 tone,toast,typeOf,HATS,bench}=H;
const NS_='stroke="none"';
const WOOD='#a8703f',WOOD2='#c99a5b',LOG='#9a6a42',LOG2='#b88454',ICE='#d6ecf6',ICE2='#bfe0f0',ICED='#8cbcd6';

/* ================= 1. 場景範圍、天空、場地邊緣 ================= */
const X0=450,X1=2250,Y1=2440; /* 2026-12-01 加寬：600～2100 → 450～2250（約 7.13 畫面） */
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[1350,1500]};
H.TARGET[N]=330;
H.SKYC[N]='#e8b8a8';H.SKYY[N]=380;
H.EDGEM[N]='B';H.EDGED[N]='B'; /* 加寬後左右不鏡像 */
H.FRINGEX[N]=[[-600,0,640,2700],[2080,0,3200,2700]]; /* 兩側新區有自己的佈景 */
H.EDGEDECO[N]=[['spruce22',3],['snowMound',1.4],['rockS',.4]];
H.FRINGE[N]=[['spruce22',2],['snowMound',2.2],['rockS',.5]];
H.DENS[N]=1;

/* 冰湖（不算水：冰上可以走、可以放東西；佈景用 SCATOK 擋在湖外） */
const LAKE={cx:1420,cy:1060,rx:470,ry:230};
const inLake=(x,y,m=0)=>((x-LAKE.cx)/(LAKE.rx+m))**2+((y-LAKE.cy)/(LAKE.ry+m))**2<1;

/* ================= 2. 當地人：A 紅綠節慶毛衣＋毛球帽（帽子加大、蓋住頭髮），少數 B 鹿角髮箍＋長大衣 ================= */
const xmasBand=(band,acc)=>`<path d="M-8.4,-14.6 Q0,-11.8 8.4,-14.6 L8.2,-17.4 Q0,-19.6 -8.2,-17.4Z" fill="${band}" stroke-width="1.1"/>`+[-5,0,5].map(x=>`<path d="M${x},-18.4 L${x-2},-14.8 H${x+2}Z" fill="${acc}" stroke="none"/>`).join('')+
 `<path d="M-8.2,-7.6 Q0,-5 8.2,-7.6" fill="none" stroke="${band}" stroke-width="1.6"/>`;
const SWR={shirt:'#c4473c',x:xmasBand('#fbf6ea','#4f7a52')},SWG={shirt:'#4f7a52',x:xmasBand('#fbf6ea','#c4473c')};
const pomHat=(c,c2)=>()=>`<path d="M-15,-38 Q-16,-60 0,-61 Q16,-60 15,-38Z" fill="${c}"/><path d="M-16,-42 Q0,-47 16,-42 L16,-36 Q0,-41 -16,-36Z" fill="${c2}"/><path d="M-9,-52 h4 M2,-54 h4 M-3,-49 h3" fill="none" stroke="${c2}" stroke-width="1.4" stroke-linecap="round"/><circle cx="0" cy="-63" r="5" fill="${c2}"/>`;
const antlerBand=()=>`<path d="M-12,-44 Q-12,-52 0,-53 Q12,-52 12,-44" fill="none" stroke="${OL}" stroke-width="4"/><path d="M-12,-44 Q-12,-52 0,-53 Q12,-52 12,-44" fill="none" stroke="#c4473c" stroke-width="2.2"/>`+
 `<path d="M-8,-51 Q-12,-59 -10,-65 M-10,-59 L-15,-62 M8,-51 Q12,-59 10,-65 M10,-59 L15,-62" fill="none" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M-8,-51 Q-12,-59 -10,-65 M-10,-59 L-15,-62 M8,-51 Q12,-59 10,-65 M10,-59 L15,-62" fill="none" stroke="#b08a62" stroke-width="2.4" stroke-linecap="round"/><circle cx="-6" cy="-52" r="2" fill="#e0b44a" stroke-width="1"/>`;
if(!H.HATS22)H.HATS22=[pomHat('#c4473c','#fbf6ea'),pomHat('#4f7a52','#fbf6ea'),pomHat('#e0b44a','#c4473c'),pomHat('#3f5f8a','#fbf6ea'),antlerBand].map(fn=>HATS.push(fn)-1);
const [HPR,HPG,HPY,HPB,HAN]=H.HATS22;
OUTFITS[N]=o=>{if(o.top)return o;const S=SKIN;
 o.skin=o.skin||pk([S[0],S[0],S[1],S[1],S[2],S[3]]);
 o.boots=o.boots||pk(['#6a4a30','#5a3a28','#3d3833']);
 if(o.plain)return o;
 if(r()<.2){o.top='coat';o.bottom='pants';o.shirt=o.shirt||pk(['#6f7f9a','#c4473c','#8a5a32','#2f3f5f']);o.pants=o.pants||pk(['#3d3833','#4a4f5c','#2b3a55']);if(o.hat==null)o.hat=HAN}
 else{const sw=r()<.55?SWR:SWG;o.top='long';o.bottom='pants';o.shirt=sw.shirt;o.extra=(o.extra||'')+sw.x;o.pants=o.pants||pk(['#3b4a6a','#4a4f5c','#5a4a3e','#2b3a55']);
  if(o.hat==null){const k=r();o.hat=k<.3?HPR:k<.55?HPG:k<.75?HPY:k<.9?HPB:-1}}
 return o};

/* ================= 3. 動物：馴鹿（照驛站的畫法）、企鵝 ================= */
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
 g+=`<path d="M17,-56 Q22,-62 28,-58 L36,-50 Q38,-46 34,-45 L26,-46 Q18,-48 17,-56Z" fill="${c}"/><path d="M28,-49 Q33,-48 35,-46 Q37,-45 34,-45 L28,-46Z" fill="${l}" ${NS_}/><ellipse cx="36" cy="-48" rx="2.2" ry="1.8" fill="#3d3833" stroke-width="1"/><path d="M22,-60 L20,-66 L25,-61Z" fill="${c}" stroke-width="1.2"/><ellipse cx="27" cy="-53" rx="1.4" ry="1.7" fill="${OL}" ${NS_}/></g>`;
 return g+`</g>`}
const DEERA={c:'#8a6446',l:'#f4eee2'},DEERD={c:'#b08a62',l:'#f4eee2',big:.85};
H.deer22=deer;
/* 企鵝（正面、原點在腳底）：ice=冰雕版（淡藍半透明），scarf=紅毛線圍巾（故事的小企鵝） */
function penguin(ice,scarf,sad){const b=ice?'#cfe6f2':'#2f3542',w=ice?'#eaf5fb':'#fbf9f3',bk=ice?'#9cc6dc':'#e8a03a';
 return `<ellipse cx="0" cy="1" rx="12" ry="3" fill="#b4c4d2" opacity=".6" ${NS_}/><path d="M-11,0 Q-14,-18 -8,-28 Q0,-36 8,-28 Q14,-18 11,0Z" fill="${b}"/><path d="M-7,-2 Q-9,-16 -5,-24 Q0,-28 5,-24 Q9,-16 7,-2Z" fill="${w}"/>`+
 `<path d="M-11,-16 Q-17,-10 -15,-4 M11,-16 Q17,-10 15,-4" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M-11,-16 Q-17,-10 -15,-4 M11,-16 Q17,-10 15,-4" fill="none" stroke="${b}" stroke-width="2.2" stroke-linecap="round"/>`+
 (sad?`<path d="M-5,-25 Q-3.4,-23.6 -1.8,-25 M1.8,-25 Q3.4,-23.6 5,-25" fill="none" stroke="${OL}" stroke-width="1.1"/>`:`<circle cx="-3.4" cy="-25" r="1.3" fill="${ice?'#7aaac4':'#2b2420'}" ${NS_}/><circle cx="3.4" cy="-25" r="1.3" fill="${ice?'#7aaac4':'#2b2420'}" ${NS_}/>`)+
 `<path d="M-2.4,-22 L0,-19 L2.4,-22Z" fill="${bk}" stroke-width="1"/><path d="M-7,0 h5 M2,0 h5" fill="none" stroke="${bk}" stroke-width="2.6" stroke-linecap="round"/>`+
 (ice?`<path d="M5,-31 Q14,-20 11,0 H6 Q10,-14 5,-31Z" fill="#a9cfe3" stroke="none" opacity=".9"/><path d="M-6,-30 Q-9,-24 -9,-16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".9"/>`:'')+
 (scarf?`<path d="M-8,-19 Q0,-15 8,-19 L8,-16 Q0,-12 -8,-16Z" fill="#d8413a" stroke-width="1.2"/><path d="M4,-16 L6,-7 L9,-8 L7,-16Z" fill="#d8413a" stroke-width="1.2"/><path d="M5.4,-9 l2,-.6" fill="none" stroke="#fbf6ea" stroke-width="1"/>`:'')}

/* ================= 4. 物件與干擾物（12 種 × 4 個；原圖最長邊約 34） ================= */
const flake=(R,rr)=>{let d='';for(let i=0;i<12;i++){const a=Math.PI/6*i-Math.PI/2,k=i%2?rr:R;d+=(i?'L':'M')+(Math.cos(a)*k).toFixed(1)+','+(Math.sin(a)*k).toFixed(1)}return d+'Z'};
const nut=(x,y)=>`<path d="M${x-5},${y+2} Q${x-5},${y-5} ${x},${y-6} Q${x+5},${y-5} ${x+5},${y+2} Q${x},${y+5} ${x-5},${y+2}Z" fill="#7a4a2a" stroke-width="1.2"/><path d="M${x-4},${y+1} Q${x},${y+3} ${x+4},${y+1}" fill="none" stroke="#d9b98a" stroke-width="1.2"/>`;
const fuzz=(x,y,rr,c,c2)=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}"/><path d="M${x-rr*.6},${y-rr*.3} q${rr*.25},-${rr*.25} ${rr*.5},0 M${x},${y+rr*.25} q${rr*.25},-${rr*.25} ${rr*.5},0" fill="none" stroke="${c2}" stroke-width="1.2"/>`;
Object.assign(ART,{
 /* 冰雕小天鵝：淡藍冰、刻痕高光、冰座 */
 swan22:`<path d="M-15,8 Q-17,-2 -6,-2 Q-2,-2 2,2 Q4,-6 3,-14 Q2,-21 8,-21 Q13,-21 13,-16 L17,-15 L13,-13 Q9,-14 9,-10 Q10,0 12,4 Q16,8 10,12 H-10 Q-15,12 -15,8Z" fill="${ICE}"/>`+
  `<path d="M-10,4 Q-2,0 6,6 M-8,8 Q0,5 6,9" fill="none" stroke="${ICED}" stroke-width="1.2"/><path d="M5,-17 Q5,-12 6,-6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="-17" r="1" fill="#4a7a9a" ${NS_}/>`+
  `<rect x="-14" y="11" width="28" height="5" rx="1.5" fill="${ICE2}"/>`,
 /* 雪花玻璃球：木底座、球裡有樹幹的小松樹＋雪花 */
 globe22:`<circle cx="0" cy="-5" r="13" fill="#dff1fa"/><path d="M0,-3 V2" fill="none" stroke="#7a4a2a" stroke-width="2.6"/><path d="M0,-16 L-6,-3 H6Z" fill="#4f7a52" stroke-width="1.2"/><circle cx="-7" cy="-11" r="1.3" fill="#fff" ${NS_}/><circle cx="6" cy="-9" r="1.3" fill="#fff" ${NS_}/><circle cx="-4" cy="-3" r="1.1" fill="#fff" ${NS_}/><circle cx="8" cy="-1" r="1.1" fill="#fff" ${NS_}/>`+
  `<path d="M-11,1 Q0,5 11,1 L10,4 Q0,8 -10,4Z" fill="#fbf9f3" ${NS_}/><path d="M-6,-14 Q-9,-10 -9,-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`+
  `<path d="M-12,6 H12 L10,14 H-10Z" fill="#a8703f"/><path d="M-11,9 H11" fill="none" stroke="#e0b44a" stroke-width="1.4"/>`,
 /* 花式溜冰鞋：白色高筒靴＋粉紅鞋帶＋銀色冰刀（前端有齒） */
 skate22:`<path d="M-9,-18 H3 Q4,-6 6,-4 L13,-2 Q17,0 16,5 H-10 Q-11,-6 -9,-18Z" fill="#fbf9f3"/><path d="M-6,-14 L1,-12 M-6,-10 L2,-8 M-6,-6 L3,-5" fill="none" stroke="#e07a8a" stroke-width="1.2"/>`+
  `<path d="M-9,8 H14 Q18,8 17,12 Q12,14 -9,13 Q-12,11 -9,8Z" fill="#c9d2da"/><path d="M-5,5 V8 M10,5 V8" fill="none" stroke-width="1.6"/><path d="M15,8 l2,-1 M16,10 l2,0" fill="none" stroke-width="1"/>`,
 /* 雪球夾：紅色長柄夾子，前端兩個黃色半圓碗夾著雪球 */
 sbclip22:`<g transform="rotate(-24)"><path d="M-4,4 L-3,22 M4,4 L3,22" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-4,4 L-3,22 M4,4 L3,22" fill="none" stroke="#c4473c" stroke-width="3" stroke-linecap="round"/>`+
  `<circle cx="0" cy="-7" r="9" fill="#fbf9f3"/><path d="M-10,-7 Q-10,3 -2,4 V-7Z M10,-7 Q10,3 2,4 V-7Z" fill="#e0b44a"/><circle cx="0" cy="18" r="2" fill="#e0b44a" stroke-width="1"/></g>`,
 /* 雪花糖霜餅乾：淺棕雪花形，白色糖霜，中間藍糖珠 */
 cookie22:`<path d="${flake(16,10)}" fill="#d9a35f"/><path d="M0,-11 V11 M-9.5,-5.5 L9.5,5.5 M9.5,-5.5 L-9.5,5.5" fill="none" stroke="#fbf9f3" stroke-width="2" stroke-linecap="round"/><circle r="2.6" fill="#7ab8d8" stroke-width="1"/>`,
 /* 毛茸茸耳罩：粉紅毛球＋金色頭箍 */
 muffs22:`<path d="M-12,4 Q-14,-18 0,-18 Q14,-18 12,4" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-12,4 Q-14,-18 0,-18 Q14,-18 12,4" fill="none" stroke="#e0b44a" stroke-width="3" stroke-linecap="round"/>`+fuzz(-12,6,8,'#f2a6b8','#fbe0e6')+fuzz(12,6,8,'#f2a6b8','#fbe0e6'),
 /* 冰壺：灰色花崗岩圓壺＋紅色握把 */
 curl22:`<ellipse cx="0" cy="6" rx="15" ry="7" fill="#7d848c"/><path d="M-15,6 V0 Q-15,-6 0,-6 Q15,-6 15,0 V6" fill="#9aa2aa"/><ellipse cx="0" cy="0" rx="15" ry="6" fill="#b4bcc4"/><path d="M-15,2 Q0,9 15,2" fill="none" stroke="#5a6068" stroke-width="1.2"/>`+
  `<path d="M-3,-1 V-9 H10" fill="none" stroke="${OL}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3,-1 V-9 H10" fill="none" stroke="#c4473c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`,
 /* 雕冰鑿子：木柄＋寬平的銀色刃 */
 chisel22:`<g transform="rotate(32)"><path d="M0,0 V20" fill="none" stroke="${OL}" stroke-width="7.4" stroke-linecap="round"/><path d="M0,0 V20" fill="none" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/><rect x="-4" y="-3" width="8" height="4" fill="#8a8f96" stroke-width="1.2"/>`+
  `<path d="M-2.4,-3 V-12 L-7,-19 H7 L2.4,-12 V-3Z" fill="#d6dde4"/><path d="M-5,-17 H5" fill="none" stroke="#fff" stroke-width="1.2"/></g>`,
 /* 烤栗子紙袋 */
 chest22:nut(-5,-10)+nut(5,-12)+nut(0,-8)+`<path d="M-11,-8 L-9,14 H9 L11,-8 L7,-5 L3,-8 L-1,-5 L-5,-8 L-8,-5Z" fill="#c9a26a"/><circle cx="0" cy="4" r="4" fill="#c4473c" stroke-width="1"/>`+
  `<path d="M-4,-18 q-2,-3 0,-6 M3,-19 q-2,-3 0,-6" fill="none" stroke="#c9bfae" stroke-width="1.2" stroke-linecap="round"/>`,
 /* 冰淇淋甜筒：格紋餅乾筒＋香草、草莓兩球＋櫻桃 */
 cone22:`<path d="M-8,-4 L0,18 L8,-4Z" fill="#d9a35f"/><path d="M-5,0 L3,12 M0,-4 L5,6 M-6,4 L-2,0 M5,0 L-3,12" fill="none" stroke="#a8703f" stroke-width="1"/>`+
  `<circle cx="0" cy="-8" r="8" fill="#fbf3d8"/><circle cx="0" cy="-17" r="6.5" fill="#f2a6b8"/><circle cx="1" cy="-24" r="2.4" fill="#c4473c" stroke-width="1"/>`});
Object.assign(DECOY,{
 swanP22:`<path d="M-15,8 Q-17,-2 -6,-2 Q-2,-2 2,2 Q4,-6 3,-14 Q2,-21 8,-21 Q13,-21 13,-16 L17,-15 L13,-13 Q9,-14 9,-10 Q10,0 12,4 Q16,8 10,12 H-10 Q-15,12 -15,8Z" fill="#fbf9f3"/>`+
  `<path d="M-10,4 Q-2,0 6,6" fill="none" stroke="#d8d2c4" stroke-width="1.2"/><path d="M13,-16 L17,-15 L13,-13Z" fill="#e8a03a" stroke-width="1"/><circle cx="9" cy="-17" r="1" fill="#2b2420" ${NS_}/>`,
 /* 軟木塞圓玻璃瓶（瓶塞、底座和雪花球的木頭同色） */
 jar22:`<rect x="-5" y="-22" width="10" height="8" rx="2" fill="#a8703f"/><path d="M-3,-20 h2 M0,-17 h3" fill="none" stroke="#7a4a2a" stroke-width="1"/><path d="M-4,-14 V-11 Q-13,-8 -13,1 Q-13,10 -6,12 H6 Q13,10 13,1 Q13,-8 4,-11 V-14Z" fill="#dff1fa"/>`+
  `<path d="M-8,-4 Q-9,2 -7,7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M-12,8 H12 L10,14 H-10Z" fill="#a8703f"/>`,
 /* 同色直排輪 */
 inline22:`<path d="M-9,-18 H3 Q4,-6 6,-4 L13,-2 Q17,0 16,5 H-10 Q-11,-6 -9,-18Z" fill="#fbf9f3"/><path d="M-6,-14 L1,-12 M-6,-10 L2,-8 M-6,-6 L3,-5" fill="none" stroke="#e07a8a" stroke-width="1.2"/>`+
  `<rect x="-10" y="5" width="26" height="4" rx="1.5" fill="#c9d2da"/>`+[-6,1,8,14].map(x=>`<circle cx="${x}" cy="12" r="3.2" fill="#e07a8a" stroke-width="1.2"/>`).join(''),
 /* 挖冰淇淋匙 */
 scoop22:`<g transform="rotate(-24)"><path d="M0,2 V22" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M0,2 V22" fill="none" stroke="#c4473c" stroke-width="4" stroke-linecap="round"/>`+
  `<path d="M-9,-8 Q-9,2 0,2 Q9,2 9,-8Z" fill="#c9d2da"/><path d="M-9,-8 H9" fill="none"/><path d="M-5,-5 Q-4,-1 0,-1" fill="none" stroke="#fff" stroke-width="1.4"/></g>`,
 /* 冰晶（同雪花形） */
 crystal22:`<path d="${flake(16,10)}" fill="#cfe6f2"/><path d="M0,-11 V11 M-9.5,-5.5 L9.5,5.5 M9.5,-5.5 L-9.5,5.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle r="2.6" fill="#fff" stroke-width="1"/>`,
 /* 兩顆粉紅毛線球（使用者選 B） */
 yarnB22:`<path d="M-12,4 Q-6,-14 2,-10 Q10,-6 12,4" fill="none" stroke="#e07a8a" stroke-width="1.6"/>`+fuzz(-12,6,8,'#f2a6b8','#fbe0e6')+fuzz(12,6,8,'#f2a6b8','#fbe0e6'),
 stone22:`<path d="M-15,4 Q-16,-7 -4,-9 Q10,-11 15,-3 Q17,6 6,9 Q-10,11 -15,4Z" fill="#9aa2aa"/><path d="M-8,-3 q3,-2 6,0 M4,2 q3,-2 5,0" fill="none" stroke="#7d848c" stroke-width="1.2"/>`,
 spat22:`<g transform="rotate(32)"><path d="M0,-2 V20" fill="none" stroke="${OL}" stroke-width="5.4" stroke-linecap="round"/><path d="M0,-2 V20" fill="none" stroke="#d8b078" stroke-width="3.4" stroke-linecap="round"/><path d="M-6,-20 Q-7,-8 -2,-2 H2 Q7,-8 6,-20 Q0,-23 -6,-20Z" fill="#d8b078"/></g>`,
 corn22:[[-5,-10],[5,-11],[0,-14],[-2,-7],[4,-6]].map(([x,y])=>`<path d="M${x-3},${y} q0,-4 3,-4 q4,0 3,4 q0,3 -3,3 q-3,0 -3,-3Z" fill="#fbf3d8" stroke-width="1"/>`).join('')+
  `<path d="M-11,-8 L-9,14 H9 L11,-8Z" fill="#fbf9f3"/><path d="M-7,-8 L-6,14 M-1,-8 V14 M5,-8 L4,14" fill="none" stroke="#c4473c" stroke-width="2.4"/>`,
 paper22:`<path d="M-9,-14 L0,18 L9,-14 Q0,-18 -9,-14Z" fill="#efe4cc"/><path d="M-6,-6 L6,-8 M-4,2 L4,1" fill="none" stroke="#c9bfae" stroke-width="1.2"/>`});
const SCL=(o,t)=>Object.entries(t).forEach(([k,v])=>{if(o[k])o[k]=`<g transform="scale(${v})">${o[k]}</g>`});
SCL(ART,{swan22:.98,globe22:1,skate22:1,sbclip22:.92,cookie22:.98,muffs22:.95,curl22:1,chisel22:.92,chest22:1,cone22:.95});
SCL(DECOY,{swanP22:.98,jar22:1,inline22:1,scoop22:.92,crystal22:.98,yarnB22:.95,stone22:1,spat22:.92,corn22:1,paper22:.95});
/* 老朋友：熱可可（第 3 關）、烤棉花糖（第 10 關）——跟著第 21 關一起載入時 typeOf 可能拿不到，自己寫一份後備 */
const mug=cream=>`<path d="M10,-2 Q18,-2 17,5 Q16,11 9,9" fill="none" stroke-width="2.4"/><path d="M-10,-6 L-9,12 Q0,15 9,12 L10,-6Z" fill="#f1ead8"/><path d="M-9.6,2 L9.6,2" fill="none" stroke="#c4473c" stroke-width="3"/>`+(cream?`<path d="M-11,-5 Q-13,-12 -5,-12 Q-2,-19 4,-15 Q11,-15 11,-5Z" fill="#fffaf0"/><circle cx="2" cy="-15" r="2" fill="#a0623a" stroke-width="1"/>`:`<ellipse cx="0" cy="-6" rx="10" ry="3" fill="#6b4a2b"/>`);
if(!ART.cocoa)ART.cocoa=mug(true);if(!DECOY.coffee)DECOY.coffee=mug(false);
if(!ART.marsh902)ART.marsh902=`<g transform="rotate(-38)"><path d="M-19,0 H18" fill="none" stroke="${OL}" stroke-width="4.4"/><path d="M-19,0 H18" fill="none" stroke="#a8784a" stroke-width="2.2"/>`+[1,10].map(x=>`<rect x="${x}" y="-5.5" width="8" height="11" rx="3" fill="#fbf6ea"/><path d="M${x+4},-5.5 h1 q3,0 3,3 v5 q0,3 -3,3 h-1Z" fill="#d99a4a" stroke="none"/><rect x="${x}" y="-5.5" width="8" height="11" rx="3" fill="none"/>`).join('')+`</g>`;
const PEB=`<ellipse cx="-5" cy="2" rx="7" ry="5.5" fill="#e8e6e0"/><ellipse cx="6" cy="0" rx="6" ry="5" fill="#dcdad2"/><circle cx="-7" cy="1" r=".9" fill="#9a968c" stroke="none"/><circle cx="7" cy="-1" r=".9" fill="#9a968c" stroke="none"/><circle cx="-2" cy="4" r=".8" fill="#9a968c" stroke="none"/>`;
const OLD={cocoa:{id:'cocoa',name:'熱可可',short:'熱可可',r:14,rot:8},marsh902:{id:'marsh902',name:'烤棉花糖',short:'棉花糖',r:15,rot:20}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const TYPES=[
 old('cocoa',['market22','north22','igloo22','eastN22']),old('marsh902',['market22','south22','igloo22','north22']),
 {id:'swan22',name:'冰雕小天鵝',short:'冰天鵝',r:16,rot:6,regions:['plaza22','westN22','north22','lake22']},
 {id:'globe22',name:'雪花玻璃球',short:'雪花球',r:15,rot:6,regions:['market22','igloo22','eastM22','plaza22']},
 {id:'skate22',name:'花式溜冰鞋',short:'溜冰鞋',r:16,rot:12,regions:['lake22','lake22','eastS22','westM22']},
 {id:'sbclip22',name:'雪球夾',short:'雪球夾',r:16,rot:20,regions:['slide22','westS22','plaza22','east22']},
 {id:'cookie22',name:'雪花糖霜餅乾',short:'雪花餅乾',r:15,rot:25,regions:['market22','north22','eastM22','south22']},
 {id:'muffs22',name:'毛茸茸耳罩',short:'耳罩',r:15,rot:12,regions:['lake22','slide22','market22','eastS22']},
 {id:'curl22',name:'冰壺',short:'冰壺',r:15,rot:6,regions:['lake22','lake22','east22','market22']},
 {id:'chisel22',name:'雕冰鑿子',short:'鑿子',r:16,rot:20,regions:['plaza22','westN22','north22','eastN22']},
 {id:'chest22',name:'烤栗子紙袋',short:'烤栗子',r:15,rot:10,regions:['market22','south22','slide22','eastS22']},
 {id:'cone22',name:'冰淇淋甜筒',short:'甜筒',r:15,rot:15,regions:['slide22','market22','westM22','plaza22']}];
LEVELS[N].types=TYPES;
/* BORROW：不借（使用者確認，和雪橇犬驛站一樣） */

/* ================= 5. 地形（地面層） ================= */
const sh=(w,o=.12)=>`<ellipse cx="3" cy="1" rx="${w}" ry="${f(w*.18)}" fill="#5a6a8a" opacity="${o}" ${NS_}/>`;
const glow=(x,y,rr,o=.35,c='#ffd88a')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${c}" opacity="${f(o*.5)}" ${NS_}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr*.55)}" fill="${c}" opacity="${f(o)}" ${NS_}/>`;
/* 冰燈（地面層小冰磚，中間燭光）：步道兩旁一路排 */
const lanternG=(x,y)=>glow(x,y-8,26,.32)+`<path d="M${f(x-7)},${f(y)} V${f(y-14)} Q${f(x)},${f(y-19)} ${f(x+7)},${f(y-14)} V${f(y)}Z" fill="#dff1fa" stroke="${OL}" stroke-width="1.4"/><path d="M${f(x)},${f(y-4)} q-2.4,-3 0,-6.4 q2.4,3.4 0,6.4Z" fill="#f2a03a" ${NS_}/>`;
const PATHS=[
 [[450,650],[600,640],[800,620],[1000,650],[1200,630],[1400,650],[1600,640],[1800,660],[2100,650],[2250,645]], /* 北岸冰燈步道 */
 [[1350,2460],[1350,2250],[1340,2080],[1300,1960],[1200,1820],[1150,1700],[1100,1520],[1060,1400],[980,1300],[900,1200],[880,1000],[930,800],[1000,650]], /* 南門 → 市集 → 冰雕廣場 → 北岸 */
 [[1300,1960],[1500,1900],[1700,1800],[1830,1640]], /* 市集 → 滑梯 */
 [[1100,1520],[1300,1420],[1600,1380],[1880,1320],[1990,1100],[1960,900],[1850,700]]]; /* 南岸 → 東岸 → 冰屋村 */
function ground(){let s='';const S=H.SCENES[N],GX=S.x0-500,GW=S.x1-S.x0+1000;
 s+=`<defs><linearGradient id="sky22" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3f4a86"/><stop offset=".45" stop-color="#8a6fa8"/><stop offset=".78" stop-color="#e89a8a"/><stop offset="1" stop-color="#f6c49a"/></linearGradient></defs>`;
 /* 彩蛋：點冰雕城堡 → 燈依序變色＋小煙火 */
 s+=`<style>.lit22 .cg22{animation:cg22 3.6s ease-in-out}@keyframes cg22{0%,100%{fill:#bfe8ff}25%{fill:#7ab8ff}50%{fill:#b88aff}75%{fill:#ff9ad0}}`+
  `.fw22{opacity:0}.lit22 .fw22{animation:fw22 1.4s ease-out}.lit22 .fw22.b{animation-delay:.7s}.lit22 .fw22.c{animation-delay:1.4s}@keyframes fw22{0%{opacity:1;transform:scale(.1)}70%{opacity:1}100%{opacity:0;transform:scale(1)}}.fw22{transform-box:fill-box;transform-origin:50% 50%}</style>`;
 s+=`<rect x="${GX}" y="-400" width="${GW}" height="${S.y1+900}" fill="#f2eef4" ${NS_}/>`;
 s+=`<rect x="${GX}" y="-400" width="${GW}" height="840" fill="url(#sky22)" ${NS_}/>`;
 /* 星星、月亮 */
 for(let i=0;i<46;i++)s+=`<circle cx="${f(sr(GX,GX+GW))}" cy="${f(sr(-380,180))}" r="${f(sr(1.2,2.6))}" fill="#fffbe8" opacity="${f(sr(.5,.95))}" ${NS_}/>`;
 s+=`<circle cx="1900" cy="40" r="34" fill="#fff6d8" opacity=".25" ${NS_}/><path d="M1886,16 A26,26 0 1,0 1916,60 A20,20 0 1,1 1886,16Z" fill="#fff6d8" ${NS_}/>`;
 /* 遠山（藍紫） */
 const peak=(x,y,w,h,c)=>`<path d="M${x-w},${y} L${f(x-w*.35)},${f(y-h*.7)} L${x},${y-h} L${f(x+w*.4)},${f(y-h*.62)} L${x+w},${y}Z" fill="${c}"/><path d="M${f(x-w*.35)},${f(y-h*.7)} L${x},${y-h} L${f(x+w*.4)},${f(y-h*.62)} L${f(x+w*.15)},${f(y-h*.5)} L${x},${f(y-h*.6)} L${f(x-w*.2)},${f(y-h*.52)}Z" fill="#f0e8f4" stroke-width="1.4"/>`;
 [[300,400,300,280],[900,400,340,330],[1500,400,380,360],[2100,400,320,300],[2600,400,300,260]].forEach(([x,y,w,h])=>s+=`<g opacity=".55">${peak(x,y,w,h,'#9a8cc0')}</g>`);
 [[620,430,260,190],[1200,430,300,230],[1820,430,280,200],[2400,430,260,180],[100,430,260,180]].forEach(([x,y,w,h])=>s+=peak(x,y,w,h,'#7d78a8'));
 /* 對岸小鎮的燈火（遠景剪影） */
 s+=`<path d="M${GX},440 Q600,420 900,436 Q1200,416 1500,434 Q1800,418 2100,432 Q2400,420 ${GX+GW},432 V${S.y1+500} H${GX}Z" fill="#eef0f6"/>`;
 {let x=GX+40;while(x<GX+GW){const w=sr(30,60),h=sr(26,56);s+=`<path d="M${f(x)},450 V${f(450-h)} L${f(x+w/2)},${f(450-h-18)} L${f(x+w)},${f(450-h)} V450Z" fill="#5a5a86" stroke-width="1.4"/>`;
  for(let k=0;k<2;k++)if(r()<.7)s+=`<rect x="${f(x+6+k*(w-18))}" y="${f(450-h+8)}" width="7" height="8" fill="#ffd88a" ${NS_}/>`;x+=w+sr(4,30)}}
 /* 雪松林（地面層，一排排；有的樹掛小燈） */
 const tree=(x,y,k,lit)=>`<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><path d="M0,-70 L14,-44 L7,-44 L20,-22 L10,-22 L24,-4 L-24,-4 L-10,-22 L-20,-22 L-7,-44 L-14,-44Z" fill="#33504a"/><path d="M0,-70 L7,-57 L2,-55 L-3,-52 L-7,-57Z M-7,-44 L-1,-40 L7,-44Z M-10,-22 L-2,-18 L10,-22Z" fill="${SNOW}" stroke-width="1.2"/><rect x="-3" y="-4" width="6" height="6" fill="#5a4030"/>`+
  (lit?[[-6,-50],[5,-40],[-10,-28],[9,-18],[-2,-12]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2" fill="#ffd88a" ${NS_}/>`).join(''):'')+`</g>`;
 const rows=[];for(let row=0;row<3;row++)for(let x=GX+20;x<GX+GW;x+=sr(34,58))rows.push([x+sr(-10,10),470+row*24+sr(-6,6),.7+row*.12+sr(-.05,.08),r()<.2]);
 rows.sort((a,b)=>a[1]-b[1]).forEach(([x,y,k,l])=>s+=tree(x,y,k,l));
 /* 黃昏的暖光（淡橘大片）、雪地的淡影 */
 [[1350,1700,560,240],[800,900,260,300],[1860,680,240,120]].forEach(([x,y,a,b])=>s+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#ffd8b8" opacity=".25" ${NS_}/>`);
 for(let i=0;i<80;i++){const x=sr(GX,GX+GW),y=sr(560,S.y1+300);if(inLake(x,y,40))continue;s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sr(40,120))}" ry="${f(sr(10,26))}" fill="${pk(['#e8e4ee','#ece6f0','#e4e2ea'])}" ${NS_} opacity=".8"/>`}
 /* 步道（被踩實的雪路，不畫框線） */
 PATHS.forEach((pts,k)=>{const d='M'+chaikin(pts,3).map(p=>p.map(f).join(',')).join(' L');s+=`<path d="${d}" fill="none" stroke="#e6dfe8" stroke-width="${k===1?66:54}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><path d="${d}" fill="none" stroke="#f8f4f6" stroke-width="${k===1?34:26}" stroke-linecap="round" stroke-linejoin="round"/>`});
 /* 冰湖 */
 {const {cx,cy,rx,ry}=LAKE;
  s+=`<ellipse cx="${cx}" cy="${cy+6}" rx="${rx+22}" ry="${ry+18}" fill="#e2e6ee" ${NS_}/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#b8d8ea" stroke-width="2.4"/><ellipse cx="${cx}" cy="${cy}" rx="${rx*.86}" ry="${ry*.82}" fill="#c8e2ef" ${NS_}/>`;
  /* 冰面倒映的暖光 */
  [[1200,960,140,40],[1620,1150,160,44],[1420,1060,90,26]].forEach(([x,y,a,b])=>s+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#ffd8c8" opacity=".35" ${NS_}/>`);
  /* 溜冰刀痕（白色弧線） */
  for(let i=0;i<34;i++){const a=sr(0,6.28),k=sr(.2,.8),x=cx+Math.cos(a)*rx*k,y=cy+Math.sin(a)*ry*k;s+=`<path d="M${f(x)},${f(y)} q${f(sr(20,50))},${f(sr(-14,14))} ${f(sr(40,90))},${f(sr(-6,6))}" fill="none" stroke="#fff" stroke-width="${f(sr(1.4,2.6))}" stroke-linecap="round" opacity=".85"/>`}
  for(let i=0;i<12;i++){const a=sr(0,6.28),k=sr(.2,.85),x=cx+Math.cos(a)*rx*k,y=cy+Math.sin(a)*ry*k;s+=`<path d="M${f(x)},${f(y)} l${f(sr(6,12))},${f(sr(4,9))} l${f(sr(6,12))},${f(sr(-6,2))}" fill="none" stroke="#8fb6c8" stroke-width="1.2"/>`}
  /* 冰釣角落（西北邊）：三個冰洞 */
  [[1040,940],[1090,980],[1010,1000]].forEach(([x,y])=>s+=`<ellipse cx="${x}" cy="${y}" rx="13" ry="6" fill="#4a7a9a" stroke-width="1.6"/><ellipse cx="${x}" cy="${y-1}" rx="17" ry="8" fill="none" stroke="${SNOW}" stroke-width="3"/>`);
  /* 岸邊雪簷 */
  s+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx+3}" ry="${ry+3}" fill="none" stroke="${SNOW}" stroke-width="9"/><ellipse cx="${cx}" cy="${cy}" rx="${rx+6}" ry="${ry+6}" fill="none" stroke="#2b2420" stroke-width="1.6" stroke-dasharray="40 26" opacity=".3"/>`}
 /* 步道兩旁的冰燈（固定位置，不用亂數） */
 [0,1,3].forEach(k=>{const pts=chaikin(PATHS[k],3);for(let i=2;i<pts.length-1;i+=k===0?3:4){const [x,y]=pts[i],[x2,y2]=pts[i+1],dx=x2-x,dy=y2-y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,o=k===1?42:34;
  [1,-1].forEach(sg=>{const px=x+nx*o*sg,py=y+ny*o*sg;if(!inLake(px,py,26))s+=lanternG(px,py)})}});
 /* 冰雕廣場的冰磚地坪 */
 s+=`<ellipse cx="790" cy="1010" rx="190" ry="380" fill="#e8eef6" ${NS_}/>`;
 for(let y=680;y<1360;y+=40)for(let x=640;x<950;x+=56){if(((x-790)/180)**2+((y-1010)/370)**2<1)s+=`<rect x="${x+(y/40%2)*28-26}" y="${y-18}" width="50" height="34" rx="4" fill="#f2f6fa" stroke="#d4dce8" stroke-width="1.2"/>`}
 /* 市集的木板地 */
 s+=`<ellipse cx="1120" cy="1720" rx="460" ry="220" fill="#ece2d8" ${NS_}/>`;
 /* 雪溜滑梯底下的滑道延伸（被滑出來的痕跡） */
 /* 加寬兩側（12-01）：冰雕比賽的冰磚地坪、迷宮雪地、雪人區滾雪球的痕跡；東邊桑拿木平台、帳篷前的踩實雪地、看台前的雪道 */
 s+=`<ellipse cx="530" cy="860" rx="92" ry="230" fill="#e8eef6" ${NS_}/>`;
 for(let y=660;y<1080;y+=40)for(let x=460;x<610;x+=56){if(((x-530)/86)**2+((y-860)/222)**2<1)s+=`<rect x="${x+(y/40%2)*28-26}" y="${y-18}" width="50" height="34" rx="4" fill="#f2f6fa" stroke="#d4dce8" stroke-width="1.2"/>`}
 s+=`<ellipse cx="535" cy="1300" rx="96" ry="70" fill="#eef3f8" ${NS_}/>`;
 [[470,1840,600,1800],[480,1960,590,2010],[500,2120,600,2080]].forEach(([a,b,c,d])=>s+=`<path d="M${a},${b} Q${(a+c)/2},${(b+d)/2+14} ${c},${d}" fill="none" stroke="#dfe6ee" stroke-width="12" stroke-linecap="round"/>`);
 s+=`<rect x="2090" y="760" width="150" height="40" rx="4" fill="${WOOD2}" stroke-width="1.6"/><path d="M2090,780 H2240" fill="none" stroke="#8a5a32" stroke-width="1"/>`;
 s+=`<ellipse cx="2165" cy="1250" rx="90" ry="40" fill="#ece2d8" ${NS_}/>`;
 /* 看台前面的雪橇滑道（使用者 12-01 選 A：看台要有東西可以看）：從東邊場外滑進來，西端圓頭停下 */
 s+=`<path d="M2010,1934 H2420" fill="none" stroke="#cfe0ee" stroke-width="34" stroke-linecap="round"/><path d="M2010,1917 H2420 M2010,1951 H2420" fill="none" stroke="#fbf9f3" stroke-width="6" stroke-linecap="round"/>`;
 s+=`<path d="M1760,1760 Q1700,1900 1640,2000" fill="none" stroke="#dfe8f0" stroke-width="40" stroke-linecap="round"/><path d="M1820,1780 Q1800,1920 1780,2030" fill="none" stroke="#dfe8f0" stroke-width="40" stroke-linecap="round"/>`;
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round">${s}</g>`}

/* ================= 6. 佈景美術 ================= */
function spruce22(k=1,lit=r()<.35){const c=pk(['#33504a','#3a5a50','#2f4a44']);let g=`<g transform="scale(${f(k)})">`+sh(26,.16)+`<rect x="-4" y="-12" width="8" height="13" fill="#5a4030"/>`;
 [[28,-10,30],[24,-32,30],[20,-54,28],[15,-74,26],[10,-92,22]].forEach(([w,y,h])=>{g+=`<path d="M${-w},${y} L0,${y-h} L${w},${y}Z" fill="${c}"/><path d="M${f(-w*.75)},${f(y-h*.3)} Q${f(-w*.3)},${f(y-h*.16)} 0,${f(y-h*.34)} Q${f(w*.3)},${f(y-h*.16)} ${f(w*.75)},${f(y-h*.3)} L0,${y-h}Z" fill="${SNOW}" stroke-width="1.4"/>`});
 if(lit)[[-14,-20],[10,-26],[-8,-44],[12,-50],[-4,-66],[6,-80],[-16,-36],[18,-14]].forEach(([x,y],i)=>g+=`<circle cx="${x}" cy="${y}" r="2.6" fill="${['#ffd88a','#ff9a8a','#9ad8ff'][i%3]}" stroke-width=".8"/>`);
 return g+`</g>`}
/* 冰雕的立體感（使用者 11-23：冰雕要有立體感）：正面淡藍、右側面深一點、頂面最亮，左邊緣一條白色高光 */
const ICES='#a9cfe3',ICET='#f0f9fd';
function block3d(x,y,w,h,d,front=ICE){const L=x-w/2,R=x+w/2,T0=y-h,dy=d*.6;
 return `<path d="M${R},${T0} L${R+d},${T0-dy} V${y-dy} L${R},${y}Z" fill="${ICES}"/><path d="M${L},${T0} L${L+d},${T0-dy} H${R+d} L${R},${T0}Z" fill="${ICET}"/><rect x="${L}" y="${T0}" width="${w}" height="${h}" fill="${front}"/>`+
  `<path d="M${L+3},${T0+4} V${y-3}" stroke="#fff" stroke-width="2.4" opacity=".85" stroke-linecap="round"/>`}
/* 圓錐屋頂：左半亮、右半暗 */
const cone3d=(x,y,w,h)=>`<path d="M${x-w},${y} L${x},${y-h} L${x+w*.25},${y}Z" fill="${ICET}"/><path d="M${x+w*.25},${y} L${x},${y-h} L${x+w},${y}Z" fill="${ICES}"/><path d="M${x-w},${y} L${x},${y-h} L${x+w},${y}" fill="none"/>`;
const crenel=(x0,x1,y,d)=>{let g='';for(let x=x0;x<x1-4;x+=12)g+=`<path d="M${x},${y} V${y-9} H${x+8} V${y}" fill="${ICE}"/><path d="M${x+8},${y-9} L${x+8+d*.4},${y-9-d*.25} V${y-d*.25} L${x+8},${y}Z" fill="${ICES}" stroke-width="1.2"/>`;return g};
/* 大冰雕城堡（彩蛋：點了燈依序變色＋小煙火） */
function iceCastle22(){let g=sh(116,.16);
 g+=block3d(0,6,214,16,14,ICE2);
 /* 後面的主塔 */
 g+=block3d(0,-10,54,170,12)+crenel(-27,27,-180,12)+cone3d(6,-190,30,58);
 /* 城牆 */
 g+=block3d(0,-10,160,80,12)+crenel(-80,80,-90,12);
 /* 兩側塔樓 */
 [-84,84].forEach(x=>g+=block3d(x,-10,40,130,10)+crenel(x-20,x+20,-140,10)+cone3d(x+5,-150,24,48));
 /* 冰塊接縫、刻痕 */
 g+=`<path d="M-80,-70 H80 M-80,-40 H80 M-40,-90 V-10 M40,-90 V-10" fill="none" stroke="${ICED}" stroke-width="1.1" opacity=".6"/>`;
 /* 裡面的燈（.cg22 會變色） */
 [[-84,-110],[84,-110],[0,-150],[-40,-56],[40,-56],[0,-56]].forEach(([x,y])=>g+=`<circle cx="${x}" cy="${y}" r="16" fill="#bfe8ff" opacity=".35" ${NS_}/>`);
 g+=`<path d="M-18,-10 V-44 Q0,-64 18,-44 V-10Z" class="cg22" fill="#bfe8ff"/><path d="M-18,-10 V-44 Q-16,-52 -8,-56" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`;
 [[-84,-118],[84,-118],[0,-160],[-46,-60],[46,-60]].forEach(([x,y])=>g+=`<path d="M${x-7},${y+12} V${y} Q${x},${y-10} ${x+7},${y} V${y+12}Z" class="cg22" fill="#bfe8ff" stroke-width="1.4"/>`);
 g+=`<path d="M6,-248 V-270 L20,-264 L6,-258" fill="#c4473c" stroke-width="1.4"/>`;
 /* 小煙火（平常看不到） */
 const fw=(x,y,c,cl)=>`<g class="fw22 ${cl}">`+[...Array(10)].map((_,i)=>{const a=i*Math.PI/5;return `<path d="M${f(x+Math.cos(a)*10)},${f(y+Math.sin(a)*10)} L${f(x+Math.cos(a)*30)},${f(y+Math.sin(a)*30)}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="5" fill="${c}" ${NS_}/></g>`;
 g+=fw(-70,-280,'#ffd88a','a')+fw(60,-300,'#ff9ad0','b')+fw(0,-330,'#9ad8ff','c');
 return g}
/* 冰雕熊（站起來揮手）、冰雕鯨魚（噴水）：右邊一片暗面、左邊亮面＋高光，站在立體冰座上 */
function iceBear22(){let g=sh(48,.16)+block3d(0,4,80,14,10,ICE2);
 g+=`<path d="M-26,-12 Q-32,-60 -14,-74 Q0,-80 14,-74 Q32,-60 26,-12Z" fill="${ICE}"/><path d="M8,-76 Q32,-62 26,-12 H12 Q22,-50 8,-76Z" fill="${ICES}" ${NS_} opacity=".9"/>`;
 g+=`<circle cx="0" cy="-88" r="20" fill="${ICE}"/><path d="M8,-106 Q22,-98 18,-80 Q12,-70 2,-68 Q14,-80 8,-106Z" fill="${ICES}" ${NS_}/><circle cx="-15" cy="-104" r="7" fill="${ICE}"/><circle cx="15" cy="-104" r="7" fill="${ICES}"/>`;
 g+=`<ellipse cx="0" cy="-82" rx="9" ry="6" fill="#eaf5fb" stroke-width="1.4"/><circle cx="0" cy="-85" r="2.4" fill="#7aaac4" ${NS_}/><circle cx="-7" cy="-92" r="1.8" fill="#7aaac4" ${NS_}/><circle cx="7" cy="-92" r="1.8" fill="#7aaac4" ${NS_}/>`;
 g+=`<path d="M22,-60 Q40,-76 42,-96" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M22,-60 Q40,-76 42,-96" fill="none" stroke="${ICES}" stroke-width="10" stroke-linecap="round"/><path d="M-22,-58 Q-30,-44 -26,-34" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M-22,-58 Q-30,-44 -26,-34" fill="none" stroke="${ICE}" stroke-width="10" stroke-linecap="round"/>`;
 g+=`<path d="M-10,-30 Q0,-24 10,-30 M-18,-50 Q-14,-40 -18,-30" fill="none" stroke="${ICED}" stroke-width="1.4"/><path d="M-18,-66 Q-23,-48 -21,-26 M-12,-100 Q-16,-94 -16,-86" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>`;
 return g}
function iceWhale22(){let g=sh(64,.16)+block3d(0,4,116,14,12,ICE2);
 g+=`<path d="M-50,-14 Q-60,-56 -10,-60 Q36,-62 48,-34 Q54,-18 40,-14Z" fill="${ICE}"/><path d="M-48,-30 Q-74,-44 -78,-66 Q-62,-56 -56,-58 Q-60,-70 -52,-80 Q-46,-56 -40,-46Z" fill="${ICE}"/>`;
 g+=`<path d="M-46,-22 Q0,-10 46,-26 Q52,-18 40,-14 H-50Z" fill="${ICES}" ${NS_} opacity=".9"/><path d="M20,-58 Q44,-50 48,-34 Q40,-40 26,-46Z" fill="${ICES}" ${NS_}/>`;
 g+=`<path d="M-36,-26 Q0,-16 40,-26" fill="none" stroke="${ICED}" stroke-width="1.4"/><circle cx="30" cy="-38" r="2.2" fill="#7aaac4" ${NS_}/><path d="M38,-28 Q44,-26 46,-30" fill="none" stroke="${ICED}" stroke-width="1.4"/>`;
 g+=`<path d="M10,-62 Q4,-84 -6,-90 M10,-62 Q14,-86 26,-92 M10,-62 V-94" fill="none" stroke="#bfe8ff" stroke-width="4" stroke-linecap="round"/><path d="M-40,-50 Q-24,-58 -6,-57 M-66,-62 Q-62,-56 -56,-56" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>`;
 return g}
/* 冰雕企鵝群（中間空一格給故事的小企鵝） */
function penRow22(){let g=sh(94,.14)+block3d(0,6,192,14,12,ICE2);
 [-74,-38,38,74].forEach(x=>g+=T(x,-6,1.15,penguin(true)));
 return g}
/* 雕冰師傅：用長長的冰鋸鋸冰塊（不拿鑿子，免得像要找的東西） */
function carveG22(){let g=sh(50)+`<rect x="4" y="-40" width="44" height="40" fill="${ICE}"/><path d="M8,-36 L44,-4 M8,-20 H44" fill="none" stroke="${ICED}" stroke-width="1.2"/>`;
 const saw=`<path d="M8,-16 L30,-30" fill="none" stroke="${OL}" stroke-width="2"/><path d="M14,-30 L40,-30" fill="none" stroke="#9aa2aa" stroke-width="5"/><path d="M14,-27.6 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2" fill="none" stroke="${OL}" stroke-width="1"/>`;
 g+=act(-20,0,1,{view:'side',pose:'reach',plain:true,top:'coat',shirt:'#6f7f9a',pants:'#3d3833',hat:HPB,mood:0,extra:saw},'nod');
 g+=`<g fill="#fff" ${NS_}><circle cx="44" cy="-30" r="2"/><circle cx="48" cy="-36" r="1.4"/><circle cx="40" cy="-38" r="1.2"/></g>`;
 return g}
/* 冰屋（圓頂雪屋＋小隧道門口，裡面暖光；有時有人探頭） */
function igloo22(peek=r()<.5){let g=sh(64,.14);
 g+=`<path d="M-56,0 Q-58,-70 0,-72 Q58,-70 56,0Z" fill="#f4f8fc"/>`;
 [-14,-28,-42,-56].forEach((y,i)=>{const w=Math.sqrt(Math.max(0,1-(y/72)**2))*56;g+=`<path d="M${f(-w)},${y} Q0,${y-6} ${f(w)},${y}" fill="none" stroke="#c8d6e4" stroke-width="1.4"/>`;for(let x=-w+10+(i%2)*9;x<w-6;x+=18)g+=`<path d="M${f(x)},${y} v${i?14:14}" stroke="#c8d6e4" stroke-width="1.2"/>`});
 g+=`<path d="M24,0 V-26 Q40,-40 56,-26 V0Z" fill="#f4f8fc"/>`+glow(40,-12,22,.4)+`<path d="M30,0 V-18 Q40,-28 50,-18 V0Z" fill="#ffcf7a"/>`;
 if(peek)g+=T(40,6,.62,act(0,0,-1,{view:'side',pose:'stand',mood:1}));
 return g}
/* 市集攤位（不賣要找的東西）：熱湯、椒鹽捲餅、蠟燭、毛線帽 */
function stall22(kind=ri(0,3)){const roof=['#c4473c','#4f7a52','#3f5f8a','#c98a4a'][kind];let g=sh(60,.15);
 g+=`<rect x="-52" y="-56" width="104" height="56" fill="${LOG2}"/><path d="M-52,-40 H52 M-52,-24 H52" fill="none" stroke="#8a5a32" stroke-width="1.2"/><rect x="-56" y="-30" width="112" height="10" fill="${LOG}"/>`;
 g+=`<path d="M-62,-56 L-50,-90 H50 L62,-56Z" fill="${roof}"/><path d="M-62,-56 Q-50,-48 -38,-56 Q-26,-48 -14,-56 Q-2,-48 10,-56 Q22,-48 34,-56 Q46,-48 62,-56" fill="${roof}"/><path d="M-64,-56 L-50,-94 H50 L64,-56" fill="none" stroke="${SNOW}" stroke-width="7" stroke-linejoin="round"/>`;
 g+=`<path d="M-56,-60 Q0,-48 56,-60" fill="none" stroke="#3d3833" stroke-width="1"/>`+[-44,-26,-8,10,28,46].map((x,i)=>`<circle cx="${x}" cy="${-56+Math.abs(x)*.08}" r="2.6" fill="${['#ffd88a','#ff9a8a','#9ad8ff'][i%3]}" stroke-width=".8"/>`).join('');
 if(kind===0)g+=`<path d="M-24,-30 Q-24,-46 -4,-46 Q16,-46 16,-30Z" fill="#3d3833"/><ellipse cx="-4" cy="-46" rx="20" ry="4" fill="#e0a060" stroke-width="1.2"/><g fill="#fff" opacity=".8" ${NS_}><circle cx="-4" cy="-56" r="5"><animate attributeName="cy" values="-54;-84" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="2.6s" repeatCount="indefinite"/></circle></g><rect x="26" y="-42" width="8" height="12" fill="#e8dcc4" stroke-width="1.2"/><rect x="36" y="-42" width="8" height="12" fill="#e8dcc4" stroke-width="1.2"/>`;
 if(kind===1)[[-34,-36],[-14,-38],[6,-36],[26,-38]].forEach(([x,y])=>g+=`<path d="M${x-8},${y+4} Q${x-10},${y-8} ${x},${y-8} Q${x+10},${y-8} ${x+8},${y+4} M${x-6},${y-6} L${x+6},${y+4} M${x+6},${y-6} L${x-6},${y+4}" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M${x-8},${y+4} Q${x-10},${y-8} ${x},${y-8} Q${x+10},${y-8} ${x+8},${y+4} M${x-6},${y-6} L${x+6},${y+4} M${x+6},${y-6} L${x-6},${y+4}" fill="none" stroke="#b8753a" stroke-width="3" stroke-linecap="round"/>`);
 if(kind===2)[[-36,12,'#c4473c'],[-24,18,'#fbf6ea'],[-10,14,'#e0b44a'],[4,20,'#9a6fa8'],[18,12,'#c4473c'],[32,16,'#fbf6ea']].forEach(([x,h,c])=>g+=`<rect x="${x-4}" y="${-30-h}" width="8" height="${h}" fill="${c}" stroke-width="1.2"/><path d="M${x},${-31-h} q-2,-4 0,-7 q2,3 0,7Z" fill="#f2a03a" ${NS_}/>`+glow(x,-36-h,8,.3));
 if(kind===3)[[-34,'#c4473c'],[-12,'#4f7a52'],[10,'#3f5f8a'],[32,'#e0b44a']].forEach(([x,c])=>g+=`<path d="M${x-9},-30 Q${x-9},-44 ${x},-44 Q${x+9},-44 ${x+9},-30Z" fill="${c}"/><path d="M${x-10},-33 H${x+10}" stroke="#fbf6ea" stroke-width="3"/><circle cx="${x}" cy="-46" r="3" fill="#fbf6ea" stroke-width="1"/>`);
 return g}
/* 火盆＋長椅：大家伸手取暖 */
function brazier22(){let g=sh(50)+`<path d="M-14,-14 L-10,0 M14,-14 L10,0" fill="none" stroke="${OL}" stroke-width="3"/><path d="M-18,-14 Q0,-6 18,-14 L16,-24 H-16Z" fill="#5a5f64"/>`;
 g+=glow(0,-30,40,.4,'#ffb070')+`<path d="M-10,-24 Q-12,-36 -4,-42 Q-4,-34 0,-32 Q2,-44 8,-48 Q8,-36 12,-24Z" fill="#f2803a"/><path d="M-4,-24 Q-4,-32 0,-34 Q4,-30 4,-24Z" fill="#ffd060" ${NS_}/>`;
 g+=act(-34,2,1,{view:'side',pose:'reach',mood:1},'nod')+act(34,2,-1,{view:'fq',pose:'reach',mood:2},'nod')+act(0,-30,1,{view:'bq',pose:'reach'});
 return g}
/* 雪溜滑梯：大雪丘＋冰滑道兩條＋階梯，排隊、滑下來的小朋友 */
function slide22(){let g=sh(150,.12);
 g+=`<path d="M-150,0 Q-140,-120 -20,-150 Q60,-160 110,-110 Q150,-60 150,0Z" fill="#f6f8fc"/><path d="M-20,-150 Q60,-160 110,-110 Q150,-60 150,0 H90 Q100,-80 40,-130Z" fill="#e2eaf2" ${NS_}/>`;
 /* 階梯（右後方） */
 for(let i=0;i<8;i++)g+=`<rect x="${92-i*9}" y="${-12-i*16}" width="34" height="8" rx="2" fill="#dfe8f0" stroke-width="1.4"/>`;
 /* 冰滑道（使用者選 B：不畫深色外框，淡藍冰道＋淡淡藍影）：上端貼齊雪丘的圓弧、下端順著地面拉平（用雪丘＋地面的形狀把滑道剪齊） */
 const SL1='M-14,-160 Q-64,-132 -94,-66 Q-112,-22 -150,-8 Q-176,0 -214,0',SL2='M20,-170 Q-12,-112 -34,-56 Q-48,-16 -80,-5 Q-100,0 -132,0';
 g+=`<defs><clipPath id="slclip22"><path d="M-150,0 Q-140,-120 -20,-150 Q60,-160 110,-110 Q150,-60 150,0Z M-240,0.5 V-22 H-140 V0.5Z"/></clipPath></defs><g clip-path="url(#slclip22)">`+
  [SL1,SL2].map(d=>`<path d="${d}" fill="none" stroke="#b4cfe0" stroke-width="32" stroke-linecap="butt" opacity=".55"/><path d="${d}" fill="none" stroke="#d6ecf6" stroke-width="24" stroke-linecap="butt"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" opacity=".8" transform="translate(-4,0)"/>`).join('')+`</g>`;
 /* 重畫雪丘輪廓線（滑道剪齊後，外緣的黑線要在最上面） */
 g+=`<path d="M-150,0 Q-140,-120 -20,-150 Q60,-160 110,-110 Q150,-60 150,0" fill="none"/>`;
 /* 小朋友：頂上排隊、滑到一半（坐在紅色滑墊上）、底下爬起來 */
 const mat=c=>`<path d="M-14,0 Q-14,4 -8,4 H12 Q16,4 16,-2" fill="${c}" stroke-width="1.4"/>`;
 g+=act(10,-150,-1,{view:'side',pose:'stand',mood:1},'hop')+act(40,-146,-1,{view:'side',pose:'stand'},'nod');
 g+=T(-78,-78,1,mat('#c4473c')+act(0,0,-1,{view:'side',pose:'sit',legs:'sit',mood:2,arm:2}))+T(-32,-50,1,mat('#3f5f8a')+act(0,0,-1,{view:'side',pose:'sit',legs:'sit',mood:1}));
 g+=act(-132,14,1,{view:'fq',pose:'up',mood:2},'hop');
 return g}
/* 打雪仗：兩邊各躲在小雪牆後丟雪球 */
function fightG22(){let g=sh(80);const wall=x=>`<path d="M${x-22},0 Q${x-22},-18 ${x},-20 Q${x+22},-18 ${x+22},0Z" fill="${SNOW}"/>`;
 const ball=`<circle cx="16" cy="-30" r="4" fill="#fff" stroke-width="1.2"/>`;
 g+=act(-60,-4,1,{view:'side',pose:'up',mood:2,extra:ball},'hop')+wall(-48)+act(60,-4,-1,{view:'side',pose:'crouch',mood:1})+wall(48);
 g+=`<circle cx="0" cy="-48" r="4" fill="#fff" stroke-width="1.2"/><path d="M-14,-44 q-6,1 -10,4 M-14,-50 q-6,-1 -10,-4" fill="none" stroke="#c8d6e4" stroke-width="1.6" stroke-linecap="round"/>`;
 return g}
/* 冰上：手牽手溜冰、跌倒的大人、踢雪橇（推著椅子溜）、轉圈圈的花式溜冰 */
const blade='<path d="M-9,1.6 H-1 M2,1.6 H10" fill="none" stroke="#9aa2ac" stroke-width="1.6" stroke-linecap="round"/>';
const skateG22=()=>sh(40)+act(-14,0,1,{view:'side',pose:'walk',extra:blade},'step')+act(14,0,1,{view:'side',pose:'reach',extra:blade},'step')+`<circle cx="2" cy="-12" r="3" fill="${pk(SKIN)}" stroke-width="1.4"/>`;
const slipG22=()=>sh(30)+`<path d="M-24,-2 q6,-3 12,0 M14,2 q6,-3 12,0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`+act(0,0,1,{view:'side',pose:'sit',legs:'sit',mood:1,extra:blade})+`<path d="M-14,-56 q-3,-6 0,-10 M-20,-50 q-4,-4 -2,-9" fill="none" stroke="#5aa8d8" stroke-width="1.6" stroke-linecap="round"/>`;
function kickG22(){let g=sh(40)+`<path d="M-30,2 H22 M-30,6 H22" fill="none" stroke="#5a5f64" stroke-width="2"/><path d="M-20,2 V-24 H-2 V2 M-20,-24 Q-24,-46 -20,-50 M-2,-24 Q2,-46 -2,-50 M-24,-50 H2" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-20,2 V-24 H-2 V2 M-20,-24 Q-24,-46 -20,-50 M-2,-24 Q2,-46 -2,-50 M-24,-50 H2" fill="none" stroke="#c4473c" stroke-width="3" stroke-linecap="round"/>`;
 g+=act(-12,-22,1,{view:'side',pose:'sit',legs:'sit',mood:2,s:.86});
 g+=act(18,0,-1,{view:'side',pose:'reach',mood:1,extra:blade},'step');
 return g}
const spinG22=()=>sh(20)+wrapAn('sway',act(0,0,1,{view:'front',pose:'stand',arm:2,mood:2,extra:blade}),true)+`<path d="M-20,-4 Q0,8 20,-4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>`;
const skater22=()=>{const v=pk(['side','side','fq','bq']);return act(0,0,r()<.5?1:-1,{view:v,pose:pk(['walk','reach','walk']),extra:blade},'step')};
/* 合照：跟冰雕熊比 YA */
const photoG22=()=>sh(40)+act(-14,0,1,{view:'fq',pose:'up',mood:2},'nod')+act(18,0,-1,{view:'side',pose:'reach',extra:`<rect x="12" y="-30" width="7" height="11" rx="1.4" fill="#3d3833"/>`});
/* 小鴨雪雕（使用者加的）：小女孩用黃色小鴨夾夾出一整排；小女孩是第 10 關「下一個！」滑單板的女生（粉紅粉藍格紋外套、黃褲、白安全帽＋桃紅護目鏡） */
const plaid=`<g ${NS_}><path d="M-5,-15.5 V-6 M0,-16.5 V-5 M5,-15.5 V-6" stroke="#8fc2e8" stroke-width="1.1"/><path d="M-8,-13.5 H8 M-8.5,-10 H8.5 M-8.5,-6.6 H8.5" stroke="#8fc2e8" stroke-width="1.1"/><path d="M-2.5,-16 V-5.5 M2.5,-16 V-5.5 M-8.3,-11.8 H8.3 M-8.5,-8.3 H8.5" stroke="#e584a8" stroke-width=".7"/></g>`;
/* 白安全帽＋桃紅護目鏡（推在安全帽上）：跟著方向畫（使用者：小鴨女生的帽子要依角度轉側邊） */
const helmetW=v=>{const c='#f5f5f0',d='#c8c8c0',side=v==='side',back=v==='back'||v==='bq';
 let g=`<path d="M-19.5,-37 Q-21,-59 0,-59 Q21,-59 19.5,-37 Q0,-44 -19.5,-37Z" fill="${c}"/>`;
 g+=side?`<path d="M-12,-55 v5 M-6,-57.5 v5 M0,-58 v5" fill="none" stroke="${d}" stroke-width="2"/>`:`<path d="M-6,-56 v5 M0,-57.5 v5 M6,-56 v5" fill="none" stroke="${d}" stroke-width="2"/>`;
 g+=`<path d="M-14,-50 Q-10,-56 -3,-57" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/>`;
 if(!side)g+=`<ellipse cx="-18" cy="-32" rx="3" ry="5.5" fill="${d}" stroke-width="1.4"/><ellipse cx="18" cy="-32" rx="3" ry="5.5" fill="${d}" stroke-width="1.4"/>`;
 else g+=`<ellipse cx="-3" cy="-32" rx="3" ry="5.5" fill="${d}" stroke-width="1.4"/>`;
 /* 護目鏡帶子＋鏡片：正面在中間、側面在前面（右邊）、背面只看到帶子 */
 g+=`<path d="M-19.5,-43 Q0,-48 19.5,-43" fill="none" stroke="${OL}" stroke-width="4.6"/><path d="M-19.5,-43 Q0,-48 19.5,-43" fill="none" stroke="#3d3833" stroke-width="2.6"/>`;
 if(side)g+=`<rect x="8" y="-51" width="12" height="11" rx="4" fill="#e0307a" stroke-width="1.5"/><rect x="11" y="-48.6" width="8" height="6.4" rx="3" fill="#f5b040" stroke-width="1"/>`;
 else if(!back){const o=v==='fq'?3:0;g+=`<g transform="translate(${o},0)"><rect x="-12.5" y="-52" width="25" height="12" rx="6" fill="#e0307a" stroke-width="1.6"/><rect x="-9.5" y="-49.5" width="19" height="7" rx="3.5" fill="#f5b040" stroke-width="1.1"/><path d="M-9,-46 Q0,-50.5 9,-46 L9,-48 Q0,-51.5 -9,-48Z" fill="#9b8be0" stroke="none"/></g>`}
 return `<g transform="translate(0,-36) scale(.78,.8) translate(0,36)">${g}</g>`}; /* 使用者：帽子要合頭的大小（頭半徑 13，安全帽原本是第 10 關大一號的） */
if(!H.HATW22)H.HATW22=HATS.push(helmetW)-1;
const duckClip=`<g transform="translate(25,-3) rotate(96)"><path d="M-3,4 L-2,20 M3,4 L2,20" fill="none" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M-3,4 L-2,20 M3,4 L2,20" fill="none" stroke="#f2c040" stroke-width="2.6" stroke-linecap="round"/>`+
 `<path d="M-9,4 Q-11,-6 -4,-8 Q-6,-14 -1,-15 Q4,-15 3,-10 L7,-10 L4,-8 Q9,-6 9,4Z" fill="#f2c040"/><circle cx="0" cy="-12" r=".9" fill="${OL}" stroke="none"/></g>`;
const snowDuck=`<ellipse cx="0" cy="1" rx="9" ry="2" fill="#b4c4d2" opacity=".6" ${NS_}/><path d="M-9,0 Q-11,-9 -3,-10 Q-5,-17 0,-18 Q6,-18 5,-12 L10,-12 L6,-9 Q10,-7 9,0Z" fill="#fbf9f3"/><circle cx="1.6" cy="-14.6" r=".9" fill="#5a7a9a" ${NS_}/><path d="M-6,-5 Q-2,-3 2,-5" fill="none" stroke="#c9dbe6" stroke-width="1"/>`;
function duckG22(){let g=sh(90,.1);
 g+=act(-70,0,1,{plain:true,view:'side',pose:'crouch',hat:H.HATW22,hs:2,hair:'#3a2a22',skin:'#f6d2b0',mood:2,top:'coat',shirt:'#f2b6c8',pants:'#e8c440',boots:'#3d3833',mitts:'#3d3833',extra:plaid+duckClip});
 for(let i=0;i<6;i++)g+=T(-28+i*22,0,1,snowDuck);
 g+=`<path d="M106,0 Q108,-8 116,-8 Q124,-8 126,0Z" fill="#fbf9f3"/>`;
 return g}
/* 冰釣：坐在小凳子上的人＋水桶（佈景；故事的冰釣爺爺另外畫） */
const fishG22=()=>sh(30)+`<rect x="-14" y="-10" width="16" height="10" fill="${LOG}"/>`+act(-6,-8,1,{view:'side',pose:'sit',legs:'sit',mood:1,extra:`<path d="M10,-18 L30,-44" fill="none" stroke="${OL}" stroke-width="2.2"/><path d="M30,-44 Q34,-20 32,6" fill="none" stroke="#9a9a9a" stroke-width="1"/>`});
/* 南門：冰磚拱門＋冰燈（不寫字） */
function gate22(){let g=sh(110,.12);
 const col=x=>{let s='';for(let y=0;y>-120;y-=20)s+=block3d(x+((y/20)%2?3:0),y,36,20,8);return s};
 g+=col(-80)+col(80);
 g+=`<path d="M-98,-120 Q0,-190 98,-120 L80,-120 Q0,-170 -80,-120Z" fill="${ICE}"/><path d="M-90,-124 Q0,-180 90,-124" fill="none" stroke="${ICED}" stroke-width="1.4"/>`;
 [-60,-30,0,30,60].forEach((x,i)=>{const y=-146-Math.cos(x/60)*18;g+=glow(x,y,14,.45)+`<circle cx="${x}" cy="${f(y)}" r="5" fill="${['#ffd88a','#ff9ad0','#9ad8ff'][i%3]}" stroke-width="1"/>`});
 g+=`<path d="M0,-176 l6,8 l-6,8 l-6,-8Z" fill="#bfe8ff" stroke-width="1.4"/>`;
 return g}
/* 停在南門的馴鹿雪橇（剛載人到的，車夫在卸行李） */
function sledStop22(){let g=sh(90,.12);
 g+=`<path d="M-40,2 H34 Q46,2 46,-10" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-40,2 H34 Q46,2 46,-10" fill="none" stroke="#e0b44a" stroke-width="3" stroke-linecap="round"/>`+
  `<path d="M-34,-4 V-30 Q-34,-38 -24,-36 L-14,-24 H24 Q34,-24 36,-12 V-4Z" fill="#b5403a"/><path d="M-30,-20 Q-20,-28 -16,-20 M20,-20 Q26,-26 30,-18" fill="none" stroke="#e0b44a" stroke-width="1.6"/><path d="M-30,-4 V2 M28,-4 V2" fill="none" stroke-width="2"/>`;
 g+=`<path d="M30,-24 H70" fill="none" stroke="#7a5235" stroke-width="1.6"/>`+T(84,0,.9,deer({...DEERA,harness:'#c4473c'}))+T(120,2,.9,deer({...DEERD,harness:'#c4473c'}));
 g+=act(-60,0,1,{view:'fq',pose:'reach',mood:1,extra:`<rect x="8" y="-26" width="14" height="10" rx="2" fill="#8a5a32" stroke-width="1.2"/>`},'nod');
 return g}

Object.assign(KIND,{
 spruce22:{w:56,h:120,fn:()=>spruce22(sr(.8,1.1))},iceCastle22:{w:220,h:280,fn:iceCastle22},iceBear22:{w:90,h:120,fn:iceBear22},iceWhale22:{w:130,h:100,fn:iceWhale22},
 penRow22:{w:200,h:50,fn:penRow22},carveG22:{w:100,h:70,fn:carveG22},igloo22:{w:120,h:80,fn:()=>igloo22()},stall22:{w:124,h:100,fn:()=>stall22()},brazier22:{w:110,h:70,fn:brazier22},
 slide22:{w:380,h:170,fn:slide22},fightG22:{w:170,h:70,fn:fightG22},skateG22:{w:70,h:64,fn:skateG22},slipG22:{w:60,h:60,fn:slipG22},kickG22:{w:70,h:64,fn:kickG22},spinG22:{w:44,h:66,fn:spinG22},
 skater22:{w:30,h:62,fn:skater22},photoG22:{w:70,h:66,fn:photoG22},duckG22:{w:220,h:60,fn:duckG22},fishG22:{w:60,h:60,fn:fishG22},gate22:{w:220,h:190,fn:gate22},sledStop22:{w:220,h:90,fn:sledStop22},
 deer22:{w:60,h:80,fn:()=>deer(r()<.6?DEERA:DEERD)},penIce22:{w:30,h:44,fn:()=>T(0,0,1.1,penguin(true))},
 swanP22:{w:36,h:32,fn:()=>T(0,-14,.85,DECOY.swanP22)},jar22:{w:28,h:38,fn:()=>T(0,-14,.85,DECOY.jar22)},inline22:{w:30,h:36,fn:()=>T(0,-14,.85,DECOY.inline22)},
 scoop22:{w:28,h:36,fn:()=>T(0,-14,.85,DECOY.scoop22)},crystal22:{w:30,h:30,fn:()=>T(0,-14,.85,DECOY.crystal22)},yarnB22:{w:36,h:22,fn:()=>T(0,-12,.85,DECOY.yarnB22)},
 stone22:{w:32,h:20,fn:()=>T(0,-9,.85,DECOY.stone22)},spat22:{w:28,h:36,fn:()=>T(0,-14,.85,DECOY.spat22)},corn22:{w:26,h:36,fn:()=>T(0,-14,.85,DECOY.corn22)},paper22:{w:22,h:34,fn:()=>T(0,-14,.85,DECOY.paper22)},
 coffee22:{w:30,h:28,fn:()=>T(0,-12,.85,DECOY.coffee)},pebble22:{w:28,h:16,fn:()=>T(0,-7,.85,PEB)},
 walker22:{w:30,h:62,fn:()=>{const v=pickView(),p=walkPose(v);return act(0,0,r()<.5?1:-1,{view:v,pose:p},'step')}}});
if(!KIND.snowMound)KIND.snowMound={w:36,h:14,fn:()=>`<path d="M-18,0 Q-14,-12 0,-12 Q14,-12 18,0Z" fill="${SNOW}"/>`};
if(!KIND.rockS)KIND.rockS={w:34,h:22,fn:()=>`<path d="M-15,0 Q-16,-12 -4,-14 Q10,-15 14,-5 Q16,0 14,0Z" fill="#9aa3a8"/><path d="M-10,-11 Q-2,-16 8,-12" fill="none" stroke="${SNOW}" stroke-width="4" stroke-linecap="round"/>`};
H.ANIMX[N]={deer22:['bob','nod'],skateG22:['sway'],slipG22:['wig'],kickG22:['sway'],skater22:['sway'],igloo22:['bob']};
['iceCastle22','slide22','stall22','igloo22','gate22','sledStop22','iceWhale22','iceBear22','brazier22','sauna22','lampTent22','stand22','maze22','judge22'].forEach(k=>H.HEAVYX[N]?H.HEAVYX[N].add(k):(H.HEAVYX[N]=new Set([k])));
['spruce22','igloo22','stall22','iceBear22','iceWhale22','snowMound','brazier22','carveG22','sauna22','lampTent22','stand22','judge22','sculpt22'].forEach(k=>OCCK.add(k)); /* 馴鹿頭冰雕（sculptD22）、雪人一家形狀不規則，不當露一角的遮擋物 */

/* ================= 6b. 加寬兩側（2026-12-01 難度調整）：西＝冰雕比賽（貓頭鷹／馴鹿頭／皇冠＋長桌評審）、雪人一家、冰磚小迷宮；東＝冒煙圓木桑拿屋、紅帳篷冰燈工作坊、三排木看台
   使用者選：作品 ABD、評審 A、雪人 C、迷宮 D、西小組全部；桑拿 A、冰燈 D、看台 A、東小組全部。避開本關 12 種物件（冰雕不雕天鵝、不拿鑿子） */
const X22=(()=>{
const NS='stroke="none"';
const ICE='#d6ecf6',ICE2='#bfe0f0',ICED='#8cbcd6',ICES='#a9cfe3',ICET='#f0f9fd';
const WOOD='#a8703f',WOOD2='#c99a5b',LOG='#9a6a42',LOG2='#b88454';
const sh=(w,o=.13)=>`<ellipse cx="3" cy="1" rx="${w}" ry="${f(w*.18)}" fill="#5a6a8a" opacity="${o}" ${NS}/>`;
const glow=(x,y,rr,o=.35,c='#ffd88a')=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}" opacity="${o*.5}" ${NS}/><circle cx="${x}" cy="${y}" r="${rr*.55}" fill="${c}" opacity="${o}" ${NS}/>`;
function block3d(x,y,w,h,d,front=ICE){const L=x-w/2,R=x+w/2,T0=y-h,dy=d*.6;
 return `<path d="M${R},${T0} L${R+d},${T0-dy} V${y-dy} L${R},${y}Z" fill="${ICES}"/><path d="M${L},${T0} L${L+d},${T0-dy} H${R+d} L${R},${T0}Z" fill="${ICET}"/><rect x="${L}" y="${T0}" width="${w}" height="${h}" fill="${front}"/>`+
  `<path d="M${L+3},${T0+4} V${y-3}" stroke="#fff" stroke-width="2.4" opacity=".85" stroke-linecap="round"/>`}
const ped=()=>block3d(0,0,56,20,10,ICE2);
const hl=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`;
/* ---------- 西 1：冰雕作品 ---------- */
const owl=()=>sh(34)+ped()+`<path d="M-22,-20 Q-28,-60 -16,-78 L-20,-92 L-8,-84 Q0,-88 8,-84 L20,-92 L16,-78 Q28,-60 22,-20Z" fill="${ICE}"/><path d="M8,-84 L20,-92 L16,-78 Q28,-60 22,-20 H10 Q20,-50 8,-84Z" fill="${ICES}" ${NS}/>`+
 `<circle cx="-8" cy="-68" r="8" fill="${ICET}" stroke-width="1.4"/><circle cx="8" cy="-68" r="8" fill="${ICET}" stroke-width="1.4"/><circle cx="-8" cy="-68" r="2.6" fill="${ICED}" ${NS}/><circle cx="8" cy="-68" r="2.6" fill="${ICED}" ${NS}/><path d="M-3,-60 L0,-54 L3,-60Z" fill="${ICES}" stroke-width="1.2"/>`+
 `<path d="M-16,-46 Q-8,-40 -14,-28 M16,-46 Q8,-40 14,-28 M-6,-44 q6,4 12,0 M-6,-36 q6,4 12,0" fill="none" stroke="${ICED}" stroke-width="1.3"/>`+hl('M-18,-70 Q-22,-50 -18,-30');
const deerHead=()=>sh(34)+ped()+`<path d="M-14,-20 Q-18,-50 -6,-62 Q-2,-82 10,-80 Q20,-76 16,-60 L26,-48 Q30,-42 22,-42 L12,-46 Q14,-30 14,-20Z" fill="${ICE}"/><path d="M12,-46 Q14,-30 14,-20 H4 Q8,-36 6,-50Z" fill="${ICES}" ${NS}/>`+
 `<path d="M2,-78 Q-6,-96 -2,-112 M-4,-96 L-14,-102 M-2,-106 L-8,-116 M12,-80 Q20,-98 18,-114 M18,-98 L28,-104 M18,-108 L24,-118" fill="none" stroke="${OL}" stroke-width="6.4" stroke-linecap="round"/><path d="M2,-78 Q-6,-96 -2,-112 M-4,-96 L-14,-102 M-2,-106 L-8,-116 M12,-80 Q20,-98 18,-114 M18,-98 L28,-104 M18,-108 L24,-118" fill="none" stroke="${ICE}" stroke-width="4" stroke-linecap="round"/>`+
 `<circle cx="10" cy="-64" r="2.2" fill="${ICED}" ${NS}/>`+hl('M-10,-56 Q-14,-40 -10,-26');
const crown=()=>sh(34)+ped()+`<path d="M-24,-20 V-58 L-14,-46 L-6,-74 L0,-50 L6,-74 L14,-46 L24,-58 V-20Z" fill="${ICE}"/><path d="M14,-46 L24,-58 V-20 H14Z" fill="${ICES}" ${NS}/><path d="M-24,-32 H24" fill="none" stroke="${ICED}" stroke-width="1.4"/>`+
 [[-12,-38],[0,-40],[12,-38]].map(([x,y])=>`<path d="M${x},${y-5} L${x+4},${y} L${x},${y+5} L${x-4},${y}Z" fill="${ICET}" stroke-width="1.2"/>`).join('')+[[-6,-78],[6,-78],[-24,-62],[24,-62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="${ICET}" stroke-width="1.2"/>`).join('')+hl('M-21,-54 V-24');
/* ---------- 西 2：評審席 ---------- */
const card=(n,x,y,fl)=>`<rect x="${x-9}" y="${y-8}" width="18" height="16" rx="2" fill="#fbf9f3" stroke-width="1.4"/><text x="${fl?-x:x}" y="${y+5}" ${fl?'transform="scale(-1,1)"':''} text-anchor="middle" font-size="12" font-weight="700" fill="#c4473c" stroke="none" font-family="sans-serif">${n}</text>`;
const scarfX=c=>`<path d="M-8,-19 Q0,-15 8,-19 L8,-16 Q0,-12 -8,-16Z" fill="${c}" stroke-width="1.1"/>`;
function judgeTable(){let g=sh(90);
 [[-44,9,HPB],[0,10,HPR],[44,8,HPG]].forEach(([x,n,hat])=>g+=act(x,-16,1,{view:'front',arm:2,hat,hs:0,mood:2,extra:card(n,-21,-34)},'nod'));
 g+=`<rect x="-80" y="-30" width="160" height="10" fill="${WOOD2}"/><rect x="-76" y="-20" width="152" height="20" fill="${WOOD}"/><path d="M-76,-12 H76" stroke="#7a4a2a" stroke-width="1.2"/><path d="M-80,-30 H80" fill="none" stroke="${SNOW}" stroke-width="4"/>`;
 return g}
/* ---------- 西 3：雪人 ---------- */
const ball=(x,y,r0)=>`<circle cx="${x}" cy="${y}" r="${r0}" fill="#fbf9f3"/><path d="M${x+r0*.3},${y-r0*.9} Q${x+r0},${y-r0*.3} ${x+r0*.55},${y+r0*.8}" fill="none" stroke="#dfe6ee" stroke-width="${r0*.25}" stroke-linecap="round"/>`;
const coal=(x,y)=>`<circle cx="${x}" cy="${y}" r="2" fill="#3d3833" ${NS}/>`;
const carrot=(x,y)=>`<path d="M${x},${y-2} L${x+12},${y} L${x},${y+2}Z" fill="#e8823a" stroke-width="1.1"/>`;
const twig=(d)=>`<path d="${d}" fill="none" stroke="#6a4a30" stroke-width="2.4" stroke-linecap="round"/>`;
function snowman(k=1,o={}){let g=`<g transform="scale(${k})">`+sh(26);
 g+=ball(0,-18,20)+ball(0,-48,15)+ball(0,-72,11);
 g+=twig('M-13,-52 L-30,-64 M-24,-60 L-28,-68 M13,-52 L30,-62 M25,-59 L32,-64');
 g+=coal(-4,-75)+coal(4,-75)+carrot(1,-70)+[-64,-58,-52,-46].map(y=>coal(0,y+8)).join('');
 if(o.scarf)g+=`<path d="M-12,-62 Q0,-56 12,-62 L12,-58 Q0,-52 -12,-58Z" fill="${o.scarf}" stroke-width="1.2"/><path d="M6,-58 L9,-44 L14,-46 L11,-58Z" fill="${o.scarf}" stroke-width="1.2"/>`;
 if(o.hat==='top')g+=`<rect x="-9" y="-100" width="18" height="16" fill="#3d3833"/><rect x="-14" y="-86" width="28" height="4" rx="1" fill="#3d3833"/><rect x="-9" y="-90" width="18" height="3" fill="#c4473c" ${NS}/>`;
 if(o.hat==='bucket')g+=`<path d="M-11,-80 L-8,-98 H8 L11,-80Z" fill="#6a8aa8"/><path d="M-8,-98 Q0,-104 8,-98" fill="none" stroke-width="1.4"/>`;
 if(o.hat==='pom')g+=`<path d="M-11,-78 Q-12,-96 0,-96 Q12,-96 11,-78Z" fill="#4f7a52"/><path d="M-12,-80 H12" stroke="#fbf6ea" stroke-width="3"/><circle cx="0" cy="-98" r="4" fill="#fbf6ea" stroke-width="1.2"/>`;
 return g+`</g>`}
const smC=()=>T(-34,0,1.1,snowman(1,{scarf:'#c4473c',hat:'top'}))+T(18,0,1,snowman(.8,{scarf:'#4f7a52',hat:'pom'}))+T(54,0,1,snowman(.55,{scarf:'#e0b44a'}));
/* ---------- 西 4：冰磚小迷宮 ---------- */
const brick=(x,y,w,h=14,d=8)=>block3d(x,y,w,h,d);
function mazeA(){let g=sh(110,.1)+`<path d="M-110,0 L-80,-90 H100 L120,0Z" fill="#eef3f8" ${NS}/>`;
 [[-60,-82,120],[30,-82,100],[-80,-54,60],[10,-54,90],[-40,-28,80],[60,-28,60],[-90,0,60],[0,0,120]].forEach(([x,y,w])=>g+=brick(x,y,w));
 [[-96,-60],[46,-60]].forEach(([x,y])=>g+=block3d(x,y+28,14,28+14,8));
 return g}
function mazeD(){let g=mazeA();
 g+=act(-16,-58,1,{view:'side',pose:'run',legs:'run',hat:HPG,hs:0,s:.8,mood:2},'step')+act(56,-30,-1,{view:'fq',pose:'up',hat:HPR,hs:0,s:.8,mood:2},'hop');
 g+=`<g transform="translate(-32,-24)">`+act(0,0,1,{view:'front',arm:0,hat:HPY,hs:0,s:.8,mood:1})+`</g>`+brick(-40,-28,80);
 return g}
/* ---------- 西：小組 ---------- */
const clapCrowd=()=>act(-34,0,1,{view:'bq',pose:'up2',hat:HPR,hs:0},'hop')+act(0,0,1,{view:'back',pose:'up2',hat:HPG,hs:0},'nod')+act(32,0,-1,{view:'bq',pose:'reach',hat:-1,hs:2});
const rollBall=()=>act(-20,0,1,{view:'side',pose:'reach',hat:HPY,hs:0,mood:2,s:.85},'work')+ball(14,-13,13)+`<path d="M8,0 Q-30,4 -60,-2" fill="none" stroke="#dfe6ee" stroke-width="6" stroke-linecap="round"/>`;
const mazeKids=()=>act(-20,0,1,{view:'side',pose:'run',legs:'run',hat:HPB,hs:0,s:.8,mood:2},'step')+act(20,0,-1,{view:'side',pose:'run',legs:'run',hat:HPR,hs:0,s:.8,mood:2},'step');

/* ---------- 東 1：桑拿小屋 ---------- */
const smoke=(x,y)=>`<g fill="#e8e6ee" opacity=".85" ${NS}><circle cx="${x}" cy="${y}" r="7"/><circle cx="${x+6}" cy="${y-12}" r="9"/><circle cx="${x+2}" cy="${y-26}" r="11"/></g>`;
const logs=(x0,x1,y0,y1)=>{let s='';for(let y=y1;y>y0;y-=9)s+=`<rect x="${x0}" y="${y-9}" width="${x1-x0}" height="9" rx="4.5" fill="${LOG2}" stroke-width="1.3"/>`;return s};
function saunaA(){let g=sh(70)+logs(-60,60,-64,0)+`<path d="M-72,-62 L0,-104 L72,-62Z" fill="#6a4a30"/><path d="M-74,-62 L0,-106 L74,-62" fill="none" stroke="${SNOW}" stroke-width="8" stroke-linecap="round"/>`;
 g+=`<rect x="32" y="-118" width="12" height="30" fill="#7d848c"/>`+smoke(38,-126)+`<rect x="-16" y="-50" width="26" height="50" fill="#7a4a2a"/><circle cx="4" cy="-24" r="2" fill="#e0b44a" ${NS}/><rect x="22" y="-46" width="22" height="18" fill="#ffcf7a"/>`;
 return g}
/* ---------- 東 2：冰燈工作坊 ---------- */
const iceLamp=(x,y,c='#ffd88a',k=1)=>`<g transform="translate(${x},${y}) scale(${k})">`+glow(0,-10,18,.4,c)+`<path d="M-9,0 V-18 Q0,-23 9,-18 V0Z" fill="#dff1fa" stroke-width="1.4"/><path d="M-9,-18 Q0,-13 9,-18" fill="none" stroke-width="1"/><path d="M0,-4 q-2.4,-3 0,-6.4 q2.4,3.4 0,6.4Z" fill="${c}" ${NS}/></g>`;
const mold=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-10,-14 L-8,0 H8 L10,-14Z" fill="#6a8aa8"/><ellipse cx="0" cy="-14" rx="10" ry="3" fill="#bfe0f0" stroke-width="1.2"/></g>`;
const pitcher='<g transform="translate(16,-24) rotate(40)"><path d="M-6,-8 L-5,6 H5 L6,-8Z" fill="#c9d2da" stroke-width="1.2"/><path d="M6,-6 Q10,-2 6,2" fill="none" stroke-width="1.4"/></g>';
function lampA(){let g=sh(80);
 g+=act(-30,-14,1,{view:'fq',pose:'reach',hat:HPR,hs:0,mood:2},'nod')+act(28,-14,-1,{view:'fq',pose:'hold',hat:HPG,hs:0,mood:1,extra:pitcher},'work');
 g+=`<rect x="-70" y="-26" width="140" height="7" fill="${WOOD2}"/><path d="M-64,-19 V0 M64,-19 V0" fill="none" stroke="${LOG}" stroke-width="4"/>`+[-56,-6,44].map(x=>T(x,-26,.8,mold(0,0))).join('')+iceLamp(-30,-26,'#ff9ad0',.7)+iceLamp(18,-26,'#9ad8ff',.7);
 g+=`<path d="M-84,0 L-82,-14 H-70 L-68,0Z" fill="#6a8aa8"/>`;
 return g}
function lampD(){let g=sh(90)+`<path d="M-80,0 V-70 L0,-110 L80,-70 V0" fill="#f2e6d0"/><path d="M-90,-66 L0,-114 L90,-66" fill="none" stroke="#c4473c" stroke-width="10" stroke-linecap="round"/><path d="M-90,-66 L0,-114 L90,-66" fill="none" stroke="${OL}" stroke-width="2"/>`;
 g+=`<path d="M-80,-70 Q-60,-56 -40,-70 Q-20,-56 0,-70 Q20,-56 40,-70 Q60,-56 80,-70" fill="#c4473c"/>`;
 g+=T(0,0,.85,lampA());
 [-60,-30,30,60].forEach((x,i)=>g+=iceLamp(x,-80,['#ffd88a','#9ad8ff','#ff9ad0','#ffd88a'][i],.7));
 return g}
/* ---------- 東 3：雪橇滑道看台 ---------- */
const flagW=(x,y,c)=>`<path d="M${x},${y} V${y-22}" fill="none" stroke="#5a4030" stroke-width="1.6"/><path d="M${x},${y-22} L${x+12},${y-18} L${x},${y-14}Z" fill="${c}" stroke-width="1"/>`;
function standA(){let g=sh(100);
 [[0,-60,0],[1,-34,10],[2,-8,20]].forEach(([i,y,o])=>{
  /* 12-01k 使用者：看台觀眾全部面向、看向畫面下方（滑道在看台正前方），一半舉手揮旗 */
  [-60,-30,0,30,60].forEach((x,k)=>{if((i+k)%2||i===2)g+=act(x+o-10,y,1,{view:'front',arm:k%2?1:2,hat:[HPR,HPG,HPY,HPB][(i+k)%4],hs:0,mood:k%3?1:0,s:.9,extra:k%2?flagW(21,-26,['#c4473c','#3f5f8a','#e0b44a'][k%3]):''},k%2?'hop':'nod')});
  g+=`<rect x="${-90+o}" y="${y}" width="170" height="8" fill="${WOOD2}"/><rect x="${-90+o}" y="${y+8}" width="170" height="${i===2?0:18}" fill="${WOOD}"/>`});
 g+=`<path d="M-80,0 V-52 M90,0 V-52" fill="none" stroke="${LOG}" stroke-width="4"/>`;
 return g}
const tobog=(c='#c98a4a')=>`<path d="M-30,0 H18 Q30,0 30,-12 Q26,-6 18,-6 H-30Z" fill="${c}"/><path d="M-26,-3 H16" fill="none" stroke="#7a4a2a" stroke-width="1.2"/>`;
/* ---------- 東：小組 ---------- */
const robe=c=>({top:'long',shirt:c,pants:'#f6d2b0',boots:'#f6d2b0',hat:-1,hs:0,plain:true,extra:`<path d="M-8,-16 L0,-8 L8,-16" fill="none" stroke="#fbf6ea" stroke-width="1.6"/><path d="M-8,-9 H8" stroke="#fbf6ea" stroke-width="2"/>`});
const plunge=()=>{const leg=(x,c)=>`<path d="M${x},-18 L${x+2},-42" fill="none" stroke="${OL}" stroke-width="6.4" stroke-linecap="round"/><path d="M${x},-18 L${x+2},-42" fill="none" stroke="${c}" stroke-width="4.2" stroke-linecap="round"/>`;
 return act(-40,0,1,{view:'side',pose:'run',legs:'run',mood:2,...robe('#f2b6c8')},'step')+`<path d="M-8,0 Q-8,-24 18,-26 Q44,-24 44,0Z" fill="${SNOW}"/>`+leg(14,'#f6d2b0')+leg(22,'#f6d2b0')+`<path d="M8,-18 Q18,-24 30,-18" fill="${SNOW}" stroke="none"/><path d="M4,-22 Q18,-30 32,-22" fill="none" stroke="#8fc2e8" stroke-width="3"/>`+[[2,-36],[26,-42],[38,-32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke-width="1"/>`).join('')};
const cheerFan=()=>act(-16,0,1,{view:'front',arm:1,hat:HPR,hs:0,mood:1,extra:flagW(21,-26,'#3f5f8a')},'hop')+act(16,0,1,{view:'front',arm:2,hat:HPY,hs:0,mood:0},'hop'); /* 12-01k：兩個人都面向畫面下方 */
const pullSled=()=>T(30,0,1,tobog())+`<path d="M0,-3 L-28,-9" fill="none" stroke="#7a5235" stroke-width="1.6"/>`+act(-34,0,-1,{view:'side',pose:'walk',legs:'walk',hat:HPG,hs:0,mood:1},'step');

/* ---------- 小地圖 ---------- */
const sculpt=k=>[owl,deerHead,crown][k]();
/* 看台前滑道上：一台雪橇載兩個人往西衝（速度線）＋滑道兩頭的小旗 */
const sledRun=()=>{const fl=(x,c)=>`<path d="M${x},6 V-28" fill="none" stroke="#5a4030" stroke-width="2"/><path d="M${x},-28 L${x+14},-23 L${x},-18Z" fill="${c}" stroke-width="1.2"/>`;
 return fl(-100,'#c4473c')+fl(34,'#3f5f8a')+T(0,0,1,tobog('#c4473c'),true)+act(8,-4,-1,{view:'side',pose:'up',legs:'sit',hat:HPR,hs:0,mood:2})+act(-10,-4,-1,{view:'side',pose:'reach',legs:'sit',hat:HPB,hs:0,mood:2})+
  `<path d="M40,-14 h26 M44,-6 h34 M40,2 h22" fill="none" stroke="#b4cfe0" stroke-width="2.4" stroke-linecap="round"/>`};
return {sledRun,sculpt,judgeTable,smC,mazeD,clapCrowd,rollBall,mazeKids,saunaA,lampD,standA,plunge,cheerFan,pullSled}})();
H.X22=X22;
/* 區域 */
Object.assign(REG,{plaza22:{x:630,y:600,w:300,h:860},north22:{x:940,y:560,w:700,h:240},igloo22:{x:1640,y:560,w:440,h:260},
 lake22:{x:1000,y:880,w:840,h:360},east22:{x:1880,y:860,w:200,h:560},market22:{x:650,y:1480,w:960,h:480},slide22:{x:1620,y:1460,w:460,h:640},
 south22:{x:650,y:2000,w:1430,h:420},all22:{x:460,y:560,w:1780,h:1860},
 westN22:{x:460,y:620,w:160,h:500},westM22:{x:460,y:1140,w:160,h:360},westS22:{x:460,y:1560,w:180,h:840},
 eastN22:{x:2090,y:600,w:150,h:430},eastM22:{x:2090,y:1050,w:150,h:400},eastS22:{x:2090,y:1470,w:150,h:930}});
H.SCREG[N]=['plaza22','north22','igloo22','market22','slide22','south22','east22','westN22','westM22','westS22','eastN22','eastM22','eastS22'];
['plaza22','north22','igloo22','east22','market22','slide22','south22','all22','westN22','westM22','westS22','eastN22','eastM22','eastS22'].forEach(k=>H.SCATOK[k]=(x,y)=>!inLake(x,y,34));
H.SCATOK.lake22=(x,y)=>inLake(x,y,-36);
const ok=a=>a.filter(([k])=>KIND[k]);
Object.assign(POOL,{
 plaza22:ok([['spruce22',.4],['snowMound',.4],['penIce22',.3],['bench',.3],['swanP22',.2],['scoop22',.12],['spat22',.18],['crystal22',.15],['stone22',.12]]),
 north22:ok([['spruce22',.5],['snowMound',.5],['bench',.4],['jar22',.15],['swanP22',.12],['crystal22',.15],['coffee22',.12],['yarnB22',.12]]),
 igloo22:ok([['spruce22',.6],['snowMound',.6],['jar22',.12],['coffee22',.15],['crystal22',.15],['pebble22',.12]]),
 lake22:ok([['skater22',1.2],['inline22',.12],['stone22',.18],['yarnB22',.12],['crystal22',.1]]),
 east22:ok([['spruce22',.8],['snowMound',.5],['bench',.4],['stone22',.06],['inline22',.06],['scoop22',.06]]), /* 12-01 加寬後東岸算兩側，干擾物減半 */
 market22:ok([['bench',.5],['snowMound',.3],['spruce22',.3],['coffee22',.18],['corn22',.18],['crystal22',.15],['jar22',.15],['paper22',.15],['pebble22',.12],['yarnB22',.12]]),
 slide22:ok([['snowMound',.7],['spruce22',.5],['bench',.3],['scoop22',.15],['paper22',.15],['yarnB22',.15],['corn22',.12],['inline22',.1]]),
 south22:ok([['spruce22',1.2],['snowMound',.6],['rockS',.4],['bench',.3],['corn22',.12],['paper22',.12],['scoop22',.12],['pebble22',.12],['deer22',.2]]),
 decor22:ok([['snowMound',.6],['spruce22',.8],['rockS',.4]]),
 /* 加寬兩側（12-01）：干擾物權重夠高，兩側才有干擾物 */
 westN22:ok([['spruce22',.3],['snowMound',.3],['bench',.3],['swanP22',.25],['spat22',.22],['crystal22',.2],['stone22',.12],['scoop22',.12]]),
 westM22:ok([['snowMound',.3],['spruce22',.3],['inline22',.22],['paper22',.18],['yarnB22',.15],['stone22',.12],['pebble22',.12]]),
 westS22:ok([['spruce22',.5],['snowMound',.4],['bench',.3],['scoop22',.2],['pebble22',.18],['corn22',.15],['yarnB22',.15],['swanP22',.12]]),
 eastN22:ok([['spruce22',.4],['snowMound',.4],['bench',.3],['coffee22',.22],['pebble22',.18],['jar22',.15],['stone22',.12]]),
 eastM22:ok([['spruce22',.3],['snowMound',.3],['bench',.3],['jar22',.22],['crystal22',.2],['coffee22',.15],['paper22',.12]]),
 eastS22:ok([['spruce22',.5],['snowMound',.4],['bench',.3],['yarnB22',.2],['stone22',.18],['corn22',.18],['inline22',.12],['scoop22',.12]])});
const VP_P={plaza22:{walker22:5,chat:2,handInHand:1},north22:{walker22:5,chat:2,handInHand:2,dogWalk:1},igloo22:{walker22:3,chat:2},
 market22:{walker22:7,chat:3,handInHand:2,carryBox:1,benchPair:1},slide22:{walker22:4,chat:2,handInHand:1},south22:{walker22:5,chat:2,handInHand:2,dogWalk:1},east22:{walker22:3,chat:1},
 westN22:{walker22:1,chat:1},westM22:{walker22:1},westS22:{walker22:2,chat:1},eastN22:{walker22:1,chat:1},eastM22:{walker22:1,chat:1},eastS22:{walker22:2,chat:1}};Object.assign(VPLAN,VP_P);
/* 2026-12-01l 使用者：人太少 → 路人 ×PPLK（改這個數字就好） */const PPLK22=2.1;Object.values(VP_P).forEach(o=>{for(const j in o)o[j]=Math.round(o[j]*PPLK22)});

const CASTLE=[];
function structures(){
 skyBirds(N);
 /* 西岸：冰雕廣場 */
 CASTLE.push(add(790,880,220,280,'iceCastle22',iceCastle22(),{sh:.9}));
 mark(790,620,240,120,1);
 add(710,1340,90,120,'iceBear22',iceBear22());add(880,1430,130,100,'iceWhale22',iceWhale22());
 add(820,1180,200,50,'penRow22',penRow22(),{say:'遊客：這排冰雕企鵝好可愛！⋯咦，中間那隻是不是動了一下？'});
 add(820,1080,100,70,'carveG22',carveG22(),{say:'冰雕師傅：鋸好這塊，就能雕熊的另一隻手啦！'});
 add(660,1240,70,66,'photoG22',photoG22(),{say:'遊客：來～跟冰雕城堡合照，比 YA！'});
 /* 北岸：冰燈步道旁的人、長椅；東北：冰屋村 */
 [[1720,700],[1880,640],[2020,740],[1820,800]].forEach(([x,y],i)=>add(x,y,120,80,'igloo22',igloo22(i!==1),{say:i===0?'冰屋裡的人：（探出頭）裡面比外面暖和多了！要不要進來坐坐？':undefined}));
 add(1100,690,110,70,'brazier22',brazier22(),{say:'取暖的人：手好冰⋯靠近火盆暖一下就好多了。'});
 /* 冰湖：手牽手溜冰、跌倒、踢雪橇、轉圈圈、冰釣 */
 add(1300,1000,70,64,'skateG22',skateG22(),{say:'溜冰的小朋友：手牽好喔～一起轉圈圈！'});
 add(1560,960,70,64,'skateG22',skateG22(),{say:'溜冰的小朋友：我們溜到對岸去看冰燈！'});
 add(1700,1120,60,60,'slipG22',slipG22(),{say:'大人：哎唷！（在冰上滑倒，屁股好冰⋯）'});
 add(1440,1200,70,64,'kickG22',kickG22(),{say:'推雪橇椅的爸爸：坐好囉～出發！（椅子上的小孩笑個不停）'});
 add(1500,1070,44,66,'spinG22',spinG22(),{say:'花式溜冰的姊姊：（轉圈圈）看我的單腳轉圈！'});
 add(1140,960,60,60,'fishG22',fishG22(),{say:'冰釣的人：噓⋯魚快上鉤了。'});
 /* 南岸：市集（兩排攤位）、火盆 */
 [[820,1560,0],[980,1540,1],[1140,1560,2],[1300,1540,3],[880,1860,1],[1060,1880,0],[1240,1860,3],[1420,1880,2]].forEach(([x,y,k])=>add(x,y,124,100,'stall22',stall22(k),{say:['熱湯攤老闆：熱呼呼的蔬菜湯，喝一口全身都暖了！','捲餅攤：剛烤好的椒鹽捲餅～排隊的人好多！','蠟燭攤：每一支蠟燭點起來都是不同顏色的光喔。','毛線帽攤：今年最流行毛球帽！要什麼顏色？'][k]}));
 add(1520,1680,110,70,'brazier22',brazier22());
 add(1000,1700,52,24,'bench',bench());add(1200,1720,52,24,'bench',bench());
 /* 東南：雪溜滑梯、打雪仗、小鴨雪雕 */
 add(1850,1640,300,170,'slide22',slide22(),{say:'溜滑梯的小朋友：咻～～！再一次、再一次！'});
 mark(1850,1700,300,60,1);
 add(1760,2120,170,70,'fightG22',fightG22(),{say:'打雪仗：看招！⋯哇，打到我的帽子了！'});
 add(1440,2050,220,60,'duckG22',duckG22(),{say:'小女孩：用小鴨夾夾一下～再一下～一整排小鴨排好隊了！'});
 /* 最南：冰磚拱門、剛到的馴鹿雪橇 */
 add(1350,2250,220,190,'gate22',gate22());
 add(1090,2330,220,90,'sledStop22',sledStop22(),{say:'馴鹿雪橇的車夫：到囉～冰湖雪祭！回去的時候再來找我。'});
 [[1200,2420,1.2],[1500,2420,1.2],[1600,2300,1],[900,2240,1]].forEach(([x,y,k])=>add(x,y,56*k,120*k,'spruce22',spruce22(k,true)));
 /* 加寬兩側（2026-12-01）：西＝冰雕比賽、冰磚小迷宮、雪人一家；東＝桑拿小屋、冰燈工作坊、雪橇看台（西邊 x 600 以東留給第 23 關大姊帶路） */
 add(500,700,60,104,'sculpt22',X22.sculpt(2),{say:'雕冰師傅：皇冠上的小寶石，我磨了一整個下午呢！'});
 add(575,770,62,130,'sculptD22',X22.sculpt(1),{say:'遊客：這隻馴鹿的角好細，居然沒有斷！'});
 add(495,850,60,110,'sculpt22',X22.sculpt(0),{say:'小朋友：貓頭鷹的眼睛好像在看我⋯'});
 add(535,960,158,72,'judge22',X22.judgeTable(),{say:'評審：九分、十分、八分⋯今年的作品都好厲害，好難選！'});
 add(535,1080,100,64,'clapG22',X22.clapCrowd(),{say:'觀眾：（拍手）十分！十分！'});
 add(535,1340,170,72,'maze22',T(0,0,.7,X22.mazeD()),{say:'小朋友：我找到出口了！⋯咦，又是死路？'});
 add(520,1460,90,52,'mazeKidG22',X22.mazeKids(),{say:'小朋友：等等我～迷宮裡好多轉角！'});
 add(530,1720,150,92,'snowFam22',X22.smC(),{say:'一家人：爸爸雪人、媽媽雪人、還有雪人寶寶！'});
 add(525,1890,110,52,'rollG22',X22.rollBall(),{say:'小朋友：雪球越滾越大，快推不動啦！'});
 add(545,2140,140,84,'snowFam22',T(0,0,.9,X22.smC()),{say:'小朋友：我們也堆一家人，參加堆雪人大賽！'});
 add(2170,780,134,120,'sauna22',X22.saunaA(),{say:'桑拿小屋：（裡面傳來）好熱好熱～誰要一起出去滾雪堆？'});
 add(2160,930,96,52,'plungeG22',X22.plunge(),{say:'穿浴袍的人：哇啊啊——好冰！（撲進雪堆又跳起來）'});
 add(2165,1250,164,110,'lampTent22',T(0,0,.9,X22.lampD()),{say:'冰燈工作坊：水倒進模子，放到外面一個晚上就結成冰燈囉！'});
 add(2160,1660,100,48,'pullG22',X22.pullSled(),{say:'拉雪橇的人：再滑一次！先把雪橇拉回坡頂⋯呼，好喘。'});
 add(2170,1850,178,100,'stand22',T(0,0,.9,X22.standA()),{say:'看台上的人：雪橇來了！加油～加油～滑得好快！'});
 add(2205,1942,150,46,'sledRun22',X22.sledRun(),{say:'坐雪橇的人：哇～好快好快！抓緊喔～'});
 mark(2130,1952,250,40,1); /* 滑道上不放東西 */
 add(2060,2030,70,64,'cheerG22',X22.cheerFan(),{say:'觀眾：衝啊！我們隊的雪橇最快！'});
 /* 看台、帳篷、桑拿、評審桌後面不站人 */
 mark(2170,672,150,50,1);mark(2165,1142,164,50,1);mark(2170,1752,164,50,1);mark(535,890,170,40,1);
 {const groves=[[470,1540],[610,1990],[480,2300],[610,2400],[2220,1060],[2110,1470],[2225,2090],[2120,2300],[2230,2400],[480,1200]];let n=0;
  groves.forEach(([cx,cy])=>{for(let k=0;k<6&&n<NF22;k++){const x=cx+sr(-60,60),y=cy+sr(-60,60);if(x<X0+12||x>X1-12||inLake(x,y,60))continue;
   if(!canPlace(x,y,46,100,false,.7))continue;n++;add(x,y,56,120,'spruce22',spruce22(sr(.8,1.1)),{sh:.7})}})}
 /* 小故事的固定位置先佔好 */
 mark(1240,1440,40,70,1);mark(1150,1000,40,70,1);
 /* 雪松補一些 */
 for(let i=0;i<NT22;i++){const x=sr(X0+40,X1-40),y=sr(580,2400);if(!inLake(x,y,60)&&canPlace(x,y,50,110,false,.7))add(x,y,56,120,'spruce22',spruce22(sr(.8,1.1)),{sh:.7})}
}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
/* 干擾物倍數（2026-12-01 加寬）：DM 中間各區干擾物權重、CM 中間各區 cap、DS 兩側干擾物權重、CS 兩側每區 cap、CD 全區裝飾 cap、NT 隨機雪松數、NF 兩側樹叢最多幾棵 */
const DM22=1.5,CM22=1.1,DS22=.45,CS22=8,CD22=1,NT22=22,NF22=30;
const dm=(pool,m)=>pool.map(([k,w])=>[k,DECOY[k]!==undefined?w*m:w]);
function scatterAll(){
 const S=H.dbg.storySp();
 if(S){moveSp(S.giver,[1240,1440]);moveSp(S.target,[820,1172]);moveSp(S.helper,[1150,1000])}
 ['plaza22','north22','igloo22','east22','market22','slide22','south22','lake22'].forEach(k=>scatter(k,dm(POOL[k],DM22),2600,Math.round(34*CM22)));
 ['westN22','westM22','westS22','eastN22','eastM22','eastS22'].forEach(k=>scatter(k,dm(POOL[k],DS22),1600,CS22));
 scatter('all22',POOL.decor22,6000,Math.round(60*CD22));
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
/* 2026-12-01l／12-02 頭上有對話框的路人補台詞：交給 core.js CHATSAY（對話框路人約 75% 有台詞；手牽手、遛狗等全部有） */
{const SAY22={"dots": ["聊天的兩個人：你覺得哪座冰雕會得第一名？我投貓頭鷹！", "聊天的兩個人：冰上釣魚要等好久，我先去吃烤棉花糖。", "聊天的兩個人：那個人轉了好幾圈耶，看得我頭都暈了。", "聊天的兩個人：冰屋晚上真的可以睡嗎？——聽說裡面比外面暖喔！", "聊天的兩個人：等一下雪橇比賽，我們去看台搶前排！", "聊天的兩個人：我剛剛滑了一跤，屁股現在還是冰的。", "聊天的兩個人：冰燈晚上點起來，一定超漂亮。", "聊天的兩個人：你有看到那頭馴鹿嗎？牠的角上掛了小彩旗！", "聊天的兩個人：雪迷宮我走了三次都繞回原點⋯", "聊天的兩個人：桑拿出來直接撲進雪堆？我才不要！"], "heart": ["聊天的兩個人：明年雪祭，我們還要一起來喔！", "聊天的兩個人：這杯熱可可分你一半～", "聊天的兩個人：聽說在冰湖上許願會成真，你許了什麼？——秘密！"], "note": ["哼歌的兩個人：♪ 冰湖亮晶晶，雪花飄呀飄～", "哼歌的兩個人：♪ 雪祭雪祭真熱鬧，大家一起來轉圈圈～", "哼歌的兩個人：（跟著攤位的音樂一起哼）啦啦啦～"], "handInHand": ["手牽手的兩個人：冰上要牽好，不然會一起滑倒！", "手牽手的兩個人：先去吃熱湯，還是先去溜冰？", "手牽手的兩個人：好多攤位喔，眼睛都不夠用了。", "手牽手的兩個人：我們去冰燈帳篷拍照好不好？"], "benchPair": ["坐在長椅上的兩個人：腳好痠，先坐著看大家溜冰。", "坐在長椅上的兩個人：這裡的烤地瓜真的好香⋯"], "dogWalk": ["遛狗的人：牠一直想衝到冰上，我好怕牠滑倒。", "遛狗的人：牠也穿了小毛衣喔，是今天的雪祭限定款！"], "carryBox": ["搬箱子的人：借過借過，這箱是晚上冰燈要用的蠟燭！", "搬箱子的人：嘿咻⋯雪祭的獎品真重。"], "skater22": ["溜冰的人：看我轉一圈～哇啊啊啊！", "溜冰的人：倒退滑我已經練了一個冬天了！", "溜冰的人：冰面好平，像在飛一樣～", "溜冰的人：（張開雙手）保持平衡、保持平衡⋯"], "igloo22": ["冰屋裡的人：（探出頭）裡面好溫暖，要不要進來坐坐？", "冰屋裡的人：這座冰屋是我們全家一起蓋的喔！"], "brazier22": ["烤火的人：手伸過來烤一下，馬上就不抖了。", "烤火的人：火堆旁邊最受歡迎，大家都擠過來了。"]};
 if(H.CHATSAY)H.CHATSAY[N]=SAY22;}

Object.assign(HOSTN,{sauna22:'桑拿小屋',lampTent22:'冰燈工作坊',stand22:'看台',judge22:'評審席',sculpt22:'冰雕',sculptD22:'冰雕',snowFam22:'雪人',maze22:'冰磚迷宮',spruce22:'雪松',igloo22:'冰屋',stall22:'攤位',iceBear22:'冰雕熊',iceWhale22:'冰雕鯨魚',brazier22:'火盆',gate22:'冰磚拱門',carveG22:'冰塊'});
['spruce22','igloo22','stall22','iceBear22','iceWhale22','brazier22','gate22','carveG22','sauna22','lampTent22','stand22','sculpt22','sculptD22','snowFam22'].forEach(k=>HOSTK.add(k));
/* 物件的合理位置：每種最多一個台子，其餘在人群、攤位、冰雕旁 */
H.SPOTS[N]={
 swan22:[['sculpt22',.03,.6],['sculptD22',.03,.6],['iceBear22',.03,.6],['iceWhale22',.03,.5],['penRow22',.05,.6]],
 globe22:[['lampTent22',.03,.6],['stall22',.32,.35],['igloo22',.03,.6],['bench',.4,.25]],
 skate22:[['maze22',.03,.6],['stand22',.03,.6],['skateG22',.03,.6],['bench',.4,.25],['spinG22',.03,.8]],
 sbclip22:[['snowFam22',.03,.6],['rollG22',.03,.6],['fightG22',.03,.5],['slide22',.03,.6],['duckG22',.03,.5]],
 cookie22:[['lampTent22',.03,.6],['judge22',.03,.6],['stall22',.32,.35],['brazier22',.03,.6],['bench',.4,.25]],
 muffs22:[['stand22',.03,.6],['cheerG22',.03,.6],['bench',.4,.25],['skateG22',.03,.6],['slide22',.03,.6]],
 curl22:[['stand22',.03,.6],['kickG22',.03,.7],['fishG22',.03,.7],['slipG22',.03,.7]],
 chisel22:[['judge22',.03,.6],['sculpt22',.03,.6],['carveG22',.03,.6],['iceBear22',.03,.6],['iceWhale22',.03,.5]],
 chest22:[['stand22',.03,.6],['pullG22',.03,.6],['stall22',.32,.35],['brazier22',.03,.6],['sledStop22',.03,.5]],
 cone22:[['maze22',.03,.6],['snowFam22',.03,.6],['stall22',.32,.35],['slide22',.03,.6],['bench',.4,.25]],
 cocoa:[['sauna22',.03,.6],['stand22',.03,.6],['stall22',.32,.35],['brazier22',.03,.6],['igloo22',.03,.6]],
 marsh902:[['sauna22',.03,.6],['snowFam22',.03,.6],['brazier22',.03,.6],['bench',.4,.25],['igloo22',.03,.6]]};
H.BLEND[N]={swan22:['swanP22','penIce22'],globe22:['jar22'],skate22:['inline22'],sbclip22:['scoop22'],cookie22:['crystal22'],muffs22:['yarnB22'],
 curl22:['stone22','rockS'],chisel22:['spat22'],chest22:['corn22'],cone22:['paper22'],cocoa:['coffee22'],marsh902:['pebble22','snowMound']};

/* ================= 7. 連環小故事「假裝是冰雕的小企鵝」 ================= */
const tag=`<rect x="-5" y="-17" width="7" height="4" rx="1" fill="#fbf6ea" stroke-width=".8"/>`;
const bucket=`<g transform="translate(14,-2)"><path d="M-8,-12 L-7,0 H7 L8,-12Z" fill="#6a8aa8"/><path d="M-8,-12 Q0,-20 8,-12" fill="none" stroke-width="1.4"/>`+[[-4,-14],[1,-16],[5,-13]].map(([x,y])=>`<path d="M${x-3},${y} q3,-3 6,0 q-3,3 -6,0Z M${x+3},${y} l2,-2 v4Z" fill="#9ab4c4" stroke-width=".9"/>`).join('')+`</g>`;
const rod=`<path d="M-6,-14 L-22,-46" fill="none" stroke="${OL}" stroke-width="2.4"/><path d="M-22,-46 Q-28,-30 -26,-14" fill="none" stroke="#9a9a9a" stroke-width="1"/>`;
STORIES[N]={title:'假裝是冰雕的小企鵝',who:'飼育員姊姊',
 giver:()=>act(0,0,1,{view:'fq',pose:'reach',hat:HPG,hair:'#3d3833',hs:2,mood:2,top:'coat',bottom:'pants',shirt:'#4f8a7a',pants:'#3d3833',boots:'#3d3833',skin:'#f0c8a0',extra:tag,plain:true}),
 target:()=>T(0,0,1.15,penguin(false,true)),tw:34,th:46,
 helper:()=>act(0,0,1,{view:'side',pose:'hold',hat:HPR,beard:true,hair:'#d8d2c4',hs:3,mood:1,top:'coat',bottom:'pants',shirt:'#8a5a32',pants:'#4a4f5c',boots:'#3d3833',skin:'#e2ae86',extra:bucket+rod,plain:true}),hw:44,hh:70,
 ask:'飼育員姊姊：雪祭表演快開始了，小企鵝不見了！牠圍著紅色毛線圍巾，最愛冰冰涼涼的地方⋯',
 need:'小企鵝：⋯⋯（站在冰雕企鵝中間一動也不動，假裝自己也是冰雕）\n（湖上冰釣的地方，好像有人釣到一整桶小魚⋯）',
 got:'冰釣爺爺：牠不肯動？拿我剛釣的小魚去引牠出來吧！',
 ok:'小企鵝：嘎嘎！（看到小魚，一搖一擺跟上來）快帶牠回去找飼育員姊姊！'};

/* ================= 8. 冒險地圖（北方雪國的第二個預留位置：冰湖） ================= */
const NSP=(H.NSPOT&&H.NSPOT[1])||[96,-66],NS0=(H.NSPOT&&H.NSPOT[0])||[196,-14];
HERE[N]=[NSP[0]-24,NSP[1]+2];
H.mapHook(2,({P,ink,FN,open})=>{if(!open(N))return '';const[x,y]=NSP;
 let g=H.mapRoute(`M${NS0[0]-14},${NS0[1]-6} Q${(NS0[0]+x)/2+6},${y+30} ${x+14},${y+6}`,'road',ink);
 g+=`<g class="mnode" data-n="${N}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/>`;
 /* 小冰雕城堡＋兩盞冰燈 */
 g+=P(`M${x-12},${y+6} V${y-8} H${x-8} V${y-12} H${x-4} V${y-8} H${x+4} V${y-12} H${x+8} V${y-8} H${x+12} V${y+6}Z`,'#d6ecf6',1.3)+P(`M${x-4},${y-12} V${y-20} L${x},${y-26} L${x+4},${y-20} V${y-12}Z`,'#bfe0f0',1.2)+`<path d="M${x-3},${y+6} V${y} Q${x},${y-4} ${x+3},${y} V${y+6}Z" fill="#ffd88a" stroke="${ink}" stroke-width=".8"/>`;
 [[x-20,y+8],[x+20,y+8]].forEach(([a,b])=>g+=`<circle cx="${a}" cy="${b-4}" r="5" fill="#ffd88a" opacity=".5"/><path d="M${a-3},${b} V${b-6} Q${a},${b-9} ${a+3},${b-6} V${b}Z" fill="#dff1fa" stroke="${ink}" stroke-width=".9"/>`);
 g+=`<g transform="translate(${x},${y-38})"><rect x="-30" y="-10" width="60" height="18" rx="9" fill="#fffaf0" stroke="${ink}" stroke-width="1.8"/><text y="4" text-anchor="middle" font-size="11" fill="${ink}" font-family="${FN}">冰湖雪祭</text></g></g>`;
 return g});

/* ================= 9. 過場：坐馴鹿雪橇沿湖邊進城（側面、往左走）；天色變黃昏、湖邊冰燈一盞盞亮起 ================= */
H.PV22=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><defs><linearGradient id="pv22s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a5a96"/><stop offset="1" stop-color="#f0b0a0"/></linearGradient></defs><rect width="120" height="84" fill="url(#pv22s)"/><g stroke="${OL}" stroke-width="1.5" stroke-linejoin="round">`+
 `<path d="M0,44 L24,24 L44,38 L70,16 L96,34 L120,26 V84 H0Z" fill="#8a86b4"/><path d="M0,54 Q60,46 120,54 V84 H0Z" fill="#eef0f6"/><ellipse cx="60" cy="62" rx="44" ry="8" fill="#b8d8ea"/>`+
 [20,44,76,100].map(x=>`<circle cx="${x}" cy="54" r="5" fill="#ffd88a" opacity=".5" stroke="none"/><path d="M${x-3},57 V51 Q${x},48 ${x+3},51 V57Z" fill="#dff1fa" stroke-width="1"/>`).join('')+
 `<g transform="translate(58,78) scale(.42)">${deer({...DEERA,harness:'#c4473c'})}</g><path d="M68,74 H94 Q99,74 98,70" fill="none" stroke="#e0b44a" stroke-width="2.4"/><path d="M72,70 H92 L93,64 H74Z" fill="#b5403a" stroke-width="1.2"/></g></svg>`;
RIDES.deer22={text:'馴鹿雪橇沿著湖邊，往冰湖雪祭出發！',every:420,tick:k=>{try{tone(k%2?988:1175,.08,'triangle',.025)}catch(_){}},
 svg:()=>{const pine=x=>`<g transform="translate(${x},0)"><rect x="-3" y="-8" width="6" height="9" fill="#5a4030"/><path d="M0,-70 L14,-44 L7,-44 L20,-22 L10,-22 L24,-6 L-24,-6 L-10,-22 L-20,-22 L-7,-44 L-14,-44Z" fill="#33504a"/><path d="M0,-70 L7,-57 L2,-55 L-3,-52 L-7,-57Z M-7,-44 L-1,-40 L7,-44Z" fill="${SNOW}" stroke-width="1.2"/></g>`;
  const lamp=x=>`<g transform="translate(${x},0)"><circle cx="0" cy="-8" r="16" fill="#ffd88a" opacity=".35" stroke="none"/><path d="M-6,0 V-12 Q0,-17 6,-12 V0Z" fill="#dff1fa" stroke-width="1.4"/><path d="M0,-3 q-2,-3 0,-6 q2,3 0,6Z" fill="#f2a03a" stroke="none"/></g>`;
  const KF=[];const lane=(dur,y,k,fn,gap,cls='')=>{let a='';const d=gap*Math.ceil(240/gap),nm='ln22_'+KF.length;KF.push(`.${nm}{animation:${nm} ${dur}s linear infinite}@keyframes ${nm}{from{transform:translateX(0)}to{transform:translateX(${d}px)}}`);for(let x=-d-60;x<480/k+60;x+=gap)a+=fn(x);return `<g transform="translate(0,${y}) scale(${k})" class="${cls}"><g class="${nm}">${a}</g></g>`};
  const reins=`<path d="M150,436 Q170,444 200,438" fill="none" stroke="#7a5235" stroke-width="1.6"/>`;
  const deers=[0,1].map(i=>`<g transform="translate(${70+i*52},${456})"><g class="dr22" style="animation-delay:-${i*.2}s"><g transform="scale(-.9,.9)">${deer({...(i?DEERD:DEERA),harness:'#c4473c'})}</g></g></g>`).join('');
  const sled=`<g transform="translate(206,456)"><path d="M-10,0 H70 Q80,0 80,-10" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round" transform="scale(-1,1) translate(-70,0)"/><path d="M-10,0 H70" fill="none" stroke="#e0b44a" stroke-width="3" stroke-linecap="round"/><path d="M-12,-2 Q-16,-8 -12,-12" fill="none" stroke="#e0b44a" stroke-width="3"/>`+
   `<path d="M0,-4 V-26 L12,-24 H50 Q62,-26 64,-34 Q70,-26 66,-4Z" fill="#b5403a"/><path d="M8,-16 Q16,-22 22,-14" fill="none" stroke="#e0b44a" stroke-width="1.6"/>`+
   T(18,-16,1,act(0,0,-1,{view:'side',pose:'reach',hat:HPR,beard:true,top:'long',shirt:SWG.shirt,extra:SWG.x,mood:1,plain:true}))+
   T(48,-16,1,act(0,0,-1,{view:'side',pose:'sit',legs:'sit',hat:HPY,top:'long',shirt:SWR.shirt,extra:SWR.x,mood:2,plain:true}))+`</g>`;
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><style>
.dr22{animation:dr22 .42s ease-in-out infinite alternate}@keyframes dr22{from{transform:translateY(0)}to{transform:translateY(-5px)}}
.dusk22{animation:dusk22 4.6s ease-in forwards}@keyframes dusk22{0%,20%{opacity:0}100%{opacity:1}}
.lit22r{opacity:0;animation:lit22r 4.6s ease-in forwards}@keyframes lit22r{0%,40%{opacity:0}80%,100%{opacity:1}}
.st22{opacity:0;animation:lit22r 4.6s ease-in forwards}
.sn22{animation:sn22 1.1s linear infinite}@keyframes sn22{from{transform:translate(0,0)}to{transform:translate(50px,30px)}}
</style><g stroke="${OL}" stroke-width="2" stroke-linejoin="round">
<rect width="400" height="600" fill="#e8c8b8" stroke="none"/><rect class="dusk22" width="400" height="600" fill="#5a5a96" stroke="none"/><rect class="dusk22" y="200" width="400" height="200" fill="#c88aa8" opacity=".6" stroke="none"/>
<g class="st22" fill="#fffbe8" stroke="none">${[...Array(24)].map((_,i)=>`<circle cx="${(i*67)%400}" cy="${(i*41)%240+20}" r="${1+(i%3)*.6}"/>`).join('')}</g>
<path d="M-20,330 L60,230 L120,300 L190,200 L270,290 L340,220 L420,320 V400 H-20Z" fill="#8a86b4"/><path d="M60,230 L76,250 L66,252 Z M190,200 L208,224 L196,226Z M340,220 L356,240 L346,242Z" fill="#f0e8f4" stroke-width="1.2"/>
${lane(8,372,.7,pine,58)}
<rect y="372" width="400" height="228" fill="#eef0f6" stroke="none"/><rect y="384" width="400" height="34" fill="#b8d8ea" stroke-width="1.6"/><path d="M0,392 H400" stroke="#fff" stroke-width="2" opacity=".6"/>
<g class="lit22r">${lane(3.4,430,1,lamp,70)}</g>
<g>${lane(1.6,470,1,x=>`<path d="M${x},${(x%3)*10} h30" stroke="#d8d6e0" stroke-width="2.4" fill="none"/>`,40)}</g>
${reins}${deers}${sled}
${lane(1.5,600,1.5,pine,160)}
<g class="sn22" fill="#fff" stroke="none">${[...Array(30)].map((_,i)=>`<circle cx="${(i*53)%440-40}" cy="${(i*97)%600}" r="${1.5+(i%3)}"/>`).join('')}</g>
</g><style>${KF.join('')}</style></svg>`}};

/* ================= 10. 彩蛋：點大冰雕城堡 → 燈依序變色（藍→紫→粉）＋小煙火 ================= */
H.TAPHOOKS[N]=(x,y)=>{const sp=CASTLE.find(s=>Math.abs(x-s.x)<s.w/2&&y<s.y+8&&y>s.y-s.h);if(!sp)return false;
 const el=document.querySelector('#bg [data-n="'+sp.n+'"]');if(el){el.classList.remove('lit22');try{el.getBBox()}catch(_){}el.classList.add('lit22');clearTimeout(sp._t);sp._t=setTimeout(()=>el.classList.remove('lit22'),3800)}
 try{[0,.7,1.4].forEach((d,i)=>{tone(660+i*110,.12,'triangle',.04,d);tone(1320+i*110,.18,'sine',.03,d+.12)})}catch(_){}
 toast('冰雕城堡：（裡面的燈一盞盞變成藍、紫、粉紅，頂上還放了小煙火！）',2600);return true};
})();

/* ================= 出口：第 21 關雪橇犬驛站（引擎「找路發現新關卡」） =================
   levels.js 這一關有 find:{after:21,from:21,hint:[…]}：第 21 關拿到 2 顆星之後，起跑線旁的馴犬師阿伯身邊立起雪祭海報木牌（只畫圖、不寫字），頭上「…」。
   點木牌 → 阿伯：「冰湖在辦雪祭！走，我帶你去搭馴鹿雪橇。」→ 阿伯往西走、過西邊的木橋，畫面跟著他（約 5 秒）
   → 西邊溪畔（使用者選 D）停著馴鹿雪橇，車夫問「要坐馴鹿雪橇去冰湖雪祭嗎？」。去過之後雪橇一直在，直接點雪橇也可以出發。
   點木牌用 TAPHOOKS[21] 包一層（照海底世界包第 5 關燈塔的做法）；雪橇是 H.EXITS[22]（平常點擊範圍 0，阿伯帶到之後才打開）。 */
(function(){
const H=window.TH;if(!H)return;const N=22,FROM=21;const {T,f,OL,SNOW,act}=H;
const EX={x:720,y:1440},POST={x:1440,y:992},W=170,HH=96;
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([EX.x+10,EX.y+6,240,110],[POST.x,POST.y+8,90,150]);
/* 阿伯的樣子（和第 21 關的馴犬師一樣：紅底白雪花毛衣、褐色護耳毛皮帽、白鬍子） */
const sweaterA=`<path d="M-8.4,-14.6 Q0,-11.8 8.4,-14.6 L8.2,-17.4 Q0,-19.6 -8.2,-17.4Z" fill="#fbf6ea" stroke-width="1.1"/>`+[-5,0,5].map(x=>`<path d="M${x},-17.6 V-13.8 M${x-1.8},-15.7 H${x+1.8} M${x-1.3},-17 L${x+1.3},-14.4 M${x+1.3},-17 L${x-1.3},-14.4" fill="none" stroke="#4a6a9a" stroke-width=".7" stroke-linecap="round"/>`).join('')+`<path d="M-8.2,-7.6 Q0,-5 8.2,-7.6" fill="none" stroke="#fbf6ea" stroke-width="1.6"/>`;
const uncle=(dir,pose,anim)=>act(0,0,dir,{view:'side',pose,legs:pose==='walk'?'walk':undefined,hat:(H.HATS21||[-1])[0],beard:true,hair:'#bdb8b0',hs:3,mood:2,top:'long',bottom:'pants',shirt:'#c4473c',extra:sweaterA,pants:'#4a4f5c',boots:'#3d3833',skin:'#f0c8a0',plain:true},anim);
/* 海報木牌：深藍底，畫冰湖、冰雕城堡、雪花、燈（不寫字） */
const poster=`<ellipse cx="2" cy="1" rx="30" ry="5" fill="#7a8a9a" opacity=".14" stroke="none"/><path d="M-22,0 V-56 M22,0 V-56" fill="none" stroke="${OL}" stroke-width="5"/><path d="M-22,0 V-56 M22,0 V-56" fill="none" stroke="#8a5a32" stroke-width="3"/>`+
 `<rect x="-28" y="-90" width="56" height="44" rx="3" fill="#2f3f6a"/><rect x="-24" y="-86" width="48" height="36" rx="2" fill="#3f4f86" stroke="none"/><ellipse cx="0" cy="-56" rx="20" ry="4" fill="#b8d8ea" stroke-width="1"/>`+
 `<path d="M-10,-58 V-72 L-7,-77 L-4,-72 V-66 L-1,-70 L2,-66 V-72 L5,-77 L8,-72 V-58Z" fill="#cfe6f2" stroke-width="1.2"/><circle cx="-17" cy="-79" r="2.4" fill="#fbf6ea" stroke="none"/><circle cx="16" cy="-81" r="2" fill="#fbf6ea" stroke="none"/><circle cx="17" cy="-64" r="2.6" fill="#ffd88a" stroke="none"/><circle cx="-18" cy="-64" r="2.6" fill="#ffd88a" stroke="none"/>`+
 `<path d="M-34,-92 H34 L29,-98 H-29Z" fill="#fbf9f3" stroke-width="1.4"/>`;
const dots=y=>`<g class="qbob">${H.bubble(0,y,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`;
/* 馴鹿雪橇（面向西＝左邊）＋車夫 */
const pom=(H.HATS22||[-1])[0];
const sled=()=>{const d=H.deer22;let g=`<ellipse cx="0" cy="2" rx="110" ry="8" fill="#7a8a9a" opacity=".12" stroke="none"/>`;
 g+=(d?T(-110,0,.9,d({c:'#b08a62',l:'#f4eee2',harness:'#c4473c'}),true)+T(-72,2,.9,d({c:'#8a6446',l:'#f4eee2',harness:'#c4473c'}),true):'');
 g+=`<path d="M-56,-24 H-34" fill="none" stroke="#7a5235" stroke-width="1.6"/><g transform="scale(-1,1)"><path d="M-40,2 H34 Q46,2 46,-10" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-40,2 H34 Q46,2 46,-10" fill="none" stroke="#e0b44a" stroke-width="3" stroke-linecap="round"/>`+
  `<path d="M-34,-4 V-30 Q-34,-38 -24,-36 L-14,-24 H24 Q34,-24 36,-12 V-4Z" fill="#b5403a"/><path d="M-30,-20 Q-20,-28 -16,-20 M20,-20 Q26,-26 30,-18" fill="none" stroke="#e0b44a" stroke-width="1.6"/><path d="M-30,-4 V2 M28,-4 V2" fill="none" stroke-width="2"/><rect x="-6" y="-34" width="34" height="10" rx="3" fill="#efe4cc"/></g>`;
 g+=T(-10,-22,1,act(0,0,1,{view:'fq',pose:'reach',hat:pom,beard:true,hair:'#8a5a32',mood:2,top:'long',shirt:'#4f7a52',pants:'#3d3833',extra:`<path d="M-8.4,-14.6 Q0,-11.8 8.4,-14.6 L8.2,-17.4 Q0,-19.6 -8.2,-17.4Z" fill="#fbf6ea" stroke-width="1.1"/>`,plain:true}));
 return g};
let led=false,busy=false;
const svg=found=>`<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(${POST.x-EX.x},${POST.y-EX.y})">${poster}${found?'':dots(-110)}</g>${sled()}${(led&&!found)?T(-10,-22,1,dots(-74)):''}</g>`;
const pv=()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV22?H.PV22():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 24 120 60" preserveAspectRatio="xMidYMid slice"')}</div>`;
H.EXITS[N]={x:EX.x,y:EX.y,w:0,h:0,svg,ask:{pv,title:'要坐馴鹿雪橇去冰湖雪祭嗎？',
 text:'馴鹿雪橇的車夫：阿伯介紹來的啊？歡迎歡迎！<br>沿著湖邊一路往西北，就是<b>冰湖雪祭</b>：大冰雕、溜冰場、冰燈步道，今晚最熱鬧！',again:'車夫：又要去雪祭啦？馴鹿已經準備好了，坐穩囉！',
 go:'🦌 坐馴鹿雪橇出發',wait:'之後再說',waitMsg:'車夫：好，雪橇就停在這裡，想去再來找我！'}};
const E=H.EXITS[N];
const open=()=>{E.w=W;E.h=HH};
/* 阿伯帶路：從起跑線旁往西走、過西邊木橋，畫面跟著他 */
const ROUTE=[[1490,990],[1380,1060],[1180,1080],[1030,1100],[1000,1150],[1000,1340],[920,1400],[790,1438]];
function guide(){const S=H.dbg.storySp(),g0=S&&S.giver,gel=g0&&document.querySelector('#bg [data-n="'+g0.n+'"]');
 const fx=document.getElementById('fx');if(!fx)return false;busy=true;
 if(gel)gel.style.visibility='hidden';
 const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('stroke',OL);w.setAttribute('stroke-width','2');w.setAttribute('stroke-linejoin','round');w.setAttribute('stroke-linecap','round');fx.appendChild(w);
 const seg=[];let L=0;for(let i=1;i<ROUTE.length;i++){const[a,b]=ROUTE[i-1],[c,d]=ROUTE[i],l=Math.hypot(c-a,d-b);seg.push([a,b,c,d,l,L]);L+=l}
 const at=k=>{const s=k*L;for(const[a,b,c,d,l,o]of seg)if(s<=o+l){const t=(s-o)/l;return [a+(c-a)*t,b+(d-b)*t,c<a?-1:1]}const q=seg[seg.length-1];return [q[2],q[3],-1]};
 const walkSvg={'-1':uncle(-1,'walk','step'),'1':uncle(1,'walk','step')};let cur=0;
 H.toast('馴犬師阿伯：冰湖那邊在辦雪祭！走，我帶你去搭馴鹿雪橇。',3000);
 try{H.tone(660,.1,'triangle',.04);setTimeout(()=>H.tone(880,.12,'triangle',.04),120)}catch(_){}
 const s0=Math.max(H.view().s,H.scr().base*1.15);try{H.tweenTo(s0,ROUTE[0][0],ROUTE[0][1]-30,600)}catch(_){}
 const t0=performance.now()+500,D=5200;let lastCam=0;
 const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/D)),[x,y,dir]=at(k);
  if(dir!==cur){cur=dir;w.innerHTML=walkSvg[dir]}
  w.setAttribute('transform',`translate(${f(x)},${f(y)})`);
  if(t-lastCam>700&&k<1){lastCam=t;const[nx,ny]=at(Math.min(1,k+.16));try{H.tweenTo(H.view().s,nx,ny-30,760)}catch(_){}}
  if(k<1){requestAnimationFrame(step);return}
  /* 到了：阿伯站在雪橇旁，車夫頭上「…」，接著問要不要出發 */
  w.innerHTML=uncle(-1,'reach');led=true;open();try{H.drawExits&&H.drawExits()}catch(_){}
  H.toast('馴犬師阿伯：就是這台！車夫會帶你沿著湖邊過去。',2600);
  setTimeout(()=>{if(H.scene()!==FROM){cleanup();return}if(H.askExit)H.askExit(N);watch()},900)};
 requestAnimationFrame(step);
 function cleanup(){busy=false;try{w.remove()}catch(_){}if(gel)gel.style.visibility=''}
 /* 選「之後再說」：阿伯回去起跑線（直接回原位），雪橇留著，之後可以直接點 */
 function watch(){const ov=document.getElementById('exitOv');if(!ov){cleanup();return}
  const ob=new MutationObserver(()=>{if(ov.classList.contains('hide')){ob.disconnect();setTimeout(cleanup,H.scene()===FROM?1200:0)}});ob.observe(ov,{attributes:true,attributeFilter:['class']})}
 return true}
/* 第 21 關的彩蛋包一層：點海報木牌 → 阿伯帶路（每局開始時確認一次，不管哪個檔案先載入） */
let wrapped=null;
function wrap(){const cur=H.TAPHOOKS[FROM];if(cur&&cur===wrapped)return;const prev=cur;
 wrapped=(x,y)=>{if(Math.abs(x-POST.x)<=30&&y<=POST.y+8&&y>=POST.y-100&&(H.canFind(N)||H.isFound(N))){if(!busy)guide();return true}return prev?prev(x,y):false};
 H.TAPHOOKS[FROM]=wrapped}
H.NGHOOKS.push(sc=>{led=false;busy=false;if(H.isFound(N))open();else{E.w=0;E.h=0}if(sc===FROM)wrap()});
wrap();
})();
