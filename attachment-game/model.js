
/* V28: stable chapter IDs preserve 30-day legacy saves. */
const Story15=(()=>{
 const days=[0,1,2,6,7,11,13,15,18,20,25,26,27,28,29],episodes=[2,7,15,20,25],news=[1,11,18,26,28];
 const compact=c=>c?.short15===true;
 const order=c=>compact(c)?days:Array.from({length:30},(_,i)=>i);
 const number=(d,c)=>compact(c)?days.indexOf(d)+1:d+1;
 function calendar(luck,theory=false){const full=Psychology26.calendar(luck).filter(x=>x>=0),out=Array(30).fill(-1),picked=full.slice(0,5);if(theory){if(!picked.some(i=>[6,7,10,11].includes(i)))picked[4]=full.find(i=>[6,7,10,11].includes(i));if(!picked.some(i=>[0,1,2,3,4].includes(i)))picked[0]=full.find(i=>[0,1,2,3,4].includes(i));}news.forEach((d,i)=>out[d]=picked[i]);return out;}
 function copy(text,lang,c){
 if(!compact(c))return text;
 const pairs=lang===0?[
 ["第7、14、21、28天","第4、7、10、13天"],["第30天","第15天"],["第 30 天","第 15 天"],["30天","15天"],["三十天","十五天"],["10则小镇消息和10次生活插曲","5则小镇消息和5次生活插曲"],["恋爱之后的第一个月","恋爱之后的前十五天"],["恋爱的第一个月","恋爱的前十五天"],["你们的第一个月","你们的前十五天"],["一个月前","交往开始时"],["满一个月","满十五天"],["满月","十五天"],["快一个月了","快十五天了"],["这个月","这段时间"],["这一个月","这十五天"],["一个月","十五天"],["前两天","昨天"],["快一周了","有几天了"],["交往一周","交往几天"],["又一个星期过去了","又过了几天"],["一周回顾","第一次回顾"],["二周回顾","第二次回顾"],["三周回顾","第三次回顾"],["第三周","第三次回顾"],["四周回顾","第四次回顾"],["这星期最开心","这几天最开心"]
 ]:lang===1?[
 ["Days 7, 14, 21 and 28","Days 4, 7, 10 and 13"],["days 7, 14, 21 and 28","days 4, 7, 10 and 13"],["Day 30","Day 15"],["30 days","15 days"],["30 fictional days","15 fictional days"],["10 town news events and 10 life episodes","5 town news events and 5 life episodes"],["Your first 30 days together","Your first fifteen days together"],["Thirty days together","Fifteen days together"],["Your first month together","Your first fifteen days together"],["The first month together","The first fifteen days together"],["first month","first fifteen days"],["a month ago","when you started dating"],["a month","fifteen days"],["one month","fifteen days"],["One month","Fifteen days"],["this month","these days"],["This month","These days"],["another month","the days ahead"],["Your month in review","Your fifteen days in review"],["The month in retrospect","The story in retrospect"],["The month is coming","The story is coming"],["Two days ago","Yesterday"],["Nearly a week into dating","A few days into dating"],["A week in","A few days in"],["Another week has passed","A few more days have passed"],["Week one","First turning point"],["Week two","Second turning point"],["Week three","Third turning point"],["Week four","Fourth turning point"],["first week","first few days"]
 ]:[
 ["7・14・21・28日目","4・7・10・13日目"],["30日","15日"],["ニュース10件と生活の出来事10回","ニュース5件と生活の出来事5回"],["1か月","15日間"],["一か月前","付き合い始めた頃"],["一か月","15日間"],["一ヶ月","15日間"],["二日前","昨日"],["付き合ってもうすぐ一週間","付き合って数日"],["付き合って一週間","付き合って数日"],["また一週間が過ぎた","また数日が過ぎた"],["一週目","最初の節目"],["二週目","二度目の節目"],["三週目","三度目の節目"],["四週目","四度目の節目"],["今月、","この間、"],["今月の記念","今回の記念"]
 ];return pairs.reduce((v,[a,b])=>v.replaceAll(a,b),String(text));
 }
 return {days,episodes,news,compact,order,number,calendar,copy};
})();

