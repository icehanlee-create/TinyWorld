/* 奇幻小鎮大搜查．室內小關卡引擎 room.js（2026-11-24 起，第一間：沉船酒館 201）
   玩法（PRD《奇幻小鎮大搜查-酒吧PRD》）：
   - 一個畫面就是整間房間（不用拖；兩指放大最多約 2 倍，放大後才能拖）。
   - 每局從飲料池挑 3 杯（第 1 杯 2 種材料、第 2、3 杯各 3 種，材料不重複＝8 種），客人池挑 3 位。
   - 下方是「點單圖卡」：客人頭像、材料格（每格 3 個圓點）、雪克杯。點到材料（或干擾物）→ 飛進雪克杯、填一個圓點，
     當下分不出對錯；是後面幾杯的材料 → 先放進備料桶，輪到那一杯時自動倒進雪克杯。
   - 一杯湊滿 → 調酒師搖杯 → 吊籃沿天花板繩索送到客人 → 客人喝：全對就愛心、換下一位；
     有干擾物 → 客人好笑的反應＋「這杯放了什麼」小卡 → 整杯重做（干擾物消失、放對的回原位）。
   - 放錯不影響星星；三杯都沒放錯＝完美調酒徽章（townhunt-perfect）。做過的飲料記在 townhunt-drinks（跨酒吧格式 {酒吧編號:[飲料 id]}）。
   控制器跟秘境一樣登記在 SECRETS[n]（core.js 用 SEC()／ROOMC() 叫它）：items、start、tap、hint、hintMsg、tray、counts、startInfo。
   各間的場景與資料寫在 level{n}.js，用 H.ROOM.make({...}) 註冊（欄位見 make 開頭的說明）。 */
