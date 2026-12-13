// Lines are grouped as title, scene, then strategy / choice / consequence.
// Each localized string is text only, never executable markup.
const Month = (() => {
  function parse(block) {
    return block.trim().split(/\r?\n\s*\r?\n/).map(page=>{
      const lines=page.split(/\r?\n/).map(x=>x.trim().split("|"));
      const title=lines.shift(),body=lines.shift(),choices=[];
      while(lines.length){const [key,...label]=lines.shift();choices.push([key,label,lines.shift()])}
      return {title,body,choices};
    });
  }
  const later=parse(`
灯会的第二天|The morning after|祭りの翌日
不用赶工的第一天，你却病了。窗外传来{p}的声音。“我把粥搁在门口，碗可得还我。”|On your first day off, you fall ill. “Porridge by the door,” calls {p}. “I want my bowl back!”|やっと休める日に風邪をひいた。外から{p}の声。「おかゆ、置いとくね。おわんは返してよ」
safe|“等我好了，盛着馄饨还你。”|“I’ll fill it with dumplings when I’m better.”|「元気になったらワンタンを入れて返すね」
“那我再拿两个碗来。”隔着门，笑声还是听得很清楚。|“I’ll bring two more bowls, then.” Even a door can’t muffle that laugh.|「じゃあ、あと二つ持ってくる」扉越しにも笑い声が聞こえた。
withdraw|等脚步声远了再开门|Wait for the footsteps to fade.|足音が消えるまで待つ
粥还热着。碗底贴着张小纸条，画的是一条打喷嚏的鱼。|The bowl is still warm. Under it is a sketch of a fish sneezing.|まだ温かい。おわんの下に、くしゃみをする魚の絵があった。
depend|“今天的账，帮我收个尾好吗？”|“Could you finish the accounts for me?”|「帳簿の続き、お願いできる？」
傍晚收到工整的账目。最后一行是“欠粥一碗”。|The tidy ledger comes back that evening. The last line reads “One bowl owed.”|夕方、帳簿が届いた。最後の行に「おかゆ一杯、貸し」とある。

新差事|A new job|新しい仕事
你接到一份为期十天的画铺短工。第一天就要早起，正好赶不上和{p}一起吃早饭。|You start a ten-day job at the art shop. The early shift means missing breakfast with {p}.|今日から十日間、画材屋で働く。早番だから{p}と朝ごはんが食べられない。
pressure|“打烊前一定要来接我。”|“Promise you’ll be there before closing.”|「閉店前に絶対迎えに来てね」
到了傍晚，每次门铃一响，你就抬头。|By evening you look up at every chime of the doorbell.|夕方、扉の鈴が鳴るたびに顔を上げた。
growth|告诉{p}你有多期待新工作|Tell {p} what you’re excited to learn.|仕事の楽しみを話す
“那我预订你的第一幅画。”你把这单写在手心。|“Then I’ll order your first painting.” You write it on your palm.|「じゃあ、最初の一枚は予約ね」手のひらに注文を書いた。
date|把早餐挪到傍晚吃|Have breakfast for dinner.|夜に朝ごはんを食べる
夕阳和两颗荷包蛋，一个比一个圆。|Two fried eggs and a setting sun. Three perfect circles.|目玉焼きが二つに、夕日が一つ。どれもまんまるだ。

藏起来的礼物|A secret present|小さな贈り物
{p}悄悄缝好了你磨破的画袋，还在里面绣了一条小鱼。你最先想到什么？|{p} has mended your worn paint bag in secret and embroidered a fish inside. What goes through your mind?|{p}が絵の具袋をこっそり繕ってくれた。内側に魚の刺しゅうまで。何を思った？
safe|“连我总丢针线都记得。”|“You even remember I lose every needle.”|「針をすぐなくすの、覚えてたんだ」
“还记得你怕鱼没水喝。”翻开内袋，还有一片蓝。|“And that your fish gets thirsty.” The pocket opens onto a tiny blue sea.|「魚がのどを渇かすのもね」ポケットの中は青い海だった。
pressure|“突然这么好，是做错了什么吗？”|“Are you making up for something?”|「急に優しいね。何か隠してる？」
{p}把没来得及剪掉的线头绕回手指。“就是想你了。”|{p} winds a loose thread around a finger. “I just missed you.”|{p}は糸の端を指に巻きつけた。「会いたかっただけだよ」
clear|“我很喜欢，也有点不习惯被照顾。”|“I love it. I’m still getting used to being cared for.”|「うれしい。大事にされるの、まだ慣れないな」
“那我下次先打招呼。”袋里还藏了颗糖。|“Next time I’ll give you fair warning.” There’s a sweet inside too.|「今度は予告するね」袋には飴も入っていた。
depend|“还有个口袋，能教我一起补吗？”|“Could we do the other pocket together?”|「もう一つのポケットも一緒に直そう」
两排针脚，一排笔直，一排像刚学会走路。|Two rows of stitches. One straight, the other just learning to walk.|まっすぐな縫い目の隣に、よちよち歩きの縫い目が並んだ。

久违的朋友|An old friend|久しぶりの友だち
几年没见的老友来镇上了。听说你在恋爱，催你把{p}也带来。|An old friend is visiting after years away and wants to meet {p}.|何年ぶりかの友だちが町に来た。恋人ができたと聞いて、{p}にも会いたいと言う。
soft|“你想来就来，不用勉强。”|“Join us if you feel like it.”|「気が向いたら来てね」
{p}在门口探出头，带了第三把勺子。|A familiar face peeks in, carrying a third spoon.|入口から{p}が顔を出した。手には三本目のスプーン。
date|一起去找小时候的点心铺|Find your childhood sweet shop together.|昔の駄菓子屋を一緒に探す
铺子还在。你小时候赊的两颗糖也还在账上。|It’s still there. So is your childhood debt of two sweets.|店はまだあった。子どもの頃の飴二つのツケもまだあった。
withdraw|装作没听见，赶紧岔开话题|Pretend you didn’t hear and change the subject.|聞こえなかったふりをする
朋友没再问。你一整晚都在想要怎么介绍{p}。|Your friend lets it go. All night you rehearse how you’d introduce {p}.|友だちはもう聞かなかった。どんなふうに{p}を紹介しようか、一晩中考えた。

少了的一份工钱|A shorter contract|早すぎる最終日
画铺提前结束了短工，少了好几天的工钱。你把原本要带{p}去的那家小馆从清单上划掉。|The shop cuts your contract short. With several days’ pay gone, you cross a little restaurant off your list of dates.|画材屋の仕事が予定より早く終わった。数日分の稼ぎが減り、デートの候補から小さな食堂を消した。
withdraw|“那家店我吃腻了。”|“I’m tired of that place.”|「あの店はもう飽きた」
“可你一次都没去过呀。”铅笔停在纸上。|“But you’ve never been.” The pencil stops moving.|「まだ一度も行ってないよね」鉛筆が止まった。
depend|说出实情，一起算算余钱|Tell the truth and make a budget together.|事情を話して一緒に計算する
算来算去，够买一条大鱼。{p}画了个锅。|You have enough for a big fish. {p} draws a cooking pot.|大きな魚が一匹買える。{p}は鍋を描き足した。
growth|先接一单画像，再和{p}商量|Take a portrait commission and talk it over.|似顔絵の依頼を受けてから相談する
第一位客人是条小狗。它坚持用侧脸。|Your first client is a dog. It insists on a profile.|最初のお客は犬だった。どうしても横顔がいいらしい。

三天的距离|Three days apart|三日間の留守
前几天，{p}去邻镇帮忙，你们一连三天都没能坐下来好好说话。今天终于有了空。|For three days, {p} has been helping in a nearby town. At last you have time to catch up.|{p}は隣町の手伝いで三日間留守だった。やっとゆっくり話せる。
safe|“我想你了。你呢？”|“I missed you. Did you miss me?”|「会いたかった。そっちは？」
{p}打开包袱。三天，三份你爱吃的小点心。|{p} opens a parcel. Three days, three of your favorite treats.|{p}が包みを開く。三日分、大好きなおやつが三つ。
pressure|把每天的行程都问个遍|Ask for every detail of the trip.|毎日の行き先を細かく聞く
讲到第五站，你才意识到自己一直在数时间。|By the fifth stop you realize you’ve been adding up the hours.|五か所目で、ずっと時間を計算していたことに気づく。
soft|先让{p}睡个午觉|Let {p} nap first.|まずは昼寝をしてもらう
醒来后，{p}第一句话是“我讲到哪儿了？”|The first words after waking are “Where was I?”|起きて最初のひとことは「どこまで話したっけ？」

吵过以后|After the argument|けんかの後
谁都不记得是谁先提高了声音。明明只是在争那盏灯该挂在哪扇窗。现在，窗户空着。|Neither of you remembers who raised their voice first. It was only about which window to hang the lantern in. Both are bare.|どちらが先に声を荒げたのか、もう覚えていない。ちょうちんを飾る窓を決めたかっただけなのに。
repair|“我想每天都能看见它。你呢？”|“I want to see it every day. How about you?”|「毎日見たかったんだ。そっちは？」
“我也是。”你们把灯挂在两扇窗之间。|“Me too.” You hang it between the two windows.|「同じだよ」二つの窓の間に灯りをつるした。
withdraw|把灯收进箱底，谁都别挂|Pack the lantern away so neither of you gets it.|箱の底にしまってしまう
灯不亮了，箱盖缝里却露着半条尾巴。|No more light. Half a tail sticks out of the box.|明かりは消えた。箱からしっぽが半分はみ出している。
pressure|“不听我的，就别来找我了。”|“Do it my way or don’t come over.”|「言うとおりにしないなら来なくていい」
门关上了，你才发现自己还举着挂钩。|The door closes. You’re still holding the hook.|扉が閉まっても、手はまだフックを掲げたままだった。
clear|“我怕的是以后没有我的位置。”|“I’m afraid there won’t be a place for me.”|「ここに居場所がなくなるのが怖い」
{p}把椅子往你这边挪了一点。“这句我听懂了。”|{p} pulls a chair closer. “That part I understand.”|{p}が椅子を寄せた。「今のは、ちゃんとわかったよ」

给自己的掌声|A small triumph|自分に拍手
你画的鱼登上了镇上的灯会纪念册，名字小得像粒芝麻。|Your fish made the festival booklet. Your name is the size of a sesame seed.|祭りの記念誌に魚の絵が載った。名前はごま粒ほどの大きさだ。
date|请{p}一起找那颗芝麻|Ask {p} to find the tiny name.|一緒に小さな名前を探す
“找到了！”{p}比你还激动，差点撕破那一页。|“There!” In the excitement {p} nearly tears the page.|「あった！」{p}が勢い余ってページを破りかけた。
growth|买一本，写上“送给自己”|Buy a copy and dedicate it to yourself.|一冊買って「自分へ」と書き添える
这次，你把自己的名字写得很大。|This time, you write your name in huge letters.|今度は自分の名前を大きく書いた。
withdraw|合上册子。“也没什么。”|Close it. “It’s nothing.”|「たいしたことないよ」と閉じる
你忍不住又翻开了一次。|You can’t help opening it once more.|やっぱりもう一度開いた。

半天假|Half a day away|半日の旅
小渡船今天免费。你想去对岸的小岛，{p}想留在船上多兜几圈。|The ferry is free today. You want to explore the island. {p} wants to stay aboard.|今日は渡し船が無料。あなたは島を歩きたい。{p}はもう何往復かしたい。
soft|各玩一会儿，在码头碰头|Split up and meet at the pier.|別々に遊んで桟橋で会う
从岛上挥了三次手，船上回了四次。|You wave three times from shore. Four waves come back.|島から三度手を振ると、船から四度返ってきた。
date|多坐一趟，再一起登岛|Ride one more loop, then explore together.|もう一往復して一緒に上陸する
这趟看到了海鸥。上岛以后才发现，海鸥也搭了船。|You spot a gull. Once ashore you discover it took the ferry too.|カモメを見つけた。島に着いたら、その子も船に乗っていた。
pressure|“你连这点小事都不肯陪我？”|“You can’t even do this one thing with me?”|「それくらい付き合ってくれないの？」
登岛了，可你们还是一直望着船。|You reach the island. Both of you keep watching the ferry.|上陸したのに、ふたりともずっと船を見ていた。

远方的来信|News from home|家からの便り
家里来信说，一位长辈病得不轻。你读了好几遍同一行，{p}安静地坐在对面。|A letter says an older relative is seriously ill. You keep reading the same line. {p} sits across from you.|親戚が重い病気だと便りが届いた。同じ行を何度も読む。{p}は向かいに座っている。
depend|“陪我去看看回家的船期吧。”|“Will you check the boats home with me?”|「帰りの船を一緒に調べてくれる？」
两个人沿着时刻表读，一行一行，终于找到了合适的一班。|Together you read down the timetable and find a boat that works.|ふたりで一行ずつたどって、ちょうどいい便を見つけた。
safe|“我想静静地牵一会儿手。”|“Can we just hold hands for a while?”|「しばらく手をつないでいて」
纸边被你捏皱了。握住的手很暖。|The edge of the letter crumples. The hand in yours is warm.|便りの端にしわが寄った。つないだ手は温かい。
withdraw|把信折起来，说是普通家书|Fold it up. “Just a note from home.”|手紙を畳んで「いつもの便りだよ」
那句话和信一起，沉甸甸地揣进了口袋。|The words weigh as much as the letter in your pocket.|その言葉ごと、ポケットが重くなった。

要不要报名|Back to school?|また習ってみる？
画铺要开夜课。你想报名，又怕少了好多见面的晚上。|There’s a new evening class at the art shop. You want to go, but you’d lose so many evenings together.|画材屋で夜の絵画教室が始まる。習いたいけれど、一緒に過ごす夜が減りそう。
growth|报一门最喜欢的课|Sign up for your favorite class.|一番好きな講座に申し込む
你在纸角画了一张新课表，空白处还有好几个晚上。|You sketch a timetable. There are still a few evenings free.|時間割を描いてみた。空いている夜もいくつかある。
pressure|请{p}决定你该不该去|Ask {p} to decide for you.|行くかどうか、{p}に決めてもらう
“可上课的人是你呀。”你们把报名单推来推去。|“But you’d be the student.” The form slides back and forth.|「習うのはそっちだよ」申込書が行ったり来たりした。
soft|先和{p}商量哪天留给彼此|Protect a night for each other first.|ふたりで過ごす曜日を先に決める
你们在纸上同时圈住了星期五。|Two circles land on Friday.|ふたりとも金曜日に丸をつけた。

没寄出的信|The unsent letter|出さなかった手紙
{p}从旧书里翻出一封没寄出的信。日期是你们认识的那天。|A letter falls out of an old book. {p} wrote it the day you met but never sent it.|古い本から手紙が落ちた。出会った日に{p}が書いて、出さなかった手紙だ。
soft|“想念给我听吗？”|“Would you like to read it to me?”|「読んでくれる？」
只念了第一行。“今天遇到一个很会画鱼的人。”|Just one line. “Today I met someone who draws wonderful fish.”|最初の一行だけ。「今日、魚の絵がうまい人に会った」
pressure|“为什么一直瞒着我？”|“Why did you keep this from me?”|「どうして隠してたの？」
“因为字太丑。”{p}把信又往书里塞了塞。|“My handwriting is awful.” The letter slips back inside.|「字が下手だから」手紙がまた本の中に戻っていく。
date|用今天的日期写一封回信|Write back with today’s date.|今日の日付で返事を書く
“今天遇到一个藏不住信的人。”你把信递过去。|“Today I met someone who can’t hide a letter.” You hand it over.|「今日、手紙を隠すのが下手な人に会った」そう書いて渡した。
clear|“我总好奇，你从哪天开始喜欢我。”|“I’ve always wondered when you fell for me.”|「いつから好きだったのか、ずっと気になってた」
“可能得找更早的那本书。”|“We might need an older book.”|「もっと前の本を探さなきゃね」

第三十盏灯|One light short|あとひとつ
明天交往就满三十天了。你们拼出二十九盏小纸灯，最后一张纸被风吹跑了。|Tomorrow marks thirty days together. You’ve folded twenty-nine tiny lanterns. The wind steals the last sheet.|明日で付き合って三十日。小さな灯りを二十九個折ったところで、最後の一枚が飛んでいった。
depend|“明天带上咱们的第一盏吧。”|“Bring our very first one tomorrow?”|「明日、最初の灯りを持ってきて」
{p}给最大的那盏留了正中间的位置。|{p} saves the middle spot for the biggest light.|{p}は真ん中に大きな灯りの場所を空けた。
date|跑去追，输的人请吃糖|Race after it. Loser buys sweets.|追いかけっこ。負けたら飴をおごる
纸没追上。你们各自买了一颗糖。|The wind wins. You buy a sweet each.|風の勝ち。ふたりで飴を一つずつ買った。
growth|把自己的旧画折成最后一盏|Fold an old sketch into the last lantern.|自分の昔の絵で最後の一つを折る
一条歪歪扭扭的小鱼，终于也有了自己的光。|One crooked little fish finally has a light of its own.|少し曲がった魚にも、やっと明かりがともった。
`);
  const tmp=later[2].choices;
  [tmp[2],tmp[3]]=[tmp[3],tmp[2]];
  const ordinary=[...STORY.slice(0,9),null,...STORY.slice(9),...later.slice(0,4),null,...later.slice(4),null];
  return {parse,ordinary};
})();

