/* 奇幻小鎮大搜查．忍者大村（第 26 關，找路發現；忍者系列第三段）
   使用者定案（2026-12-03）：入口＝忍者學校（25）障礙場終點的畢業老師，帶路到南邊校門；晴朗中午＋市集日；
   場景元素＝北邊山壁原創偉人石像（鋸齒岩峰、三個大頭像並排、沉穩閉目）、南邊大門＋城牆、村中市集、升級典禮廣場（全選）；
   物件＝老朋友 2（苦無、算盤）＋新 10（護額、拉麵、鯛魚燒、招財貓、大門鑰匙、石匠鑿子、紅摺扇、梅花繩結、陀螺、小紅燈籠），不 BORROW；
   小故事「鍛造傳說忍具」：刀匠婆婆缺星鐵 → 山壁鷹架旁搬不動星鐵的小忍者 → 推獨輪車的大力士 → 一起推回來 → 打造出巨大風魔手裡劍（黑刃＋藍光刃緣）；
   過場＝爬上山頭俯瞰大村（背影站在山頭、鏡頭往前推）；不畫在冒險地圖上，卡片放櫻花山城那組。
   場景（上北下南）：北＝山壁石像、鷹架、石匠工房；中＝升級典禮廣場（舞台、太鼓、觀禮的人）；中南＝市集街（屋台一排）；
   西＝鍛冶屋（刀匠婆婆）、水井、洗衣、柿子樹；東＝民家、射箭場、柿子樹；南＝城牆＋大門、守門忍者。 */
(function(){
const H=window.TH;if(!H)return;
const N=26;
const {T,f,r,sr,pk,ri,OL,SKIN,act,pickView,walkPose,add,mark,canPlace,scatter,chaikin,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,HERE,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,
 tone,toast,typeOf,HATS}=H;
const NS_='stroke="none"';
const isBk=v=>v==='back'||v==='bq';
const WOOD='#a8703f',WOOD2='#c99a5b',DKW='#6a4a32',THATCH='#c9a45e',THATCH2='#a8864a',PLAST='#f4efe2',TILE='#4f5a70',GR='#a8c878',GR2='#98bc6a',DIRT='#dcc69a',DIRT2='#ccb486',STONE='#d8d0bc';

/* ================= 1. 場景範圍、天空、場地邊緣 ================= */
const X0=450,X1=2250,Y1=2400; /* 約 7.02 畫面 */
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[1350,1980]};
H.TARGET[N]=330;
H.SKYC[N]='#8cc4ee';H.SKYY[N]=430;
H.EDGEM[N]='LR';H.EDGED[N]='LR';
H.EDGEDECO[N]=[['pine26',1.4],['bamboo26',1.2],['rock26',.8],['bush',1.2]];
H.FRINGE[N]=[['pine26',1],['bush',2],['rock26',1],['grassClump',2]];
H.DENS[N]=1;

/* ================= 2. 穿著：村民（約 45%）＋大人忍者（約 30%）＋小忍者（約 25%） ================= */
/* 忍者頭巾：和第 24、25 關同一套（H.HATS24）；還沒載入時用這裡的後備（12-03f 版：貼頭＋斜切緞帶＋側面臉窗沿外圈） */
const HR=13.8,HC=-35,ff=n=>Math.round(n*10)/10;
const CIRC=`M${-HR},${HC} a${HR},${HR} 0 1 0 ${2*HR},0 a${HR},${HR} 0 1 0 ${-2*HR},0Z`;
const WIN={front:'M-10,-39.5 Q0,-41 10,-39.5 L10,-30.5 Q0,-29.5 -10,-30.5Z',fq:'M-5.5,-39.5 Q4,-41 12.6,-39.5 L12.6,-30.5 Q4,-29.5 -5.5,-30.5Z',side:'M2,-39.5 Q8,-40.5 13.05,-39.5 A13.8,13.8 0 0 1 13.05,-30.5 Q8,-29.8 2,-30.5Z'};
const SEAM={front:'M-10,-30.5 Q0,-29.5 10,-30.5',fq:'M-5.5,-30.5 Q4,-29.5 12.6,-30.5',side:'M2,-30.5 Q8,-29.6 13.9,-30.5'};
const FACE={front:'M-10.6,-31 a10.6,10.2 0 1 0 21.2,0 a10.6,10.2 0 1 0 -21.2,0Z',fq:'M-7.4,-31 a10.2,10.2 0 1 0 20.4,0 a10.2,10.2 0 1 0 -20.4,0Z',side:'M12.4,-41 A13.8,13.8 0 0 1 8.3,-24 Q2,-22.5 2,-32 Q2,-41 12.4,-41Z'};
const ribbon=(x0,y0,ang,len,w,c)=>{const a=ang*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),nx=-dy*w/2,ny=dx*w/2,x1=x0+dx*len,y1=y0+dy*len,k=w*.9;
 return `<path d="M${ff(x0+nx)},${ff(y0+ny)} L${ff(x1+nx+dx*k)},${ff(y1+ny+dy*k)} L${ff(x1-nx)},${ff(y1-ny)} L${ff(x0-nx)},${ff(y0-ny)}Z" fill="${c}" stroke-width="1.4" stroke-linejoin="miter"/>`};
const tails=(v,c)=>{if(v==='side'||v==='fq'){const x=v==='side'?-11.5:-10.5,y=-27,g=ribbon(x,y,112,15,4.6,c)+ribbon(x,y,132,13,4.6,c);return v==='fq'?[g,'']:['',g]}
 if(isBk(v))return ['',ribbon(0,-25,104,15,4.6,c)+ribbon(0,-25,76,15,4.6,c)];return ['','']};
const KASA24=`<path d="M-19,-36 Q-17,-52 0,-54 Q17,-52 19,-36 Q0,-40 -19,-36Z" fill="#d9bd7a"/><path d="M-14,-39 Q-12,-49 0,-53.5 M14,-39 Q12,-49 0,-53.5 M0,-38 V-53.5" fill="none" stroke="#a88a4a" stroke-width="1"/>`;
const kasaHat=v=>KASA24;
const hoodHat=(c,o={})=>v=>{v=v||'front';const [b,a]=tails(v,o.tc||c);let g=b;
 if(isBk(v))g+=`<path d="${CIRC}" fill="${c}"/>`;
 else if(o.kid)g+=`<path d="${CIRC} ${FACE[v]}" fill="${c}" fill-rule="evenodd"/>`;
 else g+=`<path d="${CIRC} ${WIN[v]}" fill="${c}" fill-rule="evenodd"/><path d="${SEAM[v]}" fill="none" stroke-width="1.1"/>`;
 if(o.band)g+=`<path d="M-11.9,-42 Q0,-44.5 11.9,-42 L13.3,-38.6 Q0,-41.5 -13.3,-38.6Z" fill="${o.band}" stroke-width="1.2"/>`;
 if(o.kasa)g+=KASA24;
 return g+a};
const kerHat=c=>H.HATKIT.kerV(c);
const NINC=['#353b5c','#2e2e36','#3a3f52','#353b5c'];
if(!H.HATS24){const P_=fn=>HATS.push(fn)-1;
 H.HATS24={E:NINC.map(c=>P_(hoodHat(c))),F:[P_(hoodHat('#353b5c',{band:'#9aa0aa'})),P_(hoodHat('#2e2e36',{band:'#9aa0aa'}))],
  H:[P_(hoodHat('#353b5c',{tc:'#c4473a'})),P_(hoodHat('#3a3f52',{tc:'#c4473a'}))],D:[P_(hoodHat('#353b5c',{kasa:true})),P_(hoodHat('#2e2e36',{kasa:true}))],
  K:[P_(hoodHat('#3f5a8a',{kid:true})),P_(hoodHat('#4a4a6a',{kid:true})),P_(hoodHat('#3f6a6a',{kid:true,tc:'#c4473a'})),P_(hoodHat('#6a4a7a',{kid:true}))],
  girl:P_(hoodHat('#d9768a',{kid:true,tc:'#f0c040'})),kasa:P_(kasaHat),ker:['#f4eee2','#5a7aa8','#c8b898'].map(c=>P_(kerHat(c))),
  bun:P_(v=>`<circle cx="${v==='side'?-6:0}" cy="-52" r="5.5" fill="#eeeae0"/>`)}}
const HT=H.HATS24;
/* 這一關自己的帽子：灰髮髻（刀匠婆婆）、白頭巾鉢卷（大力士、拉麵老闆）、茶色鉢卷（石匠） */
if(!H.HATS26){const P_=fn=>HATS.push(fn)-1;
 const band=(c,knot)=>v=>{const s=v==='side',b=isBk(v);let g=`<path d="M-13.4,-40 Q0,-43.6 13.4,-40 L13.8,-35.6 Q0,-39 -13.8,-35.6Z" fill="${c}" stroke-width="1.2"/>`;
  if(s)g+=`<path d="M-12,-38 l-7,-3 l1,5Z M-12,-37 l-6,5 l3,2Z" fill="${knot}" stroke-width="1"/>`;else if(b)g+=`<path d="M0,-38 l-6,-4 v7Z M0,-38 l6,-4 v7Z" fill="${knot}" stroke-width="1"/>`;return g};
 H.HATS26={bunG:P_(v=>`<circle cx="${v==='side'?-7:0}" cy="-51" r="6.4" fill="#b8b4ac"/><path d="M${v==='side'?-12:-5},-53 l${v==='side'?9:10},3" stroke="#8a5a32" stroke-width="1.6"/>`),
  white:P_(band('#fbf6ea','#fbf6ea')),brown:P_(band('#8a6a48','#8a6a48')),red:P_(band('#c4473a','#c4473a'))}}
const H26=H.HATS26;
const belt=c=>`<rect x="-9" y="-11.5" width="18" height="3" rx="1" fill="${c}" stroke-width="1"/>`;
const ninja=(o={})=>{const k=o.k||pk(['E','E','F','H','D']),c=o.c||pk(NINC);return {top:'long',bottom:'pants',shirt:c,pants:c,boots:'#262a36',hair:c,hs:0,hat:o.hat??pk(HT[k]),skin:o.skin||pk([SKIN[0],SKIN[1],SKIN[2]]),belt:pk(['#5a5f70','#8a2f2f','#5a5f70']),plain:true}};
const KC=['#3f5a8a','#4a4a6a','#3f6a6a','#6a4a7a'];
const ninK=(o={})=>{const i=o.i??ri(0,3),c=KC[i];return {top:'long',bottom:'pants',shirt:c,pants:c,boots:'#262a36',hair:c,hs:0,hat:HT.K[i],skin:o.skin||pk([SKIN[0],SKIN[1]]),belt:'#f0c040',s:.86,plain:true}};
const KIMC=['#6a7a9a','#8a6a4a','#5a7a5a','#9a5a4a','#7a6a8a','#a8885a','#c47a8a','#4f7a8a'],OBI=['#3a3550','#8a2f2f','#c9a45e','#2f4a3a'];
OUTFITS[N]=o=>{if(o.top)return o;
 o.skin=o.skin||pk([SKIN[0],SKIN[1],SKIN[1],SKIN[2]]);
 if(o.plain)return o;
 const k=r();
 if(k<.25){const n=ninK();Object.assign(o,n,{plain:undefined,s:(o.s||1)*.86,extra:o.extra});return o}
 if(k<.55){const n=ninja();Object.assign(o,n,{plain:undefined,extra:o.extra});return o}
 o.top='kimono';o.bottom='kimono';o.kim='B';o.shirt=o.shirt||pk(KIMC);o.obi=pk(OBI);o.pat=r()<.4?pk(['#f4eee2','#3a3550']):undefined;
 if(o.hat==null){const h=r();o.hat=h<.25?HT.kasa:h<.4?pk(HT.ker):h<.5?H26.white:-1}
 return o};
