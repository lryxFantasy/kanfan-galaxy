/* ============================================================
   看番图书馆 · 数据层
   ------------------------------------------------------------
   格式（竖线分隔，一行一条，方便手工增删）：
     标题|原名|年份|分类|标签|分数|状态|家族|备注

   分类 cat：anime 动画剧集 / afilm 动画电影 / manga 漫画
             drama 真人剧 / film 真人电影 / west 欧美动画
   状态 st ：seen 看过 / watching 在看 / want 想看 / none 未看
   家族 fam：surv 极限生存 / prog 进度条 / info 信息差
             crazy 癫·作者指纹 / unit 单元喜剧 / loop 循环·固定gag / other 其他
   分数 s  ：留空 = 未打分（0 表示明确差评）
   ============================================================ */

const RAW = String.raw`
# ========== 5 分（35 部）==========
斩服少女|Kill la Kill|2013|anime|热血,癫,战斗|5|seen|crazy|今石洋之彻底失控，每集都在加码
JOJO的奇妙冒险 不灭钻石|JoJo Part 4: Diamond is Unbreakable|2016|anime|超能力,智斗,日常|5|seen|crazy|日常街区的诡异感 + 替身新机制
JOJO的奇妙冒险 飙马野郎|JoJo Part 7: Steel Ball Run|未动画化|manga|赛马,超能力,冒险|5|seen|prog|横穿大陆，换主角换时代
碧蓝之海|Grand Blue|2018|anime|喜剧,大学,潜水|5|seen|crazy|真失控，不是重复 gag
刃牙|Baki|2018|anime|格斗,极限|5|seen|surv|打斗即赌命，规则简单粗暴
瑞克和莫蒂|Rick and Morty|2013|west|科幻,荒诞,成人|5|seen|crazy|每集一个新概念，且敢下狠手
辉夜大小姐想让我告白|Kaguya-sama: Love is War|2019|anime|恋爱,智斗,喜剧|5|seen|info|双向误读，把恋爱做成博弈
一人之下|Under One Person|2016|anime|国漫,超能力,悬疑|5|seen|info|藏信息、藏身份、藏动机
暗杀教室|Assassination Classroom|2015|anime|校园,喜剧,热血|5|seen|info|全班都知道真相，只有一个人不知道
一拳超人 第一季|One Punch Man S1|2015|anime|热血,反套路,喜剧|5|seen|crazy|反套路本身就是推进力
电锯人（漫画）|Chainsaw Man|2018|manga|黑暗,战斗,荒诞|5|seen|surv|藤本树，每话都在杀人
弥留之国的爱丽丝|Alice in Borderland|2011|manga|生存游戏,智斗|5|seen|surv|每关一套新游戏规则
亚人|Ajin: Demi-Human|2012|manga|超能力,智斗,生存|5|seen|surv|规则极清晰（IBM + 复活），智斗
无职转生|Mushoku Tensei|2021|anime|异世界,成长,一生|5|seen|prog|一生跨度，人生阶段一次一次跃迁
冰海战记|Vinland Saga|2019|anime|历史,复仇,成长|5|seen|prog|整套价值观被换掉
死亡笔记|Death Note|2006|anime|智斗,悬疑,心理|5|seen|info|双方互猜，每集都在改规则
男子高中生的日常|Daily Lives of High School Boys|2012|anime|喜剧,校园,单元|5|seen|unit|用户点名喜欢，形式循环但每段笑点新造
日常|Nichijou|2011|anime|喜剧,日常,作画|5|seen|unit|用户点名喜欢，作画失控型单元喜剧
范马刃牙|Baki Hanma|2021|anime|格斗,极限|5|seen|surv|
剑风传奇|Berserk|1997|anime|黑暗,战争,悲剧|5|seen|surv|极限 + 进度条双轴
反叛的鲁路修|Code Geass|2006|anime|机战,智斗,革命|5|seen|prog|
来自深渊|Made in Abyss|2017|anime|冒险,黑暗,探索|5|seen|prog|
少女终末旅行|Girls' Last Tour|2017|anime|末日,公路|5|seen|prog|
凉宫春日的忧郁|The Melancholy of Haruhi Suzumiya|2006|anime|科幻,校园,元|5|seen|crazy|
幸运星|Lucky Star|2007|anime|日常,宅,单元|5|seen|unit|
岸边露伴一动不动|Thus Spoke Kishibe Rohan|2018|anime|超能力,怪奇|5|seen|crazy|
镖人（漫画）|Blades of the Guardians|2013|manga|国漫,武侠|5|seen|prog|
双城之战|Arcane|2021|west|奇幻,阶级,作画|5|seen|other|制作天花板
猫和老鼠|Tom and Jerry|1940|west|动画,经典|5|seen|unit|
绝命毒师|Breaking Bad|2008|drama|犯罪,转变|5|seen|prog|公认进度条标杆
漫长的季节|The Long Season|2023|drama|悬疑,时代|5|seen|prog|
盗梦空间|Inception|2010|film|梦境,结构|5|seen|info|
星际穿越|Interstellar|2014|film|科幻,亲情|5|seen|other|
银翼杀手2049|Blade Runner 2049|2017|film|赛博,存在|5|seen|other|
霸王别姬|Farewell My Concubine|1993|film|戏曲,时代|5|seen|prog|

# ========== 4.5 分（34 部）==========
想要成为影之实力者|The Eminence in Shadow|2022|anime|异世界,误解,爽|4.5|seen|info|全员误读，主角演得越认真越好笑
异世界舅舅|Uncle from Another World|2022|anime|异世界,误解,喜剧|4.5|seen|info|认知错位，双重时间线
漂流少年|Sonny Boy|2021|anime|超现实,青春,意识流|4.5|seen|other|世界观每集换一套，纯作者表达
杀戮都市|Gantz|2004|manga|生存,血腥,科幻|4.5|seen|surv|有规则、可计算、真的会死
赛博朋克 边缘行者|Cyberpunk: Edgerunners|2022|anime|赛博朋克,悲剧,燃|4.5|seen|prog|一条路走到黑，回不去
孤独摇滚！|Bocchi the Rock!|2022|anime|音乐,喜剧,青春|4.5|seen|unit|社恐演出花样每集翻新
齐木楠雄的灾难|The Disastrous Life of Saiki K.|2016|anime|超能力,喜剧,吐槽|4.5|seen|unit|超快语速 + 每集新玩法
奇巧计程车|Odd Taxi|2021|anime|悬疑,群像,动物|4.5|seen|info|所有线索最后收成一条线
大剑|Claymore|2007|anime|黑暗,战斗,悲剧|4.5|seen|prog|身份一路被改写
无敌少侠|Invincible|2021|west|超级英雄,暴力,成人|4.5|seen|surv|超英外壳下的血腥现实
进击的巨人|Attack on Titan|2013|anime|黑暗,战争,反转|4.5|seen|prog|墙壁→内斗→世界，尺度一路放大
噬谎者（漫画）|Usogui|2006|manga|赌博,规则,智斗|4.5|seen|surv|
全职猎人|Hunter × Hunter|2011|anime|冒险,能力,成长|4.5|seen|prog|公认节奏最强长篇
白箱|SHIROBAKO|2014|anime|职场,群像|4.5|seen|prog|
未闻花名|Anohana|2011|anime|青春,催泪|4.5|seen|prog|
中二病也要谈恋爱！|Love, Chunibyo & Other Delusions|2012|anime|恋爱,喜剧|4.5|seen|unit|
笨蛋、测验、召唤兽|Baka and Test|2010|anime|喜剧,校园,单元|4.5|seen|unit|
别对映像研出手！|Keep Your Hands Off Eizouken!|2020|anime|创作,青春,汤浅|4.5|seen|crazy|
红辣椒|Paprika|2006|afilm|今敏,梦境,心理|4.5|seen|crazy|
天元突破 剧场版|Gurren Lagann Movies|2008|afilm|机甲,热血|4.5|seen|crazy|
你想活出怎样的人生|The Boy and the Heron|2023|afilm|吉卜力,象征|4.5|seen|other|
寄生兽（漫画）|Parasyte|1988|manga|科幻,哲学|4.5|seen|surv|
JOJO 第三部 星尘斗士|JoJo Part 3: Stardust Crusaders|1989|manga|替身,旅程|4.5|seen|prog|
17-21（藤本树短篇集）|Tatsuki Fujimoto Short Stories|2021|manga|藤本树,短篇|4.5|seen|crazy|
我的三体|My Three-Body|2014|anime|国漫,科幻|4.5|seen|other|
黑镜|Black Mirror|2011|drama|科幻,单元,反乌托邦|4.5|seen|unit|
三体（腾讯版）|Three-Body|2023|drama|科幻,改编|4.5|seen|other|
教父|The Godfather|1972|film|黑帮,家族|4.5|seen|prog|
蝙蝠侠：黑暗骑士|The Dark Knight|2008|film|超级英雄,犯罪|4.5|seen|info|
楚门的世界|The Truman Show|1998|film|元,自由|4.5|seen|info|
无间道|Infernal Affairs|2002|film|卧底,警匪|4.5|seen|info|
活着|To Live|1994|film|时代,命运|4.5|seen|prog|
大话西游|A Chinese Odyssey|1995|film|喜剧,爱情|4.5|seen|crazy|
功夫|Kung Fu Hustle|2004|film|喜剧,动作|4.5|seen|crazy|

# ========== 4 分（42 部）==========
拾荒者统治|Scavengers Reign|2023|west|科幻,生存,异星|4|seen|surv|异星生态每一帧都是新信息
迷宫饭|Delicious in Dungeon|2024|anime|奇幻,美食,冒险|4|seen|other|把 dungeon 做成食谱，设定随剧情长
坂本日常|SAKAMOTO DAYS|2025|anime|动作,喜剧,杀手|4|seen|other|动作分镜强，节奏干净
寄生兽 生命的准则|Parasyte|2014|anime|科幻,生存,哲学|4|seen|surv|宿主与寄生体的规则清晰
约定的梦幻岛 第一季|The Promised Neverland S1|2019|anime|悬疑,逃杀,智斗|4|seen|info|信息差做到极致（第二季别碰）
OVERLORD 骨王|Overlord|2015|anime|异世界,反派,战略|4|seen|info|全员误读 + 冷酷不扣分
蓝色监狱|Blue Lock|2022|anime|足球,竞争,癫|4|seen|crazy|全员疯子，作画爆发
天元突破 红莲螺岩|Tengen Toppa Gurren Lagann|2007|anime|机甲,热血,宇宙|4|seen|crazy|一路加码到银河级
炎拳|Fire Punch|2016|manga|黑暗,荒诞,悲剧|4|seen|crazy|藤本树，情绪强烈但结构散
葬送的芙莉莲|Frieren|2023|anime|奇幻,旅行,时间|4|seen|other|慢，但每段都给新东西
异兽魔都|Dorohedoro|2020|anime|黑暗,荒诞,暴力|4|seen|crazy|世界观脏得很有魅力
灵能百分百|Mob Psycho 100|2016|anime|超能力,成长,作画|4|seen|crazy|作画失控，但主角成长线偏重复
FLCL 特别的她|FLCL|2000|anime|青春,超现实,摇滚|4|seen|other|纯意识流，要自己拼
怪物|Monster|2004|anime|悬疑,心理,犯罪|4|seen|info|极慢，但每集给新线索
夏日重现|Summer Time Rendering|2022|anime|轮回,悬疑,智斗|4|seen|loop|死后重来，每轮带新信息
狂赌之渊|Kakegurui|2017|anime|赌博,癫,心理|4|seen|info|每局赌法都是新系统
天国大魔境|Tengoku Daimakyo|2023|anime|悬疑,科幻,双线|4|seen|other|要自己拼图，封顶 4
弹丸论破 动画|Danganronpa|2013|anime|学级裁判,推理|4|seen|surv|规则极密
刃牙道|Baki-Dou|2018|manga|格斗,荒诞|4|seen|surv|
吹响吧！上低音号|Sound! Euphonium|2015|anime|音乐,青春,作画|4|seen|prog|
冰菓|Hyouka|2012|anime|推理,日常,校园|4|seen|info|
赌博破戒录|Kaiji: Hakairoku|2011|anime|赌博,绝望|4|seen|loop|福本伸行，循环
新世纪福音战士|Neon Genesis Evangelion|1995|anime|机甲,心理,意识流|4|seen|crazy|当下不想解码
春宵苦短，少女前进吧！|Night Is Short, Walk On Girl|2017|afilm|汤浅,青春,荒诞|4|seen|crazy|
东京教父|Tokyo Godfathers|2003|afilm|今敏,温情|4|seen|other|
蓦然回首|Look Back|2024|afilm|藤本树,创作,短篇|4|seen|crazy|
龙猫|My Neighbor Totoro|1988|afilm|吉卜力,治愈|4|seen|other|
哈尔的移动城堡|Howl's Moving Castle|2004|afilm|吉卜力,奇幻|4|seen|other|
你的名字。|Your Name|2016|afilm|新海诚,恋爱,时间|4|seen|other|
JOJO 第六部 石之海|JoJo Part 6: Stone Ocean|2000|manga|替身,监狱|4|seen|crazy|
鬼灭之刃（漫画）|Demon Slayer|2016|manga|战斗,完成度|4|seen|prog|
罗小黑战记|The Legend of Hei|2011|anime|国漫,奇幻,治愈|4|seen|other|
雾山五行|Fog Hill of Five Elements|2020|anime|国漫,作画,战斗|4|seen|crazy|作画极限
灵笼|Incarnation|2019|anime|国漫,科幻,末世|4|seen|surv|
凡人修仙传|A Record of a Mortal's Journey|2020|anime|国漫,修仙|4|seen|prog|
魁拔|Kuiba|2011|afilm|国漫,奇幻|4|seen|other|
恶搞之家|Family Guy|1999|west|荒诞,成人|4|seen|loop|
教父2|The Godfather Part II|1974|film|黑帮,前传|4|seen|prog|
七宗罪|Se7en|1995|film|犯罪,悬疑|4|seen|info|
禁闭岛|Shutter Island|2010|film|心理,反转|4|seen|info|
黑客帝国|The Matrix|1999|film|科幻,觉醒|4|seen|info|
疾速追杀|John Wick|2014|film|动作,复仇|4|seen|surv|

# ========== 3.5 分（20 部）==========
物理魔法使马修|MASHLE|2023|anime|奇幻,喜剧,战斗|3.5|seen|loop|同一个反差反复用
胆大党|Dandadan|2024|anime|超自然,喜剧,战斗|3.5|seen|crazy|制作很强，但循环感明显
香格里拉·开拓异境|Shangri-La Frontier|2023|anime|VR,游戏,战斗|3.5|seen|loop|打怪升级流水线
监狱学园|Prison School|2015|anime|喜剧,荒诞,校园|3.5|seen|unit|癫，但套路重复
刺客伍六七|Scissor Seven|2018|anime|国漫,喜剧,动作|3.5|seen|unit|单元质量参差
魔法禁书目录|A Certain Magical Index|2008|anime|超能力,魔法,群像|3.5|seen|loop|主角套路化（同 IP 的超炮更好）
赌博默示录|Kaiji|2007|anime|赌博,心理,绝望|3.5|seen|loop|开司被骗→还债→再被骗，循环
恶魔人 Crybaby|Devilman Crybaby|2018|anime|黑暗,暴力,悲剧|3.5|seen|crazy|情绪循环，不动明反复崩溃
吊带袜天使|Panty & Stocking|2010|anime|荒诞,成人,变身|3.5|seen|loop|同一套 gag 换场景
86 -不存在的战区-|86 Eighty-Six|2021|anime|战争,机甲,悲剧|3.5|seen|other|氛围强，推进偏慢
未来日记|Future Diary|2011|anime|生存,病娇,悬疑|3.5|seen|surv|
寒蝉鸣泣之时|Higurashi|2006|anime|循环,恐怖,悬疑|3.5|seen|surv|
学园孤岛|School-Live!|2015|anime|反差,生存|3.5|seen|surv|
无头骑士异闻录|Durarara!!|2010|anime|群像,都市,悬疑|3.5|seen|info|
吊带袜天使 新作|Panty & Stocking with Garterbelt New|2025|anime|荒诞,成人|3.5|seen|loop|
言叶之庭|The Garden of Words|2013|afilm|新海诚,雨|3.5|seen|other|
电锯人 第二部|Chainsaw Man Part 2|2022|manga|黑暗,荒诞|3.5|seen|surv|
JOJO的奇妙冒险 第一部|JoJo Part 1: Phantom Blood|1987|manga|超能力,冒险|3.5|seen|crazy|
中国奇谭|Yao-Chinese Folktales|2023|anime|国漫,短片集|3.5|seen|unit|
大理寺日志|White Cat Legend|2020|anime|国漫,古风,悬疑|3.5|seen|info|

# ========== 3 分（3 部）==========
间谍过家家|SPY×FAMILY|2022|anime|喜剧,家庭,谍战|3|seen|unit|每集回到原点
在下坂本，有何贵干？|Haven't You Heard? I'm Sakamoto|2016|anime|喜剧,校园,装酷|3|seen|loop|同一个装酷 gag
Fate 系列（含 Zero）|Fate Series|2006|anime|奇幻,圣杯战争,群像|3|seen|loop|说明书式设定，要背规则

# ========== 2.5 分（1 部）==========
见面5秒开始战斗|Battle in 5 Seconds|2021|anime|能力,对战|2.5|seen|surv|

# ========== 0 分（1 部）==========
我的英雄学院|My Hero Academia|2016|anime|热血,校园,英雄|0|seen|other|立场问题，永久出局

# ========== 正在看（1 部）==========
拳愿阿修罗|Kengan Ashura|2019|anime|格斗,擂台,企业||watching|surv|2026-11-25 开看，擂台规则 + 极限生存
`;

