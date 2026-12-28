/* 奇幻小鎮大搜查．秘境「月夜屋頂」（編號 103，不排進主線；2026-12-03 做）
   入口：第 25 關忍者學校 2 星後，校舍前、升旗台旁貼出「夜間特訓」告示（A 夜空紙：深藍紙＋月亮＋屋頂剪影，沒有字）；
         點告示 → 老師從校舍走過來 → 問要不要去 → 過場 moon103（從校舍屋頂躍向夜空，落在城下町的屋頂上）。
   使用者的決定（2026-12-03）：
   - 場景：全新的城下町屋頂，月夜。屋頂 B 黑瓦＋月光銀邊；屋頂之間的暗巷要跳過去（巷底有燈籠）。
   - 主角：小忍者 C 青綠頭巾＋黃緞帶。右下「跳」按鈕：朝面對的方向跳，對面踩得到才跳過去；跳的樣子 C 翻一圈落地。
   - 視線：主角周圍一圈亮光（secret.js 的 C.light），燈籠、月亮附近也比較亮。
   - 過關：找齊後走到最高的火見櫓（北邊）賞月。
   - 物件（1ab 2ab 3aa 4ab 5aa 6ab 7ab 8ab）：月見糰子↔疊高白石、鉤繩↔麻繩捆＋鐵環、煙玉↔黑毛線球、忍者筒燈↔銅茶葉罐、
     鬼瓦↔巴紋瓦當、風鈴↔藍玻璃小杯、狐狸面具↔白貓面具、月兔陶偶↔白狗陶偶。
   - 小故事「沒回來的傳信貓頭鷹」：夜間特訓老師 → 卡在曬衣竿風箏線的小貓頭鷹「咕咕」（紅信筒）→ 吹竹笛的小忍者 → 咕咕掙開 → 飛回老師肩上。
   場景（上北下南）：天空（滿月、遠山、遠方天守閣剪影）→ 第 1 排屋頂（中間火見櫓）→ 第 2 排 → 大街（會來回走的山車、板車）→ 第 3、4 排（西邊寺廟大屋頂）
                    → 水道（三艘來回漂的屋形船）→ 第 5、6 排（起點）。同一排屋頂之間、上下排之間是窄巷（跳得過去）；大街、水道跳不過去，要先跳到會動的山車、板車、屋形船上再跳過去（2026-12-03k 使用者：橋都拿掉，山車 1B、米袋板車 2B、屋形船 3B）。 */
