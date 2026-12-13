// Four independent routes for each of days 7, 14, 21 and 28.
const V25_WEEKLY=[
  {
    "title": [
      "说到一半的话",
      "Words left unsaid",
      "言いかけた言葉"
    ],
    "body": [
      "交往快一周了。你们在桥边休息，{p}说起最近的一点顾虑：“有时候我想换个吃饭的地方，或者想早一点回家，又怕你觉得我不想陪你。以后有不同想法的时候，我们能直接说出来吗？”",
      "Nearly a week into dating, you rest by the bridge. {p} shares a concern. “Sometimes I'd like a different restaurant or to head home earlier, but I worry you'll think I don't want to spend time with you. Can we tell each other when we want different things?”",
      "付き合ってもうすぐ一週間。橋辺で休んでいると、{p}が最近の心配を話した。「別のお店に行きたいとか、早めに帰りたい時に、会いたくないと思われそうで言いにくいんだ。希望が違う時も言っていい？」"
    ],
    "choices": [
      [
        "repair",
        [
          "当然可以。比如今天想吃什么，咱们就各说一个想法。",
          "Of course. Let's start by each saying what we'd like to eat today.",
          "もちろん。じゃあ今日食べたいものから、お互い一つずつ言ってみよう。"
        ],
        [
          "{p}笑了，说今天其实想吃面。你们开始商量晚饭。",
          "{p} smiles and admits they feel like noodles today. You discuss dinner.",
          "{p}が笑って、実は今日は麺が食べたいと話した。夕食の相談を始める。"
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
      "你们在咖啡馆等饮料，{p}把手机翻来翻去。“以前还是同学的时候，你忙起来没回消息，我也不怎么在意。现在有时等了好久，就会担心是不是我说错了什么。你忙的时候一般多久能回呀？”",
      "Waiting for drinks at a café, {p} turns their phone over and over. “Back when we were classmates, I didn't mind much if you were too busy to reply. Now, after a while, I worry I've said something wrong. When you're busy, when can you usually reply?”",
      "カフェで飲み物を待ちながら、{p}がスマホを何度も裏返す。「同級生の頃は忙しくて返事がなくても気にならなかったのに、今は待ってると何か変なこと言ったかなって心配になる。忙しい時って、いつ頃返事できそう？」"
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
      "你们在书店旁的休息区各自看书。{p}合上书，有点不好意思地说：“我很喜欢和你在一起。不过有时候我想自己看会儿书，又怕你觉得我在躲你。以后想一个人待会儿，可以直接说吗？”",
      "You read separately in a sitting area near the bookshop. {p} closes their book. “I love spending time with you. Sometimes I want to read alone, but worry you'll think I'm avoiding you. Is it okay if I just say when I need some time?”",
      "本屋の休憩スペースでそれぞれ本を読んでいる。{p}が本を閉じ、少し照れて言う。「一緒にいるのは好き。でも一人で読みたい時、避けてると思われないか心配で。これから一人の時間がほしい時はそのまま言っていい？」"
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
      "傍晚，你们坐在河边看夕阳。{p}突然笑了：“以前还是同学的时候，路过这里也没什么特别的。现在看到这条河，就会想起你。我们要不要给这周留个小纪念？”",
      "At sunset you sit by the river. {p} smiles. “This place used to feel ordinary when we were classmates. Now the river makes me think of you. Shall we make a little keepsake of our first week?”",
      "夕暮れの川辺で、{p}がふと笑った。「同級生だった頃はここを通っても何とも思わなかったのに、今は川を見るとあなたを思い出す。一週間の小さな記念を作らない？」"
    ],
    "choices": [
      [
        "date",
        [
          "那以后想你了，就发一个只有我们懂的表情吧。",
          "Then when we miss each other, let's send an emoji only we understand.",
          "じゃあ会いたくなったら、二人だけに通じる絵文字を送ろう。"
        ],
        [
          "你们选了一条小鱼的表情作为暗号。{p}马上发了一条给你，两个人都笑了。",
          "You pick a fish emoji as your little signal. {p} sends one immediately, and you both laugh.",
          "小魚の絵文字を合図にする。{p}が早速送ってきて、二人で笑った。"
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
      "快满一个月了，你们回到河边长椅。{p}犹豫了一会儿：“这段时间有些时候我们没能把话说清楚。我想以后有分歧时，不要只是忍着。今天可以聊聊吗？”",
      "Nearly a month in, you return to the riverside bench. {p} hesitates. “There were times we didn't quite talk things through. I'd like us not to just bottle things up when we disagree. Could we talk today?”",
      "もうすぐ一か月。川辺のベンチに戻る。{p}が少しためらう。「ちゃんと話せなかった時もあったね。これから意見が違う時、ただ我慢するのはやめたい。今日少し話せる？」"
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
          "{p}先说出自己的顾虑。你认真听完，再告诉对方你当时的感受。",
          "{p} shares their concern first. You listen, then explain how you felt.",
          "{p}が先に気になることを話し、あなたは最後まで聞いてから自分の気持ちを伝えた。"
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
      "你们坐在河边，{p}把手机收起来。“有时候你安静下来，我就会猜是不是我做错了什么。其实我想直接问你：你希望我在这种时候怎么跟你相处？”",
      "Sitting by the river, {p} puts their phone away. “Sometimes when you go quiet, I wonder if I've done something wrong. I'd rather ask you directly: how would you like me to act at those times?”",
      "川辺に座り、{p}がスマホをしまう。「黙っている時、何か悪いことをしたかなって考えてしまうことがある。直接聞きたいんだけど、そういう時はどう接してほしい？」"
    ],
    "choices": [
      [
        "safe",
        [
          "你可以直接问我。我有时只是累了，不一定是对你不满。",
          "You can ask me directly. Sometimes I'm just tired; it doesn't mean I'm upset with you.",
          "直接聞いていいよ。疲れているだけの時もあって、不満があるとは限らないよ。"
        ],
        [
          "{p}点点头：“好，那我下次先问，不自己一直猜。”",
          "{p} nods. “Okay. Next time I'll ask instead of guessing.”",
          "{p}がうなずく。「うん、次は一人で考え込まずに聞くね」"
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
      "沿河散步的时候，{p}说起自己有时回消息很慢的原因：“碰到不好回答的问题，我有时要先想一想，不是故意不理你。以后这种时候，我怎么做你会比较放心？”",
      "On a riverside walk, {p} explains why replies sometimes take a while. “When a question is hard to answer, I need time to think. I'm not ignoring you on purpose. What could I do to help you feel at ease?”",
      "川沿いを歩きながら、{p}が返信に時間がかかる理由を話す。「答えにくいことは少し考えたいんだ。無視してるわけじゃないよ。そういう時、どうしたら安心できる？」"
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
          "{p}想了想：“那我就先说‘我想静一会儿，等会儿联系你’，可以吗？”你们约好晚些时候再聊。",
          "{p} thinks. “What if I say, 'I need a little quiet time; I'll text you later'?” You agree to check in later.",
          "{p}が考える。「少し一人で落ち着きたいから、あとで連絡するね、って先に言うのはどう？」あとで話すことにした。"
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
      "你们又来到第一次告白的河边。{p}看着水面：“快一个月了。以前我们只是同学，现在已经有了这么多两个人的回忆。你觉得这段时间有什么不一样吗？”",
      "You return to the river where you confessed. {p} looks at the water. “Almost a month. We were just classmates before, and now we have so many memories together. What feels different to you?”",
      "告白した川辺に戻る。{p}が水面を見る。「もうすぐ一か月だね。同級生だったのに、二人の思い出がこんなにできた。何か変わったと思う？」"
    ],
    "choices": [
      [
        "growth",
        [
          "我们各说一件这一个月发现对方的事吧。",
          "Let's each share one thing we've learned about the other this month.",
          "この一か月で相手について知ったことを、一つずつ話そう。"
        ],
        [
          "你们各自想了一会儿，说起几件以前没有留意过的小事。",
          "You both think for a moment and talk about little things you hadn't noticed before.",
          "少し考えて、以前は気づかなかった小さなことを話し合った。"
        ]
      ],
      [
        "date",
        [
          "既然已经回到这里，那再拍一张照片吧。",
          "Since we're back here, let's take another photo.",
          "せっかくここに戻ってきたし、もう一枚写真を撮ろう。"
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
