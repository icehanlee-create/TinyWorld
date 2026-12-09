/* 奇幻小鎮大搜查．忍者學校（第 25 關，找路發現；天守閣長者的回憶第二段）
   使用者定案（2026-12-03）：入口＝忍者村（24）點火見櫓 → 冒出三色忍者煙（狼煙 D）→ 北邊山路口出現守門老師（斗笠＋遮口布 D），點他出發；
   時間＝晴朗早上；場景元素＝教室＋操場、手裡劍靶場、變身術課、畢業考試＋障礙場（四個都要）；物件＝老朋友 2（手裡劍、忍術卷軸，干擾物沿用第 24 關的造型）＋新 10，不 BORROW；
   新玩法（先在這一關試）：角色手上拿著和物件很像的東西——大部分是干擾（點了不算），少數角色手上拿的就是真正要找的物件（SPOTS 的 hold*25）；
   過場＝守門老師在樹梢間跳躍上山（B；D 抓大風箏留給忍界演武場）；不畫在冒險地圖上（回憶裡的地方，只出現卡片，放櫻花山城那組）。
   角色：變身術老師＝灰布帶頭巾（1B）、守門老師＝斗笠＋遮口布（1D）、團扇小忍者＝紫衣＋白底紅圓團扇（2B）、工友伯伯＝白髮髻＋白鬍子＋鐘槌（3B）、小狸貓＝身體變茶釜（4C）。
   場景（上北下南）：北＝兩層校舍（窗邊看得到上課）、升旗台、鐘樓、戶外書道課、算盤課；中＝操場（跑步、跳繩、搶旗、練劍）；
   東＝手裡劍靶場；西＝池塘邊的變身術課；南＝畢業考試障礙場（繩橋、跳木樁、攀牆、走水面）、終點評審桌、家長加油、校門。 */
(function(){
const H=window.TH;if(!H)return;
const N=25;
const {T,f,r,sr,pk,ri,OL,SKIN,act,pickView,walkPose,add,mark,canPlace,scatter,chaikin,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,HERE,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,
 tone,toast,typeOf,HATS}=H;
const NS_='stroke="none"';
const isBk=v=>v==='back'||v==='bq';
const WOOD='#a8703f',WOOD2='#c99a5b',DKW='#6a4a32',THATCH='#c9a45e',THATCH2='#a8864a',PLAST='#f4efe2',TILE='#4f5a70',GR='#a8c878',GR2='#98bc6a',DIRT='#dcc69a',DIRT2='#ccb486';

/* ================= 1. 場景範圍、天空、場地邊緣 ================= */
const X0=450,X1=2250,Y1=2400; /* 約 7.02 畫面 */
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[1350,1900]};
H.TARGET[N]=330;
H.SKYC[N]='#9ccbee';H.SKYY[N]=430;
H.EDGEM[N]='LRB';H.EDGED[N]='LRB';
H.EDGEDECO[N]=[['pine25',1.4],['bamboo25',1.2],['rock25',.8],['bush',1.2]];
H.FRINGE[N]=[['pine25',1],['bush',2],['rock25',1],['grassClump',2]];
H.DENS[N]=1;

/* ================= 2. 穿著：小忍者學生（約 55%）＋大人忍者老師（約 20%）＋來看畢業考試的家長（約 25%） ================= */
/* 忍者頭巾：和第 24 關同一套（H.HATS24）；第 24 關還沒載入時用這裡的後備（兩邊都有 if(!H.HATS24)，誰先載入就用誰的） */
/* 2026-12-03 使用者：頭巾要貼合頭部（大小跟一般角色的頭一樣），後頸的綁帶是扁平緞帶、尾端斜切（選 B） */
const HR=13.8,HC=-35,ff=n=>Math.round(n*10)/10;
const CIRC=`M${-HR},${HC} a${HR},${HR} 0 1 0 ${2*HR},0 a${HR},${HR} 0 1 0 ${-2*HR},0Z`;
/* 大人：只露眼睛的窗；小孩：露出整張臉 */
const WIN={front:'M-10,-39.5 Q0,-41 10,-39.5 L10,-30.5 Q0,-29.5 -10,-30.5Z',fq:'M-5.5,-39.5 Q4,-41 12.6,-39.5 L12.6,-30.5 Q4,-29.5 -5.5,-30.5Z',side:'M2,-39.5 Q8,-40.5 13.05,-39.5 A13.8,13.8 0 0 1 13.05,-30.5 Q8,-29.8 2,-30.5Z'};
const SEAM={front:'M-10,-30.5 Q0,-29.5 10,-30.5',fq:'M-5.5,-30.5 Q4,-29.5 12.6,-30.5',side:'M2,-30.5 Q8,-29.6 13.9,-30.5'};
const FACE={front:'M-10.6,-31 a10.6,10.2 0 1 0 21.2,0 a10.6,10.2 0 1 0 -21.2,0Z',fq:'M-7.4,-31 a10.2,10.2 0 1 0 20.4,0 a10.2,10.2 0 1 0 -20.4,0Z',side:'M12.4,-41 A13.8,13.8 0 0 1 8.3,-24 Q2,-22.5 2,-32 Q2,-41 12.4,-41Z'};
/* 扁平緞帶（尾端斜切） */
const ribbon=(x0,y0,ang,len,w,c)=>{const a=ang*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),nx=-dy*w/2,ny=dx*w/2,x1=x0+dx*len,y1=y0+dy*len,k=w*.9;
 return `<path d="M${ff(x0+nx)},${ff(y0+ny)} L${ff(x1+nx+dx*k)},${ff(y1+ny+dy*k)} L${ff(x1-nx)},${ff(y1-ny)} L${ff(x0-nx)},${ff(y0-ny)}Z" fill="${c}" stroke-width="1.4" stroke-linejoin="miter"/>`};
/* 後頸兩條緞帶：回傳 [畫在頭巾後面, 畫在頭巾前面]；正面看不到 */
const tails=(v,c)=>{if(v==='side'||v==='fq'){const x=v==='side'?-11.5:-10.5,y=-27,g=ribbon(x,y,112,15,4.6,c)+ribbon(x,y,132,13,4.6,c);return v==='fq'?[g,'']:['',g]}
 if(isBk(v))return ['',ribbon(0,-25,104,15,4.6,c)+ribbon(0,-25,76,15,4.6,c)];return ['','']};
/* 12-02 使用者選 D 圓頂斗笠、高度降為 2/3（蓋到額頭） */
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
const belt=c=>`<rect x="-9" y="-11.5" width="18" height="3" rx="1" fill="${c}" stroke-width="1"/>`;
/* 大人忍者（老師）：E／F／H 只露眼睛、D 斗笠＋遮口布 */
const ninja=(o={})=>{const k=o.k||pk(['E','E','F','H','D']),c=o.c||pk(NINC);return {top:'long',bottom:'pants',shirt:c,pants:c,boots:'#262a36',hair:c,hs:0,hat:o.hat??pk(HT[k]),skin:o.skin||pk([SKIN[0],SKIN[1],SKIN[2]]),belt:pk(['#5a5f70','#8a2f2f','#5a5f70']),plain:true}};
/* 小忍者學生：臉露出來，比大人小一點 */
const KC=['#3f5a8a','#4a4a6a','#3f6a6a','#6a4a7a'];
const ninK=(o={})=>{const i=o.i??ri(0,3),c=KC[i];return {top:'long',bottom:'pants',shirt:c,pants:c,boots:'#262a36',hair:c,hs:0,hat:HT.K[i],skin:o.skin||pk([SKIN[0],SKIN[1]]),belt:'#f0c040',s:.86,plain:true}};
const KIMC=['#6a7a9a','#8a6a4a','#5a7a5a','#9a5a4a','#7a6a8a','#a8885a','#c47a8a'],OBI=['#3a3550','#8a2f2f','#c9a45e','#2f4a3a'];
OUTFITS[N]=o=>{if(o.top)return o;
 o.skin=o.skin||pk([SKIN[0],SKIN[1],SKIN[1],SKIN[2]]);
 if(o.plain)return o;
 const k=r();
 if(k<.55){const n=ninK();Object.assign(o,n,{plain:undefined,s:(o.s||1)*.86,extra:o.extra});return o}
 if(k<.75){const n=ninja();Object.assign(o,n,{plain:undefined,extra:o.extra});return o}
 o.top='kimono';o.bottom='kimono';o.kim='B';o.shirt=o.shirt||pk(KIMC);o.obi=pk(OBI);o.pat=r()<.4?pk(['#f4eee2','#3a3550']):undefined;
 if(o.hat==null){const h=r();o.hat=h<.25?HT.kasa:h<.45?pk(HT.ker):-1}
 return o};