// Contemporary everyday relationship episodes, introduced with rules version 6.
const DAILY = {
  "1": {
    "title": [
      "约会迟到了",
      "Late for our date",
      "待ち合わせに遅刻"
    ],
    "body": [
      "你们约好18点在车站旁的咖啡店见面。18点35分，{p}才匆匆推门进来，手机已经没电了。“对不起，让你等了这么久。”",
      "You agreed to meet at a café at six. At 6:35, {p} rushes in, their phone dead. “I'm sorry I kept you waiting.”",
      "18時に駅前のカフェで会う約束だった。18時35分、スマホの電池が切れた{p}が慌てて入ってきた。「ごめん、待たせたね」"
    ],
    "choices": [
      [
        "pressure",
        [
          "“你根本没把我放在心上吧？”",
          "“You obviously don't care about me, do you?”",
          "「私のことなんて大切じゃないんでしょ？」"
        ],
        [
          "{p}低下头。“我知道迟到是我的错，可是……能不能别这样说？”",
          "{p} looks down. “I know I was late, but… please don't say that.”",
          "{p}がうつむく。「遅刻したのは悪かったけど……そんな言い方はしないでほしい」"
        ]
      ],
      [
        "repair",
        [
          "“我等得有点着急。以后有变动，尽量早点告诉我，好吗？”",
          "“I was getting worried. Could you let me know earlier if plans change?”",
          "「待っていて心配になったよ。今度は予定が変わったら、なるべく早めに知らせてね」"
        ],
        [
          "{p}点头，借来充电线。“好。下次我会提前留出时间。今天还想喝那杯拿铁吗？”",
          "{p} nods and borrows a charger. “I will leave more time next time. Still want that latte?”",
          "{p}はうなずき、充電器を借りた。「今度は余裕を持って出るね。今日はいつものラテにする？」"
        ]
      ],
      [
        "withdraw",
        [
          "“算了。”不再提这件事，也不回应对方的解释",
          "“Never mind.” Stop discussing it or responding to the explanation.",
          "「もういい」と言って、説明にも返事をしない"
        ],
        [
          "{p}把菜单放到你面前，几次想开口又停住。“……你还想留下来吗？”",
          "{p} puts the menu in front of you, hesitating several times. “…Do you still want to stay?”",
          "{p}はメニューを差し出し、何度も口を開きかける。「……まだ一緒にいる？」"
        ]
      ],
      [
        "clear",
        [
          "“我有点生气，也担心你出了什么事。我们先坐下聊吧。”",
          "“I'm upset, and I was worried something had happened. Let's sit and talk.”",
          "「少し腹が立ったし、何かあったのかと心配した。座って話そう」"
        ],
        [
          "{p}拉开椅子。“谢谢你告诉我。我也不想让你一直等。”",
          "{p} pulls out a chair. “Thanks for telling me. I don't want to leave you waiting.”",
          "{p}が椅子を引く。「話してくれてありがとう。ずっと待たせたくないよ」"
        ]
      ]
    ]
  },
  "3": {
    "title": [
      "一起做晚饭",
      "Cooking dinner together",
      "一緒に夕食を作る"
    ],
    "body": [
      "{p}照着食谱做番茄炖菜，切菜、调味和洗碗有些忙不过来。你问要不要帮忙。“好呀，你有空就帮我一点，怎么分都行。”",
      "{p} is making a tomato stew and juggling chopping, seasoning and dishes. “Sure, help with whatever you have time for.”",
      "{p}がトマト煮込みを作っている。切る、味付け、洗い物で手が足りない。「うん、できる分だけ手伝ってくれる？」"
    ],
    "choices": [
      [
        "little",
        [
          "洗好两个番茄，剩下的让对方按自己的节奏完成",
          "Wash two tomatoes and let them finish at their own pace.",
          "トマトを二つ洗い、あとは相手のペースに任せる"
        ],
        [
          "你把洗好的番茄放在砧板上，{p}继续切菜。",
          "You set the washed tomatoes on the board; {p} continues chopping.",
          "洗ったトマトをまな板に置き、{p}が切り始めた。"
        ]
      ],
      [
        "medium",
        [
          "切好一半蔬菜，再去忙自己的事",
          "Chop half the vegetables, then return to your own task.",
          "野菜を半分切って、自分の用事に戻る"
        ],
        [
          "桌上的菜切了一半，{p}看看剩下的食材，又看了看锅。",
          "Half the vegetables are chopped. {p} looks from the remaining ingredients to the pan.",
          "野菜は半分切れた。{p}は残りの食材と鍋を見比べる。"
        ]
      ],
      [
        "full",
        [
          "按商量好的分工，把备菜和洗碗都负责到底",
          "Agree on roles and take care of all the prep and dishes.",
          "分担を相談し、下ごしらえと洗い物を引き受ける"
        ],
        [
          "你把蔬菜一一处理好，收拾了水槽。{p}可以专心完成调味。",
          "You prepare the vegetables and clear the sink; {p} can focus on seasoning.",
          "野菜を準備し、シンクも片づけた。{p}は味付けに集中できる。"
        ]
      ]
    ]
  },
  "4": {
    "title": [
      "表情里的误会",
      "A misunderstood expression",
      "表情から生まれた誤解"
    ],
    "body": [
      "你给{p}看了自己刚拍的一张照片。{p}正好在回工作消息，看到你皱了皱眉，忽然有些紧张。“怎么了？我是不是说错什么了？”",
      "You show {p} a photo you just took. Distracted by a work message, they notice your frown and grow tense. “Did I say something wrong?”",
      "撮った写真を{p}に見せる。仕事の連絡に追われていた{p}はあなたの眉間のしわに気づく。「どうしたの？ 何か変なこと言った？」"
    ],
    "choices": [
      [
        "withdraw",
        [
          "“没什么。”收起手机，继续沉默",
          "“Nothing.” Put the phone away and stay silent.",
          "「別に」とスマホをしまい、黙ったままでいる"
        ],
        [
          "{p}看了一眼手机，随后把目光移开。“那……晚点再说吧。”",
          "{p} glances at the phone and looks away. “Then… let's talk later.”",
          "{p}はスマホをちらりと見て、目をそらす。「じゃあ……あとで話そう」"
        ]
      ],
      [
        "pressure",
        [
          "“你就不能认真听我说一次？”",
          "“Can't you pay attention to me for once?”",
          "「一度くらいちゃんと話を聞いてくれない？」"
        ],
        [
          "{p}立刻放下手机。“我不是故意的。”语气却有些僵硬。",
          "{p} puts the phone down immediately. “I didn't mean to.” Their voice sounds stiff.",
          "{p}はすぐスマホを置く。「わざとじゃないよ」声は少しこわばっている。"
        ]
      ],
      [
        "soft",
        [
          "“我只是没拍好。你先回完消息，我们再看。”",
          "“I'm just not happy with the photo. Finish your message first.”",
          "「写真がうまく撮れなかっただけ。先に返信していいよ」"
        ],
        [
          "{p}松了一口气。“原来是这样。我刚才还以为你生气了。”",
          "{p} relaxes. “Oh, I thought you were upset with me.”",
          "{p}はほっとする。「そうだったんだ。怒ってるかと思った」"
        ]
      ],
      [
        "clear",
        [
          "“刚才有点失落，我想和你分享这张照片。你忙完再一起看？”",
          "“I felt a little disappointed. I wanted to share this. Can we look after you're done?”",
          "「少し寂しかった。写真を一緒に見たくて。終わったら見ようか？」"
        ],
        [
          "{p}把手机翻过来。“好，等我两分钟。”",
          "{p} turns their phone over. “Okay, give me two minutes.”",
          "{p}がスマホを伏せる。「うん、あと二分だけ待ってね」"
        ]
      ]
    ]
  },
  "5": {
    "title": [
      "做坏的蛋糕",
      "A cake gone wrong",
      "失敗したケーキ"
    ],
    "body": [
      "{p}尝试烤你喜欢的蛋糕，结果烤糊了。厨房里还有一堆没收拾的东西。“我本来想让你开心的，怎么连这个都做不好……”",
      "{p} tries baking your favorite cake, but it burns and the kitchen is a mess. “I wanted to make you happy. Why can't I even get this right?”",
      "{p}があなたの好きなケーキを焼いたが、焦げてしまった。台所も散らかっている。「喜んでほしかったのに、こんなこともうまくできない……」"
    ],
    "choices": [
      [
        "safe",
        [
          "“没事，我很开心你想到我。我们先坐会儿吧。”",
          "“It's okay. I'm happy you thought of me. Let's sit for a bit.”",
          "「大丈夫。考えてくれたことがうれしい。少し座ろう」"
        ],
        [
          "{p}放下隔热手套。“那……下次再试一次。”",
          "{p} puts the oven mitts down. “Then… I'll try again another time.”",
          "{p}はミトンを置く。「じゃあ……また挑戦するね」"
        ]
      ],
      [
        "withdraw",
        [
          "“算了，我出去买一个吧。”独自离开厨房",
          "“Forget it. I'll buy one.” Leave the kitchen alone.",
          "「もういい、買ってくる」と一人で台所を出る"
        ],
        [
          "{p}把烤盘拿到水槽旁，没再说什么。",
          "{p} carries the tray to the sink and says nothing more.",
          "{p}は天板をシンクへ運び、それ以上何も言わなかった。"
        ]
      ],
      [
        "depend",
        [
          "“我来洗烤盘，你决定下次怎么调整配方，好吗？”",
          "“I'll wash the tray. How about you decide how to adjust the recipe?”",
          "「天板は洗うね。次はどう作るか、考えてみない？」"
        ],
        [
          "{p}翻开食谱。“可能是温度太高了。下次一定记得。”",
          "{p} opens the recipe. “The temperature was probably too high. I'll remember next time.”",
          "{p}はレシピを開く。「温度が高すぎたかも。次は気をつけるね」"
        ]
      ]
    ]
  },
  "7": {
    "title": [
      "忘记的约定",
      "A forgotten favor",
      "忘れていた頼みごと"
    ],
    "body": [
      "昨天你明确拜托{p}下班时帮你取已经修好的眼镜。今天你到家，发现对方两手空空。“糟了，我忘了……店已经关门了吧？”",
      "Yesterday you asked {p} to pick up your repaired glasses after work. They arrive empty-handed. “Oh no, I forgot… the shop is closed now, isn't it?”",
      "昨日、{p}に仕事帰りに修理済みの眼鏡を受け取ってもらう約束をした。手ぶらで帰ってきた{p}が言う。「しまった、忘れてた……もう閉店だよね？」"
    ],
    "choices": [
      [
        "pressure",
        [
          "“这点小事都记不住，我以后怎么相信你？”",
          "“If you can't remember this, how can I trust you?”",
          "「こんなことも忘れるなんて、これからどう信用したらいいの？」"
        ],
        [
          "{p}脸色一沉。“是我忘了，可也不代表什么都做不好吧。”",
          "{p}'s face falls. “I forgot, but that doesn't mean I'm bad at everything.”",
          "{p}の表情が曇る。「忘れたのは悪いけど、何もできないってことじゃないでしょ」"
        ]
      ],
      [
        "repair",
        [
          "“这件事对我很重要。明天能补取吗？以后我们确认一下时间。”",
          "“This mattered to me. Can you pick them up tomorrow? Let's confirm the timing next time.”",
          "「大事な用事だったんだ。明日受け取ってくれる？ 次から時間を確認しよう」"
        ],
        [
          "{p}马上设了提醒。“明天午休我去。真的对不起。”",
          "{p} sets a reminder. “I'll go at lunch tomorrow. I'm really sorry.”",
          "{p}はすぐリマインダーを設定する。「明日の昼休みに行くね。本当にごめん」"
        ]
      ],
      [
        "withdraw",
        [
          "不说原因，独自决定以后再也不拜托对方",
          "Say nothing and decide never to ask them for help again.",
          "理由を話さず、もう何も頼まないと心に決める"
        ],
        [
          "{p}犹豫着问：“你是不是还在生气？要不我明天去……”",
          "{p} hesitates. “Are you still upset? Maybe I can go tomorrow…”",
          "{p}がためらいがちに聞く。「まだ怒ってる？ 明日行こうか……」"
        ]
      ],
      [
        "clear",
        [
          "“我有点失望，但我相信你不是故意的。我们想个办法吧。”",
          "“I'm disappointed, but I know it wasn't intentional. Let's find a solution.”",
          "「少しがっかりした。でもわざとじゃないって分かってる。一緒に考えよう」"
        ],
        [
          "{p}打开店铺页面确认营业时间。“下次我会认真记下来。”",
          "{p} checks the shop's hours. “I'll make sure to remember next time.”",
          "{p}は店の営業時間を確認する。「次はちゃんと記録するね」"
        ]
      ]
    ]
  },
  "15": {
    "title": [
      "恋人感冒了",
      "When your partner catches a cold",
      "恋人が風邪をひいた日"
    ],
    "body": [
      "早上{p}发来消息，说嗓子疼、头也有点晕，已经取消了今天的外出计划。“今天可能没办法陪你了……抱歉。”",
      "In the morning, {p} texts that they have a sore throat and feel dizzy. They've canceled their plans. “I probably can't see you today… sorry.”",
      "朝、{p}から喉が痛くて少しめまいもすると連絡が来た。外出は取りやめたそうだ。「今日は会えないかも……ごめん」"
    ],
    "choices": [
      [
        "safe",
        [
          "“好好休息，不用担心约会。我晚点再问问你怎么样。”",
          "“Rest up. Don't worry about the date. I'll check in later.”",
          "「ゆっくり休んで。デートは気にしないでね。あとで様子を聞くよ」"
        ],
        [
          "{p}发来一个笑脸。“谢谢，等我好了再见。”",
          "{p} sends a smile. “Thanks. Let's meet when I'm better.”",
          "{p}から笑顔のスタンプ。「ありがとう。元気になったら会おう」"
        ]
      ],
      [
        "pressure",
        [
          "“可是我今天特地空出了时间，你真的不能来吗？”",
          "“But I set aside today just for you. Can't you still come?”",
          "「今日のために予定を空けたんだよ。本当に来られない？」"
        ],
        [
          "{p}过了一会儿才回复。“我是真的不舒服……今天让我休息吧。”",
          "After a while, {p} replies. “I really don't feel well… let me rest today.”",
          "少しして返事が来た。「本当に具合が悪くて……今日は休ませて」"
        ]
      ],
      [
        "reliable",
        [
          "“需要我送点吃的或帮忙买东西吗？不方便也没关系。”",
          "“Would you like food or help picking something up? No pressure.”",
          "「食べ物を届けたり、買い物したりしようか？ 無理なら大丈夫」"
        ],
        [
          "{p}说家里有水，想要一份清淡的饭。你们约好放在门口，不打扰休息。",
          "{p} has water but would appreciate a light meal. You arrange to leave it at the door.",
          "{p}は水はあるけれど軽い食事が欲しいと言う。玄関に置くことにして、休みを妨げないようにした。"
        ]
      ]
    ]
  },
  "17": {
    "title": [
      "不合心意的惊喜",
      "A surprise that missed the mark",
      "好みと違ったサプライズ"
    ],
    "body": [
      "{p}悄悄攒了很久的钱，买了一张昂贵的演出门票。可是那并不是你喜欢的演出类型。“惊喜！我挑了好久，你喜欢吗？”",
      "{p} saved up for an expensive show ticket, but it isn't a kind of show you enjoy. “Surprise! I spent ages choosing it. Do you like it?”",
      "{p}はお金を貯め、高い公演のチケットを買った。でもあなたの好みとは違う。「サプライズ！ ずっと選んでたんだ。どう？」"
    ],
    "choices": [
      [
        "safe",
        [
          "“谢谢你花心思。我真的很珍惜这份心意。”",
          "“Thank you for thinking of me. I really appreciate the effort.”",
          "「考えてくれてありがとう。その気持ちが本当にうれしい」"
        ],
        [
          "{p}笑了。“你喜欢就好。”你们还没有谈到你真正喜欢的演出。",
          "{p} smiles. “As long as you're happy.” You haven't discussed your actual preferences yet.",
          "{p}が笑う。「喜んでくれたらいいな」本当の好みについてはまだ話していない。"
        ]
      ],
      [
        "pressure",
        [
          "“花这么多钱买这个？你连我喜欢什么都不知道。”",
          "“You spent that much on this? You don't even know what I like.”",
          "「こんなにお金をかけてこれ？ 私の好みも分かってないんだね」"
        ],
        [
          "{p}慢慢把票收回去。“我只是想让你开心……”",
          "{p} slowly takes the ticket back. “I just wanted to make you happy…”",
          "{p}はゆっくりチケットをしまう。「喜んでほしかっただけなのに……」"
        ]
      ],
      [
        "repair",
        [
          "“我很感动，不过其实我更喜欢别的类型。下次我们一起挑？”",
          "“I'm touched. I actually prefer another kind of show. Shall we choose together next time?”",
          "「すごくうれしいよ。でも実は別のジャンルの方が好きなんだ。次は一緒に選ぼう？」"
        ],
        [
          "{p}先是有点失落，随后点头。“那你给我推荐一部吧，我想知道你喜欢什么。”",
          "{p} looks disappointed at first, then nods. “Recommend one to me. I'd like to know what you enjoy.”",
          "{p}は少し残念そうにしてからうなずく。「おすすめを教えて。どんなのが好きか知りたい」"
        ]
      ],
      [
        "clear",
        [
          "“我喜欢你的用心，不想假装喜欢演出。我们看看能不能换票？”",
          "“I love the thought behind it, but I don't want to pretend I like the show. Can we exchange the ticket?”",
          "「気持ちはうれしいけど、好きなふりはしたくない。チケットを変更できるか見てみよう？」"
        ],
        [
          "{p}打开订票页面。“好啊。谢谢你直接告诉我。”",
          "{p} opens the ticket page. “Okay. Thanks for telling me directly.”",
          "{p}は予約画面を開く。「うん。正直に言ってくれてありがとう」"
        ]
      ]
    ]
  },
  "20": {
    "title": [
      "关于钱与未来",
      "Money and the future",
      "お金と将来について"
    ],
    "body": [
      "{p}提议下次去一家很贵的餐厅。聊着聊着，你发现对方更愿意为体验花钱，而你希望先存一笔应急储蓄。“你觉得恋爱里钱怎么安排比较好？”",
      "{p} suggests an expensive restaurant. You discover they value spending on experiences, while you prefer saving for emergencies. “How should we handle money in a relationship?”",
      "{p}が高級なレストランを提案する。体験にお金を使いたい{p}と、まず貯金したいあなた。「恋愛でのお金の使い方、どう考えてる？」"
    ],
    "choices": [
      [
        "withdraw",
        [
          "“随便吧，不想讨论钱。”",
          "“Whatever. I don't want to talk about money.”",
          "「どっちでもいい。お金の話はしたくない」"
        ],
        [
          "{p}收起菜单。“那先不说了。”",
          "{p} puts the menu away. “Let's leave it for now.”",
          "{p}はメニューを閉じる。「じゃあ、今はやめよう」"
        ]
      ],
      [
        "repair",
        [
          "“我更重视储蓄，你更重视体验。我们能定一个双方舒服的预算吗？”",
          "“I value saving; you value experiences. Can we agree on a budget that works for both?”",
          "「私は貯金を大切にしたいし、あなたは体験を大切にしているね。二人が納得する予算を決めない？」"
        ],
        [
          "{p}打开备忘录。“比如每个月留一笔约会预算，剩下各自决定？”",
          "{p} opens their notes. “Maybe a monthly date budget, and the rest is up to each of us?”",
          "{p}はメモを開く。「毎月デートの予算を決めて、残りはそれぞれ自由にするとか？」"
        ]
      ],
      [
        "pressure",
        [
          "“你这种消费观念太不成熟了，必须改。”",
          "“Your spending habits are immature. You have to change.”",
          "「その金銭感覚は幼いよ。変えないと」"
        ],
        [
          "{p}有些受伤。“我们想法不同，就代表我不成熟吗？”",
          "{p} looks hurt. “Does disagreeing mean I'm immature?”",
          "{p}は傷ついた様子で言う。「考え方が違うだけで、未熟なの？」"
        ]
      ]
    ]
  },
  "22": {
    "title": [
      "忘了我的生日",
      "A forgotten birthday",
      "忘れられた誕生日"
    ],
    "body": [
      "今天是你的生日。你之前提过日期，但到了晚上，{p}仍然像平常一样聊着晚餐。你提醒一句，对方愣住了。“……今天是你的生日？我真的忘了。”",
      "It's your birthday. You mentioned the date before, but by evening {p} is talking about dinner as usual. When you remind them, they freeze. “…It's your birthday? I really forgot.”",
      "今日はあなたの誕生日。前に日付を伝えたのに、夜になっても{p}はいつも通り夕食の話をする。伝えると固まった。「……今日だった？ 本当に忘れてた」"
    ],
    "choices": [
      [
        "repair",
        [
          "“我很在意生日，今天有点难过。你能和我一起补过吗？”",
          "“Birthdays matter to me. I feel hurt today. Could we celebrate a little later?”",
          "「誕生日を大切にしているから、今日は少し悲しかった。改めてお祝いしてくれる？」"
        ],
        [
          "{p}认真道歉，问你想吃什么、什么时候有空。“这次我会记好。”",
          "{p} apologizes sincerely and asks what you'd like to eat and when you're free. “I'll remember this time.”",
          "{p}は真剣に謝り、食べたいものと空いている日を聞いた。「今度は忘れないようにするね」"
        ]
      ],
      [
        "withdraw",
        [
          "“没事，不重要。”不再继续这个话题",
          "“It's fine. It doesn't matter.” Drop the subject.",
          "「大丈夫、大したことじゃない」と話を切り上げる"
        ],
        [
          "{p}有些不安，想了半天才说：“你是不是其实很难过？”",
          "{p} looks uneasy and finally asks, “Are you actually really hurt?”",
          "{p}は不安そうに、しばらくして聞く。「本当はすごく悲しかった？」"
        ]
      ],
      [
        "pressure",
        [
          "“连生日都能忘，看来你根本不爱我。”",
          "“You forgot my birthday. You clearly don't love me.”",
          "「誕生日まで忘れるなんて、私のこと好きじゃないんだね」"
        ],
        [
          "{p}低下头。“我真的很抱歉。但我不想用这件事证明我不爱你。”",
          "{p} lowers their head. “I'm really sorry. But I don't want this to mean I don't love you.”",
          "{p}はうつむく。「本当にごめん。でもそれで好きじゃないって決められたくない」"
        ]
      ],
      [
        "clear",
        [
          "“我希望被记住，也知道人会犯错。我们明天再一起庆祝吧。”",
          "“I want to feel remembered, and I know people make mistakes. Let's celebrate tomorrow.”",
          "「覚えていてほしかった。でも誰でも間違えるよね。明日一緒にお祝いしよう」"
        ],
        [
          "{p}点开日历。“好。谢谢你愿意告诉我你在意什么。”",
          "{p} opens the calendar. “Okay. Thanks for telling me what matters to you.”",
          "{p}はカレンダーを開く。「うん。大事なことを伝えてくれてありがとう」"
        ]
      ]
    ]
  },
  "23": {
    "title": [
      "路过时想到你",
      "A little gift",
      "ふと思い出した小さな贈り物"
    ],
    "body": [
      "{p}下班路过一家小店，买了一个你前几天提过的钥匙扣，不贵，却正好是你喜欢的颜色。“看到它就想到你了。”",
      "On the way home, {p} buys an inexpensive key ring you mentioned a few days ago, in your favorite color. “I saw it and thought of you.”",
      "帰り道、{p}が数日前にあなたが話したキーホルダーを買ってきた。高くはないけれど、好きな色だ。「見たら、ふと思い出して」"
    ],
    "choices": [
      [
        "esteem",
        [
          "“你记得我随口说的话，选得真好。我很喜欢。”",
          "“You remembered something I said in passing. You chose so well. I love it.”",
          "「何気なく言ったことを覚えてたんだ。選ぶの上手だね。すごく好き」"
        ],
        [
          "{p}露出有些害羞的笑容。“其实我也挑了好几种颜色呢。”",
          "{p} smiles shyly. “I actually looked at several colors.”",
          "{p}が照れ笑いする。「実は何色か迷ったんだ」"
        ]
      ],
      [
        "date",
        [
          "立刻把钥匙扣挂到包上，提议一起拍张纪念照",
          "Attach it to your bag and suggest taking a photo together.",
          "すぐ鞄につけて、一緒に記念写真を撮ろうと誘う"
        ],
        [
          "{p}凑过来，笑着和你拍了一张照片。",
          "{p} leans closer, smiling for a photo with you.",
          "{p}が近寄り、笑顔で一緒に写真を撮った。"
        ]
      ],
      [
        "withdraw",
        [
          "收起来，只说了一句“哦，谢谢。”",
          "Put it away, saying only “Oh, thanks.”",
          "しまいながら「うん、ありがとう」とだけ言う"
        ],
        [
          "{p}看了看你的包。“是不太喜欢吗？没关系的。”",
          "{p} glances at your bag. “Don't really like it? That's okay.”",
          "{p}は鞄を見て言う。「あまり好きじゃなかった？ 大丈夫だよ」"
        ]
      ]
    ]
  },
  "24": {
    "title": [
      "各自的生活与共同的未来",
      "Our own lives, our shared future",
      "それぞれの生活と二人の未来"
    ],
    "body": [
      "散步时你们聊到周末安排。{p}认为恋人应该保留各自的朋友和独处时间，而你希望未来能有更多固定的共同活动。“我们怎样才算相处得舒服？”",
      "On a walk you discuss weekends. {p} values separate friendships and alone time, while you hope for more regular shared activities. “What would feel comfortable for both of us?”",
      "散歩中、週末の過ごし方を話す。{p}は友人との時間や一人の時間を大切にし、あなたは定期的に二人の時間を持ちたい。「どう過ごすと二人とも心地いいかな？」"
    ],
    "choices": [
      [
        "soft",
        [
          "“各自的时间也重要。我们固定留一天约会，其他时间自由安排？”",
          "“Separate time matters too. Shall we keep one day for dates and leave the rest flexible?”",
          "「一人の時間も大事だよね。一日はデートにして、あとは自由にする？」"
        ],
        [
          "{p}认真想了想。“这个安排我觉得挺舒服，也可以偶尔调整。”",
          "{p} considers it. “That sounds comfortable. We can adjust sometimes, too.”",
          "{p}は考えてうなずく。「それなら心地よさそう。時々変えてもいいね」"
        ]
      ],
      [
        "date",
        [
          "“先说说我们各自最想和对方做的三件事吧。”",
          "“Let's each name three things we'd love to do together.”",
          "「まず、一緒にしたいことを三つずつ挙げてみよう」"
        ],
        [
          "{p}说出了散步、做饭和一起旅行。你们发现有不少共同期待。",
          "{p} names walks, cooking and travel. You find several hopes in common.",
          "{p}は散歩、料理、旅行を挙げる。二人に共通する楽しみが見つかった。"
        ]
      ],
      [
        "pressure",
        [
          "“恋人就应该把对方放在第一位，其他活动都往后排。”",
          "“Partners should always come first. Everything else can wait.”",
          "「恋人ならいつでも相手が最優先でしょ。他の予定は後回しにして」"
        ],
        [
          "{p}停下脚步。“我喜欢你，但我也想保留自己的生活。”",
          "{p} stops walking. “I care about you, but I want a life of my own too.”",
          "{p}が足を止める。「好きだけど、自分の生活も大切にしたい」"
        ]
      ]
    ]
  }
};
