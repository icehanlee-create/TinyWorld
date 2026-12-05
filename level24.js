/* 奇幻小鎮大搜查．忍者村（第 24 關，找路發現；2026-12-03 入口改成第 8 關竹林神社追小忍者）
   使用者定案（2026-12-02）：主題＝天守閣記憶：忍者村；入口＝第 9 關天守閣前石階上的長者（C：白髮髮髻＋茶色羽織＋抱著舊頭巾）；
   時間＝黃昏（橘紅天空＋深藍山影）；場景元素＝屋頂與屋簷、機關屋、修行場、山村生活（四個都要）；物件＝老朋友 2（三色糰子、竹蜻蜓）＋新 10，不 BORROW；
   不畫在冒險地圖上（回憶裡的地方，只在地圖下方出現卡片）；穿著＝粗布和服村民＋約 3 成忍者（大人：包頭巾只露眼睛 E／F／H、斗笠＋遮口布 D；小孩：包頭巾但臉露出來）；
   頭巾後面一律是兩條長頭帶，從後頸垂到背上（使用者 12-02：不是蝴蝶結、不是從眼睛高度）；過場＝翻開舊畫卷。
   之後的系列：忍者學校（25）→ 忍者大村 → 古戰場（見《未來構想》）。這關北邊山上看得到忍者學校的屋頂和旗子（伏筆）。
   場景（上北下南）：北＝瀑布與修行場（竹樁、飛鏢靶、走鋼索、水面浮木）；中＝機關屋＋屋頂街＋火見櫓；南＝山村（茅草屋、茶屋、水車、井、晾衣）；
   東＝小溪、稻田、土藏；西＝竹林、忍犬訓練。 */
(function(){
const H=window.TH;if(!H)return;
const N=24;
const {T,f,r,sr,pk,ri,OL,SKIN,act,wrapAn,pickView,walkPose,add,mark,canPlace,scatter,chaikin,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,RIDES,HERE,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,
 tone,toast,typeOf,HATS,bench}=H;
const NS_='stroke="none"';
const isBk=v=>v==='back'||v==='bq';
const WOOD='#a8703f',WOOD2='#c99a5b',DKW='#6a4a32',THATCH='#c9a45e',THATCH2='#a8864a',PLAST='#efe6d2',TILE='#5a5f70',GR='#a9ae6c',GR2='#98a05e',DIRT='#d6bd8e';

/* ================= 1. 場景範圍、天空、場地邊緣 ================= */
const X0=450,X1=2250,Y1=2400; /* 約 7.02 畫面（2026-12-01 規則：一開始就做到 7～7.5 畫面） */
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[1350,2120]};
H.TARGET[N]=330;
H.SKYC[N]='#f0a878';H.SKYY[N]=430;
H.EDGEM[N]='LRB';H.EDGED[N]='LRB';
H.EDGEDECO[N]=[['bamboo24',2.4],['pine',1],['rock24',.8],['bush',1.2]];
H.FRINGE[N]=[['bamboo24',1.4],['bush',2],['rock24',1],['grassClump',2]];
H.DENS[N]=1;

/* ================= 2. 穿著：粗布和服的村民＋約 3 成忍者 ================= */
/* 忍者頭巾（使用者選 E／F／H＋斗笠 D；小孩臉露出來）。頭巾後面：兩條長頭帶從後頸垂到背上 */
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
/* 忍者（大人）：E／F／H 包頭巾只露眼睛、D 斗笠＋遮口布 */
const ninja=(o={})=>{const k=o.k||pk(['E','E','F','H','D']),c=o.c||pk(NINC);return {top:'long',bottom:'pants',shirt:c,pants:c,boots:'#262a36',hair:c,hs:0,hat:pk(HT[k]),skin:o.skin||pk([SKIN[0],SKIN[1],SKIN[2]]),belt:pk(['#5a5f70','#8a2f2f','#5a5f70']),plain:true}};
/* 忍者（小孩）：臉露出來 */
const ninK=(o={})=>{const i=o.i??ri(0,3),c=['#3f5a8a','#4a4a6a','#3f6a6a','#6a4a7a'][i];return {top:'long',bottom:'pants',shirt:c,pants:c,boots:'#262a36',hair:c,hs:0,hat:HT.K[i],skin:o.skin||pk([SKIN[0],SKIN[1]]),belt:'#f0c040',plain:true}};
const girlO={top:'long',bottom:'pants',shirt:'#d9768a',pants:'#d9768a',boots:'#6a3a4a',hair:'#d9768a',hs:0,hat:HT.girl,skin:'#f2c9a0',belt:'#f0c040',plain:true};
const KIMC=['#6a7a9a','#8a6a4a','#5a7a5a','#9a5a4a','#7a6a8a','#a8885a','#5a6a7a'],OBI=['#3a3550','#8a2f2f','#c9a45e','#2f4a3a'],NOR=['#6a5a48','#5a6a7a','#7a6a52','#4a5a4a','#8a5a42'];
OUTFITS[N]=o=>{if(o.top)return o;
 o.skin=o.skin||pk([SKIN[0],SKIN[1],SKIN[1],SKIN[2],SKIN[3]]);
 if(o.plain)return o;
 const k=r();
 if(k<.28){const n=ninja();Object.assign(o,n,{plain:undefined,extra:o.extra,hat:o.hat==null||o.hat<0?n.hat:n.hat});return o}
 if(k<.64){o.top='kimono';o.bottom='kimono';o.kim='B';o.shirt=o.shirt||pk(KIMC);o.obi=pk(OBI);o.pat=r()<.5?pk(['#f4eee2','#3a3550']):undefined}
 else{o.top='long';o.bottom='pants';o.shirt=o.shirt||pk(NOR);o.pants=o.pants||pk(['#4a4f5c','#5a4a3a','#3d3833'])}
 if(o.hat==null){const h=r();o.hat=h<.3?HT.kasa:h<.55?pk(HT.ker):-1}
 return o};
/* 指定方向的人 */
const P=(x,y,dir,view,pose,wear,o={},anim)=>act(x,y,dir,{view,pose,...wear,...o},anim);
const vil=(o={})=>({top:'kimono',bottom:'kimono',kim:'B',shirt:pk(KIMC),obi:pk(OBI),plain:true,...o});
const farm=(o={})=>({top:'long',bottom:'pants',shirt:pk(NOR),pants:'#4a4f5c',plain:true,...o});
const sh=(w,o=.14)=>`<ellipse cx="3" cy="1" rx="${w}" ry="${f(w*.18)}" fill="#3a2e40" opacity="${o}" ${NS_}/>`;
const glow=(x,y,rr,o=.35,col='#ffd88a')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${col}" opacity="${f(o*.5)}" ${NS_}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr*.55)}" fill="${col}" opacity="${f(o)}" ${NS_}/>`;

/* ================= 3. 動物：小飛鼠（故事）、忍犬 ================= */
function momonga(v='front',sad){let g=`<ellipse cx="0" cy="0" rx="12" ry="3" fill="#000" opacity=".12" ${NS_}/>`;
 /* 張開的飛膜（滑翔）／縮起來 */
 g+=`<path d="M-16,-12 Q-18,-22 -10,-24 L10,-24 Q18,-22 16,-12 Q8,-6 0,-8 Q-8,-6 -16,-12Z" fill="#a8866a"/><ellipse cx="0" cy="-16" rx="9" ry="10" fill="#c4a484"/><ellipse cx="0" cy="-13" rx="5" ry="6" fill="#f4e8d8" ${NS_}/>`;
 g+=`<path d="M-4,-6 Q-2,4 -8,6" fill="none" stroke="#a8866a" stroke-width="4" stroke-linecap="round"/>`;
 g+=`<ellipse cx="0" cy="-28" rx="9" ry="8" fill="#c4a484"/><path d="M-8,-33 L-9,-39 L-4,-35Z M8,-33 L9,-39 L4,-35Z" fill="#c4a484" stroke-width="1.2"/>`;
 /* 紅色小頭巾（綁在頭上，結在旁邊） */
 g+=`<path d="M-9,-31 Q0,-36 9,-31 L9,-28 Q0,-32 -9,-28Z" fill="#c4473a" stroke-width="1.2"/><path d="M9,-30 l5,-3 l-1,5Z" fill="#c4473a" stroke-width="1"/>`;
 if(!isBk(v)){const dx=v==='fq'?2:0;g+=sad?`<path d="M${-4+dx},-27 h3 M${1+dx},-27 h3" stroke="#222" stroke-width="1.4"/>`:`<circle cx="${-3.2+dx}" cy="-27" r="2.2" fill="#222" ${NS_}/><circle cx="${3.2+dx}" cy="-27" r="2.2" fill="#222" ${NS_}/><circle cx="${-2.6+dx}" cy="-27.8" r=".7" fill="#fff" ${NS_}/><circle cx="${3.8+dx}" cy="-27.8" r=".7" fill="#fff" ${NS_}/>`;
  g+=`<ellipse cx="${dx}" cy="-23.5" rx="1.3" ry="1" fill="#5a3a2a" ${NS_}/>`}
 if(sad)g+=`<path d="M-14,-26 q-3,-3 0,-6 M14,-26 q3,-3 0,-6" fill="none" stroke="#a8d0ee" stroke-width="1.6"/>`;
 return g}
H.momonga24=momonga;
function shiba(c='#d9a060'){const blk=c==='#3d3833',w=PA_WH,tan='#c98a52';
 let s=`<ellipse cx="0" cy="1" rx="14" ry="3" fill="#000" opacity=".1" ${PA_NS}/>`;
 s+=`<path d="M-11,-9 Q-19.4,-12 -17.6,-19.4 Q-15,-23.4 -11.6,-20.4 Q-14,-17.4 -10.4,-14Z" fill="${c}"/><path d="M-12,-11.4 Q-16.8,-13 -16,-17.6 Q-14.8,-19.6 -13.4,-18.6 Q-14.4,-15.4 -11.4,-13.6Z" fill="${w}" ${PA_NS}/>`;
 s+=`<path d="M-14,0 Q-16,-12 -6,-13 Q6,-15 10,-8 Q13,-3 11,0Z" fill="${c}"/><path d="M-8,-.4 Q2,-4 9,-1.6 L9,0 H-8Z" fill="${w}" ${PA_NS}/><path d="M-9,-.6 v-2 M7,-.6 v-2" fill="none" stroke-width="1"/>`;
 s+=`<path d="M5,-11 Q4,-22 12,-23 Q20,-22 20,-15 L24,-13 Q22,-9 17,-9 Q11,-7 5,-11Z" fill="${c}"/><path d="M8,-20 L8,-27.4 L12,-22Z M14,-22 L17,-28.4 L18,-21Z" fill="${c}" stroke-width="1.2"/><path d="M8.8,-21.6 L8.9,-25.2 L10.8,-22.4Z M15,-22 L16.7,-26 L17.2,-21.6Z" fill="${blk?'#f2c8b8':'#f6e4cc'}" ${PA_NS}/>`;
 s+=`<path d="M11.6,-12.6 Q13.6,-15.8 17.4,-14.6 Q21,-15.4 24,-13 Q22,-9 17,-9 Q12.6,-8.4 11.6,-12.6Z" fill="${w}" ${PA_NS}/>`;
 if(blk)s+=`<circle cx="14.6" cy="-19.6" r="1" fill="${tan}" ${PA_NS}/>`;
 s+=paEye(15,-17,1.2,1.45)+(blk?'':paBlush(14.6,-13.8,1))+paNose(23.8,-13.2,1.5,1.2)+`<path d="M19.6,-11 q1.4,.8 2.8,-.2" fill="none" stroke-width=".8"/>`;
 s+=`<path d="M4,-11 Q8,-8 12,-10" fill="none" stroke="#3f5a8a" stroke-width="2.4"/>`;
 return s}

/* ================= 4. 物件與干擾物（12 種 × 4 個；原圖最長邊約 34） ================= */
const star4=(c,hole=true)=>`<path d="M0,-17 L4.5,-4.5 L17,0 L4.5,4.5 L0,17 L-4.5,4.5 L-17,0 L-4.5,-4.5Z" fill="${c}"/>`+(hole?`<circle r="3.4" fill="#fbf6ea" stroke-width="1.2"/>`:'');
Object.assign(ART,{
 /* 手裡劍：鐵灰四角星、中間圓孔 */
 shuri24:`<g transform="rotate(12)">${star4('#8a909c')}<path d="M0,-17 L4.5,-4.5 L0,0Z M17,0 L4.5,4.5 L0,0Z M0,17 L-4.5,4.5 L0,0Z M-17,0 L-4.5,-4.5 L0,0Z" fill="#b8bec8" ${NS_}/><circle r="3.4" fill="#fbf6ea" stroke-width="1.2"/></g>`,
 /* 苦無：菱形刀身、纏繩握柄、尾端圓環 */
 kunai24:`<g transform="rotate(-40)"><path d="M0,-20 L5,-6 L2,-2 H-2 L-5,-6Z" fill="#a8aeb8"/><path d="M0,-20 L0,-3" stroke="#e4e8ee" stroke-width="1.2"/><rect x="-2.4" y="-2" width="4.8" height="14" fill="#3a3550"/><path d="M-2.4,1 l4.8,2 M-2.4,5 l4.8,2 M-2.4,9 l4.8,2" stroke="#8a2f2f" stroke-width="1"/><circle cy="15.5" r="3.6" fill="none" stroke-width="2.6"/><circle cy="15.5" r="3.6" fill="none" stroke="#a8aeb8" stroke-width="1.2"/></g>`,
 /* 忍術卷軸：米色捲軸、深藍封面、紅繩 */
 scroll24:`<g transform="rotate(-10)"><path d="M-16,-10 H10 V12 H-16Z" fill="#f2e4c0"/><path d="M-10,-4 V8 M-4,-6 V6 M2,-4 V9" stroke="#3a3436" stroke-width="1.6"/><rect x="8" y="-13" width="9" height="28" rx="4" fill="#efe2c0"/><rect x="10" y="-16" width="5" height="34" rx="2" fill="#8a5a32"/><rect x="-19" y="-12" width="4" height="26" rx="1.5" fill="#8a5a32"/></g>`,
 smoke24:`<circle cy="3" r="13" fill="#2e2e36"/><path d="M-12,0 Q0,4 12,0 L12,5 Q0,9 -12,5Z" fill="#f4eee2" stroke-width="1.1"/><path d="M-6,-6 Q-3,-9 1,-8" fill="none" stroke="#5a5a66" stroke-width="2" stroke-linecap="round"/><path d="M0,-10 Q3,-15 6,-17" fill="none" stroke="#c99a5b" stroke-width="2"/><circle cx="6.5" cy="-17.5" r="1.6" fill="#f0a040" ${NS_}/>`,
 /* 鉤繩：麻繩圈＋三爪鐵鉤 */
 hook24:`<ellipse cx="-6" cy="8" rx="10" ry="7" fill="none" stroke="${OL}" stroke-width="6"/><ellipse cx="-6" cy="8" rx="10" ry="7" fill="none" stroke="#c9a46a" stroke-width="3.8"/><path d="M3,6 Q10,0 9,-8" fill="none" stroke="${OL}" stroke-width="4.4"/><path d="M3,6 Q10,0 9,-8" fill="none" stroke="#c9a46a" stroke-width="2.6"/><path d="M9,-8 V-14 M9,-12 Q2,-12 1,-19 M9,-12 Q16,-12 17,-19 M9,-14 V-20" fill="none" stroke="${OL}" stroke-width="3.8" stroke-linecap="round"/><path d="M9,-8 V-14 M9,-12 Q2,-12 1,-19 M9,-12 Q16,-12 17,-19 M9,-14 V-20" fill="none" stroke="#8a909c" stroke-width="2" stroke-linecap="round"/>`,
 mizu24:`<ellipse cy="2" rx="17" ry="12" fill="#c99a5b"/><ellipse cy="2" rx="9" ry="6" fill="#7cc0cc" stroke-width="1.2"/>`+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${f(9*Math.cos(a))},${f(2+6*Math.sin(a))} L${f(17*Math.cos(a))},${f(2+12*Math.sin(a))}" stroke="#8a5a32" stroke-width="1"/>`}).join('')+`<rect x="-5" y="-1" width="10" height="6" rx="1" fill="#a8703f" stroke-width="1.2"/>`,
 /* 斗笠：稻草色圓錐、紅色下巴繩 */
 kasa24:`<path d="M-19,6 Q0,-22 19,6 Q0,2 -19,6Z" fill="#e0c47e"/><path d="M0,-14 L-14,4 M0,-14 L-6,5 M0,-14 L6,5 M0,-14 L14,4" stroke="#b0904e" stroke-width="1"/><circle cy="-14" r="2.4" fill="#8a5a32"/><path d="M-11,5 Q0,17 11,5" fill="none" stroke="#c4473a" stroke-width="2"/>`,
 tube24:`<g transform="rotate(14)"><rect x="-7" y="-15" width="14" height="30" rx="3" fill="#8fae5a"/><path d="M-7,-2 H7" stroke-width="1.6"/><path d="M-3,-12 V12" stroke="#b8d080" stroke-width="2" opacity=".8"/><rect x="-4" y="-19" width="8" height="5" rx="1.5" fill="#a8703f"/><path d="M-7,-10 Q-16,-4 -12,10 Q-8,16 -7,12" fill="none" stroke="#8a2f2f" stroke-width="1.8"/></g>`,
 /* 飯糰：白色三角＋海苔 */
 oni24:`<path d="M0,-15 Q4,-15 15,8 Q17,13 11,14 H-11 Q-17,13 -15,8 Q-4,-15 0,-15Z" fill="#fbfaf4"/><rect x="-7" y="3" width="14" height="11" fill="#2f3a2a"/><circle cx="-3" cy="-6" r=".9" fill="#d8d4c4" ${NS_}/><circle cx="4" cy="-3" r=".9" fill="#d8d4c4" ${NS_}/>`,
 /* 竹笛：細長竹管、指孔、紅流蘇 */
 fue24:`<g transform="rotate(-35)"><rect x="-3" y="-19" width="6" height="36" rx="2.4" fill="#c9b070"/><path d="M-3,-8 H3 M-3,8 H3" stroke-width="1"/>`+[-14,-3,2,7,12].map(y=>`<circle cy="${y}" r="1.1" fill="#3d3833" ${NS_}/>`).join('')+`<path d="M0,17 Q-2,22 0,25 M0,17 Q2,22 1,25" fill="none" stroke="#c4473a" stroke-width="1.8"/></g>`});