(function(){
const H=window.TH;if(!H||H.ROOM)return;
const {f,OL,SECRETS,ART}=H;
const NSv='http://www.w3.org/2000/svg',$=s=>document.querySelector(s);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(_){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}};

/* ---------- 樣式：點單圖卡、「這杯放了什麼」小卡 ---------- */
const css=document.createElement('style');css.textContent=`
body.room #joy{display:none!important}
body.secret.room .fstat{display:flex!important}
body.room #chips{justify-content:center;padding:2px 8px;overflow:visible}
.rcard{display:flex;align-items:center;gap:8px;background:repeating-linear-gradient(90deg,#c8925a 0 46px,#b8844e 46px 48px);border:2.5px solid #2b2420;border-radius:12px;padding:6px 8px;box-shadow:0 3px 0 #2b2420;position:relative}
.rcard::before,.rcard::after{content:'';position:absolute;top:-12px;width:2px;height:12px;background:#7a5a3a}.rcard::before{left:22px}.rcard::after{right:22px}
.rcard.flip{animation:rflip .5s ease-out}@keyframes rflip{0%{transform:rotateY(90deg)}100%{transform:rotateY(0)}}
.rcard .rface{width:42px;height:42px;border-radius:50%;border:2.5px solid #2b2420;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:#2b2420;flex:none}
.rcard .rings{display:flex;gap:6px}
.rcard .rcell{display:flex;flex-direction:column;align-items:center;gap:2px;position:relative}
.rcard .rcell .ic{width:40px;height:40px;border:2px solid #2b2420;border-radius:9px;background:#fbf3e2;display:block}
.rcard .rcell .ic svg{width:100%;height:100%;display:block}
.rcard .rcell .dots{display:flex;gap:3px}.rcard .rcell .dots i{width:8px;height:8px;border-radius:50%;border:1.5px solid #2b2420;background:#fbf3e2}.rcard .rcell .dots i.on{background:#a8461f}
.rcard .rcell .ok{position:absolute;right:-5px;top:-5px;width:18px;height:18px;border-radius:50%;background:#5a9a4a;color:#fff;font-size:11px;line-height:18px;text-align:center;border:1.5px solid #2b2420;display:none}
.rcard .rcell.done .ok{display:block}
.rcard .rcell.bump .ic{animation:rbump .35s}@keyframes rbump{40%{transform:scale(1.2)}}
.rcard .rshk{width:44px;height:44px;border-radius:50%;border:2.5px solid #2b2420;background:#cfd6d8;display:flex;align-items:center;justify-content:center;flex:none;position:relative}
.rcard .rshk svg{width:30px;height:30px}.rcard .rshk b{position:absolute;bottom:-8px;right:-6px;background:#2b2420;color:#fffaf0;font-size:10px;border-radius:8px;padding:0 5px}
.rcard .rshk.shake svg{animation:rshk .18s 6}@keyframes rshk{50%{transform:rotate(18deg)}}
#roomCard{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:rgba(30,24,20,.45)}
#roomCard.hide{display:none}
#roomCard .rc{background:repeating-linear-gradient(90deg,#c8925a 0 52px,#b8844e 52px 54px);border:3px solid #2b2420;border-radius:16px;box-shadow:0 5px 0 #2b2420;padding:14px 14px 12px;max-width:340px;text-align:center;position:relative}
#roomCard .rc::before{content:'';position:absolute;left:50%;top:-26px;width:2px;height:26px;background:#7a5a3a}
#roomCard .rrow{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
#roomCard .rit{position:relative;width:52px;height:52px;border:2px solid #2b2420;border-radius:10px;background:#fbf3e2}
#roomCard .rit svg{width:100%;height:100%}
#roomCard .rit .mk{position:absolute;right:-6px;top:-6px;width:20px;height:20px;border-radius:50%;color:#fff;font-size:13px;line-height:20px;border:1.5px solid #2b2420}
#roomCard .rit.ok .mk{background:#5a9a4a}#roomCard .rit.bad .mk{background:#c4473c}
#roomCard .rit.bad{border-color:#c4473c}
#roomCard .rfix{display:flex;align-items:center;gap:4px;margin:2px}#roomCard .rfix .ar{font-size:18px}
#roomCard .tap{margin-top:10px;font-size:12px;color:#6b5a48}
.rcard .rtip{display:flex;flex-direction:column;gap:2px;flex:none}.rcard .rtip i{width:13px;height:13px;border-radius:50%;border:1.5px solid #2b2420;background:#e9d6b4;opacity:.35;transition:opacity .4s,background .4s}.rcard .rtip i.on{background:#f2c24a;opacity:1}
#roomTips{margin:2px auto 8px;font-size:15px;text-align:center}#roomTips b{color:#a8461f;font-size:18px}#roomTips small{display:block;color:#7a6a58;font-size:12px}
.rbub{animation:rbub 2.4s ease-out forwards}@keyframes rbub{0%{opacity:0;transform:translateY(6px)}12%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0}}
.rcoin{animation:rcoin 1.3s ease-out forwards}@keyframes rcoin{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-70px);opacity:0}}
#stage.rquake{animation:rquake 1.1s ease-out}@keyframes rquake{0%{transform:none}8%{transform:translate(-14px,6px) rotate(-1.6deg)}18%{transform:translate(12px,-5px) rotate(1.3deg)}30%{transform:translate(-9px,4px) rotate(-.9deg)}44%{transform:translate(6px,-2px) rotate(.6deg)}60%{transform:translate(-3px,1px) rotate(-.3deg)}100%{transform:none}}
.rcard .rface{overflow:hidden}.rcard .rface svg{width:46px;height:46px;display:block}
.rcard::before,.rcard::after{background:#e0cfa8!important;width:2.5px!important}
#roomCard .tap{color:#3a2a1c!important}
.rsip{animation:rsip 1.2s ease-in-out 1}@keyframes rsip{40%{transform:rotate(-30deg) translate(4px,-6px)}}
.rpuff{animation:rpuff 1.1s ease-out forwards}@keyframes rpuff{0%{transform:scale(.3)}30%{transform:scale(1.25)}100%{transform:scale(1);opacity:0}}
#roomBadge{position:fixed;inset:0;z-index:45;display:flex;align-items:center;justify-content:center;pointer-events:none}
#roomBadge .rb{display:flex;flex-direction:column;align-items:center;animation:rbadge 3.2s ease-out forwards}
#roomBadge svg{width:170px;height:170px;filter:drop-shadow(0 4px 0 rgba(43,36,32,.5))}#roomBadge b{margin-top:-8px;background:#a8461f;color:#fffaf0;border:2.5px solid #2b2420;border-radius:14px;padding:4px 14px;font-size:18px}
@keyframes rbadge{0%{transform:scale(.2) rotate(-20deg);opacity:0}15%{transform:scale(1.12) rotate(4deg);opacity:1}25%{transform:scale(1) rotate(0)}85%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}
#roomTips .rbm svg{width:34px;height:34px;vertical-align:middle;margin-right:4px}
.rcard .rcell .ic{position:relative}.rcard .rcell .ic em{position:absolute;right:-6px;bottom:-5px;font-style:normal;font-size:12px;font-weight:700;background:#2b2420;color:#fffaf0;border-radius:8px;padding:0 4px;line-height:15px}
.rcard .rshk{width:64px!important;height:64px!important;background:radial-gradient(circle at 40% 35%,#eef4f4,#b8c6c8)!important;box-shadow:inset 0 0 0 3px rgba(255,255,255,.5)}.rcard .rshk svg{width:42px!important;height:42px!important}
.rcard .rshk b{font-size:12px!important;right:-4px!important;bottom:-6px!important}
.rcard .rshk .rmix{position:absolute;inset:6px;border-radius:50%;overflow:hidden;filter:blur(1.4px);opacity:.5;pointer-events:none}.rcard .rshk .rmix svg{position:absolute;width:20px!important;height:20px!important;margin:-10px 0 0 -10px}
.rcard .rshk>svg{position:relative;opacity:.85}
.rcard .rshk.over{transform:scale(1.18);box-shadow:0 0 0 4px #ffd36a}.rcard .rshk{transition:transform .15s}
.rcard .rshk.gulp{animation:rgulp .35s}@keyframes rgulp{40%{transform:scale(1.22) rotate(-6deg)}}
#roomGhost{position:fixed;left:0;top:0;width:68px;height:68px;z-index:50;pointer-events:none;display:none;filter:drop-shadow(0 6px 4px rgba(0,0,0,.35))}#roomGhost.on{display:block}#roomGhost svg{width:100%;height:100%}
.rclv{animation:rclv 1.4s ease-in-out infinite}@keyframes rclv{50%{opacity:.6}}
.rbar{display:flex;align-items:flex-end;justify-content:center;gap:10px;padding:2px 6px}
.rbar button{border:2.5px solid #2b2420;border-radius:14px;box-shadow:0 3px 0 #2b2420;font-weight:700;font-size:15px;padding:8px 12px;margin-bottom:8px;color:#2b2420}
.rbar button:disabled{opacity:.4;box-shadow:none}.rbar .rpour{background:#e9e2d4}.rbar .rgo{background:#f2c24a;line-height:1.15}.rbar .rgo small{font-size:12px}
.rbar .rtip{display:flex;flex-direction:column;gap:3px;margin-bottom:12px}.rbar .rtip i{width:14px;height:14px;border-radius:50%;border:1.5px solid #2b2420;background:#e9d6b4;opacity:.35;transition:opacity .4s}.rbar .rtip i.on{background:#f2c24a;opacity:1}
.rshk2{position:relative;width:88px;height:134px;flex:none;transition:transform .15s}
.rshk2 .rtop,#roomShake .sbig .rtop{position:absolute;left:0;top:0;width:100%;height:34%;overflow:visible;z-index:2}
.rshk2 .rglass,#roomShake .sbig .rglass{position:absolute;left:0;top:30%;width:100%;height:70%;background:linear-gradient(90deg,rgba(220,236,240,.92),rgba(250,252,252,.7) 40%,rgba(200,220,226,.92));clip-path:polygon(0 0,100% 0,82% 97%,78% 100%,22% 100%,18% 97%);overflow:hidden}
.rshk2 .rline,#roomShake .sbig .rline{position:absolute;left:0;top:30%;width:100%;height:70%;overflow:visible;pointer-events:none}
.rshk2 .rglass svg{position:absolute;width:24px;height:24px;margin:0;filter:saturate(.85);opacity:.92}
.rshk2 b{position:absolute;right:-8px;bottom:-4px;background:#2b2420;color:#fffaf0;font-size:12px;border-radius:9px;padding:1px 6px}
.rshk2.full b{background:#c4473c}.rshk2.over{transform:scale(1.1)}.rshk2.over .rglass{box-shadow:0 0 0 4px #ffd36a}
.rshk2.gulp{animation:rgulp .35s}.rshk2.nope{animation:rnope .4s}@keyframes rnope{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.rshk2.shake{animation:rshk3 .16s 9}@keyframes rshk3{50%{transform:rotate(12deg) translateY(-4px)}}
#roomCard .rit.miss{border-style:dashed;opacity:.8}#roomCard .rit.miss .mk{background:#8a7a6a}#roomCard .rfix .ar{font-size:14px;font-weight:700}
.rthink{animation:rthink .4s ease-out}@keyframes rthink{from{opacity:0}}
#roomShake{position:fixed;inset:0;z-index:42;background:rgba(18,30,36,.72);display:flex;align-items:center;justify-content:center;touch-action:none}#roomShake.hide{display:none}
#roomShake .skin{position:relative;width:min(92vw,380px);height:min(86vh,560px);display:flex;flex-direction:column;align-items:center;justify-content:center}
#roomShake .sring{position:absolute;inset:0;pointer-events:none}#roomShake .sring i{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);background:#5a6a70;transition:background .2s,transform .2s}
#roomShake .sring i.on{background:#bff0ff;transform:scale(1.35);filter:drop-shadow(0 0 6px #9fe0ff)}
#roomShake .sbig{position:relative;width:122px;height:236px;transition:transform .09s ease-out}#roomShake .sbig.hit{animation:skhit .18s}@keyframes skhit{50%{filter:drop-shadow(0 0 14px #bff0ff)}}

#roomShake .rglass svg{position:absolute;width:30px;height:30px;transition:transform .15s,opacity .2s}
#roomShake .sliq{position:absolute;left:0;right:0;bottom:0;height:8%;opacity:.25;transition:height .2s,opacity .2s}#roomShake .sfoam{position:absolute;left:-4px;right:-4px;top:-8px;height:14px;border-radius:8px;background:radial-gradient(circle at 20% 50%,#fffaf0 5px,transparent 6px),radial-gradient(circle at 50% 40%,#fffaf0 6px,transparent 7px),radial-gradient(circle at 80% 55%,#fffaf0 5px,transparent 6px),rgba(255,250,240,.85)}
#roomShake .sice{position:absolute;width:20px;height:20px;border-radius:5px;background:rgba(220,246,255,.95);border:2px solid #7ab8d0;animation:skice .3s ease-in-out infinite alternate}@keyframes skice{to{transform:translateY(8px) rotate(25deg)}}
#roomShake .stxt{margin-top:26px;color:#fffaf0;font-size:17px;text-align:center}#roomShake .stxt b{color:#ffd36a}
#roomShake .sn{color:#bff0ff;font-size:15px;margin-top:4px}#roomShake .sn b{font-size:22px}
#roomShake .sbtn{position:absolute;bottom:6px;min-height:40px;padding:6px 18px}
.rpulse{animation:rpulse 1s ease-in-out infinite}@keyframes rpulse{50%{opacity:.25}}
.rshake{animation:rshk2 .16s infinite}@keyframes rshk2{50%{transform:translate(3px,-2px) rotate(10deg)}}
.rheart{animation:rheart 1.6s ease-out forwards}@keyframes rheart{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(-40px);opacity:0}}
`;document.head.appendChild(css);
const card=document.createElement('div');card.id='roomCard';card.className='hide';document.body.appendChild(card);

/* 雪克杯小圖（圖卡右邊） */
const SHAKER=`<svg viewBox="-16 -20 32 40"><g stroke="${OL}" stroke-width="2" stroke-linejoin="round"><path d="M-9,-6 L9,-6 L7,17 L-7,17Z" fill="#dfe6e8"/><path d="M-8,-6 L-6,-12 L6,-12 L8,-6Z" fill="#c4ced2"/><rect x="-3" y="-17" width="6" height="5" rx="2" fill="#c4ced2"/></g></svg>`;

const cupOf=(C,d,col)=>C.cupArt?C.cupArt(d,col):`<path d="M-6,-8 L6,-8 L5,8 L-5,8Z" fill="${col||d.col}"/>`;
function make(C){
 /* C：n、ings[{id,name,short,decoy:{id,name,short,line}}]（14 種）、drinks[{id,name,ings:[id],cup,col,happy?}]（8 杯）、
    guests[{id,name,ch,col,tone:'A'|'B',order,happy}]（6 位）、zones[{x,y,w,h}]（物件可以藏的範圍）、blocks[{x,y,w,h}]（不能放）、
    tender{x,y}、bar{x,y}（點單的客人站的位置）、seats[{x,y}×3]（等候的客人）、basket{x,y}、ropeY（吊籃繩索高度）、
    decoys（true＝有干擾物）、lines{open,next,redo,idle,cheer,perfect,full}、tapScene(x,y)（點到佈景，回傳 true＝處理過）、
    personArt(who,state)（畫人，who＝'tender' 或 guest 物件）、howTo、rule、homeBtn、homeNote */
 BOOK[C.n]=C;
 const E={C,room:true,how:C.how,rule:C.rule,homeBtn:C.homeBtn,homeNote:C.homeNote};SECRETS[C.n]=E;
 const ING={},DEC={};C.ings.forEach(t=>{ING[t.id]=t;DEC[t.decoy.id]=t});
 /* 2026-11-25 晚宴後廚 202 起：酒吧寫死的字改成 C.words 可以換（沒給就是酒吧的字） */
 const W=Object.assign({who:'調酒師',vessel:'雪克杯',unit:'杯',startB:'今晚要調的 3 杯飲料',label:'今晚的點單',head:'客人的點單',go:()=>'搖一搖<br><small>上桌</small>',
  pourDone:'倒掉了，材料都放回原來的地方',dragTip:'按住材料，拖進最底下的雪克杯',busy:'等這一杯送出去，再放下一杯的材料',
  full:'雪克杯塞不下了！先搖一搖送給客人，或倒掉重來',thinks:'調酒師心裡想著',perfect:'完美調酒',perfectSub:'三杯都沒放錯！',tips:'今晚的小費',tab:'調酒',
  order:c=>`${c.g.name}：${c.g.order}來一杯「${c.d.name}」！`,newRec:d=>`📜 新配方！「${d.name}」記進收集冊「調酒」分頁了`},C.words||{});
 E.W=W;
 let pend=null,R=null,all=[],real=[],cups=[],cur=0,perfect=true,on=false,cardOpen=false,serving=false,pulse=null,pausedAt=0,flip=false,newRec=[];
 /* 2026-11-24i 使用者：完成時視線移到調酒師和客人那邊（camSave／fitS）；速度壓力 B 快手小費（tips、cupT0）＋D 吧台排隊（Q、spawnT） */
 /* 2026-11-26m 使用者：開場東西撒出去之後，鏡頭鎖定放大（玩家不能看到全圖；使用者更正為 1.65 倍）→ ZOOMK；開場動畫時還是看得到整間 */
 const ZOOMK=()=>C.zoomK||1.65;   /* 11-26m 更正：1.65 倍 */let zoomK=1;E.zoomK=()=>zoomK;
 function zoomIn(){if(zoomK!==1||!on)return;const t=C.zoomAt||(C.tender&&C.think?{x:(C.tender.x+C.think.x)/2,y:(C.tender.y+C.think.y)/2}:C.tender)||{x:(H.SCENES[C.n].x0+H.SCENES[C.n].x1)/2,y:(H.SCENES[C.n].y1||1200)/2};
  H.tweenTo(fitS*Math.min(ZOOMK(),2.2),t.x,t.y,800,()=>{zoomK=ZOOMK();H.rezoom()})}
 let fitS=0,camSave=null,tips=0,cupT0=0,Q=[],spawnT=0,tickT=null,nQ=0;

 /* ---- 挑這一局的 3 杯：1 杯 2 種＋2 杯 3 種，材料不重複（剛好 8 種）；避開上一局同一組 ---- */
 /* C.shared：每杯都可能用到的共用材料（沉船酒館＝冰塊），不算在「三杯材料不重複」裡 */
 const own=d=>d.ings.filter(i=>!(C.shared||[]).includes(i));
 function combos(){const two=C.drinks.filter(d=>own(d).length===2),three=C.drinks.filter(d=>own(d).length===3),out=[];
  for(const a of two)for(let i=0;i<three.length;i++)for(let j=i+1;j<three.length;j++){const b=three[i],c=three[j],A=[...own(a),...own(b),...own(c)];if(new Set(A).size===A.length)out.push([a,b,c])}return out}
 const key=ds=>ds.map(d=>d.id).sort().join(',');
 function pickRound(){const all_=C.combos?C.combos():combos(),last=(LS.get('townhunt-room-last',{})||{})[C.n];let cand=all_.filter(c=>key(c)!==last);if(!cand.length)cand=all_;
  const c=pick(cand),drinks=C.combos?shuf(c):[c[0]].concat(shuf([c[1],c[2]])),guests=shuf(C.guests).slice(0,3);
  return {drinks,guests,ings:[...new Set(drinks.flatMap(d=>d.ings))]}}
 /* 2026-11-24k 使用者：每杯配方的數量不一樣（drink.n，對應 drink.ings），場景裡照數量藏 */
 const needOf=(d,i)=>(d.n&&d.n[d.ings.indexOf(i)])||3;
 E.startInfo=()=>{if(!pend)pend=pickRound();const cnt={};pend.drinks.forEach(d=>d.ings.forEach(i=>cnt[i]=(cnt[i]||0)+needOf(d,i)));const tot=Object.values(cnt).reduce((a,b)=>a+b,0);
  return {b:W.startB,span:`${pend.ings.length} 種材料，一共 ${tot} 個`,grid:pend.ings.map(id=>`<div><span class="t">${H.icon(id)}</span>${ING[id].name} ×${cnt[id]}</div>`).join('')}};

 /* ---- 擺物件：材料 8 種 × 3 個＋這 8 種的干擾物（每種 1～2 個） ---- */
 const inR=(g,x,y,p=0)=>x>=g.x-p&&x<=g.x+g.w+p&&y>=g.y-p&&y<=g.y+g.h+p;
 function spot(){for(let t=0;t<2500;t++){const g=pick(C.zones),x=g.x+Math.random()*g.w,y=g.y+Math.random()*g.h;
   if(C.blocks.some(b=>inR(b,x,y,14)))continue;if(all.some(o=>Math.hypot(o.hx-x,o.hy-y)<(t<1500?46:30)))continue;return {x,y}}
  const g=C.zones[0];return {x:g.x+Math.random()*g.w,y:g.y+Math.random()*g.h}}
 function put(id,ing,decoy){const p=spot(),o={id,ing,decoy,t:ING[ing],x:p.x,y:p.y,hx:p.x,hy:p.y,sc:.78+Math.random()*.1,rot:(Math.random()-.5)*36,fl:Math.random()<.5,found:false,gone:false,where:'scene'};all.push(o);return o}
 E.items=()=>{R=pend||pickRound();pend=null;const L=LS.get('townhunt-room-last',{})||{};L[C.n]=key(R.drinks);LS.set('townhunt-room-last',L);
  all=[];real=[];cur=0;perfect=true;serving=false;cardOpen=false;newRec=[];card.classList.add('hide');flip=false;
  dropCup();storyReset();tips=0;camSave=null;Q=[];nQ=0;{const q=document.getElementById('roomQ');if(q)q.innerHTML=''}{const rt=document.getElementById('roomTips');if(rt)rt.remove()}
  cups=R.drinks.map((d,k)=>({d,g:R.guests[k],slots:Object.fromEntries(d.ings.map(i=>[i,[]])),need:Object.fromEntries(d.ings.map(i=>[i,needOf(d,i)])),extra:[],done:false,tries:0}));
  for(const d of R.drinks)for(const ing of d.ings)for(let k=0;k<needOf(d,ing);k++)real.push(put(ing,ing,false));
  if(C.decoys!==false)for(const ing of R.ings){const n=Math.random()<.5?1:2;for(let k=0;k<n;k++)put(ING[ing].decoy.id,ing,true)}
  return real};

 /* ---- 圖層（畫在 fgSvg，#marks 底下） ---- */
 const LIDS=['roomC','roomQ','roomP','roomI','roomK','roomB','roomA'];   /* roomB＝酒保的思考雲、客人的對話框 */   /* roomK＝小故事記號、幸運草 */   /* DOM 順序：排隊的人、人、物件（物件永遠在人上面）、動畫 */
 function layers(){const get=()=>['roomI','roomP','roomA','roomQ','roomC','roomK','roomB'].map(id=>document.getElementById(id));const fg=document.getElementById('fgSvg'),mk=document.getElementById('marks');
  /* 2026-11-25 兩間以上的室內小關卡都載入時，圖層是共用的 id：記下現在是哪一間在用（fg.dataset.room），別間的圖層先拿掉再重建 */
  if(document.getElementById('roomI')){if(+fg.dataset.room===C.n)return get();LIDS.forEach(id=>{const e=document.getElementById(id);if(e)e.remove()})}fg.dataset.room=C.n;
  LIDS.forEach(id=>{const g=document.createElementNS(NSv,'g');g.id=id;[['stroke',OL],['stroke-width','2'],['stroke-linejoin','round'],['stroke-linecap','round']].forEach(([k,v])=>g.setAttribute(k,v));fg.insertBefore(g,mk)});return get()}
 function clear(){dropCup();sk.classList.add('hide');SK=null;{const k=document.getElementById('roomK');if(k)k.innerHTML=''}introOn=false;introT.forEach(clearTimeout);introT=[];{const st=document.getElementById('stage');if(st)st.classList.remove('rquake')}clearInterval(tickT);tickT=null;Q=[];const rt=document.getElementById('roomTips');if(rt)rt.remove();LIDS.forEach(id=>{const e=document.getElementById(id);if(e)e.remove()});{const lb=document.querySelector('.fstat span');if(lb)lb.textContent='已找到';const th=document.querySelector('#tray .thead span');if(th&&th.firstChild&&th.firstChild.nodeType===3)th.firstChild.textContent='要找的東西'}/* 離開房間：表頭字換回來 */on=false;card.classList.add('hide');cardOpen=false;if(pulse){clearTimeout(pulse);pulse=null}}
 H.NGHOOKS.push(sc=>{if(sc===C.n)return;const fg=document.getElementById('fgSvg');if(fg&&fg.dataset.room&&+fg.dataset.room!==C.n){on=false;return}clear();if(fg)delete fg.dataset.room});   /* 別間的圖層不要清 */

 const shadow=`<ellipse cx="2" cy="12" rx="13" ry="3" fill="#000" opacity=".18" stroke="none"/>`;
 function drawItems(){const [lI]=layers();
  /* 場景裡的物件 */
  let s=all.map((o,i)=>o.gone||o.where!=='scene'?'':`<g data-k="${i}" transform="translate(${f(o.x)},${f(o.y)}) rotate(${f(o.rot)}) scale(${f(o.fl?-o.sc:o.sc)},${f(o.sc)})">${shadow}${ART[o.id]}</g>`).join('');
  lI.innerHTML=s}
 function drawPeople(){const [,lP]=layers();if(C.drawPeople){lP.innerHTML=C.drawPeople({cups,cur,serving,E});return}const T_=C.tender;let s=`<g transform="translate(${f(T_.x)},${f(T_.y)})">${C.personArt('tender',serving==='shake'?'shake':'')}</g>`;
  cups.forEach((c,k)=>{const p=k===cur&&!c.done?C.bar:C.seats[k];const st=c.done?'happy':k===cur?'wait':'sit';
   s+=`<g transform="translate(${f(p.x)},${f(p.y)})">${C.personArt(c.g,st,p)}${k===cur&&!c.done?`<g transform="translate(0,-86)"><circle r="13" fill="#fffaf0"/><path d="M-6,-6 L6,-6 L4,7 L-4,7Z" fill="${c.d.col}"/></g>`:''}</g>`});
  lP.innerHTML=s}
 function draw(){drawItems();drawPeople();drawBubbles()}
 /* 酒保頭上的思考雲：這一杯的材料 ×數量；客人頭上的對話框：想喝的那杯 */
 function drawBubbles(){const L_=layers()[6];if(!L_)return;const c=cups[cur];if(!c||c.done||serving||cur>2){L_.innerHTML='';return}
  if(C.bubbles){L_.innerHTML=C.bubbles(c,E);return}   /* 後廚：主廚頭上的對話框自己畫 */
  const T_=C.think||{x:C.tender.x,y:C.tender.y-215},n=c.d.ings.length,W=n*58+22,x0=T_.x-W/2;
  let s=`<g class="rthink"><path d="M${f(x0+10)},${T_.y} Q${f(x0-8)},${T_.y-30} ${f(x0+18)},${T_.y-56} Q${f(T_.x)},${T_.y-80} ${f(x0+W-18)},${T_.y-56} Q${f(x0+W+8)},${T_.y-30} ${f(x0+W-10)},${T_.y} Q${f(T_.x)},${T_.y+22} ${f(x0+10)},${T_.y}Z" fill="#fffaf0" stroke-width="2.4"/>
   <circle cx="${f(x0+6)}" cy="${f(T_.y+22)}" r="7" fill="#fffaf0" stroke-width="2"/><circle cx="${f(x0-12)}" cy="${f(T_.y+40)}" r="4.5" fill="#fffaf0" stroke-width="1.8"/>`;   /* 小圓點往左下指向酒保 */
  c.d.ings.forEach((i,k)=>{const x=x0+22+k*58+18,y=T_.y-26;s+=`<g transform="translate(${f(x)},${f(y)}) scale(.95)">${ART[i]}</g><text x="${f(x+15)}" y="${f(y+22)}" font-size="16" font-weight="800" fill="#2b2420" stroke="#fffaf0" stroke-width="3" paint-order="stroke" font-family="'Noto Sans TC',sans-serif">×${c.need[i]}</text>`});
  s+=`</g>`;
  const B=C.bar;s+=`<g transform="translate(${f(B.x)},${f(B.y-112)})"><path d="M-26,-26 H26 Q32,-26 32,-20 V8 Q32,14 26,14 H8 L0,24 L-6,14 H-26 Q-32,14 -32,8 V-20 Q-32,-26 -26,-26Z" fill="#fffaf0" stroke-width="2.2"/><g transform="translate(0,-5) scale(1.05)">${cupOf(C,c.d)}</g></g>`;
  L_.innerHTML=s}

 /* ---- 下方點單圖卡 ---- */
 /* ---- 最底下：大雪克杯（看得到裝了什麼、幾個）＋倒掉＋搖一搖上桌（2026-11-24n 使用者：配方改成酒保頭上的思考雲、客人頭上對話框；玩家自己決定什麼時候搖） ---- */
 const CAP=()=>C.cap||12;
 /* 雪克杯 D 波士頓式（11-25f 使用者選 D；中間一度誤做成 C）：上面倒扣的金屬杯（rtop，蓋住玻璃杯口）＋下面上寬下窄的透明玻璃杯（rglass 裡放東西、rline 畫外框） */
 const SH_TOP=`<svg class="rtop" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M9,2 H91 L99,98 H1Z" fill="#c4ced2" stroke="${OL}" stroke-width="3" vector-effect="non-scaling-stroke"/><path d="M1.5,86 H98.5" stroke="#9aa6aa" stroke-width="3" vector-effect="non-scaling-stroke"/><path d="M17,10 L13,78" stroke="#fff" stroke-width="5" opacity=".7" vector-effect="non-scaling-stroke"/></svg>`;
 const SH_LINE=`<svg class="rline" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M.5,0 H99.5 L82,97 Q81,100 77,100 H23 Q19,100 18,97 Z" fill="none" stroke="${OL}" stroke-width="3.4" vector-effect="non-scaling-stroke"/><path d="M8,6 L19,80" stroke="#fff" stroke-width="4" opacity=".55" vector-effect="non-scaling-stroke"/></svg>`;
 const contents=c=>Object.values(c.slots).flat().concat(c.extra);
 E.tray=el=>{if(!cups.length){el.innerHTML='';return}const k=Math.min(cur,2),c=cups[k],n=contents(c).length,busy=!!serving||c.done||cur>2;
  el.innerHTML=`<div class="rbar"><span class="rtip" title="小費">${[2,1,0].map(q=>`<i class="${q<tipNow()?'on':''}"></i>`).join('')}</span>
   <button class="rpour" ${busy||!n?'disabled':''}>倒掉</button>
   <span class="rshk2${C.vessel?' rves':''}${serving==='shake'?' shake':''}${n>=CAP()?' full':''}" id="roomShaker">${C.vessel?C.vessel(contents(c),c,E):`<span class="rglass">${mixIcons(c)}</span>${SH_LINE}${SH_TOP}`}<b>${n} / ${CAP()}</b></span>
   <button class="rgo" ${busy||!n?'disabled':''}>${W.go(c)}</button></div>`;
  el.querySelector('.rpour').onclick=()=>pour();el.querySelector('.rgo').onclick=()=>{if(!serving&&contents(cups[cur]).length)(C.act?actOpen:shakeOpen)()};
  el.querySelector('.rshk2').onclick=()=>H.toast(n?`${W.vessel}裡有 ${n} 樣東西（最多 ${CAP()} 樣）`:(W.empty||'在酒館裡找到材料，按住拖進雪克杯'),1800)};
 /* 雪克杯裡：半透明、模糊地看得到放了哪些東西（不明顯，上桌才有驚喜）；11-24m 使用者 */
 function mixIcons(c){return contents(c).slice(0,CAP()).map((o,i)=>{const r=Math.floor(i/3),q=i%3,x=32+(q-1)*(15+r*2)+(r%2?3:0),y=74-r*22;return `<svg viewBox="-21 -21 42 42" style="left:${x}px;top:${y}px;transform:rotate(${(i*47)%50-25}deg)"><g stroke="${OL}" stroke-width="2">${ART[o.id]}</g></svg>`}).join('')}
 E.counts=bump=>{const tx=document.getElementById('foundTxt');if(tx)tx.textContent=`第 ${Math.min(cur+1,3)} / 3 ${W.unit}`;const lb=document.querySelector('.fstat span');if(lb)lb.textContent=W.label;
  const tp=document.getElementById('trayProg');if(tp)tp.textContent=`${cups.filter(c=>c.done).length}/3 ${W.unit}`;
  const th=document.querySelector('#tray .thead span');if(th&&th.firstChild&&th.firstChild.nodeType===3)th.firstChild.textContent=W.head;
  if(bump){const el=document.querySelector(`.rcell[data-i="${bump}"]`);if(el){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}}};
 const refresh=bump=>{E.tray(document.getElementById('chips'));E.counts(bump)};

 /* ---- 開始 ---- */
 E.start=()=>{layers();on=true;zoomK=1;H.rezoom();const v=H.view();v.s=1e-6;H.clampV();H.apply();fitS=v.s;cupT0=performance.now();spawnT=performance.now();draw();flip=true;refresh();
  clearInterval(tickT);tickT=setInterval(tick,250);drawDecor();drawStory();
  if(C.intro)introWait();else setTimeout(()=>{zoomIn();if(on&&H.game().running)H.toast(`${W.who}：${C.lines.open}`,3600)},400)};
 /* 不會換的人群（人群小故事、路人）：開局畫一次，CSS 動畫才不會一直重播 */
 function drawDecor(){const [,,,,lC]=layers();lC.innerHTML=C.decor?C.decor():''}
 /* ---- 開場動畫（2026-11-24i 使用者：船一震，材料撒得到處都是）：
    C.intro={from:{x,y}（材料從哪裡噴出來）,shake(E)（關卡自己的特效：窗外大浪、燈亂晃、鸚鵡飛走），done(E)（跳過或播完時把特效收好）}。
    播放時計時、小費、排隊都還沒開始；點一下畫面可以跳過。 */
 let introOn=false,introT=[];
 /* 換場景的布幕、過場還蓋著的時候先等，掀開了才播（不然玩家看不到） */
 function introWait(){introOn=true;all.forEach(o=>o.where='intro');drawItems();setTimeout(()=>{if(introOn)H.clockHold()},0);const t0=performance.now();
  const chk=()=>{if(!introOn||!on)return;const cv=document.getElementById('curtain'),rd=document.getElementById('ride');if(((cv&&cv.classList.contains('on'))||(rd&&rd.classList.contains('on'))||document.querySelector('.overlay:not(.hide)'))&&performance.now()-t0<12000){introT.push(setTimeout(chk,120));return}introT.push(setTimeout(intro,250))};chk()}
 function intro(){introOn=true;setTimeout(()=>{if(introOn)H.clockHold()},0); /* newGame 在 start() 之後會重開計時，所以晚一拍再停 */all.forEach(o=>o.where='intro');drawItems();const st=document.getElementById('stage');
  try{H.tone(90,.6,'sawtooth',.08,0,50);H.tone(140,.4,'triangle',.07,.05,70)}catch(_){}
  C.intro.shake&&C.intro.shake(E);st.classList.remove('rquake');void st.offsetWidth;st.classList.add('rquake');
  const F=C.intro.from,[,,lA]=layers(),order=shuf(all);
  order.forEach((o,i)=>introT.push(setTimeout(()=>{if(!introOn)return;const g=document.createElementNS(NSv,'g');g.innerHTML=ART[o.id];lA.appendChild(g);o._fly=g;
   const t0=performance.now(),D=650+Math.random()*250,h=120+Math.random()*120;
   const step=t=>{if(!introOn||!g.isConnected)return;const k=Math.max(0,Math.min(1,(t-t0)/D)),x=F.x+(o.hx-F.x)*k,y=F.y+(o.hy-F.y)*k-Math.sin(k*Math.PI)*h;
    g.setAttribute('transform',`translate(${f(x)},${f(y)}) rotate(${f(k*540*(o.fl?-1:1))}) scale(${f(o.sc)})`);
    if(k<1)requestAnimationFrame(step);else{g.remove();o._fly=null;o.where='scene';drawItems();if(i%5===0)try{H.tone(260+Math.random()*120,.05,'triangle',.05)}catch(_){}}};requestAnimationFrame(step)},450+i*38)));
  introT.push(setTimeout(introEnd,450+order.length*38+1000))}
 function introEnd(){if(!introOn)return;introOn=false;introT.forEach(clearTimeout);introT=[];all.forEach(o=>{if(o._fly){o._fly.remove();o._fly=null}if(o.where==='intro')o.where='scene'});
  document.getElementById('stage').classList.remove('rquake');C.intro.done&&C.intro.done(E);drawItems();
  if(!on)return;zoomIn();cupT0=spawnT=performance.now();H.clockRun(true);H.toast(`${W.who}：${C.lines.open}`,4200);setTimeout(()=>{if(on&&!cups[0].done)sayOrder(0)},4400)}
 E.pano=()=>false;E.cine=()=>false;E.goalOn=()=>false;

 /* ---- 計時暫停（小卡開著時） ---- */
 function pause(){if(pausedAt)return;pausedAt=performance.now();H.clockHold()}
 function resume(){const g=H.game();if(pausedAt){const d=performance.now()-pausedAt;cupT0+=d;spawnT+=d}if(pausedAt&&g.running)g.t0+=performance.now()-pausedAt;pausedAt=0;if(g.running)H.clockRun(false)}

 /* ---- 飛的動畫（世界座標，弧線） ---- */
 function fly(o,tx,ty,done){const [,,lA]=layers(),g=document.createElementNS(NSv,'g');g.innerHTML=ART[o.id];lA.appendChild(g);const x0=o.x,y0=o.y,t0=performance.now(),D=520;
  const st=t=>{const k=Math.max(0,Math.min(1,(t-t0)/D)),e=k*(2-k),x=x0+(tx-x0)*e,y=y0+(ty-y0)*e-Math.sin(k*Math.PI)*90,s=o.sc*(1-.45*k);g.setAttribute('transform',`translate(${f(x)},${f(y)}) scale(${f(s)})`);
   if(k<1)requestAnimationFrame(st);else{g.remove();done&&done()}};requestAnimationFrame(st)}
 /* 雪克杯在畫面下方的圖卡裡：換成世界座標 */
 function shakerXY(){const el=document.querySelector('.rcard .rshk'),stg=document.getElementById('stage').getBoundingClientRect(),v=H.view();
  if(!el)return [C.tender.x,C.tender.y];const r=el.getBoundingClientRect();return [(r.left+r.width/2-stg.left-v.tx)/v.s,(r.top+r.height/2-stg.top-v.ty)/v.s]}

 /* ---- 點擊 ---- */
 /* ---- 拖曳（2026-11-24k 使用者：找到的材料按住拖進最底下的大雪克杯；沒有暫放區）：
    拖進去一律收：是這杯的材料（或它的干擾物）就填圓點；不是這杯的材料也收進去，上桌才揭曉（算放錯） ---- */
 let drag=null,dragTip=0;
 const nearest=(wx,wy)=>{const v=H.view(),tol=Math.max(24,18/v.s);let best=null,bd=1e9;all.forEach(o=>{if(o.gone||o.where!=='scene')return;const d=Math.hypot(o.x-wx,o.y-wy);if(d<tol&&d<bd){bd=d;best=o}});return best};
 const ghost=document.createElement('div');ghost.id='roomGhost';document.body.appendChild(ghost);
 function shakerHit(x,y){const el=document.getElementById('roomShaker'),stg=document.getElementById('stage');if(!el||!stg)return false;const r=el.getBoundingClientRect(),s0=stg.getBoundingClientRect(),cx=x+s0.left,cy=y+s0.top,P=26;return cx>r.left-P&&cx<r.right+P&&cy>r.top-P*1.6&&cy<r.bottom+P}
 function ghostAt(x,y){const s0=document.getElementById('stage').getBoundingClientRect();ghost.style.transform=`translate(${f(x+s0.left-34)}px,${f(y+s0.top-58)}px)`;const hit=shakerHit(x,y),el=document.getElementById('roomShaker');if(el)el.classList.toggle('over',hit)}
 E.grab=(wx,wy,sx,sy)=>{if(introOn){introEnd();return true}if(!on||cardOpen||!H.game().running)return false;const o=nearest(wx,wy);if(!o)return false;
  if(serving){H.toast(W.busy,1600);return true}
  drag={o,x0:sx,y0:sy,moved:false};o.where='drag';drawItems();ghost.innerHTML=`<svg viewBox="-21 -21 42 42"><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ART[o.id]}</g></svg>`;ghost.classList.add('on');ghostAt(sx,sy);try{H.tone(660,.05,'triangle',.08)}catch(_){}return true};
 E.dragMove=(x,y)=>{if(!drag)return;if(Math.hypot(x-drag.x0,y-drag.y0)>6)drag.moved=true;ghostAt(x,y)};
 E.dragEnd=p=>{const d=drag;drag=null;ghost.classList.remove('on');{const el=document.getElementById('roomShaker');if(el)el.classList.remove('over')}if(!d)return;const o=d.o;
  if(p&&on&&!serving&&shakerHit(p.x,p.y)){drop(o);return}
  o.where='scene';drawItems();if(!d.moved||performance.now()-dragTip>6000){dragTip=performance.now();H.toast(W.dragTip,1600)}};
 function pour(){const c=cups[cur];if(!c||serving||c.done)return;const a=contents(c);if(!a.length)return;
  a.forEach(o=>{o.found=false;o.where='scene';o.x=o.hx;o.y=o.hy});for(const i in c.slots)c.slots[i]=[];c.extra=[];drawItems();refresh();
  try{H.tone(500,.25,'sine',.06,0,200)}catch(_){}H.toast(W.pourDone,1800)}
 function drop(o){const c=cups[cur];if(!c||c.done){o.where='scene';drawItems();return}
  if(contents(c).length>=CAP()){o.where='scene';drawItems();H.toast(W.full,2400);try{H.tone(180,.2,'square',.05)}catch(_){}const el=document.getElementById('roomShaker');if(el){el.classList.remove('nope');void el.offsetWidth;el.classList.add('nope')}return}
  if(c.slots[o.ing]&&c.slots[o.ing].length<c.need[o.ing])c.slots[o.ing].push(o);else c.extra.push(o);
  if(!o.decoy)o.found=true;o.where='shaker';drawItems();
  try{H.tone(880,.1,'triangle',.16);H.tone(1320,.14,'triangle',.12,.07);H.tone(300,.08,'sine',.12,.12)}catch(_){}
  refresh(0);   /* 11-24m 使用者：左邊的材料格不要跳（會洩漏放對放錯） */{const el=document.getElementById('roomShaker');if(el){el.classList.remove('gulp');void el.offsetWidth;el.classList.add('gulp')}}
}
 E.tap=(wx,wy)=>{if(introOn){introEnd();return}if(!on||cardOpen||!H.game().running)return;
  if(tapClover(wx,wy))return;if(tapStory(wx,wy))return;if(tapHost(wx,wy))return;
  if(C.tapScene&&C.tapScene(wx,wy,E))return;tapPeople(wx,wy)};
 /* ---- 小故事（C.story）：照引擎的 SEQ 五步（提問的人 → 目標 → 幫手 → 目標 → 提問的人），完成後團聚＋幸運草 ----
    C.story={title,who,names:{target,helper},hit:{giver,target,helper}（{x,y,w,h}，腳底中心），say:[ask,need,got,ok],
     wrong:{target,helper}（還沒輪到時點他說的話），act(step,E)（每一步的畫面），reunion(E,done)（目標回到提問的人身邊），card()（團聚小卡的圖），
     clover:[{x,y,where}]（故事幸運草可能出現的地方），bonus:[{x,y}]（隱藏幸運草）} */
 let story={step:0,done:false,busy:false},clv={story:null,bonus:null};
 const SEQ_=H.SEQ||['giver','target','helper','target','giver'];
 const inHit=(h,x,y)=>h&&Math.abs(x-h.x)<h.w/2&&y>h.y-h.h&&y<h.y+12;
 function storyReset(){story={step:0,done:false,busy:false};clv={story:null,bonus:null};const S=C.story;if(!S)return;
  /* 11-25h 使用者：隱藏幸運草不要一開始就看得到 → 藏在某張桌子或某個木桶底下（S.hosts），點對那一個才露出來 */
  if(S.hosts&&S.hosts.length){const h=pick(S.hosts);clv.bonus={x:h.cx,y:h.cy,host:h,found:false,small:true,revealed:false}}
  else if(S.bonus&&S.bonus.length){const b=pick(S.bonus);clv.bonus={x:b.x,y:b.y,found:false,small:true,revealed:true}}}
 function drawStory(){const [,,,,,lK]=layers();if(!lK)return;const S=C.story;let s='';
  if(S&&!story.done&&story.step===0){const g=S.hit.giver;s+=`<g transform="translate(${f(g.x)},${f(g.y)})">${H.qMark(-g.h+8)}</g>`}
  if(S&&story.done&&!story.busy){const g=S.hit.giver;s+=`<g transform="translate(${f(g.x)},${f(g.y-g.h-14)})"><path d="M0,6 C-9,-2 -6,-10 0,-6 C6,-10 9,-2 0,6Z" fill="#e0607a"/></g>`}
  for(const c of [clv.story,clv.bonus])if(c&&!c.found&&c.revealed!==false)s+=`<g class="${c.small?'':'rclv'}" transform="translate(${f(c.x)},${f(c.y)}) scale(${c.small?.62:1})">${CLOVER}</g>`;
  lK.innerHTML=s}
 const CLOVER=`<path d="M0,2 Q2,10 5,14" fill="none" stroke="#3a7a3a" stroke-width="2"/>${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M0,0 C-7,-3 -8,-11 -3,-12 C-1,-12 0,-10 0,-9 C0,-10 1,-12 3,-12 C8,-11 7,-3 0,0Z" fill="#5cb85c"/></g>`).join('')}<circle r="1.6" fill="#3a7a3a" stroke="none"/>`;
 let lookT=0;
 function tapHost(wx,wy){const S=C.story;if(!S||!S.hosts)return false;const h=S.hosts.find(h=>Math.hypot(wx-h.x,wy-h.y)<h.r);if(!h)return false;const b=clv.bonus;
  if(b&&b.host===h&&!b.revealed){b.revealed=true;drawStory();H.burst(b.x,b.y);try{H.tone(660,.1,'triangle',.08);H.tone(990,.12,'triangle',.07,.08)}catch(_){}H.toast(`咦？${h.name}底下好像藏著什麼⋯`,2200);return true}
  if(performance.now()-lookT>900){lookT=performance.now();H.toast(`${h.name}底下⋯什麼都沒有`,1200)}return false}
 function tapClover(wx,wy){for(const c of [clv.story,clv.bonus]){if(!c||c.found||c.revealed===false)continue;if(Math.hypot(wx-c.x,wy-c.y)>Math.max(22,16/H.view().s))continue;
   c.found=true;const g=H.game();if(c===clv.bonus){g.bonus=true;H.colBonus(C.n);H.floatText(c.x,c.y-24,'隱藏幸運草！');H.toast('✨ 找到隱藏的幸運草！過關時會多一顆隱藏星星',2600)}
   else{g.clover=true;H.colClover(C.n);H.floatText(c.x,c.y-24,'幸運草！');H.toast('🍀 拿到幸運草了！',2200)}
   H.burst(c.x,c.y);H.sfx.typeDone();drawStory();return true}return false}
 function tapStory(wx,wy){const S=C.story;if(!S||story.busy)return false;let role=null;for(const r of ['giver','target','helper'])if(inHit(S.hit[r],wx,wy)){role=r;break}
  if(!role)return false;
  if(story.done){if(role==='giver'){H.toast(`${S.who}：謝謝你！`,1800);return true}if(S.after&&S.after[role]){H.toast(S.after[role],2400);return true}return false}
  const want=SEQ_[story.step];
  if(role===want){if(story.step===SEQ_.length-1){finishStory();return true}
   const name=role==='giver'?S.who:S.names[role];H.toast(`${name}：${story.step<2?H.stClue(S,C.n,story.step,S.say[story.step]):S.say[story.step]}`,4600);story.step++;drawStory();S.act&&S.act(story.step,E);try{if(story.step===3)H.sfx.found()}catch(_){}return true}
  if(story.step===0)return false;   /* 故事還沒開始：照平常點人的反應 */
  let w=S.wrong&&S.wrong[role];if(typeof w==='function')w=w(story.step);if(w){H.toast(w,2600);return true}if(role==='giver'){H.toast(`${S.who}：${H.stClue(S,C.n,0,S.say[0])}`,3200);return true}return false}
 function finishStory(){const S=C.story;story.busy=true;story.done=true;story.step=SEQ_.length;H.colStory(C.n);H.sfx.typeDone();drawStory();
  const after=()=>{story.busy=false;const c=pick(S.clover);clv.story={x:c.x,y:c.y,found:false};drawStory();
   H.toast(`📖 ${S.title}：完成！\n${S.who}：謝謝你！我剛剛看到 🍀 幸運草藏在${c.where}，去找找看！`,6500)};
  const card=()=>H.reunionCard?H.reunionCard({giver:()=>'',target:()=>'',reunion:{card:S.card}},after):after();
  if(S.reunion)S.reunion(E,card);else card()}
 E.storyState=()=>story;E.clovers=()=>clv;
 /* 2026-12-30 測試模式快捷鈕：室內關沒有走路的主角，只回傳鏡頭要看的位置 */
 E.testSpot=k=>{const S=C.story;if(!S)return{msg:'這一關沒有小故事'};
  if(k==='story'||k==='bonus'){const c=clv[k];if(!c)return{msg:k==='story'&&!story.done?'要先完成小故事，幸運草才會出現':'現在沒有這株幸運草'};if(c.found)return{msg:'這株幸運草已經找到了'};
   if(c.revealed===false&&c.host)return{p:[c.host.x,c.host.y],note:'（藏在'+c.host.name+'底下，點它）'};return{p:[c.x,c.y]}}
  const h=S.hit[k];return h?{p:[h.x,h.y-h.h*.5]}:{msg:'這一關沒有這個角色'}};
 function tapPeople(wx,wy){const near=(p,r=40)=>Math.abs(wx-p.x)<r&&wy<p.y+8&&wy>p.y-90;
  if(near(C.tender)){H.toast(`${W.who}：${C.lines.idle}`,2400);return}
  for(const G of C.groups||[])if(Math.abs(wx-G.x)<G.w/2&&wy>G.y-G.h&&wy<G.y+12){if(G.tap&&G.tap(E))return;H.toast(G.say,2600);return}
  for(let k=0;k<3&&!C.drawPeople;k++){const c=cups[k];if(!c)continue;const p=k===cur&&!c.done?C.bar:C.seats[k];if(near(p)){H.toast(`${c.g.name}：${c.done?c.g.happy:k===cur?`${c.g.order}來一杯「${c.d.name}」！`:c.g.order}`,2600);return}}
  {const T_=C.think||{x:C.tender.x,y:C.tender.y-215},c=cups[cur];if(c&&!c.done&&Math.abs(wx-T_.x)<100&&wy>T_.y-80&&wy<T_.y+50){H.toast(`${W.thinks}：${c.d.ings.map(i=>`${ING[i].name} ×${c.need[i]}`).join('、')}`,3000);return}}}
 const full=k=>{const c=cups[k];return c&&c.d.ings.every(i=>c.slots[i].length>=c.need[i])};

 /* ---- 調好上桌：搖杯 → 吊籃沿繩索送過去 → 客人喝 ---- */
 function serve(){if(serving||!on)return;serving='basket';const c=cups[cur];c.sent=1;drawBubbles();camTo(true);refresh();drawPeople();
  if(C.tasteFirst){setTimeout(()=>{if(on)drink(c)},400);return}   /* 後廚：主廚先試吃，對了才送到出菜口 */
  setTimeout(()=>{if(!on)return;basketRide(c,()=>drink(c))},500);
  /* 保險：吊籃 5 秒內沒送到，就直接讓客人喝 */
  setTimeout(()=>{if(on&&!c.drunk&&cups.includes(c))drink(c)},5000)}
 /* ---- 搖雪克杯（2026-11-24o 使用者選 C＋上下搖）：手指按住大雪克杯「上下」快速來回，
    每一次夠快、夠大的來回＝冰塊「喀啦」撞一下，外圍點亮一顆冰晶；SHAKES（16）顆全亮＝搖勻 → 上桌。太慢不算。 ---- */
 const SHAKES=()=>C.shakes||16;
 const sk=document.createElement('div');sk.id='roomShake';sk.className='hide';document.body.appendChild(sk);
 let SK=null;
 function shakeOpen(){const c=cups[cur];if(!c||serving||c.done)return;c.tipAt=tipNow();serving='shake';refresh();drawBubbles();
  const ice=contents(c).filter(o=>(C.shared||[]).includes(o.ing)||(o.decoy&&(C.shared||[]).includes(o.ing))).length,stuff=contents(c).filter(o=>!(C.shared||[]).includes(o.ing));
  const N_=SHAKES(),ring=Array.from({length:N_},(_,i)=>{const a=-Math.PI/2+i*Math.PI*2/N_;return `<i style="left:${f(50+Math.cos(a)*44)}%;top:${f(50+Math.sin(a)*40)}%"></i>`}).join('');
  sk.innerHTML=`<div class="skin"><div class="sring">${ring}</div><div class="sbig" id="skCup"><span class="rglass"><span class="sliq" style="background:${mixCol(c)}"><span class="sfoam"></span></span>${stuff.slice(0,9).map((o,i)=>`<svg class="sbit" viewBox="-21 -21 42 42" style="left:${46+((i%3)-1)*(24+Math.floor(i/3)*3)}px;top:${136-Math.floor(i/3)*30}px"><g stroke="${OL}" stroke-width="2">${ART[o.id]}</g></svg>`).join('')}${Array.from({length:Math.max(ice,0)},(_,i)=>`<span class="sice" style="left:${30+i*22}px;top:${24+(i%2)*14}px"></span>`).join('')}</span>${SH_LINE}${SH_TOP}</div>
   <div class="stxt">手指按住雪克杯，<b>斜斜地</b>（↖↘ 或 ↗↙）用力快速搖！</div><div class="sn"><b id="skN">0</b> / ${N_}</div><button class="sbtn" id="skNo">先不要</button></div>`;
  sk.classList.remove('hide');SK={n:0,y0:null,dir:0,ext:0,t:0,last:0,hit:0,ice};
  const cup=sk.querySelector('#skCup');
  sk.querySelector('#skNo').onclick=e=>{e.stopPropagation();sk.classList.add('hide');SK=null;serving=false;refresh();drawBubbles()};
  /* 11-25d 使用者：改成斜斜地搖（↖↘ 或 ↗↙，隨時可以換），速度要求再快一倍。
     每「半趟」：從起點 P0 到最遠點 Pf；手指往回走超過 10px＝轉折。這半趟要夠長（C.shakeAmp）、夠快（C.shakeMs 內）、而且是斜的（水平、垂直的分量都要夠大）才算一下。 */
  const pt=e=>({x:e.clientX,y:e.clientY,t:performance.now()});
  sk.onpointerdown=e=>{if(e.target.closest('#skNo')||!SK)return;if(SK.pid!=null&&SK.pid!==e.pointerId)return; /* 2026-12-08 使用者：兩指會很快搖完 → 只認第一根手指，其他手指不算 */SK.pid=e.pointerId;const p=pt(e);SK.y0=p;SK.base=p;SK.p0=p;SK.pf=p;try{sk.setPointerCapture(e.pointerId)}catch(_){}};
  sk.onpointermove=e=>{if(!SK||SK.y0===null||e.pointerId!==SK.pid)return;const p=pt(e),B=SK.base;
   /* 11-25e 使用者：雪克杯跟著搖的方向轉過去（↖↘ 杯身往左上斜 -40°、↗↙ 往右上斜 +40°） */
   {const mx=p.x-SK.p0.x,my=p.y-SK.p0.y;if(Math.hypot(mx,my)>14&&Math.abs(mx)>6&&Math.abs(my)>6)SK.rot=mx*my>0?-40:40}
   cup.style.transform=`translate(${f(Math.max(-90,Math.min(90,p.x-B.x)))}px,${f(Math.max(-90,Math.min(90,p.y-B.y)))}px) rotate(${SK.rot||0}deg)`;
   const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),far=d(SK.pf,SK.p0),cur_=d(p,SK.p0);
   if(cur_>=far){SK.pf=p;return}
   if(far-cur_<10&&d(p,SK.pf)<10)return;
   /* 轉折：看剛剛那半趟 */
   const v={x:SK.pf.x-SK.p0.x,y:SK.pf.y-SK.p0.y},amp=Math.hypot(v.x,v.y),dt=SK.pf.t-SK.p0.t,diag=amp>0&&Math.min(Math.abs(v.x),Math.abs(v.y))/Math.max(Math.abs(v.x),Math.abs(v.y))>=.45;
   if(amp>=(C.shakeAmp||55)&&dt>0&&dt<=(C.shakeMs||85)&&diag){clink();if(!SK)return}
   else if(amp>=30&&p.t-SK.last>1400){SK.last=p.t;slow(!diag)}
   SK.p0=SK.pf;SK.pf=p};
  sk.onpointerup=sk.onpointercancel=e=>{if(!SK||e.pointerId!==SK.pid)return;SK.y0=null;SK.pid=null;cup.style.transform=''}}
 /* 2026-11-25 後廚：料理動作由關卡自己做（C.act(c,api)）：api.items＝放進去的東西、api.done()＝做好了送出、api.cancel()＝先不要 */
 function actOpen(){const c=cups[cur];if(!c||serving||c.done)return;c.tipAt=tipNow();serving='shake';refresh();drawBubbles();drawPeople();let ok=1;
  C.act(c,{items:contents(c),right:rightMix(c),mixCol:()=>mixCol(c),
   done:()=>{if(!ok)return;ok=0;if(!on)return;serving=false;serve();setTimeout(()=>{if(on&&cups[cur]===c&&!c.done&&!c.sent&&!cardOpen){serving=false;serve()}},2000)},
   cancel:()=>{if(!ok)return;ok=0;serving=false;refresh();drawBubbles();drawPeople()}})}
 E.actOpen=()=>actOpen();
 function clink(){if(!SK)return;SK.n++;const i=SK.n-1,el=sk.querySelectorAll('.sring i')[i];if(el)el.classList.add('on');sk.querySelector('#skN').textContent=SK.n;
  const cup=sk.querySelector('#skCup');cup.classList.remove('hit');void cup.offsetWidth;cup.classList.add('hit');
  /* 11-24o 使用者：材料越搖越碎、混成這杯的顏色（液面慢慢升高、材料變小變淡） */
  {const p=SK.n/SHAKES(),lq=sk.querySelector('.sliq');if(lq){lq.style.height=f(8+80*p)+'%';lq.style.opacity=f(.25+.75*p)}
   sk.querySelectorAll('.sbit').forEach((b,k)=>{b.style.transform=`scale(${f(1-.85*p)}) rotate(${f((k*53+SK.n*37)%360)}deg)`;b.style.opacity=f(1-p*.95)})}
  try{SK.ice?(H.tone(1800+Math.random()*600,.05,'triangle',.08),H.tone(2600,.04,'square',.03,.02)):H.tone(300,.05,'sine',.06)}catch(_){}
  if(SK.n>=SHAKES()){const s_=SK;SK=null;sk.querySelector('.stxt').innerHTML='<b>搖勻了！</b>';try{[1047,1319,1568].forEach((q,k)=>H.tone(q,.14,'triangle',.12,k*.08))}catch(_){}
   setTimeout(sendNow,650)}}
 /* 搖勻之後一定要送出去（11-25 使用者：手機上搖好兩杯都沒送出去 → 不依賴其他狀態，直接送；2 秒後還沒出發就再送一次） */
 /* 雪克杯裡真正的顏色（11-25c 使用者：放錯東西要照放進去的東西變色，不是目標飲料的顏色）：配方剛好＝這杯的顏色；不然把每樣東西的顏色混起來 */
 function rightMix(c){const a=contents(c);if(a.some(o=>o.decoy||!c.slots[o.ing]||c.extra.includes(o)))return false;return c.d.ings.every(i=>c.slots[i].length===c.need[i])}
 function mixCol(c){if(rightMix(c))return c.d.col;const a=contents(c);if(!a.length)return c.d.col;let R=0,G=0,B=0,W=0;
  a.forEach(o=>{const t=ING[o.ing],col=(o.decoy?(t.decoy.col||t.col):t.col)||'#cccccc',w=(C.shared||[]).includes(o.ing)?.3:1,n=parseInt(col.slice(1),16);R+=(n>>16)*w;G+=(n>>8&255)*w;B+=(n&255)*w;W+=w});
  const h=v=>Math.round(v/W).toString(16).padStart(2,'0');return '#'+h(R)+h(G)+h(B)}
 function sendNow(){sk.classList.add('hide');SK=null;if(!on)return;const c=cups[cur];if(!c||c.done)return;serving=false;serve();
  setTimeout(()=>{if(on&&cups[cur]===c&&!c.done&&!c.sent&&!cardOpen){serving=false;serve()}},2000)}
 function slow(notDiag){const t=sk.querySelector('.stxt');if(t){t.innerHTML=notDiag?'<b>要斜斜地搖喔！</b>（↖↘ 或 ↗↙）':'<b>再快一點、再大力一點！</b>';clearTimeout(t._t);t._t=setTimeout(()=>{if(t.isConnected)t.innerHTML='手指按住雪克杯，<b>斜斜地</b>（↖↘ 或 ↗↙）用力快速搖！'},1400)}}
 function basketRide(c,done){const [,,lA]=layers(),g=document.createElementNS(NSv,'g');const a=C.tender,b=C.bar,Y=C.ropeY,t0=performance.now(),D=1500;
  g.innerHTML=`<path d="M0,-36 L-12,-2 M0,-36 L12,-2" fill="none" stroke="#e0cfa8" stroke-width="1.8"/><circle cy="-36" r="2.4" fill="#d6a84a"/><g transform="translate(0,-6) scale(.85)">${cupOf(C,c.d)}</g><path d="M-15,-2 H15 L12,14 Q0,17 -12,14Z" fill="#c8945a"/><path d="M-14,4 H14 M-13,9 H13 M-8,-2 L-6,15 M0,-2 V16 M8,-2 L6,15" stroke="#8a5a30" stroke-width="1.1" fill="none"/>`;   /* 繩索吊籃（D）裡放著這杯飲料 */lA.appendChild(g);
  const pts=[[a.x,a.y-60],[a.x,Y],[b.x,Y],[b.x,b.y-60]];
  const st=t=>{let k=Math.max(0,Math.min(1,(t-t0)/D));const seg=k*3,i=Math.min(2,Math.floor(seg)),q=seg-i,[x0,y0]=pts[i],[x1,y1]=pts[i+1];g.setAttribute('transform',`translate(${f(x0+(x1-x0)*q)},${f(y0+(y1-y0)*q)})`);
   if(k<1)requestAnimationFrame(st);else{setTimeout(()=>{g.remove();done()},250)}};requestAnimationFrame(st);try{H.tone(440,.3,'sine',.06,0,660)}catch(_){}}
 /* 客人手上的杯子（喝的時候；放錯會變色） */
 let held=null,spat=null;
 function holdCup(c,col){const [,,lA]=layers();if(!held){held=document.createElementNS(NSv,'g');lA.appendChild(held)}const b=C.taste||C.bar;held.setAttribute('transform',`translate(${f(b.x-24)},${f(b.y-44)})`);held.innerHTML=`<g class="rsip">${cupOf(C,c.d,col)}</g>`}
 function dropCup(){if(held){held.remove();held=null}if(spat){spat.remove();spat=null}}
 /* 放錯揭曉（12A）：客人「噗」地把干擾物吐出來，掉在腳邊；飲料變成怪顏色 */
 function spit(o){const [,,lA]=layers(),b=C.taste||C.bar,g=document.createElementNS(NSv,'g');lA.appendChild(g);spat=g;const x0=b.x-14,y0=b.y-66,x1=b.x-70,y1=b.y+6,t0=performance.now(),D=700;
  const pf=document.createElementNS(NSv,'g');pf.setAttribute('transform',`translate(${f(x0-14)},${f(y0-4)})`);pf.innerHTML=`<g class="rpuff"><circle r="9" fill="#fffaf0" stroke-width="1.6"/><text y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#2b2420" stroke="none" font-family="'Noto Sans TC',sans-serif">噗</text></g>`;lA.appendChild(pf);setTimeout(()=>pf.remove(),1200);
  const st=t=>{if(!g.isConnected)return;const k=Math.max(0,Math.min(1,(t-t0)/D)),x=x0+(x1-x0)*k,y=y0+(y1-y0)*k-Math.sin(k*Math.PI)*60;g.setAttribute('transform',`translate(${f(x)},${f(y)}) rotate(${f(k*400)}) scale(${f(o.sc)})`);g.innerHTML=ART[o.id];if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st);
  try{H.tone(320,.08,'square',.06);H.tone(160,.25,'sawtooth',.05,.08,90)}catch(_){}}
 function drink(c){if(!on||c.drunk)return;c.drunk=1;const items_=Object.values(c.slots).flat().concat(c.extra),bad=items_.filter(o=>o.decoy||!c.slots[o.ing]||c.extra.includes(o)),miss=c.d.ings.filter(i=>c.slots[i].filter(o=>!o.decoy).length<c.need[i]).map(i=>({ing:i,n:c.need[i]-c.slots[i].filter(o=>!o.decoy).length}));c.miss=miss;c.tries++;holdCup(c);
  if(!bad.length&&!miss.length){c.done=true;serving=false;items_.forEach(o=>H.colAdd(o.id));noteDrink(c.d);if(C.deliver)C.deliver(c,E);heart(C.bar);H.sfx.typeDone();
   tips+=c.tipAt;coins(C.bar,c.tipAt);setTimeout(dropCup,2000);H.toast(`${C.happy?C.happy(c):`${c.g.name}：${c.g.happy}`}\n${c.tipAt>=3?'手腳真快！':c.tipAt>=2?'謝啦！':'總算等到了～'} 🪙＋${c.tipAt} 小費`,2800);drawPeople();queueLeave();
   setTimeout(()=>{if(!on)return;if(cur>=2){finale();return}cur++;flip=true;cupT0=performance.now();spawnT=performance.now();camTo(false);
    draw();refresh();sayOrder(1)},2200);return}
  /* 有放錯：好笑的反應 → 小卡 */
  if(!bad.length){/* 只是少放：味道好淡 */const pre2=c.g.tone==='A'?pick(['呸！','什麼東西！']):pick(['咦？','欸欸？']);setTimeout(()=>{if(!on)return;holdCup(c,mixCol(c));H.toast(`${C.taster?C.taster(c):c.g.name}：${pre2}${C.lines.weak||'味道好淡⋯好像少了什麼。'}`,3000)},500);setTimeout(()=>{if(on)showCard(c,items_)},2300);return}
  const b0=bad[0],d=b0.decoy?b0.t.decoy:{line:C.lines.wrongIng?C.lines.wrongIng(ING[b0.ing]):`這杯怎麼有${ING[b0.ing].name}？`},pre=c.g.tone==='A'?pick(['呸！','什麼東西！']):pick(['咦？','欸欸？']);
  setTimeout(()=>{if(!on)return;spit(bad[0]);holdCup(c,mixCol(c));H.toast(`${C.taster?C.taster(c):c.g.name}：${pre}${d.line}`,3000)},500);
  setTimeout(()=>{if(on)showCard(c,items_)},2300)}
 function heart(p){const [,,lA]=layers(),g=document.createElementNS(NSv,'g');g.setAttribute('transform',`translate(${f(p.x)},${f(p.y-96)})`);g.innerHTML=`<g class="rheart"><path d="M0,6 C-12,-4 -8,-14 0,-8 C8,-14 12,-4 0,6Z" fill="#e0607a"/></g>`;lA.appendChild(g);setTimeout(()=>g.remove(),1700)}
 function showCard(c,items_){cardOpen=true;pause();
  const ok=items_.filter(o=>!o.decoy&&c.slots[o.ing]&&!c.extra.includes(o)),bad=items_.filter(o=>o.decoy||!c.slots[o.ing]||c.extra.includes(o)),miss=c.miss||[];
  card.innerHTML=`<div class="rc"><div class="rrow">${ok.map(o=>`<span class="rit ok">${H.icon(o.id)}<span class="mk">✓</span></span>`).join('')}</div>
   <div class="rrow" style="margin-top:10px">${bad.map(o=>`<span class="rfix"><span class="rit bad">${iconOf(o.id)}<span class="mk">✗</span></span>${o.decoy?`<span class="ar">→</span><span class="rit">${H.icon(o.ing)}</span>`:''}</span>`).join('')}</div>
   ${miss.length?`<div class="rrow" style="margin-top:10px">${miss.map(m=>`<span class="rfix"><span class="rit miss">${H.icon(m.ing)}<span class="mk">？</span></span><span class="ar">少 ${m.n}</span></span>`).join('')}</div>`:''}
   <div class="tap">點一下，這杯重做</div></div>`;
  card.classList.remove('hide');card.onclick=()=>{card.classList.add('hide');card.onclick=null;cardOpen=false;resume();redo(c)}}
 const iconOf=id=>`<svg viewBox="-21 -21 42 42"><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ART[id]}</g></svg>`;
 function redo(c){perfect=false;dropCup();c.sent=0;c.drunk=0;Object.values(c.slots).flat().concat(c.extra).forEach(o=>{if(o.decoy){o.gone=true;o.where='gone'}else{o.found=false;o.where='scene';o.x=o.hx;o.y=o.hy}});
  for(const i in c.slots)c.slots[i]=[];c.extra=[];serving=false;camTo(false);draw();refresh();H.toast(`${W.who}：${C.lines.redo}`,2800)}
 function noteDrink(d){const D=LS.get('townhunt-drinks',{})||{},a=D[C.n]||(D[C.n]=[]);if(!a.includes(d.id)){a.push(d.id);newRec.push(d);LS.set('townhunt-drinks',D);setTimeout(()=>H.toast(W.newRec(d),2400),2700)}}
 function sayOrder(next){const c=cups[cur];if(!c||!on)return;H.toast(`${next?`${W.who}：${C.lines.next}\n`:''}${W.order(c)}`,4200)}
 function finale(){cur=3;draw();E.counts();try{[523,659,784,1047].forEach((q,i)=>H.tone(q,.2,'triangle',.15,i*.1))}catch(_){}
  H.toast(C.lines.cheer,2600);
  if(perfect){const P=LS.get('townhunt-perfect',{})||{};P[C.n]=1;LS.set('townhunt-perfect',P);setTimeout(()=>{badge();H.toast(`${W.perfect}！\n${W.who}：${C.lines.perfect}`,3400)},2700)}
  setTimeout(()=>{if(!on)return;H.win();showTips()},perfect?6300:2900)}
 /* 完美調酒徽章（D：海盜帽＋兩杯乾杯），畫面中間跳出來 */
 function badge(){if(!C.badge)return;let el=document.getElementById('roomBadge');if(el)el.remove();el=document.createElement('div');el.id='roomBadge';el.innerHTML=`<div class="rb">${C.badge}<b>${W.perfect}</b></div>`;document.body.appendChild(el);try{[784,988,1175,1568].forEach((q,i)=>H.tone(q,.18,'triangle',.13,i*.09))}catch(_){}setTimeout(()=>el.remove(),3300)}
 function showTips(){const BK='townhunt-tips-L'+C.n;let best=0;try{best=+localStorage.getItem(BK)||0}catch(_){}const nb=tips>best;if(nb)try{localStorage.setItem(BK,String(tips))}catch(_){}
  let el=document.getElementById('roomTips');if(!el){el=document.createElement('div');el.id='roomTips';const ws=document.getElementById('winStars');if(ws)ws.after(el)}
  el.innerHTML=`${perfect&&C.badge?`<span class="rbm">${C.badge}</span>`:''}🪙 ${W.tips} <b>${tips}</b> / ${cups.length*3}<small>${perfect?W.perfectSub:''}${nb&&best?'新紀錄！':best?`最佳紀錄 ${best}`:''}</small>`}

 /* ---- 速度壓力 B：快手小費（照這杯花的時間，3／2／1 枚；放錯重做不歸零、計時繼續） ---- */
 function tipNow(){const c=cups[Math.min(cur,2)];if(!c)return 3;const T_=(C.tipTimes||{2:[25,45],3:[35,60]})[c.d.ings.length]||[35,60],e=(performance.now()-cupT0)/1000;return e<=T_[0]?3:e<=T_[1]?2:1}
 function coins(p,n){const [,,lA]=layers();for(let k=0;k<n;k++){const g=document.createElementNS(NSv,'g');g.setAttribute('transform',`translate(${f(p.x-18+k*18)},${f(p.y-70)})`);g.innerHTML=`<g class="rcoin" style="animation-delay:${k*.15}s"><circle r="7" fill="#f2c24a"/><circle r="3.5" fill="none" stroke="#b8862a" stroke-width="1.4"/></g>`;lA.appendChild(g);setTimeout(()=>g.remove(),1700+k*150)}
  try{for(let k=0;k<n;k++)H.tone(1568+k*200,.12,'triangle',.12,k*.12)}catch(_){}}
 /* ---- 鏡頭：上桌時移到調酒師和客人那邊，結束後回到原本的視線 ---- */
 function camTo(near){const sc=H.scr(),v=H.view();if(near){if(!camSave)camSave={s:v.s,cx:(sc.w/2-v.tx)/v.s,cy:(sc.h/2-v.ty)/v.s};const a=C.tender,b=C.bar;H.tweenTo(Math.max(v.s,fitS*Math.max(1.7,zoomK)),(a.x+b.x)/2,(Math.min(a.y,b.y)+Math.max(a.y,b.y))/2-40,650);return}
  if(!camSave)return;const k=camSave;camSave=null;H.tweenTo(k.s,k.cx,k.cy,650)}
 /* ---- 速度壓力 D：吧台排隊（越慢，門口進來排隊的人越多、越吵；這一杯送出去，調酒師順手招呼他們，他們拿了飲料從門口離開） ---- */
 const QL1=['今晚好熱鬧～','好渴啊～','聽說這裡的調酒很有名！'],QL2=['還要多久啦！','快一點～','輪到我了沒？','我口渴死啦！'];
 function qSpot(i){const S=C.queue||[];return S[i%S.length]||{x:C.bar.x,y:C.bar.y+60}}
 function qMove(o,x,y,dur){o.x=x;o.y=y;o.el.style.transition=`transform ${dur}s linear`;o.el.style.transform=`translate(${f(x)}px,${f(y)}px)`}
 function spawn(){if(C.spawn){C.spawn(E);return}const [,,,lQ]=layers(),D=C.door,g=document.createElementNS(NSv,'g'),G=pick(C.crowd||[{ch:'客',col:'#9a8f80'}]),o={el:g,g:G,x:D.x,y:D.y,n:nQ++};
  g.style.transform=`translate(${f(D.x)}px,${f(D.y)}px)`;g.innerHTML=`<g class="rq">${C.personArt(G,'wait')}</g><g class="rqb"></g>`;lQ.appendChild(g);Q.push(o);
  const p=qSpot(Q.length-1);requestAnimationFrame(()=>requestAnimationFrame(()=>qMove(o,p.x,p.y,Math.hypot(p.x-D.x,p.y-D.y)/150)));try{H.tone(700,.06,'triangle',.05);H.tone(900,.06,'triangle',.05,.07)}catch(_){}/* 門鈴 */}
 function qSay(o,t){const b=o.el.querySelector('.rqb');if(!b)return;b.innerHTML=`<g class="rbub" transform="translate(0,-96)"><rect x="${-t.length*7-8}" y="-15" width="${t.length*14+16}" height="24" rx="10" fill="#fffaf0" stroke-width="1.8"/><text y="2" text-anchor="middle" font-size="13" font-family="'Noto Sans TC','PingFang TC',sans-serif" fill="#2b2420" stroke="none">${t}</text></g>`}
 function queueLeave(){if(C.queueLeave){C.queueLeave(E);return}const D=C.door,L=Q;Q=[];L.forEach((o,i)=>setTimeout(()=>{qSay(o,pick(['謝啦！','終於喝到了～','好喝！']));setTimeout(()=>{qMove(o,D.x,D.y,Math.hypot(D.x-o.x,D.y-o.y)/170);setTimeout(()=>o.el.remove(),Math.hypot(D.x-o.x,D.y-o.y)/170*1000+200)},900)},600+i*350))}
 function tick(){if(!on||introOn)return;const g=H.game();if(!g.running||cardOpen||pausedAt)return;const now=performance.now();
  /* 圖卡上的小費金幣慢慢變暗 */
  const n=tipNow();document.querySelectorAll('.rbar .rtip i,.rcard .rtip i').forEach((e,k)=>e.classList.toggle('on',2-k<n));   /* 11-25 修：圖卡改成 .rbar 之後小費燈一直沒有變暗 */
  if(cur<3&&!serving&&(C.spawn?C.qLen(E):Q.length)<(C.queueMax||8)&&now-spawnT>(C.queueEvery||14)*1000){spawnT=now;spawn()}
  if(Q.length&&Math.random()<.018*Q.length){const o=pick(Q);qSay(o,pick(Q.length>=4?QL2:QL1))}}

 /* ---- 提示：指向「現在這張圖卡」還缺的真的材料（湊滿在等的時候指向下一張的） ---- */
 E.hint=()=>{if(introOn)introEnd();const c=cups[cur];if(!c||c.done)return false;const cand=real.filter(o=>o.where==='scene'&&c.slots[o.ing]&&c.slots[o.ing].length<c.need[o.ing]);
  if(!cand.length)return false;const o=pick(cand),[,,lA]=layers(),g=document.createElementNS(NSv,'g');
  g.innerHTML=`<circle class="rpulse" cx="${f(o.x)}" cy="${f(o.y)}" r="30" fill="none" stroke="#ffd36a" stroke-width="5"/>`;lA.appendChild(g);
  if(pulse)clearTimeout(pulse);pulse=setTimeout(()=>{g.remove();pulse=null},4500);E._hintObj=o;if(C.onHint)C.onHint(o,E);return true};   /* 後廚：小學徒跑去指 */
 E.hintMsg=left=>left<0?'提示：看看閃一閃的地方':left?`提示：看看閃一閃的地方（剩 ${left} 次）`:'提示：看看閃一閃的地方（提示用完了）';

 /* 測試用 */
 E.dbg={drop:o=>drop(o),pour:()=>pour(),actOpen:()=>actOpen(),serve:()=>serve(),shakeOpen:()=>shakeOpen(),clink:()=>clink(),SK:()=>SK,story:()=>story,tapStory:(x,y)=>tapStory(x,y),introOn:()=>introOn,introEnd:()=>introEnd(),tips:()=>tips,Q:()=>Q,tipNow:()=>tipNow(),spawn:()=>spawn(),all:()=>all,real:()=>real,cups:()=>cups,cur:()=>cur,perfect:()=>perfect,R:()=>R,serving:()=>serving,card:()=>cardOpen};
 return E}


