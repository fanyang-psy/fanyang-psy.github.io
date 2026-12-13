// Independent events in the fictional river town. Locales follow the order in STORY.
const EVENTS = [
  {
    kind: "illness", val: -1,
    title: ["空了的长街", "Empty tables", "静かな大通り"],
    body: [
      "镇上出现传染病，街坊的长桌宴取消了。{p}望着满篮点心。“我从早上就开始包了。”",
      "An outbreak in town has put a stop to the neighborhood supper. {p} looks at a basket of pastries. “I’ve been folding these since dawn.”",
      "町で感染症が広がり、通りに長机を並べる食事会が中止になった。「朝から包んだのにな」{p}が籠いっぱいのお菓子を見つめた。"
    ],
    choices: [
      ["talk",
        ["“我也好失望。最想给谁尝尝？”", "“I’m disappointed too. Who were these for?”", "「残念だね。誰に一番食べてほしかった？」"],
        ["“你呀。”篮底那只歪歪扭扭的小鱼馅饼，是特地留给你的。", "“You, actually.” A lopsided fish-shaped pastry at the bottom of the basket has your name on it.", "「そりゃ、{me}だよ」籠の底に、あなたのための少しいびつな魚の形のパイがあった。"]
      ],
      ["team",
        ["一起把拿手点心画成食谱", "Make an illustrated recipe together.", "ふたりで絵入りのレシピを作る"],
        ["{p}口述，你画图。画到第八步，终于弄懂了那对小鱼鳍是怎么捏的。", "{p} dictates and you draw. By step eight, you finally understand how to pinch those tiny fins.", "{p}が手順を話し、あなたが絵を描く。八つ目の手順で、あの小さなひれの作り方がやっとわかった。"]
      ]
    ]
  },
  {
    kind: "illness", val: 1,
    title: ["又听见锣声", "The stage is back", "太鼓が帰ってきた"],
    body: [
      "镇上的疫情渐渐平息，演员们也陆续康复。停演多时的老戏台又响起了锣鼓。{p}跟着节拍敲了敲桌子。",
      "As the outbreak eases and the actors recover, the old theater reopens. The drums start up again. {p} taps along on the table.",
      "町の流行も落ち着き、役者たちも次々に元気を取り戻した。久しぶりに芝居小屋から太鼓の音が響く。{p}の指が机の上で拍子を取った。"
    ],
    choices: [
      ["celebrate",
        ["邀对方来一场窗边双人舞", "Ask for a dance by the window.", "窓辺で一曲踊ろうと誘う"],
        ["你们跳得各有各的拍子，最后倒是一起踩中了同一块松动的地板。", "You dance to completely different beats but hit the same squeaky floorboard in perfect time.", "足取りはばらばらなのに、きしむ床板を踏む瞬間だけはぴたりとそろった。"]
      ],
      ["space",
        ["“你想看就去吧。我想在家听。”", "“Go if you like. I’d love to listen from here.”", "「行きたかったら行ってね。ここで音を楽しみたいな」"],
        ["{p}回来时学会了两句唱词。你正好会哼剩下那半段。", "{p} comes home knowing two lines. As it happens, you can hum the rest.", "{p}は歌を二行覚えて帰ってきた。続きなら、あなたが鼻歌で歌える。"]
      ]
    ]
  },
  {
    kind: "weather", val: -1,
    title: ["晒蔫了的夏天", "Too hot to sit still", "暑さの続く町"],
    body: [
      "天气连续热了好几天。你和{p}坐在沙发上，刚靠在一起，就热得忍不住往旁边挪了挪。",
      "It has been hot for days. You and {p} are sitting on the sofa. As soon as you snuggle up, you both move apart because of the heat.",
      "暑い日が何日も続いている。{p}とソファで寄り添って座っていたけれど、あまりの暑さにふたりとも少し離れた。"
    ],
    choices: [
      ["space",
        ["“太热了，我们先坐开一点吧，等凉快了再抱抱。”", "“It’s so hot. Let’s sit a little apart and cuddle when it cools down.”", "「暑いから、少し離れて座ろうか。涼しくなったらまたぎゅっとしようね」"],
        ["{p}笑着说：“好啊，反正能和你待在一起就很开心。”你们各自坐得舒服了一些，继续聊着天。", "{p} smiles. “Sure. I’m happy just spending time with you.” You both get comfortable and keep chatting.", "{p}は笑って言った。「うん。一緒にいられるだけでうれしいよ」ふたりは楽な姿勢で座り直し、おしゃべりを続けた。"]
      ],
      ["team",
        ["“我去切点冰西瓜，你把风扇打开，好不好？”", "“I’ll cut up some chilled watermelon. Could you turn on the fan?”", "「冷えたスイカを切ってくるね。扇風機をつけてくれる？」"],
        ["{p}打开风扇，你端来一盘冰西瓜。你们边吹风边吃西瓜，{p}笑着说：“这下舒服多了！”", "{p} turns on the fan, and you bring over a plate of chilled watermelon. Enjoying the breeze and the fruit, {p} smiles. “That’s much better!”", "{p}が扇風機をつけ、あなたは冷えたスイカを運んだ。風に当たりながらスイカを食べて、{p}は笑った。「これでだいぶ涼しくなったね！」"]
      ]
    ]
  },
  {
    kind: "weather", val: -1,
    title: ["隔着一场雨", "Rain between us", "雨に隔てられて"],
    body: [
      "暴雨让渡船停航。隔着窄窄的河，你看见{p}站在对岸的檐下。盼了一天的散步泡汤了。",
      "A downpour stops the ferry. Across the narrow river, you see {p} under an awning. So much for the walk you’d looked forward to all day.",
      "大雨で渡し舟が止まった。細い川の向こう、軒下に{p}が見える。朝から楽しみにしていた散歩はお預けだ。"
    ],
    choices: [
      ["talk",
        ["在纸上写大字“改天也想见你”", "Hold up a note. “Rain check? I still want that walk.”", "紙に大きく「また一緒に歩こう」と書いて見せる"],
        ["对岸举起一张更大的纸，上面只写了一个字。“好！”", "An even bigger sheet goes up across the river. Just one word. “Yes!”", "向こう岸でもっと大きな紙が上がった。ひと言だけ、「うん！」"]
      ],
      ["hide",
        ["怕显得太失落，装作没看见", "Hide your disappointment. Pretend you didn’t see.", "がっかりした顔を見られたくなくて、気づかないふり"],
        ["你盯着屋檐滴下的水。再抬起头时，对岸那只挥着的手已经放下了。", "You watch the rain trickle off the roof. When you look up again, the waving hand across the river has gone still.", "軒から落ちる雨粒を見つめた。顔を上げると、対岸で振られていた手はもう下りていた。"]
      ]
    ]
  },
  {
    kind: "move", val: -1,
    title: ["多走两条街", "Two streets farther", "二本向こうの通り"],
    body: [
      "你刚搬进新住处。以前{p}下班顺路就能见你，如今得绕两条街。走惯了的那条小路，忽然有点让人舍不得。",
      "You’ve moved. {p} used to pass your door on the way home from work. Now it’s a two-street detour. You miss that little lane already.",
      "引っ越したばかりの新居。前は{p}が仕事帰りに通りかかったけれど、今度は通りを二本回り道する。あの路地がもう恋しい。"
    ],
    choices: [
      ["team",
        ["一起找一条新近路", "Scout a new shortcut together.", "一緒に新しい近道を探す"],
        ["近路没找到，倒找到一家烤饼铺。{p}咬了一口。“以后就绕这条路吧。”", "No shortcut, but you find a bakery. {p} takes one bite. “Let’s always go the long way.”", "近道はなかったけれど、焼き菓子の店を見つけた。{p}がひと口かじる。「これからはこっちを回ろうよ」"]
      ],
      ["talk",
        ["“我怕以后见不到你那么多次了。”", "“I’m afraid I won’t see you as often.”", "「今までみたいに会えなくなるのが心配で」"],
        ["“那我招了。”{p}笑了。“原来那条路，我也绕了一条街。”", "“Confession time.” {p} smiles. “That old lane was a detour too.”", "「白状するね」{p}が笑った。「前の道だって、実は一本遠回りしてたんだ」"]
      ]
    ]
  },
  {
    kind: "move", val: 0,
    title: ["新来的邻居", "New neighbors", "新しいお隣さん"],
    body: [
      "巷口搬来一家人，行李堆得比人还高。新邻居从箱子里摸出两颗橘子。“两位，哪儿能看见河？”",
      "A family moves into the lane, nearly invisible behind their boxes. A new neighbor holds out two oranges. “Where’s the best view of the river?”",
      "路地に越してきた家族の荷物が、背丈より高く積んである。新しい隣人が箱からみかんをふたつ取り出した。「川がよく見えるのはどこですか？」"
    ],
    choices: [
      ["celebrate",
        ["带路去桥头，顺便和{p}看晚霞", "Show them the bridge, then stay for sunset with {p}.", "橋まで案内して、{p}と夕焼けを眺める"],
        ["你们坐下来分橘子。{p}挑了一瓣举到天边，正好补圆那半个夕阳。", "You sit and share an orange. {p} holds up one segment to fill in the missing half of the setting sun.", "腰を下ろしてみかんを分けた。{p}がひと房かざすと、沈みかけの夕日がまん丸になった。"]
      ],
      ["team",
        ["两人合画一张街巷小地图", "Draw them a neighborhood map together.", "ふたりでご近所の地図を描く"],
        ["你画路，{p}标出吃的。新邻居笑着问：“沿着这串包子走就对了吧？”", "You draw the streets. {p} adds food stalls. “So we just follow this trail of buns?”", "あなたが道を描き、{p}が食べ物の絵を足す。「この肉まんをたどればいいんですね？」と隣人が笑った。"]
      ]
    ]
  },
  {
    kind: "law", val: 1,
    title: ["并排的名字", "Two names, side by side", "並んだふたつの名前"],
    body: [
      "小镇通过了新法，同性伴侣也能登记结婚了。花店的两位老板牵着手出来，给每个路过的人送一枝花。",
      "The town passes a law allowing same-sex couples to marry. The two florists step outside hand in hand, offering a flower to everyone who passes.",
      "町で新しい法律が成立し、同性同士でも結婚の届け出ができるようになった。花屋を営むふたりが手をつないで店先に立ち、道行く人に花を配っている。"
    ],
    choices: [
      ["celebrate",
        ["跟{p}一起上前道喜", "Take {p} over to congratulate them.", "{p}と一緒にお祝いを言いに行く"],
        ["两位老板笑着往你们手里各塞了一枝花。走出好远，街上还飘着花香。", "The beaming couple presses a flower into each of your hands. The scent follows you all the way down the street.", "満面の笑みでふたりが一輪ずつ花をくれた。ずいぶん歩いた先まで、花の香りがついてきた。"]
      ],
      ["talk",
        ["“对你来说，结婚意味着什么？”", "“What would marriage mean to you?”", "「結婚って、どんな意味があると思う？」"],
        ["{p}想了好一会儿。“大概是，有人问起家人的时候，能说出彼此的名字。”", "{p} thinks for a while. “Maybe it’s getting to say each other’s names when someone asks about family.”", "{p}はしばらく考えた。「家族はって聞かれたとき、お互いの名前を言えることかな」"]
      ]
    ]
  },
  {
    kind: "law", val: -1,
    title: ["延期的表决", "A vote postponed", "延びた採決"],
    body: [
      "邻镇又推迟了同性婚姻法案的表决。住在那里的两位老朋友原本盼着登记结婚，今天寄来的信只有短短几行。",
      "A neighboring town delays its vote on same-sex marriage again. Two old friends there had hoped to marry. Their letter today is only a few lines long.",
      "隣町で同性婚を認める法案の採決がまた延期された。婚姻届を出す日を待ちわびていた友人カップルから、短い手紙が届いた。"
    ],
    choices: [
      ["talk",
        ["和{p}说说读完信的心情", "Tell {p} how the letter made you feel.", "手紙を読んで感じたことを{p}に話す"],
        ["“我也替他们难过。”{p}把信摊平，陪你想了很久，怎样把惦念写进回信。", "“My heart hurts for them too.” {p} smooths the letter flat. Together you find words to let your friends know you’re thinking of them.", "「ふたりのことを思うと、胸が痛むね」{p}が手紙を広げた。気にかけていることをどう伝えようかと一緒に考えた。"]
      ],
      ["space",
        ["放下追问，给朋友留点时间", "Give your friends time without asking for details.", "詳しいことは聞かず、友人たちのペースを待つ"],
        ["你和{p}在回信里留下一句。“想来河边坐坐，随时有你们的位置。”", "You and {p} send a simple note. “Whenever you feel like sitting by the river, there’s room here for both of you.”", "ふたりでひと言だけ返事を書いた。「川辺でのんびりしたくなったら、いつでもふたりの席を空けておくね」"]
      ]
    ]
  },
  {
    kind: "love", val: -1,
    title: ["喜糖什么时候发", "Wedding bells already?", "もう結婚の話？"],
    body: [
      "近来镇上喜事连连，连买个梨都有人问你们什么时候结婚。{p}捏着那只梨，半天没吭声。",
      "Wedding season has the whole town asking when you two will tie the knot. Even the fruit seller asks. {p} silently squeezes a pear.",
      "町は結婚ラッシュ。梨を買うだけでも「ふたりはいつ結婚するの？」と聞かれる。{p}は梨を握ったまま黙り込んだ。"
    ],
    choices: [
      ["space",
        ["“我们想慢慢来。梨怎么卖呀？”", "“We’re taking our time. How much for the pear?”", "「ゆっくり考えます。梨はおいくらですか？」"],
        ["{p}松了口气，把那只梨递过来。上面浅浅的指印刚好够你数出五个。", "{p} exhales and hands you the pear. You count five faint fingerprints.", "{p}がほっと息をつき、梨を差し出した。うっすらと指の跡が五本ついていた。"]
      ],
      ["hide",
        ["跟着笑，装作自己毫不在意", "Laugh along as if it doesn’t bother you.", "気にならないふりをして一緒に笑う"],
        ["买回来的梨又甜又脆。一路上你们只聊梨，谁也没提刚才那句话。", "The pear is sweet and crisp. All the way home you talk about pears and nothing else.", "買った梨は甘くて歯ごたえもいい。帰り道、ふたりはずっと梨の話しかしなかった。"]
      ]
    ]
  },
  {
    kind: "love", val: 1,
    title: ["各有各的花期", "In our own time", "花はそれぞれの時に"],
    body: [
      "小镇新添了一面故事墙。有人相恋十年才结婚，有人决定不婚，也有人喜欢独自生活。每张纸条下都画满了小花。",
      "Neighbors post stories on a wall. Some married after ten years together. Some chose never to marry. Others love living alone. Little flowers bloom below every note.",
      "町の掲示板にいろいろな暮らしの話が集まった。十年付き合って結婚した人、結婚しないと決めた人、ひとり暮らしを楽しむ人。どの紙にも花の絵がいっぱいだ。"
    ],
    choices: [
      ["talk",
        ["“咱俩现在的步子，合适吗？”", "“How does our pace feel to you?”", "「ふたりの今のペース、どう思う？」"],
        ["{p}低头看了看你们的脚。“走路的话，能不能再慢一点？我想多牵一会儿手。”", "{p} looks down at your feet. “If we’re talking about walking, a bit slower. I’d like to hold your hand a little longer.”", "{p}が足元を見た。「歩く速さなら、もうちょっとゆっくりがいいな。長く手をつないでいられるから」"]
      ],
      ["celebrate",
        ["给今天取个纪念日，去吃甜点", "Invent an anniversary and go out for dessert.", "今日を記念日にして甘いものを食べに行く"],
        ["“第一次一起点三份甜点纪念日。”{p}提议明年也要照办。", "“The day we first ordered three desserts for two.” {p} wants to celebrate it again next year.", "「ふたりで初めて甘いものを三つ頼んだ日」来年もお祝いしよう、と{p}が言った。"]
      ]
    ]
  },
  {
    kind: "queer", val: -1,
    title: ["茶摊的闲话", "Talk at the tea stall", "茶店のひそひそ話"],
    body: [
      "最近镇上多了些对同性恋者不友善的议论。茶摊旁，两位牵着手的姑娘刚走过去，身后就有人指指点点。",
      "Unkind remarks about gay people have become more common in town. As two women walk past the tea stall holding hands, a few people point and whisper.",
      "最近、町で同性愛者への心ない言葉を耳にする。ふたりの女性が手をつないで茶店の前を通ると、後ろで指をさしてひそひそ話す人がいた。"
    ],
    choices: [
      ["talk",
        ["悄悄问{p}听了心里怎么样", "Quietly ask {p} how that felt.", "そっと{p}に「今の、どう感じた？」と聞く"],
        ["{p}轻声说：“明明只是牵个手，为什么要被议论呢？”你们聊了聊，怎样才能让每一对情侣都自在地相处。", "{p} says quietly, “They were just holding hands. Why should anyone judge them for that?” You talk about how every couple could feel comfortable being together.", "{p}がそっと言った。「ただ手をつないでいるだけなのに、どうして噂されなきゃいけないんだろう」どのカップルも自然に過ごせるにはどうしたらいいか、二人で話した。"]
      ],
      ["hide",
        ["明明想聊，却把话咽了回去", "You want to talk but swallow the words.", "話したいけれど、言葉をのみ込む"],
        ["{p}看了看你。你低头数着杯底的茶叶，想好的那句话留在了心里。", "{p} glances your way. You count the tea leaves at the bottom of your cup, keeping the words to yourself.", "{p}がこちらを見た。湯飲みの底の茶葉を数えながら、伝えたかった言葉を胸にしまった。"]
      ]
    ]
  },
  {
    kind: "queer", val: 1,
    title: ["彩虹下的座位", "A seat under the rainbow", "虹の下の席"],
    body: [
      "镇上的小店接连挂出彩虹布条，欢迎同性情侣自在约会。常去的面馆也挂了一条，老板正踮脚往高处系。",
      "Shops are hanging rainbow ribbons to welcome same-sex couples on dates. At your usual noodle shop, the owner is on tiptoe trying to tie one up.",
      "町の店が次々に虹色の布を飾り、同性カップルのデートを歓迎している。行きつけの麺屋でも、店主が背伸びして布を結ぼうとしていた。"
    ],
    choices: [
      ["team",
        ["问过老板，和{p}一人系一头", "Offer to help, then each tie one end.", "店主に声をかけ、{p}と片方ずつ結ぶ"],
        ["风把彩虹吹成了一道拱门。老板钻过去试了试，又笑着钻回来。", "The wind lifts the rainbow into an arch. The owner ducks under it, grins, and comes right back through.", "風が吹いて虹のアーチができた。店主は試しにくぐって、にこにこしながらもう一度くぐった。"]
      ],
      ["celebrate",
        ["和{p}坐下来，庆祝小镇的变化", "Share a meal to celebrate the change.", "{p}と席に着いて、町の変化を祝う"],
        ["“敬这条街。”两只茶杯轻轻一碰。窗外又有一家店挂起了彩虹。", "“To this street.” Two cups clink softly. Outside, another rainbow goes up.", "「この通りに乾杯」湯飲みがこつんと鳴った。窓の向こうで、また一軒、虹色の布が揺れ始めた。"]
      ]
    ]
  }
];
