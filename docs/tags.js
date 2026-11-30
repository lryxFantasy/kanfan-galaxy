/* ============================================================
   标签体系（AI 设定，非用户勾选）
   来源：AniList MediaTagCollection 众包标签（306 部日漫/国漫/漫画）
        + 手工判断（93 部真人电影/真人剧/欧美动画）
        + 元数据派生（媒介 / 篇幅 / 暴力尺度 / 年代）
   生成脚本：_archive/tags/_mktags.mjs
   条目：465    标签种类：384
   格式：标题|tagcode tagcode ...
   ============================================================ */

const TAG_DEF = {
  /* 叙事结构 */
  episodic: "单元剧",
  achrono: "非线性叙事",
  timeskip: "时间跃迁",
  timeloop: "时间循环",
  timemanip: "时间操控",
  memmanip: "记忆操控",
  bodyswap: "换身",
  anthology: "短篇集",
  meta: "元叙事",
  parody: "恶搞",
  satire: "讽刺",
  altu: "平行世界",
  prophecy: "预言",
  classiclit: "名著改编",
  fairytale: "童话",
  biopic: "传记",
  autobio: "自传",
  edu: "科普",
  infoGap: "信息差",
  prog: "进度条",
  irreversible: "不可逆",
  loop: "循环",
  twist: "反转",
  mystery: "悬疑",
  cliff: "钩子密集",
  slowburn: "慢热",
  mockhero: "扮猪吃虎",
  misread: "全员误读",
  puzzle: "拼图式",
  onepe: "一场一梗",
  /* 驱动·冲突 */
  survival: "极限生存",
  deathgame: "死亡游戏",
  royale: "大逃杀",
  gamble: "赌博",
  poker: "扑克",
  mahjong: "麻将",
  shogi: "将棋",
  karuta: "歌牌",
  boardgame: "桌游",
  cardbattle: "卡牌对战",
  proxybattle: "替身战",
  crime: "犯罪",
  terror: "恐怖袭击",
  conspiracy: "阴谋",
  espionage: "谍战",
  revenge: "复仇",
  blackmail: "勒索",
  police: "警察",
  martial: "武术格斗",
  sword: "刀剑",
  spear: "长兵器",
  guns: "枪械",
  power: "超能力",
  henshin: "变身",
  realrobot: "真实系机甲",
  superrobot: "超级系机甲",
  kingdom: "领地经营",
  econ: "经济博弈",
  videogame: "游戏",
  esports: "电竞",
  otaku: "宅文化",
  cosplay: "cosplay",
  shapeshift: "变形",
  curse: "诅咒",
  exorcism: "驱魔",
  necro: "亡灵术",
  alchemy: "炼金",
  experiment: "人体实验",
  baseball: "棒球",
  basketball: "篮球",
  football: "足球",
  amfootball: "美式橄榄球",
  tennis: "网球",
  volleyball: "排球",
  badminton: "羽毛球",
  pingpong: "乒乓球",
  handball: "手球",
  boxing: "拳击",
  wrestling: "摔跤",
  judo: "柔道",
  athletics: "田径",
  swim: "游泳",
  scuba: "潜水",
  surf: "冲浪",
  cycle: "骑行",
  archery: "射箭",
  fitness: "健身",
  parkour: "跑酷",
  acrobat: "杂技",
  cheer: "啦啦队",
  adoption: "收养",
  parenthood: "育儿",
  rehab: "复健",
  work: "职场",
  travel: "旅行",
  food: "美食",
  agri: "农业",
  horti: "园艺",
  astro: "天文",
  medicine: "医疗",
  langbarrier: "语言障碍",
  disaster: "天灾",
  pandemic: "疫病",
  eco: "环保",
  filmmaking: "拍片",
  drawing: "绘画",
  writing: "写作",
  acting: "演戏",
  photo: "摄影",
  modeling: "模特",
  makeup: "妆容",
  fashion: "时尚",
  ad: "广告业",
  musical: "音乐剧",
  rockmusic: "摇滚",
  hiphop: "嘻哈",
  classical: "古典乐",
  band: "乐队",
  vocalsynth: "虚拟歌手",
  oiran: "花魁",
  duelmind: "智斗对局",
  bossrush: "关卡推进",
  chase: "猫鼠追逃",
  courtroom: "法庭对决",
  heist: "劫案",
  con: "骗局布局",
  escape: "脱狱",
  realtime: "实时叙事",
  training: "修炼升级",
  /* 世界设定 */
  urbanfantasy: "都市奇幻",
  urban: "都市",
  rural: "乡村",
  coastal: "海滨",
  snow: "雪原",
  desert: "荒漠",
  wild: "荒野",
  space: "太空",
  spaceopera: "太空歌剧",
  cyberpunk: "赛博朋克",
  steampunk: "蒸汽朋克",
  postapoc: "末日之后",
  dystopia: "反乌托邦",
  isekai: "异世界",
  revisekai: "反向异世界",
  virtualworld: "虚拟世界",
  dungeon: "地下城",
  medieval: "中世纪",
  hist: "历史",
  ancientchina: "古代中国",
  wuxia: "武侠",
  cultivation: "修真",
  myth: "神话",
  religion: "宗教",
  cult: "邪教",
  afterlife: "死后世界",
  lostcivil: "失落文明",
  military: "军事",
  war: "战争",
  politics: "政治",
  prison: "监狱",
  ships: "舰船",
  trains: "列车",
  aviation: "航空",
  cars: "汽车",
  motorcycle: "摩托",
  moped: "小摩托",
  tank: "坦克",
  school: "校园",
  club: "社团",
  college: "大学",
  office: "办公室",
  konbini: "便利店",
  restaurant: "餐饮",
  bar: "酒吧",
  inn: "旅馆",
  homeless: "流浪",
  supernatural: "超自然",
  nearfuture: "近未来",
  scifi: "科幻",
  fantasy: "奇幻",
  realset: "现实题材",
  aliens2: "外星入侵",
  /* 情绪基调 */
  tragedy: "悲剧",
  gore: "血腥",
  bodyhorror: "身体恐怖",
  cosmichorror: "宇宙恐怖",
  ecohorror: "生态恐怖",
  denpa: "电波",
  surrealcomedy: "荒诞喜剧",
  slapstick: "闹剧",
  noir: "黑色",
  iyashikei: "治愈",
  cgdc: "少女日常",
  cbdc: "少年日常",
  psychosexual: "心理性",
  manzai: "漫才",
  philosophy: "哲学",
  comingofage: "成长",
  suicide: "自杀",
  bullying: "霸凌",
  torture: "拷问",
  cannibalism: "食人",
  amputation: "断肢",
  drugs: "药物",
  slavery: "奴役",
  classwar: "阶级斗争",
  unhinged: "癫",
  coldopen: "冷酷",
  hype: "热血上头",
  depression: "压抑",
  wholesome: "温柔",
  stylish: "风格化审美",
  comedy: "喜剧",
  tension: "紧张感",
  /* 角色·群像 */
  malelead: "男主视角",
  femalelead: "女主视角",
  ensemble: "群像",
  adultcast: "成人班底",
  teencast: "少年班底",
  childcast: "儿童班底",
  malecast: "男性群像",
  femalecast: "女性群像",
  animalcast: "动物群像",
  antihero: "反英雄",
  kuudere: "冷酷系",
  tsundere: "傲娇",
  yandere: "病娇",
  ojou: "大小姐",
  delinquent: "不良少年",
  hikikomori: "家里蹲",
  chuuni: "中二病",
  tomboy: "假小子",
  gyaru: "辣妹",
  kemono: "兽耳",
  nekomimi: "猫耳",
  monstergirl: "怪物娘",
  monsterboy: "怪物男",
  elderlylead: "老年主角",
  femboy: "伪娘",
  crossdress: "异装",
  genderbend: "性转",
  maid: "女仆",
  butler: "管家",
  idol: "偶像",
  ol: "OL",
  teacher: "教师",
  detective: "侦探",
  assassin: "杀手",
  samurai: "武士",
  ninja: "忍者",
  yakuza: "极道",
  gang: "帮派",
  triad: "黑帮",
  mafia: "黑手党",
  pirate: "海盗",
  cowboy: "牛仔",
  viking: "维京",
  shrine: "巫女",
  nun: "修女",
  witch: "女巫",
  vampire: "吸血鬼",
  werewolf: "狼人",
  succubus: "魅魔",
  ghost: "幽灵",
  youkai: "妖怪",
  god: "神明",
  angel: "天使",
  demon: "恶魔",
  dragon: "龙",
  robot: "机器人",
  cyborg: "改造人",
  alien: "外星人",
  kaiju: "怪兽",
  zombie: "丧尸",
  skeleton: "骷髅",
  chimera: "嵌合体",
  elf: "精灵",
  fairy: "妖精",
  mermaid: "人鱼",
  dullahan: "无头骑士",
  goblin: "哥布林",
  superhero: "超级英雄",
  villainess: "恶役千金",
  twins: "双胞胎",
  orphan: "孤儿",
  fugitive: "逃亡者",
  exiled: "流亡",
  humanpet: "人宠",
  ai: "人工智能",
  did: "多重人格",
  amnesia: "失忆",
  disability: "残障",
  pregnancy: "孕产",
  foundfamily: "拟似家庭",
  brokenfamily: "家庭破裂",
  familylife: "家庭日常",
  reincarnation: "转生",
  ageregression: "幼化",
  agegap: "年龄差",
  interspecies: "跨种族",
  tanned: "小麦色",
  kids: "儿童",
  /* 主题议题 */
  lgbt: "性少数",
  yuri: "百合",
  bl: "耽美",
  bisexual: "双性恋",
  trans: "跨性别",
  aromantic: "无浪漫倾向",
  asexual: "无性恋",
  hetero: "异性恋",
  lovetriangle: "三角恋",
  unrequited: "单恋",
  fakelove: "假恋爱",
  arrmarriage: "包办婚姻",
  marriage: "婚姻",
  matchmaking: "相亲",
  cohabit: "同居",
  incest: "近亲",
  femharem: "逆后宫",
  harem: "后宫",
  animals: "动物",
  anthropo: "拟人",
  magic: "魔法",
  foreign: "舶来",
  social: "社会议题",
  morality: "道德困境",
  competition: "竞逐",
  friendship: "伙伴",
  family: "家族",
  romance: "恋爱",
  /* 表现手法 */
  cgi: "CGI",
  fullcgi: "全 CG",
  rotoscope: "转描",
  mixedmedia: "混合媒材",
  chibi: "Q 版",
  stopmotion: "定格",
  nodialogue: "无对白",
  achromatic: "黑白",
  fullcolor: "全彩",
  flash: "Flash 动画",
  pov: "第一人称",
  author: "作者指纹",
  dense: "信息密度高",
  exp: "实验性",
  /* 尺度·硬度 */
  nudity: "裸露",
  bigbreast: "巨乳",
  rape: "强暴",
  masochism: "受虐",
  sadism: "施虐",
  femdom: "女尊",
  feet: "恋足",
  tentacle: "触手",
  lactation: "泌乳",
  boobjob: "胸交",
  facial: "颜射",
  virginity: "处女",
  milf: "熟女",
  fellatio: "口交",
  cunnilingus: "口交(女)",
  nakadashi: "内射",
  ashikoki: "足交",
  hardgore: "重口",
  sleaze: "低俗趣味",
  vigore: "重暴力",
  viharm: "有伤害",
  vimild: "轻度",
  vinone: "无暴力",
  /* 受众定位 */
  shounen: "少年向",
  seinen: "青年向",
  josei: "女性向",
  /* 媒介 */
  tv: "TV 动画",
  movie: "剧场版",
  comic: "漫画",
  live: "真人剧",
  livefilm: "真人电影",
  westanim: "欧美动画",
  /* 载体·篇幅 */
  lenFilm: "电影长度",
  lenShort: "短篇",
  len1: "单季",
  len2: "两季",
  len3: "三季以上",
  lenLong: "长篇连载",
  /* 日常 / 搞笑：AniList 无众包 rank，由形态标签客观推导，见 _archive/ratings/_dailygag.py */
  dailylife: "日常",
  gag: "搞笑",
};

