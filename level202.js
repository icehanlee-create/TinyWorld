/* 奇幻小鎮大搜查．室內小關卡：晚宴後廚（202）
   2026-11-25 起。玩法引擎在 room.js（H.ROOM.make）；這裡放資料（食材、干擾物、菜、點菜的人、台詞）、場景、人物、料理動作。
   流程：開場主廚撞翻食材架 → 找食材拖進木盆 → 按「攪拌／翻炒／揉麵」做料理動作 → 主廚試吃（放錯就吐出來、重做）
        → 對了：盤子送到出菜口（揉麵的菜先進麵包窯烤）、侍者從窗口接走 → 三道都上桌＝過關（回奇幻晚宴）。
   使用者選定（《交接-進行中》C）：一局 3 道菜（攪拌、翻炒、揉麵各一道），叫菜 4C（出菜口小窗＋上方夾單＋侍者伸手接菜，主廚頭上對話框畫這道菜）、
   場景 1B＋佈置 D（上半工作區、左邊＋下方儲藏）、器具 2D 大木盆、角色 k7（主廚 D 女主廚紅圍裙、學徒 D、侍者 C、火精靈 D）、
   小故事「火精靈躲進爐灶」、幫手小學徒（提示時跑去指）、彩蛋：銅鍋敲音階、主廚試吃打噴嚏（胡椒罐）。
   入口：第 20 關奇幻晚宴後廚西南角的新小門（女主廚擦汗、門裡冒蒸氣），寫在這個檔案最後面。 */
