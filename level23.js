/* 奇幻小鎮大搜查．極光山頂（找路發現的關卡，編號 23；2026-11-24 做）
   入口：第 22 關冰湖雪祭。冰雕廣場南端、冰熊雕像旁多了天文社的藍色小攤位，提燈的天文社大姊頭上「…」；點攤位 → 大姊提燈帶路（畫面跟著她沿廣場西邊往北走）
         → 廣場北邊的登山步道口（木頭拱門＋提燈），大姊問要不要出發。去過之後大姊就在步道口等，直接點步道口也可以出發。程式在這個檔案最後面（H.RESERVE[22]／H.EXITS[23]／TAPHOOKS[22] 包一層）。
   開放：第 22 關 2 星後。過場：天文社大姊提燈帶一列人走 Z 字登山步道，天色從黃昏變夜晚、極光慢慢浮現（RIDES.trail23，使用者選 D）。
   冒險地圖：北方雪國第三個預留位置 TH.NSPOT[2]（山頂，map.north:true）；大區「北國雪嶺」加 23。
   場景（上北下南，夜晚深藍＋極光）：極光夜空、星星、遠山 → 北：天文台圓頂＋木頭觀星平台 → 西：登山小屋＋氣象站 → 中：冰河裂縫（兩座繩索木橋）
         → 東：極光營地（帳篷、營火、躺椅、拍極光的人）→ 南：Z 字登山步道、步道路燈、休息點，最南是登山步道口。
   使用者選的：穿著混搭（登山客 1B：羽絨外套＋護耳毛帽；觀光客 2B：長大衣＋毛球帽＋大圍巾）、天文社大姊 3B（紫羽絨＋頭燈＋提燈）、小雪鴞 4C（藍色小毛帽）、幫手 4D（抱紅格紋毛毯的營地阿姨）。
   物件：老朋友暖暖包（第 10 關）、煤油提燈（第 21 關）＋新 10（1B 白望遠鏡、2A 星座盤、3A 冰斧、4A 登山繩①、5A 雪鴞羽毛、6A 保溫瓶、7B 銀風速計、8A 紫光隕石、9C 綁在靴底的冰爪、10A 藍點琺瑯杯）。
   干擾物：三腳架相機、木頭杯墊、木柄鐵鎚、巧克力甜甜圈、純白鵝毛、手電筒、銀色風向雞、巧克力豆餅乾、沒綁靴子的冰爪、藍點鐵罐。BORROW 不借。
   小故事「找不到路回圓頂的小雪鴞」。彩蛋：點天文台圓頂 → 圓頂開縫、望遠鏡伸出來、天上劃過流星。物件 id、kind 都以 23 結尾。 */