Object.assign(DECOY,{
 starCk24:(()=>{let p='';for(let i=0;i<12;i++){const a=i*Math.PI/6-Math.PI/2,r=i%2?6:17;p+=(i?'L':'M')+f(r*Math.cos(a))+','+f(r*Math.sin(a))}return `<g transform="rotate(8)"><path d="${p}Z" fill="#4a4f5c"/><circle r="3.2" fill="#fbf6ea" stroke-width="1.1"/></g>`})(),
 trowel24:`<g transform="rotate(-40)"><path d="M0,-20 L5,-6 L2,-2 H-2 L-5,-6Z" fill="#3a3f4a"/><rect x="-2.4" y="-2" width="4.8" height="14" fill="#2e2e36"/><circle cy="15.5" r="3.8" fill="none" stroke-width="2.8"/><circle cy="15.5" r="3.8" fill="none" stroke="#c4473a" stroke-width="1.4"/></g>`,
 roll24:`<path d="M-15,-13 H15 V13 H-15Z" fill="#f1e2b8"/><path d="M-10,8 Q-6,0 -2,4 Q4,8 6,-2" fill="none" stroke="#8a6a3a" stroke-width="1.6" stroke-dasharray="2.4 2.4"/><path d="M6,-7 L11,-2 M11,-7 L6,-2" fill="none" stroke="#d8413a" stroke-width="2.4" stroke-linecap="round"/><path d="M-12,-6 Q-9,-11 -6,-6Z" fill="#9a8a7a" stroke-width="1"/><rect x="-21" y="-15" width="7" height="30" rx="3.5" fill="#e3cf9a"/><rect x="14" y="-15" width="7" height="30" rx="3.5" fill="#e3cf9a"/><path d="M-17.5,-15 V15 M17.5,-15 V15" fill="none" stroke="#c9b078" stroke-width="1.2"/>`,
 jarB24:`<circle cy="2" r="13" fill="#353b5c"/><path d="M-10,-4 Q0,4 10,-6 M-12,4 Q0,10 12,2 M-6,-10 Q2,-2 4,12" fill="none" stroke="#5a6080" stroke-width="1.4"/><path d="M8,-8 Q14,-16 10,-20" fill="none" stroke="#353b5c" stroke-width="2"/>`,
 rope24:`<g transform="rotate(-25)"><path d="M0,20 V-4" stroke="${OL}" stroke-width="4.4"/><path d="M0,20 V-4" stroke="#b88454" stroke-width="2.6"/><path d="M-9,-20 V-8 Q-9,-4 0,-4 Q9,-4 9,-8 V-20 M0,-4 V-21" fill="none" stroke="${OL}" stroke-width="3.6" stroke-linecap="round"/><path d="M-9,-20 V-8 Q-9,-4 0,-4 Q9,-4 9,-8 V-20 M0,-4 V-21" fill="none" stroke="#8a909c" stroke-width="2" stroke-linecap="round"/></g>`,
 lid24:`<ellipse cy="2" rx="16" ry="11" fill="#c99a5b"/><path d="M-10,-6 V10 M-3,-9 V13 M4,-9 V13 M11,-6 V10" stroke="#9a6a42" stroke-width="1"/><rect x="-12" y="-1" width="24" height="5" rx="2" fill="#8a5a32"/>`,
 sieve24:`<path d="M-19,6 Q0,-22 19,6 Q0,2 -19,6Z" fill="#d6b670"/><path d="M-12,-1 L4,5 M-6,-8 L12,1 M0,-13 L16,4 M12,-1 L-4,5 M6,-8 L-12,1 M0,-13 L-16,4" stroke="#a8884a" stroke-width="1"/><path d="M-19,6 Q0,2 19,6" fill="none" stroke="#8a6a3a" stroke-width="2.4"/>`,
 bamb24:`<g transform="rotate(14)"><rect x="-6" y="-15" width="12" height="30" rx="2" fill="#a8c070"/><path d="M-6,-1 H6" stroke-width="1.6"/><ellipse cy="-15" rx="6" ry="2" fill="#e8dca8" stroke-width="1"/></g>`,
 peb24:`<path d="M0,-15 Q4,-15 15,8 Q17,13 11,14 H-11 Q-17,13 -15,8 Q-4,-15 0,-15Z" fill="#fbfaf4"/><path d="M-7.15,-7 Q-2.36,-15 0,-15 Q2.36,-15 7.15,-7 Q0,-5 -7.15,-7Z" fill="#2f3a2a"/><circle cx="0" cy="3" r="4.4" fill="#c4473a" stroke-width="1.1"/><circle cx="-1.2" cy="1.8" r="1.2" fill="#f08a80" ${NS_}/>`,
 twig24:`<g transform="rotate(-35)"><rect x="-3" y="-19" width="6" height="36" rx="2.4" fill="#8a5a32"/><rect x="-3.4" y="-19" width="6.8" height="5" fill="#e0b44a"/><rect x="-3.4" y="12" width="6.8" height="5" fill="#e0b44a"/>`+[-8,-3,2,7].map(y=>`<circle cy="${y}" r="1.1" fill="#fbf6ea" ${NS_}/>`).join('')+`</g>`,
 beads24:`<path d="M-14,13 L14,-13" fill="none" stroke="${OL}" stroke-width="3"/><path d="M-14,13 L14,-13" fill="none" stroke="#e0c890" stroke-width="1.2"/><circle cx="-6" cy="6" r="5" fill="#7ab0d0"/><circle cx="0" cy="0" r="5" fill="#f0c040"/><circle cx="6" cy="-6" r="5" fill="#c4473a"/><circle cx="-7" cy="4.5" r="1.4" fill="#fff" ${NS_}/><circle cx="-1" cy="-1.5" r="1.4" fill="#fff" ${NS_}/><circle cx="5" cy="-7.5" r="1.4" fill="#fff" ${NS_}/>`,
 spoon24:`<g transform="rotate(-10)"><rect x="-2.6" y="-8" width="5.2" height="28" rx="2" fill="#c8b060"/><rect x="-15" y="-12" width="30" height="5.6" rx="2.6" fill="#c8b060"/><path d="M-2.6,4 h5.2 M-9,-12 v5.6 M9,-12 v5.6" stroke-width="1"/></g>`});