const P=(x,y,dir,view,pose,wear,o={},anim)=>act(x,y,dir,{view,pose,...wear,...o},anim);
const vil=(o={})=>({top:'kimono',bottom:'kimono',kim:'B',shirt:pk(KIMC),obi:pk(OBI),plain:true,...o});
const sh=(w,o=.14)=>`<ellipse cx="3" cy="1" rx="${w}" ry="${f(w*.18)}" fill="#3a4a30" opacity="${o}" ${NS_}/>`;
const glow=(x,y,rr,o=.35,col='#fff4c8')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${col}" opacity="${f(o*.5)}" ${NS_}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr*.55)}" fill="${col}" opacity="${f(o)}" ${NS_}/>`;
/* 故事、公會共用的角色 */
const teachO={...ninja({k:'F',c:'#353b5c',hat:HT.F[0],skin:SKIN[1]}),belt:'#5a5f70'};  /* 變身術老師（1B 灰布帶） */
const guardO={...ninja({k:'D',c:'#2e2e36',hat:HT.D[1],skin:SKIN[1]}),belt:'#5a5f70'};  /* 守門老師（1D 斗笠＋遮口布） */
const fanKidO={top:'long',bottom:'pants',shirt:'#6a4a7a',pants:'#6a4a7a',boots:'#262a36',hair:'#6a4a7a',hs:0,hat:HT.K[3],skin:SKIN[0],belt:'#f0c040',plain:true}; /* 團扇小忍者（2B） */
const janO={top:'kimono',bottom:'kimono',kim:'B',boots:'#4a3a2e',skin:SKIN[1],hair:'#eeeae0',hs:0,hat:HT.bun,shirt:'#5a6a7a',obi:'#8a2f2f',beard:'#eeeae0',plain:true}; /* 工友伯伯（3B） */
H.NIN25={teachO,guardO,fanKidO,janO};

/* ================= 3. 道具（拿在手上）、小狸貓（故事） ================= */
/* 團扇（2B：白底紅圓）、鐘槌 */
const fanW=`<g transform="rotate(-10)"><path d="M0,0 V12" stroke-width="2.4"/><circle cy="-6" r="9" fill="#fbf6ea"/><circle cy="-6" r="4.5" fill="#d84a3a" ${NS_}/></g>`;
const mallet=`<g transform="rotate(-20)"><path d="M0,10 V-6" stroke="${OL}" stroke-width="4"/><path d="M0,10 V-6" stroke="#c9a46a" stroke-width="2.2"/><rect x="-7" y="-12" width="14" height="7" rx="2" fill="#8a5a32"/></g>`;
/* 手的位置（原點在腳底、未翻轉）：照 art.js ARMS；道具畫在手上，往上移 6～8 讓手握在把手 */
const HANDP={hold:[13,-18],up:[21,-25],reach:[14,-18]};
/* 拿著道具的人：view 只用 side／fq（正面會蓋到臉），道具畫在人後面加上去 */
const holdP=(x,y,dir,view,pose,wear,art,o={},rot=0,dy=-7)=>{const [hx,hy]=HANDP[pose]||HANDP.hold,s=(wear.s||o.s||1),k=view==='fq'?-4:0;
 return act(x,y,dir,{view,pose,...wear,...o})+`<g transform="translate(${f(x+dir*(hx+k)*s)},${f(y+(hy+dy)*s)}) scale(${f(s*.8)}) rotate(${dir*rot})">${art}</g>`};

/* 小狸貓：A 一般狸貓、C 身體變成茶釜（4C）；頭上頂著變身葉子 */
function tanu(form='A',v='side',sad){const fq=v==='fq';let g='';const br='#8a6a4a',dk='#4a3a2e',lt='#e8d6b8';
 g+=`<ellipse cx="0" cy="1" rx="15" ry="3" fill="#000" opacity=".12" ${NS_}/>`;
 const tail=`<path d="M-11,-8 Q-21,-6 -21,2 Q-17,4 -11,-2Z" fill="${br}"/><path d="M-18,-6.5 L-15,-1 M-20,-2 L-17,1" stroke="${dk}" stroke-width="2"/>`;
 const head=y=>`<g transform="translate(${fq?2:6},${y})"><circle cx="-6" cy="-9" r="3.4" fill="${br}"/><circle cx="6" cy="-9" r="3.4" fill="${br}"/><circle r="10" fill="${br}"/><path d="M-9,1 Q-7,-6 -2,-3 Q0,-1 2,-3 Q7,-6 9,1 Q5,5 0,2 Q-5,5 -9,1Z" fill="${dk}" ${NS_}/><ellipse cx="${fq?0:3}" cy="4" rx="5" ry="3.6" fill="${lt}"/>`+
  (sad?`<path d="M-5,-1 h2.4 M2.6,-1 h2.4" stroke="#fff" stroke-width="1.2"/><path d="M-12,-2 q-3,-3 0,-6" fill="none" stroke="#a8d0ee" stroke-width="1.4"/>`:`<circle cx="-4" cy="-1" r="1.5" fill="#fff" ${NS_}/><circle cx="4" cy="-1" r="1.5" fill="#fff" ${NS_}/>`)+
  `<circle cx="${fq?0:4}" cy="3" r="1.4" fill="${OL}" ${NS_}/><g transform="translate(-1,-11) rotate(-15) scale(.42)"><path d="M0,15 Q-15,6 -12,-6 Q-8,-16 0,-19 Q8,-16 12,-6 Q15,6 0,15Z" fill="#6aa84a"/><path d="M0,15 V-16" stroke="#3f7a2f" stroke-width="2"/></g></g>`;
 if(form==='A')g+=tail+`<ellipse cx="0" cy="-8" rx="12" ry="9" fill="${br}"/><ellipse cx="2" cy="-5" rx="6" ry="5" fill="${lt}" ${NS_}/><path d="M-7,-1 v4 M-2,0 v4 M4,0 v4 M8,-1 v4" stroke="${dk}" stroke-width="3" stroke-linecap="round"/>`+head(-17);
 else g+=tail+`<path d="M-12,2 Q-15,-12 -10,-15 H10 Q15,-12 12,2Z" fill="#5a4a42"/><path d="M-14,-9 H14" stroke-width="2.2"/><path d="M12,-8 Q20,-10 19,-15" fill="none" stroke-width="2.6"/><path d="M-10,-15 Q0,-19 10,-15" fill="#6a5a52"/>`+head(-22);
 return g}
H.tanu25=tanu;

/* ================= 4. 物件與干擾物（12 種 × 4 個；原圖最長邊約 34） ================= */
/* 物件原圖（使用者 12-03 定案；忍者刀刀刃：刀柄＝3：1） */
const ART25={"shuri24":"<g transform=\"rotate(12)\"><path d=\"M0,-17 L4.5,-4.5 L17,0 L4.5,4.5 L0,17 L-4.5,4.5 L-17,0 L-4.5,-4.5Z\" fill=\"#8a909c\"/><path d=\"M0,-17 L4.5,-4.5 L0,0Z M17,0 L4.5,4.5 L0,0Z M0,17 L-4.5,4.5 L0,0Z M-17,0 L-4.5,-4.5 L0,0Z\" fill=\"#b8bec8\" stroke=\"none\"/><circle r=\"3.4\" fill=\"#fbf6ea\" stroke-width=\"1.2\"/></g>",
 "scroll24":"<g transform=\"rotate(-10)\"><path d=\"M-16,-10 H10 V12 H-16Z\" fill=\"#f2e4c0\"/><path d=\"M-10,-4 V8 M-4,-6 V6 M2,-4 V9\" stroke=\"#3a3436\" stroke-width=\"1.6\"/><rect x=\"8\" y=\"-13\" width=\"9\" height=\"28\" rx=\"4\" fill=\"#efe2c0\"/><rect x=\"10\" y=\"-16\" width=\"5\" height=\"34\" rx=\"2\" fill=\"#8a5a32\"/><rect x=\"-19\" y=\"-12\" width=\"4\" height=\"26\" rx=\"1.5\" fill=\"#8a5a32\"/></g>",
 "ken25":"<g transform=\"rotate(-40) translate(0,8)\"><path d=\"M-2.6,-2 V-26 L2.6,-20.5 V-2Z\" fill=\"#c8ced8\"/><path d=\"M1,-2 V-22.2 L2.6,-20.5 V-2Z\" fill=\"#f2f5f8\" stroke=\"none\"/><path d=\"M-2.6,-2 V-26 L-1.4,-24.7 V-2Z\" fill=\"#7a808c\" stroke=\"none\"/><path d=\"M-2.6,-2 V-26 L2.6,-20.5 V-2Z\" fill=\"none\"/><rect x=\"-6\" y=\"-2.6\" width=\"12\" height=\"3.6\" rx=\".6\" fill=\"#3a3550\"/><rect x=\"-2.6\" y=\"1\" width=\"5.2\" height=\"8\" rx=\"1.2\" fill=\"#2e2e36\"/><path d=\"M-2.6,2.5 l5.2,2 M2.6,2.5 l-5.2,2\" stroke=\"#8a2f2f\" stroke-width=\".9\"/><path d=\"M-2.6,5.5 l5.2,2 M2.6,5.5 l-5.2,2\" stroke=\"#8a2f2f\" stroke-width=\".9\"/><rect x=\"-3\" y=\"9\" width=\"6\" height=\"2.4\" rx=\"1\" fill=\"#8a909c\"/></g>",
 "fude25":"<g transform=\"rotate(-35)\"><rect x=\"-2.4\" y=\"-20\" width=\"4.8\" height=\"28\" rx=\"1.4\" fill=\"#c9b070\"/><path d=\"M-2.4,-12 h4.8 M-2.4,-2 h4.8\" stroke-width=\"1\"/><rect x=\"-2.8\" y=\"4\" width=\"5.6\" height=\"4\" fill=\"#e0b44a\"/><path d=\"M-3,8 Q-4,15 0,21 Q4,15 3,8Z\" fill=\"#fbf6ea\"/><path d=\"M-2.4,15 Q0,22 2.4,15 Q0,17 -2.4,15Z\" fill=\"#2e2e36\" stroke=\"none\"/></g>",
 "suzuri25":"<g transform=\"rotate(-8)\"><rect x=\"-12\" y=\"-17\" width=\"24\" height=\"34\" rx=\"3\" fill=\"#3a3a44\"/><path d=\"M-8,-13 H8 V-5 Q0,-1 -8,-5Z\" fill=\"#1e1e26\"/><rect x=\"-8\" y=\"-1\" width=\"16\" height=\"14\" rx=\"2\" fill=\"#4a4a56\" stroke=\"none\"/><g transform=\"translate(12,6) rotate(25)\"><rect x=\"-3\" y=\"-11\" width=\"6\" height=\"18\" rx=\"1\" fill=\"#222228\"/><rect x=\"-3\" y=\"-11\" width=\"6\" height=\"4\" fill=\"#e0b44a\"/></g></g>",
 "soro25":"<g transform=\"rotate(-12)\"><rect x=\"-17\" y=\"-11\" width=\"34\" height=\"22\" rx=\"2\" fill=\"#2e2e36\"/><rect x=\"-14\" y=\"-8\" width=\"28\" height=\"16\" fill=\"#e8dcc0\" stroke=\"none\"/><path d=\"M-14,-2 H14\" stroke-width=\"1.4\"/><path d=\"M-9,-8 V8\" stroke=\"#8a7a6a\" stroke-width=\"1\"/><circle cx=\"-9\" cy=\"-5\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><circle cx=\"-9\" cy=\"2\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><circle cx=\"-9\" cy=\"5\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><path d=\"M-3,-8 V8\" stroke=\"#8a7a6a\" stroke-width=\"1\"/><circle cx=\"-3\" cy=\"-5\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><circle cx=\"-3\" cy=\"2\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><circle cx=\"-3\" cy=\"5\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><path d=\"M3,-8 V8\" stroke=\"#8a7a6a\" stroke-width=\"1\"/><circle cx=\"3\" cy=\"-5\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><circle cx=\"3\" cy=\"2\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><circle cx=\"3\" cy=\"5\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><path d=\"M9,-8 V8\" stroke=\"#8a7a6a\" stroke-width=\"1\"/><circle cx=\"9\" cy=\"-5\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><circle cx=\"9\" cy=\"2\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/><circle cx=\"9\" cy=\"5\" r=\"1.9\" fill=\"#a8322a\" stroke-width=\"1\"/></g>",
 "maki25":"<path d=\"M0,-17 L3,-2 L0,1 L-3,-2Z\" fill=\"#6a6e7a\"/><path d=\"M-15,9 L-1,-1 L1,3Z M15,9 L1,-1 L-1,3Z M0,17 L-2.5,2 L2.5,2Z\" fill=\"#4a4e5a\"/><circle cy=\"0\" r=\"3\" fill=\"#9aa0aa\" stroke-width=\"1.1\"/>",
 "fuki25":"<g transform=\"rotate(-40)\"><rect x=\"-2.6\" y=\"-22\" width=\"5.2\" height=\"44\" rx=\"2\" fill=\"#a8c070\"/><path d=\"M-2.6,-8 h5.2 M-2.6,7 h5.2\" stroke-width=\"1.1\"/><g transform=\"translate(7,-12)\"><path d=\"M0,-8 V10\" stroke=\"#5a5e6a\" stroke-width=\"1.4\"/><path d=\"M0,5 l-2.4,5 h4.8Z\" fill=\"#c4473a\" stroke-width=\".9\"/></g></g>",
 "ha25":"<g transform=\"rotate(-20)\"><path d=\"M0,15 Q-15,6 -12,-6 Q-8,-16 0,-19 Q8,-16 12,-6 Q15,6 0,15Z\" fill=\"#6aa84a\"/><path d=\"M0,15 V-16 M0,4 L-7,-3 M0,4 L7,-3 M0,-4 L-6,-10 M0,-4 L6,-10\" fill=\"none\" stroke=\"#3f7a2f\" stroke-width=\"1.1\"/><path d=\"M0,15 V21\" stroke-width=\"2\"/></g>",
 "rin25":"<path d=\"M0,-18 Q-4,-14 0,-11\" fill=\"none\" stroke=\"#c4473a\" stroke-width=\"2.2\"/><circle cy=\"0\" r=\"11\" fill=\"#e8b830\"/><path d=\"M-11,0 H11\" stroke-width=\"1.4\"/><path d=\"M-3,4 h6 M0,4 v5\" stroke-width=\"1.4\"/><circle cx=\"-4\" cy=\"-5\" r=\"2.4\" fill=\"#fbe8a0\" stroke=\"none\"/><path d=\"M-2,-12 Q0,-16 2,-12\" stroke=\"#c4473a\" stroke-width=\"2\" fill=\"none\"/>",
 "ben25":"<path d=\"M-17,-8 Q0,-14 17,-8 L15,10 Q0,15 -15,10Z\" fill=\"#c8a868\"/><path d=\"M-14,-6 L-4,12 M-6,-10 L6,13 M4,-11 L13,8\" stroke=\"#a88848\" stroke-width=\"1\" fill=\"none\"/><path d=\"M-1,-12 L1,14\" stroke=\"#c4473a\" stroke-width=\"2.4\"/><path d=\"M1,-12 Q-6,-17 -8,-12 Q-4,-11 1,-12 Q7,-17 9,-12 Q5,-11 1,-12Z\" fill=\"#c4473a\" stroke-width=\"1\"/>",
 "fuda25":"<g transform=\"rotate(-8)\"><path d=\"M-10,-12 L0,-17 L10,-12 V16 H-10Z\" fill=\"#e0c48e\"/><circle cy=\"-11\" r=\"1.8\" fill=\"#8a5a32\" stroke=\"none\"/><path d=\"M0,-11 Q-6,-20 -2,-22 M0,-11 Q6,-20 2,-22\" fill=\"none\" stroke=\"#c4473a\" stroke-width=\"1.8\"/><path d=\"M-5,-2 L0,-6 L5,-2 L0,8Z\" fill=\"#c4473a\" stroke-width=\"1.2\"/><path d=\"M-6,12 h12\" stroke=\"#9a7a4a\" stroke-width=\"1.4\"/></g>"};
const DEC25={"starCk25":"<g transform=\"rotate(8)\"><path d=\"M0,-17L3,-5.2L14.7,-8.5L6,0L14.7,8.5L3,5.2L0,17L-3,5.2L-14.7,8.5L-6,0L-14.7,-8.5L-3,-5.2Z\" fill=\"#4a4f5c\"/><circle r=\"3.2\" fill=\"#fbf6ea\" stroke-width=\"1.1\"/></g>",
 "roll25":"<path d=\"M-15,-13 H15 V13 H-15Z\" fill=\"#f1e2b8\"/><path d=\"M-10,8 Q-6,0 -2,4 Q4,8 6,-2\" fill=\"none\" stroke=\"#8a6a3a\" stroke-width=\"1.6\" stroke-dasharray=\"2.4 2.4\"/><path d=\"M6,-7 L11,-2 M11,-7 L6,-2\" fill=\"none\" stroke=\"#d8413a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M-12,-6 Q-9,-11 -6,-6Z\" fill=\"#9a8a7a\" stroke-width=\"1\"/><rect x=\"-21\" y=\"-15\" width=\"7\" height=\"30\" rx=\"3.5\" fill=\"#e3cf9a\"/><rect x=\"14\" y=\"-15\" width=\"7\" height=\"30\" rx=\"3.5\" fill=\"#e3cf9a\"/><path d=\"M-17.5,-15 V15 M17.5,-15 V15\" fill=\"none\" stroke=\"#c9b078\" stroke-width=\"1.2\"/>",
 "bok25":"<g transform=\"rotate(-40) translate(0,8)\"><path d=\"M-2.6,-2 V-26 L2.6,-20.5 V-2Z\" fill=\"#a8703f\"/><path d=\"M1,-2 V-22.2 L2.6,-20.5 V-2Z\" fill=\"#c48a52\" stroke=\"none\"/><path d=\"M-2.6,-2 V-26 L-1.4,-24.7 V-2Z\" fill=\"#7a5030\" stroke=\"none\"/><path d=\"M-2.6,-2 V-26 L2.6,-20.5 V-2Z\" fill=\"none\"/><path d=\"M0,-2 V-23.5\" stroke=\"#7a5030\" stroke-width=\".8\"/><rect x=\"-6\" y=\"-2.6\" width=\"12\" height=\"3.6\" rx=\".6\" fill=\"#7a5030\"/><rect x=\"-2.6\" y=\"1\" width=\"5.2\" height=\"8\" rx=\"1.2\" fill=\"#8a5a32\"/><path d=\"M-2.6,4 h5.2 M-2.6,7 h5.2\" stroke=\"#5a3a20\" stroke-width=\"1\"/></g>",
 "brushW25":"<g transform=\"rotate(-35)\"><rect x=\"-2.4\" y=\"-20\" width=\"4.8\" height=\"30\" rx=\"1.4\" fill=\"#b08850\"/><rect x=\"-4\" y=\"9\" width=\"8\" height=\"10\" rx=\"1\" fill=\"#e8e0cc\"/><path d=\"M-4,13 h8\" stroke=\"#c8b8a0\" stroke-width=\"1\"/></g>",
 "kawa25":"<g transform=\"rotate(-8)\"><path d=\"M-14,-15 Q0,-19 14,-15 L12,15 Q0,11 -12,15Z\" fill=\"#3a3a44\"/><path d=\"M-13,-8 Q0,-12 13,-8 M-12.5,0 Q0,-4 12.5,0 M-12,8 Q0,4 12,8\" fill=\"none\" stroke=\"#5a5a66\" stroke-width=\"1\"/></g>",
 "beadT25":"<g transform=\"rotate(-12)\"><rect x=\"-19\" y=\"-12\" width=\"38\" height=\"24\" rx=\"5\" fill=\"#e8b040\"/><rect x=\"-16\" y=\"-9\" width=\"32\" height=\"18\" rx=\"3\" fill=\"#fbf6ea\" stroke=\"none\"/><path d=\"M-16,-5 H16\" stroke=\"#8a6a3a\" stroke-width=\"1\"/><circle cx=\"-9\" cy=\"-5\" r=\"2.2\" fill=\"#c4473a\" stroke-width=\"1\"/><circle cx=\"-4\" cy=\"-5\" r=\"2.2\" fill=\"#4a8ac4\" stroke-width=\"1\"/><circle cx=\"6\" cy=\"-5\" r=\"2.2\" fill=\"#5aa05a\" stroke-width=\"1\"/><path d=\"M-16,0 H16\" stroke=\"#8a6a3a\" stroke-width=\"1\"/><circle cx=\"-7\" cy=\"0\" r=\"2.2\" fill=\"#4a8ac4\" stroke-width=\"1\"/><circle cx=\"-2\" cy=\"0\" r=\"2.2\" fill=\"#5aa05a\" stroke-width=\"1\"/><circle cx=\"8\" cy=\"0\" r=\"2.2\" fill=\"#c4473a\" stroke-width=\"1\"/><path d=\"M-16,5 H16\" stroke=\"#8a6a3a\" stroke-width=\"1\"/><circle cx=\"-5\" cy=\"5\" r=\"2.2\" fill=\"#5aa05a\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"5\" r=\"2.2\" fill=\"#c4473a\" stroke-width=\"1\"/><circle cx=\"10\" cy=\"5\" r=\"2.2\" fill=\"#4a8ac4\" stroke-width=\"1\"/></g>",
 "hishi25":"<path d=\"M-17,-2 Q-10,-6 -5,-3 Q0,-9 5,-3 Q10,-6 17,-2 Q10,0 6,2 Q4,10 0,12 Q-4,10 -6,2 Q-10,0 -17,-2Z\" fill=\"#4a2e22\"/><path d=\"M-3,4 Q0,7 3,4\" fill=\"none\" stroke=\"#7a5040\" stroke-width=\"1\"/><path d=\"M0,12 V16\" stroke-width=\"2\"/>",
 "take25":"<g transform=\"rotate(-40)\"><rect x=\"-2.6\" y=\"-22\" width=\"5.2\" height=\"44\" rx=\"2\" fill=\"#a8c070\"/><path d=\"M-2.6,-8 h5.2 M-2.6,7 h5.2\" stroke-width=\"1.1\"/></g>",
 "momi25":"<path d=\"M0,-18L4.1,-7.7L15.2,-6.9L6.7,0.2L9.4,10.9L0,5L-9.4,10.9L-6.7,0.2L-15.2,-6.9L-4.1,-7.7Z\" fill=\"#7ab04a\"/><path d=\"M0,-2 L0,-17 M0,-2 L-15,-7 M0,-2 L15,-7 M0,-2 L-9,10 M0,-2 L9,10\" stroke=\"#4a8030\" stroke-width=\"1\" fill=\"none\"/><path d=\"M0,-2 V18\" stroke-width=\"2\"/>",
 "ball25":"<circle cy=\"0\" r=\"11\" fill=\"#e0b44a\"/><circle cx=\"-4\" cy=\"-4\" r=\"3\" fill=\"#fbe8a0\" stroke=\"none\"/><path d=\"M-11,0 Q0,5 11,0\" fill=\"none\" stroke=\"#b08820\" stroke-width=\"1.2\"/>",
 "box25":"<rect x=\"-17\" y=\"-10\" width=\"34\" height=\"22\" rx=\"2\" fill=\"#c99a5b\"/><rect x=\"-17\" y=\"-13\" width=\"34\" height=\"6\" rx=\"1.5\" fill=\"#a8703f\"/><path d=\"M-10,-10 V12 M10,-10 V12\" stroke=\"#9a6a42\" stroke-width=\"1\"/>",
 "blank25":"<g transform=\"rotate(-8)\"><path d=\"M-10,-12 L0,-17 L10,-12 V16 H-10Z\" fill=\"#e0c48e\"/><circle cy=\"-11\" r=\"1.8\" fill=\"#8a5a32\" stroke=\"none\"/><path d=\"M0,-11 Q-6,-20 -2,-22 M0,-11 Q6,-20 2,-22\" fill=\"none\" stroke=\"#c4473a\" stroke-width=\"1.8\"/></g>"};
Object.assign(ART,ART25);
Object.assign(DECOY,DEC25);
const OLD={shuri24:{id:'shuri24',name:'手裡劍',short:'手裡劍',r:15,rot:30},scroll24:{id:'scroll24',name:'忍術卷軸',short:'卷軸',r:15,rot:12}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const tr='tr25',md='md25',sv='sv25',wN='wN25',wS='wS25',eN='eN25',eS='eS25';
const TYPES=[
 old('shuri24',[eN,md,tr,sv]),old('scroll24',[tr,wN,md,sv]),
 {id:'ken25',name:'忍者刀',short:'忍者刀',r:16,rot:20,regions:[md,eN,sv,wS]},
 {id:'fude25',name:'毛筆',short:'毛筆',r:15,rot:20,regions:[tr,wN,md,eS]},
 {id:'suzuri25',name:'硯台',short:'硯台',r:15,rot:10,regions:[tr,eN,sv,md]},
 {id:'soro25',name:'算盤',short:'算盤',r:16,rot:10,regions:[tr,eN,md,wS]},
 {id:'maki25',name:'撒菱',short:'撒菱',r:15,rot:30,regions:[sv,eS,md,wN]},
 {id:'fuki25',name:'吹箭筒',short:'吹箭筒',r:16,rot:15,regions:[eN,md,wS,sv]},
 {id:'ha25',name:'變身葉子',short:'葉子',r:14,rot:20,regions:[wN,wS,md,sv]},
 {id:'rin25',name:'訓練鈴鐺',short:'鈴鐺',r:14,rot:12,regions:[md,sv,eS,tr]},
 {id:'ben25',name:'竹皮便當',short:'便當',r:15,rot:10,regions:[eS,sv,wS,md]},
 {id:'fuda25',name:'畢業木牌',short:'木牌',r:15,rot:12,regions:[sv,eS,tr,wN]}];
LEVELS[N].types=TYPES;
/* BORROW：不借（照第 24 關） */

/* ================= 5. 地形（地面層） ================= */
/* 西：變身術課的池塘；南：障礙場的水溝（繩橋、踏石）、走水面的池子 */
const POND={cx:690,cy:1235,rx:150,ry:76},SPOND={cx:1690,cy:2075,rx:140,ry:62};
const DT=chaikin([[880,1905],[1050,1880],[1250,1905],[1450,1880],[1610,1900],[1760,1890]],3);
const dSeg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)};
const ditchD=(x,y)=>{let m=1e9;for(let i=1;i<DT.length;i++){const d=dSeg(x,y,DT[i-1],DT[i]);if(d<m)m=d}return m};
const ditchY=x=>{for(let i=1;i<DT.length;i++){const a=DT[i-1],b=DT[i];if(x>=a[0]&&x<=b[0])return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return 1895};
const ROPEB={x:1150},STONES={x:1500},MAINB={x:1340};
const onCross=(x,y)=>[ROPEB.x,STONES.x,MAINB.x].some(bx=>Math.abs(x-bx)<40&&Math.abs(y-ditchY(bx))<34);
const inE=(x,y,P,k=1)=>((x-P.cx)/(P.rx*k))**2+((y-P.cy)/(P.ry*k))**2<1;
const isWater=(x,y)=>inE(x,y,POND)||inE(x,y,SPOND)||(!onCross(x,y)&&x>860&&x<1780&&ditchD(x,y)<24);
WATERFN[N]=isWater;
/* 操場（大片泥土地＋白色跑道線） */
const FIELD={cx:1350,cy:1340,rx:440,ry:205};
const inField=(x,y,k=1)=>inE(x,y,FIELD,k);
const PATHS=[
 [[1350,2470],[1345,2250],[MAINB.x,1895],[1350,1600]],                          /* 校門 → 主橋 → 操場 */
 [[1350,1135],[1350,1060]],                                                      /* 操場 → 校舍 */
 [[1000,1340],[860,1330],[700,1340],[560,1380]],                                 /* 操場 → 西：池塘 */
 [[1700,1300],[1860,1260],[2000,1240],[2200,1220]],                              /* 操場 → 東：靶場 */
 [[1345,2250],[1100,2230],[880,2180],[620,2120]],[[1345,2250],[1600,2240],[1860,2180],[2120,2120]], /* 南：障礙場東西 */
 [[1050,1000],[900,860],[760,760]],[[1650,1000],[1800,860],[1960,780]]];          /* 校舍兩側往北 */
function ground(){let s='';const S=H.SCENES[N],GX=S.x0-520,GW=S.x1-S.x0+1040;
 s+=`<defs><linearGradient id="sky25" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6aaee4"/><stop offset=".55" stop-color="#a8d4f0"/><stop offset="1" stop-color="#e8f2e8"/></linearGradient></defs>`;
 s+=`<style>.fl25{animation:fl25 2.2s ease-in-out infinite;transform-origin:0 0}@keyframes fl25{0%,100%{transform:skewY(0)}50%{transform:skewY(5deg) scaleX(.94)}}.bl25{animation:bl25 3.2s ease-in-out infinite;transform-origin:0 -96px}@keyframes bl25{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}.ring25 .bl25{animation:ring25 .42s ease-in-out 6}@keyframes ring25{0%,100%{transform:rotate(0)}25%{transform:rotate(-16deg)}75%{transform:rotate(16deg)}}.rw25{animation:rw25 1.6s ease-in-out infinite}@keyframes rw25{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}</style>`;
 s+=`<rect x="${GX}" y="-1400" width="${GW}" height="1000" fill="#6aaee4" ${NS_}/><rect x="${GX}" y="-400" width="${GW}" height="880" fill="url(#sky25)" ${NS_}/>`;
 /* 早上的太陽（東邊）＋白雲 */
 s+=glow(2020,170,150,.4,'#fffbe0')+`<circle cx="2020" cy="170" r="50" fill="#fff6c8" ${NS_}/>`;
 const cloud=(x,y,k)=>`<g transform="translate(${x},${y}) scale(${k})" fill="#fff" ${NS_} opacity=".92"><ellipse cx="0" cy="0" rx="90" ry="16"/><ellipse cx="-30" cy="-10" rx="40" ry="18"/><ellipse cx="34" cy="-8" rx="46" ry="16"/></g>`;
 [[650,120,1.2],[1150,60,1],[1650,140,1.3],[2450,60,1],[250,70,1.1],[1400,230,.8]].forEach(([x,y,k])=>s+=cloud(x,y,k));
 /* 遠山（藍綠兩層）＋山腰的松林 */
 const mtn=(x,y,w,hh,col)=>`<path d="M${x-w},${y} Q${f(x-w*.45)},${f(y-hh*.55)} ${f(x-w*.12)},${f(y-hh*.95)} Q${x},${y-hh-6} ${f(x+w*.14)},${f(y-hh*.92)} Q${f(x+w*.5)},${f(y-hh*.5)} ${x+w},${y}Z" fill="${col}"/>`;
 [[200,400,320,220],[760,400,360,260],[1380,400,340,230],[1960,400,380,250],[2560,400,320,200],[-260,400,300,180]].forEach(([x,y,w,hh])=>s+=`<g opacity=".7">${mtn(x,y,w,hh,'#8ab0c8')}</g>`);
 [[480,470,320,190],[1050,470,300,170],[1640,470,340,200],[2260,470,320,180],[-80,470,300,160]].forEach(([x,y,w,hh])=>s+=mtn(x,y,w,hh,'#7aa070'));
 for(let i=0;i<46;i++){const x=sr(GX,GX+GW),y=sr(380,470);s+=`<path d="M${f(x)},${f(y-26)} l9,16 h-4 l7,12 h-24 l7,-12 h-4Z" fill="${pk(['#4f7a4a','#5a8a50'])}" stroke-width="1.4"/>`}
 s+=`<rect x="${GX}" y="455" width="${GW}" height="30" fill="#7aa070" ${NS_}/>`;
 /* 地面（早上的草地） */
 s+=`<path d="M${GX},478 Q600,462 1000,474 Q1400,460 1800,472 Q2200,460 ${GX+GW},474 V${S.y1+600} H${GX}Z" fill="${GR}"/>`;
 for(let i=0;i<110;i++){const x=sr(GX,GX+GW),y=sr(520,S.y1+300);s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sr(40,120))}" ry="${f(sr(10,24))}" fill="${pk([GR2,'#b4d088','#9cc070'])}" ${NS_} opacity=".75"/>`}
 /* 校舍前的石板廣場 */
 s+=`<path d="M960,1010 Q1350,990 1740,1010 L1760,1110 Q1350,1130 940,1110Z" fill="#d8d0bc" stroke-width="1.6"/>`;
 for(let x=980;x<1740;x+=56)s+=`<path d="M${x},1012 L${x-8},1112" stroke="#bfb6a0" stroke-width="1.2"/>`;
 /* 操場：泥土地＋白色跑道線 */
 s+=`<ellipse cx="${FIELD.cx}" cy="${FIELD.cy}" rx="${FIELD.rx+10}" ry="${FIELD.ry+10}" fill="${DIRT2}" ${NS_}/><ellipse cx="${FIELD.cx}" cy="${FIELD.cy}" rx="${FIELD.rx}" ry="${FIELD.ry}" fill="${DIRT}"/>`;
 s+=`<ellipse cx="${FIELD.cx}" cy="${FIELD.cy}" rx="${FIELD.rx-50}" ry="${FIELD.ry-40}" fill="none" stroke="#fbf6ea" stroke-width="4" ${NS_} opacity=".9"/><ellipse cx="${FIELD.cx}" cy="${FIELD.cy}" rx="${FIELD.rx-90}" ry="${FIELD.ry-75}" fill="none" stroke="#fbf6ea" stroke-width="3" ${NS_} opacity=".7"/>`;
 for(let i=0;i<40;i++){const a=sr(0,6.28),k=sr(.1,.95);s+=`<ellipse cx="${f(FIELD.cx+Math.cos(a)*FIELD.rx*k)}" cy="${f(FIELD.cy+Math.sin(a)*FIELD.ry*k)}" rx="${f(sr(10,26))}" ry="${f(sr(3,6))}" fill="#c8b082" opacity=".5" ${NS_}/>`}
 /* 小路（踩實的泥土，不畫框線） */
 PATHS.forEach((pts,k)=>{const dd='M'+chaikin(pts,3).map(p=>p.map(f).join(',')).join(' L');s+=`<path d="${dd}" fill="none" stroke="${DIRT2}" stroke-width="${k===0?70:50}" stroke-linecap="round" stroke-linejoin="round" opacity=".75" ${NS_}/><path d="${dd}" fill="none" stroke="${DIRT}" stroke-width="${k===0?58:40}" stroke-linecap="round" stroke-linejoin="round" ${NS_}/>`});
 /* 池塘（西：變身術課）＋荷葉 */
 const pond=(P,c)=>`<ellipse cx="${P.cx}" cy="${P.cy}" rx="${P.rx+8}" ry="${P.ry+6}" fill="#b8a888"/><ellipse cx="${P.cx}" cy="${P.cy}" rx="${P.rx}" ry="${P.ry}" fill="${c}"/><ellipse cx="${P.cx-20}" cy="${P.cy-14}" rx="${P.rx-50}" ry="${P.ry-36}" fill="#bfe4ee" opacity=".6" ${NS_}/>`;
 s+=pond(POND,'#7cbccc');
 [[-90,10],[60,-24],[100,20],[-30,-40],[20,36]].forEach(([dx,dy])=>s+=`<path d="M${POND.cx+dx},${POND.cy+dy} m-13,0 a13,7 0 1 0 26,0 a13,7 0 1 0 -26,0" fill="#6aa84a" stroke-width="1.4"/><path d="M${POND.cx+dx},${POND.cy+dy} l10,-4" stroke="#3f7a2f" stroke-width="1.2"/>`);
 s+=`<circle cx="${POND.cx-30}" cy="${POND.cy-40}" r="4" fill="#f4b6c8" stroke-width="1.2"/>`;
 /* 南：障礙場的水溝（兩端畫到場外）＋繩橋、踏石、主橋 */
 const dD='M'+[[GX,1915],...DT,[GX+GW,1890]].map(p=>p.map(f).join(',')).join(' L');
 s+=`<path d="${dD}" fill="none" stroke="${OL}" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/><path d="${dD}" fill="none" stroke="#7cbccc" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/><path d="${dD}" fill="none" stroke="#bfe4ee" stroke-width="12" stroke-dasharray="30 40" opacity=".7" ${NS_}/>`;
 s+=pond(SPOND,'#7cbccc');
 /* 主橋（木頭平橋） */
 {const x=MAINB.x,y=ditchY(x);s+=`<rect x="${x-46}" y="${y-30}" width="92" height="60" rx="4" fill="${WOOD2}"/>`;for(let i=-36;i<=36;i+=12)s+=`<path d="M${x-46},${y+i*.8} h92" stroke="#9a6a42" stroke-width="1.2"/>`;s+=`<path d="M${x-46},${y-30} V${y+30} M${x+46},${y-30} V${y+30}" stroke="#8a2f2f" stroke-width="5"/>`}
 /* 繩橋（兩根柱子＋繩子＋木板） */
 {const x=ROPEB.x,y=ditchY(x);s+=`<path d="M${x-30},${y-36} Q${x},${y-20} ${x+30},${y-36} M${x-30},${y+30} Q${x},${y+44} ${x+30},${y+30}" fill="none" stroke="#c9a46a" stroke-width="3"/>`;
  for(let i=-24;i<=24;i+=8)s+=`<rect x="${x-24}" y="${y+i-3}" width="48" height="6" rx="1" fill="${WOOD2}" stroke-width="1.2"/>`;
  [[-30,-36],[30,-36],[-30,30],[30,30]].forEach(([dx,dy])=>s+=`<rect x="${x+dx-4}" y="${y+dy-20}" width="8" height="24" fill="${WOOD}"/>`)}
 /* 踏石 */
 {const x=STONES.x,y=ditchY(x);[[-6,-26],[6,-8],[-4,10],[8,28]].forEach(([dx,dy])=>s+=`<ellipse cx="${x+dx}" cy="${y+dy}" rx="16" ry="9" fill="#a8a294"/>`)}
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round">${s}</g>`}

