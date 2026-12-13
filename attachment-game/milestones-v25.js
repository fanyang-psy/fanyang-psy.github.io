// Four independent routes for each of days 7, 14, 21 and 28.
const V25_WEEKLY=[
  {
    "title": [
      "说到一半的话",
      "Words left unsaid",
      "言いかけた言葉"
    ],
    "body": [
      "过桥时，你问{p}今晚吃什么。{p}还是像往常一样说吃什么都行。可走到桥头，{p}忽然停了下来。“其实我今天想换家店。每次你说想去哪儿，我都怕扫了你的兴。以后咱俩想法不一样，能直接说吗？”",
      "Crossing the bridge, you ask {p} what sounds good for dinner. At first, anything will do, as usual. Then {p} stops. “Actually, I’d like to try somewhere else tonight. When you suggest a place I hate to spoil your fun. Can we say so when we want different things?”",
      "橋を渡りながら{p}に夕飯の希望を聞くと、いつもどおり何でもいいという返事。ところが橋のたもとで{p}が立ち止まった。「本当は今日、別のお店に行ってみたいんだ。せっかく誘ってくれたのにって、いつも言い出せなくて。意見が違っても、ちゃんと言っていい？」"
    ],
    "choices": [
      [
        "repair",
        [
          "当然。那我先问问，你今天想吃什么？",
          "Of course. What are you in the mood for tonight?",
          "もちろん。今日は何が食べたい？"
        ],
        [
          "“桥头那家面馆，我都路过三回了。”你们顺着香味找过去，门口正好空出两张座位。",
          "“The noodle shop by the bridge. I’ve walked past it three times.” You follow the aroma and find two seats by the door.",
          "「橋のたもとの麺屋さん。もう三回も前を通ったんだ」香りに誘われて行ってみると、入り口に二席空いていた。"
        ]
      ],
      [
        "soft",
        [
          "我想先听听你想吃什么，别的等吃完再聊，好吗？",
          "Tell me what you’d like for dinner first. Can we talk about the rest afterward?",
          "まず何が食べたいか聞かせて。続きは食べてからでもいい？"
        ],
        [
          "{p}指了指桥头的面馆。你们先去填饱肚子，约好回来的路上再接着聊。",
          "{p} points to the noodle shop by the bridge. You agree to eat first and pick up the conversation on the way back.",
          "{p}は橋のたもとの麺屋を指さした。まず腹ごしらえをして、帰り道で続きを話すことにした。"
        ]
      ],
      [
        "pressure",
        [
          "你每次都说随便，难道还得我一句一句地问？",
          "You always say anything’s fine. Do I have to keep asking?",
          "いつも何でもいいって言うよね。毎回こっちから聞き出さなきゃいけないの？"
        ],
        [
          "{p}指向桥头的手又放了下来。“算了，还是去原来那家吧。”",
          "{p} lowers the hand pointing toward the end of the bridge. “Never mind. Let’s go to the usual place.”",
          "橋の先を指さしかけた{p}が手を下ろした。「もういいよ。いつもの店にしよう」"
        ]
      ]
    ]
  },
  {
    "title": [
      "等你回消息的时候",
      "Waiting for your reply",
      "返事を待つ間"
    ],
    "body": [
      "在咖啡馆等饮料时，{p}把手机翻过来，又翻回去。“以前当同学，你半天不回消息，我就猜你在忙。现在等久了，我会忍不住把聊天记录再看一遍，怕自己说错了什么。你一般什么时候方便回消息呀？”",
      "Waiting for drinks at the café, {p} keeps turning the phone over. “When we were classmates, I figured you were busy if you didn’t reply for hours. Now I read our chat over and over, wondering if I said something wrong. When’s a good time to text?”",
      "カフェで飲み物を待ちながら、{p}はスマホを何度も裏返した。「同級生の頃は半日返事がなくても、忙しいんだなって思えたのに。今は何か変なこと言ったかなって、何度も読み返すんだ。いつなら連絡しやすい？」"
    ],
    "choices": [
      [
        "safe",
        [
          "我有时一忙就顾不上看手机。等我有空了，还是很想跟你聊。",
          "I sometimes get too busy to check my phone. I still look forward to talking to you.",
          "忙しくてスマホを見られないこともあるけど、話せる時間はいつも楽しみだよ。"
        ],
        [
          "{p}把手机扣在桌上。“那我下次就不用把发出去的话读上三遍了。”",
          "{p} puts the phone facedown. “Maybe next time I won’t have to reread everything three times.”",
          "{p}がスマホを伏せた。「今度は送った文を三回も読み返さなくて済みそう」"
        ]
      ],
      [
        "repair",
        [
          "白天咱们有空就回，晚饭后再慢慢聊，怎么样？",
          "How about we reply when we can during the day and catch up after dinner?",
          "昼間は手が空いたときに返して、夕飯のあとにゆっくり話そうか？"
        ],
        [
          "“好，吃完饭我给你打电话。”{p}说完，顺手在手机上设了个提醒。",
          "“I’ll call you after dinner, then.” {p} sets a reminder.",
          "「じゃあ、食べ終わったら電話するね」{p}はスマホにリマインダーを入れた。"
        ]
      ],
      [
        "growth",
        [
          "我也会等你的消息。上次一句晚安，我打了三遍才发出去。",
          "I wait for your texts too. I typed goodnight three times before I sent it the other day.",
          "私も返事を待っちゃうよ。この前、おやすみの一言を三回も打ち直したんだ。"
        ],
        [
          "{p}抬起头。“真的？那天我也在想，到底要不要再加个爱心。”",
          "{p} looks up. “Really? That night I couldn’t decide whether to add a heart.”",
          "{p}が顔を上げた。「ほんと？ あの日、私もハートをつけるか迷ってたよ」"
        ]
      ]
    ]
  },
  {
    "title": [
      "一个人看书的时间",
      "Time to read alone",
      "一人で本を読む時間"
    ],
    "body": [
      "书店的休息区只剩两张相邻的椅子。你们坐下没多久，{p}就把书合上了。“我一看书就容易忘了时间，跟你出来又总觉得该陪你说说话。以后想一个人静静看会儿书，能直接跟你说吗？”",
      "The last two seats at the bookstore are side by side. Soon after you sit down, {p} closes the book. “When I’m reading I lose track of time. But when we’re out I feel like I should be talking to you. Can I tell you when I’d like some time to read alone?”",
      "書店の休憩スペースには隣り合う二席だけが空いていた。座ってすぐ、{p}が本を閉じた。「本を読むと、つい時間を忘れるんだ。でも一緒に出かけた日は話さなきゃって思って。一人で読みたいとき、そう言ってもいい？」"
    ],
    "choices": [
      [
        "soft",
        [
          "当然。你先看，我去那边挑本书。",
          "Of course. Read on. I’ll go find a book.",
          "もちろん。読んでて。私も本を探してくるね。"
        ],
        [
          "{p}重新翻开书。等你挑好回来，旁边的座位上放着一本你一直在找的小说。",
          "{p} opens the book again. When you come back, the novel you’ve been looking for is on the seat beside them.",
          "{p}がまた本を開いた。あなたが戻ると、隣の椅子にはずっと探していた小説が置いてあった。"
        ]
      ],
      [
        "growth",
        [
          "我也想留点时间做自己的事。咱们说说各自想干什么吧。",
          "I’d like some time to myself too. What would we each like to do?",
          "私も一人の時間が欲しいな。お互い何をしたいか話してみない？"
        ],
        [
          "{p}想把手里这本书读完，你想沿河走走。你们各自出发，约好回头交换见闻。",
          "{p} wants to finish the book and you’d like a riverside walk. You go your separate ways, agreeing to swap stories later.",
          "{p}は本の続きを読みたい。あなたは川沿いを歩きたい。それぞれの時間を過ごしてから、あとで話を聞かせ合うことにした。"
        ]
      ],
      [
        "repair",
        [
          "我怕咱们各忙各的，见面就少了。能先约好下次见面的时间吗？",
          "I worry we’ll get busy and hardly meet. Can we plan our next date first?",
          "お互い忙しくて会えなくなるのは寂しいな。次に会う日だけ先に決めない？"
        ],
        [
          "{p}翻开日历。“那我们先把周末的下午留出来？我正想约你呢。”",
          "{p} opens the calendar. “How about keeping an afternoon free this weekend? I was just about to ask.”",
          "{p}がカレンダーを開く。「週末の午後は空けておこうか。ちょうど誘おうと思ってたんだ」"
        ]
      ]
    ]
  },
  {
    "title": [
      "我们的小暗号",
      "A signal just for us",
      "二人だけの合図"
    ],
    "body": [
      "傍晚，河面上的一条小鱼跃出水面。{p}拉了拉你的衣袖。“以前一起回家，天天经过这条河。现在只要一看见鱼，我就想起咱们画鱼灯的样子。要不要给这几天留个纪念？”",
      "At dusk a fish jumps out of the river. {p} tugs at your sleeve. “We used to walk past here every day after class. Now every fish reminds me of us painting that lantern. Shall we do something to remember these first few days?”",
      "夕暮れの川で小さな魚が跳ねた。{p}があなたの袖を引いた。「昔は毎日ここを一緒に通って帰ったよね。今は魚を見ると、二人で魚灯に絵を描いたときのことを思い出すんだ。この数日を何か記念に残さない？」"
    ],
    "choices": [
      [
        "date",
        [
          "那以后想对方了，就发一条小鱼吧。",
          "Let’s send each other a little fish whenever we miss each other.",
          "じゃあ、会いたくなったら魚の絵文字を送ろうよ。"
        ],
        [
          "手机在你手里震了一下。发来小鱼的人就坐在你身边，正等着你笑。",
          "Your phone buzzes. The person who sent the little fish is right beside you, waiting for you to smile.",
          "手の中でスマホが震えた。魚を送ってきた人がすぐ隣で、あなたが笑うのを待っている。"
        ]
      ],
      [
        "growth",
        [
          "咱们各说一件这几天最开心的事吧。",
          "Let’s each name our happiest moment so far.",
          "一番うれしかったこと、一つずつ話そうよ。"
        ],
        [
          "“我先来。那天你问我要不要在一起，我差点没听见后半句，光顾着高兴了。”",
          "“I’ll go first. When you asked me out, I was so happy I barely heard the end of the question.”",
          "「じゃあ私から。あの日、好きって言ってくれたのがうれしくて、後半はほとんど聞こえなかったんだ」"
        ]
      ],
      [
        "soft",
        [
          "咱们再坐一会儿吧。我想记住现在这个样子。",
          "Let’s stay here a little longer. I want to remember this.",
          "もう少しここにいようよ。今のこと、覚えておきたいな。"
        ],
        [
          "{p}往你身边挪了一点。直到河对岸的路灯亮起来，你们才发现天快黑了。",
          "{p} moves a little closer. You only notice how late it is when the lights come on across the river.",
          "{p}が少しだけ近くに寄った。向こう岸に明かりがともり、もう日が暮れかけていることに気づいた。"
        ]
      ]
    ]
  },
  {
    "title": [
      "鱼灯破了个洞",
      "A hole in the lantern",
      "魚灯に開いた穴"
    ],
    "body": [
      "灯会快开始了。你们刚把鱼灯放到窗边，一阵风就把它吹倒了。灯纸磕出一个洞，好在背面写字的地方还完好。{p}皱着眉捡起灯。“刚才咱们俩都以为对方会扶住它，对吧？”",
      "It’s almost festival time. You’ve just set the lantern by the window when a gust knocks it over. The paper tears, but the writing is safe. {p} picks it up with a frown. “We each thought the other one had it, didn’t we?”",
      "もうすぐお祭り。窓辺に置いた魚灯が風で倒れ、紙に穴が開いた。裏の文字は無事だ。拾い上げた{p}が眉を寄せる。「お互い、相手が押さえてると思ってたんだよね」"
    ],
    "choices": [
      [
        "repair",
        [
          "我刚才也松手了。这次我扶稳，你来补，行吗？",
          "I let go too. I’ll hold it steady this time. Could you patch it?",
          "私も手を離しちゃった。今度はしっかり持つから、貼ってくれる？"
        ],
        [
          "{p}剪了颗纸星星，你稳稳托着鱼灯，直到星星的最后一个角也贴牢了。",
          "{p} cuts out a paper star. You hold the lantern steady until the very last point is glued down.",
          "{p}が紙で星を切り抜いた。最後の角がしっかりくっつくまで、あなたは魚灯を支えた。"
        ]
      ],
      [
        "soft",
        [
          "我有点急，先坐五分钟，再一起想办法吧。",
          "I’m a bit rattled. Can we sit for five minutes, then work it out?",
          "ちょっと焦っちゃった。五分休んでから一緒に考えよう。"
        ],
        [
          "喝了几口水，你们终于静下心来。{p}描好星星，你沿着线剪下来贴在灯上，正好盖住破洞。",
          "A drink of water helps you both settle. {p} outlines a star and you cut it out. It covers the hole perfectly.",
          "水を飲んで落ち着いたところで、{p}が星の形を描き、あなたが切り抜いた。穴がぴったり隠れた。"
        ]
      ],
      [
        "pressure",
        [
          "明知道窗边风大，你怎么就不能看好它？",
          "You knew it was windy by the window. Why didn’t you watch it?",
          "風が強いって分かってたのに、どうしてちゃんと見てなかったの？"
        ],
        [
          "{p}低下头，独自剪了颗星星补上破洞。鱼灯修好了，可直到出门，你们也没再说话。",
          "{p} cuts out a star and patches the hole alone. The lantern is fixed, but neither of you speaks again before you leave.",
          "{p}はうつむいたまま、一人で星を切り抜いて穴に貼った。魚灯は直ったけれど、出かけるまで二人とも口をきかなかった。"
        ]
      ]
    ]
  },
  {
    "title": [
      "怕你失望",
      "Afraid I’ve let you down",
      "がっかりしたかな"
    ],
    "body": [
      "灯会前，你们把鱼灯搬到窗边检查。一阵风吹倒了灯，纸面破了个洞。{p}先看了看藏着秘密的那一面，又抬头看你。“字还在，可咱们第一天画的鱼鳞破了。你那么喜欢这盏灯，一定很失望吧？”",
      "Before the festival you take the lantern to the window to check it. A gust blows it over, tearing the paper. {p} checks the secret, then looks up at you. “The writing’s safe, but the scales we painted on our first date are torn. You love this lantern. Are you disappointed?”",
      "お祭りの前に窓辺で魚灯を確かめていたら、風で倒れて紙が破れた。{p}は秘密の文字を確かめ、あなたを見上げた。「字は無事だけど、初デートの日に描いたうろこが破れちゃった。あんなに気に入ってたのに、がっかりしたよね？」"
    ],
    "choices": [
      [
        "safe",
        [
          "我有点心疼，可我没怪你。我们一起把它补好吧。",
          "I’m sad it tore, but I don’t blame you. Let’s fix it together.",
          "破れたのは残念だけど、責めたりしないよ。一緒に直そう。"
        ],
        [
          "{p}松开攥紧的纸边。你们剪了颗纸星星贴上去，破掉的鱼鳞刚好藏在星星下面。",
          "{p} loosens their grip. Together you cut out a paper star and stick it over the torn scales.",
          "紙を握る{p}の手が緩んだ。二人で星を切り抜いて貼ると、破れたうろこがちょうど隠れた。"
        ]
      ],
      [
        "depend",
        [
          "你帮我扶住灯，我去找张纸。咱们还赶得上灯会。",
          "Hold it for me while I get some paper. We can still make the festival.",
          "押さえてて。紙を取ってくるね。まだお祭りに間に合うよ。"
        ],
        [
          "你拿来一张金色的纸，剪出一颗星。{p}扶着灯，看你把它贴好，才放下心来。",
          "You cut a star out of gold paper. {p} holds the lantern, finally relaxing when the patch stays put.",
          "あなたが金色の紙を星形に切る間、{p}は魚灯を支えていた。星がぴったり貼りつくと、ようやくほっとした顔になった。"
        ]
      ],
      [
        "esteem",
        [
          "你看，骨架还好好的。幸亏你当时扎得牢，咱们只要补这块纸。",
          "Look, the frame’s fine. You tied it so well we only need to patch the paper.",
          "ほら、骨組みはしっかりしてる。丈夫に結んでくれたから、紙だけ直せばいいね。"
        ],
        [
          "{p}沿着竹条摸了一圈。“真的，一点儿都没歪。”你们给破洞贴了颗星，提起来试了试。",
          "{p} runs a finger along the bamboo. “You’re right. It’s still straight.” You patch the hole with a star and lift the lantern to check.",
          "{p}が竹ひごを指でなぞった。「ほんとだ。少しも曲がってないね」二人で穴に星を貼り、魚灯を持ち上げて確かめた。"
        ]
      ]
    ]
  },
  {
    "title": [
      "我想自己试试",
      "Let me try first",
      "まずは自分で"
    ],
    "body": [
      "灯会前，一阵风把窗边的鱼灯吹倒了。纸面划开一道口子，好在那行秘密还在。你刚伸手，{p}就把灯挪到了自己跟前。“我想先自己试着补。你能给我几分钟吗？”",
      "Before the festival, a gust knocks the lantern over by the window. The paper splits, missing the hidden words. As you reach for it, {p} draws it closer. “I’d like to try fixing it myself. Can you give me a few minutes?”",
      "お祭りの前に、窓辺の魚灯が風で倒れた。紙は裂けたけれど、秘密の文字は無事だ。あなたが手を伸ばすと、{p}は魚灯を引き寄せた。「まず自分で直してみたいんだ。少し待ってくれる？」"
    ],
    "choices": [
      [
        "soft",
        [
          "好，我去旁边看看。需要帮忙就叫我。",
          "Sure. I’ll be nearby if you need anything.",
          "うん、すぐそこにいるね。手が必要なら呼んで。"
        ],
        [
          "过了一会儿，{p}提着灯走过来。裂口上多了一颗纸星星。“看，补好了。”",
          "A few minutes later, {p} walks over with the lantern. A paper star covers the tear. “Look, I did it.”",
          "しばらくすると、{p}が魚灯を手にやってきた。裂け目には紙の星が一つ。「見て、直ったよ」"
        ]
      ],
      [
        "little",
        [
          "我只帮你找材料，怎么补你来定，好吗？",
          "Could I just fetch the supplies? You decide how to fix it.",
          "材料だけ探してこようか？ 直し方は任せるね。"
        ],
        [
          "{p}请你找一张薄薄的彩纸。等你拿回来，星星的轮廓已经画好了。照着剪好一贴，大小正合适。",
          "{p} asks you to fetch some thin colored paper. By the time you return, the star template is ready. {p} cuts out the star and sticks it on. A perfect fit.",
          "{p}に頼まれ、薄い色紙を探して戻ると、星の型紙ができていた。型どおりに切って貼ると、大きさはぴったりだった。"
        ]
      ],
      [
        "depend",
        [
          "我也想出份力。你想好怎么补了，我再搭把手，行吗？",
          "I’d like to help too. Can I lend a hand once you’ve decided what to do?",
          "私も手伝いたいな。直し方が決まったら、一緒にやってもいい？"
        ],
        [
          "{p}试了两次，朝你挪了挪凳子。“能帮我按着这个角吗？”你按住纸星星，两人合力把它贴平。",
          "After two tries, {p} nudges a stool toward you. “Could you hold down this point?” Together you smooth the paper star into place.",
          "二度試してから、{p}があなたに椅子を寄せた。「この角を押さえてくれる？」二人で紙の星をぴんと貼った。"
        ]
      ]
    ]
  },
  {
    "title": [
      "多出来的一颗星",
      "An extra star",
      "星がひとつ増えた"
    ],
    "body": [
      "灯会前，一阵风把窗边的鱼灯吹倒了。纸面破了个洞，那行秘密倒是安然无恙。{p}捡起一张金色的纸，隔着破洞比了比。“咱们给它补颗星星，怎么样？”",
      "Before the festival, a gust knocks the lantern over by the window. The paper tears, but the secret is safe. {p} holds a piece of gold paper behind the hole. “How about patching it with a star?”",
      "お祭りの前に、窓辺の魚灯が風で倒れ、紙に穴が開いた。秘密の文字は無事だ。{p}が金色の紙を穴に当ててみる。「ここに星を貼るのはどう？」"
    ],
    "choices": [
      [
        "date",
        [
          "好啊，那它就是条在夜空里游的鱼了。",
          "Yes! Then it’ll be a fish swimming across the night sky.",
          "いいね。夜空を泳ぐ魚になるね。"
        ],
        [
          "星星贴好，你提起鱼灯，让它在空中游了一圈。{p}笑着追上来帮你扶稳鱼尾。",
          "Once the star is on, you make the fish swim through the air. Laughing, {p} follows to steady its tail.",
          "星を貼って魚灯を空中で泳がせると、{p}は笑いながら追いかけて尾を支えてくれた。"
        ]
      ],
      [
        "growth",
        [
          "试试金色和鱼鳞放在一起好不好看？",
          "Let’s see how the gold looks next to the scales.",
          "うろこの色と金色が合うか見てみようか。"
        ],
        [
          "{p}把金纸衬在鱼鳞旁边，迎着光转了转。“就这个颜色！”你们剪好星星，把破洞补上了。",
          "{p} holds the gold paper against the scales and turns it toward the light. “This is it!” You cut out a star together and cover the hole.",
          "{p}が金色の紙をうろこに重ね、光にかざした。「この色にしよう！」二人で星を切り抜き、穴をふさいだ。"
        ]
      ],
      [
        "soft",
        [
          "好呀。剪歪一点也没关系，贴牢就行。",
          "Sure. A little crooked is fine as long as it sticks.",
          "うん。少し曲がっても、しっかり貼れればいいよ。"
        ],
        [
          "你们把纸星星的五个角一一按牢。最长的那个角微微偏向鱼尾，像一颗拖着尾巴的流星。",
          "You press down all five points. The longest one curves toward the tail, like a shooting star.",
          "星の五つの角を一つずつ押さえた。一番長い角が少し尾の方へ伸びて、まるで流れ星だ。"
        ]
      ]
    ]
  },
  {
    "title": [
      "周末留给谁？",
      "Plans for the weekend",
      "週末はどうする？"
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
      "想去，又怕你失望",
      "What if you’re disappointed?",
      "がっかりさせたくない"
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
      "先别把周末排满",
      "Room to decide",
      "予定はまだ決めずに"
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
      "周末的两份计划",
      "Two plans for the weekend",
      "二人それぞれの週末"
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
      "还没说完的话",
      "What we didn’t finish saying",
      "言いかけたことの続き"
    ],
    "body": [
      "你们又坐到河边那张长椅上。这回，{p}先开了口。“我有时候说‘算了’，其实是怕一开口就吵起来。可回去以后，心里还是惦记着。今天能不能试着把话说完？”",
      "You’re back on the riverside bench. This time {p} speaks first. “Sometimes I say ‘never mind’ because I’m afraid we’ll argue. But it still bothers me when I get home. Could we try talking it through today?”",
      "川辺のベンチにまた二人で座った。今日は{p}から口を開いた。「けんかになりそうで、つい『もういい』って言っちゃうんだ。でも家に帰っても気になる。今日は最後まで話してみない？」"
    ],
    "choices": [
      [
        "repair",
        [
          "好。你先说，我听完再说我的。",
          "Sure. You go first. I’ll listen, then it’s my turn.",
          "うん。先に聞かせて。最後まで聞いてから私も話すね。"
        ],
        [
          "{p}说，最怕话说到一半就被打断。你这才知道，有时你急着解释，反倒让对方觉得你不愿意听。轮到你时，{p}也安静地听到了最后。",
          "{p} dreads being interrupted. You hadn’t realized how often your eagerness to explain came across as an unwillingness to listen. When your turn comes, {p} lets you finish too.",
          "{p}は途中で話を遮られるのがつらいと話した。急いで説明しようとすると、聞きたくないように見えることに初めて気づいた。あなたの番になると、{p}も最後まで耳を傾けた。"
        ]
      ],
      [
        "soft",
        [
          "我怕现在一着急又说不清。今晚吃过饭再聊，好吗？",
          "I’m worried I’ll rush and get my words tangled. Can we talk after dinner?",
          "今だと焦ってうまく言えないかも。夕飯のあとで話さない？"
        ],
        [
          "“好，那就晚饭后。”{p}拿出手机记了下来。你们把没说完的话留到了晚上。",
          "“After dinner, then.” {p} makes a note. You leave the rest of the conversation for tonight.",
          "「じゃあ、夕飯のあとね」{p}はスマホにメモした。話の続きは今夜に持ち越すことにした。"
        ]
      ],
      [
        "withdraw",
        [
          "都过去了，为什么还要翻来覆去地讲？",
          "It’s over. Why do you keep bringing it up?",
          "もう済んだことでしょ。何度も話さなきゃだめなの？"
        ],
        [
          "{p}低头拨了拨袖口。“嗯，那就算了。”这回，你听出来了，{p}其实还有话想说。",
          "{p} looks down and fiddles with a cuff. “Okay. Never mind.” This time you can hear all the things still unsaid.",
          "{p}がうつむいて袖口をいじった。「うん。じゃあ、もういいよ」今度はその一言の奥に、まだ言いたいことがあると分かった。"
        ]
      ]
    ]
  },
  {
    "title": [
      "不用再猜了",
      "No more guessing",
      "もう一人で悩まない"
    ],
    "body": [
      "河边的长椅上，你们安静地坐了一会儿。{p}侧过头看你。“像刚才那样，你突然不说话了，我就会想，是不是哪里惹你不高兴了。遇到这种时候，我能直接问你吗？”",
      "After a few quiet minutes on the riverside bench, {p} turns to you. “When you go quiet like that, I wonder if I’ve upset you. Is it okay to ask?”",
      "川辺のベンチに座って、しばらく二人とも黙っていた。{p}があなたの方を向いた。「今みたいに急に静かになると、何か気に障ることをしたかなって考えるんだ。そんなとき、直接聞いてもいい？」"
    ],
    "choices": [
      [
        "safe",
        [
          "当然。比如刚才，我就是有点累，想坐一会儿。",
          "Of course. Just now I was tired and wanted to sit for a bit.",
          "もちろん。今はちょっと疲れて、座っていたかっただけだよ。"
        ],
        [
          "{p}往椅背上一靠。“原来是这样。那下次我就先问问你，不自己瞎猜了。”",
          "{p} leans back against the bench. “Oh, I see. Next time I’ll ask instead of guessing.”",
          "{p}が背もたれに身を預けた。「そっか。今度から一人であれこれ考えずに聞くね」"
        ]
      ],
      [
        "repair",
        [
          "好啊。咱们各说一件最容易让自己多想的事吧。",
          "Sure. Let’s each name something we tend to overthink.",
          "うん。お互い、つい考えすぎてしまうことを一つずつ話してみようか。"
        ],
        [
          "{p}最怕你突然沉默，你最怕等不到消息。你们这才发现，原来自己也有让对方拿不准的时候。",
          "Your silences worry {p}. Long waits for replies worry you. Neither of you had realized how hard you could be to read.",
          "{p}はあなたが黙ると不安になり、あなたは返事が来ないと心配になる。自分も相手を迷わせることがあると、お互い初めて気づいた。"
        ]
      ],
      [
        "soft",
        [
          "可以。你先问一句我想不想聊，我也会告诉你。",
          "You can ask if I feel like talking. I’ll tell you.",
          "今話したいかどうか聞いてくれる？ 私もちゃんと答えるね。"
        ],
        [
          "“那你现在想聊聊，还是想让我陪你坐一会儿？”这次，{p}问完就安静地等你回答。",
          "“Would you like to talk now, or shall we just sit here together?” This time {p} waits quietly for your answer.",
          "「じゃあ今は話したい？ それとも一緒にここに座っていようか？」今度は{p}が静かに答えを待った。"
        ]
      ]
    ]
  },
  {
    "title": [
      "回消息之前",
      "Before I hit send",
      "返事をする前に"
    ],
    "body": [
      "沿河散步时，{p}说起了那些迟迟没回的消息。“有时我打了一大段，又觉得没说明白，就全删了。等我想好怎么说，你可能已经等了好久。下次我怎么做，你会比较放心？”",
      "Walking along the river, {p} brings up the long gaps between replies. “Sometimes I type out a whole paragraph, then delete it because it doesn’t sound right. By the time I find the words, you’ve been waiting for ages. What would help next time?”",
      "川沿いを歩きながら、{p}は返事が遅くなるときのことを話した。「長い文を打っても、うまく伝わらない気がして全部消しちゃうんだ。書き直すうちに、ずいぶん待たせてるよね。次はどうしたら安心できる？」"
    ],
    "choices": [
      [
        "soft",
        [
          "你可以先想清楚，我不急着要答案。想好了再找我就行。",
          "Take your time. I can wait until you know what you want to say.",
          "ゆっくり考えていいよ。言いたいことがまとまったら聞かせて。"
        ],
        [
          "{p}长长地呼了口气。“那下次就不用一边打字一边看时间了。”",
          "{p} lets out a long breath. “Then I can stop watching the clock while I type.”",
          "{p}が長く息を吐いた。「それなら時計を気にしながら打たなくて済むね」"
        ]
      ],
      [
        "repair",
        [
          "能先回句“我看到了，晚点聊”吗？这样我就知道你收到了。",
          "Could you send a quick ‘Got it, let’s talk later’? Then I’ll know you saw it.",
          "先に『読んだよ、またあとで』って送ってくれる？ 届いたって分かると安心するんだ。"
        ],
        [
          "“好，要是还得想一会儿，我就先给你回个信。”{p}把这句话在手机上打了一遍，发给了你。",
          "“Okay. If I need a little time, I’ll let you know.” {p} tries typing the phrase and sends it to you.",
          "「うん。時間がかかりそうなら、まず一言送るね」{p}は試しにその言葉を打ち、あなたに送った。"
        ]
      ],
      [
        "growth",
        [
          "其实我也常常写了又删。咱们试试先把最想说的一句写下来？",
          "I rewrite my messages too. Want to try writing just the one thing we most want to say?",
          "私も書いては消しちゃうんだ。一番言いたいことを一言だけ書いてみない？"
        ],
        [
          "你们背过身去各写了一句。交换手机一看，两个人居然都写了自己怕说错话。",
          "You turn away from each other to write, then swap phones. Both screens say ‘I’m afraid I’ll say the wrong thing.’",
          "お互いに背を向けて一言ずつ書き、スマホを交換した。二つの画面に、同じ言葉が並ぶ。『変なことを言いそうで怖い』"
        ]
      ]
    ]
  },
  {
    "title": [
      "从同学到恋人",
      "From classmates to a couple",
      "同級生から恋人へ"
    ],
    "body": [
      "走到当初告白的河边，{p}在长椅旁停下脚步。“以前一起从图书馆出来，咱们也常走这条路。交往以后，你有没有发现什么以前没注意过的事？”",
      "By the bench where you first spoke up, {p} stops. “We used to walk this way after the library, remember? Have you noticed anything about me since we started dating that you never noticed before?”",
      "告白した日のベンチの前で、{p}が足を止めた。「昔も図書館の帰りによくここを通ったよね。付き合い始めてから、初めて気づいたことってある？」"
    ],
    "choices": [
      [
        "growth",
        [
          "有啊。要不咱们一人说一件？",
          "Yes! Let’s each share one.",
          "あるよ！ 一つずつ言ってみようか。"
        ],
        [
          "你说，{p}每次想笑又忍着，都会先抿一下嘴。话还没说完，眼前的人就抿起了嘴。",
          "You tell {p} how their lips press together when they try not to laugh. Before you finish, they’re doing it again.",
          "笑いをこらえるとき、いつも唇をきゅっと結ぶよね、と伝えた。言い終わらないうちに、目の前の{p}が唇を結んだ。"
        ]
      ],
      [
        "date",
        [
          "以前走到这儿就该各自回家了。今天，一起拍张照再走吧。",
          "We used to say goodbye here. Let’s take a photo together before we go today.",
          "昔はここで別れてたよね。今日は帰る前に二人で写真を撮ろうよ。"
        ],
        [
          "{p}把手机架好，设了十秒倒计时。快门响起时，你们刚好都转过头去看对方。",
          "{p} props up the phone and sets a ten-second timer. The shutter clicks just as you both turn to look at each other.",
          "{p}がスマホを立て、タイマーを十秒にセットした。シャッターが切れた瞬間、二人はちょうどお互いの方を向いていた。"
        ]
      ],
      [
        "repair",
        [
          "我更敢问你心里话了。你还有什么一直想告诉我的吗？",
          "I’m less afraid to ask what’s on your mind. Anything you’ve always wanted to tell me?",
          "前より気持ちを聞けるようになったかな。ずっと言いたかったこと、何かある？"
        ],
        [
          "“有啊。以前每次走到这里，我都想再绕一圈。又怕你嫌远，一直没敢说。”你们相视一笑，沿着河继续往前走。",
          "“Every time we got here, I wanted to walk around the block again. I never asked in case it was too far.” You smile at each other and keep walking along the river.",
          "「ここに来るたび、もう一周したかったんだ。遠回りは嫌かなと思って、言えなかったけど」目を合わせて笑い、二人はまた川沿いを歩き出した。"
        ]
      ]
    ]
  }
];
