// V25 fixed narrative, indexed by zero-based day; zh / en / ja.
const V25_DAILY={
  "0": {
    "title": [
      "第一盏鱼灯",
      "Our first fish lantern",
      "ふたりの魚灯"
    ],
    "body": [
      "昨天在河边告白以后，你回到家还忍不住笑。今天是你们第一次正式约会。路过小镇工坊时，{p}被橱窗里一盏歪尾巴的鱼灯逗笑了，拉着你进去。挑颜料的时候，{p}偷偷在灯纸背面写下一行字，又赶紧翻过来。“不许偷看！等到纪念日，我们再一起打开，好不好？”",
      "You were still smiling when you got home after yesterday's confession by the river. Today is your first official date. At the workshop window, a crooked-tailed fish lantern makes {p} laugh, and you go inside together. While you choose paints, {p} scribbles something on the paper and quickly turns it over. “No peeking! Let's open it together on our anniversary, okay?”",
      "昨日、川辺で告白してから、家に帰ってもつい笑顔になった。今日は初めての正式なデート。工房の窓に並ぶしっぽの曲がった魚灯を見て、{p}が笑い、ふたりで中に入った。絵の具を選ぶ間に、{p}は紙の裏に何か書いて、さっと裏返した。「まだ見ちゃだめ。記念日に一緒に開けようよ」"
    ],
    "choices": [
      [
        "growth",
        [
          "好啊！不过你得负责扶纸，我画的鱼可能会游歪。",
          "Deal! Hold the paper for me. My fish might swim a little crooked.",
          "いいよ！ 紙を押さえてね。私の魚、曲がって泳ぐかも。"
        ],
        [
          "{p}认真扶住纸角。第一片鱼鳞果然画歪了，你们看了一眼对方，同时笑出声。",
          "{p} holds the corners carefully. The very first scale comes out crooked. You exchange a glance and burst out laughing.",
          "{p}が紙の端をしっかり押さえる。最初のうろこはやっぱり曲がった。顔を見合わせて、ふたりで笑った。"
        ]
      ],
      [
        "date",
        [
          "那拉钩！不过你也不许提前告诉我。",
          "Pinky promise! You're not allowed to tell me early, either.",
          "指切りね！ そっちも先に教えちゃだめだよ。"
        ],
        [
          "你们勾住小指。松开时，{p}的小指上也沾了一点你手上的颜料。",
          "You link pinkies. When you let go, a little of your paint has rubbed off on {p}’s hand.",
          "小指を絡めて指切りした。指を離すと、{p}の小指にも絵の具が少しついていた。"
        ]
      ],
      [
        "soft",
        [
          "好啊。你先画一边，我来画另一边。",
          "Sure. You paint one side, I’ll paint the other.",
          "いいよ。片側ずつ描いてみようか。"
        ],
        [
          "{p}画完第一片鱼鳞，把纸推到你面前。“换你啦。”",
          "{p} paints the first scale and slides the paper over. “Your turn.”",
          "{p}がうろこを一枚描いて、紙をすっと差し出した。「次はそっちの番ね」"
        ]
      ]
    ]
  },
  "1": {
    "title": [
      "多等了十分钟",
      "Ten minutes late",
      "待ち合わせから十分"
    ],
    "body": [
      "离约好的时间已经过去十分钟。你在河边的咖啡馆里看了好几次手机，正想打电话，{p}气喘吁吁地推门进来。“对不起，公交车堵在桥上了。我光顾着着急，忘了给你发消息。”",
      "It’s ten minutes past the time you agreed to meet at the riverside café. You’re about to call when {p} rushes in, out of breath. “I’m sorry! The bus got stuck on the bridge. I was so worried about being late that I forgot to text.”",
      "川沿いのカフェで待つこと十分。何度もスマホを見て、電話をかけようとしたところに、{p}が息を切らして飛び込んできた。「ごめん！ 橋の上でバスが渋滞に巻き込まれて。焦って連絡するの忘れてた」"
    ],
    "choices": [
      [
        "repair",
        [
          "一直没消息，我有点担心。下次可能迟到，先跟我说一声好吗？",
          "I got worried when I didn’t hear from you. Could you text if you think you’ll be late next time?",
          "連絡がなくて心配したよ。今度から遅れそうなときは一言もらえる？"
        ],
        [
          "{p}点点头。“下次就算还不知道会晚多久，我也先告诉你。”",
          "{p} nods. “Next time I’ll text right away, even if I don’t know how late I’ll be.”",
          "{p}がうなずいた。「今度はどのくらい遅れるか分からなくても、先に連絡するね」"
        ]
      ],
      [
        "soft",
        [
          "先坐下来喝口水吧。缓过来我们再聊。",
          "Sit down and have some water. We can talk once you’ve caught your breath.",
          "まず座ってお水飲もうよ。落ち着いたら話そう。"
        ],
        [
          "你把水杯往前推了推。{p}喝了两口，终于喘匀了气。“你等了很久吧？”",
          "You slide a glass over. After a couple of sips, {p} catches their breath. “Were you waiting long?”",
          "水を差し出すと、{p}は二口飲んで息を整えた。「ずいぶん待ったよね？」"
        ]
      ],
      [
        "pressure",
        [
          "我一直在等，你至少可以告诉我一声吧？",
          "I've been waiting. Couldn't you at least have let me know?",
          "ずっと待ってたんだよ。せめて一言くらい連絡できなかった？"
        ],
        [
          "{p}把还没来得及脱下的外套搭在椅背上。“对不起……我不是故意让你等的。”你还没有消气，{p}也没再解释。",
          "{p} hangs their coat on the chair. “I'm sorry... I didn't mean to keep you waiting.” You're still upset, and {p} doesn't try to explain further.",
          "{p}が上着を椅子に掛けた。「ごめん……待たせるつもりじゃなかったんだ」あなたの気持ちはまだ落ち着かず、{p}もそれ以上は説明しなかった。"
        ]
      ]
    ]
  },
  "2": {
    "title": [
      "可以牵手吗？",
      "Can I hold your hand?",
      "手、つないでもいい？"
    ],
    "body": [
      "沿着河往前走，{p}的手背轻轻碰到了你的手。走了几步，又碰了一下。这回，{p}干脆停了下来。“以前一起去图书馆，我就想问了。现在，可以牵你的手吗？”",
      "As you walk along the river, the back of {p}’s hand brushes yours. A few steps later it happens again. This time, {p} stops. “I used to want to ask you this on our walks to the library. Can I hold your hand?”",
      "川沿いを歩いていると、{p}の手の甲があなたの手に触れた。少し歩くと、もう一度。今度は{p}が足を止めた。「昔、一緒に図書館に行くときから聞きたかったんだ。手、つないでもいい？」"
    ],
    "choices": [
      [
        "date",
        [
          "当然可以。其实我也想牵。",
          "Yes. I’ve been wanting to, too.",
          "うん。私もつなぎたかった。"
        ],
        [
          "你伸出手，{p}轻轻握住了。走到桥头，你们又默契地绕了个远路。",
          "You hold out your hand and {p} takes it. At the bridge you both turn toward the longer way home.",
          "差し出した手を{p}がそっと握った。橋のたもとで、どちらからともなく遠回りの道を選んだ。"
        ]
      ],
      [
        "soft",
        [
          "我还有点害羞，今天先并肩走吧。",
          "I’m still a little shy. Can we just walk side by side today?",
          "まだちょっと照れるな。今日はこのまま並んで歩こう。"
        ],
        [
          "“好啊。”{p}把手揣进口袋，放慢了脚步，和你并肩走到桥边。",
          "“Sure.” {p} slips both hands into their pockets and matches your pace all the way to the bridge.",
          "「いいよ」{p}は両手をポケットに入れ、橋まであなたの歩幅に合わせてくれた。"
        ]
      ],
      [
        "growth",
        [
          "我还没准备好牵手，不过跟你这样散步就已经很开心了。你呢？",
          "I'm not quite ready to hold hands, but I'm really enjoying walking with you. How about you?",
          "手をつなぐのはまだ少し照れるけど、こうして散歩するだけでも楽しいよ。そっちは？"
        ],
        [
          "你说，像现在这样沿河散步，你就觉得很亲近。{p}也认真想了想。",
          "You explain that even a walk like this makes you feel close. {p} thinks it over for a moment.",
          "こうして川沿いを歩くだけでも親しくなれた気がすると伝えると、{p}も少し考えた。"
        ]
      ]
    ]
  },
  "3": {
    "title": [
      "最后一颗草莓",
      "The last strawberry",
      "最後のいちご"
    ],
    "body": [
      "蛋糕只剩最后一颗草莓。{p}假装没看见，你也假装没看见。“我们是不是有点傻？”",
      "One strawberry remains. Both pretend not to see it. “Aren't we silly?”",
      "いちごが一つ残った。二人とも見ないふり。「なんかおかしいね」"
    ],
    "choices": [
      [
        "date",
        [
          "切成两半。",
          "Split it.",
          "半分にする。"
        ],
        [
          "{p}严肃地比较两半的大小，然后笑出了声。",
          "{p} inspects the halves solemnly, then laughs.",
          "真剣に大きさを比べ、吹き出した。"
        ]
      ],
      [
        "growth",
        [
          "我喜欢草莓，下次还想吃。",
          "I love strawberries. Let's have more next time.",
          "いちごが好き。また食べたい。"
        ],
        [
          "“记下了。”{p}举起叉子。",
          "“Noted.” {p} raises the fork.",
          "「覚えた」フォークを上げる。"
        ]
      ],
      [
        "soft",
        [
          "你吃吧。我今天其实更想喝点热汤。",
          "You have it. I'm actually craving some warm soup today.",
          "食べていいよ。今日は温かいスープが飲みたい気分なんだ。"
        ],
        [
          "{p}吃掉草莓，问你喜欢哪家汤店。",
          "{p} eats it and asks about your favorite soup shop.",
          "いちごを食べ、好きなスープの店を聞く。"
        ]
      ]
    ]
  },
  "4": {
    "title": [
      "旧书里的名字",
      "A name in an old book",
      "古い本の名前"
    ],
    "body": [
      "你们在旧书店闲逛，看到一本以前上课用过的教材，想起还是同学的时候。{p}笑着说：“以前你总说在图书馆只待一会儿，结果我每次都陪你待到关门。现在想起来还挺好玩的。”",
      "Browsing a secondhand bookshop, you spot a textbook from your school days. {p} laughs. “You always said you'd only be at the library a little longer, and I always stayed until closing. It's funny looking back.”",
      "古本屋で昔授業で使った教科書を見つけ、同級生だった頃を思い出す。{p}が笑う。「図書館であと少しって言うたびに、結局閉館まで付き合ってたね。今思うと面白いな」"
    ],
    "choices": [
      [
        "date",
        [
          "谢谢你以前愿意陪我。下次想先回去，也可以直接告诉我。",
          "Thanks for keeping me company back then. Next time, you can just tell me if you'd rather head home.",
          "あの時は付き合ってくれてありがとう。次は先に帰りたくなったら言ってね。"
        ],
        [
          "{p}笑了：“好啊。下次我困了就先回去，你也不用为了陪我硬撑。”",
          "{p} smiles. “Okay. Next time I'll head home if I'm tired, and you don't have to stay up for me either.”",
          "{p}が笑う。「うん。次は眠くなったら先に帰るね。そっちも無理して付き合わなくていいからね」"
        ]
      ],
      [
        "growth",
        [
          "说起来，你最近在看什么书？",
          "Speaking of books, what have you been reading lately?",
          "そういえば、最近は何を読んでるの？"
        ],
        [
          "{p}翻出手机里的收藏清单。",
          "{p} opens a list of saved titles.",
          "スマホのリストを見せる。"
        ]
      ],
      [
        "soft",
        [
          "一起挑一本书，各读各的。",
          "Pick books and read quietly together.",
          "本を選び、隣でそれぞれ読む。"
        ],
        [
          "书页翻动的声音很轻。",
          "Pages turn quietly.",
          "ページをめくる音が静かに響く。"
        ]
      ]
    ]
  },
  "5": {
    "title": [
      "雨下得正好",
      "Unexpected rain",
      "突然の雨"
    ],
    "body": [
      "走到石桥时下起雨。{p}拿出一把小伞。",
      "Rain starts on the stone bridge. {p} takes out a small umbrella.",
      "石橋で雨が降り出す。{p}が小さな傘を出す。"
    ],
    "choices": [
      [
        "date",
        [
          "一起跑到屋檐下吧。",
          "Let's run under the eaves.",
          "軒下まで走ろう。"
        ],
        [
          "你们跑得太快，停下来时都笑了。",
          "You run too fast and laugh when you stop.",
          "走りすぎて、止まったときに笑った。"
        ]
      ],
      [
        "depend",
        [
          "我来撑伞，你找路。",
          "I'll hold the umbrella; you navigate.",
          "傘は持つから道を見て。"
        ],
        [
          "{p}指了指前面的咖啡馆。",
          "{p} points toward a café.",
          "前のカフェを指さす。"
        ]
      ],
      [
        "soft",
        [
          "等雨小一点再走吧。",
          "Let's wait for the rain to ease.",
          "小降りになるまで待とう。"
        ],
        [
          "你们站在屋檐下听雨。",
          "You listen to the rain under the eaves.",
          "軒下で雨音を聞く。"
        ]
      ]
    ]
  },
  "7": {
    "title": [
      "给鱼灯搭骨架",
      "Building the frame",
      "魚灯の骨組み"
    ],
    "body": [
      "工坊里，{p}把竹条摆成一排。“我们是不是该先量尺寸？”",
      "At the workshop, {p} lines up bamboo strips. “Should we measure first?”",
      "工房で竹ひごを並べる。「先に寸法を測ろうか？」"
    ],
    "choices": [
      [
        "growth",
        [
          "你来量，我来剪。",
          "You measure, I'll cut.",
          "測ってくれたら切るね。"
        ],
        [
          "{p}拿起尺子，一条条标好。",
          "{p} marks each strip.",
          "一本ずつ印をつける。"
        ]
      ],
      [
        "depend",
        [
          "这个结怎么系？教教我。",
          "How do you tie this knot? Show me.",
          "この結び方を教えて。"
        ],
        [
          "{p}示范两次，你终于系对了。",
          "After two demonstrations, you get it.",
          "二度教えてもらい、結べた。"
        ]
      ],
      [
        "soft",
        [
          "先做一小块试试，不急。",
          "Let's try a small part first.",
          "まず小さく試そう。"
        ],
        [
          "你们留下了一段试验用的竹条。",
          "You keep a spare test strip.",
          "試作用の竹ひごを残した。"
        ]
      ]
    ]
  },
  "8": {
    "title": [
      "不能看的那一面",
      "The hidden side",
      "見てはいけない裏側"
    ],
    "body": [
      "今天回到工坊给鱼灯上色。你拿起画笔，差点把鱼灯翻到写着秘密的那一面。{p}赶紧拿张纸遮住。“等等，里面那句话还没到公开的时候呢。”",
      "You return to the workshop to paint the lantern. As you pick up a brush, you nearly turn the lantern over to its hidden message. {p} quickly covers it. “Wait, it's not time to reveal that note yet.”",
      "工房に戻って魚灯に色を塗る。筆を取って裏返しかけると、{p}は急いで紙で隠した。「待って、中の言葉はまだ秘密だよ」"
    ],
    "choices": [
      [
        "date",
        [
          "我只看外面，放心。",
          "Only the outside, promise.",
          "外だけ見るよ。"
        ],
        [
          "{p}把纸移开一点，还是挡着字。",
          "{p} moves the cover, still hiding the words.",
          "紙を少しずらすが、文字は隠したまま。"
        ]
      ],
      [
        "growth",
        [
          "你这个颜色搭得真好。",
          "That's a lovely color combination.",
          "色の組み合わせ、いいね。"
        ],
        [
          "{p}又试了一点颜色。",
          "{p} tries another touch of color.",
          "もう少し色を試す。"
        ]
      ],
      [
        "soft",
        [
          "先放着，喝杯水吧。",
          "Let's take a water break.",
          "少し休憩しよう。"
        ],
        [
          "画笔被摆回桌边。",
          "The brushes return to the table.",
          "筆を机に置く。"
        ]
      ]
    ]
  },
  "9": {
    "title": [
      "下班后的热汤",
      "Soup after work",
      "帰宅後のスープ"
    ],
    "body": [
      "你忙了一整天，{p}提着热汤来到门口。“走得太快，可能洒了一点。”",
      "After your long day, {p} arrives with soup. “I walked too fast. Might've spilled a little.”",
      "忙しい一日のあと、{p}がスープを持って来る。「急いだから少しこぼれたかも」"
    ],
    "choices": [
      [
        "depend",
        [
          "进来吧，我们一起喝。",
          "Come in, let's share it.",
          "入って。一緒に飲もう。"
        ],
        [
          "{p}找了两把勺子。",
          "{p} finds two spoons.",
          "スプーンを二つ出す。"
        ]
      ],
      [
        "esteem",
        [
          "谢谢你，今天这份汤来得正好。",
          "Thank you. This soup is perfect timing.",
          "ありがとう。ちょうど欲しかった。"
        ],
        [
          "{p}松了口气：“那就没白跑。”",
          "{p} relaxes. “Worth the walk, then.”",
          "ほっとする。「来てよかった」"
        ]
      ],
      [
        "soft",
        [
          "我今天想早点独处休息，明天再见。",
          "I need a quiet night. See you tomorrow.",
          "今日は一人で早く休みたい。また明日ね。"
        ],
        [
          "“好，汤放这儿。明天见。”",
          "“Okay. Soup stays here. See you tomorrow.”",
          "「うん。置いていくね。また明日」"
        ]
      ]
    ]
  },
  "10": {
    "title": [
      "今天吃太阳",
      "Sun and cloud",
      "今日は太陽"
    ],
    "body": [
      "早上，你们一起准备早餐。{p}把两份煎蛋端到桌上，一份煎得圆圆的，另一份蛋黄弄破了。“你吃太阳，我吃云。看起来还挺像的吧？”",
      "You make breakfast together. {p} brings two fried eggs to the table: one round, the other with a broken yolk. “You get the sun; I'll have the cloud. Looks about right, doesn't it?”",
      "朝、一緒に朝食を準備する。{p}が目玉焼きを二つ運んだ。一つは丸く、もう一つは黄身が崩れている。「太陽はそっち、雲はこっちね。似てるでしょ？」"
    ],
    "choices": [
      [
        "date",
        [
          "把太阳和云交换一下。",
          "Swap sun and cloud.",
          "太陽と雲を交換しよう。"
        ],
        [
          "你们郑重地交换了盘子。",
          "You solemnly swap plates.",
          "真顔で皿を交換した。"
        ]
      ],
      [
        "esteem",
        [
          "味道挺好的，怎么做的？",
          "It tastes great. How did you make it?",
          "おいしい。どう作ったの？"
        ],
        [
          "{p}开始认真讲火候。",
          "{p} explains the heat setting.",
          "火加減を真剣に説明する。"
        ]
      ],
      [
        "soft",
        [
          "下次轮到我做。",
          "My turn next time.",
          "次は私が作るね。"
        ],
        [
          "{p}举起勺子表示同意。",
          "{p} lifts a spoon in agreement.",
          "スプーンを上げて賛成する。"
        ]
      ]
    ]
  },
  "11": {
    "title": [
      "各自的下午",
      "An afternoon apart",
      "それぞれの午後"
    ],
    "body": [
      "午饭后，你正低头查附近有什么好玩的，{p}却把刚买的书从包里拿了出来。“这本书我盼了好久。下午我想一个人看上两小时，晚饭再见，好吗？”",
      "After lunch you look up things to do nearby. {p} pulls a new book out of their bag. “I’ve waited ages for this one. Could I have a couple of hours to read on my own? We could meet up again for dinner.”",
      "昼食のあと、あなたが近くの遊び場を探していると、{p}が買ったばかりの本を取り出した。「これ、ずっと楽しみにしてたんだ。午後は二時間くらい一人で読んでいい？ 晩ご飯はまた一緒にどう？」"
    ],
    "choices": [
      [
        "soft",
        [
          "好呀。我正好想去看看那家杂货店，晚饭再交换今天的见闻。",
          "Sure! I wanted to check out that little shop anyway. Let's swap stories over dinner.",
          "いいよ。あの雑貨屋さんを見に行きたかったんだ。夜ご飯の時にお互いの話をしよう。"
        ],
        [
          "{p}挑了个靠窗的位置坐下。你走到街对面，回头一看，{p}已经读得入了迷。",
          "{p} settles into a window seat. By the time you reach the other side of the street and glance back, they’re lost in the book.",
          "{p}は窓際の席に腰を下ろした。通りを渡って振り返ると、もう本に夢中だ。"
        ]
      ],
      [
        "repair",
        [
          "其实我还想和你多待一会儿。那先约好晚饭的时间，好吗？",
          "I was hoping to spend a little more time together. Can we decide when to meet for dinner first?",
          "本当はもう少し一緒にいたかったな。夜ご飯の時間だけ先に決めてもいい？"
        ],
        [
          "你们约好六点在面馆门口见。{p}把书翻到第一页，又抬头喊住你。“记得留点肚子，我想和你分一份煎饺。”",
          "You agree to meet at the noodle shop at six. {p} opens the book, then calls after you. “Save room for dumplings! We can split a plate.”",
          "六時に麺屋の前で待ち合わせることに。本を開いた{p}が顔を上げた。「お腹すかせて来てね。餃子も半分こしようよ」"
        ]
      ],
      [
        "pressure",
        [
          "我们好不容易才见面，你就这么想一个人待着？",
          "We finally get to see each other and you’d rather be alone?",
          "せっかく会えたのに、そんなに一人になりたいの？"
        ],
        [
          "{p}把书放回包里。你们接着往前走，可刚才还兴冲冲要去的几家店，谁也没再提。",
          "{p} puts the book away. You keep walking, but neither of you mentions the shops you were excited to visit a minute ago.",
          "{p}は本を鞄にしまった。二人でまた歩き出したけれど、さっきまで行きたいと話していた店のことは、どちらも口にしなかった。"
        ]
      ]
    ]
  },
  "12": {
    "title": [
      "奇怪的合照",
      "The ridiculous photo",
      "変なツーショット"
    ],
    "body": [
      "散步时，你们发现河边的光线很好，决定把手机放在栏杆上拍张合照。倒计时快结束时，{p}突然做了个鬼脸。看到照片后，{p}忍不住笑：“要重拍吗？还是这张也留着？”",
      "The light by the river is lovely, so you set your phone on the railing for a picture together. At the last second, {p} pulls a funny face. Looking at the photo, {p} laughs. “Retake it, or keep this one too?”",
      "川辺の光がきれいなので、柵にスマホを置いて二人で写真を撮る。タイマーが終わる寸前、{p}が変顔をした。写真を見て笑う。「撮り直す？ これも残す？」"
    ],
    "choices": [
      [
        "date",
        [
          "这张必须保存。",
          "We're keeping this one.",
          "この写真は保存ね。"
        ],
        [
          "{p}把照片设成了聊天背景。",
          "{p} sets it as the chat background.",
          "トーク画面の背景にする。"
        ]
      ],
      [
        "soft",
        [
          "再拍一张普通的，两张都留着。",
          "One normal photo too. Keep both.",
          "普通のも撮って、両方残そう。"
        ],
        [
          "第二张终于没有人眨眼。",
          "No one blinks in the second photo.",
          "二枚目は目をつぶらなかった。"
        ]
      ],
      [
        "growth",
        [
          "这张也留着吧，下次找个好看的地方认真拍一组。",
          "Keep this one too. Next time let's find a pretty spot for some proper photos.",
          "これも残そう。今度きれいな場所でちゃんと撮ろうよ。"
        ],
        [
          "{p}把照片存好，顺手记下了下次拍照的计划。",
          "{p} saves the photo and makes a note to take more next time.",
          "{p}は写真を保存し、次の撮影もメモした。"
        ]
      ]
    ]
  },
  "14": {
    "title": [
      "灯会的早晨",
      "Festival morning",
      "灯り祭りの朝"
    ],
    "body": [
      "街巷挂起灯笼，你们把第一盏鱼灯带到工坊。{p}看了一眼内侧：“才过一半，还没到揭晓的时候。”",
      "Lanterns line the streets. You bring your first fish to the workshop. “Only halfway. Not time to reveal it.”",
      "街に灯りが並ぶ。最初の魚灯を工房に持っていく。「まだ半分。秘密はおあずけ」"
    ],
    "choices": [
      [
        "date",
        [
          "先把鱼灯拍下来。",
          "Let's take a photo of it first.",
          "まず写真を撮ろう。"
        ],
        [
          "镜头里，鱼灯的每一笔都清楚。",
          "Every brushstroke is visible in the picture.",
          "筆の跡が一つずつ写真に残る。"
        ]
      ],
      [
        "esteem",
        [
          "能做成这样，真不错。",
          "It turned out beautifully.",
          "こんなに素敵にできたね。"
        ],
        [
          "{p}抚平纸边。",
          "{p} smooths the paper edge.",
          "紙の端を整える。"
        ]
      ],
      [
        "soft",
        [
          "我们慢慢逛，累了就回去。",
          "Let's wander slowly and leave when tired.",
          "ゆっくり回って、疲れたら帰ろう。"
        ],
        [
          "{p}收起手机地图。",
          "{p} puts away the map.",
          "地図をしまう。"
        ]
      ]
    ]
  },
  "15": {
    "title": [
      "这次，消息先到了",
      "A text before the wait",
      "今日は先に届いた連絡"
    ],
    "body": [
      "下午，你正准备出门去见{p}，手机亮了。想起上次在咖啡馆等消息的那十分钟，你赶紧点开对话框。“临时有件事要处理，我可能会晚一点。还不知道要多久，等我忙完再跟你定时间，行吗？”",
      "You’re about to head out to meet {p} when your phone lights up. Remembering those ten minutes at the café, you check right away. “Something came up and I might be late. I’m not sure how long I’ll be. Can we pick a time when I’m done?”",
      "午後、{p}に会いに出かけようとしたところでスマホが光った。カフェで待ったあの十分間が頭をよぎり、すぐ画面を開いた。「急な用事で少し遅れそう。まだどれくらいかかるか分からないんだ。終わってから時間を決めてもいい？」"
    ],
    "choices": [
      [
        "repair",
        [
          "谢谢你提前跟我说一声。我先去忙自己的事，等你消息。",
          "Thanks for letting me know. I’ll get a few things done in the meantime.",
          "早めに教えてくれてありがとう。こっちも先に用事を済ませておくね。"
        ],
        [
          "你把手机放下。这次，你知道不用急着出门了。",
          "You put your phone down. This time you know there’s no rush to leave.",
          "スマホを置いた。今日は慌てて家を出なくて済みそうだ。"
        ]
      ],
      [
        "soft",
        [
          "好，你先处理。要是太晚就改天见，别为了赶时间把自己弄得更累。",
          "Okay, take care of it first. If it's too late, let's meet another day. Don't wear yourself out rushing.",
          "うん、先に用事を済ませて。遅くなったら別の日にしよう。急いで疲れないでね。"
        ],
        [
          "“那先不让你等了。等我忙完，咱们再挑个时间。”你把钥匙挂回门边。",
          "“I don’t want to keep you waiting. Let’s pick another day when I’m done.” You hang your keys back up by the door.",
          "「じゃあ、今日は待たせたくないし、終わったらまた日を決めよう」玄関に鍵を戻した。"
        ]
      ],
      [
        "pressure",
        [
          "怎么又要改？跟我见面的事，你到底有没有放在心上？",
          "Changing plans again? Does seeing me even matter to you?",
          "また予定変更？ 会う約束、ちゃんと大事にしてくれてる？"
        ],
        [
          "对话框上方的输入提示亮了又灭。过了一会儿，{p}只回了三个字。“对不起。”",
          "The typing dots appear, then disappear. After a while, all {p} sends is “I’m sorry.”",
          "入力中の表示がついては消えた。しばらくして、{p}から一言だけ届いた。「ごめんね」"
        ]
      ]
    ]
  },
  "16": {
    "title": [
      "手柄飞出去之前",
      "Before the controller flies",
      "コントローラーを飛ばす前に"
    ],
    "body": [
      "你们在家玩双人合作游戏，终于打过卡了很久的一关。{p}举起双手：“我们果然是最强搭档！”结果下一关才开始十秒，两个人就一起掉进陷阱。",
      "You're playing a co-op game at home and finally clear a level that had you stuck. {p} raises both hands. “We really are the best team!” Ten seconds into the next level, you both fall into a trap.",
      "家で協力ゲームをして、ずっと苦戦していたステージをクリアした。{p}が両手を上げる。「やっぱり最強コンビ！」次のステージでは開始十秒で二人とも罠に落ちた。"
    ],
    "choices": [
      [
        "date",
        [
          "刚才那句话先撤回。",
          "Let's retract that statement.",
          "さっきの発言は撤回ね。"
        ],
        [
          "{p}笑得握不住手柄。",
          "{p} laughs too hard to hold the controller.",
          "笑ってコントローラーを持てない。"
        ]
      ],
      [
        "growth",
        [
          "换个角色试试？",
          "Try different characters?",
          "キャラを変えてみる？"
        ],
        [
          "你们重新研究攻略。",
          "You work out a new strategy.",
          "攻略を考え直す。"
        ]
      ],
      [
        "soft",
        [
          "先休息一下，吃点东西。",
          "Snack break.",
          "少し休んでおやつにしよう。"
        ],
        [
          "{p}把暂停键按下。",
          "{p} presses pause.",
          "一時停止する。"
        ]
      ]
    ]
  },
  "17": {
    "title": [
      "不合心意的礼物",
      "A gift that misses",
      "好みと違う贈り物"
    ],
    "body": [
      "见面时，{p}拿出一个颜色鲜艳、挂满小装饰的钥匙扣：“昨天逛店时看到的，店员说最近很流行。送给你！”你知道对方是好心，只是自己平时更喜欢简单的款式。",
      "When you meet, {p} takes out a colorful key ring covered in charms. “I saw this yesterday. The shopkeeper said it's popular. It's for you!” You appreciate the thought, though you usually prefer simple designs.",
      "会うと、{p}が飾りのたくさんついたカラフルなキーホルダーを出した。「昨日お店で見つけたんだ。最近流行ってるって。あげる！」気持ちはうれしいが、普段はシンプルなものが好みだ。"
    ],
    "choices": [
      [
        "repair",
        [
          "谢谢你想到我。我其实更喜欢简单一点的。",
          "Thanks for thinking of me. I actually like simpler things.",
          "気にかけてくれてありがとう。実はもっとシンプルなのが好き。"
        ],
        [
          "{p}看了看挂饰：“那下次一起挑。”",
          "{p} looks at it. “Let's choose together next time.”",
          "飾りを見て「次は一緒に選ぼう」"
        ]
      ],
      [
        "date",
        [
          "挂在鱼灯旁边，当作小镇纪念。",
          "Hang it by the lantern as a town souvenir.",
          "魚灯の横に飾って町の記念にしよう。"
        ],
        [
          "{p}找来一段绳子。",
          "{p} finds a piece of string.",
          "ひもを探す。"
        ]
      ],
      [
        "pressure",
        [
          "你怎么连我喜欢什么都不知道？",
          "How can you not know what I like?",
          "私の好みも分からないの？"
        ],
        [
          "{p}把手里的包装纸折好。",
          "{p} folds the wrapping paper.",
          "包み紙を折りたたむ。"
        ]
      ]
    ]
  },
  "18": {
    "title": [
      "写在笔记本里的愿望",
      "A wish in the margins",
      "ノートに書いた夢"
    ],
    "body": [
      "{p}拿出一张写满想法的纸。“有件事一直想试试。”",
      "{p} shows you a page of ideas. “There's something I've always wanted to try.”",
      "アイデアでいっぱいの紙を見せる。「ずっとやりたいことがある」"
    ],
    "choices": [
      [
        "growth",
        [
          "讲给我听吧，我也有自己的计划。",
          "Tell me about it. I have plans of my own too.",
          "聞かせて。私にもやりたいことがある。"
        ],
        [
          "你们各自在纸上写下一个心愿。",
          "You each write a wish.",
          "それぞれ願いを書く。"
        ]
      ],
      [
        "esteem",
        [
          "你已经准备了这么多，最想先做什么？",
          "You've prepared so much. What comes first?",
          "こんなに準備したんだね。まず何をしたい？"
        ],
        [
          "{p}圈出一行字。",
          "{p} circles one line.",
          "一行に丸をつける。"
        ]
      ],
      [
        "soft",
        [
          "现在不必决定，慢慢想。",
          "No need to decide now.",
          "今決めなくていいよ。"
        ],
        [
          "那张纸被仔细收起来。",
          "The page is put away carefully.",
          "紙を大切にしまう。"
        ]
      ]
    ]
  },
  "19": {
    "title": [
      "留一张周末的票",
      "A weekend ticket",
      "週末のチケット"
    ],
    "body": [
      "吃完饭，你们聊起即将到来的周末，发现都有一整天的空闲。{p}打开手机日历：“要不要出去玩？或者就在家好好休息一天？你比较想做什么？”",
      "After dinner, you realize you both have a free day this weekend. {p} opens the calendar. “Want to go out, or just spend the day resting? What sounds good to you?”",
      "食事のあと、週末は二人とも一日空いていることに気づく。{p}がカレンダーを開く。「出かける？ それとも一日ゆっくり休む？ 何がしたい？」"
    ],
    "choices": [
      [
        "date",
        [
          "出去走走，别把行程排满。",
          "Let's go out, but keep it flexible.",
          "出かけよう。詰め込みすぎないで。"
        ],
        [
          "{p}把清单删掉一半。",
          "{p} deletes half the list.",
          "リストを半分消す。"
        ]
      ],
      [
        "soft",
        [
          "想休息，各自也有一点时间。",
          "I'd like rest, and some time apart too.",
          "休みたいし、一人の時間も欲しい。"
        ],
        [
          "“好，那晚饭见。”",
          "“Okay, dinner then.”",
          "「うん、夕食で会おう」"
        ]
      ],
      [
        "growth",
        [
          "我们各提一个想做的事。",
          "Let's each suggest one thing.",
          "一つずつしたいことを出そう。"
        ],
        [
          "你们把两个计划写在同一张纸上。",
          "Two plans share one sheet of paper.",
          "二つの予定を同じ紙に書く。"
        ]
      ]
    ]
  },
  "21": {
    "title": [
      "车站的两张票",
      "Two tickets",
      "二枚の切符"
    ],
    "body": [
      "路过车站旁的旅行店时，你们看到几张假期旅行的海报。{p}停下来指着地图：“等下次有长一点的假期，我们要不要找个地方旅行？你有没有特别想去的地方？”",
      "Passing a travel shop near the station, you see holiday posters. {p} stops and points at a map. “When we have a longer break, shall we take a trip? Anywhere you particularly want to go?”",
      "駅前の旅行店を通ると、休暇の旅行ポスターが目に入った。{p}が地図を指す。「次に長めの休みが取れたら旅行しない？ 特に行きたい場所ある？」"
    ],
    "choices": [
      [
        "date",
        [
          "找个有河、有面馆的地方。",
          "Somewhere with rivers and noodle shops.",
          "川と麺のお店がある所。"
        ],
        [
          "{p}在地图上画了一颗星。",
          "{p} draws a star on the map.",
          "地図に星を描く。"
        ]
      ],
      [
        "growth",
        [
          "好啊，先各找几个想去的地方，确定目的地后你查住处，我查交通。",
          "Sure. Let's each find a few places, then you can check lodging and I'll check transport once we choose.",
          "いいね。まず行きたい場所をいくつか出して、決まったら宿は任せて、交通は私が調べるよ。"
        ],
        [
          "你们约好回家后各找几个候选地，下次见面再商量。",
          "You agree to look up a few ideas at home and discuss them next time.",
          "帰ったらそれぞれ候補を探し、次に会った時に相談することにした。"
        ]
      ],
      [
        "soft",
        [
          "先攒假期，不急着买票。",
          "Save the time off first. No need to book.",
          "まず休みを確保しよう。予約は急がずに。"
        ],
        [
          "{p}把海报拍了下来。",
          "{p} photographs the poster.",
          "ポスターを撮影する。"
        ]
      ]
    ]
  },
  "22": {
    "title": [
      "生日的问号",
      "A birthday question",
      "誕生日の相談"
    ],
    "body": [
      "{p}看着日历，问：“生日那天，你喜欢热闹一点，还是安静地吃顿饭？”",
      "Looking at the calendar, {p} asks, “For your birthday, a celebration or a quiet dinner?”",
      "カレンダーを見て聞く。「誕生日、賑やかにする？静かにご飯？」"
    ],
    "choices": [
      [
        "date",
        [
          "一起吃顿喜欢的东西就好。",
          "A meal we like is enough.",
          "好きなものを一緒に食べられればいい。"
        ],
        [
          "{p}把餐厅名字记下来。",
          "{p} notes a restaurant.",
          "店の名前をメモする。"
        ]
      ],
      [
        "soft",
        [
          "我更喜欢低调一点。",
          "I'd rather keep it low-key.",
          "静かに過ごしたい。"
        ],
        [
          "{p}划掉大大的惊叹号。",
          "{p} crosses out a giant exclamation mark.",
          "大きなびっくりマークを消す。"
        ]
      ],
      [
        "growth",
        [
          "想和你一起决定，不用准备惊喜。",
          "Let's decide together. No surprise needed.",
          "一緒に決めたい。サプライズはいらないよ。"
        ],
        [
          "你们一起翻看菜单。",
          "You browse menus together.",
          "一緒にメニューを見る。"
        ]
      ]
    ]
  },
  "23": {
    "title": [
      "小纸袋",
      "A little paper bag",
      "小さな紙袋"
    ],
    "body": [
      "见面时，{p}从包里拿出一个小纸袋，递到你手里。“昨天路过一家店，看到这个就想起你了。拆开看看？”",
      "When you meet, {p} takes a small paper bag from their bag. “I passed a shop yesterday and this made me think of you. Want to open it?”",
      "会った時、{p}がバッグから小さな紙袋を取り出した。「昨日お店の前を通った時、これを見て思い出したんだ。開けてみる？」"
    ],
    "choices": [
      [
        "esteem",
        [
          "你挑了很久吗？谢谢。",
          "Did you spend long choosing? Thanks.",
          "選ぶのに時間かかった？ありがとう。"
        ],
        [
          "“也没多久……就多看了两家店。”",
          "“Not long… just two extra shops.”",
          "「そんなに……二軒寄っただけ」"
        ]
      ],
      [
        "date",
        [
          "我们给它拍张照片。",
          "Let's take a photo of it.",
          "写真を撮ろう。"
        ],
        [
          "{p}把纸袋摆到窗边。",
          "{p} places the bag by the window.",
          "袋を窓辺に置く。"
        ]
      ],
      [
        "soft",
        [
          "礼物慢慢拆，先聊会儿。",
          "I'll open it later. Let's talk first.",
          "あとで開けるね。先に話そう。"
        ],
        [
          "你们坐下来，袋子放在桌边。",
          "You sit, the bag on the table.",
          "座って、袋を机の端に置く。"
        ]
      ]
    ]
  },
  "24": {
    "title": [
      "地图上的十七站",
      "Seventeen stops",
      "地図の十七か所"
    ],
    "body": [
      "你把假期想去的地方都标在地图上，打算和{p}商量行程。{p}数了数标记，吃惊地问：“十七个地方？要是都去的话，会不会有点太赶了？”",
      "You've marked all the places you'd like to visit for the holiday. {p} counts the pins. “Seventeen places? Won't that be a bit rushed if we visit them all?”",
      "休暇に行きたい場所を地図に印をつけて、{p}と旅程を相談する。印を数えた{p}が驚く。「十七か所？ 全部回ったら、ちょっと忙しすぎない？」"
    ],
    "choices": [
      [
        "date",
        [
          "我看地图觉得挺顺路的，不过也可以看看实际要走多久。",
          "They looked close on the map, but let's check how long it actually takes.",
          "地図では近そうだけど、実際どのくらいかかるか見てみよう。"
        ],
        [
          "{p}打开地图算了算步行时间：“光走路就要好几个小时呢，还是删一点吧。”",
          "{p} checks the walking times. “That's hours of walking alone. Let's cut a few.”",
          "{p}が徒歩時間を調べる。「歩くだけで何時間もかかるよ。少し減らそう」"
        ]
      ],
      [
        "soft",
        [
          "删到五个，剩下下次。",
          "Cut it to five, save the rest.",
          "五つに絞って残りは次回。"
        ],
        [
          "{p}如释重负地画掉几个圈。",
          "{p} crosses out a few circles with relief.",
          "ほっとして丸をいくつか消す。"
        ]
      ],
      [
        "growth",
        [
          "各选两个最想去的。",
          "Let's each choose two favorites.",
          "二つずつ選ぼう。"
        ],
        [
          "地图上留下四颗星。",
          "Four stars remain on the map.",
          "地図に四つの星が残る。"
        ]
      ]
    ]
  },
  "25": {
    "title": [
      "最后一格电",
      "One bar left",
      "残りわずかのバッテリー"
    ],
    "body": [
      "走到半路，你想用手机查查回去的公交车，屏幕一闪，黑了。{p}拉开背包，递来一只充电宝。“刚才看你手机只剩一格电，就猜你一会儿得用这个。”",
      "You go to check the bus schedule on the way home. Your screen flickers, then goes black. {p} unzips a backpack and offers you a power bank. “You were down to one bar earlier. I thought you might need this.”",
      "帰りのバスを調べようとしたら、画面が一瞬光って消えた。{p}がリュックからモバイルバッテリーを取り出した。「さっき電池が残りわずかだったでしょ。そろそろ必要かなって」"
    ],
    "choices": [
      [
        "depend",
        [
          "来得正好！借我充几分钟。",
          "Perfect timing! Can I borrow it for a few minutes?",
          "助かった！ ちょっと借りてもいい？"
        ],
        [
          "插上线，屏幕终于亮了。你们凑过去一看，下一班车正好还有十分钟。",
          "You plug it in and the screen comes back to life. You lean in together to check. Ten minutes until the next bus.",
          "ケーブルをつなぐと、ようやく電源が入った。二人で画面をのぞき込む。次のバスまであと十分だ。"
        ]
      ],
      [
        "esteem",
        [
          "你怎么连我手机剩多少电都记得？那我负责找一家好吃的店报答你。",
          "How did you even notice my battery? I'll repay you by finding somewhere good to eat.",
          "電池の残りまで見てたの？ じゃあ、お礼においしいお店を探すね。"
        ],
        [
          "{p}笑着从包里又摸出一根线。“上次只带了充电宝，忘了带线。这回我可记住了。”",
          "{p} laughs and fishes out a spare cable. “Last time I brought the charger but forgot the cable. Not today!”",
          "{p}は笑いながら予備のケーブルも取り出した。「前はバッテリーだけ持ってきて、ケーブルを忘れちゃったんだ。今日は大丈夫！」"
        ]
      ],
      [
        "soft",
        [
          "谢谢，先留着吧。咱们去站牌那儿看一眼就好。",
          "Thanks, but save it. We can check the timetable at the stop.",
          "ありがとう。取っておいて。バス停で時刻表を見ればいいよ。"
        ],
        [
          "{p}收起充电宝，和你一起找站牌。走了几步，两个人才发现，车站就在背后。",
          "{p} puts it away. A few steps later you both realize the bus stop was right behind you.",
          "{p}がバッテリーをしまった。何歩か進んでから、二人はバス停がすぐ後ろにあったことに気づいた。"
        ]
      ]
    ]
  },
  "26": {
    "title": [
      "没来得及说的话",
      "What we meant to say",
      "言いそびれたこと"
    ],
    "body": [
      "你们坐在河边长椅上休息。{p}拿起手机，又放回口袋，像是有话想说。“最近有件事挺在意的，可我怕自己说得不好，让你误会。能听我慢慢讲吗？”",
      "You rest on a riverside bench. {p} picks up their phone, then puts it away, as if wanting to speak. “Something's been on my mind. I'm afraid I'll say it badly and you'll misunderstand. Can you hear me out?”",
      "川辺のベンチで休んでいると、{p}はスマホを手に取ってまたしまった。「最近気になることがあるんだ。うまく言えなくて誤解されたらと思って。ゆっくり聞いてくれる？」"
    ],
    "choices": [
      [
        "repair",
        [
          "可以啊，你慢慢说。我先听，哪里不清楚我们再问。",
          "Of course. Take your time. I'll listen, and we can ask about anything unclear.",
          "いいよ、ゆっくり話して。まず聞くね。分からないところはあとで聞こう。"
        ],
        [
          "{p}松了一口气：“其实是想商量以后有分歧时怎么跟对方说。我有时怕说错就一直不说。”你们开始认真聊起来。",
          "{p} exhales. “I wanted to talk about how we handle disagreements. Sometimes I'm afraid of saying the wrong thing, so I say nothing.” You start talking it through.",
          "{p}はほっとした。「意見が違う時、どう伝えたらいいか相談したかった。間違ったことを言いそうで黙ってしまうことがあるんだ」二人で話し始めた。"
        ]
      ],
      [
        "soft",
        [
          "今天先散步，不急着说。",
          "Let's walk today. No rush.",
          "今日は散歩しよう。急がなくていい。"
        ],
        [
          "你们沿河走了一段。",
          "You walk along the river.",
          "川沿いを歩く。"
        ]
      ],
      [
        "withdraw",
        [
          "算了，不想说就别说了。我也不想知道了。",
          "Forget it. If you don't want to talk, I don't want to know either.",
          "もういいよ。話したくないなら、私も聞きたくない。"
        ],
        [
          "{p}把手机放回口袋。两个人都说没事，却一直想着刚才那句话，谁也没有再提起。",
          "{p} puts the phone away. You both say it's fine, yet neither brings up the words that are still on your minds.",
          "{p}はスマホをしまった。ふたりとも大丈夫と言ったが、気になったまま、その話には触れなかった。"
        ]
      ]
    ]
  },
  "28": {
    "title": [
      "再等一天",
      "One more day",
      "あと一日"
    ],
    "body": [
      "明天就是约好读秘密的日子了。{p}打开盒子，摸了摸鱼灯上补过的地方，又把灯转了半圈，藏好那行字。“忍了这么久，总算能告诉你了。明天在哪儿见？”",
      "Tomorrow you finally get to read the secret. {p} opens the box, runs a finger over the patch and turns the lantern to keep the writing out of sight. “I’ve been dying to tell you. Where shall we meet tomorrow?”",
      "明日はいよいよ秘密を読む日だ。{p}は箱を開け、繕ったところを指でなぞると、文字が見えないように魚灯をくるりと回した。「ずっと言いたくて我慢してたんだ。明日、どこで会おうか？」"
    ],
    "choices": [
      [
        "date",
        [
          "回河边那张长椅吧。上次是我先开口，明天轮到你了。",
          "Back at our bench by the river? I went first last time. Tomorrow it’s your turn.",
          "川沿いのあのベンチは？ 前は私から言ったから、明日はそっちの番ね。"
        ],
        [
          "{p}一下笑了。“行，那我今晚得先练习一下。”",
          "{p} laughs. “All right. I’d better rehearse tonight.”",
          "{p}が吹き出した。「分かった。今夜のうちに練習しておかなきゃ」"
        ]
      ],
      [
        "repair",
        [
          "找个安静的地方吧。我想慢慢听完你的秘密，也想告诉你一些事。",
          "Let's find somewhere quiet. I want to hear your secret properly, and I have a few things to tell you too.",
          "静かな場所にしよう。秘密をゆっくり聞きたいし、私からも話したいことがあるんだ。"
        ],
        [
          "{p}合上盒盖。“好，明天我也想听听你的想法。”",
          "{p} closes the lid. “I’d like to hear what’s on your mind.”",
          "{p}が箱のふたを閉じた。「うん、私も聞きたいな」"
        ]
      ],
      [
        "soft",
        [
          "不用特意准备，找个安静的地方坐坐就好。",
          "No special plans. Somewhere quiet where we can sit together would be nice.",
          "特別な準備はいらないよ。静かな場所で二人で座れたらいいな。"
        ],
        [
          "“那就带上它，咱俩轻轻松松地见个面。”{p}把鱼灯小心地放回盒里。",
          "“Just the two of us and this little fish, then.” {p} gently puts the lantern back in its box.",
          "「じゃあ、二人とこの子だけでのんびりしよう」{p}は魚灯をそっと箱に戻した。"
        ]
      ]
    ]
  },
  "29": {
    "title": [
      "明天，还一起走吗？",
      "What about tomorrow?",
      "明日も一緒に歩く？"
    ],
    "body": [
      "你们回到告白时的那张长椅，点亮鱼灯。光从补过的地方透出来，里面那行字隐约可见。拆开灯纸前，{p}递给你一支笔。“那天我写下了对以后的期待。现在轮到你了。往后的日子，你想怎么过？”",
      "Back at the bench where you first confessed, you light the fish lantern. A line of writing shows faintly through the patched paper. Before you unfold it, {p} hands you a pen. “That day, I wrote down what I hoped for. Now it’s your turn. What do you want for us?”",
      "告白したベンチに戻り、魚灯に明かりをともした。繕った紙に、うっすらと文字が浮かぶ。紙を開く前に、{p}がペンを差し出した。「あの日、これからどうしたいかを書いたんだ。今度はそっちの番。二人のこれから、どうしたい？」"
    ],
    "choices": [
      [
        "date",
        [
          "我想继续跟你在一起。不只过纪念日，也想和你一起过那些没什么特别的日子。",
          "I want to stay with you. Not just for anniversaries, but for all the ordinary days too.",
          "これからも一緒にいたい。記念日だけじゃなく、何でもない日も一緒に過ごしたいな。"
        ],
        [
          "你在纸上画了张小小的长椅，把写好的邀请递给{p}。",
          "You draw a tiny bench beside your invitation and pass the note to {p}.",
          "手紙の隅に小さなベンチを描き、{p}に手渡した。"
        ]
      ],
      [
        "growth",
        [
          "我想和你谈谈更远的将来，也想听听你的打算。",
          "I'd like to plan a longer future, if you want that too.",
          "長い未来を考えたい。あなたの希望も聞きたい。"
        ],
        [
          "你把想说的话写在纸的一边，给{p}留了另一半。",
          "You leave a second blank slip for your partner.",
          "もう一枚の白紙を相手に残す。"
        ]
      ],
      [
        "soft",
        [
          "我还没想好以后。我们能不能慢一点，给彼此一些时间？",
          "I’m still figuring out what I want. Could we slow down and give each other a little time?",
          "まだ先のことは分からない。もう少しゆっくり、お互いに考える時間をとってもいい？"
        ],
        [
          "你写了几行，又划掉一句勉强许下的承诺。最后，你把这张纸递给{p}。",
          "You cross out a promise you aren’t ready to make and hand the note to {p}.",
          "まだ自信のない約束を一行消してから、{p}に紙を渡した。"
        ]
      ]
    ]
  }
};
