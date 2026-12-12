/* 奇幻小鎮大搜查．冒險者公會（2026-12-01c 正式版）
   入口：第 1 關東邊小路轉角的石造塔樓，點門口的「公會接待姊姊」→ 問要不要進去 → 載入這個檔案 → H.GUILD.open()。
   開放條件：H.guildOn()（level1.js；現在＝測試模式才出現，正式開放＝前 20 關完成後再改那裡）。
   設計：《未來構想-新玩法》〈二〉；台詞：《公會委託人台詞》。
   ── 玩法 ──
   委託板每天補滿 3 張、每天可換 1 張；國王的金色委託每週 1 張（不能換，完成算 2 張，集點卡蓋金色王冠章）；老騎士的升階委託（隨階段變難，見 EXAMSET）。
   一張委託＝同一類的東西，只出玩家收集冊裡已經有的東西（一般找東西的主線關卡，秘境、室內不出），難度跟著階級走（見 DTIER）。
   收下委託 →「🧭 出發做委託」打開委託模式 → 自己挑地圖上的關卡進去（不提示在哪一關）。
   委託模式（core.js GHOOK）：那一關有委託要的東西，每種放 2～4 個，物件列只列這些、顯示合計；不算星星；小故事、幸運草、干擾物照舊；找齊可以留下來繼續逛。
   回公會按「回報完成」→ 委託人道謝、集點卡蓋章、累計張數（階級）、地區／專長／委託人好感。
   ── 存檔 townhunt-guild ──（townhunt- 開頭，雲端存檔會一起上傳）
   {v,day,wk,vis,board,gold,exam,swap,mode,seq,done,stamps,cards,crown[],reg[8],cat[8],req{},title,pass}；委託 {id,k,c,w,its,t,tr 難度階,g 金色,x 升階} */
