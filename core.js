/* 奇幻小鎮大搜查．引擎 core.js
   縮放拖曳、點擊、提示、計時、星星、過關畫面、收集冊、冒險地圖底圖、過場、測試模式、載入關卡檔。
   index.html 依序載入 core.js → art.js → levels.js，最後呼叫 boot()。三個檔案共用同一層（全域）變數。
   每一關的東西都寫在自己的 level{n}.js，載入時登記到這裡的表（從 window.TH 取用）：
     SCENES、SCREG、REG、POOL、KIND、SCENE_IMPL、WATERFN、STORIES、OUTFITS、TARGET、DENS、
     SKYC／SKYY／EDGE*／FRINGE*、BORROW、RIDES、HERE、MAPHOOKS（mapHook）、MAPTOP、TAPHOOKS、NGHOOKS、RESERVE、ROADK、RESETKEYS。
   關卡清單（標題、檔名、地圖名稱、下一站預告）在 levels.js。
   這個檔案由主帳號維護；分頭做關卡的對話不要改它，需要新功能請寫在 notes-{n}.md 的「需要引擎新增」。 */
const W=2800,H=1800,EX=140,NS='http://www.w3.org/2000/svg',OL='#2b2420',CELL=16;
const $=s=>document.querySelector(s);
const f=n=>Math.round(n*10)/10;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rng=mulberry32(77),SCN=0;const ROADS=[];/* 這一關畫過的路（d、寬度），佈景不要種在路上 */
/* 拆檔關卡的掛勾：level4.js 等檔案載入後會把自己的內容註冊到這裡 */
const VPLANX={},SCENE_IMPL={},WATERFN={},RIDES={},MAPHOOKS=[],NEXTINFO={},HERE={},TAPHOOKS={},NGHOOKS=[],MAPTOP=[];
/* RESERVE[關卡]＝[[x,y,寬,高],…]：別的檔案（例如秘境入口）要在這一關預留、不讓佈景擺進去的位置（buildScene 在 structures 之前先佔好）
   ROADK[關卡]＝{k,x0}：這一關的路是用原本座標畫、再放大 k 倍（第 4 關）
   RESETKEYS：「重置進度」時要一起清掉的 localStorage（各檔案自己 push） */
const RESERVE={},ROADK={},RESETKEYS=[];let WINGO=0;/* 剛過關的下一站（從地圖點也播過場） */
/* 冒險地圖上的一層：z 越小越先畫（越下面）。沒設 z 的當作 2。第 1～3 關：小鎮→農莊的路 0、纜車與雪山 1、第 4、5 關 2、小鎮 3、農莊 4 */

/* 冒險地圖路線（2026-11-11 使用者選 D「桌遊點點路」）：一顆顆圓點。t＝'road' 陸路／'sea' 海路／'rail' 鐵路。
   關卡的 mapHook／MAPHOOKS 畫路線一律用 H.mapRoute(d,t,ink)，全部關卡的路線就會一樣。 */
function mapRoute(d,t,ink){ink=ink||'#2b2420';
 const P=(w,c,gap)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray=".1 ${gap}"/>`;
 if(t==='sea')return P(3.6,'#fffaf0',8)+P(2,'#4f86b0',8);
 if(t==='rail')return P(4.6,ink,7)+P(2.6,'#f0c040',7);
 /* 2026-11-21w 使用者選 a 羊皮紙藏寶圖精修：陸路改成紅色虛線 */
 const Q=(w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="5 5"/>`;
 return Q(4.6,'#fbf1d6')+Q(2.4,'#b0412a')}
function mapHook(z,fn){fn.z=z;MAPHOOKS.push(fn);return fn}
/* ===== 2026-11-21w 冒險地圖「繪本插畫」風（使用者選 C）共用小工具：各關的 mapHook 用 H.MAPC.xxx =====
   地標不放底座、畫大一點、右側一塊陰影；旁邊點綴小樹、波浪草線、小鳥 */
const MAPC=(()=>{const ink='#2b2420',F=n=>(+n).toFixed(1),Pp=(d,c,w=1.3)=>`<path d="${d}" fill="${c}" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"/>`;
 const pine=(x,y,s=1,c='#5f8a3e')=>`<path d="M${F(x)},${F(y)} v${F(-5*s)}" stroke="#6a4a30" stroke-width="${F(1.8*s)}"/>`+Pp(`M${F(x-7*s)},${F(y-4*s)} L${F(x)},${F(y-15*s)} L${F(x+7*s)},${F(y-4*s)}Z`,c)+Pp(`M${F(x-5.4*s)},${F(y-10*s)} L${F(x)},${F(y-21*s)} L${F(x+5.4*s)},${F(y-10*s)}Z`,c)+`<path d="M${F(x)},${F(y-21*s)} L${F(x+5.4*s)},${F(y-10*s)} L${F(x+1.4*s)},${F(y-10*s)}Z M${F(x)},${F(y-15*s)} L${F(x+7*s)},${F(y-4*s)} L${F(x+2*s)},${F(y-4*s)}Z" fill="#000" opacity=".14"/>`;
 const round=(x,y,s=1,c='#6f9a4a')=>`<path d="M${F(x)},${F(y)} v${F(-6*s)}" stroke="#6a4a30" stroke-width="${F(2*s)}"/>`+`<circle cx="${F(x)}" cy="${F(y-11*s)}" r="${F(7*s)}" fill="${c}" stroke="${ink}" stroke-width="1.2"/><path d="M${F(x+2*s)},${F(y-17.4*s)} A${F(7*s)},${F(7*s)} 0 0 1 ${F(x+2*s)},${F(y-4.6*s)} A${F(5*s)},${F(7*s)} 0 0 0 ${F(x+2*s)},${F(y-17.4*s)}Z" fill="#000" opacity=".13"/><circle cx="${F(x-2.4*s)}" cy="${F(y-13.6*s)}" r="${F(2.2*s)}" fill="#fff" opacity=".22"/>`;
 const palm=(x,y,s=1)=>`<path d="M${F(x)},${F(y)} Q${F(x-2*s)},${F(y-10*s)} ${F(x+2*s)},${F(y-18*s)}" fill="none" stroke="#6a4a30" stroke-width="${F(1.8*s)}"/>`+[[-9,-3],[9,-3],[-6,-8],[7,-8]].map(([a,b])=>`<path d="M${F(x+2*s)},${F(y-18*s)} q${F(a*.6*s)},${F(b*s-2*s)} ${F(a*s)},${F(-b*.3*s+3*s)}" fill="none" stroke="#4f8a3a" stroke-width="${F(2.4*s)}" stroke-linecap="round"/>`).join('');
 /* 2026-11-22 使用者：關卡標示底下的波浪紋都刪除 → tufts、waves 不畫（函式留著） */
 const tufts=()=>'',tufts0=(x,y,w=40,c='#8a9a52')=>`<path d="M${F(x-w/2)},${F(y)} q${F(w/8)},-3 ${F(w/4)},0 q${F(w/8)},3 ${F(w/4)},0 M${F(x+2)},${F(y+3)} q${F(w/8)},-3 ${F(w/4)},0 q${F(w/8)},3 ${F(w/4)},0" fill="none" stroke="${c}" stroke-width="1.3" stroke-linecap="round"/>`;
 const birds=(x,y,s=1)=>`<path d="M${F(x)},${F(y)} q${F(3*s)},${F(-3*s)} ${F(6*s)},0 q${F(3*s)},${F(-3*s)} ${F(6*s)},0 M${F(x+14*s)},${F(y-6*s)} q${F(2.4*s)},${F(-2.4*s)} ${F(4.8*s)},0 q${F(2.4*s)},${F(-2.4*s)} ${F(4.8*s)},0" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round"/>`;
 const waves=()=>'',waves0=(x,y,w=40)=>`<path d="M${F(x-w/2)},${F(y)} q${F(w/8)},-3 ${F(w/4)},0 t${F(w/4)},0 M${F(x)},${F(y+5)} q${F(w/8)},-3 ${F(w/4)},0 t${F(w/4)},0" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-linecap="round"/>`;
 /* 地標兩側的小景：樹／棕櫚／沒有樹，下面一條波浪草線（海邊就畫浪） */
 const deco=(x,y,w,o={})=>{let g='';const k=o.tree||'pine',s=o.s||.8;
  if(k==='pine')g+=pine(x-w/2-6,y,s)+pine(x+w/2+8,y+2,s*1.1)+(o.more?pine(x-w/2+4,y+4,s*.8):'');
  else if(k==='round')g+=round(x-w/2-6,y,s)+round(x+w/2+8,y+2,s*1.1);
  else if(k==='palm')g+=palm(x-w/2-4,y,s);
  g+=o.sea?waves(x,y+8,w*.9):tufts(x,y+6,w*.9,o.c);if(o.birds!==false)g+=birds(x-w*.3,y-(o.h||40),.8);return g};
 return {pine,round,palm,tufts,birds,waves,deco}})();
const r=()=>rng(),sr=(a,b)=>a+r()*(b-a),ri=(a,b)=>Math.floor(sr(a,b+1)),pk=a=>a[Math.floor(r()*a.length)];
const rnd=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const T=(x,y,s,inner,fl)=>`<g transform="translate(${f(x)},${f(y)})${(s!==1||fl)?` scale(${f(fl?-s:s)},${f(s)})`:''}">${inner}</g>`;
const limb=(d,c,w=3.2)=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w+2.8}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;

let TYPES=[];const GHOOK={}; /* 2026-12-01 冒險者公會：guild.js 掛上 types/found/done/chip/startNote（委託模式）；TYPES._g＝這一局是委託模式 */
const chaikin=(P,n=2)=>{for(let k=0;k<n;k++){const Q=[P[0]];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];Q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}Q.push(P[P.length-1]);P=Q}return P};
function isWater(x,y){return WATERFN[SCN]?WATERFN[SCN](x,y):false} /* 每關自己登記 WATERFN[關卡] */
/* 天空的小鳥：每關都有 */
function skyBirds(sc){const SC=SCENES[sc];for(let i=0;i<14;i++){const x=sr(SC.x0+150,SC.x1-100),y=sr(90,300);add(x,y,20,10,'bird',`<path d="M-8,0 q4,-6 8,0 q4,-6 8,0" fill="none" stroke-width="1.8"/>`,{mark:false})}}
const REG={}; /* 區域：各關檔案自己 Object.assign(REG,{…}) */



/* ================= occupancy ================= */
const GC=Math.ceil(W/CELL),GR=Math.ceil(3200/CELL),occ=new Uint8Array(GC*GR),wat=new Uint8Array(GC*GR);
for(let j=0;j<GR;j++)for(let i=0;i<GC;i++)wat[j*GC+i]=isWater(i*CELL+CELL/2,j*CELL+CELL/2)?1:0;
function cellsOf(x,y,w,h,sh=.8){const cx=x,cy=y-h/2,ww=w*sh,hh=h*sh;return[Math.floor((cx-ww/2)/CELL),Math.floor((cy-hh/2)/CELL),Math.floor((cx+ww/2)/CELL),Math.floor((cy+hh/2)/CELL)]}
function canPlace(x,y,w,h,water,sh){const[a,b,c,d]=cellsOf(x,y,w,h,sh);if(a<0||b<0||c>=GC||d>=GR)return false;
 for(let j=b;j<=d;j++)for(let i=a;i<=c;i++){const k=j*GC+i;if(occ[k]||wat[k]!==(water?1:0))return false}return true}
function mark(x,y,w,h,sh=.8){const[a,b,c,d]=cellsOf(x,y,w,h,sh);for(let j=Math.max(0,b);j<=Math.min(GR-1,d);j++)for(let i=Math.max(0,a);i<=Math.min(GC-1,c);i++)occ[j*GC+i]=1}

const sprites=[];let spN=0; /* 12-24c：佈景編號一直往上加、不重複（原本用 sprites.length，刪掉再補會撞號 → 找錯佈景） */
/* 第 3、4 關場地再放大 1.25 倍：面積 ×1.56，密度降 15% → 數量 ×1.33 */
const DENS={};const DECOYSKIP={};/* 2026-11-26：各關可設干擾物略過比例（預設 .3） *//* 佈景密度倍數：各關檔案自己設 DENS[關卡] */
const NOT_DECOY=new Set(['flowersY','koi','fishGrey','note']);const isDecoy=k=>DECOY[k]!==undefined&&!NOT_DECOY.has(k);
const ANIM={storyHelper:['nod'],storyGiver:['nod'],storyTarget:['wig','bob'],capyW:['bob'],capyR:['bob','wig'],monkeyFam:['bob'],monkeyFamW:['bob'],steam:['steam'],monkeyR:['bob','wig'],monkeyW:['bob'],bather:['lean'],cow:['bob','wig'],pig:['bob','wig'],scarecrow:['sway'],cat:['bob','wig','sway'],dog:['hop','bob','wig'],chicken:['peck','peck','bob'],sheep:['bob','sway'],frog:['hop'],owl:['wig','bob'],
 swan:['rock'],boat:['rock'],sail:['rock'],balloon:['float'],bird:['flap'],koi:['swim'],seaFish:['swim']};
const ALWAYS=new Set(['storyGiver','steam','bather','swan','boat','sail','balloon','bird']);
const DUR={lean:[2.4,3.6],step:[.55,.75],nod:[2.2,3.2],work:[.9,1.3],bend:[2,3],groove:[1.2,1.8],dance:[1.1,1.5],cheer:[.9,1.4],steam:[3,5],swing:[1.8,2.8],bob:[1.6,2.6],sway:[2.2,3.4],hop:[2.4,4],wig:[3,5],peck:[1.8,3],rock:[2.6,4],float:[4,6],flap:[.5,.8],swim:[2.5,4]};
/* 只用在某一關、不影響別關的設定（秘境或分頭做的關卡用）：ANIMX[關卡]={kind:[動作]}、ALWAYSX[關卡]=Set、HEAVYX[關卡]=Set */
const ANIMX={},ALWAYSX={},HEAVYX={};
const animOf=k=>(ANIMX[SCN]&&ANIMX[SCN][k])||ANIM[k],alwaysOf=k=>ALWAYS.has(k)||!!(ALWAYSX[SCN]&&ALWAYSX[SCN].has(k)),heavyOf=k=>HEAVY.has(k)||!!(HEAVYX[SCN]&&HEAVYX[SCN].has(k));
const HEAVY=new Set(['pineS','woodpile','toro','tubStack','snowmanBig','cabin','bfence','lift','rockS','barn','fruitTree','house','tower','castle','mill','mush','stall','fountain','light','tent','well','pine','round','bush','rock','barrel','crate','crateStack','sail','boat']);
function add(x,y,w,h,kind,inner,o={}){
 const A=animOf(kind);
 if(A&&(alwaysOf(kind)||r()<.75)){const a=pk(A),[d0,d1]=DUR[a];inner=`<g class="an a-${a}" style="--d:${f(sr(d0,d1))}s;animation-delay:-${f(sr(0,4))}s">${inner}</g>`}
 if(heavyOf(kind))inner=`<g stroke-width="2.7">${inner}</g>`;
 let svg=T(x,y,(o.s||1)*(isDecoy(kind)?.85:1),inner,o.fl); /* 2026-11-18：物件縮小 15%，干擾物也跟著縮小 15% */
 svg=svg.replace('<g ',`<g data-n="${spN}"${inner.includes('class="an ')?` class="sp" data-x="${f(x)}" data-y="${f(y)}"`:''} `);
 const sp={x,y,w,h,kind,svg,n:spN++};{const m=o.say||(/data-say="([^"]*)"/.exec(inner)||[])[1];if(m)sp.say=m}sprites.push(sp);if(o.mark!==false)mark(x,y,w*(o.s||1),h*(o.s||1),o.sh||1);return sp}

/* ================= scene assembly ================= */
let groundSvg='';
const POOL={}; /* 佈景清單：各關檔案自己 Object.assign(POOL,{…}) */
const SCATREG={},SCATOK={}; /* scatter 的區域別名與位置檢查（各關檔案設定） */
function scatter(regKey,pool,tries,cap,water){
 const g=REG[SCATREG[regKey]||regKey];
 const D=DENS[SCN]||1;tries=Math.round(tries*D);cap=Math.round(cap*D);
 const tot=pool.reduce((a,b)=>a+b[1],0);let n=0;
 for(let t=0;t<tries&&n<cap;t++){
  let k=r()*tot,kind;for(const [nm,wt] of pool){k-=wt;if(k<=0){kind=nm;break}}if(!kind)kind=pool[0][0];
  if(isDecoy(kind)&&r()<(DECOYSKIP[SCN]??.3)){n++;continue} /* 干擾物減少 30%，空出來不補 */
  const K=KIND[kind],x=sr(g.x,g.x+g.w),y=sr(g.y,g.y+g.h);
  if(SCATOK[regKey]&&!SCATOK[regKey](x,y))continue; /* 例如河裡的東西要真的在河裡：各關檔案設定 SCATOK */
  if(!canPlace(x,y,K.w,K.h,!!K.water,.6))continue;
  add(x,y,K.w,K.h,kind,K.fn(),{fl:r()<.5,sh:.6});n++;
 }
}

function roadTester(){if(!ROADS.length)return{test:()=>false,done:()=>{}};const sv=document.createElementNS(NS,'svg');sv.setAttribute('style','position:absolute;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none');document.body.appendChild(sv);
 const RK=ROADK[SCN],k=RK?RK.k:1,ps=ROADS.map(([d,w])=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke','#000');p.setAttribute('stroke-width',w+40);sv.appendChild(p);return p}),pt=sv.createSVGPoint();
 return{test:(x,y)=>{pt.x=RK?RK.x0+(x-RK.x0)/k:x;pt.y=y/k;try{return ps.some(p=>p.isPointInStroke(pt))}catch(_){return false}},done:()=>sv.remove()}}
/* 場地內靠邊界的一圈：佈景越靠邊越稀疏，避免「很密 → 突然全空」 */
/* 場地內靠邊的佈景：FRINGE[關卡]＝[[kind,權重],…]；FRINGEX[關卡]＝[[x0,y0,x1,y1],…] 不放的區塊。各關檔案自己設。 */
const FRINGE={},FRINGEX={};
function fringe(sc){const pool=(FRINGE[sc]||[]).filter(([k])=>KIND[k]),FK=(FRINGE[sc]&&FRINGE[sc].k)||1;/* 2026-12-01 FRINGE[n].k：靠邊佈景的密度倍數（沙漠加人時用來減少小裝飾） */if(!pool.length)return;const {X0,X1,Y1,dL,dR,dB}=edgeInfo(sc),D=300,tot=pool.reduce((a,b)=>a+b[1],0),RT=roadTester(),EX_=FRINGEX[sc]||[];
 const pick=()=>{let q=r()*tot;for(const[k,w]of pool)if((q-=w)<0)return k;return pool[0][0]},dist=(x,y)=>Math.min(dL?x-X0:1e9,dR?X1-x:1e9,dB?Y1-y:1e9);
 for(let y=(SKYY[sc]||0)+40;y<Y1-6;y+=38)for(let x=X0+8;x<X1-8;x+=42){const jx=x+sr(-14,14),jy=y+sr(-12,12),d=dist(jx,jy);if(d>D||d<6)continue;if(r()>(.22+.42*(d/D))*FK)continue;
  if(EX_.some(([a,b,c,e])=>jx>a&&jx<c&&jy>b&&jy<e))continue;const k=pick(),K_=KIND[k];if(!canPlace(jx,jy,K_.w*.8,K_.h*.5,false,.7))continue;if(RT.test(jx,jy))continue;
  add(jx,jy,K_.w,K_.h,k,K_.fn(),{sh:.6,fl:r()<.5})}
 RT.done()}
/* ===== 場地外的佈景：地形鏡像接出去＋當地樹木（不能點、沒有人物物件） ===== */
/* 場地外的佈景：SKYC 天空顏色、SKYY 天空到哪裡、EDGEDECO 場地外種什麼、EDGEM 哪幾邊把地形鏡像接出去、EDGED 哪幾邊種佈景
   EDGEMY／EDGEFILL／EDGELAND：瀑布山崖那種特別的邊。全部由各關檔案自己設 SKYC[關卡]=…。 */
const SKYC={},SKYY={},EDGEDECO={},EDGEM={},EDGED={},EDGEMY={},EDGEFILL={},EDGELAND={};
function edgeInfo(sc){const SC=SCENES[sc],X0=SC.x0,X1=SC.x1,Y1=SC.y1||H,m=SC.y1?220:300,e=EDGEM[sc]??'LRB',d=EDGED[sc]??'LRB';return{X0,X1,Y1,m,mL:e.includes('L'),mR:e.includes('R'),mB:e.includes('B'),dL:d.includes('L'),dR:d.includes('R'),dB:d.includes('B')}}
function edgeBack(sc){const {X0,X1,Y1,m,mL,mR,mB}=edgeInfo(sc),id=n=>`ec${sc}${n}`;let d='<defs>',g='';
 const clip=(n,x,y,w,h)=>{const ys=(EDGEMY[sc]||{})[n];d+=`<clipPath id="${id(n)}">`+(ys?ys.map(([a,b])=>`<rect x="${x}" y="${Math.max(a,y)}" width="${w}" height="${Math.min(b,y+h)-Math.max(a,y)}"/>`).join(''):`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`)+`</clipPath>`},
  mir=(n,mx)=>{g+=`<g clip-path="url(#${id(n)})"><g transform="matrix(${mx})"><use href="#gnd"/></g></g>`};
 const sh=mB?Y1:Y1+m;
 if(mL){clip('L',X0-m,0,m+1,sh);mir('L',`-1,0,0,1,${2*X0},0`)}
 if(mR){clip('R',X1-1,0,m+1,sh);mir('R',`-1,0,0,1,${2*X1},0`)}
 if(mB){const bx0=mL?X0:X0-m,bx1=mR?X1:X1+m;clip('B',bx0,Y1-1,bx1-bx0,m+1);mir('B',`1,0,0,-1,0,${2*Y1}`)}
 if(mB&&mL){clip('BL',X0-m,Y1-1,m+1,m+1);mir('BL',`-1,0,0,-1,${2*X0},${2*Y1}`)}
 if(mB&&mR){clip('BR',X1-1,Y1-1,m+1,m+1);mir('BR',`-1,0,0,-1,${2*X1},${2*Y1}`)}
 const EF=(EDGEFILL[sc]||{}).L;
 if(EF==='wall'&&mL){/* 第 4 關：瀑布山壁和洞穴的岩壁直接往左延伸，不種樹 */
  const xa=X0-m,xb=X0+2,R=mulberry32(41);let top=`M${xa},700`,bot='';
  g+=`<path d="M${xa},674 H${xb} V704 H${xa}Z" fill="#5f6b3a" stroke="none"/>`;
  let wb=`M${xa},700 H${xb} V1112`;for(let x=xb;x>=xa;x-=24)wb+=` Q${f(x-12)},${f(1100+R()*10)} ${x-24},${f(1106+R()*6)}`;
  g+=`<path d="${wb}Z" fill="#9d9684" stroke="none"/><path d="${wb.slice(wb.indexOf('V1112')+5).replace(/^ Q/,'M'+xb+',1112 Q')}" fill="none" stroke="${OL}" stroke-width="2.4"/>`;
  g+=`<path d="M${xa},800 Q${X0-120},786 ${xb},798 M${xa},925 Q${X0-110},912 ${xb},922 M${xa},1028 Q${X0-130},1016 ${xb},1026" fill="none" stroke="#7f786a" stroke-width="1.6"/>`;
  [[X0-60,872,56,24],[X0-170,760,50,22],[X0-150,990,54,24],[X0-40,1060,44,18]].forEach(([x,y,w,h])=>g+=`<path d="M${x-w/2},${y} Q${x-w/2},${y-h} ${x},${y-h} Q${x+w/2},${y-h} ${x+w/2},${y} Z" fill="#a89b84" stroke="#7f786a" stroke-width="1.6"/>`);
  for(let x=xa;x<xb;x+=30)top+=` Q${x+15},${f(684+R()*8)} ${x+30},${f(690+R()*6)}`;
  for(let x=xb;x>=xa;x-=26)bot+=` L${x},${f(712+R()*16)} L${x-13},${f(706+R()*8)}`;
  g+=`<path d="${top} L${xb},700${bot}Z" fill="#7f9d48" stroke-width="2"/>`;
  for(let x=xa+14;x<xb-6;x+=R()*40+26){const n=3+Math.floor(R()*6);let v=`M${f(x)},714`;for(let k=0;k<n;k++)v+=` q${k%2?5:-5},8 0,16`;g+=`<path d="${v}" fill="none" stroke="#56703f" stroke-width="2"/>`}
 }
 if(EF&&EF!=='wall'&&mL){const[a,b,c,[c0,c1,cc,cl]]=EF,mid=(c0+c1)/2,hh=(c1-c0)/2;
  g+=`<path d="M${X0-m},${a} H${X0+1} V${b} H${X0-m}Z" fill="${c}" stroke="none"/>`;
  g+=`<path d="M${X0+1},${c0} C${X0-46},${c0+6} ${X0-74},${mid-hh*.48} ${X0-70},${mid} C${X0-66},${mid+hh*.55} ${X0-40},${c1-6} ${X0+1},${c1}Z" fill="${cc}" stroke="${OL}" stroke-width="2.2"/><path d="M${X0-20},${mid-hh*.45} q-14,30 -8,70 M${X0-38},${mid} q-6,40 6,80" fill="none" stroke="${cl}" stroke-width="2"/>`}
 return d+'</defs>'+`<rect x="${X0-m}" y="${-m}" width="${X1-X0+2*m}" height="${m}" fill="${SKYC[sc]||'#f6efe0'}" stroke="none"/>`+g}
/* 2026-12-08j 使用者：草叢、人跑到樹和竹子上面。原因：場地外圍的樹和竹子整批畫在所有佈景下面，站得比較前面也會被場內的東西蓋住
   → edgeDeco 改回傳清單（也記在 EDGEF），buildScene 和場內佈景一起依腳底 y 排序。 */
let EDGEF=[];
const edgeHid=(x,y)=>EDGEF.some(e=>e.y>y&&Math.abs(x-e.x)<e.hw&&y>e.y-e.ht);
function edgeDeco(sc){EDGEF=[];const {X0,X1,Y1,mL,mR,mB,dL,dR,dB}=edgeInfo(sc),R=mulberry32(900+sc),pool=(EDGEDECO[sc]||EDGEDECO[1]).filter(([k])=>KIND[k]),tot=pool.reduce((a,b)=>a+b[1],0);if(!tot)return EDGEF;
 const pick=()=>{let q=R()*tot;for(const[k,w]of pool)if((q-=w)<0)return k;return pool[0][0]},src=(x,y)=>[x<X0&&mL?2*X0-x:x>X1&&mR?2*X1-x:x,y>Y1&&mB?2*Y1-y:y],pts=[],LH_=EDGELAND[sc];
 const RT=roadTester(),dOut=(x,y)=>Math.max(x<X0?X0-x:0,x>X1?x-X1:0,y>Y1?y-Y1:0),tryP=(x,y)=>{const o_=dOut(x,y);if(o_<6||R()>.46*(1-o_/200))return;const lh=LH_&&LH_(x,y);if(lh===false)return;if(lh===true){pts.push([x,y]);return}const[sx,sy]=src(x,y);if(sy<(SKYY[sc]||0)+30)return;for(const[dx,dy]of[[0,0],[-18,0],[18,0],[0,-10]])if(isWater(sx+dx,sy+dy))return;if(RT.test(sx,sy))return;pts.push([x,y])};
 if(dL)for(let y=0;y<Y1+(dB?160:-20);y+=44)for(let x=X0-170;x<X0-8;x+=52)tryP(x+R()*30,y+R()*30);
 if(dR)for(let y=0;y<Y1+(dB?160:-20);y+=44)for(let x=X1+8;x<X1+170;x+=52)tryP(x+R()*30,y+R()*30);
 if(dB)for(let y=Y1+14;y<Y1+170;y+=44)for(let x=dL?X0:X0-150;x<(dR?X1:X1+150);x+=52)tryP(x+R()*30,y+R()*30);
 pts.sort((a,b)=>a[1]-b[1]);RT.done();
 return EDGEF=pts.map(([x,y])=>{const k=pick(),K_=KIND[k];let inner=K_.fn();if(heavyOf(k))inner=`<g stroke-width="2.7">${inner}</g>`;const s=.9+R()*.25,svg=`<g class="edgeDeco">${T(x,y,s,inner,R()<.5)}</g>`;
  return {x,y,w:(K_.w||40)*s,h:(K_.h||40)*s,hw:(K_.w||40)*s*.7,ht:(K_.h||40)*s*1.08,kind:k,svg}})}
function buildScene(sc){
 const IMP=SCENE_IMPL[sc];
 groundSvg=IMP.ground(); /* 每關在自己的檔案登記 SCENE_IMPL[關卡]：{ground,structures,scatter} */
 (RESERVE[sc]||[]).forEach(([x,y,w,h])=>mark(x,y,w,h)); /* 別的檔案（例如秘境入口）在這一關預留的位置 */
 IMP.structures();
 fringe(sc);
 placeStory(sc);
 const VPLAN=Object.assign({},VPLANX); /* 路人安排：各關檔案自己 Object.assign(VPLANX,{…}) */
 for(const [reg,plan] of Object.entries(VPLAN)){if(!SCREG[sc].includes(reg))continue;const g=REG[reg];
  const list=[];for(const [k,n] of Object.entries(plan))for(let i=0;i<Math.round(n*(DENS[sc]||1));i++)list.push(k);
  for(let i=list.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[list[i],list[j]]=[list[j],list[i]]} /* 2026-12-08：原本 list.sort(()=>r()-.5)，瀏覽器的排序做法會變（跑久了結果不一樣），同一關的路人、佈景就會換位置 → 改成固定的洗牌 */
  for(const kind of list){const K=KIND[kind];for(let t=0;t<500;t++){const x=sr(g.x+K.w/2,g.x+g.w-K.w/2),y=sr(g.y+K.h*.5,g.y+g.h);
   if(!canPlace(x,y,K.w,K.h,false,.75))continue;add(x,y,K.w,K.h,kind,K.fn(),{fl:r()<.5,sh:.75});break}}}
 IMP.scatter();
 chatSay(sc);
 sprites.sort((a,b)=>a.y-b.y);
 return `<g id="gnd" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${groundSvg}</g>`+edgeBack(sc)+`<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${sprites.concat(edgeDeco(sc)).sort((a,b)=>a.y-b.y).map(s=>s.svg).join('')}</g>`;
}

/* 2026-12-02 路人台詞池（使用者）：CHATSAY[關卡]={dots:[…],heart:[…],note:[…],某kind:[…]}。
   頭上有對話框（… 愛心 音符）、還沒有 say 的路人：約 75% 補一句（先找同 kind 的池，沒有再依泡泡種類）；沒有對話框、但池裡有同 kind 的（手牽手、遛狗…）全部補。每局洗牌、不重複。
   第 1～20 關的台詞在 levels.js 最後面；第 21 關以後寫在自己的關卡檔。 */
const CHATSAY={};
function chatSay(sc){const P=CHATSAY[sc];if(!P)return;const bag={};
 const take=k=>{if(!P[k]||!P[k].length)return null;if(!bag[k]||!bag[k].length)bag[k]=shuffle(P[k].slice());return bag[k].pop()};
 sprites.forEach(sp=>{if(sp.say)return;const v=sp.svg||'';
  if(v.includes('M-14,-10 h28')&&!v.includes('class="qbob"')){if(Math.random()>=.75)return;const t=take(sp.kind)||take(v.includes('C-8,-2 -5,-9 0,-5')?'heart':v.includes('class="nt"')?'note':'dots');if(t)sp.say=t}
  else{const t=take(sp.kind);if(t)sp.say=t}})}
/* ================= items ================= */
let items=[];let fakes=[]; /* 2026-12-08d 鑑定考：場景裡的假貨（t.fk＝真品 id），不放進 items，不影響計數 */
const OCCK=new Set(['pineS','woodpile','tubStack','snowmanBig','toro','rockS','fruitTree','cow','bush','barrel','crate','rock','walker','gnome','hay','pine','round','pot']);
function regionOf(x,y){for(const [k,g] of Object.entries(REG))if(x>=g.x&&x<=g.x+g.w&&y>=g.y&&y<=g.y+g.h)return k;return null}
function sampleIn(reg,t){const g=REG[reg];
 for(let i=0;i<60;i++){const x=rnd(g.x+10,g.x+g.w-10),y=rnd(g.y+10,g.y+g.h-10);
  const water=isWater(x,y);
  if(edgeHid(x,y))continue;
  if(t.id==='fish'){if(reg==='fishstall')return{x,y};if(water&&isWater(x-16,y)&&isWater(x+16,y))return{x,y}}
  else if(!water)return{x,y};
  else if(t.float&&canFloat(x,y,t))return{x,y,float:true};}
 return null}
/* 少量物件可以漂在岸邊淺水：每局最多 3 個、同一種最多 1 個 */
function canFloat(x,y,t){if(Math.random()>.12)return false;if(items.filter(o=>o.float).length>=3||items.some(o=>o.float&&o.t.id===t.id))return false;
 for(let k=0;k<8;k++){const a=k*Math.PI/4;if(!isWater(x+Math.cos(a)*55,y+Math.sin(a)*55))return isWater(x-14,y)&&isWater(x+14,y)&&isWater(x,y+10)}return false}
/* 2026-12-03：頭上有對話框的人，對話框也算（不然露一角的遮擋物複本會蓋住對話框） */
const topOf=o=>{if(o._top===undefined)o._top=/M-14,-10 h28/.test(o.svg||'')?Math.max(o.h*.9,(o.h||60)+34):o.h*.9;return o._top};
function frontBlocked(sp){return sprites.some(o=>o!==sp&&o.y>sp.y&&o.y-topOf(o)<sp.y&&Math.abs(o.x-sp.x)<(o.w+sp.w)/2.2)}
/* ===== 物件擺放（2026-11-12 使用者定案）=====
   每種 4 個：合理的位置佔 55～65%（每種 2 或 3 個各半，平均 2.5 個），放在 SPOTS[關卡][物件id] 列的東西上或旁邊；
   其餘的至少一半「顏色相近混在一起」（BLEND[關卡][物件id] 列的干擾物、同色佈景旁）或隨機；剩下的照舊（42% 藏在東西後面露出一半，否則隨機）。
   SPOTS 一筆：[kind, fy, fx]：位置＝東西腳底 + (±fx×寬, −fy×高)；fx>0.5 表示放在旁邊（左右其中一邊）；或 [kind, sp=>[dx,dy]] 自己算。
   沒有設定的關卡或物件（例如秘境、借來的物件）就照舊。 */
const SPOTS={},BLEND={};
/* 2026-12-08 使用者（第 27 關）：物件不一定都要藏起來，也可以拿在角色手上、顏色相近融進佈景。OCCX[關卡]＝這一關露一角的比例（沒設就用 OCC_SHARE）；
   有設的關卡，其餘的輪流用 SPOTS（拿在手上）和 BLEND（顏色相近；一筆可以寫 [kind, sp=>[dx,dy]]，放在那個東西的身上）。 */
const OCCX={};
/* 2026-12-03 使用者：物件常常和干擾物擺在一起（原因：各關 BLEND 把那個物件自己的干擾物也列進去，blendPos 就把物件放在干擾物旁邊）→ 物件一律不放在干擾物旁邊 */
const DECOYNEAR=58,nearDecoy=(c,d=DECOYNEAR)=>sprites.some(s=>isDecoy(s.kind)&&Math.abs(s.x-c.x)<d&&Math.abs(s.y-10-c.y)<d&&Math.hypot(s.x-c.x,s.y-10-c.y)<d);
/* 2026-12-24c：沒有躲起來的物件畫在最上層，不能剛好放在「站在它前面的人」臉上（self＝物件本來就要跟著的那個佈景，不算） */
const heads=s=>s._hd??(s._hd=s.w<=80?((s.svg||'').match(/cy="-35" r="13"/g)||[]).length:0);
const onFace=(c,self)=>sprites.some(s=>s!==self&&s.y>c.y+20&&s.y-c.y<56&&Math.abs(s.x-c.x)<(heads(s)>1?s.w*.45:19)&&heads(s)>0);
const spotOK=(c,minD,self)=>!onFace(c,self)&&c.x>(SCENES[scene].x0||0)+12&&c.x<(SCENES[scene].x1||1e9)-12&&!isWater(c.x,c.y)&&!edgeHid(c.x,c.y)&&!items.some(o=>Math.hypot(o.x-c.x,o.y-c.y)<minD)&&!nearDecoy(c);
function spotPos(t,used,regs){const cap=s=>Math.max(1,Math.round(s.w/30)),full=s=>(used.get(s)||0)>=cap(s); /* 大的東西（神社、山屋）可以放好幾個 */const L=(SPOTS[scene]||{})[t.id];if(!L||!L.length)return null;
 const inReg=s=>regs.some(k=>{const g=REG[k];return g&&s.x>g.x-60&&s.x<g.x+g.w+60&&s.y>g.y-60&&s.y<g.y+g.h+60});
 let cands=sprites.filter(s=>!full(s)&&L.some(e=>e[0]===s.kind));if(!cands.length)return null;
 const near=cands.filter(inReg);if(near.length&&Math.random()<.7)cands=near;
 for(let k=0;k<40;k++){const s=cands[Math.floor(Math.random()*cands.length)],es=L.filter(e=>e[0]===s.kind),e=es[Math.floor(Math.random()*es.length)];let dx,dy;
  if(typeof e[1]==='function'){const q=e[1](s);if(!q)continue;[dx,dy]=q}else{const fy=e[1]??.5,fx=e[2]??.3;dx=fx>.5?(Math.random()<.5?-1:1)*fx*s.w:rnd(-fx,fx)*s.w;dy=-fy*s.h}
  const c={x:s.x+dx,y:s.y+dy};if(!spotOK(c,k<25?60:40,s))continue;used.set(s,(used.get(s)||0)+1);return c}
 return null}
function blendPos(t,used,regs){const L=(BLEND[scene]||{})[t.id];if(!L||!L.length)return null;
 const inReg=s=>regs.some(k=>{const g=REG[k];return g&&s.x>g.x&&s.x<g.x+g.w&&s.y>g.y&&s.y<g.y+g.h});
 const at=s=>L.find(e=>e===s.kind||(Array.isArray(e)&&e[0]===s.kind));let cands=sprites.filter(s=>(!used.has(s)||(s.w>150&&Array.isArray(at(s))))&&at(s)&&!isDecoy(s.kind));const near=cands.filter(inReg);if(near.length)cands=near;if(!cands.length)return null;
 for(let k=0;k<30;k++){const s=cands[Math.floor(Math.random()*cands.length)],side=Math.random()<.5?-1:1,e_=at(s),q_=Array.isArray(e_)?e_[1](s):null,c=q_?{x:s.x+q_[0],y:s.y+q_[1]}:{x:s.x+side*rnd(.35,.6)*Math.max(s.w,26),y:s.y-rnd(0,.25)*s.h};if(!spotOK(c,55,s))continue;used.add(s);return c}
 return null}
/* ---- 2026-12-02b 露一角實測擺放（使用者：要找的東西 70～80% 用露一角，露出 30～65%）
   引擎把遮擋佈景和物件真的畫在一個看不見的量測層，用 isPointInFill／isPointInStroke 取樣，
   找出「物件露出 OCC_LO～OCC_HI」的位置。每種 4 個裡固定 3 個露一角（委託模式依個數換算）；
   一個遮擋物平常只藏一個，不夠時才左右各藏一個。找不到合格位置的那一個改回一般擺法。 */
const OCC_LO=.32,OCC_HI=.62,OCC_SHARE=.75;
/* 2026-12-24p 使用者：第 11 關開始露一角改成露出 30～50%（第 1～10 關照舊 30～65%）。
   OCCR[關卡]=[下限,上限,目標最小,目標最大] 可以單獨指定；沒設時第 11 關以後用 OCC_R11。引擎的數字比要求窄 3%，因為取樣點有誤差。
   第 11 關起另外用 omSeen 算「扣掉前面的人和佈景之後」真的看得到幾成，太少就換地方 */
const OCCR={},OCC_R1=[OCC_LO,OCC_HI,.4,.52],OCC_R11=[.33,.47,.38,.43],occR=()=>OCCR[scene]||(scene>=11?OCC_R11:OCC_R1);
const OM={g:null,art:{}};
function omStart(){const fg=document.getElementById('fgSvg');if(!fg)return null;let g=document.getElementById('occM');
 if(!g){g=document.createElementNS(NS,'g');g.id='occM';g.setAttribute('visibility','hidden');g.setAttribute('pointer-events','none');
  ['stroke','stroke-width','stroke-linejoin','stroke-linecap'].forEach(a=>g.setAttribute(a,itemsL.getAttribute(a)));g.setAttribute('fill','#000');fg.appendChild(g)}
 if(OM.sprites!==sprites){g.innerHTML='';OM.sprites=sprites;OM.art={}} /* 換場景才清掉；同一個場景重玩沿用量好的遮擋物 */
 OM.g=g;return g}
const omAttr=(el,stop,a,css)=>{for(let e=el;e&&e!==stop;e=e.parentNode){if(!e.getAttribute)break;const v=(e.style&&e.style[css])||e.getAttribute(a);if(v&&v!=='inherit')return v}return null};
function omShapes(root,base){/* 取出畫得到的形狀：去掉半透明陰影、沒有填色也沒有線的（只看屬性，不用 getComputedStyle，比較快） */
 const out=[],stop=base.parentNode,MC=new Map();let css=null;/* 12-26c 自己把 transform 乘起來（getCTM 會叫瀏覽器重新排版，很慢）；有用 style 寫 transform 的才問 getCTM */
 const omMat=e=>{if(!e||e===base)return new DOMMatrix();let m=MC.get(e);if(m)return m;m=omMat(e.parentNode);const L=e.transform&&e.transform.baseVal;if(L&&L.numberOfItems)for(let i=0;i<L.numberOfItems;i++)m=m.multiply(L.getItem(i).matrix);MC.set(e,m);return m};
 const useCTM=!!root.querySelector('[style*="transform:"],svg,use');
 root.querySelectorAll('path,circle,ellipse,rect,polygon,polyline,line').forEach(el=>{
  let op=1;for(let e=el;e&&e!==stop;e=e.parentNode){if(!e.getAttribute)break;const o=e.getAttribute('opacity');if(o!=null)op*=parseFloat(o)||0;const so=e.style&&e.style.opacity;if(so)op*=parseFloat(so)||0;if(e.getAttribute('visibility')==='hidden'&&e!==base||e.getAttribute('display')==='none')op=0}
  if(op<.45)return;
  const fv=omAttr(el,stop,'fill','fill'),fo=parseFloat(omAttr(el,stop,'fill-opacity','fillOpacity')||1);
  const fill=fv&&fv!=='none'&&fv!=='transparent'&&fo>=.45&&el.tagName!=='line'&&el.tagName!=='polyline';
  const sv=omAttr(el,stop,'stroke','stroke'),sw=parseFloat(omAttr(el,stop,'stroke-width','strokeWidth')||1),so2=parseFloat(omAttr(el,stop,'stroke-opacity','strokeOpacity')||1);
  const stroke=sv&&sv!=='none'&&sw>=1.5&&so2>=.45;
  if(!fill&&!stroke)return;let bb;try{bb=el.getBBox()}catch(_){return}
  const m=useCTM?(css||(css=base.getCTM().inverse())).multiply(el.getCTM()):omMat(el),inv=m.inverse(),pad=stroke?sw/2+1:1;
  const cs4=[[bb.x,bb.y],[bb.x+bb.width,bb.y],[bb.x,bb.y+bb.height],[bb.x+bb.width,bb.y+bb.height]].map(([x,y])=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]);
  out.push({el,inv,fill,stroke,sw,rule:omAttr(el,stop,'fill-rule','fillRule')||'nonzero',bx0:Math.min(...cs4.map(q=>q[0]))-pad*2,bx1:Math.max(...cs4.map(q=>q[0]))+pad*2,by0:Math.min(...cs4.map(q=>q[1]))-pad*2,by1:Math.max(...cs4.map(q=>q[1]))+pad*2})});
 return out}
/* 12-26c 過場、開局加速：把一個佈景的形狀畫在看不見的小畫布上（1 單位＝1 點），之後查「這一點有沒有被蓋到」只要看畫布。
   以前每一點都呼叫 isPointInFill／isPointInStroke，一局要問十幾萬次，是開局最花時間的地方。畫不出來時（沒有 Path2D 等）照舊方法 */
const OMC={c:null,x:null};
function omPath(el){const P=new Path2D(),a=k=>parseFloat(el.getAttribute(k))||0;
 switch(el.tagName){case 'path':return new Path2D(el.getAttribute('d')||'');
  case 'circle':P.arc(a('cx'),a('cy'),a('r'),0,7);return P;
  case 'ellipse':P.ellipse(a('cx'),a('cy'),a('rx'),a('ry'),0,0,7);return P;
  case 'rect':{const w=a('width'),h=a('height'),r=Math.min(a('rx')||a('ry'),w/2,h/2),x=a('x'),y=a('y');if(!r){P.rect(x,y,w,h);return P}
   P.moveTo(x+r,y);P.arcTo(x+w,y,x+w,y+h,r);P.arcTo(x+w,y+h,x,y+h,r);P.arcTo(x,y+h,x,y,r);P.arcTo(x,y,x+w,y,r);P.closePath();return P}
  case 'line':P.moveTo(a('x1'),a('y1'));P.lineTo(a('x2'),a('y2'));return P;
  default:{(el.getAttribute('points')||'').trim().split(/[\s,]+/).map(Number).forEach((v,i,l)=>{if(i%2)i===1?P.moveTo(l[0],v):P.lineTo(l[i-1],v)});if(el.tagName==='polygon')P.closePath();return P}}}
function omBmp(sh){if(sh.b!==undefined)return sh.b;sh.b=null;if(!sh.length||!window.Path2D)return null;
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of sh){x0=Math.min(x0,q.bx0);y0=Math.min(y0,q.by0);x1=Math.max(x1,q.bx1);y1=Math.max(y1,q.by1)}
 x0=Math.floor(x0);y0=Math.floor(y0);const w=Math.ceil(x1)-x0+1,h=Math.ceil(y1)-y0+1;if(!(w>0&&h>0&&w*h<2.6e6))return null;
 try{if(!OMC.c){OMC.c=document.createElement('canvas');OMC.x=OMC.c.getContext('2d',{willReadFrequently:true})}
  const C=OMC.c,X=OMC.x;if(C.width<w)C.width=w;if(C.height<h)C.height=h;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,w+1,h+1);X.fillStyle=X.strokeStyle='#000';X.lineJoin=X.lineCap='round';
  for(const q of sh){const m=q.inv.inverse(),P=omPath(q.el);X.setTransform(m.a,m.b,m.c,m.d,m.e-x0+.5,m.f-y0+.5);if(q.fill)X.fill(P,q.rule||'nonzero');if(q.stroke){X.lineWidth=q.sw;X.stroke(P)}}
  const D=X.getImageData(0,0,w,h).data,B=new Uint8Array(w*h);for(let i=0,j=3;i<B.length;i++,j+=4)B[i]=D[j]>127?1:0;return sh.b={B,x0,y0,w,h}}catch(e){return null}}
function omInside(sh,x,y){const M=omBmp(sh);if(M){const i=Math.round(x)-M.x0,j=Math.round(y)-M.y0;return i>=0&&j>=0&&i<M.w&&j<M.h&&!!M.B[j*M.w+i]}for(const q of sh){if(x<q.bx0||x>q.bx1||y<q.by0||y>q.by1)continue;
  const P=new DOMPoint(q.inv.a*x+q.inv.c*y+q.inv.e,q.inv.b*x+q.inv.d*y+q.inv.f);
  if((q.fill&&q.el.isPointInFill(P))||(q.stroke&&q.el.isPointInStroke(P)))return true}return false}
function omArtPrep(ts){const g=OM.g;ts.forEach(t=>{if(!OM.art[t.id]&&!(t._omA&&t._omA.isConnected)){g.insertAdjacentHTML('beforeend',`<g>${ART[t.id]||''}</g>`);t._omA=g.lastChild}})}
function omArt(t){/* 物件本身畫得到的點（原圖座標，取樣後最多 64 點） */
 if(OM.art[t.id])return OM.art[t.id];const g=OM.g;if(!(t._omA&&t._omA.isConnected))omArtPrep([t]);const root=t._omA,sh=omShapes(root,g);
 let pts=[];for(let y=-30;y<=30;y+=2)for(let x=-30;x<=30;x+=2)if(omInside(sh,x,y))pts.push([x,y]);
 if(pts.length>64){const k=pts.length/64;pts=Array.from({length:64},(_,i)=>pts[Math.floor(i*k)])}
 if(!pts.length)pts=[[0,0]];return OM.art[t.id]=pts}
function omPrep(list){/* 先一次把要量的遮擋物都放進量測層（只排一次版，比一個一個放快很多） */
 const need=list.filter(sp=>!(sp._om&&sp._om.sh.length&&sp._om.sh[0].el.isConnected)&&!(sp._omw&&sp._omw.isConnected));if(!need.length)return;
 const fr=document.createDocumentFragment();need.forEach(sp=>{const w=document.createElementNS(NS,'g');w.innerHTML=sp.svg;sp._omw=w;sp._om=null;fr.appendChild(w)});OM.g.appendChild(fr)}
function omOcc(sp){if(sp._om&&(!sp._om.sh.length||sp._om.sh[0].el.isConnected))return sp._om;if(!(sp._omw&&sp._omw.isConnected))omPrep([sp]);const g=OM.g,w=sp._omw;const root=w.firstElementChild;if(!root)return null;
 const sh=omShapes(root,g);if(!sh.length)return sp._om={sh,ok:false};
 return sp._om={sh,ok:true,x0:Math.min(...sh.map(q=>q.bx0)),x1:Math.max(...sh.map(q=>q.bx1)),y0:Math.min(...sh.map(q=>q.by0)),y1:Math.max(...sh.map(q=>q.by1)),c:new Map()}}
function omExp(O,pts,sc,cx,cy){let v=0;const sx=O.fl?-sc:sc;for(const [px,py] of pts){const x=Math.round(cx+px*sx),y=Math.round(cy+py*sc),k=x*8192+y;let h=O.c.get(k);if(h===undefined){h=omInside(O.sh,x,y);O.c.set(k,h)}if(!h)v++}return v/pts.length}
const omRot=(pts,rot,fl)=>{if(!rot)return pts;const a=(fl?-rot:rot)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return pts.map(([x,y])=>[x*c-y*s,x*s+y*c])};
/* 扣掉遮擋物和站在它前面的東西（sp._front.near，omCovered 先量好）之後，物件看得到幾成 */
function omSeen(t,sp,c,sc,fl,rot){const O=sp._om,near=sp._front?sp._front.near:[],pts=omRot(omArt(t),rot,fl),sx=fl?-sc:sc;let v=0;
 for(const [px,py] of pts){const x=c.x+px*sx,y=c.y+py*sc;if(omInside(O.sh,x,y))continue;const k=Math.round(x/4)*4096+Math.round(y/4);if(!near.some(o=>o._cells.has(k)))v++}return v/pts.length}
/* 在遮擋物 sp 的 side 邊找露出約 want 的位置；回傳 {x,y,e} 或 null */
function omFind(t,sp,side,sc,want,fl,rot){const O=omOcc(sp);if(!O||!O.ok)return null;O.fl=fl;const pts=omRot(omArt(t),rot,fl),R=22*sc,[lo,hi]=occR();
 const H_=O.y1-O.y0,cx0=(O.x0+O.x1)/2;
 for(const fy of shuffle([.42,.55,.68,.32])){
  const cy=Math.min(O.y0+H_*fy,sp.y-R*.55);if(cy<O.y0+R*.2)continue;
  let a=cx0,b=side>0?O.x1+R*1.3:O.x0-R*1.3;if(omExp(O,pts,sc,b,cy)<want)continue;if(omExp(O,pts,sc,a,cy)>want)continue;
  for(let k=0;k<11;k++){const m=(a+b)/2;if(omExp(O,pts,sc,m,cy)<want)a=m;else b=m}
  const x=(a+b)/2,e=omExp(O,pts,sc,x,cy);if(e>=lo&&e<=hi)return {x,y:cy,e}}
 return null}
/* 2026-12-08i 使用者：草叢長在樹上、竹子上。露一角的遮擋物複本畫在最上層，frontBlocked 只看佔位大小，竹葉、樹冠超出佔位就漏掉。
   改量實際形狀（全部關卡；12-08j 起前面的東西包含外圍裝飾）：前面（腳底更低）的東西如果蓋到遮擋物或物件，就不用這個遮擋物。 */
/* 每個佈景只量一次：它畫得到的格點記在 sp._cells（格距 4），之後只查表，開局不會變慢 */
function omCells(list){const need=list.filter(o=>!o._cells);if(!need.length)return;omPrep(need);
 need.forEach(o=>{const F=omOcc(o),set=new Set();o._cells=set;if(!F||!F.ok)return;const M=omBmp(F.sh);if(M){for(let y=Math.ceil(M.y0/4)*4;y<M.y0+M.h;y+=4)for(let x=Math.ceil(M.x0/4)*4,r=(y-M.y0)*M.w-M.x0;x<M.x0+M.w;x+=4)if(M.B[r+x])set.add(x/4*4096+y/4);return}
  F.sh.forEach(q=>{const one=[q];for(let j=Math.ceil(q.by0/4);j<=q.by1/4;j++)for(let i=Math.ceil(q.bx0/4);i<=q.bx1/4;i++){const k=i*4096+j;if(!set.has(k)&&omInside(one,i*4,j*4))set.add(k)}})})}
function omCovered(sp,c){
 if(!sp._front){const near=sprites.concat(EDGEF).filter(o=>o!==sp&&o.svg&&o.y>sp.y&&o.y-sp.y<330&&Math.abs(o.x-sp.x)<(o.w+sp.w)/2+110&&!/Mist$/.test(o.kind)&&o.h>18); /* 小草、花很矮，被蓋到看不出來，不算 */
  omCells([sp,...near]);let n=0;for(const k of sp._cells)if(near.some(o=>o._cells.has(k))&&++n>=5)break;
  sp._front={near,self:!sp._cells.size||n>=5}}
 if(sp._front.self)return true;let n=0;
 for(let j=Math.ceil((c.y-12)/4);j<=(c.y+12)/4;j++)for(let i=Math.ceil((c.x-12)/4);i<=(c.x+12)/4;i++){const k=i*4096+j;if(sp._front.near.some(o=>o._cells.has(k))&&++n>=3)return true}
 return false}
function placeItems(){
 items=[];
 const usedOcc=new Set(),spotUse=new Map(),occSide=new Map();
 const om=omStart();const FB=new Map(),fbC=s=>{let v=FB.get(s);if(v===undefined){v=frontBlocked(s);FB.set(s,v)}return v};TYPES.forEach(t=>{t._omB=null});
 if(om){/* 一次放好全部要量的東西：每種物件的圖＋每種前 12 個候選遮擋物 */
  omArtPrep(TYPES);const inR0=(s,k)=>{const g=REG[k];return g&&s.x>g.x&&s.x<g.x+g.w&&s.y>g.y&&s.y<g.y+g.h};const all=new Set();
  TYPES.forEach(t=>{if(t.id==='fish')return;const rr=t.r*.84;t._omB=shuffle(sprites.filter(s=>OCCK.has(s.kind)&&s.kind!=='walker'&&s.h>=rr*1.7&&s.w>=rr*1.9&&t.regions.some(k=>inR0(s,k))&&!fbC(s)));
   const per={};t._omB.forEach(s=>{const k=t.regions.findIndex(r=>inR0(s,r));per[k]=(per[k]||0)+1;if(per[k]<=4)all.add(s)})});
  omPrep([...all])}
 for(const t of TYPES){
  const regs=shuffle(t.regions.slice()),hasSpot=!!((SPOTS[scene]||{})[t.id]);
  const NP=t._n!=null?t._n:4,nC=t.id==='fish'||!om?0:Math.min(NP,Math.max(1,Math.round(NP*(OCCX[scene]??OCC_SHARE)-.01)));
  const cIdx=new Set(shuffle([...Array(NP).keys()]).slice(0,nC));let alt=Math.random()<.5?1:0;
  for(let i=0;i<NP;i++){
   let p=null,mode='old',sc=rnd(.72,.87),fl=Math.random()<.5;const flp=fl&&t.id!=='letter'&&!t.nofl;
   if(cIdx.has(i)){const rr=t.r*.84,wr=occR(),want=rnd(wr[2],wr[3]),far=scene>=11||!!OCCR[scene],rot0=far?rnd(-Math.min(t.rot,8),Math.min(t.rot,8)):0;
    const inR=(s,k)=>{const g=REG[k];return g&&s.x>g.x&&s.x<g.x+g.w&&s.y>g.y&&s.y<g.y+g.h};
    const base=t._omB||[];
    const mine=regs[i%regs.length];
    for(const pass of [0,1]){if(p)break;
     let cands=base.filter(s=>pass===0?!occSide.has(s):occSide.get(s)&&occSide.get(s)!=='both');
     cands=cands.filter(s=>!(s._front&&s._front.self)).sort((a,b)=>(inR(b,mine)?1:0)-(inR(a,mine)?1:0)||((b._omw&&b._omw.isConnected?1:0)-(a._omw&&a._omw.isConnected?1:0)));
     for(let ci=0;ci<cands.length&&ci<48;ci++){const sp=cands[ci];if(ci%10===0)omPrep(cands.slice(ci,ci+10));const sides=pass===0?shuffle([-1,1]):[-occSide.get(sp)];
      for(const side of sides){const c=omFind(t,sp,side,sc,want,flp,rot0);if(!c||isWater(c.x,c.y)||nearDecoy(c,46))continue;
       if(edgeHid(c.x,c.y)||omCovered(sp,c)||(far&&omSeen(t,sp,c,sc,flp,rot0)<wr[0]-.02))continue;
       if(items.some(o=>Math.hypot(o.x-c.x,o.y-c.y)<(o.occ===sp?36:60)))continue;
       {const O=sp._om;if(items.some(o=>o.occ!==sp&&o.x>O.x0-18&&o.x<O.x1+18&&o.y>O.y0-18&&o.y<O.y1+18))continue} /* 這個遮擋物的複本畫在前面物件的上面，不能蓋到別的物件 */
       p={x:c.x,y:c.y,occ:sp,rot:far?rot0:null};mode='corner';usedOcc.add(sp);occSide.set(sp,pass===0?side:'both');break}
      if(p)break}}}
   const how=hasSpot&&t.id!=='fish'?(OCCX[scene]!=null?(p||alt++%2===0?'spot':'blend'):Math.random()<.5?'spot':'blend'):'old';
   if(p){}
   else if(how==='spot'){p=spotPos(t,spotUse,[regs[i%regs.length]])||spotPos(t,spotUse,regs);if(p)mode='spot'}
   else if(how==='blend'){p=blendPos(t,usedOcc,[regs[i%regs.length]])||blendPos(t,usedOcc,regs);if(p)mode='blend';else{mode='rand';for(let k=0;k<60&&!p;k++){const c=sampleIn(regs[(i+k)%regs.length],t);if(c&&!items.some(o=>Math.hypot(o.x-c.x,o.y-c.y)<60)&&!nearDecoy(c)&&!onFace(c))p=c}}}
   for(let tries=0;tries<400&&!p;tries++){
    const reg=regs[(i+Math.floor(tries/80))%regs.length],minD=tries<250?75:45;
    const c=sampleIn(reg,t);if(!c)continue;
    if(items.some(o=>Math.hypot(o.x-c.x,o.y-c.y)<minD))continue;
    if(tries<330&&(nearDecoy(c)||onFace(c)))continue;
    p=c;
   }
   if(!p)p=sampleIn(regs[0],t)||{x:500,y:1500};
   items.push({t,x:p.x,y:p.y,float:!!p.float,occ:p.occ||null,r:t.r,rot:p.rot!=null?p.rot:mode==='corner'?rnd(-Math.min(t.rot,8),Math.min(t.rot,8)):rnd(-t.rot,t.rot),sc,fl,found:false,how:mode});
  }
 }
 if(om){om.innerHTML='';OM.sprites=null} /* 量完就清掉，手機上不留一堆看不見的圖形 */
}
/* 2026-12-04 委託模式：同一天同一關物件位置固定（guild.js GHOOK.plan／gone）。場景本來就固定（loadScene 用 mulberry32），只要擺放時用固定種子 */
function gPlace(){fakes=[];let P_=null;try{P_=TYPES._g&&GHOOK.plan?GHOOK.plan(level):null}catch(e){console.error(e)}
 if(!P_){placeItems();return}
 const keep=TYPES,R0=Math.random;TYPES=P_.types;Math.random=mulberry32(P_.seed);
 try{placeItems()}finally{Math.random=R0;TYPES=keep}
 /* 2026-12-08 使用者：切到別的場景再回來，位置會動、甚至跑到明顯的地方。原因：別的關卡檔案在背景載入後會在這一關預留位置（RESERVE 等），
    場景亂數跟著變，固定種子擺出來的位置就不同 → 第一次擺好就記下實際位置（guild.js GHOOK.rec／saveRec），之後照記錄擺。
    遮擋物還在（同種類、位置一樣或附近）就跟著它；遮擋物不見了，那一個改用這次新擺的位置。 */
 let rec=null;try{rec=GHOOK.rec?GHOOK.rec(level):null}catch(e){console.error(e)}
 const r1=v=>Math.round(v*10)/10;
 if(rec){const fresh=items,used=new Set(),out=[];
  const findOcc=o=>{let b=null,bd=1e9;for(const s of sprites){if(s.kind!==o[0])continue;const d=Math.hypot(s.x-o[1],s.y-o[2]);if(d<bd){bd=d;b=s}}return bd<=80?b:null};
  rec.forEach(e=>{const t=P_.types.find(x=>x.id===e.i);if(!t)return;
   let it={t,x:e.x,y:e.y,float:!!e.fl,occ:null,r:t.r,rot:e.r,sc:e.s,fl:!!e.f,found:false,how:e.h,_g:!!e.g};
   if(e.o){const sp=findOcc(e.o);if(sp){it.x=r1(e.x+sp.x-e.o[1]);it.y=r1(e.y+sp.y-e.o[2]);it.occ=sp}
    else{const alt=fresh.find(f=>f.t.id===t.id&&!used.has(f)&&!out.some(o=>Math.hypot(o.x-f.x,o.y-f.y)<50));if(alt){used.add(alt);alt._g=!!e.g;it=alt}else it.how='rand'}}
   out.push(it)});
  P_.types.forEach(t=>{const had=rec.filter(e=>e.i===t.id).length;let more=(t._n||0)-had;if(more<=0)return; /* 今天後來才收下的委託物件、或委託變多不夠用要補的（guild.js 加了個數）：用這次新擺的 */
   for(const f of fresh){if(more<=0)break;if(f.t.id!==t.id||used.has(f)||out.some(o=>Math.hypot(o.x-f.x,o.y-f.y)<50))continue;used.add(f);out.push(f);more--}
   for(const f of fresh){if(more<=0)break;if(f.t.id!==t.id||used.has(f)||out.includes(f))continue;used.add(f);out.push(f);more--}});
  items=out}
 try{GHOOK.saveRec&&GHOOK.saveRec(level,items.map(it=>({i:it.t.id,x:r1(it.x),y:r1(it.y),s:Math.round(it.sc*1000)/1000,r:Math.round(it.rot*10)/10,f:it.fl?1:0,h:it.how,fl:it.float?1:0,o:it.occ?[it.occ.kind,r1(it.occ.x),r1(it.occ.y)]:0,g:it._g?1:0})))}catch(e){console.error(e)}
 items.forEach(it=>{it.x=r1(it.x);it.y=r1(it.y)});
 fakes=items.filter(it=>it.t.fk&&!it._g&&TYPES.some(t=>t.id===it.t.fk)); /* 假貨：今天點過的（_g）不再出現 */
 items=items.filter(it=>{if(it._g)return false;const t=TYPES.find(x=>x.id===it.t.id);if(!t)return false;it.t=t;try{return !(GHOOK.gone&&GHOOK.gone(level,it))}catch(_){return true}});
 TYPES.forEach(t=>{if(!t._none)t._n=items.filter(it=>it.t.id===t.id).length})}
const itemsL=$('#itemsL'),marks=$('#marks'),fx=$('#fx');
/* ---- 小故事：每關一位頭上有「？」的角色，幫他找到東西就送幸運草 ---- */
const qBubble=(x,y,t)=>`<g class="sq" transform="translate(${x},${y})"><path d="M-11,-10 h22 q4,0 4,4 v9 q0,4 -4,4 h-9 l-5,5 v-5 h-8 q-4,0 -4,-4 v-9 q0,-4 4,-4z" fill="#fff7d6" stroke-width="1.6"/><text x="0" y="1.5" text-anchor="middle" font-size="12" font-weight="800" fill="${t==='♥'?'#d8413a':OL}" stroke="none" font-family="PingFang TC,Noto Sans TC,sans-serif">${t}</text></g>`;

/* 想念泡泡（2026-11-11 使用者選 B）：頭上的雲朵泡泡裡畫出他想要的東西，取代原本的「？」對話框。
   qThink(圖, 寬, 高, y)：y 是泡泡底部小圓點的位置（相對角色腳底）。秘境、望遠鏡少年也用它。 */
const QHEART=`<path d="M0,6 C-9,0 -8,-7 -3.6,-7 C-1.6,-7 0,-5.4 0,-4 C0,-5.4 1.6,-7 3.6,-7 C8,-7 9,0 0,6Z" fill="#e8574a" stroke-width="1.4"/>`;
const qThink=(art,w,h,y=-80)=>{const k=24/Math.max(w||26,h||26);return `<g class="sq"><g class="qbob"><path d="M-17,${y-14} q-6,-10 4,-14 q2,-9 12,-7 q6,-7 14,-1 q10,-2 11,8 q8,4 2,12 q2,9 -9,8 q-6,6 -14,1 q-9,4 -13,-2 q-9,0 -7,-5z" fill="#fffdf4" stroke-width="1.6"/><circle cx="-4" cy="${y+3}" r="2.6" fill="#fffdf4" stroke-width="1.2"/><circle cx="-1" cy="${y+9}" r="1.6" fill="#fffdf4" stroke-width="1"/><g transform="translate(2,${f(y-13+(h||26)*k/2)}) scale(${f(k)})">${art}</g></g></g>`};
/* 驚嘆號徽章（2026-11-11 使用者看 A～F 選 C）：金色圓徽章＋白色「！」，下方小尖角。
   使用者說泡泡裡畫出要找的動物會讓難度下降，所以故事角色全程只顯示驚嘆號，完成後才變成愛心泡泡。
   qMark(y)：y 是尖角的位置（相對角色腳底），和 qThink 的 y 一樣。 */
const QGLYPH={'!':`<path d="M-3,-11 Q0,-13 3,-11 L1.6,2 Q0,3.2 -1.6,2Z" fill="#fffdf4" stroke-width="1.5"/><circle cy="7" r="2.6" fill="#fffdf4" stroke-width="1.4"/>`,
 '?':`<path d="M-5,-5 Q-5,-11 0,-11 Q5.5,-11 5.5,-6 Q5.5,-2.4 1.4,-.6 Q0,0 0,3" fill="none" stroke-width="6.4" stroke-linecap="round"/><path d="M-5,-5 Q-5,-11 0,-11 Q5.5,-11 5.5,-6 Q5.5,-2.4 1.4,-.6 Q0,0 0,3" fill="none" stroke="#fffdf4" stroke-width="3.4" stroke-linecap="round"/><circle cy="7.6" r="2.6" fill="#fffdf4" stroke-width="1.4"/>`};
/* qMark(y, ch)：ch 是 '!'（故事角色，預設）或 '?'（第 5 關望遠鏡小孩等「有事想問」的角色，2026-11-11 使用者要求同樣式） */
const qMark=(y=-80,ch='!')=>`<g class="sq"><g class="qbob"><circle cy="${y-12}" r="12.5" fill="#f5c842" stroke-width="1.8"/><circle cy="${y-12}" r="9.6" fill="none" stroke="#fff3b0" stroke-width="1.2"/><g transform="translate(0,${y-12}) scale(.9)">${QGLYPH[ch]||QGLYPH['!']}</g><path d="M-3,${y+1} L0,${y+6} L3,${y+1}" fill="#f5c842" stroke-width="1.4"/></g></g>`;
/* 故事角色頭上：還沒完成時是驚嘆號徽章（不畫出要找的東西），完成後是愛心泡泡 */
/* 2026-11-21 使用者：完成後的愛心跑出雲朵外面 → 愛心移到雲朵正中間（雲朵中心約在 (4, y-21.5)） */
const storyThink=S=>{if(!S)return '';if(story&&story.done)return qThink(`<g transform="translate(1.3,-13.7)">${QHEART}</g>`,16,16);return qMark()};
const bow=(x,y,c)=>`<path d="M${x},${y} l-5,-3 v6Z M${x},${y} l5,-3 v6Z" fill="${c}" stroke-width="1.1"/><circle cx="${x}" cy="${y}" r="1.6" fill="${c}" stroke-width="1"/>`;
const STORIES={};/* 連環小故事：各關檔案自己設 STORIES[關卡] */
/* 小故事找人的線索（2027-01-02 使用者定，長期規則）：頭上不加記號、畫面不帶過去，讓玩家自己找；只說對方的長相特徵或周圍環境，方位只在周圍不好形容時偶爾用。
   [找目標, 找幫手]，會接在第 1、2 句台詞後面（換掉原本句尾的括號）；0＝原本的台詞已經有線索。新關卡直接寫在 STORIES[n].clue=[…]，不用加進這張表。 */
const SCLUE={10:[0,"維修員手上拿著一支大扳手，就在吊椅的纜線旁邊。"],
16:[0,"修船潛水員戴著圓圓的潛水頭盔，手上拿著一支大扳手。"],
17:[0,"麵包師傅戴著高高的白廚師帽，抱著一籃麵包。"],
43:[0,"棉花雲市集裡，有一間毛茸茸的雲朵屋。剪羊毛師傅就在屋子前面，手上拿著剪刀。"],
44:[0,"雨滴裝瓶線那邊，有一位師傅額頭戴著護目鏡、手上拿著漏斗，旁邊放著一排玻璃瓶。"],
45:["書頁飛去的那座小雲島，兩頭都接著用書本鋪成的橋。","有一位什麼書都修得好的師傅，留著白鬍子，就在高高的大書架下面。"],
46:["最後報名的那一位頭上綁著頭帶，抱著小鼓，在風車旁邊練習。",0],
47:["曬漁網的木架旁邊，有一朵粉紅色的小雲，頭上頂著網子，一直不敢過來。","燈塔腳下有一位看守人，白頭髮、戴眼鏡，手上拿著一把大鑰匙。"],
48:["爺爺戴著橡實帽、拄著拐杖，剛剛走下木頭拱橋。","爺爺走得好快！水邊的驛站有一位蝸牛車夫，戴著葉子帽，坐在大蝸牛的背上。"],
49:["老闆戴著黃色的花朵帽，手上拿著花蜜，後面就是擺滿蜜罐的攤子。","噴泉管理員戴著眼鏡，帽子上有一顆水滴，旁邊是一棟粉紅色的花朵屋。"],
50:["老木匠戴著橡實帽，手上拿著木槌，旁邊有一張工作桌。","廣場的甜點鋪奶奶記性最好。她一頭白髮，端著一盤點心。"],
51:["發光鹿全身亮亮的，頭上有好大的角，就站在圓圓的大樹旁邊。","貓頭鷹長老會唱歌。他戴著睡帽，站在兔子石像旁邊。"],
52:["伙房有一排大灶，過了橋就看得到。大廚頭上包著白布巾，手上拿著鏟子。","長滿蘆葦的岸邊有一位姑娘，戴著斗笠、抱著一把蘆葦，旁邊站著稻草人。她點子很多。"],
53:["綁繩師傅在中間那艘最大的船上，留著白鬍子，手上拿著一捲繩子。","有個書僮頭上綁著兩個小髮包，手上提著一盞燈，站在滿是稻草人的船上。"],
54:["藍旗手包著藍頭巾、拿著小藍旗，站在一面紫色的大旗子旁邊。","老爺爺留著白鬍子，站在靠江的高崖上，手上拿著一條飄呀飄的布條。"],
55:["修車師傅留著橘色的大鬍子，額頭戴著護目鏡，就在綠色屋頂的修理廠門口。","問問食堂大廚？她戴著高高的白廚師帽，綁著兩條橘色的辮子。"],
56:["冠軍爺爺戴著紅帽子，胸前掛著一面獎牌，就在大骨架旁邊。","畫圖的姊姊戴著紫色的扁帽，手上拿著畫紙，就在大頭骨的鼻子前面。"],
57:["牠的小屋有紅色的屋頂，裡面傳出呼呼的打呼聲。","牠把棉被拉得更高了。鐘錶匠街有一面掛滿時鐘的牆，做鬧鐘的大姊包著紅頭巾，就在牆前面。"],
58:[0,"小龍感冒，沒有聲音了。照顧小龍的奶奶白頭髮、戴眼鏡，就坐在紅地毯邊邊，她好像看得懂。"],
59:[0,"不好！快去練武場找老教頭。他留著長長的白鬍子，拿著一根竹棍。"],
60:["沙僧留著紅鬍子。捲簾殿很好認，門口掛著一串一串的彩色珠子。","有一位木工老仙翁，光頭、白鬍子，手上拿著小輪子，也許他會修捲軸。"],
61:["鐵扇公主頭上戴著葉子做的冠，手上拿著綠扇子，就站在洞口。","冰品攤老闆戴著斗笠，手上抱著一個涼涼的東西，還會飄雪花。"],
62:["河邊曬布的架子後面，好像有人露出一條藍色的彩帶。","有一位梳毛大姊，包著綠色的點點頭巾，正在照顧白馬。她最會哄人了。"],
63:["管書的小和尚戴著眼鏡、抱著書，就在擺滿經書的書架前面。","齋堂前面有一位老和尚，白眉毛、白鬍子，手上拿著一盞燈。他說不定知道下半句。"],
64:["石匠師傅留著大鬍子、包著藍頭巾，手上拿著木槌，就在蓋到一半的城牆前面。","煮大鍋飯的大嬸包著白頭巾、拿著大湯勺，旁邊有一口冒煙的大鍋。"],
65:["面具師傅戴著圓眼鏡，頭髮上插著縫衣針，手上拿著一副白面具。","大提琴手的帽子上插滿了羽毛，就坐在大鋼琴旁邊。"],
66:["瞭望員包著黃頭巾。他好像躲在沙灘上，鑽進一個木桶裡。","有一位補帆的奶奶，什麼高的地方都爬過。她白頭髮、戴眼鏡，旁邊鋪著一片白帆布。"],
67:["補鼓師傅留著灰鬍子，手上拿著一張鼓皮，旁邊有一面長著大眼睛的紅鼓。","編繩奶奶頭上戴著花，手上拉著一條好長的繩子，旁邊有一台織布架。"],
68:["爺爺戴著帽子、拄著拐杖，皺著眉頭，站在一張紅椅子旁邊。","芝麻糖奶奶天天都在笑。她頭髮上綁著紅色的帶子，端著一盤芝麻糖，就在條紋攤位中間。"],
69:["糖果攤老闆戴著暗紅色的圓帽、留著鬍子，旁邊疊著好多木箱。","甘蔗伯那裡說不定有。他戴著尖尖的斗笠，背上背著一大捆甘蔗。"],
70:["柴堆疊得像一座小山，旁邊好像躲著一團紅紅的東西。","小孫女最會想辦法。她綁著兩個小髮包，就站在紅磚屋旁邊。"],
71:["燈謎長廊前面有一位老先生，白鬍子、戴眼鏡，手上拿著扇子。他也許猜得到。","搖元宵的阿姨也許知道。她戴著紅色的點點帽、端著湯圓，旁邊有一個大竹篩。"],
72:["賣冰的老闆留著鬍子，手上端著一碗冰，就在屋頂像貝殼的粉紅色冰店前面。","有個小妹妹戴著黃帽子，坐在小船上幫海龜刷臉。她說不定看到了。"],
73:["茶屋奶奶一頭白髮，別著一朵紅花，手上端著茶壺。","看瞭望塔的小哥戴著紅帽子、拿著望遠鏡，就在茶屋旁邊。他也許看得懂。"],
74:["爺爺戴著草帽、留著長長的白鬍子，身邊圍著一圈一圈的竹籬笆。","有個小弟弟戴著潛水鏡、提著籃子，在亮亮的潮池旁邊撈東西。他也許有好辦法。"],
75:["老闆一頭白髮、戴著眼鏡，手上抱著一個鐘。","點燈的爺爺最晚睡。他戴著綠帽子、留著白鬍子，扛著一根長長的點燈桿。"],
76:["睡帽先生留著鬍子，戴著藍色的星星睡帽，站在一排臥鋪前面。","餐車廚師最會看東西的方向。他戴著高高的廚師帽，旁邊就是吃飯的座位。"],
77:["爺爺戴著眼鏡、拄著拐杖，就在壁爐和老鐘前面。","打掃阿姨每個角落都擦過。她拿著雞毛撢子，就在長長的紅地毯旁邊。"],
78:["那位客人戴著眼鏡，頭髮翹翹的，手上一直舉著號碼牌。","寄物間姊姊最會指路。她戴著紅色的小帽子，後面掛著一整排外套。"],
79:["那位鄰居紅紅的、方方的，一直站在山坡上，從來沒有動過。","搬家公司工頭什麼都搬過。他紅紅的臉、頭上一支角，就在疊得高高的棉被中間。"],
80:["有人頭上亮亮的，圍著紅圍巾，一個人站在大石頭旁邊。","提燈婆婆什麼妖怪都認得。她包著紫色的點點頭巾，提著小燈籠，就在帳篷旁邊。"],
81:["上課鐘掛在木頭校舍的屋頂上，旁邊插著一面小紅旗。","狸貓小弟最會學聲音。他頭上頂著一片葉子，就在菜園旁邊。"],
82:["撿石爺爺包著紅頭巾、留著白鬍子，在黑黑的沙灘上。","編葉子的姊姊也許有辦法。她頭上別著一朵白花，手上拿著大葉子。"],
83:["守瓜大叔綁著白色的頭帶、拿著木棍，就站在瓜田裡。","挖木瓜的小弟也許有好東西。他頭髮刺刺的，拿著一支比臉還大的木湯匙。"],
84:["火山的臉在冒岩漿的大岩壁上，有兩道綠綠的眉毛。","有個小鼓手，頭上插著彩色的羽毛、抱著小鼓，站在一根一根的石柱旁邊。"],
85:["那張紙鋪在藍白格子的桌布上，比房子還大。","大茶壺的蓋子上有一位瞭望員。站得那麼高，也許看得懂。"],
86:["雪橇隊長戴著草莓帽子，就站在高高的雪山上。","磨冰大叔從小就認識他們兩個。他戴著藍色的瓶蓋帽、拿著刷子，在彩色的溜冰場上。"],
87:["火柴盒公寓有一位老奶奶，戴著眼鏡，頭髮上插著一根火柴棒。","有一隻好大好大的舊布熊，打著紅領結，肚子上縫著補丁。也許舊布熊記得。"],
88:["舊布熊好大好大，打著紅領結，坐在疊起來的書上面。","失物店老闆有話要說。他戴著高高的線軸帽，手上端著一杯熱茶。"],
89:["聽說寄居蟹現在住在一個粉紅色的尖海螺裡，旁邊有一面紅色大鼓。","貝殼屋老闆娘也許有大一點的。她手上抱著一個粉紅色的海螺，就站在扇貝屋旁邊。"],
90:["有人看到一隻螃蟹，身上披著紅紅亮亮的衣服，在市集裡走來走去。","布莊老師傅最會做衣服。他戴著藍帽子、留著白鬍子，拿著一把好大的剪刀。"],
91:["麵攤老闆頭上有一盞小燈，眼睛圓圓的，圍著白圍裙，就在麵攤前面。","小烏賊粉紅粉紅的，手上拿著一張紙，也許有好辦法。"],
92:["螃蟹爺爺留著白鬍子，手上舉著一張紅凳子。","錘頭鯊木匠最會想辦法。他圍著橘色的圍裙，手上拿著鋸子，旁邊堆著好多禮物。"],
93:["磨墨爺爺留著白鬍子，肩膀上扛著一枝好大的毛筆。","瀑布那邊有個小童，梳著兩個小髮包，肩膀上挑著兩桶水。"],
94:["琴師背著長長的琴囊，好像躲在一棵大松樹後面。","小畫童也許知道原因。他抱著一枝比自己還高的毛筆，就在石拱橋附近。"],
95:["師傅留著長長的白鬍子，頭上插著一枝毛筆，手上端著調色碟。","江邊有一位釣魚老翁，戴著斗笠、拿著釣竿。他最會留人聊天。"],
101:[0,"游泳選手在白沙灘上，抱著一塊蘆葦做的浮板。"],
201:["鸚鵡一害怕，就會鑽進有洞洞、一格一格的東西裡。","船艙裡有一位水手抱著手風琴，正在拉歌。"],
202:["小火精靈最怕冷，應該躲在還有一點溫溫的灰裡面。","有一位老幫廚守著大風箱，吹起來呼呼響。"]};
/* 目標的名字：台詞開頭「名字：」抓得到就不用寫；抓不到的寫這裡，或 STORIES[n].tname */
const SNAME={"1": "小白貓","2": "小豬","3": "小猴子","4": "橘貓","5": "小海豹","6": "小柴犬","7": "小水獺","8": "小狸貓","9": "小刺蝟","10": "小松鼠","11": "小駱駝","12": "小跳鼠","13": "小貓","14": "小鹿","17": "信鴿","18": "小白兔","19": "逗點","20": "小白鼠","39": "面紗","85": "大字條","101": "小雛鳥","102": "小狗","103": "咕咕"};
const stName=s=>{const m=/^([^：「」（）\n]{1,14})：/.exec(s||'');return m?m[1]:''};
const stTarget=(S,n)=>(S&&S.tname)||SNAME[n]||stName(S&&S.need)||'對方',stHelper=S=>stName(S&&S.got)||'幫手';
const stClue=(S,n,i,text)=>{const c=((S&&S.clue)||SCLUE[n]||[])[i];if(!c)return text;const b=String(text).replace(/\s*（[^（）]*）\s*$/,'');return (b&&!/：$/.test(b)?b:text)+`（${c}）`};
const stAsk=(S,n)=>stClue(S,n,0,S.ask),stNeed=(S,n)=>stClue(S,n,1,S.need);
const SEQ=['giver','target','helper','target','giver'];
let story=null,storySp={giver:null,target:null,helper:null};
function placeStory(sc){storySp={giver:null,target:null,helper:null};const S=STORIES[sc];if(!S)return;
 const regs=(SCREG[sc]||[]).filter(k=>REG[k]&&!/^(sky|sky2|fishstall|water|harbor|pond)/.test(k));if(!regs.length)return;
 const c=SCENES[sc].c,pt=(ok)=>{for(let t=0;t<1500;t++){const g=REG[pk(regs)],x=sr(g.x,g.x+g.w),y=sr(g.y,g.y+g.h);if(!ok(x,y))continue;if(canPlace(x,y,40,64,false,.7))return[x,y]}return null};
 const a=pt((x,y)=>Math.hypot(x-c[0],y-c[1])<700);if(!a)return;
 const b=pt((x,y)=>Math.hypot(x-c[0],y-c[1])>600&&Math.hypot(x-a[0],y-a[1])>500);if(!b)return;
 const h=pt((x,y)=>Math.hypot(x-a[0],y-a[1])>450&&Math.hypot(x-b[0],y-b[1])>450)||pt(()=>true);
 storySp.giver=add(a[0],a[1],30,62,'storyGiver',S.giver()+storyThink(S),{sh:.7});
 storySp.target=add(b[0],b[1],S.tw,S.th,'storyTarget',S.target(),{sh:.7,fl:r()<.5});
 if(h)storySp.helper=add(h[0],h[1],S.hw,S.hh,'storyHelper',S.helper(),{sh:.7,fl:r()<.5})}
function storyBubble(){const sp=storySp.giver;if(!sp)return;const el=document.querySelector(`#bg [data-n="${sp.n}"] .sq`);if(el)el.outerHTML=storyThink(STORIES[scene])}
function onSpriteTap(sp){const S=STORIES[scene];
 const role=sp===storySp.giver?'giver':sp===storySp.target?'target':sp===storySp.helper?'helper':null;
 if(S&&story&&role){
  if(story.busy)return true;
  if(story.done){toast(role==='giver'?`${S.who}：謝謝你幫忙！`:role==='target'&&(scene===39||scene===85)?`${stTarget(S,scene)}已經沒事了～`:`${role==='target'?stTarget(S,scene):stHelper(S)}現在很開心～`,1600,false,{face:sp.svg});return true}
  const want=SEQ[story.step];
  if(role===want){const msg=[stAsk(S,scene),stNeed(S,scene),S.got,S.ok][story.step];story.step++;
   if(story.step>=SEQ.length){finishStory();return true}
   toastStay(msg,{face:sp.svg});storyBubble();if(story.step===3)sfx.found();if(story.step===4&&S.reunion)reunion(S);return true}
  // 順序不對：給提示，不扣分。同一個人可以再問一次，會把線索重講一遍
  const T_=stTarget(S,scene),H_=stHelper(S);
  const hint=role==='giver'?(story.step<=1?stAsk(S,scene):story.step===2?`${S.who}：還沒好嗎？再去看看${T_}怎麼了。`:`${S.who}：有幫手了？快回去找${T_}吧！`)
   :role==='target'?(story.step===0?`（好像有人正在找${T_}⋯）`:story.step===2?stNeed(S,scene):S.reunion?`（${T_}已經到${S.who}身邊了，去跟${S.who}說說話吧！）`:`（${T_}準備好了，快去告訴${S.who}吧！）`)
   :(story.step<2?'（看起來正在忙⋯也許之後會需要幫忙）':story.step===3?`${H_}：都交給你囉，快回去找${T_}吧！`:`${H_}：已經幫過你囉！`);
  toastStay(hint,hint[0]==='（'?null:{face:sp.svg});if(story.step===0&&role==='giver')story.step=1;return true}
 for(const c of [clovers.story,clovers.bonus]){if(c&&!c.revealed&&!c.found&&sp===c.host){if(c.kind==='story'&&!(story&&story.done))return false;revealClover(c);return true}}
 if(sp.say){toast(sp.say,1800,false,{talk:1});talkTick();return true} /* 看板不寫字，點了才跳出名稱（2026-11-11） */
 return false}
/* ---- 小故事團聚（2026-11-24，使用者選 A＋D；先在極光山頂試）：STORIES[n].reunion={fly?:true,prints?:'paw'|'shoe',dur?:秒,card?:()=>SVG,say?:'…'}
   第 4 步（點目標第二次）之後：目標從原地沿路走／飛回提問的人身邊（畫面跟著，走路會留腳印）→ 到了冒愛心 → 跳出「團聚小卡」特寫（約 2.6 秒，可點掉）
   → 目標留在提問的人旁邊，再點提問的人說謝謝（第 5 步）。沒設 reunion 的關卡維持原樣。 */
function reunion(S){const R=S.reunion||{},g=storySp.giver,tg=storySp.target;if(!g||!tg)return;
 story.busy=true;const my=story;
 /* 2027-01-02 reunion.call：目標走過去之前，提問的人先喊一句（例：師傅！可以過來看了！）。等玩家看完上一句才喊，喊完才走 */
 if(R.call&&!R._c){R._c=1;const w8=fn=>{const iv=setInterval(()=>{if(story!==my){clearInterval(iv);R._c=0;return}if(!toastS){clearInterval(iv);fn()}},120)};w8(()=>{toastStay(R.call,{face:g.svg});w8(()=>{reunion(S);R._c=0})});return}
 const el=document.querySelector(`#bg [data-n="${tg.n}"]`);
 if(el&&!tg._home)tg._home={x:tg.x,y:tg.y,tr:el.getAttribute('transform'),w:tg.w,html:el.innerHTML,dx:el.dataset.x,dy:el.dataset.y,next:el.nextSibling,par:el.parentNode};
 const side=tg.x<g.x?-1:1,ex=g.x+side*(R.gap||34),ey=g.y+4,sx=tg.x,sy=tg.y,PT=[[sx,sy],...(R.path||[]),[ex,ey]],SG=PT.slice(1).map((q,i)=>Math.hypot(q[0]-PT[i][0],q[1]-PT[i][1])),D=SG.reduce((a,b)=>a+b,0),
  /* 12-26c reunion.path：中途要經過的點（例：先走到樓梯口再上樓），沒設就直直走 */
  posAt=e=>{let d=D*e,i=0;while(i<SG.length-1&&d>SG[i])d-=SG[i++];const u=SG[i]?Math.min(1,d/SG[i]):1,a=PT[i],b=PT[i+1];return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.abs(b[0]-a[0])<30?(ex<sx?-1:1):Math.sign(b[0]-a[0])]};
 const dur=(R.dur||Math.max(2.6,Math.min(6,D/260))*(R.fly?1.25:1))*1000; /* 11-24：飛行速度調降為 80%（使用者） */
 const art=R.after||S.target,w=svgEl('g',{},fx);w.innerHTML=art();if(el)el.style.visibility='hidden';
 const prints=svgEl('g',{opacity:.7},fx);let lastP=0;
 const t0=performance.now()+700;let lastCam=0;
 setTimeout(()=>{try{tweenTo(Math.max(view.s,base*1.15),sx,sy-30,600)}catch(_){}},0);
 const step=t=>{if(story!==my){w.remove();prints.remove();return} /* 中途按「重新開始」：停下來（位置由 reunionReset 還原） */
  const k=Math.max(0,Math.min(1,(t-t0)/dur)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  let [x,y,dr]=posAt(e);
  if(R.fly)y-=Math.sin(Math.PI*k)*Math.min(160,40+D*.15);else y-=Math.abs(Math.sin(k*D/14))*3;
  const fl=dr<0;w.setAttribute('transform',`translate(${f(x)},${f(y)})${fl&&!R.fly?' scale(-1,1)':''}`);
  if(!R.fly&&k>0&&k<1&&t-lastP>220){lastP=t;const [px,py]=posAt(e);
   prints.insertAdjacentHTML('beforeend',R.prints==='shoe'?`<ellipse cx="${f(px)}" cy="${f(py+2)}" rx="3" ry="5" fill="#8a96b0" opacity=".6" stroke="none"/>`:
    `<g transform="translate(${f(px)},${f(py+2)})" fill="#8a96b0" opacity=".6" stroke="none"><ellipse rx="2.6" ry="2"/><circle cx="-2.2" cy="-3" r="1"/><circle cx="2.2" cy="-3" r="1"/></g>`)}
  if(t-lastCam>650&&k<1){lastCam=t;const kk=Math.min(1,k+.18),ee=kk<.5?2*kk*kk:1-Math.pow(-2*kk+2,2)/2;try{const q=posAt(ee);tweenTo(view.s,q[0],q[1]-40,700)}catch(_){}}
  if(k<1){requestAnimationFrame(step);return}
  /* 到了：把目標搬到提問的人旁邊（照 y 重新排前後）
     2026-12-22 使用者回報（第 42 關）：① data-n 是 add 的順序、不是排序後的位置，要用 sp.n 對回 sprite，不然會被排到房子後面、頭被蓋住
     ② 點擊框改成一個人的寬度（原本連旁邊的舊燈堆一起算，會蓋住提問的人） ③ 走路回來的面向提問的人（after 的圖一律畫成面向右邊） ④ 原本在高處（第 24 關屋脊）的位移拿掉，站回地面 ⑤ reunion.gap＝兩人距離（預設 34，拿大東西的設大一點） */
  tg.x=ex;tg.y=ey;tg.w=Math.min(tg.w,40);
  if(el){el.setAttribute('transform',R.fly?`translate(${f(ex)},${f(ey)}) `+((/scale\([^)]*\)/.exec(el.getAttribute('transform')||'')||[])[0]||''):`translate(${f(ex)},${f(ey)})${side>0?' scale(-1,1)':''}`);
   if(el.dataset.x){el.dataset.x=f(ex);el.dataset.y=f(ey)}
   const par=el.parentNode,YN=new Map(sprites.map(q=>[String(q.n),q.y])),sib=[...par.children].find(c=>c!==el&&c.dataset&&YN.get(c.dataset.n)>ey);if(sib)par.insertBefore(el,sib);else par.appendChild(el);
   if(R.after)el.innerHTML=R.after();el.style.visibility=''}
  w.remove();setTimeout(()=>prints.remove(),2500);
  for(let i=0;i<3;i++)setTimeout(()=>floatText(g.x+(i-1)*18,g.y-70-i*6,'💗'),i*180);
  try{[784,988,1175,1568].forEach((q,i)=>tone(q,.18,'triangle',.12,i*.09))}catch(_){}
  setTimeout(()=>{if(story===my)reunionCard(S,()=>{if(story!==my)return;story.busy=false;toastStay(R.say||`${S.who}：（張開雙手）你回來了！⋯⋯快過來讓我說聲謝謝！`,{face:storySp.giver&&storySp.giver.svg})})},700)};
 requestAnimationFrame(step)}
/* 重新開始時：團聚搬走的目標回到原本的位置和樣子（使用者 11-24 回報） */
function reunionReset(){const ov=document.getElementById('reuOv');if(ov)ov.remove();const tg=storySp&&storySp.target,h=tg&&tg._home;if(!h)return;if(h.w)tg.w=h.w;
 const el=document.querySelector(`#bg [data-n="${tg.n}"]`);tg.x=h.x;tg.y=h.y;
 if(el){el.setAttribute('transform',h.tr);el.innerHTML=h.html;if(h.dx!=null){el.dataset.x=h.dx;el.dataset.y=h.dy}el.style.visibility='';
  try{if(h.next&&h.next.parentNode===h.par)h.par.insertBefore(el,h.next);else h.par.appendChild(el)}catch(_){}}
 delete tg._home}
function reunionCard(S,done){let ov=document.getElementById('reuOv');if(ov)ov.remove();
 if(!document.getElementById('reuCss')){const st=document.createElement('style');st.id='reuCss';st.textContent=`#reuOv{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(24,28,46,.55);animation:reuF .3s ease-out}#reuOv .rc{background:#fff8e8;border:3px solid #2b2420;border-radius:18px;padding:10px;box-shadow:0 8px 0 rgba(0,0,0,.18);animation:reuP .45s cubic-bezier(.3,1.6,.5,1)}#reuOv .ht{animation:reuH 1.2s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes reuF{from{opacity:0}}@keyframes reuP{from{transform:scale(.4);opacity:0}}@keyframes reuH{from{transform:translateY(0)}to{transform:translateY(-6px)}}`;document.head.appendChild(st)}
 const art=S.reunion&&S.reunion.card?S.reunion.card():`<g transform="translate(108,196) scale(2.6)">${S.giver()}</g><g transform="translate(172,198) scale(${S.reunion&&S.reunion.after&&!S.reunion.fly?'-2.4,2.4':'2.4'})">${(S.reunion&&S.reunion.after||S.target)()}</g>`;
 ov=document.createElement('div');ov.id='reuOv';
 ov.innerHTML=`<div class="rc"><svg viewBox="0 0 280 230" width="280" height="230"><circle cx="140" cy="130" r="96" fill="#ffe7a8"/><circle cx="140" cy="130" r="70" fill="#fff2c8"/><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${art}<g class="ht"><g transform="translate(140,30) scale(2.6)">${heart(0,0)}</g><g transform="translate(106,44) scale(1.8)">${heart(0,0)}</g><g transform="translate(176,40) scale(2)">${heart(0,0)}</g></g></g></svg></div>`;
 document.body.appendChild(ov);let closed=false;const close=()=>{if(closed)return;closed=true;ov.remove();done&&done()};
 ov.addEventListener('pointerdown',close);setTimeout(close,2800)}
function finishStory(){if(!story||story.done)return;story.done=true;story.step=SEQ.length;const S=STORIES[scene];storyBubble();colStory(level);sfx.typeDone();
 const c=clovers.story,g=storySp.giver;if(g){burst(g.x,g.y-40);floatText(g.x,g.y-70,'📖 故事完成！')}
 if(c&&!c.found){addSpark(c,'fast');toastStay(`📖 ${S.title}：完成！\n${S.who}：謝謝你！我剛剛看到 🍀 幸運草藏在${dirFrom(g||{x:c.x,y:c.y},c)}的${HOSTN[c.host.kind]||'東西'}後面，去點點看！`,{face:storySp.giver&&storySp.giver.svg})}
 else if(!c){st.clover=true;colClover(level);toast(`📖 故事完成：${S.title}！送你一株幸運草 🍀`,3200)}
 else toast(`📖 故事完成：${S.title}！`,3200)}
function dirFrom(a,b){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<160)return '這附近';
 const ang=Math.atan2(dy,dx)*180/Math.PI,dirs=['右邊','右下方','下面','左下方','左邊','左上方','上面','右上方'];const k=Math.round(((ang+360)%360)/45)%8;
 return dirs[k]+(d>900?'很遠處':d>450?'':'不遠處')}
/* ---- 幸運草（每關一株，不在清單裡；找到可拿第三顆星） ---- */
const CLOVER=`<g transform="scale(.85)"><path d="M0,2 Q2,10 -2,16" fill="none" stroke="#4f7a3a" stroke-width="2"/>`+[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0,0 C-7,-3 -9,-12 -3,-13 C-1,-13 0,-11 0,-10 C0,-11 1,-13 3,-13 C9,-12 7,-3 0,0Z" fill="#6fae4a"/></g>`).join('')+`<circle r="2" fill="#f5c842" stroke-width="1"/></g>`;
let clovers={story:null,bonus:null};
const HOSTK=new Set(['bush','round','pine','pineS','barrel','crate','crateStack','hay','rock','rockS','woodpile','tubStack','fern','rubble','snowMound','fruitTree','pillarB','stele','suitcase','well','pot']);
const HOSTN={bush:'草叢',round:'大樹',pine:'松樹',pineS:'小松樹',barrel:'木桶',crate:'箱子',crateStack:'一疊箱子',hay:'乾草堆',rock:'大石頭',rockS:'小石頭',woodpile:'柴堆',tubStack:'一疊木盆',fern:'蕨類',rubble:'碎石堆',snowMound:'雪堆',fruitTree:'果樹',pillarB:'斷掉的石柱',stele:'刻字石碑',suitcase:'皮箱',well:'水井',pot:'花盆'};
/* 每關兩株：story＝完成小故事後才點得出來（第三顆星）；bonus＝自己找的隱藏幸運草（隱藏第四顆星） */
function placeClover(){clovers={story:null,bonus:null};const SC=SCENES[scene],used=new Set(items.concat(fakes).map(it=>it.occ).filter(Boolean));
 const hosts=sprites.filter(sp=>HOSTK.has(sp.kind)&&!used.has(sp)&&sp.x>SC.x0+60&&sp.x<SC.x1-60&&sp.y>420&&sp.y<(SC.y1||H)-60);
 const pick=(kind,ok)=>{for(let t=0;t<80&&hosts.length;t++){const h=hosts[Math.floor(Math.random()*hosts.length)];if(used.has(h)||!ok(h))continue;const side=Math.random()<.5?-1:1,x=h.x+side*h.w*.45,y=h.y-Math.min(h.h*.3,14);
  if(isWater(x,y)||items.concat(fakes).some(o=>Math.hypot(o.x-x,o.y-y)<50))continue;used.add(h);return {kind,x,y,host:h,found:false,revealed:false,rot:rnd(-30,30)}}return null};
 const g=storySp.giver;
 if(STORIES[scene]&&g)clovers.story=pick('story',h=>Math.hypot(h.x-g.x,h.y-g.y)>350)||pick('story',()=>true);
 const cs=clovers.story;clovers.bonus=pick('bonus',h=>!cs||Math.hypot(h.x-cs.x,h.y-cs.y)>450)||pick('bonus',()=>true)}
function addSpark(c,cls){const h=c.host;const old=document.getElementById('cloverSpark-'+c.kind);if(old)old.remove();
 itemsL.insertAdjacentHTML('beforeend',`<g id="cloverSpark-${c.kind}" transform="translate(${f(h.x+sr(-h.w*.25,h.w*.25))},${f(h.y-h.h*.7)})"><path class="spark ${cls}" style="animation-delay:-${f(Math.random()*5)}s" d="M0,-7 L1.6,-1.6 L7,0 L1.6,1.6 L0,7 L-1.6,1.6 L-7,0 L-1.6,-1.6Z" fill="#fff6b0" stroke="#e0b44a" stroke-width="1"/></g>`)}
function revealClover(c){c.revealed=true;const el=document.getElementById('cloverEl-'+c.kind);if(el){el.style.display='';el.classList.add('cpop')}const sp=document.getElementById('cloverSpark-'+c.kind);if(sp)sp.remove();
 burst(c.x,c.y);toast(c.kind==='bonus'?'咦？這裡竟然也藏著一株！':'找到了！幸運草跳出來了！',1800);sfx.found()}
function foundClover(c){c.found=true;if(c.kind==='story'){st.clover=true;colClover(level)}else{st.bonus=true;colBonus(level)}
 const spk=document.getElementById('cloverSpark-'+c.kind);if(spk)spk.remove();const el=document.getElementById('cloverEl-'+c.kind);if(el){el.classList.add('got');setTimeout(()=>el.style.display='none',600)}
 burst(c.x,c.y);floatText(c.x,c.y-20,c.kind==='bonus'?'隱藏幸運草！':'幸運草！');toast(c.kind==='bonus'?'✨ 找到隱藏的幸運草！過關時會多一顆隱藏星星':'🍀 拿到這一關的幸運草了！',2600);sfx.typeDone()}
function renderItems(){
 const all=items.concat(fakes);itemsL.innerHTML=all.map((it,i)=>{
  const sx=it.fl&&it.t.id!=='letter'&&!it.t.nofl?-it.sc:it.sc; /* 2026-11-21 使用者：有字的物件（例：字母積木）不要左右顛倒 → 物件類型加 nofl:true 就不會隨機翻面 */
  let s=`<g class="item" data-i="${i}" transform="translate(${f(it.x)},${f(it.y)}) rotate(${f(it.rot)}) scale(${f(sx)},${f(it.sc)})"><g class="inner">${it.t.id==='fish'?'':it.float?`<ellipse cx="0" cy="${f(it.r*.55)}" rx="${f(it.r*1.25)}" ry="4" fill="#e6faf6" opacity=".85" stroke="#fff" stroke-width="1.2"/><path d="M${f(-it.r*1.6)},${f(it.r*.7)} q4,-3 8,0 M${f(it.r*1.0)},${f(it.r*.8)} q4,-3 8,0" fill="none" stroke="#fff" stroke-width="1.4"/>`:`<ellipse cx="2" cy="${f(it.r*.75)}" rx="${f(it.r*.9)}" ry="3" fill="#000" opacity=".18" stroke="none"/>`}${ART[it.t.id]}</g></g>`;
  return s}).join('');
 [clovers.story,clovers.bonus].forEach(c=>{if(!c)return;itemsL.insertAdjacentHTML('afterbegin',`<g id="cloverEl-${c.kind}" class="item" style="display:none" transform="translate(${f(c.x)},${f(c.y)}) rotate(${f(c.rot)})"><g class="inner">${CLOVER}</g></g>`);
  if(c.kind==='bonus')addSpark(c,'slow')});
 itemsL.querySelectorAll('.item[data-i]').forEach(el=>all[+el.dataset.i].el=el);
 marks.innerHTML='';fx.innerHTML='';
 document.querySelectorAll('#bg .still').forEach(e=>e.classList.remove('still'));
 /* 2026-12-24c 使用者：前面的角色被後面的桶子壓住。原因：以前露一角是把遮擋物再畫一份疊在最上層，連影子一起蓋到站在它前面的人、樹叢。
    改成把物件放進 #bg、插在遮擋物的正後面（外面包一層 .itw），不再畫複本 → 前後順序跟場景一樣。找到時才搬到最上層播動畫。 */
 document.querySelectorAll('#bg .itw').forEach(e=>e.remove());
 all.forEach(it=>{if(!it.occ)return;const e=document.querySelector(`#bg [data-n="${it.occ.n}"]`);if(!e)return;e.classList.add('still');
  const w=document.createElementNS(NS,'g');w.setAttribute('class','itw');['stroke','stroke-width','stroke-linejoin','stroke-linecap'].forEach(a=>w.setAttribute(a,itemsL.getAttribute(a)));w.appendChild(it.el);e.parentNode.insertBefore(w,e)});
}

/* ================= view ================= */
const stage=$('#stage'),world=$('#world');
let PANO=false;let SW=1,SH=1,base=.6,minS=.3,maxS=2,view={s:.6,tx:0,ty:0};
function measure(){const r_=stage.getBoundingClientRect();SW=r_.width;SH=r_.height;base=Math.min(SW,SH*.8)/640*1.2;minS=base;maxS=base*2.8;{const S=SEC();if(S&&(S.pano()||(S.cine&&S.cine())))minS=base*.28;if(S&&S.room&&!PANO){const SC=SCENES[scene]||SCENES[1],P=pads(),fit=Math.min(SW/(SC.x1-SC.x0),(SH-P.t-P.b)/(SC.y1||H)),zk=(S.zoomK&&S.zoomK())||1;minS=fit*zk;maxS=fit*2.2*zk}} /* 2026-11-26m：開場撒完東西後鎖定放大 zoomK 倍（不能看全圖） */ /* 室內小關卡：整間房間剛好塞滿、最多放大約 2 倍 */if(PANO){const SC=SCENES[scene]||SCENES[1],fit=Math.min(SW/(SC.x1-SC.x0+2*EX),SH/((SC.y1||H)+2*EX))*.96;minS=Math.min(minS,fit)}} /* 開場比原本大 1.2 倍；最多只能縮回開場大小，不能拉遠看全圖 */
function clampV(){view.s=Math.max(minS,Math.min(maxS,view.s));const s_=view.s,SC=SCENES[scene]||SCENES[1];
 {const S=SEC();if(S&&S.room&&!PANO){const P=pads(),X0=SC.x0*s_,X1=SC.x1*s_,Y1=(SC.y1||H)*s_,av=SH-P.t-P.b,cl=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  view.tx=X1-X0<=SW+.5?(SW-(X1-X0))/2-X0:cl(view.tx,SW-X1,-X0);view.ty=Y1<=av+.5?P.t+(av-Y1)/2:cl(view.ty,P.t+av-Y1,P.t);return}} /* 室內小關卡：比畫面小就置中，放大後不能拖出房間 */
 if(PANO){const X0=(SC.x0-EX)*s_,X1=(SC.x1+EX)*s_,Y0=-EX*s_,Y1=((SC.y1||H)+EX)*s_,cl=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  view.tx=X1-X0<SW?(SW-(X1-X0))/2-X0:cl(view.tx,SW-X1,-X0);view.ty=Y1-Y0<SH?(SH-(Y1-Y0))/2-Y0:cl(view.ty,SH-Y1,-Y0);return}
 view.tx=Math.min(-(SC.x0-EX)*s_,Math.max(SW-(SC.x1+EX)*s_,view.tx));const P=pads();view.ty=Math.min(EX*s_+P.t,Math.max(SH-((SC.y1||H)+EX)*s_-P.b,view.ty))}
function pads(){const hd=document.getElementById('hud'),tr=document.getElementById('tray');return{t:hd?hd.offsetTop+hd.offsetHeight+6:0,b:tr?tr.offsetHeight:0}}
let crispT;
let spEls=[],animT;
function updateAnim(){const m=80,x0=-view.tx/view.s-m,y0=-view.ty/view.s-m,x1=(SW-view.tx)/view.s+m,y1=(SH-view.ty)/view.s+m;
 for(const o of spEls){const v=o.x>x0&&o.x<x1&&o.y>y0&&o.y<y1+60;if(v!==o.on){o.on=v;o.el.classList.toggle('on',v)}}}
const fogW=document.getElementById('fogWorld');
function apply(){world.style.transform=fogW.style.transform=`translate(${view.tx}px,${view.ty}px) scale(${view.s})`;if(PANO)panoSize();reveal();clearTimeout(crispT);crispT=setTimeout(crisp,260);clearTimeout(animT);animT=setTimeout(updateAnim,120)}
let lastCrispS=0;function crisp(){if(Math.abs(view.s-lastCrispS)<.02)return;lastCrispS=view.s;world.style.willChange='auto';requestAnimationFrame(()=>requestAnimationFrame(()=>world.style.willChange='transform'))}
function anim(dur,fn,done){const t0=performance.now();function step(t){const k=Math.min(1,(t-t0)/dur);fn(k);if(k<1)requestAnimationFrame(step);else if(done)done()}requestAnimationFrame(step)}
function tweenTo(ns,cx,cy,dur=450,done){
 const from={...view};ns=Math.max(minS,Math.min(maxS,ns));view={s:ns,tx:SW/2-cx*ns,ty:SH/2-cy*ns};clampV();const to={...view};view={...from};
 anim(dur,k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;view.s=from.s+(to.s-from.s)*e;view.tx=from.tx+(to.tx-from.tx)*e;view.ty=from.ty+(to.ty-from.ty)*e;apply()},done)}
function zoomAt(px,py,fac){const wx=(px-view.tx)/view.s,wy=(py-view.ty)/view.s;view.s=Math.max(minS,Math.min(maxS,view.s*fac));view.tx=px-wx*view.s;view.ty=py-wy*view.s;clampV();apply()}
const centerW=()=>({x:(SW/2-view.tx)/view.s,y:(SH/2-view.ty)/view.s});
const pts=new Map();let tap=null,pinch=null,rect=null;
const loc=e=>({x:e.clientX-rect.left,y:e.clientY-rect.top});
/* 幽靈手指（2026-11-12 修）：iPhone 有時不送手指抬起（pointerup／pointercancel），那根手指會一直留在 pts，
   之後一根手指滑動會被當成兩指縮放（畫面忽大忽小）、也點不到東西。三道保險：
   1. 新的一次觸碰是「第一根手指」（isPrimary）時，清掉舊的；2. lostpointercapture 也算抬起；
   3. 觸控事件 touchend／touchcancel 時，螢幕上已經沒有手指就全部清掉；切到背景也清掉。 */
const clearPts=()=>{if(GRAB){const S=SEC();if(S&&S.dragEnd)S.dragEnd(null);GRAB=null}pts.clear();pinch=null;tap=null};
/* 2026-11-24k 室內小關卡：按住物件可以拖（控制器 grab／dragMove／dragEnd，座標是 stage 裡的位置）；拖的時候不移動畫面 */
let GRAB=null;
stage.addEventListener('pointerdown',e=>{if(e.target.closest('.zpill,#panoBar,#tq'))return;rect=stage.getBoundingClientRect();try{stage.setPointerCapture(e.pointerId)}catch(_){}
 if(e.isPrimary&&pts.size)clearPts();
 pts.set(e.pointerId,loc(e));if(pts.size===1){const p=loc(e);tap={id:e.pointerId,x:p.x,y:p.y,t:performance.now(),moved:false};
  {const S=SEC();if(S&&S.grab&&st.running&&!PANO&&S.grab((p.x-view.tx)/view.s,(p.y-view.ty)/view.s,p.x,p.y)){GRAB={id:e.pointerId};tap=null}}}else{if(GRAB)return;tap=null;startPinch()}});
function startPinch(){const[a,b]=[...pts.values()];const m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};pinch={d0:Math.hypot(a.x-b.x,a.y-b.y)||1,s0:view.s,wx:(m.x-view.tx)/view.s,wy:(m.y-view.ty)/view.s}}
stage.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const n=loc(e),dx=n.x-p.x,dy=n.y-p.y;p.x=n.x;p.y=n.y;
 if(GRAB){if(GRAB.id===e.pointerId){const S=SEC();if(S&&S.dragMove)S.dragMove(n.x,n.y)}return}
 if(pts.size===1){if(tap&&!tap.moved&&Math.hypot(n.x-tap.x,n.y-tap.y)>8)tap.moved=true;if(!tap||tap.moved){if(CAMLOCK())return;view.tx+=dx;view.ty+=dy;clampV();apply()}}
 else if(pts.size>=2&&pinch&&!CAMLOCK()){const[a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  view.s=Math.max(minS,Math.min(maxS,pinch.s0*d/pinch.d0));view.tx=m.x-pinch.wx*view.s;view.ty=m.y-pinch.wy*view.s;clampV();apply()}});
function endPtr(e){if(!pts.has(e.pointerId))return;const n_=pts.get(e.pointerId);pts.delete(e.pointerId);
 if(GRAB&&GRAB.id===e.pointerId){GRAB=null;const S=SEC();if(S&&S.dragEnd)S.dragEnd(e.type==='pointerup'?n_:null);if(pts.size<2)pinch=null;tap=null;return}
 if(e.type==='pointerup'&&tap&&tap.id===e.pointerId&&!tap.moved&&performance.now()-tap.t<700)onTap(tap.x,tap.y);
 if(pts.size<2)pinch=null;tap=null}
stage.addEventListener('pointerup',endPtr);stage.addEventListener('pointercancel',endPtr);stage.addEventListener('lostpointercapture',endPtr);
const touchGone=e=>{if(!e.touches||e.touches.length===0){if(pts.size)clearPts()}};
document.addEventListener('touchend',touchGone,{passive:true});document.addEventListener('touchcancel',touchGone,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearPts()});window.addEventListener('blur',clearPts);
stage.addEventListener('wheel',e=>{e.preventDefault();if(CAMLOCK())return;rect=stage.getBoundingClientRect();const p=loc(e);zoomAt(p.x,p.y,Math.exp(-e.deltaY*.0015))},{passive:false});
$('#zin').onclick=()=>{const c=centerW();tweenTo(view.s*1.6,c.x,c.y,300)};
$('#zout').onclick=()=>{const c=centerW();tweenTo(view.s/1.6,c.x,c.y,300)};
$('#zfit').onclick=()=>{const c=LEVELS[level].c;tweenTo(base,c[0],c[1],500)};
const _oldFit=()=>{const c=centerW();tweenTo(view.s>minS*1.05?minS:base,view.s>minS*1.05?W/2:c.x,view.s>minS*1.05?H/2:c.y,400)};
window.addEventListener('resize',()=>{measure();clampV();apply()});

/* ================= sound ================= */
let actx=null,muted=false;try{muted=localStorage.getItem('townhunt-muted')==='1'}catch(_){}
function ac(){if(!actx){try{actx=new(window.AudioContext||window.webkitAudioContext)()}catch(_){}}if(actx&&actx.state==='suspended')actx.resume().catch(()=>{});return actx}
function tone(fr,dur,type='sine',vol=.18,when=0,slide){if(muted)return;const a=ac();if(!a)return;const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.03)}
const sfx={found(){tone(880,.12,'triangle',.2);tone(1320,.2,'triangle',.17,.08)},typeDone(){[660,880,1100,1320].forEach((q,i)=>tone(q,.16,'triangle',.15,i*.07))},miss(){tone(190,.16,'square',.05,0,110)},hint(){tone(520,.3,'sine',.15,0,820)},win(){[523,659,784,1047,784,1047,1319].forEach((q,i)=>tone(q,.24,'triangle',.17,i*.12))}};
const ICO={"bulb": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 18h6\"/><path d=\"M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-4 10.5c.8.8 1.3 1.7 1.5 2.5h5c.2-.8.7-1.7 1.5-2.5A6 6 0 0 0 12 3z\"/></svg>", "menu": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 7h16\"/><path d=\"M4 12h16\"/><path d=\"M4 17h16\"/></svg>", "clock": "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/></svg>", "plus": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14\"/><path d=\"M5 12h14\"/></svg>", "minus": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/></svg>", "home": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 11l8-7 8 7\"/><path d=\"M6 10v9h12v-9\"/></svg>", "x": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12\"/><path d=\"M18 6L6 18\"/></svg>", "arrow": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/><path d=\"M13 6l6 6-6 6\"/></svg>", "map": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z\"/><path d=\"M9 4v14\"/><path d=\"M15 6v14\"/></svg>", "replay": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 12a8 8 0 1 0 2.5-5.8\"/><path d=\"M4 4v4h4\"/></svg>", "sound": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 9v6h4l5 4V5L8 9z\"/><path d=\"M16 9a4 4 0 0 1 0 6\"/><path d=\"M18.5 6.5a7.5 7.5 0 0 1 0 11\"/></svg>", "mute": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 9v6h4l5 4V5L8 9z\"/><path d=\"M17 9l5 6\"/><path d=\"M22 9l-5 6\"/></svg>", "down": "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 9l6 6 6-6\"/></svg>", "up": "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 15l6-6 6 6\"/></svg>", "hand": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 13V5.5a1.5 1.5 0 0 1 3 0V11\"/><path d=\"M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5\"/><path d=\"M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L4 15.5a1.6 1.6 0 0 1 2.4-2.1L8 15\"/></svg>", "pinch": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7l-3-3\"/><path d=\"M4 8V4h4\"/><path d=\"M17 17l3 3\"/><path d=\"M20 16v4h-4\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>", "tap": "<svg width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"3\"/><path d=\"M12 3v1.5\"/><path d=\"M6.5 5.5l1 1\"/><path d=\"M17.5 5.5l-1 1\"/><path d=\"M12 12v8\"/></svg>"};
const muteBtn=$('#muteBtn'),setMuteUI=()=>muteBtn.innerHTML=(muted?ICO.mute:ICO.sound)+`<span>音效：${muted?'關':'開'}</span>`;setMuteUI();
muteBtn.onclick=()=>{muted=!muted;setMuteUI();try{localStorage.setItem('townhunt-muted',muted?'1':'0')}catch(_){}if(!muted)tone(880,.1,'triangle',.15)};

/* ================= UI ================= */
/* 2026-12-10b 使用者：小故事的說明有時候太長，玩家來不及看完 →
   ①所有 toast 依字數延長（每字約 0.14 秒＋1.2 秒，最多 9 秒；不會比原本指定的短）；
   ②toastStay（小故事的對話）留著不消失，玩家點畫面任何地方才關（那一下照常有作用），下方有一行小字提示 */
const toastEl=$('#toast');let toastT,toastS=0;
function toastOff(){toastS=0;toastEl.classList.remove('show','stay')}
/* 2026-12-28 使用者：對話排版統一由這裡決定，台詞裡不用再手動斷行。
   ①小故事：淺色卡片＋頭像，名字在臉下面，句尾才換行，一句太長先在逗號折；②有人說話（「名字：台詞」或路人的 say）：和小提示一樣的黑框，靠左，名字在句首（黃色），寫滿一行才換；③其他小提示：原本的黑框，置中。
   第 4 個參數 o：{face:角色的 svg}＝小故事頭像；{talk:1}＝沒有名字也當作有人說話。 */
const TKSYS=/^(?:提示|新地點開放|存圖失敗|進度已|歡迎你|找不到|圖片)|^(?:🧪|📖|💬|🧭|📜|✨|🍀)/u,TKNAME=/^([^：「」『』。！？，⋯…\n]{1,14})：/;
const tkEsc=s=>s.replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const TKSEG=(()=>{try{return new Intl.Segmenter('zh-Hant',{granularity:'word'})}catch(_){return null}})();
/* 手動斷行接回去；句尾、換人說話、冒號後面才留著（full＝全部接起來，只留換人說話） */
const tkJoin=(m,full)=>String(m).replace(/[ \t]*\n[ \t]*/g,(x,at,s)=>{const a=s[at-1]||'',b=s.slice(at+x.length);if(TKNAME.test(b)&&/[。！？⋯…）」]/.test(a))return '\n';if(!full&&/[。！？⋯…）」]/.test(a))return '\n';return /[A-Za-z0-9]/.test(a)&&/^[A-Za-z0-9]/.test(b)?' ':''});
/* 一個詞包成一塊，不會拆到兩行；標點跟著前一個詞、上引號跟著下一個詞 */
const tkWords=s=>{if(!TKSEG)return tkEsc(s);const o=[];for(const{segment:w}of TKSEG.segment(s)){const l=o[o.length-1];if(/^\s+$/.test(w))o.push(' ');else if(l&&l!==' '&&(/^[，。！？、；：」』）⋯…～~）]+$/.test(w)||/[「『（]$/.test(l)))o[o.length-1]+=w;else o.push(w)}
 if(o.length>1&&o[o.length-1].length<4&&o[o.length-2]!==' '&&(o[o.length-2]+o[o.length-1]).length<9){const w=o.pop();o[o.length-1]+=w}   /* 最後一行不要只剩一個字 */
 return o.map(w=>w===' '?' ':w.length<2||w.length>9?tkEsc(w):`<span class="tw">${tkEsc(w)}</span>`).join('')};
const tkSents=t=>t.replace(/）（/g,'）\u0001（').split('\u0001').reduce((all,b)=>{let pre='';const a=(b.match(/[^。！？⋯…]*(?:[。！？～]+[」』）]*|[⋯…]+[。！？]*[」』）]*|$)/g)||[b]).filter(x=>x.trim()).reduce((a,s)=>{if(a.length&&/^[⋯…]+$/.test(s)){pre=s;return a}s=pre+s;pre='';const l=a[a.length-1];if(a.length&&(l.length<7||s.length<4||/^[，、）」]/.test(s)))a[a.length-1]+=s;else a.push(s);return a},[]);if(pre&&a.length)a[a.length-1]+=pre;return all.concat(a)},[]);   /* 句子前面的「⋯⋯」跟著下一句 */
const tkPhr=s=>(s.match(/[^，；。！？⋯…]*(?:[，；。！？⋯…～]+[」』）]*|$)/g)||[s]).filter(x=>x).map(p=>p.length>19?tkWords(p):`<span class="tp">${tkWords(p)}</span>`).join('');
/* 頭像：有大頭娃娃的頭就對準頭，動物和東西就對準上半部 */
function tkFace(sv){try{const g=sv.firstElementChild,R=sv.getScreenCTM().inverse();let h=null;for(const e of g.querySelectorAll('circle[cy="-35"][r="13"]')){const m=R.multiply(e.getScreenCTM()),k=Math.hypot(m.a,m.b),x=+e.getAttribute('cx')||0,q={r:13*k,x:m.a*x-35*m.c+m.e,y:m.b*x-35*m.d+m.f};if(!h||q.r>h.r*1.05)h=q}
 if(h){const s=h.r*2.6;sv.setAttribute('viewBox',`${h.x-s/2} ${h.y-h.r*.18-s/2} ${s} ${s}`);return}
 const b=g.getBBox(),s=Math.max(b.width,Math.min(b.height,b.width*1.25))*1.08,ey=[];
 /* 小動物躲在蛋糕塔、推車、書架這類大東西旁邊：對準眼睛，不然只看得到東西（第 58 關小龍的鼻孔會被當成眼睛，略過） */
 for(const e of g.querySelectorAll('circle[stroke="none"][fill="#2b2420"]')){const r0=+e.getAttribute('r');if(r0<1||r0>2.6)continue;const m=R.multiply(e.getScreenCTM()),k=Math.hypot(m.a,m.b),x=+e.getAttribute('cx')||0,y=+e.getAttribute('cy')||0;ey.push({k:k*r0/1.5,x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f})}
 if(ey.length&&ey.length<5&&scene!==58){const e=ey.reduce((p,q)=>q.k>p.k*1.1?q:p),n=ey.filter(q=>Math.hypot(q.x-e.x,q.y-e.y)<14*e.k),x=n.reduce((p,q)=>p+q.x,0)/n.length,y=n.reduce((p,q)=>p+q.y,0)/n.length,z=42*e.k;if(s>z*1.35){sv.setAttribute('viewBox',`${x-z/2} ${y-z*.5} ${z} ${z}`);return}}
if(s>0)sv.setAttribute('viewBox',`${b.x+b.width/2-s/2} ${b.y-s*.04} ${s} ${s}`)}catch(_){}}
/* 框縮到剛好包住文字（換行以後右邊不留一大塊空白）。
   2026-12-29 使用者：很多關一行放得下的台詞被折成兩行（「沙丘好高，爬上去腿／好痠。」）→ 以前每次都把量到的寬度寫死，字型晚一點載入或寬度有小數就放不下。
   ①一行放得下的完全不設寬度；②兩行以上才縮，縮完行數變多就還原；③最後一行太短（不到五個字寬），框再收窄一點，讓上一行分幾個字下來；④字型載入後重量一次（tkRefit） */
function tkFit(el){try{el.style.width='';const k=el.offsetWidth/(el.getBoundingClientRect().width||1),rs=n=>{const r=document.createRange(),T=document.createTreeWalker(n,4),o=[];while(T.nextNode()){r.selectNodeContents(T.currentNode);for(const q of r.getClientRects())if(q.width)o.push(q)}return o};
 const all=rs(el);if(!all.length)return;const fs=parseFloat(getComputedStyle(el).fontSize)||14,h=el.offsetHeight,max=el.getBoundingClientRect().width*k,bl=[...el.children].filter(c=>c.tagName==='DIV'),P=bl.length?bl:[el];
 const last=()=>P.map(p=>{const q=rs(p);if(!q.length)return 1e9;const y=Math.max(...q.map(c=>c.bottom)),l=q.filter(c=>c.bottom>y-fs*.7/k);return l.length===q.length?1e9:(Math.max(...l.map(c=>c.right))-Math.min(...l.map(c=>c.left)))*k});
 if(last().every(v=>v>1e8))return;   /* 每一段都只有一行：框自己會剛好 */
 const span=()=>{const q=rs(el);return (Math.max(...q.map(c=>c.right))-Math.min(...q.map(c=>c.left)))*k},put=w=>{el.style.width=w+'px'};
 if(Math.min(...last())<fs*5.1)for(let w=Math.floor(max)-fs/2;w>max*.55;w-=fs/2){put(w);if(el.offsetHeight>h){el.style.width='';break}if(Math.min(...last())>=fs*5.1)break}
 if(Math.min(...last())<fs*5.1)el.style.width='';
 const keep=el.style.width,w=Math.ceil(span())+3;if(w<max){put(w);if(el.offsetHeight>h)el.style.width=keep}}catch(_){}}
const tkRefit=()=>{const e=toastEl.querySelector('.tkt');if(e&&toastEl.classList.contains('show'))tkFit(e)};
try{document.fonts.addEventListener('loadingdone',tkRefit)}catch(_){}
function toastDraw(m,o){m=String(m);const E=toastEl;E.classList.remove('tk','tf');let face=o&&o.face,ttl='';
 if(face){const t=m.match(/^(📖[^\n]*)\n/u);if(t){ttl=t[1];m=m.slice(t[0].length)}}
 const nm=!TKSYS.test(m)&&!/^[^：]*(?:是|只有|還沒有)[^：]*：/.test(m)&&m.match(TKNAME);
 if(face){const b=tkJoin(nm?m.slice(nm[0].length):m,1).replace(/\n/g,'');E.classList.add('tk','tf');
  E.innerHTML=`<div class="tkp"><svg viewBox="-60 -110 120 120" aria-hidden="true"><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none">${face}</g></svg>${nm?`<i>${tkEsc(nm[1])}</i>`:''}</div><div class="tkt">${ttl?`<b>${tkEsc(ttl)}</b>`:''}${tkSents(b).map(s=>`<div>${tkPhr(s)}</div>`).join('')}</div>`;tkFace(E.querySelector('svg'));tkFit(E.querySelector('.tkt'));return}
 if(nm||o&&o.talk||/^「/.test(m)||!TKSYS.test(m)&&sprites.some(s=>s.say===m)){E.classList.add('tk');E.innerHTML=`<div class="tkt">${tkJoin(m,1).split('\n').map(l=>{const n=(nm||l!==m)&&l.match(TKNAME);return `<div>${n?`<i>${tkEsc(n[0])}</i>`:''}${tkWords(n?l.slice(n[0].length):l)}</div>`}).join('')}</div>`;tkFit(E.firstChild);return}
 E.innerHTML=`<div class="tkt">${(TKSYS.test(m)?m:tkJoin(m)).split('\n').map(l=>`<div>${tkWords(l)||'&nbsp;'}</div>`).join('')}</div>`;tkFit(E.firstChild)}
function toast(m,ms=1500,stay=false,o){toastDraw(m,o);toastEl.classList.add('show');toastEl.classList.toggle('stay',!!stay);clearTimeout(toastT);toastS=stay?Date.now():0;
 if(!stay)toastT=setTimeout(toastOff,Math.max(ms,Math.min(9000,1200+String(m).replace(/\s/g,'').length*140)))}
function toastStay(m,o){toast(m,0,true,o)}
document.addEventListener('pointerdown',()=>{if(toastS&&Date.now()-toastS>250)toastOff()},true);
/* 2026-11-21 使用者：很多關卡的物件圖示上下左右被切到 → 圖示框自動配合每個物件的實際範圍（量一次記起來）。
   沒超出 ±19（留 2 給外框線）的照舊用 -21 -21 42 42；超出的以物件中心為準、框放大到剛好裝得下（圖示等於縮小一點），場景裡的物件大小不變。 */
const ICONVB={};
function iconVB(id){if(ICONVB[id])return ICONVB[id];let vb='-21 -21 42 42';
 try{const ns='http://www.w3.org/2000/svg',sv=document.createElementNS(ns,'svg');sv.setAttribute('width','200');sv.setAttribute('height','200');
  sv.style.cssText='position:fixed;left:-9999px;top:0;visibility:hidden;pointer-events:none';
  const g=document.createElementNS(ns,'g');g.setAttribute('stroke-width','2');g.innerHTML=ART[id]||'';sv.appendChild(g);document.body.appendChild(sv);
  const b=g.getBBox();sv.remove();
  if(b.width>0&&b.height>0){const P=2.6,x0=b.x-P,y0=b.y-P,x1=b.x+b.width+P,y1=b.y+b.height+P;
   if(x0<-21||y0<-21||x1>21||y1>21){const cx=(x0+x1)/2,cy=(y0+y1)/2,h=Math.max(21,(x1-x0)/2,(y1-y0)/2);
    const r=v=>Math.round(v*10)/10;vb=`${r(cx-h)} ${r(cy-h)} ${r(h*2)} ${r(h*2)}`}
   ICONVB[id]=vb}}catch(e){}
 return vb}
const icon=id=>`<svg viewBox="${iconVB(id)}"><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ART[id]}</g></svg>`;
const leftOf=id=>items.filter(it=>!it.found&&(!id||it.t.id===id)).length;
function renderTray(){{const R=ROOMC();if(R&&R.tray){R.tray($('#chips'));return}} /* 室內小關卡：下方換成點單圖卡 */
 const SL=id=>TYPES._g&&GHOOK.sil?GHOOK.sil(id):0,SN=(id,nm)=>TYPES._g&&GHOOK.name?GHOOK.name(id,nm):nm,RD=id=>TYPES._g&&GHOOK.rid?GHOOK.rid(id):null,IC=id=>{const r=RD(id);return r&&r.ic||icon(id)}; /* RD：2026-12-08c 謎語考，圖換成「謎一」 */ /* 2026-12-05 剪影考：還沒找到第一個的東西畫成剪影、名字藏起來（guild.js） */
 $('#chips').innerHTML=TYPES.map(t=>`<button class="chip" data-t="${t.id}" aria-label="${SN(t.id,t.name)}"><span class="ic${SL(t.id)?' sil'+SL(t.id):''}${(RD(t.id)||{}).ic?' rid':''}">${IC(t.id)}<span class="ok">✓</span></span><span class="dots${PTD(t)>4?' many':''}">${'<i></i>'.repeat(PTD(t))}</span>${TYPES._g?'<span class="gsum"></span>':''}</button>`).join('');
 $('#chips').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{const t=TYPES.find(x=>x.id===b.dataset.t),n=leftOf(t.id),rd=RD(t.id);trayTip(b,TYPES._g&&GHOOK.tip?GHOOK.tip(t,n):SEC()?(n?`${t.name}：找到 ${PER()-n} / ${PER()}`:`${t.name}：找齊了 ✓`):n?`${t.name}：還有 ${n} 個`:`${t.name}：全部找到了 ✓`,rd)})}
/* 點下方列的物件：說明直接顯示在那個物件正上方，不跑到畫面最上面 */
let trayTipT;function trayTip(chip,msg,rid){const tray=$('#tray');let el=document.getElementById('trayTip');if(!el){el=document.createElement('div');el.id='trayTip';tray.appendChild(el)}
 el.textContent=msg;el.classList.toggle('rid',!!rid);const tr=tray.getBoundingClientRect(),cr=chip.getBoundingClientRect(),cx=cr.left+cr.width/2-tr.left;el.style.left='0px';el.classList.add('show');
 const w=el.offsetWidth,L=Math.max(w/2+8,Math.min(tr.width-w/2-8,cx));el.style.left=L+'px';el.style.setProperty('--ax',(cx-L+w/2)+'px');
 clearTimeout(trayTipT);trayTipT=setTimeout(()=>el.classList.remove('show'),rid?5000:1800)} /* 謎語要留久一點才讀得完 */
function updateCounts(bump){{const R=ROOMC();if(R&&R.counts){R.counts(bump);return}} /* 室內小關卡：表頭顯示第幾杯 */
 let tot=TYPES.reduce((a,t)=>a+PT(t),0),got=tot-leftOf();if(TYPES._g&&GHOOK.counts){[got,tot]=GHOOK.counts();tot=Math.max(1,tot)} /* 委託模式：表頭顯示全部委託的合計，不透露這一關有幾個 */$('#foundN').textContent=got;$('#foundTxt').textContent=`${got} / ${tot}`;$('#trayProg').textContent=`${got}/${tot}`;
 const C=2*Math.PI*18;$('#ringArc').setAttribute('stroke-dasharray',`${f(C*got/tot)} ${f(C)}`);
 TYPES.forEach(t=>{const n=TYPES._g&&GHOOK.left?GHOOK.left(t.id):leftOf(t.id),c=$(`.chip[data-t="${t.id}"]`);if(!c)return;if(n===0&&!c.classList.contains('done'))$('#chips').appendChild(c);c.classList.toggle('done',n===0);c.querySelectorAll('.dots i').forEach((d,k)=>d.classList.toggle('on',k<PTD(t)-n));if(TYPES._g&&GHOOK.chip){const g_=c.querySelector('.gsum');if(g_)g_.textContent=GHOOK.chip(t)}
  if(TYPES._g&&GHOOK.sil){const ic=c.querySelector('.ic'),lv=GHOOK.sil(t.id),rd=GHOOK.rid?GHOOK.rid(t.id):null,hadR=ic.classList.contains('rid'),nowR=!!(rd&&rd.ic),was=ic.classList.contains('sil1')||ic.classList.contains('sil2')||hadR;if(hadR!==nowR){const sv=ic.querySelector('svg');if(sv)sv.outerHTML=nowR?rd.ic:icon(t.id);ic.classList.toggle('rid',nowR)}ic.classList.toggle('sil1',lv===1);ic.classList.toggle('sil2',lv===2);if(was&&!lv&&!nowR){ic.classList.remove('silRev');void ic.offsetWidth;ic.classList.add('silRev')}c.setAttribute('aria-label',GHOOK.name?GHOOK.name(t.id,t.name):t.name)}});
 if(bump){const c=$(`.chip[data-t="${bump}"]`);if(c){c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');if(!c.classList.contains('done'))c.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})}}}

/* ================= game ================= */
let prog={unlocked:1,found:[]};try{const pp=JSON.parse(localStorage.getItem('townhunt-prog')||'{}');if(pp.unlocked)prog.unlocked=pp.unlocked;if(Array.isArray(pp.found))prog.found=pp.found.filter(n=>typeof n==='number')}catch(_){}
const saveProg=()=>{try{localStorage.setItem('townhunt-prog',JSON.stringify(prog))}catch(_){}};
const unlockedW=()=>prog.unlocked>=2?W:1800;
const NEED_STARS=2;
/* 關卡清單：levels.js 用 addLevel({…}) 一關一行登記（LEVELS、冒險地圖名稱 MAPNODES、下一站預告 NEXTINFO） */
const LEVELS=[null],MAPNODES=[];
const SECRET_IDS=[],SECRETS={};
/* 2026-11-17 引擎 11-17b「找路發現新關卡」（使用者定案）：第 10 關之後的新關卡不再接在主線後面自動解鎖，
   而是在 addLevel 加 find:{after:10,from:1,hint:['路人：聽說⋯']}：
   - after：這一關拿到 NEED_STARS 顆星之後，這個新關卡就「可以被發現」（canFind）。
   - from：出口在哪一關（例：沙漠的駱駝商隊在第 1 關西南沙灘路口）。出口的圖、位置、對話寫在新關卡自己的檔案（H.EXITS[n]），
     出發地載入時，可以被發現或已經發現的新關卡檔案會一起載入（ensureFull）。
   - hint：和秘境提示放在同一個籤筒，每局在過關過的關卡挑一位頭上「…」的路人說一句（方位提示，不指定是哪一關說）。
   - 玩家點出口 → 問「要⋯出發嗎？」→ 出發才記進 prog.found，然後第一次播過場（next.ride）。
   - 發現之後才出現在冒險地圖（地圖小圖用 open(n) 判斷）、地圖卡片、收集冊；畫面上只寫名字，不寫第幾關（每個人發現的順序不同）。 */
const FIND_IDS=[],EXITS={};
function addLevel(L){const {map,next,...o}=L;LEVELS[o.n]={types:null,...o};if(map)MAPNODES.push({n:o.n,...map});if(next)NEXTINFO[o.n]=next;if(o.secret)SECRET_IDS.push(o.n);if(o.find)FIND_IDS.push(o.n)}
/* 2026-12-25r 測試模式「測入口、看過場」：TESTN＝正在測哪一關的入口（當作還沒發現、條件都成立，不看星星），換到別關就歸零 */
let TESTN=0;
const testFrom=n=>{const L=LEVELS[n];return !L?0:L.secret?L.home:n===38?11:L.find?L.find.from:0}; /* 第 38 關的 from 要集滿藏寶圖碎片才有，測試時直接給 11 */
const isFound=n=>n!==TESTN&&prog.found.includes(n);
/* 2026-11-21 每日新發現上限：非測試模式下，一天最多新發現 DAYMAX 個地方（第 11 關之後的 find 關卡＋秘境）。
   townhunt-day={d:'本地日期',n:[今天新發現的編號]}；秘境「去過了」記在 townhunt-been（各秘境也可以用 BEENF[n]() 告訴引擎，例如復活島 RP.went） */
const DAYMAX=2,BEENF={};
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function dayLog(){try{const o=JSON.parse(localStorage.getItem('townhunt-day')||'null');if(o&&o.d===dayKey()&&Array.isArray(o.n))return o}catch(_){}return {d:dayKey(),n:[]}}
function beenList(){try{return JSON.parse(localStorage.getItem('townhunt-been')||'[]')}catch(_){return []}}
function isNewPlace(n){const L_=LEVELS[n];if(!L_)return false;if(L_.find)return !isFound(n);if(L_.secret)return !(beenList().includes(n)||(BEENF[n]&&BEENF[n]())||(L_.seen&&L_.seen()));return false}
function canDiscover(n){if(testMode||!isNewPlace(n))return true;const o=dayLog();return o.n.includes(n)||o.n.length<DAYMAX}
function noteDiscover(n){if(!isNewPlace(n))return;try{const o=dayLog();if(!o.n.includes(n))o.n.push(n);localStorage.setItem('townhunt-day',JSON.stringify(o));if(LEVELS[n].secret){const b=beenList();if(!b.includes(n)){b.push(n);localStorage.setItem('townhunt-been',JSON.stringify(b))}}}catch(_){}}
const DAYMSG='今天已經發現兩個新地方了，腳有點痠⋯<br>新的冒險明天再出發吧！走過的地方隨時都能回去玩。';
const findAfter=n=>(LEVELS[n]&&LEVELS[n].find&&LEVELS[n].find.after)||10;
/* 2026-12-02 使用者：第 21 關以後（主線編號 21～99）要先完成第 1～20 關（每關都過關過）才能發現、才能玩；測試模式不擋 */
const first20=()=>{for(let k=1;k<=20;k++)if(!(bestOf(k)>0))return false;return true};
const isMain=n=>!!LEVELS[n]&&!LEVELS[n].secret; /* 主線＝不是秘境也不是室內（室內也有 secret），不看編號 */
const lock20=n=>n!==TESTN&&n>=21&&isMain(n)&&!testMode&&!first20();
const canFind=n=>{const L=LEVELS[n];if(!L||!L.find||isFound(n)||lock20(n))return false;if(n===TESTN)return true;const a=findAfter(n);return (LEVELS[a]&&LEVELS[a].find?isFound(a):prog.unlocked>=a)&&starsOf(a)>=NEED_STARS}; /* after 可以是另一個 find 關卡（例如滑沙場：綠洲市集拿 2 星後） */
const isOpen=n=>{const L=LEVELS[n];if(!L||L.secret)return false;if(lock20(n))return false;return L.find?isFound(n):n<=prog.unlocked};
/* 玩家能去的主線關卡：先照順序的第 1～unlocked 關，再接發現的順序 */
const openMain=()=>{const a=[];for(let n=1;n<=prog.unlocked;n++)if(LEVELS[n]&&!LEVELS[n].find)a.push(n);prog.found.forEach(n=>{if(LEVELS[n]&&!a.includes(n))a.push(n)});return a};
const linNext=n=>{const L=LEVELS[n+1];return L&&!L.find&&!L.secret?n+1:0};
const SEC=()=>LEVELS[level]&&LEVELS[level].secret&&scene===level&&SECRETS[level]?SECRETS[level]:null;
/* 2026-11-24 室內小關卡（沉船酒館 201 起，room.js）：levels.js 加 room:true，控制器跟秘境一樣登記在 SECRETS[n]。
   ROOMC() 不管 scene 是不是已經換好（renderTray／renderStart 在換場景前就會被叫到）。控制器可以給：tray(el)、counts()、startInfo()。 */
const ROOMC=()=>LEVELS[level]&&LEVELS[level].room&&SECRETS[level]?SECRETS[level]:null;
const CAMLOCK=()=>{const S=SEC();return !!(S&&!S.room&&!S.pano()&&!PANO)}; /* 室內小關卡：放大後可以拖 */
const PER=()=>(LEVELS[level]&&LEVELS[level].per)||4;const PT=t=>t._n!=null?t._n:PER();const PTD=t=>TYPES._g&&GHOOK.q?GHOOK.q(t.id):PT(t); /* 物件列的點點：委託模式是委託要的總數（找到幾個塗幾個） */ /* 委託模式每種個數不同（t._n） */
/* 過場只在第一次前往時播放；記錄已看過的過場（第一次更新時，先把原本已解鎖的關卡記成看過） */
let RODE=[];try{const v=localStorage.getItem('townhunt-rode');RODE=v?JSON.parse(v):[...Array(prog.unlocked)].map((_,i)=>i+1);if(!v)localStorage.setItem('townhunt-rode',JSON.stringify(RODE))}catch(_){}
/* 秘境的卡片（冒險地圖下方、收集冊）：要「確實去過」才出現——秘境檔自己給 LEVELS[n].seen()（例：復活島＝完成海圖任務並真的上島），
   沒給就看有沒有玩過的紀錄（best／stars）。2026-11-10 使用者要求，不再只看 RODE（RODE 在出發前就記了） */
/* 2026-12-03m 使用者：秘境玩過（進去過）就要有卡片，不用等過關 → 也看 townhunt-been（noteDiscover 進秘境時記的） */
const secretSeen=n=>{const L=LEVELS[n];if(!L)return false;if(L.seen)return !!L.seen();try{return !!(localStorage.getItem('townhunt-best-L'+n)||localStorage.getItem('townhunt-stars-L'+n)||beenList().includes(n))}catch(_){return false}};
const rodeHas=n=>n<=1||RODE.includes(n),rodeAdd=n=>{if(!RODE.includes(n)){RODE.push(n);try{localStorage.setItem('townhunt-rode',JSON.stringify(RODE))}catch(_){}}};
let level=1;
function setLevel(n){level=n;document.body.classList.toggle('secret',!!(LEVELS[n]&&LEVELS[n].secret));document.body.classList.toggle('room',!!(LEVELS[n]&&LEVELS[n].room));TYPES=typesFor(n);if(GHOOK.types&&LEVELS[n]&&!LEVELS[n].secret){try{const g=GHOOK.types(n);if(g){g._g=1;TYPES=g}}catch(e){console.error(e)}}renderStart();renderTray()}
let howOrig=null,ruleOrig=null;
function renderStart(){const L=LEVELS[level];{const hd=document.querySelector('#startOv .shead');if(hd){hd.querySelector('b').textContent=`這一關要找的 ${TYPES.length} 樣東西`;hd.querySelector('span').textContent=TYPES._g?'📜 委託模式（不算星星）':`每樣 ${L.per||4} 個`}
  const how=document.querySelector('#startOv .how'),rule=document.querySelector('#startOv .rule');if(howOrig===null){howOrig=how.innerHTML;ruleOrig=rule.innerHTML}
  const SX=L.secret&&SECRETS[level];how.innerHTML=SX&&SX.how?SX.how:howOrig;rule.innerHTML=SX&&SX.rule?SX.rule:ruleOrig;$('#startBtn').textContent=SX?'開始探險':'開始尋找'}$('#startTitle').textContent=L.title;$('#startDesc').innerHTML=borrowed.length?`這次<b>${borrowed.map(t=>t.name).join('、')}</b>也跑來這裡了！`:'';
 $('#startGrid').innerHTML=TYPES.map(t=>{const rd=TYPES._g&&GHOOK.rid?GHOOK.rid(t.id):null;if(rd)return `<div class="ridRow"><span class="t${rd.ic?'':' sil1'}">${rd.ic||icon(t.id)}</span><span>${rd.t.map(s=>s+'。').join('<br>')}</span></div>`;const lv=TYPES._g&&GHOOK.sil?GHOOK.sil(t.id):0;return `<div><span class="t${lv?' sil'+lv:''}">${icon(t.id)}</span>${lv&&GHOOK.name?GHOOK.name(t.id,t.name):t.name}</div>`}).join('');if(GHOOK.startNote){try{const h=GHOOK.startNote(level,!!TYPES._g);if(h)$('#startDesc').innerHTML=h}catch(e){console.error(e)}}
 {const R=ROOMC();if(R&&R.startInfo){const I=R.startInfo(),hd=document.querySelector('#startOv .shead');if(hd){hd.querySelector('b').textContent=I.b;hd.querySelector('span').textContent=I.span}$('#startGrid').innerHTML=I.grid}} /* 室內小關卡：開始畫面列這一局的材料 */
 let best=null;try{best=parseFloat(localStorage.getItem('townhunt-best-L'+level))}catch(_){}$('#startBest').textContent=best?`這一關最佳紀錄 ${Math.floor(best/60)}:${String(Math.floor(best%60)).padStart(2,'0')}`:''}
/* ---- exploration fog ---- */
const FC=150,FCOLS=Math.ceil(W/FC),FROWS=Math.ceil(H/FC);
let revealed=new Uint8Array(FCOLS*FROWS);
try{const sv=localStorage.getItem('townhunt-fog3');if(sv&&sv.length===revealed.length)revealed=Uint8Array.from(sv,c=>c==='1'?1:0)}catch(_){}
const saveFog=()=>{try{localStorage.setItem('townhunt-fog3',Array.from(revealed).join(''))}catch(_){}};
const cellIdx=(x,y)=>{const i=Math.floor(x/FC),j=Math.floor(y/FC);return(i<0||j<0||i>=FCOLS||j>=FROWS)?-1:j*FCOLS+i};
const isRevealed=()=>true;
function drawCells(){document.getElementById('fogCells').innerHTML='';return;const R=mulberry32(9);let g='';for(let j=0;j<FROWS;j++)for(let i=0;i<FCOLS;i++){const k=j*FCOLS+i,cx=i*FC+FC/2,cy=j*FC+FC/2;const c=[0,1,2,3].map(()=>`<circle cx="${f(cx+(R()-.5)*90)}" cy="${f(cy+(R()-.5)*90)}" r="${f(78+R()*42)}"/>`).join('');if(!revealed[k])g+=`<g class="fc" data-c="${k}">${c}</g>`}
 document.getElementById('fogCells').innerHTML=g}
function clearCell(k){if(revealed[k])return false;revealed[k]=1;const el=document.querySelector(`#fogCells [data-c="${k}"]`);if(el){el.classList.add('gone');setTimeout(()=>el.remove(),950)}return true}
let lastRev=0;
function reveal(force){return;const now=performance.now();if(!force&&now-lastRev<160)return;lastRev=now;
 const x0=-view.tx/view.s,y0=-view.ty/view.s,x1=(SW-view.tx)/view.s,y1=(SH-view.ty)/view.s,lim=unlockedW();let ch=false;
 for(let j=0;j<FROWS;j++)for(let i=0;i<FCOLS;i++){const cx=i*FC+FC/2,cy=j*FC+FC/2;if(cx>lim)continue;if(cx>x0+30&&cx<x1-30&&cy>y0+30&&cy<y1-30)ch=clearCell(j*FCOLS+i)||ch}
 if(ch)saveFog()}
function revealAround(x,y,rad=1){const i0=Math.floor(x/FC),j0=Math.floor(y/FC);let ch=false;for(let j=j0-rad;j<=j0+rad;j++)for(let i=i0-rad;i<=i0+rad;i++)if(i>=0&&j>=0&&i<FCOLS&&j<FROWS&&i*FC<unlockedW())ch=clearCell(j*FCOLS+i)||ch;if(ch)saveFog()}
const HINTS=3;let st={running:false,t0:0,hintsLeft:HINTS,misses:0},timer=null,hintLock=false,restartArm=false;
const fmt=s=>{s=Math.floor(s);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const elapsed=()=>(performance.now()-st.t0)/1000;
function tick(){$('#time').textContent=fmt(elapsed())}
/* 過場期間先停住計時，過場結束才從 0:00 開始（reset=false 時接著原本的時間繼續） */
function clockHold(){clearInterval(timer);if(st.running)$('#time').textContent=fmt(elapsed())}
function clockRun(reset){if(!st.running)return;if(reset)st.t0=performance.now();clearInterval(timer);timer=setInterval(tick,250);tick()}
let testMode=false;try{testMode=localStorage.getItem('townhunt-test')==='1'}catch(_){}if(location.hash==='#test')testMode=true;
function setHintUI(){const b=$('#hintBtn');$('#hintN').textContent=testMode?'∞':st.hintsLeft;b.disabled=(!testMode&&st.hintsLeft<=0)||hintLock||!!TYPES._g} /* 委託模式不能用提示（會透露東西在不在這一關） */
function applyTestUI(){document.body.classList.toggle('testHud',testMode);document.querySelectorAll('.tbtn').forEach(b=>b.style.display=testMode?'':'none');$('#testBadge').style.display=testMode?'':'none';$('#winBtn').style.display=testMode?'':'none';{const pb=$('#panoBtn');if(pb)pb.style.display=testMode?'':'none';if(!testMode&&PANO)panoSet(false)}$('#resetBtn').style.display=testMode?'':'none';setHintUI()}
/* 2026-12-04 使用者：記住上次玩到哪一關，開遊戲時回到那裡（不是一律停在已解鎖的最後一關）。秘境、室內記它的出發地。
   存成文字 'lv12'（雲端合併時文字取新上傳那份；數字會取大的）。 */
function rememberLv(n){try{if(testMode||window.TEST_LEVEL)return;const L=LEVELS[n];if(!L)return;const m=(L.secret||L.room)?L.home:n;if(m&&LEVELS[m]&&!LEVELS[m].secret&&!LEVELS[m].room)localStorage.setItem('townhunt-lastlv','lv'+m)}catch(_){}}
function newGame(keepView){cloudTick(1);rememberLv(level);if(PANO)panoSet(false);WINGO=0;const S=SEC();
 if(S){fakes=[];items=S.items();clovers={story:null,bonus:null};itemsL.innerHTML='';document.querySelectorAll('#bg .itw').forEach(e=>e.remove());marks.innerHTML='';fx.innerHTML=''}else{gPlace();placeClover();renderItems()}
 reunionReset();story={step:0,done:false};storyBubble();renderTray();updateCounts();
 st={running:true,t0:performance.now(),hintsLeft:HINTS,misses:0,clover:false,bonus:false};setHintUI();
 measure();if(S)S.start();else if(!keepView){const c=LEVELS[level].c;view={s:base,tx:SW/2-c[0]*base,ty:SH/2-c[1]*base}}clampV();apply();reveal(true);clearInterval(timer);timer=setInterval(tick,250);tick();
 NGHOOKS.forEach(h=>{try{h(scene)}catch(e){console.error(e)}});drawExits();pickSecretHint();cloudStart()}
/* 秘境提示（2026-11-11 使用者要求）：玩家過關過的關卡裡，如果還有沒完成的秘境，每局隨機挑「一位」頭上是「…」的路人，
   點他會說一句那個秘境的提示（一局只有一位，免得太雜）。秘境在 levels.js 的 addLevel 加 hint:['…','…'] 就會自動加入。
   條件：這一關過關過（有 best）、秘境的出發地過關過、秘境還沒過關。挑人在 newGame 最後做，不影響物件和場景的亂數。 */
const DOTSIG='cx="-6" cy="-1" r="1.7"';let hintSp=null,hintMsg='';
function pickSecretHint(){hintSp=null;hintMsg='';if(SEC())return;if(!(bestOf(level)>0))return;
 const cand=SECRET_IDS.filter(n=>{const L=LEVELS[n];return L&&sure(n)&&L.hint&&L.hint.length&&!(bestOf(n)>0)&&(!L.cond||L.cond())&& /* 2026-11-24m cond：秘境自己的額外條件（沉船酒館＝去過綠島或海底世界） */(L.needStars?starsOf(L.home)>=L.needStars:bestOf(L.home)>0)}) /* 2026-11-21 needStars：出發地要幾顆星才開始有路人提這個秘境（樹籬迷宮＝宮廷院 2 星） */
  .concat(FIND_IDS.filter(n=>canFind(n)&&sure(n)&&LEVELS[n].find.hint&&LEVELS[n].find.hint.length));const xh=(GHOOK.hints&&GHOOK.hints())||[];if(!cand.length&&!xh.length)return; /* 新關卡（find）和秘境的提示放在同一個籤筒輪流；2026-12-01i 公會的提示（GHOOK.hints）也放進來 */
 const ppl=sprites.filter(s=>s.svg&&s.svg.includes(DOTSIG)&&s!==storySp.giver&&s!==storySp.helper);if(!ppl.length)return;
 const R=Math.random;hintSp=ppl[Math.floor(R()*ppl.length)];if(xh.length&&(!cand.length||R()<.5)){hintMsg=xh[Math.floor(R()*xh.length)];return} /* 2026-12-04 使用者：還沒進過公會時，2 局有 1 局講公會，其他照秘境／新關卡的籤筒抽 */const k=Math.floor(R()*cand.length);const L=LEVELS[cand[k]],hs=L.find?L.find.hint:L.hint;hintMsg=hs[Math.floor(R()*hs.length)]}
function tapSecretHint(wx,wy){const sp=hintSp;if(!sp||!(Math.abs(wx-sp.x)<sp.w*.5&&wy<=sp.y+4&&wy>=sp.y-sp.h))return false;
 toast('💬 '+hintMsg,5200);try{tone(660,.08,'triangle',.05);setTimeout(()=>tone(880,.1,'triangle',.05),90)}catch(_){}
 const el=document.querySelector(`#bg [data-n="${sp.n}"]`);if(el&&!el.querySelector(':scope > .jig')){const w=document.createElementNS(NS,'g');w.setAttribute('class','jig');while(el.firstChild)w.appendChild(el.firstChild);el.appendChild(w);setTimeout(()=>{while(w.firstChild)el.insertBefore(w.firstChild,w);w.remove()},520)}
 return true}
/* ---- 新關卡的出口（find）：畫在物件下面一層；點了問要不要出發 ---- */
const exitOn=n=>{const L=LEVELS[n],E=EXITS[n];return !!(L&&L.find&&E&&(n===TESTN?testFrom(n):L.find.from)===scene&&!SEC()&&!lock20(n)&&(canFind(n)||isFound(n)))};
function drawExits(){const bgL=document.getElementById('bg');let lo=document.getElementById('exitL');if(!lo){lo=document.createElementNS(NS,'g');lo.id='exitL';['stroke','stroke-width','stroke-linejoin','stroke-linecap'].forEach(a=>lo.setAttribute(a,itemsL.getAttribute(a)));itemsL.parentNode.insertBefore(lo,itemsL)}
 bgL.querySelectorAll('.exitW').forEach(e=>e.remove());
 /* 2026-12-28 使用者：第 36 關入口一直閃、蓋到騎單車的人，第 69 關地上的腳印蓋到路人 → EXITS[n].layer:'depth'＝照 y 插進佈景之間
    （站在前面的人、經過的車會擋在它前面；也不會跟著前景層重畫而閃）；EXITS[n].ground(found)＝地上的部分（腳印、地毯…），畫在所有人和佈景下面；都沒設＝照舊畫在物件層 */
 const put=(E,h_,ref)=>{const w=document.createElementNS(NS,'g');w.setAttribute('class','exitW on');['stroke','stroke-width','stroke-linejoin','stroke-linecap'].forEach(a=>w.setAttribute(a,itemsL.getAttribute(a)));w.innerHTML=h_;(ref?ref.parentNode:bgL).insertBefore(w,ref)};
 const spEl=sp=>bgL.querySelector(`[data-n="${sp.n}"]`);
 let h='';for(const n of FIND_IDS){if(!exitOn(n))continue;const E=EXITS[n];try{const W_=(s,c)=>`<g class="${c}" data-exit="${n}" transform="translate(${E.x},${E.y})">${s}</g>`,g_=W_(E.svg(isFound(n)),'exitG');
  if(E.ground){let ref=null;for(const sp of sprites){const e=spEl(sp);if(e&&(!ref||e.compareDocumentPosition(ref)&4))ref=e}put(E,W_(E.ground(isFound(n)),'exitGr'),ref)}
  if(E.layer!=='depth'){h+=g_;continue}
  let ref=null,ry=1e9;for(const sp of sprites){if(sp.y<=E.y||sp.y>=ry)continue;const e=spEl(sp);if(e){ry=sp.y;ref=e}}put(E,g_,ref)}catch(e){console.error(e)}}lo.innerHTML=h}
function tapExit(wx,wy){const pad=Math.max(0,10/view.s-8);for(const n of FIND_IDS){if(!exitOn(n))continue;const E=EXITS[n];
 if(Math.abs(wx-E.x)<E.w/2+pad&&wy<=E.y+10&&wy>=E.y-E.h){askExit(n);return true}}return false}
let exitPaused=0;
/* 2026-12-09 修：iPhone 點出口後，手指放開時補發的 click 會落在剛跳出來的對話框按鈕上（尤其出口在畫面下半部時），對話框一閃就關掉或直接出發 → 跳出後 0.45 秒內對話框不吃點擊 */
function ghostGuard(ov){ov.style.pointerEvents='none';clearTimeout(ov._gg);ov._gg=setTimeout(()=>{ov.style.pointerEvents=''},450)}
function askExit(n){const E=EXITS[n],A=E.ask||{},ov=$('#exitOv')||(()=>{const d=document.createElement('div');d.className='overlay hide';d.id='exitOv';document.body.appendChild(d);return d})();
 if(!exitPaused&&st.running){exitPaused=performance.now();clockHold()}
 const resume=()=>{if(exitPaused&&st.running){st.t0+=performance.now()-exitPaused;clockRun(false)}exitPaused=0};
 if(!canDiscover(n)){ov.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center">${A.pv?`<div style="margin:0 auto 6px;width:220px">${A.pv()}</div>`:''}<b style="font-size:21px;display:block;margin-bottom:6px">明天再出發吧</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">${DAYMSG}</p><button class="pbtn" id="exitWait">好</button></div>`;ov.classList.remove('hide');ghostGuard(ov);ov.querySelector('#exitWait').onclick=()=>{ov.classList.add('hide');resume()};return}
 ov.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center">${A.pv?`<div style="margin:0 auto 6px;width:220px">${A.pv()}</div>`:''}<b style="font-size:21px;display:block;margin-bottom:6px">${A.title||'要出發嗎？'}</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">${(isFound(n)&&A.again)||A.text||''}</p><button class="pbtn" id="exitGo">${A.go||'出發'}</button><div style="display:flex;margin-top:10px"><button class="sbtn" id="exitWait">${A.wait||'之後再說'}</button></div></div>`;
 ov.classList.remove('hide');ghostGuard(ov);
 ov.querySelector('#exitGo').onclick=()=>{ov.classList.add('hide');exitPaused=0;if(!prog.found.includes(n)){noteDiscover(n);prog.found.push(n);saveProg()}ensureFull(n,()=>goLevel(n,1))};
 ov.querySelector('#exitWait').onclick=()=>{ov.classList.add('hide');resume();if(A.waitMsg)toast(A.waitMsg,3600)}}
function onTap(sx,sy){if(!st.running||PANO)return;const wx=(sx-view.tx)/view.s,wy=(sy-view.ty)/view.s;{const S=SEC();if(S){S.tap(wx,wy);return}}if(!isRevealed(wx,wy))return;let best=null,bd=1e9,near=false;
 for(const c of [clovers.story,clovers.bonus])if(c&&c.revealed&&!c.found&&Math.hypot(c.x-wx,c.y-wy)<Math.max(14,13/view.s)){foundClover(c);return}
 for(const it of fakes.length?items.concat(fakes):items){if(!isRevealed(it.x,it.y))continue;const d=Math.hypot(it.x-wx,it.y-wy),lim=Math.max(it.r*it.sc+3,13/view.s);if(d<lim){if(it.found)near=true;else if(d<bd){best=it;bd=d}}}
 if(best){if(best.t.fk)fakeTap(best);else found(best)}else if(!near)miss(wx,wy)}
function svgEl(tag,a,p){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function fakeTap(it){it.found=true;sfx.miss();if(it.occ)itemsL.appendChild(it.el);const el=it.el,off=()=>{el.classList.add('got');setTimeout(()=>{el.style.display='none'},600)};try{GHOOK.fake(it,off)}catch(e){console.error(e);off()}} /* 鑑定考：點到假貨 → 比較卡（guild.js），關掉後假貨消失 */
function found(it){it.found=true;colAdd(it.t.id);if(TYPES._g&&GHOOK.found)try{GHOOK.found(it.t.id,it)}catch(e){console.error(e)}it.el.classList.add('got');const rr=it.r*it.sc+8;
 if(it.occ){itemsL.appendChild(it.el)}
 const el=it.el;setTimeout(()=>{el.style.display='none'},600);
 burst(it.x,it.y);const n=TYPES._g&&GHOOK.left?GHOOK.left(it.t.id):leftOf(it.t.id);floatText(it.x,it.y-rr-4,TYPES._g&&GHOOK.chip?`${it.t.name} ${GHOOK.chip(it.t)}`:n?`${it.t.name} 還有 ${n}`:`${it.t.name} 全部找到！`);updateCounts(it.t.id);
 if(n===0)sfx.typeDone();else sfx.found();if(TYPES._g){if(GHOOK.allDone&&GHOOK.allDone()&&GHOOK.done)GHOOK.done()}else if(leftOf()===0)win()} /* 委託模式：全部委託湊齊才跳窗，不透露這一關找完了沒 */
/* 2026-12-09 使用者：巨大的佈景點擊範圍太大，旁邊的東西點不到 → sprite 設 shapeHit:true 的，最後才判斷，而且要真的點在畫出來的圖形上（影子不算） */
function shapeAt(sp,wx,wy){const el=document.querySelector(`#bg [data-n="${sp.n}"]`),sv=el&&el.ownerSVGElement;if(!sv)return false;const base=el.parentNode.getScreenCTM();if(!base)return false;const P0=sv.createSVGPoint();P0.x=wx;P0.y=wy;const S0=P0.matrixTransform(base);
 for(const q of el.querySelectorAll('path,circle,ellipse,rect,polygon')){if(q.closest('clipPath,defs')||q.getAttribute('fill')==='none'||+(q.getAttribute('opacity')||1)<.45)continue;try{const m=q.getScreenCTM();if(m&&q.isPointInFill(S0.matrixTransform(m.inverse())))return true}catch(_){}}
 return false}
/* 2026-12-09i 使用者：第 30 關大稻草人這種大件旁邊的人、東西常常點不到 → 原因：大件當故事角色時「優先判定」用整個方框（140×420），旁邊的人全被它搶走。
   改成：設 shapeHit 的大件（不管是不是故事角色）都要真的點在畫出來的圖形上（頭上的「！」泡泡範圍另外算）。pickSprite 也給測試用（TH.dbg.pick） */
function inStory(sp,wx,wy){if(!(Math.abs(wx-sp.x)<Math.max(sp.w*.6,14)&&wy<=sp.y+6&&wy>=sp.y-sp.h-4))return false;if(!sp.shapeHit)return true;
 if(wy<sp.y-sp.h*.9&&Math.abs(wx-sp.x)<30)return true;return shapeAt(sp,wx,wy)}
function pickSprite(wx,wy){let hit=null;for(let i=sprites.length-1;i>=0;i--){const sp=sprites[i];if(['bird','balloon'].includes(sp.kind)||sp.shapeHit)continue;if(Math.abs(wx-sp.x)<sp.w*.5&&wy<=sp.y+4&&wy>=sp.y-sp.h){hit=i;break}}
 if(hit===null)for(let i=sprites.length-1;i>=0;i--)if(sprites[i].shapeHit&&shapeAt(sprites[i],wx,wy)){hit=i;break}
 /* 故事角色、走失的動物、藏幸運草的東西優先判定（就算前面有別人擋著）；團聚之後兩個人站在一起，先算點到提問的人（2026-12-22） */
 for(const sp of [...(storySp.target&&storySp.target._home?[storySp.giver,storySp.target]:[storySp.target,storySp.giver]),storySp.helper,clovers.story&&!clovers.story.revealed&&story&&story.done?clovers.story.host:null,clovers.bonus&&!clovers.bonus.revealed?clovers.bonus.host:null]){if(sp&&inStory(sp,wx,wy)){if(sp.shapeHit&&hit!==null&&sprites[hit]!==sp&&sprites[hit].y>sp.y)break; /* 大件故事角色：前面（比較下面）的人、東西優先 */
  hit=sprites.indexOf(sp);break}}
 return hit}
function miss(wx,wy){if(tapSecretHint(wx,wy)){talkTick();return}if(tapExit(wx,wy))return;
 const onStory=[storySp.target,storySp.giver,storySp.helper].some(sp=>sp&&inStory(sp,wx,wy)); /* 2026-11-18 修：故事角色站在彩蛋範圍裡（例如滑沙場的斜坡）時，先算點到故事角色 */
 if(!onStory&&TAPHOOKS[scene]&&TAPHOOKS[scene](wx,wy)){talkTick();return} /* 場景裡的小互動（例如第 4 關圖騰眨眼），不算點錯 */
 st.misses++;sfx.miss();
 let hit=pickSprite(wx,wy);
 if(hit!==null&&onSpriteTap(sprites[hit]))st.misses--;
 if(hit!==null){const el=document.querySelector(`#bg [data-n="${sprites[hit].n}"]`);if(el&&!el.querySelector(':scope > .jig')){const w=document.createElementNS(NS,'g');w.setAttribute('class','jig');while(el.firstChild)w.appendChild(el.firstChild);el.appendChild(w);setTimeout(()=>{while(w.firstChild)el.insertBefore(w.firstChild,w);w.remove()},520)}return}
 const g=svgEl('g',{transform:`translate(${f(wx)},${f(wy)}) scale(${f(1/view.s)})`},fx);const c=svgEl('circle',{r:4,fill:'none',stroke:'#7a6e60','stroke-width':2},g);anim(400,k=>{c.setAttribute('r',4+12*k);g.setAttribute('opacity',1-k)},()=>g.remove())}
function burst(x,y){const g=svgEl('g',{},fx),ps=[];for(let i=0;i<12;i++)ps.push({c:svgEl('circle',{r:3,fill:['#f5c842','#c4572f','#4f8a3a','#6fa8a0'][i%4]},g),a:i/12*Math.PI*2+Math.random()*.4,d:26+Math.random()*16});
 const ring=svgEl('circle',{cx:x,cy:y,fill:'none',stroke:'#f5c842','stroke-width':4},g);
 anim(650,k=>{const e=1-Math.pow(1-k,3);ps.forEach(p=>{p.c.setAttribute('cx',x+Math.cos(p.a)*p.d*e);p.c.setAttribute('cy',y+Math.sin(p.a)*p.d*e);p.c.setAttribute('opacity',1-k)});ring.setAttribute('r',10+32*e);ring.setAttribute('opacity',1-k)},()=>g.remove())}
function floatText(x,y,txt){const fs=Math.min(36,15/view.s);const t=svgEl('text',{x,y,'text-anchor':'middle','font-size':fs,'font-weight':800,fill:OL,stroke:'#fff','stroke-width':fs*.28,'paint-order':'stroke','font-family':'PingFang TC, Noto Sans TC, sans-serif'},fx);t.textContent=txt;
 anim(1200,k=>{t.setAttribute('y',y-k*fs*1.4);t.setAttribute('opacity',k<.6?1:1-(k-.6)/.4)},()=>t.remove())}
$('#hintBtn').onclick=()=>{if(!st.running||hintLock||TYPES._g||(!testMode&&st.hintsLeft<=0))return;const rest=items.filter(it=>!it.found);if(!rest.length&&!(SEC()&&SEC().goalOn&&SEC().goalOn()))return; /* 2026-11-21 秘境找齊後還要走到終點（C.goal）時，提示箭頭指向終點 */
 {const S=SEC();if(S){if(!S.hint())return;st.hintsUsed=(st.hintsUsed||0)+1;if(!testMode)st.hintsLeft--;hintLock=true;setHintUI();sfx.hint();
  toast(S.hintMsg?S.hintMsg(testMode?-1:st.hintsLeft):testMode?'提示：跟著頭上的箭頭走':st.hintsLeft?`提示：跟著頭上的箭頭走（剩 ${st.hintsLeft} 次）`:'提示：跟著頭上的箭頭走（提示用完了）',2600); /* 室內小關卡自己給提示的話 hintMsg */setTimeout(()=>{hintLock=false;setHintUI()},testMode?900:2600);return}}
 const it=rest[Math.floor(Math.random()*rest.length)];revealAround(it.x,it.y,1);st.hintsUsed=(st.hintsUsed||0)+1;if(!testMode)st.hintsLeft--;hintLock=true;setHintUI();sfx.hint();
 toast(testMode?`提示：「${it.t.name}」就在這個畫面裡`:st.hintsLeft?`提示：「${it.t.name}」就在這個畫面裡（剩 ${st.hintsLeft} 次）`:`提示：「${it.t.name}」就在這個畫面裡（提示用完了）`,2600);
 const P=pads(),av=SH-P.t-P.b,s2=Math.max(view.s,base*1.3),sx=SW*(1/6+Math.random()*2/3),sy=P.t+av*(1/6+Math.random()*2/3);
 tweenTo(s2,it.x+(SW/2-sx)/s2,it.y+(SH/2-sy)/s2,650);
 setTimeout(()=>{hintLock=false;setHintUI()},testMode?900:2600)};
function curtain(fn,msg){const c=$('#curtain');c.querySelector('span').textContent=msg||'把東西重新藏好⋯';c.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>c.classList.remove('on'),380)},520)}
$('#restartBtn').onclick=()=>{const sp=$('#restartBtn span');if(st.running&&!restartArm){restartArm=true;sp.textContent='確定重新開始？';setTimeout(()=>{restartArm=false;sp.textContent='重新開始'},2500);return}
 restartArm=false;sp.textContent='重新開始';closeMenu();$('#winOv').classList.add('hide');curtain(()=>{setLevel(level);newGame();setTimeout(()=>toast('新的一局，東西都換位置了！'),400)})};
/* 過關時間目標：各關檔案自己設 TARGET[關卡]（目前沒有用到，保留） */
const TARGET={};
const starSvg=(on,sz,col)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 12.6 13.8 1.8-10.1 9.6 2.6 13.7L24 35.2l-12.3 6.5 2.6-13.7L4.2 18.4 18 16.6z" fill="${on?(col||'#f5c842'):'#efe6d2'}" stroke="#2b2420" stroke-width="3" stroke-linejoin="round"/></svg>`;
/* 還沒有下一站、或秘境出發地沒有預覽圖時用的霧景 */
const mistPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#f1e2bf"/><path d="M0,60 L22,34 L38,50 L58,22 L80,46 L98,30 L120,52 V84 H0Z" fill="#b3b8b2" stroke="#2b2420" stroke-width="1.5"/><path d="M52,30 L58,22 L64,30 L61,28 L58,32 L55,28Z" fill="#fbf7ef"/><path d="M0,66 Q30,58 60,66 T120,62 V84 H0Z" fill="#c6cb8c"/><path d="M14,80 Q40,70 62,72 Q84,74 100,62" fill="none" stroke="#a8461f" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/><path d="M100,62 l3,-2" stroke="#a8461f" stroke-width="2.2" opacity=".4" stroke-linecap="round"/></svg>`;
/* 2026-11-18e 使用者：第 10 關之後玩家要自己問路找新關卡 → 晉升「進階搜查家」。使用者選 C 勳章緞帶：
   紅底放射光、金色圓章（裡面是放大鏡）＋月桂葉＋藍紅緞帶。過關畫面「到處問問看」的圖都用這張；第一次晉升時跳慶祝畫面（#advOv）。 */
function advBadge(w=120,h=84,anim){const OL='#2b2420',st=(cx,cy,R,r,fill,sw)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;d+=(i?'L':'M')+f(cx+q*Math.cos(a))+','+f(cy+q*Math.sin(a))}return `<path d="${d}Z" fill="${fill}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`};
 const rays=[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return `<path d="M60,34 L${f(60+95*Math.cos(a-.12))},${f(34+95*Math.sin(a-.12))} L${f(60+95*Math.cos(a+.12))},${f(34+95*Math.sin(a+.12))}Z" fill="#8c3a33"/>`}).join('');
 const leaf=(a,sg)=>{const x=f(60+sg*30*Math.cos(a)),y=f(36+30*Math.sin(a)),r=sg>0?a*180/Math.PI+90:-a*180/Math.PI-90;return `<ellipse cx="${x}" cy="${y}" rx="6" ry="3" transform="rotate(${r.toFixed(0)} ${x} ${y})" fill="#7fae4e" stroke="${OL}" stroke-width="1"/>`};
 const leaves=[...Array(5)].map((_,i)=>{const a=Math.PI*(.62+i*.13);return leaf(a,1)+leaf(a,-1)}).join('');
 const mag=`<g transform="translate(57,32) rotate(-40)"><rect x="-4" y="8" width="8" height="13.5" rx="3" fill="#7a4a2a" stroke="${OL}" stroke-width="1.6"/><rect x="-5" y="6" width="10" height="6" rx="2" fill="#d9a93a" stroke="${OL}" stroke-width="1.4"/><circle r="9" fill="#cfe6ee" stroke="${OL}" stroke-width="1.8"/><circle r="6" fill="none" stroke="#e8b84a" stroke-width="3"/><circle r="9" fill="none" stroke="${OL}" stroke-width="1.6"/><path d="M-4,-3.2 q2.2,-2.7 5.4,-2.2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".9"/></g>`;
 const A=anim?{r:' class="advR"',m:' class="advM"',s:' class="advS"'}:{r:'',m:'',s:''};
 return `<svg width="${w}" height="${h}" viewBox="0 0 120 84" aria-hidden="true">${anim?'<style>.advR{animation:advR 24s linear infinite;transform-origin:60px 34px}@keyframes advR{to{transform:rotate(360deg)}}.advM{animation:advM .9s cubic-bezier(.3,1.6,.5,1) both;transform-origin:60px 40px}@keyframes advM{from{transform:scale(.2) rotate(-25deg);opacity:0}to{transform:none;opacity:1}}.advS{animation:advS 1.6s ease-in-out infinite alternate}@keyframes advS{from{opacity:.25}to{opacity:1}}</style>':''}<rect width="120" height="84" fill="#7a2f2a"/><g${A.r}>${rays}</g>
 <g${A.m}><path d="M46,44 L36,80 L46,74 L52,82 L58,50Z" fill="#3d5d86" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/><path d="M74,44 L84,80 L74,74 L68,82 L62,50Z" fill="#c4473a" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>${leaves}
 <circle cx="60" cy="36" r="24" fill="#e8b84a" stroke="${OL}" stroke-width="2"/><circle cx="60" cy="36" r="19" fill="#f6d77a" stroke="#b07f1e" stroke-width="1.4"/>${mag}${st(60,9,5,2.2,'#fff3c4',1.2)}</g>
 ${anim?`<g${A.s} fill="#fff3c4">${st(18,16,4,1.6,'#fff3c4',0)}${st(104,22,3.4,1.4,'#fff3c4',0)}${st(98,66,3,1.2,'#fff3c4',0)}${st(20,64,3,1.2,'#fff3c4',0)}</g>`:''}</svg>`}
const ADVK='townhunt-adv';RESETKEYS.push(ADVK);
const advSeen=()=>{try{return localStorage.getItem(ADVK)==='1'}catch(_){return true}};
/* 晉升慶祝：關掉後才顯示一般的過關畫面 */
function advCeremony(then){try{localStorage.setItem(ADVK,'1')}catch(_){}const ov=$('#advOv')||(()=>{const d=document.createElement('div');d.className='overlay hide';d.id='advOv';document.body.appendChild(d);return d})();
 ov.innerHTML=`<div class="pcard" style="padding:22px 18px 18px;text-align:center"><small style="display:block;color:var(--muted);font-size:13px;letter-spacing:.2em">晉升</small><b style="font-size:25px;display:block;margin:2px 0 10px">🎖️ 進階搜查家</b>
 <div style="margin:0 auto 12px;width:240px;height:168px;border:3px solid var(--ink);border-radius:14px;overflow:hidden">${advBadge(240,168,1)}</div>
 <p style="margin:0 0 8px;font-size:15px;line-height:1.65">恭喜你走完了前面的旅程，正式成為<b style="display:inline;white-space:nowrap">進階搜查家！</b></p>
 <p style="margin:0 0 14px;font-size:15px;line-height:1.65;text-align:left">從現在開始，新的地方不會自己出現在「下一站」了⋯要靠你自己去探索：回到走過的地方，找找頭上有「…」的人問問看，他們會告訴你新地方在哪個方向。找到了，就能跟著出發！</p>
 <button class="pbtn" id="advGo">🔍 接下任務</button></div>`;
 ov.classList.remove('hide');[523,659,784,1047,1319,1568].forEach((q,i)=>tone(q,.22,'triangle',.12,.5+i*.1));
 ov.querySelector('#advGo').onclick=()=>{ov.classList.add('hide');then&&then()}}
/* 2026-12-26e 使用者：關卡結束有動畫（或小卡）時，要等動畫看完，才跳出算星星、再玩一次的過關畫面，不然會不知道後面還有動畫就按掉了。
   ENDS[關卡]={key:看過的記錄（localStorage）, id:動畫那一層的元素 id, card:1（只是一張小卡，不用略過）}；或 {run:fn(播完要做的事)}。
   ★ 新關卡有結尾動畫時，在關卡檔寫 if(H.ENDS)H.ENDS[N]={key:'townhunt-xxx',id:'finNN'};
   播動畫之前先蓋一層透明的 #endShield，免得中間誤按地圖；動畫 3.5 秒後右下角淡淡出現「略過」，最後的小卡出來就收掉。等 9 秒動畫都沒出現（檔案舊、出錯）就照常顯示過關畫面。
   跟過場一樣（使用者）：動畫一放上來先停在第一格（endhold），畫好了才開始動；播的時候把後面的場景收起來（body.rhide），不然慢手機每秒只剩 7～11 張 */
const ENDS={38:{key:'townhunt-mag38',id:'mag38',card:1},39:{key:'townhunt-pri39',id:'pri39',card:1},40:{key:'townhunt-ring40',id:'ring40',card:1},41:{key:'townhunt-wed41',id:'wed41',card:1},42:{key:'townhunt-free42',id:'free42'},47:{key:'townhunt-rain47',id:'fin47'},51:{key:'townhunt-letter51',id:'fin51'},54:{key:'townhunt-wind54',id:'fin54'},56:{key:'townhunt-bone56',id:'fin56'},57:{key:'townhunt-bell57',id:'fin57'},58:{key:'townhunt-fire58',id:'fin58'},59:{key:'townhunt-party59',id:'fin59'},60:{key:'townhunt-veil60',id:'fin60'},61:{key:'townhunt-fan61',id:'fin61'},62:{key:'townhunt-bye62',id:'fin62'},63:{key:'townhunt-sutra63',id:'fin63'},64:{key:'townhunt-album64',id:'fin64'},65:{key:'townhunt-album65',id:'fin65'},66:{key:'townhunt-album66',id:'fin66'}};
function afterEnd(show){const n=level,E=ENDS[n];let seen=0;if(E&&E.key)try{seen=!!(+localStorage.getItem(E.key))}catch(_){}
 if(!E||seen){setTimeout(show,900);return false}
 const its=items,gone=()=>level!==n||st.running||items!==its;
 if(E.run){const back=()=>document.body.classList.remove('rhide');setTimeout(()=>{if(gone())return;try{E.run(()=>{back();if(!gone())show()});setTimeout(()=>{if(!gone())document.body.classList.add('rhide')},650)}catch(e){console.error(e);back();show()}},900);return true}
 const sh=document.createElement('div');sh.id='endShield';sh.style.cssText='position:fixed;inset:0;z-index:9';document.body.appendChild(sh);
 const t0=performance.now();let t1=0,sk=null;
 const mo=E.card?null:new MutationObserver(()=>{const el=document.getElementById(E.id);if(!el)return;mo.disconnect();el.classList.add('endhold');document.body.classList.add('rhide');
  let k=0;const go=()=>{if(!k){k=1;el.classList.remove('endhold')}};requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(go,0)));setTimeout(go,1200)});if(mo)mo.observe(document.body,{childList:true});
 const over=()=>{clearInterval(iv);if(mo)mo.disconnect();sh.remove();document.body.classList.remove('rhide')};
 const iv=setInterval(()=>{if(gone()){over();return}
  const el=document.getElementById(E.id),now=performance.now();
  if(!el){if(t1||now-t0>9000){over();setTimeout(()=>{if(!gone())show()},t1?250:0)}return}
  if(!t1){t1=now;sh.remove()}
  if(E.card)return;
  if(el.querySelector('.pbtn')){if(sk){sk.remove();sk=null}return}
  if(!sk&&now-t1>3500){sk=document.createElement('button');sk.type='button';sk.className='endskip';sk.textContent='略過 ›';sk.onclick=e=>{e.stopPropagation();el.remove();const b=document.getElementById('bgSvg');if(b)b.classList.add('done'+n)};el.appendChild(sk)}},120);
 return true}
function win(){cloudWin();updCheck(true);if(PANO)panoSet(false);st.running=false;clearInterval(timer);const total=elapsed();$('#time').textContent=fmt(total);
 const BK='townhunt-best-L'+level;let best=null;try{best=parseFloat(localStorage.getItem(BK))}catch(_){}
 const isBest=!best||total<best;if(isBest){best=total;try{localStorage.setItem(BK,String(total))}catch(_){}}
 const crit=[['全部找到',true],['提示 1 次內',(st.hintsUsed||0)<=1],['故事幸運草',!!st.clover]],ns=crit.filter(c=>c[1]).length;
 if(st.bonus)crit.push(['隱藏幸運草',true]);
 try{const SK='townhunt-stars-L'+level,old=+localStorage.getItem(SK)||0;if(ns>old)localStorage.setItem(SK,String(ns))}catch(_){}
 $('#winTitle').textContent=LEVELS[level].secret||LEVELS[level].find?`${(MAPNODES.find(m=>m.n===level)||{}).name||'秘境'}完成！`:`第 ${level} 關完成！`;
 $('#winStars').classList.toggle('four',crit.length>3);$('#winStars').innerHTML=crit.map(([c,ok],k)=>`<div class="${k===1?'mid':''}" style="animation-delay:${.9+k*.28}s">${starSvg(ok,k===1?58:46,k===3?'#7fc45a':0)}<span style="color:${ok?'var(--ink)':'var(--muted)'}">${c}</span></div>`).join('');
 $('#rTime').textContent=fmt(total);$('#rHint').textContent=st.hintsUsed||0;
 $('#winTag').textContent=isBest?'這一關的新紀錄':`最佳紀錄 ${fmt(best)}`;
 const nx=$('#winNext'),nb=$('#nextBtn');
 if(LEVELS[level].secret){const hm=LEVELS[level].home,I=NEXTINFO[hm];nx.innerHTML=`<div class="pv">${I&&I.pv?I.pv():mistPreview()}</div><div><small>回到出發地</small><b>${MAPNODES.find(m=>m.n===hm).name}</b><small>${(SECRETS[level]&&SECRETS[level].homeNote)||'隨時可以再回來'}</small></div>`;
  nb.innerHTML=((SECRETS[level]&&SECRETS[level].homeBtn)||'回到出發地')+ICO.arrow;nb.dataset.act='home';$('#winMap').style.display='';$('#againBtn').style.display='';setTimeout(()=>{sfx.win();$('#winOv').classList.remove('hide')},900);cloudAfterWin(ns);return}
 const nl=level+1,hasNext=!!linNext(level),had=prog.unlocked>=nl,gotS=starsOf(level);
 if(hasNext&&!had&&gotS>=NEED_STARS){prog.unlocked=nl;saveProg()}
 if(hasNext&&prog.unlocked>=nl){const I=NEXTINFO[nl];nx.innerHTML=`<div class="pv">${I.pv()}</div><div><small>下一站</small><b>${MAPNODES.find(m=>m.n===nl).name}</b><small>${had?I.had:I.fresh}</small></div>`;nb.innerHTML=I.btn+ICO.arrow;nb.dataset.act='ride';if(LEVELS[nl].file)ensureFull(nl,()=>{})}
 else if(hasNext){nx.innerHTML=`<div class="pv">${mistPreview()}</div><div><small>下一站</small><b>還差一點點</b><small>這一關拿到 ${NEED_STARS} 顆星以上，新的路才會出現（這次 ${ns} 顆）</small></div>`;nb.innerHTML='再挑戰一次'+ICO.arrow;nb.dataset.act='again'}
 else{/* 沒有照順序的下一關：看看有沒有「可以被發現」的新關卡（find） */
  const pend=FIND_IDS.filter(m=>canFind(m)&&sure(m));pend.forEach(m=>{const fr=LEVELS[m].find.from;if(fr)ensureFull(fr,()=>{})});
  const almost=FIND_IDS.some(m=>!isFound(m)&&!canFind(m)&&findAfter(m)===level&&isOpen(level));
  if(pend.length){nx.innerHTML=`<div class="pv">${advBadge()}</div><div><small>進階搜查家的任務</small><b>到處問問看</b><small>聽說有些地方來了新的旅人⋯回到走過的地方，問問頭上有「…」的人吧</small></div>`;nb.innerHTML=ICO.map+'打開冒險地圖';nb.dataset.act='map'}
  else if(almost){nx.innerHTML=`<div class="pv">${mistPreview()}</div><div><small>下一站</small><b>還差一點點</b><small>這一關拿到 ${NEED_STARS} 顆星以上，才會聽到新地方的消息（這次 ${ns} 顆）</small></div>`;nb.innerHTML='再挑戰一次'+ICO.arrow;nb.dataset.act='again'}
  else{nx.innerHTML=`<div class="pv">${mistPreview()}</div><div><small>下一站</small><b>前面的路還沒畫好⋯</b><small>新的地方正在製作中，敬請期待</small></div>`;nb.innerHTML=ICO.map+'打開冒險地圖';nb.dataset.act='map'}}
 $('#winMap').style.display=nb.dataset.act==='map'?'none':'';$('#againBtn').style.display=nb.dataset.act==='again'?'none':'';
 /* 剛過關的「下一站」：從冒險地圖點它也要播過場（2026-11-18e 使用者） */WINGO=hasNext&&prog.unlocked>=nl?nl:0;
 /* 第一次可以自己找新關卡（第 10 關之後）：先跳「晉升進階搜查家」慶祝，再顯示過關畫面 */
 const adv=!LEVELS[level].secret&&!hasNext&&FIND_IDS.some(m=>canFind(m)&&sure(m))&&!advSeen();
 const wait=afterEnd(()=>{sfx.win();if(adv)advCeremony(()=>$('#winOv').classList.remove('hide'));else $('#winOv').classList.remove('hide');if(wait)setTimeout(cloudAsk,1000)});cloudAfterWin(ns,wait)}
$('#againBtn').onclick=()=>{if(updNow({a:'go',n:level}))return;$('#winOv').classList.add('hide');curtain(()=>{setLevel(level);newGame()})};
$('#startBtn').onclick=()=>{ac();curtain(()=>{loadScene(level);$('#startOv').classList.add('hide');newGame()},'把東西藏好⋯')};
let tCount=0,tTimer;
/* 2026-12-01l 使用者：測試模式改成連點標題 10 下（3.5 秒內） */
$('#gameTitle').onclick=()=>{tCount++;clearTimeout(tTimer);tTimer=setTimeout(()=>tCount=0,3500);if(tCount>=10){tCount=0;testMode=!testMode;try{localStorage.setItem('townhunt-test',testMode?'1':'0')}catch(_){}applyTestUI();toast(testMode?'🧪 測試模式：開啟':'測試模式：關閉')}};
/* 測試用直接過關：只算星星，不寫進收集冊（收集冊只記真的找到的東西） */
$('#winBtn').onclick=()=>{if(!st.running)return;items.forEach(it=>{it.found=true});st.clover=true;st.bonus=true;if(story)story.done=true;updateCounts();win()};
$('#resetBtn').onclick=()=>{prog={unlocked:1,found:[]};saveProg();try{LEVELS.forEach((L_,n)=>{if(!L_)return;localStorage.removeItem('townhunt-best-L'+n);localStorage.removeItem('townhunt-stars-L'+n)});RESETKEYS.forEach(k=>localStorage.removeItem(k));localStorage.removeItem('townhunt-col');/* 2026-11-20：秘境、找路關卡的記錄（例如復活島海圖 townhunt-rapa）在那一關的檔案還沒載入時不在 RESETKEYS 裡 → 一律清掉 townhunt- 開頭的記錄（音效開關、測試模式開關保留），再重新整理，記憶體裡的舊狀態也一起清掉 */Object.keys(localStorage).filter(k=>k.startsWith('townhunt-')&&k!=='townhunt-muted'&&k!=='townhunt-test').forEach(k=>localStorage.removeItem(k))}catch(_){}COL={i:{},c:{},s:{},b:{}};st.running=false;clearInterval(timer);setLevel(1);toast('進度已重置：只開放第 1 關，收集冊也清空了',2600);setTimeout(()=>location.reload(),1800);return;
 items=[];fakes=[];itemsL.innerHTML='';const lw=document.getElementById('lockWall');lw.classList.remove('gone2');buildFog();setLevel(1);measure();const c=LEVELS[1].c;view={s:base,tx:SW/2-c[0]*base,ty:SH/2-c[1]*base};clampV();apply();toast('進度已重置，只開放第 1 關')};
const closeMenu=()=>$('#menu').classList.add('hide');
$('#menuBtn').onclick=e=>{e.stopPropagation();$('#menu').classList.toggle('hide')};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu')&&!e.target.closest('#menuBtn'))closeMenu()},true);
$('#mapBtn').onclick=()=>{closeMenu();openMap()};
$('#startMap').onclick=()=>{ac();openMap()};
$('#winMap').onclick=()=>{$('#winOv').classList.add('hide');openMap()};
$('#mapClose').onclick=()=>{$('#mapOv').classList.add('hide');mapUnder.forEach(id=>$('#'+id).classList.remove('hide'));mapUnder=[]};
$('#trayToggle').onclick=()=>{const t=$('#tray'),c=t.classList.toggle('collapsed');$('#trayToggle').innerHTML=(c?'展開'+ICO.up:'收合'+ICO.down);$('#trayToggle').setAttribute('aria-label',c?'展開清單':'收合清單');clampV();apply()};
$('#nextBtn').onclick=()=>{WINGO=0;$('#winOv').classList.add('hide');const a=$('#nextBtn').dataset.act;if(a==='map'){openMap();return}
 if(a==='home'){goLevel(LEVELS[level].home);return}
 if(a==='again'){curtain(()=>{setLevel(level);newGame()});return}
 const n=level+1;if(!linNext(level)||prog.unlocked<n)return;
 rodeAdd(n);ensureFull(n,()=>ride(()=>{loadScene(n);setLevel(n);newGame();clockHold();$('#time').textContent='0:00'},()=>{clockRun(true);toast(`${LEVELS[n].title}，開始！`,2200)},NEXTINFO[n]&&NEXTINFO[n].ride))};

let FOGV=1;/* 雲：0 舊版、1 變薄（使用者選 B）、2 中間 */
const FOGFN={};/* 2026-11-18：場地外不想用雲的關卡（例如地底洞窟）自己設 FOGFN[關卡]=({X0,X1,Y1,R})=>SVG */
function buildFog(sc){const SC=SCENES[sc],X0=SC.x0,X1=SC.x1,Y1=SC.y1||H;
 if(FOGFN[sc]){let g='';try{g=FOGFN[sc]({X0,X1,Y1,R:mulberry32(5+sc)})}catch(e){console.error(e)}document.getElementById('fogG').innerHTML=g;document.getElementById('lockWall').innerHTML='';return}
 const LT=(window.FOGV??FOGV)===1;
 const puff=(x,y,k,d)=>`<g class="drift" style="--d:${d}s;animation-delay:-${f(Math.random()*d)}s"><g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" fill="#fbf7ef" opacity="${LT?.82:.92}"><circle cx="-60" cy="0" r="40"/><circle cx="-10" cy="-26" r="54"/><circle cx="50" cy="-8" r="44"/><circle cx="96" cy="8" r="30"/><rect x="-100" y="0" width="226" height="38" rx="19"/></g></g>`;
 const FV=[[[0,1],[.38,.93],[1,0]],[[0,.92],[.36,.5],[.6,.12],[.7,0]],[[0,1],[.36,.78],[.55,.35],[.72,0]]][window.FOGV??FOGV],
  gd=(n,x1,x2,y1,y2)=>`<linearGradient id="${n}" x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}">${FV.map(([o,a])=>`<stop offset="${o}" stop-color="#f4ede0" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
 let g=`<defs>${gd('fL',0,1,0,0)+gd('fR',1,0,0,0)+gd('fT',0,0,0,1)+gd('fB',0,0,1,0)}</defs><path d="M-6000,-4000 H8800 V5800 H-6000Z M${X0-295},-295 V${Y1+295} H${X1+295} V-295Z" fill="#f4ede0" fill-rule="evenodd"/><rect x="${X0-300}" y="-300" width="440" height="${Y1+600}" fill="url(#fL)"/><rect x="${X1-140}" y="-300" width="440" height="${Y1+600}" fill="url(#fR)"/><rect x="${X0-300}" y="-300" width="${X1-X0+600}" height="440" fill="url(#fT)"/><rect x="${X0-300}" y="${Y1-140}" width="${X1-X0+600}" height="440" fill="url(#fB)"/>`;
 const R=mulberry32(5+sc),rr=(a,b)=>a+R()*(b-a);
 for(let x=X0-200;x<X1+200;x+=rr(160,240))g+=puff(x,LT?rr(-190,-80):rr(-120,40),rr(.9,1.4),rr(18,30));
 for(let x=X0-200;x<X1+200;x+=rr(170,260))g+=puff(x,LT?rr(Y1+90,Y1+170):rr(Y1,Y1+100),rr(.9,1.4),rr(18,30));
 for(let y=100;y<Y1-100;y+=rr(170,250))g+=puff(X0+(LT?rr(-230,-130):rr(-180,-40)),y,rr(.9,1.3),rr(18,30))+puff(X1+(LT?rr(130,230):rr(40,180)),y,rr(.9,1.3),rr(18,30));
 [[X0-80,-60],[X1+80,-60],[X0-80,Y1+80],[X1+80,Y1+80]].forEach(([x,y])=>g+=puff(x,y,1.8,26));
 document.getElementById('fogG').innerHTML=g;document.getElementById('lockWall').innerHTML='';
}
/* ================= scenes, world map, hay-cart ride ================= */
/* 每一關的場景範圍 SCENES[關卡]={x0,x1,y1?,c} 和 scatter 區域清單 SCREG[關卡]：各關檔案自己設 */
const SCENES={};
const SCREG={};
let scene=0;
/* 每關只畫自己用到的範圍，避免手機繪圖記憶體不夠而破圖、閃爍 */
function sizeCanvas(n){const SC=SCENES[n],m=SC.y1?220:300,x=SC.x0-m,y=-m,w=SC.x1-SC.x0+2*m,h=(SC.y1||H)+2*m;
 ['bgSvg','fgSvg','fogSvg'].forEach(id=>{const e=document.getElementById(id);e.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);Object.assign(e.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})})}
/* 音符（art.js noteM，class nt）如果被上層的左右翻轉鏡像了，就在原地再翻一次，讓符桿永遠在右邊（2026-11-18g 使用者：對話框的音符畫反了） */
function fixNotes(root){if(!root)return;root.querySelectorAll('.nt').forEach(g=>{const P=g.parentNode,m=P&&P.getCTM&&P.getCTM();if(!m)return;const [x,y]=(g.dataset.p||'0,0').split(',').map(Number);
 g.setAttribute('transform',m.a*m.d-m.b*m.c<0?`translate(${x+9},${y}) scale(-1,1)`:`translate(${x},${y})`)})}
function loadScene(n){if(scene===n)return;scene=n;SCN=n;NGHOOKS.forEach(h=>{try{h(0)}catch(e){console.error(e)}}); /* 換場景時先清掉上一個場景的動態圖層 */ROADS.length=0;sizeCanvas(n);sprites.length=0;occ.fill(0);
 for(let j=0;j<GR;j++)for(let i=0;i<GC;i++)wat[j*GC+i]=isWater(i*CELL+CELL/2,j*CELL+CELL/2)?1:0;rng=mulberry32(77+n*101);
 items=[];fakes=[];itemsL.innerHTML='';
 $('#bg').innerHTML=buildScene(n);
 fixNotes($('#bg'));
 spEls=[...document.querySelectorAll('#bg .sp')].map(el=>({el,x:+el.dataset.x,y:+el.dataset.y,on:false}));
 buildFog(n)}
/* 後面關卡的主題物件，每局隨機借幾種放進前面已玩過的關卡 */
/* 後面關卡的主題物件，每局隨機借幾種放進前面已玩過的關卡：BORROW[後面的關卡]，各關檔案自己設 */
const BORROW={};
let borrowed=[];
function typesFor(n){const own=LEVELS[n].types||[],all=LEVELS.slice(1).flatMap(L=>L.types||[]);borrowed=[];
 const cands=[];for(let m=n+1;m<=prog.unlocked;m++)(BORROW[m]||[]).forEach(([id,map])=>{if(map[n])cands.push({...all.find(t=>t.id===id),regions:map[n]})});
 if(!cands.length)return own;
 borrowed=shuffle(cands).slice(0,Math.min(cands.length,prog.unlocked-n>=2?3:2));
 const slots=shuffle(own.map((t,i)=>i).filter(i=>own[i].id!=='fish')).slice(0,borrowed.length),out=own.slice();
 slots.forEach((i,k)=>out[i]=borrowed[k]);return out}
function bestOf(n){let b=null;try{b=parseFloat(localStorage.getItem('townhunt-best-L'+n))}catch(_){}return b}
function starsOf(n){try{return +localStorage.getItem('townhunt-stars-L'+n)||0}catch(_){return 0}}
const MAPSW='#cfc98a'; /* 冒險地圖西南角（之後做沙漠）的底色 */
/* 冒險地圖：北方雪國（2026-11-17，使用者看 A～C 選 A「往西北斜上」；U>=11 才畫）。
   預留位置：第 11 關雪橇犬驛站 (196,-14)、第 12 關冰湖雪祭 (96,-66)（冰湖 NLAKE）、第 13 關極光山頂 (10,-128)（最高的山 NPEAK）。各關的節點、路線畫在自己的 mapHook。 */
const NSPOT=[[196,-14],[96,-66],[10,-128]],NLAKE=[110,-58,46,20],NPEAK=[10,-128,40,62];
let NWO=0,NEO=0; /* 2026-11-24k 使用者：地圖往東加寬（綠島）之後，右上角也要是雪地 */
function northMap(P,ink){const R=mulberry32(5151);let g='';
 g+=`<path d="M${-120-NWO},-170 H${342+NEO} V${NEO?100:104} Q${NEO?380:300},94 ${NEO?340:260},100 Q300,94 260,100 Q200,90 140,100 Q80,90 20,100 Q-40,92 ${-120-NWO},100Z" fill="#eaf0ee"/>`;
 g+=`<path d="M-120,-138 Q-40,-158 40,-138 T200,-140 T342,-138${NEO?` T${342+NEO},-138`:''}" fill="none" stroke="#9fe3bf" stroke-width="10" opacity=".45"/><path d="M-120,-126 Q-20,-144 80,-126 T260,-128 T342,-122${NEO?` T${342+NEO},-124`:''}" fill="none" stroke="#c7a6ea" stroke-width="6" opacity=".35"/>`;
 const mt=(x,y,w,h)=>P(`M${x-w},${y} L${x},${y-h} L${x+w},${y}Z`,'#d7dfe2',1.6)+`<path d="M${x},${y-h} L${x+w},${y} L${x+w*.25},${y}Z" fill="#b9c6cc" opacity=".9"/>`+P(`M${f(x-w*.4)},${f(y-h*.6)} L${x},${f(y-h)} L${f(x+w*.4)},${f(y-h*.6)} L${f(x+w*.16)},${f(y-h*.5)} L${x},${f(y-h*.64)} L${f(x-w*.16)},${f(y-h*.5)}Z`,'#fbf9f3',1.2);
 [[-90,-104],[-40,-110],[70,-112],[130,-106],[190,-112],[250,-104],[310,-110]].forEach(([x,y])=>g+=mt(x,y,30,f(40+R()*14)));
 if(NEO){const R3=mulberry32(5252);[[370,-106],[420,-112]].forEach(([x,y])=>g+=mt(x,y,30,f(40+R3()*14)));[[360,-40],[372,-30],[350,-24],[400,-60],[412,-50],[392,-46],[430,10],[418,22],[440,30],[380,40],[366,52]].forEach(([x,y])=>g+=P(`M${x-6},${y} L${x},${y-15} L${x+6},${y}Z`,'#3f5d48',1.2)+`<path d="M${x-3},${y-8} L${x},${y-15} L${x+3},${y-8}" fill="#fbf9f3" stroke="${ink}" stroke-width="1"/>`)} /* 東邊多出來的雪地：兩座雪山＋幾棵雪松（另外的亂數，原本的樹位置不變） */
 {const[x,y,w,h]=NPEAK;g+=mt(x,y+34,w+12,h+44)}
 {const[x,y,rx,ry]=NLAKE;g+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#bfe0ea" stroke="${ink}" stroke-width="1.6"/><path d="M${x-rx*.5},${y-3} l10,4 l8,-5 M${x+rx*.1},${y+5} l9,-3 l7,4" fill="none" stroke="#fff" stroke-width="1.4"/>`}
 /* 2026-11-23 繪本風：雪地不畫波浪線（R() 照樣跑完，後面的樹位置不變） */for(let i=0;i<40;i++){R();R()}
 const away=(x,y)=>NSPOT.every(([a,b])=>Math.hypot(a-x,b-y)>30)&&Math.hypot((x-NLAKE[0])/(NLAKE[2]+10),(y-NLAKE[1])/(NLAKE[3]+10))>1&&!(x>200&&x<275&&y>15);
 let tr=[];for(let c=0;c<40&&tr.length<70;c++){const cx=-100+R()*420,cy=-96+R()*120;if(!away(cx,cy))continue;for(let k=0;k<9;k++){const x=cx+(R()-.5)*44,y=cy+(R()-.5)*26;if(away(x,y))tr.push([x,y,.75+R()*.35])}}
 tr.sort((a,b)=>a[1]-b[1]).forEach(([x,y,s])=>g+=P(`M${f(x-6*s)},${f(y)} L${f(x)},${f(y-15*s)} L${f(x+6*s)},${f(y)}Z`,'#3f5d48',1.2)+`<path d="M${f(x-3*s)},${f(y-8*s)} L${f(x)},${f(y-15*s)} L${f(x+3*s)},${f(y-8*s)}" fill="#fbf9f3" stroke="${ink}" stroke-width="1"/>`);
 return g}
function renderMap(){const U=prog.unlocked,ink='#2b2420',FN='Huninn,PingFang TC,Noto Sans TC,sans-serif',R=mulberry32(4242);
 const NO=MAPNODES.some(m=>m.north&&isOpen(m.n))?170:0,WO=MAPNODES.some(m=>m.west&&isOpen(m.n))?80:0,EO=MAPNODES.some(m=>m.east&&isOpen(m.n))?(MAPNODES.some(m=>m.east===2&&isOpen(m.n))?190:110):0;/* 2026-12-09 東邊第二層（豐收祭，map.east:2）去得了，再往東加寬到 190 */NWO=WO;NEO=EO;/* 2026-11-20 使用者：一開始地圖約略正方形——西邊只到森林（櫻花山城或西邊的關卡去得了才往西長出空地），南邊只露一點海（第 5 關去得了才多出海、放海島）；沙漠去得了之前西南角是海 */const W6=isOpen(6)||WO>0,DS=isOpen(11),SWL=DS||W6,/* 2026-11-25k 使用者：西南角那塊地在櫻花山城出現時就長出來（不要等沙漠才從海變陸地） */CS=(prog.unlocked>=5||EO>0||DS)?0:62;const WOx=W6?WO:WO-76;/* 2026-11-18 map 有 east:true 的關卡（綠島）去得了，地圖往東加寬 110 *//* 2026-11-18 地圖可以拖曳縮放之後：map 有 west:true 的關卡（櫻花參道、滑沙場、金字塔）去得了，地圖往西加寬 80（櫻花山城左邊的名牌、沙漠一區）。11-17d 原本是 200 */ /* 2026-11-17 北方雪國：addLevel 的 map 加 north:true 的關卡「去得了」之後，地圖往北長高 170；之前維持原本大小（11-17b 起不再寫死第 11 關） */
 const P=(d,fill,sw=1.6,extra='')=>`<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
 let g=`<svg viewBox="${-120-WOx} ${-NO} ${462+WOx+EO} ${430-CS+NO}" role="img" aria-label="冒險地圖"><defs><clipPath id="mapClip"><path d="${NO?`M${-102-WOx},-144 Q110,-154 ${324+EO},-142 Q${334+EO},130 ${322+EO},${406-CS} Q110,${416-CS} ${-100-WOx},${406-CS} Q${-110-WOx},130 ${-102-WOx},-144Z`:`M${-102-WOx},26 Q110,16 ${324+EO},28 Q${332+EO},220 ${322+EO},${406-CS} Q110,${416-CS} ${-100-WOx},${406-CS} Q${-108-WOx},220 ${-102-WOx},26Z`}"/></clipPath>
 <radialGradient id="mapVig" cx="50%" cy="50%" r="${WO?76:62}%"><stop offset="70%" stop-color="#f1e2bf" stop-opacity="0"/><stop offset="100%" stop-color="#e8d3a5" stop-opacity=".85"/></radialGradient></defs>`;
 // parchment
 g+=`<path id="mapParch" d="${NO?`M${-110-WOx},-156 Q-40,-166 40,-158 Q140,-168 262,-160 Q${320+EO},-164 ${334+EO},-150 Q${342+EO},-40 ${332+EO},80 Q${340+EO},200 ${332+EO},300 Q${342+EO},360 ${330+EO},${416-CS} Q250,${426-CS} 140,${418-CS} Q20,${428-CS} ${-106-WOx},${418-CS} Q${-118-WOx},320 ${-110-WOx},220 Q${-116-WOx},30 ${-112-WOx},-60 Q${-114-WOx},-120 ${-110-WOx},-156Z`:`M${-110-WOx},14 Q-40,4 40,12 Q140,2 262,10 Q${320+EO},6 ${334+EO},20 Q${340+EO},120 ${332+EO},220 Q${342+EO},330 ${330+EO},${416-CS} Q250,${426-CS} 140,${418-CS} Q20,${428-CS} ${-106-WOx},${418-CS} Q${-118-WOx},320 ${-110-WOx},220 Q${-116-WOx},110 ${-110-WOx},14Z`}" fill="#f1e2bf" stroke="${ink}" stroke-width="2.5"/>`;
 g+=`<g clip-path="url(#mapClip)">`;
 /* (撕邊在最後畫，見 tornEdge) */
 // land
 g+=`<rect x="${-120-WOx}" y="${-NO}" width="${462+WOx+EO}" height="${430+NO}" fill="#c6cb8c"/>`;
 /* 2026-11-11 地圖向西加寬 120（櫻花山城在西邊）；西南角留陸地（之後做沙漠）。西邊的亂數用 R2，東邊原本的圖案不變 */
 const R2=mulberry32(4343);
 if(SWL)g+=`<path d="M${-120-WOx},300 H-4 Q-20,360 -14,430 H${-120-WOx}Z" fill="${MAPSW}"/>`;
 // grass texture
 let tf='';for(let i=0;i<70;i++){const x=20+R()*300,y=130+R()*160;tf+=`M${f(x)},${f(y)} q2,-2.6 4,0 q2,2.6 4,0 `}g+=`<path d="${tf}" fill="none" stroke="#9aa361" stroke-width="1.1" stroke-linecap="round"/>`;   /* 2026-11-21w 繪本風：草地的 ^ 改成小波浪草線 */
 // foothills
 g+=P((WO?`M${-120-WOx},118 Q${-120-WOx*.6},100 ${-120-WOx*.3},116 Q-150,104 -120,122`:'M-120,122')+' Q-92,102 -62,116 Q-30,100 0,128 Q30,104 64,120 Q96,98 132,118 Q170,96 206,116 Q242,96 276,114 Q310,100 '+(342+EO)+',118 V0 H'+(-120-WOx)+'Z','#93a35e',1.6);
 if(NO)g+=northMap(P,ink);
 // mountains back row
 const mt=(x,y,w,h,c1,c2,snow)=>{let s=P(`M${x-w},${y} L${x},${y-h} L${x+w},${y}Z`,c1,1.7)+`<path d="M${x},${y-h} L${x+w},${y} L${x+w*.25},${y}Z" fill="${c2}" opacity=".9"/>`;
  if(snow)s+=P(`M${x-w*.32},${y-h*.68} L${x},${y-h} L${x+w*.32},${y-h*.68} L${x+w*.14},${y-h*.6} L${x},${y-h*.72} L${x-w*.14},${y-h*.6}Z`,'#fbf7ef',1.3);return s};
 if(WO){for(let x=-150;x>-120-WOx+20;x-=58)g+=mt(x,95,30,50+(Math.abs(x)%7),'#b3b8b2','#959c98',1);for(let x=-176;x>-120-WOx+20;x-=62)g+=mt(x,112,28,42,'#8e9a72','#76835c',0)}
 [[-76,94,32,56],[-16,96,30,52],[44,96,30,50],[104,94,34,62],[170,90,36,66],[236,94,32,58],[296,96,32,52]].forEach(([x,y,w,h])=>g+=mt(x,y,w,h,'#b3b8b2','#959c98',1));
 [[-104,112,26,40],[-46,112,28,44],[16,112,26,40],[74,112,30,46],[138,110,30,44],[204,112,32,48],[268,112,28,42],[328,112,26,40]].forEach(([x,y,w,h])=>g+=mt(x,y,w,h,'#8e9a72','#76835c',0));
 // west forest
 const tree0=(x,y,s)=>`<path d="M${f(x)},${f(y)} v5" stroke="${ink}" stroke-width="1.6"/>`+P(`M${f(x-7*s)},${f(y)} L${f(x)},${f(y-16*s)} L${f(x+7*s)},${f(y)}Z`,'#5f7a3f',1.3)+P(`M${f(x-5*s)},${f(y-7*s)} L${f(x)},${f(y-20*s)} L${f(x+5*s)},${f(y-7*s)}`,'#6f8a48',1.2);
 /* 2026-11-21w 繪本風：針葉樹（右側陰影）和圓葉樹混著（每 4 棵 1 棵圓葉） */let TRN=0;const tree=(x,y,s)=>(TRN++%4===3?MAPC.round(x,y+1,s*.82):MAPC.pine(x,y+1,s*.82));
 let tr=[];for(let i=0;i<26;i++)tr.push([22+R()*44,138+R()*150,.8+R()*.4]);[[300,140],[316,170],[308,262],[90,270],[196,282]].forEach(([x,y])=>tr.push([x,y,.9]));
 for(let i=0;i<9;i++)tr.push([-114+R2()*108,126+R2()*24,.75+R2()*.35]);for(let i=0;i<4;i++)tr.push([-14+R2()*26,222+R2()*40,.8+R2()*.3]);
 let tw='';for(let i=0;i<26;i++){const x=-110+R2()*104,y=220+R2()*70;tw+=`M${f(x)},${f(y)} q2,-2.6 4,0 q2,2.6 4,0 `}g+=`<path d="${tw}" fill="none" stroke="#9aa361" stroke-width="1.1" stroke-linecap="round"/>`;
 if(!W6){const R5=mulberry32(6161);for(let i=0;i<22;i++)tr.push([-44+R5()*66,132+R5()*150,.8+R5()*.4])}/* 西邊還沒開：左邊緣是森林 */tr.sort((a,b)=>a[1]-b[1]).forEach(([x,y,s])=>g+=tree(x,y,s));
 // coast + sea
 if(!SWL){const L=-130-WOx;/* 沙漠還沒去之前：海一路延伸到西邊 */g+=`<path d="M${L},430 V290 Q-60,282 0,288 Q20,290 40,294 Q100,284 170,298 Q250,312 ${342+EO},290 V430Z" fill="#e8d6a4"/>`;g+=P(`M${L},440 V300 Q-60,292 0,298 Q20,300 40,304 Q100,294 170,306 Q250,320 ${342+EO},298 V440Z`,'#9cc6bd',2);g+=`<path d="M${L},310 Q-60,302 0,308 Q22,312 46,314 Q100,304 170,316 Q250,330 ${342+EO},308" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-dasharray="10 8" opacity=".8"/>`;g+=`<path d="M-80,356 q7,-4 14,0 q7,4 14,0 M-20,392 q7,-4 14,0 q7,4 14,0" fill="none" stroke="#fffaf0" stroke-width="1.8" stroke-linecap="round"/>`}else{g+=`<path d="M-26,430 Q-30,366 -12,326 Q2,298 40,294 Q100,284 170,298 Q250,312 ${342+EO},290 V430Z" fill="#e8d6a4"/>`;
 g+=P('M-12,440 Q-16,370 0,334 Q12,310 40,304 Q100,294 170,306 Q250,320 '+(342+EO)+',298 V440Z','#9cc6bd',2);
 g+=`<path d="M4,430 Q2,372 12,344 Q22,320 46,314 Q100,304 170,316 Q250,330 ${342+EO},308" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-dasharray="10 8" opacity=".8"/>`;
 }
 g+=`<path d="M60,350 q7,-4 14,0 q7,4 14,0 M150,366 q7,-4 14,0 q7,4 14,0 M110,394 q7,-4 14,0 q7,4 14,0 M220,388 q7,-4 14,0 q7,4 14,0 M270,350 q7,-4 14,0 q7,4 14,0" fill="none" stroke="#fffaf0" stroke-width="1.8" stroke-linecap="round"/>`;
 if(EO){const R3=mulberry32(5151);[[356,94,34,60],[412,92,34,56]].forEach(([x,y,w,h])=>g+=mt(x,y,w,h,'#b3b8b2','#959c98',1));[[362,112,28,44],[420,112,28,44]].forEach(([x,y,w,h])=>g+=mt(x,y,w,h,'#8e9a72','#76835c',0));let te=[];for(let i=0;i<14;i++)te.push([346+R3()*104,134+R3()*150,.8+R3()*.4]);te.sort((a,b)=>a[1]-b[1]).forEach(([x,y,s])=>g+=tree(x,y,s));let tw3='';for(let i=0;i<16;i++){const x=346+R3()*100,y=150+R3()*130;tw3+=`M${f(x)},${f(y)} q2,-2.6 4,0 q2,2.6 4,0 `}g+=`<path d="${tw3}" fill="none" stroke="#9aa361" stroke-width="1.1" stroke-linecap="round"/>`;g+=`<path d="M344,372 q7,-4 14,0 q7,4 14,0 M400,350 q7,-4 14,0 q7,4 14,0 M380,396 q7,-4 14,0 q7,4 14,0 M436,380 q7,-4 14,0 q7,4 14,0" fill="none" stroke="#fffaf0" stroke-width="1.8" stroke-linecap="round"/>`}
 // river
 /* 2026-11-20 使用者：河流跟山、跟海的交接不要有邊界感 → 拿掉黑框，用淡一點的河岸色；河口那段只畫水色、伸進海裡蓋住海岸線 */g+=`<path d="M150,108 Q136,150 150,196 Q166,246 176,296" fill="none" stroke="#7aa89b" stroke-width="8" stroke-linecap="round"/><path d="M150,108 Q136,150 150,196 Q166,246 179,314" fill="none" stroke="#9cc6bd" stroke-width="5.6" stroke-linecap="round"/>`;
 // birds
 g+=`<path d="M200,150 q4,-4 8,0 q4,-4 8,0 M222,140 q3,-3 6,0 q3,-3 6,0 M86,150 q3,-3 6,0 q3,-3 6,0" fill="none" stroke="${ink}" stroke-width="1.3"/>`+MAPC.birds(30,40,.9)+MAPC.birds(250,26,.8)+MAPC.birds(140,330,.9);   /* 繪本風：天空和海上多幾隻小鳥 */
 [...MAPHOOKS].sort((a,b)=>(a.z??2)-(b.z??2)).forEach(h=>{g+=h({U,P,ink,FN,f,open:isOpen})});
 // vignette
 g+=`<rect x="${-120-WOx}" y="${-NO}" width="${462+WOx+EO}" height="${430-CS+NO}" fill="url(#mapVig)" pointer-events="none"/></g>`; /* 暈影不能擋住地點的點擊 */
 g+=`<path d="${NO?`M${-96-WOx},-140 Q110,-150 ${318+EO},-138 Q${328+EO},130 ${316+EO},${400-CS} Q110,${410-CS} ${-94-WOx},${400-CS} Q${-104-WOx},130 ${-96-WOx},-140Z`:`M${-96-WOx},30 Q110,20 ${318+EO},32 Q${326+EO},220 ${316+EO},${400-CS} Q110,${410-CS} ${-94-WOx},${400-CS} Q${-102-WOx},220 ${-96-WOx},30Z`}" fill="none" stroke="#a8916a" stroke-width="1.2" stroke-dasharray="4 5"/>`;
 g+='<g pointer-events="none">';MAPTOP.forEach(h=>{g+=h({U,P,ink,FN,f,open:isOpen})});g+='</g>'; /* 畫在暈影上面的東西（例如秘境的光圈） */
 /* 2026-11-18 大區名牌（遠看才顯示，放大後換成各關名字）：levels.js 用 addRegion 登記 */
 g+='<g pointer-events="none">';MAPREGIONS.forEach(r=>{if(!r.ids.some(isOpen))return;g+=`<g class="rlab" data-t="translate(${r.x},${r.y})" transform="translate(${r.x},${r.y})"><text y="5" text-anchor="middle" font-size="14" letter-spacing="3" fill="#5a3d22" stroke="#f8eed6" stroke-width="5" stroke-linejoin="round" paint-order="stroke" font-family="${FN}">${r.name}</text></g>`});g+='</g>';
 // compass
 g+=`<g transform="translate(58,${368-CS*.45})"><circle r="20" fill="#f1e2bf" stroke="${ink}" stroke-width="2"/><circle r="15" fill="none" stroke="#c9b48a" stroke-width="1"/><path d="M0,-17 L5,0 L0,17 L-5,0Z" fill="#a8461f" stroke="${ink}" stroke-width="1.4"/><path d="M-17,0 L0,-4 L17,0 L0,4Z" fill="#e8dcc0" stroke="${ink}" stroke-width="1.1"/><text x="0" y="-24" text-anchor="middle" font-size="11" fill="${ink}" font-family="${FN}">北</text></g>`;
 // here pin
 const here=HERE[level]||[100,150];
 /* 2026-11-21w 你在這裡＝紅色封蠟章（邊緣不規則、中間壓一顆星），輕輕上下浮 */
 {let wd='';for(let i=0;i<18;i++){const t=i/18*Math.PI*2,rr=12+(i%3?1.2:-.6)+(i%5?0:1.4);wd+=(i?'L':'M')+f(Math.cos(t)*rr)+','+f(-10+Math.sin(t)*rr)}
 g+=`<g class="mpin" data-t="translate(${here[0]},${here[1]})" transform="translate(${here[0]},${here[1]})" pointer-events="none"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="1.8s" repeatCount="indefinite"/><ellipse cx="1.5" cy="4" rx="10" ry="3" fill="#000" opacity=".18"/>`+P(wd+'Z','#b3342a',1.8)+`<circle cy="-10" r="8" fill="#c94a3c" stroke="#8e2a20" stroke-width="1.4"/><path d="M0,-15.5 L1.7,-11.8 L5.6,-11.4 L2.6,-8.8 L3.5,-5 L0,-7 L-3.5,-5 L-2.6,-8.8 L-5.6,-11.4 L-1.7,-11.8Z" fill="#f2b8a8" stroke="#8e2a20" stroke-width=".9"/><path d="M-6,-16 Q-3,-19 2,-18.5" fill="none" stroke="#f6d0c4" stroke-width="1.4" stroke-linecap="round"/></g></g>`}
 g+='</svg>';
 $('#mapSvg').innerHTML=g;tornEdge();MAPVB={x:-120-WOx,y:-NO,w:462+WOx+EO,h:430-CS+NO};
 /* 各關名牌加上 mlab（縮放時保持看得清楚）；屬於大區的關卡，遠看時名牌藏起來 */
 document.querySelectorAll('#mapSvg .mnode').forEach(m=>{const n=+m.dataset.n;if(MAPREGIONS.some(r=>r.ids.includes(n)))m.classList.add('inreg');
  m.querySelectorAll('g').forEach(e=>{if(e.querySelector(':scope>rect')&&e.querySelector(':scope>text')){e.classList.add('mlab');e.dataset.t=e.getAttribute('transform')||''}})});
 $('#mapSvg').style.aspectRatio='4/3'; /* 2026-12-04 使用者：框固定 寬:高＝4:3，寬度跟著螢幕；地圖比框高的部分自己拖曳看 */   /* 框的比例＝地圖範圍的比例 */
 if($('#mapSvg').clientWidth)mapSetup();
 const OM=openMain();$('#mapSub').textContent=U<=1?`這一關拿到 ${NEED_STARS} 顆星，地圖上就會出現新的路`:linNext(U)?`已走過 ${OM.length} 個地方，下一段路要拿到 ${NEED_STARS} 顆星才會出現`:(FIND_IDS.some(m=>canFind(m)&&sure(m))||SECRET_IDS.some(n=>{const L=LEVELS[n];return L&&sure(n)&&L.hint&&L.hint.length&&!(bestOf(n)>0)&&(!L.cond||L.cond())&&(L.needStars?starsOf(L.home)>=L.needStars:bestOf(L.home)>0)}))/* 2026-12-01 地圖副標：還沒去過、路人會提的秘境也算 */?`已走過 ${OM.length} 個地方。聽說還有沒去過的地方⋯問問頭上有「…」的人吧`:`已走過 ${OM.length} 個地方`;
 /* 2026-11-21w 使用者選明信片（B）＋地點索引（C）的「地圖飛過去、圖釘閃一下」：
    每個大區一排明信片，左右滑；點一張 → 地圖飛到那裡、圖釘閃一下、明信片翻出「出發」；再點一次（或點出發）才出發 */
 const list=OM.filter(n=>SCENES[n]).concat(SECRET_IDS.filter(n=>secretSeen(n)&&MAPNODES.find(x=>x.n===n)));
 const GL=[],GM=new Map();list.sort((a,b)=>a-b).forEach(n=>{const g=groupOf(n);if(!GM.has(g)){GM.set(g,[]);GL.push(g)}GM.get(g).push(n)});
 GL.sort((a,b)=>(a===SECGRP)-(b===SECGRP)||(a===OTHGRP)-(b===OTHGRP));
 /* 現在這一關的那一組排最前面 */
 {const hg=groupOf(level),k=GL.indexOf(hg);if(k>0){GL.splice(k,1);GL.unshift(hg)}}
 const PCOL=['#f3e3c3','#e3eedb','#dbe7f0','#f5dde0','#efe6cf','#f5e6c0','#e6dff4','#e2ecef'];
 let cards='';GL.forEach((g,gi)=>{const ns=GM.get(g),sum=ns.reduce((a,n)=>a+Math.min(3,starsOf(n)),0),sec=g===SECGRP;
  cards+=`<div class="pgrp${sec?' secret':''}"><div class="pgh"><b>${g.ic||''} ${g.name}</b><small>${ns.length} 個地方 · ${starSvg(true,13)} ${sum}/${ns.length*3}${ns.length>2?' · 滑動看更多 ›':''}</small></div><div class="prow">`;
  ns.forEach((n,i)=>{const m=MAPNODES.find(x=>x.n===n),b=bestOf(n),st_=starsOf(n),here=n===level;
   cards+=`<button class="pcd${here?' here':''}${sec?' secret':''}" data-n="${n}" style="--rt:${(i%2?1.4:-1.4)}deg;--pc:${sec?'#e6dff4':PCOL[gi%PCOL.length]}" aria-label="${m.name}${here?'（你在這裡）':''}">${here?'<span class="here-tag">你在這裡</span>':''}<span class="pic">${CARDPV[n]?CARDPV[n]():NEXTINFO[n]&&NEXTINFO[n].pv?NEXTINFO[n].pv():`<span class="pe">${m.ic||g.ic||'📍'}</span>`}<span class="pst">${[0,1,2].map(k=>starSvg(k<st_,13)).join('')}${COL.b&&COL.b[n]?starSvg(true,13,'#7fc45a'):''}</span></span><span class="nm">${m.name}</span><small>${b?'最佳 '+fmt(b):(sec?'秘境':'還沒完成')}</small><span class="go">出發 ›</span></button>`});
  cards+=`</div></div>`});
 $('#mapCards').innerHTML=cards;
 /* 2026-11-21w 使用者：明信片的圖不要自己重畫，用關卡原本的圖——有「下一站預告圖」（NEXTINFO.pv，每關自己的場景）就用它；
    沒有的（第 1 關）從冒險地圖上剪那一關的地標小圖（拿掉名牌） */
 document.querySelectorAll('#mapCards .pcd').forEach(el=>{const pic=el.querySelector('.pic');if(!pic||!pic.querySelector('.pe'))return;const art=nodeArt(+el.dataset.n);if(art){pic.querySelector('.pe').remove();pic.insertAdjacentHTML('afterbegin',art)}});
 document.querySelectorAll('#mapSvg .mnode').forEach(el=>el.onclick=()=>goLevel(+el.dataset.n));
 document.querySelectorAll('#mapCards .pcd').forEach(el=>el.onclick=e=>{const n=+el.dataset.n;
  if(el.classList.contains('sel')||e.target.classList.contains('go')){goLevel(n);return}
  document.querySelectorAll('#mapCards .pcd.sel').forEach(x=>x.classList.remove('sel'));el.classList.add('sel');cardToTop(el);mapFly(n)});
 /* 2026-11-21w 使用者：電腦上明信片左右滑不動 → 滑鼠可以按住拖曳（移動超過 5px 才算拖，不會誤點）；Shift＋滾輪或觸控板左右滑也能捲（一般上下滾輪不攔，才不會卡住整頁捲動） */
 document.querySelectorAll('#mapCards .prow').forEach(row=>{let d=null;
  row.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;d={x:e.clientX,sl:row.scrollLeft,id:e.pointerId,on:false}});
  row.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x;if(!d.on&&Math.abs(dx)>5){d.on=true;row.classList.add('drag');try{row.setPointerCapture(d.id)}catch(_){}}if(d.on){row.scrollLeft=d.sl-dx;e.preventDefault()}});
  const end=()=>{if(!d)return;const was=d.on;d=null;if(was)setTimeout(()=>row.classList.remove('drag'),0)};row.addEventListener('pointerup',end);row.addEventListener('pointercancel',end);row.addEventListener('lostpointercapture',end);
  row.addEventListener('wheel',e=>{if(row.scrollWidth<=row.clientWidth+2)return;const v=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:(e.shiftKey?e.deltaY:0);if(!v)return;const before=row.scrollLeft;row.scrollLeft+=v;if(row.scrollLeft!==before)e.preventDefault()},{passive:false})});
}
/* 2026-11-21w 羊皮紙撕邊：沿著羊皮紙外框取點，挖出一個個小三角缺口（缺口填地圖框的底色，兩邊描墨線） */
function tornEdge(){const svg=document.querySelector('#mapSvg svg'),pa=svg&&svg.querySelector('#mapParch');if(!pa||!pa.getTotalLength)return;
 let L;try{L=pa.getTotalLength()}catch(_){return}if(!L)return;const bb=pa.getBBox(),cx=bb.x+bb.width/2,cy=bb.y+bb.height/2,R=mulberry32(777);let d='',e='';
 for(let s_=6;s_<L-6;s_+=10+R()*22){if(R()<.35)continue;const p=pa.getPointAtLength(s_),q=pa.getPointAtLength(Math.min(L,s_+1));let tx=q.x-p.x,ty=q.y-p.y;const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
  let nx=-ty,ny=tx;if((cx-p.x)*nx+(cy-p.y)*ny<0){nx=-nx;ny=-ny}const w=2.2+R()*3.4,dp=2.4+R()*4.2,o=(R()-.5)*3;
  const a=[p.x-tx*w,p.y-ty*w],b=[p.x+tx*w,p.y+ty*w],c=[p.x+nx*dp+tx*o,p.y+ny*dp+ty*o];
  d+=`M${f(a[0]-nx)},${f(a[1]-ny)} L${f(c[0])},${f(c[1])} L${f(b[0]-nx)},${f(b[1]-ny)}Z `;e+=`M${f(a[0])},${f(a[1])} L${f(c[0])},${f(c[1])} L${f(b[0])},${f(b[1])} `}
 const NS='http://www.w3.org/2000/svg',g=document.createElementNS(NS,'g');g.setAttribute('pointer-events','none');
 g.innerHTML=`<path d="${d}" fill="#fbf3e2" stroke="none"/><path d="${e}" fill="none" stroke="#2b2420" stroke-width="1.3" stroke-linejoin="round"/>`;svg.appendChild(g)}
/* 2026-11-21w 使用者：點了明信片不要跳回最上面 → 那張明信片所屬大區的標題捲到剛好在凍結窗格（表頭＋地圖）下緣；
   已經是最下面幾張、捲不上去時就停在最下面（整張卡片一定看得到）；同一排裡也左右捲到看得到 */
function cardToTop(el){const pc=el.closest('.mapc'),top=pc&&pc.querySelector('.mtop'),row=el.closest('.prow');if(!pc||!top)return;
 try{if(row){const rl=el.offsetLeft-row.offsetLeft-10;if(rl<row.scrollLeft||rl+el.offsetWidth+20>row.scrollLeft+row.clientWidth)row.scrollTo({left:Math.max(0,rl),behavior:'smooth'})}
  const hd=(el.closest('.pgrp')&&el.closest('.pgrp').querySelector('.pgh'))||el;   /* 使用者更正：對齊的是這張卡片所屬大區的標題（例如「❄️ 雪山」），不是卡片本身 */
  const want=pc.scrollTop+(hd.getBoundingClientRect().top-top.getBoundingClientRect().bottom)-6;
  pc.scrollTo({top:Math.max(0,Math.min(want,pc.scrollHeight-pc.clientHeight)),behavior:'smooth'})}catch(_){}}
/* 地圖飛到第 n 關的位置、圖釘閃一下（明信片點一下時） */
function nodeArt(n){const svg=document.querySelector('#mapSvg svg'),node=svg&&svg.querySelector(`.mnode[data-n="${n}"]`);if(!node)return '';
 const hid=[...node.querySelectorAll('.mlab,text')];hid.forEach(e=>e.style.display='none');let bb;try{bb=node.getBBox()}catch(_){}hid.forEach(e=>e.style.display='');if(!bb||!bb.width)return '';
 const c=node.cloneNode(true);c.querySelectorAll('.mlab,text,animate,animateTransform').forEach(e=>e.remove());c.removeAttribute('class');c.removeAttribute('data-n');
 const pad=4,w=bb.width+pad*2,h=bb.height+pad*2,W=Math.max(w,h*120/84),H_=W*84/120;
 return `<svg viewBox="${f(bb.x+bb.width/2-W/2)} ${f(bb.y+bb.height/2-H_/2)} ${f(W)} ${f(H_)}" aria-hidden="true"><rect x="-999" y="-999" width="3000" height="3000" fill="#cfe0a8"/>${c.outerHTML}</svg>`}
function nodeXY(n){/* 地標的真正中心：那一關地圖小圖（.mnode）裡第一個透明點擊圓的圓心，換算成地圖座標；沒有的話用 HERE */
 const m=MAPNODES.find(x=>x.n===n),svg=MV&&MV.svg;let node=svg&&svg.querySelector(`.mnode[data-n="${n}"]`);
 if(!node&&LEVELS[n]){const L=LEVELS[n],via=L.secret?L.home:(L.find&&!HERE[n]?L.find.from:0);if(HERE[n]&&HERE[n][0]===100&&HERE[n][1]===170)node=svg&&svg.querySelector('.mnode[data-n="17"]')||null;else if(via)node=svg&&svg.querySelector(`.mnode[data-n="${via}"]`)}
 const c=node&&(node.querySelector('circle[fill="transparent"]')||node);
 if(c&&c.getBBox){try{const bb=c.getBBox(),pt=svg.createSVGPoint();pt.x=bb.x+bb.width/2;pt.y=bb.y+bb.height/2;const M=svg.getScreenCTM().inverse().multiply(c.getScreenCTM()),q=pt.matrixTransform(M);if(isFinite(q.x)&&isFinite(q.y))return [q.x,q.y]}catch(_){}}
 return HERE[n]||(m?[m.x,m.y]:null)}
function mapFly(n){const m=MAPNODES.find(x=>x.n===n);if(!m||!MV)return;if(MV.svg.style.transform)mapApply();const p=nodeXY(n),box=$('#mapSvg');if(!p)return;
 
 const k0=MV.k,cx0=MV.cx,cy0=MV.cy,k1=Math.max(MV.kMin*2.2,Math.min(MV.kMax,k0)),t0=performance.now(),D=650;
 const step=t=>{const u=Math.min(1,(t-t0)/D),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;MV.k=k0+(k1-k0)*e;MV.cx=cx0+(p[0]-cx0)*e;MV.cy=cy0+(p[1]-cy0)*e;
  if(u<1){mapMove();requestAnimationFrame(step)}else{mapApply();flash()}};requestAnimationFrame(step);
 function flash(){const NS='http://www.w3.org/2000/svg',old=MV.svg.querySelector('.mflash');if(old)old.remove();const g=document.createElementNS(NS,'g');g.setAttribute('class','mflash');g.setAttribute('transform',`translate(${p[0]},${p[1]})`);g.setAttribute('pointer-events','none');
  g.innerHTML=`<g class="mfp"><path d="M0,0 C-7,-9 -8,-13 -8,-16 A8,8 0 1 1 8,-16 C8,-13 7,-9 0,0Z" fill="#c4473a" stroke="#2b2420" stroke-width="1.6"/><circle cy="-16" r="3" fill="#fffaf0"/></g>`;
  MV.svg.appendChild(g);setTimeout(()=>g.remove(),2600)}}
/* 2026-11-18 使用者：從場景出口出發（找路關卡），就算已經去過也要播過場；在冒險地圖上點地點直接前往，維持第一次才播。
   2026-11-18e：剛過關打開地圖、點的是「下一站」（WINGO），也跟按下一站按鈕一樣播過場 */
/* 2026-12-01e 使用者：委託模式下點關卡就直接開始找（不顯示開始畫面） */
function showStart(){if(TYPES._g){$('#startOv').classList.add('hide');$('#startBtn').onclick();return}$('#startOv').classList.remove('hide')}
function goLevel(n,viaExit){if(!viaExit&&!WINGO&&updNow({a:'go',n}))return;if(BGBUSY){whenReady(()=>goLevel(n,viaExit));return}if(PANO)panoSet(false);TESTN=0;if(LEVELS[n]&&LEVELS[n].secret&&isNewPlace(n)){if(!canDiscover(n)){toast(DAYMSG.replace('<br>',''),4200);return}noteDiscover(n)}if(WINGO&&WINGO===n)viaExit=true;WINGO=0;if(LEVELS[n]&&LEVELS[n].file&&!LEVELS[n].types){ensureFull(n,()=>goLevel(n,viaExit));return}
 if((viaExit||!rodeHas(n))&&NEXTINFO[n]){$('#mapOv').classList.add('hide');mapUnder=[];cloudTick(1);st.running=false;clearInterval(timer);['winOv','startOv'].forEach(id=>$('#'+id).classList.add('hide'));rodeAdd(n);
  ride(()=>{loadScene(n);setLevel(n);newGame();clockHold();$('#time').textContent='0:00'},()=>{clockRun(true);toast(`${LEVELS[n].title}，開始！`,2200)},NEXTINFO[n].ride);return}
 $('#mapOv').classList.add('hide');const under=mapUnder;mapUnder=[];if(n===level&&scene===n&&!st.running&&under.includes('startOv')){setLevel(n);showStart();return}if(n===level&&scene===n&&st.running&&!!(GHOOK.types&&LEVELS[n]&&!LEVELS[n].secret&&GHOOK.types(n))===!!TYPES._g)return; /* 2026-12-01d 委託模式開關之後點同一關：要重新開一局 */cloudTick(1);st.running=false; /* 2026-12-10 使用者：從地圖換關也要記流水帳「離開」（委託模式不會過關、也沒有重新開始，以前整局都沒記到；找路人問路就走的局也是） */clearInterval(timer);$('#winOv').classList.add('hide');
 if(scene!==n){curtain(()=>{loadScene(n);setLevel(n);measure();const c=LEVELS[n].c;view={s:base,tx:SW/2-c[0]*base,ty:SH/2-c[1]*base};clampV();apply();showStart()},'前往'+MAPNODES.find(m=>m.n===n).name+'⋯')}
 else{setLevel(n);showStart()}}
/* 地圖打開時先把底下的開始／過關面板收起來，關地圖再放回去（避免 iPhone 疊圖錯亂） */
let mapUnder=[];
/* ===== 冒險地圖拖曳、縮放（2026-11-18，使用者選 B＋C）=====
   地圖區固定高度，用改 viewBox 的方式拖曳／兩指縮放（向量不會糊）；打開時放大對準「你在這裡」。
   遠看（縮到接近全圖）：屬於大區的關卡藏名牌、顯示大區名（rlab）；放大後顯示各關名字。名牌、圖釘會反向放大，手機上至少約 12px。 */
const MAPREGIONS=[];function addRegion(r){MAPREGIONS.push(r)}
/* 2026-11-21w 卡片分組（地圖下方的關卡卡片、收集冊的分頁）：levels.js 用 addCardGroup({name,ic,ids}) 登記；
   秘境自動放「秘境」組，沒登記的放「其他」。新關卡記得把編號加進某一組。 */
const CARDGROUPS=[];function addCardGroup(g){CARDGROUPS.push(g)}
const CARDPV={};   /* 2026-11-21w 只給明信片用的圖（沒有「下一站預告圖」的關卡，例如第 1 關）：levels.js 設 CARDPV[n]=()=>svg */
const SECGRP={name:'秘境',ic:'🗝️',ids:[]},OTHGRP={name:'其他',ic:'📍',ids:[]};
function groupOf(n){if(LEVELS[n]&&LEVELS[n].secret&&!LEVELS[n].room)return SECGRP; /* 室內小關卡照 addCardGroup 分組（沉船酒館＝海島），不進秘境組 */return CARDGROUPS.find(g=>g.ids.includes(n))||OTHGRP}
let CGOPEN=null;   /* 地圖卡片：打開的組（名字）；一開始打開「現在這一關」那一組 */
let COLTAB=null;   /* 收集冊：選中的分頁 */
const COLOPEN=new Set();   /* 收集冊：展開的關卡 */
let MAPVB=null,MV=null;
function mapSetup(){const box=$('#mapSvg'),svg=box.querySelector('svg');if(!svg||!MAPVB||!box.clientWidth)return;
 const W=box.clientWidth,H_=box.clientHeight,vb=MAPVB,kMin=Math.max(W/vb.w,H_/vb.h),here=HERE[level]||[100,150];
 MV={vb,W,H:H_,kMin,kMax:Math.max(kMin*4,2.6),k:kMin,cx:here[0],cy:here[1]+20,svg,labs:[...svg.querySelectorAll('.mlab,.rlab,.mpin')],ls:0};
 mapApply()}
/* 2026-11-18e：地圖縮放卡卡 → 手指移動時只用 CSS transform 移動「已經畫好的圖」（iPhone 交給 GPU，很順），
   手指放開、停住 0.16 秒、或快露出沒畫到的邊時，才改 viewBox 重畫一次（名牌大小、遠看大區名也只在這時候換）。
   svg 本身比地圖框大 MAPPAD 倍（四邊各多 30%），拖一點點不會露出空白。 */
const MAPPAD=1.6;
function mapClamp(){const m=MV,vb=m.vb;m.k=Math.max(m.kMin,Math.min(m.kMax,m.k));const vw=m.W/m.k,vh=m.H/m.k;
 m.cx=vw>=vb.w?vb.x+vb.w/2:Math.max(vb.x+vw/2,Math.min(vb.x+vb.w-vw/2,m.cx));m.cy=vh>=vb.h?vb.y+vb.h/2:Math.max(vb.y+vh/2,Math.min(vb.y+vb.h-vh/2,m.cy))}
function mapApply(){const m=MV;mapClamp();const vw=m.W*MAPPAD/m.k,vh=m.H*MAPPAD/m.k;
 m.svg.style.transform='';m.C={k:m.k,cx:m.cx,cy:m.cy};
 m.svg.setAttribute('viewBox',`${f(m.cx-vw/2)} ${f(m.cy-vh/2)} ${f(vw)} ${f(vh)}`);
 m.svg.classList.toggle('far',m.k<m.kMin*1.45);
 const ls=Math.max(1,Math.min(1.45,12.5/(11*m.k)));if(Math.abs(ls-m.ls)>.01){m.ls=ls;m.labs.forEach(e=>e.setAttribute('transform',e.dataset.t+` scale(${ls.toFixed(3)})`))}}
/* 手指移動中：只換 transform；快要露出沒畫到的地方（或放太大會糊）才重畫 */
function mapMove(){const m=MV;if(!m.C)return mapApply();mapClamp();const C=m.C,r=m.k/C.k,tx=(C.cx-m.cx)*m.k,ty=(C.cy-m.cy)*m.k,
  half=(MAPPAD/2)*r;/* 已畫好的圖，在螢幕上從中心往外的半寬（以地圖框寬度為 1） */
 if(r>2.2||half<.5+Math.abs(tx)/m.W+.02||half<.5+Math.abs(ty)/m.H+.02)return mapApply();
 m.svg.style.transform=`translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${r.toFixed(4)})`}
function mapZoomAt(x,y,k){const r=$('#mapSvg').getBoundingClientRect(),m=MV,ux=m.cx+(x-r.left-m.W/2)/m.k,uy=m.cy+(y-r.top-m.H/2)/m.k;
 m.k=Math.max(m.kMin,Math.min(m.kMax,k));m.cx=ux-(x-r.left-m.W/2)/m.k;m.cy=uy-(y-r.top-m.H/2)/m.k;mapApply()}
(()=>{const box=document.getElementById('mapSvg');if(!box)return;const pts=new Map();let moved=0,start=null,pinch=null,raf=0;
 let idle=0;const commit=()=>{clearTimeout(idle);if(raf){cancelAnimationFrame(raf);raf=0}MV&&mapApply()};
 const sched=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;MV&&mapMove()});clearTimeout(idle);idle=setTimeout(commit,160)};
 const clear=()=>{const had=pts.size;pts.clear();pinch=null;start=null;if(had&&MV&&MV.svg.style.transform)commit()};
 const reStart=()=>{const p=[...pts.values()][0];start=p?{x:p.x,y:p.y,cx:MV.cx,cy:MV.cy}:null};
 box.addEventListener('pointerdown',e=>{if(!MV)return;if(e.isPrimary){clear();moved=0}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===1)reStart();else if(pts.size===2){const[a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,k:MV.k,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,cx:MV.cx,cy:MV.cy};moved=2}});
 window.addEventListener('pointermove',e=>{if(!MV||!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&pts.size>=2){const[a,b]=[...pts.values()],r=box.getBoundingClientRect(),P0=pinch,ux=P0.cx+(P0.mx-r.left-MV.W/2)/P0.k,uy=P0.cy+(P0.my-r.top-MV.H/2)/P0.k;
   MV.k=Math.max(MV.kMin,Math.min(MV.kMax,P0.k*Math.hypot(a.x-b.x,a.y-b.y)/P0.d));MV.cx=ux-((a.x+b.x)/2-r.left-MV.W/2)/MV.k;MV.cy=uy-((a.y+b.y)/2-r.top-MV.H/2)/MV.k;sched()}
  else if(start){const dx=e.clientX-start.x,dy=e.clientY-start.y;if(!moved&&Math.hypot(dx,dy)>7)moved=1;if(moved){MV.cx=start.cx-dx/MV.k;MV.cy=start.cy-dy/MV.k;sched()}}
  if(moved)box.classList.add('used')});
 const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(MV){reStart();if(!pts.size)commit()}};
 window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
 box.addEventListener('touchend',e=>{if(!e.touches.length)clear()},{passive:true});box.addEventListener('touchcancel',clear,{passive:true});
 document.addEventListener('visibilitychange',clear);
 box.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=0}},true);
 box.addEventListener('wheel',e=>{if(!MV)return;e.preventDefault();mapZoomAt(e.clientX,e.clientY,MV.k*Math.exp(-e.deltaY*.0015))},{passive:false});
 box.addEventListener('dblclick',e=>{if(!MV)return;e.preventDefault();mapZoomAt(e.clientX,e.clientY,MV.k<MV.kMin*1.45?MV.kMin*2:MV.kMin)});
})();
let MAPINVITE=0;
function openMap(){if(updNow({a:'map'}))return;setTimeout(()=>{cloudAsk();cloudSync()},600);if(BGBUSY){whenReady(openMap);return}renderMap();if(MAPINVITE){MAPINVITE=0;$('#mapSub').textContent='今天要去哪裡探險呢？點地圖上的地方，或下面的卡片出發吧！'}mapUnder=['startOv','winOv'].filter(id=>!$('#'+id).classList.contains('hide'));mapUnder.forEach(id=>$('#'+id).classList.add('hide'));$('#mapOv').classList.remove('hide');mapSetup()}
/* 2026-12-26c 過場不卡（使用者：各關過場常常 lag）：以前過場播到 1.1 秒時才搭下一關的場景（loadScene＋newGame），手機要算 1～5 秒，
   這段時間整個畫面停住，動畫就被跳掉了。現在分三段：①蓋上過場的第一格（動畫先暫停、下面三顆小燈在亮）→ 把場景搭好
   ②把場景藏起來（不畫、不跑動畫），過場從頭播到完，中間不做別的事 ③停在最後一格，把場景叫回來、畫好了才淡出。
   小燈用 HTML＋opacity 動畫，搭場景時也會動。svg() 裡自己設的 setTimeout／requestAnimationFrame 會等開始播才執行。 */
function ride(mid,done,kind){const RX=RIDES[kind]||{svg:()=>'',text:'出發⋯',every:1000,tick:()=>{}},el=$('#ride'),ST=window.setTimeout,RF=window.requestAnimationFrame,later=[];let h='';
 window.setTimeout=(fn,ms,...x)=>{later.push(()=>ST(fn,ms,...x));return 0};window.requestAnimationFrame=fn=>{later.push(()=>RF(fn));return 0};
 try{h=RX.svg()}catch(e){console.error(e)}finally{window.setTimeout=ST;window.requestAnimationFrame=RF}
 el.innerHTML=h+`<span>${RX.text}</span><div class="rdots"><i></i><i></i><i></i></div>`;const svgs=[...el.querySelectorAll('svg')].filter(s=>!s.ownerSVGElement),smil=k=>svgs.forEach(s=>{try{k?(s.setCurrentTime(0),s.unpauseAnimations()):s.pauseAnimations()}catch(_){}});
 el.classList.add('on','wait');document.body.classList.add('riding');smil(0); /* 過場時上方 HUD、下方清單先藏起來，畫面比較完整（2026-11-10） */
 const paint=fn=>RF(()=>RF(()=>ST(fn,0)));let gone=0;const once=fn=>{let k=0;const g=()=>{if(k)return;k=1;fn()};paint(g);ST(g,400)}; /* 分頁切到背景時 requestAnimationFrame 會停，用 setTimeout 保底 */
 const play=()=>{if(gone)return;gone=1;el.classList.remove('wait');smil(1);later.forEach(f=>f());window.__PLAY=performance.now();
  let clop=0;const ci=setInterval(()=>{RX.tick(clop++)},RX.every);
  ST(()=>{clearInterval(ci);el.classList.add('hold');smil(0);document.body.classList.remove('rhide');
   once(()=>{el.classList.remove('on');document.body.classList.remove('riding');ST(()=>{el.classList.remove('hold');el.innerHTML='';done&&done()},520)})},RX.ms||4300)}; /* 2026-12-03：RIDES[名稱].ms 可以把過場拉長（第 26 關 7 秒） */
 ST(()=>{document.body.classList.add('rhide');try{mid()}catch(e){console.error(e)}once(play)},560)}

/* ================= 收集冊 ================= */
let COL={i:{},c:{},s:{},b:{}};try{const v=JSON.parse(localStorage.getItem('townhunt-col')||'null');if(v&&v.i)COL={s:{},b:{},...v}}catch(_){}
const saveCol=()=>{try{localStorage.setItem('townhunt-col',JSON.stringify(COL))}catch(_){}};
/* 收集冊不分關卡：同一種物件只記一次（舊的「關卡:id」記錄自動轉回 id） */
Object.keys(COL.i).forEach(k=>{if(k.includes(':')){COL.i[k.split(':')[1]]=1;delete COL.i[k]}});
function colAdd(id){try{if(CL&&CL.lv)CL.f=(CL.f||0)+1}catch(_){}if(!COL.i[id]){COL.i[id]=1;saveCol()}} /* CL.f：這局找到幾個（流水帳「類型」用；主線、秘境、室內都經過這裡） */
function colClover(n){if(!COL.c[n]){COL.c[n]=1;saveCol()}}
function colBonus(n){if(!COL.b[n]){COL.b[n]=1;saveCol()}}
function colStory(n){if(!COL.s[n]){COL.s[n]=1;saveCol()}}
(()=>{const ov=document.createElement('div');ov.className='overlay hide';ov.id='colOv';
 ov.innerHTML=`<div class="pcard colc"><div class="mhead"><div><b>收集冊</b><span id="colSub"></span></div><button class="hb" id="colClose" aria-label="關閉收集冊"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg></button></div><div id="colBody"></div></div>`;
 document.body.appendChild(ov);
 const mb=document.createElement('button');mb.id='colBtn';mb.innerHTML=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 8h6"/></svg><span>收集冊</span>`;
 const mapB=document.getElementById('mapBtn');mapB.parentNode.insertBefore(mb,mapB.nextSibling);
 /* 測試模式專用：快速找到提問的人、目標物、幸運草 */
 [['tBonus','🧪 找隱藏幸運草'],['tClover','🧪 找故事幸運草'],['tHelper','🧪 找幫手'],['tTarget','🧪 找走失的目標'],['tGiver','🧪 找提問的人']].forEach(([id,t])=>{const b=document.createElement('button');b.id=id;b.className='tbtn';b.style.display='none';b.innerHTML=`<span>${t}</span>`;mb.parentNode.insertBefore(b,mb.nextSibling.nextSibling)})})();
function testRing(p){const g=svgEl('g',{},fx),c=svgEl('circle',{cx:p[0],cy:p[1],r:10,fill:'none',stroke:'#d8413a','stroke-width':4},g);anim(1600,k=>{c.setAttribute('r',10+30*(k*3%1));g.setAttribute('opacity',1-k*.7)},()=>g.remove())}
function testGo(p,label){closeMenu();if(!p){toast('這一關沒有'+label,1600);return}const s2=Math.max(view.s,base*1.5);tweenTo(s2,p[0],p[1],600);
 setTimeout(()=>testRing(p),620);toast('🧪 '+label,1400)}
/* 秘境、室內關的故事角色和幸運草記在各自的引擎裡（secret.js、room.js 的 E.testSpot） */
function secGo(k,label){const L=LEVELS[level],E=L&&(L.secret||L.room)&&SECRETS[level];if(!E||!E.testSpot)return false;closeMenu();const r=E.testSpot(k);
 if(r.msg){toast('🧪 '+r.msg,1800);return true}
 if(r.moved){testRing(r.p);toast('🧪 '+label+(r.note||''),1800)}else testGo(r.p,label+(r.note||''));return true}
document.getElementById('tGiver').onclick=()=>{if(secGo('giver','提問的人'))return;const g=storySp.giver;testGo(g&&[g.x,g.y-30],'提問的人')};
document.getElementById('tHelper').onclick=()=>{if(secGo('helper','幫手'))return;const t=storySp.helper;testGo(t&&[t.x,t.y-30],'幫手')};
document.getElementById('tTarget').onclick=()=>{if(secGo('target','走失的目標'))return;const t=storySp.target;testGo(t&&[t.x,t.y-t.h*.4],'走失的目標')};
const cloverGo=(c,nm)=>{if(!c){testGo(null,nm);return}if(c.found){toast(nm+'已經找到了',1400);return}const h=c.host;
 testGo(c.revealed?[c.x,c.y]:[h.x,h.y-h.h*.4],c.revealed?nm:nm+'藏在這個東西後面'+(c.kind==='story'&&!(story&&story.done)?'（要先完成小故事才點得出來）':'（點它）'))};
/* ---- 測試模式：全景（2026-11-18 使用者要求，主線、找路關卡、秘境都能用） ----
   上方 ✓ 旁的按鈕（#panoBtn）開關。全景時：
   - 解開「不能縮小超過開場」的限制，一開始縮到整張剛好放進畫面，可以拖曳、兩指縮放；點畫面不算找東西、計時暫停。
   - 藏起上方列和下方清單，只留上方小工具列（#panoBar）：標記開關、存成圖片、結束。
   - 標記（#panoL，畫在 fgSvg 最上層，大小跟著縮放換算成固定的螢幕大小）：
     橘圈＝還沒找到的物件（拉近才顯示名字）、藍＝提問的人、紅＝走失的目標、綠＝幫手、
     深綠＝幸運草（還沒冒出來時圈它躲的東西）、紫＝新關卡出口；秘境的故事角色也是紫。
   - 存成圖片：把 bgSvg＋fgSvg＋fogSvg 合成一張 SVG 畫到 canvas，跳出圖片（iPhone 長按存到照片）＋下載按鈕。 */
let panoMk=true,panoT=null;
const PANOCSS=document.createElement('style');PANOCSS.textContent=`body.panoOn #hud,body.panoOn #tray,body.panoOn #trayTip,body.panoOn #joy,body.panoOn .zpill{display:none!important}
#panoBar{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 10px);transform:translateX(-50%);z-index:8;display:none;gap:6px;align-items:center;background:var(--paper,#fffaf0);border:2.5px solid #2b2420;border-radius:16px;padding:6px 8px;box-shadow:0 3px 0 rgba(0,0,0,.18);font-size:14px;white-space:nowrap}
body.panoOn #panoBar{display:flex}#panoBar button{height:36px;border:2px solid #2b2420;border-radius:11px;background:#fffaf0;color:#2b2420;font-size:14px;padding:0 10px}#panoBar button.on{background:#f5c842}
#panoLg{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 62px);transform:translateX(-50%);z-index:8;display:none;background:rgba(255,250,240,.92);border:2px solid #2b2420;border-radius:12px;padding:3px 10px;font-size:12px;white-space:nowrap}
body.panoOn.panoMk #panoLg{display:block}#panoLg i{display:inline-block;width:10px;height:10px;border-radius:50%;border:2.5px solid;margin:0 3px 0 8px;vertical-align:-1px}
#panoImgOv .pcard{max-width:min(92vw,560px);max-height:88dvh;overflow:auto;text-align:center}#panoImgOv img{width:100%;border:2px solid #2b2420;border-radius:10px;-webkit-touch-callout:default;user-select:auto}`;
document.head.appendChild(PANOCSS);
(()=>{const b=document.createElement('button');b.id='panoBtn';b.className='hb';b.style.display='none';b.style.background='#d6e6f2';b.setAttribute('aria-label','全景（測試）');
 b.innerHTML=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/><path d="M9 9l-5-5M15 9l5-5M9 15l-5 5M15 15l5 5"/></svg>`;
 b.onclick=()=>panoSet(!PANO);const w=$('#winBtn');w.parentNode.insertBefore(b,w);
 const bar=document.createElement('div');bar.id='panoBar';bar.innerHTML=`<b style="margin:0 2px">🧪 全景</b><button id="panoMkB" class="on">標記</button><button id="panoSaveB">📷 存圖</button><button id="panoExitB">✕ 結束</button>`;
 const lg=document.createElement('div');lg.id='panoLg';lg.innerHTML=`<i style="border-color:#f08a2a"></i>物件<i style="border-color:#2f6fd0"></i>提問<i style="border-color:#d8413a"></i>目標<i style="border-color:#3f9a3a"></i>幫手<i style="border-color:#1f6a3a;background:#bfe6a8"></i>幸運草<i style="border-color:#8a4fc0"></i>出口`;
 stage.appendChild(bar);stage.appendChild(lg);
 $('#panoMkB').onclick=()=>{panoMk=!panoMk;$('#panoMkB').classList.toggle('on',panoMk);document.body.classList.toggle('panoMk',panoMk);panoDraw()};
 $('#panoSaveB').onclick=()=>panoSave();$('#panoExitB').onclick=()=>panoSet(false)})();
function panoSet(on){if(on===PANO)return;const S=SEC();
 if(on&&!st.running){toast('開始這一關之後才能用全景',1600);return}
 PANO=on;document.body.classList.toggle('panoOn',on);document.body.classList.toggle('panoMk',on&&panoMk);
 if(S){S.pano(on)}else if(on)clockHold();else clockRun(false);
 measure();
 if(on){const SC=SCENES[scene]||SCENES[1];if(!S){view.s=minS;view.tx=0;view.ty=0;clampV();apply()}panoDraw();toast('🧪 全景：可以拖曳、縮放看整張\n點畫面不會找東西，計時暫停',2600)}
 else{const g=document.getElementById('panoL');if(g)g.remove();if(!S){clampV();apply()}}}
function panoPts(){const S=SEC(),P=[];
 const its=S?(S.all?S.all():items).filter(o=>!o.decoy):items;
 its.forEach(o=>{if(!o.found&&o.x!=null)P.push({x:o.x,y:o.y-10,c:'#f08a2a',t:o.t&&o.t.name,item:1})});
 if(S){const E=S.ent||{};const NM={giver:['#2f6fd0','提問的人'],target:['#d8413a','走失的目標'],helper:['#3f9a3a','幫手']};Object.keys(E).forEach(k=>{const e=E[k],m=NM[k]||['#8a4fc0',k];if(e&&e.x!=null)P.push({x:e.x,y:e.y-30,c:m[0],t:m[1],big:1})});
  const cl=S.clovers?S.clovers():{};['story','bonus'].forEach(k=>{const c=cl[k];if(c&&!c.found&&c.x!=null)P.push({x:c.x,y:c.y,c:'#1f6a3a',fill:'#bfe6a8',t:k==='story'?'故事幸運草':'隱藏幸運草',big:1})})}
 else{[['giver','#2f6fd0','提問的人'],['target','#d8413a','走失的目標'],['helper','#3f9a3a','幫手']].forEach(([k,c,t])=>{const sp=storySp[k];if(sp)P.push({x:sp.x,y:sp.y-(sp.h||50)*.45,c,t,big:1})});
  ['story','bonus'].forEach(k=>{const c=clovers[k];if(!c||c.found)return;const h=c.host,p=c.revealed||!h?[c.x,c.y]:[h.x,h.y-h.h*.4];P.push({x:p[0],y:p[1],c:'#1f6a3a',fill:'#bfe6a8',t:(k==='story'?'故事幸運草':'隱藏幸運草')+(c.revealed?'':'（躲在這裡）'),big:1})});
  for(const n of FIND_IDS){if(!exitOn(n))continue;const E=EXITS[n];P.push({x:E.x,y:E.y-30,c:'#8a4fc0',t:'出口：'+((LEVELS[n]&&LEVELS[n].title)||n),big:1})}}
 return P}
function panoDraw(){let g=document.getElementById('panoL');if(g)g.remove();if(!PANO||!panoMk)return;
 g=svgEl('g',{id:'panoL'},document.getElementById('fgSvg'));g.style.pointerEvents='none';
 let h='';for(const p of panoPts())h+=`<g class="pm" data-x="${p.x}" data-y="${p.y}"${p.item?' data-i="1"':''}><circle fill="${p.fill||'none'}" fill-opacity=".55" stroke="${p.c}"/>${p.t?`<text fill="${p.c}" stroke="#fffaf0" paint-order="stroke" font-weight="700">${String(p.t).replace(/</g,'&lt;')}</text>`:''}</g>`;
 g.innerHTML=h;panoSize()}
function panoSize(){const g=document.getElementById('panoL');if(!g)return;const k=1/view.s,show=view.s>=base*.75;
 g.querySelectorAll('.pm').forEach(m=>{const x=+m.dataset.x,y=+m.dataset.y,it=m.dataset.i,c=m.firstChild,t=m.children[1];
  c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',(it?11:16)*k);c.setAttribute('stroke-width',(it?3:4)*k);
  if(t){t.setAttribute('x',x+(it?13:19)*k);t.setAttribute('y',y+5*k);t.setAttribute('font-size',(it?12:14)*k);t.setAttribute('stroke-width',3*k);t.style.display=it&&!show?'none':''}})}
function panoSave(){const SC=SCENES[scene]||SCENES[1],x0=SC.x0-EX,y0=-EX,w=SC.x1-SC.x0+2*EX,h=(SC.y1||H)+2*EX;
 const k=Math.min(1.5,Math.sqrt(14e6/(w*h)));
 const part=id=>{const el=document.getElementById(id);if(!el)return '';const c=el.cloneNode(true);c.querySelectorAll('#lockWall.gone2,#fogCells,.fc.gone').forEach(e=>e.remove());
  let a='';for(const at of el.attributes)if(!/^(id|viewBox|width|height|class|style|xmlns)$/.test(at.name))a+=` ${at.name}="${at.value}"`;return `<g${a}>${c.innerHTML}</g>`};
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${x0} ${y0} ${w} ${h}" width="${Math.round(w*k)}" height="${Math.round(h*k)}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#f4ede0"/>${part('bgSvg')}${part('fgSvg')}${part('fogSvg')}</svg>`;
 toast('🧪 正在合成圖片⋯',1500);
 const img=new Image();img.onload=()=>{try{const cv=document.createElement('canvas');cv.width=Math.round(w*k);cv.height=Math.round(h*k);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
   cv.toBlob(bl=>{if(!bl){toast('圖片太大，存不了',2000);return}const url=URL.createObjectURL(bl);panoShow(url)},'image/png')}catch(e){console.error(e);toast('存圖失敗：'+e.message,2600)}};
 img.onerror=()=>toast('存圖失敗（圖片合成錯誤）',2600);
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}
function panoShow(url){let ov=document.getElementById('panoImgOv');if(!ov){ov=document.createElement('div');ov.className='overlay hide';ov.id='panoImgOv';document.body.appendChild(ov)}
 const nm=`全景-${(LEVELS[level]&&LEVELS[level].title)||level}.png`;
 ov.innerHTML=`<div class="pcard"><p style="margin:4px 0 8px">iPhone：長按圖片 →「加入照片」<br>電腦：按下面的「下載」</p><img src="${url}" alt="全景圖"><div style="display:flex;gap:8px;justify-content:center;margin-top:10px"><a class="pbtn" style="text-decoration:none;display:inline-block;padding:10px 18px" href="${url}" download="${nm}">下載</a><button class="sbtn" id="panoImgClose">關閉</button></div></div>`;
 ov.classList.remove('hide');document.getElementById('panoImgClose').onclick=()=>{ov.classList.add('hide');URL.revokeObjectURL(url)}}

document.getElementById('tClover').onclick=()=>secGo('story','故事幸運草')||cloverGo(clovers.story,'故事幸運草');
document.getElementById('tBonus').onclick=()=>secGo('bonus','隱藏幸運草')||cloverGo(clovers.bonus,'隱藏幸運草');
let colUnder=[];
function openCol(){if(BGBUSY){whenReady(openCol);return}let got=0,tot=0;const seen=new Set(),SEC=[],CNT=new Set();
 let ALL=false;try{ALL=!!(GHOOK.colAll&&GHOOK.colAll())}catch(_){} /* 2026-12-08f 使用者：委託模式的收集冊，每一關列出那一關有的全部東西（平常只列第一次出現的） */
 /* 2026-11-21w 使用者選 b：上面一排區域分頁，下面每關一列（進度條），點了才展開 12 格 */
 const row=(n,types,secret)=>{const L=LEVELS[n],m=MAPNODES.find(x=>x.n===n);let g_=0;
  const cells=types.map(t=>{const ok=!!COL.i[t.id],dup=!secret&&CNT.has(t.id);if(!secret)CNT.add(t.id);if(!dup)tot++;if(ok){if(!dup)got++;g_++}return `<div class="${ok?'':'no'}"><span class="ic">${icon(t.id)}</span>${ok?`<span>${t.name}</span>`:''}</div>`}).join('');   /* 2026-11-21w 收集冊 B 冒險手帳：拍立得卡片；使用者：沒找到的不寫字，改放灰色虛線輪廓（貼紙書 D 的剪影） */
  const op=COLOPEN.has(n),pc=types.length?Math.round(100*g_/types.length):0;
  return {n,g:groupOf(n),html:`<section class="colsec${secret?' secret':''}${op?' open':''}" data-n="${n}"><h4 role="button" aria-expanded="${op}"><span class="cnm">${secret?'🗝️ 秘境．':''}${m?m.name:'第 '+n+' 關'}</span><span class="cpb"><i style="width:${pc}%"></i></span><span class="cpn">${g_}/${types.length}</span><span class="cfl">${COL.c[n]?'🍀':''}${COL.b[n]?'✨':''}${STORIES[n]&&COL.s[n]?'📖':''}</span><span class="cgc">▾</span></h4>
  <div class="colin"><div class="clvrow"><span class="clv4 ${COL.c[n]?'':'no'}">🍀 ${COL.c[n]?'已找到':'還沒找到'}</span>${COL.b[n]?'<span class="clv4">✨ 隱藏幸運草</span>':''}<button type="button" class="colgo" data-go="${n}">${n===level&&st.running?'回到這裡':'去這裡玩'} ▸</button></div><div class="colgrid">${cells}</div>${STORIES[n]?`<div class="storyrow ${COL.s[n]?'':'no'}">✏️ ${COL.s[n]?'寫下了：'+STORIES[n].title+' ✓':'小故事：還沒寫下來'}</div>`:''}</div></section>`}};
 if(COLTAB===null){COLTAB=groupOf(level).name;COLOPEN.add(level)}
 const rows=[];
 for(const n of openMain()){const L=LEVELS[n];if(!L||!L.types)continue;const fresh=L.types.filter(t=>ALL||!seen.has(t.id));fresh.forEach(t=>seen.add(t.id));rows.push(row(n,fresh,false))}
 for(const n of SECRET_IDS){if(!secretSeen(n))continue;const L=LEVELS[n];if(!L.types){ensureLevel(n,openCol);return}rows.push(row(n,L.types,true))}
 const GL=[];rows.forEach(r=>{if(!GL.includes(r.g))GL.push(r.g)});GL.sort((a,b)=>(a===SECGRP)-(b===SECGRP)||(a===OTHGRP)-(b===OTHGRP));
const RT=((window.TH&&TH.ROOM)?(TH.ROOM.tabs?TH.ROOM.tabs(n=>secretSeen(n)):[{name:'調酒',html:TH.ROOM.book?TH.ROOM.book(n=>secretSeen(n)):''}].filter(t=>t.html)):[]).concat(((window.TH&&TH.COLX)||[]).map(fn=>{try{return fn()}catch(_){return null}}).filter(t=>t&&t.html)),RB=RT.length,RN=RT.map(t=>t.name);   /* 2026-12-24 TH.COLX：關卡檔可以加自己的收集冊分頁（第 48 關起的「郵票」），push 一個函式，回傳 {name,html} 或 null */ /* 2026-11-25j 調酒圖鑑：去過的酒吧才有「調酒」分頁；11-25 晚宴後廚加「料理」分頁（room.js 的 tabs） */
if(COLTAB!=='全部'&&!RN.includes(COLTAB)&&!GL.some(g=>g.name===COLTAB))COLTAB='全部';
 const tabs=['全部',...GL.map(g=>g.name),...RN].map(t=>`<button class="ctab${t===COLTAB?' on':''}" data-t="${t}">${t}</button>`).join('');
 $('#colBody').innerHTML=`<div class="ctabs">${tabs}</div><div class="colscroll">`+rows.map(r=>r.html.replace('<section ',`<section data-g="${r.g.name}"${COLTAB==='全部'||r.g.name===COLTAB?'':' hidden'} `)).join('')+RT.map(t=>`<section class="colsec dbsec" data-g="${t.name}"${COLTAB===t.name?'':' hidden'}>${t.html}</section>`).join('')+`</div>`;   /* 2026-11-22b 使用者：收集冊大小固定、表頭＋標籤列凍結，只有 .colscroll 捲動 */
 $('#colSub').textContent=ALL?'委託中：各地所有的東西':`已收集 ${got} / ${tot} 種東西`;
 document.querySelectorAll('#colBody .colgo').forEach(b=>b.onclick=e=>{e.stopPropagation();colGo(+b.dataset.go)});
 document.querySelectorAll('#colBody .ctab').forEach(b=>b.onclick=()=>{COLTAB=b.dataset.t;document.querySelectorAll('#colBody .ctab').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#colBody .colsec').forEach(x=>x.hidden=!(x.dataset.g===COLTAB||(COLTAB==='全部'&&!RN.includes(x.dataset.g))));const sc=$('#colBody .colscroll');if(sc)sc.scrollTop=0});
 if(RB&&TH.ROOM&&TH.ROOM.bind)TH.ROOM.bind($('#colBody'));
 document.querySelectorAll('#colBody .colsec h4').forEach(h=>h.onclick=()=>{const sec=h.parentNode,n=+sec.dataset.n,on=sec.classList.toggle('open');h.setAttribute('aria-expanded',on);on?COLOPEN.add(n):COLOPEN.delete(n)});
 if(!$('#colOv').classList.contains('hide'))return;
 colUnder=['startOv','winOv'].filter(id=>!$('#'+id).classList.contains('hide'));colUnder.forEach(id=>$('#'+id).classList.add('hide'));$('#colOv').classList.remove('hide')}
/* 2026-12-08f 使用者：從收集冊直接進場景玩。底下收起來的開始／過關畫面交給 goLevel（和從冒險地圖進去一樣） */
function colGo(n){if(BGBUSY){whenReady(()=>colGo(n));return}try{GHOOK.colGo&&GHOOK.colGo(n)}catch(e){console.error(e)}mapUnder=colUnder;colUnder=[];$('#colOv').classList.add('hide');goLevel(n)}
document.getElementById('colBtn').onclick=()=>{closeMenu&&closeMenu();openCol()};
/* 2026-11-21w 使用者：冒險地圖要有地方切換到收集冊 → 地圖表頭加「📖 收集冊」、收集冊表頭加「🗺️ 地圖」，互相切換（底下原本的開始／過關畫面跟著交接，關掉後照樣回來） */
(()=>{const mk=(id,txt,lab)=>{const b=document.createElement('button');b.id=id;b.className='mswap';b.type='button';b.innerHTML=txt;b.setAttribute('aria-label',lab);return b};
 const toCol=mk('mapToCol','📖 收集冊','切換到收集冊'),toMap=mk('colToMap','🗺️ 地圖','切換到冒險地圖');
 const mc=document.getElementById('mapClose');if(mc)mc.parentNode.insertBefore(toCol,mc);const cc=document.getElementById('colClose');if(cc)cc.parentNode.insertBefore(toMap,cc);
 toCol.onclick=()=>whenReady(()=>{const u=mapUnder;mapUnder=[];$('#mapOv').classList.add('hide');openCol();colUnder=u.concat(colUnder.filter(x=>!u.includes(x)))});
 toMap.onclick=()=>whenReady(()=>{const u=colUnder;colUnder=[];$('#colOv').classList.add('hide');openMap();mapUnder=u.concat(mapUnder.filter(x=>!u.includes(x)))})})();
document.getElementById('colClose').onclick=()=>{$('#colOv').classList.add('hide');colUnder.forEach(id=>$('#'+id).classList.remove('hide'));colUnder=[]};
/* ================= 拆檔關卡載入 ================= */
const loadedLv={};
/* ===== 2026-11-21w 遊戲讀取 =====
   使用者：關卡越來越多，開機要一個一個載入很久；載入中不能讓玩家按到按鈕（可能出 bug）。
   ①開機先只載「現在這一關要用的」：主線 1～已解鎖（物件互借、老朋友要用）＋這一關的出口／秘境；其他（找路關卡、秘境）進遊戲後在背景載。
   ②所有檔案先用 <link rel=preload> 同時下載，再照原本的順序執行（比一個等一個快很多）。
   ③載入中蓋一層「遊戲讀取中」：開機時一定蓋；背景還沒載完時按地圖、收集冊、換關卡，也先蓋著等載完再繼續。 */
const PRELOADED=new Set();
function vs_(f){return window.vsrc?window.vsrc(f):f} /* 2026-11-27d 檔名加 ?v=版本碼（index.html 讀 ver.json） */
function preload(ns){ns.forEach(n=>{const L=LEVELS[n];if(!L||!L.file||L.types||loadedLv[n]==='ok')return;[L.pre,L.file].forEach(src=>{if(!src||PRELOADED.has(src))return;PRELOADED.add(src);const l=document.createElement('link');l.rel='preload';l.as='script';l.href=vs_(src);document.head.appendChild(l)})})}
let BGBUSY=false,BGWAIT=[],LOADP=[0,1];
/* ===== 2026-12-26 聖誕版等待畫面（使用者選 A 廣場大聖誕樹）=====
   每年 12/1～隔年 1/1 自動取代提燈，1/2 起自動換回；網址加 ?xmas=1／?xmas=0 可以強制看聖誕版／提燈版。
   燈由下往上一圈圈亮（5 段，最後亮星星）；剛打開時等燈全部亮完才進去（XBOOT），中途的等待不多等。圖是產生好的 SVG：.x1～.x5＝亮的部分，疊在暗的上面。 */
const XMAS=(()=>{const q=/[?&]xmas=([01])/.exec(location.search);if(q)return q[1]==='1';const d=new Date(),m=d.getMonth()+1;return m===12||(m===1&&d.getDate()===1)})();
let XBOOT=true,XN=0,XT=1,XTM=0,XCB=null,XTWO=false; /* XN 現在亮幾段、XT 要亮到幾段、XTWO 開機分兩段載入（載完直接開地圖的玩家） */
const XSVG='<svg class="xt" viewBox="0 0 390 566" aria-hidden="true"><defs><radialGradient id="xgw"><stop offset="0" stop-color="#ffdf8a" stop-opacity=".95"/><stop offset=".45" stop-color="#ffb04c" stop-opacity=".38"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient></defs><g stroke="#2b2420" stroke-width="2.4" stroke-linecap="round" fill="none"><rect x="9" y="334" width="62" height="58" fill="#6f624e"/><path d="M2,338 L40,299.9 L78,338Z" fill="#653424" stroke-linejoin="round"/><path d="M1,339 L40,296.8 L79,339 Q62.3,330 57.4,322.8 Q46.2,322.8 40,312.9 Q32.6,324.1 22.6,322.8 Q17.7,330 1,339Z" fill="#eef4fa" stroke-width="1.8" stroke-linejoin="round"/><rect x="20.8" y="348.5" width="13.6" height="19.7" rx="2" fill="#34435a" stroke-width="1.8"/><path d="M27.6,348.5 v19.7" stroke-width="1.3"/><rect x="45.6" y="348.5" width="13.6" height="19.7" rx="2" fill="#34435a" stroke-width="1.8"/><path d="M52.4,348.5 v19.7" stroke-width="1.3"/><path d="M33.8,392 v-17.4 q6.2,-5.8 12.4,0 v17.4Z" fill="#7a4a2c" stroke-width="1.8"/><rect x="81" y="334" width="50" height="50" fill="#656a61"/><path d="M74,338 L106,306.5 L138,338Z" fill="#394756" stroke-linejoin="round"/><path d="M73,339 L106,304 L139,339 Q124,330 120,325 Q111,325 106,317 Q100,326 92,325 Q88,330 73,339Z" fill="#eef4fa" stroke-width="1.8" stroke-linejoin="round"/><rect x="90.5" y="346.5" width="11" height="17" rx="2" fill="#34435a" stroke-width="1.8"/><path d="M96,346.5 v17" stroke-width="1.3"/><rect x="110.5" y="346.5" width="11" height="17" rx="2" fill="#34435a" stroke-width="1.8"/><path d="M116,346.5 v17" stroke-width="1.3"/><path d="M101,384 v-15 q5,-5 10,0 v15Z" fill="#7a4a2c" stroke-width="1.8"/><rect x="264" y="330" width="52" height="54" fill="#72614e"/><path d="M257,334 L290,301.4 L323,334Z" fill="#435340" stroke-linejoin="round"/><path d="M256,335 L290,298.8 L324,335 Q308.7,326 304.6,320.6 Q295.2,320.6 290,312.3 Q283.8,321.7 275.4,320.6 Q271.3,326 256,335Z" fill="#eef4fa" stroke-width="1.8" stroke-linejoin="round"/><rect x="273.9" y="343.5" width="11.4" height="18.4" rx="2" fill="#34435a" stroke-width="1.8"/><path d="M279.6,343.5 v18.4" stroke-width="1.3"/><rect x="294.7" y="343.5" width="11.4" height="18.4" rx="2" fill="#34435a" stroke-width="1.8"/><path d="M300.4,343.5 v18.4" stroke-width="1.3"/><path d="M284.8,384 v-16.2 q5.2,-5.4 10.4,0 v16.2Z" fill="#7a4a2c" stroke-width="1.8"/><rect x="321" y="332" width="62" height="60" fill="#68645a"/><path d="M314,336 L352,297.9 L390,336Z" fill="#653424" stroke-linejoin="round"/><path d="M313,337 L352,294.8 L391,337 Q374.3,328 369.4,320.8 Q358.2,320.8 352,310.9 Q344.6,322.1 334.6,320.8 Q329.7,328 313,337Z" fill="#eef4fa" stroke-width="1.8" stroke-linejoin="round"/><rect x="332.8" y="347" width="13.6" height="20.4" rx="2" fill="#34435a" stroke-width="1.8"/><path d="M339.6,347 v20.4" stroke-width="1.3"/><rect x="357.6" y="347" width="13.6" height="20.4" rx="2" fill="#34435a" stroke-width="1.8"/><path d="M364.4,347 v20.4" stroke-width="1.3"/><path d="M345.8,392 v-18 q6.2,-6 12.4,0 v18Z" fill="#7a4a2c" stroke-width="1.8"/><g class="x x3"><rect x="264" y="330" width="52" height="54" fill="#d0b08e"/><path d="M257,334 L290,301.4 L323,334Z" fill="#6f8a6a" stroke-linejoin="round"/><path d="M256,335 L290,298.8 L324,335 Q308.7,326 304.6,320.6 Q295.2,320.6 290,312.3 Q283.8,321.7 275.4,320.6 Q271.3,326 256,335Z" fill="#eef4fa" stroke-width="1.8" stroke-linejoin="round"/><circle cx="279.6" cy="354.3" r="21.8" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="300.4" cy="354.3" r="21.8" fill="url(#xgw)" stroke="none" opacity="0.8"/><rect x="273.9" y="343.5" width="11.4" height="18.4" rx="2" fill="#ffe27a" stroke-width="1.8"/><path d="M279.6,343.5 v18.4" stroke-width="1.3"/><rect x="294.7" y="343.5" width="11.4" height="18.4" rx="2" fill="#ffe27a" stroke-width="1.8"/><path d="M300.4,343.5 v18.4" stroke-width="1.3"/><path d="M284.8,384 v-16.2 q5.2,-5.4 10.4,0 v16.2Z" fill="#7a4a2c" stroke-width="1.8"/><rect x="321" y="332" width="62" height="60" fill="#bdb6a4"/><path d="M314,336 L352,297.9 L390,336Z" fill="#a9573c" stroke-linejoin="round"/><path d="M313,337 L352,294.8 L391,337 Q374.3,328 369.4,320.8 Q358.2,320.8 352,310.9 Q344.6,322.1 334.6,320.8 Q329.7,328 313,337Z" fill="#eef4fa" stroke-width="1.8" stroke-linejoin="round"/><circle cx="339.6" cy="359" r="26" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="364.4" cy="359" r="26" fill="url(#xgw)" stroke="none" opacity="0.8"/><rect x="332.8" y="347" width="13.6" height="20.4" rx="2" fill="#ffe27a" stroke-width="1.8"/><path d="M339.6,347 v20.4" stroke-width="1.3"/><rect x="357.6" y="347" width="13.6" height="20.4" rx="2" fill="#ffe27a" stroke-width="1.8"/><path d="M364.4,347 v20.4" stroke-width="1.3"/><path d="M345.8,392 v-18 q6.2,-6 12.4,0 v18Z" fill="#7a4a2c" stroke-width="1.8"/></g><g class="x x4"><rect x="9" y="334" width="62" height="58" fill="#c9b28e"/><path d="M2,338 L40,299.9 L78,338Z" fill="#a9573c" stroke-linejoin="round"/><path d="M1,339 L40,296.8 L79,339 Q62.3,330 57.4,322.8 Q46.2,322.8 40,312.9 Q32.6,324.1 22.6,322.8 Q17.7,330 1,339Z" fill="#eef4fa" stroke-width="1.8" stroke-linejoin="round"/><circle cx="27.6" cy="360.1" r="26" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="52.4" cy="360.1" r="26" fill="url(#xgw)" stroke="none" opacity="0.8"/><rect x="20.8" y="348.5" width="13.6" height="19.7" rx="2" fill="#ffe27a" stroke-width="1.8"/><path d="M27.6,348.5 v19.7" stroke-width="1.3"/><rect x="45.6" y="348.5" width="13.6" height="19.7" rx="2" fill="#ffe27a" stroke-width="1.8"/><path d="M52.4,348.5 v19.7" stroke-width="1.3"/><path d="M33.8,392 v-17.4 q6.2,-5.8 12.4,0 v17.4Z" fill="#7a4a2c" stroke-width="1.8"/><rect x="81" y="334" width="50" height="50" fill="#b7c0b0"/><path d="M74,338 L106,306.5 L138,338Z" fill="#5f7690" stroke-linejoin="round"/><path d="M73,339 L106,304 L139,339 Q124,330 120,325 Q111,325 106,317 Q100,326 92,325 Q88,330 73,339Z" fill="#eef4fa" stroke-width="1.8" stroke-linejoin="round"/><circle cx="96" cy="356.5" r="21" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="116" cy="356.5" r="21" fill="url(#xgw)" stroke="none" opacity="0.8"/><rect x="90.5" y="346.5" width="11" height="17" rx="2" fill="#ffe27a" stroke-width="1.8"/><path d="M96,346.5 v17" stroke-width="1.3"/><rect x="110.5" y="346.5" width="11" height="17" rx="2" fill="#ffe27a" stroke-width="1.8"/><path d="M116,346.5 v17" stroke-width="1.3"/><path d="M101,384 v-15 q5,-5 10,0 v15Z" fill="#7a4a2c" stroke-width="1.8"/></g><path d="M-1400,430 C-700,380 -190,470 -4,404 Q90,370 195,384 Q300,370 394,404 C580,470 1090,380 1800,430 V620 H-1400Z" fill="#cfdcea" stroke="none"/><path d="M-1400,480 C-700,440 -208,518 -4,474 Q200,430 394,474 C598,518 1090,440 1800,480 V620 H-1400Z" fill="#e6eef6" stroke="none"/><g class="x x1"><circle cx="195" cy="470" r="94" fill="url(#xgw)" stroke="none" opacity="0.3"/></g><g class="x x2"><circle cx="195" cy="470" r="118" fill="url(#xgw)" stroke="none" opacity="0.3"/></g><g class="x x3"><circle cx="195" cy="470" r="142" fill="url(#xgw)" stroke="none" opacity="0.3"/></g><g class="x x4"><circle cx="195" cy="470" r="166" fill="url(#xgw)" stroke="none" opacity="0.3"/></g><g class="x x5"><circle cx="195" cy="470" r="190" fill="url(#xgw)" stroke="none" opacity="0.3"/></g><ellipse cx="195" cy="478" rx="104" ry="15" fill="#5d7391" opacity=".35" stroke="none"/><rect x="179.1" y="456" width="31.7" height="43.7" fill="#7a4a2c"/><path d="M195,334.4 Q237.7,412.3 317,457 Q296.7,467 276.3,462 Q256,468.2 235.7,462 Q215.3,469.4 195,462 Q174.7,469.4 154.3,462 Q134,468.2 113.7,462 Q93.3,467 73,457 Q152.3,412.3 195,334.4Z" fill="#3f7d57" stroke-linejoin="round"/><path d="M195,337.4 Q234,412.3 314,456 Q292.6,465 270.6,461 Q231.6,422.3 195,337.4Z" fill="#2f6448" stroke="none"/><path d="M195,243.4 Q228.6,321.3 291,366 Q275,376 259,371 Q243,377.2 227,371 Q211,378.4 195,371 Q179,378.4 163,371 Q147,377.2 131,371 Q115,376 99,366 Q161.4,321.3 195,243.4Z" fill="#3f7d57" stroke-linejoin="round"/><path d="M195,246.4 Q225.7,321.3 288,365 Q271.8,374 254.5,370 Q223.8,331.3 195,246.4Z" fill="#2f6448" stroke="none"/><path d="M195,152.4 Q219.5,230.3 264.9,275 Q253.3,285 241.6,280 Q230,286.2 218.3,280 Q206.7,287.4 195,280 Q183.3,287.4 171.7,280 Q160,286.2 148.4,280 Q136.7,285 125.1,275 Q170.5,230.3 195,152.4Z" fill="#3f7d57" stroke-linejoin="round"/><path d="M195,155.4 Q217.4,230.3 261.9,274 Q251,283 238.4,279 Q216,240.3 195,155.4Z" fill="#2f6448" stroke="none"/><path d="M195,96 Q210.4,152.4 238.9,184 Q231.6,194 224.3,189 Q217,195.2 209.6,189 Q202.3,196.4 195,189 Q187.7,196.4 180.4,189 Q173,195.2 165.7,189 Q158.4,194 151.1,184 Q179.6,152.4 195,96Z" fill="#3f7d57" stroke-linejoin="round"/><path d="M195,99 Q209.1,152.4 235.9,183 Q230.1,192 222.2,188 Q208.2,159.7 195,99Z" fill="#2f6448" stroke="none"/><path d="M107.2,427.3 Q195,480.1 282.8,427.3" fill="none" stroke="#1d3a2c" stroke-width="1.8"/><circle cx="111.6" cy="429.3" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="144.9" cy="446.2" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="178.3" cy="455.1" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="211.7" cy="455.1" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="245.1" cy="446.2" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="278.4" cy="429.3" r="5" fill="#56657a" stroke-width="1.6"/><path d="M125.9,336.3 Q195,389.1 264.1,336.3" fill="none" stroke="#1d3a2c" stroke-width="1.8"/><circle cx="129.4" cy="338.3" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="162.2" cy="358.2" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="195" cy="365.5" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="227.8" cy="358.2" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="260.6" cy="338.3" r="5" fill="#56657a" stroke-width="1.6"/><path d="M144.6,245.3 Q195,298.1 245.4,245.3" fill="none" stroke="#1d3a2c" stroke-width="1.8"/><circle cx="147.2" cy="247.3" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="179.1" cy="271" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="210.9" cy="271" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="242.8" cy="247.3" r="5" fill="#56657a" stroke-width="1.6"/><path d="M163.4,163.3 Q195,201.6 226.6,163.3" fill="none" stroke="#1d3a2c" stroke-width="1.8"/><circle cx="165" cy="165.3" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="195" cy="185.5" r="5" fill="#56657a" stroke-width="1.6"/><circle cx="225" cy="165.3" r="5" fill="#56657a" stroke-width="1.6"/><path d="M195.0,69.3L200.6,82.3L214.7,83.6L204.1,92.9L207.2,106.8L195.0,99.5L182.8,106.8L185.9,92.9L175.3,83.6L189.4,82.3Z" fill="#6f7b8c" stroke-linejoin="round"/><g class="x x1"><g class="tw t0"><circle cx="111.6" cy="429.3" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="111.6" cy="429.3" r="5" fill="#ffa7d1" stroke-width="1.6"/><circle cx="110.1" cy="427.6" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t1"><circle cx="144.9" cy="446.2" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="144.9" cy="446.2" r="5" fill="#9be08a" stroke-width="1.6"/><circle cx="143.4" cy="444.5" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t2"><circle cx="178.3" cy="455.1" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="178.3" cy="455.1" r="5" fill="#ffd45e" stroke-width="1.6"/><circle cx="176.8" cy="453.3" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t0"><circle cx="211.7" cy="455.1" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="211.7" cy="455.1" r="5" fill="#ff7d6b" stroke-width="1.6"/><circle cx="210.2" cy="453.3" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t1"><circle cx="245.1" cy="446.2" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="245.1" cy="446.2" r="5" fill="#7fd0ff" stroke-width="1.6"/><circle cx="243.6" cy="444.5" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t2"><circle cx="278.4" cy="429.3" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="278.4" cy="429.3" r="5" fill="#ffa7d1" stroke-width="1.6"/><circle cx="276.9" cy="427.6" r="1.4" fill="#fff" stroke="none"/></g></g><g class="x x2"><g class="tw t2"><circle cx="129.4" cy="338.3" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="129.4" cy="338.3" r="5" fill="#7fd0ff" stroke-width="1.6"/><circle cx="127.9" cy="336.6" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t0"><circle cx="162.2" cy="358.2" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="162.2" cy="358.2" r="5" fill="#ffa7d1" stroke-width="1.6"/><circle cx="160.7" cy="356.4" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t1"><circle cx="195" cy="365.5" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="195" cy="365.5" r="5" fill="#9be08a" stroke-width="1.6"/><circle cx="193.5" cy="363.7" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t2"><circle cx="227.8" cy="358.2" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="227.8" cy="358.2" r="5" fill="#ffd45e" stroke-width="1.6"/><circle cx="226.3" cy="356.4" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t0"><circle cx="260.6" cy="338.3" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="260.6" cy="338.3" r="5" fill="#ff7d6b" stroke-width="1.6"/><circle cx="259.1" cy="336.6" r="1.4" fill="#fff" stroke="none"/></g></g><g class="x x3"><g class="tw t1"><circle cx="147.2" cy="247.3" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="147.2" cy="247.3" r="5" fill="#ff7d6b" stroke-width="1.6"/><circle cx="145.7" cy="245.6" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t2"><circle cx="179.1" cy="271" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="179.1" cy="271" r="5" fill="#7fd0ff" stroke-width="1.6"/><circle cx="177.6" cy="269.3" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t0"><circle cx="210.9" cy="271" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="210.9" cy="271" r="5" fill="#ffa7d1" stroke-width="1.6"/><circle cx="209.4" cy="269.3" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t1"><circle cx="242.8" cy="247.3" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="242.8" cy="247.3" r="5" fill="#9be08a" stroke-width="1.6"/><circle cx="241.3" cy="245.6" r="1.4" fill="#fff" stroke="none"/></g></g><g class="x x4"><g class="tw t0"><circle cx="165" cy="165.3" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="165" cy="165.3" r="5" fill="#ffd45e" stroke-width="1.6"/><circle cx="163.5" cy="163.6" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t1"><circle cx="195" cy="185.5" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="195" cy="185.5" r="5" fill="#ff7d6b" stroke-width="1.6"/><circle cx="193.5" cy="183.8" r="1.4" fill="#fff" stroke="none"/></g><g class="tw t2"><circle cx="225" cy="165.3" r="17" fill="url(#xgw)" stroke="none" opacity="0.8"/><circle cx="225" cy="165.3" r="5" fill="#7fd0ff" stroke-width="1.6"/><circle cx="223.5" cy="163.6" r="1.4" fill="#fff" stroke="none"/></g></g><g class="x x5"></g><g class="x x5"><g class="st"><circle cx="195" cy="90" r="74.7" fill="url(#xgw)" stroke="none" opacity="1"/><path d="M195.0,69.3L200.6,82.3L214.7,83.6L204.1,92.9L207.2,106.8L195.0,99.5L182.8,106.8L185.9,92.9L175.3,83.6L189.4,82.3Z" fill="#ffe27a" stroke-linejoin="round"/></g></g><g class="j j1"><g class="kd"><ellipse cx="70" cy="500" rx="14.9" ry="3.9" fill="#5d7391" opacity=".35" stroke="none"/><g transform="translate(70,500) scale(1.1,1.1)"><path d="M-6,-14 L-10,-8" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M-6,-14 L-10,-8" fill="none" stroke="#c8402f" stroke-width="4.4"/><circle cx="-10" cy="-8" r="2.6" fill="#d8413a" stroke-width="1.2"/><path d="M6,-14 L10,-8" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M6,-14 L10,-8" fill="none" stroke="#c8402f" stroke-width="4.4"/><circle cx="10" cy="-8" r="2.6" fill="#d8413a" stroke-width="1.2"/><rect x="-6" y="-7" width="5.5" height="7" rx="2.7" fill="#4a5568"/><rect x="-6.3" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><rect x="0.8" y="-7" width="5.5" height="7" rx="2.7" fill="#4a5568"/><rect x="0.5" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><path d="M-10,-4 Q-11.5,-18 0,-19.5 Q11.5,-18 10,-4 Q0,-1 -10,-4Z" fill="#c8402f"/><path d="M-9,-10 Q0,-8 9,-10 M0,-18 V-3" fill="none" stroke="#963023" stroke-width="1.1"/><g transform="translate(0,-34) scale(1.4) translate(0,35)" stroke-width="1.4"><circle cy="-35" r="13" fill="#c98d64"/><ellipse cx="9.5" cy="-30" rx="4" ry="5" fill="#c98d64"/><ellipse cx="12.6" cy="-33" rx="2.2" ry="3" fill="#c98d64"/><g transform="translate(-.9,-35) scale(1.1,1) translate(0,35)"><path d="M-13,-31 Q-14,-49 0,-49 Q14,-49 13,-31 Q0,-26 -13,-31Z" fill="#6b4226"/></g><g transform="translate(-1,0)"><path d="M-13,-40 Q-12,-55 0,-55 Q12,-55 13,-40Z" fill="#4f8a5b"/><rect x="-14" y="-43" width="28" height="6" rx="3" fill="#fbf6ea"/><circle cx="0" cy="-57" r="4" fill="#fbf6ea"/></g></g></g></g><g class="ku"><ellipse cx="70" cy="500" rx="14.9" ry="3.9" fill="#5d7391" opacity=".35" stroke="none"/><g transform="translate(70,500) scale(1.1,1.1)"><path d="M-6,-14 L-21,-26" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M-6,-14 L-21,-26" fill="none" stroke="#c8402f" stroke-width="4.4"/><circle cx="-21" cy="-26" r="2.6" fill="#d8413a" stroke-width="1.2"/><path d="M6,-14 L21,-26" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M6,-14 L21,-26" fill="none" stroke="#c8402f" stroke-width="4.4"/><circle cx="21" cy="-26" r="2.6" fill="#d8413a" stroke-width="1.2"/><rect x="-6" y="-7" width="5.5" height="7" rx="2.7" fill="#4a5568"/><rect x="-6.3" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><rect x="0.8" y="-7" width="5.5" height="7" rx="2.7" fill="#4a5568"/><rect x="0.5" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><path d="M-10,-4 Q-11.5,-18 0,-19.5 Q11.5,-18 10,-4 Q0,-1 -10,-4Z" fill="#c8402f"/><path d="M-9,-10 Q0,-8 9,-10 M0,-18 V-3" fill="none" stroke="#963023" stroke-width="1.1"/><g transform="translate(0,-34) scale(1.4) translate(0,35)" stroke-width="1.4"><circle cy="-35" r="13" fill="#eebf98"/><ellipse cx="9.5" cy="-30" rx="4" ry="5" fill="#eebf98"/><ellipse cx="12.6" cy="-33" rx="2.2" ry="3" fill="#eebf98"/><g transform="translate(-.9,-35) scale(1.1,1) translate(0,35)"><path d="M-13,-31 Q-14,-49 0,-49 Q14,-49 13,-31 Q0,-26 -13,-31Z" fill="#6b4226"/></g><g transform="translate(-1,0)"><path d="M-13,-40 Q-12,-55 0,-55 Q12,-55 13,-40Z" fill="#4f8a5b"/><rect x="-14" y="-43" width="28" height="6" rx="3" fill="#fbf6ea"/><circle cx="0" cy="-57" r="4" fill="#fbf6ea"/></g></g></g></g></g><g class="j j2"><g class="kd"><ellipse cx="112" cy="520" rx="12.3" ry="3.2" fill="#5d7391" opacity=".35" stroke="none"/><g transform="translate(112,520) scale(0.9,0.9)"><path d="M-6,-14 L-10,-8" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M-6,-14 L-10,-8" fill="none" stroke="#e0b44a" stroke-width="4.4"/><circle cx="-10" cy="-8" r="2.6" fill="#d8413a" stroke-width="1.2"/><path d="M6,-14 L10,-8" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M6,-14 L10,-8" fill="none" stroke="#e0b44a" stroke-width="4.4"/><circle cx="10" cy="-8" r="2.6" fill="#d8413a" stroke-width="1.2"/><rect x="-6.5" y="-7" width="5.5" height="7" rx="2.7" fill="#5a4a3c"/><rect x="-6.8" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><rect x="1" y="-7" width="5.5" height="7" rx="2.7" fill="#5a4a3c"/><rect x="0.7" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><path d="M-10,-4 Q-11.5,-18 0,-19.5 Q11.5,-18 10,-4 Q0,-1 -10,-4Z" fill="#e0b44a"/><path d="M-9,-10 Q0,-8 9,-10 M0,-18 V-3" fill="none" stroke="#a88738" stroke-width="1.1"/><g transform="translate(0,-34) scale(1.4) translate(0,35)" stroke-width="1.4"><circle cy="-35" r="13" fill="#e2ae86"/><ellipse cx="-13" cy="-33" rx="2.2" ry="3" fill="#e2ae86"/><ellipse cx="13" cy="-33" rx="2.2" ry="3" fill="#e2ae86"/><path d="M-13,-31 Q-14,-49 0,-49 Q14,-49 13,-31 Q0,-26 -13,-31Z" fill="#3a2a22"/><path d="M-13,-40 Q-12,-55 0,-55 Q12,-55 13,-40Z" fill="#c8402f"/><rect x="-14" y="-43" width="28" height="6" rx="3" fill="#fbf6ea"/><circle cx="0" cy="-57" r="4" fill="#fbf6ea"/></g></g></g><g class="ku"><ellipse cx="112" cy="520" rx="12.3" ry="3.2" fill="#5d7391" opacity=".35" stroke="none"/><g transform="translate(112,520) scale(0.9,0.9)"><path d="M-6,-14 L-21,-26" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M-6,-14 L-21,-26" fill="none" stroke="#e0b44a" stroke-width="4.4"/><circle cx="-21" cy="-26" r="2.6" fill="#d8413a" stroke-width="1.2"/><path d="M6,-14 L21,-26" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M6,-14 L21,-26" fill="none" stroke="#e0b44a" stroke-width="4.4"/><circle cx="21" cy="-26" r="2.6" fill="#d8413a" stroke-width="1.2"/><rect x="-6.5" y="-7" width="5.5" height="7" rx="2.7" fill="#5a4a3c"/><rect x="-6.8" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><rect x="1" y="-7" width="5.5" height="7" rx="2.7" fill="#5a4a3c"/><rect x="0.7" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><path d="M-10,-4 Q-11.5,-18 0,-19.5 Q11.5,-18 10,-4 Q0,-1 -10,-4Z" fill="#e0b44a"/><path d="M-9,-10 Q0,-8 9,-10 M0,-18 V-3" fill="none" stroke="#a88738" stroke-width="1.1"/><g transform="translate(0,-34) scale(1.4) translate(0,35)" stroke-width="1.4"><circle cy="-35" r="13" fill="#f6d2b0"/><ellipse cx="-13" cy="-33" rx="2.2" ry="3" fill="#f6d2b0"/><ellipse cx="13" cy="-33" rx="2.2" ry="3" fill="#f6d2b0"/><path d="M-13,-31 Q-14,-49 0,-49 Q14,-49 13,-31 Q0,-26 -13,-31Z" fill="#3a2a22"/><path d="M-13,-40 Q-12,-55 0,-55 Q12,-55 13,-40Z" fill="#c8402f"/><rect x="-14" y="-43" width="28" height="6" rx="3" fill="#fbf6ea"/><circle cx="0" cy="-57" r="4" fill="#fbf6ea"/></g></g></g></g><g class="j j3"><g class="kd"><ellipse cx="292" cy="518" rx="12.3" ry="3.2" fill="#5d7391" opacity=".35" stroke="none"/><g transform="translate(292,518) scale(-0.9,0.9)"><path d="M-6,-14 L-10,-8" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M-6,-14 L-10,-8" fill="none" stroke="#5f8fb0" stroke-width="4.4"/><circle cx="-10" cy="-8" r="2.6" fill="#d8413a" stroke-width="1.2"/><path d="M6,-14 L10,-8" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M6,-14 L10,-8" fill="none" stroke="#5f8fb0" stroke-width="4.4"/><circle cx="10" cy="-8" r="2.6" fill="#d8413a" stroke-width="1.2"/><rect x="-6" y="-7" width="5.5" height="7" rx="2.7" fill="#4a3f38"/><rect x="-6.3" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><rect x="0.8" y="-7" width="5.5" height="7" rx="2.7" fill="#4a3f38"/><rect x="0.5" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><path d="M-10,-4 Q-11.5,-18 0,-19.5 Q11.5,-18 10,-4 Q0,-1 -10,-4Z" fill="#5f8fb0"/><path d="M-9,-10 Q0,-8 9,-10 M0,-18 V-3" fill="none" stroke="#476b84" stroke-width="1.1"/><g transform="translate(0,-34) scale(1.4) translate(0,35)" stroke-width="1.4"><circle cy="-35" r="13" fill="#e2ae86"/><ellipse cx="9.5" cy="-30" rx="4" ry="5" fill="#e2ae86"/><ellipse cx="12.6" cy="-33" rx="2.2" ry="3" fill="#e2ae86"/><g transform="translate(-.9,-35) scale(1.1,1) translate(0,35)"><path d="M-13,-31 Q-14,-49 0,-49 Q14,-49 13,-31 Q0,-26 -13,-31Z" fill="#8a5a30"/></g><g transform="translate(-1,0)"><path d="M-13,-40 Q-12,-55 0,-55 Q12,-55 13,-40Z" fill="#e0b44a"/><rect x="-14" y="-43" width="28" height="6" rx="3" fill="#fbf6ea"/><circle cx="0" cy="-57" r="4" fill="#fbf6ea"/></g></g></g></g><g class="ku"><ellipse cx="292" cy="518" rx="12.3" ry="3.2" fill="#5d7391" opacity=".35" stroke="none"/><g transform="translate(292,518) scale(-0.9,0.9)"><path d="M-6,-14 L-21,-26" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M-6,-14 L-21,-26" fill="none" stroke="#5f8fb0" stroke-width="4.4"/><circle cx="-21" cy="-26" r="2.6" fill="#d8413a" stroke-width="1.2"/><path d="M6,-14 L21,-26" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M6,-14 L21,-26" fill="none" stroke="#5f8fb0" stroke-width="4.4"/><circle cx="21" cy="-26" r="2.6" fill="#d8413a" stroke-width="1.2"/><rect x="-6" y="-7" width="5.5" height="7" rx="2.7" fill="#4a3f38"/><rect x="-6.3" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><rect x="0.8" y="-7" width="5.5" height="7" rx="2.7" fill="#4a3f38"/><rect x="0.5" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><path d="M-10,-4 Q-11.5,-18 0,-19.5 Q11.5,-18 10,-4 Q0,-1 -10,-4Z" fill="#5f8fb0"/><path d="M-9,-10 Q0,-8 9,-10 M0,-18 V-3" fill="none" stroke="#476b84" stroke-width="1.1"/><g transform="translate(0,-34) scale(1.4) translate(0,35)" stroke-width="1.4"><circle cy="-35" r="13" fill="#a8724f"/><ellipse cx="9.5" cy="-30" rx="4" ry="5" fill="#a8724f"/><ellipse cx="12.6" cy="-33" rx="2.2" ry="3" fill="#a8724f"/><g transform="translate(-.9,-35) scale(1.1,1) translate(0,35)"><path d="M-13,-31 Q-14,-49 0,-49 Q14,-49 13,-31 Q0,-26 -13,-31Z" fill="#8a5a30"/></g><g transform="translate(-1,0)"><path d="M-13,-40 Q-12,-55 0,-55 Q12,-55 13,-40Z" fill="#e0b44a"/><rect x="-14" y="-43" width="28" height="6" rx="3" fill="#fbf6ea"/><circle cx="0" cy="-57" r="4" fill="#fbf6ea"/></g></g></g></g></g><g class="j j1"><g class="kd"><ellipse cx="330" cy="498" rx="15.6" ry="4.1" fill="#5d7391" opacity=".35" stroke="none"/><g transform="translate(330,498) scale(-1.2,1.2)"><path d="M-6,-14 L-10,-8" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M-6,-14 L-10,-8" fill="none" stroke="#4f8a5b" stroke-width="4.4"/><circle cx="-10" cy="-8" r="2.6" fill="#d8413a" stroke-width="1.2"/><path d="M6,-14 L10,-8" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M6,-14 L10,-8" fill="none" stroke="#4f8a5b" stroke-width="4.4"/><circle cx="10" cy="-8" r="2.6" fill="#d8413a" stroke-width="1.2"/><rect x="-6" y="-7" width="5.5" height="7" rx="2.7" fill="#4a5568"/><rect x="-6.3" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><rect x="0.8" y="-7" width="5.5" height="7" rx="2.7" fill="#4a5568"/><rect x="0.5" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><path d="M-10,-4 Q-11.5,-18 0,-19.5 Q11.5,-18 10,-4 Q0,-1 -10,-4Z" fill="#4f8a5b"/><path d="M-9,-10 Q0,-8 9,-10 M0,-18 V-3" fill="none" stroke="#3b6844" stroke-width="1.1"/><g transform="translate(0,-34) scale(1.4) translate(0,35)" stroke-width="1.4"><circle cy="-35" r="13" fill="#c98d64"/><ellipse cx="9.5" cy="-30" rx="4" ry="5" fill="#c98d64"/><ellipse cx="12.6" cy="-33" rx="2.2" ry="3" fill="#c98d64"/><g transform="translate(-.9,-35) scale(1.1,1) translate(0,35)"><path d="M-13,-31 Q-14,-49 0,-49 Q14,-49 13,-31 Q0,-26 -13,-31Z" fill="#d9d2c6"/></g><g transform="translate(-1,0)"><path d="M-13,-40 Q-12,-55 0,-55 Q12,-55 13,-40Z" fill="#c8402f"/><rect x="-14" y="-43" width="28" height="6" rx="3" fill="#fbf6ea"/><circle cx="0" cy="-57" r="4" fill="#fbf6ea"/></g></g></g></g><g class="ku"><ellipse cx="330" cy="498" rx="15.6" ry="4.1" fill="#5d7391" opacity=".35" stroke="none"/><g transform="translate(330,498) scale(-1.2,1.2)"><path d="M-6,-14 L-21,-26" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M-6,-14 L-21,-26" fill="none" stroke="#4f8a5b" stroke-width="4.4"/><circle cx="-21" cy="-26" r="2.6" fill="#d8413a" stroke-width="1.2"/><path d="M6,-14 L21,-26" fill="none" stroke="#2b2420" stroke-width="7.2"/><path d="M6,-14 L21,-26" fill="none" stroke="#4f8a5b" stroke-width="4.4"/><circle cx="21" cy="-26" r="2.6" fill="#d8413a" stroke-width="1.2"/><rect x="-6" y="-7" width="5.5" height="7" rx="2.7" fill="#4a5568"/><rect x="-6.3" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><rect x="0.8" y="-7" width="5.5" height="7" rx="2.7" fill="#4a5568"/><rect x="0.5" y="-3.4" width="6.1" height="3.6" rx="1.6" fill="#6b4a32"/><path d="M-10,-4 Q-11.5,-18 0,-19.5 Q11.5,-18 10,-4 Q0,-1 -10,-4Z" fill="#4f8a5b"/><path d="M-9,-10 Q0,-8 9,-10 M0,-18 V-3" fill="none" stroke="#3b6844" stroke-width="1.1"/><g transform="translate(0,-34) scale(1.4) translate(0,35)" stroke-width="1.4"><circle cy="-35" r="13" fill="#c98d64"/><ellipse cx="9.5" cy="-30" rx="4" ry="5" fill="#c98d64"/><ellipse cx="12.6" cy="-33" rx="2.2" ry="3" fill="#c98d64"/><g transform="translate(-.9,-35) scale(1.1,1) translate(0,35)"><path d="M-13,-31 Q-14,-49 0,-49 Q14,-49 13,-31 Q0,-26 -13,-31Z" fill="#d9d2c6"/></g><g transform="translate(-1,0)"><path d="M-13,-40 Q-12,-55 0,-55 Q12,-55 13,-40Z" fill="#c8402f"/><rect x="-14" y="-43" width="28" height="6" rx="3" fill="#fbf6ea"/><circle cx="0" cy="-57" r="4" fill="#fbf6ea"/></g></g></g></g></g><path d="M-1400,550 C-700,520 -212,588 -4,556 Q100,540 195,552 Q300,564 394,556 C582,540 1000,590 1800,550 V1600 H-1400Z" fill="#2f3a4a" stroke="none"/></g></svg>';
const XCSS='#loadOv.xm{overflow:hidden}#loadOv.xm .lcardL{padding:0;width:100%;display:flex;flex-direction:column;align-items:center}#loadOv .xt{display:block;width:min(100vw,calc((100vh - 150px)*.689));height:auto;overflow:visible}#loadOv.xm .lt,#loadOv.xm small{position:relative}#loadOv.xm .lt{margin-top:18px}#loadOv .x{opacity:0;transition:opacity .35s}#loadOv .x.on{opacity:1}#loadOv .ku{display:none}#loadOv .full .ku{display:inline}#loadOv .full .kd{display:none}#loadOv .full .j{animation:xjp .55s ease-in-out infinite}#loadOv .full .j2{animation-delay:.14s}#loadOv .full .j3{animation-delay:.28s}#loadOv .tw{animation:xtw 1.8s ease-in-out infinite}#loadOv .t1{animation-delay:.6s}#loadOv .t2{animation-delay:1.2s}#loadOv .st{transform-origin:195px 90px;animation:xst 1.3s ease-in-out infinite}#loadOv .xsn{position:absolute;left:0;top:-100%;width:100%;height:200%;pointer-events:none;will-change:transform;animation:xsn 14s linear infinite}#loadOv .xsn.b{animation-duration:22s;opacity:.6}@keyframes xjp{50%{transform:translateY(-6px)}}@keyframes xtw{50%{opacity:.62}}@keyframes xst{50%{transform:scale(1.12)}}@keyframes xsn{to{transform:translateY(50%)}}';
function xSnow(k,n,r){let h='';for(let i=0;i<n;i++){k=k*16807%2147483647;const x=k%1000/10;k=k*16807%2147483647;const y=k%500/10,q=(r+k%3*.6).toFixed(1);for(const Y of[y,y+50])h+='<circle cx="'+x+'%" cy="'+Y+'%" r="'+q+'"/>'}return '<svg class="xsn'+(r<1.5?' b':'')+'" aria-hidden="true" fill="#fff">'+h+'</svg>'}
function xBuild(o){const s=document.createElement('style');s.textContent=XCSS;document.head.appendChild(s);o.classList.add('xm');
 o.innerHTML='<div class="lcardL">'+XSVG+'<div class="lt">故事即將開始⋯</div><small>聖誕樹正一圈圈亮起來，請稍等</small></div>'+xSnow(77,26,1.6)+xSnow(991,30,1)}
function xDraw(){for(let k=1;k<=5;k++){const v=XN>=k;document.querySelectorAll('#loadOv .x'+k).forEach(e=>e.classList.toggle('on',v))}const t=document.querySelector('#loadOv .xt');if(t)t.classList.toggle('full',XN>=5)}
function xStep(){XTM=0;if(XN<XT){XN++;xDraw()}if(XN<XT)XTM=setTimeout(xStep,190);else if(XCB&&XN>=XT){const f=XCB;XCB=null;setTimeout(f,XN>=5?480:60)}}
function xBar(r){if(XCB)return;if(!XBOOT){XN=XT=Math.max(1,Math.round(5*r));xDraw();return}
 const n=!XTWO?Math.max(1,Math.round(5*r)):BGBUSY?3+Math.round(2*r):1+Math.round(2*r);XT=Math.max(XT,n);if(!XTM&&XN<XT)XTM=setTimeout(xStep,XN?190:40)}
/* 等燈全部亮完再做 fn（不是聖誕版、不是剛打開時直接做） */
function xWait(fn,to=5){if(!XMAS||!XBOOT){fn();return}XT=Math.max(XT,to);XCB=()=>{if(to>=5)XBOOT=false;fn()};if(!XTM)XTM=setTimeout(xStep,XN<XT?190:0)}
function loadOv(on){let o=document.getElementById('loadOv');
 if(!o){o=document.createElement('div');o.id='loadOv';if(XMAS)xBuild(o);else   /* 2026-11-22c 使用者選 D 點亮提燈：夜晚提燈＋5 盞小燈（進度），主標題「故事即將開始⋯」 */
  o.innerHTML='<div class="lcardL"><svg class="lamp" viewBox="0 0 200 230" aria-hidden="true"><circle cx="100" cy="120" r="96" fill="url(#lgl)"/><defs><radialGradient id="lgl"><stop offset="0" stop-color="#ffd36a" stop-opacity=".9"/><stop offset=".55" stop-color="#ff9a3c" stop-opacity=".3"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient></defs><path d="M76 40 q24 -32 48 0" fill="none" stroke="#e8c49a" stroke-width="5" stroke-linecap="round"/><path d="M68 62 L132 62 L142 82 L58 82 Z" fill="#7a4a2c" stroke="#2b2420" stroke-width="2.5" stroke-linejoin="round"/><path d="M62 82 L138 82 L150 186 L50 186 Z" fill="#ffe9a8" stroke="#2b2420" stroke-width="2.5" stroke-linejoin="round"/><path d="M100 82 L100 186 M76 82 L74 186 M124 82 L126 186" stroke="#2b2420" stroke-width="2" opacity=".5"/><g class="fl"><path d="M100 112 Q78 146 100 170 Q122 146 100 112Z" fill="#f5a03a" stroke="#2b2420" stroke-width="2"/><path d="M100 136 Q90 154 100 166 Q110 154 100 136Z" fill="#ffe27a"/></g><path d="M44 186 L156 186 L148 208 L52 208 Z" fill="#7a4a2c" stroke="#2b2420" stroke-width="2.5" stroke-linejoin="round"/><g fill="#ffe27a"><circle cx="24" cy="170" r="3.5" class="ff"/><circle cx="178" cy="110" r="3" class="ff f2"/><circle cx="20" cy="96" r="2.6" class="ff f3"/><circle cx="184" cy="190" r="3.5" class="ff f4"/></g></svg><div class="lamps"><i></i><i></i><i></i><i></i><i></i></div><div class="lt">故事即將開始⋯</div><small>燈火正一盞盞點起來，請稍等</small></div>';document.body.appendChild(o)}
 o.classList.toggle('on',!!on);loadBar()}
function loadBar(){const r=Math.min(1,LOADP[0]/Math.max(1,LOADP[1])),n=Math.max(1,Math.round(5*r));if(XMAS){xBar(r);return}document.querySelectorAll('#loadOv .lamps i').forEach((e,k)=>e.classList.toggle('on',k<n))}
function whenReady(fn){if(!BGBUSY){fn();return true}if(!BGWAIT.length)loadOv(true);BGWAIT.push(fn);return false}
/* 照順序一個一個執行 steps（每一步是 cb=>…），每做完一步更新讀取條 */
function runSteps(steps,done){LOADP=[0,steps.length];loadBar();const next=()=>{if(!steps.length){done();return}const f=steps.shift();f(()=>{LOADP[0]++;loadBar();next()})};next()}
function ensureLevel(n,cb,fail){const L=LEVELS[n];if(!L||!L.file||L.types||loadedLv[n]==='ok'){cb();return}
 if(L.pre&&loadedLv['pre:'+L.pre]!=='ok'){const k='pre:'+L.pre;if(loadedLv[k]&&loadedLv[k].push){loadedLv[k].push(()=>ensureLevel(n,cb,fail));return}
  loadedLv[k]=[()=>ensureLevel(n,cb,fail)];const ps=document.createElement('script');ps.src=vs_(L.pre);ps.onload=()=>{const q=loadedLv[k];loadedLv[k]='ok';q.forEach(c=>c())};
  ps.onerror=()=>{fileForget(L.pre);loadedLv[k]=null;ps.remove();setTimeout(()=>toast(`找不到 ${L.pre}，請確認它和 index.html 放在同一個資料夾`,4200),1500);fail&&fail()};document.head.appendChild(ps);return}
 if(loadedLv[n]&&loadedLv[n].push){loadedLv[n].push([cb,fail]);return}
 loadedLv[n]=[[cb,fail]];const sc=document.createElement('script');sc.src=vs_(L.file);
 sc.onload=()=>{const q=loadedLv[n];loadedLv[n]='ok';q.forEach(([c])=>c())};
 sc.onerror=()=>{fileForget(L.file);const q=loadedLv[n];loadedLv[n]=null;sc.remove();setTimeout(()=>toast(`找不到 ${L.file}，請確認它和 index.html 放在同一個資料夾`,4200),1500);q.forEach(([,fl])=>fl&&fl())};
 document.head.appendChild(sc)}
/* 主線關卡 n 載好之後，把出發地是 n 的秘境也載進來（秘境入口寫在秘境自己的檔案） */
function ensureFull(n,cb){ensureLevel(n,()=>{const S=SECRET_IDS.filter(s=>LEVELS[s].home===n).concat(FIND_IDS.filter(m=>LEVELS[m].find.from===n&&(canFind(m)||isFound(m)))),next=()=>S.length?ensureLevel(S.shift(),next,next):cb();next()},cb)} /* 出口在這一關的新關卡（find）也一起載入 */
function ensureUpTo(m,cb){const need=[];for(let n=1;n<=m;n++)if(LEVELS[n]&&LEVELS[n].file)need.push(n);
 const next=()=>need.length?ensureFull(need.shift(),next):cb();next()}
/* ================= 2026-11-27d 自動更新（使用者選 B） =================
   使用者：每次更新都要提醒玩家重新整理很麻煩。
   玩的時候（切回遊戲、過關、每 5 分鐘）偷偷讀 ver.json，版本碼和開機時不一樣＝有新版（UPD=1）。
   不在找東西的時候更新：打開冒險地圖、換關卡、再玩一次時，先記下玩家要做的事（sessionStorage townhunt-upd），
   蓋提燈讀取畫面、重新整理（reload 會重新確認 index.html；各檔案的 ?v= 換了就抓新的），開機後接著做那件事。進度本來就存在 localStorage，不會掉。
   測試模式、沒有 ver.json 時不檢查。 */
let UPD=0,UPDT=0;
function updCheck(force){if(window.TEST_LEVEL||UPD||!window.VER||!VER.v||document.hidden)return;const t=Date.now();if(!force&&t-UPDT<60000)return;UPDT=t;
 fetch('ver.json?t='+t,{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.v&&j.f&&j.v!==VER.v)UPD=1}).catch(()=>{});
 if(!UPD)[...MISSF].forEach(f=>fileAsk(f).then(r=>{if(r>0&&!UPD)UPD=1}))} /* 12-23f 原本還沒上傳的關卡放上去了 → 也算有新版 */
function updNow(todo){if(UPD!==1)return false;UPD=2;try{sessionStorage.setItem('townhunt-upd',JSON.stringify(todo))}catch(_){}
 cloudTick(1);st.running=false;clearInterval(timer);toast('小鎮有新消息，馬上回來⋯',2000);setTimeout(()=>{loadOv(true);location.reload()},700);return true}
function updAfter(){let t=null;try{t=JSON.parse(sessionStorage.getItem('townhunt-upd')||'null');sessionStorage.removeItem('townhunt-upd')}catch(_){}return t}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updCheck()});
setInterval(()=>updCheck(true),300000);
/* ================= 雲端存檔（2026-11-28a 使用者；11-28d 加流水帳 thlog） =================
   使用者決定：破完第 1 關才請玩家取名字；系統另外發一組 8 碼代碼（玩家看不到）；資料只有使用者看得到（Google 試算表）。
   換手機的按鈕只在測試模式出現（選單「🧪 雲端存檔」）；一般玩家換手機：使用者從試算表查代碼，傳「搬家連結」index.html?move=代碼。
   上傳：過關時、打開冒險地圖時（1 分鐘內不重傳）；切到背景時有新紀錄就用 sendBeacon 補傳；失敗會記著，下次再傳。
   每關記錄 townhunt-stats {L:{關卡:{s 開始次數,w 過關次數,t 秒,h 提示次數}}}（沒過關就離開＝s−w，在試算表算）。
   測試模式、?test=n 都不記錄、不上傳。名字和代碼存在 thcloud（不是 townhunt- 開頭，重置進度不會清掉）。
   後端程式：Code.gs（Google Apps Script），合併規則和下面的 mergeSave 一樣，改一邊要兩邊一起改。 */
const CLOUD_URL='https://script.google.com/macros/s/AKfycbwFssqv7_iKp3PPGrvFnU0dRQYxKgflK6r9mb5Hkqip54_FwbAakXU_Z_y-ySDlP33F/exec';/* ← 部署好的 Apps Script 網址（https://script.google.com/macros/s/…/exec）貼在引號裡；空的＝不上傳 */
const CLK='thcloud',STK='townhunt-stats';
let CLD={name:'',code:'',last:0,pend:0,dirty:0};try{Object.assign(CLD,JSON.parse(localStorage.getItem(CLK)||'{}'))}catch(_){}
const saveCLD=()=>{try{localStorage.setItem(CLK,JSON.stringify(CLD))}catch(_){}};
let STATS={L:{}};try{const v=JSON.parse(localStorage.getItem(STK)||'null');if(v&&v.L)STATS=v}catch(_){}
const saveStats=()=>{try{localStorage.setItem(STK,JSON.stringify(STATS))}catch(_){}CLD.dirty=1;saveCLD()};
const cloudOn=()=>!testMode&&!window.TEST_LEVEL;
const cloudCode=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';const r=new Uint32Array(8);try{crypto.getRandomValues(r)}catch(_){for(let i=0;i<8;i++)r[i]=Math.random()*1e9}for(let i=0;i<8;i++)s+=A[r[i]%A.length];return s};
const statOf=n=>STATS.L[n]||(STATS.L[n]={s:0,w:0,t:0,h:0});
let CL={lv:0,t0:0,h:0};
/* 把這一局到現在的時間、提示加進記錄；end＝這一局結束了 */
function cloudTick(end,won){const run=CL.lv&&cloudOn()&&typeof st!=='undefined'&&st&&st.running;if(run&&!document.hidden){const now=performance.now(),R=statOf(CL.lv),dt=(now-CL.t0)/1000;if(dt>0&&dt<7200){R.t=Math.round((R.t+dt)*10)/10;CL.sec=(CL.sec||0)+dt}const hu=st.hintsUsed||0;if(hu>CL.h)R.h+=hu-CL.h;CL.t0=now;CL.h=hu;saveStats()}
 if(end&&run&&!won)logPush({t:Date.now(),lv:CL.lv,r:'離開',s:Math.round(CL.sec||0),h:CL.h,st:0,m:gMode(),k:gKind(0)}); /* 2026-11-28d 流水帳：沒過關就換關、重新開始 */
 if(end)CL.lv=0}
/* 2026-12-04 使用者：流水帳加「模式」（一般／委託）和「類型」（找東西／找線索／路過），分出只進來找路人問路的局。
   CL.c＝這局點了幾次會說話的人（路人台詞、找路提示的「…」路人、入口角色等場景互動）。類型：過關或找到 3 個以上＝找東西；
   找到 0～2 個、有對話＝找線索；沒對話、不到 30 秒＝路過；其他（待超過 30 秒、沒對話、找到 0～2 個）＝找東西。 */
const gMode=()=>CL.m||(TYPES&&TYPES._g?'委託':'一般'); /* cloudStart 時記下（換關時 setLevel 會先改掉 TYPES） */
function gKind(won){if(won)return '找東西';const f=CL.f||0;
 if(f>=3)return '找東西';if(CL.c>0)return '找線索';if((CL.sec||0)<30)return '路過';return '找東西'}
const talkTick=()=>{if(CL&&CL.lv)CL.c=(CL.c||0)+1};
function cloudStart(){if(!cloudOn()){CL.lv=0;return}CL={lv:level,t0:performance.now(),h:0,sec:0,c:0,f:0,m:TYPES&&TYPES._g?'委託':'一般'};statOf(level).s++;saveStats()}
let CLEV=null;
function cloudWin(){CLEV=null;if(!cloudOn()||!CL.lv)return;const n=CL.lv;cloudTick(1,1);statOf(n).w++;saveStats();CLEV={t:Date.now(),lv:n,r:'過關',s:Math.round(CL.sec||0),h:CL.h,st:0,m:gMode(),k:'找東西'}}
/* 流水帳（2026-11-28d 使用者）：每一局結束（過關、沒過關就換關／重新開始）記一筆，存在 thlog，上傳成功就清掉；最多留 300 筆。
   直接關掉遊戲時那一局不會記（開始次數還是有算）。 */
let LOG=[];try{const v=JSON.parse(localStorage.getItem('thlog')||'[]');if(Array.isArray(v))LOG=v}catch(_){}
const saveLog=()=>{try{localStorage.setItem('thlog',JSON.stringify(LOG))}catch(_){}};
function logPush(e){LOG.push(e);if(LOG.length>300)LOG.splice(0,LOG.length-300);saveLog();CLD.dirty=1;saveCLD()}
function cloudSnap(){const S={};try{Object.keys(localStorage).forEach(k=>{if(k.startsWith('townhunt-')&&k!=='townhunt-test'&&k!=='townhunt-muted')S[k]=localStorage.getItem(k)})}catch(_){}return S}
const cloudDev=()=>{const u=navigator.userAgent;return /iPad/.test(u)?'iPad':/iPhone/.test(u)?'iPhone':/Android/.test(u)?'Android':/Mac/.test(u)?'Mac':/Windows/.test(u)?'Windows':'其他'};
const cloudBody=n=>JSON.stringify({act:'save',code:CLD.code,name:CLD.name,dev:cloudDev(),save:cloudSnap(),log:LOG.slice(0,n)});
let CLBUSY=0;
function cloudSync(force,cb,manual){const ready=CLOUD_URL&&CLD.code&&CLD.name;if(!ready||(!cloudOn()&&!manual)){cb&&cb({ok:false,err:ready?'test':'off'});return}
 if(CLBUSY||(!force&&!CLD.pend&&Date.now()-CLD.last<60000)){cb&&cb({ok:false,err:'busy'});return}CLBUSY=1;cloudTick();const nL=LOG.length;
 fetch(CLOUD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:cloudBody(nL)}).then(r=>r.json()).then(j=>{CLBUSY=0;if(j&&j.ok){CLD.last=Date.now();CLD.pend=0;CLD.dirty=0;LOG.splice(0,nL);saveLog()}else CLD.pend=1;saveCLD();cb&&cb(j||{ok:false})})
 .catch(e=>{CLBUSY=0;CLD.pend=1;saveCLD();cb&&cb({ok:false,err:String(e)})})}
document.addEventListener('visibilitychange',()=>{if(document.hidden){cloudTick();if(cloudOn()&&CLOUD_URL&&CLD.code&&CLD.name&&(CLD.dirty||CLD.pend)&&navigator.sendBeacon){try{const nL=LOG.length;if(navigator.sendBeacon(CLOUD_URL,new Blob([cloudBody(nL)],{type:'text/plain;charset=utf-8'}))){CLD.last=Date.now();CLD.dirty=0;CLD.pend=0;saveCLD();LOG.splice(0,nL);saveLog()}}catch(_){}}}else CL.t0=performance.now()});
window.addEventListener('online',()=>{if(CLD.pend)cloudSync(true)});
/* 合併兩份存檔（和 Code.gs 一樣）：最佳時間取小的、其他數字取大的、陣列取聯集、物件逐項合併；今天的探索次數、文字用 A */
const cParse=v=>{try{return JSON.parse(v)}catch(_){return v}};
function mergeVal(a,b,key){if(a===undefined)return b;if(b===undefined)return a;
 if(typeof a==='number'&&typeof b==='number')return /best/.test(key)?Math.min(a,b):Math.max(a,b);
 if(Array.isArray(a)&&Array.isArray(b)){const o=a.slice();b.forEach(x=>{if(!o.includes(x))o.push(x)});return o}
 if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)){const r={};Object.keys(a).concat(Object.keys(b)).forEach(k=>{if(!(k in r))r[k]=mergeVal(a[k],b[k],k)});return r}
 if(typeof a==='boolean'||typeof b==='boolean')return !!(a||b);return a}
function mergeSave(A,B){const R={};Object.keys(A).concat(Object.keys(B)).forEach(k=>{if(k in R)return;if(!(k in A)){R[k]=B[k];return}if(!(k in B)||k==='townhunt-day'){R[k]=A[k];return}const m=mergeVal(cParse(A[k]),cParse(B[k]),k);R[k]=typeof m==='string'?m:JSON.stringify(m)});return R}
/* 小視窗（取名字、搬家、測試用） */
function cloudCard(html){let ov=$('#cloudOv');if(!ov){ov=document.createElement('div');ov.id='cloudOv';ov.className='overlay';ov.style.zIndex=75;document.body.appendChild(ov)}ov.classList.remove('hide');ov.innerHTML=`<div class="pcard" style="padding:22px 18px 18px;text-align:center">${html}</div>`;return ov}
const cloudClose=()=>{const ov=$('#cloudOv');if(ov)ov.classList.add('hide')};
const CINP='width:100%;box-sizing:border-box;font:inherit;font-size:19px;padding:10px 12px;border:2.5px solid var(--ink);border-radius:14px;background:#fff;text-align:center;margin:0 0 12px';
const cEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
/* 破完第 1 關才問名字（舊玩家下次過關或打開地圖時問） */
function cloudAsk(){if(!cloudOn()||CLD.name||starsOf(1)<1||($('#cloudOv')&&!$('#cloudOv').classList.contains('hide')))return;
 const ov=cloudCard(`<small style="display:block;color:var(--muted);font-size:13px;letter-spacing:.2em">旅人登記</small><b style="font-size:23px;display:block;margin:2px 0 10px">旅人，請留下你的名字</b>
 <p style="margin:0 0 12px;font-size:15px;line-height:1.65">小鎮的居民想記住你。<br>之後的冒險，大家都會這樣稱呼你！</p>
 <input id="cName" maxlength="12" placeholder="你的名字" autocomplete="off" style="${CINP}"><button class="pbtn" id="cNameGo" disabled style="opacity:.5">就叫這個名字</button>`);
 const inp=ov.querySelector('#cName'),go=ov.querySelector('#cNameGo'),val=()=>inp.value.replace(/[<>=\u0000-\u001f]/g,'').trim().slice(0,12);
 inp.oninput=()=>{const ok=!!val();go.disabled=!ok;go.style.opacity=ok?1:.5};
 inp.onkeydown=e=>{if(e.key==='Enter'&&val())go.onclick()};
 go.onclick=()=>{const v=val();if(!v)return;CLD.name=v;if(!CLD.code)CLD.code=cloudCode();CLD.pend=1;saveCLD();cloudClose();toast(`歡迎你，${v}！`,2400);cloudSync(true)}}
/* 搬家連結：index.html?move=代碼（在 boot 最前面處理，處理完重新整理） */
function cloudMoveBoot(){let mv='';try{mv=(new URLSearchParams(location.search).get('move')||'').toUpperCase()}catch(_){}if(!mv)return false;
 const clean=()=>{const u=new URL(location.href);u.searchParams.delete('move');location.replace(u.pathname+u.search+u.hash)};
 const ld=$('#loading');if(ld)ld.style.visibility='hidden';
 if(!CLOUD_URL||!/^[A-Z2-9]{8}$/.test(mv)){cloudCard(`<b style="font-size:21px;display:block;margin:0 0 10px">搬家連結不能用</b><p style="margin:0 0 14px;font-size:15px">這個連結好像不完整，先照原本的進度玩吧！</p><button class="pbtn" id="cOk">好</button>`).querySelector('#cOk').onclick=clean;return true}
 cloudCard(`<b style="font-size:21px;display:block;margin:6px 0">正在找你的行李⋯</b>`);
 fetch(CLOUD_URL+'?act=load&code='+mv).then(r=>r.json()).then(j=>{
  if(!j||!j.ok){cloudCard(`<b style="font-size:21px;display:block;margin:0 0 10px">找不到這位旅人</b><p style="margin:0 0 14px;font-size:15px">連結可能打錯了，先照原本的進度玩吧！</p><button class="pbtn" id="cOk">好</button>`).querySelector('#cOk').onclick=clean;return}
  const ov=cloudCard(`<small style="display:block;color:var(--muted);font-size:13px;letter-spacing:.2em">搬家</small><b style="font-size:22px;display:block;margin:2px 0 10px">找到旅人「${cEsc(j.name)}」的行李！</b>
  <p style="margin:0 0 14px;font-size:15px;line-height:1.65">要搬到這支手機嗎？<br>這支手機原本的進度也會留著，合在一起。</p><button class="pbtn" id="cYes">搬過來</button><button class="sbtn" id="cNo" style="margin-top:10px;width:100%">先不要</button>`);
  ov.querySelector('#cNo').onclick=clean;
  ov.querySelector('#cYes').onclick=()=>{const R=mergeSave(cloudSnap(),j.save||{});try{Object.keys(R).forEach(k=>localStorage.setItem(k,R[k]))}catch(_){}
   CLD={name:j.name,code:mv,last:0,pend:1,dirty:1};saveCLD();cloudCard(`<b style="font-size:21px;display:block;margin:6px 0">搬好了！歡迎回來，${cEsc(j.name)}</b>`);setTimeout(clean,1400)}})
 .catch(()=>{cloudCard(`<b style="font-size:21px;display:block;margin:0 0 10px">連不上小鎮郵局</b><p style="margin:0 0 14px;font-size:15px">請確認有網路，再點一次搬家連結。</p><button class="pbtn" id="cOk">好</button>`).querySelector('#cOk').onclick=clean});
 return true}
/* 測試模式：選單「🧪 雲端存檔」（看名字、代碼、搬家連結，測連線、手動上傳） */
function cloudPanel(){const link=CLD.code?location.origin+location.pathname+'?move='+CLD.code:'';const when=CLD.last?new Date(CLD.last).toLocaleString('zh-TW'):'還沒上傳過';
 const ov=cloudCard(`<b style="font-size:21px;display:block;margin:0 0 10px">🧪 雲端存檔</b>
 <div style="text-align:left;font-size:15px;line-height:1.8;margin:0 0 10px">網址：${CLOUD_URL?'已設定':'<b style="color:#c4473a">還沒設定（core.js 的 CLOUD_URL）</b>'}<br>名字：${CLD.name?cEsc(CLD.name):'（還沒取）'}<br>代碼：<b>${CLD.code||'（還沒有）'}</b><br>上次上傳：${when}${CLD.pend?'（有等待上傳的資料）':''}</div>
 <input id="cName" maxlength="12" placeholder="名字（測試用，可改）" value="${cEsc(CLD.name)}" style="${CINP};font-size:16px;padding:8px">
 ${link?`<input id="cLink" readonly value="${cEsc(link)}" style="${CINP};font-size:12px;padding:8px"><button class="sbtn" id="cCopy" style="width:100%;margin-bottom:8px">複製搬家連結</button>`:''}
 <button class="sbtn" id="cPing" style="width:100%;margin-bottom:8px">測試連線</button><button class="sbtn" id="cUp" style="width:100%;margin-bottom:8px">用現在的進度上傳一次</button>
 <p id="cMsg" style="margin:0 0 10px;font-size:14px;min-height:20px;color:var(--muted)"></p><button class="pbtn" id="cOk">關閉</button>`);
 const msg=t=>ov.querySelector('#cMsg').textContent=t;
 ov.querySelector('#cOk').onclick=cloudClose;
 const cp=ov.querySelector('#cCopy');if(cp)cp.onclick=()=>{const i=ov.querySelector('#cLink');i.select();try{navigator.clipboard.writeText(i.value).then(()=>msg('已複製'),()=>{document.execCommand('copy');msg('已複製')})}catch(_){document.execCommand('copy');msg('已複製')}};
 ov.querySelector('#cPing').onclick=()=>{if(!CLOUD_URL){msg('還沒設定網址');return}msg('連線中⋯');fetch(CLOUD_URL+'?act=ping').then(r=>r.json()).then(j=>msg(j&&j.ok?'✅ 連得上（後端版本 '+j.ver+'）':'❌ 回應不對')).catch(e=>msg('❌ 連不上：'+e))};
 ov.querySelector('#cUp').onclick=()=>{const v=ov.querySelector('#cName').value.replace(/[<>=\u0000-\u001f]/g,'').trim().slice(0,12);if(!v){msg('先填名字');return}CLD.name=v;if(!CLD.code)CLD.code=cloudCode();saveCLD();msg('上傳中⋯');cloudSync(true,j=>{if(j&&j.ok){msg('✅ 上傳好了，去試算表看看');setTimeout(cloudPanel,1200)}else msg('❌ 沒成功：'+((j&&j.err)||''))},1)}}
{const a=document.getElementById('tGiver');if(a){const b=document.createElement('button');b.id='tCloud';b.className='tbtn';b.style.display='none';b.innerHTML='<span>🧪 雲端存檔（代碼、搬家連結）</span>';b.onclick=()=>{closeMenu();cloudPanel()};a.parentNode.insertBefore(b,a)}}
/* 2026-12-05 使用者：測試模式多一顆「直接完成前 20 關」（每關記 3 星、找路關卡記成已發現、坐過過場、物件收進收集冊）→ 公會、第 21 關以後馬上可以測 */
{const a=document.getElementById('tGiver');if(a){const b=document.createElement('button');b.id='tDone20';b.className='tbtn';b.style.display='none';b.innerHTML='<span>🧪 直接完成前 20 關</span>';
 b.onclick=()=>{closeMenu();toast('🧪 處理中⋯',1200);ensureUpTo(20,()=>{for(let n=1;n<=20;n++){const L_=LEVELS[n];if(!L_||L_.secret)continue;
  try{if(!(bestOf(n)>0))localStorage.setItem('townhunt-best-L'+n,'300');if(starsOf(n)<3)localStorage.setItem('townhunt-stars-L'+n,'3')}catch(_){}
  if(L_.find){if(!prog.found.includes(n))prog.found.push(n)}else prog.unlocked=Math.max(prog.unlocked,n);rodeAdd(n);(L_.types||[]).forEach(t=>{try{colAdd(t.id)}catch(_){}})}
  saveProg();try{renderMap()}catch(_){}toast(first20()?'🧪 前 20 關都完成了（3 星），公會和第 21 關以後都開了':'🧪 有關卡沒有完成，請看 Console',2800)})};a.parentNode.insertBefore(b,a)}}
function cloudAfterWin(ns,wait){if(CLEV){CLEV.st=ns||0;logPush(CLEV);CLEV=null}cloudSync(true);if(!wait)setTimeout(cloudAsk,1900)} /* wait：有結尾動畫，過關畫面出來後才問名字 */
/* ================= 還沒上傳的關卡（2026-12-23f 使用者：levels.js 有登記、但 level{n}.js 還沒放上去，就當作沒有這一關） =================
   index.html 在 boot 之前呼叫 fileCheck(boot)：問伺服器找路關卡、秘境、室內的檔案在不在，回 404 的從關卡清單拿掉
   → 路人不提、過關不說「到處問問看」、地圖和公會都不出現。檔案一放上去，下次打開就會出現。
   確認過在的記在 thfiles（不是 townhunt- 開頭，重置進度不清），之後不再問；網路不通、太慢、file://、?test=n 一律當作都在。 */
let FILEOK={};try{FILEOK=JSON.parse(localStorage.getItem('thfiles')||'{}')||{}}catch(_){}
const saveFOK=()=>{try{localStorage.setItem('thfiles',JSON.stringify(FILEOK))}catch(_){}};
const fileForget=f=>{if(FILEOK[f]){delete FILEOK[f];saveFOK()}};
const MISSF=new Set(); /* 確定還沒上傳的檔案 */
/* 2026-12-25b 使用者：網路慢、超過 2.5 秒還沒問到的關卡，路人先不提（地圖副標、過關畫面也不提），問到檔案真的在才提 */
const PENDF=new Set(),sure=n=>{const L=LEVELS[n];return !!L&&!PENDF.has(L.file)&&!(L.pre&&PENDF.has(L.pre))};
const fileAsk=f=>fetch(f+'?t='+Date.now(),{method:'HEAD',cache:'no-store'}).then(r=>r.ok?1:r.status===404?-1:0).catch(()=>0);
function dropMissing(){const gone=n=>{delete LEVELS[n];delete NEXTINFO[n];[MAPNODES,SECRET_IDS,FIND_IDS].forEach(A=>{for(let i=A.length-1;i>=0;i--)if((A===MAPNODES?A[i].n:A[i])===n)A.splice(i,1)})};
 for(let again=true;again;){again=false;LEVELS.forEach((L,n)=>{if(!L||L.types||!(L.find||L.secret))return;
  if(MISSF.has(L.file)||(L.pre&&MISSF.has(L.pre))||(L.find&&!LEVELS[L.find.from])||(L.secret&&!LEVELS[L.home])){gone(n);again=true}})}}
function fileCheck(cb){let done=false;const go=()=>{if(!done){done=true;cb()}};
 if(location.protocol==='file:'||!window.fetch||new URLSearchParams(location.search).has('test')){go();return}
 const F=new Set();LEVELS.forEach(L=>{if(L&&(L.find||L.secret))[L.file,L.pre].forEach(f=>{if(f&&!FILEOK[f])F.add(f)})});
 if(!F.size){go();return}
 F.forEach(f=>PENDF.add(f));
 setTimeout(()=>{if(!done){dropMissing();go()}},2500);
 /* 先問一定在的 core.js：連它都說不在＝這個網站不支援這種問法，全部當作都在 */
 fileAsk('core.js').then(ok=>ok<0?(PENDF.clear(),go()):Promise.all([...F].map(f=>fileAsk(f).then(r=>{if(r)PENDF.delete(f);if(r>0)FILEOK[f]=1;else if(r<0){MISSF.add(f);if(done)dropMissing()}}))).then(()=>{const late=done;saveFOK();dropMissing();go();if(late&&!hintSp)try{pickSecretHint()}catch(_){}}))}
/* ================= boot（index.html 載入 core.js、art.js、levels.js 之後呼叫） ================= */
function boot(){
if(cloudMoveBoot())return; /* 2026-11-28a 搬家連結 ?move=代碼 */
/* 單關測試頁（index.html?test=關卡編號；test.html 會轉過來）：進度只存在記憶體，直接開到那一關，測試模式自動打開 */
const TL=window.TEST_LEVEL;
if(TL){const L=LEVELS[TL];if(!L){$('#loading').textContent=`levels.js 裡沒有第 ${TL} 關：請先在 levels.js 加一行 addLevel({n:${TL},…})`;return}
 const chain=[];if(L.find){let a_=TL;while(LEVELS[a_]&&LEVELS[a_].find){chain.unshift(a_);a_=findAfter(a_)}}const top=L.secret?L.home:L.find?findAfter(chain[0]):TL;prog={unlocked:top,found:chain.slice()};RODE=LEVELS.map((L_,n)=>L_&&n).filter(n=>n&&(n<=top||chain.includes(n)));testMode=true;
 try{localStorage.setItem('townhunt-test','1');localStorage.setItem('townhunt-secret-tip','1');for(let n=1;n<(L.find?top+1:top);n++)localStorage.setItem('townhunt-stars-L'+n,'2');chain.slice(0,-1).forEach(n=>localStorage.setItem('townhunt-stars-L'+n,'2'));if(L.secret)localStorage.setItem('townhunt-best-L'+L.home,'600')}catch(_){}
 const bn=document.createElement('div');bn.id='testBanner';bn.textContent='🧪 單關測試：'+L.title+'（進度不會保存）';
 Object.assign(bn.style,{position:'fixed',left:'50%',bottom:'calc(env(safe-area-inset-bottom) + 2px)',transform:'translateX(-50%)',zIndex:60,background:'#6a5aa8',color:'#fff',font:'12px/1.6 sans-serif',padding:'0 10px',borderRadius:'9px',pointerEvents:'none',whiteSpace:'nowrap'});document.body.appendChild(bn)}
/* 舊玩家補解鎖：已解鎖的最後一關若曾拿到 2 顆星以上，開遊戲時直接開放下一關 */
if(!TL){const before=prog.unlocked;while(linNext(prog.unlocked)&&starsOf(prog.unlocked)>=NEED_STARS)prog.unlocked++;
 if(prog.unlocked>before){saveProg();setTimeout(()=>{const m=MAPNODES.find(m=>m.n===prog.unlocked);toast(`新地點開放：${m?m.name:'新地點'}，打開冒險地圖出發吧！`,3600)},1200)}}
level=Math.min(prog.unlocked,LEVELS.length-1);
if(!TL){try{const v=+String(localStorage.getItem('townhunt-lastlv')||'').replace(/\D/g,'');const L_=LEVELS[v];if(v&&L_&&!L_.secret&&!L_.room&&isOpen(v))level=v}catch(_){}} /* 上次玩到的那一關（go() 還會檢查 rodeHas、檔案有沒有載到） */
/* 給 level{n}.js、secret.js 使用的工具與資料 */
window.TH={CHATSAY,MAPC,NSPOT,NLAKE,NPEAK,EDGELAND,ROADS,T,f,r,sr,pk,ri,rnd,shuffle,limb,shade,wob,OL,SNOW,SKIN,HAIR,SHIRT,PANTS,HATS,kid,chibi,act,wrapAn,heart,bubble,noteM,peekHead,faceHead,headOnly,
 cat,frog,owl,sheep,chicken,anyDog,dog,swan,pine,roundTree,bush,rock,barrel,crate,pot,lamp,bench,sign,fence,reeds,lily,well,tent,campfire,swirl,signpost,signIcon,stall,
 add,mark,canPlace,scatter,SCATREG,SCATOK,skyBirds,chaikin,bow,qBubble,qThink,qMark,QHEART,GC,GR,CELL,occ,mulberry32,DK,balloon,castle,fountain,house,kayak,lighthouse,mushHouse,rowboat,sailboat,tower,windmill,pig,barn,KIND,POOL,VPLAN:VPLANX,REG,SCREG,SCENES,LEVELS,ART,DECOY,BORROW,TARGET,MAPNODES,OCCK,DECOYSKIP,HEAVY,ANIM,ALWAYS,DUR,
 ENDS,ANIMX,ALWAYSX,HEAVYX,SPOTS,BLEND,OCCX,OCCR,SCENE_IMPL,WATERFN,RIDES,MAPHOOKS,mapHook,mapRoute,TAPHOOKS,NGHOOKS,MAPTOP,NEXTINFO,HERE,HOSTK,HOSTN,ferry,OUTFITS,SECRETS,STORIES,SEQ,stTarget,stHelper,stAsk,stNeed,stClue,SKYC,SKYY,FOGFN,EDGEM,EDGED,EDGEDECO,EDGEMY,EDGEFILL,FRINGE,FRINGEX,RESERVE,ROADK,RESETKEYS,BEENF,canDiscover,dayLog,icon,starSvg,HATKIT,EXITS,FIND_IDS,isOpen,isFound,canFind,askExit:n=>askExit(n),drawExits:()=>drawExits(),prog:()=>prog,
 itemsNow:()=>items,fakesNow:()=>fakes,tapAt:(x,y)=>onTap(x*view.s+view.tx,y*view.s+view.ty),foundNow:it=>found(it), /* 測試用 */
 typeOf:id=>LEVELS.slice(1).flatMap(L_=>L_.types||[]).find(t=>t.id===id),colAdd,colClover,colBonus,colStory,reunionCard:(S,cb)=>reunionCard(S,cb),updateCounts,win:()=>win(),goLevel:(n,viaExit)=>goLevel(n,viaExit),level:()=>level,rodeHas,pads:()=>pads(),scr:()=>({w:SW,h:SH,base}),apply:()=>apply(),clampV:()=>clampV(),rezoom:()=>{measure();clampV();apply()},updAnim:()=>updateAnim(),tweenTo:(s,x,y,d,cb)=>tweenTo(s,x,y,d,cb),curtain,pickView,walkPose,DENS,sprites,ride,toast,clockHold,clockRun,burst,floatText,sfx,items:()=>items,game:()=>st,scene:()=>scene,view:()=>view,testOn:()=>testMode,GHOOK,colHas:id=>!!COL.i[id],starsOf,bestOf,openMap:()=>openMap(),first20,lock20,dbg:{clover:()=>clovers,pick:(x,y)=>{const i=pickSprite(x,y);return i===null?null:sprites[i]},sprites:()=>sprites,hint:()=>({sp:hintSp,msg:hintMsg}),step:()=>story&&story.step,storySp:()=>storySp,story:()=>story,center:(x,y)=>{view.s=base*1.4;view.tx=SW/2-x*view.s;view.ty=SH/2-y*view.s;clampV();apply();const r=stage.getBoundingClientRect();return [r.left+x*view.s+view.tx,r.top+y*view.s+view.ty]}},isWater:(x,y)=>isWater(x,y),tone,steamPuff,pineS,cabinSVG};
/* 2026-12-10 使用者：流水帳的「模式」都是「一般」。原因之一：委託模式中關掉遊戲、再打開時，公會程式（guild.js）比第一局晚載入，
   右上角顯示「委託中」，但這一局其實是平常的東西，流水帳也記成一般 → 公會程式載入好時，如果現在這一關應該是委託模式，就照委託模式重開這一局（不另外記一筆）。 */
TH.gReady=()=>{try{const n=level,L=LEVELS[n];if(!L||L.secret||L.room||TYPES._g||!GHOOK.types||!GHOOK.types(n))return;
 if(st.running){if(CL.lv){const R=statOf(CL.lv);R.s=Math.max(0,R.s-1);saveStats()}CL.lv=0;curtain(()=>{setLevel(n);newGame()})}
 else{setLevel(n);if(!$('#startOv').classList.contains('hide'))showStart()}}catch(e){console.error(e)}};

/* 2026-12-25r 使用者：拿掉「玩測試中的關卡」（酒館、後廚）按鈕，改成一個「測入口、看過場」：
   每一關兩顆——🚪 入口（跑到入口那一關、鏡頭對準入口，當作第一次發現）、🎬 過場（直接播過場再進關）。只有測試模式看得到。
   TESTAT：入口不是直接點出口的關卡（要先點別的東西、有人帶路，或秘境、室內），鏡頭要對準的地方和提示。 */
const TESTAT={16:[1900,430,'點燈塔，讓光束照到打撈船，再點船長'],22:[1440,950,'點雪祭海報，阿伯會帶路'],23:[680,1430,'點天文社攤位，大姊會帶路'],24:[0,0,'在竹林裡找跑來跑去的小忍者，抓到 3 次'],25:[980,1330,'點火見櫓點狼煙，再點山路口'],26:[1662,2260,'點畢業老師，他會帶路'],40:[600,2000,'點魔法師，他會帶路'],42:[1630,2250,'點提燈商人，他會帶路'],56:[1950,1950,'點叼骨頭的小狗，牠會帶路'],59:[860,970,'點偷水果的小猴子，追到筋斗雲'],
 101:[2185,2430,'點海面上閃過的石頭巨人剪影 → 找燈塔旁的船長 → 湊 3 片海圖'],102:[326,730,'等小男孩從綠籬缺口探頭，再點他'],103:[1160,1080,'點升旗台旁的夜間特訓告示'],104:[1535,590,'點牆腳會動的地毯'],201:[610,1850,'點沙灘上等船的人'],202:[650,2100,'點小木門旁的主廚']};
function testStop(){closeMenu();const t=$('#testOv');if(t)t.classList.add('hide');['startOv','winOv','mapOv','exitOv'].forEach(id=>{const e=$('#'+id);if(e)e.classList.add('hide')});mapUnder=[];exitPaused=0;st.running=false;clearInterval(timer)}
function testLoad(A,cb){const q=[];for(let i=1;i<=10;i++)if(LEVELS[i])q.push(i);q.push(...A.filter(m=>m&&LEVELS[m]));const nx=()=>q.length?ensureLevel(q.shift(),nx,nx):cb();nx()}
function testEnter(n){const from=testFrom(n);if(!from||!LEVELS[from])return;testStop();toast('🧪 正在走去入口⋯',1600);
 if(n===101&&!(bestOf(5)>0))try{localStorage.setItem('townhunt-best-L5','600')}catch(_){} /* 復活島的剪影要第 5 關過關過才會出現 */
 /* 照玩家的順序載：第 1～10 關 → 出發地 → 要測的那一關（入口寫在它自己的檔案） */
 testLoad([from,n],()=>ensureFull(from,()=>curtain(()=>{TESTN=n;if(scene===from)scene=0;loadScene(from);setLevel(from);newGame();
  const E=EXITS[n],A=TESTAT[n],p=A&&A[0]?A:E&&!A?[E.x,E.y-Math.min(60,(E.h||80)/2)]:null;
  setTimeout(()=>{if(TESTN!==n||scene!==from)return;if(p)tweenTo(base*1.35,p[0],p[1],500);toast('🧪 '+LEVELS[n].title+'的入口：'+(A?A[2]:'就在畫面中間，點點看'),4600)},700)},'前往'+LEVELS[from].title+'⋯')))}
function testRide(n){testStop();toast('🧪 過場準備中⋯',1200);testLoad([testFrom(n),n],()=>ensureFull(n,()=>goLevel(n,1)))}
/* 2027-01-01 使用者：填關卡數的欄位拿掉（不會記得編號），改在「🧪 選關卡」清單每一關按「▶ 進關」直接進去（不播過場、不看星星）。 */
function testJump(n){const L=LEVELS[n];if(!L)return;
 testStop();toast('🧪 前往第 '+n+' 關：'+L.title,1600);testLoad([testFrom(n),n],()=>ensureFull(n,()=>{if(!LEVELS[n].types&&!SECRETS[n]){toast('第 '+n+' 關的檔案讀不到',2600);showStart();return}rodeAdd(n);goLevel(n,MAPNODES.some(m=>m.n===n)?0:1)}))}
{const st_=document.createElement('style');st_.textContent=`#menu{max-height:calc(100dvh - 110px);overflow-y:auto;-webkit-overflow-scrolling:touch}#menu>*{flex:none}`;document.head.appendChild(st_)}
function testPanel(){let d=$('#testOv');if(!d){d=document.createElement('div');d.className='overlay hide';d.id='testOv';d.style.zIndex=12;document.body.appendChild(d);d.onclick=e=>{const b=e.target.closest('button');if(e.target===d||(b&&b.dataset.x)){d.classList.add('hide');return}if(!b)return;if(b.dataset.go){d.classList.add('hide');testJump(+b.dataset.go)}else b.dataset.in?testEnter(+b.dataset.in):b.dataset.ride&&testRide(+b.dataset.ride)}}
 const L_=LEVELS.map((L,n)=>L&&n).filter(Boolean),bs='flex:none;min-height:44px;font-size:14px;padding:0 7px;border-width:2px;border-radius:11px';
 d.innerHTML=`<div class="pcard" style="padding:14px 12px 12px;display:flex;flex-direction:column;max-height:88vh;max-height:88dvh"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><div style="flex:1"><b style="font-size:19px;display:block">🧪 選關卡</b><span style="font-size:13px;opacity:.75">進關＝直接進去；入口＝到出發的那一關自己點；過場＝播完進關</span></div><button class="sbtn" data-x="1" style="${bs}">關閉</button></div><div class="tlist" style="overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1">`+
 L_.map(n=>{const L=LEVELS[n],F=testFrom(n);return `<div data-n="${n}" style="display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px;padding:7px 6px;border-top:1.5px solid rgba(43,36,32,.14);${n===level?'background:#fbe9b8;border-radius:10px':''}"><div style="flex:1 0 100%;min-width:0"><b style="font-size:15px;display:block">${n}　${String(L.title).replace(/^第[^關]{1,4}關[\s．.・:：]*/,'')}</b><span style="font-size:12.5px;opacity:.75">${F&&LEVELS[F]?'入口在 '+F+' '+String(LEVELS[F].title).replace(/^第[^關]{1,4}關[\s．.・:：]*/,''):n===1?'第一關':'照順序開放，沒有場景入口'}</span></div>${F&&LEVELS[F]?`<button class="sbtn" data-in="${n}" style="${bs}">🚪入口</button>`:''}${n>1&&(NEXTINFO[n]||L.secret)?`<button class="sbtn" data-ride="${n}" style="${bs}">🎬過場</button>`:''}<button class="sbtn" data-go="${n}" style="${bs};background:#f5c842">▶進關</button></div>`}).join('')+'</div></div>';
 d.classList.remove('hide');const li=d.querySelector('.tlist'),me=li.querySelector(`[data-n="${level}"]`);if(me)li.scrollTop=me.offsetTop-li.offsetTop-90}
{const b=document.createElement('button');b.id='tEnter';b.className='tbtn';b.style.display='none';b.innerHTML='<span>🧪 選關卡</span>';b.onclick=()=>{closeMenu();testPanel()};const a=document.getElementById('tGiver');a.parentNode.insertBefore(b,a);
 const sb=document.createElement('button');sb.id='tEnterS';sb.className='sbtn tbtn';sb.style.cssText='display:none;flex:none;margin-top:6px';sb.textContent='🧪 選關卡';sb.onclick=testPanel;const row=document.querySelector('#startOv .testrow');if(row)row.appendChild(sb)}
/* 2026-12-30 使用者：測試模式左上角的快捷鈕（◀ 上一關、本關入口、下一關 ▶、ⓘ 編號和名稱、找提問的人／走失的目標／幫手、兩種幸運草，可收合）。
   以目前所在關卡 ±1（主線、秘境、室內各自接續），停在出發地的入口旁；正停在某一關的入口時，以那一關起算。
   沒有場景入口的（2～10 照順序開放）直接播過場進關。 */
{const st_=document.createElement('style');st_.textContent=`#tq{position:absolute;left:10px;top:calc(env(safe-area-inset-top) + 86px);z-index:5;display:flex;flex-direction:column;align-items:flex-start;gap:6px;transition:opacity .45s}#tqRow,#tqRow2,#tqRow3{display:flex;gap:6px}#tqRow2 button,#tqRow3 button{white-space:nowrap}#tq button{height:40px;min-width:40px;padding:0 9px;border:2px solid #2b2420;border-radius:12px;background:rgba(255,250,240,.93);color:#2b2420;font-size:14px;font-weight:700;box-shadow:0 2px 0 rgba(0,0,0,.2)}#tq.min .tqx{display:none}#tqInfo{display:none;max-width:250px;background:#2b2420;color:#fffaf0;border-radius:12px;padding:7px 12px;font-size:14px;line-height:1.5;white-space:pre-line}body.riding #tq,body.cine #tq,body.panoOn #tq{opacity:0;pointer-events:none}`;document.head.appendChild(st_);
 const d=document.createElement('div');d.id='tq';st_.textContent+='body.testHud #hud{gap:5px;padding:0 6px}body.testHud #hud .ring{display:none}body.testHud #hud .hb{width:40px;height:40px}';d.className='tbtn';d.style.display='none';
 d.innerHTML='<div id="tqRow"><button data-a="min" aria-label="收合或打開快捷鈕">🧪</button><button class="tqx" data-a="prev" aria-label="上一關">◀</button><button class="tqx" data-a="here">本關入口</button><button class="tqx" data-a="next">下一關 ▶</button><button class="tqx" data-a="info" aria-label="關卡編號和名稱">ⓘ</button></div><div id="tqRow2" class="tqx"><button data-a="tGiver">找提問的人</button><button data-a="tTarget">找走失的</button><button data-a="tHelper">找幫手</button></div><div id="tqRow3" class="tqx"><button data-a="tClover" aria-label="找故事幸運草">🍀💬</button><button data-a="tBonus" aria-label="找隱藏幸運草">🍀🔍</button></div><div id="tqInfo"></div>';
 /* 選單裡原本那幾顆收起來，改由這裡按（元素留著，其他測試按鈕靠它定位） */
 const FIND=['tGiver','tTarget','tHelper','tClover','tBonus'].map(id=>document.getElementById(id));FIND.forEach(b=>{b.classList.remove('tbtn');b.style.display='none'});
 try{if(localStorage.getItem('thtq-min')==='1')d.classList.add('min')}catch(_){}
 stage.appendChild(d);let busy=0,tm=0;const info=d.querySelector('#tqInfo');
 const atDoor=()=>TESTN&&scene===testFrom(TESTN)?TESTN:0;
 const name=n=>'第 '+n+' 關・'+String(LEVELS[n].title).replace(/^第[^關]{1,4}關[\s．.・:：]*/,'');
 const jump=dir=>{if(Date.now()-busy<1500)return;const cur=atDoor()||level,grp=n=>LEVELS[n].room?2:LEVELS[n].secret?1:0;
  const A=LEVELS.map((L,n)=>L&&n).filter(n=>n&&grp(n)===grp(cur)),n=A[A.indexOf(cur)+dir];
  if(!n){toast(dir>0?'這已經是最後一關了':'這已經是第一關了',1600);return}
  busy=Date.now();info.style.display='none';const F=testFrom(n);
  if(F&&LEVELS[F])testEnter(n);else if(NEXTINFO[n]){toast('🧪 第 '+n+' 關沒有場景入口，播過場進關',1800);testRide(n)}else testJump(n)};
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
  if(a==='min'){const m=d.classList.toggle('min');info.style.display='none';try{localStorage.setItem('thtq-min',m?'1':'0')}catch(_){}}
  else if(a==='info'){clearTimeout(tm);const t=atDoor();info.textContent=name(level)+(t?'\n正在測入口：'+name(t):'');info.style.display='block';tm=setTimeout(()=>info.style.display='none',3500)}
  else if(a.startsWith('t')){info.style.display='none';document.getElementById(a).onclick()}
  else jump(a==='next'?1:a==='prev'?-1:0)}}
applyTestUI();
/* 2026-11-21w 開機讀取（見上面「遊戲讀取」）：第一段只載主線 1～已解鎖＋現在這一關的出口與秘境，第二段在背景載其他 */
loadOv(true);
const MAIN=[];for(let n=1;n<=prog.unlocked;n++)if(LEVELS[n]&&LEVELS[n].file)MAIN.push(n);
const FOUND=prog.found.filter(n=>LEVELS[n]&&LEVELS[n].file);
const extras=m=>SECRET_IDS.filter(s=>LEVELS[s].home===m).concat(FIND_IDS.filter(x=>LEVELS[x].find.from===m&&(canFind(x)||isFound(x))));
while(level>1&&!rodeHas(level))level--;
preload(MAIN.concat(extras(level)));
/* 測試模式（?test=n）照原本一次全部載完 */
const phase1=TL?MAIN.map(n=>cb=>ensureFull(n,cb)).concat(FOUND.map(n=>cb=>ensureFull(n,cb))):MAIN.map(n=>cb=>ensureLevel(n,cb,cb)).concat([cb=>ensureFull(level,cb)]);
XTWO=!TL&&starsOf(10)>=1; /* 載完直接開地圖的玩家：燈分兩段亮，等背景也載完才亮完 */
runSteps(phase1,()=>xWait(go,XTWO?3:5));
function go(){while(level>1&&!rodeHas(level))level--;while(level>1&&!LEVELS[level].types)level--;if(!LEVELS[1].types){loadOv(false);$('#loading').textContent='找不到 level1.js，請確認它和 index.html 放在同一個資料夾';return}setLevel(level);
setTimeout(()=>{
 loadScene(level);$('#loading').remove();
 drawCells();measure();placeItems();updateCounts();{const c=LEVELS[level].c;view={s:base,tx:SW/2-c[0]*base,ty:SH/2-c[1]*base}}clampV();apply();reveal(true);
 loadOv(false);
 if(TL){if(TL!==level)setTimeout(()=>goLevel(TL),300);return} /* 測秘境：先進出發地，再進秘境 */
 /* 第二段：背景載其他關卡（已經載過的會直接跳過）。載完之前按地圖、收集冊、換關卡會先蓋「遊戲讀取中」 */
 const rest=MAIN.concat(FOUND);preload(rest.concat(...rest.map(extras)));BGBUSY=true;
 /* 2026-11-21w 使用者：第 10 關之後（第 10 關過關過），打開遊戲先顯示冒險地圖，邀請玩家選一個地方探險（背景載完才打開，期間蓋讀取畫面） */
 const TODO=updAfter(); /* 2026-11-27d 自動更新完，接著做玩家原本要做的事 */
 if(TODO&&TODO.a==='map')openMap();else if(TODO&&TODO.a==='go'&&LEVELS[TODO.n])goLevel(TODO.n);
 else if(starsOf(10)>=1){MAPINVITE=1;openMap()}
 setTimeout(()=>runSteps(rest.map(n=>cb=>ensureFull(n,cb)),()=>{const fin=()=>{BGBUSY=false;const w=BGWAIT;BGWAIT=[];loadOv(false);w.forEach(f=>{try{f()}catch(e){console.error(e)}})};if(BGWAIT.length)xWait(fin);else{XBOOT=false;fin()}}),400);
},30)}}
