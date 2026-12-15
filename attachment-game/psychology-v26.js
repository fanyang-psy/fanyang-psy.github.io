/* V26: story-contextual psychology. These parameters are fictional, not estimated effect sizes.
   ASEM: immediate buffering is distinct from evidence that revises working models.
   Evidence is capped per day and settled only at the next morning.
   Stability is a hidden narrative expectation, not a validated measure. */
const Psychology26=(()=>{
 const clamp=(x,min=0,max=100)=>Math.max(min,Math.min(max,Math.round(x)));
 const L=(a,b,c)=>[a,b,c],join=(a,b)=>a.map((x,i)=>x+" "+b[i]);
 const harmful=k=>["pressure","withdraw"].includes(k);
 const threat=(s,d=s.day)=>[1,11,15,17,26].includes(d)||!!s.moments[d]&&s.moments[d].route!==3;
 const ordinary=new Set([0,2,3,4,5,8,10,12,14,16,19,21,23,24,25,28]);
 function init(s){s.psych26={initial:s.partner.slice(),credit:[0,0],daily:{},stability:50,settled:[],growthEvidence:[],trustEvidence:[]};if(s.cfg.theory35){const [a,v]=s.partner,p=s.psych26;p.trust=clamp(70-.22*a-.25*v+s.cfg.luck[8]*.12,25,88);p.awareness=clamp(52+(s.stats[0]-55)*.28-(a-40)*.24,20,85);p.clarity=clamp(48+(p.awareness-50)*.5-(a-40)*.15,20,85);p.continuity=[];}}
 function dynamicTraits(s,d=s.day){return Number.isInteger(s.cfg.traits274From)&&d>=s.cfg.traits274From;}
 function evidence(s,self,trust,d=s.day,immediate=true){
  const p=s.psych26;if(!p||d>=29)return;
  const day=p.daily[d]||(p.daily[d]=[[0,0],[0,0]]);
  [self,trust].forEach((v,j)=>{
    if(!v)return;
    const weight=s.cfg.traits269||dynamicTraits(s,d)?Math.min(2,Math.abs(v)):1,side=v>0?0:1;
    day[j][side]=Math.max(day[j][side],weight);
    if(dynamicTraits(s,d)&&immediate&&!s.cfg.sketch32){
      const shifts=p.immediate||(p.immediate={}),today=shifts[d]||(shifts[d]=[[0,0],[0,0]]);
      const increase=Math.max(0,weight-today[j][side]);today[j][side]=Math.max(today[j][side],weight);
      if(increase)s.stats[j+1]=clamp(s.stats[j+1]-Math.sign(v)*increase,Math.max(0,p.initial[j]-24),Math.min(100,p.initial[j]+24));
    }
  });
 }
 function settle(s,d=s.day){
  const p=s.psych26;if(!p||p.settled.includes(d))return;p.settled.push(d);
  if(s.cfg.theory35){
    const observed=p.daily[d]||[[0,0],[0,0]];
    p.continuity.push(p.stability);
    const tail=p.continuity.slice(-3),positive=observed.some(([g,b])=>g>b),negative=observed.some(([g,b])=>b>g);
    // A sustained expectation is a fictional contextual influence, not a causal estimate.
    // Never convert a single headline or reassurance into a trait change.
    if(tail.length===3&&tail.every(x=>x>=60)&&positive&&!negative)evidence(s,1,1,d,false);
    if(tail.length===3&&tail.every(x=>x<=40)&&negative&&!positive)evidence(s,-1,-1,d,false);
    p.trust=clamp(p.trust+2*(observed[1][0]-observed[1][1]),20,95);
  }
  const daily=p.daily[d]||[[0,0],[0,0]];
  daily.forEach(([good,bad],j)=>{
    if(good&&!bad)(j===0?p.growthEvidence:p.trustEvidence).push(d);
    p.credit[j]+=good-bad;
    const dynamic=dynamicTraits(s,d),threshold=dynamic?4:s.cfg.traits269?3:4,limit=dynamic?24:s.cfg.traits269?18:14;
    if(Math.abs(p.credit[j])>=threshold){
      const sign=Math.sign(p.credit[j]);p.credit[j]-=sign*threshold;
      s.stats[j+1]=clamp(s.stats[j+1]-sign*(s.cfg.theory35?2:dynamic?1:2),Math.max(0,p.initial[j]-limit),Math.min(100,p.initial[j]+limit));
    }
  });
 }
 function changeStability(s,n){s.psych26.stability=clamp(s.psych26.stability+n,10,90);}
 // Narrative-only proxy for confidence in partner responsiveness; distinct from
 // stability, felt security, and attachment dimensions; not a validated score.
 function careTrust(s){
  const p=s.psych26,[a,v]=p.initial;if(s.cfg.theory35)return p.trust;
  const prior=Object.entries(p.daily).filter(([d])=>Number(d)<s.day).reduce((n,[,x])=>n+x[1][0]-x[1][1],0);
  return clamp(74-.35*(a+v-45)+2*prior,40,85);
 }
 function calendar(luck){
  // Ten distinct bulletins, with at least one of each of the six topics.
  // Each three-day window contains one bulletin, avoiding episode days and milestones.
  const days=Array(30).fill(-1),chosen=[],remaining=[];
  for(let k=0;k<6;k++){const variant=(luck[k]+100)%2;chosen.push(2*k+variant);remaining.push(2*k+1-variant);}
  const shuffle=(arr,offset)=>{for(let i=arr.length-1;i>0;i--){const j=(luck[(i+offset)%30]+100)%(i+1);[arr[i],arr[j]]=[arr[j],arr[i]]}return arr};
  chosen.push(...shuffle(remaining,9).slice(0,4));shuffle(chosen,17);
  // When both outbreak and recovery appear, preserve their chronology.
  const illness=chosen.indexOf(0),recovery=chosen.indexOf(1);if(illness>=0&&recovery>=0&&illness>recovery)[chosen[illness],chosen[recovery]]=[chosen[recovery],chosen[illness]];
  for(let i=0;i<10;i++){let candidates=[3*i,3*i+1].filter(d=>d!==0&&![6,13,20,27].includes(d));days[candidates[(luck[20+i]+100)%candidates.length]]=chosen[i];}
  return days;
 }
 function episodeDay(s,d=s.day){return Story15.compact(s.cfg)?Story15.episodes.includes(d):(d+1)%3===0;}
 function morningLoad(s){return clamp(s.load*.64+10+(s.cfg.luck[s.day]+100)*.07+(s.day===13?10:0));}
 function decorate(s,d,base){
  if(!base||s.history[d]?.narrativeScene)return base;
  let body=base.body.slice(),choices=base.choices.map(x=>[x[0],x[1].slice(),x[2].slice()]),remote=false;
  // Replace rather than append the missed meeting, so nobody appears in two incompatible scenes.
  if(d===26&&base.missed){
    remote=true;body=L("你摊开手心，仔细辨认那个模糊的数字。没记错，是三点。又过了半个小时，长椅旁的座位还是空着。手机终于亮了。“对不起，我今天没去。我知道你还在等。有些话，我一直没想好怎么开口。”","You waited at the bench at the agreed time. Your partner never arrived or replied promptly. Later your phone lights up: “Sorry I couldn't make it. I haven't figured out what to say.”","約束の時間にベンチで待ったが、恋人は現れず、連絡もなかった。あとでスマホに届く。「行けなくてごめん。どう話せばいいか、まだ分からない」");
    choices=[["repair",L("我等了半个多小时，有点难受。明天能当面告诉我发生了什么吗？","I waited a long time. We need to talk about this missed meeting.","長い間待った。今回のことを話したい。"),L("“好，明天我来找你。”你读了两遍，才把手机放回口袋。","Your partner replies, “Okay. Let's make time tomorrow.”","「うん。明日時間を作って話そう」と返信が来た。")],["soft",L("我今天先回家。等我准备好了再聊。","I'm going home for now. Let's talk when I'm ready.","今日は帰るね。気持ちが整ってから話そう。"),L("你收起手机，给自己留出一点时间。","You put away your phone and take some time for yourself.","スマホをしまい、自分の時間を取る。")],["pressure",L("你总是这样。根本不在乎我吧。","You always do this. You don't care about me, do you?","いつもこうだね。私のことなんてどうでもいいんでしょ。"),L("对话停在未读的消息上。","The conversation stops at an unread message.","未読のまま会話が止まった。")]];
  }
  // A concrete task, with permission and different amounts of practical support.
  if(d===7){
    choices[0]=["little",L("我先把手边这几根递给你，剩下的你来拿，行吗？","I'll pass what you need; you do the rest.","必要な材料を渡すね。あとは任せる。"),L("恋人接过材料，继续按自己的方法制作。","Your partner takes the materials and continues in their own way.","材料を受け取り、自分のやり方で作業を続ける。")];
    choices[1]=["medium",L("我来搬一半，你来搬另一半，可以吗？","Shall I move half and you move the other half?","半分ずつ運ぶのはどう？"),L("你抱起一半的竹条，才发现两个人得侧着身子才能挤过那条窄过道。","You move the materials together, pausing to coordinate where they go.","一緒に材料を運び、時々置き場所を確かめる。")];
    choices[2]=["full",L("如果你愿意，我把这批材料都搬好，你专心量尺寸。","If you'd like, I'll move all these materials while you focus on measuring.","よければ材料は全部運ぶよ。寸法を測るのに集中して。"),L("恋人点头，告诉你材料应该放在哪里。你搬完后，把工作台留给恋人。","Your partner agrees and shows you where the materials go. You finish and leave the workbench to them.","うなずいて置き場所を教えてくれる。運び終え、作業台を任せた。")];
    if(s.stats[2]>=55){
      choices[0][2]=join(choices[0][2],L("{p}把竹条拢到臂弯里。“这几根我拿得动。你帮我扶一下门就好。”","Your partner keeps hold of the ruler. “I'll try on my own first and ask if I get stuck.”","恋人は定規を握ったまま言う。「まず自分でやってみるね。困ったら頼むよ」"));
      choices[1][2]=join(choices[1][2],L("搬到一半，恋人突然停下来：“等等，我自己能搬。你是不是觉得我做不好？”虽然你只是想帮忙，恋人却有点不自在。","Halfway through, your partner stops. “Wait, I can do this. Do you think I can't manage?” Your help seems to have made them uneasy.","半分ほど運んだところで恋人が手を止める。「待って、自分でできるよ。うまくできないと思ってる？」手伝うつもりでも、恋人は少し落ち着かない様子だ。"));
      choices[2][2]=join(choices[2][2],L("{p}放下卷尺，长舒了一口气。“尺寸也量好了，刚好赶上。谢啦，接下来我来扎。”","Seeing the materials ready, your partner finally relaxes. “Maybe I don't have to do everything alone. Thanks; I'll take it from here.”","運び終えた材料を見て、恋人はほっとする。「全部一人で抱えなくてもいいんだね。ありがとう、続きは任せて」"));
    }
  }
  // Two-stage threat detection and resource-dependent disengagement, depicted rather than diagnosed.
  if(!s.cfg.theory35&&!remote&&d!==15&&d!==29&&[1,6,11,13,17,20,27].includes(d)&&threat(s,d)&&s.stats[2]>=48&&s.cfg.luck[d]<Math.min(60,s.stats[2]-20)){
    const strain=s.load>=48;
    body=join(body,strain?L("恋人飞快地看了你一眼，又低下头。今天已经够忙了，可过了一会儿，{p}还是忍不住问。“你刚刚……是不是有点生我的气？”","Your partner glances at you and tries to focus on something else. Already overwhelmed today, they look back and ask, “Were you… a little upset with me just now?”","恋人は一瞬あなたを見て、何でもないふりで手元に集中しようとする。でも今日は余裕がなく、また顔を上げて尋ねる。「さっき……少し怒ってた？」"):L("恋人飞快地看了一眼你的表情，手上的动作顿了一下，随即低头继续做自己的事。“没事，我自己缓一会儿就好。”","Your partner glances at your expression, pauses, then looks down and returns to what they were doing. “It's fine. I'll take a moment on my own.”","恋人は一瞬あなたの表情を見て手を止め、すぐに手元の作業に戻る。「大丈夫。少し一人で落ち着くね」"));
  }
  
  // Anxiety is fear of rejection, not simply a wish to be together.
  if(!remote&&d!==29&&[1,11,15,17].includes(d)&&s.stats[1]>=55&&s.cfg.luck[(d+3)%30]<s.stats[1]-20){
    body=join(body,d===15?L("紧接着又收到一条消息：“你会不会觉得我没把你放在心上？我有点担心。”","Another message follows: “Are you worried you're not important to me? I'm a little anxious.”","続けてメッセージが届く。「大切にしてないって思われたかな。ちょっと心配で」"):L("恋人迟疑了一下，轻声问：“你会不会因为这件事，觉得我不够好？”","Your partner hesitates. “Does this make you think I'm not good enough?”","恋人は少しためらって尋ねる。「このことで、私じゃだめだって思った？」"));
    choices=choices.map(x=>["safe","repair","clear"].includes(x[0])?[x[0],x[1],join(x[2],d===15?L("恋人回道：“知道了。等时间确定，我再联系你。”","Your partner replies, “Okay. I'll let you know when the time is confirmed.”","「分かった。時間が決まったら連絡するね」と返信が来る。"):L("恋人长出一口气：“原来有不同的想法，也不代表我们不喜欢对方了。”","Your partner exhales. “So disagreeing doesn't mean we don't like each other anymore.”","恋人はほっと息をつく。「考えが違っても、好きじゃなくなったわけじゃないんだね」"))]:x);
  }
  if(d===18&&s.stats[1]>=45)choices=choices.map(x=>["growth","esteem"].includes(x[0])?[x[0],x[1],join(x[2],L("{p}又看了看笔记本：“本来还怕你觉得我想得太多。跟你说完，好像没那么紧张了。就算第一次没做好，也可以慢慢来。”","{p} looks at the notebook again. “I was worried you might think I was getting ahead of myself. Talking to you makes me feel less nervous. If my first try doesn't go well, I can take my time.”","{p}はもう一度ノートを見る。「考えすぎだって思われるかと心配だったけど、話したら少し気が楽になった。最初はうまくいかなくても、少しずつやればいいよね」"))]:x);
  if(d===27&&s.story.unresolved.length===0&&s.story.promises>0&&s.story.recalls.length>0)body=join(body,L("“有变化就早点告诉彼此，这一点我们现在好像比以前做得好。”","“I think we've got better at telling each other when plans change.”","「予定が変わったら早めに伝えること、前よりできるようになった気がする」"));
  if(d===29&&!base.absent&&s.psych26.stability>=63)body=join(body,L("{p}把日历翻到下个月，指尖停在一个空白的周末上。","Your partner turns the calendar to next month, leaving one weekend unplanned.","恋人は来月のカレンダーを開き、予定のない週末を残した。"));
  if(d===29&&s.episodes[d]?.restDay&&!base.absent){remote=true;body=L("恋人今天还在家休息。你把鱼灯和自己的想法拍成照片，准备通过消息一起读完那行秘密。","Your partner is resting at home. You photograph the lantern and your thoughts so you can read the secret together by message.","恋人は家で休んでいる。魚灯と自分の気持ちを写真に撮り、メッセージで秘密の言葉を一緒に読もうとする。");choices=choices.map(x=>[x[0],x[1],L("你把自己的想法发给恋人，等待回应。","You send your thoughts and wait for a reply.","自分の気持ちを送り、返事を待つ。")]);}
  if(d===7&&Story15.compact(s.cfg))choices=choices.map(x=>[x[0],x[1],join(x[2],L("竹条扎好，你们把画过的灯纸糊上去，特意把写着秘密的那面朝里。离开前，你们把灯留在窗边晾干。","After sorting the materials, you build the frame and cover it with paper, agreeing to check the lantern next time.","材料を整え、二人で骨組みを作って紙を貼り、次に魚灯を確認することにした。"))]);
  return {...base,body,choices,remote};
 }
 function statedPromise(s){return s.story.choices[1]===0;}
 function choose(s,i,sc){
  const d=s.day,key=sc.choices[i][0],prev=s.stats.slice(),[u,a,v,t]=prev,stress=s.load;
  let sec=0,sat=0,work=0,self=0,trust=0;
  if(d!==29){
    const isThreat=threat(s,d)||harmful(key);
    if(harmful(key)){sec=-Math.round(5+a*.045+(stress>=60?2:0));sat=-Math.round(3+(a+v)*.012);work=5;self=-1;trust=-1;}
    else if(["little","medium","full"].includes(key)){
      const q=["little","medium","full"].indexOf(key),av=v/100;
      // Interpolate, not a binary threshold; high practical support is consented and task-specific.
      sec=Math.round([1,2,4][q]+[0,-5,1][q]*av);
      sat=Math.round([1,2,3][q]+[0,-4,0][q]*av);
      work=[0,2,-2][q];if(key==="full")trust=1;
    }else{
      const buffer={safe:4,repair:3,soft:2,depend:3,esteem:2,growth:1,date:2,reliable:2,clear:3};
      sec=buffer[key]??1;sat=ordinary.has(d)?1:2;
      if(isThreat&&key==="safe")sec+=Math.round(a*.035);
      if(isThreat&&key==="soft"&&v>=50)sec+=1;
      if(key==="repair"&&isThreat)sat+=1;
      // Ordinary pleasure is not evidence of competence or dependable support.
      if(ordinary.has(d)){sec=Math.min(sec,2);if(key==="date"&&[3,10,12,16,24].includes(d))sat=0;}
      if(key==="soft")work=0;
      if((d===7&&key==="growth")||(d===10&&key==="esteem")||(d===13&&key==="growth")||(d===16&&key==="growth")||([18,20].includes(d)&&["esteem","growth"].includes(key)))self=1;
      if(d===13&&["depend","repair","date"].includes(key))trust=1;
      if(d===1&&key==="repair")sat=1; // a promise is not yet a fulfilled promise
      // Personal space and clear boundaries may be beneficial without trait credit.
      if(d===11&&key==="soft"){sec=2+Math.round(v*.02);sat=1;}
      if(d===9&&key==="soft"){sec=0;sat=0;} // player's own rest is not partner distress
      if(d===26&&sc.remote&&key==="soft"){sec=0;sat=0;}
    }
    if(s.cfg.theory35&&isThreat&&v>=50&&stress>=48){
      if(harmful(key)){sec-=1;work+=2;}
      else if(["soft","clear","repair","safe"].includes(key)){sec+=1;work-=2;}
    }
    if(sec>0&&u>85)sec=Math.max(0,sec-1);
    if(sat>0&&t>85)sat=Math.max(0,sat-1);
    if(sat<0&&t<15)sat=Math.min(0,sat+1);
    s.stats[0]=clamp(u+sec);s.stats[3]=clamp(t+sat);s.load=clamp(stress+work);
    if(s.cfg.traits269){
      // ASEM: only experiences with clear self-model or other-model relevance.
      if(harmful(key)){if([11,17,26].includes(d)||s.moments[d]){self=2*-1;trust=2*-1;}}
      else {
        if([8,10,14,18,23,25].includes(d)&&["esteem","growth"].includes(key))self=Math.max(self,d===18?2:1);
        if(d===5&&key==="depend")trust=Math.max(trust,1);
        if(d===7&&key==="full")trust=2;
        if(d===13&&["depend","repair"].includes(key))trust=2;
        if(d===20&&["growth","esteem"].includes(key))self=2;
        if(d===20&&key==="depend")trust=1;
        if(d===21&&key==="growth")trust=Math.max(trust,1);
        if(d===26&&key==="repair"&&!sc.remote)trust=Math.max(trust,1);
        if(d===27&&["repair","safe"].includes(key))trust=Math.max(trust,1);
      }
    }
    if(dynamicTraits(s,d)){
      if(!harmful(key)){
        if(key==="esteem")self=Math.max(self,1);
        if([10,18,20].includes(d)&&["growth","esteem"].includes(key))self=2;
        if(key==="depend")trust=Math.max(trust,1);
        if(d===7&&key==="medium"&&v>=55)trust=-1;
        if(d===7&&statedPromise(s)&&trust>=0)trust=Math.max(trust,1);
        if(d===15&&key==="repair"&&s.story.choices[1]===0)trust=Math.max(trust,2);
        if(d===11&&key==="soft")trust=Math.max(trust,1);
        if([1,11,15,17,27].includes(d)&&["safe","repair","clear"].includes(key)){self=Math.max(self,1);if(d!==1)trust=Math.max(trust,1);}
        if(s.moments[d]&&["growth","esteem"].includes(key))self=Math.max(self,1);
        if(s.moments[d]&&["repair","depend","clear"].includes(key))trust=Math.max(trust,1);
      }
    }
    // In the print edition, reassurance alone can soothe right now.
    // It does not by itself supply evidence for a new model of self or others.
    if(s.cfg.sketch32){
      if(["safe","clear","soft"].includes(key)){self=0;trust=0}
      if(key==="repair")self=0;
      if(d===7&&key==="medium")trust=0;
    }
    evidence(s,self,trust,d);
  }
  s.history[d]={i,extra:"",prev,load:stress,delta:s.stats.map((n,j)=>n-prev[j]),after:s.stats.slice(),pair:[s.stats[1],s.stats[2],...s.partner,s.stats[3]]};
  s.aware=false;s.phase=d===29?1:4;
 }
 function bulletin(s,i,event){
  const prev=s.stats.slice(),key=event.choices[i][0],id=s.cfg.days[s.day];
  // Separate situational disruption, subjective relationship continuity, and
  // interpersonal response. These are narrative parameters, not coefficients
  // estimated from cross-country or cross-sectional research.
  const effects=[
   [-3,6,0], // outbreak: cancelled gathering and uncertainty
   [2,-3,0], // recovery: shared routines become easier again
   [-1,5,0], // heat: practical discomfort, not a climate-demand effect
   [-3,5,0], // rain: a planned meeting is actually disrupted
   [-2,4,-2],// relocation: recurring contact becomes less predictable
   [1,0,0],  // new neighbors: a small positive community experience
   [1,0,3],  // legal recognition: a potentially more feasible future
   [-1,0,-2],// delayed recognition: uncertainty for friends or oneself
   [-1,1,-2],// marriage pressure: concern over freedom to choose one's pace
   [1,0,2],  // diverse life paths: greater freedom and acceptance
   [-2,2,-3],// hostility: a less welcoming social climate
   [2,0,3]   // welcoming venues: greater social ease and future possibilities
  ];
  const [security,burden,continuity]=effects[id]||[0,0,0];
  // Selected couple composition is a proxy only for direct applicability of a
  // same-sex relationship policy, never for sexual orientation or empathy.
  const baseRelevance=.35+(s.cfg.luck[(s.day+11)%30]+100)/200*.65;
  const g=Number(s.cfg.g??s.cfg.gender),pg=Number(s.cfg.pg??s.cfg.partnerGender);
  const differentGender=[0,1].includes(g)&&[0,1].includes(pg)&&g!==pg;
  const topicSpecific=[6,7,10,11].includes(id);
  const indirect=!s.cfg.sketch32&&Number.isInteger(s.cfg.newsRelevanceFrom)&&s.day>=s.cfg.newsRelevanceFrom&&differentGender&&topicSpecific;
  const relevance=baseRelevance*(indirect?.15:1);
  const threatSensitivity=security<0?1+prev[1]/200:1;
  const contextual=security*relevance*threatSensitivity;
  // Satisfaction responds to how these two people relate, not to headlines.
  const interaction={
   talk:[2,1,0],team:[2,1,1],space:[1,0,-1],celebrate:[1,1,0],hide:[-1,-1,0]
  }[key]||[0,0,0];
  const [buffer,sat,effort]=interaction;
  s.stats[0]=clamp(prev[0]+contextual+buffer);
  s.stats[3]=clamp(prev[3]+sat);
  s.load=clamp(s.load+burden*relevance+effort);
  if(continuity&&!indirect)changeStability(s,Math.round(continuity*relevance*(s.cfg.theory35?1.5:1)));
  // Explicitly no trait credit from a news item or its one-off response.
  s.news[s.day]={i,delta:s.stats.map((n,j)=>n-prev[j])};
 }
 function observe(s,ctx,entry){
  const d=ctx.day,st=s.story;if(!s.psych26||d===29)return;
  if(ctx.mode===0){
    const k=ctx.sc.choices[ctx.i][0];
    if(harmful(k))changeStability(s,-3);if(s.cfg.theory35){if(k==='full'&&d===7)changeStability(s,2);if(d===18&&['growth','esteem'].includes(k))changeStability(s,1);if(d===20&&['repair','depend','growth','esteem'].includes(k))changeStability(s,2);}
    if(d===7&&st.choices[1]===0){changeStability(s,2);if(s.cfg.traits269)evidence(s,0,1,d,false);}
    if(d===15&&st.choices[1]===0&&ctx.i===0){changeStability(s,3);if(s.cfg.traits269)evidence(s,0,1,d,false);}
    if(st.repaired.length>(ctx.repairedBefore??st.repaired.length)){changeStability(s,3);evidence(s,0,1,d,false);}
    if(d===13&&["repair","depend","date"].includes(k))changeStability(s,2);
    if(d===26&&ctx.sc.remote){changeStability(s,-6);if(!st.unresolved.includes(d))st.unresolved.push(d);}
  }
  if(ctx.mode===6&&ctx.i===2)changeStability(s,-2);
  if(s.cfg.traits269&&ctx.mode===6&&ctx.i===0){const date=s.dates[d];if(date?.twist&&[3,18].includes(date.i))evidence(s,1,0,d,false);if(date?.twist&&[0,2,4,7].includes(date.i))evidence(s,0,1,d,false);}
  if(ctx.mode===5&&ctx.i===2)changeStability(s,-1);
  if(ctx.mode===4&&entry.initiative===3)changeStability(s,1); // clear scheduling information, not rejection penalty
 }
 function ending(s){
  const st=s.story,p=s.psych26,[u,a,v,t]=s.stats,z=p.stability,recent=st.unresolved.filter(d=>d>=15).length;
  if(s.cfg.finale270){
   if(st.absent)return 5;
   if(st.future===3)return 1;
   const conflictChance=Math.max(.08,Math.min(.85,.30+(a-35)*.009+(40-t)*.008+(40-z)*.006));
   if(st.hurt>=(Story15.compact(s.cfg)?3:4)&&recent>=2&&t<45&&z<48&&(s.cfg.luck[29]+100)/201<conflictChance)return 4;
   if(t<28&&z<45)return 1;
   if(st.future===2||t<48||z<42||u<30||st.unresolved.length>=3&&z<54)return 3;
   if(st.future===1&&t>=(Story15.compact(s.cfg)?69:75)&&u>=60&&z>=56&&st.unresolved.length<=1&&st.growth>=1&&(a+v<=105||t>=88))return 2;
   return 0;
  }
  if(st.absent)return 9;
  if(st.future===3)return 6;
  if(st.hurt>=5&&recent>=3&&t<39&&z<42)return 8;
  if(t<28&&z<45)return 6;
  if(st.unresolved.length>=3&&z<47)return 7;
  if(st.future===2||t<48||z<42||u<30)return 5;
  const partnerReady=t>=68&&z>=58&&u>=42&&st.unresolved.length<=1;
  if(st.future===1&&partnerReady&&st.growth>=1)return 2;
  if(st.repaired.length>=1&&st.patched&&t>=48&&z>=45)return 3;
  if(st.growth>=3&&t>=52)return 1;
  if(st.space>=2&&t>=50)return 4;
  return 0;
 }

 // Ending reflection is based on observed in-game choices, never a player diagnosis.
 function feedback(s){
  const st=s.story,p=s.psych26;
  const keys=s.history.filter((h,d)=>d<29&&Number.isInteger(h.i)&&h.i>=0&&h.narrativeScene?.choices?.[h.i]).map(h=>h.narrativeScene.choices[h.i][0]);
  const count=(...ks)=>keys.filter(k=>ks.includes(k)).length;
  const dates=Object.values(s.dates||{}).filter(r=>r.reply!==undefined);
  const eps=Object.values(s.episodes||{});
  const press=count("pressure")+dates.filter(r=>r.reply===2).length+eps.filter(e=>e.i===2).length;
  const withdraw=count("withdraw");
  const space=count("soft")+dates.filter(r=>r.reply===1).length+(st.initiative||[]).filter(r=>r.i===1||r.i===3).length;
  const repair=st.repaired.length, growth=p.growthEvidence.length, trust=p.trustEvidence.length;
  const reflections=s.history.filter(h=>h.reflection?.accepted).length;
  const workshop=s.history[7],workshopKey=workshop?.narrativeScene?.choices?.[workshop.i]?.[0],support=["little","medium","full"].includes(workshopKey)?workshopKey:null;
  const journals=s.history.filter(h=>h.action==="journal").length;
  const observedDefense=s.history.filter(h=>h.narrativeScene?.body?.[0]?.includes("恋人飞快地看")).length;
  const news=s.ledger.filter(e=>e.mode===3).length;
  const rows=[];
  const push=(priority,head,body,ref)=>rows.push({priority,head,body,ref});
  const care=eps.find(e=>e.id==="daycare");
  if(care)push(10,L("一句普通的问候也能传递关心","A simple question can convey care","何気ない質問も気遣いになる"),L(care.i===0?"你主动问起恋人的一天，为对方留下了自由分享的空间。研究发现，信任相对较低的人尤其能从这种低威胁的关心中感受到被在意。持续真诚地倾听，比追求一次问候的效果更重要。":care.i===1?"你聊起了新开的面包店。下次也可以顺口问问“你昨天过得怎么样？”对不太确定自己是否被在意的人，这样一句问候可能格外有分量。":"你很想知道昨晚发生了什么，开口却像在追问行踪。换成“昨天过得怎么样”，对方就能自己决定从哪里说起。",care.i===0?"You asked about your partner's day and left room for voluntary sharing. Studies suggest this subtle signal of care is especially meaningful for relatively lower-trust people. Keep listening sincerely rather than expecting one question to change the relationship.":care.i===1?"Sharing your own day is a way to connect. Try also asking about your partner's experiences: this low-threat invitation may convey care especially to relatively lower-trust people.":"You asked your partner to report their whereabouts. A caring question differs from a demand: let your partner decide how much to share.",care.i===0?"恋人の一日を尋ね、自由に話せる余地を残しました。比較的信頼が低い人には、このさりげない気遣いが特に伝わりやすいことが示されています。一度の質問より、誠実に耳を傾け続けることが大切です。":care.i===1?"自分の日常を話すこともつながりです。恋人の経験も尋ねてみましょう。比較的信頼が低い人には、負担の少ない問いかけが特に気遣いを伝えやすいかもしれません。":"恋人に昨日の行動を報告するよう求めました。気遣いの質問と報告の要求は違います。何をどこまで話すかは相手に委ねましょう。"),"Cortes & Wood (2019)");
  const jealousy=eps.find(e=>e.id==="jealousy");
  if(jealousy)push(11,L("事实和猜测之间","Between facts and assumptions","事実と推測の間"),L(jealousy.i===2?"你看到一条带爱心的消息，担心对方有了别人，提出要看手机。后来，话题转到了隐私。回到那一刻，试着把“你是不是有别人了”换成“我看到这条消息有点不安，能跟我说说吗？”":jealousy.i===1?"你先喝了几口饮料，等心情平静一点再问起那条消息。你们后来谈到了和朋友单独见面时各自在意的事。让你们重新谈下去的，是暂停后愿意再开口。":"你表达了自己的不安，也给恋人解释的空间。依恋安全并非盲目信任，而是能够区分事实与推测，诚实讨论彼此的边界。",jealousy.i===2?"You treated an ambiguous message as proof of betrayal and demanded to see the phone. Unease is understandable, but a cue is not proof. Discuss concerns and boundaries rather than demand proof of innocence.":jealousy.i===1?"You took time to settle your feelings. A pause may help regulate emotion, but it matters to return to the concern later.":"You expressed your unease while allowing your partner to explain. Security is not blind trust; distinguish facts from assumptions and discuss boundaries honestly.",jealousy.i===2?"曖昧な通知を裏切りの証拠と捉え、スマホを見せるよう求めました。不安は自然でも、手がかりは証拠とは限りません。潔白の証明を求めるより、心配や境界線を話し合いましょう。":jealousy.i===1?"気持ちを落ち着かせる時間を取りました。一時停止は感情調整に役立ち得ますが、あとで心配事に戻ることも大切です。":"不安を伝え、相手が説明できる余地を残しました。安心感は盲目的な信頼ではなく、事実と推測を区別し、境界線を話し合うことにも関わります。"),"Arriaga et al. (2018); Chun et al. (2015)");
  const wallpaper=eps.find(e=>e.id==="wallpaper");
  if(wallpaper)push(9,L("日常里的关系象征","Everyday symbols of connection","日常のつながりの象徴"),L(wallpaper.i===2?"你希望恋人也用你的照片做锁屏。对方却想自己选。如果你在意的是“我有没有被你放在心上”，不妨把这份期待说出来。单凭锁屏判断不了一个人有多爱你。":"你们聊起了锁屏上的照片。游戏里，恋人回应的是你怎么讲起这张照片。原研究考察的是手机主人，新换上恋人的照片后，并未观察到依恋安全感提高。",wallpaper.i===2?"You asked for a matching lock screen as proof of love. A photo can symbolize closeness without becoming a test. Research found no security gain from adding photos, but declines after removing existing ones.":"You shared a moment about a lock-screen photo. Small reminders can carry affection without becoming a test of love. Research found no security gain from adding photos, but declines after removing existing ones.",wallpaper.i===2?"同じ壁紙を愛情の証明として求めました。写真は親密さの象徴であっても、試しにする必要はありません。研究では写真の追加で安心感は高まらず、既存の写真の削除で低下しました。":"ロック画面の写真について話しました。日常の象徴は愛情を伝えられますが、証明の課題にする必要はありません。研究では写真の追加で安心感は高まらず、既存の写真の削除で低下しました。"),"Conroy & Fraley (2026)");
  if(press>0)push(10+Math.min(press,6),L("别让担心变成指责","When worry becomes blame","不安を非難に変えない"),L("这个月你有 "+press+" 次选择了施压、责问或否定式回应。担心被忽略很正常，但反复质问可能让对方更防御，也更难得到真正的安慰。试着说清自己的感受与具体请求，例如：“我有点失落，下次能提前告诉我吗？”","You chose a pressuring, blaming or dismissive response "+press+" time(s). Worry about being overlooked is understandable, but repeated accusations can make a partner defensive. Try describing your feelings and a concrete request instead.","今月、責めたり圧力をかけたり、気持ちを否定する返答を"+press+"回選びました。不安は自然な感情ですが、繰り返し責めると相手は防御的になりやすくなります。気持ちと具体的な希望を伝えてみましょう。"),"Arriaga et al. (2018)");
  if(withdraw>0)push(10+Math.min(withdraw,5),L("给自己空间，也留一个出口","Space with a way back","距離を取っても戻れる道を"),L("你有 "+withdraw+" 次选择了退缩式回应。暂时冷静与压抑需要、拒绝沟通不同。可以说“我现在需要半小时，之后我们再聊”，让双方都知道这不是抛弃。","You chose a withdrawing response "+withdraw+" time(s). Taking time to settle differs from suppressing needs or shutting down communication. Try setting a time to reconnect.","距離を置く反応を"+withdraw+"回選びました。落ち着くための休憩と、気持ちを抑えて対話を閉ざすことは異なります。再び話す時間を伝えてみましょう。"),"Chun et al. (2015); Arriaga et al. (2018)");
  if(growth>0)push(8+Math.min(growth,5),L("爱一个人，也让对方成为自己","Love that supports growth","相手が自分らしくいられる愛"),L("你的选择让恋人经历了 "+growth+" 天与个人能力或自主探索有关的积极经验。对于依恋焦虑较高的人，短暂的安慰很重要，而逐渐相信自己有价值、有能力，也是建立更稳定安全感的一条路径。","Your choices provided "+growth+" day(s) of positive experiences involving competence or autonomous exploration. Reassurance can soothe attachment anxiety; growing confidence and self-worth may also help build more lasting security.","あなたの選択によって、恋人には能力や自律的な探索に関わる肯定的な経験が"+growth+"日ありました。不安を和らげる安心の言葉に加え、自信や自己価値を育てることも長期的な安定につながり得ます。"),"Arriaga et al. (2018)");
  if(trust>0||repair>0)push(8+Math.min(trust+repair,6),L("信任来自一次次可靠的经历","Trust grows through reliable experiences","信頼は確かな経験の積み重ね"),L("你们积累了 "+trust+" 天与可靠支持有关的积极经验，并解决了 "+repair+" 件曾经的分歧。对依恋回避较高的人，愿意依靠别人往往需要反复体验到：求助不会失去自主权，承诺也会兑现。","You built "+trust+" day(s) of positive dependable-support experiences and repaired "+repair+" earlier disagreement(s). People higher in avoidance may need repeated evidence that relying on someone need not mean losing autonomy, and that promises can be kept.","信頼できる支援に関わる肯定的な経験が"+trust+"日あり、以前のすれ違いを"+repair+"件修復しました。回避が高い人には、頼っても自律性が失われず、約束が守られる経験の積み重ねが大切になり得ます。"),"Arriaga et al. (2018); Fraley et al. (2021)");
  if(space>0)push(6+Math.min(space,5),L("亲密不等于时时刻刻在一起","Closeness allows independence","親密さと自分の時間"),L("你有 "+space+" 次选择尊重彼此的节奏或留出空间。独处、拒绝邀约本身不等于依恋回避；关键是能否在需要时互相回应。安全的关系容得下两个人不同的需要。","You chose to respect personal pace or space "+space+" time(s). Being alone or declining an invitation does not itself mean attachment avoidance. What matters is being responsive when needed.","相手のペースや自分の時間を尊重する選択が"+space+"回ありました。一人の時間や誘いを断ること自体は回避ではありません。必要な時に応え合えることが大切です。"),"Arriaga et al. (2018)");
  if(support)push(8,L("帮助不是越多越好，也不是越少越好","Support is not simply more or less","援助は量だけでは決まらない"),L("制作鱼灯时，你选择了"+({little:"少量协助",medium:"分担任务",full:"在征得同意后承担完整的搬运任务"}[support])+"。研究发现，高回避者在低到中等实际支持时可能更不舒服，而充分的实际支持有时反而更有效。这里的重点是具体任务与可感知的可靠性，不是强行替对方做决定。","At the lantern workshop, you chose "+({little:"a little practical help",medium:"to split the task",full:"to take over the moving task with permission"}[support])+". Research suggests highly avoidant recipients may react more negatively to low-to-moderate practical support, but sometimes benefit from high practical support. This concerns concrete assistance, not taking away choice.","魚灯作りでは"+({little:"少量の援助",medium:"作業の分担",full:"同意を得て運搬を引き受けること"}[support])+"を選びました。回避が高い人は少量から中程度の実際的援助に不快感を覚え、十分な援助で改善する場合があります。本人の選択権を奪うこととは異なります。"),"Girme et al. (2015)");
  if(observedDefense>0)push(9,L("为什么看了一眼就低下头？","Distance can conceal concern","気にしていないように見えても"),L("你在 "+observedDefense+" 个情境里看到恋人先注意你的表情、随后把视线移开。实验发现，高回避者可能先警觉于轻蔑等威胁线索，随后努力转移注意力；认知负荷较高时，这种防御更难维持。现实中不能仅凭一个眼神判断别人的依恋倾向。","In "+observedDefense+" scene(s), your partner noticed your expression and tried to shift attention away. Experiments suggest highly avoidant individuals can first attend to contempt cues and then effortfully disengage; high cognitive load can disrupt this process. A glance alone cannot establish a person's attachment orientation.","恋人が表情に注意を向けた後、注意をそらそうとする場面が"+observedDefense+"回ありました。実験では回避が高い人が軽蔑などの脅威にまず注意を向け、その後努力して注意をそらし、認知負荷が高いとそれが難しくなることが示されています。視線だけで愛着傾向は判断できません。"),"Chun et al. (2015)");
  if(reflections>0)push(8+Math.min(reflections,4),L("安全感也可以被暂时唤起","Security can be evoked briefly","安心感は一時的に呼び起こせる"),L("恋人有 "+reflections+" 次接受了你邀请的关系回忆或未来想象。想起被理解的具体时刻，或想象未来可靠的互动，可能暂时增强安全感。这不等于依恋特质立即改变，也不是必须依靠恋人才能进行的练习。","Your partner joined "+reflections+" secure recall or future imagery exercise(s). Remembering a concrete moment of being understood, or imagining a plausible supportive future, may temporarily strengthen felt security. It does not establish lasting trait change.","恋人は安心できる記憶や未来を想像する練習に"+reflections+"回参加しました。理解された場面や将来の支え合いを具体的に思い描くと、一時的な安心感が高まる可能性があります。特性が直ちに変わるわけではありません。"),"Yang & Xie (2026)");
  if(news)push(5,L("关系也生活在社会之中","Relationships exist in society","関係は社会の中にある"),L("你经历了 "+news+" 则小镇消息。疫情、社会逆境和关系能否被认可，都可能影响人们对未来的预期。研究发现国家层面的社会生态指标主要与依恋焦虑相关；同性伴侣面临的结构性压力也与感知关系稳定性有关。这些关联不能用来断定某个人的依恋类型。","You encountered "+news+" town news events. Adversity and social recognition can shape expectations about the future. Country-level findings mainly concern attachment anxiety; structural stress and perceived stability also matter in research on gay men's relationships. These associations do not determine an individual's attachment.","町のニュースを"+news+"件経験しました。社会的逆境や関係への承認は将来の見通しに関わり得ます。国レベルの研究は主に愛着不安との関連を示し、性的少数者の関係では安定性の認知も重要です。個人の愛着を決めつけることはできません。"),"Yang, Deng, & Zheng (2027); Yang & Zhai (2026)");
  push(journals?9+Math.min(journals,4):4,L("看见感受，也看见自己的需要","Notice feelings and your own needs","感情と自分の望みに気づく"),L((journals?"这个月你有 "+journals+" 晚选择了写手账，给自己留出观察感受的时间。":"回想这个月：")+"你是否能在着急时注意到自己的情绪，在做决定时分清自己想要什么，而不是只猜对方怎么想？安全感与有觉知地行动、自我概念清晰性有关。给自己一点时间感受当下，不必急着评判。",(journals?"You chose to journal on "+journals+" evening(s). ":"Looking back, ")+"Could you notice your feelings and distinguish your own wishes from guesses about your partner? Felt security is linked to acting with awareness and self-concept clarity. Take a moment to notice without rushing to judge.",(journals?"手帳を書く夜を"+journals+"回選びました。":"この一か月を振り返り、")+"自分の感情と希望に気づけたでしょうか。安心感は自覚的な行動や自己概念の明確さと関連します。判断を急がず今の気持ちに気づいてみましょう。"),"Yang & Oshio (2024)");
  push(3,L("这段故事能告诉你什么？","One month is not a lifetime","一か月は一生ではない"),L("一次好或坏的经历可能改变当下安全感，但不少变化会逐渐回落；只有部分经历与持久变化有关。无论结局如何，都不说明你或恋人注定是什么依恋类型。现实关系是否继续，也不由依恋分数决定。","One good or bad experience may shift felt security, but many changes fade; some are associated with lasting change. Your ending does not establish anyone's attachment style or determine whether a real relationship should continue.","一度の良い・悪い経験はその時の安心感に影響しても、多くの変化は次第に戻ります。持続する変化もありますが、結末で誰かの愛着タイプや現実の関係の継続を判断することはできません。"),"Fraley et al. (2021)");
  // A strength is tied to an actual decision in this playthrough, not an inferred trait.
  const strengths=[];
  const addStrength=(priority,d,choice,head,explanation,ref,duplicate)=>{
   if(!choice||choice.length!==3)return;
   strengths.push({priority,head,body:L("第"+(Story15.number(d,s.cfg))+"天，你选了“"+choice[0]+"” "+explanation[0],"On day "+(Story15.number(d,s.cfg))+", you chose “"+choice[1]+"”. "+explanation[1],(Story15.number(d,s.cfg))+"日目、あなたは「"+choice[2]+"」を選びました。"+explanation[2]),ref,duplicate});
  };
  const asem="Arriaga et al. (2018)";
  const specific=(d,allowed,priority,head,explanation,ref,duplicate)=>{
   const h=s.history[d],c=h?.narrativeScene?.choices?.[h.i];
   if(c&&allowed.includes(c[0]))addStrength(priority,d,c[1],head,explanation,ref,duplicate);
  };
  specific(18,["growth","esteem"],100,L("值得肯定 · 你支持了恋人的梦想","Well done: supporting your partner's dreams","良かった点：恋人の夢を支えた"),L("你认真对待了那本笔记里的愿望。依恋安全感增强模型提出，如果一个人反复感受到自己有价值、有能力，就可能逐渐减少对被拒绝的担忧。游戏把这种体验记在了依恋焦虑这一项里。","You made room for your partner's own goals rather than deciding their future. ASEM proposes that experiences supporting self-worth and competence may gradually ease attachment anxiety.","恋人の未来を代わりに決めず、本人の目標を探る余地を残しました。ASEMでは、自己価値や能力を支える経験が愛着不安を徐々に和らげ得ると考えます。"),asem,"爱一个人，也让对方成为自己");
  specific(7,["full"],95,L("值得肯定 · 你尊重了自主性，也提供了帮助","Well done: reliable help with respect for autonomy","良かった点：自律性を尊重した援助"),L("搬运鱼灯材料时，你征求同意并承担具体任务，没有接管恋人的制作过程。这为对方提供了可靠依赖的体验，同时保留了选择权。","You asked permission and took on a specific task without taking over your partner's work. This offers an experience of reliable dependence while preserving choice.","魚灯の材料を運ぶ時、同意を得て具体的な作業を担い、制作は相手に任せました。選択権を保ちながら頼れる経験を作る行動です。"),"Girme et al. (2015); "+asem,"帮助不是越多越好，也不是越少越好");
  specific(11,["soft"],92,L("值得肯定 · 你尊重了恋人的个人时间","Well done: respecting time apart","良かった点：一人の時間を尊重した"),L("当恋人想独处时，你没有把个人空间当作拒绝。亲密和自主并不矛盾，允许双方拥有自己的生活，也是安全相处的一部分。","When your partner wanted time alone, you did not treat personal space as rejection. Closeness and autonomy can coexist; both people can have lives of their own.","恋人が一人の時間を望んだ時、それを拒絶と決めつけませんでした。親密さと自律性は両立し、それぞれの生活を尊重することも安心できる関係の一部です。"),asem,"亲密不等于时时刻刻在一起");
  specific(1,["repair"],90,L("值得肯定 · 你清楚表达了自己的需要","Well done: expressing a concrete need","良かった点：自分の希望を具体的に伝えた"),L("面对迟到，你表达担忧，并提出下次提前联系的具体请求，而不是攻击对方的人格。这样的沟通既照顾自己的需要，也给对方理解和回应的机会。","When your partner was late, you expressed concern and made a concrete request rather than attacking their character. This respects your needs while giving your partner room to respond.","遅刻に対して心配を伝え、人格を責めずに次回の具体的な希望を伝えました。自分の希望を大切にしながら、相手が応答する余地を残す関わり方です。"),asem,null);
  for(const [d0,ep] of Object.entries(s.episodes||{})){
   const d=Number(d0),choice=V25_EPISODES[ep.id]?.[ep.i];if(ep.i!==0||!choice)continue;
   if(ep.id==="jealousy")addStrength(110,d,choice,L("值得肯定 · 你面对怀疑时选择了沟通","Well done: talking through uncertainty","良かった点：疑念を対話につなげた"),L("你没有压抑不安，也没有把猜测当成事实，而是主动询问并给恋人解释的空间。区分情绪、事实和解释，是面对关系威胁时有价值的调节方式。","You neither suppressed your unease nor treated an assumption as fact. You asked and left room for an explanation. Distinguishing feelings, facts and interpretations is a useful way to handle relationship threat.","不安を抑え込まず、推測を事実と決めつけずに尋ね、説明の余地を残しました。感情・事実・解釈を区別することは、関係への脅威に対処する上で役立ちます。"),asem,"事实和猜测之间");
   if(ep.id==="daycare")addStrength(98,d,choice,L("值得肯定 · 你主动关心了恋人的日常","Well done: showing interest in everyday life","良かった点：恋人の日常に関心を向けた"),L("你主动询问，而没有要求对方交代行踪。这种低威胁的关心能传递愿意倾听的态度，对信任较低的人可能尤其有意义。","You asked with interest rather than demanding an account of your partner's whereabouts. This low-threat signal of care conveys willingness to listen and may be especially meaningful for people lower in trust.","行動の報告を求めず、日常に関心を向けました。負担の少ない気遣いは聞く姿勢を伝え、信頼が比較的低い人には特に意味を持ち得ます。"),"Cortes & Wood (2019)","一句普通的问候也能传递关心");
   if(ep.id==="wallpaper")addStrength(94,d,choice,L("值得肯定 · 你表达喜欢，也尊重隐私","Well done: affection with respect for privacy","良かった点：愛情とプライバシーの尊重"),L("你分享了照片带来的珍贵回忆，却没有要求恋人用同样的方式证明爱。真正值得肯定的是你的表达和尊重，而不是设置壁纸本身。","You shared a treasured memory without requiring your partner to prove love in the same way. What deserves recognition is your expression and respect, not the wallpaper itself.","写真の思い出を伝え、同じ形で愛情を証明するよう求めませんでした。評価したいのは壁紙そのものではなく、気持ちの伝え方と尊重です。"),"Conroy & Fraley (2026); "+asem,"日常里的关系象征");
   if(ep.id==="cold")addStrength(88,d,choice,L("值得肯定 · 你照顾了恋人的身体和选择","Well done: care without pressure","良かった点：体調と本人の選択を尊重した"),L("恋人不舒服时，你提供力所能及的帮助，同时让对方休息，不把取消见面视为不爱。这体现了伴侣回应性，而不是通过牺牲自己的需要来讨好对方。","When your partner felt unwell, you offered help and let them rest rather than treating a cancelled meeting as rejection. This is partner responsiveness, not a demand for self-sacrifice.","恋人の体調が悪い時、援助を申し出て休息を尊重し、会えないことを拒絶と決めつけませんでした。これは相手の状態に応じた関わりであり、自己犠牲を求めるものではありません。"),asem,null);
  }
  const journalDay=s.history.findIndex(h=>h?.action==="journal");
  if(journalDay>=0)addStrength(70,journalDay,L("写手账","Write in my journal","手帳を書く"),L("值得肯定 · 你给自己留了觉察时间","Well done: making time for awareness","良かった点：自分に気づく時間を作った"),L("你选择停下来观察自己的感受和需要。这提供了练习有觉知地行动的机会，而不是只围绕恋人的反应做决定。","You chose to pause and notice your feelings and needs. This offers a chance to practice acting with awareness instead of basing every decision on your partner's reaction.","立ち止まって自分の感情や望みに気づく時間を選びました。相手の反応だけで決めず、自覚的に行動する練習の機会になります。"),"Yang & Oshio (2024)","看见感受，也看见自己的需要");
  const strength=strengths.sort((a,b)=>b.priority-a.priority)[0]||null;
  push(2,L("把情绪和事实分开","Separate feelings from facts","感情と事実を分ける"),L("感到不安并不意味着关系真的有危险。下次遇到模糊的消息，先问自己：我知道什么？我猜测什么？我希望对方怎样回应？然后再提出具体请求。","Feeling uneasy does not establish that a relationship is in danger. Ask: What do I know? What am I assuming? What response would I like? Then make a concrete request.","不安を感じても、関係が危険だと決まったわけではありません。何を知っているか、何を推測しているか、どんな応答を望むかを整理して、具体的に伝えましょう。"),"Arriaga et al. (2018); Yang & Oshio (2024)");
  push(1,L("关系需要双方共同参与","Both people matter","関係は二人で育てる"),L("安全的相处不是一个人不断忍耐或修复一切。表达需要、尊重拒绝、观察承诺是否兑现，都是关系中的重要信息。对方的选择不由你控制，结束不适合的关系也是一种合理选择。","Security does not mean one person must endure or repair everything. Expressing needs, respecting refusals and noticing follow-through all provide information. You cannot control another person's choices; ending an unsuitable relationship can be reasonable.","安心できる関係は一人がすべてを我慢し修復することではありません。希望を伝え、拒否を尊重し、約束が守られるかを見ることが大切です。相手の選択は支配できず、合わない関係を終えることも合理的です。"),"Arriaga et al. (2018)");
  const ranked=rows.sort((a,b)=>b.priority-a.priority);
  if(!s.cfg.finale270)return ranked.slice(0,3);
  // Avoid using the same evidence as both the praise and a separate suggestion.
  const duplicate=strength?.duplicate||null;
  const picked=ranked.filter(x=>x.head[0]!==duplicate).slice(0,strength?4:5);
  return strength?[strength,...picked]:picked;
 }
 // Additional v35 state variables describe the fictional partner, not the player.
 function context(s){const p=s.psych26;return {stability:p.stability,trust:careTrust(s),load:s.load,awareness:p.awareness??null,clarity:p.clarity??null,growthDays:p.growthEvidence.length,dependDays:p.trustEvidence.length};}
 function reflect(s,before){if(!s.cfg.theory35)return;const p=s.psych26,[u,a]=s.stats;
   // Model a small awareness-mediated pathway; parameters are illustrative only.
   const target=clamp(52+(u-55)*.42-(a-40)*.30-Math.max(0,s.load-35)*.18,15,90);
   const next=clamp(p.awareness+Math.max(-3,Math.min(3,Math.round((target-p.awareness)*.25))),15,90);
   const moved=next-p.awareness;p.awareness=next;
   p.clarity=clamp(p.clarity+Math.max(-2,Math.min(2,Math.round(moved*.65+(48+(next-50)*.55-(a-40)*.12-p.clarity)*.12))),15,90);
 }
 function defense(s,d){if(!s.cfg.theory35||s.stats[2]<50||d===29)return null;
   if(![1,11,13,20,27].includes(d)||!threat(s,d))return null;
   return s.load>=48?"loaded":"withdraw";
 }
 return {init,evidence,settle,calendar,episodeDay,morningLoad,decorate,choose,bulletin,observe,ending,threat,feedback,careTrust,dynamicTraits,context,reflect,defense};
})();