(function(){
const H=window.TH;if(!H||H.GUILD)return;
const OL=H.OL||'#2b2420';

/* ================= 資料 ================= */
const CAT=['糧食','工具','衣物飾品','花草自然','小動物','寶物','文具書本','樂器玩具'];
const REGIONS=[['奇幻小鎮',[1,17,18,19,20],['小鎮跑腿','城堡信差','王室心腹']],['農莊與森林',[2,4,28,29,30],['農莊幫手','森林嚮導','遺跡守護者']],['雪山',[3,10,15],['雪地旅人','雪嶺嚮導','雪山之星']],
 ['海島',[5,14,16],['港口水手','海島船長','海洋傳說']],['櫻花山城',[6,7,8,9],['參道旅人','山城武士','天守閣貴客']],['沙漠',[11,12,13],['駝隊學徒','沙漠行者','綠洲之主']],['北國雪嶺',[21,22,23],['雪橇助手','馴犬師','極光守望者']],['隱之里',[24,25,26,27],['隱之里的訪客','隱之里的門人','隱之里的上忍']],['武士回憶',[31,32,33],['陣營小幫手','本陣傳令','天下軍師']]];
const REGOF=n=>REGIONS.findIndex(R=>R[1].includes(n));
const WHY=[['暴風雪要來了，存糧不夠。','客人一下子來太多，全吃光了。','要辦慶祝會，材料還差好多。'],['工具又被借光了。','東西壞了要換新的。','徒弟弄丟了一整箱。'],['天氣突然變冷了。','要參加舞會，卻沒東西可以穿戴。','晾著的被風吹走了。'],
 ['想送一份驚喜禮物。','花園要重新整理。','做果醬的季節到了。'],['小傢伙們想要新玩伴。','收藏櫃空了一格。','孩子們吵著要。'],['寶箱被打翻，散落一地。','要辦一場展覽。','傳說裡的寶物好像出現了。'],
 ['要寫好多好多信。','書房被小動物翻亂了。','學生們的東西不夠用。'],['慶典要開始了，樂隊還缺東西。','孩子們吵著要玩。','表演前一天全弄丟了。']];
const GOLDWHY=['王國慶典要開始了，什麼都要最好的！','外國使節要來訪，得準備像樣的禮物。','本王突然想到一個好主意（每次都是突然）。'];
/* 2026-12-05g 使用者：改成 10 大階 × 5 小階（Ⅰ～Ⅴ）。G.pass＝考過幾次升階委託（0～9）；每升一大階都要先考老騎士的升階委託。
   每日委託難度沿用原本 5 階（DTIER），用 TIER[G.pass] 對應：見習 0、正式 1、熟練 2、資深 3、專家以上 4（門檻和舊版 15／45／95／175 差不多，舊存檔 pass 0～4 直接沿用）。 */
const RANKS=['見習','正式','熟練','資深','專家','菁英','大師','宗師','傳奇','巔峰'],SUB=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'],TOPR=RANKS.length-1,NS=5;
const RANKN=[[0,1,3,6,10],[15,21,27,33,39],[45,55,65,75,85],[95,110,125,140,155],[170,190,210,230,250],[270,295,320,345,370],[395,425,455,485,515],[545,580,615,650,685],[720,760,800,840,880],[920,960,1005,1050,1095]];
const TIER=[0,1,2,3,4,4,4,4,4,4],tierNow=()=>TIER[Math.min(G.pass,TOPR)];
const EXAMLINE=['想升正式？先證明你分得清松果和石頭！','熟練冒險者要有耐心，這次的東西藏得比較深。','資深的眼睛要像老鷹⋯⋯不是像貓，我怕貓。','專家可不是叫好玩的，這次的東西散得很遠。','菁英冒險者，要跑遍每個地區才算數。','大師的考題，連我年輕時都考了兩次。','宗師⋯⋯這兩個字我自己都還沒拿到呢。','傳奇冒險者要讓吟遊詩人有東西可以唱。','最後一題了。完成它，你的名字就會刻在公會的牆上——在我旁邊，字要比我小一點。'];
/* 2026-12-08c 老騎士新台詞：配合每次考試的新找法，考卷真的是新找法（剪影、謎語⋯）才用；還沒上線的找法、已經發出去的舊考卷用 EXAMLINE */
const EXAMNEW=['想升正式？先證明你看影子也認得出東西！','熟練冒險者要會動腦。東西叫什麼？自己猜。','資深的眼睛要像老鷹⋯⋯不是像貓，我怕貓。小心假貨！','專家得學會聽故事。我只講一次——好吧，忘了可以再看。','影子歪了？不是我畫歪的，是那天的太陽喝醉了。','大師的謎語，連出題的我都要看答案。','這批假貨做得太好，我花了三個月薪水才發現。','傳奇的路很長。我的回憶也是，請坐好。','最後一題了。完成它，你的名字就會刻在公會的牆上——在我旁邊，字要比我小一點。'];
/* 謎語考（第 2 次，正式→熟練）：id → [第一句, 提示句（第 4 天）, 難謎語（第 6 次考試用，還沒做）] */
const RIDDLE={
 hourglass12:['肚子細細的，翻個身又重新上班','裡面的沙在幫你數時間','上面越窮，下面越富'],
 sunflower:['脖子整天跟著太陽轉','黃花瓣圍著一張大圓臉','一輩子只追一個對象，晚上就低頭想他'],
 snail:['出門從不鎖門，因為房子在背上','走過的路亮亮的','趕路趕了一整天，還在同一面牆上'],
 umbrella:['晴天沒人理，下雨搶著要','撐開像一片大葉子','自己淋得濕答答，主人卻很滿意'],
 anchor:['一下水就不想走','船要休息全靠它','越沉得住氣，大家越放心'],
 hermit:['房子是撿來的，長大就搬家','走路橫橫的，背著貝殼','一生搬好幾次家，從來不付房租'],
 spyglass:['閉一隻眼，遠的就變近的','拉長長，船長最愛','不用走一步，就能先到對岸看看'],
 bottle:['沒有郵票，靠海浪送','住在玻璃裡的一封話','寄的人不知道寄給誰'],
 carrot:['身體躲土裡，頭髮露外面','兔子看到會眼睛發亮','被拔頭髮的時候，整個人都跟著出來'],
 corn:['穿好幾層衣服，滿身都是牙','剝開是金黃色','牙齒多到數不清，卻從來不咬人'],
 sk_orizuru:['有翅膀不會叫，一張紙變的','摺滿一千隻可以許願','先被折騰好幾次，才學會站著'],
 sk_furin:['風一來就講話，風走了就安靜','掛在屋簷下叮叮響','看不見的客人一到，它就通報'],
 sk_kazaguruma:['沒有腳，一直轉圈圈','拿著它跑會更開心','你越喘，它越高興'],
 snowman:['最怕別人給他溫暖','身體圓圓兩三層','春天一到就不告而別，只留下帽子'],
 mitten:['兩個好朋友，各住五位房客','冬天幫手取暖','少了另一半，這一半就常被冷落'],
 scarf:['天一冷就抱住你的脖子','長長的，紅紅的','繞來繞去，只為了不讓風鑽進來'],
 quill19:['以前會飛，現在會寫字','喝墨水才肯工作','離開翅膀以後，才開始會說故事'],
 globe19:['整個世界轉一圈只要一秒','圓圓的，上面有海有陸','手指一點就出國，連行李都不用'],
 watch19:['住在口袋裡，一直滴滴咕咕','打開蓋子看時間','有臉有手沒有腳，卻一直在走'],
 key:['個子小，專門叫醒鎖住的門','亮晶晶的金色','只認得一位老朋友，轉一下就打招呼'],
 letter:['肚子裡裝著不好意思說的話','封口有一顆心','嘴巴黏得緊緊的，撕破了才肯說'],
 pinecone:['樹上掉下的小寶塔','松鼠的零食櫃','下雨把門關緊，天晴一扇扇打開'],
 cactus11:['想抱它的人都後悔了','全身是刺，很耐渴','主人忘了澆水，它反而鬆一口氣'],
 pumpkin:['本來是菜，被挖空後笑得很開心','肚子裡會發光','腦袋空空，眼睛卻很亮']};
const HEARTN=[2,5,10];
/* 物件：id → [名稱, 類別, [第幾關…]]（第 1～23 關的 12 種；12-01 從各關 types 整理） */
const ITEMS={"pass33":["通行手形",6,[33]],"hyo33":["拍子木",7,[33]],"lan33":["御用提燈",1,[33]],"jitte33":["十手",1,[33]],"tebk33":["防火手桶",1,[33]],"kin33":["巾着錢袋",2,[33]],"sao33":["棹秤",1,[33]],"kasa33":["朱紅番傘",2,[33]],"koma33":["彩繪木馬",4,[33]],"chisel32":["石鑿",1,[32]],"sumi32":["墨壺",1,[32]],"duck32":["木雕鴨",4,[32]],"frog32":["陶青蛙",4,[32]],"lotus32":["粉紅睡蓮",3,[32]],"iris32":["紫菖蒲",3,[32]],"maga32":["勾玉",5,[32]],"mirror32":["鏡台銅鏡",5,[32]],"board32":["木板設計圖",6,[32]],"ink32":["長方硯台",6,[32]],"shell32":["尖螺殼",3,[32]],"gourd31":["酒葫蘆",0,[31]],"yumi31":["長弓",1,[31]],"utsubo31":["箭筒",1,[31]],"oni31":["竹皮飯糰",0,[31]],"waraji31":["草鞋",2,[31]],"jingasa31":["陣笠",2,[31]],"shogi31":["折凳",1,[31]],"kote31":["籠手",2,[31]],"jar30":["螢火蟲玻璃罐燈",1,[30]],"seed30":["月光種子袋",3,[30]],"trow30":["小鏟子",1,[30]],"fea30":["烏鴉羽毛",3,[30]],"cook30":["星形餅乾",0,[30]],"turn30":["蕪菁精靈",4,[30]],"vkey30":["藤蔓鑰匙",5,[30]],"bud30":["發光花苞",3,[30]],"broom30":["掃帚",1,[30]],"dew30":["露水瓶",5,[30]],"fid29":["小提琴",7,[29]],"rib29":["冠軍緞帶",5,[29]],"scw29":["稻草人布偶",7,[29,30]],"tong29":["烤玉米夾",1,[29]],"acc29":["手風琴",7,[29]],"mug29":["木酒桶杯",0,[29]],"wrt29":["麥束花環",3,[29]],"pic29":["格紋野餐籃",2,[29]],"shoe29":["馬蹄鐵",5,[29]],"peel29":["烤派鏟",1,[29]],"ladd28":["果園木梯",1,[28]],"appl28":["蘋果箱",0,[28]],"hoe28":["小鋤頭",1,[28]],"cidr28":["蘋果酒瓶",0,[28]],"bsmk28":["蜂煙壺",1,[28]],"spin28":["紡錘",1,[28]],"flour28":["麵粉袋",0,[28]],"pie28":["蘋果派",0,[28]],"bhat28":["養蜂紗帽",2,[28]],"vane28":["風向雞",5,[28]],"fu27":["雷火符",5,[27]],"hyo27":["兵糧丸布袋",0,[27]],"kugu27":["傀儡木偶",7,[27]],"hai27":["金葫蘆獎盃",5,[27]],"hota27":["繃帶卷",1,[27]],"fuin27":["封印陶壺",5,[27]],"kame27":["龜殼陶笛",7,[27]],"rai27":["雷光石",3,[27]],"pom27":["垂穗彩球",7,[27]],"gun27":["裁判軍配扇",1,[27,31]],"hitai26":["護額",2,[26,27]],"ramen26":["拉麵",0,[26]],"tai26":["鯛魚燒",0,[26]],"cat26":["招財貓",5,[26]],"key26":["大門鑰匙",1,[26,33]],"nomi26":["石匠鑿子",1,[26]],"sensu26":["紅摺扇",2,[26]],"musubi26":["梅花繩結",2,[26]],"koma26":["陀螺",7,[26]],"chochin26":["小紅燈籠",1,[26]],"ken25":["忍者刀",1,[25]],"fude25":["毛筆",6,[25]],"suzuri25":["硯台",6,[25]],"soro25":["算盤",1,[25,26]],"maki25":["撒菱",1,[25]],"fuki25":["吹箭筒",1,[25]],"ha25":["變身葉子",3,[25]],"rin25":["訓練鈴鐺",7,[25]],"ben25":["竹皮便當",0,[25]],"fuda25":["畢業木牌",5,[25]],"shuri24":["手裡劍",5,[24,25]],"kunai24":["苦無",1,[24,26]],"scroll24":["忍術卷軸",6,[24,25]],"smoke24":["煙霧彈",5,[24,27]],"hook24":["鉤繩",1,[24]],"mizu24":["水蜘蛛",1,[24]],"kasa24":["斗笠",2,[24]],"tube24":["竹筒水壺",0,[24,31]],"oni24":["飯糰",0,[24]],"fue24":["竹笛",7,[24]],"hat":["紫色魔法帽",2,[1,17]],"key":["金鑰匙",5,[1,2,3,4,5,6]],"potion":["粉紅藥水",5,[1,17]],"fish":["藍色小魚",4,[1]],"mushroom":["紅點蘑菇",3,[1]],"cat":["黑貓",4,[1,2,3]],"pumpkin":["南瓜燈",7,[1,17,29]],"star":["笑臉星星",7,[1,2]],"letter":["愛心信封",6,[1,2,3]],"snail":["蝸牛",4,[1,2]],"cake":["草莓蛋糕",0,[1,17]],"umbrella":["綠雨傘",2,[1,2]],"carrot":["紅蘿蔔",0,[2]],"egg":["雞蛋",0,[2,3,15]],"corn":["玉米",0,[2,29]],"milk":["牛奶罐",0,[2]],"sunflower":["向日葵",3,[2]],"apple":["紅蘋果",0,[2]],"scarf":["紅圍巾",2,[3]],"mitten":["愛心毛線手套",2,[3,21]],"cocoa":["熱可可",0,[3,10,22]],"tub":["溫泉木桶",1,[3,15]],"skis":["紅色滑雪板",7,[3]],"pinecone":["松果",0,[3,4,10]],"beanie":["橘色毛線帽",2,[3]],"snowman":["戴帽小雪人",4,[3,21]],"coin":["古代金幣",5,[4]],"scarab":["金色聖甲蟲",4,[4]],"mask":["翡翠古代面具",5,[4]],"scroll":["藏寶圖卷軸",6,[4]],"magnifier":["放大鏡",1,[4]],"ruby":["紅寶石",5,[4]],"brush":["考古毛刷",1,[4]],"compass":["黃銅羅盤",1,[4,5,6,11,12,13]],"amphora":["古陶罐",5,[4,11,12,13]],"parrot":["藍色鸚鵡",4,[4]],"starfish":["橘色海星",3,[5,14]],"hermit":["寄居蟹",4,[5]],"bottle":["瓶中信",6,[5,16]],"anchor":["船錨",1,[5,16,32]],"pearl":["珍珠貝",3,[5,14]],"sailorhat":["水手帽",2,[5]],"spyglass":["單筒望遠鏡",1,[5]],"sk_dango":["三色糰子",0,[6,7,24]],"sk_wagasa":["油紙傘",2,[6,7]],"sk_kanzashi":["櫻花髮簪",2,[6]],"sk_jubako":["重箱便當",0,[6]],"sk_kitsune":["狐狸面具",2,[6]],"sk_chochin":["紙燈籠",7,[6]],"sk_sakuramochi":["櫻餅",0,[6]],"sk_matcha":["抹茶碗",1,[6]],"sk_temari":["手鞠球",7,[6]],"sk_orizuru":["紙鶴",7,[6]],"sk_maneki":["招財貓",4,[7,8]],"sk_furin":["風鈴",7,[7,8]],"sk_geta":["木屐",2,[7]],"sk_daruma":["達摩",5,[7]],"sk_manju":["溫泉饅頭",0,[7]],"sk_sensu":["折扇",2,[7]],"sk_towel":["溫泉手巾",2,[7]],"sk_kazaguruma":["紙風車",7,[7]],"sk_milk":["玻璃瓶牛奶",0,[7]],"sk_kingyo":["金魚水袋",4,[7]],"sk_omamori":["御守",5,[8,9]],"sk_ema":["繪馬",5,[8,9]],"sk_kagura":["神樂鈴",7,[8]],"sk_omikuji":["御神籤筒",6,[8]],"sk_hishaku":["手水勺",1,[8]],"sk_komainu":["狛犬小像",4,[8]],"sk_takekopter":["竹蜻蜓",7,[8,24]],"sk_shimenawa":["注連繩",5,[8]],"sk_shishi":["鹿威",7,[8]],"sk_goshuin":["御朱印帳",6,[8]],"sk_kabuto":["武士頭盔",2,[9,31]],"sk_shachi":["金鯱",5,[9]],"sk_kakejiku":["掛軸",6,[9]],"sk_shogi":["將棋棋子",7,[9]],"sk_kamonflag":["家紋旗",5,[9]],"sk_chagama":["鐵茶釜",1,[9]],"sk_tenshumodel":["天守閣模型",5,[9]],"sk_inkan":["印章",6,[9,33]],"sk_taiko":["陣太鼓",7,[9,31]],"sk_onigawara":["鬼瓦",5,[9,33]],"board902":["單板滑雪板",7,[10]],"brooch902":["雪花胸針",2,[10]],"goggles902":["滑雪護目鏡",2,[10]],"helmet902":["滑雪安全帽",2,[10]],"pass902":["滑雪票",1,[10]],"warmer902":["暖暖包",1,[10,23]],"fondue902":["起司火鍋",0,[10]],"antler902":["鹿角裝飾",3,[10]],"icicle902":["冰柱",3,[10]],"marsh902":["烤棉花糖",0,[10,22]],"teapot11":["銅茶壺",1,[11]],"lamp11":["魔法神燈",5,[11]],"dates11":["椰棗串",0,[11]],"pomegranate11":["石榴",0,[11]],"fennec11":["耳廓狐玩偶",4,[11]],"drum11":["手鼓",7,[11]],"nazar11":["藍眼護符",5,[11]],"sandbottle11":["彩沙瓶",7,[11]],"cactus11":["小仙人掌盆栽",3,[11]],"carpet11":["條紋地毯捲",2,[11]],"sandboard12":["滑沙板",7,[12]],"goggles12":["防沙護目鏡",2,[12]],"saddleblanket12":["駱駝織鞍毯",2,[12]],"waterskin12":["皮水袋",1,[12]],"bell12":["駱駝銅鈴",7,[12]],"flags12":["賽跑彩旗串",7,[12]],"hourglass12":["沙漏",1,[12]],"scarab12":["金色聖甲蟲",4,[12]],"palmfan12":["棕櫚葉扇",2,[12]],"telescope12":["黃銅望遠鏡",1,[12]],"brush13":["考古小刷子",1,[13]],"lens13":["放大鏡",1,[13]],"papyrus13":["莎草紙卷",6,[13]],"mask13":["法老黃金面具",5,[13]],"eye13":["荷魯斯之眼石板",5,[13]],"catstat13":["貓神小雕像",4,[13]],"ankh13":["安卡符號",5,[13]],"collar13":["青金石項圈",2,[13]],"mummy13":["小木乃伊玩偶",4,[13]],"shard13":["象形文字陶片",5,[13]],"mask14":["浮潛面鏡",1,[14]],"buoy14":["紅白浮球",7,[14]],"deer14":["梅花鹿玩偶",4,[14]],"towel14":["條紋浴巾捲",2,[14]],"turtle14":["海龜吊飾",4,[14]],"coral14":["大香菇珊瑚模型",7,[14]],"chime14":["貝殼風鈴",7,[14]],"flip14":["夾腳拖",2,[14]],"lhmodel14":["燈塔模型",7,[14]],"sun14":["防曬乳",1,[14]],"headlamp15":["礦工頭燈",1,[15]],"sulfur15":["硫磺結晶",3,[15]],"geode15":["紫水晶晶洞",3,[15]],"thermo15":["溫度計",1,[15]],"bat15":["倒掛小蝙蝠玩偶",4,[15]],"cart15":["小礦車模型",7,[15]],"pick15":["十字鎬",1,[15]],"shroom15":["發光藍蘑菇",3,[15]],"salamander15":["白色小蠑螈玩偶",4,[15]],"map15":["洞窟探險地圖",1,[15]],"coin16":["海盜金幣",5,[16]],"chest16":["小寶箱",5,[16]],"helm16":["船舵",1,[16]],"tmap16":["藏寶圖",6,[16]],"oillamp16":["船用油燈",1,[16]],"conch16":["海螺號角",7,[16]],"nautilus16":["鸚鵡螺殼",3,[16]],"puffer16":["河豚玩偶",4,[16]],"seahorse16":["海馬吊飾",4,[16]],"crown16":["小金皇冠",5,[16]],"helmet17":["騎士頭盔",2,[17]],"shield17":["紋章盾牌",5,[17]],"gkey17":["城門大鑰匙",5,[17,19]],"scroll17":["封蠟捲軸信",6,[17,18]],"horn17":["號角",7,[17]],"lute17":["魯特琴",7,[17,20]],"goblet17":["高腳金杯",5,[17,20]],"gaunt17":["鐵手套",2,[17]],"shears18c":["修枝大剪刀",1,[18]],"can18c":["銅澆花壺",1,[18]],"pearl18c":["珍珠項鍊",2,[18]],"mallet18c":["槌球木槌",7,[18]],"cage18c":["金色鳥籠",5,[18]],"rose18c":["玫瑰花束",3,[18]],"cup18c":["骨瓷茶杯組",5,[18]],"sundial18c":["日晷",5,[18]],"feather18c":["孔雀羽毛",3,[18]],"parasol18c":["蕾絲陽傘",2,[18]],"snail18c":["花園蝸牛",4,[18]],"tome19":["紫色扣鎖古書",6,[19]],"quill19":["羽毛筆",6,[19]],"ink19":["墨水瓶",6,[19]],"glass19":["圓框眼鏡",2,[19]],"lens19":["放大鏡",1,[19]],"globe19":["桌上地球儀",6,[19]],"bmark19":["流蘇書籤",6,[19]],"wax19":["封蠟印章",6,[19]],"owl19":["小貓頭鷹",4,[19]],"abc19":["字母積木",7,[19]],"watch19":["懷錶",5,[19,30]],"drum18":["烤雞腿",0,[20]],"cdl18":["三叉銀燭台",1,[20]],"honey18":["蜂蜜罐",0,[20,28]],"cheese18":["起司輪",0,[20,28]],"jelly18":["搖晃的果凍",0,[20]],"bell18":["金色餐鈴",7,[20]],"pep18":["胡椒研磨罐",1,[20]],"cloche18":["銀色圓頂餐蓋",1,[20]],"invit18":["蠟封邀請函",6,[20]],"wreath18":["編織麵包環",0,[20]],"snowshoe21":["雪鞋",2,[21]],"bells21":["雪橇鈴",7,[21]],"lantern21":["煤油提燈",1,[21,23]],"furhat21":["灰色護耳毛帽",2,[21]],"bone21":["狗狗骨頭玩具",7,[21]],"deertoy21":["木雕小馴鹿",4,[21]],"socks21":["北歐花紋毛線襪",2,[21]],"axe21":["伐木小斧",1,[21]],"basket21":["樺樹皮籃",1,[21]],"sausage21":["烤香腸串",0,[21]],"swan22":["冰雕小天鵝",4,[22]],"globe22":["雪花玻璃球",7,[22]],"skate22":["花式溜冰鞋",2,[22]],"sbclip22":["雪球夾",7,[22]],"cookie22":["雪花糖霜餅乾",0,[22]],"muffs22":["毛茸茸耳罩",2,[22]],"curl22":["冰壺",7,[22]],"chisel22":["雕冰鑿子",1,[22]],"chest22":["烤栗子紙袋",0,[22]],"cone22":["冰淇淋甜筒",0,[22]],"scope23":["天文望遠鏡",1,[23]],"plani23":["星座盤",6,[23]],"axe23":["冰斧",1,[23]],"rope23":["登山繩",1,[23]],"feather23":["雪鴞羽毛",3,[23]],"therm23":["保溫瓶",1,[23]],"anemo23":["風速計",1,[23]],"meteor23":["發光隕石",3,[23]],"cramp23":["冰爪",1,[23]],"mug23":["琺瑯露營杯",1,[23]],"ring":["紅白救生圈",1,[5]],"coconut":["椰子",0,[5]],"duck":["黃色小鴨",7,[5]]};
/* 委託人：n＝家鄉那一關（決定地區、要先過關才會來）；o＝頭像；say＝口頭禪；h＝好感三句話 */
const W='#fbf6ea';
const P={
 girl:{name:'小女孩',n:1,o:{skin:'#f6d3b3',hair:'#6b4a2e',shirt:'#e98aa0',hs:2},say:'等一下等一下！我話還沒說完！',h:['小白貓今天睡在我的作業簿上，所以我沒寫作業。','我長大要當魔法師，現在只會讓襪子消失。','你是我的第二好朋友！第一名是小白貓，牠不能讓。']},
 post:{name:'小信差',n:17,o:{skin:'#efc29e',hair:'#4a3424',shirt:'#c9483a',hs:0,hat:4},say:'急件！急件！⋯⋯咦，這封是我自己的。',h:['信鴿送信比我快，牠還不用午休。','我送過最遠的一封信，結果是寄給隔壁的。','以後你的信我第一個送！不收郵資，收一塊餅乾。']},
 princess:{name:'小公主',n:18,o:{skin:'#f8dcc4',hair:'#e8c060',shirt:'#e9a0c8',hs:2},tiara:1,say:'本公主命令你⋯⋯呃，拜託你啦！',h:['小白兔今天又把我的緞帶當早餐了。','其實我槌球打很爛，上次一桿把球打進噴水池。','我決定封你為「本公主的好朋友」，這是公主命令，不能拒絕喔！']},
 pupil:{name:'小學徒',n:19,o:{skin:'#f1c9a5',hair:'#3b2a22',shirt:'#6f7fa8',hs:0},say:'噓——圖書館要安靜！⋯⋯是我太大聲了嗎？',h:['逗點今天睡在《貓的歷史》上面，好像在查自己的祖先。','我讀了好多書，最喜歡的是⋯⋯有圖的那幾本。','我幫你辦了一張借書證，背面畫了逗點，雖然看起來像一顆馬鈴薯。']},
 chef:{name:'主廚',n:20,o:{skin:'#efc29e',hair:'#5a3b26',shirt:W,hs:0},toque:1,say:'火候！火候最重要！⋯⋯咦，什麼東西焦了？',h:['小幫手偷吃果凍，被果凍黏住整整一個下午。','我做菜從不試吃，因為一試就停不下來。','國王的宴會，我偷偷幫你留一隻最大的雞腿。噓！']},
 farmer:{name:'農夫',n:2,o:{skin:'#e3b088',hair:'#6b4a2e',shirt:'#6f9a5a',hs:0},straw:1,say:'哎呀，忙到連雞都在幫忙了！',h:['小豬學會自己開柵欄，現在換我被關在外面。','今年的玉米長得比我還高，害我在田裡迷路。','我把一隻小豬取了你的名字！牠很胖⋯⋯這是讚美喔。']},
 captain:{name:'探險隊長',n:4,o:{skin:'#e8b98f',hair:'#5a3b26',shirt:'#8a9a5b',hs:0,hat:6},say:'出發！⋯⋯等等，地圖拿反了。',h:['我的貓比我先找到三個遺跡入口。','我探險二十年，最怕的是⋯⋯蝴蝶，不要說出去。','以後我的探險日記，你的名字寫在第一頁！貓寫在封面。']},
 monkey:{name:'猴子媽媽',n:3,ani:'monkey',say:'吱吱⋯⋯啊，我是說，你好！',h:['寶寶又把紅圍巾當成香蕉皮在剝。','泡溫泉是我的興趣，泡到睡著是我的專長。','下次泡溫泉，我把最暖的位子讓給你——只讓五分鐘喔。']},
 lodge:{name:'山屋老闆娘',n:10,o:{skin:'#f1cfae',hair:'#8a5a34',shirt:'#c9483a',hs:2},say:'哎呀呀～冷到骨頭都在發抖！',h:['小松鼠又藏起護目鏡，還戴著我的老花眼鏡跑掉了。','我年輕時可是滑雪冠軍喔⋯⋯兒童組的。','山屋永遠留你一杯熱可可，棉花糖放三顆，平常只給兩顆！']},
 geo:{name:'地質學家姊姊',n:15,o:{skin:'#f3cfb0',hair:'#2e2420',shirt:'#c79a4a',hs:2},say:'看！這塊石頭⋯⋯好普通喔。',h:['小鼴鼠的頭燈比我的還亮，我很不服氣。','我的口袋裡隨時有十顆石頭，每次過門口的檢查都很麻煩。','送你一顆我最喜歡的石頭！別嫌棄，它很有個性。']},
 granny:{name:'燈塔奶奶',n:5,o:{skin:'#f1cfae',hair:'#d9d4cc',shirt:'#6f93c4',hs:2},say:'乖孩子，來來來，先吃顆糖。',h:['小海豹游出港口，結果叼了一條魚回來送我。','這座燈塔我顧了五十年，燈泡只換過⋯⋯好啦，我忘了。','起霧的晚上，我會為你多點一盞燈。反正電費是鎮長付的。']},
 inn:{name:'民宿阿姨',n:14,o:{skin:'#e7b994',hair:'#3b2a22',shirt:'#5fae9c',hs:2},say:'來喔來喔，先吃再說！',h:['小梅花鹿把我編的花圈吃掉一半，剩下一半還戴著。','我民宿的招牌菜是炒飯，因為我只會炒飯。','你的房間我永遠留著。晚上有怪聲別怕，那是小梅花鹿在打呼。']},
 diver:{name:'潛水隊長阿姨',n:16,o:{skin:'#d9a57a',hair:'#2e2420',shirt:'#3e7fb0',hs:0},say:'深呼吸！⋯⋯好，可以吐氣了。',h:['小海豚把泳圈當呼拉圈在轉。','我潛水三十年，還是會被河豚嚇到。','下次潛水你跟在我後面——河豚出現的話，換你在前面。']},
 hanami:{name:'賞花阿嬤',n:6,o:{skin:'#f1cfae',hair:'#d9d4cc',shirt:'#9b7bb0',hs:0,top:'kimono'},say:'慢慢來，不要急，阿嬤走得比你還慢。',h:['小柴犬每次都把便當背錯邊，然後追著便當轉圈圈。','我每年都說今年是最後一次賞花，已經說了三十年。','明年賞花幫你留個好位子，就在我旁邊，離便當最近。']},
 okami:{name:'旅館女將',n:7,o:{skin:'#f6d6bb',hair:'#2b2226',shirt:'#c97a8a',hs:0,top:'kimono'},say:'歡迎光臨～啊，又是你，太好了！',h:['小水獺把溫泉手巾頂在頭上，客人都以為牠是員工。','我泡的茶很好喝，只是常常忘記放茶葉。','你來住的話，永遠是靠窗那間。床鋪我親自鋪，有點歪是正常的。']},
 miko:{name:'小巫女',n:8,o:{skin:'#f6d6bb',hair:'#2b2226',shirt:'#d8544a',hs:2},say:'嗯～我感應到了！⋯⋯感應到我肚子餓。',h:['小狸貓變成我的樣子去偷吃糰子，被罵的是我。','我的占卜很準，準到預測自己會遲到，然後真的遲到。','我幫你求了一個好運御守！保證有效⋯⋯大概七成。']},
 guard:{name:'守城隊長',n:9,o:{skin:'#e8b98f',hair:'#2b2226',shirt:'#4a5a7a',hs:0},say:'全員注意！⋯⋯啊，全員只有我。',h:['小刺蝟戴頭盔巡邏，比我還認真。','我每天爬天守閣三次，說是訓練，其實是看風景。','授予你本城榮譽隊員！福利是⋯⋯可以跟刺蝟一起巡邏。']},
 caravan:{name:'商隊少年',n:11,o:{skin:'#c98d5e',hair:'#2e2420',shirt:'#d9a04a',hs:0},say:'沙漠的風跟我說⋯⋯咳咳，吃到沙了。',h:['小駱駝的鈴鐺是爺爺給的，現在牠一聽到鈴聲就以為要開飯。','我想有一天自己帶一支商隊。現在只有一隻駱駝，牠還不聽我的。','等我當上隊長，你就是第一個隊員！第二個是駱駝。']},
 slider:{name:'滑沙小孩',n:12,o:{skin:'#c98d5e',hair:'#3b2a22',shirt:'#e0b44a',hs:1},say:'咻——！啊，我停不下來！',h:['小跳鼠跳得比我滑得還遠。','我的鞋子裡永遠有沙，已經放棄倒了。','下次滑沙比賽，我讓你先出發三秒！只有三秒喔。']},
 digger:{name:'考古隊員',n:13,o:{skin:'#e3b088',hair:'#6b4a2e',shirt:'#c7b07a',hs:0,hat:6},say:'這個很重要！⋯⋯不對，這是石頭。',h:['小貓在金字塔裡迷路，結果帶我找到新的密室。','我挖了十年，挖到最珍貴的是⋯⋯上一任隊員忘記的午餐盒。','如果我發現新的遺跡，就用你的名字命名！「你的⋯⋯小房間」。']},
 fisher:{name:'釣魚老爺爺',n:1,o:{skin:'#efc8a6',hair:'#e6e2da',shirt:'#5a7a5a',hs:0,beard:1},straw:1,say:'噓，魚要上鉤了⋯⋯啊，又是靴子。',h:['今天釣到三隻靴子，湊不成兩雙。','我釣了六十年魚，最大的一條是在夢裡。','下次釣到大魚分你一半！小的那一半。']},
 gate:{name:'城門衛兵',n:17,o:{skin:'#efc29e',hair:'#4a3424',shirt:'#b8402e',hs:0},helm:1,say:'站住！⋯⋯好啦，你可以過了。',h:['站崗站太久，鴿子以為我是雕像。','我其實很怕黑，所以都搶白天的班。','以後你進城不用排隊！⋯⋯但還是要跟我打招呼。']},
 shep:{name:'牧童',n:2,o:{skin:'#f1c9a5',hair:'#8a5a34',shirt:'#7fa0c8',hs:1},say:'咩咩～⋯⋯啊不是，我在叫羊。',h:['今天數羊數到一半睡著了，羊也睡著了。','我想當大明星，現在觀眾都是羊。','我教羊叫你的名字了！雖然聽起來還是「咩」。']},
 member:{name:'探險隊員',n:4,o:{skin:'#d9a57a',hair:'#2e2420',shirt:'#9aa86a',hs:0,hat:6},say:'隊長等等我——！',h:['隊長的貓又把地圖咬走了。','我加入探險隊三年，負責的是⋯⋯背便當。','我推薦你當副隊長！這樣背便當的就是你了。']},
 cable:{name:'纜車維修員',n:10,o:{skin:'#e8b98f',hair:'#3b2a22',shirt:'#e07a3a',hs:0,hat:4},say:'沒問題！⋯⋯大概沒問題。',h:['今天修纜車時，一隻松鼠一直在旁邊指導我。','我其實有點怕高，修的時候都閉著眼睛。','下次搭纜車，我幫你挑最不會晃的那一台。']},
 miner:{name:'礦工伯伯',n:15,o:{skin:'#e3b088',hair:'#6b6b6b',shirt:'#8a6a4a',hs:0,beard:1},say:'挖呀挖呀挖～',h:['今天挖到一顆很像我太太的石頭，不敢帶回家。','在洞窟待太久，出來看到太陽還會打噴嚏。','我那頂最亮的頭燈送你！⋯⋯電池你自己買。']},
 fisherman:{name:'漁夫',n:5,o:{skin:'#c98d5e',hair:'#2e2420',shirt:'#3e7fb0',hs:0},say:'今天的海很聽話！⋯⋯昨天不太聽。',h:['海鷗偷了我的午餐，還回來叫我再給一份。','我的船叫「必大漁號」，到現在還沒大漁過。','船上永遠留一個位子給你，在不會暈船的那一邊。']},
 moto:{name:'機車阿伯',n:14,o:{skin:'#d9a57a',hair:'#d9d4cc',shirt:'#e9c95a',hs:0},say:'上車上車，環島一圈三分鐘！',h:['我的機車比我老，但跑得比我快。','我每天環島三次，梅花鹿都認得我的喇叭聲。','下次載你環島，不收錢——不過上坡要幫我推。']},
 salvage:{name:'打撈船船長',n:16,o:{skin:'#e3b088',hair:'#e6e2da',shirt:'#33415e',hs:0,beard:1},say:'起錨——！咦，錨呢？',h:['今天撈到一個寶箱，打開裡面是另一個小寶箱。','我其實不會游泳，所以才當船長。','撈到的下一個寶藏分你！⋯⋯如果裡面不是另一個寶箱的話。']},
 tako:{name:'章魚燒老闆',n:6,o:{skin:'#efc29e',hair:'#2b2226',shirt:'#e07a3a',hs:0},band:1,say:'熱騰騰的喔～小心燙舌頭！',h:['今天翻太快，一顆章魚燒飛進賞花客的便當裡。','我的祕方是⋯⋯不能說，說了就不是祕方了。','以後你來，章魚燒多加一顆！章魚還是一樣小喔。']},
 gardener:{name:'老園丁',n:8,o:{skin:'#efc8a6',hair:'#d9d4cc',shirt:'#5a7a5a',hs:0,top:'kimono'},say:'這棵樹啊，比我還老。',h:['我修樹枝時，小狸貓一直把剪下來的葉子頂回去。','我種了一輩子樹，最得意的是一棵⋯⋯長歪的。','我在神社後面種了一棵小樹，名牌上寫你的名字。']},
 leader:{name:'商隊領隊',n:11,o:{skin:'#b97a4e',hair:'#2e2420',shirt:'#a8461f',hs:0,beard:1},say:'穩住！駱駝也是有脾氣的。',h:['今天有隻駱駝不走，原來是在等我道歉。','我走沙漠二十年，還是分不清哪座沙丘是哪座。','下一趟商隊，最舒服的駱駝讓你騎——牠只會吐我口水。']},
 juggler:{name:'雜耍師傅',n:11,o:{skin:'#c98d5e',hair:'#3b2a22',shirt:'#8a4ab0',hs:1},say:'看好了！⋯⋯剛剛那個不算。',h:['今天丟了五顆球，接住三顆，還有一顆砸到駱駝。','我練了十年，最拿手的是撿球。','下次表演請你當助手！不用擔心，球很軟。']},
 dog21:{name:'馴犬師阿伯',n:21,o:{skin:'#f0c8a0',hair:'#bdb8b0',shirt:'#b8433a',hs:0,beard:1},say:'坐下！⋯⋯不是你，是狗。',h:['小哈士奇追雪兔追了一早上，現在牠們變成好朋友了。','我養了十二隻雪橇犬，每一隻都比我會看路。','下次比賽你坐雪橇最前面！狗狗們說好了，只是你要負責喊「出發」。']},
 keeper22:{name:'飼育員姊姊',n:22,o:{skin:'#f0c8a0',hair:'#3d3833',shirt:'#4f8a7a',hs:2},say:'企鵝寶寶！不要再假裝是冰雕了！',h:['小企鵝站在冰雕旁邊一動也不動，還有遊客排隊跟牠合照。','我每天數企鵝，數到一半牠們就偷偷換位置。','我幫你蓋了一張企鵝腳印卡，蓋歪了，很有藝術感。']},
 star23:{name:'天文台觀測員',n:23,o:{skin:'#f0c8a0',hair:'#5a4a3a',shirt:'#3f4a6a',hs:1},say:'看那邊——喔，那是雲。',h:['小雪鴞每天晚上都比我早發現流星。','我在山上觀測二十年，看最多次的是⋯⋯自己的哈欠。','下一顆新發現的小星星，我偷偷用你的名字當暱稱。正式名字是一串數字。']},
 carver22:{name:'冰雕師傅',n:22,o:{skin:'#e7b994',hair:'#4a3424',shirt:'#6f93c4',hs:0},say:'別動！⋯⋯我說冰塊，不是說你。',h:['我雕了一隻天鵝，大家都說是鴨子。','天氣太冷，雕刻刀常常黏在我手上。','送你一座小冰雕，是你的樣子！放冰箱可以保存到明年。']},
 club22:{name:'天文社大姊',n:22,o:{skin:'#f3cfb0',hair:'#2e2420',shirt:'#3e6fa8',hs:2},say:'提燈跟好！⋯⋯欸，提燈的人是我。',h:['我帶人上山一百次，迷路兩次，都是被流星分心。','社團正在招新，目前社員：我，還有一盞燈。','下次極光最亮的晚上，我第一個通知你——用敲門的，比較浪漫。']},
 ninGirl24:{name:'小忍者女孩',n:24,o:{skin:'#f2c9a0',hair:'#d9768a',shirt:'#d9768a',hs:0},say:'忍忍！⋯⋯這是忍者的打招呼，你也要說喔。',h:['我的小飛鼠滑翔比我跳得還遠，我有點不服氣。','師父說我隱身術進步了。可是他說完就找不到我在哪裡⋯⋯我其實就站在他旁邊。','送你一顆煙霧彈！⋯⋯是糖做的啦，丟了只會變黏。']},
 kite24:{name:'放風箏的老爺爺',n:24,o:{skin:'#e8c09a',hair:'#eeeae0',shirt:'#6a5a48',hs:0,beard:1},say:'風來了、風來了～⋯⋯咦，是我的肚子在叫。',h:['以前忍者用風箏傳信，我年輕時傳過一封情書，被風吹到隔壁村。','風箏線要拉得剛剛好，跟做人一樣——太緊會斷，太鬆會掉。','這只風箏送你！它最會飛，就是常常飛走不回來。']},
 teaBa24:{name:'茶屋婆婆',n:24,o:{skin:'#e7b994',hair:'#d8d4cc',shirt:'#7a6a8a',hs:2},say:'糰子要配熱茶喔～',h:['村裡的忍者走路都沒聲音，我常常轉身才發現店裡坐滿了人。','我年輕時也是忍者，最厲害的忍術是「讓糰子一下子消失」。','今天的糰子算你一半價錢⋯⋯另一半請你幫我嚐嚐新口味。']},
 smith26:{name:'刀匠婆婆',n:26,o:{skin:'#e8c09a',hair:'#b8b4ac',shirt:'#5a4a42',hs:0},say:'鐵要趁熱打，人要趁年輕跑腿。',h:['我打過的刀，比村長吃過的拉麵還多。','你眼力這麼好，來當我的學徒怎麼樣？先從掃煤灰開始。','這個小鐵片送你⋯⋯不是護額，是鍋鏟的邊角料。']},
 jam28:{name:'果醬阿姨',n:28,o:{skin:'#f0c8a0',hair:'#7a4a2c',shirt:'#5f86a8',hs:0},say:'再攪一下就好⋯⋯再攪一下！',h:['我右手比左手粗一圈，都是攪出來的。','上次試味道，試到整鍋見底。','留了一罐給你，蓋子我沒轉太緊。']},
 spice28:{name:'香料小販',n:28,o:{skin:'#d9a878',hair:'#4a3020',shirt:'#4f8a7a',hs:0,hat:4},say:'哈⋯⋯哈⋯⋯哈啾！本店用料實在！',h:['賣胡椒十年，沒說完過一句話。','客人都說我熱情，其實是辣椒跑進眼睛。','你來的時候，我都先把胡椒蓋起來。']},
 herb28:{name:'香草爺爺',n:28,o:{skin:'#eac09a',hair:'#efeae0',shirt:'#7a8f4a',hs:0,beard:1},straw:1,say:'聞一聞，別急著走。',h:['我鼻子很靈，就是常忘記眼鏡放哪。','昨天跟薄荷聊天，它說話很涼。','我種了一株新的，用你的名字叫它。']},
 cook33:{name:'伙房大嬸',n:33,o:{skin:'#f0c8a4',hair:'#4a3428',shirt:'#3b5a8a',hs:0},say:'湯滾了！誰還沒喝？⋯⋯門衛先喝，你排第二。',h:['我煮的味噌湯，香到站崗的都捨不得換班。','城門開一次，我的鍋蓋就跟著跳一次。','你下次來，我幫你多放一顆柚子——兩顆就太囂張了。']},
 tea33:{name:'茶屋老爹',n:33,o:{skin:'#ecc4a0',hair:'#eeeae0',shirt:'#8a6a44',hs:0,beard:1},say:'進城前先喝杯茶，排隊比較不會生氣。',h:['我這棵柚子樹比城牆還老，只是城牆不承認。','看了四十年的人排隊，誰插隊我一眼就知道。','你的位子我幫你留著，就是那張會搖的板凳。']},
 tiler33:{name:'瓦匠',n:33,o:{skin:'#e0b48c',hair:'#2e2420',shirt:'#8a5a3a',hs:0},say:'屋頂上風景最好，就是下來的時候比較難。',h:['我修的瓦，連鴿子都說踩起來很安心。','梯子借出去最怕一件事——忘了自己還在屋頂上。','下次屋頂漏水別找別人，找我，我順便看風景。']},
 clerk33:{name:'通行檢查的役人',n:33,o:{skin:'#f0c8a4',hair:'#2e2420',shirt:'#2e2e34',hs:0},say:'請出示手形⋯⋯這張是菜單吧？',h:['我一天蓋三百個章，晚上做夢都在蓋。','最常收到的手形是飯糰包裝紙，我也很無奈。','你的手形我記住了，下次免看——騙你的，還是要看。']},
 trav33:{name:'進城的旅商',n:33,o:{skin:'#e8bc94',hair:'#2e2420',shirt:'#8a7a5a',hs:0},say:'排了半天，前面那頭牛還在想事情。',h:['我背的箱子比我還常進城。','每次過枡形都轉到頭暈，忘了自己要賣什麼。','下次有好貨，第一個拿給你看——價錢另外談。']},
 boss32:{name:'工頭',n:32,o:{skin:'#e8b890',hair:'#2f2622',shirt:'#b8402e',hs:0},say:'差一點點！再往左⋯⋯我說的是我的左邊！',h:['我的眼睛就是水平尺，可惜今天裝歪了。','在城牆上畫了一輩子圖，最怕有人說「看起來差不多」。','你這趟跑腿讓我們提早收工，午飯我請。']},
 mason32:{name:'石匠阿伯',n:32,o:{skin:'#e8c09a',hair:'#e8e4da',shirt:'#8a8a94',hs:0,beard:1},say:'一鎚一鎚來，石頭不會跑——除了掉進河裡的那塊。',h:['我鑿的角石，連螞蟻爬上去都說平。','曲尺掉進護城河那天，我在河邊站了一個時辰，魚都替我尷尬。','以後你要砌牆我幫你量，量完你幫我拿尺。']},
 fisher32:{name:'釣魚的人',n:32,o:{skin:'#d8a878',hair:'#2f2622',shirt:'#8a7a4a',hs:0},say:'噓——⋯⋯上鉤了！⋯⋯嗯？是尺。',h:['我釣了十年，釣過鞋子和水桶，今天釣到尺，算進步。','魚簍是空的沒關係，耐心是滿的。','下次釣到魚分你半條，另外半條是我的耐心。']},
 boat32:{name:'運石船夫',n:32,o:{skin:'#d8a878',hair:'#2f2622',shirt:'#5a6a7a',hs:0},say:'穩穩的～船比石頭重要。⋯⋯石頭也很重要。',h:['石頭坐船比我還安穩，我暈船它不暈。','撐了二十年船，最遠只到對岸——對岸就在那裡。','下次坐我的船，石頭讓你坐前面。']},
 guard32:{name:'守門足輕',n:32,o:{skin:'#e0b088',hair:'#2f2622',shirt:'#3b5a8a',hs:0},say:'站住！⋯⋯你是來送飯糰的嗎？那可以過。',h:['站崗最難的是鴨子一直想進城。','我記得每個人的臉，記不得每個人的名字。','以後你來，我先開門再問你是誰。']},
 gen31:{name:'老將軍',n:31,o:{skin:'#e8c09a',hair:'#eeeae0',shirt:'#3e4a6a',hs:0,beard:1},say:'全軍聽令——先吃早飯！',h:['打了四十年仗，最怕的是炊事阿姨的飯勺。','我的軍配一揮，大家就知道⋯⋯該吃飯了。','你是我見過最可靠的傳令，至少不會把飯糰聽成打仗。']},
 runner31:{name:'傳令足輕',n:31,o:{skin:'#e0b088',hair:'#2f2622',shirt:'#3b5a8a',hs:0},say:'急報！急報！⋯⋯剛剛要報什麼來著？',h:['我跑得最快，可惜耳朵跟不上腳。','上次把「撤退喝茶」傳成「突擊喝茶」，大家拿著茶杯衝出去。','以後你說什麼我都複誦三遍！⋯⋯你剛剛說什麼？']},
 aunt31:{name:'炊事阿姨',n:31,o:{skin:'#f0c8a0',hair:'#4a3428',shirt:'#c9584a',hs:0},say:'飯糰管夠啦！⋯⋯要講幾遍你們才聽得懂我們那邊的話？',h:['我們家鄉說「夠」，尾音要往上飄，他們一緊張就聽成要打仗。','一鍋飯可以餵飽一百個足輕，餵不飽一個老將軍。','這顆特大號的給你，裡面包了兩顆梅子，別說出去。']},
 groom31:{name:'馬夫',n:31,o:{skin:'#8a5a3a',hair:'#2f2622',shirt:'#7a6a52',hs:0},say:'這匹馬比我還早起，牠在等我刷牙。',h:['馬兒最怕的不是打仗，是洗澡。','我幫每匹馬都取了名字，牠們只聽得懂「紅蘿蔔」。','下次讓你騎最溫順的那匹！牠會自己走回馬槽。']},
 elder31:{name:'長者',n:31,o:{skin:'#efc8a6',hair:'#eeeae0',shirt:'#7a7a84',hs:0,beard:1},say:'年紀大了，記得最清楚的都是很久以前的事。',h:['那天早上霧很濃，飯糰很香，我只記得這兩件事。','我年輕時當過傳令，你猜我傳錯過幾次？⋯⋯我也不記得了。','這卷舊畫給你看，跑最快的那個就是我——左邊那個小點。']},
 scare30:{name:'大稻草人',n:30,o:{skin:'#e6c88a',hair:'#d9ab40',shirt:'#9a6a44',hs:0},straw:1,say:'我不能動⋯⋯但我的心已經跑過去了！',h:['烏鴉每天停在我手上聊天，其實我是牠們的朋友，不是嚇牠們的。','我在這裡站了十年，最大的煩惱是鼻子癢不能抓。','以後你來，我兩隻手都幫你指路！⋯⋯只是一直指同一個方向。']},
 gpa30:{name:'守夜爺爺',n:30,o:{skin:'#eac09a',hair:'#e8e2d8',shirt:'#9ab0d8',hs:0,beard:1},say:'誰？誰在那裡？⋯⋯喔，是高麗菜。',h:['今晚高麗菜又集體離家出走，我追了田三圈。','我守夜四十年，從來沒睡著過⋯⋯打呼的那個是別人。','稻草人送的圍巾借你圍一晚！暖到會冒汗。']},
 mush30:{name:'蘑菇小人',n:30,o:{skin:'#f6e0c8',hair:'#8fc8e8',shirt:'#7ab0d0',hs:0},say:'嗶嗶～⋯⋯咦，笛子拿反了。',h:['我一吹笛子蔬菜就排隊，只有洋蔥不理我，還害我流眼淚。','我只有手掌那麼高，最怕下雨——因為雨傘就是我自己。','我幫你寫了一首〈高麗菜進行曲〉，你一聽就會想排隊。']},
 phouse30:{name:'南瓜屋阿姨',n:30,o:{skin:'#e2ae86',hair:'#5a3a24',shirt:'#e8c0c8',hs:2},say:'門開著！⋯⋯是貓開的。',h:['屋頂的貓每晚都坐在南瓜蒂上，看起來很得意。','住南瓜屋最怕萬聖節，常有人想把我家刻成燈。','我家窗台留一個位子給你，跟貓並排——貓要坐左邊。']},
 fish30:{name:'橋上釣魚的大叔',n:30,o:{skin:'#c98d64',hair:'#3a2a20',shirt:'#8a6a4a',hs:0,hat:4},say:'月亮太亮了⋯⋯魚都不好意思上鉤。',h:['今晚釣到一顆星星的倒影，撈起來只剩水。','在藤蔓橋上釣魚，常常釣到藤蔓。','下次釣到會發光的魚，送你當小夜燈！']},
 boy29:{name:'高蹺小男孩',n:29,o:{skin:'#f3cfa8',hair:'#8a5a30',shirt:'#d6453c',hs:1},say:'這次一定不會摔！⋯⋯應該啦。',h:['我昨天練到一半，被一隻鵝追著跑，那是我跑最快的一次。','阿嬤說看著派就不會摔，所以我現在看到派都會站得特別直。','等我拿到冠軍緞帶，要分你一半！⋯⋯緞帶可以剪嗎？']},
 stilt29:{name:'高蹺阿嬤',n:29,o:{skin:'#eac09a',hair:'#e8e2d8',shirt:'#8a5a7a',hs:0},say:'站高一點，煩惱就看不到你啦！',h:['我踩高蹺五十年，最怕的不是摔倒，是忘記怎麼下來。','年輕時我踩高蹺去約會，你阿公一直以為我很高。','你是我看過最穩的年輕人，下次比賽換你上場！']},
 coach29:{name:'陪練姊姊',n:29,o:{skin:'#f0c8a0',hair:'#5a3a24',shirt:'#f0e2c0',hs:2},say:'抓緊竹竿！不是抓我的頭髮！',h:['我扶過的小孩可以排滿整條賽道，但扶過的鵝只有一隻。','這根竹竿陪我三年了，比我前男友可靠。','你今天幫了好多忙，竹竿借你抓一下，這是最高榮譽喔。']},
 ann27:{name:'比武大會解說員',n:27,o:{skin:'#f2c9a0',hair:'#3a2a24',shirt:'#6a4a8a',hs:1},say:'各位觀眾！他他他⋯⋯他打了一個噴嚏！',h:['我連吃飯都會解說，所以沒人跟我同桌。','上次太激動，把自己家的地址也報出來了。','各位觀眾，現在走來的是我最好的朋友！']},
 jii27:{name:'守山爺爺',n:27,o:{skin:'#f2c9a0',hair:'#eeeae0',shirt:'#8a6a4a',hs:0,beard:1},say:'噓⋯⋯山在睡覺。',h:['牠上次翻身是八十年前，我家的門從此朝北。','我每天幫牠刷殼，才刷到第三片。','山昨天對你眨眼了，牠三十年才眨一次。']},
 med27:{name:'醫療班姊姊',n:27,o:{skin:'#f2c9a0',hair:'#3a2a24',shirt:'#f4f0e6',hs:2},say:'哪裡痛？沒有？那也貼一塊。',h:['今天最嚴重的傷患是笑到肚子痛。','分身受傷不用來排隊，拜託。','這塊是限量版貼布，只給你。']},
 strong26:{name:'推獨輪車的大力士',n:26,o:{skin:'#c8946a',hair:'#2b2226',shirt:'#e8dcc0',hs:0},say:'嘿咻——！還有什麼要搬的？',h:['我的獨輪車載過太鼓、載過石塊，還載過睡著的村長。','力氣不夠沒關係，像你這樣眼睛利也很厲害！','下次你找到重的東西，喊一聲我就到！']},
 mason26:{name:'石匠師傅',n:26,o:{skin:'#f0c8a0',hair:'#2b2226',shirt:'#8a8478',hs:0,beard:1},say:'叩、叩、叩⋯⋯急不得、急不得。',h:['山壁上那三個石像，我師父的師父的師父就開始刻了。','我刻了三年的鼻子，你一眼就找到東西，真不公平。','送你一小塊石頭，上面是石像眉毛的碎片喔。']},
 ramen26:{name:'拉麵攤老闆',n:26,o:{skin:'#f0c8a0',hair:'#2b2226',shirt:'#fbf6ea',hs:0},say:'叉燒加一片！蛋加一顆！',h:['湯頭熬了十二個時辰，跟忍者修行一樣要有耐心。','找東西找累了吧？來，這碗算我請的——鳴門捲多放兩片。','聽說有人吃完拉麵，跑步快了三成⋯⋯是我說的。']},
 teach25:{name:'變身術老師',n:25,o:{skin:'#f0c8a0',hair:'#353b5c',shirt:'#353b5c',hs:0},say:'變身的訣竅是——先相信自己是顆石頭。',h:['上次我變成茶壺，被校長拿去泡茶了。','你找東西的眼力，比我變身還厲害。','送你一片葉子，別拿去變我的樣子喔。']},
 fan25:{name:'團扇小忍者',n:25,o:{skin:'#f2c9a0',hair:'#6a4a7a',shirt:'#6a4a7a',hs:0},say:'搧一下就好啦！',h:['我搧走過煙、搧走過蚊子，還搧走過老師的假髮。','等我畢業，要練成能搧出颱風的團扇術！','你流汗了吧？來，我幫你搧。']},
 jan25:{name:'敲鐘的工友伯伯',n:25,o:{skin:'#e8c09a',hair:'#eeeae0',shirt:'#5a6a7a',hs:0,beard:1},say:'噹——！下課啦！',h:['我在這裡敲鐘四十年，學生沒一個準時的。','鐘槌是我自己削的，比忍者刀還好用。','你來了，我就敲一聲歡迎鐘吧——噹！']},
 king:{name:'國王',n:20,o:{skin:'#f0c9a4',hair:'#e9e3d6',shirt:'#9b3b4a',hs:0,beard:1},crown:1,say:'咳咳！本王宣布——⋯⋯呃，宣布什麼來著？',h:['王冠太重了，本王常偷偷拿下來放在蛋糕旁邊，然後就找不到了。','其實本王小時候也想當冒險者，但王后說國王不能爬樹。','本王封你為「王國大好人」！這個稱號是本王剛剛才想到的。']},
 knight:{name:'老騎士公會長',n:1,o:{skin:'#efc8a6',hair:'#e6e2da',shirt:'#8c9099',hs:0,beard:1},say:'年輕人，想當年我⋯⋯喵？！哪來的貓！'}
};
const NOTVISIT=new Set(['king','knight']);

/* ================= 存檔 ================= */
const KEY='townhunt-guild';
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const weekOf=()=>{const d=new Date();d.setHours(0,0,0,0);const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}; /* 這週一的日期 */
const fresh=()=>({v:1,day:'',wk:'',vis:[],board:[],gold:null,exam:null,swap:'',mode:0,seq:0,done:0,stamps:0,cards:0,reg:REGIONS.map(()=>0),cat:[0,0,0,0,0,0,0,0],req:{},title:'',pass:0,crown:[]});
let G=fresh();try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.v)G={...fresh(),...v}}catch(_){}
/* 2026-12-02 新地區（隱之里）：舊存檔的 reg 只有 7 格，補齊 */
while(G.reg.length<REGIONS.length)G.reg.push(0);
if(!Array.isArray(G.crown))G.crown=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(_){}};

