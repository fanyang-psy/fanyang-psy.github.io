// V25 episode-specific choices and reactions (indices 0–2, 3–5).
const V25_EPISODES={
  "cold": [
    [
      "那我们改天。我把粥放你门口，放好了给你发消息。",
      "Let’s reschedule. I’ll leave some porridge at your door and text when it’s there.",
      "別の日にしよう。玄関にお粥を置いて、置いたら連絡するね。"
    ],
    [
      "好，今天先休息，等你舒服点我们再约。",
      "Get some sleep. We’ll meet another day.",
      "ゆっくり寝て。また今度会おう。"
    ],
    [
      "可是我好不容易才空出今天，你不能坚持一下吗？",
      "We had plans. Can’t you push through?",
      "約束したんだから、少し我慢できない？"
    ],
    [
      "“谢谢，我正愁没力气做饭。要是睡着了没回消息，你别担心。”",
      "“Thanks. I was wondering how to manage lunch. If I fall asleep and don’t reply, don’t worry.”",
      "「ありがとう。ごはんを作る元気もなくて困ってたんだ。寝ちゃって返事がなくても心配しないでね」"
    ],
    [
      "“好。刚才还怕你白等，听你这么说我就放心了。”",
      "“Okay. I was worried about letting you down. That’s a relief.”",
      "「うん。待たせちゃったらどうしようって思ってた。そう言ってくれてほっとしたよ」"
    ],
    [
      "过了一会儿，{p}才回了消息。“我知道你很期待。可我连起床都费劲，今天真的去不了。”",
      "A reply comes a little later. “I know you were looking forward to it, but I can barely get out of bed. I really can’t make it.”",
      "しばらくして返事が届く。「楽しみにしてくれてたのは分かるよ。でも起き上がるのもつらいんだ。今日は行けそうにない」"
    ]
  ],
  "boss": [
    [
      "那几天你一直在改图，我记得。组会上发生了什么？我想听听。",
      "I remember how hard you worked on that chart. Do you want to tell me what happened?",
      "あの図、何日も直してたよね。ゼミでどんなことがあったか、よかったら聞かせて。"
    ],
    [
      "先歇会儿吧。要不要去吃点东西，换换心情？",
      "Want to get a bite and take your mind off it for a bit?",
      "少し休もう。何か食べに行って、気分転換しない？"
    ],
    [
      "是不是你准备得还不够充分？",
      "Maybe you weren’t prepared?",
      "準備が足りなかったんじゃない？"
    ],
    [
      "“大家都转过来看我的时候，我脑子一下就空了。其实我知道那张图该怎么讲的。”",
      "“When everyone turned to look at me, my mind went blank. I knew exactly how to explain that chart.”",
      "「みんなが一斉にこっちを見たら、頭が真っ白になって。図の説明はちゃんと考えてあったのに」"
    ],
    [
      "“好。早上光顾着练汇报，连早饭都忘了吃。”",
      "“Yeah. I was so busy rehearsing I forgot breakfast.”",
      "「うん。朝から発表の練習ばかりで、朝ごはんも忘れてたよ」"
    ],
    [
      "聊天框里的输入提示亮了几次，最后只等来一句回复。“可能吧。”",
      "The typing dots appear and disappear a few times. “Maybe.”",
      "入力中の表示が何度か点いたり消えたりした後、ひと言だけ届いた。「そうかもね」"
    ]
  ],
  "parents": [
    [
      "我陪你坐一会儿吧。想说什么，我都听着。",
      "I’ll sit beside you. Talk whenever you want.",
      "隣にいるね。話したくなったら話して。"
    ],
    [
      "那我先走一圈，给你留点时间。晚点给你发消息，好吗？",
      "I’ll go for a walk and give you some time. Can I text you in a bit?",
      "少し散歩してくるね。あとでメッセージを送ってもいい？"
    ],
    [
      "又不是你在吵架，有什么好烦的？",
      "Why worry about family stuff?",
      "家のことで何をそんなに悩むの？"
    ],
    [
      "{p}往旁边挪了挪，给你让出半级台阶。坐了一会儿，紧绷的肩膀慢慢松了下来。",
      "{p} slides over to make room. You sit quietly together. After a while, their shoulders begin to relax.",
      "{p}が隣を空けてくれた。しばらく黙って座っていると、こわばっていた肩の力が少しずつ抜けていった。"
    ],
    [
      "“好，我想自己静一静。等会儿我去找你。”",
      "“Okay. I could use a little quiet. I’ll come find you in a while.”",
      "「うん。少しひとりで落ち着きたい。あとでそっちに行くね」"
    ],
    [
      "“嗯，你不用管了。”{p}低头盯着脚下的台阶，没再往下说。",
      "“Right. Don’t worry about it.” {p} looks down at the steps and says nothing more.",
      "「うん、もういいよ」{p}は足元の階段を見つめたまま、話をやめた。"
    ]
  ],
  "worktrip": [
    [
      "路上注意安全，到家说一声就好。",
      "Travel safely. Just text when home.",
      "気をつけて。帰ったら一言連絡してね。"
    ],
    [
      "那我今晚自己安排，明天见。",
      "I’ll make my own plans tonight. See you tomorrow.",
      "今夜は自分で予定を立てるね。また明日。"
    ],
    [
      "为什么总是临时变动？",
      "Why do plans always change at the last minute?",
      "どうしていつも急に予定が変わるの？"
    ],
    [
      "“收到！我上车了。”",
      "“Got it! I’m on the train.”",
      "「了解！電車に乗ったよ」"
    ],
    [
      "“好啊，给你拍点车窗外的风景。”",
      "“Okay, I’ll send a view from the train.”",
      "「うん、車窓の写真を送るね」"
    ],
    [
      "{p}发来一句很短的道歉。",
      "{p} sends a short apology.",
      "短い謝罪のメッセージが来る。"
    ]
  ],
  "exam": [
    [
      "我去给你换杯热的。你想让我帮你抽背，还是先歇会儿？",
      "I’ll get you something warm. Want me to quiz you, or would you rather take a break?",
      "温かいのを買ってくるよ。問題を出そうか？ それとも、まずひと休みする？"
    ],
    [
      "咱们就按说好的，出去透十分钟气，我再陪你走回来。",
      "Let’s take those ten minutes outside. I’ll walk back with you.",
      "予定どおり10分だけ外の空気を吸おう。帰りもここまで一緒に戻ろうよ。"
    ],
    [
      "怎么才到这儿？你复习得也太慢了。",
      "You’re studying far too slowly.",
      "勉強の進みが遅すぎるよ。"
    ],
    [
      "“那就帮我抽背这一页吧。你把答案遮住，我试着说一遍。”{p}把笔记推了过来。",
      "“Could you quiz me on this page? Cover the answers and I’ll give it a go.” {p} slides the notes over.",
      "「このページから問題を出してくれる？ 答えを隠して、言えるか試してみたい」{p}がノートを差し出した。"
    ],
    [
      "“行。我盯着这页看了半天，也没看进去。”{p}合上笔记，跟你走出了自习室。",
      "“Okay. I’ve been staring at this page forever and nothing’s going in.” {p} closes the notebook and heads outside with you.",
      "「うん。ずっと同じページを見てても頭に入らないしね」{p}はノートを閉じ、一緒に自習室を出た。"
    ],
    [
      "{p}把笔记拉回自己面前。“那我还是接着看吧。”",
      "{p} pulls the notes back. “I’d better keep studying, then.”",
      "{p}がノートを引き寄せる。「じゃあ、もう少し勉強しようかな」"
    ]
  ],
  "achievement": [
    [
      "太好了！海报最后改成什么样了？给我讲讲你最喜欢的地方吧。",
      "That’s fantastic! Can I see the final poster? Tell me about your favorite part.",
      "やったね！ 完成したポスター、見せて。いちばん気に入ってるのはどこ？"
    ],
    [
      "这可得庆祝一下！想吃什么，我请客。",
      "We have to celebrate! What do you fancy? My treat.",
      "お祝いしよう！ 何が食べたい？ ごちそうするよ。"
    ],
    [
      "哦，这个展不是挺容易入选的吗？",
      "Oh. Isn’t that exhibition pretty easy to get into?",
      "ああ、あの展示って割と簡単に入選できるんじゃない？"
    ],
    [
      "{p}发来海报的原图。“看右下角！我把咱们常走的那座桥也画进去了。”",
      "{p} sends the full poster. “Look in the bottom right! I drew the bridge we always walk across.”",
      "{p}からポスターの画像が届いた。「右下、見て！ いつもふたりで渡る橋も描いたんだ」"
    ],
    [
      "“那就去桥头那家面馆吧。等开展了，我再请你去看！”",
      "“Let’s try the noodle shop by the bridge. And when the exhibition opens, I’m taking you!”",
      "「じゃあ、橋のそばの麺屋さん！ 展示が始まったら、今度は私が案内するね」"
    ],
    [
      "“是吗？我还挺紧张的。”你问起海报时，{p}只又发来那张名单的截图。",
      "“Really? I was pretty nervous.” When you ask about the poster, {p} just sends the same screenshot again.",
      "「そう？ けっこう緊張してたんだけどな」ポスターのことを聞くと、同じスクリーンショットがもう一度送られてきた。"
    ]
  ],
  "lost": [
    [
      "咱们倒着想。昨天开完门，外套放哪儿了？我也帮你找找。",
      "Let’s work backward. Where did you put your jacket when you got in? I’ll help look.",
      "昨日、鍵を開けたあと上着をどこに置いたっけ？ 一緒に探すよ。"
    ],
    [
      "你慢慢找，别着急。我在楼下等你。",
      "Take your time. I’ll wait downstairs.",
      "ゆっくり探して。下で待ってるね。"
    ],
    [
      "你怎么连钥匙都能弄丢？",
      "How can you even lose your keys?",
      "どうして鍵までなくすの？"
    ],
    [
      "“对了，昨天穿的是另一件！”屋里响起一阵翻找声。没多久，{p}就举着钥匙跑了下来。",
      "“Wait, I wore a different jacket yesterday!” You hear rummaging, then {p} comes running down, keys in hand.",
      "「そうだ、昨日は違う上着だった！」中でごそごそ音がして、すぐに{p}が鍵を手に駆け下りてきた。"
    ],
    [
      "“好。楼下有张长椅，你先坐会儿。我再看看昨天穿的衣服。”",
      "“Thanks. There’s a bench downstairs. Have a seat while I check yesterday’s clothes.”",
      "「うん。下のベンチに座っててね。昨日着てた服を探してみる」"
    ],
    [
      "{p}没接话，转身又把刚刚翻空的包检查了一遍。",
      "Without a word, {p} turns back to check the empty bag again.",
      "{p}は何も答えず、空にしたばかりの鞄の中をもう一度確かめた。"
    ]
  ],
  "friend": [
    [
      "去吧，难得碰上。夜市又不会跑，咱们改天再逛。",
      "Go catch up! The market isn’t going anywhere. We can go another night.",
      "せっかくだから会ってきて。夜市は逃げないし、また今度行こうよ。"
    ],
    [
      "白天照常见，晚上咱们各自安排吧。我也正好想去趟书店。",
      "Let’s keep our daytime plans and do our own thing tonight. I’ve been meaning to visit the bookshop.",
      "昼は予定どおり会って、夜はそれぞれ好きなことをしよう。ちょうど本屋にも行きたかったんだ。"
    ],
    [
      "你更想见老同学，还是更想跟我去夜市？",
      "Who would you rather spend tonight with, your friend or me?",
      "今夜、会いたいのは友達？ それとも私と夜市に行きたい？"
    ],
    [
      "“谢谢！我一直想知道我们那支毕业短片后来剪完没有。今晚终于能问了。”",
      "“Thanks! I’ve always wondered if they finished editing our graduation film. Now I can ask.”",
      "「ありがとう！ 卒業のときに撮った短編、編集が終わったかずっと気になってたんだ。今夜やっと聞けるよ」"
    ],
    [
      "“好。你上次想看的书要是到了，记得拍给我看看。”",
      "“Okay. If that book you wanted is in, send me a photo.”",
      "「うん。こないだ言ってた本が入ってたら、写真見せてね」"
    ],
    [
      "“我两个都想去啊。夜市能换一天，可老同学明早就走了。”",
      "“I’d love to do both. We could go to the market another night, but my friend leaves tomorrow morning.”",
      "「どっちも行きたいよ。夜市は別の日にも行けるけど、友達は明日の朝には帰っちゃうんだ」"
    ]
  ],
  "sleep": [
    [
      "肯定很难受吧。中午有空就眯一会儿，我醒着，帮你看时间。",
      "That sounds rough. If you nap at lunch, I can wake you up on time.",
      "それはつらいね。お昼に少し寝るなら、時間になったら起こすよ。"
    ],
    [
      "那今天咱们别把时间排太满，晚上都早点休息吧。",
      "Let’s take it easy today and both get an early night.",
      "今日は無理せず、夜はお互い早めに休もう。"
    ],
    [
      "昨晚怎么又没好好睡觉？",
      "Why didn’t you sleep properly last night?",
      "どうして昨日ちゃんと寝なかったの？"
    ],
    [
      "“那午休时能给我打个电话吗？刚才还怕一睡就错过下午的课。”",
      "“Could you call me at the end of lunch? I was worried I’d sleep through my afternoon class.”",
      "「じゃあ、お昼休みが終わる頃に電話してくれる？ 寝過ごして午後の授業に遅れそうで心配だったんだ」"
    ],
    [
      "“好。今晚我就不熬夜了，咱们也早点说晚安。”",
      "“Sounds good. I’ll take it slow today and get to bed early.”",
      "「うん、今日はゆっくり過ごして早めに寝るね」"
    ],
    [
      "“我也想睡啊。”过了好一会儿，{p}才又发来一句。“就是睡不着。”",
      "“I wanted to sleep.” A long pause. “I just couldn’t.”",
      "「寝たかったよ」しばらくして、もう一通届く。「でも眠れなかったんだ」"
    ]
  ],
  "family": [
    [
      "好，先回去帮忙。晚饭不急，要我顺路带点吃的吗？",
      "Go help out. Dinner can wait. Want me to drop off something to eat?",
      "手伝ってきて。夕食は急がなくていいし、何か買って届けようか？"
    ],
    [
      "那我今晚先吃，等你忙完再聊。",
      "I’ll eat first. We can talk when you’re free.",
      "先にご飯を食べるね。空いたら話そう。"
    ],
    [
      "怎么家里一有事，我们的计划就得改？",
      "Why does every family issue change our plans?",
      "家の用事があるたびに予定を変えるの？"
    ],
    [
      "“那就麻烦你帮我带两个饭团吧。还好你问了，我都忘了晚上得吃饭。”",
      "“Could you bring me a couple of rice balls? Good thing you asked. I’d forgotten about dinner.”",
      "「じゃあ、おにぎりを二つお願いしてもいい？ 聞いてくれて助かった。夕食のこと、頭から抜けてたよ」"
    ],
    [
      "“好，你别饿着。等家里收拾好了，我给你发消息。”",
      "“Eat first. Don’t get hungry waiting.”",
      "「先に食べて。お腹を空かせて待たないで」"
    ],
    [
      "{p}把菜单翻回了第一页。“我也想和你吃饭。可家里还在漏水，我实在放心不下。”",
      "{p} turns back to the first page of the menu. “I want to have dinner with you, too. But the water’s still leaking at home.”",
      "{p}がメニューの最初のページに戻った。「一緒に食べたいよ。でもまだ水が漏れてると思うと、心配で」"
    ]
  ],
  "wallpaper": [
    [
      "前几天换的。每次看见你笑，就想起咱俩在河边吹风的那天。你要是介意，我就换掉。",
      "A few days ago. That smile takes me back to our windy walk by the river. If you’d rather I didn’t use it, I’ll change it.",
      "何日か前だよ。その笑顔を見ると、風の強い日に川辺を歩いたことを思い出すんだ。気になるなら替えるよ。"
    ],
    [
      "前几天。被你发现啦！你笑起来这么好看，我就选了这张。",
      "A few days ago. You caught me! I love your smile in this one.",
      "何日か前だよ。見つかっちゃった！ この笑顔が好きで選んだんだ。"
    ],
    [
      "你也得换成我的照片吧？不然显得只有我这么喜欢你。",
      "You have to use my photo too, or you don’t like me as much.",
      "そっちも私の写真にしてよ。じゃないと同じくらい好きじゃないってことだよ。"
    ],
    [
      "{p}又凑近看了一眼。“我那天连眼睛都睁不开了。你喜欢就留着吧，下次也给我选张你的。”",
      "{p} leans closer. “I could barely open my eyes that day. Keep it if you like it. Help me pick one of you sometime.”",
      "{p}がもう一度のぞき込んだ。「あの日、目も開けられなかったね。気に入ってるならそのままでいいよ。今度はそっちの写真も一緒に選んで」"
    ],
    [
      "“你还真会挑，偏偏选了风最大的那一张！”{p}笑着伸手把照片放大了。",
      "“Of course you picked the windiest moment!” {p} laughs and zooms in.",
      "「よりによっていちばん風が強かったときの写真！」{p}は笑って写真を拡大した。"
    ],
    [
      "“你喜欢这张，我挺开心的。”{p}把手机递还给你。“但我想自己选锁屏。没换就代表我不喜欢你吗？”",
      "“I’m glad you like the picture.” {p} hands the phone back. “But I’d like to choose my own lock screen. Why does that have to say how I feel about you?”",
      "「この写真を気に入ってくれたのはうれしいよ」{p}がスマホを返す。「でも自分の画面は自分で決めたいな。替えなきゃ、好きって伝わらないの？」"
    ]
  ],
  "daycare": [
    [
      "早呀，正准备出门呢。昨晚没顾上问你，昨天过得怎么样？",
      "Morning! Just heading out. I didn’t get to ask last night. How was your day?",
      "おはよう、今から出るよ。夕べ聞けなかったけど、昨日はどんな一日だった？"
    ],
    [
      "早！对了，昨天回去的路上我发现一家新面包店，下次一起去吧。",
      "Morning! I found a new bakery on my way home yesterday. Let’s go sometime.",
      "おはよう！ 昨日帰り道で新しいパン屋を見つけたよ。今度一緒に行こう。"
    ],
    [
      "昨晚在忙什么，怎么也没说一声？下次记得告诉我。",
      "Why didn’t you tell me what you were doing last night? Make sure you tell me next time.",
      "昨日の夜、何をしてたか全然教えてくれなかったね。次からちゃんと教えてよ。"
    ],
    [
      "“忙了一天，回家路上倒是碰见个小家伙。”{p}发来一张照片，橘猫趴在窗边，脑袋枕在自己的爪子上。",
      "“Busy, but look who I met on the way home.” A photo arrives. A ginger cat is asleep in a window, head on its paws.",
      "「忙しかったけど、帰り道にこんな子に会ったよ」届いた写真には、窓辺で前足を枕に眠る茶トラが写っていた。"
    ],
    [
      "“好呀！是不是窗边有只橘猫的那家？我昨天回去也路过了。”",
      "“Yes! Is it the one with a ginger cat in the window? I walked past it yesterday, too.”",
      "「いいね！ 窓辺に茶トラがいるお店？ 昨日、帰りにそこを通ったよ」"
    ],
    [
      "“昨天赶进度，一抬头就很晚了。我愿意跟你说说白天的事，可不想每天都得交代。”",
      "“I looked up from my work and it was already late. I like telling you about my day, but I don’t want to have to report in.”",
      "「作業が終わらなくて、気づいたら夜遅くて。一日のことを話すのは好きだけど、毎日報告する決まりにはしたくないな」"
    ]
  ],
  "jealousy": [
    [
      "我刚好看见那条消息了，心里有点不安。是谁发来的？你们昨天一起做什么了？",
      "I saw the message pop up and it made me a little uneasy. Who was it? What did you do together yesterday?",
      "通知が目に入って、少し不安になったんだ。誰から？ 昨日は一緒に何をしてたの？"
    ],
    [
      "刚才那条消息让我有点乱。我想先缓一缓，等会儿再聊，可以吗？",
      "I’m a bit unsettled. I’d like a moment to calm down. Could we talk about the message later?",
      "今ちょっと気持ちが乱れてる。少し落ち着いてから、あの通知について話してもいい？"
    ],
    [
      "你是不是有别人了？把手机给我看，不然我怎么相信你？",
      "Are you seeing someone else? Show me your phone, or how can I trust you?",
      "ほかに好きな人がいるの？ スマホを見せてよ。じゃないと信じられない。"
    ],
    [
      "“是一起筹备活动的同学。昨天大家走了，我们俩留下来对流程。那颗心我也没想到。”{p}把饮料往你这边推了推。“你最在意的是哪一句？”",
      "“A classmate from the event team. We stayed behind to go over the schedule. The heart surprised me, too.” {p} slides your drink over. “Which part worried you most?”",
      "「一緒にイベントを準備してる人だよ。昨日はふたりで残って進行を確認してたんだ。ハートには私も驚いたよ」{p}が飲み物を差し出す。「どの言葉がいちばん気になった？」"
    ],
    [
      "“好，先喝点东西，我等你。”喝了几口，你主动问起昨天的事。原来{p}和同学留下来核对活动流程。你们又聊了一会儿，各自说了和朋友单独见面时会在意什么。",
      "“Of course. Take your time.” A few sips later, you ask about yesterday. {p} stayed late with a classmate to check an event schedule. You talk about what matters to each of you when meeting friends one-on-one.",
      "「うん。まず飲もう。待ってるね」少し飲んで、あなたから昨日のことを聞いた。{p}は同級生と残ってイベントの進行を確認していたそうだ。友達とふたりで会うとき、何が気になるかも話し合った。"
    ],
    [
      "“昨天的事我愿意说。可手机里还有朋友私下跟我说的话，我不能都给你看。”{p}收起手机。饮料端上来了，你们还没把误会说开。",
      "“I’ll tell you about yesterday. But friends share things with me in confidence. I can’t show you everything.” {p} puts the phone away. The drinks arrive, and the misunderstanding hangs between you.",
      "「昨日のことなら話すよ。でも友達から内緒で聞いた話もあるから、全部は見せられない」{p}はスマホをしまった。飲み物が届いても、誤解は解けないままだった。"
    ]
  ]
};
const V28_CARE_LOW=[
  [
    "隔了片刻，{p}才回复。“我还以为这种小事你不会想听呢。昨天路过一家店，窗边有只橘猫在打瞌睡。我拍了张照片，想看吗？”",
    "After a pause, {p} writes back. “I wasn’t sure you’d want to hear the little things. There was a sleepy ginger cat in a shop window yesterday. I got a photo. Want to see?”",
    "しばらくして返事が届いた。「こんな小さな話、興味ないかと思ってた。昨日、お店の窓辺で茶トラがうとうとしててね。写真撮ったんだけど、見る？」"
  ],
  [
    "“好啊，下次去。”{p}发来一个笑脸。昨晚的事，你们谁也没再提。",
    "“Sounds good, let’s go sometime.” {p} sends a smile and doesn’t mention yesterday.",
    "「いいね、今度行こう」{p}は笑顔のスタンプを返し、昨日のことには触れなかった。"
  ]
];


const V272_WORKTRIP=[["好啊，路上注意安全，忙完再联系。晚饭咱们改天吃。","Sure, dinner can wait. Travel safe and text when you’re free.","夕食は別の日でいいよ。気をつけてね。用事が済んだら連絡して。"],["那我晚上自己安排，白天还是老时间见吧。","Sure. I’ll make my own plans tonight. We can catch up when we meet earlier.","うん、夜は自分の予定を入れるね。昼に会った時に話そう。"],["怎么又临时改？你就不能提前安排好吗？","Why change plans again? Can’t you arrange things in advance?","また急に変更？もっと早く決められなかったの？"],["好，谢谢你。其实我刚才一直在犹豫，怕你听了会失望。","Thanks. I hesitated to tell you. I was worried you’d be disappointed.","ありがとう。がっかりさせそうで、さっきから言い出せなかったんだ。"],["好，白天见！那我晚上就不用赶着回来了。","Okay, see you during the day! Don’t wait for me tonight.","うん、昼に会おう！夜は待たなくていいよ。"],["我也是刚接到通知。要是早知道，我肯定早就跟你说了。","I only just found out. I’d have told you sooner if I’d known.","今、連絡が来たばかりなんだ。分かってたらもっと早く伝えたよ。"]];