const P=(x,y,dir,view,pose,wear,o={},anim)=>act(x,y,dir,{view,pose,...wear,...o},anim);
const vil=(o={})=>({top:'kimono',bottom:'kimono',kim:'B',shirt:pk(KIMC),obi:pk(OBI),plain:true,...o});
const sh=(w,o=.14)=>`<ellipse cx="3" cy="1" rx="${w}" ry="${f(w*.18)}" fill="#3a4a30" opacity="${o}" ${NS_}/>`;
const glow=(x,y,rr,o=.35,col='#fff4c8')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${col}" opacity="${f(o*.5)}" ${NS_}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr*.55)}" fill="${col}" opacity="${f(o)}" ${NS_}/>`;
/* 故事、公會共用的角色 */
const smithO={top:'kimono',bottom:'kimono',kim:'B',shirt:'#5a4a42',obi:'#8a2f2f',hair:'#b8b4ac',hs:0,hat:H26.bunG,skin:'#e8c09a',boots:'#3a2e26',plain:true}; /* 刀匠婆婆 */
const starKidO={...ninK({i:0}),skin:SKIN[0]};                                                                                                            /* 送星鐵的小忍者 */
const strongO={top:'tank',bottom:'pants',shirt:'#e8dcc0',pants:'#4a4a6a',hair:'#2b2226',hs:0,hat:H26.white,skin:SKIN[2],boots:'#3a2e26',s:1.14,belt:'#8a2f2f',plain:true}; /* 大力士 */
const masonO={top:'long',bottom:'pants',shirt:'#8a8478',pants:'#5a5550',hair:'#2b2226',hs:0,hat:H26.brown,skin:SKIN[1],boots:'#3a2e26',beard:'#2b2226',plain:true};      /* 石匠師傅 */
const ramenO={top:'long',bottom:'pants',shirt:'#fbf6ea',pants:'#3a3550',hair:'#2b2226',hs:0,hat:H26.white,skin:SKIN[1],boots:'#3a2e26',plain:true};                   /* 拉麵店老闆 */
const gradT={...ninja({k:'F',c:'#3a3f52',hat:HT.F[1],skin:SKIN[1]}),belt:'#8a2f2f'};                                                                         /* 畢業老師（入口） */
const chiefO={top:'kimono',bottom:'kimono',kim:'C',shirt:'#8a2f2f',obi:'#c9a45e',hair:'#eeeae0',hs:0,hat:HT.bun,beard:'#eeeae0',skin:'#e8c09a',plain:true};          /* 村長 */
H.NIN26={smithO,starKidO,strongO,masonO,ramenO,gradT,chiefO};

/* ================= 3. 道具、故事用的東西 ================= */
const HANDP={hold:[13,-18],up:[21,-25],reach:[14,-18]};
const holdP=(x,y,dir,view,pose,wear,art,o={},rot=0,dy=-7)=>{const [hx,hy]=HANDP[pose]||HANDP.hold,s=(wear.s||o.s||1),k=view==='fq'?-4:0;
 return act(x,y,dir,{view,pose,...wear,...o})+`<g transform="translate(${f(x+dir*(hx+k)*s)},${f(y+(hy+dy)*s)}) scale(${f(s*.8)}) rotate(${dir*rot})">${art}</g>`};
/* 鍛冶槌 */
const hammer=`<g transform="rotate(-25)"><path d="M0,12 V-6" stroke="${OL}" stroke-width="4"/><path d="M0,12 V-6" stroke="#8a5a32" stroke-width="2.2"/><rect x="-8" y="-12" width="16" height="7" rx="1.5" fill="#4a4a52"/></g>`;
/* 星鐵：藍色發光的礦石 */
const starIron=(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})">${glow(0,0,14,.4,'#a8e4ff')}<path d="M-7,3 L-4,-6 L3,-8 L8,-1 L5,6 L-3,7Z" fill="#3a5a8a"/><path d="M-4,-6 L3,-8 L1,-1 Z" fill="#7ad0ff" ${NS_}/><path d="M1,-1 L8,-1" stroke="#bfe8ff" stroke-width="1"/><circle cx="-2" cy="1" r="1.2" fill="#fff" ${NS_}/></g>`;
/* 竹簍（裝滿星鐵，會發光） */
const kago=()=>`<g>${glow(0,-26,26,.32,'#a8e4ff')}<path d="M-15,0 L-18,-26 H18 L15,0Z" fill="#c8a868"/><path d="M-16,-8 H16 M-17,-16 H17 M-6,-26 L-5,0 M6,-26 L5,0" stroke="#a88848" stroke-width="1.2"/>${starIron(-7,-30,.9)}${starIron(6,-32,1)}${starIron(0,-36,.8)}<ellipse cx="0" cy="-26" rx="18" ry="4" fill="none" stroke-width="1.6"/></g>`;
/* 獨輪車（推的把手在左、輪子在右） */
const cart=(load='')=>`<g><path d="M-36,-18 L-12,-14" stroke="${OL}" stroke-width="4"/><path d="M-36,-18 L-12,-14" stroke="#8a5a32" stroke-width="2.4"/><path d="M-14,-12 L-12,0 M8,-12 L6,0" stroke="${DKW}" stroke-width="3"/><path d="M-16,-26 H22 L18,-10 H-12Z" fill="${WOOD2}"/><path d="M-14,-20 H20" stroke="#9a6a42" stroke-width="1.2"/>${load}<circle cx="20" cy="-6" r="7.5" fill="#6a4a32"/><circle cx="20" cy="-6" r="2.4" fill="#c9a46a"/></g>`;
/* 傳說忍具：巨大風魔手裡劍（黑刃＋藍光刃緣） */
const blade=(fill,edge,extra='')=>[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0,-6 Q-12,-20 -2,-40 Q4,-22 8,-6Z" fill="${fill}"/><path d="M0,-8 Q-6,-22 -2,-36" fill="none" stroke="${edge}" stroke-width="1.8"/>${extra}</g>`).join('');
const fuma=()=>`<g stroke="${OL}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><circle r="38" fill="#7ad0ff" opacity=".28" ${NS_}/><g transform="rotate(10)">${blade('#2e2e36','#7ad0ff','<path d="M-2,-38 Q-11,-20 0,-6" fill="none" stroke="#bfe8ff" stroke-width="1" />')}<circle r="10" fill="#1e2030"/><circle r="5" fill="#7ad0ff"/><circle r="2" fill="#fff" ${NS_}/></g></g>`;
H.fuma26=fuma;

/* ================= 4. 物件與干擾物（12 種 × 4 個；使用者 12-03 定案原圖） ================= */
const ART26={"hitai26":"<path d=\"M-20,-3 Q0,-8 20,-3 L20,5 Q0,0 -20,5Z\" fill=\"#3a5a9a\"/><path d=\"M-20,-1 q-4,8 -2,16 l4,-2Z M-20,2 q-1,8 3,14 l3,-3Z\" fill=\"#3a5a9a\"/><rect x=\"-11\" y=\"-8\" width=\"22\" height=\"13\" rx=\"2\" fill=\"#c8ced8\"/><rect x=\"-9\" y=\"-6\" width=\"18\" height=\"2\" fill=\"#eef2f6\" stroke=\"none\"/><g transform=\"translate(0,-1.5) scale(.28) rotate(12)\"><path d=\"M0,-17 L4.5,-4.5 L17,0 L4.5,4.5 L0,17 L-4.5,4.5 L-17,0 L-4.5,-4.5Z\" fill=\"none\" stroke-width=\"5\"/></g><circle cx=\"-9\" cy=\"-6\" r=\".9\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"9\" cy=\"-6\" r=\".9\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"-9\" cy=\"3\" r=\".9\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"9\" cy=\"3\" r=\".9\" fill=\"#2b2420\" stroke=\"none\"/>",
 "ramen26":"<path d=\"M4,-18 L18,-6 M8,-19 L20,-9\" stroke-width=\"2.2\"/><ellipse cx=\"0\" cy=\"-3\" rx=\"19\" ry=\"5\" fill=\"#f0d27a\"/><path d=\"M-12,-4 q3,-3 6,0 q3,-3 6,0 q3,-3 6,0\" fill=\"none\" stroke=\"#d8a84a\" stroke-width=\"1.2\"/><circle cx=\"-8\" cy=\"-5\" r=\"4\" fill=\"#fff\"/><path d=\"M-10,-5 q2,-2 4,0 q-1,2 -3,0\" fill=\"none\" stroke=\"#e06a8a\" stroke-width=\"1\"/><ellipse cx=\"6\" cy=\"-5\" rx=\"4\" ry=\"3\" fill=\"#fff\"/><circle cx=\"6\" cy=\"-5\" r=\"1.8\" fill=\"#f0a830\" stroke=\"none\"/><path d=\"M-19,-3 H19 Q17,14 0,15 Q-17,14 -19,-3Z\" fill=\"#c4473a\"/><path d=\"M-15,4 Q0,7 15,4\" fill=\"none\" stroke=\"#f0d27a\" stroke-width=\"2\"/><rect x=\"-6\" y=\"14\" width=\"12\" height=\"3\" fill=\"#c4473a\"/>",
 "tai26":"<path d=\"M-17,0 Q-12,-12 2,-11 Q12,-10 14,-3 L20,-9 L19,9 L14,3 Q12,10 2,11 Q-12,12 -17,0Z\" fill=\"#d8a050\"/><circle cx=\"-10\" cy=\"-3\" r=\"1.8\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-4,-5 q2,4 0,8 M1,-5 q2,4 0,8 M6,-5 q2,4 0,8\" fill=\"none\" stroke=\"#a87030\" stroke-width=\"1.2\"/><path d=\"M-6,-10 Q4,-9 12,-5\" fill=\"none\" stroke=\"#f0c878\" stroke-width=\"1.6\"/>",
 "cat26":"<path d=\"M-12,18 Q-14,0 -8,-4 H8 Q14,0 12,18Z\" fill=\"#fbfaf4\"/><path d=\"M8,-2 q8,-6 6,-14 q-4,-2 -6,2 Z\" fill=\"#fbfaf4\"/><circle cx=\"0\" cy=\"-10\" r=\"11\" fill=\"#fbfaf4\"/><path d=\"M-10,-15 l-1,-8 l7,4Z M10,-15 l1,-8 l-7,4Z\" fill=\"#fbfaf4\"/><path d=\"M-9,-18 l0,-3 l3,2Z\" fill=\"#e88a9a\" stroke=\"none\"/><path d=\"M-6,-10 q2,-2 4,0 M2,-10 q2,-2 4,0\" fill=\"none\" stroke-width=\"1.3\"/><path d=\"M-2,-6 q2,2 4,0\" fill=\"none\" stroke-width=\"1.1\"/><path d=\"M-9,-2 Q0,2 9,-2\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"2.6\"/><circle cx=\"0\" cy=\"1\" r=\"2.4\" fill=\"#e8c040\"/><ellipse cx=\"0\" cy=\"10\" rx=\"6\" ry=\"4\" fill=\"#e8c040\"/>",
 "key26":"<g transform=\"rotate(-30)\"><circle cx=\"-13\" cy=\"0\" r=\"7\" fill=\"#4a4a52\"/><circle cx=\"-13\" cy=\"0\" r=\"3\" fill=\"#a9cf86\"/><rect x=\"-7\" y=\"-2.2\" width=\"27\" height=\"4.4\" fill=\"#4a4a52\"/><path d=\"M14,2 v6 h3 v-6 M8,2 v5 h3 v-5\" fill=\"#4a4a52\"/><path d=\"M-5,-1 H18\" stroke=\"#7a7a86\" stroke-width=\"1\" stroke=\"none\"/></g>",
 "nomi26":"<g transform=\"rotate(-40)\"><path d=\"M-20,-4 Q-21,0 -20,4 H-4 V-4Z\" fill=\"#7a4a32\"/><circle cx=\"-20\" cy=\"0\" r=\"4.4\" fill=\"#c8ced8\"/><rect x=\"-4\" y=\"-4.4\" width=\"4\" height=\"8.8\" fill=\"#c8a040\"/><path d=\"M0,-3 H14 L20,-3 L20,3 L14,3 H0Z\" fill=\"#9aa0aa\"/><path d=\"M18,-3 V3\" stroke=\"#eef2f6\" stroke-width=\"1.2\"/></g>",
 "sensu26":"<g transform=\"translate(0,-2)\"><path d=\"M0,16 L-19,9 A20,20 0 0 1 19,9Z\" fill=\"#d04a3a\"/><path d=\"M0,16 L-17.1,10.4\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L-14.6,5.4\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L-10.6,1.4\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L-5.6,-1.1\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L0.0,-2.0\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L5.6,-1.1\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L10.6,1.4\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L14.6,5.4\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L17.1,10.4\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><circle cx=\"0\" cy=\"2\" r=\"5\" fill=\"#f0c040\"/><circle cx=\"0\" cy=\"16\" r=\"2\" fill=\"#2e2e36\"/></g>",
 "musubi26":"<g transform=\"rotate(0)\"><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"5.6\"/><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"3.2\"/></g><g transform=\"rotate(72)\"><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"5.6\"/><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#fbf6ea\" stroke-width=\"3.2\"/></g><g transform=\"rotate(144)\"><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"5.6\"/><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"3.2\"/></g><g transform=\"rotate(216)\"><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"5.6\"/><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#fbf6ea\" stroke-width=\"3.2\"/></g><g transform=\"rotate(288)\"><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"5.6\"/><circle cx=\"0\" cy=\"-10\" r=\"6\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"3.2\"/></g><circle r=\"4\" fill=\"#e8c040\"/>",
 "koma26":"<path d=\"M0,-18 V-12\" stroke-width=\"3\"/><path d=\"M-17,-6 Q0,-16 17,-6 Q12,8 0,18 Q-12,8 -17,-6Z\" fill=\"#c89a5a\"/><path d=\"M-16,-4 Q0,-12 16,-4\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"2.4\"/><path d=\"M-13,2 Q0,-4 13,2\" fill=\"none\" stroke=\"#3a6ab8\" stroke-width=\"2.4\"/><path d=\"M-8,9 Q0,6 8,9\" fill=\"none\" stroke=\"#4f8a4a\" stroke-width=\"2\"/><path d=\"M14,-12 q6,4 4,12\" fill=\"none\" stroke=\"#e8dcc0\" stroke-width=\"1.6\"/>",
 "chochin26":"<rect x=\"-8\" y=\"-19\" width=\"16\" height=\"4\" fill=\"#2e2e36\"/><ellipse cx=\"0\" cy=\"0\" rx=\"14\" ry=\"15\" fill=\"#d04a3a\"/><path d=\"M-13,-6 h26 M-14,0 h28 M-13,6 h26\" stroke=\"#a83a2a\" stroke-width=\"1\"/><rect x=\"-8\" y=\"13\" width=\"16\" height=\"4\" fill=\"#2e2e36\"/><ellipse cx=\"-5\" cy=\"-6\" rx=\"3\" ry=\"4\" fill=\"#f08a7a\" stroke=\"none\"/><path d=\"M0,17 V22 M-3,22 h6\" stroke=\"#e8c040\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"1\" r=\"5\" fill=\"#fbf6ea\"/>"};
/* 干擾物（key＝干擾物自己的名字；註解寫它是哪個物件的干擾） */
const DEC26={
 "band26":"<path d=\"M-20,-3 Q0,-8 20,-3 L20,5 Q0,0 -20,5Z\" fill=\"#3a5a9a\"/><path d=\"M-20,-1 q-4,8 -2,16 l4,-2Z\" fill=\"#3a5a9a\"/><rect x=\"-10\" y=\"-8\" width=\"20\" height=\"13\" rx=\"2\" fill=\"#b88454\"/><path d=\"M-7,-4 h14 M-7,0 h10\" stroke=\"#8a5a32\" stroke-width=\"1.2\"/>", /* 護額 → 木牌頭帶 */
 "rice26":"<path d=\"M-16,-3 Q-12,-13 0,-13 Q12,-13 16,-3Z\" fill=\"#fbfaf4\"/><path d=\"M-6,-8 h1 M2,-10 h1 M6,-6 h1\" stroke-width=\"1.2\"/><path d=\"M-19,-3 H19 Q15,12 0,13 Q-15,12 -19,-3Z\" fill=\"#c4473a\"/><path d=\"M-15,4 Q0,7 15,4\" fill=\"none\" stroke=\"#f0d27a\" stroke-width=\"2\"/><rect x=\"-6\" y=\"14\" width=\"12\" height=\"3\" fill=\"#c4473a\"/>", /* 拉麵 → 白飯碗 */
 "dora26":"<ellipse cx=\"0\" cy=\"0\" rx=\"18\" ry=\"11\" fill=\"#c88a40\"/><path d=\"M-17,0 Q0,4 17,0\" fill=\"none\" stroke=\"#5a2a20\" stroke-width=\"2.6\"/><path d=\"M-10,-6 Q0,-9 10,-6\" fill=\"none\" stroke=\"#e0a860\" stroke-width=\"1.6\"/>", /* 鯛魚燒 → 銅鑼燒 */
 "dogf26":"<path d=\"M-12,18 Q-14,0 -8,-4 H8 Q14,0 12,18Z\" fill=\"#fbfaf4\"/><circle cx=\"0\" cy=\"-10\" r=\"11\" fill=\"#fbfaf4\"/><path d=\"M-10,-16 q-6,2 -4,12 q4,-2 6,-8Z M10,-16 q6,2 4,12 q-4,-2 -6,-8Z\" fill=\"#c8a882\"/><circle cx=\"-4\" cy=\"-11\" r=\"1.4\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"4\" cy=\"-11\" r=\"1.4\" fill=\"#2b2420\" stroke=\"none\"/><ellipse cx=\"0\" cy=\"-6\" rx=\"2.4\" ry=\"1.8\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-9,-2 Q0,2 9,-2\" fill=\"none\" stroke=\"#3a6ab8\" stroke-width=\"2.6\"/>", /* 招財貓 → 小白狗擺飾 */
 "hook26":"<g transform=\"rotate(-30)\"><path d=\"M-18,0 H10 Q18,0 18,8 Q18,14 12,14 Q8,14 8,10\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"5.4\"/><path d=\"M-18,0 H10 Q18,0 18,8 Q18,14 12,14 Q8,14 8,10\" fill=\"none\" stroke=\"#4a4a52\" stroke-width=\"3.2\"/><circle cx=\"-18\" cy=\"0\" r=\"3.4\" fill=\"#4a4a52\"/></g>", /* 大門鑰匙 → 鐵鉤 */
 "awl26":"<g transform=\"rotate(-40)\"><rect x=\"-20\" y=\"-3.6\" width=\"18\" height=\"7.2\" rx=\"2\" fill=\"#b07a4a\"/><rect x=\"-3\" y=\"-4\" width=\"3\" height=\"8\" fill=\"#6a6a72\"/><path d=\"M0,-2.4 H16 L20,0 L16,2.4 H0Z\" fill=\"#c8ced8\"/><path d=\"M2,-1 H15\" stroke=\"#eef2f6\" stroke-width=\"1\" stroke=\"none\"/></g>", /* 石匠鑿子 → 短木柄尖鑿 */
 "matsu26":"<g transform=\"translate(0,-2) rotate(20)\"><path d=\"M0,16 L-14,1 A20,20 0 0 1 14,1Z\" fill=\"#fbf6ea\"/><path d=\"M0,16 L-12.7,3.3\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L-8.2,-0.0\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L-2.8,-1.8\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L2.8,-1.8\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L8.2,-0.0\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M0,16 L12.7,3.3\" stroke-width=\".8\" stroke=\"#8a6a4a\"/><path d=\"M-4,4 l4,-8 l4,8Z M-3,0 h6\" fill=\"#4f8a4a\"/><circle cx=\"0\" cy=\"16\" r=\"2\" fill=\"#2e2e36\"/></g>", /* 紅摺扇 → 白底松紋半開扇 */
 "bow26":"<path d=\"M-14,-4 Q-20,-14 -10,-14 Q-2,-14 0,-2 Q2,-14 10,-14 Q20,-14 14,-4 Q8,2 0,-2 Q-8,2 -14,-4Z\" fill=\"none\" stroke=\"#2b2420\" stroke-width=\"6\"/><path d=\"M-14,-4 Q-20,-14 -10,-14 Q-2,-14 0,-2\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"3.4\"/><path d=\"M0,-2 Q2,-14 10,-14 Q20,-14 14,-4 Q8,2 0,-2\" fill=\"none\" stroke=\"#fbf6ea\" stroke-width=\"3.4\"/><path d=\"M0,-2 L-6,18 M0,-2 L6,18\" stroke=\"#2b2420\" stroke-width=\"5\"/><path d=\"M0,-2 L-6,18\" stroke=\"#d04a3a\" stroke-width=\"3\"/><path d=\"M0,-2 L6,18\" stroke=\"#fbf6ea\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"-2\" r=\"3.4\" fill=\"#e8c040\"/>", /* 梅花繩結 → 蝴蝶繩結 */
 "kuri26":"<path d=\"M0,-17 Q10,-14 15,0 Q16,12 0,16 Q-16,12 -15,0 Q-10,-14 0,-17Z\" fill=\"#8a4a2a\"/><path d=\"M-12,8 Q0,14 12,8 L13,4 Q0,10 -13,4Z\" fill=\"#d8b888\" stroke=\"none\"/><path d=\"M-6,-10 Q-10,-2 -9,4\" fill=\"none\" stroke=\"#b06a4a\" stroke-width=\"1.6\"/>", /* 陀螺 → 栗子 */
 "kaki26":"<ellipse cx=\"0\" cy=\"3\" rx=\"15\" ry=\"13\" fill=\"#e8743a\"/><path d=\"M-8,-8 Q0,-14 8,-8 L4,-6 L0,-10 L-4,-6Z\" fill=\"#4f8a4a\"/><path d=\"M0,-10 V-15\" stroke-width=\"2\"/><ellipse cx=\"-6\" cy=\"0\" rx=\"3\" ry=\"4\" fill=\"#f6a870\" stroke=\"none\"/>", /* 小紅燈籠 → 紅柿子 */
 "ya26":"<g transform=\"rotate(-35)\"><path d=\"M-20,-1.4 H6 V1.4 H-20Z\" fill=\"#c8a870\"/><path d=\"M-20,0 l4,-5 h3 l-3,5 l3,5 h-3Z\" fill=\"#e8e0d0\"/><path d=\"M6,-5 L20,0 L6,5 L9,0Z\" fill=\"#6a6a72\"/></g>", /* 苦無 → 箭 */
 "wash26":"<g transform=\"rotate(-12)\"><rect x=\"-17\" y=\"-12\" width=\"34\" height=\"24\" rx=\"2\" fill=\"#c89a5a\"/><path d=\"M-15,-8 H15\" stroke=\"#8a5a3a\" stroke-width=\"2.2\"/><path d=\"M-15,-3 H15\" stroke=\"#8a5a3a\" stroke-width=\"2.2\"/><path d=\"M-15,2 H15\" stroke=\"#8a5a3a\" stroke-width=\"2.2\"/><path d=\"M-15,7 H15\" stroke=\"#8a5a3a\" stroke-width=\"2.2\"/></g>"}; /* 算盤 → 洗衣板 */
/* 老朋友的原圖後備（第 24、25 關還沒載入時） */
const OLDART={kunai24:`<g transform="rotate(-40)"><path d="M0,-20 L5,-6 L2,-2 H-2 L-5,-6Z" fill="#a8aeb8"/><path d="M0,-20 L0,-3" stroke="#e4e8ee" stroke-width="1.2"/><rect x="-2.4" y="-2" width="4.8" height="14" fill="#3a3550"/><path d="M-2.4,1 l4.8,2 M-2.4,5 l4.8,2 M-2.4,9 l4.8,2" stroke="#8a2f2f" stroke-width="1"/><circle cy="15.5" r="3.6" fill="none" stroke-width="2.6"/><circle cy="15.5" r="3.6" fill="none" stroke="#a8aeb8" stroke-width="1.2"/></g>`,
 soro25:"<g transform=\"rotate(-12)\"><rect x=\"-17\" y=\"-11\" width=\"34\" height=\"22\" rx=\"2\" fill=\"#2e2e36\"/><rect x=\"-14\" y=\"-8\" width=\"28\" height=\"16\" fill=\"#e8dcc0\" stroke=\"none\"/><path d=\"M-14,-2 H14\" stroke-width=\"1.4\"/>"+[-9,-3,3,9].map(x=>`<path d="M${x},-8 V8" stroke="#8a7a6a" stroke-width="1"/>`+[-5,2,5].map(y=>`<circle cx="${x}" cy="${y}" r="1.9" fill="#a8322a" stroke-width="1"/>`).join('')).join('')+"</g>"};
for(const k in OLDART)if(!ART[k])ART[k]=OLDART[k];
Object.assign(ART,ART26);
Object.assign(DECOY,DEC26);
const OLD={kunai24:{id:'kunai24',name:'苦無',short:'苦無',r:15,rot:15},soro25:{id:'soro25',name:'算盤',short:'算盤',r:16,rot:10}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const tr='tr26',md='md26',sv='sv26',wN='wN26',wS='wS26',eN='eN26',eS='eS26';
const TYPES=[
 old('kunai24',[tr,eN,md,sv]),old('soro25',[sv,wS,md,tr]),
 {id:'hitai26',name:'護額',short:'護額',r:16,rot:10,regions:[md,tr,eN,sv]},
 {id:'ramen26',name:'拉麵',short:'拉麵',r:16,rot:6,regions:[sv,eS,md,wN]},
 {id:'tai26',name:'鯛魚燒',short:'鯛魚燒',r:15,rot:15,regions:[sv,md,wS,eS]},
 {id:'cat26',name:'瞇眼招財貓',short:'瞇眼招財貓',r:15,rot:6,regions:[sv,eS,tr,wN]},
 {id:'key26',name:'大門鑰匙',short:'鑰匙',r:15,rot:20,regions:[sv,wS,eS,md]},
 {id:'nomi26',name:'石匠鑿子',short:'鑿子',r:15,rot:20,regions:[tr,wN,eN,md]},
 {id:'sensu26',name:'紅摺扇',short:'摺扇',r:15,rot:15,regions:[md,sv,eN,wS]},
 {id:'musubi26',name:'梅花繩結',short:'繩結',r:14,rot:20,regions:[md,tr,wN,sv]},
 {id:'koma26',name:'陀螺',short:'陀螺',r:15,rot:12,regions:[sv,md,wS,eN]},
 {id:'chochin26',name:'小紅燈籠',short:'燈籠',r:15,rot:8,regions:[sv,eS,tr,wN]}];
LEVELS[N].types=TYPES;
/* BORROW：不借（照第 24、25 關） */

/* ================= 5. 地形（地面層） ================= */
const CLIFF={x:1350,y:780,k:1.85};           /* 山壁石像（原點在山腳中央） */
const PLAZA={cx:1350,cy:1400,rx:330,ry:150}; /* 升級典禮廣場（石板） */
const STREET={y0:1830,y1:1960,x0:520,x1:2180}; /* 市集街 */
const WALLY=2290;                              /* 南邊城牆（牆腳） */
const inE=(x,y,P,k=1)=>((x-P.cx)/(P.rx*k))**2+((y-P.cy)/(P.ry*k))**2<1;
const WELL={x:600,y:1880};
WATERFN[N]=()=>false;
const PATHS=[
 [[1350,2300],[1350,1960]],[[1350,1830],[1350,1550]],[[1350,1250],[1350,1100],[1350,900]],
 [[1020,1420],[860,1440],[720,1500],[600,1560]],[[1680,1420],[1840,1440],[1980,1480],[2120,1520]],
 [[900,1100],[760,1000],[620,940]],[[1800,1100],[1940,1000],[2100,940]]];
/* 山壁石像（使用者 12-03 定案：鋸齒岩峰 B＋立體＋表情 B 沉穩閉目） */
const RK='#8f897e',RL='#b2ac9f',RH='#c8c2b4',RD='#6e685e',RS='#5a554c';
function eyes(y,dx){return `<path d="M${-dx-6},${y-8} L${-dx+6},${y-5} M${dx+6},${y-8} L${dx-6},${y-5}" stroke-width="3.6"/><path d="M${-dx-6},${y} L${-dx+6},${y+1} M${dx+6},${y} L${dx-6},${y+1}" stroke-width="2.6"/><path d="M${-dx-5},${y+3} q5,2 10,0 M${dx+5},${y+3} q-5,2 -10,0" fill="none" stroke="${RD}" stroke-width="1.4"/>`}
function head(kind){let g='';
 const face=(path)=>`<path d="${path}" fill="${RS}" transform="translate(5,6)" ${NS_}/><path d="${path}" fill="${RL}"/><path d="${path}" fill="${RD}" opacity=".45" ${NS_} clip-path="url(#rh26)"/>`;
 if(kind=='elder'){const P_='M-22,-6 Q-24,-34 0,-36 Q24,-34 22,-6 Q22,8 18,14 Q10,38 0,40 Q-10,38 -18,14 Q-22,8 -22,-6Z';
  g+=face(P_)+`<path d="M-18,14 Q-10,40 0,40 Q10,40 18,14 Q10,20 0,16 Q-10,20 -18,14Z" fill="${RH}"/><path d="M-8,22 v12 M0,20 v16 M8,22 v12" stroke="${RD}" stroke-width="1.4"/><path d="M-12,10 Q0,4 12,10" fill="${RH}"/>`+eyes(-6,9)+`<path d="M0,-4 L-3,8 H3Z" fill="${RL}" stroke-width="1.6"/><path d="M-17,0 q2,8 -1,14 M17,0 q-2,8 1,14" fill="none" stroke="${RD}" stroke-width="1.6"/><path d="M-12,-26 Q0,-32 12,-26" fill="none" stroke="${RD}" stroke-width="1.6"/><path d="M-20,-14 Q-21,-30 -6,-33" fill="none" stroke="${RH}" stroke-width="2.4"/>`}
 if(kind=='smith'){const P_='M-20,-4 Q-22,-30 0,-32 Q22,-30 20,-4 Q20,18 0,26 Q-20,18 -20,-4Z';
  g+=`<ellipse cx="5" cy="-30" rx="12" ry="9" fill="${RS}" ${NS_}/><ellipse cx="0" cy="-36" rx="12" ry="9" fill="${RK}"/><path d="M-8,-40 h16" stroke="${RD}" stroke-width="2"/>`+face(P_)+`<path d="M-20,-14 Q-16,-30 0,-31 Q16,-30 20,-14 Q10,-24 0,-22 Q-10,-24 -20,-14Z" fill="${RK}"/>`+eyes(-4,8)+`<path d="M0,-2 L-2.6,8 H2.6Z" fill="${RL}" stroke-width="1.5"/><path d="M-6,14 H6" stroke-width="2.6"/><path d="M-13,6 q-2,6 2,12 M13,6 q2,6 -2,12" fill="none" stroke="${RD}" stroke-width="1.4"/><path d="M-17,-6 Q-18,-16 -12,-20" fill="none" stroke="${RH}" stroke-width="2.4"/><path d="M10,-14 l6,10" stroke="${RD}" stroke-width="1.6"/>`}
 if(kind=='master'){const P_='M-20,-4 Q-22,-28 0,-30 Q22,-28 20,-4 Q20,20 0,26 Q-20,20 -20,-4Z';
  g+=face(P_)+`<path d="M-20,0 H20 V16 Q0,30 -20,16Z" fill="${RK}"/><path d="M-20,0 H20" stroke="${RD}" stroke-width="1.4"/><path d="M-12,8 l6,4 M2,8 l6,4" stroke="${RD}" stroke-width="1.2"/>`+eyes(-8,8)+`<path d="M-38,-16 Q0,-26 38,-16" fill="${RS}" transform="translate(4,5)" ${NS_}/><path d="M-38,-16 Q0,-52 38,-16 Q0,-26 -38,-16Z" fill="${RK}"/><path d="M-30,-20 Q-10,-42 0,-46" fill="none" stroke="${RH}" stroke-width="2.4"/><path d="M0,-46 V-22 M-18,-38 L-24,-18 M18,-38 L24,-18" stroke="${RD}" stroke-width="1.4"/><path d="M0,-38 L20,-18 Q10,-22 0,-22Z" fill="${RD}" opacity=".35" ${NS_}/>`}
 return g}
const HD=(x,y,k,kind)=>`<g transform="translate(${x},${y}) scale(${k})">${head(kind)}</g>`;
const cliffArt=()=>`<defs><clipPath id="rh26"><rect x="4" y="-60" width="40" height="100"/></clipPath></defs>`+
 `<path d="M-320,0 L-310,-260 L-250,-380 L-200,-330 L-150,-420 L-70,-340 L0,-450 L80,-350 L150,-430 L210,-330 L260,-390 L316,-250 L320,0Z" fill="${RK}"/>`+
 `<path d="M-250,-380 L-232,-300 L-310,-260Z M0,-450 L-14,-350 L-70,-340Z M150,-430 L138,-330 L80,-350Z" fill="${RH}" opacity=".7" ${NS_}/>`+
 `<path d="M-250,-380 L-200,-330 L-232,-300Z M0,-450 L80,-350 L-14,-350Z M150,-430 L210,-330 L138,-330Z M260,-390 L316,-250 L250,-300Z" fill="${RD}" opacity=".55" ${NS_}/>`+
 `<path d="M240,-300 L316,-250 L320,0 L250,0Z" fill="${RD}" opacity=".35" ${NS_}/><path d="M-310,-120 L-250,-110 M-300,-200 l40,10 M200,-150 l60,-10 M-60,-60 l40,6 M60,-80 l50,4" stroke="${RD}" stroke-width="2.4"/>`+
 [-170,0,170].map((x,i)=>`<ellipse cx="${x+6}" cy="${-200-(i==1?10:0)}" rx="${i==1?86:78}" ry="${i==1?120:110}" fill="${RS}" opacity=".35" ${NS_}/>`).join('')+
 HD(-170,-200,2.7,'elder')+HD(0,-212,2.95,'smith')+HD(170,-200,2.7,'master');
H.CLIFF26=cliffArt;
function ground(){let s='';const S=H.SCENES[N],GX=S.x0-520,GW=S.x1-S.x0+1040;
 s+=`<defs><linearGradient id="sky26" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5aa4e4"/><stop offset=".6" stop-color="#9ccef0"/><stop offset="1" stop-color="#e8f2e8"/></linearGradient></defs>`;
 s+=`<style>.nb26{animation:nb26 2.4s ease-in-out infinite;transform-origin:0 0}@keyframes nb26{0%,100%{transform:skewY(0)}50%{transform:skewY(4deg) scaleX(.95)}}.sw26{animation:sw26 2.6s ease-in-out infinite;transform-origin:0 0}@keyframes sw26{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}.hm26{animation:hm26 .7s ease-in-out infinite;transform-origin:0 0}@keyframes hm26{0%,100%{transform:rotate(-30deg)}55%{transform:rotate(18deg)}}.st26{animation:st26 1.8s ease-in-out infinite}@keyframes st26{0%,100%{opacity:.2}50%{opacity:.7}}</style>`;
 s+=`<rect x="${GX}" y="-1400" width="${GW}" height="1000" fill="#5aa4e4" ${NS_}/><rect x="${GX}" y="-400" width="${GW}" height="1000" fill="url(#sky26)" ${NS_}/>`;
 /* 中午的太陽（高高在上）＋白雲 */
 s+=glow(560,90,130,.4,'#fffbe0')+`<circle cx="560" cy="90" r="44" fill="#fff6c8" ${NS_}/>`;
 const cloud=(x,y,k)=>`<g transform="translate(${x},${y}) scale(${k})" fill="#fff" ${NS_} opacity=".92"><ellipse cx="0" cy="0" rx="90" ry="16"/><ellipse cx="-30" cy="-10" rx="40" ry="18"/><ellipse cx="34" cy="-8" rx="46" ry="16"/></g>`;
 [[860,170,1.1],[2080,120,1.2],[300,200,1],[2500,220,1],[1600,60,.8]].forEach(([x,y,k])=>s+=cloud(x,y,k));
 /* 兩側：遠山＋低一點的岩山（中間的大岩壁石像擋在前面） */
 const mtn=(x,y,w,hh,col)=>`<path d="M${x-w},${y} Q${f(x-w*.45)},${f(y-hh*.55)} ${f(x-w*.12)},${f(y-hh*.95)} Q${x},${y-hh-6} ${f(x+w*.14)},${f(y-hh*.92)} Q${f(x+w*.5)},${f(y-hh*.5)} ${x+w},${y}Z" fill="${col}"/>`;
 [[200,520,320,260],[2500,520,320,250],[-180,520,300,200],[2860,520,300,200]].forEach(([x,y,w,hh])=>s+=`<g opacity=".7">${mtn(x,y,w,hh,'#8ab0c8')}</g>`);
 const ridge=(x0,x1,base,top)=>{let p=`M${x0},${base}`;const n=7;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;p+=` L${f(x)},${f(top+((i*37)%5)*22+(i%2?50:0))}`}return `<path d="${p} L${x1},${base}Z" fill="${RK}"/><path d="${p} L${x1},${base}Z" fill="${RD}" opacity=".18" ${NS_}/>`};
 s+=ridge(GX,840,760,380)+ridge(1860,GX+GW,760,390);
 for(let i=0;i<30;i++){const x=pk([sr(GX,820),sr(1880,GX+GW)]),y=sr(620,740);s+=`<path d="M${f(x)},${f(y-26)} l9,16 h-4 l7,12 h-24 l7,-12 h-4Z" fill="${pk(['#4f7a4a','#5a8a50'])}" stroke-width="1.4"/>`}
 /* 地面（中午的草地） */
 s+=`<path d="M${GX},740 Q900,724 1350,734 Q1800,722 ${GX+GW},736 V${S.y1+600} H${GX}Z" fill="${GR}"/>`;
 for(let i=0;i<110;i++){const x=sr(GX,GX+GW),y=sr(780,S.y1+300);s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sr(40,120))}" ry="${f(sr(10,24))}" fill="${pk([GR2,'#b4d088','#9cc070'])}" ${NS_} opacity=".75"/>`}
 /* 北：山壁石像（岩壁頂端沒有草） */
 s+=`<g transform="translate(${CLIFF.x},${CLIFF.y}) scale(${CLIFF.k})" stroke-width="${f(2/CLIFF.k)}">${cliffArt()}</g>`;
 /* 山腳的碎石坡 */
 s+=`<path d="M${CLIFF.x-600},${CLIFF.y+2} Q${CLIFF.x},${CLIFF.y+60} ${CLIFF.x+600},${CLIFF.y+2} L${CLIFF.x+590},${CLIFF.y-14} Q${CLIFF.x},${CLIFF.y+20} ${CLIFF.x-590},${CLIFF.y-14}Z" fill="#b8b2a4"/>`;
 for(let i=0;i<40;i++){const x=sr(CLIFF.x-560,CLIFF.x+560),y=sr(CLIFF.y-6,CLIFF.y+30);s+=`<path d="M${f(x)},${f(y)} l6,-6 l7,3 l-2,5Z" fill="${pk([RL,RH,RK])}" stroke-width="1.2"/>`}
 /* 小路（踩實的泥土，不畫框線） */
 PATHS.forEach((pts,k)=>{const dd='M'+chaikin(pts,3).map(p=>p.map(f).join(',')).join(' L');s+=`<path d="${dd}" fill="none" stroke="${DIRT2}" stroke-width="${k<3?74:50}" stroke-linecap="round" stroke-linejoin="round" opacity=".75" ${NS_}/><path d="${dd}" fill="none" stroke="${DIRT}" stroke-width="${k<3?62:40}" stroke-linecap="round" stroke-linejoin="round" ${NS_}/>`});
 /* 市集街（寬寬的泥土路，東西向；兩端畫到場外） */
 s+=`<path d="M${GX},${STREET.y0+6} Q1350,${STREET.y0-10} ${GX+GW},${STREET.y0+6} V${STREET.y1} Q1350,${STREET.y1+14} ${GX},${STREET.y1}Z" fill="${DIRT2}" ${NS_} opacity=".8"/><path d="M${GX},${STREET.y0+14} Q1350,${STREET.y0} ${GX+GW},${STREET.y0+14} V${STREET.y1-8} Q1350,${STREET.y1+4} ${GX},${STREET.y1-8}Z" fill="${DIRT}" ${NS_}/>`;
 for(let i=0;i<60;i++){const x=sr(GX,GX+GW),y=sr(STREET.y0+20,STREET.y1-16);s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sr(8,22))}" ry="${f(sr(2,5))}" fill="#c8b082" opacity=".5" ${NS_}/>`}
 /* 升級典禮廣場：石板 */
 s+=`<ellipse cx="${PLAZA.cx}" cy="${PLAZA.cy}" rx="${PLAZA.rx+10}" ry="${PLAZA.ry+8}" fill="#bfb6a0" ${NS_}/><ellipse cx="${PLAZA.cx}" cy="${PLAZA.cy}" rx="${PLAZA.rx}" ry="${PLAZA.ry}" fill="${STONE}"/>`;
 for(let i=-5;i<=5;i++)s+=`<path d="M${PLAZA.cx+i*58},${f(PLAZA.cy-PLAZA.ry*Math.sqrt(Math.max(0,1-(i*58/PLAZA.rx)**2)))} V${f(PLAZA.cy+PLAZA.ry*Math.sqrt(Math.max(0,1-(i*58/PLAZA.rx)**2)))}" stroke="#bfb6a0" stroke-width="1.2"/>`;
 for(let j=-2;j<=2;j++){const y=PLAZA.cy+j*52,w=PLAZA.rx*Math.sqrt(Math.max(0,1-(j*52/PLAZA.ry)**2));s+=`<path d="M${f(PLAZA.cx-w)},${y} H${f(PLAZA.cx+w)}" stroke="#bfb6a0" stroke-width="1.2"/>`}
 /* 南：城牆（白牆＋石基＋瓦頂；兩端畫到場外，中間留給大門） */
 /* 使用者 12-03 選 1B：石基（錯縫石塊）＋白牆＋木腰板＋屋簷陰影＋兩坡厚瓦頂（屋脊、瓦當） */
 const wallSeg=(a,b)=>{const W0=WALLY;let g=`<rect x="${a}" y="${W0-30}" width="${b-a}" height="36" fill="#a8a294"/>`;
  for(let r=0;r<2;r++){const yy=W0-30+r*18;g+=`<path d="M${a},${yy} H${b}" stroke="#8a8478" stroke-width="1.4"/>`;for(let x=a+(r?20:44);x<b;x+=48)g+=`<path d="M${x},${yy} v18" stroke="#8a8478" stroke-width="1.4"/><path d="M${x+4},${yy+3} h30" stroke="#c4beb0" stroke-width="2" opacity=".8"/>`}
  g+=`<rect x="${a}" y="${W0-104}" width="${b-a}" height="74" fill="${PLAST}"/><rect x="${a}" y="${W0-58}" width="${b-a}" height="28" fill="#6a4a32"/>`;
  for(let x=a+8;x<b;x+=10)g+=`<path d="M${x},${W0-58} v28" stroke="#4f3624" stroke-width="1"/>`;
  g+=`<rect x="${a}" y="${W0-104}" width="${b-a}" height="12" fill="#000" opacity=".16" ${NS_}/>`;
  for(let x=a+60;x<b-20;x+=140)g+=`<rect x="${x}" y="${W0-86}" width="22" height="14" fill="#3a2e26" stroke-width="1.4"/>`;
  const y=W0-112,dep=34;g+=`<path d="M${a-8},${y} L${a+4},${y-dep} H${b-4} L${b+8},${y}Z" fill="${TILE}"/>`;
  for(let x=a;x<b;x+=12)g+=`<path d="M${x},${y-2} V${y-dep+2}" stroke="#3f4a5e" stroke-width="1.2"/>`;
  g+=`<path d="M${a-10},${y} H${b+10}" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M${a-10},${y} H${b+10}" stroke="#6a7488" stroke-width="4" stroke-linecap="round"/>`;
  for(let x=a-4;x<b+8;x+=12)g+=`<circle cx="${x}" cy="${y+1}" r="2.6" fill="#6a7488" stroke-width="1.2"/>`;
  g+=`<path d="M${a+4},${y-dep} H${b-4}" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M${a+4},${y-dep} H${b-4}" stroke="#7a8498" stroke-width="5.5" stroke-linecap="round"/>`;
  return g};
 s+=wallSeg(GX,1240)+wallSeg(1460,GX+GW);
 /* 牆外（南邊）：出村的路 */
 s+=`<rect x="${GX}" y="${WALLY+6}" width="${GW}" height="300" fill="#b4d088" ${NS_}/><path d="M1290,${WALLY+6} L1250,${S.y1+300} H1450 L1410,${WALLY+6}Z" fill="${DIRT}" ${NS_}/>`;
 /* 水井 */
 s+=`<ellipse cx="${WELL.x}" cy="${WELL.y}" rx="34" ry="14" fill="#a8a294"/><ellipse cx="${WELL.x}" cy="${WELL.y-2}" rx="22" ry="8" fill="#3a5a6a"/>`;
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round">${s}</g>`}

