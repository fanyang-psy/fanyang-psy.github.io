// Four independent routes for each of days 7, 14, 21 and 28.
const V25_WEEKLY=[
  {
    "title": [
      "说到一半的话",
      "Words left unsaid",
      "言いかけた言葉"
    ],
    "body": [
      "在桥边，{p}看着水面：“有时候我连一句普通的话都要想很久，怕说了又吵架。”",
      "By the bridge, {p} watches the water. “Sometimes even ordinary words take ages to say. I'm afraid we'll argue.”",
      "橋辺で水面を見る。「普通のことでも言うまでに時間がかかる。喧嘩になりそうで」"
    ],
    "choices": [
      [
        "repair",
        [
          "今天只谈一件最想说的事。",
          "Let's talk about just one thing today.",
          "今日は一つだけ話そう。"
        ],
        [
          "{p}慢慢说出了开头。",
          "{p} slowly begins.",
          "ゆっくり話し始める。"
        ]
      ],
      [
        "soft",
        [
          "我也需要一点时间，晚些再谈吧。",
          "I need some time too. Can we talk later?",
          "私も少し時間が欲しい。あとで話そう。"
        ],
        [
          "你们约定晚饭后再说。",
          "You agree to talk after dinner.",
          "夕食後に話すことにした。"
        ]
      ],
      [
        "pressure",
        [
          "难道每次都要我先开口吗？",
          "Must I always start the conversation?",
          "いつも私から話さなきゃいけないの？"
        ],
        [
          "{p}把刚才的话停在嘴边。",
          "{p} stops mid-sentence.",
          "言いかけた言葉を止める。"
        ]
      ]
    ]
  },
  {
    "title": [
      "手机里的等待",
      "Waiting for a message",
      "返信を待つ時間"
    ],
    "body": [
      "{p}翻了翻手机：“以前你不回消息，我不会想那么多。现在总忍不住看。”",
      "{p} checks the phone. “Before, I didn't think much of a late reply. Now I keep checking.”",
      "スマホを見る。「前は返信が遅くても気にしなかったのに、今は何度も見ちゃう」"
    ],
    "choices": [
      [
        "safe",
        [
          "有时我只是忙，不是不想你。",
          "Sometimes I'm busy, not avoiding you.",
          "忙しいだけで、会いたくないわけじゃないよ。"
        ],
        [
          "{p}把手机翻了过去。",
          "{p} turns the phone over.",
          "スマホを伏せる。"
        ]
      ],
      [
        "repair",
        [
          "那我们商量什么时候联系最舒服。",
          "Let's find a rhythm that works for us.",
          "連絡のペースを相談しよう。"
        ],
        [
          "你们试着定下一个方便的时间。",
          "You try agreeing on a convenient time.",
          "都合のいい時間を決めてみる。"
        ]
      ],
      [
        "growth",
        [
          "原来你也会这样。我有时也会等消息。",
          "So you feel that too. Sometimes I wait as well.",
          "私も返信を待ってしまう時があるよ。"
        ],
        [
          "{p}惊讶地抬起头。",
          "{p} looks up, surprised.",
          "驚いて顔を上げる。"
        ]
      ]
    ]
  },
  {
    "title": [
      "一人发呆的时间",
      "Time to daydream alone",
      "一人でぼんやりする時間"
    ],
    "body": [
      "{p}合上书：“喜欢和你在一起。不过现在连一个人发呆，都好像需要解释。”",
      "{p} closes a book. “I like being together. But even daydreaming alone feels like something I have to explain.”",
      "本を閉じる。「一緒にいるのは好き。でも一人でぼんやりするにも説明が必要な気がする」"
    ],
    "choices": [
      [
        "soft",
        [
          "以后想自己待会儿，直接说就好。",
          "Just tell me when you want time alone.",
          "一人でいたい時はそのまま言ってね。"
        ],
        [
          "{p}点头，重新打开书。",
          "{p} nods and opens the book again.",
          "うなずいて本を開く。"
        ]
      ],
      [
        "growth",
        [
          "其实我也想留些自己的时间。",
          "I want some time of my own too.",
          "私も自分の時間が欲しい。"
        ],
        [
          "你们交换了各自想做的事。",
          "You swap ideas for your own time.",
          "それぞれしたいことを話す。"
        ]
      ],
      [
        "repair",
        [
          "我会担心见面变少，能先约下次吗？",
          "I worry we'll meet less. Can we plan next time?",
          "会う時間が減るのは心配。次の予定を決めてもいい？"
        ],
        [
          "{p}拿出了日历。",
          "{p} takes out a calendar.",
          "カレンダーを出す。"
        ]
      ]
    ]
  },
  {
    "title": [
      "我们的小暗号",
      "Our little signal",
      "二人の合図"
    ],
    "body": [
      "夕阳下，{p}突然笑了：“以前我们是同学，现在有些小事，好像变得特别起来。”",
      "In the sunset, {p} smiles. “We used to be classmates. Now little things feel special.”",
      "夕暮れ、笑って言う。「同級生だった頃と違って、小さなことが特別に感じる」"
    ],
    "choices": [
      [
        "date",
        [
          "给我们约一个只有两个人懂的暗号。",
          "Let's make a signal only we understand.",
          "二人だけの合図を決めよう。"
        ],
        [
          "你们用一条小鱼当作暗号。",
          "You choose a little fish as your signal.",
          "小さな魚を合図にした。"
        ]
      ],
      [
        "growth",
        [
          "说说这星期最开心的一件事吧。",
          "What's your favorite moment this week?",
          "今週一番楽しかったことは？"
        ],
        [
          "{p}想了半天，发现不止一件。",
          "{p} thinks, then finds more than one.",
          "考え込んで、一つに絞れない。"
        ]
      ],
      [
        "soft",
        [
          "就这样坐会儿，也很好。",
          "Just sitting here is nice too.",
          "こうして座っているだけでもいいね。"
        ],
        [
          "两个人看着河上的光，没有急着说话。",
          "You watch the river lights without rushing to speak.",
          "川の光を見て、話すのを急がない。"
        ]
      ]
    ]
  },
  {
    "title": [
      "破了一个洞",
      "A hole in the lantern",
      "魚灯の穴"
    ],
    "body": [
      "灯会前夕，阵风刮倒了鱼灯。纸上破了一个洞，内侧写字的地方还完好。{p}皱眉：“昨天就该搬进来。”",
      "Before the festival, wind knocks over the lantern. The hidden writing is intact. {p} frowns. “We should've brought it inside yesterday.”",
      "祭りの前夜、風で魚灯が倒れ穴が開く。内側の文字は無事。「昨日、中に入れればよかった」"
    ],
    "choices": [
      [
        "repair",
        [
          "先看看怎么补，责任等会儿再谈。",
          "Let's see how to patch it, then talk about what happened.",
          "まず直し方を考えて、あとで話そう。"
        ],
        [
          "你们找到一张能盖住裂口的星形纸。",
          "You find a star-shaped patch.",
          "穴を覆う星形の紙を見つける。"
        ]
      ],
      [
        "soft",
        [
          "先休息五分钟，再决定怎么办。",
          "Five-minute break before we decide.",
          "五分休んでから決めよう。"
        ],
        [
          "{p}坐下喝水，重新拿起纸。",
          "{p} drinks water, then picks up the paper.",
          "水を飲んで紙を取り直す。"
        ]
      ],
      [
        "pressure",
        [
          "都怪你不早点收好。",
          "It's your fault for not putting it away.",
          "早く片づけなかったせいだよ。"
        ],
        [
          "你们沉默地把裂口暂时固定起来。",
          "In silence, you secure the tear for now.",
          "無言で破れを仮止めする。"
        ]
      ]
    ]
  },
  {
    "title": [
      "怕你失望",
      "Afraid of disappointing you",
      "がっかりさせたかも"
    ],
    "body": [
      "阵风吹破鱼灯，内侧的小字幸好无损。{p}捏着破纸：“对不起……你那么喜欢它。”",
      "Wind tears the lantern; the writing inside survives. {p} holds the torn paper. “Sorry… you loved it.”",
      "風で魚灯が破れたが、文字は無事。破れた紙を持つ。「ごめん……気に入ってたのに」"
    ],
    "choices": [
      [
        "safe",
        [
          "可惜是可惜，不过我没有怪你。",
          "It's a shame, but I don't blame you.",
          "残念だけど、あなたのせいじゃないよ。"
        ],
        [
          "{p}终于抬起头。",
          "{p} finally looks up.",
          "ようやく顔を上げる。"
        ]
      ],
      [
        "depend",
        [
          "你扶住，我找补纸。",
          "Hold it while I find a patch.",
          "持ってて。補修の紙を探すね。"
        ],
        [
          "两个人把破口固定住。",
          "Together you secure the tear.",
          "二人で破れを止める。"
        ]
      ],
      [
        "esteem",
        [
          "你之前做得很好，这次只是意外。",
          "You did great work. This was an accident.",
          "今まで上手に作ってたよ。今回は事故だよ。"
        ],
        [
          "{p}轻轻抚平了纸。",
          "{p} gently smooths the paper.",
          "そっと紙を伸ばす。"
        ]
      ]
    ]
  },
  {
    "title": [
      "让我先试一下",
      "Let me try first",
      "まず自分で試したい"
    ],
    "body": [
      "鱼灯倒在地上，秘密留言的纸没有破。{p}把灯往自己身边挪：“你先回去吧，我修。”",
      "The lantern falls; the secret note survives. {p} draws it closer. “Go on home. I'll fix it.”",
      "魚灯が倒れる。秘密の文字は無事。「先に帰って。直しておく」と手元に寄せる。"
    ],
    "choices": [
      [
        "soft",
        [
          "好，有需要就叫我。我在附近。",
          "Okay. Call if you need me. I'll be nearby.",
          "分かった。必要なら呼んで。近くにいるね。"
        ],
        [
          "{p}选了一张补纸。",
          "{p} chooses patch paper.",
          "補修の紙を選ぶ。"
        ]
      ],
      [
        "little",
        [
          "我只帮你找材料，怎么样？",
          "How about I just find materials?",
          "材料を探すだけならどう？"
        ],
        [
          "{p}递来一张材料清单。",
          "{p} hands over a list.",
          "材料のリストを渡す。"
        ]
      ],
      [
        "depend",
        [
          "我想一起修，但你来决定怎么补。",
          "I'd like to help; you decide how to patch it.",
          "一緒に直したい。方法は任せるね。"
        ],
        [
          "{p}挪出一小块桌面。",
          "{p} clears a small space on the table.",
          "机の端を空ける。"
        ]
      ]
    ]
  },
  {
    "title": [
      "有裂痕的星星",
      "A star over the tear",
      "傷を覆う星"
    ],
    "body": [
      "一阵风把鱼灯吹倒了。秘密字条完好。{p}盯着破洞：“给它补颗星星怎么样？”",
      "Wind knocks over the lantern. Its secret survives. {p} studies the hole. “What if we patch it with a star?”",
      "風で魚灯が倒れた。秘密の文字は無事。「星で直したらどう？」と穴を見る。"
    ],
    "choices": [
      [
        "date",
        [
          "那它就是夜空里的鱼了。",
          "Then it'll be a fish in the night sky.",
          "夜空を泳ぐ魚になるね。"
        ],
        [
          "你们贴好星星，对着灯笑起来。",
          "You attach the star and smile at the lantern.",
          "星を貼り、灯りを見て笑う。"
        ]
      ],
      [
        "growth",
        [
          "试试让星星的颜色跟鱼鳞呼应。",
          "Let's match the star to the scales.",
          "星の色をうろこに合わせよう。"
        ],
        [
          "{p}拿出两种颜色来比较。",
          "{p} compares two colors.",
          "二色を並べて比べる。"
        ]
      ],
      [
        "soft",
        [
          "今天补牢就好，不必完美。",
          "A sturdy patch is enough. No need for perfection.",
          "しっかり直れば十分。完璧じゃなくていい。"
        ],
        [
          "你们留下了小小的修补痕迹。",
          "You leave a little visible patch.",
          "小さな補修の跡を残す。"
        ]
      ]
    ]
  },
  {
    "title": [
      "新的安排",
      "A new schedule",
      "新しい予定"
    ],
    "body": [
      "{p}收到一个个人发展机会，需要占用部分周末。“我想试试，可我们最近见面已经不多了。”",
      "{p} gets a personal opportunity that will take some weekends. “I want to try, but we haven't met much lately.”",
      "週末を使う新しい機会が来る。「挑戦したいけど、最近あまり会えてないよね」"
    ],
    "choices": [
      [
        "repair",
        [
          "一起看看时间表，找个能接受的安排。",
          "Let's look at our schedules and find something workable.",
          "予定を見て、お互い納得できる形を探そう。"
        ],
        [
          "你们在两张日历上圈出空档。",
          "You circle free slots on two calendars.",
          "二冊のカレンダーに空き時間を囲む。"
        ]
      ],
      [
        "growth",
        [
          "我希望你去，我也有自己的事想做。",
          "I hope you go. I have things I want to do too.",
          "挑戦してほしい。私にもしたいことがある。"
        ],
        [
          "{p}把申请表展开。",
          "{p} unfolds the application.",
          "応募用紙を広げる。"
        ]
      ],
      [
        "pressure",
        [
          "刚在一起就这样，以后怎么办？",
          "We're barely dating. What about later?",
          "付き合ったばかりなのに、これからどうするの？"
        ],
        [
          "{p}没有立刻回答。",
          "{p} doesn't answer immediately.",
          "すぐには答えなかった。"
        ]
      ]
    ]
  },
  {
    "title": [
      "想去，又怕失去你",
      "Wanting to go, fearing loss",
      "行きたいけど不安"
    ],
    "body": [
      "{p}展示一个课程的通知：“很想报名。又怕你觉得我不想陪你了。”",
      "{p} shows a course announcement. “I want to apply, but I'm afraid you'll think I don't want to be with you.”",
      "講座の案内を見せる。「申し込みたい。でも一緒にいたくないと思われそうで」"
    ],
    "choices": [
      [
        "esteem",
        [
          "这是你认真考虑的机会，值得试试。",
          "You've thought this through. It's worth a try.",
          "よく考えた機会だね。挑戦する価値があるよ。"
        ],
        [
          "{p}重新读了一遍报名条件。",
          "{p} rereads the requirements.",
          "条件を読み直す。"
        ]
      ],
      [
        "repair",
        [
          "我会想你，咱们先商量见面时间。",
          "I'll miss you. Let's plan when we'll meet.",
          "会いたくなるから、会う時間を相談しよう。"
        ],
        [
          "{p}把课程时间告诉你。",
          "{p} shares the timetable.",
          "講座の時間を教えてくれる。"
        ]
      ],
      [
        "soft",
        [
          "不必现在决定，按你自己的想法来。",
          "No need to decide now. Go at your own pace.",
          "今決めなくていい。自分の気持ちで選んで。"
        ],
        [
          "{p}把通知保存下来。",
          "{p} saves the announcement.",
          "案内を保存する。"
        ]
      ]
    ]
  },
  {
    "title": [
      "不必把梦想交出去",
      "Keep your own dream",
      "夢は自分のもの"
    ],
    "body": [
      "{p}说有一个个人项目想做：“我还没想好怎么安排，不想现在就做承诺。”",
      "{p} has a personal project in mind. “I haven't figured out the schedule. I don't want to promise anything yet.”",
      "個人の計画があるという。「まだ日程は未定。今は約束しづらい」"
    ],
    "choices": [
      [
        "soft",
        [
          "等你确定了再说，我也要安排自己的事。",
          "Tell me when you know. I'll plan my own time too.",
          "決まったら教えて。私も自分の予定を考えるね。"
        ],
        [
          "{p}把项目草稿留在桌上。",
          "{p} leaves the draft on the table.",
          "計画の下書きを机に置く。"
        ]
      ],
      [
        "growth",
        [
          "可以先讲讲项目本身吗？",
          "Can you tell me about the project itself?",
          "計画そのものについて聞いてもいい？"
        ],
        [
          "{p}打开笔记，讲起了想尝试的内容。",
          "{p} opens the notes and shares the idea.",
          "ノートを開き、試したいことを話す。"
        ]
      ],
      [
        "repair",
        [
          "我希望见面时间也能提前确定一些。",
          "I'd like some of our dates to be planned ahead.",
          "会う時間も少し早めに決めたいな。"
        ],
        [
          "你们找到一个暂定时间。",
          "You find a tentative time.",
          "仮の日程を決める。"
        ]
      ]
    ]
  },
  {
    "title": [
      "各自的花期",
      "Growing in our own time",
      "それぞれの花期"
    ],
    "body": [
      "{p}把个人计划放在你的计划旁边：“我们好像都有不少想做的事情。”",
      "{p} puts a personal plan beside yours. “Looks like we both have a lot we want to do.”",
      "自分の計画をあなたの隣に置く。「二人ともやりたいことが多いね」"
    ],
    "choices": [
      [
        "growth",
        [
          "各自试试，见面再交换进展。",
          "Let's try our own things and share progress when we meet.",
          "それぞれ挑戦して、会った時に進捗を話そう。"
        ],
        [
          "你们写下各自的第一步。",
          "You write down your first steps.",
          "それぞれ最初の一歩を書く。"
        ]
      ],
      [
        "depend",
        [
          "有需要的时候，我们也可以互相帮忙。",
          "We can help each other when needed.",
          "必要な時は助け合えるね。"
        ],
        [
          "{p}写下了一项具体能帮的事。",
          "{p} notes one concrete way to help.",
          "具体的に手伝えることを書く。"
        ]
      ],
      [
        "date",
        [
          "每周留一个轻松的晚上一起吃饭吧。",
          "Keep one easy dinner together each week?",
          "週に一度、気楽に夕食を食べようか。"
        ],
        [
          "你们把那晚空了出来。",
          "You keep an evening free.",
          "その夜を空けておく。"
        ]
      ]
    ]
  },
  {
    "title": [
      "还没说完",
      "Not quite finished",
      "まだ話の途中"
    ],
    "body": [
      "河边长椅上，{p}沉默了一会儿：“有些话当时没说好。今天能再聊聊吗？”",
      "At the riverside bench, {p} pauses. “Some things came out wrong. Can we talk today?”",
      "川辺のベンチで黙ってから言う。「うまく話せなかったことがある。今日話せる？」"
    ],
    "choices": [
      [
        "repair",
        [
          "好，我先听，你讲完再换我。",
          "Okay, I'll listen first, then my turn.",
          "うん、まず聞く。終わったら私も話すね。"
        ],
        [
          "你们第一次没有打断对方。",
          "For once, neither interrupts.",
          "初めて遮らずに話す。"
        ]
      ],
      [
        "soft",
        [
          "我想先想一想，今晚再聊。",
          "I need to think. Let's talk tonight.",
          "少し考えて、夜に話したい。"
        ],
        [
          "{p}问你什么时间方便。",
          "{p} asks when works for you.",
          "都合のいい時間を聞く。"
        ]
      ],
      [
        "withdraw",
        [
          "过去的事就不要再提了。我不想谈。",
          "It's in the past. I don't want to talk about it.",
          "もう過ぎたことだよ。その話はしたくない。"
        ],
        [
          "{p}把话收了回去。你们换了话题，但那个问题并没有解决。",
          "{p} stops talking. You change the subject, but the issue remains unresolved.",
          "言葉を飲み込む。話題は変わったが、問題は解決していない。"
        ]
      ]
    ]
  },
  {
    "title": [
      "不再猜来猜去",
      "No more guessing",
      "もう推測ばかりしない"
    ],
    "body": [
      "{p}在长椅边说：“有时候我不敢问你，反而一直猜。今天想直接问问。”",
      "By the bench, {p} says, “Sometimes I keep guessing instead of asking. Today I'd rather ask.”",
      "ベンチで言う。「聞けなくて想像ばかりする時がある。今日は直接聞きたい」"
    ],
    "choices": [
      [
        "safe",
        [
          "可以，你想知道什么？",
          "Of course. What do you want to know?",
          "いいよ。何が知りたい？"
        ],
        [
          "{p}慢慢说出了问题。",
          "{p} slowly asks.",
          "ゆっくり質問する。"
        ]
      ],
      [
        "repair",
        [
          "我们各自说一件最在意的事。",
          "Let's each name one thing that matters.",
          "一つずつ大切なことを話そう。"
        ],
        [
          "你们把话题写在纸上。",
          "You write the topics on paper.",
          "話題を紙に書く。"
        ]
      ],
      [
        "soft",
        [
          "今天先说一小部分也可以。",
          "A little at a time is okay.",
          "今日は少しだけでもいいよ。"
        ],
        [
          "{p}没有急着把全部说完。",
          "{p} doesn't rush to say everything.",
          "全部を急いで話さない。"
        ]
      ]
    ]
  },
  {
    "title": [
      "安静也能被听见",
      "Even silence can be heard",
      "沈黙も伝わる"
    ],
    "body": [
      "{p}在河边放下手机：“有时我不是不想说，只是需要先把脑袋里的事情理清楚。”",
      "{p} puts down the phone. “Sometimes I need to sort things out before I can speak.”",
      "川辺でスマホを置く。「話したくないんじゃなくて、整理する時間が必要な時がある」"
    ],
    "choices": [
      [
        "soft",
        [
          "可以先整理，再告诉我你准备好了。",
          "Take your time, then tell me when you're ready.",
          "整理して、話せる時に教えてね。"
        ],
        [
          "{p}松了一口气。",
          "{p} lets out a breath.",
          "ほっと息をつく。"
        ]
      ],
      [
        "repair",
        [
          "我会担心你突然不理我，能先发句消息吗？",
          "I worry when you go quiet. Could you send a short note first?",
          "急に返事がなくなると心配。短い連絡だけもらえる？"
        ],
        [
          "{p}试着想了一句可以发的消息。",
          "{p} thinks of a short message to send.",
          "送れる短い言葉を考える。"
        ]
      ],
      [
        "growth",
        [
          "我也需要整理自己的想法。",
          "I need to sort out my thoughts too.",
          "私も気持ちを整理したい。"
        ],
        [
          "你们分别写下一句话。",
          "You each write a sentence.",
          "一文ずつ書く。"
        ]
      ]
    ]
  },
  {
    "title": [
      "比刚认识时多一点",
      "A little more than before",
      "出会った頃より少し"
    ],
    "body": [
      "{p}看着河面：“一个月快过去了。我们现在好像比刚开始更会说话了。”",
      "{p} looks at the river. “Almost a month. I think we talk a little better now.”",
      "川面を見る。「もうすぐ一か月。最初より少し話せるようになった気がする」"
    ],
    "choices": [
      [
        "growth",
        [
          "说说我们各自学会了什么。",
          "What have we each learned?",
          "お互い何を覚えたか話そう。"
        ],
        [
          "你们各说了一件小事。",
          "You each name one small thing.",
          "小さなことを一つずつ話す。"
        ]
      ],
      [
        "date",
        [
          "回到告白的地方，再拍张照片。",
          "Let's take a photo where we confessed.",
          "告白した場所で写真を撮ろう。"
        ],
        [
          "{p}把相机调成了定时。",
          "{p} sets the camera timer.",
          "カメラをタイマーにする。"
        ]
      ],
      [
        "repair",
        [
          "还有没有什么想说却没说的？",
          "Anything you've wanted to say but haven't?",
          "まだ言えていないことはある？"
        ],
        [
          "{p}想了一会儿，认真回答。",
          "{p} considers it, then answers.",
          "考えてから真剣に答える。"
        ]
      ]
    ]
  }
];
