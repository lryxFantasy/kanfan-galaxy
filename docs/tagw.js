/* ============================================================
   标签强度分（0~100，自动生成，勿手改）
   生成脚本：_archive/ratings/_mk_tagw.py
   格式：标题|tagcode:强度 tagcode:强度 ...

   ── 打分体系（可复算、无主观加权）────────────────────────────
   数据底座：AniList MediaTagCollection。每部片每个标签都有一个
            众包投票 rank(0~100) = "多少比例的观众认为这个标签适用于它"。

     base = 100 × (rank/100)^0.72
            —— 凸曲线放大高分差：rank 96→97、90→93、40→51。
               线性映射会把 96 和 90 压成 96/90，看着都差不多；开方后差别显出来。
     spec = clamp(±7, 14 × (idf − median_idf) / median_idf)
            —— 稀有度修正。同样 rank 下，越专属的标签越能定义这部片；
               像「TV 动画」这种几乎人人都有的大众标签自动降权。
     强度 = clamp(8, 100, base + spec)

   新增两轴（2026-11-26，用户 m03824 要求）───────────────────
   dailylife 日常 / gag 搞笑 —— AniList 把 Comedy / Slice of Life 放在 genres
   里（不进 tags，所以没有众包 rank），这两轴单独推导：
     raw   = genre 底分 + Σ(形态标签众包 rank × 权重)
     score = 20 + 80 × (raw/REF)^POW
   曲线钉在用户给的两个真实例子上，不是我拍的：
     男高 日常 100 / 搞笑 90      碧蓝之海 日常 85 / 搞笑 100
   生成脚本：_archive/ratings/_dailygag.py

   手工标签（真人剧 / 欧美动画 / 电影，AniList 无社区数据）：
     base 固定 58（保守基准，明确表示"没有投票支撑"），仅参与 spec 修正。

   条目数：
   465
   ============================================================ */

