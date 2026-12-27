/* 奇幻小鎮大搜查．關卡清單 levels.js（一關一行）
   每一關在這裡登記「還沒載入那一關的檔案之前就要知道的東西」：
     n 編號、title 標題、desc 開始畫面說明（desc2：之後關卡的東西混進來時的說明）、file 關卡檔、c 開場鏡頭中心、
     map 冒險地圖的名稱和圖示、next 下一站預告（上一關過關時就會顯示：pv 預覽圖、btn 按鈕文字、had／fresh 說明、ride 過場名稱）。
   其他東西（場景範圍、物件、故事、地圖上的小圖、過場動畫⋯）都寫在 level{n}.js 自己登記。
   秘境：secret:true、home 出發地（出發地載入時會一起載入）、per 每種幾個、pre 先載入的引擎檔。秘境的入口、地圖節點、預告寫在秘境自己的檔案。
   新增關卡：在下面加一行（主線 6、7、8⋯；秘境 102、103⋯）。 */

/* ★★ 尚未開放的關卡（2026-11-20）★★
   把關卡編號寫進下面的清單，那幾關就「完全不存在」：路人「…」不會提到、冒險地圖和下方卡片不會出現、
   過關畫面不會預告、場景裡的入口（例：第 1 關城堡大門的衛兵）也不會出現。
   要開放某一關：把編號從清單拿掉，並把那一關的 level{n}.js 上傳到 GitHub。
   注意：系列關卡要一起處理（例：18 要靠 17 才進得去，開放 18 之前 17 也要開放）。
   自己測試完整版時，改成 const HIDE_LEVELS=[]; 就好。 */
const HIDE_LEVELS=[];
{const add0=addLevel;addLevel=L=>{if(!HIDE_LEVELS.includes(L.n))add0(L)}}

addLevel({n:1,title:'第 1 關．奇幻小鎮',file:'level1.js',c:[900,760],map:{x:120,y:170,ic:'🏰',name:'奇幻小鎮'},
 desc:'城堡山腳下的小鎮藏了 12 種東西，<b>每種各 4 個</b>，共 48 個。',
 desc2:'城堡山腳下的小鎮藏了 12 種東西，每種各 4 個。<b>農莊的雞蛋和蘋果也混進小鎮了！</b>'});
addLevel({n:2,title:'第 2 關．東方農莊',file:'level2.js',c:[2250,880],map:{x:255,y:160,ic:'🌾',name:'東方農莊'},next:{pv:()=>farmPreview(),btn:'搭乾草車出發',had:'乾草車隨時可以出發',fresh:'乾草車已經在路口等你了',ride:'cart'},
 desc:'乾草車載你來到農莊市集：6 種老朋友加上 <b>6 種農莊新東西</b>。'});
addLevel({n:3,title:'第 3 關．雪山溫泉村',file:'level3.js',c:[1360,1562],map:{x:235,y:62,ic:'♨️',name:'雪山溫泉村'},next:{pv:()=>snowPreview(),btn:'搭纜車上山',had:'纜車隨時可以上山',fresh:'纜車已經在山腳等你了',ride:'cable'},
 desc:'纜車載你上山：4 種老朋友加上 <b>8 種雪山新東西</b>。'});
addLevel({n:4,title:'第 4 關．森林古代遺跡',file:'level4.js',c:[1360,1562],map:{x:62,y:92,ic:'🗿',name:'森林古代遺跡'},next:{pv:()=>forestPreview(),btn:'走森林步道出發',had:'森林步道隨時可以出發',fresh:'探險隊已經在森林入口等你了',ride:'trail'},
 desc:'沿著森林步道走進遺跡：2 種老朋友加上 <b>10 種遺跡新東西</b>。'});
addLevel({n:5,title:'第 5 關．海島港口',file:'level5.js',c:[1300,1460],map:{x:250,y:364,ic:'🏝️',name:'海島港口'},next:{pv:()=>islandPreview(),btn:'搭小渡輪出發',had:'小渡輪隨時可以出港',fresh:'小渡輪已經在小鎮港口等你了',ride:'ferry'},
 desc:'搭小渡輪來到海島：2 種老朋友加上 <b>10 種海邊新東西</b>。'});
addLevel({n:6,title:'第 6 關．櫻花林參道',file:'level6.js',pre:'sakura_common.js',c:[1250,1850],map:{x:-40,y:222,ic:'🌸',name:'櫻花參道',west:true},next:{pv:()=>sakuraPreview(),btn:'搭渡輪轉小火車出發',had:'小火車隨時可以出發',fresh:'小火車已經在小鎮港口等你了',ride:'train'},
 desc:'小火車載你來到櫻花山腳：2 種老朋友加上 <b>10 種櫻花新東西</b>。'});
addLevel({n:7,title:'第 7 關．溫泉老街',file:'level7.js',pre:'sakura_common.js',c:[1300,2050],map:{x:-96,y:198,ic:'♨️',name:'溫泉老街'},next:{pv:()=>onsenPreview(),btn:'走石階上山',had:'石階隨時可以上山',fresh:'參道盡頭的石階就在前面',ride:'stairs'},
 desc:'沿著石階爬上半山：2 種老朋友加上 <b>10 種溫泉街的新東西</b>。'});
addLevel({n:8,title:'第 8 關．竹林神社',file:'level8.js',pre:'sakura_common.js',c:[1250,1950],map:{x:-40,y:176,ic:'⛩️',name:'竹林神社'},next:{pv:()=>bambooPreview(),btn:'走進竹林步道',had:'竹林步道隨時可以走進去',fresh:'竹林小徑就在鳥居後面等你',ride:'bamboo'},
 desc:'穿過鳥居走進竹林深處：2 種老朋友加上 <b>10 種神社的新東西</b>。'});
addLevel({n:9,title:'第 9 關．天守閣山城',file:'level9.js',pre:'sakura_common.js',c:[1250,2050],map:{x:-96,y:154,ic:'🏯',name:'天守閣'},next:{pv:()=>castlePreview(),btn:'走上登城石階',had:'登城石階隨時可以走上去',fresh:'登城石階就在竹林神社的盡頭等你',ride:'castle'},
 desc:'沿著石階登上山頂的天守閣：2 種老朋友加上 <b>10 種山城的新東西</b>，還有一群表演的武士。'});
addLevel({n:101,secret:true,home:5,per:3,title:'海上秘境．復活島',pre:'secret.js',file:'level101.js',c:[1380,330],
 hint:['聽說海島港口外的海上，有時候會冒出一排黑黑的巨人影子⋯','海島港口那個拿望遠鏡的孩子說，東南邊的海上有座住著石頭巨人的島！','老漁夫說，海島港口東南的海平線上，偶爾會浮出一排巨人的黑影。只要有人在它們消失前看清楚，海上就會為他指出一條路⋯']});
/* 2026-11-21 秘境：樹籬迷宮（入口在第 18 關宮廷院西邊高綠籬牆的小缺口，宮廷院 2 星後小男孩會探頭；過場 RIDES.maze102；全部寫在 level102.js） */
addLevel({n:102,secret:true,home:18,needStars:2,per:3,title:'秘境．樹籬迷宮',pre:'secret.js',file:'level102.js',c:[1390,2170],map:{x:100,y:198,ic:'🌿',name:'樹籬迷宮'},next:{btn:'鑽進樹籬迷宮',had:'綠籬牆的小缺口隨時可以鑽進去',fresh:'小男孩在綠籬的小缺口等你',ride:'maze102'},
 hint:['宮廷院西邊那面高高的綠籬牆，偶爾會沙沙作響⋯好像有人躲在裡面？','聽說宮廷院西邊的綠籬牆後面，藏著一座走不出來的迷宮！','宮廷院西邊的綠籬，底下好像被誰鑽出一個小洞⋯我還沒空補呢。']});
/* 2026-12-03 秘境：月夜屋頂（入口在第 25 關忍者學校校舍前、升旗台旁的「夜間特訓」告示，忍者學校 2 星後才貼出來；過場 RIDES.moon103；全部寫在 level103.js） */
addLevel({n:103,secret:true,home:25,needStars:2,per:3,title:'秘境．月夜屋頂',pre:'secret.js',file:'level103.js',c:[1290,2540],map:{x:-110,y:96,ic:'🌙',name:'月夜屋頂'},next:{btn:'跳上月夜屋頂',had:'忍者學校的夜間特訓告示隨時都在',fresh:'忍者學校升旗台旁貼出了夜間特訓的告示',ride:'moon103'},
 hint:['忍者學校升旗台旁邊，最近貼了一張深藍色的紙，上面只畫著月亮和屋頂⋯','聽說忍者學校的老師，滿月的晚上會帶學生去山下城下町的屋頂特訓！','想看月夜的屋頂嗎？忍者學校校舍前面，好像貼了一張畫著夜空的告示。']});
/* 2026-12-25 秘境：月光魔毯（阿拉丁系列番外；入口在第 42 關新燈換舊燈的王宮牆腳，流蘇會自己動的地毯，42 2 星後出現；過場 RIDES.rug104；全部寫在 level104.js） */
addLevel({n:104,secret:true,home:42,needStars:2,per:3,title:'秘境．月光魔毯',pre:'secret.js',file:'level104.js',c:[300,1660],map:{x:-60,y:340,ic:'🌕',name:'月光魔毯'},next:{btn:'坐上魔毯',had:'王宮牆腳的地毯隨時可以帶你們飛',fresh:'新燈換舊燈的王宮牆腳，有塊地毯好像在動',ride:'rug104'},
 hint:['聽說新燈換舊燈的慶典散場後，王宮那邊有塊布沒有風也在飄⋯','聽說新燈換舊燈那天晚上，從天上看湖，月亮有兩個呢。','新燈換舊燈北邊的王宮牆腳下，晚上好像還很熱鬧。']});
/* 2026-11-24 室內小關卡：沉船酒館（港口海盜酒館試做關，PRD《奇幻小鎮大搜查-酒吧PRD》）。room:true＝用 room.js 的點單圖卡玩法，控制器登記在 SECRETS[201]。
   入口在第 5 關西南小島的沙灘（小服務生＋提燈小船，寫在 level201.js 最後），過場 RIDES.boat201。 */
addLevel({n:201,secret:true,room:true,home:5,needStars:2,per:3,title:'沉船酒館',pre:'room.js',file:'level201.js',c:[990,620],
 cond:()=>isFound(14)||isFound(16),   /* 去過綠島或海底世界，而且海島港口 2 星，才有路人提、入口才出現 */
 next:{btn:'搭提燈小船出發',had:'提燈小船隨時可以出發',fresh:'小服務生提著燈在沙灘等你',ride:'boat201'},
 hint:['聽說海島港口西南邊的海上，有一艘擱淺的舊海盜船，晚上窗戶都會亮燈⋯','西南邊那座有茅屋的小島，沙灘上常常有個提著燈的小服務生在等客人。','那艘沉船後來改成酒館了！聽說調酒師會把故事調進杯子裡。']});

/* 2026-11-25 室內小關卡：晚宴後廚（room.js 第二間）。入口在第 20 關奇幻晚宴後廚西南角的小木門（女主廚擦汗，寫在 level202.js 最後），過場 RIDES.kitchen202。 */
addLevel({n:202,secret:true,room:true,home:20,needStars:2,per:3,title:'晚宴後廚',pre:'room.js',file:'level202.js',c:[990,620],
 next:{btn:'跟主廚進後廚',had:'後廚的小門隨時開著',fresh:'女主廚在後廚的小門口擦汗',ride:'kitchen202'},
 hint:['後廚西南角，洗碗盆旁邊那扇小門後面，是主廚自己的小廚房喔！','主廚剛剛又在小門口擦汗⋯她說今晚的單子多到做不完！','聽說主廚在找幫手！奇幻晚宴後廚的西南角，好像有一扇小門。']});

