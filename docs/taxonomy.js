/* ============================================================
   看番图书馆 · 客观属性维度表 (taxonomy)
   ------------------------------------------------------------
   这是**可核对的事实**，不是口味猜测。每条 12 段（标题 + 11 个属性）：

     标题|制作公司|导演|原作来源|篇幅|世界设定|叙事结构|冲突类型|暴力尺度|情绪基调|视觉风格|口碑档
                (12 段，见下)

   src 原作来源 : orig 原创 / manga 漫改 / novel 小说改 / ln 轻小说改
                  game 游戏改 / web 网络 / real 纪实·非虚构 / -
   len 篇幅     : film 剧场版 / short 短片(<=30min) / 1c 单季(<=13) /
                  2c 两季(14-26) / 3c 中长(27-52) / long 长篇(53+) / -
   set 世界设定 : school 校园 / work 职场 / daily 日常现实 / town 街区群像 /
                  hist 历史 / future 近未来 / space 宇宙 / cyber 赛博 /
                  fantasy 架空奇幻 / isekai 异世界 / postapoc 末世 /
                  road 旅途 / sea 海上 / sport 竞技场 / -
   str 叙事结构 : linear 线性连续 / episodic 单元 / loop 循环重置 /
                  multi 多线群像 / dual 双线 / frame 回忆框 / cross 交叉剪辑 / -
   cf  冲突类型 : deathgame 死亡游戏 / chase 追逃 / court 法庭辩论 /
                  duel 一对一决斗 / battle 群战 / sport 竞技 / investig 调查推理 /
                  romcom 恋爱喜剧 / survive 生存资源 / power 权力斗争 /
                  family 家庭 / horror 恐怖 / -
   vio 暴力尺度 : gore 血浆 / harm 伤害 / mild 轻微 / none 无 / -
   tn  情绪基调 : cold 冷酷 / absurd 荒诞 / warm 温情 / dark 致郁 /
                  hot 热血 / oppress 压抑 / playful 戏谑 / tear 催泪 / -
   vz  视觉风格 : bold 高饱和 / dark 暗色 / real 写实 / cel 赛璐璐 /
                  3d 三维 / hand 手绘实验 / exp 实验 / -
   ac  口碑档   : classic 殿堂 / award 获奖 / cult 邪典 / hit 大热 / niche 小众 / -
   ============================================================ */

