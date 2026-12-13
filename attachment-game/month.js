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