/* 老朋友：三色糰子（第 6 關）、竹蜻蜓（第 8 關）——後備 */
if(!ART.sk_dango)ART.sk_dango=`<path d="M-14,13 L14,-13" fill="none" stroke="${OL}" stroke-width="4.4"/><path d="M-14,13 L14,-13" fill="none" stroke="#c99a5b" stroke-width="2.2"/><circle cx="-6" cy="6" r="5.6" fill="#f4b6c8"/><circle cx="0" cy="0" r="5.6" fill="#fbf6ea"/><circle cx="6" cy="-6" r="5.6" fill="#a8c47a"/>`;
if(!ART.sk_takekopter)ART.sk_takekopter=`<path d="M0,-6 V20" fill="none" stroke="${OL}" stroke-width="4.6"/><path d="M0,-6 V20" fill="none" stroke="#d8c070" stroke-width="2.4"/><path d="M-15,-9 Q-6,-14 0,-8 Q6,-2 15,-7 Q6,-9 0,-6 Q-8,-5 -15,-9Z" fill="#c8b060"/><path d="M-12,-8 Q0,-9 12,-7" fill="none" stroke="#a89040" stroke-width="1"/><circle cx="0" cy="-7" r="2" fill="#8a6a4a" stroke-width="1"/>`;
const OLD={sk_dango:{id:'sk_dango',name:'三色糰子',short:'糰子',r:14,rot:20},sk_takekopter:{id:'sk_takekopter',name:'竹蜻蜓',short:'竹蜻蜓',r:14,rot:20}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const tr='tr24',md='md24',vl='vl24',wN='wN24',wS='wS24',eN='eN24',eS='eS24';
const TYPES=[
 old('sk_dango',[vl,md,eS,vl]),old('sk_takekopter',[wS,vl,md,tr]),
 {id:'shuri24',name:'手裡劍',short:'手裡劍',r:15,rot:30,regions:[tr,wN,md,vl]},
 {id:'kunai24',name:'苦無',short:'苦無',r:15,rot:15,regions:[tr,md,eN,vl]},
 {id:'scroll24',name:'忍術卷軸',short:'卷軸',r:15,rot:12,regions:[md,tr,wS,vl]},
 {id:'smoke24',name:'煙霧彈',short:'煙霧彈',r:14,rot:15,regions:[md,eN,tr,vl]},
 {id:'hook24',name:'鉤繩',short:'鉤繩',r:15,rot:10,regions:[md,wN,vl,eS]},
 {id:'mizu24',name:'水蜘蛛',short:'水蜘蛛',r:16,rot:6,regions:[tr,eS,md,vl],float:true},
 {id:'kasa24',name:'斗笠',short:'斗笠',r:16,rot:10,regions:[vl,eS,md,wN]},
 {id:'tube24',name:'竹筒水壺',short:'水壺',r:15,rot:12,regions:[tr,vl,wS,md]},
 {id:'oni24',name:'飯糰',short:'飯糰',r:14,rot:12,regions:[vl,eS,tr,md]},
 {id:'fue24',name:'竹笛',short:'竹笛',r:15,rot:15,regions:[md,vl,eN,tr]}];
LEVELS[N].types=TYPES;
/* BORROW：不借（使用者 12-02） */

/* ================= 5. 地形（地面層） ================= */
/* 小溪：瀑布潭 → 一路往南（偏東） */
const CR=[[1760,640],[1790,800],[1735,1000],[1795,1250],[1770,1500],[1850,1750],[1885,2000],[1925,2250],[1950,2520]];
const CRP=chaikin(CR,3);
const dSeg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)};
const creekD=(x,y)=>{let m=1e9;for(let i=1;i<CRP.length;i++){const d=dSeg(x,y,CRP[i-1],CRP[i]);if(d<m)m=d}return m};
const creekX=y=>{for(let i=1;i<CRP.length;i++){const a=CRP[i-1],b=CRP[i];if(y>=a[1]&&y<=b[1])return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])}return CRP[CRP.length-1][0]};
const POND={cx:1760,cy:610,rx:165,ry:68};
const PADDY=[[2015,1745,215,140],[2015,1915,215,140],[2015,2085,215,140]]; /* 12-02 使用者選 R1：田往東移，西邊留田邊小路 */
const BRIDGE=[[creekX(1000),1000],[creekX(1560),1560],[creekX(2040),2040]];
const onBridge=(x,y)=>BRIDGE.some(([bx,by])=>Math.abs(x-bx)<46&&Math.abs(y-by)<26);
const inPond=(x,y)=>((x-POND.cx)/POND.rx)**2+((y-POND.cy)/POND.ry)**2<1;
const inPaddy=(x,y)=>PADDY.some(([a,b,w,h])=>x>a+6&&x<a+w-6&&y>b+6&&y<b+h-6);
const isWater=(x,y)=>!onBridge(x,y)&&(inPond(x,y)||inPaddy(x,y)||(y>600&&creekD(x,y)<26));
WATERFN[N]=isWater;
const PATHS=[
 [[1350,2470],[1340,2200],[1260,1960],[1250,1700],[1250,1480]],                 /* 村口 → 機關屋 */
 [[1080,1470],[1040,1250],[1120,1060],[1250,900],[1260,760]],                   /* 機關屋西側 → 修行場 */
 [[1260,1960],[1000,1980],[760,2060],[560,2120]],                               /* 往西：茅草屋 */
 [[1250,1700],[1520,1600],[BRIDGE[1][0],1560],[2000,1520],[2200,1460]],        /* 往東：小橋 → 土藏 */
 [[1120,1060],[1450,1000],[BRIDGE[0][0],1000],[2000,960],[2180,880]],          /* 北段往東 */
 [[1340,2200],[1620,2120],[BRIDGE[2][0],2040],[1975,2010],[1975,1720]], /* 南段往東：稻田 */
 [[1040,1250],[800,1240],[560,1300]],[[1250,900],[900,860],[620,820]]];          /* 往西：屋頂街、竹林 */
function ground(){let s='';const S=H.SCENES[N],GX=S.x0-520,GW=S.x1-S.x0+1040;
 s+=`<defs><linearGradient id="sky24" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a4a7a"/><stop offset=".45" stop-color="#d9787a"/><stop offset=".8" stop-color="#f0a878"/><stop offset="1" stop-color="#f8d098"/></linearGradient></defs>`;
 s+=`<style>.wf24{animation:wf24 .9s linear infinite}@keyframes wf24{from{transform:translateY(0)}to{transform:translateY(24px)}}.kr24 .rw24{animation:rw24 2.4s ease-in-out}@keyframes rw24{0%,100%{transform:scaleX(1)}25%{transform:scaleX(0)}50%{transform:scaleX(-1)}75%{transform:scaleX(0)}}.kr24 .nh24{animation:nh24 2.4s ease-in-out}.nh24{opacity:0}@keyframes nh24{0%,25%,100%{opacity:0}35%,85%{opacity:1}}</style>`;
 s+=`<rect x="${GX}" y="-1400" width="${GW}" height="1000" fill="#5a4a7a" ${NS_}/><rect x="${GX}" y="-400" width="${GW}" height="880" fill="url(#sky24)" ${NS_}/>`;
 /* 夕陽＋晚霞雲 */
 s+=glow(1450,300,150,.35,'#ffe0a0')+`<circle cx="1450" cy="300" r="56" fill="#ffd27a" ${NS_}/>`;
 const cloud=(x,y,k,c)=>`<g transform="translate(${x},${y}) scale(${k})" fill="${c}" ${NS_}><ellipse cx="0" cy="0" rx="90" ry="14"/><ellipse cx="-30" cy="-8" rx="40" ry="14"/><ellipse cx="34" cy="-6" rx="46" ry="12"/></g>`;
 [[700,120,1.2],[1150,40,1],[1900,90,1.4],[2400,20,1],[300,60,1.1],[1600,180,.8]].forEach(([x,y,k],i)=>s+=cloud(x,y,k,i%2?'#f6b0a0':'#f8c8a8'));
 /* 遠山（深藍紫剪影，兩層） */
 const mtn=(x,y,w,hh,col)=>`<path d="M${x-w},${y} Q${f(x-w*.45)},${f(y-hh*.55)} ${f(x-w*.12)},${f(y-hh*.95)} Q${x},${y-hh-6} ${f(x+w*.14)},${f(y-hh*.92)} Q${f(x+w*.5)},${f(y-hh*.5)} ${x+w},${y}Z" fill="${col}"/>`;
 [[200,380,320,200],[760,380,360,240],[1380,380,340,210],[1960,380,380,250],[2560,380,320,200],[-260,380,300,180]].forEach(([x,y,w,hh])=>s+=`<g opacity=".75">${mtn(x,y,w,hh,'#6a5a8a')}</g>`);
 [[480,460,320,190],[1050,460,300,170],[1640,460,340,200],[2260,460,320,180],[-80,460,300,160]].forEach(([x,y,w,hh])=>s+=mtn(x,y,w,hh,'#4f4a72'));
 s+=`<rect x="${GX}" y="440" width="${GW}" height="40" fill="#4f4a72" ${NS_}/>`;
 /* 伏筆：北邊山上的忍者學校（屋頂＋操場旗子） */
 /* 12-02 使用者選 S1：正式的校舍（白牆＋兩層瓦屋頂＋門前小鳥居＋紅旗） */
 s+=`<g transform="translate(990,372) scale(1.25)"><rect x="-46" y="-26" width="92" height="26" fill="#efe6d2"/><path d="M-46,-26 V0 M-15,-26 V0 M15,-26 V0 M46,-26 V0" stroke="#6a4a32" stroke-width="2"/><rect x="-36" y="-20" width="14" height="10" fill="#ffd88a" stroke-width="1"/><rect x="22" y="-20" width="14" height="10" fill="#ffd88a" stroke-width="1"/>${glow(-29,-15,10,.4)}${glow(29,-15,10,.4)}`+
  `<path d="M-58,-24 L-40,-40 H40 L58,-24Z" fill="#5a5f70"/><rect x="-26" y="-58" width="52" height="18" fill="#efe6d2"/><path d="M-38,-56 L-20,-70 H20 L38,-56Z" fill="#5a5f70"/>`+
  `<g transform="translate(0,16)"><path d="M-14,0 V-18 M14,0 V-18" stroke="#c4473a" stroke-width="3"/><path d="M-20,-18 H20 M-16,-13 H16" stroke="#c4473a" stroke-width="3"/></g><path d="M60,0 V-46" stroke="#3a2e28" stroke-width="2"/><path d="M60,-46 L80,-41 L60,-36Z" fill="#c4473a" stroke-width="1.2"/>`+
  [[-80,20],[78,24],[96,36]].map(([x,y])=>`<g transform="translate(${x},${y})"><path d="M0,-30 L9,-14 L5,-14 L12,0 L-12,0 L-5,-14 L-9,-14Z" fill="#2f3a4a"/></g>`).join('')+`</g>`;
 /* 地面（黃昏暖色草地） */
 s+=`<path d="M${GX},470 Q600,450 1000,466 Q1400,452 1800,464 Q2200,450 ${GX+GW},466 V${S.y1+600} H${GX}Z" fill="${GR}"/>`;
 for(let i=0;i<110;i++){const x=sr(GX,GX+GW),y=sr(520,S.y1+300);s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sr(40,120))}" ry="${f(sr(10,24))}" fill="${pk([GR2,'#b4b878','#a2a866'])}" ${NS_} opacity=".8"/>`}
 /* 夕陽暖光 */
 s+=`<ellipse cx="1450" cy="900" rx="900" ry="500" fill="#ffb878" opacity=".12" ${NS_}/>`;
 /* 瀑布崖＋瀑布 */
 s+=`<path d="M1600,560 L1620,420 L1680,360 L1760,350 L1850,372 L1910,440 L1930,560 Q1760,590 1600,560Z" fill="#7a7488"/><path d="M1850,372 L1910,440 L1930,560 Q1880,566 1860,560 Z" fill="#666078" ${NS_}/>`;
 s+=`<path d="M1630,470 l30,-8 M1880,460 l24,6 M1660,520 l20,-4" stroke="#5a5470" stroke-width="2"/>`;
 s+=`<rect x="1728" y="356" width="64" height="230" fill="#bfe4ee"/><g class="wf24" ${NS_}>${[1736,1750,1764,1778].map(x=>`<path d="M${x},340 V600" stroke="#fff" stroke-width="2.4" stroke-dasharray="10 14" opacity=".8"/>`).join('')}</g><path d="M1728,356 V586 M1792,356 V586" fill="none" stroke-width="1.6"/>`;
 /* 潭＋小溪 */
 const crD='M'+CRP.map(p=>p.map(f).join(',')).join(' L');
 s+=`<path d="${crD}" fill="none" stroke="${OL}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="${crD}" fill="none" stroke="#7cb8c4" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/><path d="${crD}" fill="none" stroke="#a8d8e0" stroke-width="16" stroke-dasharray="30 50" stroke-linecap="round" opacity=".7"/>`;
 s+=`<ellipse cx="${POND.cx}" cy="${POND.cy}" rx="${POND.rx}" ry="${POND.ry}" fill="#7cb8c4"/><ellipse cx="${POND.cx}" cy="${POND.cy-12}" rx="${POND.rx-40}" ry="${POND.ry-30}" fill="#a8d8e0" opacity=".6" ${NS_}/><ellipse cx="1760" cy="588" rx="44" ry="10" fill="#fff" opacity=".7" ${NS_}/>`;
 /* 稻田（水田：有田埂） */
 PADDY.forEach(([a,b,w,h])=>{s+=`<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="6" fill="#c8b888"/><rect x="${a+6}" y="${b+6}" width="${w-12}" height="${h-12}" rx="4" fill="#8cb8b0"/>`;
  for(let x=a+20;x<a+w-10;x+=20)for(let y=b+20;y<b+h-10;y+=18)s+=`<path d="M${x},${y} l-3,-8 M${x},${y} l0,-9 M${x},${y} l3,-8" stroke="#5a8a3a" stroke-width="1.6"/>`;
  s+=`<path d="M${a+10},${b+16} H${a+w-10}" stroke="#ffe0a0" stroke-width="3" opacity=".4" ${NS_}/>`});
 /* 小路（踩實的泥土，不畫框線） */
 PATHS.forEach((pts,k)=>{const dd='M'+chaikin(pts,3).map(p=>p.map(f).join(',')).join(' L');s+=`<path d="${dd}" fill="none" stroke="#c9ae7e" stroke-width="${k===0?66:48}" stroke-linecap="round" stroke-linejoin="round" opacity=".7" ${NS_}/><path d="${dd}" fill="none" stroke="${DIRT}" stroke-width="${k===0?44:30}" stroke-linecap="round" stroke-linejoin="round" ${NS_}/>`});
 /* 小木橋 */
 BRIDGE.forEach(([x,y])=>{s+=`<path d="M${x-50},${y+8} Q${x},${y-14} ${x+50},${y+8} L${x+50},${y+26} Q${x},${y+6} ${x-50},${y+26}Z" fill="${WOOD2}"/>`;for(let i=-40;i<=40;i+=10)s+=`<path d="M${x+i},${f(y+10-14*(1-(i/50)**2))} v16" stroke="#9a6a42" stroke-width="1.2"/>`;
  s+=`<path d="M${x-50},${y-6} Q${x},${y-28} ${x+50},${y-6}" fill="none" stroke="#8a2f2f" stroke-width="4"/>`+[-46,0,46].map(i=>`<path d="M${x+i},${f(y+8-14*(1-(i/50)**2))} v-16" stroke="#8a2f2f" stroke-width="3.6"/>`).join('')});
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round">${s}</g>`}

