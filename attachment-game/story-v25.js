// V25 fixed narrative, indexed by zero-based day; zh / en / ja.
const V25_DAILY={
  "0": {
    "title": [
      "第一盏灯",
      "Our first lantern",
      "最初の魚灯"
    ],
    "body": [
      "交往第一天，你们来到告白地点附近的鱼灯工坊，想做一盏纪念鱼灯。趁你找颜料，{p}在纸鱼内侧写了一句话，赶紧把那一面转了过去。“我写了个秘密。等满一个月的时候再一起看，好不好？”",
      "On your first day as a couple, you visit a lantern workshop near where you confessed to make a keepsake. While you look for paint, {p} writes a note inside the paper fish and turns it away. “I've written a secret. Shall we read it together in a month?”",
      "付き合って初日、告白した場所の近くの魚灯工房で記念の灯りを作ることにした。絵の具を探す間に、{p}は紙の魚の内側に一言書いて隠した。「秘密を書いたよ。一か月たったら一緒に読まない？」"
    ],
    "choices": [
      [
        "growth",
        [
          "给鱼灯取个名字，一起设计吧。",
          "Let's name and design it together.",
          "名前をつけて一緒に作ろう。"
        ],
        [
          "{p}把笔递给你：“我负责扶，你负责画。画歪了也算我的。”",
          "{p} hands you the brush. “I'll hold it. Crooked lines are my fault.”",
          "{p}が筆を渡す。「持つ係は私。線が曲がっても私のせいね」"
        ]
      ],
      [
        "date",
        [
          "好，我不偷看。拉钩。",
          "Okay, no peeking. Pinky promise.",
          "分かった。指切りしよう。"
        ],
        [
          "小指碰在一起，{p}偷偷笑了。",
          "Your pinkies meet; {p} smiles.",
          "小指が触れ、{p}が笑う。"
        ]
      ],
      [
        "soft",
        [
          "先按你喜欢的样子画一块。",
          "Paint a part however you like first.",
          "まず好きなように一か所描いて。"
        ],
        [
          "{p}认真挑了一支笔。",
          "{p} carefully chooses a brush.",
          "{p}が真剣に筆を選ぶ。"
        ]
      ]
    ]
  },
  "1": {
    "title": [
      "多等了十分钟",
      "Ten more minutes",
      "十分遅れ"
    ],
    "body": [
      "河边咖啡馆，杯子里的冰已经化了一半。{p}跑来：“对不起，车堵住了。忘了发消息。”",
      "Half the ice has melted. {p} rushes into the café. “Sorry, traffic. I forgot to text.”",
      "カフェで氷が半分溶けた頃、{p}が駆け込む。「ごめん、渋滞で。連絡を忘れた」"
    ],
    "choices": [
      [
        "repair",
        [
          "我有点着急。下次有变化提前说一声吧。",
          "I was worried. Please text me next time plans change.",
          "少し心配した。次は早めに連絡してね。"
        ],
        [
          "“好，我记住了。”{p}把手机放到桌上。",
          "“I'll remember.” {p} sets down the phone.",
          "「うん、覚えておく」スマホを置いた。"
        ]
      ],
      [
        "soft",
        [
          "先坐下喝点水，等会儿再说。",
          "Sit and have some water. We can talk later.",
          "まず座って水を飲もう。話はあとで。"
        ],
        [
          "{p}喘了口气，点了自己那杯饮料。",
          "{p} catches a breath and orders a drink.",
          "{p}は息を整えて飲み物を頼む。"
        ]
      ],
      [
        "pressure",
        [
          "你就不能把我的时间当回事吗？",
          "Can't you take my time seriously?",
          "私の時間も大事にしてくれないの？"
        ],
        [
          "{p}想解释，又停了下来。",
          "{p} starts explaining, then stops.",
          "{p}が説明しかけて黙る。"
        ]
      ]
    ]
  },
  "2": {
    "title": [
      "第一次牵手",
      "The first handhold",
      "初めての手つなぎ"
    ],
    "body": [
      "散步时，{p}的手背碰到了你的手。第三次，终于轻轻问：“现在牵手，不用找理由了吧？”",
      "Your hands brush three times. “We don't need an excuse to hold hands now, do we?”",
      "散歩中、手の甲が三度触れる。「もう手をつなぐ理由はいらないよね？」"
    ],
    "choices": [
      [
        "date",
        [
          "把手伸过去。",
          "Offer your hand.",
          "手を差し出す。"
        ],
        [
          "{p}扣住你的手指，步子放慢了。",
          "{p} takes your fingers and slows down.",
          "{p}が指を絡め、歩幅をゆるめる。"
        ]
      ],
      [
        "soft",
        [
          "今天先并肩走吧。",
          "Let's just walk side by side today.",
          "今日は並んで歩こう。"
        ],
        [
          "“好啊。”{p}把手放进口袋，继续走在旁边。",
          "“Sure.” {p} pockets a hand and stays beside you.",
          "「いいよ」ポケットに手を入れ、隣を歩く。"
        ]
      ],
      [
        "growth",
        [
          "先不着急牵手，我想问问你平时喜欢怎么和我相处。",
          "Before we hold hands, I'd like to ask how you enjoy spending time together.",
          "手をつなぐ前に、普段どんなふうに一緒に過ごすのが好きか聞きたいな。"
        ],
        [
          "你们聊起了各自觉得舒服的相处方式。",
          "You talk about what feels comfortable to each of you.",
          "心地よい過ごし方を話した。"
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
      "纸鱼的骨架",
      "The lantern frame",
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
      "你们刚吃完午饭，正商量下午去哪儿。{p}看了看时间：“我下午想留两个小时，自己看看书或者散散步。晚点再一起吃饭，可以吗？”",
      "You have just finished lunch and are discussing the afternoon. {p} checks the time. “I'd like two hours to myself to read or take a walk. Can we meet for dinner later?”",
      "昼食を終えて午後の予定を相談していると、{p}が時間を確認した。「午後は二時間くらい、一人で本を読んだり散歩したりしたいな。夕食は一緒でもいい？」"
    ],
    "choices": [
      [
        "soft",
        [
          "可以，我也有想做的事。",
          "Sure, I have things to do too.",
          "いいよ。私もしたいことがある。"
        ],
        [
          "你们约好晚饭时间，各自出门。",
          "You agree on dinner and go your separate ways.",
          "夕食の時間を決め、それぞれ出かける。"
        ]
      ],
      [
        "repair",
        [
          "我会想你，晚饭几点见？",
          "I'll miss you. What time for dinner?",
          "会いたくなるけど、何時に会う？"
        ],
        [
          "{p}打开日历，挑了一个时间。",
          "{p} opens the calendar and picks a time.",
          "カレンダーを開き、時間を決める。"
        ]
      ],
      [
        "pressure",
        [
          "都在谈恋爱了，为什么还要分开？",
          "Why be apart when we're dating?",
          "付き合ってるのに、どうして別々に？"
        ],
        [
          "{p}把原本准备好的话咽了回去。",
          "{p} swallows the words they had prepared.",
          "用意していた言葉を飲み込む。"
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
      "提前来的消息",
      "A message in advance",
      "早めの連絡"
    ],
    "body": [
      "下午，你收到{p}的消息。原本约好晚些时候见面，但临时有件事需要处理，结束时间还不确定。“可能要晚一点才能见你，我先跟你说一声。等确定时间再联系，可以吗？”",
      "In the afternoon, {p} texts. You had planned to meet later, but something unexpected needs attention and the timing is uncertain. “I might be late. I wanted to tell you now. Can I message again when I know the time?”",
      "午後、{p}から連絡が来た。あとで会う約束だったが、急な用事で終わる時間が分からない。「少し遅くなりそう。先に伝えておくね。時間が分かったらまた連絡していい？」"
    ],
    "choices": [
      [
        "repair",
        [
          "谢谢你提前告诉我，我先安排自己的事。",
          "Thanks for telling me. I'll make my own plans for now.",
          "早めにありがとう。先に自分の用事をするね。"
        ],
        [
          "{p}发来一个点头的贴纸。",
          "{p} sends a nodding sticker.",
          "うなずくスタンプが届く。"
        ]
      ],
      [
        "soft",
        [
          "今天不急着见，改天也好。",
          "No rush to meet today. Another day works.",
          "今日は急がなくていい。また今度でも。"
        ],
        [
          "“那我晚点给你回消息。”",
          "“I'll text you later.”",
          "「あとで連絡するね」"
        ]
      ],
      [
        "pressure",
        [
          "又要改？你到底有没有认真安排？",
          "Again? Did you even plan properly?",
          "また変更？ちゃんと考えてるの？"
        ],
        [
          "对话框安静了一阵。",
          "The chat goes quiet for a while.",
          "しばらく返信が来ない。"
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
      "小小的梦想",
      "A small dream",
      "小さな夢"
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
      "没电的手机",
      "A dead phone",
      "充電切れ"
    ],
    "body": [
      "你的手机没电了，{p}递来移动电源。“猜到你可能忘记带。”",
      "Your phone dies. {p} offers a power bank. “Thought you might forget.”",
      "スマホの電池が切れ、充電器を差し出す。「忘れるかと思って」"
    ],
    "choices": [
      [
        "depend",
        [
          "救命，借我一会儿。",
          "You saved me. Can I borrow it?",
          "助かった。少し借りてもいい？"
        ],
        [
          "{p}把线插好：“下次还我就行。”",
          "{p} plugs it in. “Return it next time.”",
          "線をつなぐ。「次に返してね」"
        ]
      ],
      [
        "esteem",
        [
          "你准备得好周全。",
          "You're well prepared.",
          "準備がいいね。"
        ],
        [
          "{p}笑着晃了晃备用线。",
          "{p} grins and waves a spare cable.",
          "笑って予備の線を振る。"
        ]
      ],
      [
        "soft",
        [
          "谢谢，不过今天不用手机也没关系。你先留着吧。",
          "Thanks, but I can manage without my phone today. Keep it for now.",
          "ありがとう。でも今日はスマホなしでも大丈夫。自分のために取っておいて。"
        ],
        [
          "{p}也把手机放进口袋。",
          "{p} pockets their phone too.",
          "スマホをしまう。"
        ]
      ]
    ]
  },
  "26": {
    "title": [
      "一条没有发出的消息",
      "An unsent message",
      "送らなかったメッセージ"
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
      "明天就能看了",
      "Tomorrow you can read it",
      "明日読めるね"
    ],
    "body": [
      "明天就是交往满一个月的日子。{p}把鱼灯从盒子里拿出来，确认纸面没有损坏：“里面那句话终于可以让你看了。明天想在哪儿见？”",
      "Tomorrow marks a month together. {p} takes the lantern out of its box and checks the paper. “You can finally read the message inside tomorrow. Where should we meet?”",
      "明日で付き合って一か月。{p}が箱から魚灯を取り出し、紙が破れていないか確認する。「明日なら中の言葉を見せられるね。どこで会う？」"
    ],
    "choices": [
      [
        "date",
        [
          "那明天回告白的长椅吧。",
          "Then let's go back to the confession bench.",
          "明日は告白したベンチへ行こう。"
        ],
        [
          "{p}在日历上标了时间。",
          "{p} marks a time on the calendar.",
          "カレンダーに時間を書く。"
        ]
      ],
      [
        "repair",
        [
          "明天想把这个月的话都说清楚。",
          "Tomorrow I'd like to talk about this month.",
          "明日はこの一か月のことを話したい。"
        ],
        [
          "“好，我们留出时间。”",
          "“Okay, let's make time.”",
          "「うん、時間を取ろう」"
        ]
      ],
      [
        "soft",
        [
          "明天见面就好，不必准备什么。",
          "Seeing you is enough. No need to prepare.",
          "会えればいいよ。何も準備しなくていい。"
        ],
        [
          "{p}把鱼灯放回盒子。",
          "{p} returns the lantern to its box.",
          "魚灯を箱に戻す。"
        ]
      ]
    ]
  },
  "29": {
    "title": [
      "第三十个明天",
      "The thirtieth tomorrow",
      "三十回目の明日"
    ],
    "body": [
      "河畔长椅，第一盏鱼灯静静亮着。你想起一个月前的告白。今天，你希望怎样继续自己的生活与这段关系？",
      "The first lantern glows by the riverside bench. You remember your confession a month ago. What do you want for your life and this relationship now?",
      "川辺のベンチで最初の魚灯が光る。一か月前の告白を思い出す。これから自分の生活と関係をどうしたい？"
    ],
    "choices": [
      [
        "date",
        [
          "我想继续恋爱，明天也见面。",
          "I'd like to keep dating. See each other tomorrow.",
          "恋人として続けたい。明日も会いたい。"
        ],
        [
          "你把自己的想法写在纸上，等待对方的回答。",
          "You write your wish and wait for their answer.",
          "自分の希望を書き、相手の答えを待つ。"
        ]
      ],
      [
        "growth",
        [
          "我想认真规划更长远的未来，但也想听你的意见。",
          "I'd like to plan a longer future, if you want that too.",
          "長い未来を考えたい。あなたの希望も聞きたい。"
        ],
        [
          "你把空白的另一张纸留给恋人。",
          "You leave a second blank slip for your partner.",
          "もう一枚の白紙を相手に残す。"
        ]
      ],
      [
        "soft",
        [
          "我想慢一点，先给彼此一些时间。",
          "I'd like to slow down and give us time.",
          "少しゆっくり、時間を取りたい。"
        ],
        [
          "你把纸折好，准备坦诚说出自己的需要。",
          "You fold the paper, ready to say what you need.",
          "紙を折り、自分の希望を伝える準備をする。"
        ]
      ]
    ]
  }
};