/* ---- 下一站預告圖（120×84） ---- */
const farmPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#f6efe0"/><path d="M0,52 Q30,38 60,48 Q90,36 120,46 V84 H0Z" fill="#a3ad66"/><rect y="60" width="120" height="24" fill="#d9c06a"/><path d="M0,60 H120" stroke="#2b2420" stroke-width="1.6"/><g transform="translate(44,58)"><path d="M-20,0 V-20 L-12,-30 L0,-35 L12,-30 L20,-20 V0Z" fill="#b14d27" stroke="#2b2420" stroke-width="2"/><path d="M-7,0 V-15 H7 V0 M-7,-15 L7,0 M7,-15 L-7,0" stroke="#fffaf0" stroke-width="1.6" fill="#7a3e2a"/></g><g transform="translate(78,58)"><path d="M-7,0 V-34 Q0,-42 7,-34 V0Z" fill="#c6ccc2" stroke="#2b2420" stroke-width="2"/></g><g transform="translate(98,58)"><path d="M-6,0 L-4,-26 L4,-26 L6,0Z" fill="#e2dccb" stroke="#2b2420" stroke-width="1.6"/><path d="M0,-28 l-12,-9 M0,-28 l12,-9 M0,-28 l-9,12 M0,-28 l9,12" stroke="#2b2420" stroke-width="2.4"/></g></svg>`;
const snowPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#e6eef0"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,56 L26,22 L44,40 L66,12 L90,38 L120,24 V84 H0Z" fill="#dfe7ea"/><path d="M19,31 L26,22 L33,31 L29,29 L26,33 L22,29Z M58,23 L66,12 L74,23 L70,21 L66,25 L62,21Z" fill="#fbf9f3"/><path d="M0,62 Q40,52 80,60 T120,58 V84 H0Z" fill="#f7f5ef"/><path d="M10,84 L112,6" fill="none" stroke-width="1.2"/><g transform="translate(70,38)"><path d="M0,0 V6" fill="none"/><path d="M-8,6 H8 L9,18 Q0,21 -9,18Z" fill="#c4473c"/><rect x="-6" y="8" width="5" height="5" fill="#d6ecf0" stroke-width="1"/><rect x="1" y="8" width="5" height="5" fill="#d6ecf0" stroke-width="1"/></g><g transform="translate(30,72)"><rect x="-12" y="-14" width="24" height="14" fill="#c99a6a"/><path d="M-16,-14 L0,-26 L16,-14Z" fill="#fbf9f3"/></g><ellipse cx="88" cy="72" rx="16" ry="6" fill="#9fd3cf"/></g><g fill="#fff" opacity=".85"><circle cx="84" cy="62" r="5"/><circle cx="92" cy="58" r="6"/></g></svg>`;
const islandPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#dcecef"/><rect y="40" width="120" height="44" fill="#7cc0cc"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M40,52 Q70,30 104,52Z" fill="#ecd9a8"/><path d="M52,46 Q72,36 94,46Z" fill="#a9b768" stroke="none"/><path d="M86,46 L88,22 L93,22 L95,46Z" fill="#fbf9f3"/><path d="M87,30 h7 M87,38 h8" stroke="#d8413a" stroke-width="2.6"/><path d="M86,22 L90.5,15 L95,22Z" fill="#d8413a"/><path d="M62,46 Q60,34 66,26" fill="none"/><path d="M66,26 q-8,-2 -11,3 q6,0 11,-3Z M66,26 q8,-2 11,3 q-6,0 -11,-3Z" fill="#5f8a3a" stroke-width="1.1"/><path d="M10,66 L40,66 L36,72 L14,72Z" fill="#3b5a8a"/><rect x="16" y="58" width="20" height="8" fill="#fbf9f3"/><path d="M24,58 v-5 h4 v5" fill="#d8413a"/></g><path d="M4,76 q6,-3 12,0 q6,3 12,0 M50,70 q6,-3 12,0 q6,3 12,0 M86,76 q6,-3 12,0 q6,3 12,0" fill="none" stroke="#e8f6f6" stroke-width="1.8"/></svg>`;
const forestPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#e8eadb"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,50 Q20,30 40,44 Q60,26 80,40 Q100,28 120,42 V84 H0Z" fill="#7f8f52"/><path d="M38,72 L44,50 L76,50 L82,72Z" fill="#b9ab8c"/><path d="M46,50 L50,38 L70,38 L74,50Z" fill="#c6b99a"/><path d="M53,38 L56,30 L64,30 L67,38Z" fill="#b9ab8c"/><rect x="57" y="62" width="6" height="10" fill="#3d3833"/><path d="M0,84 V70 Q30,62 60,74 T120,70 V84Z" fill="#8a9658"/><path d="M44,52 q3,8 -1,14 M76,52 q-3,9 1,14" fill="none" stroke="#5f7a3f" stroke-width="2"/></g><g fill="#5f7a3f" stroke="#2b2420" stroke-width="1.3"><path d="M8,70 L16,40 L24,70Z"/><path d="M96,70 L105,36 L114,70Z"/></g><path d="M20,84 Q40,74 58,76" fill="none" stroke="#a8461f" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/></svg>`;
const sakuraPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#e9eef6"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,50 Q30,34 60,46 Q90,32 120,46 V84 H0Z" fill="#bdd890"/><path d="M0,62 H120 V84 H0Z" fill="#cdbf9a"/><path d="M0,70 H120 M0,77 H120" fill="none" stroke="#6f6a60" stroke-width="1.4"/><g fill="#f7c4d3"><circle cx="16" cy="40" r="10"/><circle cx="26" cy="36" r="9"/><circle cx="96" cy="38" r="10"/><circle cx="106" cy="42" r="8"/></g><path d="M16,50 v-6 M96,48 v-6" fill="none"/><g transform="translate(60,56)"><path d="M-12,0 V-22 M12,0 V-22" fill="none" stroke-width="3" stroke="#d8413a"/><path d="M-16,-22 H16 M-18,-27 Q0,-23 18,-27" fill="none" stroke="#d8413a" stroke-width="3"/></g><g transform="translate(60,74)"><rect x="-24" y="-9" width="26" height="8" rx="2" fill="#f4ecd8"/><rect x="2" y="-9" width="14" height="8" rx="2" fill="#4f7fb0"/><circle cx="-16" cy="0" r="2.6" fill="#4a4f5c"/><circle cx="-6" cy="0" r="2.6" fill="#4a4f5c"/><circle cx="10" cy="0" r="2.6" fill="#4a4f5c"/></g></g></svg>`;
const onsenPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#dcebf6"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,52 Q30,38 60,48 Q90,36 120,48 V84 H0Z" fill="#bdd890"/><path d="M0,62 H120 V84 H0Z" fill="#e2dccd"/><g><rect x="14" y="38" width="26" height="16" fill="#f1e8d2"/><path d="M10,38 L27,26 L44,38Z" fill="#6f7088"/><rect x="74" y="34" width="30" height="20" fill="#efe4cb"/><path d="M70,34 L89,20 L108,34Z" fill="#6f7088"/></g><g fill="#fff" stroke-width="1"><circle cx="30" cy="20" r="4"/><circle cx="36" cy="14" r="5"/><circle cx="92" cy="14" r="4.4"/></g><g fill="#d8413a"><ellipse cx="50" cy="48" rx="3" ry="4"/><ellipse cx="60" cy="50" rx="3" ry="4"/><ellipse cx="70" cy="48" rx="3" ry="4"/></g><path d="M44,84 L54,58 H66 L76,84Z" fill="#c9c3b3"/><path d="M45.5,80 H74.5" fill="none" stroke-width="1"/><path d="M47.1,76 H72.9" fill="none" stroke-width="1"/><path d="M48.6,72 H71.4" fill="none" stroke-width="1"/><path d="M50.2,68 H69.8" fill="none" stroke-width="1"/><path d="M51.7,64 H68.3" fill="none" stroke-width="1"/><path d="M53.2,60 H66.8" fill="none" stroke-width="1"/><g fill="#d8413a"><rect x="49" y="56" width="3" height="16"/><rect x="68" y="56" width="3" height="16"/><rect x="46" y="58" width="28" height="3"/></g><path d="M43,55 Q60,51 77,55 L76,58 Q60,54 44,58Z" fill="#2b2420"/></g></svg>`;
const bambooPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#e6eeea"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,56 Q30,44 60,52 Q90,42 120,52 V84 H0Z" fill="#a9c47e"/><path d="M0,68 H120 V84 H0Z" fill="#d9c79a"/><g fill="#8fb05a"><rect x="8" y="20" width="7" height="48" rx="3"/><rect x="20" y="12" width="7" height="56" rx="3"/><rect x="94" y="16" width="7" height="52" rx="3"/><rect x="106" y="24" width="7" height="44" rx="3"/></g><path d="M12,36 H15 M24,28 H27 M97,34 H100 M109,40 H112" stroke-width="1" fill="none"/><g transform="translate(60,70)"><path d="M-14,0 V-30 M14,0 V-30" fill="none" stroke="#d8413a" stroke-width="4"/><path d="M-20,-30 H20 M-22,-36 Q0,-32 22,-36" fill="none" stroke="#d8413a" stroke-width="4"/></g></g><g fill="#fff" opacity=".6"><circle cx="40" cy="50" r="7"/><circle cx="50" cy="46" r="9"/><circle cx="62" cy="50" r="6"/><circle cx="84" cy="58" r="6"/><circle cx="93" cy="55" r="8"/></g></svg>`;
/* 第 10 關高山滑雪場（原本暫時編號 902，2026-11-12 接上）：從雪山溫泉村搭包廂纜車往上、穿過雲（過場 RIDES.gondola 在 level10.js） */
const desertPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#f8e6bd"/><circle cx="96" cy="18" r="10" fill="#fdf0c0"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,52 Q24,34 48,48 Q76,32 120,50 V84 H0Z" fill="#efd7a0"/><path d="M0,64 Q30,50 64,62 Q92,54 120,64 V84 H0Z" fill="#e8cb92"/><path d="M84,40 L98,24 L112,40Z" fill="#e3c68a" stroke-width="1.2"/><path d="M30,66 Q33,52 31,42" fill="none" stroke="#a8794a" stroke-width="3"/><path d="M31,42 q-9,-4 -12,3 M31,42 q9,-4 12,3 M31,42 q-3,-9 1,-11" fill="none" stroke="#5f8e3e" stroke-width="2.6" stroke-linecap="round"/><g transform="translate(76,74)"><path d="M-12,-14 L-12,0 M-5,-14 L-5,0 M6,-14 L6,0 M12,-14 L12,0" fill="none" stroke-width="2"/><path d="M-14,-14 Q-8,-26 0,-18 Q10,-22 14,-14 Z" fill="#d6aa66"/><path d="M-12,-18 Q-18,-24 -16,-30" fill="none" stroke-width="2.4"/></g></g></svg>`;
const slidePreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#f8e6bd"/><circle cx="98" cy="16" r="9" fill="#fdf0c0"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M70,36 L86,18 L102,36Z" fill="#e3c68a" stroke-width="1.2"/><path d="M0,84 Q22,40 60,30 Q96,40 120,84Z" fill="#f4dfa8"/><path d="M60,30 Q96,40 120,84 H92Z" fill="#dcbc7e" stroke="none"/><path d="M52,36 Q42,58 30,80 M66,34 Q70,56 80,80" fill="none" stroke="#cfa860" stroke-width="6"/><path d="M52,36 Q42,58 30,80 M66,34 Q70,56 80,80" fill="none" stroke="#f9ebc6" stroke-width="3"/><g transform="translate(46,56) rotate(-12)"><rect x="-9" y="-2" width="18" height="4.4" rx="2.2" fill="#c98a4a"/><circle cx="0" cy="-7" r="4.4" fill="#e8c48a"/><path d="M-4,-3 L4,-3 L3,-11 L-3,-11Z" fill="#c4573a" stroke-width="1.2"/></g></g></svg>`;
const skiPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#bcdcf0"/><circle cx="100" cy="16" r="9" fill="#f5d27a"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,44 L30,12 L52,30 L74,6 L120,40 V84 H0Z" fill="#fbf9f3"/><path d="M74,6 L120,40 V50 L80,30Z" fill="#dfe7ea" stroke="none"/><path d="M72,10 Q60,26 70,34 Q80,42 66,52" fill="none" stroke="#9fb1b8" stroke-width="2" stroke-dasharray="4 3"/>${[[18,44],[30,40],[96,46],[108,42]].map(([x,y])=>`<g transform="translate(${x},${y})"><rect x="-1.5" y="-3" width="3" height="4" fill="#5a4a3e"/><path d="M0,-17 C5,-14 7,-8 6,-3 Q0,-1 -6,-3 C-7,-8 -5,-14 0,-17Z" fill="#f4f7f8" stroke-width="1.1"/></g>`).join('')}</g><g fill="#fff" stroke="#b9c8d0" stroke-width="1.3"><circle cx="8" cy="64" r="9"/><circle cx="22" cy="60" r="11"/><circle cx="38" cy="64" r="9"/><circle cx="84" cy="66" r="9"/><circle cx="98" cy="61" r="11"/><circle cx="114" cy="65" r="9"/></g><rect y="66" width="120" height="18" fill="#fff"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M18,84 L96,14" fill="none" stroke-width="1.2"/><g transform="translate(58,42)"><rect x="-3" y="-2" width="6" height="3" fill="#7d868c"/><path d="M0,1 V6" fill="none" stroke-width="1.6"/><rect x="-10" y="6" width="20" height="18" rx="5" fill="#c4473c"/><rect x="-8" y="9" width="16" height="7" rx="2" fill="#d6ecf0" stroke-width="1"/></g></g></svg>`;
addLevel({n:10,title:'第 10 關．高山滑雪場',file:'level10.js',c:[1350,1560],map:{x:240,y:42,ic:'⛷️',name:'高山滑雪場'},next:{pv:()=>skiPreview(),btn:'回溫泉村搭包廂纜車',had:'包廂纜車隨時可以上山',fresh:'包廂纜車已經在雪山溫泉村等你了',ride:'gondola'},desc:'從溫泉村搭包廂纜車穿過雲，來到山頂滑雪場：2 種老朋友加上 <b>10 種滑雪場新東西</b>。'});
addLevel({n:11,title:'沙漠綠洲市集',file:'level11.js',c:[1250,1240],
 find:{after:10,from:1,hint:['聽說小鎮西南邊的沙灘路口，來了一支駱駝商隊！','西南方的沙漠來了商人，帶了好多香料和地毯⋯','昨天看到駱駝耶！往小鎮的西南邊走過去了。']},
 map:{x:-38,y:362,ic:'🐪',name:'沙漠綠洲市集'},next:{pv:()=>desertPreview(),btn:'跟商隊出發',had:'商隊隨時可以出發',fresh:'商隊在小鎮西南路口等你',ride:'caravan11'},
 desc:'跟著商隊走進沙漠綠洲：2 種老朋友加上 <b>10 種沙漠市集新東西</b>。'});
const castlePreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#cfe6f5"/><g fill="#fff" opacity=".8"><circle cx="14" cy="50" r="9"/><circle cx="26" cy="46" r="11"/><circle cx="100" cy="52" r="10"/><circle cx="110" cy="48" r="8"/></g><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,60 H120 V84 H0Z" fill="#efe6d0"/><path d="M14,60 L20,44 H100 L106,60Z" fill="#a9a79c"/><rect x="36" y="30" width="48" height="14" fill="#f6f1e4"/><path d="M30,32 Q60,22 90,32 Q60,36 30,32Z" fill="#454a5a"/><rect x="44" y="18" width="32" height="12" fill="#f6f1e4"/><path d="M38,20 Q60,12 82,20 Q60,23 38,20Z" fill="#454a5a"/><path d="M52,12 L60,3 L68,12Z" fill="#454a5a"/><path d="M52,10 q-4,-3 -2,-7 M68,10 q4,-3 2,-7" fill="none" stroke="#f0c040" stroke-width="2"/><path d="M50,84 L56,60 H64 L70,84Z" fill="#d9d2c0"/></g></svg>`;
addLevel({n:12,title:'沙丘滑沙場',file:'level12.js',c:[1250,1650],
 find:{after:11,from:11,hint:['綠洲市集西北邊那座大沙丘，有小孩在上面玩滑沙！','聽說沙漠裡有個滑沙場，從綠洲往西北爬上大沙丘就到了。','我看到綠洲西北邊的沙丘頂有人抱著板子，好像在等人一起玩？']},
 map:{x:-118,y:346,ic:'🏂',name:'沙丘滑沙場',west:true},next:{pv:()=>slidePreview(),btn:'爬上大沙丘滑沙',had:'大沙丘上的滑沙板還在等你',fresh:'綠洲西北邊的大沙丘頂有人在邀你滑沙',ride:'slide12'},
 desc:'抱著滑沙板衝下大沙丘：2 種老朋友加上 <b>10 種滑沙場新東西</b>。'});
const pyramidPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#f8e6bd"/><circle cx="100" cy="16" r="9" fill="#fdf0c0"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M10,56 L30,34 L50,56Z" fill="#e8cf98" stroke-width="1.2"/><path d="M34,60 L72,10 L110,60Z" fill="#ecd49e"/><path d="M72,10 L110,60 H86Z" fill="#d3b274" stroke="none"/><path d="M0,60 Q30,50 60,58 T120,56 V84 H0Z" fill="#e8cb92"/><path d="M0,72 Q40,64 80,72 T120,70 V84 H0Z" fill="#dcba78"/><g transform="translate(34,76)"><path d="M-12,-14 L-12,0 M-5,-14 L-5,0 M6,-14 L6,0 M12,-14 L12,0" fill="none" stroke-width="2"/><path d="M-14,-14 Q-8,-26 0,-18 Q10,-22 14,-14 Z" fill="#d6aa66"/><path d="M-12,-18 Q-18,-24 -16,-30" fill="none" stroke-width="2.4"/></g></g></svg>`;
addLevel({n:13,title:'金字塔',file:'level13.js',c:[1250,1650],
 find:{after:12,from:12,hint:['滑沙場最北邊的沙地，有支商隊正要往金字塔那邊走！','聽說沙漠的最北邊有座大金字塔，從滑沙場往北走就會遇到去那裡的商隊。','我在滑沙場看到遠方的金字塔了，北邊有駱駝隊在等人同行呢！']},
 map:{x:-95,y:306,ic:'🔺',name:'金字塔',west:true},next:{pv:()=>pyramidPreview(),btn:'跟商隊去金字塔',had:'商隊隨時可以出發',fresh:'滑沙場北邊的商隊要去金字塔',ride:'pyramid13'},
 desc:'走進考古營地和金字塔入口：2 種老朋友加上 <b>10 種金字塔新東西</b>。'});
const greenPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#bfe6ef"/><circle cx="100" cy="16" r="9" fill="#fdf0c0"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M0,46 H120 V84 H0Z" fill="#6fbcc9" stroke="none"/><ellipse cx="60" cy="48" rx="46" ry="7" fill="#efe0a8"/><path d="M22,46 Q34,22 54,28 Q66,10 84,28 Q94,30 98,46Z" fill="#7fae5a"/><path d="M82,46 L84,18 H90 L92,46Z" fill="#fffdf4"/><path d="M82.6,30 H91.4 L91.6,25 H82.4Z" fill="#2f7a88" stroke="none"/><path d="M82,18 L87,10 L92,18Z" fill="#2f7a88"/><g transform="translate(34,44)"><path d="M0,6 Q-3,-6 2,-14" fill="none"/><path d="M2,-14 q-9,-2 -11,4 M2,-14 q8,-5 13,2 M2,-14 q-3,-7 -9,-6" fill="#5f9a3a"/></g><path d="M0,60 q8,-4 16,0 q8,4 16,0 M80,70 q8,-4 16,0 q8,4 16,0" fill="none" stroke="#c4eee6" stroke-width="2"/><g transform="translate(24,64)"><path d="M-14,-4 Q-12,4 -4,5 H12 Q20,4 24,-6Z" fill="#fbf9f2"/><path d="M-13,-1 Q-11,2 -4,2 H12 Q18,2 22,-2" fill="none" stroke="#2f7fa8" stroke-width="2.4"/></g></g></svg>`;
addLevel({n:14,title:'綠島',file:'level14.js',c:[1250,1780],
 find:{after:5,from:5,hint:['海島港口的水上屋旁邊，停了一艘小艇，聽說可以開去很遠的外海小島！','水上屋那邊有位潛水教練，說外海有座綠色的小島，島上有梅花鹿和白色燈塔。','你有看過水上屋旁邊的小艇嗎？教練說要帶人出海去浮潛耶。']},
 map:{x:405,y:335,ic:'🏝️',name:'綠島',east:true},next:{pv:()=>greenPreview(),btn:'坐小艇去綠島',had:'小艇隨時可以出海',fresh:'水上屋旁邊的小艇在等你',ride:'boat14'},
 desc:'坐小艇出海到綠島：2 種老朋友加上 <b>10 種綠島新東西</b>。'});
const cavePreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#4a3c36"/><path d="M0,0 L60,30 L120,0Z" fill="#3e322d"/><circle cx="60" cy="30" r="22" fill="#ffcf7a" opacity=".4"/><circle cx="60" cy="30" r="9" fill="#fff4d0"/><g stroke="#2b2420" stroke-width="1.3" stroke-linejoin="round">${[0,1,2,3].map(k=>{const a=64/Math.pow(1.4,k),b=64/Math.pow(1.4,k+1);return `<path d="M${(60-.9*a).toFixed(1)},${(30+.84*a).toFixed(1)} H${(60+.9*a).toFixed(1)} L${(60+.9*b).toFixed(1)},${(30+.84*b).toFixed(1)} H${(60-.9*b).toFixed(1)}Z" fill="${k%2?'#b8ab9a':'#cfc3b0'}"/>`}).join('')}<path d="M14,40 l4,-14 l4,14Z M98,42 l4,-16 l4,16Z" fill="#c9a6f0"/><path d="M20,22 H30 L29,34 H21Z M90,22 H100 L99,34 H91Z" fill="#ffd970"/></g><circle cx="52" cy="54" r="6" fill="#fff" opacity=".6"/><circle cx="68" cy="50" r="8" fill="#fff" opacity=".5"/></svg>`;
addLevel({n:15,title:'地熱洞窟',file:'level15.js',c:[1250,1820],
 find:{after:10,from:3,hint:['雪山溫泉村的溫泉平台東邊，好像多了一個冒蒸氣的洞口！','聽說溫泉底下有一個好大的洞窟，地質學家姊姊就在溫泉旁邊的洞口等人。','溫泉東邊的石頭堆裡一直有暖暖的光透出來⋯是不是有路通到地底下？']},
 map:{x:292,y:68,ic:'🕯️',name:'地熱洞窟'},next:{pv:()=>cavePreview(),btn:'順著石階走下去',had:'石階隨時可以走下去',fresh:'溫泉邊洞口的地質學家在等你',ride:'stairs15'},
 desc:'從溫泉邊洞口走進地底：2 種老朋友加上 <b>10 種地熱洞窟新東西</b>。'});
const seaPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><defs><linearGradient id="sp16" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6fc4d8"/><stop offset="1" stop-color="#1e5676"/></linearGradient></defs><rect width="120" height="84" fill="url(#sp16)"/><path d="M14,0 L26,0 L44,84 L28,84Z M70,0 L80,0 L98,84 L84,84Z" fill="#fff" opacity=".14"/><path d="M0,72 Q30,66 60,71 Q90,76 120,68 V84 H0Z" fill="#d6cba0" stroke="#2b2420" stroke-width="1.4"/><path d="M60,0 V30" stroke="#3d3833" stroke-width="1.4"/><g stroke="#2b2420" stroke-width="1.4"><path d="M46,70 V52 Q46,32 60,32 Q74,32 74,52 V70Z" fill="#c8743a"/><circle cx="60" cy="52" r="8" fill="#9fd8e6" stroke="#e8c050" stroke-width="2.4"/><rect x="44" y="66" width="32" height="5" rx="1.5" fill="#5a4a42"/></g><g fill="#f5c040" stroke="#2b2420" stroke-width="1"><path d="M16,40 q5,-4 10,0 q-5,4 -10,0Z M16,40 l-3,-3 v6Z"/><path d="M26,48 q5,-4 10,0 q-5,4 -10,0Z M26,48 l-3,-3 v6Z"/></g><circle cx="88" cy="30" r="3" fill="#e8fbff"/><circle cx="94" cy="20" r="2.2" fill="#e8fbff"/></svg>`;
addLevel({n:16,title:'海底世界',file:'level16.js',c:[1250,1820],
 find:{after:10,from:5,hint:['海島港口的燈塔很神奇喔，聽說有人去點它一下，光就會轉向什麼地方⋯','南邊外海那艘紅色打撈船的船長，只認燈塔的信號——燈塔的光沒照到他，他理都不理人。','燈塔的光照到哪裡，哪裡就有新的冒險在等你。']},
 map:{x:150,y:410,ic:'🤿',name:'海底世界'},next:{pv:()=>seaPreview(),btn:'坐潛水鐘沉下去',had:'潛水鐘隨時可以再沉下去',fresh:'燈塔照到的打撈船船長在等你',ride:'bell16'},
 desc:'坐潛水鐘沉到海底：2 種老朋友加上 <b>10 種海底新東西</b>。'});
/* 2026-11-21w 使用者：奇幻小鎮的明信片也畫一張，風格和其他預告圖一樣（遠山、北邊石階上的城堡、小鎮屋頂、河、廣場噴水池） */
const townPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#e2eef0"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round">`+
 `<path d="M0,34 L18,16 L34,30 L50,12 L68,30 L86,14 L104,30 L120,20 V44 H0Z" fill="#b3b8b2"/><path d="M50,12 L44,18 L48,18 L50,15 L53,19 L56,18Z M86,14 L80,20 L84,20 L86,17 L89,21 L92,20Z" fill="#fbf7ef" stroke-width="1"/>`+
 `<path d="M0,40 Q30,32 60,38 T120,36 V84 H0Z" fill="#a9c46a"/>`+
 `<path d="M44,40 V22 H76 V40Z" fill="#ece2cb"/><path d="M66,40 V22 H76 V40Z" fill="#d3c6a8" stroke="none"/><path d="M44,22 v-3 h4 v3 h4 v-3 h4 v3 h4 v-3 h4 v3 h4 v-3 h4 v3 h4 v-3" fill="#ece2cb" stroke-width="1.1"/>`+
 `<path d="M41,40 V18 H49 V40Z M71,40 V18 H79 V40Z" fill="#ece2cb"/><path d="M39,18 L45,7 L51,18Z M69,18 L75,7 L81,18Z" fill="#c4572f"/><path d="M54,40 V12 H66 V40Z" fill="#ece2cb"/><path d="M52,12 L60,-1 L68,12Z" fill="#5c6f96"/>`+
 `<path d="M60,-1 v-6" stroke-width="1"/><path d="M60,-7 l6,2 l-6,2Z" fill="#f5c842" stroke-width=".8"/><path d="M56,40 V32 Q60,27 64,32 V40Z" fill="#7a4e32"/><rect x="58.6" y="17" width="2.8" height="4" rx="1.4" fill="#2b2420" stroke="none"/>`+
 `<path d="M54,40 L50,52 H70 L66,40Z" fill="#d6cbb0"/><path d="M51,46 H69 M50.5,49 H69.5" stroke-width=".8"/>`+
 `<path d="M98,84 Q92,66 102,52 Q108,44 104,38" fill="none" stroke="#7cb4bc" stroke-width="7" stroke-linecap="round"/>`+
 [[12,62,'#c4572f'],[26,58,'#5c6f96'],[22,74,'#d8a040'],[38,68,'#c4572f'],[80,64,'#d8a040'],[88,76,'#5c6f96'],[8,80,'#5c6f96']].map(([x,y,c])=>`<path d="M${x-7},${y} V${y-8} H${x+7} V${y}Z" fill="#f3ead6"/><path d="M${x-9},${y-8} L${x},${y-15} L${x+9},${y-8}Z" fill="${c}"/><rect x="${x-1.5}" y="${y-5}" width="3" height="5" fill="#2b2420" stroke="none"/>`).join('')+
 `<ellipse cx="60" cy="70" rx="13" ry="5" fill="#d6cbb0"/><ellipse cx="60" cy="68" rx="7" ry="2.6" fill="#9fd0e0"/><path d="M60,68 v-6 M60,62 q-3,-3 -5,1 M60,62 q3,-3 5,1" fill="none" stroke="#7cb4bc" stroke-width="1.2"/>`+
 `<path d="M33,40 v4 M33,30 l-5,10 h10Z M110,52 v4 M110,42 l-5,10 h10Z" fill="#6f9a4a" stroke-width="1.1"/>`+
 `</g></svg>`;
CARDPV[1]=townPreview;
const gatePreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#e2eef0"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,58 V26 H120 V58Z" fill="#d6cbb0"/><path d="M40,58 V12 H80 V58Z" fill="#e8ddc2"/><path d="M36,12 L60,-2 L84,12Z" fill="#5c6f96"/><path d="M50,58 V42 Q60,32 70,42 V58Z" fill="#3a2e28"/><path d="M0,58 H120 V70 H0Z" fill="#7cb4bc" stroke="none"/><path d="M52,58 H68 L71,72 H49Z" fill="#b98a56"/><path d="M0,70 H120 V84 H0Z" fill="#a9b768" stroke="none"/><path d="M14,26 H30 L26,40 L30,54 H14Z M90,26 H106 L102,40 L106,54 H90Z" fill="#b8402e"/></g></svg>`;
addLevel({n:17,title:'城門廣場',file:'level17.js',c:[1250,1820],
 find:{after:10,from:1,hint:['小鎮北邊城堡的大門口，站著兩位衛兵，好像在等客人進城！','聽說城堡裡面今天有市集，城門口的衛兵會帶人走過吊橋喔。','沿著小鎮中間的石階一直往北走上去，就是城堡大門了，衛兵說旅人都可以進去看看。']},
 map:{x:100,y:198,ic:'🏰',name:'城門廣場'},next:{pv:()=>gatePreview(),btn:'跟衛兵進城堡',had:'衛兵隨時可以帶你進城',fresh:'小鎮城堡大門前的衛兵在等你',ride:'bridge17'},
 desc:'走過吊橋進城門：4 種老朋友加上 <b>8 種城門廣場新東西</b>。'});
const hallPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#3a2c25"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><rect x="0" y="0" width="120" height="40" fill="#76604f" stroke="none"/>${[22,48,72,98].map(x=>`<path d="M${x-7},36 V16 Q${x},8 ${x+7},16 V36Z" fill="#363a78"/>`).join('')}<circle cx="74" cy="18" r="3" fill="#fbf1c8" stroke="none"/><rect x="0" y="40" width="120" height="44" fill="#c4a67a" stroke="none"/>${[24,60,96].map(x=>`<path d="M${x-6},44 H${x+6} L${x+12},84 H${x-12}Z" fill="#f3ead6"/>`).join('')}${[[16,36],[40,30],[60,38],[84,30],[104,36],[30,54],[90,52]].map(([x,y])=>`<circle cx="${x}" cy="${y-6}" r="5" fill="#ffd98a" opacity=".35" stroke="none"/><rect x="${x-1.5}" y="${y-4}" width="3" height="7" fill="#f8f1dc" stroke-width="1"/><path d="M${x},${y-5} q-2,-3 0,-6 q2,3 0,6Z" fill="#f5b03a" stroke="none"/>`).join('')}</g></svg>`;
const courtPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#d6ebf5"/><circle cx="100" cy="14" r="8" fill="#fdf0c0"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M14,44 V20 H106 V44Z" fill="#ece4d0"/><path d="M10,20 L18,13 H102 L110,20Z" fill="#5c6f96"/><path d="M48,44 V10 H72 V44Z" fill="#f2ead8"/><path d="M45,10 L60,0 L75,10Z" fill="#5c6f96"/><path d="M54,44 V34 Q60,28 66,34 V44Z" fill="#7a4e32"/><rect x="0" y="44" width="120" height="40" fill="#9fc060" stroke="none"/><path d="M52,44 H68 L82,84 H38Z" fill="#ebe1c6" stroke="none"/><rect x="8" y="52" width="30" height="16" rx="5" fill="#3c6e30"/><rect x="82" y="52" width="30" height="16" rx="5" fill="#3c6e30"/><ellipse cx="60" cy="66" rx="18" ry="5" fill="#ece6d8"/><ellipse cx="60" cy="65" rx="14" ry="3" fill="#8cc4d4" stroke="none"/><path d="M58,64 V52 H62 V64Z" fill="#ece6d8"/><path d="M60,51 Q60,42 54,46 M60,51 Q60,42 66,46" fill="none" stroke="#a8d4e4" stroke-width="2"/></g><g stroke="none">${[[16,58,'#d8413a'],[24,62,'#f5d34a'],[32,58,'#f0a8b8'],[90,62,'#f0a8b8'],[98,58,'#d8413a'],[106,62,'#f5d34a']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="${c}"/>`).join('')}</g></svg>`;
/* 2026-11-21 城堡系列第二關：宮廷院（午後陽光花園）。入口是城門廣場主堡大門前的管家；城門廣場拿 2 星後才出現。冒險地圖不另外放節點。
   之後從宮廷院再分出去：北邊主殿大門 → 奇幻晚宴（20）、東邊塔樓側門 → 圖書館（19，還沒做）、西邊綠籬拱門 → 樹籬迷宮（秘境，還沒做） */
addLevel({n:18,title:'宮廷院',file:'level18.js',c:[1250,1700],
 find:{after:17,from:17,hint:['城門廣場最北邊的主堡大門，今天終於打開了！聽說門口站著一位管家。','從城門廣場的水井一直往北走，走上主堡大門前的石階，管家會帶你去宮廷院的花園。','主堡裡面有一座漂亮的宮廷院，噴水池和樹籬雕塑都好可愛，主堡大門口的管家正在招呼客人呢。']},
 map:{x:100,y:198,ic:'⛲',name:'宮廷院'},next:{pv:()=>courtPreview(),btn:'跟管家進宮廷院',had:'管家隨時可以帶你進宮廷院',fresh:'城門廣場主堡大門前的管家在等你',ride:'court18c'},
 desc:'穿過主堡的拱道，走進陽光下的宮廷院：1 種老朋友加上 <b>11 種宮廷院新東西</b>。'});
/* 2026-11-21 城堡系列：圖書館（第 19 關，午後陽光）。入口是宮廷院東北塔樓小側門旁的書僮；宮廷院拿 2 星後才出現。冒險地圖不另外放節點 */
const libPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#e2d6ba"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M10,34 V14 Q10,5 18,5 Q26,5 26,14 V34Z M94,34 V14 Q94,5 102,5 Q110,5 110,14 V34Z" fill="#cfe6f2"/><path d="M26,16 L66,70 H86 L36,16Z" fill="#fff6d0" opacity=".6" stroke="none"/><rect x="0" y="36" width="120" height="8" fill="#8a5a34"/><rect x="0" y="44" width="120" height="40" fill="#caa070" stroke="none"/>${[34,42,50,58,66,74,82].map((x,i)=>`<rect x="${x}" y="${24-(i%3)*3}" width="7" height="${12+(i%3)*3}" fill="${['#8e2630','#2f4f8a','#3f6a4a','#c99a3a','#6a3f8a','#a8502e','#1f5f6a'][i]}" stroke-width="1"/>`).join('')}<path d="M57,80 V44 H63 V80Z" fill="#8a5a34"/>${[0,1,2,3].map(i=>`<path d="M60,${76-i*9} L${i%2?44:76},${72-i*9}" fill="none" stroke="#a8703f" stroke-width="3"/>`).join('')}<ellipse cx="60" cy="44" rx="16" ry="4" fill="#c48a52"/></g></svg>`;
addLevel({n:19,title:'圖書館',file:'level19.js',c:[1250,1880],
 find:{after:18,from:18,hint:['宮廷院東北角那座紫色屋頂的塔樓，小側門口站著一位書僮，好像在等人。','從宮廷院的玫瑰拱門一直往北走，走到東北邊塔樓的小側門，書僮會帶你上樓。','聽說宮廷院東北邊的塔樓裡藏著一座好大的圖書館，塔樓側門的書僮手上拿著一串鑰匙呢。']},
 map:{x:100,y:198,ic:'📚',name:'圖書館'},next:{pv:()=>libPreview(),btn:'跟書僮上樓',had:'書僮隨時可以帶你上塔樓',fresh:'宮廷院東北塔樓側門的書僮在等你',ride:'stairs19'},
 desc:'爬上塔樓，走進陽光灑落的圖書館：1 種老朋友加上 <b>11 種圖書館新東西</b>。'});