/* ================= 6. 佈景美術 ================= */
function bamboo24(k=1){let s=`<g transform="scale(${f(k)})">`+sh(20,.14);
 [[-10,-96,0],[0,-110,1],[10,-90,2]].forEach(([x,h,i])=>{const c=['#7a9a4a','#8aaa52','#6f8e44'][i];s+=`<rect x="${x-3}" y="${h}" width="6" height="${-h}" fill="${c}" stroke-width="1.4"/>`;for(let y=h+22;y<-4;y+=24)s+=`<path d="M${x-3},${y} h6" stroke-width="1.2"/>`});
 s+=`<path d="M-2,-104 Q-20,-110 -28,-98 Q-18,-100 -4,-96Z M4,-98 Q22,-106 30,-94 Q18,-94 6,-90Z M-12,-80 Q-28,-82 -32,-70 Q-22,-74 -12,-74Z M12,-74 Q28,-76 30,-64 Q22,-68 12,-68Z" fill="#9ab85a" stroke-width="1.2"/>`;
 return s+`</g>`}
function rock24(k=1){return `<g transform="scale(${f(k)})">`+sh(30,.16)+`<path d="M-30,0 L-26,-18 L-12,-30 L6,-34 L22,-24 L30,-8 L28,0Z" fill="#9a9488"/><path d="M6,-34 L22,-24 L30,-8 L28,0 H10 L14,-18Z" fill="#847e74" ${NS_}/><path d="M-12,-30 L-4,-16 L14,-18" fill="none" stroke-width="1.2" opacity=".5"/><path d="M-24,-12 Q-14,-20 -2,-18" fill="none" stroke="#7a9a4a" stroke-width="4" stroke-linecap="round"/></g>`}
const hay24=()=>sh(26)+`<path d="M-24,0 Q-26,-30 0,-40 Q26,-30 24,0Z" fill="${THATCH}"/><path d="M-20,-10 Q0,-16 20,-10 M-22,-22 Q0,-28 22,-22" fill="none" stroke="${THATCH2}" stroke-width="1.6"/><path d="M0,-40 V-48 M-4,-46 L0,-40 L4,-46" stroke="${THATCH2}" stroke-width="2"/>`;
const wood24=()=>sh(30)+[[-18,-6],[0,-6],[18,-6],[-9,-20],[9,-20],[0,-34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#b88454"/><circle cx="${x}" cy="${y}" r="4.6" fill="#d9b080" stroke-width="1"/>`).join('');
const lanternS=()=>sh(12)+`<rect x="-5" y="-6" width="10" height="6" fill="#9a9488"/><rect x="-3" y="-26" width="6" height="20" fill="#9a9488"/><path d="M-12,-26 H12 L8,-36 H-8Z" fill="#9a9488"/><rect x="-8" y="-46" width="16" height="10" fill="#b0aa9c"/><rect x="-4" y="-44" width="8" height="6" fill="#ffd88a" stroke-width="1"/><path d="M-14,-46 L0,-56 L14,-46Z" fill="#8a8478"/>`;
/* 茅草屋（民家） */
function minka24(o={}){const w=o.w||180,h=o.h||70;let s=sh(w*.6,.16);
 s+=`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${PLAST}"/><path d="M${-w/2},${-h} V0 M${-w/6},${-h} V0 M${w/6},${-h} V0 M${w/2},${-h} V0 M${-w/2},${-h*.45} H${w/2}" stroke="${DKW}" stroke-width="3"/>`;
 s+=`<rect x="${-w/6+6}" y="${-h+10}" width="${w/3-12}" height="${h-10}" fill="#6a4a32"/><rect x="${-w/2+12}" y="${-h+12}" width="${w/3-26}" height="${h*.3}" fill="#ffd88a"/><path d="M${-w/2+12+(w/3-26)/2},${-h+12} v${h*.3}" stroke-width="1.2"/>`;
 s+=glow(-w/2+12+(w/3-26)/2,-h+12+h*.15,22,.35);
 s+=`<path d="M${-w/2-26},${-h+6} L${-w*.18},${-h-96} H${w*.18} L${w/2+26},${-h+6} Q0,${-h-6} ${-w/2-26},${-h+6}Z" fill="${THATCH}"/>`;
 s+=`<path d="M${-w*.18},${-h-96} H${w*.18} L${w*.12},${-h-110} H${-w*.12}Z" fill="#5a4a3a"/><path d="M${-w*.26},${-h-70} L${w*.26},${-h-70} M${-w*.36},${-h-40} L${w*.36},${-h-40}" stroke="${THATCH2}" stroke-width="2"/>`;
 for(let x=-w/2-16;x<w/2+16;x+=14)s+=`<path d="M${x},${-h+2} l3,-10" stroke="${THATCH2}" stroke-width="1.4"/>`;
 if(o.smoke)s+=`<g opacity=".5" ${NS_} fill="#e8e0f0"><circle cx="${w*.1}" cy="${-h-124}" r="8"/><circle cx="${w*.14}" cy="${-h-140}" r="10"/><circle cx="${w*.08}" cy="${-h-160}" r="12"/></g>`;
 return s}
/* 瓦屋頂的屋子（屋頂街：屋頂上有忍者跑） */
function tileHouse24(o={}){const w=o.w||170,h=o.h||80;let s=sh(w*.6,.16);
 s+=`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${PLAST}"/><path d="M${-w/2},${-h} V0 M${w/2},${-h} V0 M${-w/2},${-h*.5} H${w/2}" stroke="${DKW}" stroke-width="3"/>`;
 s+=`<rect x="${-w*.3}" y="${-h*.5+4}" width="${w*.24}" height="${h*.5-4}" fill="#6a4a32"/><rect x="${w*.08}" y="${-h+12}" width="${w*.3}" height="${h*.3}" fill="#ffd88a"/><path d="M${w*.08},${-h+12+h*.15} h${w*.3} M${w*.23},${-h+12} v${h*.3}" stroke-width="1.1"/>`+glow(w*.23,-h+12+h*.15,20,.3);
 s+=`<path d="M${-w/2-20},${-h+4} L${-w/2+10},${-h-60} H${w/2-10} L${w/2+20},${-h+4}Z" fill="${TILE}"/>`;
 for(let x=-w/2;x<w/2;x+=12)s+=`<path d="M${x},${-h+2} L${f(x+10*(x/w))},${-h-58}" stroke="#4a4f5e" stroke-width="1.2"/>`;
 s+=`<path d="M${-w/2+6},${-h-62} H${w/2-6}" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M${-w/2+6},${-h-62} H${w/2-6}" stroke="#6a6f80" stroke-width="4" stroke-linecap="round"/>`;
 if(o.nin){/* 屋頂上的忍者：一個跑、一個趴著看 */
  s+=T(-w*.2,-h-60,1,act(0,0,1,{view:'side',pose:'run',legs:'run',...ninja({k:'E'})},'step'));
  if(o.nin>1)s+=`<g transform="translate(${w*.22},${-h-58}) rotate(-90)">${act(0,0,1,{view:'side',pose:'reach',...ninja({k:'H'})})}</g>`}
 return s}
/* 火見櫓（瞭望台＋吊鐘，上面站一個忍者） */
function tower24(){let s=sh(40,.16);const P2=(a,b,c,d)=>`<path d="M${a},${b} L${c},${d}" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M${a},${b} L${c},${d}" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/>`;
 s+=P2(-30,0,-20,-170)+P2(30,0,20,-170)+P2(-26,-60,26,-120)+P2(26,-60,-26,-120)+P2(-28,-40,28,-40);
 s+=`<rect x="-30" y="-178" width="60" height="10" fill="${WOOD2}"/><path d="M-30,-178 v-26 M30,-178 v-26 M-30,-196 h60" stroke="${DKW}" stroke-width="3"/>`;
 s+=T(8,-178,1,act(0,0,1,{view:'fq',pose:'up',...ninja({k:'F'})},'nod'));
 s+=`<path d="M-38,-204 L0,-232 L38,-204Z" fill="${TILE}"/><path d="M-14,-204 v8" stroke-width="1.4"/><path d="M-20,-196 Q-14,-190 -8,-196 Z" fill="#c9a45e" stroke-width="1.2"/>`;
 return s}
/* 機關屋（彩蛋：點了旋轉牆轉一圈，冒出一個忍者揮手）；屋脊是小飛鼠卡住的地方 */
const KH={x:1250,y:1440};
function kara24(){const w=300,h=110;let s=sh(180,.18);
 s+=`<rect x="${-w/2-10}" y="-14" width="${w+20}" height="14" fill="#9a9488"/>`;
 s+=`<rect x="${-w/2}" y="${-h-14}" width="${w}" height="${h}" fill="${PLAST}"/>`;
 [-w/2,-w/4,0,w/4,w/2].forEach(x=>s+=`<path d="M${x},${-h-14} V-14" stroke="${DKW}" stroke-width="4"/>`);
 s+=`<path d="M${-w/2},${-h*.55-14} H${w/2}" stroke="${DKW}" stroke-width="3"/>`;
 /* 旋轉牆（左邊那片牆，可以轉） */
 s+=`<g transform="translate(${-w*3/8},-14)"><g class="nh24">${act(0,0,1,{view:'front',pose:'up',arm:1,...ninja({k:'E'})})}</g><g class="rw24"><rect x="${-w/8+3}" y="${-h}" width="${w/4-6}" height="${h}" fill="#e6dcc4"/><path d="M${-w/8+3},${-h*.55} h${w/4-6}" stroke="${DKW}" stroke-width="2.4"/><circle cx="0" cy="${-h*.3}" r="3" fill="${DKW}" ${NS_}/></g></g>`;
 /* 入口（拉門）＋掛軸窗 */
 s+=`<rect x="-34" y="${-h*.75-14}" width="68" height="${h*.75}" fill="#6a4a32"/><path d="M0,${-h*.75-14} V-14" stroke-width="1.4"/>`+glow(0,-50,40,.3);
 s+=`<rect x="${w/8+8}" y="${-h+6}" width="${w/4-16}" height="${h*.35}" fill="#ffd88a"/><path d="M${w/8+8},${-h+6+h*.17} h${w/4-16}" stroke-width="1.1"/>`;
 /* 兩層屋頂 */
 s+=`<path d="M${-w/2-30},${-h-10} L${-w/2+20},${-h-62} H${w/2-20} L${w/2+30},${-h-10}Z" fill="${TILE}"/>`;
 s+=`<rect x="-90" y="${-h-112}" width="180" height="52" fill="${PLAST}"/><path d="M-90,${-h-112} V${-h-60} M90,${-h-112} V${-h-60} M-30,${-h-112} V${-h-60} M30,${-h-112} V${-h-60}" stroke="${DKW}" stroke-width="3"/><rect x="-22" y="${-h-104}" width="44" height="24" fill="#ffd88a" stroke-width="1.2"/>`;
 s+=`<path d="M-120,${-h-108} L-70,${-h-176} H70 L120,${-h-108}Z" fill="${TILE}"/><path d="M-74,${-h-178} H74" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M-74,${-h-178} H74" stroke="#6a6f80" stroke-width="5.6" stroke-linecap="round"/>`;
 s+=`<path d="M-78,${-h-178} q-8,-10 -4,-18 M78,${-h-178} q8,-10 4,-18" fill="none" stroke="#6a6f80" stroke-width="4"/>`;
 return s}
H.KH24=KH;
/* 土藏（白牆倉庫，牆上有忍者往上爬） */
function kura24(){let s=sh(80,.16);s+=`<rect x="-64" y="-130" width="128" height="130" fill="#f4efe2"/><rect x="-64" y="-34" width="128" height="34" fill="#4a4f5c"/><path d="M-64,-34 h128" stroke-width="1.6"/>`;
 for(let x=-56;x<64;x+=16)s+=`<path d="M${x},-30 l8,8 l-8,8 M${x+8},-30 l8,8 l-8,8" fill="none" stroke="#f4efe2" stroke-width="1.2" opacity=".6"/>`;
 s+=`<rect x="-16" y="-104" width="32" height="26" fill="#2e2e36"/><path d="M-84,-126 L0,-172 L84,-126Z" fill="${TILE}"/><path d="M-60,-150 h120" stroke="${OL}" stroke-width="6"/>`;
 s+=T(48,-62,1,act(0,0,-1,{view:'back',pose:'up2',...ninja({k:'D'})}))+`<path d="M60,-126 V-80" stroke="#c9a46a" stroke-width="2"/>`;
 return s}
/* 茶屋（紅傘＋長椅，賣糰子） */
function tea24(){let s=sh(110,.16);s+=minka24({w:150,h:64});
 s+=`<path d="M70,-110 L70,0" stroke="#5a3a2a" stroke-width="3"/><path d="M20,-110 Q70,-140 120,-110Z" fill="#c4473a"/><path d="M70,-138 v28" stroke="#fbf6ea" stroke-width="1"/>`;
 s+=`<rect x="20" y="-24" width="110" height="8" fill="#c4473a"/><path d="M28,-16 v16 M122,-16 v16" stroke="${DKW}" stroke-width="3"/>`;
 s+=T(48,-14,1,act(0,0,1,{view:'fq',pose:'sit',legs:'sit',...vil({shirt:'#7a6a8a'}),hs:2,hair:'#3a2a22'},'nod'))+T(92,-14,1,act(0,0,-1,{view:'fq',pose:'reach',legs:'sit',...ninja({k:'D'})},'nod'));
 s+=`<g transform="translate(70,-30) rotate(-30) scale(.5)">${ART.sk_dango}</g>`;
 s+=`<rect x="-100" y="-96" width="20" height="56" fill="#f4eee2"/><circle cx="-90" cy="-68" r="5" fill="#f4b6c8" ${NS_}/><circle cx="-90" cy="-56" r="5" fill="#a8c47a" ${NS_}/>`;
 return s}
/* 水車小屋 */
function mill24(){let s=sh(100,.16)+minka24({w:130,h:60});
 s+=`<g transform="translate(96,-40)"><g class="an a-spin" style="--d:8s"><circle r="44" fill="none" stroke="${OL}" stroke-width="8"/><circle r="44" fill="none" stroke="${WOOD}" stroke-width="5"/>`+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M0,0 L${f(44*Math.cos(a))},${f(44*Math.sin(a))}" stroke="${WOOD}" stroke-width="3"/><rect x="${f(44*Math.cos(a)-5)}" y="${f(44*Math.sin(a)-5)}" width="10" height="10" fill="${WOOD2}" stroke-width="1.2"/>`}).join('')+`<circle r="7" fill="${DKW}"/></g></g>`;
 return s}
/* 井 */
const well24=()=>sh(30)+`<path d="M-24,0 V-26 H24 V0Z" fill="#9a9488"/><path d="M-24,-13 h48" stroke="#7a7468" stroke-width="1.4"/><ellipse cx="0" cy="-26" rx="24" ry="6" fill="#3a4a5a"/><path d="M-22,-26 V-70 M22,-26 V-70" stroke="${WOOD}" stroke-width="4"/><path d="M-30,-70 L0,-88 L30,-70Z" fill="${THATCH}"/><path d="M0,-70 V-40" stroke="#c9a46a" stroke-width="1.6"/><rect x="-6" y="-44" width="12" height="10" rx="2" fill="${WOOD2}"/>`;
/* 村口的木門 */
const gate24=()=>sh(90,.14)+`<path d="M-80,0 V-140 M80,0 V-140" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M-80,0 V-140 M80,0 V-140" stroke="${WOOD}" stroke-width="8"/><path d="M-104,-140 Q0,-158 104,-140 L100,-128 Q0,-144 -100,-128Z" fill="${TILE}"/><path d="M-84,-112 H84" stroke="${OL}" stroke-width="8"/><path d="M-84,-112 H84" stroke="${WOOD2}" stroke-width="5"/>`+
 `<rect x="-26" y="-108" width="52" height="30" rx="3" fill="#3a3550"/>`+`<g transform="translate(0,-93) scale(.55)">${ART.shuri24}</g>`;
/* 修行場：竹樁跳躍（小孩忍者） */
function posts24(){let s=sh(100,.14);const P_=[[-80,30],[-50,46],[-18,62],[14,40],[46,74],[80,52]];
 P_.forEach(([x,h])=>s+=`<rect x="${x-9}" y="${-h}" width="18" height="${h}" fill="#b88454"/><ellipse cx="${x}" cy="${-h}" rx="9" ry="3.4" fill="#d9b080"/>`);
 s+=T(-18,-62,.9,act(0,0,1,{view:'side',pose:'up2',...ninK({i:0})},'hop'))+T(46,-74,.9,act(0,0,-1,{view:'fq',pose:'up',...ninK({i:2}),mood:2},'hop'))+T(-80,-30,.9,act(0,0,1,{view:'fq',pose:'reach',...ninK({i:3}),mood:0},'nod'));
 return s}
/* 飛鏢靶（稻草人靶、插著手裡劍） */
const target24=()=>sh(26)+`<path d="M0,0 V-70" stroke="${WOOD}" stroke-width="5"/><ellipse cx="0" cy="-60" rx="22" ry="26" fill="${THATCH}"/><ellipse cx="0" cy="-60" rx="14" ry="17" fill="#f4eee2" stroke-width="1.2"/><circle cx="0" cy="-60" r="6" fill="#c4473a" stroke-width="1.2"/>`+
 [[8,-66],[-6,-52],[14,-50]].map(([x,y])=>`<g transform="translate(${x},${y}) scale(.32)">${ART.shuri24}</g>`).join('');
const throwG24=()=>sh(60)+P(-30,0,1,'side','up',ninK({i:1}),{mood:2},'hop')+P(10,0,1,'side','reach',ninja({k:'F'}),{},'nod')+P(44,2,-1,'fq','stand',ninK({i:3}),{mood:3});
/* 走鋼索 */
function tight24(){let s=sh(120,.12);s+=`<path d="M-110,0 V-90 M110,0 V-90" stroke="${OL}" stroke-width="9"/><path d="M-110,0 V-90 M110,0 V-90" stroke="${WOOD}" stroke-width="6"/><path d="M-110,-86 Q0,-74 110,-86" fill="none" stroke="#c9a46a" stroke-width="2.4"/>`;
 s+=T(-6,-78,1,`<g class="an a-wig" style="--d:1.4s">${act(0,0,1,{view:'front',pose:'up2',arm:2,...ninK({i:0}),mood:3})}</g>`)+`<path d="M-30,-80 l-12,8 M18,-78 l12,10" stroke="#c9a46a" stroke-width="1.4"/>`;
 s+=P(-80,0,1,'fq','up',ninK({i:2}),{mood:2},'cheer');
 return s}
/* 水面走浮木（潭裡） */
const logs24=()=>`<ellipse cx="0" cy="2" rx="90" ry="10" fill="#a8d8e0" opacity=".6" ${NS_}/>`+[[-56,0],[0,4],[54,-2]].map(([x,y])=>`<rect x="${x-24}" y="${y-8}" width="48" height="14" rx="7" fill="#9a6a42"/><ellipse cx="${x-24}" cy="${y-1}" rx="4" ry="7" fill="#c99a5b" stroke-width="1"/>`).join('')+
 T(0,0,1,act(0,0,1,{view:'side',pose:'up2',legs:'walk',...ninja({k:'E'})},'step'))+`<g transform="translate(54,-2)"><path d="M-12,-10 q-6,-8 0,-14 M8,-8 q8,-8 2,-16" fill="none" stroke="#fff" stroke-width="2"/></g>`;
/* 瀑布下打坐 */
const medit24=()=>`<ellipse cx="0" cy="0" rx="34" ry="9" fill="#8a8478"/>`+T(0,-6,1,act(0,0,1,{view:'front',pose:'sit',...ninja({k:'E'}),mood:3}))+`<path d="M-26,-60 q4,10 0,20 M26,-62 q-4,10 0,20" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>`;
/* 老師傅教小孩結印 */
const sealG24=()=>sh(60)+P(-40,0,1,'fq','hold',{top:'kimono',bottom:'kimono',kim:'C',shirt:'#6a5a48',obi:'#3a3550',hair:'#eeeae0',hs:0,hat:HT.bun,beard:true,plain:true,mood:3},{},'nod')+
 [[0,0],[28,4],[56,0]].map(([x,y],i)=>P(x,y,-1,'fq','hold',ninK({i}),{mood:i===1?0:3})).join('');
/* 隱身術（拿著和牆一樣花紋的布躲起來——腳露出來了） */
const hideG24=()=>sh(60)+`<rect x="-60" y="-80" width="70" height="80" fill="${PLAST}"/><path d="M-60,-80 V0 M10,-80 V0 M-60,-40 H10" stroke="${DKW}" stroke-width="3"/>`+
 `<rect x="16" y="-74" width="40" height="64" fill="${PLAST}"/><path d="M16,-40 H56" stroke="${DKW}" stroke-width="3"/><path d="M16,-74 V-10 M56,-74 V-10" stroke-width="1.4"/>`+
 `<rect x="22" y="-10" width="6" height="10" rx="2.6" fill="#262a36"/><rect x="40" y="-10" width="6" height="10" rx="2.6" fill="#262a36"/><circle cx="58" cy="-74" r="5" fill="#353b5c"/>`+P(84,0,-1,'side','reach',ninK({i:1}),{mood:2},'nod');
/* 變身術失敗（頭上頂葉子、冒煙，變一半） */
const henG24=()=>sh(50)+`<g opacity=".7" fill="#f4eee2" ${NS_}><circle cx="-8" cy="-60" r="14"/><circle cx="10" cy="-66" r="12"/><circle cx="2" cy="-78" r="10"/></g>`+P(0,0,1,'fq','up2',ninK({i:3}),{mood:1,belt:'#f0c040',extra:`<path d="M8,-26 Q16,-20 20,-30 Q14,-34 8,-26Z" fill="#a8866a" stroke-width="1"/>`},'hop')+
 `<path d="M-4,-82 Q2,-94 10,-86 Q4,-80 -4,-82Z" fill="#7a9a4a" stroke-width="1.2"/>`+P(-38,0,1,'side','stand',ninK({i:0}),{mood:0},'nod');
/* 忍犬訓練（小柴犬跳竹竿） */
const dogG24=()=>sh(70)+`<path d="M-20,0 V-24 M20,0 V-24" stroke="${WOOD}" stroke-width="3"/><path d="M-22,-22 H22" stroke="#7a9a4a" stroke-width="3"/>`+T(-4,-22,1,`<g class="an a-hop" style="--d:1.1s">${shiba()}</g>`)+T(52,0,-1,shiba('#3d3833'))+P(-50,0,1,'side','reach',ninK({i:2}),{mood:2},'nod');
/* 晾衣服 */
const laundry24=()=>sh(60)+`<path d="M-60,0 V-66 M60,0 V-66" stroke="${WOOD}" stroke-width="4"/><path d="M-60,-62 Q0,-54 60,-62" fill="none" stroke="#c9a46a" stroke-width="1.6"/>`+
 [[-40,'#353b5c'],[-14,'#c4473a'],[14,'#f4eee2'],[40,'#353b5c']].map(([x,c])=>`<path d="M${x-10},-59 H${x+10} L${x+12},-36 H${x-12}Z" fill="${c}" stroke-width="1.4"/>`).join('')+P(-20,0,1,'fq','up',vil({shirt:'#8a6a4a',hat:HT.ker[0]}),{mood:1},'nod');
/* 稻田邊的農夫（插秧） */
const farmG24=()=>sh(50)+P(-20,0,1,'side','crouch',farm({hat:HT.kasa}),{mood:3},'nod')+P(20,0,-1,'fq','reach',farm({shirt:'#5a6a7a',hat:HT.kasa}),{mood:1},'nod');
/* 稻草人 */
const scare24=()=>sh(20)+`<path d="M0,0 V-60 M-26,-44 H26" stroke="${WOOD}" stroke-width="4"/><path d="M-14,-48 H14 L12,-20 H-12Z" fill="#5a6a7a"/><circle cx="0" cy="-58" r="10" fill="#f4eee2"/>${T(0,-24,.9,kasaHat())}<path d="M-4,-58 h2 M3,-58 h2 M-3,-53 Q0,-51 3,-53" stroke-width="1.2" fill="none"/>`;
/* 小孩追雞 */
const chickG24=()=>sh(50)+T(-30,0,1,H.chicken?H.chicken():'')+P(10,0,-1,'side','reach',vil({shirt:'#a8885a',hs:3,hair:'#3a2a22',hat:-1}),{legs:'run',mood:2,s:.85},'step');
/* 小廟（祠） */
const hokora24=()=>sh(30)+`<rect x="-18" y="-40" width="36" height="40" fill="${WOOD2}"/><path d="M-28,-40 L0,-60 L28,-40Z" fill="${TILE}"/><rect x="-8" y="-30" width="16" height="22" fill="#6a4a32"/><path d="M-14,-40 q14,8 28,0" fill="none" stroke="#f4eee2" stroke-width="2"/>`;
/* 苦無架、手裡劍盒（修行場佈景） */
const rack24=()=>sh(30)+`<rect x="-30" y="-50" width="60" height="50" fill="${WOOD2}"/><path d="M-30,-25 h60" stroke="${DKW}" stroke-width="2"/>`+[-18,-6,6,18].map(x=>`<g transform="translate(${x},-38) scale(.36)">${ART.kunai24}</g>`).join('');
const walker24=()=>{const v=pickView(),p=walkPose(v);return act(0,0,r()<.5?1:-1,{view:v,pose:p},'step')};

Object.assign(KIND,{
 bamboo24:{w:40,h:110,fn:()=>bamboo24(sr(.85,1.2))},rock24:{w:64,h:40,fn:()=>rock24(sr(.8,1.2))},hay24:{w:52,h:48,fn:hay24},wood24:{w:60,h:44,fn:wood24},lanternS24:{w:28,h:58,fn:lanternS},
 minka24:{w:240,h:190,fn:()=>minka24()},tileHouse24:{w:210,h:150,fn:()=>tileHouse24()},tower24:{w:80,h:236,fn:tower24},kara24:{w:360,h:300,fn:kara24},kura24:{w:170,h:176,fn:kura24},
 tea24:{w:260,h:150,fn:tea24},mill24:{w:250,h:150,fn:mill24},well24:{w:60,h:90,fn:well24},gate24:{w:210,h:160,fn:gate24},posts24:{w:200,h:110,fn:posts24},target24:{w:50,h:90,fn:target24},
 throwG24:{w:100,h:66,fn:throwG24},tight24:{w:230,h:130,fn:tight24},logs24:{w:190,h:70,fn:logs24,water:true},medit24:{w:70,h:70,fn:medit24},sealG24:{w:130,h:70,fn:sealG24},hideG24:{w:160,h:84,fn:hideG24},
 henG24:{w:80,h:90,fn:henG24},dogG24:{w:130,h:60,fn:dogG24},laundry24:{w:130,h:70,fn:laundry24},farmG24:{w:70,h:66,fn:farmG24},scare24:{w:56,h:70,fn:scare24},chickG24:{w:70,h:60,fn:chickG24},
 hokora24:{w:56,h:60,fn:hokora24},rack24:{w:60,h:52,fn:rack24},walker24:{w:30,h:62,fn:walker24},
 starCk24:{w:30,h:30,fn:()=>T(0,-14,.85,DECOY.starCk24)},trowel24:{w:28,h:36,fn:()=>T(0,-14,.85,DECOY.trowel24)},roll24:{w:36,h:24,fn:()=>T(0,-10,.85,DECOY.roll24)},jarB24:{w:24,h:30,fn:()=>T(0,-12,.85,DECOY.jarB24)},
 rope24:{w:32,h:26,fn:()=>T(0,-12,.85,DECOY.rope24)},lid24:{w:34,h:26,fn:()=>T(0,-11,.85,DECOY.lid24)},sieve24:{w:36,h:26,fn:()=>T(0,-11,.85,DECOY.sieve24)},bamb24:{w:22,h:34,fn:()=>T(0,-14,.85,DECOY.bamb24)},
 peb24:{w:30,h:24,fn:()=>T(0,-10,.85,DECOY.peb24)},twig24:{w:28,h:38,fn:()=>T(0,-16,.85,DECOY.twig24)},beads24:{w:30,h:30,fn:()=>T(0,-13,.85,DECOY.beads24)},spoon24:{w:20,h:36,fn:()=>T(0,-14,.85,DECOY.spoon24)}});
H.ANIMX[N]={walker24:['bob']};
['kara24','minka24','tileHouse24','tea24','mill24','kura24','tower24','gate24'].forEach(k=>H.HEAVYX[N]?H.HEAVYX[N].add(k):(H.HEAVYX[N]=new Set([k])));
['bamboo24','rock24','hay24','wood24','minka24','tileHouse24','kura24','lanternS24','hokora24','rack24'].forEach(k=>OCCK.add(k));

/* 區域（兩側＝左右各約 1/5 寬） */
Object.assign(REG,{tr24:{x:820,y:470,w:1060,h:530},md24:{x:820,y:1000,w:1060,h:650},vl24:{x:820,y:1650,w:1060,h:700},
 wN24:{x:465,y:480,w:340,h:900},wS24:{x:465,y:1380,w:340,h:960},eN24:{x:1895,y:480,w:340,h:900},eS24:{x:1895,y:1380,w:340,h:960},all24:{x:470,y:470,w:1760,h:1900}});
H.SCREG[N]=['tr24','md24','vl24','wN24','wS24','eN24','eS24'];
['tr24','md24','vl24','wN24','wS24','eN24','eS24','all24'].forEach(k=>H.SCATOK[k]=(x,y)=>!isWater(x,y)&&creekD(x,y)>40&&!(x>1600&&x<1930&&y<580));
H.FRINGEX[N]=[[-600,0,700,2700],[2000,0,3200,2700]];
const ok=a=>a.filter(([k])=>KIND[k]);
const DDW=.2;const DD0=[['starCk24',.12],['trowel24',.12],['roll24',.12],['jarB24',.12],['rope24',.12],['lid24',.12],['sieve24',.12],['bamb24',.12],['peb24',.12],['twig24',.12],['beads24',.12],['spoon24',.12]];const DD=DD0.map(([k])=>[k,DDW]);
const dsub=ids=>DD.filter(([k])=>ids.includes(k));
Object.assign(POOL,{
 tr24:ok([['bamboo24',.5],['rock24',.4],['hay24',.3],['rack24',.3],['bush',.4],['grassClump',.6],...dsub(['starCk24','trowel24','bamb24','twig24','peb24','rope24','spoon24'])]),
 md24:ok([['lanternS24',.3],['wood24',.15],['hay24',.2],['bush',.4],['rock24',.2],['grassClump',.5],...dsub(['roll24','jarB24','rope24','lid24','trowel24','beads24','spoon24','starCk24'])]),
 vl24:ok([['hay24',.4],['wood24',.12],['bush',.5],['lanternS24',.2],['rock24',.2],['grassClump',.6],...dsub(['sieve24','peb24','lid24','beads24','roll24','jarB24','bamb24','spoon24'])]),
 wN24:ok([['bamboo24',1.4],['rock24',.4],['bush',.4],['grassClump',.4],...dsub(['twig24','bamb24','starCk24','rope24'])]),
 wS24:ok([['bamboo24',.8],['hay24',.4],['wood24',.1],['bush',.4],['grassClump',.4],...dsub(['sieve24','spoon24','beads24','roll24'])]),
 eN24:ok([['rock24',.6],['bamboo24',.5],['bush',.4],['grassClump',.4],...dsub(['peb24','jarB24','trowel24','twig24'])]),
 eS24:ok([['hay24',.5],['wood24',.1],['bush',.4],['grassClump',.5],...dsub(['sieve24','lid24','peb24','beads24'])]),
 decor24:ok([['grassClump',1.2],['bush',.6],['bamboo24',.4],['rock24',.3]])});
const VP_P={tr24:{walker24:10,chat:3,handInHand:1},md24:{walker24:14,chat:5,handInHand:2,carryBox:2},vl24:{walker24:14,chat:5,handInHand:3,dogWalk:2,carryBox:1},
 wN24:{walker24:3,chat:1},wS24:{walker24:4,chat:2},eN24:{walker24:3,chat:1},eS24:{walker24:4,chat:2,dogWalk:1}};
/* 12-02 使用者：人數 ×1.3；12-03 全場人數再 ×1.7（畫面複雜一點；路人那一部分要 ×2.05 才會讓全場變 1.7 倍） */const PPL24=1.3*2.05;Object.values(VP_P).forEach(o=>{for(const j in o)o[j]=Math.round(o[j]*PPL24)});
Object.assign(VPLAN,VP_P);

const KARA=[];
function structures(){
 /* 北：修行場 */
 add(730,860,200,110,'posts24',posts24(),{say:'跳到最高那根就算過關⋯⋯哇！差一點點！'});
 add(1130,760,50,90,'target24',target24());add(1320,740,50,90,'target24',target24());
 add(1230,880,100,66,'throwG24',throwG24(),{say:'手腕放鬆，咻——⋯⋯咦，飛到樹上去了。'});
 add(1520,900,230,130,'tight24',tight24(),{say:'不要往下看、不要往下看⋯⋯糟糕，我往下看了！'});
 add(1700,628,190,70,'logs24',logs24(),{say:'踩浮木要快，慢一步就——噗通！',mark:false});
 add(1830,566,70,70,'medit24',medit24(),{say:'（在瀑布底下打坐）⋯⋯好冰。不行，要專心。',mark:false});
 add(990,990,130,70,'sealG24',sealG24(),{say:'結印要快！子、丑、寅⋯⋯第四個是什麼？'});
 add(1440,770,60,52,'rack24',rack24());
 /* 中：機關屋、屋頂街、火見櫓 */
 KARA.push(add(KH.x,KH.y,360,300,'kara24',kara24(),{sh:.92}));
 mark(KH.x,KH.y-300,200,80,1);
 [[650,1140,0],[880,1110,2],[1560,1200,1],[650,1500,0],[1610,1500,2]].forEach(([x,y,n])=>add(x,y,210,150,'tileHouse24',tileHouse24({nin:n}),{say:n?'（屋頂上）噓——我在練「無聲腳步」，你什麼都沒聽到。':undefined}));
 add(980,1430,80,236,'tower24',tower24(),{say:'（在瞭望台上）我看得到村子每一個角落⋯⋯除了我自己的腳。'});
 add(1080,1600,160,84,'hideG24',hideG24(),{say:'噓⋯⋯師兄在練隱身術。可是他的腳露出來了。'});
 add(1440,1610,80,90,'henG24',henG24(),{say:'變！⋯⋯咦？怎麼只變出一條尾巴？'});
 /* 南：山村 */
 add(640,1820,240,190,'minka24',minka24({smoke:true}),{say:'（屋裡傳來）晚飯快好了，烤魚的香味飄出來了～'});
 add(880,2100,240,190,'minka24',minka24());add(650,2290,240,190,'minka24',minka24({smoke:true}));add(1620,2280,240,190,'minka24',minka24());
 add(1100,1960,260,150,'tea24',tea24(),{say:'糰子要配熱茶喔～今天的抹茶特別香。'});
 add(creekX(1900)-110,1910,250,150,'mill24',mill24(),{say:'水車轉一圈，米就磨好一點點。'});
 add(1010,2270,60,90,'well24',well24());
 add(1320,2280,130,70,'laundry24',laundry24(),{say:'忍者的衣服都是深藍色的，晾起來分不出是誰的⋯⋯'});
 add(1350,2385,210,160,'gate24',gate24());
 add(1520,1950,70,60,'chickG24',chickG24(),{say:'雞呀雞，你比忍者還會躲！'});
 /* 東：土藏、小廟、稻田 */
 add(2070,1300,170,176,'kura24',kura24(),{say:'（貼在牆上往上爬）土藏的牆好滑⋯⋯師父說這叫「壁走」。'});
 add(2120,960,56,60,'hokora24',hokora24());
 add(2000,1720,70,66,'farmG24',farmG24(),{say:'插秧要排整齊，忍者的腳步也是。'});add(2160,2290,56,70,'scare24',scare24());
 add(2080,1630,52,48,'hay24',hay24());add(2210,1640,52,48,'hay24',hay24());
 /* 西：竹林、忍犬 */
 add(620,1680,130,60,'dogG24',dogG24(),{say:'忍犬第一課：跳過竹竿！⋯⋯第二課：不要追蝴蝶。'});
 for(let i=0;i<26;i++){const x=sr(X0+20,800),y=sr(500,1300);if(canPlace(x,y,40,110,false,.6))add(x,y,40,110,'bamboo24',bamboo24(sr(.9,1.25)),{sh:.6})}
 for(let i=0;i<14;i++){const x=sr(X0+20,790),y=sr(1350,2300);if(canPlace(x,y,40,110,false,.6))add(x,y,40,110,'bamboo24',bamboo24(sr(.9,1.2)),{sh:.6})}
 for(let i=0;i<10;i++){const x=sr(1900,X1-20),y=sr(520,1200);if(!isWater(x,y)&&canPlace(x,y,40,110,false,.6))add(x,y,40,110,'bamboo24',bamboo24(sr(.9,1.2)),{sh:.6})}
 [[1960,760,1.2],[2160,720,1.1],[1640,1080,1],[860,1940,1],[1480,2140,1.1],[2200,1880,1],[560,1560,1.1],[1960,2280,1]].forEach(([x,y,k])=>{if(!isWater(x,y))add(x,y,64*k,40*k,'rock24',rock24(k))});
 [[1180,2140],[760,1640],[1480,1780],[1700,2140],[1960,1460]].forEach(([x,y])=>add(x,y,60,44,'wood24',wood24()));
 [[1160,1440],[1340,1440],[1260,2050],[1000,1180]].forEach(([x,y])=>add(x,y,28,58,'lanternS24',lanternS()));
 /* 小故事的固定位置先佔好：小忍者女孩在機關屋前、放風箏爺爺在稻田北邊 */
 mark(1180,1530,40,70,1);mark(1940,1560,44,80,1);
}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
/* 小飛鼠卡在機關屋最高的屋脊上：畫在屋脊（往上 D），排序和點擊用機關屋前面的 y */
const ROOFD=KH.y-(110+176+14)+4; /* 屋脊的 y */
function scatterAll(){
 const S=H.dbg.storySp();
 if(S){moveSp(S.giver,[1180,1530]);moveSp(S.helper,[1940,1560]);
  if(S.target){const D=KH.y+6-ROOFD;moveSp(S.target,[KH.x+30,KH.y+6]);S.target.svg=S.target.svg.replace(/translate\(([^)]*)\)/,`translate($1) translate(0,${-D})`);S.target.h=(S.target.h||40)+D;S.target.roofD24=D}}
 ['tr24','md24','vl24'].forEach(k=>scatter(k,POOL[k],2800,46));
 ['wN24','wS24','eN24','eS24'].forEach(k=>scatter(k,POOL[k],1800,16));
 scatter('all24',POOL.decor24,6000,60);
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
/* 頭上有對話框的路人補台詞（CHATSAY；台詞不寫說話的人是誰） */
{const SAY24={"dots":["今天的晚飯是烤魚，聞到了嗎？","師父說忍者要像影子一樣⋯⋯可是太陽下山了，影子都不見了。","你有看到我的手裡劍嗎？剛剛還在⋯⋯——在你頭上啦。","隔壁的小鬼又在屋頂上跑了，瓦片會被踩破啦！","聽說山上的學校，明年要收新的小忍者。","機關屋的牆會轉喔，上次我進去就找不到出口了。","瀑布那邊好冷，師兄居然在下面坐了一個下午。","我今天練了一百次結印，手指頭打結了。","茶屋的糰子今天特別好吃，去晚了就沒有了。","你走路怎麼都沒聲音？——因為我穿的是草鞋啊。"],
 "heart":["等我練好隱身術，就可以偷偷送花給你了。","你丟手裡劍的樣子好帥。","下次一起去看瀑布的夕陽吧。"],
 "note":["♪ 竹林沙沙響，忍者悄悄走～","♪ 一二三，跳上竹樁～","（小聲哼著村裡的童謠）嗯～嗯嗯～"],
 "handInHand":["小聲一點，我們在練忍者走路。","走快點，茶屋要關門了！","你的手好暖，忍者手套都不用戴了。","明天一起去修行場好不好？"],
 "benchPair":["坐著看夕陽，連修行都忘了。"],"dogWalk":["牠是忍犬喔⋯⋯雖然現在只會撿球。","嗅嗅嗅——牠聞到糰子的味道了。"],"carryBox":["借過借過！這箱是新的手裡劍！","小心，這箱是煙霧彈，掉下去就什麼都看不到了！"]};
 if(H.CHATSAY)H.CHATSAY[N]=SAY24;}

Object.assign(HOSTN,{bamboo24:'竹子',rock24:'大石頭',hay24:'稻草堆',wood24:'柴堆',minka24:'茅草屋',lanternS24:'石燈籠',hokora24:'小廟',rack24:'苦無架'});
['bamboo24','rock24','hay24','wood24','lanternS24','hokora24','rack24'].forEach(k=>HOSTK.add(k));
/* 物件的合理位置：每種最多一個台子，其餘在人群、屋子、修行場旁 */
H.SPOTS[N]={
 sk_dango:[['tea24',.03,.55],['laundry24',.03,.6],['farmG24',.03,.6],['well24',.03,.7]],
 sk_takekopter:[['chickG24',.03,.6],['dogG24',.03,.6],['laundry24',.03,.6],['posts24',.03,.55]],
 shuri24:[['target24',.03,.7],['throwG24',.03,.6],['rack24',.03,.7],['tower24',.03,.6]],
 kunai24:[['rack24',.03,.7],['throwG24',.03,.6],['kura24',.03,.55],['hideG24',.03,.6]],
 scroll24:[['sealG24',.03,.6],['kara24',.03,.55],['tower24',.03,.6],['hokora24',.03,.7]],
 smoke24:[['henG24',.03,.6],['hideG24',.03,.6],['kara24',.03,.55],['rock24',.03,.6]],
 hook24:[['tower24',.03,.6],['kura24',.03,.55],['tileHouse24',.03,.55],['wood24',.03,.6]],
 mizu24:[['logs24',.03,.6],['medit24',.03,.6],['mill24',.03,.55],['well24',.03,.7]],
 kasa24:[['farmG24',.03,.6],['tea24',.03,.55],['minka24',.03,.55],['scare24',.03,.7]],
 tube24:[['posts24',.03,.55],['tight24',.03,.55],['sealG24',.03,.6],['well24',.03,.7]],
 oni24:[['tea24',.03,.55],['farmG24',.03,.6],['laundry24',.03,.6],['posts24',.03,.55]],
 fue24:[['sealG24',.03,.6],['tower24',.03,.6],['minka24',.03,.55],['tea24',.03,.55]]};
/* 12-03：BLEND 不再放干擾物（物件會擺在自己的干擾物旁邊），改成顏色相近的佈景 */
H.BLEND[N]={sk_dango:['bush','grassClump'],sk_takekopter:['bamboo24','wood24'],shuri24:['rock24','lanternS24'],kunai24:['rock24','rack24'],scroll24:['hay24','wood24'],smoke24:['rock24','lanternS24'],hook24:['wood24','hay24'],mizu24:['wood24','hay24'],kasa24:['hay24'],tube24:['bamboo24'],oni24:['rock24','lanternS24'],fue24:['bamboo24','wood24']};

/* ================= 7. 連環小故事「乘風迷路的小飛鼠」 ================= */
const kiteArt=`<g transform="translate(16,-58) rotate(-12)"><path d="M0,-18 L14,0 L0,18 L-14,0Z" fill="#c4473a"/><path d="M0,-18 V18 M-14,0 H14" stroke-width="1.2"/><circle r="5" fill="#f4eee2" stroke-width="1"/><path d="M0,18 q5,6 0,11 q-5,5 0,10" fill="none" stroke-width="1.4"/></g><path d="M10,-20 L14,-42" stroke="#c9a46a" stroke-width="1.2"/>`;
STORIES[N]={title:'乘風迷路的小飛鼠',who:'小忍者女孩',
 giver:()=>act(0,0,1,{view:'fq',pose:'reach',...girlO,mood:2}),
 target:()=>T(0,0,1,momonga('front',true)),tw:34,th:44,
 helper:()=>act(0,0,-1,{view:'fq',pose:'up',top:'long',bottom:'pants',shirt:'#6a5a48',pants:'#4a4f5c',hair:'#eeeae0',hs:0,beard:true,hat:HT.ker[1],skin:'#e8c09a',mood:1,extra:kiteArt,plain:true}),hw:44,hh:110,
 ask:'小忍者女孩：我的小飛鼠不見了！牠綁著紅色小頭巾，剛剛在練滑翔，一陣風就把牠吹走了⋯',
 need:'小飛鼠：吱⋯（抱著機關屋最高的屋脊，風太大，不敢飛下來）\n（稻田那邊，好像有個老爺爺在放大風箏⋯）',
 got:'放風箏的老爺爺：風太大不敢飛？我把風箏放過去，讓牠抓著線慢慢滑下來！',
 ok:'小飛鼠：吱吱！（抓著風箏線一路滑下來，張開飛膜）⋯咦，牠自己往女孩那邊滑過去了！',
 reunion:{fly:true,after:()=>T(0,0,1,momonga('front')),say:'小忍者女孩：小飛鼠！（張開雙手接住牠）以後滑翔要先看風向喔⋯謝謝你幫我找到牠！',
  card:()=>`<g transform="translate(104,200) scale(2.6)">${act(0,0,1,{view:'front',pose:'stand',arm:2,...girlO,mood:2})}</g><g transform="translate(184,140) scale(2.2) rotate(-8)">${momonga('fq')}</g>`}};

/* ================= 8. 冒險地圖：不畫（回憶裡的地方，只出現卡片；使用者 12-02） ================= */

/* ================= 9. 過場：翻開舊畫卷（使用者選）——泛黃的畫卷攤開，畫裡的山谷慢慢有了顏色，鏡頭飛進去變成黃昏的忍者村 ================= */
H.PV24=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><defs><linearGradient id="pv24" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d9787a"/><stop offset="1" stop-color="#f8d098"/></linearGradient></defs><rect width="120" height="84" fill="url(#pv24)"/><g stroke="${OL}" stroke-width="1.4" stroke-linejoin="round">`+
 `<path d="M0,44 L20,26 L40,38 L64,18 L90,36 L120,24 V60 H0Z" fill="#4f4a72"/><path d="M0,58 Q60,50 120,58 V84 H0Z" fill="${GR}"/>`+
 `<path d="M44,62 V52 H76 V62Z" fill="${PLAST}"/><path d="M38,53 L48,40 H72 L82,53Z" fill="${TILE}"/><path d="M14,68 V60 H32 V68Z" fill="${PLAST}"/><path d="M8,61 L18,50 H28 L38,61Z" fill="${THATCH}"/>`+
 `<circle cx="96" cy="24" r="9" fill="#ffd27a" stroke="none"/><g transform="translate(60,40) scale(.42)">${act(0,0,1,{view:'side',pose:'run',legs:'run',...ninja({k:'E',c:'#353b5c'})})}</g></g></svg>`;
RIDES.scroll24={text:'長者攤開一幅泛黃的舊畫卷⋯⋯畫裡的山谷，慢慢有了顏色。',every:560,tick:k=>{try{tone(k%3?392:523,.12,'triangle',.022)}catch(_){}},
 svg:()=>{const vill=`<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">`+
   `<rect x="-20" y="-20" width="440" height="640" fill="url(#sk24)" stroke="none"/><circle cx="290" cy="170" r="34" fill="#ffd27a" stroke="none"/>`+
   `<path d="M-20,250 L40,170 L100,220 L170,140 L240,210 L310,150 L420,230 V330 H-20Z" fill="#4f4a72"/><path d="M-20,300 Q200,280 420,300 V640 H-20Z" fill="${GR}"/>`+
   `<path d="M120,140 V100" stroke="#3a3550" stroke-width="2"/><path d="M120,100 L136,104 L120,108Z" fill="#c4473a" stroke-width="1"/>`+
   `<g transform="translate(200,420) scale(.62)">${kara24()}</g><g transform="translate(70,470) scale(.5)">${minka24()}</g><g transform="translate(340,480) scale(.5)">${minka24()}</g>`+
   `<g transform="translate(110,560) scale(1.3)">${act(0,0,1,{view:'side',pose:'run',legs:'run',...ninja({k:'H',c:'#353b5c'})})}</g><g transform="translate(300,600) scale(1.4)">${act(0,0,-1,{view:'fq',pose:'up',...ninK({i:0}),mood:2})}</g></g>`;
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk24" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a4a7a"/><stop offset=".5" stop-color="#d9787a"/><stop offset="1" stop-color="#f8d098"/></linearGradient></defs><style>
.pp24{transform-origin:200px 300px;animation:pp24 5s ease-in-out forwards}@keyframes pp24{0%{transform:scale(.62)}55%{transform:scale(.62)}100%{transform:scale(1.18)}}
.sp24{animation:sp24 5s ease-in-out forwards}@keyframes sp24{0%,10%{opacity:.85}60%,100%{opacity:0}}
.rl24{transform-origin:200px 300px;animation:rl24 5s ease-in-out forwards}@keyframes rl24{0%{transform:scaleX(.08)}25%{transform:scaleX(1)}55%{transform:scaleX(1);opacity:1}75%,100%{transform:scaleX(1.6);opacity:0}}
.ms24{clip-path:inset(0 50% 0 50%);animation:ms24 5s ease-in-out forwards}@keyframes ms24{0%{clip-path:inset(0 50% 0 50%)}25%,100%{clip-path:inset(0 0 0 0)}}
</style><rect width="400" height="600" fill="#3a2e28"/>
<g class="rl24"><rect x="40" y="110" width="320" height="380" fill="#efe2c0" stroke="${OL}" stroke-width="2"/><rect x="22" y="100" width="20" height="400" rx="6" fill="#8a5a32" stroke="${OL}" stroke-width="2"/><rect x="358" y="100" width="20" height="400" rx="6" fill="#8a5a32" stroke="${OL}" stroke-width="2"/></g>
<g class="ms24"><g class="pp24"><g transform="translate(60,128) scale(.7)">${vill}</g><rect x="60" y="128" width="280" height="420" fill="#c9a86a" class="sp24" style="mix-blend-mode:multiply"/></g></g></svg>`}};

/* 2026-12-03 使用者選 2B：入口改成竹林小忍者之後的新過場「竹葉旋風」（畫卷 scroll24 留給之後的武士回憶）：
   竹林裡小忍者一揮手 → 竹葉捲成旋風包住畫面 → 旋風散開，已經在黃昏的忍者村。 */
RIDES.leaf24={text:'小忍者：抓緊囉——木葉旋風！⋯⋯（呼——）',every:480,tick:k=>{try{tone(k%2?660:880,.06,'triangle',.018)}catch(_){}},
 svg:()=>{const D=4.4,kidW={...ninK({i:2}),skin:SKIN[0]};
  const vill=`<rect x="-20" y="-20" width="440" height="640" fill="url(#lk24)" stroke="none"/><circle cx="290" cy="170" r="34" fill="#ffd27a" stroke="none"/>`+
   `<path d="M-20,250 L40,170 L100,220 L170,140 L240,210 L310,150 L420,230 V330 H-20Z" fill="#4f4a72"/><path d="M-20,300 Q200,280 420,300 V640 H-20Z" fill="${GR}"/>`+
   `<g transform="translate(200,420) scale(.62)">${kara24()}</g><g transform="translate(70,470) scale(.5)">${minka24()}</g><g transform="translate(340,480) scale(.5)">${minka24()}</g>`+
   `<g transform="translate(110,560) scale(1.3)">${act(0,0,1,{view:'side',pose:'run',legs:'run',...ninja({k:'H',c:'#353b5c'})})}</g><g transform="translate(290,600) scale(1.4)">${act(0,0,-1,{view:'fq',pose:'up',...kidW,mood:2})}</g>`;
  let bam=`<rect x="-20" y="-20" width="440" height="640" fill="#cfe6c0" stroke="none"/><path d="M-20,470 Q200,450 420,470 V640 H-20Z" fill="#8aa868"/>`;
  [[20,1.3],[70,1],[130,1.15],[270,1.1],[330,1.3],[385,1]].forEach(([x,k],i)=>{const c=['#7aaa4a','#8aba52','#6f9e44'][i%3];bam+=`<g transform="translate(${x},${470+i%2*20}) scale(${k})"><rect x="-6" y="-480" width="12" height="480" fill="${c}"/>${[-60,-150,-240,-330,-420].map(y=>`<path d="M-6,${y} h12" stroke-width="1.6"/>`).join('')}<path d="M0,-300 Q-40,-310 -56,-290 Q-36,-292 0,-286Z M0,-200 Q40,-210 56,-190 Q36,-192 0,-186Z" fill="#9ac85a" stroke-width="1.6"/></g>`});
  bam+=`<g transform="translate(200,520) scale(2)">${act(0,0,1,{view:'fq',pose:'up2',...kidW,mood:2})}</g>`;
  let lv='';for(let i=0;i<240;i++){const a=i*.5+(i%2)*3.14,r=8+i*1.35,k=(1+i/160).toFixed(2);lv+=`<path transform="translate(${(200+Math.cos(a)*r).toFixed(1)},${(300+Math.sin(a)*r*.95).toFixed(1)}) rotate(${(a*57+90).toFixed(0)}) scale(${k})" d="M0,-9 Q7,0 0,9 Q-7,0 0,-9Z" fill="${['#9ac85a','#7aaa4a','#b8d870','#6f9e44'][i%4]}" stroke-width="1.2"/>`}
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="lk24" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a4a7a"/><stop offset=".5" stop-color="#d9787a"/><stop offset="1" stop-color="#f8d098"/></linearGradient></defs><style>
.lb24{animation:lb24 ${D}s linear forwards}@keyframes lb24{0%,40%{opacity:1}46%,100%{opacity:0}}
.lv24{opacity:0;transform-origin:200px 300px;animation:lv24 ${D}s ease-in-out forwards}@keyframes lv24{0%,42%{opacity:0;transform:scale(1)}48%{opacity:1}100%{opacity:1;transform:scale(1.08)}}
.lw24{transform-origin:200px 300px;animation:lw24 ${D}s ease-in-out forwards}@keyframes lw24{0%,10%{opacity:0;transform:scale(.15)}20%{opacity:1}40%,46%{opacity:1;transform:scale(1.25)}80%{opacity:.6;transform:scale(2.6)}100%{opacity:0;transform:scale(3.2)}}
.ls24{transform-origin:200px 300px;animation:ls24 1.1s linear infinite}@keyframes ls24{to{transform:rotate(360deg)}}
</style><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
<g class="lb24">${bam}</g><g class="lv24">${vill}</g><g class="lw24"><g class="ls24">${lv}</g></g></g></svg>`}};

/* ================= 10. 彩蛋：點機關屋的旋轉牆 → 牆轉一圈，冒出一個忍者揮手 ================= */
H.TAPHOOKS[N]=(x,y)=>{const sp=KARA[0];if(!sp)return false;const wx=sp.x-300*3/8;if(!(Math.abs(x-wx)<40&&y<sp.y-14&&y>sp.y-130))return false;
 const el=document.querySelector('#bg [data-n="'+sp.n+'"]');if(el){el.classList.remove('kr24');try{el.getBBox()}catch(_){}el.classList.add('kr24');clearTimeout(sp._t);sp._t=setTimeout(()=>el.classList.remove('kr24'),2500)}
 try{tone(330,.12,'square',.03);tone(440,.12,'square',.03,.6);tone(660,.2,'triangle',.03,.9)}catch(_){}
 toast('（喀啦喀啦——牆轉了一圈，後面冒出一個忍者跟你揮手！）',2600);return true};
})();

