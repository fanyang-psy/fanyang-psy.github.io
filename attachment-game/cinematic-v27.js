
/* V27: presentation only; never mutates psychological scores. */
const Cinematic27=(()=>{
const L=(...x)=>x;
let key="",page=0;
function frames(){
 if(!s?.cfg.finale270||intro>=0||beat||s.phase!==0||s.history[s.day]||Game.sickDay(s)&&s.day!==29)return [];
 const d=s.day,st=s.story,sc=Game.scene(s),out=[],has=k=>Number.isInteger(st.choices[k]);
 const add=(art,title,body)=>out.push({art,title,body});
 const past=(k,art,body)=>add(art,L("前情回顾 · 第"+(Story15.number(k,s.cfg))+"天","Previously · Day "+(Story15.number(k,s.cfg)),"これまで・"+(Story15.number(k,s.cfg))+"日目"),body);
 const now=(art,body)=>add(art,sc.title,body);
 if(Story15.compact(s.cfg)){
   // Recall only moments that actually happened on this route.
   if(d===0)now("fish",L("昨天分别时，{p}指了指河对岸亮着灯的窗子。那是一间小工坊。今天，你们约在那里见。","Yesterday, before you parted, {p} pointed out a lit window across the river. Today you’re meeting at the little workshop behind it.","昨日の別れ際、{p}が川向こうの明かりのついた窓を指さした。今日は、その小さな工房で待ち合わせ。"));
   if(d===6&&st.unresolved.includes(1))past(1,"phone",L("那天你等了十分钟。{p}想解释，可你们谁也没把话说完。","You waited ten minutes. {p} started to explain, but the conversation trailed off.","十分待ったあの日、{p}は説明しかけたけれど、話は途中で終わってしまった。"));
   if(d===7)past(st.choices[1]===0?1:0,"fish",st.choices[1]===0?L("上次画的灯纸已经干了。今天还要去工坊。你想起那次迟到后，{p}答应过，有变化就提前发消息。","Your painted paper is dry. As you get ready to return to the workshop, you remember {p} promising to text if plans changed.","前に描いた紙が乾いた。工房へ行く支度をしながら、遅れそうな時は先に連絡すると{p}が約束してくれたことを思い出す。"):L("第一次约会时，你们画好了灯纸。师傅发来照片，颜料已经干透，可以接着做灯了。","The workshop keeper sends a photo. The paint from your first date has dried. You can finish the lantern now.","工房から写真が届いた。初デートで塗った色が乾いて、いよいよ続きが作れる。"));
   if(d===13)past(7,"fish",L("上次离开工坊时，你们把糊好的鱼灯留在了窗边。今晚就是灯会，得赶在天黑前去取。","You left the finished lantern by the workshop window. The festival is tonight. Time to collect it before dark.","工房の窓辺に置いてきた魚灯。今夜はお祭りだ。日が暮れる前に取りに行こう。"));
   if(d===20&&has(18))past(18,"letter",L("昨天在咖啡馆，{p}让你看了那本写满计划的笔记。今天，你们要给这件事找个合适的时间。","Yesterday {p} showed you a notebook full of plans. Today you’ll work out when to make room for them.","昨日、カフェで{p}が計画の詰まったノートを見せてくれた。今日はその時間をどう作るか相談する。"));
   if(d===26&&has(25))past(25,"phone",L("昨天在车站，你把约好的时间写在了手心。下午三点，河边的长椅。","At the bus stop you wrote the time on your palm. Three o’clock, at the riverside bench.","昨日、バス停で手に書いた待ち合わせのメモ。午後三時、川辺のベンチ。"));
   if(d===27&&st.unresolved.length){
    const k=st.unresolved.at(-1),ep=s.episodes[k],h=s.history[k],old=h?.narrativeScene;
    if(ep?.id==="jealousy"&&ep.i===2)past(k,"phone",L("你在咖啡馆问起那条带爱心的消息。后来你们争起了能不能看手机，那条消息的来由却一直没弄清。","You asked about the heart in a notification. The argument shifted to phone privacy before you learned what the message meant.","カフェで見えたハート付きの通知。スマホを見せるかどうかで言い合いになり、肝心の意味は分からないままだった。"));
    else if(k===26&&old?.remote)past(k,"phone",L("昨天，你一个人在长椅上等了很久。后来{p}回了消息，可你们还没好好谈过那次失约。","You waited alone yesterday. {p} finally texted, but you haven’t talked through the missed meeting.","昨日、ベンチで一人ずっと待っていた。{p}から連絡は来たけれど、会えなかったことはまだ話し合えていない。"));
    else if(old&&old.choices[h.i])past(k,"letter",L("那天，你说过：“"+old.choices[h.i][1][0]+"” 后来这件事一直没能谈完。","You said, “"+old.choices[h.i][1][1]+"” You never quite finished that conversation.","あの日、あなたは「"+old.choices[h.i][1][2]+"」と言った。その話は途中のままになっている。"));
   }
   if(d===29){
    past(0,"fish",L("第一次约会时，{p}趁你挑颜料，在灯纸背面写了一行字。你们约好，今天一起读。","While you chose paint on your first date, {p} wrote a line on the back of the paper. You promised to read it today.","初デートで絵の具を選ぶ間に、{p}が紙の裏に書いた一言。今日、一緒に読む約束だった。"));
    if(st.patched)past(13,"fish",L("灯会那晚，一路上最亮的地方，偏偏就是你们补上去的那颗星。","At the festival, the brightest part of the lantern was the star you used to mend it.","お祭りの夜、いちばん明るく光ったのは、破れたところに貼ったあの星だった。"));
   }
   return out;
 }
 if(d===0)now("fish",L("刚刚成为恋人的你们，来到河边工坊制作鱼灯。秘密留到满一个月再读。","Newly a couple, you visit the riverside workshop to make a fish lantern. Its secret is saved for your anniversary.","付き合い始めたふたりは川辺の工房で魚灯を作る。秘密は一か月後に読む。"));
 if(d===2)now("river",L("今天沿河散步，试着寻找适合彼此的亲密节奏。","Today, a riverside walk offers a chance to find your own pace of closeness.","今日は川沿いを散歩し、ふたりに合う親密さのペースを探る。"));
 if(d===6&&has(1)&&st.unresolved.includes(1))past(1,"phone",L("那次迟到引发的分歧还没有谈完。","The disagreement about arriving late remains unresolved.","遅刻をめぐるすれ違いはまだ解決していない。"));
 if(d===7){
  if(has(1)&&st.choices[1]===0){past(1,"phone",L("上次恋人迟到，你希望下次有变化时提前收到消息。","Last time your partner was late, you asked for advance notice.","前回遅刻した時、予定が変わるなら早めに知らせてほしいと伝えた。"));add("phone",L("今天 · 出门前","Today · Before leaving","今日・出かける前"),L("{p}发来消息：公交车堵了，可能晚十分钟。这次提前告诉你啦。","{p} texts: Traffic is bad. I might be ten minutes late. Telling you early this time!","{p}から連絡が来た。渋滞で十分遅れそう。今回は早めに連絡するね。"));}
  now("fish",L("来到工坊，今天要一起搬材料、量尺寸、搭起竹条骨架。","At the workshop, you move materials, measure and build the bamboo frame.","工房で材料を運び、寸法を測り、竹ひごの骨組みを作る。"));
 }
 if(d===9&&has(3)&&st.food!==null)past(3,"cup",L("那天你们聊起喜欢的食物。今天，恋人带来一个小惊喜。","You talked about favorite foods. Today your partner brings a little surprise.","好きな食べ物の話をした日。今日は恋人が小さなサプライズを持ってくる。"));
 if(d===11)now("river",L("恋爱之外，你们也有各自的生活。今天恋人想安排自己的下午。","You both have lives beyond dating. Today your partner wants an afternoon of their own.","恋愛の外にもそれぞれの生活がある。今日は恋人が一人の午後を過ごしたい。"));
 if(d===13&&has(0))past(0,"fish",L("第一天共同制作的鱼灯，现在出现了破损。","The lantern you began on day one is now damaged.","初日に作り始めた魚灯が破れてしまった。"));
 if(d===15&&has(1))past(1,"phone",L("还记得那次迟到吗？今天的安排又可能发生变化。","Remember the late arrival? Today, plans may change again.","遅刻した日のことを覚えている？ 今日も予定が変わるかもしれない。"));
 if(d===18)now("letter",L("恋人有一个想了很久的个人计划，今天想讲给你听。","Your partner wants to share a long-considered personal plan.","恋人は長い間考えてきた自分の計画を話したい。"));
 if(d===20&&has(18))past(18,"letter",L("前两天，{p}和你聊过自己的梦想。今天想商量周末怎么安排。","Two days ago, {p} shared a dream. Today you discuss weekend plans.","二日前に{p}が夢を話してくれた。今日は週末の予定を相談する。"));
 if(d===20&&has(11)&&st.unresolved.includes(11))past(11,"letter",L("关于独处时间，你们还有些没谈完的话。","Your conversation about time apart remains unfinished.","一人の時間について、まだ話し終えていない。"));
 if(d===26&&has(25))past(25,"phone",sc.remote?L("昨天约好今天见面。现在约定时间过去了，恋人还没出现。","You agreed to meet today. The meeting time has passed, and your partner has not arrived.","今日会う約束をした。時間を過ぎても恋人はまだ来ない。"):L("昨天约好今天见面。今天也许能说出还没说的话。","You agreed to meet today. Perhaps you can talk about things left unsaid.","今日会う約束をした。言えなかったことを話せるかもしれない。"));
 if([6,13,20,27].includes(d)){
 if(d===27&&st.unresolved.length){const k=st.unresolved.at(-1),old=s.history[k]?.narrativeScene;if(s.episodes[k]?.id==="jealousy"&&s.episodes[k].i===2)past(k,"phone",L("那天在咖啡馆，你们因为一条通知起了争执，还没有说清楚。","The café notification led to an argument that has not been resolved.","カフェでの通知をめぐるすれ違いは、まだ解決していない。"));else if(old)past(k,"letter",L("《"+old.title[0]+"》那天的分歧还没有解决。","A disagreement from “"+old.title[1]+"” remains unresolved.","「"+old.title[2]+"」の日のすれ違いはまだ解決していない。"));}
 now(d===13?"fish":"letter",L("又一个星期过去了。此前的相处经历会影响今天的谈话。","Another week has passed. Your experiences together shape today's conversation.","また一週間が過ぎた。これまでの経験が今日の話につながる。"));
 }
 if(d===29){
 if(has(0))past(0,"fish",L("第一天的鱼灯里藏着一行秘密。今天满一个月了。","A secret was hidden in the lantern on day one. Today marks a month.","初日の魚灯には秘密がある。今日で一か月。"));
 const ks=[...(st.recalls.length&&has(7)?[7]:[]),...(st.patched&&has(13)?[13]:[]),...(has(18)?[18]:[]),...(has(12)?[12]:[])].slice(0,2);
 ks.forEach(k=>{const old=s.history[k]?.narrativeScene;if(old)past(k,k===7?"phone":k===13?"fish":"letter",old.choices[s.history[k].i]?.[2]||old.body);});
 add("letter",L("这个月的余韵","The month in retrospect","一か月の余韻"),st.unresolved.length?L("还有"+st.unresolved.length+"件分歧没有解决。今天，你可以诚实面对自己想要的未来。",st.unresolved.length+" disagreements remain unresolved. Today, be honest about the future you want.","まだ解決していないことが"+st.unresolved.length+"件ある。今日は望む未来に向き合う。"):L("许多普通的小事组成了这个月。今天可以说出自己真正想要的未来。","Many small moments made this month. Today, express the future you really want.","小さな出来事が積み重なった一か月。今日は本当に望む未来を伝えよう。"));
 now("river",sc.absent?L("你来到告白的长椅，等待今天的见面。","You arrive at the confession bench and wait.","告白のベンチで待ち合わせを待つ。"):sc.remote?L("恋人在家休息。你们准备通过消息交流。","Your partner is resting at home. You prepare to talk by message.","恋人は家で休んでいる。メッセージで話す。"):L("今天回到最初告白的地方，谈谈未来。","Today, return to where you confessed and talk about the future.","今日は告白した場所に戻り、未来について話す。"));
 }
 return out;
}

const contextDaily=[["河畔鱼灯工坊","Riverside lantern workshop","川辺の魚灯工房","刚刚开始交往，你们想制作一件属于两个人的纪念物。","You have just started dating and want to make a keepsake together.","付き合い始めた二人は記念の品を作ることにした。"],["河边咖啡馆 · 待会儿见","Riverside café · Meeting up","川辺のカフェ・待ち合わせ","约会时间到了，你先到，恋人还在路上。","You arrive first for your date; your partner is still on the way.","待ち合わせの時間。あなたは先に着き、恋人はまだ移動中。"],["河边散步","Riverside walk","川辺の散歩","一起散步时，你们开始寻找适合彼此的亲密节奏。","On a walk together, you explore a comfortable pace of closeness.","散歩しながら、二人に合う親密さのペースを探る。"],["甜品店","Dessert shop","スイーツ店","逛街途中，你们点了一份蛋糕一起分享。","While out together, you order a cake to share.","出かけた途中でケーキを分け合う。"],["旧书店","Secondhand bookshop","古本屋","旧课本让你们想起交往前的学生时代。","An old schoolbook brings back memories from before you were dating.","古い教科書で付き合う前の学生時代を思い出す。"],["石桥附近 · 突然下雨","Stone bridge · Sudden rain","石橋の近く・急な雨","散步途中遇到一场雨，你们需要商量如何继续。","Rain interrupts your walk; you need to decide what to do.","散歩中に雨が降り、どうするか相談する。"],null,["鱼灯工坊 · 骨架制作","Lantern workshop · Building the frame","魚灯工房・骨組み作り","今天继续制作纪念鱼灯，要先准备材料和尺寸。","Today you continue the keepsake lantern, preparing materials and measurements.","記念の魚灯作りの続き。材料と寸法を準備する。"],["鱼灯工坊 · 上色","Lantern workshop · Coloring","魚灯工房・色塗り","今天给鱼灯上色，内侧的留言仍要保密。","Today you color the lantern, keeping its inner message secret.","魚灯に色を塗る。内側の言葉はまだ秘密。"],["下班后 · 家门口","After work · At the door","仕事のあと・玄関先","忙完一天，你回到家，恋人顺路送来热汤。","After a long day, you return home and your partner brings warm soup.","一日の用事を終えて帰宅すると、恋人が温かいスープを届けてくれる。"],["早餐时间 · 厨房","Breakfast · Kitchen","朝食・キッチン","两个人一起吃早餐，恋人做好了煎蛋。","You have breakfast together; your partner has made eggs.","二人で朝食。恋人が目玉焼きを作ってくれた。"],["下午 · 商量行程","Afternoon · Making plans","午後・予定の相談","恋人希望今天留一段属于自己的时间。","Your partner would like some time alone today.","恋人は今日、一人の時間を少し取りたい。"],["日间 · 拍照","Daytime · Taking photos","日中・写真撮影","你们想留下一张交往后的合照。","You want a photo together as a new couple.","付き合ってからの記念写真を撮る。"],null,["灯会早晨 · 鱼灯工坊","Festival morning · Workshop","灯り祭りの朝・工房","小镇开始布置灯会，你们也带来了鱼灯。","The town prepares for its festival, and you bring your lantern.","町の灯り祭りの準備が始まり、二人も魚灯を持ってきた。"],["下午 · 手机消息","Afternoon · Messages","午後・メッセージ","恋人发现原来的安排可能有变，先与你联系。","Your partner notices that plans may change and contacts you first.","予定が変わりそうで、恋人から先に連絡が来る。"],["休闲时间 · 合作游戏","Free time · Co-op game","自由時間・協力ゲーム","你们一起打游戏，刚刚通过一个关卡。","You play a game together and have just cleared a level.","二人でゲームをして、一つのステージをクリアした。"],["见面时 · 小礼物","Meeting up · A gift","会った時・小さな贈り物","恋人想给你一个小惊喜。","Your partner has a small surprise for you.","恋人が小さなサプライズを用意した。"],["下午 · 咖啡馆","Afternoon · Café","午後・カフェ","喝咖啡的时候，{p}拿出了一本记事本。","Over coffee, {p} pulls out a notebook.","コーヒーを飲んでいると、{p}がノートを取り出した。"],["日间 · 周末计划","Daytime · Weekend plans","日中・週末の予定","你们发现周末有空档，开始商量如何度过。","You have some free time this weekend and discuss how to spend it.","週末に空き時間があり、どう過ごすか相談する。"],null,["车站旁 · 旅行店","Travel shop near the station","駅前・旅行店","路过旅行店时，你们看见假期海报。","A holiday poster catches your eye as you pass a travel shop.","旅行店の前を通り、休暇のポスターが目に留まった。"],["日间 · 生日话题","Daytime · Birthday plans","日中・誕生日の話","生日的话题出现了，你们商量喜欢怎样度过这一天。","A birthday comes up, and you discuss how you would like to celebrate.","誕生日の話になり、どんな過ごし方が好みか相談する。"],["见面时 · 小纸袋","Meeting up · A paper bag","会った時・小さな紙袋","恋人路过商店时挑了小礼物，今天带来给你。","Your partner picked up a little gift and brings it today.","恋人がお店で選んだ小さな贈り物を持ってきた。"],["日间 · 旅行清单","Daytime · Travel list","日中・旅のリスト","你们继续商量未来的旅行计划。","You continue planning a future trip together.","これからの旅の計画を相談する。"],["外出途中","Out together","外出先","你的手机快没电了，恋人刚好带着移动电源。","Your phone is running out of battery, and your partner has a power bank.","スマホの電池が切れそうな時、恋人がモバイルバッテリーを持っていた。"],["河畔长椅 · 聊聊联系","Riverside bench · Keeping in touch","川辺のベンチ・連絡の話","{p}想和你聊聊忙的时候，怎样联系才让两个人都舒服。","{p} wants to discuss how to keep in touch when you're both busy.","忙しい時の連絡の取り方について、{p}が話したい。"],null,["满月前一天 · 鱼灯","Anniversary eve · Lantern","一か月の前日・魚灯","距离交往满一个月只剩一天，鱼灯的秘密即将揭晓。","One day remains before your first-month anniversary and the lantern's secret.","付き合って一か月まであと一日。魚灯の秘密を明かす日が近づく。"],["满月纪念日 · 河畔长椅","Anniversary · Riverside bench","一か月記念日・川辺のベンチ","今天回到最初告白的地方，谈谈未来。","Today you return to the place where you confessed and talk about the future.","今日は告白した場所に戻り、未来について話す。"]];
const contextWeekly=[["一周回顾 · 桥边","Week one · By the bridge","一週目・橋辺","恋人想谈谈最近不容易说出口的感受。","Your partner wants to discuss feelings that have been difficult to express.","恋人は最近言いにくかった気持ちについて話したい。"],["一周回顾 · 等消息","Week one · Waiting for messages","一週目・返信を待つ","恋人发现交往后比以前更在意消息有没有回复。","Your partner notices that replies matter more since you started dating.","付き合ってから返信が以前より気になると恋人は感じている。"],["一周回顾 · 读书时","Week one · Reading together","一週目・読書の時間","恋人想谈谈如何保留个人空间。","Your partner wants to discuss personal space.","恋人は一人の時間について話したい。"],["一周回顾 · 夕阳下","Week one · Sunset","一週目・夕暮れ","交往一周，你们开始回顾从同学变成恋人之后的变化。","A week in, you reflect on going from classmates to a couple.","付き合って一週間。同級生から恋人になった変化を振り返る。"],["二周回顾 · 鱼灯破损","Week two · Damaged lantern","二週目・魚灯の破損","灯会前，一阵风吹倒了鱼灯，秘密留言仍然完好。现在需要修补。","A gust knocked over the lantern before the festival. The secret message survived, but repairs are needed.","祭りの前に風で魚灯が倒れた。秘密の文字は無事だが修理が必要。"],["二周回顾 · 鱼灯破损","Week two · Damaged lantern","二週目・魚灯の破損","灯会前，一阵风吹倒了鱼灯，秘密留言仍然完好。现在需要修补。","A gust knocked over the lantern before the festival. The secret message survived, but repairs are needed.","祭りの前に風で魚灯が倒れた。秘密の文字は無事だが修理が必要。"],["二周回顾 · 鱼灯破损","Week two · Damaged lantern","二週目・魚灯の破損","灯会前，一阵风吹倒了鱼灯，秘密留言仍然完好。现在需要修补。","A gust knocked over the lantern before the festival. The secret message survived, but repairs are needed.","祭りの前に風で魚灯が倒れた。秘密の文字は無事だが修理が必要。"],["二周回顾 · 鱼灯破损","Week two · Damaged lantern","二週目・魚灯の破損","灯会前，一阵风吹倒了鱼灯，秘密留言仍然完好。现在需要修补。","A gust knocked over the lantern before the festival. The secret message survived, but repairs are needed.","祭りの前に風で魚灯が倒れた。秘密の文字は無事だが修理が必要。"],["第三周 · 咖啡馆","Week three · Café","三週目・カフェ","你们坐下来商量接下来几个周末的安排。","You sit down to plan the next few weekends.","これからの週末の予定を相談することにした。"],["第三周 · 咖啡馆","Week three · Café","三週目・カフェ","你们坐下来商量接下来几个周末的安排。","You sit down to plan the next few weekends.","これからの週末の予定を相談することにした。"],["第三周 · 咖啡馆","Week three · Café","三週目・カフェ","你们坐下来商量接下来几个周末的安排。","You sit down to plan the next few weekends.","これからの週末の予定を相談することにした。"],["第三周 · 咖啡馆","Week three · Café","三週目・カフェ","你们坐下来商量接下来几个周末的安排。","You sit down to plan the next few weekends.","これからの週末の予定を相談することにした。"],["四周回顾 · 河畔","Week four · Riverside","四週目・川辺","快满一个月了，恋人想和你回顾最近的相处。","Almost a month in, your partner wants to reflect on your time together.","もうすぐ一か月。恋人はこれまでの時間を振り返りたい。"],["四周回顾 · 河畔","Week four · Riverside","四週目・川辺","快满一个月了，恋人想和你回顾最近的相处。","Almost a month in, your partner wants to reflect on your time together.","もうすぐ一か月。恋人はこれまでの時間を振り返りたい。"],["四周回顾 · 河畔","Week four · Riverside","四週目・川辺","快满一个月了，恋人想和你回顾最近的相处。","Almost a month in, your partner wants to reflect on your time together.","もうすぐ一か月。恋人はこれまでの時間を振り返りたい。"],["四周回顾 · 河畔","Week four · Riverside","四週目・川辺","快满一个月了，恋人想和你回顾最近的相处。","Almost a month in, your partner wants to reflect on your time together.","もうすぐ一か月。恋人はこれまでの時間を振り返りたい。"]];
const contextEpisodes={"cold":["清晨 · 手机消息","Morning · Messages","朝・メッセージ"],"boss":["组会后 · 手机消息","After the group meeting","ゼミのあと"],"parents":["家门附近","Near home","自宅の近く"],"worktrip":["临时工作安排","Work plans","仕事の予定"],"exam":["复习时间","Study time","勉強時間"],"achievement":["收到好消息","Good news","うれしい知らせ"],"lost":["外出前 · 楼下","Before leaving · Outside","出かける前・建物の前"],"friend":["商量约会","Date plans","デートの相談"],"sleep":["清晨 · 手机消息","Morning · Messages","朝・メッセージ"],"family":["家人来电","Family call","家族からの電話"],"wallpaper":["见面时 · 手机锁屏","Meeting up · Lock screen","会った時・ロック画面"],"daycare":["清晨 · 手机消息","Morning · Messages","朝・メッセージ"],"jealousy":["咖啡馆 · 手机通知","Café · Phone notification","カフェ・スマホの通知"]};
function context(){
 if(!s?.cfg.finale270||intro>=0||s.phase===2&&!beat)return "";
 const d=beat?beat.day:s.day,mode=beat?beat.mode:s.phase;
 let label,body;
 if(mode===0){
  const sc=Game.scene(s,d),row=s.moments[d]?contextWeekly[s.moments[d].id]:contextDaily[d];
  if(Game.sickDay(s,d)&&d!==29){label=L("日间 · 取消见面","Daytime · Meeting cancelled","日中・待ち合わせ中止");body=L("恋人身体不适，今天不再安排共同活动。","Your partner is unwell, so shared plans are cancelled.","恋人は体調不良のため、今日の予定は中止。");}
  else if(sc?.absent){label=L("纪念日 · 告白长椅","Anniversary · Confession bench","記念日・告白のベンチ");body=L("你独自抵达，约定时间过去了，恋人还没有来。","You arrive alone. The meeting time passes without your partner.","一人で到着したが、約束の時間を過ぎても恋人は来ない。");}
  else if(sc?.remote){label=L("手机消息 · 尚未见面","Messages · Apart","メッセージ・別々の場所");body=L("此刻你们不在同一个地方，通过消息交流。","You are in separate places, communicating by message.","今は別々の場所にいて、メッセージでやり取りする。");}
  else if(row){label=row.slice(0,3);body=row.slice(3,6);}
  if(d===22&&sc?.body[0].startsWith("到了傍晚")){label=L("傍晚 · 手机消息","Evening · Messages","夕方・メッセージ");body=L("生日快过去了，恋人这时才想起来，发消息向你道歉。","Your partner remembers your birthday late and messages an apology.","夕方になって誕生日を思い出し、謝罪の連絡をする。");}
  if(d===22&&sc?.body[0].startsWith("今天是你的生日"))body=L("今天是你的生日，恋人带了点心来见你。","It is your birthday, and your partner brings treats.","今日はあなたの誕生日。恋人がお菓子を持ってきた。");
  if(!beat&&(s.episodes[d]||s.ledger.some(x=>x.day===d&&x.mode===3))&&!Game.sickDay(s,d)&&body)body=L("稍后，","Later, ","その後、").map((v,i)=>v+body[i]);
 }else if(mode===3){
  label=L("今日的小镇消息","Today's town news","今日の町のニュース");body=L("你们看到一则小镇新闻，想聊聊各自的感受和可能受到影响的安排。","A town bulletin prompts you to discuss feelings and plans that may be affected.","町のニュースを見て、気持ちや影響を受けそうな予定について話す。");
 }else if(mode===5){
  const ep=Game.episode(s);label=contextEpisodes[ep[0]]||L("生活插曲","Life episode","日常の出来事");body=L("今天的安排里突然多了一件需要回应的事。","Something unexpected comes up during your day.","今日、予定外の出来事が起きた。");
 }else if(mode===4){
  label=L("主线之后 · 自由时间","After the story · Free time","物語のあと・自由時間");body=L("今天的主要故事已经结束，可以约会、逛小镇，或者休息。","Today's main story is complete. You can go on a date, explore town, or rest.","今日の主な物語は終わった。デート、町の散歩、休息を自由に選べる。");
 }else if(mode===6){
  const r=s.dates[d],date=r&&Game.dates[r.i];label=r?.accepted?L("自由时间 · 约会进行中","Free time · During your date","自由時間・デート中"):L("自由时间 · 商量邀约","Free time · Making plans","自由時間・誘いへの返事");body=date&&r.accepted?L("恋人接受了你的邀约《"+date[0]+"》。相处时出现了新的情况。","Your partner accepted “"+date[1]+"”. Something comes up while you are together.","恋人は「"+date[2]+"」に同意した。過ごす中で新しい状況が起きた。"):L("你提出了邀约，{p}有自己的考虑。听听对方怎么说。","You suggested an outing, and {p} has something to consider. Listen to their reply.","あなたが誘うと、{p}には考えていることがあるようだ。返事を聞いてみよう。");
 }else if(mode===1){
  label=d===29?L("终章 · 鱼灯的秘密","Final chapter · Lantern secret","終章・魚灯の秘密"):L("夜晚 · 睡前时光","Night · Before bed","夜・眠る前");
  body=d===29?L("今天的选择已经作出，准备迎接这个月的结局。","Today's choice has been made. The month is coming to its conclusion.","今日の選択を終え、一か月の結末を迎える。"):L("白天的活动已经结束。现在可以联系对方，也可以独自安静下来。","Daytime activities are over. You can contact your partner or settle down on your own.","日中の活動は終わり。連絡を取り合っても、一人で落ち着いてもいい。");
 }
 if(Story15.compact(s.cfg)){
   if(mode===0&&!Game.sickDay(s,d)){
    // Scene text already narrates what happens. Keep the header free of spoilers.
    const places={
     0:L("第一次约会 · 河畔工坊","First date · Lantern workshop","初デート・川辺の工房"),
     1:L("午后 · 河边咖啡馆","Afternoon · Riverside café","午後・川沿いのカフェ"),
     2:L("散步 · 河边小路","A walk · Riverside path","散歩・川沿いの小道"),
     6:[L("桥头 · 晚饭前","By the bridge · Before dinner","夕食前・橋のたもと"),L("咖啡馆 · 等饮料","Café · Waiting for drinks","カフェ・注文を待つ間"),L("书店 · 阅读角","Bookshop · Reading nook","書店・読書スペース"),L("河边 · 日落时分","Riverside · Sunset","夕暮れ・川辺")][s.moments[d]?.route||0],
     7:L("重返鱼灯工坊","Back at the workshop","再び魚灯の工房へ"),
     11:L("午饭后 · 两个人的安排","After lunch · Afternoon plans","昼食後・午後の予定"),
     13:L("灯会前 · 工坊窗边","Before the festival · Workshop window","お祭りの前・工房の窓辺"),
     15:L("出门前 · 手机消息","Before leaving · A message","出かける前・メッセージ"),
     18:L("午后 · 靠窗的座位","Afternoon · A window table","午後・窓際の席"),
     20:L("周末前 · 咖啡馆","Planning the weekend · Café","週末の予定・カフェ"),
     25:L("回家路上 · 公交站","On the way home · Bus stop","帰り道・バス停"),
     26:L("下午三点 · 河边长椅","Three o’clock · Riverside bench","午後三時・川辺のベンチ"),
     27:L("河畔 · 再谈一谈","Riverside · Talking it over","川辺・もう一度話そう"),
     28:L("赴约前一天 · 鱼灯","One day to go · The lantern","約束の前日・魚灯"),
     29:L("傍晚 · 告白的长椅","Dusk · Where it began","夕暮れ・告白のベンチ")
    };
    label=places[d]||label;
    body=null;
    if(!beat&&s.news[d]&&s.cfg.days[d]===3)body=L("后来雨势转小，渡船终于复航。你们收起伞，总算见到了面。","The rain eases. The ferry runs again, and you finally meet.","雨が弱まり、渡し船が動き出した。ようやく二人は会えた。");
    if(!beat&&s.news[d]&&d===1)body=L("聊完镇上的事，你们各自忙了一阵，约好下午再碰头。","After talking about the news, you go your separate ways and agree to meet again this afternoon.","町の話をしたあと、いったん別れて午後に会うことにした。");
    if(!beat&&s.episodes[d]?.id==="worktrip"&&d===15)body=L("去邻镇前，你们本来还想抽空见一面。","You’d planned a quick visit before the trip out of town.","隣町へ行く前に、少しだけ会う予定だった。");
    if(!beat&&s.episodes[d]?.id==="jealousy"&&s.episodes[d].i===2)body=L("手机的事没谈拢。你们先搁下这个话题，按原来的安排继续过今天。","The argument about the phone is still unresolved. For now you put it aside and go on with the day.","スマホの話はまとまらず、ひとまず置いて今日の予定に戻った。");
   }else if(mode===3||mode===5||mode===1)body=null;
   else if(mode===4){label=L("接下来的时间","The rest of the day","このあとの時間");body=beat?null:L("见面、逛逛小镇，或是各自休息，都由你决定。","Make plans, explore town or take the evening off.","出かけても、町を歩いても、休んでもいい。");}
   else if(mode===6)body=null;
 }
 if(!label)return "";
 return '<div class="c27-context"><div class="c27-context-label">'+(beat?day(d)+' · ':"")+storyTxt(label)+'</div>'+(!beat&&body?'<p>'+storyTxt(body)+'</p>':"")+'</div>';
}

function art(type){
 const shapes={phone:'<rect x="116" y="20" width="88" height="140" rx="15" fill="#4a405a"/><rect x="123" y="30" width="74" height="118" rx="8" fill="#fff2e9"/><g class="c27-message"><rect x="130" y="60" width="60" height="34" rx="8" fill="#b2d5c4"/><path d="M140 72h40m-40 9h29" stroke="#648b80" stroke-width="3" stroke-linecap="round"/></g>',fish:'<g class="c27-glow"><circle cx="160" cy="90" r="64" fill="#ffd68d" opacity=".4"/><path d="M95 90Q155 21 222 90Q155 159 95 90L55 53V127Z" fill="#edaa70" stroke="#b77969" stroke-width="3"/><path d="M98 90h115M134 50q23 40 0 80M167 47q24 43 0 86" fill="none" stroke="#ffedb9" stroke-width="3"/><circle cx="205" cy="77" r="4" fill="#694955"/></g>',river:'<circle cx="236" cy="49" r="26" fill="#ffe2a7"/><path d="M0 99Q70 65 150 98T320 96V180H0Z" fill="#9fb9b8"/><path d="M0 132Q100 118 170 135T320 130V180H0Z" fill="#7298a7"/><g stroke="#6a5360" stroke-width="8" stroke-linecap="round"><path d="M105 122h110m-104-18h98m-92 21v24m86-24v24"/></g>',letter:'<g class="c27-paper"><rect x="90" y="35" width="140" height="116" rx="8" fill="#fff5df"/><path d="M112 62h94m-94 18h84m-84 18h64m-64 18h76" stroke="#c19e9e" stroke-width="3" stroke-linecap="round"/><path d="M190 123c-18-20-31 1 0 18 31-17 18-38 0-18" fill="#d48ca1"/></g>',cup:'<path d="M108 72h98v42q0 35-49 35t-49-35Z" fill="#d8ae9d"/><path d="M206 83q38-3 27 22-5 13-27 10" fill="none" stroke="#d8ae9d" stroke-width="10"/><g class="c27-glow" stroke="#fff3df" stroke-width="5" fill="none" stroke-linecap="round"><path d="M136 62q-13-13 0-27m20 27q-13-13 0-27m20 27q-13-13 0-27"/></g>'};
 return '<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" rx="18" fill="#efdce0"/><circle cx="160" cy="90" r="83" fill="#fff3e2" opacity=".6"/>'+(shapes[type]||shapes.letter)+'</svg>';
}
function active(){const f=frames(),k=String(s?.day);if(!f.length||s.cfg.cutSeen270?.includes(k))return null;if(key!==k){key=k;page=0;}return f;}
function overlay(){const f=active();if(!f)return "";const q=f[Math.min(page,f.length-1)];return '<section class="c27-overlay" role="dialog" aria-modal="true" aria-label="'+Town25.tr("剧情过场","Story interlude","物語の幕間")+'"><div class="c27-inner"><div class="c27-kicker">'+day(s.day)+' · '+Town25.tr("故事的片段","Story interlude","物語の幕間")+' <span>'+(page+1)+' / '+f.length+'</span></div><div class="c27-art">'+art(q.art)+'</div><h2>'+storyTxt(q.title)+'</h2><p>'+storyTxt(q.body)+'</p><div class="c27-actions">'+button("cutSkip",Town25.tr("跳过","Skip","スキップ"),"text-link")+button("cutNext",page===f.length-1?Town25.tr("进入剧情","Continue story","物語へ"):t("pageNext"),"primary")+'</div></div></section>';}
function advance(skip){const f=active();if(!f)return;if(skip||page>=f.length-1){s.cfg.cutSeen270=[...new Set([...(s.cfg.cutSeen270||[]),String(s.day)])];reset();sync();}else page++;Music.play("tap");render(true);}
function reset(){key="";page=0;}
const symbols=["♡","↔","♢","☕","ϟ","☾"],colors=["#bd748a","#8295b0","#be984e","#9b88ad","#a46b79","#657f9d"];
function stamp(open,label,i){return '<div class="stamp ending-stamp '+(open?"found":"locked")+'"><div class="c27-stamp" style="--stamp:'+colors[i]+'">'+(open?symbols[i]:"?")+'</div><b>'+esc(open?label:"？？？")+'</b><small>'+Town25.tr(open?"✓ 已收集":"未收集",open?"✓ Collected":"Locked",open?"✓ 収集済み":"未収集")+'</small></div>';}
function finale(i){
 const e=Narrative25.sixEndings[i],mood=["happy","sad","shy","thinking","angry","sad"][i];
 const cast=i===5?"":(i===1?[[s.cfg.pg,1]]:[[s.cfg.g,0],[s.cfg.pg,1]]).map(([gender,role])=>'<div class="c27-person person-'+role+'">'+portraitCanvas(1,gender,role,mood)+'</div>').join("");
 const palette=[["#f7d4b4","#b9a0ba"],["#edc3ac","#718aa4"],["#fae7b5","#d39bb1"],["#a5b7d0","#6b6d8d"],["#88788d","#3e3d58"],["#90a9c0","#3e587e"]][i];
 let detail="";
 if(i===0||i===5)detail='<path d="M0 390Q160 330 310 389T800 370V540H0Z" fill="#81a1ad"/><path d="M0 450Q200 420 400 460T800 450V540H0Z" fill="#4a7186"/><g stroke="#675260" stroke-width="12" stroke-linecap="round"><path d="M330 385h140m-135-27h130m-115 31v28m100-28v28"/></g>';
 if(i===1)detail='<path d="M0 390H800V540H0Z" fill="#59677d"/><path d="M0 480H800M0 500H800" stroke="#b7aca8" stroke-width="5"/><g class="c27-train"><rect x="-30" y="260" width="660" height="143" rx="32" fill="#d5c8bf"/><rect x="-30" y="359" width="660" height="13" fill="#8a7d98"/>'+Array.from({length:6},(_,j)=>'<rect x="'+(j*100+5)+'" y="279" width="70" height="52" rx="10" fill="#7894aa"/>').join("")+'</g>';
 if(i===2)detail='<g stroke="#fff1d4" stroke-width="14" fill="none"><path d="M160 430V230Q160 65 400 65T640 230V430"/><path d="M185 430V230Q185 92 400 92T615 230V430" opacity=".45"/></g>'+Array.from({length:24},(_,j)=>'<circle cx="'+(160+(j*41)%480)+'" cy="'+(65+(j*73)%100)+'" r="'+(4+j%4*2)+'" fill="'+(j%2?"#f5c7ca":"#fff1d5")+'"/>').join("");
 if(i===3)detail='<rect x="80" y="62" width="640" height="300" rx="12" fill="#3e536f"/><g stroke="#c3aebc" stroke-width="9"><path d="M400 62v300M80 210h640"/></g><ellipse cx="400" cy="444" rx="220" ry="32" fill="#ad8586"/><path d="M230 424h75v31h-75Zm265 0h75v31h-75Z" fill="#f0d9c7"/>';
 if(i===4)detail='<path d="M0 424L800 398V540H0Z" fill="#36384f"/><path class="c27-crack" d="M420 0L380 140 440 205 375 320 408 420 360 540" stroke="#f1c3c3" stroke-width="3" fill="none"/>';
 const sky='<svg class="c27-land" viewBox="0 0 800 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="c27sky" x2="0" y2="1"><stop stop-color="'+palette[0]+'"/><stop offset="1" stop-color="'+palette[1]+'"/></linearGradient></defs><rect width="800" height="540" fill="url(#c27sky)"/><circle cx="650" cy="100" r="52" fill="#fff3d4" opacity="'+(i===4?.17:.75)+'"/>'+detail+'</svg>';
 const particles=Array.from({length:18},(_,j)=>'<i style="--x:'+((j*37)%100)+'%;--y:'+((j*23)%80)+'%;--delay:'+(-j*.31)+'s">'+(i===2?"✿":i===0?"✧":i===3||i===4?"╱":i===5?"·":"❋")+'</i>').join("");
 const object=i===2?'<svg viewBox="0 0 180 105"><g fill="none" stroke="#fce3a2" stroke-width="8"><ellipse cx="73" cy="62" rx="34" ry="27" transform="rotate(-22 73 62)"/><ellipse cx="110" cy="62" rx="34" ry="27" transform="rotate(22 110 62)"/></g><path d="M90 16l10 10-10 12-10-12Z" fill="#fff4db"/></svg>':i===5?art("phone"):Town25.fish(s.story.lamp,s.story.patched);
 return '<section class="stage c27-finale c27-end-'+i+'" aria-label="'+txt(e[0])+'">'+sky+'<div class="c27-particles">'+particles+'</div><div class="c27-cast">'+cast+'</div><div class="c27-object">'+object+'</div><div class="c27-title"><small>ENDING '+String(i+1).padStart(2,"0")+' / 06</small><h2>'+txt(e[0])+'</h2></div></section>';
}
return {overlay,advance,reset,stamp,finale,context};
})();