const TAG_GROUP = {
  narr: { n: "叙事结构", tags: ["episodic","achrono","timeskip","timeloop","timemanip","memmanip","bodyswap","anthology","meta","parody","satire","altu","prophecy","classiclit","fairytale","biopic","autobio","edu","infoGap","prog","irreversible","loop","twist","mystery","cliff","slowburn","mockhero","misread","puzzle","onepe"] },
  drive: { n: "驱动·冲突", tags: ["survival","deathgame","royale","gamble","poker","mahjong","shogi","karuta","boardgame","cardbattle","proxybattle","crime","terror","conspiracy","espionage","revenge","blackmail","police","martial","sword","spear","guns","power","henshin","realrobot","superrobot","kingdom","econ","videogame","esports","otaku","cosplay","shapeshift","curse","exorcism","necro","alchemy","experiment","baseball","basketball","football","amfootball","tennis","volleyball","badminton","pingpong","handball","boxing","wrestling","judo","athletics","swim","scuba","surf","cycle","archery","fitness","parkour","acrobat","cheer","adoption","parenthood","rehab","work","travel","food","agri","horti","astro","medicine","langbarrier","disaster","pandemic","eco","filmmaking","drawing","writing","acting","photo","modeling","makeup","fashion","ad","musical","rockmusic","hiphop","classical","band","vocalsynth","oiran","duelmind","bossrush","chase","courtroom","heist","con","escape","realtime","training"] },
  world: { n: "世界设定", tags: ["urbanfantasy","urban","rural","coastal","snow","desert","wild","space","spaceopera","cyberpunk","steampunk","postapoc","dystopia","isekai","revisekai","virtualworld","dungeon","medieval","hist","ancientchina","wuxia","cultivation","myth","religion","cult","afterlife","lostcivil","military","war","politics","prison","ships","trains","aviation","cars","motorcycle","moped","tank","school","club","college","office","konbini","restaurant","bar","inn","homeless","supernatural","nearfuture","scifi","fantasy","realset","aliens2"] },
  mood: { n: "情绪基调", tags: ["tragedy","gore","bodyhorror","cosmichorror","ecohorror","denpa","surrealcomedy","slapstick","noir","iyashikei","cgdc","cbdc","psychosexual","manzai","philosophy","comingofage","suicide","bullying","torture","cannibalism","amputation","drugs","slavery","classwar","unhinged","coldopen","hype","depression","wholesome","stylish","comedy","tension","dailylife","gag"] },
  role: { n: "角色·群像", tags: ["malelead","femalelead","ensemble","adultcast","teencast","childcast","malecast","femalecast","animalcast","antihero","kuudere","tsundere","yandere","ojou","delinquent","hikikomori","chuuni","tomboy","gyaru","kemono","nekomimi","monstergirl","monsterboy","elderlylead","femboy","crossdress","genderbend","maid","butler","idol","ol","teacher","detective","assassin","samurai","ninja","yakuza","gang","triad","mafia","pirate","cowboy","viking","shrine","nun","witch","vampire","werewolf","succubus","ghost","youkai","god","angel","demon","dragon","robot","cyborg","alien","kaiju","zombie","skeleton","chimera","elf","fairy","mermaid","dullahan","goblin","superhero","villainess","twins","orphan","fugitive","exiled","humanpet","ai","did","amnesia","disability","pregnancy","foundfamily","brokenfamily","familylife","reincarnation","ageregression","agegap","interspecies","tanned","kids"] },
  theme: { n: "主题议题", tags: ["lgbt","yuri","bl","bisexual","trans","aromantic","asexual","hetero","lovetriangle","unrequited","fakelove","arrmarriage","marriage","matchmaking","cohabit","incest","femharem","harem","animals","anthropo","magic","foreign","social","morality","competition","friendship","family","romance"] },
  craft: { n: "表现手法", tags: ["cgi","fullcgi","rotoscope","mixedmedia","chibi","stopmotion","nodialogue","achromatic","fullcolor","flash","pov","author","dense","exp"] },
  scale: { n: "尺度·硬度", tags: ["nudity","bigbreast","rape","masochism","sadism","femdom","feet","tentacle","lactation","boobjob","facial","virginity","milf","fellatio","cunnilingus","nakadashi","ashikoki","hardgore","sleaze","vigore","viharm","vimild","vinone"] },
  demo: { n: "受众定位", tags: ["shounen","seinen","josei"] },
  media: { n: "媒介", tags: ["tv","movie","comic","live","livefilm","westanim"] },
  form: { n: "载体·篇幅", tags: ["lenFilm","lenShort","len1","len2","len3","lenLong"] },
  era: { n: "年代", tags: [] },
};

