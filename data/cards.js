(function () {
  const D = window.GUIDE_DATA;

  const types = {
    lust: {
      id: "lust",
      name: "纵欲",
      tone: "rose",
      glyph: "❖",
      gist: "把人拉进故事里。妃子、欢愉馆、带激情的队友都能成为出口。",
      tip: "前期关注上朝和欢愉馆；中后期靠妻子约会、人物事件和金妃。绝大多数支线都要靠它推进。"
    },
    luxury: {
      id: "luxury",
      name: "奢靡",
      tone: "amber",
      glyph: "✦",
      gist: "花钱买体面，也买进展。升房、投资、奇珍扩建都是常见出口。",
      tip: "金/银奢靡可以放进俺寻思升房；低品质靠投资/还书，实在不行去欢愉馆付双倍金币。"
    },
    conquest: {
      id: "conquest",
      name: "征服",
      tone: "teal",
      glyph: "⚔",
      gist: "去野外、去冒险、去打仗。越早处理铜/石越省心，金征服留给路线。",
      tip: "刷浴场触发野外事件是铜/石征服的主渠道；银征服留给白犀牛或盖斯；金征服跟着结局走。"
    },
    kill: {
      id: "kill",
      name: "杀戮",
      tone: "crimson",
      glyph: "☠",
      gist: "最容易反噬的一类。每刀都可能涨恶名、掉队友、关任务线。",
      tip: "前期别急着刀；优先用附带黄金处理的事件。金杀最理想的目标是宰相阿卜德，但会改变朝局。"
    }
  };

  const grades = [
    { id: "gold", name: "黄金", count: 1, tone: "gold" },
    { id: "silver", name: "白银", count: 2, tone: "silver" },
    { id: "bronze", name: "青铜", count: 2, tone: "bronze" },
    { id: "stone", name: "岩石", count: 2, tone: "stone" }
  ];

  const methods = [];
  const M = (id, type, grades, title, summary, body, related, extra = {}) => {
    methods.push({
      id,
      type,
      grades,
      title,
      summary,
      body,
      related,
      ...extra
    });
  };

  // ── 纵欲 ─────────────────────────────────────────────
  M("lust-shaji", "lust", ["gold"], "金妃莎姬", "最贵，但完成后的长期回报极高。", `<p>上朝时选择金妃莎姬，使用金纵欲。这条线要提前准备约 <strong>30 金币、一件奇珍、一件魅力 3 以上的装备、一张金色内幕</strong>，最后由主角亲自上朝，并带上<strong>荒唐的情诗</strong>（哈桑写诗有概率产出）。</p><p>完成她的任务后，只要莎姬在场，朝堂上的猜忌会大幅减少甚至不再出现。贵，但值。</p>`, ["char-shaji", "char-hassan", "suspicion"]);
  M("lust-sadarni", "lust", ["silver"], "银妃萨达尔尼", "几乎没有额外准备，还顺手开赛里曼线。", `<p>上朝时选银妃<strong>萨达尔尼</strong>，直接使用银纵欲即可。她基本不用额外的物品准备。</p><p>后续事件与近卫<strong>赛里曼</strong>直接相关：一路做到最后选择放过他，他会入队并撕掉近卫标签。</p>`, ["char-sadarni", "char-sailiman"]);
  M("lust-ansuya", "lust", ["bronze"], "铜妃安苏亚", "先让异国商人入驻，并提前备好情报。", `<p>上朝时选铜妃<strong>安苏亚</strong>使用纵欲卡。注意这条线要提前准备：先让<strong>异国商人巴拉特</strong>入驻城里；后续还要交三张铜/银品质的情报类物品（具体名称按游戏内提示）。</p><p>安苏亚线给的任务道具，之后可在收租时交给巴拉特，把他招进队。两条线互相需要。</p>`, ["char-ansuya", "char-balate", "resource-flow"]);
  M("lust-fadeye", "lust", ["stone"], "石妃法德耶", "准备 20 金币或一位高智慧女性。", `<p>上朝时选石妃<strong>法德耶</strong>使用纵欲卡。后续事件需要准备约 <strong>20 金币</strong>，或带上一位<strong>高智慧女性</strong>。这两样可以按手牌替代使用。</p><p>她的线会和法里斯（石妃线/月牙案）有关；另一条支线中让她自首可消一张猜忌，但会永久失去她。</p>`, ["char-fadeye", "char-falisi", "suspicion"]);
  M("lust-house", "lust", ["silver", "bronze", "stone"], "欢愉之馆的三位", "银、铜、石各一位，正好覆盖这三个品质。", `<p>去<strong>欢愉之馆</strong>找角色使用纵欲卡。馆里的三位女性正好对应银、铜、石三个品级，三个人第一次各能消一张；加上四个妃子，就能覆盖全部七张纵欲卡。</p><p>要注意：同一位角色通常只有第一次能用纵欲卡消卡。走这条路常会触发<strong>妻子的不满</strong>，也不是完全没代价；但它是最稳定、最常规的纵欲解。</p>`, ["char-zhuna", "char-jiala", "char-xiema"]);
  M("lust-xunsi", "lust", ["gold", "silver", "bronze", "stone"], "放进俺寻思，找带激情的队友（或猫）", "任何品质都能尝试，但队友可能离队。", `<p>把纵欲卡拖进<strong>俺寻思</strong>，对一名带<strong>激情</strong>的队友使用，或对贝姬夫人使用。注意：对象必须对主角有激情，或是猫；否则队友可能直接离队。</p><p>如果只是差这一张、又没有别的合适对象，这可以当应急出口；但在意的人不要拿来冒险。</p>`, ["char-beiji"], { caution: true });
  M("lust-poem", "lust", ["silver", "bronze", "stone"], "荒唐的情诗 → 虚荣作祟", "用过一次纵欲后开启，能再消一张银或以下。", `<p>你使用过一次纵欲卡后，带着哈桑写的<strong>荒唐的情诗</strong>可以触发<strong>虚荣作祟</strong>事件，在那里用掉一张银色或以下的纵欲卡。这是常见的补充解，注意它需要你手里先有诗。</p>`, ["char-hassan"]);
  M("lust-fardake", "lust", ["silver", "bronze", "stone"], "苏丹的捉弄：对法尔达克使用", "上朝约十五次后的固定事件，可消银或以下。", `<p>持续上朝，次数约到十五次时，会触发<strong>苏丹的捉弄</strong>。在对法尔达克使用苏丹卡的那一步，选择用<strong>银色或以下的纵欲卡</strong>，可以保下他并进入质子线。</p><p>这是把上朝次数和质子招募同时推进的一种方式。</p>`, ["char-fardake"]);
  M("lust-sword", "lust", ["gold"], "流浪剑客线：金纵欲接金征服", "留金征服在前面的长线。", `<p>走流浪剑客（希尔希纳）的相关剧情时，可以把<strong>金纵欲</strong>用在这条线上，并接上后续的金征服处理。注意这里有魅力判定：主角魅力高时更稳；数值不够可能出现反被压制的分支，但依然能消掉金纵欲。</p><p>前提是你打算走他的线，并且愿意把金征服留在这里。</p>`, ["char-liulang", "card-conquest"]); // link to method page is handled by app
  M("lust-staff", "lust", ["gold", "silver", "bronze", "stone"], "生命权杖：御前统合", "任意品级的纵向出口，但梅姬必须带激情。", `<p>拿到<strong>生命权杖</strong>后，先去欢愉之馆一次，会触发「快乐使我旋转」；苏丹叫你去殿前展示时，触发了<strong>御前统合</strong>。这里可以选择用任意品级的纵欲卡。</p><p>关键：对象必须选<strong>梅姬</strong>，并且她身上要有<strong>激情</strong>；否则会失败。生命权杖来自玛希尔研究线，需要侠名达到约 10。</p>`, ["char-meiji", "char-mahishi", "special-items"]);

  // ── 征服 ─────────────────────────────────────────────
  M("conquest-wild", "conquest", ["bronze", "stone"], "浴场刷野外事件", "铜、石征服的主渠道，见到就顺手做。", `<p>去<strong>浴场</strong>可以刷出大量野外事件。大多数野外事件都能消一张岩石或青铜征服卡，例如野狗、狼王踪迹（后续的狼血二战）、被侵占的宅邸、制图师的探索、救世任务等；不是每个都行，动手前看事件的卡槽与说明。</p><p>这是低品质征服最适合随手处理的日常入口，不要把铜、石都留到后面。</p>`, ["event-four-guards", "char-laiyide"]);
  M("conquest-rhino", "conquest", ["silver"], "受伤的白犀牛", "一张银征服换阿迪莱入队门票。", `<p>在野外事件里刷出<strong>受伤的白犀牛</strong>，该事件可以消一张<strong>白银征服卡</strong>。做完拿到白犀牛皮，之后阿迪莱会来挑战；赢她并送皮，就能招募她。</p><p>如果你要走屠龙线，别跳过这个事件；注意不要用纵欲卡替代阿迪莱的白犀牛流程，会断掉相关前置。</p>`, ["char-adilai", "event-dragon"]);
  M("conquest-xiaoyuan", "conquest", ["silver"], "小圆被贵族调戏的后续", "调查贵族，可处理一张银征服（不同资料对卡的种类有差异）。", `<p>推进小圆的个人剧情：她遭贵族调戏后，选择调查那个贵族的底细。此时可以消一张<strong>银征服卡</strong>（有的资料写成银杀戮卡，具体以你游戏内事件卡槽为准）。</p><p>这是中前期比较顺手的一个银征服出口，也顺势推进小圆的成长线。</p>`, ["char-xiaoyuan"], { caution: true });
  M("conquest-gaisi", "conquest", ["silver"], "盖斯入队任务的最后一步", "想要这位官员，就留一张银征服。", `<p>按盖斯的入队流程走到最后，女仆求助的失踪案会需要一张<strong>银或以下征服卡</strong>。完成事件后盖斯入队。</p><p>这意味着银征服要留给盖斯线，不能在这一步之前花光。如果你不走他的线，可以把这张卡用去别处。</p>`, ["char-gaisi"]);
  M("conquest-gold-route", "conquest", ["gold"], "金征服：跟着结局路线走", "别提前交掉；夏玛、屠龙、谋反、直接攻打苏丹都是出口。", `<ul><li><strong>夏玛的征讨线</strong>：与夏玛获得激情、侠名≥10 后触发，需要金征服卡和军队；有回合时限。</li><li><strong>屠龙线</strong>：走到最后可消耗金征服。</li><li><strong>改朝换代</strong>：可以用金征服作为启动牌之一。</li><li><strong>直接攻打苏丹</strong>：万不得已的硬解；能走到这一步通常已经在谋反线上。</li></ul><p>金征服是前期最难的卡：如果早期上手，先考虑换牌或有意识地往想走的路线靠，不要随便交给某个不相干的事件。</p>`, ["char-xiema", "event-dragon", "ending-rebel"]);
  M("conquest-any", "conquest", ["gold", "silver", "bronze", "stone"], "大银趴 / 龙眼 / 召唤秘神", "前置较长的通用解，通常不作为常规出口。", `<p>这类方式很诱人，但前置很长：<strong>大银趴</strong>要奈布哈尼走最受欢迎的男人并让主角赢（魅力>10）；<strong>龙眼</strong>来自屠龙线胜利；<strong>召唤秘神</strong>要走到宗教/灵视线后期。具体见本页下方的「通用解」。</p>`, ["char-nabuhani", "event-religion"]);

  // ── 奢靡 ─────────────────────────────────────────────
  M("luxury-house", "luxury", ["gold", "silver"], "升房：放进俺寻思", "金/银奢靡最好的去处之一，称为梦幻开局。", `<p>把<strong>金奢靡</strong>或<strong>银奢靡</strong>放进<strong>俺寻思</strong>，会触发升级房屋的事件。「金奢靡直接升房」就是梦幻开局；优先升级，收益可以持续很久。</p><p>后续房屋还可以继续升级/装修；如果你打算长期经营，别把高品质奢靡随便丢进一次性事件。</p>`, ["special-items", "gold"]);
  M("luxury-invest", "luxury", ["stone", "bronze", "silver"], "玛希尔投资 / 鲁梅拉还书", "低品质奢靡的早期常见出口。", `<p>前期拿到低品质奢靡，可以去<strong>玛希尔的科研投资项目</strong>，或在<strong>鲁梅拉还书</strong>相关事件里使用。两处都可能按事件要求接受不同品质的奢靡卡。</p><p>如果你已经错过，就去看「欢愉馆付双倍金币」和奇珍扩建。</p>`, ["char-mahishi", "char-lumeila"]);
  M("luxury-pleasure", "luxury", ["stone", "bronze", "silver"], "欢愉馆：付双倍金币", "不想花人情卡时的通用兜底。", `<p>欢愉之馆可以<strong>付双倍金币</strong>来消奢靡卡。它不需要找特定人物，适合你手里有低品质奢靡卡、但别的出口都错过时使用。</p><p>先算一下金币是否够用；如果你有奇珍/升级房屋这类长期收益解，通常更划算。</p>`, ["gold"]);
  M("luxury-treasures", "luxury", ["gold", "silver", "bronze"], "奇珍扩建：按品质对号", "小鳄鱼=铜，传承挂毯=银，热气球/金猫像=金。", `<ul><li><strong>小鳄鱼</strong>（浴场下水道事件）→ 消青铜奢靡。</li><li><strong>传承挂毯</strong>（异国商人随机出售）→ 消白银奢靡。</li><li><strong>热气球</strong>（玛希尔研究）或 <strong>金猫战士雕像</strong>（夏玛征讨成功）→ 消金奢靡。</li></ul><p>这些奇珍拿到时先别随便拆作它用；对好品质再扩建。中期消奢靡的主要思路就是靠奇珍。</p>`, ["special-items", "resource-flow"]);
  M("luxury-atunar", "luxury", ["gold", "silver", "bronze", "stone"], "阿图娜尔的宴会与升阶", "个人线从青铜到黄金，每个阶段都能消一张。", `<p>把<strong>阿图娜尔</strong>放进俺寻思可以触发宴会，消掉一张奢靡卡；她的个人任务从青铜升到黄金，每个阶段也能消一张。既可以清卡，又能顺便养高她的魅力/社交。</p><p>如果你还没走她的个人线，这是把一张不太好处理的奢靡卡转成长期战力的方法。</p>`, ["char-atunar"]);
  M("luxury-staff", "luxury", ["gold", "silver", "bronze", "stone"], "生命权杖相关仪式", "任意品级的高阶出口。", `<p>拿到<strong>生命权杖</strong>后，配合「生命之水」给主角装备，再把权杖放进俺寻思，可以消任意品级的奢靡卡。具体仪式可能需要先拆装权杖，按游戏内事件说明操作。</p><p>它属于后期万能解，前期不用为了它硬凑；但如果你已经拿到权杖、又剩一张金奢靡，可以先看这个出口。</p>`, ["special-items", "char-mahishi"]);
  M("luxury-others", "luxury", ["gold", "silver", "bronze", "stone"], "其他人物事件：靠不住的盟友、妻子的茶会等", "可用但有时限或分支，按事件提示对品质。", `<p>另外一些能用奢靡卡的支线：<strong>奈布哈尼的「靠不住的盟友」</strong>、<strong>妻子的茶会</strong>、<strong>屠龙线</strong>等。它们的可用品质、触发时机和后果各不一样，不保证随时都有；不要把它们当成唯一计划。</p><p>最稳的通用原则：点开事件看卡槽与说明，确认它到底要什么品质。</p>`, ["char-nabuhani", "char-meiji", "event-dragon"]);

  // ── 杀戮 ─────────────────────────────────────────────
  M("kill-vizier", "kill", ["gold"], "宰相阿卜德：后续政务事件", "金杀最理想的目标，但会影响奈费勒的上位。", `<p>金杀戮比较理想的处理方式是针对宰相<strong>阿卜德</strong>：后续一系列政务事件里可以找到机会刀掉他。如果你把这一步错过，后面处理金杀戮会麻烦很多。</p><p>代价：杀掉阿卜德会改变朝局，若想让<strong>奈费勒</strong>以后做宰相，需要慎重。不要把「能刀」当成「必须刀」。</p>`, ["char-abude", "char-naifeile", "event-political"], { caution: true });
  M("kill-mansion", "kill", ["gold", "silver", "bronze", "stone"], "阴森宅邸：不限时，按品质对号", "能消对应品级的杀戮卡，但可能付出人物代价。", `<p>阴森宅邸是早期就能刷出、<strong>不限时</strong>的事件。它可以消对应品级的杀戮卡，但往往要牺牲一个人或承担人物线的后果。这是可选路线，不是新手的第一选择。</p><p>在决定之前，先看宅邸里的金手指；不要为了消卡把后面要用的关键人物送掉。</p>`, ["char-amuer", "char-bailingye"], { caution: true });
  M("kill-sacrifice", "kill", ["gold", "silver", "bronze", "stone"], "拜玲耶的献祭图纸", "用队友换召唤物和杀戮卡处理。", `<p>拜玲耶入队后会送<strong>献祭图纸</strong>。把图纸放进俺寻思，连续献祭四次可以得到召唤图纸，再按图纸放祭品。部分献祭过程能消杀戮卡，且通常要牺牲队友。</p><p>它属于密教/召唤路线的一部分，不是通用救济；没有准备好可牺牲的人时别开这个头。</p>`, ["char-bailingye", "event-religion"], { caution: true });
  M("kill-rat", "kill", ["bronze", "stone"], "哈比卜的「硕鼠」事件", "相对少见的人物事件杀戮解。", `<p>厨子<strong>哈比卜</strong>的个人事件里有一支「硕鼠」事件，可以消青铜或岩石杀戮卡。与其随便找士兵，不如先看看队里有没有哈比卜这条线。</p><p>哈比卜自然入队需要侠名与舍馆；如果你有他，可以留一张低品质杀戮卡等这个事件。</p>`, ["char-habibu", "card-kill"]);
  M("kill-croc", "kill", ["silver", "bronze", "stone"], "小鳄鱼：去浴场触发", "银或以下的杀戮出口，鱼还有别的用途。", `<p>获得<strong>小鳄鱼</strong>后，装备它去<strong>浴场</strong>，可以触发可消<strong>白银或以下</strong>杀戮卡的事件。它是中期的杀戮出口之一。</p><p>注意小鳄鱼本身还能扩建消青铜奢靡、每七回合消罪证；别为了刀一个人把它一次性花掉。</p>`, ["special-items", "card-luxury"]);
  M("kill-pagan", "kill", ["bronze", "stone"], "邻居的圣石事件：留下异教徒", "把异教徒拿在手里，随时处理。", `<p>随机事件里邻居摔碎了自己的圣石，选择类似「你竟然公然崇拜翼神」的选项，会得到一张<strong>被俘的异教徒</strong>。把他留在手牌里，需要时可以处理一张青铜或岩石杀戮卡。</p><p>这相当于一个可延后的石/铜杀戮出口，前期不急着刀时可以先拿在手里。</p>`, ["card-kill"]);
  M("kill-winery", "kill", ["bronze", "stone"], "法图娜/扎齐伊：酒庄归属 → 四凶", "人物支线带来的杀戮解。", `<p>法图娜和扎齐伊的酒庄线会涉及归属事件。这里可以让扎齐伊去引出后续，选择揭露阴谋后会到「四凶」事件，可用<strong>青铜或岩石杀戮卡</strong>。</p><p>如果只想消卡、不想牺牲重要关系，先看这条分支的结局文本；不同选择会影响他们的入队/剧情。</p>`, ["char-fatuna", "char-zaqiyi"]);
  M("kill-gold-others", "kill", ["gold"], "其他金色人物：夏玛、盖斯、梅姬、流浪剑客", "错过阿卜德后的备选，但代价通常更大。", `<p>错过阿卜德后，金杀戮还可以考虑那些能升到金色的人物，例如<strong>夏玛</strong>（继承后升金）、<strong>盖斯</strong>（个人线升金）、<strong>梅姬</strong>（升金后）、<strong>流浪剑客</strong>等。也有人把流浪剑客当作金杀目标。</p><p>这些人通常是你用整条路线和大量资源养起来的队友。刀掉他们等于主动关掉一条线；只在你已经确定不需要他们时才考虑。</p>`, ["char-xiema", "char-gaisi", "char-meiji", "char-liulang"], { caution: true });
  M("kill-streets", "kill", ["gold", "silver", "bronze", "stone"], "下策：上朝、欢愉馆、接收罪犯时直接带杀戮卡", "能刀，但恶名和罪证会一起涨。", `<p>如果实在找不到事件，上朝、去欢愉馆、接收罪犯时都可以带杀戮卡，按目标品级选择该杀的人。要明确：这是<strong>下策</strong>：恶名涨得快，罪证堆起来后会有正义之士不断上门挑战；要么继续杀，要么恶名下降。</p><p>唯一能让你不用太担心罪证的办法，是刀掉查案的<strong>爱迪勒</strong>（但上朝大臣大概只能刀一次）。除非你本来就走恶名/恶魔线，否则不要把这个方法当常态。</p>`, ["reputation", "ending-demon"], { caution: true });

  // ── 通用解 ───────────────────────────────────────────
  M("any-purify", "all", ["gold", "silver", "bronze", "stone"], "净化之火：善名 20 的万能保底", "无伤消任意品级的一张卡，一次。", `<p>善名达到 <strong>20</strong> 时会触发<strong>净化之火</strong>，可以无伤消除一张任意品级的苏丹卡。如果选择消<strong>金奢靡</strong>，可以直接得到 30 金币；其他金色卡则可能给高属性装备。</p><p>这是最干净的万能解之一，留给你最不想处理的那张卡。通常只能触发一次。</p>`, ["reputation", "gold"]);
  M("any-party", "all", ["gold", "silver", "bronze", "stone"], "大银趴：最受欢迎的男人", "需要奈布哈尼线与足够高的主角魅力。", `<p>在<strong>奈布哈尼「靠不住的盟友」</strong>中投入纵欲卡，会触发<strong>最受欢迎的男人</strong>。如果最后是<strong>主角</strong>获胜（魅力要大于 10），会开启「大银趴」，可用来消任意一张苏丹卡。</p><p>这和让奈布哈尼赢、撕掉近卫标签的取向不同；先想清楚你需要的是撕标签，还是这次万能消卡。</p>`, ["char-nabuhani", "event-four-guards"]);
  M("any-dragoneye", "all", ["gold", "silver", "bronze", "stone"], "龙眼：屠龙胜利后献给苏丹", "很长的前置，但几乎什么都能消。", `<p>走完屠龙线并取得<strong>龙眼</strong>后，把它献给苏丹，可以消任意一张苏丹卡。它需要阿迪莱/哲巴尔的完整支线与最终战斗，不是随手可用的办法。</p><p>如果你已经准备走屠龙线，可以把最难的那张金卡留到这个节点收尾。</p>`, ["event-dragon", "ending-dragon"]);
  M("any-summon", "all", ["gold", "silver", "bronze", "stone"], "召唤秘神：宗教/灵视线后期", "可消任意卡，但要先把神秘线走通。", `<p>在灵视线后期<strong>召唤秘神</strong>可以消任意品级的一张苏丹卡。它通常与高灵视、宗教/密教或献祭链相关，属于后期的高阶万能手段。</p><p>不要为了它拆掉正教/密教主线的关键资源；走到这一步时你通常已经知道自己的结局方向了。</p>`, ["event-religion", "char-bailingye", "suspicion"]);

  D.cards = {
    types,
    grades,
    methods,
    total: 28,
    rule: "每种类型 7 张：黄金 1、白银 2、青铜 2、岩石 2。每七天抽 1 张，到期未折就会失败。"
  };
})();