(function(){
const H=window.TH;if(!H||!H.ROOM)return;
const N=202;
const {f,OL,SCENES,SCREG,DENS,TARGET,LEVELS,ART,SCENE_IMPL,HERE,MAPNODES,kid,shade}=H;
const NSv='http://www.w3.org/2000/svg';
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ================= 場景範圍（照沉船酒館：直式一個畫面） ================= */
const SC={x0:600,x1:1380,y1:1240,c:[990,620]};
SCENES[N]=SC;SCREG[N]=[];DENS[N]=1;TARGET[N]=0;
H.SKYC[N]='#3a2c25';H.SKYY[N]=0;H.EDGEM[N]='';H.EDGED[N]='';
if(H.FOGFN)H.FOGFN[N]=({X0,X1,Y1})=>`<path d="M-6000,-4000 H8800 V5800 H-6000Z M${X0},0 V${Y1} H${X1} V0Z" fill="#2a201b" fill-rule="evenodd" stroke="none"/>`;
HERE[N]=HERE[20]||HERE[18]||[100,198];
if(!MAPNODES.some(m=>m.n===N)){const m=MAPNODES.find(m=>m.n===20)||{x:100,y:198};MAPNODES.push({n:N,x:m.x,y:m.y,ic:'🍲',name:'晚宴後廚'})}

/* ================= 食材＋干擾物（選項圖 k4／k5／k6，使用者選定；畫在 ±20 內，最長邊約 34） ================= */
const S=(d,c,w=1.6)=>`<path d="${d}" fill="${c}" stroke-width="${w}"/>`;
const C_=(x,y,r,c,w=1.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke-width="${w}"/>`;
const E_=(x,y,rx,ry,c,w=1.6)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke-width="${w}"/>`;
const L=(d,c,w=1.3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const dots=(P,r,c)=>P.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="none"/>`).join('');
const bone=(d,w=3.4)=>L(d,OL,w+2.4)+L(d,'#f4ead6',w);
const jar=(c,lid,lab)=>S('M-10,-6 Q-11,14 0,14 Q11,14 10,-6Z',c)+S('M-11,-11 H11 V-6 H-11Z',lid,1.4)+(lab?S('M-6,2 H6 V8 H-6Z',lab,1.1):'');
const sack=(c,mark)=>S('M-12,14 Q-14,-4 -8,-10 L-10,-15 H10 L8,-10 Q14,-4 12,14Z',c)+L('M-9,-10 H9','#8a6a3a',1.8)+mark;
const IA={
 pump202:S('M-16,4 Q-18,-12 -6,-12 Q0,-15 6,-12 Q18,-12 16,4 Q14,14 0,14 Q-14,14 -16,4Z','#e8862e')+L('M-6,-12 Q-9,0 -6,13 M6,-12 Q9,0 6,13','#c0601a',1.4)+S('M-1,-13 L1,-19 L4,-18 L2,-12Z','#5a7a2a',1.3),
 pump202d:C_(0,0,15,'#e8862e')+L('M-12,-6 Q0,-14 12,-6 M-14,2 Q0,-8 14,2 M-11,9 Q0,2 11,9 M-6,-13 Q4,0 -2,14','#00000033',1.3)+L('M12,8 Q20,14 16,20','#e8862e',2),
 onion202:S('M0,-18 Q4,-12 12,-4 Q16,6 8,13 Q0,16 -8,13 Q-16,6 -12,-4 Q-4,-12 0,-18Z','#d9a560')+L('M0,-16 Q-6,0 -2,14 M0,-16 Q6,0 2,14','#b07a3a')+L('M-3,14 l-2,4 M0,15 v4 M3,14 l2,4','#c8b090'),
 onion202d:S('M0,-14 Q8,-6 10,4 Q10,13 0,14 Q-10,13 -10,4 Q-8,-6 0,-14Z','#a8703f')+L('M0,-14 V-20','#6a9a4a',2.4)+L('M-4,14 q-2,4 -5,5 M0,14 v6 M4,14 q2,4 5,5','#c8b090'),
 butter202:S('M-16,-2 L-6,-10 H16 L6,-2Z','#fbe7a0')+S('M-16,-2 H6 V10 H-16Z','#f6d872')+S('M6,-2 L16,-10 V2 L6,10Z','#e8c058')+L('M-12,2 h12','#fff6',1.6),
 butter202d:S('M-15,-4 Q-15,-11 -8,-11 H8 Q15,-11 15,-4 V4 Q15,11 8,11 H-8 Q-15,11 -15,4Z','#f6d872')+C_(-6,-14,3,'#fbfbfb',1)+C_(2,-17,2.2,'#fbfbfb',1)+C_(9,-14,2.6,'#fbfbfb',1),
 milk202:S('M-8,-12 H8 L10,-4 V12 Q10,15 7,15 H-7 Q-10,15 -10,12 V-4Z','#fbfbf6')+S('M-6,-18 H6 V-12 H-6Z','#cfd8e0')+S('M-10,0 H10 V8 H-10Z','#7aa8d8',1.2),
 milk202d:S('M-4,-16 H4 V-10 Q12,-4 11,6 Q10,15 0,15 Q-10,15 -11,6 Q-12,-4 -4,-10Z','#fbfbf6')+L('M-8,4 q4,-4 8,0 q4,4 8,0','#7aa8d8',1.4),
 beef202:S('M-16,-2 Q-16,-12 -4,-12 Q10,-14 15,-4 Q18,6 8,11 Q-4,15 -12,9 Q-17,5 -16,-2Z','#c44a3e')+L('M-8,-4 Q0,-8 8,-2 M-6,4 Q2,0 10,4','#f0c0b0',1.8),
 beef202d:S('M-16,0 Q-14,-12 4,-11 Q16,-10 16,0 Q14,11 0,11 Q-14,10 -16,0Z','#f08a6a')+L('M-8,-9 Q-4,0 -8,9 M0,-10 Q4,0 0,10 M8,-9 Q12,0 8,9','#fcd0b8',1.8),
 carrot202:S('M-14,10 Q-12,6 8,-10 Q13,-13 14,-8 Q12,-4 -10,13 Q-15,14 -14,10Z','#ee8a2a')+L('M-4,0 l4,3 M2,-5 l3,3','#c0601a')+S('M12,-10 l3,-9 l2,8 l6,-3 l-5,7Z','#5a9a3a',1.2),
 carrot202d:S('M-14,10 Q-6,-2 8,-8 Q14,-10 14,-6 Q12,0 -10,13 Q-15,14 -14,10Z','#d8302a')+S('M12,-8 l4,-6 l2,3Z','#4a8a3a',1.1),
 potato202:S('M-15,0 Q-16,-11 -2,-12 Q14,-13 15,-2 Q16,10 2,12 Q-14,13 -15,0Z','#c99a5a')+dots([[-6,-4],[5,-6],[2,4],[-8,5]],1.2,'#8a6a3a'),
 potato202d:S('M-15,0 Q-15,-11 0,-11 Q15,-11 15,0 Q15,11 0,11 Q-15,11 -15,0Z','#8a6a3a')+[[-6,-3],[4,-5],[0,4],[8,3],[-8,5]].map(([x,y])=>`<path d="M${x},${y} l1.5,-1.5" stroke="#5a4020" stroke-width="1"/>`).join(''),
 mush202:S('M-15,-1 Q-15,-15 0,-15 Q15,-15 15,-1Z','#b07a4a')+S('M-5,-1 V11 Q0,14 5,11 V-1Z','#f1e6cc')+C_(-6,-8,2,'#e8d0a8',1)+C_(5,-10,1.6,'#e8d0a8',1),
 mush202d:S('M-15,0 Q-15,-14 0,-14 Q15,-14 15,0Z','#d89a4a')+S('M-5,0 V11 Q0,14 5,11 V0Z','#f4e2b8')+dots([[-6,-7],[5,-8],[0,-4]],1.6,'#7a4a2a'),
 tom202:C_(0,2,14,'#d8423a')+L('M-6,-4 q3,-3 6,-2','#ff9a8a',1.6)+S('M0,-12 l-6,-3 l4,4 l-5,2 l6,0 l1,4 l2,-4 l6,1 l-5,-3 l4,-4Z','#4a8a3a',1),
 tom202d:C_(0,3,13,'#d8423a')+S('M-4,-12 H4 V-8 H-4Z','#e0b44a',1.2)+L('M0,-12 V-18','#8a6a3a',1.2)+L('M-6,-2 q3,-4 7,-3','#ffffffaa',2)+L('M-12,5 Q0,10 12,5','#f0c040',1.6),
 herb202:L('M0,14 L-6,-12 M0,14 L0,-15 M0,14 L6,-12','#4a7a3a',1.8)+[[-6,-12],[0,-15],[6,-12],[-4,-4],[4,-5],[0,-6]].map(([x,y])=>E_(x,y,3,5,'#6aaa4a',1)).join('')+S('M-4,6 H4 V10 H-4Z','#c4573a',1.2),
 herb202d:L('M-4,14 L-6,-6 M0,14 V-8 M4,14 L6,-6','#8ac85a',3.4)+[[-6,-8],[0,-11],[6,-8]].map(([x,y])=>E_(x,y,4,4,'#5aa03a',1)).join(''),
 garl202:S('M0,-15 Q4,-8 12,-2 Q15,8 6,12 Q0,14 -6,12 Q-15,8 -12,-2 Q-4,-8 0,-15Z','#f6f0e2')+L('M0,-13 Q-4,0 -1,12 M0,-13 Q5,0 2,12 M-6,-6 Q-10,4 -6,11','#cfc4ae'),
 garl202d:S('M0,12 L-14,-4 Q-10,-14 0,-14 Q10,-14 14,-4Z','#f6f0e2')+L('M0,12 L-8,-10 M0,12 L0,-13 M0,12 L8,-10','#cfc4ae')+S('M-4,12 H4 V15 H-4Z','#e8dcc4',1.2),
 chick202:S('M-14,10 Q-18,-6 -4,-12 Q8,-16 10,-6 Q10,2 2,6 L6,10Z','#c9823a')+L('M-8,-4 q4,-4 10,-3','#e8b070',1.8)+bone('M2,6 L10,12',2.4)+C_(11,13,2.4,'#f4ead6',1.2)+C_(13,10,2.4,'#f4ead6',1.2),
 chick202d:bone('M-2,-4 L8,-16',2.8)+bone('M6,0 L16,-12',2.8)+S('M-16,6 Q-16,-6 -4,-6 L10,-2 Q14,4 8,10 Q-4,14 -16,6Z','#b0603a')+L('M-10,2 q6,-3 12,0','#e09060',1.6)+L('M-2,-4 L4,8','#8a3a20',1.2),
 honey202:S('M-11,-6 Q-12,14 0,14 Q12,14 11,-6Z','#e8a828')+S('M-12,-10 H12 V-6 H-12Z','#e8dcc4',1.4)+S('M-8,-14 H8 V-10 H-8Z','#c4573a',1.2)+S('M-6,2 H6 V8 H-6Z','#fbf3d8',1.1),
 honey202d:jar('#d8b028','#7aa04a','#fbf3d8'),
 pea202:S('M-16,6 Q-10,-10 14,-10 Q18,-8 14,-4 Q0,10 -16,6Z','#6aaa4a')+[[-6,0],[0,-3],[6,-6]].map(([x,y])=>C_(x,y,3,'#8ac85a',1)).join('')+L('M14,-10 q4,-4 2,-8','#4a8a3a',1.4),
 pea202d:S('M-14,6 Q-14,-2 -6,-2 Q-6,-8 2,-6 Q4,-12 12,-8 Q16,-2 8,2 Q4,8 -4,6 Q-10,12 -14,6Z','#7ab04a')+L('M-10,4 l1,-1 M0,0 l1,-1 M8,-4 l1,-1','#5a8a3a',1.4),
 flour202:S('M-12,14 Q-14,-4 -8,-10 L-10,-15 H10 L8,-10 Q14,-4 12,14Z','#efe6d2')+L('M-9,-10 H9','#8a6a3a',1.8)+`<path d="M-5,2 L0,-4 L5,2 L0,8Z" fill="#d8c8a0" stroke="none"/>`+C_(6,-16,3,'#fbfaf6',1),
 flour202d:sack('#f4f0ea',`<rect x="-4" y="-2" width="8" height="8" fill="#fff" stroke-width="1"/>`),
 egg202:S('M0,-15 Q11,-14 11,2 Q10,14 0,14 Q-10,14 -11,2 Q-11,-14 0,-15Z','#f6ecd8')+L('M-5,-6 q2,-4 5,-5','#fff',1.8),
 egg202d:S('M0,-15 Q11,-14 11,2 Q10,14 0,14 Q-10,14 -11,2 Q-11,-14 0,-15Z','#f8f0e0')+L('M-10,0 l4,-3 l4,3 l4,-3 l4,3 l4,-3','#e0c890',1.4),
 apple202:S('M0,-8 Q10,-16 14,-4 Q16,10 6,14 Q0,12 -6,14 Q-16,10 -14,-4 Q-10,-16 0,-8Z','#d8423a')+L('M0,-8 Q1,-14 3,-16','#6a4a2a',1.8)+S('M3,-14 Q10,-18 10,-12 Q6,-10 3,-14Z','#5a9a3a',1.1)+L('M-8,-4 q2,-3 5,-3','#ff9a8a',1.6),
 apple202d:S('M0,-10 Q12,-14 14,0 Q14,13 0,14 Q-14,13 -14,0 Q-12,-14 0,-10Z','#f0906a')+L('M0,-10 Q-3,2 0,14','#d06a4a',1.2)+S('M0,-10 Q4,-16 10,-14 Q6,-9 0,-10Z','#5a9a3a',1),
 chee202:S('M-16,8 L-16,-2 L14,-12 L16,-4 V8Z','#f4c84a')+S('M-16,-2 L14,-12 L16,-4Z','#f9dc78',1.4)+C_(-6,3,2.4,'#e0a830',1)+C_(6,4,1.8,'#e0a830',1)+C_(10,-4,1.4,'#e0a830',1),
 chee202d:S('M-15,-8 H15 V10 H-15Z','#f4d84a')+S('M-15,-8 H15 V-3 H-15Z','#5a9a4a',1.2)+dots([[-8,3],[0,6],[8,2],[-3,0],[6,7]],1.5,'#d8b830')};
/* [id, 名稱, 短名, 顏色, [干擾物名稱, 主廚吐出來時說的話, 干擾物顏色]] */
const ING=[
 ['pump202','南瓜','南瓜','#e8862e',['橘色毛線球','這南瓜⋯怎麼越嚼越長，還一直掉毛線？','#e8862e']],
 ['onion202','洋蔥','洋蔥','#d9a560',['鬱金香球根','這顆洋蔥種下去，大概會開花吧！','#a8703f']],
 ['butter202','奶油','奶油','#f6d872',['黃色肥皂','噗噗噗——嘴巴在冒泡泡！','#f6d872']],
 ['milk202','牛奶','牛奶','#fbfbf6',['白色小花瓶','牛奶倒不出來，裡面還插著一朵花？','#e8eef0']],
 ['beef202','牛肉','牛肉','#c44a3e',['鮭魚排','這牛肉怎麼有大海的味道？','#f08a6a']],
 ['carrot202','胡蘿蔔','胡蘿蔔','#ee8a2a',['紅辣椒','辣辣辣辣！這根不是胡蘿蔔！','#d8302a']],
 ['potato202','馬鈴薯','馬鈴薯','#c99a5a',['奇異果','馬鈴薯怎麼毛毛的、還酸酸的？','#8a6a3a']],
 ['mush202','蘑菇','蘑菇','#b07a4a',['香菇造型餅乾','甜的蘑菇？⋯原來是一塊餅乾！','#d89a4a']],
 ['tom202','番茄','番茄','#d8423a',['紅色玻璃彩球','這顆番茄硬得跟玻璃一樣！','#d8423a']],
 ['herb202','香草束','香草','#6aaa4a',['芹菜','這香草束⋯咬起來怎麼喀滋喀滋的？','#8ac85a']],
 ['garl202','蒜頭','蒜頭','#f6f0e2',['白色貝殼','蒜頭裡面⋯聽得到海浪聲？','#f0e6d2']],
 ['chick202','雞腿','雞腿','#c9823a',['法式羊小排','這雞肉怎麼咩咩叫？','#b0603a']],
 ['honey202','蜂蜜','蜂蜜','#e8a828',['芥末醬罐','嗆嗆嗆！這不是蜂蜜啦！','#d8b028']],
 ['pea202','豌豆莢','豌豆','#6aaa4a',['毛豆','豌豆莢怎麼毛茸茸的？','#7ab04a']],
 ['flour202','麵粉袋','麵粉','#efe6d2',['糖袋','麵團怎麼變得又甜又黏⋯這是糖！','#f8f6f0']],
 ['egg202','雞蛋','雞蛋','#f6ecd8',['白巧克力蛋','這顆蛋敲不破，還甜甜的？','#f8f0e0']],
 ['apple202','蘋果','蘋果','#d8423a',['桃子','這蘋果軟軟的、毛毛的？','#f0906a']],
 ['chee202','起司','起司','#f4c84a',['黃色海綿','這起司⋯吸滿了湯汁！','#f4d84a']]];
const ings=ING.map(([id,name,short,col,[dname,line,dcol]])=>{ART[id]=IA[id];ART[id+'d']=IA[id+'d'];return {id,name,short,col,decoy:{id:id+'d',name:dname,short:dname,line,col:dcol}}});
LEVELS[N].types=ings.map(({id,name,short})=>({id,name,short}));

/* ================= 菜（9 道，攪拌／翻炒／揉麵各 3 道；n＝每樣食材要幾個） ================= */
const dishes=[
 {id:'psoup202',act:'stir',name:'南瓜濃湯',ings:['pump202','onion202','butter202','milk202'],n:[3,2,2,2],col:'#f0a040',kind:'bowl'},
 {id:'stew202',act:'stir',name:'國王燉牛肉',ings:['beef202','carrot202','potato202','mush202'],n:[3,3,2,2],col:'#8a4a2a',kind:'bowl'},
 {id:'tsoup202',act:'stir',name:'番茄蔬菜湯',ings:['tom202','potato202','onion202','herb202'],n:[3,2,2,1],col:'#d8503a',kind:'bowl'},
 {id:'fmush202',act:'fry',name:'香料炒野菇',ings:['mush202','garl202','butter202','herb202'],n:[3,2,2,2],col:'#a8783a',kind:'plate'},
 {id:'hchick202',act:'fry',name:'蜂蜜炒雞塊',ings:['chick202','honey202','onion202','garl202'],n:[3,2,2,2],col:'#d89a3a',kind:'plate'},
 {id:'rveg202',act:'fry',name:'彩虹炒時蔬',ings:['carrot202','pea202','tom202','garl202'],n:[3,3,2,1],col:'#e07a3a',kind:'plate'},
 {id:'bread202',act:'knead',name:'國王麵包環',ings:['flour202','egg202','butter202','honey202'],n:[3,2,2,1],col:'#d8963a',kind:'ring'},
 {id:'apie202',act:'knead',name:'蘋果派',ings:['flour202','apple202','butter202','egg202'],n:[3,3,2,1],col:'#d89a4a',kind:'pie'},
 {id:'mpie202',act:'knead',name:'起司肉派',ings:['flour202','beef202','chee202','egg202'],n:[3,2,3,1],col:'#e8b84a',kind:'pie2'}];
/* 一局的組合：攪拌、翻炒、揉麵各一道，食材不重複 */
function combos(){const by=k=>dishes.filter(d=>d.act===k),out=[];
 for(const a of by('stir'))for(const b of by('fry'))for(const c of by('knead')){const A=[...a.ings,...b.ings,...c.ings];if(new Set(A).size===A.length)out.push([a,b,c])}return out}

/* 菜的圖（±20）：col＝放錯時變的怪顏色 */
function dishArt(d,col){const c=col||d.col,P=`<ellipse cx="0" cy="8" rx="19" ry="6.5" fill="#fbf8f0"/><ellipse cx="0" cy="7" rx="13" ry="3.8" fill="none" stroke="#d8d0c0" stroke-width="1.2"/>`;
 if(d.kind==='bowl'){const bits={psoup202:`<path d="M-6,-3 q3,-3 6,0 q3,3 6,0" fill="none" stroke="#fbf3e0" stroke-width="1.8"/>`,stew202:`${C_(-5,-3,2.4,'#ee8a2a',1)}${C_(3,-4,2.6,'#c99a5a',1)}${C_(7,-1,2,'#b07a4a',1)}`,tsoup202:`${C_(-5,-3,1.6,'#6aaa4a',1)}${C_(4,-2,1.6,'#6aaa4a',1)}${C_(0,-5,1.8,'#c99a5a',1)}`}[d.id]||'';
  return `<path d="M-16,-4 Q-15,12 0,13 Q15,12 16,-4Z" fill="#e8e0d0"/><ellipse cx="0" cy="-4" rx="16" ry="5" fill="${c}"/>${col?'':bits}<path d="M-12,4 Q0,8 12,4" fill="none" stroke="#3f6f9a" stroke-width="1.4"/>`}
 if(d.kind==='plate'){const bits={fmush202:`${S('M-9,-4 Q-9,-10 -3,-10 Q3,-10 3,-4Z','#b07a4a',1.2)}${S('M2,-2 Q2,-8 8,-8 Q14,-8 14,-2Z','#9a6a3a',1.2)}${L('M-12,0 l3,-3 M-3,1 l2,-3','#4a8a3a',1.4)}`,
   hchick202:`${S('M-10,-6 h7 v6 h-7Z','#c9823a',1.2)}${S('M0,-8 h7 v6 h-7Z','#d89a3a',1.2)}${S('M-4,-1 h7 v5 h-7Z','#c9823a',1.2)}${L('M-12,-8 Q-2,-2 10,-10','#f0c040',1.6)}`,
   rveg202:`${C_(-9,-2,2.6,'#ee8a2a',1)}${C_(-3,-5,2.6,'#6aaa4a',1)}${C_(3,-2,2.6,'#d8423a',1)}${C_(9,-4,2.4,'#f0d050',1)}${C_(0,1,2.2,'#6aaa4a',1)}`}[d.id]||'';
  return P+`<ellipse cx="0" cy="0" rx="14" ry="7" fill="${c}"/>${col?'':bits}`}
 if(d.kind==='ring')return P+`<path d="M-15,0 Q-15,-12 0,-12 Q15,-12 15,0 Q15,9 0,9 Q-15,9 -15,0Z M-6,-1 Q-6,-4 0,-4 Q6,-4 6,-1 Q6,2 0,2 Q-6,2 -6,-1Z" fill="${c}" fill-rule="evenodd"/>${col?'':`<path d="M-11,-6 l3,2 M-3,-10 l2,3 M6,-9 l1,3 M11,-4 l-3,1" stroke="#a86a2a" stroke-width="1.2"/>${dots([[-9,3],[8,4],[2,-8]],1,'#fff')}`}`;
 /* 派：格子（蘋果派）／起司頂（起司肉派） */
 return P+`<path d="M-16,2 Q-16,-10 0,-10 Q16,-10 16,2 Q16,6 0,6 Q-16,6 -16,2Z" fill="${c}"/>`+(col?'':d.kind==='pie'?`<path d="M-10,-6 L6,4 M-4,-9 L12,1 M-12,0 L-4,5 M10,-7 L-6,4 M4,-9 L-12,2 M14,-3 L8,4" stroke="#a86a2a" stroke-width="1.3"/>`:`${S('M-12,-3 Q-6,-9 0,-4 Q6,-10 12,-3 Q8,2 0,0 Q-8,3 -12,-3Z','#f8dc70',1.2)}${dots([[-6,-4],[4,-3]],1.2,'#e0a830')}`)}
/* 收集冊「料理」分頁：沒做過的只畫盤子輪廓 */
const bookArt=(d,ok)=>ok?`<g transform="translate(0,4) scale(1.25)" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round">${dishArt(d)}</g>`:
 `<ellipse cx="0" cy="12" rx="22" ry="7" fill="none" stroke="#a8977a" stroke-width="2" stroke-dasharray="4 3"/><path d="M-18,0 Q-17,-14 0,-15 Q17,-14 18,0" fill="none" stroke="#a8977a" stroke-width="2" stroke-dasharray="4 3"/>`;

/* ================= 點菜的人（大廳的賓客；侍者轉述） ================= */
const guests=[
 {id:'king202',name:'國王',ch:'王',col:'#c4473c',tone:'B',order:'',happy:'好吃！明天也要吃這一道！'},
 {id:'queen202',name:'王后',ch:'后',col:'#7a3a8a',tone:'B',order:'',happy:'味道好溫柔，跟今晚的燭光一樣。'},
 {id:'prin202',name:'小公主',ch:'公',col:'#e88aa8',tone:'B',order:'',happy:'哇～我要再一盤！'},
 {id:'knight202',name:'冠軍騎士',ch:'騎',col:'#5a6a8a',tone:'B',order:'',happy:'吃了這個，明天的比賽也贏定了！'},
 {id:'mage202',name:'宮廷魔法師',ch:'魔',col:'#3f5fa8',tone:'B',order:'',happy:'這味道⋯比魔法還神奇！'},
 {id:'duke202',name:'老公爵',ch:'公',col:'#6a5a3a',tone:'B',order:'',happy:'嗯⋯有我小時候的味道。'}];

/* ================= 位置 ================= */
const CHEF={x:990,y:474},PASS={x:1130,y:300},WIN={x0:1085,x1:1175,y0:105,y1:205},OVEN={x:705,y:330},ASH={x:705,y:362},RACK={x:668,y:700},
 APP={x:752,y:700},HELP={x:1326,y:916},KT={x:1270,y:612},PEP={x:1150,y:476},POTS=Array.from({length:7},(_,i)=>({x:672+i*56,y:58}));
const S13=1.3;
/* ================= 顏色（石牆＋暖色爐火） ================= */
const WALL='#8b7563',WALL2='#7a6555',FLOOR='#a68f70',FLOORL='#8d775a',WOOD='#8a5a30',WOODL='#b07a44',IRON='#4a4d55',IRONL='#6a6e78',COPPER='#c8743a';

/* ================= 地面層 ================= */
function barrel(x,y,w=44,h=50,c='#9a6a3c'){return `<g><ellipse cx="${x}" cy="${y+2}" rx="${w*.55}" ry="5" fill="#000" opacity=".16" stroke="none"/><path d="M${x-w/2},${y} Q${x-w/2-4},${y-h/2} ${x-w/2},${y-h} H${x+w/2} Q${x+w/2+4},${y-h/2} ${x+w/2},${y}Z" fill="${c}"/><path d="M${x-w/2-2},${y-h*.28} H${x+w/2+2} M${x-w/2-2},${y-h*.72} H${x+w/2+2}" stroke="#5a4028" stroke-width="2.2"/><ellipse cx="${x}" cy="${y-h}" rx="${w/2}" ry="6" fill="${shade(c,.12)}"/></g>`}
function sackB(x,y,s=1,c='#efe6d0'){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cy="2" rx="16" ry="4" fill="#000" opacity=".15" stroke="none"/><path d="M-15,0 Q-18,-22 -9,-30 L-11,-36 H11 L9,-30 Q18,-22 15,0Z" fill="${c}"/><path d="M-10,-30 H10" stroke="#8a6a3a" stroke-width="2"/></g>`}
function basket(x,y,fill){return `<g transform="translate(${x},${y})"><path d="M-18,-14 H18 L14,0 H-14Z" fill="#c8945a"/><path d="M-17,-9 H17 M-15,-4 H15 M-8,-14 L-7,0 M0,-14 V0 M8,-14 L7,0" stroke="#8a5a30" stroke-width="1.1"/>${fill||''}</g>`}
function crate(x,y,w=50,h=34){return `<g><rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="#b07a44"/><path d="M${x-w/2},${y-h/2} H${x+w/2}" stroke="#7a4a24" stroke-width="2.2"/><path d="M${x-w/2},${y-h} h7 v7 h-7Z M${x+w/2},${y-h} h-7 v7 h7Z M${x-w/2},${y} h7 v-7 h-7Z M${x+w/2},${y} h-7 v-7 h7Z" fill="#5a5f6a" stroke-width="1.2"/></g>`}
/* 架子（正面）：x,y＝底部中心；shelves＝層板高度（從底往上） */
function shelf(x,y,w,h,levels){let s=`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="#6e4a2c"/><rect x="${x-w/2+5}" y="${y-h+5}" width="${w-10}" height="${h-10}" fill="#4e3420" stroke="none"/>`;
 levels.forEach(l=>{s+=`<rect x="${x-w/2}" y="${y-l-6}" width="${w}" height="7" fill="${WOODL}" stroke-width="1.6"/>`});return s}
/* 架子上的瓶瓶罐罐（佈景） */
const jarsRow=(x0,x1,y,k)=>{let s='';for(let x=x0,i=k;x<x1;x+=18,i++){const c=['#c4573a','#6a9a4a','#e0b44a','#5a7aa8','#d8c8a0'][i%5];s+=i%3?`<path d="M${x-6},${y} V${y-14} Q${x},${y-18} ${x+6},${y-14} V${y}Z" fill="${c}" stroke-width="1.3"/><rect x="${x-4}" y="${y-20}" width="8" height="4" fill="#8a5a30" stroke-width="1"/>`:`<path d="M${x-3},${y} V${y-10} L${x-2},${y-18} H${x+2} L${x+3},${y-10} V${y}Z" fill="${c}" stroke-width="1.3"/>`}return s};
function ground(){let s=`<defs><radialGradient id="gl202"><stop offset="0" stop-color="#ffb04a" stop-opacity=".55"/><stop offset=".55" stop-color="#ff9a3a" stop-opacity=".18"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
 <linearGradient id="fi202" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#f8a030"/><stop offset="1" stop-color="#e0402a"/></linearGradient></defs>
 <style>.fl202{animation:fl202 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes fl202{50%{transform:scaleY(1.18) scaleX(.92)}}
 .st202{animation:st202 3.2s ease-out infinite}@keyframes st202{0%{transform:translateY(0) scale(.6);opacity:0}25%{opacity:.75}100%{transform:translateY(-60px) scale(1.4);opacity:0}}</style>`;
 /* 北牆（石牆）＋地板（石磚） */
 s+=`<rect x="600" y="0" width="780" height="300" fill="${WALL}" stroke="none"/>`;
 let br='';for(let y=20,k=0;y<300;y+=20,k++){br+=`M600,${y} H1380 `;for(let x=600+(k%2)*30;x<1380;x+=60)br+=`M${x},${y-20} V${y} `}s+=`<path d="${br}" fill="none" stroke="${WALL2}" stroke-width="1.2"/>`;
 s+=`<rect x="600" y="300" width="780" height="940" fill="${FLOOR}" stroke="none"/>`;
 let kt='';for(let y=340,k=0;y<1240;y+=40,k++){kt+=`M600,${y} H1380 `;for(let x=600+(k%2)*20;x<1380;x+=40)kt+=`M${x},${y-40} V${y} `}s+=`<path d="${kt}" fill="none" stroke="${FLOORL}" stroke-width="1.2"/>`;
 s+=`<rect x="600" y="286" width="780" height="16" fill="#6a5548"/>`;
 s+=`<ellipse cx="990" cy="560" rx="300" ry="190" fill="url(#gl202)" stroke="none"/><ellipse cx="${OVEN.x}" cy="320" rx="150" ry="110" fill="url(#gl202)" stroke="none"/>`;
 /* 天花板吊一排銅鍋（掛在橫桿上；彩蛋：點了會敲出音階，鍋把綁著不同顏色的布條） */
 s+=`<path d="M640,14 H1040" stroke="${IRON}" stroke-width="5"/><path d="M640,14 H1040" stroke="${IRONL}" stroke-width="2"/>`;
 s+=`<g id="pots202">${POTS.map((p,i)=>potArt(p,i)).join('')}</g>`;
 /* 小曲譜（彩蛋提示：照顏色敲） */
 s+=`<g transform="translate(1266,40) rotate(4)"><rect x="-26" y="-22" width="52" height="40" fill="#f6efdc" stroke-width="1.6"/><circle cy="-22" r="3" fill="#c4473c" stroke-width="1"/>${MELODY.map((k,i)=>`<circle cx="${-20+i*6.6}" cy="${6-[0,1,2,3,4,5,6][k]*3}" r="2.6" fill="${RIB[k]}" stroke-width=".8"/>`).join('')}<path d="M-22,10 H22" stroke="#c9b48a" stroke-width="1"/><text x="0" y="-8" text-anchor="middle" font-size="8" fill="#6a5040" stroke="none" font-family="'Noto Sans TC',sans-serif">♪ 敲敲看</text></g>`;
 /* 出菜口：牆上的小窗（窗台＋上方夾單子的鐵桿；侍者畫在人物層） */
 s+=`<rect x="1070" y="92" width="120" height="124" fill="#6e4a2c"/><rect x="${WIN.x0}" y="${WIN.y0}" width="${WIN.x1-WIN.x0}" height="${WIN.y1-WIN.y0}" fill="#e8c890"/>`;
 s+=`<path d="M${WIN.x0},${WIN.y0+30} H${WIN.x1}" stroke="#d8b478" stroke-width="2" opacity=".7"/>`;  /* 窗後面：大廳的燭光牆 */
 s+=[1100,1160].map(x=>`<g transform="translate(${x},125)"><circle r="10" fill="#ffe9a0" opacity=".5" stroke="none"/><rect x="-1.6" y="0" width="3.2" height="9" fill="#f8f1dc" stroke-width="1"/><path d="M0,-1 q-2,-3 0,-6 q2,3 0,6Z" fill="#f5b03a" stroke="none"/></g>`).join('');
 s+=`<rect x="1058" y="204" width="144" height="16" rx="2" fill="${WOODL}"/><path d="M1064,72 H1196" stroke="${IRON}" stroke-width="4"/>`;
 
 /* 左上：麵包窯（圓頂磚窯＋煙囪；下面的小灰洞＝小故事火精靈躲的地方） */
 s+=`<g transform="translate(${OVEN.x},${OVEN.y})"><rect x="-22" y="-330" width="44" height="190" fill="#9a5a3a"/><path d="M-22,-300 H22 M-22,-270 H22 M-22,-240 H22 M-22,-210 H22" stroke="#7a442a" stroke-width="1.2"/>
  <path d="M-86,0 V-60 Q-86,-160 0,-165 Q86,-160 86,-60 V0Z" fill="#c4704a"/><path d="M-27,-168 Q0,-172 27,-168 V-158 Q0,-162 -27,-158Z" fill="#7a442a"/><path d="M-22,-158 Q0,-161 22,-158 Q20,-150 0,-149 Q-20,-150 -22,-158Z" fill="#a85a38" stroke="none"/>${[-130,-100,-70,-40].map((y,k)=>`<path d="M${-82+k*2},${y} Q0,${y-18+k*4} ${82-k*2},${y}" fill="none" stroke="#a85a38" stroke-width="1.4"/>`).join('')}
  <path d="M-38,-8 V-50 Q0,-92 38,-50 V-8Z" fill="#2a1c18"/><ellipse cx="0" cy="-30" rx="30" ry="24" fill="url(#gl202)" stroke="none"/>
  <g transform="translate(0,-10)"><path class="fl202" d="M-22,0 Q-24,-16 -12,-24 Q-8,-12 -4,-16 Q0,-32 8,-36 Q10,-20 16,-18 Q24,-8 20,0Z" fill="url(#fi202)" stroke="none"/></g>
  <path d="M-38,-8 V-50 Q0,-92 38,-50 V-8" fill="none" stroke="#7a442a" stroke-width="5"/><rect x="-92" y="-10" width="184" height="46" fill="#a85a38"/><path d="M-92,8 H92" stroke="#7a442a" stroke-width="1.4"/>
  <path d="M-18,36 V22 Q0,8 18,22 V36Z" fill="#1e1410"/></g>`;
 /* 右上：調味料櫃 */
 s+=`<g transform="translate(1212,126) scale(.88)"><path d="M0,192 L-10,202 H192 L180,192Z" fill="#000" opacity=".2" stroke="none"/>
  <rect x="14" y="0" width="152" height="104" fill="${WOOD}"/><rect x="20" y="6" width="140" height="94" fill="#4e3420" stroke="none"/>${[44,98].map(y=>`<rect x="20" y="${y+6}" width="140" height="9" fill="#000" opacity=".28" stroke="none"/><rect x="14" y="${y}" width="152" height="7" fill="${WOODL}" stroke-width="1.4"/>`).join('')}${jarsRow(28,160,44,0)}${jarsRow(28,160,98,1)}
  <rect x="0" y="104" width="180" height="14" fill="${WOODL}"/><rect x="0" y="118" width="180" height="74" fill="${WOOD}"/>${[0,1,2].map(i=>`<rect x="${8+i*58}" y="126" width="50" height="26" rx="2" fill="${WOODL}" stroke-width="1.4"/><circle cx="${33+i*58}" cy="139" r="3" fill="#e0b44a" stroke-width="1"/><rect x="${8+i*58}" y="158" width="50" height="28" rx="2" fill="${WOODL}" stroke-width="1.4"/><circle cx="${33+i*58}" cy="172" r="3" fill="#e0b44a" stroke-width="1"/>`).join('')}${jarsRow(20,170,104,2)}
  <path d="M8,-8 H172" stroke="${IRON}" stroke-width="4"/>${[30,70,110,150].map((x,i)=>i%2?`<path d="M${x},-8 V10" stroke-width="1.4"/>${[0,1,2,3].map(k=>`<circle cx="${x+(k%2?3:-3)}" cy="${14+k*7}" r="4.4" fill="#f4ecd6" stroke-width="1.2"/>`).join('')}`:`<path d="M${x},-8 V0" stroke-width="1.4"/><path d="M${x-7},0 L${x},34 L${x+7},0Z" fill="#6f9a4a" stroke-width="1.4"/><path d="M${x-6},0 H${x+6}" stroke="#b8402e" stroke-width="2.4"/>`).join('')}</g>`;
 /* 窯旁的柴火堆 */
 s+=[[812,356],[840,356],[868,356],[826,340],[854,340],[840,324]].map(([x,y])=>`<g transform="translate(${x},${y})"><rect x="-14" y="-7" width="28" height="14" rx="7" fill="#9a6a3c"/><circle cx="-14" cy="0" r="7" fill="#d8b07a" stroke-width="1.4"/><circle cx="-14" cy="0" r="3" fill="none" stroke="#a8803f" stroke-width="1"/></g>`).join('');
 /* 左邊儲藏區：架子（食材架在開場被撞歪，畫在 #rack202，人物層前） */
 s+=shelf(668,1000,112,170,[50,110])+jarsRow(622,712,1000-110-6,2)+`<g>${basket(640,1000-56,C_(-6,-16,6,'#d8423a',1)+C_(6,-17,6,'#e8862e',1))}${basket(694,1000-56,C_(0,-17,6,'#c99a5a',1))}</g>`;
 s+=barrel(642,1100,40,48)+barrel(690,1112,40,46,'#8a5a30');
 /* 下方儲藏區：矮架子、麵粉袋、木桶、籃子、箱子 */
 s+=`<rect x="760" y="1150" width="200" height="70" fill="#6e4a2c"/><rect x="760" y="1150" width="200" height="7" fill="${WOODL}" stroke-width="1.4"/><rect x="760" y="1186" width="200" height="7" fill="${WOODL}" stroke-width="1.4"/>`+jarsRow(774,950,1150,1)+jarsRow(776,950,1186,3);
 s+=sackB(1000,1214)+sackB(1030,1226,.95,'#e8dcc4')+sackB(1064,1218,1.05)+barrel(1120,1226,46,52)+crate(1190,1228,56,36)+basket(1250,1230,C_(-6,-16,6,'#6aaa4a',1)+C_(6,-16,6,'#f0d050',1));
 /* 右邊牆上的側門（通往大廳的走廊；房間右下） */
 s+=`<path d="M1352,1150 V1030 L1380,1012 V1168Z" fill="#6e5444"/><path d="M1356,1146 V1034 L1378,1020 V1162Z" fill="#a8703f"/><circle cx="1362" cy="1092" r="2.4" fill="#e0b44a" stroke-width="1"/>`;
 /* 右中：揉麵桌旁的砧板角落 */
 
 /* 光影 A（使用者 11-25 選）：天花板暗、牆腳影子、爐灶和麵包窯前的暖光、四角暗角 */
 s+=`<defs><radialGradient id="vg202" cx="990" cy="560" r="760" gradientUnits="userSpaceOnUse"><stop offset=".45" stop-color="#2a1810" stop-opacity="0"/><stop offset="1" stop-color="#2a1810" stop-opacity=".55"/></radialGradient>
  <linearGradient id="ws202" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1810" stop-opacity=".45"/><stop offset="1" stop-color="#2a1810" stop-opacity="0"/></linearGradient>
  <linearGradient id="ct202" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a100a" stop-opacity=".5"/><stop offset="1" stop-color="#1a100a" stop-opacity="0"/></linearGradient>
  <radialGradient id="fg202"><stop offset="0" stop-color="#ffb04a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient></defs>
  <g stroke="none"><rect x="600" y="0" width="780" height="120" fill="url(#ct202)"/><rect x="600" y="300" width="780" height="46" fill="url(#ws202)"/>
  <ellipse cx="990" cy="640" rx="260" ry="110" fill="url(#fg202)"/><ellipse cx="705" cy="390" rx="130" ry="70" fill="url(#fg202)"/>
  <rect x="600" y="0" width="780" height="1240" fill="url(#vg202)"/></g>`;
 /* 地上的柴火堆（幫廚的風箱旁） */
 s+=[[1356,950],[1342,940],[1356,932]].map(([x,y])=>`<g transform="translate(${x},${y})"><rect x="-14" y="-6" width="28" height="12" rx="6" fill="#9a6a3c"/><circle cx="-14" cy="0" r="6" fill="#d8b07a" stroke-width="1.3"/></g>`).join('');
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${s}</g>`}
SCENE_IMPL[N]={ground,structures(){},scatter(){}};
/* 銅鍋（i＝第幾個，布條顏色 RIB[i]） */
const RIB=['#d8423a','#ee8a2a','#e8c030','#5aa03a','#3a8ad0','#3a4aa8','#8a4aa8'];
const MELODY=[0,0,4,4,5,5,4];   /* 小星星第一句：Do Do Sol Sol La La Sol */
const NOTEF=[523,587,659,698,784,880,988];
function potArt(p,i){const r=11+(i%3)*2;return `<g class="pot202" data-i="${i}" transform="translate(${p.x},${p.y})"><g class="pw202"><path d="M0,-44 V-${r+4}" stroke-width="1.6"/><path d="M-${r},-${r-4} H${r} V0 Q${r},${r*.7} 0,${r*.7} Q-${r},${r*.7} -${r},0Z" fill="${COPPER}"/><path d="M-${r-3},-${r-6} V-2" stroke="#f0a070" stroke-width="2" opacity=".8"/><rect x="-3" y="-${r+6}" width="6" height="4" fill="#5a3a20" stroke-width="1"/><path d="M${-r},${6-r} Q${-r-5},${4-r} ${-r-3},${12-r}" fill="none" stroke="${RIB[i]}" stroke-width="3"/></g></g>`}

/* ================= 人物（選項圖 k7：主廚 D、小學徒 D、侍者 C、火精靈 D） ================= */
/* 帽子：高廚師帽（主廚，另外畫才能在打噴嚏時彈起來）、矮廚師帽（學徒、廚房的人）；對稱的帽子，四個方向都一樣 */
const TALLHAT=`<path d="M-15.5,-37 Q-16,-44 -14,-46 H14 Q16,-44 15.5,-37 Q0,-41 -15.5,-37Z" fill="#fbf9f2"/><path d="M-12,-44 L-13,-58 Q-20,-64 -12,-70 Q-9,-80 0,-76 Q9,-80 12,-70 Q20,-64 13,-58 L12,-40Z" fill="#fbf9f2"/><path d="M-12,-45 H12 M-4,-66 V-48 M4,-66 V-48" fill="none" stroke="#d9d2c0" stroke-width="1.5"/>`;
const HS=H.HATS.push(()=>`<path d="M-15.5,-37 Q-16,-44 -14,-46 H14 Q16,-44 15.5,-37 Q0,-41 -15.5,-37Z" fill="#fbf9f2"/><path d="M-12,-44 L-13,-50 Q-18,-55 -11,-59 Q-7,-65 0,-62 Q7,-65 11,-59 Q18,-55 13,-50 L12,-41Z" fill="#fbf9f2"/><path d="M-12,-45 H12" fill="none" stroke="#d9d2c0" stroke-width="1.4"/>`)-1;
const KER=c=>H.HATS.push(v=>H.HATKIT&&H.HATKIT.kerV?H.HATKIT.kerV(c)(v):`<path d="M-14,-36 Q-14,-52 0,-52 Q14,-52 14,-36Z" fill="${c}"/>`)-1;
const KERS=['#c4573a','#5a7aa8','#6a9a4a'].map(KER);
/* 圍裙：插在身體後面、手前面（kid 輸出的身體 path 後面） */
const BODYEND='Q0,-2 -8,-5Z" fill=';
function dress(svg,over){const i=svg.indexOf(BODYEND);if(i<0)return svg+over;const j=svg.indexOf('/>',i)+2;return svg.slice(0,j)+over+svg.slice(j)}
const APRON=(c,v)=>v==='side'?`<path d="M1,-17 H6 V-3 H1Z" fill="${c}" stroke-width="1.2"/>`:v==='bq'||v==='back'?`<path d="M-7,-11 H7" stroke="${c}" stroke-width="2"/>`:
 `<path d="M-4.2,-17.4 H4.2 V-12 H-4.2Z M-7,-12 H7 L7.8,-3.2 Q0,-1.4 -7.8,-3.2Z" fill="${c}" stroke-width="1.2"/><path d="M-4.2,-17.4 L-6.5,-18.6 M4.2,-17.4 L6.5,-18.6" stroke-width="1" fill="none"/>`;
const kidS=(o,an)=>`<g transform="scale(${S13})">${an?`<g class="${an}" style="animation-delay:-${(Math.random()*3).toFixed(2)}s">`:'<g>'}${o}</g></g>`;
/* 主廚：女主廚、披肩長髮、高廚師帽、紅圍裙 */
function chefArt(st,v='front'){const k=kid({view:v,pose:'stand',hat:-1,hs:2,hair:'#5a3a24',skin:'#f0cfae',shirt:'#fbf9f2',pants:'#4a4f5c',top:'long',bottom:'pants',mood:st==='oops'?3:2,arm:st==='cook'?2:st==='taste'?1:0,plain:1});
 return `<g transform="scale(${S13})">${dress(k,APRON('#c4473c',v))}<g id="hat202"><g class="hatin202">${TALLHAT}</g></g></g>`}
/* 侍者：紅宮廷制服＋金扣、披肩長髮 */
function waiterArt(reach){const k=kid({view:'front',pose:'stand',hat:-1,hs:2,hair:'#a86a3a',skin:'#e8c4a0',shirt:'#a8303a',pants:'#2f3a5a',top:'long',bottom:'pants',mood:1,arm:reach?2:0,plain:1});
 return kidS(k+[-12,-8,-4].map(y=>`<circle cx="0" cy="${y}" r="1.2" fill="#e8c050" stroke="none"/>`).join(''))}
/* 小學徒：短髮女孩、矮廚師帽、粉紅圍裙，拿著撥火棒 */
function appArt(v='fq',point){const k=kid({view:v,pose:point?'reach':'hold',hat:HS,hs:0,hair:'#2b2420',skin:'#c98d5e',shirt:'#fbf9f2',pants:'#7a4a5a',top:'long',bottom:'pants',mood:point?1:0,plain:1,
 extra:point?'':`<path d="M10,-16 L22,-40" stroke="#5a5f6a" stroke-width="2.4"/><path d="M22,-40 l3,-5 M22,-40 l5,-1" stroke="#5a5f6a" stroke-width="2"/>`});return kidS(dress(k,APRON('#e8a0b0',v)))}
/* 廚房的人（白衣服、矮廚師帽或頭巾） */
const SKN=['#f0cfae','#e8c4a0','#d9a578','#c98d5e','#a8724f'];
function cook(k,o={}){return Object.assign({pose:'stand',hat:k%3===2?KERS[k%3]:HS,hs:0,hair:['#3a2a20','#7a4a2a','#2b2420','#c9884a'][k%4],skin:SKN[(k*2)%5],shirt:['#fbf9f2','#f0ece2','#e8dcc0'][k%3],pants:['#4a4f5c','#6a5a4a','#5a6a7a'][k%3],top:'long',bottom:'pants',mood:k%3,plain:1},o)}
/* 小火精靈（D：三層漸層火苗＋木炭小腳，眼睛全黑、張嘴橢圓） */
const FIREDEF=`<defs><linearGradient id="fg202" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f06a2a"/><stop offset=".6" stop-color="#e0402a"/><stop offset="1" stop-color="#9a1a1a"/></linearGradient><linearGradient id="fm202" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f8a030"/><stop offset="1" stop-color="#f06a2a"/></linearGradient><linearGradient id="fi2202" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff0a0"/><stop offset="1" stop-color="#f8c840"/></linearGradient></defs>`;
function sprite(s=1){return `<g transform="scale(${s})"><path d="M-5,6 v9 M5,6 v9" stroke="#3a3030" stroke-width="4.5"/>
 <g class="fl202"><path d="M-14,8 Q-17,-4 -10,-12 Q-12,-22 -6,-30 Q-3,-20 0,-22 Q2,-34 8,-40 Q10,-26 12,-18 Q18,-10 14,8 Q0,16 -14,8Z" fill="url(#fg202)" stroke-width="1.6"/>
 <path d="M-10,8 Q-12,-2 -6,-8 Q-6,-16 -2,-20 Q0,-12 3,-14 Q5,-24 8,-26 Q10,-14 10,-6 Q12,2 10,8 Q0,13 -10,8Z" fill="url(#fm202)" stroke="none"/><path d="M-6,8 Q-7,0 -2,-4 Q0,0 2,-2 Q4,-10 6,-10 Q7,0 6,8 Q0,11 -6,8Z" fill="url(#fi2202)" stroke="none"/></g>
 <ellipse cx="-4.5" cy="-4" rx="2.4" ry="3.2" fill="#1a1010" stroke="none"/><ellipse cx="4.5" cy="-4" rx="2.4" ry="3.2" fill="#1a1010" stroke="none"/><ellipse cx="0" cy="3" rx="2.2" ry="2.8" fill="#1a1010" stroke="none"/></g>`}
/* 老幫廚（白鬍子到胸口）拿著大風箱 */
const BELLOWS=`<g transform="translate(16,-20) rotate(-25)"><path d="M-2,-9 L18,-4 L18,4 L-2,9 Q-8,0 -2,-9Z" fill="#a8703f" stroke-width="1.4"/><path d="M0,-6 L16,-2 L16,2 L0,6" fill="#c8945a" stroke-width="1"/><path d="M18,-1.5 H28 V1.5 H18Z" fill="#9aa2ad" stroke-width="1.1"/><path d="M-4,-9 L-10,-13 M-4,9 L-10,13" stroke="#8a5a30" stroke-width="2.4"/></g>`;
function helperArt(){return kidS(kid({view:'fq',pose:'hold',hat:-1,hs:0,hair:'#d8d4cc',skin:'#e8c4a0',shirt:'#e8dcc0',pants:'#5a4a3a',top:'long',bottom:'pants',beard:true,mood:1,plain:1,extra:BELLOWS}),'k202n')}

/* ================= 爐灶島（人物層，蓋在主廚腰下面） ================= */
function island(){const x0=815,x1=1165,yt=470,yf=515,yb=590;let s=`<ellipse cx="990" cy="${yb+4}" rx="190" ry="10" fill="#000" opacity=".18" stroke="none"/>`;
 s+=`<path d="M${x0},${yt} H${x1} V${yf} H${x0}Z" fill="#3a3d44"/><path d="M${x0},${yf} H${x1} V${yb} H${x0}Z" fill="${IRON}"/>`;
 [0,1,2,3].forEach(i=>{const x=x0+(x1-x0)*(i+.5)/4;s+=`<path d="M${x-22},${yb-8} V${yf+26} Q${x},${yf+8} ${x+22},${yf+26} V${yb-8}Z" fill="#1e1410"/><g transform="translate(${x},${yb-8})"><path class="fl202" d="M-14,0 Q-15,-12 -6,-18 Q-3,-9 0,-12 Q3,-22 8,-22 Q10,-10 14,0Z" fill="url(#fi202)" stroke="none"/></g>`});
 s+=`<path d="M${x0},${yf} H${x1}" stroke="${IRONL}" stroke-width="3"/>`;
 /* 中間的大火口（小故事團聚：火精靈跳回這裡） */
 s+=`<ellipse cx="990" cy="${yt+22}" rx="30" ry="9" fill="#1e1410"/><g transform="translate(990,${yt+24}) scale(.7)" id="bigfire202"><path class="fl202" d="M-20,0 Q-22,-14 -10,-22 Q-6,-10 -2,-14 Q2,-28 10,-30 Q12,-14 18,-12 Q22,-4 20,0Z" fill="url(#fi202)" stroke="none"/></g>`;
 /* 左：湯鍋（攪拌）；右：平底鍋（翻炒）；右端：胡椒罐（彩蛋） */
 s+=`<g transform="translate(880,${yt+22})"><ellipse rx="34" ry="7" fill="#1e1410"/><path d="M-30,-2 V-34 H30 V-2 Q0,6 -30,-2Z" fill="#3a3d44"/><ellipse cy="-34" rx="30" ry="7" fill="#5a5f6a"/><ellipse cy="-34" rx="25" ry="5" fill="#d8903a"/><path d="M-34,-28 h-8 M34,-28 h8" stroke-width="4"/></g>`;
 s+=`<g transform="translate(1090,${yt+20})"><ellipse rx="30" ry="8" fill="#2a2c30"/><ellipse cy="-2" rx="26" ry="6" fill="#4a4d55"/><path d="M26,-2 L58,-8" stroke-width="6"/><path d="M26,-2 L58,-8" stroke="#6a4a2a" stroke-width="3"/></g>`;
 s+=`<g transform="translate(${PEP.x},${PEP.y+12})"><path d="M-6,0 V-16 Q-6,-22 0,-22 Q6,-22 6,-16 V0Z" fill="#2a2a30"/><path d="M-5,-18 H5" stroke="#9aa2ad" stroke-width="1.4"/>${dots([[-2,-20],[2,-20],[0,-19]],.8,'#fff')}</g>`;
 return s}
/* 揉麵桌（右邊；廚師在桌子後面揉麵團） */
function kneadTable(){const x=KT.x,y=KT.y,ck=cook(4,{view:'front',arm:0,mood:1});return `<g transform="translate(${x},${y-6})">${kidS(kid(ck),'k202n')}</g>`+
 `<g transform="translate(${x},${y})"><rect x="-74" y="-8" width="148" height="12" rx="3" fill="${WOODL}"/><rect x="-70" y="4" width="140" height="14" fill="${WOOD}"/><path d="M-62,18 V48 M62,18 V48" stroke="${WOOD}" stroke-width="7"/>
  <g class="dgh202"><path d="M-22,-8 Q-22,-24 0,-24 Q22,-24 22,-8Z" fill="#f3e2c0"/></g><g class="kh202">${[-1,1].map(d=>`<path d="M${d*10},-30 Q${d*13},-24 ${d*9},-19" fill="none" stroke="${OL}" stroke-width="6.4"/><path d="M${d*10},-30 Q${d*13},-24 ${d*9},-19" fill="none" stroke="${ck.shirt}" stroke-width="4"/><ellipse cx="${d*8}" cy="-18" rx="4.2" ry="3.2" fill="${ck.skin}" stroke-width="1.3"/>`).join('')}</g><path d="M-50,-8 L-34,-14" stroke="#c9a06a" stroke-width="5"/>${dots([[30,-10],[40,-11],[48,-9]],1.6,'#fbfaf6')}</g>`}
/* 人物層：出菜口裡的侍者（只露出窗內）、主廚＋爐灶島、揉麵桌 */
let reachT=0;
function drawPeople({serving}){const st=serving==='shake'?'cook':serving==='basket'?'taste':'';
 return `<defs><clipPath id="wc202"><rect x="${WIN.x0}" y="${WIN.y0}" width="${WIN.x1-WIN.x0}" height="${WIN.y1-WIN.y0}"/></clipPath><radialGradient id="gl202b"><stop offset="0" stop-color="#ffb04a" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
  <linearGradient id="fi202" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#f8a030"/><stop offset="1" stop-color="#e0402a"/></linearGradient></defs>
  <g clip-path="url(#wc202)"><g transform="translate(${PASS.x},214)"><g class="k202n">${waiterArt(performance.now()<reachT)}</g></g></g><rect x="1058" y="204" width="144" height="16" rx="2" fill="${WOODL}"/>
  <g id="chef202" transform="translate(${CHEF.x},${CHEF.y})"><g class="${st==='cook'?'k202k':'k202n'}">${chefArt(st)}</g></g>${island()}${kneadTable()}`}

/* ================= 主廚頭上的對話框：這道菜＋要幾個食材（4C） ================= */
function bubbles(c){const n=c.d.ings.length,W=86+n*56,x0=CHEF.x-W/2,y0=258,y1=344;
 let s=`<g class="rthink"><path d="M${x0+14},${y0} H${x0+W-14} Q${x0+W},${y0} ${x0+W},${y0+14} V${y1-14} Q${x0+W},${y1} ${x0+W-14},${y1} H${CHEF.x+14} L${CHEF.x},${y1+16} L${CHEF.x-6},${y1} H${x0+14} Q${x0},${y1} ${x0},${y1-14} V${y0+14} Q${x0},${y0} ${x0+14},${y0}Z" fill="#fffaf0" stroke-width="2.4"/>`;
 s+=`<g transform="translate(${x0+42},${y0+38}) scale(1.35)">${dishArt(c.d)}</g><text x="${x0+42}" y="${y1-6}" text-anchor="middle" font-size="11" font-weight="700" fill="#6a4a2a" stroke="none" font-family="'Noto Sans TC',sans-serif">${c.d.name}</text>`;
 s+=`<path d="M${x0+80},${y0+12} V${y1-12}" stroke="#e0d0b0" stroke-width="1.6"/>`;
 c.d.ings.forEach((i,k)=>{const x=x0+104+k*56,y=y0+38;s+=`<g transform="translate(${x},${y}) scale(.95)">${ART[i]}</g><text x="${x+15}" y="${y+24}" font-size="16" font-weight="800" fill="#2b2420" stroke="#fffaf0" stroke-width="3" paint-order="stroke" font-family="'Noto Sans TC',sans-serif">×${c.need[i]}</text>`});
 return s+`</g>`}

/* ================= 最底下的大木盆（2D：材料先拖進木盆，做動作時才倒進鍋） ================= */
(()=>{const cs=document.createElement('style');cs.textContent=`
.rshk2.rves{width:124px!important;height:96px!important;margin-bottom:6px}
.rves .tub{position:absolute;left:0;bottom:0;width:100%;height:100%;overflow:visible}
.rves .tin{position:absolute;left:12%;right:12%;top:30%;bottom:18%;overflow:hidden;border-radius:0 0 40% 40%}
.rves .tin svg{position:absolute;width:26px;height:26px}
.rves.over .tub{filter:drop-shadow(0 0 6px #ffd36a)}
#act202{position:fixed;inset:0;z-index:42;background:rgba(36,24,18,.78);display:flex;align-items:center;justify-content:center;touch-action:none}#act202.hide{display:none}
#act202 .skin{position:relative;width:min(92vw,380px);height:min(86vh,560px);display:flex;flex-direction:column;align-items:center;justify-content:center}
#act202 .sring{position:absolute;inset:0;pointer-events:none}#act202 .sring i{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#5a4a40;border:2px solid #2b2420;transition:background .2s,transform .2s}
#act202 .sring i.on{background:#ffb04a;transform:scale(1.3);box-shadow:0 0 10px #ffb04a}
#act202 .big{position:relative;width:300px;height:300px}#act202 .big>svg{width:100%;height:100%;overflow:visible}
#act202 .stxt{margin-top:6px;color:#fffaf0;font-size:17px;text-align:center}#act202 .stxt b{color:#ffd36a}
#act202 .sn{color:#ffd9a0;font-size:15px;margin-top:4px}#act202 .sn b{font-size:22px}
#act202 .sbtn{position:absolute;bottom:6px;min-height:40px;padding:6px 18px}
#act202 .hit{animation:hit202 .2s}@keyframes hit202{50%{filter:drop-shadow(0 0 14px #ffd36a)}}
.slp202{animation:slp202 .5s ease-out}@keyframes slp202{from{transform:translateY(-14px);opacity:0}}
.hatpop202{animation:hatpop202 1s cubic-bezier(.3,1.6,.5,1)}@keyframes hatpop202{0%{transform:translateY(0)}35%{transform:translateY(-34px) rotate(-18deg)}70%{transform:translateY(4px) rotate(4deg)}100%{transform:none}}
.pw202{transform-box:fill-box;transform-origin:50% 0}.ring202 .pw202{animation:ring202 .6s ease-out}@keyframes ring202{25%{transform:rotate(9deg)}55%{transform:rotate(-6deg)}80%{transform:rotate(3deg)}}
.rack202{transform-box:fill-box;transform-origin:0% 100%;transition:transform .5s cubic-bezier(.5,-.3,.6,1.4)}.rack202.tip{transform:rotate(-13deg)}.rack202.wob{animation:wob202 .14s 4}@keyframes wob202{50%{transform:rotate(3deg)}}
.run202{animation:run202 .28s ease-in-out infinite}@keyframes run202{50%{transform:translateY(-4px)}}
.puff202{animation:puff202 1s ease-out forwards}@keyframes puff202{0%{transform:scale(.3);opacity:.95}100%{transform:scale(1.6) translateX(-30px);opacity:0}}
.hop202{animation:hop202 .5s ease-in-out infinite}@keyframes hop202{50%{transform:translateY(-6px)}}
.sneeze202{animation:sneeze202 1.2s ease-out forwards}@keyframes sneeze202{0%{transform:scale(.3);opacity:.9}100%{transform:scale(1.8);opacity:0}}
/* 11-25 使用者：廚房的人要動、很忙（引擎的 .an 在室內小關卡不跑，自己寫） */
.k202n{animation:k202n 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes k202n{50%{transform:translateY(-1.5px) rotate(2deg)}}
.k202l{animation:k202l 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes k202l{50%{transform:rotate(-4deg)}}
.k202s{animation:k202s .45s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes k202s{50%{transform:translateY(-3px)}}
.k202k{animation:k202k .5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes k202k{50%{transform:translateY(1.5px) rotate(-3deg)}}
/* 洗碗泡泡 */.bub202{animation:bub202 2.1s ease-out infinite}@keyframes bub202{0%{transform:translateY(0) scale(.5);opacity:0}20%{opacity:1}100%{transform:translateY(-26px) scale(1.2);opacity:0}}
.dgh202{animation:dgh202 .6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes dgh202{50%{transform:scale(1.18,.78)}}.k202c{animation:k202c .32s ease-in-out infinite}@keyframes k202c{50%{transform:translateY(-9px)}}.kh202{animation:kh202 .6s ease-in-out infinite}@keyframes kh202{50%{transform:translateY(4px)}}
.k202f{animation:k202f 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:20% 100%}@keyframes k202f{0%,100%{transform:none}45%{transform:translate(8px,-2px) rotate(8deg)}}`;document.head.appendChild(cs)})();
const TUB=`<svg class="tub" viewBox="-62 -48 124 96" preserveAspectRatio="none"><g stroke="${OL}" stroke-width="2.6" stroke-linejoin="round"><path d="M-58,-20 Q-54,36 -40,42 H40 Q54,36 58,-20Z" fill="#b07a44"/>${[-30,-6,18,40].map(x=>`<path d="M${x*.95},-18 Q${x*.9},12 ${x*.75},40" fill="none" stroke="#8a5a30" stroke-width="1.6"/>`).join('')}<path d="M-56,0 Q0,10 56,0 M-50,26 Q0,34 50,26" fill="none" stroke="#5a5f6a" stroke-width="4"/><ellipse cx="0" cy="-20" rx="58" ry="14" fill="#8a5a30"/><ellipse cx="0" cy="-18" rx="50" ry="10" fill="#6a4426"/></g></svg>`;
function vessel(items){const ic=items.slice(0,12).map((o,i)=>{const r=Math.floor(i/4),q=i%4,x=4+q*19+(r%2?8:0),y=34-r*13;return `<svg viewBox="-21 -21 42 42" style="left:${x}px;top:${y}px;transform:rotate(${(i*47)%50-25}deg)"><g stroke="${OL}" stroke-width="2">${ART[o.id]}</g></svg>`}).join('');
 return TUB+`<span class="tin">${ic}</span>`}

/* ================= 廚房裡的人（不會換位置，開局畫一次；點了說一句話） ================= */
const P_=(x,y,o,an,fl)=>`<g transform="translate(${x},${y})${fl?' scale(-1,1)':''}">${kidS(kid(o),an)}</g>`;
const FIREWOOD=`<g transform="translate(14,-24)">${[[0,0],[0,-6],[3,-3]].map(([x,y])=>`<rect x="${x-9}" y="${y-3}" width="18" height="6" rx="3" fill="#9a6a3c" stroke-width="1.2"/>`).join('')}</g>`;
const PLATES=`<g transform="translate(14,-26)">${[0,1,2,3,4].map(k=>`<ellipse cy="${-k*3}" rx="10" ry="3" fill="#fbf8f0" stroke-width="1.1"/>`).join('')}</g>`;
const PEEL=`<path d="M8,-18 L40,-44" stroke="#a8703f" stroke-width="3.4"/><path d="M36,-50 L50,-38 L44,-30 L30,-42Z" fill="#c9a06a" stroke-width="1.4"/>`;
const CAT=`<g><path d="M-12,0 Q-14,-14 -6,-18 L-8,-26 L-2,-20 L4,-20 L8,-26 L8,-17 Q14,-12 12,0Z" fill="#e8963a"/><path d="M12,-2 Q22,-4 22,-14" fill="none" stroke="#e8963a" stroke-width="4"/><path d="M12,-2 Q22,-4 22,-14" fill="none" stroke-width="1"/><circle cx="-3" cy="-14" r="1.2" fill="${OL}" stroke="none"/><circle cx="4" cy="-14" r="1.2" fill="${OL}" stroke="none"/><path d="M-6,-8 l-5,-1 M-6,-7 l-5,1 M7,-8 l5,-1 M7,-7 l5,1" stroke-width=".8"/></g>`;
const WASHTUB=`<g transform="translate(-20,0)"><path d="M-26,-22 H26 L22,0 H-22Z" fill="#9aa2ad"/><ellipse cy="-22" rx="26" ry="6" fill="#bfe0ec"/>${[[-8,-26],[6,-27],[14,-24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke-width="1"/>`).join('')}</g>`;
const STOOL=`<rect x="-10" y="-14" width="20" height="5" rx="2" fill="#a8703f"/><path d="M-7,-9 V0 M7,-9 V0" stroke-width="2.4"/>`;
const GROUPS=[
 {x:648,y:478,w:60,h:120,say:'窯裡的麵包快好了，聞到香味了嗎？',art:()=>P_(648,478,cook(0,{view:'fq',pose:'hold',extra:PEEL}),'k202l')},
 {x:1190,y:1064,w:90,h:100,say:'盤子洗都洗不完⋯外面的宴會到底有多少人啊！',art:()=>`<g transform="translate(1190,1064)">${WASHTUB}${[[-12,-30,0],[0,-34,.7],[10,-30,1.4]].map(([x,y,d])=>`<g transform="translate(${x},${y})"><circle class="bub202" style="animation-delay:${d}s" r="3.4" fill="#fff" stroke-width="1"/></g>`).join('')}</g>`+P_(1210,1060,cook(1,{view:'fq',pose:'reach',hat:-1,hs:1,mood:1,extra:`<g class="k202f"><ellipse cx="14" cy="-22" rx="7" ry="2.4" fill="#fbf8f0" stroke-width="1"/></g>`}),'k202k')},
 {x:880,y:1012,w:70,h:100,say:'削馬鈴薯削到手都痠了⋯不過國王愛吃，就值得！',art:()=>`<g transform="translate(866,1012)">${STOOL}</g>`+P_(866,1000,cook(2,{view:'fq',pose:'sit',extra:`<path d="M10,-14 l6,-4" stroke="#9aa2ad" stroke-width="2"/>`}),'k202n')+basket(900,1014,C_(0,-17,6,'#c99a5a',1))},
 {x:762,y:1104,w:50,h:40,say:'（小貓盯著木桶，尾巴甩來甩去⋯牠在等誰掉一塊肉下來）',art:()=>`<g transform="translate(762,1104)"><g class="k202l">${CAT}</g></g>`},
 {x:1250,y:792,w:100,h:120,say:'咚咚咚咚！紅蘿蔔要切得一樣大，國王才會滿意。',art:()=>{const ck=cook(6,{view:'front',arm:0,mood:1}),arm=(x1,y1,x2,y2)=>`<path d="M${x1},${y1} L${x2},${y2}" stroke="${OL}" stroke-width="6.4"/><path d="M${x1},${y1} L${x2},${y2}" stroke="${ck.shirt}" stroke-width="4"/><ellipse cx="${x2}" cy="${y2+1}" rx="4" ry="3.2" fill="${ck.skin}" stroke-width="1.3"/>`;
  /* 11-25 使用者：切菜要拿刀、手上下切 → 左手按著紅蘿蔔、右手拿刀上下剁（k202c） */
  return P_(1250,786,ck,'k202n')+`<rect x="1202" y="792" width="100" height="16" rx="3" fill="#c9a06a"/><path d="M1206,808 V850 M1298,808 V850" stroke="${WOOD}" stroke-width="6"/><rect x="1214" y="782" width="58" height="10" rx="2" fill="#e0c088"/>
  <g transform="translate(1236,786) rotate(-70)">${IA.carrot202.replace(/<path/g,'<path transform="scale(.55)"')}</g>${[1250,1256,1262].map(x=>`<ellipse cx="${x}" cy="788" rx="2.6" ry="1.6" fill="#ee8a2a" stroke-width=".8"/>`).join('')}
  ${arm(1240,763,1234,780)}<g class="k202c">${arm(1260,763,1266,774)}<path d="M1268,774 L1268,786 L1258,786 Q1256,780 1262,776Z" fill="#dfe3e8" stroke-width="1.3"/><path d="M1266,770 L1270,770 L1270,775 L1266,775Z" fill="#6a4a2a" stroke-width="1"/></g>`}},
 {x:708,y:1214,w:60,h:100,say:'剝豌豆，一顆、兩顆⋯（偷偷吃了一顆）',art:()=>`<g transform="translate(700,1214)">${STOOL}</g>`+P_(700,1202,cook(8,{view:'fq',pose:'sit',mood:1}),'k202n')+basket(732,1216,C_(0,-17,6,'#6aaa4a',1))},
 {x:776,y:1000,w:100,h:110,say:'今晚國王點了好多菜！別擔心，我們的主廚最厲害了！',art:()=>P_(752,994,cook(9,{view:'fq',pose:'stand',mood:1}),'k202l')+P_(802,1002,cook(10,{view:'fq',pose:'stand',mood:2}),'k202n',true)},
 {x:HELP.x,y:HELP.y,w:0,h:0,say:'',art:()=>`<g transform="translate(${HELP.x},${HELP.y})">${helperArt()}</g>`},
 /* 11-25 使用者：廚房人數再多一倍；一直有人蹲在爐灶前補柴 */
 {x:858,y:700,w:50,h:80,say:'柴火不能斷！國王的湯要一直滾著！',art:()=>P_(858,700,cook(19,{view:'bq',pose:'reach',hat:KERS[0],legs:'crouch'}),'k202f')+`<g transform="translate(898,706)">${[[0,0],[10,-6],[20,0]].map(([x,y])=>`<g transform="translate(${x},${y})"><rect x="-10" y="-4" width="20" height="8" rx="4" fill="#9a6a3c" stroke-width="1.2"/><circle cx="-10" cy="0" r="4" fill="#d8b07a" stroke-width="1"/></g>`).join('')}</g>`},
 {x:1300,y:432,w:50,h:110,say:'胡椒要現磨才香！（磨磨磨磨⋯）',art:()=>P_(1300,432,cook(11,{view:'fq',pose:'hold',extra:`<g transform="translate(12,-18)"><path d="M-7,0 Q-8,10 0,10 Q8,10 7,0Z" fill="#9aa2ad" stroke-width="1.2"/><path d="M0,0 L5,-12" stroke="#a8703f" stroke-width="2.4"/></g>`}),'k202k')},
 {x:1212,y:444,w:50,h:110,say:'（偷嚐一口醬汁）嗯⋯再一點點鹽就完美了。',art:()=>P_(1212,444,cook(12,{view:'side',pose:'hold',extra:`<path d="M10,-20 L16,-30" stroke="#a8703f" stroke-width="2.4"/><ellipse cx="17" cy="-31" rx="3" ry="2" fill="#c8945a" stroke-width="1"/>`}),'k202n')},
 {x:652,y:804,w:50,h:100,say:'麵粉一袋二十斤，今晚已經搬第八袋了！',art:()=>P_(652,804,cook(13,{view:'side',pose:'hold',hat:-1,hs:0,extra:`<g transform="translate(12,-26) scale(.6)">${sackB(0,0,1)}</g>`}),'k202n')},
 {x:1012,y:874,w:110,h:110,say:'盤子邊緣要擦乾淨，國王看得很仔細的。',art:()=>P_(990,868,cook(14,{view:'fq',pose:'reach',mood:1}),'k202k')+`<g transform="translate(1024,876)"><rect x="-30" y="-12" width="60" height="10" rx="2" fill="${WOODL}"/><path d="M-24,-2 V22 M24,-2 V22" stroke="${WOOD}" stroke-width="5"/>${[-14,6].map(x=>`<ellipse cx="${x}" cy="-14" rx="9" ry="3" fill="#fbf8f0" stroke-width="1.2"/>`).join('')}</g>`},
 {x:1094,y:1114,w:50,h:100,say:'擦乾、疊好、再擦乾⋯盤子好像永遠擦不完！',art:()=>P_(1094,1114,cook(15,{view:'fq',pose:'hold',hat:KERS[2],hs:2,extra:`<g transform="translate(12,-20)"><ellipse rx="9" ry="3" fill="#fbf8f0" stroke-width="1.2"/><path d="M-4,-4 q4,6 8,0" fill="#e8f0f4" stroke-width="1"/></g>`}),'k202k')},
 {x:846,y:1096,w:50,h:100,say:'地上好多菜屑⋯掃完這邊又掉那邊！',art:()=>P_(846,1096,cook(16,{view:'side',pose:'low',hat:-1,hs:1,extra:`<path d="M11,-9 L22,-1" stroke="#7a5235" stroke-width="2.4"/><path d="M18,-4 L28,4 L24,8 L14,0Z" fill="#c9a06a" stroke-width="1.2"/>`}),'k202l')},
 {x:1316,y:1040,w:50,h:80,say:'嗚嗚⋯我沒有哭，是洋蔥害的啦！',art:()=>`<g transform="translate(1316,1040)">${STOOL}</g>`+P_(1316,1028,cook(17,{view:'fq',pose:'sit',mood:3,extra:`<path d="M-6,-30 q-1,4 0,6 M4,-30 q1,4 0,6" stroke="#9fd8f0" stroke-width="1.6"/>`}),'k202n')}];
/* ================= 走來走去的人（11-25 使用者：要很忙，有人進進出出）：CSS keyframes 沿路線走，走到一半換手上的東西 =================
   pts＝[x,y,停留秒數]；carry＝[去程拿的, 回程拿的] */
const WALK=[   /* 11-25 使用者：每一趟都要合理、不要從別人身上走過——柴從柴堆送到爐灶和麵包窯、髒盤子交給洗碗的人、菜從擺盤桌端出去 */
 {k:21,pts:[[1300,948,1],[1184,900,0],[1150,790,0],[944,752,1.2],[1150,790,0],[1184,900,0],[1300,948,1]],dur:13,carry:['wood','none'],say:'柴堆抱一捆，送到爐灶前！'},
 {k:24,pts:[[870,392,1],[752,392,1.4],[870,392,1]],dur:6,delay:-1,carry:['wood','none'],say:'麵包窯的火要一直旺旺的！'},
 {k:22,pts:[[1366,1110,0],[1250,1098,1.2],[1366,1110,.6]],dur:6,delay:-2,carry:['plates','none'],say:'大廳收回來的髒盤子，交給洗碗小弟！'},
 {k:20,pts:[[1366,1110,.4],[1252,962,0],[1076,914,1.2],[1252,962,0],[1366,1110,.4]],dur:11,delay:-5,carry:['none','dish'],say:'擺好盤的菜，我端去大廳！'},
 {k:23,pts:[[1366,1110,0],[1236,1068,0],[1140,1098,1],[1236,1068,0],[1366,1110,.6]],dur:9,delay:-7,carry:['bucket','none'],say:'洗碗水換新的囉！'}];
const CARRY={bowls:`<g transform="translate(14,-26)">${[0,1,2].map(k=>`<path d="M-8,${-k*4} Q-8,${4-k*4} 0,${4-k*4} Q8,${4-k*4} 8,${-k*4}Z" fill="#e8e0d0" stroke-width="1.1"/>`).join('')}</g>`,
 dish:`<g transform="translate(14,-28)"><ellipse rx="11" ry="3.4" fill="#fbf8f0" stroke-width="1.2"/><path d="M-9,-1 Q-9,-12 0,-12 Q9,-12 9,-1Z" fill="#c9ced4" stroke-width="1.2"/><circle cy="-13" r="1.6" fill="#c9ced4" stroke-width="1"/></g>`,
 wood:`<g transform="translate(14,-24)">${[[0,0],[0,-6],[3,-3]].map(([x,y])=>`<rect x="${x-9}" y="${y-3}" width="18" height="6" rx="3" fill="#9a6a3c" stroke-width="1.2"/>`).join('')}</g>`,
 bucket:`<g transform="translate(14,-16)"><path d="M-7,-8 L-6,6 H6 L7,-8Z" fill="#a8703f" stroke-width="1.2"/><ellipse cy="-8" rx="7" ry="2" fill="#bfe0ec" stroke-width="1"/><path d="M-7,-8 Q0,-16 7,-8" fill="none" stroke-width="1.2"/></g>`,
 plates:`<g transform="translate(14,-26)">${[0,1,2,3].map(k=>`<ellipse cy="${-k*3}" rx="10" ry="3" fill="#e8e4da" stroke-width="1.1"/>`).join('')}<path d="M-4,-10 l3,1 M3,-7 l2,1" stroke="#c9a06a" stroke-width="1"/></g>`,
 bread:`<g transform="translate(14,-22)"><path d="M-12,-2 H12 L9,6 H-9Z" fill="#c8945a" stroke-width="1.2"/>${[-6,0,6].map(x=>`<ellipse cx="${x}" cy="-4" rx="4" ry="3" fill="#d8963a" stroke-width="1"/>`).join('')}</g>`,none:''};
function walkers(){let css='',g='';
 WALK.forEach((w,i)=>{const P=w.pts,seg=[];let tot=0;for(let j=1;j<P.length;j++){const d=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);seg.push(d)}
  const stay=P.reduce((a,p)=>a+p[2],0),move=w.dur-stay,L=seg.reduce((a,b)=>a+b,0);let t=0,kf=[],fl=[],c1=[],half=0;
  P.forEach((p,j)=>{const a=f(100*t/w.dur);kf.push(`${a}%{transform:translate(${p[0]}px,${p[1]}px)}`);t+=p[2];const b=f(100*t/w.dur);kf.push(`${b}%{transform:translate(${p[0]}px,${p[1]}px)}`);
   if(j===Math.floor(P.length/2))half=b;
   if(j<seg.length){const dir=P[j+1][0]<p[0]?-1:1;fl.push(`${b}%{transform:scaleX(${dir})}`);t+=move*seg[j]/L}});
  css+=`@keyframes kw${i}202{${kf.join('')}}@keyframes kf${i}202{${fl.join('')}}@keyframes kc${i}202{0%,${half}%{opacity:1}${f(half+.01)}%,100%{opacity:0}}@keyframes kd${i}202{0%,${half}%{opacity:0}${f(half+.01)}%,100%{opacity:1}}`;
  const an=(n,ti)=>`style="animation:${n}${i}202 ${w.dur}s ${ti} infinite ${w.delay||0}s"`,body=(c)=>kid(cook(w.k,{view:'side',pose:'hold',legs:'walk',hat:w.k%2?HS:KERS[w.k%3],extra:CARRY[c]}));
  g+=`<g class="walk202" data-i="${i}" ${an('kw','linear')}><g ${an('kf','step-end')}><g transform="scale(${S13})"><g class="k202s"><g ${an('kc','step-end')}>${body(w.carry[0])}</g><g ${an('kd','step-end')}>${body(w.carry[1])}</g></g></g></g></g>`});
 return `<style>${css}</style>${g}`}
function decor(){setTimeout(build,0);return GROUPS.map(g=>g.art()).join('')}
/* 會動的東西放 roomQ（每局開始重畫）：撞歪的食材架、小火精靈、小學徒、出菜口的單子 */
const RACKART=`<rect x="0" y="-150" width="100" height="150" fill="#6e4a2c"/><rect x="5" y="-145" width="90" height="140" fill="#4e3420" stroke="none"/>${[40,90,140].map(l=>`<rect x="0" y="${-l-6}" width="100" height="7" fill="${WOODL}" stroke-width="1.6"/>`).join('')}
 ${basket(28,-46,C_(-6,-16,6,'#e8862e',1)+C_(6,-16,6,'#d8423a',1))}${basket(72,-46,C_(0,-17,7,'#efe6d2',1))}${basket(50,-96,C_(-6,-16,6,'#6aaa4a',1)+C_(6,-15,6,'#d9a560',1))}`;
let Qn=0;
function build(){const q=document.getElementById('roomQ');if(!q)return;Qn=0;document.querySelectorAll('#spr202').forEach(e=>e.remove());   /* 重玩：上一局團聚時搬到 roomA 的火精靈要拿掉 */
 q.innerHTML=`<g transform="translate(${RACK.x-50},${RACK.y})"><g class="rack202" id="rack202">${RACKART}</g></g>
  <g id="spr202" style="transform:translate(${ASH.x}px,${ASH.y+2}px)"><g class="hop202">${FIREDEF}${sprite(.72)}</g></g><g id="ash202" transform="translate(0,7)"><path d="M${ASH.x-26},${ASH.y+6} Q${ASH.x-20},${ASH.y-12} ${ASH.x-6},${ASH.y-10} Q${ASH.x+4},${ASH.y-16} ${ASH.x+14},${ASH.y-8} Q${ASH.x+24},${ASH.y-6} ${ASH.x+26},${ASH.y+6}Z" fill="#9a928a"/>${dots([[ASH.x-12,ASH.y-4],[ASH.x+6,ASH.y-6],[ASH.x+14,ASH.y]],1.6,'#6a625a')}</g>
  <g id="app202" style="transform:translate(${APP.x}px,${APP.y}px);transition:transform 1.1s ease-in-out"><g class="ain"><g class="k202n">${appArt('fq')}</g></g></g><g id="slips202"></g>`;
 /* 11-25 使用者：食材掉在地上，走過的人要擋住食材 → 走路的人畫在食材（roomI）上面的自己一層；點擊還是點得到下面的食材 */
 document.querySelectorAll('#walk202').forEach(e=>e.remove());const lI=document.getElementById('roomI');
 if(lI){const w=document.createElementNS(NSv,'g');w.id='walk202';w.setAttribute('pointer-events','none');['stroke','stroke-width','stroke-linejoin','stroke-linecap'].forEach(a=>w.setAttribute(a,lI.getAttribute(a)));w.innerHTML=walkers();lI.parentNode.insertBefore(w,lI.nextSibling)}
 drawSlips()}
function drawSlips(){const g=document.getElementById('slips202'),E=SECR();if(!g||!E)return;const cups=E.dbg.cups(),cur=E.dbg.cur();let s='',x=1074;
 cups.forEach((c,k)=>{if(c.done||k<cur)return;const big=k===cur;
  s+=`<g transform="translate(${x},74)"><path d="M0,-4 V2" stroke-width="1.4"/><rect x="-3" y="-6" width="6" height="5" fill="#9aa2ad" stroke-width="1"/><g transform="rotate(${big?0:(k*7)%9-4})"><rect x="${big?-13:-9}" y="2" width="${big?26:18}" height="${big?32:24}" fill="${big?'#fffaf0':'#f3ead6'}" stroke-width="1.4"/>${big?`<g transform="translate(0,17) scale(.55)">${dishArt(c.d)}</g>`:`<path d="M-5,9 h10 M-5,14 h8 M-5,19 h10" stroke="#a8977a" stroke-width="1.2"/>`}</g></g>`;x+=big?30:20});
 /* 等越久、單子越多：先夾在上面的鐵桿，夾不下就釘在窗框左右兩邊（越往下越多） */
 const slip=(sx,sy,rot)=>`<g transform="translate(${sx},${sy})"><g class="slp202"><g transform="rotate(${rot})"><rect x="-9" y="0" width="18" height="24" fill="#f3ead6" stroke-width="1.3"/><circle cy="3" r="2" fill="#c4473c" stroke-width="1"/><path d="M-5,9 h10 M-5,14 h7 M-5,19 h10" stroke="#a8977a" stroke-width="1.1"/></g></g></g>`;
 let side=0;for(let i=0;i<Qn;i++){if(x<=1190){s+=slip(x,76,(i*13)%11-5);x+=19}else{s+=slip(side%2?1200:1060,104+Math.floor(side/2)*30,side%2?7:-7);side++}}
 g.innerHTML=s}
const SECR=()=>H.SECRETS[N];
H.NGHOOKS.push(sc=>{if(sc!==N)document.querySelectorAll('#walk202').forEach(e=>e.remove())});
/* 速度壓力：慢的話，出菜口上面的單子越夾越多（每 16 秒一張，最多 5 張）；這道菜送出去，侍者把單子一起收走 */
const HURRY=[['侍者：主廚～又來一張單子囉！'],['侍者：大廳的客人開始敲盤子了⋯','侍者：可以快一點點嗎？國王在看這邊了！'],['侍者：單子快夾不下了！拜託快一點～','侍者：騎士們在唱「我們肚子餓」的歌了⋯'],['侍者：主廚！！大廳要暴動了啦！','侍者：再不上菜，國王要親自走進來了！']];
function spawn(){Qn++;drawSlips();try{H.tone(1320,.06,'triangle',.05);H.tone(1760,.08,'triangle',.05,.07);if(Qn>=3)H.tone(1320,.06,'triangle',.05,.2)}catch(_){}
 H.toast(pick(HURRY[Math.min(HURRY.length-1,Math.floor((Qn-1)/2))]),2200)}
function queueLeave(){if(!Qn)return;const n=Qn;setTimeout(()=>{Qn=0;drawSlips();H.toast(n>=4?'侍者：呼～終於！我一次把這些單子都送出去！':'侍者：太好了，我順便把單子收走～',1800)},2600)}

/* ================= 提示：小學徒跑過去指著缺的食材 ================= */
let appT=null;
function appGo(x,y,point){const a=document.getElementById('app202');if(!a)return;const cur=a._p||APP,left=x<cur.x;a._p={x,y};
 a.style.transform=`translate(${x}px,${y}px)`;const inn=a.querySelector('.ain');inn.innerHTML=`<g transform="scale(${left?-1:1},1)"><g class="run202">${appArt('side')}</g></g>`;
 setTimeout(()=>{if(a._p&&a._p.x===x&&a._p.y===y)inn.innerHTML=point?`<g transform="scale(${left?-1:1},1)">${appArt('side',1)}</g>`:appArt('fq')},1150)}
function onHint(o){clearTimeout(appT);const side=o.x>1300?-1:1;appGo(Math.max(640,Math.min(1340,o.x-34*side)),Math.max(640,o.y+26),1);
 setTimeout(()=>H.toast(pick(['小學徒：在這裡！在這裡！','小學徒：主廚要的就是這個！','小學徒：你看你看～這邊有一個！']),1800),1200);appT=setTimeout(()=>appGo(APP.x,APP.y,0),5200)}

/* ================= 料理動作（3A 攪拌：畫圓圈／3B 翻炒：快速往上甩／3C 揉麵：左右來回推） =================
   全畫面 #act202；每做對一下點亮外圈一顆小火光，全亮＝做好 → api.done()（room.js 接著讓主廚試吃）。 */
const ACTN={stir:12,fry:10,knead:12};
const ACTTXT={stir:'手指按住鍋子，<b>畫圓圈</b>攪拌！',fry:'手指按住平底鍋，<b>快速往上甩</b>！',knead:'手指按住麵團，<b>左右來回</b>用力推！'};
const ACTSLOW={stir:'<b>再轉快一點！</b>（一直畫圓圈）',fry:'<b>再快一點、再用力往上甩！</b>',knead:'<b>再快一點、推遠一點！</b>（左右來回）'};
const ov=document.createElement('div');ov.id='act202';ov.className='hide';document.body.appendChild(ov);
let A=null;
const icon42=id=>`<svg viewBox="-21 -21 42 42"><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ART[id]}</g></svg>`;
function bigArt(kind,items,base){const its=items.slice(0,12);let s=`<svg viewBox="-150 -150 300 300"><g stroke="${OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">`;
 if(kind==='stir'){s+=`<circle r="128" fill="#3a3d44"/><circle r="112" fill="#5a5f6a"/><circle id="aliq" r="100" fill="${base}"/><g id="aswirl">${its.map((o,i)=>{const a=i*2.4,r=26+(i%4)*17;return `<g class="abit" transform="translate(${f(Math.cos(a)*r)},${f(Math.sin(a)*r)}) scale(1.3)">${ART[o.id]}</g>`}).join('')}</g>
  <path d="M-150,-30 h22 M128,-30 h22" stroke-width="10"/><g id="aspoon"><path d="M0,0 L0,-150" stroke="#a8703f" stroke-width="9"/><ellipse cy="-6" rx="13" ry="19" fill="#c8945a"/></g>`}
 else if(kind==='fry'){s+=`<g transform="translate(0,90)"><path d="M-70,44 Q-60,20 -40,40 Q-30,10 -10,38 Q0,6 14,38 Q28,12 40,40 Q56,18 70,44Z" fill="#f8a030" stroke="none" class="fl202"/></g>
  <g id="apan"><path d="M104,46 L150,30" stroke-width="16"/><path d="M104,46 L150,30" stroke="#6a4a2a" stroke-width="10"/><path d="M-110,30 Q-108,74 0,76 Q108,74 110,30Z" fill="#2a2c30"/><ellipse cy="30" rx="110" ry="22" fill="#4a4d55"/><ellipse id="aliq" cy="32" rx="94" ry="15" fill="${base}"/>
  <g id="afood">${its.map((o,i)=>`<g class="abit" transform="translate(${-72+(i%6)*29},${18-Math.floor(i/6)*20}) scale(1.25)">${ART[o.id]}</g>`).join('')}</g></g>`}
 else{s+=`<rect x="-140" y="-20" width="280" height="130" rx="12" fill="#c9a06a"/><path d="M-140,10 H140 M-140,45 H140 M-140,80 H140" stroke="#b08a54" stroke-width="2"/>${dots([[-120,-6],[-96,96],[118,0],[104,92],[-40,100]],3,'#fbfaf6')}
  <g id="adough"><path id="aliq" d="M-80,40 Q-86,-30 0,-34 Q86,-30 80,40 Q60,70 0,70 Q-60,70 -80,40Z" fill="${base}"/><path d="M-50,-10 q20,-12 40,-4" fill="none" stroke="#fff8e8" stroke-width="4" opacity=".7"/>
  ${its.map((o,i)=>`<g class="abit" transform="translate(${-54+(i%4)*36},${-6+Math.floor(i/4)*24}) scale(1.1)">${ART[o.id]}</g>`).join('')}</g>`}
 return s+`</g></svg>`}
const BASECOL={stir:'#efe2c4',fry:'#7a5a3a',knead:'#f3e2c0'};
function act(c,api){const kind=c.d.act,NN=ACTN[kind];
 const ring=Array.from({length:NN},(_,i)=>{const a=-Math.PI/2+i*Math.PI*2/NN;return `<i style="left:${f(50+Math.cos(a)*44)}%;top:${f(50+Math.sin(a)*40)}%"></i>`}).join('');
 ov.innerHTML=`<div class="skin"><div class="sring">${ring}</div><div class="big" id="abig">${bigArt(kind,api.items,BASECOL[kind])}</div><div class="stxt">${ACTTXT[kind]}</div><div class="sn"><b id="aN">0</b> / ${NN}</div><button class="sbtn" id="aNo">先不要</button></div>`;
 ov.classList.remove('hide');A={kind,NN,n:0,api,c,end:false,col:api.mixCol()};
 ov.querySelector('#aNo').onclick=e=>{e.stopPropagation();ov.classList.add('hide');const a=A;A=null;a&&a.api.cancel()};
 const big=ov.querySelector('#abig'),ctr=()=>{const r=big.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,k:r.width/300}};
 let S_=null;
 /* 2026-11-26m 使用者：三種料理動作都要在 0.1 秒內（攪拌半圈、翻炒往上甩 48px、揉麵左右 58px 各自的時間門檻，毫秒） */
 const T202={stir:100,fry:100,knead:100};
 ov.onpointerdown=e=>{if(!A||A.end||e.target.closest('#aNo'))return;if(S_&&S_.pid!==e.pointerId)return; /* 2026-12-08 使用者：兩指會很快做完 → 只認第一根手指 */const t=performance.now();S_={pid:e.pointerId,x:e.clientX,y:e.clientY,t,acc:0,last:null,accT:t,low:e.clientY,lowT:t,top:e.clientY,armed:true,p0:{x:e.clientX,y:e.clientY,t},pf:{x:e.clientX,y:e.clientY,t},slowT:0};try{ov.setPointerCapture(e.pointerId)}catch(_){}};
 ov.onpointermove=e=>{if(!A||A.end||!S_||e.pointerId!==S_.pid)return;const x=e.clientX,y=e.clientY,t=performance.now();
  if(A.kind==='stir'){const C0=ctr(),dx=x-C0.x,dy=y-C0.y,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);const sp=ov.querySelector('#aspoon');if(sp)sp.setAttribute('transform',`translate(${f(dx/C0.k*.8)},${f(dy/C0.k*.8)}) rotate(${f(a*180/Math.PI+90)})`);
   if(r<22*C0.k){S_.last=null;return}if(S_.last!==null){let d=a-S_.last;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;S_.acc+=d;A.rot=(A.rot||0)+d*180/Math.PI;const sw=ov.querySelector('#aswirl');if(sw)sw.setAttribute('transform',`rotate(${f(A.rot)})`)}S_.last=a;
   if(Math.abs(S_.acc)>=Math.PI){if(t-S_.accT<=T202.stir)tick();else slow(t);S_.acc=0;S_.accT=t}return}
  if(A.kind==='fry'){if(S_.armed){if(y>S_.low){S_.low=y;S_.lowT=t}else if(S_.low-y>=48){if(t-S_.lowT<=T202.fry){tick();S_.armed=false;S_.top=y}else{slow(t);S_.low=y;S_.lowT=t}}}
   else{if(y<S_.top)S_.top=y;if(y-S_.top>=14){S_.armed=true;S_.low=y;S_.lowT=t}}
   const pan=ov.querySelector('#apan');if(pan)pan.setAttribute('transform',`translate(0,${f(Math.max(-40,Math.min(40,(y-S_.y)*.5)))})`);return}
  /* knead：左右半趟（照雪克杯的做法） */
  const p={x,y,t},dd=(m,n)=>Math.hypot(m.x-n.x,m.y-n.y),far=dd(S_.pf,S_.p0),cu=dd(p,S_.p0);
  const dg=ov.querySelector('#adough');if(dg)dg.setAttribute('transform',`translate(${f(Math.max(-50,Math.min(50,(x-S_.x)*.5)))},0) scale(${f(1+Math.min(.25,Math.abs(x-S_.x)/600))},${f(1-Math.min(.18,Math.abs(x-S_.x)/800))})`);
  if(cu>=far){S_.pf=p;return}if(far-cu<10&&dd(p,S_.pf)<10)return;
  const v={x:S_.pf.x-S_.p0.x,y:S_.pf.y-S_.p0.y},amp=Math.abs(v.x),dt=S_.pf.t-S_.p0.t;
  if(amp>=58&&Math.abs(v.x)>=1.4*Math.abs(v.y)&&dt>0&&dt<=T202.knead)tick();else if(amp>=28)slow(t);S_.p0=S_.pf;S_.pf=p};
 ov.onpointerup=ov.onpointercancel=e=>{if(S_&&e.pointerId!==S_.pid)return;S_=null;const pan=ov.querySelector('#apan');if(pan)pan.setAttribute('transform','');const dg=ov.querySelector('#adough');if(dg)dg.setAttribute('transform','')};
 function slow(t){if(t-(S_&&S_.slowT||0)<1400)return;if(S_)S_.slowT=t;const tx=ov.querySelector('.stxt');if(!tx)return;tx.innerHTML=ACTSLOW[A.kind];clearTimeout(tx._t);tx._t=setTimeout(()=>{if(tx.isConnected&&A)tx.innerHTML=ACTTXT[A.kind]},1400)}}
function tick(){if(!A||A.end)return;A.n++;const el=ov.querySelectorAll('.sring i')[A.n-1];if(el)el.classList.add('on');const nn=ov.querySelector('#aN');if(nn)nn.textContent=A.n;
 const big=ov.querySelector('#abig');if(big){big.classList.remove('hit');void big.offsetWidth;big.classList.add('hit')}
 const p=A.n/A.NN;ov.querySelectorAll('.abit').forEach((b,k)=>{b.style.opacity=f(1-p*.9);if(A.kind==='fry'){b.style.transition='transform .25s cubic-bezier(.3,1.6,.6,1)';b.style.transform=`translateY(${-30-(k%3)*12}px) rotate(${(k*90+A.n*60)%360}deg)`;setTimeout(()=>{b.style.transform=''},260)}else b.style.transform=`scale(${f(1-.7*p)})`});
 {const lq=ov.querySelector('#aliq');if(lq){const mix=(a,b,k)=>{const A_=parseInt(a.slice(1),16),B_=parseInt(b.slice(1),16),m=s=>Math.round(((A_>>s)&255)*(1-k)+((B_>>s)&255)*k);return '#'+[16,8,0].map(s=>m(s).toString(16).padStart(2,'0')).join('')};lq.setAttribute('fill',mix(BASECOL[A.kind],A.col,p))}}
 try{A.kind==='stir'?H.tone(420+A.n*30,.08,'sine',.07):A.kind==='fry'?(H.tone(180,.12,'sawtooth',.03),H.tone(900+Math.random()*300,.05,'triangle',.05,.03)):H.tone(160,.1,'sine',.08)}catch(_){}
 if(A.n>=A.NN){A.end=true;const tx=ov.querySelector('.stxt');if(tx)tx.innerHTML=A.kind==='knead'?'<b>麵團揉好了！</b>送進麵包窯⋯':'<b>做好了！</b>';try{[784,988,1175].forEach((q,k)=>H.tone(q,.14,'triangle',.12,k*.08))}catch(_){}
  const a=A;setTimeout(()=>{ov.classList.add('hide');A=null;a.api.done()},700)}}

/* ================= 出菜：盤子從爐灶飛到出菜口（揉麵的菜先進麵包窯烤一下）；侍者伸手接走 ================= */
function flyDish(c,a,b,D,done){const lA=document.getElementById('roomA');if(!lA)return done&&done();const g=document.createElementNS(NSv,'g');g.innerHTML=dishArt(c.d);lA.appendChild(g);const t0=performance.now();
 const st=t=>{if(!g.isConnected)return;const k=Math.max(0,Math.min(1,(t-t0)/D)),e=k*(2-k),x=a.x+(b.x-a.x)*e,y=a.y+(b.y-a.y)*e-Math.sin(k*Math.PI)*70;g.setAttribute('transform',`translate(${f(x)},${f(y)}) scale(1.2)`);
  if(k<1)requestAnimationFrame(st);else{g.remove();done&&done()}};requestAnimationFrame(st)}
function deliver(c){const from={x:CHEF.x+20,y:CHEF.y-40},sill={x:PASS.x,y:196},mouth={x:OVEN.x,y:OVEN.y-30};
 const toWin=p=>flyDish(c,p,sill,650,()=>{const lA=document.getElementById('roomA');if(!lA)return;const g=document.createElementNS(NSv,'g');g.innerHTML=`<g transform="translate(${sill.x},${sill.y}) scale(1.2)">${dishArt(c.d)}</g><g transform="translate(${sill.x+16},${sill.y-26})"><g class="rbub"><rect x="-26" y="-13" width="52" height="20" rx="9" fill="#fffaf0" stroke-width="1.6"/><text y="2" text-anchor="middle" font-size="12" fill="#2b2420" stroke="none" font-family="'Noto Sans TC',sans-serif">謝謝！</text></g></g>`;lA.appendChild(g);
  try{H.tone(1046,.08,'triangle',.06);H.tone(1318,.1,'triangle',.06,.08)}catch(_){}setTimeout(()=>g.remove(),1100)});
 if(c.d.act!=='knead'){toWin(from);return}
 /* 揉麵的菜：先進麵包窯（窯口亮一下），烤好再送出去 */
 flyDish(c,from,mouth,520,()=>{const lA=document.getElementById('roomA');const g=document.createElementNS(NSv,'g');g.innerHTML=`<circle cx="${mouth.x}" cy="${mouth.y}" r="44" fill="#ffcf6a" opacity=".55" stroke="none" class="rpulse"/>`;lA&&lA.appendChild(g);
  try{H.tone(220,.4,'sine',.05,0,330)}catch(_){}setTimeout(()=>{g.remove();toWin(mouth)},650)})}

/* ================= 開場：主廚一轉身撞到食材架 → 架子歪掉，食材滾得滿地都是 ================= */
const INTRO={from:{x:RACK.x,y:RACK.y-90},
 shake(){const r=document.getElementById('rack202');if(r){r.classList.remove('tip');r.classList.add('wob');setTimeout(()=>{r.classList.remove('wob');r.classList.add('tip')},560)}
  try{H.tone(110,.4,'sawtooth',.06);H.tone(70,.6,'triangle',.06,.25,40)}catch(_){}
  H.toast('主廚：哎呀呀呀——！',1600)},
 done(){const r=document.getElementById('rack202');if(r){r.classList.remove('wob');r.classList.add('tip')}}};

/* ================= 小故事「火精靈躲進爐灶」 =================
   提問的人＝小學徒（燒火的）→ 目標＝躲在麵包窯灰洞裡的小火精靈（縮得好小）→ 幫手＝拿大風箱的老幫廚 → 火精靈被風箱一吹又有力氣了 → 小學徒
   團聚：火精靈跳回爐灶島中間的大火口，爐火又穩穩的。 */
const sprMove=(x,y,dur)=>{const p=document.getElementById('spr202');if(!p)return;p.style.transition=`transform ${dur}s cubic-bezier(.4,-.3,.5,1.3)`;p.style.transform=`translate(${x}px,${y}px)`};
function puff(){const lA=document.getElementById('roomA');if(!lA)return;const g=document.createElementNS(NSv,'g');
 g.innerHTML=[0,1,2,3].map(k=>`<g transform="translate(${ASH.x+40+k*10},${ASH.y-14-k*4})"><g class="puff202" style="animation-delay:${k*.18}s"><circle r="10" fill="#fffaf0" opacity=".85" stroke="none"/></g></g>`).join('');lA.appendChild(g);setTimeout(()=>g.remove(),1800);
 try{[0,.25,.5].forEach(t=>H.tone(140,.2,'sine',.06,t,90))}catch(_){}}
const STORY={title:'火精靈躲進爐灶',who:'小學徒',names:{target:'小火精靈',helper:'老幫廚'},
 hit:{giver:{x:APP.x,y:APP.y,w:60,h:110},target:{x:ASH.x,y:ASH.y+10,w:70,h:60},helper:{x:HELP.x,y:HELP.y,w:64,h:120}},
 say:['主廚撞翻架子的時候，爐子裡有一團小火苗嚇得跳出來跑掉了⋯現在爐火一下大一下小。你可以幫我找找牠嗎？',
  '（小火精靈縮在麵包窯下面的灰洞裡，火苗變得好小好小⋯）嗚⋯好冷，我跳不回大爐子了⋯',
  '火苗冷到縮起來啦？我這個大風箱呼一下，牠就有力氣啦！',
  '（呼——！風箱一吹，小火精靈整個亮了起來）我有力氣了！我要回大爐子！'],
 wrong:{target:st=>st>=4?'小火精靈：（在窯門口蹦蹦跳）我好了！快告訴小學徒！':'小火精靈：（縮在灰洞裡，只露出一點點火苗）嗚⋯',helper:'老幫廚：爐火要旺，靠的就是我這把老風箱！'},
 after:{target:'灰洞空空的，小火精靈已經回到爐灶中間的大火口了。',helper:'老幫廚：瞧，爐火又旺又穩！'},
 act(step){if(step===3){puff();setTimeout(()=>{const p=document.querySelector('#spr202 .hop202');if(p)p.setAttribute('transform','scale(1.25)')},700)}
  if(step===4){const a=document.getElementById('ash202');if(a)a.style.display='none';sprMove(ASH.x+26,ASH.y+24,.7)}},
 reunion(E,done){const p=document.getElementById('spr202'),lA=document.getElementById('roomA');if(p&&lA)lA.appendChild(p);
  sprMove(860,420,.6);setTimeout(()=>{sprMove(990,500,.6);const q=document.querySelector('#spr202 .hop202');if(q)q.setAttribute('transform','scale(.85)')},620);try{H.tone(660,.1,'triangle',.06);H.tone(990,.12,'triangle',.06,.6)}catch(_){}
  setTimeout(()=>{const b=document.getElementById('bigfire202');if(b)b.setAttribute('transform',`translate(990,494) scale(1.1)`);H.burst(990,CHEF.y-40);done()},1400)},
 card:()=>`<defs>${FIREDEF.replace(/<\/?defs>/g,'')}</defs><g transform="translate(112,206) scale(2.4)">${dress(kid({view:'front',hat:HS,hs:0,hair:'#2b2420',skin:'#c98d5e',shirt:'#fbf9f2',pants:'#7a4a5a',top:'long',bottom:'pants',mood:1,arm:1,plain:1}),APRON('#e8a0b0','front'))}</g><g transform="translate(186,170) scale(2.2)">${sprite(1)}</g>`,
 clover:[{x:854,y:372,where:'麵包窯旁邊的柴火堆'},{x:1300,y:318,where:'調味料櫃下面'},{x:740,y:972,where:'左邊架子旁'},{x:1340,y:1214,where:'側門旁邊'},{x:1146,y:1084,where:'洗碗盆旁'},{x:930,y:1236,where:'下面矮架子的旁邊'}],
 bonus:[{x:612,y:1220},{x:1366,y:620}],
 hosts:[...[[642,1100],[690,1112],[1120,1226]].map(([x,y])=>({x,y:y-26,r:26,cx:x+20,cy:y+2,name:'這個木桶'})),...[[1000,1214],[1064,1218]].map(([x,y])=>({x,y:y-18,r:22,cx:x+18,cy:y+4,name:'這袋麵粉'})),{x:1190,y:1210,r:28,cx:1216,cy:1232,name:'這個木箱'},{x:1250,y:1220,r:22,cx:1272,cy:1236,name:'這個籃子'}]};

/* ================= 彩蛋：敲銅鍋（照小曲譜的顏色敲出〈小星星〉第一句）、胡椒罐（主廚打噴嚏，帽子彈起來） ================= */
let seq=[],songT=0;
function tapScene(x,y){
 for(const p of POTS){if(Math.abs(x-p.x)<17&&y>p.y-24&&y<p.y+20){const i=POTS.indexOf(p),el=document.querySelector(`.pot202[data-i="${i}"]`);if(el){el.classList.remove('ring202');void el.getBBox();el.classList.add('ring202')}
   try{H.tone(NOTEF[i],.5,'sine',.1);H.tone(NOTEF[i]*2,.3,'triangle',.03)}catch(_){}H.floatText&&H.floatText(p.x,p.y-30,'♪');
   seq.push(i);if(seq.length>MELODY.length)seq.shift();
   if(seq.join()===MELODY.join()&&performance.now()>songT){songT=performance.now()+6000;seq=[];setTimeout(song,500)}return true}}
 if(Math.abs(x-PEP.x)<15&&y>PEP.y-18&&y<PEP.y+16){sneeze();return true}
 if(x>WIN.x0-10&&x<WIN.x1+10&&y>60&&y<224){const E=SECR(),c=E&&E.dbg.cups()[E.dbg.cur()];H.toast(c&&!c.done?`侍者：${c.g.name}點的「${c.d.name}」，好了就放窗台上喔！`:'侍者：大廳好熱鬧！謝謝你們～',2400);return true}
 if(Math.abs(x-OVEN.x)<70&&y>OVEN.y-120&&y<OVEN.y-10){H.toast('麵包窯裡熱呼呼的，揉好的麵團都要送進來烤。',2000);return true}
 return false}
function song(){POTS.forEach((p,i)=>setTimeout(()=>{const el=document.querySelector(`.pot202[data-i="${i}"]`);if(el){el.classList.remove('ring202');void el.getBBox();el.classList.add('ring202')}H.burst(p.x,p.y)},i*120));
 try{[0,0,4,4,5,5,4,3,3,2,2,1,1,0].forEach((k,i)=>H.tone(NOTEF[k],.28,'triangle',.08,i*.3))}catch(_){}
 H.toast('🎵 叮叮噹噹——整排銅鍋一起唱起歌來了！\n主廚：哇！你是音樂家嗎？今晚的湯一定特別好喝！',4200)}
let snT=0;
function sneeze(){if(performance.now()<snT)return;snT=performance.now()+2200;const lA=document.getElementById('roomA');
 if(lA){const g=document.createElementNS(NSv,'g');g.innerHTML=`<g transform="translate(${PEP.x},${PEP.y-26})">${[0,1,2,3,4].map(k=>`<circle cx="${-6+k*4}" cy="${-k*6}" r="1.8" fill="#4a4a4a" stroke="none"/>`).join('')}</g>`;lA.appendChild(g);setTimeout(()=>g.remove(),900)}
 H.toast('主廚：哈⋯哈⋯',1200);
 setTimeout(()=>{const h=document.querySelector('#hat202 .hatin202');if(h){h.classList.remove('hatpop202');void h.getBBox();h.classList.add('hatpop202')}
  if(lA){const g=document.createElementNS(NSv,'g');g.innerHTML=`<g transform="translate(${CHEF.x-18},${CHEF.y-82})"><g class="sneeze202"><circle r="14" fill="#fffaf0" opacity=".9" stroke-width="1.4"/><text y="5" text-anchor="middle" font-size="12" font-weight="700" fill="#2b2420" stroke="none" font-family="'Noto Sans TC',sans-serif">啾</text></g></g>`;lA.appendChild(g);setTimeout(()=>g.remove(),1300)}
  try{H.tone(700,.06,'square',.05);H.tone(300,.3,'sawtooth',.05,.05,120)}catch(_){}H.toast('主廚：哈啾——！！⋯⋯咳，這胡椒真夠力！帽子都飛起來了。',2800)},1000)}

/* 完美料理徽章：廚師帽＋交叉的湯匙和叉子 */
const BADGE=`<svg viewBox="-60 -64 120 120"><g stroke="${OL}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><circle r="50" fill="#f2c24a"/><circle r="42" fill="#fbe7a0"/>
 <path d="M-30,30 L22,-24" stroke-width="7"/><path d="M-30,30 L22,-24" stroke="#c9ced4" stroke-width="4"/><ellipse cx="26" cy="-28" rx="8" ry="11" transform="rotate(45 26 -28)" fill="#c9ced4"/>
 <path d="M30,30 L-20,-20" stroke-width="7"/><path d="M30,30 L-20,-20" stroke="#c9ced4" stroke-width="4"/><path d="M-30,-14 L-14,-30 M-26,-10 L-12,-24 M-34,-18 L-18,-34" stroke-width="3"/>
 <g transform="translate(0,10) scale(1.4)"><path d="M-12,-14 L-13,-26 Q-20,-30 -12,-36 Q-9,-44 0,-41 Q9,-44 12,-36 Q20,-30 13,-26 L12,-14Z" fill="#fbf9f2"/><path d="M-12,-18 H12" stroke="#d9d2c0" stroke-width="1.4"/></g></g></svg>`;

/* ================= 註冊（room.js） ================= */
H.ROOM.make({n:N,title:'晚宴後廚',ings,drinks:dishes,guests,combos,
 think:{x:CHEF.x,y:300},
 zones:[{x:620,y:318,w:744,h:900},{x:625,y:930,w:86,h:4},{x:772,y:1136,w:176,h:4},{x:1206,y:596,w:24,h:4},{x:1262,y:728,w:24,h:4}],   /* 11-25 使用者：整間都可以掉食材，家具和人用 blocks 避開 */
 blocks:[{x:CHEF.x-200,y:CHEF.y-200,w:400,h:270},{x:APP.x-34,y:APP.y-120,w:68,h:128},{x:HELP.x-40,y:HELP.y-130,w:100,h:140},{x:KT.x-80,y:KT.y-110,w:170,h:160},
  ...GROUPS.filter(g=>g.w).map(g=>({x:g.x-g.w/2,y:g.y-g.h,w:g.w,h:g.h+10})),{x:1340,y:1000,w:40,h:180},
  {x:612,y:300,w:190,h:72},{x:790,y:320,w:66,h:44},{x:610,y:540,w:118,h:168},{x:610,y:826,w:118,h:178},{x:612,y:1046,w:104,h:72},{x:754,y:1140,w:212,h:90},{x:970,y:1166,w:310,h:80},{x:1230,y:300,w:140,h:30}],
 tender:CHEF,bar:PASS,taste:{x:1014,y:490},seats:[PASS,PASS,PASS],ropeY:200,decoys:true,tasteFirst:true,
 drawPeople,bubbles,vessel,decor,groups:GROUPS.filter(g=>g.w),intro:INTRO,act,deliver,onHint,spawn,queueLeave,qLen:()=>Qn,tapScene,
 cupArt:(d,col)=>dishArt(d,col),badge:BADGE,story:STORY,cap:12,
 bookTab:'料理',bookIcon:'🍲',bookArt,bookEmpty:'到晚宴後廚做出宴會菜，就會畫進食譜',bookTapTip:'點有顏色的菜，看食譜',
 tipTimes:{4:[45,75]},queueEvery:10,queueMax:6,door:{x:1360,y:1100},
 taster:()=>'主廚',happy:c=>`侍者：${c.g.name}說：「${c.g.happy}」`,
 words:{who:'主廚',vessel:'木盆',unit:'道',startB:'今晚要做的 3 道宴會菜',label:'宴會的菜單',head:'出菜口的單子',go:c=>`${{stir:'攪拌',fry:'翻炒',knead:'揉麵'}[c.d.act]}<br><small>開始煮</small>`,
  pourDone:'倒掉了，食材都放回原來的地方',dragTip:'按住食材，拖進最底下的木盆',busy:'等這道菜做好，再放下一道菜的食材',full:'木盆塞不下了！先開始煮，或倒掉重來',
  thinks:'主廚想著',perfect:'完美料理',perfectSub:'三道都沒放錯！',tips:'今晚的賞金',tab:'料理',empty:'在後廚找到食材，按住拖進木盆',
  order:c=>`侍者：${c.g.name}點了「${c.d.name}」！`,newRec:d=>`📜 新食譜！「${d.name}」記進收集冊「料理」分頁了`},
 lines:{open:'哎呀呀，我一轉身就把食材架撞翻了⋯宴會的菜還沒做呢！幫我把食材找回來，我們一起做菜吧！',next:'下一張單子來了！',
  redo:'沒關係，廚房裡誰都會拿錯。我們重新做一次！',idle:'火候、時間、心情，都要剛剛好。',weak:'味道好淡⋯好像少放了什麼。',
  wrongIng:t=>`這道菜怎麼有${t.name}？不是這道的食材啦！`,cheer:'三道菜都上桌了！大廳傳來一陣歡呼和掌聲！',perfect:'一樣都沒放錯！你有當主廚的天分。'},
 how:'<div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>找到食材按住<br>拖進木盆</div><div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/></svg>攪拌、翻炒、揉麵<br>做好一道菜</div><div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg>放錯了沒關係<br>重做一道</div>',
 rule:'主廚頭上的對話框寫著每樣食材要幾個。放齊了按下面的按鈕，照著做攪拌、翻炒或揉麵。放錯了要等主廚試吃才知道，沒關係，重做一道就好。',
 homeBtn:'回到奇幻晚宴',homeNote:'後廚的爐火，每晚都燒得旺旺的'});
H.SECRETS[N].actFinish=()=>{let k=0;while(A&&!A.end&&k++<40)tick()};

/* ================= 入口：第 20 關奇幻晚宴，後廚西南角（洗碗盆左邊、南牆角落）新開的小木門（3C） =================
   女主廚站在門口擦汗、門裡冒蒸氣、頭上「…」；點她或門 →「你一直盯著這邊看⋯要不要進來試試掌廚？」→ H.goLevel(202,1)。
   開放：奇幻晚宴 2 星（測試模式一直開）。圖層放在物件上面（主廚站在洗碗盆前面），H.RESERVE[20] 讓物件不要擠進來。 */
(function(){
const DOOR={x:628,y:2148},CH={x:676,y:2150};
(H.RESERVE[20]||(H.RESERVE[20]=[])).push([DOOR.x,DOOR.y,70,100],[CH.x,CH.y,56,110]);
const open20=()=>{if(H.testOn&&H.testOn())return true;try{return (+localStorage.getItem('townhunt-stars-L20')||0)>=2}catch(_){return false}};
const been=()=>{try{return JSON.parse(localStorage.getItem('townhunt-been')||'[]').includes(N)||!!localStorage.getItem('townhunt-best-L'+N)}catch(_){return false}};
(()=>{const cs=document.createElement('style');cs.textContent=`.st202e{animation:st202e 3s ease-out infinite}@keyframes st202e{0%{transform:translateY(0) scale(.5);opacity:0}25%{opacity:.8}100%{transform:translateY(-70px) scale(1.5);opacity:0}}
.wipe202{animation:wipe202 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 100%}@keyframes wipe202{50%{transform:translateX(-5px) rotate(-6deg)}}
.drop202{animation:drop202 1.6s ease-in infinite}@keyframes drop202{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(12px);opacity:0}}`;document.head.appendChild(cs)})();
/* 擦汗的女主廚（右手拿毛巾擦額頭） */
const chefWipe=()=>{const k=kid({view:'front',pose:'stand',hat:-1,hs:2,hair:'#5a3a24',skin:'#f0cfae',shirt:'#fbf9f2',pants:'#4a4f5c',top:'long',bottom:'pants',mood:1,arm:0,plain:1});
 return dress(k,APRON('#c4473c','front'))+`<g class="wipe202"><path d="M6,-14 L11,-24 L6,-34" fill="none" stroke="${OL}" stroke-width="5.2"/><path d="M6,-14 L11,-24 L6,-34" fill="none" stroke="#fbf9f2" stroke-width="3.2"/><path d="M1,-40 H12 V-31 H1Z" fill="#e8f0f4" stroke-width="1.2"/></g>${TALLHAT}
  <path class="drop202" d="M-14,-36 q-2,4 0,6 q2,-2 0,-6Z" fill="#9fd8f0" stroke-width=".8"/>`};
const doorArt=()=>`<g transform="translate(${DOOR.x},${DOOR.y})"><rect x="-30" y="-104" width="60" height="104" fill="#8b7563"/><path d="M-30,-70 H30 M-30,-36 H30 M0,-104 V-70 M-15,-70 V-36 M15,-70 V-36 M0,-36 V0" stroke="#735f4f" stroke-width="1.2"/>
 <path d="M-22,0 V-60 Q0,-84 22,-60 V0Z" fill="#2a1c18"/><ellipse cx="0" cy="-30" rx="20" ry="26" fill="#ffb04a" opacity=".35" stroke="none"/><path d="M-22,0 V-60 Q0,-84 22,-60 V0" fill="none" stroke="#6a4228" stroke-width="4"/>
 <path d="M-22,0 V-60 Q-14,-72 -6,-74 L-14,-2Z" fill="#a8703f"/>${[0,1,2].map(k=>`<g transform="translate(${-4+k*8},-64)"><g class="st202e" style="animation-delay:${k*1}s"><circle r="9" fill="#fffaf0" opacity=".8" stroke="none"/><circle cx="7" cy="-3" r="6" fill="#fffaf0" opacity=".8" stroke="none"/></g></g>`).join('')}</g>`;
function layer(){let lo=document.getElementById('kit202L');if(!lo){const il=document.getElementById('itemsL');if(!il)return null;lo=document.createElementNS(NSv,'g');lo.id='kit202L';['stroke','stroke-width','stroke-linejoin','stroke-linecap'].forEach(a=>lo.setAttribute(a,il.getAttribute(a)));il.parentNode.insertBefore(lo,il.nextSibling)}return lo}
function draw(){const lo=layer();if(!lo)return;
 lo.innerHTML=doorArt()+`<g transform="translate(${CH.x},${CH.y}) scale(1.05)">${chefWipe()}${been()?'':`<g class="qbob">${H.bubble(14,-92,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`}</g>`}
H.NGHOOKS.push(sc=>{const lo=document.getElementById('kit202L');if(lo)lo.innerHTML='';if(sc!==20||!open20()||!LEVELS[N])return;draw()});
const ov2=document.createElement('div');ov2.className='overlay hide';ov2.id='kit202Ov';document.body.appendChild(ov2);
let pausedAt=0;const pause=()=>{if(pausedAt)return;pausedAt=performance.now();H.clockHold()},resume=()=>{const g=H.game();if(pausedAt&&g.running)g.t0+=performance.now()-pausedAt;pausedAt=0;H.clockRun(false)};
function ask(){pause();const can=!H.canDiscover||H.canDiscover(N);const pv=`<div style="width:120px;margin:0 auto 8px;border:2px solid #2b2420;border-radius:10px;overflow:hidden">${kitPreview()}</div>`;
 if(!can){ov2.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center">${pv}<b style="font-size:21px;display:block;margin-bottom:6px">明天再來吧</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">今天已經發現兩個新地方了，腳有點痠⋯<br>新的冒險明天再出發吧！走過的地方隨時都能回去玩。</p><button class="pbtn" id="k202ok">好</button></div>`;
  ov2.classList.remove('hide');ov2.querySelector('#k202ok').onclick=()=>{ov2.classList.add('hide');resume()};return}
 const again=been();
 ov2.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center">${pv}<b style="font-size:21px;display:block;margin-bottom:6px">${again?'要再進後廚幫忙嗎？':'要進後廚試試手藝嗎？'}</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">${again?'女主廚：你來啦！出菜口的單子又夾滿了～':'女主廚：呼⋯好熱！咦？你一直盯著這邊看⋯<br>要不要進來試試掌廚？今晚的宴會菜還差好多道呢！'}</p><button class="pbtn" id="k202go">🍳 跟主廚進後廚</button><div style="display:flex;margin-top:10px"><button class="sbtn" id="k202wait" style="flex:1">下次再說</button></div></div>`;
 ov2.classList.remove('hide');
 ov2.querySelector('#k202go').onclick=()=>{ov2.classList.add('hide');pausedAt=0;H.goLevel(N,1)};
 ov2.querySelector('#k202wait').onclick=()=>{ov2.classList.add('hide');resume();H.toast('女主廚：好喔～想來的時候，推開這扇小門就對了！',2600)}}
const prevTap=H.TAPHOOKS[20];
H.TAPHOOKS[20]=(x,y)=>{if(H.scene()===20&&open20()&&document.getElementById('kit202L')&&((Math.abs(x-CH.x)<26&&y>CH.y-140&&y<CH.y+10)||(Math.abs(x-DOOR.x)<28&&y>DOOR.y-90&&y<DOOR.y+6))){
  try{H.tone(523,.08,'triangle',.06);H.tone(659,.1,'triangle',.05,.08)}catch(_){}setTimeout(ask,250);return true}
 return prevTap?prevTap(x,y):false};
/* 預覽圖（120×84）：石牆、麵包窯的火光、吊著的銅鍋 */
function kitPreview(){return `<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#8b7563"/><rect y="56" width="120" height="28" fill="#a68f70"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round">
 <path d="M8,56 V36 Q8,14 30,13 Q52,14 52,36 V56Z" fill="#c4704a"/><path d="M20,56 V42 Q30,30 40,42 V56Z" fill="#2a1c18"/><path d="M24,56 Q24,46 30,42 Q36,46 36,56Z" fill="#f8a030" stroke="none"/>
 <path d="M58,6 H116" stroke-width="2.4"/>${[66,80,94,108].map(x=>`<path d="M${x},6 V12" stroke-width="1"/><path d="M${x-6},12 H${x+6} V18 Q${x+6},22 ${x},22 Q${x-6},22 ${x-6},18Z" fill="#c8743a"/>`).join('')}
 <path d="M64,56 V44 H112 V56Z" fill="#3a3d44"/><path d="M72,44 V30 H90 V44Z" fill="#5a5f6a"/><ellipse cx="81" cy="30" rx="9" ry="2.6" fill="#f0a040"/></g>
 ${[0,1].map(k=>`<circle cx="${78+k*8}" cy="${22-k*6}" r="${5+k}" fill="#fffaf0" opacity=".7"/>`).join('')}</svg>`}
if(H.NEXTINFO[N]&&!H.NEXTINFO[N].pv)H.NEXTINFO[N].pv=kitPreview;
/* 過場：跟著女主廚穿過冒蒸氣的小門，走進後廚（背後視角，地磚往下捲；蒸氣散開後看到銅鍋和爐火） */
H.RIDES.kitchen202={text:'跟著女主廚，穿過熱呼呼的蒸氣⋯',every:650,tick:k=>H.tone(k%2?262:330,.1,'triangle',.03),svg:()=>{
 const VB='viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"',GS=`stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
 let s=`<style>@keyframes fl202r{from{transform:translateY(-40px)}to{transform:translateY(0)}}.fl202r{animation:fl202r .7s linear infinite}
 @keyframes sm202r{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.8)}}.sm202r{animation:sm202r 3.4s ease-in forwards;transform-box:fill-box;transform-origin:50% 50%}
 @keyframes wk202r{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}.wk202r{animation:wk202r .45s ease-in-out infinite}
 @keyframes gl202r{50%{opacity:.6}}.gl202r{animation:gl202r 1.2s ease-in-out infinite}</style>`;
 /* 牆＋吊鍋＋窯 */
 s+=`<svg ${VB}><rect width="400" height="300" fill="#8b7563"/><g ${GS}><path d="M20,30 H380" stroke-width="5"/>${[50,100,150,200,250,300,350].map((x,i)=>`<path d="M${x},30 V44" stroke-width="1.6"/><path d="M${x-16},44 H${x+16} V58 Q${x+16},70 ${x},70 Q${x-16},70 ${x-16},58Z" fill="#c8743a"/>`).join('')}
  <path d="M40,300 V200 Q40,120 120,118 Q200,120 200,200 V300Z" fill="#c4704a"/><path d="M80,300 V240 Q120,196 160,240 V300Z" fill="#2a1c18"/><path class="gl202r" d="M92,300 Q90,262 110,246 Q118,268 124,256 Q134,236 146,250 Q152,274 150,300Z" fill="#f8a030" stroke="none"/>
  <path d="M230,300 V250 H380 V300Z" fill="#3a3d44"/><path d="M260,250 V206 H320 V250Z" fill="#5a5f6a"/><ellipse cx="290" cy="206" rx="30" ry="7" fill="#f0a040"/></g></svg>`;
 /* 地磚（往下捲） */
 s+=`<svg ${VB}><rect y="300" width="400" height="300" fill="#a68f70"/><g class="fl202r">${Array.from({length:9},(_,k)=>`<path d="M0,${300+k*40} H400" stroke="#8d775a" stroke-width="${1+k*.3}"/>`).join('')}</g></svg>`;
 /* 主廚在前面走、主角在後面跟（背後視角） */
 s+=`<svg ${VB}><g ${GS}><g transform="translate(220,470) scale(2.2)"><g class="wk202r">${dress(kid({view:'back',pose:'walk',hat:-1,hs:2,hair:'#5a3a24',skin:'#f0cfae',shirt:'#fbf9f2',pants:'#4a4f5c',top:'long',bottom:'pants',plain:1}),APRON('#c4473c','back'))}${TALLHAT}</g></g>
  <g transform="translate(150,600) scale(3)"><g class="wk202r" style="animation-delay:-.2s">${kid({view:'back',pose:'walk',hat:-1,hs:0,top:'tee',bottom:'pants'})}</g></g></g></svg>`;
 /* 蒸氣（一開始蓋住，慢慢散開） */
 s+=`<svg ${VB}>${[[80,200,90],[200,160,110],[320,220,90],[140,340,100],[280,330,110],[200,450,120],[60,480,80],[350,470,80]].map(([x,y,r])=>`<g class="sm202r"><circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf0" opacity=".9"/></g>`).join('')}</svg>`;
 return s}};
H.dbg.kit202={DOOR,CH,ask,open20,draw};
})();
})();