/* 2026-11-20 城堡系列：奇幻晚宴（原名奇幻大餐廳）。2026-11-21 使用者：改成第 20 關，入口改成宮廷院北邊主殿大門前的侍從；宮廷院拿 2 星後才出現。冒險地圖不另外放節點 */
addLevel({n:20,title:'奇幻晚宴',file:'level20.js',c:[1520,1880],
 find:{after:18,from:18,hint:['宮廷院最北邊的主殿大門，天快黑的時候會打開喔！門口站著一位拿燭台的侍從。','從宮廷院的噴水池一直往北走，走上主殿大門前的石階，侍從會帶你去參加國王的宴會。','國王在主殿的大餐廳辦慶功宴，宮廷院北邊的大門口有侍從在招呼客人呢。']},
 map:{x:100,y:198,ic:'🕯️',name:'奇幻晚宴'},next:{pv:()=>hallPreview(),btn:'跟侍從去參加晚宴',had:'侍從隨時可以帶你去參加晚宴',fresh:'宮廷院主殿大門前的侍從在等你',ride:'hall18'},
 desc:'跟著管家走進國王的慶功宴：2 種老朋友加上 <b>10 種晚宴新東西</b>。'});
/* 冒險地圖的大區（2026-11-18）：遠看只顯示大區名，放大才顯示各關名字。x,y 是大區名牌的位置 */
/* 2026-11-23 雪橇犬驛站（雪山系列往北的第一關）：第 10 關 2 星後，滑雪場山頂東北山口的小狗屋前，雪橇犬頭上「…」；冒險地圖北方雪國 TH.NSPOT[0] */
const sledPreview=()=>`<svg width="120" height="84" viewBox="0 0 120 84" aria-hidden="true"><rect width="120" height="84" fill="#f0d6bc"/><g stroke="#2b2420" stroke-width="1.5" stroke-linejoin="round"><path d="M0,46 L24,22 L44,38 L70,12 L96,34 L120,26 V84 H0Z" fill="#c8ccdc"/><path d="M0,56 Q60,48 120,56 V84 H0Z" fill="#f8f2e8"/>${[8,26,92,108].map(x=>`<path d="M${x},58 L${x+7},40 L${x+14},58Z" fill="#3f5d48"/>`).join('')}<path d="M20,70 H86" stroke="#5a3a28" stroke-width="1.2"/>${[24,42,60].map(x=>`<g transform="translate(${x},72)"><path d="M-7,-3 Q-7,-9 0,-9 L6,-9 Q8,-13 11,-11 L12,-8 L9,-7 Q8,-3 6,-3 Z" fill="#8e959c"/><path d="M-5,-3 v3 M4,-3 v3" stroke-width="1.6"/></g>`).join('')}<path d="M84,72 H110 Q114,72 113,67" fill="none" stroke="#7a5235" stroke-width="2.4"/><path d="M86,62 H106 L107,69 H86Z" fill="#c4473c"/></g></svg>`;
addLevel({n:21,title:'雪橇犬驛站',file:'level21.js',c:[1350,1450],
 find:{after:10,from:10,hint:['滑雪場最上面、東北邊的山口，多了一間小狗屋耶！','聽說翻過滑雪場東北邊的山口，北邊有一座雪橇犬驛站。','吊椅山頂站再往北一點，常常聽到狗狗在叫⋯是不是有雪橇犬隊？']},
 map:{x:196,y:-14,ic:'🛷',name:'雪橇犬驛站',north:true},next:{pv:()=>sledPreview(),btn:'坐雪橇犬隊翻過山口',had:'雪橇犬隊隨時可以出發',fresh:'滑雪場東北山口的雪橇犬在等你',ride:'sled21'},
 desc:'坐雪橇犬隊翻過山口，來到北方的雪橇犬驛站：2 種老朋友加上 <b>10 種驛站新東西</b>。'});
addLevel({n:22,title:'冰湖雪祭',file:'level22.js',c:[1350,1500],
 find:{after:21,from:21,hint:['雪橇犬驛站的起跑線旁邊，馴犬師阿伯身邊多了一塊畫著冰雕的木牌耶⋯','聽說冰湖今晚在辦雪祭！雪橇犬驛站的馴犬師阿伯知道怎麼去。','想坐馴鹿雪橇嗎？雪橇犬驛站的起跑線旁邊，好像看得到線索。']},
 map:{x:96,y:-66,ic:'❄️',name:'冰湖雪祭',north:true},next:{pv:()=>(window.TH&&window.TH.PV22?window.TH.PV22():''),btn:'坐馴鹿雪橇去雪祭',had:'馴鹿雪橇隨時可以出發',fresh:'驛站的馴犬師阿伯要帶你去冰湖雪祭',ride:'deer22'},
 desc:'跟著馴犬師阿伯、坐馴鹿雪橇來到黃昏的冰湖雪祭：2 種老朋友加上 <b>10 種雪祭新東西</b>。'});
/* 2026-11-24 極光山頂（雪山系列第三關）：第 22 關 2 星後，冰雕廣場南端冰熊雕像旁的天文社攤位，提燈大姊頭上「…」→ 帶路到廣場北邊登山步道口；冒險地圖北方雪國 TH.NSPOT[2] */
addLevel({n:23,title:'極光山頂',file:'level23.js',c:[1350,2080],
 find:{after:22,from:22,hint:['冰湖雪祭的冰熊雕像旁，多了一個藍色小攤位，攤位的大姊手上提著燈⋯','聽說今晚山頂看得到極光！冰湖雪祭的天文社大姊要帶大家上山。','想看極光嗎？冰湖雪祭的冰雕廣場南邊，好像有人正準備上山。']},
 map:{x:10,y:-128,ic:'🌌',name:'極光山頂',north:true},next:{pv:()=>(window.TH&&window.TH.PV23?window.TH.PV23():''),btn:'跟天文社大姊提燈上山',had:'天文社大姊隨時可以帶你上山',fresh:'冰湖雪祭的天文社大姊要帶你上山看極光',ride:'trail23'},
 desc:'跟著天文社大姊的提燈，爬上看得到極光的山頂：2 種老朋友加上 <b>10 種山頂新東西</b>。'});
addLevel({n:24,title:'忍者村',file:'level24.js',c:[1350,2120],
 find:{after:10,from:8,hint:['竹林神社的竹子後面，常常有個小小的黑影一閃而過⋯好像是個小忍者！','聽說竹林神社有個小忍者在竹林間竄來竄去，要連抓到他三次，他才肯帶路。','想去忍者村嗎？竹林神社的竹子沙沙響的時候，好像有什麼躲在裡面⋯']},
 map:{x:-104,y:110,ic:'🥷',name:'忍者村'},next:{pv:()=>(window.TH&&window.TH.PV24?window.TH.PV24():''),btn:'跟著小忍者走',had:'竹林神社的小忍者隨時可以帶你去',fresh:'竹林裡的小忍者要帶你去忍者村',ride:'leaf24'},
 desc:'追到竹林裡的小忍者，跟著他來到黃昏的忍者村：2 種老朋友加上 <b>10 種忍者村新東西</b>。'});
addLevel({n:25,title:'忍者學校',file:'level25.js',c:[1350,1900],
 find:{after:24,from:24,hint:['忍者村北邊的山上有一間學校⋯聽說要先讓村子中間那座高高的木頭瞭望台冒出狼煙，山上的老師才會下來接人。','忍者村那座掛著小吊鐘的木頭瞭望台上，站崗的忍者說他藏著三色狼煙，只是一直沒人叫他點。','想去北邊山上的忍者學校嗎？忍者村中間那座高高的木頭瞭望台，好像藏著辦法。']},
 map:{x:-110,y:96,ic:'🏫',name:'忍者學校'},next:{pv:()=>(window.TH&&window.TH.PV25?window.TH.PV25():''),btn:'跟老師跳上樹梢',had:'忍者村北邊山路口的守門老師隨時可以帶你上山',fresh:'守門老師要帶你從樹梢跳上山',ride:'leap25'},
 desc:'跟著守門老師跳上山，來到早上的忍者學校：2 種老朋友加上 <b>10 種學校裡的新東西</b>。小心，有些東西就拿在大家手上！'});
addLevel({n:26,title:'忍者大村',file:'level26.js',c:[1350,1980],
 find:{after:25,from:25,hint:['忍者學校障礙場的終點，評審桌旁站著一位老師，好像在等通過考試的人⋯','聽說今天山下的忍者大村有升級典禮，忍者學校的畢業老師會帶人下山！','想去山下的忍者大村嗎？忍者學校南邊障礙場的終點，好像有人正要下山。']},
 map:{x:-116,y:120,ic:'⛩️',name:'忍者大村'},next:{pv:()=>(window.TH&&window.TH.PV26?window.TH.PV26():''),btn:'跟老師爬上山頭',had:'忍者學校校門口的畢業老師隨時可以帶你去',fresh:'畢業老師要帶你下山去大村',ride:'hill26'},
 desc:'爬上山頭，看見山壁上刻著三位先人的忍者大村：今天是市集日，還有升級典禮！2 種老朋友加上 <b>10 種大村的新東西</b>。'});
addLevel({n:27,title:'忍界演武場',file:'level27.js',c:[1330,1600],
 find:{after:26,from:26,hint:['忍者大村北邊的大石像東側，有人在放一面好兇的鬼臉大風箏⋯','聽說今天黃昏，山的另一邊有忍者比武大會！大村北邊山壁旁放風箏的人知道怎麼去。','想看忍者比武嗎？忍者大村北邊的大石像右邊，風好像特別大⋯']},
 map:{x:-122,y:132,ic:'🪁',name:'忍界演武場'},next:{pv:()=>(window.TH&&window.TH.PV27?window.TH.PV27():''),btn:'抓緊大風箏',had:'忍者大村北邊放風箏的忍者隨時可以帶你去',fresh:'放風箏的忍者要帶你飛過山',ride:'kite27'},
 desc:'抓著鬼面大風箏，飛到黃昏的忍界演武場：忍術大戰留下的大坑裡，比武大會正要決賽！2 種老朋友加上 <b>10 種忍界演武場的新東西</b>。'});
addLevel({n:28,title:'風車丘果園',file:'level28.js',c:[1400,1500],
 find:{after:10,from:2,hint:['東方農莊東邊、稻草人旁的田邊小路，有個推蘋果車的阿伯一直在喘⋯','聽說從農莊再往東走，山丘上有一座好大好大的風車！農莊東邊推車的阿伯知道路。','想看大風車嗎？東方農莊東邊的稻草人那裡，好像有人正要上山丘。']},
 map:{x:366,y:218,ic:'🍎',name:'風車丘果園',east:true},next:{pv:()=>(window.TH&&window.TH.PV28?window.TH.PV28():''),btn:'幫阿伯推蘋果車',had:'農莊東邊的推車阿伯隨時等你幫忙',fresh:'農莊東邊的阿伯要推蘋果車上風車丘',ride:'cart28'},
 desc:'幫阿伯把蘋果車推上山坡，來到大風車下的果園：2 種老朋友加上 <b>10 種果園的新東西</b>。'});
addLevel({n:29,title:'豐收祭穀倉廣場',file:'level29.js',c:[1350,1450],
 find:{after:28,from:28,hint:['風車丘果園東北邊、大風車右邊，那台掛滿彩旗的牛車好像準備出發了⋯','聽說東邊的穀倉廣場今天黃昏辦豐收祭！風車丘上掛彩旗的牛車會載人過去。','想看高蹺大賽嗎？風車丘果園的大風車旁邊，好像有車正準備出發。']},
 map:{x:478,y:218,ic:'🎪',name:'豐收祭穀倉廣場',east:2},next:{pv:()=>(window.TH&&window.TH.PV29?window.TH.PV29():''),btn:'坐上彩旗牛車',had:'大風車旁的彩旗牛車隨時可以出發',fresh:'大風車旁的彩旗牛車要載你去豐收祭',ride:'cart29'},
 desc:'坐上彩旗牛車晃過麥田，來到黃昏的豐收祭：高蹺大賽、巨大南瓜、燈串和樂隊！2 種老朋友加上 <b>10 種豐收祭的新東西</b>。'});
addLevel({n:30,title:'月夜巨南瓜田',file:'level30.js',c:[1800,560],
 find:{after:29,from:29,hint:['豐收祭穀倉廣場東南角、終點拱門旁的大稻草人，天黑以後好像在偷偷招手⋯','聽說豐收祭散場後，有螢火蟲會帶人往東南邊的南瓜田走。','想看會自己走路的蔬菜嗎？豐收祭穀倉廣場的東南角，天黑以後好像有動靜⋯']},
 map:{x:492,y:262,ic:'🎃',name:'月夜南瓜田',east:2},next:{pv:()=>(window.TH&&window.TH.PV30?window.TH.PV30():''),btn:'跟著螢火蟲走',had:'豐收祭東南角的大稻草人隨時可以帶你去',fresh:'大稻草人說：跟著螢火蟲往東南走',ride:'fly30'},
 desc:'跟著螢火蟲走夜路，來到月光下的巨南瓜田：南瓜屋、藤蔓拱橋、會走路的蔬菜！2 種老朋友加上 <b>10 種月夜的新東西</b>。'});
addLevel({n:31,title:'古戰場陣營',file:'level31.js',c:[1700,640],
 find:{after:10,from:9,hint:['天守閣山城上段、茶室前的長椅上，有位白髮老爺爺抱著一卷舊畫⋯','聽說山城的茶室前，有位長者記得很久以前城外營地的事。','想聽武士的故事嗎？天守閣山城上段的茶室前，好像有人記得很久以前的事。']},
 map:{x:-90,y:262,ic:'⚔️',name:'古戰場陣營'},next:{pv:()=>(window.TH&&window.TH.PV31?window.TH.PV31():''),btn:'攤開舊畫卷',had:'茶室前的長者隨時可以攤開舊畫卷',fresh:'茶室前的長者要攤開一卷舊畫',ride:'scroll31'},
 desc:'長者攤開一卷舊畫，走進很久以前的早晨：兩家同盟的營地、本陣、馬場和炊煙！4 種老朋友加上 <b>8 種武士陣營的新東西</b>。'});
addLevel({n:32,title:'護城河與石垣',file:'level32.js',c:[1350,720],
 find:{after:31,from:31,hint:['古戰場陣營北邊的小溪木橋頭，立著一塊石碑，旁邊坐著一位老爺爺⋯','聽說長者的舊畫卷還有下一幅，畫的是修城牆的護城河。','想看下一幅舊畫嗎？古戰場陣營北邊的木橋頭，好像立著一塊石碑。']},
 map:{x:-84,y:256,ic:'🏯',name:'護城河與石垣'},next:{pv:()=>(window.TH&&window.TH.PV32?window.TH.PV32():''),btn:'翻到下一幅',had:'石碑旁的長者隨時可以把畫卷翻到下一幅',fresh:'石碑旁的長者要把畫卷翻到下一幅',ride:'scroll32'},
 desc:'畫卷的下一幅：藍家和紅家一起修城牆！護城河、石垣、角櫓和搬石頭的人。老朋友船錨加上 <b>11 種修城工地的新東西</b>。'});
addLevel({n:33,title:'城門與枡形',file:'level33.js',c:[1500,1500],
 find:{after:32,from:9,hint:['天守閣山城的天守閣右下方，有一具舊盔甲，旁邊站著一位拄長槍的老武士⋯','聽說天守閣旁那具盔甲，記得很久以前大手門換班的那天。','想知道舊盔甲的故事嗎？天守閣山城的天守閣右下方，好像有人守著一段回憶。']},
 map:{x:-80,y:250,ic:'🚪',name:'城門與枡形'},next:{pv:()=>(window.TH&&window.TH.PV33?window.TH.PV33():''),btn:'跟著老武士回憶',had:'盔甲旁的老武士隨時可以帶你回到那天的城門',fresh:'盔甲旁的老武士要帶你回到換班那天的城門',ride:'mist33'},
 desc:'盔甲的眼睛亮了一下——回到換班那天的大手門：高麗門、枡形、櫓門和排隊進城的人！3 種老朋友加上 <b>9 種城門的新東西</b>。'});