/* ---- 2026-11-25j 調酒圖鑑（使用者：放在收集冊，新增「調酒」分頁；沒做過的只畫杯子輪廓、不寫字、沒有問號）----
   樣式＝PRD〈2〉D 藏寶圖：每間酒吧一張羊皮紙，紅色虛線路線串起所有飲料，終點畫 ✕。
   做過的（townhunt-drinks）上色＋寫名字，點一下在下面看配方；完美調酒（townhunt-perfect）寫在標題下。
   core.js 的收集冊呼叫 H.ROOM.book(seen) 拿 HTML、H.ROOM.bind(根元素) 接點擊；seen(n)＝這間酒吧玩家去過沒。 */
const BOOK={};
const CUPP={bowl:'M-15,-21 L15,-21 L10.5,4 Q0,11 -10.5,4 Z',liq:'M-13.2,-11 L13.2,-11 L10.5,4 Q0,11 -10.5,4 Z',stem:'M0,8.5 L0,19 M-9,20.5 L9,20.5'};
function bookCup(d,ok){if(!ok)return `<path d="${CUPP.bowl}" fill="none" stroke="#a8977a" stroke-width="2" stroke-dasharray="4 3"/><path d="${CUPP.stem}" fill="none" stroke="#a8977a" stroke-width="2" stroke-dasharray="4 3"/>`;
 return `<path d="${CUPP.bowl}" fill="rgba(235,244,246,.85)" stroke="${OL0}" stroke-width="2.2" stroke-linejoin="round"/><path d="${CUPP.liq}" fill="${d.col}" stroke="${OL0}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-9,-8 L-7,1" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="${CUPP.stem}" fill="none" stroke="${OL0}" stroke-width="2.4" stroke-linecap="round"/>`}