const TAGW_RAW = String.raw`
斩服少女|comedy:95 henshin:93 femalelead:89 classwar:85 revenge:85 ojou:83 tomboy:83 dystopia:82 nudity:82 parody:82 surrealcomedy:81 power:79 comingofage:77 cosmichorror:74 cult:74 orphan:73 psychosexual:73 school:73 teencast:73 foundfamily:72 military:71 bullying:68 tsundere:68 meta:67 author:58 sleaze:56 unhinged:54 stylish:53 martial:52 ensemble:51 hype:51 tv:51 gag:85
JOJO的奇妙冒险 不灭钻石|supernatural:97 comedy:94 power:88 urbanfantasy:86 surrealcomedy:82 urban:82 malelead:77 shounen:77 malecast:75 delinquent:74 ensemble:74 bodyhorror:66 gore:66 author:58 bossrush:58 unhinged:54 achrono:53 school:53 stylish:53 yandere:53 adultcast:51 hype:51 mystery:51 social:51 tv:51 revenge:46 alien:44 disability:29 travel:24
JOJO的奇妙冒险 飙马野郎|cowboy:100 supernatural:96 travel:90 disability:89 malelead:89 power:89 seinen:87 adultcast:85 eco:85 foreign:85 desert:79 philosophy:79 ensemble:77 hist:75 guns:74 malecast:74 gore:71 comingofage:67 wild:67 author:58 gamble:58 chase:56 competition:55 unhinged:54 stylish:53 comic:51 hype:51 mystery:51 social:51 delinquent:50 nudity:50
碧蓝之海|comedy:95 iyashikei:94 coastal:93 club:92 college:88 slapstick:87 scuba:84 nudity:83 adultcast:80 seinen:79 malelead:76 surrealcomedy:76 femalelead:73 ensemble:70 episodic:64 incest:62 tsundere:61 otaku:58 bar:56 competition:55 wholesome:55 unhinged:54 comingofage:51 malecast:51 tv:51 edu:49 tennis:37 yandere:34 idol:28 dailylife:85 gag:100
刃牙|martial:93 fugitive:88 judo:85 malelead:83 delinquent:82 malecast:80 adultcast:79 shounen:79 revenge:78 gore:77 crime:74 boxing:71 surrealcomedy:70 cgi:67 bossrush:58 training:58 competition:55 unhinged:54 nudity:52 coldopen:51 ensemble:51 foreign:51 hype:51 prison:51 seinen:51 tv:51 guns:45 hetero:45
想要成为影之实力者|chuuni:98 fantasy:96 comedy:95 isekai:94 cult:87 malelead:86 parody:86 antihero:85 magic:85 reincarnation:85 sword:81 femalecast:79 femharem:78 espionage:76 meta:76 satire:75 assassin:74 elf:74 politics:69 terror:67 school:66 mockhero:65 misread:63 kemono:62 infoGap:58 gore:55 hetero:54 conspiracy:51 hype:51 power:51 tv:51 asexual:47 unrequited:47 gag:71
异世界舅舅|comedy:95 fantasy:95 isekai:94 parody:90 elf:84 magic:84 videogame:84 meta:82 otaku:82 pov:82 malelead:79 revisekai:79 tsundere:78 adultcast:77 seinen:77 surrealcomedy:77 memmanip:76 femharem:72 satire:69 slapstick:68 misread:63 nudity:62 reincarnation:59 urbanfantasy:59 achrono:58 infoGap:58 tragedy:58 dragon:57 wholesome:55 episodic:51 travel:51 tv:51 prison:42 gag:100
瑞克和莫蒂|scifi:93 robot:80 space:66 lenLong:56 dense:55 exp:54 unhinged:54 westanim:54 parody:52 satire:52 adultcast:51 coldopen:51 comedy:51 episodic:51 hype:51
辉夜大小姐想让我告白|iyashikei:97 comedy:95 romance:95 school:89 ojou:87 tsundere:86 club:85 hetero:85 kuudere:83 surrealcomedy:83 teencast:83 episodic:79 slapstick:78 parody:75 femalelead:73 seinen:70 malelead:67 meta:67 ensemble:62 infoGap:58 lovetriangle:56 wholesome:55 duelmind:53 hype:51 philosophy:51 shounen:51 tv:51 archery:32 dailylife:92 gag:100
一人之下|fullcolor:87 supernatural:84 wuxia:57 martial:52 conspiracy:51 ensemble:51 hist:51 hype:51 malelead:51 mystery:51 philosophy:51 shounen:51 social:51 tv:51 urban:51 zombie:31 power:24 urbanfantasy:24
暗杀教室|assassin:94 teacher:93 supernatural:90 school:88 teencast:86 shounen:78 ensemble:77 alien:74 antihero:69 episodic:65 power:65 bullying:64 malelead:64 guns:62 foundfamily:60 infoGap:58 friendship:55 comedy:51 hype:51 social:51 tv:51 baseball:43 club:43 tragedy:21
一拳超人 第一季|superhero:99 comedy:96 supernatural:94 power:91 parody:88 malelead:82 satire:82 cyborg:78 kaiju:77 surrealcomedy:77 urbanfantasy:77 urban:74 adultcast:70 seinen:69 alien:66 anthropo:65 ninja:63 malecast:61 bossrush:58 martial:55 unhinged:54 prophecy:53 hype:51 scifi:51 tv:51 demon:48 henshin:45 fitness:43 gag:84
电锯人（漫画）|supernatural:97 demon:92 psychosexual:89 monsterboy:88 urbanfantasy:87 comingofage:86 henshin:86 malelead:85 bodyhorror:84 gore:84 humanpet:83 foundfamily:81 urban:81 survival:80 unrequited:80 work:80 femdom:79 monstergirl:78 antihero:77 shounen:77 ensemble:76 politics:76 shapeshift:73 terror:73 revenge:72 author:58 unhinged:54 stylish:53 coldopen:51 comedy:51 comic:51 conspiracy:51 hype:51 seinen:51 social:51
漂流少年|supernatural:94 denpa:90 philosophy:89 comingofage:82 isekai:81 power:80 survival:80 teencast:80 achrono:77 mixedmedia:77 travel:75 school:70 episodic:66 tragedy:64 wild:61 puzzle:56 dense:55 exp:54 animals:53 desert:53 stylish:53 malelead:52 baseball:51 ensemble:51 mystery:51 scifi:51 social:51 surrealcomedy:51 tv:51 hetero:47
杀戮都市|survival:93 alien:89 seinen:88 deathgame:87 gore:86 tragedy:84 urban:83 cosmichorror:82 guns:81 royale:81 philosophy:77 nudity:76 bigbreast:73 hetero:71 ensemble:69 assassin:59 trains:59 chase:56 sleaze:56 youkai:56 adultcast:51 bodyhorror:51 coldopen:51 comic:51 hype:51 scifi:51 social:51 supernatural:51 tension:51 cgi:45 antihero:24 crime:24
弥留之国的爱丽丝|deathgame:94 survival:88 gamble:84 philosophy:84 malelead:82 urban:82 gore:81 isekai:80 dystopia:78 drugs:76 adultcast:75 shounen:75 revenge:72 guns:69 nudity:62 hetero:60 parkour:60 martial:57 dense:55 twist:55 royale:54 bodyhorror:51 coldopen:51 comic:51 ensemble:51 hype:51 seinen:51 social:51 supernatural:51 tension:51 mahjong:48
亚人|fugitive:97 supernatural:95 mystery:94 suicide:94 urbanfantasy:92 seinen:90 terror:90 power:89 crime:86 gore:84 malelead:82 conspiracy:79 antihero:78 guns:77 philosophy:76 military:73 bodyhorror:72 urban:66 police:65 revenge:63 shapeshift:58 chase:56 duelmind:53 tragedy:52 coldopen:51 comic:51 hype:51 tension:51 ghost:50 bullying:48 cars:48 delinquent:44
拾荒者统治|aliens2:60 puzzle:56 wild:56 dense:55 exp:54 len1:54 space:54 westanim:54 stylish:53 bodyhorror:51 coldopen:51 scifi:51 survival:51
无职转生|fantasy:96 isekai:96 reincarnation:95 ageregression:86 magic:86 rehab:86 malelead:84 comingofage:80 travel:77 femharem:74 hikikomori:74 childcast:73 medieval:72 teacher:72 familylife:71 hetero:70 nudity:69 tsundere:68 langbarrier:67 timeskip:67 sword:66 demon:65 ojou:65 kemono:60 prog:59 training:58 politics:57 sleaze:56 seinen:51 social:51 tv:51
赛博朋克 边缘行者|cyberpunk:94 scifi:93 cyborg:92 gang:89 dystopia:88 classwar:87 crime:87 orphan:85 malelead:83 urban:83 drugs:81 guns:81 gore:80 adultcast:78 hetero:78 nudity:71 comingofage:70 timemanip:67 ai:66 robot:66 ensemble:63 agegap:60 nearfuture:58 romance:56 dense:55 cars:54 stylish:53 coldopen:51 hype:51 philosophy:51 power:51 seinen:51 social:51 tragedy:51 tv:51 tomboy:43
冰海战记|viking:100 foreign:90 revenge:89 war:88 medieval:87 hist:86 malelead:86 philosophy:86 comingofage:85 seinen:84 malecast:82 antihero:81 military:81 politics:81 sword:81 adultcast:79 gore:77 ships:77 travel:77 slavery:75 survival:75 orphan:74 hetero:73 timeskip:70 prog:59 coldopen:51 hype:51 social:51 tragedy:51 tv:51
死亡笔记|mystery:98 supernatural:94 detective:91 crime:90 fugitive:90 noir:90 antihero:89 malelead:86 police:85 philosophy:81 god:80 adultcast:79 urbanfantasy:75 unrequited:73 malecast:72 urban:72 espionage:71 conspiracy:70 shounen:70 yandere:68 youkai:68 acting:64 assassin:62 infoGap:58 dense:55 twist:55 duelmind:53 timeskip:52 coldopen:51 seinen:51 tension:51 tv:51 achrono:28
孤独摇滚！|band:100 rockmusic:96 comedy:94 iyashikei:92 femalecast:90 femalelead:89 hikikomori:89 cgdc:87 rehab:87 teencast:86 comingofage:83 surrealcomedy:78 mixedmedia:72 yuri:71 meta:70 slapstick:66 seinen:65 rotoscope:59 school:58 friendship:55 wholesome:55 lgbt:54 chibi:51 episodic:51 tv:51 urban:47 dailylife:74 gag:94
齐木楠雄的灾难|supernatural:96 comedy:95 iyashikei:94 power:90 surrealcomedy:89 malelead:83 gyaru:79 parody:79 school:79 chuuni:75 tsundere:73 kuudere:68 meta:67 malecast:60 unhinged:54 satire:52 episodic:51 hype:51 tv:51 teencast:45 basketball:34 asexual:33 shounen:24 dailylife:65 gag:86
迷宫饭|dungeon:100 fantasy:97 food:95 elf:86 magic:84 medieval:84 eco:81 chimera:80 adultcast:79 ensemble:79 dragon:77 lostcivil:77 curse:69 femalelead:66 malelead:66 foundfamily:65 kemono:65 anthropo:63 tragedy:63 episodic:60 ghost:57 wholesome:55 asexual:54 politics:54 comedy:51 seinen:51 travel:51 tv:51 nudity:48 power:47
坂本日常|konbini:95 assassin:94 comedy:93 foundfamily:90 urban:89 crime:83 gang:83 adultcast:82 familylife:82 power:81 malelead:80 slapstick:78 guns:74 espionage:73 shounen:71 gore:70 urbanfantasy:69 yakuza:69 triad:66 martial:52 parody:52 ensemble:51 episodic:51 hype:51 school:51 teencast:51 tv:51 gag:87
奇巧计程车|mystery:95 anthropo:91 crime:90 animals:88 satire:87 urban:86 ensemble:84 noir:84 work:84 adultcast:83 malelead:83 gang:82 animalcast:81 yakuza:81 cars:78 idol:78 amnesia:77 fugitive:76 hiphop:73 manzai:73 police:72 philosophy:66 aromantic:65 twins:64 antihero:62 puzzle:56 dense:55 twist:55 coldopen:51 seinen:51 social:51 tension:51 tv:51
大剑|medieval:98 fantasy:95 sword:93 femalecast:88 femalelead:88 tragedy:86 demon:85 gore:84 kuudere:84 orphan:84 monstergirl:83 adultcast:82 power:80 travel:77 tomboy:76 bodyhorror:74 shapeshift:70 nudity:64 shounen:58 rape:57 snow:53 martial:52 revenge:52 rural:52 coldopen:51 conspiracy:51 hype:51 seinen:51 tv:51 desert:42 urban:30
寄生兽 生命的准则|shapeshift:89 bodyhorror:87 survival:83 philosophy:81 alien:80 anthropo:80 malelead:80 seinen:78 cannibalism:77 gore:77 power:77 urbanfantasy:77 urban:75 hetero:74 comingofage:70 crime:70 school:63 teencast:62 aliens2:60 lovetriangle:59 unrequited:53 coldopen:51 hype:51 scifi:51 social:51 tension:51 tv:51 femharem:47 delinquent:39 rural:37 cgi:25
无敌少侠|superhero:58 family:56 len2:56 twist:55 westanim:54 coldopen:51 comingofage:51 ensemble:51 fantasy:51 gore:51 hype:51 teencast:51 travel:51 fullcgi:31
约定的梦幻岛 第一季|childcast:92 orphan:88 foundfamily:82 tragedy:80 femalelead:72 comingofage:70 ensemble:65 escape:62 gore:62 tanned:58 kids:56 puzzle:56 shounen:56 malelead:55 bodyhorror:51 coldopen:51 conspiracy:51 fantasy:51 mystery:51 philosophy:51 social:51 survival:51 teencast:51 tension:51 tv:51
OVERLORD 骨王|skeleton:99 fantasy:95 kingdom:93 isekai:92 virtualworld:90 medieval:87 antihero:86 necro:86 ensemble:84 succubus:84 magic:83 malelead:82 demon:75 videogame:74 adultcast:73 villainess:73 yandere:73 butler:70 maid:70 monstergirl:66 politics:66 monsterboy:65 elf:63 femharem:61 cgi:60 coldopen:51 conspiracy:51 hype:51 power:51 seinen:51 travel:51 tv:51
进击的巨人|kaiju:95 revenge:89 military:85 postapoc:85 malelead:83 steampunk:82 teencast:82 dystopia:78 survival:78 gore:76 sword:75 ensemble:74 orphan:71 medieval:68 kuudere:65 shounen:65 timeskip:65 comingofage:62 prog:59 rural:56 war:52 coldopen:51 conspiracy:51 fantasy:51 hype:51 mystery:51 seinen:51 social:51 tragedy:51 tv:51 adoption:41 malecast:38
蓝色监狱|football:100 athletics:95 royale:89 malelead:87 shounen:87 malecast:86 teencast:83 ensemble:80 antihero:77 revenge:66 cgi:61 competition:55 tragedy:52 coldopen:51 hype:51 school:51 social:51 tv:51
天元突破 红莲螺岩|superrobot:98 comingofage:88 foundfamily:86 dystopia:83 malelead:83 war:77 travel:76 timeskip:74 philosophy:73 anthropo:72 desert:71 henshin:70 hetero:70 mixedmedia:69 adultcast:67 classwar:67 animals:62 military:62 guns:60 prog:59 urban:58 realrobot:56 space:54 unhinged:54 aviation:51 coldopen:51 comedy:51 ensemble:51 hype:51 scifi:51 social:51 tv:51 sword:44 cgi:42
炎拳|postapoc:96 suicide:94 supernatural:93 dystopia:90 torture:90 tragedy:89 revenge:88 philosophy:85 antihero:84 filmmaking:83 power:83 survival:82 bodyhorror:80 snow:80 malelead:78 meta:78 gore:77 slavery:75 comingofage:74 amputation:70 denpa:68 surrealcomedy:66 politics:60 urbanfantasy:60 author:58 shounen:55 unhinged:54 coldopen:51 comic:51 hype:51 mystery:51 seinen:51 social:51 tension:51
葬送的芙莉莲|fantasy:95 elf:94 magic:91 iyashikei:90 travel:90 medieval:86 femalelead:83 philosophy:80 foundfamily:79 kuudere:76 demon:73 foreign:72 shounen:71 aromantic:70 dungeon:69 adoption:68 asexual:66 rural:65 hetero:61 prog:59 rotoscope:59 episodic:57 spear:57 religion:56 slowburn:56 wholesome:55 snow:53 ensemble:51 social:51 tv:51 dragon:50
异兽魔都|fantasy:95 monsterboy:95 comedy:94 dystopia:92 fullcgi:90 amnesia:89 anthropo:88 magic:87 cgi:85 curse:84 gore:82 henshin:82 restaurant:82 surrealcomedy:80 bodyhorror:79 ensemble:78 seinen:78 adultcast:77 antihero:77 malelead:77 urbanfantasy:77 revenge:76 demon:72 foundfamily:72 food:68 classwar:66 author:58 unhinged:54 coldopen:51 hype:51 mystery:51 travel:51 tv:51 urban:51 gag:78
灵能百分百|supernatural:95 comedy:94 iyashikei:93 power:89 comingofage:84 ghost:84 exorcism:83 urbanfantasy:82 philosophy:79 surrealcomedy:77 teencast:77 satire:76 parody:75 disability:74 malelead:74 urban:74 shounen:73 malecast:70 fitness:67 slapstick:67 delinquent:66 demon:66 school:66 club:64 bullying:63 cult:60 unrequited:59 unhinged:54 ensemble:51 hype:51 social:51 tv:51 dailylife:73 gag:99
FLCL 特别的她|comedy:95 scifi:92 comingofage:90 surrealcomedy:87 agegap:85 malelead:81 meta:78 femalelead:77 philosophy:77 robot:75 denpa:74 moped:73 teencast:73 slapstick:71 alien:69 hetero:65 parody:65 superrobot:64 god:62 guns:62 urban:62 band:59 realrobot:59 dense:55 bodyhorror:54 episodic:54 exp:54 unhinged:54 nudity:53 stylish:53 baseball:51 hype:51 tv:51 gag:100
怪物|mystery:97 crime:89 detective:89 seinen:88 twins:88 ensemble:86 noir:86 philosophy:86 adultcast:83 revenge:83 urban:83 adoption:82 medicine:82 amnesia:79 foreign:79 police:78 malelead:77 orphan:76 travel:76 politics:75 hist:73 timeskip:72 malecast:69 slowburn:56 psychosexual:54 episodic:52 bodyhorror:51 social:51 tension:51 tv:51
夏日重现|supernatural:96 coastal:88 teencast:86 urbanfantasy:86 rural:84 power:83 ensemble:80 shounen:78 malelead:77 religion:72 denpa:65 tanned:63 timeloop:60 unrequited:60 orphan:56 puzzle:56 twist:55 coldopen:51 hype:51 mystery:51 social:51 survival:51 tension:51 tv:51 nudity:47 adoption:40 pov:32 slapstick:25
狂赌之渊|gamble:97 masochism:91 femalelead:83 femalecast:81 school:80 ojou:78 poker:77 teencast:73 villainess:70 club:67 antihero:66 bodyhorror:66 slavery:66 bullying:65 shounen:62 yandere:61 boardgame:54 deathgame:54 idol:54 psychosexual:54 duelmind:53 coldopen:51 hype:51 mystery:51 philosophy:51 seinen:51 social:51 tension:51 tv:51 delinquent:49 malelead:47 royale:43 guns:40 cgi:31
天国大魔境|postapoc:95 dystopia:93 scifi:88 survival:88 seinen:83 travel:83 conspiracy:77 malelead:76 orphan:75 denpa:73 gore:71 unrequited:71 demon:69 bodyhorror:68 guns:62 comingofage:61 nudity:59 prog:59 cyberpunk:57 puzzle:56 femalelead:55 adultcast:51 coldopen:51 ensemble:51 mystery:51 tension:51 tv:51
物理魔法使马修|fantasy:96 comedy:95 fitness:91 magic:91 malelead:87 parody:85 shounen:85 dragon:84 school:84 aromantic:82 slapstick:82 power:78 teencast:78 malecast:77 kuudere:76 asexual:73 adoption:71 food:71 royale:69 medieval:68 bullying:63 unrequited:58 ensemble:51 hype:51 tv:51 gag:94
胆大党|ghost:96 supernatural:96 youkai:96 comedy:95 alien:92 urbanfantasy:91 henshin:85 teencast:85 surrealcomedy:84 exorcism:81 shounen:81 femalelead:76 hetero:76 malelead:76 gyaru:72 school:71 demon:63 tragedy:60 author:58 unhinged:54 gore:51 hype:51 scifi:51 social:51 tv:51 shrine:47 achromatic:46 cgi:45 nudity:45 zombie:44 acrobat:36 gag:79
香格里拉·开拓异境|videogame:99 virtualworld:98 comedy:91 malelead:81 anthropo:74 sword:72 shounen:69 travel:69 unrequited:69 slapstick:67 kemono:61 bossrush:58 genderbend:58 isekai:56 pov:54 shapeshift:52 coldopen:51 ensemble:51 fantasy:51 hype:51 scifi:51 tv:51 hetero:49 fugitive:39 cgi:25 gag:83
监狱学园|comedy:96 prison:94 femdom:92 torture:90 school:88 surrealcomedy:86 nudity:84 parody:84 malelead:82 ensemble:80 hetero:80 slapstick:80 seinen:77 malecast:73 femalecast:57 sleaze:56 psychosexual:54 unhinged:54 teencast:51 tv:51 yandere:51 lovetriangle:35 gag:100
刺客伍六七|assassin:95 comedy:95 surrealcomedy:87 amnesia:85 satire:83 malelead:78 urban:77 slapstick:74 martial:73 power:71 cultivation:66 meta:63 animals:61 shapeshift:60 episodic:56 parody:52 hetero:51 hype:51 mystery:51 social:51 tv:51 philosophy:49 gag:98
魔法禁书目录|supernatural:96 magic:92 scifi:89 nun:87 power:87 urbanfantasy:86 tsundere:80 urban:78 malelead:77 femharem:70 ai:63 kuudere:63 slapstick:61 gore:54 conspiracy:51 ensemble:51 hype:51 school:51 shounen:51 teencast:51 tv:51 sword:26 gag:66
赌博默示录|gamble:97 seinen:87 adultcast:86 malecast:84 cardbattle:83 slavery:83 classwar:81 malelead:78 survival:78 philosophy:77 crime:67 loop:65 psychosexual:54 duelmind:53 coldopen:51 tension:51 tv:51 food:39
恶魔人 Crybaby|supernatural:96 demon:93 psychosexual:89 bodyhorror:86 monsterboy:86 cosmichorror:85 shapeshift:85 curse:84 gore:84 urbanfantasy:83 nudity:81 malelead:80 henshin:79 philosophy:79 war:77 myth:76 hiphop:75 antihero:73 comingofage:71 athletics:70 drugs:67 revenge:65 guns:62 urban:62 meta:60 author:58 exp:54 unhinged:54 stylish:53 coldopen:51 hype:51 seinen:51 social:51 tragedy:51 tv:51
吊带袜天使|comedy:97 supernatural:95 angel:94 parody:90 femalelead:89 satire:89 episodic:86 gyaru:86 antihero:84 mixedmedia:84 psychosexual:83 henshin:81 twins:81 ghost:80 demon:79 god:79 monstergirl:76 surrealcomedy:76 aromantic:75 nudity:75 urbanfantasy:75 guns:74 unrequited:73 sword:70 chibi:68 hetero:67 sleaze:56 exp:54 unhinged:54 stylish:53 adultcast:51 hype:51 tv:51 gag:84
86 -不存在的战区-|classwar:94 scifi:93 war:92 military:91 proxybattle:89 dystopia:88 survival:85 ensemble:82 politics:81 femalelead:80 robot:79 realrobot:78 guns:76 malelead:75 philosophy:74 teencast:74 ai:70 achrono:69 cgi:63 unrequited:62 prog:59 coldopen:51 hype:51 seinen:51 social:51 tragedy:51 tv:51 pov:48 kuudere:43 nudity:30
间谍过家家|espionage:95 fakelove:95 comedy:94 iyashikei:94 supernatural:93 familylife:92 parenthood:89 foundfamily:88 adoption:82 assassin:82 foreign:78 conspiracy:77 femalelead:77 malelead:77 slapstick:77 crime:76 power:76 urban:76 school:74 shounen:74 ensemble:73 hetero:70 surrealcomedy:70 parody:67 episodic:66 unrequited:65 politics:64 wholesome:55 hype:51 teencast:51 tv:51 dailylife:87 gag:100
在下坂本，有何贵干？|comedy:96 iyashikei:96 surrealcomedy:90 school:86 cbdc:83 episodic:82 malelead:80 delinquent:73 teencast:66 comingofage:62 bullying:59 seinen:58 wholesome:55 unhinged:54 parody:52 shounen:51 tv:51 dailylife:93 gag:80
Fate 系列（含 Zero）|proxybattle:62 deathgame:54 myth:54 royale:54 duelmind:53 magic:53 coldopen:51 conspiracy:51 ensemble:51 fantasy:51 hist:51 hype:51 power:51 seinen:51 tragedy:51 tv:51
我的英雄学院|superhero:98 power:92 shounen:86 malelead:83 teencast:83 crime:81 school:80 urbanfantasy:77 ensemble:75 bullying:69 malecast:64 cultivation:60 competition:55 comedy:51 hype:51 travel:51 tv:51
男子高中生的日常|comedy:97 iyashikei:97 school:90 episodic:89 satire:87 slapstick:87 malecast:86 meta:85 cbdc:82 urban:77 malelead:76 shounen:76 ensemble:74 teencast:72 tomboy:56 wholesome:55 parody:52 tv:51 tanned:49 dailylife:100 gag:90
日常|comedy:97 iyashikei:96 surrealcomedy:91 slapstick:90 episodic:89 femalelead:84 school:84 ensemble:83 femalecast:82 teencast:82 cgdc:77 parody:76 achrono:75 robot:66 chibi:57 wrestling:57 drawing:55 football:55 exp:54 unhinged:54 shounen:52 tv:51 bodyhorror:50 lovetriangle:49 tsundere:49 dailylife:94 gag:100
拳愿阿修罗|wrestling:94 martial:93 ensemble:88 boxing:84 athletics:79 malelead:79 adultcast:77 malecast:77 revenge:64 shounen:64 bossrush:58 training:58 gore:56 competition:55 yandere:53 coldopen:51 hype:51 seinen:51 tv:51 gamble:49 hist:24
诚如神之所说|royale:96 malelead:93 supernatural:93 deathgame:89 survival:85 gore:83 god:82 shounen:74 school:70 bossrush:58 chase:56 puzzle:56 bodyhorror:51 coldopen:51 hype:51 seinen:51 social:51 teencast:51 tension:51 tv:51 nudity:48 tragedy:24
达尔文游戏|deathgame:95 royale:86 survival:86 yandere:84 power:83 malelead:80 ensemble:77 gang:73 shounen:71 urban:67 philosophy:62 gore:60 guns:59 martial:59 sword:55 hype:51 mystery:51 scifi:51 tension:51 tv:51 twins:51 samurai:50 nudity:24
见面5秒开始战斗|deathgame:95 supernatural:95 power:88 royale:88 malelead:79 urbanfantasy:77 conspiracy:62 cgi:60 magic:58 tsundere:55 hype:51 social:51 tv:51 urban:37 seinen:20
天空侵犯|survival:92 deathgame:91 royale:88 suicide:87 memmanip:85 femalelead:82 slapstick:78 bodyhorror:77 urban:77 guns:72 gore:69 ensemble:65 isekai:57 shounen:57 nudity:56 hype:51 mystery:51 sword:51 tv:51 maid:27 gag:73
未来日记|royale:95 deathgame:94 supernatural:93 yandere:93 mystery:92 survival:90 god:79 gore:77 crime:74 malelead:74 hetero:72 prophecy:71 urban:71 femalelead:69 shounen:69 urbanfantasy:68 terror:64 guns:58 cgi:57 orphan:56 slapstick:55 bisexual:54 bodyhorror:51 hype:51 philosophy:51 tension:51 tv:51 tanned:43 gag:63
惊爆游戏|royale:95 deathgame:92 survival:91 videogame:88 coastal:83 hikikomori:83 wild:82 bodyhorror:77 femalelead:77 hetero:77 seinen:71 gore:68 malelead:66 achrono:63 suicide:62 hype:51 philosophy:51 scifi:51 tv:51 nudity:47
国王游戏|supernatural:91 deathgame:89 survival:85 gore:79 royale:77 tragedy:77 surrealcomedy:71 school:68 urbanfantasy:67 malelead:62 tsundere:54 bodyhorror:51 mystery:51 social:51 tv:51
弹丸论破 动画|deathgame:95 mystery:95 royale:93 scifi:89 detective:88 survival:87 amnesia:80 school:75 ensemble:72 gore:70 teencast:67 gyaru:64 malelead:64 ai:63 yandere:62 tanned:61 kuudere:57 surrealcomedy:57 cgi:54 bodyhorror:51 philosophy:51 tension:51 tv:51 idol:50 otaku:50
学园默示录|zombie:99 pandemic:98 supernatural:93 survival:92 gore:84 femharem:79 ensemble:77 teencast:77 urbanfantasy:77 bodyhorror:75 malelead:75 nudity:75 guns:73 ojou:68 lovetriangle:67 hetero:64 sword:63 tsundere:62 sleaze:56 shounen:55 school:54 hype:51 military:51 social:51 tv:51 assassin:49 police:39 unrequited:37 femalelead:33
火星异种|alien:96 scifi:91 henshin:90 tragedy:88 gore:84 survival:84 animals:80 war:79 seinen:78 bodyhorror:75 space:71 adultcast:62 ensemble:62 malelead:62 hype:51 tv:51
东京喰种（漫画）|cannibalism:95 supernatural:94 mystery:92 urbanfantasy:82 gore:80 malelead:80 survival:79 dystopia:78 seinen:78 shapeshift:78 philosophy:76 comingofage:75 bodyhorror:74 experiment:73 police:73 cosmichorror:65 adultcast:63 kuudere:63 hetero:58 twins:58 myth:55 comic:51 hype:51
拳愿阿修罗 续|fullcgi:89 martial:89 ensemble:73 malelead:69 malecast:65 bossrush:58 training:58 power:56 competition:55 coldopen:51 gore:51 hype:51 seinen:51 tv:51
范马刃牙|martial:90 malecast:77 malelead:74 boxing:73 shounen:72 animals:67 surrealcomedy:62 bossrush:58 training:58 competition:55 unhinged:54 coldopen:51 gore:51 hype:51 seinen:51 tv:51 cgi:35 bodyhorror:24
刃牙道|samurai:87 martial:85 gore:84 sword:79 shounen:77 malelead:73 malecast:66 bossrush:58 training:58 competition:55 unhinged:54 coldopen:51 comic:51 hype:51 seinen:51 tv:51 ghost:17
剑风传奇|fantasy:93 supernatural:93 seinen:89 sword:88 medieval:87 war:86 malelead:84 gore:83 foundfamily:82 antihero:81 military:81 adultcast:80 demon:78 philosophy:76 revenge:74 politics:72 survival:67 malecast:65 dystopia:64 tanned:64 tomboy:64 tsundere:64 travel:63 classwar:62 comingofage:60 nudity:60 bodyhorror:51 hype:51 social:51 tv:51
无限之住人|sword:94 samurai:83 revenge:79 adultcast:77 hist:77 seinen:77 tragedy:77 ninja:63 bodyhorror:62 rape:57 malelead:56 hype:51 supernatural:51 travel:51 tv:51
噬谎者（漫画）|gamble:96 deathgame:92 adultcast:88 poker:88 malelead:86 seinen:86 crime:84 mafia:84 philosophy:84 martial:83 antihero:78 malecast:77 gore:70 terror:61 comic:51 hype:51 tension:51 lgbt:49 guns:47 alien:27
尸鬼|vampire:59 medicine:58 cult:56 psychosexual:54 rural:53 adultcast:51 coldopen:51 ensemble:51 gore:51 mystery:51 seinen:51 supernatural:51 tension:51 tragedy:51 tv:51
寒蝉鸣泣之时|denpa:96 supernatural:92 mystery:90 ensemble:89 timeloop:89 achrono:86 rural:85 tragedy:85 gore:81 chibi:74 shrine:73 malelead:70 myth:70 urbanfantasy:70 femalecast:68 club:65 teencast:65 police:63 surrealcomedy:62 hist:55 bodyhorror:51 philosophy:51 tension:51 tv:51 boardgame:47
斩·赤红之瞳！|assassin:93 politics:88 fantasy:86 shounen:86 henshin:82 crime:80 gore:80 sword:79 antihero:74 tsundere:74 power:73 malelead:70 kuudere:68 adultcast:66 kaiju:64 hetero:63 femharem:61 shapeshift:57 guns:56 nekomimi:53 bodyhorror:51 hype:51 philosophy:51 social:51 tension:51 travel:51 tv:51 kemono:50 lovetriangle:49 tomboy:48 demon:47
学园孤岛|iyashikei:97 postapoc:91 zombie:90 survival:89 club:88 school:87 femalecast:85 cgdc:81 femalelead:79 comingofage:78 achrono:72 ensemble:70 gore:70 teacher:70 seinen:63 animals:56 bodyhorror:51 mystery:51 philosophy:51 supernatural:51 tv:51 horti:48 nudity:47 cgi:40 dailylife:84
极黑的布伦希尔德|fantasy:83 gore:77 femharem:76 astro:68 femalecast:64 nudity:63 malelead:62 club:60 power:54 school:54 mystery:51 scifi:51 social:51 tv:51 urbanfantasy:24
妖精的旋律|supernatural:96 monstergirl:92 amnesia:90 fugitive:89 gore:87 power:86 urbanfantasy:84 anthropo:80 seinen:80 yandere:79 bodyhorror:77 revenge:77 coastal:76 femalelead:75 nudity:75 philosophy:75 experiment:73 interspecies:73 lovetriangle:73 femalecast:68 hetero:65 kemono:65 malelead:64 tsundere:64 military:60 sleaze:56 hype:51 social:51 tv:51
黑之契约者|mystery:92 power:90 noir:86 antihero:84 crime:83 assassin:82 triad:81 urban:80 conspiracy:78 terror:77 urbanfantasy:76 espionage:75 police:71 episodic:66 yakuza:64 kuudere:63 gore:62 malelead:56 hype:51 mafia:51 scifi:51 tv:51 detective:43
甲铁城的卡巴内瑞|zombie:98 steampunk:96 postapoc:91 trains:89 pandemic:88 guns:78 travel:77 femalelead:70 malelead:70 gore:69 hist:62 nudity:62 rotoscope:58 kaiju:56 agegap:51 bodyhorror:51 fantasy:51 hype:51 social:51 supernatural:51 tv:51 cgi:41
死囚乐园|prison:100 supernatural:94 survival:90 power:89 deathgame:83 gore:81 antihero:77 did:73 shounen:65 malelead:64 urbanfantasy:62 nudity:54 rehab:53 hype:51 scifi:51 social:51 tv:51 guns:50 tanned:49 experiment:35
地狱乐|supernatural:92 survival:90 mystery:89 ninja:87 samurai:83 sword:83 bodyhorror:81 religion:81 gore:80 royale:80 shounen:80 hist:74 travel:74 antihero:73 god:73 tragedy:73 cultivation:71 deathgame:71 nudity:70 adultcast:69 power:67 hetero:66 philosophy:64 martial:63 malecast:62 crime:60 hype:51 tv:51
虐杀器官|philosophy:91 terror:90 foreign:88 conspiracy:86 scifi:83 war:81 dystopia:80 military:80 antihero:77 politics:77 assassin:73 gore:73 guns:73 adultcast:62 hetero:62 malecast:62 malelead:62 urban:62 movie:52 hype:51 cyberpunk:28 fugitive:28 nudity:24
巨虫列岛|nudity:83 wild:82 rural:80 cgi:78 survival:78 gore:65 femalecast:64 ensemble:62 femalelead:62 teencast:62 sleaze:56 movie:52 bodyhorror:51 hype:51 mystery:51 social:51 tension:51 tomboy:48 bullying:47 surrealcomedy:45 seinen:12
大逃杀|chase:56 delinquent:55 deathgame:54 livefilm:54 royale:54 dystopia:53 lenFilm:53 crime:51 gore:51 seinen:51 survival:51 teencast:51 tension:51
全职猎人|fantasy:93 shounen:89 ensemble:86 cultivation:82 power:78 malelead:77 urbanfantasy:77 revenge:70 teencast:70 crime:66 malecast:66 assassin:62 travel:54 kuudere:53 hype:51 tv:51 food:28
钢之炼金术师 FA|alchemy:100 fantasy:89 military:88 war:87 shounen:84 necro:81 politics:81 malelead:80 philosophy:79 steampunk:79 comingofage:77 disability:77 ensemble:77 cyborg:76 power:74 revenge:72 travel:70 religion:69 orphan:65 malecast:64 slapstick:63 bodyhorror:60 urbanfantasy:58 kuudere:57 hype:51 social:51 tv:51 gag:67
反叛的鲁路修|scifi:94 power:89 war:89 realrobot:87 robot:82 classwar:81 military:79 politics:78 urbanfantasy:77 malelead:57 hype:51 social:51 tension:51 tv:51
王者天下|war:92 ancientchina:89 foreign:88 military:88 cgi:87 hist:86 comingofage:82 malecast:80 politics:80 sword:79 malelead:72 seinen:71 martial:63 hype:51 social:51 tv:51
排球少年!!|volleyball:100 club:90 malelead:86 malecast:84 ensemble:81 shounen:81 teencast:78 school:73 comingofage:69 fitness:66 antihero:62 competition:55 kuudere:55 comedy:51 social:51 tv:51
灌篮高手|basketball:100 iyashikei:95 shounen:86 school:81 club:80 edu:77 malecast:77 teencast:77 malelead:74 delinquent:69 ensemble:66 unrequited:65 competition:55 comedy:51 social:51 tv:51 coastal:50 dailylife:73
强风吹拂|athletics:98 malecast:86 fitness:85 malelead:84 club:81 ensemble:81 adultcast:79 rehab:77 college:75 cgi:61 cbdc:57 competition:55 social:51 tv:51 twins:51 trains:50 hetero:48 tanned:37 food:28
三月的狮子|shogi:97 rehab:92 boardgame:89 comingofage:89 iyashikei:89 brokenfamily:87 foundfamily:85 adoption:82 familylife:82 seinen:82 malelead:75 philosophy:70 adultcast:66 urban:62 food:53 unrequited:53 social:51 tv:51 school:45 club:37 baseball:18 dailylife:71
花牌情缘|karuta:100 iyashikei:93 josei:89 femalelead:83 club:80 lovetriangle:76 comingofage:74 school:69 unrequited:65 athletics:64 hetero:64 ensemble:62 teencast:62 competition:55 social:51 tv:51 tomboy:48 bullying:47 slapstick:46 cgi:45 dailylife:71
编舟记|writing:99 work:88 adultcast:86 malelead:80 philosophy:74 ol:73 edu:69 comingofage:67 office:65 ensemble:62 hetero:59 iyashikei:51 social:51 tv:51 meta:37 dailylife:56
白箱|comedy:94 drawing:92 work:92 iyashikei:91 adultcast:85 ol:85 otaku:85 edu:84 ensemble:81 femalelead:81 meta:81 femalecast:72 office:70 acting:68 comingofage:68 cgdc:66 urban:62 cars:53 social:51 tv:51 kuudere:41 teencast:33 dailylife:66
比宇宙更远的地方|travel:91 comingofage:89 ensemble:89 snow:89 femalecast:87 femalelead:85 foreign:83 foundfamily:83 wild:83 orphan:78 teencast:77 familylife:72 acting:70 edu:68 work:65 ships:64 konbini:63 cgdc:59 comedy:51 social:51 tv:51 school:43 cgi:25 mahjong:20
来自深渊|fantasy:93 survival:91 childcast:90 scifi:90 eco:89 cosmichorror:88 curse:87 dungeon:86 chibi:85 lostcivil:84 travel:84 ecohorror:80 philosophy:78 seinen:76 orphan:75 wild:75 femalelead:73 steampunk:69 anthropo:68 robot:67 malelead:64 food:59 nudity:54 bodyhorror:51 mystery:51 social:51 tv:51 school:50 crossdress:49
少女终末旅行|postapoc:96 iyashikei:95 lostcivil:94 scifi:89 philosophy:85 eco:84 episodic:83 travel:83 chibi:81 femalelead:81 survival:79 urban:79 femalecast:78 cgdc:75 military:70 tank:67 seinen:66 robot:62 snow:61 photo:56 kuudere:55 ai:54 tv:51 langbarrier:47 guns:46 cgi:45 dailylife:87
宝石之国|comingofage:92 fullcgi:92 cgi:91 anthropo:86 philosophy:86 femalecast:79 seinen:78 coastal:77 survival:75 sword:65 war:65 shapeshift:60 snow:60 mixedmedia:56 astro:55 fantasy:51 hype:51 mystery:51 social:51 tv:51 twins:44 work:39 slapstick:30
紫罗兰永恒花园|writing:100 rehab:95 iyashikei:92 tragedy:87 comingofage:84 femalelead:84 kuudere:81 orphan:81 war:80 work:79 disability:78 episodic:73 military:73 agegap:69 steampunk:69 philosophy:68 travel:67 hist:66 adultcast:64 hetero:62 foreign:61 trains:55 assassin:52 fantasy:51 social:51 tv:51 guns:47 dailylife:71
虫师|eco:95 iyashikei:95 fantasy:94 youkai:94 supernatural:90 myth:89 episodic:85 philosophy:84 rural:83 exorcism:82 travel:82 ecohorror:80 malelead:78 seinen:70 tragedy:70 wild:67 animals:65 hist:63 snow:62 urbanfantasy:62 coastal:57 adultcast:54 cult:53 mystery:51 tv:51 monstergirl:30 dailylife:81
夏目友人帐|adoption:95 iyashikei:95 youkai:94 malelead:86 cbdc:83 rural:83 brokenfamily:82 episodic:80 rehab:79 teencast:77 malecast:70 shapeshift:70 foundfamily:68 exorcism:67 orphan:65 school:62 friendship:55 len3:55 wholesome:55 comingofage:51 social:51 supernatural:51 tv:51 genderbend:44 dailylife:58
四月是你的谎言|classical:100 iyashikei:91 rehab:86 teencast:86 comingofage:84 femalelead:78 malelead:78 shounen:76 hetero:74 tsundere:73 philosophy:70 unrequited:70 school:67 slapstick:60 band:59 tomboy:55 social:51 tv:51 ancientchina:50 cgi:38 dailylife:64 gag:65
未闻花名|iyashikei:93 comingofage:89 hikikomori:84 rural:77 malelead:76 teencast:74 hetero:68 femalelead:65 kuudere:59 tsundere:54 social:51 supernatural:51 tv:51 bullying:45 dailylife:60
火影忍者|ninja:98 supernatural:94 comedy:90 shounen:89 comingofage:86 orphan:85 malelead:84 power:82 childcast:81 martial:80 foundfamily:79 ensemble:71 bullying:67 hetero:66 slapstick:66 unrequited:65 royale:61 teencast:60 travel:60 assassin:57 genderbend:54 school:54 fantasy:51 hype:51 social:51 tv:51 achrono:49 lovetriangle:49 gag:83
海贼王|pirate:100 comedy:93 travel:89 ensemble:88 shounen:88 prophecy:87 foundfamily:86 power:86 ships:85 malelead:80 conspiracy:79 slapstick:79 dystopia:77 fugitive:77 lostcivil:77 politics:77 war:77 monsterboy:74 crime:73 cyborg:73 sword:71 food:70 adultcast:66 antihero:66 fantasy:51 hype:51 social:51 tv:51 gag:88
死神|afterlife:96 supernatural:96 exorcism:91 sword:91 ghost:90 power:89 shounen:89 malelead:83 demon:81 urbanfantasy:78 philosophy:77 revisekai:74 ensemble:73 achrono:70 disability:67 kuudere:63 bodyhorror:62 langbarrier:62 school:62 ninja:61 isekai:59 tanned:56 timemanip:54 tomboy:53 hype:51 travel:51 tsundere:51 tv:51
银魂（正篇）|comedy:97 samurai:92 parody:90 scifi:90 ensemble:87 foundfamily:87 meta:85 slapstick:85 malelead:83 satire:83 surrealcomedy:83 alien:82 episodic:78 police:76 sword:76 shounen:75 sadism:74 hist:70 moped:69 ninja:68 adultcast:66 anthropo:65 space:65 homeless:64 crime:60 hype:51 social:51 tv:51 gag:100
七大罪|fantasy:95 supernatural:94 ensemble:89 spear:88 shounen:86 agegap:84 magic:84 demon:83 malelead:78 hetero:77 fairy:73 power:71 sword:70 antihero:68 bar:64 medieval:63 lovetriangle:61 animals:58 sleaze:56 revenge:55 comedy:51 hype:51 nudity:51 travel:51 tv:51
食戟之灵|food:96 malelead:82 school:80 shounen:80 teencast:80 nudity:78 tsundere:73 edu:69 tentacle:60 sleaze:56 comedy:51 tv:51 foundfamily:41 tanned:41 ensemble:24
交响诗篇|surf:91 eco:90 superrobot:90 cohabit:89 comingofage:85 foundfamily:83 politics:82 realrobot:82 philosophy:81 parenthood:79 femalelead:77 malelead:77 war:77 hetero:76 military:73 aviation:70 ensemble:69 cult:68 kuudere:67 adultcast:62 bullying:62 ships:60 guns:58 hype:51 scifi:51 social:51 travel:51 tv:51 unrequited:47
星空清理者|scifi:97 space:95 work:91 adultcast:89 iyashikei:89 philosophy:88 seinen:83 femalelead:77 politics:77 denpa:75 hetero:73 cult:68 ensemble:66 malelead:62 tanned:62 episodic:59 lovetriangle:58 social:51 tv:51 unrequited:27 dailylife:68
宇宙兄弟|space:96 scifi:92 work:91 seinen:86 adultcast:78 ensemble:77 malelead:77 astro:74 aviation:71 edu:69 agegap:65 foreign:56 comedy:51 iyashikei:51 tv:51 robot:36 cgi:33 dailylife:56
吹响吧！上低音号|band:100 iyashikei:96 classical:92 club:90 femalelead:86 comingofage:83 school:82 teencast:79 femalecast:78 ensemble:74 unrequited:60 social:51 tv:51 hetero:49 dailylife:74
平家物语|classiclit:98 politics:88 war:88 hist:86 philosophy:86 religion:80 samurai:78 military:76 orphan:70 femalelead:69 archery:68 timeskip:62 tomboy:60 social:51 supernatural:51 tv:51 adoption:50 ships:47 trans:22
药屋少女的呢喃|medicine:98 mystery:95 ancientchina:91 femalelead:90 drugs:89 detective:85 hist:83 politics:81 foreign:80 work:80 alchemy:77 adultcast:75 maid:74 hetero:73 aromantic:71 makeup:70 episodic:68 slavery:68 pregnancy:67 nekomimi:65 unrequited:65 edu:63 survival:63 food:61 social:51 tv:51
高达 铁血的奥尔芬斯|scifi:83 bl:71 len2:56 realrobot:56 military:54 war:52 coldopen:51 conspiracy:51 ensemble:51 hype:51 politics:51 social:51 teencast:51 tv:51 tragedy:45 spaceopera:34 robot:27 malelead:24 seinen:24
机动战士Z高达|scifi:96 space:93 spaceopera:93 war:91 military:89 politics:84 realrobot:83 femboy:79 ensemble:75 cbdc:73 familylife:73 power:70 malelead:65 guns:62 hetero:60 revenge:59 sword:57 antihero:56 adultcast:54 social:51 tv:51
闪光的哈萨维|terror:95 antihero:89 politics:87 realrobot:80 military:76 tragedy:70 adultcast:66 malelead:66 eco:58 movie:52 hype:51 scifi:51 social:51 cgi:25
超智游戏|baseball:95 gamble:89 philosophy:79 adultcast:75 athletics:75 malecast:75 seinen:75 antihero:74 blackmail:74 malelead:71 infoGap:58 competition:55 duelmind:53 coldopen:51 tension:51 tv:51
欺诈游戏|gamble:92 femalelead:82 adultcast:75 malelead:74 comingofage:67 seinen:66 ensemble:62 infoGap:58 twist:55 len1:54 deathgame:53 duelmind:53 live:53 coldopen:51 philosophy:51 social:51 tension:51 conspiracy:45
冰菓|mystery:96 iyashikei:95 club:92 detective:90 school:85 classiclit:79 teencast:79 malelead:78 comingofage:73 episodic:69 filmmaking:67 hetero:63 rural:63 otaku:54 cosplay:51 tv:51 shrine:49 tsundere:41 dailylife:92
心理测量者 第一季|scifi:94 detective:92 police:91 cyberpunk:90 crime:88 philosophy:82 adultcast:80 urban:80 femalelead:78 terror:78 guns:73 malelead:72 classwar:70 gore:68 robot:63 bodyhorror:61 tragedy:59 hype:51 tension:51 tv:51 politics:50 nudity:47
攻壳机动队 SAC|scifi:97 mystery:96 cyberpunk:93 police:89 robot:88 episodic:87 cyborg:86 politics:86 ai:85 philosophy:84 crime:80 work:80 detective:77 urban:77 military:75 seinen:72 femalelead:71 conspiracy:70 malecast:70 memmanip:69 realrobot:67 adultcast:66 guns:65 dystopia:64 ensemble:62 cgi:59 hype:51 tv:51
全部成为F|did:95 mystery:94 scifi:93 philosophy:88 adultcast:83 ai:82 fugitive:81 teacher:80 detective:79 crime:77 timeskip:62 college:52 social:51 tension:51 tv:51 prison:42
只有我不在的街道|ageregression:99 mystery:96 supernatural:94 timemanip:93 crime:87 timeskip:87 childcast:84 urbanfantasy:82 detective:81 snow:80 malelead:79 ensemble:74 power:74 seinen:72 teacher:72 school:71 revenge:68 rural:65 bullying:60 hetero:58 kuudere:52 philosophy:51 social:51 tension:51 tv:51 cgi:31
重启咲良田|scifi:96 supernatural:96 timemanip:96 mystery:95 fantasy:94 power:89 detective:88 philosophy:86 meta:82 urbanfantasy:80 femalelead:77 hetero:77 amnesia:68 kuudere:68 club:65 school:55 tv:51 tragedy:50
20世纪少年（漫画）|mystery:91 achrono:90 comingofage:90 cult:90 ensemble:90 scifi:89 seinen:89 conspiracy:86 timeskip:84 foundfamily:79 musical:76 malelead:75 detective:74 philosophy:70 hist:64 rockmusic:60 police:59 robot:59 cbdc:54 comic:51 social:51 tension:51 homeless:50 urban:50 nudity:45 foreign:40
乱步奇谭|mystery:96 crime:89 detective:84 classiclit:76 noir:66 malelead:62 teencast:62 femboy:61 philosophy:51 social:51 tv:51 surrealcomedy:50 bl:33 lgbt:29
神的记事本|hikikomori:96 mystery:96 crime:86 detective:82 yakuza:75 philosophy:74 malelead:69 episodic:62 gang:57 adultcast:51 coldopen:51 conspiracy:51 ensemble:51 seinen:51 teencast:51 tv:51 urban:51 noir:49
GOSICK|mystery:97 detective:92 crime:88 foreign:86 femalelead:82 hist:82 hetero:79 malelead:78 tsundere:76 bullying:62 guns:59 kuudere:58 lovetriangle:56 tomboy:56 school:55 trains:53 timeskip:52 social:51 tv:51 cult:30 shounen:24
天才麻将少女|mahjong:100 iyashikei:94 yuri:93 femalecast:85 seinen:84 femalelead:78 club:77 kuudere:74 cgdc:71 power:70 school:70 feet:68 lgbt:67 ensemble:66 teencast:62 ojou:61 competition:55 food:53 tv:51 boardgame:48 cgi:45 nudity:43 ghost:36 dailylife:79
境界触发者|alien:90 scifi:88 ensemble:78 shounen:78 urbanfantasy:77 royale:76 sword:76 guns:74 malecast:74 power:73 military:71 teencast:66 foundfamily:64 work:64 malelead:62 isekai:60 robot:56 school:53 hype:51 tv:51 fugitive:28
无头骑士异闻录|supernatural:95 mystery:92 gang:91 dullahan:88 urbanfantasy:86 urban:82 ensemble:81 delinquent:76 achrono:75 crime:70 femalelead:66 motorcycle:65 myth:65 school:62 yandere:62 seinen:58 malelead:57 otaku:52 hype:51 tv:51 antihero:50 hetero:31
古畑任三郎|len3:55 detective:53 duelmind:53 live:53 police:52 adultcast:51 coldopen:51 comedy:51 crime:51 episodic:51 mystery:51 tension:51
相棒|office:58 lenLong:56 friendship:55 detective:53 duelmind:53 live:53 police:52 adultcast:51 coldopen:51 crime:51 episodic:51 mystery:51 tension:51
神探夏洛克（前两季）|len2:56 dense:55 friendship:55 twist:55 detective:53 duelmind:53 live:53 police:52 adultcast:51 coldopen:51 conspiracy:51 mystery:51 tension:51
半泽直树|econ:63 morality:59 office:58 len2:56 friendship:55 live:53 work:53 revenge:52 adultcast:51 conspiracy:51 hype:51 politics:51 social:51 tension:51
Legal High|courtroom:62 len2:56 friendship:55 duelmind:53 live:53 work:53 satire:52 adultcast:51 comedy:51 episodic:51 tension:51
白色巨塔|morality:59 medicine:58 len2:56 duelmind:53 live:53 work:53 adultcast:51 philosophy:51 politics:51 social:51 tension:51 tragedy:51
诈欺猎人|con:63 len1:54 duelmind:53 live:53 police:52 revenge:52 adultcast:51 coldopen:51 crime:51 episodic:51 mystery:51 tension:51
赌博破戒录|gamble:97 seinen:87 adultcast:86 malecast:84 cardbattle:83 slavery:83 classwar:81 malelead:78 survival:78 philosophy:77 crime:67 tension:51 tv:51 food:39
斗牌传说|mahjong:100 gamble:98 noir:85 seinen:77 antihero:72 timeskip:69 yakuza:69 hist:67 crime:66 police:64 adultcast:62 malelead:62 competition:55 philosophy:51 tension:51 tv:51
Hellsing Ultimate|vampire:99 supernatural:94 gore:87 seinen:86 religion:85 war:84 foreign:83 urbanfantasy:83 adultcast:80 antihero:80 cannibalism:79 butler:78 military:78 monstergirl:78 monsterboy:74 urban:74 noir:73 guns:72 bodyhorror:71 malelead:67 femalelead:60 malecast:56 tomboy:55 hype:51 tv:51 kemono:50 slapstick:48
漂流武士|isekai:96 fantasy:94 war:89 kingdom:88 hist:87 samurai:85 malelead:83 elf:81 sword:79 gore:78 langbarrier:76 antihero:75 seinen:75 adultcast:74 malecast:72 archery:61 guns:60 magic:59 comedy:51 hype:51 travel:51 tv:51 aviation:45 dragon:42 cgi:39 deathgame:27
忍杀|ninja:98 meta:94 parody:94 surrealcomedy:91 scifi:90 satire:74 revenge:72 yakuza:69 cyberpunk:65 oiran:59 hype:51 tv:51 henshin:29 urbanfantasy:12 gag:74
阿松|cbdc:98 iyashikei:97 comedy:94 familylife:91 surrealcomedy:90 episodic:87 twins:84 hikikomori:82 slapstick:79 malecast:73 malelead:67 parody:67 satire:64 otaku:63 adultcast:60 femboy:55 meta:55 nekomimi:54 tv:51 dailylife:91 gag:100
游戏三人娘|iyashikei:96 comedy:95 slapstick:91 surrealcomedy:90 femalecast:88 femalelead:88 club:86 teencast:86 cgdc:81 episodic:80 school:80 parody:77 seinen:69 meta:56 tv:51 ojou:50 gyaru:48 makeup:36 dailylife:100 gag:100
凉宫春日的忧郁|supernatural:96 iyashikei:95 scifi:94 comedy:93 achrono:92 club:92 urbanfantasy:87 timemanip:86 school:85 teencast:84 alien:80 meta:78 philosophy:73 malelead:71 parody:71 magic:69 otaku:67 femalelead:65 tsundere:64 kuudere:60 filmmaking:58 ensemble:56 mystery:51 tv:51 maid:48 episodic:47 baseball:44 unrequited:40 dailylife:84 gag:69
幸运星|iyashikei:97 cgdc:95 comedy:95 otaku:90 femalecast:89 femalelead:89 parody:85 ensemble:83 school:83 teencast:83 meta:81 episodic:80 comingofage:75 videogame:71 twins:69 philosophy:65 cheer:57 tsundere:56 kuudere:53 tv:51 ojou:49 shrine:43 shounen:42 baseball:34 mixedmedia:31 dailylife:94 gag:70
阿滋漫画大王|iyashikei:97 comedy:95 episodic:90 femalecast:89 school:89 slapstick:85 cgdc:84 surrealcomedy:80 ensemble:79 femalelead:78 teencast:78 comingofage:77 teacher:71 tomboy:66 shounen:55 tv:51 kuudere:50 unrequited:37 dailylife:96 gag:100
星际牛仔|scifi:95 space:92 crime:87 episodic:85 adultcast:82 ensemble:82 noir:82 antihero:81 cyberpunk:80 philosophy:80 travel:80 foundfamily:79 guns:78 malelead:77 cowboy:76 cyborg:74 terror:74 femalelead:72 work:69 gamble:67 martial:67 tomboy:67 yakuza:62 drugs:60 police:59 hype:51 social:51 tv:51
混沌武士|samurai:92 travel:92 sword:89 assassin:86 rural:86 hiphop:85 orphan:80 martial:79 hist:78 episodic:77 femalelead:77 shounen:77 adultcast:74 malelead:73 antihero:72 gore:70 kuudere:63 ninja:60 tanned:60 drugs:58 religion:58 yakuza:58 comedy:51 hype:51 politics:51 tv:51
玲音|denpa:95 scifi:95 philosophy:89 ai:85 cyberpunk:84 femalelead:82 conspiracy:76 suicide:76 religion:73 meta:70 amnesia:67 urban:67 femalecast:64 pov:60 drugs:52 mystery:51 social:51 supernatural:51 tv:51 trains:50 school:41 zombie:36 bullying:27
新世纪福音战士|superrobot:93 angel:90 philosophy:90 kaiju:86 denpa:85 postapoc:85 comingofage:84 dystopia:84 psychosexual:81 alien:80 teencast:79 conspiracy:77 malelead:77 religion:77 brokenfamily:76 military:73 kuudere:69 tsundere:69 politics:65 trains:65 espionage:63 gore:61 foundfamily:59 realrobot:56 hype:51 mystery:51 scifi:51 social:51 tv:51
机动战舰抚子号|scifi:96 comedy:94 space:94 lovetriangle:84 parody:81 ensemble:77 realrobot:76 femharem:74 meta:73 otaku:72 spaceopera:72 adultcast:62 food:58 hetero:51 hype:51 tv:51 kuudere:41 gag:70
死亡代理人|scifi:96 postapoc:93 mystery:91 philosophy:89 dystopia:88 cyberpunk:87 amnesia:86 robot:85 ai:81 adultcast:80 conspiracy:80 fugitive:79 noir:79 femalelead:74 travel:74 detective:72 pandemic:72 malelead:70 denpa:68 kuudere:56 police:55 tv:51 guns:49 comingofage:46
兽娘动物园|iyashikei:94 kemono:94 fullcgi:92 animals:88 femalecast:86 cgdc:84 wild:82 cgi:78 edu:78 femalelead:76 yuri:71 travel:62 kids:53 comedy:51 fantasy:51 tv:51 desert:42
Level E|alien:95 comedy:94 scifi:93 mermaid:88 superhero:84 henshin:82 space:81 meta:78 episodic:77 power:77 surrealcomedy:76 baseball:72 shapeshift:70 parody:68 shounen:66 tv:51 amnesia:30 gag:82
幽游白书|supernatural:96 demon:92 shounen:86 delinquent:82 urbanfantasy:82 malecast:77 power:73 martial:67 terror:60 comedy:51 hype:51 travel:51 tv:51 school:24
岸边露伴一动不动|supernatural:96 power:89 fitness:85 urbanfantasy:82 episodic:78 bodyhorror:77 adultcast:73 malelead:73 gore:62 malecast:61 shounen:61 author:58 puzzle:56 coldopen:51 mystery:51 seinen:51 tv:51
恶魔城|vampire:59 religion:56 len3:55 westanim:54 demon:53 martial:52 adultcast:51 coldopen:51 conspiracy:51 fantasy:51 gore:51 hist:51 hype:51 tragedy:51
万神殿|anthology:85 nearfuture:58 virtualworld:58 len2:56 puzzle:56 ai:55 dense:55 cyberpunk:54 westanim:54 adultcast:51 conspiracy:51 fantasy:51 scifi:51 teencast:51 tension:51 tragedy:51
爱、死亡与机器人|anthology:58 mixedmedia:57 len3:55 cyberpunk:54 exp:54 westanim:54 stylish:53 bodyhorror:51 cgi:51 coldopen:51 gore:51 scifi:51
马男波杰克|depression:65 lenLong:56 animals:54 anthropo:54 westanim:54 satire:52 adultcast:51 coldopen:51 comedy:51 episodic:51 philosophy:51 social:51
探险活宝|fantasy:83 kids:59 lenLong:56 friendship:55 postapoc:55 wholesome:55 exp:54 westanim:54 comingofage:51 episodic:51 surrealcomedy:51 travel:51 timemanip:30 isekai:29
花园墙外|fairy:62 lenShort:61 kids:56 friendship:55 wholesome:55 len1:54 westanim:54 comingofage:51 fantasy:51 mystery:51 supernatural:51 surrealcomedy:51
重力瀑布|twins:57 kids:56 len2:56 wholesome:55 westanim:54 satire:52 comedy:51 comingofage:51 conspiracy:51 episodic:51 mystery:51 supernatural:51
蝙蝠侠动画系列|superhero:58 mafia:57 len3:55 noir:55 westanim:54 detective:53 adultcast:51 coldopen:51 conspiracy:51 crime:51 episodic:51 tension:51 urban:51
一起一起这里那里|comedy:95 iyashikei:94 romance:92 slapstick:85 nekomimi:83 school:80 tsundere:73 seinen:70 kuudere:67 femalelead:62 hetero:62 malelead:62 cbdc:56 cgdc:55 wholesome:55 episodic:51 shounen:51 teencast:51 tv:51 femharem:50 dailylife:65 gag:90
请问您今天要来点兔子吗？|cgdc:95 iyashikei:95 femalecast:87 maid:85 seinen:83 femalelead:82 work:81 foreign:80 childcast:79 teencast:78 tsundere:70 episodic:66 kuudere:63 nudity:62 tv:51 dailylife:81
摇曳露营△|iyashikei:93 cgdc:91 femalecast:85 femalelead:83 rural:79 edu:78 food:77 teencast:73 club:71 travel:70 kuudere:68 seinen:67 episodic:66 moped:64 comedy:51 tv:51 yuri:50 cycle:48 school:45 animals:40 dailylife:98
悠哉日常大王|iyashikei:97 cgdc:94 rural:92 femalecast:87 femalelead:87 childcast:86 episodic:80 ensemble:75 comingofage:74 agri:72 school:71 achrono:64 seinen:59 tomboy:56 tv:51 kuudere:44 horti:34 wild:29 dailylife:97
飞翔的魔女|witch:97 iyashikei:95 supernatural:90 rural:87 femalelead:82 magic:82 familylife:79 episodic:77 agri:71 urbanfantasy:69 femalecast:68 food:66 teencast:62 tanned:60 tv:51 ghost:50 shounen:38 dailylife:80
干物妹！小埋|iyashikei:93 otaku:92 comedy:91 chibi:82 cgdc:80 familylife:77 femalelead:76 femalecast:75 urban:69 disability:67 ensemble:67 parody:67 school:64 food:59 seinen:59 tv:51 dailylife:79 gag:68
轻音少女|iyashikei:97 band:96 cgdc:94 club:92 comedy:92 femalecast:89 rockmusic:89 femalelead:86 school:83 teencast:82 episodic:79 comingofage:72 seinen:72 ensemble:71 slapstick:71 food:70 tomboy:59 tsundere:56 tv:51 dailylife:100 gag:85
玉子市场|comedy:93 iyashikei:93 cgdc:92 femalelead:83 food:83 episodic:79 familylife:78 comingofage:77 surrealcomedy:77 badminton:76 anthropo:75 animals:73 femalecast:72 ensemble:70 teencast:69 hetero:65 tsundere:64 club:62 urban:59 tanned:58 school:57 tv:51 kuudere:39 dailylife:100 gag:78
中二病也要谈恋爱！|chuuni:100 iyashikei:94 comedy:91 comingofage:82 teencast:80 club:77 school:77 hetero:75 slapstick:73 femalelead:65 malelead:65 parody:53 social:51 tv:51 cgi:38 shounen:31 dailylife:72 gag:89
我的青春恋爱物语果然有问题|iyashikei:95 club:92 comedy:92 school:89 teencast:89 malelead:87 philosophy:86 antihero:83 lovetriangle:80 hetero:77 hikikomori:77 kuudere:72 meta:69 satire:69 tsundere:64 bullying:63 femharem:61 chuuni:58 episodic:55 bisexual:54 harem:54 social:51 tv:51 tennis:49 dailylife:86
笨蛋、测验、召唤兽|harem:63 cbdc:56 otaku:56 romance:56 parody:52 slapstick:52 comedy:51 ensemble:51 episodic:51 hype:51 school:51 shounen:51 teencast:51 tv:51
学生会的一己之见|comedy:94 parody:92 school:87 femharem:86 otaku:85 femalecast:80 teencast:77 malelead:76 club:71 meta:70 videogame:69 tomboy:66 hetero:58 bullying:57 cosplay:57 surrealcomedy:56 tv:51 ojou:50 lgbt:49 gag:81
摇曳百合|iyashikei:96 cgdc:95 comedy:95 femalecast:92 yuri:89 club:83 lovetriangle:81 meta:81 school:80 femalelead:79 surrealcomedy:79 slapstick:78 episodic:77 tsundere:76 teencast:72 lgbt:69 twins:61 kuudere:58 tv:51 dailylife:100 gag:98
别对映像研出手！|drawing:98 iyashikei:95 club:92 comedy:91 teencast:89 femalecast:84 otaku:81 femalelead:80 urban:77 edu:75 filmmaking:75 cgdc:72 surrealcomedy:70 comingofage:69 tanned:67 urbanfantasy:67 seinen:62 ensemble:61 tomboy:58 meta:55 travel:51 tv:51 dailylife:77 gag:76
四叠半神话大系|college:95 comedy:95 altu:91 comingofage:88 surrealcomedy:86 philosophy:85 hikikomori:84 timemanip:82 club:81 malelead:81 adultcast:80 episodic:80 mixedmedia:77 cult:76 meta:72 hetero:69 satire:67 ensemble:65 proxybattle:58 cowboy:55 cycle:55 tennis:53 mystery:51 myth:51 tv:51 god:45 lgbt:40 gag:80
乒乓|pingpong:100 comingofage:89 malecast:84 malelead:83 seinen:83 philosophy:82 rotoscope:81 club:80 teencast:75 ensemble:73 teacher:70 school:64 langbarrier:63 coastal:55 competition:55 bullying:53 cgi:51 social:51 tv:51 timeskip:49 delinquent:46 flash:38 videogame:31
海马|amnesia:96 bodyswap:96 memmanip:95 scifi:94 dystopia:93 mystery:86 philosophy:85 space:84 genderbend:79 cyberpunk:74 tragedy:72 fugitive:70 terror:68 bodyhorror:67 postapoc:66 cosmichorror:65 psychosexual:65 episodic:61 alien:59 malelead:54 classwar:53 hetero:51 travel:51 tv:51 crime:45 childcast:36 drugs:35 denpa:29
兽爪|supernatural:95 fugitive:86 adultcast:85 bodyhorror:84 demon:83 hetero:81 monstergirl:81 shapeshift:81 psychosexual:80 gore:77 urbanfantasy:77 samurai:76 nudity:74 conspiracy:73 femalelead:70 malelead:70 denpa:67 surrealcomedy:67 unrequited:65 lovetriangle:64 slapstick:57 sword:53 hype:51 tv:51 mixedmedia:31 gag:77
春宵苦短，少女前进吧！|comedy:96 surrealcomedy:88 adultcast:85 femalelead:84 philosophy:83 bar:77 lgbt:77 comingofage:73 college:70 hetero:64 author:58 romance:56 exp:54 unhinged:54 lenFilm:53 stylish:53 movie:52 urban:51 trains:43 gag:80
心灵游戏|afterlife:62 yakuza:57 chase:56 denpa:56 dense:55 exp:54 lenFilm:53 stylish:53 movie:52 comingofage:51 malelead:51 philosophy:51 surrealcomedy:51
红辣椒|fantasy:93 mystery:91 scifi:90 denpa:83 femalelead:82 adultcast:81 philosophy:81 myth:78 terror:72 detective:70 cyberpunk:65 police:58 movie:52 tension:51 malecast:45 nudity:45 tragedy:35
未麻的部屋|acting:95 idol:92 femalelead:87 filmmaking:84 modeling:84 adultcast:80 work:79 philosophy:74 tragedy:74 nudity:65 noir:63 feet:60 movie:52 bodyhorror:51 social:51 tension:51
千年女优|acting:99 biopic:98 fantasy:83 filmmaking:82 hist:82 meta:81 adultcast:80 femalelead:80 timeskip:80 work:79 unrequited:75 hetero:73 war:65 comingofage:56 snow:55 fugitive:53 classwar:52 movie:52 social:51 denpa:49 agegap:45 sword:44 isekai:29 trains:29
东京教父|homeless:98 brokenfamily:95 snow:92 comedy:91 foundfamily:91 familylife:88 trans:86 urban:86 adultcast:78 classwar:78 lgbt:74 malelead:74 rotoscope:72 delinquent:70 surrealcomedy:69 ensemble:64 femalelead:62 langbarrier:59 movie:52 tanned:52 social:51 travel:51 nudity:45 yakuza:43 gag:76
阿基拉|scifi:96 supernatural:95 cyberpunk:94 postapoc:93 dystopia:90 prophecy:86 power:85 urban:85 motorcycle:82 malelead:81 malecast:80 gang:77 seinen:76 urbanfantasy:75 antihero:74 conspiracy:71 gore:70 military:70 philosophy:66 orphan:65 crime:64 guns:62 politics:55 movie:52 myth:52 bodyhorror:51 hype:51 travel:51 nudity:39
蒸汽男孩|steampunk:98 military:94 hist:89 ojou:88 fugitive:81 foreign:79 malelead:78 comingofage:62 family:56 exp:54 lenFilm:53 stylish:53 movie:52 hype:51 power:51 scifi:51 social:51 teencast:51 travel:51
天使之卵|fantasy:93 lostcivil:93 religion:90 dystopia:89 postapoc:88 philosophy:87 myth:86 tragedy:83 angel:80 femalelead:72 nodialogue:72 fairytale:63 survival:63 urbanfantasy:63 bodyhorror:62 foreign:61 movie:52 social:51 tank:49
攻壳机动队 1995|scifi:98 ai:93 cyberpunk:93 cyborg:89 philosophy:88 robot:85 urban:84 police:83 seinen:82 adultcast:79 femalelead:79 noir:79 malecast:77 dystopia:74 espionage:71 crime:69 guns:66 nudity:66 gore:60 movie:52 hype:51 cgi:45
BLAME!|fullcgi:94 scifi:93 postapoc:91 cyborg:83 seinen:77 cosmichorror:76 cyberpunk:75 survival:75 gore:73 ai:66 robot:65 malelead:64 guns:58 movie:52 bodyhorror:51 hype:51 philosophy:51 social:51
希德尼娅的骑士|scifi:93 fullcgi:92 space:91 cosmichorror:88 realrobot:85 postapoc:82 survival:81 military:79 philosophy:75 alien:73 femharem:72 cgi:71 malelead:71 seinen:69 hetero:67 nudity:67 tragedy:66 robot:55 fantasy:51 hype:51 tv:51
恶童|supernatural:93 gang:92 foundfamily:91 comingofage:87 childcast:85 orphan:85 crime:83 urban:82 parkour:79 malecast:78 urbanfantasy:78 yakuza:78 acrobat:74 homeless:74 malelead:74 seinen:73 philosophy:69 fugitive:66 movie:52 cars:51 hype:51 conspiracy:48 guns:38 nudity:35
蓦然回首|drawing:99 femalelead:89 iyashikei:89 autobio:87 comingofage:87 femalecast:81 meta:80 hikikomori:79 rotoscope:77 work:77 philosophy:72 rehab:71 otaku:61 school:60 movie:52 rural:52 social:51 dailylife:65
再见绘梨（漫画）|filmmaking:98 pov:97 meta:90 acting:87 comingofage:85 malelead:81 femalelead:77 familylife:68 school:64 teencast:64 disability:55 comic:51 philosophy:51 social:51 shounen:45
普罗米亚|scifi:92 superrobot:92 robot:87 malelead:80 adultcast:78 power:78 cgi:75 classwar:75 politics:75 satire:75 terror:74 urban:74 lgbt:67 postapoc:67 motorcycle:65 dystopia:64 philosophy:62 realrobot:56 dragon:54 movie:52 hype:51 ai:49 bl:39
REDLINE|cars:97 scifi:94 adultcast:80 cyberpunk:80 space:80 alien:79 cyborg:79 malelead:79 motorcycle:71 femalelead:70 gamble:70 hetero:70 mafia:69 crime:68 robot:67 anthropo:57 competition:55 politics:55 movie:52 hype:51 malecast:47 nudity:45 idol:32
天元突破 剧场版|superrobot:98 comingofage:88 foundfamily:86 dystopia:83 malelead:83 war:77 travel:76 timeskip:74 philosophy:73 anthropo:72 desert:71 henshin:70 hetero:70 mixedmedia:69 adultcast:67 classwar:67 animals:62 military:62 guns:60 urban:58 realrobot:56 movie:52 aviation:51 comedy:51 hype:51 scifi:51 social:51 sword:44 cgi:42
斩服少女 OVA|comedy:95 henshin:93 femalelead:89 classwar:85 revenge:85 ojou:83 tomboy:83 dystopia:82 nudity:82 parody:82 surrealcomedy:81 power:79 comingofage:77 cosmichorror:74 cult:74 orphan:73 psychosexual:73 school:73 teencast:73 foundfamily:72 military:71 bullying:68 tsundere:68 meta:67 sleaze:56 hype:51 tv:51 gag:85
吊带袜天使 新作|comedy:97 angel:96 supernatural:94 twins:91 femalelead:90 parody:90 surrealcomedy:87 antihero:86 episodic:86 demon:85 chibi:81 sword:79 mixedmedia:78 nudity:78 guns:76 familylife:75 ghost:71 psychosexual:70 henshin:69 stopmotion:69 urbanfantasy:67 unrequited:65 monstergirl:61 sleaze:56 urban:56 hype:51 tv:51 crossdress:41 amfootball:38 gag:87
千与千寻|fantasy:95 supernatural:93 youkai:91 curse:85 femalelead:85 comingofage:84 isekai:80 magic:79 myth:79 work:78 inn:76 urbanfantasy:74 witch:74 god:72 dragon:68 memmanip:65 anthropo:62 childcast:61 travel:61 trains:56 movie:52 social:51
幽灵公主|fantasy:95 animals:90 myth:90 exiled:89 war:86 philosophy:85 god:82 rural:78 curse:75 wild:75 demon:74 revenge:72 femalelead:70 archery:69 hist:68 guns:67 malelead:67 samurai:67 adultcast:65 disability:64 urbanfantasy:64 travel:62 tomboy:59 bodyhorror:56 movie:52 hype:51 social:51
风之谷|eco:94 lostcivil:93 postapoc:91 femalelead:86 philosophy:85 aviation:82 ecohorror:82 war:81 horti:72 kaiju:72 military:70 adultcast:67 dystopia:64 survival:63 cosmichorror:58 tank:56 movie:52 fantasy:51 guns:51 hype:51 scifi:51 social:51 politics:50 travel:49 orphan:47 cult:46 elderlylead:23 nudity:19
天空之城|lostcivil:94 exiled:89 pirate:89 scifi:89 steampunk:87 aviation:85 eco:84 fugitive:82 femalelead:77 adultcast:70 military:70 travel:67 malelead:66 robot:62 hetero:58 guns:54 malecast:52 movie:52 fantasy:51 trains:47
龙猫|iyashikei:95 childcast:92 fantasy:92 supernatural:92 familylife:89 youkai:87 rural:86 wild:82 femalelead:77 urbanfantasy:73 kids:71 eco:66 god:65 horti:54 movie:52 travel:51 femalecast:46 dailylife:64
魔女宅急便|witch:98 fantasy:95 iyashikei:92 comingofage:89 urbanfantasy:84 coastal:83 kids:82 femalelead:81 magic:81 femalecast:80 work:79 urban:73 aviation:68 adultcast:67 animals:65 travel:60 drawing:59 movie:52 social:51 motorcycle:44 pregnancy:33 dailylife:60
红猪|aviation:95 anthropo:90 foreign:89 hist:86 agegap:84 coastal:83 pirate:79 philosophy:77 travel:77 adultcast:75 malelead:75 hetero:74 fugitive:72 military:72 fairytale:71 war:67 malecast:57 guns:56 movie:52 comedy:51 hype:51 social:51 interspecies:35
哈尔的移动城堡|fantasy:92 magic:90 elderlylead:87 witch:85 steampunk:83 femalelead:80 foundfamily:76 war:74 curse:73 fairytale:73 shapeshift:70 agegap:69 disability:68 hetero:65 travel:59 movie:52 maid:51 rural:51 social:51 politics:47 aviation:45 demon:43 cgi:38 comingofage:12
悬崖上的金鱼姬|coastal:98 fantasy:94 childcast:86 kids:85 eco:84 anthropo:80 rural:79 magic:77 swim:77 urbanfantasy:77 familylife:75 malelead:74 femalelead:70 mermaid:70 ships:69 god:62 chibi:54 movie:52 travel:51
起风了|aviation:99 biopic:96 hist:90 work:89 malelead:82 timeskip:81 war:80 marriage:74 adultcast:72 disaster:70 hetero:69 foreign:60 drawing:56 movie:52 social:51 trains:42
你想活出怎样的人生|fairytale:96 autobio:86 animals:85 comingofage:83 anthropo:81 adoption:74 malelead:72 orphan:65 hist:62 rural:62 pregnancy:58 movie:52 fantasy:51 social:51 supernatural:51 travel:51 war:48 familylife:47 cgi:45 archery:44 bullying:33
你的名字。|bodyswap:99 supernatural:94 memmanip:84 urbanfantasy:81 comingofage:79 genderbend:79 eco:76 myth:73 rural:73 urban:71 hetero:70 malelead:70 teencast:70 altu:67 timeloop:60 shrine:59 trains:57 romance:56 wholesome:55 femalelead:54 lenFilm:53 stylish:53 movie:52 mystery:51 social:51 tragedy:51 school:49
天气之子|iyashikei:95 supernatural:94 urbanfantasy:89 eco:88 prophecy:86 urban:86 femalelead:81 malelead:80 familylife:79 foundfamily:79 comingofage:77 hetero:74 magic:74 restaurant:74 god:69 work:69 guns:59 myth:59 brokenfamily:55 movie:52 social:51 dailylife:65
铃芽之旅|fantasy:96 supernatural:95 urbanfantasy:92 femalelead:88 travel:86 comingofage:80 magic:80 disaster:79 orphan:75 agegap:71 god:71 familylife:70 animals:67 eco:66 parenthood:64 foundfamily:62 movie:52 mystery:51 hetero:47 cgi:45
秒速5厘米|iyashikei:88 comingofage:86 hetero:86 timeskip:82 denpa:75 travel:75 trains:74 malelead:69 femalelead:67 surf:62 school:55 movie:52 social:51 archery:48 moped:46 dailylife:62
言叶之庭|iyashikei:91 comingofage:85 hetero:77 malelead:76 drawing:72 urban:67 school:59 cgi:58 romance:56 slowburn:56 wholesome:55 lenFilm:53 stylish:53 movie:52 psychosexual:52 philosophy:51 social:51 teencast:51 dailylife:66
声之形|disability:95 langbarrier:94 rehab:94 bullying:92 iyashikei:91 comingofage:83 malelead:77 teencast:75 timeskip:75 pov:73 photo:72 school:72 hetero:69 femalelead:64 philosophy:59 movie:52 social:51 urban:50 dailylife:67
夏日大作战|virtualworld:93 familylife:89 scifi:88 ensemble:81 rural:77 malelead:72 cardbattle:70 femalelead:70 cgi:67 comingofage:64 fakelove:60 altu:59 robot:56 hetero:55 kemono:55 tanned:54 movie:52 comedy:51 hype:51 social:51 work:48 baseball:45 war:42 anthropo:38
狼的孩子雨和雪|parenthood:100 werewolf:98 familylife:93 iyashikei:92 fantasy:91 shapeshift:86 comingofage:83 eco:82 femalelead:80 rural:80 kemono:77 philosophy:77 animals:74 myth:73 snow:68 agri:66 interspecies:64 urban:58 urbanfantasy:58 school:56 hetero:54 malelead:52 movie:52 social:51 dailylife:74
怪物之子|fantasy:95 supernatural:93 comingofage:87 malelead:86 urbanfantasy:86 martial:83 animalcast:81 isekai:80 foundfamily:79 cultivation:75 anthropo:73 timeskip:72 orphan:71 brokenfamily:70 adoption:67 familylife:65 kemono:65 sword:65 god:63 youkai:55 movie:52 comedy:51 hype:51 social:51 travel:51 philosophy:50 bullying:49 cgi:37
穿越时空的少女|timemanip:98 scifi:97 comingofage:88 romance:88 femalelead:86 hetero:78 school:75 tomboy:67 teencast:66 lovetriangle:60 timeloop:60 baseball:56 cbdc:56 wholesome:55 lenFilm:53 movie:52 mystery:51 social:51 tragedy:51
未来的未来|fantasy:95 familylife:94 timemanip:86 urbanfantasy:84 iyashikei:83 comingofage:76 parenthood:63 malelead:62 trains:61 cgi:55 movie:52 comedy:51 social:51 travel:51 animals:27 urban:24 pregnancy:21 dailylife:62
攻壳机动队2 无罪|scifi:96 cyberpunk:93 philosophy:92 police:87 ai:83 robot:81 cgi:80 photo:80 malelead:78 seinen:78 adultcast:77 malecast:77 cyborg:75 guns:73 noir:71 urban:70 martial:63 femalelead:62 movie:52 hype:51 kuudere:46 military:45 religion:40 ships:31
机动警察 剧场版2|realrobot:56 slowburn:56 duelmind:53 lenFilm:53 military:52 movie:52 police:52 adultcast:51 coldopen:51 conspiracy:51 politics:51 tension:51
老人Z|scifi:98 ai:93 comedy:93 cyberpunk:93 robot:88 adultcast:84 rehab:84 realrobot:80 satire:80 elderlylead:73 military:65 femalelead:62 malelead:62 college:59 politics:54 urbanfantasy:54 movie:52 hype:51 social:51
MEMORIES|anthology:96 scifi:94 steampunk:92 dystopia:81 cyberpunk:80 space:80 seinen:77 military:76 malecast:73 war:73 adultcast:69 malelead:69 work:68 episodic:67 guns:62 moped:60 movie:52 bodyhorror:51 comedy:51 mystery:51 philosophy:51 social:51 travel:51 tank:34
大都会|scifi:96 robot:91 dystopia:88 ai:85 fugitive:83 classwar:81 detective:81 urban:78 femalelead:77 politics:77 cyberpunk:71 police:67 terror:66 crime:62 guns:62 malelead:62 foreign:61 movie:52 hetero:51 social:51 travel:51 cgi:50 philosophy:24
夏日幽灵|supernatural:95 ghost:93 comingofage:84 afterlife:83 urbanfantasy:77 teencast:75 femalelead:73 foundfamily:73 malelead:72 suicide:70 bullying:66 movie:52 social:51 hetero:42
企鹅公路|iyashikei:91 kids:91 comingofage:88 animals:85 childcast:83 malelead:79 philosophy:77 eco:75 rural:67 school:66 swim:54 movie:52 mystery:51 scifi:51 social:51 bullying:50 cgi:50 femalelead:24 dailylife:66
海兽之子|childcast:92 philosophy:87 coastal:83 cosmichorror:81 eco:80 animals:79 space:78 swim:78 femalelead:74 myth:68 comingofage:62 ships:56 seinen:54 bullying:52 handball:52 movie:52 mystery:51 social:51 supernatural:51 cgi:50 astro:45 urban:45 monsterboy:44 school:38 amnesia:35
鹿王|pandemic:92 fugitive:89 adoption:87 slavery:84 wild:82 medicine:80 orphan:80 foundfamily:79 malelead:77 politics:75 war:73 tragedy:62 movie:52 fantasy:51 hype:51 social:51 travel:51 agri:43
言叶之庭 短篇|iyashikei:91 comingofage:85 hetero:77 malelead:76 drawing:72 urban:67 lenShort:61 school:59 cgi:58 romance:56 slowburn:56 wholesome:55 stylish:53 movie:52 psychosexual:52 philosophy:51 social:51 teencast:51 dailylife:66
海贼王（漫画）|pirate:100 prophecy:94 comedy:93 fantasy:91 foundfamily:91 travel:90 shounen:87 ensemble:86 ships:85 power:83 fugitive:82 terror:80 malelead:79 lostcivil:78 politics:78 conspiracy:77 crime:77 military:77 slapstick:77 slavery:76 war:76 myth:72 adultcast:70 malecast:69 sword:68 comic:51 hype:51 gag:87
进击的巨人（漫画）|fantasy:93 dystopia:91 kaiju:90 military:86 philosophy:86 shapeshift:86 survival:85 tragedy:85 henshin:84 steampunk:83 revenge:82 politics:81 postapoc:81 myth:80 malelead:78 power:77 gore:76 ensemble:74 shounen:70 comingofage:69 sword:64 classwar:60 religion:60 adultcast:59 kuudere:59 comic:51 hype:51 mystery:51 social:51
钢之炼金术师（漫画）|alchemy:100 fantasy:91 politics:86 military:85 philosophy:85 war:83 tragedy:82 malelead:78 shounen:78 disability:77 steampunk:77 travel:72 ensemble:70 bodyhorror:69 magic:69 power:69 adultcast:62 malecast:62 guns:59 cars:58 gore:55 tsundere:54 hist:53 comedy:51 comic:51 hype:51 social:51 hetero:47 kuudere:43
灌篮高手（漫画）|basketball:100 malelead:83 ensemble:81 malecast:81 shounen:79 hetero:77 school:77 unrequited:77 delinquent:75 rehab:75 teencast:75 club:65 philosophy:58 competition:55 comedy:51 comic:51 social:51
浪客行|samurai:95 sword:91 hist:89 seinen:89 philosophy:88 travel:86 comingofage:84 malelead:83 biopic:81 martial:81 disability:79 cultivation:77 tragedy:76 survival:75 classiclit:72 agri:71 rural:70 gore:69 adoption:67 war:67 langbarrier:65 orphan:65 hetero:56 comic:51 hype:51 social:51
20世纪少年|mystery:91 achrono:90 comingofage:90 cult:90 ensemble:90 scifi:89 seinen:89 conspiracy:86 timeskip:84 foundfamily:79 musical:76 malelead:75 detective:74 philosophy:70 hist:64 rockmusic:60 police:59 robot:59 cbdc:54 comic:51 social:51 tension:51 homeless:50 urban:50 nudity:45 foreign:40
怪物（漫画）|mystery:96 seinen:90 twins:90 crime:87 noir:87 philosophy:87 foreign:84 detective:82 hist:81 ensemble:80 malelead:80 adultcast:79 medicine:76 police:76 orphan:70 suicide:64 adoption:54 comic:51 social:51 tension:51 achrono:49 assassin:49 episodic:45 gore:42
寄生兽（漫画）|malelead:89 seinen:86 alien:85 bodyhorror:85 eco:81 shapeshift:81 power:77 gore:76 philosophy:71 hetero:60 delinquent:58 school:55 comic:51 hype:51 scifi:51 social:51
剑风传奇（漫画）|fantasy:96 tragedy:91 revenge:90 demon:89 malelead:89 seinen:89 fairy:84 gore:84 foundfamily:83 philosophy:83 antihero:81 curse:81 religion:81 sword:81 survival:80 travel:80 war:80 foreign:79 bodyhorror:78 disability:77 adultcast:74 timeskip:74 military:73 nudity:73 politics:72 comic:51 hype:51 social:51
炎拳（漫画）|postapoc:96 suicide:94 supernatural:93 dystopia:90 torture:90 tragedy:89 revenge:88 philosophy:85 antihero:84 filmmaking:83 power:83 survival:82 bodyhorror:80 snow:80 malelead:78 meta:78 gore:77 slavery:75 comingofage:74 amputation:70 denpa:68 surrealcomedy:66 politics:60 urbanfantasy:60 shounen:55 comic:51 hype:51 mystery:51 social:51 tension:51
电锯人 第二部|supernatural:97 demon:92 psychosexual:89 monsterboy:88 urbanfantasy:87 comingofage:86 henshin:86 malelead:85 bodyhorror:84 gore:84 humanpet:83 foundfamily:81 urban:81 survival:80 unrequited:80 work:80 femdom:79 monstergirl:78 antihero:77 shounen:77 ensemble:76 politics:76 shapeshift:73 terror:73 revenge:72 comedy:51 comic:51 hype:51 social:51
阿拉蕾|comedy:95 scifi:93 shounen:93 chibi:84 iyashikei:83 slapstick:78 surrealcomedy:77 urbanfantasy:77 familylife:75 meta:75 robot:75 timemanip:73 parody:70 power:67 space:66 magic:64 realrobot:61 alien:59 motorcycle:53 cars:51 comic:51 anthropo:47 travel:45 angel:33 reincarnation:32 baseball:30 school:24 dailylife:62 gag:100
JOJO的奇妙冒险 第一部|supernatural:93 shounen:88 cultivation:80 malecast:80 power:75 gore:74 hist:74 malelead:74 tragedy:74 timeskip:69 foreign:68 bisexual:67 bullying:60 hetero:59 comic:51 hype:51 travel:51
JOJO 第二部 战斗潮流|supernatural:94 power:89 shounen:88 malelead:87 foreign:85 vampire:85 cultivation:84 travel:70 gore:67 hist:62 surrealcomedy:62 urbanfantasy:62 bisexual:54 comic:51 hype:51 military:48
JOJO 第三部 星尘斗士|supernatural:95 power:91 foreign:89 shounen:88 malelead:87 malecast:83 travel:83 vampire:78 urbanfantasy:71 ensemble:70 delinquent:64 desert:63 animals:56 comic:51 hype:51 mystery:51 cars:41 gamble:41 disability:34
JOJO 第五部 黄金之风|mafia:98 supernatural:94 power:87 foreign:83 shounen:78 travel:75 ensemble:74 guns:72 malecast:71 lgbt:69 gore:67 urbanfantasy:63 bodyswap:60 ships:52 comic:51 hype:51 mystery:51 social:51
JOJO 第六部 石之海|supernatural:96 femalelead:90 power:90 prison:89 memmanip:87 foreign:80 urbanfantasy:80 crime:74 femalecast:74 gore:73 shounen:68 ensemble:67 lgbt:67 religion:64 philosophy:62 comic:51 hype:51 social:51 travel:51 trans:43 disability:21
JOJO 第八部 JOJOLION|supernatural:96 amnesia:91 comingofage:89 power:88 seinen:86 altu:83 malelead:83 agri:80 familylife:79 urbanfantasy:79 bodyhorror:70 cultivation:66 gore:60 comic:51 hype:51 mystery:51 social:51 travel:51 memmanip:48 animals:44 nudity:44
JOJO 第九部 The JOJOLands|supernatural:95 crime:91 power:89 foreign:88 espionage:86 seinen:86 malelead:85 ensemble:83 antihero:81 fashion:79 coastal:78 crossdress:75 urbanfantasy:74 lgbt:73 bodyhorror:72 drugs:72 gore:58 comic:51 hype:51 travel:51 trans:45
一拳超人（漫画）|superhero:96 supernatural:95 comedy:93 power:86 meta:76 parody:74 philosophy:74 malelead:73 adultcast:66 alien:65 martial:63 cyborg:56 comic:51 hype:51 scifi:51 seinen:45 anthropo:27 gore:24 nudity:24 gag:69
灵能百分百（漫画）|supernatural:95 comedy:93 iyashikei:91 ghost:88 comingofage:87 philosophy:86 power:83 urbanfantasy:83 shounen:76 malelead:75 satire:73 parody:70 school:70 surrealcomedy:69 teencast:69 youkai:68 demon:66 exorcism:62 club:56 delinquent:52 comic:51 curse:51 hype:51 social:51 dailylife:69 gag:81
地狱乐（漫画）|supernatural:93 ninja:92 samurai:92 survival:92 mystery:89 myth:89 arrmarriage:87 ecohorror:87 antihero:86 philosophy:86 ensemble:85 gore:84 malelead:84 tragedy:83 god:82 assassin:81 hist:79 adultcast:78 sword:78 royale:75 bodyhorror:74 shounen:70 nudity:66 power:62 hetero:61 crime:56 comic:51 hype:51 travel:51
咒术回战（漫画）|supernatural:98 curse:93 urbanfantasy:91 demon:90 monsterboy:89 youkai:89 power:88 shounen:86 did:85 malelead:83 magic:82 exorcism:81 martial:78 bodyhorror:76 gore:73 teencast:73 urban:73 bodyswap:72 ensemble:68 anthropo:62 malecast:62 school:56 slapstick:53 comic:51 hype:51 social:51 amnesia:50 sword:47
鬼灭之刃（漫画）|milf:91 virginity:91 bigbreast:88 pregnancy:86 fellatio:76 lactation:76 nakadashi:76 lenLong:56 demon:53 sword:52 comic:51 ensemble:51 gore:51 hist:51 hype:51 power:51 shounen:51 tragedy:51 boobjob:38 facial:38
王者天下（漫画）|ancientchina:92 military:92 war:92 hist:91 politics:82 malelead:80 sword:80 comingofage:79 seinen:79 foreign:76 tragedy:76 gore:73 spear:73 malecast:69 archery:67 fugitive:66 conspiracy:61 assassin:60 ensemble:60 timeskip:59 comic:51 hype:51 social:51 crossdress:43 nudity:33
火星异种（漫画）|alien:94 henshin:92 scifi:92 power:87 tragedy:87 seinen:82 ensemble:81 martial:78 space:74 war:72 shapeshift:66 military:63 adultcast:62 gore:62 malelead:62 politics:62 dystopia:57 bodyhorror:51 comic:51 hype:51 travel:51
杀戮都市（漫画全）|survival:93 alien:89 seinen:88 deathgame:87 gore:86 tragedy:84 urban:83 cosmichorror:82 guns:81 royale:81 philosophy:77 nudity:76 bigbreast:73 hetero:71 ensemble:69 assassin:59 trains:59 sleaze:56 youkai:56 bodyhorror:51 comic:51 hype:51 scifi:51 social:51 supernatural:51 cgi:45 antihero:24 crime:24
弥留之国（漫画全）|deathgame:94 survival:88 gamble:84 philosophy:84 malelead:82 urban:82 gore:81 isekai:80 dystopia:78 drugs:76 adultcast:75 shounen:75 revenge:72 guns:69 nudity:62 hetero:60 parkour:60 martial:57 bodyhorror:51 comic:51 hype:51 social:51 supernatural:51 tension:51 mahjong:48
亚人（漫画全）|fugitive:97 supernatural:95 mystery:94 suicide:94 urbanfantasy:92 seinen:90 terror:90 power:89 crime:86 gore:84 malelead:82 conspiracy:79 antihero:78 guns:77 philosophy:76 military:73 bodyhorror:72 urban:66 police:65 revenge:63 shapeshift:58 tragedy:52 comic:51 hype:51 ghost:50 bullying:48 cars:48 delinquent:44
大剑（漫画）|fantasy:96 monstergirl:92 demon:91 femalecast:90 power:89 femalelead:88 sword:87 youkai:86 gore:83 orphan:81 tragedy:80 bodyhorror:78 ensemble:78 medieval:68 adoption:67 timeskip:65 nudity:61 antihero:59 shounen:59 nun:57 tomboy:57 comic:51 hype:51 travel:51 desert:31
异兽魔都（漫画）|fantasy:97 comedy:94 amnesia:93 magic:93 antihero:89 ensemble:89 dystopia:88 curse:87 seinen:87 bodyhorror:85 gore:84 adultcast:83 demon:83 surrealcomedy:83 henshin:82 gang:81 urbanfantasy:81 power:78 anthropo:70 classwar:66 femalelead:66 malelead:62 nudity:59 animals:56 comic:51 hype:51 mystery:51 travel:51 cyberpunk:45 gag:79
迷宫饭（漫画）|dungeon:100 fantasy:96 food:95 eco:90 iyashikei:90 magic:83 medieval:83 elf:80 ensemble:80 adultcast:76 philosophy:74 seinen:74 dragon:73 kemono:68 malelead:67 episodic:62 comedy:51 comic:51 social:51 travel:51 mermaid:41 witch:41 tanned:29
碧蓝之海（漫画）|comedy:96 college:92 slapstick:92 surrealcomedy:89 malelead:87 coastal:86 scuba:86 adultcast:85 bar:85 seinen:85 nudity:83 hetero:71 otaku:70 kuudere:63 meta:61 tsundere:60 competition:55 comic:51 iyashikei:51 travel:24 dailylife:61 gag:100
辉夜大小姐（漫画）|iyashikei:96 comedy:95 romance:95 ojou:87 tsundere:87 hetero:86 school:86 club:84 femalelead:83 teencast:83 seinen:82 slapstick:81 comingofage:80 ensemble:80 malelead:78 parody:78 meta:74 episodic:70 infoGap:58 lenLong:56 lovetriangle:56 wholesome:55 duelmind:53 comic:51 hype:51 shounen:51 philosophy:47 foreign:42 dailylife:89 gag:93
蓝色监狱（漫画）|athletics:95 football:92 royale:90 malecast:86 malelead:86 teencast:86 ensemble:82 fitness:81 shounen:81 antihero:72 competition:55 tragedy:55 comic:51 hype:51 social:51
夏日重现（漫画）|supernatural:93 mystery:91 rural:89 shounen:80 ensemble:78 malelead:78 alien:77 urbanfantasy:77 tanned:75 gore:72 swim:72 denpa:67 religion:67 crime:66 tragedy:62 hetero:52 comic:51 hype:51 social:51 tension:51 hist:47 nudity:47 unrequited:47
狂赌之渊（漫画）|cardbattle:97 gamble:96 poker:91 villainess:89 femalelead:86 femalecast:83 school:83 antihero:82 ojou:78 slavery:77 teencast:76 club:75 econ:74 idol:74 bullying:73 shounen:63 yuri:59 comic:51 mystery:51 philosophy:51 social:51 familylife:15
噬谎者（漫画全）|gamble:96 deathgame:92 adultcast:88 poker:88 malelead:86 seinen:86 crime:84 mafia:84 philosophy:84 martial:83 antihero:78 malecast:77 gore:70 terror:61 comic:51 hype:51 tension:51 lgbt:49 guns:47 alien:27
欺诈游戏（漫画全）|gamble:92 femalelead:82 adultcast:75 malelead:74 comingofage:67 seinen:66 ensemble:62 infoGap:58 twist:55 deathgame:53 duelmind:53 coldopen:51 comic:51 philosophy:51 social:51 tension:51 conspiracy:45
超智游戏（漫画）|baseball:95 gamble:89 philosophy:79 adultcast:75 athletics:75 malecast:75 seinen:75 antihero:74 blackmail:74 malelead:71 infoGap:58 competition:55 duelmind:53 coldopen:51 comic:51 tension:51
死亡笔记（漫画）|mystery:98 supernatural:94 detective:92 police:90 antihero:88 urbanfantasy:87 crime:86 malelead:82 god:80 espionage:79 philosophy:77 malecast:75 timeskip:71 shounen:67 demon:55 comic:51 social:51 tension:51 politics:50
约定的梦幻岛（漫画全）|childcast:92 bodyhorror:86 foundfamily:86 comingofage:78 femalelead:77 shounen:75 travel:75 ensemble:72 timeskip:70 gore:66 philosophy:66 malelead:54 rural:53 comic:51 fantasy:51 mystery:51 social:51 tension:51 hetero:45
一拳超人 重制版|superhero:96 supernatural:95 comedy:93 power:86 meta:76 parody:74 philosophy:74 malelead:73 adultcast:66 alien:65 martial:63 cyborg:56 comic:51 hype:51 scifi:51 seinen:45 anthropo:27 gore:24 nudity:24 gag:69
蓦然回首（漫画短篇）|drawing:97 iyashikei:91 hikikomori:88 femalecast:84 femalelead:83 comingofage:77 shounen:77 work:74 meta:69 school:66 philosophy:62 childcast:55 comic:51 social:51 dailylife:63
17-21（藤本树短篇集）|anthology:93 comedy:93 assassin:81 gore:77 hetero:77 school:77 surrealcomedy:77 alien:73 vampire:62 comic:51 hype:51 scifi:51 foundfamily:46 urbanfantasy:24 gag:78
チェンソーマン 短篇集|supernatural:97 demon:92 psychosexual:89 monsterboy:88 urbanfantasy:87 comingofage:86 henshin:86 malelead:85 bodyhorror:84 gore:84 humanpet:83 foundfamily:81 urban:81 survival:80 unrequited:80 work:80 femdom:79 monstergirl:78 antihero:77 shounen:77 ensemble:76 politics:76 shapeshift:73 terror:73 revenge:72 comedy:51 comic:51 hype:51 social:51
罗小黑战记|fantasy:96 urbanfantasy:92 shapeshift:88 foundfamily:84 nekomimi:83 eco:82 animals:81 malelead:81 magic:80 kemono:74 cultivation:70 hype:51 tv:51 travel:45 moped:36
雾山五行|fantasy:92 god:88 martial:87 foreign:84 ancientchina:82 power:77 demon:76 wuxia:57 len1:54 rural:54 stylish:53 coldopen:51 gore:51 hist:51 hype:51 social:51 tv:51 malelead:24
时光代理人|timemanip:96 photo:95 supernatural:95 mystery:94 power:88 adultcast:80 malelead:80 tragedy:80 detective:79 memmanip:79 crime:78 urbanfantasy:76 urban:72 episodic:67 office:59 familylife:56 police:55 social:51 tension:51 tv:51 ol:50 college:46 basketball:45 martial:36
中国奇谭|fantasy:89 anthology:85 myth:80 lenShort:61 ancientchina:56 exp:54 stylish:53 surrealcomedy:51 tv:51 space:28 alien:27 animals:27 rural:27 hist:24 urbanfantasy:24
大理寺日志|mystery:90 ancientchina:82 orphan:80 work:79 adultcast:77 ensemble:77 hist:77 anthropo:65 crime:62 detective:53 comedy:51 conspiracy:51 fantasy:51 hype:51 politics:51 tv:51 urban:51
灵笼|dystopia:95 eco:91 postapoc:82 lostcivil:80 cult:78 military:78 fullcgi:77 bullying:73 guns:62 realrobot:56 len1:54 bodyhorror:51 cgi:51 coldopen:51 conspiracy:51 ensemble:51 gore:51 hype:51 mystery:51 scifi:51 slavery:51 social:51 survival:51 tension:51 tv:51 aviation:41 adultcast:24 malelead:24
全职高手|esports:100 videogame:99 virtualworld:90 malelead:79 adultcast:77 ensemble:66 teacher:61 work:60 malecast:58 cgi:57 goblin:54 magic:54 hype:51 social:51 tv:51 hetero:24
狐妖小红娘|supernatural:93 matchmaking:87 youkai:83 reincarnation:82 cultivation:81 myth:80 ensemble:77 femalelead:77 malelead:77 urbanfantasy:77 desert:69 monstergirl:68 shapeshift:66 magic:64 hetero:62 comedy:51 travel:51 tv:51 kemono:50 tsundere:27
镇魂街|supernatural:95 power:86 urbanfantasy:82 malelead:78 demon:64 magic:60 cgi:54 martial:52 revenge:52 zombie:52 conspiracy:51 ensemble:51 hype:51 shounen:51 social:51 tv:51
少年歌行|ancientchina:56 cultivation:55 ensemble:51 fantasy:51 hist:51 hype:51 malelead:51 power:51 social:51 travel:51 tv:51 fullcgi:31 wuxia:30 martial:25
凡人修仙传|wuxia:79 cultivation:77 fullcolor:72 malelead:62 ancientchina:56 len3:55 myth:54 martial:52 conspiracy:51 fantasy:51 hetero:51 hype:51 power:51 shounen:51 travel:51 tv:51 hist:24
斗罗大陆|cultivation:97 fullcgi:82 reincarnation:82 ageregression:73 comingofage:73 malelead:73 fairytale:54 fantasy:51 hetero:51 hype:51 martial:51 travel:51 tv:51 wuxia:51
秦时明月|wuxia:57 ancientchina:56 cultivation:55 martial:52 military:52 conspiracy:51 ensemble:51 fantasy:51 hist:51 hype:51 malelead:51 power:51 tv:51
魁拔|fantasy:83 kids:59 ancientchina:56 len3:55 myth:54 martial:52 movie:52 ensemble:51 hype:51 malelead:51 power:51 shounen:51 travel:51 tv:51 kaiju:32 ships:31 cultivation:28 magic:26
十万个冷笑话|lenShort:61 anthology:58 chibi:57 exp:54 unhinged:54 meta:52 parody:52 satire:52 comedy:51 comic:51 episodic:51 surrealcomedy:51 tv:51
非人哉|supernatural:94 fantasy:91 iyashikei:88 comedy:83 god:82 myth:81 anthropo:80 kemono:78 shapeshift:78 urbanfantasy:78 dragon:61 foreign:58 ensemble:54 tv:51 cbdc:50 cgdc:49 episodic:45 meta:25 cultivation:16 magic:14 dailylife:74
万圣街|fantasy:96 supernatural:96 iyashikei:94 demon:92 cbdc:91 vampire:84 angel:83 werewolf:83 malecast:81 ensemble:80 urbanfantasy:80 magic:79 adultcast:78 malelead:75 foundfamily:72 kemono:71 urban:67 shapeshift:66 episodic:62 comedy:51 tv:51 videogame:42 lgbt:29 dailylife:82
端脑（漫画）|chase:56 lenLong:56 puzzle:56 deathgame:54 royale:54 duelmind:53 comic:51 conspiracy:51 malelead:51 scifi:51 shounen:51 survival:51 tension:51
茶啊二中|cbdc:56 kids:56 wholesome:55 len1:54 slapstick:52 comedy:51 episodic:51 school:51 teencast:51 tv:51
我的三体|aliens2:60 nearfuture:58 puzzle:56 dense:55 len3:55 exp:54 space:54 military:52 coldopen:51 conspiracy:51 ensemble:51 hist:51 scifi:51 tragedy:51 tv:51
天官赐福|fantasy:94 god:94 ghost:90 bl:87 cultivation:87 malelead:87 wuxia:87 lgbt:83 magic:81 rural:80 travel:78 demon:75 malecast:70 sword:63 hist:56 hetero:51 social:51 tv:51 mahjong:43
魔道祖师|cultivation:94 fantasy:94 supernatural:94 wuxia:91 necro:90 malelead:88 demon:82 malecast:80 antihero:78 hist:74 magic:74 war:74 zombie:71 bl:70 sword:70 politics:67 foreign:66 achrono:65 torture:65 adoption:64 foundfamily:64 kuudere:63 ensemble:62 gore:58 cgi:56 archery:52 hype:51 mystery:51 social:51 travel:51 tv:51
一念永恒|cultivation:97 fantasy:92 femharem:83 magic:80 wuxia:71 malelead:66 hist:62 myth:57 sword:57 ancientchina:56 comedy:51 ensemble:51 hype:51 power:51 shounen:51 tv:51 martial:46
遮天|ancientchina:56 cultivation:55 len3:55 myth:54 martial:52 conspiracy:51 ensemble:51 fantasy:51 hype:51 malelead:51 power:51 shounen:51 tv:51
一人之下（漫画）|fullcolor:87 supernatural:84 wuxia:57 lenLong:56 martial:52 comic:51 conspiracy:51 ensemble:51 hist:51 hype:51 malelead:51 mystery:51 philosophy:51 shounen:51 social:51 urban:51 zombie:31 power:24 urbanfantasy:24
镇魂街（漫画）|fullcolor:72 femalelead:62 lenLong:56 martial:52 revenge:52 comic:51 conspiracy:51 ensemble:51 hype:51 malelead:51 power:51 shounen:51 supernatural:51 urbanfantasy:51
镖人（漫画）|sword:79 martial:71 hist:70 ancientchina:56 revenge:52 coldopen:51 comic:51 gore:51 hype:51 malelead:51 seinen:51 social:51 samurai:30 wuxia:30 tragedy:24
双城之战|work:79 femalelead:77 robot:65 steampunk:57 family:56 len2:56 classwar:54 cyberpunk:54 westanim:54 stylish:53 coldopen:51 comedy:51 ensemble:51 hype:51 politics:51 power:51 tragedy:51 chibi:30
蓝眼武士|samurai:56 len1:54 westanim:54 stylish:53 martial:52 revenge:52 adultcast:51 coldopen:51 gore:51 hist:51 hype:51 tension:51
原始战记|nodialogue:61 len2:56 wild:56 animals:54 exp:54 westanim:54 coldopen:51 gore:51 hype:51 malelead:51 survival:51 tension:51
武士杰克|nodialogue:61 lenLong:56 samurai:56 wild:56 exp:54 westanim:54 stylish:53 coldopen:51 episodic:51 hype:51 surrealcomedy:51 travel:51
Inside Job|nearfuture:58 office:58 len2:56 dense:55 westanim:54 meta:52 satire:52 adultcast:51 coldopen:51 comedy:51 conspiracy:51 episodic:51 scifi:51
哈莉·奎茵|superhero:58 romance:56 len3:55 unhinged:54 westanim:54 satire:52 adultcast:51 coldopen:51 comedy:51 crime:51 episodic:51 gore:51 hype:51
飞出个未来|nearfuture:58 lenLong:56 exp:54 space:54 westanim:54 satire:52 adultcast:51 coldopen:51 comedy:51 episodic:51 scifi:51
南方公园|kids:56 lenLong:56 exp:54 westanim:54 meta:52 parody:52 satire:52 adultcast:51 coldopen:51 comedy:51 episodic:51 surrealcomedy:51 teencast:51
辛普森一家|lenLong:56 exp:54 familylife:54 westanim:54 meta:52 parody:52 satire:52 adultcast:51 comedy:51 episodic:51 social:51 surrealcomedy:51
恶搞之家|lenLong:56 exp:54 familylife:54 westanim:54 meta:52 parody:52 satire:52 adultcast:51 coldopen:51 comedy:51 episodic:51 surrealcomedy:51
脆莓公园|sleaze:56 len3:55 unhinged:54 westanim:54 parody:52 satire:52 slapstick:52 adultcast:51 coldopen:51 comedy:51 episodic:51 gore:51 social:51 tension:51
天堂镇警局|sleaze:56 len3:55 unhinged:54 westanim:54 police:52 satire:52 slapstick:52 adultcast:51 coldopen:51 comedy:51 crime:51 episodic:51 gore:51
幻灭|kingdom:62 medieval:56 friendship:55 len3:55 westanim:54 magic:53 satire:52 adultcast:51 comedy:51 episodic:51 fantasy:51 politics:51 surrealcomedy:51
大嘴巴|cbdc:56 psychosexual:54 westanim:54 parody:52 satire:52 adultcast:51 comedy:51 comingofage:51 episodic:51 hype:51 surrealcomedy:51 teencast:51
猫和老鼠|animals:96 comedy:94 iyashikei:93 nodialogue:91 animalcast:88 slapstick:82 antihero:78 kids:78 episodic:77 food:66 anthropo:65 chibi:57 lenLong:56 wholesome:55 exp:54 westanim:54 gag:88
氰化欢乐秀|anthology:58 len3:55 exp:54 unhinged:54 westanim:54 satire:52 slapstick:52 coldopen:51 comedy:51 episodic:51 gore:51 surrealcomedy:51
瑞克和莫蒂 新季|scifi:93 robot:80 space:66 dense:55 exp:54 unhinged:54 westanim:54 parody:52 satire:52 adultcast:51 coldopen:51 comedy:51 episodic:51 hype:51
拾荒者统治 第二季|aliens2:60 puzzle:56 wild:56 dense:55 exp:54 len1:54 space:54 westanim:54 stylish:53 bodyhorror:51 coldopen:51 scifi:51 survival:51
黑镜|anthology:58 nearfuture:58 ai:55 len3:55 cyberpunk:54 dystopia:53 live:53 satire:52 coldopen:51 philosophy:51 scifi:51 tension:51
绝命毒师|brokenfamily:58 drugs:57 family:56 slowburn:56 len3:55 live:53 work:53 adultcast:51 antihero:51 coldopen:51 crime:51 philosophy:51 tension:51
权力的游戏（前六季）|lenLong:56 medieval:56 live:53 war:52 adultcast:51 coldopen:51 conspiracy:51 ensemble:51 fantasy:51 gore:51 hist:51 politics:51 tragedy:51
纸牌屋|office:58 len3:55 live:53 work:53 adultcast:51 antihero:51 coldopen:51 conspiracy:51 philosophy:51 politics:51 social:51 tension:51
越狱 第一季|escape:62 prison:58 chase:56 len1:54 duelmind:53 live:53 police:52 adultcast:51 coldopen:51 conspiracy:51 crime:51 tension:51
24小时|realtime:65 espionage:57 chase:56 lenLong:56 terror:55 live:53 adultcast:51 coldopen:51 conspiracy:51 guns:51 politics:51 tension:51
迷失|puzzle:56 len3:55 twist:55 live:53 coldopen:51 conspiracy:51 ensemble:51 mystery:51 supernatural:51 survival:51 tension:51
西部世界 第一季|virtualworld:58 puzzle:56 ai:55 twist:55 len1:54 dystopia:53 live:53 adultcast:51 coldopen:51 gore:51 philosophy:51 scifi:51
怪奇物语|kids:56 friendship:55 len3:55 live:53 coldopen:51 comingofage:51 hype:51 mystery:51 scifi:51 supernatural:51 teencast:51
毒枭|biopic:61 drugs:57 len3:55 live:53 police:52 adultcast:51 coldopen:51 crime:51 gore:51 hist:51 politics:51 tension:51
切尔诺贝利|disaster:62 medicine:58 slowburn:56 len1:54 live:53 adultcast:51 coldopen:51 hist:51 politics:51 social:51 tension:51 tragedy:51
真探 第一季|slowburn:56 noir:55 len1:54 psychosexual:54 detective:53 live:53 adultcast:51 coldopen:51 crime:51 mystery:51 philosophy:51 tension:51
心灵猎人|len2:56 slowburn:56 psychosexual:54 detective:53 live:53 work:53 police:52 adultcast:51 coldopen:51 crime:51 philosophy:51 tension:51
继承之战|brokenfamily:58 office:58 family:56 len3:55 live:53 satire:52 adultcast:51 coldopen:51 philosophy:51 politics:51 power:51 tension:51
鱿鱼游戏|chase:56 classwar:54 deathgame:54 len1:54 royale:54 live:53 coldopen:51 ensemble:51 gore:51 social:51 survival:51 tension:51
弥留之国的爱丽丝（真人）|deathgame:94 survival:88 gore:81 adultcast:75 chase:56 len2:56 puzzle:56 twist:55 royale:54 live:53 coldopen:51 ensemble:51 tension:51
我们与恶的距离|courtroom:62 morality:59 family:56 len1:54 live:53 work:53 adultcast:51 philosophy:51 social:51 tension:51 tragedy:51
想见你|timeloop:60 band:59 romance:56 twist:55 len1:54 live:53 coldopen:51 comingofage:51 mystery:51 school:51 teencast:51 tragedy:51
隐秘的角落|family:56 kids:56 twist:55 len1:54 live:53 coldopen:51 crime:51 mystery:51 social:51 teencast:51 tension:51 tragedy:51
漫长的季节|realset:61 family:56 slowburn:56 len1:54 live:53 police:52 adultcast:51 coldopen:51 crime:51 mystery:51 social:51 tragedy:51
狂飙|mafia:57 len1:54 live:53 police:52 adultcast:51 coldopen:51 conspiracy:51 crime:51 malelead:51 politics:51 social:51 tension:51
三体（腾讯版）|aliens2:60 nearfuture:58 cosmichorror:57 puzzle:56 dense:55 len3:55 space:54 live:53 adultcast:51 coldopen:51 conspiracy:51 hist:51 scifi:51
琅琊榜|wuxia:57 ancientchina:56 friendship:55 len1:54 duelmind:53 live:53 military:52 revenge:52 adultcast:51 conspiracy:51 hist:51 politics:51
大明王朝1566|ancientchina:56 slowburn:56 len3:55 duelmind:53 live:53 adultcast:51 conspiracy:51 hist:51 politics:51 tension:51
我的团长我的团|friendship:55 len1:54 live:53 military:52 war:52 adultcast:51 coldopen:51 ensemble:51 hist:51 social:51 tension:51 tragedy:51
士兵突击|training:58 friendship:55 len1:54 live:53 work:53 military:52 adultcast:51 comingofage:51 malecast:51 malelead:51 social:51
我的恐怖妻子|family:56 twist:55 len1:54 psychosexual:54 live:53 police:52 revenge:52 coldopen:51 conspiracy:51 mystery:51 social:51 tension:51
轮到你了|twist:55 deathgame:54 len1:54 psychosexual:54 live:53 police:52 coldopen:51 conspiracy:51 crime:51 ensemble:51 mystery:51 tension:51
3年A班|kids:56 bullying:54 deathgame:54 len1:54 live:53 coldopen:51 mystery:51 school:51 social:51 teencast:51 tension:51
dele 删除人生|len1:54 detective:53 duelmind:53 live:53 police:52 adultcast:51 coldopen:51 conspiracy:51 crime:51 episodic:51 mystery:51 tension:51
99.9 刑事律师|courtroom:62 len2:56 friendship:55 detective:53 duelmind:53 live:53 work:53 police:52 adultcast:51 comedy:51 conspiracy:51 episodic:51 mystery:51 tension:51
逃避虽可耻但有用|cohabit:63 marriage:63 romance:56 friendship:55 wholesome:55 familylife:54 len1:54 live:53 work:53 adultcast:51 comedy:51 social:51
肖申克的救赎|escape:62 realset:61 prison:58 slowburn:56 friendship:55 livefilm:54 lenFilm:53 adultcast:51 hist:51 philosophy:51 social:51
教父|morality:59 mafia:57 family:56 livefilm:54 duelmind:53 lenFilm:53 stylish:53 adultcast:51 coldopen:51 crime:51 hist:51 politics:51 tragedy:51
教父2|mafia:57 family:56 achrono:55 livefilm:54 duelmind:53 lenFilm:53 stylish:53 adultcast:51 coldopen:51 crime:51 hist:51 politics:51 tragedy:51
低俗小说|achrono:55 dense:55 noir:55 livefilm:54 lenFilm:53 stylish:53 satire:52 adultcast:51 coldopen:51 crime:51 episodic:51
搏击俱乐部|twist:55 livefilm:54 lenFilm:53 stylish:53 meta:52 satire:52 adultcast:51 antihero:51 conspiracy:51 philosophy:51 surrealcomedy:51
盗梦空间|heist:65 virtualworld:58 chase:56 puzzle:56 timemanip:56 dense:55 twist:55 livefilm:54 lenFilm:53 stylish:53 conspiracy:51 scifi:51
星际穿越|spaceopera:61 nearfuture:58 family:56 timemanip:56 dense:55 livefilm:54 space:54 lenFilm:53 philosophy:51 scifi:51 tragedy:51
记忆碎片|memmanip:57 puzzle:56 achrono:55 dense:55 noir:55 twist:55 livefilm:54 detective:53 lenFilm:53 revenge:52 coldopen:51 mystery:51
致命魔术|competition:55 twist:55 livefilm:54 psychosexual:54 duelmind:53 lenFilm:53 stylish:53 revenge:52 conspiracy:51 hist:51 mystery:51
蝙蝠侠：黑暗骑士|morality:59 superhero:58 noir:55 livefilm:54 duelmind:53 lenFilm:53 stylish:53 antihero:51 coldopen:51 crime:51 politics:51 tension:51
七宗罪|religion:56 noir:55 livefilm:54 detective:53 duelmind:53 lenFilm:53 coldopen:51 crime:51 mystery:51 philosophy:51 tension:51 tragedy:51
沉默的羔羊|prison:58 livefilm:54 psychosexual:54 detective:53 duelmind:53 lenFilm:53 coldopen:51 crime:51 gore:51 mystery:51 philosophy:51 tension:51
禁闭岛|prison:58 memmanip:57 twist:55 livefilm:54 psychosexual:54 detective:53 lenFilm:53 coldopen:51 mystery:51 philosophy:51 tension:51
楚门的世界|virtualworld:58 livefilm:54 dystopia:53 lenFilm:53 meta:52 satire:52 coldopen:51 mystery:51 philosophy:51 social:51 tension:51
黑客帝国|virtualworld:58 ai:55 dense:55 cyberpunk:54 livefilm:54 lenFilm:53 stylish:53 coldopen:51 philosophy:51 power:51 scifi:51
银翼杀手2049|slowburn:56 ai:55 noir:55 cyberpunk:54 livefilm:54 dystopia:53 lenFilm:53 stylish:53 coldopen:51 philosophy:51 scifi:51
疯狂的麦克斯4|desert:58 cars:57 chase:56 wild:56 postapoc:55 livefilm:54 lenFilm:53 stylish:53 coldopen:51 femalelead:51 gore:51 hype:51 survival:51
疾速追杀|chase:56 assassin:55 livefilm:54 lenFilm:53 stylish:53 martial:52 coldopen:51 crime:51 gore:51 guns:51 hype:51 tension:51
老男孩|incest:63 twist:55 livefilm:54 psychosexual:54 lenFilm:53 revenge:52 coldopen:51 mystery:51 philosophy:51 social:51 tension:51 tragedy:51
杀人回忆|realset:61 slowburn:56 livefilm:54 detective:53 lenFilm:53 police:52 coldopen:51 crime:51 mystery:51 social:51 tension:51 tragedy:51
寄生虫|morality:59 family:56 twist:55 classwar:54 livefilm:54 lenFilm:53 satire:52 coldopen:51 crime:51 social:51 tension:51 tragedy:51
燃烧|romance:56 slowburn:56 classwar:54 livefilm:54 psychosexual:54 lenFilm:53 adultcast:51 mystery:51 social:51 tension:51 tragedy:51
新世界|espionage:57 mafia:57 livefilm:54 duelmind:53 lenFilm:53 police:52 antihero:51 coldopen:51 conspiracy:51 crime:51 politics:51 tension:51
无间道|espionage:57 mafia:57 twist:55 livefilm:54 duelmind:53 lenFilm:53 police:52 antihero:51 coldopen:51 conspiracy:51 crime:51 tension:51
让子弹飞|con:63 dense:55 livefilm:54 lenFilm:53 stylish:53 satire:52 coldopen:51 comedy:51 hist:51 hype:51 politics:51
我不是药神|realset:61 morality:59 medicine:58 friendship:55 livefilm:54 lenFilm:53 work:53 adultcast:51 social:51 tension:51 tragedy:51
霸王别姬|acting:59 lgbt:56 romance:56 friendship:55 classwar:54 livefilm:54 lenFilm:53 stylish:53 adultcast:51 hist:51 social:51 tragedy:51
活着|family:56 livefilm:54 lenFilm:53 war:52 adultcast:51 comingofage:51 hist:51 social:51 tragedy:51
大话西游|reincarnation:59 romance:56 timemanip:56 livefilm:54 myth:54 lenFilm:53 magic:53 unrequited:53 parody:52 comedy:51 fantasy:51 hist:51 surrealcomedy:51 tragedy:51
功夫|gang:58 training:58 livefilm:54 lenFilm:53 stylish:53 martial:52 parody:52 slapstick:52 comedy:51 hist:51 hype:51 school:51
刀剑神域|virtualworld:99 videogame:93 deathgame:90 sword:85 malelead:84 hetero:82 isekai:81 teencast:81 fairy:77 urbanfantasy:77 femalecast:76 unrequited:70 prison:69 ai:67 timeskip:65 foundfamily:64 tragedy:61 travel:61 amnesia:51 medieval:50
刀剑神域II|virtualworld:99 videogame:93 malelead:83 isekai:82 royale:82 femalecast:81 guns:78 deathgame:74 sword:74 teencast:74 crossdress:73 femalelead:73 unrequited:70 bullying:67 tragedy:67 assassin:63 kuudere:63 femharem:62 hetero:62 tomboy:58
东京喰种√A|antihero:85 bodyhorror:76 detective:75 power:75 gore:74 military:73 police:73 urbanfantasy:71 seinen:69 malelead:65 adultcast:62 urban:62 hetero:54 college:52 snow:30 myth:27
东京喰种:re|amnesia:90 did:90 detective:88 tragedy:84 timeskip:81 police:78 malelead:77 urbanfantasy:77 crossdress:76 bodyhorror:74 gore:72 hikikomori:72 adultcast:62 seinen:62 urban:62 unrequited:47 slapstick:46 femdom:45 martial:34 hetero:31 myth:15
东京喰种:re 第二季|did:89 timeskip:85 seinen:77 urban:77 urbanfantasy:76 gore:70 malelead:70 timemanip:68 police:64 adultcast:62 bodyhorror:62 hetero:62 dragon:58 trans:54 unrequited:47 cgi:43 myth:27 detective:26 lovetriangle:17
妖精的尾巴|magic:94 shounen:89 foundfamily:84 dragon:82 ensemble:80 malelead:78 femalelead:76 anthropo:73 timeskip:72 altu:69 power:69 work:69 lostcivil:66 travel:65 demon:63 teencast:59 adoption:56 animals:55 nudity:55 astro:53 tanned:49 medieval:43 adultcast:41 isekai:40
青之驱魔师|demon:93 exorcism:86 youkai:85 power:84 shounen:84 twins:84 religion:81 malelead:78 adoption:74 teencast:72 urbanfantasy:72 school:70 sword:62 tragedy:58 wuxia:58 bodyhorror:55 club:54 guns:48 cgi:45 horti:34
Another|memmanip:90 tragedy:87 teencast:85 curse:84 gore:84 school:84 survival:81 urbanfantasy:78 ghost:76 twins:73 kuudere:72 bodyhorror:70 teacher:70 rural:68 femalelead:67 malelead:66 suicide:66 deathgame:65 philosophy:56 seinen:24 assassin:16
哥布林杀手|goblin:100 revenge:87 rape:84 rehab:83 gore:80 tragedy:78 malelead:77 dungeon:76 nudity:74 adultcast:73 elf:71 magic:70 medieval:69 foundfamily:64 femharem:61 survival:60 cgi:57 sword:57 rural:56 torture:54 god:51
Darling in the Franxx|cohabit:100 superrobot:94 psychosexual:91 orphan:88 postapoc:88 dystopia:85 kaiju:85 lostcivil:84 monstergirl:83 teencast:83 comingofage:82 memmanip:82 robot:81 tragedy:80 foundfamily:79 conspiracy:78 hetero:78 alien:77 eco:76 malelead:74 lovetriangle:73 travel:73 unrequited:69 lgbt:67 military:67 politics:66 tsundere:65 demon:64 femdom:64 survival:64 pregnancy:63 space:62 yandere:58 bodyhorror:55 femalelead:54 gore:49 timeskip:49 experiment:35 interspecies:35
狂赌之渊××|gamble:96 twins:84 school:83 femalecast:82 femalelead:82 revenge:79 antihero:78 teencast:78 suicide:77 yandere:76 villainess:73 slavery:69 deathgame:68 ojou:64 genderbend:63 shounen:62 lgbt:61 idol:54 club:52 cgi:25
恶魔高校DxD|femharem:91 nudity:88 femalecast:85 urbanfantasy:84 malelead:83 angel:82 hetero:79 magic:79 dragon:77 power:77 shounen:77 god:75 demon:74 urban:73 school:72 afterlife:71 foundfamily:64 nekomimi:64 reincarnation:63 nun:62 henshin:60 kuudere:60 monstergirl:55 succubus:52 gore:49 teencast:47 alchemy:46 kemono:29 deathgame:27
我的妹妹哪有这么可爱|incest:94 otaku:93 hetero:84 tsundere:84 writing:78 cosplay:77 urban:77 femalecast:74 chuuni:72 femharem:68 kuudere:67 teencast:67 malelead:66 familylife:65 comingofage:63 lovetriangle:63 parody:60 school:58 badminton:54 modeling:38
埃罗芒阿老师|writing:98 childcast:91 drawing:91 hikikomori:90 otaku:86 tsundere:86 femharem:83 nudity:82 assassin:81 hetero:80 malelead:76 femalecast:75 work:72 videogame:69 lovetriangle:68 feet:66 meta:66 parody:66 unrequited:65 femalelead:47 teencast:40
贤者之孙|magic:91 marriage:89 isekai:88 malelead:85 demon:82 reincarnation:81 adoption:79 altu:77 ensemble:74 school:74 comingofage:70 hetero:69 foundfamily:68 club:63 god:62 ageregression:35 medieval:30
带着智能手机闯荡异世界|isekai:95 femharem:90 malelead:86 medieval:83 magic:82 marriage:79 twins:70 agegap:67 hetero:67 afterlife:60 kemono:51 femalecast:46 kuudere:39
异世界魔王与召唤少女的奴隶魔术|isekai:96 magic:85 femharem:83 elf:81 nekomimi:79 malelead:77 antihero:76 demon:74 femalecast:74 slavery:74 nudity:71 power:71 kemono:70 virtualworld:69 kuudere:67 monstergirl:63 slapstick:62 rape:60 tanned:54 curse:31 cohabit:24
博人传 火影忍者新世代|ninja:97 shounen:92 childcast:84 power:83 malelead:81 royale:81 god:80 sword:79 martial:73 adoption:67 timemanip:54 pingpong:38 did:35 cyborg:30 episodic:30 deathgame:27 school:24
一拳超人 第三季|superhero:99 surrealcomedy:93 power:91 parody:87 satire:84 cosmichorror:83 malelead:83 urbanfantasy:81 drugs:80 seinen:80 adultcast:77 ensemble:77 malecast:77 urban:77 god:75 cyborg:74 shapeshift:74 kaiju:73 martial:60 ninja:57 sword:57 guns:56 antihero:50
终末的女武神|god:94 myth:92 did:88 survival:84 adultcast:82 royale:81 power:80 afterlife:79 hist:77 malecast:77 ensemble:74 spear:73 war:73 martial:68 sword:68 femalelead:65 gore:64 nudity:62 seinen:62 samurai:59 timemanip:48
侦探已经死了|detective:91 bodyswap:86 hetero:86 achrono:85 malelead:81 tragedy:80 terror:78 crime:76 did:75 femalelead:74 power:70 femharem:68 urbanfantasy:67 ai:66 alien:65 amnesia:59 lovetriangle:57 guns:56 idol:53 agegap:51 prison:51 police:49 shapeshift:48 superrobot:43 robot:30 bodyhorror:24
加速世界|virtualworld:99 videogame:97 henshin:90 lovetriangle:82 timemanip:80 hetero:77 malelead:76 school:70 philosophy:66 bullying:65 femalelead:62 motorcycle:62 teencast:62 isekai:60 kuudere:51
人渣的本愿|fakelove:95 lovetriangle:95 unrequited:93 bisexual:83 agegap:82 comingofage:80 psychosexual:80 hetero:79 femalelead:76 school:76 tragedy:72 philosophy:70 nudity:66 yuri:65 seinen:62 teencast:62 femalecast:60 lgbt:55 malelead:46
新妹魔王的契约者|femharem:92 succubus:92 spear:88 femalecast:87 nudity:87 hetero:86 demon:85 slavery:84 henshin:82 malelead:82 sword:79 urban:77 urbanfantasy:77 magic:74 monstergirl:74 kaiju:70 tsundere:69 teencast:66 kuudere:63 school:60 classiclit:59 philosophy:59 teacher:57 agegap:19
女友成双|femharem:96 lovetriangle:93 hetero:89 malelead:89 femalecast:86 slapstick:86 teencast:83 parody:82 satire:75 tsundere:70 shounen:69 yandere:69 school:67 cohabit:66 nudity:61 cosplay:55 videogame:38 crossdress:22
掠夺者|war:92 postapoc:88 military:83 tragedy:81 fugitive:79 magic:77 timemanip:77 malelead:72 shounen:70 hetero:69 sword:66 lovetriangle:64 lostcivil:63 femalelead:58 tanned:58 school:54 isekai:36
不正经的魔术讲师与禁忌教典|magic:93 teacher:88 school:83 femalecast:77 malelead:75 tsundere:64 antihero:62 femharem:58 kuudere:58 gore:50
魔法科高中的劣等生|magic:92 incest:86 school:83 malelead:80 military:79 terror:78 guns:65 femharem:61 hetero:61 kuudere:56 teencast:55 politics:54 cgi:45 gore:45 nudity:38 adultcast:30
约会大作战|femharem:93 hetero:91 henshin:90 malelead:84 power:83 timemanip:80 urbanfantasy:80 teencast:78 femalecast:77 urban:77 slapstick:74 yandere:73 lovetriangle:71 kuudere:66 nudity:66 tsundere:66 school:65 parody:64 cgi:63 sword:63 ensemble:62 gore:62 guns:62 alien:15
罪恶王冠|pandemic:92 terror:90 power:88 dystopia:85 postapoc:85 incest:82 nekomimi:82 realrobot:82 antihero:78 femalelead:77 tragedy:77 urban:73 kuudere:72 politics:72 yandere:68 bodyhorror:67 crime:66 malelead:66 disability:64 nudity:62 femharem:54
学战都市Asterisk|femharem:82 malelead:80 magic:77 sword:67 school:65 kuudere:63 urbanfantasy:62 teencast:56 robot:51 ai:49 guns:45 vampire:32 club:27 war:26
漆黑的子弹|postapoc:91 tragedy:85 malelead:80 power:77 kaiju:75 pandemic:75 femharem:70 guns:70 conspiracy:69 suicide:69 military:68 yandere:65 revenge:64 seinen:62 urbanfantasy:62 monstergirl:59 gore:58 kemono:17
精灵幻想记|reincarnation:100 isekai:93 malelead:87 magic:84 medieval:83 timeskip:80 femharem:79 sword:74 hetero:69 kemono:68 power:64 slavery:60 bullying:58 travel:56 classwar:48 school:48
租借女友|fakelove:98 lovetriangle:92 femharem:88 unrequited:88 malelead:86 hetero:80 femalecast:78 slapstick:78 college:75 shounen:74 tsundere:74 adultcast:73 work:73 acting:72 feet:66 surrealcomedy:66 urban:62 antihero:43 femalelead:24 nudity:24
政宗君的复仇|malelead:88 revenge:87 tsundere:87 lovetriangle:86 ojou:83 femalecast:79 school:78 bullying:72 fitness:70 femharem:67 hetero:66 kuudere:65 maid:59 shounen:59
平凡职业造就世界最强|altu:94 isekai:94 dungeon:90 exiled:89 magic:87 malelead:86 medieval:83 cosmichorror:82 antihero:80 femharem:80 vampire:79 cgi:78 nudity:78 monstergirl:76 femalecast:75 cohabit:74 conspiracy:74 cannibalism:73 chuuni:73 kemono:72 demon:68 guns:68 revenge:68 deathgame:65 dragon:63 tragedy:61 drugs:59 kuudere:58 teencast:54 royale:53 sword:51 tsundere:37 pirate:34 gore:24
家有女友|lovetriangle:95 cohabit:89 teacher:86 familylife:85 malelead:85 agegap:82 hetero:79 tsundere:78 femalelead:77 femharem:76 nudity:70 school:70 tragedy:70 club:49 lgbt:49 shounen:46
高校之神|martial:91 god:89 rotoscope:89 urbanfantasy:86 power:83 shounen:82 cult:80 malelead:80 magic:79 teencast:76 foreign:72 urban:61 ensemble:60 sword:60 royale:59 terror:57 cgi:56 kemono:40 adoption:36
六花的勇者|survival:84 malelead:83 magic:82 fugitive:79 hetero:77 demon:75 detective:75 ensemble:74 monstergirl:72 sword:67 travel:62 kemono:54 assassin:49 kuudere:39 cgi:35
魔王学院的不适任者|reincarnation:94 demon:92 magic:92 malelead:83 memmanip:82 school:81 power:80 conspiracy:77 war:77 sword:76 twins:73 timemanip:72 hetero:70 kuudere:68 lovetriangle:68 tsundere:64 teencast:62 altu:55 tragedy:54 gore:49 musical:49 crime:47 medieval:30
盾之勇者成名录 第三季|isekai:96 magic:90 kemono:87 medieval:83 malelead:82 slavery:81 kingdom:73 archery:71 cgi:68 sword:67 martial:63 revenge:63 femharem:62 travel:62 dragon:61 antihero:50 assassin:28 surrealcomedy:24
无彩限的怪灵世界|exorcism:85 power:84 episodic:75 urbanfantasy:74 femalecast:71 school:71 youkai:68 club:65 ensemble:62 malelead:62 teencast:62 myth:57 teacher:52 femharem:50 tsundere:47 edu:41 kuudere:36 martial:32
citrus|cohabit:100 yuri:99 lgbt:92 femalelead:87 psychosexual:87 femalecast:86 brokenfamily:85 gyaru:83 teencast:83 lovetriangle:78 school:76 urban:73 kuudere:63 bisexual:59 unrequited:54 agegap:42 teacher:32 nudity:24
第一次的辣妹|gyaru:96 hetero:93 femharem:84 nudity:82 malelead:78 slapstick:78 teencast:77 cosplay:74 lovetriangle:73 femalelead:67 urban:67 bisexual:66 shounen:66 school:65 work:64 tsundere:62 lgbt:61 tanned:61 unrequited:59 otaku:50 parody:49
散华礼弥|zombie:96 monstergirl:94 cohabit:89 ojou:89 interspecies:88 rural:80 hetero:79 animals:73 incest:72 shounen:72 tragedy:72 medicine:70 agegap:69 malelead:67 femalelead:66 unrequited:65 lovetriangle:58 maid:58 torture:54 school:50 kuudere:49 nudity:48
IS 无限斯特拉托斯|femharem:96 realrobot:80 robot:79 malelead:78 school:77 tsundere:77 femalecast:73 crossdress:72 nudity:71 hetero:70 foreign:64 sword:63 teencast:62 aviation:60 kuudere:60 henshin:58 ai:49 cgi:45 club:14
路人女主的养成方法|otaku:92 femharem:91 writing:90 hetero:86 femalecast:81 malelead:81 meta:81 videogame:81 club:73 ensemble:73 kuudere:72 drawing:69 lovetriangle:69 tsundere:68 nudity:62 school:50
Gamers!|lovetriangle:89 videogame:85 femharem:83 otaku:82 unrequited:80 hetero:79 parody:78 ensemble:77 school:77 urban:77 slapstick:75 esports:69 club:67 did:67 teencast:67 meta:63 tsundere:62 boardgame:45 nudity:33 malelead:24
我的朋友很少|club:87 school:85 femharem:84 malelead:83 femalecast:80 hetero:72 tsundere:70 videogame:66 crossdress:61 nudity:60 nun:59 chuuni:54 genderbend:54 bullying:44
伪恋|lovetriangle:95 femharem:92 fakelove:90 malelead:86 tsundere:83 femalecast:80 school:80 slapstick:79 hetero:78 comingofage:77 yakuza:74 mafia:73 arrmarriage:70 kuudere:63 shounen:61 femalelead:54 gang:51 tomboy:48 crossdress:34
甘城光辉游乐园|fairy:96 econ:89 work:87 ensemble:86 curse:84 amnesia:83 magic:82 malelead:80 animals:76 urbanfantasy:76 ojou:70 kuudere:68 slapstick:67 mermaid:60 parody:59 disability:55 nudity:52 pirate:51 dungeon:48 dragon:47 surrealcomedy:45 guns:25 hetero:24 school:24
白金终局|denpa:94 angel:93 tragedy:89 royale:88 god:87 suicide:83 deathgame:80 teencast:80 survival:79 philosophy:76 religion:76 urbanfantasy:76 archery:75 malelead:75 rape:74 urban:74 cosmichorror:73 crime:71 conspiracy:70 power:70 hikikomori:69 henshin:66 hetero:66 shounen:66 cgi:64 yandere:64 bullying:63 ensemble:62 gore:58 lgbt:49 politics:47 kuudere:46 timeskip:44 adultcast:38
无能力者娜娜|assassin:95 antihero:92 espionage:89 power:89 detective:87 conspiracy:86 crime:86 femalelead:86 teencast:85 tragedy:82 school:80 ensemble:74 rural:71 shounen:71 memmanip:64 necro:63 gore:62 urbanfantasy:62 survival:60 shapeshift:58 bullying:50 kuudere:46 photo:46 revenge:46 zombie:46 timemanip:44 yuri:33
骸骨骑士大人异世界冒险中|skeleton:100 isekai:91 slavery:87 malelead:84 magic:82 elf:81 sword:78 ninja:75 rape:74 conspiracy:71 kemono:71 curse:69 politics:66 cgi:63 medieval:62 tsundere:59 gore:55 nekomimi:54 demon:51 slapstick:46 dragon:45 nudity:45 food:28
战斗员派遣中|altu:94 parody:88 antihero:85 isekai:85 femharem:83 malelead:83 chimera:80 femalecast:80 war:80 kuudere:79 tsundere:73 magic:72 guns:70 demon:68 monstergirl:68 disability:62 robot:61 femalelead:56 cyborg:55 langbarrier:52 yandere:51 cannibalism:50
双星之阴阳师|exorcism:85 shounen:82 magic:77 revenge:77 yandere:73 demon:72 tragedy:69 sword:63 urbanfantasy:62 malelead:54 lovetriangle:51 femalelead:50 ghost:40 twins:36 timeskip:28
哑铃，能举多少公斤|fitness:100 athletics:92 edu:92 tomboy:86 femalelead:85 femalecast:84 urban:83 tanned:81 episodic:80 gyaru:80 boxing:78 shounen:74 cgdc:73 meta:70 parody:67 teacher:66 food:65 cosplay:61 nudity:54 school:52
粗点心战争|food:93 work:81 episodic:80 rural:78 edu:75 econ:73 lovetriangle:68 hetero:66 malelead:66 shounen:66 femalecast:33
问题儿童都来自异世界|isekai:96 god:91 malelead:86 power:86 myth:83 demon:80 fairytale:76 gamble:76 kemono:76 fairy:67 maid:66 vampire:63 delinquent:54 spear:35
怪物事变|monsterboy:96 youkai:94 childcast:93 femboy:89 demon:85 kemono:85 malelead:83 shounen:81 urbanfantasy:81 detective:77 foundfamily:76 malecast:76 monstergirl:72 urban:70 bodyhorror:68 nekomimi:64 tsundere:64 gore:63 shapeshift:62 tragedy:60 animals:59 vampire:57 orphan:52 lovetriangle:45 bullying:40 rape:36 bar:34 kuudere:26
寄宿学校的朱丽叶|hetero:90 gang:89 school:83 parody:71 malelead:70 foreign:68 femalecast:64 lovetriangle:64 shounen:63 tsundere:60 athletics:58 crossdress:58 bullying:56 twins:55 femharem:54 lgbt:45
杜鹃的婚约|arrmarriage:97 lovetriangle:90 malelead:81 femharem:79 hetero:79 school:75 shrine:68 shounen:67 cohabit:66 femalelead:66 cosplay:50 altu:22
恋爱与谎言|lovetriangle:95 arrmarriage:87 tsundere:77 comingofage:75 hetero:75 school:74 malelead:71 dystopia:62 lgbt:62 shounen:62 teencast:62 yandere:51 harem:43 crossdress:30 otaku:29
噬血狂袭|vampire:99 femharem:89 spear:88 magic:86 malelead:81 urbanfantasy:74 alchemy:73 school:72 angel:71 witch:71 power:70 ai:66 anthropo:65 gore:62 nudity:61 kuudere:59 terror:49
零之使魔|isekai:89 magic:82 tsundere:82 femharem:79 sword:79 hetero:77 slapstick:75 slavery:75 malelead:74 ojou:73 school:70 femalelead:67 maid:67 bullying:66 war:64 dragon:62 aviation:58 langbarrier:57 kuudere:39 tanned:35
龙珠GT|ageregression:93 alien:89 dragon:85 henshin:82 space:81 martial:78 power:77 shounen:75 malelead:74 ai:66 superrobot:62 magic:55

`;