const TAXO = String.raw`
斩服少女|TRIGGER|今石洋之|orig|1c|school|linear|battle|gore|hot|bold|cult
JOJO的奇妙冒险 不灭钻石|david|津田尚克|manga|3c|town|episodic|battle|gore|playful|bold|cult
JOJO的奇妙冒险 飙马野郎|-|荒木飞吕彦|manga|long|road|linear|sport|gore|hot|bold|classic
碧蓝之海|ZERO-G|高松信司|manga|1c|school|episodic|romcom|mild|playful|bold|cult
刃牙|TMS|平野俊贵|manga|2c|sport|linear|duel|gore|hot|bold|cult
想要成为影之实力者|Nexus|中西和也|ln|2c|isekai|linear|power|mild|playful|cel|hit
异世界舅舅|AtelierPontdarc|河合滋树|manga|1c|isekai|episodic|romcom|mild|playful|cel|hit
瑞克和莫蒂|AdultSwim|Harmon|orig|long|space|episodic|survive|gore|absurd|bold|cult
辉夜大小姐想让我告白|A-1|畠山守|manga|3c|school|episodic|romcom|none|playful|bold|hit
一人之下|绘界文化|-|web|3c|town|linear|battle|harm|hot|cel|hit
暗杀教室|Lerche|岸诚二|manga|2c|school|linear|chase|harm|playful|cel|hit
一拳超人 第一季|Madhouse|夏目真悟|manga|1c|town|episodic|battle|gore|absurd|bold|cult
电锯人（漫画）|-|藤本树|manga|long|town|linear|battle|gore|dark|bold|cult
漂流少年|Madhouse|夏目真悟|orig|1c|isekai|multi|survive|mild|absurd|exp|award
杀戮都市|GONZO? |奥浩哉|manga|long|town|linear|deathgame|gore|dark|bold|cult
弥留之国的爱丽丝|-|麻生羽吕|manga|long|town|linear|deathgame|gore|dark|bold|cult
亚人|Polygon|濑下宽之|manga|2c|town|linear|chase|gore|cold|3d|cult
拾荒者统治|Titmouse|Buckelew|orig|1c|postapoc|linear|survive|harm|absurd|bold|award
无职转生|StudioBind|冈本学|ln|3c|isekai|linear|power|mild|warm|cel|hit
赛博朋克 边缘行者|TRIGGER|今石洋之|game|1c|cyber|linear|survive|gore|dark|bold|hit
冰海战记|Wit|薮田修平|manga|2c|hist|linear|battle|gore|cold|real|award
死亡笔记|Madhouse|荒木哲郎|manga|3c|modern|linear|investig|harm|cold|dark|cult
孤独摇滚！|CloverWorks|斋藤圭一郎|manga|1c|school|episodic|romcom|none|warm|bold|hit
齐木楠雄的灾难|J.C.Staff|樱井弘明|manga|2c|school|episodic|romcom|none|absurd|bold|hit
迷宫饭|TRIGGER|宫岛善博|manga|2c|fantasy|linear|survive|mild|playful|bold|hit
坂本日常|TMS|渡边正树|manga|2c|town|episodic|battle|harm|absurd|bold|hit
奇巧计程车|P.I.C.S|木下麦|orig|1c|town|multi|investig|harm|dark|real|award
大剑|Madhouse|田中洋之|manga|2c|fantasy|linear|battle|gore|dark|real|cult
寄生兽 生命的准则|Madhouse|清水健一|manga|2c|modern|linear|battle|gore|cold|real|cult
无敌少侠|Amazon|RobertKirkman|manga|2c|modern|linear|battle|gore|hot|bold|hit
约定的梦幻岛 第一季|CloverWorks|神户守|manga|1c|fantasy|linear|chase|harm|oppress|dark|hit
OVERLORD 骨王|Madhouse|伊藤尚往|ln|3c|isekai|linear|power|gore|cold|dark|hit
进击的巨人|Wit|荒木哲郎|manga|3c|postapoc|linear|battle|gore|oppress|real|classic
蓝色监狱|8bit|渡边彻明|manga|2c|sport|linear|sport|mild|hot|bold|hit
天元突破 红莲螺岩|Gainax|今石洋之|orig|2c|space|linear|battle|harm|hot|bold|cult
炎拳|-|藤本树|manga|2c|postapoc|linear|survive|gore|dark|bold|cult
葬送的芙莉莲|Madhouse|斋藤圭一郎|manga|3c|fantasy|episodic|battle|mild|warm|cel|hit
异兽魔都|MAPPA|林祐一郎|manga|1c|fantasy|linear|battle|gore|absurd|3d|cult
灵能百分百|Bones|立川让|manga|3c|town|linear|battle|harm|warm|bold|hit
FLCL 特别的她|Gainax|鹤卷和哉|orig|1c|town|exp|battle|mild|absurd|exp|cult
怪物|Madhouse|小岛正幸|manga|long|modern|linear|investig|harm|oppress|real|classic
夏日重现|OLM|渡边步|manga|2c|town|loop|survive|gore|dark|cel|hit
狂赌之渊|MAPPA|林祐一郎|manga|1c|school|episodic|duel|mild|cold|bold|hit
天国大魔境|ProductionIG|森大贵|manga|1c|postapoc|dual|survive|gore|dark|real|award
物理魔法使马修|A-1|田中智也|manga|2c|fantasy|linear|battle|mild|playful|bold|niche
胆大党|ScienceSARU|风雅直人|manga|2c|town|linear|battle|gore|absurd|bold|hit
香格里拉·开拓异境|C2C|洼冈俊之|manga|2c|fantasy|linear|battle|harm|hot|cel|niche
监狱学园|J.C.Staff|水岛努|manga|1c|school|episodic|survive|mild|absurd|bold|cult
刺客伍六七|啊哈娱乐|-|orig|3c|town|episodic|battle|harm|playful|cel|hit
魔法禁书目录|J.C.Staff|锦织博|ln|3c|town|linear|battle|harm|cold|cel|hit
赌博默示录|Madhouse|佐藤雄三|manga|2c|modern|loop|duel|harm|oppress|dark|cult
恶魔人 Crybaby|ScienceSARU|汤浅政明|manga|1c|postapoc|linear|battle|gore|dark|exp|cult
吊带袜天使|Gainax|今石洋之|orig|1c|town|episodic|battle|gore|absurd|bold|cult
86 -不存在的战区-|A-1|石井俊匡|ln|2c|future|linear|battle|gore|oppress|real|hit
间谍过家家|Wit|古桥一浩|manga|3c|town|episodic|chase|harm|warm|bold|hit
在下坂本，有何贵干？|StudioDeen|高松信司|manga|1c|school|episodic|romcom|none|absurd|cel|hit
Fate 系列（含 Zero）|ufotable|青木英|game|3c|fantasy|linear|duel|gore|cold|bold|hit
我的英雄学院|Bones|长崎健司|manga|long|school|linear|battle|harm|hot|bold|hit
男子高中生的日常|Sunrise|高松信司|manga|1c|school|episodic|romcom|none|absurd|cel|cult
日常|京都动画|石原立也|manga|1c|school|episodic|romcom|none|absurd|exp|cult
拳愿阿修罗|LARX|岸诚二|manga|2c|sport|linear|duel|gore|hot|3d|hit
见面5秒开始战斗|-|-|manga|1c|town|linear|deathgame|harm|hot|cel|niche
未来日记|-|细田直人|manga|2c|town|linear|deathgame|gore|dark|cel|hit
弹丸论破 动画|Lerche|岸诚二|game|1c|school|linear|deathgame|gore|absurd|bold|hit
范马刃牙|TMS|平野俊贵|manga|1c|sport|linear|duel|gore|hot|bold|cult
刃牙道|-|板垣惠介|manga|long|sport|linear|duel|gore|hot|bold|cult
剑风传奇|OLM|高桥直人|manga|2c|fantasy|linear|battle|gore|dark|real|classic
噬谎者（漫画）|-|迫稔雄|manga|long|town|episodic|duel|gore|cold|dark|cult
寒蝉鸣泣之时|StudioDeen|今千秋|novel|2c|town|loop|horror|gore|oppress|cel|cult
学园孤岛|Lerche|安藤正臣|manga|1c|school|linear|survive|gore|dark|cel|niche
全职猎人|Madhouse|神志那弘志|manga|long|fantasy|linear|battle|harm|hot|bold|classic
反叛的鲁路修|Sunrise|谷口悟朗|orig|3c|future|linear|power|harm|hot|bold|classic
白箱|P.A.Works|水岛努|orig|2c|work|linear|family|none|warm|real|award
来自深渊|KinemaCitrus|小岛正幸|manga|2c|fantasy|linear|survive|gore|dark|bold|hit
少女终末旅行|WhiteFox|尾崎隆晴|manga|1c|postapoc|episodic|survive|mild|warm|real|cult
未闻花名|A-1|长井龙雪|orig|1c|daily|linear|family|none|tear|real|hit
吹响吧！上低音号|京都动画|石原立也|novel|2c|school|linear|sport|none|warm|real|award
冰菓|京都动画|武本康弘|novel|1c|school|episodic|investig|mild|warm|real|award
无头骑士异闻录|Brain'sBase|大森贵弘|ln|3c|town|multi|battle|gore|cold|bold|cult
赌博破戒录|Madhouse|佐藤雄三|manga|2c|modern|loop|duel|harm|oppress|dark|cult
凉宫春日的忧郁|京都动画|石原立也|ln|1c|school|episodic|romcom|none|playful|bold|classic
幸运星|京都动画|山本宽|manga|1c|school|episodic|romcom|none|playful|cel|cult
新世纪福音战士|Gainax|庵野秀明|orig|2c|future|linear|battle|gore|oppress|real|classic
岸边露伴一动不动|david|加藤敏幸|manga|1c|town|episodic|horror|gore|cold|bold|cult
中二病也要谈恋爱！|京都动画|石原立也|ln|2c|school|linear|romcom|none|playful|bold|hit
笨蛋、测验、召唤兽|SilverLink|大沼心|ln|2c|school|episodic|romcom|none|absurd|bold|hit
别对映像研出手！|ScienceSARU|汤浅政明|manga|1c|school|linear|work|none|hot|exp|award
春宵苦短，少女前进吧！|ScienceSARU|汤浅政明|novel|film|daily|linear|romcom|none|playful|exp|award
红辣椒|Madhouse|今敏|novel|film|future|linear|investig|harm|absurd|exp|classic
东京教父|Madhouse|今敏|orig|film|daily|linear|family|mild|warm|real|award
蓦然回首|StudioDurian|押山清高|manga|film|work|linear|family|none|tear|real|award
天元突破 剧场版|Gainax|今石洋之|orig|film|space|linear|battle|harm|hot|bold|hit
吊带袜天使 新作|TRIGGER|今石洋之|orig|1c|town|episodic|battle|gore|absurd|bold|cult
龙猫|吉卜力|宫崎骏|orig|film|daily|linear|family|none|warm|hand|classic
哈尔的移动城堡|吉卜力|宫崎骏|novel|film|fantasy|linear|battle|mild|warm|hand|classic
你想活出怎样的人生|吉卜力|宫崎骏|novel|film|fantasy|linear|family|mild|warm|hand|award
你的名字。|CoMixWave|新海诚|orig|film|daily|linear|romcom|none|tear|real|hit
言叶之庭|CoMixWave|新海诚|orig|short|daily|linear|romcom|none|tear|real|hit
寄生兽（漫画）|-|岩明均|manga|long|modern|linear|battle|gore|cold|real|cult
电锯人 第二部|-|藤本树|manga|long|town|linear|battle|gore|dark|bold|hit
JOJO的奇妙冒险 第一部|-|荒木飞吕彦|manga|1c|hist|linear|battle|gore|cold|bold|cult
JOJO 第三部 星尘斗士|-|荒木飞吕彦|manga|3c|road|linear|battle|gore|hot|bold|classic
JOJO 第六部 石之海|-|荒木飞吕彦|manga|3c|town|linear|battle|gore|cold|bold|cult
鬼灭之刃（漫画）|-|吾峠呼世晴|manga|long|hist|linear|battle|gore|warm|bold|hit
17-21（藤本树短篇集）|-|藤本树|manga|short|daily|episodic|family|gore|absurd|exp|cult
罗小黑战记|寒木春华|MTJJ|orig|long|fantasy|episodic|battle|harm|warm|bold|hit
雾山五行|六道无鱼|-|orig|short|fantasy|linear|battle|gore|hot|hand|cult
中国奇谭|上美影|多个|orig|1c|fantasy|episodic|survive|harm|absurd|hand|award
大理寺日志|好传动画|-|manga|2c|hist|episodic|investig|gore|playful|bold|hit
灵笼|艺画开天|-|orig|1c|postapoc|linear|survive|gore|oppress|3d|hit
凡人修仙传|万维猫|-|novel|long|fantasy|linear|power|gore|hot|3d|hit
魁拔|青青树|-|orig|film|fantasy|linear|battle|harm|hot|cel|cult
我的三体|艺画开天|神游八方|novel|2c|space|linear|power|gore|cold|3d|cult
镖人（漫画）|-|许先哲|manga|long|hist|linear|duel|gore|cold|hand|award
双城之战|Fortiche|Riot|orig|1c|cyber|dual|battle|gore|hot|hand|award
恶搞之家|Fox|SethMacFarlane|orig|long|town|episodic|family|gore|absurd|bold|hit
猫和老鼠|MGM|HannaBarbera|orig|long|daily|episodic|chase|mild|playful|hand|classic
黑镜|-|-|orig|3c|future|episodic|investig|gore|dark|real|hit
绝命毒师|-|-|orig|3c|work|linear|power|gore|dark|real|classic
漫长的季节|-|-|orig|1c|town|dual|investig|gore|dark|real|award
三体（腾讯版）|-|-|novel|1c|future|linear|power|gore|cold|real|hit
教父|-|-|novel|film|town|linear|power|gore|cold|real|classic
教父2|-|-|novel|film|town|dual|power|gore|cold|real|classic
盗梦空间|-|-|orig|film|future|linear|chase|harm|cold|real|hit
星际穿越|-|-|orig|film|space|linear|survive|mild|tear|real|hit
蝙蝠侠：黑暗骑士|-|-|manga|film|town|linear|power|gore|cold|real|classic
七宗罪|-|-|orig|film|town|linear|investig|gore|dark|real|classic
禁闭岛|-|-|novel|film|town|linear|investig|gore|dark|real|award
楚门的世界|-|-|orig|film|daily|linear|investig|none|playful|real|classic
黑客帝国|-|-|orig|film|cyber|linear|battle|gore|cold|real|classic
银翼杀手2049|-|-|orig|film|cyber|linear|investig|gore|cold|real|award
疾速追杀|-|-|orig|film|town|linear|chase|gore|cold|real|hit
无间道|-|-|orig|film|town|dual|investig|gore|cold|real|classic
霸王别姬|-|-|novel|film|hist|frame|family|mild|tear|real|classic
活着|-|-|novel|film|hist|linear|family|gore|oppress|real|classic
大话西游|-|-|orig|film|fantasy|dual|romcom|mild|absurd|real|classic
功夫|-|-|orig|film|town|linear|battle|gore|absurd|real|classic
`;