const OL0='#2b2420';
/* 2026-11-25 後廚 202：每間可以有自己的分頁（C.bookTab，沒給＝「調酒」）、自己的圖（C.bookArt(d,ok)）、標題圖示 C.bookIcon、單位 C.words.unit */
const tabOf=C=>C.bookTab||'調酒';
function book(seen,tab){tab=tab||'調酒';const D=LS.get('townhunt-drinks',{})||{},P=LS.get('townhunt-perfect',{})||{};
 return Object.keys(BOOK).filter(n=>tabOf(BOOK[n])===tab&&(!seen||seen(+n)||(D[n]||[]).length)).map(n=>{const C=BOOK[n],ds=C.drinks,done=D[n]||[],L={title:C.title||C.bookName},Wd=Object.assign({unit:'杯',perfect:'完美調酒',perfectSub:'三杯都沒放錯'},C.words||{}),art=C.bookArt||bookCup;
  const W=320,cols=[78,242],pts=ds.map((d,i)=>{const r=Math.floor(i/2),c=r%2?1-i%2:i%2;return [cols[c],62+r*104]});
  const last=pts[pts.length-1],X=[160,pts[pts.length-1][1]+70],Hh=X[1]+34;
  let path=`M${pts[0][0]-50},${pts[0][1]-30} Q${pts[0][0]-40},${pts[0][1]} ${pts[0][0]},${pts[0][1]}`;
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];path+=a[1]===b[1]?` L${b[0]},${b[1]}`:` C${a[0]+(a[0]<160?-60:60)},${a[1]+40} ${b[0]+(b[0]<160?-60:60)},${b[1]-40} ${b[0]},${b[1]}`}
  path+=` Q${last[0]},${X[1]} ${X[0]},${X[1]}`;
  const st=ds.map((d,i)=>{const ok=done.includes(d.id),[x,y]=pts[i];return `<g class="dbst${ok?' ok':''}" data-d="${d.id}"${ok?' role="button"':''}><circle cx="${x}" cy="${y}" r="34" fill="#f3e3c3"${ok?' stroke="#c9a86a" stroke-width="1.5"':' stroke="none"'}/><g transform="translate(${x},${y-6})">${art(d,ok)}</g>${ok?`<text x="${x}" y="${y+38}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${OL0}" stroke="#f3e3c3" stroke-width="3" paint-order="stroke">${d.name}</text>`:''}</g>`}).join('');
  const svg=`<svg class="dbmap" viewBox="0 0 ${W} ${Hh}"><path d="${path}" fill="none" stroke="#c4473c" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" opacity=".75"/>${st}<g transform="translate(${X[0]},${X[1]})" stroke="#c4473c" stroke-width="5" stroke-linecap="round"><path d="M-10,-10 L10,10 M10,-10 L-10,10"/></g></svg>`;
  return `<div class="dbook" data-n="${n}"><div class="dbh"><b>${C.bookIcon||'⚓'} ${(L&&L.title)||'酒吧'}</b><span>${done.length} / ${ds.length} ${Wd.unit}</span></div><div class="dbp ${P[n]?'':'no'}">${P[n]?`🏅 拿過${Wd.perfect}（${Wd.perfectSub.replace(/！$/,'')}）`:`🏅 ${Wd.perfect}：還沒拿到`}</div>${svg}<div class="dbr">${done.length?(C.bookTapTip||'點有顏色的杯子，看配方'):(C.bookEmpty||'到這間酒吧調出飲料，就會畫進藏寶圖')}</div></div>`}).join('')}