(function(){
const H=window.TH;if(!H||!H.SECRET)return;
const {T,f,r,sr,pk,ri,OL,SKIN,HATS,kid,act,add,mark,canPlace,KIND,REG,SCREG,SCENES,LEVELS,ART,DECOY,SCENE_IMPL,WATERFN,HERE,NEXTINFO,TARGET,STORIES,OUTFITS,DENS}=H;
const N=103;
const NS_='stroke="none"';
const isBk=v=>v==='back'||v==='bq';
/* ---- 忍者頭巾（和第 24、25 關同一套；那兩關還沒載入時用這裡的後備） ---- */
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


/* ================= 屋頂的格局 ================= */
/* 每一塊屋頂：x0～x1、y0（北邊屋脊後緣）～y1（南邊屋簷）可以走；屋簷下面是 h 高的牆面（看得到窗光），再下面是暗巷 */
const RW=[
 /* 第 1 排（火見櫓在中間那塊） */
 [380,640,56,[[560,880],[950,1300],[1370,1760],[1830,2240]]],
 /* 第 2 排 */
 [750,1010,56,[[540,760],[840,1180],[1250,1520],[1700,1900],[1980,2260]]],   /* 12-04b 中間那條巷子加寬到 180（跳不過，從北邊火見櫓那塊屋頂繞） */
 /* 大街（200，跳不過去） */
 [1210,1480,56,[[560,900],[970,1340],[1420,1700],[1780,2250]]],
 [1590,1880,60,[[540,1060,84],[1140,1450],[1530,1880],[1950,2260]]],   /* 西邊那塊是寺廟大屋頂（牆比較高） */
 /* 水道（210，跳不過去） */
 [2090,2350,56,[[560,880],[950,1260],[1330,1700],[1780,2240,0,2200]]],   /* 東邊那塊往南退：水道比較寬，要船跳船（2026-12-03o） */
 [2460,2640,56,[[540,1000],[1080,1440],[1640,1900],[1980,2260]]]];   /* 12-04b 起點那塊東邊的巷子加寬到 200（跳不過，從北邊那排繞） */
const BLK=[];RW.forEach(([y0,y1,h,xs],ri_)=>xs.forEach(([x0,x1,hh,yo],ci)=>BLK.push({x0,x1,y0:(yo||y0)+((ci*37+ri_*11)%3-1)*6,y1,h:hh||h,row:ri_,temple:!!hh})));
/* 2026-12-03k 使用者：橋都拿掉 → 大街、水道上改成會來回走的踏腳點（PLAT，見下面「會動的踏腳點」） */
const BRIDGE=[];
const BW=26;   /* 橋面半寬 */
const inBlk=(x,y,b,m=4)=>x>b.x0+m&&x<b.x1-m&&y>b.y0+m&&y<b.y1-2;
const inBridge=(x,y)=>BRIDGE.some(g=>Math.abs(x-g.x)<BW-6&&y>g.ya&&y<g.yb);
/* 大街、水道的範圍（屋頂邊到屋頂邊） */
const STREETY=[1010,1210],CANALY=[1880,2090];
const EASTX=1760,CANALE=2200;   /* 水道東段（x≥1760）比較寬，到 2200 */
const inChannel=(y,x=0)=>(y>STREETY[0]-6&&y<STREETY[1]+6)||(y>CANALY[0]-6&&y<(x>=EASTX?CANALE:CANALY[1])+6);
/* ---- 會動的踏腳點：屋形山車（1B）、米袋板車（2B）、屋形船（3B）×3，各自在一段範圍裡東西來回 ----
   x,y＝底部中間；rect＝可以站的地方（相對位置，往左走時的樣子；往右走時左右翻轉）；items 上面放的物件 */
const PLAT=[
 {kind:'float',y:1180,x0:640,x1:1420,sp:30,rect:[-52,52,-86,-34]},
 {kind:'cart',y:1172,x0:1480,x1:2180,sp:38,rect:[-40,4,-40,-6]},
 {kind:'boat',y:2062,x0:620,x1:1120,sp:26,rect:[-48,48,-66,-36]},
 {kind:'boat',y:2062,x0:1180,x1:1660,sp:32,rect:[-48,48,-66,-36]},
 {kind:'boat',y:2062,x0:1830,x1:2190,sp:28,rect:[-48,48,-66,-36]},
 {kind:'boat',y:2172,x0:1830,x1:2190,sp:22,rect:[-48,48,-66,-36]}];   /* 東段寬水道的南邊那艘（船跳船） */
PLAT.forEach(p=>{p.x=(p.x0+p.x1)/2;p.dir=-1});
const inPlat=(p,x,y)=>{const [a,b,c,d]=p.rect,lx=(x-p.x)*(p.dir>0?-1:1),ly=y-p.y;return lx>a&&lx<b&&ly>c&&ly<d};
const platAt=(x,y)=>PLAT.find(p=>inPlat(p,x,y))||null;
const lowerT=(x,y)=>BLK.some(b=>inBlk(x,y,b))||(inChannel(y,x)&&!!platAt(x,y));
/* 2026-12-03o 二樓屋頂、天水桶頂：站在上面時（PL.up）只能走那一塊 */
const UP=[],PL={up:null};
const inUp=(u,x,y)=>x>u.x0&&x<u.x1&&y>u.y0&&y<u.y1;
const terrain=(x,y)=>PL.up?inUp(PL.up,x,y):lowerT(x,y);
WATERFN[N]=()=>false;
const blkAt=(x,y)=>BLK.find(b=>inBlk(x,y,b,0));
const TOWER={x:1565,y:560};   /* 火見櫓（過關的地方），在第 1 排中間那塊屋頂上 */
const GOAL={x:TOWER.x,y:TOWER.y+40,r:80};
const START={x:1290,y:2575};
const MOON={x:1640,y:150,r:78};

const SC={x0:500,x1:2300,y1:2700,c:[START.x,START.y-60]};
SCENES[N]=SC;SCREG[N]=[];DENS[N]=1;TARGET[N]=420;
H.SKYC[N]='#141b36';H.SKYY[N]=0;H.EDGEM[N]='';H.EDGED[N]='';
/* 場地外：更多的黑瓦屋頂剪影（不用雲） */
if(H.FOGFN)H.FOGFN[N]=({X0,X1,Y1})=>{let s=`<path d="M-6000,-4000 H8800 V5800 H-6000Z M${X0},0 V${Y1} H${X1} V0Z" fill="#101528" fill-rule="evenodd" stroke="none"/>`;
 for(let i=0;i<14;i++){const y=420+i*170;s+=`<path d="M${X0-260},${y} h220 l-10,40 h-200Z M${X1+40},${y+60} h220 l-10,40 h-200Z" fill="#1c2236" stroke="none"/><path d="M${X0-260},${y} h220 M${X1+40},${y+60} h220" stroke="#5a6688" stroke-width="2" opacity=".6"/>`}
 s+=`<path d="M${X0-400},${Y1} H${X1+400} V${Y1+500} H${X0-400}Z" fill="#101528" stroke="none"/>`;return s};
/* 物件、佈景的區域：每一排分東西兩半 */
const rows=[[360,660],[740,1030],[1200,1500],[1580,1905],[2080,2370],[2450,2660]];
Object.assign(REG,{any103:{x:520,y:360,w:1760,h:2300}});
rows.forEach(([a,b],i)=>{REG[`r${i+1}w103`]={x:520,y:a,w:i===3?640:880,h:b-a};REG[`r${i+1}e103`]={x:i===3?1120:1360,y:a,w:i===3?1160:920,h:b-a}});
REG.r6_103={x:520,y:2450,w:1760,h:210};
/* 起點、終點旁邊不放物件 */
/* 物件不要貼著屋簷邊（離屋頂邊緣至少 24），也不要放在大街、水道（會動的踏腳點上的物件另外用 C.spotAt 放） */
/* 2026-12-03n 使用者：物件被二樓屋頂蓋住完全看不到 → 不放在高的東西（二樓屋頂、曬衣竿、火見櫓、人群⋯）的後面和旁邊 */
const nearTall=(x,y)=>H.sprites.some(sp=>TALLK.has(sp.kind)&&Math.abs(x-sp.x)<sp.w*.5+26&&y>sp.y-sp.h-34&&y<sp.y+26);
const TALLK=new Set(['step103','zip103','hoshi103','tensui103','yashiro103','grp103','tier103','ladder103','pots103','cat103']);
const inReg=(reg,x,y)=>!nearTall(x,y)&&!inChannel(y,x)&&!inChannel(y-20,x)&&!UP.some(u=>x>u.x0-30&&x<u.x1+30&&y>u.y0-20&&y<u.y+50)&&Math.hypot(x-START.x,y-START.y)>130&&Math.hypot(x-GOAL.x,y-GOAL.y)>110&&terrain(x-24,y)&&terrain(x+24,y)&&terrain(x,y-20)&&terrain(x,y+12)&&!inBridge(x,y)&&!inBridge(x,y+14);

/* ================= 顏色 ================= */
const TU='#4a5170',TUL='#3a4058',TL='#363b52',TLL='#2a2e42',SILV='#c8d4f0',EAVE='#1a1d28',WALLC='#3b2e2a',WALLD='#2e2420',WINC='#ffd27a',STREET='#121826';

/* ================= 物件（8 種 × 3）與干擾物 ================= */
const ART103={"dango103":"<path d=\"M-15,5 H15 L13,9 H-13Z\" fill=\"#d8b070\"/><path d=\"M-10,9 H10 L8,17 H-8Z\" fill=\"#c89a5a\"/><path d=\"M-3,11 h6 v4 h-6Z\" fill=\"#8a5a32\" stroke=\"none\"/><g transform=\"translate(0,-1)\"><circle cx=\"-9\" cy=\"0\" r=\"4.8\" fill=\"#fbfaf4\"/><path d=\"M-12,2.6 q3,1.6 6,0\" fill=\"none\" stroke=\"#e6e0cc\" stroke-width=\"1.2\"/><circle cx=\"0\" cy=\"0\" r=\"4.8\" fill=\"#fbfaf4\"/><path d=\"M-3,2.6 q3,1.6 6,0\" fill=\"none\" stroke=\"#e6e0cc\" stroke-width=\"1.2\"/><circle cx=\"9\" cy=\"0\" r=\"4.8\" fill=\"#fbfaf4\"/><path d=\"M6,2.6 q3,1.6 6,0\" fill=\"none\" stroke=\"#e6e0cc\" stroke-width=\"1.2\"/><circle cx=\"-4.5\" cy=\"-7.5\" r=\"4.8\" fill=\"#fbfaf4\"/><path d=\"M-7.5,-4.9 q3,1.6 6,0\" fill=\"none\" stroke=\"#e6e0cc\" stroke-width=\"1.2\"/><circle cx=\"4.5\" cy=\"-7.5\" r=\"4.8\" fill=\"#fbfaf4\"/><path d=\"M1.5,-4.9 q3,1.6 6,0\" fill=\"none\" stroke=\"#e6e0cc\" stroke-width=\"1.2\"/><circle cx=\"0\" cy=\"-15\" r=\"4.8\" fill=\"#fbfaf4\"/><path d=\"M-3,-12.4 q3,1.6 6,0\" fill=\"none\" stroke=\"#e6e0cc\" stroke-width=\"1.2\"/></g>","kagi103":"<ellipse cx=\"0\" cy=\"6\" rx=\"14\" ry=\"8\" fill=\"#c9a46a\"/><ellipse cx=\"0\" cy=\"5\" rx=\"9.5\" ry=\"5\" fill=\"none\" stroke=\"#a8864a\" stroke-width=\"1.4\"/><ellipse cx=\"0\" cy=\"4.5\" rx=\"5\" ry=\"2.6\" fill=\"#7a5a3a\"/><path d=\"M-13,3 q4,4 8,4 M5,9 q5,0 8,-3\" fill=\"none\" stroke=\"#a8864a\" stroke-width=\"1.1\"/><path d=\"M8,-1 Q12,-8 6,-11\" fill=\"none\" stroke=\"#c9a46a\" stroke-width=\"2.6\"/><g transform=\"translate(5,-13)\"><path d=\"M0,0 V-5\" stroke=\"#4a4a52\" stroke-width=\"3\"/><path d=\"M0,-4 Q-9,-4 -9,-12 M0,-4 Q9,-4 9,-12 M0,-4 Q2,-10 0,-15\" fill=\"none\" stroke=\"#4a4a52\" stroke-width=\"2.8\"/><path d=\"M-9,-12 l-2,2 M9,-12 l2,2 M0,-15 l-2,2\" stroke=\"#4a4a52\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"1\" r=\"2.4\" fill=\"#7a7a86\"/></g>","kemuri103":"<circle cx=\"0\" cy=\"3\" r=\"13\" fill=\"#2e2e36\"/><path d=\"M-12,0 Q0,5 12,0\" fill=\"none\" stroke=\"#c4473a\" stroke-width=\"2.6\"/><circle cx=\"-4.55\" cy=\"-1.5499999999999998\" r=\"3.9\" fill=\"#fff\" stroke=\"none\" opacity=\".9\"/><path d=\"M0,-10 Q2,-15 -2,-17 Q-5,-19 -2,-21\" fill=\"none\" stroke=\"#c9a46a\" stroke-width=\"1.8\"/><g stroke=\"none\"><circle cx=\"-2\" cy=\"-22\" r=\"2.4\" fill=\"#f0c040\"/><circle cx=\"-2\" cy=\"-22\" r=\"1.1\" fill=\"#fff6c0\"/></g>","gando103":"<g transform=\"rotate(-8)\"><path d=\"M-14,-9 H8 V9 H-14Z\" fill=\"#b87a40\"/><ellipse cx=\"8\" cy=\"0\" rx=\"4.6\" ry=\"9\" fill=\"#ffe28a\"/><ellipse cx=\"8\" cy=\"0\" rx=\"2.4\" ry=\"5\" fill=\"#fff6c8\" stroke=\"none\"/><ellipse cx=\"-14\" cy=\"0\" rx=\"3.6\" ry=\"9\" fill=\"#9a6232\"/><path d=\"M-10,-9 V9 M0,-9 V9\" stroke=\"#8a5a2a\" stroke-width=\"1.2\"/><path d=\"M-6,-9 Q-4,-18 4,-9\" fill=\"none\" stroke-width=\"2.2\"/></g><path d=\"M14,-2 L20,-6 L20,6 L14,2Z\" fill=\"#fff2a8\" stroke=\"none\" opacity=\".8\"/>","oni103":"<path d=\"M-15,16 V-6 Q-15,-14 -8,-15 L-12,-22 L-3,-16 H3 L12,-22 L8,-15 Q15,-14 15,-6 V16Z\" fill=\"#7e8592\"/><path d=\"M-10,-6 l7,3 M10,-6 l-7,3\" stroke-width=\"2.2\"/><circle cx=\"-6\" cy=\"0\" r=\"2.8\" fill=\"#f0e6c8\"/><circle cx=\"6\" cy=\"0\" r=\"2.8\" fill=\"#f0e6c8\"/><circle cx=\"-6\" cy=\"0.5\" r=\"1.3\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"6\" cy=\"0.5\" r=\"1.3\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-8,8 Q0,4 8,8 Q0,14 -8,8Z\" fill=\"#4a4f5a\"/><path d=\"M-5,6.4 l1,3 M5,6.4 l-1,3\" stroke=\"#f0e6c8\" stroke-width=\"1.6\"/><path d=\"M-3,3 q3,-2 6,0\" fill=\"none\" stroke-width=\"1.4\"/>","furin103":"<path d=\"M0,-20 V-13\" stroke-width=\"1.4\"/><path d=\"M-11,1 Q-12,-13 0,-14 Q12,-13 11,1 Q0,3 -11,1Z\" fill=\"#cfe8f4\" opacity=\".95\"/><path d=\"M-5,-6 q3,-3 6,0 q-3,2 -6,0Z M2,-6 l3,-2 v4Z\" fill=\"#e05a4a\" stroke-width=\".8\"/><path d=\"M-7,-10 Q-8,-4 -7,0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/><path d=\"M0,1 V8\" stroke-width=\"1\"/><rect x=\"-1.5\" y=\"1\" width=\"3\" height=\"3\" fill=\"#e05a4a\" stroke-width=\".8\"/><rect x=\"-4\" y=\"8\" width=\"8\" height=\"13\" fill=\"#f0c040\" stroke-width=\"1.2\"/><path d=\"M-2,12 h4 M-2,15 h3\" stroke=\"#a8864a\" stroke-width=\"1\"/>","fox103":"<path d=\"M-14,-6 L-13,-20 L-4,-12 H4 L13,-20 L14,-6 Q14,8 0,17 Q-14,8 -14,-6Z\" fill=\"#fbfaf4\"/><path d=\"M-12,-15 l1,-3 l4,4Z M12,-15 l-1,-3 l-4,4Z\" fill=\"#d04a3a\" stroke=\"none\"/><path d=\"M-10,-3 Q-6,-7 -2,-3 M10,-3 Q6,-7 2,-3\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"2.2\"/><path d=\"M-9,-2 Q-6,-4 -3,-2 M9,-2 Q6,-4 3,-2\" fill=\"none\" stroke-width=\"1.4\"/><path d=\"M-2,-12 Q0,-16 2,-12 Q0,-8 -2,-12Z\" fill=\"#d04a3a\" stroke=\"none\"/><circle cx=\"0\" cy=\"11\" r=\"1.6\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-10,6 l3,-1 M10,6 l-3,-1\" stroke=\"#d04a3a\" stroke-width=\"1.4\"/><path d=\"M-14,0 h-4 M14,0 h4\" stroke=\"#d04a3a\" stroke-width=\"1.4\"/>","usagi103":"<path d=\"M-6,-6 Q-12,-24 -6,-24 Q-2,-22 -2,-8 M3,-8 Q4,-24 9,-22 Q12,-18 5,-6\" fill=\"#fbfaf4\"/><path d=\"M-6,-10 Q-8,-20 -6,-21 M6,-10 Q8,-19 7,-20\" fill=\"none\" stroke=\"#e88a9a\" stroke-width=\"1.6\"/><path d=\"M-12,16 Q-15,2 -6,-1 Q-10,-10 0,-11 Q9,-10 7,-1 Q15,4 12,16Z\" fill=\"#fbfaf4\"/><circle cx=\"-3\" cy=\"-5\" r=\"1.4\" fill=\"#d04a3a\" stroke=\"none\"/><circle cx=\"4\" cy=\"-5\" r=\"1.4\" fill=\"#d04a3a\" stroke=\"none\"/><path d=\"M-1,-2 l1,1 l1,-1\" fill=\"none\" stroke-width=\"1\"/><path d=\"M-6,8 q2,4 6,4\" fill=\"none\" stroke=\"#d8d2c4\" stroke-width=\"1.4\"/><ellipse cx=\"0\" cy=\"16\" rx=\"13\" ry=\"2.6\" fill=\"#d8b070\"/>"};
const DEC103={"ishi103":"<path d=\"M-15,12 H15 L13,16 H-13Z\" fill=\"#a8703f\"/><ellipse cx=\"0\" cy=\"8\" rx=\"10\" ry=\"3.6\" fill=\"#e8e6de\"/><ellipse cx=\"1\" cy=\"1.6\" rx=\"8\" ry=\"3.2\" fill=\"#d8d6ce\"/><ellipse cx=\"-1\" cy=\"-4.4\" rx=\"6.6\" ry=\"3\" fill=\"#efede6\"/><ellipse cx=\"1\" cy=\"-9.6\" rx=\"5\" ry=\"2.6\" fill=\"#e0ded6\"/><ellipse cx=\"0\" cy=\"-14\" rx=\"3.2\" ry=\"2.2\" fill=\"#efede6\"/>","nawa103":"<ellipse cx=\"0\" cy=\"6\" rx=\"14\" ry=\"8\" fill=\"#b89a6a\"/><ellipse cx=\"0\" cy=\"5\" rx=\"9.5\" ry=\"5\" fill=\"none\" stroke=\"#8a6a4a\" stroke-width=\"1.4\"/><ellipse cx=\"0\" cy=\"4.5\" rx=\"5\" ry=\"2.6\" fill=\"#7a5a3a\"/><path d=\"M-13,3 q4,4 8,4 M5,9 q5,0 8,-3\" fill=\"none\" stroke=\"#8a6a4a\" stroke-width=\"1.1\"/><path d=\"M8,-1 Q12,-8 6,-11\" fill=\"none\" stroke=\"#b89a6a\" stroke-width=\"2.6\"/><circle cx=\"5\" cy=\"-15\" r=\"5\" fill=\"none\" stroke=\"#4a4a52\" stroke-width=\"2.8\"/>","ito103":"<circle cx=\"0\" cy=\"3\" r=\"13\" fill=\"#3a3a44\"/><path d=\"M-11,-3 Q0,8 11,-3 M-12,4 Q0,13 12,4 M-6,-9 Q4,0 7,14 M4,-10 Q-6,2 -6,15\" fill=\"none\" stroke=\"#5a5a66\" stroke-width=\"1.3\"/><path d=\"M10,-6 Q16,-12 12,-18 Q10,-21 14,-22\" fill=\"none\" stroke=\"#3a3a44\" stroke-width=\"2\"/>","kan103":"<rect x=\"-9\" y=\"-12\" width=\"18\" height=\"26\" rx=\"2\" fill=\"#b87a40\"/><rect x=\"-10\" y=\"-15\" width=\"20\" height=\"5\" rx=\"1.6\" fill=\"#9a6232\"/><path d=\"M-9,-2 H9 M-9,8 H9\" stroke=\"#8a5a2a\" stroke-width=\"1.2\"/><rect x=\"-5\" y=\"0\" width=\"10\" height=\"6\" fill=\"#f4ead2\" stroke-width=\"1\"/>","gawara103":"<circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"#7e8592\"/><circle cx=\"0\" cy=\"0\" r=\"11\" fill=\"none\" stroke=\"#5a606a\" stroke-width=\"1.4\"/><g transform=\"rotate(0 0 0)\"><circle cx=\"0\" cy=\"-4.95\" r=\"2.42\" fill=\"#6a6e78\" stroke=\"none\"/><path d=\"M0,-7.37 q5.5,1.1 3.8499999999999996,6.050000000000001\" fill=\"none\" stroke=\"#6a6e78\" stroke-width=\"1.4\"/></g><g transform=\"rotate(120 0 0)\"><circle cx=\"0\" cy=\"-4.95\" r=\"2.42\" fill=\"#6a6e78\" stroke=\"none\"/><path d=\"M0,-7.37 q5.5,1.1 3.8499999999999996,6.050000000000001\" fill=\"none\" stroke=\"#6a6e78\" stroke-width=\"1.4\"/></g><g transform=\"rotate(240 0 0)\"><circle cx=\"0\" cy=\"-4.95\" r=\"2.42\" fill=\"#6a6e78\" stroke=\"none\"/><path d=\"M0,-7.37 q5.5,1.1 3.8499999999999996,6.050000000000001\" fill=\"none\" stroke=\"#6a6e78\" stroke-width=\"1.4\"/></g><g stroke=\"none\"><circle cx=\"13.0\" cy=\"0.0\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"11.3\" cy=\"6.5\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"6.5\" cy=\"11.3\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"0.0\" cy=\"13.0\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"-6.5\" cy=\"11.3\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"-11.3\" cy=\"6.5\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"-13.0\" cy=\"0.0\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"-11.3\" cy=\"-6.5\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"-6.5\" cy=\"-11.3\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"-0.0\" cy=\"-13.0\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"6.5\" cy=\"-11.3\" r=\"1\" fill=\"#5a606a\"/><circle cx=\"11.3\" cy=\"-6.5\" r=\"1\" fill=\"#5a606a\"/></g>","cup103":"<path d=\"M-10,-6 Q-11,8 0,9 Q11,8 10,-6Z\" fill=\"#cfe8f4\" opacity=\".95\"/><ellipse cx=\"0\" cy=\"-6\" rx=\"10\" ry=\"2.6\" fill=\"#a8d0e8\"/><path d=\"M-6,-2 Q-7,3 -5,6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/><path d=\"M-5,0 q3,-3 6,0 q-3,2 -6,0Z\" fill=\"#e05a4a\" stroke-width=\".8\"/><ellipse cx=\"0\" cy=\"11\" rx=\"8\" ry=\"2\" fill=\"#cfe8f4\"/>","nekomen103":"<path d=\"M-14,-4 Q-15,-16 -12,-20 Q-7,-17 -5,-13 H5 Q7,-17 12,-20 Q15,-16 14,-4 Q14,10 0,12 Q-14,10 -14,-4Z\" fill=\"#fbfaf4\"/><path d=\"M-8,-12 q3,-3 6,0 M2,-12 q3,-3 6,0\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"1.6\"/><circle cx=\"-6\" cy=\"-2\" r=\"2.2\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"6\" cy=\"-2\" r=\"2.2\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-1.6,3 h3.2 l-1.6,2Z\" fill=\"#e88a9a\" stroke-width=\".8\"/><path d=\"M-6,13 Q0,15 6,13\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"2.4\"/><circle cx=\"0\" cy=\"16\" r=\"2.8\" fill=\"#e8c040\"/><path d=\"M-14,3 h-5 M14,3 h5\" stroke-width=\"1\"/>","inu103":"<path d=\"M-12,16 Q-15,2 -7,-1 Q-12,-12 0,-13 Q12,-12 7,-1 Q15,2 12,16Z\" fill=\"#fbfaf4\"/><path d=\"M-9,-12 Q-16,-10 -14,0 Q-10,-2 -8,-8Z M9,-12 Q16,-10 14,0 Q10,-2 8,-8Z\" fill=\"#d8c8a8\"/><circle cx=\"-4\" cy=\"-6\" r=\"1.4\" fill=\"#2b2420\" stroke=\"none\"/><circle cx=\"4\" cy=\"-6\" r=\"1.4\" fill=\"#2b2420\" stroke=\"none\"/><ellipse cx=\"0\" cy=\"-2\" rx=\"2\" ry=\"1.4\" fill=\"#2b2420\" stroke=\"none\"/><path d=\"M-6,3 Q0,6 6,3\" fill=\"none\" stroke=\"#d04a3a\" stroke-width=\"2\"/><ellipse cx=\"0\" cy=\"16\" rx=\"13\" ry=\"2.6\" fill=\"#d8b070\"/>"};

const TYPES103=[
 {id:'dango103',name:'月見糰子',short:'月見糰子',r:14,rot:8,spots:[['@up'],['r4w103','kagoF'],['r6_103']]},
 {id:'kagi103',name:'盤起的鉤繩',short:'盤起的鉤繩',r:15,rot:15,spots:[['r2w103'],['r3e103','mushiroF'],['r5e103']]},
 {id:'kemuri103',name:'煙玉',short:'煙玉',r:13,rot:10,spots:[['r1w103','okeF'],['@up'],['r5w103']]},
 {id:'gando103',name:'忍者筒燈',short:'筒燈',r:14,rot:12,spots:[['r2e103'],['@boat'],['r6_103','tileF']]},
 {id:'oni103',name:'方形鬼瓦',short:'方形鬼瓦',r:15,rot:8,spots:[['@up'],['r3e103'],['r5w103','tileF']]},
 {id:'furin103',name:'金魚風鈴',short:'金魚風鈴',r:14,rot:10,spots:[['r2w103','kagoF'],['@boat'],['@up']]},
 {id:'fox103',name:'紅點狐狸面具',short:'紅點狐狸面具',r:15,rot:10,spots:[['r2e103'],['@float'],['r1e103','mushiroF']]},
 {id:'usagi103',name:'月兔陶偶',short:'月兔',r:14,rot:6,spots:[['@up'],['r5e103','okeF'],['r6_103']]}];
LEVELS[N].types=TYPES103;
Object.assign(ART,ART103);
const DECOYT={ishi103:{id:'ishi103',name:'疊高的白石',r:14,rot:8},nawa103:{id:'nawa103',name:'麻繩捆',r:15,rot:15},ito103:{id:'ito103',name:'黑毛線球',r:13,rot:10},kan103:{id:'kan103',name:'銅茶葉罐',r:14,rot:8},
 gawara103:{id:'gawara103',name:'圓瓦當',r:15,rot:10},cup103:{id:'cup103',name:'藍玻璃小杯',r:13,rot:8},nekomen103:{id:'nekomen103',name:'白貓面具',r:15,rot:10},inu103:{id:'inu103',name:'白狗陶偶',r:14,rot:6}};
const DECOYART=DEC103;
Object.assign(DECOY,DECOYART);
/* 檢查的小動作（同一對用同一個動作，按鈕看不出差別） */
const IN=(act,btn,front,after,note,o={})=>({act,btn,front,after,note,...o});
const zoom=s=>`<g transform="scale(2.4)">${s}</g>`;
const speck=(n,c,rx=10,ry=10,seed=3)=>{let a=seed,s='';for(let i=0;i<n;i++){a=(a*16807)%2147483647;const x=(a/2147483647-.5)*2*rx;a=(a*16807)%2147483647;const y=(a/2147483647-.5)*2*ry;s+=`<circle cx="${f(x)}" cy="${f(y)}" r=".7" fill="${c}" ${NS_}/>`}return s};
const INSPECT={
 dango103:IN('mag','🔍 用放大鏡看',ART103.dango103,zoom(`<circle r="11" fill="#fbfaf4"/><path d="M-6,4 q6,3 12,0" fill="none" stroke="#e6e0cc" stroke-width="1.2"/>${speck(10,'#e8e2d0',7,7)}<path d="M-4,-6 q2,-2 4,0" fill="none" stroke="#fff" stroke-width="1.4"/>`),'軟軟的，還撒著一層白白的粉——是<b>月見糰子</b>！',{lens:[0,-4]}),
 ishi103:IN('mag','🔍 用放大鏡看',DEC103.ishi103,zoom(`<ellipse rx="11" ry="8" fill="#e0ded6"/>${speck(16,'#9a978c',8,5,7)}<path d="M-6,3 q6,3 12,0" fill="none" stroke="#a8a49a" stroke-width="1"/>`),'硬硬的、涼涼的，上面有細細的黑點——只是<b>疊起來的白石頭</b>。',{lens:[0,-6],name:'疊高的白石'}),
 kagi103:IN('flip','🪢 把繩子拉開',ART103.kagi103,`<path d="M-16,14 Q-22,4 -10,2 Q4,0 -2,-8" fill="none" stroke="#2b2420" stroke-width="5"/><path d="M-16,14 Q-22,4 -10,2 Q4,0 -2,-8" fill="none" stroke="#c9a46a" stroke-width="3"/><g transform="translate(2,-12)"><circle r="2.6" fill="#7a7a86"/><path d="M0,0 V-6 M0,-5 Q-10,-5 -10,-14 M0,-5 Q10,-5 10,-14 M0,-5 Q2,-12 0,-17" fill="none" stroke="#4a4a52" stroke-width="2.8"/></g>`,'繩子的一頭綁著三根尖尖的鐵爪——是<b>盤起的鉤繩</b>！可以勾住屋簷爬上去。'),
 nawa103:IN('flip','🪢 把繩子拉開',DEC103.nawa103,`<path d="M-16,14 Q-22,4 -10,2 Q4,0 -2,-8" fill="none" stroke="#2b2420" stroke-width="5"/><path d="M-16,14 Q-22,4 -10,2 Q4,0 -2,-8" fill="none" stroke="#b89a6a" stroke-width="3"/><circle cx="2" cy="-13" r="5" fill="none" stroke="#4a4a52" stroke-width="2.8"/>`,'繩子的一頭只有一個圓圓的鐵環，是綁東西用的<b>麻繩捆</b>。',{name:'麻繩捆'}),
 kemuri103:IN('turn','🔄 轉過來看看',ART103.kemuri103,`<circle cx="0" cy="3" r="13" fill="#2e2e36"/><path d="M-12,0 Q0,5 12,0" fill="none" stroke="#c4473a" stroke-width="2.6"/><circle cx="-4" cy="-1" r="3.6" fill="#fff" ${NS_} opacity=".9"/><path d="M-2,-10 Q-6,-14 -2,-17" fill="none" stroke="#c9a46a" stroke-width="1.8"/><path d="M-5,8 l3,-2 l3,2 l3,-2" fill="none" stroke="#5a5a66" stroke-width="1"/>`,'硬硬的陶殼，上面插著一條引線——是<b>煙玉</b>！一摔就會冒煙。'),
 ito103:IN('turn','🔄 轉過來看看',DEC103.ito103,`<circle cx="0" cy="3" r="13" fill="#3a3a44"/><path d="M-12,-1 Q0,10 12,-1 M-10,7 Q0,15 10,7 M-4,-9 Q6,2 8,15" fill="none" stroke="#5a5a66" stroke-width="1.3"/><path d="M-12,8 Q-20,14 -16,20" fill="none" stroke="#3a3a44" stroke-width="2"/>`,'軟軟的，一拉線頭就鬆開了——是一顆<b>黑毛線球</b>。',{name:'黑毛線球'}),
 gando103:IN('turn','🔄 轉過來看看',ART103.gando103,`<circle r="13" fill="#b87a40"/><circle r="9.5" fill="#ffe28a"/><circle r="5" fill="#fff6c8" ${NS_}/><path d="M0,-3 q2,3 0,6 q-2,-3 0,-6Z" fill="#f08a3a" ${NS_}/><path d="M-13,0 h-4 M13,0 h4" stroke-width="2"/>`,'從前面看進去，裡面點著一根小蠟燭——是<b>忍者筒燈</b>！只照前面、不照自己。'),
 kan103:IN('turn','🔄 轉過來看看',DEC103.kan103,`<rect x="-9" y="-12" width="18" height="26" rx="2" fill="#b87a40"/><rect x="-10" y="-15" width="20" height="5" rx="1.6" fill="#9a6232"/><path d="M-9,-2 H9 M-9,8 H9" stroke="#8a5a2a" stroke-width="1.2"/><g transform="translate(0,3)"><path d="M-3,-3 q3,-3 6,0 q-3,3 -6,0Z M0,-1 v4" fill="#6a8a4a" stroke-width=".8"/></g>`,'背面畫著一片茶葉，打開聞起來香香的——是<b>銅茶葉罐</b>。',{name:'銅茶葉罐'}),
 oni103:IN('turn','🔄 轉過來看背面',ART103.oni103,`<path d="M-15,16 V-6 Q-15,-14 -8,-15 L-12,-22 L-3,-16 H3 L12,-22 L8,-15 Q15,-14 15,-6 V16Z" fill="#6e7480"/><circle cx="0" cy="2" r="5" fill="none" stroke="#5a606a" stroke-width="1.4"/><path d="M-2,2 h4 M0,0 v4" stroke="#5a606a" stroke-width="1.2"/>`,'背面蓋著窯場的小印——正面那張瞪大眼睛的鬼臉，是守屋頂的<b>方形鬼瓦</b>！'),
 gawara103:IN('turn','🔄 轉過來看背面',DEC103.gawara103,`<circle r="15" fill="#6e7480"/><circle r="5" fill="none" stroke="#5a606a" stroke-width="1.4"/>`,'正面是三個勾勾的「巴紋」，只是普通的<b>圓瓦當</b>，沒有鬼臉。',{name:'圓瓦當'}),
 furin103:IN('spin','🌀 轉一圈',ART103.furin103,ART103.furin103,'「叮鈴～」玻璃裡畫著一條小金魚——是<b>金魚風鈴</b>！'),
 cup103:IN('spin','🌀 轉一圈',DEC103.cup103,DEC103.cup103,'轉一圈沒有聲音，底下也沒有綁繩子——是<b>藍玻璃小杯</b>。',{name:'藍玻璃小杯'}),
 fox103:IN('turn','🔄 翻過來看看',ART103.fox103,`<path d="M-14,-6 L-13,-20 L-4,-12 H4 L13,-20 L14,-6 Q14,8 0,17 Q-14,8 -14,-6Z" fill="#e8e2d4"/><path d="M-14,-2 Q0,2 14,-2" fill="none" stroke="#d04a3a" stroke-width="1.6"/><circle cx="-6" cy="-2" r="2.4" fill="#2b2420" ${NS_}/><circle cx="6" cy="-2" r="2.4" fill="#2b2420" ${NS_}/>`,'背面綁著紅繩子，正面有尖尖的耳朵和紅色眼線——是<b>紅點狐狸面具</b>！'),
 nekomen103:IN('turn','🔄 翻過來看看',DEC103.nekomen103,`<path d="M-14,-4 Q-15,-16 -12,-20 Q-7,-17 -5,-13 H5 Q7,-17 12,-20 Q15,-16 14,-4 Q14,10 0,12 Q-14,10 -14,-4Z" fill="#e8e2d4"/><path d="M-14,0 Q0,4 14,0" fill="none" stroke="#d04a3a" stroke-width="1.6"/><circle cx="-6" cy="-2" r="2.4" fill="#2b2420" ${NS_}/><circle cx="6" cy="-2" r="2.4" fill="#2b2420" ${NS_}/>`,'圓圓的耳朵、還掛著鈴鐺——是<b>白貓面具</b>。',{name:'白貓面具'}),
 usagi103:IN('turn','🔄 轉過來看背面',ART103.usagi103,`<path d="M-6,-6 Q-12,-24 -6,-24 Q-2,-22 -2,-8 M3,-8 Q4,-24 9,-22 Q12,-18 5,-6" fill="#fbfaf4"/><path d="M-12,16 Q-15,2 -6,-1 Q-10,-10 0,-11 Q9,-10 7,-1 Q15,4 12,16Z" fill="#fbfaf4"/><circle cx="0" cy="8" r="4" fill="#fff"/><ellipse cx="0" cy="16" rx="13" ry="2.6" fill="#d8b070"/>`,'背後有一顆圓圓的小尾巴，長長的耳朵——是<b>月兔陶偶</b>！'),
 inu103:IN('turn','🔄 轉過來看背面',DEC103.inu103,`<path d="M-12,16 Q-15,2 -7,-1 Q-12,-12 0,-13 Q12,-12 7,-1 Q15,2 12,16Z" fill="#fbfaf4"/><path d="M-9,-12 Q-16,-10 -14,0 M9,-12 Q16,-10 14,0" fill="none" stroke="#d8c8a8" stroke-width="3"/><path d="M4,10 Q12,6 8,0" fill="none" stroke-width="3.4"/><path d="M4,10 Q12,6 8,0" fill="none" stroke="#fbfaf4" stroke-width="1.8"/><ellipse cx="0" cy="16" rx="13" ry="2.6" fill="#d8b070"/>`,'背後是一條捲捲的尾巴，耳朵垂下來——是<b>白狗陶偶</b>。',{name:'白狗陶偶'})};
const DECOYS=[['ishi103','r2e103'],['ishi103','r5w103'],['nawa103','r1e103'],['nawa103','r4w103','tileF'],['ito103','r2w103'],['ito103','r6_103'],['kan103','r3w103'],['kan103','r5e103'],
 ['gawara103','r1w103','tileF'],['gawara103','r4e103'],['cup103','@boat'],['cup103','r6_103'],['nekomen103','r2w103'],['nekomen103','r5w103'],['inu103','r4w103','kagoF'],['inu103','r1e103']];

/* ================= 人物 ================= */
/* 主角：C 青綠頭巾＋黃緞帶（2026-12-03 使用者） */
const HAT_HERO=HATS.push(hoodHat('#3f8a7a',{kid:true,tc:'#f0c040'}))-1;
const HERO={top:'long',bottom:'pants',shirt:'#2f3a4a',pants:'#2f3a4a',boots:'#262a36',hair:'#2f3a4a',hs:0,hat:HAT_HERO,skin:SKIN[0],belt:'#f0c040',plain:true,mood:2};
const HS=.9;   /* 主角大小 */
const PCACHE={};
function playerArt(v,fr){/* 12-04a 使用者：滑降繩時雙手舉高抓著竹筒（ZIPON） */const zp=typeof ZIPON!=='undefined'&&ZIPON;const key=v+fr+(zp?'z':'');if(PCACHE[key])return PCACHE[key];
 /* 12-04b 爬火見櫓：c0／c1 背面一手往上抓（左右交替）；top 站上瞭望台雙手舉高；look 站著看月亮 */
 if(fr==='c0'||fr==='c1')return PCACHE[key]=`<g transform="scale(${fr==='c1'?-HS:HS},${HS})">${kid({...HERO,view:'back',pose:'up',legs:fr==='c1'?'walk':undefined,mood:2})}</g>`;
 if(fr==='top'||fr==='look')return PCACHE[key]=`<g transform="scale(${HS})">${kid({...HERO,view:'back',pose:fr==='top'?'up2':'stand',mood:3})}</g>`;
 const pose=zp||fr==='j'?'up2':fr===0?'walk':'stand';
 return PCACHE[key]=`<g transform="scale(${HS})">${kid({...HERO,view:v,pose,mood:fr==='j'?3:2})}</g>`}
/* 城下町的人：夜晚的浴衣＋忍者 */
const KIMC=['#5a6a8a','#8a6a4a','#4a6a6a','#7a5a7a','#a8885a','#6a7a9a','#c47a8a','#3f5a7a'],OBI=['#3a3550','#8a2f2f','#c9a45e','#2f4a3a','#d8a040'];
const ninja=(o={})=>{const k=o.k||pk(['E','E','F','H','D']),c=o.c||pk(NINC);return {top:'long',bottom:'pants',shirt:c,pants:c,boots:'#262a36',hair:c,hs:0,hat:o.hat??pk(HT[k]),skin:o.skin||pk([SKIN[0],SKIN[1],SKIN[2]]),belt:pk(['#5a5f70','#8a2f2f']),plain:true}};
const KC=['#3f5a8a','#4a4a6a','#3f6a6a','#6a4a7a'];
const ninK=(o={})=>{const i=o.i??ri(0,3);return {top:'long',bottom:'pants',shirt:KC[i],pants:KC[i],boots:'#262a36',hair:KC[i],hs:0,hat:HT.K[i],skin:o.skin||pk([SKIN[0],SKIN[1]]),belt:'#f0c040',plain:true}};
const HAIR=['#2b2420','#2b2420','#3a2a22','#4a3a2e','#5a4a3a'];
const vil=(o={})=>({top:'kimono',bottom:'kimono',kim:'B',shirt:pk(KIMC),obi:pk(OBI),pat:r()<.4?pk(['#f4eee2','#3a3550']):undefined,hat:-1,hs:ri(0,4),hair:pk(HAIR),skin:pk([SKIN[0],SKIN[1],SKIN[1],SKIN[2]]),plain:true,...o});
OUTFITS[N]=o=>{if(o.top)return o;o.skin=o.skin||pk([SKIN[0],SKIN[1],SKIN[2]]);if(o.plain)return o;Object.assign(o,vil());return o};
const Pp=(x,y,dir,view,pose,wear,o={},anim)=>act(x,y,dir,{view,pose,...wear,...o},anim);
const glow=(x,y,rr,o=.35,col='#ffd27a')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${col}" opacity="${f(o*.45)}" ${NS_}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr*.55)}" fill="${col}" opacity="${f(o)}" ${NS_}/>`;
const lantern=(c='#e05a3a')=>`<path d="M0,-30 V-24" stroke-width="1.2"/>${glow(0,-15,16,.4)}<rect x="-5" y="-25" width="10" height="3" fill="#2e2e36" stroke-width="1"/><ellipse cx="0" cy="-15" rx="7" ry="9" fill="${c}" stroke-width="1.3"/><path d="M-6,-18 h12 M-7,-14 h14 M-6,-10 h12" stroke="#a83a2a" stroke-width=".8"/><ellipse cx="-2" cy="-17" rx="2" ry="3" fill="#ffc8a0" ${NS_} opacity=".8"/><rect x="-5" y="-7" width="10" height="3" fill="#2e2e36" stroke-width="1"/>`;

/* ================= 小故事：沒回來的傳信貓頭鷹 ================= */
STORIES[N]={title:'沒回來的傳信貓頭鷹',who:'夜間特訓的老師',
 ask:'夜間特訓的老師：我的傳信貓頭鷹「咕咕」今晚沒飛回來⋯\n牠的腳上綁著一個紅色的小信筒，你有看到嗎？',
 need:'咕咕被曬衣竿上的風箏線纏住了，一碰就嚇得縮成一團⋯\n聽說西邊寺廟的大屋頂上，有個很會吹笛子的小忍者。',
 got:'吹笛的小忍者：咕咕最喜歡我的笛聲了！\n我吹給牠聽，牠一放鬆，自己就能從線裡鑽出來。',
 ok:'笛聲飄過屋頂，咕咕放鬆下來，從風箏線裡鑽出來了！\n牠拍拍翅膀飛到你頭上，快帶牠回去找老師。'};
const TEACH={x:1175,y:2545},OWL={x:1775,y:905},FLUTE={x:612,y:1836};   /* 12-03o 吹笛小忍者移到寺廟屋頂西南角（寺廟大屋脊變成可以爬的高屋頂） */
const teachO={...ninja({k:'F',c:'#353b5c',hat:HT.F[0],skin:SKIN[1]}),belt:'#5a5f70'};
const giverArt=()=>act(0,0,1,{view:'fq',pose:'hold',...teachO,mood:1});
const giverHappy=()=>act(0,0,1,{view:'fq',pose:'hold',...teachO,mood:2})+`<g transform="translate(-9,-46) scale(.8)">${owlArt(false,true)}</g>`;
/* 小貓頭鷹（紅信筒） */
function owlArt(tangled,sit){let s=`<g>`+(sit?'':`<ellipse cx="0" cy="2" rx="9" ry="2.4" fill="#000" opacity=".2" ${NS_}/>`);
 s+=`<path d="M-10,-2 Q-12,-20 0,-22 Q12,-20 10,-2 Q0,2 -10,-2Z" fill="#a8865a"/><path d="M-7,-6 Q0,-2 7,-6 Q6,-14 0,-14 Q-6,-14 -7,-6Z" fill="#e8d6b0" stroke-width="1"/>`;
 s+=`<path d="M-9,-20 l-2,-6 l5,3Z M9,-20 l2,-6 l-5,3Z" fill="#a8865a" stroke-width="1"/><circle cx="-4.2" cy="-15" r="3.6" fill="#fbf6e2" stroke-width="1"/><circle cx="4.2" cy="-15" r="3.6" fill="#fbf6e2" stroke-width="1"/>`;
 s+=tangled?`<path d="M-6,-15 h3.6 M2.6,-15 h3.6" stroke-width="1.4"/>`:`<circle cx="-4" cy="-15" r="1.6" fill="${OL}" ${NS_}/><circle cx="4" cy="-15" r="1.6" fill="${OL}" ${NS_}/>`;
 s+=`<path d="M-1.6,-12 L0,-9 L1.6,-12Z" fill="#e0a83a" stroke-width=".8"/><path d="M-4,-1 v3 M4,-1 v3" stroke="#e0a83a" stroke-width="1.6"/><rect x="2" y="-4" width="4" height="6" rx="1.2" fill="#d04a3a" stroke-width="1"/>`;
 if(tangled)s+=`<path d="M-16,-26 L14,-4 M-14,-6 Q0,-24 16,-20 M-12,-18 L12,-12" fill="none" stroke="#f4eee2" stroke-width="1.2" opacity=".9"/>`;
 return s+'</g>'}
/* 曬衣竿＋被線纏住的咕咕（目標，畫在竿子頂上） */
const owlPole=()=>`<path d="M-24,0 V-70 M24,0 V-70" stroke="#6a4a32" stroke-width="4"/><path d="M-30,-66 H30" stroke="#8a6a4a" stroke-width="3"/>`;
const targetArt=()=>`<g transform="translate(0,-68)">${owlArt(true)}</g><path d="M-30,-66 L-60,-120" fill="none" stroke="#f4eee2" stroke-width="1" opacity=".7"/><g transform="translate(-64,-128) rotate(-20)"><path d="M0,-10 L8,0 L0,10 L-8,0Z" fill="#d04a3a" stroke-width="1.2"/><path d="M0,10 q3,6 -2,10 q4,4 0,8" fill="none" stroke="#f4eee2" stroke-width="1"/></g>`;
const targetFree=()=>`<g transform="translate(0,-34)">${owlArt(false)}</g>`;
const fluteKidO={...ninK({i:1}),mood:1};
const helperArt=()=>act(0,0,1,{view:'side',pose:'up',...fluteKidO})+`<g transform="translate(9,-29) rotate(-12)"><rect x="0" y="-1.6" width="20" height="3.2" rx="1.4" fill="#c9a46a" stroke-width="1"/><circle cx="8" cy="0" r=".7" fill="${OL}" ${NS_}/><circle cx="12" cy="0" r=".7" fill="${OL}" ${NS_}/></g>`+H.noteM(26,-52);
const lerp=(a,b,k)=>a+(b-a)*k;
function moveEnt(e,tx,ty,ms,done){const x0=e.x,y0=e.y,t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/ms),q=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;e.x=lerp(x0,tx,q);e.y=lerp(y0,ty,q);if(k<1)requestAnimationFrame(st);else done&&done()};requestAnimationFrame(st)}
const STORY={giver:TEACH,who0:'曬衣竿上的風箏線裡纏著一隻小貓頭鷹，腳上綁著紅色的小信筒⋯好像有人在找牠。',busy:'小忍者正在練習吹笛子⋯（也許之後會需要他幫忙）',
 thanks:{target:'咕咕：「咕咕～」（開心地歪著頭）',helper:'吹笛的小忍者：下次要聽笛子，再來寺廟的屋頂找我！'},
 reset(E){platReset();const ent=E.ent;Object.keys(ent).forEach(k=>delete ent[k]);featReset(E);
  ent.giver={role:'giver',x:TEACH.x,y:TEACH.y,w:26,h:56,block:true,bub:'？',art:giverArt};
  ent.target={role:'target',x:OWL.x,y:OWL.y,w:30,h:96,art:targetArt,face:()=>owlArt(true)};
  ent.helper={role:'helper',x:FLUTE.x,y:FLUTE.y,w:28,h:56,block:true,art:helperArt,bub:''}},
 on:{
  /* 第 4 步：點咕咕 → 笛聲飄過來 → 咕咕掙開風箏線 → 飛到主角頭上跟著走 */
  3:(E,done)=>{const c=E.ent.target,P=E.P;try{[784,880,988,1175].forEach((n,i)=>H.tone(n,.16,'sine',.05,i*.18))}catch(_){}
   for(let i=0;i<3;i++)setTimeout(()=>H.floatText(c.x-20+i*20,c.y-110,'♪'),i*220);
   setTimeout(()=>{H.burst(c.x,c.y-70);c._a=null;c.art=targetFree;c.drawn=null;c.y-=34;E.redraw();
    moveEnt(c,P.x+16,P.y-30,800,()=>{c.tick=(dt,P)=>{const tx=P.x+16,ty=P.y-30,k=Math.min(1,dt*5);c.x+=(tx-c.x)*k;c.y+=(ty-c.y)*k;c.fl=P.x<c.x-16};done()})},800)}},
 finish(E){const c=E.ent.target,g=E.ent.giver;c.tick=null;moveEnt(c,TEACH.x-8,TEACH.y-40,700,()=>{c.gone=true;if(g){g._a=null;g.art=giverHappy;g.drawn=null}E.redraw()})}};

/* ================= 屋頂上的東西 ================= */
/* 可以翻開的東西：瓦片堆、竹簍、木桶、草蓆捲 */
const tiles=(n=4)=>{let s='';for(let i=0;i<n;i++)s+=`<path d="M-14,${-i*4} Q0,${-i*4-6} 14,${-i*4} L12,${-i*4+3} Q0,${-i*4-3} -12,${-i*4+3}Z" fill="${i%2?'#5a6070':'#6a7080'}" stroke-width="1.2"/>`;return s};
const FK={
 tileF:{w:34,h:22,name:'瓦片堆',empty:'只有幾片缺角的舊瓦片⋯',fn:()=>`<ellipse cx="0" cy="1" rx="16" ry="3" fill="#000" opacity=".2" ${NS_}/>`+tiles(4),open:()=>`<g transform="translate(-14,0) rotate(-10)">${tiles(2)}</g><g transform="translate(14,2) rotate(14)">${tiles(1)}</g>`},
 kagoF:{w:30,h:30,name:'竹簍',empty:'竹簍裡空空的，只有幾片乾葉子。',fn:()=>`<path d="M-11,0 L-13,-20 H13 L11,0Z" fill="#c9a46a"/><path d="M-12,-14 H12 M-12,-7 H12 M-6,-20 V0 M0,-20 V0 M6,-20 V0" stroke="#a8864a" stroke-width="1"/><path d="M-14,-20 Q0,-28 14,-20Z" fill="#b8915a"/><circle cx="0" cy="-25" r="2" fill="#8a6a44"/>`,
  open:()=>`<path d="M-11,0 L-13,-20 H13 L11,0Z" fill="#c9a46a"/><path d="M-12,-14 H12 M-12,-7 H12" stroke="#a8864a" stroke-width="1"/><ellipse cx="0" cy="-20" rx="13" ry="3" fill="#5a4a3a"/><g transform="translate(18,-2) rotate(70)"><path d="M-14,0 Q0,-8 14,0Z" fill="#b8915a"/></g>`},
 okeF:{w:30,h:28,name:'木桶',empty:'桶子裡裝著一點雨水，映著月亮。',fn:()=>`<path d="M-12,0 L-13,-20 H13 L12,0Z" fill="#8a6a44"/><path d="M-13,-14 H13 M-12,-5 H12" stroke="#4a4a52" stroke-width="2"/><ellipse cx="0" cy="-20" rx="14" ry="4" fill="#a8803a"/><path d="M-2,-24 h4 v-3 h-4Z" fill="#6a4a32" stroke-width="1"/>`,
  open:()=>`<path d="M-12,0 L-13,-20 H13 L12,0Z" fill="#8a6a44"/><path d="M-13,-14 H13 M-12,-5 H12" stroke="#4a4a52" stroke-width="2"/><ellipse cx="0" cy="-20" rx="13" ry="3.6" fill="#2a3a5a"/><circle cx="3" cy="-20" r="2" fill="#fbf3c8" ${NS_}/><g transform="translate(-20,-2) rotate(-60)"><ellipse rx="14" ry="4" fill="#a8803a"/></g>`},
 mushiroF:{w:40,h:18,name:'草蓆捲',empty:'草蓆攤開來，只有一股稻草的味道。',fn:()=>`<rect x="-18" y="-14" width="36" height="13" rx="6.5" fill="#d8c08a"/><path d="M-10,-14 V-1 M0,-14 V-1 M10,-14 V-1" stroke="#b8a06a" stroke-width="1"/><ellipse cx="18" cy="-7.5" rx="4" ry="6.5" fill="#c8b07a"/><path d="M18,-12 a2,4 0 1 0 0.1,0" fill="none" stroke="#a8905a" stroke-width="1"/><path d="M-6,-15 V0 M6,-15 V0" stroke="#8a3a2a" stroke-width="1.6"/>`,
  open:()=>`<path d="M-22,-2 L22,-2 L18,-10 L-18,-10Z" fill="#d8c08a"/><path d="M-14,-10 L-16,-2 M-4,-10 L-5,-2 M6,-10 L7,-2 M16,-10 L18,-2" stroke="#b8a06a" stroke-width="1"/>`}};

/* 火見櫓（北邊最高，過關的地方） */
function towerArt(){let s=`<ellipse cx="0" cy="2" rx="46" ry="8" fill="#000" opacity=".25" ${NS_}/>`;
 const L=[[-30,0,-18,-190],[30,0,18,-190]];for(const [a,b,c,d] of L)s+=`<path d="M${a},${b} L${c},${d}" stroke="#5a3e2a" stroke-width="7"/><path d="M${a},${b} L${c},${d}" stroke="#7a5a3a" stroke-width="4"/>`;
 for(let i=0;i<5;i++){const y=-20-i*36,w=30-i*2.4;s+=`<path d="M${f(-w)},${y} L${f(w-2.4)},${y-36} M${f(w)},${y} L${f(-w+2.4)},${y-36}" stroke="#6a4a32" stroke-width="2"/><path d="M${f(-w)},${y} H${f(w)}" stroke="#7a5a3a" stroke-width="3"/>`}
 /* 梯子 */
 s+=`<path d="M-7,0 L-5,-190 M7,0 L5,-190" stroke="#a8803a" stroke-width="2.4"/>`;for(let y=-12;y>-190;y-=14)s+=`<path d="M-6,${y} H6" stroke="#a8803a" stroke-width="2"/>`;
 /* 平台、半鐘、小屋頂 */
 s+=`<rect x="-28" y="-200" width="56" height="10" fill="#6a4a32"/><path d="M-26,-200 V-226 M26,-200 V-226" stroke="#6a4a32" stroke-width="3"/>`;
 s+=`<path d="M-6,-216 Q0,-228 6,-216 L7,-206 H-7Z" fill="#c9a040"/><path d="M0,-228 V-232" stroke-width="1.6"/>`;
 s+=`<path d="M-38,-224 L0,-250 L38,-224 L32,-220 H-32Z" fill="#2e3242"/><path d="M-38,-224 L0,-250 L38,-224" fill="none" stroke="${SILV}" stroke-width="2"/>`;
 s+=`<g transform="translate(22,-196)">${lantern()}</g>`;return s}
/* 曬衣台：兩根竿子＋曬著的浴衣、手巾 */
const hoshi=()=>{const C_=[pk(['#3a5a8a','#fbf6ea','#8a3a4a','#4a6a5a']),'#fbf6ea'];return `<path d="M-30,0 V-62 M30,0 V-62" stroke="#6a4a32" stroke-width="3.4"/><path d="M-36,-58 H36" stroke="#8a6a4a" stroke-width="3"/>`+
 `<path d="M-26,-58 L-28,-24 L-6,-24 L-8,-58Z" fill="${C_[0]}" stroke-width="1.2"/><path d="M-22,-50 h10" stroke="#fbf6ea" stroke-width="1" opacity=".6"/><rect x="2" y="-58" width="12" height="22" fill="${C_[1]}" stroke-width="1.2"/><rect x="18" y="-58" width="9" height="16" fill="#c4473a" stroke-width="1.2"/>`};
/* 天水桶（防火用的水桶塔） */
const tensui=()=>{let s=`<ellipse cx="0" cy="1" rx="22" ry="4" fill="#000" opacity=".2" ${NS_}/><path d="M-20,0 L-18,-16 H18 L20,0Z" fill="#6a4a32"/><path d="M-20,-8 H20" stroke="#4a4a52" stroke-width="1.6"/>`;
 [[-12,-16],[0,-16],[12,-16],[-6,-27],[6,-27],[0,-38]].forEach(([x,y])=>s+=`<path d="M${x-6},${y} L${x-5},${y-10} H${x+5} L${x+6},${y}Z" fill="#d04a3a" stroke-width="1.2"/><path d="M${x-5},${y-5} H${x+5}" stroke="#2b2420" stroke-width=".8"/>`);return s};
/* 屋頂上的小神社（稻荷）：小鳥居＋小祠 */
const yashiro=()=>`<path d="M-20,0 V-26 M-2,0 V-26" stroke="#c4473a" stroke-width="3"/><path d="M-24,-26 H2 M-22,-21 H0" stroke="#c4473a" stroke-width="3"/><path d="M4,0 V-18 H22 V0Z" fill="#8a6a44"/><path d="M0,-18 L13,-28 L26,-18Z" fill="#2e3242"/><path d="M0,-18 L13,-28 L26,-18" fill="none" stroke="${SILV}" stroke-width="1.4"/>${glow(13,-9,10,.3)}<circle cx="13" cy="-9" r="2.2" fill="${WINC}" ${NS_}/>`;
/* 二樓的高屋頂（站在一樓屋頂上，看得到二樓的牆和窗）：寬 w，原點在正面牆腳中間 */
const tierArt=(w)=>{const h=46,rd=54,x0=-w/2;let t=`<ellipse cx="0" cy="2" rx="${w*.55}" ry="7" fill="#000" opacity=".28" ${NS_}/>`;
 t+=`<rect x="${x0}" y="${-h}" width="${w}" height="${h}" fill="${WALLC}"/>`;
 for(let x=x0+12;x<w/2-24;x+=40){const lit=r()<.75;t+=`${lit?glow(x+11,-h/2-2,20,.2,WINC):''}<rect x="${x}" y="${-h+10}" width="22" height="20" fill="${lit?WINC:'#2a2028'}" stroke-width="1.2"/><path d="M${x+11},${-h+10} v20 M${x},${-h+20} h22" stroke="${lit?'#a8803a':'#3a3038'}" stroke-width="1"/>`}
 t+=`<rect x="${x0-6}" y="${-h-7}" width="${w+12}" height="7" fill="url(#rfE103)"/>`;
 t+=`<path d="M${x0-6},${-h-7} L${x0+14},${-h-7-rd} H${w/2-14} L${w/2+6},${-h-7}Z" fill="url(#rfL103)"/><path d="M${x0+14},${-h-7-rd} H${w/2-14} L${w/2-24},${-h-7-rd-16} H${x0+24}Z" fill="url(#rfU103)"/>`;
 t+=`<path d="M${x0-6},${-h-7} L${x0+14},${-h-7-rd} L${x0+24},${-h-7-rd-16} H${w/2-24} L${w/2-14},${-h-7-rd} L${w/2+6},${-h-7}" fill="none" stroke-width="2"/><path d="M${x0+24},${-h-7-rd-16} H${w/2-24}" stroke="${SILV}" stroke-width="2.4"/>`;
 t+=`<rect x="${x0+18}" y="${-h-7-rd-4}" width="${w-36}" height="8" rx="3" fill="#2a2e3e" stroke-width="1.4"/><path d="M${x0+20},${-h-7-rd-3} H${w/2-20}" stroke="${SILV}" stroke-width="1.4"/>`;
 return t};
/* 寺廟的大屋脊：金色的鴟尾、正中間的寶珠 */
const templeTop=()=>{const w=300;let t=tierArt(w).replace(/fill="#3b2e2a"/,'fill="#4a2e28"');
 t+=`<g transform="translate(${-w/2+30},-125)"><path d="M0,10 Q-8,-6 4,-18 Q10,-8 6,10Z" fill="#c9a040" stroke-width="1.4"/></g><g transform="translate(${w/2-30},-125) scale(-1,1)"><path d="M0,10 Q-8,-6 4,-18 Q10,-8 6,10Z" fill="#c9a040" stroke-width="1.4"/></g>`;
 t+=`<circle cx="0" cy="-122" r="7" fill="#c9a040" stroke-width="1.4"/><path d="M-3,-127 q3,-5 6,0" fill="none" stroke="#fbf3c8" stroke-width="1.2"/>`;
 t+=`<g transform="translate(-60,-2)">${lantern('#f0c040')}</g><g transform="translate(60,-2)">${lantern('#f0c040')}</g>`;return t};
/* 屋頂上的小東西：靠著的竹梯、一排盆栽、疊起來的備用瓦 */
const ladder=()=>`<path d="M-18,0 L10,-34 M-8,4 L20,-30" stroke="#a8803a" stroke-width="2.4"/>${[0,1,2,3].map(i=>`<path d="M${-15+i*7},${-4-i*8} l10,4" stroke="#a8803a" stroke-width="2"/>`).join('')}`;
const pots=()=>`<g transform="translate(-14,0)">${bonsaiA()}</g><g transform="translate(6,2) scale(.85)">${bonsaiA('#c4473a')}</g><g transform="translate(22,0) scale(.9)"><path d="M-6,0 L-7,-8 H7 L6,0Z" fill="#8a5a3a"/><path d="M0,-8 V-16 M-4,-8 l-3,-6 M4,-8 l3,-6" stroke="#4a6a4a" stroke-width="2"/></g>`;
const stackD=()=>`<ellipse cx="0" cy="1" rx="20" ry="3" fill="#000" opacity=".2" ${NS_}/><g transform="translate(-8,0)">${tiles(3)}</g><g transform="translate(10,0)">${tiles(5)}</g>`;
function bonsaiA(c='#8a5a3a'){return `<path d="M-8,0 L-9,-8 H9 L8,0Z" fill="${c}"/><path d="M0,-8 Q-2,-14 2,-18" fill="none" stroke="#5a3e2a" stroke-width="2"/><ellipse cx="-4" cy="-18" rx="7" ry="4" fill="#3a5a3a"/><ellipse cx="5" cy="-21" rx="6" ry="3.6" fill="#4a6a4a"/>`}
/* 屋頂上的盆栽、散落的瓦片 */
const bonsai=()=>`<path d="M-8,0 L-9,-8 H9 L8,0Z" fill="#8a5a3a"/><path d="M0,-8 Q-2,-14 2,-18" fill="none" stroke="#5a3e2a" stroke-width="2"/><ellipse cx="-4" cy="-18" rx="7" ry="4" fill="#3a5a3a"/><ellipse cx="5" cy="-21" rx="6" ry="3.6" fill="#4a6a4a"/>`;
const shard=()=>`<path d="M-7,0 Q0,-4 7,0 L5,2 Q0,-1 -5,2Z" fill="#5a6070" stroke-width="1"/>`;
const moss=()=>`<path d="M-6,0 q2,-5 4,0 q2,-6 4,0 q2,-4 4,0" fill="#3a5040" stroke-width="1"/>`;
/* 屋頂上的貓 */
function catSit(c='#e8e2d4',c2='#a8865a'){const st=paSt103(c),dk=c==='#3a3a44',ln=dk?'#8a8892':OL;
 let s=`<ellipse cx="0" cy="1" rx="9" ry="2.4" fill="#000" opacity=".2" ${PA_NS}/>`;
 s+=`<path d="M7,-2 Q15.6,-3 13.4,-12" fill="none" stroke="${OL}" stroke-width="3.8" stroke-linecap="round"/><path d="M7,-2 Q15.6,-3 13.4,-12" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;
 s+=`<path d="M-8,0 Q-10,-14 0,-14 Q10,-14 8,0Z" fill="${c}"/><path d="M-2.6,-13 Q0,-7.6 2.6,-13Z" fill="${dk?'#4a4652':'#fbf6ea'}" ${PA_NS}/>`;
 if(paTab103(c))s+=`<path d="M-7.6,-7 q2,.2 2.4,1.6 M7.6,-7 q-2,.2 -2.4,1.6" fill="none" stroke="${st}" stroke-width="1"/>`;
 s+=`<path d="M-4,-1 v-1.4 M-2.4,-1 v-1.4 M2.4,-1 v-1.4 M4,-1 v-1.4" fill="none" stroke="${ln}" stroke-width=".7"/>`;
 s+=`<path d="M-6,-20 l-1,-7 l5,4Z M6,-20 l1,-7 l-5,4Z" fill="${c}" stroke-width="1"/><path d="M-5.6,-21.4 l-.5,-3.6 l2.6,2.1Z M5.6,-21.4 l.5,-3.6 l-2.6,2.1Z" fill="${PA_PINK}" ${PA_NS}/><circle cx="0" cy="-17" r="6.5" fill="${c}"/>`;
 if(paTab103(c))s+=`<path d="M-1.6,-23 l.3,1.8 M0,-23.4 v2 M1.6,-23 l-.3,1.8" fill="none" stroke="${st}" stroke-width="1"/>`;
 s+=`<path d="M-3.6,-17 q1,-1.2 2,0 M1.6,-17 q1,-1.2 2,0" fill="none" stroke="${ln}" stroke-width="1"/>`+(dk?'':paBlush(-3.8,-15,1)+paBlush(3.8,-15,1));
 s+=`<path d="M-.8,-15.6 h1.6 l-.8,.9Z" fill="#f08a80" ${PA_NS}/><path d="M-1.2,-14.4 q.6,.7 1.2,0 q.6,.7 1.2,0" fill="none" stroke="${ln}" stroke-width=".6"/>`;
 s+=`<path d="M-4,-10 Q0,-8 4,-10" fill="none" stroke="${c2}" stroke-width="1.4"/>`;
 return ptG(s)}
function catBack(c='#3a3a44'){const st=paSt103(c);
 let s=`<ellipse cx="0" cy="1" rx="9" ry="2.4" fill="#000" opacity=".2" ${PA_NS}/>`;
 s+=`<path d="M-8,0 Q-10,-14 0,-14 Q10,-14 8,0Z" fill="${c}"/>`;
 if(paTab103(c))s+=`<path d="M-6,-10 q6,1.4 12,0 M-7,-6 q7,1.4 14,0 M-7.4,-2.4 q7.4,1.2 14.8,0" fill="none" stroke="${st}" stroke-width="1"/>`;
 s+=`<path d="M-6,-1 Q-16,0 -14,-10" fill="none" stroke="${OL}" stroke-width="3.8" stroke-linecap="round"/><path d="M-6,-1 Q-16,0 -14,-10" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;
 s+=`<path d="M-6,-20 l-1,-7 l5,4Z M6,-20 l1,-7 l-5,4Z" fill="${c}" stroke-width="1"/><circle cx="0" cy="-17" r="6.5" fill="${c}"/>`;
 if(paTab103(c))s+=`<path d="M-2,-23 l.4,2.2 M0,-23.4 v2.4 M2,-23 l-.4,2.2" fill="none" stroke="${st}" stroke-width="1"/>`;
 s+=`<path d="M-6.6,-17 h-2.4 M6.6,-17 h2.4" fill="none" stroke="${c==='#3a3a44'?'#8a8892':OL}" stroke-width=".5"/>`;
 return ptG(s)}
/* 坐著賞月的人（背影，面向北邊的月亮） */
const sitBack=(o)=>`<g transform="translate(0,-6)">${kid({view:'back',pose:'stand',...o})}</g>`;
const moonViewers=()=>`<path d="M-30,-2 H30" stroke="#8a6a44" stroke-width="5"/>`+sitBack(vil({hs:3,hair:'#e8e4dc',shirt:'#6a5a7a'}))+`<g transform="translate(-22,0)">${sitBack(vil({}))}</g><g transform="translate(22,0) scale(.85)">${sitBack(vil({hs:1}))}</g><g transform="translate(34,-6)"><path d="M-5,0 h10 l-1,-6 h-8Z" fill="#fbf6ea" stroke-width="1"/><path d="M-3,-6 q3,-4 6,0" fill="none" stroke="#e8e2d4" stroke-width="1" opacity=".7"/></g>`;
const trainees=()=>T(-24,0,.86,act(0,0,1,{view:'side',pose:'up2',...ninK({i:0})},'hop'))+T(10,-4,.86,act(0,0,-1,{view:'fq',pose:'up',...ninK({i:2}),mood:2},'hop'))+T(36,2,.86,act(0,0,-1,{view:'fq',pose:'reach',...ninK({i:3}),mood:0},'nod'));
const grannyLaundry=()=>Pp(0,0,1,'side','reach',vil({hs:3,hair:'#e8e4dc',shirt:'#5a6a7a'}),{mood:1},'nod')+`<g transform="translate(16,-30)"><rect x="0" y="0" width="12" height="16" fill="#fbf6ea" stroke-width="1"/></g>`;
const stargazer=()=>Pp(0,0,1,'side','up',vil({hs:3,hair:'#e8e4dc',beard:'#e8e4dc',shirt:'#4a5a6a'}),{mood:1})+`<g transform="translate(10,-34) rotate(-38)"><rect x="0" y="-3" width="26" height="6" rx="2" fill="#a8803a"/><rect x="22" y="-4" width="6" height="8" rx="1.4" fill="#c9a040"/></g><path d="M-6,0 L4,-20 L14,0" fill="none" stroke="#6a4a32" stroke-width="1.6"/>`;
const couple=()=>Pp(-10,0,1,'bq','stand',vil({shirt:'#c47a8a'}),{mood:1})+Pp(10,0,-1,'bq','reach',vil({shirt:'#3f5a7a'}),{mood:2});
const painter=()=>Pp(-10,0,1,'side','reach',vil({hat:-1,hs:2,shirt:'#7a5a7a'}),{mood:0})+`<g transform="translate(14,0)"><path d="M-8,0 L0,-40 L8,0 M0,-40 V0" stroke="#6a4a32" stroke-width="2"/><rect x="-11" y="-38" width="22" height="26" fill="#fbf6ea" stroke-width="1.2"/><circle cx="3" cy="-28" r="5" fill="#f0d878" ${NS_}/><path d="M-9,-16 l5,-4 l4,3 l5,-5 l4,6" fill="none" stroke="#2e3242" stroke-width="1.4"/></g>`;
const fanMan=()=>Pp(0,0,1,'fq','hold',vil({hs:0,shirt:'#6a7a9a'}),{mood:1},'lean')+`<g transform="translate(14,-24) rotate(-20)"><path d="M0,0 V10" stroke-width="2"/><circle cy="-6" r="8" fill="#fbf6ea"/><path d="M-6,-6 h12" stroke="#3a6ab8" stroke-width="2"/></g>`;
const sneakKid=()=>Pp(0,0,-1,'fq','stand',vil({hs:4,shirt:'#d8a040'}),{mood:3},'hop');
const tiler=()=>Pp(0,0,1,'side','reach',{top:'long',bottom:'pants',shirt:'#5a4a3a',pants:'#4a4f5c',hat:HT.kasa,skin:SKIN[2],plain:true},{mood:0})+`<g transform="translate(18,-2)">${tiles(3)}</g>`;
const watchman=()=>Pp(0,0,1,'side','hold',{top:'long',bottom:'pants',shirt:'#3a3f52',pants:'#3a3f52',hat:HT.kasa,skin:SKIN[1],plain:true},{mood:1},'nod')+`<g transform="translate(14,-22)"><rect x="-3" y="-8" width="6" height="12" rx="1" fill="#c9a46a" stroke-width="1"/><rect x="4" y="-10" width="6" height="12" rx="1" fill="#c9a46a" stroke-width="1"/></g>`;
const nightNinja=()=>Pp(0,0,1,'fq','stand',ninja({k:'E'}),{mood:0});
const sweeper=()=>Pp(0,0,1,'side','reach',vil({hs:2,shirt:'#4a6a6a'}),{mood:1},'nod')+`<path d="M16,-24 L30,0" stroke="#a8803a" stroke-width="2"/><path d="M26,-2 L34,2 L32,-6Z" fill="#c9a46a" stroke-width="1"/>`;

/* ================= 會動的：屋頂上散步的貓、月亮前飛過的蝙蝠 ================= */
const batArt=()=>`<path d="M0,0 Q-6,-6 -14,-4 Q-10,-1 -12,3 Q-6,1 0,3 Q6,1 12,3 Q10,-1 14,-4 Q6,-6 0,0Z" fill="#1a1d28" stroke="#5a6688" stroke-width="1"/>`;
function catWalk(c){const st=paSt103(c),dk=c==='#3a3a44';
 let s=`<g><ellipse cx="0" cy="1" rx="10" ry="2.4" fill="#000" opacity=".2" ${PA_NS}/>`;
 s+=`<path d="M-12,-8 Q-20,-12 -18,-20" fill="none" stroke="${OL}" stroke-width="3.6" stroke-linecap="round"/><path d="M-12,-8 Q-20,-12 -18,-20" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`;
 s+=`<path d="M-8,-2 v3 M-3,-2 v3 M2,-2 v3 M6,-2 v3" stroke-width="1.8"/>`;
 s+=`<path d="M-12,-6 Q-12,-13 0,-13 Q10,-13 10,-6 Q10,-2 4,-2 H-8 Q-12,-2 -12,-6Z" fill="${c}"/>`;
 if(paTab103(c))s+=`<path d="M-8,-12.6 q1,3 0,5 M-4,-13 q1,3 0,5 M0,-13 q1,3 0,5" fill="none" stroke="${st}" stroke-width="1"/>`;
 s+=`<path d="M7,-16 l0,-6 l4,3Z M14,-16 l1,-6 l-5,3Z" fill="${c}" stroke-width="1"/><path d="M7.8,-17 l0,-3 l1.8,1.4Z M13.4,-17 l.5,-3 l-2.2,1.4Z" fill="${PA_PINK}" ${PA_NS}/><circle cx="11" cy="-13" r="5.6" fill="${c}"/>`;
 s+=`<ellipse cx="13" cy="-13.8" rx="1.1" ry="1.3" fill="#f0d878" ${PA_NS}/><ellipse cx="13.2" cy="-13.8" rx=".35" ry=".9" fill="${OL}" ${PA_NS}/><path d="M15.4,-11.6 l1,.2" fill="none" stroke="${dk?'#f08a9a':'#f08a80'}" stroke-width="1.2"/>`;
 s+=`<path d="M15,-11.4 h3.4 M15,-10.6 l3,1" fill="none" stroke="${dk?'#8a8892':OL}" stroke-width=".45"/>`;
 return ptG(s+`</g>`)}

/* ================= 會動的踏腳點（2026-12-03k）：畫法、移動、載著主角走 ================= */
const wheel=(x,y,rr=11)=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="#5a3e2a"/><circle cx="${x}" cy="${y}" r="${f(rr*.35)}" fill="#a8803a"/><path d="M${x-rr},${y} h${2*rr} M${x},${y-rr} v${2*rr}" stroke="#a8803a" stroke-width="1.2"/>`;
const lanS=(x,y,c='#e05a3a',k=1)=>`<g transform="translate(${x},${y}) scale(${k})">${glow(0,0,14,.35)}<ellipse rx="6" ry="8" fill="${c}" stroke-width="1.2"/><path d="M-5,-3 h10 M-6,1 h12" stroke="#a83a2a" stroke-width=".7"/></g>`;
const happi=c=>({top:'long',bottom:'pants',shirt:c,pants:'#3a3f52',hat:-1,hs:0,hair:'#2b2420',skin:SKIN[1],plain:true});
const deckP=(w,d,c='#a8803a',c2='#8a6a44')=>{let t=`<rect x="${-w/2}" y="${-d}" width="${w}" height="${d}" fill="${c}"/>`;for(let y=-d+8;y<0;y+=9)t+=`<path d="M${-w/2+2},${y} H${w/2-2}" stroke="${c2}" stroke-width="1"/>`;return t};
/* 1B 屋形山車：主角站在小屋頂上；屋裡有人打太鼓；前面三個人拉繩（往左走的樣子） */
const floatArt=()=>{let t=`<ellipse cx="0" cy="22" rx="70" ry="9" fill="#000" opacity=".3" ${NS_}/>`+wheel(-50,16,13)+wheel(50,16,13);
 t+=`<rect x="-58" y="-26" width="116" height="42" fill="#6a2a2a"/><rect x="-50" y="-20" width="100" height="28" fill="${WINC}"/>`+Pp(-18,6,1,'fq','up2',happi('#3a5a8a'),{mood:2},'nod')+`<g transform="translate(18,6)"><ellipse cx="0" cy="-8" rx="10" ry="8" fill="#c9a46a"/><ellipse cx="0" cy="-13" rx="10" ry="4" fill="#efe0c0"/></g>`;
 t+=`<path d="M-70,-26 L-58,-90 H58 L70,-26Z" fill="url(#rfU103)"/><path d="M-70,-26 L-58,-90 H58 L70,-26Z" fill="none" stroke-width="2"/><path d="M-58,-90 H58" stroke="${SILV}" stroke-width="2.4"/><path d="M-64,-58 H64" stroke="#2a2e3e" stroke-width="5"/><path d="M-64,-59.5 H64" stroke="${SILV}" stroke-width="1.2" opacity=".8"/>`;
 [-62,-31,0,31,62].forEach(x=>t+=lanS(x,-20));
 t+=`<path d="M-58,4 L-150,-2" stroke="#e8dcc0" stroke-width="2"/>`+[0,1,2].map(i=>Pp(-100-i*26,20,-1,'side','reach',happi(['#c4473a','#3a5a8a','#c4473a'][i]),{mood:2},'hop')).join('');
 return t};
/* 2B 米袋板車：前面一個人拉，米袋堆在右邊（左半邊可以站） */
const cartArt=()=>{let t=`<ellipse cx="0" cy="16" rx="50" ry="7" fill="#000" opacity=".3" ${NS_}/>`+wheel(-30,10,14)+wheel(30,10,14)+deckP(88,44,'#c9a46a','#a8864a');
 t+=`<ellipse cx="26" cy="-28" rx="17" ry="12" fill="#e8dcc0"/><ellipse cx="24" cy="-44" rx="14" ry="9" fill="#e8dcc0"/><path d="M14,-28 h24" stroke="#c8b898"/>`;
 t+=`<path d="M-44,-6 L-74,2 M-44,-30 L-74,-22" stroke="#a8803a" stroke-width="3"/>`+Pp(-84,14,-1,'side','reach',vil({shirt:'#5a6a8a'}),{mood:1},'hop')+lanS(-40,-4,'#f0a040',.8);return t};
/* 3B 屋形船：主角站在屋頂上，窗戶透出暖光 */
const boatArt=()=>{let t=`<path d="M-68,-6 H68 Q80,4 64,16 H-64 Q-80,4 -68,-6Z" fill="#5a3e2a"/><path d="M-66,6 H66" stroke="#3a2a1e" stroke-width="1.4"/>`;
 t+=`<rect x="-54" y="-30" width="108" height="26" fill="${WINC}"/><path d="M-36,-30 V-4 M-18,-30 V-4 M0,-30 V-4 M18,-30 V-4 M36,-30 V-4" stroke="#a8803a" stroke-width="1.2"/>`;
 t+=`<path d="M-62,-30 L-54,-70 H54 L62,-30Z" fill="url(#rfU103)"/><path d="M-62,-30 L-54,-70 H54 L62,-30Z" fill="none" stroke-width="2"/><path d="M-54,-70 H54" stroke="${SILV}" stroke-width="2.4"/>`+lanS(-60,-24)+lanS(60,-24);
 t+=`<path d="M-80,14 q8,-4 16,0 M66,14 q8,-4 16,0" fill="none" stroke="#3a5a80" stroke-width="1.6"/>`;return t};
const PART={float:floatArt,cart:cartArt,boat:boatArt};
function platLayer(){const w=document.getElementById('secW');if(!w)return null;let g=document.getElementById('plat103');if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='plat103';w.insertBefore(g,w.firstChild);PLAT.forEach(p=>p.el=null)}return g}
function platDraw(){const g=platLayer();if(!g)return;for(const p of PLAT){if(!p.el||!p.el.isConnected){const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=PART[p.kind]();g.appendChild(e);p.el=e}
  p.el.setAttribute('transform',`translate(${f(p.x)},${p.y})${p.dir>0?' scale(-1,1)':''}`)}}
/* 每局開始：位置、方向隨機 */
function platReset(){PLAT.forEach(p=>{p.x=sr(p.x0+40,p.x1-40);p.dir=r()<.5?-1:1;p.el=null;p.pause=0;p.nxt=undefined});const g=document.getElementById('plat103');if(g)g.innerHTML=''}
/* 物件放到會動的踏腳點上（C.spotAt）：'@float'、'@boat' */
function spotAt(reg,o,all){if(reg[0]!=='@')return null;const kind=reg.slice(1),c=PLAT.filter(p=>p.kind===kind);if(!c.length)return null;
 const n=p=>all.filter(q=>q.plat===p).length;c.sort((a,b)=>n(a)-n(b)||r()-.5);const p=c[0],[a,b,cc,d]=p.rect,k=n(p);
 const ox=k?(r()<.5?a+18:b-18):sr(a+20,b-20),oy=sr(cc+14,d-4);return {x:p.x+ox,y:p.y+oy,plat:p,ox,oy}}
/* 每一格：移動、到兩頭就掉頭；站在上面的主角（還有正要落在上面的跳躍）跟著移動；上面的物件跟著移動 */
function platTick(dt,P,E){const J=E.J;if(J.on&&J._k!==J.x0+','+J.y0){J._k=J.x0+','+J.y0;J.plat=platAt(J.x1,J.y1)}
 for(const p of PLAT){const ox=p.x;let nx=p.x+p.dir*p.sp*dt;if(nx<p.x0){nx=p.x0;p.dir=1}else if(nx>p.x1){nx=p.x1;p.dir=-1}
  /* 2026-12-03o：山車每隔一陣子停下來打 3 秒太鼓、板車停下來卸貨 4 秒 */
  if(p.kind!=='boat'){if(p.pause>0){p.pause-=dt;nx=ox}else{p.nxt=(p.nxt??sr(5,9))-dt;if(p.nxt<=0){p.nxt=sr(9,15);p.pause=p.kind==='float'?3:4;
    if(p.kind==='float'){try{[0,.36,.72,1.2,1.56,1.92,2.4].forEach((d,i)=>H.tone(i%3===2?98:131,.16,'sine',.09,d))}catch(_){}H.floatText&&H.floatText(p.x,p.y-110,'咚咚！')}
    else H.floatText&&H.floatText(p.x,p.y-70,'嘿咻！')}}}
  const on=!J.on&&inPlat(p,P.x,P.y);const dx=nx-ox;p.x=nx;
  if(on){P.x+=dx;if(!inPlat(p,P.x,P.y)){/* 掉頭時可以站的地方左右翻轉（板車）：把主角留在車上 */const [a,b]=p.rect,lx=(P.x-p.x)*(p.dir>0?-1:1);P.x=p.x+(Math.max(a+4,Math.min(b-4,lx)))*(p.dir>0?-1:1)}}
  if(J.on&&J.plat===p)J.x1+=dx}
 for(const o of E.all())if(o.plat&&!o.found){o.x=o.plat.x+o.ox;o.y=o.plat.y+o.oy;if(!o.held)E.syncItem(o)}
 platDraw()}
H.dbg.plat103=PLAT;

/* ================= 2026-12-03o 新玩法：二樓屋頂（1A 天水桶當台階）、鉤繩（2A 屋簷木樑）、滑降繩（3A 竹筒）、睡覺的貓（4A）、提燈籠的夜巡人（4B） ================= */
const DUV8=[[1,0],[.7071,.7071],[0,1],[-.7071,.7071],[-1,0],[-.7071,-.7071],[0,-1],[.7071,-.7071]];
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
const hasHook=E=>E.all().some(o=>o.id==='kagi103'&&o.found&&!o.decoy);
/* 二樓屋頂：UP 裡 kind:'tier'（屋頂面 x0～x1、y0～y1；正面牆 y-58～y+10）；天水桶頂 kind:'step'（站上去再跳上二樓） */
function addTier(sp,x,y,w,hook){const u={kind:'tier',sp,x,y,w,x0:x-w/2+16,x1:x+w/2-16,y0:y-116,y1:y-60,hook};UP.push(u);return u}
const inFront=(u,x,y)=>u.kind==='tier'&&x>u.x-u.w/2-6&&x<u.x+u.w/2+6&&y>u.y-60&&y<u.y+12;
const lowerOK=(x,y,E)=>{const sv=PL.up;PL.up=null;const ok=E.walkable(x,y);PL.up=sv;return ok};
let ROPE=null;   /* 甩鉤繩的時候畫一條繩子 */
/* 2026-12-04b 使用者：左右移動太順 → 兩條巷子加寬到跳不過去，要繞路（row＝第幾排，xa～xb＝巷子的範圍，go＝往哪邊繞） */
const WIDE=[{row:1,xa:1520,xb:1700,go:'北'},{row:5,xa:1440,xb:1640,go:'北'}];
const wideAt=(x,y)=>WIDE.find(w=>{const bs=BLK.filter(b=>b.row===w.row);const y0=Math.min(...bs.map(b=>b.y0)),y1=Math.max(...bs.map(b=>b.y1));return x>w.xa-2&&x<w.xb+2&&y>y0-8&&y<y1+4})||null;
function jumpCustom(P,dir,E){const [ux,uy]=DUV8[dir],cur=PL.up;
 /* 0. 站在滑降繩的柱子旁邊按跳 → 抓住竹筒滑下去（2026-12-09b） */
 if(zipNear(P,50)){zipRide(E);return {ride:1}}
 /* 1. 站在天水桶上、面向北邊 → 跳上那一塊二樓屋頂 */
 if(cur&&cur.kind==='step'&&uy<-.5){const u=cur.tier;return {x:clampN(P.x,u.x0+8,u.x1-8),y:u.y1-8,h:60,then:()=>{PL.up=u}}}
 /* 2. 在一樓屋頂：前面是天水桶 → 跳上水桶；前面是二樓的牆 → 有台階或鉤繩才上得去 */
 if(!cur&&Math.abs(uy)<.5){for(let d=20;d<=90;d+=10){const w=wideAt(P.x+ux*d,P.y);if(w)return {fail:`這條巷子好寬⋯跳不過去！\n從${w.go}邊的屋頂繞過去吧`}}}
 if(!cur){for(let d=8;d<=84;d+=6){const x=P.x+ux*d,y=P.y+uy*d;
   const st=UP.find(s=>s.kind==='step'&&Math.abs(x-s.bx)<20&&y>s.by-16&&y<s.by+10);
   if(st)return {x:st.bx,y:st.by-34,h:40,spin:0,T:.42,then:()=>{PL.up=st}};
   const u=UP.find(u=>inFront(u,x,y));
   if(u){if(u.hook){if(!hasHook(E))return {fail:'好高⋯要是有鉤繩就好了'};
     return {x:clampN(P.x,u.x0+8,u.x1-8),y:u.y1-8,h:70,T:.9,spin:0,start:()=>{ROPE={u,bx:clampN(P.x,u.x0,u.x1)};try{H.tone(330,.1,'square',.04);H.tone(660,.08,'triangle',.05,.12)}catch(_){}},then:()=>{PL.up=u;ROPE=null;H.toast('🪝 甩出鉤繩，爬上高屋頂了！',1600)}}}
    return {fail:'太高了⋯找個墊腳的天水桶，站上去再跳'}}}
  return null}
 /* 3. 站在高處：往外跳下來（跳過二樓的牆，落在一樓屋頂、隔壁屋頂或山車、船上） */
 for(let d=10;d<=150;d+=5){const x=P.x+ux*d,y=P.y+uy*d;if(inUp(cur,x,y)||inFront(cur,x,y))continue;
  if(lowerOK(x,y,E)){for(const m of [16,8,0]){const lx=x+ux*m,ly=y+uy*m;if(lowerOK(lx,ly,E)&&!inFront(cur,lx,ly))return {x:lx,y:ly,h:cur.kind==='step'?30:50,spin:cur.kind==='tier'?1:0,then:()=>{PL.up=null}}}}}
 return {fail:'太遠了，跳不過去⋯'}}
/* 天水桶（台階）：一樓屋頂上，二樓牆前面 */
const stepArt=()=>`<ellipse cx="0" cy="2" rx="22" ry="4" fill="#000" opacity=".22" ${NS_}/><path d="M-18,0 L-16,-14 H16 L18,0Z" fill="#6a4a32"/>${[[-10,-14],[0,-14],[10,-14],[-5,-24],[5,-24]].map(([a,b])=>`<path d="M${a-6},${b} L${a-5},${b-10} H${a+5} L${a+6},${b}Z" fill="#d04a3a" stroke-width="1.2"/>`).join('')}<path d="M-12,-34 H12" stroke="#8a3a2a" stroke-width="2"/>`;
/* 2A 屋簷突出的木樑（鉤繩勾的地方），尾端會閃 */
const beamArt=()=>`<rect x="-4" y="-5" width="30" height="7" fill="#a8803a" stroke-width="1.6"/><g transform="translate(28,-2)"><path d="M0,-6 L1.6,-1.6 L6,0 L1.6,1.6 L0,6 L-1.6,1.6 L-6,0 L-1.6,-1.6Z" fill="#fff6b0" stroke="#e0b44a" stroke-width="1"><animate attributeName="opacity" values="0;1;0;0" dur="2.4s" repeatCount="indefinite"/></path></g>`;
/* 3A 滑降繩：火見櫓旁 → 大街南邊的屋頂（只能往下滑） */
const ZIP={x0:1700,y0:612,x1:1905,y1:1330,top0:-74,top1:-30};
const zipPost=(h,coil)=>`<path d="M0,0 V${-h}" stroke="#6a4a32" stroke-width="5"/><path d="M0,0 V${-h}" stroke="#8a6a44" stroke-width="2.4"/><circle cx="0" cy="${-h}" r="4" fill="#a8803a"/>`+(coil?`<ellipse cx="-12" cy="-6" rx="10" ry="4" fill="#c9a46a"/><ellipse cx="-12" cy="-6" rx="5" ry="2" fill="#8a6a44"/>`:'')+(coil?`<g transform="translate(10,${-h+6}) rotate(28)"><rect x="-14" y="-6" width="28" height="12" rx="4" fill="#9ccb64"/><path d="M-5,-6 V6 M5,-6 V6" stroke="#5a7a3a" stroke-width="1.4"/></g><g transform="translate(26,${-h-8})"><path d="M0,-8 L2,-2 L8,0 L2,2 L0,8 L-2,2 L-8,0 L-2,-2Z" fill="#fff6b0" stroke="#e0b44a" stroke-width="1"><animate attributeName="opacity" values="0;1;0;0" dur="2.4s" repeatCount="indefinite"/></path></g>`:'');
let ZIPON=false;
const zipNear=(P,d)=>!PL.up&&Math.hypot(P.x-ZIP.x0,P.y-ZIP.y0)<d;
/* 點到上面的柱子、竹筒，或靠近柱子的那一段繩子 */
const zipHit=(x,y)=>{if(Math.abs(x-ZIP.x0-4)<36&&y>ZIP.y0-100&&y<ZIP.y0+18)return true;const ax=ZIP.x0+8,ay=ZIP.y0+ZIP.top0+6,k=(y-ay)/(ZIP.y1+ZIP.top1-ay);return k>0&&k<.28&&Math.abs(x-(ax+(ZIP.x1-6-ax)*k))<24};
function zipRide(E){if(ZIPON)return;ZIPON=true;E.cut(1);E.pause();E.P.view='';const P=E.P,t0=performance.now(),D=1900,ax=ZIP.x0+8,ay=ZIP.y0+ZIP.top0+6,bx=ZIP.x1-6,by=ZIP.y1+ZIP.top1;
 try{[880,784,698,587].forEach((n,i)=>H.tone(n,.12,'triangle',.04,i*.3))}catch(_){}P.dir=1;P.view='';
 const st=t=>{const k=Math.min(1,(t-t0)/D),e=k*k*(3-2*k),rx=ax+(bx-ax)*e,ry=ay+(by-ay)*e;P.x=rx;P.y=ry+47;ZIPT={x:rx,y:ry};E.drawDyn();E.cam(false);ropeDraw(P,E);
  if(k<1)requestAnimationFrame(st);else{ZIPT=null;ZIPON=false;P.view='';P.x=ZIP.x1+22;P.y=ZIP.y1+14;E.cam(true);E.drawDyn();ropeDraw(P,E);dustAt(P.x,P.y);E.cut(-1);E.resume();H.toast('🎋 咻——滑過大街了！（滑降繩只能往下滑）',2000)}};
 requestAnimationFrame(st)}
let ZIPT=null;
function dustAt(x,y){H.burst&&H.burst(x,y)}
/* 4A 屋脊上睡成一排的貓：點一下伸懶腰走開（25 秒後回來睡） */
const CATB={bi:null,y:0,x0:0,x1:0,solid:null,awayT:0};
function catSleep(c){const st=paSt103(c),dk=c==='#3a3a44',ln=dk?'#8a8892':OL;
 let s=`<path d="M-11,-4 q-6,2 -4,6 q2,2 8,1" fill="none" stroke="${OL}" stroke-width="3.6" stroke-linecap="round"/><path d="M-11,-4 q-6,2 -4,6 q2,2 8,1" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`;
 s+=`<ellipse cx="0" cy="-5" rx="11" ry="6" fill="${c}"/>`;
 if(paTab103(c))s+=`<path d="M-6,-10.4 q1,2.4 0,4 M-2,-11 q1,2.4 0,4 M2,-11 q1,2.4 0,4" fill="none" stroke="${st}" stroke-width="1"/>`;
 s+=`<path d="M6,-12 l1,-5 3,3Z M11,-12 l2,-5 1,4Z" fill="${c}" stroke-width="1"/><path d="M6.9,-12.6 l.5,-2.4 1.4,1.4Z M11.8,-12.6 l1,-2.4 .5,1.9Z" fill="${PA_PINK}" ${PA_NS}/><circle cx="9" cy="-8" r="5" fill="${c}"/>`;
 s+=`<path d="M6.6,-8.2 q1,1 2,0 M10,-8.2 q1,1 2,0" fill="none" stroke="${ln}" stroke-width=".9"/>`+(dk?'':paBlush(7,-6.4,.9)+paBlush(12,-6.4,.9));
 s+=`<path d="M2.4,-2.6 q2,-1.6 4,-.4" fill="none" stroke="${ln}" stroke-width=".7"/>`;
 return ptG(s)}
const CATC=['#e8e2d4','#3a3a44','#c98a4a','#8a8a92','#e8e2d4','#c98a4a','#3a3a44','#8a8a92','#e8e2d4'];
function catsArt(away){const w=CATB.x1-CATB.x0;let t='';if(!away){const n=Math.floor(w/30);for(let i=0;i<n;i++)t+=`<g transform="translate(${f(-w/2+15+i*(w-30)/(n-1))},0)${i%2?' scale(-1,1)':''}">${catSleep(CATC[i%CATC.length])}</g>`;t+=`<text x="${w/2-30}" y="-26" font-size="12" fill="#fbf6e2" stroke="none">zZ</text>`}
 else{[-1,1].forEach(sd=>{for(let i=0;i<3;i++)t+=`<g transform="translate(${f(sd*(w/2-12-i*16))},${i%2?4:0})${sd>0?' scale(-1,1)':''}">${catSit(CATC[i+(sd>0?3:0)],'#a8865a').replace('<ellipse','<ellipse')}</g>`})}
 return t}
/* 4B 提燈籠的夜巡人：在一塊屋頂上東西來回走（會擋路，點他會說話） */
const WATCH={b:null,x:0,y:0,dir:1,wait:0,say:0};
const watchArt=()=>act(0,0,1,{view:'side',pose:'hold',top:'long',bottom:'pants',shirt:'#3a3f52',pants:'#3a3f52',hat:HT.kasa,skin:SKIN[1],plain:true,mood:1})+`<g transform="translate(16,-22)"><path d="M0,-12 V-8" stroke-width="1"/>${glow(0,0,16,.4)}<ellipse rx="6" ry="8" fill="#fbf6ea" stroke-width="1.2"/><path d="M-5,-3 h10 M-5,2 h10" stroke="#c8b898" stroke-width=".8"/></g>`;
const WSAY=['夜巡人：這麼晚了還在屋頂上？小心別掉下去喔。','夜巡人：小心火燭～⋯⋯今晚月亮真亮，燈籠都快用不著了。','夜巡人：我走過去你再過，屋脊很窄的。','夜巡人：剛剛是不是有一隻貓頭鷹飛過去？'];
/* 每局：二樓的人物、貓、夜巡人重新放好 */
function featReset(E){PL.up=null;ROPE=null;ZIPT=null;P_=E.P;climbReset();
 if(CATB.solid){CATB.solid.off=false;CATB.awayT=0}
 const ent=E.ent;
 if(CATB.bi){ent.cats103={x:(CATB.x0+CATB.x1)/2,y:CATB.y,w:CATB.x1-CATB.x0,h:30,art:()=>catsArt(false)}}
 if(WATCH.b){WATCH.x=sr(WATCH.b.x0+50,WATCH.b.x1-50);WATCH.dir=r()<.5?-1:1;WATCH.wait=0;ent.watch103={x:WATCH.x,y:WATCH.y,w:30,h:60,block:true,art:watchArt,fl:WATCH.dir<0}}}
function featTick(dt,P,E){
 /* 貓：走開 25 秒後回來（主角站在屋脊上就再等一下） */
 if(CATB.solid&&CATB.solid.off){CATB.awayT-=dt;if(CATB.awayT<=0&&!(Math.abs(P.y-CATB.y)<20&&P.x>CATB.x0&&P.x<CATB.x1&&!PL.up)){CATB.solid.off=false;const c=E.ent.cats103;if(c){c._a=null;c.art=()=>catsArt(false);c.drawn=null}}}
 /* 夜巡人 */
 const w=E.ent.watch103;if(w){if(WATCH.wait>0)WATCH.wait-=dt;else{let nx=WATCH.x+WATCH.dir*26*dt;if(nx<WATCH.b.x0+40||nx>WATCH.b.x1-40){WATCH.dir*=-1;WATCH.wait=2;nx=WATCH.x}
   if(Math.hypot(nx-P.x,(WATCH.y-P.y)*1.6)>26)WATCH.x=nx;else WATCH.wait=.6}
  w.x=WATCH.x;if(w.fl!==(WATCH.dir<0)){w.fl=WATCH.dir<0}}
 ropeDraw(P,E)}
function ropeDraw(P,E){/* 繩子畫在主角後面（#secW），竹筒、鉤爪畫在前面（#secS）（12-04a） */
 const LW=document.getElementById('secW'),LS=document.getElementById('secS');if(!LW||!LS)return;
 const mk=(L,id)=>{let g=document.getElementById(id);if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id=id;L.appendChild(g)}return g};
 const gw=mk(LW,'rope103'),gs=mk(LS,'ropeF103');
 let tw=`<path d="M${ZIP.x0+8},${ZIP.y0+ZIP.top0+6} L${ZIP.x1-6},${ZIP.y1+ZIP.top1}" stroke="#e8dcc0" stroke-width="2.2" fill="none"/>`,ts='';
 if(ROPE&&E.J.on){const u=ROPE.u;tw+=`<path d="M${f(P.x+6)},${f(P.y-E.J.z-34)} L${f(ROPE.bx)},${f(u.y-56)}" stroke="#c9a46a" stroke-width="2.4" fill="none"/>`;ts+=`<g transform="translate(${f(ROPE.bx)},${f(u.y-58)})"><path d="M0,0 Q-6,-2 -6,-8 M0,0 Q6,-2 6,-8 M0,0 V-9" fill="none" stroke="#4a4a52" stroke-width="2.4"/></g>`}
 if(ZIPT)ts+=`<g transform="translate(${f(ZIPT.x)},${f(ZIPT.y+3)}) rotate(28)"><rect x="-10" y="-4.5" width="20" height="9" rx="3" fill="#8ab060"/><path d="M-4,-4.5 V4.5 M4,-4.5 V4.5" stroke="#5a7a3a" stroke-width="1"/></g>`;
 if(gw.dataset.k!==tw){gw.dataset.k=tw;gw.innerHTML=tw}if(gs.dataset.k!==ts){gs.dataset.k=ts;gs.innerHTML=ts}}
/* 點到貓、夜巡人、滑降繩的柱子、木樑 */
function featTap(x,y,E){
 if(CATB.solid&&!CATB.solid.off&&x>CATB.x0&&x<CATB.x1&&y>CATB.y-30&&y<CATB.y+10){if(!E.near(x,CATB.y)){H.toast('（屋脊上睡著一排貓⋯走近一點再叫牠們）',1600);return true}
  CATB.solid.off=true;CATB.awayT=25;const c=E.ent.cats103;if(c){c._a=null;c.art=()=>catsArt(true);c.drawn=null;E.redraw()}H.burst(x,CATB.y-10);try{H.tone(784,.08,'triangle',.05);H.tone(988,.08,'triangle',.04,.1)}catch(_){}
  H.toast('喵～（貓咪們伸了個懶腰，慢吞吞地讓出一條路）',2200);return true}
 if(WATCH.b&&Math.abs(x-WATCH.x)<20&&y<WATCH.y+8&&y>WATCH.y-64){H.toast(WSAY[WATCH.say++%WSAY.length],2600);WATCH.wait=Math.max(WATCH.wait,1.5);try{H.tone(660,.08,'triangle',.05)}catch(_){}return true}
 if(zipHit(x,y)){if(!zipNear(E.P,160)){H.toast('（一條往大街南邊斜斜拉下去的繩子⋯走近一點才抓得到竹筒）',2000);return true}zipRide(E);return true}
 if(Math.abs(x-ZIP.x1)<26&&y>ZIP.y1-60&&y<ZIP.y1+10){H.toast('（滑降繩的另一頭⋯從火見櫓旁邊才滑得下來）',1800);return true}
 for(const u of UP)if(u.hook&&u.beam&&Math.hypot(x-u.beam.x-14,y-u.beam.y)<26){H.toast(hasHook(E)?'屋簷突出一根木樑⋯站在牆下按跳，就能甩鉤繩爬上去！':'屋簷突出一根木樑，好像可以勾住什麼⋯',2200);return true}
 return false}
/* 物件放到二樓屋頂（'@up'） */
function spotUp(reg,o,all){if(reg!=='@up')return null;const T=UP.filter(u=>u.kind==='tier');if(!T.length)return null;const n=u=>all.filter(q=>q.up===u).length;T.sort((a,b)=>n(a)-n(b)||r()-.5);const u=T[0];
 return {x:sr(u.x0+14,u.x1-14),y:sr(u.y0+16,u.y1-10),up:u}}

/* ================= 2026-12-04b 登高望月：找齊後走到火見櫓的梯子下，搖桿往上真的爬上去 → 瞭望台上賞月演出 → 過關 ================= */
const LAD={x:TOWER.x,y:TOWER.y+10,top:200,sp:80};   /* 梯子腳（主角站的位置）、爬到多高算到頂、每秒爬多少 */
const CL={on:false,top:false,ph:0,msgT:0,rung:0};
function climbMove(vx,vy,dt,P,E){
 if(CL.top)return true;   /* 在瞭望台上：演出中，不能走 */
 if(!CL.on){
  if(vy<-.45&&Math.abs(vx)<.8&&!PL.up&&Math.abs(P.x-LAD.x)<26&&P.y>TOWER.y&&P.y<TOWER.y+48){
   if(!E.goalOn()){const t=performance.now();if(t-CL.msgT>2600){CL.msgT=t;H.toast('（火見櫓的梯子⋯東西都找齊了，再爬上去賞月吧！）',2000)}return false}
   CL.on=true;CL.ph=0;CL.rung=0;P.x=LAD.x;P.y=LAD.y;P.dir=6;P.cz=0;P.fr='c0';P.view='';return true}
  return false}
 P.walk=false;P.dir=6;
 if(Math.abs(vy)>.15){P.cz=clampN(P.cz-vy*LAD.sp*dt,0,LAD.top);CL.ph+=dt*Math.abs(vy);const fr=Math.floor(CL.ph*4.5)%2?'c1':'c0';if(P.fr!==fr){P.fr=fr;P.view=''}
  const rg=Math.floor(P.cz/14);if(rg!==CL.rung){CL.rung=rg;try{H.tone(300+rg*18,.05,'triangle',.035)}catch(_){}}}
 if(P.cz<=0&&vy>.3){CL.on=false;P.cz=0;P.fr=null;P.view='';P.y=LAD.y+8;P.dir=2;return true}   /* 往下爬回地上 */
 if(P.cz>=LAD.top){CL.top=true;P.cz=LAD.top;P.fr='top';P.view='';moonView(E)}
 return true}
/* 賞月演出：鏡頭往上拉到月亮和火見櫓中間、暗色拿掉（月光照亮整座城下町）、月暈、流星；完成小故事的話咕咕從月亮前面飛過 */
function moonView(E){E.goalDone();E.pause();
 try{[523,659,784,1047].forEach((n,i)=>H.tone(n,.45,'sine',.05,i*.16))}catch(_){}
 H.burst(LAD.x,LAD.y-LAD.top-30);H.toast('🌕 爬上火見櫓了！',1400);
 setTimeout(()=>{P_.fr='look';P_.view='';E.cineStart();const sc=H.scr();
  H.tweenTo(sc.base*1.1,(LAD.x+MOON.x)/2,(LAD.y-LAD.top-30+MOON.y)/2+10,1900);   /* 不拉太遠（iPhone 記憶體），月亮和瞭望台上的主角都看得到 */
  const LS=document.getElementById('secS');const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='moonFx103';g.setAttribute('stroke','none');
  const st=E.storyState&&E.storyState(),owl=st&&st.done;
  g.innerHTML=`<circle cx="${MOON.x}" cy="${MOON.y}" r="${MOON.r+10}" fill="none" stroke="#fff6c8" stroke-width="3" opacity="0"><animate attributeName="r" values="${MOON.r+6};${MOON.r+70}" dur="2.6s" begin=".6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".55;0" dur="2.6s" begin=".6s" repeatCount="indefinite"/></circle>`+
   `<circle cx="${MOON.x}" cy="${MOON.y}" r="${MOON.r+40}" fill="#fff6c8" opacity="0"><animate attributeName="opacity" values="0;.16" dur="1.6s" begin=".4s" fill="freeze"/></circle>`+
   `<g opacity="0"><path d="M0,0 L-70,-26" stroke="#fffbe6" stroke-width="3" stroke-linecap="round"/><circle r="3.4" fill="#fffbe6"/><animateMotion path="M${MOON.x-330},${MOON.y-70} L${MOON.x-520},${MOON.y+40}" dur="1.1s" begin="2.2s" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.7;1" dur="1.1s" begin="2.2s" fill="freeze"/></g>`+
   (owl?`<g><g transform="scale(1.3)">${owlArt(false)}</g><animateMotion path="M${MOON.x+260},${MOON.y+120} Q${MOON.x},${MOON.y-60} ${MOON.x-150},${MOON.y+10} T${LAD.x-10},${LAD.y-LAD.top-70}" dur="3.4s" begin="1.4s" fill="freeze"/></g>`:'');
  if(LS)LS.appendChild(g);
  const cap=document.createElement('div');cap.id='moonCap103';
  cap.style.cssText='position:fixed;left:0;right:0;bottom:11%;z-index:40;text-align:center;color:#fff8e6;text-shadow:0 2px 10px rgba(0,0,0,.8);opacity:0;transition:opacity 1.4s;pointer-events:none';
  cap.innerHTML=`<b style="display:block;font-size:24px;letter-spacing:5px;margin-bottom:8px">月夜的城下町</b><span style="font-size:15px;line-height:1.7">滿月就在眼前，<br>整座城下町的燈火都在腳下⋯${owl?'<br>咕咕也飛來一起賞月了！':''}</span><div id="moonTap103" style="margin-top:18px;font-size:13px;opacity:0;transition:opacity 1s">點一下畫面，繼續</div>`;
  const cover=document.createElement('div');cover.style.cssText='position:fixed;inset:0;z-index:39';
  document.body.append(cover,cap);setTimeout(()=>{cap.style.opacity=1},900);
  const t0=performance.now();let done=false;
  const end=()=>{if(done)return;done=true;cap.style.opacity=0;cover.remove();setTimeout(()=>{cap.remove();g.remove();E.cineEnd(()=>{E.resume();H.win()})},700)};
  setTimeout(()=>{const t=document.getElementById('moonTap103');if(t)t.style.opacity=.85},3200);
  cover.onclick=()=>{if(performance.now()-t0>2600)end()};setTimeout(end,9000)},750)}
let P_=null;   /* 主角（E.P），在 C 建好之後才拿得到 */
function climbReset(){CL.on=false;CL.top=false;CL.ph=0;if(P_){P_.cz=0;P_.fr=null}['moonFx103','moonCap103'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()})}