const TAGW = (() => {
  const m = new Map();
  TAGW_RAW.split("\n").forEach(function (line) {
    const p = line.indexOf("|");
    if (p < 0) return;
    const t = line.slice(0, p).trim();
    const o = {};
    line.slice(p + 1).trim().split(/\s+/).forEach(function (s) {
      const q = s.lastIndexOf(":");
      if (q < 0) return;
      const v = parseInt(s.slice(q + 1), 10);
      if (v > 0) o[s.slice(0, q)] = v;
    });
    if (t) m.set(t, o);
  });
  return m;
})();

function stripParens(s) {
  return String(s || "").replace(/[（(][^）)]*[）)]/g, "").trim();
}

/* 取某部的 {code: 强度}；同片不同后缀（漫画/真人版）走括号剥离兜底 */
function tagwOf(title) {
  if (!title) return null;
  const d = TAGW.get(title);
  if (d) return d;
  const b = stripParens(title);
  for (const pair of TAGW) {
    if (stripParens(pair[0]) === b) return pair[1];
  }
  return null;
}

/* 按强度降序返回 [{code, w}]，min 为下限（默认 0） */
function tagsByWeight(title, min) {
  const d = tagwOf(title);
  if (!d) return [];
  const lo = min || 0;
  return Object.keys(d)
    .filter(function (c) { return d[c] >= lo; })
    .sort(function (a, b) { return d[b] - d[a]; })
    .map(function (c) { return { code: c, w: d[c] }; });
}

/* 某部最强的 n 个标签，直接给中文名 */
function topTagNames(title, n) {
  const k = n || 6;
  return tagsByWeight(title).slice(0, k).map(function (x) {
    return { name: (typeof TAG_DEF !== "undefined" && TAG_DEF[x.code]) || x.code, w: x.w };
  });
}
