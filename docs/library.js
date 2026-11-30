/* ============================================================
   看番图书馆 · 候选库（未打分，供勾选）
   ------------------------------------------------------------
   格式同 data.js：标题|原名|年份|分类|标签|分数|状态|家族|备注
   分数留空、状态留空 = 未看。
   看完/打分后：直接把这一行搬到 data.js，填上分数与 seen 即可。
   ============================================================ */

const LIB = String.raw`
诚如神之所说|As the Gods Will|2014|anime|生存,死亡游戏|||surv|无规则型，预测低于同族
达尔文游戏|Darwin's Game|2020|anime|生存,能力,死亡游戏|||surv|有规则，可计算
天空侵犯|High-Rise Invasion|2021|anime|逃杀,高空|||surv|无规则系统，预测 3.5
惊爆游戏|BTOOOM!|2012|anime|孤岛,炸弹,生存|||surv|
国王游戏|King's Game|2017|anime|命令,生存|||surv|
学园默示录|Highschool of the Dead|2010|anime|僵尸,逃杀|||surv|
火星异种|Terra Formars|2014|anime|异星,战术,生存|||surv|
东京喰种（漫画）|Tokyo Ghoul|2011|manga|生存,身份,黑暗|||surv|动画改编差，只推漫画
拳愿阿修罗 续|Kengan Ashura S2|2023|anime|格斗,擂台|||surv|
无限之住人|Blade of the Immortal|2008|anime|不死身,复仇|||surv|
尸鬼|Shiki|2010|anime|封闭村落,恐怖|||surv|
斩·赤红之瞳！|Akame ga Kill!|2014|anime|战斗,便当,黑暗|||surv|真的会死人
极黑的布伦希尔德|Brynhildr in the Darkness|2014|anime|逃杀,能力|||surv|
妖精的旋律|Elfen Lied|2004|anime|血腥,生存|||surv|
黑之契约者|Darker than Black|2007|anime|能力,代价,谍战|||surv|
甲铁城的卡巴内瑞|Kabaneri of the Iron Fortress|2016|anime|僵尸,蒸汽|||surv|
死囚乐园|Deadman Wonderland|2011|anime|监狱,生存|||surv|
地狱乐|Hell's Paradise|2023|anime|孤岛,生存,和风|||surv|
虐杀器官|Genocidal Organ|2017|afilm|科幻,战争|||surv|
巨虫列岛|Island of the Giant Insects|2019|afilm|生存,恐怖|||surv|
大逃杀|Battle Royale|2000|film|生存,死亡游戏|||surv|这个类型的原点
钢之炼金术师 FA|Fullmetal Alchemist: Brotherhood|2009|anime|冒险,炼金,完成度|||prog|
王者天下|Kingdom|2012|anime|历史,战争,成长|||prog|
排球少年!!|Haikyu!!|2014|anime|运动,成长,团队|||prog|
灌篮高手|Slam Dunk|1993|anime|运动,青春|||prog|
强风吹拂|Run with the Wind|2018|anime|运动,群像|||prog|
三月的狮子|March Comes in Like a Lion|2016|anime|将棋,成长,治愈|||prog|
花牌情缘|Chihayafuru|2011|anime|竞技,青春|||prog|
编舟记|The Great Passage|2016|anime|职场,成长|||prog|
比宇宙更远的地方|A Place Further Than the Universe|2018|anime|青春,旅行|||prog|
宝石之国|Land of the Lustrous|2017|anime|奇幻,悲剧,成长|||prog|
紫罗兰永恒花园|Violet Evergarden|2018|anime|治愈,成长|||prog|
虫师|Mushishi|2005|anime|单元,奇幻,静谧|||prog|
夏目友人帐|Natsume's Book of Friends|2008|anime|治愈,单元|||prog|
四月是你的谎言|Your Lie in April|2014|anime|音乐,悲剧|||prog|
火影忍者|Naruto|2002|anime|忍者,成长|||prog|
海贼王|One Piece|1999|anime|冒险,成长|||prog|
死神|BLEACH|2004|anime|战斗,成长|||prog|
银魂（正篇）|Gintama|2006|anime|喜剧,热血,长篇|||prog|正篇不是日常回
七大罪|The Seven Deadly Sins|2014|anime|冒险,战斗|||prog|
食戟之灵|Food Wars!|2015|anime|料理,竞技|||prog|
交响诗篇|Eureka Seven|2005|anime|机甲,成长,恋爱|||prog|
星空清理者|Planetes|2003|anime|科幻,职场|||prog|
宇宙兄弟|Space Brothers|2012|anime|航天,成长|||prog|
平家物语|The Heike Story|2021|anime|历史,山田尚子|||prog|
药屋少女的呢喃|The Apothecary Diaries|2023|anime|宫廷,推理|||prog|
高达 铁血的奥尔芬斯|Gundam: Iron-Blooded Orphans|2015|anime|机战,悲剧|||prog|
机动战士Z高达|Mobile Suit Zeta Gundam|1985|anime|机战,战争|||prog|
闪光的哈萨维|Hathaway's Flash|2021|afilm|机战,政治|||prog|
超智游戏|One Outs|2008|anime|赌博,心理,棒球|||info|和死亡笔记同族
欺诈游戏|Liar Game|2007|drama|智斗,博弈|||info|动画没有，只有真人/漫画
心理测量者 第一季|PSYCHO-PASS S1|2012|anime|科幻,犯罪,反乌托邦|||info|
攻壳机动队 SAC|Ghost in the Shell: SAC|2002|anime|科幻,赛博,哲学|||info|
全部成为F|The Perfect Insider|2015|anime|推理,密室|||info|
只有我不在的街道|Erased|2016|anime|悬疑,时间回溯|||info|
重启咲良田|Sagrada Reset|2017|anime|超能力,推理|||info|
20世纪少年（漫画）|20th Century Boys|1999|manga|悬疑,阴谋|||info|
乱步奇谭|Ranpo Kitan|2015|anime|推理,怪奇|||info|
神的记事本|Heaven's Memo Pad|2011|anime|推理,NEET|||info|
GOSICK|GOSICK|2011|anime|推理,哥特|||info|
天才麻将少女|Saki|2009|anime|麻将,能力,竞技|||info|规则极密
境界触发者|World Trigger|2014|anime|战术,团队,规则|||info|战术设定极细
古畑任三郎|Furuhata Ninzaburo|1994|drama|推理,倒叙|||info|
相棒|AIBOU|2000|drama|刑侦,长篇|||info|
神探夏洛克（前两季）|Sherlock|2010|drama|推理|||info|
半泽直树|Hanzawa Naoki|2013|drama|职场,复仇|||info|
Legal High|Legal High|2012|drama|律师,喜剧|||info|
白色巨塔|The Great White Tower|2003|drama|医疗,人性|||info|
诈欺猎人|Kurosagi|2006|drama|诈骗,复仇|||info|
斗牌传说|Akagi|2005|anime|麻将,心理|||loop|福本伸行，循环
Hellsing Ultimate|Hellsing Ultimate|2006|anime|吸血鬼,暴力,癫|||crazy|
漂流武士|Drifters|2016|anime|历史,战争,癫|||crazy|第二季未制作，非烂尾
忍杀|Ninja Slayer From Animation|2015|anime|忍者,荒诞,风格化|||crazy|
阿松|Mr. Osomatsu|2015|anime|喜剧,单元,荒诞|||unit|每集笑点机制新造
游戏三人娘|Asobi Asobase|2018|anime|喜剧,校园,癫|||unit|演出反差型
阿滋漫画大王|Azumanga Daioh|2002|anime|日常,校园,单元|||unit|
星际牛仔|Cowboy Bebop|1998|anime|科幻,西部,爵士|||crazy|作者指纹极强
混沌武士|Samurai Champloo|2004|anime|武士,嘻哈,公路|||crazy|
玲音|serial experiments lain|1998|anime|意识流,网络,实验|||crazy|当下不想解码
机动战舰抚子号|Martian Successor Nadesico|1996|anime|机甲,喜剧,元|||crazy|
死亡代理人|Ergo Proxy|2006|anime|科幻,哲学,阴暗|||crazy|
兽娘动物园|Kemono Friends|2017|anime|奇幻,低预算,逆袭|||crazy|
Level E|Level E|2011|anime|科幻,喜剧,反转|||crazy|富坚义博
幽游白书|YuYu Hakusho|1992|anime|战斗,成长|||prog|富坚义博
恶魔城|Castlevania|2017|west|吸血鬼,暴力|||crazy|
万神殿|Pantheon|2022|west|科幻,上载智能|||info|
爱、死亡与机器人|Love, Death & Robots|2019|west|短片,科幻,成人|||unit|每集独立
马男波杰克|BoJack Horseman|2014|west|成人,抑郁,动物|||crazy|
探险活宝|Adventure Time|2010|west|奇幻,荒诞|||crazy|
花园墙外|Over the Garden Wall|2014|west|奇幻,短篇|||crazy|
重力瀑布|Gravity Falls|2012|west|悬疑,奇幻|||info|
蝙蝠侠动画系列|Batman: The Animated Series|1992|west|超级英雄,黑色|||crazy|
一起一起这里那里|Acchi Kocchi|2012|anime|日常,恋爱,单元|||unit|
请问您今天要来点兔子吗？|Is the Order a Rabbit?|2014|anime|日常,治愈,单元|||unit|
摇曳露营△|Laid-Back Camp|2018|anime|日常,露营,治愈|||unit|
悠哉日常大王|Non Non Biyori|2013|anime|日常,乡村,治愈|||unit|
飞翔的魔女|Flying Witch|2016|anime|日常,魔法,治愈|||unit|
干物妹！小埋|Himouto! Umaru-chan|2015|anime|日常,喜剧,单元|||unit|
轻音少女|K-ON!|2009|anime|音乐,日常,青春|||unit|
玉子市场|Tamako Market|2013|anime|日常,商店街|||unit|
我的青春恋爱物语果然有问题|My Teen Romantic Comedy SNAFU|2013|anime|恋爱,校园,独白|||info|
学生会的一己之见|Seitokai no Ichizon|2009|anime|喜剧,单元,元|||unit|
摇曳百合|Yuru Yuri|2011|anime|日常,喜剧,单元|||unit|
四叠半神话大系|The Tatami Galaxy|2010|anime|汤浅,循环,青春|||loop|汤浅，循环结构
乒乓|Ping Pong the Animation|2014|anime|汤浅,运动,作画|||crazy|
海马|Kaiba|2008|anime|汤浅,科幻,记忆|||crazy|
兽爪|Kemonozume|2006|anime|汤浅,荒诞,恋爱|||crazy|
心灵游戏|Mind Game|2004|afilm|汤浅,超现实|||crazy|
未麻的部屋|Perfect Blue|1997|afilm|今敏,心理,惊悚|||crazy|
千年女优|Millennium Actress|2001|afilm|今敏,人生,回忆|||prog|
阿基拉|AKIRA|1988|afilm|赛博,超能力,经典|||crazy|
蒸汽男孩|Steamboy|2004|afilm|蒸汽朋克|||other|
天使之卵|Angel's Egg|1985|afilm|押井守,象征|||crazy|极度难懂
攻壳机动队 1995|Ghost in the Shell|1995|afilm|赛博,哲学|||crazy|
BLAME!|BLAME!|2017|afilm|弐瓶勉,科幻|||crazy|
希德尼娅的骑士|Knights of Sidonia|2014|anime|弐瓶勉,科幻,生存|||surv|
恶童|Tekkonkinkreet|2006|afilm|松本大洋,都市|||crazy|
再见绘梨（漫画）|Goodbye, Eri|2022|manga|藤本树,元,短篇|||crazy|
普罗米亚|Promare|2019|afilm|今石洋之,Trigger,燃|||crazy|斩服少女原班底
REDLINE|REDLINE|2009|afilm|作画极限,赛车|||crazy|七年手绘
斩服少女 OVA|Kill la Kill OVA|2014|anime|热血,癫|||crazy|
千与千寻|Spirited Away|2001|afilm|吉卜力,奇幻|||other|
幽灵公主|Princess Mononoke|1997|afilm|吉卜力,史诗|||other|
风之谷|Nausicaä|1984|afilm|吉卜力,末世|||other|
天空之城|Castle in the Sky|1986|afilm|吉卜力,冒险|||other|
魔女宅急便|Kiki's Delivery Service|1989|afilm|吉卜力,成长|||prog|
红猪|Porco Rosso|1992|afilm|吉卜力,飞行|||other|
悬崖上的金鱼姬|Ponyo|2008|afilm|吉卜力,奇幻|||other|
起风了|The Wind Rises|2013|afilm|吉卜力,传记|||other|
天气之子|Weathering with You|2019|afilm|新海诚,奇幻|||other|
铃芽之旅|Suzume|2022|afilm|新海诚,公路|||other|
秒速5厘米|5 Centimeters per Second|2007|afilm|新海诚,距离|||other|
声之形|A Silent Voice|2016|afilm|校园,救赎|||other|
夏日大作战|Summer Wars|2009|afilm|细田守,家族|||other|
狼的孩子雨和雪|Wolf Children|2012|afilm|细田守,母性|||prog|
怪物之子|The Boy and the Beast|2015|afilm|细田守,成长|||prog|
穿越时空的少女|The Girl Who Leapt Through Time|2006|afilm|细田守,时间|||other|
未来的未来|Mirai|2018|afilm|细田守,家族|||other|
攻壳机动队2 无罪|Ghost in the Shell 2: Innocence|2004|afilm|押井守,哲学|||crazy|
机动警察 剧场版2|Patlabor 2|1993|afilm|押井守,政治|||crazy|
老人Z|Roujin Z|1991|afilm|科幻,讽刺|||crazy|
MEMORIES|Memories|1995|afilm|短片,大友克洋|||crazy|
大都会|Metropolis|2001|afilm|科幻,手塚|||other|
夏日幽灵|Summer Ghost|2021|afilm|短片,青春|||other|
企鹅公路|Penguin Highway|2018|afilm|奇幻,少年|||other|
海兽之子|Children of the Sea|2019|afilm|海洋,超现实|||crazy|
鹿王|The Deer King|2021|afilm|奇幻,史诗|||other|
言叶之庭 短篇|Garden of Words Short|2013|afilm|新海诚|||other|
海贼王（漫画）|One Piece|1997|manga|冒险,成长|||prog|
进击的巨人（漫画）|Attack on Titan|2009|manga|黑暗,反转|||prog|
钢之炼金术师（漫画）|Fullmetal Alchemist|2001|manga|冒险,完成度|||prog|
灌篮高手（漫画）|Slam Dunk|1990|manga|运动,青春|||prog|
浪客行|Vagabond|1998|manga|武士,修行|||prog|
20世纪少年|20th Century Boys|1999|manga|悬疑,阴谋|||info|
怪物（漫画）|Monster|1994|manga|心理,犯罪|||info|
剑风传奇（漫画）|Berserk|1989|manga|黑暗,史诗|||surv|
炎拳（漫画）|Fire Punch|2016|manga|荒诞,悲剧|||crazy|
阿拉蕾|Dr. Slump|1980|manga|喜剧,癫|||crazy|
JOJO 第二部 战斗潮流|JoJo Part 2: Battle Tendency|1987|manga|超能力,冒险|||crazy|
JOJO 第五部 黄金之风|JoJo Part 5: Golden Wind|1995|manga|替身,黑帮|||crazy|
JOJO 第八部 JOJOLION|JoJo Part 8: JoJolion|2011|manga|替身,悬疑|||info|
JOJO 第九部 The JOJOLands|JoJo Part 9: The JOJOLands|2023|manga|替身,冒险|||crazy|
一拳超人（漫画）|One Punch Man|2012|manga|热血,作画|||crazy|
灵能百分百（漫画）|Mob Psycho 100|2012|manga|超能力,成长|||crazy|
地狱乐（漫画）|Hell's Paradise|2018|manga|孤岛,生存|||surv|
咒术回战（漫画）|Jujutsu Kaisen|2018|manga|战斗,黑暗|||surv|
王者天下（漫画）|Kingdom|2006|manga|历史,战争|||prog|
火星异种（漫画）|Terra Formars|2011|manga|异星,战术|||surv|
杀戮都市（漫画全）|Gantz|2000|manga|生存,血腥|||surv|
弥留之国（漫画全）|Alice in Borderland|2010|manga|生存,智斗|||surv|
亚人（漫画全）|Ajin|2012|manga|超能力,智斗|||surv|
大剑（漫画）|Claymore|2001|manga|黑暗,战斗|||prog|
异兽魔都（漫画）|Dorohedoro|2000|manga|荒诞,暴力|||crazy|
迷宫饭（漫画）|Delicious in Dungeon|2014|manga|奇幻,美食|||other|
碧蓝之海（漫画）|Grand Blue|2014|manga|喜剧,大学|||crazy|
辉夜大小姐（漫画）|Kaguya-sama|2015|manga|恋爱,智斗|||info|
蓝色监狱（漫画）|Blue Lock|2018|manga|足球,竞争|||crazy|
夏日重现（漫画）|Summer Time Rendering|2017|manga|轮回,悬疑|||loop|
狂赌之渊（漫画）|Kakegurui|2014|manga|赌博,癫|||info|
噬谎者（漫画全）|Usogui|2006|manga|赌博,规则|||surv|
欺诈游戏（漫画全）|Liar Game|2005|manga|智斗,博弈|||info|
超智游戏（漫画）|One Outs|1998|manga|赌博,棒球|||info|
死亡笔记（漫画）|Death Note|2003|manga|智斗,心理|||info|
约定的梦幻岛（漫画全）|The Promised Neverland|2016|manga|悬疑,逃杀|||info|
一拳超人 重制版|One Punch Man Remake|2012|manga|热血,作画|||crazy|
蓦然回首（漫画短篇）|Look Back|2021|manga|藤本树,创作|||crazy|
チェンソーマン 短篇集|Chainsaw Man Short Stories|2021|manga|藤本树,短篇|||crazy|
时光代理人|Link Click|2021|anime|国漫,悬疑,时间|||info|
全职高手|The King's Avatar|2017|anime|国漫,电竞|||prog|
狐妖小红娘|Fox Spirit Matchmaker|2015|anime|国漫,恋爱,奇幻|||other|
镇魂街|Rakshasa Street|2016|anime|国漫,灵异|||surv|
少年歌行|Great Journey of Teenagers|2018|anime|国漫,武侠|||prog|
斗罗大陆|Soul Land|2017|anime|国漫,玄幻|||prog|
秦时明月|The Legend of Qin|2007|anime|国漫,历史,武侠|||prog|
十万个冷笑话|One Hundred Thousand Bad Jokes|2012|anime|国漫,喜剧,癫|||unit|
非人哉|Non-Human|2018|anime|国漫,喜剧,单元|||unit|
万圣街|All Saints Street|2020|anime|国漫,喜剧,单元|||unit|
端脑（漫画）|Die Now|2011|manga|国漫,推理,生存|||surv|
茶啊二中|Cha Er Zhong|2014|anime|国漫,校园,喜剧|||unit|
天官赐福|Heaven Official's Blessing|2020|anime|国漫,古风,仙侠|||other|
魔道祖师|Mo Dao Zu Shi|2018|anime|国漫,古风,仙侠|||other|
一念永恒|A Will Eternal|2020|anime|国漫,修仙|||prog|
遮天|Shrouding the Heavens|2023|anime|国漫,玄幻|||prog|
一人之下（漫画）|Under One Person|2015|manga|国漫,超能力|||info|
镇魂街（漫画）|Rakshasa Street|2010|manga|国漫,灵异|||surv|
蓝眼武士|Blue Eye Samurai|2023|west|复仇,武士,成人|||prog|
原始战记|Primal|2019|west|零台词,暴力,生存|||surv|
武士杰克|Samurai Jack|2001|west|武士,风格化|||crazy|
Inside Job|Inside Job|2021|west|阴谋论,职场,成人|||crazy|
哈莉·奎茵|Harley Quinn|2019|west|成人,DC,喜剧|||crazy|
飞出个未来|Futurama|1999|west|科幻,喜剧|||unit|
南方公园|South Park|1997|west|讽刺,成人|||crazy|
辛普森一家|The Simpsons|1989|west|讽刺,长篇|||unit|
脆莓公园|Brickleberry|2012|west|荒诞,成人|||loop|
天堂镇警局|Paradise PD|2018|west|荒诞,成人|||loop|
幻灭|Disenchantment|2018|west|奇幻,喜剧|||unit|
大嘴巴|Big Mouth|2017|west|青春期,成人|||unit|
氰化欢乐秀|Cyanide & Happiness|2014|west|短片,荒诞|||loop|
瑞克和莫蒂 新季|Rick and Morty New Seasons|2023|west|科幻,荒诞|5|seen|crazy|你已打 5，只核对新季
拾荒者统治 第二季|Scavengers Reign S2|2024|west|科幻,生存|||surv|
权力的游戏（前六季）|Game of Thrones S1-6|2011|drama|奇幻,权谋|||prog|
纸牌屋|House of Cards|2013|drama|政治,权谋|||info|
越狱 第一季|Prison Break S1|2005|drama|越狱,悬疑|||surv|
24小时|24|2001|drama|反恐,实时|||surv|
迷失|LOST|2004|drama|悬疑,岛屿|||info|
西部世界 第一季|Westworld S1|2016|drama|科幻,意识|||crazy|
怪奇物语|Stranger Things|2016|drama|科幻,怀旧|||unit|
毒枭|Narcos|2015|drama|犯罪,纪实|||prog|
切尔诺贝利|Chernobyl|2019|drama|灾难,纪实|||surv|
真探 第一季|True Detective S1|2014|drama|犯罪,哲学|||info|
心灵猎人|Mindhunter|2017|drama|犯罪,心理|||info|
继承之战|Succession|2018|drama|家族,权谋|||prog|
鱿鱼游戏|Squid Game|2021|drama|生存游戏,阶级|||surv|
弥留之国的爱丽丝（真人）|Alice in Borderland Live|2020|drama|生存游戏|||surv|
我们与恶的距离|The World Between Us|2019|drama|社会,法理|||info|
想见你|Someday or One Day|2019|drama|穿越,爱情|||info|
隐秘的角落|The Bad Kids|2020|drama|悬疑,犯罪|||info|
狂飙|The Knockout|2023|drama|犯罪,群像|||prog|
琅琊榜|Nirvana in Fire|2015|drama|权谋,古装|||info|
大明王朝1566|Ming Dynasty 1566|2007|drama|历史,权谋|||info|
我的团长我的团|My Chief and My Regiment|2009|drama|战争,群像|||prog|
士兵突击|Soldiers Sortie|2006|drama|军旅,成长|||prog|
我的恐怖妻子|My Dangerous Wife|2016|drama|悬疑,反转|||info|
轮到你了|Your Turn to Kill|2019|drama|悬疑,交换杀人|||info|
3年A班|3-Nen A-Gumi|2019|drama|校园,悬疑|||info|
dele 删除人生|dele|2018|drama|悬疑,数字遗产|||info|
99.9 刑事律师|99.9|2016|drama|律师,推理|||info|
逃避虽可耻但有用|The Full-Time Wife Escapist|2016|drama|恋爱,契约|||other|
肖申克的救赎|The Shawshank Redemption|1994|film|监狱,希望|||prog|
低俗小说|Pulp Fiction|1994|film|非线性,犯罪|||crazy|
搏击俱乐部|Fight Club|1999|film|心理,反转|||info|
记忆碎片|Memento|2000|film|倒叙,失忆|||info|
致命魔术|The Prestige|2006|film|魔术,对决|||info|
沉默的羔羊|The Silence of the Lambs|1991|film|心理,犯罪|||info|
疯狂的麦克斯4|Mad Max: Fury Road|2015|film|末世,追逐|||surv|
老男孩|Oldboy|2003|film|复仇,反转|||surv|
杀人回忆|Memories of Murder|2003|film|犯罪,真实|||info|
寄生虫|Parasite|2019|film|阶级,反转|||info|
燃烧|Burning|2018|film|悬疑,暧昧|||crazy|
新世界|New World|2013|film|黑帮,卧底|||info|
让子弹飞|Let the Bullets Fly|2010|film|荒诞,隐喻|||crazy|
我不是药神|Dying to Survive|2018|film|现实,人性|||other|
刀剑神域|Sword Art Online|2012|anime|ai,amnesia,deathgame,fairy|||other|火但分一般 AniList 70 / pop 736641
刀剑神域II|Sword Art Online II|2014|anime|assassin,bullying,crossdress,deathgame|||other|火但分一般 AniList 65 / pop 461140
东京喰种√A|Tokyo Ghoul √A|2015|anime|adultcast,antihero,bodyhorror,college|||other|火但分一般 AniList 67 / pop 415868
东京喰种:re|Tokyo Ghoul:re|2018|anime|adultcast,amnesia,bodyhorror,crossdress|||other|火但分一般 AniList 61 / pop 314918
东京喰种:re 第二季|Tokyo Ghoul:re 2|2018|anime|adultcast,bodyhorror,cgi,detective|||other|火但分一般 AniList 62 / pop 243198
妖精的尾巴|FAIRY TAIL|2009|anime|adoption,adultcast,altu,animals|||other|火但分一般 AniList 72 / pop 388871
青之驱魔师|Ao no Exorcist|2011|anime|adoption,bodyhorror,cgi,club|||other|火但分一般 AniList 72 / pop 469712
Another|Another|2012|anime|assassin,bodyhorror,curse,deathgame|||other|火但分一般 AniList 71 / pop 393679
哥布林杀手|Goblin Slayer|2018|anime|adultcast,cgi,dungeon,elf|||other|火但分一般 AniList 71 / pop 310547
Darling in the Franxx|Darling in the Franxx|2018|anime|alien,bodyhorror,cohabit,comingofage|||other|火但分一般 AniList 69 / pop 512873
狂赌之渊××|Kakegurui ××|2019|anime|antihero,cgi,club,deathgame|||other|火但分一般 AniList 70 / pop 241022
恶魔高校DxD|High School DxD|2012|anime|afterlife,alchemy,angel,deathgame|||other|火但分一般 AniList 69 / pop 322927
我的妹妹哪有这么可爱|Ore no Imouto ga Konna ni Kawaii Wake ga Nai|2010|anime|badminton,chuuni,comingofage,cosplay|||other|火但分一般 AniList 65 / pop 149072
埃罗芒阿老师|Eromanga Sensei|2017|anime|assassin,childcast,drawing,feet|||other|火但分一般 AniList 59 / pop 189700
贤者之孙|Kenja no Mago|2019|anime|adoption,ageregression,altu,club|||other|火但分一般 AniList 64 / pop 190052
带着智能手机闯荡异世界|Isekai wa Smartphone to Tomo ni.|2017|anime|afterlife,agegap,femalecast,femharem|||other|火但分一般 AniList 57 / pop 160772
异世界魔王与召唤少女的奴隶魔术|Isekai Maou to Shoukan Shoujo no Dorei Majutsu|2018|anime|antihero,cohabit,curse,demon|||other|火但分一般 AniList 66 / pop 211461
博人传 火影忍者新世代|BORUTO: NARUTO NEXT GENERATIONS|2017|anime|adoption,childcast,cyborg,deathgame|||other|火但分一般 AniList 56 / pop 229517
一拳超人 第三季|One Punch Man 3|2025|anime|adultcast,antihero,cosmichorror,cyborg|||other|火但分一般 AniList 50 / pop 158365
终末的女武神|Shuumatsu no Valkyrie|2021|anime|adultcast,afterlife,did,ensemble|||other|火但分一般 AniList 67 / pop 135895
侦探已经死了|Tantei wa Mou, Shindeiru.|2021|anime|achrono,agegap,ai,alien|||other|火但分一般 AniList 61 / pop 135311
加速世界|Accel World|2012|anime|bullying,femalelead,henshin,hetero|||other|火但分一般 AniList 67 / pop 134675
人渣的本愿|Kuzu no Honkai|2017|anime|agegap,bisexual,comingofage,fakelove|||other|火但分一般 AniList 68 / pop 185541
新妹魔王的契约者|Shinmai Maou no Testament|2015|anime|agegap,classiclit,demon,femalecast|||other|火但分一般 AniList 63 / pop 166041
女友成双|Kanojo mo Kanojo|2021|anime|cohabit,cosplay,crossdress,femalecast|||other|火但分一般 AniList 62 / pop 135428
掠夺者|Plunderer|2020|anime|femalelead,fugitive,hetero,isekai|||other|火但分一般 AniList 63 / pop 145533
不正经的魔术讲师与禁忌教典|Rokudenashi Majutsu Koushi to Akashic Records|2017|anime|antihero,femalecast,femharem,gore|||other|火但分一般 AniList 68 / pop 206024
魔法科高中的劣等生|Mahouka Koukou no Rettousei|2014|anime|adultcast,cgi,femharem,gore|||other|火但分一般 AniList 70 / pop 265577
约会大作战|Date A Live|2013|anime|alien,cgi,ensemble,femalecast|||other|火但分一般 AniList 68 / pop 253354
罪恶王冠|Guilty Crown|2011|anime|antihero,bodyhorror,crime,disability|||other|火但分一般 AniList 69 / pop 245739
学战都市Asterisk|Gakusen Toshi Asterisk|2015|anime|ai,club,femharem,guns|||other|火但分一般 AniList 65 / pop 160114
漆黑的子弹|Black Bullet|2014|anime|conspiracy,femharem,gore,guns|||other|火但分一般 AniList 67 / pop 199556
精灵幻想记|Seirei Gensouki|2021|anime|bullying,classwar,femharem,hetero|||other|火但分一般 AniList 69 / pop 145138
租借女友|Kanojo, Okarishimasu|2020|anime|acting,adultcast,antihero,college|||other|火但分一般 AniList 65 / pop 314637
政宗君的复仇|Masamune-kun no Revenge|2017|anime|bullying,femalecast,femharem,fitness|||other|火但分一般 AniList 66 / pop 250145
平凡职业造就世界最强|Arifureta Shokugyou de Sekai Saikyou|2019|anime|altu,antihero,cannibalism,cgi|||other|火但分一般 AniList 65 / pop 237336
家有女友|Domestic na Kanojo|2019|anime|agegap,club,cohabit,familylife|||other|火但分一般 AniList 63 / pop 228044
高校之神|THE GOD OF HIGH SCHOOL|2020|anime|adoption,cgi,cult,ensemble|||other|火但分一般 AniList 69 / pop 305311
六花的勇者|Rokka no Yuusha|2015|anime|assassin,cgi,demon,detective|||other|火但分一般 AniList 69 / pop 136414
魔王学院的不适任者|Maou Gakuin no Futekigousha: Shijou Saikyou no Maou no Shiso, Tensei shite Shison-tachi no Gakkou e Kayou|2020|anime|altu,conspiracy,crime,demon|||other|火但分一般 AniList 72 / pop 274707
盾之勇者成名录 第三季|Tate no Yuusha no Nariagari Season 3|2023|anime|antihero,archery,assassin,cgi|||other|火但分一般 AniList 70 / pop 154500
无彩限的怪灵世界|Musaigen no Phantom World|2016|anime|club,edu,ensemble,episodic|||other|火但分一般 AniList 65 / pop 140815
citrus|citrus|2018|anime|agegap,bisexual,brokenfamily,cohabit|||other|火但分一般 AniList 60 / pop 146838
第一次的辣妹|Hajimete no Gal|2017|anime|bisexual,cosplay,femalelead,femharem|||other|火但分一般 AniList 59 / pop 151892
散华礼弥|Sankarea|2012|anime|agegap,animals,cohabit,femalelead|||other|火但分一般 AniList 70 / pop 138327
IS 无限斯特拉托斯|IS: Infinite Stratos|2011|anime|ai,aviation,cgi,club|||other|火但分一般 AniList 61 / pop 136186
路人女主的养成方法|Saenai Heroine no Sodatekata|2015|anime|club,drawing,ensemble,femalecast|||other|火但分一般 AniList 73 / pop 182194
Gamers!|Gamers!|2017|anime|boardgame,club,did,ensemble|||other|火但分一般 AniList 65 / pop 178423
我的朋友很少|Boku wa Tomodachi ga Sukunai|2011|anime|bullying,chuuni,club,crossdress|||other|火但分一般 AniList 67 / pop 169465
伪恋|Nisekoi|2014|anime|arrmarriage,comingofage,crossdress,fakelove|||other|火但分一般 AniList 73 / pop 273857
甘城光辉游乐园|Amagi Brilliant Park|2014|anime|amnesia,animals,curse,disability|||other|火但分一般 AniList 72 / pop 168210
白金终局|Platinum End|2021|anime|adultcast,angel,archery,bullying|||other|火但分一般 AniList 58 / pop 131622
无能力者娜娜|Munou na Nana|2020|anime|antihero,assassin,bullying,conspiracy|||other|火但分一般 AniList 70 / pop 125142
骸骨骑士大人异世界冒险中|Gaikotsu Kishi-sama, Tadaima Isekai e Odekakechuu|2022|anime|cgi,conspiracy,curse,demon|||other|火但分一般 AniList 70 / pop 126423
战斗员派遣中|Sentouin, Hakenshimasu!|2021|anime|altu,antihero,cannibalism,chimera|||other|火但分一般 AniList 68 / pop 127863
双星之阴阳师|Sousei no Onmyouji|2016|anime|demon,exorcism,femalelead,ghost|||other|火但分一般 AniList 69 / pop 127486
哑铃，能举多少公斤|Dumbbell Nan Kilo Moteru?|2019|anime|athletics,boxing,cgdc,cosplay|||other|火但分一般 AniList 70 / pop 126764
粗点心战争|Dagashi Kashi|2016|anime|econ,edu,episodic,femalecast|||other|火但分一般 AniList 64 / pop 121014
问题儿童都来自异世界|Mondaiji-tachi ga Isekai kara Kuru Sou desu yo?|2013|anime|delinquent,demon,fairy,fairytale|||other|火但分一般 AniList 70 / pop 124524
怪物事变|Kemono Jihen|2021|anime|animals,bar,bodyhorror,bullying|||other|火但分一般 AniList 72 / pop 129117
寄宿学校的朱丽叶|Kishuku Gakkou no Juliet|2018|anime|athletics,bullying,crossdress,femalecast|||other|火但分一般 AniList 73 / pop 119367
杜鹃的婚约|Kakkou no Iinazuke|2022|anime|altu,arrmarriage,cohabit,cosplay|||other|火但分一般 AniList 67 / pop 117285
恋爱与谎言|Koi to Uso|2017|anime|arrmarriage,comingofage,crossdress,dystopia|||other|火但分一般 AniList 61 / pop 117112
噬血狂袭|Strike the Blood|2013|anime|ai,alchemy,angel,anthropo|||other|火但分一般 AniList 66 / pop 129926
零之使魔|Zero no Tsukaima|2006|anime|aviation,bullying,dragon,femalelead|||other|火但分一般 AniList 68 / pop 159971
龙珠GT|Dragon Ball GT|1996|anime|ageregression,ai,alien,dragon|||other|火但分一般 AniList 63 / pop 132202

`;