(function(){
const H=window.TH;if(!H)return;
const N=23;
const {T,f,r,sr,pk,ri,OL,SNOW,SKIN,act,wrapAn,pickView,walkPose,add,mark,canPlace,scatter,chaikin,
 KIND,POOL,VPLAN,REG,SCREG,LEVELS,ART,DECOY,SCENE_IMPL,RIDES,HERE,OUTFITS,STORIES,HOSTK,HOSTN,OCCK,
 tone,toast,typeOf,HATS,bench}=H;
const NS_='stroke="none"';
const WOOD='#a8703f',WOOD2='#c99a5b',LOG='#8a5a36',LOG2='#a8744a',SN='#d3d9ea',SN2='#c0c8de',SND='#a8b0c8';
const isBk=v=>v==='back'||v==='bq';

/* ================= 1. 場景範圍、天空、場地邊緣 ================= */
const X0=450,X1=2250,Y1=2400; /* 2026-12-01l 加寬：原本 600～2100（約 5.85 畫面）→ 約 7.02 畫面 */
H.SCENES[N]={x0:X0,x1:X1,y1:Y1,c:[1350,2080]};
H.TARGET[N]=330;
H.SKYC[N]='#1b2448';H.SKYY[N]=420;
H.EDGEM[N]='B';H.EDGED[N]='B';
H.EDGEDECO[N]=[['pine23',2.4],['snowMound',1.6],['rock23',.8]];
H.FRINGE[N]=[['pine23',1.6],['snowMound',2.2],['rock23',1]];
H.DENS[N]=1;

/* 場地外：夜晚版的雲霧（深藍，不用白雲） */
if(H.FOGFN)H.FOGFN[N]=({X0,X1,Y1,R})=>{const C='#1e2850',rr=(a,b)=>a+R()*(b-a);
 const gd=(n,x1,x2,y1,y2)=>`<linearGradient id="${n}" x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}"><stop offset="0" stop-color="${C}" stop-opacity="1"/><stop offset=".38" stop-color="${C}" stop-opacity=".9"/><stop offset="1" stop-color="${C}" stop-opacity="0"/></linearGradient>`;
 const puff=(x,y,k,d)=>`<g class="drift" style="--d:${d}s;animation-delay:-${f(R()*d)}s"><g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" fill="#3a4478" opacity=".75"><circle cx="-60" cy="0" r="40"/><circle cx="-10" cy="-26" r="54"/><circle cx="50" cy="-8" r="44"/><circle cx="96" cy="8" r="30"/><rect x="-100" y="0" width="226" height="38" rx="19"/></g></g>`;
 let g=`<defs>${gd('fL23',0,1,0,0)+gd('fR23',1,0,0,0)+gd('fB23',0,0,1,0)}</defs><path d="M-6000,-4000 H8800 V5800 H-6000Z M${X0-295},-1400 V${Y1+295} H${X1+295} V-1400Z" fill="${C}" fill-rule="evenodd"/><rect x="${X0-300}" y="-1400" width="440" height="${Y1+1700}" fill="url(#fL23)"/><rect x="${X1-140}" y="-1400" width="440" height="${Y1+1700}" fill="url(#fR23)"/><rect x="${X0-300}" y="${Y1-140}" width="${X1-X0+600}" height="440" fill="url(#fB23)"/>`;
 for(let x=X0-200;x<X1+200;x+=rr(170,260))g+=puff(x,rr(Y1+90,Y1+170),rr(.9,1.4),rr(18,30));
 for(let y=600;y<Y1-100;y+=rr(170,250))g+=puff(X0+rr(-230,-130),y,rr(.9,1.3),rr(18,30))+puff(X1+rr(130,230),y,rr(.9,1.3),rr(18,30));
 return g};
/* 冰河裂縫（由西往東，中心線 crevY；裡面不能放東西） */
const CV0=880,crevY=x=>1440+30*Math.sin((x-900)/260),crevW=x=>x<CV0+120?Math.max(4,22*(x-CV0)/120):22;
const inCrev=(x,y,m=0)=>x>CV0-m&&Math.abs(y-crevY(x))<crevW(Math.max(x,CV0))+m;
const BR=[1230,1760]; /* 兩座繩索木橋 */

/* ================= 2. 當地人：登山客（羽絨外套＋護耳毛帽）、觀光客（長大衣＋毛球帽＋大圍巾）各半 ================= */
const capTop=(c,c2,pom=true)=>`<path d="M-14,-40 Q-15,-60 0,-61 Q15,-60 14,-40Z" fill="${c}"/><path d="M-15,-44 Q0,-48 15,-44 L15,-38 Q0,-42 -15,-38Z" fill="${c2}"/>`+(pom?`<circle cx="0" cy="-63" r="5" fill="${c2}"/>`:'');
const flapPart=(x,c)=>`<path d="M${x-3},-42 L${x-3},-35 Q${x},-31 ${x+3},-35 L${x+3},-42Z" fill="${c}"/>`;
/* 護耳毛帽：正面、背面兩邊都有；側面、正斜、背斜只畫看得到的那一邊（蓋住耳朵） */
const flapHat=(c,c2)=>v=>(v==='front'||v==='back'?flapPart(-13,c)+flapPart(13,c):v==='side'?flapPart(-3,c):v==='fq'?flapPart(-11.5,c):flapPart(13.6,c))+capTop(c,c2);
const pomHat=(c,c2)=>v=>capTop(c,c2)+`<path d="M-9,-52 h4 M2,-54 h4 M-3,-49 h3" fill="none" stroke="${c2}" stroke-width="1.4" stroke-linecap="round" opacity="${isBk(v)?.6:1}"/>`;
/* 頭燈毛帽：燈在臉那一側，背面只看到帶子 */
const lampHat=(c,c2)=>v=>{let g=capTop(c,c2,false)+`<path d="M-15,-46 Q0,-50 15,-46" fill="none" stroke="#2f2f36" stroke-width="2.4"/>`;
 if(!isBk(v)){const x=v==='front'?0:v==='fq'?6:11;g+=`<rect x="${x-4}" y="-52" width="8" height="7" rx="2" fill="#f0c040" stroke-width="1.2"/><circle cx="${x}" cy="-48.5" r="2" fill="#fffbe0" ${NS_}/>`}
 else g+=`<rect x="${v==='back'?-3:-8}" y="-50" width="6" height="5" rx="1" fill="#2f2f36" ${NS_}/>`;
 return g};
/* 月亮毛帽（天文台觀測員） */
const moonHat=v=>capTop('#6a6f80','#d8dce8',false)+(isBk(v)?'':`<path transform="translate(${v==='front'?0:6},-52)" d="M-2,-5 A5,5 0 1 0 3,4 A4,4 0 1 1 -2,-5Z" fill="#f0d060" ${NS_}/>`);
if(!H.HATS23)H.HATS23=[flapHat('#3f6aa0','#f4eee2'),flapHat('#c4473c','#f4eee2'),flapHat('#4f7a52','#f0c040'),pomHat('#f4eee2','#c8b8a0'),pomHat('#c8ccd8','#3f4a6a'),
 lampHat('#5a4a9a','#d8d0f0'),pomHat('#c4473c','#f4eee2'),moonHat,lampHat('#e07a2f','#f4eee2')].map(fn=>HATS.push(fn)-1);
const [HFB,HFR,HFG,HPW,HPG,HLP,HPR,HMN,HLO]=H.HATS23;
/* 外套細節：只畫在身體上（y -20～-4），不碰到臉 */
const puffer=v=>`<path d="M-8,-14 Q0,-12.5 8,-14 M-8,-9 Q0,-7.5 8,-9" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1.1"/>`+(v==='front'?`<path d="M0,-19 V-5" stroke="#000" stroke-opacity=".25" stroke-width="1"/>`:'');
const scarf=c=>v=>`<path d="M-8.6,-20.6 Q0,-17.6 8.6,-20.6 L8.4,-16.6 Q0,-13.8 -8.4,-16.6Z" fill="${c}" stroke-width="1.1"/>`+
 (v==='front'?`<path d="M3,-17 L6,-6 L1,-6Z" fill="${c}" stroke-width="1"/>`:v==='fq'?`<path d="M5,-17 L8,-6 L3,-6Z" fill="${c}" stroke-width="1"/>`:
  v==='side'?`<path d="M-4,-17 L-8,-7 L-3,-7Z" fill="${c}" stroke-width="1"/>`:`<path d="M-3,-17 L-6,-7 L-1,-7Z" fill="${c}" stroke-width="1"/>`);
const lanternX=v=>{const x=isBk(v)?-12:12;return `<g transform="translate(${x},-4)"><circle r="8" fill="#ffd88a" opacity=".3" ${NS_}/><path d="M0,-9 V-6" stroke-width="1.2"/><rect x="-3.5" y="-6" width="7" height="10" rx="2" fill="#ffd88a" stroke-width="1.2"/><path d="M-3.5,-3 h7" stroke-width=".8"/></g>`};
const BLK=w=>`<rect x="${-w/2}" y="-5.5" width="${w}" height="11" rx="2.2" fill="#b5403a"/><path d="M${-w/2},-.5 H${w/2} M${f(-w/6)},-5.5 V5.5 M${f(w/6)},-5.5 V5.5" stroke="#e0b44a" stroke-width="1.1"/>`;
const mitt=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="2.8" ry="2.5" fill="#3d3833" stroke-width="1"/>`;
const blanketX=v=>isBk(v)?'':v==='front'?`<g transform="translate(0,-10) rotate(-6)">${BLK(22)}</g>`+mitt(-10.5,-8)+mitt(10.5,-10):
 v==='fq'?`<g transform="translate(3,-10) rotate(-8)">${BLK(19)}</g>`+mitt(-6,-8)+mitt(12,-10.5):`<g transform="translate(7,-10) rotate(-4)">${BLK(12)}</g>`+mitt(9,-8);
const HIKE=['#f0c040','#e07a2f','#3f7ac0','#c4473c','#f0c040'],COAT=['#8a2f3a','#b8905a','#2f3f6a','#3f5a4a','#8a2f3a'],SCF=['#f0e0c0','#c4473c','#e0b44a','#f0e0c0'];
OUTFITS[N]=o=>{if(o.top)return o;const S=SKIN,v=o.view||'side';
 o.skin=o.skin||pk([S[0],S[0],S[1],S[1],S[2],S[3]]);
 o.boots=o.boots||pk(['#3d3833','#5a3a28']);
 if(o.plain)return o;
 if(r()<.5){o.top='coat';o.bottom='pants';o.shirt=o.shirt||pk(HIKE);o.pants=o.pants||pk(['#3d4a5c','#3d3833','#2b3a55']);o.mitts='#3d3833';o.extra=(o.extra||'')+puffer(v);
  if(o.hat==null){const k=r();o.hat=k<.4?HFB:k<.6?HFR:k<.8?HFG:HLO}}
 else{o.top='long';o.bottom='pants';o.shirt=o.shirt||pk(COAT);o.pants=o.pants||pk(['#3d3833','#2b3a55','#4a4f5c']);o.extra=(o.extra||'')+scarf(pk(SCF))(v);
  if(o.hat==null)o.hat=r()<.6?HPW:HPG}
 return o};
/* 指定方向的人（自己決定穿著；plain＝不再套 OUTFITS） */
const HK=(c,hat)=>v=>({top:'coat',shirt:c,bottom:'pants',pants:'#3d4a5c',boots:'#3d3833',mitts:'#3d3833',hat,extra:puffer(v),plain:true});
const TR=(c,s,hat)=>v=>({top:'long',shirt:c,bottom:'pants',pants:'#3d3833',boots:'#3d3833',hat,extra:scarf(s)(v),plain:true});
const P=(x,y,dir,view,pose,wear,o={},anim)=>act(x,y,dir,{view,pose,...wear(view),...o},anim);

/* ================= 3. 動物：小雪鴞（故事）、北極狐（從岩石後面探頭） ================= */
function owl(v='front',sad){const sd=v==='side';let g=`<ellipse cx="0" cy="-1" rx="11" ry="3" fill="#000" opacity=".12" ${NS_}/><path d="M-12,-4 Q-15,-22 -10,-30 Q0,-36 10,-30 Q15,-22 12,-4 Q0,2 -12,-4Z" fill="#fbf9f3"/>`+
 [[-6,-14],[4,-10],[-2,-7],[7,-17],[-8,-8]].map(([x,y])=>`<path d="M${x},${y} q2,-1.5 4,0" fill="none" stroke="#3d3833" stroke-width="1.2"/>`).join('')+`<path d="M-4,-3 v3 M4,-3 v3" stroke="#e0b44a" stroke-width="1.8"/>`;
 if(v==='back')g+=`<path d="M-12,-18 Q-8,-6 -2,-4 M12,-18 Q8,-6 2,-4" fill="none" stroke-width="1.4"/>`;
 else if(v==='bq')g+=`<path d="M12,-18 Q8,-6 2,-4" fill="none" stroke-width="1.4"/>`;
 else if(sd)g+=`<path d="M-11,-20 Q-4,-12 -4,-3" fill="none" stroke-width="1.4"/><circle cx="6" cy="-25" r="3.6" fill="#f0c040" stroke-width="1"/><circle cx="7" cy="-25" r="1.8" fill="#222" ${NS_}/><path d="M11,-23 L14,-21.5 L11,-20Z" fill="#3d3833" ${NS_}/>`;
 else{const dx=v==='fq'?2.5:0;g+=`<path d="M-12,-18 Q-17,-10 -11,-4 M12,-18 Q17,-10 11,-4" fill="none" stroke-width="1.6"/><circle cx="${-4.5+dx}" cy="-25" r="3.6" fill="#f0c040" stroke-width="1"/><circle cx="${4.5+dx}" cy="-25" r="3.6" fill="#f0c040" stroke-width="1"/>`+
  (sad?`<path d="M${-6.5+dx},-25 h4 M${2.5+dx},-25 h4" stroke="#222" stroke-width="1.4"/>`:`<circle cx="${-4.3+dx}" cy="-25" r="1.8" fill="#222" ${NS_}/><circle cx="${4.7+dx}" cy="-25" r="1.8" fill="#222" ${NS_}/>`)+`<path d="M${-1.2+dx},-22 L${dx},-19.5 L${1.2+dx},-22Z" fill="#3d3833" ${NS_}/>`}
 g+=`<path d="M-8,-31 Q-8,-41 0,-42 Q8,-41 8,-31Z" fill="#3f6aa0"/><path d="M-9,-32 Q0,-35 9,-32" fill="none" stroke="#f4eee2" stroke-width="2.4"/><circle cx="0" cy="-43" r="3" fill="#f4eee2"/>`;
 if(sad)g+=`<g fill="#bfe6fa" ${NS_}><path d="M-15,-14 l2,-3 l2,3 l-2,3Z M13,-12 l2,-3 l2,3 l-2,3Z M-14,-6 l1.6,-2.4 l1.6,2.4 l-1.6,2.4Z"/></g><path d="M-14,-18 Q-17,-10 -12,-5 M14,-18 Q17,-10 12,-5" fill="none" stroke="#bfe6fa" stroke-width="2.4" stroke-linecap="round"/>`;
 return g}
H.owl23=owl;
function fox23(){const c='#f6f6f2';return `<ellipse cx="0" cy="1" rx="14" ry="3" fill="#000" opacity=".1" ${NS_}/><path d="M-14,0 Q-16,-12 -6,-14 Q4,-16 10,-10 Q14,-4 12,0Z" fill="${c}"/><path d="M-12,-4 Q-26,-6 -24,-16 Q-20,-10 -12,-10" fill="${c}"/>`+
 `<path d="M6,-12 Q4,-22 12,-24 Q20,-22 20,-16 L26,-14 Q24,-10 18,-10 Q12,-8 6,-12Z" fill="${c}"/><path d="M8,-21 L8,-29 L13,-23Z M14,-23 L17,-30 L19,-22Z" fill="${c}" stroke-width="1.4"/><circle cx="15" cy="-18" r="1.2" fill="#222" ${NS_}/><circle cx="26" cy="-14" r="1.4" fill="#222" ${NS_}/>`+
 `<path d="M-8,0 v3 M6,0 v3" stroke-width="1.6"/>`}

/* ================= 4. 物件與干擾物（12 種 × 4 個；原圖最長邊約 34，畫在 ±20 以內） ================= */
const star=(x,y,k,c)=>`<path transform="translate(${x},${y}) scale(${k})" d="M0,-5 L1.5,-1.6 5,-1.5 2.3,1 3.1,4.6 0,2.7 -3.1,4.6 -2.3,1 -5,-1.5 -1.5,-1.6Z" fill="${c}" ${NS_}/>`;
const coil=(c,extra='')=>`<ellipse cx="0" cy="2" rx="16" ry="12" fill="none" stroke="${OL}" stroke-width="7"/><ellipse cx="0" cy="2" rx="16" ry="12" fill="none" stroke="${c}" stroke-width="5"/><ellipse cx="0" cy="2" rx="16" ry="12" fill="none" stroke="#f0c040" stroke-width="1" stroke-dasharray="2 3"/><ellipse cx="0" cy="2" rx="10" ry="7" fill="none" stroke="${OL}" stroke-width="6"/><ellipse cx="0" cy="2" rx="10" ry="7" fill="none" stroke="${c}" stroke-width="4"/>`+extra;
const cupArm=(c)=>[[-14,-8],[12,-10],[0,-16]].map(([x,y])=>`<path d="M0,-8 L${x},${y}" stroke="#5a5a66" stroke-width="1.6"/><path d="M${x-4},${y-3} a4,4 0 0 0 8,0Z" fill="${c}"/>`).join('');
const rock=c=>`<path d="M-15,4 Q-16,-10 -4,-14 Q10,-16 15,-4 Q17,10 4,14 Q-12,16 -15,4Z" fill="${c}"/>`;
const crampon=`<path d="M-16,-4 H19 V0 H-16Z" fill="#c8ccd4"/>`+[-13,-7,-1,5,11,16].map(x=>`<path d="M${x-2},0 L${x},8 L${x+2},0" fill="#dfe2e8" stroke-width="1.2"/>`).join('');
Object.assign(ART,{
 /* 白色天文望遠鏡（三腳架、藍色帶） */
 scope23:`<path d="M-2,4 L-12,20 M2,4 L12,20 M0,4 V20" stroke="#3d3833" stroke-width="2.2"/><g transform="rotate(-30)"><rect x="-16" y="-5" width="30" height="9" rx="2" fill="#f4f4f6"/><rect x="-4" y="-5" width="4" height="9" fill="#3f6aa0" stroke-width="1"/><rect x="12" y="-6.5" width="5" height="12" rx="1.5" fill="#d8dce8"/><rect x="-20" y="-3" width="5" height="5" fill="#3d3833"/></g><circle cx="0" cy="3" r="2.4" fill="#3d3833"/>`,
 /* 星座盤：金邊深藍圓盤、觀星窗 */
 plani23:`<circle cx="0" cy="0" r="18.5" fill="#e8bd58" /><circle cx="0" cy="0" r="15" fill="#3d4d8a" /><path d="M13,-8 A15,15 0 0 1 -9,12 Q8,10 13,-8Z" fill="#2f3b70" stroke="none"/><path d="M-8,-6 L-2,-9 L5,-4 L9,3 M-8,-6 L-9,4" fill="none" stroke="#cfe0ff" stroke-width="1"/><path d="M-8.0,-9.0L-7.2,-7.1L-5.1,-6.9L-6.7,-5.6L-6.2,-3.6L-8.0,-4.7L-9.8,-3.6L-9.3,-5.6L-10.9,-6.9L-8.8,-7.1Z" fill="#ffe9a0" stroke-width="0.7"/><path d="M5.0,-7.2L5.8,-5.2L8.0,-5.0L6.4,-3.6L6.9,-1.4L5.0,-2.6L3.1,-1.4L3.6,-3.6L2.0,-5.0L4.2,-5.2Z" fill="#ffe9a0" stroke-width="0.7"/><path d="M9.0,1.4L9.7,3.1L11.5,3.2L10.1,4.4L10.5,6.1L9.0,5.2L7.5,6.1L7.9,4.4L6.5,3.2L8.3,3.1Z" fill="#ffe9a0" stroke-width="0.7"/><circle cx="-2" cy="-9" r="1.2" fill="#fff" stroke="none"/><circle cx="-9" cy="4" r="1.3" fill="#fff" stroke="none"/><circle cx="1" cy="9" r="1.2" fill="#fff" stroke="none"/><g transform="rotate(0)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(30)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(60)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(90)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(120)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(150)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(180)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(210)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(240)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(270)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(300)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><g transform="rotate(330)"><path d="M0,-18 V-16" fill="none" stroke-width="1.200"/></g><circle cx="0" cy="0" r="2.2" fill="#e8bd58" stroke-width="1.100"/>`,
 /* 冰斧：黑柄、銀色斧頭、紅腕繩 */
 axe23:`<path d="M-6,18 L6,-14" stroke="#2f2f36" stroke-width="4"/><path d="M-6,18 L6,-14" stroke="#4a4a56" stroke-width="2"/><path d="M-8,-18 Q4,-20 18,-12 L16,-10 Q4,-14 -6,-12 L-14,-6Z" fill="#c8ccd4"/><path d="M-4,10 q-6,4 -2,8" fill="none" stroke="#c4473c" stroke-width="2"/>`,
 /* 登山繩：深咖啡橘繩圈（使用者選 ①） */
 rope23:coil('#a8562a',`<path d="M-4,-12 V-4 M4,-12 V-4" stroke="#a8562a" stroke-width="3"/>`),
 /* 雪鴞羽毛：白底黑色橫斑 */
 feather23:`<g transform="rotate(25)"><path d="M0,18 Q-1,0 0,-18 Q9,-8 8,6 Q4,14 0,18 Q-7,10 -7,0 Q-6,-10 0,-18" fill="#fbf9f3"/>`+[[-3,-8],[3,-4],[-3,2],[3,8]].map(([x,y])=>`<path d="M${x-2},${y} h4" stroke="#3d3833" stroke-width="2"/>`).join('')+`<path d="M0,22 V-16" fill="none" stroke-width="1.2"/></g>`,
 /* 不鏽鋼保溫瓶 */
 therm23:`<rect x="-7" y="-12" width="14" height="30" rx="4" fill="#c8ccd4"/><path d="M-3,-10 V14" stroke="#fff" stroke-width="2" opacity=".7"/><rect x="-8" y="-19" width="16" height="8" rx="2" fill="#2f2f36"/>`,
 /* 銀色風速計（三個杯子） */
 anemo23:`<path d="M0,18 V-6" stroke="#5a5a66" stroke-width="3"/>`+cupArm('#d8dce8')+`<rect x="-6" y="14" width="12" height="5" rx="1" fill="#6a6a74"/>`,
 /* 發光隕石：深色石頭裡有紫色光點 */
 meteor23:rock('#3d3a48')+[[-6,-6,3],[6,-2,2.2],[-2,6,2.6],[9,8,1.6]].map(([x,y,rr])=>`<circle cx="${x}" cy="${y}" r="${rr+2}" fill="#b48ef0" opacity=".35" ${NS_}/><circle cx="${x}" cy="${y}" r="${rr}" fill="#d8b8ff" ${NS_}/>`).join(''),
 /* 冰爪：綁在登山靴底下（使用者選 9C） */
 cramp23:`<g transform="translate(0,7)"><path d="M-14,-4 V-18 Q-14,-22 -8,-22 H2 Q6,-22 6,-16 V-10 Q16,-10 18,-4Z" fill="#7a5235"/><path d="M-14,-12 H6" stroke="#c4473c" stroke-width="2.6"/>${crampon}</g>`,
 /* 藍點琺瑯露營杯 */
 mug23:`<path d="M-12,-12 H10 V12 Q10,16 6,16 H-8 Q-12,16 -12,12Z" fill="#3f6aa0"/><path d="M10,-6 Q19,-6 18,3 Q17,9 10,8" fill="none" stroke-width="3.4"/><path d="M10,-6 Q19,-6 18,3 Q17,9 10,8" fill="none" stroke="#3f6aa0" stroke-width="1.6"/><ellipse cx="-1" cy="-12" rx="11" ry="2.4" fill="#f4eee2"/>`+[[-6,-4],[3,0],[-4,8],[5,10],[-8,3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff" ${NS_}/>`).join('')});
Object.assign(DECOY,{
 camera23:`<path d="M-2,4 L-12,20 M2,4 L12,20 M0,4 V20" stroke="#3d3833" stroke-width="2.2"/><rect x="-12" y="-14" width="24" height="16" rx="3" fill="#f4f4f6"/><circle cx="2" cy="-6" r="5.5" fill="#3d3833"/><circle cx="2" cy="-6" r="2.4" fill="#7ac0e0" ${NS_}/><rect x="-10" y="-18" width="7" height="4" rx="1" fill="#d8dce8"/>`,
 coaster23:`<circle r="16" fill="#b88454"/><circle r="12" fill="#c99a5b" stroke-width="1"/><path d="M-8,-4 Q0,-7 8,-4 M-9,3 Q0,0 9,3" fill="none" stroke="#9a6a42" stroke-width="1"/>`,
 hammer23:`<path d="M-6,18 L5,-10" stroke="${OL}" stroke-width="4.4"/><path d="M-6,18 L5,-10" stroke="#b88454" stroke-width="2.6"/><rect x="-6" y="-18" width="22" height="9" rx="2" transform="rotate(20)" fill="#6a6a74"/>`,
 donut23:`<ellipse cx="0" cy="2" rx="16" ry="12" fill="#7a4a2a"/><ellipse cx="0" cy="2" rx="5" ry="3.4" fill="#fff"/><path d="M-12,-2 Q-4,-8 4,-6 Q12,-6 14,0 Q10,6 0,6 Q-12,6 -12,-2Z" fill="#5a3220" ${NS_} opacity=".5"/>`+[[-8,-3],[6,-5],[10,4],[-4,8]].map(([x,y])=>`<path d="M${x},${y} l2,1" stroke="#f0c040" stroke-width="1.4"/>`).join(''),
 goose23:`<g transform="rotate(25)"><path d="M0,18 Q-1,0 0,-18 Q9,-8 8,6 Q4,14 0,18 Q-7,10 -7,0 Q-6,-10 0,-18" fill="#fbf9f3"/><path d="M0,22 V-16" fill="none" stroke-width="1.2"/></g>`,
 torch23:`<rect x="-6" y="-8" width="12" height="26" rx="3" fill="#2f2f36"/><path d="M-9,-18 H9 L6,-8 H-6Z" fill="#f0c040"/><circle cx="0" cy="-13" r="3" fill="#fffbe0" stroke-width="1"/><rect x="-2" y="0" width="4" height="5" fill="#c4473c" ${NS_}/>`,
 vane23:`<path d="M0,18 V-2" stroke="#5a5a66" stroke-width="3"/><path d="M-12,-2 H12 M0,-2 V-8" stroke="#5a5a66" stroke-width="1.6"/><path d="M-6,-8 Q-8,-16 0,-18 Q6,-20 8,-14 L12,-16 L10,-10 Q6,-6 -2,-8Z" fill="#c8ccd4"/><path d="M-6,-12 L-12,-16 L-10,-10Z" fill="#c4473c" stroke-width="1"/><rect x="-6" y="14" width="12" height="5" rx="1" fill="#6a6a74"/>`,
 cookie23:`<circle r="15" fill="#c99a5b"/>`+[[-6,-5],[5,-7],[7,4],[-3,6],[-9,3],[1,0]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#4a2f22" ${NS_}/>`).join(''),
 crampD23:`<g transform="translate(0,2)"><path d="M-17,-2 Q-17,-8 -10,-8 H10 Q17,-8 17,-2 V0 H-17Z" fill="#c8ccd4"/><path d="M-2,-8 V0" stroke-width="1.4"/>`+[-14,-8,-2,4,10,15].map(x=>`<path d="M${x-2.4},0 L${x},9 L${x+2.4},0" fill="#dfe2e8" stroke-width="1.3"/>`).join('')+`<path d="M17,-4 L22,-1 L17,1Z" fill="#dfe2e8" stroke-width="1.2"/><path d="M-12,-8 Q-14,-18 -4,-19 Q4,-19 6,-8 M2,-8 Q6,-17 12,-8" fill="none" stroke="#c4473c" stroke-width="2.6"/></g>`,
 can23:`<rect x="-11" y="-14" width="22" height="28" rx="2" fill="#3f6aa0"/><rect x="-12" y="-17" width="24" height="5" rx="1.5" fill="#c8ccd4"/>`+[[-6,-6],[4,-2],[-3,6],[6,8],[-7,2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff" ${NS_}/>`).join('')});
/* 老朋友：暖暖包（第 10 關）、煤油提燈（第 21 關）——跟著第 22 關一起載入時 typeOf 可能拿不到，自己寫一份後備（圖、干擾物也是） */
if(!ART.warmer902)ART.warmer902=`<rect x="-10" y="-13" width="20" height="26" rx="2" fill="#fbf6ea"/><path d="M-10,-11 l2,-2 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2 M-10,11 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2 l2,2 l2,-2 l2,2" fill="none" stroke-width="1"/><rect x="-10" y="-5" width="20" height="10" fill="#f08a30" stroke-width="1.4"/><circle cx="0" cy="0" r="3" fill="#fde2a0" ${NS_}/><path d="M0,-4.6 v1.4 M0,3.2 v1.4 M-4.6,0 h1.4 M3.2,0 h1.4" fill="none" stroke="#fde2a0" stroke-width="1.2"/>`;
if(!ART.lantern21)ART.lantern21=`<g transform="scale(1.05)"><path d="M-8,-14 Q0,-26 8,-14" fill="none" stroke-width="1.8"/><rect x="-9" y="-15" width="18" height="4" rx="1.6" fill="#c4473c"/><path d="M-7,-11 Q-10,-2 -7,7 H7 Q10,-2 7,-11Z" fill="#f6efd8"/><path d="M0,-6 Q-3,-1 0,3 Q3,-1 0,-6Z" fill="#f2a03a" stroke-width="1"/><path d="M-6,-11 V7 M6,-11 V7" fill="none" stroke="#c4473c" stroke-width="1.6"/><path d="M-12,7 H12 L10,15 H-10Z" fill="#c4473c"/><circle cx="9" cy="11" r="2" fill="#e0b44a" stroke-width="1"/></g>`;
const BISC=`<rect x="-11" y="-10" width="22" height="20" rx="4" fill="#d9b06a"/><path d="M-11,-6 h22" fill="none" stroke="#b88a48" stroke-width="1" opacity=".6"/><g fill="#a8783a" ${NS_}>${[[-5,-3],[0,-3],[5,-3],[-5,3],[0,3],[5,3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>`;
const JARC=`<path d="M-10,-12 Q-12,0 -10,12 H10 Q12,0 10,-12Z" fill="#f6efd8"/><rect x="-5" y="0" width="10" height="11" fill="#fbf6ea" stroke-width="1.2"/><path d="M0,-1 q-3,-4 0,-8 q3,4 0,8Z" fill="#f2a03a" stroke-width="1"/><path d="M-11,-12 H11 M-11,-16 H11 V-12 H-11Z" fill="#c4473c"/>`;
const OLD={warmer902:{id:'warmer902',name:'暖暖包',short:'暖暖包',r:13,rot:24},lantern21:{id:'lantern21',name:'煤油提燈',short:'提燈',r:15,rot:10}};
const old=(id,regions)=>({...(typeOf(id)||OLD[id]),regions});
const d='rDome23',h='rHut23',c='rCamp23',g='rGlac23',t='rTrail23';
const TYPES=[
 old('warmer902',[c,'domeE23',t,'clsW23']),old('lantern21',['towW23',c,t,g]),
 {id:'scope23',name:'天文望遠鏡',short:'望遠鏡',r:16,rot:6,regions:[d,'clsW23',c,t]},
 {id:'plani23',name:'星座盤',short:'星座盤',r:17,rot:15,regions:[d,'domeE23',c,'clsW23']},
 {id:'axe23',name:'冰斧',short:'冰斧',r:16,rot:15,regions:[h,'towW23',g,'foxE23']},
 {id:'rope23',name:'登山繩',short:'登山繩',r:15,rot:8,regions:['towW23',g,t,'photoE23']},
 {id:'feather23',name:'雪鴞羽毛',short:'羽毛',r:15,rot:20,regions:[t,d,'foxE23','balW23']},
 {id:'therm23',name:'保溫瓶',short:'保溫瓶',r:15,rot:10,regions:[c,h,'photoE23',d]},
 {id:'anemo23',name:'風速計',short:'風速計',r:16,rot:6,regions:['balW23',h,d,t]},
 {id:'meteor23',name:'發光隕石',short:'隕石',r:15,rot:15,regions:[t,g,'foxE23',d]},
 {id:'cramp23',name:'冰爪',short:'冰爪',r:16,rot:8,regions:[h,g,t,'towW23']},
 {id:'mug23',name:'琺瑯露營杯',short:'露營杯',r:15,rot:8,regions:[c,'domeE23',h,d]}];
LEVELS[N].types=TYPES;
/* BORROW：不借（和雪山系列其他關一樣） */

/* ================= 5. 地形（地面層） ================= */
const sh=(w,o=.14)=>`<ellipse cx="3" cy="1" rx="${w}" ry="${f(w*.18)}" fill="#3a4470" opacity="${o}" ${NS_}/>`;
const glow=(x,y,rr,o=.35,col='#ffd88a')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${col}" opacity="${f(o*.5)}" ${NS_}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr*.55)}" fill="${col}" opacity="${f(o)}" ${NS_}/>`;
/* 步道路燈（地面層，固定位置） */
const lampP=(x,y)=>glow(x,y-30,26,.32)+`<path d="M${f(x)},${f(y)} V${f(y-26)}" stroke="#5a4030" stroke-width="3"/><rect x="${f(x-5)}" y="${f(y-36)}" width="10" height="11" rx="2" fill="#ffd88a" stroke="${OL}" stroke-width="1.4"/><path d="M${f(x-6)},${f(y-36)} H${f(x+6)} L${f(x+3)},${f(y-40)} H${f(x-3)}Z" fill="#3d3833" stroke="${OL}" stroke-width="1"/>`;
const PATHS=[
 [[1350,2460],[1350,2300],[1060,2160],[1600,1960],[1060,1770],[1230,1560],[BR[0],1480],[1240,1350],[1320,1180],[1350,1000]], /* 步道口 → Z 字 → 1 號木橋 → 天文台 */
 [[1060,1770],[860,1620],[780,1400],[770,1230]], /* 往登山小屋 */
 [[1600,1960],[1780,1720],[BR[1],1520],[BR[1],1380],[1800,1250],[1780,1120]], /* 往 2 號木橋 → 營地 */
 [[1320,1180],[1060,1120],[860,1180]],[[1450,1060],[1620,1120],[1780,1120]], /* 天文台 ↔ 小屋、營地 */
 /* 2026-12-01l 加寬區的小路：氣球、瞭望塔、星空教室；圓頂屋、拍照拱門 */
 [[860,1180],[700,1020],[590,930]],[[770,1300],[640,1420],[580,1500]],[[860,1620],[700,1880],[600,2060]],[[1780,1120],[1960,920],[2110,870]],[[1600,1960],[1880,1980],[2110,1960]]];
function ground(){let s='';const S=H.SCENES[N],GX=S.x0-500,GW=S.x1-S.x0+1000;
 s+=`<defs><linearGradient id="sky23" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#121a3a"/><stop offset=".55" stop-color="#243060"/><stop offset="1" stop-color="#3e4a86"/></linearGradient></defs>`;
 /* 極光慢慢飄、彩蛋（圓頂開縫、望遠鏡伸出、流星） */
 s+=`<style>.au23{animation:au23 9s ease-in-out infinite alternate}.au23.b{animation-duration:12s;animation-delay:-4s}.au23.c{animation-duration:15s;animation-delay:-8s}@keyframes au23{from{opacity:.55;transform:translateX(-30px)}to{opacity:1;transform:translateX(30px)}}`+
  `.op23 .sl23{animation:sl23 4.2s ease-in-out}@keyframes sl23{0%,100%{transform:translateX(0)}20%,80%{transform:translateX(26px)}}.tb23{opacity:0}.op23 .tb23{animation:tb23 4.2s ease-in-out}@keyframes tb23{0%,15%,100%{opacity:0}30%,80%{opacity:1}}`+
  `.mt23{opacity:0}.op23 .mt23{animation:mt23 1.4s ease-out 1.2s}@keyframes mt23{0%{opacity:0;transform:translate(0,0)}10%{opacity:1}100%{opacity:0;transform:translate(-160px,90px)}}</style>`;
 s+=`<rect x="${GX}" y="-400" width="${GW}" height="${S.y1+900}" fill="${SN}" ${NS_}/>`;
 s+=`<rect x="${GX}" y="-1400" width="${GW}" height="1000" fill="#121a3a" ${NS_}/><rect x="${GX}" y="-400" width="${GW}" height="860" fill="url(#sky23)" ${NS_}/>`;
 for(let i=0;i<60;i++)s+=`<circle cx="${f(sr(GX,GX+GW))}" cy="${f(sr(-1300,-400))}" r="${f(sr(1,2.4))}" fill="#fffbe8" opacity="${f(sr(.5,.95))}" ${NS_}/>`;
 for(let i=0;i<80;i++)s+=`<circle cx="${f(sr(GX,GX+GW))}" cy="${f(sr(-390,330))}" r="${f(sr(1,2.6))}" fill="#fffbe8" opacity="${f(sr(.5,.95))}" ${NS_}/>`;
 /* 極光：三條半透明光帶（綠、淺綠、紫）＋直條光幕 */
 const band=(y,a,col,op,cls)=>{let p=`M${GX},${y}`;for(let x=GX;x<=GX+GW;x+=200)p+=` Q${x+100},${f(y-a*Math.sin(x/310))} ${x+200},${f(y+a*.4*Math.cos(x/270))}`;
  let q=p+` V${y+120}`;for(let x=GX+GW;x>=GX;x-=200)q+=` Q${x-100},${f(y+120-a*.6*Math.sin(x/250))} ${x-200},${y+110}`;return `<g class="au23 ${cls}"><path d="${q}Z" fill="${col}" opacity="${op}" ${NS_}/></g>`};
 s+=band(-40,60,'#b48ef0',.32,'c')+band(30,80,'#5fe0a8',.44,'')+band(100,60,'#8ff0c4',.32,'b'); /* 2026-12-01l 極光往下移到遠山上方看得到的天空（原本在 y -200～-30，被場景上緣切掉） */
 {let cur='';for(let x=GX+20;x<GX+GW;x+=sr(14,26)){const y=10+50*Math.sin(x/310),hh=sr(80,170);cur+=`<rect x="${f(x)}" y="${f(y)}" width="${f(sr(3,7))}" height="${f(hh)}" fill="#a8ffd8" opacity="${f(sr(.1,.22))}"/>`}s+=`<g class="au23 b" ${NS_}>${cur}</g>`}
 /* 遠山（深藍紫，雪頂） */
 const peak=(x,y,w,hh,col)=>`<path d="M${x-w},${y} L${f(x-w*.35)},${f(y-hh*.7)} L${x},${y-hh} L${f(x+w*.4)},${f(y-hh*.62)} L${x+w},${y}Z" fill="${col}"/><path d="M${f(x-w*.35)},${f(y-hh*.7)} L${x},${y-hh} L${f(x+w*.4)},${f(y-hh*.62)} L${f(x+w*.15)},${f(y-hh*.5)} L${x},${f(y-hh*.6)} L${f(x-w*.2)},${f(y-hh*.52)}Z" fill="#dfe4f2" stroke-width="1.4"/>`;
 [[300,440,300,250],[950,440,320,290],[1650,440,360,320],[2300,440,320,260]].forEach(([x,y,w,hh])=>s+=`<g opacity=".6">${peak(x,y,w,hh,'#5a5e9a')}</g>`);
 [[620,460,260,170],[1250,460,280,200],[1900,460,280,190],[2500,460,260,170],[60,460,260,160]].forEach(([x,y,w,hh])=>s+=peak(x,y,w,hh,'#454a80'));
 s+=`<path d="M${GX},470 Q500,450 900,466 Q1300,446 1700,462 Q2100,448 ${GX+GW},464 V${S.y1+500} H${GX}Z" fill="${SN}"/>`;
 /* 山頂稀疏的低矮雪松（遠景一排） */
 const tree=(x,y,k)=>`<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><path d="M0,-60 L12,-38 L6,-38 L18,-18 L9,-18 L20,-4 L-20,-4 L-9,-18 L-18,-18 L-6,-38 L-12,-38Z" fill="#26403c"/><path d="M0,-60 L6,-49 L2,-47 L-3,-45 L-6,-49Z M-6,-38 L-1,-34 L6,-38Z" fill="${SN}" stroke-width="1.2"/></g>`;
 const rows=[];for(let row=0;row<2;row++)for(let x=GX+20;x<GX+GW;x+=sr(70,140))rows.push([x+sr(-10,10),490+row*22+sr(-6,6),.55+row*.12]);
 rows.sort((a,b)=>a[1]-b[1]).forEach(([x,y,k])=>s+=tree(x,y,k));
 /* 雪地的淡影、暖光（小屋、營地、天文台） */
 for(let i=0;i<90;i++){const x=sr(GX,GX+GW),y=sr(560,S.y1+300);if(inCrev(x,y,60))continue;s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(sr(40,130))}" ry="${f(sr(10,26))}" fill="${pk([SN2,'#c8cfe2','#c4cbe0'])}" ${NS_} opacity=".85"/>`}
 [[780,1180,220,140],[1820,1140,300,190],[1350,900,280,120]].forEach(([x,y,a,b])=>s+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#ffd8a8" opacity=".18" ${NS_}/>`);
 /* 步道（踩實的雪路，不畫框線） */
 PATHS.forEach((pts,k)=>{const dd='M'+chaikin(pts,3).map(p=>p.map(f).join(',')).join(' L');s+=`<path d="${dd}" fill="none" stroke="${SN2}" stroke-width="${k===0?62:50}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><path d="${dd}" fill="none" stroke="#e2e6f0" stroke-width="${k===0?32:24}" stroke-linecap="round" stroke-linejoin="round"/>`});
 /* 觀星平台（木頭甲板）：天文台圓頂前面 */
 s+=`<path d="M1120,880 H1580 L1600,990 H1100Z" fill="${WOOD2}"/>`;for(let x=1130;x<1600;x+=24)s+=`<path d="M${x},882 L${f(x-6)},988" stroke="#9a6a42" stroke-width="1.2" opacity=".7"/>`;
 s+=`<path d="M1100,990 H1600 V1000 H1100Z" fill="${WOOD}"/>`;
 /* 冰河裂縫：深藍冰縫、淺藍冰壁、白色雪簷 */
 {let top='',bot='';const xs=[];for(let x=CV0;x<=X1+120;x+=20)xs.push(x);
  xs.forEach((x,i)=>{const y=crevY(x),w=crevW(x),j=(i%2?3:-3);top+=(i?' L':'M')+f(x)+','+f(y-w+j);});
  [...xs].reverse().forEach(x=>{const y=crevY(x),w=crevW(x);bot+=' L'+f(x)+','+f(y+w)});
  s+=`<path d="${top}${bot}Z" fill="#26386a"/>`;
  let wall='';xs.forEach((x,i)=>{const y=crevY(x),w=crevW(x);wall+=(i?' L':'M')+f(x)+','+f(y+w*.15)});[...xs].reverse().forEach(x=>{const y=crevY(x),w=crevW(x);wall+=' L'+f(x)+','+f(y+w)});
  s+=`<path d="${wall}Z" fill="#6a9ac8" ${NS_} opacity=".9"/>`;
  for(let x=CV0+40;x<X1+100;x+=34){const y=crevY(x)+crevW(x)*.5;s+=`<path d="M${x},${f(y-4)} l4,10" stroke="#a8d0ee" stroke-width="2" opacity=".8"/>`}
  s+=`<path d="${top}" fill="none" stroke="#fbfcff" stroke-width="7" stroke-linecap="round"/><path d="${top}" fill="none"/>`;
  let bl='';xs.forEach((x,i)=>bl+=(i?' L':'M')+f(x)+','+f(crevY(x)+crevW(x)));s+=`<path d="${bl}" fill="none" stroke="#fbfcff" stroke-width="5"/><path d="${bl}" fill="none" stroke-width="1.6"/>`}
 /* 兩座繩索木橋（橫跨冰縫，南北向） */
 BR.forEach(x=>{const y0=crevY(x)-46,y1=crevY(x)+46;s+=`<rect x="${x-22}" y="${y0}" width="44" height="${y1-y0}" fill="${WOOD2}"/>`;for(let y=y0+8;y<y1;y+=10)s+=`<path d="M${x-22},${y} H${x+22}" stroke="#9a6a42" stroke-width="1.4"/>`;
  [[x-24,y0],[x+24,y0],[x-24,y1],[x+24,y1]].forEach(([a,b])=>s+=`<path d="M${a},${b+4} V${b-26}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M${a},${b+4} V${b-26}" stroke="${LOG}" stroke-width="3.6" stroke-linecap="round"/>`);
  [-24,24].forEach(dx=>s+=`<path d="M${x+dx},${y0-24} Q${x+dx+(dx>0?4:-4)},${(y0+y1)/2-10} ${x+dx},${y1-24}" fill="none" stroke="#c9a56a" stroke-width="2.4"/>`)});
 /* 步道路燈（主步道兩側，固定位置） */
 {const pts=chaikin(PATHS[0],3);for(let i=1;i<pts.length-1;i+=4){const [x,y]=pts[i],[x2,y2]=pts[i+1],dx=x2-x,dy=y2-y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,sg=(i/4)%2?1:-1,px=x+nx*44*sg,py=y+ny*44*sg;
  if(!inCrev(px,py,30)&&py>1000)s+=lampP(px,py)}}
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round">${s}</g>`}

/* ================= 6. 佈景美術 ================= */
function pine23(k=1){const col=pk(['#26403c','#2c4a44','#22403a']);let s=`<g transform="scale(${f(k)})">`+sh(22,.18)+`<rect x="-3" y="-10" width="6" height="11" fill="#4a3428"/>`;
 [[22,-8,24],[18,-26,24],[14,-44,22],[10,-60,18]].forEach(([w,y,hh])=>{s+=`<path d="M${-w},${y} L0,${y-hh} L${w},${y}Z" fill="${col}"/><path d="M${f(-w*.75)},${f(y-hh*.3)} Q${f(-w*.3)},${f(y-hh*.16)} 0,${f(y-hh*.34)} Q${f(w*.3)},${f(y-hh*.16)} ${f(w*.75)},${f(y-hh*.3)} L0,${y-hh}Z" fill="${SN}" stroke-width="1.4"/>`});
 return s+`</g>`}
function rock23(k=1){return `<g transform="scale(${f(k)})">`+sh(30,.16)+`<path d="M-30,0 L-26,-18 L-12,-30 L6,-34 L22,-24 L30,-8 L28,0Z" fill="#8a90a8"/><path d="M6,-34 L22,-24 L30,-8 L28,0 H10 L14,-18Z" fill="#6e7490" ${NS_}/><path d="M-12,-30 L-4,-16 L14,-18 M-4,-16 L-10,0" fill="none" stroke-width="1.2" opacity=".5"/><path d="M-27,-16 L-12,-30 L6,-34 L18,-27 Q4,-26 -6,-22 Q-18,-18 -27,-12Z" fill="${SN}" stroke-width="1.4"/></g>`}
const cairn23=()=>sh(18)+[[0,0,16,8],[1,-8,13,7],[-1,-15,11,6],[1,-21,8,5]].map(([x,y,w,hh])=>`<ellipse cx="${x}" cy="${y-hh/2}" rx="${w}" ry="${hh}" fill="${pk(['#7a7f9a','#6a7090','#8a8fa8'])}"/>`).join('')+`<path d="M2,-28 V-46" stroke="#5a4030" stroke-width="2"/><path d="M2,-46 L16,-42 L2,-38Z" fill="#c4473c" stroke-width="1.2"/>`;
/* 天文台圓頂（彩蛋：點了開縫、望遠鏡伸出、流星劃過） */
function dome23(){let s=sh(150,.18);
 s+=`<rect x="-120" y="-120" width="240" height="120" fill="#e8ebf4"/><path d="M-120,-96 H120 M-120,-60 H120" stroke="#c8cede" stroke-width="1.4"/><rect x="-124" y="-8" width="248" height="10" fill="#b8c0d6"/>`;
 [[-80,-86],[80,-86]].forEach(([x,y])=>s+=glow(x,y+8,22,.4)+`<rect x="${x-12}" y="${y-8}" width="24" height="26" rx="3" fill="#ffd88a"/><path d="M${x},${y-8} V${y+18} M${x-12},${y+5} H${x+12}" stroke-width="1.4"/>`);
 s+=glow(0,-36,34,.4)+`<path d="M-22,0 V-54 Q0,-70 22,-54 V0Z" fill="#7a5235"/><path d="M-16,0 V-50 Q0,-62 16,-50 V0Z" fill="#ffcf7a" opacity=".9"/><path d="M0,-60 V0" stroke-width="1.4"/>`;
 /* 圓頂本體 */
 s+=`<path d="M-130,-120 Q-130,-270 0,-272 Q130,-270 130,-120Z" fill="#c8ccd8"/><path d="M40,-266 Q130,-250 130,-120 H80 Q92,-210 40,-266Z" fill="#a8aec4" ${NS_}/><path d="M-100,-150 Q-96,-230 -40,-258" fill="none" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`;
 s+=`<path d="M-90,-200 Q0,-214 90,-200 M-120,-160 Q0,-172 120,-160" fill="none" stroke="#9aa0b8" stroke-width="1.4"/>`;
 /* 觀測縫（彩蛋時往右滑開）＋伸出來的望遠鏡＋流星 */
 s+=`<g class="tb23"><path d="M-6,-150 L40,-300" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><path d="M-6,-150 L40,-300" stroke="#3f4a7a" stroke-width="22" stroke-linecap="round"/><path d="M30,-268 L44,-312" stroke="#d8dce8" stroke-width="18"/></g>`;
 s+=`<path d="M-14,-122 V-262 Q0,-272 14,-262 V-122Z" fill="#2a3466"/>`;
 s+=`<g class="sl23"><path d="M-14,-122 V-262 Q0,-272 14,-262 V-122Z" fill="#b0b6ca"/><path d="M-14,-122 V-262 Q0,-272 14,-262 V-122" fill="none"/><path d="M0,-262 V-122" stroke="#9aa0b8" stroke-width="1.2"/></g>`;
 s+=`<g class="mt23"><path d="M150,-420 L210,-450" stroke="#fffbe0" stroke-width="3" stroke-linecap="round"/><path d="M150,-420 L240,-466" stroke="#fffbe0" stroke-width="1.4" opacity=".5"/><circle cx="150" cy="-420" r="4" fill="#fffbe0" ${NS_}/></g>`;
 /* 小天線 */
 s+=`<path d="M100,-200 V-246 M92,-236 H108" stroke="${OL}" stroke-width="2"/><circle cx="100" cy="-248" r="3" fill="#c4473c"/>`;
 return s}
/* 投幣雙筒觀景鏡（排隊看極光；不是天文望遠鏡的樣子） */
const viewer=`<path d="M0,0 V-34" stroke="${OL}" stroke-width="6"/><path d="M0,0 V-34" stroke="#3f6a8a" stroke-width="4"/><rect x="-8" y="-4" width="16" height="5" rx="1.5" fill="#3f6a8a"/>`+
 `<rect x="-14" y="-52" width="28" height="18" rx="6" fill="#3f6a8a"/><circle cx="-7" cy="-43" r="5" fill="#2a3a4a"/><circle cx="7" cy="-43" r="5" fill="#2a3a4a"/><rect x="-4" y="-36" width="8" height="4" fill="#e0b44a" stroke-width="1"/>`;
function queueG23(){let s=sh(70)+T(0,0,1,viewer);
 s+=P(-10,0,1,'side','reach',TR('#8a2f3a','#f0e0c0',HPW),{mood:2,s:.82},'hop');
 s+=P(-40,0,1,'side','stand',TR('#2f3f6a','#c4473c',HPG),{mood:1},'nod')+P(-66,0,1,'fq','stand',HK('#f0c040',HFB),{mood:1},'nod');
 return s}
/* 躺椅看極光（兩個人坐在低躺椅上，一個指著天空） */
function chairG23(){let s=sh(56);const chair=x=>`<path d="M${x-16},0 L${x+10},-12 M${x-4},0 L${x+16},-14" stroke="#5a4030" stroke-width="2.4"/><path d="M${x-22},-8 L${x+8},-10 L${x+18},-30" fill="none" stroke="${OL}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x-22},-8 L${x+8},-10 L${x+18},-30" fill="none" stroke="#3f7a6a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
 const point=`<path d="M4,-16 L14,-36" stroke="${OL}" stroke-width="4.6" stroke-linecap="round"/><path d="M4,-16 L14,-36" stroke="#8a2f3a" stroke-width="3" stroke-linecap="round"/>`;
 s+=chair(-26)+chair(26);
 s+=T(-28,-8,1,act(0,0,-1,{view:'side',pose:'sit',legs:'sit',...TR('#8a2f3a','#f0e0c0',HPW)('side'),mood:2,extra:scarf('#f0e0c0')('side')+point}));
 s+=T(24,-8,1,act(0,0,-1,{view:'side',pose:'sit',legs:'sit',...TR('#b8905a','#c4473c',HPG)('side'),mood:1}));
 return s}
/* 營火（漸層三層火焰：外紅、中橘、內黃）＋圍著取暖的人 */
function fire23(){let s=sh(54)+`<g>${[[-14,0],[14,0],[0,4],[-8,6],[8,6]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#7a7f9a"/>`).join('')}</g>`;
 s+=`<path d="M-12,-2 L12,-8 M-12,-8 L12,-2" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-12,-2 L12,-8 M-12,-8 L12,-2" stroke="#7a5235" stroke-width="4" stroke-linecap="round"/>`;
 s+=glow(0,-24,50,.42,'#ffb070');
 s+=`<g class="an a-fire" style="--d:.8s"><path d="M-14,-6 Q-18,-24 -6,-36 Q-6,-26 0,-26 Q-2,-42 8,-50 Q8,-34 14,-28 Q18,-18 14,-6Z" fill="#c4473c"/><path d="M-9,-6 Q-12,-20 -3,-28 Q-2,-20 2,-20 Q2,-32 8,-38 Q9,-26 11,-18 Q12,-10 9,-6Z" fill="#f2803a" ${NS_}/><path d="M-4,-6 Q-5,-14 0,-20 Q4,-14 4,-6Z" fill="#ffd060" ${NS_}/></g>`;
 s+=P(-40,4,1,'side','reach',HK('#e07a2f',HFR),{mood:1},'nod')+P(40,4,-1,'fq','reach',TR('#2f3f6a','#e0b44a',HPW),{mood:2},'nod')+P(0,-30,1,'bq','reach',HK('#3f7ac0',HFG));
 return s}
/* 圓頂帳篷（裡面亮燈；有的有人影） */
function tent23(k=ri(0,2)){const col=['#e07a2f','#f0c040','#4f8a6a'][k],c2=['#b85a22','#c89a2a','#3a6a52'][k];let s=sh(56,.16);
 s+=`<path d="M-56,0 Q-50,-74 0,-76 Q50,-74 56,0Z" fill="${col}"/><path d="M10,-75 Q50,-70 56,0 H30 Q34,-50 10,-75Z" fill="${c2}" ${NS_}/><path d="M-56,0 Q-50,-74 0,-76 Q50,-74 56,0" fill="none"/>`;
 s+=`<path d="M-38,-56 Q0,-80 38,-56 M-50,-30 Q0,-60 50,-30" fill="none" stroke="#3d3833" stroke-width="1.4" opacity=".5"/>`;
 s+=glow(-6,-24,30,.45)+`<path d="M-22,0 Q-20,-40 -6,-46 Q8,-40 10,0Z" fill="#ffe1a0"/>`;
 if(k!==1)s+=`<g opacity=".35"><circle cx="-6" cy="-30" r="7" fill="#3d3833" ${NS_}/><path d="M-14,0 Q-14,-20 -6,-22 Q2,-20 2,0Z" fill="#3d3833" ${NS_}/></g>`;
 s+=`<path d="M-56,0 L-66,6 M56,0 L66,6" stroke="#9a9aa6" stroke-width="1.4"/>`;
 return s}
/* 拍極光的人：蹲著舉相機（相機拿在手上，沒有三腳架）＋旁邊的朋友 */
const photoG23=()=>sh(46)+P(-14,0,1,'side','crouch',HK('#3f7ac0',HFB),{mood:0,extra:puffer('side')+`<rect x="10" y="-32" width="10" height="8" rx="1.6" fill="#3d3833"/><circle cx="18" cy="-28" r="2.2" fill="#7ac0e0" stroke-width=".8"/>`})+P(20,0,-1,'fq','reach',TR('#3f5a4a','#e0b44a',HPG),{mood:2},'nod');
/* 登山小屋：石頭底座＋原木牆＋厚雪屋頂＋煙囪＋暖窗＋晾手套的繩子 */
function hut23(){let s=sh(110,.18);
 s+=`<rect x="-96" y="-30" width="192" height="30" fill="#7a7f9a"/>`+[[-80,-20],[-46,-14],[-10,-22],[26,-12],[62,-20],[-62,-6],[44,-6]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="7" fill="#8a8fa8" stroke-width="1.2"/>`).join('');
 s+=`<rect x="-92" y="-110" width="184" height="80" fill="${LOG2}"/>`;for(let y=-100;y<-30;y+=12)s+=`<path d="M-92,${y} H92" stroke="${LOG}" stroke-width="1.6"/>`;
 [[-56,-80],[56,-80]].forEach(([x,y])=>s+=glow(x,y,26,.45)+`<rect x="${x-16}" y="${y-14}" width="32" height="28" rx="2" fill="#ffcf7a"/><path d="M${x},${y-14} V${y+14} M${x-16},${y} H${x+16}" stroke-width="1.4"/>`);
 s+=`<rect x="-16" y="-84" width="32" height="54" rx="3" fill="#6a4228"/><circle cx="9" cy="-56" r="2" fill="#e0b44a"/>`;
 s+=`<path d="M-118,-104 L0,-178 L118,-104Z" fill="#5a3a28"/><path d="M-122,-104 L0,-182 L122,-104 L110,-96 L0,-166 L-110,-96Z" fill="${SN}"/><path d="M-112,-100 Q-60,-120 0,-170 Q60,-120 112,-100" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`;
 s+=`<rect x="50" y="-178" width="20" height="40" fill="#7a7f9a"/><path d="M48,-178 H72" stroke-width="3"/><g fill="#dfe4f0" opacity=".7" ${NS_}><circle cx="62" cy="-192" r="8"><animate attributeName="cy" values="-192;-232" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="3s" repeatCount="indefinite"/></circle><circle cx="56" cy="-206" r="10"><animate attributeName="cy" values="-206;-250" dur="3.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="3.6s" repeatCount="indefinite"/></circle></g>`;
 /* 晾衣繩：手套、毛襪（不是要找的東西） */
 s+=`<path d="M96,-60 L140,-56" stroke="#5a4030" stroke-width="1.4"/><path d="M140,-60 V0" stroke="${LOG}" stroke-width="3.4"/>`+[[104,'#c4473c'],[116,'#3f6aa0'],[128,'#4f7a52']].map(([x,col])=>`<path d="M${x-4},-58 V-48 Q${x-4},-42 ${x+2},-42 Q${x+6},-44 ${x+4},-48 V-58Z" fill="${col}" stroke-width="1.2"/>`).join('');
 s+=`<path d="M-120,-16 h20 v16 h-20Z" fill="#9a6a42"/><path d="M-120,-8 h20" stroke-width="1"/>`;
 return s}
/* 氣象站：白色百葉箱（高腳）＋太陽能板＋橘色風向袋＋細天線（不放杯型風速計、不放風向雞） */
function station23(){let s=sh(46);
 s+=`<path d="M-30,0 V-40 M-10,0 V-40" stroke="${OL}" stroke-width="3"/><rect x="-38" y="-72" width="36" height="32" fill="#f4f4f6"/><path d="M-36,-66 H-4 M-36,-60 H-4 M-36,-54 H-4 M-36,-48 H-4" stroke="#b8c0d6" stroke-width="1.2"/><path d="M-42,-72 H2 L-6,-80 H-34Z" fill="#e8ebf4"/>`;
 s+=`<path d="M20,0 V-120" stroke="${OL}" stroke-width="4"/><path d="M20,0 V-120" stroke="#c8ccd4" stroke-width="2"/>`;
 s+=`<g class="an a-sway"><path d="M20,-118 L48,-114 L46,-104 L20,-108Z" fill="#e07a2f"/><path d="M30,-117 L30,-106 M39,-115 L38,-105" stroke="#f4f4f6" stroke-width="2.4"/></g>`;
 s+=`<path d="M20,-60 L4,-74 L36,-84Z" fill="#2f3f6a"/><path d="M12,-70 L28,-76" stroke="#7a9ad8" stroke-width="1"/>`;
 s+=`<path d="M20,-120 V-140" stroke="${OL}" stroke-width="1.6"/><circle cx="20" cy="-142" r="2.6" fill="#c4473c"/>`;
 return s}
/* 研究員追被風吹走的帽子 */
const hatChase23=()=>sh(40)+P(-10,0,1,'side','walk',HK('#8a8f9a',-1),{mood:2,legs:'run',hair:'#5a4a3a',hs:1})+`<g class="an a-float" style="--d:1.6s"><g transform="translate(30,-62) rotate(28)">${HATS[HMN]('side')}</g></g>`;
/* 綁繩過橋的登山隊（最後一個腿軟蹲下） */
function ropeTeam23(){let s='';const rp=`<path d="M0,-58 Q4,-40 2,-24 Q0,-10 -4,22 Q-2,40 2,64" fill="none" stroke="#a8562a" stroke-width="1.8"/>`;
 s+=T(0,0,1,rp);
 s+=P(0,-64,1,'back','walk',HK('#c4473c',HFG),{},'step')+P(-2,-24,1,'bq','walk',HK('#f0c040',HFB),{},'step')+P(-4,24,1,'fq','crouch',HK('#3f7ac0',HFR),{mood:0});
 s+=`<path d="M-14,-6 q-3,-5 0,-9 M14,-8 q3,-5 0,-9" fill="none" stroke="#a8d0ee" stroke-width="1.6"/>`;
 return s}
/* 登山步道口的木頭拱門（不寫字：山＋月亮的圖示木牌） */
function gate23(){let s=sh(80,.14);
 [-60,60].forEach(x=>s+=`<path d="M${x},2 V-120" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M${x},2 V-120" stroke="${LOG2}" stroke-width="9" stroke-linecap="round"/>`);
 s+=`<path d="M-76,-120 Q0,-148 76,-120" fill="none" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M-76,-120 Q0,-148 76,-120" fill="none" stroke="${LOG}" stroke-width="11" stroke-linecap="round"/><path d="M-80,-124 Q0,-154 80,-124" fill="none" stroke="${SN}" stroke-width="5" stroke-linecap="round"/>`;
 s+=`<rect x="-26" y="-130" width="52" height="34" rx="4" fill="#2f3f6a"/><path d="M-20,-102 L-6,-120 L2,-110 L10,-118 L20,-102Z" fill="#dfe4f2" stroke-width="1.2"/><path d="M12,-126 A5,5 0 1 0 17,-117 A4,4 0 1 1 12,-126Z" fill="#f0d060" ${NS_}/>`;
 [-60,60].forEach(x=>s+=glow(x,-90,20,.4)+`<rect x="${x-6}" y="-100" width="12" height="14" rx="2" fill="#ffd88a" stroke-width="1.4"/>`);
 return s}
/* 剛帶隊上來的天文社大姊＋喘氣的登山客 */
const arriveG23=()=>sh(56)+P(-24,0,1,'fq','stand',HK('#5a4a9a',HLP),{hair:'#3d2a20',hs:3,mood:1,skin:'#f0c8a0',extra:puffer('fq')+lanternX('fq')},'nod')+P(22,0,-1,'side','crouch',TR('#b8905a','#c4473c',HPW),{mood:0});
/* 坐在大石頭上休息的登山客 */
const restG23=()=>sh(40)+`<path d="M-24,0 Q-26,-18 -6,-20 Q14,-22 22,-10 Q24,0 22,0Z" fill="#6a7090"/>`+P(-2,-14,1,'side','sit',HK('#e07a2f',HLO),{legs:'sit',mood:1})+P(30,0,-1,'fq','stand',HK('#4f7a52',HFR),{mood:2},'nod');
/* 抬頭看極光的人（背面，舉手指天空） */
const watchG23=()=>sh(60)+P(-30,0,1,'back','up',TR('#2f3f6a','#c4473c',HPW),{},'cheer')+P(0,4,1,'bq','stand',HK('#e07a2f',HFB))+P(30,0,-1,'back','up',TR('#b8905a','#f0e0c0',HPG),{},'hop');
const foxP23=()=>`<g>${fox23()}</g>`;

Object.assign(KIND,{
 pine23:{w:44,h:90,fn:()=>pine23(sr(.8,1.15))},rock23:{w:64,h:40,fn:()=>rock23(sr(.8,1.2))},cairn23:{w:34,h:50,fn:cairn23},
 dome23:{w:270,h:300,fn:dome23},queueG23:{w:100,h:70,fn:queueG23},chairG23:{w:110,h:60,fn:chairG23},fire23:{w:120,h:70,fn:fire23},tent23:{w:120,h:80,fn:()=>tent23()},
 photoG23:{w:70,h:66,fn:photoG23},hut23:{w:250,h:190,fn:hut23},station23:{w:100,h:150,fn:station23},hatChase23:{w:80,h:70,fn:hatChase23},ropeTeam23:{w:50,h:140,fn:ropeTeam23},
 gate23:{w:170,h:160,fn:gate23},arriveG23:{w:90,h:70,fn:arriveG23},restG23:{w:80,h:66,fn:restG23},watchG23:{w:100,h:70,fn:watchG23},fox23:{w:46,h:32,fn:foxP23},
 camera23:{w:30,h:40,fn:()=>T(0,-16,.85,DECOY.camera23)},coaster23:{w:32,h:32,fn:()=>T(0,-14,.85,DECOY.coaster23)},hammer23:{w:30,h:40,fn:()=>T(0,-16,.85,DECOY.hammer23)},
 donut23:{w:32,h:26,fn:()=>T(0,-12,.85,DECOY.donut23)},goose23:{w:24,h:38,fn:()=>T(0,-16,.85,DECOY.goose23)},torch23:{w:20,h:40,fn:()=>T(0,-16,.85,DECOY.torch23)},
 vane23:{w:30,h:40,fn:()=>T(0,-16,.85,DECOY.vane23)},cookie23:{w:30,h:30,fn:()=>T(0,-13,.85,DECOY.cookie23)},crampD23:{w:36,h:24,fn:()=>T(0,-10,.85,DECOY.crampD23)},
 can23:{w:26,h:34,fn:()=>T(0,-14,.85,DECOY.can23)},bisc23:{w:26,h:24,fn:()=>T(0,-11,.85,BISC)},jarc23:{w:26,h:32,fn:()=>T(0,-14,.85,JARC)},
 walker23:{w:30,h:62,fn:()=>{const v=pickView(),p=walkPose(v);return act(0,0,r()<.5?1:-1,{view:v,pose:p},'step')}}});
if(!KIND.snowMound)KIND.snowMound={w:36,h:14,fn:()=>`<path d="M-18,0 Q-14,-12 0,-12 Q14,-12 18,0Z" fill="${SNOW}"/>`};
H.ANIMX[N]={fox23:['bob','wig']};
['dome23','hut23','station23','gate23','tent23','fire23','tower23','domes23','arch23','class23'].forEach(k=>H.HEAVYX[N]?H.HEAVYX[N].add(k):(H.HEAVYX[N]=new Set([k])));
['pine23','rock23','tent23','hut23','cairn23','snowMound','fire23','foxMound23','peekG23'].forEach(k=>OCCK.add(k));
H.L23={sh,glow,P,HK,TR,puffer,scarf,lanternX,fox23,pine23,rock23,cairn23,HFB,HFR,HFG,HPW,HPG,HLP,HPR,HMN,HLO,LOG,LOG2,WOOD,WOOD2,SN,SN2,SND,NS_,isBk};

/* ================= 6b. 加寬區（2026-12-01l，使用者選：西＝氣象氣球 A、瞭望塔 A、星空教室 A＋小組全部；東＝玻璃圓頂 A、小狐狸 C、冰磚拱門 C＋小組全部） ================= */
const X23=(()=>{
const f1=v=>Math.round(v*10)/10;
const bal=(x,y,k=1,tilt=0)=>`<g transform="translate(${x},${y}) rotate(${tilt}) scale(${k})"><ellipse cx="0" cy="-44" rx="36" ry="42" fill="#f6f6f8"/><path d="M-18,-74 Q-26,-56 -22,-36" fill="none" stroke="#fff" stroke-width="5" opacity=".9" ${NS_}/><path d="M14,-84 Q34,-60 26,-24" fill="none" stroke="#d8dce8" stroke-width="6" opacity=".8" ${NS_}/><path d="M-5,-3 L0,4 L5,-3Z" fill="#e8e8ee" stroke-width="1.2"/></g>`;
const box=(x,y)=>`<rect x="${x-7}" y="${y}" width="14" height="11" rx="2" fill="#e07a2f"/><path d="M${x-7},${y+4} h14" stroke-width="1"/>`;
const line=(x1,y1,x2,y2,c='#7a7f9a',w=1.4)=>`<path d="M${x1},${y1} Q${f1((x1+x2)/2+4)},${f1((y1+y2)/2)} ${x2},${y2}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const R1=HK('#e07a2f',HLO),R2=HK('#3f6aa0',HFB),R3=TR('#2f3f6a','#c4473c',HPW),R4=HK('#4f7a52',HFR),R5=TR('#8a2f3a','#f0e0c0',HPG),K1=TR('#c4473c','#f0e0c0',HPR),K2=HK('#f0c040',HFG),K3=HK('#3f7ac0',HFR);
/* ---------- 西 1 施放氣象氣球 ---------- */
const wb=[
 ()=>sh(70)+line(-3,-25,0,-120)+line(31,-25,0,-120)+bal(0,-118,1)+P(-24,0,1,'side','up',R1,{mood:1},'nod')+P(52,0,-1,'side','up',R2,{mood:2},'nod'),
 ()=>sh(60)+line(0,-176,0,-130,'#7a7f9a',1.2)+box(0,-130)+bal(0,-176,.8)+P(-30,0,1,'back','up',R1,{},'cheer')+P(10,4,1,'bq','stand',R2)+P(46,0,-1,'fq','reach',R3,{mood:2,extra:`<rect x="-12" y="-24" width="10" height="13" rx="1" fill="#f4eee2" stroke-width="1.1"/>`},'nod'),
 ()=>{let s=sh(80)+`<rect x="-70" y="-14" width="140" height="14" fill="${WOOD}"/><path d="M-70,-7 h140" stroke="${LOG}" stroke-width="1.2"/><path d="M-62,0 v6 M62,0 v6" stroke-width="3"/>`;
  s+=`<rect x="44" y="-64" width="16" height="50" rx="7" fill="#4f8a6a"/><rect x="47" y="-70" width="10" height="7" fill="#9aa0b8"/><path d="M52,-68 Q30,-90 6,-74" fill="none" stroke="${OL}" stroke-width="3"/><path d="M52,-68 Q30,-90 6,-74" fill="none" stroke="#3d3833" stroke-width="1.6"/>`;
  s+=`<g transform="translate(0,-14)"><ellipse cx="0" cy="-34" rx="34" ry="30" fill="#f6f6f8"/><path d="M-18,-50 Q-24,-36 -20,-22" fill="none" stroke="#fff" stroke-width="4" ${NS_}/></g>`;
  return s+P(-50,-14,1,'side','crouch',R3,{mood:1},'nod')+P(-90,0,1,'fq','stand',R4,{mood:2},'nod')},
 ()=>{let s=sh(70)+`<g stroke="#a8b8d8" stroke-width="2" fill="none" stroke-linecap="round"><path d="M-110,-150 h40 M-120,-120 h30 M-104,-90 h46"/></g>`;
  s+=line(-14,-17,62,-110)+line(18,-17,62,-110)+bal(66,-108,.95,22);
  return s+P(-32,0,1,'side','reach',R1,{mood:0,legs:'run'},'step')+P(0,0,1,'side','reach',R2,{mood:0,legs:'run'},'step')}];
const wbN=['白氣球兩人扶繩','剛放飛＋吊小盒','木台上灌氣','被風吹歪拉不住'];
/* ---------- 西 2 木頭瞭望塔 ---------- */
const post=(x1,y1,x2,y2,w=7)=>`<path d="M${x1},${y1} L${x2},${y2}" stroke="${OL}" stroke-width="${w+3}" stroke-linecap="round"/><path d="M${x1},${y1} L${x2},${y2}" stroke="${LOG2}" stroke-width="${w}" stroke-linecap="round"/>`;
const rail=(x0,x1,y)=>`<path d="M${x0},${y} h${x1-x0}" stroke="${OL}" stroke-width="5"/><path d="M${x0},${y} h${x1-x0}" stroke="${WOOD2}" stroke-width="3"/>`+Array.from({length:Math.round((x1-x0)/14)+1},(_,i)=>`<path d="M${x0+i*(x1-x0)/Math.round((x1-x0)/14)},${y} v18" stroke="${LOG}" stroke-width="2.2"/>`).join('');
const deck=(x0,x1,y)=>`<rect x="${x0}" y="${y}" width="${x1-x0}" height="10" fill="${WOOD}"/><path d="M${x0-4},${y} h${x1-x0+8}" stroke="${SN}" stroke-width="5" stroke-linecap="round"/>`;
const ladder=(x,y0,y1)=>{let s=`<path d="M${x-7},${y0} V${y1} M${x+7},${y0} V${y1}" stroke="${OL}" stroke-width="4"/><path d="M${x-7},${y0} V${y1} M${x+7},${y0} V${y1}" stroke="${WOOD2}" stroke-width="2.4"/>`;for(let y=y0-10;y>y1;y-=12)s+=`<path d="M${x-7},${y} h14" stroke="${LOG}" stroke-width="2.2"/>`;return s};
const onTop=(y,a)=>T(0,y,1,a);
const wt=[
 ()=>{let s=sh(70)+post(-44,0,-30,-150)+post(44,0,30,-150)+post(-40,-50,36,-110,4)+post(40,-50,-36,-110,4)+ladder(-4,0,-150);
  s+=onTop(-150,P(-12,0,1,'back','up',R5,{},'cheer')+P(16,0,-1,'bq','stand',R2))+deck(-46,46,-150)+rail(-46,46,-168).replace(/v18/g,'v18');
  s+=`<path d="M-54,-206 L0,-236 L54,-206Z" fill="#6a3a28"/><path d="M-58,-206 L0,-240 L58,-206 L50,-200 L0,-228 L-50,-200Z" fill="${SN}"/>`+post(-42,-150,-42,-204,4)+post(42,-150,42,-204,4);
  return s+P(-4,-46,1,'back','up2',R1,{},'step')},
 ()=>{let s=sh(60)+`<rect x="-30" y="-170" width="60" height="170" fill="${LOG2}"/>`;for(let y=-160;y<0;y+=14)s+=`<path d="M-30,${y} h60" stroke="${LOG}" stroke-width="1.4"/>`;
  s+=`<g fill="none" stroke="${OL}" stroke-width="5"><path d="M-36,-10 L36,-50 M-36,-60 L36,-100 M-36,-110 L36,-150"/></g><g fill="none" stroke="${WOOD2}" stroke-width="3"><path d="M-36,-10 L36,-50 M-36,-60 L36,-100 M-36,-110 L36,-150"/></g>`;
  s+=onTop(-170,P(0,0,1,'fq','up',R4,{mood:2},'cheer'))+deck(-42,42,-170)+rail(-42,42,-188);
  return s+P(16,-82,1,'side','walk',R3,{},'step')},
 ()=>{let s=sh(80)+post(-60,0,-60,-60)+post(60,0,60,-60)+post(-30,-60,-30,-120)+post(30,-60,30,-120);
  s+=onTop(-60,P(-44,0,1,'side','stand',R1,{mood:1},'nod'))+deck(-66,66,-60)+rail(-66,-34,-78);
  s+=onTop(-120,P(4,0,1,'back','up',R5,{},'cheer'))+deck(-36,36,-120)+rail(-36,36,-138)+ladder(44,0,-60);
  s+=post(30,-138,30,-190,3)+`<g class="an a-sway"><path d="M30,-190 L56,-182 L30,-174Z" fill="#c4473c"/></g>`;
  return s},
 ()=>{let s=sh(70)+post(-60,0,0,-180)+post(60,0,0,-180)+post(-40,-60,40,-60,4)+ladder(0,0,-130);
  s+=onTop(-130,P(-14,0,1,'fq','up',R2,{mood:2},'cheer')+P(16,0,-1,'bq','stand',R5))+deck(-36,36,-130)+rail(-36,36,-148);
  s+=`<path d="M-8,-184 Q0,-196 8,-184" fill="none" stroke="${SN}" stroke-width="6" stroke-linecap="round"/>`;
  return s+P(10,-30,1,'back','up2',R1,{},'step')}];
const wtN=['四腳高塔＋小屋頂','圓木塔＋外梯','兩層平台＋旗子','A 字木架塔'];
/* ---------- 西 3 雪地星空教室 ---------- */
const mat=(x,y,c)=>`<rect x="${x-18}" y="${y-5}" width="36" height="10" rx="4" fill="${c}"/>`;
const sitK=(x,y,dir,view,wear,o={})=>mat(x,y+2,o.mc||'#7ab0d0')+T(x,y-4,1,act(0,0,dir,{view,pose:o.pose||'sit',legs:'sit',...wear(view),s:.8,mood:o.mood??1},o.an||'nod'));
const stick=(dir)=>`<path d="M${21*dir},-25 L${44*dir},-74" stroke="${OL}" stroke-width="3.4" stroke-linecap="round"/><path d="M${21*dir},-25 L${44*dir},-74" stroke="#e0b44a" stroke-width="2" stroke-linecap="round"/><circle cx="${44*dir}" cy="-74" r="3" fill="#fff3b0" stroke-width="1"/>`;
const stars=(x,y)=>`<g fill="#fff3b0" stroke="#e0b44a" stroke-width="1">${[[0,0],[16,-10],[30,-4],[40,-18]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="3"/>`).join('')}</g><path d="M${x},${y} L${x+16},${y-10} L${x+30},${y-4} L${x+40},${y-18}" fill="none" stroke="#e0b44a" stroke-width="1" stroke-dasharray="3 2"/>`;
const wc=[
 ()=>sh(90)+P(70,0,-1,'side','up',R3,{mood:2,extra:''},'nod')+T(70,0,1,stick(-1))+stars(10,-170)+sitK(-80,0,1,'side',K1)+sitK(-44,8,1,'fq',K2,{mc:'#e0a0a0',pose:'up',an:'hop'})+sitK(-8,12,1,'side',K3,{mc:'#a0d0a0'})+sitK(26,4,1,'fq',R5,{mc:'#e0c080'}),
 ()=>{let s=sh(90)+`<path d="M44,0 L56,-80 M80,0 L68,-80 M62,0 V-70" stroke="${LOG}" stroke-width="3"/><rect x="36" y="-104" width="52" height="40" rx="2" fill="#2f3f6a" stroke-width="2"/>`+stars(42,-76);
  return s+P(18,0,1,'side','reach',R3,{mood:1},'nod')+sitK(-90,4,1,'side',K1)+sitK(-56,12,1,'fq',K2,{mc:'#e0a0a0'})+sitK(-22,14,1,'side',K3,{mc:'#a0d0a0'})},
 ()=>{let s=sh(90)+`<path d="M-56,-10 Q0,-26 56,-10 Q60,10 0,14 Q-60,10 -56,-10Z" fill="#b84a4a" opacity=".85"/>`+`<path d="M46,-36 L120,-170 L150,-150Z" fill="#fff8c8" opacity=".35" ${NS_}/>`;
  return s+P(42,0,1,'side','up',R3,{mood:2,extra:`<rect x="17" y="-31" width="9" height="6" rx="1.5" fill="#3d3833" transform="rotate(-50 21 -28)"/>`},'nod')+sitK(-44,-6,1,'side',K1,{mc:'#c06060'})+sitK(-8,-8,1,'fq',K2,{mc:'#c06060'})+sitK(-26,8,1,'fq',K3,{mc:'#c06060'})},
 ()=>{let s=sh(100);const lie=(x,y,wear,c)=>mat(x,y+2,c).replace('width="36" height="10"','width="56" height="14"').replace(`x="${x-18}"`,`x="${x-28}"`)+`<g transform="translate(${x+22},${y}) rotate(-90)">${act(0,0,1,{view:'front',pose:'stand',...wear('front'),s:.8,mood:2})}</g>`;
  s+=lie(-70,0,K1,'#7ab0d0')+lie(-10,10,K2,'#e0a0a0')+lie(50,0,K3,'#a0d0a0')+P(100,0,-1,'side','crouch',R3,{mood:1},'nod');
  return s}];
const wcN=['半圈坐地墊＋指示棒','小星星黑板','毛毯＋手電筒指天','躺著看天空'];
/* ---------- 東 1 玻璃圓頂極光屋 ---------- */
const dome=(x,y,r,o={})=>{let s=`<g transform="translate(${x},${y})"><rect x="${-r-6}" y="-8" width="${2*r+12}" height="10" rx="3" fill="${WOOD}"/>`;
 if(o.inside)s+=o.inside;
 s+=`<path d="M${-r},-6 A${r},${r} 0 0 1 ${r},-6Z" fill="#bfe0f0" opacity=".45"/><path d="M${-r},-6 A${r},${r} 0 0 1 ${r},-6Z" fill="none" stroke-width="2"/>`;
 s+=`<path d="M0,${-6-r} V-6 M${-r*.7},${-6-r*.7} Q0,${-6-r*.45} ${r*.7},${-6-r*.7} M${-r*.95},-30 Q0,-40 ${r*.95},-30" fill="none" stroke="#7a8aa8" stroke-width="1.2"/>`;
 s+=`<path d="M${-r*.6},${-6-r*.6} Q${-r*.5},${-6-r*.8} ${-r*.2},${-6-r*.9}" fill="none" stroke="#fff" stroke-width="3" opacity=".8" ${NS_}/>`;
 if(o.snow)s+=`<path d="M${-r*.5},${-6-r*.86} Q0,${-r-18} ${r*.5},${-6-r*.86} Q0,${-r-4} ${-r*.5},${-6-r*.86}Z" fill="${SN}" stroke-width="1.4"/>`;
 return s+'</g>'};
const lyIn=(x,y,wear,wave)=>`<g transform="translate(${x},${y}) rotate(-90)">${act(0,0,1,{view:'front',pose:wave?'up':'stand',...wear('front'),s:.72,mood:2},wave?'nod':'')}</g>`;
const eg=[
 ()=>sh(110)+dome(-80,0,36,{inside:lyIn(26,-14,R3)})+dome(0,-6,40,{inside:lyIn(28,-14,K2,1)})+dome(82,0,36,{inside:lyIn(26,-14,R5)}),
 ()=>{let s=sh(90)+`<rect x="-70" y="-70" width="70" height="70" fill="${LOG2}"/>`;for(let y=-62;y<0;y+=10)s+=`<path d="M-70,${y} h70" stroke="${LOG}" stroke-width="1.2"/>`;
  s+=`<rect x="-50" y="-50" width="20" height="50" fill="#6a4228"/><path d="M-80,-70 L0,-110 L0,-70Z" fill="#6a3a28"/><path d="M-84,-70 L0,-114 L4,-106 L-76,-66Z" fill="${SN}"/>`;
  s+=`<g transform="translate(0,0)">${lyIn(38,-14,R3,1)}</g><path d="M0,-110 Q70,-100 80,0 H0Z" fill="#bfe0f0" opacity=".45"/><path d="M0,-110 Q70,-100 80,0 H0" fill="none" stroke-width="2"/><path d="M0,-80 Q50,-72 66,-30 M0,-50 Q40,-44 76,-12" fill="none" stroke="#7a8aa8" stroke-width="1.2"/>`;
  return s},
 ()=>{let s=sh(90)+`<rect x="-80" y="-20" width="160" height="12" fill="${WOOD}"/><path d="M-72,-8 v8 M72,-8 v8 M0,-8 v8" stroke-width="3"/>`;
  for(let i=0;i<3;i++)s+=`<rect x="${86+i*10}" y="${-16+i*6}" width="14" height="4" fill="${WOOD2}"/>`;
  s+=`<g transform="translate(0,-20)">${lyIn(20,-24,R5,1)}${lyIn(-14,-20,R2)}<circle cx="0" cy="-56" r="58" fill="#bfe0f0" opacity=".45"/><circle cx="0" cy="-56" r="58" fill="none" stroke-width="2"/><path d="M-58,-56 Q0,-40 58,-56 M0,-114 Q-24,-56 0,2 M0,-114 Q24,-56 0,2" fill="none" stroke="#7a8aa8" stroke-width="1.2"/><path d="M-36,-90 Q-30,-104 -14,-110" fill="none" stroke="#fff" stroke-width="4" opacity=".8" ${NS_}/></g>`;
  return s},
 ()=>{let s=sh(90)+dome(-20,0,46,{snow:1,inside:lyIn(30,-14,K1)});
  s+=`<path d="M40,0 L60,-74 M54,0 L74,-74" stroke="${OL}" stroke-width="4"/><path d="M40,0 L60,-74 M54,0 L74,-74" stroke="${WOOD2}" stroke-width="2.4"/>`;for(let i=1;i<6;i++)s+=`<path d="M${40+i*3.4},${-i*12.3} h14" stroke="${LOG}" stroke-width="2"/>`;
  return s+P(64,-48,-1,'side','up',R2,{mood:1,extra:`<path d="M-21,-25 L-34,-42" stroke="${OL}" stroke-width="3"/><rect x="-40" y="-48" width="12" height="7" rx="2" fill="#f0c040" transform="rotate(-30 -34 -44)"/>`},'nod')}];
const egN=['三間小圓頂並排','半木屋半玻璃','大玻璃球＋木平台','積雪圓頂＋擦玻璃'];
/* ---------- 東 2 北極狐觀察點 ---------- */
const mound=(x,y,w,hh)=>`<path d="M${x-w},${y} Q${x-w*.7},${y-hh} ${x},${y-hh} Q${x+w*.7},${y-hh} ${x+w},${y}Z" fill="${SN}"/><path d="M${x-w*.5},${y-hh*.72} Q${x},${y-hh*.95} ${x+w*.4},${y-hh*.78}" fill="none" stroke="#fff" stroke-width="3" opacity=".8" ${NS_}/>`;
const foxPeek=(x,y,id)=>`<clipPath id="${id}"><rect x="${x-30}" y="${y-60}" width="60" height="58"/></clipPath><ellipse cx="${x}" cy="${y-6}" rx="16" ry="8" fill="#3a4470"/><g clip-path="url(#${id})"><g class="an a-bob" style="--d:2.4s">${T(x+4,y+10,1.5,fox23())}</g></g>`;
const ef=[
 ()=>sh(80)+mound(-10,0,70,60)+foxPeek(-10,-14,'fpA')+P(76,0,-1,'side','crouch',R5,{mood:2},'nod'),
 ()=>{let s=sh(80)+T(-60,0,1.5,fox23());s+=`<rect x="10" y="-62" width="90" height="62" fill="${WOOD}"/>`;for(let x=22;x<100;x+=12)s+=`<path d="M${x},-62 V0" stroke="${LOG}" stroke-width="1.4"/>`;
  s+=`<circle cx="36" cy="-38" r="6" fill="#2a2f4a"/><circle cx="74" cy="-38" r="6" fill="#2a2f4a"/><path d="M6,-62 h98" stroke="${SN}" stroke-width="6" stroke-linecap="round"/>`;
  return s+P(56,6,-1,'back','reach',R2,{},'nod')+`<path d="M10,-62 v62" stroke="${OL}" stroke-width="2"/>`},
 ()=>sh(80)+mound(-60,0,50,40)+`<ellipse cx="-60" cy="-8" rx="12" ry="7" fill="#3a4470"/>`+T(-10,0,1.4,`<g class="an a-hop" style="--d:1s">${fox23()}</g>`)+T(30,4,1,`<g transform="scale(-1.05,1.05)">${fox23()}</g>`)+P(80,0,-1,'fq','stand',K1,{mood:2,extra:`<path d="M-3,-28 v-5" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/>`},'nod'),
 ()=>sh(80)+`<g stroke="#a8b8d8" stroke-width="2" fill="none" stroke-linecap="round"><path d="M-110,-20 h-20 M-104,-8 h-26"/></g>`+T(-70,0,1.4,`<g transform="scale(-1,1)">${fox23()}</g><path d="M-22,-8 q-6,-4 -12,0 q-2,6 4,8 q6,0 8,-8Z" fill="#c4473c"/>`)+P(20,0,-1,'side','reach',R3,{mood:0,legs:'run'},'step')+P(70,0,-1,'side','walk',K3,{mood:2,legs:'run'},'step')];
const efN=['雪堆洞口探頭','木板觀察牆','兩隻小狐狸玩耍','叼走手套快跑'];
/* ---------- 東 3 極光拍照木框 ---------- */
const bulbs=(pts)=>pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="${['#ffd88a','#f08a8a','#8ad0f0','#a8e8a0'][i%4]}" stroke-width="1"/>`).join('');
const heartUp=(x,y)=>`<path transform="translate(${x},${y}) scale(2)" d="M0,4 C-8,-2 -5,-9 0,-5 C5,-9 8,-2 0,4Z" fill="#e86a7a" stroke-width=".8"/>`;
const couple=(dx=0)=>P(dx-14,0,1,'fq','up',R5,{mood:2},'nod')+P(dx+14,0,-1,'fq','up',K2,{mood:2},'nod')+heartUp(dx,-90);
const ep=[
 ()=>{let s=sh(80)+post(-56,6,-56,-150,8)+post(56,6,56,-150,8)+post(-64,-150,64,-150,8)+post(-56,-10,56,-10,5);
  s+=bulbs(Array.from({length:9},(_,i)=>[-48+i*12,-142+Math.sin(i)*3]));return s+couple()},
 ()=>{let s=sh(80)+post(-30,8,-12,-40,6)+post(30,8,12,-40,6)+`<circle cx="0" cy="-100" r="70" fill="none" stroke="${OL}" stroke-width="14"/><circle cx="0" cy="-100" r="70" fill="none" stroke="${LOG2}" stroke-width="10"/>`;
  s+=bulbs(Array.from({length:10},(_,i)=>{const a=Math.PI*(1.05+i*.09);return [f1(Math.cos(a)*70),f1(-100+Math.sin(a)*70)]}));return s+couple()},
 ()=>{let s=sh(90);const blk=(x,y)=>`<rect x="${x-14}" y="${y-12}" width="28" height="24" rx="3" fill="#cfe6f4"/><path d="M${x-8},${y-6} l8,-2" stroke="#fff" stroke-width="2" ${NS_}/>`;
  [[-62,-12],[-62,-36],[-60,-60],[-54,-84],[-40,-104],[-20,-118],[0,-122],[20,-118],[40,-104],[54,-84],[60,-60],[62,-36],[62,-12]].forEach(([x,y])=>s+=blk(x,y));return s+couple()},
 ()=>{let s=sh(90)+`<rect x="-80" y="-14" width="160" height="14" fill="${WOOD}"/><path d="M-80,-14 h160" stroke="${SN}" stroke-width="5" stroke-linecap="round"/>`+post(-60,-14,-60,-150,8)+post(60,-14,60,-150,8)+post(-68,-150,68,-150,8);
  s+=[-40,0,40].map(x=>`<path transform="translate(${x},-170) scale(1.4)" d="M0,-9 L2.6,-3 L9,-3 L4,1.4 L6,8 L0,4 L-6,8 L-4,1.4 L-9,-3 L-2.6,-3Z" fill="#f0d060" stroke-width="1"/>`).join('');
  return s+T(0,-14,1,couple())}];
const epN=['方木框＋燈串','圓形木框','冰磚拱門','木台＋星星木框'];
/* ---------- 小組 ---------- */
const westG=[
 ['追著氣球跑的小孩',()=>sh(50)+P(-20,0,1,'side','up',K1,{mood:2,legs:'run',s:.85},'hop')+P(18,0,1,'side','up',K3,{mood:2,legs:'run',s:.85},'hop')+bal(70,-110,.35)],
 ['塔下排隊等上去',()=>sh(60)+P(-30,0,1,'side','stand',R4,{mood:1},'nod')+P(0,0,1,'side','reach',K2,{mood:2,s:.85},'hop')+P(30,0,1,'bq','stand',R3)],
 ['舉手搶答的小朋友',()=>sh(50)+sitK(-20,4,1,'fq',K1,{pose:'up',mood:2,an:'hop'})+sitK(22,6,-1,'fq',K2,{mood:1})],
 ['躺雪地做雪天使',()=>`<ellipse cx="0" cy="-2" rx="44" ry="20" fill="#e8ecf6" ${NS_}/>`+`<g transform="translate(26,-4) rotate(-90)">${act(0,0,1,{view:'front',pose:'up2',...K3('front'),s:.85,mood:2},'nod')}</g>`+P(-48,0,1,'fq','stand',R5,{mood:2},'nod')]];
const eastG=[
 ['幫忙拍照的朋友',()=>sh(50)+P(-14,0,1,'side','hold',R2,{mood:1,extra:`<rect x="9" y="-26" width="7" height="11" rx="1.5" fill="#3d3833"/>`},'nod')+P(26,0,-1,'fq','up',K1,{mood:2},'cheer')],
 ['雪堆後偷看的小孩',()=>mound(0,0,56,34)+T(-16,-10,.85,act(0,0,1,{view:'back',pose:'stand',...K2('back')}))+T(16,-12,.85,act(0,0,1,{view:'bq',pose:'stand',...K3('bq')}))+mound(0,4,56,24)],
 ['送毛毯的服務生',()=>sh(40)+P(0,0,1,'side','hold',HK('#6a4a8a',HFG),{mood:1,legs:'walk',extra:`<rect x="6" y="-30" width="20" height="16" rx="3" fill="#c4473c"/><path d="M6,-24 h20 M6,-19 h20" stroke="#f4eee2" stroke-width="1.4"/>`},'step')],
 ['躺在雪地看極光',()=>`<g transform="translate(20,-4) rotate(-90)">${act(0,0,1,{view:'front',pose:'stand',...R4('front'),mood:2})}</g>`+`<g transform="translate(-20,-4) rotate(-90)">${act(0,0,1,{view:'front',pose:'up',...R5('front'),mood:2})}</g>`]];

 const foxMound=()=>sh(56)+mound(0,0,56,42)+`<ellipse cx="-6" cy="-8" rx="13" ry="7" fill="#3a4470"/>`;
 const foxKits=()=>sh(44)+T(-24,0,1.4,`<g class="an a-hop" style="--d:1s">${fox23()}</g>`)+T(26,4,1,`<g transform="scale(-1.05,1.05)">${fox23()}</g>`);
 const peekKids=()=>mound(0,0,56,34)+T(-16,-10,.85,act(0,0,1,{view:'back',pose:'stand',...K2('back')}))+T(16,-12,.85,act(0,0,1,{view:'bq',pose:'stand',...K3('bq')}))+mound(0,4,56,24);
 return {balloon:wb[0],tower:wt[0],cls:wc[0],domes:eg[0],arch:ep[2],foxMound,foxKits,
  balKids:westG[0][1],towQueue:westG[1][1],quiz:westG[2][1],angel:westG[3][1],photoF:eastG[0][1],peekKids,blanket:eastG[2][1],lieWatch:eastG[3][1]};
})();
H.X23=X23;

/* 區域 */
Object.assign(REG,{rDome23:{x:1000,y:600,w:820,h:420},rHut23:{x:640,y:900,w:300,h:620},rCamp23:{x:1560,y:860,w:520,h:500},
 rGlac23:{x:900,y:1320,w:1180,h:240},rRidge23:{x:640,y:560,w:1440,h:290},rTrail23:{x:640,y:1580,w:1440,h:780},all23:{x:480,y:560,w:1740,h:1800},
 /* 2026-12-01l 加寬區 */
 balW23:{x:470,y:700,w:200,h:330},towW23:{x:470,y:1180,w:200,h:400},clsW23:{x:470,y:1820,w:200,h:420},
 domeE23:{x:2020,y:640,w:220,h:360},foxE23:{x:2040,y:1120,w:200,h:220},photoE23:{x:2040,y:1600,w:200,h:600}});
H.SCREG[N]=['rDome23','rHut23','rCamp23','rTrail23','balW23','towW23','clsW23','domeE23','foxE23','photoE23'];
['rDome23','rRidge23','rHut23','rCamp23','rGlac23','rTrail23','all23','balW23','towW23','clsW23','domeE23','foxE23','photoE23'].forEach(k=>H.SCATOK[k]=(x,y)=>!inCrev(x,y,36));
H.FRINGEX[N]=[[1960,1360,2140,1540],[-600,0,700,2700],[2000,0,3200,2700]];
const ok=a=>a.filter(([k])=>KIND[k]);
Object.assign(POOL,{
 rDome23:ok([['snowMound',.5],['rock23',.3],['bench',.4],['camera23',.15],['coaster23',.15],['cookie23',.12],['torch23',.12],['goose23',.1]]),
 rHut23:ok([['pine23',.5],['snowMound',.4],['woodpile',.3],['bench',.3],['hammer23',.15],['vane23',.15],['crampD23',.15],['jarc23',.15],['donut23',.1]]),
 rCamp23:ok([['pine23',.4],['snowMound',.5],['bench',.3],['can23',.15],['torch23',.15],['bisc23',.15],['coaster23',.12],['cookie23',.12],['jarc23',.12]]),
 rGlac23:ok([['rock23',.35],['snowMound',.6],['cairn23',.3],['hammer23',.12],['donut23',.12],['crampD23',.12],['goose23',.1]]),
 rTrail23:ok([['pine23',1.1],['rock23',.35],['snowMound',.6],['cairn23',.3],['bench',.3],['fox23',.3],['goose23',.15],['cookie23',.12],['donut23',.12],['bisc23',.12],['vane23',.1],['camera23',.1]]),
 rRidge23:ok([['pine23',.8],['rock23',.4],['snowMound',.6],['cairn23',.2],['goose23',.12],['torch23',.1],['camera23',.1]]),
 decor23:ok([['snowMound',.6],['pine23',.7],['rock23',.5]]),
 balW23:ok([['pine23',.4],['snowMound',.5],['rock23',.3],['vane23',.2],['goose23',.15],['torch23',.12],['camera23',.12]]),
 towW23:ok([['pine23',.5],['rock23',.3],['snowMound',.4],['hammer23',.18],['crampD23',.18],['donut23',.15],['jarc23',.12]]),
 clsW23:ok([['snowMound',.5],['pine23',.4],['bench',.3],['cookie23',.18],['coaster23',.18],['bisc23',.15],['camera23',.12]]),
 domeE23:ok([['snowMound',.5],['pine23',.3],['bench',.3],['can23',.18],['coaster23',.15],['bisc23',.15],['jarc23',.12]]),
 foxE23:ok([['rock23',.35],['snowMound',.6],['pine23',.4],['goose23',.18],['cookie23',.15],['donut23',.15],['crampD23',.12]]),
 photoE23:ok([['snowMound',.5],['pine23',.4],['rock23',.3],['torch23',.18],['can23',.15],['camera23',.15],['hammer23',.12]])});
const VP_P={rDome23:{walker23:6,chat:2,handInHand:2},rHut23:{walker23:4,chat:2},rCamp23:{walker23:4,chat:2,handInHand:1},
 rGlac23:{walker23:3,chat:1},rRidge23:{walker23:5,chat:2,handInHand:1},rTrail23:{walker23:8,chat:3,handInHand:2,dogWalk:1},
 balW23:{walker23:1,chat:1},towW23:{walker23:1},clsW23:{walker23:1,chat:1},domeE23:{walker23:1,chat:1},foxE23:{walker23:1},photoE23:{walker23:1,chat:1}};Object.assign(VPLAN,VP_P);
/* 2026-12-01l 使用者：人太少 → 路人 ×1.5（改這個數字就好） */const PPLK23=1.35;Object.values(VP_P).forEach(o=>{for(const j in o)o[j]=Math.round(o[j]*PPLK23)});
/* 2026-12-02 使用者：場景中間的人還是太少 → 中間各區再乘 PPLM23 */const PPLM23=1.7;['rDome23','rHut23','rCamp23','rGlac23','rRidge23','rTrail23'].forEach(k=>{const o=VP_P[k];if(o)for(const j in o)o[j]=Math.round(o[j]*PPLM23)});

const DOME=[];const NT23=18;
function structures(){
 /* 北：天文台圓頂＋觀星平台 */
 DOME.push(add(1350,860,270,300,'dome23',dome23(),{sh:.9}));
 mark(1350,600,300,140,1);
 add(1200,960,100,70,'queueG23',queueG23(),{say:'（踮腳）我看到了！綠色的光在天上跳舞！'});
 add(1560,950,110,60,'chairG23',chairG23(),{say:'你看那邊！極光變成紫色了～'});
 add(820,740,100,70,'watchG23',watchG23(),{say:'哇～～綠色的光一直在動耶！'});
 add(1900,700,100,70,'watchG23',watchG23(),{say:'快許願！聽說看到紫色極光會有好運！'});
 /* 西：登山小屋、氣象站、追帽子的研究員 */
 add(780,1200,250,190,'hut23',hut23(),{say:'（探出頭）進來喝口熱湯吧，外面零下二十度喔！'});
 add(940,1040,100,150,'station23',station23());
 add(860,1080,80,70,'hatChase23',hatChase23(),{say:'等等！我的帽子～今晚風也太大了吧！'});
 /* 東：極光營地 */
 [[1700,1060,0],[1900,980,1],[2020,1160,2],[1960,1300,0]].forEach(([x,y,k])=>add(x,y,120,80,'tent23',tent23(k),{say:k===1?'（探出頭）極光出來了嗎？我馬上出去！':undefined}));
 add(1830,1180,120,70,'fire23',fire23(),{say:'圍著火最暖和了，等一下極光會更亮喔！'});
 add(1650,1260,110,60,'chairG23',chairG23(),{say:'好想一直躺在這裡看喔⋯可是腳好冰。'});
 add(1720,920,70,66,'photoG23',photoG23(),{say:'別動⋯長曝光要 10 秒！'});
 /* 冰河：2 號木橋上綁繩子的登山隊 */
 add(BR[1],crevY(BR[1])+40,50,140,'ropeTeam23',ropeTeam23(),{say:'腿⋯腿軟了，不要往下看、不要往下看⋯',mark:false});
 /* 南：步道口、剛上來的人、休息點 */
 add(1350,2330,170,160,'gate23',gate23());
 add(1200,2280,90,70,'arriveG23',arriveG23(),{say:'天文社大姊：到囉！往上走就是天文台，記得抬頭看極光～'});
 add(900,2040,80,66,'restG23',restG23(),{say:'呼⋯再走一段就到山頂了，先喘口氣。'});
 add(1700,1880,80,66,'restG23',restG23(),{say:'從這裡往回看，冰湖的燈火好小好小。'});
 [[980,2000],[1560,2160],[1840,1640]].forEach(([x,y])=>add(x,y,34,50,'cairn23',cairn23()));
 [[700,1560,1.2],[2040,1560,1.1],[700,1900,1],[2040,2080,1.2],[1100,2380,1.1],[1600,2380,1.1],[720,2300,1]].forEach(([x,y,k])=>add(x,y,64*k,40*k,'rock23',rock23(k)));
 /* 小故事的固定位置先佔好 */
 mark(1480,970,40,70,1);mark(1185,1412,40,60,1);mark(1590,1135,44,70,1);
 /* 2026-12-01l 加寬區：西＝氣象氣球、木頭瞭望塔、雪地星空教室；東＝玻璃圓頂極光屋、小北極狐、冰磚拍照拱門 */
 add(570,900,110,70,'balloon23',X23.balloon(),{say:'一、二、三⋯放手！氣球會飛到好高好高，去量天上的風和溫度喔。'});
 add(640,1010,80,60,'balKids23',X23.balKids(),{say:'氣球～等等我！你要飛去哪裡？'});
 add(560,1440,110,90,'tower23',X23.tower(),{say:'站在這裡，極光好像伸手就摸得到！'});
 add(640,1540,100,60,'towQueue23',X23.towQueue(),{say:'上面一次只能站兩個人，慢慢等吧。'});
 add(560,2020,200,64,'class23',X23.cls(),{say:'大家看，那幾顆星連起來，像不像一隻大熊？'});
 add(530,2130,80,40,'quizG23',X23.quiz(),{say:'老師老師！我知道！那是北極星！'});
 add(570,1720,100,44,'angel23',X23.angel(),{say:'你看！我做了一個雪天使！'});
 add(2130,840,250,90,'domes23',X23.domes(),{say:'（揮手）躺著看極光，連脖子都不會痠～'});
 add(2060,990,50,64,'blanket23',X23.blanket(),{say:'圓頂屋的客人說好冷，我送毛毯過去！'});
 add(2160,1060,100,40,'lieWatch23',X23.lieWatch(),{say:'就這樣躺一整晚好了⋯雖然背好冰。'});
 add(2190,1280,90,46,'foxMound23',X23.foxMound(),{say:'（雪堆底下有個小洞，裡面好像有毛茸茸的東西在動⋯）'});
 add(2110,1320,100,40,'foxes23',X23.foxKits(),{say:'（兩隻小北極狐在雪地上滾來滾去，玩得好開心）'});
 add(2090,1220,90,50,'peekG23',X23.peekKids(),{say:'噓——小狐狸出來了，不要嚇到牠們。'});
 add(2140,1860,150,70,'arch23',X23.arch(),{say:'一、二、三，比愛心！極光要入鏡喔～'});
 add(2060,1960,70,60,'photoF23',X23.photoF(),{say:'往左一點⋯再左一點⋯好，不要動！'});
 /* 補一些低矮雪松 */
 for(let i=0;i<NT23;i++){const x=sr(X0+40,X1-40),y=sr(1500,2380);if(!inCrev(x,y,60)&&canPlace(x,y,44,90,false,.7))add(x,y,44,90,'pine23',pine23(sr(.85,1.15)),{sh:.7})}
}
function moveSp(sp,p){if(!sp||!p)return;sp.svg=sp.svg.replace(/translate\([^)]*\)/,`translate(${f(p[0])},${f(p[1])})`).replace(/data-x="[^"]*" data-y="[^"]*"/,`data-x="${f(p[0])}" data-y="${f(p[1])}"`);sp.x=p[0];sp.y=p[1]}
/* 2026-12-01l 加寬後調干擾物的倍數（中間 DM／CM、兩側 DS／CS、全場裝飾 CD、隨機雪松 NT） */
const DM23=2.2,CM23=1.2,DS23=.45,CS23=5,CD23=1;
const dm=(pool,m)=>pool.map(([k,w])=>[k,DECOY[k]!==undefined?w*m:w]);
function scatterAll(){
 const S=H.dbg.storySp();
 if(S){moveSp(S.giver,[1480,970]);moveSp(S.target,[1185,1412]);moveSp(S.helper,[1590,1135])}
 ['rDome23','rRidge23','rHut23','rCamp23','rGlac23','rTrail23'].forEach(k=>scatter(k,dm(POOL[k],DM23),2600,Math.round(34*CM23)));
 ['balW23','towW23','clsW23','domeE23','foxE23','photoE23'].forEach(k=>scatter(k,dm(POOL[k],DS23),1600,CS23));
 scatter('all23',POOL.decor23,6000,Math.round(60*CD23));
}
SCENE_IMPL[N]={ground,structures,scatter:scatterAll};
/* 2026-12-01l／12-02 頭上有對話框的路人補台詞：交給 core.js CHATSAY（對話框路人約 75% 有台詞；手牽手、遛狗等全部有） */
{const SAY23={"dots": ["你說極光是不是天上有人在跳舞？", "手機拍不太出來，還是用眼睛看最漂亮。", "山頂好安靜，連呼吸的聲音都聽得到。", "剛剛有一顆流星！你有看到嗎？——沒有⋯我在看你的帽子。", "天文社大姊說，綠色的極光最常見，紅色的很少見。", "好冷⋯可是捨不得下山。", "冰河裂縫那座木橋，我走的時候腳一直抖。", "等一下要不要去圓頂屋躺著看？", "聽說天文台的小雪鴞會跟著極光飛。", "我們明天早上也來看日出好不好？"], "heart": ["跟你一起看極光，是我今年最想做的事。", "靠近一點，比較暖。", "要是極光一直不走就好了。"], "note": ["♪ 綠色的光，在天上飄呀飄～", "♪ 星星眨眨眼，極光揮揮手～", "（小小聲哼歌，怕吵到看星星的人）嗯～嗯～"], "handInHand": ["小心腳下，步道有結冰。", "快到了快到了，極光在等我們！", "你的手好冰，我幫你暖一暖。", "我們去瞭望塔上面看好不好？"], "benchPair": ["坐著看極光，脖子都要痠了。"], "dogWalk": ["牠一直對著極光叫，大概以為是會飛的毛毛蟲。", "牠也是第一次上山看極光喔！"], "carryBox": ["借過借過，這箱是營地的熱可可粉！"]};
 if(H.CHATSAY)H.CHATSAY[N]=SAY23;}

Object.assign(HOSTN,{pine23:'雪松',rock23:'大石頭',tent23:'帳篷',hut23:'登山小屋',cairn23:'石堆',fire23:'營火'});
['pine23','rock23','tent23','cairn23','foxMound23'].forEach(k=>HOSTK.add(k));HOSTN.foxMound23='雪堆';
/* 物件的合理位置：每種最多一個台子，其餘在人群、帳篷、石頭旁 */
H.SPOTS[N]={
 scope23:[['class23',.03,.6],['queueG23',.03,.6],['chairG23',.03,.6],['bench',.4,.25]],
 plani23:[['domes23',.03,.6],['chairG23',.03,.5],['queueG23',.03,.5],['tent23',.03,.6]],
 axe23:[['tower23',.03,.6],['hut23',.03,.55],['ropeTeam23',.03,.6],['cairn23',.03,.7]],
 rope23:[['tower23',.03,.6],['hut23',.03,.55],['rock23',.03,.6],['restG23',.03,.6]],
 feather23:[['foxMound23',.03,.7],['rock23',.03,.6],['snowMound',.03,.7],['pine23',.03,.7]],
 therm23:[['arch23',.03,.6],['fire23',.03,.6],['restG23',.03,.6],['bench',.4,.25]],
 anemo23:[['balloon23',.03,.6],['station23',.03,.6],['hut23',.03,.55],['cairn23',.03,.7]],
 meteor23:[['foxMound23',.03,.7],['rock23',.03,.6],['cairn23',.03,.7],['snowMound',.03,.7]],
 cramp23:[['towQueue23',.03,.6],['hut23',.03,.55],['restG23',.03,.6],['bench',.4,.25]],
 mug23:[['domes23',.03,.6],['fire23',.03,.6],['tent23',.03,.6],['bench',.4,.25]],
 warmer902:[['class23',.03,.6],['chairG23',.03,.6],['bench',.4,.25],['fire23',.03,.6]],
 lantern21:[['arch23',.03,.6],['hut23',.03,.55],['tent23',.03,.6],['gate23',.03,.6]]};
H.BLEND[N]={scope23:['camera23'],plani23:['coaster23'],axe23:['hammer23'],rope23:['donut23'],feather23:['goose23','snowMound'],therm23:['torch23'],
 anemo23:['vane23'],meteor23:['cookie23','rock23'],cramp23:['crampD23'],mug23:['can23'],warmer902:['bisc23','snowMound'],lantern21:['jarc23']};

/* ================= 7. 連環小故事「找不到路回圓頂的小雪鴞」 ================= */
STORIES[N]={title:'找不到路回圓頂的小雪鴞',who:'天文台觀測員',
 giver:()=>act(0,0,-1,{view:'fq',pose:'reach',...TR('#3f4a6a','#c8ccd8',HMN)('fq'),hair:'#5a4a3a',hs:1,mood:2,skin:'#f0c8a0'}),
 target:()=>T(0,0,1.1,owl('front',true)),tw:30,th:50,
 helper:()=>act(0,0,1,{view:'front',pose:'stand',...HK('#c47a3a',HPR)('front'),extra:puffer('front')+blanketX('front'),hair:'#5a3a24',hs:1,mood:1,skin:'#d9a878'}),hw:44,hh:70,
 ask:'天文台觀測員：我們天文台的小雪鴞不見了！牠戴著藍色小毛帽，剛剛追著極光飛出去⋯',
 need:'小雪鴞：咕⋯（翅膀結了一層霜，怎麼拍都飛不起來）\n（極光營地那邊，好像有人抱著一條厚厚的毛毯⋯）',
 got:'營地阿姨：翅膀凍住了？用這條毛毯包一下，暖起來就能飛了！',
 ok:'小雪鴞：咕咕！（抖掉身上的霜，拍拍翅膀）⋯咦，牠自己往天文台飛回去了！',
 /* 團聚（使用者選 A＋D，先在這一關試）：小雪鴞飛回觀測員身邊 → 團聚小卡 */
 reunion:{fly:true,after:()=>T(0,0,1.1,owl('front')),say:'天文台觀測員：小雪鴞！（張開雙手接住牠）你回來啦⋯快過來，讓我好好謝謝你！',
  card:()=>`<g transform="translate(104,200) scale(2.6)">${act(0,0,1,{view:'front',pose:'stand',arm:2,...TR('#3f4a6a','#c8ccd8',HMN)('front'),hair:'#5a4a3a',hs:1,mood:2,skin:'#f0c8a0'})}</g><g transform="translate(188,132) scale(2.2) rotate(-8)">${owl('fq')}</g>`}};

/* ================= 8. 冒險地圖（北方雪國的第三個預留位置：山頂） ================= */
const NSP=(H.NSPOT&&H.NSPOT[2])||[10,-128],NS1=(H.NSPOT&&H.NSPOT[1])||[96,-66];
HERE[N]=[NSP[0]-24,NSP[1]+2];
H.mapHook(2,({P:Pt,ink,FN,open})=>{if(!open(N))return '';const[x,y]=NSP;
 let s=H.mapRoute(`M${NS1[0]-14},${NS1[1]-8} Q${(NS1[0]+x)/2-4},${y+40} ${x+12},${y+8}`,'road',ink);
 s+=`<g class="mnode" data-n="${N}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/>`;
 /* 極光弧線＋小圓頂天文台 */
 s+=`<path d="M${x-26},${y-16} Q${x},${y-34} ${x+26},${y-18}" fill="none" stroke="#5fe0a8" stroke-width="3" opacity=".8"/><path d="M${x-22},${y-10} Q${x},${y-26} ${x+22},${y-12}" fill="none" stroke="#b48ef0" stroke-width="2" opacity=".7"/>`;
 s+=Pt(`M${x-10},${y+6} V${y-2} H${x+10} V${y+6}Z`,'#e8ebf4',1.2)+Pt(`M${x-11},${y-2} Q${x-11},${y-14} ${x},${y-14} Q${x+11},${y-14} ${x+11},${y-2}Z`,'#c8ccd8',1.2)+`<path d="M${x},${y-14} V${y-3}" stroke="${ink}" stroke-width="1.6"/>`;
 s+=`<g transform="translate(${x},${y-44})"><rect x="-30" y="-10" width="60" height="18" rx="9" fill="#fffaf0" stroke="${ink}" stroke-width="1.8"/><text y="4" text-anchor="middle" font-size="11" fill="${ink}" font-family="${FN}">極光山頂</text></g></g>`;
 return s});

/* ================= 9. 過場：天文社大姊提燈帶路走 Z 字登山步道（使用者選 D）；天色從黃昏變夜晚、極光浮現 ================= */
H.PV23=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#1f2a4f"/><g stroke="${OL}" stroke-width="1.5" stroke-linejoin="round">`+
 `<path d="M-10,34 Q30,10 60,26 T130,18 V36 Q90,30 60,42 T-10,46Z" fill="#5fe0a8" opacity=".45" stroke="none"/><path d="M0,58 L30,30 L52,46 L74,22 L100,44 L120,36 V84 H0Z" fill="#4a4f86"/><path d="M0,66 Q60,58 120,66 V84 H0Z" fill="#e6eaf4"/>`+
 `<path d="M66,64 V56 H84 V64Z" fill="#e8ebf4"/><path d="M64,56 Q64,46 75,46 Q86,46 86,56Z" fill="#c8ccd8"/><path d="M75,46 V56" stroke-width="1"/>`+
 [12,26,40].map(x=>`<circle cx="${x}" cy="${72-x*.2}" r="5" fill="#ffd88a" opacity=".45" stroke="none"/>`).join('')+`</g></svg>`;
RIDES.trail23={text:'跟著天文社大姊的提燈，一步一步往山頂走！',every:520,tick:k=>{try{tone(k%2?523:659,.07,'triangle',.022)}catch(_){}},
 svg:()=>{const sky=`<rect width="400" height="600" fill="#c88aa8" stroke="none"/><rect class="nt23" width="400" height="600" fill="#1f2a4f" stroke="none"/><rect class="nt23" y="200" width="400" height="220" fill="#3a3f78" opacity=".7" stroke="none"/>`+
   `<g class="st23" fill="#fffbe8" stroke="none">${[...Array(30)].map((_,i)=>`<circle cx="${(i*67)%400}" cy="${(i*41)%260+10}" r="${1+(i%3)*.6}"/>`).join('')}</g>`+
   `<g class="ar23" stroke="none"><path d="M-20,120 Q80,40 180,110 T420,70 V150 Q300,120 180,170 T-20,170Z" fill="#5fe0a8" opacity=".35"/><path d="M-20,90 Q100,30 200,80 T420,40 V95 Q300,80 200,125 T-20,135Z" fill="#8ff0c4" opacity=".3"/><path d="M40,60 Q160,10 260,60 T440,30 V60 Q330,70 260,95 T40,100Z" fill="#b48ef0" opacity=".28"/></g>`;
  const pine=(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})"><rect x="-3" y="-8" width="6" height="9" fill="#3a2a20"/><path d="M0,-70 L14,-44 L7,-44 L20,-22 L10,-22 L24,-6 L-24,-6 L-10,-22 L-20,-22 L-7,-44 L-14,-44Z" fill="#26403c"/><path d="M0,-70 L7,-57 L2,-55 L-3,-52 L-7,-57Z" fill="${SN}" stroke-width="1.2"/></g>`;
  const peaks=`<path d="M-20,330 L70,200 L130,270 L210,150 L290,260 L350,190 L420,300 V420 H-20Z" fill="#4a4f86"/><path d="M70,200 L86,224 L74,226Z M210,150 L230,180 L216,182Z M350,190 L366,212 L354,214Z" fill="#e8ecf6" stroke-width="1.2"/>`+
   `<g transform="translate(212,152)"><path d="M-12,0 V-10 Q0,-22 12,-10 V0Z" fill="#d8dce8" stroke-width="1.4"/><circle cx="0" cy="-4" r="9" fill="#ffd88a" opacity=".35" stroke="none"/></g>`;
  const path=`<path d="M440,640 L60,560 L360,470 L80,380 L280,300" fill="none" stroke="#d6dbea" stroke-width="28" stroke-linejoin="round"/><path d="M440,640 L60,560 L360,470 L80,380 L280,300" fill="none" stroke="#c4cbe0" stroke-width="2" stroke-dasharray="8 10"/>`;
  const lamps=[[60,560],[360,470],[80,380],[250,520],[200,420]].map(([x,y])=>`<g transform="translate(${x},${y-4})"><circle r="12" fill="#ffd88a" opacity=".35" stroke="none"/><rect x="-2" y="-4" width="4" height="22" fill="#5a4030" stroke-width="1"/><rect x="-5" y="-12" width="10" height="9" rx="2" fill="#ffd88a" stroke-width="1.2"/></g>`).join('');
  const W=(o)=>act(0,0,1,{view:'side',pose:'walk',legs:'walk',mood:1,...o,plain:true});
  const sis=W({top:'coat',shirt:'#5a4a9a',bottom:'pants',pants:'#3d4a5c',boots:'#3d3833',mitts:'#3d3833',hat:HLP,hair:'#3d2a20',hs:3,skin:'#f0c8a0',extra:puffer('side')+lanternX('side')});
  const fol=[['#f0c040',HFB],['#8a2f3a',HPW],['#3f7ac0',HFR]].map(([col,hat],i)=>({col,hat,i}));
  const walkers=`<g transform="translate(250,500) scale(.92)"><g class="wk23">${sis}</g></g>`+fol.map(({col,hat,i})=>`<g transform="translate(${208-i*38},${514+i*12}) scale(.86)"><g class="wk23" style="animation-delay:-${i*.15}s">${W(i===1?{top:'long',shirt:col,bottom:'pants',pants:'#3d3833',boots:'#3d3833',hat,extra:scarf('#f0e0c0')('side')}:{top:'coat',shirt:col,bottom:'pants',pants:'#3d4a5c',boots:'#3d3833',mitts:'#3d3833',hat,extra:puffer('side')})}</g></g>`).join('');
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><style>
.nt23{opacity:0;animation:nt23 4.4s ease-in forwards}@keyframes nt23{0%,10%{opacity:0}70%,100%{opacity:1}}
.st23,.ar23{opacity:0;animation:ar23 4.4s ease-in forwards}@keyframes ar23{0%,40%{opacity:0}90%,100%{opacity:1}}
.cl23{animation:cl23 4.4s linear forwards}@keyframes cl23{from{transform:translate(0,0)}to{transform:translate(-40px,46px)}}
.wk23{animation:wk23 .4s ease-in-out infinite alternate}@keyframes wk23{from{transform:translateY(0)}to{transform:translateY(-4px)}}
</style><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${sky}${peaks}
<g class="cl23"><path d="M-80,300 L480,250 V700 H-80Z" fill="${SN}" stroke="none"/>${path}${lamps}${pine(390,320,.6)}${pine(20,420,.7)}${pine(330,560,.8)}</g>
${walkers}${pine(10,610,1.3)}${pine(400,610,1.3)}</g></svg>`}};

/* ================= 10. 彩蛋：點天文台圓頂 → 圓頂開縫、望遠鏡伸出、流星劃過 ================= */
H.TAPHOOKS[N]=(x,y)=>{const sp=DOME.find(s=>Math.abs(x-s.x)<s.w/2&&y<s.y-110&&y>s.y-s.h);if(!sp)return false;
 const el=document.querySelector('#bg [data-n="'+sp.n+'"]');if(el){el.classList.remove('op23');try{el.getBBox()}catch(_){}el.classList.add('op23');clearTimeout(sp._t);sp._t=setTimeout(()=>el.classList.remove('op23'),4400)}
 try{tone(392,.3,'sine',.03);tone(523,.3,'sine',.03,.3);tone(1568,.5,'sine',.025,1.3);tone(1976,.4,'sine',.02,1.45)}catch(_){}
 toast('天文台圓頂：（轟隆隆⋯圓頂打開一條縫，大望遠鏡伸出來——咻！一顆流星劃過天空！）',3000);return true};
})();

/* ================= 出口：第 22 關冰湖雪祭（引擎「找路發現新關卡」） =================
   levels.js 這一關有 find:{after:22,from:22,hint:[…]}：第 22 關拿到 2 顆星之後，冰雕廣場南端、冰熊雕像旁多了天文社的藍色小攤位（只畫圖、不寫字），提燈的大姊頭上「…」。
   點攤位 → 大姊：「今晚山頂有極光！」→ 大姊提燈沿廣場西邊往北走，畫面跟著她（約 5 秒）→ 廣場北邊的登山步道口，大姊問要不要出發。
   去過之後大姊就在步道口等，直接點步道口也可以出發；再點攤位，畫面會移到步道口。
   點攤位用 TAPHOOKS[22] 包一層（照第 22 關包第 21 關海報的做法）；步道口是 H.EXITS[23]（平常點擊範圍 0，大姊帶到之後才打開）。 */
(function(){
const H=window.TH;if(!H)return;const N=23,FROM=22;const {T,f,OL,act}=H;
const EX={x:648,y:712},BOOTH={x:680,y:1478},W=110,HH=130;
(H.RESERVE[FROM]||(H.RESERVE[FROM]=[])).push([EX.x,EX.y+6,110,140],[BOOTH.x,BOOTH.y+8,130,110]);
const HT=H.HATS23||[];const HLP=HT[5]??-1;
const isBk=v=>v==='back'||v==='bq';
const puffer=v=>`<path d="M-8,-14 Q0,-12.5 8,-14 M-8,-9 Q0,-7.5 8,-9" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1.1"/>`+(v==='front'?`<path d="M0,-19 V-5" stroke="#000" stroke-opacity=".25" stroke-width="1"/>`:'');
const lanternX=v=>{const x=isBk(v)?-12:12;return `<g transform="translate(${x},-4)"><circle r="8" fill="#ffd88a" opacity=".3" stroke="none"/><path d="M0,-9 V-6" stroke-width="1.2"/><rect x="-3.5" y="-6" width="7" height="10" rx="2" fill="#ffd88a" stroke-width="1.2"/><path d="M-3.5,-3 h7" stroke-width=".8"/></g>`};
/* 天文社大姊（使用者選 3B：紫羽絨＋頭燈＋提燈） */
const sister=(dir,view,pose,anim)=>act(0,0,dir,{view,pose,legs:pose==='walk'?'walk':undefined,hat:HLP,hair:'#3d2a20',hs:3,mood:2,top:'coat',bottom:'pants',shirt:'#5a4a9a',pants:'#3d4a5c',boots:'#3d3833',mitts:'#3d3833',skin:'#f0c8a0',extra:puffer(view)+lanternX(view),plain:true},anim);
/* 天文社攤位：深藍星星棚子＋極光海報（不寫字）＋小桌 */
const star=(x,y,k)=>`<path transform="translate(${x},${y}) scale(${k})" d="M0,-5 L1.5,-1.6 5,-1.5 2.3,1 3.1,4.6 0,2.7 -3.1,4.6 -2.3,1 -5,-1.5 -1.5,-1.6Z" fill="#f0c040" stroke="none"/>`;
const booth=`<ellipse cx="2" cy="1" rx="56" ry="7" fill="#7a8a9a" opacity=".14" stroke="none"/><path d="M-46,0 V-74 M46,0 V-74" stroke="${OL}" stroke-width="5"/><path d="M-46,0 V-74 M46,0 V-74" stroke="#8a5a32" stroke-width="3"/>`+
 `<rect x="-42" y="-30" width="84" height="30" fill="#2f3f6a"/><path d="M-42,-30 H42" stroke-width="2"/>`+[[-30,-18],[-8,-12],[16,-20],[32,-10]].map(([x,y])=>star(x,y,.8)).join('')+
 `<path d="M-54,-74 L-46,-96 H46 L54,-74 Q42,-66 30,-74 Q18,-66 6,-74 Q-6,-66 -18,-74 Q-30,-66 -42,-74Z" fill="#2f3f6a"/>`+[[-30,-86],[0,-90],[28,-84]].map(([x,y])=>star(x,y,.9)).join('')+
 `<rect x="-36" y="-66" width="40" height="30" rx="2" fill="#1f2a4f"/><path d="M-34,-56 Q-20,-66 -8,-58 T2,-62 V-54 Q-10,-50 -22,-52 T-34,-48Z" fill="#5fe0a8" opacity=".7" stroke="none"/><path d="M-34,-38 L-22,-48 L-14,-42 L-6,-50 L2,-38Z" fill="#dfe4f2" stroke-width="1"/>`;
/* 步道口：木頭路標（山＋月亮圖示）＋兩盞提燈 */
const trailhead=`<ellipse cx="2" cy="1" rx="40" ry="6" fill="#7a8a9a" opacity=".14" stroke="none"/><path d="M0,2 V-70" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M0,2 V-70" stroke="#a8744a" stroke-width="4.6" stroke-linecap="round"/>`+
 `<path d="M-4,-70 H30 L38,-60 L30,-50 H-4Z" fill="#2f3f6a"/><path d="M2,-52 L10,-62 L16,-56 L22,-64 L30,-52Z" fill="#dfe4f2" stroke-width="1"/><path d="M14,-66 A3,3 0 1 0 17,-61 A2.4,2.4 0 1 1 14,-66Z" fill="#f0d060" stroke="none"/>`+
 [-30,30].map(x=>`<g transform="translate(${x},0)"><circle cy="-30" r="14" fill="#ffd88a" opacity=".35" stroke="none"/><path d="M0,2 V-24" stroke="#5a4030" stroke-width="3"/><rect x="-5" y="-34" width="10" height="11" rx="2" fill="#ffd88a" stroke-width="1.4"/></g>`).join('');
const dots=y=>`<g class="qbob">${H.bubble(0,y,'dots').replace(/r="1\.7"/g,'r="1.75"')}</g>`;
let led=false,busy=false;
const atHead=()=>led||H.isFound(N);
const svg=found=>{const bx=BOOTH.x-EX.x,by=BOOTH.y-EX.y;let g=`<g transform="translate(${bx},${by})">${booth}`;
 if(!busy&&!atHead())g+=T(-6,0,1,sister(1,'fq','stand'))+dots(-80);
 g+=`</g>${trailhead}`;
 if(!busy&&atHead())g+=T(44,4,1,sister(-1,'fq','reach'))+(found?'':T(44,4,1,dots(-74)));
 return `<g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${g}</g>`};
const pv=()=>`<div style="width:220px;height:110px;border-radius:10px;overflow:hidden">${(H.PV23?H.PV23():'').replace('width="120" height="84" viewBox="0 0 120 84"','width="220" height="110" viewBox="0 24 120 60" preserveAspectRatio="xMidYMid slice"')}</div>`;
H.EXITS[N]={x:EX.x,y:EX.y,w:0,h:0,svg,ask:{pv,title:'要跟天文社大姊上山看極光嗎？',
 text:'天文社大姊：今晚的極光一定超級亮！<br>沿著這條步道一路往上，就是<b>極光山頂</b>：天文台、登山小屋、極光營地都在那裡。',again:'天文社大姊：又要上山啦？提燈點好了，跟緊我喔！',
 go:'🏮 跟大姊提燈上山',wait:'之後再說',waitMsg:'天文社大姊：好，我在步道口等你，想上山再來找我！'}};
const E=H.EXITS[N];
const open=()=>{E.w=W;E.h=HH};
const redraw=()=>{try{H.drawExits&&H.drawExits()}catch(_){}};
/* 大姊帶路：從攤位往西、沿廣場西邊一路往北，到步道口 */
const ROUTE=[[BOOTH.x-6,BOOTH.y],[640,1420],[630,1250],[628,1000],[636,800],[EX.x+44,EX.y+4]];
function guide(){const fx=document.getElementById('fx');if(!fx)return false;busy=true;redraw();
 const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('stroke',OL);w.setAttribute('stroke-width','2');w.setAttribute('stroke-linejoin','round');w.setAttribute('stroke-linecap','round');fx.appendChild(w);
 const seg=[];let L=0;for(let i=1;i<ROUTE.length;i++){const[a,b]=ROUTE[i-1],[c,d]=ROUTE[i],l=Math.hypot(c-a,d-b);seg.push([a,b,c,d,l,L]);L+=l}
 const at=k=>{const s=k*L;for(const[a,b,c,d,l,o]of seg)if(s<=o+l){const t=(s-o)/l;return [a+(c-a)*t,b+(d-b)*t,c<a?-1:1,Math.abs(d-b)>Math.abs(c-a)]}const q=seg[seg.length-1];return [q[2],q[3],1,true]};
 /* 往北走：用背面；往西、往東：側面 */
 const art={up:sister(1,'back','walk','step'),l:sister(-1,'side','walk','step'),r:sister(1,'side','walk','step')};let cur='';
 H.toast('天文社大姊：今晚山頂有極光喔！走，我帶你去北邊的登山步道口。',3000);
 try{H.tone(660,.1,'triangle',.04);setTimeout(()=>H.tone(880,.12,'triangle',.04),120)}catch(_){}
 const s0=Math.max(H.view().s,H.scr().base*1.15);try{H.tweenTo(s0,ROUTE[0][0],ROUTE[0][1]-30,600)}catch(_){}
 const t0=performance.now()+500,D=5400;let lastCam=0;
 const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/D)),[x,y,dir,vert]=at(k),key=vert?'up':dir<0?'l':'r';
  if(key!==cur){cur=key;w.innerHTML=art[key]}
  w.setAttribute('transform',`translate(${f(x)},${f(y)})`);
  if(t-lastCam>700&&k<1){lastCam=t;const[nx,ny]=at(Math.min(1,k+.16));try{H.tweenTo(H.view().s,nx,ny-30,760)}catch(_){}}
  if(k<1){requestAnimationFrame(step);return}
  /* 到了：大姊站在步道口，接著問要不要出發 */
  led=true;busy=false;try{w.remove()}catch(_){}open();redraw();
  H.toast('天文社大姊：就是這裡！沿著提燈一路往上走，就到山頂了。',2600);
  setTimeout(()=>{if(H.scene()!==FROM)return;if(H.askExit)H.askExit(N)},900)};
 requestAnimationFrame(step);
 return true}
/* 第 22 關的彩蛋包一層：點攤位 → 大姊帶路（去過之後：畫面移到步道口） */
let wrapped=null;
function wrap(){const cur=H.TAPHOOKS[FROM];if(cur&&cur===wrapped)return;const prev=cur;
 wrapped=(x,y)=>{if(Math.abs(x-BOOTH.x)<=58&&y<=BOOTH.y+8&&y>=BOOTH.y-100&&(H.canFind(N)||H.isFound(N))&&!(H.lock20&&H.lock20(N))){
   if(busy)return true;
   if(atHead()){try{H.tweenTo(H.view().s,EX.x+30,EX.y-40,700)}catch(_){}H.toast('天文社的同學：大姊已經在北邊的登山步道口等你囉！',2400);return true}
   guide();return true}
  return prev?prev(x,y):false};
 H.TAPHOOKS[FROM]=wrapped}
H.NGHOOKS.push(sc=>{led=false;busy=false;if(H.isFound(N))open();else{E.w=0;E.h=0}if(sc===FROM)wrap()});
wrap();
})();