// All constants are fictional balancing values. No scores are psychometric measures.
const Game = (() => {
  const levels=[[26,24],[62,29],[26,66],[59,61]];
  const clamp=x=>Math.max(0,Math.min(100,Math.round(x)));
  const base=([,a,v])=>Math.round(83-(a+v)*.31);
  const diff=(a,b)=>a.map((n,i)=>n-b[i]);
  const actions=["recall","imagine","notice","rest","promise","recallShare","imagineShare"];
  const load=[0,14,12,13,6,18,0,20,5,10,25,4,17,9,0,16,17,5,1,12,20,5,24,1,0,21,8,3,2,0];
  const effects={
    // Changes in felt security, satisfaction, load, evidence of competence, trust.
    growth:[3,2,5,2,0], depend:[6,4,-6,0,2],safe:[9,3,-3,0,0],
    soft:[3,3,-5,1,0],date:[5,6,1,0,0],repair:[5,5,-5,0,1],
    esteem:[5,4,1,0,0],reliable:[4,3,4,0,0],pressure:[-8,-5,8,-2,0], withdraw:[-6,-4,6,0,-2],clear:[7,5,-4,1,1],
    little:[1,2,-3,0,0],medium:[2,3,2,0,0],full:[5,4,18,0,0]
  };
  // One random bulletin in each window between milestones. The spread of topics is
  // guaranteed, but neither the order nor the variant depends on the couple.
  function calendar() {
    const days=Array(30).fill(-1), pool=[0,1,2,3,4,5];
    for(let i=0;i<6;i++){
      let kind=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
      days[[1,5,10,15,20,25][i]+Math.floor(Math.random()*4)]=2*kind+Math.floor(Math.random()*2);
    }
    return days;
  }
  const dates=[["看电影","Watch a movie","映画を観る","散场后，{p}还在讨论主角为何没有回头。你们在影院外交换感想。","After the credits, {p} wonders why the lead never looked back. You discuss the ending outside.","上映後、{p}と主人公が振り返らなかった理由を話した。","散场突然下雨，你们只有一把伞。","It starts raining. You have one umbrella.","映画館を出ると雨。傘は一本しかない。",7,1,1],["一起逛街","Go shopping","一緒に買い物","{p}试了一条围巾，又递给你另一条。你们为不同的审美笑了起来。","{p} tries a scarf and hands you another. You laugh at your different tastes.","{p}がマフラーを試着し、もう一本を渡す。好みの違いに笑い合った。","你们想去的店不同，已经快到关门时间了。","You want different shops, and closing time is near.","行きたい店が違う。もう閉店時間だ。",10,1,1],["一起吃饭","Share a meal","一緒に食事","热汤端上来，{p}记得你爱吃的菜。","Soup arrives. {p} remembers your favorite dish.","温かいスープが届く。{p}はあなたの好物を覚えていた。","菜迟迟没有上，{p}担心赶不上回家的车。","The food is late; {p} worries about the train.","料理が遅れ、{p}は帰りの電車を気にする。",5,0,1],["在家一起打游戏","Play games at home","家でゲーム","卡了三次的关卡终于通过，是{p}发现了捷径。你们击掌。","After three attempts, {p} finds a shortcut. You high-five.","三回失敗したステージを{p}が見つけた近道でクリア。ハイタッチした。","又一次失败，{p}放下手柄，说自己拖累了你。","After another loss, {p} puts down the controller, feeling like a burden.","また失敗して、{p}はコントローラーを置き、足を引っ張ったとつぶやく。",4,2,1],["短途旅行","Take a day trip","日帰り旅行","你们在湖边分吃饭团。走错路后，{p}打开地图带你找到车站。","You share a picnic. After a wrong turn, {p} navigates back to the station.","湖畔でおにぎりを分け合う。道を間違え、{p}が地図で駅まで案内した。","回程列车停运，你们必须一起找替代路线。","The return train is canceled. You need another route.","帰りの電車が運休し、別の帰り方を探す。",18,2,2],["云南旅行","Yunnan getaway","雲南旅行","你们商量假期和预算，把洱海日出、喜洲早餐写进旅行计划。","You compare budgets and holidays, planning sunrise over Erhai and breakfast in Xizhou.","休みと予算を確認し、洱海の朝日と喜洲の朝食を計画した。","预算超出预期，{p}担心答应了却做不到。","The budget is higher than expected. {p} worries about committing.","予算が想定を超え、{p}は約束を守れないかと心配する。",23,2,3],["江南旅行","Jiangnan getaway","江南旅行","你们把平江路早餐、百间楼夜色排进周末计划。{p}提醒不要安排太满。","You plan breakfast on Pingjiang Road and evening lights at Baijianlou. {p} suggests leaving time to wander.","平江路の朝食と百間楼の夜景を予定に入れる。{p}は詰め込みすぎないよう提案した。","两人想去的景点不同，{p}问能不能各自逛半天。","You want different sights. {p} asks about exploring separately for half a day.","行きたい場所が違い、{p}が半日別々に回ってもいいかと聞く。",21,2,3],["一起自习","Study together","一緒に自習","四十分钟后，{p}划掉最后一项待办，推来一张写着“休息五分钟”的纸条。","Forty minutes later, {p} checks off the last task and slides over a five-minute-break note.","40分後、{p}が最後の課題を終え、「5分休憩」と書いたメモを渡す。","{p}遇到难题，迟迟没有开口求助。","{p} gets stuck but hesitates to ask for help.","{p}は難問につまずき、なかなか助けを求められない。",3,3,0]],episodes=[["cold","今早发烧了","A fever this morning","朝の発熱","早上七点，{p}发来一张照片。体温计上显示着 38.1 ℃，照片下面又跟来一条消息。","At seven in the morning, {p} sends a photo of a thermometer reading 38.1 °C. A message follows.","朝7時、{p}から体温計の写真が届いた。表示は38.1℃。続けてメッセージが届く。","昨晚就有点发冷，早上起来还是难受。我们改天再见，好吗？","I had chills last night and I still feel awful. Can we meet another day?","夕べから寒気がして、朝になってもつらくて。会うの、別の日にしてもいいかな？",18],["boss","被当众批评","A difficult day","人前で注意された日","刚开完小组会，{p}就给你发来消息。汇报时，老师当着全组的面说，报告里的图让人看不懂。","{p} messages you after a group meeting. In front of everyone, the instructor said the chart in their presentation made no sense.","ゼミを終えた{p}から連絡が来た。発表中、みんなの前で先生に図が分かりにくいと言われたらしい。","那张图我改了三遍。连这个都做不好，我是不是挺差劲的？","I redid that chart three times. If I can’t even get that right, am I any good at this?","あの図、三回も直したのに。こんなこともできないなんて、向いてないのかな。",19],["parents","家里的争吵","An argument at home","家族の口論","{p}听见父母争吵，晚上独自坐在楼下。","After hearing their parents argue, {p} sits downstairs alone.","両親の口論を聞いた{p}は夜、家の前に座る。","我在楼上听得心里发慌，想在这儿坐一会儿。","Hearing them argue made me anxious. I’d like to sit here for a bit.","声を聞いていると落ち着かなくて。ここに少し座っていたいんだ。",20],["worktrip","临时的差事","A last-minute errand","急な用事","{p}临时出差，早班车出发，晚上才能回来。","{p} leaves early on a sudden work trip and returns late.","{p}は急な出張で朝早く出発し、夜に帰る。","今天回得晚，不用等我吃饭。","I’ll be late. Don’t wait for dinner.","今日は遅くなるから、夕食は待たなくていいよ。",14],["exam","考试倒计时","Exam countdown","試験まであと少し","{p}两天后要考试，笔记贴满便签，咖啡已经凉了。","{p}’s exam is in two days. Notes cover the desk, and the coffee has gone cold.","{p}の試験は二日後。机に付箋だらけのノート、冷めたコーヒー。","我好像还没复习完。","I don’t think I’m ready yet.","まだ勉強が終わってない気がする。",22],["achievement","等来的好消息","Good news at last","待っていた知らせ","校展的入选名单刚公布，{p}就给你发来一张截图。你放大一看，圈起来的正是那张改了好几个晚上的海报。","The campus exhibition list is out. {p} sends a screenshot with one entry circled. It’s the poster they spent so many evenings revising.","学内展の入選作が発表され、{p}からスクリーンショットが届いた。丸で囲んであるのは、何晩もかけて仕上げたあのポスターだ。","入选了！我刚才来回看了三遍，才敢发给你。","It got in! I checked three times before I dared send this.","入選したよ！ 信じられなくて、三回も確かめてから送ったんだ。",-8],["lost","找不到的钥匙","Missing keys","なくした鍵","你在楼下等{p}出门。门开了又关，过了一会儿，{p}探出头，手里还拎着翻空的包。","You’re waiting downstairs for {p}. The door opens, closes, then opens again. {p} peeks out holding an empty bag.","下で{p}を待っていると、玄関のドアが開いて、すぐ閉まった。しばらくして、空っぽの鞄を手に{p}が顔を出した。","钥匙找不到了。明明昨天还拿它开的门，怎么办？","I can’t find my keys. I used them to get in yesterday. Where could they be?","鍵がないんだ。昨日、確かにこれでドアを開けたのに。どうしよう。",12],["friend","久违的朋友","An old friend","久しぶりの友人","你们约好白天见面，正商量晚上要不要再去逛夜市。{p}接到一通电话。一个很久没见的老同学今晚路过小镇，想约顿饭。","You’re meeting today and considering a second outing to the night market. An old classmate calls {p}. They’re passing through tonight and would love to catch up over dinner.","昼に会う約束に加えて、夜市にも行こうかと相談していると、{p}に電話が来た。今夜、町を通りかかる昔の同級生が食事に誘ってきたそうだ。","我们毕业后就没见过了。我挺想去的，可咱们刚说到夜市……","We haven’t seen each other since graduation. I’d love to go, but we were just talking about the market…","卒業してから一度も会ってないんだ。行きたいけど、ちょうど夜市の話をしてたし……",8],["sleep","没睡好的早晨","After a sleepless night","眠れなかった翌朝","平时一到早上，{p}总会给你发几张路上拍的照片。今天等了好一会儿，才收到一条短消息。","Most mornings, {p} sends you photos from the walk into town. Today there’s a long wait, then just one short message.","いつも朝になると、{p}が道で撮った写真を何枚か送ってくれる。今朝はしばらくして、短いメッセージが一通だけ届いた。","昨晚翻来覆去睡不着，今天脑子有点转不动。","I tossed and turned all night. My brain’s running on empty today.","夕べは何度も寝返りを打って、眠れなかった。今日は頭が回らないよ。",16],["family","家人的电话","A family call","家族からの電話","你和{p}正挑晚上吃饭的地方，家里打来电话。挂断后，{p}把菜单放到了一边。","You and {p} are picking a place for dinner when a call comes in from home. After hanging up, {p} sets the menu aside.","ふたりで夕食のお店を探していると、{p}に家族から電話が来た。電話を切った{p}がメニューを脇に置く。","家里水管漏水，晚上得回去帮忙收拾。我怕赶不上晚饭了。","There’s a leak at home. I need to help clean up this evening and might miss dinner.","家で水漏れがあったって。夕方は片付けを手伝いに帰るから、夕食に間に合わないかも。",12]];
  const wallpaperEpisode=["wallpaper","锁屏里的你","You on my lock screen","ロック画面のきみ","你拿起手机看时间，屏幕一亮，{p}就凑了过来。你悄悄换上的锁屏照片里，{p}正被河边的风吹得睁不开眼，笑得特别开心。","You check the time and {p} leans in. Your lock screen is a picture of {p} by the river, laughing with eyes squeezed shut against the wind.","時間を見ようとスマホを手に取ると、{p}がのぞき込んだ。こっそりロック画面にしたのは、川辺で風に吹かれ、目を細めて笑う{p}の写真だ。","诶？这不是我吗？你什么时候换的？","Wait, is that me? When did you change it?","えっ、これ私？ いつ変えたの？",0];
  const careEpisode=["daycare","昨天过得怎么样？","How was your day?","昨日はどうだった？","昨晚你们各自忙着赶进度，没顾上细聊。今早，{p}先发来了消息。","You were both up against deadlines last night and barely had time to talk. This morning, {p} texts first.","昨夜はふたりとも締め切りに追われて、ゆっくり話せなかった。今朝は{p}から先に連絡が来た。","早呀，今天也要出门了吧？","Morning! Heading out again today?","おはよう。今日も出かけるんだよね？",0];
  const jealousyEpisode=["jealousy","屏幕上闪过的名字","A name on the screen","画面に浮かんだ名前","你们在咖啡馆等饮料。{p}放在桌上的手机亮了一下。一个陌生的名字下面写着 “昨天聊得真开心，下次还想单独见你♡”。你移开了视线，却没听清{p}刚刚说了什么。","While you wait for your drinks, a notification lights up {p}’s phone on the café table. An unfamiliar name, then “Loved talking yesterday. Let’s meet up again, just us ♡.” You look away and miss what {p} just said.","カフェで飲み物を待つ間、テーブルの上で{p}のスマホが光った。見覚えのない名前と「昨日は楽しかった。またふたりで会いたいな♡」の文字。目をそらしたものの、{p}の話が耳に入らなかった。","怎么突然不说话了？有什么事吗？","You’ve gone quiet. Is something up?","急に黙って、どうかした？",0];
  const tier=x=>Math.min(4,Math.max(0,Math.floor(x/20))),active=s=>s.cfg.rules>=3,solo=s=>s.cfg.rules>=5;
  function roll(s,salt){let x=(s.cfg.luck.reduce((a,b,i)=>(Math.imul(a,31)+b+i)>>>0,17)+Math.imul(s.day+1,2654435761)+Math.imul(salt+1,2246822519))>>>0;x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);return ((x^(x>>>16))>>>0)/4294967296}
  function episode(s){const pool=episodes.slice();if(s.cfg.rules>=11&&s.cfg.wallpaper267)pool.push(wallpaperEpisode);if(s.cfg.rules>=11&&s.cfg.care268)pool.push(careEpisode);if(s.cfg.rules>=11&&s.cfg.finale270)pool.push(jealousyEpisode);for(let i=pool.length-1;i>0;i--){const k=((s.cfg.luck[i]+100)*201+s.cfg.luck[29-i]+100)%(i+1);[pool[i],pool[k]]=[pool[k],pool[i]]}while(pool.length>10){const last=pool[pool.length-1][0]==="cold"?pool.length-2:pool.length-1;pool.splice(last,1);}if(s.cfg.restDay263){const j=pool.findIndex(e=>e[0]==="cold");if([4,6,9].includes(j))[pool[j],pool[1]]=[pool[1],pool[j]];}let item;if(Story15.compact(s.cfg)){const short=pool.slice(0,5);if(s.cfg.theory35&&!short.some(x=>x[0]==="daycare"))short[short[4]?.[0]==="cold"?3:4]=careEpisode;const cold=short.findIndex(x=>x[0]==="cold");if(cold>=0&&cold!==0&&cold!==2){const k=(s.cfg.luck[5]+100)%2===0?0:2;[short[cold],short[k]]=[short[k],short[cold]];}item=short[Story15.episodes.indexOf(s.day)]||short[0];}else item=pool[Math.floor(s.day/3)];if(s.cfg.context272&&item[0]==="worktrip")return [...item.slice(0,4),"{p}刚收到实习单位的通知，傍晚得去邻镇送一份材料。白天还能照常见面，可你们说好一起吃的那顿晚饭，时间有点赶。","{p}’s internship supervisor needs some papers delivered to the next town this evening. You can still meet during the day, but dinner together looks doubtful.","{p}の実習先から急な連絡が来た。夕方、隣町まで書類を届けることになったそうだ。昼は会えるけれど、夕食の約束には間に合いそうにない。","我送完材料就回来，可能有点晚。今晚的饭能改天吃吗？","I’m coming straight back after the delivery, but it’ll be late. Can we do dinner another night?","届けたらすぐ戻るけど、遅くなりそう。夕食は別の日でもいい？",item[10]];if(s.cfg.context272&&item[0]==="exam")return [...item.slice(0,4),"后天就要考试了。你去自习室找{p}，桌上那杯咖啡早就凉透了。说好一起休息十分钟，{p}却还在来回翻同一页笔记。","The exam is in two days. You find {p} in the study room, coffee long since cold. You’d planned a ten-minute break together, but {p} is still rereading the same page.","試験はあさって。自習室に{p}を迎えに行くと、コーヒーはすっかり冷めていた。ふたりで10分休む約束なのに、{p}はノートの同じページを何度も読み返している。","这章怎么都记不住，后面还有两章。我怕来不及了。","This chapter won’t stick and I’ve got two more to go. What if I run out of time?","この章がどうしても頭に入らなくて。あと二章もあるのに、間に合うかな。",item[10]];if(s.cfg.context272&&item[0]==="parents")return [...item.slice(0,4),"你到{p}家楼下时，看见{p}一个人坐在台阶上。楼上传来争吵声。{p}指了指自家的窗户。","You find {p} sitting alone on the front steps. Voices rise upstairs. {p} points to the window of the family apartment.","{p}の家に着くと、玄関前の階段に{p}がひとりで座っていた。上の階から言い争う声がする。{p}が自宅の窓を指さした。",...item.slice(7)];return item}
  function afterBulletin(s){s.phase=active(s)&&(s.cfg.rules>=11?Psychology26.episodeDay(s):(s.day+1)%3===0)&&!s.episodes[s.day]?5:0}
  function init(c) {
    if(c.rules>=3){c={...c};if(c.rules>=5)c.p=0;else if(c.p===-1)c.p=Math.floor(Math.random()*4);if(c.q===-1)c.q=Math.floor(Math.random()*4);if(c.rules>=8)c.style=1;}
    const [a,v]=levels[c.p], stats=[0,a,v,50];
    stats[0]=base(stats);
    const luck=c.luck??Array.from({length:30},()=>Math.floor(Math.random()*201)-100);
    const s={cfg:{...c,days:c.days??(c.rules>=11?(Story15.compact(c)?Story15.calendar(luck,c.theory35):Psychology26.calendar(luck)):calendar()),luck},day:0,phase:0,stats,load:18,credit:[0,0],steady:0,primed:0,aware:false,due:false,history:[],news:{},lamp:-1,partner:levels[c.q].slice(),moments:{},life:{},mornings:[]};
    if(active(s)){s.dates={};s.episodes={};s.partner=s.partner.map((x,i)=>clamp(x+Math.round(luck[i]*.14)));s.partnerSecurity=base([0,...s.partner]);}
    if(solo(s)){
      // Single canonical vector: partner felt security, abandonment anxiety,
      // intimacy avoidance, and partner's relationship satisfaction.
      s.stats=[s.partnerSecurity,...s.partner,50];delete s.partner;delete s.partnerSecurity;
      Object.defineProperties(s,{partner:{get:()=>s.stats.slice(1,3)},partnerSecurity:{get:()=>s.stats[0]}});
    }
    if(c.rules>=11)Psychology26.init(s);
    experience(s);
    s.ledger=[];s.initial=snapshot(s);
    if(c.rules>=10)Narrative25.init(s);
    return s;
  }
  // Only felt security has a transient component. No state A or V scores.
  // Life-event impulses dissipate through overnight return toward the anchor.
  const shocks={0:6,14:4,15:-5,16:-4,17:6,18:5,20:-9,21:2,22:-8,23:6,24:3,25:-6,26:-2};
  function experience(s){
    const [before,a,v]=s.stats;
    const sensitivity=(a*.56+v*.44)/100;
    // The weekly study concerns mindfulness. This connection to felt security
    // is a game rule, not an estimated day-level slope or variance.
    const settling=s.cfg.rules>=11?1:1-.48*s.day/29;
    const strength=3+sensitivity*8*settling;
    const burden=Math.max(0,s.load-36)/14*sensitivity*settling;
    const drift=s.cfg.luck[s.day]/100*strength-burden+(s.cfg.rules<7&&s.aware?1:0);
    s.stats[0]=clamp(before+drift);
    s.mornings[s.day]=s.stats[0]-before;
    if(s.cfg.rules<11&&shocks[s.day]){
      const at=s.stats[0];
      s.stats[0]=clamp(at+(s.cfg.rules>=2&&shocks[s.day]<0?shocks[s.day]*threatGain(a):shocks[s.day]));
      s.life[s.day]=s.stats[0]-at;
    }
  }
  function milestone(s){
    if((s.day+1)%(s.cfg.rules>=8?7:10))return;
    // Give the most recent state a stronger voice alongside the whole history.
    const rows=s.history.map(h=>h.pair);
    const now=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];
    const [a,v,pa,pv,t]=now.map((value,i)=>clamp(.6*value+.4*rows.reduce((n,r)=>n+r[i],0)/Math.max(1,rows.filter(Boolean).length)));
    const loss=solo(s)?pa:.42*a+.58*pa, distance=solo(s)?pv:.42*v+.58*pv;
    const threshold=51+(t-50)*.27;
    const route=t<41+(loss+distance-90)*.12?0:Math.max(loss,distance)<threshold?3:loss>=distance?1:2;
    const id=4*Math.floor(s.day/(s.cfg.rules>=8?7:10))+route;
    const u=s.stats[0];
    const impact=route===3?Math.round(2+u*.08):-Math.round([14,10,10][route]*(1.52-u*.012));
    s.moments[s.day]=solo(s)?{id,route,u,impact,pa,pv,t}:{id,route,u,impact,a,v,pa,pv,t};
  }
  const additions={
  8:[2,["esteem",["“你这个绳结系得真好。你怎么想到的？”","“That knot is brilliant. How did you come up with it?”","「その結び方、すごいね。どう思いついたの？」"],["{p}眼睛一亮，拿起另一根线，试着做了一个更漂亮的结。“原来我也挺有办法的嘛。”","{p} brightens and makes an even neater knot. “Maybe I’m quite good at this after all.”","{p}の目が輝く。もう一本のひもで、さらにきれいな結び目を作った。「意外と得意なのかも」"]]],
  13:[2,["reliable",["“明晚我负责带灯和油纸，你只管放心来。”","“I’ll bring the lantern and its rain cover tomorrow. You can count on me.”","「明日は灯りと雨よけの紙を持っていくよ。任せて」"],["{p}把灯交到你手里。“那就拜托你了。”你仔细包好，放在出门一定能看见的地方。","{p} hands you the lantern. “I’ll leave it with you.” You wrap it carefully and put it by the door.","{p}が灯りを渡す。「じゃあ、お願いね」丁寧に包んで、玄関に置いた。"]]],
  23:[0,["esteem",["“你也帮了好多忙。我特别喜欢你想出的那些点子。”","“You contributed so much. I especially loved the ideas you came up with.”","「あなたもたくさん力を貸してくれたね。考えたアイデアが本当に好き」"],["{p}低头笑了，在纪念册空白处画了一条小鱼。“那我也给自己留个签名。”","{p} smiles and sketches a fish in the margin. “Then I’ll leave my own signature too.”","{p}は照れ笑いして、余白に小魚を描く。「じゃあ、自分のサインも残そう」"]]]
};
const scene=(s,d=s.day)=>{
  if(s.cfg.rules>=11)return Psychology26.decorate(s,d,Narrative25.scene(s,d));
  if(s.cfg.rules>=10)return Narrative25.scene(s,d);
  if(s.cfg.rules>=8){if(s.moments[d])return WEEKLY[s.moments[d].id];if(WEEKLY_FILL[d])return WEEKLY_FILL[d];}
  if(s.cfg.rules>=6&&DAILY[d])return DAILY[d];
  const original=Month.ordinary[d]??KEY_DAYS[s.moments[d].id];
  if(!(s.cfg.rules>=2)||!additions[d])return original;
  const [i,choice]=additions[d],choices=original.choices.slice();choices[i]=choice;return {...original,choices};
};
  function clue(s) {
    if(s.cfg.rules>=11||![4,12].includes(s.day)||s.stats[2]<50)return "";
    return s.load>=55?"stuck":"shift";
  }
  function strain(day) {return [3,7,10,12].includes(day)}
  function partnerPractice(s,self,trust){
    if(s.cfg.rules>=11){Psychology26.evidence(s,self,trust);return;}
    if(solo(s)){const credits=s.partnerCredit||(s.partnerCredit=[0,0]);[self,trust].forEach((n,i)=>{credits[i]+=n;while(Math.abs(credits[i])>=3){const sign=Math.sign(credits[i]);s.stats[i+1]=clamp(s.stats[i+1]-sign*4);credits[i]-=sign*3}});return}
    const credits=s.partnerCredit||(s.partnerCredit=[0,0]);
    [self,trust].forEach((n,i)=>{credits[i]+=n;while(Math.abs(credits[i])>=3){const sign=Math.sign(credits[i]);s.partner[i]=clamp(s.partner[i]-sign*4);credits[i]-=sign*3}});
  }
  const threatGain=a=>.70+a*.013;
  const threatDay=d=>[1,4,5,7,11,12,15,17,20,21,22,25].includes(d);
  function defense(s,day){
    if(s.cfg.rules>=11||!(s.cfg.rules>=2))return "";
    if(threatDay(day)||s.moments[day]?.route===0||s.moments[day]?.route===1||s.moments[day]?.route===2){
      if(active(s)){let a=tier(s.partner[0]),v=tier(s.partner[1]),u=tier(s.partnerSecurity);if(v>=3&&roll(s,40)<.32+.14*v-.07*u)return s.load>=55?"guarded":"selfReliant";if(a>=3&&roll(s,41)<.28+.14*a-.06*u)return "reassurance";}else{if(s.partner[1]>=52)return s.load>=55?"guarded":"selfReliant";if(s.partner[0]>=55)return "reassurance";}
    }
    return "";
  }
  function practice(s,a,v){
    if(solo(s))return partnerPractice(s,a,v);
    [a,v].forEach((n,j)=>{
      s.credit[j]+=n;
      if(Math.abs(s.credit[j])>=3){
        const sign=Math.sign(s.credit[j]);
        s.stats[j+1]=clamp(s.stats[j+1]-sign*5);
        s.credit[j]-=sign*3;
      }
    });
  }
  function enter(s) {
    const d=s.day;
    // Only the transient part of priming fades away overnight.
    const anchor=base(s.stats);
    const raw=s.stats[0]-s.primed;
    s.stats[0]=clamp(raw+(anchor-raw)*.27+s.primed*.46);
    s.primed=0;
    s.load=s.cfg.rules>=11?Psychology26.morningLoad(s):clamp(s.load*.72+load[d]);
    experience(s);
    if(s.cfg.rules<11&&s.cfg.rules>=2&&threatDay(d))s.stats[0]=clamp(s.stats[0]-Math.round(2*threatGain(s.stats[1])));
    if(s.cfg.rules<11&&strain(d)){
      practice(s,-1,0);
      s.stats[0]=clamp(s.stats[0]-(s.stats[1]>=50?5:2));
    }
    if(s.cfg.rules<11&&EVENTS[s.cfg.days[d-1]]?.kind==="weather")s.load=clamp(s.load+8);
    if(active(s)&&!solo(s))s.partnerSecurity=clamp(s.partnerSecurity+(base([0,...s.partner])-s.partnerSecurity)*.28);
    if(s.cfg.days[d]>=0)s.phase=3;
    else {afterBulletin(s);if(clue(s)==="stuck")s.stats[0]=clamp(s.stats[0]-6);}
  }
  function bulletin(s,i){
    if(s.phase!==3||![0,1].includes(i))return;
    const event=EVENTS[s.cfg.days[s.day]],prev=s.stats.slice();
    if(s.cfg.rules>=11){Psychology26.bulletin(s,i,event);afterBulletin(s);return;}
    const [security,sat,work,self,trust]={
      talk:[6,2,-3,0,0],team:[3,4,12,0,1],space:[3,1,-9,1,0],
      celebrate:[2,5,6,0,0],hide:[0,-4,-5,0,-1]
    }[event.choices[i][0]];
    const v=event.val;
    const social=["law","queer","love"].includes(event.kind);
    s.stats[0]=clamp(prev[0]+security+v*(social?6:5)*(s.cfg.rules>=2&&v<0?threatGain(prev[1]):1));
    s.stats[3]=clamp(prev[3]+Math.round(sat*.65));
    s.load=clamp(s.load+work-v*(event.kind==="weather"?15:8));
    practice(s,self+v,trust);
    if(social){
      s.steady+=v;
      if(Math.abs(s.steady)>=2){
        practice(s,Math.sign(s.steady),Math.sign(s.steady));s.steady=0;
      }
    }
    s.news[s.day]={i,delta:diff(s.stats,prev)};
    afterBulletin(s);
    if(clue(s)==="stuck")s.stats[0]=clamp(s.stats[0]-6);
    s.news[s.day].delta=diff(s.stats,prev);
  }
  function choose(s,i,intentOnly=false){
    const opt=scene(s)?.choices[i];
    if(s.phase!==0||!opt||i===3&&!s.aware&&s.cfg.rules<10)return;
    if(s.cfg.rules>=11){Psychology26.choose(s,i,scene(s));return;}
    const key=opt[0],prev=s.stats.slice(),[pa,pv]=s.partner;
    if(s.cfg.rules>=10&&s.day===29&&intentOnly){s.history[s.day]={i,extra:"",prev,load:s.load,delta:[0,0,0,0],after:prev.slice(),pair:[prev[1],prev[2],...s.partner,prev[3]]};s.phase=1;return;}
    let [security,satisfaction,work,self,trust]=effects[key];
    let extra=""; const v2=s.cfg.rules>=2; const defensive=defense(s,s.day);
    if(s.day===0)s.lamp=i;
    if(["little","medium","full"].includes(key)){
      const j=["little","medium","full"].indexOf(key);
      if(pv>=50){
        satisfaction=[0,-5,5][j];
        security=[0,-2,5][j];
        extra=["hintSmall","hintHalf","hintFull"][j];
      }else extra="hintEasy";
    }
    if(key==="safe"&&prev[1]>=50)security+=3;
    if(key==="pressure"&&!v2)security-=Math.floor(prev[1]/24);
    if(key==="withdraw"&&s.load>=55)security-=Math.floor(prev[2]/24);
    if(s.day===5&&key===(s.load>=49?"depend":"safe")){
      satisfaction+=3;
      extra="match";
    }
    if(key==="withdraw"&&clue(s)==="shift")security=1;
    if(key==="soft"&&pv>=50)satisfaction+=2;
    if(key==="pressure"&&pv>=50)satisfaction--;
    if(key==="withdraw"&&pa>=50)satisfaction--;
    if((key==="repair"||key==="clear")&&pa>=50)satisfaction+=2;
    if(s.load>=60&&security<0)security-=2;
    if(prev[0]<42&&satisfaction>0)satisfaction--;
    if(prev[0]>=72&&satisfaction>0)satisfaction++;
    const entry={i,extra,prev,attention:clue(s),load:s.load};
    const m=s.moments[s.day];
    if(m){
      // Momentary security moderates the impact, without selecting the event.
      const response=["pressure","withdraw"].includes(key)?-1:1;
      satisfaction+=m.impact+(response>0?3:0);
      security+=Math.round(m.impact*.55);
      if(response<0){self--;trust--}
    }else if(satisfaction>0)satisfaction=Math.ceil(satisfaction*.55);
    if(s.day===22){
      const hurt=key==="pressure"||key==="withdraw";
      self+=hurt?-3:1;trust+=hurt?-3:1;
    }
    if(s.day===17)self+=key==="pressure"?-3:1;
    if(s.cfg.rules>=6&&[1,7,17,22].includes(s.day)&&["repair","clear"].includes(key)){satisfaction-=1;security-=1;}
    if(s.day===20)self+=key==="withdraw"?-4:-2;
    const [da,dv]=({esteem:[-3,0],reliable:[0,-3],growth:[0,-1],safe:[-3,0],date:[-1,-1],soft:[0,-3],
      depend:[-1,-2],repair:[-2,-2],clear:[-2,-1],withdraw:[4,2],
      pressure:[2,5],little:[0,0],medium:[0,pv>=50?3:-1],full:[-1,-3]})[key];
    if(!v2)s.partner=[clamp(pa+da),clamp(pv+dv)];
    else{
      // ASEM: buffering and changing the working model are separate processes.
      if(security<0)security=Math.round(security*threatGain(prev[1]));
      if(satisfaction<0)satisfaction=Math.round(satisfaction*threatGain((prev[1]+pa)/2));
      if(threatDay(s.day)&&prev[1]>=52&&(! (s.cfg.rules>=6&&[17,23].includes(s.day))||["pressure","withdraw"].includes(key)))entry.sensitivity=true;
      if(key==="esteem")partnerPractice(s,3,0);
      if(solo(s)&&key==="growth")partnerPractice(s,2,0);
      if(solo(s)&&key==="soft")partnerPractice(s,1,0);
      if(key==="reliable"){if(s.cfg.rules>=6&&s.day===15)partnerPractice(s,0,2);else s.carryLantern=true;}
      if(key==="full")partnerPractice(s,0,2);
      if(key==="depend")partnerPractice(s,1,0);
      if(key==="pressure"||key==="withdraw")partnerPractice(s,-1,-2);
      if(key==="repair"||key==="clear")partnerPractice(s,0,1);
      if(defensive&&["pressure","withdraw","medium"].includes(key)){entry.reaction=defensive; if(pv>=52)satisfaction-=2;}
      if(s.day===14&&s.carryLantern){
        partnerPractice(s,0,3);s.carryLantern=false;entry.reliable=true;
      }
      if(s.day===23&&key==="esteem")partnerPractice(s,1,0);
      if(s.cfg.rules>=6&&[1,7,17,20,22,24].includes(s.day)&&["repair","clear","soft"].includes(key))partnerPractice(s,0,1);
    }
    s.stats[0]=clamp(prev[0]+security);
    s.stats[3]=clamp(prev[3]+satisfaction);
    if(!solo(s))practice(s,self,trust);
    else if(s.day===22||s.day===20)partnerPractice(s,["pressure","withdraw"].includes(key)?-2:0,["pressure","withdraw"].includes(key)?-1:0);
    s.load=clamp(s.load+work);
    entry.delta=diff(s.stats,prev);
    entry.after=s.stats.slice();
    entry.pair=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];
    s.history[s.day]=entry;
    if(key==="clear"||s.cfg.rules>=7)s.aware=false;
    if(active(s)&&!solo(s))s.partnerSecurity=clamp(s.partnerSecurity+security*.42);
    s.phase=s.cfg.rules>=10&&s.day===29?1:active(s)?4:1;
  }
  function sickDay(s,d=s.day){return s.cfg.rules>=11&&s.episodes?.[d]?.id==="cold"}
  function skipSickMain(s){const prev=s.stats.slice();s.history[s.day]={i:null,skipped:"cold",extra:"",prev,load:s.load,delta:[0,0,0,0],after:prev.slice(),pair:[prev[1],prev[2],...s.partner,prev[3]]};s.aware=false;s.phase=1;}
  function lifeEpisode(s,i,restDay=false){
    if(s.phase!==5||![0,1,2].includes(i))return;
    const e=episode(s),prev=s.stats.slice(),positive=e[10]<0;
    if(s.cfg.rules>=11&&e[0]==="jealousy"){
      const [u,a,v,t]=prev;
      // Ambiguous cue, not established infidelity. Fictional reaction weights.
      s.stats[0]=clamp(u+(i===0?2:i===1?0:-Math.round(4+(a+v)*.025)));
      s.stats[3]=clamp(t+[1,0,-4][i]);
      s.load=clamp(s.load+[0,1,5][i]);
      if(i===2)partnerPractice(s,-1,-1);
      s.episodes[s.day]={id:e[0],i,delta:diff(s.stats,prev)};
      s.phase=0;if(s.moments[s.day])milestone(s);return;
    }
    if(s.cfg.rules>=11&&e[0]==="daycare"){
      // Fictional trust proxy, not an attachment or trust scale. Lower confidence
      // in responsiveness can make an ordinary invitation to talk more meaningful.
      const t=Psychology26.careTrust(s),low=t<60;
      const gain=i===0?Math.max(1,Math.min(4,1+Math.round((60-t)/5))):i===1?1:-3;
      s.stats[0]=clamp(prev[0]+gain);
      s.stats[3]=clamp(prev[3]+(i===2?-2:s.cfg.theory35&&i===0?Math.max(0,Math.min(4,Math.round((75-t)/10))):0));if(s.cfg.theory35&&i===0)s.psych26.trust=Math.min(95,s.psych26.trust+(low?2:1));
      s.load=clamp(s.load+(i===2?3:0));
      if(i===2)partnerPractice(s,-1,-1);
      s.episodes[s.day]={id:e[0],i,careLow:low,delta:diff(s.stats,prev)};
      s.phase=0;if(s.moments[s.day])milestone(s);return;
    }
    if(s.cfg.rules>=11&&e[0]==="wallpaper"){
      // The observed photo is not a priming intervention on the partner.
      // Only the interpersonal response has a small, fictional, immediate effect.
      s.stats[0]=clamp(prev[0]+[4,2,-3][i]);
      s.stats[3]=clamp(prev[3]+[2,1,-3][i]);
      s.load=clamp(s.load+[0,0,3][i]);
      if(i===2)partnerPractice(s,-1,-1);
      s.episodes[s.day]={id:e[0],i,delta:diff(s.stats,prev)};
      s.phase=0;if(s.moments[s.day])milestone(s);return;
    }
    s.load=clamp(s.load+e[10]+[-9,-5,5][i]);
    s.stats[0]=clamp(prev[0]+(positive?4:-e[10]*.22*threatGain(prev[1]))+[4,2,-3][i]);
    s.stats[3]=clamp(prev[3]+[2,1,-3][i]);
    if(!solo(s))s.partnerSecurity=clamp(s.partnerSecurity+(positive?5:-e[10]*.33*threatGain(s.partner[0]))+[6,3,-5][i]);
    if(s.cfg.rules>=11){
      if(i===0&&positive)partnerPractice(s,s.cfg.traits269?2:1,0);
      if(s.cfg.traits269&&i===0&&["cold","parents","lost"].includes(e[0]))partnerPractice(s,0,1);
      if(Psychology26.dynamicTraits(s)){
        if(i===0&&["boss","exam"].includes(e[0]))partnerPractice(s,1,0);
        if(i===0&&["cold","parents","lost","family"].includes(e[0]))partnerPractice(s,0,1);
        if(i<2&&e[0]==="friend")partnerPractice(s,0,1);
        if(i<2&&e[0]==="worktrip")partnerPractice(s,0,1);
      }
    }
    else if(i===0)partnerPractice(s,positive||["boss","exam"].includes(e[0])?2:0,positive?0:1);
    if(i===2)partnerPractice(s,-1,-1);
    s.episodes[s.day]={id:e[0],i,delta:diff(s.stats,prev)};if(s.cfg.rules>=11&&restDay&&e[0]==="cold")s.episodes[s.day].restDay=true;s.phase=0;
    if(s.cfg.rules>=11&&restDay&&e[0]==="cold"&&s.day!==29){skipSickMain(s);return;}
    if(s.moments[s.day])milestone(s);
  }
  const destinations=[["上海","Shanghai","上海","你们把外滩散步和武康路咖啡馆写进共同的旅行清单。","You plan a Bund walk and a café on Wukang Road.","外灘の散歩と武康路のカフェを旅のリストに加えた。","{p}想逛街，你却更想看展览。","{p} wants to shop; you would rather visit an exhibition.","{p}は買い物、あなたは展覧会に行きたい。",16],["广东","Guangdong","広東","{p}兴致勃勃地列出广州早茶想吃的点心。","{p} excitedly lists dim sum to try in Guangzhou.","{p}は広州で食べたい飲茶のメニューを楽しそうに挙げる。","你们对早起赶行程的想法不同。","You disagree about getting up early.","早起きして観光するかで意見が分かれる。",20],["云南","Yunnan","雲南","你们约好看洱海日出、在喜洲吃早餐，也留出各自散步的时间。","You plan sunrise at Erhai, breakfast in Xizhou and time for separate walks.","洱海の朝日と喜洲の朝食、一人で散歩する時間も計画した。","预算超出预期，{p}担心答应了却做不到。","The budget is higher than expected; {p} worries about committing.","予算が想定を超え、{p}は約束を守れないかと心配する。",23],["苏州","Suzhou","蘇州","你们挑选园林和平江路的路线，{p}找到一家想去的苏式面馆。","You plan gardens and Pingjiang Road; {p} finds a noodle shop for two.","庭園と平江路のルートを選び、{p}が蘇州麺の店を見つけた。","想去的园林预约满了，需要重新安排。","The garden is fully booked; you need a new plan.","庭園の予約が埋まり、予定を組み直すことに。",16],["杭州","Hangzhou","杭州","你们想沿西湖慢慢走，再找一家安静的茶馆。","You plan a slow walk by West Lake and a quiet tea house.","西湖をゆっくり歩き、静かな茶館に寄る計画を立てた。","天气预报有雨，{p}想改成室内活动。","Rain is forecast; {p} suggests an indoor activity.","雨の予報で、{p}は屋内の予定に変えたい。",17],["南浔","Nanxun","南潯","看着百间楼的夜景照片，你们决定留出傍晚坐船的时间。","Looking at Baijianlou at dusk, you plan an evening boat ride.","百間楼の夜景を見て、夕方の遊覧船の時間を確保した。","游船时间和返程列车有冲突。","The boat schedule clashes with the return train.","遊覧船と帰りの列車の時間が重なる。",15],["日本","Japan","日本","你们商量去温泉小镇，{p}负责找住处，你负责查交通。","You plan a hot-spring town; {p} looks for lodging while you check transport.","温泉街への旅を相談し、{p}が宿、あなたが交通を調べる。","两个人想住的旅馆价格差很多。","Your preferred inns differ greatly in price.","泊まりたい旅館の価格に大きな差がある。",26],["维也纳","Vienna","ウィーン","你们想一起听音乐会，再在咖啡馆分享一块蛋糕。","You plan a concert and a slice of cake together at a café.","コンサートを聴き、カフェでケーキを分け合う計画を立てた。","音乐会门票比预想贵，{p}想比较其他场次。","Concert tickets cost more than expected; {p} wants to compare dates.","演奏会のチケットが高く、{p}は別の日程も調べたい。",31],["澳大利亚","Australia","オーストラリア","你们一起查海边步道和自然保护区，{p}提议留出休息时间。","You look up coastal walks and nature reserves; {p} suggests a relaxed itinerary.","海岸の散歩道と自然保護区を調べ、{p}はゆとりのある日程を提案した。","假期长度不够，必须决定哪些地方留到下次。","Your holiday is too short; some places must wait.","休みが足りず、次回に回す場所を決める。",32],["德国","Germany","ドイツ","你们挑选老城、博物馆和火车路线，{p}找到一家很想去的面包店。","You plan old towns, museums and trains; {p} finds a bakery to visit.","旧市街、博物館、列車を調べ、{p}が行きたいパン屋を見つけた。","你们对转车次数和旅行节奏有不同意见。","You disagree about transfers and the pace of the trip.","乗り換えの回数と旅のペースで意見が分かれる。",30]];
  destinations.forEach(d=>dates.push([...d,2,3]));
  dates.push(...[["一起做饭","Cook together","一緒に料理","你切番茄，{p}负责调味。尝第一口时，两个人都笑了：居然比想象中好吃。","You chop tomatoes while {p} seasons the dish. At the first bite, you both laugh: it's better than expected.","あなたがトマトを切り、{p}が味付けする。一口食べて、予想以上のおいしさに笑い合った。","锅里的菜有点焦了，{p}放下锅铲，担心自己把晚饭搞砸了。","Dinner starts to burn. {p} puts down the spatula, worried about ruining the meal.","料理が少し焦げて、{p}はへらを置き、夕食を台無しにしたと心配する。",6,2,2],["一起拜访朋友","Visit friends together","一緒に友人を訪ねる","朋友端出茶和点心。{p}讲起你们认识时的小故事，你也听到了恋人以前有趣的一面。","Friends serve tea and snacks. {p} tells the story of how you met, and you discover another side of your partner.","友人がお茶とお菓子を出す。{p}が出会った頃の話をし、あなたも恋人の意外な一面を知った。","朋友问起你们的恋爱计划，{p}突然安静下来，似乎不太想公开谈论私事。","A friend asks about your future as a couple. {p} goes quiet, seemingly uncomfortable discussing private matters.","友人が二人の今後を尋ねると、{p}は黙り込み、私的な話をしたくなさそうだ。",11,1,2],["一起看剧","Watch a series together","一緒にドラマを観る","你们窝在沙发上，分着吃一袋零食。看到反转时，{p}惊讶地转过头，和你交换了一个眼神。","You share snacks on the sofa. At the plot twist, {p} turns to you in surprise and you exchange a look.","ソファでお菓子を分け合う。意外な展開に{p}が驚いて振り向き、目が合った。","你想继续看下一集，{p}却有点困了，想早点休息。","You want another episode, but {p} is tired and wants to sleep.","次の話も観たいあなたに対し、{p}は眠そうで早く休みたがっている。",3,2,1]]);
  dates.push(...[["和恋人谈心","Have a heart-to-heart","恋人とじっくり話す","{p}放下手机，认真听你说最近的烦恼，也慢慢说起自己的心事。","{p} puts their phone down, listens to your worries and shares their own.","{p}はスマホを置き、あなたの悩みを聞き、自分の気持ちも話す。","聊到一个敏感话题，{p}突然不知道该怎么回答。","A sensitive topic comes up; {p} is unsure how to respond.","繊細な話題になり、{p}は返事に迷う。",5,1,3],["让恋人帮忙按摩","Ask for a massage","恋人にマッサージをお願いする","{p}轻轻帮你揉肩，问力度是否合适。你们笑着聊起今天的事情。","{p} gently massages your shoulders and asks if the pressure feels right.","{p}が肩を優しくもみ、力加減を聞く。今日のことを話しながら笑い合う。","{p}揉了一会儿，手有点累，想先休息一下。","After a while, {p}'s hands get tired and they ask for a break.","しばらくして{p}の手が疲れ、少し休みたいと言う。",3,1,3]]);
  // Deterministic daily draw: immutable across clicks, language switches and reloads.
  function travelChoices(s){const pool=destinations.map((_,i)=>i+8);for(let i=pool.length-1;i>0;i--){const k=Math.floor(roll(s,200+i)*(i+1));[pool[i],pool[k]]=[pool[k],pool[i]]}return pool.slice(0,3)}
  function invite(s,i,balanced=false){
    if(s.phase!==4||!Number.isInteger(i)||i< -1||i>=dates.length||(s.cfg.rules<8&&i>=21)||(i>=8&&i<18&&!travelChoices(s).includes(i)))return;
    const prev=s.stats.slice(),h=s.history[s.day];
    if(i===-1){s.dates[s.day]={i,accepted:false,delta:[0,0,0,0],reason:"skip"};s.phase=1;return}
    const d=dates[i],a=tier(s.partner[0]),v=tier(s.partner[1]),u=tier(s.partnerSecurity),me=tier(prev[0]);
    const fatigue=s.load+(["cold","exam","worktrip","sleep"].includes(s.episodes[s.day]?.id)?22:0);
    const repeat=Object.values(s.dates).slice(-3).filter(x=>x.i===i&&x.accepted).length;
    const cost=d[9],autonomy=d[10],closeness=d[11];
    let prob=Math.max(.12,Math.min(.94,.72+.05*(u-2)+.035*(a-2)+(solo(s)?0:.035*(me-2))+(prev[3]-50)*.004-.065*(v-2)*closeness/2+.025*(v-2)*autonomy-.004*(fatigue-25)-cost*.007-.06*repeat));
    if(balanced){
      const recent=Object.values(s.dates).filter(x=>x.i>=0).reverse();
      let streak=0;for(const prior of recent){if(prior.accepted)break;streak++}
      // Balance pacing without making agreement obligatory or altering prior turns.
      prob=Math.max(.32,Math.min(.95,.83+.045*(u-2)+.025*(a-2)+(solo(s)?0:.025*(me-2))+(prev[3]-50)*.0035-.05*(v-2)*closeness/2+.025*(v-2)*autonomy-.0025*(fatigue-25)-cost*.004-.035*repeat+(s.cfg.rules>=11?0:Math.min(.24,.12*streak))));
    }
    if(s.cfg.rules>=11){const interest=s.story.traits[1],preferred=[null,null,4,3,0,18,7][interest];if(i===preferred||interest===2&&i>=8&&i<18)prob=Math.min(.95,prob+.055);}
    const accepted=roll(s,i+20)<prob,twist=accepted&&roll(s,i+90)<.23+.045*Math.max(a,v)+.04*(4-u);
    let reason=accepted?"yes":fatigue>55?"busy":v>=3&&closeness>=2?"space":a>=3?"worry":"other";
    if(!accepted&&s.cfg.rules>=9){
      const ep=s.episodes[s.day]?.id,travel=i>=4&&i<=6||i>=8&&i<18;
      const weights=[["tired",2+Math.max(0,fatigue-20)*.13],["busy",2+Math.max(0,s.load-35)*.07],["other",2],["space",1+v*closeness*.7],["worry",.4+a*.65]];
      if(travel)weights.push(["budget",5]);
      if([0,1,2,3,7,18,19,20].includes(i))weights.push(["preference",3]);
      if(ep==="cold")weights.push(["ill",14]);if(ep==="exam"||ep==="worktrip"||ep==="boss")weights.push(["busy",7]);
      if(i===22||i===20)weights.push(["tired",5]);
      let pick=roll(s,500+i)*weights.reduce((n,x)=>n+x[1],0);
      for(const [k,w] of weights){pick-=w;if(pick<0){reason=k;break}}
    }
    let sec=accepted?2+u*.55:solo(s)?0:-2*threatGain(prev[1]),sat=accepted?Math.max(1,4-repeat*2+(u-2)*.5):0;
    if(!solo(s)&&!accepted&&tier(prev[1])>=3)sat=-1;if(twist){sat-=1;if(solo(s))sec-=2*threatGain(prev[1]);}
    if(s.cfg.rules>=11){sec=accepted?(twist?0:2):0;sat=accepted?(twist?0:Math.max(0,2-repeat)):0;}
    s.stats[0]=clamp(prev[0]+sec);s.stats[3]=clamp(prev[3]+sat);
    s.load=clamp(s.load+(accepted?cost*.5:-4));if(!solo(s))s.partnerSecurity=clamp(s.partnerSecurity+(accepted?3:-1));
    if(s.cfg.rules<11&&accepted&&!twist){if([3,4,7,18].includes(i))partnerPractice(s,1,0);if([2,4,18,19].includes(i))partnerPractice(s,0,1);if(i===19)s.load=clamp(s.load-3);if(i===21){partnerPractice(s,1,1);s.stats[0]=clamp(s.stats[0]+3)}if(i===22){partnerPractice(s,1,0);s.load=clamp(s.load-5)}}
    s.dates[s.day]={i,accepted,twist,reason,delta:diff(s.stats,prev),prob,...(s.cfg.rules>=9?{context:{a:prev[1],v:prev[2],u:prev[0],load:fatigue}}:{})};
    h.after=s.stats.slice();h.pair=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];s.phase=!accepted||twist?6:1;
  }
  function dateReply(s,i){
    if(s.phase!==6||![0,1,2].includes(i))return;
    const r=s.dates[s.day],prev=s.stats.slice(),h=s.history[s.day],v=tier(s.partner[1]);
    if(s.cfg.rules>=11){
      const boundary=!r.twist&&["space","tired","ill"].includes(r.reason)||r.twist&&[19,20,21,22].includes(r.i);
      const security=i===2?-Math.round(4*threatGain(prev[1])):i===1&&boundary?2:1;
      const satisfaction=i===2?-3:i===1&&boundary?2:1;
      s.stats[0]=clamp(prev[0]+security);s.stats[3]=clamp(prev[3]+satisfaction);
      if(i===2)partnerPractice(s,-1,-1);
      else if(Psychology26.dynamicTraits(s)){
        if(i===0&&r.twist&&[3,7,18].includes(r.i))partnerPractice(s,1,0);
        if(i===1&&boundary)partnerPractice(s,0,1);
        if(i===0&&r.twist&&[0,2,4,12,13].includes(r.i))partnerPractice(s,0,1);
      }
      s.load=clamp(s.load+[0,-2,4][i]);
    }else if(s.cfg.rules>=9){
      const failure=r.twist&&[3,7,18].includes(r.i),boundary=!r.twist&&["space","tired","ill"].includes(r.reason)||r.twist&&[19,20,21,22].includes(r.i);
      const security=i===2?-4*threatGain(prev[1]):i===0?(boundary?2:4):(boundary?4:2);
      const satisfaction=i===2?-(3+v*.65):i===0?(boundary?1:3):(boundary?3:1);
      s.stats[0]=clamp(prev[0]+security);s.stats[3]=clamp(prev[3]+satisfaction);
      if(i===0&&failure)partnerPractice(s,2,0);
      if(i===0&&r.twist&&[0,4,11,12,13,18].includes(r.i))partnerPractice(s,0,1);
      if(i===2)partnerPractice(s,-1,-2);
      s.load=clamp(s.load+[-2,-5,6][i]);
    }else{
    s.stats[0]=clamp(prev[0]+[4,2,-4*threatGain(prev[1])][i]);s.stats[3]=clamp(prev[3]+[3,1,-(3+v*.65)][i]);
    if(!solo(s))s.partnerSecurity=clamp(s.partnerSecurity+[4,2,-5][i]);s.load=clamp(s.load+[-3,-5,6][i]);
    if(i===0)partnerPractice(s,r.twist&&[3,18].includes(r.i)?2:0,1);else if(i===2)partnerPractice(s,-1,-2);
    }
    r.reply=i;r.replyDelta=diff(s.stats,prev);h.after=s.stats.slice();h.pair=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];s.phase=1;
  }
  function closeDay(s,action,postpone,balanced=false,meaningful=false) {
    if(s.phase!==1)return;
    if(s.day===29){if(s.cfg.rules>=4&&action!=="finish")return;s.phase=2;return}
    if((!actions.includes(action)&&!(s.cfg.rules>=10&&["chat","goodnight","journal","sleep"].includes(action)))||(["recallShare","imagineShare"].includes(action)&&s.cfg.rules<7))return;
    const h=s.history[s.day];
    h.action=action;
    if(s.due){
      h.plan=action==="promise"?"kept":postpone?"moved":"missed";
      s.due=false;
      s.steady+=h.plan==="kept"?1:h.plan==="missed"?-1:0;
      if(Math.abs(s.steady)>=2){
        const dir=Math.sign(s.steady);
        if(solo(s))partnerPractice(s,0,dir*2);else practice(s,dir*2,dir*2);
        s.steady=0;
        h.pattern=dir;
      }
      if(h.plan==="kept"){
        if(s.cfg.rules>=2)partnerPractice(s,0,2);
        s.stats[0]=clamp(s.stats[0]+5);
        s.stats[3]=clamp(s.stats[3]+3);
        s.load=clamp(s.load+8);
      }else if(h.plan==="missed"){
        if(s.cfg.rules>=2)partnerPractice(s,0,-2);
        s.stats[0]=clamp(s.stats[0]-6);
        s.stats[3]=clamp(s.stats[3]-7);
      }else s.load=clamp(s.load+4);
    }
    if(action==="promise"&&!h.plan){
      s.due=true;
      s.stats[3]=clamp(s.stats[3]+2);
    }else if(action==="notice")s.aware=true;
    else if(action==="rest"||action==="sleep"){if(s.cfg.rules<11)s.load=clamp(s.load-36);else if(s.cfg.theory35)s.load=clamp(s.load-5);}
    else if(["recallShare","imagineShare"].includes(action)){
      // The player reflects privately first, then invites the partner to do their own secure imagery.
      // Only the partner’s own participation changes partner felt security. Values are fictional.
      if(s.cfg.rules<10)s.aware=true;
      const fatigue=s.load+(["cold","exam","sleep","worktrip"].includes(s.episodes?.[s.day]?.id)?18:0);
      let probability=Math.max(.25,Math.min(.92,.88-.004*fatigue-.003*s.partner[1]+.002*s.stats[3]));
      if(balanced){
        let streak=0;for(const previous of s.history.slice(0,-1).reverse()){if(!previous?.reflection)continue;if(previous.reflection.accepted)break;streak++}
        probability=Math.max(.42,Math.min(.96,.92-.0025*fatigue-.0018*s.partner[1]+.0015*s.stats[3]+(s.cfg.rules>=11?0:Math.min(.18,.09*streak))));
      }
      const accepted=roll(s,action==="recallShare"?970:971)<probability;
      h.reflection={accepted,reason:accepted?"":fatigue>=45?"tired":"later"};
      if(accepted){const gain=Math.min(5,100-s.stats[0]);s.stats[0]+=gain;s.primed+=gain;h.reflection.gain=gain;}
    }
    else if(["recall","imagine"].includes(action)){
      if(s.cfg.rules>=7){if(s.cfg.rules<10)s.aware=true; /* Legacy dialogue unlock only. */}
      else {s.primed=Math.min(14,100-s.stats[0]);s.stats[0]+=s.primed;}
    }
    // New evening actions explicitly include a warm goodnight or respectful
    // acceptance of a declined invitation. Private journaling alone is not a prime on the partner.
    if(meaningful){
      if(["sleep","rest","journal","goodnight"].includes(action)){
        s.stats[0]=clamp(s.stats[0]+1);
        if(action==="journal")s.stats[3]=clamp(s.stats[3]+1);
        if(["sleep","rest"].includes(action)&&!s.cfg.theory35)s.load=clamp(s.load-5);
      }else if(["recallShare","imagineShare"].includes(action)&&h.reflection&&!h.reflection.accepted){
        s.stats[0]=clamp(s.stats[0]+1);
      }
    }
    if(s.cfg.rules>=11&&s.cfg.traits269)Psychology26.settle(s);
    h.night=diff(s.stats,h.after);
    h.after=s.stats.slice();
    if(s.cfg.rules>=4)h.pair=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];
    s.nightSnapshot=snapshot(s);
    if(s.cfg.rules>=11&&!s.cfg.traits269)Psychology26.settle(s);
    s.day=Story15.compact(s.cfg)?Story15.days[Story15.days.indexOf(s.day)+1]:s.day+1;
    s.phase=0;
    enter(s);
    // A promise made on the last evening is fulfilled at the bridge.
    if(s.day===29&&s.due){
      s.due=false;
      s.stats[3]=clamp(s.stats[3]+4);
      s.stats[0]=clamp(s.stats[0]+4);
      h.bridge=true;
      if(++s.steady>=2){ if(solo(s))partnerPractice(s,0,2);else practice(s,2,2); h.pattern=1;s.steady=0; }
    }
    milestone(s);
    h.morning=diff(s.stats,h.after);
  }
  function ending(s) {
    if(s.cfg.rules>=11)return Psychology26.ending(s);
    if(s.cfg.rules>=10)return Narrative25.ending(s);
    const [u,a,v,t]=s.stats;
    if(s.cfg.rules>=8){
      const hurt=e=>e.delta.satisfaction<=-4||(e.mode===0&&["pressure","withdraw"].includes(scene(s,e.day).choices[e.i][0]))||([5,6].includes(e.mode)&&e.i===2);
      const conflict=s.ledger.filter(hurt).length;
      const unresolved=s.ledger.filter(e=>e.day>=21&&hurt(e)).length>=2;
      if(t<=45&&u<=50&&conflict>=4&&unresolved&&Math.max(a,v)>=80){
        const initial=s.initial.partner,avoid=v>a||(v===a&&(initial[2]>initial[1]||initial[2]===initial[1]&&roll(s,881)<.5));
        return avoid?5:4;
      }
      if(t<38)return 1;
      if(t>=90&&u>=85&&a<35&&v<35)return 2;
      if(t<65||u<40||Math.max(a,v)>=65)return 3;
      return 0;
    }
    const modern=s.cfg.rules===4,aa=modern?Math.round((a+s.partner[0])/2):a,vv=modern?Math.round((v+s.partner[1])/2):v,uu=modern?Math.round((u+s.partnerSecurity)/2):u;
    if(t<35)return 5;
    if(t<56||uu<39)return 4;
    if(aa>=50&&aa>=vv)return 2;
    if(vv>=50)return 3;
    if(t>=85&&uu>=68&&aa<42&&vv<42)return 0;
    return 1;
  }
  // One immutable snapshot for all visual displays and replayed decisions.
  function snapshot(s){return {...(solo(s)?{}:{player:s.stats.slice(0,3)}),partner:[Number.isFinite(s.partnerSecurity)?s.partnerSecurity:null,...s.partner],satisfaction:s.stats[3]}}
  function changes(before,after){return {...(after.player?{player:after.player.map((n,i)=>n-before.player[i])}:{}),partner:after.partner.map((n,i)=>n===null||before.partner[i]===null?null:n-before.partner[i]),satisfaction:after.satisfaction-before.satisfaction}}
  function apply(s,turn){
    const [k,i,m,balanceVersion]=turn,phase=s.phase,day=s.day,before=snapshot(s),contextBefore=s.cfg.theory35?Psychology26.context(s):null;
    s.nightSnapshot=null;
    // An optional, once-per-visit response task. A replayable state-only
    // increment. The time window is fictional and never defines attachment.
    if(k===7){
      const meaningful=balanceVersion===352,updated=balanceVersion===351||meaningful;
      if(!s.cfg.sketch32||phase!==0||day!==m||![0,2,7,11,18,25,28].includes(day)||!(meaningful?[0,1,2,3,4,5]:updated?[0,1,2,3,4]:[0,1,2]).includes(i)||s.ledger.some(x=>x.mode===7&&x.day===day))return null;
      if(meaningful&&i===0){
        // Silence after a direct request is distinct from a communicated boundary.
        s.stats[0]=clamp(s.stats[0]-2-Math.round(s.stats[1]/100));
        s.stats[3]=clamp(s.stats[3]-1);
        if(s.cfg.rules>=11&&[7,18,25].includes(day))Psychology26.evidence(s,0,-1,day,false);
      }else if(meaningful&&i===5){
        s.stats[0]=clamp(s.stats[0]+1);
        s.load=clamp(s.load-1);
      }else if(updated&&i>=3){
        // Mismatched requests have a context-specific cost, not a penalty for slow reactions.
        // [security, satisfaction, negative self-model evidence, negative other-model evidence]
        const mismatches={0:[[-5,-3,0,-2],[-2,-1,0,0]],2:[[-4,-2,0,-1],[-3,-1,0,-1]],7:[[-3,-2,-1,0],[-2,-1,0,0]],11:[[-2,-1,0,0],[-2,-1,0,0]],18:[[-4,-2,-1,0],[-5,-3,-1,-2]],25:[[-4,-2,0,-1],[-2,-1,0,0]],28:[[-2,-1,0,0],[-4,-2,0,-2]]};
        const [sec,sat,self,trust]=mismatches[day][i-3];
        s.stats[0]=clamp(s.stats[0]+sec);
        s.stats[3]=clamp(s.stats[3]+sat);
        if(s.cfg.rules>=11&&(self||trust))Psychology26.evidence(s,self,trust,day,false);
      }else {
        s.stats[0]=clamp(s.stats[0]+(updated||s.cfg.theory35?(i>0?2:0):i));
        if(meaningful&&i>0&&s.cfg.rules>=11){
          if([7,18].includes(day))Psychology26.evidence(s,1,0,day,false);
          if([0,2,11,25,28].includes(day))Psychology26.evidence(s,0,1,day,false);
        }
      }
      const after=snapshot(s),entry={day,mode:k,i,before,after,delta:changes(before,after),morning:null};
      if(contextBefore){Psychology26.reflect(s,contextBefore);entry.context={before:contextBefore,after:Psychology26.context(s)};}s.ledger.push(entry);return entry;
    }
    // Campus relationship actions: one cooperative activity and at most one
    // shared memory per playable day. Skill stars never measure attachment.
    if(k===8||k===9){
      if(balanceVersion!==352||!s.cfg.campus||phase!==0||day!==m||!Story15.days.includes(day)||s.ledger.some(e=>e.mode===k&&e.day===day))return null;
      if(k===8&&(![0,1,2,3,4].includes(i)||i>=3&&day!==1)||k===9&&(!Number.isInteger(i)||i<0||i>7))return null;
      const sc=scene(s),absent=!!(sc?.absent||sc?.missed||day===26&&sc?.remote);
      let sec=0,sat=0,load=0,self=0,trust=0,stable=0;
      if(!absent){
        if(k===9){sec=1;sat=1;} // sharing one mutual recollection, not collecting an object
        else if(i===1){
          const profile={0:[2,1,0,0,0,0],1:[2,1,0,0,0,0],2:[2,1,0,0,0,0],6:[2,1,0,0,0,0],7:[3,1,-3,0,1,0],11:[1,1,0,0,0,0],13:[2,1,0,0,0,0],15:[2,1,-2,0,1,1],18:[2,1,0,1,0,0],20:[3,2,-2,1,1,1],25:[2,1,-2,0,1,0],26:[1,1,0,0,0,0],27:[2,1,0,0,0,0],28:[2,1,0,0,0,0],29:[2,1,0,0,0,0]};
          [sec,sat,load,self,trust,stable]=profile[day];
          if([1,6].includes(day)&&Psychology26.careTrust(s)<60)sat++;
          if(day===7&&s.stats[2]>=55)sec=2; // task-specific, agreed aid, not universal more-is-better
        }else if(i===3||i===4){
          // Ingredients are the requested preferences; timing and pour precision are not.
          sec=i===3?-1:-2;sat=i===3?-1:-2;
        }else if(i===0){
          sec=-2-(s.stats[1]>=65?1:0);sat=-1;
          if([7,15,20,25].includes(day)){trust=-1;stable=-1;}
        }else{sec=1;load=-2;} // communicate a boundary rather than silently ignore
        s.stats[0]=clamp(s.stats[0]+sec);s.stats[3]=clamp(s.stats[3]+sat);s.load=clamp(s.load+load);
        if(self||trust)Psychology26.evidence(s,self,trust,day,false);
        if(stable)s.psych26.stability=clamp(s.psych26.stability+stable,10,90);
      }
      const after=snapshot(s),entry={day,mode:k,i,before,after,delta:changes(before,after),morning:null,absent};
      if(contextBefore){Psychology26.reflect(s,contextBefore);entry.context={before:contextBefore,after:Psychology26.context(s)};}
      s.ledger.push(entry);return entry;
    }
    const ctx=s.cfg.rules>=10?Narrative25.before(s,turn,k===0?scene(s):null):null;
    if(s.cfg.rules>=10&&k===4&&typeof m==="string"){
      if(i!==-1||!(m.startsWith("town:")&&Narrative25.validVisit(s,m.slice(5))||m.startsWith("initiative:")&&Narrative25.initiativeDay(s.day)&&/^[0-3]$/.test(m.slice(11))))return null;
    }
    if(k!==phase||![0,1,3,4,5,6].includes(k))return null;
    if(k===0&&i===-1&&balanceVersion===263&&sickDay(s)&&s.day!==29)skipSickMain(s);
    else if(k===0&&Number.isInteger(i)){
      choose(s,i,balanceVersion===252||balanceVersion===352);
      if(balanceVersion===352&&day===29&&s.phase!==phase&&!ctx?.sc?.absent){
        const shifts=[[2,1],[2,2],[0,-1],[-3,-2]][i];
        if(shifts){s.stats[0]=clamp(s.stats[0]+shifts[0]);s.stats[3]=clamp(s.stats[3]+shifts[1]);const h=s.history[day];h.after=s.stats.slice();h.delta=diff(s.stats,h.prev);h.pair=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];}
      }
    }
    if(k===1)closeDay(s,i,m,balanceVersion===231||balanceVersion===352,balanceVersion===352);
    if(k===3)bulletin(s,i);
    if(k===4)invite(s,i,balanceVersion===231);
    if(k===5)lifeEpisode(s,i,balanceVersion===263);
    if(k===6)dateReply(s,i);
    if(s.phase===phase&&s.day===day)return null;
    const current=snapshot(s),after=k===1&&s.day!==day&&s.nightSnapshot?s.nightSnapshot:current;
    const entry={day,mode:k,i,before,after,delta:changes(before,after),morning:s.day!==day?{before:after,after:current,delta:changes(after,current)}:null};
    if(ctx&&!(k===0&&i===-1)){if(s.cfg.rules>=11)ctx.repairedBefore=s.story.repaired.length;Narrative25.after(s,ctx,entry);if(s.cfg.rules>=11)Psychology26.observe(s,ctx,entry);}
    if(contextBefore){Psychology26.reflect(s,contextBefore);entry.context={before:contextBefore,after:Psychology26.context(s)};}s.ledger.push(entry);s.nightSnapshot=null;return entry;
  }
  // Rebuild from an append-only list of decisions so saved JSON cannot inject markup.
  function replay(c,turns) {
    if(!c||!["p","q","g","pg","style"].every(k=>Number.isInteger(c[k])&&c[k]>=0&&c[k]<(k.length===1&&"pq".includes(k)?4:3))||
      ![c.name,c.pname].every(v=>typeof v==="string"&&v.length<=28)||
      !Array.isArray(c.days)||c.days.length!==30||!c.days.every((n,d)=>Number.isInteger(n)&&n>=-1&&n<EVENTS.length&&(c.rules>=8||(d+1)%10||n===-1))||
      !Array.isArray(c.luck)||c.luck.length!==30||!c.luck.every(n=>Number.isInteger(n)&&Math.abs(n)<=100)||
      !Array.isArray(turns)||turns.length>(c.rules>=3?150:66))throw Error();
    const s=init(c);
    for(const [k,i,m,balanceVersion] of turns){
      if(!apply(s,[k,i,m,balanceVersion]))throw Error();
    }
    return s;
  }
  return {init,choose,closeDay,ending,replay,actions,clue,strain,bulletin,scene,defense,threatGain,tier,dates,episode,sickDay,invite,lifeEpisode,dateReply,travelChoices,snapshot,changes,apply};
})();
