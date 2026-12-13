// Each group has four possible scenes: unresolved friction, reassurance,
// autonomy, and connection. The model selects one before the player responds.
const KEY_DAYS=Month.parse(`
两张摊位表|Two applications|二枚の申込書
摊主来收表。你们竟各填了一张，连摊名都没商量过。“要不分开摆？”{p}说。|The organizer finds two applications under different names. “Should we run separate stalls?” asks {p}.|係の人が申込書を二枚持ってきた。店名まで違う。「別々に出そうか」と{p}。
repair|“先把两张表摊开，听听你的想法。”|“Let’s look at both. Tell me about yours.”|「両方見よう。そっちの案も聞きたい」
两张纸拼在一起，背面刚好够画一个大招牌。|Side by side, the two sheets make a fine big sign.|二枚並べると、裏がちょうど大きな看板になった。
pressure|“想分开你早说呀。”|“You could’ve told me you wanted out.”|「別々がいいなら先に言ってよ」
{p}把两张表都交了上去。摊主却只给了一个号码。|{p} hands in both forms. The organizer gives you one number anyway.|二枚とも出したのに、渡された番号札は一枚だった。

空白的署名|A blank line|空いた署名欄
报名表上只有你的名字。{p}把笔递给你。“你还想跟我一起摆摊吗？”|Only your name is on the form. {p} hands you the pen. “Do you still want us to do this together?”|申込書にはあなたの名前だけ。{p}がペンを差し出す。「まだ一緒にやりたいと思ってる？」
safe|“想啊，我特意留了两格。”|“Yes. I saved space for both of us.”|「うん。二人分空けたよ」
写完最后一笔，{p}在两个名字中间添了条小鱼。|Between your names, {p} draws a tiny fish.|ふたりの名前の間に、{p}が魚を描いた。
pressure|“你先保证，绝不会临时反悔。”|“Promise you won’t change your mind.”|「絶対に気が変わらないと約束して」
“就这一次灯会，也要发誓吗？”笔在半空停住。|“Do we need a vow for one festival?” The pen hovers.|「一度のお祭りに誓いまでいるの？」ペンが宙で止まる。

一把还是两把|One key or two?|鍵は何本？
摊主递来储物间的钥匙。{p}下意识把各自的灯分开。“还是各管各的方便。”|The organizer hands over a key. {p} sorts the lanterns into two piles. “It’s easier to look after our own.”|倉庫の鍵を受け取ると、{p}が灯りを二組に分けた。「自分の分は自分で管理したほうが楽だよね」
soft|“好，第一盏咱们轮流照看？”|“Okay. Take turns with the first one?”|「うん。最初の一つだけ交代にしようか」
两只箱子并排放好，中间留了刚好一条鱼的位置。|Two boxes sit side by side with a fish-sized gap.|箱を二つ並べると、真ん中に魚一匹分の隙間ができた。
withdraw|把自己那箱拎回家|Take your box home.|自分の箱を家へ持ち帰る
回家的路比平时长，箱子比想象中重。|The walk feels longer and the box heavier than expected.|帰り道が長い。思ったより箱も重い。

一起署名|Signed by both of us|連名の看板
摊主说招牌能免费刻两个名字。{p}悄悄把一支笔塞进你手里。“咱俩怎么排？”|Two names can go on the sign for free. {p} slips you a pencil. “Whose goes first?”|看板に無料で二人の名前を刻めるそうだ。{p}が鉛筆を渡す。「どっちを先に書く？」
date|“绕着鱼画个圈，分不出先后。”|“In a circle round the fish. No first or last.”|「魚の周りに丸く書けば順番なし」
摊主刻到一半，把招牌转了个圈，也笑了。|Halfway through, the carver turns the sign around and laughs.|彫っていた人まで、看板を回して笑った。
growth|“一人写一个，笔迹也留下来。”|“Let’s each sign it in our own hand.”|「それぞれ自分の字で書こう」
一行字圆滚滚，一行字瘦长长。鱼游在中间。|One name round, one spindly. The fish swims between.|丸い字と細長い字の間を、魚が泳ぐ。

退回的邀请|An invitation returned|返ってきた招待状
庆功宴的请帖被折成两半。你们都以为对方会拒绝，谁也没说自己其实想一起去。|The invitation to the festival dinner lies folded in two. Each of you expected a no. Neither mentioned wanting to go together.|打ち上げの招待状が二つ折りになっている。断られると思って、ふたりとも一緒に行きたいと言えなかった。
repair|“还来得及。我们去问问？”|“There might still be time. Shall we ask?”|「まだ間に合うかも。聞いてみようか」
只剩一张长凳。勉强坐下时，你们都笑了。|There’s one narrow bench left. You squeeze in, laughing.|残っていたのは長いす一つ。詰めて座って、思わず笑った。
withdraw|把请帖又折了一次|Fold it over once more.|もう一度折る
它现在小得可以塞进口袋，也小得没人再提。|Now it fits in a pocket, small enough to ignore.|ポケットに入る大きさになった。もう誰も触れなかった。

席间的空位|An empty chair|隣の空席
庆功宴上，{p}给你留了座，却一直和朋友说话。你们刚才牵着的手不知什么时候松开了。|At dinner {p} saves you a chair but keeps chatting with friends. Somewhere along the way, your hands slipped apart.|打ち上げで隣の席を取ってくれたのに、{p}は友だちと話し込んでいる。つないだ手がいつの間にか離れていた。
pressure|“我坐哪里好像都一样。”|“Guess it doesn’t matter where I sit.”|「どこに座っても同じだね」
桌上的谈笑停了一拍。{p}没听清，又问了一遍。|The table goes quiet for a beat. “What was that?” asks {p}.|一瞬、話し声が止まる。聞き取れなかった{p}が聞き返した。
safe|“给我介绍一下你的朋友吧。”|“Will you introduce me to your friends?”|「友だちを紹介してくれる？」
“这就是我一直说的那位。”原来他们早知道你的名字。|“Here’s the one I keep talking about.” They already know your name.|「この人が、いつも話してる……」みんなあなたの名前を知っていた。

人群外的台阶|A quieter seat|外の階段
庆功宴上，大家起哄要你们讲相识的故事。{p}悄悄退到了门口，手还搭在门框上。|Everyone at dinner wants your love story. {p} slips away and lingers by the door.|打ち上げでなれそめを聞かれた。{p}はそっと席を立ち、戸口に手をかけている。
pressure|“大家都等着，快回来呀。”|“Come back. Everyone’s waiting.”|「戻ってきて。みんな待ってるよ」
故事讲得很短。大家鼓掌时，{p}已经坐得很远。|It’s a short story. By the applause, {p} is sitting far away.|話はすぐ終わった。拍手の頃には、{p}は遠くの席にいた。
soft|“故事先保密。出去吹会儿风？”|“That’s our secret. Shall we get some air?”|「そこは秘密。外の風に当たる？」
台阶上，{p}告诉你一个从没提过的相遇细节。|On the steps, {p} shares a detail about that day you’d never heard.|階段に座って、出会った日の話をひとつ初めて聞いた。

第一次介绍|Meet my partner|初めての紹介
庆功宴上有人问你们是什么关系。{p}看看你，笑得眼睛弯起来。“这次你来说？”|Someone at dinner asks how you know each other. {p} smiles at you. “Want to tell them?”|打ち上げで、ふたりはどんな関係か聞かれた。{p}が目を細める。「言ってみる？」
date|“我们谈恋爱啦！”|“We’re dating!”|「付き合ってます！」
对面那桌比你们还激动，说早就看出来了。|The next table cheers even louder than yours. Apparently they knew.|隣の卓から歓声が上がる。とっくに気づいていたらしい。
soft|“这是我们俩的小秘密。”|“That’s our little secret.”|「ふたりだけの秘密です」
桌下有只手轻轻挠了挠你的手心。|Under the table, a finger tickles your palm.|テーブルの下で、手のひらをくすぐられた。

桥的两端|Opposite ends|橋の両端
交往满一个月，你们各自在桥的一头等。碰面时{p}问：“最近总是这样。还要一起走吗？”|One month in, you wait at opposite ends of the bridge. “We keep missing each other,” says {p}. “Do we keep walking together?”|付き合って一か月。橋の両端で待っていた。「最近、すれ違ってばかりだね。この先も一緒に歩く？」と{p}。
repair|“先听我说完，再换我听。”|“Let me finish, then it’s your turn.”|「最後まで話したら、今度は聞くよ」
两盏灯挪到了桥中央。你们第一次没急着往下走。|Two lights meet in the middle. For once, neither of you rushes on.|橋の真ん中で灯りが二つ並んだ。初めて、先を急がずにいられた。
withdraw|“今晚先各自回去吧。”|“Let’s go home separately tonight.”|「今夜は別々に帰ろう」
你们在桥边分完了糖，给彼此留出一个晚上。|You split the sweets and give each other the evening.|橋の端で飴を分け、今夜はお互い一人で過ごすことにした。

下个月呢|What about next month?|来月も？
第三十盏灯亮了。{p}小声问：“过了今天，你还会像刚认识时那样想见我吗？”|The thirtieth lantern glows. “Will you still want to see me as much as when we met?” whispers {p}.|三十個目の灯りがともる。「明日からも、最初の頃みたいに会いたいと思う？」と{p}がつぶやいた。
safe|“会呀。咱们挑个日子？”|“Yes. Shall we pick a day?”|「うん。次に会う日を決めようか」
你们拿出两本日历，圈住了同一个下午。|You open two calendars and circle the same afternoon.|二冊の手帳で、同じ日の午後に丸がついた。
pressure|“你先答应永远不变心。”|“First promise you’ll never change.”|「先に、絶対変わらないって約束して」
灯影动了一下。这个问题比风还轻，回答却很重。|The light trembles. A small question with a heavy answer.|灯りが揺れた。問いは軽くても、答えは重かった。

一把备用钥匙|A spare key|合鍵
满月这晚，{p}把一把画室的备用钥匙放在灯边。“想来的时候就来。”你们都停了一下。|A month together. {p} puts a spare studio key beside the lantern. “Come whenever you like.” You both pause.|付き合って一か月。{p}がアトリエの合鍵を灯りのそばに置く。「来たいときに来て」ふたりとも少し黙った。
soft|“我想先敲门，等你说请进。”|“I’d still like to knock and wait for a yes.”|「まずはノックして、返事を待ちたい」
“好。”{p}轻轻敲了两下桌子，你答：“请进。”|“Okay.” {p} taps the table twice. “Come in,” you reply.|「うん」{p}が机を二回たたいた。あなたは「どうぞ」と答えた。
depend|“那我帮你照看窗台的小花？”|“Can I look after your flowers, then?”|「じゃあ、窓辺の花の世話をしてもいい？」
钥匙上系了一根蓝线，和花盆上的一样。|The key gets a blue thread to match the flowerpot.|合鍵に青い糸を結んだ。植木鉢とおそろいだ。

三十盏小小的光|Thirty little lights|三十の灯り
在一起整整一个月。{p}点亮一排小灯，最后一盏下压着两张空白纸条。“下个月，想一起做什么？”|One month together. {p} lights the last lantern. Under it are two blank slips. “What shall we do next month?”|今日でちょうど一か月。{p}が最後の灯りをともす。下には白い紙が二枚。「来月は一緒に何をしようか」
date|“去找那条会飞的鱼。”|“Let’s go looking for a flying fish.”|「空を飛ぶ魚を探しに行こう」
你们把纸折成小鱼往上一抛。找到了，两条。|You fold the slips into fish and toss them up. Found two.|紙を魚に折って放った。二匹も見つかった。
growth|各写一个心愿，交换着读|Write a wish each and read them aloud.|願いを一つずつ書いて交換する
纸上是不同的目的地。两张纸的末尾，都写着“和你”。|Different destinations. The last two words on both slips are “with you.”|行き先は違う。どちらにも「きみと」と書いてあった。
`);