/* ================= 6. 佈景美術 ================= */
function pine26(k=1){return `<g transform="scale(${f(k)})">`+sh(34,.16)+`<rect x="-6" y="-54" width="12" height="54" fill="#8a5a3a"/>`+
 [[0,-40,46,30],[0,-66,38,28],[0,-90,28,26]].map(([x,y,w,h])=>`<path d="M${x-w},${y} Q${x-w*.3},${y-h*.5} ${x},${y-h} Q${x+w*.3},${y-h*.5} ${x+w},${y} Q${x},${y-8} ${x-w},${y}Z" fill="#4f8a4a"/>`).join('')+
 `<path d="M-24,-46 q10,-6 18,-2 M6,-72 q10,-4 16,0" fill="none" stroke="#6aa860" stroke-width="2"/></g>`}
function bamboo26(k=1){let s=`<g transform="scale(${f(k)})">`+sh(20,.14);
 [[-10,-96,0],[0,-110,1],[10,-90,2]].forEach(([x,h,i])=>{const c=['#7aaa4a','#8aba52','#6f9e44'][i];s+=`<rect x="${x-3}" y="${h}" width="6" height="${-h}" fill="${c}" stroke-width="1.4"/>`;for(let y=h+22;y<-4;y+=24)s+=`<path d="M${x-3},${y} h6" stroke-width="1.2"/>`});
 s+=`<path d="M-2,-104 Q-20,-110 -28,-98 Q-18,-100 -4,-96Z M4,-98 Q22,-106 30,-94 Q18,-94 6,-90Z M-12,-80 Q-28,-82 -32,-70 Q-22,-74 -12,-74Z M12,-74 Q28,-76 30,-64 Q22,-68 12,-68Z" fill="#9ac85a" stroke-width="1.2"/>`;
 return s+`</g>`}