/* ================= 委託產生 ================= */
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const open_=n=>{try{return H.isOpen?H.isOpen(n):true}catch(_){return true}};
/* 能出的東西：收集冊裡有、而且它在的關卡至少一關是開放的 */
const TM=()=>{try{return !!(H.testOn&&H.testOn())}catch(_){return false}};
const avail=()=>{const A=Object.keys(ITEMS).filter(id=>H.colHas(id)&&ITEMS[id][2].some(n=>H.LEVELS[n]&&open_(n)));return A.length>=6||!TM()?A:Object.keys(ITEMS).filter(id=>ITEMS[id][2].some(n=>H.LEVELS[n]))}; /* 測試模式（?test 會清掉進度）東西太少時，全部都能出 */
const cleared=n=>{try{return H.bestOf(n)>0}catch(_){return false}};
const eligible=()=>{const E=Object.keys(P).filter(k=>!NOTVISIT.has(k)&&cleared(P[k].n));return E.length>=3||!TM()?E:Object.keys(P).filter(k=>!NOTVISIT.has(k))};
const inReg=(id,r)=>ITEMS[id][2].some(n=>REGIONS[r][1].includes(n));
const onBoard=()=>[...G.board,G.gold,G.exam].filter(Boolean);
const busy=()=>new Set(onBoard().flatMap(c=>c.its.map(x=>x[0]))); /* 同一種東西不要同時出現在兩張委託 */
/* 2026-12-04 使用者：每日委託難度跟著階級（考過哪一次升階委託）走；3 張裡 2 張是現在的難度，最多 1 張低一階；不在委託單上標難度。
   sep:'lv'＝同一張的東西一定來自不同關卡（使用者選 B：分散），'rg'＝來自不同地區；home＝家鄉東西的比例。湊不到時放寬。 */
