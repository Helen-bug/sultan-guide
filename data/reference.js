(function () {
  const D = window.GUIDE_DATA;

  D.glossary = [
    { term: "主角（阿尔图）", aliases: ["阿尔图", "双胞胎", "主角"], def: "玩家扮演的臣子。很多事件指定主角本人出面；秘密双胞胎能多提供一个主角分身，让两条线同时推进。主角的属性通常需要均衡培养。", related: ["stats-and-growth", "shop-twins"] },
    { term: "俺寻思", aliases: ["骷髅头", "寻思"], def: "主界面的骷髅图标。把卡牌、人物、物品或信息拖上去，可以看用途、触发提示或仪式。拿不准怎么用，先丢进去看看。", related: ["interface"] },
    { term: "苏丹卡", aliases: ["书单卡", "卡盒"], def: "你每七天必须抽一张并完成的卡。分杀戮、征服、奢靡、纵欲四类，每类金 1、银 2、铜 2、石 2，总计 28 张。", related: ["rule-loop"] },
    { term: "折卡", aliases: ["消卡", "折断"], def: "在期限内完成苏丹卡要求的条件并把它消耗掉。全部折完就是基础通关。", related: ["card-clear-principles", "cards"] },
    { term: "品级 / 品质", aliases: ["金色", "银色", "青铜", "岩石"], def: "卡牌、人物、装备都有的品级，从高到低是黄金、白银、青铜、岩石（常被口头叫作金/银/铜/石）。品质影响事件难度、属性和可放入的卡槽。", related: ["rule-loop", "cards"] },
    { term: "金骰子", aliases: ["金头子", "金骰"], def: "可以指定把一颗失败的判定骰改为成功的稀有资源。难度不同，初始数量不同，游戏过程中也能额外获得。", related: ["rule-loop", "difficulty"] },
    { term: "回退", aliases: ["回退次数", "回到上一回合"], def: "回到上一天的按钮。简单难度无限，普通 10 次，困难没有。回退不是重抽骰子，而是重新安排行动。", related: ["difficulty"] },
    { term: "苏丹的猜忌", aliases: ["猜忌", "猜疑"], def: "一张会累积的压力牌，叠到三张会被苏丹处死。可以靠治理家业、朝堂请罪、牺牲随从等办法减少；金妃莎姬的任务能长期压制。", related: ["suspicion"] },
    { term: "妻子的不满", aliases: ["老婆不满", "妻子不满"], def: "妻子梅姬的不满牌。会影响梅姬相关事件，也能放进俺寻思，通过饰品事件推动她的升级；不要让它无限积累。", related: ["char-meiji", "suspicion"] },
    { term: "激情", aliases: ["有激情"], def: "角色的一种状态/标签，通常由纵欲卡或人物互动获得。有激情的队友可以承接俺寻思里的纵欲，也能开启后续剧情（如御前统合要梅姬带激情）。", related: ["cards"] },
    { term: "命运羁绊", aliases: ["命运牵绊", "羁绊"], def: "部分队友与主角建立的深层关系。它决定结局时谁会被视为“命运羁绊的队友”（如逃亡、恶魔献祭），也是不少人物线的奖励。", related: ["ending-escape", "ending-demon"] },
    { term: "命运点", aliases: ["命运点数"], def: "命运商店使用的货币。通过完成「一千零一夜」成就，以及在游戏里销毁苏丹卡后的结算获得。", related: ["title-screen", "shop-beiji"] },
    { term: "罪证", aliases: ["罪证卡"], def: "使用杀戮或做坏事积累的证据。罪证多会引来正义之士挑战；恶名越高、罪证越多，治安类事件越麻烦。", related: ["reputation"] },
    { term: "善名", aliases: ["善良声望"], def: "做善事累积的声望。达到 20 触发净化之火，能无伤消一张任意卡；较高善名在部分坏结局里也能救场。", related: ["reputation"] },
    { term: "恶名", aliases: ["邪恶声望"], def: "做恶事、献祭等累积的声望。约 20 触发邪恶化身，30 以上折到只剩最后一张卡时触发深渊邀请。", related: ["reputation", "ending-demon"] },
    { term: "权势", aliases: ["权力"], def: "朝堂与政治的声望。3 左右可开监狱，5 左右影响上朝操作，6 以上更容易接上政敌奈费勒的线；谋反线要重点堆。", related: ["reputation", "event-political"] },
    { term: "侠名", aliases: ["侠义", "侠名声望"], def: "行侠仗义类选择累积的声望。高侠名会开流浪剑客、舍馆等线；约 10 可让玛希尔研究出生命权杖、触发夏玛征讨，走谋反和部分结局很重要。", related: ["reputation"] },
    { term: "灵视", aliases: ["林寺", "凝视"], def: "看见超自然现象的声望。与神之侧身像、心灵之战、正教/密教路线有关。", related: ["reputation", "event-religion"] },
    { term: "思潮", aliases: ["谋反思潮", "密教思潮", "新世界", "新世界思潮", "弑君的计划", "革命的构思"], def: "人物事件获得的意识形态卡。谋反思潮用于合成弑君/革命的计划；密教思潮用于传教、合成新世界。低阶三张可以合成更高一级。", related: ["event-political", "event-religion"] },
    { term: "近卫标签", aliases: ["苏丹的近卫", "撕标签"], def: "四位近卫身上的隐秘标签。即使他们已入队，标签没撕掉时谋反仍会帮苏丹。四条线各有专属撕法。", related: ["event-four-guards"] },
    { term: "奇珍", aliases: ["特殊道具", "奇物"], def: "能触发特殊事件或每七回合产出资源的稀有道具。小鳄鱼、传承挂毯、热气球、金猫像都能用于扩建并处理不同品级的奢靡卡。", related: ["special-items"] },
    { term: "空置的宅邸", aliases: ["房产", "宅邸"], def: "放进治理家业可收租的房产，品质越高金币越多，还能招来异国商人。多余的宅邸可留作房产、建设舍馆或藏匿罪证。", related: ["gold"] },
    { term: "治理家业", aliases: ["家业", "每天收钱"], def: "每日收入事件，要求智慧＋社交≥3，最高 5 金币。也可以用于安置猜忌或空置宅邸。", related: ["gold", "suspicion"] },
    { term: "化妆", aliases: ["裁缝店", "马尔基娜的化妆"], def: "马尔基娜提供的永久强化：增加属性、改变装备栏。每位角色只能化一次；主角化妆还能处理一张猜忌。", related: ["char-marjina", "stats-and-growth"] },
    { term: "灵感", aliases: ["灵感骰子"], def: "哈桑写诗等事件使用的资源。灵感越高，写出的诗品质越好；约 6—9 可出银色，9 以上可出金色。", related: ["char-hassan"] },
    { term: "苗圃", aliases: ["五个位置", "教育位"], def: "政敌/奈费勒线相关设施，有五个教育位。不同位置适合不同角色，也可用来安置小乞丐，触发阿里木入队。", related: ["char-alimu", "event-political"] },
    { term: "冒险者酒馆", aliases: ["酒馆"], def: "舍馆的一种升级方向，能获得谋反时的冒险者佣兵；与流浪剑客的后续剧情也有关。", related: ["char-liulang", "ending-rebel"] },
    { term: "四近卫", aliases: ["四位近卫"], def: "奈布哈尼、哲巴尔、赛里曼、法里斯。四人都可以被策反，但需分别撕掉近卫标签，才能在谋反时真正站到你这边。", related: ["event-four-guards"] }
  ];

  D.sources = [
    {
      id: "video",
      type: "主来源",
      title: "【苏丹的游戏】考研级攻略，新手必看！",
      author: "语山chen",
      date: "2025-05-30",
      url: "https://www.bilibili.com/video/BV1py7pzYERQ/",
      note: "本手册的主题、口味与绝大多数结论来自这条视频。整理时重新编排为按问题与人物查阅的独立手册，不在页面中标注时间点，也不提供回看路径。"
    },
    {
      id: "transcript",
      type: "转写助手",
      title: "BibiGPT 公共逐字稿",
      url: "https://aitodo.co/zh/video/BV1py7pzYERQ",
      note: "用于把口述先转成文字初稿；专有名词、数量、前置条件与版本差异均经过后续核对，不直接照搬听写结果。站内不展示逐字稿。"
    },
    {
      id: "wiki",
      type: "核对资料",
      title: "苏丹的游戏 BWIKI",
      url: "https://wiki.biligame.com/sultansgame/",
      note: "主要用来核对人名、物品名、结局名和机制名称；部分视频没展开的补充（如哈比卜入队条件、猜忌的更多解法）标注为补充资料。"
    },
    {
      id: "ninegame-recruit",
      type: "核对资料",
      title: "《苏丹的游戏》队友入队方法介绍",
      url: "https://www.9game.cn/sudande1/10973928.html",
      note: "用于校对队友入队条件、角色与昵称的对应关系。"
    },
    {
      id: "ninegame-shop",
      type: "核对资料",
      title: "《苏丹的游戏》命运商店物品解锁顺序推荐",
      url: "https://www.9game.cn/sudande1/11074108.html",
      note: "用于核对命运商店项目的名称、效果与相对优先级。"
    },
    {
      id: "ninegame-ending",
      type: "核对资料",
      title: "《苏丹的游戏》全结局详细达成指南 屠龙结局怎么达成",
      url: "https://www.9game.cn/sudande1/11074420.html",
      note: "用于校对结局的前置与当前版本流程；视频是较早版本的总结，两者冲突处已在条目标明“按当前版本为准”。"
    },
    {
      id: "ninegame-doubt",
      type: "核对资料",
      title: "苏丹的游戏苏丹的猜忌如何消除",
      url: "https://9game.cn/sudande1/11490933.html",
      note: "用于补充猜忌的消除渠道与各自代价。"
    },
    {
      id: "bilibili-comment",
      type: "结构参照",
      title: "视频置顶评论的章节目录",
      url: "https://www.bilibili.com/video/BV1py7pzYERQ/",
      note: "仅用于确认视频涵盖的 12 个主题范围；最终网站不使用时间点。"
    },
    {
      id: "steam-media",
      type: "图片来源",
      title: "《苏丹的游戏》Steam 商店页面与公开宣传截图",
      url: "https://store.steampowered.com/app/3117820/",
      note: "首页主视觉、界面说明图、命运商店页横幅取自 Steam 商店公开截图与头图；仅用于说明游戏界面与机制。游戏画面、角色与美术素材版权归双头龙工作室（Double Cross）及发行方 2P Games 所有。"
    },
    {
      id: "video-card-stills",
      type: "图片来源",
      title: "四类苏丹卡卡面（语山chen 视频画面）",
      url: "https://www.bilibili.com/video/BV1py7pzYERQ/",
      note: "纵欲、奢靡、征服、杀戮四张金色卡面从视频的「苏丹卡一共 28 张」画面中局部截取，只用于帮助识别卡牌类型；图片版权归游戏权利方所有。"
    },
    {
      id: "bwiki-character-cards",
      type: "图片来源",
      title: "BWIKI 苏丹的游戏 Wiki：角色卡面图",
      url: "https://wiki.biligame.com/sultansgame/角色",
      note: "46 个人物条目对应的 48 张角色卡（三妖精各一张），取自 BWIKI 各角色页面的「无背景」卡面图，转为 WebP 后用于人物详情页，帮助认出角色；图片版权归游戏权利方所有。"
    }
  ];
})();