/* ================= 6. 佈景美術 ================= */
function pine25(k=1){return `<g transform="scale(${f(k)})">`+sh(34,.16)+`<rect x="-6" y="-52" width="12" height="52" fill="#8a5a3a"/>`+
 [[0,-40,46,30],[0,-66,38,28],[0,-90,28,26]].map(([x,y,w,h])=>`<path d="M${x-w},${y} Q${x-w*.3},${y-h*.5} ${x},${y-h} Q${x+w*.3},${y-h*.5} ${x+w},${y} Q${x},${y-8} ${x-w},${y}Z" fill="#4f8a4a"/>`).join('')+
 `<path d="M-24,-46 q10,-6 18,-2 M6,-72 q10,-4 16,0" fill="none" stroke="#6aa860" stroke-width="2"/></g>`}
function bamboo25(k=1){let s=`<g transform="scale(${f(k)})">`+sh(20,.14);
 [[-10,-96,0],[0,-110,1],[10,-90,2]].forEach(([x,h,i])=>{const c=['#7aaa4a','#8aba52','#6f9e44'][i];s+=`<rect x="${x-3}" y="${h}" width="6" height="${-h}" fill="${c}" stroke-width="1.4"/>`;for(let y=h+22;y<-4;y+=24)s+=`<path d="M${x-3},${y} h6" stroke-width="1.2"/>`});
 s+=`<path d="M-2,-104 Q-20,-110 -28,-98 Q-18,-100 -4,-96Z M4,-98 Q22,-106 30,-94 Q18,-94 6,-90Z M-12,-80 Q-28,-82 -32,-70 Q-22,-74 -12,-74Z M12,-74 Q28,-76 30,-64 Q22,-68 12,-68Z" fill="#9ac85a" stroke-width="1.2"/>`;
 return s+`</g>`}