const DTIER=[{n:2,q:[5,7]},{n:2,q:[6,7],sep:'lv'},{n:3,q:[6,6],sep:'lv'},{n:3,q:[7,7],sep:'lv',home:.5},{n:3,q:[8,8],sep:'rg'}];
const lvOf=id=>{const L=ITEMS[id][2].filter(n=>H.LEVELS[n]&&open_(n));return L.length?L:ITEMS[id][2]};
function makeC(k,opt={}){const T=DTIER[opt.tr||0],nT=T.n,r=REGOF(P[k].n),A=avail().filter(id=>!busy().has(id));
 const byCat=(ids)=>{const m={};ids.forEach(id=>{(m[ITEMS[id][1]]=m[ITEMS[id][1]]||[]).push(id)});return m};
 const home=byCat(A.filter(id=>inReg(id,r))),away=byCat(A.filter(id=>!inReg(id,r))),all=byCat(A);
 const ok=m=>shuf(Object.keys(m).filter(c=>m[c].length>=nT));
 const key=id=>T.sep==='rg'?[...new Set(lvOf(id).map(REGOF))]:lvOf(id);
 const strict=pool=>{const ch=[];for(const id of shuf(pool)){if(ch.length>=nT)break;const k_=key(id);if(!ch.some(c=>key(c).some(x=>k_.includes(x))))ch.push(id)}return ch.length>=nT?ch:null};
 /* 舊做法（見習、或嚴格條件湊不到時）：盡量不同關卡，湊不到就補 */
 const soft=pool=>{const sh=shuf(pool),ch=[];for(const id of sh){if(ch.length>=nT)break;const lv=ITEMS[id][2];if(!ch.some(c=>ITEMS[c][2].some(n=>lv.includes(n))))ch.push(id)}
  for(const id of sh){if(ch.length>=nT)break;if(!ch.includes(id))ch.push(id)}return ch};
 const srcs=(!opt.any&&R()<(T.home==null?.7:T.home))?[home,away,all]:[away,all];
 let cat=null,ch=null;
 if(T.sep){outer:for(const m of srcs)for(const c of ok(m)){const x=strict(m[c]);if(x){cat=+c;ch=x;break outer}}}
 if(!ch){for(const m of srcs){const cs=ok(m);if(cs.length){cat=+cs[0];ch=soft(m[cs[0]]);break}}}
 if(!ch){if(opt.mix&&A.length>=nT){cat=-1;ch=soft(A)}else return null}
 const qq=()=>opt.qmax?T.q[1]:T.q[0]+Math.floor(R()*(T.q[1]-T.q[0]+1));
 const its=ch.map(id=>[id,qq(),0]);
 return {id:++G.seq,k,c:cat,w:Math.floor(R()*3),its,t:0,tr:opt.tr||0}}
const trOf=c=>c.tr||0;
/* 金色委託：比現在的階級高一階（到傳奇就維持傳奇），每種取那一階的最多數量 */
const makeGold=()=>{const c=makeC('king',{any:1,tr:Math.min(tierNow()+1,4),qmax:1});if(c)c.g=1;return c};
function newVisitors(){const E=shuf(eligible());G.vis=E.slice(0,6)}
function refill(){
 const d=today(),w=weekOf();
 if(G.wk!==w){G.wk=w;newVisitors();if(!G.gold||!G.gold.t){G.gold=null;G.gold=makeGold()}}
 const newDay=G.day!==d;if(newDay)G.day=d; /* 2026-12-01f 使用者：每天限定次數 → 委託板只在換日時補滿 3 張，當天做完就沒有新的 */
 if(!G.gold&&G.goldDone!==w)G.gold=makeGold();
 const used=new Set(G.board.map(c=>c.k).concat(G.last?[G.last]:[]));let tries=0; /* 剛回報完的委託人這次先不要再來 */
 const cur=tierNow();
 if(newDay){ /* 升階之後：還沒收下、又比現在低的舊委託，只留 1 張低一階的，其他換成現在的難度（同一位委託人） */
  let low=0;G.board=G.board.map(c=>{if(c.t||trOf(c)>=cur)return c;if(trOf(c)===cur-1&&!low){low=1;return c}const n=makeC(c.k,{tr:cur});return n||c});}
 let low=G.board.filter(c=>trOf(c)<cur).length;
 while(newDay&&G.board.length<3&&tries++<20){let cand=G.vis.filter(k=>!used.has(k)&&P[k]);if(!cand.length)cand=eligible().filter(k=>!used.has(k));if(!cand.length)break;
  const tr=cur>0&&!low&&R()<.5?cur-1:cur;
  const k=pick(cand),c=makeC(k,{tr});if(!c){used.add(k);continue}if(tr<cur)low++;G.board.push(c);used.add(k)}
 examCheck();save()}
/* 升階：累計張數到這一大階的第Ⅲ小階門檻、而且還沒考過 → 老騎士出題（3 種各 7 個，不能換） */
function rankOf(){let r=0,s=0;for(let i=0;i<RANKN.length;i++)for(let j=0;j<NS;j++){if(G.done>=RANKN[i][j]&&i<=G.pass){r=i;s=j}}return{r,s}}
/* 升大階：累計張數到下一大階的第Ⅰ小階門檻（15／45／95／175）、而且還沒考過 → 老騎士出題；考過才升上去 */
function examCheck(){if(G.exam||G.pass>=TOPR)return;if(G.done>=RANKN[G.pass+1][0]){const c=makeExam(G.pass);if(c)G.exam=c}}
/* 2026-12-01i 使用者選：升階考試隨階段變難（種類和條件一起加）
   見習→正式 3 種×6；正式→資深 3 種×7、都是只在一關的東西；資深→菁英 4 種×7、來自 4 個不同關卡；菁英→傳奇 5 種×8、來自不同地區。湊不到條件時放寬。 */
const EXAMSET=[{n:3,q:6,sil:1},{n:3,q:6,rid:1},{n:3,q:6,fk:1},{n:5,q:8,rg:1},{n:5,q:8,rg:1},{n:5,q:8,rg:1},{n:5,q:8,rg:1},{n:5,q:8,rg:1},{n:5,q:8,rg:1}]; /* 12-05g：第 5～9 次先沿用第 4 次（5 種×8、不同地區），之後再換找法 */
/* 2026-12-05 使用者：升階委託改成每次換一種找法。第一次（見習→正式）＝剪影考（A 純黑剪影，3 種×6）：
   委託單、物件列都只看得到黑色剪影、名字是「？？？」，找到第一個才變彩色、出現名字。卡住可以問貓頭鷹，一天一次：
   第 1 次＝剪影看得到裡面的線條（c.hl=1），第 2 次＝名字的第一個字（c.hl=2）。委託 {sil:1,hl,hd}。
   SILNO＝剪影看不出是什麼的東西（圓的、方的一團；2026-12-05 量每個物件剪影佔外框的比例 ≥0.78，再加上看了剪影表挑的圓東西）。新關卡的物件如果是圓的、方的，要加進來。 */
const SILNO=new Set(['flour28','appl28','hyo27','fuin27','rai27','hota27','warmer902','invit18','letter','eye13','towel14','sk_jubako','papyrus13','sk_goshuin','sun14','map15','tub','therm23','carpet11','waterskin12','scroll','mask','globe22','gaunt17','flip14','cat26','sk_milk','sk_daruma','shield17','mug23','drum11','chest16','basket21','sk_onigawara','cheese18','cage18c','sk_towel','curl22','sk_shogi','sk_omamori','meteor23','tmap16','sk_manju','rope23','plani23','mizu24','egg','coin','coconut','amphora','sk_maneki','sk_kingyo','nautilus16','geode15','ben25','key26',
 'compass','pomegranate11','nazar11','ring','sk_temari','pearl','oillamp16','coin16','sk_sakuramochi','soro25','shard13','suzuri25','tome19','rin25','smoke24']);
const silOK=id=>!SILNO.has(id)&&!!(H.ART&&H.ART[id]);
/* 2026-12-08d 鑑定考（第 3 次，熟練→資深）：場景裡混進假貨（每種每關 2～3 個），點到跳比較卡，不扣分、不擋過關。委託 {fk:1}
   使用者挑的六樣、都用 A 款。FAKE[id]＝[由真品圖改成假貨圖, 真品特徵, 假貨特徵]；沒選到的 B 款留給第 7 次（高仿）。
   假貨在擺放時是 id='fk_'+真品 id 的物件類型（t.fk＝真品 id），擺完由 core.js gPlace 移到 fakes；位置和真品一樣記在 G.pl.P（同一天固定、點過標 g:1）。 */
const swap=(s,a,b)=>s.includes(a)?s.split(a).join(b):'';
const FAKE={
 hat:[s=>{const i=s.lastIndexOf('<path');return i<0?'':s.slice(0,i)+'<path d="M3.5,-9 A5.6,5.6 0 1 0 4.5,1.2 A5.2,5.2 0 0 1 3.5,-9Z" fill="#f5c842" stroke-width="1"/>'},'帽子上是星星','帽子上是月亮'],
 letter:[s=>{const i=s.lastIndexOf('<path');return i<0?'':s.slice(0,i)+'<circle cx="0" cy="2.5" r="5.2" fill="#d8413a" stroke-width="1.2"/>'},'封口是愛心','封口是圓章'],
 key:[s=>{const i=s.indexOf('<path');return i<0?'':'<path d="M0,0 C-4,-9 -12,-11 -16,-7 C-18,-4 -16,-1 -13,0 C-16,1 -18,4 -16,7 C-12,11 -4,9 0,0Z" fill="#d6ab45"/><circle cx="-7" cy="0" r="2.3" fill="#f3e7cb"/>'+s.slice(i)},'鑰匙頭是圓的','鑰匙頭是愛心'],
 sk_dango:[s=>swap(swap(swap(s,'#fbf6ea','@'),'#a8c47a','#fbf6ea'),'@','#a8c47a'),'粉、白、綠','粉、綠、白'],
 cocoa:[s=>swap(s,'#c4473c','#4f86c4'),'杯子是紅線','杯子是藍線'],
 snowman:[s=>swap(swap(swap(s,'stroke="#c4473c"','stroke="#fbf6ea"'),'<rect x="-5" y="-20" width="10" height="9" fill="#2b2420"/>','<rect x="-5.5" y="-21" width="11" height="10" fill="#d8413a"/>'),'<rect x="-8" y="-12.5" width="16" height="2.6" rx="1" fill="#2b2420"/>','<rect x="-8.5" y="-13.5" width="17" height="4" rx="1" fill="#d8413a"/>'),'帽子是黑的','帽子是紅的']};
const FAKESAY=['假的！我當年也買過一打。','差一點！仔細看看哪裡怪怪的。','這個是仿的，做工不錯，可惜騙不過公會。'];
let fkI=Math.floor(R()*3);
const fkOK=id=>!!FAKE[id];
const fkArt=id=>{const k='fk_'+id;if(!H.ART[k]&&H.ART[id]){const a=FAKE[id][0](H.ART[id]);if(a)H.ART[k]=a;else console.warn('假貨圖做不出來',id)}return H.ART[k]||''};
/* 這一關現在要混進的假貨（收下的鑑定考、還沒湊齊、這一關有的東西） */
const fkTypes=(n,L,day)=>{const o=[];taken().filter(c=>c.fk).forEach(c=>c.its.forEach(([id,q,h])=>{if(h>=q||!fkOK(id))return;const t=L.types.find(x=>x.id===id);if(!t||!fkArt(id))return;const k='fk_'+id;
 [H.SPOTS,H.BLEND].forEach(S=>{if(S&&S[n]&&S[n][id])S[n][k]=S[n][id]}); /* 藏的地方和真品一樣 */
 o.push({...t,id:k,fk:id,nofl:t.nofl||id==='letter',_n:2+strSeed(day+'|'+n+'|'+k)%2})}));return o};
function fkCard(id,done){const ov2=document.createElement('div');ov2.id='fkOv';const say=FAKESAY[fkI++%FAKESAY.length],F=FAKE[id];
 ov2.innerHTML=`<div class="fkBox" role="dialog" aria-label="真假比較"><div class="fkSay">${av('knight',48)}<p>「${say}」</p></div>
 <div class="fkRow"><div class="fkC ok"><b>真品</b>${H.icon(id)}<span>${F[1]}</span></div><div class="fkC no"><div class="fkIn"><div class="fkF"><b>假貨</b>${H.icon('fk_'+id)}<span>${F[2]}</span></div><div class="fkB">?</div></div></div></div>
 <button class="fkOk">知道了</button></div>`;
 document.body.appendChild(ov2);const t0=performance.now();const end=e=>{e.stopPropagation();if(performance.now()-t0<450)return;if(e.target!==ov2&&!e.target.closest('.fkOk'))return;ov2.remove();done&&done()};
 ov2.addEventListener('click',end);setTimeout(()=>tone(392,.09,'triangle',.05),500)}
function makeExam(p){const E={...EXAMSET[p]},B=busy(),opn=id=>{const L=ITEMS[id][2].filter(n=>H.LEVELS[n]&&open_(n));return L.length?L:ITEMS[id][2]};
 let A=avail().filter(id=>!B.has(id));if(E.sil){const A1=A.filter(silOK);if(A1.length>=E.n)A=A1;else E.sil=0}if(E.rid){const A1=A.filter(id=>RIDDLE[id]&&H.ART&&H.ART[id]);if(A1.length>=E.n)A=A1;else{E.rid=0;E.q=7;E.one=1}}
 if(E.fk){let A1=A.filter(fkOK);if(A1.length<E.n)A1=avail().filter(fkOK);if(A1.length>=E.n)A=A1;else{E.fk=0;E.n=4;E.q=7;E.lv=1}} /* 鑑定考：只挑有假貨圖的；湊不到就用舊的 4 種×7 */
 if(E.one){const A1=A.filter(id=>ITEMS[id][2].length===1);if(A1.length>=E.n)A=A1}
 if(A.length<E.n)return null;let sh=shuf(A);const ch=[];
 if(E.fk)for(let i=0;i<40&&opn(sh[0]).some(n=>sh.slice(1,E.n).every(id=>opn(id).includes(n)));i++)sh=shuf(A); /* 三樣不要全擠在同一關 */
 const key=id=>E.rg?[REGOF(ITEMS[id][2][0])]:opn(id);
 const nm=id=>ITEMS[id][0]; /* 剪影考：名字一樣的（例：好幾關都有的放大鏡）、同一類的盡量不要一起出，剪影才分得開 */
 if(E.sil||E.rid){for(const id of sh){if(ch.length>=E.n)break;if(ch.some(c=>nm(c)===nm(id)||ITEMS[c][1]===ITEMS[id][1]))continue;ch.push(id)}}
 for(const id of sh){if(ch.length>=E.n)break;if(E.lv||E.rg){const k=key(id);if(ch.some(c=>key(c).some(x=>k.includes(x))))continue}if(!ch.includes(id)&&!(E.sil&&ch.some(c=>nm(c)===nm(id))))ch.push(id)}
 for(const id of sh){if(ch.length>=E.n)break;if(!ch.includes(id))ch.push(id)}
 const c={id:++G.seq,k:'knight',c:-1,w:0,its:ch.map(id=>[id,E.q,0]),t:0,x:1};if(E.sil){c.sil=1;c.hl=0;c.hd=''}if(E.rid){c.rid=1;c.hl=0}if(E.fk)c.fk=1;c.p=p;return c}
/* 剪影考：這個東西現在要不要畫成剪影（0＝不用、1＝純黑、2＝看得到線條）、名字要怎麼寫 */
const silC=id=>onBoard().find(c=>(c.sil||c.rid)&&c.its.some(x=>x[0]===id&&x[2]<1));
const silLv=id=>{const c=silC(id);return !c?0:c.rid?(c.hl>=2?1:0):c.hl>=1?2:1};
/* 2026-12-05b 使用者：提示要等——收下後第 4 天才可以問線條、第 7 天才可以問第一個字（c.td＝收下那天）；一樣要自己去問貓頭鷹 */
const SILDAY=[4,7];
const dnum=d=>{const [y,m,dd]=String(d).split('-').map(Number);return Math.round(Date.UTC(y,m-1,dd)/864e5)};
const silDay=c=>{if(!c.td){c.td=today();save()}return dnum(today())-dnum(c.td)+1}; /* 收下那天＝第 1 天 */
const silName=(id,name)=>{const c=silC(id);if(!c)return name;if(c.rid)return '？？？';const n=String(name||ITEMS[id][0]);return c.hl>=2?n[0]+'？'.repeat(Math.max(1,n.length-1)):'？？？'};
/* 2026-12-08c 謎語考：沒有圖、只有謎語，找到第一個才出現圖和名字。第 4 天問貓頭鷹多一句提示（hl=1），第 7 天給純黑剪影（hl=2）。委託 {rid:1,hl,td} */
const ridOf=id=>{const c=silC(id);if(!c||!c.rid||!RIDDLE[id])return null;return {no:'一二三四五'[c.its.findIndex(x=>x[0]===id)],t:RIDDLE[id].slice(0,c.hl>=1?2:1),sil:c.hl>=2}};
const ridIco=no=>`<svg viewBox="-20 -20 40 40"><text x="0" y="1" text-anchor="middle" font-size="19" font-weight="700" fill="#4d6390">謎</text><text x="0" y="17" text-anchor="middle" font-size="14" font-weight="700" fill="#8a2f25">${no}</text></svg>`;

/* ================= 委託模式（core.js GHOOK） ================= */
const taken=()=>onBoard().filter(c=>c.t);
const fullC=c=>c.its.every(x=>x[2]>=x[1]);
const need=()=>{const m={};taken().forEach(c=>c.its.forEach(([id,q,h])=>{if(h<q)m[id]=1}));return m};
const tally=id=>{let h=0,q=0;taken().forEach(c=>c.its.forEach(x=>{if(x[0]===id){h+=Math.min(x[2],x[1]);q+=x[1]}}));return[h,q]};
/* 2026-12-04 使用者：委託模式下藏起「重新開始」（不然可以一直重刷物件位置，等好找的出現） */
/* 2026-12-04 使用者選 A：同一天、同一關，委託物件的位置固定（離開再進來、從地圖重選都一樣，明天才換）。
   G.pl={day,L:{關卡:[[物件,個數]…]（依第一次出現的順序）},F:{關卡:[[x,y]…]（今天在這一關找到的位置）}}；core.js newGame 用 GHOOK.plan 固定亂數種子擺放，再用 GHOOK.gone 拿掉找過的。 */
const plDay=()=>{const d=today();if(!G.pl||G.pl.day!==d)G.pl={day:d,L:{},F:{},P:{}};if(!G.pl.P)G.pl.P={};return G.pl};
/* 2026-12-08 使用者：切到別的場景再回來，物件位置會動（別的關卡檔案在背景載入後，會在這一關預留位置、場景亂數跟著變，固定種子擺出來就不一樣）
   → 第一次擺好就把「實際位置」記下來（P[關卡]），之後照記錄擺；找到的那一個標 g:1。core.js gPlace 用 GHOOK.rec／saveRec。 */
const dedupe=(a,key)=>{const seen=new Set();return (a||[]).filter(x=>{const k=key(x);if(seen.has(k))return false;seen.add(k);return true})}; /* 雲端合併陣列時會重複，去掉 */
const strSeed=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const gmodeCls=n=>document.body.classList.toggle('gmode',!!(G.mode&&H.guildOn()&&n>=1&&n<=99));
/* 2026-12-08 使用者：一定要湊得到（找不到時玩家會覺得是「已經沒得找了」而放棄）。
   每次決定（或重新檢查）某關放幾個：還差的數量 rem，扣掉「今天別關已經擺了還沒找到的」，再扣掉「今天還沒去過的其他關最多能放的（每關 4 個）」，
   剩下的一定要放在這一關；好幾關都有的平常還是 2～4 個。今天已經擺過、但後來又收下新委託不夠用的，在這一關補（core.js gPlace 補擺）。 */
const PERMAX=4;
const leftIn=(m,id)=>{const pl=plDay(),P_=pl.P[m];if(P_&&P_.length)return P_.filter(e=>e.i===id&&!e.g).length;const e=(pl.L[m]||[]).find(x=>x[0]===id);return e?e[1]:0}; /* 某關今天擺了、還沒找到的 */
const supply=(id,n)=>{const pl=plDay(),L_=ITEMS[id]?ITEMS[id][2].filter(m=>m!==n&&H.LEVELS[m]&&open_(m)):[];let a=0,k=0;
 L_.forEach(m=>{if((pl.L[m]||[]).some(x=>x[0]===id))a+=leftIn(m,id);else k++});return {a,k}}; /* a＝別關今天還找得到的；k＝今天還沒去、還可以放的關數 */