H.dbg.feat103={UP,PL,CATB,WATCH,ZIP,zipRide:E_=>zipRide(E_),CL,LAD};
/* ================= 場景設定（secret.js） ================= */
const NAMES=[['r1w103','北邊屋頂的西側'],['r1e103','北邊屋頂的東側'],['r2w103','大街北邊屋頂的西側'],['r2e103','大街北邊屋頂的東側'],['r3w103','大街南邊屋頂的西側'],['r3e103','大街南邊屋頂的東側'],
 ['r4w103','寺廟那一排屋頂的西側'],['r4e103','寺廟那一排屋頂的東側'],['r5w103','水道南邊屋頂的西側'],['r5e103','水道南邊屋頂的東側'],['r6_103','最南邊的屋頂']];
const SAYS={cat:['喵～（屋頂是我們的地盤）','喵嗚⋯（月亮好圓，想睡覺）','（貓咪瞇著眼睛，尾巴慢慢甩）','喵！（你也是來屋頂散步的嗎？）']};
const LANTERNS=[];   /* 巷子裡的燈籠（亮光圈也會亮一點） */
const C={n:N,movers:[],start:{x:START.x,y:START.y},startDir:6,speed:185,terrain,solids:[],flips:[],types:TYPES103,decoys:DECOYS,decoyT:DECOYT,decoyArt:DECOYART,inspect:INSPECT,inReg,anyReg:'any103',
 cloverHosts:new Set(['tileF','kagoF','okeF','mushiroF']),
 thin:new Set(['moss103','shard103']),
 tall:new Set(['tower103','hoshi103','tensui103','yashiro103','grp103','cat103','bonsai103','tier103','ladder103','pots103']),
 itemSc:.5,skipOcc:sp=>!!(PL.up&&PL.up.sp===sp),   /* 2026-12-03m 使用者：物件（含干擾物）縮成原本的 1/2 */
 playerArt,story:STORY,move:(vx,vy,dt,P,E_)=>climbMove(vx,vy,dt,P,E_),tick:(dt,P,E)=>{platTick(dt,P,E);featTick(dt,P,E)},spotAt:(reg,o,all)=>spotUp(reg,o,all)||spotAt(reg,o,all),
 /* 2026-12-03 使用者：右下「跳」按鈕，朝面對的方向跳；跳的樣子 C 翻一圈落地 */
 /* 2026-12-03m 使用者：跳躍鍵不放文字，圖示用 B 跳起來的小忍者（左下往右上斜斜跳，左下角速度線） */
 jump:{custom:jumpCustom,icon:`<g transform="translate(5,0) rotate(-35) scale(.74) translate(0,27)">${kid({...HERO,view:'side',pose:'up2',legs:'run',mood:2})}</g><g stroke="${OL}" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M-15,14 l-11,11"/><path d="M-7,19 l-9,9"/><path d="M-21,7 l-8,8"/></g>`,max:150,margin:18,hop:44,T:.64,h:52,cy:24*HS,far:'太遠了，跳不過去⋯\n大街、水道要等山車、板車或船靠過來再跳！'},
 /* 主角周圍一圈亮光；巷子的燈籠、月亮附近也亮一點 */
 light:{r:170,color:'rgba(6,10,30,.7)',lights:()=>PLAT.map(p=>({x:p.x,y:p.y-40,r:p.kind==='cart'?90:140})).concat([{x:ZIP.x0+8,y:ZIP.y0-50,r:95}],LANTERNS,[{x:MOON.x,y:MOON.y,r:420},{x:TOWER.x+22,y:TOWER.y-212,r:120}])},
 clover:`<g transform="scale(.85)"><path d="M0,2 Q2,10 -2,16" fill="none" stroke="#4f7a3a" stroke-width="2"/>${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0,0 C-7,-3 -9,-12 -3,-13 C-1,-13 0,-11 0,-10 C0,-11 1,-13 3,-13 C9,-12 7,-3 0,0Z" fill="#6fae4a"/></g>`).join('')}<circle r="2" fill="#f5c842" stroke-width="1"/></g>`,
 openArt:h=>FK[h.kind].open(),flipName:h=>FK[h.kind].name,emptyMsg:h=>FK[h.kind].empty,
 where:(g,h)=>{const dx=h.x-g.x,dy=h.y-g.y,dirs=['東','東南','南','西南','西','西北','北','東北'],k=((Math.round(Math.atan2(dy,dx)/(Math.PI/4))%8)+8)%8;
  const reg=NAMES.find(([k_])=>{const g_=REG[k_];return h.x>=g_.x&&h.x<=g_.x+g_.w&&h.y>=g_.y&&h.y<=g_.y+g_.h});
  return `${reg?reg[1]:'屋頂上'}的${FK[h.kind].name}底下（從這裡往${dirs[k]}走）`},
 /* 隔著巷子拿不到：主角腳底到東西之間經過不能走的地方（巷子、大街）就拿不到 */
 /* 拿不拿得到：隔著巷子、大街不行；二樓屋頂上的東西要爬上去才拿得到（站在二樓也拿不到一樓的東西） */
 canReach:(px,py,x,y)=>{const u=UP.find(u=>u.kind==='tier'&&inUp(u,x,y))||null;if((PL.up&&PL.up.kind==='tier'?PL.up:null)!==u)return false;const n=Math.ceil(Math.hypot(x-px,y-py)/8);for(let i=1;i<n;i++){const k=i/n;const qx=px+(x-px)*k,qy=py+(y-py)*k;if(!(PL.up?(inUp(PL.up,qx,qy)||(PL.up.kind==='step')):lowerT(qx,qy)))return false}return true},
 blockMsg:'拿不到⋯要先跳過去或爬上去才行！',
 goal:{x:GOAL.x,y:GOAL.y,r:GOAL.r,manual:true,msg:'東西都找齊了！\n走到北邊火見櫓的梯子下，搖桿往上推，爬上去賞月吧！'},   /* 12-04b manual：要真的爬上梯子才過關（climbMove） */
 tapScene:(x,y,E_)=>{if(featTap(x,y,E_||E))return true;const s=H.view().s,tol=Math.max(0,14/s-10);
  for(const m of C.movers){if(Math.abs(x-m.x)<(m.w||24)*.6+tol&&y<=m.y+10+tol&&y>=m.y-(m.h||20)-10-tol){if(m.jig)m.jig();H.toast(m.sky?'🦇 蝙蝠拍拍翅膀，飛到月亮前面去了！':pk(SAYS.cat),2000);try{H.tone(880,.06,'triangle',.05)}catch(_){}return true}}
  for(const sp of H.sprites){if(!sp.say)continue;if(Math.abs(x-sp.x)<sp.w*.5+tol&&y<=sp.y+8+tol&&y>=sp.y-sp.h-8-tol){H.toast(sp.say,3400);try{H.tone(660,.08,'triangle',.05)}catch(_){}return true}}
  if(Math.hypot(x-MOON.x,y-MOON.y)<MOON.r+10){H.toast('🌕 好大的滿月⋯仔細看，裡面好像有一隻兔子在搗麻糬？',2800);return true}
  return false},
 how:`<div><b style="font-size:22px">🕹️</b>左下搖桿<br>走路</div><div><b style="font-size:22px">⤴️</b>右下按鈕<br>跳</div>`,   /* 2026-12-09b 使用者：開頭講解縮短，其他玩法讓玩家自己發現 */
 rule:'月夜的屋頂上藏著不少機關，自己去發現吧！',
 homeBtn:'回到忍者學校',homeNote:'忍者學校升旗台旁的夜間特訓告示，隨時可以再去'};
const E=H.SECRET.make(C);

Object.assign(KIND,{moss103:{w:16,h:8,fn:moss},shard103:{w:16,h:6,fn:shard},bonsai103:{w:20,h:22,fn:bonsai}});
H.ANIMX[N]={grp103:['lean'],cat103:['nod']};
H.HEAVYX[N]=new Set(['tower103','tier103']);
const put=(x,y,w,h,kind,svg,o={})=>{const sp=add(x,y,w,h,kind,svg,{sh:.7,...o});if(o.solid)C.solids.push({x:x+(o.solid[2]||0),y:y-(o.solid[3]||0),rx:o.solid[0],ry:o.solid[1]});if(o.say)sp.say=o.say;return sp};
const okAt=(x,y,m=26)=>!inChannel(y,x)&&!inChannel(y-30,x)&&terrain(x,y)&&terrain(x-m,y)&&terrain(x+m,y)&&terrain(x,y-m*.6)&&terrain(x,y+8)&&!inBridge(x,y)&&!inBridge(x,y-30);
const flipAt=(x,y,kind)=>{const K=FK[kind];if(!okAt(x,y,22))return null;if(C.flips.some(h=>Math.hypot(h.x-x,h.y-y)<110))return null;if(Math.hypot(x-START.x,y-START.y)<90)return null;if(!canPlace(x,y,K.w,K.h,false,.6))return null;
 const sp=put(x,y,K.w,K.h,kind,K.fn(),{fl:r()<.5});const h={sp,kind,x,y,w:K.w,h:K.h};C.flips.push(h);C.solids.push({x,y,rx:K.w*.3,ry:5,flip:h});return h};

/* ================= 地面層：天空、月亮、街道、屋頂 ================= */
const yR1=Math.min(...BLK.filter(b=>b.row===0).map(b=>b.y0));
function roofDefs(){return `<defs><pattern id="rfU103" width="14" height="9" patternUnits="userSpaceOnUse"><rect width="14" height="9" fill="${TU}" ${NS_}/><path d="M0,8.5 H14 M7,0 V8.5" stroke="${TUL}" stroke-width="1.2"/></pattern>`+
 `<pattern id="rfL103" width="14" height="9" patternUnits="userSpaceOnUse"><rect width="14" height="9" fill="${TL}" ${NS_}/><path d="M0,8.5 H14 M7,0 V8.5" stroke="${TLL}" stroke-width="1.2"/></pattern>`+
 `<pattern id="rfE103" width="10" height="7" patternUnits="userSpaceOnUse"><rect width="10" height="7" fill="${EAVE}" ${NS_}/><circle cx="5" cy="3.4" r="2.8" fill="#4a5068" stroke="#2b2420" stroke-width=".8"/></pattern></defs>`}
function roofBlock(b){const W=b.x1-b.x0,ym=Math.round((b.y0+b.y1)/2);let s='';
 /* 北半（向著月亮，比較亮）、南半 */
 s+=`<rect x="${b.x0}" y="${b.y0}" width="${W}" height="${ym-b.y0}" fill="url(#rfU103)" ${NS_}/><rect x="${b.x0}" y="${ym}" width="${W}" height="${b.y1-ym}" fill="url(#rfL103)" ${NS_}/>`;
 s+=`<rect x="${b.x0}" y="${b.y0}" width="${W}" height="${b.y1-b.y0}" fill="none" stroke-width="2"/>`;
 /* 屋脊＋兩頭的鬼瓦 */
 s+=`<rect x="${b.x0+14}" y="${ym-5}" width="${W-28}" height="9" rx="3" fill="#2a2e3e" stroke-width="1.6"/><path d="M${b.x0+16},${ym-4} H${b.x1-16}" stroke="${SILV}" stroke-width="1.6" opacity=".85"/>`;
 [b.x0+14,b.x1-14].forEach(x=>s+=`<path d="M${x-7},${ym+5} V${ym-6} Q${x},${ym-14} ${x+7},${ym-6} V${ym+5}Z" fill="#3a3e4e" stroke-width="1.4"/><path d="M${x-4},${ym-4} l2,-4 M${x+4},${ym-4} l-2,-4" stroke="${SILV}" stroke-width="1"/>`);
 /* 月光銀邊（北邊屋簷、兩側） */
 s+=`<path d="M${b.x0},${b.y0+1.5} H${b.x1}" stroke="${SILV}" stroke-width="2.6"/><path d="M${b.x0+1.5},${b.y0} V${b.y1} M${b.x1-1.5},${b.y0} V${b.y1}" stroke="${SILV}" stroke-width="1.2" opacity=".55"/>`;
 if(b.temple)s+=`<path d="M${b.x0-10},${b.y1} Q${b.x0-18},${b.y1-30} ${b.x0-6},${b.y1-40} M${b.x1+10},${b.y1} Q${b.x1+18},${b.y1-30} ${b.x1+6},${b.y1-40}" fill="none" stroke="#2a2e3e" stroke-width="6"/>`;
 /* 南邊屋簷（一排瓦當）＋屋簷下的牆（窗戶透出暖光） */
 s+=`<rect x="${b.x0-4}" y="${b.y1}" width="${W+8}" height="7" fill="url(#rfE103)" stroke-width="1.6"/>`;
 const fy=b.y1+7,fh=b.h-7;s+=`<rect x="${b.x0}" y="${fy}" width="${W}" height="${fh}" fill="${b.temple?'#4a2e28':WALLC}" stroke-width="1.6"/><rect x="${b.x0}" y="${fy}" width="${W}" height="6" fill="#000" opacity=".35" ${NS_}/>`;
 for(let x=b.x0+18;x<b.x1-30;x+=sr(52,86)){const lit=r()<.7,w=sr(22,34),wy=fy+10,wh=Math.min(fh-18,24);
  if(lit)s+=glow(x+w/2,wy+wh/2,w*.9,.18,WINC);s+=`<rect x="${f(x)}" y="${wy}" width="${f(w)}" height="${f(wh)}" fill="${lit?WINC:'#2a2028'}" stroke-width="1.2"/><path d="M${f(x+w/3)},${wy} V${f(wy+wh)} M${f(x+w*2/3)},${wy} V${f(wy+wh)} M${f(x)},${f(wy+wh/2)} H${f(x+w)}" stroke="${lit?'#a8803a':'#3a3038'}" stroke-width="1"/>`}
 s+=`<path d="M${b.x0},${b.y1+b.h} H${b.x1}" stroke="#000" stroke-width="2" opacity=".5"/>`;
 return s}
function ground(){let s=roofDefs();
 const X0=SC.x0-420,W_=SC.x1-SC.x0+840;
 /* 天空：深藍，靠近地平線亮一點；星星；滿月；遠山；遠方山上的天守閣剪影 */
 s+=`<rect x="${X0}" y="-420" width="${W_}" height="${yR1+420}" fill="#1a2346" ${NS_}/><rect x="${X0}" y="220" width="${W_}" height="${yR1-220}" fill="#24305a" ${NS_}/>`;
 let st='';for(let i=0;i<110;i++){const x=sr(X0,X0+W_),y=sr(-400,300);if(Math.hypot(x-MOON.x,y-MOON.y)<150)continue;st+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(sr(.8,2))}" fill="#fbf6e2" opacity="${f(sr(.4,.9))}"/>`}s+=`<g ${NS_}>${st}</g>`;
 s+=`<circle cx="${MOON.x}" cy="${MOON.y}" r="${MOON.r*2.4}" fill="#fbf3c8" opacity=".06" ${NS_}/><circle cx="${MOON.x}" cy="${MOON.y}" r="${MOON.r*1.6}" fill="#fbf3c8" opacity=".1" ${NS_}/><circle cx="${MOON.x}" cy="${MOON.y}" r="${MOON.r}" fill="#fbf3c8" stroke="#e8d8a0" stroke-width="2"/>`;
 s+=`<g fill="#ece0b0" opacity=".7" ${NS_}><circle cx="${MOON.x-26}" cy="${MOON.y-18}" r="12"/><circle cx="${MOON.x+22}" cy="${MOON.y+20}" r="9"/><circle cx="${MOON.x+30}" cy="${MOON.y-26}" r="6"/>`+
  /* 月亮裡的兔子（淡淡的） */`<path d="M${MOON.x-14},${MOON.y+30} q-4,-20 8,-24 q-2,-18 3,-20 q3,2 1,18 q10,0 12,10 q2,14 -10,16Z"/></g>`;
 s+=`<path d="M${X0},300 Q${700},210 ${980},270 Q${1200},180 ${1460},260 Q${1900},170 ${2150},250 Q${2400},220 ${X0+W_},280 V${yR1+10} H${X0}Z" fill="#202a48" ${NS_}/>`;
 s+=`<path d="M${X0},340 Q${820},280 ${1180},330 Q${1600},270 ${2000},320 Q${2300},300 ${X0+W_},330 V${yR1+10} H${X0}Z" fill="#18203a" ${NS_}/>`;
 /* 遠方山上的天守閣剪影 */
 s+=`<g transform="translate(860,262) scale(.9)" fill="#141a30" ${NS_}><rect x="-26" y="-16" width="52" height="16"/><path d="M-36,-16 L0,-30 L36,-16Z M-24,-30 h48 v-12 h-48Z M-30,-42 L0,-58 L30,-42Z M-14,-58 h28 v-10 h-28Z M-20,-68 L0,-82 L20,-68Z"/><g fill="#ffd27a" opacity=".7"><rect x="-6" y="-38" width="4" height="4"/><rect x="4" y="-38" width="4" height="4"/></g></g>`;
 /* 一朵飄過月亮的薄雲 */
 s+=`<path d="M${MOON.x-150},${MOON.y+40} q30,-18 60,0 q26,-16 54,2 q30,-6 46,10 H${MOON.x-150}Z" fill="#3a4670" opacity=".55" ${NS_}/>`;
 /* 街道（屋頂以下全部都是暗暗的巷子）、大街、水道 */
 s+=`<rect x="${SC.x0-60}" y="${yR1-30}" width="${SC.x1-SC.x0+120}" height="${SC.y1-yR1+60}" fill="${STREET}" ${NS_}/>`;
 /* 遠方地平線上的屋頂剪影（第 1 排後面） */
 for(let x=SC.x0-40;x<SC.x1+40;x+=sr(70,120))s+=`<path d="M${f(x)},${yR1+4} l10,-26 h${f(sr(50,90))} l10,26Z" fill="#1c2236" stroke="#3a4468" stroke-width="1.2"/>`;
 const ST=[[1010,1210],[1880,2090]];
 /* 大街：石板路＋兩排燈籠＋夜裡的蕎麥麵攤 */
 s+=`<rect x="${SC.x0-60}" y="${ST[0][0]+60}" width="${SC.x1-SC.x0+120}" height="${ST[0][1]-ST[0][0]-60}" fill="#1e2438" ${NS_}/>`;
 let pv='';for(let i=0;i<260;i++){const x=sr(SC.x0,SC.x1),y=sr(ST[0][0]+70,ST[0][1]-6);pv+=`M${f(x)},${f(y)} h${f(sr(8,16))} `}s+=`<path d="${pv}" stroke="#2a3048" stroke-width="2.4"/>`;
 s+=`<g transform="translate(1520,${ST[0][1]-20})"><path d="M-26,0 V-34 M26,0 V-34" stroke="#6a4a32" stroke-width="3"/><path d="M-34,-34 H34 L28,-44 H-28Z" fill="#8a3a2a"/><rect x="-24" y="-24" width="48" height="16" fill="#6a4a32"/>${glow(0,-30,30,.35)}<g transform="translate(30,0)">${lantern()}</g></g>`;
 [[760,'#5a6a8a'],[1260,'#8a6a4a'],[1880,'#4a6a6a']].forEach(([x,c])=>s+=`<g transform="translate(${x},${ST[0][1]-10}) scale(.8)">${act(0,0,x<1300?1:-1,{view:'side',pose:'walk',...vil({shirt:c})})}<g transform="translate(16,-6)">${lantern()}</g></g>`);
 /* 水道：月亮的倒影＋小船 */
 s+=`<rect x="${SC.x0-60}" y="${ST[1][0]+70}" width="${SC.x1-SC.x0+120}" height="${ST[1][1]-ST[1][0]-74}" fill="#1c3150" stroke-width="2"/>`;
 let wv='';for(let i=0;i<90;i++){const x=sr(SC.x0,SC.x1),y=sr(ST[1][0]+80,ST[1][1]-10);wv+=`M${f(x)},${f(y)} q6,-3 12,0 `}s+=`<path d="${wv}" fill="none" stroke="#3a5a80" stroke-width="1.6"/>`;
  s+=`<rect x="${EASTX}" y="${ST[1][1]-6}" width="${SC.x1-EASTX+60}" height="${CANALE-ST[1][1]+6}" fill="#1c3150" ${NS_}/><path d="M${EASTX},${ST[1][1]-6} V${CANALE}" stroke="#2b2420" stroke-width="2"/>`;
 {let wv2='';for(let i=0;i<30;i++){const x=sr(EASTX+10,SC.x1),y=sr(ST[1][1],CANALE-8);wv2+=`M${f(x)},${f(y)} q6,-3 12,0 `}s+=`<path d="${wv2}" fill="none" stroke="#3a5a80" stroke-width="1.6"/>`}
 for(let i=0;i<7;i++){const y=ST[1][0]+84+i*16;s+=`<path d="M${MOON.x-30+i*3},${y} h${60-i*6}" stroke="#fbf3c8" stroke-width="3" opacity="${f(.5-i*.06)}"/>`}
 /* 2026-12-03k 原本畫在水道裡的小船拿掉，改成會漂的屋形船（PLAT） */
 /* 屋頂（由北往南畫，南邊的牆會蓋在北邊的巷子上） */
 for(const b of BLK.slice().sort((a,c)=>a.y0-c.y0))s+=roofBlock(b);
 /* 巷子裡的燈籠（掛在牆腳），順便記下亮光的位置 */
 LANTERNS.length=0;
 for(const b of BLK){const below=b.y1+b.h;if(below>SC.y1-40)continue;const n=b.x1-b.x0>380?2:1;for(let i=0;i<n;i++){const x=b.x0+(b.x1-b.x0)*(n===1?sr(.3,.7):(.25+i*.5));s+=`<g transform="translate(${f(x)},${f(below+26)})">${lantern(pk(['#e05a3a','#e05a3a','#f0a040']))}</g>`;LANTERNS.push({x,y:below+10,r:110})}}
 return s}

