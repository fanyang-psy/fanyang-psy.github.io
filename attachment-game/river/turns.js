// The order of replies mirrors the relationship keys in Narrative25.
function CampusTurns(s,r){
const tr=x=>x.split("|"),t=(x,...o)=>({body:tr(x),choices:o.map(a=>a.map(tr))});
if(s.day===13)return [
()=>t("合照刚补好，{p}把剪刀放下。“刚才我们两个一人拉一边，谁也不肯松手。照片还能补好，可我们怎么又吵起来了？”|{p} puts the scissors down. “We both pulled on that photo. Neither of us would let go. We fixed the tear, but how did it turn into another fight?”|写真を直し終え、{p}がはさみを置いた。「二人とも引っ張って、手を離さなかったよね。写真は直ったけど、どうしてまたけんかになっちゃったんだろう」",
["说开了|Own my part|謝る","我刚才太急了。你说先别贴，是想换一页吗？|I rushed you. When you said wait, did you want a different page?|焦ってごめん。待ってって言ったのは、別のページがよかったから？","“想贴在一起出门的第一张车票旁边。”{p}摊开手，票角已经皱了。|“I wanted it next to our first ticket.” {p} opens a hand. The ticket is crumpled.|「最初の切符の横がよくて」{p}が手を開くと、しわの寄った切符があった。"],
["缓一缓|Pause|一息","先吃点东西，等我冷静些再聊行吗？|Can we eat first and talk once I cool down?|先に何か食べて、落ち着いたら話そうか。","“那吃饭的时候，先不聊相册。”|“Okay. No album talk over dinner.”|「じゃあ、ご飯の間はアルバムの話はお休みね」"],
["追问|Insist|問い詰める","你要是早点说清楚，至于这样吗？|Couldn’t you have told me sooner?|もっと早く言ってくれたらよかったのに。","{p}把剩下的胶带收进包里。你们谁也没再翻页。|{p} packs up the tape. Neither of you turns the page.|{p}がテープをしまう。二人ともページをめくらなかった。"]),
()=>t("刚才从钱包里取照片时，拉链卡住了一个角。胶带已经贴好，{p}还在小心地抚平边缘。“你那么喜欢这张，会不会怪我？”|A corner got caught in the zipper. {p} keeps smoothing the tape. “You love this one. Are you upset with me?”|財布のファスナーに写真の角が引っかかった。{p}は直した縁を何度もなぞっている。「大事な一枚だったのに、怒ってる？」",
["握住手|Reassure|手を握る","是有点心疼。可我喜欢它，是因为你也在里面呀。|I’m a little sad. But I love it because you’re in it.|ちょっと悲しい。でも、好きなのは君が写ってるからだよ。","{p}终于笑了。“那我得好好保管照片里的另一个人。”|{p} smiles. “Then I’d better take care of the other person in it.”|{p}がやっと笑った。「じゃあ、もう一人のことも大事にしなきゃね」"],
["请帮忙|Ask for help|頼む","你再帮我套个保护袋吧？我手老抖。|Help me slip it into a sleeve? My hands shake.|袋に入れてくれる？　手が震えちゃって。","你们一人扶住一边，这回没再拉扯。|You each hold a side, gently this time.|今度は引っ張らずに、そっと両側を持った。"],
["夸手艺|Admire it|褒める","这边对得真齐。你怎么做到的？|Those edges line up perfectly. How did you do it?|ぴったり合ってるね。どうやったの？","{p}指了指背面的线条。“跟着格子走的。”|“I used the grid on the back.”|「裏の方眼に合わせたんだ」"]),
()=>t("刚才照片从书缝里抽出来时撕了个口子。{p}按平最后一角。“刚才我想先自己试试，你一伸手，我就有点急。”|The photo tore coming out of a book. {p} pats down the last corner. “I wanted to try fixing it myself. I panicked when you reached over.”|本から抜いた時に写真が破れた。{p}が端を押さえる。「まず自分でやってみたかったんだ。手が伸びてきて、ちょっと焦った」",
["退半步|Step back|見守る","剩下这页交给你。我去挑封面。|The rest of this page is yours. I’ll look for a cover.|残りのページはお願い。表紙を選んでくるね。","回来的时候，你的那张也有了位置。|When you return there’s a spot for your copy too.|戻ると、自分の分の場所も空けてあった。"],
["递胶带|Pass the tape|手渡す","那我只帮你撕一小段胶带。|I’ll just tear off a little tape for you.|じゃあテープだけ切っておくよ。","“嗯……我想先量好再剪的。”|“Oh… I was going to measure it first.”|「あ、長さを測ってから切りたかったな」"],
["分工|Divide tasks|分担","你负责排版，我来写字，怎么样？|How about you lay it out and I do the captions?|配置を決めてもらって、文字は私が書くのはどう？","“可以。字别太大，得给车票留个位置。”|“Sure. Small print, leave room for the ticket.”|「うん。切符も貼るから、字は小さめでね」"]),
()=>t("照片从书里抽出来的时候撕了个口子。补好以后，胶带正好从你们的手中间穿过去。{p}说，“像不像咱俩偷偷在牵手？”|The photo tore coming out of a book. The tape now joins your hands. “Doesn’t it look like we’re secretly holding hands?”|本から抜いた写真が破れた。直すと、テープが二人の手をつないでいる。「こっそり手をつないでるみたいじゃない？」",
["接住玩笑|Play along|乗ってみる","那就给它取名叫第一次牵手的证据。|Let’s call it Evidence of Our First Handhold.|題名は「初めて手をつないだ証拠」にしよう。","“时间对不上吧！”你们笑到又贴歪了一张。|“The dates don’t match!” You laugh so hard the next one goes on crooked.|「日付が合わないよ！」笑いすぎて次の一枚が斜めになった。"],
["一起画|Doodle|描く","要不一人画半颗心，拼在这儿？|Half a heart each, right here?|ここにハートを半分ずつ描こうよ。","两半不一样大，拼在一起像颗桃子。|The halves don’t match. It looks like a peach.|大きさが違って桃みたいになった。"],
["留原样|Keep it|そのまま","留着这道缝吧。以后还能想起今天。|Let’s keep the seam. We’ll remember today.|この跡、残そう。今日のこと思い出せるし。","{p}在胶带旁边写下日期。|{p} dates the tape.|{p}がテープの横に日付を書いた。"])
][r]();
if(s.day===20){
const intro=["周末本来要一起吃早午饭。{p}刚说想去拍末班车，你就脱口而出“又要改？”桌上突然安静了。|You’d planned brunch. When {p} mentions shooting the last tram, you blurt out “Changing plans again?” The table falls silent.|週末はブランチの約束。{p}が最終電車を撮りたいと言うと、思わず「また変更？」と声が出た。二人とも黙ってしまった。",
"周末的约会排好了。{p}却把拍末班车那一格擦掉了。“再占一个晚上，你会不会觉得我宁愿去拍照也不想见你？”|The date is set, but {p} erases the photo shoot. “If I’m out another night, will you think I’d rather take photos than see you?”|デートは決まったのに、{p}が撮影の予定を消した。「夜も出かけたら、会うより写真が大事なのかなって思う？」",
"你提议陪着去拍末班车。{p}把日历往自己这边挪了挪。“我想一个人试试，拍到几点也说不准。”|You offer to come along. {p} pulls the calendar closer. “I’d like to try this shoot alone. I don’t know when I’ll finish.”|撮影についていこうかと誘うと、{p}が手帳を引き寄せた。「一人でやってみたい。何時に終わるかも分からないし」",
"{p}在周末画了两个圈。“下午你复习，我去车站看看机位。中间有两个小时，想跟你一起过。”|{p} draws two circles. “You’ll study, I’ll scout the station. In between we’ve got two hours. I’d like to spend them with you.”|{p}が週末に丸を二つつけた。「君は復習、私は駅で下見。間の二時間、一緒に過ごしたいな」"];
const lines=[
[["对时间|Compare times|時間を見る","等等，一个上午，一个晚上，都能去吧？|Wait, one’s in the morning, one’s at night. Can’t we do both?|待って、朝と夜なら両方できるよね？","“对呀。我想问你早上吃哪家来着。”|“Exactly. I was going to ask where we should eat.”|「そうだよ。朝はどのお店にするか聞きたかったの」"],["各自安排|Separate plans|別々に","去拍吧。我正好也要复习。|Go for it. I’ve got studying to do.|行っておいで。復習もあるし。","“那早上呢？”你们把日历又摊开了。|“And brunch?” Out comes the calendar again.|「朝は？」もう一度手帳を開いた。"],["要个答案|Press for an answer|答えを求める","不能为我放弃一次拍照吗？|Can’t you skip one shoot for me?|一回くらい撮影をやめてくれない？","{p}合上本子。两件事都没定下来。|{p} shuts the book. Both plans are up in the air.|{p}が手帳を閉じた。どちらも決まらないままだ。"]],
[["肯定心意|Notice the effort|応援する","你连时刻表都背下来了。想看你拍出来的样子。|You know the timetable by heart. I can’t wait to see the shots.|時刻表まで覚えたんだね。写真、楽しみ。","{p}把那一格又描了一遍。|{p} pencils it back in.|{p}が予定を書き直した。"],["约好再见|Make a plan|約束する","我会想你呀。拍完第二天一起吃早饭？|I’ll miss you. Breakfast the morning after?|寂しいよ。次の朝、一緒にご飯食べる？","“那我带相机给你看。”|“I’ll bring the camera.”|「カメラも持っていくね」"],["不用勉强|No pressure|無理せず","不用为了我改计划。|You don’t have to change plans for me.|無理に変えなくていいよ。","“好……那我们原来的约会照旧吧？”|“Okay… Our date’s still on, right?”|「うん…デートは予定どおりだよね？」"]],
[["留点空间|Give space|任せる","那你专心拍，我不等你了。|Focus on your shots. I won’t wait up.|撮影に集中して。先に寝てるね。","“好，晚安我提前说。”|“I’ll say good night in advance.”|「じゃあ先におやすみって言っとくね」"],["聊聊想法|Ask about it|構想を聞く","准备拍站台还是车窗？|Are you shooting the platform or the window?|ホームを撮る？　車窓？","“想拍玻璃里那层倒影。”{p}画了张草图。|“The reflections.” {p} sketches the idea.|「ガラスに映る景色かな」{p}が絵を描いてくれた。"],["划个范围|Set one time|時間を決める","那只定吃饭的时间，剩下的你自己排？|Can we just set dinner and leave the rest open?|ご飯の時間だけ決めて、あとは自由にする？","“好。六点，食堂二楼。”|“Six. Upstairs at the dining hall.”|「うん、六時に学食の二階ね」"]],
[["各忙各的|Separate plans|別々に","行！我也试试不碰手机能看几页。|Deal. I’ll see how far I can read without my phone.|いいね。スマホなしで何ページ読めるか試してみる。","吃饭时，你们一个带来了草图，一个带来了满页的问号。|At dinner you have a sketch and a page of question marks between you.|夕食に持ち寄ったのは、スケッチと疑問符だらけのノート。"],["互相帮忙|Trade favors|助け合う","要不要交换一下？你帮我抽背，我当模特。|Quiz me and I’ll model for you?|暗記を手伝ってくれたら、モデルやるよ。","“第一题。末班车几点？”|“First question. What time’s the last tram?”|「第一問。終電は何時？」"],["去约会|A date|デート","两小时够吃两碗面再绕河走一圈了。|Two hours is enough for noodles and a walk.|二時間あればラーメン食べて川沿いを歩けるね。","{p}在两格中间画了个冒热气的碗。|{p} draws a steaming bowl in the gap.|空欄に湯気の立つどんぶりが描かれた。"]]
];return t(intro[r],...lines[r])
}
return null;
}