/* 候选库 328 部（与 library.js 标题一一对应） */
const TAXO_LIB = String.raw`
诚如神之所说|-|-|manga|2c|school|linear|deathgame|gore|dark|bold|cult
达尔文游戏|-|-|manga|1c|town|linear|deathgame|gore|dark|cel|niche
天空侵犯|-|-|manga|1c|town|linear|chase|gore|dark|cel|niche
惊爆游戏|-|-|manga|1c|town|linear|deathgame|gore|dark|cel|niche
国王游戏|-|-|novel|1c|school|linear|deathgame|gore|dark|cel|niche
学园默示录|Madhouse|荒木哲郎|manga|1c|school|linear|survive|gore|hot|bold|cult
火星异种|Liden|滨崎博嗣|manga|2c|space|linear|battle|gore|cold|real|cult
东京喰种（漫画）|-|石田翠|manga|long|town|linear|battle|gore|dark|bold|hit
拳愿阿修罗 续|LARX|岸诚二|manga|1c|sport|linear|duel|gore|hot|3d|hit
无限之住人|-|沙村广明|manga|long|hist|linear|duel|gore|cold|real|cult
尸鬼|童梦|网野哲郎|novel|2c|town|linear|horror|gore|oppress|real|cult
斩·赤红之瞳！|WhiteFox|小林智树|manga|2c|fantasy|linear|battle|gore|dark|bold|hit
极黑的布伦希尔德|Arms|今泉贤一|manga|1c|town|linear|battle|gore|dark|cel|niche
妖精的旋律|Arms|神户守|manga|1c|town|linear|battle|gore|dark|cel|cult
黑之契约者|Bones|冈村天斋|orig|2c|town|episodic|battle|harm|cold|real|cult
甲铁城的卡巴内瑞|Wit|荒木哲郎|orig|1c|postapoc|linear|survive|gore|hot|bold|hit
死囚乐园|Manglobe|初见浩一|manga|1c|town|linear|deathgame|gore|dark|cel|niche
地狱乐|MAPPA|牧田佳织|manga|1c|fantasy|linear|battle|gore|dark|bold|hit
虐杀器官|Manglobe|村濑修功|novel|film|future|linear|battle|gore|cold|real|award
巨虫列岛|-|-|manga|film|postapoc|linear|survive|gore|dark|cel|niche
大逃杀|-|深作欣二|-|film|town|linear|deathgame|gore|oppress|real|cult
钢之炼金术师 FA|Bones|入江泰浩|manga|long|fantasy|linear|battle|harm|hot|cel|classic
王者天下|Pierrot|神谷纯|manga|long|hist|linear|battle|gore|hot|bold|hit
排球少年!!|ProductionIG|满仲劝|manga|3c|sport|linear|sport|none|hot|bold|hit
灌篮高手|东映|西泽信孝|manga|3c|sport|linear|sport|mild|hot|cel|classic
强风吹拂|ProductionIG|野村和也|novel|1c|sport|linear|sport|none|warm|real|award
三月的狮子|Shaft|新房昭之|manga|3c|daily|linear|family|mild|warm|real|award
花牌情缘|Madhouse|浅香守生|manga|3c|sport|linear|sport|none|hot|cel|hit
编舟记|Zexcs|黑柳利充|novel|1c|work|linear|family|none|warm|real|award
比宇宙更远的地方|Madhouse|石塚敦子|orig|1c|road|linear|family|none|warm|real|award
宝石之国|Orange|京极尚彦|manga|1c|fantasy|linear|battle|harm|dark|3d|hit
紫罗兰永恒花园|京都动画|石立太一|ln|1c|daily|episodic|family|mild|tear|real|hit
虫师|Artland|长滨博史|manga|2c|hist|episodic|horror|mild|warm|real|classic
夏目友人帐|Brain'sBase|大森贵弘|manga|long|daily|episodic|horror|mild|warm|real|hit
四月是你的谎言|A-1|石黑恭平|manga|2c|school|linear|romcom|none|tear|real|hit
火影忍者|Pierrot|伊达勇登|manga|long|fantasy|linear|battle|harm|hot|cel|classic
海贼王|东映|宇田钢之介|manga|long|sea|linear|battle|mild|hot|bold|classic
死神|Pierrot|阿部记之|manga|long|fantasy|linear|battle|gore|hot|bold|hit
银魂（正篇）|Sunrise|高松信司|manga|long|town|episodic|battle|mild|absurd|cel|cult
七大罪|A-1|冈村天斋|manga|3c|fantasy|linear|battle|harm|hot|cel|hit
食戟之灵|J.C.Staff|米谷良知|manga|3c|school|linear|sport|mild|hot|bold|hit
交响诗篇|Bones|京田知己|orig|2c|future|linear|battle|harm|hot|bold|cult
星空清理者|Sunrise|谷口悟朗|manga|2c|space|episodic|work|mild|warm|real|award
宇宙兄弟|A-1|渡边步|manga|long|space|linear|work|none|warm|real|award
平家物语|ScienceSARU|山田尚子|novel|1c|hist|linear|power|harm|tear|exp|award
药屋少女的呢喃|东宝|长沼范裕|ln|2c|hist|episodic|investig|mild|warm|bold|hit
高达 铁血的奥尔芬斯|Sunrise|长井龙雪|orig|2c|space|linear|battle|gore|dark|real|hit
机动战士Z高达|Sunrise|富野由悠季|orig|3c|space|linear|battle|gore|dark|real|classic
闪光的哈萨维|Sunrise|村濑修功|novel|film|space|linear|battle|gore|cold|real|award
超智游戏|Madhouse|佐藤雄三|manga|2c|sport|linear|duel|mild|cold|cel|cult
欺诈游戏|フジテレビ|-|manga|1c|town|linear|deathgame|harm|cold|real|hit
心理测量者 第一季|ProductionIG|本广克行|orig|1c|cyber|linear|investig|gore|cold|real|award
攻壳机动队 SAC|ProductionIG|神山健治|manga|3c|cyber|episodic|investig|gore|cold|real|classic
全部成为F|A-1|神户守|novel|1c|modern|linear|investig|harm|cold|real|niche
只有我不在的街道|A-1|伊藤智彦|manga|1c|town|loop|investig|harm|oppress|real|award
重启咲良田|david|川面真也|novel|2c|town|linear|investig|harm|cold|real|cult
20世纪少年（漫画）|-|浦泽直树|manga|long|town|multi|investig|gore|dark|real|classic
乱步奇谭|Lerche|岸诚二|orig|1c|town|episodic|investig|gore|dark|bold|niche
神的记事本|J.C.Staff|樱美胜志|ln|1c|town|episodic|investig|gore|cold|real|niche
GOSICK|Bones|难波日登志|ln|2c|hist|linear|investig|harm|warm|real|hit
天才麻将少女|Gonzo|小野学|manga|2c|school|linear|sport|none|hot|bold|hit
境界触发者|东映|本乡满|manga|long|future|linear|battle|harm|hot|cel|hit
古畑任三郎|-|-|-|2c|work|episodic|investig|harm|cold|real|classic
相棒|-|-|-|long|work|episodic|investig|harm|cold|real|hit
神探夏洛克（前两季）|-|-|novel|1c|modern|episodic|investig|harm|cold|real|hit
半泽直树|-|-|novel|1c|work|linear|power|mild|hot|real|hit
Legal High|-|-|orig|1c|work|episodic|court|mild|playful|real|award
白色巨塔|-|-|novel|2c|work|linear|power|mild|oppress|real|classic
诈欺猎人|-|-|manga|1c|work|episodic|duel|mild|cold|real|hit
斗牌传说|Madhouse|佐藤雄三|manga|2c|modern|loop|duel|harm|oppress|dark|cult
Hellsing Ultimate|Madhouse|浦智史|manga|1c|hist|linear|battle|gore|cold|dark|cult
漂流武士|Hoods|铃木健一|manga|1c|hist|linear|battle|gore|cold|dark|cult
忍杀|Trigger|-|orig|1c|town|episodic|battle|gore|absurd|hand|cult
阿松|Pierrot|藤田阳一|manga|2c|daily|episodic|romcom|mild|absurd|bold|cult
游戏三人娘|Lerche|岸诚二|manga|1c|school|episodic|romcom|none|absurd|bold|cult
阿滋漫画大王|J.C.Staff|锦织博|manga|2c|school|episodic|romcom|none|playful|cel|cult
星际牛仔|Sunrise|渡边信一郎|orig|1c|space|episodic|chase|gore|cold|real|classic
混沌武士|Manglobe|渡边信一郎|orig|1c|hist|episodic|duel|gore|cold|bold|cult
玲音|TriangleStaff|中村隆太郎|orig|1c|cyber|linear|investig|mild|oppress|exp|cult
机动战舰抚子号|Xebec|佐藤龙雄|orig|2c|space|linear|battle|harm|playful|cel|cult
死亡代理人|Manglobe|村濑修功|orig|1c|postapoc|episodic|investig|gore|cold|real|cult
兽娘动物园|Yaoyorozu|达纪|orig|1c|road|episodic|survive|mild|warm|3d|hit
Level E|Pierrot|加藤敏幸|manga|1c|space|episodic|battle|harm|absurd|cel|cult
幽游白书|Pierrot|阿部记之|manga|long|fantasy|linear|battle|harm|hot|cel|classic
恶魔城|Frederator|WarrenEllis|game|2c|hist|linear|battle|gore|cold|dark|hit
万神殿|AMC|CraigSilverstein|novel|1c|cyber|linear|power|gore|cold|real|award
爱、死亡与机器人|Blur|Fincher|orig|2c|space|episodic|battle|gore|absurd|exp|hit
马男波杰克|Tornante|RaphaelBob|orig|long|work|episodic|family|mild|dark|hand|award
探险活宝|CartoonNetwork|PendletonWard|orig|long|fantasy|episodic|survive|mild|playful|bold|cult
花园墙外|CartoonNetwork|PatrickMcHale|orig|short|fantasy|linear|survive|mild|dark|hand|cult
重力瀑布|Disney|AlexHirsch|orig|2c|town|linear|investig|mild|playful|bold|hit
蝙蝠侠动画系列|Warner|BruceTimm|manga|3c|town|episodic|chase|harm|cold|hand|classic
一起一起这里那里|AIC|追崎史敏|manga|1c|school|episodic|romcom|none|warm|cel|niche
请问您今天要来点兔子吗？|WhiteFox|桥本裕之|manga|3c|daily|episodic|romcom|none|warm|bold|hit
摇曳露营△|C-Station|京极义昭|manga|3c|daily|episodic|romcom|none|warm|real|hit
悠哉日常大王|SilverLink|川面真也|manga|3c|daily|episodic|romcom|none|warm|real|cult
飞翔的魔女|J.C.Staff|樱美胜志|manga|1c|daily|episodic|romcom|none|warm|real|niche
干物妹！小埋|动画工房|太田雅彦|manga|2c|daily|episodic|romcom|none|playful|bold|hit
轻音少女|京都动画|山田尚子|manga|2c|school|episodic|romcom|none|warm|real|classic
玉子市场|京都动画|山田尚子|orig|1c|daily|episodic|romcom|none|warm|real|hit
我的青春恋爱物语果然有问题|Brain'sBase|吉村爱|ln|2c|school|linear|romcom|none|cold|real|hit
学生会的一己之见|StudioDeen|佐藤卓哉|ln|1c|school|episodic|romcom|none|playful|cel|cult
摇曳百合|动画工房|太田雅彦|manga|3c|school|episodic|romcom|none|playful|bold|hit
四叠半神话大系|Madhouse|汤浅政明|novel|1c|school|loop|romcom|mild|absurd|exp|award
乒乓|Tatsunoko|汤浅政明|manga|1c|sport|linear|sport|mild|hot|exp|award
海马|Madhouse|汤浅政明|orig|1c|space|episodic|survive|gore|dark|exp|cult
兽爪|Madhouse|汤浅政明|orig|1c|horror|linear|chase|gore|dark|exp|cult
心灵游戏|Studio4℃|汤浅政明|manga|film|daily|exp|family|mild|absurd|exp|cult
未麻的部屋|Madhouse|今敏|orig|film|work|linear|horror|gore|oppress|real|classic
千年女优|Madhouse|今敏|orig|film|hist|frame|romcom|mild|tear|real|classic
阿基拉|TokyoMovie|大友克洋|manga|film|postapoc|linear|battle|gore|cold|real|classic
蒸汽男孩|Sunrise|大友克洋|orig|film|hist|linear|chase|harm|hot|real|award
天使之卵|StudioDeen|押井守|orig|film|postapoc|exp|survive|mild|oppress|exp|cult
攻壳机动队 1995|ProductionIG|押井守|manga|film|cyber|linear|investig|gore|cold|real|classic
BLAME!|Polygon|濑下宽之|manga|film|postapoc|linear|survive|gore|cold|3d|niche
希德尼娅的骑士|Polygon|静野孔文|manga|2c|space|linear|battle|gore|cold|3d|hit
恶童|Studio4℃|MichaelArias|manga|film|town|linear|battle|gore|cold|hand|cult
再见绘梨（漫画）|-|藤本树|manga|short|daily|frame|family|mild|dark|real|cult
普罗米亚|TRIGGER|今石洋之|orig|film|future|linear|battle|harm|hot|bold|hit
REDLINE|Madhouse|小池健|orig|film|space|linear|sport|gore|hot|hand|cult
斩服少女 OVA|TRIGGER|今石洋之|orig|short|school|episodic|battle|gore|hot|bold|cult
千与千寻|吉卜力|宫崎骏|orig|film|fantasy|linear|survive|mild|warm|hand|classic
幽灵公主|吉卜力|宫崎骏|orig|film|fantasy|linear|battle|gore|warm|hand|classic
风之谷|吉卜力|宫崎骏|manga|film|postapoc|linear|battle|gore|warm|hand|classic
天空之城|吉卜力|宫崎骏|orig|film|fantasy|linear|chase|harm|warm|hand|classic
魔女宅急便|吉卜力|宫崎骏|novel|film|fantasy|linear|family|none|warm|hand|classic
红猪|吉卜力|宫崎骏|manga|film|hist|episodic|battle|harm|warm|hand|classic
悬崖上的金鱼姬|吉卜力|宫崎骏|orig|film|fantasy|linear|family|none|warm|hand|hit
起风了|吉卜力|宫崎骏|real|film|hist|linear|family|mild|tear|hand|award
天气之子|CoMixWave|新海诚|orig|film|daily|linear|romcom|mild|tear|real|hit
铃芽之旅|CoMixWave|新海诚|orig|film|daily|linear|chase|mild|tear|real|hit
秒速5厘米|CoMixWave|新海诚|orig|film|daily|frame|romcom|none|tear|real|cult
声之形|京都动画|山田尚子|manga|film|school|linear|family|mild|tear|real|hit
夏日大作战|Madhouse|细田守|orig|film|future|linear|family|mild|warm|bold|award
狼的孩子雨和雪|StudioChizu|细田守|orig|film|daily|linear|family|none|tear|real|award
怪物之子|StudioChizu|细田守|orig|film|fantasy|linear|family|harm|warm|real|hit
穿越时空的少女|Madhouse|细田守|novel|film|daily|loop|romcom|none|warm|real|award
未来的未来|StudioChizu|细田守|orig|film|daily|episodic|family|none|warm|real|award
攻壳机动队2 无罪|ProductionIG|押井守|manga|film|cyber|linear|investig|gore|cold|real|classic
机动警察 剧场版2|ProductionIG|押井守|orig|film|future|linear|investig|harm|cold|real|award
老人Z|A.P.P.P|北久保弘之|orig|film|future|linear|survive|harm|absurd|cel|cult
MEMORIES|Madhouse|大友克洋|manga|film|future|episodic|survive|gore|absurd|exp|cult
大都会|Madhouse|林太郎|manga|film|future|linear|battle|gore|dark|real|award
夏日幽灵|Shaft|loundraw|orig|short|daily|linear|family|none|tear|real|niche
企鹅公路|StudioColorido|石田祐康|novel|film|daily|linear|investig|mild|warm|bold|award
海兽之子|Studio4℃|渡边步|manga|film|sea|linear|family|mild|warm|exp|award
鹿王|ProductionIG|安藤雅司|novel|film|fantasy|linear|battle|gore|warm|real|award
海贼王（漫画）|-|尾田荣一郎|manga|long|sea|linear|battle|mild|hot|bold|classic
进击的巨人（漫画）|-|谏山创|manga|long|postapoc|linear|battle|gore|oppress|real|classic
钢之炼金术师（漫画）|-|荒川弘|manga|long|fantasy|linear|battle|harm|hot|real|classic
灌篮高手（漫画）|-|井上雄彦|manga|long|sport|linear|sport|mild|hot|real|classic
浪客行|-|井上雄彦|manga|long|hist|linear|duel|gore|cold|real|classic
20世纪少年|-|浦泽直树|manga|long|town|multi|investig|gore|dark|real|classic
怪物（漫画）|-|浦泽直树|manga|long|modern|linear|investig|harm|oppress|real|classic
剑风传奇（漫画）|-|三浦建太郎|manga|long|fantasy|linear|battle|gore|dark|real|classic
炎拳（漫画）|-|藤本树|manga|2c|postapoc|linear|survive|gore|dark|bold|cult
阿拉蕾|-|鸟山明|manga|long|town|episodic|battle|mild|absurd|bold|classic
JOJO 第二部 战斗潮流|-|荒木飞吕彦|manga|1c|hist|linear|battle|gore|playful|bold|cult
JOJO 第五部 黄金之风|-|荒木飞吕彦|manga|3c|town|linear|battle|gore|hot|bold|classic
JOJO 第八部 JOJOLION|-|荒木飞吕彦|manga|long|town|multi|battle|gore|absurd|bold|cult
JOJO 第九部 The JOJOLands|-|荒木飞吕彦|manga|long|sea|linear|battle|gore|playful|bold|niche
一拳超人（漫画）|-|ONE|manga|long|town|episodic|battle|gore|absurd|bold|hit
灵能百分百（漫画）|-|ONE|manga|long|town|linear|battle|harm|warm|bold|hit
地狱乐（漫画）|-|贺来友治|manga|2c|fantasy|linear|battle|gore|dark|bold|hit
咒术回战（漫画）|-|芥见下下|manga|long|town|linear|battle|gore|cold|bold|hit
王者天下（漫画）|-|原泰久|manga|long|hist|linear|battle|gore|hot|real|hit
火星异种（漫画）|-|贵家悠|manga|long|space|linear|battle|gore|cold|real|cult
杀戮都市（漫画全）|-|奥浩哉|manga|long|town|linear|deathgame|gore|dark|bold|cult
弥留之国（漫画全）|-|麻生羽吕|manga|long|town|linear|deathgame|gore|dark|bold|cult
亚人（漫画全）|-|樱井画门|manga|long|town|linear|chase|gore|cold|real|cult
大剑（漫画）|-|八木教广|manga|long|fantasy|linear|battle|gore|dark|real|cult
异兽魔都（漫画）|-|林田球|manga|long|fantasy|linear|battle|gore|absurd|real|cult
迷宫饭（漫画）|-|九井谅子|manga|long|fantasy|linear|survive|mild|playful|real|hit
碧蓝之海（漫画）|-|井上坚二|manga|long|school|episodic|romcom|mild|playful|bold|cult
辉夜大小姐（漫画）|-|赤坂明|manga|long|school|linear|romcom|none|playful|bold|hit
蓝色监狱（漫画）|-|金城宗幸|manga|long|sport|linear|sport|mild|hot|bold|hit
夏日重现（漫画）|-|田中靖规|manga|long|town|loop|survive|gore|dark|real|hit
狂赌之渊（漫画）|-|河本焰|manga|long|school|episodic|duel|mild|cold|bold|hit
噬谎者（漫画全）|-|迫稔雄|manga|long|town|episodic|duel|gore|cold|dark|cult
欺诈游戏（漫画全）|-|甲斐谷忍|manga|long|town|linear|deathgame|harm|cold|real|hit
超智游戏（漫画）|-|甲斐谷忍|manga|long|sport|linear|duel|mild|cold|cel|cult
死亡笔记（漫画）|-|大场鸫|manga|long|modern|linear|investig|harm|cold|dark|cult
约定的梦幻岛（漫画全）|-|白井海芋|manga|long|fantasy|linear|chase|harm|oppress|dark|hit
一拳超人 重制版|-|村田雄介|manga|long|town|episodic|battle|gore|absurd|bold|hit
蓦然回首（漫画短篇）|-|藤本树|manga|short|work|linear|family|none|tear|real|award
チェンソーマン 短篇集|-|藤本树|manga|short|town|episodic|battle|gore|absurd|exp|cult
时光代理人|澜映画|李豪凌|orig|2c|town|episodic|investig|harm|tear|real|hit
全职高手|视美精典|-|novel|2c|sport|linear|sport|mild|hot|bold|hit
狐妖小红娘|绘梦|-|manga|long|fantasy|episodic|romcom|mild|warm|cel|hit
镇魂街|艾尔平方|-|manga|2c|urban|linear|battle|gore|hot|cel|hit
少年歌行|中影年年|-|novel|3c|hist|linear|battle|harm|hot|3d|hit
斗罗大陆|玄机科技|-|novel|long|fantasy|linear|battle|harm|hot|3d|hit
秦时明月|玄机科技|-|orig|long|hist|linear|battle|gore|hot|3d|classic
十万个冷笑话|有妖气|-|manga|2c|fantasy|episodic|battle|mild|absurd|bold|cult
非人哉|分子互动|-|manga|long|daily|episodic|romcom|none|playful|cel|hit
万圣街|分子互动|-|manga|long|daily|episodic|romcom|none|playful|bold|hit
端脑（漫画）|-|壁水羽|manga|long|town|linear|deathgame|gore|cold|real|cult
茶啊二中|-|-|orig|3c|school|episodic|romcom|none|playful|cel|hit
天官赐福|彩条屋|-|novel|2c|fantasy|linear|romcom|mild|warm|cel|hit
魔道祖师|视美精典|-|novel|2c|fantasy|linear|investig|harm|cold|cel|hit
一念永恒|中影年年|-|novel|long|fantasy|linear|power|harm|playful|3d|hit
遮天|企鹅影视|-|novel|long|fantasy|linear|power|gore|hot|3d|niche
一人之下（漫画）|-|米二|manga|long|town|linear|battle|harm|hot|real|hit
镇魂街（漫画）|-|许辰|manga|long|urban|linear|battle|gore|hot|real|hit
蓝眼武士|BlueSpirit|MichaelGreen|orig|1c|hist|linear|duel|gore|cold|hand|award
原始战记|StudioLaCachette|Genndy|orig|1c|hist|episodic|survive|gore|cold|hand|award
武士杰克|CartoonNetwork|Genndy|orig|long|future|episodic|chase|gore|cold|hand|classic
Inside Job|Netflix|ShionTakeuchi|orig|1c|work|episodic|chase|mild|absurd|bold|cult
哈莉·奎茵|Warner|PatrickSchumacker|manga|2c|town|episodic|battle|gore|absurd|bold|hit
飞出个未来|RoughDraft|Groening|orig|long|space|episodic|romcom|mild|absurd|bold|classic
南方公园|ComedyCentral|Parker|orig|long|town|episodic|romcom|gore|absurd|bold|classic
辛普森一家|Fox|Groening|orig|long|town|episodic|family|mild|absurd|bold|classic
脆莓公园|ComedyCentral|WacoO'Guin|orig|2c|town|episodic|survive|gore|absurd|bold|cult
天堂镇警局|ComedyCentral|WacoO'Guin|orig|2c|work|episodic|chase|gore|absurd|bold|cult
幻灭|Netflix|MattGroening|orig|2c|fantasy|linear|survive|gore|absurd|bold|hit
大嘴巴|Netflix|NickKroll|orig|2c|school|episodic|romcom|mild|absurd|bold|hit
氰化欢乐秀|Explosm|RobDenBleyker|orig|long|space|episodic|survive|gore|absurd|hand|cult
瑞克和莫蒂 新季|AdultSwim|Harmon|orig|1c|space|episodic|survive|gore|absurd|bold|hit
拾荒者统治 第二季|Titmouse|Buckelew|orig|1c|postapoc|linear|survive|harm|absurd|bold|hit
权力的游戏（前六季）|-|-|novel|3c|fantasy|multi|power|gore|cold|real|classic
纸牌屋|-|-|orig|3c|work|linear|power|harm|cold|real|hit
越狱 第一季|-|-|orig|1c|town|linear|chase|gore|cold|real|hit
24小时|-|-|orig|3c|work|linear|chase|harm|cold|real|hit
迷失|-|-|orig|3c|postapoc|multi|survive|gore|dark|real|hit
西部世界 第一季|-|-|orig|1c|future|multi|power|gore|cold|real|award
怪奇物语|-|-|orig|3c|town|linear|horror|gore|warm|real|hit
毒枭|-|-|orig|3c|town|linear|power|gore|cold|real|award
切尔诺贝利|-|-|real|1c|hist|linear|survive|gore|oppress|real|award
真探 第一季|-|-|orig|1c|town|linear|investig|gore|dark|real|award
心灵猎人|-|-|real|1c|work|linear|investig|gore|cold|real|award
继承之战|-|-|orig|3c|work|linear|power|mild|cold|real|award
鱿鱼游戏|-|-|orig|1c|town|linear|deathgame|gore|dark|real|hit
弥留之国的爱丽丝（真人）|-|-|manga|1c|town|linear|deathgame|gore|dark|real|hit
我们与恶的距离|-|-|orig|1c|daily|linear|court|harm|oppress|real|award
想见你|-|-|orig|1c|daily|loop|romcom|harm|tear|real|hit
隐秘的角落|-|-|novel|1c|town|linear|investig|gore|cold|real|award
狂飙|-|-|orig|1c|town|linear|power|gore|cold|real|hit
琅琊榜|-|-|novel|3c|hist|linear|power|harm|cold|real|classic
大明王朝1566|-|-|orig|2c|hist|linear|power|harm|cold|real|classic
我的团长我的团|-|-|novel|1c|hist|linear|battle|gore|oppress|real|classic
士兵突击|-|-|orig|1c|hist|linear|family|mild|warm|real|classic
我的恐怖妻子|-|-|orig|1c|daily|linear|chase|gore|cold|real|hit
轮到你了|-|-|orig|2c|daily|linear|deathgame|gore|dark|real|hit
3年A班|-|-|orig|1c|school|linear|investig|gore|oppress|real|hit
dele 删除人生|-|-|orig|1c|work|episodic|investig|mild|cold|real|hit
99.9 刑事律师|-|-|orig|1c|work|episodic|court|mild|playful|real|hit
逃避虽可耻但有用|-|-|orig|1c|daily|linear|romcom|none|warm|real|hit
肖申克的救赎|-|-|novel|film|town|linear|chase|gore|warm|real|classic
低俗小说|-|-|orig|film|town|multi|power|gore|absurd|real|classic
搏击俱乐部|-|-|novel|film|town|linear|power|gore|dark|real|classic
记忆碎片|-|-|orig|film|town|frame|investig|gore|cold|real|classic
致命魔术|-|-|novel|film|hist|dual|duel|harm|cold|real|award
沉默的羔羊|-|-|novel|film|town|linear|investig|gore|cold|real|classic
疯狂的麦克斯4|-|-|orig|film|postapoc|linear|chase|gore|hot|real|award
老男孩|-|-|manga|film|town|linear|power|gore|dark|real|award
杀人回忆|-|-|real|film|town|linear|investig|gore|oppress|real|classic
寄生虫|-|-|orig|film|daily|linear|power|gore|cold|real|classic
燃烧|-|-|novel|film|daily|linear|investig|gore|cold|real|award
新世界|-|-|orig|film|town|linear|power|gore|cold|real|award
让子弹飞|-|-|novel|film|hist|linear|power|gore|absurd|real|classic
我不是药神|-|-|orig|film|daily|linear|court|mild|tear|real|award
言叶之庭 短篇|CoMixWave|新海诚|orig|short|daily|linear|romcom|none|tear|real|hit
刀剑神域|A-1|伊藤智彦|ln|2c|cyber|linear|deathgame|gore|dark|cel|hit
刀剑神域II|A-1|伊藤智彦|ln|2c|cyber|linear|deathgame|harm|dark|cel|hit
东京喰种√A|Pierrot|森田修平|manga|1c|modern|linear|battle|gore|dark|bold|hit
东京喰种:re|Pierrot|渡部稳宽|manga|1c|modern|linear|battle|gore|dark|bold|hit
东京喰种:re 第二季|Pierrot|渡部稳宽|manga|1c|modern|linear|battle|gore|dark|bold|cult
妖精的尾巴|-|石平信司|manga|long|fantasy|linear|battle|harm|hot|cel|hit
青之驱魔师|A-1|冈村天斋|manga|2c|modern|linear|battle|gore|hot|cel|hit
Another|PAWorks|水岛努|ln|1c|school|linear|horror|gore|oppress|cel|hit
哥布林杀手|WhiteFox|尾崎隆晴|ln|1c|fantasy|linear|battle|gore|dark|cel|hit
Darling in the Franxx|-|锦织敦史|orig|2c|postapoc|linear|battle|gore|tear|cel|hit
狂赌之渊××|Madhouse|林祐一郎|manga|1c|school|linear|duel|harm|cold|bold|cult
恶魔高校DxD|TNK|柳泽哲也|ln|1c|modern|linear|battle|gore|hot|cel|hit
我的妹妹哪有这么可爱|AIC|神户洋行|ln|1c|daily|linear|romcom|none|warm|cel|cult
埃罗芒阿老师|A-1|竹下良平|ln|1c|daily|linear|romcom|none|warm|cel|cult
贤者之孙|SilverLink|田村正文|ln|1c|fantasy|linear|battle|harm|hot|cel|cult
带着智能手机闯荡异世界|Ashi|柳濑雄之|ln|1c|fantasy|linear|battle|mild|warm|cel|cult
异世界魔王与召唤少女的奴隶魔术|Ajiado|村野佑太|ln|1c|fantasy|linear|battle|gore|hot|cel|cult
博人传 火影忍者新世代|Pierrot|阿部记之|manga|long|fantasy|linear|battle|harm|hot|cel|cult
一拳超人 第三季|J.C.Staff|铃木智|manga|1c|town|linear|battle|gore|absurd|cel|cult
终末的女武神|Graphinica|大久保政雄|manga|1c|fantasy|linear|duel|gore|hot|3d|cult
侦探已经死了|ENGI|栗原学|ln|1c|modern|linear|investig|harm|cold|cel|cult
加速世界|Sunrise|小原正和|ln|2c|cyber|linear|battle|harm|hot|cel|cult
人渣的本愿|Lerche|安藤正臣|manga|1c|school|linear|romcom|mild|dark|cel|cult
新妹魔王的契约者|IMS|斋藤久|ln|1c|modern|linear|battle|gore|hot|cel|cult
女友成双|Tezuka|铃木孝聪|manga|1c|school|linear|romcom|none|absurd|cel|cult
掠夺者|GeekToys|神户洋行|manga|2c|postapoc|linear|battle|gore|dark|cel|cult
不正经的魔术讲师与禁忌教典|Liden|和卜凑|ln|1c|fantasy|linear|battle|harm|hot|cel|cult
魔法科高中的劣等生|Madhouse|小野学|ln|2c|school|linear|battle|harm|cold|cel|hit
约会大作战|AIC|元永庆太郎|ln|1c|modern|linear|battle|harm|hot|cel|hit
罪恶王冠|ProductionIG|荒木哲郎|orig|2c|modern|linear|battle|gore|dark|bold|cult
学战都市Asterisk|A-1|小野学|ln|1c|school|linear|duel|harm|hot|cel|cult
漆黑的子弹|-|小岛正幸|ln|1c|postapoc|linear|battle|gore|dark|cel|cult
精灵幻想记|-|山崎理|ln|1c|fantasy|linear|battle|harm|warm|cel|cult
租借女友|TMS|古贺一臣|manga|1c|town|linear|romcom|none|absurd|cel|hit
政宗君的复仇|SilverLink|凑未来|manga|1c|school|linear|romcom|none|playful|cel|hit
平凡职业造就世界最强|-|吉本欣司|ln|1c|fantasy|linear|battle|gore|dark|cel|cult
家有女友|Diomedea|井畑翔太|manga|1c|town|linear|romcom|mild|tear|cel|cult
高校之神|Madhouse|朴性厚|manga|1c|town|linear|battle|gore|hot|bold|hit
六花的勇者|Passione|高桥丈夫|ln|1c|fantasy|linear|investig|gore|cold|cel|cult
魔王学院的不适任者|SilverLink|大沼心|ln|1c|fantasy|linear|battle|gore|hot|cel|hit
盾之勇者成名录 第三季|KinemaCitrus|垪和等|ln|1c|fantasy|linear|battle|gore|dark|cel|cult
无彩限的怪灵世界|京都动画|石原立也|ln|1c|school|linear|battle|mild|playful|cel|cult
citrus|Passione|高桥丈夫|manga|1c|school|linear|romcom|none|tear|cel|cult
第一次的辣妹|-|古贺一臣|manga|1c|school|linear|romcom|mild|absurd|cel|cult
散华礼弥|Deen|畠山守|manga|1c|town|linear|horror|gore|dark|cel|cult
IS 无限斯特拉托斯|8bit|菊地康仁|ln|1c|school|linear|battle|mild|hot|cel|cult
路人女主的养成方法|A-1|龟井干太|ln|1c|school|linear|romcom|none|playful|cel|cult
Gamers!|PineJam|冈本学|ln|1c|school|linear|romcom|none|absurd|cel|cult
我的朋友很少|AIC|斋藤久|ln|1c|school|linear|romcom|none|absurd|cel|cult
伪恋|Shaft|新房昭之|manga|2c|school|linear|romcom|none|playful|bold|hit
甘城光辉游乐园|京都动画|武本康弘|ln|1c|town|linear|romcom|mild|absurd|cel|cult
白金终局|SignalMD|高桥秀弥|manga|2c|town|linear|deathgame|gore|dark|cel|cult
无能力者娜娜|Bridge|石平信司|manga|1c|school|linear|deathgame|gore|cold|cel|niche
骸骨骑士大人异世界冒险中|-|小野胜巳|ln|1c|fantasy|linear|battle|harm|hot|cel|niche
战斗员派遣中|J.C.Staff|赤城博昭|ln|1c|fantasy|linear|battle|harm|absurd|cel|niche
双星之阴阳师|Pierrot|田口智久|manga|3c|fantasy|linear|battle|harm|hot|cel|niche
哑铃，能举多少公斤|DogaKobo|山本裕介|manga|1c|daily|linear|sport|none|absurd|cel|niche
粗点心战争|Feel|高柳滋仁|manga|1c|daily|linear|romcom|none|warm|cel|niche
问题儿童都来自异世界|Diomedea|草川启造|ln|1c|fantasy|linear|battle|harm|hot|cel|niche
怪物事变|Ajiado|藤森雅也|manga|1c|modern|linear|investig|gore|cold|cel|niche
寄宿学校的朱丽叶|Liden|宅野诚起|manga|1c|school|linear|romcom|none|playful|cel|niche
杜鹃的婚约|-|赤城博昭|manga|2c|school|linear|romcom|none|absurd|cel|niche
恋爱与谎言|Liden|宅野诚起|manga|1c|school|linear|romcom|mild|tear|cel|niche
噬血狂袭|SilverLink|山本秀世|ln|2c|modern|linear|battle|gore|hot|cel|niche
零之使魔|J.C.Staff|岩崎明|ln|1c|fantasy|linear|battle|harm|hot|cel|cult
龙珠GT|东映|葛西治|manga|long|fantasy|linear|battle|harm|hot|cel|cult

`;

