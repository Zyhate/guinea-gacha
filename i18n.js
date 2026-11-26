/* English and Simplified Chinese. Display text is separate from save identifiers. */
(() => {
  "use strict";
  const words = {
  "Standard pack": "常驻卡包",
  "Christmas pack": "圣诞卡包",
  "New friend": "新朋友",
  "Friends": "朋友",
  "Close friends": "亲密朋友",
  "Inseparable": "形影不离",
  "Best friends": "最好的朋友",
  "Dandelion": "蒲公英",
  "Dandelions": "蒲公英",
  "Parsley": "欧芹",
  "Bell pepper": "甜椒",
  "Bell peppers": "甜椒",
  "Strawberry": "草莓",
  "Strawberries": "草莓",
  "No frame": "无边框",
  "Become best friends with this guinea pig.": "与这只豚鼠成为最好的朋友。",
  "Gilded": "鎏金",
  "Find 14 guinea pigs in the Series One album.": "在第一辑图鉴中发现 14 只豚鼠。",
  "Festive": "节日",
  "Find 6 guinea pigs in the Christmas album.": "在圣诞图鉴中发现 6 只豚鼠。",
  "Prism": "棱彩",
  "Find all 8 looks of this guinea pig.": "集齐这只豚鼠的全部 8 种外观。",
  "Baby carrots": "迷你胡萝卜",
  "Carrots": "胡萝卜",
  "Giant carrot": "巨型胡萝卜",
  "Bakery shift": "面包店打工",
  "Hay delivery": "干草配送",
  "Library helper": "图书馆帮手",
  "Treasure hunt": "寻宝探险",
  "Open a 10-card pack": "开启一个十连卡包",
  "Pull 5 cards": "抽取 5 张卡牌",
  "Pet 3 guinea pigs": "抚摸 3 只豚鼠",
  "Give 2 treats": "喂食 2 次零食",
  "Run 2 races": "参加 2 场赛跑",
  "Win a race": "赢得一场赛跑",
  "Send a guinea pig on a job": "派一只豚鼠去打工",
  "Bring a guinea pig back from a job": "接回一只打工的豚鼠",
  "Plant 3 seeds": "种下 3 颗种子",
  "Harvest 2 plots": "收获 2 块菜地",
  "Dress up a guinea pig": "给一只豚鼠换装",
  "Place a piece of furniture": "摆放一件家具",
  "Feed bell pepper or parsley": "喂食甜椒或欧芹",
  "Biscuit": "饼干",
  "American · Professional Snacker": "美国短毛豚鼠 · 专业吃货",
  "Can hear a fridge door from three rooms away.": "隔着三个房间，也能听见冰箱开门的声音。",
  "Pepper": "胡椒",
  "Dutch · Night Shift": "荷兰豚鼠 · 夜班值守",
  "Awake at 3 a.m. and would like you to know about it.": "凌晨三点还醒着，而且非要让你知道。",
  "Mochi": "麻薯",
  "Himalayan · Soft Loaf": "喜马拉雅豚鼠 · 软绵绵面包",
  "Ninety percent nap. The rest is planning the next nap.": "九成时间在睡觉，剩下一成在计划下一觉。",
  "Nugget": "小金块",
  "Teddy · Crumb Detective": "泰迪豚鼠 · 碎屑侦探",
  "No cucumber slice has ever gone unsolved.": "没有一片失踪的黄瓜，能逃过它的调查。",
  "Clover": "三叶草",
  "American · Lawn Critic": "美国短毛豚鼠 · 草坪评论家",
  "Rates every lawn out of ten. Yours is a six.": "每块草坪都打十分制。你的嘛，六分。",
  "Pickle": "酸黄瓜",
  "Crested · Pea Enthusiast": "冠毛豚鼠 · 豌豆爱好者",
  "Wears the crest like it was won in battle. It was not.": "把头冠戴得像打仗赢来的一样。其实并不是。",
  "Peanut": "花生",
  "American · Hay Tunneler": "美国短毛豚鼠 · 干草隧道工",
  "Went into the hay an hour ago. Sends word that all is well.": "一小时前钻进干草堆，刚传来消息说一切安好。",
  "Dumpling": "团子",
  "American · Fully Round": "美国短毛豚鼠 · 浑然天圆",
  "Technically a liquid. Takes the shape of any blanket.": "严格来说是一种液体，能变成任何毯子的形状。",
  "Marmalade": "橘子酱",
  "Abyssinian · Sunset Chaser": "阿比西尼亚豚鼠 · 落日追逐者",
  "Popcorns at golden hour. Nobody has asked her to stop.": "每逢金色黄昏就开心蹦跳，没人舍得叫她停下。",
  "Professor Wheek": "吱吱教授",
  "Texel · Doctor of Wheekonomics": "特塞尔豚鼠 · 吱吱经济学博士",
  "Has published four papers on the sound of a crinkling bag.": "已经发表四篇关于零食袋沙沙声的论文。",
  "Truffle": "松露",
  "Teddy · Café Regular": "泰迪豚鼠 · 咖啡馆常客",
  "Orders the croissant. Eats the napkin. No regrets.": "点了牛角包，吃了餐巾纸，毫不后悔。",
  "Dandy": "花花公子",
  "Crested · Best Dressed": "冠毛豚鼠 · 最佳着装",
  "Arrives late so that everyone is there to see it.": "故意迟到，好让所有人都看见自己入场。",
  "Captain Squeak": "吱吱船长",
  "Tricolour · Sea Captain": "三色豚鼠 · 海上船长",
  "Has never seen the sea. Commands it anyway.": "从没见过海，但照样指挥大海。",
  "Juniper": "杜松",
  "Skinny · Winter Model": "无毛豚鼠 · 冬日模特",
  "Borrowed the scarf. Will not be returning the scarf.": "借来的围巾，已经不打算还了。",
  "Duchess Peruvia": "秘鲁公爵夫人",
  "Peruvian · Hair of the Realm": "秘鲁豚鼠 · 一国秀发",
  "Three hours of brushing a day. You may begin.": "每天梳毛三小时。你可以开始了。",
  "Sir Fluffington": "绒绒爵士",
  "Texel · Gentleman of Leisure": "特塞尔豚鼠 · 休闲绅士",
  "Finds your offer of pellets beneath him. Leaves none.": "觉得你递来的颗粒粮有失身份，然后一粒不剩。",
  "Chef Parsley": "欧芹大厨",
  "Abyssinian · Head of Kitchen": "阿比西尼亚豚鼠 · 厨房总管",
  "Every dish is a salad. Every salad is a triumph.": "每道菜都是沙拉，每份沙拉都是杰作。",
  "Moonbeam": "月光",
  "Silkie · Keeper of Naps": "丝毛豚鼠 · 美梦守护者",
  "Fell asleep on a cloud once and saw no reason to come down.": "有回睡在云上，至今没找到下来的理由。",
  "Astra": "星辰",
  "Stargazer · First Pig in Orbit": "观星豚鼠 · 首位入轨豚鼠",
  "One small hop for a guinea pig.": "豚鼠的一小跳。",
  "King Cavendish III": "卡文迪什三世",
  "Royal Teddy · Sovereign of the Hutch": "皇家泰迪豚鼠 · 小窝之王",
  "Rules with a firm but extremely soft paw.": "以坚定而无比柔软的小爪，治理天下。",
  "Baroness Rosette": "玫瑰女男爵",
  "Abyssinian · Cushion Sovereign": "阿比西尼亚豚鼠 · 软垫之主",
  "She did not ask for the cushion. The cushion was informed.": "她没有索要软垫，只是通知了软垫一声。",
  "Jingle": "叮当",
  "American · Bell Ringer": "美国短毛豚鼠 · 摇铃员",
  "Rings the bell for dinner. And breakfast. And for fun.": "晚饭摇铃，早饭摇铃，没事也摇铃。",
  "Cocoa": "可可",
  "Teddy · Marshmallow Inspector": "泰迪豚鼠 · 棉花糖质检员",
  "Counts the marshmallows. Recounts them. Eats the evidence.": "数数棉花糖，再数一遍，然后吃掉证据。",
  "Snowdrop": "雪花莲",
  "Silkie · First Snow Enthusiast": "丝毛豚鼠 · 初雪爱好者",
  "Saw snow once. Has not stopped talking about it.": "见过一次雪，此后就再也没停止念叨。",
  "Tinsel": "彩带",
  "Abyssinian · Head Elf of Decorations": "阿比西尼亚豚鼠 · 装饰精灵总管",
  "Every bauble is level. Every single bauble.": "每个彩球都得摆正。每一个。",
  "Gingersnap": "姜饼",
  "Smooth · Cookie Architect": "短毛豚鼠 · 饼干建筑师",
  "Built a gingerbread house. Moved in. Ate the front door.": "盖了一栋姜饼屋，搬进去，吃掉了前门。",
  "Comet": "彗星",
  "Crested · Sleigh Team Captain": "冠毛豚鼠 · 雪橇队长",
  "Practises take-offs from the sofa every night. No luck yet.": "每晚都从沙发练习起飞，目前尚未成功。",
  "Lady Mistletoe": "槲寄生夫人",
  "Texel · Hostess of the Winter Ball": "特塞尔豚鼠 · 冬日舞会女主人",
  "Hangs the mistletoe herself, then acts terribly surprised.": "亲手挂好槲寄生，然后装出十分惊讶的样子。",
  "Queen Frostine": "霜雪女王",
  "Peruvian · Keeper of the First Frost": "秘鲁豚鼠 · 初霜守护者",
  "Every snowflake is different. She has checked.": "每一片雪花都不一样，她全检查过了。",
  "Father Wheekmas": "圣诞吱吱老人",
  "Teddy · Bringer of Hay": "泰迪豚鼠 · 干草使者",
  "Brings hay to every hutch in one night. Naps for the rest of the year.": "一夜之间给每个小窝送干草，剩下的一年都在补觉。",
  "The Golden Guinea": "黄金豚鼠",
  "Golden Peruvian · Legend of the Hutch": "黄金秘鲁豚鼠 · 小窝传说",
  "Only ever seen by keepers who have met everyone else. Hello, keeper.": "只向结识了所有伙伴的饲养员现身。你好呀，饲养员。",
  "Mrs Wheekmas": "圣诞吱吱夫人",
  "Teddy · Head of the Workshop": "泰迪豚鼠 · 工坊主管",
  "Runs the workshop, the list and the sleigh. Father Wheekmas does the waving.": "工坊、名单、雪橇全归她管。圣诞吱吱老人负责挥手。",
  "Series One": "第一辑",
  "Christmas 2026": "2026 圣诞限定",
  "Pink bow": "粉色蝴蝶结",
  "Blue bow": "蓝色蝴蝶结",
  "Red beret": "红色贝雷帽",
  "Navy beret": "藏蓝贝雷帽",
  "Flower crown": "花冠",
  "Blue nightcap": "蓝色睡帽",
  "Rose nightcap": "玫瑰色睡帽",
  "Sailor cap": "水手帽",
  "Chef hat": "厨师帽",
  "Top hat": "高顶礼帽",
  "Tiara": "小皇冠",
  "Space helmet": "太空头盔",
  "Crown": "王冠",
  "Reading glasses": "阅读眼镜",
  "Monocle": "单片眼镜",
  "Red scarf": "红围巾",
  "Teal scarf": "蓝绿围巾",
  "Pearls": "珍珠项链",
  "Royal cape": "皇家披风",
  "Santa hat": "圣诞帽",
  "Reindeer antlers": "驯鹿角",
  "Elf hat": "精灵帽",
  "Fluffy earmuffs": "毛绒耳罩",
  "Holly sprig": "冬青枝",
  "Jingle bell collar": "铃铛项圈",
  "Food bowl": "食盆",
  "Hay pile": "干草堆",
  "Water bottle": "饮水瓶",
  "Wooden hidey": "木制躲藏屋",
  "Cushion bed": "软垫小床",
  "Fleece tunnel": "绒布隧道",
  "Log bridge": "原木桥",
  "Wicker ball": "藤编球",
  "Carrot plush": "胡萝卜玩偶",
  "Potted fern": "盆栽蕨",
  "Floor lamp": "落地灯",
  "Cardboard castle": "纸板城堡",
  "Round rug": "圆地毯",
  "Striped rug": "条纹地毯",
  "Family portrait": "全家福",
  "Sunny window": "阳光窗户",
  "String lights": "灯串",
  "Snack shelf": "零食架",
  "Christmas tree": "圣诞树",
  "Pile of presents": "礼物堆",
  "Holly wreath": "冬青花环",
  "Photo wall": "照片墙",
  "the Series One album": "第一辑图鉴",
  "Snow globe": "雪景球",
  "the Christmas album": "圣诞图鉴",
  "Cake stand": "蛋糕架",
  "a bakery shift": "面包店打工",
  "Hay cart": "干草推车",
  "a hay delivery": "干草配送",
  "Book nook": "阅读角",
  "the library": "图书馆",
  "Treasure chest": "宝箱",
  "a treasure hunt": "寻宝探险",
  "Cream stripes": "奶油条纹",
  "Mint panels": "薄荷护墙板",
  "Plum salon": "梅紫沙龙",
  "Open sky": "晴空",
  "Starry night": "繁星之夜",
  "Wooden boards": "木地板",
  "Soft grass": "柔软草坪",
  "Checker tiles": "棋盘地砖",
  "Plush carpet": "绒毛地毯",
  "Glazed Ceramic": "釉面陶瓷",
  "Brushed Metal": "拉丝金属",
  "Obsidian": "黑曜石",
  "Cosy room": "温馨小屋",
  "Choose its walls and floor yourself.": "墙面和地板随你搭配。",
  "Garden": "花园",
  "Hedges, flowers and a white picket fence.": "树篱、鲜花，还有白色栅栏。",
  "City loft": "城市阁楼",
  "Brick walls and a big window over the city.": "砖墙与俯瞰城市的大窗户。",
  "Treehouse": "树屋",
  "Up in the branches, leaves at the window.": "住在树枝间，窗外绿叶轻摇。",
  "Seaside cottage": "海滨小屋",
  "Blue and white boards and a porthole to the sea.": "蓝白木板与面朝大海的圆窗。",
  "Mansion": "豪宅",
  "Marble, a chandelier and very tall windows.": "大理石、水晶灯，还有高高的窗户。",
  "Winter cabin": "冬日木屋",
  "Logs, a crackling fire and snow outside.": "原木墙、噼啪壁炉，窗外是白雪。",
  "Speedy": "飞毛腿",
  "Runs faster in races.": "赛跑速度更快。",
  "Hard worker": "勤劳能手",
  "Earns more Carrots on jobs.": "打工时赚取更多胡萝卜。",
  "Explorer": "探险家",
  "Gets jobs done sooner.": "更快完成工作。",
  "Green paw": "绿爪园丁",
  "Crops grow faster while it lives at home.": "住在家里时，让作物长得更快。",
  "Cuddly": "黏人精",
  "Gives more Carrots and friendship when petted.": "被抚摸时，获得更多胡萝卜和友谊值。",
  "Lucky": "幸运星",
  "Finds tickets and gifts on jobs twice as often.": "打工找到抽卡券和礼物的几率翻倍。",
  "I was the smallest of five. The smallest has to be the fastest to the bowl.": "五只宝宝里我最小。最小的，就得最快冲到饭碗边。",
  "My first keeper called me Biscuit because I would not leave the biscuit tin alone. Fair.": "第一位饲养员叫我饼干，因为我死活不肯离开饼干罐。很合理。",
  "I can tell lettuce from cabbage by the sound of the bag. It took years of practice.": "光听袋子的声音，我就能分清生菜和卷心菜。这可是练了好几年的。",
  "Here's a secret: I don't wheek for the food. I wheek because you always come.": "告诉你个秘密：我吱吱叫不是为了食物，是因为你每次都会来。",
  "I sleep all day because the night is quiet. Nobody steals your hay at 3 a.m.": "我白天睡觉，因为夜里安静。凌晨三点，没人抢你的干草。",
  "I used to guard the barn at night. Nothing ever happened. That is how good I was.": "以前我负责夜间看守谷仓。从来没出过事，就知道我有多厉害了吧。",
  "I act grumpy so nobody notices I'm a bit shy. Don't tell anyone.": "我装作脾气不好，只是为了掩饰害羞。别告诉别人。",
  "You're the only one I'd stay up in the daytime for. That's a lot, for me.": "你是唯一能让我白天不睡觉的人。对我来说，这可了不起。",
  "I wasn't always a loaf. I used to be a smaller loaf.": "我也不是一直都像面包。以前，我是块更小的面包。",
  "I once napped through a thunderstorm, a birthday party and a house move. Same day.": "有一天，我睡过了雷雨、生日派对和搬家。对，同一天。",
  "I dream about a field of soft hay that goes on forever. You're in it, holding a blueberry.": "我梦见无边无际的软干草地。你也在，手里拿着蓝莓。",
  "When you sit near me, I sleep better. I don't know why. I just do.": "你坐在旁边，我就睡得更香。不知道为什么，反正就是这样。",
  "Case one: the missing cucumber. Solved. It was me. I ate it.": "第一案：失踪的黄瓜。破案了，是我吃的。",
  "I keep notes on every crumb in this house. In my head. Mostly.": "这家里每一粒碎屑，我都有记录。记在脑子里，大概吧。",
  "I became a detective because nobody believed me about the crumbs under the sofa.": "我当侦探，是因为没人相信我说的沙发底下那些碎屑。",
  "Final case: who is my best friend? Every clue points to you.": "终极案件：我最好的朋友是谁？每条线索都指向你。",
  "I've tasted the lawns of four gardens. None of them were tens. Yet.": "我尝过四个花园的草坪，还没一个能拿十分。目前没有。",
  "Every morning I check the dew. Too much and the grass goes soggy. I complain.": "每天早上我都检查露水，太多会让草湿答答的。我会投诉。",
  "My grandmother had a famous lawn. I am trying to live up to it.": "我奶奶的草坪可出名了。我正努力不辱家门。",
  "Your garden is the best lawn I know. It's an eight. My highest score ever.": "你的花园是我见过最好的草坪。八分，我打过的最高分。",
  "I got my crest from my dad. He got it from his. It's basically a crown.": "我的头冠传自爸爸，爸爸又传自他的爸爸。这基本就是王冠。",
  "I once won a staring contest with a cat. It was asleep, but still.": "我曾赢过一只猫的瞪眼比赛。它睡着了，但赢了就是赢了。",
  "I tell everyone I'm brave. I'm brave about seventy percent of the time.": "我跟大家说我很勇敢。大约七成时间都很勇敢。",
  "With you around I'm brave about ninety percent of the time. That's science.": "有你在，我大约九成时间都很勇敢。这是科学。",
  "I dug my first tunnel when I was three days old. It was one straw long.": "三天大时，我挖了第一条隧道。整整一根草那么长。",
  "The deeper the hay, the better the thinking. I do my best thinking very deep.": "干草越深，思路越清晰。我最好的想法都来自深处。",
  "Once I tunnelled so far I came out in the next room. I stayed for a week.": "有回隧道挖太远，钻到了隔壁房间。我在那里住了一星期。",
  "Every tunnel I dig now has a door at your end.": "现在我挖的每一条隧道，都有一扇通往你的门。",
  "I'm not round. I'm efficient. Fewer corners to bump into.": "我不是圆，我是高效。少几个角，就少磕碰几次。",
  "My favourite blanket has a dent exactly my shape. We grew up together.": "我最喜欢的毯子上，有个跟我一模一样的凹窝。我们一起长大的。",
  "I once rolled down a small hill. I'd do it again if someone carried me back up.": "我曾滚下一个小山坡。只要有人抱我上去，我还愿意再滚一次。",
  "You're the best blanket a guinea pig could have. That's the highest praise I know.": "你是豚鼠能拥有的最棒的毯子。这是我知道的最高赞美。",
  "I was born at sunset, so I think the sunset is a little bit mine.": "我在日落时出生，所以总觉得落日有一点属于我。",
  "Every evening I run to the window to watch the sky go orange. I've never missed one.": "每天傍晚我都跑到窗边，看天空变橙色。一次也没错过。",
  "When I popcorn, it means something is perfect. It happens a lot more here.": "我开心蹦跳，就代表有什么特别美好。住这里以后，次数更多了。",
  "Tonight's sunset is for you. I asked it nicely.": "今晚的落日送给你。我已经很有礼貌地拜托过它了。",
  "My first paper: \"The Crinkle, and Why It Means Snacks\". Very well received.": "我的第一篇论文：《沙沙声及其为何意味着零食》。反响热烈。",
  "I earned my doctorate by listening to forty-one bags. The forty-second was a trick.": "我听了四十一个袋子的声音才拿到博士。第四十二个是陷阱。",
  "My glasses are for reading. I can't read. They're for looking like I can.": "我的眼镜是看书用的。我不会看书，只是用来显得我会。",
  "My latest paper is about you. Conclusion: excellent keeper. Reviewed by me.": "我最新的论文研究你。结论：优秀饲养员。审稿人也是我。",
  "I go to the same café every day. They know my order: everything.": "我每天都去同一家咖啡馆。他们知道我要点什么：全部。",
  "I tried the napkin once by accident. Now it is tradition.": "第一次吃餐巾纸是意外。现在，已经是传统了。",
  "My beret was a gift from a waiter who said I had style. He was right.": "贝雷帽是一位服务员送的，他说我很有品位。他说得对。",
  "Save me a seat at your table. I'll even share the croissant. Half. A third.": "给我在桌边留个位子。我甚至愿意分你牛角包。一半，呃，三分之一。",
  "I've never been on time in my life. A good outfit takes as long as it takes.": "我这辈子从没准时过。搭配一身好衣服，就是需要时间。",
  "My first bow was blue. I wore it for a month. It lives in a box now. I visit it.": "第一个蝴蝶结是蓝色的，我戴了一个月。现在它住盒子里，我常去探望。",
  "I dress up because I was the plain one in my family. Not any more.": "我爱打扮，是因为以前我是家里最不起眼的那个。现在可不是了。",
  "You never once made me hurry. That is why you are my favourite.": "你从来没催我快点。所以，你是我最喜欢的人。",
  "I've read every book about the sea. Well, looked at the pictures.": "关于海的书，我都读过。好吧，是看过里面的图。",
  "My first ship was a cardboard box. It sank in the bath. I was very brave.": "我的第一艘船是纸箱，在浴缸里沉了。当时的我可勇敢了。",
  "One day I'll see the real sea. Until then, the bathtub will do.": "总有一天，我会看到真正的大海。在那之前，浴缸也行。",
  "Every captain needs a first mate. I'm promoting you.": "每位船长都需要大副。我现在提拔你。",
  "I don't have much fur, so I collect scarves instead. Twelve so far.": "我的毛不多，所以改收集围巾了。目前有十二条。",
  "I modelled for a knitting magazine once. Page 34. Look me up.": "我曾给一本编织杂志当模特。第 34 页，记得找找。",
  "People think I'm always cold. I'm only always fashionable.": "大家总以为我很冷。我只是一直都很时髦。",
  "You can borrow any scarf you like. Except the red one. Fine. The red one too.": "我的围巾随你借。红色那条除外。好吧，红色也行。",
  "My hair takes three hours to brush. I take the other twenty-one off.": "我的头发要梳三个小时，另外二十一个小时我休息。",
  "I was born with a fringe. I've had it professionally styled ever since.": "我生下来就有刘海，从那以后一直由专业人士打理。",
  "Once my hair got caught in a hay rack. I pretended it was on purpose.": "有一次毛卡在干草架里了。我假装那是故意的。",
  "You may brush my hair whenever you like. Nobody has ever heard me say that.": "你随时都可以帮我梳毛。以前没人听我说过这种话。",
  "I was knighted for services to napping. I slept through the ceremony.": "我因对午睡事业的贡献获封爵士。授勋仪式我睡过去了。",
  "My monocle is purely decorative. I see perfectly well, thank you.": "单片眼镜纯属装饰。我的视力好得很，谢谢。",
  "My family has turned down pellets for six generations. We have standards.": "我们家六代都拒绝颗粒粮。我们有我们的标准。",
  "I would accept a pellet from you. One. Don't tell my family.": "你递来的颗粒粮，我可以收一颗。就一颗，别告诉我家人。",
  "My first dish was a single leaf of lettuce. Presentation was everything.": "我的第一道菜，只有一片生菜。摆盘就是一切。",
  "I trained under a famous chef. Well, I watched one through a kitchen window.": "我师从名厨。好吧，是隔着厨房窗户看他做饭。",
  "The secret ingredient is always parsley. Always.": "秘密食材永远是欧芹。永远。",
  "My next salad is named after you. It's mostly parsley.": "下一份沙拉用你的名字命名。主要成分还是欧芹。",
  "I can fall asleep anywhere. Once I fell asleep while falling asleep.": "我在哪都能睡。有次我在入睡的过程中睡着了。",
  "I nap in the moonlight because it is softer than sunlight.": "我在月光下打盹，因为月光比阳光更柔软。",
  "I dream I'm walking on clouds. When I wake up, I'm a bit disappointed.": "我梦见自己漫步云端，醒来时还有点失望。",
  "You're in all my dreams now. Usually carrying snacks.": "现在，我每个梦里都有你。通常你都带着零食。",
  "I looked through a telescope when I was a pup and never looked back. Only up.": "小时候看了一次望远镜，我就再没回头。只往上看。",
  "My helmet used to be a fishbowl. It still smells a little of fish.": "我的头盔以前是个鱼缸，现在还带着一点鱼味。",
  "I trained for orbit in a salad spinner. Don't try that at home.": "我在沙拉甩干机里接受入轨训练。请勿在家模仿。",
  "From up there the Earth looks tiny. I could still see your house.": "从上面看，地球小小的。但我还是能看见你家。",
  "I became king when nobody else wanted the job. I have done it beautifully.": "没人想当国王，于是我当了。我干得漂亮极了。",
  "My crown is a bit big. Kings are meant to grow into these things.": "王冠有点大。国王嘛，总得慢慢长到配得上它。",
  "A king's first duty: everyone has hay. The second: a nap.": "国王的首要职责：让大家都有干草。第二职责：午睡。",
  "I hereby make you Duke of the Hutch. Please kneel. Or just stay there.": "我在此封你为小窝公爵。请跪下，或者站着也行。",
  "I did not ask to be a baroness. The title simply found me.": "我没要求当女男爵，头衔自己找上门来了。",
  "Every cushion in this house has been tested by me. Most of them passed.": "这家里的每一个软垫都由我亲自测试。大多数通过了。",
  "My rosettes swirl one way on the left and the other way on the right. Perfect balance.": "我的毛旋左边往一个方向，右边往另一个方向。完美平衡。",
  "You may sit on my cushion. That has never happened before. Don't make it weird.": "你可以坐我的软垫。破天荒头一回，别把气氛搞奇怪了。",
  "People say I'm a legend. I'm just quite hard to find.": "人们说我是传说。其实我只是比较难找。",
  "I've watched over every hutch for a hundred years. Or ten. Who's counting?": "我守护每个小窝已经一百年了。或者十年，谁在数呢？",
  "I only appear to keepers who have met everyone. You would be surprised how few do.": "我只向见过所有伙伴的饲养员现身。这样的人，少得出乎你意料。",
  "I'll stay. I have never said that to a keeper before.": "我留下。这句话，我还从没对哪位饲养员说过。",
  "I found the bell on my first Christmas. I've been ringing it ever since.": "第一个圣诞节，我找到了铃铛。从那以后一直摇到现在。",
  "I ring once for dinner, twice for breakfast and three times just because.": "晚饭摇一下，早饭摇两下，摇三下纯粹是想摇。",
  "The bell is a bit loud, I know. It's so you can always find me.": "我知道铃有点响。这样，你总能找到我。",
  "This year I'll ring the bell just for you. Ding.": "今年，我只为你摇铃。叮。",
  "I count marshmallows to fall asleep. I never get past five. I eat them.": "我靠数棉花糖入睡，但从没数过五，因为都被我吃了。",
  "My scarf was knitted by a grandma who said I was the sweetest pig she ever met.": "围巾是一位奶奶织的，她说我是她见过最甜的豚鼠。",
  "Winter is my favourite. It's the only season you're allowed to be this cosy.": "冬天是我的最爱。只有这个季节，才能心安理得地这么暖和。",
  "Have the last marshmallow. I insist. I've already had six.": "最后一颗棉花糖给你。我坚持，我已经吃了六颗。",
  "I saw snow for the first time last year. I haven't stopped talking about it.": "去年我第一次看到雪。从此就再也没停止念叨。",
  "Every snowflake that lands on my nose gets a name.": "落在我鼻子上的每一片雪花，都有名字。",
  "I'm white so I can hide in the snow. I've never managed it. I get too excited.": "我浑身白白的，本来可以藏进雪里。但一直没成功，我太兴奋了。",
  "When it snows again, let's watch it together. I'll name a snowflake after you.": "下次下雪，我们一起看吧。我会用你的名字命名一片雪花。",
  "I became Head Elf of Decorations by straightening the star. It was wonky.": "我扶正了歪掉的星星，于是当上了装饰精灵总管。",
  "Every bauble must be level. I check with my whiskers.": "每个彩球都必须摆正。我会用胡须检查。",
  "Once I spent all night hanging tinsel. Then I fell asleep in it.": "有一次我挂了一整夜彩带，最后睡在彩带里了。",
  "You're the most perfectly placed thing in this whole house.": "在这整个家里，你是位置摆得最完美的那个。",
  "My first gingerbread house had no roof. I called it modern.": "我的第一栋姜饼屋没有屋顶。我管这叫现代设计。",
  "I measure every cookie twice. Then I eat the leftovers.": "每块饼干我都量两遍，然后吃掉边角料。",
  "I ate the front door of my house. Then the back door. I live in the garden now.": "我吃了自己家的前门，又吃了后门。现在住花园。",
  "I'm building a gingerbread house for you. I promise not to eat this one. Much.": "我正给你盖姜饼屋。保证这次不吃掉，至少不吃太多。",
  "I've practised take-offs from the sofa every night for a year.": "一年里，每晚我都在练习从沙发起飞。",
  "My antlers are a hat. I know. Please don't tell the reindeer.": "我的鹿角是帽子，我知道。求你别告诉驯鹿。",
  "Once I nearly took off. Then I remembered I can't fly. Then I fell off the sofa.": "有一次我差点飞起来，接着想起自己不会飞，然后掉下了沙发。",
  "If I ever fly, you're the first one I'll take for a ride.": "如果我真的能飞，你一定是我第一个带去兜风的人。",
  "I've hosted the Winter Ball for nine years. Nobody remembers who started it. I did.": "我已经主持冬日舞会九年了。没人记得是谁创办的，是我。",
  "I always act surprised by the mistletoe. I hung it myself, of course.": "看到槲寄生，我总装出很惊讶的样子。当然，是我自己挂的。",
  "My pearls were my grandmother's. She wore them to the very first ball.": "我的珍珠是奶奶留下的。第一届舞会，她就戴着它。",
  "Darling, you're the guest I hoped for every single year.": "亲爱的，每一年我最盼望的客人都是你。",
  "I bring the first frost every year. It is a lot of work. I am very good at it.": "每年我都带来初霜。这活不少，而我做得非常好。",
  "I have checked every snowflake. They are all different. I am still checking.": "每片雪花我都检查过，确实都不一样。我还在检查。",
  "My crown is made of ice. It must be kept cold. I simply do not let it melt.": "我的王冠由冰制成，必须保持低温。我就是不让它融化。",
  "You're the only one I'd let see me without my crown. It's in the freezer.": "只有你能看见我不戴王冠的样子。王冠在冰箱里。",
  "I started by bringing hay to one hutch. Then two. Now it's all of them.": "起初我只给一个小窝送干草，后来两个，现在是全部。",
  "My sleigh is pulled by very determined guinea pigs. It is a slow night.": "我的雪橇由一群意志坚定的豚鼠拉着。所以那一夜很漫长。",
  "My beard is real. It is very soft. You can check.": "我的胡子是真的，非常软。你可以检查一下。",
  "You've been on my nice list every year. This year you're at the top.": "每年你都在我的乖孩子名单上。今年，你排第一。",
  "I run the workshop. Father Wheekmas does the waving.": "我负责工坊，圣诞吱吱老人负责挥手。",
  "I keep the list in order. He keeps putting it down somewhere.": "我把名单整理得井井有条，他总是不知道把它放到哪了。",
  "Every present is wrapped by me and every bow is tied by me. You're welcome.": "每份礼物都是我包的，每个蝴蝶结都是我系的。不用谢。",
  "I made you a present. It's me. I'm staying for tea.": "我给你准备了一份礼物，就是我。我要留下来喝茶。",
  "The royal court": "皇家宫廷",
  "Baroness, the hutch is looking splendid.": "女男爵，小窝今天气派极了。",
  "I know. I sat on all of it.": "我知道，我全都坐过了。",
  "Shall we hold a royal banquet?": "我们举办一场皇家宴会如何？",
  "Only if there are cushions.": "有软垫才行。",
  "Is my crown straight?": "我的王冠戴正了吗？",
  "It is leaning, Your Majesty. Regally.": "歪了，陛下。歪得很有王者风范。",
  "Old money": "世家老友",
  "Sir Fluffington, you look rested.": "绒绒爵士，你看上去休息得不错。",
  "I always look rested. It is my finest quality.": "我向来如此。这是我最大的优点。",
  "Pellets, Sir?": "爵士，来点颗粒粮？",
  "Pellets. Pah.": "颗粒粮？哼。",
  "Do you like my hair today?": "你喜欢我今天的发型吗？",
  "Magnificent, Duchess. As ever.": "华美绝伦，公爵夫人。一如既往。",
  "The science club": "科学俱乐部",
  "My figures say the moon is made of hay.": "我的数据表明，月亮是干草做的。",
  "I've been there. It isn't. Sorry.": "我去过，并不是。不好意思。",
  "Explain orbit to me again.": "再给我解释一遍什么是轨道。",
  "You go up. You go round. You miss lunch.": "先上去，再绕圈，然后错过午饭。",
  "What can you hear up there?": "在上面能听到什么？",
  "Nothing. Not one bag crinkles in space.": "什么都没有。太空里连一个袋子都不响。",
  "The café": "咖啡馆",
  "What's today's special, Chef?": "大厨，今天的特色菜是什么？",
  "Parsley. It's always parsley.": "欧芹。永远都是欧芹。",
  "You ate the menu.": "你把菜单吃了。",
  "It looked delicious.": "它看起来很好吃。",
  "A salad?": "来份沙拉？",
  "And a croissant. And the napkin.": "再加牛角包，还有餐巾纸。",
  "The nap club": "午睡俱乐部",
  "Nap?": "睡个觉？",
  "Nap.": "睡。",
  "Is it nap time?": "到午睡时间了吗？",
  "It's always nap time somewhere.": "总有一个地方现在该午睡。",
  "I dreamed you were napping.": "我梦见你在睡觉。",
  "Good dream.": "好梦。",
  "The snack squad": "零食小队",
  "Was that the fridge?": "刚才是冰箱的声音吗？",
  "It was. I've opened an investigation.": "是的，我已经立案调查了。",
  "There's a crumb behind the sofa.": "沙发后面有一粒碎屑。",
  "Was. There was a crumb.": "曾经有。刚才还有。",
  "Plan for today: snacks.": "今日计划：零食。",
  "Backup plan: more snacks.": "备用计划：更多零食。",
  "Golden hour": "金色时光",
  "Sunset soon!": "马上日落了！",
  "The grass looks good at sunset. A seven.": "落日下的草不错，七分。",
  "Race you to the window!": "比谁先到窗边！",
  "I'll score the race.": "我来给比赛打分。",
  "Did you see me popcorn?": "看见我刚才蹦跳了吗？",
  "A nine. Lovely height.": "九分。高度不错。",
  "The night watch": "守夜小队",
  "Lookout, report!": "瞭望员，报告！",
  "It's dark. That's the report.": "天黑了。报告完毕。",
  "Land ahoy!": "发现陆地！",
  "That's the sofa.": "那是沙发。",
  "A captain never sleeps.": "船长永不休息。",
  "A lookout does. Goodnight.": "瞭望员可要睡觉。晚安。",
  "Hay bale buddies": "干草好伙伴",
  "I dug you a tunnel.": "我给你挖了一条隧道。",
  "Is it round? I'm round.": "是圆的吗？我很圆。",
  "Room in the hay for me?": "干草里有我的位置吗？",
  "Always. I'll dig wider.": "一直都有。我会挖宽点。",
  "What's the plan today?": "今天有什么计划？",
  "Rolling. Then resting.": "先打滚，再休息。",
  "Crest friends": "头冠好友",
  "Nice crest.": "头冠不错。",
  "Nicer crest.": "你的更不错。",
  "Who styles your crest?": "谁给你的头冠做造型？",
  "Nobody. It came like this.": "没人。天生就这样。",
  "Want to be brave together?": "要一起勇敢吗？",
  "Only if I can wear a bow.": "让我戴蝴蝶结就行。",
  "Old acquaintances": "旧相识",
  "Hello again, Biscuit.": "又见面了，饼干。",
  "Have we met? You smell like snacks.": "我们见过吗？你闻起来像零食。",
  "Still hear the fridge from three rooms away?": "还能隔着三个房间听见冰箱？",
  "Four, now.": "现在能隔四个了。",
  "Are you really a legend?": "你真的是传说吗？",
  "Legends don't say.": "传说不会说。",
  "The sleigh team": "雪橇小队",
  "Ready for take-off, Comet?": "彗星，准备起飞了吗？",
  "Almost. Still working on the flying bit.": "差不多了，飞的部分还在研究。",
  "How many hutches tonight?": "今晚要去几个小窝？",
  "All of them, Comet. Ho ho.": "全部，彗星。嚯嚯。",
  "Mind the chimney.": "注意烟囱。",
  "I'll mind the sofa first.": "我先注意沙发。",
  "The workshop": "工坊",
  "Did you pack the hay?": "干草打包了吗？",
  "Ho ho… pack the what?": "嚯嚯……打包什么？",
  "Who wrapped all these?": "这些礼物是谁包的？",
  "Who do you think, dear?": "亲爱的，你说是谁呢？",
  "Time for a nap?": "该打个盹了吗？",
  "Ho ho. Yes please.": "嚯嚯。求之不得。",
  "The bake sale": "烘焙义卖",
  "Want to see my new house?": "想看我的新房子吗？",
  "Is that the house or lunch?": "那是房子还是午餐？",
  "Marshmallow?": "棉花糖？",
  "I'll use it for the roof.": "我拿来做屋顶。",
  "Taste test?": "试试味道？",
  "Always.": "随时都行。",
  "The decorators": "装饰小分队",
  "Please do not ring that near the baubles.": "请别在彩球旁边摇那个。",
  "Ding?": "叮？",
  "Is the star level?": "星星挂正了吗？",
  "Let me ring the bell and check.": "让我摇个铃检查一下。",
  "Can I hang the bell on the tree?": "能把铃铛挂树上吗？",
  "Only if it is perfectly centred.": "必须完全居中才行。",
  "First frost": "初霜",
  "Is it snowing yet? Is it?": "下雪了吗？下了吗？",
  "Patience, little one. It's coming.": "耐心点，小家伙。就快了。",
  "Every snowflake is different!": "每片雪花都不一样！",
  "I know. I checked.": "我知道，检查过了。",
  "Can I name this snowflake?": "我能给这片雪花取名字吗？",
  "You may. Choose wisely.": "可以，认真选一个。",
  "The winter ball": "冬日舞会",
  "Darling, you'll come to the ball?": "亲爱的，你会来舞会吧？",
  "Only if I can wear three scarves.": "让我戴三条围巾就来。",
  "Is that mistletoe?": "那是槲寄生吗？",
  "Goodness, how did that get there?": "天哪，它怎么会在那儿？",
  "You look stunning.": "你真美。",
  "I know. I'm a model.": "我知道，我可是模特。",
  "{name} came home from the bakery with a floury nose and a very proud face.": "{name}从面包店回来了，鼻子上沾着面粉，神情无比自豪。",
  "{name} was put in charge of the cucumber sandwiches. Every one was checked. Twice.": "{name}负责黄瓜三明治。每份都检查过，而且检查了两遍。",
  "The baker says {name} kneaded the dough beautifully. Mostly by sitting on it.": "面包师说{name}揉面非常出色，主要方式是坐在面团上。",
  "{name} sold three cakes, napped in the bread basket and was named helper of the day.": "{name}卖出三个蛋糕，在面包篮里睡了一觉，还当选了今日最佳帮手。",
  "{name} decorated a carrot cake for a birthday. Every carrot was perfectly straight.": "{name}为生日装饰了一个胡萝卜蛋糕。每根胡萝卜都摆得端端正正。",
  "{name} greeted every customer with a wheek. Sales were up forty percent.": "{name}用吱吱声迎接每位客人，营业额增长了百分之四十。",
  "{name} delivered hay to twelve hutches and only nibbled a little of each delivery.": "{name}给十二个小窝送了干草，每份只偷偷吃了一点点。",
  "The hay cart got stuck in a puddle. {name} pushed. The puddle lost.": "干草车陷进水坑。{name}用力一推，水坑认输了。",
  "{name} took the long way home through the dandelion field. On purpose.": "{name}特意绕远路，穿过蒲公英地回家。",
  "A farmer gave {name} a dandelion for being the fastest delivery pig in the valley.": "农夫送给{name}一朵蒲公英，奖励山谷里最快的送货豚鼠。",
  "{name} met a very large cow. {name} said wheek. The cow said moo. A good chat.": "{name}遇见一头很大的牛。豚鼠吱吱，奶牛哞哞，相谈甚欢。",
  "{name} came back with hay in places hay should never be. A job well done.": "{name}回来了，连不该有干草的地方都沾满了干草。任务圆满完成。",
  "{name} sorted every book about vegetables. It took a while. There were pictures.": "{name}整理了所有关于蔬菜的书。花了点时间，因为书里有图片。",
  "{name} said 'shh' to a noisy visitor. The visitor was a duck. It worked.": "{name}对一位吵闹的访客说了声“嘘”。访客是只鸭子，居然奏效了。",
  "{name} fell asleep in the poetry section and woke up feeling very thoughtful.": "{name}在诗歌区睡着，醒来后变得很有思想。",
  "{name} found a book called 'Hay: A History' and read it twice.": "{name}找到一本《干草简史》，读了两遍。",
  "The librarian gave {name} a gold star sticker for excellent quiet.": "图书管理员奖励{name}一枚金星贴纸，表扬它特别安静。",
  "{name} built a fort out of encyclopaedias. It is now the favourite reading nook.": "{name}用百科全书搭了个堡垒。如今那里是最受欢迎的阅读角。",
  "{name} followed an old map to an X. Under the X: a very old carrot. Still counts.": "{name}跟着旧地图找到一个叉号，下面埋着一根古老的胡萝卜。也算宝藏。",
  "{name} found a cave, a lost sock and the way home. A great adventure.": "{name}发现一个山洞、一只失踪的袜子，还有回家的路。真是伟大的冒险。",
  "{name} dug for treasure all day and found a beautiful pebble. It's on the shelf now.": "{name}挖了一整天宝藏，找到一颗漂亮的小石子。现在放在架子上。",
  "{name} crossed a rope bridge, braved the garden hose and came home a hero.": "{name}越过吊桥，勇闯花园水管，像英雄一样归来。",
  "{name} found a pirate's chest full of hay. The best kind of treasure.": "{name}找到一只装满干草的海盗宝箱。这才是最棒的宝藏。",
  "{name} drew a map of the whole garden. It is mostly arrows pointing to snacks.": "{name}画了一张整个花园的地图，上面大多是指向零食的箭头。",
  "A guinea pig": "一只豚鼠",
  "Popcorning": "爆米花跳",
  "A happy guinea pig jumps straight up, sometimes twisting in mid-air, like a kernel of popcorn. Young guinea pigs do it most.": "开心的豚鼠会直直跳起，有时还会在空中转身，就像爆米花炸开。幼年豚鼠尤其常见。",
  "Watch a happy guinea pig at home.": "在家观察一只开心的豚鼠。",
  "Zoomies": "快乐疯跑",
  "Sudden laps of the room at top speed. It usually means a guinea pig feels lively and safe.": "突然全速绕着房间跑圈，通常意味着豚鼠感到活泼又安心。",
  "Give a guinea pig some vitamin C, then watch the room.": "给豚鼠补充一点维生素 C，然后观察房间。",
  "Wheeking": "吱吱叫",
  "A loud, excited whistle that usually means 'food, please!'. Many guinea pigs learn the sound of the fridge door or a rustling bag.": "响亮又兴奋的哨声，通常是在说“请给我吃的！”许多豚鼠会记住冰箱开门或袋子沙沙作响的声音。",
  "Open the Treats while guinea pigs are home.": "豚鼠在家时，打开零食面板。",
  "Purring": "呼噜声",
  "A low, soft rumble while being stroked means a guinea pig is content. A short, high-pitched purr can mean it is startled.": "被抚摸时，低沉柔和的呼噜表示满足。短促尖细的呼噜，也可能表示受惊。",
  "Pet a guinea pig.": "抚摸一只豚鼠。",
  "Teeth chattering": "磨牙声",
  "A warning: this guinea pig is annoyed and would like some space. Best to leave it be for a while.": "一种警告：这只豚鼠有点烦，需要自己的空间。最好让它安静待一会儿。",
  "Keep petting a guinea pig that has had its pets for today.": "继续抚摸一只今天已经摸够了的豚鼠。",
  "Rumblestrutting": "摇摆踱步",
  "A slow, swaying walk with a deep rumble, usually to show who's in charge.": "伴着低沉呼噜声，慢慢摇摆着走路，通常是在展示谁才是老大。",
  "Watch guinea pigs that live together.": "观察住在一起的豚鼠。",
  "Nose touches": "碰鼻子",
  "Guinea pigs greet each other by touching noses and sniffing.": "豚鼠会通过碰鼻子、闻闻彼此来打招呼。",
  "Watch two guinea pigs meet.": "观察两只豚鼠相遇。",
  "Flopping": "安心趴躺",
  "Lying flat out with the legs stretched. A guinea pig only flops when it feels completely safe.": "伸展开腿，平平地趴下。只有觉得完全安全，豚鼠才会这样躺着。",
  "Watch a relaxed guinea pig at home.": "在家观察一只放松的豚鼠。",
  "Hiding": "躲藏",
  "Guinea pigs are prey animals, so somewhere to hide, like a hidey or a castle, helps them feel safe.": "豚鼠是被捕食动物。躲藏屋或城堡之类的藏身处，能让它们更有安全感。",
  "Put a hidey or a castle in the room.": "在房间里放一个躲藏屋或城堡。",
  "Hay": "干草",
  "Hay should be most of a guinea pig's diet. Their teeth never stop growing, and chewing hay keeps them worn down.": "干草应占豚鼠饮食的大部分。它们的牙齿终生生长，咀嚼干草能帮助磨牙。",
  "Put a hay pile in the room.": "在房间里放一堆干草。",
  "Napping": "打盹",
  "Guinea pigs take lots of short naps through the day and night, and can even nap with their eyes open.": "豚鼠在白天和夜里都会睡很多次短觉，有时甚至睁着眼睛打盹。",
  "Watch a guinea pig at home until it naps.": "在家观察一只豚鼠，直到它睡着。",
  "Vitamin C": "维生素 C",
  "Like people, guinea pigs can't make their own vitamin C. They need it every day from fresh food such as bell pepper and parsley.": "和人一样，豚鼠无法自行合成维生素 C，需要每天从甜椒、欧芹等新鲜食物中获取。",
  "Give a guinea pig bell pepper or parsley.": "给豚鼠喂甜椒或欧芹。",
  "Fruit": "水果",
  "Fruit like strawberries is a treat, not a meal. It's sweet, so a little goes a long way.": "草莓等水果是零食，不能代替正餐。水果含糖，少量就好。",
  "Give a guinea pig a strawberry.": "给豚鼠喂一颗草莓。",
  "Company": "陪伴",
  "Guinea pigs are social animals and are happiest living with at least one other guinea pig.": "豚鼠是群居动物。与至少一只同伴一起生活时，它们最开心。",
  "Have two guinea pigs living at home.": "让两只豚鼠住在家里。",
  "New Keeper": "新手饲养员",
  "Pull your first card": "抽取你的第一张卡牌",
  "Pack Opener": "开包新星",
  "Pull 100 cards": "抽取 100 张卡牌",
  "Pack Ripper": "拆包能手",
  "Pull 500 cards": "抽取 500 张卡牌",
  "Card Shark": "卡牌高手",
  "Pull 1,000 cards": "抽取 1,000 张卡牌",
  "Collector": "收藏家",
  "Find 10 different guinea pigs": "发现 10 只不同的豚鼠",
  "Completionist": "全收集达人",
  "Find every Series One guinea pig": "发现第一辑的每一只豚鼠",
  "Christmas Spirit": "圣诞之心",
  "Find all 9 Christmas guinea pigs": "发现全部 9 只圣诞豚鼠",
  "Secret Keeper": "秘密守护者",
  "Meet a secret guinea pig": "结识一只隐藏豚鼠",
  "Star Keeper": "星星守护者",
  "Raise a guinea pig to 5 stars": "将一只豚鼠升至 5 星",
  "Shiny Hunter": "闪光猎人",
  "Find a Shiny": "发现一张闪光卡",
  "Rainbow Chaser": "彩虹追逐者",
  "Find a Rainbow card": "发现一张彩虹卡",
  "Prismatic": "七彩流光",
  "Find a Shiny Rainbow": "发现一张闪光彩虹卡",
  "Look Collector": "外观收藏家",
  "Find 25 looks": "发现 25 种外观",
  "Connoisseur": "鉴赏家",
  "Find 75 looks": "发现 75 种外观",
  "Perfectionist": "完美主义者",
  "Find all 8 looks of one guinea pig": "集齐一只豚鼠的全部 8 种外观",
  "Gentle Hands": "温柔双手",
  "Pet guinea pigs 50 times": "抚摸豚鼠 50 次",
  "Treat Dispenser": "零食投喂员",
  "Give 50 treats": "喂食 50 次零食",
  "Farm to Bowl": "从菜园到食盆",
  "Give 25 treats from your pantry": "喂食 25 份储藏室零食",
  "Best Friend": "挚友",
  "Become best friends with a guinea pig": "与一只豚鼠成为最好的朋友",
  "Beloved Keeper": "最爱的饲养员",
  "Become best friends with 5 guinea pigs": "与 5 只豚鼠成为最好的朋友",
  "Good Listener": "善于倾听",
  "Discover 5 favourites": "发现 5 项喜好",
  "Mind Reader": "读心达人",
  "Discover 20 favourites": "发现 20 项喜好",
  "Matchmaker": "牵线搭桥",
  "Reunite 3 pairs of old friends": "让 3 对老朋友重逢",
  "Heart of the Hutch": "小窝之心",
  "Full House": "热闹大家庭",
  "Have 8 guinea pigs living at home": "让 8 只豚鼠住在家里",
  "Observer": "观察家",
  "Spot 7 behaviours for the guide": "观察 7 种行为并收入指南",
  "Cavy Expert": "豚鼠专家",
  "Gardener": "园艺师",
  "Harvest 25 plots": "收获 25 块菜地",
  "Golden Harvest": "金色丰收",
  "Grow something golden": "收获一次金色作物",
  "Manager": "经理",
  "Bring 10 guinea pigs back from jobs": "接回 10 只打工的豚鼠",
  "Boss": "老板",
  "Bring 50 guinea pigs back from jobs": "接回 50 只打工的豚鼠",
  "Pen Pal": "笔友",
  "Collect 12 different postcards": "收集 12 种不同的明信片",
  "Globetrotter": "环球旅行家",
  "Cheerleader": "啦啦队员",
  "Coach": "教练",
  "Win 10 races": "赢得 10 场赛跑",
  "Champion": "冠军",
  "Win 50 races": "赢得 50 场赛跑",
  "Regular": "常客",
  "Reach a 7-day login streak": "连续登录 7 天",
  "Devoted": "忠实伙伴",
  "Reach a 30-day login streak": "连续登录 30 天",
  "Go-Getter": "行动派",
  "Claim 30 daily missions": "领取 30 次每日任务奖励",
  "Silver": "白银",
  "Gold": "黄金",
  "Rainbow": "彩虹",
  "Shiny": "闪光",
  "Standard": "普通",
  "SECRET": "隐藏",
  "LIMITED": "限定",
  "Guinea Pig Cards": "豚鼠卡牌",
  "Christmas Cards": "圣诞卡牌",
  "Limited · 2026": "2026 限定",
  "Pull tickets": "抽卡券",
  "Golden tickets": "黄金抽卡券",
  "Login streak": "连续登录",
  "Settings": "设置",
  "Guinea Pig Gacha": "豚鼠抽卡屋",
  "Packs": "卡包",
  "Collection": "收藏",
  "Play": "游乐场",
  "Shop": "商店",
  "Sections": "功能导航",
  "Claim": "领取",
  "Close": "关闭",
  "never": "从未",
  "There is a game saved in this browser and a different one saved to your Claude account. Which one do you want to keep playing?": "此浏览器和你的 Claude 账号里各有一份不同的存档。你想继续哪一份？",
  "This browser": "此浏览器",
  "Your account": "你的账号",
  "The one you do not choose is replaced.": "未选择的存档会被替换。",
  "Two saves found": "发现两份存档",
  "Keep this browser's": "保留浏览器存档",
  "Use my account's": "使用账号存档",
  "Claim today": "领取今日奖励",
  "Rates": "概率说明",
  "Volume": "音量",
  "Motion": "动画",
  "Follow my device": "跟随设备",
  "Full": "完整",
  "Reduced": "减少动画",
  "Sound": "声音",
  "Peel packs for me": "自动拆开卡包",
  "Your progress is saved in this browser and to your Claude account.": "游戏进度已保存在此浏览器和你的 Claude 账号中。",
  "Your progress is saved in this browser only. Clearing its site data clears the game.": "游戏进度仅保存在此浏览器中。清除此网站的数据也会清除存档。",
  "Testing tools": "测试工具",
  "For trying things out. Take this section out before real players see the game.": "用于测试功能，正式上线前请移除此区域。",
  "+10 pull tickets": "增加 10 张抽卡券",
  "+1,000 Carrots": "增加 1,000 胡萝卜",
  "+1 golden ticket": "增加 1 张黄金抽卡券",
  "Jump 1 hour": "快进 1 小时",
  "Jump 8 hours": "快进 8 小时",
  "Jump to tomorrow": "快进至明天",
  "Start over?": "重新开始？",
  ", in this browser and in your Claude account": "，包括此浏览器和你的 Claude 账号中的存档",
  " in this browser": "（此浏览器中的存档）",
  "Keep playing": "继续游玩",
  "Wipe everything": "清除全部",
  "Reset save": "重置存档",
  "Done": "完成",
  "Friendship lines at home, and a story": "解锁家中友谊对话和一段故事",
  "A happy pose, and a story": "解锁开心姿势和一段故事",
  "A best-friends card frame, and the last story": "解锁挚友边框和最后一段故事",
  "Best friends: every friendship reward unlocked.": "已经是最好的朋友：所有友谊奖励均已解锁。",
  "That is enough treats for today.": "今天的零食已经够啦。",
  "Treats for the pantry": "储藏室零食",
  "Guinea pigs with the Green paw trait make crops grow faster while they live at home.": "拥有“绿爪园丁”特质的豚鼠住在家里时，作物会长得更快。",
  "Plant something": "种点什么",
  "A bumper crop! ": "大丰收！",
  "Your crops are growing. Come back when they are ready.": "作物正在生长，成熟后记得回来看看。",
  "Plant carrots for Carrots, or treats for the pantry.": "种胡萝卜赚取货币，或种零食存入储藏室。",
  "Empty": "空地",
  "Another plot": "新增菜地",
  "A new plot is ready to plant.": "新菜地准备好啦，可以播种了。",
  "About": "介绍",
  "Looks": "外观",
  "A secret guinea pig arrives with full stars.": "隐藏豚鼠一到来就是满星。",
  "Traits": "特质",
  "ready to collect in Play": "已可在游乐场领取",
  "Jobs": "打工",
  "Visit": "探望",
  "Move out": "搬出",
  "Move into your home": "搬进家里",
  "Favourites": "喜好",
  "Favourite treat": "最爱零食",
  "Try different treats to find out.": "试试不同的零食，发现它的最爱。",
  "Favourite spot": "最爱角落",
  "Pet it at home with different furniture in the room.": "在房间里放不同家具，再抚摸它试试。",
  "Story": "故事",
  "Old friends": "老朋友",
  "Living together now. They chat, and the home is cosier.": "正在一起生活。它们会聊天，也让家里更加温馨。",
  "Old friends, reunited. Move both in to hear them chat.": "老朋友已经重逢。让它们一起搬进家，就能听见聊天。",
  " (or the album)": "（或图鉴中）",
  "Plain": "非闪光",
  ", shown": "，正在展示",
  "Tap a look to show the card in it.": "点击一种外观，即可用它展示卡牌。",
  " and the Prism frame": "和棱彩边框",
  "A secret guinea pig keeps the look it came in.": "隐藏豚鼠会保留它到来时的外观。",
  "Frame": "边框",
  "Drag a finger across the top of the pack to peel it open": "用手指划过卡包顶部，撕开包装",
  "Move across the top of the pack to peel it open": "划过卡包顶部，撕开包装",
  "Choose a pack": "选择卡包",
  "No golden tickets left.": "没有黄金抽卡券了。",
  "Select a card to see it up close": "选择一张卡牌，近距离欣赏",
  "Rates and guarantees": "概率与保底",
  "Free": "免费",
  "Cards": "卡牌",
  "Album": "图鉴",
  "Achievements": "成就",
  "Guide": "指南",
  "Your title": "你的称号",
  "Guinea pigs found": "已发现的豚鼠",
  ", secret": "，隐藏",
  ", limited": "，限定",
  "Secret": "隐藏",
  " Its pack is no longer available.": " 对应卡包已下架。",
  "a secret guinea pig": "一只隐藏豚鼠",
  " and ": "与",
  "A secret guinea pig!": "隐藏豚鼠！",
  "Later": "稍后",
  "Find guinea pigs to fill each album page. Every page ends with a secret guinea pig you can only meet here.": "发现豚鼠，填满每一页图鉴。每页最后，都有一只只能在这里结识的隐藏豚鼠。",
  "Meet": "结识",
  "Old friends meet when both live in your home. They chat, and the home is cosier.": "让两只老朋友一起住进家，它们就会重逢、聊天，让家里更加温馨。",
  "No looks rewards waiting. Each card shows its looks on its Looks tab.": "暂时没有可领取的外观奖励。每张卡牌的“外观”页都能查看收集进度。",
  "None yet": "暂无",
  "Choose your title": "选择称号",
  "No title": "不佩戴称号",
  "Each achievement you claim gives you a title to wear.": "领取每一项成就，都能获得一个可佩戴的称号。",
  "Real guinea pig behaviour and care. Each entry appears the first time you see it happen.": "关于豚鼠真实的行为与照护知识。首次观察到相关行为，就会解锁对应条目。",
  "Treats": "零食",
  "Room": "房间",
  "*popcorns!*": "*开心蹦跳！*",
  "*zoomies!*": "*快乐疯跑！*",
  "*rumble rumble*": "*咕噜咕噜*",
  "*rumblestruts*": "*摇摆踱步*",
  "*hides in the hidey*": "*躲进小屋*",
  "*munches hay*": "*嚼嚼干草*",
  "Okay, okay. That is plenty.": "好啦好啦，已经够多啦。",
  "Treats make friends. Each guinea pig can have three a day, and every one has a favourite.": "零食让友谊升温。每只豚鼠每天可吃三份，而且都有自己的最爱。",
  "Move a guinea pig in first.": "先让一只豚鼠搬进来吧。",
  "Card": "卡牌",
  "Drag anything to move it. Tap furniture to flip it or put it away, a guinea pig to dress it up.": "拖动来调整位置。点击家具可翻转或收起，点击豚鼠可换装。",
  "Nothing in storage.": "储物间空空的。",
  "Shop for furniture": "去买家具",
  " (room is full)": "（房间已满）",
  "Wall": "墙面",
  "Floor": "地板",
  "More homes": "更多家园",
  "Walls and floors": "墙面与地板",
  "Walls and floors can be changed in the Cosy room.": "温馨小屋可以更换墙面和地板。",
  "You have not found any guinea pigs yet. Open a pack first.": "你还没发现豚鼠。先开一个卡包吧。",
  "Move in": "搬入",
  "Who lives here": "家里的居民",
  "Head": "头部",
  "Face": "脸部",
  "Neck": "颈部",
  "Nothing": "不佩戴",
  "More outfits are in the Shop.": "更多装扮尽在商店。",
  "You own every outfit.": "你已拥有所有装扮。",
  "Nobody lives here yet.": "还没有居民。",
  "Nobody lives here yet. Find a guinea pig in a pack first.": "还没有居民。先从卡包里发现一只豚鼠吧。",
  "Move guinea pigs in": "让豚鼠搬进来",
  "Open a pack": "开启卡包",
  "Outfits": "装扮",
  "Dress any guinea pig that lives in your home. One for the head, one for the face, one for the neck.": "给家中的豚鼠换装：头部、脸部、颈部各可佩戴一件。",
  "Furniture": "家具",
  "Homes": "家园",
  "Move your guinea pigs somewhere new. Each home adds its own cosiness, and your furniture comes along.": "带豚鼠搬去新家。每种家园都有额外温馨度，家具也会一起搬过去。",
  "Walls": "墙面",
  "New walls and floors for the Cosy room.": "为温馨小屋换上新墙面和地板。",
  "What every card in your collection is printed on.": "选择收藏中所有卡牌的材质。",
  "Stands on the floor": "落地摆件",
  "Lies on the floor": "铺在地上",
  "Hangs on the wall": "挂在墙上",
  "Shop sections": "商店分类",
  "Owned": "已拥有",
  "No longer on sale": "已下架",
  "Move here": "搬到这里",
  "Use": "使用",
  "Card stock": "卡牌材质",
  "The bakery": "面包店",
  "The library": "图书馆",
  "Weekly chest opened": "本周宝箱已开启",
  "Weekly chest": "每周宝箱",
  "Open": "开启",
  " (maybe a ticket)": "（可能获得抽卡券）",
  "Back home and ready to collect": "已回家，可以领取",
  "Collect": "领取",
  "Let them work": "继续工作",
  "Call back": "提前召回",
  "Rarer guinea pigs and more stars earn more. Each sends a postcard home, and sometimes brings a gift.": "更稀有、星级更高的豚鼠赚得更多。每次工作都会寄来明信片，有时还会带回礼物。",
  "Postcards": "明信片",
  "Lovely": "真棒",
  "Not yet received": "尚未收到",
  "Every guinea pig you have is living at home or already at work. Move one out from Home (Guinea pigs) to send it here.": "你拥有的豚鼠都在家里或正在打工。先在“家园 → 豚鼠”中让一只搬出，就能派它来工作。",
  "Find a guinea pig in a pack first.": "先从卡包里发现一只豚鼠吧。",
  "Hard workers earn more, Explorers are back sooner, and Lucky guinea pigs bring home gifts more often.": "勤劳能手赚得更多，探险家回来更早，幸运星更容易带回礼物。",
  "Send to work": "派去打工",
  "No prize races left today, but you can still race for fun.": "今天没有奖励赛了，但仍可继续赛跑。",
  "Tap Cheer as fast as you can to make your guinea pig run faster.": "尽可能快地点“加油”，让你的豚鼠跑得更快。",
  "Find a guinea pig in a pack to race.": "先从卡包里发现一只豚鼠，再来赛跑。",
  "Race": "赛跑",
  "Who will race?": "谁来参赛？",
  "1st": "第 1 名",
  "2nd": "第 2 名",
  "3rd": "第 3 名",
  "4th": "第 4 名",
  "No prize races left today.": "今天没有奖励赛了。",
  "Race again": "再跑一场",
  "Go!": "出发！",
  "Loading your save…": "正在载入存档……",
  "Was that the fridge? That was the fridge.": "是冰箱吧？肯定是冰箱。",
  "Snack o'clock is every o'clock.": "每个整点都是零食点。",
  "I'm not begging. I'm networking.": "我不是讨吃的，我在拓展人脉。",
  "Ooh, that's the spot!": "噢，就是那里！",
  "Do pets come with a carrot?": "摸摸还附送胡萝卜吗？",
  "Quality control. Very important work.": "质量检查，很重要的工作。",
  "…five more carrots…": "……再来五根胡萝卜……",
  "You're my favourite snack-giver. And person.": "你是我最爱的投喂员，也是最爱的人。",
  "I saved you a crumb. Then I ate it. Sorry.": "我给你留了一粒碎屑，然后吃掉了。对不起。",
  "It's too bright in here.": "这里太亮了。",
  "I was up at three. Was anyone else?": "我三点就醒了，还有谁？",
  "Don't look at me. I'm on my break.": "别看我，我在休息。",
  "Fine. Fine. You can keep going.": "好吧好吧，你可以继续。",
  "…I didn't say stop.": "……我没说停。",
  "Midnight snack. Technically.": "严格来说，是宵夜。",
  "Wake me when it's dark.": "天黑再叫我。",
  "You're all right. For a day person.": "对白天活动的人来说，你还不错。",
  "I kept the hay warm for you.": "我替你把干草捂暖了。",
  "Is it nap time? It feels like nap time.": "该睡觉了吗？感觉是该睡了。",
  "I'm resting my eyes.": "我只是闭目养神。",
  "Planning… my next… nap.": "正在计划……下一觉。",
  "Mmm. Warm hands.": "嗯，手暖暖的。",
  "I'll allow it. Sleepily.": "准了，迷迷糊糊地准了。",
  "Blueberry… then bed.": "先吃蓝莓……再睡觉。",
  "Zzz… loaf mode…": "呼……面包模式……",
  "You're my favourite pillow.": "你是我最喜欢的枕头。",
  "Nap with me? It's very comfy here.": "陪我睡会儿？这里很舒服。",
  "A crumb went missing. I'm on the case.": "有粒碎屑失踪了，我来破案。",
  "Who touched the cucumber?": "谁碰过黄瓜？",
  "Nobody leaves until I find that crumb.": "没找到碎屑之前，谁都不许走。",
  "Aha, a clue! …No, just a pet.": "啊哈，线索！……不，只是摸摸。",
  "Thank you, citizen.": "谢谢你，市民。",
  "Evidence. Destroying it.": "证据，正在销毁。",
  "…the butler… ate it…": "……是管家……吃的……",
  "You're my trusted partner now.": "你现在是我信赖的搭档了。",
  "Case closed. It was me. I ate it.": "结案，是我吃的。",
  "This floor? A six. Maybe a five.": "这地板？六分，或许五分。",
  "Needs more dandelions, honestly.": "说真的，还缺点蒲公英。",
  "I've seen better grass. Not much better.": "我见过更好的草，但也没好多少。",
  "Ten out of ten pets.": "这摸摸，十分。",
  "Okay, that one's a seven.": "好吧，这次能给七分。",
  "Tasting notes: green. Very green.": "品鉴笔记：绿色，非常绿色。",
  "…a perfect lawn… ten…": "……完美草坪……十分……",
  "You? You're a solid ten.": "你？稳稳的十分。",
  "This home's an eight now. High praise.": "这家现在八分了，很高的评价。",
  "Did I ever tell you how I got this crest?": "我说过这头冠是怎么来的吗？",
  "Peas are the superior snack.": "豌豆才是最棒的零食。",
  "One day I'll find the Great Pea.": "总有一天我会找到伟大豌豆。",
  "Mind the crest, please.": "请注意我的头冠。",
  "Careful! Battle scar.": "小心！那是战斗的痕迹。",
  "Pea, pea, pea, pea!": "豌豆豌豆豌豆！",
  "…the Great Pea… is mine…": "……伟大豌豆……是我的……",
  "I'd share my last pea with you. Probably.": "最后一颗豌豆也能分你，大概吧。",
  "You're crest-worthy. Honestly.": "说真的，你配得上头冠。",
  "Brb, going into the hay.": "马上回来，先钻个干草堆。",
  "I've dug a new tunnel. Want a tour?": "我挖了新隧道，参观吗？",
  "All is well in the hay.": "干草堆里，一切安好。",
  "Oh! You found me!": "噢，你找到我啦！",
  "Hay there. Get it?": "草上好，听懂了吗？",
  "Tunnel snack.": "隧道里的小零食。",
  "…deeper… the hay goes deeper…": "……更深……干草还要更深……",
  "I named a tunnel after you.": "我用你的名字给隧道命名了。",
  "You can come in the hay too. If you fit.": "你也能钻进来，只要装得下。",
  "I'm not round. I'm cosy-shaped.": "我不是圆，我是温馨的形状。",
  "I've become one with the blanket.": "我已经与毯子融为一体。",
  "Moving is optional.": "移动是可选项。",
  "Squish accepted.": "接受揉揉。",
  "More squish, please.": "请再揉揉。",
  "Lettuce is a blanket you can eat.": "生菜，就是能吃的毯子。",
  "Zzz… dumpling-shaped…": "呼……团子形状……",
  "You're my favourite blanket-adjacent thing.": "除了毯子，你是我最爱的东西。",
  "I rolled over just to see you.": "我特意翻了个身来看你。",
  "Is it golden hour yet?": "到金色黄昏了吗？",
  "I feel a popcorn coming on!": "感觉要开心蹦跳起来了！",
  "The sun's so warm today.": "今天太阳真暖。",
  "Wheee! Thank you!": "耶！谢谢你！",
  "That made me want to popcorn!": "开心得想蹦跳！",
  "Orange slice! Like a tiny sunset!": "橙子片！像小小的落日！",
  "…chasing… the sunset…": "……追逐……落日……",
  "Watch the sunset with me later?": "待会儿陪我看日落吗？",
  "You make every hour golden.": "你让每个时刻都闪闪发光。",
  "Fascinating. Simply fascinating.": "有趣，实在有趣。",
  "Hypothesis: you have a snack.": "假设：你带了零食。",
  "My fifth paper is nearly done.": "我的第五篇论文快写完了。",
  "Data recorded: pets are good.": "数据已记录：摸摸很有益。",
  "For science. Do continue.": "为了科学，请继续。",
  "Peer-reviewing this lettuce.": "正在给这片生菜做同行评审。",
  "…in conclusion… wheek…": "……综上所述……吱……",
  "I've cited you in my next paper.": "下一篇论文里，我引用了你。",
  "You're my favourite research partner.": "你是我最爱的研究伙伴。",
  "Un croissant, s'il vous plaît.": "请来一个牛角包。",
  "The usual. And a napkin. To eat.": "老样子，再加张餐巾纸。吃的。",
  "This place needs a café.": "这地方需要一家咖啡馆。",
  "Merci, merci.": "谢谢，谢谢。",
  "Very chic of you.": "你真有品位。",
  "Oh là là. Delicious.": "噢啦啦，真美味。",
  "…extra butter…": "……多加黄油……",
  "You're my favourite regular.": "你是我最喜欢的常客。",
  "I saved you a napkin. Don't ask.": "给你留了张餐巾纸，别问。",
  "Do you like the bow? Of course you do.": "喜欢蝴蝶结吗？那当然。",
  "Fashionably late. As always.": "时髦地迟到，一如既往。",
  "Everyone, I have arrived.": "各位，我来了。",
  "Careful with the bow, darling.": "亲爱的，当心蝴蝶结。",
  "Yes, yes, I am adorable.": "对对对，我就是这么可爱。",
  "Cherries match my outfit.": "樱桃和我的衣服很配。",
  "…beauty sleep… essential…": "……美容觉……必不可少……",
  "You're almost as stylish as me.": "你的品位快赶上我了。",
  "I'd let you borrow the bow. Maybe.": "蝴蝶结可以借你，也许吧。",
  "Land ho! …It's all land.": "发现陆地！……到处都是。",
  "The sea is out there somewhere.": "大海一定在某个地方。",
  "Steady as she goes!": "稳住航向！",
  "Aye aye!": "遵命！",
  "Carry on, sailor.": "继续前进，水手。",
  "Watermelon. Practically the ocean.": "西瓜，基本就等于海洋。",
  "…the waves… the waves…": "……海浪……海浪……",
  "You're my first mate now.": "现在，你是我的大副了。",
  "One day we'll find the sea together.": "总有一天，我们会一起找到大海。",
  "This scarf? Mine now.": "这围巾？现在归我了。",
  "Strike a pose. Hold it.": "摆好姿势，别动。",
  "It's chilly. Hence the scarf.": "有点冷，所以得戴围巾。",
  "Ooh, warm hands. Thank you.": "噢，手好暖，谢谢。",
  "Mind the scarf!": "当心围巾！",
  "A snack between photo shoots.": "拍摄间隙的小零食。",
  "…wrapped… in scarf…": "……裹在……围巾里……",
  "I'd lend you the scarf. For a minute.": "围巾能借你，就一分钟。",
  "You're my favourite photographer.": "你是我最爱的摄影师。",
  "Three hours of brushing. Ready when you are.": "梳毛三小时，随时可以开始。",
  "The hair does not style itself.": "头发不会自己做好造型。",
  "One must always look magnificent.": "时刻都得光彩照人。",
  "Mind the hair. Gently.": "当心头发，轻一点。",
  "Yes. That will do.": "嗯，这样就行。",
  "Grapes. One at a time, please.": "葡萄请一颗一颗地喂。",
  "…hair… magnificent…": "……秀发……华丽……",
  "You may brush my hair any time.": "你随时都可以帮我梳毛。",
  "You are my most loyal subject.": "你是我最忠诚的臣民。",
  "Pellets? How common.": "颗粒粮？真俗气。",
  "One does not hurry.": "绅士从不匆忙。",
  "I take my tea at four.": "我的下午茶在四点。",
  "Hm. Acceptable.": "哼，尚可。",
  "You may continue. Briefly.": "你可以继续，一小会儿。",
  "This hay is… adequate.": "这干草……还算过得去。",
  "…harrumph… zzz…": "……哼哼……呼……",
  "You, my dear fellow, are tolerable.": "亲爱的朋友，你还算能处。",
  "I'd share my tea with you. A sip.": "茶可以分你，一小口。",
  "Today's special: salad!": "今日特餐：沙拉！",
  "Yes, chef! …That's me.": "是，主厨！……主厨就是我。",
  "A pinch of parsley fixes everything.": "一撮欧芹，解决所有问题。",
  "Merci! Back to the kitchen.": "多谢！该回厨房了。",
  "Compliments to the petter!": "向这位摸摸大师致意！",
  "Taste test. It needs more parsley.": "试吃结果：还得加欧芹。",
  "…soufflé… rising…": "……舒芙蕾……蓬起来……",
  "I named a salad after you.": "我用你的名字命名了一份沙拉。",
  "You're my sous-chef now.": "你现在是我的副厨了。",
  "The clouds are comfier than they look.": "云朵比看上去还舒服。",
  "Shh. The stars are sleeping.": "嘘，星星在睡觉。",
  "Is it bedtime? It's always bedtime.": "该睡了吗？一直都该睡。",
  "Mmm… dreamy.": "嗯……像梦一样。",
  "So soft… so sleepy…": "好软……好困……",
  "A midnight star snack.": "午夜星星小零食。",
  "Zzz… floating on a cloud…": "呼……漂在云上……",
  "I'll keep the good dreams for you.": "好梦都给你留着。",
  "Nap on a cloud with me sometime.": "改天陪我在云上睡一觉吧。",
  "Houston, I see a snack.": "休斯敦，我发现零食了。",
  "Gravity is so heavy down here.": "这里的重力好重。",
  "Next stop: the moon.": "下一站，月球。",
  "Contact confirmed!": "接触确认！",
  "Small pet. Giant joy.": "摸摸一小下，快乐一大步。",
  "Space food. Freeze-dried. Delicious.": "太空食品，冻干的，真好吃。",
  "…three… two… one… zzz…": "……三……二……一……呼……",
  "You're coming on the next mission.": "下次任务，你也一起来。",
  "Mission control, I found my best friend.": "控制中心，我找到了最好的朋友。",
  "We are pleased with the hay.": "朕对这些干草很满意。",
  "Bow, if you like. We won't insist.": "想行礼就行，朕不强求。",
  "The realm is well. Carry on.": "王国安好，继续吧。",
  "We permit this.": "朕准了。",
  "A royal approval. Well done.": "来自皇家的认可，干得好。",
  "The royal carrot. Golden, of course.": "皇家胡萝卜，当然得是金色的。",
  "…the crown is… heavy…": "……王冠……好沉……",
  "We hereby knight you, friend.": "朋友，朕在此封你为骑士。",
  "Our most trusted advisor. You.": "朕最信任的顾问，就是你。",
  "Where is my cushion?": "我的软垫呢？",
  "The cushion was informed, darling.": "亲爱的，软垫已经被通知了。",
  "One must always have a cushion.": "软垫，必须时刻都有。",
  "Yes. You may.": "可以，准你摸。",
  "Lovely. Again.": "不错，再来。",
  "Strawberry. As is proper.": "草莓，这才合规矩。",
  "…the softest cushion… mine…": "……最软的垫子……我的……",
  "You may sit on the second-best cushion.": "你可以坐第二好的软垫。",
  "You, my dear, are cushion-worthy.": "亲爱的，你配得上软垫。",
  "Jingle jingle!": "叮叮当当！",
  "Is it dinner? I'll ring the bell!": "开饭了吗？我来摇铃！",
  "Hear that? It's me. I'm the bell.": "听见了吗？是我，我就是铃铛。",
  "Jingle! Thank you!": "叮当！谢谢你！",
  "That deserves a jingle!": "值得摇个铃！",
  "Snack bell! Ding ding!": "零食铃！叮叮！",
  "…jingle… jingle… zzz…": "……叮当……叮当……呼……",
  "I'll ring the bell just for you.": "我只为你摇铃。",
  "Best friends jingle together.": "好朋友，一起叮叮当。",
  "One, two, three marshmallows… wait.": "一颗两颗三颗棉花糖……等等。",
  "Is there cocoa? There should be cocoa.": "有可可吗？应该有可可。",
  "Cosy by the fire. Perfect.": "壁炉旁暖暖的，完美。",
  "Warm and fuzzy. Like cocoa.": "暖暖软软，像可可一样。",
  "Mmm, marshmallow-soft.": "嗯，像棉花糖那么软。",
  "Counting… and eating… and counting…": "数一数……吃一吃……再数数……",
  "…extra marshmallows…": "……多加棉花糖……",
  "I saved you a marshmallow. Mostly.": "我给你留了颗棉花糖，大半颗。",
  "You're sweeter than cocoa.": "你比可可还甜。",
  "Did you know snow is cold? Did you?!": "你知道雪是冷的吗？知道吗？！",
  "I saw snow once. Want to hear about it?": "我见过一次雪，想听吗？",
  "Is it snowing? Check again!": "下雪了吗？再检查一下！",
  "As soft as snow!": "像雪一样软！",
  "Brrr! No, that was nice.": "哆嗦！不，其实很舒服。",
  "Snack! Not snow. Snack.": "零食！不是雪，是零食。",
  "…snowflakes… everywhere…": "……雪花……到处都是……",
  "Let's watch the snow together!": "一起看雪吧！",
  "You're my favourite snowflake.": "你是我最喜欢的那片雪花。",
  "That bauble is crooked. Fixing it.": "那个彩球歪了，我来扶正。",
  "More tinsel. Always more tinsel.": "还要彩带，永远不嫌多。",
  "Is the star straight? Check again.": "星星正了吗？再查一遍。",
  "Careful, I'm decorated!": "小心，我身上有装饰！",
  "Elf-approved!": "精灵认证通过！",
  "Quick snack, then back to decorating.": "吃口零食，再继续装饰。",
  "…every bauble… level…": "……每个彩球……摆正……",
  "I hung a bauble just for you.": "我专门为你挂了一个彩球。",
  "You're the star on top of my tree.": "你是我树顶的那颗星。",
  "I'm drawing up a new gingerbread plan.": "我在画新的姜饼屋图纸。",
  "This time the door stays. Probably.": "这次门会留着，大概吧。",
  "Icing is just cement you can eat.": "糖霜，就是能吃的水泥。",
  "Sweet!": "好甜！",
  "Careful, I'm crumbly.": "小心，我会掉渣。",
  "Taste-testing the walls.": "正在给墙壁试吃。",
  "…a gingerbread palace…": "……姜饼宫殿……",
  "I'll build you a gingerbread house.": "我会为你盖一栋姜饼屋。",
  "You get the door. I won't eat it.": "门归你，我不吃。",
  "Three, two, one… still on the ground.": "三、二、一……还在地上。",
  "One day I'll fly. Just watch.": "总有一天我会飞，等着瞧。",
  "Sleigh team, assemble!": "雪橇小队，集合！",
  "Pre-flight check: pets complete!": "起飞前检查：摸摸完成！",
  "Ready for take-off!": "准备起飞！",
  "Carrot fuel. For flying.": "胡萝卜燃料，用来飞行。",
  "…flying… over the rooftops…": "……飞过……屋顶……",
  "You can ride in my sleigh.": "你可以坐我的雪橇。",
  "Co-pilot, are you ready?": "副驾驶，准备好了吗？",
  "Welcome, welcome to the ball!": "欢迎，欢迎来舞会！",
  "Oh my! Mistletoe? Who put that there?": "哎呀，槲寄生？谁挂的呀？",
  "A little more holly, I think.": "我想，还该添点冬青。",
  "How delightful!": "多么令人愉快！",
  "Oh, you're too kind.": "噢，你太客气了。",
  "A cookie for the hostess. Lovely.": "给女主人的小饼干，真好。",
  "…the last waltz…": "……最后一支华尔兹……",
  "Save me a dance at the ball.": "舞会上记得留一支舞给我。",
  "You're my guest of honour, darling.": "亲爱的，你是我的贵宾。",
  "Every snowflake is different. I've checked.": "每片雪花都不同，我检查过了。",
  "Winter's on its way. I'm bringing it.": "冬天快到了，是我带来的。",
  "The frost is perfect today.": "今天的霜，完美无瑕。",
  "Your paws are warm. How strange.": "你的爪子暖暖的，真奇怪。",
  "Hm. Pleasant.": "嗯，挺舒服。",
  "An ice-cold snack. Perfect.": "冰凉的小零食，完美。",
  "…a blizzard… of dreams…": "……一场梦的……暴风雪……",
  "You may keep a snowflake. Just one.": "准你留一片雪花，就一片。",
  "Even my frost melts for you.": "连我的寒霜，都为你融化。",
  "Ho ho ho! Who wants hay?": "嚯嚯嚯！谁想要干草？",
  "Have you been good this year?": "今年有乖乖的吗？",
  "Is your stocking out? Just asking.": "袜子挂好了吗？随口问问。",
  "Ho ho! Lovely.": "嚯嚯，真好。",
  "You're on the nice list!": "你在乖孩子名单上！",
  "Cookies? For me? Ho ho!": "饼干？给我的？嚯嚯！",
  "…ho… ho… zzz…": "……嚯……嚯……呼……",
  "You're at the top of my nice list.": "你排在我乖孩子名单的第一位。",
  "The best present is a friend like you.": "最棒的礼物，是你这样的朋友。",
  "Shh. I am being mysterious.": "嘘，我正在保持神秘。",
  "Every hutch has a story. I know them all.": "每个小窝都有故事，我全知道。",
  "Legends need snacks too, you know.": "传说也得吃零食，知道吧。",
  "Ah. So this is what being found feels like.": "啊，原来被找到是这种感觉。",
  "Gently. I am very old and very shiny.": "轻一点，我很老，也很闪。",
  "A golden carrot would be nice. Just saying.": "来根金胡萝卜就不错，随口说说。",
  "…legends… also… nap…": "……传说……也要……睡觉……",
  "You met everyone. Then you met me.": "你先遇见了大家，然后遇见了我。",
  "I'm glad it was you who found me.": "很高兴找到我的人是你。",
  "Has anyone seen my list?": "谁看见我的名单了？",
  "Sixty-two bows to tie before lunch.": "午饭前还有六十二个蝴蝶结要系。",
  "Who left hay on the workbench? I know who.": "谁把干草丢工作台上了？我知道是谁。",
  "Oh, how lovely. Back to work in a minute.": "噢，真好。再过一分钟就回去工作。",
  "Mm. Just one more minute.": "嗯，再一分钟。",
  "A cookie for the workshop manager. Thank you.": "给工坊主管的小饼干，谢谢。",
  "…ribbon… tape… more ribbon…": "……丝带……胶带……更多丝带……",
  "You're on my list, dear. The good one.": "亲爱的，你在我的名单上。好名单。",
  "Put the kettle on. You and I deserve a break.": "烧壶水吧，我们值得休息一下。",
  "How do I look?": "我看起来怎么样？",
  "Very fashionable, right?": "很时髦，对吧？",
  "Ooh, new outfit!": "噢，新衣服！",
  "Yum! Thank you!": "好吃！谢谢你！",
  "Mmm, thank you!": "嗯嗯，谢谢！",
  "More, please?": "还想要，可以吗？",
  "My favourite!!": "我的最爱！！",
  "How did you know?!": "你怎么知道的？！",
  "THE BEST ONE!": "这个最棒！",
  "Wheek! Wheek!": "吱吱！吱吱！",
  "WHEEEK!": "吱——！",
  "Wheek wheek wheek!": "吱吱吱！",
  "*purrs*": "*咕噜*",
  "*purr purr*": "*咕噜咕噜*",
  "*chatters teeth*": "*磨牙*",
  "*chatter chatter*": "*咔嗒咔嗒*",
  "I love it here.": "我喜欢这里。",
  "My spot!": "我的专属角落！",
  "Best place in the room.": "房间里最棒的地方。",
  "Home": "家园",
  "Guinea pigs": "豚鼠",
  "Races": "赛跑",
  "NEW": "新发现",
  "new look": "新外观",
  "You missed a day, so the streak starts again. Today is <b>day 1</b>.": "有一天没有登录，连续记录重新开始。今天是<b>第 1 天</b>。",
  "Language": "语言",
  "SSR or better": "SSR 或以上",
  "Welcome": "欢迎",
  "No looks yet": "暂无外观",
  "Every guinea pig in Series One": "第一辑的所有豚鼠",
  " cards": " 张卡牌",
  " card": " 张卡牌",
  " <em class=\"lim secret\">SECRET</em>": " <em class=\"lim secret\">隐藏</em>",
  " <em class=\"lim\">LIMITED</em>": " <em class=\"lim\">限定</em>",
  "<small>Every guinea pig in Series One</small>": "<small>第一辑的所有豚鼠</small>",
  "<b class=\"t-new\">NEW</b>": "<b class=\"t-new\">新发现</b>",
  "<b class=\"t-look\">new look</b>": "<b class=\"t-look\">新外观</b>",
  "<em class=\"lim\">LIMITED</em>": "<em class=\"lim\">限定</em>",
  "<b>Secret</b><small>from the album</small>": "<b>隐藏</b><small>from the album</small>",
  " · <b class=\"speedy\">Speedy</b>": " · <b class=\"speedy\">飞毛腿</b>"
};
  const messages = {
  "m4": [
    "Reunite all {0} pairs of old friends",
    "让全部 {0} 对老朋友重逢"
  ],
  "m5": [
    "Complete the guide ({0} entries)",
    "完成指南（共 {0} 条）"
  ],
  "m6": [
    "Collect all {0} postcards",
    "收集全部 {0} 张明信片"
  ],
  "m13": [
    "Card pack, {0} card{1}. Move across the top to peel it open, or press Enter.",
    "卡包，内含 {0} 张卡牌。划过顶部撕开包装，或按回车键。"
  ],
  "m16": [
    "Day {0}",
    "第 {0} 天"
  ],
  "m18": [
    "{0} guinea {1}, {2} {3}, {4} Carrots, last played {5}",
    "{0} 只豚鼠，{2} 次抽卡，{4} 胡萝卜，上次游玩：{5}"
  ],
  "m19": [
    "Today is <b>day {0}</b> of your streak. Come back every day to keep it going.",
    "今天是连续登录的<b>第 {0} 天</b>。每天回来，保持连续记录吧。"
  ],
  "m20": [
    "You are on <b>day {0}</b>. Tomorrow's reward is waiting.",
    "你已连续登录 <b>{0} 天</b>。明天的奖励正等着你。"
  ],
  "m22": [
    "<small>Day {0}</small><span class=\"what\">{1}</span>{2}",
    "<small>第 {0} 天</small><span class=\"what\">{1}</span>{2}"
  ],
  "m23": [
    "{0} A golden ticket is one pull that is always SSR or better. Best streak: {1} {2}.",
    "{0} 每张黄金抽卡券可抽一次，必得 SSR 或以上卡牌。最长连续登录：{1} 天。"
  ],
  "m24": [
    "Day {0} claimed: {1}",
    "第 {0} 天奖励已领取：{1}"
  ],
  "m25": [
    "\n      <p><b>{0}</b>: {1} guinea pigs ({2}).{3} Each pack keeps its own count toward the guarantees.</p>\n      <table class=\"rates\"><caption>Chance on every pull</caption>\n        {4}\n      </table>\n      <h3>Guarantees</h3>\n      <ul class=\"plain\">\n        <li><b>SSR or better</b> at least once every {5} pulls. Yours comes within <b>{6}</b>.</li>\n        <li><b>SSSR or better</b> at least once every {7} pulls. Yours comes within <b>{8}</b>.</li>\n        <li><b>UR</b> at least once every {9} pulls. Yours comes within <b>{10}</b>.</li>\n        <li><b>Shiny</b> at least once every {11} pulls. Yours comes within <b>{12}</b>.</li>\n      </ul>\n      <h3>Finish and Shiny</h3>\n      <p>Rolled on every card, separately from its rarity.</p>\n      <table class=\"rates\"><tr><th>Standard</th><td>{13}</td></tr><tr><th>Silver</th><td>{14}</td></tr><tr><th>Gold</th><td>{15}</td></tr><tr><th>Rainbow</th><td>{16}</td></tr><tr><th>Shiny</th><td>{17}</td></tr></table>\n      <h3>Duplicates</h3>\n      <p>A guinea pig you already have gains a star, up to {18}. More stars means more Carrots when you pet it at home. Past {19} stars a duplicate turns into Carrots.</p>",
    "<p><b>{0}</b>：共 {1} 只豚鼠（{2}）。{3} 各卡包的保底进度独立计算。</p><table class=\"rates\"><caption>每次抽取概率</caption>{4}</table><h3>保底机制</h3><ul class=\"plain\"><li>每 {5} 抽至少获得一张 <b>SSR 或以上</b>卡牌。你的保底还需 <b>{6}</b> 抽。</li><li>每 {7} 抽至少获得一张 <b>SSSR 或以上</b>卡牌。你的保底还需 <b>{8}</b> 抽。</li><li>每 {9} 抽至少获得一张 <b>UR</b> 卡牌。你的保底还需 <b>{10}</b> 抽。</li><li>每 {11} 抽至少获得一张<b>闪光</b>卡。你的保底还需 <b>{12}</b> 抽。</li></ul><h3>工艺与闪光</h3><p>每张卡牌独立判定工艺与闪光，与稀有度无关。</p><table class=\"rates\"><tr><th>普通</th><td>{13}</td></tr><tr><th>白银</th><td>{14}</td></tr><tr><th>黄金</th><td>{15}</td></tr><tr><th>彩虹</th><td>{16}</td></tr><tr><th>闪光</th><td>{17}</td></tr></table><h3>重复卡牌</h3><p>抽到已有豚鼠，会提升一颗星，最高 {18} 星。星级越高，在家抚摸时获得的胡萝卜越多。达到 {19} 星后，重复卡牌会转化为胡萝卜。</p>"
  ],
  "m26": [
    " <b class=\"lim\">LIMITED</b> Open it until the end of {0}. Its guinea pigs never come from any other pack.",
    " <b class=\"lim\">限定</b> 开放至 {0} 当天结束。其他卡包无法获得这些豚鼠。"
  ],
  "m27": [
    "<p>This wipes your collection, Carrots, home and streak{0}.</p>",
    "<p>这会清除你的收藏、胡萝卜、家园及连续登录记录{0}。</p>"
  ],
  "m28": [
    "{0} Carrots buy outfits and furniture in the Shop. Earn them from new guinea pigs, the login streak and petting at home.",
    "{0} 胡萝卜可在商店购买装扮和家具。发现新豚鼠、连续登录及在家抚摸都能获得胡萝卜。"
  ],
  "m29": [
    "{0} Each ticket is one extra pull, used after today's free pulls.",
    "{0} 每张抽卡券可额外抽取一次，会在用完今日免费次数后消耗。"
  ],
  "m30": [
    "{0} A golden ticket is one pull that is always SSR or better.",
    "{0} 每张黄金抽卡券可抽取一次，必得 SSR 或以上卡牌。"
  ],
  "m31": [
    "{0} Found a favourite! <b>{1}</b> loves <b>{2}</b>.",
    "{0} 发现最爱！<b>{1}</b>最喜欢<b>{2}</b>。"
  ],
  "m32": [
    "{0} Found a favourite! <b>{1}</b> loves the <b>{2}</b>.",
    "{0} 发现最爱！<b>{1}</b>最喜欢<b>{2}</b>。"
  ],
  "m33": [
    "{0} Album reward ready: <b>{1}</b>, {2} found. Claim it in Collection.",
    "{0} 图鉴奖励可领取：<b>{1}</b>，已发现 {2} 只。前往收藏领取。"
  ],
  "m34": [
    "{0} <b>{1}</b> has {2} looks. A reward is waiting in Collection.",
    "{0} <b>{1}</b>已收集 {2} 种外观。前往收藏领取奖励。"
  ],
  "m35": [
    "{0} Old friends! <b>{1}</b> and <b>{2}</b> are together again. +{3} cosiness",
    "{0} 老朋友重逢！<b>{1}</b>和<b>{2}</b>终于又在一起了。温馨度 +{3}"
  ],
  "m36": [
    "{0} New in your guide: <b>{1}</b>. Read it in Collection.",
    "{0} 指南解锁：<b>{1}</b>。前往收藏阅读。"
  ],
  "m37": [
    "{0} Achievement: <b>{1}</b>. Claim the title “{2}” in Collection.",
    "{0} 达成成就：<b>{1}</b>。前往收藏领取“{2}”称号。"
  ],
  "m38": [
    "{0} {1} and you are now <b>{2}</b>! {3} +{4}",
    "{0} {1}和你成为了<b>{2}</b>！{3} +{4}"
  ],
  "m39": [
    "{0} and {1} more",
    "{0}等 {1} 只"
  ],
  "m40": [
    "{0} and {1}",
    "{0}和{1}"
  ],
  "m41": [
    "{0} {1} album rewards are ready. Claim them in Collection.",
    "{0} 有 {1} 项图鉴奖励可领取。前往收藏查看。"
  ],
  "m42": [
    "{0} {1} achievements done: {2}. Claim them in Collection.",
    "{0} 达成 {1} 项成就：{2}。前往收藏领取。"
  ],
  "m43": [
    "{0} Looks rewards are ready for {1}. Claim them in Collection.",
    "{0} {1}的外观奖励可领取。前往收藏查看。"
  ],
  "m44": [
    "…and {0} more. See Collection.",
    "……以及另外 {0} 项。前往收藏查看。"
  ],
  "m45": [
    "{0}% more Carrots from petting, and a story",
    "抚摸时多获得 {0}% 胡萝卜，并解锁一段故事"
  ],
  "m46": [
    "Friendship level {0} of 5, {1}",
    "友谊等级 {0}/5，{1}"
  ],
  "m47": [
    "Level {0}: {1}",
    "等级 {0}：{1}"
  ],
  "m49": [
    "Give {0} from your pantry ({1} left)",
    "从储藏室喂食{0}（剩余 {1} 份）"
  ],
  "m50": [
    "Give {0} for {1} Carrots",
    "花费 {1} 胡萝卜喂食{0}"
  ],
  "m51": [
    "{0} costs {1} Carrots. Grow it in the garden for free.",
    "{0}需要 {1} 胡萝卜。也可以在菜园里免费种植。"
  ],
  "m52": [
    "{0} {1} in pantry",
    "{0} 储藏室剩余 {1}"
  ],
  "m53": [
    "{0} {1} left today",
    "今天还可喂食 {0} 次"
  ],
  "m54": [
    "{0} Carrots",
    "{0} 胡萝卜"
  ],
  "m56": [
    "Seeds are free. Treats you grow go into the pantry and are given before any are bought. Now and then a harvest comes up golden: {0}× as much.",
    "种子免费。种出的零食存入储藏室，喂食时优先消耗库存。偶尔还会金色丰收：收获量增加至 {0} 倍。"
  ],
  "m57": [
    "{0} {1} green {2} at home: crops grow {3}% faster.",
    "{0} 家里有 {1} 只绿爪园丁：作物生长速度提升 {3}%。"
  ],
  "m58": [
    "{0} {1}+{2} for the pantry",
    "{0} {1}+{2}，已存入储藏室"
  ],
  "m59": [
    "{0} A golden carrot! +{1} Carrots",
    "{0} 金色胡萝卜！+{1} 胡萝卜"
  ],
  "m60": [
    "{0} +{1} Carrots",
    "{0} +{1} 胡萝卜"
  ],
  "m61": [
    "{0} {1} ready to harvest.",
    "已有 {0} 块菜地可以收获。"
  ],
  "m62": [
    "Pantry: {0}",
    "储藏室：{0}"
  ],
  "m64": [
    "{0} from {1} plots{2}",
    "{1} 块菜地收获：{0}{2}"
  ],
  "m65": [
    " ({0} golden!)",
    "（其中 {0} 块金色丰收！）"
  ],
  "m66": [
    "Harvest all ({0})",
    "全部收获（{0}）"
  ],
  "m67": [
    "{0} · ready",
    "{0} · 已成熟"
  ],
  "m69": [
    "{0} Plant",
    "{0} 播种"
  ],
  "m70": [
    "Harvest {0} {1}",
    "收获 {0} {1}"
  ],
  "m73": [
    "A new plot costs {0} Carrots.",
    "新菜地需要 {0} 胡萝卜。"
  ],
  "m77": [
    "{0} loved that. It's the favourite!",
    "{0}太喜欢了！这就是它的最爱！"
  ],
  "m78": [
    "{0} enjoyed that.",
    "{0}吃得很开心。"
  ],
  "m79": [
    "{0}<span>{1} of {2} stars</span>",
    "{0}<span>{1}/{2} 星</span>"
  ],
  "m80": [
    "{0} more {1} to full stars. You have drawn {2}.",
    "再抽到 {0} 张即可满星。累计已抽到 {2} 张。"
  ],
  "m81": [
    "Full stars. Each extra copy becomes <b>{0}</b> Carrots. You have drawn {1}.",
    "已满星。之后每张重复卡转化为 <b>{0}</b> 胡萝卜。累计已抽到 {1} 张。"
  ],
  "m83": [
    "Petting at home: <b>{0}</b> {1} a day.",
    "在家抚摸：每天 <b>{0}</b> {1}。"
  ],
  "m84": [
    "{0} At work: {1}, {2}",
    "{0} 正在打工：{1}，{2}"
  ],
  "m85": [
    "back in {0}",
    "{0} 后回来"
  ],
  "m86": [
    "{0} Lives in your home",
    "{0} 已入住家园"
  ],
  "m87": [
    "Your home is full ({0} guinea pigs). Move one out first.",
    "家里满了（最多 {0} 只豚鼠）。请先让一只搬出。"
  ],
  "m88": [
    "{0} moved in.",
    "{0}搬进来了。"
  ],
  "m90": [
    "Counts {0}× for friendship.",
    "获得 {0} 倍友谊值。"
  ],
  "m92": [
    "Petting near it adds {0} friendship.",
    "在附近抚摸，额外增加 {0} 友谊值。"
  ],
  "m93": [
    "{0} Reach {1} to read this.",
    "{0} 达到{1}即可阅读。"
  ],
  "m95": [
    "Move both into your home to reunite them.",
    "让它们一起搬进家，就能重逢。"
  ],
  "m96": [
    "Someone {0} knows from before. Find them in a pack{1}.",
    "这是{0}以前的朋友。去卡包{1}中寻找吧。"
  ],
  "m98": [
    "{0}, found {1}×{2}",
    "{0}，已获得 {1} 次{2}"
  ],
  "m100": [
    "{0}, not found yet",
    "{0}，尚未发现"
  ],
  "m101": [
    "<b>{0}</b> of {1} looks found",
    "已发现 <b>{0}</b>/{1} 种外观"
  ],
  "m103": [
    "<b>{0} looks</b> · {1} {2}{3}",
    "<b>{0} 种外观</b> · {1} {2}{3}"
  ],
  "m104": [
    "{0} Claimed",
    "{0} 已领取"
  ],
  "m107": [
    "Skip {0}",
    "跳过 {0}"
  ],
  "m108": [
    "until {0} {1}",
    "截至 {1}{0}日"
  ],
  "m110": [
    "<small><em>LIMITED</em> {0}</small>",
    "<small><em>限定</em> {0}</small>"
  ],
  "m119": [
    "Not enough Carrots for that. Free pulls come back tomorrow, and petting your guinea pigs at home earns Carrots.",
    "胡萝卜不足。免费次数明天恢复，在家抚摸豚鼠也能赚取胡萝卜。"
  ],
  "m120": [
    "{0} new",
    "新发现 {0} 只"
  ],
  "m121": [
    "{0} {1} gained",
    "提升 {0} 颗星"
  ],
  "m122": [
    "+{0} Carrots",
    "+{0} 胡萝卜"
  ],
  "m123": [
    "You drew {0}.",
    "你抽到了{0}。"
  ],
  "m124": [
    "You drew {0} cards: {1}.",
    "你抽到了 {0} 张卡牌：{1}。"
  ],
  "m126": [
    "{0} free",
    "{0} 次免费"
  ],
  "m127": [
    "<span>SSR or better within <b>{0}</b> {1}</span><span class=\"pips\" aria-hidden=\"true\">{2}</span>",
    "<span>距离 SSR 或以上保底还剩 <b>{0}</b> 抽</span><span class=\"pips\" aria-hidden=\"true\">{2}</span>"
  ],
  "m128": [
    "Free pulls today <b>{0}</b>/{1}",
    "今日免费次数 <b>{0}</b>/{1}"
  ],
  "m129": [
    "<b>Open {0}</b><small>{1}</small>",
    "<b>开启 {0} 张</b><small>{1}</small>"
  ],
  "m130": [
    "<b>Golden pull</b><small>{0} ×{1} · SSR or better</small>",
    "<b>黄金抽卡</b><small>{0} ×{1} · SSR 或以上</small>"
  ],
  "m131": [
    "<span><b>{0}</b> of {1} guinea pigs found</span><span><b>{2}</b> looks</span>",
    "<span>已发现 <b>{0}</b>/{1} 只豚鼠</span><span><b>{2}</b> 种外观</span>"
  ],
  "m132": [
    "{0} ready",
    "{0} 项可领取"
  ],
  "m133": [
    "{0}, {1}{2}, {3} of {4} stars",
    "{0}，{1}{2}，{3}/{4} 星"
  ],
  "m134": [
    "Secret guinea pig, not found yet",
    "隐藏豚鼠，尚未发现"
  ],
  "m135": [
    "A secret guinea pig. It is never in a pack: find all {0} in the {1} album to meet it.",
    "一只隐藏豚鼠。它不会出现在卡包里：集齐{1}图鉴中的 {0} 只伙伴，就能结识它。"
  ],
  "m136": [
    " It is in the {0}.",
    " 可以在{0}中找到。"
  ],
  "m137": [
    "Not found yet, {0}",
    "尚未发现，{0}"
  ],
  "m138": [
    "Not found yet: one of the {0} guinea pigs.{1}",
    "尚未发现：{0}中的一只豚鼠。{1}"
  ],
  "m142": [
    "the {0}",
    "{0}"
  ],
  "m143": [
    "the {0} card frame",
    "{0}卡牌边框"
  ],
  "m145": [
    "The {0} is in storage. Place it from Home.",
    "{0}已放入储物间。前往家园摆放。"
  ],
  "m146": [
    "New card frame: {0}. Choose it on any card's Looks tab.",
    "新边框：{0}。可在任意卡牌的“外观”页选择。"
  ],
  "m147": [
    "<b>{0}</b> has been waiting for someone who met everyone else.",
    "<b>{0}</b>一直在等一位结识了所有伙伴的人。"
  ],
  "m148": [
    "{0}. Arrives with full stars, in Shiny Rainbow.",
    "{0}。到来即满星，并拥有闪光彩虹外观。"
  ],
  "m149": [
    "Meet {0}",
    "结识{0}"
  ],
  "m152": [
    "{0} found",
    "已发现 {0} 只"
  ],
  "m154": [
    "{0} to go",
    "还差 {0} 只"
  ],
  "m155": [
    "Old friends <small>{0}/{1} reunited</small>",
    "老朋友 <small>已重逢 {0}/{1} 对</small>"
  ],
  "m157": [
    "<span>Looks</span><small>{0}/{1}</small>",
    "<span>外观</span><small>{0}/{1}</small>"
  ],
  "m158": [
    "Every guinea pig can be found in {0} looks: four finishes, each plain or Shiny. Finding {1} of one guinea pig's looks earns a reward (all {2}: the Prism frame).",
    "每只豚鼠都有 {0} 种外观：四种工艺，各分非闪光与闪光。收集同一只豚鼠的 {1} 种外观即可获得奖励（集齐 {2} 种可获得棱彩边框）。"
  ],
  "m159": [
    "{0}: {1} looks",
    "{0}：{1} 种外观"
  ],
  "m160": [
    "{0} Carrots{1}",
    "{0} 胡萝卜{1}"
  ],
  "m161": [
    "{0} of {1} achievements claimed.",
    "已领取 {0}/{1} 项成就。"
  ],
  "m164": [
    "<span><b>{0}</b> of {1} found</span>",
    "<span>已发现 <b>{0}</b>/{1}</span>"
  ],
  "m165": [
    "{0}<span class=\"treats-word\"> Treats</span>",
    "{0}<span class=\"treats-word\"> 零食</span>"
  ],
  "m166": [
    "{0} Cosiness comes from the furniture in the room. Every point adds to the Carrots each guinea pig gives when petted.",
    "{0} 温馨度来自房间里的家具。每一点温馨度，都会增加每只豚鼠被抚摸时送出的胡萝卜。"
  ],
  "m172": [
    "{0}. Drag to move.",
    "{0}。拖动可移动。"
  ],
  "m173": [
    "Pet {0} for {1} Carrots",
    "抚摸{0}，获得 {1} 胡萝卜"
  ],
  "m174": [
    "{0}, petted today",
    "{0}，今天已经抚摸过"
  ],
  "m175": [
    "*touches noses with {0}*",
    "*和{0}碰鼻子*"
  ],
  "m178": [
    "Bell pepper and parsley are rich in vitamin C, which guinea pigs can't make for themselves. Treats you grow in the garden come from the pantry for free.",
    "甜椒和欧芹富含维生素 C，而豚鼠不能自行合成。菜园种出的零食会存入储藏室，可免费喂食。"
  ],
  "m179": [
    "{0} Done",
    "{0} 完成"
  ],
  "m180": [
    "{0} Decorate",
    "{0} 布置"
  ],
  "m181": [
    "{0} Flip",
    "{0} 翻转"
  ],
  "m182": [
    "{0} Put away",
    "{0} 收起"
  ],
  "m183": [
    "{0} Dress up",
    "{0} 换装"
  ],
  "m184": [
    "{0} Move out",
    "{0} 搬出"
  ],
  "m185": [
    "Place {0} ({1} in storage)",
    "摆放{0}（库存 {1} 件）"
  ],
  "m186": [
    "The room holds {0} things. Put something away first.",
    "房间最多放 {0} 件物品，请先收起一件。"
  ],
  "m188": [
    "In storage{0}",
    "储物间{0}"
  ],
  "m191": [
    "<b>{0}</b> of {1} places taken.",
    "已入住 <b>{0}</b>/{1}。"
  ],
  "m192": [
    " <span class=\"at-work\">{0} at work</span>",
    " <span class=\"at-work\">{0}正在打工</span>"
  ],
  "m193": [
    "{0}<span class=\"sr-only\">Dress up {1}</span>",
    "{0}<span class=\"sr-only\">给{1}换装</span>"
  ],
  "m195": [
    "{0} is out at work. Bring them back from Play first.",
    "{0}正在打工，请先到游乐场把它接回来。"
  ],
  "m197": [
    "{0}'s own",
    "{0}的原装"
  ],
  "m198": [
    "Dress up {0}",
    "给{0}换装"
  ],
  "m199": [
    "{0}<b>{1}</b><span class=\"sr-only\"> cosiness</span>",
    "{0}<b>{1}</b><span class=\"sr-only\"> 温馨度</span>"
  ],
  "m200": [
    "{0}<span class=\"who-long\">Guinea pigs </span><span>{1}/{2}</span>",
    "{0}<span class=\"who-long\">豚鼠 </span><span>{1}/{2}</span>"
  ],
  "m201": [
    "Guinea pigs living here: {0} of {1}",
    "入住豚鼠：{0}/{1}"
  ],
  "m203": [
    "{0} <b>{1}</b> {2} petting today. Tap {3}.",
    "{0} 今天还有 <b>{1}</b> 只豚鼠想要摸摸，点一点它们吧。"
  ],
  "m204": [
    "Everyone has been petted today. Come back tomorrow for more Carrots.",
    "今天大家都摸过啦。明天回来，还能获得胡萝卜。"
  ],
  "m205": [
    "Place it in your home. A cosier home means more Carrots from petting. Up to {0} of each.",
    "把它放进家里。家越温馨，抚摸获得的胡萝卜越多。每种最多摆放 {0} 件。"
  ],
  "m206": [
    "{0} is yours. Dress a guinea pig from Home.",
    "你已拥有{0}。前往家园给豚鼠换装。"
  ],
  "m207": [
    "{0} is in storage. Place it from Home, under Decorate.",
    "{0}已放入储物间。前往“家园 → 布置”摆放。"
  ],
  "m208": [
    "{0} is yours. Tap Use to put it up.",
    "你已拥有{0}。点击“使用”更换墙面。"
  ],
  "m209": [
    "{0} is yours. Tap Use to lay it.",
    "你已拥有{0}。点击“使用”铺上地板。"
  ],
  "m210": [
    "{0} is yours. Tap Use to print your cards on it.",
    "你已拥有{0}。点击“使用”更换卡牌材质。"
  ],
  "m211": [
    "The {0} is yours. Tap Move here to move in.",
    "你已拥有{0}。点击“搬到这里”即可入住。"
  ],
  "m213": [
    "Buy {0} for {1} Carrots",
    "购买{0}，花费 {1} 胡萝卜"
  ],
  "m214": [
    "{0} costs {1} Carrots. You have {2}.",
    "{0}需要 {1} 胡萝卜。你拥有 {2}。"
  ],
  "m216": [
    "LIMITED · until {0}",
    "限定 · 截至 {0}"
  ],
  "m218": [
    " · you have {0}",
    " · 已拥有 {0} 件"
  ],
  "m219": [
    "You have {0}",
    "已拥有 {0} 件"
  ],
  "m220": [
    "{0} Living here",
    "{0} 已入住"
  ],
  "m221": [
    "Your guinea pigs moved to the {0}.",
    "你的豚鼠搬进了{0}。"
  ],
  "m224": [
    "{0} In use",
    "{0} 使用中"
  ],
  "m225": [
    "{0} is up.",
    "已换上{0}。"
  ],
  "m227": [
    "Your cards are now {0}.",
    "你的卡牌现在采用{0}材质。"
  ],
  "m232": [
    "{0} Daily missions",
    "{0} 每日任务"
  ],
  "m233": [
    "New ones in {0}",
    "{0} 后刷新"
  ],
  "m235": [
    "{0}/{1} missions this week · {2} {3} and {4} ×{5}",
    "本周任务 {0}/{1} · {2} {3}与{4} ×{5}"
  ],
  "m236": [
    "{0} Weekly chest: {1} +{2} and {3} +{4}",
    "{0} 每周宝箱：{1} +{2}与{3} +{4}"
  ],
  "m238": [
    "{0} · {1} Carrots{2}",
    "{0} · {1} 胡萝卜{2}"
  ],
  "m239": [
    "Back in {0}",
    "{0} 后回来"
  ],
  "m240": [
    "Call {0} back?",
    "召回{0}？"
  ],
  "m241": [
    "<p>{0} comes home now and earns nothing for this job.</p>",
    "<p>{0}会立刻回家，本次工作没有报酬。</p>"
  ],
  "m242": [
    "<span class=\"job-plus\">+</span><span><b>Send a guinea pig to work</b><small>Guinea pigs not living at home can take a job</small></span>",
    "<span class=\"job-plus\">+</span><span><b>派一只豚鼠去打工</b><small>未住在家里的豚鼠可以工作</small></span>"
  ],
  "m243": [
    "{0} Jobs",
    "{0} 打工"
  ],
  "m244": [
    "{0} Postcards {1}/{2}",
    "{0} 明信片 {1}/{2}"
  ],
  "m246": [
    "{0} a pull ticket!",
    "{0} 一张抽卡券！"
  ],
  "m247": [
    "{0} {1} for the pantry",
    "{0} {1}，已存入储藏室"
  ],
  "m248": [
    "{0} a souvenir: the {1}! It's in storage.",
    "{0} 纪念品：{1}！已放入储物间。"
  ],
  "m249": [
    "{0} · from {1}",
    "{0} · 来自{1}"
  ],
  "m250": [
    "New postcard! {0}/{1}",
    "新明信片！{0}/{1}"
  ],
  "m251": [
    "{0} is back!",
    "{0}回来啦！"
  ],
  "m252": [
    "{0} of {1} postcards. Every job sends one home; each place has six to collect.",
    "已收集 {0}/{1} 张明信片。每次工作都会寄回一张，每个地点各有六张。"
  ],
  "m253": [
    "A treasure hunt also finds a pull ticket {0}% of the time (twice as often for Lucky guinea pigs).",
    "寻宝还有 {0}% 的几率获得抽卡券（幸运星豚鼠的几率翻倍）。"
  ],
  "m254": [
    "{0} is off to the {1}.",
    "{0}去做{1}了。"
  ],
  "m255": [
    "Send · {0} {1}",
    "派出 · {0} {1}"
  ],
  "m256": [
    "{0} Races",
    "{0} 赛跑"
  ],
  "m257": [
    "<b>{0}</b> of {1} prize races left today. First place wins {2} Carrots.",
    "今天还剩 <b>{0}</b>/{1} 场奖励赛。第一名可获得 {2} 胡萝卜。"
  ],
  "m258": [
    "{0} Race",
    "{0} 赛跑"
  ],
  "m259": [
    "<em>{0}</em> {1} · speed {2}{3}",
    "<em>{0}</em> {1} · 速度 {2}{3}"
  ],
  "m262": [
    "{0} (you)",
    "{0}（你）"
  ],
  "m263": [
    "{0} Cheer!",
    "{0} 加油！"
  ],
  "m265": [
    "<b>You won!</b> {0}",
    "<b>你赢了！</b> {0}"
  ],
  "m266": [
    "+{0} Carrots.",
    "+{0} 胡萝卜。"
  ],
  "m267": [
    "<b>{0} place.</b> {1}",
    "<b>{0}。</b> {1}"
  ],
  "m8": [
    "\n  <div class=\"gp-aura\"></div>\n  <div class=\"gp-shadow\"></div>\n  <div class=\"gp-tilt\">\n    <div class=\"gp-halo\"><i></i><i></i></div>\n    <div class=\"gp-flip\">\n      <div class=\"gp-face gp-back\"></div>\n      <div class=\"gp-face gp-front\">\n        <div class=\"gp-rimbg\"></div>\n        <div class=\"gp-rimfx\"><i class=\"gp-catch\"></i></div>\n        <div class=\"gp-mat\"></div>\n        <div class=\"gp-foil\"></div>\n        <div class=\"gp-veins\"></div>\n        <div class=\"gp-plate\"><span class=\"gp-name\"></span></div>\n        <div class=\"gp-frame\">\n          <div class=\"gp-framebg\"></div>\n          <div class=\"gp-framefx\"><i class=\"gp-catch\"></i><i class=\"gp-glint\"></i></div>\n          <div class=\"gp-art\"></div>\n          <div class=\"gp-rarity\"><span></span></div>\n          <div class=\"gp-limited\"><span>LIMITED</span></div>\n          <div class=\"gp-corners\"><i></i><i></i><i></i><i></i></div>\n        </div>\n        <div class=\"gp-type\"></div>\n        <div class=\"gp-text\"></div>\n        <div class=\"gp-foot\"><span class=\"gp-code\"></span><span class=\"gp-variant\"></span></div>\n        <div class=\"gp-emblem\">{0}</div>\n        <div class=\"gp-glare\"></div>\n      </div>\n    </div>\n  </div>",
    "\n  <div class=\"gp-aura\"></div>\n  <div class=\"gp-shadow\"></div>\n  <div class=\"gp-tilt\">\n    <div class=\"gp-halo\"><i></i><i></i></div>\n    <div class=\"gp-flip\">\n      <div class=\"gp-face gp-back\"></div>\n      <div class=\"gp-face gp-front\">\n        <div class=\"gp-rimbg\"></div>\n        <div class=\"gp-rimfx\"><i class=\"gp-catch\"></i></div>\n        <div class=\"gp-mat\"></div>\n        <div class=\"gp-foil\"></div>\n        <div class=\"gp-veins\"></div>\n        <div class=\"gp-plate\"><span class=\"gp-name\"></span></div>\n        <div class=\"gp-frame\">\n          <div class=\"gp-framebg\"></div>\n          <div class=\"gp-framefx\"><i class=\"gp-catch\"></i><i class=\"gp-glint\"></i></div>\n          <div class=\"gp-art\"></div>\n          <div class=\"gp-rarity\"><span></span></div>\n          <div class=\"gp-limited\"><span>限定</span></div>\n          <div class=\"gp-corners\"><i></i><i></i><i></i><i></i></div>\n        </div>\n        <div class=\"gp-type\"></div>\n        <div class=\"gp-text\"></div>\n        <div class=\"gp-foot\"><span class=\"gp-code\"></span><span class=\"gp-variant\"></span></div>\n        <div class=\"gp-emblem\">{0}</div>\n        <div class=\"gp-glare\"></div>\n      </div>\n    </div>\n  </div>"
  ],
  "m14": [
    "\n  <div class=\"gp-pack-glow\"></div>\n  <div class=\"gp-pack-shadow\"></div>\n  <div class=\"gp-pack-beam\"><i></i></div>\n  <div class=\"gp-pack-shake\">\n    <div class=\"gp-pack-body\" style=\"clip-path:{0}\">\n      <div class=\"gp-pack-art\">{1}</div>\n      <div class=\"gp-pack-title\">{2}</div>\n      <div class=\"gp-pack-sub\">{3}</div>\n      <div class=\"gp-pack-count\">{4} card{5}</div>\n      <div class=\"gp-pack-seal\"></div>\n      <i class=\"gp-pack-sheen\"></i>\n      <div class=\"gp-pack-mouth\"></div>\n    </div>\n    <div class=\"gp-pack-leak\"></div>\n    <div class=\"gp-pack-slit\"></div>\n    <div class=\"gp-pack-strip\">\n      <div class=\"gp-pack-rest\"><div class=\"gp-pack-top\" style=\"clip-path:{6}\"><i class=\"gp-pack-sheen\"></i></div></div>\n      <div class=\"gp-pack-flap\">{7}</div>\n    </div>\n    <div class=\"gp-pack-guide\">{8}<i></i></div>\n  </div>\n  <div class=\"gp-pack-zone\"></div>",
    "\n  <div class=\"gp-pack-glow\"></div>\n  <div class=\"gp-pack-shadow\"></div>\n  <div class=\"gp-pack-beam\"><i></i></div>\n  <div class=\"gp-pack-shake\">\n    <div class=\"gp-pack-body\" style=\"clip-path:{0}\">\n      <div class=\"gp-pack-art\">{1}</div>\n      <div class=\"gp-pack-title\">{2}</div>\n      <div class=\"gp-pack-sub\">{3}</div>\n      <div class=\"gp-pack-count\">{4} 张卡牌</div>\n      <div class=\"gp-pack-seal\"></div>\n      <i class=\"gp-pack-sheen\"></i>\n      <div class=\"gp-pack-mouth\"></div>\n    </div>\n    <div class=\"gp-pack-leak\"></div>\n    <div class=\"gp-pack-slit\"></div>\n    <div class=\"gp-pack-strip\">\n      <div class=\"gp-pack-rest\"><div class=\"gp-pack-top\" style=\"clip-path:{6}\"><i class=\"gp-pack-sheen\"></i></div></div>\n      <div class=\"gp-pack-flap\">{7}</div>\n    </div>\n    <div class=\"gp-pack-guide\">{8}<i></i></div>\n  </div>\n  <div class=\"gp-pack-zone\"></div>"
  ],
  "stars": [
    "{0} of {1} stars",
    "{0}/{1} 星"
  ],
  "hours": [
    "{0}h {1}m",
    "{0}小时 {1}分"
  ],
  "minutes": [
    "{0}m",
    "{0}分钟"
  ],
  "seconds": [
    "{0}s",
    "{0}秒"
  ]
};
  const KEY = "gpgacha:language";
  const SECTION_KEY = "gpgacha:language-section";
  const normalize = value => /^zh(?:-|$)/i.test(value || "") ? "zh-CN" : /^en(?:-|$)/i.test(value || "") ? "en" : null;
  const read = (store, key) => { try { return globalThis[store].getItem(key); } catch { return null; } };
  const write = (store, key, value) => { try { globalThis[store].setItem(key, value); } catch {} };
  const url = new URL(location.href);
  const language = normalize(url.searchParams.get("lang")) || normalize(read("localStorage", KEY)) || normalize(navigator.languages?.[0] || navigator.language) || "en";
  const zh = language === "zh-CN";
  const locale = zh ? "zh-CN" : "en-GB";
  const t = text => zh && Object.hasOwn(words, text) ? words[text] : text;
  const msg = (key, values = []) => {
    const entry = messages[key];
    if (!entry) throw new Error(`Unknown message: ${key}`);
    return entry[zh ? 1 : 0].replace(/\{(\d+)\}/g, (_, i) => String(values[Number(i)] ?? ""));
  };
  document.documentElement.lang = zh ? "zh-CN" : "en";
  document.title = t("Guinea Pig Gacha");
  let switching = false;
  async function change(value) {
    const next = normalize(value);
    if (!next || next === language || switching) return;
    switching = true;
    write("localStorage", KEY, next);
    const app = globalThis.__game?.app;
    if (app?.current()) write("sessionStorage", SECTION_KEY, app.current());
    // Game actions save immediately. Finish an optional account sync before reloading.
    try {
      if (app?.sync) await Promise.race([app.sync.flush(), new Promise(resolve => setTimeout(resolve, 1500))]);
    } catch {}
    const target = new URL(location.href);
    target.searchParams.set("lang", next);
    location.assign(target.href);
  }
  function picker(compact = false) {
    const select = document.createElement("select");
    select.className = "language-picker";
    select.setAttribute("aria-label", "Language / 语言");
    select.title = "Language / 语言";
    for (const [value, label] of compact ? [["en", "EN"], ["zh-CN", "中文"]] : [["en", "English"], ["zh-CN", "简体中文"]]) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      select.append(option);
    }
    select.value = language;
    select.addEventListener("change", () => change(select.value));
    return select;
  }
  function resumeSection() {
    const section = read("sessionStorage", SECTION_KEY);
    try { globalThis.sessionStorage.removeItem(SECTION_KEY); } catch {}
    return ["packs", "collection", "home", "play", "shop"].includes(section) ? section : "packs";
  }
  globalThis.I18n = Object.freeze({language, locale, zh, t, msg, change, picker, resumeSection});
})();