H.GHOOK.types=n=>{gmodeCls(n);if(!G.mode||n<1||n>99||!H.guildOn())return null;const L=H.LEVELS[n];if(!L||!L.types)return null;const nd=need();
 const pl=plDay(),PL=pl.L[n]||(pl.L[n]=[]);let ch=0;
 const ts=Object.keys(nd).map(id=>{const own=L.types.find(t=>t.id===id);if(own)return own;const T_=H.typeOf&&H.typeOf(id);return {...(T_||{id,name:ITEMS[id][0],short:ITEMS[id][0],r:15,rot:10}),regions:[],_none:1}}).map(t=>{if(t._none)return {...t,_n:0};
  const [h,q]=tally(t.id),rem=Math.max(1,q-h),nl=ITEMS[t.id]?ITEMS[t.id][2].filter(m=>H.LEVELS[m]&&open_(m)).length:1,{a,k}=supply(t.id,n),must=rem-a-PERMAX*k;
  const e=PL.find(x=>x[0]===t.id);
  if(e){const here=leftIn(n,t.id),add=Math.max(0,must-here);if(add>0){e[1]+=add;ch=1}return {...t,_n:e[1]}} /* 今天擺過：不夠才在這一關補 */
  const base=nl<=1?rem:Math.min(rem,2+Math.floor(R()*3));const c=Math.max(base,Math.min(rem,must));PL.push([t.id,c]);ch=1;return {...t,_n:c}});
 if(ch)save(); /* 今天第一次在這一關出現的物件才決定個數，之後固定（不夠時只會加） */
 return ts.length?ts:null};
/* core.js newGame：委託模式時照今天的計畫擺放（固定種子）；計畫裡已經不需要的物件、今天找過的位置，擺完再拿掉 */
H.GHOOK.plan=n=>{if(!G.mode||n<1||n>99)return null;const pl=plDay();if(pl.L[n])pl.L[n]=dedupe(pl.L[n],x=>x[0]);const PL=pl.L[n],L=H.LEVELS[n];if(!PL||!L||!L.types)return null;
 const types=PL.map(([id,c])=>{const own=L.types.find(t=>t.id===id);return own?{...own,_n:c}:null}).filter(Boolean);
 if(types.length)types.push(...fkTypes(n,L,pl.day)); /* 鑑定考的假貨 */
 return types.length?{seed:strSeed(pl.day+'|'+n),types}:null};
H.GHOOK.fake=(it,off)=>{const n=H.level();(plDay().P[n]||[]).forEach(e=>{if(e.i===it.t.id&&Math.abs(e.x-it.x)<1&&Math.abs(e.y-it.y)<1)e.g=1});save();fkCard(it.t.fk,off)};
H.GHOOK.rec=n=>{const P_=plDay().P[n];return P_&&P_.length?dedupe(P_,e=>e.i+'|'+e.x+'|'+e.y):null};
H.GHOOK.saveRec=(n,a)=>{plDay().P[n]=a;save()};
H.GHOOK.gone=(n,it)=>{const F=(plDay().F[n])||[];return F.some(p=>Math.abs(p[0]-it.x)<1&&Math.abs(p[1]-it.y)<1)}; /* 2026-12-01e 使用者：委託模式下每一關都直接找，物件列列出全部委託要的東西（這一關沒有的放 0 個），不透露在不在這一關 */
/* 路人會提公會（還沒進過公會時）：和秘境、新地方的提示放在同一個籤筒 */
H.GHOOK.hints=()=>G.found||!H.guildOn()?[]:['聽說小鎮東邊小路轉角那座藍屋頂的石頭塔樓，開了一間冒險者公會！','冒險者公會的接待姊姊就站在小鎮東邊那座塔樓門口，說鎮上好多人都有事想拜託冒險者呢。','你去過冒險者公會了嗎？就在小鎮東邊、羊圈前面那座塔樓。'];
H.GHOOK.q=id=>tally(id)[1];H.GHOOK.left=id=>{const [h,q]=tally(id);return Math.max(0,q-h)};H.GHOOK.counts=()=>{let h=0,q=0;taken().forEach(c=>c.its.forEach(x=>{h+=Math.min(x[2],x[1]);q+=x[1]}));return[h,q]};H.GHOOK.allDone=()=>taken().length>0&&taken().every(fullC);
H.GHOOK.found=(id,it)=>{if(it){const pl=plDay(),n=H.level();(pl.F[n]||(pl.F[n]=[])).push([Math.round(it.x*10)/10,Math.round(it.y*10)/10]);(pl.P[n]||[]).forEach(e=>{if(e.i===id&&Math.abs(e.x-it.x)<1&&Math.abs(e.y-it.y)<1)e.g=1});save()}const c=taken().find(c=>c.its.some(x=>x[0]===id&&x[2]<x[1]));if(!c)return;const x=c.its.find(x=>x[0]===id&&x[2]<x[1]);x[2]++;save();
 if((c.sil||c.rid)&&x[2]===1){const nm_=ITEMS[id]?ITEMS[id][0]:id;setTimeout(()=>H.toast(`原來是「${nm_}」！`,2200),350);try{H.updateCounts()}catch(_){}}
 if(fullC(c))setTimeout(()=>H.toast(`📜 ${P[c.k].name}的委託湊齊了！`,2200),700)};
