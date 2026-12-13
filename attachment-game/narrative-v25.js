/* V25 narrative state: deterministic, replayable, independent of attachment scores.
 * All values are fictional story flags, not personality or psychological measures.
 */
const Narrative25=(()=>{
const L=(...x)=>x;
const traits=[
 [L("活泼","Lively","活発"),L("温柔","Gentle","穏やか"),L("调皮","Playful","お茶目"),L("害羞","Shy","照れ屋"),L("理性","Practical","理性的"),L("慢热","Slow to warm","ゆっくり打ち解ける")],
 [L("摄影","Photography","写真"),L("绘画","Art","絵"),L("旅行","Travel","旅行"),L("游戏","Games","ゲーム"),L("音乐","Music","音楽"),L("烘焙","Baking","お菓子作り"),L("阅读","Reading","読書")],
 [L("赖床","Sleeping in","朝寝坊"),L("甜食","Sweet treats","甘いもの"),L("容易迷路","Getting lost","道に迷いやすい"),L("收集纪念品","Collecting souvenirs","記念品集め"),L("随手拍照","Taking photos","写真をよく撮る"),L("提前计划","Planning ahead","事前に計画する"),L("偶尔忘带东西","Forgetting things","時々忘れ物をする")],
 [L("开一家小店","Open a little shop","小さな店を開く"),L("举办作品展","Hold an exhibition","作品展を開く"),L("去很多地方旅行","Travel widely","各地を旅する"),L("学习新技能","Learn a new skill","新しい技術を学ぶ"),L("写一本书","Write a book","本を書く")],
 [L("拥抱","Hugs","ハグ"),L("聊天","Conversation","おしゃべり"),L("共同活动","Shared activities","一緒の活動"),L("安静陪伴","Quiet company","静かに過ごす"),L("小礼物","Thoughtful gifts","小さな贈り物")]
];
const labels=[L("性格","Personality","性格"),L("兴趣","Interest","趣味"),L("习惯","Habit","習慣"),L("梦想","Dream","夢"),L("相处偏好","Preferred closeness","好きな過ごし方")];
const rain=[
 L("“比赛吧，谁先跑到屋檐下？”","“Race you to the eaves?”","「軒下まで競争しよう」"),
 L("“往里面一点，别淋湿。”","“Move closer so you stay dry.”","「もう少し中に入って。濡れるよ」"),
 L("“今天有理由贴着你走了。”","“An excuse to walk close today.”","「今日はくっついて歩く理由ができた」"),
 L("恋人悄悄把伞往你这边倾斜。","Your partner tilts the umbrella toward you.","恋人がそっと傘をあなたの方へ傾ける。"),
 L("“前面有家咖啡馆，等雨小了再走。”","“There's a café ahead. Let's wait out the rain.”","「先にカフェがある。小降りになるまで待とう」"),
 L("“在这里等一会儿吧。”","“Let's wait here a little.”","「少しここで待とう」")
];
const secret=L("希望以后有很多个明天，可以和你一起度过。","I hope there will be many tomorrows we can spend together.","これからも、あなたと過ごせる明日がたくさんありますように。");
const colors=["#e88c91","#f4c66d","#8fcdbd","#92b9dc","#baa0db","#f4e3c2"];
const motifs=["star","moon","flower","heart","wave","cloud","rainbow","cat","pig","geo"];
const motifNames=[L("星星","Star","星"),L("月亮","Moon","月"),L("小花","Flower","花"),L("爱心","Heart","ハート"),L("水波","Wave","波"),L("云朵","Cloud","雲"),L("彩虹","Rainbow","虹"),L("小猫","Cat","猫"),L("小猪","Pig","豚"),L("几何","Geometry","幾何学")];
const tails=[L("扇尾","Fan","扇尾"),L("双尾","Twin","二股"),L("飘带","Ribbon","リボン")];
const defaultLamp={body:0,scale:1,tail:0,motif:0,name:""};
const cleanLamp=x=>({body:[0,1,2,3,4,5].includes(x?.body)?x.body:0,scale:[0,1,2,3,4,5].includes(x?.scale)?x.scale:1,tail:[0,1,2].includes(x?.tail)?x.tail:0,motif:Number.isInteger(x?.motif)&&x.motif>=0&&x.motif<10?x.motif:0,name:typeof x?.name==="string"?x.name.slice(0,24):""});
function seed(s,n){let x=s.cfg.luck.reduce((a,b)=>Math.imul(a,31)+b|0,19)^Math.imul(n+1,2654435761);x=Math.imul(x^(x>>>16),0x7feb352d);return (x^(x>>>15))>>>0}
function init(s){if(s.cfg.rules<10)return;s.story={traits:traits.map((list,i)=>seed(s,81+i)%list.length),known:[],mem:[],unresolved:[],repaired:[],collections:[],visits:[],plans:[],choices:{},lamp:cleanLamp(s.cfg.fishLamp),future:null,space:0,growth:0,promises:0,hurt:0,missed:0,initiative:[],recalls:[],journal:[],food:null,interest:null};}
const add=(a,x)=>{if(!a.includes(x))a.push(x)};
const known=(st,i)=>add(st.known,i);
const join=(a,b)=>a.map((x,i)=>x+" "+b[i]);
const quote=(a,b)=>a.map((x,i)=>x.replace("%s",b[i]));
const topics={1:L("那次迟到","the late arrival","遅刻した日"),6:L("那次桥边的谈话","our conversation by the bridge","橋辺での話"),11:L("独处的时间","our time apart","一人の時間"),13:L("鱼灯破损","the broken lantern","魚灯が破れた日"),15:L("临时改计划","the changed plans","予定を変えた日"),17:L("那份礼物","the gift","あの贈り物"),20:L("个人计划","our own plans","個人の計画"),26:L("没说完的话","the unfinished conversation","言いかけた話")};
const habitLines=[
 L("“周末的早晨别太早叫我，我总想赖一会儿床。”","“Don't wake me too early on weekends. I love sleeping in.”","「週末の朝は早く起こさないで。つい寝坊したくなる」"),
 L("“甜食店经过一次，我就记住了。”","“I remember every sweets shop I pass.”","「甘いもののお店は一度通ると覚えちゃう」"),
 L("“说好啊，找路不一定能靠我。我经常迷路。”","“Fair warning: I get lost a lot.”","「道案内は期待しないでね。よく迷うから」"),
 L("“我总想给走过的地方留个小纪念。”","“I like a little souvenir from places I visit.”","「行った場所の小さな記念が好き」"),
 L("“我总忍不住把好看的东西拍下来。”","“I can't resist photographing pretty things.”","「きれいなものはつい写真に撮っちゃう」"),
 L("“我习惯先看一下日历，不然心里没底。”","“I like checking the calendar first.”","「先にカレンダーを見るのが習慣なんだ」"),
 L("“出门总有一种忘了东西的感觉。”","“I always feel like I've forgotten something.”","「出かける時、いつも何か忘れた気がする」")
];
function missesMeeting(s){
 const st=s.story;if(st.choices[25]===undefined||st.unresolved.length<3)return false;
 if(!s.cfg.finale270)return seed(s,991)%3===0;
 const [u,a,v,t]=s.stats,z=s.psych26.stability;
 const chance=Math.max(.08,Math.min(.70,.12+(v-35)*.009+(45-t)*.005+(45-z)*.004));
 return t<65&&(seed(s,991)%1000)/1000<chance;
}
const DREAM_DETAILS=[{"wish":["以后开一家自己的小店","open a little shop of my own someday","いつか自分の小さなお店を開きたい"],"step":["周末去看看附近的店铺，顺便了解一下租金","visit a few local shops this weekend and look into rent","週末に近くのお店を見て、家賃も調べてみる"],"help":["帮你看看店铺的信息","look at shop listings with you","お店の物件情報を一緒に見る"]},{"wish":["办一次自己的作品展","put on an exhibition of my work","自分の作品展を開きたい"],"step":["周末整理几幅作品，再找找可以展出的地方","sort through a few pieces this weekend and look for a venue","週末に作品を整理して、展示できる場所を探す"],"help":["帮你看看作品怎么布置","help you think about how to display your work","作品の並べ方を一緒に考える"]},{"wish":["去很多没去过的地方旅行","travel to places I've never been","まだ行ったことのない場所をたくさん旅したい"],"step":["周末先查几个想去的地方，看看假期和预算够不够","look up a few destinations this weekend and see what my time and budget allow","週末に行きたい場所を調べて、休みや予算を確認する"],"help":["帮你看看路线和预算","look at routes and budgets with you","ルートや予算を一緒に調べる"]},{"wish":["学一项一直想学的新技能","learn a skill I've always wanted to try","前から興味のあったことを習いたい"],"step":["周末去体验一节课，看看自己是不是真的喜欢","try an introductory class this weekend and see if I enjoy it","週末に体験レッスンに行って、自分に合うか確かめる"],"help":["帮你看看附近的课程","look for classes with you","近くの講座を一緒に探す"]},{"wish":["写一本属于自己的书","write a book of my own","自分の本を書きたい"],"step":["周末先整理笔记，试着写一个开头","sort my notes this weekend and try writing an opening","週末にメモを整理して、書き出しを考える"],"help":["等你愿意时帮你读读初稿","read a draft when you feel ready to share it","よければ書きかけの原稿を読ませてもらう"]}];
function scene(s,d=s.day){
 const st=s.story;if(!st)return null;
 if(s.history[d]?.narrativeScene)return s.history[d].narrativeScene;
 const base=s.moments[d]?V25_WEEKLY[s.moments[d].id]:V25_DAILY[d];if(!base)return null;
 let body=base.body.slice(),choices=base.choices.map(x=>[x[0],x[1].slice(),x[2].slice()]);
 if(d===2)choices[2][2]=join(choices[2][2],quote(L("恋人说，自己很喜欢%s。","Your partner says they especially like %s.","恋人は「%s」が特に好きだと話す。"),traits[4][st.traits[4]]));
 if(d===4)choices[1][2]=join(choices[1][2],quote(L("“我最近特别喜欢%s。”","“Lately I've really enjoyed %s.”","「最近は%sが特に好き」"),traits[1][st.traits[1]]));
 if(d===5)body=join(body,rain[st.traits[0]]);
 if(d===7){
  if(s.cfg.context272){
   body=L("工坊的师傅取出你们上次画好的灯纸。今天要把它糊在竹条扎成的骨架上。{p}一手拿着卷尺，一手扶住快散开的竹条。“桌子在那头。能帮我把材料搬过去吗？我想先把尺寸量好。”","The workshop keeper brings out the paper you painted on your first date. Today you’ll fit it over a bamboo frame. {p} balances loose strips in one hand and a tape measure in the other. “Could you help me get these over to the bench? I’d like to take the measurements first.”","工房の人が初デートで絵を描いた紙を出してくれた。今日は竹ひごで骨組みを作り、紙を貼る。{p}は片手に巻き尺を持ち、もう片方の手で竹ひごを押さえている。「向こうの作業台まで運ぶの、手伝ってくれる？　先に寸法を測りたいんだ」");
   if(st.choices[1]===0)body=join(L("公交车又堵在桥上了。这回，{p}在你出门前就发来消息。你慢慢吃完早饭，到工坊时，{p}也刚到。","The bus gets stuck again, but this time {p} texts before you leave. You finish breakfast at leisure and arrive at the workshop together.","また橋の上でバスが渋滞した。今度は家を出る前に{p}から連絡が来た。ゆっくり朝ご飯を食べて工房へ行くと、ちょうど{p}も着いたところだった。"),body);
  }else body=join(body,L("竹条和纸需要一起搬到桌上。{p}点点头：“你愿意搭把手吗？”","The bamboo and paper need moving. {p} nods. “Would you lend a hand?”","竹ひごと紙を机に運ぶ必要がある。{p}がうなずく。「少し手伝ってくれる？」"));
  choices=[
   ["little",L("我先递材料，你来做。","I'll pass the materials; you do the work.","材料を渡すね。作業は任せる。"),L("{p}接过材料，继续量尺寸。","{p} takes the materials and keeps measuring.","材料を受け取り、寸法を測り続ける。")],
   ["medium",L("我们各做一半，试试看。","Let's each do half.","半分ずつやってみよう。"),L("你们各拿一段竹条，对了几次位置。","You each take a bamboo strip and align them a few times.","竹ひごを一本ずつ持ち、何度か位置を合わせる。")],
   ["full",L("如果你愿意，我负责搬材料，你专心制作。","If you like, I'll move the materials while you make it.","よければ材料は運ぶよ。制作に集中して。"),L("{p}点头，把需要搬的材料指给你看。","{p} agrees and shows you which materials to move.","うなずき、運ぶ材料を指さす。")],
   ["growth",L("你教我怎么量尺寸吧。","Show me how to measure it.","測り方を教えて。"),L("{p}拿起尺子，慢慢示范。","{p} picks up the ruler and demonstrates.","定規を手に取り、ゆっくり教える。")]
  ];
 }
 if(d===13&&Story15.compact(s.cfg)){
  choices=choices.map(x=>[x[0],x[1],join(x[2],L("傍晚，你们提着灯挤进沿河的人群。点亮的那一刻，补上去的星星比旁边的鱼鳞还亮。","At dusk you carry the lantern into the festival crowd. When you switch it on, the little star shines brighter than the scales around it.","夕方、魚灯を手にお祭りの人波に入った。明かりをともすと、繕った星が隣のうろこより明るく輝いた。"))]);
 }
 if(d===22){
  const birthday=st.traits[2]===5?0:s.load>=75&&seed(s,544)%3===0?2:seed(s,544)%3;
  if(birthday===0)body=L("今天是你的生日。{p}提着一小袋点心出现：“我记得呢。想一起吃，还是留着明天？”","It's your birthday. {p} arrives with treats. “I remembered. Share them now or save them for tomorrow?”","誕生日。{p}がお菓子を持ってくる。「覚えてたよ。今食べる？明日にする？」");
  if(birthday===2){body=L("到了傍晚，{p}才想起今天是你的生日，发来一条消息：“对不起，今天过得太乱了。你愿意告诉我想怎么过吗？”","By evening, {p} remembers your birthday and texts. “Sorry, today got chaotic. How would you like to celebrate?”","夕方になって誕生日を思い出し、連絡が来る。「ごめん、今日はばたばたしてた。どう過ごしたいか聞いてもいい？」");choices[0]=["repair",L("我有些失落，不过现在一起吃顿饭也好。","I'm disappointed, but dinner together would still be nice.","少し寂しかったけど、今からご飯でもいいよ。"),L("{p}认真道歉，问你想吃什么。","{p} apologizes and asks what you'd like to eat.","きちんと謝り、何を食べたいか聞く。")];}
 }
 if(d===6&&st.unresolved.includes(1))body=join(body,L("“那天迟到的事，我想再讲讲。”","“I'd like to talk again about the day I was late.”","「遅刻した日のこと、もう一度話したい」"));

 if(d===25)choices=choices.map(x=>[x[0],x[1],join(x[2],L("公交车快到站时，{p}约你明天下午三点在河边长椅见面。你把时间记在手心里。","As the bus approaches, {p} suggests meeting at the riverside bench tomorrow at three. You jot the time on your palm.","バスが来る直前、{p}と明日の午後三時に川辺のベンチで会う約束をした。手のひらに時間をメモした。"))]);
 if(d===7&&st.choices[1]===0&&!s.cfg.finale270)body=join(body,L("来工坊前收到消息：公交车堵了，可能晚十分钟。这次提前告诉你啦。","Before the workshop, a text: traffic again, ten minutes late. Telling you early this time!","工房に来る前に連絡が来た。渋滞で十分遅れる。今回は早めに伝えるね。"));
 if(d===15&&st.choices[1]===0)body=join(body,L("“上次答应过你，有变化要早点说。”","“I promised to tell you early if things change.”","「変更があったら早く言うって約束したもんね」"));
 if(d===15&&st.choices[1]===2)body=join(body,L("“你先别生气，我确认了就告诉你。”","“Please don't be angry. I'll tell you once I know.”","「怒らないで。分かったら伝えるね」"));
 if(d===9&&st.food!==null)body=join(body,st.food===2?L("“你上次说更喜欢热汤，我就记住了。”","“You said you preferred soup. I remembered.”","「スープのほうが好きって言ってたから覚えてた」"):L("袋子里还放着一小盒草莓。","A small box of strawberries is in the bag too.","袋には小さないちごのパックも入っていた。"));

 if(d===18){
  const plan=DREAM_DETAILS[st.traits[3]],w=plan.wish,z=plan.step;
  body=L("下午，咖啡馆里只剩你们这一桌。{p}把随身带的笔记本推了过来。那一页改了好几遍，只有最上面一行没动过。“我一直想"+w[0]+"。这回我想先试试，打算"+z[0]+"。你觉得呢？”","The café has emptied out. {p} slides a notebook across the table. Every line but the first has been rewritten. “I’ve always wanted to "+w[1]+". I think I’ll start small and "+z[1]+". What do you think?”","午後のカフェで、{p}がノートをこちらに寄せた。何度も書き直した跡があるのに、一行目だけはそのままだ。「ずっと"+w[2]+"と思ってたんだ。まずは"+z[2]+"つもり。どう思う？」");
  choices=[
   ["growth",L("这一行你都没改过。最初怎么会有这个念头的？","You kept that first line. What gave you the idea?","最初の一行はずっと同じだね。きっかけは何だったの？"),L("{p}往前翻了几页，指给你看一张贴得歪歪扭扭的旧便签。“那会儿只敢写这么一小张。现在都写了半本了。”","{p} flips back to a crooked sticky note. “That was all I dared write at first. Now I’ve filled half a notebook.”","{p}が前のページに斜めに貼った付箋を指さした。「最初はここに書くのが精いっぱいだったのに、もう半分も埋まったよ」")],
   ["esteem",L("连第一步都想好了。周末就去试试吧，我想听听后续。","You’ve figured out a first step. Give it a go this weekend. I’d love to hear how it goes.","最初の一歩まで考えたんだね。週末に試してみたら？　どうだったか聞きたいな。"),L("{p}拿起笔，在那行字旁边添了个小方框。“等做完第一件事，我就来打个勾。”","{p} draws a tiny box beside the line. “I’ll check it off when I’ve taken the first step.”","{p}がその一行の横に小さな四角を描いた。「最初の一つができたら、ここにチェックを入れるんだ」")],
   ["soft",L("挺好的。不用一下子把所有事情都定下来，按你喜欢的节奏来。","That sounds nice. You don't need to work everything out now; take it at your own pace.","いいと思う。全部今決めなくてもいいし、自分のペースでやってみてね。"),L("{p}合上笔记本。 “嗯，先把第一步做好就行。谢谢你听我说。”","{p} closes the notebook. “Right, I can just focus on the first step. Thanks for listening.”","{p}はノートを閉じた。「うん、まず一歩だね。聞いてくれてありがとう」")]
  ];
 }
 if(d===20){
  const plan=DREAM_DETAILS[st.traits[3]],w=plan.wish,z=plan.step,help=plan.help,seen=Number.isInteger(st.choices[18]),route=s.moments[d]?.route??3;
  const lead=seen?L("你们又坐到咖啡馆靠窗的那张桌子旁。{p}翻到上次给你看的那一页，把周末的日历摆在旁边。","Back at the window table, {p} opens the notebook to the page you saw last time and puts a weekend calendar beside it.","またカフェの窓際の席に座った。{p}はこの前のページを開き、隣に週末の予定表を置いた。"):L("你们在咖啡馆商量周末的安排。{p}打开笔记本，说有件一直想做的事。","Over coffee you compare weekend plans. {p} opens a notebook to show you a personal project.","カフェで週末の相談をしていると、{p}がノートを開き、前からやりたかったことがあると話した。");
  const lines=[
   L("我想"+z[0]+"，可能会占掉半天。不过周末本来还想跟你见面，我有点拿不准。你怎么想？","I'd like to "+z[1]+". It might take half a day, and I'd also hoped to see you this weekend. What do you think?",""+z[2]+"ことにしたいんだけど、半日くらいかかりそう。週末は会いたい気持ちもあるし、どうしようかな。どう思う？"),
   L("我的愿望是"+w[0]+"，想先"+z[0]+"。不过我怕你会觉得我不愿意陪你。","I really want to "+w[1]+", so I'd like to "+z[1]+". I'm worried you might think I don't want to spend time with you.",""+w[2]+"から、"+z[2]+"つもり。でも、一緒にいたくないって思われないか心配なんだ。"),
   L("我想"+z[0]+"。具体要多久我还没弄清楚，不太想现在就把时间都定死。","I'd like to "+z[1]+". I'm not sure how long it will take and don't want to lock in every plan yet.",""+z[2]+"つもり。どのくらい時間がかかるか分からないから、今全部決めるのはちょっと待ちたいな。"),
   L("我想"+z[0]+"，大概会花半天。你也可以安排自己的事。我们剩下的时间怎么过比较好？","I'd like to "+z[1]+". It'll probably take half a day. You can make your own plans too. How should we spend the rest of the time?",""+z[2]+"つもりで、半日くらいかかりそう。そっちも自分の予定を入れていいよ。残りの時間はどう過ごそうか？")
  ];
  body=join(lead,lines[route].map((x,i)=>["“"+x+"”","“"+x+"”","「"+x+"」"][i]));
  if(route===0)choices=[
   ["repair",L("那我们先看看日历吧。你忙自己的事，剩下的时间我们再约。","Let's check our calendars. You can do your thing and we'll plan around it.","カレンダーを見よう。自分の予定を入れて、空いた時間に会おう。"),L("你们各自打开日历，约好周日傍晚见面。{p}明显轻松了一些。","You open your calendars and settle on Sunday evening. {p} looks more relaxed.","カレンダーを開いて日曜の夕方に会うことにした。{p}は少しほっとした様子。")],
   ["growth",L("去吧，我正好也有自己的事要做。等你忙完，咱们再聊聊？","Go for it! I'll make my own plans and hear how it went afterward.","やってみたいなら行っておいで。私も自分の予定を入れるね。あとで話を聞かせて。"),L("{p}笑着说：“好，那我先去看看。晚上联系你。”","{p} smiles. “Okay, I'll give it a try and text you that evening.”","{p}は笑った。「うん、まずやってみる。夜に連絡するね」")],
   ["pressure",L("好不容易才有周末，你就不能先把时间留给我吗？","We finally have a weekend. Can't you put me first this time?","せっかくの週末なのに、私との時間を優先してくれないの？"),L("{p}沉默片刻，没有继续讨论自己的安排。","{p} falls silent and stops discussing their plans.","{p}は黙り込み、自分の予定について話すのをやめた。")]
  ];
  if(route===1)choices=[
   ["esteem",L("你这么认真地准备，当然值得试试。忙自己的事不代表你不喜欢我。","You've put real thought into this. It's worth trying. Having your own plans doesn't mean you don't care about me.","ちゃんと考えてるんだから、試してみたらいいよ。自分の予定があるからって、気持ちがなくなるわけじゃないし。"),L("{p}松了口气：“那我就先试一次，回来跟你讲。”","{p} exhales. “Then I'll try it and tell you about it afterward.”","{p}はほっとした。「じゃあ一度やってみて、あとで話すね」")],
   ["repair",L("我也会想见你。我们找个都方便的时间吃顿饭，好不好？","I'll miss you too. Shall we find a time that works for dinner?","私も会いたいし、二人とも都合のいい時間にご飯でもどう？"),L("你们翻开日历，暂定周日晚上一起吃饭。","You look at your calendars and pencil in Sunday dinner.","カレンダーを見て、日曜の夕食を仮に決めた。")],
   ["soft",L("不用为了陪我勉强自己。你先考虑想怎么安排，我也看看自己的计划。","You don't need to force yourself to spend time with me. Think about what you'd like, and I'll check my plans too.","無理して私に合わせなくていいよ。どうしたいか考えてみて。私も予定を確認するね。"),L("{p}点点头，答应确定时间后告诉你。","{p} nods and agrees to let you know once the timing is clear.","{p}はうなずき、時間が決まったら知らせると言った。")]
  ];
  if(route===2)choices=[
   ["soft",L("好，等你确定了再联系。我先安排自己的周末。","Okay, text me once you know. I'll make my own weekend plans.","うん、決まったら連絡してね。私は先に自分の予定を入れるよ。"),L("{p}把计划记了下来：“谢谢，那我确定后告诉你。”","{p} notes the plan. “Thanks. I'll let you know once I have it sorted.”","{p}は予定をメモした。「ありがとう。決まったら知らせるね」")],
   ["growth",L("没问题。你准备先怎么做？我挺想听听的。","No problem. What are you going to try first? I'd love to hear.","いいよ。まず何から始めるつもり？ちょっと聞いてみたいな。"),L("{p}翻开笔记本，兴致勃勃地解释了自己的打算。","{p} opens the notebook and enthusiastically explains the plan.","{p}はノートを開き、楽しそうに計画を話した。")],
   ["repair",L("不用现在决定全部。不过能不能先约个大概的见面时间？","We don't need to decide everything now, but could we pencil in a time to meet?","全部今決めなくていいけど、会う時間だけざっくり決めない？"),L("你们暂定周日晚上，约好有变化再联系。","You pencil in Sunday evening and agree to update each other if plans change.","日曜の夜を仮に決め、変更があれば連絡することにした。")]
  ];
  if(route===3)choices=[
   ["growth",L("好呀！白天各做自己的事，晚上见面再聊聊今天过得怎么样。","Sounds good! Let's do our own things during the day and catch up in the evening.","いいね！昼はそれぞれ好きなことをして、夜に会って一日の話をしよう。"),L("{p}笑了：“好，那我们晚上见。我也想听听你今天做了什么。”","{p} smiles. “Great, see you in the evening. I'd like to hear about your day too.”","{p}は笑った。「じゃあ夜に会おう。そっちの一日の話も聞きたいな」")],
   ["depend",L("可以啊。如果你需要，我也可以"+help[0]+"。不过你自己决定就好。","Sure. If you'd like, I can "+help[1]+". It's your decision, though.","いいよ。必要なら"+help[2]+"よ。どうするかは自分で決めてね。"),L("{p}说：“谢谢，我先自己试试。需要帮忙的时候再找你。”","{p} says, “Thanks. I'll try on my own first and ask if I need help.”","{p}は言った。「ありがとう。まず自分でやってみて、困ったら頼むね」")],
   ["date",L("那我们周末留一个晚上一起吃饭吧。白天你就安心去做自己的事。","Let's keep one evening for dinner together. You can focus on your own plans during the day.","じゃあ週末の夜、一緒にご飯を食べよう。昼は自分の予定を楽しんでね。"),L("你在日历上圈出周日晚上，{p}在圆圈里画了两双筷子。","You agree on Sunday dinner at a restaurant and make your own plans for the rest of the weekend.","日曜の夜にお店でご飯を食べることにして、残りはそれぞれの予定を入れた。")]
  ];
 }


 if(d===20&&st.unresolved.includes(11)){
  body=join(body,L("{p}用指尖点了点日历上的空白处。“上回我想一个人看书，咱俩都不太高兴。我想留点时间做自己的事，也想见你。这两件事能不能都安排上？”","Talking about the weekend reminds {p} of your disagreement about time alone. “Last time I wanted some time to myself, we didn't quite talk it through. Can we work it out today?”","週末の予定を話していると、{p}は一人の時間をめぐるすれ違いを思い出す。「この前一人でいたいって言った時、ちゃんと話せなかったね。今日相談してもいい？」"));
  choices=choices.map(x=>x[0]==="repair"?[x[0],L("上次我也有些着急。以后想独处就直接告诉我，我们再约都方便的时间。","I was a little tense last time too. Tell me directly when you need time alone, and we'll find a time that works for both of us.","この前は私も少し焦ってた。一人でいたい時は直接言ってね。二人とも都合のいい時間を決めよう。"),L("{p}说出自己想独处的原因，你也说出自己的顾虑。你们约好各自忙完后再联系。","{p} explains why they need time alone, and you share your concerns. You agree to check in when you're both free.","{p}が一人の時間がほしい理由を話し、あなたも気になることを伝えた。用事が済んだら連絡することにした。")]:x);
 }
 if(d===6&&st.unresolved.includes(1)){
  choices=choices.map(x=>x[0]==="repair"?[x[0],L("那天等得有点着急，语气也不太好。以后有变化我们提前说一声，好吗？","I was anxious waiting that day, and I didn't speak very kindly. Shall we let each other know early when plans change?","あの日は待っていて焦って、言い方もよくなかった。これから予定が変わる時は早めに伝え合わない？"),L("{p}解释那天堵车的经过，你也说出等待时的不安。你们约定以后来不及赴约时先发消息。","{p} explains the traffic delay, and you describe how the wait felt. You agree to text when a meeting time might change.","{p}が渋滞の事情を話し、あなたも待っている時の不安を伝えた。遅れそうな時は先に連絡することにした。")]:x);
 }

 if(d===19)body=join(body,habitLines[st.traits[2]]);
 if(d===19&&st.interest==="photo")body=join(body,L("“我看到一个摄影展，想起你说想拍照。”","“I saw a photo exhibition and thought of you.”","「写真展を見つけて、撮影に行きたいって言ってたのを思い出した」"));
 if(d===19&&s.load>=65)body=join(body,L("“不过这几天好像都有点累，也可以不出门。”","“We've both been busy; staying in is fine too.”","「最近ちょっと疲れてるし、出かけなくてもいいよ」"));
 if(d===23&&st.choices[17]===0)body=join(body,L("你打开纸袋，里面是一个简洁的挂饰。","You open the bag and find a simple charm.","袋を開けると、シンプルな飾りが入っている。"));
 if(d===23&&st.choices[17]!==0)body=join(body,L("你打开纸袋，发现一枚小鱼形状的书签。","You open the bag and find a fish-shaped bookmark.","袋を開けると、魚の形のしおりが入っている。"));
 if(d===26&&!missesMeeting(s)){
  body=L("手心里的字已经蹭花了。三点整，你在长椅上坐下，{p}也到了。聊起昨天没电的手机，{p}给你看了一条写了一半的草稿。“我忙起来有时候连这一句都没发出去。下次我先说一声晚点回，你会不会放心一点？”","The ink on your palm has smudged. At three you both reach the bench. Talking about yesterday’s dead battery, {p} shows you a half-written draft. “Some days I get busy and even this goes unsent. Would it help if I sent a quick message saying I’ll reply later?”","手のひらのメモはもうにじんでいた。三時ちょうど、ベンチで落ち合った。昨日の充電切れの話から、{p}が書きかけのメッセージを見せてくれた。「忙しいとこの一言も送れないことがあって。先に、あとで返すねって送ったら少し安心できる？」");
  choices=[
   ["repair",L("当然可以。我忙的时候也会提前告诉你，这样就不用互相猜了。","Of course. I'll do the same when I'm busy, so neither of us has to guess.","もちろん。私も忙しい時は先に伝えるね。お互いに推測しなくていいように。"),L("{p}点点头：“那我就先发一句，说晚点回复。等有空了再慢慢聊。”","{p} nods. “I'll send a quick note saying I'll reply later. Then we can talk when we're free.”","{p}がうなずいた。「じゃあ、あとで返すねって先に一言送る。時間ができたらゆっくり話そう」")],
   ["soft",L("可以啊，不过今天也别聊得太累了。我们边走边说吧。","Sure. Let's not make today too tiring, though. We can talk as we walk.","いいよ。でも今日は疲れすぎないように、歩きながら話そう。"),L("你们沿河慢慢散步，聊起各自什么时候比较方便回消息。","You stroll along the river and talk about when each of you is usually free to reply.","川沿いをゆっくり歩き、普段いつなら連絡しやすいか話した。")],
   ["withdraw",L("这种事有什么好谈的？你想回就回，不想回就算了。","What's there to discuss? Reply if you want, or don't.","そんなこと話してどうするの？返したければ返せばいいし。"),L("{p}把手机放回口袋：“嗯……那先不说了。”你们继续散步，却没有弄清楚彼此对联系的期待。","{p} puts the phone away. “Okay… let's leave it.” You keep walking without clarifying what each of you expects about staying in touch.","{p}がスマホをしまった。「うん……じゃあいいや」散歩は続けたが、連絡についてのお互いの希望は分からないままだ。")]
  ];
 }
 const missed=d===26&&missesMeeting(s);if(missed){body=["三点已经过去半个多小时。河边的长椅上只有你一个人。你刚准备回家，手机终于亮了：{p}发来消息，说临时有事走不开，刚才也没顾上联系你。你盯着屏幕，想了想该怎么回复。","It's over half an hour past three. You're alone on the riverside bench. Just as you're about to head home, your phone lights up: {p} messages to say something came up and they couldn't get away or let you know earlier. You look at the screen and consider your reply.","三時を三十分以上過ぎても、川辺のベンチにはあなただけ。帰ろうとした時、スマホが光った。{p}から、急用で抜けられず連絡もできなかったとメッセージが届く。画面を見つめ、返事を考える。"];choices=[["repair",["我等了很久，确实有些难过。你先处理事情，等我们都有空，再聊聊以后怎么联系。","I've been waiting a long time, and I'm hurt. Take care of what came up, and let's talk about staying in touch when we're both free.","ずっと待っていて、正直少し悲しかった。先に用事を済ませて、落ち着いたら今後の連絡について話そう。"],["{p}回了一条道歉的消息。你没有继续等在河边，而是收好东西回家。你们约好之后再谈。","{p} texts an apology. You pack up and head home instead of waiting by the river. You agree to talk later.","{p}から謝罪のメッセージが届く。あなたは川辺で待ち続けず、帰宅した。後で話す約束をした。"]],["soft",["知道了。我今天先回家，晚点再联系吧。","Okay. I'll head home for today. Let's talk later.","分かった。今日は帰るね。また後で連絡しよう。"],["你沿河走回家，给彼此留了一些时间。","You walk home along the river, giving both of you some time.","川沿いを歩いて帰り、ふたりに少し時間を作った。"]],["withdraw",["算了，我不想再等了。今天先这样吧。","Forget it. I'm not waiting any longer. Let's leave it for today.","もういいよ。これ以上待たない。今日はここまでにしよう。"],["你关上聊天框，独自离开河边。迟到和没收到消息的事情，今天还没有谈清楚。","You close the chat and leave the river alone. The missed meeting and lack of a message remain unresolved.","チャットを閉じ、一人で川辺を離れた。待ち合わせと連絡のことは、まだ話し合えていない。"]]];}
 if(d===27&&st.unresolved.length){const topic=st.unresolved.at(-1);if(s.cfg.context272&&s.episodes[topic]?.id==="jealousy"&&s.episodes[topic].i===2){body=join(body,L("恋人提起之前在咖啡馆看到的那条消息：“那天我们都不太舒服。我愿意解释那位朋友的事，也想听听你在意的是什么。”","Your partner brings up the café notification: “Neither of us felt good that day. I can explain about that friend, and I would like to hear what bothered you.”","恋人がカフェで見た通知について切り出す。「あの日はお互い気まずかったね。あの友達のことを説明したいし、何が気になったかも聞きたい」"));}else if(topics[topic])body=join(body,quote(L("“还有，关于%s，我一直想听听你当时是怎么想的。”","“I still remember %s. We never finished talking about it.”","「%sのこと、まだ話し終えてなかったね」"),topics[topic]));}
 if(s.cfg.context272&&d===27&&s.episodes[st.unresolved.at(-1)]?.id==="jealousy"&&s.episodes[st.unresolved.at(-1)].i===2){choices=choices.map(x=>x[0]==="repair"?["repair",L("那天我不该逼你给我看手机。能讲讲那条消息吗？我也想说说我在意的事。","I was too quick to react that day. Let's talk about the message and the boundaries we each need.","あの日は焦っていた。あの通知について話して、お互いの境界線を考えよう。"),L("{p}说，那是一起筹备活动的同学，前一天两个人留下来核对流程。你们约好，有疑问可以问彼此，手机里的私人消息由各自保管。","Your partner explains it was a friend preparing an event. You discuss your concerns and agree to talk first rather than inspect phones.","恋人はイベントの準備を一緒にした友達だと説明した。互いの気になることを話し、スマホの確認ではなく先に対話することにした。")]:x);}
 if(d===23){choices[2][1]=L("谢谢你！先坐下来聊会儿吧。","Thank you! Let's sit and talk for a bit.","ありがとう！まず座って少し話そう。");choices[2][2]=L("你把礼物收好，两个人坐下来聊起今天的事情。","You put the gift away safely and sit down to talk about your day.","贈り物をしまい、二人で今日のことを話し始めた。");}
 if(d===23&&st.food===1)body=join(body,L("纸袋旁还放着一小盒草莓。","A little box of strawberries sits beside the bag.","紙袋の隣に小さないちごの箱もある。"));

 if(d===27&&st.unresolved.length){const topic=st.unresolved.at(-1);if(topics[topic]&&s.episodes[topic]?.id!=="jealousy"){const subject=topics[topic];choices=choices.map(x=>x[0]==="repair"?[x[0],L("好，那就先把"+subject[0]+"的事说清楚。我先听你的想法，也告诉你我的感受。","Okay, let's talk about "+subject[1]+" first. I'll listen and then share how I felt.","うん、まず"+subject[2]+"のことを話そう。話を聞いてから私の気持ちも伝えるね。"),L("你们重新谈起"+subject[0]+"。这次，轮到一个人说话时，另一个人没有急着打断。","You revisit "+subject[1]+", listen to each other's explanations and discuss what to do in similar situations next time.",""+subject[2]+"について改めて話し、お互いの説明を最後まで聞いて、次に似たことがあったらどうするか相談した。")]:x);}}

 if(d===29&&st.missed>0&&st.unresolved.length>=3&&s.stats[3]<55&&(!s.cfg.finale270?seed(s,992)%2===0:(seed(s,992)%1000)/1000<Math.max(.08,Math.min(.75,.20+(s.stats[2]-35)*.009+(45-s.psych26.stability)*.004)))){
  body=L("你带着鱼灯来到告白的长椅。约定的时间过去了，手机仍然没有新消息。你决定先写下自己的想法，不再替对方猜测。","You bring the lantern to the confession bench. The agreed time passes without a message. You decide to write down what you want, rather than guess for them.","魚灯を持って告白のベンチへ。約束の時間を過ぎても連絡はない。相手の気持ちを推測せず、自分の希望を書くことにした。");
  choices=[
   ["date",L("我发条消息确认情况，然后先回家。","I'll send a message to check what happened, then head home.","状況を確認するメッセージを送って、先に帰ろう。"),L("你发出消息，收好鱼灯，不再站在原地等待。","You send a message, pack the lantern and stop waiting at the bench.","メッセージを送り、魚灯をしまって、その場を離れた。")],
   ["growth",L("我本来想和你谈未来，但现在我得先照顾好自己。","I wanted to discuss our future, but right now I need to look after myself.","本当は将来の話をしたかったけど、今は自分を大事にしたい。"),L("你把想说的话写进手账，收好鱼灯。","You write your thoughts in your journal and pack the lantern.","言いたかったことを手帳に書き、魚灯をしまった。")],
   ["soft",L("我不想一直猜测了，先给自己一点时间。","I don't want to keep guessing. I'll take some time for myself.","もう推測し続けたくない。まず自分の時間を取ろう。"),L("你收好鱼灯，决定回去休息。","You pack the lantern and decide to go home and rest.","魚灯をしまい、帰って休むことにした。")]
  ];
  choices.push(["soft",L("我不想再等了，决定结束这段关系。","I won't wait any longer. I want to end this relationship.","もう待たない。恋人としては終わりにしたい。"),L("你把纸收进手账，起身离开。","You put the note in your journal and leave.","紙を手帳にしまい、立ち上がった。")]);return {title:base.title,body,choices,absent:true};
 }
 if(d===28)choices=choices.map((x,i)=>[x[0],x[1],join(x[2],i===0?L("你们把时间定在明天傍晚。","You confirm the time.","会う時間を確認した。"):L("临别时，你们约好明天傍晚去河边，还是当初告白的那张长椅。","Before parting, you agree to meet at the original confession bench tomorrow.","別れ際、明日最初に告白したベンチで会うことにした。"))]);
 if(d===29&&s.cfg.finale270){choices[1]=["growth",L("我想和你认真谈谈结婚的可能，你愿意吗？","I'd like to talk seriously about marriage. Would you?","結婚のことを真剣に話してみたい。どう思う？"),L("你在纸上写下了那两个字。{p}看了很久，伸手接过你的笔。","You share your wish and wait for your partner's answer.","自分の希望を伝え、恋人の答えを待つ。")];}
 if(d===29){choices.push(["soft",L("我想结束恋爱，认真道别。","I'd like to end the relationship and say goodbye properly.","恋人としては終わりにして、きちんと別れたい。"),L("你把写着决定的纸递过去。等{p}看完，你又亲口说了一遍。","You write down your decision without deciding your partner's feelings for them.","自分の決断を書き、相手の気持ちまで決めつけない。")]);}
 return {title:base.title,body,choices,missed,remote:missed};
}
function before(s,turn,sc){if(s.cfg.rules<10)return;return {sc,day:s.day,mode:turn[0],i:turn[1],aux:turn[2]};}
function after(s,ctx,entry){
 if(!ctx||!s.story)return;const st=s.story,{day:d,mode,i,aux}=ctx;
 if(mode===0){
  const h=s.history[d];h.narrativeScene=ctx.sc;st.choices[d]=i;
  const key=ctx.sc.choices[i][0],harm=key==="pressure"||key==="withdraw";
  const beforeUnresolved=st.unresolved.slice();
  if(harm){st.hurt++;add(st.unresolved,d);}
  // Resolve only a disagreement actually raised again in this scene.
  let repairTopic=d===6&&beforeUnresolved.includes(1)?1:d===20&&beforeUnresolved.includes(11)?11:d===27&&topics[beforeUnresolved.at(-1)]?beforeUnresolved.at(-1):null;
  if(d===15&&beforeUnresolved.includes(1)&&i===0)repairTopic=1;
  if(s.cfg.context272&&d===27&&s.episodes[beforeUnresolved.at(-1)]?.id==="jealousy"&&s.episodes[beforeUnresolved.at(-1)].i===2)repairTopic=beforeUnresolved.at(-1);
  if(key==="repair"&&repairTopic!==null){st.unresolved=st.unresolved.filter(x=>x!==repairTopic);add(st.repaired,repairTopic);}
  if(d===13&&s.moments[d]?.route===0&&key==="repair")add(st.repaired,13);
  if([2,11,20,27].includes(d)&&!harm&&key==="soft")st.space++;
  if([4,7,18,20].includes(d)&&!harm&&["growth","esteem","depend"].includes(key))st.growth++;
  if(d===0)add(st.collections,"lamp");
  if(d===1&&i===0){st.promises++;add(st.mem,"early-message");}
  if(d===2){if(i===2)known(st,4);if(i===0)add(st.collections,"handhold")}
  if(d===3){st.food=i===0?null:i;if(i!==0)add(st.mem,"food")}
  if(d===4&&i===1)known(st,1);
  if(d===5)known(st,0);
  if(d===7&&st.choices[1]===0)add(st.recalls,"early-message");
  if(d===10)add(st.collections,"sun");
  if(d===12){add(st.collections,"photo");if(i===2)st.interest="photo";}
  if(d===13){st.patched=true;add(st.collections,"patch");if(Story15.compact(s.cfg))add(st.collections,"festival");}
  if(d===14)add(st.collections,"festival");
  if(d===15&&st.choices[1]===0&&i!==2){st.promises++;add(st.recalls,"advance");}
  if(d===16)add(st.collections,"game");
  if(d===18)known(st,3);
  if(d===19)known(st,2);
  if(d===24)add(st.collections,"route17");
  if(d===26&&(s.cfg.finale270?!!ctx.sc.remote:st.choices[25]!==undefined&&beforeUnresolved.length>=3&&seed(s,991)%3===0))st.missed++;
  if(d===29){st.future=i;st.absent=!!ctx.sc.absent;}
 }
 if(mode===4&&i>=0&&s.dates[d]?.accepted){if(i>=8&&i<18)add(st.plans,i);else add(st.collections,"date-"+i);}
 if(mode===4&&i===-1&&typeof aux==="string"&&aux.startsWith("town:")){const id=aux.slice(5);if(validVisit(s,id,d)){const joined=(s.load<50&&seed(s,810+d)%3===0&&["cafe","bridge","bench","park","art","book","souvenir","noodle"].includes(id));st.visits.push({day:d,id,joined});entry.town=id;entry.joined=joined;if(id==="souvenir"){const items=["pig1","pig2","cat"];const item=items.find(x=>!st.collections.includes(x));if(item){add(st.collections,item);entry.souvenir=item;}}}}
 if(mode===4&&i===-1&&typeof aux==="string"&&aux.startsWith("initiative:")){let n=+aux.slice(11);if([0,1,2,3].includes(n)&&initiativeDay(d)){st.initiative.push({day:d,i:n});entry.initiative=n;if(n===0||n===2)add(st.collections,"initiative");if(n===1||n===3)st.space++;entry.initiativeTone=s.stats[1]>=65&&n!==0?"uncertain":s.load>=55&&n!==0?"relieved":"ordinary";}}
 if(mode===5&&s.cfg.finale270&&s.episodes[d]?.id==="jealousy"&&i===2){st.hurt++;add(st.unresolved,d);}
 if(mode===6&&i===2){st.hurt++;add(st.unresolved,d);}
 if(mode===6&&i===0&&st.unresolved.length&&s.dates[d]?.twist){/* a date-specific reply does not resolve an unrelated argument */}
 if(mode===1&&["chat","goodnight","journal","sleep"].includes(i)){entry.night=i;if(i==="journal"&&typeof aux==="string"&&aux.trim())st.journal.push({day:d,text:aux.slice(0,180)});}
}
const places=[
 ["bench",L("告白长椅","Confession bench","告白のベンチ"),110,190,L("你在长椅上坐了一会儿，想起第一次告白时的风。","You sit on the bench and remember the breeze during your confession.","ベンチに座り、告白した日の風を思い出す。")],
 ["bridge",L("石桥","Stone bridge","石橋"),335,180,L("桥下的水映着灯影。你拍了一张河面的照片。","Lights ripple below the bridge. You photograph the water.","橋の下に灯りが映る。川の写真を撮った。")],
 ["workshop",L("鱼灯工坊","Lantern workshop","魚灯工房"),120,60,L("工坊的窗边晾着彩纸。你挑了一小张留作书签。","Colored paper dries at the workshop window. You keep a little piece as a bookmark.","工房の窓辺に色紙が乾いている。一枚しおりにした。")],
 ["art",L("画铺","Art shop","画材店"),270,65,L("画铺展出新的水彩小画。你在橱窗前站了一会儿。","New watercolors fill the art-shop window. You linger.","画材店の窓に新しい水彩画。しばらく眺めた。")],
 ["cafe",L("咖啡馆","Café","カフェ"),470,65,L("咖啡馆新出了草莓蛋糕。你把菜单拍下来，留待下次一起吃。","The café has strawberry cake. You save a photo of the menu for next time.","新しいいちごケーキ。次のためにメニューを撮った。")],
 ["stage",L("小戏台","Little theatre","小さな劇場"),610,75,L("小戏台正在排练。你听了一小段走调的歌，忍不住笑。","A rehearsal is underway. An off-key song makes you smile.","劇場で稽古中。音の外れた歌に笑った。")],
 ["flower",L("花店","Florist","花屋"),100,290,L("店门口的小花开得很盛。你带走一张免费的花语卡。","Flowers bloom outside. You take a free flower-language card.","店先の花が満開。花言葉のカードを一枚もらった。")],
 ["book",L("书店","Bookshop","本屋"),245,300,L("旧书里夹着一片干花。你把它交给店员。","A dried flower lies in a used book. You return it to the clerk.","古本に押し花が挟まっていた。店員に渡した。")],
 ["game",L("游戏店","Game shop","ゲーム店"),435,300,L("橱窗里的新游戏有一只特别笨拙的鱼。你记下名字。","A new game in the window features a comically clumsy fish. You note its name.","新作ゲームに不器用な魚がいる。名前をメモした。")],
 ["noodle",L("面馆","Noodle shop","麺屋"),570,290,L("面馆的汤香飘到街上。你记下明天想吃的面。","Soup aromas drift outside. You note a noodle dish for tomorrow.","スープの香りが漂う。明日食べたい麺をメモする。")],
 ["souvenir",L("杂货铺","General store","雑貨屋"),710,300,L("柜台上摆着两只圆滚滚的小猪和一只不太高兴的猫。你挑了一件小纪念物。","Two round pigs and a rather grumpy cat sit on the counter. You choose a little souvenir.","丸い豚二匹と不機嫌そうな猫が並ぶ。一つ記念に選んだ。")],
 ["park",L("公园","Park","公園"),720,70,L("公园的树叶沙沙响。你在这里放空了十分钟。","Leaves rustle in the park. You take ten quiet minutes.","公園の葉がさわさわ鳴る。十分ぼんやりした。")],
 ["station",L("车站","Station","駅"),760,185,L("车站的旅游海报换了新的。你把想去的地方记进未来计划。","New travel posters hang at the station. You note ideas for the future.","駅の旅ポスターが新しくなった。いつか行きたい場所をメモした。")]
];
function validVisit(s,id,d=s.day){return places.some(p=>p[0]===id)&&!s.story.visits.some(v=>v.day===d)}
function initiativeDay(d){return [4,9,16,23,26].includes(d)}
const initiativeText=[
 L("“今晚有空吗？发现一家小店，想和你一起去。”","“Free tonight? Found a little shop I'd like to visit with you.”","「今夜空いてる？一緒に行きたい店を見つけた」"),
 L("“今天你看起来有点累，要不要一起吃点东西？”","“You look tired. Want to get something to eat?”","「今日は疲れてそう。何か食べに行く？」"),
 L("“我想玩一会儿游戏，你要加入吗？”","“I'm going to play a game. Want to join?”","「少しゲームするけど、一緒にどう？」"),
 L("“发现一个小礼物，想一起去挑吗？”","“Found a little gift. Want to choose one together?”","「小さな贈り物を見つけた。一緒に選ぶ？」"),
 L("“今天想沿河走走。一起吗？”","“I'd like a riverside walk today. Join me?”","「今日は川沿いを歩きたい。一緒に行く？」")
];
const initiativeChoices=[L("好啊，今天刚好有空。","Sure, I'm free today.","いいよ、今日は空いてる。"),L("今天想自己休息一下。","I'd like some time to rest alone.","今日は一人で休みたい。"),L("换个轻松一点的活动吧。","How about something a little easier?","もっと気楽なことにしよう。"),L("我已经有安排了，下次提前约。","I have plans. Let's arrange next time earlier.","予定があるから、次は早めに決めよう。")];
const initiativeReplies=[L("“太好了，那我们走吧。”","“Great, let's go.”","「よかった、行こう」"),L("“有点可惜，不过好好休息。改天见。”","“A little disappointing, but rest well. Another day.”","「少し残念だけど、ゆっくり休んで。また今度」"),L("“也行，我们选个轻松的。”","“Sure, let's pick something easy.”","「いいね、気楽なことにしよう」"),L("“好，下次我早点问。”","“Okay, I'll ask earlier next time.”","「うん、次は早めに聞くね」")];
const nightMessages={
 chat:L("“今天还有一件事想跟你说……不过明天再讲也来得及。晚安。”","“One more thing to tell you… but tomorrow is fine. Goodnight.”","「もう一つ話したいことがあるけど、明日でもいいね。おやすみ」"),
 goodnight:L("“没什么特别的事，就是想把今天最后一句话留给你。晚安。”","“Nothing special. Just wanted today's last words to be for you. Goodnight.”","「特別なことはないよ。今日の最後の言葉をあなたに。おやすみ」"),
 journal:L("你安静地坐了一会儿，留意此刻的心情和身体感受，不急着评判。然后写下：今天发生了什么？我有什么感受？我真正需要什么？最后合上手账。","You sit quietly and notice your feelings and bodily sensations without rushing to judge. You write: What happened today? What did I feel? What do I really need? Then you close the journal.","静かに座り、判断を急がず今の感情や身体の感覚に気づく。今日何があった？どう感じた？本当は何を望んでいた？ 手帳に書いて閉じた。"),
 sleep:L("你把手机调成静音，安心休息。","You silence your phone and rest.","スマホを消音にして休んだ。")
};
const initiativeFollow=[
 L("你们在小店看了看菜单，挑了一份两个人都没吃过的点心。","You browse the little shop and choose a snack neither has tried.","小さな店でメニューを見て、二人とも初めてのおやつを選ぶ。"),
 L("两个人分着吃一碗热汤，把今天的事留到以后再慢慢讲。","You share something warm and leave the day's story for later.","温かいものを分け、今日の話はあとでゆっくりする。"),
 L("你们又开了一局，最后谁也没记得刚才是谁赢了。","You play another round and forget who won the last one.","もう一戦して、さっき誰が勝ったか忘れてしまう。"),
 L("你们挑了一枚小鱼形状的书签，留作今天的纪念。","You choose a little fish bookmark to remember the day.","魚の形のしおりを今日の記念に選ぶ。"),
 L("你们沿着河岸慢慢走，直到路灯一盏盏亮起来。","You walk by the river as the streetlights come on.","川沿いをゆっくり歩き、街灯が一つずつともる。")
];
function initiativeLine(s){
 const j=[4,9,16,23,26].indexOf(s.day),st=s.story;
 if(j<0)return initiativeText[0];
 if(j===2&&st.traits[1]!==3){return quote(L("“有一点空，想一起看看%s相关的东西吗？”","“I have a little time. Want to look at something about %s together?”","「少し時間がある。%sに関するものを一緒に見ない？」"),traits[1][st.traits[1]]);}
 return initiativeText[j];
}
function initiativeResponse(s,b){
 const i=b.record.initiative,j=[4,9,16,23,26].indexOf(b.day);
 let msg=initiativeReplies[i];
 if(i!==0&&b.record.initiativeTone==="uncertain")msg=L("“有点可惜……那下次我们提前约，好吗？”","“That's a little disappointing… can we plan earlier next time?”","「少し残念……次は早めに約束してもいい？」");
 if(i!==0&&b.record.initiativeTone==="relieved")msg=L("“其实我也有点累，今天先轻松一点吧。”","“I'm actually a bit tired too. Let's keep today easy.”","「実は私も少し疲れてる。今日は気楽にしよう」");
 if(i===0&&j>=0)msg=join(msg,j===2&&s.story.traits[1]!==3?L("你们找了一些相关的资料，交换了各自感兴趣的内容。","You look up a few things and share what interests you.","関連するものを探し、興味のあることを話す。"):initiativeFollow[j]);
 if(i===2)msg=join(msg,L("你们改成了在河边走一小段。","You settle on a short walk by the river.","川辺を少し歩くことにした。"));
 return msg;
}
function bedtime(s,d,action){
 if(!["chat","goodnight"].includes(action))return nightMessages[action];
 if(s.story.unresolved.includes(d))return L("“今天有些话没说好。我们明天再聊吧。晚安。”","“Some things didn't come out right today. Let's talk tomorrow. Goodnight.”","「今日はうまく言えなかったね。明日また話そう。おやすみ」");
 if(d===12&&s.story.collections.includes("photo"))return L("“刚才翻了一遍照片。最丑的那张……不许删。晚安。”","“I just looked at the photos. Don't delete the ridiculous one. Goodnight.”","「写真を見返した。変な顔のやつ……消さないでね。おやすみ」");
 if(d===10)return L("“太阳和云，下次还要交换。晚安。”","“Let's swap sun and cloud again next time. Goodnight.”","「太陽と雲、また交換しよう。おやすみ」");
 return nightMessages[action];
}

const endings=[
 [L("明天也想见到你","See you tomorrow","明日も会いたい"),L("恋人笑着收好鱼灯：“明天一起吃早饭，怎么样？”你们约定了一个普通的早晨。","Your partner smiles, putting the lantern away. “Breakfast tomorrow?” You plan an ordinary morning.","魚灯をしまって笑う。「明日、一緒に朝ご飯はどう？」普通の朝を約束した。")],
 [L("世界很大，我们慢慢走","A world to explore","広い世界をゆっくり歩こう"),L("“你去做你想做的事。我也有好多想做的事。见面时再讲给对方听。”你们分别收好各自的计划。","“Do the things you want to do. I have plenty to try too. We'll tell each other when we meet.” You keep your own plans.","「したいことをしてね。私もたくさんある。会った時に話そう」それぞれの計画をしまう。")],
 [L("下一个三十年","The next thirty years","次の三十年"),L("恋人也写下了长远的愿望。你们决定慢慢商量共同生活，而不是仓促作出承诺。","Your partner writes a long-term wish too. You decide to plan a future together without rushing promises.","恋人も長い未来への願いを書く。約束を急がず、一緒の生活をゆっくり考える。")],
 [L("有裂痕的灯也会发光","A patched lantern still shines","傷のある灯りも光る"),L("恋人指着补过的地方：“你看，还是会亮的。”你们决定把没做好的事情继续慢慢做好。","Your partner points at the patch. “Look, it still shines.” You decide to keep working on what hasn't gone well.","補修した所を指す。「ほら、まだ光るよ」うまくいかなかったことも少しずつ直していく。")],
 [L("不必每时每刻在一起","Room for both","いつも一緒でなくても"),L("“今天想一个人看会儿书。明天想和你吃饭。”你们终于找到了适合自己的节奏。","“Today I'd like to read alone. Tomorrow, dinner with you.” You find a rhythm of your own.","「今日は一人で本を読む。明日は一緒にご飯」二人らしいペースを見つけた。")],
 [L("再给我们一点时间","A little more time","もう少し時間を"),L("“我还没想好，但想再试一试。”你们先约定下次谈话的时间，不急着给未来下结论。","“I'm not sure yet, but I'd like to try.” You agree on another conversation without deciding the whole future.","「まだ分からないけど、もう少し試したい」次に話す時間を決め、未来の結論を急がない。")],
 [L("谢谢你曾经喜欢我","Thank you for loving me","好きでいてくれてありがとう"),L("你们把各自的决定说完。恋人轻声说：“谢谢你。”离开时，鱼灯仍然亮着。","You both finish saying what you need. “Thank you,” your partner says softly. The lantern still glows as you leave.","お互いの決断を伝え終えた。「ありがとう」と静かに言う。帰り道も魚灯は光っていた。")],
 [L("近在咫尺，远在天边","So near, so far","近くて遠い"),L("你们仍然约定见面，但有些话留在纸上，没有读出来。下一次如何开口，还没有答案。","You still arrange to meet, but some words remain unread on paper. How to begin next time is still unanswered.","次に会う約束はしたが、紙に書いた言葉は読まれないまま。次はどう話すか、答えはまだない。")],
 [L("没能说完的那句话","Words left unfinished","言い切れなかった言葉"),L("那些反复出现、始终没谈完的事情终于让两个人停下脚步。你们决定不再继续这段关系。","The repeated unresolved problems finally make you stop. You decide not to continue the relationship.","何度も繰り返し、話し終えられなかったことに足を止めた。関係を続けないことにした。")],
 [L("那天，你没有来","The day you didn't come","来なかった日"),L("恋人没有出现，也没有回信。你在工坊取回自己的鱼灯，决定不再等下去。","Your partner never arrives or replies. You collect your lantern from the workshop and decide not to keep waiting.","恋人は来ず、返信もない。工房で自分の魚灯を受け取り、もう待たないことにした。")]
];
const sixEndings=[
 [L("明天也想见你","See you tomorrow","明日も会いたい"),L("{p}在你的纸上画了两杯奶茶，一杯少冰，一杯半糖。“还是图书馆门口那家，明天下课一起去？”你把纸对折，收进口袋。走到桥头，手背碰了碰，这回谁也没缩回去。","{p} draws two milk teas on your page, one with less ice and one half sweet. “Our place by the library after class tomorrow?” You fold the note into your pocket. At the bridge your hands brush. This time, neither of you pulls away.","{p}が紙にミルクティーを二つ描いた。氷少なめと甘さ控えめ。「明日の授業のあと、図書館前のいつものお店に行かない？」紙を畳んでポケットにしまった。橋で手が触れた。今度はどちらも手を引かなかった。")],
 [L("温柔的告别","A gentle goodbye","穏やかな別れ"),L("你们在长椅上坐到路灯亮起，终于把那句道别说完。{p}替你把灯放回盒子，轻轻说了声谢谢。到了岔路口，你们像从前下课那样挥了挥手，各自回家。","You sit until the streetlights come on and finish saying goodbye. {p} helps put the lantern back in its box and quietly thanks you. At the corner you wave, just as you used to after class, and go your separate ways.","街灯がつくまでベンチで話して、ようやくお別れを言えた。{p}は魚灯を箱に戻し、小さくありがとうと言った。分かれ道で、授業帰りの頃と同じように手を振り、それぞれの家に帰った。")],
 [L("下一个三十年 · 闪婚","The next thirty years","これからの三十年"),L("{p}在那两个字旁边写下一个大大的“好”，又抬起头，郑重地说了一遍。“我愿意。以后咱们住在哪儿，怎么过日子，我也想和你慢慢商量。”你们决定结婚。回去的路上，第一场讨论已经开始了。谁来做早饭？","Beside your question, {p} writes a great big YES. Then you hear it aloud. “Yes. Let’s figure out where to live and how to make a home together.” You decide to get married. On the walk home, the first negotiation begins. Who’s making breakfast?","{p}はあなたの言葉の横に大きく「うん」と書き、顔を上げた。「結婚しよう。住む場所も、毎日のことも、一緒に考えたい」結婚を決めたふたりが帰り道で最初に話し合ったのは、どちらが朝ご飯を作るかだった。")],
 [L("再给彼此一点时间","A little more time","もう少し時間を"),L("{p}把纸压在掌心。“我还是喜欢你。可要说以后怎么走，我现在还答不上来。”你们约好过几天再见，各自想想哪些事愿意继续，哪些地方需要改变。今天，先把灯一起送回去。","{p} holds the paper still. “I care about you. I just don’t have an answer about our future yet.” You agree to meet again in a few days, after thinking about what to keep and what to change. For now, you carry the lantern back together.","{p}が紙を手のひらで押さえた。「今も好きだよ。でも、これからのことはまだ答えが出ない」何を続けたいか、何を変えたいか。数日後にまた話す約束をして、今日は二人で魚灯を持ち帰った。")],
 [L("没能说完的那句话","What went unsaid","言い切れなかったこと"),L("话题又绕回了那些没谈拢的事。你还在解释上一句，{p}已经摇了摇头。两个人都停了下来。这次，你们决定分开。回去的路上，想起工坊里一起挑颜色的下午，你还是有点舍不得。","The old disagreements surface again. You’re still explaining when {p} shakes their head. You both stop. This time you decide to part. Walking home, you find yourself missing that afternoon choosing colors at the workshop.","話はまた、折り合いのつかなかったことに戻った。あなたがまだ説明しているうちに、{p}は首を振った。二人とも黙り、今度は別れることにした。帰り道、工房で一緒に色を選んだ午後がふと恋しくなった。")],
 [L("那天，你没有来","The empty bench","あの日、君は来なかった"),L("到家时，手机上还是没有新消息。你把鱼灯放到窗台，给它留了一盏小灯。那天写下的愿望曾经是真的。至于今天为什么没等到人，你决定先不替{p}猜了。","Back home, there’s still no message. You set the lantern on the windowsill. The wish inside was real when it was written. Tonight you let yourself stop guessing why {p} didn’t come.","家に帰っても、新しい連絡はなかった。窓辺に魚灯を置いた。あの日の願いは、あの時の本当の気持ち。今夜はもう、{p}が来なかった理由を一人で考え続けるのをやめた。")]
];
function ending(s){const st=s.story,[u,a,v,t]=s.stats;
 if(st.absent)return 9;
 if(st.future===3)return 6;
 const recent=st.unresolved.filter(d=>d>=15).length;
 if(st.hurt>=5&&recent>=3&&t<35)return 8;
 if(st.future===2||t<52||u<35)return t<26?6:5;
 if(st.unresolved.length>=3&&t<68)return 7;
 const trend=t-s.initial.satisfaction,partnerReady=t>=73&&u>=48&&st.unresolved.length<=1&&(a+v<=120||trend>=20);
 if(st.future===1&&partnerReady&&st.growth>=1)return 2;
 if(st.repaired.length>=1&&st.patched&&t>=52&&trend>=0)return 3;
 if(st.space>=3&&t>=58)return 4;
 if(st.growth>=3&&t>=58)return 1;
 if(st.space>=2&&t>=58)return 4;
 return 0;
}
return {traits,labels,secret,colors,motifs,motifNames,tails,defaultLamp,cleanLamp,init,scene,before,after,places,validVisit,initiativeDay,initiativeText,initiativeChoices,initiativeReplies,initiativeLine,initiativeResponse,nightMessages,bedtime,endings,sixEndings,ending};
})();