function rock26(k=1){return `<g transform="scale(${f(k)})">`+sh(30,.16)+`<path d="M-30,0 L-26,-18 L-12,-30 L6,-34 L22,-24 L30,-8 L28,0Z" fill="#a8a294"/><path d="M6,-34 L22,-24 L30,-8 L28,0 H10 L14,-18Z" fill="#908a7e" ${NS_}/><path d="M-12,-30 L-4,-16 L14,-18" fill="none" stroke="#7a7468" stroke-width="1.4"/></g>`}
/* 切好的石塊（石匠的材料）：兩三塊疊在一起 */
const block26=()=>sh(34)+`<path d="M-34,0 V-24 L-26,-30 H10 V-6 L2,0Z" fill="#bcb6a8"/><path d="M10,-30 L18,-24 V0 H2 L10,-6Z" fill="#a8a294"/><path d="M-26,-30 L-18,-36 H18 L10,-30Z" fill="#d0cabc"/>`+
 `<path d="M4,-36 V-56 L10,-60 H30 V-42 L24,-36Z" fill="#bcb6a8"/><path d="M30,-60 L34,-56 V-38 L30,-42Z" fill="#a8a294"/><path d="M10,-60 L14,-64 H34 L30,-60Z" fill="#d0cabc"/><path d="M-18,-14 l10,-2 M-6,-22 l8,4" stroke="#8a8478" stroke-width="1.2"/>`;
const lantern26=()=>sh(12)+`<rect x="-5" y="-6" width="10" height="6" fill="#a8a294"/><rect x="-3" y="-26" width="6" height="20" fill="#a8a294"/><path d="M-12,-26 H12 L8,-36 H-8Z" fill="#a8a294"/><rect x="-8" y="-46" width="16" height="10" fill="#bcb6a8"/><rect x="-4" y="-44" width="8" height="6" fill="#efe6c8" stroke-width="1"/><path d="M-14,-46 L0,-58 L14,-46Z" fill="#a8a294"/>`;
const barrel26=()=>sh(20)+`<path d="M-16,0 Q-19,-20 -16,-40 H16 Q19,-20 16,0Z" fill="#b88454"/><path d="M-18,-10 H18 M-18,-30 H18" stroke="#5a5a62" stroke-width="2.4"/><ellipse cx="0" cy="-40" rx="16" ry="4" fill="#d9b080"/>`;
/* 柿子樹（樹上掛著柿子——干擾的樣子） */
const kakiTree26=()=>{let s=sh(50,.16)+`<path d="M-7,0 Q-9,-40 -4,-70 M7,0 Q6,-40 4,-66" stroke="${OL}" stroke-width="2" fill="#7a5a3a"/><path d="M-7,0 Q-9,-40 -4,-70 L4,-66 Q6,-40 7,0Z" fill="#7a5a3a"/><path d="M-2,-56 L-30,-80 M2,-60 L30,-86" stroke="#7a5a3a" stroke-width="6"/>`;
 s+=`<path d="M-62,-80 Q-66,-124 -24,-134 Q0,-160 30,-140 Q68,-130 62,-86 Q56,-62 20,-70 Q0,-58 -24,-68 Q-56,-60 -62,-80Z" fill="#6a9a4a"/><path d="M-40,-110 q16,-10 30,-4 M10,-124 q20,-4 30,10" fill="none" stroke="#8ab868" stroke-width="2"/>`;
 [[-40,-92],[-18,-118],[14,-100],[38,-118],[44,-90],[-6,-80],[22,-78]].forEach(([x,y])=>s+=`<g transform="translate(${x},${y}) scale(.42)">${DEC26.kaki26}</g>`);
 return s};
