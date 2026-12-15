// The campus edition shares the decision engine with the archived game.
// Only relationship decisions feed the model. Arcade scores never do.
const CampusStory=(()=>{
const L=x=>x.split("|");
const T=(body,...opts)=>({body:L(body),choices:opts.map(x=>x.map(L))});
const source=Psychology26.decorate, respond=Psychology26.choose;
const add=(a,b)=>a.map((x,i)=>x+" "+b[i]);
function rewrite(s,d,raw){
 if(!s.cfg.campus||s.history[d]?.narrativeScene)return raw;
 const p=s.story,route=s.moments[d]?.route;
 let q;
 if(route!=null)q=CampusTurns(s,route);
 if(d===0)q=T("下课铃一响，你们就溜到钟楼下。第一次以情侣的身份合影，{p}紧张得还在比班级合照的剪刀手。照片洗了两张。“要不要给这本相册定个规矩？”|You slip out after class. In your first photo as a couple, {p} is still doing the class photo peace sign. Two prints slide out. “Shall we make a rule for our album?”|授業が終わり、時計塔の下へ。恋人になって初めての写真なのに、{p}は緊張して集合写真と同じピース。二枚プリントした。「このアルバム、何かルール決める？」",
 ["轮流掌镜|Take turns|交代で撮る","你拍一天，我拍一天。月底看看我们都在看什么。|Let’s take turns. At the end of the month we’ll see what caught each other’s eye.|一日ずつ交代で撮ろう。月末にお互い何を見ていたか分かるね。","{p}马上拍了一张你的鞋。鞋带开了。|{p} immediately takes a picture of your shoe. Your lace is undone.|{p}はさっそくあなたの靴を撮った。紐がほどけていた。"],
 ["不许重拍|One take|一発勝負","闭眼也不删。尤其是刚才那张！|No deleting the ones where we blink. Especially that one!|目をつぶっても消さない。特に今の！","“成交。”照片背面留出了一行，约好最后一天各写一句话。|“Deal.” You leave a line on the back for a note to each other on the last day.|「決まり」最後の日に一言ずつ書こうと、裏を空けておいた。"],
 ["只给彼此|Keep it private|二人だけ","先不发朋友圈，想公开哪张，我们一起挑。|Let’s keep these between us until we both pick one to share.|投稿するのは、二人で写真を決めてからにしよう。","{p}放下手机，拿出两张透明卡套。刚好一人一张。|{p} puts the phone down and finds two clear sleeves. One for each of you.|{p}はスマホを置き、透明なケースを二枚出した。一人に一枚。"]);
 if(d===7){
 q=T("展板拼好了，还有两箱器材要搬到隔壁。{p}抬头看了看墙上的钟。“我还得试讲一遍。你能搭把手吗？”|The display is ready, but two boxes need moving next door. {p} checks the clock. “I’ve still got to rehearse. Can you help?”|パネルは完成。隣の教室まで機材が二箱。{p}は時計を見た。「発表の練習がまだで。手伝ってくれる？」",
 ["递材料|Pass supplies|手渡す","我把胶带和笔递给你，方便打包。|I’ll pass you the tape and markers for packing.|荷造りのテープとペン、渡すね。","{p}把胶带咬断，低头继续装箱。|{p} tears the tape and keeps packing.|{p}はテープを切って、また荷物を詰めた。"],
 ["一人一箱|One each|一箱ずつ","一人一箱吧，我搬靠窗那箱。|One box each? I’ll take the one by the window.|一箱ずつにしようか。窓側のを持つよ。",s.stats[2]>=55?"{p}护住了箱子。“那个我能搬。你是不是觉得我连这点事也做不好？”|{p} grips the box. “I can manage it. Do you think I can’t even do this?”|{p}は箱を押さえた。「自分で持てるよ。これくらいのこともできないと思った？」":"在门口差点撞个正着。{p}侧身让出一条道。“您先请。”|You nearly collide. {p} bows. “After you.”|ドアでぶつかりそうになった。{p}がお辞儀をした。「お先にどうぞ」"],
 ["借辆推车|Use a cart|台車を借りる","我用推车把两箱都送过去。你在这儿试讲，行吗？|Shall I take both boxes on a cart while you rehearse here?|台車で二箱運ぼうか？　その間ここで練習できるよ。","“拜托了。”你回来时，{p}正对着空教室讲最后一页。你坐下，做了第一个鼓掌的人。|“Please.” You return just in time to be the first to applaud the last slide.|「お願い」戻ると、空の教室で最後の一枚を説明していた。一番乗りで拍手した。"],
 ["当听众|Be the audience|聞き役","我们搬完一起练吧。我坐最后一排，听听后面能不能听清。|After we move them, I’ll sit in the back row and check if I can hear you.|運んだら一番後ろで声が届くか聞いてみるよ。","{p}试着把话筒放低。最后一排的你，竖起了大拇指。|{p} lowers the mic. From the back row, you give a thumbs up.|{p}がマイクを下げた。最後列から親指を立てた。"]);
 if(p.choices[1]===0)q.body=add(L("公交又堵了。这回{p}还没到就发了消息，你从容地把早饭吃完了。|The bus was late again. This time {p} texted early, so you finished breakfast at ease.|またバスが遅れた。今回は{p}が先に連絡をくれたので、ゆっくり朝ご飯を食べられた。"),q.body);
 }
 if(d===18)q=T("翻了三次才翻到这页。{p}在笔记本上写着‘校园摄影展’，下面列了十二个选题，十一个被划掉了。“剩下的是末班车。我想试着投稿。”|On the page marked ‘Campus photo show’, eleven of twelve ideas are crossed out. {p} points to the last. “The last tram. I want to enter.”|ノートの「学内写真展」のページ。十二の案のうち十一に取り消し線。{p}が最後の一つを指した。「最終電車。応募してみたいんだ」",
 ["听来由|Ask why|きっかけ","为什么是末班车？|What made you pick the last tram?|どうして最終電車なの？","“每天实验室最后走的那个人，车上总有个位置等着。”{p}眼睛亮了起来。|“Even the last person out of the lab has a seat waiting for them.” {p} lights up.|「研究室を最後に出る人にも、席が一つ待ってるから」{p}の目が輝いた。"],
 ["翻旧照|Find a shot|前の写真","那张下雨天的车窗我一直留着。你很会拍倒影。|I kept your rainy window photo. You’ve got an eye for reflections.|雨の日の窓の写真、まだ持ってるよ。映り込みを撮るのがうまいよね。","{p}把那张照片拖进了一个新文件夹。文件夹叫‘试试看’。|{p} drags the photo into a new folder called ‘Give it a shot’.|{p}が写真を新しいフォルダに入れた。名前は「やってみよう」。"],
 ["留点空白|Leave room|見守る","想拍就先去拍。哪天你想给我看了，我再看。|Go shoot it. Show me when you feel ready.|撮ってみたら？　見せたくなった時に見せてね。","“好，那我周末先去踩个点。”|“Okay. I’ll scout a spot this weekend.”|「うん、週末に下見に行くよ」"]);
 if(d===28)q=T("晚霞只剩细细一条。{p}伸手帮你挡住路灯的反光。“明天交换相册，你想在哪儿见？”|The sunset is down to a line. {p} shades the lens from a streetlight. “Where shall we swap albums tomorrow?”|夕焼けが細い帯になった。{p}が街灯の反射を手で遮る。「明日アルバムを交換するの、どこがいい？」",
 ["老地方|Our spot|いつもの場所","告白那张长椅。你还记得我说的第一句吗？|Our bench. Remember my opening line?|あのベンチで。最初の一言、覚えてる？","“你说，你的奶茶忘了插吸管。”没想到连这句也记得。|“You said I’d forgotten my straw.” Even that stuck.|「ストロー忘れてるよ、でしょ」そこまで覚えていた。"],
 ["留足时间|Make time|時間を取る","河边吧。那之后先别排别的事，我有话想好好讲。|By the river. Can we leave the evening free to talk?|川辺で。そのあと、ゆっくり話す時間を取っておこう。","{p}关掉了日历里的自习提醒，约好傍晚在长椅见。|{p} switches off a study reminder. The bench at dusk it is.|{p}は自習の通知を切った。夕方、ベンチで会う約束をした。"],
 ["轻装赴约|Keep it simple|気楽に","还去长椅吧。带上相册就好，不用买礼物。|The bench again? Just albums, no gifts.|ベンチで。アルバムだけでいいよ。プレゼントはなしにしよう。","“那两杯奶茶算不算？”|“Do two teas count?”|「お茶二つはプレゼントに入る？」"]);
 if(d===29&&!raw.absent)q=T("你们并排坐在长椅上，翻到第一张照片。{p}把那张补过的递给你。背面写着‘那天，我其实带了两根吸管。’你也把自己的那张翻了过来。|At your bench, {p} turns over the mended photo. ‘I actually had two straws that day.’ You turn your copy over too.|ベンチに並び、繕った写真を裏返す。「あの日、本当はストローを二本持ってたよ」あなたも自分の一枚を裏返す。",
 ["明天见|Tomorrow|また明日","明天还绕远路吗？我还想跟你一起走。|Take the long way again tomorrow? I’d like that.|明日も一緒に遠回りしない？","你在照片背面画了两杯奶茶。|You draw a pair of cups on the back.|裏にお茶のカップを二つ描いた。"],
 ["一起投稿|Enter together|一緒に応募","你当主摄影，我当助手。下学期还想陪你拍下去。你愿意吗？|You take the photos, I’ll assist. Want to keep shooting together next term?|撮るのはそっち、助手は私。来学期も一緒に撮らない？","你给这组照片起了个名字，给{p}留了一半空白。|You name the series and leave half the page for {p}.|作品名を書き、残り半分を{p}に残した。"],
 ["慢一点|Slow down|ゆっくり","我还想多一点自己的时间。咱们能慢慢来吗？|I need a little more time for myself. Could we slow down?|自分の時間ももう少しほしい。ゆっくりでもいい？","你划掉了原来那句太满的承诺。|You cross out a promise you couldn’t keep.|無理に書いた約束に線を引いた。"],
 ["说再见|Part ways|別れを告げる","我想把这一页留在今天。谢谢你陪我走了这么远。|I want our story to end here. Thank you for walking this far with me.|このページで最後にしたい。ここまで一緒に歩いてくれてありがとう。","等{p}读完，你又认真说了一遍。|You wait for {p} to finish reading and say it aloud.|{p}が読み終わるのを待って、声にも出した。"]);
 if(d===29&&raw.absent)return {...raw,title:RiverLife.days[d].title,body:L("晚霞快散了。你带着相册，在约好的长椅等了很久。{p}没有出现，手机上也没有新消息。|You wait with the album as the light fades. {p} hasn’t arrived. Your phone is quiet.|夕焼けが消えるまでアルバムを抱えて待った。{p}は来ない。新しいメッセージもない。"),choices:raw.choices.map(([k,c,r])=>[k,c,r.map(x=>x.replaceAll("鱼灯","相册").replaceAll("lantern","album").replaceAll("魚灯","アルバム"))])};
 if(!q){
 let body=raw.body.slice(),choices=raw.choices.map(x=>[...x]);
 if(d===6&&route===3)body=L("从食堂出来，一尾小鱼跃出水面。{p}拉了拉你的衣袖。“以前每天都走这条路，却是第一次看见鱼。要不要给今天留个纪念？”|On the way back from lunch a fish leaps out of the water. {p} tugs at your sleeve. “We walk here every day, but it’s the first fish we’ve seen. How about a little keepsake?”|学食の帰り道、小さな魚が跳ねた。{p}が袖を引いた。「毎日ここを通るのに、魚を見たのは初めてだね。何か記念に残さない？」");
 if(d===1)body=body.map(v=>v.replace("河边的咖啡馆","奶茶店").replace("riverside café","tea shop").replace("川沿いのカフェ","お茶の店"));
 if(d===15)body=body.map(x=>x.replaceAll("咖啡馆","奶茶店").replaceAll("café","tea shop").replaceAll("カフェ","お茶の店"));
 if(d===25){
 body=L("你刚给{p}拍了一张车窗里的倒影，手机就黑了屏。充电宝是借到了，可这根线得扭到特定角度才能用。|You snap {p}’s reflection just as your phone dies. {p} has a power bank, but the cable only works at one angle.|窓に映る{p}を撮った瞬間、スマホの電池が切れた。借りた充電器のコードは角度を変えないとつながらない。");
 choices[2][1]=L("够用了，你留点电吧。剩下的车次我去站牌看。|That’s enough, save your power. I’ll check the timetable.|もう大丈夫。あとは停留所で調べるよ。");
 }
 return {...raw,body,choices,title:RiverLife.days[d].title};
 }
 if(d===29){
 const r=lastRoute(s);
 q.body=add(q.body,L([
 "“最近好几次，我们说到一半就停了。今天我想听到最后。”|“Lately we keep stopping halfway through a conversation. Today I want to hear the rest.”|「最近、途中で話をやめちゃうことが多かったよね。今日は最後まで聞きたい」",
 "“下个月，你还想跟我一起走这条路吗？”|“Will you still want to walk this way with me next month?”|「来月も、一緒にこの道を歩きたいと思う？」",
 "“我还想有些下午一个人拍照。我们能给彼此留出这样的时间吗？”|“Some afternoons I’d still like to take photos on my own. Can we leave each other that time?”|「一人で写真を撮る午後もほしい。お互い、そんな時間もとれるかな？」",
 "“下个月还想拍点什么？我好像已经有主意了。”|“What shall we photograph next month? I think I have an idea.”|「来月は何を撮ろう？　一つ思いついたんだ」"
 ][r]));
 }
 const choices=q.choices.map(([tag,cap,response],i)=>[raw.choices[i][0],cap,response,tag]);
 return {...raw,title:RiverLife.days[d].title,body:q.body,choices};
}
function lastRoute(s){
 const rows=s.history.filter(Boolean).map(h=>h.pair);
 const [a,v,t]=[s.stats[1],s.stats[2],s.stats[3]].map((x,i)=>.6*x+.4*rows.reduce((n,r)=>n+r[i===2?4:i],0)/Math.max(rows.length,1));
 return t<41+(a+v-90)*.12?0:Math.max(a,v)<51+(t-50)*.27?3:a>=v?1:2;
}
Psychology26.decorate=(s,d,base)=>{
 const sc=rewrite(s,d,source(s,d,base));
 if(!s.cfg.theory35||!s.cfg.campus||!sc||sc.remote||sc.absent||s.history[d]?.narrativeScene)return sc;
 const defense=Psychology26.defense(s,d);
 if(defense){
   const cue=defense==="loaded"?L("{p}立刻察觉到你的表情变了，试着把注意力转开，可今天事情太多，还是忍不住问：“刚才……你是不是有点不高兴？”|{p} immediately notices your expression and tries to look away. With so much on their mind, they glance back: “Were you upset just now?”|{p}は表情の変化にすぐ気づき、目をそらそうとした。でも今日は余裕がなく、もう一度顔を上げる。「さっき……少し怒ってた？」"):L("{p}立刻察觉到你的表情变了，停顿片刻，转而整理手边的东西。“让我先静一会儿吧。”|{p} immediately notices your expression, pauses, then turns to the things at hand. “Let me take a moment.”|{p}は表情の変化にすぐ気づき、一瞬手を止めてから手元の物に目を戻す。「少し落ち着かせてね」");
   return {...sc,body:add(sc.body,cue),theoryDefense:defense};
 }
 return sc;
};
Psychology26.choose=(s,i,sc)=>{
 const u=s.stats[0],m=s.moments[s.day]||(s.day===29&&!sc.absent?{route:lastRoute(s)}:null);
 respond(s,i,sc);
 if(!s.cfg.campus||!m)return;
 // Fictional moderating rule. Security affects the size, not the branch.
 const h=s.history[s.day],bad=m.route!==3;
 const impact=bad?-Math.round((m.route===0?5:3)*(1.30-.011*u)):Math.round(1+u*.028);
 const clamp=v=>Math.max(0,Math.min(100,v));
 s.stats[0]=clamp(s.stats[0]+impact);s.stats[3]=clamp(s.stats[3]+Math.round(impact*.65));
 h.after=s.stats.slice();h.delta=h.after.map((v,j)=>v-h.prev[j]);h.pair=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];h.turnEffect=impact;
};
const ends=[
 ["再绕十分钟|Ten more minutes|もう十分の遠回り","{p}把公交卡塞回兜里。“摄影的事可以慢慢想。不过今天，我还想跟你走回去。”路过奶茶店，你们谁也没转弯。反正明天还会经过。|{p} pockets the bus pass. “The photos can wait. Today I’d like to walk home with you.” You pass the tea shop. You’ll be here again tomorrow.|{p}は定期をしまった。「写真のことはゆっくり考えよう。今日は一緒に歩いて帰りたい」お店は通り過ぎた。明日も通るから。"],
 ["各自回去的路|Two routes home|それぞれの帰り道","你们在河堤上谈到夕阳落下，决定在这里道别。{p}把相册装进帆布袋，提醒你别再把公交卡和学生证放在一起。你笑了，还是被发现了。|You talk until sunset and agree to part. Tucking the album away, {p} reminds you not to mix up your bus pass and student ID. You smile. They noticed.|日が沈むまで話して、お別れを決めた。{p}がアルバムをしまいながら、定期と学生証を間違えないでね、と言った。ばれていたんだ。"],
 ["双人署名|Two names in print|二人の名前","{p}把照片翻过来，在空白处写下你们的名字。后来，教学楼一楼真的挂出了那张车窗。玻璃里有两个人，还有一双没来得及藏起来的剪刀手。|{p} signs both your names. Later, that tram window photo hangs in the lecture hall. Two reflections, one last peace sign.|{p}が余白に二人の名前を書いた。後日、講義棟にあの車窓の写真が飾られた。映る二人と、隠しきれなかったピース。"],
 ["一页留白|An open page|白紙のページ","“下周三，还是这里。到时候再告诉彼此答案，好不好？”你们各自带回了一张照片。谁都没有急着填满最后一页。|“Same spot next Wednesday? Let’s tell each other then.” You each take a photo home and leave the last page open.|「来週の水曜、またここで答えを聞かせ合わない？」一枚ずつ持ち帰った。最後のページはまだ白い。"],
 ["没赶上的末班车|The last tram|最終電車","你们又争起是谁先没回消息。直到对岸电车停驶，才说出那句一直没敢说的再见。回宿舍的路上，你把合照从手机收藏移到了普通相册。|You argue over who stopped replying first. By the last tram you’ve both said goodbye. You move that first picture out of your favorites.|どちらが先に返信をやめたかでまた言い合いになった。終電の頃、ようやく別れを告げた。帰り道、あの一枚をお気に入りから外した。"],
 ["空着的另一半|The empty seat|空いた席","长椅另一端始终空着。你拍下一张只有树影的照片，发了一句“我先回去了”。今晚你不打算再靠猜测填完这本相册。|The other seat stays empty. You take one last picture of the shadows and text “I’m heading home.” No more guessing tonight.|隣の席は空いたまま。木陰を一枚撮って「先に帰るね」と送った。今夜はもう想像で余白を埋めるのはやめた。"]
].map(x=>x.map(L));
return {ends};
})();
