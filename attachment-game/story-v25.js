// V25 fixed narrative, indexed by zero-based day; zh / en / ja.
const V25_DAILY={
  "0": {
    "title": [
      "第一盏灯",
      "Our first lantern",
      "最初の魚灯"
    ],
    "body": [
      "在告白的河畔附近，鱼灯工坊开着门。{p}扶住纸鱼，趁你找颜料，在内侧写了几个字。你凑过去，灯立即转了个方向。“现在不许看。满一个月再告诉你。”",
      "Near the riverside where you confessed, the lantern workshop is open. {p} writes inside the paper fish while you find paint, then turns it away. “No peeking. After one month.”",
      "告白した川辺の工房で、絵の具を探す間に{p}が魚灯の内側に何かを書いた。のぞくと灯りを回す。「まだだめ。一か月たったらね」"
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
          "问问恋人平时喜欢怎样相处。",
          "Ask what kind of closeness feels nice.",
          "普段どんな距離感が好きか聞く。"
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
          "你吃吧，我更喜欢热汤。",
          "You have it. I prefer warm soup.",
          "食べて。私は温かいスープのほうが好き。"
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
      "书店的旧课本让你想起学生时代。{p}说：“每次你说只待一会儿，最后都是我陪你等图书馆关门。”",
      "Old textbooks bring back school days. “You always said just a minute, and I stayed until the library closed.”",
      "古い教科書で学生時代を思い出す。「少しだけって言って、いつも閉館まで付き合ったよね」"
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
          "问问最近在读什么。",
          "Ask what they've been reading lately.",
          "最近何を読んでいるか聞く。"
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
      "你翻过鱼灯想涂颜色，{p}用纸挡住内侧。“还有二十一天呢。”",
      "You turn the lantern to paint; {p} covers the inside. “Twenty-one days to go.”",
      "色を塗ろうと裏返すと紙で隠す。「あと二十一日」"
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
      "{p}端出两份煎蛋，一个圆圆的，一个破了。“你吃太阳，我吃云。”",
      "Two fried eggs arrive, one round and one broken. “You eat the sun, I'll eat the cloud.”",
      "目玉焼きが二つ。丸いのと崩れたの。「太陽はあなた、雲は私」"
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
      "{p}说：“今天想留两个小时给自己。晚点再一起吃饭，可以吗？”",
      "“I'd like two hours to myself today. Dinner later?”",
      "「今日は二時間くらい一人で過ごしたい。あとでご飯でもいい？」"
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
      "手机倒计时三、二、一。{p}最后一秒做了鬼脸。",
      "Three, two, one. {p} makes a face at the last second.",
      "三、二、一。最後の瞬間に変顔。"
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
          "下次我想专门去拍照。",
          "I'd love a photography outing next time.",
          "今度は写真を撮りに出かけたい。"
        ],
        [
          "{p}记在手机备忘录里。",
          "{p} adds it to a phone note.",
          "スマホのメモに書く。"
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
      "下午手机震了一下。{p}说今天的安排可能要变，晚些才能确认。",
      "Your phone buzzes. {p} says today's plans may change and will confirm later.",
      "スマホが震える。「今日の予定が変わるかも。あとで確かめるね」"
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
      "游戏终于通关，{p}举起双手。“我们果然是最强搭档！”下一关十秒就输了。",
      "You clear the level. “We're the best team!” Ten seconds later you lose the next.",
      "クリアして両手を上げる。「最強のコンビ！」次は十秒で負けた。"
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
      "{p}拿出一个很夸张的挂饰。“店员说最近很流行。”你其实更喜欢简单的款式。",
      "{p} shows you an extravagant charm. “The shop says it's trendy.” You prefer simple designs.",
      "派手な飾りを出す。「流行ってるって」あなたはシンプルな物が好きだ。"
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
      "{p}把周末的空档留了出来。“出去玩，还是留一整天什么都不做？”",
      "{p} has kept the weekend free. “Go somewhere, or do absolutely nothing?”",
      "週末の予定を空けてくれた。「出かける？何もしない日にする？」"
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
      "车站旁的旅行店贴着海报。{p}指着地图：“下次假期想去哪儿？”",
      "Travel posters hang near the station. “Where next holiday?”",
      "駅前に旅行のポスター。「次の休み、どこへ行きたい？」"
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
          "你查住处，我查交通。",
          "You find lodging; I'll check trains.",
          "宿を探して。交通は調べるね。"
        ],
        [
          "两人的清单慢慢拼起来。",
          "Your lists begin to fit together.",
          "二人のリストがつながっていく。"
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
      "{p}递来一个小纸袋。“路过的时候看到了，想送给你。”鱼灯内侧的秘密还藏着。",
      "{p} hands you a little bag. “Saw it on my way.” The lantern's secret remains hidden.",
      "小さな紙袋を渡す。「通りがかりに見つけた」魚灯の秘密はまだ隠れている。"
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
      "{p}看着你的旅行清单：“你不是说轻松一点吗？为什么标了十七个地方？”",
      "{p} looks at the travel list. “Wasn't this meant to be relaxed? Why seventeen stops?”",
      "旅のリストを見る。「のんびりって言ったのに、なぜ十七か所？」"
    ],
    "choices": [
      [
        "date",
        [
          "这些都是顺路的。",
          "They're all on the way.",
          "全部ついでだよ。"
        ],
        [
          "“你对顺路是不是有特别的理解？”",
          "“Do you have a special definition of 'on the way'?”",
          "「ついでの意味、ちょっと違わない？」"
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
          "不用急，今天也可以不看手机。",
          "No rush. We can put phones away today.",
          "急がなくていい。今日はスマホなしでも。"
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
      "{p}拿起手机又放下。“最近有件事想说，不过还没想好怎么开口。”",
      "{p} picks up the phone, then puts it down. “There's something I want to say, but I don't know how yet.”",
      "スマホを手に取り、また置く。「話したいことがあるけど、どう言おうか迷ってる」"
    ],
    "choices": [
      [
        "repair",
        [
          "想好了再说，我也可以先讲讲自己。",
          "Take your time. I can start with my own feelings.",
          "考えがまとまってからでいい。私から話してもいいよ。"
        ],
        [
          "{p}坐近了一点。",
          "{p} sits a little closer.",
          "少し近くに座る。"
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
      "{p}拿出那盏第一天做的鱼灯，轻轻拂过边缘。“明天就可以看了。”",
      "{p} brings out the first lantern and brushes its edge. “Tomorrow you can read it.”",
      "最初の魚灯を出し、縁をなでる。「明日なら読めるよ」"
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