/* 民家（茅草屋頂＋白牆木柱；門口掛白色門簾） */
function house26(v=0){const w=150,h=86;let s=sh(90,.16)+`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${PLAST}"/>`;
 [-w/2,-w/4,0,w/4,w/2].forEach(x=>s+=`<path d="M${x},${-h} V0" stroke="${DKW}" stroke-width="4"/>`);
 s+=`<rect x="-24" y="-60" width="48" height="60" fill="#5a3e2a"/><path d="M-26,-60 H26 V-40 H-26Z" fill="${v?'#3a5a8a':'#fbf6ea'}" stroke-width="1.4"/><path d="M-9,-60 V-40 M9,-60 V-40" stroke-width="1.2"/>`;
 s+=`<rect x="${-w/2+12}" y="${-h+16}" width="28" height="24" fill="#e8dcc0" stroke-width="1.4"/><rect x="${w/2-40}" y="${-h+16}" width="28" height="24" fill="#e8dcc0" stroke-width="1.4"/>`;
 s+=`<path d="M${-w/2-18},${-h+6} Q${-w/2+10},${-h-60} 0,${-h-76} Q${w/2-10},${-h-60} ${w/2+18},${-h+6} Q0,${-h-4} ${-w/2-18},${-h+6}Z" fill="${THATCH}"/><path d="M${-w/2},${-h-14} Q0,${-h-30} ${w/2},${-h-14} M${-w/2+20},${-h-40} Q0,${-h-54} ${w/2-20},${-h-40}" fill="none" stroke="${THATCH2}" stroke-width="1.6"/><path d="M-30,${-h-70} H30" stroke="${DKW}" stroke-width="6"/>`;
 return s}
/* 鍛冶屋（刀匠婆婆的工房：瓦屋頂、爐火、鐵砧、牆上掛著刀具剪影） */
function smith26(){let s=sh(120,.16);
 s+=`<rect x="-110" y="-120" width="220" height="120" fill="#c8b8a0"/>`+[-110,-55,0,55,110].map(x=>`<path d="M${x},-120 V0" stroke="${DKW}" stroke-width="5"/>`).join('');
 s+=`<rect x="-90" y="-96" width="120" height="96" fill="#3a2e26"/>`+glow(-40,-34,46,.5,'#ffb060')+`<path d="M-66,0 V-40 Q-40,-54 -14,-40 V0Z" fill="#8a7a6a"/><path d="M-50,-40 Q-44,-66 -40,-46 Q-36,-62 -30,-40Z" fill="#f08a3a"/><path d="M-46,-40 Q-42,-54 -40,-44 Q-38,-52 -34,-40Z" fill="#ffd060" ${NS_}/>`;
 s+=`<path d="M-4,-30 H22 L18,-22 H2Z" fill="#4a4a52"/><rect x="4" y="-22" width="12" height="22" fill="#4a4a52"/>`;
 s+=[[-80,-80],[-64,-84],[-48,-80]].map(([x,y])=>`<path d="M${x},${y} v-6 M${x-4},${y} h8" stroke="#9aa0aa" stroke-width="2"/>`).join('');
 s+=`<rect x="44" y="-100" width="52" height="40" fill="#e8dcc0" stroke-width="1.4"/><path d="M70,-100 V-60" stroke-width="1.2"/>`;
 s+=`<path d="M-130,-110 L-110,-156 H110 L130,-110 Q0,-120 -130,-110Z" fill="${TILE}"/>`;for(let x=-122;x<126;x+=16)s+=`<path d="M${x},-112 L${f(x*.88)},-154" stroke="#3f4a5e" stroke-width="1.2"/>`;
 s+=`<rect x="60" y="-196" width="22" height="50" fill="#8a8478"/><g class="st26"><circle cx="72" cy="-212" r="12" fill="#e8e4dc" ${NS_}/><circle cx="82" cy="-232" r="9" fill="#e8e4dc" ${NS_}/></g>`;
 /* 門口的布簾（深藍，畫一把錘子剪影；不寫字） */
 s+=`<path d="M-96,-96 H36 V-74 H-96Z" fill="#2f3f6a" stroke-width="1.4"/><path d="M-52,-96 V-74 M-8,-96 V-74" stroke-width="1.2"/><g transform="translate(-30,-85) scale(.55)">${hammer.replace('#8a5a32','#fbf6ea').replace('#4a4a52','#fbf6ea')}</g>`;
 return s}
/* 鷹架（竹子綁成的格子架，靠在山壁石像腳下；上面有石匠在修整） */
function scaf26(){let s=sh(80,.14);const pole=(x,y0,y1)=>`<path d="M${x},${y0} V${y1}" stroke="${OL}" stroke-width="6"/><path d="M${x},${y0} V${y1}" stroke="#a8c070" stroke-width="3.4"/>`;
 [-60,-20,20,60].forEach(x=>s+=pole(x,0,-270));
 [-60,-130,-200].forEach(y=>{s+=`<rect x="-70" y="${y-4}" width="140" height="8" rx="1" fill="${WOOD2}"/>`;s+=`<path d="M-60,${y} L-20,${y+60} M20,${y} L60,${y+60}" stroke="#c9a46a" stroke-width="2"/>`});
 s+=T(-30,-130,1,act(0,0,1,{view:'back',pose:'up',...masonO,hat:H26.brown,mood:2},'nod'))+T(26,-200,1,act(0,0,-1,{view:'bq',pose:'up2',...vil({shirt:'#8a8478',hat:H26.brown})},'nod'));
 s+=`<path d="M-20,-2 L-28,-60" stroke="#c9a46a" stroke-width="1.6"/>`;
 return s}
/* 石匠工房：石匠師傅拿槌子敲尖鑿（尖鑿是干擾的樣子）、徒弟扛石頭 */
const mason26=()=>{let s=sh(110,.14);
 s+=`<path d="M-100,0 V-60 L-90,-66 H-40 V-6 L-50,0Z" fill="#bcb6a8"/><path d="M-90,-66 L-80,-72 H-30 L-40,-66Z" fill="#d0cabc"/><path d="M-40,-66 L-30,-72 V-12 L-40,-6Z" fill="#a8a294"/>`;
 s+=`<path d="M-84,-50 l10,4 l-4,10 M-64,-56 l8,8" stroke="#8a8478" stroke-width="1.6"/>`;
 s+=holdP(-12,0,-1,'side','reach',masonO,`<g class="hm26">${hammer}</g>`,{mood:2},0,-6)+`<g transform="translate(-30,-30) scale(.45)">${DEC26.awl26}</g>`;
 s+=P(60,0,1,'side','hold',vil({shirt:'#8a8478',hat:H26.brown,top:'long',bottom:'pants',pants:'#5a5550'}),{mood:1,extra:`<g transform="translate(14,-26) rotate(10)"><path d="M-10,0 V-14 H10 V0Z" fill="#bcb6a8" stroke-width="1.4"/></g>`},'step');
 return s};
/* 路邊小祠（石頭小屋頂＋紅前掛的石像） */
const hokora26=()=>sh(30)+`<rect x="-26" y="-10" width="52" height="10" fill="#a8a294"/><rect x="-20" y="-50" width="40" height="40" fill="#bcb6a8"/><rect x="-12" y="-42" width="24" height="32" fill="#5a4a3a"/><circle cx="0" cy="-30" r="7" fill="#c8c2b4"/><path d="M-7,-24 H7 L5,-16 H-5Z" fill="#c4473a" stroke-width="1"/><path d="M-30,-48 L0,-66 L30,-48Z" fill="#8a8478"/>`;
/* 升級典禮的舞台（木台＋紅白幕；村長拿著蓋了布的托盤，台下的小忍者跪坐） */
const stage26=()=>{let s=sh(170,.14);
 s+=`<rect x="-160" y="-60" width="320" height="60" fill="${WOOD2}"/>`+[...Array(16)].map((_,i)=>`<path d="M${-160+i*20},-60 v60" stroke="${i%2?'#c4473a':'#fbf6ea'}" stroke-width="20" opacity=".95"/>`).join('')+`<rect x="-160" y="-60" width="320" height="60" fill="none"/>`;
 s+=`<rect x="-164" y="-68" width="328" height="10" rx="2" fill="${WOOD}"/>`;
 s+=`<path d="M-150,-66 V-190 M150,-66 V-190" stroke="${OL}" stroke-width="8"/><path d="M-150,-66 V-190 M150,-66 V-190" stroke="${WOOD}" stroke-width="5"/><path d="M-168,-186 Q0,-206 168,-186 L160,-176 Q0,-194 -160,-176Z" fill="${TILE}"/>`;
 s+=`<path d="M-140,-176 Q-70,-150 0,-170 Q70,-150 140,-176" fill="none" stroke="#c4473a" stroke-width="5"/><circle cx="0" cy="-172" r="12" fill="#c4473a"/><g transform="translate(0,-172) scale(.4)"><path d="M0,-17 L4.5,-4.5 L17,0 L4.5,4.5 L0,17 L-4.5,4.5 L-17,0 L-4.5,-4.5Z" fill="#fbf6ea"/></g>`;
 const tray=`<g><rect x="-12" y="-4" width="24" height="6" rx="1" fill="#8a2f2f"/><path d="M-10,-4 Q0,-12 10,-4Z" fill="#5a3a7a"/></g>`;
 s+=holdP(-14,-68,1,'fq','hold',chiefO,tray,{mood:2},0,-2)+P(40,-68,-1,'fq','hold',ninja({k:'F',c:'#353b5c'}),{mood:2,legs:'sit'},'nod');
 return s};
const grads26=()=>sh(130)+[-100,-50,0,50,100].map((x,i)=>P(x,i%2*3,i<2?1:-1,'back','stand',ninK({i:i%4}),{legs:'sit'},i===2?'nod':undefined)).join('');
/* 太鼓（大鼓＋鼓手） */
const taiko26=()=>sh(50)+`<path d="M-22,0 L-30,-16 M22,0 L30,-16" stroke="${DKW}" stroke-width="4"/><ellipse cx="0" cy="-40" rx="26" ry="30" fill="#8a2f2f"/><ellipse cx="-14" cy="-40" rx="10" ry="26" fill="#f4e6c8"/><path d="M-6,-68 V-12 M6,-68 V-12" stroke="#c9a46a" stroke-width="1.4"/>`+
 holdP(30,4,-1,'side','up',ninja({k:'H',c:'#3a3f52'}),`<g class="hm26"><path d="M0,8 V-14" stroke="${OL}" stroke-width="4"/><path d="M0,8 V-14" stroke="#c9a46a" stroke-width="2.2"/></g>`,{mood:2},0,-2);
/* 觀禮的村民（拍手、揮手） */
const crowd26=()=>sh(90)+P(-60,0,1,'bq','up2',vil({hat:-1,hs:2,hair:'#3a2a22'}),{mood:2},'cheer')+P(-20,4,1,'back','up',vil({hat:HT.kasa}),{},'cheer')+P(20,0,-1,'bq','stand',ninja(),{})+P(60,4,-1,'back','up2',vil({hat:-1,hair:'#5a4030',hs:3}),{},'cheer');
/* 幟旗（紅底白手裡劍，會飄） */
const nobori26=()=>sh(10)+`<path d="M0,0 V-120" stroke="${OL}" stroke-width="4"/><path d="M0,0 V-120" stroke="${WOOD}" stroke-width="2.4"/><path d="M0,-118 H24" stroke-width="2"/><g transform="translate(2,-116)"><g class="nb26"><rect x="0" y="0" width="22" height="70" fill="#c4473a"/><g transform="translate(11,22) scale(.34)"><path d="M0,-17 L4.5,-4.5 L17,0 L4.5,4.5 L0,17 L-4.5,4.5 L-17,0 L-4.5,-4.5Z" fill="#fbf6ea"/></g></g></g>`;
/* 屋台的共用骨架（布棚＋木台） */
const yatai=(w,col,col2,body)=>{let s=sh(w*.6,.14)+`<path d="M${-w/2+6},0 V-74 M${w/2-6},0 V-74" stroke="${OL}" stroke-width="6"/><path d="M${-w/2+6},0 V-74 M${w/2-6},0 V-74" stroke="${WOOD}" stroke-width="3.4"/>`;
 s+=`<rect x="${-w/2}" y="-38" width="${w}" height="38" fill="${WOOD2}"/><path d="M${-w/2},-38 H${w/2}" stroke-width="2"/>`+body;
 s+=`<path d="M${-w/2-8},-74 L${-w/2},-96 H${w/2} L${w/2+8},-74Z" fill="${col}"/>`;const n=Math.round(w/24);for(let i=0;i<n;i++){const x0=-w/2-8+i*(w+16)/n,x1=x0+(w+16)/n;s+=`<path d="M${f(x0)},-74 Q${f((x0+x1)/2)},-62 ${f(x1)},-74Z" fill="${i%2?col:col2}"/>`}
 return s};
/* 拉麵屋台（白色大燈籠、門簾；客人背對我們坐著——碗看不到） */
const ramenS26=()=>yatai(150,'#c4473a','#fbf6ea',`<path d="M-60,-74 V-50 M60,-74 V-50" stroke-width="1"/><g transform="translate(-50,-44)"><rect x="-10" y="-14" width="20" height="26" rx="8" fill="#fbf6ea"/><path d="M-10,-6 h20 M-10,2 h20" stroke="#c8b8a0" stroke-width="1"/></g>`+
 holdP(20,-36,-1,'fq','hold',ramenO,`<g><path d="M-6,0 V-14 M0,0 V-16" stroke="#c9a46a" stroke-width="1.6"/></g>`,{mood:2},0,0)+`<g transform="translate(40,-38)"><ellipse cx="0" cy="0" rx="14" ry="5" fill="#8a8478"/><path d="M-14,0 V-12 H14 V0" fill="#a8a294"/><g class="st26"><circle cx="-4" cy="-22" r="6" fill="#fff" ${NS_}/><circle cx="4" cy="-30" r="5" fill="#fff" ${NS_}/></g></g>`)+
 P(-30,22,1,'back','hold',vil({hat:-1}),{legs:'sit'})+P(14,24,1,'back','hold',ninja(),{legs:'sit'});
/* 甜點屋台（銅鑼燒、糰子——干擾的樣子） */
const sweetS26=()=>yatai(140,'#3a6a8a','#fbf6ea',[-44,-20,4].map(x=>`<g transform="translate(${x},-44) scale(.42)">${DEC26.dora26}</g>`).join('')+
 `<g transform="translate(34,-48)"><path d="M0,10 V-14" stroke="#c9a46a" stroke-width="1.6"/><circle cy="-10" r="4" fill="#f4b6c8"/><circle cy="-3" r="4" fill="#fbf6ea"/><circle cy="4" r="4" fill="#8ab868"/></g>`)+P(50,4,-1,'fq','hold',vil({shirt:'#c47a8a',hs:2,hair:'#3a2a22',hat:-1}),{mood:2});