const TAGS_RAW = String.raw`
斩服少女|author bullying classwar comedy comingofage cosmichorror cult dystopia ensemble femalelead foundfamily henshin hype martial meta military nudity ojou orphan parody power psychosexual revenge school sleaze stylish surrealcomedy teencast tomboy tsundere tv unhinged gag
JOJO的奇妙冒险 不灭钻石|achrono adultcast alien author bodyhorror bossrush comedy delinquent disability ensemble gore hype malecast malelead mystery power revenge school shounen social stylish supernatural surrealcomedy travel tv unhinged urban urbanfantasy yandere
JOJO的奇妙冒险 飙马野郎|adultcast author chase comic comingofage competition cowboy delinquent desert disability eco ensemble foreign gamble gore guns hist hype malecast malelead mystery nudity philosophy power seinen social stylish supernatural travel unhinged wild
碧蓝之海|adultcast bar club coastal college comedy comingofage competition edu ensemble episodic femalelead idol incest iyashikei malecast malelead nudity otaku scuba seinen slapstick surrealcomedy tennis tsundere tv unhinged wholesome yandere dailylife gag
刃牙|adultcast bossrush boxing cgi coldopen competition crime delinquent ensemble foreign fugitive gore guns hetero hype judo malecast malelead martial nudity prison revenge seinen shounen surrealcomedy training tv unhinged
想要成为影之实力者|antihero asexual assassin chuuni comedy conspiracy cult elf espionage fantasy femalecast femharem gore hetero hype infoGap isekai kemono magic malelead meta misread mockhero parody politics power reincarnation satire school sword terror tv unrequited gag
异世界舅舅|achrono adultcast comedy dragon elf episodic fantasy femharem infoGap isekai magic malelead memmanip meta misread nudity otaku parody pov prison reincarnation revisekai satire seinen slapstick surrealcomedy tragedy travel tsundere tv urbanfantasy videogame wholesome gag
瑞克和莫蒂|adultcast coldopen comedy dense episodic exp hype lenLong parody robot satire scifi space unhinged westanim
辉夜大小姐想让我告白|archery club comedy duelmind ensemble episodic femalelead hetero hype infoGap iyashikei kuudere lovetriangle malelead meta ojou parody philosophy romance school seinen shounen slapstick surrealcomedy teencast tsundere tv wholesome dailylife gag
一人之下|conspiracy ensemble fullcolor hist hype malelead martial mystery philosophy power shounen social supernatural tv urban urbanfantasy wuxia zombie
暗杀教室|alien antihero assassin baseball bullying club comedy ensemble episodic foundfamily friendship guns hype infoGap malelead power school shounen social supernatural teacher teencast tragedy tv
一拳超人 第一季|adultcast alien anthropo bossrush comedy cyborg demon fitness henshin hype kaiju malecast malelead martial ninja parody power prophecy satire scifi seinen superhero supernatural surrealcomedy tv unhinged urban urbanfantasy gag
电锯人（漫画）|antihero author bodyhorror coldopen comedy comic comingofage conspiracy demon ensemble femdom foundfamily gore henshin humanpet hype malelead monsterboy monstergirl politics psychosexual revenge seinen shapeshift shounen social stylish supernatural survival terror unhinged unrequited urban urbanfantasy work
漂流少年|achrono animals baseball comingofage denpa dense desert ensemble episodic exp hetero isekai malelead mixedmedia mystery philosophy power puzzle school scifi social stylish supernatural surrealcomedy survival teencast tragedy travel tv wild
杀戮都市|adultcast alien antihero assassin bigbreast bodyhorror cgi chase coldopen comic cosmichorror crime deathgame ensemble gore guns hetero hype nudity philosophy royale scifi seinen sleaze social supernatural survival tension tragedy trains urban youkai
弥留之国的爱丽丝|adultcast bodyhorror coldopen comic deathgame dense drugs dystopia ensemble gamble gore guns hetero hype isekai mahjong malelead martial nudity parkour philosophy revenge royale seinen shounen social supernatural survival tension twist urban
亚人|antihero bodyhorror bullying cars chase coldopen comic conspiracy crime delinquent duelmind fugitive ghost gore guns hype malelead military mystery philosophy police power revenge seinen shapeshift suicide supernatural tension terror tragedy urban urbanfantasy
拾荒者统治|aliens2 bodyhorror coldopen dense exp len1 puzzle scifi space stylish survival westanim wild
无职转生|ageregression childcast comingofage demon familylife fantasy femharem hetero hikikomori isekai kemono langbarrier magic malelead medieval nudity ojou politics prog rehab reincarnation seinen sleaze social sword teacher timeskip training travel tsundere tv
赛博朋克 边缘行者|adultcast agegap ai cars classwar coldopen comingofage crime cyberpunk cyborg dense drugs dystopia ensemble gang gore guns hetero hype malelead nearfuture nudity orphan philosophy power robot romance scifi seinen social stylish timemanip tomboy tragedy tv urban
冰海战记|adultcast antihero coldopen comingofage foreign gore hetero hist hype malecast malelead medieval military orphan philosophy politics prog revenge seinen ships slavery social survival sword timeskip tragedy travel tv viking war
死亡笔记|achrono acting adultcast antihero assassin coldopen conspiracy crime dense detective duelmind espionage fugitive god infoGap malecast malelead mystery noir philosophy police seinen shounen supernatural tension timeskip tv twist unrequited urban urbanfantasy yandere youkai
孤独摇滚！|band cgdc chibi comedy comingofage episodic femalecast femalelead friendship hikikomori iyashikei lgbt meta mixedmedia rehab rockmusic rotoscope school seinen slapstick surrealcomedy teencast tv urban wholesome yuri dailylife gag
齐木楠雄的灾难|asexual basketball chuuni comedy episodic gyaru hype iyashikei kuudere malecast malelead meta parody power satire school shounen supernatural surrealcomedy teencast tsundere tv unhinged dailylife gag
迷宫饭|adultcast anthropo asexual chimera comedy curse dragon dungeon eco elf ensemble episodic fantasy femalelead food foundfamily ghost kemono lostcivil magic malelead medieval nudity politics power seinen tragedy travel tv wholesome
坂本日常|adultcast assassin comedy crime ensemble episodic espionage familylife foundfamily gang gore guns hype konbini malelead martial parody power school shounen slapstick teencast triad tv urban urbanfantasy yakuza gag
奇巧计程车|adultcast amnesia animalcast animals anthropo antihero aromantic cars coldopen crime dense ensemble fugitive gang hiphop idol malelead manzai mystery noir philosophy police puzzle satire seinen social tension tv twins twist urban work yakuza
大剑|adultcast bodyhorror coldopen conspiracy demon desert fantasy femalecast femalelead gore hype kuudere martial medieval monstergirl nudity orphan power rape revenge rural seinen shapeshift shounen snow sword tomboy tragedy travel tv urban
寄生兽 生命的准则|alien aliens2 anthropo bodyhorror cannibalism cgi coldopen comingofage crime delinquent femharem gore hetero hype lovetriangle malelead philosophy power rural school scifi seinen shapeshift social survival teencast tension tv unrequited urban urbanfantasy
无敌少侠|coldopen comingofage ensemble family fantasy fullcgi gore hype len2 superhero teencast travel twist westanim
约定的梦幻岛 第一季|bodyhorror childcast coldopen comingofage conspiracy ensemble escape fantasy femalelead foundfamily gore kids malelead mystery orphan philosophy puzzle shounen social survival tanned teencast tension tragedy tv
OVERLORD 骨王|adultcast antihero butler cgi coldopen conspiracy demon elf ensemble fantasy femharem hype isekai kingdom magic maid malelead medieval monsterboy monstergirl necro politics power seinen skeleton succubus travel tv videogame villainess virtualworld yandere
进击的巨人|adoption coldopen comingofage conspiracy dystopia ensemble fantasy gore hype kaiju kuudere malecast malelead medieval military mystery orphan postapoc prog revenge rural seinen shounen social steampunk survival sword teencast timeskip tragedy tv war
蓝色监狱|antihero athletics cgi coldopen competition ensemble football hype malecast malelead revenge royale school shounen social teencast tragedy tv
天元突破 红莲螺岩|adultcast animals anthropo aviation cgi classwar coldopen comedy comingofage desert dystopia ensemble foundfamily guns henshin hetero hype malelead military mixedmedia philosophy prog realrobot scifi social space superrobot sword timeskip travel tv unhinged urban war
炎拳|amputation antihero author bodyhorror coldopen comic comingofage denpa dystopia filmmaking gore hype malelead meta mystery philosophy politics postapoc power revenge seinen shounen slavery snow social suicide supernatural surrealcomedy survival tension torture tragedy unhinged urbanfantasy
葬送的芙莉莲|adoption aromantic asexual demon dragon dungeon elf ensemble episodic fantasy femalelead foreign foundfamily hetero iyashikei kuudere magic medieval philosophy prog religion rotoscope rural shounen slowburn snow social spear travel tv wholesome
异兽魔都|adultcast amnesia anthropo antihero author bodyhorror cgi classwar coldopen comedy curse demon dystopia ensemble fantasy food foundfamily fullcgi gore henshin hype magic malelead monsterboy mystery restaurant revenge seinen surrealcomedy travel tv unhinged urban urbanfantasy gag
灵能百分百|bullying club comedy comingofage cult delinquent demon disability ensemble exorcism fitness ghost hype iyashikei malecast malelead parody philosophy power satire school shounen slapstick social supernatural surrealcomedy teencast tv unhinged unrequited urban urbanfantasy dailylife gag
FLCL 特别的她|agegap alien band baseball bodyhorror comedy comingofage denpa dense episodic exp femalelead god guns hetero hype malelead meta moped nudity parody philosophy realrobot robot scifi slapstick stylish superrobot surrealcomedy teencast tv unhinged urban gag
怪物|adoption adultcast amnesia bodyhorror crime detective ensemble episodic foreign hist malecast malelead medicine mystery noir orphan philosophy police politics psychosexual revenge seinen slowburn social tension timeskip travel tv twins urban
夏日重现|adoption coastal coldopen denpa ensemble hype malelead mystery nudity orphan pov power puzzle religion rural shounen slapstick social supernatural survival tanned teencast tension timeloop tv twist unrequited urbanfantasy
狂赌之渊|antihero boardgame bodyhorror bullying cgi club coldopen deathgame delinquent duelmind femalecast femalelead gamble guns hype idol malelead masochism mystery ojou philosophy poker psychosexual royale school seinen shounen slavery social teencast tension tv villainess yandere
天国大魔境|adultcast bodyhorror coldopen comingofage conspiracy cyberpunk demon denpa dystopia ensemble femalelead gore guns malelead mystery nudity orphan postapoc prog puzzle scifi seinen survival tension travel tv unrequited
物理魔法使马修|adoption aromantic asexual bullying comedy dragon ensemble fantasy fitness food hype kuudere magic malecast malelead medieval parody power royale school shounen slapstick teencast tv unrequited gag
胆大党|achromatic acrobat alien author cgi comedy demon exorcism femalelead ghost gore gyaru henshin hetero hype malelead nudity school scifi shounen shrine social supernatural surrealcomedy teencast tragedy tv unhinged urbanfantasy youkai zombie gag
香格里拉·开拓异境|anthropo bossrush cgi coldopen comedy ensemble fantasy fugitive genderbend hetero hype isekai kemono malelead pov scifi shapeshift shounen slapstick sword travel tv unrequited videogame virtualworld gag
监狱学园|comedy ensemble femalecast femdom hetero lovetriangle malecast malelead nudity parody prison psychosexual school seinen slapstick sleaze surrealcomedy teencast torture tv unhinged yandere gag
刺客伍六七|amnesia animals assassin comedy cultivation episodic hetero hype malelead martial meta mystery parody philosophy power satire shapeshift slapstick social surrealcomedy tv urban gag
魔法禁书目录|ai conspiracy ensemble femharem gore hype kuudere magic malelead nun power school scifi shounen slapstick supernatural sword teencast tsundere tv urban urbanfantasy gag
赌博默示录|adultcast cardbattle classwar coldopen crime duelmind food gamble loop malecast malelead philosophy psychosexual seinen slavery survival tension tv
恶魔人 Crybaby|antihero athletics author bodyhorror coldopen comingofage cosmichorror curse demon drugs exp gore guns henshin hiphop hype malelead meta monsterboy myth nudity philosophy psychosexual revenge seinen shapeshift social stylish supernatural tragedy tv unhinged urban urbanfantasy war
吊带袜天使|adultcast angel antihero aromantic chibi comedy demon episodic exp femalelead ghost god guns gyaru henshin hetero hype mixedmedia monstergirl nudity parody psychosexual satire sleaze stylish supernatural surrealcomedy sword tv twins unhinged unrequited urbanfantasy gag
86 -不存在的战区-|achrono ai cgi classwar coldopen dystopia ensemble femalelead guns hype kuudere malelead military nudity philosophy politics pov prog proxybattle realrobot robot scifi seinen social survival teencast tragedy tv unrequited war
间谍过家家|adoption assassin comedy conspiracy crime ensemble episodic espionage fakelove familylife femalelead foreign foundfamily hetero hype iyashikei malelead parenthood parody politics power school shounen slapstick supernatural surrealcomedy teencast tv unrequited urban wholesome dailylife gag
在下坂本，有何贵干？|bullying cbdc comedy comingofage delinquent episodic iyashikei malelead parody school seinen shounen surrealcomedy teencast tv unhinged wholesome dailylife gag
Fate 系列（含 Zero）|coldopen conspiracy deathgame duelmind ensemble fantasy hist hype magic myth power proxybattle royale seinen tragedy tv
我的英雄学院|bullying comedy competition crime cultivation ensemble hype malecast malelead power school shounen superhero teencast travel tv urbanfantasy
男子高中生的日常|cbdc comedy ensemble episodic iyashikei malecast malelead meta parody satire school shounen slapstick tanned teencast tomboy tv urban wholesome dailylife gag
日常|achrono bodyhorror cgdc chibi comedy drawing ensemble episodic exp femalecast femalelead football iyashikei lovetriangle parody robot school shounen slapstick surrealcomedy teencast tsundere tv unhinged wrestling dailylife gag
拳愿阿修罗|adultcast athletics bossrush boxing coldopen competition ensemble gamble gore hist hype malecast malelead martial revenge seinen shounen training tv wrestling yandere
诚如神之所说|bodyhorror bossrush chase coldopen deathgame god gore hype malelead nudity puzzle royale school seinen shounen social supernatural survival teencast tension tragedy tv
达尔文游戏|deathgame ensemble gang gore guns hype malelead martial mystery nudity philosophy power royale samurai scifi shounen survival sword tension tv twins urban yandere
见面5秒开始战斗|cgi conspiracy deathgame hype magic malelead power royale seinen social supernatural tsundere tv urban urbanfantasy
天空侵犯|bodyhorror deathgame ensemble femalelead gore guns hype isekai maid memmanip mystery nudity royale shounen slapstick suicide survival sword tv urban gag
未来日记|bisexual bodyhorror cgi crime deathgame femalelead god gore guns hetero hype malelead mystery orphan philosophy prophecy royale shounen slapstick supernatural survival tanned tension terror tv urban urbanfantasy yandere gag
惊爆游戏|achrono bodyhorror coastal deathgame femalelead gore hetero hikikomori hype malelead nudity philosophy royale scifi seinen suicide survival tv videogame wild
国王游戏|bodyhorror deathgame gore malelead mystery royale school social supernatural surrealcomedy survival tragedy tsundere tv urbanfantasy
弹丸论破 动画|ai amnesia bodyhorror cgi deathgame detective ensemble gore gyaru idol kuudere malelead mystery otaku philosophy royale school scifi surrealcomedy survival tanned teencast tension tv yandere
学园默示录|assassin bodyhorror ensemble femalelead femharem gore guns hetero hype lovetriangle malelead military nudity ojou pandemic police school shounen sleaze social supernatural survival sword teencast tsundere tv unrequited urbanfantasy zombie
火星异种|adultcast alien animals bodyhorror ensemble gore henshin hype malelead scifi seinen space survival tragedy tv war
东京喰种（漫画）|adultcast bodyhorror cannibalism comic comingofage cosmichorror dystopia experiment gore hetero hype kuudere malelead mystery myth philosophy police seinen shapeshift supernatural survival twins urbanfantasy
拳愿阿修罗 续|bossrush coldopen competition ensemble fullcgi gore hype malecast malelead martial power seinen training tv
范马刃牙|animals bodyhorror bossrush boxing cgi coldopen competition gore hype malecast malelead martial seinen shounen surrealcomedy training tv unhinged
刃牙道|bossrush coldopen comic competition ghost gore hype malecast malelead martial samurai seinen shounen sword training tv unhinged
剑风传奇|adultcast antihero bodyhorror classwar comingofage demon dystopia fantasy foundfamily gore hype malecast malelead medieval military nudity philosophy politics revenge seinen social supernatural survival sword tanned tomboy travel tsundere tv war
无限之住人|adultcast bodyhorror hist hype malelead ninja rape revenge samurai seinen supernatural sword tragedy travel tv
噬谎者（漫画）|adultcast alien antihero comic crime deathgame gamble gore guns hype lgbt mafia malecast malelead martial philosophy poker seinen tension terror
尸鬼|adultcast coldopen cult ensemble gore medicine mystery psychosexual rural seinen supernatural tension tragedy tv vampire
寒蝉鸣泣之时|achrono boardgame bodyhorror chibi club denpa ensemble femalecast gore hist malelead mystery myth philosophy police rural shrine supernatural surrealcomedy teencast tension timeloop tragedy tv urbanfantasy
斩·赤红之瞳！|adultcast antihero assassin bodyhorror crime demon fantasy femharem gore guns henshin hetero hype kaiju kemono kuudere lovetriangle malelead nekomimi philosophy politics power shapeshift shounen social sword tension tomboy travel tsundere tv
学园孤岛|achrono animals bodyhorror cgdc cgi club comingofage ensemble femalecast femalelead gore horti iyashikei mystery nudity philosophy postapoc school seinen supernatural survival teacher tv zombie dailylife
极黑的布伦希尔德|astro club fantasy femalecast femharem gore malelead mystery nudity power school scifi social tv urbanfantasy
妖精的旋律|amnesia anthropo bodyhorror coastal experiment femalecast femalelead fugitive gore hetero hype interspecies kemono lovetriangle malelead military monstergirl nudity philosophy power revenge seinen sleaze social supernatural tsundere tv urbanfantasy yandere
黑之契约者|antihero assassin conspiracy crime detective episodic espionage gore hype kuudere mafia malelead mystery noir police power scifi terror triad tv urban urbanfantasy yakuza
甲铁城的卡巴内瑞|agegap bodyhorror cgi fantasy femalelead gore guns hist hype kaiju malelead nudity pandemic postapoc rotoscope social steampunk supernatural trains travel tv zombie
死囚乐园|antihero deathgame did experiment gore guns hype malelead nudity power prison rehab scifi shounen social supernatural survival tanned tv urbanfantasy
地狱乐|adultcast antihero bodyhorror crime cultivation deathgame god gore hetero hist hype malecast martial mystery ninja nudity philosophy power religion royale samurai shounen supernatural survival sword tragedy travel tv
虐杀器官|adultcast antihero assassin conspiracy cyberpunk dystopia foreign fugitive gore guns hetero hype malecast malelead military movie nudity philosophy politics scifi terror urban war
巨虫列岛|bodyhorror bullying cgi ensemble femalecast femalelead gore hype movie mystery nudity rural seinen sleaze social surrealcomedy survival teencast tension tomboy wild
大逃杀|chase crime deathgame delinquent dystopia gore lenFilm livefilm royale seinen survival teencast tension
全职猎人|assassin crime cultivation ensemble fantasy food hype kuudere malecast malelead power revenge shounen teencast travel tv urbanfantasy
钢之炼金术师 FA|alchemy bodyhorror comingofage cyborg disability ensemble fantasy hype kuudere malecast malelead military necro orphan philosophy politics power religion revenge shounen slapstick social steampunk travel tv urbanfantasy war gag
反叛的鲁路修|classwar hype malelead military politics power realrobot robot scifi social tension tv urbanfantasy war
王者天下|ancientchina cgi comingofage foreign hist hype malecast malelead martial military politics seinen social sword tv war
排球少年!!|antihero club comedy comingofage competition ensemble fitness kuudere malecast malelead school shounen social teencast tv volleyball
灌篮高手|basketball club coastal comedy competition delinquent edu ensemble iyashikei malecast malelead school shounen social teencast tv unrequited dailylife
强风吹拂|adultcast athletics cbdc cgi club college competition ensemble fitness food hetero malecast malelead rehab social tanned trains tv twins
三月的狮子|adoption adultcast baseball boardgame brokenfamily club comingofage familylife food foundfamily iyashikei malelead philosophy rehab school seinen shogi social tv unrequited urban dailylife
花牌情缘|athletics bullying cgi club comingofage competition ensemble femalelead hetero iyashikei josei karuta lovetriangle school slapstick social teencast tomboy tv unrequited dailylife
编舟记|adultcast comingofage edu ensemble hetero iyashikei malelead meta office ol philosophy social tv work writing dailylife
白箱|acting adultcast cars cgdc comedy comingofage drawing edu ensemble femalecast femalelead iyashikei kuudere meta office ol otaku social teencast tv urban work dailylife
比宇宙更远的地方|acting cgdc cgi comedy comingofage edu ensemble familylife femalecast femalelead foreign foundfamily konbini mahjong orphan school ships snow social teencast travel tv wild work
来自深渊|anthropo bodyhorror chibi childcast cosmichorror crossdress curse dungeon eco ecohorror fantasy femalelead food lostcivil malelead mystery nudity orphan philosophy robot school scifi seinen social steampunk survival travel tv wild
少女终末旅行|ai cgdc cgi chibi eco episodic femalecast femalelead guns iyashikei kuudere langbarrier lostcivil military philosophy photo postapoc robot scifi seinen snow survival tank travel tv urban dailylife
宝石之国|anthropo astro cgi coastal comingofage fantasy femalecast fullcgi hype mixedmedia mystery philosophy seinen shapeshift slapstick snow social survival sword tv twins war work
紫罗兰永恒花园|adultcast agegap assassin comingofage disability episodic fantasy femalelead foreign guns hetero hist iyashikei kuudere military orphan philosophy rehab social steampunk tragedy trains travel tv war work writing dailylife
虫师|adultcast animals coastal cult eco ecohorror episodic exorcism fantasy hist iyashikei malelead monstergirl mystery myth philosophy rural seinen snow supernatural tragedy travel tv urbanfantasy wild youkai dailylife
夏目友人帐|adoption brokenfamily cbdc comingofage episodic exorcism foundfamily friendship genderbend iyashikei len3 malecast malelead orphan rehab rural school shapeshift social supernatural teencast tv wholesome youkai dailylife
四月是你的谎言|ancientchina band cgi classical comingofage femalelead hetero iyashikei malelead philosophy rehab school shounen slapstick social teencast tomboy tsundere tv unrequited dailylife gag
未闻花名|bullying comingofage femalelead hetero hikikomori iyashikei kuudere malelead rural social supernatural teencast tsundere tv dailylife
火影忍者|achrono assassin bullying childcast comedy comingofage ensemble fantasy foundfamily genderbend hetero hype lovetriangle malelead martial ninja orphan power royale school shounen slapstick social supernatural teencast travel tv unrequited gag
海贼王|adultcast antihero comedy conspiracy crime cyborg dystopia ensemble fantasy food foundfamily fugitive hype lostcivil malelead monsterboy pirate politics power prophecy ships shounen slapstick social sword travel tv war gag
死神|achrono afterlife bodyhorror demon disability ensemble exorcism ghost hype isekai kuudere langbarrier malelead ninja philosophy power revisekai school shounen supernatural sword tanned timemanip tomboy travel tsundere tv urbanfantasy
银魂（正篇）|adultcast alien anthropo comedy crime ensemble episodic foundfamily hist homeless hype malelead meta moped ninja parody police sadism samurai satire scifi shounen slapstick social space surrealcomedy sword tv gag
七大罪|agegap animals antihero bar comedy demon ensemble fairy fantasy hetero hype lovetriangle magic malelead medieval nudity power revenge shounen sleaze spear supernatural sword travel tv
食戟之灵|comedy edu ensemble food foundfamily malelead nudity school shounen sleaze tanned teencast tentacle tsundere tv
交响诗篇|adultcast aviation bullying cohabit comingofage cult eco ensemble femalelead foundfamily guns hetero hype kuudere malelead military parenthood philosophy politics realrobot scifi ships social superrobot surf travel tv unrequited war
星空清理者|adultcast cult denpa ensemble episodic femalelead hetero iyashikei lovetriangle malelead philosophy politics scifi seinen social space tanned tv unrequited work dailylife
宇宙兄弟|adultcast agegap astro aviation cgi comedy edu ensemble foreign iyashikei malelead robot scifi seinen space tv work dailylife
吹响吧！上低音号|band classical club comingofage ensemble femalecast femalelead hetero iyashikei school social teencast tv unrequited dailylife
平家物语|adoption archery classiclit femalelead hist military orphan philosophy politics religion samurai ships social supernatural timeskip tomboy trans tv war
药屋少女的呢喃|adultcast alchemy ancientchina aromantic detective drugs edu episodic femalelead food foreign hetero hist maid makeup medicine mystery nekomimi politics pregnancy slavery social survival tv unrequited work
高达 铁血的奥尔芬斯|bl coldopen conspiracy ensemble hype len2 malelead military politics realrobot robot scifi seinen social spaceopera teencast tragedy tv war
机动战士Z高达|adultcast antihero cbdc ensemble familylife femboy guns hetero malelead military politics power realrobot revenge scifi social space spaceopera sword tv war
闪光的哈萨维|adultcast antihero cgi eco hype malelead military movie politics realrobot scifi social terror tragedy
超智游戏|adultcast antihero athletics baseball blackmail coldopen competition duelmind gamble infoGap malecast malelead philosophy seinen tension tv
欺诈游戏|adultcast coldopen comingofage conspiracy deathgame duelmind ensemble femalelead gamble infoGap len1 live malelead philosophy seinen social tension twist
冰菓|classiclit club comingofage cosplay detective episodic filmmaking hetero iyashikei malelead mystery otaku rural school shrine teencast tsundere tv dailylife
心理测量者 第一季|adultcast bodyhorror classwar crime cyberpunk detective femalelead gore guns hype malelead nudity philosophy police politics robot scifi tension terror tragedy tv urban
攻壳机动队 SAC|adultcast ai cgi conspiracy crime cyberpunk cyborg detective dystopia ensemble episodic femalelead guns hype malecast memmanip military mystery philosophy police politics realrobot robot scifi seinen tv urban work
全部成为F|adultcast ai college crime detective did fugitive mystery philosophy prison scifi social teacher tension timeskip tv
只有我不在的街道|ageregression bullying cgi childcast crime detective ensemble hetero kuudere malelead mystery philosophy power revenge rural school seinen snow social supernatural teacher tension timemanip timeskip tv urbanfantasy
重启咲良田|amnesia club detective fantasy femalelead hetero kuudere meta mystery philosophy power school scifi supernatural timemanip tragedy tv urbanfantasy
20世纪少年（漫画）|achrono cbdc comic comingofage conspiracy cult detective ensemble foreign foundfamily hist homeless malelead musical mystery nudity philosophy police robot rockmusic scifi seinen social tension timeskip urban
乱步奇谭|bl classiclit crime detective femboy lgbt malelead mystery noir philosophy social surrealcomedy teencast tv
神的记事本|adultcast coldopen conspiracy crime detective ensemble episodic gang hikikomori malelead mystery noir philosophy seinen teencast tv urban yakuza
GOSICK|bullying crime cult detective femalelead foreign guns hetero hist kuudere lovetriangle malelead mystery school shounen social timeskip tomboy trains tsundere tv
天才麻将少女|boardgame cgdc cgi club competition ensemble feet femalecast femalelead food ghost iyashikei kuudere lgbt mahjong nudity ojou power school seinen teencast tv yuri dailylife
境界触发者|alien ensemble foundfamily fugitive guns hype isekai malecast malelead military power robot royale school scifi shounen sword teencast tv urbanfantasy work
无头骑士异闻录|achrono antihero crime delinquent dullahan ensemble femalelead gang hetero hype malelead motorcycle mystery myth otaku school seinen supernatural tv urban urbanfantasy yandere
古畑任三郎|adultcast coldopen comedy crime detective duelmind episodic len3 live mystery police tension
相棒|adultcast coldopen crime detective duelmind episodic friendship lenLong live mystery office police tension
神探夏洛克（前两季）|adultcast coldopen conspiracy dense detective duelmind friendship len2 live mystery police tension twist
半泽直树|adultcast conspiracy econ friendship hype len2 live morality office politics revenge social tension work
Legal High|adultcast comedy courtroom duelmind episodic friendship len2 live satire tension work
白色巨塔|adultcast duelmind len2 live medicine morality philosophy politics social tension tragedy work
诈欺猎人|adultcast coldopen con crime duelmind episodic len1 live mystery police revenge tension
赌博破戒录|adultcast cardbattle classwar crime food gamble malecast malelead philosophy seinen slavery survival tension tv
斗牌传说|adultcast antihero competition crime gamble hist mahjong malelead noir philosophy police seinen tension timeskip tv yakuza
Hellsing Ultimate|adultcast antihero bodyhorror butler cannibalism femalelead foreign gore guns hype kemono malecast malelead military monsterboy monstergirl noir religion seinen slapstick supernatural tomboy tv urban urbanfantasy vampire war
漂流武士|adultcast antihero archery aviation cgi comedy deathgame dragon elf fantasy gore guns hist hype isekai kingdom langbarrier magic malecast malelead samurai seinen sword travel tv war
忍杀|cyberpunk henshin hype meta ninja oiran parody revenge satire scifi surrealcomedy tv urbanfantasy yakuza gag
阿松|adultcast cbdc comedy episodic familylife femboy hikikomori iyashikei malecast malelead meta nekomimi otaku parody satire slapstick surrealcomedy tv twins dailylife gag
游戏三人娘|cgdc club comedy episodic femalecast femalelead gyaru iyashikei makeup meta ojou parody school seinen slapstick surrealcomedy teencast tv dailylife gag
凉宫春日的忧郁|achrono alien baseball club comedy ensemble episodic femalelead filmmaking iyashikei kuudere magic maid malelead meta mystery otaku parody philosophy school scifi supernatural teencast timemanip tsundere tv unrequited urbanfantasy dailylife gag
幸运星|baseball cgdc cheer comedy comingofage ensemble episodic femalecast femalelead iyashikei kuudere meta mixedmedia ojou otaku parody philosophy school shounen shrine teencast tsundere tv twins videogame dailylife gag
阿滋漫画大王|cgdc comedy comingofage ensemble episodic femalecast femalelead iyashikei kuudere school shounen slapstick surrealcomedy teacher teencast tomboy tv unrequited dailylife gag
星际牛仔|adultcast antihero cowboy crime cyberpunk cyborg drugs ensemble episodic femalelead foundfamily gamble guns hype malelead martial noir philosophy police scifi social space terror tomboy travel tv work yakuza
混沌武士|adultcast antihero assassin comedy drugs episodic femalelead gore hiphop hist hype kuudere malelead martial ninja orphan politics religion rural samurai shounen sword tanned travel tv yakuza
玲音|ai amnesia bullying conspiracy cyberpunk denpa drugs femalecast femalelead meta mystery philosophy pov religion school scifi social suicide supernatural trains tv urban zombie
新世纪福音战士|alien angel brokenfamily comingofage conspiracy denpa dystopia espionage foundfamily gore hype kaiju kuudere malelead military mystery philosophy politics postapoc psychosexual realrobot religion scifi social superrobot teencast trains tsundere tv
机动战舰抚子号|adultcast comedy ensemble femharem food hetero hype kuudere lovetriangle meta otaku parody realrobot scifi space spaceopera tv gag
死亡代理人|adultcast ai amnesia comingofage conspiracy cyberpunk denpa detective dystopia femalelead fugitive guns kuudere malelead mystery noir pandemic philosophy police postapoc robot scifi travel tv
兽娘动物园|animals cgdc cgi comedy desert edu fantasy femalecast femalelead fullcgi iyashikei kemono kids travel tv wild yuri
Level E|alien amnesia baseball comedy episodic henshin mermaid meta parody power scifi shapeshift shounen space superhero surrealcomedy tv gag
幽游白书|comedy delinquent demon hype malecast martial power school shounen supernatural terror travel tv urbanfantasy
岸边露伴一动不动|adultcast author bodyhorror coldopen episodic fitness gore malecast malelead mystery power puzzle seinen shounen supernatural tv urbanfantasy
恶魔城|adultcast coldopen conspiracy demon fantasy gore hist hype len3 martial religion tragedy vampire westanim
万神殿|adultcast ai anthology conspiracy cyberpunk dense fantasy len2 nearfuture puzzle scifi teencast tension tragedy virtualworld westanim
爱、死亡与机器人|anthology bodyhorror cgi coldopen cyberpunk exp gore len3 mixedmedia scifi stylish westanim
马男波杰克|adultcast animals anthropo coldopen comedy depression episodic lenLong philosophy satire social westanim
探险活宝|comingofage episodic exp fantasy friendship isekai kids lenLong postapoc surrealcomedy timemanip travel westanim wholesome
花园墙外|comingofage fairy fantasy friendship kids len1 lenShort mystery supernatural surrealcomedy westanim wholesome
重力瀑布|comedy comingofage conspiracy episodic kids len2 mystery satire supernatural twins westanim wholesome
蝙蝠侠动画系列|adultcast coldopen conspiracy crime detective episodic len3 mafia noir superhero tension urban westanim
一起一起这里那里|cbdc cgdc comedy episodic femalelead femharem hetero iyashikei kuudere malelead nekomimi romance school seinen shounen slapstick teencast tsundere tv wholesome dailylife gag
请问您今天要来点兔子吗？|cgdc childcast episodic femalecast femalelead foreign iyashikei kuudere maid nudity seinen teencast tsundere tv work dailylife
摇曳露营△|animals cgdc club comedy cycle edu episodic femalecast femalelead food iyashikei kuudere moped rural school seinen teencast travel tv yuri dailylife
悠哉日常大王|achrono agri cgdc childcast comingofage ensemble episodic femalecast femalelead horti iyashikei kuudere rural school seinen tomboy tv wild dailylife
飞翔的魔女|agri episodic familylife femalecast femalelead food ghost iyashikei magic rural shounen supernatural tanned teencast tv urbanfantasy witch dailylife
干物妹！小埋|cgdc chibi comedy disability ensemble familylife femalecast femalelead food iyashikei otaku parody school seinen tv urban dailylife gag
轻音少女|band cgdc club comedy comingofage ensemble episodic femalecast femalelead food iyashikei rockmusic school seinen slapstick teencast tomboy tsundere tv dailylife gag
玉子市场|animals anthropo badminton cgdc club comedy comingofage ensemble episodic familylife femalecast femalelead food hetero iyashikei kuudere school surrealcomedy tanned teencast tsundere tv urban dailylife gag
中二病也要谈恋爱！|cgi chuuni club comedy comingofage femalelead hetero iyashikei malelead parody school shounen slapstick social teencast tv dailylife gag
我的青春恋爱物语果然有问题|antihero bisexual bullying chuuni club comedy episodic femharem harem hetero hikikomori iyashikei kuudere lovetriangle malelead meta philosophy satire school social teencast tennis tsundere tv dailylife
笨蛋、测验、召唤兽|cbdc comedy ensemble episodic harem hype otaku parody romance school shounen slapstick teencast tv
学生会的一己之见|bullying club comedy cosplay femalecast femharem hetero lgbt malelead meta ojou otaku parody school surrealcomedy teencast tomboy tv videogame gag
摇曳百合|cgdc club comedy episodic femalecast femalelead iyashikei kuudere lgbt lovetriangle meta school slapstick surrealcomedy teencast tsundere tv twins yuri dailylife gag
别对映像研出手！|cgdc club comedy comingofage drawing edu ensemble femalecast femalelead filmmaking iyashikei meta otaku seinen surrealcomedy tanned teencast tomboy travel tv urban urbanfantasy dailylife gag
四叠半神话大系|adultcast altu club college comedy comingofage cowboy cult cycle ensemble episodic god hetero hikikomori lgbt malelead meta mixedmedia mystery myth philosophy proxybattle satire surrealcomedy tennis timemanip tv gag
乒乓|bullying cgi club coastal comingofage competition delinquent ensemble flash langbarrier malecast malelead philosophy pingpong rotoscope school seinen social teacher teencast timeskip tv videogame
海马|alien amnesia bodyhorror bodyswap childcast classwar cosmichorror crime cyberpunk denpa drugs dystopia episodic fugitive genderbend hetero malelead memmanip mystery philosophy postapoc psychosexual scifi space terror tragedy travel tv
兽爪|adultcast bodyhorror conspiracy demon denpa femalelead fugitive gore hetero hype lovetriangle malelead mixedmedia monstergirl nudity psychosexual samurai shapeshift slapstick supernatural surrealcomedy sword tv unrequited urbanfantasy gag
春宵苦短，少女前进吧！|adultcast author bar college comedy comingofage exp femalelead hetero lenFilm lgbt movie philosophy romance stylish surrealcomedy trains unhinged urban gag
心灵游戏|afterlife chase comingofage denpa dense exp lenFilm malelead movie philosophy stylish surrealcomedy yakuza
红辣椒|adultcast cyberpunk denpa detective fantasy femalelead malecast movie mystery myth nudity philosophy police scifi tension terror tragedy
未麻的部屋|acting adultcast bodyhorror feet femalelead filmmaking idol modeling movie noir nudity philosophy social tension tragedy work
千年女优|acting adultcast agegap biopic classwar comingofage denpa fantasy femalelead filmmaking fugitive hetero hist isekai meta movie snow social sword timeskip trains unrequited war work
东京教父|adultcast brokenfamily classwar comedy delinquent ensemble familylife femalelead foundfamily homeless langbarrier lgbt malelead movie nudity rotoscope snow social surrealcomedy tanned trans travel urban yakuza gag
阿基拉|antihero bodyhorror conspiracy crime cyberpunk dystopia gang gore guns hype malecast malelead military motorcycle movie myth nudity orphan philosophy politics postapoc power prophecy scifi seinen supernatural travel urban urbanfantasy
蒸汽男孩|comingofage exp family foreign fugitive hist hype lenFilm malelead military movie ojou power scifi social steampunk stylish teencast travel
天使之卵|angel bodyhorror dystopia fairytale fantasy femalelead foreign lostcivil movie myth nodialogue philosophy postapoc religion social survival tank tragedy urbanfantasy
攻壳机动队 1995|adultcast ai cgi crime cyberpunk cyborg dystopia espionage femalelead gore guns hype malecast movie noir nudity philosophy police robot scifi seinen urban
BLAME!|ai bodyhorror cosmichorror cyberpunk cyborg fullcgi gore guns hype malelead movie philosophy postapoc robot scifi seinen social survival
希德尼娅的骑士|alien cgi cosmichorror fantasy femharem fullcgi hetero hype malelead military nudity philosophy postapoc realrobot robot scifi seinen space survival tragedy tv
恶童|acrobat cars childcast comingofage conspiracy crime foundfamily fugitive gang guns homeless hype malecast malelead movie nudity orphan parkour philosophy seinen supernatural urban urbanfantasy yakuza
蓦然回首|autobio comingofage drawing femalecast femalelead hikikomori iyashikei meta movie otaku philosophy rehab rotoscope rural school social work dailylife
再见绘梨（漫画）|acting comic comingofage disability familylife femalelead filmmaking malelead meta philosophy pov school shounen social teencast
普罗米亚|adultcast ai bl cgi classwar dragon dystopia hype lgbt malelead motorcycle movie philosophy politics postapoc power realrobot robot satire scifi superrobot terror urban
REDLINE|adultcast alien anthropo cars competition crime cyberpunk cyborg femalelead gamble hetero hype idol mafia malecast malelead motorcycle movie nudity politics robot scifi space
天元突破 剧场版|adultcast animals anthropo aviation cgi classwar comedy comingofage desert dystopia foundfamily guns henshin hetero hype malelead military mixedmedia movie philosophy realrobot scifi social superrobot sword timeskip travel urban war
斩服少女 OVA|bullying classwar comedy comingofage cosmichorror cult dystopia femalelead foundfamily henshin hype meta military nudity ojou orphan parody power psychosexual revenge school sleaze surrealcomedy teencast tomboy tsundere tv gag
吊带袜天使 新作|amfootball angel antihero chibi comedy crossdress demon episodic familylife femalelead ghost guns henshin hype mixedmedia monstergirl nudity parody psychosexual sleaze stopmotion supernatural surrealcomedy sword tv twins unrequited urban urbanfantasy gag
千与千寻|anthropo childcast comingofage curse dragon fantasy femalelead god inn isekai magic memmanip movie myth social supernatural trains travel urbanfantasy witch work youkai
幽灵公主|adultcast animals archery bodyhorror curse demon disability exiled fantasy femalelead god guns hist hype malelead movie myth philosophy revenge rural samurai social tomboy travel urbanfantasy war wild
风之谷|adultcast aviation cosmichorror cult dystopia eco ecohorror elderlylead fantasy femalelead guns horti hype kaiju lostcivil military movie nudity orphan philosophy politics postapoc scifi social survival tank travel war
天空之城|adultcast aviation eco exiled fantasy femalelead fugitive guns hetero lostcivil malecast malelead military movie pirate robot scifi steampunk trains travel
龙猫|childcast eco familylife fantasy femalecast femalelead god horti iyashikei kids movie rural supernatural travel urbanfantasy wild youkai dailylife
魔女宅急便|adultcast animals aviation coastal comingofage drawing fantasy femalecast femalelead iyashikei kids magic motorcycle movie pregnancy social travel urban urbanfantasy witch work dailylife
红猪|adultcast agegap anthropo aviation coastal comedy fairytale foreign fugitive guns hetero hist hype interspecies malecast malelead military movie philosophy pirate social travel war
哈尔的移动城堡|agegap aviation cgi comingofage curse demon disability elderlylead fairytale fantasy femalelead foundfamily hetero magic maid movie politics rural shapeshift social steampunk travel war witch
悬崖上的金鱼姬|anthropo chibi childcast coastal eco familylife fantasy femalelead god kids magic malelead mermaid movie rural ships swim travel urbanfantasy
起风了|adultcast aviation biopic disaster drawing foreign hetero hist malelead marriage movie social timeskip trains war work
你想活出怎样的人生|adoption animals anthropo archery autobio bullying cgi comingofage fairytale familylife fantasy hist malelead movie orphan pregnancy rural social supernatural travel war
你的名字。|altu bodyswap comingofage eco femalelead genderbend hetero lenFilm malelead memmanip movie mystery myth romance rural school shrine social stylish supernatural teencast timeloop tragedy trains urban urbanfantasy wholesome
天气之子|brokenfamily comingofage eco familylife femalelead foundfamily god guns hetero iyashikei magic malelead movie myth prophecy restaurant social supernatural urban urbanfantasy work dailylife
铃芽之旅|agegap animals cgi comingofage disaster eco familylife fantasy femalelead foundfamily god hetero magic movie mystery orphan parenthood supernatural travel urbanfantasy
秒速5厘米|archery comingofage denpa femalelead hetero iyashikei malelead moped movie school social surf timeskip trains travel dailylife
言叶之庭|cgi comingofage drawing hetero iyashikei lenFilm malelead movie philosophy psychosexual romance school slowburn social stylish teencast urban wholesome dailylife
声之形|bullying comingofage disability femalelead hetero iyashikei langbarrier malelead movie philosophy photo pov rehab school social teencast timeskip urban dailylife
夏日大作战|altu anthropo baseball cardbattle cgi comedy comingofage ensemble fakelove familylife femalelead hetero hype kemono malelead movie robot rural scifi social tanned virtualworld war work
狼的孩子雨和雪|agri animals comingofage eco familylife fantasy femalelead hetero interspecies iyashikei kemono malelead movie myth parenthood philosophy rural school shapeshift snow social urban urbanfantasy werewolf dailylife
怪物之子|adoption animalcast anthropo brokenfamily bullying cgi comedy comingofage cultivation familylife fantasy foundfamily god hype isekai kemono malelead martial movie orphan philosophy social supernatural sword timeskip travel urbanfantasy youkai
穿越时空的少女|baseball cbdc comingofage femalelead hetero lenFilm lovetriangle movie mystery romance school scifi social teencast timeloop timemanip tomboy tragedy wholesome
未来的未来|animals cgi comedy comingofage familylife fantasy iyashikei malelead movie parenthood pregnancy social timemanip trains travel urban urbanfantasy dailylife
攻壳机动队2 无罪|adultcast ai cgi cyberpunk cyborg femalelead guns hype kuudere malecast malelead martial military movie noir philosophy photo police religion robot scifi seinen ships urban
机动警察 剧场版2|adultcast coldopen conspiracy duelmind lenFilm military movie police politics realrobot slowburn tension
老人Z|adultcast ai college comedy cyberpunk elderlylead femalelead hype malelead military movie politics realrobot rehab robot satire scifi social urbanfantasy
MEMORIES|adultcast anthology bodyhorror comedy cyberpunk dystopia episodic guns malecast malelead military moped movie mystery philosophy scifi seinen social space steampunk tank travel war work
大都会|ai cgi classwar crime cyberpunk detective dystopia femalelead foreign fugitive guns hetero malelead movie philosophy police politics robot scifi social terror travel urban
夏日幽灵|afterlife bullying comingofage femalelead foundfamily ghost hetero malelead movie social suicide supernatural teencast urbanfantasy
企鹅公路|animals bullying cgi childcast comingofage eco femalelead iyashikei kids malelead movie mystery philosophy rural school scifi social swim dailylife
海兽之子|amnesia animals astro bullying cgi childcast coastal comingofage cosmichorror eco femalelead handball monsterboy movie mystery myth philosophy school seinen ships social space supernatural swim urban
鹿王|adoption agri fantasy foundfamily fugitive hype malelead medicine movie orphan pandemic politics slavery social tragedy travel war wild
言叶之庭 短篇|cgi comingofage drawing hetero iyashikei lenShort malelead movie philosophy psychosexual romance school slowburn social stylish teencast urban wholesome dailylife
海贼王（漫画）|adultcast comedy comic conspiracy crime ensemble fantasy foundfamily fugitive hype lostcivil malecast malelead military myth pirate politics power prophecy ships shounen slapstick slavery sword terror travel war gag
进击的巨人（漫画）|adultcast classwar comic comingofage dystopia ensemble fantasy gore henshin hype kaiju kuudere malelead military mystery myth philosophy politics postapoc power religion revenge shapeshift shounen social steampunk survival sword tragedy
钢之炼金术师（漫画）|adultcast alchemy bodyhorror cars comedy comic disability ensemble fantasy gore guns hetero hist hype kuudere magic malecast malelead military philosophy politics power shounen social steampunk tragedy travel tsundere war
灌篮高手（漫画）|basketball club comedy comic competition delinquent ensemble hetero malecast malelead philosophy rehab school shounen social teencast unrequited
浪客行|adoption agri biopic classiclit comic comingofage cultivation disability gore hetero hist hype langbarrier malelead martial orphan philosophy rural samurai seinen social survival sword tragedy travel war
20世纪少年|achrono cbdc comic comingofage conspiracy cult detective ensemble foreign foundfamily hist homeless malelead musical mystery nudity philosophy police robot rockmusic scifi seinen social tension timeskip urban
怪物（漫画）|achrono adoption adultcast assassin comic crime detective ensemble episodic foreign gore hist malelead medicine mystery noir orphan philosophy police seinen social suicide tension twins
寄生兽（漫画）|alien bodyhorror comic delinquent eco gore hetero hype malelead philosophy power school scifi seinen shapeshift social
剑风传奇（漫画）|adultcast antihero bodyhorror comic curse demon disability fairy fantasy foreign foundfamily gore hype malelead military nudity philosophy politics religion revenge seinen social survival sword timeskip tragedy travel war
炎拳（漫画）|amputation antihero bodyhorror comic comingofage denpa dystopia filmmaking gore hype malelead meta mystery philosophy politics postapoc power revenge shounen slavery snow social suicide supernatural surrealcomedy survival tension torture tragedy urbanfantasy
电锯人 第二部|antihero bodyhorror comedy comic comingofage demon ensemble femdom foundfamily gore henshin humanpet hype malelead monsterboy monstergirl politics psychosexual revenge shapeshift shounen social supernatural survival terror unrequited urban urbanfantasy work
阿拉蕾|alien angel anthropo baseball cars chibi comedy comic familylife iyashikei magic meta motorcycle parody power realrobot reincarnation robot school scifi shounen slapstick space surrealcomedy timemanip travel urbanfantasy dailylife gag
JOJO的奇妙冒险 第一部|bisexual bullying comic cultivation foreign gore hetero hist hype malecast malelead power shounen supernatural timeskip tragedy travel
JOJO 第二部 战斗潮流|bisexual comic cultivation foreign gore hist hype malelead military power shounen supernatural surrealcomedy travel urbanfantasy vampire
JOJO 第三部 星尘斗士|animals cars comic delinquent desert disability ensemble foreign gamble hype malecast malelead mystery power shounen supernatural travel urbanfantasy vampire
JOJO 第五部 黄金之风|bodyswap comic ensemble foreign gore guns hype lgbt mafia malecast mystery power ships shounen social supernatural travel urbanfantasy
JOJO 第六部 石之海|comic crime disability ensemble femalecast femalelead foreign gore hype lgbt memmanip philosophy power prison religion shounen social supernatural trans travel urbanfantasy
JOJO 第八部 JOJOLION|agri altu amnesia animals bodyhorror comic comingofage cultivation familylife gore hype malelead memmanip mystery nudity power seinen social supernatural travel urbanfantasy
JOJO 第九部 The JOJOLands|antihero bodyhorror coastal comic crime crossdress drugs ensemble espionage fashion foreign gore hype lgbt malelead power seinen supernatural trans travel urbanfantasy
一拳超人（漫画）|adultcast alien anthropo comedy comic cyborg gore hype malelead martial meta nudity parody philosophy power scifi seinen superhero supernatural gag
灵能百分百（漫画）|club comedy comic comingofage curse delinquent demon exorcism ghost hype iyashikei malelead parody philosophy power satire school shounen social supernatural surrealcomedy teencast urbanfantasy youkai dailylife gag
地狱乐（漫画）|adultcast antihero arrmarriage assassin bodyhorror comic crime ecohorror ensemble god gore hetero hist hype malelead mystery myth ninja nudity philosophy power royale samurai shounen supernatural survival sword tragedy travel
咒术回战（漫画）|amnesia anthropo bodyhorror bodyswap comic curse demon did ensemble exorcism gore hype magic malecast malelead martial monsterboy power school shounen slapstick social supernatural sword teencast urban urbanfantasy youkai
鬼灭之刃（漫画）|bigbreast boobjob comic demon ensemble facial fellatio gore hist hype lactation lenLong milf nakadashi power pregnancy shounen sword tragedy virginity
王者天下（漫画）|ancientchina archery assassin comic comingofage conspiracy crossdress ensemble foreign fugitive gore hist hype malecast malelead military nudity politics seinen social spear sword timeskip tragedy war
火星异种（漫画）|adultcast alien bodyhorror comic dystopia ensemble gore henshin hype malelead martial military politics power scifi seinen shapeshift space tragedy travel war
杀戮都市（漫画全）|alien antihero assassin bigbreast bodyhorror cgi comic cosmichorror crime deathgame ensemble gore guns hetero hype nudity philosophy royale scifi seinen sleaze social supernatural survival tragedy trains urban youkai
弥留之国（漫画全）|adultcast bodyhorror comic deathgame drugs dystopia gamble gore guns hetero hype isekai mahjong malelead martial nudity parkour philosophy revenge shounen social supernatural survival tension urban
亚人（漫画全）|antihero bodyhorror bullying cars comic conspiracy crime delinquent fugitive ghost gore guns hype malelead military mystery philosophy police power revenge seinen shapeshift suicide supernatural terror tragedy urban urbanfantasy
大剑（漫画）|adoption antihero bodyhorror comic demon desert ensemble fantasy femalecast femalelead gore hype medieval monstergirl nudity nun orphan power shounen sword timeskip tomboy tragedy travel youkai
异兽魔都（漫画）|adultcast amnesia animals anthropo antihero bodyhorror classwar comedy comic curse cyberpunk demon dystopia ensemble fantasy femalelead gang gore henshin hype magic malelead mystery nudity power seinen surrealcomedy travel urbanfantasy gag
迷宫饭（漫画）|adultcast comedy comic dragon dungeon eco elf ensemble episodic fantasy food iyashikei kemono magic malelead medieval mermaid philosophy seinen social tanned travel witch
碧蓝之海（漫画）|adultcast bar coastal college comedy comic competition hetero iyashikei kuudere malelead meta nudity otaku scuba seinen slapstick surrealcomedy travel tsundere dailylife gag
辉夜大小姐（漫画）|club comedy comic comingofage duelmind ensemble episodic femalelead foreign hetero hype infoGap iyashikei lenLong lovetriangle malelead meta ojou parody philosophy romance school seinen shounen slapstick teencast tsundere wholesome dailylife gag
蓝色监狱（漫画）|antihero athletics comic competition ensemble fitness football hype malecast malelead royale shounen social teencast tragedy
夏日重现（漫画）|alien comic crime denpa ensemble gore hetero hist hype malelead mystery nudity religion rural shounen social supernatural swim tanned tension tragedy unrequited urbanfantasy
狂赌之渊（漫画）|antihero bullying cardbattle club comic econ familylife femalecast femalelead gamble idol mystery ojou philosophy poker school shounen slavery social teencast villainess yuri
噬谎者（漫画全）|adultcast alien antihero comic crime deathgame gamble gore guns hype lgbt mafia malecast malelead martial philosophy poker seinen tension terror
欺诈游戏（漫画全）|adultcast coldopen comic comingofage conspiracy deathgame duelmind ensemble femalelead gamble infoGap malelead philosophy seinen social tension twist
超智游戏（漫画）|adultcast antihero athletics baseball blackmail coldopen comic competition duelmind gamble infoGap malecast malelead philosophy seinen tension
死亡笔记（漫画）|antihero comic crime demon detective espionage god malecast malelead mystery philosophy police politics shounen social supernatural tension timeskip urbanfantasy
约定的梦幻岛（漫画全）|bodyhorror childcast comic comingofage ensemble fantasy femalelead foundfamily gore hetero malelead mystery philosophy rural shounen social tension timeskip travel
一拳超人 重制版|adultcast alien anthropo comedy comic cyborg gore hype malelead martial meta nudity parody philosophy power scifi seinen superhero supernatural gag
蓦然回首（漫画短篇）|childcast comic comingofage drawing femalecast femalelead hikikomori iyashikei meta philosophy school shounen social work dailylife
17-21（藤本树短篇集）|alien anthology assassin comedy comic foundfamily gore hetero hype school scifi surrealcomedy urbanfantasy vampire gag
チェンソーマン 短篇集|antihero bodyhorror comedy comic comingofage demon ensemble femdom foundfamily gore henshin humanpet hype malelead monsterboy monstergirl politics psychosexual revenge shapeshift shounen social supernatural survival terror unrequited urban urbanfantasy work
罗小黑战记|animals cultivation eco fantasy foundfamily hype kemono magic malelead moped nekomimi shapeshift travel tv urbanfantasy
雾山五行|ancientchina coldopen demon fantasy foreign god gore hist hype len1 malelead martial power rural social stylish tv wuxia
时光代理人|adultcast basketball college crime detective episodic familylife malelead martial memmanip mystery office ol photo police power social supernatural tension timemanip tragedy tv urban urbanfantasy
中国奇谭|alien ancientchina animals anthology exp fantasy hist lenShort myth rural space stylish surrealcomedy tv urbanfantasy
大理寺日志|adultcast ancientchina anthropo comedy conspiracy crime detective ensemble fantasy hist hype mystery orphan politics tv urban work
灵笼|adultcast aviation bodyhorror bullying cgi coldopen conspiracy cult dystopia eco ensemble fullcgi gore guns hype len1 lostcivil malelead military mystery postapoc realrobot scifi slavery social survival tension tv
全职高手|adultcast cgi ensemble esports goblin hetero hype magic malecast malelead social teacher tv videogame virtualworld work
狐妖小红娘|comedy cultivation desert ensemble femalelead hetero kemono magic malelead matchmaking monstergirl myth reincarnation shapeshift supernatural travel tsundere tv urbanfantasy youkai
镇魂街|cgi conspiracy demon ensemble hype magic malelead martial power revenge shounen social supernatural tv urbanfantasy zombie
少年歌行|ancientchina cultivation ensemble fantasy fullcgi hist hype malelead martial power social travel tv wuxia
凡人修仙传|ancientchina conspiracy cultivation fantasy fullcolor hetero hist hype len3 malelead martial myth power shounen travel tv wuxia
斗罗大陆|ageregression comingofage cultivation fairytale fantasy fullcgi hetero hype malelead martial reincarnation travel tv wuxia
秦时明月|ancientchina conspiracy cultivation ensemble fantasy hist hype malelead martial military power tv wuxia
魁拔|ancientchina cultivation ensemble fantasy hype kaiju kids len3 magic malelead martial movie myth power ships shounen travel tv
十万个冷笑话|anthology chibi comedy comic episodic exp lenShort meta parody satire surrealcomedy tv unhinged
非人哉|anthropo cbdc cgdc comedy cultivation dragon ensemble episodic fantasy foreign god iyashikei kemono magic meta myth shapeshift supernatural tv urbanfantasy dailylife
万圣街|adultcast angel cbdc comedy demon ensemble episodic fantasy foundfamily iyashikei kemono lgbt magic malecast malelead shapeshift supernatural tv urban urbanfantasy vampire videogame werewolf dailylife
端脑（漫画）|chase comic conspiracy deathgame duelmind lenLong malelead puzzle royale scifi shounen survival tension
茶啊二中|cbdc comedy episodic kids len1 school slapstick teencast tv wholesome
我的三体|aliens2 coldopen conspiracy dense ensemble exp hist len3 military nearfuture puzzle scifi space tragedy tv
天官赐福|bl cultivation demon fantasy ghost god hetero hist lgbt magic mahjong malecast malelead rural social sword travel tv wuxia
魔道祖师|achrono adoption antihero archery bl cgi cultivation demon ensemble fantasy foreign foundfamily gore hist hype kuudere magic malecast malelead mystery necro politics social supernatural sword torture travel tv war wuxia zombie
一念永恒|ancientchina comedy cultivation ensemble fantasy femharem hist hype magic malelead martial myth power shounen sword tv wuxia
遮天|ancientchina conspiracy cultivation ensemble fantasy hype len3 malelead martial myth power shounen tv
一人之下（漫画）|comic conspiracy ensemble fullcolor hist hype lenLong malelead martial mystery philosophy power shounen social supernatural urban urbanfantasy wuxia zombie
镇魂街（漫画）|comic conspiracy ensemble femalelead fullcolor hype lenLong malelead martial power revenge shounen supernatural urbanfantasy
镖人（漫画）|ancientchina coldopen comic gore hist hype malelead martial revenge samurai seinen social sword tragedy wuxia
双城之战|chibi classwar coldopen comedy cyberpunk ensemble family femalelead hype len2 politics power robot steampunk stylish tragedy westanim work
蓝眼武士|adultcast coldopen gore hist hype len1 martial revenge samurai stylish tension westanim
原始战记|animals coldopen exp gore hype len2 malelead nodialogue survival tension westanim wild
武士杰克|coldopen episodic exp hype lenLong nodialogue samurai stylish surrealcomedy travel westanim wild
Inside Job|adultcast coldopen comedy conspiracy dense episodic len2 meta nearfuture office satire scifi westanim
哈莉·奎茵|adultcast coldopen comedy crime episodic gore hype len3 romance satire superhero unhinged westanim
飞出个未来|adultcast coldopen comedy episodic exp lenLong nearfuture satire scifi space westanim
南方公园|adultcast coldopen comedy episodic exp kids lenLong meta parody satire surrealcomedy teencast westanim
辛普森一家|adultcast comedy episodic exp familylife lenLong meta parody satire social surrealcomedy westanim
恶搞之家|adultcast coldopen comedy episodic exp familylife lenLong meta parody satire surrealcomedy westanim
脆莓公园|adultcast coldopen comedy episodic gore len3 parody satire slapstick sleaze social tension unhinged westanim
天堂镇警局|adultcast coldopen comedy crime episodic gore len3 police satire slapstick sleaze unhinged westanim
幻灭|adultcast comedy episodic fantasy friendship kingdom len3 magic medieval politics satire surrealcomedy westanim
大嘴巴|adultcast cbdc comedy comingofage episodic hype parody psychosexual satire surrealcomedy teencast westanim
猫和老鼠|animalcast animals anthropo antihero chibi comedy episodic exp food iyashikei kids lenLong nodialogue slapstick westanim wholesome gag
氰化欢乐秀|anthology coldopen comedy episodic exp gore len3 satire slapstick surrealcomedy unhinged westanim
瑞克和莫蒂 新季|adultcast coldopen comedy dense episodic exp hype parody robot satire scifi space unhinged westanim
拾荒者统治 第二季|aliens2 bodyhorror coldopen dense exp len1 puzzle scifi space stylish survival westanim wild
黑镜|ai anthology coldopen cyberpunk dystopia len3 live nearfuture philosophy satire scifi tension
绝命毒师|adultcast antihero brokenfamily coldopen crime drugs family len3 live philosophy slowburn tension work
权力的游戏（前六季）|adultcast coldopen conspiracy ensemble fantasy gore hist lenLong live medieval politics tragedy war
纸牌屋|adultcast antihero coldopen conspiracy len3 live office philosophy politics social tension work
越狱 第一季|adultcast chase coldopen conspiracy crime duelmind escape len1 live police prison tension
24小时|adultcast chase coldopen conspiracy espionage guns lenLong live politics realtime tension terror
迷失|coldopen conspiracy ensemble len3 live mystery puzzle supernatural survival tension twist
西部世界 第一季|adultcast ai coldopen dystopia gore len1 live philosophy puzzle scifi twist virtualworld
怪奇物语|coldopen comingofage friendship hype kids len3 live mystery scifi supernatural teencast
毒枭|adultcast biopic coldopen crime drugs gore hist len3 live police politics tension
切尔诺贝利|adultcast coldopen disaster hist len1 live medicine politics slowburn social tension tragedy
真探 第一季|adultcast coldopen crime detective len1 live mystery noir philosophy psychosexual slowburn tension
心灵猎人|adultcast coldopen crime detective len2 live philosophy police psychosexual slowburn tension work
继承之战|adultcast brokenfamily coldopen family len3 live office philosophy politics power satire tension
鱿鱼游戏|chase classwar coldopen deathgame ensemble gore len1 live royale social survival tension
弥留之国的爱丽丝（真人）|adultcast chase coldopen deathgame ensemble gore len2 live puzzle royale survival tension twist
我们与恶的距离|adultcast courtroom family len1 live morality philosophy social tension tragedy work
想见你|band coldopen comingofage len1 live mystery romance school teencast timeloop tragedy twist
隐秘的角落|coldopen crime family kids len1 live mystery social teencast tension tragedy twist
漫长的季节|adultcast coldopen crime family len1 live mystery police realset slowburn social tragedy
狂飙|adultcast coldopen conspiracy crime len1 live mafia malelead police politics social tension
三体（腾讯版）|adultcast aliens2 coldopen conspiracy cosmichorror dense hist len3 live nearfuture puzzle scifi space
琅琊榜|adultcast ancientchina conspiracy duelmind friendship hist len1 live military politics revenge wuxia
大明王朝1566|adultcast ancientchina conspiracy duelmind hist len3 live politics slowburn tension
我的团长我的团|adultcast coldopen ensemble friendship hist len1 live military social tension tragedy war
士兵突击|adultcast comingofage friendship len1 live malecast malelead military social training work
我的恐怖妻子|coldopen conspiracy family len1 live mystery police psychosexual revenge social tension twist
轮到你了|coldopen conspiracy crime deathgame ensemble len1 live mystery police psychosexual tension twist
3年A班|bullying coldopen deathgame kids len1 live mystery school social teencast tension
dele 删除人生|adultcast coldopen conspiracy crime detective duelmind episodic len1 live mystery police tension
99.9 刑事律师|adultcast comedy conspiracy courtroom detective duelmind episodic friendship len2 live mystery police tension work
逃避虽可耻但有用|adultcast cohabit comedy familylife friendship len1 live marriage romance social wholesome work
肖申克的救赎|adultcast escape friendship hist lenFilm livefilm philosophy prison realset slowburn social
教父|adultcast coldopen crime duelmind family hist lenFilm livefilm mafia morality politics stylish tragedy
教父2|achrono adultcast coldopen crime duelmind family hist lenFilm livefilm mafia politics stylish tragedy
低俗小说|achrono adultcast coldopen crime dense episodic lenFilm livefilm noir satire stylish
搏击俱乐部|adultcast antihero conspiracy lenFilm livefilm meta philosophy satire stylish surrealcomedy twist
盗梦空间|chase conspiracy dense heist lenFilm livefilm puzzle scifi stylish timemanip twist virtualworld
星际穿越|dense family lenFilm livefilm nearfuture philosophy scifi space spaceopera timemanip tragedy
记忆碎片|achrono coldopen dense detective lenFilm livefilm memmanip mystery noir puzzle revenge twist
致命魔术|competition conspiracy duelmind hist lenFilm livefilm mystery psychosexual revenge stylish twist
蝙蝠侠：黑暗骑士|antihero coldopen crime duelmind lenFilm livefilm morality noir politics stylish superhero tension
七宗罪|coldopen crime detective duelmind lenFilm livefilm mystery noir philosophy religion tension tragedy
沉默的羔羊|coldopen crime detective duelmind gore lenFilm livefilm mystery philosophy prison psychosexual tension
禁闭岛|coldopen detective lenFilm livefilm memmanip mystery philosophy prison psychosexual tension twist
楚门的世界|coldopen dystopia lenFilm livefilm meta mystery philosophy satire social tension virtualworld
黑客帝国|ai coldopen cyberpunk dense lenFilm livefilm philosophy power scifi stylish virtualworld
银翼杀手2049|ai coldopen cyberpunk dystopia lenFilm livefilm noir philosophy scifi slowburn stylish
疯狂的麦克斯4|cars chase coldopen desert femalelead gore hype lenFilm livefilm postapoc stylish survival wild
疾速追杀|assassin chase coldopen crime gore guns hype lenFilm livefilm martial stylish tension
老男孩|coldopen incest lenFilm livefilm mystery philosophy psychosexual revenge social tension tragedy twist
杀人回忆|coldopen crime detective lenFilm livefilm mystery police realset slowburn social tension tragedy
寄生虫|classwar coldopen crime family lenFilm livefilm morality satire social tension tragedy twist
燃烧|adultcast classwar lenFilm livefilm mystery psychosexual romance slowburn social tension tragedy
新世界|antihero coldopen conspiracy crime duelmind espionage lenFilm livefilm mafia police politics tension
无间道|antihero coldopen conspiracy crime duelmind espionage lenFilm livefilm mafia police tension twist
让子弹飞|coldopen comedy con dense hist hype lenFilm livefilm politics satire stylish
我不是药神|adultcast friendship lenFilm livefilm medicine morality realset social tension tragedy work
霸王别姬|acting adultcast classwar friendship hist lenFilm lgbt livefilm romance social stylish tragedy
活着|adultcast comingofage family hist lenFilm livefilm social tragedy war
大话西游|comedy fantasy hist lenFilm livefilm magic myth parody reincarnation romance surrealcomedy timemanip tragedy unrequited
功夫|comedy gang hist hype lenFilm livefilm martial parody school slapstick stylish training
刀剑神域|ai amnesia deathgame fairy femalecast foundfamily hetero isekai malelead medieval prison sword teencast timeskip tragedy travel unrequited urbanfantasy videogame virtualworld
刀剑神域II|assassin bullying crossdress deathgame femalecast femalelead femharem guns hetero isekai kuudere malelead royale sword teencast tomboy tragedy unrequited videogame virtualworld
东京喰种√A|adultcast antihero bodyhorror college detective gore hetero malelead military myth police power seinen snow urban urbanfantasy
东京喰种:re|adultcast amnesia bodyhorror crossdress detective did femdom gore hetero hikikomori malelead martial myth police seinen slapstick timeskip tragedy unrequited urban urbanfantasy
东京喰种:re 第二季|adultcast bodyhorror cgi detective did dragon gore hetero lovetriangle malelead myth police seinen timemanip timeskip trans unrequited urban urbanfantasy
妖精的尾巴|adoption adultcast altu animals anthropo astro demon dragon ensemble femalelead foundfamily isekai lostcivil magic malelead medieval nudity power shounen tanned teencast timeskip travel work
青之驱魔师|adoption bodyhorror cgi club demon exorcism guns horti malelead power religion school shounen sword teencast tragedy twins urbanfantasy wuxia youkai
Another|assassin bodyhorror curse deathgame femalelead ghost gore kuudere malelead memmanip philosophy rural school seinen suicide survival teacher teencast tragedy twins urbanfantasy
哥布林杀手|adultcast cgi dungeon elf femharem foundfamily goblin god gore magic malelead medieval nudity rape rehab revenge rural survival sword torture tragedy
Darling in the Franxx|alien bodyhorror cohabit comingofage conspiracy demon dystopia eco experiment femalelead femdom foundfamily gore hetero interspecies kaiju lgbt lostcivil lovetriangle malelead memmanip military monstergirl orphan politics postapoc pregnancy psychosexual robot space superrobot survival teencast timeskip tragedy travel tsundere unrequited yandere
狂赌之渊××|antihero cgi club deathgame femalecast femalelead gamble genderbend idol lgbt ojou revenge school shounen slavery suicide teencast twins villainess yandere
恶魔高校DxD|afterlife alchemy angel deathgame demon dragon femalecast femharem foundfamily god gore henshin hetero kemono kuudere magic malelead monstergirl nekomimi nudity nun power reincarnation school shounen succubus teencast urban urbanfantasy
我的妹妹哪有这么可爱|badminton chuuni comingofage cosplay familylife femalecast femharem hetero incest kuudere lovetriangle malelead modeling otaku parody school teencast tsundere urban writing
埃罗芒阿老师|assassin childcast drawing feet femalecast femalelead femharem hetero hikikomori lovetriangle malelead meta nudity otaku parody teencast tsundere unrequited videogame work writing
贤者之孙|adoption ageregression altu club comingofage demon ensemble foundfamily god hetero isekai magic malelead marriage medieval reincarnation school
带着智能手机闯荡异世界|afterlife agegap femalecast femharem hetero isekai kemono kuudere magic malelead marriage medieval twins
异世界魔王与召唤少女的奴隶魔术|antihero cohabit curse demon elf femalecast femharem isekai kemono kuudere magic malelead monstergirl nekomimi nudity power rape slapstick slavery tanned virtualworld
博人传 火影忍者新世代|adoption childcast cyborg deathgame did episodic god malelead martial ninja pingpong power royale school shounen sword timemanip
一拳超人 第三季|adultcast antihero cosmichorror cyborg drugs ensemble god guns kaiju malecast malelead martial ninja parody power satire seinen shapeshift superhero surrealcomedy sword urban urbanfantasy
终末的女武神|adultcast afterlife did ensemble femalelead god gore hist malecast martial myth nudity power royale samurai seinen spear survival sword timemanip war
侦探已经死了|achrono agegap ai alien amnesia bodyhorror bodyswap crime detective did femalelead femharem guns hetero idol lovetriangle malelead police power prison robot shapeshift superrobot terror tragedy urbanfantasy
加速世界|bullying femalelead henshin hetero isekai kuudere lovetriangle malelead motorcycle philosophy school teencast timemanip videogame virtualworld
人渣的本愿|agegap bisexual comingofage fakelove femalecast femalelead hetero lgbt lovetriangle malelead nudity philosophy psychosexual school seinen teencast tragedy unrequited yuri
新妹魔王的契约者|agegap classiclit demon femalecast femharem henshin hetero kaiju kuudere magic malelead monstergirl nudity philosophy school slavery spear succubus sword teacher teencast tsundere urban urbanfantasy
女友成双|cohabit cosplay crossdress femalecast femharem hetero lovetriangle malelead nudity parody satire school shounen slapstick teencast tsundere videogame yandere
掠夺者|femalelead fugitive hetero isekai lostcivil lovetriangle magic malelead military postapoc school shounen sword tanned timemanip tragedy war
不正经的魔术讲师与禁忌教典|antihero femalecast femharem gore kuudere magic malelead school teacher tsundere
魔法科高中的劣等生|adultcast cgi femharem gore guns hetero incest kuudere magic malelead military nudity politics school teencast terror
约会大作战|alien cgi ensemble femalecast femharem gore guns henshin hetero kuudere lovetriangle malelead nudity parody power school slapstick sword teencast timemanip tsundere urban urbanfantasy yandere
罪恶王冠|antihero bodyhorror crime disability dystopia femalelead femharem incest kuudere malelead nekomimi nudity pandemic politics postapoc power realrobot terror tragedy urban yandere
学战都市Asterisk|ai club femharem guns kuudere magic malelead robot school sword teencast urbanfantasy vampire war
漆黑的子弹|conspiracy femharem gore guns kaiju kemono malelead military monstergirl pandemic postapoc power revenge seinen suicide tragedy urbanfantasy yandere
精灵幻想记|bullying classwar femharem hetero isekai kemono magic malelead medieval power reincarnation school slavery sword timeskip travel
租借女友|acting adultcast antihero college fakelove feet femalecast femalelead femharem hetero lovetriangle malelead nudity shounen slapstick surrealcomedy tsundere unrequited urban work
政宗君的复仇|bullying femalecast femharem fitness hetero kuudere lovetriangle maid malelead ojou revenge school shounen tsundere
平凡职业造就世界最强|altu antihero cannibalism cgi chuuni cohabit conspiracy cosmichorror deathgame demon dragon drugs dungeon exiled femalecast femharem gore guns isekai kemono kuudere magic malelead medieval monstergirl nudity pirate revenge royale sword teencast tragedy tsundere vampire
家有女友|agegap club cohabit familylife femalelead femharem hetero lgbt lovetriangle malelead nudity school shounen teacher tragedy tsundere
高校之神|adoption cgi cult ensemble foreign god kemono magic malelead martial power rotoscope royale shounen sword teencast terror urban urbanfantasy
六花的勇者|assassin cgi demon detective ensemble fugitive hetero kemono kuudere magic malelead monstergirl survival sword travel
魔王学院的不适任者|altu conspiracy crime demon gore hetero kuudere lovetriangle magic malelead medieval memmanip musical power reincarnation school sword teencast timemanip tragedy tsundere twins war
盾之勇者成名录 第三季|antihero archery assassin cgi dragon femharem isekai kemono kingdom magic malelead martial medieval revenge slavery surrealcomedy sword travel
无彩限的怪灵世界|club edu ensemble episodic exorcism femalecast femharem kuudere malelead martial myth power school teacher teencast tsundere urbanfantasy youkai
citrus|agegap bisexual brokenfamily cohabit femalecast femalelead gyaru kuudere lgbt lovetriangle nudity psychosexual school teacher teencast unrequited urban yuri
第一次的辣妹|bisexual cosplay femalelead femharem gyaru hetero lgbt lovetriangle malelead nudity otaku parody school shounen slapstick tanned teencast tsundere unrequited urban work
散华礼弥|agegap animals cohabit femalelead hetero incest interspecies kuudere lovetriangle maid malelead medicine monstergirl nudity ojou rural school shounen torture tragedy unrequited zombie
IS 无限斯特拉托斯|ai aviation cgi club crossdress femalecast femharem foreign henshin hetero kuudere malelead nudity realrobot robot school sword teencast tsundere
路人女主的养成方法|club drawing ensemble femalecast femharem hetero kuudere lovetriangle malelead meta nudity otaku school tsundere videogame writing
Gamers!|boardgame club did ensemble esports femharem hetero lovetriangle malelead meta nudity otaku parody school slapstick teencast tsundere unrequited urban videogame
我的朋友很少|bullying chuuni club crossdress femalecast femharem genderbend hetero malelead nudity nun school tsundere videogame
伪恋|arrmarriage comingofage crossdress fakelove femalecast femalelead femharem gang hetero kuudere lovetriangle mafia malelead school shounen slapstick tomboy tsundere yakuza
甘城光辉游乐园|amnesia animals curse disability dragon dungeon econ ensemble fairy guns hetero kuudere magic malelead mermaid nudity ojou parody pirate school slapstick surrealcomedy urbanfantasy work
白金终局|adultcast angel archery bullying cgi conspiracy cosmichorror crime deathgame denpa ensemble god gore henshin hetero hikikomori kuudere lgbt malelead philosophy politics power rape religion royale shounen suicide survival teencast timeskip tragedy urban urbanfantasy yandere
无能力者娜娜|antihero assassin bullying conspiracy crime detective ensemble espionage femalelead gore kuudere memmanip necro photo power revenge rural school shapeshift shounen survival teencast timemanip tragedy urbanfantasy yuri zombie
骸骨骑士大人异世界冒险中|cgi conspiracy curse demon dragon elf food gore isekai kemono magic malelead medieval nekomimi ninja nudity politics rape skeleton slapstick slavery sword tsundere
战斗员派遣中|altu antihero cannibalism chimera cyborg demon disability femalecast femalelead femharem guns isekai kuudere langbarrier magic malelead monstergirl parody robot tsundere war yandere
双星之阴阳师|demon exorcism femalelead ghost lovetriangle magic malelead revenge shounen sword timeskip tragedy twins urbanfantasy yandere
哑铃，能举多少公斤|athletics boxing cgdc cosplay edu episodic femalecast femalelead fitness food gyaru meta nudity parody school shounen tanned teacher tomboy urban
粗点心战争|econ edu episodic femalecast food hetero lovetriangle malelead rural shounen work
问题儿童都来自异世界|delinquent demon fairy fairytale gamble god isekai kemono maid malelead myth power spear vampire
怪物事变|animals bar bodyhorror bullying childcast demon detective femboy foundfamily gore kemono kuudere lovetriangle malecast malelead monsterboy monstergirl nekomimi orphan rape shapeshift shounen tragedy tsundere urban urbanfantasy vampire youkai
寄宿学校的朱丽叶|athletics bullying crossdress femalecast femharem foreign gang hetero lgbt lovetriangle malelead parody school shounen tsundere twins
杜鹃的婚约|altu arrmarriage cohabit cosplay femalelead femharem hetero lovetriangle malelead school shounen shrine
恋爱与谎言|arrmarriage comingofage crossdress dystopia harem hetero lgbt lovetriangle malelead otaku school shounen teencast tsundere yandere
噬血狂袭|ai alchemy angel anthropo femharem gore kuudere magic malelead nudity power school spear terror urbanfantasy vampire witch
零之使魔|aviation bullying dragon femalelead femharem hetero isekai kuudere langbarrier magic maid malelead ojou school slapstick slavery sword tanned tsundere war
龙珠GT|ageregression ai alien dragon henshin magic malelead martial power shounen space superrobot

`;

