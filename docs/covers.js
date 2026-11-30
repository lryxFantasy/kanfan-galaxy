/* ============================================================
   封面图数据（自动生成，勿手改）
   来源：AniList GraphQL（日漫）+ TVMaze（欧美动画）+ IMDb suggestion（真人电影/剧）
   已本地化到 covers/ 目录         条数：465
   格式：标题|本地路径 或 远程URL|主色
   生成脚本：_archive/covers/_dl.mjs / _fetch_missing.mjs / _merge.mjs / _fix_bad.py + _apply.py（2026-11-26 修 26 条错配）
   ============================================================ */

const COVERS_RAW = String.raw`
17-21（藤本树短篇集）|covers/6eb1eee542d6.jpg|#f18628
20世纪少年|covers/6c7569cc449c.jpg|#e4c943
20世纪少年（漫画）|covers/f19e0cf86785.jpg|#e4c943
86 -不存在的战区-|covers/d10032cc2fdf.jpg|#bbd6f1
阿基拉|covers/9340fc239d8a.jpg|#e45d50
阿拉蕾|covers/61d698ba122e.jpg|#f1d65d
阿松|covers/9234131cfdcb.jpg|#ffc943
阿滋漫画大王|covers/6ae9fd6ca5ce.jpg|
爱、死亡与机器人|covers/94f1c45a6dd6.jpg|
岸边露伴一动不动|covers/77b7776c70be.jpg|#e4c943
暗杀教室|covers/c496390c8981.jpg|#f1e45d
白箱|covers/cd3c7c45ac8a.jpg|#5da1e4
坂本日常|covers/e7a10e1d15f4.jpg|#c9f1f1
宝石之国|covers/7c8df86cc0a5.jpg|#f15d6b
笨蛋、测验、召唤兽|covers/2f5ded3de241.jpg|#5d78e4
比宇宙更远的地方|covers/2a539ed2aeca.jpg|#f1ae28
碧蓝之海|covers/f7bf0891074e.jpg|#5daee4
碧蓝之海（漫画）|covers/94eb6bf3360c.jpg|#e4a15d
编舟记|covers/f3ac938d93c7.jpg|
蝙蝠侠动画系列|covers/2562c21fd62b.jpg|
镖人（漫画）|covers/78ed284d1636.jpg|#e41a35
别对映像研出手！|covers/f2b2e08b9943.jpg|#e4a135
冰菓|covers/90171c707f11.jpg|#f1e4bb
冰海战记|covers/462940dbe415.jpg|#f16b5d
超智游戏|covers/db77c641794a.jpg|#e4e45d
超智游戏（漫画）|covers/49708095c502.jpg|#e45d43
诚如神之所说|covers/8432fda0bac4.jpg|#e46b0d
虫师|covers/2cc5302b896c.jpg|#d6bb78
穿越时空的少女|covers/d18becfda800.jpg|#93bbe4
吹响吧！上低音号|covers/9992c4d82034.jpg|#5dc9e4
春宵苦短，少女前进吧！|covers/409f15cada30.jpg|#86431a
刺客伍六七|covers/5e1234968d71.jpg|#e45d6b
脆莓公园|covers/80ac2eacac43.jpg|
达尔文游戏|covers/632145cd5a8d.jpg|#e45d78
大都会|covers/a547d2f867f8.jpg|#28786b
大剑|covers/cd6c3a539660.jpg|#bbe4ae
大剑（漫画）|covers/d8d96400d220.jpg|#e4935d
大理寺日志|covers/b334ca892b2b.jpg|#f1bb5d
大嘴巴|covers/17c5f6a2da1e.jpg|#333333
胆大党|covers/a44c4eff77a2.jpg|#e47850
弹丸论破 动画|covers/67e4e115f560.jpg|#e4bb43
地狱乐|covers/b8c9062fce5c.jpg|#e4bb35
地狱乐（漫画）|covers/5bd13d439418.jpg|#d61a86
电锯人 第二部|covers/ed9d0052f8b1.jpg|#f1c90d
电锯人（漫画）|covers/81f10cc2952d.jpg|#f1c90d
吊带袜天使|covers/22325da97d8f.jpg|#50c9e4
吊带袜天使 新作|covers/35a80ea2e4db.jpg|#35e4e4
东京喰种（漫画）|covers/8e6a31673b19.jpg|#e46b5d
东京教父|covers/875b60355bba.jpg|#e49350
斗罗大陆|covers/f396eff46624.jpg|#e4ae43
斗牌传说|covers/ca96c4f30be9.jpg|#e4bb5d
赌博默示录|covers/1597dee0193b.jpg|#78430d
赌博破戒录|covers/7304bab163e9.jpg|#d6281a
端脑（漫画）|covers/6d279d43891b.jpg|#f19350
恶搞之家|covers/481b1333d765.jpg|
恶魔城|covers/697572f87fbe.jpg|
恶魔人 Crybaby|covers/664c350b2770.jpg|#f1e4c9
恶童|covers/b9b7517e6683.jpg|#e49328
凡人修仙传|covers/a205d41df6c0.jpg|#50d6e4
反叛的鲁路修|covers/c9fde0cc68c5.jpg|#c9d678
范马刃牙|covers/d0126d8e356f.jpg|#f1bb93
飞出个未来|covers/57586180aa0e.jpg|
飞翔的魔女|covers/5d728de56a4b.jpg|#e4c993
非人哉|covers/2548540b8c89.jpg|#93c9f1
风之谷|covers/a96c44505d6c.jpg|#e4785d
干物妹！小埋|covers/8bbbdd2a990b.jpg|#e4d643
钢之炼金术师 FA|covers/999e4cc3be05.jpg|#e4c993
钢之炼金术师（漫画）|covers/dde33d9bc9c5.jpg|#f1ae5d
高达 铁血的奥尔芬斯|covers/9d15d82ba12c.jpg|#f1d6bb
攻壳机动队 1995|covers/85a2177375b3.jpg|
攻壳机动队 SAC|covers/b9bc57078ea6.jpg|#5da1e4
攻壳机动队2 无罪|covers/2ad4de5b4654.jpg|
孤独摇滚！|covers/625fcc6e08ad.jpg|#e4bb50
怪物|covers/2d99f81f57ea.jpg|
怪物（漫画）|covers/5aa7a7d3b475.jpg|#50a1e4
怪物之子|covers/a1314178f1d9.jpg|#50c9e4
灌篮高手|covers/1fb8a3f20b66.jpg|#ae4328
灌篮高手（漫画）|covers/07f3d23668bd.jpg|#f18650
鬼灭之刃（漫画）|covers/f473c6c1433b.jpg|#f1d628
国王游戏|covers/0796e388c558.jpg|#d6351a
哈尔的移动城堡|covers/0dcd24f3f3e1.jpg|#0daee4
哈莉·奎茵|covers/fc429c8054d0.jpg|
海马|covers/a79d7951e852.jpg|#ffd643
海兽之子|covers/6ee811e2ad48.jpg|#1ac9ff
海贼王|covers/a8c0923b62b2.jpg|#e49335
海贼王（漫画）|covers/5a2c2ac82a07.jpg|#f1935d
寒蝉鸣泣之时|covers/64b5de3a9d8f.jpg|#e4a11a
黑之契约者|covers/180c8f15dd4c.jpg|#a16b28
红辣椒|covers/8ee50d319e65.jpg|#e49328
红猪|covers/d19bd203952b.jpg|#f1ae5d
狐妖小红娘|covers/0883c5b3393f.jpg|#e47835
花牌情缘|covers/243414626042.jpg|#bbe443
花园墙外|covers/addf5c7a36ab.jpg|
幻灭|covers/931409e9bc43.jpg|
辉夜大小姐（漫画）|covers/991efee36aa6.jpg|#d61a35
辉夜大小姐想让我告白|covers/9fa465e66314.jpg|#e45086
混沌武士|covers/7c3b0251ac17.jpg|
火星异种|covers/23c44759afa9.jpg|#c9501a
火星异种（漫画）|covers/7c45c150aed1.jpg|
火影忍者|covers/7b79a77be32e.jpg|#e47850
机动警察 剧场版2|covers/86a4c8199bbe.jpg|#ae5d1a
机动战舰抚子号|covers/65a99dff47a4.jpg|#f1781a
机动战士Z高达|covers/24483a937b92.jpg|#d6501a
极黑的布伦希尔德|covers/3d16de6244a3.jpg|#285d86
寄生兽 生命的准则|covers/955178570266.jpg|#285086
寄生兽（漫画）|covers/d34b2aff1ea4.jpg|#f1a128
甲铁城的卡巴内瑞|covers/a0cab0c0ad08.jpg|#e48650
间谍过家家|covers/b39a9d06d3eb.jpg|#c9f1f1
监狱学园|covers/f363a7439b7f.jpg|
见面5秒开始战斗|covers/4c272c70bb55.jpg|#93285d
剑风传奇|covers/14c76c133125.jpg|#e49350
剑风传奇（漫画）|covers/162da447f2ff.jpg|#d6861a
交响诗篇|covers/5900e1bd6dc4.jpg|
进击的巨人|covers/d54146a0ddfd.jpg|#f1a143
进击的巨人（漫画）|covers/2ec0650ef634.jpg|#d6431a
惊爆游戏|covers/ce6673d8ad8a.jpg|#fe6b28
境界触发者|covers/5e195a0cd4d6.jpg|#feae0d
巨虫列岛|covers/528714afdb99.jpg|#e45028
狂赌之渊|covers/5f663a842d67.jpg|#e44328
狂赌之渊（漫画）|covers/568c49ec27f9.jpg|#e4281a
魁拔|covers/be0070b6c3b3.jpg|#e46b28
来自深渊|covers/48799936a523.jpg|#e4c9ae
蓝色监狱|covers/a14f6cfb4139.jpg|#286be4
蓝色监狱（漫画）|covers/12640e5fcedc.jpg|#86d61a
蓝眼武士|covers/c7761234126b.jpg|
狼的孩子雨和雪|covers/92463901bc8e.jpg|#e45d6b
浪客行|covers/117fbd2d15a0.jpg|
老人Z|covers/c1819341277d.jpg|#1aa1bb
凉宫春日的忧郁|covers/e62e6188c7d7.jpg|#3593e4
灵笼|covers/a28e36c8e88f.jpg|#e46b50
灵能百分百|covers/0a7f6c750fbf.jpg|#d65d1a
灵能百分百（漫画）|covers/0a5fc3ae8a30.jpg|#ff0d00
玲音|covers/cf67043c5421.jpg|#e4a1d6
铃芽之旅|covers/c3a81618f8f9.jpg|#43bbe4
龙猫|covers/e9c356cbeb37.jpg|#f19335
鹿王|covers/000a15d43b01.jpg|#78bbe4
乱步奇谭|covers/ebfbbf63acc2.jpg|#e45d93
罗小黑战记|covers/1602c610a58c.jpg|#e4bb0d
马男波杰克|covers/b44775a1b219.jpg|
猫和老鼠|covers/6031faa93ff6.jpg|#333333
弥留之国（漫画全）|covers/084815f2cb20.jpg|#e46b43
弥留之国的爱丽丝|covers/4fd424d16c30.jpg|#e46b43
迷宫饭|covers/2ceef325ed52.jpg|#e48650
迷宫饭（漫画）|covers/0139cd30c331.jpg|#f1c993
秒速5厘米|covers/eb2daa6aefb5.jpg|#d6a178
魔道祖师|covers/fb4cf9ace38f.jpg|
魔法禁书目录|covers/08856a3ece06.jpg|#f15028
魔女宅急便|covers/7b3a640f75fd.jpg|#50a1c9
蓦然回首|covers/c8b3d5a3a9da.jpg|#e4bb50
蓦然回首（漫画短篇）|covers/70a511cde48b.jpg|#f1f1c9
男子高中生的日常|covers/c738f61eec1a.jpg|#aee4ae
南方公园|covers/1d877e4b4e0b.jpg|
你的名字。|covers/a842543a68c2.jpg|#285d78
你想活出怎样的人生|covers/fe2b2de60350.jpg|#e4c95d
虐杀器官|covers/968d92d6aa6a.jpg|
排球少年!!|covers/5a54e7bfd2d5.jpg|#e48635
漂流少年|covers/7737f0ad60b5.jpg|
漂流武士|covers/45a69e439593.jpg|
乒乓|covers/16d2c52fbf43.jpg|#e47843
平家物语|covers/c6a329c869e0.jpg|#f1ae1a
普罗米亚|covers/d3a1010799a4.jpg|#d6bb1a
七大罪|covers/65b6ec7d854d.jpg|#e4861a
欺诈游戏（漫画全）|covers/4ac4c6fd2463.jpg|#e49350
齐木楠雄的灾难|covers/242aec571553.jpg|#f1bb1a
奇巧计程车|covers/815b25b7a71c.jpg|#f1bb00
企鹅公路|covers/00130db644fa.jpg|#1ac9e4
起风了|covers/e33598caba7b.jpg|#1aaed6
千年女优|covers/f736a7ba7114.jpg|#e4d61a
千与千寻|covers/14bf3b58bb07.jpg|#e45d5d
强风吹拂|covers/c301b9e99a2d.jpg|#5078e4
秦时明月|covers/25900d572112.jpg|#d66b1a
轻音少女|covers/dde5e33de80a.jpg|#e47843
氰化欢乐秀|covers/ed76d58598cb.jpg|
请问您今天要来点兔子吗？|covers/1583e67a5b69.jpg|
全部成为F|covers/f1ed49a48061.jpg|#e493a1
全职高手|covers/cf3837d73150.jpg|#35a1e4
全职猎人|covers/2a46639478f2.jpg|#f1d65d
拳愿阿修罗|covers/3849e79904d7.jpg|#e4c9a1
拳愿阿修罗 续|covers/2f07665034a7.jpg|#fe280d
忍杀|covers/af13db5df52a.jpg|#f15035
刃牙|covers/fc0bb5e5617c.jpg|#e4865d
刃牙道|covers/cc670744aa8f.jpg|#ffe400
日常|covers/943e6d332469.jpg|#e4bb93
瑞克和莫蒂|covers/e7aa0400a986.jpg|#333333
瑞克和莫蒂 新季|covers/29823fd6305f.jpg|#ae4335
赛博朋克 边缘行者|covers/f5defa19d614.jpg|#78f150
三月的狮子|covers/850ae362f853.jpg|#e4865d
杀戮都市|covers/41b68635c2c6.jpg|#a13528
杀戮都市（漫画全）|covers/af8996b95dc5.jpg|#6b1a1a
闪光的哈萨维|covers/bb522148d212.jpg|#e49350
少年歌行|covers/0596dceebaad.jpg|#e4ae5d
少女终末旅行|covers/a6db91b14af0.jpg|
神的记事本|covers/195bd420101d.jpg|#5dc9f1
声之形|covers/c039c8e85f57.jpg|#5dbbe4
尸鬼|covers/c387d85debf9.jpg|#a18635
十万个冷笑话|covers/62d8ae5f6be8.jpg|#f1e428
时光代理人|covers/ce76733bde92.jpg|
拾荒者统治|covers/7a14ab6fb89e.jpg|
拾荒者统治 第二季|covers/dbc98c28395c.jpg|
食戟之灵|covers/2daec2e95372.jpg|#e4935d
噬谎者（漫画）|covers/e31c71c8705b.jpg|#e40d28
噬谎者（漫画全）|covers/fba2ec62a32c.jpg|#e40d28
兽娘动物园|covers/cf7913858304.jpg|#e4a150
兽爪|covers/ed00f80a46bd.jpg|#e45d35
双城之战|covers/a4cc69fba36c.jpg|#333333
死囚乐园|covers/86518428839e.jpg|
死神|covers/39eb45c85f13.jpg|#f1a150
死亡笔记|covers/4e77927bfeb6.jpg|
死亡笔记（漫画）|covers/bbc02f116fc3.jpg|#f1e4ae
死亡代理人|covers/452b57668497.jpg|
四叠半神话大系|covers/a0377d859ebe.jpg|#2886a1
四月是你的谎言|covers/483fec8c83b5.jpg|#e4bb50
探险活宝|covers/862a07a70f12.jpg|#e4781a
天才麻将少女|covers/e0613bfad854.jpg|#e4c9ae
天官赐福|covers/5ff1c128b6dd.jpg|#e4506b
天国大魔境|covers/109876fe439c.jpg|#286bbb
天空侵犯|covers/43aa54236e3e.jpg|#1a50f1
天空之城|covers/3ad3ce877d6c.jpg|#e4c95d
天气之子|covers/7fd81ca51487.jpg|#5dbbe4
天使之卵|covers/8524e75e43bd.jpg|#f1c9ae
天堂镇警局|covers/f26ad2fa2022.jpg|
天元突破 红莲螺岩|covers/cc8cf029e700.jpg|#f15d35
天元突破 剧场版|covers/9fbd03dd2ed4.jpg|#f15d35
万神殿|covers/80ab8329775d.jpg|#e4ae28
万圣街|covers/649940e65a65.jpg|#e4bb50
王者天下|covers/e4ba5e25255d.jpg|#936b28
王者天下（漫画）|covers/1e351bcde68c.jpg|#e46b43
未来的未来|covers/6edd8b1619d7.jpg|#5dbbe4
未来日记|covers/488a1938467d.jpg|
未麻的部屋|covers/e9be9796e04d.jpg|#1a356b
未闻花名|covers/0294f7c3702d.jpg|#0d78e4
我的青春恋爱物语果然有问题|covers/1655859b2cad.jpg|#e4780d
我的三体|covers/79c5cd98cccd.jpg|#783528
我的英雄学院|covers/695e52dbe76b.jpg|#f1d643
无敌少侠|covers/7a9742ff53a2.jpg|#35c9f1
无头骑士异闻录|covers/4c8cf2e6f15a.jpg|#e4d6ae
无限之住人|covers/cbeb5c0a8691.jpg|
无职转生|covers/eb607226069b.jpg|#43a1e4
武士杰克|covers/edb91ca30caa.jpg|
物理魔法使马修|covers/6324167a7f1d.jpg|#f1bb5d
雾山五行|covers/41622b00a421.jpg|#e4a10d
希德尼娅的骑士|covers/0f62d64fd284.jpg|#e4aea1
夏目友人帐|covers/7ffacf9ad754.jpg|#86e450
夏日大作战|covers/08a90b85d392.jpg|#1a86d6
夏日幽灵|covers/9d9930002e31.jpg|#5d93e4
夏日重现|covers/74fd2fd629c4.jpg|#2886e4
夏日重现（漫画）|covers/7d0d6698b39d.jpg|#35a1e4
香格里拉·开拓异境|covers/57624c02bfe1.jpg|#5da1e4
想要成为影之实力者|covers/33cb57a8c7d4.jpg|#d61a1a
心理测量者 第一季|covers/cccb36388574.jpg|#288686
心灵游戏|covers/4f19961ce605.jpg|#f1d65d
辛普森一家|covers/5225282d25e1.jpg|
新世纪福音战士|covers/db44575f7f01.jpg|#f17843
星际牛仔|covers/4f7fde2c5212.jpg|#f16b50
星空清理者|covers/3bd50b33445d.jpg|#5086c9
幸运星|covers/e7951a4b0b46.jpg|#5093e4
悬崖上的金鱼姬|covers/a5b80487723e.jpg|#50bbe4
学生会的一己之见|covers/91bd17e1cd9a.jpg|
学园孤岛|covers/37ccb875cf97.jpg|#865028
学园默示录|covers/5184e79d5f17.jpg|#e4a150
亚人|covers/0951beada020.jpg|#1a5d6b
亚人（漫画全）|covers/d9309c5f9e3f.jpg|#1a5d6b
言叶之庭|covers/2426f51b801c.jpg|#93e450
言叶之庭 短篇|covers/19e156740a6f.jpg|#93e450
炎拳|covers/3db9a75008fc.jpg|#e4a15d
炎拳（漫画）|covers/6dc78a542f47.jpg|#e4a15d
妖精的旋律|covers/ed98584bc8db.jpg|#e45d93
摇曳百合|covers/0603a83aa722.jpg|#e4d686
摇曳露营△|covers/832098e3c116.jpg|#f1ae5d
药屋少女的呢喃|covers/d46e25326df9.jpg|#f1865d
一念永恒|covers/6d2bfc364a82.jpg|#5daee4
一起一起这里那里|covers/f6db9d060352.jpg|#d6e4a1
一拳超人 第一季|covers/907a461543f1.jpg|#e4ae5d
一拳超人 重制版|covers/cc5c74f7ade8.jpg|#333333
一拳超人（漫画）|covers/76400d30bf50.jpg|#333333
一人之下|covers/ee14419c79fe.jpg|#e45d6b
一人之下（漫画）|covers/34eae0c5f502.jpg|#ffc935
异世界舅舅|covers/6497588683da.jpg|#e4935d
异兽魔都|covers/975a033fe7c6.jpg|#6b431a
异兽魔都（漫画）|covers/7890ed05beca.jpg|#a15d28
银魂（正篇）|covers/911ecb4c0162.jpg|#f1865d
幽灵公主|covers/3e490a4a1937.jpg|
幽游白书|covers/c32de5ec0a32.jpg|#e49343
悠哉日常大王|covers/70f1d9948f57.jpg|#50e4bb
游戏三人娘|covers/e4094c5d72b8.jpg|#bbe450
宇宙兄弟|covers/afd59bcc5ed6.jpg|
玉子市场|covers/e87c12104701.jpg|#e4865d
原始战记|covers/8f4d587b7275.jpg|
约定的梦幻岛 第一季|covers/a2bbf2f7cec4.jpg|#e4ae50
约定的梦幻岛（漫画全）|covers/5d532809d183.jpg|#e4d650
再见绘梨（漫画）|covers/34df3a0f2d90.jpg|#f1500d
在下坂本，有何贵干？|covers/643d9e6fc870.jpg|#f1e4c9
葬送的芙莉莲|covers/09374011c1f4.jpg|#bbf1a1
斩·赤红之瞳！|covers/94507b379a15.jpg|#e45d43
斩服少女|covers/1ce5bbd96daf.jpg|#e40d0d
斩服少女 OVA|covers/9345ea1f160b.jpg|#e40d0d
遮天|covers/35adf164b562.jpg|#e4c9a1
镇魂街|covers/5b8b489a981b.jpg|#e49335
镇魂街（漫画）|covers/ef68ebdab8e9.jpg|#e4ae28
蒸汽男孩|covers/13aaf2a190d6.jpg|#ae5028
只有我不在的街道|covers/fa0acca2a05e.jpg|#f1a150
中二病也要谈恋爱！|covers/ee53fe8931de.jpg|#43a1f1
中国奇谭|covers/04d590c0dabf.jpg|#e47843
重力瀑布|covers/2e7038ec607d.jpg|
重启咲良田|covers/ce6513abbd4d.jpg|#5dbbe4
咒术回战（漫画）|covers/106c9d874246.jpg|#e4a15d
紫罗兰永恒花园|covers/62bdb46b9d3b.jpg|#3586e4
BLAME!|covers/34352055ace9.jpg|#5dc9f1
Fate 系列（含 Zero）|covers/b8fc548893aa.jpg|#e4d65d
FLCL 特别的她|covers/4b18e396a4bd.jpg|#e4865d
GOSICK|covers/5de467e69474.jpg|
Hellsing Ultimate|covers/0585837d0092.jpg|#e4431a
Inside Job|covers/7855cda86a18.jpg|
JOJO 第八部 JOJOLION|covers/d2422be33a9b.jpg|#e4c943
JOJO 第二部 战斗潮流|covers/aced53c8e245.jpg|#e4c90d
JOJO 第九部 The JOJOLands|covers/498c9996acac.jpg|#f1d628
JOJO 第六部 石之海|covers/8b2f882ede11.jpg|#ff861a
JOJO 第三部 星尘斗士|covers/219789f83cd9.jpg|#e4ae35
JOJO 第五部 黄金之风|covers/7d31c34bf693.jpg|#f19328
JOJO的奇妙冒险 飙马野郎|covers/27810fa29ede.jpg|#c9e45d
JOJO的奇妙冒险 不灭钻石|covers/c88635a0154d.jpg|#c9a150
JOJO的奇妙冒险 第一部|covers/9d7b9de48b9a.jpg|#50a1f1
Level E|covers/42cc01b665f3.jpg|#28c9f1
MEMORIES|covers/d690c2059731.jpg|#2878a1
OVERLORD 骨王|covers/ac9033849186.jpg|#505de4
REDLINE|covers/428f34fa7fc2.jpg|#f1d628
チェンソーマン 短篇集|covers/0307a3834d10.jpg|#f1c90d
大逃杀|covers/935f1d992edb.jpg|
欺诈游戏|covers/dff21e1e92c9.jpg|
古畑任三郎|covers/14a127f1dc99.jpg|
相棒|covers/d328c188077a.jpg|
神探夏洛克（前两季）|covers/d19c0e0fa122.jpg|
半泽直树|covers/f11d415f8075.jpg|
Legal High|covers/eb6130c2e4e5.jpg|
白色巨塔|covers/8cfa1fa56171.jpg|
诈欺猎人|covers/98c887dbf030.jpg|
茶啊二中|covers/02e80d26159a.jpg|
黑镜|covers/db418655db31.jpg|
绝命毒师|covers/f2406002bd40.jpg|
权力的游戏（前六季）|covers/5e44936e2cf8.jpg|
纸牌屋|covers/4a6127445344.jpg|
越狱 第一季|covers/bd406a0e3fec.jpg|
24小时|covers/c39e670828a2.jpg|
迷失|covers/96cefbae261c.jpg|
西部世界 第一季|covers/6e75c9ed848a.jpg|
怪奇物语|covers/01203b712ec9.jpg|
毒枭|covers/a0e4f7aa8c10.jpg|
切尔诺贝利|covers/47f49e2c9081.jpg|
真探 第一季|covers/9451bb634819.jpg|
心灵猎人|covers/d8b927e00212.jpg|
继承之战|covers/12954314a03b.jpg|
鱿鱼游戏|covers/10af17485e1f.jpg|
弥留之国的爱丽丝（真人）|covers/941d723e7b0d.jpg|
我们与恶的距离|covers/11289245495e.jpg|
想见你|covers/45260c2fe7f3.jpg|
隐秘的角落|covers/9134dd5dec46.jpg|
漫长的季节|covers/7cdd73ed8c00.jpg|
狂飙|covers/47909857f187.jpg|
三体（腾讯版）|covers/fe114c624e58.jpg|
琅琊榜|covers/c5681af9ead2.jpg|
大明王朝1566|covers/501871cfd24e.jpg|
我的团长我的团|covers/ee1165024ebb.jpg|
士兵突击|covers/e4e928332639.jpg|
我的恐怖妻子|covers/93b767287bb6.jpg|
轮到你了|covers/26b9eca91d8d.jpg|
3年A班|covers/8d4199d9e9b8.jpg|
dele 删除人生|covers/9020a4d5a60b.jpg|
99.9 刑事律师|covers/277eaf62e2f7.jpg|
逃避虽可耻但有用|covers/75dd809e4f08.jpg|
肖申克的救赎|covers/9d4a5ba9fc34.jpg|
教父|covers/d22975d4ba15.jpg|
教父2|covers/dd4ee3705c51.jpg|
低俗小说|covers/00853775a3aa.jpg|
搏击俱乐部|covers/8ce97d2fcd0a.jpg|
盗梦空间|covers/f58c27774839.jpg|
星际穿越|covers/810e13494161.jpg|
记忆碎片|covers/999d5c37ff2d.jpg|
致命魔术|covers/df5e883b9521.jpg|
蝙蝠侠：黑暗骑士|covers/17869d34ab98.jpg|
七宗罪|covers/f1d5e096da0c.jpg|
沉默的羔羊|covers/03794937d525.jpg|
禁闭岛|covers/0fd8c357c8a9.jpg|
楚门的世界|covers/59fde8b04334.jpg|
黑客帝国|covers/cbe575246db5.jpg|
银翼杀手2049|covers/ce918203003a.jpg|
疯狂的麦克斯4|covers/b95db0266ab3.jpg|
疾速追杀|covers/55bb8839a0ad.jpg|
老男孩|covers/6a7ece82e4ed.jpg|
杀人回忆|covers/ec6969a6db37.jpg|
寄生虫|covers/2c0bf72ffd0a.jpg|
燃烧|covers/89fc1a5221ab.jpg|
新世界|covers/8b4832d21046.jpg|
无间道|covers/5ee6f92bf5ac.jpg|
让子弹飞|covers/82ccadae7cd2.jpg|
我不是药神|covers/a21976fc9bee.jpg|
霸王别姬|covers/ac9a0b5bfd25.jpg|
活着|covers/a17f0b7e7353.jpg|
大话西游|covers/d9f3205eabe9.jpg|
功夫|covers/53fe43cf06ed.jpg|
刀剑神域|covers/5e8c66d24536.jpg|#e4bb5d
刀剑神域II|covers/a81d5f05a38c.jpg|#e42843
东京喰种√A|covers/75d148554c41.jpg|#e47828
东京喰种:re|covers/615f430d6725.jpg|#282878
东京喰种:re 第二季|covers/d0d481fa8d9c.jpg|#f1e4c9
妖精的尾巴|covers/22672204fbfc.jpg|#e45d50
青之驱魔师|covers/b6f713ecadb3.jpg|#aed6f1
Another|covers/442c0184eb4c.jpg|#e47850
哥布林杀手|covers/7d72a605ef6b.jpg|#5d93e4
Darling in the Franxx|covers/2a73b6e303a7.jpg|#f15043
狂赌之渊××|covers/398616f3ec4a.jpg|#8650e4
恶魔高校DxD|covers/8b790f0f0e96.jpg|#334455
我的妹妹哪有这么可爱|covers/9da5685a5497.jpg|#334455
埃罗芒阿老师|covers/1ab48431e804.jpg|#5093fe
贤者之孙|covers/94810337e7f0.jpg|#334455
带着智能手机闯荡异世界|covers/12191214be87.jpg|#334455
异世界魔王与召唤少女的奴隶魔术|covers/a26bd9bdb25e.jpg|#f1bb1a
博人传 火影忍者新世代|covers/bb074a014f5e.jpg|#00c9ff
一拳超人 第三季|covers/51cabe066e08.jpg|#e4ae50
终末的女武神|covers/6b2a08c32d89.jpg|#e47843
侦探已经死了|covers/160ec3d0eac4.jpg|#a1d6f1
加速世界|covers/bbe8b4679352.jpg|#f1ae43
人渣的本愿|covers/fa671beef2c1.jpg|#e4355d
新妹魔王的契约者|covers/bdc80c1eae73.jpg|#f1d6a1
女友成双|covers/f58f79d92e39.jpg|#e45d93
掠夺者|covers/4b0ac57f45f3.jpg|#f1ae5d
不正经的魔术讲师与禁忌教典|covers/13794c856789.jpg|#5da1e4
魔法科高中的劣等生|covers/d35af72da062.jpg|#5dbbe4
约会大作战|covers/f850d15e1688.jpg|#f1bb43
罪恶王冠|covers/ff0a0ac4624d.jpg|#2893a1
学战都市Asterisk|covers/6db6e5fc4ed6.jpg|#f1ae50
漆黑的子弹|covers/edfecb5f2e4f.jpg|#f1a150
精灵幻想记|covers/cd22d10f54b7.jpg|#50aee4
租借女友|covers/ebb46374300a.jpg|#f1c950
政宗君的复仇|covers/182609cf5374.jpg|#a1c9e4
平凡职业造就世界最强|covers/91ae2051499d.jpg|#334455
家有女友|covers/5684db52b8d5.jpg|#e45d28
高校之神|covers/2d86b4aa4013.jpg|#f1ae5d
六花的勇者|covers/1058f696cae5.jpg|#e49350
魔王学院的不适任者|covers/46bd75579abf.jpg|#865de4
盾之勇者成名录 第三季|covers/4445d1c0aa0e.jpg|#e4ae5d
无彩限的怪灵世界|covers/d7a07af78fcd.jpg|#5daee4
citrus|covers/b29a3099fe2e.jpg|#35aef1
第一次的辣妹|covers/f155870d824e.jpg|#43aef1
散华礼弥|covers/51f100b45351.jpg|#bbd6f1
IS 无限斯特拉托斯|covers/6903a8567906.jpg|#334455
路人女主的养成方法|covers/9013adc462f7.jpg|#6ba1d6
Gamers!|covers/6e21302c4006.jpg|#f1d635
我的朋友很少|covers/e4c95d38b2f7.jpg|#e4bb5d
伪恋|covers/106244c64ece.jpg|#e4935d
甘城光辉游乐园|covers/384f8257b2f9.jpg|#e4ae50
白金终局|covers/1ee204ca74a0.jpg|#f15078
无能力者娜娜|covers/5f985ead1d63.jpg|#f1ae5d
骸骨骑士大人异世界冒险中|covers/aff59c79b08c.jpg|#5d86e4
战斗员派遣中|covers/a59ea54b5052.jpg|#d6bb78
双星之阴阳师|covers/9537180501ae.jpg|#febb50
哑铃，能举多少公斤|covers/f90ba9d95cb3.jpg|#e4505d
粗点心战争|covers/d632978ca177.jpg|#f1a15d
问题儿童都来自异世界|covers/e8091958626f.jpg|#78e435
怪物事变|covers/389c295e5e8a.jpg|#e4a15d
寄宿学校的朱丽叶|covers/27dabc2b8a64.jpg|#e4a150
杜鹃的婚约|covers/20dc1f201eba.jpg|#d6f135
恋爱与谎言|covers/eb3d0ba270a8.jpg|#e40d5d
噬血狂袭|covers/4d20af46fd8c.jpg|#50bbe4
零之使魔|covers/2a0308085579.jpg|#3578e4
龙珠GT|covers/996fc018001b.jpg|#e4ae50

`;

const COVERS = (() => {
  const m = new Map();
  for (const line of COVERS_RAW.split("\n")) {
    const p = line.trim();
    if (!p || p.startsWith("#")) continue;
    const [t, c, col] = p.split("|");
    if (t && c) m.set(t, { c, col: col || "" });
  }
  return m;
})();

function coverOf(title) {
  const v = COVERS.get(title);
  return v ? v.c : null;
}