/* 玩具屋台（劍玉、小狗擺飾、面具、風車；陀螺和招財貓不擺——那是要找的東西） */
const toyS26=()=>yatai(150,'#d8a040','#fbf6ea',[-48,-24].map(x=>`<g transform="translate(${x},-46) scale(.4)">${DEC26.dogf26}</g>`).join('')+
 `<g transform="translate(6,-50)"><circle r="9" fill="#fbf6ea"/><circle cx="-3" cy="-1" r="1.4" fill="${OL}" ${NS_}/><circle cx="3" cy="-1" r="1.4" fill="${OL}" ${NS_}/><path d="M-5,-6 q-2,-6 2,-6 M5,-6 q2,-6 -2,-6" fill="#c4473a"/></g>`+
 `<g transform="translate(34,-52)"><path d="M0,14 V-4" stroke="${DKW}" stroke-width="1.6"/>${[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M0,0 L10,-4 L6,4Z" fill="${['#c4473a','#3a6ab8','#e8c040','#4f8a4a'][a/90]}" stroke-width="1"/>`).join('')}</g>`)+
 P(56,6,-1,'fq','reach',vil({shirt:'#6a7a9a',hat:-1,hair:'#5a4030',hs:0,beard:'#5a4030'}),{mood:2})+P(-60,24,1,'bq','reach',ninK({i:2}),{mood:2});
/* 水果屋台（柿子、栗子——干擾的樣子） */
const fruitS26=()=>yatai(130,'#4f8a4a','#fbf6ea',`<path d="M-50,-40 Q-30,-52 -10,-40Z" fill="#c8a868"/>`+[[-40,-46],[-28,-48],[-18,-44]].map(([x,y])=>`<g transform="translate(${x},${y}) scale(.34)">${DEC26.kaki26}</g>`).join('')+
 `<path d="M6,-40 Q26,-52 46,-40Z" fill="#c8a868"/>`+[[16,-44],[28,-46],[38,-43]].map(([x,y])=>`<g transform="translate(${x},${y}) scale(.3)">${DEC26.kuri26}</g>`).join(''))+P(-56,4,1,'fq','hold',vil({shirt:'#a8885a',hat:H26.white}),{mood:2});
/* 和傘屋台（撐開的油紙傘） */
const umbS26=()=>yatai(140,'#7a4a8a','#fbf6ea',[[-40,-58,'#c4473a'],[0,-62,'#3a6ab8'],[40,-58,'#e8c040']].map(([x,y,c])=>`<g transform="translate(${x},${y})"><path d="M-18,6 Q0,-22 18,6 Q9,2 0,6 Q-9,2 -18,6Z" fill="${c}"/><path d="M0,-12 V22" stroke-width="1.4"/><path d="M-9,4 L0,-12 L9,4" fill="none" stroke-width="1"/></g>`).join(''))+P(58,6,-1,'fq','stand',vil({shirt:'#4f7a8a',hat:-1}),{mood:2},'nod');
/* 洗衣的村民（拿洗衣板——干擾的樣子） */
const laundry26=()=>sh(60)+`<ellipse cx="0" cy="-6" rx="26" ry="10" fill="#b88454"/><ellipse cx="0" cy="-10" rx="20" ry="6" fill="#bfe4ee"/>`+holdP(-36,0,1,'side','reach',vil({shirt:'#7a6a8a',hs:2,hair:'#3a2a22',hat:-1}),DEC26.wash26,{mood:3,legs:'sit'},60,6)+
 `<path d="M24,-60 V0 M90,-60 V0" stroke="${DKW}" stroke-width="3"/><path d="M24,-58 Q57,-50 90,-58" fill="none" stroke-width="1.4"/><path d="M34,-56 h20 v24 h-20Z" fill="#6a7a9a" stroke-width="1.4"/><path d="M60,-54 h22 v18 h-22Z" fill="#fbf6ea" stroke-width="1.4"/>`;
/* 射箭場（稻草靶＋拿弓的小忍者；箭是干擾的樣子） */
const archT26=()=>sh(24)+`<path d="M-12,0 L0,-52 L12,0" fill="none" stroke="${WOOD}" stroke-width="5"/><circle cx="0" cy="-66" r="26" fill="${THATCH}"/><circle cx="0" cy="-66" r="18" fill="#fbf6ea" stroke-width="1.6"/><circle cx="0" cy="-66" r="10" fill="#3a6ab8" stroke-width="1.4"/><g transform="translate(8,-70) scale(.5)">${DEC26.ya26}</g>`;
const archG26=()=>sh(40)+P(0,0,1,'side','up',ninK({i:1}),{mood:2,extra:`<path d="M20,-44 Q34,-26 20,-8" fill="none" stroke="#8a5a32" stroke-width="2.6"/><path d="M20,-44 L20,-8" stroke="#e8e0d0" stroke-width="1"/>`})+P(-28,2,1,'fq','stand',ninja({k:'E'}),{},'nod');
/* 踢球的小孩（紙球） */
const ballG26=()=>sh(60)+P(-30,0,1,'side','walk',ninK({i:3}),{legs:'run',mood:2},'step')+P(30,2,-1,'fq','up',vil({shirt:'#c47a8a',hat:-1,hs:2,hair:'#3a2a22',s:.86}),{mood:2},'hop')+`<g class="sw26"><circle cx="0" cy="-30" r="7" fill="#fbf6ea"/><path d="M-7,-30 h14 M0,-37 v14" stroke="#c4473a" stroke-width="1.4"/></g>`;
/* 守門忍者（斗笠＋遮口布） */
const guard26=()=>P(0,0,1,'fq','stand',ninja({k:'D',c:'#2e2e36'}),{extra:`<path d="M16,-2 V-60" stroke="${WOOD}" stroke-width="3"/>`});
/* 南邊大門（兩根大柱＋大屋頂＋門扇打開） */
const gate26=()=>{let s=sh(120,.14);
 s+=`<path d="M-100,0 V-170 M100,0 V-170" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><path d="M-100,0 V-170 M100,0 V-170" stroke="${WOOD}" stroke-width="13"/>`;
 s+=`<path d="M-92,0 V-140 H-50 V0Z" fill="#8a5a32"/><path d="M92,0 V-140 H50 V0Z" fill="#8a5a32"/>`+[-80,-62,62,80].map(x=>`<path d="M${x},-136 V-4" stroke="#6a4a32" stroke-width="1.4"/>`).join('')+[-71,71].map(x=>[-110,-70,-30].map(y=>`<circle cx="${x}" cy="${y}" r="3" fill="#4a4a52"/>`).join('')).join('');
 s+=`<path d="M-100,-146 H100" stroke="${OL}" stroke-width="12"/><path d="M-100,-146 H100" stroke="${WOOD2}" stroke-width="8"/>`;
 s+=`<path d="M-140,-164 L-112,-206 H112 L140,-164 Q0,-176 -140,-164Z" fill="${TILE}"/>`;for(let x=-130;x<134;x+=16)s+=`<path d="M${x},-166 L${f(x*.82)},-204" stroke="#3f4a5e" stroke-width="1.2"/>`;
 s+=`<path d="M-116,-208 H116" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M-116,-208 H116" stroke="#6a7488" stroke-width="5" stroke-linecap="round"/>`;
 s+=`<rect x="-30" y="-188" width="60" height="30" rx="3" fill="#3a3550"/><g transform="translate(0,-173) scale(.5)"><path d="M0,-17 L4.5,-4.5 L17,0 L4.5,4.5 L0,17 L-4.5,4.5 L-17,0 L-4.5,-4.5Z" fill="#c8ced8"/></g>`;
 return s};
/* 一般路人 */
const walker26=()=>{const v=pickView(),p=walkPose(v),k=r(),w=k<.3?ninK():k<.55?ninja():{};return act(0,0,r()<.5?1:-1,{view:v,pose:p,...w},'step')};

Object.assign(KIND,{
 pine26:{w:90,h:120,fn:()=>pine26(sr(.9,1.25))},bamboo26:{w:40,h:110,fn:()=>bamboo26(sr(.85,1.2))},rock26:{w:64,h:40,fn:()=>rock26(sr(.8,1.2))},
 block26:{w:72,h:64,fn:block26},lantern26:{w:28,h:58,fn:lantern26},barrel26:{w:40,h:44,fn:barrel26},kakiTree26:{w:130,h:140,fn:kakiTree26},
 house26:{w:190,h:170,fn:()=>house26(ri(0,1))},smith26:{w:260,h:240,fn:smith26},scaf26:{w:150,h:280,fn:scaf26},mason26:{w:220,h:110,fn:mason26},hokora26:{w:60,h:66,fn:hokora26},
 stage26:{w:340,h:200,fn:stage26},grads26:{w:240,h:60,fn:grads26},taiko26:{w:90,h:90,fn:taiko26},crowd26:{w:160,h:70,fn:crowd26},nobori26:{w:30,h:120,fn:nobori26},
 ramenS26:{w:170,h:100,fn:ramenS26},sweetS26:{w:160,h:100,fn:sweetS26},toyS26:{w:170,h:100,fn:toyS26},fruitS26:{w:150,h:100,fn:fruitS26},umbS26:{w:160,h:100,fn:umbS26},
 laundry26:{w:130,h:66,fn:laundry26},archT26:{w:56,h:96,fn:archT26},archG26:{w:60,h:66,fn:archG26},ballG26:{w:100,h:66,fn:ballG26},guard26:{w:40,h:70,fn:guard26},gate26:{w:260,h:220,fn:gate26},
 walker26:{w:30,h:62,fn:walker26},
 band26:{w:36,h:26,fn:()=>T(0,-10,.85,DEC26.band26)},rice26:{w:36,h:30,fn:()=>T(0,-12,.85,DEC26.rice26)},dora26:{w:34,h:22,fn:()=>T(0,-9,.85,DEC26.dora26)},
 dogf26:{w:28,h:36,fn:()=>T(0,-14,.85,DEC26.dogf26)},hook26:{w:32,h:30,fn:()=>T(0,-12,.85,DEC26.hook26)},awl26:{w:30,h:32,fn:()=>T(0,-13,.85,DEC26.awl26)},
 matsu26:{w:32,h:30,fn:()=>T(0,-12,.85,DEC26.matsu26)},bow26:{w:32,h:34,fn:()=>T(0,-13,.85,DEC26.bow26)},kuri26:{w:30,h:30,fn:()=>T(0,-12,.85,DEC26.kuri26)},
 kaki26:{w:30,h:30,fn:()=>T(0,-12,.85,DEC26.kaki26)},ya26:{w:34,h:30,fn:()=>T(0,-12,.85,DEC26.ya26)},wash26:{w:36,h:30,fn:()=>T(0,-12,.85,DEC26.wash26)}});
H.ANIMX[N]={walker26:['bob']};
['smith26','stage26','gate26','scaf26','house26','ramenS26','toyS26','sweetS26','fruitS26','umbS26','mason26'].forEach(k=>H.HEAVYX[N]?H.HEAVYX[N].add(k):(H.HEAVYX[N]=new Set([k])));
['pine26','bamboo26','rock26','block26','barrel26','kakiTree26','house26','smith26','hokora26','lantern26','ramenS26','sweetS26','toyS26','fruitS26','umbS26','archT26','taiko26'].forEach(k=>OCCK.add(k));

/* 區域（兩側＝左右各約 1/5 寬） */
Object.assign(REG,{tr26:{x:820,y:800,w:1060,h:400},md26:{x:820,y:1200,w:1060,h:600},sv26:{x:820,y:1800,w:1060,h:380},
 wN26:{x:465,y:790,w:340,h:760},wS26:{x:465,y:1550,w:340,h:630},eN26:{x:1895,y:790,w:340,h:760},eS26:{x:1895,y:1550,w:340,h:630},all26:{x:470,y:800,w:1760,h:1390}});
H.SCREG[N]=['tr26','md26','sv26','wN26','wS26','eN26','eS26'];
const dryOK=(x,y)=>y<WALLY-160&&y>CLIFF.y+30&&!inE(x,y,PLAZA,.86)&&Math.hypot(x-WELL.x,y-WELL.y)>44&&!(y>STREET.y0+20&&y<STREET.y1-6&&Math.abs(x-1350)>30&&r()<.75);
['tr26','md26','sv26','wN26','wS26','eN26','eS26','all26'].forEach(k=>H.SCATOK[k]=dryOK);
H.FRINGEX[N]=[[-600,0,700,2700],[2000,0,3200,2700],[700,WALLY-130,2000,2700]];
/* 城牆那一條（含牆外）場地外不種樹（使用者 12-03：圍牆上不應該長出樹） */
H.EDGELAND[N]=(x,y)=>y>WALLY-150&&y<WALLY+200?false:undefined;
const ok=a=>a.filter(([k])=>KIND[k]);
const DDW=.2;const DD=Object.keys(DEC26).map(k=>[k,DDW]);
const dsub=(ids,w=1)=>DD.filter(([k])=>ids.includes(k)).map(([k,v])=>[k,v*w]);
Object.assign(POOL,{
 tr26:ok([['block26',.5],['rock26',.35],['lantern26',.2],['bush',.4],['grassClump',.6],['barrel26',.15],...dsub(['awl26','ya26','band26','hook26','bow26','kaki26'])]),
 md26:ok([['lantern26',.2],['barrel26',.2],['bush',.4],['grassClump',.5],['nobori26',.15],...dsub(['band26','matsu26','bow26','ya26','kuri26','rice26','dora26'])]),
 sv26:ok([['barrel26',.4],['bush',.35],['grassClump',.5],['lantern26',.15],...dsub(['rice26','dora26','dogf26','hook26','kuri26','kaki26','wash26','matsu26'])]),
 wN26:ok([['bamboo26',.9],['pine26',.4],['rock26',.4],['bush',.5],['grassClump',.4],...dsub(['awl26','bow26','kaki26','band26','hook26'],2.4)]),
 wS26:ok([['bamboo26',.6],['barrel26',.4],['rock26',.3],['bush',.5],['grassClump',.4],...dsub(['wash26','hook26','kuri26','dora26','dogf26'],2.4)]),
 eN26:ok([['pine26',.6],['rock26',.5],['bush',.5],['grassClump',.4],...dsub(['ya26','awl26','band26','matsu26','kaki26'],2.4)]),
 eS26:ok([['pine26',.4],['barrel26',.4],['bush',.5],['grassClump',.5],...dsub(['rice26','dogf26','kaki26','kuri26','wash26'],2.4)]),
 decor26:ok([['grassClump',1.2],['bush',.6],['pine26',.2],['rock26',.3]])});
const VP_P={tr26:{walker26:8,chat:4,carryBox:2},md26:{walker26:14,chat:6,handInHand:3},sv26:{walker26:16,chat:6,handInHand:3,dogWalk:1,carryBox:2},
 wN26:{walker26:3,chat:2},wS26:{walker26:4,chat:2,handInHand:1},eN26:{walker26:3,chat:2},eS26:{walker26:4,chat:2,dogWalk:1}};
const PPL26=2.1; /* 人要多（照第 24、25 關 ×1.7 之後的密度） */Object.values(VP_P).forEach(o=>{for(const j in o)o[j]=Math.round(o[j]*PPL26)});
Object.assign(VPLAN,VP_P);