const TAG_MAP = (() => {
  const m = new Map();
  for (const line of TAGS_RAW.split("\n")) {
    const p = line.trim();
    if (!p) continue;
    const i = p.indexOf("|");
    if (i < 0) continue;
    const t = p.slice(0, i);
    const list = p.slice(i + 1).split(" ").filter(Boolean);
    m.set(t, list);
  }
  return m;
})();

function tagsOfTitle(title) {
  return TAG_MAP.get(title) || [];
}

/* 按组返回 [{code, name, group, groupName}]，用于 UI 分组显示 */
function tagDetail(title) {
  const list = tagsOfTitle(title);
  return list.map((c) => ({
    code: c,
    name: TAG_DEF[c] || c,
    group: (TAG_GROUP_LOOKUP[c] || "other"),
  })).map((x) => ({ ...x, groupName: (TAG_GROUP[x.group] || { n: "其它" }).n }));
}

const TAG_GROUP_LOOKUP = (() => {
  const m = {};
  for (const [gid, g] of Object.entries(TAG_GROUP)) for (const c of g.tags) m[c] = gid;
  return m;
})();

/* 全库标签 → 出现次数（供筛选器用） */
const TAG_COUNT = (() => {
  const m = new Map();
  for (const list of TAG_MAP.values()) for (const c of list) m.set(c, (m.get(c) || 0) + 1);
  return m;
})();
