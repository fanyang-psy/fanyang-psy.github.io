// Each localized line is ordered zh, en, ja. The fourth choice appears with awareness.
const STORY = [
  {
    title: ["第一盏灯", "Our first lantern", "最初の灯り"],
    body: [
      "交往后的第一次约会，{p}就拉你报了两周后的灯会。你们要在河边卖手绘鱼灯。“第一盏留给咱俩。你想怎么画？”",
      "It’s your first date as a couple. Somehow you and {p} have already signed up to sell fish lanterns at the river festival in two weeks. “We’ll keep the first one. Any ideas?”",
      "付き合って初めてのデートで、{p}と二週間後の灯り祭りに出店を決めた。川辺で手描きの魚ちょうちんを売る。「最初のはふたりのね。どんな魚にする？」"
    ],
    choices: [
      ["growth",
        ["我想画一条长翅膀的鱼", "I want to paint a fish with wings.", "翼の生えた魚を描いてみたい"],
        ["你落下最后一笔，{p}把灯高高举起。“{me}，快看，飞起来了！”", "As you finish the last feather, {p} lifts the lantern high. “Look, {me}! It’s flying!”", "羽を描き終えると、{p}がちょうちんを高く掲げた。「見て、{me}！　飛んでるよ！」"]
      ],
      ["date",
        ["一人画一半，不许偷看", "Let’s paint half each. No peeking.", "半分ずつ描こう。のぞいちゃだめだよ"],
        ["转过灯来，两个人画的全是尾巴。{p}笑得靠在你肩上，补了只眼睛在正中间。", "You turn the lantern round. Two tails, no head. Laughing against your shoulder, {p} adds a single eye right in the middle.", "ちょうちんを回すと、両方しっぽだった。{p}は笑ってあなたの肩にもたれ、真ん中に目をひとつ描き足した。"]
      ],
      ["depend",
        ["帮我扶稳，我来画鱼跃出水的波纹", "Hold it steady while I paint the ripples?", "押さえててくれる？　魚が跳ねた波紋を描くね"],
        ["{p}扶得很稳，只留下两枚蓝指印。你给指印描上了圈，鱼嘴边多了两个泡泡。", "{p} holds it perfectly still but leaves two blue fingerprints. You trace a ring around each. Now the fish is blowing bubbles.", "{p}がしっかり支えてくれた紙に、青い指の跡がふたつ。そっと縁取ると、魚の口から泡が出た。"]
      ]
    ]
  },
  {
    title: ["等到糖化了", "Sugar in the sun", "飴が溶ける頃"],
    body: [
      "约好在桥头碰面。手里的两串糖果都开始往下滴了，{p}才喘着气跑来。“对不起，铺子里临时来了客人。”",
      "You’re waiting by the bridge. Both candy sticks are dripping down your fingers by the time {p} runs up, out of breath. “Sorry. A customer came in just as I was leaving.”",
      "橋のたもとで待つうちに、手にした二本の飴が溶け始めた。ようやく{p}が息を切らして駆けてくる。「ごめん、店を出る間際にお客さんが来て」"
    ],
    choices: [
      ["pressure",
        ["“那我和客人，谁更重要？”", "“Who comes first, me or the customer?”", "「お客さんと私、どっちが大事？」"],
        ["“你啊。”你想再听一遍。{p}低下头，忙着把黏在一起的两串糖分开。", "“You.” You wish you could hear it again. {p} looks down, trying to pull the two sticky sweets apart.", "「そりゃ、{me}だよ」もう一度聞きたい。{p}はうつむいて、くっついた飴をはがしている。"]
      ],
      ["safe",
        ["“我还以为你不来了。”听听回答", "“I thought you weren’t coming.” Wait for a reply.", "「もう来ないかと思った」と伝えて返事を待つ"],
        ["“说好见你，怎么舍得不来？”{p}接过那串化得更厉害的糖。", "“Miss a date with you? I’ve been looking forward to this all day.” {p} takes the stick that’s dripping more.", "「今日のデート、朝から楽しみにしてたんだよ」{p}がよく溶けたほうの飴を取った。"]
      ],
      ["withdraw",
        ["“我也刚到。”把糖藏到身后", "“I just got here too.” Hide the candy.", "「今来たところ」と飴を背中に隠す"],
        ["走过半座桥，手背还是黏的。{p}牵你的时候，你下意识缩回了手。", "Halfway across the bridge your fingers are still sticky. When {p} reaches for your hand, you instinctively pull away.", "橋の半ばまで来ても手はべたべた。{p}が手をつなごうとしたとき、思わず引っ込めてしまった。"]
      ],
      ["clear",
        ["“我有点委屈，能先抱抱我吗？”", "“That hurt a little. Could I have a hug first?”", "「ちょっと寂しかった。先にぎゅっとしてくれる？」"],
        ["{p}张开双臂。你们都忘了糖。回家时，两个人的袖口各有一块亮晶晶的糖渍。", "{p} opens both arms. You forget all about the candy. On the way home, you each have a little patch of glittering sugar on one sleeve.", "{p}が両腕を広げた。飴のことはすっかり忘れて、帰り道、ふたりの袖におそろいの砂糖がきらり。"]
      ]
    ]
  },
  {
    title: ["一张空椅子", "A seat at the table", "空いた椅子"],
    body: [
      "画铺的老师傅请你明早去学调色，偏偏撞上你和{p}挑灯纸的时间。那张学徒坐的小木椅，你眼馋很久了。",
      "A painter offers you a lesson in mixing colors tomorrow, just when you and {p} were going to buy paper. You’ve had your eye on that little apprentice stool for years.",
      "絵師さんが明日の朝、色の作り方を教えてくれるという。{p}と紙を買いに行く時間だ。あの弟子用の小さな椅子に、ずっと座ってみたかった。"
    ],
    choices: [
      ["depend",
        ["请{p}先挑几种纸，课后一起定", "Ask {p} to pick out samples while you’re in class.", "{p}に紙の見本を選んでおいてもらう"],
        ["下课时，桌上铺着三张纸。{p}在最薄的那张背后比了个兔子，耳朵还会动。", "After your lesson, three sheets await you. Behind the thinnest one, {p} makes a shadow rabbit and wiggles its ears.", "戻ると、机には紙が三枚。一番薄い紙の向こうで、{p}の作った影絵のうさぎが耳をぴくぴくさせた。"]
      ],
      ["pressure",
        ["推掉课，希望对方听说后会高兴", "Turn it down, hoping {p} will be pleased.", "喜んでくれるかな、と誘いを断る"],
        ["“可是你盼了那么久呀。”{p}望着你。你准备好的那句“为了你嘛”，忽然说不出口了。", "“But you’ve wanted this for so long.” Under that puzzled gaze, the little speech you’d prepared about doing it for love slips away.", "「あんなに楽しみにしてたのに？」{p}に見つめられて、用意していた「だって一緒にいたいから」が出てこない。"]
      ],
      ["growth",
        ["“我想去学。咱们中午再挑纸？”", "“I’d love to go. Can we get paper at noon?”", "「習いに行きたい。紙選びはお昼でもいい？」"],
        ["“好。学会了教我呀。”第二天坐上那张椅子，你终于调出了傍晚的河水色。", "“Deal. You’ll have to teach me.” On that little stool the next morning, you finally mix the exact color of the river at dusk.", "「いいよ。あとで教えてね」翌朝、小さな椅子に腰かけて、とうとう夕暮れの川の色が作れた。"]
      ]
    ]
  },
  {
    title: ["一筐竹圈", "A tangle of hoops", "竹の輪の山"],
    body: [
      "灯架的竹圈混成一筐。{p}一手糊灯，一手还得翻找。“好呀，帮我按大小分分吧。分多少都行。”",
      "The bamboo hoops are all jumbled up. {p} is trying to glue lanterns with one hand and rummage with the other. “Yes, please. Sort as many as you like by size.”",
      "ちょうちんの骨にする竹の輪が、かごの中でごちゃまぜだ。{p}は片手にのりを持ったままうなずいた。「うん、大きさで分けてくれる？　できる分でいいよ」"
    ],
    choices: [
      ["little",
        ["先分出手边的三个", "Sort the three within reach.", "手元の三つを分ける"],
        ["你捡出三个竹圈，按从小到大排在案头。", "You lay three hoops on the table, smallest to largest.", "竹の輪を三つ取り出し、小さい順に机に並べた。"]
      ],
      ["medium",
        ["分好半筐，再接着画鱼", "Sort half the basket, then go back to painting.", "かごの半分を分けてから絵に戻る"],
        ["你把半筐竹圈分成三摞，腾出手来继续画鱼。", "You sort half the basket into three stacks and pick up your brush again.", "かごの半分を三つの山に分けて、また筆を取った。"]
      ],
      ["full",
        ["把整筐竹圈分好", "Sort the whole basket.", "かごの中身を全部分ける"],
        ["你把整筐竹圈按大小分好，各穿上一根不同颜色的线。", "You sort the entire basket, looping a different color of thread through each size.", "かごの中身をすべて分け、大きさごとに色違いの糸を通した。"]
      ]
    ]
  },
  {
    title: ["嘴角那一下", "Half a smile", "口元がふっと"],
    body: [
      "你在招牌上写下“鱼有光”。{p}瞥了一眼，一侧嘴角往上一挑。那一瞬间，看起来有点像在嘲笑你。",
      "You paint “Fin & Glow” on the sign. {p} glances over. One corner of their mouth curls up. For a second, it looks like a sneer.",
      "看板に「ひかり魚店」と書いた。ちらっと見た{p}の片方の口角が上がる。一瞬、鼻で笑われたように見えた。"
    ],
    choices: [
      ["withdraw",
        ["把招牌翻过去，埋头洗笔", "Turn the sign over and wash your brushes.", "看板を伏せて、黙々と筆を洗う"],
        ["水早就清了，你还在洗。身后传来椅子挪动的声音，过了一会儿，又挪回去了。", "The water runs clear. You keep rinsing. Behind you, a chair scrapes closer, then back again.", "水はもう澄んでいるのに、まだ筆を洗っている。背中で椅子を引き寄せる音がして、しばらくするとまた遠ざかった。"]
      ],
      ["pressure",
        ["“有那么好笑吗？那你来写。”", "“That funny, huh? You write it, then.”", "「そんなにおかしい？　じゃあ、そっちが書いてよ」"],
        ["{p}接住你递去的笔。“我以为那条鱼在冲我眨眼。”一滴墨慢慢洇开。", "{p} takes the brush. “I thought that little fish was winking at me.” A drop of ink blooms on the sign.", "{p}が差し出された筆を受け取った。「その魚にウインクされた気がして」墨がぽたりとにじんだ。"]
      ],
      ["soft",
        ["“刚才想到什么了？”", "“What crossed your mind just now?”", "「今、何を考えてたの？」"],
        ["“这条鱼的眼神，像极了你偷吃最后一块糕的时候。”你又看了一眼。还真有点。", "“That fish looks just like you stealing the last piece of cake.” You give it another look. Fair enough.", "「その魚の目、最後のお菓子をこっそり食べたときの{me}にそっくり」見直してみる。確かにちょっと似てる。"]
      ],
      ["clear",
        ["“我怕你笑我，其实挺想听你夸的。”", "“I’m scared you’ll laugh. I was hoping you’d like it.”", "「笑われたかと思った。ほんとは褒めてほしくて」"],
        ["“我最喜欢这里。”{p}用小指点了点你画的鱼眼。“画得好活，刚才还冲我眨眼呢。”", "“This is my favorite bit.” A little finger touches the painted eye. “So lifelike. It winked at me just now.”", "「ここが一番好き」{p}の小指が魚の目に触れた。「生きてるみたい。今、ウインクしてくれたよ」"]
      ]
    ]
  },
  {
    title: ["破了个洞", "A hole in the paper", "ぽっかり穴が"],
    body: [
      "你一肘子戳破了刚画好的灯。今天已经是第三盏了。{p}放下手里的活。“{me}，我能做点什么？”",
      "Your elbow goes straight through the lantern you just finished painting. That’s three today. {p} sets everything down. “What can I do, {me}?”",
      "描き上げたばかりのちょうちんに、肘で穴を開けてしまった。今日でもう三つ目だ。{p}が手を止めた。「{me}、何かできることある？」"
    ],
    choices: [
      ["safe",
        ["“先陪我坐一会儿，好吗？”", "“Could you just sit with me for a bit?”", "「少しだけ隣にいてくれる？」"],
        ["{p}在你身边坐下，膝盖轻轻碰着你的膝盖。河边的蝉一声接一声，慢慢地，你也能听见了。", "{p} sits beside you, one knee resting against yours. Little by little, you can hear the cicadas by the river again.", "{p}が隣に座った。膝と膝がそっと触れる。少しずつ、川辺のセミの声がまた聞こえてきた。"]
      ],
      ["withdraw",
        ["“没事。”等人走了再收拾", "“I’m fine.” Wait to clean up alone.", "「平気」と答えて、ひとりになってから片づける"],
        ["门轻轻合上。你蹲下来捡碎纸，才发现自己还攥着一小片本想递过去的灯纸。", "The door closes softly. As you pick up scraps, you realize you’re still clutching the patch you’d meant to hand over.", "静かに戸が閉まった。紙くずを拾いながら、手伝ってほしくて差し出しかけた紙切れを、まだ握っていることに気づいた。"]
      ],
      ["depend",
        ["“帮我剪几片鳞，咱们补补看？”", "“Cut me a few scales? Let’s try patching it.”", "「うろこを何枚か切ってくれる？　一緒に直そう」"],
        ["{p}剪一片，你贴一片。灯一亮，补过的地方像是鱼翻了个身，露出银白的肚皮。", "{p} cuts and you paste. Lit from inside, the patch looks like a flash of silver belly as a fish turns in the water.", "{p}が切って、あなたが貼る。灯りをともすと、継ぎ目がきらり。魚がひるがえって銀色のおなかを見せたみたいだ。"]
      ]
    ]
  },
  {
    title: ["偷半天闲", "An afternoon off", "半日のお休み"],
    body: [
      "难得收工早。河上有游船，岸上有热腾腾的馄饨。{p}把最后几枚零钱倒在你手心，刚够选一样。",
      "You finish early for once. There are boat rides on the river and steaming bowls of dumplings on the bank. {p} tips a few coins into your palm. Just enough for one treat.",
      "珍しく早じまい。川には遊覧船、岸には湯気の立つ水餃子。{p}があなたの手のひらに小銭を広げた。どちらか片方なら足りそうだ。"
    ],
    choices: [
      ["date",
        ["分一碗馄饨，猜哪条船先靠岸", "Share the dumplings and bet on the boats.", "水餃子を分けて、どの船が先に着くか当てっこ"],
        ["赌注是最后一只馄饨。你猜中了，低头一看，勺子里竟有两只。{p}正假装看船。", "The last dumpling is riding on this. You win, but there are two in your spoon. {p} seems very interested in the boats all of a sudden.", "最後の一個を賭けて、あなたの勝ち。なのに、れんげにはふたつ。{p}は素知らぬ顔で船を眺めている。"]
      ],
      ["growth",
        ["“我一直想试试自己划船。”", "“I’ve always wanted to try rowing.”", "「一度、自分で船をこいでみたかったんだ」"],
        ["原地打了三个转，你总算把船划直。{p}郑重其事地问：“船长，咱们这是去哪儿？”", "Three full circles later, you manage a straight line. With a perfectly straight face, {p} asks, “Where to, Captain?”", "その場で三回転して、やっとまっすぐ進んだ。{p}が大まじめな顔で尋ねる。「船長、目的地はどちらですか？」"]
      ],
      ["pressure",
        ["明明饿了，还是顺着对方去坐船", "You’re hungry, but go along with the boat ride.", "おなかが空いたけど、相手に合わせて船に乗る"],
        ["隔着一条河，你还闻得见汤里的葱花香。{p}问晚霞好不好看，你点了两次头。", "Even across the river you can smell scallions in the broth. When {p} asks if you like the sunset, you nod twice.", "対岸まで来たのに、スープのねぎの香りがする。「夕焼け、きれいだね」と言われて、こくこくとうなずいた。"]
      ]
    ]
  },
  {
    title: ["空着的那一格", "The empty square", "空いたひと枠"],
    body: [
      "摊位图贴出来了。你以为{p}会去占桥边的位置，{p}也以为你会去。现在只剩下鱼市旁边那一格。",
      "The festival map goes up. You thought {p} had booked the spot by the bridge. {p} thought you had. The only space left is next to the fish market.",
      "祭りの区画図が張り出された。橋のそばの場所は{p}が取ってくれたと思っていた。どうやら向こうも同じ。空きは魚市場の隣だけだ。"
    ],
    choices: [
      ["pressure",
        ["“这么重要的事你都能忘？”", "“How could you forget something this important?”", "「こんな大事なこと、忘れる？」"],
        ["“那你呢？”话音落下，卖鱼的大叔探头过来：“两位，一块儿的还是分开的？”", "“What about you?” A fishmonger leans over the counter. “You two together or separate?”", "「そっちこそ」魚屋さんが店先から顔を出した。「おふたりさん、一緒？　それとも別々？」"]
      ],
      ["repair",
        ["“我也没问清。一起去看看吧。”", "“I should’ve checked too. Shall we go look?”", "「こっちも確認しなかったね。見に行こうか」"],
        ["鱼摊一到傍晚就收。摊主还借你们一块木牌，背面写着四个大字“本日鲜鱼”。", "The market closes at dusk. A vendor even lends you a sign. On the back, in huge letters, it says “Fresh Catch of the Day.”", "魚市場は夕方に閉まるらしい。魚屋さんが看板まで貸してくれた。裏にはでかでかと「本日の鮮魚」。"]
      ],
      ["withdraw",
        ["自己签下空位，转身先走", "Claim the spot and head home alone.", "黙って空きに名前を書き、ひとりで帰る"],
        ["回家路上，你想起自己签了两个人的名字。{p}还不知道明天该去哪儿摆桌子。", "Halfway home you remember you signed for both of you. {p} still has no idea where to bring the table tomorrow.", "帰り道、ふたり分の名前を書いたことを思い出す。{p}はまだ、明日どこに机を運べばいいのか知らない。"]
      ],
      ["clear",
        ["“我怕白忙一场。咱们一起想想？”", "“I’m scared it’ll all go to waste. Can we make a plan?”", "「頑張った分、不安で。一緒に作戦を考えない？」"],
        ["{p}掏出笔。“鱼市卖鱼，咱们卖会发光的鱼。”你们蹲在地图前，连吆喝声都想好了。", "{p} pulls out a pencil. “They sell fish. We sell fish that glow.” By the time you stand up, you’ve even got a sales pitch.", "「お隣は魚。うちは光る魚だね」{p}が筆を取り出した。地図の前にしゃがみ込んで、呼び込みの文句まで考えた。"]
      ]
    ]
  },
  {
    title: ["绳结的秘密", "A little knot", "結び目の秘密"],
    body: [
      "试挂的鱼灯一盏盏歪了头。只有{p}系的那盏，神气活现地挺着胸。你盯着那个小小的绳结看了好一会儿。",
      "You hang the lanterns for a trial run. Every fish tilts sideways except the one {p} tied, which looks unbearably smug. You study that tiny knot.",
      "試しにちょうちんをつるすと、魚がそろって首をかしげた。{p}の結んだ一匹だけが得意げに胸を張っている。その小さな結び目をじっと見た。"
    ],
    choices: [
      ["depend",
        ["“再慢慢系一遍给我看，好吗？”", "“Could you show me again, slowly?”", "「もう一度、ゆっくり見せてくれる？」"],
        ["{p}把手伸过来，和你的手并排。两根线同时收紧，你们的鱼碰了碰鼻尖。", "You follow along as {p} ties a knot right beside yours. You pull both threads tight at the same time. The fish bump noses.", "{p}があなたの手の横にそっと両手を並べる。せーので糸を引くと、魚の鼻先がこつんと触れた。"]
      ],
      ["withdraw",
        ["趁对方没看，把歪的都摘下来", "Take yours down while {p} isn’t looking.", "見られないうちに、傾いた魚を全部外す"],
        ["“刚才那群歪着头的鱼呢？像在听人讲故事。”{p}四处张望，你把手里的线越绕越紧。", "“Where did those funny tilted fish go? They looked like they were listening to a story.” You wind the thread tighter around your fingers.", "「首をかしげてた魚たちは？　お話を聞いてるみたいでかわいかったのに」指に糸をきつく巻きつけた。"]
      ],
      ["growth",
        ["“给我点时间，我想自己琢磨。”", "“Give me a minute. I want to figure it out.”", "「ちょっと待って。自分でやってみたい」"],
        ["你把绳结往左挪了一点。鱼端正了。再往左挪一点，鱼又像在亲旁边那条了。", "A tiny nudge to the left and the fish hangs straight. Another nudge and it’s kissing its neighbor.", "結び目をほんの少し左へ。まっすぐになった。もう少し左へ。今度は隣の魚にキスをしている。"]
      ]
    ]
  },
  {
    title: ["雨点来了", "First drops", "ぽつり、ぽつり"],
    body: [
      "大雨说来就来。棚下那桌鱼灯归{p}照看，得裹好油纸才能搬走。你问要不要搭把手。“好呀，能包几盏就包几盏。”",
      "A downpour catches you out. The lanterns on {p}’s table need wrapping in waxed paper before they can be moved. You offer to help. “Yes, please. As many as you can.”",
      "突然の大雨。{p}が預かっている机のちょうちんは、油紙に包まないと運べない。手伝おうかと聞くと、「うん、できる分だけお願い」と返ってきた。"
    ],
    choices: [
      ["little",
        ["包好离雨檐最近的一盏", "Wrap the one nearest the dripping eaves.", "軒先に一番近いひとつを包む"],
        ["你给最靠外的那盏鱼灯裹上油纸，折好四个角。", "You wrap the lantern nearest the rain and tuck in the four corners.", "雨に一番近いちょうちんを油紙で包み、四隅を折り込んだ。"]
      ],
      ["medium",
        ["包好半桌鱼灯", "Wrap half the lanterns on the table.", "机の半分を包む"],
        ["你沿着桌沿一盏盏包过去，把包好的半桌鱼灯挪到里侧。", "You wrap half the lanterns and slide them to the far side of the table.", "机の端から順に半分を包み、奥に寄せた。"]
      ],
      ["full",
        ["把这桌鱼灯全包好", "Wrap every lantern on the table.", "机のちょうちんを全部包む"],
        ["你把满桌鱼灯逐一裹好油纸，收口朝下码成两排。", "You wrap every lantern on the table and line them up in two rows, seams down.", "ひとつ残らず油紙で包み、折り目を下にして二列に並べた。"]
      ]
    ]
  },
  {
    title: ["一个人的傍晚", "An evening alone", "ひとりの夕暮れ"],
    body: [
      "你揣着两张小戏台的票。没等你拿出来，{p}揉揉眼睛。“这阵子天天都在跟人说话。今晚我想一个人待会儿。”",
      "Two tickets to the riverside show sit in your pocket. Before you can offer one, {p} rubs tired eyes. “I’ve spent all week talking to people. I’d like tonight to myself.”",
      "懐には川辺の芝居の券が二枚。取り出す前に、{p}が目をこすった。「ここのところ人と話してばかりで。今夜はひとりで過ごしたいな」"
    ],
    choices: [
      ["soft",
        ["“好好歇着，明天见。”", "“Get some rest. See you tomorrow.”", "「ゆっくり休んでね。また明日」"],
        ["多出的票送给了门口的老奶奶。谢幕时你鼓掌太用力，手心红得像刚煮熟的虾。", "You give the spare ticket to a woman at the door. By the final bow you’ve clapped your palms shrimp pink.", "余った券は入口のおばあさんに譲った。幕が下りる頃には、手のひらがゆでたエビみたいに真っ赤になるほど拍手していた。"]
      ],
      ["pressure",
        ["亮出票来。“连陪我一晚都不行？”", "Show the tickets. “You can’t spare one night for me?”", "券を見せる。「一晩だけでも付き合ってくれない？」"],
        ["{p}还是来了。台上唱到重逢，你悄悄望过去，身边的人正用力忍着一个哈欠。", "{p} comes along after all. Onstage the lovers reunite. Beside you, someone is trying very hard to stifle a yawn.", "結局、{p}も来てくれた。舞台の恋人たちが再会する場面で、隣をそっと見ると、必死にあくびをこらえていた。"]
      ],
      ["withdraw",
        ["“随你。”把明天的约也取消", "“Suit yourself.” Call off tomorrow’s date too.", "「ご自由に」と明日の約束まで取り消す"],
        ["两张票被你叠成一只小船。船在岸边兜圈子，迟迟不肯漂走。", "You fold the two tickets into a paper boat. It circles in the shallows, stubbornly refusing to drift away.", "二枚の券を重ねて小舟を折った。舟は岸辺でくるくる回り、なかなか流れていかなかった。"]
      ],
      ["clear",
        ["“有点失落。等你歇好了再约一晚？”", "“I’ll miss you. Another night once you’ve rested?”", "「ちょっと寂しいな。元気が戻ったら芝居を見に行かない？」"],
        ["“好，下回换我去买票。”{p}临走又折回来，凑到你耳边。“不许先告诉我结局。”", "“Yes. Tickets are on me next time.” A few steps away, {p} doubles back to whisper in your ear. “No spoilers.”", "「うん、次はこっちが券を買うね」数歩進んだ{p}が引き返して耳打ちした。「結末、先に言っちゃだめだよ」"]
      ]
    ]
  },
  {
    title: ["一盏灯，两道影", "One light, two shadows", "灯りひとつ、影ふたつ"],
    body: [
      "试着吆喝第一声，你就破了音。“一盏灯，两道影——”{p}的一侧嘴角又挑了起来。那股被嘲笑的感觉好熟悉。",
      "You rehearse your pitch. “One light, two shadows!” Your voice cracks. There it is again, that little curl at the corner of {p}’s mouth. It feels like being laughed at.",
      "呼び込みの練習だ。「灯りひとつ、影ふたつ！」声が裏返った。{p}の片方の口角がまた上がった。ばかにされたような、あの感じがよみがえる。"
    ],
    choices: [
      ["growth",
        ["喝口水，自己再试一次", "Take a sip of water and give it another go.", "水をひと口飲んで、もう一度声を出す"],
        ["这回，声音一路飞过河面。对岸传来一声响亮的“多少钱？”你们双双愣住。", "This time your voice sails across the water. A loud “How much?” comes back. You both freeze.", "今度は声が川を渡った。向こう岸から「いくらだい！」と返ってきて、ふたりで顔を見合わせた。"]
      ],
      ["withdraw",
        ["收起小抄。“到时候你喊吧。”", "Pocket your notes. “You can do the talking.”", "メモをしまう。「当日はそっちに任せるよ」"],
        ["{p}试了两遍，问你哪遍好。你说都行。那句练了一路的词还含在嘴里。", "{p} tries twice and asks which sounded better. “Either.” The line you practiced all the way here still sits on your tongue.", "{p}が二回試して「どっちがよかった？」と聞く。「どっちでも」道すがら練習した言葉が、まだ口の中に残っている。"]
      ],
      ["repair",
        ["“又是这个表情。咱们能聊聊吗？”", "“That look again. Can we talk about it?”", "「またその顔だ。ちょっと話してもいい？」"],
        ["“我一紧张嘴角就这样。你看。”{p}也喊了一声，最后一个字抖出了三个弯。", "“My mouth does that when I’m nervous. Watch.” {p} tries the line too. The last word comes out in three different keys.", "「緊張するとこうなっちゃうんだ。ほら」{p}も声を張った。最後のひと声だけで三回も音程が変わった。"]
      ],
      ["clear",
        ["“我有点怯场。陪我一人喊半句？”", "“I’ve got stage fright. Want to split the line?”", "「あがっちゃって。半分ずつ言ってくれる？」"],
        ["你喊“一盏灯”，{p}接“两道影”。第三遍，两个人的手在桌子底下找到了彼此。", "“One light,” you call. “Two shadows,” comes the reply. By the third round your hands have found each other under the table.", "「灯りひとつ」とあなた。「影ふたつ」と{p}。三回目には、机の下でふたりの手がそっとつながった。"]
      ]
    ]
  },
  {
    title: ["不卖的那一盏", "Not for sale", "これだけは非売品"],
    body: [
      "明天就是灯会。收拾箱子时，{p}把你们的第一盏灯单独挑了出来。“这盏可得做个记号，万一卖出去了呢？”",
      "The festival is tomorrow. As you pack, {p} sets your first lantern aside. “We’d better mark this one. What if we sell it by mistake?”",
      "明日はいよいよお祭り。荷造りの途中、{p}が最初のちょうちんをよけた。「これだけ目印を付けておこうよ。うっかり売っちゃったら大変だ」"
    ],
    choices: [
      ["pressure",
        ["“你得保证，一辈子都留着它。”", "“Promise me you’ll keep it forever.”", "「一生大事にするって、約束して」"],
        ["“一辈子？”{p}把灯又包了一层。纸响了很久，你没听见后半句话。", "“Forever?” {p} adds another layer of wrapping. The paper rustles so long you miss whatever comes next.", "「一生？」{p}がもう一枚、紙を巻いた。かさかさという音が長く続き、その先は聞き取れなかった。"]
      ],
      ["depend",
        ["“交给你保管。明晚带到桥上吧。”", "“Keep it safe for us? Bring it to the bridge tomorrow.”", "「預かってくれる？　明日の夜、橋に持ってきてね」"],
        ["{p}把灯放进自己的小木箱，系了一道红绳。“明晚桥上见，连人带鱼，一定到。”", "{p} ties a red cord around a small wooden box with the lantern inside. “See you on the bridge. Both of us, me and the fish.”", "{p}が自分の木箱にしまい、赤いひもを結んだ。「明日、橋の上で。ちゃんと一匹とひとりで行くから」"]
      ],
      ["date",
        ["给鱼画张两个人的“领养书”", "Make out adoption papers for your fish.", "ふたりで魚の「お迎え証明書」を作る"],
        ["你填下“爱吃月光”，{p}补上“怕猫”。最后，两个人把小指蘸了红印泥，郑重盖章。", "You write “Favorite food, moonlight.” {p} adds “Afraid of cats.” Two little fingers pressed in red ink make it official.", "あなたが「好物　月の光」と書き、{p}が「苦手なもの　猫」と書き添えた。最後に小指で赤い判をふたつ押して、手続き完了。"]
      ]
    ]
  },
  {
    title: ["桥上有光", "A light on the bridge", "橋の上の灯り"],
    body: [
      "最后一盏待售的鱼灯游进了人群。你们回到初次约会的桥上，点亮留给彼此的那盏。{p}问：“明天不用赶工了，咱们做什么？”",
      "The last fish for sale swims off into the crowd. Back on the bridge from your first date, you light the one you kept. {p} asks, “No more deadlines. What shall we do tomorrow?”",
      "最後の一匹が人混みへ泳いでいった。初デートの橋に戻り、ふたりのちょうちんに灯りをともす。「明日はもう大忙しじゃないね。何しようか？」と{p}。"
    ],
    choices: [
      ["date",
        ["“睡到自然醒，再来吃碗馄饨。”", "“Sleep in. Then come back here for dumplings.”", "「朝寝坊して、ここで水餃子を食べよう」"],
        ["“一人一碗。”{p}竖起两根手指。你勾住其中一根，沿着桥慢慢往前走。", "“A whole bowl each.” {p} holds up two fingers. You hook one with yours and walk slowly across the bridge.", "「ひとり一杯ね」{p}が指を二本立てる。その一本に自分の指を絡めて、ゆっくり橋を渡った。"]
      ],
      ["soft",
        ["“各自放一天假，后天交换故事？”", "“A day to ourselves, then we trade stories?”", "「一日好きに過ごして、あさって報告し合わない？」"],
        ["“好，我得去干件值得一讲的事。”你们靠在桥栏上，开始各自偷偷盘算。", "“All right. I’ll have to do something worth telling.” You lean against the rail together, each plotting a little adventure.", "「いいね。話の種を見つけてこなきゃ」並んで欄干にもたれ、それぞれひそかに冒険の計画を練った。"]
      ],
      ["withdraw",
        ["“再说吧。”把话题带到河灯上", "“We’ll see.” Point out the lights on the river.", "「また今度ね」と川の灯りに話をそらす"],
        ["你们数起水里的倒影。数到第十七个，风吹皱河面，谁也没提从头再来。", "You count the reflections. At seventeen, a gust of wind ruffles the water. Neither of you suggests starting over.", "水面の灯りを数えた。十七まで来たところで風が吹き、川面が波立つ。数え直そうとは、どちらも言わなかった。"]
      ],
      ["clear",
        ["“没了灯会，我也想常常见你。”", "“I still want to see you, even without the festival.”", "「お祭りが終わっても、たくさん会いたいな」"],
        ["{p}望着你。“那我总算不用再找借口了。其实，我以前根本不会做灯。”", "{p} meets your eyes. “Good. I was running out of excuses. You know, before we met, I’d never made a lantern in my life.”", "目が合った。「よかった。もう口実を探さなくていいんだね。実はちょうちんなんて、作ったことなかったんだ」"]
      ]
    ]
  }
];