/* 收集冊用：[{name:'調酒',html},{name:'料理',html}]，沒有內容的分頁不給 */
function tabs(seen){const T=[];Object.values(BOOK).forEach(C=>{if(!T.includes(tabOf(C)))T.push(tabOf(C))});return T.map(name=>({name,html:book(seen,name)})).filter(t=>t.html)}
function bind(root){root.querySelectorAll('.dbook').forEach(bk=>{const C=BOOK[bk.dataset.n],box=bk.querySelector('.dbr');
 bk.querySelectorAll('.dbst.ok').forEach(g=>g.onclick=()=>{const d=C.drinks.find(x=>x.id===g.dataset.d);if(!d)return;bk.querySelectorAll('.dbst').forEach(x=>x.classList.toggle('sel',x===g));
  box.innerHTML=`<b>${d.name}</b><span class="dbi">${d.ings.map((id,i)=>`<span>${H.icon(id)}<i>×${(d.n&&d.n[i])||3}</i></span>`).join('')}</span>`})})}
(()=>{const cs=document.createElement('style');cs.textContent=`.dbook{background:#f3e3c3;border:2.5px solid #2b2420;border-radius:14px;padding:10px 10px 12px;margin:6px 2px 10px;box-shadow:inset 0 0 22px rgba(160,110,50,.35)}
.dbh{display:flex;justify-content:space-between;align-items:baseline;font-size:16px}.dbh span{font-size:14px;color:#6a5638}
.dbp{font-size:13px;margin:2px 0 4px}.dbp.no{color:#a8977a}
.dbmap{width:100%;max-width:360px;display:block;margin:0 auto}.dbst.ok{cursor:pointer}.dbst.sel circle{stroke:#c4473c;stroke-width:3}
.dbr{min-height:46px;text-align:center;font-size:13px;color:#6a5638;display:flex;flex-direction:column;align-items:center;gap:4px}.dbr b{font-size:15px;color:#2b2420}
.dbi{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.dbi span{display:flex;align-items:center;gap:2px}.dbi svg{width:30px;height:30px}.dbi i{font-style:normal;font-weight:700;color:#2b2420}`;document.head.appendChild(cs)})();
H.ROOM={make,book,bind,tabs};
})();