addLevel({n:34,title:'本丸武具庫',file:'level34.js',c:[1350,1460],
 find:{after:33,from:33,hint:['城門回憶裡，城內大路一直走到底，後牆有一扇小門，門後一直在冒煙⋯','聽說城門那天，本丸的鍛冶場叮叮噹噹響個不停。','想看看本丸嗎？城門與枡形北邊、城內大路的盡頭，好像有扇小門在冒煙。']},
 map:{x:-60,y:270,ic:'🔨',name:'本丸武具庫'},next:{pv:()=>(window.TH&&window.TH.PV34?window.TH.PV34():''),btn:'跟著學徒進去',had:'後牆小門的學徒隨時可以帶你回到本丸',fresh:'後牆小門的學徒要帶你進本丸看看',ride:'spark34'},
 desc:'叮、叮、叮——火花一閃，來到備戰日的本丸：曬甲冑的武具庫、打鐵的鍛冶場、米堆得比人高的兵糧倉！3 種老朋友加上 <b>9 種本丸的新東西</b>。'});
addLevel({n:35,title:'天守閣軍議',file:'level35.js',c:[1350,1180],
 find:{after:34,from:34,hint:['本丸武具庫的後面、土塀下有一段小石段，往上通到天守閣⋯','聽說本丸那天清晨，天守閣裡在開軍議，藍家和紅家要一起出陣。','想登上天守閣嗎？本丸武具庫的後面，好像有一段小石段可以往上走。']},
 map:{x:-58,y:262,ic:'🏯',name:'天守閣軍議'},next:{pv:()=>(window.TH&&window.TH.PV35?window.TH.PV35():''),btn:'跟著傳令上天守閣',had:'石段口的傳令隨時可以帶你回到那天清晨的天守閣',fresh:'石段口的傳令要帶你爬上天守閣',ride:'horn35'},
 desc:'晨霧裡響起法螺貝——爬上清晨的天守閣：五層樓裡備茶、整甲冑、開軍議，廣場上藍家和紅家一起準備出陣！3 種老朋友加上 <b>9 種天守閣的新東西</b>。'});
/* 2026-12-18 第 36 關 日常日月潭（找路發現：綠島西岸沙灘的背包客；第 10 關 2 星後；地圖在雪山溫泉村東南山腳） */
addLevel({n:36,title:'日月潭',file:'level36.js',c:[1300,860],
 find:{after:10,from:14,hint:['綠島西邊的沙灘上，有個背大背包的人一直盯著一張明信片看⋯','聽說本島的山裡藏著一座好大的湖，湖中間還有一座小島！綠島西岸沙灘的背包客知道怎麼去。','想聽杵音嗎？綠島西邊的沙灘上，好像有人正要去山裡的大湖。']},
 map:{x:375,y:165,ic:'🏞️',name:'日月潭',east:true},next:{pv:()=>(window.TH&&window.TH.PV36?window.TH.PV36():''),btn:'跟背包客出發',had:'綠島西岸的背包客隨時可以帶你去',fresh:'綠島西岸的背包客要搭渡輪去日月潭',ride:'ferry36'},
 desc:'搭渡輪回到本島，沿著山路來到山裡的大湖：老街的紅茶香、邵族的杵音、山上的眺望台和纜車。4 種老朋友加上 <b>8 種日月潭的新東西</b>——<b>有些東西會跟著單車、纜車、風箏跑來跑去</b>！'});
/* 2026-12-19 第 37 關 泳渡日月潭（找路發現：第 36 關觀景碼頭旁的泳渡報名處；第 36 關 2 星後；地圖跟日月潭共用一個點，只從卡片進） */
addLevel({n:37,title:'泳渡日月潭',file:'level37.js',c:[1470,740],
 find:{after:36,from:36,hint:['日月潭北邊的觀景碼頭旁邊，好像有人在發泳帽⋯','聽說明天天一亮，幾千個人要一起游過日月潭！報名處就在湖邊觀景碼頭的東邊。','想試試泳渡嗎？日月潭北邊的湖岸，好像可以報名。']},
 map:{x:375,y:165,ic:'🏊',name:'泳渡日月潭'},next:{pv:()=>(window.TH&&window.TH.PV37?window.TH.PV37():''),btn:'戴上泳帽出發',had:'觀景碼頭旁的志工姊姊隨時可以幫你報名',fresh:'志工姊姊在日月潭的觀景碼頭旁發泳帽',ride:'dawn37'},
 desc:'天一亮，幾千頂紅色、黃色的泳帽從碼頭出發，一路游向對岸的終點拱門。2 種老朋友加上 <b>10 種泳渡的新東西</b>——<b>有些東西會跟著泳客、救生艇在湖上漂來漂去</b>！'});
/* 2026-12-19 第 38 關 綠洲夜市（阿拉丁系列第 1 關）：新的進關方式「藏寶圖碎片」——沙漠 11～13 各藏 1 片，三片找齊後綠洲市集南邊的小巷亮燈＝入口。
   find.from、find.hint 在 level38.js 換成依碎片進度變的 getter（三片沒齊時 from＝-1，入口不出現）。冒險地圖不畫（海市蜃樓，只有卡片） */
addLevel({n:38,title:'綠洲夜市',file:'level38.js',c:[1450,760],
 find:{after:13,from:11,hint:['沙漠裡的綠洲市集、沙丘滑沙場和金字塔，好像各藏著一片舊藏寶圖⋯','有人說，把沙漠那三片藏寶圖拼起來，會找到一座只在晚上出現的市集。']},
 map:{x:-38,y:362,ic:'🏮',name:'綠洲夜市'},next:{pv:()=>(window.TH&&window.TH.PV38?window.TH.PV38():''),btn:'走進亮燈的小巷',had:'綠洲市集南邊的小巷，燈還亮著',fresh:'藏寶圖的紅叉在綠洲市集南邊的小巷',ride:'mirage38'},
 desc:'跟著藏寶圖走進綠洲市集的小巷，眼前竟然是一座<b>只在晚上出現的夜市</b>：燈籠、拱橋、噴火表演，還有一個叫<b>阿拉丁</b>的少年。2 種老朋友加上 <b>10 種夜市的新東西</b>。'});
addRegion({name:'櫻花山城',ids:[6,7,8,9],x:-68,y:250});
/* 2026-12-19 第 39 關 沙漠王都（阿拉丁系列第 2 關）：入口在綠洲夜市（38）北邊的路口，商隊領隊（38 2 星後）。冒險地圖不畫，只有卡片 */
addLevel({n:39,title:'沙漠王都',file:'level39.js',c:[1600,700],
 find:{after:38,from:38,hint:['綠洲夜市北邊的路口，有支駱駝商隊好像天一亮就要出發⋯','聽說王都今天有公主出巡！綠洲夜市北邊的商隊正要往那裡去。','想去王都看看嗎？綠洲夜市北邊的路口，好像有人正要出發。']},
 map:{x:-38,y:362,ic:'🕌',name:'沙漠王都'},next:{pv:()=>(window.TH&&window.TH.PV39?window.TH.PV39():''),btn:'跟商隊去王都',had:'商隊隨時可以往王都出發',fresh:'商隊在綠洲夜市北邊的路口等你',ride:'dawn39'},
 desc:'跟著商隊和那位「叔叔」來到<b>沙漠王都</b>：金色洋蔥頂的王宮、層層疊疊的屋頂，大道上正好遇到<b>公主出巡</b>。2 種老朋友加上 <b>10 種王都的新東西</b>。'});
/* 2026-12-19 第 40 關 魔法寶窟（阿拉丁系列第 3 關）：入口在沙漠王都（39）西南外城門的魔法師（帶路型，39 2 星後）。地底，冒險地圖不畫，只有卡片 */
addLevel({n:40,title:'魔法寶窟',file:'level40.js',c:[1360,760],
 find:{after:39,from:39,hint:['沙漠王都西南邊的外城門，有個戴洋蔥帽的人好像在等誰⋯','聽說沙漠王都城外的石頭山谷底下，藏著一整座寶窟！','想找寶藏嗎？沙漠王都西南邊的外城門，好像有人知道路。']},
 map:{x:-38,y:362,ic:'💎',name:'魔法寶窟'},next:{pv:()=>(window.TH&&window.TH.PV40?window.TH.PV40():''),btn:'跟去山谷',had:'「叔叔」在外城門下等你',fresh:'戴洋蔥帽的「叔叔」在王都西南的外城門邊',ride:'cave40'},
 desc:'山腳裂開，走下長長的石階，眼前是一整座<b>魔法寶窟</b>：寶石長在樹上、金幣堆成山，石像和寶物都活了過來。2 種老朋友加上 <b>10 種寶窟的新東西</b>。'});
/* 2026-12-21 第 41 關 一夜宮殿（阿拉丁系列第 4 關）：入口在魔法寶窟（40）西邊洞口的戒指精靈（40 2 星後）。冒險地圖不畫，只有卡片 */
addLevel({n:41,title:'一夜宮殿',file:'level41.js',c:[1350,700],
 find:{after:40,from:40,hint:['魔法寶窟西邊的洞口，有個戴金色光圈的紫色小精靈飄來飄去⋯','聽說從魔法寶窟帶出來的舊油燈，擦一擦會冒出紫色的煙。','想離開魔法寶窟嗎？西邊的洞口，好像有人可以帶路。']},
 map:{x:-38,y:362,ic:'🪔',name:'一夜宮殿'},next:{pv:()=>(window.TH&&window.TH.PV41?window.TH.PV41():''),btn:'抓緊戒指精靈',had:'戒指精靈在寶窟洞口等你',fresh:'戒指精靈在魔法寶窟西邊的洞口',ride:'night41'},
 desc:'阿拉丁擦了擦舊油燈——紫煙裡冒出一位<b>燈神</b>！一個晚上，王都對面就蓋好了一座<b>金頂宮殿</b>，小精靈還在搬磚、掛布、種花。2 種老朋友加上 <b>10 種宮殿工地的新東西</b>。'});
/* 2026-12-22 第 42 關 新燈換舊燈（阿拉丁系列第 5 關＝最終關）：入口在一夜宮殿（41）南邊廣場的提燈商人（41 2 星後）。冒險地圖不畫，只有卡片 */
addLevel({n:42,title:'新燈換舊燈',file:'level42.js',c:[1350,720],
 find:{after:41,from:41,hint:['一夜宮殿南邊的廣場，有個賣新燈的商人，鬍子好像歪了一邊⋯','聽說今晚王都大街辦慶典！一夜宮殿南邊的提燈商人知道怎麼去。','想逛燈火慶典嗎？一夜宮殿南邊的廣場，好像有人正要過去。']},
 map:{x:-38,y:362,ic:'🏮',name:'新燈換舊燈'},next:{pv:()=>(window.TH&&window.TH.PV42?window.TH.PV42():''),btn:'跟去慶典大街',had:'提燈商人在宮殿南邊的廣場等你',fresh:'提燈商人在一夜宮殿南邊的廣場',ride:'dusk42'},
 desc:'黃昏的王都大街辦慶典，滿街都是燈。換燈商人的車翻了，<b>真神燈</b>混進了一大堆舊燈裡⋯⋯2 種老朋友加上 <b>10 種慶典的新東西</b>。'});
/* 2026-12-23 第 43 關 雲上小鎮（雲朵系列第 1 關）：入口在東方農莊（2）西北邊草坡的熱氣球（2 2 星後，前 20 關都完成的規則照舊） */
addLevel({n:43,title:'雲上小鎮',file:'level43.js',c:[1330,900],
 find:{after:2,from:2,hint:['東方農莊西北邊的草坡，停了一顆粉紅色的熱氣球⋯','有個頭髮蓬得像雲的人，在農莊穀倉後面的草坡等客人。','抬頭看看天空，雲上面好像有人在曬棉被？']},
 map:{x:248,y:190,ic:'☁️',name:'雲上小鎮'},next:{pv:()=>(window.TH&&window.TH.PV43?window.TH.PV43():''),btn:'搭熱氣球上去',had:'熱氣球在農莊的草坡等你',fresh:'熱氣球停在東方農莊西北邊的草坡',ride:'sky43'},
 desc:'搭熱氣球穿過雲層，來到<b>雲上小鎮</b>：屋頂是雲、床是雲、連綿羊都像雲。有幾樣東西還會<b>到處移動</b>，看準了再點！2 種老朋友加上 <b>10 種雲上的新東西</b>。'});
/* 2026-12-23 第 44 關 彩虹工坊（雲朵系列第 2 關）：入口在雲上小鎮（43）住家島和牧場之間的彩虹橋（43 2 星後）。pre：雲島、雲朵屋、雲上人服裝的畫法在 level43.js */
addLevel({n:44,title:'彩虹工坊',file:'level44.js',pre:'level43.js',c:[1740,760],
 find:{after:43,from:43,hint:['雲上小鎮的住家和牧場中間，有一座彩虹橋褪色了⋯','有個戴報紙帽的學徒，在雲上小鎮東邊的彩虹橋頭刷油漆。','聽說順著彩虹溜下去，會溜到做彩虹的地方。']},
 map:{x:266,y:206,ic:'🌈',name:'彩虹工坊'},next:{pv:()=>(window.TH&&window.TH.PV44?window.TH.PV44():''),btn:'沿著彩虹滑下去',had:'補色學徒在雲上小鎮的彩虹橋頭等你',fresh:'補色學徒在雲上小鎮東邊的彩虹橋頭',ride:'slide44'},
 desc:'原來彩虹是漆出來的！<b>彩虹工坊</b>裡有水晶稜鏡塔、七個染色大桶，還有一座超長的<b>彩虹大滑梯</b>。有些東西會溜下來、有些會飄走，看準了再點！2 種老朋友加上 <b>10 種工坊的新東西</b>。'});
/* 2026-12-24 第 45 關 天空圖書館（雲朵系列第 3 關）：入口在彩虹工坊（44）西邊的彩色雲布曬場（44 2 星後）。pre：雲島、雲上人服裝的畫法在 level43.js */
addLevel({n:45,title:'天空圖書館',file:'level45.js',pre:'level43.js',c:[1010,2380],
 find:{after:44,from:44,hint:['彩虹工坊西邊的晾雲布曬場，有一本書纏在布上⋯','有個小館員拿著雲朵形狀的網子，在彩虹工坊的曬布場追書。','聽說抓著會飛的書，就能飛到書自己的家。']},
 map:{x:276,y:196,ic:'📖',name:'天空圖書館'},next:{pv:()=>(window.TH&&window.TH.PV45?window.TH.PV45():''),btn:'抓住書籤繩飛上去',had:'小館員在彩虹工坊的曬布場等你',fresh:'小館員在彩虹工坊西邊的晾雲布曬場',ride:'fly45'},
 desc:'書會飛、書架會升降的<b>天空圖書館</b>！最高的是收著各種天氣的檔案塔，中間攤著一本大得可以散步的<b>雲朵圖鑑</b>。有些東西跟著書到處飛，看準了再點！2 種老朋友加上 <b>10 種圖書館的新東西</b>。'});
/* 2026-12-24 第 46 關 雷雲鼓場（雲朵系列第 4 關）：入口在天空圖書館（45）天氣檔案塔前右側（45 2 星後）。pre：雲島、雲上人服裝的畫法在 level43.js */
addLevel({n:46,title:'雷雲鼓場',file:'level46.js',pre:'level43.js',c:[1510,2400],
 find:{after:45,from:45,hint:['天空圖書館最高的檔案塔旁邊，有一格抽屜關不起來，還咚咚響⋯','有個背紅鼓的小鼓手，在天空圖書館北邊的檔案塔前推抽屜。','聽說踩著鼓面一直跳，會跳到打雷的地方。']},
 map:{x:286,y:186,ic:'🥁',name:'雷雲鼓場'},next:{pv:()=>(window.TH&&window.TH.PV46?window.TH.PV46():''),btn:'踩著鼓面跳上去',had:'小鼓手在天空圖書館的檔案塔前等你',fresh:'小鼓手在天空圖書館北邊的檔案塔前',ride:'drum46'},
 desc:'原來打雷是要練習的！<b>雷雲鼓場</b>是一座四層的雷雲山：山腳是鼓手村，往上有打閃電的鍛造爐、會轉的風車，山頂是<b>打雷大鼓</b>。有些東西被風捲著跑、有些在鼓面上彈，看準了再點！2 種老朋友加上 <b>10 種鼓場的新東西</b>。'});
