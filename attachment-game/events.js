// Independent events in the fictional river town. Locales follow the order in STORY.
const EVENTS = [
  {
    kind: "illness", val: -1,
    title: ["没摆成的长桌宴", "Empty tables", "静かな大通り"],
    body: [
      "原定今天的长桌宴取消了。镇上最近有人感染了传染病，街坊们商量好先不聚餐。{p}揭开篮子，里面整整齐齐码着一排小鱼馅饼。“我从早上就开始包了，想让大家尝尝。”",
      "An outbreak in town has put the neighborhood supper on hold. {p} lifts the lid on a basket of fish-shaped pastries. “I’ve been making these since dawn. I wanted everyone to try one.”",
      "感染症が広がり、今日予定していた通りの食事会は中止になった。{p}が籠のふたを開けると、魚の形のパイがずらりと並んでいた。「みんなに食べてもらいたくて、朝から包んだのにな」"
    ],
    choices: [
      ["talk",
        ["“忙了一早上，肯定很失望吧。最想让谁尝尝？”", "“I’m disappointed too. Who were these for?”", "「残念だね。誰に一番食べてほしかった？」"],
        ["“其实最想给你尝。”{p}从篮底拿出一条尾巴有点歪的小鱼。“这条馅儿最多，我偷偷留的。”", "“You, actually.” {p} fishes out a pastry with a crooked tail. “This one has the most filling. I saved it for you.”", "「いちばんは、{me}だよ」{p}が籠の底からしっぽの曲がった魚を取り出した。「これ、いちばん具が多いんだ。取っておいたよ」"]
      ],
      ["team",
        ["“要不咱们把做法画下来，发给街坊们试试？”", "Make an illustrated recipe together.", "ふたりで絵入りのレシピを作る"],
        ["你拿出纸笔，{p}一边讲一边比画。画到第八步，你总算弄明白那对小鱼鳍是怎么捏出来的。你们把画好的食谱发进了街坊群。", "{p} dictates and you draw. By step eight, you finally understand how to pinch those tiny fins.", "{p}が手順を話し、あなたが絵を描く。八つ目の手順で、あの小さなひれの作り方がやっとわかった。"]
      ]
    ]
  },
  {
    kind: "illness", val: 1,
    title: ["又听见锣声", "The stage is back", "太鼓が帰ってきた"],
    body: [
      "镇上的疫情渐渐平息，老戏台今天终于复演了。第一声锣从窗外传来，{p}的手指就跟着在桌上敲了起来。",
      "As the outbreak eases and the actors recover, the old theater reopens. The drums start up again. {p} taps along on the table.",
      "町の流行も落ち着き、役者たちも次々に元気を取り戻した。久しぶりに芝居小屋から太鼓の音が響く。{p}の指が机の上で拍子を取った。"
    ],
    choices: [
      ["celebrate",
        ["向{p}伸出手，邀请对方在窗边跳支舞", "Ask for a dance by the window.", "窓辺で一曲踊ろうと誘う"],
        ["{p}拉着你转了个圈。你们跳得各有各的拍子，最后倒是同时踩中了一块会响的地板。", "You dance to completely different beats but hit the same squeaky floorboard in perfect time.", "足取りはばらばらなのに、きしむ床板を踏む瞬間だけはぴたりとそろった。"]
      ],
      ["space",
        ["“你想看就去吧。我想在家听。”", "“Go if you like. I’d love to listen from here.”", "「行きたかったら行ってね。ここで音を楽しみたいな」"],
        ["再见面时，{p}已经学会了开头两句唱词。巧的是，你在窗边听得最清楚的正是后面那半段，刚好能接着哼下去。", "{p} comes home knowing two lines. As it happens, you can hum the rest.", "{p}は歌を二行覚えて帰ってきた。続きなら、あなたが鼻歌で歌える。"]
      ]
    ]
  },
  {
    kind: "weather", val: -1,
    title: ["晒蔫了的夏天", "Too hot to sit still", "暑さの続く町"],
    body: [
      "小镇连着几天高温。你和{p}窝在沙发上聊天，刚靠在一起，手臂就黏糊糊的。你往旁边挪了挪，{p}也跟着坐直了。",
      "It has been hot for days. You and {p} are sitting on the sofa. As soon as you snuggle up, you both move apart because of the heat.",
      "暑い日が何日も続いている。{p}とソファで寄り添って座っていたけれど、あまりの暑さにふたりとも少し離れた。"
    ],
    choices: [
      ["space",
        ["“太热了，我们先坐开一点吧，等凉快了再抱抱。”", "“It’s so hot. Let’s sit a little apart and cuddle when it cools down.”", "「暑いから、少し離れて座ろうか。涼しくなったらまたぎゅっとしようね」"],
        ["“好啊，坐这儿也能牵手。”你们各占沙发一头，腾出中间一块空位，两只小指头还勾在一起。", "“Sure. We can still hold hands.” You settle at opposite ends of the sofa, little fingers hooked across the gap.", "「うん。ここからでも手はつなげるね」ソファの両端に座り直して、真ん中でそっと小指を絡めた。"]
      ],
      ["team",
        ["“我去切点冰西瓜，你把风扇打开，好不好？”", "“I’ll cut up some chilled watermelon. Could you turn on the fan?”", "「冷えたスイカを切ってくるね。扇風機をつけてくれる？」"],
        ["风扇转了起来。你刚端来一盘冰西瓜，{p}就挑出最中间那块，插上叉子递给了你。“这块肯定最甜。”", "The fan starts to turn. As you set down the watermelon, {p} picks out the center piece and hands it to you on a fork. “Bet this one’s the sweetest.”", "扇風機が回り始めた。スイカの皿を置くと、{p}が真ん中の一切れをフォークに刺してくれた。「これ、きっといちばん甘いよ」"]
      ]
    ]
  },
  {
    kind: "weather", val: -1,
    title: ["隔着一场雨", "Rain between us", "雨に隔てられて"],
    body: [
      "你们约好到渡口碰头，沿河走一圈。谁知一场暴雨让渡船停了航。河不宽，你甚至看得清{p}站在对岸的屋檐下，正朝你挥手。",
      "A downpour stops the ferry. Across the narrow river, you see {p} under an awning. So much for the walk you’d looked forward to all day.",
      "大雨で渡し舟が止まった。細い川の向こう、軒下に{p}が見える。朝から楽しみにしていた散歩はお預けだ。"
    ],
    choices: [
      ["talk",
        ["在纸上写下“雨停了，再一起散步好吗？”，举给{p}看。", "Hold up a note. “Rain check? I still want that walk.”", "紙に大きく「また一緒に歩こう」と書いて見せる"],
        ["{p}低头翻了翻包，不一会儿，举起了一张更大的纸。上面只写了一个字。“好！”", "An even bigger sheet goes up across the river. Just one word. “Yes!”", "向こう岸でもっと大きな紙が上がった。ひと言だけ、「うん！」"]
      ],
      ["hide",
        ["怕显得太失落，装作没看见", "Hide your disappointment. Pretend you didn’t see.", "がっかりした顔を見られたくなくて、気づかないふり"],
        ["你低头看着檐下的水滴。再抬起头时，{p}已经放下了手，正收起原本给你带的那把伞。", "You watch the rain trickle off the roof. When you look up again, the waving hand across the river has gone still.", "軒から落ちる雨粒を見つめた。顔を上げると、対岸で振られていた手はもう下りていた。"]
      ]
    ]
  },
  {
    kind: "move", val: -1,
    title: ["多走两条街", "Two streets farther", "二本向こうの通り"],
    body: [
      "搬完最后一箱行李，你和{p}站在新住处门口。从前，{p}总说回家顺路，常来找你。搬到这里，再想见一面，就得多走两条街。",
      "You’ve moved. {p} used to pass your door on the way home from work. Now it’s a two-street detour. You miss that little lane already.",
      "引っ越したばかりの新居。前は{p}が仕事帰りに通りかかったけれど、今度は通りを二本回り道する。あの路地がもう恋しい。"
    ],
    choices: [
      ["team",
        ["拉上{p}，一起找条回家的近路。", "Scout a new shortcut together.", "一緒に新しい近道を探す"],
        ["近路没找到，倒在巷子里发现一家烤饼店。{p}咬了一口，回头冲你笑。“那以后就绕这条路吧。”", "No shortcut, but you find a bakery. {p} takes one bite. “Let’s always go the long way.”", "近道はなかったけれど、焼き菓子の店を見つけた。{p}がひと口かじる。「これからはこっちを回ろうよ」"]
      ],
      ["talk",
        ["“隔了两条街，我有点怕咱们以后见得少了。”", "“I’m afraid I won’t see you as often.”", "「今までみたいに会えなくなるのが心配で」"],
        ["{p}忍不住笑了。“那我也说实话吧。以前每次跟你说顺路，其实都多绕了一条街。”", "“Confession time.” {p} smiles. “That old lane was a detour too.”", "「白状するね」{p}が笑った。「前の道だって、実は一本遠回りしてたんだ」"]
      ]
    ]
  },
  {
    kind: "move", val: 0,
    title: ["新来的邻居", "New neighbors", "新しいお隣さん"],
    body: [
      "巷口搬来了一家人，纸箱堆得比人还高。你和{p}正要过去搭把手，新邻居先递来两颗橘子，笑着问：“两位，哪儿能看见河？”",
      "A family moves into the lane, nearly invisible behind their boxes. A new neighbor holds out two oranges. “Where’s the best view of the river?”",
      "路地に越してきた家族の荷物が、背丈より高く積んである。新しい隣人が箱からみかんをふたつ取り出した。「川がよく見えるのはどこですか？」"
    ],
    choices: [
      ["celebrate",
        ["带新邻居去桥头，顺便和{p}吹吹河风。", "Show them the bridge, then stay to enjoy the breeze with {p}.", "橋まで案内して、{p}と川風に当たる。"],
        ["指完路，你和{p}在桥头坐下来剥橘子。{p}举起一瓣橘子，对准河上的一条小船。眯起眼一看，船上竟多了一面橘色的帆。", "After showing them the view, you sit down on the bridge. {p} holds an orange segment up to a boat on the river. You squint. The little boat has an orange sail.", "案内を終えて橋のたもとでみかんをむいた。{p}がひと房を川の小舟に重ねる。目を細めると、小舟にオレンジ色の帆がついた。"]
      ],
      ["team",
        ["和{p}一起给新邻居画张地图。", "Draw them a neighborhood map together.", "ふたりでご近所の地図を描く"],
        ["你画路，{p}标出吃的。新邻居笑着问：“沿着这串包子走就对了吧？”", "You draw the streets. {p} adds food stalls. “So we just follow this trail of buns?”", "あなたが道を描き、{p}が食べ物の絵を足す。「この肉まんをたどればいいんですね？」と隣人が笑った。"]
      ]
    ]
  },
  {
    kind: "law", val: 1,
    title: ["并排的名字", "Two names, side by side", "並んだふたつの名前"],
    body: [
      "小镇贴出公告，从今天起，同性伴侣也可以登记结婚了。花店的两位老板刚办完手续，正牵着手站在店门口，给路过的人送花。",
      "The town announces that same-sex couples can now register their marriages. The two florists have just registered theirs. They stand hand in hand outside the shop, giving flowers to passersby.",
      "今日から同性同士でも結婚の届け出ができると町からお知らせが届いた。さっそく届けを出した花屋のふたりが、店先で手をつないで道行く人に花を配っている。"
    ],
    choices: [
      ["celebrate",
        ["和{p}一起过去，祝两位老板新婚快乐。", "Take {p} over to congratulate them.", "{p}と一緒にお祝いを言いに行く"],
        ["两位老板笑着往你们手里各塞了一枝花。走出好远，{p}还在回头看那两个人并肩站在一起的样子。", "The beaming couple presses a flower into each of your hands. The scent follows you all the way down the street.", "満面の笑みでふたりが一輪ずつ花をくれた。ずいぶん歩いた先まで、花の香りがついてきた。"]
      ],
      ["talk",
        ["“对你来说，结婚意味着什么？”", "“What would marriage mean to you?”", "「結婚って、どんな意味があると思う？」"],
        ["{p}想了好一会儿。“大概就是填表的时候，看到家属那一栏，可以很自然地写下对方的名字吧。”", "{p} thinks for a while. “Maybe it’s getting to say each other’s names when someone asks about family.”", "{p}はしばらく考えた。「家族はって聞かれたとき、お互いの名前を言えることかな」"]
      ]
    ]
  },
  {
    kind: "law", val: -1,
    title: ["延期的表决", "A vote postponed", "延びた採決"],
    body: [
      "你和{p}收到邻镇一对老朋友的来信。两人一直盼着能登记结婚，可同性婚姻法案的表决又推迟了。这次的信只有短短几行，末尾还有一小片被擦花的墨迹。",
      "A neighboring town delays its vote on same-sex marriage again. Two old friends there had hoped to marry. Their letter today is only a few lines long.",
      "隣町で同性婚を認める法案の採決がまた延期された。婚姻届を出す日を待ちわびていた友人カップルから、短い手紙が届いた。"
    ],
    choices: [
      ["talk",
        ["告诉{p}，想到朋友们又得等下去，自己心里很难受。", "Tell {p} how the letter made you feel.", "手紙を読んで感じたことを{p}に話す"],
        ["“我也是。他们连庆祝的餐馆都挑好了。”{p}把信摊平，和你一起琢磨，回信里写些什么才能让朋友知道你们一直惦记着他们。", "“My heart hurts for them too.” {p} smooths the letter flat. Together you find words to let your friends know you’re thinking of them.", "「ふたりのことを思うと、胸が痛むね」{p}が手紙を広げた。気にかけていることをどう伝えようかと一緒に考えた。"]
      ],
      ["space",
        ["先不追问细节，约朋友们有空来小镇坐坐。", "Give your friends time without asking for details.", "詳しいことは聞かず、友人たちのペースを待つ"],
        ["你们一起写了封简短的回信。落款前，{p}又添了一句。“哪天想来河边坐坐，我们随时给你们留着座儿。”", "You and {p} send a simple note. “Whenever you feel like sitting by the river, there’s room here for both of you.”", "ふたりでひと言だけ返事を書いた。「川辺でのんびりしたくなったら、いつでもふたりの席を空けておくね」"]
      ]
    ]
  },
  {
    kind: "love", val: -1,
    title: ["喜糖什么时候发", "Wedding bells already?", "もう結婚の話？"],
    body: [
      "最近镇上接连办了几场婚礼。你和{p}去买梨，摊主也笑着打听你们什么时候发喜糖。刚才还在认真挑梨的{p}忽然不说话了。",
      "Wedding season has the whole town asking when you two will tie the knot. Even the fruit seller asks. {p} silently squeezes a pear.",
      "町は結婚ラッシュ。梨を買うだけでも「ふたりはいつ結婚するの？」と聞かれる。{p}は梨を握ったまま黙り込んだ。"
    ],
    choices: [
      ["space",
        ["“我们想慢慢来。梨怎么卖呀？”", "“We’re taking our time. How much for the pear?”", "「ゆっくり考えます。梨はおいくらですか？」"],
        ["摊主接过梨去称重。{p}松了口气，凑到你耳边。“还好你接了话，我刚才真不知道怎么答。”", "As the vendor weighs the pear, {p} lets out a breath and leans in. “Thanks for stepping in. I didn’t know what to say.”", "店の人が梨を量り始めた。{p}がほっと息をつき、耳元でささやく。「答えてくれて助かった。何て言えばいいか分からなかったよ」"]
      ],
      ["hide",
        ["跟着笑，装作自己毫不在意", "Laugh along as if it doesn’t bother you.", "気にならないふりをして一緒に笑う"],
        ["买回来的梨又甜又脆。一路上你们只聊梨，谁也没再提结婚的事。", "The pear is sweet and crisp. All the way home you talk about pears and nothing else.", "買った梨は甘くて歯ごたえもいい。帰り道、ふたりはずっと梨の話しかしなかった。"]
      ]
    ]
  },
  {
    kind: "love", val: 1,
    title: ["各有各的花期", "In our own time", "花はそれぞれの時に"],
    body: [
      "镇上添了一面故事墙，邀请大家写下自己喜欢的生活。有人相恋十年才结婚，有人决定不婚，也有人享受独居。每张纸条下面，都有人画了小花。",
      "Neighbors post stories on a wall. Some married after ten years together. Some chose never to marry. Others love living alone. Little flowers bloom below every note.",
      "町の掲示板にいろいろな暮らしの話が集まった。十年付き合って結婚した人、結婚しないと決めた人、ひとり暮らしを楽しむ人。どの紙にも花の絵がいっぱいだ。"
    ],
    choices: [
      ["talk",
        ["“你觉得，咱俩现在的步子合适吗？”", "“How does our pace feel to you?”", "「ふたりの今のペース、どう思う？」"],
        ["“我觉得刚刚好。”{p}低头看了看你们的脚。“不过走路的话，能不能慢一点？我想多牵一会儿手。”", "{p} looks down at your feet. “If we’re talking about walking, a bit slower. I’d like to hold your hand a little longer.”", "{p}が足元を見た。「歩く速さなら、もうちょっとゆっくりがいいな。長く手をつないでいられるから」"]
      ],
      ["celebrate",
        ["“咱们也写一张吧。去吃个甜点，给今天取个名字？”", "Invent an anniversary and go out for dessert.", "今日を記念日にして甘いものを食べに行く"],
        ["甜点端上来时，{p}已经在餐巾纸上起好了草稿。“两个人第一次点三份甜点纪念日。明年还过，好不好？”", "“The day we first ordered three desserts for two.” {p} wants to celebrate it again next year.", "「ふたりで初めて甘いものを三つ頼んだ日」来年もお祝いしよう、と{p}が言った。"]
      ]
    ]
  },
  {
    kind: "queer", val: -1,
    title: ["茶摊的闲话", "Talk at the tea stall", "茶店のひそひそ話"],
    body: [
      "最近镇上常有人议论同性情侣。你和{p}在茶摊坐下没多久，两位牵着手的姑娘从旁边经过。邻桌立刻有人指指点点。{p}端着茶杯，眉头皱了起来。",
      "Unkind remarks about gay people have become more common in town. As two women walk past the tea stall holding hands, a few people point and whisper.",
      "最近、町で同性愛者への心ない言葉を耳にする。ふたりの女性が手をつないで茶店の前を通ると、後ろで指をさしてひそひそ話す人がいた。"
    ],
    choices: [
      ["talk",
        ["等邻桌的人走远，轻声问{p}刚才听了有什么感受。", "Quietly ask {p} how that felt.", "そっと{p}に「今の、どう感じた？」と聞く"],
        ["“就是牵个手，为什么要被人说三道四呢？”{p}放下茶杯。你们聊起镇上哪些地方让人自在，哪些地方会让人下意识松开手。", "“They were only holding hands. Why should anyone judge them?” {p} puts the cup down. You talk about places in town where couples feel at ease, and others where they might let go of each other’s hands without thinking.", "「手をつないでいただけなのに、どうしてあれこれ言われるんだろう」{p}は湯飲みを置いた。安心して歩ける場所や、思わず手を離してしまう場所のことをふたりで話した。"]
      ],
      ["hide",
        ["怕一开口更尴尬，低下头继续喝茶。", "You want to talk but swallow the words.", "話したいけれど、言葉をのみ込む"],
        ["{p}抬眼看了看你，像是在等你说点什么。你很想问问{p}还好吗，话到嘴边，又咽了回去。", "{p} glances your way. You count the tea leaves at the bottom of your cup, keeping the words to yourself.", "{p}がこちらを見た。湯飲みの底の茶葉を数えながら、伝えたかった言葉を胸にしまった。"]
      ]
    ]
  },
  {
    kind: "queer", val: 1,
    title: ["彩虹下的座位", "A seat under the rainbow", "虹の下の席"],
    body: [
      "镇上的小店陆续挂出彩虹布条，欢迎同性情侣来约会。你和{p}路过常去的面馆，看见老板踮着脚，怎么也够不着门框的另一头。",
      "Shops are hanging rainbow ribbons to welcome same-sex couples on dates. At your usual noodle shop, the owner is on tiptoe trying to tie one up.",
      "町の店が次々に虹色の布を飾り、同性カップルのデートを歓迎している。行きつけの麺屋でも、店主が背伸びして布を結ぼうとしていた。"
    ],
    choices: [
      ["team",
        ["问老板需不需要帮忙，和{p}一人系一头。", "Offer to help, then each tie one end.", "店主に声をかけ、{p}と片方ずつ結ぶ"],
        ["风把彩虹吹成了一道拱门。老板钻过去试了试，又笑着钻回来。", "The wind lifts the rainbow into an arch. The owner ducks under it, grins, and comes right back through.", "風が吹いて虹のアーチができた。店主は試しにくぐって、にこにこしながらもう一度くぐった。"]
      ],
      ["celebrate",
        ["“今天就吃这家吧。咱们进去庆祝一下？”", "Share a meal to celebrate the change.", "{p}と席に着いて、町の変化を祝う"],
        ["面一上桌，{p}就举起茶杯。“敬这条街！”两只杯子轻轻一碰。往窗外看，对面又有一家店挂起了彩虹。", "“To this street.” Two cups clink softly. Outside, another rainbow goes up.", "「この通りに乾杯」湯飲みがこつんと鳴った。窓の向こうで、また一軒、虹色の布が揺れ始めた。"]
      ]
    ]
  }
];