/* 收集冊：委託模式、或從公會打開時，列出每一關全部的東西；從公會按「去這裡玩」而且手上有還沒湊齊的委託 → 直接開始委託模式 */
const inGuild=()=>!ov.classList.contains('hide');
H.GHOOK.colAll=()=>H.guildOn()&&(!!G.mode||inGuild());
H.GHOOK.colGo=n=>{if(!inGuild())return;if(n<100&&!G.mode&&taken().some(c=>!fullC(c))){G.mode=1;save();pill();H.toast('🧭 委託模式開始！',1800)}close()};
H.GHOOK.chip=t=>{const [h,q]=tally(t.id);return `${h}/${q}`};
H.GHOOK.tip=t=>{const rd=ridOf(t.id);if(rd)return `謎${rd.no}：${rd.t.join('。\n')}。`;const [h,q]=tally(t.id),nm_=silName(t.id,t.name);return h>=q?`${nm_}：委託要的都湊齊了 ✓`:`${nm_}：委託找到 ${h} / ${q}`};
H.GHOOK.sil=id=>{try{return silLv(id)}catch(_){return 0}};H.GHOOK.rid=id=>{try{const r=ridOf(id);return r?{...r,ic:r.sil?'':ridIco(r.no)}:null}catch(_){return null}}; /* 謎語考 */
H.GHOOK.name=(id,name)=>{try{return silName(id,name)}catch(_){return name}}; /* 剪影考：core.js 物件列、開始畫面用 */
H.GHOOK.startNote=(n,on)=>{if(!G.mode||!H.guildOn()||n<1||n>99)return '';return on?'📜 <b>委託中</b>：找到的東西會交給委託人，這一局不算星星。':'📜 <b>委託中</b>：這裡好像沒有委託要的東西，照平常探險吧。'};
H.GHOOK.done=()=>{const all=taken().length&&taken().every(fullC);pill();
 setTimeout(()=>{const d=document.createElement('div');d.className='overlay';d.id='gDoneOv';
  d.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center"><div style="font-size:44px">📜</div><b style="font-size:21px;display:block;margin:4px 0 6px">${all?'委託的東西都湊齊了！':'這裡的委託東西都找到了'}</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">${all?'回公會回報吧！委託人在等你喔。':'還差一些，去別的地方找找看吧。'}</p><button class="pbtn" id="gdGo">${all?(G.found?'回公會回報':'回小鎮的公會'):'打開冒險地圖'}</button><div style="display:flex;margin-top:10px"><button class="sbtn" id="gdStay">留下來逛逛</button></div></div>`;
  document.body.appendChild(d);d.querySelector('#gdStay').onclick=()=>d.remove();
  d.querySelector('#gdGo').onclick=()=>{d.remove();if(all){G.mode=0;save();pill();if(G.found)H.GUILD.open('map');else if(H.level()===1){H.toast('📜 公會在東邊小路轉角，找門口的接待姊姊',2600)}else H.goLevel(1)}else H.openMap()}},900)};

/* 委託中的小牌子（地圖、關卡上都看得到；點了可以結束委託模式） */
const PILL=document.createElement('button');PILL.id='gPill';PILL.innerHTML='📜<small>委託中</small>';PILL.setAttribute('aria-label','委託中（點了可以結束委託模式）');
function pill(){PILL.style.display=G.mode&&H.guildOn()?'':'none';try{gmodeCls(H.level())}catch(_){}MAPB.style.display=G.found&&H.guildOn()?'':'none'}
/* 2026-12-01d 使用者：每次都要進第 1 關走到公會太麻煩 → 找到過公會（點過接待姊姊進去一次）以後，冒險地圖表頭出現「🏰 公會」按鈕，看、收、回報都能直接做 */
/* 2026-12-03j 使用者：公會按鈕改成和「📖 收集冊」一樣的膠囊形，疊在收集冊按鈕上面（兩顆排成一直排） */
const MAPB=document.createElement('button');MAPB.id='mapToGuild';MAPB.className='mswap';MAPB.type='button';MAPB.innerHTML='🏰 公會';MAPB.setAttribute('aria-label','打開冒險者公會');
{const mt=document.getElementById('mapToCol');if(mt){const st=document.createElement('div');st.className='mstack';mt.parentNode.insertBefore(st,mt);st.appendChild(MAPB);st.appendChild(mt)}
 else{const mc=document.getElementById('mapClose');if(mc)mc.parentNode.insertBefore(MAPB,mc)}}
MAPB.onclick=()=>H.GUILD.open('map');
PILL.onclick=()=>{const d=document.createElement('div');d.className='overlay';d.innerHTML=`<div class="pcard" style="padding:20px 18px 18px;text-align:center"><b style="font-size:20px;display:block;margin-bottom:6px">要先結束委託模式嗎？</b><p style="margin:0 0 14px;font-size:15px;line-height:1.6">收下的委託還留著，找到的數量也記得。之後在公會按「出發做委託」就能繼續。<br><small>（下一次進關卡才會變回平常的探險）</small></p><button class="pbtn" id="gpEnd">結束委託模式</button><div style="display:flex;margin-top:10px"><button class="sbtn" id="gpKeep">繼續委託</button></div></div>`;
 document.body.appendChild(d);d.querySelector('#gpKeep').onclick=()=>d.remove();d.querySelector('#gpEnd').onclick=()=>{d.remove();G.mode=0;save();pill();H.toast('委託模式結束了，下一次進關卡就是平常的探險',2400)}};

/* ================= 小圖 ================= */
const extra=p=>(p.crown?`<path d="M-11,-47 L-12,-58 L-6,-52 L0,-60 L6,-52 L12,-58 L11,-47Z" fill="#f5c842" stroke-width="1.4"/><circle cx="0" cy="-55" r="1.6" fill="#c9483a" stroke="none"/>`:'')
 +(p.tiara?`<path d="M-8,-47 L-6,-53 L-3,-49 L0,-55 L3,-49 L6,-53 L8,-47Z" fill="#f5c842" stroke-width="1.2"/>`:'')
 +(p.toque?`<path d="M-11,-44 Q-16,-58 -6,-58 Q0,-66 6,-58 Q16,-58 11,-44Z" fill="${W}" stroke-width="1.5"/>`:'')
 +(p.straw?`<ellipse cx="0" cy="-45" rx="19" ry="4" fill="#e9c46a" stroke-width="1.4"/><path d="M-10,-45 Q-10,-56 0,-56 Q10,-56 10,-45Z" fill="#e9c46a" stroke-width="1.4"/><path d="M-10,-47 H10" stroke="#c9483a" stroke-width="2"/>`:'')
 +(p.helm?`<path d="M-14,-40 Q-14,-56 0,-56 Q14,-56 14,-40Z" fill="#c9ced6" stroke-width="1.5"/><path d="M0,-56 V-41" stroke-width="1.2"/>`:'')
 +(p.band?`<path d="M-13,-42 Q0,-46 13,-42" fill="none" stroke="${W}" stroke-width="4"/>`:'');
const monkey=()=>`<circle cy="-36" r="14" fill="#9a6a44"/><circle cx="-14" cy="-37" r="5" fill="#9a6a44"/><circle cx="14" cy="-37" r="5" fill="#9a6a44"/><circle cx="-14" cy="-37" r="2.6" fill="#e8c4a0" stroke="none"/><circle cx="14" cy="-37" r="2.6" fill="#e8c4a0" stroke="none"/><path d="M-9,-34 Q-10,-24 0,-23 Q10,-24 9,-34 Q5,-40 0,-36 Q-5,-40 -9,-34Z" fill="#e8c4a0" stroke-width="1.4"/><circle cx="-4" cy="-36" r="1.6" fill="${OL}" stroke="none"/><circle cx="4" cy="-36" r="1.6" fill="${OL}" stroke="none"/><path d="M-3,-28 Q0,-26 3,-28" fill="none" stroke-width="1.3"/><path d="M-9,-22 Q0,-14 9,-22 L10,-18 Q0,-10 -10,-18Z" fill="#c9483a" stroke-width="1.3"/>`;
const av=(k,sz=44)=>{const p=P[k];let g='';if(p.ani==='monkey')g=monkey();else{try{g=H.kid({view:'front',mood:1,hat:-1,...p.o,plain:1})}catch(_){g=''}g+=extra(p)}
 return `<svg class="gAv" width="${sz}" height="${sz}" viewBox="-21 -63 42 46"><g stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${g}</g></svg>`};
const owl=(glasses)=>{let g='';try{g=H.KIND.owl.fn()}catch(_){}
 if(glasses)g+=`<circle cx="-4" cy="-15" r="4.6" fill="none" stroke="#33415e" stroke-width="1.4"/><circle cx="4" cy="-15" r="4.6" fill="none" stroke="#33415e" stroke-width="1.4"/><path d="M-0.5,-15 h1" stroke="#33415e" stroke-width="1.4"/>`;
 return `<svg width="46" height="52" viewBox="-14 -30 28 32"><g stroke="${OL}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${g}</g></svg>`};
const ico=id=>{try{if(H.ART&&H.ART[id])return H.icon(id)}catch(_){}return `<svg viewBox="-20 -20 40 40"><circle r="14" fill="#efe0bd" stroke="#c8b48a" stroke-width="2"/><text y="6" text-anchor="middle" font-size="16" fill="#9a8560">?</text></svg>`};
const seal=(gold,cls='gSeal')=>`<svg class="${cls}" width="40" height="40" viewBox="-20 -20 40 40"><path d="M0,-17 C8,-18 12,-12 16,-8 C19,-2 17,6 14,10 C10,16 3,18 -3,17 C-10,16 -15,11 -17,4 C-18,-3 -15,-10 -10,-14 C-6,-17 -3,-17 0,-17Z" fill="${gold?'#e0a93a':'#d77b6e'}" stroke="${gold?'#a8781e':'#b45a4e'}" stroke-width="1.5"/><circle r="10.5" fill="none" stroke="${gold?'#fbe3a0':'#f0b2a8'}" stroke-width="1.4" opacity=".8"/>${gold?'<path d="M-7,4 L-8,-5 L-4,-1 L0,-7 L4,-1 L8,-5 L7,4Z" fill="#fbe3a0" stroke="none"/>':'<path d="M0,-6 L2,-1 L7,0 L3,3 L4,8 L0,5 L-4,8 L-3,3 L-7,0 L-2,-1Z" fill="#f0b2a8" stroke="none"/>'}</svg>`;
const compass=s=>`<svg width="${s}" height="${s}" viewBox="-20 -20 40 40"><circle r="18" fill="#8aa0c8" stroke="#33415e" stroke-width="2"/><circle r="12.5" fill="#eef2f8" stroke="#33415e" stroke-width="1.5"/><path d="M0,-11 L3,0 L0,11 L-3,0Z" fill="#c9483a" stroke="#33415e" stroke-width="1"/><path d="M-11,0 L0,3 L11,0 L0,-3Z" fill="#33415e"/></svg>`;
/* 石牆背景：石塊大小不一、圓角、稍微歪（使用者：色調柔和、格子不要太整齊） */
const wall=(()=>{let s='',y=0,seed=7;const rn=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const C=['#c6ccd6','#bcc3ce','#cdd2db','#c0c6d1','#b6bdc9'];
 while(y<420){const h=26+rn()*22;let x=-10;while(x<400){const w=34+rn()*46;s+=`<rect x="${(x+2).toFixed(1)}" y="${(y+2).toFixed(1)}" width="${(w-4).toFixed(1)}" height="${(h-4).toFixed(1)}" rx="${(5+rn()*6).toFixed(1)}" fill="${C[Math.floor(rn()*5)]}" transform="rotate(${(rn()*3-1.5).toFixed(2)} ${(x+w/2).toFixed(0)} ${(y+h/2).toFixed(0)})"/>`;x+=w}y+=h}
 return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="390" height="400"><rect width="390" height="400" fill="#a9b0bd"/>${s}</svg>`)}")`})();

/* ================= 樣式 ================= */
const css=document.createElement('style');css.textContent=`
#guildOv{position:fixed;inset:0;z-index:13;display:flex;justify-content:center;background:#2f3a4a}
#guildOv.hide{display:none}
body.gcol #guildOv{z-index:11}
/* 櫃台 */
#guildOv .dkPaper{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:10px 14px 4px}
#guildOv .dkPaper .gScroll{margin-top:10px;animation:giDrop .4s cubic-bezier(.3,1.4,.5,1) both}
#guildOv .dkBub{position:relative;z-index:2;margin:6px 16px 14px;background:#fff;border:2px solid #2b2420;border-radius:16px;padding:11px 14px;font-size:16.5px;line-height:1.55;color:#2b2420;min-height:51px}
#guildOv .dkBub b{color:#4d6390}#guildOv .dkBub .dkZ{visibility:hidden}
#guildOv .dkBub:after{content:'';position:absolute;left:calc(50% - 60px);bottom:-10px;width:16px;height:16px;background:#fff;border-right:2px solid #2b2420;border-bottom:2px solid #2b2420;transform:rotate(45deg)}
#guildOv .dkBub.lu:after{left:calc(50% + 44px)}
#guildOv .dkOwls{display:flex;justify-content:center;gap:6px;margin-bottom:-6px;position:relative;z-index:1}
#guildOv .dkOwls span{display:block;transform-origin:50% 100%;cursor:pointer}#guildOv .dkOwls svg{display:block;width:92px;height:104px}
#guildOv .dkOwls .talk{animation:dkTalk .32s ease-in-out 3}
#guildOv .dkOwls.hop span{animation:giHop .5s .1s cubic-bezier(.3,1.5,.5,1) both}#guildOv .dkOwls.hop span+span{animation-delay:.26s}
@keyframes dkTalk{50%{transform:scale(1.05,.95) translateY(-2px)}}
@keyframes giHop{0%{transform:translateY(-140px) scale(.9,1.1);opacity:0}60%{transform:translateY(0) scale(1.12,.88);opacity:1}100%{transform:none;opacity:1}}
@keyframes giDrop{from{transform:translateY(-60px) rotate(-3deg);opacity:0}to{transform:none;opacity:1}}
#guildOv .dkCnt{flex:none;display:grid;grid-template-columns:repeat(6,1fr);gap:9px;background:#8a5a34;border-top:10px solid #a8714a;box-shadow:inset 0 3px 0 #2b2420;padding:16px 14px calc(env(safe-area-inset-bottom) + 18px)}
#guildOv .dkOpt{grid-column:span 3;min-height:50px;border:2px solid #4a3018;border-radius:14px;background:#fbf3e0;color:#3b2f22;font-size:16.5px;font-family:var(--ui);padding:6px 8px}
#guildOv .dkOpt.pri{background:#7d95c0;border-color:#33415e;color:#fff}#guildOv .dkOpt.go{background:#c9483a;border-color:#6a2018;color:#fff}#guildOv .dkOpt.on{background:#f3d27a}
#guildOv .dkOpt.sm{grid-column:span 2;min-height:44px;font-size:14.5px;background:#ead7b0}#guildOv .dkOpt.sm.wide,#guildOv .dkOpt.wide{grid-column:1/-1}
#guildOv .dkOpt.bk{background:#ead7b0}#guildOv .dkPaper .gAct{min-height:30px}
#guildOv .dkOpt:active{transform:translateY(2px)}#guildOv .dkOpt:disabled{opacity:.5}
#guildOv .dkTray{position:relative;background:#fbf3e0;border-radius:12px;border:2px solid #cdb586;padding:14px;margin-top:8px}
#guildOv .dkChk{display:flex;align-items:center;gap:10px;padding:7px 2px;border-top:1.5px dashed #e0cfa8;font-size:16px;color:#3b2f22;animation:giDrop .35s calc(var(--d) - .3s) both}#guildOv .dkTray .gReq{margin-bottom:10px}
#guildOv .dkChk svg{width:38px;height:38px}#guildOv .dkChk b{margin-left:auto}#guildOv .dkChk i{font-style:normal;font-weight:800;font-size:22px;color:#4f8f3f;width:26px;text-align:center;animation:gPop .35s var(--d) both}
#guildOv .dkStamp{position:absolute;right:26px;top:8px}#guildOv .dkStamp svg{width:110px;height:110px;animation:gPop .4s ease-out both}
@media (prefers-reduced-motion:reduce){#guildOv .dkOwls span,#guildOv .dkPaper .gScroll,#guildOv .dkChk,#guildOv .dkChk i,#guildOv .dkStamp svg{animation:none!important}}
#guildOv .gw{position:relative;width:100%;max-width:600px;height:100%;background:#b2b9c5 ${wall};background-size:390px 400px;display:flex;flex-direction:column;font-family:var(--ui);color:#33415e;overflow:hidden}
#guildOv .gHd{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 12px) 14px 8px}
#guildOv .gHd h2{margin:0;font-size:22px;letter-spacing:2px;color:#33415e;text-shadow:0 1px 0 #e4e8ee}
#guildOv .gHd small{display:block;font-size:12px;color:#55617c;margin-top:1px}
#guildOv .gX{margin-left:auto;width:38px;height:38px;border-radius:50%;border:2px solid #33415e;background:#fbf3e0;font-size:18px;color:#33415e;flex:none}
#guildOv .gTabs{display:flex;gap:6px;padding:4px 12px 0}
#guildOv .gTab{flex:1;border:2px solid #6b5536;border-bottom:none;border-radius:10px 10px 0 0;background:#ead7b0;color:#5b4528;font-size:15px;padding:8px 0 7px;font-family:var(--ui);box-shadow:inset 0 -3px 0 rgba(0,0,0,.06)}
#guildOv .gTab.on{background:#7d95c0;color:#fff;border-color:#4d6390}
#guildOv .gBody{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 40px;border-top:3px solid #4d6390}
#guildOv .gBody.pad{padding-bottom:170px}
#guildOv .gScroll{position:relative;background:#fbf3e0;border-radius:6px;margin:6px 4px 18px;padding:14px 14px 12px;box-shadow:0 3px 0 rgba(51,65,94,.18);border-left:1.5px solid #e6d3a8;border-right:1.5px solid #e6d3a8}
#guildOv .gScroll:before,#guildOv .gScroll:after{content:'';position:absolute;left:-8px;right:-8px;height:12px;background:#efe0bd;border:1.5px solid #cdb586;border-radius:7px}
#guildOv .gScroll:before{top:-8px}#guildOv .gScroll:after{bottom:-8px}
body.gmode #restartBtn{display:none!important}
#guildOv .gScroll.gold{background:#fdebb3}#guildOv .gScroll.gold:before,#guildOv .gScroll.gold:after{background:#f3d27a;border-color:#c99b34}
#guildOv .gScroll.exam{background:#eef1f6}#guildOv .gScroll.exam:before,#guildOv .gScroll.exam:after{background:#d5dcea;border-color:#8f9db8}
#guildOv .gTag{position:absolute;top:6px;right:10px;font-size:11px;padding:2px 8px;border-radius:10px;background:#c9483a;color:#fff}
#guildOv .gScroll.gold .gTag{background:#b8862a}#guildOv .gScroll.exam .gTag{background:#4d6390}
#guildOv .gReq{display:flex;align-items:center;gap:8px}
#guildOv .gAv{flex:none;background:#efe4cc;border-radius:50%;border:2px solid #c8b48a}
#guildOv .gReq b{font-size:16px;color:#3b2f22}#guildOv .gReq small{display:block;font-size:12px;color:#8a7454}
#guildOv .gSay{margin:8px 0 8px;font-size:14.5px;line-height:1.55;color:#4a3a28}
#guildOv .gSay em{font-style:normal;color:#8a3d2f}
#guildOv .gItems{display:flex;gap:8px;flex-wrap:wrap}
#guildOv .gIt{display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.55);border:1.5px dashed #cdb586;border-radius:10px;padding:3px 9px 3px 4px;font-size:14px;color:#3b2f22}
#guildOv .gIt svg{width:30px;height:30px}#guildOv .gIt b{font-size:15px}
#guildOv .gIt .gp{font-size:12px;color:#4d6390;margin-left:2px}
#guildOv .gIt.ok{border-style:solid;border-color:#7d95c0;background:#eef2f8}
#guildOv .gAct{display:flex;align-items:center;gap:8px;margin-top:10px;padding-right:44px;flex-wrap:wrap}
#guildOv .gBtn{border:2px solid #6b5536;background:#ead7b0;color:#4a3720;border-radius:18px;padding:7px 14px;font-size:14.5px;font-family:var(--ui)}
#guildOv .gBtn.pri{background:#7d95c0;border-color:#4d6390;color:#fff}
#guildOv .gBtn.go{background:#c9483a;border-color:#8a2f25;color:#fff}
#guildOv .gBtn:disabled{opacity:.45}
#guildOv .gBtn.tiny{padding:4px 10px;font-size:12px}
#guildOv .gSeal{position:absolute;right:10px;bottom:10px}
#guildOv .gNote{font-size:12px;color:#8a7454}
#guildOv .gEmpty{background:#fbf3e0;border-radius:8px;padding:18px;text-align:center;font-size:14.5px;line-height:1.6;color:#4a3a28;margin:8px 4px}
#guildOv .gFoot{position:absolute;left:0;right:0;bottom:0;padding:8px 12px calc(env(safe-area-inset-bottom) + 10px);display:flex;align-items:flex-end;gap:8px;background:linear-gradient(rgba(178,185,197,0),rgba(150,158,173,.95) 30%)}
#guildOv .gFoot .gBtns{display:flex;flex-direction:column;gap:6px}
#guildOv .gOwls{margin-left:auto;display:flex;align-items:flex-end;gap:2px;position:relative}
#guildOv .gBub{position:absolute;right:4px;bottom:58px;width:190px;background:#fbf3e0;border:2px solid #33415e;border-radius:12px;padding:6px 9px;font-size:12.5px;line-height:1.45;color:#3b2f22}
#guildOv .gBub b{color:#4d6390}
#guildOv .gBub:after{content:'';position:absolute;right:26px;bottom:-8px;border:7px solid transparent;border-top-color:#33415e;border-bottom:none}
#guildOv .gCard{background:#fbf3e0;border-radius:8px;padding:16px;margin:8px 4px 16px;box-shadow:0 3px 0 rgba(51,65,94,.18);position:relative}
#guildOv .gId{display:flex;gap:12px;align-items:center}
#guildOv .gFrame{width:76px;height:76px;border-radius:12px;border:3px solid #8aa0c8;background:#e8edf5;display:flex;align-items:center;justify-content:center;flex:none}
#guildOv .gName{font-size:20px;color:#3b2f22}
#guildOv .gRank{font-size:15px;color:#4d6390;margin-top:2px}
#guildOv .gCap{display:inline-flex;align-items:center;gap:4px;margin-top:6px;background:#7d95c0;color:#fff;border:none;border-radius:14px;padding:4px 12px;font-size:13px;font-family:var(--ui)}
#guildOv .gBarRow{display:flex;align-items:center;gap:8px}#guildOv .gBarRow .gBar{flex:1}#guildOv .gBarRow b{font-size:15px;color:#4d6390;min-width:44px;text-align:right}
#guildOv .gBar{height:12px;border-radius:7px;background:#e4dccb;border:1.5px solid #cdb586;overflow:hidden;margin:6px 0 3px}
#guildOv .gBar i{display:block;height:100%;background:#7d95c0}
#guildOv .gH3{font-size:15px;margin:14px 0 6px;color:#4a3a28}
#guildOv .gStamps{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
#guildOv .gStamp{aspect-ratio:1;border-radius:50%;border:2px dashed #cdb586;display:flex;align-items:center;justify-content:center;background:#fffaf0}
#guildOv .gStamp svg{width:84%;height:84%}
#guildOv .gStamp.pop svg{animation:gPop .5s ease-out}
@keyframes gPop{0%{transform:scale(2.2) rotate(-20deg);opacity:0}70%{transform:scale(.9)}100%{transform:scale(1)}}
#guildOv .gBadges{display:grid;grid-template-columns:repeat(4,1fr);gap:10px 6px;text-align:center}
#guildOv .gBadge{font-size:11.5px;color:#4a3a28;line-height:1.3}
#guildOv .gBadge .gB{width:52px;height:52px;margin:0 auto 4px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;border:3px solid #9aa3b2;background:#d9dde4;color:#8f97a6}
#guildOv .gBadge .gB.t1{background:#f3d2b2;border-color:#e3ad80;color:#8a5a34}
#guildOv .gBadge .gB.t2{background:#e8ecf1;border-color:#b9c0ca;color:#5c6470}
#guildOv .gBadge .gB.t3{background:#fbe3a0;border-color:#e0b44a;color:#8a6420}
#guildOv .gBadge small{color:#8a7454}
#guildOv .gHeart{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed #e0cfa8}
#guildOv .gHeart:last-child{border-bottom:none}
#guildOv .gHeart .hs{margin-left:auto;font-size:17px;letter-spacing:1px;color:#d77b6e}
#guildOv .gHeart .hs i{font-style:normal;color:#d9cdb5}
#guildOv .gPop{position:absolute;inset:0;background:rgba(40,48,64,.55);display:flex;align-items:center;justify-content:center;padding:20px;z-index:3}
#guildOv .gPop .gCard{width:100%;max-width:360px;margin:0;max-height:80vh;overflow:auto}
#guildOv .gTitle{display:flex;align-items:center;gap:8px;width:100%;text-align:left;border:2px solid #e0cfa8;background:#fffaf0;border-radius:10px;padding:8px 10px;margin:6px 0;font-family:var(--ui);font-size:14.5px;color:#3b2f22}
#guildOv .gTitle.on{border-color:#7d95c0;background:#eef2f8}
#guildOv .gTitle:disabled{color:#a99c86}
#guildOv .gTitle small{margin-left:auto;font-size:11.5px;color:#8a7454}
.mstack{flex:none;align-self:center;margin-left:auto;margin-right:8px;display:flex;flex-direction:column;gap:6px;align-items:stretch}.mstack .mswap{margin:0;text-align:center;align-self:stretch}
#guildOv .gAvWrap{position:relative;flex:none}
#guildOv .gHeartUp{position:absolute;left:50%;top:6px;font-size:26px;color:#e8574a;transform:translateX(-50%);animation:gHeartUp 1.4s ease-out forwards;pointer-events:none}
@keyframes gHeartUp{0%{opacity:0;transform:translate(-50%,10px) scale(.4)}25%{opacity:1;transform:translate(-50%,-6px) scale(1.3)}100%{opacity:0;transform:translate(-50%,-46px) scale(1)}}
#guildOv .gHs .hnew{display:inline-block;animation:gHnew .9s .6s both}
@keyframes gHnew{0%{transform:scale(0);color:#e8574a}60%{transform:scale(1.8)}100%{transform:scale(1)}}
#guildOv .gFx{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(30,36,52,.72);overflow:hidden;animation:gFxIn .35s both}
#guildOv .gFx.out{animation:gFxOut .35s both}
@keyframes gFxIn{from{opacity:0}to{opacity:1}}@keyframes gFxOut{to{opacity:0}}
#guildOv .gFx.fxRank{background:radial-gradient(circle at 50% 42%,rgba(60,56,40,.85),rgba(14,16,26,.94))}
#guildOv .gFxTap{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 26px);color:#e9e3d6;font-size:13px;opacity:0;animation:gFxIn .4s 1.6s forwards}
#guildOv .gConf{position:absolute;inset:0;pointer-events:none}
#guildOv .gConf i{position:absolute;top:-20px;border-radius:2px;animation:gConf linear both}
@keyframes gConf{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(110vh) rotate(var(--rt))}}
#guildOv .gFxCard{position:relative;width:240px;background:#fbf3e0;border-radius:14px;border:3px solid #8aa0c8;padding:20px 16px 18px;text-align:center;box-shadow:0 8px 0 rgba(0,0,0,.25);animation:gCardFly .55s cubic-bezier(.2,1.3,.5,1) both}
@keyframes gCardFly{0%{transform:translateY(60vh) rotate(-12deg) scale(.6)}100%{transform:none}}
#guildOv .gFxCompass{display:flex;justify-content:center}
#guildOv .gFxRank{font-size:22px;color:#33415e;margin-top:6px}
#guildOv .gFxNum{font-size:40px;color:#d7d0c0;line-height:1.2}
#guildOv .gFxStamp{position:relative;display:inline-block;margin-top:10px;width:74px;height:74px;font-family:Georgia,'Times New Roman',serif;font-weight:bold;border-radius:50%;border:4px solid #c9483a;color:#c9483a;font-size:38px;line-height:66px;background:rgba(251,243,224,.92);transform:rotate(-12deg);animation:gStampIn .35s .5s cubic-bezier(.3,1.6,.6,1) both}
@keyframes gStampIn{0%{opacity:0;transform:scale(3) rotate(-30deg)}100%{opacity:1;transform:scale(1) rotate(-12deg)}}
#guildOv .gFxSub{color:#c9483a;font-size:20px;margin-top:14px;animation:gFxIn .4s .9s both}
#guildOv .gFx .gFxSub{color:#fbe3a0}
#guildOv .gFxCard .gFxSub{color:#c9483a}
#guildOv .gRays{position:absolute;left:50%;top:40%;width:900px;height:900px;margin:-450px 0 0 -450px;background:repeating-conic-gradient(rgba(255,226,140,.15) 0 10deg,rgba(255,226,140,0) 10deg 20deg);border-radius:50%;animation:gRay 14s linear infinite,gFxIn 1s both}
@keyframes gRay{to{transform:rotate(360deg)}}
#guildOv .gFxBig{position:relative;animation:gDrop .9s .3s cubic-bezier(.3,1.4,.5,1) both;filter:drop-shadow(0 0 18px rgba(255,220,120,.7))}
@keyframes gDrop{0%{transform:translateY(-70vh) scale(.6);opacity:0}60%{opacity:1}100%{transform:none}}
#guildOv .gFxTitle{position:relative;margin-top:8px;font-size:28px;letter-spacing:3px;color:#fbe3a0;text-shadow:0 2px 0 #6b4a20;animation:gFxPop .5s 1.2s both}
@keyframes gFxPop{0%{opacity:0;transform:scale(.4)}70%{transform:scale(1.15)}100%{opacity:1;transform:none}}
#guildOv .gFxKnight{position:relative;display:flex;align-items:center;gap:8px;margin:16px 24px 0;background:#fbf3e0;border-radius:12px;padding:8px 12px;animation:gFxIn .5s 1.8s both}
#guildOv .gFxKnight p{margin:0;font-size:14px;line-height:1.5;color:#8a3d2f}
#guildOv .gFxBadge{display:flex;flex-direction:column;align-items:center;color:#e9e3d6}
#guildOv .gFxBadge .gB{width:110px!important;height:110px!important;font-size:46px!important;border-width:5px!important;animation:gFxPop .6s both,gGlow 1.6s .6s ease-in-out infinite}
@keyframes gGlow{50%{box-shadow:0 0 28px 8px rgba(255,226,140,.65)}}
#guildOv .gFxStampCard{width:250px;background:#fbf3e0;border-radius:12px;padding:14px;animation:gFxPop .5s both,gPocket .7s 1.6s ease-in forwards}
@keyframes gPocket{to{transform:translateY(60vh) scale(.3) rotate(18deg);opacity:0}}
#guildOv .gFxCardTxt{text-align:center}
#gPill{position:absolute;right:10px;top:calc(50% - 130px);z-index:6;width:50px;height:54px;border:2.5px solid #8a2f25;background:#fbf3e0;color:#8a2f25;border-radius:14px;padding:2px 0 0;font-size:20px;line-height:1.1;font-family:var(--ui);box-shadow:0 3px 0 rgba(0,0,0,.18);display:flex;flex-direction:column;align-items:center;justify-content:center}#gPill small{font-size:10.5px} /* 2026-12-01i 使用者：左下的「委託中」會擋到點物件跳出的名稱 → 移到右邊中間偏上、在地圖和各種視窗底下 */
#hud .fstat span{white-space:nowrap}
#chips .chip .dots.many{gap:1.5px;flex-wrap:wrap;justify-content:center;max-width:56px}#chips .chip .dots.many i{width:5.5px;height:5.5px;border-width:1.2px}
#chips .chip .gsum{display:block;font-size:10.5px;line-height:1;color:#8a2f25;margin-top:2px}
.sil1 svg *{fill:#2b2420!important;stroke:#2b2420!important}
.sil2 svg *{fill:#3a3346!important;stroke:#fff!important}
#guildOv .gSilNote{margin:-2px 0 8px;font-size:13.5px;color:#4d6390}
#guildOv .gSilHint{font-size:13px}
#guildOv .gIt.gRid{width:100%;box-sizing:border-box;gap:8px;padding:6px 10px 6px 6px}
#guildOv .gRidI{flex:none;display:grid}#guildOv .gRid .gRidI svg{width:36px;height:36px}
#guildOv .gRidT{flex:1;line-height:1.45}#guildOv .gRidT span{display:block}#guildOv .gRidT span+span{color:#4d6390}
#guildOv .gRid b,#guildOv .gRid .gp{flex:none}
.sgrid div.ridRow{grid-column:1/-1;order:9;flex-direction:row;gap:10px;text-align:left;font-size:14px;line-height:1.45}.sgrid .ridRow .t{flex:none}
#trayTip.rid{white-space:pre-line;width:max-content;max-width:calc(100vw - 40px);box-sizing:border-box;text-align:center}
@keyframes silRev{0%{transform:scale(1)}40%{transform:scale(1.35);filter:brightness(1.6)}100%{transform:scale(1)}}
#chips .chip .ic.silRev{animation:silRev .7s ease-out}
#fkOv{position:fixed;inset:0;z-index:90;background:rgba(30,22,14,.55);display:grid;place-items:center;padding:20px;font-family:var(--ui)}
#fkOv .fkBox{width:100%;max-width:330px;box-sizing:border-box;background:#fbf3e0;border:3px solid #8a6a40;border-radius:16px;padding:16px;text-align:center;color:#3a2a1a;animation:fkPop .25s ease-out}
@keyframes fkPop{from{transform:scale(.85);opacity:0}}
#fkOv .fkSay{display:flex;align-items:center;gap:10px;text-align:left}#fkOv .fkSay p{margin:0;font-size:15.5px;line-height:1.5;color:#8a3d2f}#fkOv .fkSay>:first-child{flex:none}
#fkOv .fkRow{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
#fkOv .fkC{height:158px;perspective:500px}
#fkOv .fkC.ok,#fkOv .fkF{display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-sizing:border-box;padding:8px 6px;border-radius:12px;border:2.5px solid #5f8f3f;background:#f2f6e2}
#fkOv .fkF{border-color:#b8402e;background:#fbe6dc}
#fkOv b{font-size:15px;color:#4a7a3a}#fkOv .fkF b{color:#b8402e}#fkOv .fkC svg{width:78px;height:78px}#fkOv .fkC span{font-size:14.5px}
#fkOv .fkIn{position:relative;height:100%;transform-style:preserve-3d;animation:fkFlip .6s .35s ease-out both}
#fkOv .fkF,#fkOv .fkB{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}
#fkOv .fkB{transform:rotateY(180deg);display:grid;place-items:center;border-radius:12px;background:#8a6a40;color:#fbe3a0;font-size:52px;font-weight:800}
@keyframes fkFlip{from{transform:rotateY(180deg)}to{transform:none}}
@media (prefers-reduced-motion:reduce){#fkOv .fkIn,#fkOv .fkBox{animation:none}}
#fkOv .fkOk{font:inherit;font-size:16px;font-weight:700;color:#fff;background:#8a2f25;border:0;border-radius:12px;padding:11px 34px}
`;document.head.appendChild(css);

/* ================= 畫面 ================= */
const ov=document.createElement('div');ov.id='guildOv';ov.className='hide';
(document.getElementById('app')||document.body).appendChild(ov);(document.getElementById('app')||document.body).appendChild(PILL);pill();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pname=()=>{try{const c=JSON.parse(localStorage.getItem('thcloud')||'{}');if(c.name)return c.name}catch(_){}return '冒險者'};
let tab=0,popStamp=0,view='desk'; /* view：desk＝櫃台（和貓頭鷹說話）、tabs＝委託牆／冒險者證／徽章（只看） */
const kindOf=c=>c.x?'exam':c.g?'gold':'b';
const findC=id=>onBoard().find(c=>c.id===+id);

function scroll(c){const p=P[c.k],kd=kindOf(c),full=c.t&&fullC(c);
 const why=kd==='exam'?(c.sil||c.rid||c.fk?EXAMNEW:EXAMLINE)[c.p==null?G.pass:c.p]:kd==='gold'?GOLDWHY[c.w]:WHY[c.c][c.w];
 const tag=kd==='gold'?'<span class="gTag">金色委託．本週</span>':kd==='exam'?'<span class="gTag">升階委託</span>':'';
 const sub=kd==='exam'?'公會長．不能換掉':`${REGIONS[REGOF(p.n)][0]}${c.c>=0?'．'+CAT[c.c]:''}`;
 return `<div class="gScroll ${kd==='b'?'':kd}">${tag}
 <div class="gReq">${av(c.k)}<div><b>${esc(p.name)}</b><small>${sub}</small></div></div>
 <p class="gSay"><em>「${esc(p.say)}」</em>${esc(why)}</p>
 ${c.sil?`<p class="gSilNote">這次只看得到影子！找到第一個，就知道是什麼了。</p>`:c.rid?`<p class="gSilNote">這次只有謎語！找到第一個，就知道謎底了。</p>`:c.fk?`<p class="gSilNote">這次混進了很像的假貨！點到也沒關係，我會教你分辨。</p>`:''}
 <div class="gItems">${c.its.map(([id,q,h])=>c.rid&&h<1&&ridOf(id)?(rd=>`<span class="gIt gRid"><span class="gRidI${rd.sil?' sil1':''}">${rd.sil?ico(id):ridIco(rd.no)}</span><span class="gRidT">${rd.t.map(s=>`<span>${s}。</span>`).join('')}</span><b>×${q}</b>${c.t?`<span class="gp">0/${q}</span>`:''}</span>`)(ridOf(id)):`<span class="gIt${c.t&&h>=q?' ok':''}${c.sil&&h<1?(c.hl>=1?' sil2':' sil1'):''}">${ico(id)}${esc(c.sil&&h<1?silName(id):ITEMS[id][0])} <b>×${q}</b>${c.t?`<span class="gp">${Math.min(h,q)}/${q}</span>`:''}</span>`).join('')}</div>
 <div class="gAct"><span class="gNote">${view==='desk'?(c.t?(full?'湊齊了！':'已收下'):''):!c.t?'想接這張，去櫃台找咕咕':full?'湊齊了！去櫃台找嚕嚕回報':'已收下．翻翻收集冊，想想哪裡找得到'}</span>
 ${c.t&&!full&&H.testOn&&H.testOn()?`<button class="gBtn tiny" data-fake="${c.id}">🧪 直接找齊</button>`:''}${(c.sil||c.rid)&&H.testOn&&H.testOn()?`<button class="gBtn tiny" data-silreset="${c.id}">🧪 提示重來</button><button class="gBtn tiny" data-silday="${c.id}">🧪 往前 3 天</button>`:''}</div>
 ${seal(kd==='gold')}</div>`}

function tabBoard(){const L=[G.exam,...G.board,G.gold].filter(Boolean);
 const TB=TM()?`<div style="text-align:center;margin:4px 0 10px"><button class="gBtn tiny" data-tomorrow="1">🧪 跳到明天（補委託）</button> <button class="gBtn tiny" data-ridtest="1">🧪 出謎語考</button> <button class="gBtn tiny" data-fktest="1">🧪 出鑑定考</button></div>`:'';
 if(!L.length)return TB+`<div class="gEmpty">${G.done?'今天的委託都完成了！<br>委託人明天還會再來，好好休息一下吧。':'今天的委託板還空空的⋯<br>委託人只會找你收集冊裡已經有的東西，多去各地探險、把東西收進收集冊，委託就會上門了。'}</div>`;

 return TB+L.map(scroll).join('')+`<p class="gNote" style="text-align:center;margin-top:-4px">${G.board.length<3?'今天完成的委託不會再補，明天會補滿 3 張．':'委託板每天補滿 3 張．'}每天可以換掉 1 張</p>`}

function titles(){const o=[];REGIONS.forEach((R_,i)=>[5,15,30].forEach((t,j)=>{if(G.reg[i]>=t)o.push(R_[2][j])}));
 CAT.forEach((c,i)=>[5,15,30].forEach((t,j)=>{if(G.cat[i]>=t)o.push(c+['新手','達人','大師'][j])}));
 Object.keys(G.req).forEach(k=>{if(G.req[k]>=HEARTN[2]&&P[k])o.push(P[k].name+'的好朋友')});return o}

function tabCard(){const {r,s}=rankOf(),top=r===TOPR&&s===NS-1;
 const tgt=top?null:s<NS-1?RANKN[r][s+1]:RANKN[r+1][0],prev=RANKN[r][s],exam=!top&&s===NS-1&&G.done>=tgt;
 const pc=top||exam?100:Math.max(0,Math.min(100,Math.round((G.done-prev)/Math.max(1,tgt-prev)*100)));
 /* 2026-12-01g 使用者：不寫累積幾張、還差幾張，進度條旁邊只顯示「已完成／升階目標」 */
 const num=top?`${G.done}`:`${Math.min(G.done,tgt)}/${tgt}`;
 return `<div class="gCard"><div class="gId"><div class="gFrame">${compass(56)}</div><div>
  <div class="gName">${esc(pname())}</div><div class="gRank">${RANKS[r]}冒險者 ${SUB[s]}</div>
  <button class="gCap" data-titles="1">${esc(G.title||'還沒有掛稱號')} ▾</button></div></div>
  <div class="gH3">升階進度</div>
  <div class="gBarRow"><div class="gBar"><i style="width:${pc}%"></i></div><b>${num}</b></div>
  <div class="gH3">集點卡</div><div class="gStamps">${Array.from({length:10},(_,i)=>`<div class="gStamp${i===G.stamps-1&&popStamp?' pop':''}">${i<G.stamps?seal(G.crown[i],''):''}</div>`).join('')}</div>
  <div class="gNote" style="margin-top:6px">完成一張委託蓋一格（金色委託蓋兩格）．漏掉幾天也不會歸零</div></div>
  ${G.exam?'':`<div class="gCard"><div class="gReq">${av('knight')}<div><b>老騎士公會長</b><small>公會長</small></div></div><p class="gSay"><em>「${esc(G.pass>=TOPR?'巔峰冒險者！⋯⋯你的名字比我的還大了，我不服氣。':KNIGHTSAY[(G.done+new Date().getDate())%KNIGHTSAY.length])}」</em></p></div>`}`}
/* 老騎士平常只說勉勵的話（使用者：不透露還差幾張才出升階委託） */
const KNIGHTSAY=['慢慢來，好的冒險者都是一張一張委託磨出來的。','多幫幫鎮上的人，時候到了，我自然會來找你。','眼睛放亮一點！⋯⋯我是說找東西，不是說我的頭髮。','我年輕時一天跑十個地方，現在跑一個就要喝三杯茶。','遇到貓記得繞路。這是公會長給你最重要的忠告。'];

function tabBadges(){const tier=n=>n>=30?3:n>=15?2:n>=5?1:0;
 const nxt=n=>[5,15,30].find(t=>n<t);const badge=(nm,names,n,icon)=>{const t=tier(n),x=nxt(n);return `<div class="gBadge"><div class="gB ${t?'t'+t:''}">${t?icon:'?'}</div>${t?names[t-1]:esc(nm)}<br><small>${x?`${n}/${x}`:n}</small></div>`}; /* 只顯示「已完成／下一級目標」 */
 const met=Object.keys(G.req).filter(k=>P[k]);
 const heart=k=>{const n=G.req[k]||0,h=HEARTN.filter(t=>n>=t).length;return `<div class="gHeart">${av(k,36)}<span>${esc(P[k].name)}<br><small class="gNote">${HEARTN.find(t=>n<t)?`${n}/${HEARTN.find(t=>n<t)}`:n}</small></span><span class="hs">${'♥'.repeat(h)}<i>${'♥'.repeat(3-h)}</i></span></div>`};
 return `<div class="gCard"><div class="gH3" style="margin-top:0">地區</div><div class="gBadges">${REGIONS.map((R_,i)=>badge(R_[0],R_[2],G.reg[i],'🗺️')).join('')}</div>
  <div class="gH3">專長</div><div class="gBadges">${CAT.map((c,i)=>badge(c,[c+'新手',c+'達人',c+'大師'],G.cat[i],'⭐')).join('')}</div>
  </div>
 <div class="gCard"><div class="gH3" style="margin-top:0">委託人好感</div>${met.length?met.map(heart).join(''):'<div class="gNote">還沒幫過委託人</div>'}</div>`}

let lastTab=-1;
function render(){if(view==='desk'){deskDraw();return}
 const T=[['委託牆',tabBoard],['冒險者證',tabCard],['徽章',tabBadges]];const ob=ov.querySelector('.gBody'),keep=ob&&lastTab===tab?ob.scrollTop:0; /* 2026-12-01d 使用者：按收下委託單畫面跳回最上面 → 同一分頁重畫時留在原地 */
 ov.innerHTML=`<div class="gw">${headUI()}
 <div class="gTabs">${T.map(([n],i)=>`<button class="gTab${i===tab?' on':''}" data-tab="${i}">${n}</button>`).join('')}</div>
 <div class="gBody pad">${T[tab][1]()}</div>
 <div class="gFoot"><div class="gBtns"><button class="gBtn pri" data-desk="1">回櫃台</button></div>
  <div class="gOwls" data-desk="1"><div class="gBub"><b>咕咕</b>：有事就回櫃台找我們喔！</div>${owl(0)}${owl(1)}</div></div>
 </div>`;popStamp=0;lastTab=tab;if(keep){const nb=ov.querySelector('.gBody');if(nb)nb.scrollTop=keep}}
const headUI=()=>`<div class="gHd">${compass(44)}<div><h2>冒險者公會</h2><small>今天也有好多委託上門了</small></div><button class="gX" data-x="1" aria-label="離開公會">✕</button></div>`;

/* ================= 櫃台：和貓頭鷹說話（2026-12-08e 使用者：進公會要問來做什麼，領委託、回報、提問都找貓頭鷹辦，委託紙上不放按鈕） =================
   咕咕（左）＝發委託；嚕嚕（右、戴眼鏡）＝核對、回答問題。
   DK＝現在這一句 {who,line,opts:[[文字,函式,樣式]],paper:()=>html,done:打完字了沒}；desk(...) 換下一句。 */
let DK=null,dkT=0,dkHop=0,chatI=Math.floor(R()*9),up=0,owls=null;
const GU='咕咕',LU='嚕嚕';
function desk(who,line,opts,paper,o={}){view='desk';DK={who,line,opts:opts.filter(Boolean),paper,done:!!o.fast};deskDraw(1)}
function deskDraw(fresh){if(!DK){home();return}clearInterval(dkT);owls=owls||[owl(0),owl(1)];
 const op=ov.querySelector('.dkPaper'),keep=!fresh&&op?op.scrollTop:0,lu=DK.who===LU;
 ov.innerHTML=`<div class="gw dk">${headUI()}
 <div class="dkPaper">${DK.paper?DK.paper():''}</div>
 <div class="dkBub${lu?' lu':''}" aria-live="polite"><b>${DK.who}</b>：<span class="dkA"></span><span class="dkZ"></span></div>
 <div class="dkOwls${dkHop?' hop':''}"><span class="${lu?'':'talk'}" data-owl="0">${owls[0]}</span><span class="${lu?'talk':''}" data-owl="1">${owls[1]}</span></div>
 <div class="dkCnt">${DK.opts.map(([t,,cls],i)=>`<button class="dkOpt ${cls||''}" data-opt="${i}">${esc(t)}</button>`).join('')}</div></div>`;
 dkHop=0;const A=ov.querySelector('.dkA'),Z=ov.querySelector('.dkZ'),ch=[...DK.line];if(keep)ov.querySelector('.dkPaper').scrollTop=keep;
 if(DK.done||!fresh){DK.done=1;A.textContent=DK.line;return}
 let i=0;Z.textContent=DK.line;const me=DK;
 dkT=setInterval(()=>{if(me!==DK||me.done||!A.isConnected){clearInterval(dkT);return}i++;A.textContent=ch.slice(0,i).join('');Z.textContent=ch.slice(i).join('');if(i%2)tone((me.who===LU?860:1180)+Math.random()*140,.025,'square',.012);if(i>=ch.length){me.done=1;clearInterval(dkT)}},38)}
function deskSkip(){if(!DK||DK.done)return;DK.done=1;clearInterval(dkT);const A=ov.querySelector('.dkA'),Z=ov.querySelector('.dkZ');if(A){A.textContent=DK.line;Z.textContent=''}}

const untaken=()=>[G.exam,...G.board,G.gold].filter(c=>c&&!c.t),ready=()=>taken().filter(fullC),doing=()=>taken().filter(c=>!fullC(c));
const BACK=()=>['回櫃台',()=>home(1),'sm wide'];
function homeOpts(){const r=ready().length,u=untaken().length,d=doing().length;
 const rep=[`回報委託${r?`（${r}）`:''}`,()=>report(),r?'pri':''],tk=[`領委託${u?`（${u}）`:''}`,()=>takeFlow(0),!r&&u&&!d?'pri':''];
 return [...(r?[rep,tk]:[tk,rep]),['我想問問',()=>ask()],d?['出發做委託',()=>depart(),'go']:['出去走走',()=>{close();setTimeout(()=>H.openMap(),150)}],
  ['委託牆',()=>toTabs(0),'sm'],['冒險者證',()=>toTabs(1),'sm'],['收集冊',()=>{const c=document.getElementById('colBtn');if(c)c.click()},'sm']]}
function toTabs(i){view='tabs';tab=i;lastTab=-1;clearInterval(dkT);render()}
/* 招呼語：由上往下，符合第一個就用 */
function greet(gap,first){const h=new Date().getHours(),n=ready().length,pk2=a=>a[Math.floor(R()*a.length)];
 if(first)return [GU,'咕咕！新面孔！我是咕咕，委託找我領；戴眼鏡的是嚕嚕，回報找他。今天想做什麼？'];
 if(n)return pk2([[GU,'你的背包鼓鼓的！是不是要回報？'],[LU,'（推眼鏡）我聞到了，是委託完成的味道。要回報嗎？']]);
 if(G.exam&&!G.exam.t)return [GU,'公會長在找你喔！⋯⋯他躲貓躲到櫃台底下了，委託單先放我這裡。'];
 if(gap>=4)return [GU,'咕咕！你去哪裡了？嚕嚕擔心到掉了三根毛！'];
 if(!untaken().length&&!taken().length)return G.done?pk2([[GU,'今天的委託都做完啦！要不要坐下來喝杯茶？'],[LU,'今天的帳全部對完了。難得，我可以打瞌睡了。']]):[LU,'委託人只會找你收集冊裡已經有的東西。多去各地走走，委託就會上門了。'];
 const t=h<5?[[LU,'這麼晚還沒睡？太好了，我們也是。想做什麼？']]:h<11?[[GU,'早安！今天的委託新鮮出爐！想做什麼？'],[LU,'早⋯⋯貓頭鷹本來這時候要睡覺的。有什麼事嗎？']]:h<17?[[GU,'午安！今天想做什麼？'],[LU,'歡迎光臨。委託單我都核對過了⋯⋯應該吧。']]:[[GU,'晚上好！現在是我們最有精神的時候！'],[LU,'晚安。需要什麼，慢慢說。']];
 return pk2([...t,...t,[GU,'歡迎光臨！⋯⋯咦，你什麼時候站在那裡的？'],[LU,'核對完畢。⋯⋯等等，我眼鏡呢？——喔，在臉上。']])}
const MORE=[[GU,'還有什麼事嗎？'],[LU,'還需要什麼嗎？'],[GU,'然後呢然後呢？'],[LU,'請說，我有在聽。（頭轉了半圈）']];
function home(more){let [w,l]=more?MORE[Math.floor(R()*MORE.length)]:greet(0);
 if(up){up=0;w=GU;l=`⋯⋯等等，這位是${RANKS[rankOf().r]}冒險者！嚕嚕快站好！`}
 desk(w,l,homeOpts(),null,{fast:0})}
/* ---- 領委託（咕咕）：一張一張介紹 ---- */
function introOf(c){const kd=kindOf(c),n=P[c.k].name;
 if(kd==='exam')return '這張是公會長親自交代的升階委託！要收好喔，弄丟他會哭。';
 if(kd==='gold')return '金閃閃的這張是國王的！每個星期只有一張，不要弄皺喔。';
 const L=(G.req[c.k]||0)>=HEARTN[0]?[`你的老朋友${n}又來拜託你了！`,`${n}說：「一定要交給上次那位！」就是你吧？`,`${n}今天特地問你在不在呢！`]:[`${n}一大早就來敲門了，要看看這張嗎？`,`這張是${n}寫的，字跡有點急。`,`${n}在櫃台前走來走去，最後留下了這張。`];
 return L[c.id%L.length]}
function takeFlow(i,pre){const L=untaken();if(!L.length){desk(GU,taken().length?'能發的都在你手上了！先把那些做完吧。':G.done?'今天的委託都發完了，明天再來看看吧！':'今天還沒有委託上門。多去各地探險，把東西收進收集冊，就會有人來拜託你了。',homeOpts());return}
 i=((i%L.length)+L.length)%L.length;const c=L[i],sw=kindOf(c)==='b'&&G.swap!==today();
 desk(GU,(pre||'')+introOf(c),[['收下這張',()=>{if(!findC(c.id)||c.t)return;c.t=1;if(c.sil||c.rid)c.td=today();save();pill();tone(660,.08,'triangle',.05);tone(880,.1,'triangle',.05,.08);
   if(untaken().length)takeFlow(i,'收好囉！下一張——');else desk(GU,'收好囉！全部都交給你了。要出發了嗎？',homeOpts())},'pri'],
  L.length>1&&[`看下一張（${i+1}/${L.length}）`,()=>takeFlow(i+1)],
  sw&&['換一張',()=>desk(GU,`要把${P[c.k].name}這張換掉嗎？一天只能換一次喔。`,[['換掉',()=>{const ok=swapC(c.id);takeFlow(i,ok?'換好了！':'找不到別張可以換⋯⋯')},'pri'],['不換了',()=>takeFlow(i)]],()=>scroll(c))],
  ['回櫃台',()=>home(1),(1+(L.length>1)+!!sw)%2?'':'sm wide']],()=>scroll(c))}
function swapC(id){const i=G.board.findIndex(c=>c.id===+id);if(i<0||G.board[i].t||G.swap===today())return false;const old=G.board[i];G.board.splice(i,1);const used=new Set(G.board.map(c=>c.k).concat(old.k));
 let cand=G.vis.filter(k=>!used.has(k)&&P[k]);if(!cand.length)cand=eligible().filter(k=>!used.has(k));let c=null;for(const k of shuf(cand)){c=makeC(k,{tr:trOf(old)});if(c)break}
 G.board.splice(i,0,c||old);if(c)G.swap=today();save();tone(500,.06,'square',.03);return !!c}
/* ---- 回報（嚕嚕）：東西擺上櫃台、一樣樣打勾、蓋章 ---- */
function report(){const c=ready()[0];
 if(!c){const d=doing();desk(LU,d.length?'（翻翻背包）嗯⋯⋯還沒湊齊喔。不急，我的算盤會等你。':'你手上還沒有委託呢。先跟咕咕領一張吧。',homeOpts());return}
 let busy_=0;const say=[`${P[c.k].name}的委託⋯⋯我看看。（頭轉了一整圈）一樣都沒少！`,`${P[c.k].name}的委託啊，東西放上來，我一樣一樣點。`,`好，${P[c.k].name}的。一、二、三⋯⋯數得我毛都豎起來了，全對！`];
 const n0=c.its.length;
 desk(LU,say[c.id%say.length],[['請幫我蓋章',()=>{if(busy_)return;busy_=1;if(!findC(c.id)||!fullC(c)){home(1);return}const t=ov.querySelector('.dkTray');if(t)t.insertAdjacentHTML('beforeend',`<div class="dkStamp">${seal(kindOf(c)==='gold','')}</div>`);tone(150,.12,'square',.08);tone(110,.18,'triangle',.08,.02);
  ov.querySelectorAll('.dkOpt').forEach(b=>b.disabled=true);const rk=kindOf(c)==='exam';setTimeout(()=>finish(c,()=>{if(rk)up=1;if(ready().length)report();else home(1)}),750)},'pri wide'],['等一下再說',()=>home(1),'sm wide']],
  ()=>`<div class="dkTray"><div class="gReq">${av(c.k)}<div><b>${esc(P[c.k].name)}</b><small>回報委託</small></div></div>${c.its.map(([id,q],i)=>`<div class="dkChk" style="--d:${.35+i*.4}s">${ico(id)}<span>${esc(ITEMS[id][0])}</span><b>×${q}</b><i>✓</i></div>`).join('')}</div>`);
 const me=DK;for(let i=0;i<n0;i++)setTimeout(()=>{if(me===DK&&!ov.classList.contains('hide'))tone(780+i*110,.07,'triangle',.05)},350+i*400)}
/* ---- 我想問問（嚕嚕） ---- */
function ask(line){const ex=G.exam&&G.exam.t&&!fullC(G.exam)?G.exam:null;
 desk(LU,line||'問我就對了。想知道什麼？',[['我手上的委託',()=>{const L=taken();desk(LU,L.length?'我幫你記著呢，都在這裡。':'你手上現在沒有委託喔。',[['再問別的',()=>ask('還想知道什麼？')],BACK()].map(o=>[o[0],o[1],'']),L.length?()=>taken().map(scroll).join(''):null)}],
  ex&&['升階考提示',()=>examHint(ex)],['公會怎麼玩',()=>rules()],['隨便聊聊',()=>chat()],BACK()])}
function examHint(c){const again=[['再問別的',()=>ask('還想知道什麼？')],['回櫃台',()=>home(1)]],pap=()=>scroll(c);
 if(c.fk){desk(LU,'真品和假貨啊⋯⋯委託單上畫的就是真品，顏色和形狀要看仔細。點錯了公會長會教你，不會扣分。',again,pap);return}
 if(!(c.sil||c.rid)){desk(LU,'這次考的是耐心，沒有小抄。翻翻收集冊，想想在哪裡見過吧。',again,pap);return}
 if(!c.its.some(x=>x[2]<1)){desk(LU,'每一種你都認出來了，不用我提示啦。',again,pap);return}
 if(c.hl>=2){desk(LU,'能說的我都說了，再說公會長要扣我的飼料了。',again,pap);return}
 const need=SILDAY[c.hl||0],d=silDay(c);
 if(d<need){desk(LU,`公會長規定，收下後第 ${need} 天才能給提示。今天是第 ${d} 天，再試試看吧。`,again,pap);return}
 desk(LU,'（左看右看）公會長不在⋯⋯可以給你一個提示。要嗎？',[['我要提示',()=>{if(c.hl<2||!c.hl){c.hl=(c.hl||0)+1;c.hd=today();save();try{H.updateCounts()}catch(_){}}tone(520,.07,'sine',.05);tone(660,.09,'sine',.05,.08);
  const g1=c.hl===1;if(c.rid)desk(g1?GU:LU,g1?'我再多唸一句給你聽，耳朵靠過來⋯⋯':'影子我剪好了，貼在謎語旁邊。（推眼鏡）',again,pap);else desk(g1?GU:LU,g1?'我把燈拿近一點⋯⋯影子裡的線條看得到了嗎？':'名字的第一個字，我幫你寫上去了。（推眼鏡）',again,pap)},'pri'],['先不要',()=>ask('有骨氣。還想知道什麼？')]],pap)}
const RULES=[['委託怎麼做','跟咕咕領委託，再按「出發做委託」，挑個地方去找。東西湊齊了，拿回來給我蓋章。'],['每天幾張','委託板每天補滿 3 張，做完當天不會再補。不喜歡的，一天可以換掉 1 張。'],['階級和升階','完成的委託越多，階級越高。時候到了，公會長會出升階委託，考過才能升上去。慢慢考，不會失敗。'],['金色委託','國王每個星期會給一張，比平常難一點。完成算兩張，集點卡會蓋金色王冠章。'],['集點卡','完成一張蓋一格，金色的蓋兩格。漏掉幾天也不會歸零，放心。'],['徽章和稱號','常幫同一個地區、常找同一類東西，就會拿到徽章。徽章可以換稱號，掛在冒險者證上。']];
function rules(i){desk(LU,i==null?'公會守則我倒背如流。你想聽哪一條？':RULES[i][1],[...RULES.map((r,j)=>[r[0],()=>rules(j),j===i?'on':'']),['再問別的',()=>ask('還想知道什麼？'),'bk'],['回櫃台',()=>home(1),'bk']])}
const CHAT=[[GU,'你知道嗎？嚕嚕的眼鏡沒有鏡片，他覺得那樣比較聰明。'],[LU,'我的頭可以轉很大一圈。上次轉太多，花了一個下午才轉回來。'],[GU,'公會長說他不怕貓，可是他的椅子腳都墊高了。'],[LU,'咕咕數錯委託單的次數，我有記下來。記到第二本了。'],[GU,'國王上次來，站在門口練習了三次「本王」才進來。'],[LU,'人家說貓頭鷹晚上看得清楚。其實我晚上也在找眼鏡。'],[GU,'我本來想當信鴿，面試的時候睡著了。'],[LU,'最好的冒險者不是跑最快的，是會停下來看看的那種。⋯⋯這句請抄下來。'],[GU,'櫃台下面有一盤餅乾。公會長以為我們不知道，我們以為他不知道我們知道。'],[LU,'有人問我蓋章的祕訣。用力，然後假裝沒有蓋歪。'],[GU,'接待姊姊說我羽毛很亮！⋯⋯可能是剛剛偷喝的蜂蜜沾到了。'],[LU,'咕咕說他會唱歌。我勸你不要問。']];
function chat(){const [w,l]=CHAT[chatI++%CHAT.length];desk(w,l,[['再聊一句',()=>chat(),'pri'],['問別的',()=>ask('還想知道什麼？')],BACK()])}
const POKE=[[GU,'咕？！'],[LU,'請不要戳我，我正在算數。'],[GU,'嘿嘿，好癢！'],[LU,'（頭慢慢轉過來）⋯⋯有事嗎？']];
function poke(k){const L=POKE.filter(p=>p[0]===(k?LU:GU)),p=L[Math.floor(R()*L.length)];tone(k?440:520,.07,'sine',.05);tone(k?392:620,.09,'sine',.05,.08);if(!DK)return;const o=DK;desk(p[0],p[1],o.opts,o.paper)}
function depart(){G.mode=1;save();pill();close();setTimeout(()=>H.openMap(),200);H.toast('🧭 委託模式開始！挑一個地方出發吧',2200)}

function pop(html,onClose){const d=document.createElement('div');d.className='gPop';d.innerHTML=`<div class="gCard">${html}</div>`;ov.querySelector('.gw').appendChild(d);
 d.onclick=e=>{const t=e.target.closest('[data-ok],[data-pick]');if(e.target===d||t&&t.dataset.ok){d.remove();if(onClose)onClose();return}
  if(t&&t.dataset.pick!=null){G.title=t.dataset.pick;save();d.remove();render()}};return d}
const tone=(...a)=>{try{H.tone&&H.tone(...a)}catch(_){}};

/* ================= 升級、升階、徽章、好感、集點卡的動畫（2026-12-01h 使用者選：升級＝印章蓋上去、升階＝老騎士頒發大徽章；徽章升級、新的一顆心、集點卡集滿也要有） ================= */
const RCOL=['#9aa3b2','#8fb0d8','#7d95c0','#5fae9c','#4f8f6e','#c9483a','#9b6bb8','#5b4a8a','#e0b44a','#d98a2b'];
const medal=(r,sz)=>`<svg width="${sz}" height="${sz*1.25}" viewBox="-50 -52 100 125"><g stroke="#33415e" stroke-width="2.5" stroke-linejoin="round">
 <path d="M-26,30 L-36,70 L-20,62 L-12,74 L-4,36Z" fill="#c9483a"/><path d="M26,30 L36,70 L20,62 L12,74 L4,36Z" fill="#c9483a"/>
 ${Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,b=a+Math.PI/16;return `<path d="M0,0 L${(46*Math.cos(a)).toFixed(1)},${(46*Math.sin(a)).toFixed(1)} L${(40*Math.cos(b)).toFixed(1)},${(40*Math.sin(b)).toFixed(1)}Z" fill="${RCOL[r]}" stroke="none"/>`}).join('')}
 <circle r="40" fill="${RCOL[r]}"/><circle r="31" fill="#fbf3e0"/><circle r="31" fill="none" stroke="${RCOL[r]}" stroke-width="3" opacity=".5"/>
 <path d="M0,-24 L6,0 L0,24 L-6,0Z" fill="#c9483a" stroke-width="1.8"/><path d="M-24,0 L0,6 L24,0 L0,-6Z" fill="#33415e" stroke-width="1.8"/><circle r="4" fill="#f5c842" stroke-width="1.5"/>
 ${Array.from({length:r+1},(_,i)=>`<path d="M0,0 l2.5,5 5.5,.8 -4,3.9 1,5.5 -5,-2.6 -5,2.6 1,-5.5 -4,-3.9 5.5,-.8Z" transform="translate(${((i-r/2)*Math.min(11,92/(r+1))).toFixed(1)},${r>4?-48:-50}) scale(${r>4?.6:1})" fill="#f5c842" stroke-width="${r>4?2:1.4}"/>`).join('')}</g></svg>`;
const confetti=(n)=>{const C=['#d77b6e','#f5c842','#7d95c0','#5fae9c','#e98aa0','#fbf3e0'];let h='';for(let i=0;i<n;i++){const x=Math.random()*100,d=(Math.random()*1.2).toFixed(2),t=(1.8+Math.random()*1.6).toFixed(2),w=5+Math.random()*6,rt=Math.floor(Math.random()*720-360);
 h+=`<i style="left:${x.toFixed(1)}%;width:${w.toFixed(1)}px;height:${(w*1.6).toFixed(1)}px;background:${C[i%C.length]};animation-delay:${d}s;animation-duration:${t}s;--rt:${rt}deg"></i>`}return `<div class="gConf">${h}</div>`};
/* 一個接一個播；每一段點一下（或時間到）就換下一段 */
function fxRun(list,done){const step=()=>{const f=list.shift();if(!f){done&&done();return}f(step)};step()}
function fxLayer(html,cls,ms,next){const d=document.createElement('div');d.className='gFx '+(cls||'');d.innerHTML=html;ov.querySelector('.gw').appendChild(d);let gone=0;
 const go=()=>{if(gone)return;gone=1;d.classList.add('out');setTimeout(()=>{d.remove();next()},350)};setTimeout(()=>d.onclick=go,700);if(ms)setTimeout(go,ms);return d}
const bell=()=>{tone(784,.9,'sine',.07);tone(1568,.7,'sine',.025);tone(1175,.9,'sine',.05,.35);tone(2350,.6,'sine',.02,.35);tone(1568,1.2,'sine',.06,.7)};
const fxSub=(r,s)=>next=>{fxLayer(`<div class="gFxCard"><div class="gFxCompass">${compass(64)}</div><div class="gFxRank">${RANKS[r]}冒險者</div><div class="gFxStamp">${['I','II','III','IV','V'][s]}</div><div class="gFxSub">升級了！</div></div>${confetti(36)}<div class="gFxTap">點一下繼續</div>`,'fxSub',0,next);
 setTimeout(()=>{tone(150,.12,'square',.08);tone(110,.18,'triangle',.08,.02)},520);setTimeout(()=>{tone(659,.1,'triangle',.06);tone(880,.16,'triangle',.06,.1)},650)};
const fxRank=(r)=>next=>{fxLayer(`<div class="gRays"></div><div class="gFxBig">${medal(r,150)}</div><div class="gFxTitle">${RANKS[r]}冒險者</div>
 <div class="gFxKnight">${av('knight',52)}<p>「好！從今天起，你就是${RANKS[r]}冒險者！⋯⋯快走，那隻貓又來了。」</p></div>${confetti(70)}<div class="gFxTap">點一下繼續</div>`,'fxRank',0,next);
 tone(196,.5,'triangle',.05);setTimeout(bell,700);setTimeout(()=>{tone(523,.12,'triangle',.06);tone(659,.12,'triangle',.06,.12);tone(784,.12,'triangle',.06,.24);tone(1047,.4,'triangle',.06,.36)},1500)};
const fxBadge=(name,t,icon)=>next=>{fxLayer(`<div class="gFxBadge"><div class="gBadge"><div class="gB t${t}">${icon}</div></div><div class="gFxSub">拿到「${esc(name)}」徽章！</div><small>${['','銅','銀','金'][t]}徽章</small></div>${confetti(20)}<div class="gFxTap">點一下繼續</div>`,'fxBadge',0,next);
 tone(880,.1,'triangle',.05);tone(1175,.18,'triangle',.05,.1)};
const fxCard=(n,cr)=>next=>{fxLayer(`<div class="gFxStampCard"><div class="gStamps">${Array.from({length:10},(_,i)=>`<div class="gStamp">${seal(cr&&cr[i],'')}</div>`).join('')}</div></div><div class="gFxSub gFxCardTxt">集點卡集滿了！（第 ${n} 張）<br><small>收進口袋，換一張新的</small></div><div class="gFxTap">點一下繼續</div>`,'fxCard',0,next);
 tone(784,.08,'triangle',.05);tone(988,.08,'triangle',.05,.08);tone(1319,.2,'triangle',.05,.16)};

function finish(c,after=render){const p=P[c.k],kd=kindOf(c),w=kd==='gold'?2:1;
 const r0=rankOf(),tier=n=>n>=30?3:n>=15?2:n>=5?1:0,rr=REGOF(p.n),rt0=tier(G.reg[rr]),ct0=c.c>=0?tier(G.cat[c.c]):0;
 const before=G.req[c.k]||0,hb=HEARTN.filter(t=>before>=t).length;
 /* 2026-12-04 使用者：升階委託還沒考過時，張數停在下一階的門檻（地區、專長、好感、集點卡照算） */
 const cap=G.pass<TOPR?RANKN[G.pass+1][0]:Infinity;G.done=Math.max(G.done,Math.min(G.done+w,cap));G.req[c.k]=before+1;const ha=HEARTN.filter(t=>G.req[c.k]>=t).length;
 if(c.c>=0)G.cat[c.c]++;G.reg[rr]++;
 /* 2026-12-04 使用者：金色委託的章是金色王冠章（G.crown 記集點卡上哪幾格是王冠） */
 let full=0,fullCr=null;const shown=[];for(let i=0;i<w;i++){G.crown[G.stamps]=kd==='gold'?1:0;G.stamps++;shown.push(G.stamps-1);if(G.stamps>=10){fullCr=G.crown.slice(0,10);G.stamps=0;G.crown=[];G.cards++;full=1}}
 G.last=c.k;if(kd==='gold'){G.gold=null;G.goldDone=G.wk}else if(kd==='exam'){G.exam=null;G.pass++}else G.board=G.board.filter(x=>x.id!==c.id);
 if(!taken().some(x=>!fullC(x)))G.mode=0;
 refill();popStamp=1;pill();
 const r1=rankOf(),Q=[];
 if(full)Q.push(fxCard(G.cards,fullCr));
 const rt1=tier(G.reg[rr]);if(rt1>rt0)Q.push(fxBadge(REGIONS[rr][2][rt1-1],rt1,'🗺️'));
 if(c.c>=0){const ct1=tier(G.cat[c.c]);if(ct1>ct0)Q.push(fxBadge(CAT[c.c]+['新手','達人','大師'][ct1-1],ct1,'⭐'))}
 if(r1.r>r0.r)Q.push(fxRank(r1.r));else if(r1.s>r0.s)Q.push(fxSub(r1.r,r1.s));
 tone(523,.1,'triangle',.06);tone(659,.1,'triangle',.06,.1);tone(784,.16,'triangle',.06,.2);
 if(kd==='exam'){fxRun(Q,after);return} /* 升階：直接播老騎士頒發大徽章 */
 const said=ha>hb?p.h[ha-1]:'幫了大忙了！';const st=full?10:G.stamps,crS=full?fullCr:G.crown;
 const newHeart=ha>hb;if(newHeart)setTimeout(()=>{tone(988,.12,'sine',.05);tone(1319,.2,'sine',.05,.12)},500);
 pop(`<div class="gReq"><div class="gAvWrap">${av(c.k,56)}${newHeart?'<span class="gHeartUp">♥</span>':''}</div><div><b>${esc(p.name)}</b><small class="gHs">好感 ${Array.from({length:3},(_,i)=>i<ha?`<span class="${newHeart&&i===ha-1?'hnew':''}">♥</span>`:'♡').join('')}${newHeart?'（新的一顆心！）':''}</small></div></div>
  <p class="gSay"><em>「${newHeart?'':'謝謝你！'}${esc(said)}」</em></p>
  <div class="gStamps">${Array.from({length:10},(_,i)=>`<div class="gStamp${i>=st-w&&i<st?' pop':''}">${i<st?seal(crS[i],''):''}</div>`).join('')}</div>
  <div class="gAct" style="padding-right:0;justify-content:center"><button class="gBtn pri" data-ok="1">太好了</button></div>`,()=>{if(Q.length)fxRun(Q,after);else after()})}

ov.onclick=e=>{const t=e.target.closest('button,[data-owl],[data-desk]');if(e.target.closest('.gPop,.gFx'))return;deskSkip();if(!t)return;const ds=t.dataset;
 if(ds.opt!=null){const o=view==='desk'&&DK&&DK.opts[+ds.opt];if(o){tone(600,.04,'triangle',.03);o[1]()}return}
 if(ds.desk){home(1);return}
 if(ds.x){close();return}
 if(ds.owl!=null){poke(+ds.owl);return}
 if(ds.tab!=null){tab=+ds.tab;render();return}
 if(ds.fktest){G.exam=null;const c=makeExam(2);if(c)G.exam=c;save();render();return}
 if(ds.ridtest){G.exam=null;const c=makeExam(1);if(c)G.exam=c;save();render();return}
 if(ds.tomorrow){G.day='';G.swap='';refill();render();return}
 if(ds.silday){const c=findC(ds.silday);if(c){silDay(c);const d=new Date(Date.UTC(...c.td.split('-').map((v,i)=>i===1?v-1:+v))-3*864e5);c.td=d.toISOString().slice(0,10);save();render()}return}
 if(ds.silreset){const c=findC(ds.silreset);if(c){c.hl=0;c.hd='';c.td=today();c.its.forEach(x=>x[2]=0);save();render()}return}
 if(ds.fake){const c=findC(ds.fake);if(c){c.its.forEach(x=>x[2]=x[1]);save();render()}return}
 if(ds.titles){const own=titles();
  pop(`<div class="gH3" style="margin-top:0">換一個稱號掛在名字旁</div>${own.length?own.map(t=>`<button class="gTitle${t===G.title?' on':''}" data-pick="${esc(t)}">🏅 ${esc(t)}<small>${t===G.title?'使用中':''}</small></button>`).join('')+`<button class="gTitle" data-pick="">不掛稱號</button>`:'<p class="gNote">還沒有稱號。完成委託拿地區、專長徽章，或和委託人變成好朋友，就會有稱號可以掛。</p>'}<div class="gAct" style="padding-right:0;justify-content:center"><button class="gBtn" data-ok="1">關閉</button></div>`);return}
};
let paused=0;
/* 從公會打開收集冊時，收集冊要蓋在公會上面；關掉收集冊公會再回到最上面 */
try{const co=document.getElementById('colOv');if(co)new MutationObserver(()=>document.body.classList.toggle('gcol',!co.classList.contains('hide'))).observe(co,{attributes:true,attributeFilter:['class']})}catch(_){}
function close(){clearInterval(dkT);ov.classList.add('hide');try{const g=H.game();if(paused&&g&&g.running){g.t0+=performance.now()-paused}}catch(_){}paused=0}
H.GUILD={open(src){if(src!=='map'&&!G.found){G.found=1;save();pill()}refill();pill();
 /* 今天第一次進來：貓頭鷹跳上櫃台、一個字一個字說；同一天再來直接出現選項 */
 const d=today(),first=!G.hi&&!G.done,again=G.hi===d,gap=G.hi?dnum(d)-dnum(G.hi):0;G.hi=d;save();tab=0;lastTab=-1;DK=null;const [w,l]=greet(gap,first);dkHop=again||src==='quiet'?0:1;
 ov.classList.remove('hide');desk(w,l,homeOpts(),null,{fast:again||src==='quiet'});if(!again&&src!=='quiet'){tone(523,.06,'sine',.04,.12);tone(659,.08,'sine',.04,.28)}
 try{const g=H.game();if(g&&g.running)paused=performance.now()}catch(_){}},close,
 G:()=>G,reset(){G=fresh();save();pill()},ITEMS,P,
 dbg:{refill,finish,makeC,makeGold,DTIER,newDay(){G.day='';G.swap='';refill()}}}; /* 測試用 */
try{H.gReady&&H.gReady()}catch(_){} /* 2026-12-10 關掉再打開時，第一局先開成平常模式 → 公會載入好就改回委託模式（core.js TH.gReady） */
})();