/* 2026-12-24 第 47 關 星星港（雲朵系列最後一關）：入口在雷雲鼓場（46）東邊小雲島南岸的星星漁船（46 2 星後）。pre：雲島、雲上人服裝的畫法在 level43.js */
addLevel({n:47,title:'星星港',file:'level47.js',pre:'level43.js',c:[1210,2300],
 find:{after:46,from:46,hint:['雷雲鼓場東邊的小雲島，南岸停了一艘會發光的小船⋯','有個戴睡帽的船童，在雷雲鼓場東邊的小島旁打瞌睡。','聽說順著銀河一直划，會划到一個像月牙的港口。']},
 map:{x:300,y:176,ic:'⭐',name:'星星港'},next:{pv:()=>(window.TH&&window.TH.PV47?window.TH.PV47():''),btn:'搭上星星漁船',had:'船童在雷雲鼓場東邊的小雲島等你',fresh:'船童的星星漁船停在雷雲鼓場東邊的小雲島南岸',ride:'star47'},
 desc:'銀河的盡頭，有一座像月牙的<b>星星港</b>：漁船在海灣裡撈星星，船塢裡停著一艘月亮船，燈塔底下掛滿許願紙條。漁船、流星、吊臂和許願繩上的東西都會動，看準了再點！2 種老朋友加上 <b>10 種港口的新東西</b>。'});
/* 2026-12-24 第 48 關 樹洞蘑菇村（精靈族森林系列第 1 關）：入口在古代遺跡（4）西邊巨木的樹洞（前 20 關過關＋第 4 關 2 星後；和雲朵系列各自獨立） */
addLevel({n:48,title:'樹洞蘑菇村',file:'level48.js',c:[1070,2130],
 find:{after:4,from:4,hint:['古代遺跡西邊那排巨木，有一棵的樹洞裡會透出光⋯','有人看到拇指大的小精靈，在古代遺跡西邊的樹洞口探頭。','聽說走進古代遺跡西邊的樹洞，草會越來越高。']},
 map:{x:52,y:300,ic:'🍄',name:'樹洞蘑菇村'},next:{pv:()=>(window.TH&&window.TH.PV48?window.TH.PV48():''),btn:'走進樹洞',had:'小精靈在古代遺跡西邊的樹洞等你',fresh:'小精靈躲在古代遺跡西邊巨木的樹洞裡',ride:'shrink48'},
 desc:'走進樹洞，你變得跟精靈一樣小！<b>樹洞蘑菇村</b>裡，蘑菇是房子、露珠是水池、蝸牛是馬車。有幾樣東西還會<b>到處移動</b>，看準了再點！扭到腳的蝸牛郵差也在找人幫忙送信。1 種老朋友加上 <b>11 種精靈的新東西</b>。'});
/* 2026-12-24 第 49 關 露珠市集（精靈族森林系列第 2 關）：入口在樹洞蘑菇村（48）東南邊小溪下游的花瓣小船（48 2 星後） */
addLevel({n:49,title:'露珠市集',file:'level49.js',c:[880,2080],
 find:{after:48,from:48,hint:['樹洞蘑菇村東南邊的小溪下游，停了一艘粉紅色的小船⋯','有個小孩在樹洞蘑菇村東南邊的溪邊，一直對大家揮手。','聽說順著樹洞蘑菇村的小溪往東南漂，會漂到一個在荷葉底下的市集。']},
 map:{x:52,y:318,ic:'🌸',name:'露珠市集'},next:{pv:()=>(window.TH&&window.TH.PV49?window.TH.PV49():''),btn:'搭花瓣船',had:'揮手的小孩在樹洞蘑菇村東南邊的溪邊等你',fresh:'花瓣小船停在樹洞蘑菇村東南邊的小溪下游',ride:'petal49'},
 desc:'雨剛停，彩虹底下的<b>露珠市集</b>就開張了！荷葉是攤位的屋頂，水珠搭成橋，瓢蟲在大花上起飛降落。有幾樣東西會<b>到處移動</b>，看準了再點！蝸牛郵差坐著荷葉漂來了，又有信要送。2 種老朋友加上 <b>10 種市集的新東西</b>。'});
/* 2026-12-24 第 50 關 樹上城市（精靈族森林系列第 3 關）：入口在露珠市集（49）東北高台瓢蟲起降場撐蒲公英傘的精靈（49 2 星後） */
addLevel({n:50,title:'樹上城市',file:'level50.js',c:[880,2290],
 find:{after:49,from:49,hint:['露珠市集東北邊的高台上，有人撐著一把白白毛毛的傘⋯','瓢蟲起降場除了瓢蟲，好像還有別的東西會起飛。露珠市集東北邊，去看看？','聽說在露珠市集東北邊等一陣暖風，就能飄到樹頂上的城市。']},
 map:{x:52,y:336,ic:'🌳',name:'樹上城市'},next:{pv:()=>(window.TH&&window.TH.PV50?window.TH.PV50():''),btn:'抓緊蒲公英傘',had:'撐蒲公英傘的精靈在露珠市集東北邊等你',fresh:'撐蒲公英傘的精靈在露珠市集東北邊的瓢蟲起降場',ride:'fluff50'},
 desc:'抓緊蒲公英傘，飄到大樹頂上！<b>樹上城市</b>的房子蓋在樹枝上，吊橋連著三棵大樹，藤蔓電梯嘎吱嘎吱上上下下，飛鼠在頭上飛來飛去。有幾樣東西會<b>到處移動</b>，看準了再點！蝸牛郵差也坐著吊籃上來了，又有信要送。2 種老朋友加上 <b>10 種樹上的新東西</b>。'});
/* 2026-12-24 第 51 關 守護靈之森（精靈族森林系列最後一關）：入口在樹上城市（50）東南平台老木匠旁，大樹後面探頭的發光鹿（50 2 星後） */
addLevel({n:51,title:'守護靈之森',file:'level51.js',c:[880,2230],
 find:{after:50,from:50,hint:['樹上城市東南邊的平台，老木匠旁邊那棵大樹後面，好像有東西在發光⋯','老木匠說他最近常看到一對會發光的樹枝。樹枝會發光嗎？在樹上城市東南邊。','聽說發光的鹿只載願意走夜路的人。牠常在樹上城市東南邊探頭。']},
 map:{x:52,y:336,ic:'🦌',name:'守護靈之森'},next:{pv:()=>(window.TH&&window.TH.PV51?window.TH.PV51():''),btn:'坐上發光鹿',had:'發光鹿在樹上城市東南邊等你',fresh:'發光鹿躲在樹上城市東南邊的大樹後面',ride:'deer51'},
 desc:'坐上發光鹿，穿過夜霧！<b>守護靈之森</b>只在晚上醒來：千年守護樹的樹根變成山脊，石頭會眨眼睛，湖裡睡著星星，發光的動物在林子裡散步。有幾樣東西會<b>到處移動</b>，看準了再點！蝸牛郵差也走到最後一站了。2 種老朋友加上 <b>10 種夜裡的新東西</b>。'});
/* 2026-12-24 第 52 關 江邊水寨（草船借箭系列第 1 關）：入口在月夜巨南瓜田（30）東岸丘頂的大稻草人（30 2 星後） */
addLevel({n:52,title:'江邊水寨',file:'level52.js',c:[1410,2540],
 find:{after:30,from:30,hint:['月夜南瓜田東邊丘頂的大稻草人，衣角上好像插著一支舊箭⋯','聽說月夜南瓜田東邊那個大稻草人，年輕的時候坐過船。','想聽很久以前的故事嗎？月夜南瓜田東邊的丘頂，好像有人坐過船。']},
 map:{x:492,y:290,ic:'🏹',name:'江邊水寨'},next:{pv:()=>(window.TH&&window.TH.PV52?window.TH.PV52():''),btn:'聽大稻草人的往事',had:'大稻草人在月夜南瓜田東邊的丘頂等你',fresh:'月夜南瓜田東邊丘頂的大稻草人，有一段往事想說',ride:'reed52'},
 desc:'大稻草人閉上眼睛，風把你帶到很久以前的<b>江邊水寨</b>。大家忙著紮稻草人、修船、蒸饅頭，要準備二十艘草船；只有孔明先生還在喝茶。有幾樣東西會<b>到處移動</b>，看準了再點！2 種老朋友加上 <b>10 種江邊的新東西</b>。'});
/* 2026-12-25 第 53 關 大霧草船（草船借箭系列第 2 關）：入口在江邊水寨（52）南邊棧橋下的小草船（52 2 星後） */
addLevel({n:53,title:'大霧草船',file:'level53.js',c:[1510,2500],
 find:{after:52,from:52,hint:['江邊水寨南邊的棧橋下，好像有一艘小草船在等人⋯','聽說要等起霧才能開船。江邊水寨南邊的棧橋，好像有人在等霧來。','聽說江邊水寨的船隊要去江心借東西，南邊棧橋旁還有一個位子。']},
 map:{x:492,y:310,ic:'🌫️',name:'大霧草船'},next:{pv:()=>(window.TH&&window.TH.PV53?window.TH.PV53():''),btn:'坐小草船划進大霧',had:'紅頭巾姑娘的小草船停在江邊水寨南邊的棧橋下',fresh:'江邊水寨南邊的棧橋下，停著一艘小草船',ride:'fog53'},
 desc:'天還沒亮，江面上起了<b>大霧</b>。七艘草船用木板橋連在一起，稻草人站得直直的，等著對岸「送」箭來；船艙裡，孔明先生還在喝茶。<b>霧會慢慢飄過</b>，東西一下清楚、一下模糊；有幾樣還會<b>到處移動</b>。2 種老朋友加上 <b>10 種船上的新東西</b>。'});
/* 2026-12-25 第 54 關 丞相，起風了（草船借箭系列最後一關）：入口在大霧草船（53）東北邊草船船尾的小稻草人（53 2 星後） */
addLevel({n:54,title:'丞相，起風了',file:'level54.js',c:[1290,2480],
 find:{after:53,from:53,hint:['大霧草船那邊明明沒有風，有一面小旗子卻自己轉了方向⋯','聽說大霧草船的霧散了以後，江邊的山上會升起好多燈！','想看滿天的燈嗎？大霧草船東北邊的那艘船，好像有人發現了什麼。']},
 map:{x:492,y:330,ic:'🏮',name:'丞相，起風了'},next:{pv:()=>(window.TH&&window.TH.PV54?window.TH.PV54():''),btn:'跟著小旗子上山',had:'小稻草人在大霧草船東北邊的船尾等你',fresh:'大霧草船東北邊的船尾，有一面小旗子自己轉了方向',ride:'wind54'},
 desc:'霧散了，江邊的高崖上搭起<b>祭壇</b>，孔明先生正在等風。旗子插滿江岸，天燈廣場在寫願望，山腳下烤肉香噴噴。<b>找到一半的時候，風會改變方向</b>，旗子後面的東西就藏不住了；有幾樣還會<b>到處移動</b>。2 種老朋友加上 <b>10 種山上的新東西</b>。'});
/* 2026-12-25 第 55 關 矮人礦坑鎮（地底礦車線系列第 1 關）：入口在地熱洞窟（15）西北邊礦坑口的鼴鼠站長（15 2 星後）；地底，不畫在冒險地圖上 */
addLevel({n:55,title:'矮人礦坑鎮',file:'level55.js',c:[1250,2330],
 find:{after:15,from:15,hint:['地熱洞窟的礦坑口最近一直傳出「嘟嘟」聲，可是沒有人看到火車⋯','聽說地熱洞窟的鐵軌往下還有好長一段，底下住著一整個小鎮！','想坐地底的礦車嗎？地熱洞窟西北邊的礦坑口，好像有人等客人等好久了。']},
 map:{x:292,y:88,ic:'🚂',name:'矮人礦坑鎮'},next:{pv:()=>(window.TH&&window.TH.PV55?window.TH.PV55():''),btn:'坐礦車往下衝',had:'鼴鼠站長在地熱洞窟西北邊的礦坑口等你',fresh:'地熱洞窟西北邊的礦坑口，有人在等客人',ride:'mine55'},
 desc:'礦車一路往下衝，岩壁上亮起一盞一盞的燈。矮人礦坑鎮的小火車<b>嘟嘟</b>熄火了，大家等車等到睡著。有幾樣東西在<b>礦車上繞圈</b>，<b>扳一下紅色的把手</b>，礦車就會換軌開過來。2 種老朋友加上 <b>10 種地底的新東西</b>。'});
/* 2026-12-25 第 56 關 恐龍化石站（地底礦車線系列第 2 關）：入口在矮人礦坑鎮（55）大食堂旁叼大骨頭的小狗（55 2 星後，帶路型）；地底，不畫在冒險地圖上 */
addLevel({n:56,title:'恐龍化石站',file:'level56.js',c:[930,2170],
 find:{after:55,from:55,hint:['矮人礦坑鎮的大食堂門口，每天早上都會多出一根好大的骨頭，不知道是誰的⋯','聽說矮人礦坑鎮再過去那一站，有個大傢伙躺在鐵軌上，睡了好幾千萬年！','矮人礦坑鎮的大食堂旁邊，地上好像有一排白白的小腳印，不知道通到哪裡。']},
 map:{x:292,y:88,ic:'🦕',name:'恐龍化石站'},next:{pv:()=>(window.TH&&window.TH.PV56?window.TH.PV56():''),btn:'坐手搖車進隧道',had:'小狗在矮人礦坑鎮的舊隧道口等你',fresh:'矮人礦坑鎮的大食堂旁邊，有誰叼著一根大骨頭',ride:'cart56'},
 desc:'鐵軌上躺著一副好大好大的<b>恐龍骨架</b>，火車過不去，大家乾脆拿起刷子，一塊一塊慢慢拼。<b>找到越多東西，骨架就會補上越多骨頭</b>。2 種老朋友加上 <b>10 種化石站的新東西</b>。'});
/* 2026-12-25 第 57 關 齒輪鐘錶城（地底礦車線系列第 3 關）：入口在恐龍化石站（56）南邊小月台的怪時鐘（56 2 星後）；地底，不畫在冒險地圖上 */
addLevel({n:57,title:'齒輪鐘錶城',file:'level57.js',c:[780,2230],
 find:{after:56,from:56,hint:['恐龍化石站小月台的時鐘，昨天開始倒著走，等車的人越等越早⋯','聽說恐龍化石站的時鐘，是從地底一座黃銅做的城市送來的！','趕時間嗎？恐龍化石站南邊小月台的那座鐘，好像怪怪的。']},
 map:{x:292,y:88,ic:'🕰️',name:'齒輪鐘錶城'},next:{pv:()=>(window.TH&&window.TH.PV57?window.TH.PV57():''),btn:'走進時鐘裡',had:'恐龍化石站小月台的怪時鐘，小門還開著',fresh:'恐龍化石站的小月台，有一座倒著走的時鐘',ride:'clock57'},
 desc:'城裡的時鐘每一座都不一樣，<b>沒有人知道現在幾點</b>，火車也不知道該幾點開。<b>找到越多東西，準的鐘就越多</b>。2 種老朋友加上 <b>10 種鐘錶城的新東西</b>。'});
/* 2026-12-25 第 58 關 小龍的終點站（地底礦車線系列第 4 關、最後一關）：入口在齒輪鐘錶城（57）發車大廳東邊的隧道口（57 2 星後）；地底，不畫在冒險地圖上 */
addLevel({n:58,title:'小龍的終點站',file:'level58.js',c:[1490,1560],
 find:{after:57,from:57,hint:['齒輪鐘錶城的隧道裡，每隔一會兒就「哈啾」一聲，還會飛出幾點火花⋯','聽說齒輪鐘錶城東邊的鐵軌還沒到底，最後一站暖呼呼的，冬天也不用穿外套！','想搭車嗎？齒輪鐘錶城東邊的發車大廳，隧道口好像亮亮的。']},
 map:{x:292,y:88,ic:'🐉',name:'小龍的終點站'},next:{pv:()=>(window.TH&&window.TH.PV58?window.TH.PV58():''),btn:'一起推嘟嘟',had:'齒輪鐘錶城的隧道裡，壁燈還亮著',fresh:'齒輪鐘錶城的隧道，一直傳出打噴嚏的聲音',ride:'push58'},
 desc:'小龍感冒了，<b>噴嚏打不出來</b>，嘟嘟的爐子也就點不著。<b>找到越多東西，小龍的噴嚏就越大</b>，車站會一區一區亮起來。2 種老朋友加上 <b>10 種終點站的新東西</b>。'});
