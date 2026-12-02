/* 奇幻小鎮大搜查．室內小關卡：沉船酒館（201）
   2026-11-24 灰色方塊版 → 2026-11-24i 正式的房間＋人物（照 PRD〈2〉選好的：構圖 D 船艙酒館、色調 C 綠松石海光、
   調酒師 C 平頂鴨舌帽、客人 6 位、路人 C 寬邊帽水手、鸚鵡 D、手風琴水手 B）；開場動畫「大浪一震，備料撒滿船艙，鸚鵡嚇得躲進漁網」。
   材料、干擾物、杯子、圖卡、吊籃還是灰色版（下一輪畫）。
   玩法引擎在 room.js（H.ROOM.make）；這裡放資料（材料、干擾物、飲料、客人、台詞）、場景和人物。
   入口（第 5 關西南小島）、過場、小故事、彩蛋還沒做；先用 index.html?test=201，或測試模式的「🧪 玩測試中的關卡」進來。 */
(function(){
const H=window.TH;if(!H||!H.ROOM)return;
const N=201;
const {f,OL,SCENES,SCREG,DENS,TARGET,LEVELS,ART,SCENE_IMPL,HERE,MAPNODES,kid,HATS,shade}=H;
if(!LEVELS[N])return;

/* ================= 場景範圍（直式一個畫面，約手機畫面 2 倍） ================= */
const SC={x0:600,x1:1380,y1:1240,c:[990,620]};
SCENES[N]=SC;SCREG[N]=[];DENS[N]=1;TARGET[N]=0;
H.SKYC[N]='#1d3a3c';H.SKYY[N]=0;H.EDGEM[N]='';H.EDGED[N]='';
if(H.FOGFN)H.FOGFN[N]=({X0,X1,Y1})=>`<path d="M-6000,-4000 H8800 V5800 H-6000Z M${X0},0 V${Y1} H${X1} V0Z" fill="#132a2c" fill-rule="evenodd" stroke="none"/>`;
HERE[N]=HERE[5]||[293,340];
if(!MAPNODES.some(m=>m.n===N)){const m5=MAPNODES.find(m=>m.n===5)||{x:250,y:364};MAPNODES.push({n:N,x:m5.x,y:m5.y,ic:'🍹',name:'沉船酒館'})}

const ING=[
 ['pine201','鳳梨片','鳳梨','鳳','#f2c94c',['pine201d','有孔古金幣','幣','⋯咬起來是真金耶，這杯要收錢嗎？']],
 ['lime201','萊姆','萊姆','萊','#8bc34a',['lime201d','綠色大鈕扣','扣','這片萊姆怎麼有四個洞？']],
 ['mint201','薄荷葉','薄荷','薄','#4caf7a',['mint201d','兩片橡樹葉','橡','這薄荷⋯有森林的味道。']],
 ['sugar201','方糖','方糖','糖','#f4f1ea',['sugar201d','白色骰子','骰','這顆方糖⋯會擲出幾點？']],
 ['cher201','紅櫻桃','櫻桃','櫻','#d64545',['cher201d','紅寶石耳環','環','這是櫻桃嗎？⋯掛起來好像也不錯。']],
 ['cinn201','肉桂棒','肉桂','桂','#a0643c',['cinn201d','一根樹枝','枝','這肉桂也太硬了吧！']],
 ['honey201','蜂蜜罐','蜂蜜','蜜','#e0a030',['honey201d','燈油陶罐','油','咳⋯咳⋯這是什麼味道！']],
 ['coco201','半顆椰子','椰子','椰','#b08a64',['coco201d','木碗','碗','杯子裡⋯有一艘小船？']],
 ['oran201','柳橙片','柳橙','橙','#f08c30',['oran201d','車輪造型餅乾','餅','柳橙怎麼泡成軟軟的餅乾了？']],
 ['straw201','草莓','草莓','莓','#e05060',['straw201d','紅色心形寶石','心','這杯⋯好浪漫。']],
 ['blue201','藍莓','藍莓','藍','#5a6ac0',['blue201d','三顆紫葡萄','萄','藍莓怎麼變成葡萄味？']],
 ['umb201','小紙傘','紙傘','傘','#e46060',['umb201d','紅色三角小旗','旗','這是要我升旗嗎？']],
 ['salt201','海鹽罐','海鹽','鹽','#d8e4ea',['salt201d','玻璃罐白鈕扣','罐','這鹽怎麼咬不碎？']],
 ['van201','香草莢','香草','香','#6a4a3a',['van201d','兩根細樹枝','柴','這香草⋯是柴火吧？']],
 /* 2026-11-24o 使用者：冰塊也要自己找，每杯要幾顆照配方（共用材料 C.shared） */
 ['ice201','冰塊','冰塊','冰','#cfeaf4',['ice201d','透明水晶','晶','這冰塊⋯怎麼咬都咬不碎？還不會融化？']]];
/* ================= 材料、干擾物的正式圖（2026-11-24j，照 bar3a／bar3c 選定的造型；畫在 ±18 內，最長邊約 34） ================= */
const ring=(R,r)=>`M${-R},0 a${R},${R} 0 1,0 ${2*R},0 a${R},${R} 0 1,0 ${-2*R},0Z M${-r},0 a${r},${r} 0 1,1 ${2*r},0 a${r},${r} 0 1,1 ${-2*r},0Z`;
const spokes=(n,r0,r1,c,w=1.2)=>Array.from({length:n},(_,i)=>{const a=i*Math.PI*2/n;return `M${f(Math.cos(a)*r0)},${f(Math.sin(a)*r0)} L${f(Math.cos(a)*r1)},${f(Math.sin(a)*r1)}`}).join(' ');
const leaf=(rot,c,vein)=>`<g transform="rotate(${rot})"><path d="M0,15 Q-11,4 -7,-10 Q-2,-17 0,-18 Q2,-17 7,-10 Q11,4 0,15Z" fill="${c}"/><path d="M0,14 V-15 M0,2 L-5,-3 M0,-4 L5,-9 M0,7 L4,3" stroke="${vein}" stroke-width="1.1" fill="none"/></g>`;
const oak=(rot,c,vein)=>`<g transform="rotate(${rot})"><path d="M0,16 C-3,12 -9,13 -7,8 C-12,7 -12,2 -7,1 C-12,-2 -10,-7 -5,-5 C-8,-10 -5,-14 -1,-11 L0,-17 L1,-11 C5,-14 8,-10 5,-5 C10,-7 12,-2 7,1 C12,2 12,7 7,8 C9,13 3,12 0,16Z" fill="${c}"/><path d="M0,15 V-14 M0,4 L-5,1 M0,-2 L5,-5" stroke="${vein}" stroke-width="1.1" fill="none"/></g>`;
const cube=(top,l,r)=>`<path d="M0,-14 L13,-7.5 L0,-1 L-13,-7.5Z" fill="${top}"/><path d="M-13,-7.5 L0,-1 L0,15 L-13,8.5Z" fill="${l}"/><path d="M13,-7.5 L0,-1 L0,15 L13,8.5Z" fill="${r}"/>`;
const pot=(body,rim,drip)=>`<path d="M-11,-5 Q-16,9 -8,15 H8 Q16,9 11,-5Z" fill="${body}"/><path d="M-12,-6 Q0,-10 12,-6 Q13,-3 11,-2 Q0,-5 -11,-2 Q-13,-3 -12,-6Z" fill="${rim}"/>${drip}<path d="M-10,6 Q0,9 10,6" stroke="${shade(body,-.25)}" stroke-width="1.2" fill="none"/>`;
const halfShell=(shell,face,inner,hair)=>`<path d="M-16,-1 Q-15,16 0,16 Q15,16 16,-1Z" fill="${shell}"/>${hair}<ellipse cy="-1" rx="16" ry="6.5" fill="${face}"/><ellipse cy="0" rx="10.5" ry="3.8" fill="${inner}" stroke-width="1"/>`;
const jar=(inside)=>`<rect x="-10" y="-8" width="20" height="23" rx="5" fill="#d8eef2" opacity=".9"/>${inside}<rect x="-10" y="-8" width="20" height="23" rx="5" fill="none"/><path d="M-6,-4 V9" stroke="#fff" stroke-width="2" opacity=".8" fill="none"/><rect x="-11.5" y="-15" width="23" height="8" rx="2" fill="#a8763e"/><path d="M-11.5,-11 H11.5" stroke="#7a5430" stroke-width="1" fill="none"/>`;
const pods=(c,band,knots)=>`<path d="M-15,13 Q-6,0 12,-16 L14,-14 Q-3,2 -12,15Z" fill="${c}"/><path d="M-10,16 Q-1,2 16,-11 L17,-8 Q1,5 -7,17Z" fill="${shade(c,.08)}"/>${knots}<path d="M-4,-3 L3,5 M-2,-5 L5,3" stroke="${band}" stroke-width="2.4" fill="none"/>`;
const ITEMART={
 pine201:`<path d="${ring(15,5)}" fill="#e8b830" fill-rule="evenodd"/><path d="${ring(12.5,5)}" fill="#f8da62" fill-rule="evenodd" stroke-width="1"/><path d="${spokes(12,6.5,11.5)}" stroke="#e0b030" fill="none" stroke-width="1.2"/>`,
 pine201d:`<path d="M-14.5,0 a14.5,14.5 0 1,0 29,0 a14.5,14.5 0 1,0 -29,0Z M-4,-4 H4 V4 H-4Z" fill="#e2b340" fill-rule="evenodd"/><circle r="11" fill="none" stroke="#b8862a" stroke-width="1.2"/><path d="M-1,-8 h2 M7,-1 v2 M-1,8 h2 M-8,-1 v2" stroke="#8a6420" stroke-width="2" fill="none"/>`,
 lime201:`<circle r="15" fill="#5a9a3a"/><circle r="12.5" fill="#d2ea9a" stroke-width="1"/><path d="${spokes(8,2,12)}" stroke="#a8cc6a" stroke-width="1.6" fill="none"/><circle r="2" fill="#eef8d0" stroke="none"/>`,
 lime201d:`<circle r="14.5" fill="#5f9e3f"/><circle r="10.5" fill="#79b356" stroke-width="1.2"/><circle cx="-3.2" cy="-3.2" r="1.8" fill="#2f5a24" stroke="none"/><circle cx="3.2" cy="-3.2" r="1.8" fill="#2f5a24" stroke="none"/><circle cx="-3.2" cy="3.2" r="1.8" fill="#2f5a24" stroke="none"/><circle cx="3.2" cy="3.2" r="1.8" fill="#2f5a24" stroke="none"/>`,
 mint201:`${leaf(-28,'#4caf6a','#2f7a46')}${leaf(26,'#5cc07a','#2f7a46')}<circle cy="13" r="2" fill="#3a8a52" stroke-width="1"/>`,
 mint201d:`${oak(-28,'#5a8a3a','#3a5a24')}${oak(26,'#6a9a44','#3a5a24')}<circle cy="13" r="2" fill="#5a6a2a" stroke-width="1"/>`,
 sugar201:`${cube('#fffdf6','#ece6d8','#dcd5c4')}<circle cx="-3" cy="-8" r=".9" fill="#fff" stroke="none"/><circle cx="5" cy="4" r=".8" fill="#fff" stroke="none"/><circle cx="-6" cy="5" r=".8" fill="#fff" stroke="none"/>`,
 sugar201d:`${cube('#fbfaf4','#e9e6dc','#d8d4c8')}<g fill="#2b2420" stroke="none"><ellipse cx="0" cy="-7.5" rx="2.2" ry="1.3"/><circle cx="-9" cy="0" r="1.3"/><circle cx="-4" cy="8" r="1.3"/><circle cx="4" cy="1" r="1.3"/><circle cx="7" cy="4.5" r="1.3"/><circle cx="10" cy="8" r="1.3"/></g>`,
 cher201:`<path d="M-7,6 Q-5,-6 1,-15 M7,4 Q5,-6 1,-15" stroke="#5a7a2a" stroke-width="1.8" fill="none"/><path d="M1,-15 Q8,-19 12,-13 Q6,-11 1,-15Z" fill="#5cae4a" stroke-width="1.2"/><circle cx="-7" cy="9" r="7.5" fill="#d2303a"/><circle cx="7" cy="7" r="7.5" fill="#c4283a"/><circle cx="-9.5" cy="6.5" r="2" fill="#ffb0b0" stroke="none"/><circle cx="4.5" cy="4.5" r="2" fill="#ffb0b0" stroke="none"/>`,
 cher201d:`<path d="M-7,-2 V-10 Q-7,-15 -3,-14 M7,-4 V-12 Q7,-17 11,-16" stroke="#d8a840" stroke-width="1.8" fill="none"/><circle cx="-7" cy="-2" r="2" fill="#e0b44a" stroke-width="1"/><circle cx="7" cy="-4" r="2" fill="#e0b44a" stroke-width="1"/><path d="M-7,0 L-1,7 L-7,16 L-13,7Z" fill="#c8203a"/><path d="M7,-2 L13,5 L7,14 L1,5Z" fill="#b8183a"/><path d="M-7,0 V16 M-13,7 H-1 M7,-2 V14 M1,5 H13" stroke="#ff8a9a" stroke-width=".9" fill="none"/>`,
 cinn201:`<g transform="rotate(-38)"><rect x="-17" y="-4.5" width="34" height="9" rx="2.5" fill="#a0643c"/><path d="M-12,-4.5 V4.5 M-2,-4.5 V4.5 M8,-4.5 V4.5" stroke="#7a4a2a" stroke-width="1" fill="none"/><ellipse cx="17" cy="0" rx="2.4" ry="4.5" fill="#c08050"/><path d="M17,-2.5 Q15.5,0 17,2 Q18.4,0 17,-1" stroke="#7a4a2a" stroke-width="1" fill="none"/></g>`,
 cinn201d:`<g transform="rotate(-38)"><path d="M-18,1 Q-8,-3.5 3,-1.5 Q11,-2.5 18,-0.5 L18,2.5 Q10,1.5 3,2.5 Q-8,3 -18,4Z" fill="#8a6a44"/><path d="M3,-1.5 L9,-8 L10.5,-6.5 L5,-0.5" fill="#8a6a44" stroke-width="1.4"/><circle cx="-6" cy="0" r="1.4" fill="#5a4024" stroke="none"/><circle cx="12" cy="1" r="1.1" fill="#5a4024" stroke="none"/></g>`,
 honey201:`<path d="M2,-6 L9,-19" stroke="#a8763e" stroke-width="2.4"/><g transform="translate(10,-20) rotate(-30)"><ellipse rx="4.2" ry="3.2" fill="#d8a050"/><path d="M-2,-3 V3 M1,-3 V3" stroke="#8a5a2a" stroke-width="1" fill="none"/></g>${pot('#c8763a','#d88a4a',`<path d="M-9,-4 Q-9,4 -7,4 Q-5,4 -6,-3 M5,-4 Q5,2 7,2 Q8.6,2 8,-3" fill="#f2b630" stroke-width="1.1"/>`)}`,
 honey201d:`<path d="M1,-7 Q3,-13 0,-17 Q-2,-19 1,-21" stroke="#4a4038" stroke-width="2" fill="none"/>${pot('#c8763a','#d88a4a',`<path d="M-9,-4 Q-9,6 -7,6 Q-5,6 -6,-3" fill="#3a3430" stroke-width="1.1"/>`)}<path d="M11,-4 L17,-8 L17,-5 L12,-1" fill="#c8763a" stroke-width="1.3"/>`,
 coco201:halfShell('#7a5032','#fbf8ee','#f0ead8',`<path d="M-12,4 l-3,3 M-7,9 l-2,4 M0,11 v4 M7,9 l2,4 M12,4 l3,3" stroke="#4a2e18" stroke-width="1.2" fill="none"/>`),
 coco201d:halfShell('#a8743e','#d8a868','#c89458',`<path d="M-12,6 Q0,10 12,6 M-9,11 Q0,14 9,11" stroke="#8a5a2a" stroke-width="1" fill="none"/>`),
 oran201:`<circle r="15" fill="#e87a20"/><circle r="12.5" fill="#ffc068" stroke-width="1"/><path d="${spokes(9,2,12)}" stroke="#f09a40" stroke-width="1.6" fill="none"/><circle r="2" fill="#fff0c8" stroke="none"/>`,
 oran201d:`<circle r="14.5" fill="#d89040"/><circle r="11" fill="none" stroke="#a8642a" stroke-width="2.2"/><path d="${spokes(6,3,11)}" stroke="#a8642a" stroke-width="2.4" fill="none"/><circle r="3.4" fill="#a8642a" stroke-width="1"/><circle cx="-6" cy="-9" r=".9" fill="#7a4a20" stroke="none"/><circle cx="9" cy="5" r=".9" fill="#7a4a20" stroke="none"/>`,
 straw201:`<path d="M0,16 Q-15,6 -13,-5 Q-11,-11 0,-10 Q11,-11 13,-5 Q15,6 0,16Z" fill="#e0384a"/><path d="M-9,-9 L-4,-14 L0,-11 L4,-15 L9,-9 L4,-8 L0,-6 L-4,-8Z" fill="#4caf4a" stroke-width="1.3"/><path d="M0,-11 V-17" stroke="#3a8a3a" stroke-width="1.8"/>${[[-6,-2],[0,0],[6,-2],[-4,6],[4,6],[0,11],[-8,3],[8,3]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx=".8" ry="1.3" fill="#fff0a0" stroke="none"/>`).join('')}`,
 straw201d:`<path d="M0,15 L-14,-1 Q-16,-11 -8,-13 Q-3,-14 0,-8 Q3,-14 8,-13 Q16,-11 14,-1Z" fill="#d42040"/><path d="M0,15 L-6,-3 L0,-8 L6,-3Z M-14,-1 L-6,-3 M14,-1 L6,-3 M-8,-13 L-6,-3 M8,-13 L6,-3" stroke="#ff8090" stroke-width="1" fill="none"/><path d="M-9,-9 L-6,-11" stroke="#fff" stroke-width="1.6"/>`,
 blue201:[[-7,4],[7,4],[0,-8]].map(([x,y])=>`<g transform="translate(${x},${y})"><circle r="8" fill="#4a5ab8"/><circle cx="-2.5" cy="-2.5" r="2" fill="#8a9ae0" stroke="none"/><path d="M-2.2,-6.4 L0,-4.4 L2.2,-6.4" stroke="#2a2a6a" stroke-width="1.1" fill="none"/></g>`).join(''),
 blue201d:`<path d="M0,-12 Q2,-17 6,-18" stroke="#6a5a2a" stroke-width="1.8" fill="none"/>`+[[-7,4],[7,4],[0,-6]].map(([x,y])=>`<g transform="translate(${x},${y})"><ellipse rx="7.6" ry="8.4" fill="#7a3a8a"/><ellipse cx="-2.5" cy="-3" rx="1.6" ry="2.2" fill="#b07ac0" stroke="none"/></g>`).join(''),
 umb201:`<path d="M-9,16 L6,-6" stroke="#c8a060" stroke-width="2.2"/><path d="M-12,-7 Q-6,-21 10,-17 Q18,-12 17,1 Q10,-4 7,-1 Q4,-7 -2,-6 Q-6,-10 -12,-7Z" fill="#e04848"/><path d="M6,-6 L-12,-7 M6,-6 L-2,-6 M6,-6 L7,-1 M6,-6 L17,1 M6,-6 Q1,-14 -3,-17 M6,-6 Q11,-12 13,-15" stroke="#a82a2a" stroke-width="1" fill="none"/><circle cx="6" cy="-6" r="1.6" fill="#f4e0a0" stroke-width="1"/>`,
 umb201d:`<path d="M-8,17 L-8,-17" stroke="#c8a060" stroke-width="2.2"/><circle cx="-8" cy="-17" r="2" fill="#e0b44a" stroke-width="1"/><path d="M-7,-14 L16,-6 L-7,2Z" fill="#d83a3a"/><path d="M-3,-10 L8,-6 L-3,-2" stroke="#ff9a8a" stroke-width="1" fill="none"/>`,
 salt201:jar(`<path d="M-9,4 Q-6,1 -2,3 Q2,1 6,3 Q9,2 9,4 V13 Q9,14 7,14 H-7 Q-9,14 -9,13Z" fill="#fbfbf8" stroke="none"/>${[[-6,6],[-1,8],[4,6],[-4,11],[2,11],[6,10]].map(([x,y])=>`<path d="M${x},${y} l1.4,-1.4 l1.4,1.4 l-1.4,1.4Z" fill="#e8eef0" stroke="#b8c8cc" stroke-width=".6"/>`).join('')}`),
 salt201d:jar([[-5,10],[3,11],[-1,4],[5,4],[-6,-1]].map(([x,y])=>`<g transform="translate(${x},${y})"><circle r="3.6" fill="#fbfbf6" stroke-width="1"/><circle cx="-.9" cy="0" r=".6" fill="#2b2420" stroke="none"/><circle cx=".9" cy="0" r=".6" fill="#2b2420" stroke="none"/></g>`).join('')),
 van201:pods('#4a2c1e','#d8c8a0',`<path d="M-8,8 Q-2,2 2,-2 M-3,12 Q4,5 9,1" stroke="#2a1810" stroke-width=".9" fill="none"/>`),
 ice201:`<path d="M-11,-6 L1,-13 L13,-6 L13,8 L1,15 L-11,8Z" fill="#dff4fb"/><path d="M-11,-6 L1,0 L13,-6 M1,0 V15" fill="none" stroke="#8ac4d8" stroke-width="1.4"/><path d="M-7,-5 L-1,-8" stroke="#fff" stroke-width="2.4"/><path d="M5,4 L9,2 M4,8 L8,6" stroke="#fff" stroke-width="1.6" opacity=".9"/>`,
 ice201d:`<path d="M0,-15 L9,-8 L9,8 L0,15 L-9,8 L-9,-8Z" fill="#e8f2f6"/><path d="M0,-15 V15 M-9,-8 L0,-2 L9,-8 M-9,8 L0,2 L9,8" fill="none" stroke="#a8c0cc" stroke-width="1.2"/><path d="M-5,-8 L-2,-10" stroke="#fff" stroke-width="2.2"/>`,
 van201d:pods('#8a6a44','#d8c8a0',`<circle cx="-7" cy="6" r="1.3" fill="#5a4024" stroke="none"/><circle cx="8" cy="-7" r="1.3" fill="#5a4024" stroke="none"/><circle cx="3" cy="6" r="1.2" fill="#5a4024" stroke="none"/>`)};
/* 干擾物的顏色（搖雪克杯時混色用；11-25c） */
const DCOL={pine201d:'#d8a838',lime201d:'#5f9e3f',mint201d:'#5a7a34',sugar201d:'#b8b4a8',cher201d:'#b8183a',cinn201d:'#7a5e3e',honey201d:'#3a3430',coco201d:'#a8743e',oran201d:'#c88038',straw201d:'#c81838',blue201d:'#7a3a8a',umb201d:'#d83a3a',salt201d:'#d8d8d0',van201d:'#8a6a44',ice201d:'#c8d8de'};
const ings=ING.map(([id,name,short,ch,col,[did,dname,dch,line]])=>{ART[id]=ITEMART[id];ART[did]=ITEMART[did];return {id,name,short,col,decoy:{id:did,name:dname,short:dname,line,col:DCOL[did]}}});
LEVELS[N].types=ings.map(({id,name,short})=>({id,name,short}));

/* ================= 杯子（C 海盜風：木杯、錫杯、椰殼杯、貝殼杯輪流）；col＝飲料顏色 ================= */
const CUPS={
 wood:col=>`<path d="M-9,-10 H9 L8,10 Q0,12 -8,10Z" fill="#a8763e"/><ellipse cy="-10" rx="9" ry="2.6" fill="${col}"/><path d="M-8.6,-4 Q0,-2 8.6,-4 M-8.2,5 Q0,7 8.2,5" stroke="#4a4a4a" stroke-width="2" fill="none"/><path d="M9,-6 Q15,-6 15,0 Q15,6 8.5,6" fill="none" stroke-width="2.6"/>`,
 tin:col=>`<path d="M-8,-10 H8 L7,10 H-7Z" fill="#b8c0c4"/><ellipse cy="-10" rx="8" ry="2.4" fill="${col}"/><path d="M-6,-6 V8" stroke="#fff" stroke-width="1.6" opacity=".7"/><circle cx="-4" cy="5" r=".9" fill="#6a7276" stroke="none"/><circle cx="4" cy="5" r=".9" fill="#6a7276" stroke="none"/><path d="M8,-6 H13 V4 H7.5" fill="none" stroke-width="2.4"/>`,
 coco:col=>`<path d="M-11,-6 Q-11,10 0,10 Q11,10 11,-6Z" fill="#7a5032"/><ellipse cy="-6" rx="11" ry="3.4" fill="${col}"/><path d="M-6,1 l-2,3 M0,4 v3 M6,1 l2,3" stroke="#4a2e18" stroke-width="1" fill="none"/><path d="M3,-7 L9,-19" stroke="#e8e0d0" stroke-width="2.4"/><path d="M-9,-8 l-3,-3 l4,-1 l1,-4 l3,3 l3,-2 l-1,4 l3,2 l-4,1Z" fill="#f08aa0" stroke-width="1"/>`,
 shell:col=>`<path d="M-12,-6 Q-11,4 0,6 Q11,4 12,-6Z" fill="#f4d8c0"/><path d="M-8,-5 Q-6,2 0,5 M0,-6 V5 M8,-5 Q6,2 0,5" stroke="#d8a890" stroke-width="1.1" fill="none"/><ellipse cy="-6" rx="12" ry="3.4" fill="${col}"/><path d="M-2,6 V11 M-6,12 H6" stroke-width="2.4" fill="none"/>`};
const CUPOF={punch201:'coco',berry201:'shell',vanil201:'wood',mintfizz201:'tin',honeyfire201:'wood',sunset201:'coco',cocosalt201:'shell',breeze201:'tin'};

/* ================= 飲料池（PRD〈5-2〉、名稱〈13-3〉） ================= */
const drinks=[
 {id:'punch201',n:[2,3,2],name:'南方海浪的潘趣',ings:['pine201','lime201','ice201'],col:'#f5d36a'},
 {id:'berry201',n:[3,2,3],name:'人魚歌聲莓果飲',ings:['straw201','blue201','ice201'],col:'#c45a8a'},
 {id:'vanil201',n:[2,3],name:'老船長的燈塔暖飲',ings:['van201','cinn201'],col:'#c99a6a'},
 {id:'mintfizz201',n:[3,1,2,3],name:'月光下的薄荷氣泡',ings:['mint201','sugar201','cher201','ice201'],col:'#9ad8c0'},
 {id:'honeyfire201',n:[2,1,2],name:'船艙裡的蜂蜜爐火',ings:['cinn201','honey201','coco201'],col:'#e0a040'},
 {id:'sunset201',n:[3,1,2,2],name:'落在海面的夕陽',ings:['oran201','umb201','sugar201','ice201'],col:'#f08c50'},
 {id:'cocosalt201',n:[1,2,3,2],name:'白浪椰奶',ings:['coco201','salt201','van201','ice201'],col:'#f4efe4'},
 {id:'breeze201',n:[2,2,1,3],name:'港口吹來的晚風',ings:['lime201','mint201','salt201','ice201'],col:'#8ac8c8'}];

/* ================= 客人池（PRD〈13-4〉） ================= */
const guests=[
 {id:'sailor201',name:'年輕水手',ch:'水',col:'#7ea6d8',tone:'B',order:'第一次出海好緊張⋯可以給我一杯甜甜的嗎？',happy:'哇～好好喝！緊張都不見了！'},
 {id:'merm201',name:'小美人魚',ch:'魚',col:'#7cc8b8',tone:'B',order:'我游了好遠才來的，想喝一杯特別的～',happy:'好好喝！我要把這個味道唱成歌～'},
 {id:'capt201',name:'老船長',ch:'船',col:'#4a5a8a',tone:'A',order:'給我來一杯！要夠勁的！',happy:'哈！夠勁！這杯敬大海！'},
 {id:'lady201',name:'女海盜船長',ch:'女',col:'#b04a4a',tone:'A',order:'船上的人都在等我，動作快點！',happy:'不錯！下次搶到寶藏，我請全船喝這杯！'},
 {id:'helm201',name:'大鬍子舵手',ch:'舵',col:'#a8703a',tone:'A',order:'掌了一整天的舵，口渴死啦！',happy:'呼——活過來了！鬍子都笑翹起來啦！'},
 {id:'cook201',name:'小廚師',ch:'廚',col:'#e8e0d0',tone:'B',order:'我背著大鍋子走了好久，想喝點好喝的⋯',happy:'好好喝！我要偷偷學起來回去煮～'}];


/* ================= 位置 ================= */
const TENDER={x:830,y:307},BAR={x:1150,y:452},BASKET={x:1300,y:444},ROPEY=172,CRATE={x:1010,y:282},NET={x:668,y:118};
const SEATS=[{x:712,y:652,fl:false},{x:1268,y:652,fl:true},{x:922,y:1046,fl:false}];
const TABLES=[[786,630],[1194,630],[996,1022]];
const AW={x:820,y:846},MT={x:1165,y:846},SL={x:730,y:1085};
const S13=1.3;   /* 人物放大（房間比主線小，人畫大一點） */

/* ================= 顏色（色調 C 綠松石海光） ================= */
const WALL='#2f7f7a',WALL2='#256a66',WALLD='#1c5450',RIB='#6e4428',RIBL='#8a5a36',DECK='#9a6a40',DECK2='#8c5f38',BRASS='#d6a84a',SEA='#163f52',GLOW='#9ff0c8';

/* ================= 地面層：船艙酒館（整間是倒扣的船身，吧台在船頭） ================= */
const lab=0;
function lantern(x,y,k){/* 綠色魔法燈籠（掛鉤＋鍊子＋燈籠），燈光用 radialGradient 圓 */
 return `<g class="lt201" style="transform-origin:${x}px ${y-34}px;animation-delay:-${k*.7}s"><path d="M${x},${y-34} V${y-14}" stroke="#3a2a1c" stroke-width="2"/>
 <circle cx="${x}" cy="${y}" r="46" fill="url(#lg201)" stroke="none"/>
 <path d="M${x-8},${y-14} L${x+8},${y-14} L${x+10},${y-10} L${x-10},${y-10}Z" fill="#3a2a1c"/>
 <path d="M${x-9},${y-10} Q${x-12},${y+2} ${x-8},${y+10} L${x+8},${y+10} Q${x+12},${y+2} ${x+9},${y-10}Z" fill="#c8ffe4" stroke-width="2"/>
 <path d="M${x},${y-10} V${y+10} M${x-9},${y} H${x+9}" stroke="#3a2a1c" stroke-width="1.4" fill="none"/><circle cx="${x}" cy="${y+1}" r="3.6" fill="#ffffff" stroke="none" class="fl201"/>
 <path d="M${x-8},${y+10} H${x+8} L${x+5},${y+14} H${x-5}Z" fill="#3a2a1c"/></g>`}
function barrel(x,y,w=46,h=52,c='#9a6a3c'){/* 立著的木桶（x,y＝底部中心） */
 return `<g><path d="M${x-w/2},${y-h+6} Q${x-w/2-4},${y-h/2} ${x-w/2},${y-6} Q${x},${y+4} ${x+w/2},${y-6} Q${x+w/2+4},${y-h/2} ${x+w/2},${y-h+6}Z" fill="${c}"/>
 <path d="M${x-w/2-1.5},${y-h*.72} Q${x},${y-h*.72+8} ${x+w/2+1.5},${y-h*.72} M${x-w/2-1.5},${y-h*.3} Q${x},${y-h*.3+8} ${x+w/2+1.5},${y-h*.3}" stroke="#4a4a4a" stroke-width="3.2" fill="none"/>
 <ellipse cx="${x}" cy="${y-h+6}" rx="${w/2}" ry="${w*.2}" fill="${shade(c,.12)}"/><path d="M${x-w*.22},${y-h+4} V${y-h+9} M${x+w*.08},${y-h+2} V${y-h+9}" stroke="${shade(c,-.2)}" stroke-width="1.4" fill="none"/></g>`}
function table(x,y){/* 木桶當桌腳的圓桌（x,y＝桌面中心） */
 return `<g><ellipse cx="${x}" cy="${y+40}" rx="40" ry="9" fill="#000" opacity=".16" stroke="none"/>${barrel(x,y+40,36,40,'#8a5a32')}
 <ellipse cx="${x}" cy="${y+4}" rx="48" ry="20" fill="#5e3a20"/><ellipse cx="${x}" cy="${y}" rx="48" ry="20" fill="${RIBL}"/>
 <path d="M${x-30},${y-15} Q${x-34},${y} ${x-30},${y+15} M${x-8},${y-20} V${y+20} M${x+16},${y-19} Q${x+19},${y} ${x+16},${y+19}" stroke="${shade(RIBL,-.18)}" stroke-width="1.4" fill="none"/></g>`}
function stool(x,y){return `<g><ellipse cx="${x}" cy="${y+2}" rx="15" ry="4" fill="#000" opacity=".15" stroke="none"/>${barrel(x,y,24,22,'#9a6a3c')}</g>`}
function ground(){let s=`<defs><radialGradient id="lg201"><stop offset="0" stop-color="${GLOW}" stop-opacity=".55"/><stop offset=".5" stop-color="${GLOW}" stop-opacity=".18"/><stop offset="1" stop-color="${GLOW}" stop-opacity="0"/></radialGradient>
 <radialGradient id="lgf201"><stop offset="0" stop-color="${GLOW}" stop-opacity=".22"/><stop offset="1" stop-color="${GLOW}" stop-opacity="0"/></radialGradient>
 <linearGradient id="sea201" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6a7a"/><stop offset=".55" stop-color="${SEA}"/><stop offset="1" stop-color="#0e2a38"/></linearGradient>
 <clipPath id="ph201a"><circle cx="735" cy="104" r="36"/></clipPath><clipPath id="ph201b"><circle cx="1245" cy="104" r="36"/></clipPath></defs>
 <style>.lt201{animation:lt201 4.2s ease-in-out infinite}@keyframes lt201{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
 body.q201 .lt201{animation:lt201q .5s ease-in-out 4}@keyframes lt201q{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}
 .fl201{animation:fl201 1.6s ease-in-out infinite}@keyframes fl201{50%{opacity:.55}}
 .wv201{animation:wv201 5s ease-in-out infinite}@keyframes wv201{50%{transform:translateX(-8px)}}</style>`;
 /* 地板：甲板木條（往船頭收窄的透視） */
 s+=`<rect x="600" y="0" width="780" height="1240" fill="${DECK}" stroke="none"/>`;
 const VX=990,VY=-520,Y0=250,Y1=1240,px=(xb,y)=>VX+(xb-VX)*(y-VY)/(Y1-VY);
 for(let i=-10;i<10;i++){const a=990+i*46,b=a+46;s+=`<path d="M${f(px(a,Y0))},${Y0} L${f(px(b,Y0))},${Y0} L${b},${Y1} L${a},${Y1}Z" fill="${i%2?DECK:DECK2}" stroke="${shade(DECK,-.28)}" stroke-width="1.3"/>`;
  for(let y=Y0+60+(i&1)*70;y<Y1;y+=140)s+=`<path d="M${f(px(a,y))},${y} L${f(px(b,y))},${y}" stroke="${shade(DECK,-.28)}" stroke-width="1.3" fill="none"/>`}
 /* 燈光灑在地板上 */
 [[650,470],[1330,470],[650,820],[1330,820],[990,340]].forEach(([x,y])=>s+=`<ellipse cx="${x}" cy="${y+40}" rx="150" ry="80" fill="url(#lgf201)" stroke="none"/>`);
 /* 兩側船身（綠松石色木板牆＋肋骨） */
 for(const sd of [-1,1]){const X=sd<0?600:1380,w=sd*-44;
  s+=`<path d="M${X},0 L${X+w*1.5},0 L${X+w},260 L${X+w},1240 L${X},1240Z" fill="${WALL2}"/>`;
  for(let y=300;y<1240;y+=46)s+=`<path d="M${X},${y} L${X+w},${y-6}" stroke="${WALLD}" stroke-width="1.4" fill="none"/>`;
  for(let y=380;y<1240;y+=210)s+=`<path d="M${X},${y} L${X+w},${y-8} L${X+w},${y+6} L${X},${y+16}Z" fill="${RIB}"/>`}
 /* 船頭的牆（倒扣船身：一層層的弧形肋骨收到上方） */
 s+=`<path d="M600,0 H1380 V262 Q990,232 600,262Z" fill="${WALL}"/>`;
 for(let y=26;y<250;y+=26)s+=`<path d="M${y<120?650:610},${y} Q990,${y-14} ${y<120?1330:1370},${y}" stroke="${WALLD}" stroke-width="1.3" fill="none" opacity=".7"/>`;
 [[600,1380,-150,16],[640,1340,-60,12],[690,1290,30,9]].forEach(([a,b,top,w])=>s+=`<path d="M${a},262 Q${a+20},${top+80} 990,${top} Q${b-20},${top+80} ${b},262" fill="none" stroke="${OL}" stroke-width="${w+4}"/><path d="M${a},262 Q${a+20},${top+80} 990,${top} Q${b-20},${top+80} ${b},262" fill="none" stroke="${RIB}" stroke-width="${w}"/><path d="M${a+3},258 Q${a+22},${top+82} 990,${top-3}" fill="none" stroke="${RIBL}" stroke-width="2.4"/>`);
 /* 舷窗：深藍綠的夜海＋月亮（左）＋遠方的燈（右） */
 [[735,'a'],[1245,'b']].forEach(([x,k],i)=>{s+=`<circle cx="${x}" cy="104" r="42" fill="${BRASS}" stroke-width="2.4"/><g clip-path="url(#ph201${k})"><rect x="${x-40}" y="62" width="80" height="84" fill="url(#sea201)" stroke="none"/>
  ${i?`<circle cx="${x+14}" cy="92" r="2.4" fill="#ffe9a8" stroke="none"/><circle cx="${x-10}" cy="96" r="1.6" fill="#ffe9a8" stroke="none"/>`:`<circle cx="${x+12}" cy="84" r="9" fill="#fff6d8" stroke="none"/><circle cx="${x+16}" cy="81" r="8" fill="#2a6a7a" stroke="none"/>`}
  <g class="wv201"><path d="M${x-50},110 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 V150 H${x-50}Z" fill="#1d5468" stroke="#9ad8d8" stroke-width="1.4"/><path d="M${x-50},124 q10,-5 20,0 t20,0 t20,0 t20,0 t20,0" fill="none" stroke="#6ab8c0" stroke-width="1.2"/></g></g>
  <circle cx="${x}" cy="104" r="36" fill="none" stroke-width="2.4"/>${[0,1,2,3,4,5,6,7].map(q=>`<circle cx="${f(x+Math.cos(q*.785)*39)}" cy="${f(104+Math.sin(q*.785)*39)}" r="1.6" fill="#8a6a2a" stroke="none"/>`).join('')}`});
 /* 大舵輪（牆上裝飾） */
 s+=`<g transform="translate(990,96)">${[0,1,2,3,4,5,6,7].map(q=>{const a=q*.785;return `<path d="M${f(Math.cos(a)*14)},${f(Math.sin(a)*14)} L${f(Math.cos(a)*50)},${f(Math.sin(a)*50)}" stroke="${OL}" stroke-width="7"/><path d="M${f(Math.cos(a)*14)},${f(Math.sin(a)*14)} L${f(Math.cos(a)*50)},${f(Math.sin(a)*50)}" stroke="${RIBL}" stroke-width="4"/><circle cx="${f(Math.cos(a)*52)}" cy="${f(Math.sin(a)*52)}" r="4.2" fill="${RIBL}"/>`}).join('')}
  <circle r="38" fill="none" stroke="${OL}" stroke-width="9"/><circle r="38" fill="none" stroke="${RIBL}" stroke-width="6"/><circle r="12" fill="${BRASS}"/><circle r="4" fill="${RIB}"/></g>`;
 /* 酒架（瓶子是綠、紫、灰白、深藍，不用蜂蜜色、不像水果） */
 const BOT=['#2f8a6a','#6a5a9a','#d8dcd6','#2a4a6a','#3a7a5a','#8a7aaa'];
 for(const [a,b] of [[688,900],[1080,1292]]){s+=`<rect x="${a}" y="190" width="${b-a}" height="9" rx="2" fill="${RIBL}"/><path d="M${a+12},199 l6,12 M${b-12},199 l-6,12" stroke="${RIB}" stroke-width="4"/>`;
  for(let x=a+14,k=0;x<b-10;x+=22,k++){if((x>a+80&&x<a+104)||(x>b-70&&x<b-50))continue;const c=BOT[(k*7+a)%BOT.length],h=18+((k*5)%3)*5;
   s+=`<path d="M${x-6},190 V${190-h+6} Q${x-6},${190-h} ${x-2},${190-h-1} V${190-h-7} H${x+2} V${190-h-1} Q${x+6},${190-h} ${x+6},${190-h+6} V190Z" fill="${c}" stroke-width="1.6"/><path d="M${x-3},${190-h+6} V186" stroke="#fff" stroke-width="1.2" opacity=".5"/>`}}
 /* 左上：漁網（小鸚鵡躲的地方）；右邊牆上：藏寶圖 */
 s+=`<g><path d="M636,30 Q668,22 706,34 L698,196 Q664,206 640,190Z" fill="#2a5a56" opacity=".35" stroke="none"/>
  ${[0,1,2,3,4,5].map(q=>`<path d="M${640+q*12},${32-q*1.2} Q${646+q*11},120 ${642+q*11},${192+q*1.6}" stroke="#d8c8a0" stroke-width="1.3" fill="none"/>`).join('')}
  ${[0,1,2,3,4,5,6,7].map(q=>`<path d="M637,${44+q*20} Q670,${50+q*20} 704,${40+q*20}" stroke="#d8c8a0" stroke-width="1.3" fill="none"/>`).join('')}
  <circle cx="650" cy="80" r="3" fill="#e0b44a" stroke-width="1"/><circle cx="690" cy="150" r="3" fill="#e0b44a" stroke-width="1"/></g>`;
 s+=`<g transform="translate(1338,214) rotate(4)"><path d="M-24,-18 H22 Q26,-14 22,-10 V18 H-22 Q-26,14 -22,10Z" fill="#e8d6a8"/><path d="M-14,8 Q-6,-8 4,0 T16,-10" fill="none" stroke="#a8461f" stroke-width="1.4" stroke-dasharray="3 2"/><path d="M12,-14 l6,6 M18,-14 l-6,6" stroke="#c4473c" stroke-width="2"/></g>`;
 /* 吊籃繩索＋兩個滑輪 */
 s+=`<path d="M${TENDER.x},${ROPEY} H${BAR.x}" stroke="#e0cfa8" stroke-width="2.6" fill="none"/>${[TENDER.x,BAR.x].map(x=>`<path d="M${x},${ROPEY-24} V${ROPEY-8}" stroke="#3a2a1c" stroke-width="2.4"/><circle cx="${x}" cy="${ROPEY}" r="9" fill="${BRASS}"/><circle cx="${x}" cy="${ROPEY}" r="3" fill="#6a4a2a"/>`).join('')}`;
 /* 船頭上方吊下來的燈籠 */
 s+=lantern(880,62,0)+lantern(1100,62,1);
 /* 兩側牆上的燈籠（燈架） */
 [[628,420],[1352,420],[628,760],[1352,760],[628,1100]].forEach(([x,y],k)=>{const d=x<990?1:-1;s+=`<path d="M${x-d*10},${y-50} H${x+d*14} V${y-36}" stroke="#3a2a1c" stroke-width="3" fill="none"/>`+lantern(x+d*14,y-2,k+2)});
 /* 吧台：沿著船頭的弧形，深色木頭＋銅色腳踏桿 */
 s+=`<path d="M670,294 Q990,250 1310,294 L1310,312 Q990,268 670,312Z" fill="#b07a48"/>
  <path d="M670,312 Q990,268 1310,312 L1310,368 Q990,326 670,368Z" fill="#6a3e22"/>
  ${[0,1,2,3,4,5,6,7,8,9,10,11].map(q=>{const x=700+q*52,t=(x-670)/640,y=312-88*t*(1-t);return `<path d="M${x},${f(y+2)} V${f(y+54)}" stroke="#4e2c16" stroke-width="1.6" fill="none"/>`}).join('')}
  <path d="M676,352 Q990,310 1304,352" stroke="${OL}" stroke-width="6" fill="none"/><path d="M676,352 Q990,310 1304,352" stroke="${BRASS}" stroke-width="3.4" fill="none"/>
  <path d="M676,298 Q990,254 1304,298" stroke="#d09a64" stroke-width="2" fill="none"/>`;
 /* 木桶堆（角落） */
 s+=barrel(655,560)+barrel(700,575,40,46)+barrel(1330,575)+barrel(655,935,42,48)+barrel(1338,1150,40,44);
 /* 圓桌＋小木桶凳 */
 TABLES.forEach(([x,y])=>s+=table(x,y));
 SEATS.forEach(p=>s+=stool(p.x,p.y+2));
 s+=table(AW.x,AW.y-30)+table(MT.x,MT.y-30)+table(SL.x,SL.y-28);
 /* 比腕力桌上的杯子、看藏寶圖桌上的地圖 */
 s+=`<g transform="translate(${MT.x},${MT.y-32})"><path d="M-26,-8 L22,-12 L26,8 L-22,11Z" fill="#e8d6a8" stroke-width="1.6"/><path d="M-14,4 Q-4,-8 8,0" fill="none" stroke="#a8461f" stroke-width="1.3" stroke-dasharray="3 2"/><path d="M8,-6 l5,5 M13,-6 l-5,5" stroke="#c4473c" stroke-width="1.8"/></g>`;
 s+=`<g transform="translate(${AW.x-34},${AW.y-40})"><path d="M-5,-12 H5 V2 H-5Z" fill="#9a8a7a" stroke-width="1.5"/><path d="M5,-9 q5,0 5,5 q0,4 -5,4" fill="none" stroke-width="1.5"/></g>`;
 s+=`<g transform="translate(${SL.x-20},${SL.y-34})"><path d="M-5,-12 H5 V2 H-5Z" fill="#9a8a7a" stroke-width="1.5"/></g>`;
 /* 吧台旁的小木桶（11-24k 起沒有暫放區，只是佈景） */
 s+=barrel(BASKET.x,BASKET.y,50,46,'#a8763e')+`<ellipse cx="${BASKET.x}" cy="${BASKET.y-40}" rx="21" ry="7" fill="#4a2c18"/>`;
 /* 南邊：往甲板的樓梯（右下）、門口的腳踏墊 */
 s+=`<g><path d="M1290,1240 L1290,1060 L1380,1030 L1380,1240Z" fill="#6a4428"/>${[0,1,2,3,4,5].map(q=>`<path d="M1290,${1220-q*30} L1380,${1214-q*34}" stroke="${OL}" stroke-width="2" fill="none"/><path d="M1292,${1214-q*30} L1378,${1208-q*34}" stroke="#a8763e" stroke-width="5" fill="none"/>`).join('')}
  <path d="M1290,1240 V1060" stroke="${RIB}" stroke-width="7"/><path d="M1290,1100 L1290,1030" stroke="${OL}" stroke-width="2"/></g>`;
 s+=`<ellipse cx="990" cy="1218" rx="74" ry="20" fill="#7a3a2a"/><ellipse cx="990" cy="1218" rx="60" ry="14" fill="none" stroke="#d8a84a" stroke-width="2"/>`;
 return s}
SCENE_IMPL[N]={ground,structures(){},scatter(){}};

/* ================= 帽子（依方向畫；全部蓋好頭髮、貼合頭型；畫在頭的座標：頭是 cy -35 r13） ================= */
const capFlat=c=>v=>{/* 調酒師 C：平頂鴨舌帽（帽舌跟方向） */
 let g=v==='side'?`<path d="M-13.8,-37.5 Q-14.5,-50.5 -1,-50.8 Q12,-50.6 14.2,-40.5 L13.6,-38 Q0,-41.5 -13.8,-37.5Z" fill="${c}"/>`:`<path d="M-13.8,-38 Q-13.5,-51 0,-51 Q13.5,-51 13.8,-38 Q0,-42 -13.8,-38Z" fill="${c}"/>`;
 g+=`<path d="M-11,-47 Q0,-49.5 11,-47" fill="none" stroke="${shade(c,-.25)}" stroke-width="1.1"/>`;
 if(v==='front')g+=`<path d="M-12,-40 Q0,-33.5 12,-40 Q0,-38.3 -12,-40Z" fill="${shade(c,-.12)}"/>`;
 else if(v==='fq')g+=`<path d="M-5,-40 Q7,-33.5 16.5,-40 Q6,-38.3 -5,-40Z" fill="${shade(c,-.12)}"/>`;
 else if(v==='side')g+=`<path d="M10,-40.5 Q17,-41 20,-37.6 Q15,-37 10.5,-38Z" fill="${shade(c,-.12)}"/>`;
 return g};
const beanie=c=>()=>`<path d="M-14,-36.5 Q-14.8,-54.5 0,-55 Q14.8,-54.5 14,-36.5Z" fill="${c}"/>${[-8,-3,2,7].map(x=>`<path d="M${x},-52 Q${x+.5},-46 ${x},-42" stroke="${shade(c,-.2)}" stroke-width="1" fill="none"/>`).join('')}<rect x="-14.8" y="-42" width="29.6" height="6.5" rx="3.2" fill="${shade(c,-.15)}"/>`;
const PATCH={front:`<ellipse cx="-4.5" cy="-33" rx="3.4" ry="3.2" fill="#1e1a18"/><path d="M-13.4,-30.5 L-7.4,-32.5 M-1.8,-34.6 L12.6,-41" stroke="#1e1a18" stroke-width="1.3" fill="none"/>`,
 fq:`<ellipse cx="-.6" cy="-33" rx="3.2" ry="3.2" fill="#1e1a18"/><path d="M-13.6,-30 L-3.6,-32.4 M2.2,-34.4 L13.4,-40" stroke="#1e1a18" stroke-width="1.3" fill="none"/>`,
 side:`<ellipse cx="6.6" cy="-34" rx="3.2" ry="3.2" fill="#1e1a18"/><path d="M3.6,-35 L-12.6,-40.5" stroke="#1e1a18" stroke-width="1.3" fill="none"/>`,
 back:`<path d="M-13,-40.5 Q0,-43 13,-40.5" stroke="#1e1a18" stroke-width="1.3" fill="none"/>`,bq:`<path d="M-12,-41 Q0,-43 13.4,-39" stroke="#1e1a18" stroke-width="1.3" fill="none"/>`};
const captainV=v=>{/* 老船長 B：大船長帽（依方向轉；帽徽只有正面、正斜看得到） */
 const c='#26324f',G='#e0b44a';let g=`<path d="M-13.8,-38 Q-13.5,-48 0,-48 Q13.5,-48 13.8,-38 Q0,-41.5 -13.8,-38Z" fill="${shade(c,-.1)}"/>`;
 if(v==='side')g+=`<path d="M-11,-41 Q-15,-62 0,-63 Q15,-62 11,-41 Q0,-46 -11,-41Z" fill="${c}"/><path d="M-11,-42.5 Q-14,-61 0,-61.5 Q14,-61 11,-42.5" fill="none" stroke="${G}" stroke-width="1.8"/>`;
 else if(v==='fq'||v==='bq')g+=`<path d="M-19,-40.5 Q-17,-61 3,-58.5 Q20,-62 22,-41.5 Q2,-47 -19,-40.5Z" fill="${c}"/><path d="M-17.5,-42 Q-15.5,-59 3,-56.8 Q18.5,-60 20.5,-43" fill="none" stroke="${G}" stroke-width="1.8"/>`+(v==='fq'?`<g transform="translate(5,-51) scale(.8,1)"><circle r="4.2" fill="#fbf6ea" stroke-width="1.2"/><path d="M-2,-.5 h1.2 M.8,-.5 h1.2 M-1.6,2 h3.2" stroke="${OL}" stroke-width="1.1" fill="none"/></g>`:'');
 else g+=`<path d="M-27,-41 Q-21,-62 0,-58 Q21,-62 27,-41 Q0,-48 -27,-41Z" fill="${c}"/><path d="M-25,-42.5 Q-19.5,-59.5 0,-56 Q19.5,-59.5 25,-42.5" fill="none" stroke="${G}" stroke-width="1.8"/>`+(v==='front'?`<g transform="translate(0,-51)"><circle r="4.4" fill="#fbf6ea" stroke-width="1.2"/><path d="M-2,-.5 h1.2 M.8,-.5 h1.2 M-1.6,2 h3.2" stroke="${OL}" stroke-width="1.1" fill="none"/></g>`:'');
 return g+(PATCH[v]||'')};
const bandanaV=(c,patch)=>v=>{/* 女海盜船長 C：頭巾（結打在頭後面，依方向移動） */
 let g=`<path d="M-14,-36.5 Q-14.8,-52.5 0,-53 Q14.8,-52.5 14,-36.5 Q0,-41 -14,-36.5Z" fill="${c}"/>${[[-7,-46],[3,-48],[8,-41],[-3,-41],[-10,-40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#fbf6ea" stroke="none"/>`).join('')}`;
 const knot=(x,y,tx)=>`<circle cx="${x}" cy="${y}" r="3.4" fill="${c}"/><path d="M${x},${y+2} q${tx*.4},6 ${tx},11 l${-tx*.3},2 q${-tx*.5},-6 ${-tx*.7},-12Z M${x},${y+2} q${tx*.1},7 ${tx*.3},13 l${tx*.4},0 q-1,-6 ${-tx*.2},-13Z" fill="${c}" stroke-width="1.3"/>`;
 if(v==='side')g+=knot(-14,-40,-5);else if(v==='front')g+=knot(-13.5,-41,-4);else if(v==='fq')g+=knot(-14.5,-41,-4);else if(v==='back')g+=knot(0,-40,3);else g+=knot(-4,-40,3);
 return g+(patch?(PATCH[v]||''):'')};
const wideV=(c,band)=>()=>`<ellipse cx="0" cy="-41" rx="20.5" ry="4.6" fill="${c}"/><path d="M-10.2,-41.5 Q-11,-54 0,-54 Q11,-54 10.2,-41.5Z" fill="${c}"/><path d="M-10.5,-44.6 Q0,-46.4 10.5,-44.6 L10.3,-42 Q0,-43.8 -10.3,-42Z" fill="${band}" stroke-width="1.2"/><path d="M-19,-40.5 Q0,-36.5 19,-40.5" fill="none" stroke="${shade(c,-.25)}" stroke-width="1"/>`;
const chefV=()=>`<path d="M-13.6,-37.5 Q-14,-45 -12,-45 H12 Q14,-45 13.6,-37.5 Q0,-40.5 -13.6,-37.5Z" fill="#fbfbf6"/><path d="M-11,-45 Q-17,-52 -10,-57 Q-6,-64 1,-60 Q8,-64 11,-57 Q17,-52 11,-45Z" fill="#fbfbf6"/><path d="M-4,-46 Q-5,-52 -3,-57 M4,-46 Q5,-52 3,-57" stroke="#c8c8c0" stroke-width="1" fill="none"/>`;
const HT={capG:HATS.push(capFlat('#3f8a52'))-1,cap:HATS.push(capFlat('#4f5a52'))-1,beanie:HATS.push(beanie('#3f6fb0'))-1,captain:HATS.push(captainV)-1,bandana:HATS.push(bandanaV('#c0392b',true))-1,chef:HATS.push(chefV)-1};
const WIDE=[['#3a3f52','#c4473c'],['#e8e0c8','#2f4a7a'],['#5a4a3a','#e0b44a'],['#2f4a7a','#fbf6ea']].map(([c,b])=>HATS.push(wideV(c,b))-1);
const BANDS=['#2f6fb0','#3a8a5a','#7a3a8a'].map(c=>HATS.push(bandanaV(c,false))-1);

/* ================= 衣服（插在身體後面、頭前面：直接接在 kid 輸出的身體 path 後面） ================= */
const BODYEND='Q0,-2 -8,-5Z" fill=';
function dress(svg,over){const i=svg.indexOf(BODYEND);if(i<0)return svg;const j=svg.indexOf('/>',i)+2;return svg.slice(0,j)+over+svg.slice(j)}
const STRIPE=c=>`<path d="M-8.5,-14 H8.5 M-8.4,-10.5 H8.4 M-8.2,-7 H8.2" stroke="${c}" stroke-width="1.7" fill="none"/>`;
const VEST=(c,v)=>v==='side'?`<path d="M-8.2,-15.5 Q-6,-18 -1,-18 L-1,-4 Q-5,-3.4 -8.2,-5Z" fill="${c}"/>`:v==='back'||v==='bq'?`<path d="M-8.6,-15.5 Q-8,-17.6 0,-18 Q8,-17.6 8.6,-15.5 L8,-5 Q0,-2 -8,-5Z" fill="${c}"/>`:`<path d="M-8.6,-15.5 Q-8,-17.4 -3.8,-17.8 L-1.6,-4 Q-5,-3.4 -8,-5Z M8.6,-15.5 Q8,-17.4 3.8,-17.8 L1.6,-4 Q5,-3.4 8,-5Z" fill="${c}"/>`;
const BOW=v=>v==='front'?`<path d="M0,-14.6 L-4.5,-16.8 L-4.5,-12.4Z M0,-14.6 L4.5,-16.8 L4.5,-12.4Z" fill="#c4302a" stroke-width="1.1"/><circle cx="0" cy="-14.6" r="1.3" fill="#c4302a" stroke-width=".9"/>`:v==='fq'?`<path d="M3,-17 L-.5,-19 L-.5,-15Z M3,-17 L6.5,-19 L6.5,-15Z" fill="#c4302a" stroke-width="1.1"/>`:v==='side'?`<path d="M6.5,-17 L4.5,-19 L4.5,-15Z" fill="#c4302a" stroke-width="1.1"/>`:'';
const SASH=`<path d="M-8.6,-9.5 Q0,-12.5 8.6,-10 L8.4,-6.6 Q0,-9 -8.3,-6Z" fill="#e0b44a" stroke-width="1.4"/>`;
/* 長鬍子（最多到腰；正面、正斜、側面），畫在人上面；手和手上拿的東西再畫在鬍子前面 */
const BEARD=(c,v)=>v==='front'?`<path d="M-12.5,-27 Q-14,-15 -8.5,-8.5 Q-4,-4 0,-5 Q4,-4 8.5,-8.5 Q14,-15 12.5,-27 Q7,-20.5 0,-22.5 Q-7,-20.5 -12.5,-27Z" fill="${c}"/><path d="M-7,-24.6 Q0,-28 7,-24.6 Q0,-25.8 -7,-24.6Z" fill="${shade(c,-.15)}"/><path d="M-4,-16 Q0,-11 4,-16 M-6,-12 Q0,-7 6,-12" stroke="${shade(c,-.25)}" stroke-width="1" fill="none"/>`
 :v==='fq'?`<path d="M-8,-26 Q-10,-15 -5,-8.5 Q-1,-4.5 3,-5 Q8,-4.5 11,-9 Q16,-16 14.5,-27 Q9,-21 4,-22.5 Q-2,-21 -8,-26Z" fill="${c}"/><path d="M-1,-24.6 Q5,-27.6 10,-24.4 Q5,-25.6 -1,-24.6Z" fill="${shade(c,-.15)}"/>`
 :v==='side'?`<path d="M-1,-25 Q9,-21 15,-26.5 Q16,-15 11,-8 Q6,-4 2,-7 Q-2,-14 -1,-25Z" fill="${c}"/>`:'';

/* ================= 人 ================= */
const SK=['#f6d2b0','#eebf98','#e2ae86','#c98d64','#a8724f'];
const kidS=(o,an)=>`<g transform="scale(${S13})">${an?`<g class="${an}" style="animation-delay:-${(Math.random()*3).toFixed(2)}s">`:'<g>'}${o}</g></g>`;
/* 調酒師：白襯衫＋無袖背心＋紅領結＋平頂鴨舌帽、不留鬍子；站在吧台後面，只露出上半身 */
function tenderArt(st){const v='front';let k=kid({view:v,skin:SK[1],hair:'#3a2a22',hs:0,hat:HT.cap,shirt:'#f4f1ea',pants:'#2b2420',mood:0,arm:st==='shake'?2:0,plain:1});
 k=dress(k,VEST('#5a3a2a',v)+BOW(v));
 let s=`<clipPath id="tcl201"><rect x="-80" y="-140" width="160" height="${140-12}"/></clipPath><g clip-path="url(#tcl201)">${kidS(k,st==='shake'?'r201sh':'r201n')}</g>`;
 if(st==='shake')s+=`<g transform="translate(0,-50)"><g class="r201sk"><path d="M-7,-6 L7,-6 L6,14 L-6,14Z" fill="#dfe6e8"/><path d="M-6,-6 L-4.5,-12 L4.5,-12 L6,-6Z" fill="#c4ced2"/><rect x="-2.5" y="-16" width="5" height="4" rx="1.6" fill="#c4ced2"/></g></g>`;
 return s}
/* 客人 6 位（照 bar2d 定案） */
const LOOK={
 sailor201:{skin:SK[0],hair:'#7a4a2a',hs:0,hat:HT.beanie,shirt:'#f4f1ea',pants:'#2f4a7a',over:v=>VEST('#b8863a',v)},
 merm201:{skin:SK[0],hair:'#c8402a',hs:2,hat:-1,shirt:'#7cc8b8',top:'tank',pants:'#3fa27a',merm:true},
 capt201:{skin:SK[1],hair:'#d8d8d0',hs:0,hat:HT.captain,shirt:'#2f4a7a',top:'coat',pants:'#f4f1ea',beard:true,boots:'#2b2420'},
 lady201:{skin:SK[2],hair:'#5a3424',hs:2,hat:HT.bandana,shirt:'#f4f1ea',pants:'#3a2a22',boots:'#2b2420',over:()=>SASH},
 helm201:{skin:SK[1],hair:'#b0503a',hs:0,hat:-1,shirt:'#e8e0d0',pants:'#4a3a2a',over:v=>VEST('#6a4a30',v),longBeard:'#c4502a'},
 cook201:{skin:SK[0],hair:'#3a2a22',hs:0,hat:HT.chef,shirt:'#fbfbf6',pants:'#7a7a74',pot:true}};
function guestArt(g,st,p){const L=LOOK[g.id]||{},flip=st==='wait'||(p&&p.fl),v=st==='sit'||st==='happy'?'fq':'side',pose=st==='sit'||st==='happy'?'sit':'stand';
 let k=kid({view:v,pose,skin:L.skin,hair:L.hair,hs:L.hs,hat:L.hat,shirt:L.shirt,pants:L.pants,top:L.top,boots:L.boots,beard:L.beard,mood:st==='happy'?1:0,plain:1});
 if(L.over)k=dress(k,L.over(v));
 if(L.longBeard)k+=BEARD(L.longBeard,v);
 if(L.pot)k=(v==='side'?`<g transform="translate(-11,-17)"><ellipse rx="10" ry="12" fill="#7a7a7a"/><path d="M-10,-6 H10" stroke="#5a5a5a" stroke-width="2" fill="none"/><path d="M-4,-12 Q0,-16 4,-12" fill="none" stroke-width="1.6"/></g>`:`<g transform="translate(-2,-21)"><ellipse rx="14" ry="12" fill="#7a7a7a"/><path d="M-14,-4 H14" stroke="#5a5a5a" stroke-width="2" fill="none"/></g>`)+k;
 if(L.merm){/* 木浴缸裡的小美人魚（紅髮、綠尾巴） */
  const tub=`<ellipse cx="0" cy="-8" rx="17" ry="5" fill="#6a4428"/><ellipse cx="0" cy="-8" rx="14.5" ry="3.6" fill="#8ad0d8" stroke="none"/>`;
  k=tub+`<g transform="translate(0,4)">${k}</g>`+`<path d="M-17,-8 L-15,6 Q0,10 15,6 L17,-8 Q0,-3 -17,-8Z" fill="#a8763e"/><path d="M-16.4,-3 Q0,2 16.4,-3 M-15.6,3 Q0,7.6 15.6,3" stroke="#4a4a4a" stroke-width="2" fill="none"/><path d="M15,-10 Q22,-18 26,-24 Q24,-16 30,-14 Q22,-12 17,-6Z" fill="#3fa27a"/>`}
 const out=kidS(k,st==='happy'?'r201h':st==='wait'?'r201w':'r201n');return flip?`<g transform="scale(-1,1)">${out}</g>`:out}
/* 路人水手（C：寬邊帽貼頭、條紋上衣）；排隊的、人群小故事都用 */
const SHIRTS=['#f4f1ea','#e8e0d0','#d8e4ea'],STRC=['#2f4a7a','#c4473c','#2f6f6a'];
function sailor(o){return Object.assign({skin:SK[(o.k*3)%5],hair:['#3a2a22','#7a4a2a','#2b2420','#c9884a'][o.k%4],hs:0,hat:o.k%5===4?BANDS[o.k%3]:WIDE[o.k%4],shirt:SHIRTS[o.k%3],pants:['#2f4a7a','#4a3a2a','#3a3f52'][o.k%3],boots:o.k%2?'#2b2420':undefined,stripe:STRC[o.k%3]},o)}
function crowdArt(o,v,pose,extra){const L=sailor(o);let k=kid({view:v,pose:pose||'stand',skin:L.skin,hair:L.hair,hs:L.hs,hat:L.hat,shirt:L.shirt,pants:L.pants,boots:L.boots,beard:L.beard,mood:L.mood??0,eyes:L.eyes,arm:L.arm,plain:1});
 k=dress(k,STRIPE(L.stripe)+(L.vest?VEST(L.vest,v):''));if(L.longBeard)k+=BEARD(L.longBeard,v);return k+(extra||'')}
function personArt(who,st,p){if(who==='tender')return tenderArt(st);if(who.crowd)return kidS(crowdArt(who,who.v||'bq','stand'),'r201w');return guestArt(who,st,p)}

/* ================= 人群小故事（不會換位置的人，開局畫一次） ================= */
const P=(x,y,o,v,an,fl,pose,extra)=>`<g transform="translate(${x},${y})${fl?' scale(-1,1)':''}">${kidS(crowdArt(o,v,pose,extra),an)}</g>`;
const ACC=`<g transform="translate(0,-11)"><rect x="-9" y="-6" width="5" height="12" rx="1.2" fill="#c4473c" stroke-width="1.2"/><rect x="4" y="-6" width="5" height="12" rx="1.2" fill="#c4473c" stroke-width="1.2"/><path d="M-4,-5.5 L-2,5.5 L0,-5.5 L2,5.5 L4,-5.5" fill="#f4f1ea" stroke-width="1"/><circle cx="-12" cy="0" r="2.8" fill="${SK[1]}" stroke-width="1.2"/><circle cx="12" cy="0" r="2.8" fill="${SK[1]}" stroke-width="1.2"/></g>`;
const FISH=`<g transform="translate(0,-40)"><path d="M0,0 V26" stroke="#7a5430" stroke-width="2"/><path d="M-11,-4 Q0,-12 10,-4 L16,-9 L16,1 L10,-3 Q0,5 -11,-4Z" fill="#c8863a"/><circle cx="-6" cy="-5" r="1.2" fill="${OL}" stroke="none"/><path d="M-2,-8 Q-1,-4 -2,0 M3,-7 Q4,-4 3,-1" stroke="#8a5a2a" stroke-width="1" fill="none"/></g>`;
const ZZZ=`<g class="r201z"><text x="10" y="-80" font-size="13" font-weight="700" fill="#e8f8f0" stroke="none" font-family="sans-serif">z</text><text x="18" y="-92" font-size="10" font-weight="700" fill="#e8f8f0" stroke="none" font-family="sans-serif">z</text></g>`;
/* 小鸚鵡（D：綠鸚鵡＋小紅頭巾，比例寫實）；開場被震得飛進左上角的漁網，只露出尾巴 */
const PARROT=`<g><path d="M-4,8 L-9,26 L-4,25 L-1,10Z" fill="#2f8a4a"/><path d="M-2,9 L1,27 L4,25 L2,9Z" fill="#3a6ad0"/><ellipse cx="0" cy="0" rx="7.5" ry="11" fill="#3fae5a"/><path d="M-6,-2 Q-9,8 -3,12 Q1,6 -1,-3Z" fill="#2f8a4a" stroke-width="1.3"/><circle cx="2" cy="-12" r="7" fill="#46b860"/><path d="M-5,-14 Q2,-21 9,-14 Q2,-16 -5,-14Z" fill="#c4302a"/><path d="M-5,-14 l-5,2 l4,2Z" fill="#c4302a" stroke-width="1"/><path d="M8,-13 Q14,-12 12,-6 Q10,-8 8,-8Z" fill="#e8d8b0" stroke-width="1.3"/><circle cx="4" cy="-12" r="1.6" fill="${OL}" stroke="none"/><path d="M-3,11 V14 M2,11 V14" stroke="#7a7a7a" stroke-width="1.6"/></g>`;
const PERCH={x:905,y:276};
function decor(){let s=`<style>
.r201n{animation:r201n 3.2s ease-in-out infinite;transform-origin:0 0}@keyframes r201n{0%,60%,100%{transform:rotate(0)}20%{transform:rotate(2.4deg)}40%{transform:rotate(-1deg)}}
.r201l{animation:r201l 3.6s ease-in-out infinite;transform-origin:0 0}@keyframes r201l{0%,100%{transform:rotate(-1.8deg)}50%{transform:rotate(1.8deg)}}
.r201w{animation:r201w 2.4s ease-in-out infinite;transform-origin:0 0}@keyframes r201w{0%,100%{transform:translateY(0)}50%{transform:translateY(-1px) rotate(1deg)}}
.r201a{animation:r201a .5s ease-in-out infinite;transform-origin:0 0}@keyframes r201a{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}
.r201c{animation:r201c .7s ease-in-out infinite;transform-origin:0 0}@keyframes r201c{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.r201d{animation:r201d .9s ease-in-out infinite;transform-origin:0 0}@keyframes r201d{0%,100%{transform:rotate(-5deg) translateY(0)}50%{transform:rotate(5deg) translateY(-3px)}}
.r201s{animation:r201s 4s ease-in-out infinite;transform-origin:0 0}@keyframes r201s{0%,100%{transform:rotate(14deg) translateY(4px)}50%{transform:rotate(16deg) translateY(5px)}}
.r201h{animation:r201c .6s ease-in-out 3;transform-origin:0 0}
.r201sh{animation:r201a .18s ease-in-out infinite;transform-origin:0 -20px}.r201sk{animation:r201sk .16s ease-in-out infinite}@keyframes r201sk{50%{transform:translate(4px,-3px) rotate(14deg)}}
.r201z{animation:r201zz 2.6s ease-in-out infinite}@keyframes r201zz{0%{opacity:0;transform:translateY(6px)}30%,70%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
.r201t{animation:r201t 1.2s ease-in-out infinite;transform-origin:0 0}@keyframes r201t{50%{transform:rotate(12deg)}}
#par201{transition:transform 1.3s cubic-bezier(.4,-.3,.5,1)}
#crt201.shake{animation:crtS .9s ease-in-out}@keyframes crtS{0%,100%{transform:none}15%{transform:rotate(-9deg) translateY(-3px)}30%{transform:rotate(8deg) translateY(-8px)}45%{transform:rotate(-6deg) translateY(-14px)}60%{transform:translateY(-40px) rotate(120deg)}80%{transform:translateY(-12px) rotate(175deg)}100%{transform:rotate(180deg) translateY(-30px)}}
#crt201.done{transform:none}
#crt201 .clid.fly{animation:clidF 1s ease-out forwards}@keyframes clidF{0%{transform:none}40%{transform:translate(30px,-70px) rotate(70deg)}100%{transform:translate(64px,-2px) rotate(0)}}
#crt201 .clid.down{transform:translate(64px,-2px)}
.rnote{animation:rnote 1.6s ease-out infinite;opacity:0}@keyframes rnote{0%{transform:translate(0,0);opacity:0}20%{opacity:1}100%{transform:translate(8px,-34px);opacity:0}}
.rhatf{animation:rhatf .6s ease-in}@keyframes rhatf{0%{transform:translate(-30px,-50px) rotate(-40deg)}}
#stage.rrock{animation:rrock 2s ease-in-out}@keyframes rrock{0%,100%{transform:none}25%{transform:rotate(-1.2deg)}50%{transform:rotate(1deg)}75%{transform:rotate(-.6deg)}}
</style>`;
 /* 搶最後一塊烤魚（吧台左端） */
 s+=P(700,452,{k:1},'side','r201a',false,'up')+P(778,452,{k:2},'side','r201a',true,'reach')+`<g transform="translate(739,452)">${FISH}</g>`;
 /* 比腕力（兩個海盜隔著桌子）＋旁邊加油的人 */
 s+=P(AW.x-52,AW.y+16,{k:3,arm:1},'side','r201a',false,'hold')+P(AW.x+52,AW.y+16,{k:6},'side','r201a',true,'hold')+`<g transform="translate(${AW.x},${AW.y-38})"><path d="M-20,0 Q0,-6 20,0" stroke="${SK[2]}" stroke-width="5" fill="none"/></g>`+P(AW.x+6,AW.y+62,{k:5},'back','r201c',false,'up2');
 /* 看藏寶圖：三個人圍著地圖吵 X 在哪裡 */
 s+=P(MT.x-54,MT.y+16,{k:7},'side','r201n',false,'reach')+P(MT.x+54,MT.y+16,{k:8},'side','r201l',true,'reach')+P(MT.x+4,MT.y+62,{k:9},'bq','r201n',false,'stand');
 /* 打瞌睡的老水手（趴在桌邊，帽子快掉了） */
 s+=`<g id="slp201"><g transform="translate(${SL.x+48},${SL.y+20}) scale(-1,1)">${kidS(crowdArt({k:4,hat:WIDE[2],eyes:'closed',beard:true,hair:'#d8d8d0'},'fq','sit'),'r201s')}</g><g transform="translate(${SL.x+30},${SL.y+20})">${ZZZ}</g></g>`;
 /* 彩蛋 C：點他 → 帽子掉下來、驚醒（醒著的樣子平常藏著） */
 s+=`<g id="wak201" style="display:none"><g transform="translate(${SL.x+48},${SL.y+20}) scale(-1,1)">${kidS(crowdArt({k:4,hat:-1,beard:true,hair:'#d8d8d0',mood:1,arm:2},'fq','sit'),'r201c')}</g><g transform="translate(${SL.x+80},${SL.y+24}) rotate(18)" class="rhatf">${`<g transform="scale(1.3) translate(0,48)">${HATS[WIDE[2]]('front')}</g>`}</g><text x="${SL.x+40}" y="${SL.y-74}" font-size="20" font-weight="700" fill="#ffe07a" stroke="${OL}" stroke-width="1" font-family="sans-serif">！</text></g>`;
 /* 手風琴水手（B：大鬍子老水手；手和手風琴畫在鬍子前面）＋跟著跳舞的人 */
 s+=`<g transform="translate(1262,1010)">${kidS(crowdArt({k:2,hat:WIDE[1],hair:'#d8d8d0',longBeard:'#f4f1ea',mood:1},'front','stand',ACC),'r201l')}</g>`+P(1196,1022,{k:10},'side','r201d',false,'up2');
 /* 剛上岸的人（拎著行李在門口東張西望） */
 s+=`<g transform="translate(1078,1196)">${kidS(crowdArt({k:11,hat:WIDE[3]},'front','stand',`<g transform="translate(13,-4)"><rect x="-6" y="-10" width="14" height="11" rx="2" fill="#8a5a32"/><path d="M-2,-10 V-13 H4 V-10" fill="none" stroke-width="1.4"/></g>`),'r201t')}</g>`;
 /* ===== 2026-11-24l 使用者：酒吧客人多一倍（下面這些是加的） ===== */
 const MUG=`<g transform="translate(21,-30)"><path d="M-4,-6 H4 L3.5,5 H-3.5Z" fill="#a8763e" stroke-width="1.3"/><path d="M-4.5,-6.5 Q0,-10 4.5,-6.5Z" fill="#fffaf0" stroke-width="1"/></g>`;
 /* 靠在左邊牆邊聊天的兩個水手 */
 s+=P(668,772,{k:13},'side','r201n',false,'stand')+P(722,786,{k:14},'side','r201l',true,'reach');
 /* 右邊牆邊互相乾杯的兩個人 */
 s+=P(1262,770,{k:15},'side','r201c',false,'up',MUG)+P(1318,764,{k:16},'side','r201c',true,'up',MUG);
 /* 中間跳舞的兩個人 */
 s+=P(962,762,{k:17},'side','r201d',false,'up2')+P(1022,762,{k:18},'side','r201d',true,'up2');
 /* 比腕力另一個加油的人、看藏寶圖的第四個人 */
 s+=P(AW.x-58,AW.y+66,{k:19},'back','r201c',false,'up2')+P(MT.x+62,MT.y+64,{k:20},'bq','r201n',false,'reach');
 /* 想叫醒老水手的人 */
 s+=P(SL.x-46,SL.y+30,{k:21},'side','r201a',false,'reach');
 /* 跟著手風琴唱歌的兩個人 */
 s+=P(1302,1086,{k:22,mood:1},'side','r201l',true,'stand')+P(1222,1094,{k:23,mood:1},'fq','r201n',false,'stand');
 /* 坐在樓梯上的水手、剛進門揮手的水手 */
 s+=`<g transform="translate(1340,1128) scale(-1,1)">${kidS(crowdArt({k:24},'fq','sit'),'r201n')}</g>`+P(905,1182,{k:25,arm:1},'front','r201c',false,'stand');
 /* 木桶上睡覺的船貓（寫實比例） */
 s+=`<g transform="translate(655,884)"><g class="r201n"><path d="M14,2 Q26,0 24,-10 Q22,-14 20,-8 Q20,-3 12,-2" fill="#d8883a"/><ellipse cx="0" cy="-4" rx="16" ry="8" fill="#e89a48"/><path d="M-8,-10 Q-4,-6 -6,1 M0,-11 Q3,-6 1,1 M7,-10 Q10,-6 8,0" stroke="#b86a28" stroke-width="1.6" fill="none"/><circle cx="-15" cy="-8" r="7" fill="#e89a48"/><path d="M-21,-12 L-20,-19 L-15,-14Z M-13,-14 L-9,-19 L-9,-12Z" fill="#e89a48" stroke-width="1.4"/><path d="M-18,-8 q2,1.6 3.6,0 M-13,-8 q2,1.6 3.6,0" stroke-width="1.2" fill="none"/><path d="M-16,-5 l1,1 l1,-1" stroke-width="1" fill="none"/></g></g>`;
 /* 11-25d 自動加的人（見 EXTRA） */
 s+=[...EXTRA].sort((a,b)=>a.y-b.y).map(o=>P(Math.round(o.x),Math.round(o.y),{k:o.k},o.v,o.an,o.fl,o.pose)).join('');
 /* 備料箱（11-25h 使用者：一開始平放在吧台上，大浪一震時晃動、蓋子飛開、材料噴出去，最後翻過來倒扣在吧台上） */
 s+=`<g transform="translate(${CRATE.x},${CRATE.y+4})"><g id="crt201"><g class="cbox"><rect x="-24" y="-30" width="48" height="30" rx="3" fill="#b8864e"/><path d="M-24,-20 H24 M-24,-10 H24 M-16,-30 V0 M16,-30 V0" stroke="#7a5430" stroke-width="1.6" fill="none"/></g>
  <g class="cflip" style="display:none"><rect x="-24" y="-30" width="48" height="30" rx="3" fill="#a87a46"/><path d="M-24,-26 H24 M-24,-4 H24" stroke="#6a4a2a" stroke-width="3" fill="none"/><path d="M-12,-26 V-4 M12,-26 V-4" stroke="#7a5430" stroke-width="1.2" fill="none"/></g>
  <g class="clid"><rect x="-26" y="-36" width="52" height="7" rx="2.5" fill="#c8945a"/></g></g></g>`;
 /* 鸚鵡架（吧台上）＋小鸚鵡（開場會飛進漁網） */
 s+=`<g transform="translate(${PERCH.x},${PERCH.y})"><path d="M0,0 V-30 M-12,-30 H12" stroke="#7a5430" stroke-width="3" fill="none"/><ellipse cx="0" cy="1" rx="9" ry="3" fill="#7a5430"/></g>`;
 s+=`<g id="par201" style="transform:translate(${PERCH.x}px,${PERCH.y-48}px)"><g transform="scale(1.35)">${PARROT}</g></g>`;
 /* 漁網垂下來的一角蓋在鸚鵡前面（鸚鵡躲進去之後只露出尾巴） */
 s+=`<g transform="translate(${NET.x},${NET.y})"><path d="M-26,-20 Q0,-28 26,-20 L22,18 Q0,26 -22,18Z" fill="#2a5a56" opacity=".28" stroke="none"/>${[-18,-6,6,18].map(x=>`<path d="M${x},-24 Q${x+2},0 ${x},22" stroke="#d8c8a0" stroke-width="1.3" fill="none"/>`).join('')}${[-14,-2,10].map(y=>`<path d="M-25,${y} Q0,${y+5} 25,${y}" stroke="#d8c8a0" stroke-width="1.3" fill="none"/>`).join('')}</g>`;
 return s}
const CROWDP=[[668,772],[722,786],[1262,770],[1318,764],[962,762],[1022,762],[AW.x-58,AW.y+66],[MT.x+62,MT.y+64],[SL.x-46,SL.y+30],[1302,1086],[1222,1094],[1340,1128],[905,1182],[655,884],[700,452],[778,452],[AW.x-52,AW.y+16],[AW.x+52,AW.y+16],[AW.x+6,AW.y+62],[MT.x-54,MT.y+16],[MT.x+54,MT.y+16],[MT.x+4,MT.y+62],[SL.x+48,SL.y+20],[1262,1010],[1196,1022],[1078,1196]];
const GROUPS=[
 {x:739,y:452,w:130,h:90,say:'搶烤魚的人：「最後一塊是我的！」「才怪，我先看到的！」'},
 {x:AW.x,y:AW.y+62,w:150,h:120,say:'比腕力的海盜：「再一下！再一下就贏了！」'},
 {x:MT.x,y:MT.y+62,w:150,h:120,say:'看藏寶圖的人：「X 明明就在這座島！」「才不是，是那座！」'},
 {x:SL.x+30,y:SL.y+20,w:110,h:100,say:'',tap:()=>eggSleep()},
 {x:695,y:786,w:110,h:90,say:'靠牆聊天的水手：「聽說北邊的海上漂著冰山？」「別嚇我啦！」'},
 {x:1290,y:770,w:110,h:90,say:'乾杯的兩個水手：「敬大海！」「敬今晚！」'},
 {x:992,y:762,w:110,h:90,say:'跳舞的兩個人：「轉圈！再轉一圈！」'},
 {x:SL.x-46,y:SL.y+30,w:50,h:80,say:'想叫醒老水手的人：「喂～船長在找你啦！」'},
 {x:1262,y:1094,w:130,h:90,say:'跟著唱的水手：「喲～嗬～喝一杯再出航～」'},
 {x:1340,y:1128,w:50,h:80,say:'坐在樓梯上的水手：「樓上的房間今晚都客滿了。」'},
 {x:905,y:1182,w:50,h:80,say:'剛進門的水手：「老闆～今晚還有位子嗎？」'},
 {x:655,y:890,w:44,h:30,say:'船上的貓：「喵⋯」（尾巴慢慢甩了一下）'},
 /* 彩蛋 B：舷窗 → 外面一艘海盜船駛過去 */
 {x:735,y:146,w:84,h:84,say:'',tap:()=>eggShip(735,'a')},{x:1245,y:146,w:84,h:84,say:'',tap:()=>eggShip(1245,'b')},
 /* 彩蛋 D：點燈籠 → 燈籠大晃、整艘船輕輕搖 */
 ...[[880,62],[1100,62],[642,418],[1338,418],[642,758],[1338,758],[642,1098]].map(([x,y])=>({x,y:y+16,w:40,h:52,say:'',tap:()=>eggRock()})),
 {x:1262,y:1010,w:70,h:90,say:'手風琴水手：「喲～嗬～喝一杯再出航～」'},
 {x:1196,y:1022,w:50,h:80,say:'跳舞的水手：「這首我會跳！」'},
 {x:1078,y:1196,w:60,h:90,say:'剛上岸的人：「這裡就是傳說中的船艙酒館嗎？」'},
 {x:668,y:200,w:80,h:190,say:'漁網裡好像有什麼在發抖⋯露出一截綠色的尾巴。'}];
/* ===== 2026-11-25d 使用者：場地人數再多一倍 → 程式自動找空地加人（固定種子，每次位置一樣）。
   避開：原本的人、桌子、客人的座位、點單的客人、排隊的位置、木桶、門口、樓梯、吧台。兩兩一組面對面聊天的機率一半。 ===== */
const EXTRA=(()=>{const R=H.mulberry32?H.mulberry32(20111):Math.random,QS=[[1062,488],[1228,500],[1004,528],[1276,540],[1112,548],[1170,566],[956,568],[1236,580],[900,505],[1050,592],[872,560],[1120,602],[990,612],[1296,604],[836,522]];
 const tabs=TABLES.concat([[AW.x,AW.y-30],[MT.x,MT.y-30],[SL.x,SL.y-28]]),bars=[[655,560],[700,575],[1330,575],[655,935],[1338,1150],[BASKET.x,BASKET.y]];
 const taken=CROWDP.map(([x,y])=>[x,y]);
 const ok=(x,y)=>{if(x<668||x>1318||y<430||y>1170)return false;if(x>1278&&y>1020)return false;if(Math.abs(x-990)<90&&y>1150)return false;
  if(taken.some(([a,b])=>Math.hypot(a-x,b-y)<50))return false;if(QS.some(([a,b])=>Math.hypot(a-x,b-y)<46))return false;
  if(tabs.some(([a,b])=>Math.abs(a-x)<64&&y>b-26&&y<b+60))return false;if(SEATS.some(p=>Math.hypot(p.x-x,p.y-y)<56))return false;
  if(Math.hypot(BAR.x-x,BAR.y-y)<70)return false;if(bars.some(([a,b])=>Math.hypot(a-x,b-y)<44))return false;return true};
 const cand=[];for(let y=440;y<=1170;y+=34)for(let x=670;x<=1316;x+=34)cand.push([x+(R()-.5)*14,y+(R()-.5)*10]);
 for(let i=cand.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]]}
 const out=[];for(const [x,y] of cand){if(out.length>=26)break;if(!ok(x,y))continue;taken.push([x,y]);
  if(R()<.5&&out.length<25&&ok(x+52,y+4)){taken.push([x+52,y+4]);out.push({x,y,v:'side',fl:false,pair:1},{x:x+52,y:y+4,v:'side',fl:true,pair:1})}
  else out.push({x,y,v:['fq','bq','front','fq','bq'][Math.floor(R()*5)],fl:R()<.5})}
 const AN=['r201n','r201l','r201w','r201c','r201n'],PO=['stand','reach','stand','up','stand'];
 out.forEach((o,i)=>{o.k=40+i;o.an=AN[Math.floor(R()*AN.length)];o.pose=o.v==='front'?'stand':PO[Math.floor(R()*PO.length)]});
 return out})();
const SAYS=['水手：「今晚的浪真大，差點把我的帽子吹走！」','水手：「聽說北邊有一座會發光的島⋯」','水手：「再一杯！今晚不回船上了！」','水手：「你有看到我的鸚鵡嗎？⋯喔，我沒有鸚鵡。」','水手：「這裡的調酒師什麼都調得出來！」','水手：「下次出航要往東邊走。」','水手：「欸，你踩到我的腳了啦！」','水手：「船長說明天一早就要出發⋯」'];
EXTRA.forEach((o,i)=>{CROWDP.push([o.x,o.y]);GROUPS.push({x:o.x,y:o.y,w:46,h:80,say:o.pair?['聊天的水手：「真的假的？」「騙你幹嘛！」','聊天的兩個人：「這杯我請！」「下次換我！」','聊天的水手：「那條大魚有這麼大！」'][i%3]:SAYS[i%SAYS.length]})});


/* 完美調酒徽章（D：海盜帽＋兩杯乾杯） */
const BADGE=`<svg viewBox="-60 -64 120 120"><g stroke="${OL}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
 <circle r="52" fill="#f2c24a"/><circle r="45" fill="#e0a83a"/><circle r="45" fill="none" stroke="#fff3c0" stroke-width="2" stroke-dasharray="4 5"/>
 <path d="M-40,-20 Q-30,-52 0,-44 Q30,-52 40,-20 Q20,-28 0,-24 Q-20,-28 -40,-20Z" fill="#2b2420"/><path d="M-36,-23 Q-28,-46 0,-40 Q28,-46 36,-23" fill="none" stroke="#e0b44a" stroke-width="2"/>
 <g transform="translate(0,-34)"><circle r="6" fill="#fbf6ea" stroke-width="1.6"/><path d="M-2.4,-1 h1.4 M1,-1 h1.4 M-2,2.4 h4" stroke-width="1.3" fill="none"/></g>
 <g transform="translate(-14,10) rotate(-18)"><path d="M-12,-14 H12 L10,16 H-10Z" fill="#a8763e"/><path d="M-13,-15 Q-8,-24 -2,-18 Q4,-25 9,-17 Q14,-20 13,-14Z" fill="#fffaf0"/><path d="M-11,-4 H11 M-10,7 H10" stroke="#4a4a4a" stroke-width="2.4"/><path d="M-12,-8 Q-21,-8 -21,1 Q-21,9 -11,9" fill="none" stroke-width="3.4"/></g>
 <g transform="translate(14,10) rotate(18)"><path d="M-12,-14 H12 L10,16 H-10Z" fill="#b8c0c4"/><path d="M-13,-15 Q-8,-24 -2,-18 Q4,-25 9,-17 Q14,-20 13,-14Z" fill="#fffaf0"/><path d="M-6,-10 V12" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M12,-8 Q21,-8 21,1 Q21,9 11,9" fill="none" stroke-width="3.4"/></g>
 <path d="M0,-16 l2,-7 M-6,-14 l-3,-6 M6,-14 l3,-6" stroke="#fffaf0" stroke-width="2.2"/></g></svg>`;
/* ================= 彩蛋（B 舷窗海盜船、C 打呼老水手、D 吊燈搖） ================= */
let eggT={};
function eggShip(x,k){const lA=document.getElementById('roomA');if(!lA||eggT.ship)return true;eggT.ship=1;
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('clip-path',`url(#ph201${k})`);
 g.innerHTML=`<g class="rship" style="transform:translate(${x+70}px,104px)"><g transform="scale(-.7,.7)"><path d="M-30,6 L30,6 L22,18 L-22,18Z" fill="#3a2a22"/><path d="M-2,6 V-38 M14,6 V-28" stroke="#3a2a22" stroke-width="2.4"/><path d="M-2,-36 Q16,-26 -2,-12Z M-2,-10 Q20,-4 -2,4Z" fill="#e8e0d0" stroke-width="1.6"/><path d="M14,-26 Q26,-20 14,-12Z" fill="#e8e0d0" stroke-width="1.4"/><path d="M-2,-38 h-10 v5 h10" fill="#2b2420"/><circle cx="-7" cy="-35.5" r="1.4" fill="#fff" stroke="none"/><circle cx="-14" cy="11" r="1.6" fill="#ffd36a" stroke="none"/><circle cx="-4" cy="11" r="1.6" fill="#ffd36a" stroke="none"/><circle cx="6" cy="11" r="1.6" fill="#ffd36a" stroke="none"/></g></g>`;
 lA.appendChild(g);const sh=g.firstChild;requestAnimationFrame(()=>requestAnimationFrame(()=>{sh.style.transition='transform 3.4s linear';sh.style.transform=`translate(${x-70}px,104px)`}));
 try{H.tone(196,.5,'triangle',.05);H.tone(147,.6,'triangle',.05,.3)}catch(_){}
 setTimeout(()=>H.toast('靠窗的水手：「⋯欸？剛剛外面是不是有一艘船開過去？」',3000),1600);setTimeout(()=>{g.remove();eggT.ship=0},3600);return true}
function eggSleep(){const a=document.getElementById('slp201'),b=document.getElementById('wak201');if(!a||!b||eggT.sleep)return true;eggT.sleep=1;
 a.style.display='none';b.style.display='';try{H.tone(520,.08,'square',.05);H.tone(780,.12,'square',.05,.08)}catch(_){}
 H.toast('打瞌睡的老水手：「呼嚕⋯⋯！誰？誰在叫我？我沒睡！」',3000);
 setTimeout(()=>{a.style.display='';b.style.display='none';eggT.sleep=0},3800);return true}
function eggRock(){if(eggT.rock)return true;eggT.rock=1;document.body.classList.add('q201');const st=document.getElementById('stage');st.classList.remove('rrock');void st.offsetWidth;st.classList.add('rrock');
 try{H.tone(110,.8,'sine',.06,0,80)}catch(_){}H.toast('旁邊的路人：「哇，船在晃！別把我的杯子晃倒啦！」',2800);
 setTimeout(()=>{document.body.classList.remove('q201');st.classList.remove('rrock');eggT.rock=0},2200);return true}

/* ================= 小故事「躲起來的小鸚鵡」（PRD〈6〉、〈13-7〉；11-24 使用者：鸚鵡是被開場那道浪嚇跑的） ================= */
const ACCP={x:1262,y:1010};
function notes(on){const lA=document.getElementById('roomA');if(!lA)return;let g=document.getElementById('notes201');if(g)g.remove();if(!on)return;
 g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='notes201';g.innerHTML=[0,1,2,3].map(k=>`<g transform="translate(${ACCP.x-14+k*10},${ACCP.y-70})"><g class="rnote" style="animation-delay:${k*.35}s">${H.noteM(0,0)}</g></g>`).join('');lA.appendChild(g);
 try{[523,659,784,659,587,698,880,698,523].forEach((q,i)=>H.tone(q,.22,'triangle',.07,i*.24))}catch(_){}setTimeout(()=>notes(false),6000)}
const parrotTo=(x,y,rot,dur)=>{const p=document.getElementById('par201');if(!p)return;p.style.transition=`transform ${dur}s cubic-bezier(.4,-.2,.5,1.2)`;p.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg)`};
const STORY={title:'躲起來的小鸚鵡',who:'調酒師',names:{target:'小鸚鵡',helper:'手風琴水手'},
 hit:{giver:{x:TENDER.x,y:TENDER.y,w:70,h:92},target:{x:NET.x,y:NET.y+50,w:84,h:110},helper:{x:ACCP.x,y:ACCP.y,w:56,h:88}},
 say:['剛剛那道浪一打來，我的鸚鵡嚇得不知道飛到哪去了⋯牠平常都停在吧台上。你能幫我找找牠嗎？',
  '嘎⋯（縮在漁網裡發抖。好像在等一首熟悉的歌⋯）',
  '哈！牠最愛聽這首，我拉一段，保證牠自己出來！',
  '嘎嘎！（跟著音樂搖頭晃腦，從漁網裡鑽出來了）'],
 wrong:{target:st=>st>=4?'小鸚鵡：嘎嘎！（已經鑽出漁網，在上面跳來跳去，等你告訴調酒師）':'小鸚鵡：嘎⋯（縮在漁網裡，怎麼叫都不出來）',helper:'手風琴水手：「喲～嗬～喝一杯再出航～」'},
 after:{target:'漁網空空的，小鸚鵡已經回到吧台的鸚鵡架上了。',helper:'手風琴水手：「牠回去啦！來，再拉一首慶祝！」'},   /* 11-25i 使用者：鸚鵡救出來之後點漁網不要再說有綠色尾巴 */
 act(step){if(step===3)notes(true);if(step===4)parrotTo(NET.x+34,NET.y+26,0,.9)},
 reunion(E,done){parrotTo(PERCH.x,PERCH.y-48,0,1.3);try{H.tone(1600,.08,'square',.04);H.tone(1900,.08,'square',.04,.12)}catch(_){}setTimeout(done,1500)},
 card:()=>`<g transform="translate(112,206) scale(2.5)">${kid({view:'front',skin:SK[1],hair:'#3a2a22',hs:0,hat:HT.cap,shirt:'#f4f1ea',pants:'#2b2420',mood:1,arm:1,plain:1})}</g><g transform="translate(184,150) scale(2.6)">${PARROT}</g>`,
 clover:[{x:650,y:612,where:'左邊牆角的木桶堆旁'},{x:1346,y:618,where:'右邊牆邊的木桶旁'},{x:1268,y:1180,where:'樓梯下面'},{x:700,y:978,where:'左下角的木桶旁'},{x:1050,y:1222,where:'門口的地墊旁'},{x:1355,y:1196,where:'右下角的木桶旁'}],
 bonus:[{x:618,y:1200},{x:1365,y:300},{x:612,y:330},{x:1006,y:298},{x:1366,y:970}],
 /* 11-25h：隱藏幸運草藏在這些桌子、木桶底下（cx,cy＝露出來的位置：桌腳／桶底旁） */
 hosts:[...TABLES.map(([x,y])=>({x,y,r:46,cx:x+26,cy:y+40,name:'這張桌子'})),{x:AW.x,y:AW.y-30,r:46,cx:AW.x+26,cy:AW.y+10,name:'這張桌子'},{x:MT.x,y:MT.y-30,r:46,cx:MT.x+26,cy:MT.y+10,name:'這張桌子'},{x:SL.x,y:SL.y-28,r:46,cx:SL.x+26,cy:SL.y+12,name:'這張桌子'},
  ...[[655,560],[700,575],[1330,575],[655,935],[1338,1150]].map(([x,y])=>({x,y:y-26,r:26,cx:x+20,cy:y+2,name:'這個木桶'}))]};

/* 備料箱最後的樣子：倒扣平放在吧台上，蓋子掉在旁邊 */
function crateDone(){const cr=document.getElementById('crt201');if(!cr)return;cr.classList.remove('shake');cr.classList.add('done');const a=cr.querySelector('.cbox'),b=cr.querySelector('.cflip'),l=cr.querySelector('.clid');if(a)a.style.display='none';if(b)b.style.display='';if(l){l.classList.remove('fly');l.classList.add('down')}}
/* 開場：大浪拍上舷窗 → 整間一晃、燈籠亂晃 → 吧台上的備料箱噴出材料 → 鸚鵡嚇得飛進漁網 */
const INTRO={from:{x:CRATE.x+10,y:CRATE.y-20},
 shake(){document.body.classList.add('q201');const [,,lA]=[0,0,document.getElementById('roomA')];
  if(lA){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='wave201';g.innerHTML=[735,1245].map(x=>`<g transform="translate(${x},104)"><g class="r201wv"><circle r="30" fill="#e8fbff" opacity=".9" stroke="none"/><circle cx="-16" cy="-12" r="14" fill="#ffffff" stroke="none"/><circle cx="18" cy="-8" r="12" fill="#ffffff" stroke="none"/></g></g>`).join('')+`<style>.r201wv{animation:r201wv 1.2s ease-out forwards;transform-origin:0 0}@keyframes r201wv{0%{transform:scale(.2);opacity:0}25%{transform:scale(1.15);opacity:1}100%{transform:scale(.9);opacity:0}}</style>`;lA.appendChild(g);setTimeout(()=>g.remove(),1300)}
  try{H.tone(60,1,'sawtooth',.06,0,40);H.tone(180,.5,'sine',.05,.1,90)}catch(_){}
  {const cr=document.getElementById('crt201');if(cr){cr.classList.remove('done');cr.classList.add('shake');const lid=cr.querySelector('.clid');if(lid)setTimeout(()=>lid.classList.add('fly'),250);setTimeout(()=>crateDone(),900)}}
  const p=document.getElementById('par201');if(p){setTimeout(()=>{p.style.transform=`translate(${NET.x}px,${NET.y}px) rotate(-160deg)`;try{H.tone(1600,.08,'square',.04);H.tone(1900,.08,'square',.04,.1)}catch(_){}},350)}
  setTimeout(()=>document.body.classList.remove('q201'),2300)},
 done(){document.body.classList.remove('q201');crateDone();const p=document.getElementById('par201');if(p){p.style.transition='none';p.style.transform=`translate(${NET.x}px,${NET.y}px) rotate(-160deg)`;void p.getBBox();p.style.transition=''}}};

/* ================= 註冊（room.js） ================= */
H.ROOM.make({n:N,title:'沉船酒館',ings,drinks,guests,
 think:{x:1000,y:150},   /* 酒保的思考雲（在舵輪那一帶，避開最上面的訊息列） */
 zones:[{x:690,y:184,w:170,h:6},{x:1120,y:184,w:167,h:6},{x:700,y:280,w:580,h:12},{x:655,y:410,w:670,h:770}],
 blocks:[{x:TENDER.x-40,y:TENDER.y-90,w:80,h:100},{x:BAR.x-45,y:BAR.y-100,w:90,h:110},{x:BASKET.x-40,y:BASKET.y-80,w:80,h:90},{x:CRATE.x-40,y:CRATE.y-40,w:80,h:50},{x:PERCH.x-20,y:PERCH.y-60,w:40,h:70},
  {x:1285,y:1020,w:100,h:230},{x:910,y:1190,w:160,h:60},
  ...SEATS.map(p=>({x:p.x-40,y:p.y-90,w:80,h:100})),...CROWDP.map(([x,y])=>({x:x-30,y:y-85,w:60,h:92}))],
 tender:TENDER,bar:BAR,seats:SEATS,basket:BASKET,ropeY:ROPEY,decoys:true,personArt,decor,groups:GROUPS,intro:INTRO,
 cupArt:(d,col)=>CUPS[CUPOF[d.id]||'wood'](col||d.col),
 badCol:o=>({honey201:'#5a5a52',blue201:'#8a4a9a',coco201:'#a8743e',oran201:'#c89a60'})[o.ing]||'#8a8a6a',   /* 放錯時飲料變的怪顏色（燈油灰、葡萄紫⋯） */
 face:g=>`<svg viewBox="-29 -80 58 58">${guestArt(g,'sit')}</svg>`,
 badge:BADGE,story:STORY,shared:['ice201'],cap:12,shakes:16,shakeAmp:55,shakeMs:85,   /* 11-25d 使用者：速度再快一倍、斜斜地搖 */   /* 11-25 使用者：要更快才算 */
 /* 速度壓力（2026-11-24i 使用者選 B＋D）：小費門檻（秒，2 種／3 種材料的杯子：3 枚／2 枚，再慢 1 枚）；排隊：每 14 秒門口進來一位，最多 8 位 */
 tipTimes:{2:[25,45],3:[35,60]},queueEvery:14,queueMax:15,door:{x:990,y:1200},   /* 11-24k 使用者：排隊最多 15 人 */
 queue:[[1062,488],[1228,500],[1004,528],[1276,540],[1112,548],[1170,566],[956,568],[1236,580],[900,505],[1050,592],[872,560],[1120,602],[990,612],[1296,604],[836,522]].map(([x,y])=>({x,y})),
 crowd:Array.from({length:15},(_,k)=>k).map(k=>({crowd:true,k:k+12,v:k%3?'bq':'back'})),
 lines:{open:'剛剛那道浪，把備料撒滿了船艙，連我的鸚鵡都嚇得飛走了⋯幫我把材料找回來吧，我把故事調進杯子裡。',next:'下一位旅人到了，看看他想要什麼。',
  redo:'看來海風把東西吹錯了地方⋯我們重新來一杯。',idle:'別急，海還很長，夜也很長。',
  wrongIng:t=>`這杯怎麼有${t.name}？這不是我點的啦！`,cheer:'為了寶藏和朋友——乾杯！（全場：乾杯！）',perfect:'一滴都沒有放錯。今晚的海，會記得你。'},
 how:'<div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>找到材料按住<br>拖進雪克杯</div><div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10l-1.5 16h-7z"/><path d="M7.5 9h9"/></svg>湊滿一杯<br>送給客人</div><div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg>放錯了沒關係<br>重做一杯</div>',
 rule:'酒保頭上的雲寫著每樣材料要幾個（冰塊也要找）。放齊了按「搖一搖」，上下用力搖到冰晶全亮再上桌。放錯了要等客人喝了才知道，沒關係，重做一杯就好。',
 homeBtn:'划船回海島港口',homeNote:'沉船酒館的燈，每晚都亮著'});

/* ================= 入口：第 5 關海島港口西南小島（茅屋旁的沙灘）＋過場 RIDES.boat201 =================
   使用者選（PRD〈2〉）：船夫 C 沉船酒館的小服務生（白襯衫＋圍裙＋紅領結＋綠色平頂鴨舌帽，提著燈）、小船 D 船頭鸚鵡雕像＋提燈桿、
   遠方沉船 A 斜插在礁石上的大船（兩根破帆桅杆、窗戶亮燈）、過場 D 鸚鵡飛在前面帶路（往左＝西南，黃昏→夜晚→沉船燈火）。
   開放：去過綠島（14）或海底世界（16），而且海島港口 2 星（測試模式一直開）。點小服務生或小船 →「要搭小船去嗎？」→ H.goLevel(201,1)。 */
(function(){
const NSv='http://www.w3.org/2000/svg';
const WAIT={x:640,y:1846},BOAT={x:578,y:1888},WRECK={x:640,y:2016};
(H.RESERVE[5]||(H.RESERVE[5]=[])).push([WAIT.x,WAIT.y,60,80],[BOAT.x,BOAT.y,110,50],[WRECK.x,WRECK.y,130,90]);
const open5=()=>{if(H.testOn&&H.testOn())return true;try{const P=H.prog();return (P.found.includes(14)||P.found.includes(16))&&(+localStorage.getItem('townhunt-stars-L5')||0)>=2}catch(_){return false}};
const been=()=>{try{return JSON.parse(localStorage.getItem('townhunt-been')||'[]').includes(N)||!!localStorage.getItem('townhunt-best-L'+N)}catch(_){return false}};
const APRON=`<path d="M-4.2,-17.4 H4.2 V-12 H-4.2Z M-7,-12 H7 L7.8,-3.2 Q0,-1.4 -7.8,-3.2Z" fill="#efe4cc" stroke-width="1.3"/><path d="M-4.2,-17.4 L-6.5,-18.6 M4.2,-17.4 L6.5,-18.6" stroke-width="1" fill="none"/>`;
const LANT=(gid)=>`<g><circle cy="9" r="20" fill="url(#${gid})" stroke="none"/><path d="M0,0 V3" stroke-width="1.4"/><path d="M-4,3 H4 L5,5 H-5Z" fill="#3a2a1c" stroke-width="1"/><path d="M-4.5,5 Q-6,10 -4,14 H4 Q6,10 4.5,5Z" fill="#fff2b0" stroke-width="1.3"/><circle cy="9.5" r="1.8" fill="#ffffff" stroke="none" class="fl201"/><path d="M-4,14 H4 L3,16 H-3Z" fill="#3a2a1c" stroke-width="1"/></g>`;
const GLOWDEF=gid=>`<radialGradient id="${gid}"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".75"/><stop offset=".5" stop-color="#ffd36a" stop-opacity=".25"/><stop offset="1" stop-color="#ffd36a" stop-opacity="0"/></radialGradient>`;
/* 小服務生（舉起右手提著燈） */
const waiter=(v,o={})=>{let k=kid({view:v||'front',pose:o.pose||'stand',skin:SK[0],hair:'#5a3424',hs:0,hat:HT.capG,shirt:'#f8f6ee',pants:'#3a3a40',mood:o.mood??0,arm:o.arm??1,plain:1});return dress(k,APRON+BOW(v||'front'))};
/* 船頭有鸚鵡雕像、船尾有提燈桿的小划艇（側面，船頭朝左） */
const boatArt=gid=>`<g><path d="M-46,-14 Q-40,4 -20,8 H30 Q42,4 44,-12 Z" fill="#8a5a32"/><path d="M-44,-11 Q-38,0 -20,3 H30 Q40,0 42,-10" fill="none" stroke="#c8945a" stroke-width="2.4"/><path d="M-46,-14 H44" stroke-width="2.4"/>
 <path d="M-30,-14 V-10 M-8,-14 V-10 M14,-14 V-10" stroke="#5a3a1c" stroke-width="2"/>
 <g transform="translate(-50,-22) scale(-.62,.62)">${PARROT}</g>
 <path d="M38,-14 V-52 Q38,-56 32,-56" fill="none" stroke="#5a3a1c" stroke-width="2.6"/><g transform="translate(32,-56)">${LANT(gid)}</g></g>`;
/* 遠方擱淺在礁石上的沉船（兩根破桅杆、窗戶亮燈） */
const wreckArt=gid=>`<g><ellipse cx="0" cy="-10" rx="70" ry="40" fill="url(#${gid})" stroke="none" opacity=".7"/>
 <path d="M-56,6 Q-40,-8 -20,-2 Q0,-10 20,-2 Q44,-8 58,6Z" fill="#5a6a70"/>
 <g transform="rotate(-14)"><path d="M-44,-6 Q-40,10 -20,12 H30 Q44,8 48,-8 L46,-18 H-46Z" fill="#4a3a30"/><path d="M-46,-18 H46" stroke-width="2"/>
  ${[-30,-14,2,18,32].map(x=>`<rect x="${x}" y="-12" width="7" height="6" rx="1.5" fill="#ffd96a" stroke-width="1.2"/>`).join('')}
  <path d="M-16,-18 V-58 M-16,-48 L-6,-44 M14,-18 V-46" stroke-width="2.4" fill="none"/><path d="M-16,-56 Q-4,-50 -14,-40Z" fill="#cfc6b0" stroke-width="1.2"/><path d="M14,-44 Q24,-38 16,-30Z" fill="#cfc6b0" stroke-width="1.2"/></g></g>`;
function layer(){let lo=document.getElementById('bar201L');if(!lo){const il=document.getElementById('itemsL');lo=document.createElementNS(NSv,'g');lo.id='bar201L';['stroke','stroke-width','stroke-linejoin','stroke-linecap'].forEach(a=>lo.setAttribute(a,il.getAttribute(a)));il.parentNode.insertBefore(lo,il)}return lo}
function draw(){const lo=layer();
 lo.innerHTML=`<defs>${GLOWDEF('lgE201')}</defs><style>.bob201{animation:bob201 2.6s ease-in-out infinite}@keyframes bob201{50%{transform:translateY(2.5px) rotate(1.2deg)}}.fl201{animation:fl201 1.6s ease-in-out infinite}@keyframes fl201{50%{opacity:.55}}</style>
  <g transform="translate(${WRECK.x},${WRECK.y}) scale(.75)">${wreckArt('lgE201')}</g>
  <g transform="translate(${BOAT.x},${BOAT.y})"><g class="bob201"><path d="M-52,10 Q0,16 52,10" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>${boatArt('lgE201')}</g></g>
  <g transform="translate(${WAIT.x},${WAIT.y}) scale(1.1)"><g class="an a-lean" style="--d:3.4s">${waiter('front')}</g><g transform="translate(21,-24)">${LANT('lgE201')}</g>${been()?'':`<g class="qbob">${H.bubble(-6,-74,'dots')}</g>`}</g>`}
H.NGHOOKS.push(sc=>{const lo=document.getElementById('bar201L');if(lo)lo.innerHTML='';if(sc!==5||!open5()||!LEVELS[N])return;draw()});
/* 「要搭小船去嗎？」 */
const ov=document.createElement('div');ov.className='overlay hide';ov.id='bar201Ov';document.body.appendChild(ov);
let pausedAt=0;const pause=()=>{if(pausedAt)return;pausedAt=performance.now();H.clockHold()},resume=()=>{const g=H.game();if(pausedAt&&g.running)g.t0+=performance.now()-pausedAt;pausedAt=0;H.clockRun(false)};
function ask(){pause();const can=!H.canDiscover||H.canDiscover(N);const pv=`<div style="width:120px;margin:0 auto 8px;border:2px solid #2b2420;border-radius:10px;overflow:hidden">${barPreview()}</div>`;
 if(!can){ov.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center">${pv}<b style="font-size:21px;display:block;margin-bottom:6px">明天再出發吧</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">今天已經發現兩個新地方了，腳有點痠⋯<br>新的冒險明天再出發吧！走過的地方隨時都能回去玩。</p><button class="pbtn" id="b201ok">好</button></div>`;
  ov.classList.remove('hide');ov.querySelector('#b201ok').onclick=()=>{ov.classList.add('hide');resume()};return}
 const again=been();
 ov.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center">${pv}<b style="font-size:21px;display:block;margin-bottom:6px">${again?'要再去沉船酒館嗎？':'要搭小船去海上的酒館嗎？'}</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">${again?'小服務生：今晚的客人也好多，調酒師在等你喔！':'小服務生：看到海上那艘亮著燈的沉船了嗎？<br>那是我們的酒館！今晚好忙⋯你可以來幫忙嗎？'}</p><button class="pbtn" id="b201go">🏮 搭提燈小船出發</button><div style="display:flex;margin-top:10px"><button class="sbtn" id="b201wait" style="flex:1">下次再去</button></div></div>`;
 ov.classList.remove('hide');
 ov.querySelector('#b201go').onclick=()=>{ov.classList.add('hide');pausedAt=0;H.goLevel(N,1)};
 ov.querySelector('#b201wait').onclick=()=>{ov.classList.add('hide');resume();H.toast('小服務生：好喔～想來的時候，我都在這片沙灘等你！',2600)}}
const prevTap=H.TAPHOOKS[5];
H.TAPHOOKS[5]=(x,y)=>{if(H.scene()===5&&open5()&&document.getElementById('bar201L')&&((Math.abs(x-WAIT.x)<30&&y>WAIT.y-80&&y<WAIT.y+10)||(Math.abs(x-BOAT.x)<52&&y>BOAT.y-60&&y<BOAT.y+14))){
  try{H.tone(660,.08,'triangle',.06);H.tone(784,.1,'triangle',.05,.08)}catch(_){}setTimeout(ask,250);return true}
 return prevTap?prevTap(x,y):false};

/* 飛行中的小鸚鵡（側面朝左：頭在左、尾巴在右、翅膀上下拍） */
const FLYP=`<path d="M10,1 L34,8 L33,12 L10,5Z" fill="#3a6ad0"/><path d="M8,0 L30,0 L29,4 L8,4Z" fill="#2f8a4a"/><ellipse cx="0" cy="0" rx="13" ry="7" fill="#3fae5a"/><circle cx="-12" cy="-4" r="6.5" fill="#46b860"/><path d="M-18,-6 Q-12,-13 -6,-7 Q-12,-8 -18,-6Z" fill="#c4302a"/><path d="M-6,-7 l5,-2 l-2,4Z" fill="#c4302a" stroke-width="1"/><path d="M-18,-5 Q-24,-3 -22,2 Q-20,0 -17,-1Z" fill="#e8d8b0" stroke-width="1.2"/><circle cx="-14" cy="-5" r="1.4" fill="${OL}" stroke="none"/><path class="wg201" d="M-2,-4 Q2,-24 16,-26 Q12,-12 6,-3Z" fill="#2f8a4a"/><path d="M-2,6 L-4,10 M3,6 L2,10" stroke="#7a7a7a" stroke-width="1.4"/>`;
/* 預覽圖（120×84）：夜晚的海、月亮、亮著燈的沉船 */
function barPreview(){return `<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><defs>${GLOWDEF('lgP201')}</defs><rect width="120" height="84" fill="#203a52"/><rect y="46" width="120" height="38" fill="#174256"/><circle cx="96" cy="18" r="7" fill="#fff6d8"/><circle cx="99" cy="16" r="6" fill="#203a52"/>
 <g stroke="#2b2420" stroke-width="1.6" stroke-linejoin="round"><g transform="translate(58,56) scale(.62)">${wreckArt('lgP201')}</g></g><path d="M0,66 q10,-4 20,0 t20,0 t20,0 t20,0 t20,0 t20,0" fill="none" stroke="#6ab8c0" stroke-width="1.2"/></svg>`}
if(H.NEXTINFO[N]&&!H.NEXTINFO[N].pv)H.NEXTINFO[N].pv=barPreview;H.barPreview201=barPreview;

/* 過場：提燈小船往左（西南）划，鸚鵡飛在前面帶路；天色黃昏 → 夜晚，最後遠方沉船的窗戶一盞盞亮起來。
   照 11-21w 的做法：天空、遠景、海浪、船分成幾張 <svg> 疊起來，動畫做在 <svg> 元素或外層 g 上。 */
H.RIDES.boat201={text:'跟著鸚鵡，划向海上亮著燈的沉船⋯',every:700,tick:k=>H.tone(k%2?330:294,.14,'sine',.035),svg:()=>{
 const VB='viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"',GS=`stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
 let s=`<style>
@keyframes nt201{0%{opacity:0}70%{opacity:1}100%{opacity:1}}#ride svg.nt201{animation:nt201 4s ease-in forwards}
@keyframes wk201{0%{transform:translate(-120px,0) scale(.7)}100%{transform:translate(0,0) scale(1.15)}}.wk201{animation:wk201 4.2s ease-out forwards;transform-box:fill-box;transform-origin:50% 100%}
@keyframes wl201{0%,55%{opacity:0}100%{opacity:1}}.wl201{animation:wl201 4.2s ease-in forwards}
@keyframes wv201b{from{transform:translateX(-80px)}to{transform:translateX(0)}}.wv201b{animation:wv201b 1.6s linear infinite}
@keyframes wv201c{from{transform:translateX(-80px)}to{transform:translateX(0)}}.wv201c{animation:wv201c 1s linear infinite}
@keyframes bt201{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(5px) rotate(1.5deg)}}.bt201{animation:bt201 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 80%}
@keyframes pf201{0%,100%{transform:translate(0,0)}50%{transform:translate(-6px,-10px)}}.pf201{animation:pf201 1.2s ease-in-out infinite}
@keyframes wg201{0%,100%{transform:rotate(-25deg)}50%{transform:rotate(30deg)}}.wg201{animation:wg201 .32s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 100%}
@keyframes st201{0%,40%{opacity:0}100%{opacity:.9}}.st201{animation:st201 4.2s ease-in forwards}
</style>`;
 /* 天空：黃昏 */
 s+=`<svg ${VB}><defs><linearGradient id="dk201" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e88a6a"/><stop offset=".55" stop-color="#f4c27a"/><stop offset="1" stop-color="#f8dca0"/></linearGradient></defs><rect width="400" height="330" fill="url(#dk201)"/><circle cx="330" cy="290" r="34" fill="#ffd48a" opacity=".8"/></svg>`;
 /* 天空：夜晚（慢慢蓋上來）＋月亮、星星 */
 s+=`<svg class="nt201" ${VB}><defs><linearGradient id="nk201" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#132a48"/><stop offset="1" stop-color="#2f5a6e"/></linearGradient></defs><rect width="400" height="330" fill="url(#nk201)"/><circle cx="300" cy="80" r="22" fill="#fff6d8"/><circle cx="310" cy="72" r="20" fill="#203a5e"/>
  <g class="st201" fill="#fff">${[[40,60],[90,30],[150,90],[210,40],[250,120],[360,150],[60,170],[180,190],[120,240]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}</g></svg>`;
 /* 海（夜晚的顏色也慢慢蓋上） */
 s+=`<svg ${VB}><rect y="320" width="400" height="280" fill="#3a8a9a"/><rect y="320" width="400" height="280" fill="#174256" class="nt201" style="animation:nt201 4s ease-in forwards"/></svg>`;
 /* 遠方的沉船（從左邊海平線慢慢變大），窗戶最後亮起來 */
 s+=`<svg ${VB}><defs>${GLOWDEF('lgR201')}</defs><g transform="translate(90,330)"><g class="wk201"><g ${GS}><g transform="scale(.9)">${wreckArt('lgR201').replace(/fill="#ffd96a"/g,'fill="#3a3a3a"')}</g><g class="wl201"><g transform="scale(.9)">${wreckArt('lgR201')}</g></g></g></g></g></svg>`;
 /* 海浪（和前進方向平行的橫線，往右流＝船往左走） */
 s+=`<svg ${VB}><g fill="none" stroke="#bfe8ec" stroke-linecap="round">`+[[350,1.4,.5,'wv201b'],[380,1.6,.6,'wv201b'],[420,2,.7,'wv201c'],[480,2.4,.8,'wv201c'],[550,2.8,.85,'wv201c']].map(([y,w,o,c])=>`<g class="${c}" opacity="${o}">${Array.from({length:8},(_,i)=>`<path d="M${i*80-40},${y} q12,-5 24,0 t24,0" stroke-width="${w}"/>`).join('')}</g>`).join('')+`</g></svg>`;
 /* 小船（小服務生划船，船尾提燈）＋前面帶路的鸚鵡 */
 s+=`<svg ${VB}><defs>${GLOWDEF('lgB201')}</defs><g ${GS}><g transform="translate(225,470) scale(2.1)"><g class="bt201">
   <g transform="translate(4,-12)">${waiter('side',{arm:1,pose:'sit'})}</g>${boatArt('lgB201')}<path d="M-6,-24 L-24,8" stroke="#a8763e" stroke-width="2.4"/></g></g>
  <g transform="translate(96,360)"><g class="pf201"><g transform="scale(1.6)">${FLYP}</g></g></g></g></svg>`;
 return s}};
H.dbg.bar201={WAIT,BOAT,WRECK,ask,open5,draw};
})();
})();
