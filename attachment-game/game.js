const app=document.querySelector("#app"),sheet=document.querySelector("#sheet");
const get=(k,f=null)=>{try{return JSON.parse(localStorage.getItem("fish-"+k))??f}catch{return f}};
let saved=true;
function put(k,v){try{localStorage.setItem("fish-"+k,JSON.stringify(v))}catch{saved=false}}
const params=new URLSearchParams(location.search);
const languages=["zh","en","ja"];
let l=languages.indexOf(params.get("lang")||get("language","zh"));
if(l<0)l=0;
const empty={name:"",pname:"",g:1,pg:1,p:1,q:2,style:1};
let c={...empty},s=null,turns=[],music=false,pending="",savedStory=null,old=false;
let relationshipMode="random",setupStep=0,beat=null,showTimers=[],sceneKey="",ritualDone=new Set();
Object.assign(W,{
  title:["我谈恋爱啦！","We’re Dating!","恋人ができた！"],
  opening:["恋爱的第一个月，和喜欢的人一起写下故事。","Write your first month of love, together.","大切な人と、恋が始まる一か月を。"],
  enter:["进入故事","Enter the story","物語へ"],roleNext:["确认角色，选择画风","Meet your characters","ふたりの外見を選ぶ"],
  previousStep:["返回角色设置","Back to roles","人物設定へ"], tapStory:["点击继续演出","Tap to continue the scene","タップして物語を進める"],
  respond:["此刻，你想说什么？","What would you say?","今、どう答える？"], narrator:["旁白","Narrator","ナレーション"],
  after:["这一刻的余韵","What lingers","この瞬間の余韻"],detailsScore:["查看本次变化","View this moment’s changes","今回の変化を見る"],
  closer:["有些温暖，留在了你们之间。","A little warmth stays between you.","ふたりの間に、温かさが残った。"],
  distance:["有些话，似乎还没有说完。","Something seems to remain unsaid.","まだ言葉にならない気持ちが残った。"],
  quiet:["这段经历，也成为了故事的一部分。","This moment becomes part of your story.","この瞬間も、ふたりの物語の一部になった。"],
  ritual:["一起点亮鱼灯","Light the lantern together","一緒に魚灯をともそう"],
  ritualHint:["触碰三颗微光，让鱼灯亮起来。","Touch the three sparks to light the lantern.","三つの光に触れて、魚灯をともそう。"],
  ritualDone:["灯亮了。","It’s glowing.","灯りがともった。"], skipMotion:["跳过演出","Skip animation","演出をスキップ"],
  copyright:["© 2026 Fan Yang（杨帆）· 保留所有权利","© 2026 Fan Yang · All rights reserved","© 2026 Fan Yang（楊帆）· All rights reserved"],
  paintHint:["触碰鱼灯的三处花纹，为第一盏灯上色。","Tap the three patterns to paint your first lantern.","三つの模様に触れて、最初の魚灯に色をつけよう。"],
  paintDone:["第一盏鱼灯有了属于你们的颜色。","Your first lantern has its own colors.","最初の魚灯に、ふたりの色がついた。"],
  signHint:["触碰两处签名位置，把你们的名字留在纪念纸上。","Tap the two signature spaces to leave your names on this keepsake.","二つの署名欄に触れて、記念の紙に名前を残そう。"],
  signDone:["两个人的笔迹留在了纸上。","Both your signatures remain on the page.","紙にふたりの筆跡が残った。"],
  windHint:["轻触三处微光，把风中的灯笼稳住。","Touch the three lights to steady the lantern in the breeze.","三つの光に触れて、風に揺れる灯りを支えよう。"],
  windDone:["摇晃的鱼灯慢慢安定下来。","The swaying lantern settles.","揺れていた魚灯が、ゆっくり落ち着いた。"],
  endGlow:["灯光映在河面上，这一个月的故事有了自己的颜色。","The river reflects your lantern. Your first month has found its own colors.","川面に灯りが映る。ふたりの一か月が、自分たちの色を見つけた。"]
});
Object.assign(W,{
selfReliant:["不用了……我自己来就好。","It’s okay… I can manage on my own.","大丈夫……自分でやるよ。"],
guarded:["……先让我自己想一想。","…Let me figure this out myself first.","……少し自分で考えさせて。"],
reassurance:["你还想和我一起吗？","Do you still want to do this with me?","まだ一緒にいてくれる？"],
sensitivity:["你心里一紧。刚才的语气，让你忍不住担心是不是哪里出了问题。","Your heart tightens. That tone makes you wonder if something is wrong.","胸がきゅっとする。さっきの口調が気になって、何かあったのかと不安になる。"],
reliableDone:["你带着包好的灯和油纸准时来到桥上。{p}看见你，肩膀放松下来。","You arrive at the bridge on time with the wrapped lantern and rain cover. {p} relaxes.","包んだ灯りと雨よけを持ち、時間どおり橋に着いた。{p}は肩の力を抜いた。"],
partnerChange:["恋人的依恋状态","Your partner’s attachment","恋人の愛着の状態"]
});
Object.assign(W,{"stat0":["一时的安心感","Felt security","一時的な安心感"],"stat1":["忧虑被弃的倾向","Fear of abandonment","見捨てられ不安"],"stat2":["回避亲密的倾向","Avoidance of intimacy","親密性回避"],"traits":["忧虑被弃和回避亲密的倾向会随相处经历逐渐改变。","Fear of abandonment and avoidance of intimacy gradually change through shared experiences.","見捨てられ不安と親密性回避は、ふたりの経験を通して少しずつ変わります。"],"roleNext":["选择人物","Choose characters","人物を選ぶ"],"previousStep":["返回画风选择","Back to art style","絵柄の選択へ"],"randomMode":["随机生成相处模式","Surprise me","ふたりの傾向をランダムに設定"],"customMode":["自定义相处模式","Customize our relationship","ふたりの傾向を自分で設定"],"randomHint":["让相处中的细节慢慢揭开彼此的性格。","Discover each other's tendencies as the story unfolds.","物語の中で少しずつお互いを知っていこう。"],"customHint":["自己决定两人的故事起点。","Choose both characters' starting tendencies.","ふたりの物語の出発点を選ぶ。"],"tonight":["夜深了，今天有哪些值得留在心里的瞬间？","Night falls. What would you like to remember about today?","夜になった。今日のどんな瞬間を心に残したい？"],"recall":["回忆今天和恋人的美好点滴","Remember our little moments today","今日の恋人との素敵なひとときを思い出す"],"imagine":["想象下一次一起约会的情景","Imagine our next date","次のデートを思い描く"],"notice":["翻看今天的聊天，想想没说出口的话","Read today's messages and think of words left unsaid","今日のやり取りを読み返し、言えなかった言葉を考える"],"rest":["放下手机，带着今天的回忆入睡","Put the phone down and drift off","スマホを置いて、今日の思い出を胸に眠る"],"promise":["发条晚安消息，约好明晚见","Say goodnight and plan tomorrow","おやすみを伝え、明日の夜に会う約束をする"],"keep":["去赴昨晚约好的河边散步","Go on yesterday's promised walk","昨夜約束した川辺の散歩へ"],"recallText":["你想起今天相处时的一个细节，把那一刻珍藏在心里。","You remember one small moment from today and hold it close.","今日の小さなひとときを思い出し、胸にしまった。"],"imagineText":["你想象下次见面时，想和{p}一起做什么。","You picture what you might do with {p} next time.","次に{p}と会ったら何をしようか、思い描いた。"],"inviteTitle":["今天想和恋人一起做什么？","What would you like to do together today?","今日は恋人と何をしよう？"],"inviteLine":["今天还有一点时间，要不要一起做点什么？","We've got a little time today. Shall we do something together?","今日はまだ少し時間があるね。何か一緒にしない？"],"inviteSkip":["今天各自安排时间","Spend today independently","今日はそれぞれの時間を過ごす"],"askDate":["今天要不要一起{activity}？","How about this today: {activity}?","今日は{activity}、どう？"],"acceptDate":["好啊！听起来不错。","Sounds good! I'd love to.","いいね！そうしよう。"],"dateBusy":["今天实在有点忙，可能不行。下次好吗？","I'm really busy today. Could we do it another time?","今日はちょっと忙しくて。また今度でもいい？"],"dateSpace":["我今天想留点时间给自己，不是不喜欢你。","I'd like some time to myself today. It doesn't mean I don't care.","今日は一人の時間がほしいな。嫌いになったわけじゃないよ。"],"dateWorry":["我有点拿不准，今天先不去了，好吗？","I'm not quite sure. Could we leave it for another day?","少し迷っていて。今日はやめておいてもいい？"],"dateOther":["今天不太方便，改天再约吧。","Today isn't a great day. Let's try another time.","今日は都合が悪いから、また今度にしよう。"],"dateTwist":["好像和原来想的不太一样呢。","This isn't quite what we planned, is it?","ちょっと予定と違っちゃったね。"],"dateReply0":["没关系，我们一起想想别的办法。","It's okay. Let's work something out together.","大丈夫。一緒に別の方法を考えよう。"],"dateReply1":["那今天就慢一点，别勉强。","Let's take it easy today, no pressure.","今日は無理せず、ゆっくりしよう。"],"dateReply2":["怎么又这样？你就不能配合我一次吗？","Again? Can't you go along with me for once?","また？一度くらい私に合わせてくれない？"],"dateAnswer0":["嗯，谢谢你愿意和我商量。","Thanks for talking it through with me.","うん、話し合ってくれてありがとう。"],"dateAnswer1":["好，今天就这样吧。","Okay, let's leave it there for today.","うん、今日はそうしよう。"],"dateAnswer2":["……我现在不知道该怎么回答。","…I don't know what to say right now.","……今は何と言えばいいか分からない。"],"episodeTitle":["生活里的小插曲","A little twist in life","日常の小さな出来事"],"ep0":["我听着呢。你已经很努力了，我们一起想办法。","I'm listening. You've worked hard. Let's think it through together.","聞いているよ。よく頑張ったね。一緒に考えよう。"],"ep1":["今天按你的节奏来，有事就告诉我。","Take today at your own pace. Let me know if you need anything.","今日は自分のペースでね。何かあったら言って。"],"ep2":["我也有自己的事，你先自己处理吧。","I have things to do too. Please handle it yourself for now.","私にも用事があるから、まず自分で何とかしてね。"],"epAnswer0":["谢谢你。跟你说完，好像没那么难受了。","Thanks. It feels a little easier after telling you.","ありがとう。話したら少し気が楽になった。"],"epAnswer1":["嗯，我想先缓一缓，晚点再说。","Okay. I'll take a moment and talk later.","うん、少し落ち着いてから話すね。"],"epAnswer2":["……知道了，我自己想办法。","…Okay. I'll figure it out myself.","……分かった。自分で何とかする。"],"level0":["非常低","Very low","非常に低い"],"level1":["较低","Low","低い"],"level2":["中等","Moderate","中程度"],"level3":["较高","High","高い"],"level4":["非常高","Very high","非常に高い"],"how1":["每天经历一个故事，邀请恋人约会，夜晚回味当天的点滴。每三天还有生活小插曲。第10、20、30天是关系转折点。","Live a scene each day, invite your partner on a date, and remember your day at night. Every three days brings a life event. Days 10, 20 and 30 are turning points.","毎日物語を進め、恋人をデートに誘い、夜には今日の思い出を振り返ります。3日ごとに日常の出来事、10・20・30日目に転機があります。"],"how2":["四项指标记录一时的安心感、忧虑被弃的倾向、回避亲密的倾向及关系满意度。数值只是游戏设定。","Four scores track felt security, fear of abandonment, avoidance of intimacy and relationship satisfaction. Values are fictional game parameters.","一時的な安心感、見捨てられ不安、親密性回避、関係満足度を記録します。数値はゲーム上の設定です。"],"nextNight":["今天也辛苦了。晚安，明天见。","You've done enough for today. Goodnight; see you tomorrow.","今日もお疲れさま。おやすみ、また明日。"]});
Object.assign(W,{pageNext:["下一页","Next","次へ"],pageBack:["上一页","Back","戻る"],pageTalk:["继续对白","Continue","会話を進める"],pageResults:["查看变化","View changes","変化を見る"],pageActivities:["今天想去哪里？","Where shall we go today?","今日はどこへ行こう？"],pageInfo:["这次的变化","Changes this time","今回の変化"],pageClose:["返回故事","Back to the story","物語へ戻る"],pageRitual:["完成，继续","Done, continue","できた、次へ"]});
Object.assign(W,{
travelTogether:["共同旅行","Travel together","一緒に旅行"],travelWhere:["这次想去哪里？","Where shall we travel?","今回はどこへ行こう？"],travelBack:["返回日常活动","Back to activities","日常の活動に戻る"],travelAsk:["我们找个时间一起去{place}旅行吧？","Shall we plan a trip to {place} together?","今度一緒に{place}へ旅行しない？"],coverTag:["心动日记 · 30天","A little love diary · 30 days","恋のダイアリー・30日間"],coverLine:["心动、误会、拥抱，还有那些没说出口的话。","Butterflies, misunderstandings, warm moments, and words left unsaid.","ときめき、すれ違い、ぬくもり、言えなかった言葉。"]
});
Object.assign(W,{
scoreYou:["你的心理状态","Your psychological state","あなたの心理状態"],
scorePartner:["恋人的心理状态","Your partner's psychological state","恋人の心理状態"],
scoreShared:["关系满意度（共同指标）","Relationship satisfaction (shared score)","関係満足度（ふたりの共通指標）"],
scoreBefore:["变化前","Before","変化前"],scoreAfter:["变化后","After","変化後"],scoreDelta:["本次变化","Change","今回の変化"],
scoreNoChange:["没有变化","Unchanged","変化なし"],scoreLegacy:["旧版存档未记录恋人的一时安心感。","This older save does not track the partner’s felt security.","旧バージョンのセーブでは恋人の一時的な安心感を記録していません。"],
scoreNote:["以下均为0–100的游戏指标，不是心理测验结果。关系满意度是双方共用的关系指标；其余指标分别记录两个人。","These fictional 0–100 scores are not psychological test results. Satisfaction is a shared relationship score; the other measures belong to each person separately.","0～100の数値はゲーム上の指標で、心理検査の結果ではありません。関係満足度は共通の指標で、ほかの指標はふたり別々に記録します。"],
scoreMorning:["次日早晨的自然变化（不计入昨晚的选择）","Next-morning changes (separate from last night’s choice)","翌朝の自然な変化（昨夜の選択とは別）"],
scoreEndDay:["当日结束时","At the end of the day","その日の終了時"],
scoreNow:["当前状态","Current state","現在の状態"],
scoreJournal:["当日的变化记录","Changes throughout the day","その日の変化の記録"],
scoreEvent:["主线剧情","Story event","物語の出来事"],
scoreDate:["日常约会","Date","デート"],
scoreReply:["约会回应","Response to date","デートへの返答"],
scoreEvening:["睡前时光","Before bed","眠る前のひととき"],
scoreBranch:["分支判定参考：当前状态与历史状态的加权值，并非此刻的卡片数值。","Branch reference: weighted current and past states, not the current card values.","分岐判定用の参考値：現在と過去の状態の加重値で、現在のカードの数値とは異なります。"],
scoreImpact:["关键事件的模型冲击参数（非最终变化量）","Milestone impact parameter (not the final score change)","転機の影響パラメータ（最終的な変化量ではありません）"],
level1:["较低","Low","やや低い"],level3:["较高","High","やや高い"]
});
const previous=["classic.html","story-v2.html","novel.html"];
const archive=()=>'<div class="archives">'+previous.map((p,i)=>`<a href="${p}">${i?t("stage"):t("classic")} · v${i+1}</a>`).reverse().join("")+"</div>";
const esc=x=>String(x).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const raw=k=>W[k][l];
function names(){
  const defaults=[["小杨","小谭"],["Xiao Yang","Xiao Tan"],["楊ちゃん","譚ちゃん"]];
  return [c.name||defaults[l][0],c.pname||defaults[l][1]];
}
function txt(line){return esc(line[l].replace(/\{(p|me)\}/g,(_,x)=>names()[x==="p"?1:0]))}
const t=k=>txt(W[k]);
const day=d=>t("day").replace("{n}",d+1);
const ok=()=>button("confirm",t("ok"),"primary");
const heading=title=>`<h2 id="sheetTitle">${title}</h2>`;
const colors=["#3f9281","#d98832","#8770ae","#dc5f68"];
const paths={
  edit:"M4 16 16 4q4-2 5 4L9 20l-6 1zM14 6l4 4M5 16l4 4",
  next:"M4 12h15m-6-7 7 7-7 7",
  close:"M5 5l14 14M19 5 5 19",tick:"M4 12l5 5L20 6",
  notice:"M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z",
  recall:"M4 7h6M4 7V2M4 7A9 9 0 1 1 3 15M12 7v6l3 1",
  imagine:"M7 14a5 5 0 0 1 0-10q6-5 10 1a5 5 0 0 1 0 10H8M9 19h1m-5 3h1",
  rest:"M20 16A9 9 0 0 1 9 3a10 10 0 1 0 11 13M16 4v6m-3-3h6",
  promise:"M3 6h18v15H3zM7 3v5m10-5v5M3 11h18m-12 5 2 2 4-4",
  back:"M2 11 12 3l10 8M5 10v11h5v-7h4v7h5V10",
  music:"M8 17V5l12-2v13M8 8l12-2M8 18c0 4-7 4-7 0s7-4 7 0M20 16c0 4-7 4-7 0s7-4 7 0",
  off:"M4 4l16 16M9 16V9M9 5l10-2v11M9 18c0 4-7 4-7 0s7-4 7 0",
  guide:"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20M9 9c0-4 7-4 6 0 0 2-3 2-3 5m0 3h.1",
  book:"M12 6Q6 3 2 5v14q4-2 10 1 5-3 10-1V5q-4-2-10 1v14",
  diary:"M6 3h14v18H6zM3 7h5M3 12h5M3 17h5m4-9h5",
  woman:"M12 2a7 7 0 1 1 0 14 7 7 0 0 1 0-14M12 16v6m-3-3h6",
  man:"M10 8a7 7 0 1 1 0 14 7 7 0 0 1 0-14M15 9l7-7m-6 0h6v6",
  other:"M12 8a7 7 0 1 1 0 14 7 7 0 0 1 0-14M12 8V2M9 2l6 4m0-4L9 6",
  heart:"M12 21C6 16 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 5-5 9-10 13Z",
  news:"M5 5h16v14H3V9h2zm0 4v10m4-10h8m-8 5h3m3 0h2",
  star:"M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z",
  mail:"M2 5h20v14H2zM3 6l9 7 9-7"
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" class="ic"><path d="${paths[k]}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function button(cmd,label,cls="",attr=""){return `<button type="button" class="${cls}" data-go="${cmd}" ${attr}>${label}</button>`}
const toggle=(cmd,label,active,cls="")=>button(cmd,label,cls,`aria-pressed="${active}"`);
function header(){
  const util=(cmd,title,ico)=>button(cmd,icon(ico),"round",`title="${t(title)}" aria-label="${t(title)}"`);
  return `<header>${s?button("back",icon("back")+"<span>"+t("back")+"</span>","pill"):""}
  <nav class="lang" aria-label="中文 English 日本語">${["中文","EN","日本語"].map((x,i)=>toggle("lang:"+i,x,l===i)).join("")}</nav>
  ${util("sound",music?"mute":"music",music?"music":"off")}${util("guide","guide","guide")}</header>`;
}
function credit(){
  const url="https://fanyang-psy.github.io/"+["zh.html","","ja.html"][l];
  return `<div class="credit"><span>${t("job")} <a href="${url}" target="_blank" rel="noopener noreferrer"><b>${t("author")}</b></a></span><span>${t("affiliation")}</span><a href="mailto:psy.fyang@gmail.com">${icon("mail")} psy.fyang@gmail.com</a>${button("credits",t("ai"),"credit-link")}<span class="copyright">${t("copyright")}</span></div>`;
}
function faces(style){return [c.g,c.pg].map((n,i)=>portraitCanvas(style,n,i)).join("")}
function cover(){
 if(setupStep===0)return '<section class="welcome"><p class="kicker">30 DAYS · 6 ENDINGS</p><h2>'+t("title")+'</h2><p class="lead">'+t("opening")+'</p>'+button("setup",t("enter")+icon("next"),"primary")+(savedStory?button("resume",icon("book")+t("resume")+" · "+(savedStory.phase===2?t("end"):day(savedStory.day)),"continue"):"")+'</section>';
 const gender=(k,title,f,i)=>'<div class="row"><label><span>'+t(f)+'</span><input autocomplete="off" maxlength="14" data-name="'+f+'" value="'+esc(names()[i])+'"></label><div class="gender"><span>'+t(title)+'</span><div class="genders">'+["woman","man","other"].map((key,i)=>toggle(k+":"+i,icon(key)+t(key),c[k]===i)).join("")+'</div></div></div>';
 if(setupStep===1){const art=[0,1,2].map(i=>toggle("style:"+i,'<div class="art">'+faces(i)+'</div><span>'+t("art"+i)+'</span>',c.style===i,"style opt"+i)).join("");return '<div class="setup"><div class="tag">01 / 02</div><h2>'+t("look")+'</h2><div class="styles">'+art+'</div>'+button("roles",t("roleNext")+icon("next"),"primary")+'</div>'}
 return '<div class="setup"><div class="tag">02 / 02</div><h2>'+t("setup")+'</h2>'+gender("g","you","name",0)+gender("pg","partner","pname",1)+'<div class="mode-cards">'+toggle("mode:random",'<b>'+t("randomMode")+'</b><small>'+t("randomHint")+'</small>',relationshipMode==="random","mode-card")+toggle("mode:custom",'<b>'+t("customMode")+'</b><small>'+t("customHint")+'</small>',relationshipMode==="custom","mode-card")+'</div>'+(relationshipMode==="custom"?button("edit",t("edit"),"primary mode-edit"):"")+button("start",t("start")+icon("next"),"primary")+button("roleback",t("previousStep"),"text-link")+'</div>'
}
function pageTitle(){
  return `<div class="logo"><span class="cover-kicker">♡ &nbsp; ${t("coverTag")} &nbsp; ♡</span><h1>${t("title")}</h1><p>${t("subtitle")}</p><div class="cover-rule">✦ ─── ♡ ─── ✦</div><span class="cover-line">${t("coverLine")}</span></div>`;
}
function statTile(v,i,prior=null,label=t("stat"+i)){
 if(v===null)return "";
 const level=t("level"+Game.tier(v)),change=prior===null?null:v-prior;
 return '<div class="stat-tile" style="--paint:'+colors[i]+'"><span class="stat-name">'+esc(label)+'</span><b class="stat-number">'+v+'</b><span class="stat-level">'+level+'</span><div class="stat-track" role="meter" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+v+'" aria-valuetext="'+v+' · '+level+'"><i style="width:'+v+'%"></i></div>'+(change===null?"":'<span class="stat-transition">'+prior+' → '+v+' <strong class="'+(change>0?"up":change<0?"down":"same")+'">'+(change>0?"+":"")+change+'</strong></span>')+'</div>'
}
function stats(values=s.stats){return '<div class="stats aligned-stats">'+values.map((v,i)=>statTile(v,i)).join("")+'</div>'}
function scorePanel(after,before=null){
 const group=(title,vals,old)=>'<section class="score-group"><h3>'+esc(title)+'</h3><div class="stats aligned-stats three-stats">'+vals.map((v,i)=>statTile(v,i,old?.[i]??null)).join("")+'</div></section>';
 return '<div class="score-panel">'+group(names()[0]+' · '+t("scoreYou"),after.player,before?.player)+group(names()[1]+' · '+t("scorePartner"),after.partner,before?.partner)+(after.partner[0]===null?'<p class="score-note">'+t("scoreLegacy")+'</p>':"")+'<section class="score-group shared-group"><div class="stats aligned-stats one-stat">'+statTile(after.satisfaction,3,before?.satisfaction??null,t("scoreShared"))+'</div></section><p class="score-note">'+t("scoreNote")+'</p></div>'
}
function beatScores(b){return scorePanel(b.record.after,b.record.before)+(b.record.morning?'<details class="morning-scores"><summary>'+t("scoreMorning")+'</summary>'+scorePanel(b.record.morning.after,b.record.morning.before)+'</details>':"")}

function coverArt(){
 return '<div class="cover-art"><svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="roseSky" x2=".3" y2="1"><stop stop-color="#fff4de"/><stop offset=".36" stop-color="#ffd5dd"/><stop offset=".7" stop-color="#f6aabd"/><stop offset="1" stop-color="#d9b9e7"/></linearGradient><radialGradient id="sunPink"><stop stop-color="#fffdf0"/><stop offset="1" stop-color="#fff3dd" stop-opacity="0"/></radialGradient></defs><rect width="800" height="900" fill="url(#roseSky)"/><circle cx="400" cy="280" r="315" fill="url(#sunPink)"/><g fill="none" stroke="#fff9ee" stroke-opacity=".6" stroke-width="50"><path d="M-70 710Q130 490 430 690T900 480"/><path d="M-80 755Q220 610 450 800T890 670" stroke-width="14"/></g><g fill="#fff9f0" opacity=".75">'+Array.from({length:20},(_,i)=>'<circle cx="'+(i*97%800)+'" cy="'+(i*131%900)+'" r="'+(4+i%5*3)+'"/>').join("")+'</g><g fill="#fff6ef" opacity=".6">'+[[25,100,1.2],[690,120,.75],[100,720,.7],[710,690,1.4]].map(([x,y,z])=>'<path transform="translate('+x+' '+y+') scale('+z+')" d="M0 36C-64 0-34-45 0-16C34-45 64 0 0 36Z"/>').join("")+'</g></svg><div class="cover-confetti" aria-hidden="true">'+Array.from({length:13},(_,i)=>'<i style="--x:'+(i*31%100)+'%;--y:'+(i*47%100)+'%;--d:'+(-i*.7)+'s">'+(i%3?"✧":"♡")+'</i>').join("")+'</div></div>'
}
function weatherFx(kind,mood){
  const rain=kind==="weather"&&mood==="tense";
  return '<div class="weather-fx '+(rain?"rain-fx":"petal-fx")+'" aria-hidden="true">'+Array.from({length:15},(_,i)=>'<i style="--x:'+(i*37%100)+'%;--d:'+(-i*.53)+'s;--dur:'+(3+i%4)+'s;--rot:'+(i*39%360)+'deg"></i>').join("")+'</div>'
}
function portraitCanvas(st,n,i,mood="calm"){return Characters.sprite(st,n,i,mood)}
function actorCards(mood){
 const ns=names(),def=beat?.reaction||((s&&s.phase!==2&&s.cfg.rules>=2)?Game.defense(s,beat?beat.day:s.day):"");
 const people=s?[[c.pg,1]]:[[c.g,0],[c.pg,1]];
 return '<div class="actors '+mood+(s?' first-person':'')+'">'+people.map(([n,i])=>{
 const expression=mood==="warm"?"happy":i&&["guarded","selfReliant"].includes(def)?"guarded":mood==="tense"||i&&def==="reassurance"?"worried":"calm";
 return '<figure class="actor a'+i+'"><div class="actor-frame">'+portraitCanvas(c.style,n,i,expression)+'</div><figcaption>'+esc(ns[i])+'</figcaption></figure>';
 }).join("")+'</div>'
}
function fishArt(){return '<svg viewBox="0 0 180 105" aria-hidden="true"><path d="M22 52Q68 2 124 52Q68 103 22 52L2 25V79Z" fill="#ffb85e" stroke="#c87b44" stroke-width="3"/><path d="M25 52H113M58 25Q80 52 58 80M84 25Q105 52 84 80" fill="none" stroke="#ffe8aa" stroke-width="3"/><circle cx="105" cy="43" r="4" fill="#65473a"/><path d="M122 52H158" stroke="#c87b44" stroke-width="3"/><circle cx="164" cy="52" r="4" fill="#f6d98f"/></svg>'}
function left(){
  if(!s)return '<section class="stage title-stage">'+coverArt()+weatherFx("","warm")+(setupStep===2?actorCards("warm"):pageTitle())+'</section>';
  let d=beat?beat.day:s.day,idx=[6,7,6,0,0,6,5,4,0,7,2,3,4,0,1,3,6,3,4,1,2,5,2,6,5,3,4,3,0,1][d]??0;
  let event=EVENTS[s.cfg.days[d]],isNews=beat?beat.mode===3:s.phase===3;
  if(isNews)idx=event?.kind==="weather"?5:2;
  let mood=beat?(beat.mood||"think"):s.phase===2?"warm":s.moments[d]?.route===0?"tense":s.moments[d]?.route===3?"warm":isNews&&event?.val<0?"tense":"think";
  if(beat?.mode===1||(!beat&&s.phase===1))idx=4;if(beat?.mode===4||beat?.mode===6||s.phase===6){const r=s.dates?.[d];if(r?.i>=0)idx=r.i>=8&&r.i<18?7:r.i>=18?[4,4,4][r.i-18]:[6,6,4,4,7,7,0,4][r.i]}if(beat?.mode===5||s.phase===5)idx=4;if(c.style===0&&idx>=4)idx=idx===6?0:idx===7?1:idx===5?3:2;
  const titleRaw=(isNews?event?.title:Game.scene(s,d)?.title)?.[0]||"";
  const propType=beat?.mode===1||d===0||(d+1)%10===0?"lantern":/消息|电话|等待|分别|迟到|来信|通知/.test(titleRaw)?"message":/礼物|署名|信|纸|画/.test(titleRaw)?"letter":/茶|饭|早餐|粥|糖/.test(titleRaw)?"steam":"";
  const propArt=propType==="message"?'<div class="phone-prop"><i></i><i></i><i></i></div>':propType==="letter"?'<div class="letter-prop">♡</div>':propType==="steam"?'<div class="cup-prop">♨</div>':fishArt();
  const src=idx>=4?"day":"places",bg='<div class="land"><div style="background-image:url(assets/'+src+'.webp);background-position:'+idx%2*100+'% '+Math.floor(idx%4/2)*100+'%"></div></div>';
  return '<section class="stage cinematic '+mood+'">'+bg+weatherFx(event?.kind,mood)+actorCards(mood)+'<div class="speech-layer" aria-live="polite"></div><div class="scene-light"></div><div class="prop '+(propType?"prop-show "+propType:"")+'">'+propArt+'</div><div class="shade"></div><div class="scene-caption">'+day(d)+' · '+(isNews?t("news"):beat?.mode===5||s.phase===5?t("episodeTitle"):beat?.mode===4||beat?.mode===6||s.phase===4||s.phase===6?t("inviteTitle"):txt(Game.scene(s,d).title))+'</div></section>';
}
function delta(ds){
  return `<div class="delta">${ds.map((n,i)=>n?`<span style="--paint:${colors[i]}">${t("stat"+i)} ${n>0?"+":""}${n}</span>`:"").join("")}</div>`;
}
function past(h){
  if(!h?.action)return "";
  const lines=[];
  if(h.plan)lines.push(t(h.plan));
  if(h.bridge)lines.push(t("bridge"));
  else if(h.plan!=="kept")lines.push(t(h.action+"Text"));
  if(h.pattern)lines.push(t(h.pattern>0?"patternGood":"patternBad"));
  return lines.join(" ");
}
function line(text){return `<p class="aside">${text}</p>`}
function reason(d){
  const m=s.moments[d],a=s.life[d];
  if(m)return `<div class="turn"><b>${icon("heart")}${t("turn")}</b>
    <details><summary>${t("why")}</summary><p>${t("route"+m.route)}</p>
    <p>${t("historyHelp")}</p><p>${t("scoreBranch")}</p>
    <p>${t("lead")} · ${t("stat1")} ${m.a} / ${t("stat2")} ${m.v}<br>${t("mate")} · ${t("stat1")} ${m.pa} / ${t("stat2")} ${m.pv}<br>${t("stat3")} ${m.t}</p>
    <p>${t("turnHelp")}</p></details>
    <small>${t("stat0")} ${m.u}　·　${t("scoreImpact")} ${m.impact>0?"+":""}${m.impact}</small></div>`;
  const n=s.mornings[d],sign=x=>x>0?"+"+x:x;
  return `<details class="wave"><summary>${t("today")} ${sign(n)}${a?"　·　"+t("wave")+" "+sign(a):""}</summary>${t("stat0")} · ${t("traits")} ${a?t("fade"):""}</details>`;
}
function context(){
  const hints=[],d=s.day;
  if(s.news[d]){
    const ev=EVENTS[s.cfg.days[d]];
    hints.push(txt(ev.choices[s.news[d].i][2])+delta(s.news[d].delta));
  }else if(s.history[d-1])hints.push(past(s.history[d-1]));
  if(EVENTS[s.cfg.days[d-1]]?.kind==="weather")hints.push(t("weather"));
  if(Game.clue(s))hints.push(t(Game.clue(s)));
  if(d===5)hints.push(t(s.load>=49?"hands":"company"));
  if(d===14)hints.push(txt(LAMPS[s.lamp][1]));
  return hints.length?`<div class="aside">${hints.join(" ")}</div>`:"";
}
function splitScene(text){
  const m=text.match(/“([^”]+)”|「([^」]+)」/);
  if(!m)return {before:text,speech:"",after:""};
  return {before:text.slice(0,m.index).trim(),speech:m[1]||m[2],after:text.slice(m.index+m[0].length).trim()};
}
function dialogue(name,body,cls=""){return '<div class="vn-dialog '+cls+'"><div class="vn-speaker">'+name+'</div><p>'+body+'</p></div>'}
function reveal(html,delay){return '<div class="reveal" data-reveal="'+delay+'" hidden>'+html+'</div>'}
function ritual(){
  const d=s.day,sign=d===9,paint=d===0,wind=d===19,kind=sign?"sign":paint?"paint":wind?"wind":"light",hint=sign?"signHint":paint?"paintHint":wind?"windHint":"ritualHint",done=sign?"signDone":paint?"paintDone":wind?"windDone":"ritualDone";
  const art=sign?'<div class="keepsake"><i></i><i></i><span>♡</span></div>':fishArt();
  const items=sign?names().map(esc):["✦","✧","✦"];
  return '<div class="lantern-task '+kind+'" data-done="'+done+'" data-progress="0"><p>'+t(hint)+'</p><div class="ritual-stage"><div class="lantern-image">'+art+'</div><div class="sparks">'+items.map((v,i)=>button("spark:"+i,v,"spark",'aria-label="'+esc(t(hint))+' '+(i+1)+'"')).join("")+'</div></div>'+button("ritualskip",t("skipMotion"),"text-link")+'</div>'
}
const sceneLines={"2":["你真的很想去学调色吧？那张小椅子，你看了好几次了。","You really want to learn mixing colors, don't you? I've seen you looking at that little chair.","調色を習いたいんだよね？ あの椅子、何度も見てたもんね。"],"4":["你刚才写得那么认真……怎么突然不说话了？","You were so focused on writing that… Why did you go quiet?","あんなに真剣に書いてたのに……急に黙ってどうしたの？"],"7":["啊？我以为是你去占位置的……现在怎么办？","Oh? I thought you were saving our spot… What do we do now?","え？ 場所を取るのはそっちだと思ってた……どうしよう？"],"8":["这盏怎么挂都不歪。要不要看看我是怎么系的？","This one stays straight. Want to see how I tied it?","これは傾かないんだ。結び方、見てみる？"],"12":["刚才练习的时候，你是不是有点在意我的表情？","Did my expression bother you while we were practicing?","さっき練習してた時、私の表情が気になった？"],"16":["第一天上工一定很忙吧。那明早的饭，我们改个时间？","Your first day will be busy. Shall we reschedule breakfast?","初出勤は忙しそうだね。明日の朝ごはん、時間を変えようか？"],"17":["你看，画袋里面还有一条小鱼。发现了吗？","Look, there's a tiny fish inside the bag too. Did you notice?","ほら、袋の中に小さな魚もいるよ。気づいた？"],"18":["你朋友什么时候来？我还没见过呢。","When is your friend coming? I haven't met them yet.","友だち、いつ来るの？ まだ会ったことないね。"],"20":["你怎么把那家小馆划掉了？是不是发生什么事了？","Why did you cross that restaurant off? Did something happen?","あのお店、消しちゃったの？ 何かあった？"],"21":["这几天都没能好好说话。今天终于有空了。","We haven't really talked these past few days. Finally, we have time.","ここ数日、ゆっくり話せなかったね。今日はようやく時間がある。"],"22":["那盏灯还没挂上……我也不知道该怎么开口。","The lantern's still not up… I don't really know where to start.","あの灯り、まだ掛けてないね……何から話せばいいんだろう。"],"23":["快看，你的名字就在这里！虽然字好小。","Look! Your name is right here, even if the print is tiny.","見て、名前がここにあるよ！ 字はすごく小さいけど。"],"24":["我还想在船上待一会儿。你很想去岛上吗？","I'd like to stay on the boat a bit longer. Do you really want to visit the island?","もう少し船にいたいな。島に行きたい？"],"25":["要不要我陪你坐一会儿？不说话也可以。","Want me to sit with you for a while? We don't have to talk.","少し隣にいようか？ 話さなくてもいいよ。"],"26":["夜课的事，你考虑得怎么样了？","How are you feeling about the evening classes?","夜の教室、どうするか考えた？"],"27":["这封信是那天写的……一直没找到机会给你。","I wrote this that day… I never found the right time to give it to you.","あの日書いた手紙なんだ……渡す機会がなくて。"],"28":["明天就一个月了。最后这张纸，我们一起找回来吧。","Tomorrow makes a month. Let's find that last sheet together.","明日で一か月だね。最後の一枚、一緒に探そう。"]};
const turnLines=[["我们能不能先把话说开？","Can we talk this through first?","まずちゃんと話さない？"],["你现在是怎么想的？我想听听。","What are you thinking right now? I'd like to hear.","今どう思ってる？ 聞かせてほしいな。"],["我想慢一点，找到舒服的距离。","I'd like to take it slowly and find a comfortable distance.","少しゆっくり、心地よい距離を見つけたい。"],["今天想和你一起留下一点回忆。","I'd like to make a little memory with you today.","今日は一緒に思い出を作りたいな。"]];
function eventPage(){
  const ticker=s.phase===3,scene=ticker?EVENTS[s.cfg.days[s.day]]:Game.scene(s),split=splitScene(scene.body[l].replace(/\{(p|me)\}/g,(_,x)=>names()[x==="p"?1:0]));
  const list=scene.choices.map(([k,caption],i)=>i===3&&!s.aware?"":button((ticker?"news:":"pick:")+i,'<span>'+txt(caption)+'</span>'+icon("next"),"option")).join("");
  const authored=!ticker&&sceneLines[s.day],fallback=!ticker&&s.moments[s.day]?turnLines[s.moments[s.day].route]:null;
  const main=authored?dialogue(t("narrator"),txt(scene.body),"narration"):split.before?dialogue(t("narrator"),esc(split.before),"narration"):"";
  const speech=authored?dialogue(esc(names()[1]),txt(authored),"spoken"):split.speech?dialogue(esc(names()[1]),esc(split.speech),"spoken")+(split.after?'<p class="story-tail">'+esc(split.after)+'</p>':""):fallback?dialogue(esc(names()[1]),txt(fallback),"spoken"):"";
  let key=s.day+":"+s.phase,task=!ticker&&(s.day===0||(s.day+1)%10===0)&&!ritualDone.has(key);
  const cues=[];
  if(s.history[s.day-1]){let p=past(s.history[s.day-1]);if(p)cues.push(p)}
  const clue=Game.clue(s);if(clue)cues.push(t(clue));
  if(!ticker&&s.day===5)cues.push(t(s.load>=49?"hands":"company"));
  if(!ticker&&s.day===14)cues.push(txt(LAMPS[s.lamp][1]));
  return '<div class="vn-event">'+(ticker?'<div class="tag">'+icon("news")+t("news")+'</div>':s.moments[s.day]?'<div class="tag">'+icon("heart")+t("turn")+'</div>':"")+'<h2>'+txt(scene.title)+'</h2>'+main+reveal((speech||"")+(cues.length?'<p class="story-tail">'+cues.join(" ")+'</p>':""),650)+reveal((task?ritual():"")+'<div class="choice-panel" '+(task?'hidden':'')+'><div class="tag">'+t("respond")+'</div><div class="answers">'+list+'</div></div>',speech?1550:950)+(ticker?'<small>'+t("fiction")+'</small>':"")+'<button class="cue-button text-link" data-go="cue">'+t("tapStory")+' ›</button></div>'
}
function outcome(d){
  const h=s.history[d];
  return txt(Game.scene(s,d).choices[h.i][2])+(h.extra?" "+t(h.extra):"")+(h.reliable?" "+t("reliableDone"):"");
}
function evening(){
  const d=s.day,last=d===29;
  const menu=Game.actions.map(key=>{
    const caption=key==="promise"&&s.due?"keep":key;
    return button("act:"+key,icon(key)+'<span>'+t(caption)+'</span>',"action",key==="notice"&&s.aware?"disabled":"");
  }).join("");
  return '<div class="night-view"><h2>'+t("tonight")+'</h2>'+dialogue(esc(names()[1]),t("nextNight"),"spoken")+(last?button("act:finish",icon("heart")+t("light"),"primary"):reveal('<div class="evening">'+menu+'</div>',650)+'<button class="cue-button text-link" data-go="cue">'+t("tapStory")+' ›</button>')+'</div>'
}

const placeIcons=["<rect x=\"7\" y=\"12\" width=\"50\" height=\"40\" rx=\"7\" fill=\"#9277a2\"/><rect x=\"12\" y=\"17\" width=\"40\" height=\"27\" rx=\"3\" fill=\"#fae3cd\"/><path d=\"M17 5v9M29 5v9M41 5v9M53 5v9M17 50v9M29 50v9M41 50v9M53 50v9\" stroke=\"#705a8c\" stroke-width=\"4\"/><path d=\"M27 23l15 8-15 8z\" fill=\"#c86e8c\"/>","<path d=\"M13 22h38l6 34H7z\" fill=\"#d68caa\"/><path d=\"M22 23V17a10 10 0 0 1 20 0v6\" stroke=\"#a9567a\" stroke-width=\"4\" fill=\"none\"/><path d=\"M32 43c-16-10-4-19 0-10 4-9 16 0 0 10\" fill=\"#fff2d6\"/>","<circle cx=\"32\" cy=\"34\" r=\"23\" fill=\"#f4e0c6\" stroke=\"#cb9d92\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"34\" r=\"15\" fill=\"#fff8e8\"/><path d=\"M23 28q10-12 18 0t-9 16q-15 0-9-16\" fill=\"#c99070\"/><path d=\"M8 8v48M54 8v48\" stroke=\"#8b6c86\" stroke-width=\"3\"/>","<path d=\"M16 21h32q8 0 12 24 1 12-9 8l-10-9H23l-10 9q-10 4-9-8 4-24 12-24\" fill=\"#9b9cc6\"/><path d=\"M14 34h13m-6-7v14\" stroke=\"#fff5eb\" stroke-width=\"4\"/><circle cx=\"43\" cy=\"31\" r=\"3\" fill=\"#ffe4a7\"/><circle cx=\"50\" cy=\"38\" r=\"3\" fill=\"#f6b7cd\"/>","<circle cx=\"46\" cy=\"17\" r=\"9\" fill=\"#f4c779\"/><path d=\"M2 47L22 18l15 24 10-15 15 20v12H2z\" fill=\"#83b6ac\"/><path d=\"M22 18l-8 14 8-3 7 3z\" fill=\"#fff7e7\"/><path d=\"M2 52q19-8 32 1t28-1v9H2z\" fill=\"#abd3de\"/>","<circle cx=\"47\" cy=\"15\" r=\"10\" fill=\"#f4bb87\"/><path d=\"M0 46L19 16l13 21L43 9l21 37\" fill=\"#8b9fbd\"/><path d=\"M43 9L34 25l9-4 7 5z\" fill=\"#fff7eb\"/><path d=\"M0 47q18-7 33 0t31-1v17H0z\" fill=\"#a0c9d7\"/>","<path d=\"M7 30L32 11l25 19-6 4H13z\" fill=\"#776a87\"/><path d=\"M14 32h36v19H14z\" fill=\"#fff0d9\"/><path d=\"M26 35h12v16H26z\" fill=\"#ca8c8b\"/><path d=\"M0 54q17-6 32 0t32 0v10H0z\" fill=\"#9dc9c9\"/>","<path d=\"M7 15q14-4 25 4 11-8 25-4v36q-14-4-25 4-11-8-25-4z\" fill=\"#fff2d8\" stroke=\"#b89db3\" stroke-width=\"3\"/><path d=\"M32 19v36M13 25l12 3m-12 5 12 3m14-8 12-3m-12 11 12-3\" stroke=\"#bf9bae\" stroke-width=\"2\" fill=\"none\"/>"],placeNames=[["电影院","Cinema","映画館"],["购物街","Shopping street","商店街"],["小餐馆","Restaurant","食堂"],["家里","At home","自宅"],["近郊湖畔","Lakeside","湖畔"],["洱海与大理","Erhai & Dali","洱海・大理"],["江南水乡","Water towns","江南の水郷"],["图书馆","Library","図書館"]];
const extraIcons=[
'<path d="M11 26h42v19q0 11-11 11H22Q11 56 11 45z" fill="#d99091"/><path d="M6 26h52M24 18h16M32 14v4M13 35H5M51 35h8" stroke="#a65873" stroke-width="4" stroke-linecap="round"/><path d="M23 10q-5-5 0-9M40 10q-5-5 0-9" fill="none" stroke="#c999a7" stroke-width="3"/>',
'<path d="M4 28L32 6l28 22v29H4z" fill="#d6a5b6"/><path d="M2 29L32 5l30 24" fill="none" stroke="#8c6a9c" stroke-width="5" stroke-linecap="round"/><rect x="25" y="36" width="14" height="21" rx="3" fill="#fff4dd"/><circle cx="15" cy="36" r="5" fill="#fff5d8"/><circle cx="49" cy="36" r="5" fill="#fff5d8"/>',
'<rect x="4" y="11" width="56" height="38" rx="8" fill="#aa91c1"/><rect x="9" y="16" width="46" height="28" rx="4" fill="#fff0db"/><path d="M27 22l14 8-14 8z" fill="#cc7595"/><path d="M22 55h20M32 49v6" stroke="#84658d" stroke-width="4" stroke-linecap="round"/>'];
function activityCard(go,label,place,art){return button(go,'<span class="place-art"><svg viewBox="0 0 64 64" aria-hidden="true">'+art+'</svg></span><b>'+esc(label)+'</b><small>'+esc(place)+'</small>',"place-card")}
function activityBoard(){
 const local=[["厨房","Kitchen","キッチン"],["朋友家","Friends’ home","友人宅"],["客厅","Living room","リビング"]];
 const ids=[0,1,2,3,4,7,18,19,20];
 return '<div class="place-choices"><div class="place-board" role="group" aria-label="'+esc(t("pageActivities"))+'">'+ids.map(i=>activityCard("invite:"+i,Game.dates[i][l],i>=18?local[i-18][l]:placeNames[i][l],i>=18?extraIcons[i-18]:placeIcons[i])).join("")+activityCard("travel",t("travelTogether"),"",placeIcons[5])+'</div>'+button("invite:-1",t("inviteSkip"),"text-link")+'</div>'
}
function travelBoard(){return '<div class="place-choices"><h2>'+t("travelWhere")+'</h2><div class="place-board travel-board">'+Game.travelChoices(s).map(i=>activityCard("invite:"+i,Game.dates[i][l],"",placeIcons[[5,4,5,6,4,6,5,6,4,6][i-8]])).join("")+'</div>'+button("travelBack",t("travelBack"),"text-link")+'</div>'}
function dateLine(i){if(i>=8&&i<18)return t("travelAsk").replace("{place}",esc(Game.dates[i][l]));return t("askDate").replace("{activity}",esc(l===0?Game.dates[i][l].replace(/^一起/,""):Game.dates[i][l]))}

function episodeText(i){const e=Game.episode(s);if(i===0){const special={cold:["我把粥放门口，你先休息吧。","I'll leave soup at your door. Get some rest.","お粥を玄関に置くね。ゆっくり休んで。"],boss:["一次批评不代表你做得不好。你之前的努力我都看见了。","One criticism doesn't erase all your work. I've seen how hard you've tried.","一度注意されたからって、全部だめなわけじゃない。頑張ってきたのを見ていたよ。"],exam:["我帮你带杯热饮。你按自己的节奏复习就好。","I'll bring you a hot drink. Study at your own pace.","温かい飲み物を持っていくね。自分のペースで勉強して。"],worktrip:["路上注意安全。到家给我发条消息就好。","Travel safely. Just message me when you get home.","気をつけてね。帰ったら連絡して。"],achievement:["太好了！你之前那么认真准备，真的值得开心。","That's wonderful! You worked so hard for this.","やったね！あんなに頑張って準備したんだもの。"],parents:["我可以坐在你旁边，不着急说话。","I can sit beside you. No need to talk yet.","隣にいるよ。無理に話さなくていい。"],friend:["去见朋友吧，回来再跟我讲讲。","Go see your friend. Tell me all about it later.","友人と会ってきてね。あとで話を聞かせて。"],lost:["先别急，我们一起回想最后一次用钥匙的地方。","No rush. Let's retrace where you last used the keys.","慌てないで。最後に鍵を使った場所を一緒に思い出そう。"]};if(special[e[0]])return txt(special[e[0]])}return t("ep"+i)}
function extraPage(){
 const p=s.phase;
 if(p===4)return '<div class="vn-event"><h2>'+t("inviteTitle")+'</h2>'+dialogue(esc(names()[0]),t("inviteLine"),"spoken")+reveal(activityBoard(),650)+'<button class="cue-button text-link" data-go="cue">'+t("tapStory")+' ›</button></div>';
 if(p===5){const e=Game.episode(s);return '<div class="vn-event"><div class="tag">'+t("episodeTitle")+'</div><h2>'+esc(e[1+l])+'</h2>'+dialogue(t("narrator"),txt(e.slice(4,7)),"narration")+reveal(dialogue(esc(names()[1]),txt(e.slice(7,10)),"spoken"),600)+reveal('<div class="answers">'+[0,1,2].map(i=>button("episode:"+i,episodeText(i),"option")).join("")+'</div>',1250)+'<button class="cue-button text-link" data-go="cue">'+t("tapStory")+' ›</button></div>'}
 const r=s.dates[s.day],d=Game.dates[r.i];return '<div class="vn-event"><h2>'+esc(d[l])+'</h2>'+(r.twist?dialogue(t("narrator"),txt(d.slice(6,9)),"narration"):"")+dialogue(esc(names()[1]),t(r.twist?"dateTwist":r.reason==="busy"?"dateBusy":r.reason==="space"?"dateSpace":r.reason==="worry"?"dateWorry":"dateOther"),"spoken")+reveal('<div class="answers">'+[0,1,2].map(i=>button("dateReply:"+i,t("dateReply"+i),"option")).join("")+'</div>',750)+'<button class="cue-button text-link" data-go="cue">'+t("tapStory")+' ›</button></div>'
}
function extraBeat(b){
 const r=s.dates?.[b.day],d=r&&r.i>=0?Game.dates[r.i]:null,e=b.mode===5?Game.episode(s):null;
 let player="",partner="",narration="",ds=[0,0,0,0];
 if(b.mode===4){if(r.i<0){player=t("inviteSkip");partner=t("dateAnswer1")}else{player=dateLine(r.i);partner=t(r.accepted?"acceptDate":r.reason==="busy"?"dateBusy":r.reason==="space"?"dateSpace":r.reason==="worry"?"dateWorry":"dateOther");if(r.accepted)narration=txt(d.slice(r.twist?6:3,r.twist?9:6))}ds=r.delta}
 if(b.mode===5){player=episodeText(b.i);partner=t("epAnswer"+b.i);ds=s.episodes[b.day].delta}
 if(b.mode===6){player=t("dateReply"+b.i);partner=t("dateAnswer"+b.i);ds=r.replyDelta}
 return '<div class="vn-response">'+dialogue(esc(names()[0]),player,"spoken")+reveal(dialogue(esc(names()[1]),partner,"spoken reaction")+(narration?'<p class="story-tail">'+narration+'</p>':""),650)+reveal('<div class="afterglow"><details><summary>'+t("detailsScore")+'</summary>'+beatScores(b)+'</details>'+button("beatnext",t("ok")+icon("next"),"primary")+'</div>',1750)+'<button class="cue-button text-link" data-go="cue">'+t("tapStory")+' ›</button></div>'
}
function renderReaction(response,b){
 if(b.mode===1){let r=s.dates?.[b.day],h=s.history[b.day],memory="";
 if(b.action==="recall"&&r?.accepted&&!r.twist)memory=txt(Game.dates[r.i].slice(3,6));
 else if(b.action==="recall"&&h?.delta?.[3]>0)memory=outcome(b.day);
 return dialogue(t("narrator"),(memory?memory+" · ":"")+response,"reaction")}
 const x=splitScene(response);return (x.before?dialogue(t("narrator"),x.before,"reaction"):"")+(x.speech?dialogue(esc(names()[1]),x.speech,"spoken reaction"):"")+(x.after?'<p class="story-tail">'+x.after+'</p>':"")
}
function beatPage(){
  if(beat.mode>=4)return extraBeat(beat);
  const b=beat,h=s.history[b.day];
  const response=b.mode===0?outcome(b.day):b.mode===3?txt(EVENTS[s.cfg.days[b.day]].choices[b.i][2]):b.action==="finish"?t("endGlow"):past(h)||t("tomorrow");
  const spoken=b.mode===0?txt(Game.scene(s,b.day).choices[b.i][1]):b.mode===3?txt(EVENTS[s.cfg.days[b.day]].choices[b.i][1]):b.action==="finish"?t("light"):t(b.action);
  const ds=[...b.record.delta.player,b.record.delta.satisfaction];
  const tone=ds[3]>0||ds[0]>0?"closer":ds[3]<0||ds[0]<0?"distance":"quiet";
  return '<div class="vn-response"><h2>'+t("reply")+'</h2>'+dialogue(esc(names()[0]),spoken,"spoken")+reveal((h?.reaction&&b.mode===0?dialogue(esc(names()[1]),t(h.reaction),"spoken defensive"):"")+(h?.sensitivity&&b.mode===0?dialogue(t("narrator"),t("sensitivity"),"narration"):"")+renderReaction(response,b),850)+reveal('<div class="afterglow"><div class="tag">'+t("after")+'</div><p>'+t(tone)+'</p><details><summary>'+t("detailsScore")+'</summary>'+beatScores(b)+(b.mode===0?reason(b.day):"")+'</details>'+button("beatnext",t("ok")+icon("next"),"primary")+'</div>',2100)+'<button class="cue-button text-link" data-go="cue">'+t("tapStory")+' ›</button></div>'
}
function stopShow(){for(const timer of showTimers)clearTimeout(timer);showTimers=[]}
function showAll(){stopShow();app.querySelectorAll("[data-reveal]").forEach(e=>{e.hidden=false;e.classList.add("shown")});app.querySelector(".cue-button")?.setAttribute("hidden","");focusSpeaker()}
let pageState=null;
function advanceReveal(){if(pageState)selectStoryPage(Math.min(pageState.index+1,pageState.pages.length-1))}
function selectStoryPage(index){
 if(!pageState)return;const st=pageState;st.index=index;
 st.pages.forEach((p,i)=>{p.hidden=i!==index;p.classList.toggle("shown",i===index)});
 const current=st.pages[index],next=st.next,task=current.querySelector(".lantern-task");
 const interactive=current.querySelector('button[data-go]');
 next.hidden=index===st.pages.length-1||!!interactive;
 if(task?.classList.contains("complete")&&index<st.pages.length-1)next.hidden=false;
 st.back.hidden=index===0;st.count.textContent=(index+1)+" / "+st.pages.length;
 next.textContent=t(task?.classList.contains("complete")?"pageRitual":current.querySelector(".spoken")?"pageTalk":"pageNext")+" ›";
 focusSpeaker();const paper=app.querySelector(".vn-main .paper");if(paper)paper.scrollTop=0;
}
function paginateStory(){
 pageState=null;
 const root=app.querySelector(".vn-event,.vn-response,.night-view");if(!root||!s)return;
 const segments=[],heading=[],notes=[];
 function take(n){
   if(n.nodeType!==1)return;
   if(n.matches(".cue-button"))return;
   if(n.matches("h2,.tag")&&!segments.length){heading.push(n);return}
   if(n.matches("small")){notes.push(n);return}
   if(n.matches("[data-reveal]")){Array.from(n.children).forEach(take);return}
   if(n.matches(".afterglow")){
     const details=n.querySelector("details"),done=n.querySelector('[data-go="beatnext"]');
     const body=document.createElement("div");body.className="afterglow outcome-page";
     Array.from(n.children).filter(x=>x!==details&&x!==done).forEach(x=>body.append(x));
     if(!body.textContent.trim()){const p=document.createElement("p");p.textContent=t("quiet");body.append(p)}
     const controls=document.createElement("div");controls.className="result-controls";
     if(details)controls.innerHTML=button("pageInfo",t("pageResults"),"text-link");
     if(done)controls.append(done);body.append(controls);
     const detailPage=document.createElement("div");detailPage.className="score-page";detailPage.hidden=true;
     if(details){const h=document.createElement("h2");h.textContent=t("pageInfo");detailPage.append(h);Array.from(details.children).filter(x=>x.tagName!=="SUMMARY").forEach(x=>detailPage.append(x));detailPage.insertAdjacentHTML("beforeend",button("pageReturn",t("pageClose"),"primary"))}
     segments.push(details?[body,detailPage]:[body]);return;
   }
   if(n.matches(".choice-panel"))n.hidden=false;
   segments.push([n]);
 }
 Array.from(root.children).forEach(take);if(!segments.length)return;
 const pages=segments.map((items,i)=>{const p=document.createElement("div");p.className="story-page";p.hidden=i!==0;for(const n of items)p.append(n);if(i===segments.length-1)for(const n of notes)p.append(n);return p});
 root.replaceChildren(...heading,...pages);
 const nav=document.createElement("div");nav.className="story-nav";
 nav.innerHTML=button("pagePrev","‹ "+t("pageBack"),"text-link")+'<span class="page-count" aria-live="polite"></span>'+button("cue",t("pageNext")+" ›","primary");
 root.append(nav);pageState={pages,index:0,next:nav.querySelector('[data-go="cue"]'),back:nav.querySelector('[data-go="pagePrev"]'),count:nav.querySelector(".page-count")};
 selectStoryPage(0);
}

function focusSpeaker(){
 const a=app.querySelector(".actors"),stage=app.querySelector(".cinematic");if(!a||!stage)return;
 const visible=[...app.querySelectorAll(".vn-dialog")].filter(x=>!x.closest("[hidden]")),ns=names();
 const speaker=x=>x.querySelector(".vn-speaker")?.textContent;
 const last=visible.filter(x=>ns.includes(speaker(x))).at(-1),partner=last&&speaker(last)===ns[1]?last:null;
 a.classList.toggle("partner-speaking",!!partner);a.classList.remove("player-speaking");
 const layer=stage.querySelector(".speech-layer");if(!layer)return;
 const markup=partner?'<div class="speech-bubble side1 current"><b>'+esc(ns[1])+'</b><p>'+esc(partner.querySelector("p").textContent)+'</p></div>':"";
 if(layer.innerHTML!==markup)layer.innerHTML=markup;
 stage.classList.toggle("has-speech",!!markup);
 for(const v of visible){v.classList.toggle("on-stage",v===partner);const page=v.closest(".story-page");if(page)page.classList.toggle("speaking-page",v===partner)}
}
function scrollDialogue(){focusSpeaker();const p=app.querySelector(".vn-main .paper");if(p&&typeof p.scrollTo==="function")p.scrollTo({top:p.scrollHeight,behavior:window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
function startShow(){stopShow();paginateStory()}
function game(){
  if(beat)return beatPage();
  if(s.phase===2){
    const index=Game.ending(s),[name,desc]=ENDINGS[index];
    return `<div class="final"><div class="tag">${t("end")} · 0${index+1}</div>
      <h2>${txt(name)}</h2>${icon("heart")}
      <p class="prose">${txt(desc)}</p>
      <p>${t("collected")} ${unlocked.size} / 6</p>
      <div class="marks">${ENDINGS.map((a,i)=>`<span class="${unlocked.has(i)?"found":""}" title="${unlocked.has(i)?txt(a[0]):"?"}">${icon("star")}</span>`).join("")}</div>
      ${button("diary",icon("diary")+t("curve"),"text-link")}
      ${button("back",t("again")+icon("next"),"primary")}</div>`;
  }
  const info=s.load>=55?"busy":s.load>=33?"normal":"calm";
  return `<div class="tracker"><b>${day(s.day)} / 30</b><span>${s.aware?"✧ "+t("ready")+" · ":""}${t(info)}</span></div>
    <div class="track">${Array.from({length:30},(_,i)=>`<i class="${s.day>=i?"on":""}"></i>`).join("")}</div>
    ${s.phase===1?evening():s.phase>=4?extraPage():eventPage()}`;
}
function render(scroll=false){
  document.documentElement.lang=["zh-CN","en","ja"][l];
  document.title=t("title")+" · "+t("subtitle");
  stopShow();document.body.className=s?(s.phase===2&&!beat?"playing end":s.phase===1?"playing dusk":"playing"):"landing";
  app.innerHTML=header()+`<main class="${s?"vn-main":setupStep===0?"cover-main":"setup-main"}">${left()}<section class="paper" aria-live="polite"><div class="tape"></div>${s?game():cover()}</section></main>
    <footer><div class="links">${s?button("diary",icon("diary")+t("diary"),"pill"):""}${button("book",icon("book")+t("book"),"pill")}${old&&!s?button("archive",t("older"),"pill"):""}</div>${credit()}</footer>
    ${saved?"":'<div class="storage">'+t("nostore")+"</div>"}`;
  startShow();mountPortraits();if(s)focusSpeaker();if(scroll)window.scrollTo(0,0);
}
function drawChart(){
 const arr=[s.initial,...s.ledger.filter(r=>r.mode===1).map(r=>r.after)],last=Game.snapshot(s);
 if(JSON.stringify(arr.at(-1))!==JSON.stringify(last))arr.push(last);
 const chart=(rows,labels,cols)=>'<svg class="chart" viewBox="0 0 500 138" role="img" aria-label="'+t("curve")+'"><path d="M10 8V128H490" fill="none" stroke="#c9b3a0"/>'+cols.map((col,i)=>rows.some(a=>a[i]===null)?"":'<polyline points="'+rows.map((a,k)=>(10+k*478/Math.max(1,rows.length-1))+","+(127-a[i]*1.18)).join(" ")+'" stroke="'+col+'" stroke-width="3" stroke-linejoin="round" fill="none"/>').join("")+'</svg><div class="legend">'+cols.map((col,i)=>rows[0][i]===null?"":'<span style="--paint:'+col+'">'+labels[i]+' '+rows[0][i]+' → '+rows.at(-1)[i]+'</span>').join("")+'</div>';
 return '<h3>'+esc(names()[0])+' · '+t("scoreYou")+'</h3>'+chart(arr.map(a=>[...a.player,a.satisfaction]),[0,1,2,3].map(i=>t("stat"+i)),colors)+'<h3>'+esc(names()[1])+' · '+t("scorePartner")+'</h3>'+chart(arr.map(a=>a.partner),[0,1,2].map(i=>t("stat"+i)),colors.slice(0,3))
}
function diary(){
 const titles={0:"scoreEvent",1:"scoreEvening",3:"news",4:"scoreDate",5:"episodeTitle",6:"scoreReply"};
 const entries=Array.from({length:s.day+1},(_,d)=>{
 const ledger=s.ledger.filter(r=>r.day===d);if(!ledger.length)return "";
 return '<details><summary>'+day(d)+'</summary>'+ledger.map(r=>'<details class="journal-event"><summary>'+t(titles[r.mode])+(r.mode===4&&r.i>=0?" · "+esc(Game.dates[r.i][l]):"")+'</summary>'+scorePanel(r.after,r.before)+(r.morning?'<details><summary>'+t("scoreMorning")+'</summary>'+scorePanel(r.morning.after,r.morning.before)+'</details>':"")+'</details>').join("")+'</details>'
 }).reverse().join("");
 return heading(t("diary"))+'<h3>'+t("scoreNow")+'</h3>'+scorePanel(Game.snapshot(s))+drawChart()+entries
}

function edit(){
  return heading(t("profile"))+`<p>${t("profileHint")}</p>`+
  ["name","pname"].map((k,i)=>{
    const pk=["p","q"][i];
    return `<div class="fields"><label>${t(k)}<input maxlength="14" autocomplete="off" id="${k}" value="${esc(c[k])}" placeholder="${esc(names()[i])}"></label>
    <label>${t(pk)}<select id="${pk}">${[0,1,2,3].map(j=>`<option value="${j}" ${j===c[pk]?"selected":""}>${t("type"+j)}</option>`).join("")}</select></label></div>`;
  }).join("")+ok();
}
function modal(key,focus){
  let body;
  switch(key){
    case "edit":body=edit();break;
    case "diary":body=diary();break;
    case "book":body=heading(t("book"))+line(t("note"))+RESEARCH.map((r,i)=>`<details ${!i?"open":""}><summary>${i+1}. ${txt(r.title)}</summary><p>${txt(r.text)}</p><p class="ref" lang="en">${r.ref} <a href="https://doi.org/${r.doi}" target="_blank" rel="noopener noreferrer">https://doi.org/${r.doi}</a></p></details>`).join("");break;
    case "guide":body=heading(t("guide"))+["how1","how2","turnHelp","endingHelp","how3","fiction","note","storage"].map(x=>`<p>${t(x)}</p>`).join("")+button("book",icon("book")+t("book"),"text-link")+button("credits",t("credits"),"text-link");break;
    case "credits":body=heading(t("credits"))+credit()+["about","note","storage"].map(x=>`<p>${t(x)}</p>`).join("")+button("archive",t("archives"),"text-link");break;
    case "archive":body=heading(t("archives"))+archive();break;
    case "due":body=heading(t("remind"))+button("plan:yes",t("tell"),"primary")+button("plan:no",t("silent"),"text-link");break;
    case "replace":body=heading(t("again"))+"<p>"+t("overwrite")+"</p>"+button("begin",t("start"),"primary")+button("resume",t("resume"),"text-link");break;
  }
  sheet.innerHTML=button("close",icon("close"),"round cross",`aria-label="${t("close")}"`)+body;
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
  if(key==="edit")sheet.querySelector(focus==="1"?"#pname":"#name").focus();
}
const existing=get("endings",[]);
const unlocked=new Set(Array.isArray(existing)?existing.filter(x=>Number.isInteger(x)&&ENDINGS[x]):[]);
function sync(){
  savedStory=s;
  put("save",{cfg:s.cfg,turns});
  if(s.phase===2){unlocked.add(Game.ending(s));put("endings",[...unlocked])}
}
function play(turn){
  const [mode,i,m]=turn;const d=s.day;
  const sc=mode===0?Game.scene(s):mode===3?EVENTS[s.cfg.days[d]]:null;
  const k=sc?.choices[i]?.[0]||i;
  const record=Game.apply(s,turn);
  if(!record)return;
  turns.push(turn);sync();
  const ds=[...record.delta.player,record.delta.satisfaction];
  beat={day:d,mode,i,action:i,record,reaction:mode===0?s.history[d].reaction:"",mood:["pressure","withdraw","hide"].includes(k)||ds[3]<0?"tense":["safe","date","growth","repair","depend","full","celebrate","team","finish","esteem","reliable"].includes(k)||ds[3]>0?"warm":"think"};
  Music.play(s.phase===2?"end":mode===1?"next":"choice");
  render(true);
}
function handle(e){
  const b=e.target.closest("button[data-go]");
  if(!b||b.disabled)return;
  const [k,x]=b.dataset.go.split(":");
  if(k==="travel"||k==="travelBack"){if(!s||s.phase!==4||!pageState)return;const node=pageState.pages[pageState.index].querySelector(".place-choices");if(node)node.outerHTML=k==="travel"?travelBoard():activityBoard();return}
  if(k==="cue"){advanceReveal();return}
  if(k==="pagePrev"){if(pageState)selectStoryPage(Math.max(0,pageState.index-1));return}
  if(k==="pageInfo"||k==="pageReturn"){const page=pageState?.pages[pageState.index],detail=page?.querySelector(".score-page"),outcome=page?.querySelector(".outcome-page");if(detail&&outcome){detail.hidden=k==="pageReturn";outcome.hidden=k==="pageInfo";focusSpeaker();const p=app.querySelector(".vn-main .paper");if(p)p.scrollTop=0}return}
  if(k==="beatnext"){beat=null;render(true);return}
  if(k==="spark"||k==="ritualskip"){const task=b.closest(".lantern-task");if(k==="spark"){b.disabled=true;b.classList.add("lit");task.querySelector(".lantern-image").classList.add("lit");task.dataset.progress=String(task.querySelectorAll(".spark:disabled").length);Music.play("tap")}if(k==="ritualskip"||task.querySelectorAll(".spark:disabled").length===task.querySelectorAll(".spark").length){ritualDone.add(s.day+":"+s.phase);task.querySelector("p").textContent=t(task.dataset.done||"ritualDone");task.classList.add("complete");task.querySelectorAll("button").forEach(x=>x.hidden=true);if(pageState){pageState.next.hidden=false;pageState.next.textContent=t("pageRitual")+" ›"}else if(task.nextElementSibling){task.nextElementSibling.hidden=false;task.nextElementSibling.classList.add("shown")}}return}
  if(k==="mode"){relationshipMode=x;if(x==="custom")return modal("edit");render(true);return}
  if(k==="setup"||k==="roles"||k==="roleback"){setupStep=k==="setup"?1:k==="roles"?2:1;render(true);return}
  if(k==="sound"){music=Music.set(!music);Music.play("tap");b.innerHTML=icon(music?"music":"off");b.setAttribute("aria-label",b.title=t(music?"mute":"music"));return}
  if(["invite","episode","dateReply"].includes(k))return play([{invite:4,episode:5,dateReply:6}[k],+x]);
  if(k==="pick"||k==="news")return play([k==="news"?3:0,+x]);
  if(k==="act"){
    if(s.due&&x!=="promise"&&x!=="finish"){pending=x;return modal("due")}
    return play([1,x]);
  }
  Music.play("tap");
  if(["credits","guide","book","edit","diary","archive"].includes(k))return modal(k,x);
  if(k==="close")return sheet.close();
  if(k==="start"&&savedStory&&savedStory.phase!==2)return modal("replace");
  if(k==="confirm"){
    for(const f of ["name","pname","p","q"]){
      const val=sheet.querySelector("#"+f).value.trim();
      c[f]=f.length===1?+val:val;
    }
  }
  if(sheet.open)sheet.close();
  if(k==="plan")return play([1,pending,x==="yes"]);
  if(k==="lang"){l=+x;put("language",languages[l]);history.replaceState(null,"",location.pathname+"?lang="+languages[l])}
  if(["style","g","pg"].includes(k))c[k]=+x;
  if(k==="back"){s=null;beat=null;setupStep=0;relationshipMode="random";c={...c};delete c.days;delete c.luck}
  if(k==="resume"){s=savedStory;beat=null;c={...s.cfg}}
  if(k==="start"||k==="begin"){turns=[];beat=null;ritualDone.clear();s=Game.init({...c,p:relationshipMode==="random"?-1:c.p,q:relationshipMode==="random"?-1:c.q,rules:4});c={...s.cfg};sync()}
  render(["start","begin","back","resume"].includes(k));
  if(e.detail===0){
    const target=app.querySelector('[data-go="'+b.dataset.go+'"]')||app.querySelector(".paper button");
    target?.focus({preventScroll:true});
  }
}
sheet.addEventListener("click",e=>{if(e.target===sheet&&e.clientX<sheet.getBoundingClientRect().left)sheet.close()});
document.addEventListener("click",handle);
app.addEventListener("input",e=>{if(e.target.dataset.name)c[e.target.dataset.name]=e.target.value.trim()});
app.addEventListener("focusin",e=>{if(e.target.dataset.name)e.target.select()});
try{
  old=previous.some((_,i)=>!!localStorage.getItem("attachment-game-v"+(i+1)));
  const data=get("save");
  if(data){savedStory=Game.replay(data.cfg,data.turns);turns=data.turns;c={...savedStory.cfg};delete c.days;delete c.luck}
}catch{}

function mountPortraits(){/* SVG sprites are rendered directly; no image loading or masks. */}
const vnStyle=document.createElement("style");vnStyle.textContent="\n[hidden]{display:none!important}\n.title-stage{background:#b9deeb!important}\n.cover-art,.cover-art svg{position:absolute;inset:0;width:100%;height:100%}\n.cover-sun{position:absolute;inset:0;background:radial-gradient(circle at 66% 28%,#fff8d355,transparent 32%);animation:vnGlow 6s ease-in-out infinite;pointer-events:none}\n.title-stage .logo{top:34%;bottom:auto;left:6%;width:88%;text-align:center}\n.title-stage .logo p{justify-content:center;color:#395b62;text-shadow:0 1px 3px #fff8}\n.title-stage .logo p:before{background:#395b62}\n.title-stage .logo h1,html[lang] .title-stage .logo h1{color:#fffdf4;text-shadow:0 2px 2px #a85a66,0 3px 16px #995f72a0;font-weight:700;font-size:clamp(40px,6vw,90px);letter-spacing:.03em}\n.welcome .kicker{letter-spacing:.2em;color:#b36d63;font-size:12px;font-weight:700}\n.welcome h2{font-size:clamp(32px,4vw,55px);color:#28594e;line-height:1.3}\n.welcome .primary,.setup .primary{margin-top:22px}\n.copyright{width:100%;justify-content:center}\n.cinematic .land{animation:vnScene 5s ease-out both}\n.cinematic .shade{background:linear-gradient(transparent 65%,#102121b8)}\n.actors{position:absolute;inset:14% 3% 15%;display:flex;align-items:center;justify-content:center;gap:5%;z-index:2;pointer-events:none}\n.actor{position:relative;display:flex;flex-direction:column;align-items:center;margin:0;width:44%;max-width:270px;transition:transform .7s ease,filter .7s ease;animation:vnEnter .65s ease both}\n.actor.a1{animation-delay:.16s}\n.actor-frame{position:relative;width:100%;aspect-ratio:1;border:2px solid #fff8;border-radius:24% 24% 13% 13%;overflow:hidden;box-shadow:0 15px 35px #132d3955;background:#fff5}\n.actor .face{width:100%;height:100%;aspect-ratio:1;display:block;background-size:300% 200%;animation:vnBreathe 4s ease-in-out infinite}\n.actor.a1 .face{animation-delay:-1.8s}\n.actor figcaption{color:#fffef5;font-size:clamp(12px,1.4vw,18px);font-weight:700;background:#263a42ad;border:1px solid #ffffff44;border-radius:20px;margin-top:9px;padding:4px 13px;text-shadow:0 1px 2px #000;max-width:100%;overflow-wrap:anywhere}\n.actors.warm .a0{transform:translateX(8%) rotate(2deg)}.actors.warm .a1{transform:translateX(-8%) rotate(-2deg)}\n.actors.tense .a0{transform:translateX(-6%) rotate(-3deg);filter:saturate(.75)}.actors.tense .a1{transform:translateX(6%) rotate(3deg);filter:saturate(.75)}\n.actors.think .a1{transform:rotate(-2deg)}\n.emotion{position:absolute;right:10%;top:7%;font:bold clamp(18px,4vw,44px) Georgia,serif;color:#fff9e7;text-shadow:0 2px 7px #ad6468;animation:vnEmotion 2s ease-in-out infinite}\n.actors.tense .emotion{color:#eaf3ff;text-shadow:0 2px 7px #495f8f}\n.scene-light{position:absolute;inset:0;z-index:1;pointer-events:none;transition:background .6s}\n.cinematic.warm .scene-light{background:radial-gradient(ellipse at 50% 48%,#ffd58f50,transparent 58%);animation:vnGlow 3s infinite}\n.cinematic.tense .scene-light{background:#5874a125}\n.weather-fx{position:absolute;inset:0;z-index:3;overflow:hidden;pointer-events:none}\n.weather-fx i{position:absolute;left:var(--x);top:-20px;background:#ffdee5b5;width:9px;height:16px;border-radius:80% 10% 80% 10%;animation:vnPetal var(--dur) var(--d) linear infinite;transform:rotate(var(--rot))}\n.rain-fx i{height:35px;width:2px;border-radius:2px;background:#d5edff9c;animation-duration:1.1s}\n.scene-caption{position:absolute;bottom:6%;left:7%;right:7%;z-index:4;color:white;font-weight:650;text-shadow:0 2px 5px #111;font-size:clamp(14px,2vw,23px)}\n.prop{position:absolute;bottom:14%;left:41%;width:18%;z-index:4;pointer-events:none;opacity:0}\n.prop-show{opacity:1;animation:vnFloat 3s ease-in-out infinite;filter:drop-shadow(0 0 13px #ffb849)}\n.prop svg{width:100%}\n.vn-dialog{background:#fffef9;border:1px solid #d5e0d7;border-radius:16px;padding:16px 18px;margin:12px 0;box-shadow:0 5px 22px #2943380c}\n.vn-dialog p{margin:6px 0 0;font-size:18px;line-height:1.8}\n.vn-dialog.narration{border:0;background:transparent;padding:6px 0;box-shadow:none}\n.vn-speaker{font-size:12px;font-weight:750;letter-spacing:.09em;color:#a85e53}\n.vn-dialog.spoken{border-left:3px solid #ca9386}\n.vn-dialog.reaction{border-left:3px solid #65a08a;background:#f5fbf4}\n.story-tail{font-size:14px;color:#63736a;line-height:1.7}\n.shown{animation:vnReveal .5s ease both}\n.choice-panel .tag{margin:18px 0 9px}\n.option{justify-content:space-between;text-align:left;gap:14px;border-radius:15px!important;min-height:60px!important;background:#fffdf7!important;box-shadow:0 4px 12px #293d3109!important}\n.option:hover{background:#e8f1e9!important;transform:translateX(3px)}\n.option span{flex:1}.option .ic{flex:0 0 19px}\n.choice-panel.shown .option,.shown .option{animation:vnReveal .45s ease both}.shown .option:nth-child(2){animation-delay:.1s}.shown .option:nth-child(3){animation-delay:.2s}\n.afterglow{background:#edf3ed;padding:17px;border-radius:15px;margin-top:17px}\n.afterglow p{font-size:18px;margin:8px 0}\n.afterglow details .stats{position:static!important;width:100%;padding:10px;margin:8px 0;box-shadow:none;background:#fff9}\n.afterglow .primary{margin-top:12px}\n.lantern-task{margin:14px 0;padding:15px;border-radius:18px;text-align:center;background:linear-gradient(150deg,#fff1d4,#f9e3d9);border:1px solid #e7c5a2}\n.lantern-image{width:116px;margin:0 auto;filter:saturate(.65);transition:filter .7s,transform .7s}.lantern-image.lit{filter:drop-shadow(0 0 17px #ffae38) saturate(1.3);transform:scale(1.08)}\n.lantern-image svg{width:100%}.sparks{display:flex;justify-content:center;gap:14px}\n.spark{border-radius:50%!important;width:48px;height:48px;display:grid;place-items:center;font-size:25px!important;color:#a56b30;background:#fff8dc!important;border:1px solid #dbb77e!important;animation:vnGlow 2s infinite}\n.spark.lit{background:#ffc46f!important;color:#fff;animation:none}.lantern-task.complete .lantern-image{animation:vnFloat 2.6s infinite}\n.night-view .action small{display:none}.night-view .action{min-height:56px}\n@keyframes vnGlow{50%{opacity:.55}}@keyframes vnPetal{to{top:110%;transform:translateX(65px) rotate(calc(var(--rot) + 250deg))}}@keyframes vnBreathe{50%{transform:scale(1.035) translateY(-1px)}}@keyframes vnEnter{from{opacity:0;translate:0 14px}to{opacity:1;translate:0 0}}@keyframes vnEmotion{50%{transform:translateY(-6px);opacity:.65}}@keyframes vnReveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes vnFloat{50%{transform:translateY(-8px) rotate(-4deg)}}@keyframes vnScene{from{scale:1.04}to{scale:1}}\n@media(max-width:900px){.playing .stage.cinematic{height:min(70vw,410px);overflow:hidden;margin-bottom:0}.actors{inset:5% 6% 12%;gap:9%}.actor{width:38%;max-width:175px}.actor-frame{border-radius:18px}.actor figcaption{margin-top:3px;padding:1px 9px}.scene-caption{bottom:3%;font-size:13px}.title-stage .logo{top:30%}.title-stage .logo h1,html[lang] .title-stage .logo h1{font-size:clamp(34px,10vw,64px)}.vn-dialog p{font-size:16px}.vn-dialog{padding:13px}.afterglow details .stats{bottom:auto}.playing .paper{padding-top:15px}}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n";vnStyle.textContent+=".lantern-task.paint .lantern-image:not(.lit){filter:grayscale(.85)}.lantern-task.wind .lantern-image{animation:vnWind .9s ease-in-out infinite}.lantern-task.wind.complete .lantern-image{animation:vnFloat 3s infinite}.keepsake{height:94px;background:#fff9e8;border:1px solid #dec5a4;border-radius:5px;box-shadow:0 5px 12px #946e4f22;display:grid;place-content:center;gap:12px;transform:rotate(-3deg)}.keepsake i{display:block;width:78px;border-bottom:1px solid #baa48b}.keepsake span{color:#c4776d}.lantern-task.sign .spark{width:auto;min-width:70px;max-width:46%;padding:8px 12px;font-size:14px!important;border-radius:8px!important;overflow-wrap:anywhere}.lantern-task.sign.complete .keepsake{background:#fff2cd}@keyframes vnWind{50%{transform:rotate(9deg) translateX(8px)}}@media(prefers-reduced-motion:reduce){.lantern-task.wind .lantern-image{animation:none}}";vnStyle.textContent+="\n.ritual-stage{position:relative;width:210px;height:124px;margin:8px auto 12px}\n.ritual-stage .lantern-image{position:absolute;width:100%;height:100%;inset:0;display:grid;place-items:center}\n.ritual-stage .lantern-image svg{width:100%}\n.ritual-stage .sparks{position:absolute;inset:0;display:block}\n.ritual-stage .spark{position:absolute;width:38px;height:38px;font-size:21px!important;min-height:0;padding:0;box-shadow:0 2px 15px #f4b85f80;border:1px solid #fff7}\n.ritual-stage .spark:nth-child(1){left:23%;top:40%}.ritual-stage .spark:nth-child(2){left:46%;top:20%}.ritual-stage .spark:nth-child(3){left:64%;top:47%}\n.ritual-stage .spark.lit{opacity:.55;transform:scale(.82);filter:drop-shadow(0 0 10px #ffba47)}\n.lantern-task[data-progress=\"1\"] .lantern-image{filter:drop-shadow(0 0 7px #ffc66e) saturate(.7)}\n.lantern-task[data-progress=\"2\"] .lantern-image{filter:drop-shadow(0 0 12px #ffb248) saturate(1.1)}\n.lantern-task[data-progress=\"3\"] .lantern-image{filter:drop-shadow(0 0 22px #ffad37) saturate(1.4)}\n.lantern-task.sign .keepsake{width:150px;height:110px;gap:19px}\n.lantern-task.sign .ritual-stage .spark{width:115px;max-width:none;left:48px;height:29px}\n.lantern-task.sign .ritual-stage .spark:nth-child(1){top:17px}.lantern-task.sign .ritual-stage .spark:nth-child(2){top:55px}\n.phone-prop{width:36px;height:58px;margin:auto;border:3px solid #294f53;border-radius:9px;background:#e1f6e9;display:grid;align-content:center;gap:5px;padding:5px;animation:vnBuzz .8s ease-in-out 2}\n.phone-prop i{height:4px;background:#7bb7a7;border-radius:4px}\n.letter-prop{width:75px;height:48px;margin:auto;display:grid;place-items:center;background:#fff4d8;color:#c46b65;border:1px solid #c6a783;box-shadow:0 5px 15px #1a383a66;font-size:29px;border-radius:5px;animation:vnFloat 2.5s infinite}\n.cup-prop{width:55px;height:46px;margin:auto;display:grid;place-items:center;border-radius:5px 5px 15px 15px;background:#fff4d8;font-size:27px;color:#ac7962;box-shadow:0 3px 15px #1a383a44}\n.cinematic.tense .actor.a0{animation:vnStepBack .75s ease both}.cinematic.tense .actor.a1{animation:vnHesitate .85s ease both}\n.cinematic.warm .actor.a0{animation:vnLean .75s ease both}.cinematic.warm .actor.a1{animation:vnLeanOther .85s ease both}\n@keyframes vnBuzz{25%,75%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}\n@keyframes vnStepBack{0%{opacity:.3;translate:14px 0}100%{opacity:1;translate:0 0}}\n@keyframes vnHesitate{0%{opacity:.3;translate:-12px 0}55%{translate:4px 2px}100%{opacity:1;translate:0 0}}\n@keyframes vnLean{0%{opacity:.3;translate:-14px 0}100%{opacity:1;translate:0 0}}\n@keyframes vnLeanOther{0%{opacity:.3;translate:14px 0}100%{opacity:1;translate:0 0}}\n";vnStyle.textContent+="\n:root{--rose:#b75279;--accent:#bf6084;--ink:#543848;--green:#b75279;--paper:#fff8f7}\nbody.landing{background:linear-gradient(135deg,#fff8e9,#fff0f4 55%,#f2e8fb)}\n.landing .primary,.playing .primary{background:linear-gradient(110deg,#d96e91,#be709e);color:#fff;border-radius:24px;box-shadow:0 8px 22px #b45a822e}\n.landing .primary:hover,.playing .primary:hover{background:linear-gradient(110deg,#e77d9d,#ca7bb0)}\n.landing .text-link,.landing .round,.landing .pill,.landing .credit,.landing .credit-link{color:#9b5675}\n.landing .lang [aria-pressed=true]{color:#b64e77;box-shadow:inset 0 -2px #b64e77}\n.landing .genders button[aria-pressed=true]{color:#b64e77}\n.landing .genders,html[lang] .landing .genders{background:#f6e6ed}\n.landing .style[aria-pressed=true]{background:#fde9ef;border-color:#c96a91;box-shadow:0 0 0 1px #c96a91}\n.title-stage{background:#ffd6df!important}\n.title-stage .logo{top:32%;text-align:center;left:4%;width:92%}\n.title-stage .logo p{color:#9d5678;letter-spacing:.10em}\n.title-stage .logo p:before{display:none}\n.title-stage .logo h1,html[lang] .title-stage .logo h1{font-family:\"Hiragino Maru Gothic ProN\",\"Arial Rounded MT Bold\",\"Yu Gothic\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;font-weight:900;font-size:clamp(42px,6vw,88px);letter-spacing:.01em;color:#c65380;-webkit-text-stroke:1px #fff5f1;text-shadow:0 4px 0 #fff4e8,0 8px 24px #b9588530;transform:rotate(-2deg)}\n.welcome h2{font-family:\"Arial Rounded MT Bold\",\"Hiragino Maru Gothic ProN\",\"PingFang SC\",sans-serif;font-weight:800;color:#b64e77;letter-spacing:0}\n.cover-confetti{position:absolute;inset:0;overflow:hidden}.cover-confetti i{position:absolute;left:var(--x);top:var(--y);color:#fff9f4;font-size:24px;font-style:normal;animation:roseFloat 5s var(--d) ease-in-out infinite}\n@keyframes roseFloat{50%{transform:translateY(-16px) rotate(12deg);opacity:.4}}\nbody.playing{background:#241f2d;color:#fef5f6}\n.playing #app{padding:0!important;width:min(1460px,100%);min-height:100svh}\n.playing header{width:100%;max-width:none;margin:0;padding:8px 16px;min-height:54px;background:#2b2332;gap:10px;position:relative;z-index:6}\n.playing header button,.playing .lang button,.playing .round,.playing .pill{color:#f5d9e6}\n.playing .lang [aria-pressed=true]{color:#ffe3ed;box-shadow:inset 0 -2px #e49db9}\n.playing main.vn-main{position:relative;isolation:isolate;display:grid!important;grid-template-areas:\"scene\";width:100%!important;max-width:none;min-height:620px;height:min(83svh,900px);padding:0;margin:0;overflow:hidden;background:#493746}\n.playing .vn-main .stage{grid-area:scene;position:relative!important;inset:auto!important;width:100%!important;height:100%!important;margin:0!important;border-radius:0;min-height:0}\n.playing .vn-main .land>div{width:max(101cqw,152cqh);filter:saturate(.83) contrast(.94)}\n.playing .vn-main .actors{inset:1% 8% 24%;gap:0;align-items:flex-end;justify-content:center}\n.playing .vn-main .actor{width:49%;max-width:490px;transform-origin:50% 85%;flex-shrink:0}\n.playing .vn-main .actor-frame{border:0;background:transparent;border-radius:0;box-shadow:none;overflow:visible;aspect-ratio:1}\n.playing .vn-main .actor .face,.playing .portrait-motion{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:1;display:block;mask-image:radial-gradient(ellipse at 50% 48%,#000 38%,#000e 55%,transparent 76%);-webkit-mask-image:radial-gradient(ellipse at 50% 48%,#000 38%,#000e 55%,transparent 76%)}\n.playing .portrait-motion{opacity:0;animation:vnBreathe 5s ease-in-out infinite}\n.playing .canvas-ready .portrait-motion{opacity:1}.playing .canvas-ready .face{visibility:hidden}\n.playing .vn-main .actor figcaption{display:none}\n.playing .vn-main .actors.warm .a0{transform:translateX(5%) rotate(1deg)}.playing .vn-main .actors.warm .a1{transform:translateX(-5%) rotate(-1deg)}\n.playing .vn-main .actors.tense .a0{transform:translateX(-5%) rotate(-2deg)}.playing .vn-main .actors.tense .a1{transform:translateX(5%) rotate(2deg)}\n.playing .vn-main .cinematic.tense .actor-frame{filter:saturate(.74) brightness(.88)}\n.playing .vn-main .cinematic.warm .actor-frame{filter:saturate(.93) brightness(1.07)}\n.playing .vn-main .scene-caption{top:16px;bottom:auto;left:20px;right:auto;padding:7px 15px;border:1px solid #ffffff44;background:#342b3f88;border-radius:20px;backdrop-filter:blur(10px);font-size:14px}\n.playing .vn-main .shade{background:linear-gradient(transparent 36%,#221a2a26 53%,#241a2dd9 100%)}\n.playing .vn-main .paper{grid-area:scene;z-index:5;align-self:end;width:min(95%,900px);max-height:48%;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;position:relative;margin:0 auto 12px;padding:14px 20px!important;background:linear-gradient(150deg,#2d2238ed,#392c40ee);border:1px solid #f5c8da66;border-radius:22px;box-shadow:0 12px 36px #160f2099;backdrop-filter:blur(12px);color:#fff6f8}\n.playing .vn-main .paper h2{font-family:inherit;font-size:18px;letter-spacing:.01em;color:#ffdbeb;line-height:1.35;margin-bottom:6px}\n.playing .vn-main .tracker{font-size:11px;color:#f8d5e6;line-height:1.2;gap:6px}\n.playing .vn-main .tracker span{font-size:11px}.playing .vn-main .track{margin:6px 0 10px;height:6px}.playing .vn-main .track i{background:#ffffff28}.playing .vn-main .track .on{background:#e7a6bf}\n.playing .vn-main .vn-dialog,.playing .vn-main .vn-dialog.reaction{margin:5px 0 8px;padding:7px 12px;border:0;border-left:2px solid #e4a0bb;background:#ffffff0b;border-radius:8px;box-shadow:none}\n.playing .vn-main .vn-dialog.narration{background:none;border:0;padding:4px 0}\n.playing .vn-main .vn-dialog p{font-size:clamp(15px,1.55vw,19px);line-height:1.65;margin:4px 0 0}\n.playing .vn-main .vn-speaker{color:#ffd0e2;font-size:12px;font-weight:bold}\n.playing .vn-main .story-tail,.playing .vn-main small{color:#edd8e4;font-size:13px}\n.playing .vn-main .tag{color:#f4b7d1;margin:5px 0 6px;font-size:12px}\n.playing .vn-main .option,.playing .vn-main .action{background:#fff2f6!important;color:#5d354e!important;border:1px solid #f4c1d2!important;min-height:42px!important;padding:8px 14px;box-shadow:none!important;font-size:15px}\n.playing .vn-main .option:hover,.playing .vn-main .action:hover{background:#ffdce8!important}\n.playing .vn-main .answers,.playing .vn-main .evening{gap:6px}.playing .vn-main .evening{grid-template-columns:repeat(2,minmax(0,1fr))}\n.playing .vn-main .afterglow{background:#ffffff10;padding:10px;border-radius:12px;margin:9px 0}\n.playing .vn-main .afterglow p{font-size:15px;margin:4px 0}\n.playing .vn-main summary,.playing .vn-main .text-link,.playing .vn-main .continue{color:#ffbbd5}\n.playing .vn-main .text-link{margin:6px auto;min-height:30px}\n.playing .vn-main .primary{min-height:42px;font-size:15px}\n.playing .vn-main .afterglow details .stats{background:#fff6f5;color:#59394c}\n.playing .vn-main .turn,.playing .vn-main .aside{background:#fff0f4;color:#59394c}\n.playing .vn-main .turn summary{color:#b6527b}\n.playing .vn-main .prop{bottom:29%;width:11%;left:45%;z-index:3}\n.playing .vn-main .lantern-task{background:#fff0d9;color:#6c4253;margin:7px 0;padding:10px}\n.playing .vn-main .lantern-task .text-link{color:#905172}\n.playing footer{width:100%;max-width:none;padding:10px 15px}.playing footer .credit,.playing footer .credit-link,.playing footer .pill{color:#dbbbcf}\n.playing dialog{background:#fff8f8;color:#543848}\n@media(max-width:900px){.playing main.vn-main{min-height:580px;height:calc(100svh - 54px);max-height:1000px}.playing .vn-main .actors{inset:2% -6% 35%;align-items:center}.playing .vn-main .actor{width:53%;max-width:350px}.playing .vn-main .paper{max-height:54%;width:96%;padding:10px 12px!important;margin-bottom:8px;border-radius:17px}.playing .vn-main .scene-caption{top:9px;left:10px;font-size:11px}.playing .vn-main .prop{bottom:47%}.playing .vn-main .option,.playing .vn-main .action{font-size:14px}.playing .vn-main .vn-dialog p{font-size:15px}.playing .vn-main .paper h2{font-size:17px}.playing .vn-main .afterglow details .stats{position:static!important}}\n@media(max-width:420px){.playing .vn-main .evening{grid-template-columns:1fr}.playing header{padding:5px 8px}.playing .vn-main .paper{max-height:55%}.playing .vn-main .actors{inset:5% -6% 40%}.playing .vn-main .tracker span{max-width:50%;text-align:right}}\n@media(prefers-reduced-motion:reduce){.playing .portrait-motion,.cover-confetti i{animation:none!important}}\n";vnStyle.textContent+=".playing .vn-main .portrait-motion{mask-image:linear-gradient(#000 0%,#000 83%,transparent 100%);-webkit-mask-image:linear-gradient(#000 0%,#000 83%,transparent 100%);filter:drop-shadow(0 12px 16px #21172535)}.playing .vn-main .actors.partner-speaking .a0,.playing .vn-main .actors.player-speaking .a1{filter:brightness(.87) saturate(.86)}.playing .vn-main .actors.partner-speaking .a1,.playing .vn-main .actors.player-speaking .a0{filter:brightness(1.06)}.playing .vn-main .actors .actor{transition:transform .7s ease,filter .6s ease}.landing .title-stage .actor-frame{border:3px solid #fff0ed;box-shadow:0 12px 30px #ad567d38}.landing .title-stage .actors{inset:9% 5% 9%}.landing .title-stage .actor figcaption{background:#9b5675d9}.playing .vn-main .vn-response .defensive{border-left-color:#b9a4d9}.playing .vn-main .partner-summary{font-size:13px;color:#f5d7e5}.playing .vn-main .paper:focus-within{outline:none}";vnStyle.textContent+="\n.mode-cards{display:grid;gap:10px;margin:18px 0}.mode-card{display:flex!important;flex-direction:column;align-items:flex-start!important;gap:5px;padding:15px!important;text-align:left;border:1px solid #e9b5ca!important;border-radius:16px!important;background:#fff8f8!important;color:#704259!important}.mode-card[aria-pressed=true]{border:2px solid #c65c8a!important;background:#ffe3ef!important;box-shadow:0 3px 15px #c65c8a20}.mode-card small{color:#855d73;font-size:13px;line-height:1.5}.mode-edit{margin-top:0!important}\n.speech-layer{position:absolute;inset:0;z-index:5;pointer-events:none}.speech-bubble{position:absolute;top:13%;max-width:44%;width:max-content;background:#fffaf5ed;border:1px solid #e9c9ce;border-radius:19px;padding:10px 15px;color:#4b3644;box-shadow:0 6px 18px #21152538;font-size:clamp(14px,1.5vw,19px);line-height:1.5;animation:vnReveal .35s ease both}.speech-bubble.side0{left:4%}.speech-bubble.side1{right:4%;top:31%}.speech-bubble b{display:block;color:#ad557c;font-size:12px;margin-bottom:4px}.speech-bubble p{margin:0;overflow-wrap:anywhere}.speech-bubble:after{content:\"\";position:absolute;width:13px;height:13px;background:#fffaf5;transform:rotate(45deg);bottom:-6px;left:30%;border-right:1px solid #e9c9ce;border-bottom:1px solid #e9c9ce}.speech-bubble.side1:after{left:auto;right:30%}.speech-bubble.previous{opacity:.78}.playing .vn-main .paper .vn-dialog.on-stage{position:absolute!important;width:1px;height:1px;padding:0;margin:0;clip-path:inset(50%);overflow:hidden;white-space:nowrap;border:0}.playing .vn-main .stage{overflow:hidden}.playing .vn-main .actor .portrait-motion{animation:vnBreathe 5s ease-in-out infinite}.playing .vn-main .actors{inset:8% 8% 19%}.playing .vn-main .actor{max-width:450px}.playing .vn-main .paper{max-height:43%;}.date-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.date-grid .option{justify-content:center!important;text-align:center!important}.playing .vn-main .night-view .evening{grid-template-columns:1fr 1fr}.playing .vn-main .speech-bubble{z-index:6}\n@media(max-width:900px){.speech-bubble{max-width:48%;font-size:13px;padding:7px 10px;border-radius:12px;top:12%}.speech-bubble.side0{left:2%}.speech-bubble.side1{right:2%;top:32%}.playing .vn-main .actors{inset:11% -5% 34%}.playing .vn-main .paper{max-height:46%;}.speech-bubble b{font-size:11px}.date-grid .option{min-height:38px!important}}\n@media(max-width:420px){.speech-bubble{font-size:12px;max-width:49%;line-height:1.4}.playing .vn-main .paper{max-height:49%}.playing .vn-main .night-view .evening{grid-template-columns:1fr}}\n";vnStyle.textContent+="\n.playing .vn-main .paper{max-height:43%;min-height:115px;overflow:auto;scrollbar-width:thin}\n.story-page{position:relative;min-height:46px;animation:vnReveal .25s ease both}\n.story-page[hidden],.score-page[hidden],.outcome-page[hidden]{display:none!important}\n.story-page>.vn-dialog{margin:3px 0!important}.story-page>.story-tail{margin:7px 0;line-height:1.7}\n.story-page.speaking-page{min-height:6px}\n.story-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;min-height:36px}\n.story-nav .primary{width:auto;flex:0 0 auto;margin:0!important;min-height:34px!important;padding:6px 18px!important}\n.story-nav .text-link{margin:0!important;padding:6px 0;font-size:12px}\n.page-count{font-size:11px;color:#e7c1d4;font-variant-numeric:tabular-nums;white-space:nowrap}\n.result-controls{display:flex;align-items:center;justify-content:flex-end;gap:12px;flex-wrap:wrap}.result-controls .primary{margin:0!important;width:auto;padding:7px 18px}\n.score-page .stats{position:static!important;width:100%!important;background:#fff5f5!important;color:#543848!important;padding:8px;border-radius:10px}.score-page .primary{margin-top:9px!important}\n.place-board{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:6px 0}\n.place-card{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:3px;text-align:center;min-width:0;min-height:0!important;padding:6px 3px!important;border:1px solid #f1c6d7!important;border-radius:12px!important;background:#fff4ef!important;color:#5d3d50!important;box-shadow:0 3px 8px #170f2022!important;transition:transform .18s ease}\n.place-card:hover{transform:translateY(-3px);background:#ffe2eb!important}.place-card:focus-visible{outline:2px solid #ffc9e2}\n.place-art{display:grid;place-items:center;background:linear-gradient(135deg,#fae1dc,#f6e3f2);border-radius:9px;width:100%;height:43px}.place-art svg{height:39px;width:39px}\n.place-card b{font-size:12px;line-height:1.3}.place-card small{color:#8a6d7b!important;font-size:10px!important;line-height:1.2}\n.playing .vn-main .actors{inset:4% 8% 16%;align-items:flex-end}\n.playing .vn-main .actor-frame{background:none!important;box-shadow:none!important;border:0!important;overflow:visible}\n.playing .vn-main .portrait-motion{mask-image:linear-gradient(#000 0%,#000 91%,transparent 100%);-webkit-mask-image:linear-gradient(#000 0%,#000 91%,transparent 100%);filter:drop-shadow(0 8px 12px #24182835)}\n.title-stage .actor-frame{border:0!important;background:none!important;box-shadow:none!important}.title-stage .portrait-motion{width:100%;height:100%;display:block;opacity:0}.title-stage .canvas-ready .portrait-motion{opacity:1}\n.styles .art .portrait-motion{display:block;width:50%;height:auto;aspect-ratio:1;object-fit:contain;background:transparent}\n.playing .vn-main .speech-bubble{max-width:min(44%,440px);top:12%}.playing .vn-main .speech-bubble.side1{top:12%;right:4%}\n.playing .vn-main .speech-bubble p{font-size:clamp(14px,1.6vw,20px);line-height:1.6}\n@media(max-width:900px){.playing .vn-main .paper{max-height:49%}.playing .vn-main .actors{inset:5% -4% 29%;align-items:center}.place-card b{font-size:11px}.place-art{height:37px}.place-art svg{height:34px;width:34px}.playing .vn-main .speech-bubble{max-width:73%;top:10%}.playing .vn-main .speech-bubble.side1{top:10%}.playing .vn-main .speech-bubble p{font-size:14px}.place-card small{display:none}.story-nav{margin-top:5px}}\n@media(max-width:380px){.place-board{gap:4px}.place-card{padding:4px 2px!important}.place-card b{font-size:10px}.place-art{height:31px}.place-art svg{height:29px;width:29px}}\n@media(prefers-reduced-motion:reduce){.story-page,.speech-bubble{animation:none!important}}\n";vnStyle.textContent+="\n/* New authored characters, transparent by construction. */\n.character-sprite{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 7px 8px #31232c23)}\n.character-sprite .sprite-person{transform-box:fill-box;transform-origin:50% 96%;animation:spriteBreath 4.8s ease-in-out infinite}\n.a1 .sprite-person{animation-delay:-2.1s}\n.character-sprite .sprite-head{transform-origin:180px 214px;transition:transform .5s ease}\n.character-sprite .sprite-eye{transform-box:fill-box;transform-origin:center;animation:spriteBlink 5.4s infinite}\n.a1 .sprite-eye{animation-delay:-1.7s}\n.character-sprite .expression{display:none}\n.character-sprite .eyes,.character-sprite .brows,.character-sprite .calm-mouth{display:inline}\n.character-sprite.sprite-happy .eyes,.character-sprite.sprite-happy .calm-mouth{display:none}\n.character-sprite.sprite-happy .smile-eyes,.character-sprite.sprite-happy .happy-mouth{display:inline}\n.character-sprite.sprite-happy .sprite-blush{opacity:1}\n.character-sprite.sprite-worried .brows,.character-sprite.sprite-worried .calm-mouth,.character-sprite.sprite-guarded .calm-mouth{display:none}\n.character-sprite.sprite-worried .worried-brows,.character-sprite.sprite-worried .sad-mouth,.character-sprite.sprite-guarded .sad-mouth{display:inline}\n.character-sprite.sprite-worried .sprite-head{transform:rotate(-3deg)}\n.character-sprite.sprite-guarded .sprite-head{transform:rotate(5deg)}\n.character-sprite .sprite-arm{transform-origin:70px 290px;transition:transform .6s}\n.character-sprite .arm-right{transform-origin:290px 290px}\n.character-sprite.sprite-happy .arm-left{transform:rotate(-5deg)}\n.character-sprite.sprite-happy .arm-right{transform:rotate(5deg)}\n.character-sprite.sprite-guarded .arm-left{transform:rotate(5deg)}\n.character-sprite.sprite-guarded .arm-right{transform:rotate(-5deg)}\n.actors.player-speaking .a0 .calm-mouth,.actors.partner-speaking .a1 .calm-mouth{animation:talkClosed .85s 3}\n.actors.player-speaking .a0 .speaking-mouth,.actors.partner-speaking .a1 .speaking-mouth{display:inline;animation:talkOpen .85s 3;opacity:0}\n@keyframes talkClosed{50%{opacity:0}}@keyframes talkOpen{50%{opacity:1}}@keyframes spriteBreath{50%{transform:scaleY(1.012) translateY(-1px)}}@keyframes spriteBlink{0%,45%,49%,100%{transform:scaleY(1)}47%{transform:scaleY(.07)}}\n.playing .vn-main .actor{width:40%;max-width:350px}\n.playing .vn-main .actor-frame,.title-stage .actor-frame{aspect-ratio:2/3!important;border:0!important;box-shadow:none!important;background:none!important;overflow:visible!important}\n.playing .vn-main .actors{inset:5% 12% 12%;gap:2%;align-items:flex-end}\n.playing .vn-main .character-sprite{max-height:63svh;object-fit:contain}\n.title-stage .actors{inset:4% 8% 5%;gap:4%}\n.title-stage .actor{width:42%;max-width:240px}\n.styles .art{display:flex;align-items:flex-end;justify-content:center;overflow:hidden;background:linear-gradient(145deg,#fff3e4,#f5dce9)}\n.styles .art .character-sprite{width:48%;height:auto;max-height:142px}\n.cover-main .title-stage{background:linear-gradient(140deg,#fff5df,#f8c7d5)!important}\n.title-stage .logo{top:50%;transform:translateY(-50%);left:3%;width:94%;padding:20px 5px;z-index:4}\n.title-stage .logo h1,html[lang] .title-stage .logo h1{font-size:clamp(42px,6.8vw,106px);font-weight:950;color:#92254f;-webkit-text-stroke:.8px #fff7ea;text-shadow:0 3px 0 #fff7eb,0 7px 0 #e7a9bd,0 10px 26px #9c4c7830;letter-spacing:-.035em;line-height:1.25;margin:12px 0 15px}\n.title-stage .logo p{font-size:clamp(14px,2vw,22px);color:#7a3559;justify-content:center;letter-spacing:.03em}\n.cover-kicker{display:inline-block;border:1px solid #bb658b77;background:#fff5eac9;padding:6px 15px;border-radius:30px;font-size:12px;font-weight:700;color:#8c3e63;letter-spacing:.12em}\n.cover-rule{color:#ae5a82;font-size:17px;margin:16px auto 8px}\n.cover-line{display:block;font-size:clamp(12px,1.5vw,17px);color:#773b59;max-width:88%;margin:auto;line-height:1.6}\n.cover-main .welcome h2{font-size:clamp(29px,4vw,51px);color:#91284f}\n.place-board.travel-board{grid-template-columns:repeat(3,minmax(0,1fr))}\n.place-board:not(.travel-board){grid-template-columns:repeat(5,minmax(0,1fr))}\n@media(max-width:900px){.playing .vn-main .actor{width:43%;max-width:280px}.playing .vn-main .actors{inset:6% 3% 25%;align-items:center}.playing .vn-main .character-sprite{max-height:49svh}.title-stage .logo h1,html[lang] .title-stage .logo h1{font-size:clamp(36px,10vw,65px)}.title-stage .logo{padding:10px 2px}.cover-rule{margin:9px 0 5px}.place-board:not(.travel-board){grid-template-columns:repeat(4,minmax(0,1fr))}.styles .art .character-sprite{max-height:100px}}\n@media(prefers-reduced-motion:reduce){.character-sprite *{animation:none!important;transition:none!important}}\n";vnStyle.textContent+="\n/* Equal metric tiles: a shared name row, level row and meter baseline. */\n.stats.aligned-stats,.playing .vn-main .stats.aligned-stats{position:static!important;inset:auto!important;width:100%!important;margin:8px 0!important;box-sizing:border-box;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:1fr;align-items:stretch;gap:7px;padding:8px!important;border:0;background:#fff8f5!important;border-radius:13px;box-shadow:none!important;color:#543848;text-align:center}\n.stats.aligned-stats>.stat-tile{min-width:0;display:grid;grid-template-rows:32px 3.4em 23px 6px;align-items:center;justify-items:stretch;gap:3px;padding:8px 5px!important;margin:0!important;border:1px solid #eddde3!important;border-radius:9px;background:#fffdfb;box-sizing:border-box}\n.stats.aligned-stats .stat-number{font-size:24px!important;line-height:32px!important;font-weight:750;margin:0!important;font-variant-numeric:tabular-nums;color:var(--paint)}\n.stats.aligned-stats .stat-name{font-size:12px!important;line-height:1.4!important;min-height:3em;display:grid;place-items:center;overflow-wrap:anywhere;color:#5d4354;font-weight:650}\n.stats.aligned-stats .stat-level{font-size:12px!important;line-height:1.3!important;font-weight:650;color:#725869;display:grid;place-items:center}\n.stats.aligned-stats .stat-track{width:100%;height:6px!important;margin:0!important;overflow:hidden;border-radius:9px;background:#eee7e9!important;align-self:end}\n.stats.aligned-stats .stat-track i{display:block;height:100%;border-radius:9px;background:var(--paint)}\n@media(max-width:620px){.stats.aligned-stats,.playing .vn-main .stats.aligned-stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.stats.aligned-stats>.stat-tile{grid-template-rows:25px 2.8em 19px 5px;padding:5px 6px!important;gap:2px}.stats.aligned-stats .stat-number{font-size:21px!important;line-height:25px!important}.stats.aligned-stats .stat-name{min-height:2.8em;font-size:12px!important}.stats.aligned-stats .stat-level{font-size:11px!important}.stats.aligned-stats .stat-track{height:5px!important}}\n.actors.player-speaking .a0 .character-sprite .happy-mouth,.actors.player-speaking .a0 .character-sprite .sad-mouth,.actors.partner-speaking .a1 .character-sprite .happy-mouth,.actors.partner-speaking .a1 .character-sprite .sad-mouth{animation:talkClosed .85s 3}\n";vnStyle.textContent+="/* First-person visual novel camera: only the partner appears during play. */\n.playing .vn-main .actors.first-person{inset:3% 0 12%;align-items:flex-end;justify-content:center;gap:0}\n.playing .vn-main .actors.first-person .actor{width:min(62%,430px);max-width:430px;transform-origin:50% 95%;transform:none}\n.playing .vn-main .actors.first-person.warm .actor{transform:translateY(1.2%) scale(1.045)}\n.playing .vn-main .actors.first-person.tense .actor{transform:translateY(-1%) scale(.96)}\n.playing .vn-main .actors.first-person .character-sprite{max-height:69svh}\n.playing .vn-main .actors.first-person.partner-speaking .actor{filter:brightness(1.04)}\n.playing .vn-main .speech-layer .speech-bubble.side1{top:16%;right:4%;max-width:min(36%,420px)}\n.playing .vn-main .speech-layer .speech-bubble.side1:after{left:-6px;right:auto;bottom:24%;border:0;border-left:1px solid #e9c9ce;border-bottom:1px solid #e9c9ce}\n@media(max-width:900px){.playing .vn-main .actors.first-person{inset:5% 0 22%;align-items:center}.playing .vn-main .actors.first-person .actor{width:68%;max-width:330px}.playing .vn-main .actors.first-person .character-sprite{max-height:55svh}.playing .vn-main .speech-layer .speech-bubble.side1{top:11%;right:3%;max-width:62%;font-size:14px}}\n@media(max-width:440px){.playing .vn-main .actors.first-person{inset:9% 0 20%}.playing .vn-main .actors.first-person .actor{width:74%}.playing .vn-main .speech-layer .speech-bubble.side1{top:8%;max-width:86%}.playing .vn-main .speech-layer .speech-bubble.side1:after{left:52%;bottom:-6px;border:0;border-right:1px solid #e9c9ce;border-bottom:1px solid #e9c9ce}}";vnStyle.textContent+="\n.score-panel{display:grid;gap:12px;color:inherit}.score-group h3{font-size:14px;line-height:1.5;margin:0 0 5px;color:inherit;overflow-wrap:anywhere}\n.score-panel .stats.aligned-stats.three-stats{grid-template-columns:repeat(3,minmax(0,1fr))!important;align-items:stretch!important;gap:6px!important}\n.score-panel .stats.aligned-stats.one-stat{grid-template-columns:1fr!important}\n.score-panel .stat-tile{display:grid!important;grid-template-rows:minmax(2.9em,auto) auto auto auto auto;align-content:start;align-items:start;gap:4px;min-width:0;min-height:0!important;padding:9px!important;top:0!important;transform:none!important;color:#55394b;background:#fff9f6}\n.score-panel .stat-name{font-size:11px!important;line-height:1.35!important;min-height:2.7em!important;display:block!important;margin:0!important;color:#72576a}\n.score-panel .stat-number{font-variant-numeric:tabular-nums;line-height:1.05!important;font-size:23px!important;margin:0!important;color:#493044}\n.score-panel .stat-level{font-size:11px!important;line-height:1.4!important;margin:0!important}\n.score-panel .stat-track{height:6px!important;margin:3px 0!important;width:100%!important;background:#eadde5!important;overflow:hidden}\n.score-panel .stat-transition{font-size:11px;line-height:1.4;color:#665161;font-variant-numeric:tabular-nums;white-space:normal;display:flex;flex-wrap:wrap;gap:5px}\n.stat-transition strong.up{color:#31746c}.stat-transition strong.down{color:#ac4965}.stat-transition strong.same{color:#756c77}\n.score-panel .shared-group .stat-tile{grid-template-rows:auto auto auto auto auto}.score-panel .shared-group .stat-name{min-height:0!important}\n.score-note{font-size:12px!important;line-height:1.65!important;opacity:.9;margin:0!important}.morning-scores{margin-top:12px}\n#sheet .score-panel .stat-tile{border:1px solid #ead5df}#sheet .journal-event{margin:8px 0}\n@media(max-width:430px){.score-panel .stat-tile{padding:7px!important}.score-panel .stat-name{font-size:10px!important}.score-panel .stat-number{font-size:21px!important}.score-panel .stat-transition{font-size:10px}}\n";document.head.appendChild(vnStyle);
render();