/* 2026-12-25 第 59 關 花果山水簾洞（西遊記・取經路系列第 1 關）：入口在風車丘果園（28）偷水果的小猴子，追到西北邊坡頂的筋斗雲（28 2 星後）；不畫在冒險地圖上 */
addLevel({n:59,title:'花果山水簾洞',file:'level59.js',c:[850,2330],
 find:{after:28,from:28,hint:['風車丘果園的水果，最近一直少⋯⋯','我看到一條尾巴，從風車丘果園西北邊的樹上溜走了！','風車丘果園西北邊的坡頂，好像有朵雲停得特別低。']},
 map:{x:366,y:218,ic:'🐵',name:'花果山水簾洞'},next:{pv:()=>(window.TH&&window.TH.PV59?window.TH.PV59():''),btn:'跳上筋斗雲',had:'筋斗雲還停在風車丘果園的坡頂',fresh:'風車丘果園的水果，好像被誰偷偷搬走了',ride:'cloud59'},
 desc:'猴子們要偷偷幫悟空辦歡迎會，<b>找到越多東西，水簾洞就越熱鬧</b>。山上還有幾面<b>照妖鏡</b>，看到長尾巴的石頭，記得照一照！2 種老朋友加上 <b>10 種花果山的新東西</b>。'});
/* 2026-12-25 第 60 關 天宮蟠桃園（西遊記・取經路系列第 2 關）：入口在花果山水簾洞（59）西邊桃樹林的小仙女（59 2 星後）；不畫在冒險地圖上 */
addLevel({n:60,title:'天宮蟠桃園',file:'level60.js',c:[1010,2300],
 find:{after:59,from:59,hint:['花果山水簾洞的桃樹林裡，有人一直在數桃子，數完還嘆氣⋯','聽說天上的桃子三千年才熟一次，花果山水簾洞西邊有人見過！','花果山水簾洞西邊的桃林，好像有朵粉紅色的雲一直沒走。']},
 map:{x:366,y:218,ic:'🍑',name:'天宮蟠桃園'},next:{pv:()=>(window.TH&&window.TH.PV60?window.TH.PV60():''),btn:'抓住珠簾',had:'小仙女的珠簾還垂在桃樹林裡',fresh:'花果山的天空，好像垂下來一截珠簾',ride:'veil60'},
 desc:'天宮正在準備蟠桃宴，大珠簾卻捲到一半卡住了。場景裡有幾道<b>小珠簾</b>，<b>點一下就會捲上去</b>，看看後面藏了什麼！2 種老朋友加上 <b>10 種天宮的新東西</b>。'});
/* 2026-12-25 第 61 關 火焰山（西遊記・取經路系列第 3 關）：入口在天宮蟠桃園（60）東北邊看煉丹爐的小道童（60 2 星後）；不畫在冒險地圖上 */
addLevel({n:61,title:'火焰山',file:'level61.js',c:[870,2290],
 find:{after:60,from:60,hint:['天宮蟠桃園的煉丹爐，好像少了一塊磚，有人急得團團轉⋯','聽說天上掉下一塊熱磚，地上就多了一座會冒火的山！天宮蟠桃園東北邊有人看見。','天宮蟠桃園東北邊，捲簾殿旁邊的雲，踩起來特別燙。']},
 map:{x:366,y:218,ic:'🔥',name:'火焰山'},next:{pv:()=>(window.TH&&window.TH.PV61?window.TH.PV61():''),btn:'請他搧一下',had:'小道童還守在煉丹爐旁邊',fresh:'天宮的東北邊，好像有一朵特別燙的雲',ride:'fan61'},
 desc:'火焰山熱得連影子都想躲起來！場景裡有幾支<b>大芭蕉扇</b>，<b>點一下就會搧風</b>，把旁邊的小火苗吹熄，看看後面藏了什麼！2 種老朋友加上 <b>10 種火焰山的新東西</b>。'});
/* 2026-12-25 第 62 關 女兒國（西遊記・取經路系列第 4 關）：入口在火焰山（61）東邊溫泉旁的迎賓小姑娘和花轎（61 2 星後）；不畫在冒險地圖上 */
addLevel({n:62,title:'女兒國',file:'level62.js',c:[2130,2290],
 find:{after:61,from:61,hint:['火焰山那麼熱，溫泉旁邊卻一直飄來花瓣，好奇怪⋯','聽說有個地方太好客，客人進去都捨不得走！火焰山東邊有人收過請帖。','火焰山東邊的溫泉旁，最近好像特別香。']},
 map:{x:366,y:218,ic:'🌸',name:'女兒國'},next:{pv:()=>(window.TH&&window.TH.PV62?window.TH.PV62():''),btn:'坐上花轎',had:'迎賓小姑娘還在溫泉旁邊泡腳',fresh:'火焰山的東邊，好像飄來一陣花香',ride:'sedan62'},
 desc:'女兒國太好客了，客人進得來，出不去！場景裡有幾朵<b>大花苞</b>，<b>點一下就會開花</b>，看看裡面藏了什麼！2 種老朋友加上 <b>10 種女兒國的新東西</b>。'});
/* 2026-12-26 第 63 關 雷音寺（西遊記・取經路系列第 5 關，最後一關）：入口在女兒國（62）東南邊的城門外，猜拳的三個徒弟（62 2 星後）；不畫在冒險地圖上 */
addLevel({n:63,title:'雷音寺',file:'level63.js',c:[1580,2400],
 find:{after:62,from:62,hint:['女兒國的城門外，有三個人猜拳猜了好久，行李還放在地上⋯','聽說女兒國西邊的山頂會發金光！城門口有人正要往那邊去。','女兒國東南邊的城門外，好像有人準備出遠門。']},
 map:{x:366,y:218,ic:'🪷',name:'雷音寺'},next:{pv:()=>(window.TH&&window.TH.PV63?window.TH.PV63():''),btn:'一起往西走',had:'三個徒弟還在城門外猜拳',fresh:'女兒國的西邊，山頂好像在發光',ride:'ladder63'},
 desc:'走了十萬八千里，終於到了雷音寺！場景裡有幾幅<b>空白的大經卷</b>，<b>點亮旁邊的蓮花燈</b>，看看會浮出什麼！2 種老朋友加上 <b>10 種雷音寺的新東西</b>。'});
/* 2026-12-26 第 64 關 剛開始蓋的奇幻小鎮（時光照相館系列第 1 關）：入口在第 1 關南邊的噴水池前面，老攝影師的大相機（前 20 關過關＋第 1 關 2 星後）；不畫在冒險地圖上 */
addLevel({n:64,title:'剛開始蓋的奇幻小鎮',file:'level64.js',c:[1530,2380],
 find:{after:1,from:1,hint:['奇幻小鎮有個老爺爺天天拍照，卻沒有一張滿意⋯','聽說有人被拍進照片，就沒走出來！奇幻小鎮南邊有人看見閃光。','奇幻小鎮南邊的噴水池旁，好像一直有東西在閃。']},
 map:{x:122,y:190,ic:'📷',name:'剛開始蓋的奇幻小鎮'},next:{pv:()=>(window.TH&&window.TH.PV64?window.TH.PV64():''),btn:'鑽進相機黑布',had:'老攝影師還在小鎮的噴水池前面等你',fresh:'奇幻小鎮的噴水池旁，有台蓋著黑布的大相機',ride:'lens64'},
 desc:'鑽進老相機的黑布，走進<b>小鎮剛開始蓋</b>的那一天！左邊有一本<b>小相簿</b>，照片拍的是哪裡？找到一樣的地方<b>點一下</b>，喀嚓！2 種老朋友加上 <b>10 種蓋小鎮的新東西</b>。'});
/* 2026-12-26 第 65 關 年輕國王的舞會夜（時光照相館系列第 2 關）：入口在第 64 關北邊的城堡門口，拿邀請函的小侍從（第 64 關 2 星後）；不畫在冒險地圖上 */
addLevel({n:65,title:'年輕國王的舞會夜',file:'level65.js',c:[1440,2360],
 find:{after:64,from:64,hint:['剛開始蓋的奇幻小鎮，城堡連屋頂都沒有，晚上卻傳出跳舞的音樂⋯','聽說有人收到國王舞會的邀請函！可是剛開始蓋的奇幻小鎮，城堡明明還沒蓋好呀。','剛開始蓋的奇幻小鎮北邊，城堡門口好像有人穿得特別正式。']},
 map:{x:122,y:190,ic:'🎭',name:'年輕國王的舞會夜'},next:{pv:()=>(window.TH&&window.TH.PV65?window.TH.PV65():''),btn:'把時間轉快',had:'小侍從還在城堡門口等你',fresh:'剛開始蓋的奇幻小鎮，城堡門口有人拿著邀請函',ride:'ball65'},
 desc:'時間轉快一百年，城堡蓋好了，<b>面具舞會</b>正要開始！左邊的<b>小相簿</b>又多了四張照片，找到一樣的地方<b>點一下</b>，喀嚓！2 種老朋友加上 <b>10 種舞會的新東西</b>。'});
/* 2026-12-26 第 66 關 大帆船時代的海島港口（時光照相館系列第 3 關）：入口在第 65 關南邊大門右邊，口袋掉沙子的船長（第 65 關 2 星後）；不畫在冒險地圖上 */
addLevel({n:66,title:'大帆船時代的海島港口',file:'level66.js',c:[1460,2380],
 find:{after:65,from:65,hint:['年輕國王的舞會夜，地板上怎麼會有一排沙子腳印⋯','聽說有位客人舞跳到一半就要趕船！可是年輕國王的舞會夜，外面明明沒有海呀。','年輕國王的舞會夜南邊，大門旁好像聞得到海風的味道。']},
 map:{x:250,y:364,ic:'⛵',name:'大帆船時代的海島港口'},next:{pv:()=>(window.TH&&window.TH.PV66?window.TH.PV66():''),btn:'看著船票',had:'船長還在舞會大門旁等你',fresh:'年輕國王的舞會夜，大門旁有位客人急著趕船',ride:'sea66'},
 desc:'跟著船票上的海浪，來到好多年前的<b>海島港口</b>，大帆船今天第一次出航！左邊的<b>小相簿</b>又有四張照片，找到一樣的地方<b>點一下</b>，喀嚓！2 種老朋友加上 <b>10 種港口的新東西</b>。'});
/* 2026-12-26 第 67 關 神殿全新的森林古城（時光照相館系列第 4 關）：入口在第 66 關燈塔旁的大望遠鏡（第 66 關 2 星後）；不畫在冒險地圖上 */
addLevel({n:67,title:'神殿全新的森林古城',file:'level67.js',c:[1520,2230],
 find:{after:66,from:66,hint:['大帆船時代的海島港口有支望遠鏡，看到的不是海，是森林⋯','聽說從大帆船時代的海島港口往遠處看，會看到一座五顏六色的塔！','大帆船時代的海島港口東北邊，燈塔下面的風景好像特別好。']},
 map:{x:250,y:364,ic:'🥁',name:'神殿全新的森林古城'},next:{pv:()=>(window.TH&&window.TH.PV67?window.TH.PV67():''),btn:'湊近望遠鏡',had:'望遠鏡還對著那座彩色的塔',fresh:'大帆船時代的海島港口，有支望遠鏡對著森林',ride:'ruin67'},
 desc:'從望遠鏡看出去，長滿青苔的舊遺跡一塊一塊變新了！來到<b>神殿剛蓋好</b>的那一天。左邊的<b>小相簿</b>又有四張照片，找到一樣的地方<b>點一下</b>，喀嚓！2 種老朋友加上 <b>10 種古城的新東西</b>。'});
/* 2026-12-26 第 68 關 照相館開幕日（時光照相館系列第 5 關，完結）：入口在第 67 關南邊地上的紙（第 67 關 2 星後）；不畫在冒險地圖上 */
addLevel({n:68,title:'照相館開幕日',file:'level68.js',c:[1550,2230],
 find:{after:67,from:67,hint:['神殿全新的森林古城，地上那張紙怎麼有油漆的味道⋯','聽說有人在神殿全新的森林古城徵小學徒！可是那裡明明沒有店呀。','神殿全新的森林古城南邊，風一吹，好像有什麼東西在地上翻來翻去。']},
 map:{x:100,y:170,ic:'📸',name:'照相館開幕日'},next:{pv:()=>(window.TH&&window.TH.PV68?window.TH.PV68():''),btn:'翻到最後一頁',had:'那張有油漆味的紙還在地上',fresh:'神殿全新的森林古城，有一張紙被風吹得翻來翻去',ride:'album68'},
 desc:'相簿的最後一頁，慢慢浮現一家<b>剛開幕的照相館</b>！夕陽把整條街照成橘色。左邊的<b>小相簿</b>還有四張照片，找到一樣的地方<b>點一下</b>，喀嚓！2 種老朋友加上 <b>10 種照相館的新東西</b>。'});
/* 2026-12-26 第 69 關 年貨大街（年獸來了系列第 1 關）：入口在第 36 關日月潭老街旁的年貨紙箱（第 36 關 2 星後）；不畫在冒險地圖上 */
addLevel({n:69,title:'年貨大街',file:'level69.js',c:[1300,2180],
 find:{after:36,from:36,hint:['日月潭老街那堆年貨紙箱，剛剛好像打了一個噴嚏⋯','聽說從日月潭過去有一條街，整條都是紅通通的，還能一路試吃到底！','想辦年貨嗎？日月潭的湖南邊，老街旁邊好像特別熱鬧。']},
 map:{x:375,y:165,ic:'🧨',name:'年貨大街'},next:{pv:()=>(window.TH&&window.TH.PV69?window.TH.PV69():''),btn:'追著紅尾巴跑',had:'日月潭老街的年貨紙箱後面，隨時有人在打噴嚏',fresh:'日月潭老街的年貨紙箱後面，露出一截紅尾巴',ride:'chase69'},
 desc:'追著一條紅尾巴跑過窄巷，眼前是<b>整條紅通通的年貨大街</b>！廟口在舞獅，老灶腳在炊粿。街上掛著<b>五串鞭炮</b>，點一下，劈哩啪啦⋯⋯好像會嚇出什麼來。2 種老朋友加上 <b>10 種過年的新東西</b>。'});
/* 2026-12-27 第 70 關 三合院圍爐夜（年獸來了系列第 2 關）：入口在第 69 關西邊老灶腳後面的腳印（第 69 關 2 星後）；不畫在冒險地圖上 */
addLevel({n:70,title:'三合院圍爐夜',file:'level70.js',c:[1400,2210],
 find:{after:69,from:69,hint:['年貨大街的老灶腳後面，多了一串毛茸茸的腳印，旁邊還掉著發糕屑⋯','聽說從年貨大街過去，山腳下有棟老房子，今晚的飯菜香到隔壁村都聞得到！','年貨大街西邊，灶腳後面那條小路，好像通到很熱鬧的地方。']},
 map:{x:375,y:165,ic:'🏮',name:'三合院圍爐夜'},next:{pv:()=>(window.TH&&window.TH.PV70?window.TH.PV70():''),btn:'跟著腳印走',had:'年貨大街老灶腳後面的小路，一直飄來飯菜香',fresh:'年貨大街老灶腳後面，有一串毛茸茸的腳印',ride:'dike70'},
 desc:'跟著毛茸茸的腳印走過田埂，山腳下是一棟<b>亮著燈的三合院</b>！大灶還在冒煙，圓桌已經擺好，親戚一個一個回來。地上有<b>五串會發亮的腳印</b>，點一點，跟著它走⋯⋯看看走到底是誰。2 種老朋友加上 <b>10 種圍爐夜的新東西</b>。'});