/* 属性轴定义：k=键 n=显示名 w=相似度权重 */
const AXES = [
  { k: "co", n: "制作公司", i: 1, w: 1.05 },
  { k: "di", n: "导演/作者", i: 2, w: 1.60 },
  { k: "sr", n: "原作来源", i: 3, w: 0.60 },
  { k: "ln", n: "篇幅", i: 4, w: 0.75 },
  { k: "se", n: "世界设定", i: 5, w: 1.25 },
  { k: "st", n: "叙事结构", i: 6, w: 1.45 },
  { k: "cf", n: "冲突类型", i: 7, w: 1.50 },
  { k: "vi", n: "暴力尺度", i: 8, w: 0.70 },
  { k: "tn", n: "情绪基调", i: 9, w: 1.35 },
  { k: "vz", n: "视觉风格", i: 10, w: 0.90 },
  { k: "ac", n: "口碑档位", i: 11, w: 0.50 },
];

/* 取值中文名 */
const VAL_NAME = {
  orig: "原创", manga: "漫改", novel: "小说改", ln: "轻小说改", game: "游戏改",
  web: "网络", real: "纪实·真人", "-": "未标注",
  film: "剧场版", short: "短片", "1c": "单季", "2c": "两季", "3c": "中长", long: "长篇",
  school: "校园", work: "职场", daily: "日常现实", town: "街区群像", hist: "历史",
  future: "近未来", space: "宇宙", cyber: "赛博", fantasy: "架空奇幻",
  isekai: "异世界", postapoc: "末世", road: "旅途", sea: "海上", sport: "竞技场",
  modern: "现代都市", urban: "异能都市", horror: "怪谈",
  linear: "线性连续", episodic: "单元", loop: "循环重置", multi: "多线群像",
  dual: "双线", frame: "回忆框", cross: "交叉剪辑", exp: "实验结构",
  deathgame: "死亡游戏", chase: "追逃", court: "法庭辩论", duel: "一对一决斗",
  battle: "群战", investig: "调查推理", romcom: "恋爱喜剧", survive: "生存资源",
  power: "权力斗争", family: "家庭",
  gore: "血浆", harm: "伤害", mild: "轻微", none: "无",
  cold: "冷酷", absurd: "荒诞", warm: "温情", dark: "致郁",
  hot: "热血", oppress: "压抑", playful: "戏谑", tear: "催泪",
  bold: "高饱和", cel: "赛璐璐", "3d": "三维", hand: "手绘", real2: "写实",
  classic: "殿堂", award: "获奖", cult: "邪典", hit: "大热", niche: "小众",
};

/* 每个取值一个稳定色相 */
const VAL_HUE = {};
function hueOf(v) {
  if (VAL_HUE[v] !== undefined) return VAL_HUE[v];
  let h = 0;
  for (let i = 0; i < v.length; i++) h = (h * 31 + v.charCodeAt(i)) % 360;
  VAL_HUE[v] = h;
  return h;
}