function structures(){C.solids.length=0;C.flips.length=0;C.movers.length=0;
 /* 火見櫓 */
 put(TOWER.x,TOWER.y,90,250,'tower103',towerArt(),{solid:[34,10],say:'（火見櫓上掛著半鐘。爬上去看看月亮吧！）'});
 /* 故事：咕咕卡住的曬衣竿 */
 C.solids.push({x:OWL.x-24,y:OWL.y,rx:6,ry:5},{x:OWL.x+24,y:OWL.y,rx:6,ry:5});
 mark(OWL.x,OWL.y,90,90);mark(TEACH.x,TEACH.y,40,60);mark(FLUTE.x,FLUTE.y,40,60);mark(START.x,START.y,80,60);
 /* 每塊屋頂上的東西：一組人或一件大東西，再加一兩件小東西 */
 const GRP=[
  [moonViewers,'月亮好圓喔！⋯阿嬤，月亮上的兔子在搗什麼？——搗麻糬啦，跟你阿公一樣，搗了一輩子。',80,50],
  [trainees,'老師說：落地要像貓一樣輕⋯咚！——你那是像米袋。',90,60],
  [grannyLaundry,'晚上收衣服，衣服上都是月光的味道。',50,56],
  [stargazer,'我在數星星⋯數到第三百顆，一打哈欠又要從頭數了。',50,60],
  [couple,'你看，那顆星星跟你一樣亮——⋯那是燈籠啦。',50,56],
  [painter,'月亮一直動，我畫了三張，三張的月亮位置都不一樣。',60,60],
  [fanMan,'屋頂上的風最涼了，比家裡舒服多啦。',40,56],
  [sneakKid,'噓——不要告訴我媽我爬上來了！',30,50],
  [tiler,'白天太熱，晚上來修瓦剛剛好⋯咦，我的鎚子剛剛放哪了？',60,56],
  [nightNinja,'⋯⋯（他只是點點頭，又站回影子裡）',30,56],
  [sweeper,'掃掉屋頂的落葉，雨水才流得下去。',60,56]];
 UP.length=0;CATB.bi=null;CATB.solid=null;WATCH.b=null;
 /* 3A 滑降繩的兩根柱子（先佔好位置） */
 put(ZIP.x0,ZIP.y0,30,90,'zip103',zipPost(-ZIP.top0,true),{solid:[8,5]});mark(ZIP.x0,ZIP.y0+10,90,60);
 put(ZIP.x1,ZIP.y1,24,50,'zip103',zipPost(-ZIP.top1,false),{solid:[6,4]});mark(ZIP.x1+20,ZIP.y1+10,100,60);
 /* 4A 睡成一排的貓：第 3 排中間那塊屋頂的屋脊（擋住南北兩半，要繞路或叫醒牠們） */
 {const b=BLK.find(b=>b.row===2&&b.x0===1420);if(b){const y=Math.round((b.y0+b.y1)/2)+6;CATB.bi=b;CATB.y=y;CATB.x0=b.x0+4;CATB.x1=b.x1-4;CATB.solid={x:(b.x0+b.x1)/2,y,rx:(b.x1-b.x0)/2+10,ry:10,cats:true};C.solids.push(CATB.solid);mark((b.x0+b.x1)/2,y+6,b.x1-b.x0,40)}}
 /* 4B 夜巡人：第 2 排中間那塊屋頂 */
 {const b=BLK.find(b=>b.row===1&&b.x0===1250);if(b){WATCH.b=b;WATCH.y=Math.round((b.y0+b.y1)/2)+30;mark((b.x0+b.x1)/2,WATCH.y,b.x1-b.x0,50)}}
 /* 寺廟的大屋脊（西邊那塊高牆屋頂）＝要鉤繩才爬得上去的高屋頂 */
 {const b=BLK.find(b=>b.temple);if(b){const x=(b.x0+b.x1)/2+40,y=b.y0+150;const sp=put(x,y,300,150,'tier103',templeTop(),{solid:[150,16,0,10],mark:false,say:'（寺廟的大屋頂，屋脊兩頭有金色的鴟尾。裡面傳來低低的誦經聲⋯）'});mark(x,y-55,300,150);
  const u=addTier(sp,x,y,300,true);u.beam={x:x+40,y:y-50};put(u.beam.x,y+2,40,12,'beam103',`<g transform="translate(0,-52)">${beamArt()}</g>`,{mark:false})}}
 /* 二樓的高屋頂（1A：前面放一疊天水桶當台階）：至少 6 塊，其中 2 塊改成要鉤繩（2A 屋簷木樑） */
 {const cand=BLK.filter(b=>!b.temple&&b.x1-b.x0>=300&&b.y1-b.y0>=200&&!inBlk(TOWER.x,TOWER.y,b,0)&&!inBlk(START.x,START.y,b,0)&&!inBlk(OWL.x,OWL.y,b,0)&&b!==CATB.bi&&b!==WATCH.b).sort(()=>r()-.5);
  let made=0,hooks=0;
  for(const b of cand){if(made>=8)break;if(made>=6&&r()<.5)continue;
   const w=Math.min(200,(b.x1-b.x0)*.45),x=sr(b.x0+w/2+30,b.x1-w/2-30),y=b.y1-sr(70,84);if(!canPlace(x,y-50,w,120,false,.6))continue;
   const sp=put(x,y,w,130,'tier103',tierArt(w),{solid:[w/2,14,0,8],mark:false});mark(x,y-55,w+20,140);
   const hook=hooks<2&&made>=1&&r()<.5;const u=addTier(sp,x,y,w,hook);made++;
   if(hook){hooks++;u.beam={x:x-w/2+30,y:y-50};put(u.beam.x,y+2,40,12,'beam103',`<g transform="translate(0,-52)">${beamArt()}</g>`,{mark:false})}
   else{const bx=r()<.5?u.x0+14:u.x1-14,by=y+40;put(bx,by,40,40,'step103',stepArt(),{solid:[16,6]});mark(bx,by,46,40);
    UP.push({kind:'step',tier:u,bx,by,x0:bx-12,x1:bx+12,y0:by-42,y1:by-28})}}}
 /* 每塊屋頂：一件大東西＋（多半）一組人＋一兩件小東西 */
 const blocks=BLK.slice().sort(()=>r()-.5);let gi=0;
 const BIG={hoshi103:[80,70,hoshi,'（曬衣竿上的衣服，在夜風裡輕輕晃）'],tensui103:[44,44,tensui,'（防火用的水桶，一層一層疊成小山）'],yashiro103:[52,36,yashiro,'（屋頂上的小神社，點著一盞小燈）']};
 const SMALL={ladder103:[40,40,ladder],pots103:[56,26,pots],stack103:[44,24,stackD]};
 const tryPut=(b,w,h,fn)=>{for(let t=0;t<40;t++){const x=sr(b.x0+w/2+16,b.x1-w/2-16),y=sr(b.y0+30,b.y1-12);if(!okAt(x,y,Math.min(30,w/2)))continue;if(Math.hypot(x-TOWER.x,y-TOWER.y)<110||Math.hypot(x-START.x,y-START.y)<110||Math.hypot(x-OWL.x,y-OWL.y)<70)continue;if(!canPlace(x,y,w,h,false,.6))continue;fn(x,y);return true}return false};
 for(const b of blocks){
  const kind=pk(['hoshi103','yashiro103','hoshi103']),K=BIG[kind];   /* 12-03o：天水桶只當二樓的台階，屋頂上不再擺裝飾用的天水桶（免得分不清哪個能踩） */
  tryPut(b,K[0],K[1],(x,y)=>put(x,y,K[0],K[1],kind,K[2](),{solid:[K[0]*.32,6],say:K[3]}));
  if((r()<.75||b.x1-b.x0>300)&&gi<GRP.length*2){const g=GRP[gi%GRP.length];if(tryPut(b,g[2],g[3],(x,y)=>put(x,y,g[2],g[3],'grp103',g[0](),{solid:[g[2]*.3,6],say:g[1],fl:r()<.3})))gi++}
  for(let k=0,n=b.x1-b.x0>300?2:1;k<n;k++){const sk=pk(Object.keys(SMALL)),S_=SMALL[sk];tryPut(b,S_[0],S_[1],(x,y)=>put(x,y,S_[0],S_[1],sk,S_[2](),{solid:[S_[0]*.3,5],fl:r()<.5}))}}
 /* 屋頂上的貓（坐著的） */
 for(let n=0,t=0;n<7&&t<300;t++){const b=pk(BLK),x=sr(b.x0+30,b.x1-30),y=sr(b.y0+20,b.y1-10);if(!okAt(x,y,16)||!canPlace(x,y,24,26,false,.6))continue;
  put(x,y,24,26,'cat103',r()<.5?catSit(pk(['#e8e2d4','#c98a4a','#8a8a92'])):catBack(pk(['#3a3a44','#e8e2d4','#c98a4a'])),{fl:r()<.5,say:pk(SAYS.cat)});n++}
 /* 可以翻開的東西（每排都要有，物件和幸運草會藏在底下） */
 const plan=[['tileF',.34],['kagoF',.22],['okeF',.22],['mushiroF',.22]];
 for(let row=0;row<6;row++){const bs=BLK.filter(b=>b.row===row);let n=0;
  for(let t=0;t<500&&n<7;t++){const b=pk(bs),x=sr(b.x0+24,b.x1-24),y=sr(b.y0+24,b.y1-8);let q=r(),kind='tileF';for(const [k,w] of plan){q-=w;if(q<=0){kind=k;break}}if(flipAt(x,y,kind))n++}}
 /* 會動的：屋頂上散步的貓、月亮前的蝙蝠 */
 const mv=o=>C.movers.push({x0:o.x,y0:o.y,a:sr(0,Math.PI*2),t:0,...o});
 for(let n=0;n<3;n++){const b=pk(BLK.filter(b=>b.x1-b.x0>300));const x=(b.x0+b.x1)/2,y=(b.y0+b.y1)/2;mv({kind:'catW103',x,y,w:28,h:20,sp:sr(22,34),turn:.8,ok:(x,y)=>{const bb=blkAt(x,y);return !!bb&&bb===b&&inBlk(x,y,b,20)},art:catWalk(pk(['#e8e2d4','#3a3a44','#c98a4a'])),noTilt:true})}
 for(let n=0;n<5;n++)mv({kind:'bat103',x:sr(1000,2200),y:sr(40,300),w:28,h:12,sp:sr(50,80),turn:.9,sky:true,ok:(x,y)=>x>SC.x0&&x<SC.x1&&y>-60&&y<330,art:batArt(),anim:'flap'})}