addRegion({name:'沙漠',ids:[11,12,13,38,39,40,41,42],x:-85,y:392});
/* 2026-11-23 北國雪嶺：第 2 關（冰湖雪祭）去得了才出現大區名 */
addRegion({name:'北國雪嶺',get ids(){const T_=window.TH;return T_&&T_.isOpen(22)?[21,22].concat(T_.isOpen(23)?[23]:[]):[]},x:110,y:-24});
/* 2026-11-19 城堡系列（第 17 關起）隸屬於奇幻小鎮：發現城門廣場之後，遠看只顯示大區名「奇幻小鎮」，放大才看得到「奇幻小鎮」「城堡」兩個名牌；還沒發現時完全不變 */
addRegion({name:'奇幻小鎮',get ids(){const T_=window.TH;if(!T_||!T_.isOpen(17))return [17];return [1,17,18,19,20].filter(n=>n===1||T_.isOpen(n))},x:100,y:244});
/* 2026-11-21w 地圖卡片、收集冊的分組（使用者選 B、b）。新關卡把編號加進某一組；秘境自動放「秘境」。 */
addCardGroup({name:'奇幻小鎮',ic:'🏰',ids:[1,17,18,19,20,202]});
addCardGroup({name:'農莊與森林',ic:'🌾',ids:[2,4,28,29,30]});
addCardGroup({name:'雪山',ic:'❄️',ids:[3,10,15,21,22,23]});
addCardGroup({name:'海島',ic:'⚓',ids:[5,14,16,201]});
addCardGroup({name:'櫻花山城',ic:'🌸',ids:[6,7,8,9,24,25,26,27,31,32,33,34,35]});
addCardGroup({name:'沙漠',ic:'🏜️',ids:[11,12,13,38,39,40,41,42]});
addCardGroup({name:'湖光山色',ic:'🏞️',ids:[36,37]});
addCardGroup({name:'雲上國度',ic:'☁️',ids:[43,44,45,46,47]});
addCardGroup({name:'精靈族森林',ic:'🍃',ids:[48,49,50,51]});
addCardGroup({name:'三國回憶',ic:'🏹',ids:[52,53,54]});
addCardGroup({name:'地底礦車線',ic:'🚂',ids:[55,56,57,58]});
addCardGroup({name:'取經路',ic:'🐵',ids:[59,60,61,62,63]});
addCardGroup({name:'時光照相館',ic:'📷',ids:[64,65,66,67,68]});
addCardGroup({name:'年獸來了',ic:'🧨',ids:[69,70]});

/* 2026-12-02 第 1～20 關路人台詞池（core.js CHATSAY；頭上有對話框的路人約 75% 有台詞） */
if(typeof CHATSAY!=="undefined")Object.assign(CHATSAY,{"1":{"dots":["聽說城堡裡的國王今天要辦宴會耶！","市集那攤的蘋果派好好吃，我已經吃第二個了。","你有看到噴水池裡的金幣嗎？是誰丟的啊？","風車今天轉得特別快，要下雨了嗎？","小鎮的貓好像比人還多⋯","我昨天在森林小路那邊看到一隻好大的松鼠！","等一下要不要一起去放風箏？","聽說東邊小路轉角有一座好高的塔⋯"],"heart":["這束花送你，剛從花圃摘的～","下次我們一起去城堡看衛兵換班好不好？","跟你在小鎮散步最開心了。"],"note":["♪ 小鎮的早晨，鐘聲噹噹響～","♪ 啦啦啦，今天天氣真好～","（跟著笛聲一起哼）嗯嗯嗯～"]},"2":{"dots":["今年的南瓜長得比我的頭還大！","那隻小豬又跑出來了，誰去抓一下？","母雞今天下了五顆蛋耶！","等一下要去幫忙收麥子，好累喔⋯","牛奶剛擠好，要不要喝一杯？","稻草人的帽子被風吹走了啦！"],"heart":["你的臉上沾到泥巴了，好可愛。","這顆草莓最紅，給你吃！","今天晚上一起看星星好不好？"],"note":["♪ 農莊的小雞嘰嘰叫～","♪ 收成囉、收成囉，大家來幫忙～","（一邊澆水一邊哼）啦～啦～"]},"3":{"dots":["泡完溫泉再喝一瓶牛奶，最棒了！","纜車上去的風景超美，你坐過了嗎？","雪人的鼻子是誰偷吃掉的？","結冰的湖可以溜冰耶，等一下去試試看！","我的眼鏡一進溫泉館就全部起霧了⋯","好冷喔，我的腳趾頭都沒感覺了。"],"heart":["圍巾借你，我一點都不冷（發抖）","跟你一起泡溫泉看雪，好幸福～","明年冬天我們還要再來！"],"note":["♪ 雪花飄飄，溫泉暖暖～","♪ 一起堆雪人，堆得高高的～","（泡完溫泉心情好）啦啦啦～"]},"4":{"dots":["這塊石頭上的花紋，好像在說一個故事⋯","你覺得以前住在這裡的人長什麼樣子？","小心腳下，樹根到處都是。","剛剛那個石像的眼睛好像動了一下！？","森林裡好安靜，連鳥叫聲都好清楚。","我們是不是迷路了？——沒有啦，跟著石柱走就對了。"],"heart":["這朵小花好像只開在遺跡裡，送你。","跟你一起探險，什麼都不怕。","等一下休息時，分你一半三明治。"],"note":["♪ 森林深處，有個古老的秘密～","♪ 一步一步，往前探險去～","（跟著鳥叫聲一起哼）啾～啾～"],"mapRead":["照地圖來說，我們應該在⋯咦，地圖拿反了？","往北是遺跡廣場，往西是瀑布⋯還是相反？","這個叉叉的地方，會不會有寶藏？","地圖上沒畫這條小路耶，要不要走走看？"]},"5":{"dots":["今天的漁獲好多，晚餐吃烤魚！","海鷗又來搶我的薯條了！","燈塔晚上會轉圈圈，好漂亮喔。","要不要租獨木舟去小島看看？","我曬太久了，臉紅得像螃蟹。","聽說海上有一間海盜酒館⋯是真的嗎？"],"heart":["這顆貝殼給你，放在耳邊聽得到海浪聲喔。","我們一起看夕陽好不好？","海邊散步，跟你一起最開心。"],"note":["♪ 海浪嘩啦啦，小船搖呀搖～","♪ 椰子樹下，吹著海風～","（跟著海浪的節奏）啦～啦～"],"skTraveler":["請問一下，渡輪是從哪裡上船啊？"],"boat":["划慢一點，我想多看一下海～"]},"6":{"dots":["櫻花開得好滿，像粉紅色的雲！","花瓣掉到我的便當裡了，好浪漫⋯","參道上的攤販糰子超好吃，你吃了嗎？","等一下要去神社抽籤嗎？","小火車開進山裡的那段好漂亮。","拍照要等花瓣飄下來的那一刻！"],"heart":["你頭髮上有一片櫻花瓣，別動⋯好了！","每年都想跟你一起來賞花。","這把櫻花扇子送你～"],"note":["♪ 櫻花飄飄，春天來了～","♪ 花瓣落在小河上，慢慢漂走了～","（坐在樹下哼歌）嗯～嗯～"],"skHanami":["乾杯！祝今年櫻花開得長長久久～","便當裡的玉子燒，誰要最後一塊？","躺在野餐墊上看櫻花，好想睡⋯"],"skParty":["再來一首！再來一首！","大家一起拍手～"]},"7":{"dots":["泡完足湯，腳暖呼呼的。","溫泉蛋要煮幾分鐘才剛好啊？","老街的金魚撈好難，我的紙網一下就破了。","浴衣借我穿好看嗎？","猴子也在泡溫泉耶，好舒服的樣子。","饅頭店門口排好長的隊⋯"],"heart":["你穿浴衣真好看。","這顆溫泉饅頭分你一半。","晚上一起去看老街的燈籠吧。"],"note":["♪ 泡湯泡湯，暖呼呼～","♪ 木屐喀啦喀啦，走在老街上～","（泡著足湯哼歌）啊～好舒服～"],"skMilkMan":["泡完溫泉，來一瓶冰牛奶吧！"]},"8":{"dots":["竹林裡的風聲，沙沙沙的好好聽。","我抽到大吉耶！你呢？——⋯小吉。","鳥居一個接一個，走好久都走不完。","神社的狐狸石像好像在看我們。","洗手要先洗左手還是右手啊？","竹子長得好高，抬頭脖子都痠了。"],"heart":["我們一起掛繪馬許願好不好？","這個御守送你，保佑你天天開心。","竹林好安靜，只聽得到你的聲音。"],"note":["♪ 竹林沙沙，風兒輕輕吹～","♪ 一步一鳥居，慢慢往上走～","（小小聲哼，怕吵到神明）嗯～"]},"9":{"dots":["天守閣好高，上面一定看得到海！","那個武士的盔甲好帥，好重的樣子。","城牆的石頭是怎麼疊上去的啊？","等一下有武士表演，去前面佔位子！","從這裡看雲海，好像在天上。","大旗子被風吹得啪啪響。"],"heart":["在天守閣下面拍一張合照吧！","爬了好久的石階，牽著你就不累了。","這把小扇子送你，上面有櫻花喔。"],"note":["♪ 咚咚咚，太鼓響起來～","♪ 山城上的風，吹呀吹～","（跟著鼓聲一起哼）嘿～咻～"]},"10":{"dots":["我第一次滑雪，跌了十次！","纜車坐到最上面，風超大的。","那個人滑雪板會轉圈耶，好厲害！","中午要吃咖哩還是拉麵？","雪鏡一拿下來，臉上留兩個圈圈⋯"],"heart":["你跌倒的時候，我一定會拉你起來。","這杯熱可可給你暖手。","一起滑到山下好不好？"],"note":["♪ 咻～滑下山坡，雪花飛呀飛～","♪ 白白的山，藍藍的天～","（坐纜車哼歌）啦啦啦～"]},"11":{"dots":["這攤的椰棗好甜，買一袋回去！","駱駝剛剛對我吐口水⋯","綠洲的水好清涼，洗把臉超舒服。","商隊說明天要往沙丘那邊走。","這條毯子的花紋好漂亮，可以殺價嗎？","好熱喔，我的頭巾都濕了。"],"heart":["這個小香包送你，聞起來像玫瑰。","晚上沙漠的星星，跟你一起看最美。","這杯薄荷茶分你喝一口。"],"note":["♪ 駱駝搖呀搖，走過大沙漠～","♪ 綠洲的泉水，叮咚叮咚～","（跟著手鼓的節奏）咚、咚咚～"]},"12":{"dots":["滑沙板衝下去，嘴巴裡都是沙。","再滑一次！這次我要比你快！","沙丘好高，爬上去腿好痠。","你的鞋子裡倒出好多沙喔。","那邊的沙雕是一隻駱駝嗎？","太陽好大，快去喝涼飲！"],"heart":["我們一起坐一塊滑沙板好不好？","夕陽下的沙丘好美，跟你一起看。","你的帽子歪了，我幫你戴好。"],"note":["♪ 咻～滑下沙丘～","♪ 黃黃的沙，藍藍的天～","（一邊爬沙丘一邊哼）嘿咻～嘿咻～"]},"13":{"dots":["金字塔到底是怎麼蓋起來的啊？","石塊好大一塊，一個要幾個人搬？","聽說裡面有好多暗門⋯","那邊挖到新的東西了，快去看！","好熱，我想躲在金字塔的影子裡。","你覺得法老王的貓叫什麼名字？"],"heart":["在金字塔前面拍一張合照吧！","這個小護身符送你，保平安。","跟你一起探險，曬黑也沒關係。"],"note":["♪ 一塊石頭、兩塊石頭，疊呀疊～","♪ 沙漠裡的金字塔，又高又大～","（一邊挖一邊哼）嘿～嘿～"]},"14":{"dots":["浮潛看到好多魚，還有一隻大海龜！","牛頭山真的有點像牛頭耶。","機車騎一圈島要多久啊？","海底溫泉晚上泡最舒服。","梅花鹿一直跟著我，牠是不是想吃我的餅乾？","防曬乳擦不夠，我的手臂都紅了。"],"heart":["一起看海上的日出好不好？","這顆漂亮的珊瑚石給你（撿的，不是摘的喔）。","跟你一起騎車環島，最開心了。"],"note":["♪ 小島的海風，吹呀吹～","♪ 海龜慢慢游，游回家～","（躺在沙灘上哼）嗯～嗯～"]},"15":{"dots":["洞窟裡好溫暖，原來是地熱啊。","那邊的岩漿紅紅的，好像會冒泡。","蒸籠裡的饅頭是用地熱蒸的喔！","小心，地板好滑。","頭上那群蝙蝠在睡覺，小聲一點。","鐘乳石一滴一滴的，要長好幾百年耶。"],"heart":["洞窟有點暗，抓緊我的手。","這顆亮亮的小石頭送你。","跟你一起探險，一點都不怕黑。"],"note":["♪ 滴答滴答，洞窟在唱歌～","（聲音在洞裡迴盪）啦～啦～啦～","♪ 暖暖的石頭，暖暖的風～"]},"16":{"dots":["（咕嚕咕嚕）你說什麼？我聽不到！","那隻魟魚飛過去了，好像在飛耶！","海底郵筒真的寄得出去嗎？","鯨魚剛剛從上面游過去，好大！","海帶田收成了，晚上吃海帶湯。","小丑魚躲進海葵裡了。"],"heart":["（比手勢）你、看、那、隻、海、龜！","這個小貝殼送你，在海底撿的。","跟你一起潛水，什麼都好美。"],"note":["♪ 咕嚕咕嚕，泡泡往上飄～","♪ 小魚游呀游，游到我身邊～","（吐出一串音符形狀的泡泡）"]},"17":{"dots":["吊橋放下來的聲音好大聲！","衛兵站那麼久，腳不會痠嗎？","下午有長槍比武，要去看嗎？","老鷹剛剛停在鷹匠的手上，好帥！","城堡的蘋果園蘋果好紅。","護城河裡有大魚嗎？"],"heart":["比武冠軍會把花送給誰呢？","這顆蘋果最大，給你。","跟你一起逛城堡，好像在故事書裡。"],"note":["♪ 城門開了，大家快來看～","♪ 騎士騎馬，噠噠噠～","（跟著號角聲哼）嘟～嘟嘟～"]},"18":{"dots":["宮廷院的噴水池，陽光下好亮。","西洋棋的棋子比我還高！","午茶時間到了嗎？我肚子好餓。","那座綠籬迷宮，聽說有人走進去就出不來⋯","玫瑰拱門好香喔。","馬車上的白馬好漂亮。"],"heart":["在玫瑰拱門下拍張照吧！","這朵玫瑰送你，花匠說可以摘一朵。","一起去盪鞦韆好不好？"],"note":["♪ 午後的花園，蝴蝶飛呀飛～","♪ 噴水池嘩啦啦，陽光暖洋洋～","（跟著鳥舍的鳥一起哼）啾啾～"]},"19":{"dots":["（小小聲）這本書好好看，借我看一下。","（小小聲）螺旋梯爬上去，頭好暈⋯","（小小聲）你找到那本地圖集了嗎？","（小小聲）印刷機在印新的報紙耶。","（小小聲）館員在看我們了，安靜一點⋯","（小小聲）這本字典比我的頭還厚。"],"heart":["（小小聲）這本詩集送你⋯啊不行，是圖書館的。","（小小聲）坐在窗邊一起看書好不好？","（小小聲）你最喜歡的故事是哪一本？"],"note":["（館員看了一眼）⋯⋯（馬上閉嘴）","（用氣音哼）♪ 翻呀翻，書頁沙沙響～","（小小聲）♪ 午後的陽光照在書上～"]},"20":{"dots":["國王打了勝仗，今天的宴會超豪華！","浮在空中的蠟燭不會掉下來嗎？","那隻烤雞好大，我想吃雞腿。","後廚好像一直有奇怪的火光⋯","吟遊詩人等一下要唱國王的故事。","好多賀禮喔，還有櫻花山城送的盆景！"],"heart":["等一下的舞會，可以跟我跳一支舞嗎？","這塊蛋糕最漂亮，留給你。","跟你一起參加晚宴，好開心。"],"note":["♪ 乾杯乾杯，為國王乾杯～","（跟著豎琴的音樂一起哼）啦～啦～","♪ 勝利的宴會，大家一起唱～"]}});