const mk=(x0,y0,x1,y1)=>mark((x0+x1)/2,y1,x1-x0,y1-y0,1);
const FIX={giver:[812,1700],helper:[1985,1770],target:[1765,1030],kago:[1795,1032]};
function structures(){
 /* 南：城牆（地面層畫的）佔掉、大門、守門忍者 */
 mk(X0-600,WALLY-160,1240,Y1+300);mk(1460,WALLY-160,X1+600,Y1+300);
 add(1350,WALLY+2,260,220,'gate26',gate26(),{sh:.6,say:'（大門）這扇門每天中午開、太陽下山關⋯⋯鑰匙由守門的人保管。'});
 add(1196,WALLY+22,40,70,'guard26',guard26(),{say:'站崗要像石頭一樣不動⋯⋯（鼻子好癢）'});add(1504,WALLY+22,40,70,'guard26',guard26(),{say:'今天市集日，進出的人特別多，眼睛要睜大！'});
 /* 北：山腳的鷹架、石匠工房、石塊、小祠 */
 add(1060,CLIFF.y+150,150,280,'scaf26',scaf26(),{sh:.6,say:'石像的眉毛要再修一修⋯⋯師傅說要修得「更沉穩」。'});
 add(1640,CLIFF.y+150,150,280,'scaf26',scaf26(),{sh:.6,say:'從這裡看下去，整個大村都看得到！'});
 add(1350,1040,220,110,'mason26',mason26(),{say:'叩、叩、叩⋯⋯一個石像要刻三年，我才刻到鼻子。'});
 [[900,1110],[1230,1150],[1490,1150],[1880,1120],[1150,960]].forEach(([x,y])=>add(x,y,72,64,'block26',block26()));
 add(880,990,60,66,'hokora26',hokora26());add(2080,1000,60,66,'hokora26',hokora26());
 /* 中：升級典禮廣場 */
 add(1350,1330,340,200,'stage26',stage26(),{sh:.6,say:'村長：今天升級的孩子們，上前來——（大家屏住呼吸）'});
 add(1350,1450,240,60,'grads26',grads26(),{say:'（小聲）我的名字快唸到了⋯⋯好緊張！'});
 add(1060,1360,90,90,'taiko26',taiko26(),{say:'咚！咚！咚咚！⋯⋯典禮開始的鼓要敲得夠響！'});
 add(1090,1520,160,70,'crowd26',crowd26(),{say:'我家兒子升中忍了！今天晚上加菜！'});add(1620,1520,160,70,'crowd26',crowd26(),{say:'哇——！拍手拍手！'});
 [[1000,1290],[1700,1290],[1000,1490],[1700,1490]].forEach(([x,y])=>add(x,y,30,120,'nobori26',nobori26(),{sh:.3}));
 [[1290,1220],[1410,1220],[1300,1720],[1400,1720]].forEach(([x,y])=>add(x,y,28,58,'lantern26',lantern26()));
 /* 中南：市集街（北排、南排屋台） */
 add(1650,STREET.y0-6,170,100,'ramenS26',ramenS26(),{say:'老闆：中午了！叉燒加一片、蛋加一顆——升級的孩子吃免錢！'});
 add(1030,STREET.y0-6,160,100,'sweetS26',sweetS26(),{say:'銅鑼燒一個、糰子一串⋯⋯忍者也要吃甜的才有力氣！'});
 add(1200,STREET.y1+70,170,100,'toyS26',toyS26(),{say:'小狗擺飾一個，帶回家看門！⋯⋯牠不會叫啦。'});
 add(900,STREET.y1+70,150,100,'fruitS26',fruitS26(),{say:'秋天的柿子最甜了，栗子也剛炒好！'});
 add(1520,STREET.y1+70,160,100,'umbS26',umbS26(),{say:'油紙傘一把，下雨天也能練輕功。'});
 add(1830,STREET.y1+70,150,100,'fruitS26',fruitS26());
 /* 西：鍛冶屋、民家、水井、洗衣、柿子樹 */
 add(700,1640,260,240,'smith26',smith26(),{sh:.8,say:'（鍛冶屋裡）鏘！鏘！⋯⋯爐火燒得好旺。'});
 add(620,1210,190,170,'house26',house26(0));add(660,2110,190,170,'house26',house26(1));
 add(700,2010,130,66,'laundry26',laundry26(),{say:'今天太陽大，衣服一下子就乾了。'});
 add(560,1440,130,140,'kakiTree26',kakiTree26());add(780,1050,130,140,'kakiTree26',kakiTree26());
 mark(WELL.x,WELL.y+14,80,40,1);
 /* 東：民家、射箭場、柿子樹 */
 add(2100,1230,190,170,'house26',house26(1));add(2080,2110,190,170,'house26',house26(0));
 [[2150,1460],[2190,1600]].forEach(([x,y])=>add(x,y,56,96,'archT26',archT26()));
 add(2010,1540,60,66,'archG26',archG26(),{say:'瞄準⋯⋯放！⋯⋯咦，箭飛到柿子樹上了。'});
 add(2170,1030,130,140,'kakiTree26',kakiTree26());add(1960,2060,130,140,'kakiTree26',kakiTree26());
 add(1180,1640,100,66,'ballG26',ballG26(),{say:'踢高一點！⋯⋯不要踢到舞台上！'});
 /* 兩側：竹林、松樹、石頭 */
 for(let i=0;i<14;i++){const x=sr(X0+20,800),y=sr(860,1150);if(canPlace(x,y,40,110,false,.6))add(x,y,40,110,'bamboo26',bamboo26(sr(.9,1.25)),{sh:.6})}
 for(let i=0;i<10;i++){const x=sr(1910,X1-20),y=sr(860,1160);if(canPlace(x,y,40,110,false,.6))add(x,y,40,110,'bamboo26',bamboo26(sr(.9,1.2)),{sh:.6})}
 [[500,1330],[2220,1360],[520,2070],[2200,1880],[960,880],[1760,880]].forEach(([x,y])=>add(x,y,90,120,'pine26',pine26(sr(.95,1.2)),{sh:.7}));
 [[1120,2112],[1600,2116],[2220,1720],[500,1700]].forEach(([x,y])=>add(x,y,40,44,'barrel26',barrel26()));
 /* 小故事的固定位置先佔好 */
 mark(FIX.giver[0],FIX.giver[1],40,70,1);mark(FIX.helper[0],FIX.helper[1],80,80,1);mark(FIX.target[0],FIX.target[1],60,60,1);
}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
function scatterAll(){
 const S=H.dbg.storySp();
 if(S){moveSp(S.giver,FIX.giver);moveSp(S.helper,FIX.helper);moveSp(S.target,FIX.target)}
 ['tr26','md26','sv26'].forEach(k=>scatter(k,POOL[k],2800,46));
 ['wN26','wS26','eN26','eS26'].forEach(k=>scatter(k,POOL[k],1500,24));
 scatter('all26',POOL.decor26,6000,60);
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
/* 頭上有對話框的路人補台詞（CHATSAY；台詞不寫說話的人是誰） */
{const SAY26={"dots":["今天市集日，拉麵攤排到大門口了！","聽說刀匠婆婆在等一種會發光的石頭。","山上那三個大石像，閉著眼睛也好像在看著我們。","升級典禮唸名字唸好久⋯⋯我已經蹲到腳麻了。","鯛魚燒要從頭吃還是從尾巴吃？我們吵了一個早上。","大門的鑰匙好像有好幾把，守門的大叔總是記不得放哪。","我昨天買的陀螺，轉得比我還久。","石匠師傅說，石像的鼻子要再刻三年。","中午太陽好大，連忍者都想躲在影子裡。","招財貓舉左手招客人、舉右手招錢⋯⋯那舉兩手呢？"],
 "heart":["等你升上中忍，我請你吃一碗大碗拉麵。","這把紅扇子送你，搧一搧就會想起我。","典禮結束，一起去山腳看石像好不好？"],
 "note":["♪ 市集日，熱鬧鬧，鯛魚燒香噴噴～","♪ 咚咚咚，太鼓響，小忍者要升級～","（哼著村歌）嗯～嗯嗯～大村～的～門～"],
 "handInHand":["牽好，市集人好多，走散就找不到了。","先去看典禮，再去吃拉麵！","你看你看，那個大力士推著車過來了！","不要一直盯著鯛魚燒啦。"],
 "benchPair":["坐一下，等典禮結束再去逛。"],"dogWalk":["牠聞到拉麵的味道，拉都拉不住。","汪！⋯⋯牠以為玩具攤那隻白狗是朋友。"],
 "carryBox":["借過借過！這箱是要送到鍛冶屋的炭！","小心，這箱是新刻好的護額，一片都不能摔到！","市集的陀螺補貨囉——讓一讓！"]};
 if(H.CHATSAY)H.CHATSAY[N]=SAY26;}

Object.assign(HOSTN,{pine26:'松樹',bamboo26:'竹子',rock26:'大石頭',block26:'石塊',barrel26:'木桶',kakiTree26:'柿子樹',hokora26:'路邊小祠',lantern26:'石燈籠'});
['pine26','bamboo26','rock26','block26','barrel26','kakiTree26','hokora26','lantern26'].forEach(k=>HOSTK.add(k));
/* 物件的合理位置（每種最多一個台子選項，其餘在人群旁、樹下） */
H.SPOTS[N]={
 kunai24:[['archG26',.03,.6],['smith26',.03,.55],['guard26',.03,.7],['block26',.03,.6]],
 soro25:[['ramenS26',.03,.6],['sweetS26',.03,.6],['laundry26',.03,.6],['house26',.03,.55]],
 hitai26:[['grads26',.03,.6],['stage26',.03,.55],['crowd26',.03,.6],['archG26',.03,.6]],
 ramen26:[['ramenS26',.03,.6],['crowd26',.03,.6],['house26',.03,.55],['barrel26',.03,.6]],
 tai26:[['sweetS26',.03,.6],['ballG26',.03,.6],['crowd26',.03,.6],['kakiTree26',.03,.55]],
 cat26:[['toyS26',.03,.6],['house26',.03,.55],['hokora26',.03,.65],['barrel26',.03,.6]],
 key26:[['gate26',.03,.55],['guard26',.03,.7],['house26',.03,.55],['barrel26',.03,.6]],
 nomi26:[['mason26',.03,.55],['scaf26',.03,.6],['block26',.03,.6],['smith26',.03,.55]],
 sensu26:[['stage26',.03,.55],['crowd26',.03,.6],['umbS26',.03,.6],['taiko26',.03,.6]],
 musubi26:[['stage26',.03,.55],['nobori26',.03,.7],['hokora26',.03,.65],['grads26',.03,.6]],
 koma26:[['toyS26',.03,.6],['ballG26',.03,.6],['house26',.03,.55],['lantern26',.03,.7]],
 chochin26:[['ramenS26',.03,.6],['fruitS26',.03,.6],['lantern26',.03,.7],['kakiTree26',.03,.55]]};
H.BLEND[N]={kunai24:['rock26','block26'],soro25:['barrel26','house26'],hitai26:['block26','rock26'],ramen26:['barrel26'],tai26:['barrel26','pine26'],cat26:['block26','lantern26'],key26:['rock26','barrel26'],nomi26:['block26','rock26'],sensu26:['kakiTree26'],musubi26:['nobori26','kakiTree26'],koma26:['barrel26'],chochin26:['kakiTree26','nobori26']};

/* ================= 7. 連環小故事「鍛造傳說忍具」 ================= */
const kidSad=(dir=1)=>act(0,0,dir,{view:'fq',pose:'reach',...starKidO,mood:0});
STORIES[N]={title:'鍛造傳說忍具',who:'刀匠婆婆',
 giver:()=>holdP(0,0,1,'fq','hold',smithO,hammer,{mood:1},0,-4),
 target:()=>T(-14,0,1,kidSad(1))+T(16,0,1,kago()),tw:56,th:66,
 helper:()=>T(-16,0,1,act(0,0,1,{view:'side',pose:'hold',...strongO,mood:2}))+T(22,0,1.1,cart()),hw:80,hh:80,
 ask:'刀匠婆婆：要打一把傳說忍具，就差「星鐵」了⋯我請一個小忍者去山壁那邊搬，怎麼還沒回來？',
 need:'小忍者：嗚⋯（竹簍裡的星鐵發著藍光，可是太重了，怎麼拉都拉不動）\n（市集那邊，好像有個推著獨輪車的大力士⋯）',
 got:'大力士：搬東西？交給我！我的獨輪車連太鼓都載過！',
 ok:'（嘿咻——！）大力士一把把竹簍放上獨輪車，小忍者推著車，一路往鍛冶屋跑過去⋯',
 reunion:{prints:'shoe',after:()=>T(-10,0,.9,act(0,0,1,{view:'side',pose:'hold',...starKidO,mood:2}))+T(24,0,.9,cart(`<g transform="translate(2,-22) scale(.7)">${kago()}</g>`)),
  say:'刀匠婆婆：星鐵到了！⋯（鏘！鏘！鏘！）完成了——傳說中的巨大風魔手裡劍！謝謝你幫忙！',
  card:()=>`<g transform="translate(150,74) scale(1.15)">${fuma()}</g><g transform="translate(70,212) scale(2.2)">${holdP(0,0,1,'fq','up',smithO,hammer,{mood:2},0,-4)}</g><g transform="translate(232,210) scale(2.1)">${act(0,0,-1,{view:'fq',pose:'up2',...starKidO,mood:2},'hop')}</g>`}};

/* ================= 8. 冒險地圖：不畫（回憶裡的地方，只出現卡片） ================= */

/* ================= 9. 過場：爬上山頭俯瞰大村（使用者選 C：背影站在山頭、鏡頭往前推到大村全景） ================= */
const villageView=()=>{let g='';
 g+=`<g transform="translate(200,150) scale(.3)" stroke-width="5">${cliffArt()}</g>`;
 g+=`<path d="M-40,152 Q200,140 440,152 V600 H-40Z" fill="${GR}"/>`;
 /* 房子屋頂一排排（越遠越小） */
 const roof=(x,y,k,c)=>`<g transform="translate(${x},${y}) scale(${k})"><rect x="-16" y="-10" width="32" height="12" fill="${PLAST}"/><path d="M-22,-8 L-12,-22 H12 L22,-8Z" fill="${c}"/></g>`;
 [[60,175,.5],[110,172,.5],[290,174,.5],[340,176,.5],[40,205,.7],[100,210,.7],[300,208,.7],[360,212,.7],[30,250,.9],[110,256,.9],[290,254,.9],[370,250,.9]].forEach(([x,y,k],i)=>g+=roof(x,y,k,i%3?THATCH:TILE));
 g+=`<ellipse cx="200" cy="214" rx="60" ry="18" fill="${STONE}"/><rect x="170" y="196" width="60" height="12" fill="#c4473a"/>`;
 g+=`<path d="M-40,262 Q200,252 440,262 L440,276 Q200,268 -40,276Z" fill="${DIRT}" stroke="none"/>`+[[60,256],[130,252],[270,252],[340,256]].map(([x,y])=>`<g transform="translate(${x},${y}) scale(.25)"><path d="M-60,0 L-52,-22 H52 L60,0Z" fill="${pk(['#c4473a','#3a6a8a','#d8a040','#4f8a4a'])}"/></g>`).join('');
 g+=`<rect x="-40" y="292" width="214" height="12" fill="${PLAST}"/><rect x="226" y="292" width="214" height="12" fill="${PLAST}"/><path d="M-40,292 H174 M226,292 H440" stroke="${TILE}" stroke-width="4"/><g transform="translate(200,306) scale(.2)" stroke-width="8">${gate26()}</g>`;
 return g};
H.PV26=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><defs><linearGradient id="pv26" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5aa4e4"/><stop offset="1" stop-color="#e8f2e8"/></linearGradient></defs><rect width="120" height="84" fill="url(#pv26)"/><g stroke="${OL}" stroke-width="1.4" stroke-linejoin="round">`+
 `<g transform="translate(-40,-36) scale(.5)" stroke-width="2.8">${villageView()}</g><path d="M0,70 Q30,60 60,66 Q90,62 120,72 V84 H0Z" fill="#7aa070"/>`+
 `<g transform="translate(60,80) scale(.36)">${act(0,0,1,{view:'back',pose:'stand',...gradT})}</g></g></svg>`;
/* 使用者 12-03：要更多爬上山頭的畫面 → A＋C：①側面沿 Z 字山路爬坡（轉一個彎）②最後一段岩壁，老師在上面拉小忍者一把 ③站上山頭的岩石俯瞰大村
   （拉一把在岩石上、結尾也站在同一塊岩石山頭上，前後才接得起來）。過場長 7 秒（RIDES.ms，core.js ride() 12-03 起支援）。 */
RIDES.hill26={text:'畢業老師：爬上這個山頭⋯你看，那就是忍者大村！',every:600,ms:7000,tick:k=>{try{tone(k%2?440:587,.08,'triangle',.022)}catch(_){}},
 svg:()=>{const D=7,kidW={...ninK({i:2}),skin:SKIN[0]};
  const tw=(dir,view,pose,legs,anim)=>act(0,0,dir,{view,pose,legs,...gradT,mood:2},anim);
  const kw=(dir,view,pose,legs,anim)=>act(0,0,dir,{view,pose,legs,...kidW,mood:2},anim);
  /* 山坡（側面）：一條往右上的斜坡，草叢和石頭沿著坡面，整片往左下捲 */
  const slope=(dir)=>{let g=`<path d="M-400,${560} L800,${-40} L800,900 L-400,900Z" fill="#7aa070"/><path d="M-400,560 L800,-40" stroke="#dcc69a" stroke-width="30" stroke-linecap="round"/><path d="M-400,560 L800,-40" stroke="${OL}" stroke-width="2" fill="none" transform="translate(0,16)"/>`;
   for(let i=0;i<14;i++){const x=-380+i*90,y=550-i*45;g+=`<path d="M${x},${y+30} q6,-14 12,0 q6,-12 12,0" fill="none" stroke="#5a8a50" stroke-width="2"/><path d="M${x+40},${y+44} l10,-8 l12,4 l-4,8Z" fill="#b2ac9f" stroke-width="1.4"/>`}
   for(let i=0;i<7;i++){const x=-340+i*180,y=500-i*90;g+=`<g transform="translate(${x},${y-6}) scale(.8)"><rect x="-4" y="-40" width="8" height="40" fill="#8a5a3a" stroke-width="1.6"/><path d="M-26,-30 L0,-70 L26,-30Z" fill="#4f8a4a" stroke-width="1.6"/></g>`}
   return dir>0?g:`<g transform="translate(400,0) scale(-1,1)">${g}</g>`};
  const far=`<g opacity=".75" stroke="none"><path d="M-20,330 L70,220 L140,280 L230,190 L320,270 L420,210 V600 H-20Z" fill="#8ab0c8"/></g>`;
  /* 岩壁（第二段）＋山頭的岩石（第三段也站在這塊上） */
  const rockTop=(w)=>`<path d="M${-w},40 Q${-w*.7},-6 ${-w*.3},-10 Q0,-16 ${w*.35},-8 Q${w*.75},-4 ${w},40Z" fill="#a8a294"/><path d="M${-w*.8},4 q20,-8 40,-2 M${w*.2},-6 q24,-4 40,4" fill="none" stroke="#c8c2b4" stroke-width="3"/><path d="M${-w*.5},-8 q4,-12 8,0 q4,-10 8,0 M${w*.5},-4 q4,-12 8,0" fill="none" stroke="#5a8a50" stroke-width="2"/>`;
  const cliffFace=`<path d="M-20,600 L-20,330 Q60,300 150,316 L190,250 Q260,240 330,262 Q380,270 420,300 V600Z" fill="#a8a294"/><path d="M190,250 L170,600 H420 V300 Q380,270 330,262 Q260,240 190,250Z" fill="#8f897e"/>`+
   `<path d="M40,380 q14,-8 28,0 M90,440 q16,-6 30,2 M230,330 q14,-6 26,0 M300,400 q14,-6 26,2 M250,470 q16,-8 30,0" fill="none" stroke="#7a7468" stroke-width="2.4"/><path d="M150,316 L190,250" stroke="#c8c2b4" stroke-width="3"/>`;
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk26" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5aa4e4"/><stop offset="1" stop-color="#e8f2e8"/></linearGradient></defs><style>
.p1a26{animation:p1a26 ${D}s linear forwards}@keyframes p1a26{0%,18%{opacity:1}21%,100%{opacity:0}}
.s1a26{animation:s1a26 ${D}s linear forwards}@keyframes s1a26{0%{transform:translate(0,0)}21%{transform:translate(-200px,100px)}100%{transform:translate(-200px,100px)}}
.p1b26{opacity:0;animation:p1b26 ${D}s linear forwards}@keyframes p1b26{0%,18%{opacity:0}21%,37%{opacity:1}40%,100%{opacity:0}}
.s1b26{animation:s1b26 ${D}s linear forwards}@keyframes s1b26{0%,18%{transform:translate(0,0)}40%,100%{transform:translate(200px,100px)}}
.p2_26{opacity:0;animation:p2_26 ${D}s linear forwards}@keyframes p2_26{0%,37%{opacity:0}40%,61%{opacity:1}64%,100%{opacity:0}}
.k2_26{animation:k2_26 ${D}s ease-in-out forwards}@keyframes k2_26{0%,40%{transform:translate(0,110px)}52%{transform:translate(0,30px)}58%,100%{transform:translate(0,0)}}
.c2_26{animation:c2_26 ${D}s linear forwards}@keyframes c2_26{0%,40%{transform:translateY(-40px)}61%,100%{transform:translateY(40px)}}
.p3_26{opacity:0;animation:p3_26 ${D}s linear forwards}@keyframes p3_26{0%,61%{opacity:0}64%,100%{opacity:1}}
.vv26{transform-origin:200px 230px;animation:vv26 ${D}s ease-in-out forwards}@keyframes vv26{0%,74%{transform:scale(1)}100%{transform:scale(1.5) translateY(-6px)}}
.fg26{transform-origin:200px 600px;animation:fg26 ${D}s ease-in forwards}@keyframes fg26{0%,74%{transform:translateY(0) scale(1)}100%{transform:translateY(300px) scale(1.6)}}
.wd26{animation:wd26 4s ease-in-out infinite}@keyframes wd26{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
</style><rect width="400" height="600" fill="url(#sk26)"/>
<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
<g class="wd26" fill="#fff" stroke="none" opacity=".9"><ellipse cx="90" cy="60" rx="50" ry="10"/><ellipse cx="300" cy="40" rx="60" ry="11"/></g>
<g class="p1a26">${far}<g class="s1a26">${slope(1)}</g><g transform="translate(214,262) scale(1.7)">${tw(1,'side','walk','walk','step')}</g><g transform="translate(150,294) scale(1.55)">${kw(1,'side','walk','walk','step')}</g></g>
<g class="p1b26">${far}<g class="s1b26">${slope(-1)}</g><g transform="translate(186,262) scale(1.7)">${tw(-1,'side','walk','walk','step')}</g><g transform="translate(250,294) scale(1.55)">${kw(-1,'side','walk','walk','step')}</g></g>
<g class="p2_26">${far}<g class="c2_26">${cliffFace}<g transform="translate(250,252) scale(1.7)">${tw(-1,'fq','reach')}</g><g class="k2_26"><g transform="translate(214,330) scale(1.6)">${kw(1,'back','up2')}</g></g></g></g>
<g class="p3_26"><g class="vv26">${villageView()}</g>
<g class="fg26"><g transform="translate(200,470)">${rockTop(260)}<path d="M-260,40 H260 V260 H-260Z" fill="#8f897e"/></g>
<g transform="translate(176,452) scale(2.2)">${tw(1,'back','up')}</g><g transform="translate(232,456) scale(2)">${kw(-1,'bq','stand')}</g></g></g>
</g></svg>`}};
/* ================= 10. 彩蛋：點太鼓 → 咚咚咚（全場鼓聲；不算點錯） ================= */
const TAIKO=[];
const don=(w=0)=>{try{tone(98,.5,'sine',.22,w);tone(147,.25,'triangle',.05,w)}catch(_){}};
const prevHook=H.TAPHOOKS[N];
H.TAPHOOKS[N]=(x,y)=>{const sp=H.sprites.find(s=>s.kind==='taiko26');if(sp&&Math.abs(x-sp.x)<50&&y<sp.y+8&&y>sp.y-90){don(0);don(.35);don(.7);don(.9);toast('咚！咚！咚咚！\n（廣場上的人跟著節拍一起拍手）',2400);return true}
 return prevHook?prevHook(x,y):false};
})();

/* ================= 出口：第 25 關忍者學校（引擎「找路發現新關卡」，帶路型） =================
   levels.js 這一關有 find:{after:25,from:25,hint:[…]}：忍者學校拿到 2 顆星（而且前 20 關都過關過）之後——
   障礙場終點評審桌旁站著一位畢業老師（灰布帶頭巾），頭上「…」。點他 → 「今天畢業生要去山下的大村參加升級典禮」→ 老師帶路到南邊校門 → 問要不要出發。
   去過之後老師就在校門口等，直接點校門口的老師也可以出發；再點評審桌旁，畫面會移到校門。
   點老師用 TAPHOOKS[25] 包一層（照第 23 關包第 22 關攤位的做法）；校門口是 H.EXITS[26]（平常點擊範圍 0，老師帶到之後才打開）。 */
(function(){
const H=window.TH;if(!H)return;const N=26,FROM=25;const {T,f,OL,act}=H;
const EX={x:1350,y:2336},TCH={x:1662,y:2300},W=70,HH=96;
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([TCH.x,TCH.y+6,60,90],[EX.x,EX.y+6,70,90]);
const HT=H.HATS24||{};
const teacher=(dir,view,pose,anim)=>act(0,0,dir,{view,pose,legs:pose==='walk'?'walk':undefined,top:'long',bottom:'pants',shirt:'#3a3f52',pants:'#3a3f52',boots:'#262a36',hair:'#3a3f52',hs:0,hat:(HT.F||[])[1]??-1,skin:H.SKIN[1],belt:'#8a2f2f',mood:2,plain:true},anim);
const dots=y=>`<g class="qbob">${H.bubble(0,y,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`;
let led=false,busy=false;
const atGate=()=>led||H.isFound(N);
const svg=found=>{const tx=TCH.x-EX.x,ty=TCH.y-EX.y;let g='';
 if(!busy&&!atGate())g+=`<g transform="translate(${tx},${ty})"><ellipse cx="2" cy="4" rx="16" ry="4" fill="#000" opacity=".1" stroke="none"/>${T(0,0,1,teacher(-1,'fq','stand'))}${dots(-78)}</g>`;
 if(!busy&&atGate())g+=T(0,0,1,teacher(1,'fq','reach'))+(found?'':T(0,0,1,dots(-74)));
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${g}</g>`};
const pv=()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV26?H.PV26():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 8 120 66" preserveAspectRatio="xMidYMid slice"')}</div>`;
H.EXITS[N]={x:EX.x,y:EX.y,w:0,h:0,svg,ask:{pv,title:'要跟畢業老師下山去忍者大村嗎？',
 text:'畢業老師：今天大村有升級典禮，又剛好是市集日！<br>山下就是<b>忍者大村</b>：山壁上刻著三位先人的大石像、熱鬧的市集、還有高高的大門⋯一起去吧！',
 again:'畢業老師：又要去大村啦？走，我們先爬上山頭看看！',
 go:'⛰️ 跟老師爬上山頭',wait:'之後再說',waitMsg:'畢業老師：好，我在校門口等你，想去大村再來找我。'}};
const E=H.EXITS[N];
const open=()=>{E.w=W;E.h=HH};
const redraw=()=>{try{H.drawExits&&H.drawExits()}catch(_){}};
/* 老師帶路：從評審桌旁往西走到校門 */
const ROUTE=[[TCH.x,TCH.y],[1640,2340],[1520,2352],[1420,2346],[EX.x,EX.y]];
function guide(){const fx=document.getElementById('fx');if(!fx)return false;busy=true;redraw();
 const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('stroke',OL);w.setAttribute('stroke-width','2');w.setAttribute('stroke-linejoin','round');w.setAttribute('stroke-linecap','round');fx.appendChild(w);
 const seg=[];let L=0;for(let i=1;i<ROUTE.length;i++){const[a,b]=ROUTE[i-1],[c,d]=ROUTE[i],l=Math.hypot(c-a,d-b);seg.push([a,b,c,d,l,L]);L+=l}
 const at=k=>{const s=k*L;for(const[a,b,c,d,l,o]of seg)if(s<=o+l){const t=(s-o)/l;return [a+(c-a)*t,b+(d-b)*t,c<a?-1:1]}const q=seg[seg.length-1];return [q[2],q[3],-1]};
 const art={l:teacher(-1,'side','walk','step'),r:teacher(1,'side','walk','step')};let cur='';
 H.toast('畢業老師：恭喜你通過障礙場！今天畢業生要去山下的大村參加升級典禮——走，我帶你到校門！',3200);
 try{H.tone(660,.1,'triangle',.04);setTimeout(()=>H.tone(880,.12,'triangle',.04),120)}catch(_){}
 const s0=Math.max(H.view().s,H.scr().base*1.15);try{H.tweenTo(s0,ROUTE[0][0],ROUTE[0][1]-30,600)}catch(_){}
 const t0=performance.now()+600,D=3400;let lastCam=0;
 const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/D)),[x,y,dir]=at(k),key=dir<0?'l':'r';
  if(key!==cur){cur=key;w.innerHTML=art[key]}
  w.setAttribute('transform',`translate(${f(x)},${f(y)})`);
  if(t-lastCam>700&&k<1){lastCam=t;const[nx,ny]=at(Math.min(1,k+.2));try{H.tweenTo(H.view().s,nx,ny-40,760)}catch(_){}}
  if(k<1){requestAnimationFrame(step);return}
  led=true;busy=false;try{w.remove()}catch(_){}open();redraw();
  H.toast('畢業老師：出了校門往山下走，爬上前面那個山頭，就看得到大村了。',2600);
  setTimeout(()=>{if(H.scene()!==FROM)return;if(H.askExit)H.askExit(N)},900)};
 requestAnimationFrame(step);
 return true}
let wrapped=null;
function wrap(){const cur=H.TAPHOOKS[FROM];if(cur&&cur===wrapped)return;const prev=cur;
 wrapped=(x,y)=>{if(Math.abs(x-TCH.x)<=26&&y<=TCH.y+8&&y>=TCH.y-80&&(H.canFind(N)||H.isFound(N))&&!(H.lock20&&H.lock20(N))){
   if(busy)return true;
   if(atGate()){try{H.tweenTo(H.view().s,EX.x,EX.y-50,700)}catch(_){}H.toast('（評審桌的老師）畢業老師已經在校門口等你囉！',2400);return true}
   guide();return true}
  return prev?prev(x,y):false};
 H.TAPHOOKS[FROM]=wrapped}
H.NGHOOKS.push(sc=>{led=false;busy=false;if(H.isFound(N))open();else{E.w=0;E.h=0}if(sc===FROM)wrap()});
wrap();
})();