/* ---------------- 解析 ---------------- */
const CATS = {
  anime:  { name: "动画剧集", icon: "📺" },
  afilm:  { name: "动画电影", icon: "🎬" },
  manga:  { name: "漫画",     icon: "📖" },
  drama:  { name: "真人剧",   icon: "🎭" },
  film:   { name: "真人电影", icon: "🎥" },
  west:   { name: "欧美动画", icon: "🌍" },
};

const FAMS = {
  surv:  { name: "极限生存",   cls: "f-surv" },
  prog:  { name: "进度条",     cls: "f-prog" },
  info:  { name: "信息差",     cls: "f-info" },
  crazy: { name: "癫·作者",    cls: "f-crazy" },
  unit:  { name: "单元喜剧",   cls: "f-unit" },
  loop:  { name: "循环·gag",   cls: "f-loop" },
  other: { name: "其他",       cls: "" },
};

const STS = {
  seen:     { name: "看过",   cls: "st-watching" },
  watching: { name: "在看",   cls: "st-watching" },
  want:     { name: "想看",   cls: "st-want" },
  none:     { name: "未看",   cls: "" },
};

const DB = RAW.split("\n")
  .map(l => l.trim())
  .filter(l => l && !l.startsWith("#"))
  .map((line, i) => {
    const p = line.split("|");
    const [t, o, y, cat, g, s, st, fam, note] = p;
    return {
      id: "m" + String(i).padStart(3, "0"),
      t: t || "",
      o: o || "",
      y: y || "",
      cat: cat || "anime",
      g: (g || "").split(",").filter(Boolean),
      s: s === "" || s === undefined ? null : Number(s),
      st: st || "none",
      fam: fam || "other",
      note: note || "",
    };
  });

/* 生成封面渐变（按标题哈希，稳定配色） */
const GRADS = [
  ["#3b1d5e", "#111028"], ["#0f3b52", "#0a1622"], ["#4a1530", "#170a12"],
  ["#1d3a24", "#0a140e"], ["#4a3410", "#1a1206"], ["#241a4a", "#0f0b1e"],
  ["#0d3a3a", "#071717"], ["#45202a", "#150a0e"], ["#2a2a4a", "#101018"],
  ["#3a2a10", "#141006"], ["#10304a", "#08121c"], ["#42164a", "#150818"],
];

function gradFor(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  const g = GRADS[h % GRADS.length];
  return `linear-gradient(155deg, ${g[0]}, ${g[1]})`;
}

function scoreCls(s) {
  if (s === null || s === undefined) return "bp";
  if (s <= 0) return "b0";          /* 0 分 = 立场否决，单独一档 */
  if (s >= 5) return "b5";
  if (s >= 4.5) return "b45";
  if (s >= 4) return "b4";
  if (s >= 3.5) return "b35";
  if (s >= 3) return "b3";
  if (s >= 2.5) return "b25";
  if (s >= 2) return "b2";
  if (s >= 1.5) return "b15";
  if (s >= 1) return "b1";
  return "b05";
}
