(() => {
  // Preserve the source studies, choice keys and game effects.
  const note = (index, fields) => Object.assign(RESEARCH[index], fields);
  const update = (index, fields, replies = []) => {
    const ev = EVENTS[index];
    Object.assign(ev, fields);
    replies.forEach(([choice, label, response]) => {
      if (label) ev.choices[choice][1] = label;
      if (response) ev.choices[choice][2] = response;
    });
  };

  note(0, {
    example: ["组会前，你帮恋人搬材料，让对方腾出手练习试讲。几天后，恋人把记着摄影计划的本子推到你面前。你听完，问对方想先拍哪一张。", "Before a group meeting, you carry supplies so your partner can rehearse their presentation. Days later, they slide a notebook full of ideas for a photo project across the table. You listen and ask which shot they’d like to try first.", "グループの打ち合わせ前、恋人が発表の練習をできるように、あなたが材料を運びます。数日後、差し出されたのは撮影のアイデアをつづったノート。話を聞いて、まず何を撮りたいか尋ねます。"]
  });
  note(2, {
    example: ["第 7 天，组会快开始了，恋人还要练习试讲。你可以顺手递点材料，提议一人搬一半，或征得同意后把搬运的活儿全接过来。", "On Day 7, your partner still needs to rehearse a presentation before a group meeting. You can pass over a few supplies, split the load, or ask if they’d like you to carry everything.", "7日目、打ち合わせが迫る中、恋人は発表の練習をしようとしています。材料を少し手渡す、半分ずつ運ぶ、相手の了解を得て全部運ぶ。どの手伝い方を選びますか。"],
    explain: ["要是两个人都在搬，恋人可能得反复放下尺子，甚至担心你觉得对方一个人做不好。分工清楚后，恋人就能专心量尺寸。游戏里，恋人的依恋回避程度会影响对同一种帮法的感受。", "Sharing the load could mean putting the ruler down over and over. Your partner might even wonder if you doubt their ability. Dividing up the jobs can leave them free to measure. In the game, attachment avoidance affects how the same offer of help feels.", "半分ずつ運ぶと、恋人は何度も定規を置くことになり、自分一人では無理だと思われたのかと気にするかもしれません。役割が決まれば、採寸に集中できます。ゲームでは、同じ手伝いでも愛着回避の程度によって受け止め方が変わります。"]
  });
  note(3, {
    example: ["第 9 天，恋人想一个人在书店待一会儿。你差点问出口：“和我待在一起很累吗？”停了一下，你才发现，自己其实是想确认晚上还会不会一起吃饭。", "On Day 9, your partner wants some time alone at the bookstore. You nearly ask, “Am I tiring to be around?” A pause helps you notice what you really want to know. Are you still having dinner together?", "9日目、恋人は本屋で少し一人になりたいと言います。「一緒にいると疲れる？」と口にしかけて、ちょっとひと呼吸。本当は、夕飯を一緒に食べられるのか確かめたかったのだと気づきます。"]
  });
  note(4, {
    example: ["睡前，恋人想起组会前你帮忙扶稳展板的样子。另一个让人安心的画面，发生在想象中几年后的某个早晨。你们一边做早餐，一边聊着昨晚的梦。", "At bedtime, your partner recalls you holding the display board steady before a group meeting. Another comforting scene comes from an imagined morning years from now. You’re making breakfast together and talking about last night’s dreams.", "眠る前、恋人は打ち合わせの前にあなたが展示パネルを支えてくれたことを思い出します。もう一つ、安心できる場面を想像してみます。何年か先の朝、二人で朝食を作りながら、昨夜の夢の話をしています。"]
  });
  note(5, {
    example: ["毕业后去了外地的两位朋友一直盼着结婚。那边的同性婚姻法案又延期表决了，群里只收到简短的一句“还得再等等”。你们想到，喜欢眼下的生活，和相信日子能一直这样过下去，是两种不同的感受。", "Two friends who moved away after graduation have been hoping to marry. A vote on marriage equality where they live gets postponed again. “Still waiting,” they write. Enjoying life together today and feeling confident it will last are two different feelings.", "卒業後に別の地域へ移った友人二人は、ずっと結婚を望んでいます。現地で同性婚法案の採決がまた延期され、「もう少し待つことになった」とだけ連絡が来ました。今の暮らしに満足することと、この先も続くと信じられることには違いがあります。"],
    explain: ["游戏把“现在相处得满意吗”和“对共同的未来有把握吗”分开处理。守约、失约、和好都可能改变恋人对未来的信心。虚构新闻的影响取决于它和你们的生活有多大关联，消息本身不会直接改变两项依恋倾向。", "The game tracks satisfaction today and confidence in a shared future separately. Keeping a promise, breaking one, or making up can change that confidence. The impact of a fictional news item depends on its relevance to your lives. It doesn’t directly change either attachment trait.", "ゲームでは今の関係への満足感と、二人の将来への確信を分けています。約束を守ったり、破ったり、仲直りしたりすることで、確信は変わります。架空のニュースの影響は二人の生活との関わりによって異なり、二つの愛着傾向を直接変えることはありません。"]
  });
  note(6, {
    title: ["一场暴雨也会影响感情吗？", "Can a downpour affect a relationship?", "大雨も二人の関係に影響する？"],
    example: ["暴雨把你们困在教学楼的两边。明明看得见恋人，却没法一起散步。又或者，社团聚餐临时取消了，恋人忙了一早上做的饼干还装在盒子里。", "Rain strands you on opposite sides of the courtyard. You can see each other, but your walk is off. Or a club potluck gets canceled, leaving your partner with a tin of cookies they spent all morning baking.", "大雨で中庭を挟んで雨宿り。お互いの姿は見えるのに、一緒に散歩できません。サークルの食事会が急に中止になり、恋人が朝から焼いたクッキーが箱に残ることもあります。"]
  });
  note(7, {
    example: ["搬家前，恋人常说下课顺路来找你。搬家后，见一面得多走两条街。你会拉着对方一起找条近路，还是先说出那句“我有点怕以后见面少了”？", "Your partner used to drop by after class, saying it was on the way. Now that you’ve moved, it’s two blocks farther. Would you look for a shortcut together or say, “I’m worried we’ll see less of each other”?", "引っ越す前、恋人は授業の帰り道だからとよく寄ってくれました。今は二本先の通りまで歩くことに。二人で近道を探しますか。それとも「会う回数が減りそうでちょっと心配」と伝えますか。"],
    explain: ["第 10 天，第一张合照撕破了。恋人可能担心你失望，也可能想自己先试着修补。听听对方此刻最在意什么，再决定要先安慰、留出空间，还是一起动手。", "On Day 10, your first photo together tears. Your partner may be worried about disappointing you or eager to try fixing it alone. Listen for what matters to them before deciding whether to offer reassurance, give them room, or help with the repair.", "10日目、二人で初めて撮った写真が破れます。恋人はあなたをがっかりさせたかと心配したり、まず自分で直したいと思ったりします。今何が気になっているかを聞くと、声をかけるか、見守るか、一緒に手を動かすかを考えやすくなります。"],
    caution: ["这套模型谈的是长期生活环境。照片撕破后的反应是根据你们此前的相处经历设计的剧情。仅凭一个人的家乡或文化背景，猜不出对方想要哪种帮助。", "The model concerns long-term living conditions. Reactions to the torn photo are fictional and draw on your history together. Someone’s hometown or cultural background alone can’t tell you what help they’d like.", "このモデルが扱うのは長期的な生活環境です。写真が破れたときの反応は、それまでの二人のやり取りを踏まえた創作です。出身地や文化的背景だけで、どんな支えを望むかはわかりません。"]
  });
  note(8, {
    explain: ["游戏在第 6、10、20、27 和 30 天安排了五次转折。恋人眼下和过去几天的依恋倾向、对关系的满意程度，都会影响那天谈到什么。再玩一次，同一张合照撕破时，你也许会听到不同的心事。", "The story takes a turn on Days 6, 10, 20, 27 and 30. Your partner’s attachment tendencies and relationship satisfaction, both today and over the past few days, shape what comes up. Play again and the same torn photo might bring out a different concern.", "6、10、20、27、30日目は物語の節目です。恋人のその日とここ数日の愛着傾向や関係への満足度によって、話題が変わります。もう一度遊ぶと、同じ写真が破れた場面でも違う本音が聞けるかもしれません。"]
  });

  update(0, {
    title: ["没送出的饼干", "A tin with nowhere to go", "渡しそびれたクッキー"],
    body: ["最近校园里有传染病流行，社团取消了今天的聚餐。{p}打开一盒巧克力饼干。“我从早上就开始烤了，还想让大家尝尝呢。”", "An outbreak on campus puts today’s club potluck on hold. {p} opens a tin of chocolate chip cookies. “I’ve been baking all morning. I wanted everyone to try one.”", "学内で感染症が流行し、今日のサークルの食事会は中止になった。{p}がチョコチップクッキーの缶を開ける。「朝から焼いたんだよ。みんなにも食べてほしかったな」"]
  }, [
    [0, null, ["“最想给你尝。”{p}翻出一块歪歪扭扭的饼干。“这块巧克力最多，我藏在底下了。”", "“You, actually.” {p} digs out a lopsided cookie. “I hid this one at the bottom. It’s got the most chocolate.”", "「一番は、目の前にいる人かな」{p}がちょっといびつな一枚を取り出す。「これ、チョコが一番多いから下に隠しておいたの」"]],
    [1, ["“我们画张食谱发到社团群里，怎么样？”", "“Want to draw the recipe for the club chat?”", "「レシピを絵にして、サークルのグループに送ってみる？」"], ["你画了八步，{p}添上第九步。“晾凉再吃。”群里马上有人问：“第九步可以跳过吗？”", "You draw eight steps. {p} adds a ninth. “Let cool.” A reply pops up right away. “Can we skip step nine?”", "あなたが描いた八つの手順に、{p}が九つ目の「冷ましてから食べる」を書き足す。さっそく返信が来た。「九つ目は飛ばしてもいい？」"]]
  ]);
  update(1, {
    title: ["草坪音乐会", "Music on the quad", "芝生のライブ"],
    body: ["校园里的疫情缓和了，草坪音乐会终于恢复。第一声鼓点飘进活动室，{p}的手指就跟着在桌上敲了起来。", "As the outbreak eases, outdoor concerts finally return to campus. The first beat drifts through the clubroom window. {p} taps along on the table.", "感染の流行が落ち着き、芝生広場のライブがようやく再開した。部室にドラムの音が届くと、{p}の指が机の上でリズムを刻みだした。"]
  }, [[1, ["“你想看就下去吧，我在窗边听。”", "“Go on down if you like. I’ll listen from the window.”", "「見たかったら下に行ってきて。ここで聴いてるね」"], ["回来时，{p}哼着前两句。窗边听得最清楚的刚好是副歌，你顺势接了下去。", "{p} comes back humming the first two lines. The chorus was the part you heard best, so you take it from there.", "戻ってきた{p}が歌い出しを口ずさむ。窓辺でよく聞こえたのは、ちょうど次のサビ。自然に続きが口をついた。"]]]);
  update(2, {
    title: ["晒蔫了的夏天", "Too hot to cuddle", "暑くてくっつけない"],
    body: ["高温持续了好几天。你和{p}坐在宿舍公共休息室的沙发上，刚靠到一起，手臂就黏糊糊的。你往旁边挪了挪，{p}也跟着坐直了。", "It’s been sweltering for days. As soon as you lean together on the dorm lounge sofa, your arms stick. You slide over. {p} straightens up.", "猛暑が何日も続いている。寮のラウンジのソファで{p}に寄り添ったとたん、腕がべたつく。少しずれると、{p}も姿勢を正した。"]
  });
  update(3, {
    body: ["说好下课后去散步，偏偏下起暴雨。隔着教学楼的小天井，你看见{p}站在对面的屋檐下，一手拿着伞，一手拼命朝你挥。", "You planned a walk after class. Now it’s pouring. Across the little courtyard, {p} stands under the opposite roof, umbrella in one hand, waving wildly with the other.", "授業のあと散歩するはずが、突然の大雨。小さな中庭の向こうで、{p}が軒下から傘を片手に大きく手を振っている。"]
  }, [
    [0, null, ["{p}从包里翻出一张更大的纸，高高举起来。上面只有一个字。“好！”", "A bigger sheet goes up across the courtyard. Just one word. “Yes!”", "中庭の向こうでもっと大きな紙が上がった。ひと言だけ、「うん！」"]],
    [1, null, ["你低头看着檐下的水滴。再抬起头时，{p}已经放下了手，正把伞收进包里。", "You watch the rain trickle off the roof. When you look up, {p} has stopped waving and is putting the umbrella away.", "軒から落ちる雨粒を見つめた。顔を上げると、{p}はもう手を下ろし、傘をかばんにしまっていた。"]]
  ]);
  update(4, {
    body: ["最后一箱行李终于搬进校外的新住处。以前{p}下课常来找你，总说顺路。搬到这里，以后再来就得多走两条街。", "The last box is in your new place off campus. {p} used to drop by after class, always saying it was on the way. Now it’s two blocks farther.", "学外の新居に最後の段ボールを運び込んだ。前は{p}が授業の帰り道だからとよく寄ってくれた。これからは通り二本分、余計に歩くことになる。"]
  });
  update(5, {
    body: ["公寓来了新同学，门口的纸箱摞得比人还高。你和{p}正要过去搭把手，新邻居先递来两颗橘子。“请问，从哪儿能看见河呀？”", "A student moves in next door, behind a tower of boxes. Before you and {p} can offer to help, your new neighbor hands you two oranges. “Where’s a good spot to see the river?”", "アパートの隣の部屋に学生が越してきた。段ボールが背丈より高い。{p}と手伝いに行こうとすると、向こうからみかんを二つ差し出された。「川が見える場所ってどこですか？」"]
  });
  update(6, {
    body: ["新闻里说，本地从今天起开放同性婚姻登记。校门口花店的两位老板刚办完手续，牵着手站在门口，给路过的人送花。", "The local news announces that same-sex couples can register their marriages here starting today. The two owners of the campus flower shop just got married. Hand in hand, they’re giving flowers to passersby.", "この地域でも今日から同性同士で婚姻届を出せるとニュースが伝えている。校門前の花屋を営む二人も届けを出したばかり。手をつないで、道行く人に花を配っている。"]
  });
  update(7, {
    body: ["两位毕业后去了外地的朋友一直盼着结婚。那边的同性婚姻法案又延期表决了。群聊里，“正在输入”亮了好久，最后只有一句“还得再等等”。", "Two friends who moved away after graduation hope to marry. Where they live, a vote on marriage equality has been postponed again. After a long stretch of typing dots, one message appears. “Still waiting.”", "卒業後に別の地域へ移った友人二人は、ずっと結婚を望んでいる。現地で同性婚法案の採決がまた延期に。長いこと「入力中」と出ていたのに、届いたのは「もう少し待つことになった」のひと言だった。"]
  }, [
    [0, null, ["“我也是。连庆祝的餐馆都挑好了呀。”{p}把手机往你这边挪了挪，你们商量着怎么回这条消息。", "“Me too. They even picked a restaurant to celebrate.” {p} slides the phone over so you can work on a reply together.", "「わかる。お祝いのお店まで決めてたのにね」{p}がスマホをこちらに寄せる。二人で返事を考えた。"]],
    [1, ["先不追问，约朋友们有空回学校坐坐。", "Invite them back to campus without asking for details.", "詳しくは聞かず、今度大学に遊びに来ないか誘う。"], ["{p}在消息末尾加了一句。“食堂那个靠窗的四人桌还在，随时给你们留座。”", "{p} adds a line. “That table for four by the dining hall window is still there. We’ll save you two seats anytime.”", "{p}がひと言書き足した。「学食の窓際の四人席、まだあるよ。いつでも二人分取っておくね」"]]
  ]);
  update(8, {
    body: ["校友群里接连有人晒出婚礼照。你和{p}到学校旁边买梨，熟悉的摊主也笑着打听你们什么时候发喜糖。刚才还在认真挑梨的{p}忽然不说话了。", "Wedding photos keep popping up in the alumni chat. At the fruit stand by campus, the vendor grins. “So when’s your big day?” {p} goes quiet, a pear still in hand.", "卒業生のグループに結婚式の写真が続々と届く。大学のそばの青果店で、顔なじみの店主まで「二人の結婚はいつ？」と笑う。梨を選んでいた{p}が急に黙った。"]
  });
  update(9, {
    body: ["校园节的留言墙上，大家匿名写下喜欢的生活。有人相恋十年才结婚，有人决定不婚，也有人享受独居。每张纸条下面，都有人画了小花。", "At the campus festival, people post unsigned notes about the lives they love. Some married after ten years together. Others chose never to marry or love living alone. Someone has drawn a flower under every note.", "大学祭の掲示板に、好きな生き方を匿名で書いたメモが並ぶ。十年付き合って結婚した人、結婚しないと決めた人、一人暮らしを楽しむ人。どのメモの下にも小さな花が描いてある。"]
  });
  update(10, {
    title: ["邻桌的闲话", "The next table", "隣の席の声"],
    body: ["最近校园论坛上常有人议论同性情侣。你和{p}刚在茶店坐下，两个女生牵手走过。邻桌立刻有人指指点点。{p}端着茶杯，眉头皱了起来。", "Same-sex couples have been the target of gossip on the campus forum. You and {p} sit down for tea. Two women pass hand in hand and people at the next table start making remarks. {p} frowns over a cup.", "学内の掲示板では最近、同性カップルのうわさが絶えない。{p}とお茶を飲んでいると、女性二人が手をつないで通り過ぎた。隣の席から陰口が聞こえて、{p}が眉をひそめた。"]
  }, [[0, null, ["“就是牵个手，为什么要被人说三道四呢？”{p}放下茶杯。你们聊起在学校里，哪里能让人自在，哪里会让人下意识松开手。", "“Why comment on two people just holding hands?” {p} puts down the cup. You talk about where on campus people feel at ease and where they might instinctively let go.", "「手をつなぐだけで、どうしてあれこれ言われるのかな」{p}がカップを置く。学内のどこなら安心できて、どこだと思わず手を離してしまうか、二人で話した。"]]]);
  update(11, {
    body: ["学校附近的小店陆续挂出彩虹布条，欢迎同性情侣来约会。你和{p}路过常去的面馆，老板正踮着脚，怎么也够不着门框的另一头。", "Shops near campus are putting up rainbows to welcome same-sex couples on dates. As you and {p} pass your favorite noodle shop, the owner is on tiptoe, just shy of the other end of the doorframe.", "大学のそばの店が、同性カップルのデートも歓迎しようと次々に虹色の布を飾り始めた。{p}と行きつけの麺屋の前を通ると、店主が背伸びをしても入口の反対側に手が届かずにいる。"]
  }, [[1, ["“今天就吃这家吧。咱们进去庆祝一下？”", "“Want to eat here today? Let’s celebrate.”", "「今日はここで食べようか。二人でお祝いしようよ」"]]]);
})();
// Keep empirical claims apart from the mechanics of a one-month narrative.
(()=>{
const set=(i,k,text)=>RESEARCH[i][k]=text.split("|");
set(0,"explain","先接住一句“我有点紧张”，可能让恋人此刻好受些。长期的变化走两条路。反复发现自己做得到，可能缓和被抛下的担忧。多次体验到有人靠得住，可能让依赖变得容易。新开局里，两类经历分别累计，跨日才结算。|A response can soothe a moment of worry. Over time, experiences of competence may ease fear of abandonment. Repeatedly being able to rely on someone may make dependence more comfortable. New games track those experiences separately across days.|不安な時に応えてもらうと、その場でほっとすることがある。自分にもできるという経験は見捨てられる心配を、相手を頼れた経験は頼ることへの抵抗を和らげるかもしれない。新しいゲームでは二つの経験を別々に、日をまたいで積み重ねる。");
set(0,"caution","这是理论模型。“接住心意”的时间限制、加分和特质变化幅度均为游戏设定。现实中晚回消息的原因很多，不能据此判断爱得够不够。|This is a theoretical model. Timers, bonuses and rates of trait change are fictional. A late reply has many possible explanations.|理論モデルを参考にしたもの。制限時間、加点、特性の変化量はゲーム独自の設定。返信の遅さだけで愛情は判断できない。");
set(2,"explain","两个人一人搬一箱，恋人还得中断试讲。先征得同意，再用推车把两箱一起送走，恋人就能专心练习了。游戏用安全感和满意度的变化来表现不同的感受。研究实际考察的包括苦恼、自我效能感、感到被控制或批评以及疏远。|Taking a box each still interrupts the rehearsal. With permission, a cart can free your partner to practise. The game translates this into felt security and satisfaction. The research examined distress, self-efficacy, perceived control or criticism, and distancing.|一箱ずつ運ぶと恋人も発表の練習を中断する。了解を得て台車で両方運べば、練習に集中できる。ゲームでは安心感と満足度で表現したが、研究で扱ったのは苦痛、自己効力感、支配や批判を受けた感覚、距離を置く行動など。");
set(7,"example","搬到校外以后，两个人的路线不再重合。以前的“顺路”消失了，见一面得重新协调时间。|After the move, your paths no longer cross. What used to happen on the walk back now takes planning.|引っ越しで通学路が別々に。帰り道に自然と会えたのに、今は約束が必要になった。");
set(7,"explain","搬家在这里改变了日常见面的便利程度。有人想商量新路线，有人只想先说一声舍不得。你们的回应会影响这次搬家带来的感受。|Moving changes how easy it is to meet. One person may want a new route, the other a chance to say they miss the old one. How you respond shapes this encounter.|引っ越しで会いやすさが変わる。新しい道を探したい人も、前の道が恋しいと言いたい人もいる。応え方によってその日の気持ちも変わる。");
set(7,"caution","社会生态模型讨论长期生活环境。一次搬家没有规定好的心理后果，也不能凭家乡推断一个人想怎样被爱。|The model addresses long-term ecologies. One move has no predetermined outcome. A hometown cannot tell you how a person wants to be loved.|社会生態モデルは長期的な環境を扱う。一度の引っ越しの影響は一律ではなく、出身地から愛され方の希望は決められない。");
set(8,"caution","研究记录的是自然发生的生活事件。事件和变化的先后顺序不能证明因果。一个月里的十五个可玩日、转折点和回落速度都为剧情设计。|This study observed naturally occurring events. Their order alone cannot establish causality. The fifteen playable days, turning points and recovery rate in this month are invented.|自然に起きた出来事を追った研究で、時間の順序だけでは因果はわからない。一か月間のうち遊べる15日、転機や変化の戻り方はゲームの設定。");
set(9,"caution","这项研究测量的是对最亲近朋友的依恋和每周的正念体验。它没有测量恋人每天的安全感。游戏里让特质和压力影响每日波动，是一种假设。|The study measured attachment to a closest friend and weekly mindfulness. It did not measure a partner’s daily security. Linking daily fluctuations to traits and stress is a game hypothesis.|親しい友人への愛着と週ごとのマインドフルネスを測った研究で、恋人の毎日の安心感は測っていない。特性や負担に応じて日々の揺れが変わるのはゲーム上の仮定。");
})();