function deco(reg,pool,tries,cap){const g=REG[reg],tot=pool.reduce((a,b)=>a+b[1],0);let n=0;
 for(let t=0;t<tries&&n<cap;t++){let q=r()*tot,kind=pool[0][0];for(const [k,w] of pool){q-=w;if(q<=0){kind=k;break}}
  const K=KIND[kind],x=sr(g.x,g.x+g.w),y=sr(g.y,g.y+g.h);if(!okAt(x,y,10))continue;if(!canPlace(x,y,K.w,K.h,false,.6))continue;
  add(x,y,K.w,K.h,kind,K.fn(),{fl:r()<.5,sh:.6});n++}}
function scatter103(){deco('any103',[['moss103',2],['shard103',1.6],['bonsai103',1]],4000,170)}
SCENE_IMPL[N]={ground,structures,scatter:scatter103};

/* ================= 預告圖、過場 ================= */
const moonPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#1a2346"/><circle cx="84" cy="24" r="14" fill="#fbf3c8"/><circle cx="84" cy="24" r="22" fill="#fbf3c8" opacity=".15"/><g stroke="#2b2420" stroke-width="1.4" stroke-linejoin="round"><path d="M0,56 L10,46 H54 L62,56Z M58,62 L66,52 H112 L120,62Z" fill="#3a4058"/><path d="M10,46 H54 M66,52 H112" stroke="${SILV}"/><rect x="0" y="56" width="62" height="28" fill="${WALLC}"/><rect x="58" y="62" width="62" height="22" fill="${WALLC}"/></g><rect x="12" y="62" width="8" height="7" fill="${WINC}"/><rect x="36" y="62" width="8" height="7" fill="${WINC}"/><rect x="80" y="68" width="8" height="7" fill="${WINC}"/><circle cx="34" cy="38" r="4.4" fill="#3f8a7a" stroke="#2b2420" stroke-width="1.2"/><path d="M28,42 l-4,3 M30,43 l-3,4" stroke="#f0c040" stroke-width="2"/></svg>`;
H.moonPreview103=moonPreview;
if(NEXTINFO[N]&&!NEXTINFO[N].pv)NEXTINFO[N].pv=moonPreview;
/* 過場：主角從白天的校舍屋頂跳起 → 天色變暗、滿月變大 → 翻一圈落在城下町的屋頂上 */
H.RIDES.moon103={text:'夜間特訓開始！跳上月夜的屋頂⋯',ms:5200,every:600,tick:k=>H.tone(k%2?660:880,.06,'triangle',.035),svg:()=>{
 const VB='viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"',GS=`stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
 let s=`<style>
@keyframes dk103{0%,18%{opacity:0}55%,100%{opacity:1}}
@keyframes mn103{0%,20%{transform:translate(0,120px) scale(.4);opacity:0}60%{opacity:1}100%{transform:translate(0,0) scale(1.25);opacity:1}}
@keyframes sc103{0%{transform:translate(0,0)}40%{transform:translate(0,260px)}100%{transform:translate(0,700px)}}
@keyframes nr103{0%,45%{transform:translate(0,420px)}100%{transform:translate(0,0)}}
@keyframes hj103{0%{transform:translate(110px,430px)}12%{transform:translate(120px,400px)}55%{transform:translate(200px,150px)}100%{transform:translate(210px,388px)}}
@keyframes hr103{0%,12%{transform:rotate(0)}55%{transform:rotate(200deg)}82%,100%{transform:rotate(360deg)}}
@keyframes tw103{0%,100%{opacity:.3}50%{opacity:1}}
#ride .dk103{animation:dk103 5.2s ease-in-out forwards}#ride .mn103{animation:mn103 5.2s ease-out forwards;transform-origin:280px 140px;transform-box:view-box}
#ride .sc103{animation:sc103 5.2s ease-in forwards}#ride .nr103{animation:nr103 5.2s ease-out forwards}
#ride .hj103{animation:hj103 5.2s ease-in-out forwards}#ride .hr103{animation:hr103 5.2s ease-in-out forwards}#ride .tw103{animation:tw103 1.6s ease-in-out infinite}
</style><svg ${VB}><g ${GS}>`;
 /* 白天的天空 → 夜空 */
 s+=`<rect width="400" height="600" fill="#9ccbee" stroke="none"/><g class="dk103"><rect width="400" height="600" fill="#1a2346" stroke="none"/>`;
 for(let i=0;i<26;i++)s+=`<circle class="tw103" style="animation-delay:-${(i*.37)%1.6}s" cx="${(i*67)%400}" cy="${(i*131)%300}" r="${1+(i%3)*.6}" fill="#fbf6e2" stroke="none"/>`;
 s+=`</g><g class="mn103"><circle cx="280" cy="140" r="110" fill="#fbf3c8" opacity=".12" stroke="none"/><circle cx="280" cy="140" r="70" fill="#fbf3c8" stroke="#e8d8a0"/><g fill="#ece0b0" opacity=".7" stroke="none"><circle cx="258" cy="124" r="10"/><circle cx="300" cy="160" r="8"/></g></g>`;
 /* 白天的校舍屋頂（往下掉出畫面） */
 s+=`<g class="sc103"><path d="M-20,470 L40,420 H300 L360,470Z" fill="#4f5a70"/><path d="M40,420 H300" stroke="#c8d4f0" stroke-width="2"/><rect x="-10" y="470" width="380" height="140" fill="#f4efe2"/>${[30,110,190,270].map(x=>`<rect x="${x}" y="500" width="50" height="40" fill="#e8dcc0"/><path d="M${x+25},500 V540 M${x},520 H${x+50}" stroke="#a8864a" stroke-width="1.4"/>`).join('')}</g>`;
 /* 夜裡的城下町屋頂（從下面升上來） */
 s+=`<g class="nr103"><path d="M-20,470 L20,430 H190 L220,470Z M180,500 L220,455 H420 L440,500Z" fill="#3a4058"/><path d="M20,430 H190 M220,455 H420" stroke="${SILV}" stroke-width="2.4"/><rect x="-20" y="470" width="240" height="140" fill="${WALLC}"/><rect x="180" y="500" width="260" height="110" fill="${WALLC}"/>`+
  [[10,490],[90,490],[220,520],[320,520]].map(([x,y])=>`<rect x="${x}" y="${y}" width="40" height="26" fill="${WINC}"/><path d="M${x+20},${y} V${y+26}" stroke="#a8803a" stroke-width="1.2"/>`).join('')+`</g>`;
 s+=`</g></svg>`;
 /* 主角：跳起來、翻一圈、落地 */
 s+=`<svg ${VB}><g ${GS}><g class="hj103"><g class="hr103" style="transform-origin:center;transform-box:fill-box"><g transform="scale(1.15)">${playerArt('side','j')}</g></g></g></g></svg>`;
 return s}};

/* ================= 入口：第 25 關忍者學校（出發地載入時這個檔案會一起載入） =================
   忍者學校拿到 2 顆星後（測試模式下一直有）：校舍前、升旗台旁出現「夜間特訓」告示（A 夜空紙）。
   點告示 → 變身術老師從校舍門口走過來 → 跳出「要去嗎？」。 */
(function(){
const NSv='http://www.w3.org/2000/svg';
const FROM=25,BD={x:1160,y:1112},DOOR={x:1350,y:1030},STAND={x:1208,y:1118};
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([BD.x,BD.y+4,70,90],[STAND.x,STAND.y+4,36,64]);
const open25=()=>{try{if(H.testOn&&H.testOn())return true;return (+localStorage.getItem('townhunt-stars-L25')||0)>=2}catch(_){return false}};
const boardArt=()=>`<path d="M-28,0 V-62 M28,0 V-62" stroke="#6a4a32" stroke-width="5"/><path d="M-38,-84 L0,-96 L38,-84 L34,-78 H-34Z" fill="#4f5a70"/><rect x="-32" y="-78" width="64" height="48" fill="#a8703f"/>`+
 `<rect x="-22" y="-74" width="44" height="38" fill="#2a3456"/><circle cx="9" cy="-65" r="6.5" fill="#fbf3c8"/><path d="M-22,-42 l7,-7 l7,7 l6,-6 l7,6 l7,-9 l9,9 V-36 H-22Z" fill="#141a2c" stroke-width="1.2"/><circle cx="-7" cy="-54" r="2.4" fill="#3f8a7a" ${NS_}/>`;
const teachArt=()=>act(0,0,-1,{view:'fq',pose:'stand',...teachO,mood:1});
let lit=false,wk=0;
function layer(){let lo=document.getElementById('moon103L');if(!lo){const il=document.getElementById('itemsL');if(!il)return null;lo=document.createElementNS(NSv,'g');lo.id='moon103L';['stroke','stroke-width','stroke-linejoin','stroke-linecap'].forEach(a=>lo.setAttribute(a,il.getAttribute(a)));il.parentNode.insertBefore(lo,il)}return lo}
function draw(){const lo=layer();if(!lo)return;lo.innerHTML=`<g transform="translate(${BD.x},${BD.y})">${boardArt()}</g><g id="moon103T" opacity="0"><g id="moon103Tin">${teachArt()}<g class="qbob">${H.bubble(14,-74,'dots')}</g></g></g>`}
function walkIn(done){const g=document.getElementById('moon103T'),gi=document.getElementById('moon103Tin');if(!g){done&&done();return}g.setAttribute('opacity','1');cancelAnimationFrame(wk);
 const t0=performance.now(),D=lit?1:900;const st=t=>{const k=Math.min(1,(t-t0)/D),q=1-(1-k)*(1-k),x=DOOR.x+(STAND.x-DOOR.x)*q,y=DOOR.y+(STAND.y-DOOR.y)*q;
  g.setAttribute('transform',`translate(${f(x)},${f(y-(k<1?Math.abs(Math.sin(k*Math.PI*5))*3:0))})`);if(k<1)wk=requestAnimationFrame(st);else{lit=true;done&&done()}};wk=requestAnimationFrame(st)}
H.NGHOOKS.push(sc=>{cancelAnimationFrame(wk);lit=false;const lo=document.getElementById('moon103L');if(lo)lo.innerHTML='';if(sc!==FROM||!open25()||!LEVELS[N])return;draw()});
/* ---- 「要去嗎？」對話框 ---- */
const ov=document.createElement('div');ov.className='overlay hide';ov.id='moon103Ov';document.body.appendChild(ov);
let pausedAt=0;const pause=()=>{if(pausedAt)return;pausedAt=performance.now();H.clockHold()},resume=()=>{const g=H.game();if(pausedAt&&g.running)g.t0+=performance.now()-pausedAt;pausedAt=0;H.clockRun(false)};
const been=()=>{try{return JSON.parse(localStorage.getItem('townhunt-been')||'[]').includes(N)||!!localStorage.getItem('townhunt-best-L'+N)}catch(_){return false}};
function ask(){pause();const can=!H.canDiscover||H.canDiscover(N);
 const pv=`<div style="width:120px;margin:0 auto 8px;border:2px solid #2b2420;border-radius:10px;overflow:hidden">${moonPreview()}</div>`;
 if(!can){ov.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center">${pv}<b style="font-size:21px;display:block;margin-bottom:6px">明天再出發吧</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">今天已經發現兩個新地方了，腳有點痠⋯<br>新的冒險明天再出發吧！走過的地方隨時都能回去玩。</p><button class="pbtn" id="m103ok">好</button></div>`;
  ov.classList.remove('hide');ov.querySelector('#m103ok').onclick=()=>{ov.classList.add('hide');resume()};return}
 const again=been();
 ov.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center">${pv}<b style="font-size:21px;display:block;margin-bottom:6px">${again?'今晚也要特訓嗎？':'要參加夜間特訓嗎？'}</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">${again?'老師：月亮又出來囉，屋頂上等你！':'老師：今晚是滿月，城下町的屋頂上有夜間特訓。<br>對了，我的貓頭鷹還沒回來，你也幫我留意一下。'}</p><button class="pbtn" id="m103go">🌙 跳上月夜屋頂</button><div class="row2" style="display:flex;margin-top:10px"><button class="sbtn" id="m103wait">之後再說</button></div></div>`;
 ov.classList.remove('hide');
 ov.querySelector('#m103go').onclick=()=>{ov.classList.add('hide');pausedAt=0;H.goLevel(N,1)};
 ov.querySelector('#m103wait').onclick=()=>{ov.classList.add('hide');resume();H.toast('老師：好，想來的時候，再看看這張告示吧！',2600)}}
const prevTap=H.TAPHOOKS[FROM];
H.TAPHOOKS[FROM]=(x,y)=>{if(H.scene()===FROM&&open25()&&document.getElementById('moon103L')&&document.getElementById('moon103L').innerHTML&&((Math.abs(x-BD.x)<36&&y>BD.y-100&&y<BD.y+10)||(lit&&Math.abs(x-STAND.x)<18&&y>STAND.y-62&&y<STAND.y+8))){
  try{H.tone(660,.08,'triangle',.06);H.tone(784,.1,'triangle',.05,.08)}catch(_){}walkIn(()=>setTimeout(ask,250));return true}
 return prevTap?prevTap(x,y):false};
H.dbg.moon103={BD,ask,open25,walkIn};
})();
})();