/* ================= 出口：第 8 關竹林神社（引擎「找路發現新關卡」；2026-12-03 改：原本天守閣長者的入口留給之後的武士回憶） =================
   levels.js 這一關有 find:{after:10,from:8,hint:[…]}：第 10 關拿到 2 顆星（而且前 20 關都過關過）之後——
   竹林神社裡，一個小忍者每 4～6 秒從畫面裡某一叢竹子後面冒出來，帶著速度線衝到另一叢竹子後面消失（整個竹林都可能）。
   點到他一次就換地方躲，第 3 次點到才停下來（頭上「…」）→ 問要不要跟他去忍者村。去過之後點到 1 次就停。
   點擊用 TAPHOOKS[8] 包一層；停下來的位置就是 H.EXITS[24]（平常點擊範圍 0）。小忍者畫在 #bg 竹子的前一層，所以會被竹子擋住。 */
(function(){
const H=window.TH;if(!H)return;const N=24,FROM=8;const {T,f,act,OL}=H;
const HT=H.HATS24||{};
const kidO={top:'long',bottom:'pants',shirt:'#3f6a6a',pants:'#3f6a6a',boots:'#262a36',hair:'#3f6a6a',hs:0,hat:(HT.K||[])[2]??-1,skin:H.SKIN[0],belt:'#f0c040',s:.86,plain:true};
const runner=dir=>act(0,0,dir,{view:'side',pose:'run',legs:'run',...kidO,mood:2});
const lines=dir=>`<g transform="scale(${dir},1)"><path d="M-12,-40 h-26 M-16,-29 h-36 M-10,-18 h-24" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M-12,-40 h-26 M-16,-29 h-36 M-10,-18 h-24" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`;
const dots=y=>`<g class="qbob">${H.bubble(0,y,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`;
let caught=0,stopped=false,tm=0,cur=null,busy=false;
const E={x:0,y:0,w:0,h:0,svg:found=>stopped?`<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="2" cy="4" rx="14" ry="3.5" fill="#000" opacity=".1" stroke="none"/>${T(0,0,1,act(0,0,-1,{view:'fq',pose:'up2',...kidO,mood:2},'hop'))}${found?'':T(0,0,1,dots(-70))}</g>`:'',
 ask:{pv:()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV24?H.PV24():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 12 120 66" preserveAspectRatio="xMidYMid slice"')}</div>`,
 title:'要跟小忍者去忍者村嗎？',
 text:'小忍者：被你抓到了，你好厲害！<br>我住在西北山裡的<b>忍者村</b>：屋頂上跑來跑去的忍者、會轉的機關屋、瀑布下的修行場⋯要不要跟我回去看看？',
 again:'小忍者：又是你！好啦，走吧，跟緊我！',
 go:'🍃 跟著小忍者走',wait:'之後再說',waitMsg:'小忍者：好吧⋯那我先躲回竹林裡囉！（咻——）'}};
H.EXITS[N]=E;
const redraw=()=>{try{H.drawExits&&H.drawExits()}catch(_){}};
const ok=()=>H.scene()===FROM&&(H.canFind(N)||H.isFound(N))&&!(H.lock20&&H.lock20(N));
/* 畫面裡看得到的竹子 */
function visBamboo(){const v=H.view(),sc=H.scr(),x0=(-v.tx)/v.s+30,x1=(sc.w-v.tx)/v.s-30,y0=(-v.ty)/v.s+120,y1=(sc.h-v.ty)/v.s-40;
 return (H.sprites||[]).filter(s=>s.kind==='skBamboo'&&s.x>x0&&s.x<x1&&s.y>y0&&s.y<y1)}
function dash(){if(!ok()||stopped||busy||document.hidden)return;
 const L=visBamboo();if(L.length<2)return;
 for(let k=0;k<20;k++){const A=L[Math.floor(Math.random()*L.length)],Bs=L.filter(b=>b!==A&&Math.abs(b.x-A.x)>110&&Math.abs(b.x-A.x)<330&&Math.abs(b.y-A.y)<110);if(!Bs.length)continue;
  const B=Bs[Math.floor(Math.random()*Bs.length)];run(A,B);return}}
function run(A,B){const elA=document.querySelector(`#bg [data-n="${A.n}"]`),elB=document.querySelector(`#bg [data-n="${B.n}"]`);if(!elA||!elB)return;
 const first=A.y<=B.y?elA:elB,dir=B.x>A.x?1:-1;
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('stroke',OL);g.setAttribute('stroke-width','2');g.setAttribute('stroke-linejoin','round');g.setAttribute('stroke-linecap','round');g.style.pointerEvents='none';
 first.parentNode.insertBefore(g,first);
 const ax=A.x-dir*4,ay=Math.max(A.y,B.y)+2,bx=B.x+dir*4,by=ay;
 const t0=performance.now(),PEEK=450,RUN=560,HIDE=260;let mode='';
 cur={g,x:ax,y:ay,t0};
 try{H.tone(1320,.05,'triangle',.02);setTimeout(()=>H.tone(1760,.04,'triangle',.016),60)}catch(_){}
 const step=t=>{if(cur&&cur.g!==g)return;const e=t-t0;let x,y=ay,m;
  if(e<PEEK){x=ax+dir*Math.min(1,e/PEEK)*10;m='peek'}else if(e<PEEK+RUN){const k=(e-PEEK)/RUN;x=ax+dir*10+(bx-ax-dir*10)*k;m='run'}else if(e<PEEK+RUN+HIDE){x=bx;m='hide'}else{g.remove();if(cur&&cur.g===g)cur=null;return}
  if(m!==mode){mode=m;g.innerHTML=(m==='run'?lines(dir):'')+runner(dir)}
  g.setAttribute('transform',`translate(${f(x)},${f(y)})`);if(cur)cur.x=x;
  requestAnimationFrame(step)};
 requestAnimationFrame(step)}
function loop(){clearTimeout(tm);if(H.scene()!==FROM)return;tm=setTimeout(()=>{dash();loop()},4000+Math.random()*2000)}
const SAY=['小忍者：哇！被你看到了！⋯⋯抓得到我再說！（咻——）','小忍者：又被你看到了！⋯⋯最後一次，我不會再讓你抓到了！'];
function catchIt(){const c=cur;cur=null;if(c&&c.g)c.g.remove();caught++;
 try{H.tone(880,.08,'triangle',.05);setTimeout(()=>H.tone(1175,.1,'triangle',.05),90)}catch(_){}
 if(caught<3&&!H.isFound(N)){H.toast(SAY[caught-1],2400);clearTimeout(tm);tm=setTimeout(()=>{dash();loop()},1300);return}
 stopped=true;clearTimeout(tm);E.x=c.x;E.y=c.y;E.w=50;E.h=80;redraw();
 H.toast(H.isFound(N)?'小忍者：又是你！好啦，不跑了不跑了。':'小忍者：（喘氣）好啦好啦，你好厲害⋯⋯我認輸！',2200);
 setTimeout(()=>{if(H.scene()===FROM&&H.askExit)H.askExit(N)},1000)}
let wrapped=null;
function wrap(){const curH=H.TAPHOOKS[FROM];if(curH&&curH===wrapped)return;const prev=curH;
 wrapped=(x,y)=>{if(cur&&ok()&&Math.abs(x-cur.x)<42&&y<cur.y+14&&y>cur.y-66){catchIt();return true}
  return prev?prev(x,y):false};
 H.TAPHOOKS[FROM]=wrapped}
H.NGHOOKS.push(sc=>{caught=0;stopped=false;cur=null;E.w=0;E.h=0;clearTimeout(tm);if(sc===FROM){wrap();loop()}});
wrap();if(H.scene&&H.scene()===FROM)loop();
})();