function rock25(k=1){return `<g transform="scale(${f(k)})">`+sh(30,.16)+`<path d="M-30,0 L-26,-18 L-12,-30 L6,-34 L22,-24 L30,-8 L28,0Z" fill="#a8a294"/><path d="M6,-34 L22,-24 L30,-8 L28,0 H10 L14,-18Z" fill="#908a7e" ${NS_}/><path d="M-12,-30 L-4,-16 L14,-18" fill="none" stroke="#7a7468" stroke-width="1.4"/></g>`}
const hay25=()=>sh(28)+`<path d="M-26,0 Q-28,-32 0,-42 Q28,-32 26,0Z" fill="${THATCH}"/><path d="M-22,-10 Q0,-16 22,-10 M-24,-22 Q0,-28 24,-22" fill="none" stroke="${THATCH2}" stroke-width="1.6"/><path d="M-10,-36 l-4,-8 M0,-42 v-8 M10,-36 l4,-8" stroke="${THATCH2}" stroke-width="1.6"/>`;
const lantern25=()=>sh(12)+`<rect x="-5" y="-6" width="10" height="6" fill="#a8a294"/><rect x="-3" y="-26" width="6" height="20" fill="#a8a294"/><path d="M-12,-26 H12 L8,-36 H-8Z" fill="#a8a294"/><rect x="-8" y="-46" width="16" height="10" fill="#bcb6a8"/><rect x="-4" y="-44" width="8" height="6" fill="#efe6c8" stroke-width="1"/><path d="M-14,-46 L0,-58 L14,-46Z" fill="#a8a294"/>`;
const wood25=()=>sh(30)+[[-18,-6],[0,-6],[18,-6],[-9,-20],[9,-20],[0,-34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#b88454"/><circle cx="${x}" cy="${y}" r="4.6" fill="#d9b080" stroke-width="1"/>`).join('');
/* 校舍（兩層、白牆木柱、瓦屋頂；窗邊看得到上課的小忍者） */
function school25(){let s=sh(270,.16);const kidHead=(x,y,c,face=1)=>`<circle cx="${x}" cy="${y}" r="8" fill="${pk([SKIN[0],SKIN[1]])}" stroke-width="1.4"/><path d="M${x-8.4},${y+1} Q${x-9},${y-10} ${x},${y-10} Q${x+9},${y-10} ${x+8.4},${y+1} Q${x+6},${y-5} ${x},${y-5.6} Q${x-6},${y-5} ${x-8.4},${y+1}Z" fill="${c}" stroke-width="1.4"/>`+(face?`<circle cx="${x-2.6}" cy="${y-1}" r="1.1" fill="${OL}" ${NS_}/><circle cx="${x+2.6}" cy="${y-1}" r="1.1" fill="${OL}" ${NS_}/>`:'');
 /* 石基 */
 s+=`<rect x="-280" y="-22" width="560" height="22" fill="#a8a294"/>`+[-240,-160,-80,0,80,160,240].map(x=>`<path d="M${x},-22 v22" stroke="#8a8478" stroke-width="1.4"/>`).join('');
 /* 一樓 */
 s+=`<rect x="-260" y="-150" width="520" height="128" fill="${PLAST}"/>`;
 [-260,-195,-130,-65,0,65,130,195,260].forEach(x=>s+=`<path d="M${x},-150 V-22" stroke="${DKW}" stroke-width="5"/>`);
 s+=`<path d="M-260,-60 H260" stroke="${DKW}" stroke-width="3"/>`;
 /* 一樓窗戶（上課中：小忍者的頭） */
 [-227,-162,-97,97,162,227].forEach((x,i)=>{s+=`<rect x="${x-26}" y="-134" width="52" height="62" fill="#ffe8b0" stroke-width="1.6"/>`+kidHead(x-11,-96,KC[i%4])+kidHead(x+11,-94,KC[(i+1)%4])+`<path d="M${x-26},-84 h52" stroke="${DKW}" stroke-width="3"/><path d="M${x},-134 v62" stroke-width="1.2"/>`});
 /* 正中間大門（拉門打開） */
 s+=`<rect x="-46" y="-134" width="92" height="112" fill="#5a3e2a"/><rect x="-46" y="-134" width="30" height="112" fill="#e8dcc0" stroke-width="1.4"/><rect x="16" y="-134" width="30" height="112" fill="#e8dcc0" stroke-width="1.4"/>`+glow(0,-70,40,.25);
 /* 一樓屋簷 */
 s+=`<path d="M-292,-142 L-252,-188 H252 L292,-142 Q0,-150 -292,-142Z" fill="${TILE}"/>`;for(let x=-280;x<280;x+=16)s+=`<path d="M${x},-144 L${f(x*.9)},-186" stroke="#3f4a5e" stroke-width="1.2"/>`;
 /* 二樓 */
 s+=`<rect x="-200" y="-268" width="400" height="84" fill="${PLAST}"/>`;
 [-200,-120,-40,40,120,200].forEach(x=>s+=`<path d="M${x},-268 V-184" stroke="${DKW}" stroke-width="4"/>`);
 [-160,-80,0,80,160].forEach((x,i)=>{s+=`<rect x="${x-26}" y="-254" width="52" height="46" fill="#ffe8b0" stroke-width="1.6"/>`;
  if(i===2)s+=`<rect x="${x-18}" y="-246" width="36" height="20" fill="#3f5a4a" stroke-width="1.2"/><g transform="translate(${x},-236) scale(.36)">${ART25.shuri24}</g>`;
  else s+=kidHead(x-10,-226,KC[(i+2)%4])+kidHead(x+11,-224,KC[(i+3)%4],i%2)});
 /* 大屋頂（入母屋）＋屋脊兩端的捲紋 */
 s+=`<path d="M-250,-262 L-170,-342 H170 L250,-262 Q0,-276 -250,-262Z" fill="${TILE}"/>`;for(let x=-240;x<240;x+=16)s+=`<path d="M${x},-264 L${f(x*.7)},-340" stroke="#3f4a5e" stroke-width="1.2"/>`;
 s+=`<path d="M-174,-344 H174" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M-174,-344 H174" stroke="#6a7488" stroke-width="6" stroke-linecap="round"/><path d="M-178,-344 q-10,-12 -4,-22 M178,-344 q10,-12 4,-22" fill="none" stroke="#6a7488" stroke-width="5"/>`;
 /* 山牆上的校徽（手裡劍，圓框；不寫字） */
 s+=`<circle cx="0" cy="-300" r="20" fill="${PLAST}"/><g transform="translate(0,-300) scale(.62)">${ART25.shuri24}</g>`;
 return s}
/* 鐘樓（工友伯伯敲鐘） */
const bell25=()=>{let s=sh(50,.15);const P2=(a,b,c,d)=>`<path d="M${a},${b} L${c},${d}" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M${a},${b} L${c},${d}" stroke="${WOOD}" stroke-width="6" stroke-linecap="round"/>`;
 s+=`<rect x="-46" y="-12" width="92" height="12" fill="#a8a294"/>`+P2(-36,-12,-30,-120)+P2(36,-12,30,-120)+P2(-34,-60,34,-60);
 s+=`<path d="M-56,-114 L-34,-146 H34 L56,-114 Q0,-120 -56,-114Z" fill="${TILE}"/>`;
 s+=`<g class="bl25"><path d="M0,-118 V-104" stroke-width="2"/><path d="M-16,-70 Q-18,-100 0,-104 Q18,-100 16,-70 Z" fill="#8a7a4a"/><path d="M-17,-74 H17 M-14,-90 H14" stroke="#6a5a30" stroke-width="2"/></g>`;
 s+=`<path d="M20,-116 V-90 M44,-116 V-90" stroke="#c9a46a" stroke-width="1.6"/><rect x="18" y="-92" width="34" height="8" rx="3" fill="#b88454"/>`;
 return s};
/* 12-03e：旗子手裡劍改成七彩條紋＋立體（使用者選 C） */
const RBSHU25=()=>{const SP='M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5Z',RB=['#e8453c','#f39a2b','#f5d23a','#4cb050','#3b8fe0','#4a55b8','#9a4fc0'];
 return `<g transform="rotate(12)"><defs><clipPath id="rbc25"><path d="${SP}"/></clipPath></defs><path d="${SP}" transform="translate(1.8,2)" fill="#000" opacity=".4" ${NS_}/><g clip-path="url(#rbc25)" transform="rotate(-12)">${RB.map((c,i)=>`<rect x="-20" y="${f(-18+i*36/7)}" width="40" height="${f(36/7+.3)}" fill="${c}" ${NS_}/>`).join('')}</g><path d="M0,0 L5,-5 L0,-18Z M0,0 L5,5 L18,0Z M0,0 L-5,5 L0,18Z M0,0 L-5,-5 L-18,0Z" fill="#000" opacity=".22" ${NS_}/><path d="${SP}" fill="none" stroke-width="1.6"/><circle r="3.6" fill="#fbf6ea" stroke-width="1.3"/></g>`};
/* 升旗台（白旗上七彩手裡劍，旗子會飄） */
const flag25=()=>sh(40)+`<rect x="-34" y="-16" width="68" height="16" fill="#a8a294"/><rect x="-24" y="-28" width="48" height="12" fill="#bcb6a8"/><path d="M0,-28 V-196" stroke="${OL}" stroke-width="5"/><path d="M0,-28 V-196" stroke="#e8e0d0" stroke-width="3"/><circle cx="0" cy="-198" r="4" fill="#e0b44a"/>`+
 `<g transform="translate(2,-192)"><g class="fl25"><path d="M0,0 Q29,-7 58,0 L58,40 Q29,33 0,40Z" fill="#fbf6ea"/><g transform="translate(29,19) scale(.9)">${RBSHU25()}</g></g></g>`;
/* 校門（兩根柱子＋小屋頂＋手裡劍門牌，不寫字） */
const gate25=()=>sh(100,.14)+`<path d="M-86,0 V-140 M86,0 V-140" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="M-86,0 V-140 M86,0 V-140" stroke="${WOOD}" stroke-width="9"/><path d="M-100,-136 L-80,-160 H80 L100,-136 Q0,-142 -100,-136Z" fill="${TILE}"/><path d="M-86,-118 H86" stroke="${OL}" stroke-width="9"/><path d="M-86,-118 H86" stroke="${WOOD2}" stroke-width="5"/>`+
 `<rect x="-24" y="-112" width="48" height="30" rx="3" fill="#3a3550"/><g transform="translate(0,-97) scale(.5)">${ART25.shuri24}</g>`;
/* 戶外書道課（矮桌、白紙、黑板畫著手裡劍；小忍者跪坐寫字——手上的筆是干擾，不是物件） */
const brushD=(x,y,rot=-30)=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(.36)">${DEC25.brushW25}</g>`;
const desk=(x,y)=>`<rect x="${x-24}" y="${y-14}" width="48" height="8" rx="2" fill="#b88454"/><path d="M${x-20},${y-6} v6 M${x+20},${y-6} v6" stroke="${DKW}" stroke-width="3"/><rect x="${x-14}" y="${y-18}" width="22" height="5" fill="#fbf6ea" stroke-width="1"/><path d="M${x-10},${y-16} h12" stroke="#2e2e36" stroke-width="1.2"/>`;
const callig25=()=>{let s=sh(110,.14);
 s+=`<path d="M-104,0 L-96,-86 M-60,0 L-68,-86" stroke="${DKW}" stroke-width="4"/><rect x="-118" y="-96" width="78" height="54" rx="2" fill="#3f5a4a"/><g transform="translate(-79,-70) scale(.6)">${ART25.shuri24.replace('#8a909c','none').replace('#b8bec8','none').replace(/stroke-width="1.2"/,'')}</g>`;
 s+=P(-124,0,1,'side','reach',ninja({k:'F',c:'#3a3f52'}),{},'nod');
 [[-10,0],[54,0],[118,0]].forEach(([x,y],i)=>{s+=P(x-4,y-2,1,'side','sit',ninK({i}),{legs:'sit',mood:i===1?0:3})+desk(x+20,y)+brushD(x+12,y-30,-20)});
 return s};
/* 算盤課（老師拿著算盤樣子的彩珠玩具教數數——那個是干擾） */
const abacus25=()=>{let s=sh(90,.14);
 s+=`<rect x="-70" y="-30" width="140" height="10" rx="2" fill="#b88454"/><path d="M-62,-20 v20 M62,-20 v20" stroke="${DKW}" stroke-width="3"/>`;
 s+=`<g transform="translate(-30,-34) scale(.5)">${DEC25.beadT25}</g><g transform="translate(26,-34) scale(.5)">${DEC25.beadT25}</g>`;
 s+=P(-30,-24,1,'fq','hold',ninK({i:0}),{legs:'sit',mood:3})+P(26,-24,-1,'fq','hold',ninK({i:2}),{legs:'sit',mood:1});
 s+=holdP(96,0,-1,'fq','up',ninja({k:'H',c:'#353b5c'}),DEC25.beadT25,{mood:2},0,-4);
 return s};
/* 靶場：稻草圓靶（插著手裡劍） */
const target25=()=>sh(24)+`<path d="M-12,0 L0,-52 L12,0" fill="none" stroke="${WOOD}" stroke-width="5"/><circle cx="0" cy="-66" r="26" fill="${THATCH}"/><circle cx="0" cy="-66" r="18" fill="#fbf6ea" stroke-width="1.6"/><circle cx="0" cy="-66" r="11" fill="#c4473a" stroke-width="1.4"/><circle cx="0" cy="-66" r="4" fill="#fbf6ea" stroke-width="1"/>`+
 [[9,-72],[-12,-58]].map(([x,y])=>`<g transform="translate(${x},${y}) scale(.3)">${DEC25.starCk25}</g>`).join('');
/* 木刀架（練習用木刀——干擾物的樣子） */
const rackW25=()=>sh(34)+`<rect x="-34" y="-58" width="68" height="10" rx="2" fill="${WOOD2}"/><rect x="-34" y="-14" width="68" height="14" rx="2" fill="${WOOD2}"/><path d="M-30,-48 V-14 M30,-48 V-14" stroke="${DKW}" stroke-width="4"/>`+
 [-20,-4,12,26].map((x,i)=>`<g transform="translate(${x},-34) rotate(${i%2?44:40}) scale(.7)">${DEC25.bok25}</g>`).join('');
/* 練劍（兩個小忍者拿木刀對打，老師在旁邊看） */
const spar25=()=>sh(70)+holdP(-30,0,1,'side','up',ninK({i:1}),DEC25.bok25,{legs:'walk',mood:2},10,-2)+holdP(30,0,-1,'side','hold',ninK({i:2}),DEC25.bok25,{mood:0},-30,-4)+
 `<g opacity=".7"><path d="M-4,-40 l6,-6 M2,-36 l8,-2 M-2,-30 l6,4" stroke="#fff" stroke-width="2"/></g>`;
/* 跑步（排成一排跑操場） */
const run25=()=>sh(90)+[0,1,2,3].map(i=>P(-66+i*44,i%2*4,1,'side','run',ninK({i}),{legs:'run',mood:i===3?1:2},'step')).join('');
/* 跳繩（兩個人甩長繩、一個人跳） */
const rope25=()=>sh(80)+P(-62,0,1,'side','hold',ninK({i:0}),{mood:2},'nod')+P(62,0,-1,'side','hold',ninK({i:3}),{mood:2},'nod')+
 `<g class="rw25"><path d="M-48,-18 Q0,${-80} 48,-18" fill="none" stroke="#c4473a" stroke-width="2.4"/></g>`+P(0,0,1,'front','up2',ninK({i:1}),{arm:2,mood:2},'hop');
/* 搶旗（中間插一支紅旗，兩隊小忍者衝過去） */
const flagG25=()=>sh(90)+`<path d="M0,0 V-44" stroke="${WOOD}" stroke-width="3"/><path d="M0,-44 L18,-38 L0,-32Z" fill="#c4473a" stroke-width="1.2"/>`+
 P(-70,0,1,'side','run',ninK({i:0}),{legs:'run',mood:2},'step')+P(-40,4,1,'side','reach',ninK({i:1}),{legs:'run',mood:2},'step')+P(68,0,-1,'side','run',ninK({i:2}),{legs:'run',mood:2},'step')+P(40,6,-1,'fq','reach',ninK({i:3}),{legs:'run',mood:0},'step');
/* 變身術課：煙霧裡變一半的小忍者（下半身變樹樁、變石頭） */
const henG25=()=>sh(70)+`<g opacity=".75" fill="#fbfaf4" ${NS_}><circle cx="-30" cy="-58" r="16"/><circle cx="-14" cy="-68" r="12"/><circle cx="-22" cy="-84" r="10"/></g>`+
 T(-28,-6,.86,act(0,0,1,{view:'front',pose:'up2',arm:2,...ninK({i:1}),mood:1}))+`<path d="M-44,0 V-26 H-12 V0Z" fill="#a8703f"/><ellipse cx="-28" cy="-26" rx="16" ry="4.4" fill="#e0c48e"/><ellipse cx="-28" cy="-26" rx="8" ry="2" fill="none" stroke="#a8884a" stroke-width="1"/><path d="M-36,-20 V-4 M-22,-22 V-2" stroke="#7a5030" stroke-width="1"/>`+
 T(28,-4,.86,act(0,0,-1,{view:'fq',pose:'up',...ninK({i:3}),mood:0}))+`<path d="M8,0 Q6,-22 22,-27 Q42,-28 46,-10 Q48,0 40,0Z" fill="#a8a294"/><path d="M16,-12 Q24,-16 32,-12" fill="none" stroke="#8a8478" stroke-width="1.4"/><g opacity=".7" fill="#fbfaf4" ${NS_}><circle cx="34" cy="-60" r="12"/><circle cx="46" cy="-70" r="9"/></g>`;
/* 變身術：變成青蛙石像的同學（12-03e：忍者蝦蟇＋立體頭巾＋頭頂葉子） */
const statue25=()=>{const ST='#b8b2a4',SL='#d2ccbe',P='#6a4a7a',PL='#9a76ae',PD='#4a3058';
 return sh(30)+`<rect x="-24" y="-12" width="48" height="12" fill="#a8a294"/><path d="M-23,-11 h46" stroke="#c4beb0" stroke-width="1" ${NS_}/>`+
 `<ellipse cx="0" cy="-24" rx="22" ry="14" fill="${ST}"/><path d="M-22,-14 q-6,4 -2,6 h10 M22,-14 q6,4 2,6 h-10" fill="${ST}"/><ellipse cx="0" cy="-20" rx="12" ry="8" fill="${SL}"/>`+
 `<ellipse cx="0" cy="-38" rx="18" ry="11" fill="${ST}"/><circle cx="-10" cy="-47" r="6" fill="${ST}"/><circle cx="10" cy="-47" r="6" fill="${ST}"/><circle cx="-10" cy="-47" r="2.4" fill="${OL}" ${NS_}/><circle cx="10" cy="-47" r="2.4" fill="${OL}" ${NS_}/><path d="M-10,-34 Q0,-28 10,-34" fill="none" stroke-width="1.6"/>`+
 /* 立體頭巾：有厚度的布帶（亮面、暗面、縫線）＋側邊結＋兩條斜切布帶 */
 `<path d="M17,-40 l8,6 l-2,13 l-3,-5 l-4,3Z" fill="${PD}"/><path d="M18,-41 l12,2 l2,12 l-4,-3 l-3,4Z" fill="${P}"/>`+
 `<path d="M-17.5,-37 Q0,-43 17.5,-37 L17,-44 Q0,-50 -17,-44Z" fill="${P}"/><path d="M-16.5,-43.5 Q0,-49.5 16.5,-43.5 L16.5,-41.5 Q0,-47.5 -16.5,-41.5Z" fill="${PL}" ${NS_}/><path d="M-17,-38.5 Q0,-44.5 17,-38.5" fill="none" stroke="${PD}" stroke-width="1.4" ${NS_}/><path d="M-12,-42 Q0,-46 12,-42" fill="none" stroke="#c9b0d6" stroke-width=".9" stroke-dasharray="2 2" ${NS_}/>`+
 `<ellipse cx="18" cy="-41" rx="4.2" ry="3.8" fill="${P}"/><path d="M16,-43 q2,-1.2 4,0" fill="none" stroke="${PL}" stroke-width="1.3" ${NS_}/>`+
 `<g transform="translate(1,-55) rotate(-20) scale(.5)"><path d="M0,15 Q-15,6 -12,-6 Q-8,-16 0,-19 Q8,-16 12,-6 Q15,6 0,15Z" fill="#6aa84a"/><path d="M0,15 V-16" stroke="#3f7a2f" stroke-width="2"/></g>`};
/* 障礙場：跳木樁 */
function posts25(){let s=sh(100,.14);const P_=[[-80,30],[-50,46],[-18,62],[14,40],[46,74],[80,52]];
 P_.forEach(([x,h])=>s+=`<rect x="${x-9}" y="${-h}" width="18" height="${h}" fill="#b88454"/><ellipse cx="${x}" cy="${-h}" rx="9" ry="3.4" fill="#d9b080"/>`);
 s+=T(-18,-62,.86,act(0,0,1,{view:'side',pose:'up2',...ninK({i:0})},'hop'))+T(46,-74,.86,act(0,0,-1,{view:'fq',pose:'up',...ninK({i:2}),mood:2},'hop'));
 return s}
/* 攀牆（木板牆＋垂下的繩子；一個在爬、一個在牆頂揮手） */
const wall25=()=>{let s=sh(80,.15);s+=`<rect x="-70" y="-120" width="140" height="120" fill="${WOOD2}"/>`;for(let x=-56;x<70;x+=18)s+=`<path d="M${x},-120 V0" stroke="#9a6a42" stroke-width="1.4"/>`;
 s+=`<rect x="-76" y="-128" width="152" height="10" rx="2" fill="${WOOD}"/><path d="M-30,-120 V-10 M30,-120 V-20" stroke="#c9a46a" stroke-width="2.4"/>`;
 s+=T(-30,-50,.86,act(0,0,1,{view:'back',pose:'up2',...ninK({i:1})}))+T(40,-128,.86,act(0,0,-1,{view:'fq',pose:'up',...ninK({i:3}),mood:2},'hop'));
 return s};
/* 走水面（池子裡踩著水蜘蛛的小忍者） */
const spider25=()=>`<ellipse cx="0" cy="2" rx="60" ry="9" fill="#bfe4ee" opacity=".7" ${NS_}/>`+[-16,16].map(x=>`<g transform="translate(${x},0) scale(.6)"><ellipse cy="2" rx="17" ry="9" fill="#c99a5b"/><ellipse cy="2" rx="9" ry="4.6" fill="#7cbccc" stroke-width="1.2"/></g>`).join('')+
 T(0,-2,.86,act(0,0,1,{view:'fq',pose:'up2',legs:'walk',...ninK({i:2}),mood:1},'wig'))+`<path d="M-30,6 q-8,-4 -14,0 M30,6 q8,-4 14,0" fill="none" stroke="#fff" stroke-width="2"/>`;
/* 繩橋上的小忍者（掛在水溝上，mark:false） */
const ropeKid25=()=>T(0,0,.86,act(0,0,1,{view:'side',pose:'up2',legs:'walk',...ninK({i:0}),mood:1},'wig'));
/* 終點：評審桌（紅布、桌上一排畢業木牌——空白的是還沒刻名字的；兩位老師坐著） */
const finish25=()=>{let s=sh(120,.15);
 s+=`<path d="M-130,0 V-130 M130,0 V-130" stroke="${WOOD}" stroke-width="5"/><path d="M-130,-126 Q0,-112 130,-126" fill="none" stroke-width="2"/>`+[...Array(9)].map((_,i)=>{const x=-120+i*30,y=-122+Math.sin(i/8*Math.PI)*12;return `<path d="M${x-8},${f(y)} L${x+8},${f(y)} L${x},${f(y+16)}Z" fill="${i%2?'#fbf6ea':'#c4473a'}" stroke-width="1.2"/>`}).join('');
 s+=P(-40,-24,1,'fq','hold',ninja({k:'E',c:'#3a3f52'}),{legs:'sit'},'nod')+P(40,-24,-1,'fq','hold',ninja({k:'F',c:'#353b5c'}),{legs:'sit'},'nod');
 s+=`<rect x="-90" y="-34" width="180" height="34" fill="#c4473a"/><path d="M-90,-34 H90" stroke-width="2"/><path d="M-90,-22 H90" stroke="#fbf6ea" stroke-width="2" opacity=".6"/>`;
 s+=[-60,-34,-8,18].map(x=>`<g transform="translate(${x},-44) scale(.42)">${DEC25.blank25}</g>`).join('');
 return s};
/* 家長加油團 */
const cheer25=()=>sh(80)+P(-50,0,1,'fq','up2',vil({shirt:'#c47a8a',hs:2,hair:'#3a2a22',hat:-1}),{mood:2},'cheer')+P(-10,2,1,'fq','up',vil({shirt:'#6a7a9a',hair:'#3a2a22',hs:0,hat:HT.kasa}),{mood:2},'cheer')+
 P(34,0,-1,'side','up',vil({shirt:'#a8885a',hair:'#5a4030',hs:3,hat:-1}),{mood:2,extra:`<g transform="translate(21,-26)"><path d="M0,0 V-22" stroke="${WOOD}" stroke-width="2"/><path d="M0,-22 L16,-18 L0,-14Z" fill="#c4473a" stroke-width="1"/></g>`},'cheer')+P(66,4,-1,'fq','stand',ninK({i:2}),{mood:2},'hop');
/* 便當時間（草蓆上一家人吃便當——小木盒是干擾的樣子） */
const bento25=()=>sh(80)+`<rect x="-70" y="-20" width="140" height="26" rx="3" fill="#d8c070"/>`+[-60,-40,-20,0,20,40,60].map(x=>`<path d="M${x},-20 v26" stroke="#b0984a" stroke-width="1"/>`).join('')+
 `<g transform="translate(-6,-14) scale(.45)">${DEC25.box25}</g><g transform="translate(22,-12) scale(.4)">${DEC25.box25}</g>`+
 P(-46,-8,1,'fq','hold',vil({shirt:'#7a6a8a',hs:2,hair:'#3a2a22',hat:-1}),{legs:'sit',mood:3},'nod')+P(50,-8,-1,'fq','reach',ninK({i:0}),{legs:'sit',mood:2},'nod');
/* 倉庫小屋 */
const shed25=()=>sh(70,.16)+`<rect x="-60" y="-80" width="120" height="80" fill="${WOOD2}"/>`+[-44,-28,-12,4,20,36,52].map(x=>`<path d="M${x},-80 V0" stroke="#9a6a42" stroke-width="1.2"/>`).join('')+
 `<rect x="-20" y="-58" width="40" height="58" fill="#6a4a32"/><path d="M-72,-76 L-50,-110 H50 L72,-76Z" fill="${TILE}"/>`;
/* 敲鐘的工友伯伯（拿鐘槌） */
const jan25=()=>holdP(0,0,-1,'side','up',janO,mallet,{mood:2},0,-4);
/* 拿著東西的路人 */
const walker25=()=>{const v=pickView(),p=walkPose(v),k=r(),w=k<.6?ninK():k<.8?ninja():{};return act(0,0,r()<.5?1:-1,{view:v,pose:p,...w},'step')};
/* ★ 拿著真正物件的角色（SPOTS 會把物件放在 sp.hand；這些人不動，物件才對得上手） */
const HOLD=[];
const holder=(x,y,dir,view,pose,wear,kind,o={})=>{const [hx,hy]=HANDP[pose]||HANDP.hold,s=wear.s||1,k=view==='fq'?-4:0;
 const sp=add(x,y,30*s,62*s,kind,act(0,0,dir,{view,pose,...wear,...o}));sp.hand=[f(dir*(hx+k+11)*s),f((hy-1)*s)]; /* 物件中心放在手的前方，才不會蓋到臉 */;HOLD.push(sp);return sp};
/* 拿著干擾物的人（點了不算，只是讓眼睛被騙） */
const throwG25=()=>sh(50)+holdP(-20,0,1,'side','up',ninK({i:3}),DEC25.starCk25,{mood:2},0,-2)+P(26,2,1,'fq','stand',ninK({i:0}),{mood:3},'nod');
const leafG25=()=>sh(50)+holdP(-18,0,1,'fq','up',ninK({i:2}),DEC25.momi25,{mood:2},-10,-4)+P(22,2,-1,'side','reach',ninK({i:1}),{mood:0},'nod');
const pipeG25=()=>sh(40)+holdP(0,0,1,'side','hold',ninja({k:'H',c:'#3a3f52'}),DEC25.take25,{},20,-2);
const mapG25=()=>sh(50)+holdP(-14,0,1,'fq','hold',ninja({k:'E',c:'#353b5c'}),DEC25.roll25,{},0,-2)+P(26,2,-1,'fq','stand',ninK({i:1}),{mood:3},'nod');
const brushG25=()=>sh(40)+holdP(0,0,-1,'side','hold',ninK({i:0}),DEC25.brushW25,{mood:3},-20,-2);

Object.assign(KIND,{
 pine25:{w:90,h:120,fn:()=>pine25(sr(.9,1.25))},bamboo25:{w:40,h:110,fn:()=>bamboo25(sr(.85,1.2))},rock25:{w:64,h:40,fn:()=>rock25(sr(.8,1.2))},hay25:{w:56,h:46,fn:hay25},
 lantern25:{w:28,h:58,fn:lantern25},wood25:{w:60,h:44,fn:wood25},shed25:{w:150,h:116,fn:shed25},
 school25:{w:560,h:360,fn:school25},bell25:{w:110,h:150,fn:bell25},flag25:{w:60,h:200,fn:flag25},gate25:{w:220,h:160,fn:gate25},
 callig25:{w:280,h:100,fn:callig25},abacus25:{w:210,h:90,fn:abacus25},target25:{w:56,h:96,fn:target25},rackW25:{w:72,h:62,fn:rackW25},
 spar25:{w:120,h:70,fn:spar25},run25:{w:200,h:66,fn:run25},rope25:{w:170,h:90,fn:rope25},flagG25:{w:200,h:66,fn:flagG25},
 henG25:{w:120,h:90,fn:henG25},statue25:{w:50,h:60,fn:statue25},posts25:{w:200,h:90,fn:posts25},wall25:{w:150,h:140,fn:wall25},
 spider25:{w:120,h:70,fn:spider25,water:true},ropeKid25:{w:40,h:60,fn:ropeKid25},finish25:{w:270,h:140,fn:finish25},cheer25:{w:150,h:70,fn:cheer25},
 bento25:{w:150,h:60,fn:bento25},jan25:{w:40,h:70,fn:jan25},walker25:{w:30,h:62,fn:walker25},
 throwG25:{w:80,h:66,fn:throwG25},leafG25:{w:80,h:66,fn:leafG25},pipeG25:{w:50,h:66,fn:pipeG25},mapG25:{w:80,h:66,fn:mapG25},brushG25:{w:44,h:60,fn:brushG25},
 holdKen25:{w:30,h:62,fn:()=>''},holdShu25:{w:30,h:62,fn:()=>''},holdFude25:{w:30,h:62,fn:()=>''},holdHa25:{w:30,h:62,fn:()=>''},holdFuki25:{w:30,h:62,fn:()=>''},holdScroll25:{w:30,h:62,fn:()=>''},
 starCk25:{w:30,h:30,fn:()=>T(0,-14,.85,DEC25.starCk25)},roll25:{w:36,h:24,fn:()=>T(0,-10,.85,DEC25.roll25)},bok25:{w:30,h:36,fn:()=>T(0,-14,.85,DEC25.bok25)},
 brushW25:{w:26,h:36,fn:()=>T(0,-14,.85,DEC25.brushW25)},kawa25:{w:30,h:30,fn:()=>T(0,-13,.85,DEC25.kawa25)},beadT25:{w:36,h:26,fn:()=>T(0,-11,.85,DEC25.beadT25)},
 hishi25:{w:34,h:26,fn:()=>T(0,-10,.85,DEC25.hishi25)},take25:{w:30,h:36,fn:()=>T(0,-15,.85,DEC25.take25)},momi25:{w:30,h:32,fn:()=>T(0,-13,.85,DEC25.momi25)},
 ball25:{w:24,h:24,fn:()=>T(0,-10,.85,DEC25.ball25)},box25:{w:34,h:26,fn:()=>T(0,-11,.85,DEC25.box25)},blank25:{w:24,h:36,fn:()=>T(0,-14,.85,DEC25.blank25)}});
H.ANIMX[N]={walker25:['bob']};
['school25','bell25','gate25','finish25','callig25','abacus25','shed25','wall25'].forEach(k=>H.HEAVYX[N]?H.HEAVYX[N].add(k):(H.HEAVYX[N]=new Set([k])));
['pine25','bamboo25','rock25','hay25','wood25','lantern25','shed25','rackW25','wall25','statue25'].forEach(k=>OCCK.add(k));

/* 區域（兩側＝左右各約 1/5 寬） */
Object.assign(REG,{tr25:{x:820,y:480,w:1060,h:570},md25:{x:820,y:1050,w:1060,h:640},sv25:{x:820,y:1690,w:1060,h:680},
 wN25:{x:465,y:480,w:340,h:900},wS25:{x:465,y:1380,w:340,h:960},eN25:{x:1895,y:480,w:340,h:900},eS25:{x:1895,y:1380,w:340,h:960},all25:{x:470,y:480,w:1760,h:1890}});
H.SCREG[N]=['tr25','md25','sv25','wN25','wS25','eN25','eS25'];
const dryOK=(x,y)=>!inE(x,y,POND,1.25)&&!inE(x,y,SPOND,1.3)&&!(x>840&&x<1800&&ditchD(x,y)<46)&&!inField(x,y,.9);
['tr25','md25','sv25','wN25','wS25','eN25','eS25','all25'].forEach(k=>H.SCATOK[k]=dryOK);
H.FRINGEX[N]=[[-600,0,700,2700],[2000,0,3200,2700]];
const ok=a=>a.filter(([k])=>KIND[k]);
const DDW=.2;const DD=['starCk25','roll25','bok25','brushW25','kawa25','beadT25','hishi25','take25','momi25','ball25','box25','blank25'].map(k=>[k,DDW]);
const dsub=ids=>DD.filter(([k])=>ids.includes(k));
Object.assign(POOL,{
 tr25:ok([['pine25',.4],['lantern25',.3],['rock25',.25],['bush',.5],['grassClump',.6],['wood25',.15],...dsub(['brushW25','kawa25','beadT25','roll25','blank25','starCk25','ball25'])]),
 md25:ok([['hay25',.25],['rock25',.25],['bush',.5],['grassClump',.5],['lantern25',.15],...dsub(['bok25','starCk25','momi25','ball25','take25','beadT25','box25','hishi25'])]),
 sv25:ok([['hay25',.5],['rock25',.3],['bush',.5],['grassClump',.6],['wood25',.15],...dsub(['hishi25','box25','blank25','ball25','bok25','momi25','roll25','kawa25'])]),
 wN25:ok([['bamboo25',1.1],['pine25',.4],['rock25',.4],['bush',.5],['grassClump',.4],...dsub(['momi25','brushW25','roll25','hishi25','kawa25'])]),
 wS25:ok([['bamboo25',.8],['hay25',.4],['rock25',.3],['bush',.5],['grassClump',.4],...dsub(['momi25','box25','take25','bok25','beadT25'])]),
 eN25:ok([['pine25',.6],['rock25',.5],['bush',.5],['grassClump',.4],...dsub(['starCk25','take25','bok25','kawa25','beadT25'])]),
 eS25:ok([['pine25',.4],['hay25',.5],['wood25',.15],['bush',.5],['grassClump',.5],...dsub(['box25','blank25','ball25','hishi25','brushW25'])]),
 decor25:ok([['grassClump',1.2],['bush',.6],['pine25',.3],['rock25',.3]])});
const VP_P={tr25:{walker25:10,chat:4,handInHand:1},md25:{walker25:14,chat:5,handInHand:2,carryBox:2},sv25:{walker25:14,chat:5,handInHand:3,dogWalk:1,carryBox:1},
 wN25:{walker25:3,chat:1},wS25:{walker25:4,chat:2},eN25:{walker25:3,chat:2},eS25:{walker25:4,chat:2,dogWalk:1}};
const PPL25=2.26; /* 12-03 使用者：全場人數 ×1.7（路人那一部分 ×2.26 才會讓全場變 1.7 倍） */Object.values(VP_P).forEach(o=>{for(const j in o)o[j]=Math.round(o[j]*PPL25)});
Object.assign(VPLAN,VP_P);

const BELL=[],FIX={giver:[800,1345],helper:[1250,1575],target:[1560,2140],hay:[1590,2162]};
function structures(){HOLD.length=0;
 /* 北：校舍、升旗台、鐘樓、書道課、算盤課 */
 add(1350,1000,560,360,'school25',school25(),{sh:.95,say:'（教室裡傳來）好，翻開卷軸第三頁——「如何安靜地打開拉門」。'});
 add(1020,1090,60,200,'flag25',flag25(),{sh:.5});
 BELL.push(add(1730,1070,110,150,'bell25',bell25()));
 BELL.push(add(1800,1080,40,70,'jan25',jan25(),{say:'噹——！下課啦！⋯⋯咦，我剛剛是不是敲早了？'}));
 add(880,840,280,100,'callig25',callig25(),{say:'寫字也是修行：一筆畫下去，就不能回頭。'});
 add(1790,850,210,90,'abacus25',abacus25(),{say:'三顆手裡劍加四顆手裡劍是⋯⋯老師，這題可以用丟的算嗎？'});
 [[1080,1112],[1620,1112],[1230,2372],[1470,2372],[960,1000],[1740,1000]].forEach(([x,y])=>add(x,y,28,58,'lantern25',lantern25()));
 /* 中：操場 */
 add(1190,1250,200,66,'run25',run25(),{say:'第十圈了⋯⋯忍者的腿是用跑的跑出來的！'});
 add(1500,1405,170,90,'rope25',rope25(),{say:'一、二、三⋯⋯咦，跳繩甩太快，看不到繩子了！'});
 add(1130,1440,200,66,'flagG25',flagG25(),{say:'搶到紅旗的那一隊，今天不用掃廁所！'});
 add(1560,1235,120,70,'spar25',spar25(),{say:'喝！⋯⋯哎呀，木刀打到自己的頭了。'});
 /* 西：池塘邊的變身術課 */
 add(760,1440,120,90,'henG25',henG25(),{say:'變！⋯⋯一半變成樹樁，一半還是我。'});
 add(580,1130,50,60,'statue25',statue25(),{say:'（青蛙石像）⋯⋯（小聲）我變成青蛙三個小時了，誰知道怎麼解除？'});
 add(880,1190,50,60,'statue25',statue25());
 add(610,1500,80,66,'leafG25',leafG25(),{say:'把葉子放在頭上，想著「我是一顆石頭」⋯⋯'});
 /* 東：手裡劍靶場 */
 [[2120,1110],[2170,1230],[2120,1350],[2190,960]].forEach(([x,y])=>add(x,y,56,96,'target25',target25()));
 add(1990,1470,72,62,'rackW25',rackW25());add(2150,1520,72,62,'rackW25',rackW25());
 add(1960,1410,80,66,'throwG25',throwG25(),{say:'瞄準紅色的中心——咻！⋯⋯射中隔壁的靶了。'});
 add(2060,840,50,66,'pipeG25',pipeG25(),{say:'吹箭要先吸一口氣⋯⋯咳咳，吸到灰塵了。'});
 /* 南：畢業考試障礙場 */
 add(900,2090,200,90,'posts25',posts25(),{say:'跳到最後一根木樁就過關！⋯⋯哇，好高！'});
 add(1190,2130,150,140,'wall25',wall25(),{say:'抓緊繩子，腳踩牆——爬上去就是畢業生了！'});
 add(SPOND.cx,SPOND.cy+8,120,70,'spider25',spider25(),{mark:false,say:'走水面的訣竅：不要停，停下來就會——噗通！'});
 {const sp=add(ROPEB.x,ditchY(ROPEB.x)+6,40,60,'ropeKid25',ropeKid25(),{mark:false,say:'繩橋晃得好厲害⋯⋯不要往下看、不要往下看！'});sp.y+=40}
 add(1500,2300,270,140,'finish25',finish25(),{say:'通過障礙場的同學，到這裡領畢業木牌！'});
 add(1040,2310,150,70,'cheer25',cheer25(),{say:'加油——！跳過去！媽媽在這裡！'});add(1840,2300,150,70,'cheer25',cheer25(),{say:'我家的孩子是那個⋯⋯欸，大家都戴頭巾，認不出來。'});
 add(1350,2392,220,160,'gate25',gate25());
 add(FIX.hay[0],FIX.hay[1],56,46,'hay25',hay25());
 [[980,2240],[1830,2170],[720,1980],[2010,2010],[640,1620],[2190,1840]].forEach(([x,y])=>add(x,y,56,46,'hay25',hay25()));
 add(2120,1730,150,116,'shed25',shed25(),{say:'（倉庫裡）稻草靶、木刀、跳繩⋯⋯咦，誰把便當放在這裡？'});add(600,1780,150,116,'shed25',shed25());
 add(2060,2000,150,60,'bento25',bento25(),{say:'考完試吃便當最香了！'});add(640,2260,150,60,'bento25',bento25(),{say:'媽媽做了你最愛的梅子飯糰喔。'});
 add(1700,1650,80,66,'mapG25',mapG25(),{say:'這是障礙場的地圖⋯⋯不對，這是我爺爺的藏寶圖。'});
 add(560,900,44,60,'brushG25',brushG25(),{say:'我在練「隱形字」——寫完就看不見了。⋯⋯其實是忘了沾墨。'});
 /* ★ 拿著真正物件的角色（不動；SPOTS 把物件放在手上） */
 holder(1640,1310,-1,'side','hold',ninja({k:'F',c:'#353b5c'}),'holdKen25');holder(1440,1170,1,'side','hold',ninK({i:3}),'holdKen25',{mood:2});holder(2010,1600,-1,'side','hold',ninja({k:'D'}),'holdKen25');
 holder(1900,1190,1,'side','up',ninK({i:1}),'holdShu25',{mood:2});holder(1910,1310,1,'side','up',ninja({k:'E'}),'holdShu25');
 holder(760,900,1,'side','hold',ninK({i:2}),'holdFude25',{mood:3});holder(1060,880,-1,'side','hold',ninK({i:0}),'holdFude25',{mood:2});
 holder(830,1310,-1,'side','hold',ninK({i:1}),'holdHa25',{mood:2});holder(540,1460,1,'side','hold',ninK({i:3}),'holdHa25',{mood:0});
 holder(2050,1070,-1,'side','hold',ninja({k:'H'}),'holdFuki25');holder(2190,1440,-1,'side','hold',ninja({k:'E'}),'holdFuki25');
 holder(1240,1100,1,'side','hold',ninja({k:'F',c:'#3a3f52'}),'holdScroll25');holder(1880,960,-1,'side','hold',ninja({k:'E'}),'holdScroll25');
 /* 西：竹林；東：松林 */
 for(let i=0;i<22;i++){const x=sr(X0+20,800),y=sr(520,1060);if(canPlace(x,y,40,110,false,.6))add(x,y,40,110,'bamboo25',bamboo25(sr(.9,1.25)),{sh:.6})}
 for(let i=0;i<12;i++){const x=sr(X0+20,790),y=sr(1600,2320);if(dryOK(x,y)&&canPlace(x,y,40,110,false,.6))add(x,y,40,110,'bamboo25',bamboo25(sr(.9,1.2)),{sh:.6})}
 [[1000,640],[1180,590],[1520,590],[1700,640],[1950,620],[2150,700],[2180,1960],[1960,2300],[760,600]].forEach(([x,y])=>add(x,y,90,120,'pine25',pine25(sr(.95,1.2)),{sh:.7}));
 [[1640,1960],[1000,1980],[2200,1600],[560,1990],[1940,1180],[860,1580]].forEach(([x,y])=>{if(dryOK(x,y))add(x,y,64,40,'rock25',rock25(sr(.9,1.2)))});
 [[1260,2230],[1460,2190],[2160,2260]].forEach(([x,y])=>add(x,y,60,44,'wood25',wood25()));
 /* 小故事的固定位置先佔好 */
 mark(FIX.giver[0],FIX.giver[1],40,70,1);mark(FIX.helper[0],FIX.helper[1],44,80,1);mark(FIX.target[0],FIX.target[1],40,50,1);
}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
function scatterAll(){
 const S=H.dbg.storySp();
 if(S){moveSp(S.giver,FIX.giver);moveSp(S.helper,FIX.helper);moveSp(S.target,FIX.target)}
 ['tr25','md25','sv25'].forEach(k=>scatter(k,POOL[k],2800,46));
 ['wN25','wS25','eN25','eS25'].forEach(k=>scatter(k,POOL[k],1800,16));
 scatter('all25',POOL.decor25,6000,60);
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
/* 頭上有對話框的路人補台詞（CHATSAY；台詞不寫說話的人是誰） */
{const SAY25={"dots":["今天畢業考試，我昨天晚上練到半夜⋯⋯練睡覺。","老師說忍者要早起，可是太陽都還沒起床啊。","你有看到我的木刀嗎？剛剛還在⋯⋯——喔，在我背上。","聽說變身術課有人變成茶壺，到現在還沒變回來。","下課鐘怎麼還不響？工友伯伯是不是又睡著了？","我的便當被狸貓偷吃了！⋯⋯好啦，是我自己吃掉的。","手裡劍課我都射中靶——隔壁那個靶。","學長說畢業木牌背面可以刻自己的名字耶。","算盤課好難，我只會算『很多』跟『很少』。","下一堂是隱身術，大家記得不要遲到⋯⋯也不要被看到。"],
 "heart":["等我畢業了，第一個手裡劍要送給你。","你跑操場的樣子好帥。","放學一起去池塘邊看荷花好不好？"],
 "note":["♪ 早上的鐘聲噹噹響，小忍者排隊上學堂～","♪ 一二三，跳上木樁～","（小聲哼著校歌）嗯～嗯嗯～忍——者——"],
 "handInHand":["小聲一點，我們在練忍者走路。","走快點，第一堂要開始了！","牽好，等一下過繩橋不要放手喔。","畢業以後也要一起出任務喔。"],
 "benchPair":["坐一下就好，等一下還要跑十圈。"],"dogWalk":["牠是忍犬學校的學生喔⋯⋯今天蹺課。","嗅嗅嗅——牠聞到便當的味道了。"],
 "carryBox":["借過借過！這箱是新的稻草靶！","小心，這箱是撒菱，掉下去大家都要踮腳走路了！","這箱是畢業木牌，一塊都不能少！"]};
 if(H.CHATSAY)H.CHATSAY[N]=SAY25;}

Object.assign(HOSTN,{pine25:'松樹',bamboo25:'竹子',rock25:'大石頭',hay25:'稻草堆',wood25:'柴堆',lantern25:'石燈籠',shed25:'倉庫小屋'});
['pine25','bamboo25','rock25','hay25','wood25','lantern25','shed25'].forEach(k=>HOSTK.add(k));
/* 物件的合理位置：拿在手上（hold*25，用 sp.hand）、課堂與障礙場旁邊 */
const HANDF=s=>s.hand;
H.SPOTS[N]={
 shuri24:[['holdShu25',HANDF]],
 scroll24:[['holdScroll25',HANDF]],
 ken25:[['holdKen25',HANDF]],
 fude25:[['holdFude25',HANDF]],
 suzuri25:[['callig25',.03,.5],['school25',.03,.45],['abacus25',.03,.6],['shed25',.03,.55]],
 soro25:[['abacus25',.03,.6],['school25',.03,.45],['finish25',.03,.5],['bento25',.03,.6]],
 maki25:[['posts25',.03,.55],['wall25',.03,.55],['hay25',.03,.6],['rock25',.03,.6]],
 fuki25:[['holdFuki25',HANDF]],
 ha25:[['holdHa25',HANDF]],
 rin25:[['bell25',.03,.6],['posts25',.03,.55],['rope25',.03,.6],['flagG25',.03,.6]],
 ben25:[['bento25',.03,.6],['cheer25',.03,.6],['shed25',.03,.55],['hay25',.03,.6]],
 fuda25:[['finish25',.03,.5],['gate25',.03,.55],['cheer25',.03,.6],['school25',.03,.45]]};
/* BLEND 不放干擾物（物件會擺在自己的干擾物旁邊），放顏色相近的佈景 */
H.BLEND[N]={shuri24:['rock25','lantern25'],scroll24:['hay25','wood25'],ken25:['rackW25','rock25'],fude25:['bamboo25','wood25'],suzuri25:['rock25'],soro25:['wood25','shed25'],maki25:['rock25'],fuki25:['bamboo25'],ha25:['bush','pine25'],rin25:['hay25','lantern25'],ben25:['hay25'],fuda25:['wood25','shed25']};

/* ================= 7. 連環小故事「變不回來的小狸貓」 ================= */
STORIES[N]={title:'變不回來的小狸貓',who:'變身術老師',
 giver:()=>act(0,0,1,{view:'fq',pose:'reach',...teachO,mood:2}),
 target:()=>T(0,0,1,tanu('C','side',true)),tw:34,th:46,
 helper:()=>holdP(0,0,-1,'fq','up',fanKidO,fanW,{mood:2},0,-4),hw:44,hh:80,
 ask:'變身術老師：我的小狸貓偷學變身，變一半就跑不見了⋯牠頭上應該還頂著一片葉子。',
 need:'小狸貓：咕嚕⋯（身體變成茶釜，卡在稻草堆旁邊，怎麼樣都變不回去）\n（操場那邊，好像有個小忍者拿著大團扇⋯）',
 got:'團扇小忍者：是煙卡在牠身上啦！我用團扇搧一搧就好！',
 ok:'（呼——呼——！）砰！小狸貓變回原形了！牠甩甩尾巴，一路往池塘邊跑過去⋯',
 reunion:{prints:'paw',after:()=>T(0,0,1,tanu('A','side')),say:'變身術老師：小狸貓！下次要學變身，先跟我說一聲⋯謝謝你幫我找到牠！',
  card:()=>`<g transform="translate(104,200) scale(2.6)">${act(0,0,1,{view:'front',pose:'stand',arm:2,...teachO,mood:2})}</g><g transform="translate(186,196) scale(2.4)">${tanu('A','fq')}</g>`}};

/* ================= 8. 冒險地圖：不畫（回憶裡的地方，只出現卡片） ================= */

/* ================= 9. 過場：守門老師在樹梢間跳躍上山（使用者選 B） ================= */
H.PV25=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><defs><linearGradient id="pv25" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6aaee4"/><stop offset="1" stop-color="#e8f2e8"/></linearGradient></defs><rect width="120" height="84" fill="url(#pv25)"/><g stroke="${OL}" stroke-width="1.4" stroke-linejoin="round">`+
 `<path d="M0,40 L22,24 L44,36 L70,18 L96,34 L120,22 V60 H0Z" fill="#7aa070"/><path d="M0,60 Q60,52 120,60 V84 H0Z" fill="${GR}"/>`+
 `<g transform="translate(66,48) scale(.12)">${school25().replace(sh(270,.16),'')}</g>`+
 `<g transform="translate(26,72) scale(.4)">${act(0,0,1,{view:'side',pose:'run',legs:'run',...guardO})}</g><circle cx="104" cy="14" r="7" fill="#fff6c8" stroke="none"/></g></svg>`;
RIDES.leap25={text:'守門老師：抓緊囉！我們從樹梢上一路跳上去——',every:620,tick:k=>{try{tone(k%2?523:659,.08,'triangle',.022)}catch(_){}},
 svg:()=>{/* 12-03 使用者：老師要真的跳到樹上——樹冠左右交錯往上排，老師一棵一棵跳上去，鏡頭跟著往上 */
  const NH=6,D=4.5,T0=.25,HOP=(D-T0-.25)/NH,CX=[120,282],TY=i=>540-i*150,CR=i=>[CX[i%2],TY(i)],FY=i=>TY(i)-24,SY=400;
  const pc=t=>f(t/D*100);
  let nk=[`0%{transform:translate(${CX[0]}px,${FY(0)}px)}`,`${pc(T0)}%{transform:translate(${CX[0]}px,${FY(0)}px)}`],wk=[`0%{transform:translateY(${SY-FY(0)}px)}`,`${pc(T0)}%{transform:translateY(${SY-FY(0)}px)}`],fk=['0%{transform:scaleX(1)}'];
  for(let i=0;i<NH;i++){const t0=T0+i*HOP,ta=t0+HOP*.4,t1=t0+HOP*.78,[x0]=CR(i),[x1]=CR(i+1),xm=(x0+x1)/2,ym=Math.min(FY(i),FY(i+1))-78,dir=x1>x0?1:-1;
   nk.push(`${pc(ta)}%{transform:translate(${xm}px,${ym}px)}`,`${pc(t1)}%{transform:translate(${x1}px,${FY(i+1)}px)}`,`${pc(t0+HOP)}%{transform:translate(${x1}px,${FY(i+1)}px)}`);
   wk.push(`${pc(t1)}%{transform:translateY(${SY-FY(i+1)}px)}`,`${pc(t0+HOP)}%{transform:translateY(${SY-FY(i+1)}px)}`);
   fk.push(`${pc(t0)}%{transform:scaleX(${dir})}`)}
  nk.push(`100%{transform:translate(${CR(NH)[0]}px,${FY(NH)}px)}`);wk.push(`100%{transform:translateY(${SY-FY(NH)}px)}`);
  const tree=(i,c)=>{const [x,y]=CR(i);return `<g transform="translate(${x},${y})"><rect x="-8" y="6" width="16" height="420" fill="#7a5a3a"/><path d="M-8,60 l-26,-24 M8,110 l24,-22" stroke="#7a5a3a" stroke-width="6"/><ellipse cx="0" cy="8" rx="66" ry="30" fill="${c}"/><ellipse cx="-16" cy="-2" rx="34" ry="14" fill="#7ab868" stroke="none"/><path d="M-50,14 q10,8 22,2 M18,18 q12,6 26,-4" fill="none" stroke="#3f7a3a" stroke-width="2"/></g>`};
  const treesB=[[300,470],[60,330],[330,170],[50,20],[320,-130],[60,-280]].map(([x,y])=>`<g transform="translate(${x},${y}) scale(.7)" opacity=".75"><rect x="-8" y="6" width="16" height="420" fill="#6a5a4a"/><ellipse cx="0" cy="8" rx="60" ry="26" fill="#6a9a60"/></g>`).join(''),trees=treesB+[...Array(NH+1).keys()].reverse().map(i=>tree(i,i%2?'#5a9450':'#4f8a4a')).join('');
  const leaf=(x,y,k,r_)=>`<path transform="translate(${x},${y}) rotate(${r_}) scale(${k})" d="M0,15 Q-15,6 -12,-6 Q-8,-16 0,-19 Q8,-16 12,-6 Q15,6 0,15Z" fill="#6aa84a"/>`;
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk25" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6aaee4"/><stop offset="1" stop-color="#e8f2e8"/></linearGradient></defs><style>
.far25{transform-origin:200px 150px;animation:far25 ${D}s ease-in forwards}@keyframes far25{0%{transform:translateY(-30px) scale(.7)}100%{transform:translateY(50px) scale(1.3)}}
.wd25{animation:wd25 ${D}s linear forwards}@keyframes wd25{${wk.join('')}}
.nj25{animation:nj25 ${D}s linear forwards}@keyframes nj25{${nk.join('')}}
.nf25{animation:nf25 ${D}s step-end forwards}@keyframes nf25{${fk.join('')}}
.ms25{animation:ms25 ${D}s ease-in forwards}@keyframes ms25{0%,55%{opacity:.7}100%{opacity:0}}
</style><rect width="400" height="600" fill="url(#sk25)"/>
<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
<g class="far25"><path d="M-40,210 L60,120 L150,180 L240,90 L330,170 L440,110 V600 H-40Z" fill="#8ab0c8" opacity=".8"/><g transform="translate(200,196) scale(.24)">${school25().replace(sh(270,.16),'')}</g><path d="M-40,230 Q200,200 440,230 V600 H-40Z" fill="#7aa070"/></g>
<g class="ms25"><ellipse cx="200" cy="300" rx="300" ry="60" fill="#fff" opacity=".6" stroke="none"/></g>
<g class="wd25">${trees}<g class="nj25"><g transform="scale(1.5)"><g class="nf25">${act(0,0,1,{view:'side',pose:'up2',legs:'run',...guardO})}</g></g></g>${leaf(40,380,1.4,30)}${leaf(360,160,1.2,-20)}${leaf(30,-120,1.5,50)}${leaf(370,-300,1.3,-40)}</g></g></svg>`}};

/* ================= 10. 彩蛋：點鐘樓或工友伯伯 → 大鐘噹噹響（有音效、鐘會大幅擺動） ================= */
const ding=(w=0)=>{try{[[392,2.2,.16],[784,1.4,.06],[588,1.8,.05],[1176,.6,.025]].forEach(([fr,d,v])=>tone(fr,d,'sine',v,w))}catch(_){}};
H.TAPHOOKS[N]=(x,y)=>{const sp=BELL[0],jn=BELL[1];if(!sp)return false;
 const onBell=Math.abs(x-sp.x)<52&&y<sp.y+6&&y>sp.y-150,onJan=jn&&Math.abs(x-jn.x)<22&&y<jn.y+6&&y>jn.y-70;if(!onBell&&!onJan)return false;
 const el=document.querySelector('#bg [data-n="'+sp.n+'"]');if(el){el.classList.remove('ring25');try{el.getBBox()}catch(_){}el.classList.add('ring25');clearTimeout(sp._t);sp._t=setTimeout(()=>el.classList.remove('ring25'),2700)}
 ding(0);ding(.9);ding(1.8);
 toast('噹——噹——噹——！\n工友伯伯：下課啦！（操場上的小忍者一起歡呼起來）',2800);return true};
})();

/* ================= 出口：第 24 關忍者村（引擎「找路發現新關卡」） =================
   levels.js 這一關有 find:{after:24,from:24,hint:[…]}：忍者村拿到 2 顆星（而且前 20 關都過關過）之後——
   點村子中間的火見櫓 → 瞭望台上的忍者點起三色忍者煙（使用者選狼煙 D）→ 鏡頭移到北邊山路口，守門老師（斗笠＋遮口布）下山來接，頭上「…」→ 問要不要出發。
   去過之後狼煙一直冒、守門老師一直在山路口，直接點山路口也可以出發；再點火見櫓，畫面會移到山路口。
   點火見櫓用 TAPHOOKS[24] 包一層（照第 23 關包第 22 關攤位的做法）；山路口是 H.EXITS[25]（平常點擊範圍 0，狼煙點起來之後才打開）。 */
(function(){
const H=window.TH;if(!H)return;const N=25,FROM=24;const {T,f,OL,act}=H;
const EX={x:990,y:548},TOWER={x:980,y:1430},W=110,HH=120;
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([EX.x,EX.y+6,120,120]);
const HT=H.HATS24||{};
const belt=c=>`<rect x="-9" y="-11.5" width="18" height="3" rx="1" fill="${c}" stroke-width="1"/>`;
const guard=(dir,view,pose)=>act(0,0,dir,{view,pose,top:'long',bottom:'pants',shirt:'#2e2e36',pants:'#2e2e36',boots:'#262a36',hair:'#2e2e36',hs:0,hat:(HT.D||[])[1]??-1,skin:H.SKIN[1],belt:'#5a5f70',plain:true});
/* 山路口：往山上的石階（越上面越窄）＋刻著手裡劍的小石柱＋兩棵小松 */
const steps=[0,1,2,3,4].map(i=>{const w=48-i*7,y=-i*12;return `<path d="M${-w},${y} L${-w+4},${y-12} H${w-4} L${w},${y}Z" fill="${i%2?'#bcb6a8':'#a8a294'}"/>`}).join('')+`<path d="M-24,-60 Q0,-70 24,-60 L18,-90 Q0,-96 -18,-90Z" fill="#dcc69a" stroke="none"/>`;
const post=`<rect x="56" y="-50" width="16" height="50" fill="#a8a294"/><path d="M54,-50 L64,-58 L74,-50Z" fill="#a8a294"/><g transform="translate(64,-30) scale(.3)"><path d="M0,-17 L4.5,-4.5 L17,0 L4.5,4.5 L0,17 L-4.5,4.5 L-17,0 L-4.5,-4.5Z" fill="#7a7468"/></g>`;
const pine=x=>`<g transform="translate(${x},0) scale(.5)"><rect x="-6" y="-40" width="12" height="40" fill="#8a5a3a"/><path d="M-46,-40 Q-14,-56 0,-70 Q14,-56 46,-40 Q0,-48 -46,-40Z M-38,-66 Q-11,-80 0,-94 Q11,-80 38,-66 Q0,-74 -38,-66Z" fill="#4f8a4a"/></g>`;
/* 三色忍者煙（從火見櫓頂端往上冒） */
const SDX=TOWER.x-EX.x,SDY=TOWER.y-232-EX.y;
const smoke=()=>`<g transform="translate(${SDX},${SDY})"><style>.sk25{animation:sk25 2.6s ease-in-out infinite alternate}@keyframes sk25{from{transform:translateX(-4px)}to{transform:translateX(5px)}}</style><g class="sk25" opacity=".9">`+
 [['#c8a8e8',-10],['#f0c060',0],['#a8d0ee',10]].map(([c,x])=>{const d=`M${x},-6 Q${x-10},-50 ${x+4},-100 Q${x+16},-150 ${x},-200 Q${x-12},-240 ${x+6},-280`;return `<path d="${d}" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`}).join('')+`</g></g>`;
const dots=y=>`<g class="qbob">${H.bubble(0,y,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`;
let lit=false;
const isLit=()=>lit||H.isFound(N);
const svg=found=>{let g=`<ellipse cx="0" cy="4" rx="56" ry="7" fill="#3a4a30" opacity=".12" stroke="none"/>${pine(-66)}${pine(92)}${steps}${post}`;
 if(isLit())g+=T(-42,4,1,guard(1,'fq','stand'))+(found?'':T(-42,4,1,dots(-80)))+smoke();
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${g}</g>`};
const pv=()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV25?H.PV25():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 12 120 66" preserveAspectRatio="xMidYMid slice"')}</div>`;
H.EXITS[N]={x:EX.x,y:EX.y,w:0,h:0,svg,ask:{pv,title:'要跟守門老師上山去忍者學校嗎？',
 text:'守門老師：看到三色狼煙，我就下山來接你了。<br>山上就是<b>忍者學校</b>：教室、操場、手裡劍靶場、變身術課⋯今天還有畢業考試喔。',
 again:'守門老師：又要上山啦？抓緊，我們從樹梢上跳過去！',
 go:'🍃 跟老師跳上樹梢',wait:'之後再說',waitMsg:'守門老師：好，我在山路口等你，想上山再來找我。'}};
const E=H.EXITS[N];
const open=()=>{E.w=W;E.h=HH};
const redraw=()=>{try{H.drawExits&&H.drawExits()}catch(_){}};
let busy=false;
function light(){busy=true;lit=true;redraw();
 H.toast('瞭望台上的忍者：要去山上的學校？我點三色狼煙，老師看到就會下山來接你！',3000);
 try{H.tone(523,.12,'triangle',.04);setTimeout(()=>H.tone(784,.16,'triangle',.04),140)}catch(_){}
 const s0=Math.max(H.view().s,H.scr().base*1.1);try{H.tweenTo(s0,TOWER.x,TOWER.y-320,700)}catch(_){}
 setTimeout(()=>{if(H.scene()!==FROM){busy=false;return}try{H.tweenTo(H.view().s,EX.x,EX.y-40,1400)}catch(_){}},2000);
 setTimeout(()=>{busy=false;if(H.scene()!==FROM)return;open();redraw();H.toast('守門老師：（從山路跳下來）是你要上山吧？',2200);
  setTimeout(()=>{if(H.scene()===FROM&&H.askExit)H.askExit(N)},1100)},3600)}
/* 第 24 關的彩蛋包一層：點火見櫓 → 點狼煙（去過之後：畫面移到山路口） */
let wrapped=null;
function wrap(){const cur=H.TAPHOOKS[FROM];if(cur&&cur===wrapped)return;const prev=cur;
 wrapped=(x,y)=>{if(Math.abs(x-TOWER.x)<=42&&y<=TOWER.y+8&&y>=TOWER.y-240&&(H.canFind(N)||H.isFound(N))&&!(H.lock20&&H.lock20(N))){
   if(busy)return true;
   if(isLit()){open();redraw();try{H.tweenTo(H.view().s,EX.x,EX.y-40,800)}catch(_){}H.toast('瞭望台上的忍者：老師已經在北邊的山路口等你囉！',2400);return true}
   light();return true}
  return prev?prev(x,y):false};
 H.TAPHOOKS[FROM]=wrapped}
H.NGHOOKS.push(sc=>{lit=false;busy=false;if(H.isFound(N))open();else{E.w=0;E.h=0}if(sc===FROM)wrap()});
wrap();
})();
