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
 function init(s){s.psych26={initial:s.partner.slice(),credit:[0,0],daily:{},stability:50,settled:[],growthEvidence:[],trustEvidence:[]};}
 function evidence(s,self,trust,d=s.day){
  const p=s.psych26;if(!p||d>=29)return;
  const day=p.daily[d]||(p.daily[d]=[[0,0],[0,0]]);
  [self,trust].forEach((v,j)=>{const weight=s.cfg.traits269?Math.min(2,Math.abs(v)):1;if(v>0)day[j][0]=Math.max(day[j][0],weight);if(v<0)day[j][1]=Math.max(day[j][1],weight);});
 }
 function settle(s,d=s.day){
  const p=s.psych26;if(!p||p.settled.includes(d))return;p.settled.push(d);
  const daily=p.daily[d]||[[0,0],[0,0]];
  daily.forEach(([good,bad],j)=>{
    if(good&&!bad)(j===0?p.growthEvidence:p.trustEvidence).push(d);
    p.credit[j]+=good-bad;
    const threshold=s.cfg.traits269?3:4,limit=s.cfg.traits269?18:14;
    if(Math.abs(p.credit[j])>=threshold){
      const sign=Math.sign(p.credit[j]);p.credit[j]-=sign*threshold;
      s.stats[j+1]=clamp(s.stats[j+1]-sign*2,Math.max(0,p.initial[j]-limit),Math.min(100,p.initial[j]+limit));
    }
  });
 }
 function changeStability(s,n){s.psych26.stability=clamp(s.psych26.stability+n,10,90);}
 // Narrative-only proxy for confidence in partner responsiveness; distinct from
 // stability, felt security, and attachment dimensions; not a validated score.
 function careTrust(s){
  const p=s.psych26,[a,v]=p.initial;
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
 function episodeDay(s,d=s.day){return (d+1)%3===0;}
 function morningLoad(s){return clamp(s.load*.64+10+(s.cfg.luck[s.day]+100)*.07+(s.day===13?10:0));}
 function decorate(s,d,base){
  if(!base||s.history[d]?.narrativeScene)return base;
  let body=base.body.slice(),choices=base.choices.map(x=>[x[0],x[1].slice(),x[2].slice()]),remote=false;
  // Replace rather than append the missed meeting, so nobody appears in two incompatible scenes.
  if(d===26&&body[0].includes("昨天约好的见面时间到了")){
    remote=true;body=L("昨天约好的见面时间到了。你在长椅等了很久，恋人没有出现，也没有及时回消息。后来手机亮起：“对不起，今天没能来。我有些话还没想好怎么说。”","You waited at the bench at the agreed time. Your partner never arrived or replied promptly. Later your phone lights up: “Sorry I couldn't make it. I haven't figured out what to say.”","約束の時間にベンチで待ったが、恋人は現れず、連絡もなかった。あとでスマホに届く。「行けなくてごめん。どう話せばいいか、まだ分からない」");
    choices=[["repair",L("我等了很久。我们需要谈谈这次失约。","I waited a long time. We need to talk about this missed meeting.","長い間待った。今回のことを話したい。"),L("恋人回复：“好。明天找个时间说清楚。”","Your partner replies, “Okay. Let's make time tomorrow.”","「うん。明日時間を作って話そう」と返信が来た。")],["soft",L("我今天先回家。等我准备好了再聊。","I'm going home for now. Let's talk when I'm ready.","今日は帰るね。気持ちが整ってから話そう。"),L("你收起手机，给自己留出一点时间。","You put away your phone and take some time for yourself.","スマホをしまい、自分の時間を取る。")],["pressure",L("你总是这样。根本不在乎我吧。","You always do this. You don't care about me, do you?","いつもこうだね。私のことなんてどうでもいいんでしょ。"),L("对话停在未读的消息上。","The conversation stops at an unread message.","未読のまま会話が止まった。")]];
  }
  // A concrete task, with permission and different amounts of practical support.
  if(d===7){
    choices[0]=["little",L("我递给你需要的材料，剩下的你自己来。","I'll pass what you need; you do the rest.","必要な材料を渡すね。あとは任せる。"),L("恋人接过材料，继续按自己的方法制作。","Your partner takes the materials and continues in their own way.","材料を受け取り、自分のやり方で作業を続ける。")];
    choices[1]=["medium",L("我来搬一半，你来搬另一半，可以吗？","Shall I move half and you move the other half?","半分ずつ運ぶのはどう？"),L("你们一起搬材料，时不时停下来确认放在哪里。","You move the materials together, pausing to coordinate where they go.","一緒に材料を運び、時々置き場所を確かめる。")];
    choices[2]=["full",L("如果你愿意，我把这批材料都搬好，你专心量尺寸。","If you'd like, I'll move all these materials while you focus on measuring.","よければ材料は全部運ぶよ。寸法を測るのに集中して。"),L("恋人点头，告诉你材料应该放在哪里。你搬完后，把工作台留给恋人。","Your partner agrees and shows you where the materials go. You finish and leave the workbench to them.","うなずいて置き場所を教えてくれる。運び終え、作業台を任せた。")];
    if(s.stats[2]>=55){
      choices[0][2]=join(choices[0][2],L("恋人把尺子握在手里：“我先自己试试，实在不行再叫你。”","Your partner keeps hold of the ruler. “I'll try on my own first and ask if I get stuck.”","恋人は定規を握ったまま言う。「まず自分でやってみるね。困ったら頼むよ」"));
      choices[1][2]=join(choices[1][2],L("搬到一半，恋人突然停下来：“等等，我自己能搬。你是不是觉得我做不好？”虽然你只是想帮忙，恋人却有点不自在。","Halfway through, your partner stops. “Wait, I can do this. Do you think I can't manage?” Your help seems to have made them uneasy.","半分ほど運んだところで恋人が手を止める。「待って、自分でできるよ。うまくできないと思ってる？」手伝うつもりでも、恋人は少し落ち着かない様子だ。"));
      choices[2][2]=join(choices[2][2],L("看着已经搬好的材料，恋人终于松了口气：“原来我不用什么都一个人扛。谢谢，接下来我来。”","Seeing the materials ready, your partner finally relaxes. “Maybe I don't have to do everything alone. Thanks; I'll take it from here.”","運び終えた材料を見て、恋人はほっとする。「全部一人で抱えなくてもいいんだね。ありがとう、続きは任せて」"));
    }
  }
  // Two-stage threat detection and resource-dependent disengagement, depicted rather than diagnosed.
  if(!remote&&d!==15&&d!==29&&threat(s,d)&&s.stats[2]>=48&&s.cfg.luck[d]<Math.min(60,s.stats[2]-20)){
    const strain=s.load>=48;
    body=join(body,strain?L("恋人飞快地看了你一眼，想装作没事，低头忙自己的事情。可今天已经忙得焦头烂额，过了一会儿又忍不住问：“你刚刚……是不是有点生我的气？”","Your partner glances at you and tries to focus on something else. Already overwhelmed today, they look back and ask, “Were you… a little upset with me just now?”","恋人は一瞬あなたを見て、何でもないふりで手元に集中しようとする。でも今日は余裕がなく、また顔を上げて尋ねる。「さっき……少し怒ってた？」"):L("恋人飞快地看了一眼你的表情，手上的动作顿了一下，随即低头继续做自己的事。“没事，我自己缓一会儿就好。”","Your partner glances at your expression, pauses, then looks down and returns to what they were doing. “It's fine. I'll take a moment on my own.”","恋人は一瞬あなたの表情を見て手を止め、すぐに手元の作業に戻る。「大丈夫。少し一人で落ち着くね」"));
  }
  
  // Anxiety is fear of rejection, not simply a wish to be together.
  if(!remote&&d!==29&&[1,11,15,17].includes(d)&&s.stats[1]>=55&&s.cfg.luck[(d+3)%30]<s.stats[1]-20){
    body=join(body,d===15?L("紧接着又收到一条消息：“你会不会觉得我没把你放在心上？我有点担心。”","Another message follows: “Are you worried you're not important to me? I'm a little anxious.”","続けてメッセージが届く。「大切にしてないって思われたかな。ちょっと心配で」"):L("恋人迟疑了一下，轻声问：“你会不会因为这件事，觉得我不够好？”","Your partner hesitates. “Does this make you think I'm not good enough?”","恋人は少しためらって尋ねる。「このことで、私じゃだめだって思った？」"));
    choices=choices.map(x=>["safe","repair","clear"].includes(x[0])?[x[0],x[1],join(x[2],d===15?L("恋人回道：“知道了。等时间确定，我再联系你。”","Your partner replies, “Okay. I'll let you know when the time is confirmed.”","「分かった。時間が決まったら連絡するね」と返信が来る。"):L("恋人长出一口气：“原来有不同的想法，也不代表我们不喜欢对方了。”","Your partner exhales. “So disagreeing doesn't mean we don't like each other anymore.”","恋人はほっと息をつく。「考えが違っても、好きじゃなくなったわけじゃないんだね」"))]:x);
  }
  if(d===18&&s.stats[1]>=45)choices=choices.map(x=>["growth","esteem"].includes(x[0])?[x[0],x[1],join(x[2],L("恋人认真看着自己的计划：“以前总担心别人会不会失望。现在想试试按自己的心意做一次。就算失败，也不代表我不值得被喜欢。”","Your partner studies their plans. “I used to worry about disappointing people. Now I'd like to try something I actually want. Even if I fail, that doesn't make me unworthy of love.”","恋人は自分の計画を見つめる。「前は人をがっかりさせないか心配だった。今度は自分がしたいことに挑戦したい。失敗しても、愛される価値がなくなるわけじゃないよね」"))]:x);
  if(d===27&&s.story.unresolved.length===0&&s.story.promises>0&&s.story.recalls.length>0)body=join(body,L("“有变化就早点告诉彼此，这一点我们现在好像比以前做得好。”","“I think we've got better at telling each other when plans change.”","「予定が変わったら早めに伝えること、前よりできるようになった気がする」"));
  if(d===29&&!base.absent&&s.psych26.stability>=63)body=join(body,L("恋人把日历翻到下个月，留出一个尚未写上安排的周末。","Your partner turns the calendar to next month, leaving one weekend unplanned.","恋人は来月のカレンダーを開き、予定のない週末を残した。"));
  if(d===29&&s.episodes[d]?.restDay&&!base.absent){remote=true;body=L("恋人今天还在家休息。你把鱼灯和自己的想法拍成照片，准备通过消息一起读完那行秘密。","Your partner is resting at home. You photograph the lantern and your thoughts so you can read the secret together by message.","恋人は家で休んでいる。魚灯と自分の気持ちを写真に撮り、メッセージで秘密の言葉を一緒に読もうとする。");choices=choices.map(x=>[x[0],x[1],L("你把自己的想法发给恋人，等待回应。","You send your thoughts and wait for a reply.","自分の気持ちを送り、返事を待つ。")]);}
  return {...base,body,choices,remote};
 }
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
    evidence(s,self,trust,d);
  }
  s.history.push({i,extra:"",prev,load:stress,delta:s.stats.map((n,j)=>n-prev[j]),after:s.stats.slice(),pair:[s.stats[1],s.stats[2],...s.partner,s.stats[3]]});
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
  // Personal relevance varies independently of gender, identity and appearance.
  const relevance=.35+(s.cfg.luck[(s.day+11)%30]+100)/200*.65;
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
  if(continuity)changeStability(s,Math.round(continuity*relevance));
  // Explicitly no trait credit from a news item or its one-off response.
  s.news[s.day]={i,delta:s.stats.map((n,j)=>n-prev[j])};
 }
 function observe(s,ctx,entry){
  const d=ctx.day,st=s.story;if(!s.psych26||d===29)return;
  if(ctx.mode===0){
    const k=ctx.sc.choices[ctx.i][0];
    if(harmful(k))changeStability(s,-3);
    if(d===7&&st.choices[1]===0){changeStability(s,2);if(s.cfg.traits269)evidence(s,0,1,d);}
    if(d===15&&st.choices[1]===0&&ctx.i===0){changeStability(s,3);if(s.cfg.traits269)evidence(s,0,1,d);}
    if(st.repaired.length>(ctx.repairedBefore??st.repaired.length)){changeStability(s,3);evidence(s,0,1,d);}
    if(d===13&&["repair","depend","date"].includes(k))changeStability(s,2);
    if(d===26&&ctx.sc.remote){changeStability(s,-6);if(!st.unresolved.includes(d))st.unresolved.push(d);}
  }
  if(ctx.mode===6&&ctx.i===2)changeStability(s,-2);
  if(s.cfg.traits269&&ctx.mode===6&&ctx.i===0){const date=s.dates[d];if(date?.twist&&[3,18].includes(date.i))evidence(s,1,0,d);if(date?.twist&&[0,2,4,7].includes(date.i))evidence(s,0,1,d);}
  if(ctx.mode===5&&ctx.i===2)changeStability(s,-1);
  if(ctx.mode===4&&entry.initiative===3)changeStability(s,1); // clear scheduling information, not rejection penalty
 }
 function ending(s){
  const st=s.story,p=s.psych26,[u,a,v,t]=s.stats,z=p.stability,recent=st.unresolved.filter(d=>d>=15).length;
  if(s.cfg.finale270){
   if(st.absent)return 5;
   if(st.future===3)return 1;
   const conflictChance=Math.max(.08,Math.min(.85,.30+(a-35)*.009+(40-t)*.008+(40-z)*.006));
   if(st.hurt>=4&&recent>=2&&t<45&&z<48&&(s.cfg.luck[29]+100)/201<conflictChance)return 4;
   if(t<28&&z<45)return 1;
   if(st.future===2||t<48||z<42||u<30||st.unresolved.length>=3&&z<54)return 3;
   if(st.future===1&&t>=75&&u>=60&&z>=56&&st.unresolved.length<=1&&st.growth>=1&&(a+v<=105||t>=88))return 2;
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
  if(care)push(10,L("一句普通的问候也能传递关心","A simple question can convey care","何気ない質問も気遣いになる"),L(care.i===0?"你主动问起恋人的一天，为对方留下了自由分享的空间。研究发现，信任相对较低的人尤其能从这种低威胁的关心中感受到被在意。持续真诚地倾听，比追求一次问候的效果更重要。":care.i===1?"你分享了自己的日常，这也是一种连接方式。下次不妨也主动问问恋人的经历：对信任相对较低的人，这样的低威胁邀请尤其可能传递关心。":"你要求恋人汇报昨天的行踪。主动问候与要求交代不同：让对方决定分享多少，才更接近研究中的低威胁关心。",care.i===0?"You asked about your partner's day and left room for voluntary sharing. Studies suggest this subtle signal of care is especially meaningful for relatively lower-trust people. Keep listening sincerely rather than expecting one question to change the relationship.":care.i===1?"Sharing your own day is a way to connect. Try also asking about your partner's experiences: this low-threat invitation may convey care especially to relatively lower-trust people.":"You asked your partner to report their whereabouts. A caring question differs from a demand: let your partner decide how much to share.",care.i===0?"恋人の一日を尋ね、自由に話せる余地を残しました。比較的信頼が低い人には、このさりげない気遣いが特に伝わりやすいことが示されています。一度の質問より、誠実に耳を傾け続けることが大切です。":care.i===1?"自分の日常を話すこともつながりです。恋人の経験も尋ねてみましょう。比較的信頼が低い人には、負担の少ない問いかけが特に気遣いを伝えやすいかもしれません。":"恋人に昨日の行動を報告するよう求めました。気遣いの質問と報告の要求は違います。何をどこまで話すかは相手に委ねましょう。"),"Cortes & Wood (2019)");
  const jealousy=eps.find(e=>e.id==="jealousy");
  if(jealousy)push(11,L("事实和猜测之间","Between facts and assumptions","事実と推測の間"),L(jealousy.i===2?"你曾把一条暧昧消息理解为背叛，并要求查看手机。感到不安可以理解，但线索并不等于证据。表达担忧、协商边界，比强迫证明清白更有助于沟通。":jealousy.i===1?"你先给自己一点时间平复情绪。暂时停下来可以帮助调节情绪，但之后仍需要回到真正让你不安的问题。":"你表达了自己的不安，也给恋人解释的空间。依恋安全并非盲目信任，而是能够区分事实与推测，诚实讨论彼此的边界。",jealousy.i===2?"You treated an ambiguous message as proof of betrayal and demanded to see the phone. Unease is understandable, but a cue is not proof. Discuss concerns and boundaries rather than demand proof of innocence.":jealousy.i===1?"You took time to settle your feelings. A pause may help regulate emotion, but it matters to return to the concern later.":"You expressed your unease while allowing your partner to explain. Security is not blind trust; distinguish facts from assumptions and discuss boundaries honestly.",jealousy.i===2?"曖昧な通知を裏切りの証拠と捉え、スマホを見せるよう求めました。不安は自然でも、手がかりは証拠とは限りません。潔白の証明を求めるより、心配や境界線を話し合いましょう。":jealousy.i===1?"気持ちを落ち着かせる時間を取りました。一時停止は感情調整に役立ち得ますが、あとで心配事に戻ることも大切です。":"不安を伝え、相手が説明できる余地を残しました。安心感は盲目的な信頼ではなく、事実と推測を区別し、境界線を話し合うことにも関わります。"),"Arriaga et al. (2018); Chun et al. (2015)");
  const wallpaper=eps.find(e=>e.id==="wallpaper");
  if(wallpaper)push(9,L("日常里的关系象征","Everyday symbols of connection","日常のつながりの象徴"),L(wallpaper.i===2?"你曾要求恋人也用你的照片来证明爱。锁屏可以是亲密的象征，却不必成为考验。研究发现添加照片并未提高依恋安全感；已有照片被移除时才观察到下降。":"你们聊起了手机锁屏上的照片。日常的小象征可以承载珍惜，但不必变成证明爱情的任务。研究发现添加照片并未提高依恋安全感；已有照片被移除时才观察到下降。",wallpaper.i===2?"You asked for a matching lock screen as proof of love. A photo can symbolize closeness without becoming a test. Research found no security gain from adding photos, but declines after removing existing ones.":"You shared a moment about a lock-screen photo. Small reminders can carry affection without becoming a test of love. Research found no security gain from adding photos, but declines after removing existing ones.",wallpaper.i===2?"同じ壁紙を愛情の証明として求めました。写真は親密さの象徴であっても、試しにする必要はありません。研究では写真の追加で安心感は高まらず、既存の写真の削除で低下しました。":"ロック画面の写真について話しました。日常の象徴は愛情を伝えられますが、証明の課題にする必要はありません。研究では写真の追加で安心感は高まらず、既存の写真の削除で低下しました。"),"Conroy & Fraley (2026)");
  if(press>0)push(10+Math.min(press,6),L("别让担心变成指责","When worry becomes blame","不安を非難に変えない"),L("这个月你有 "+press+" 次选择了施压、责问或否定式回应。担心被忽略很正常，但反复质问可能让对方更防御，也更难得到真正的安慰。试着说清自己的感受与具体请求，例如：‘我有点失落，下次能提前告诉我吗？’","You chose a pressuring, blaming or dismissive response "+press+" time(s). Worry about being overlooked is understandable, but repeated accusations can make a partner defensive. Try describing your feelings and a concrete request instead.","今月、責めたり圧力をかけたり、気持ちを否定する返答を"+press+"回選びました。不安は自然な感情ですが、繰り返し責めると相手は防御的になりやすくなります。気持ちと具体的な希望を伝えてみましょう。"),"Arriaga et al. (2018)");
  if(withdraw>0)push(10+Math.min(withdraw,5),L("给自己空间，也留一个出口","Space with a way back","距離を取っても戻れる道を"),L("你有 "+withdraw+" 次选择了退缩式回应。暂时冷静与压抑需要、拒绝沟通不同。可以说‘我现在需要半小时，之后我们再聊’，让双方都知道这不是抛弃。","You chose a withdrawing response "+withdraw+" time(s). Taking time to settle differs from suppressing needs or shutting down communication. Try setting a time to reconnect.","距離を置く反応を"+withdraw+"回選びました。落ち着くための休憩と、気持ちを抑えて対話を閉ざすことは異なります。再び話す時間を伝えてみましょう。"),"Chun et al. (2015); Arriaga et al. (2018)");
  if(growth>0)push(8+Math.min(growth,5),L("爱一个人，也让对方成为自己","Love that supports growth","相手が自分らしくいられる愛"),L("你的选择让恋人经历了 "+growth+" 天与个人能力或自主探索有关的积极经验。对于依恋焦虑较高的人，短暂的安慰很重要，而逐渐相信自己有价值、有能力，也是建立更稳定安全感的一条路径。","Your choices provided "+growth+" day(s) of positive experiences involving competence or autonomous exploration. Reassurance can soothe attachment anxiety; growing confidence and self-worth may also help build more lasting security.","あなたの選択によって、恋人には能力や自律的な探索に関わる肯定的な経験が"+growth+"日ありました。不安を和らげる安心の言葉に加え、自信や自己価値を育てることも長期的な安定につながり得ます。"),"Arriaga et al. (2018)");
  if(trust>0||repair>0)push(8+Math.min(trust+repair,6),L("信任来自一次次可靠的经历","Trust grows through reliable experiences","信頼は確かな経験の積み重ね"),L("你们积累了 "+trust+" 天与可靠支持有关的积极经验，并解决了 "+repair+" 件曾经的分歧。对依恋回避较高的人，愿意依靠别人往往需要反复体验到：求助不会失去自主权，承诺也会兑现。","You built "+trust+" day(s) of positive dependable-support experiences and repaired "+repair+" earlier disagreement(s). People higher in avoidance may need repeated evidence that relying on someone need not mean losing autonomy, and that promises can be kept.","信頼できる支援に関わる肯定的な経験が"+trust+"日あり、以前のすれ違いを"+repair+"件修復しました。回避が高い人には、頼っても自律性が失われず、約束が守られる経験の積み重ねが大切になり得ます。"),"Arriaga et al. (2018); Fraley et al. (2021)");
  if(space>0)push(6+Math.min(space,5),L("亲密不等于时时刻刻在一起","Closeness allows independence","親密さと自分の時間"),L("你有 "+space+" 次选择尊重彼此的节奏或留出空间。独处、拒绝邀约本身不等于依恋回避；关键是能否在需要时互相回应。安全的关系容得下两个人不同的需要。","You chose to respect personal pace or space "+space+" time(s). Being alone or declining an invitation does not itself mean attachment avoidance. What matters is being responsive when needed.","相手のペースや自分の時間を尊重する選択が"+space+"回ありました。一人の時間や誘いを断ること自体は回避ではありません。必要な時に応え合えることが大切です。"),"Arriaga et al. (2018)");
  if(support)push(8,L("帮助不是越多越好，也不是越少越好","Support is not simply more or less","援助は量だけでは決まらない"),L("制作鱼灯时，你选择了"+({little:"少量协助",medium:"分担任务",full:"在征得同意后承担完整的搬运任务"}[support])+"。研究发现，高回避者在低到中等实际支持时可能更不舒服，而充分的实际支持有时反而更有效。这里的重点是具体任务与可感知的可靠性，不是强行替对方做决定。","At the lantern workshop, you chose "+({little:"a little practical help",medium:"to split the task",full:"to take over the moving task with permission"}[support])+". Research suggests highly avoidant recipients may react more negatively to low-to-moderate practical support, but sometimes benefit from high practical support. This concerns concrete assistance, not taking away choice.","魚灯作りでは"+({little:"少量の援助",medium:"作業の分担",full:"同意を得て運搬を引き受けること"}[support])+"を選びました。回避が高い人は少量から中程度の実際的援助に不快感を覚え、十分な援助で改善する場合があります。本人の選択権を奪うこととは異なります。"),"Girme et al. (2015)");
  if(observedDefense>0)push(9,L("看起来不在意，未必真的不在意","Distance can conceal concern","気にしていないように見えても"),L("你在 "+observedDefense+" 个情境里看到恋人先注意你的表情、随后试着把注意力移开。实验发现，高回避者可能先警觉于轻蔑等威胁线索，随后努力转移注意力；认知负荷较高时，这种防御更难维持。现实中不能仅凭一个眼神判断别人的依恋倾向。","In "+observedDefense+" scene(s), your partner noticed your expression and tried to shift attention away. Experiments suggest highly avoidant individuals can first attend to contempt cues and then effortfully disengage; high cognitive load can disrupt this process. A glance alone cannot establish a person's attachment orientation.","恋人が表情に注意を向けた後、注意をそらそうとする場面が"+observedDefense+"回ありました。実験では回避が高い人が軽蔑などの脅威にまず注意を向け、その後努力して注意をそらし、認知負荷が高いとそれが難しくなることが示されています。視線だけで愛着傾向は判断できません。"),"Chun et al. (2015)");
  if(reflections>0)push(8+Math.min(reflections,4),L("安全感也可以被暂时唤起","Security can be evoked briefly","安心感は一時的に呼び起こせる"),L("恋人有 "+reflections+" 次接受了你邀请的关系回忆或未来想象。想起被理解的具体时刻，或想象未来可靠的互动，可能暂时增强安全感。这不等于依恋特质立即改变，也不是必须依靠恋人才能进行的练习。","Your partner joined "+reflections+" secure recall or future imagery exercise(s). Remembering a concrete moment of being understood, or imagining a plausible supportive future, may temporarily strengthen felt security. It does not establish lasting trait change.","恋人は安心できる記憶や未来を想像する練習に"+reflections+"回参加しました。理解された場面や将来の支え合いを具体的に思い描くと、一時的な安心感が高まる可能性があります。特性が直ちに変わるわけではありません。"),"Yang & Xie (2026)");
  if(news)push(5,L("关系也生活在社会之中","Relationships exist in society","関係は社会の中にある"),L("你经历了 "+news+" 则小镇消息。疫情、社会逆境和关系能否被认可，都可能影响人们对未来的预期。研究发现国家层面的社会生态指标主要与依恋焦虑相关；同性伴侣面临的结构性压力也与感知关系稳定性有关。这些关联不能用来断定某个人的依恋类型。","You encountered "+news+" town news events. Adversity and social recognition can shape expectations about the future. Country-level findings mainly concern attachment anxiety; structural stress and perceived stability also matter in research on gay men's relationships. These associations do not determine an individual's attachment.","町のニュースを"+news+"件経験しました。社会的逆境や関係への承認は将来の見通しに関わり得ます。国レベルの研究は主に愛着不安との関連を示し、性的少数者の関係では安定性の認知も重要です。個人の愛着を決めつけることはできません。"),"Yang, Deng, & Zheng (2027); Yang & Zhai (2026)");
  push(journals?9+Math.min(journals,4):4,L("看见感受，也看见自己的需要","Notice feelings and your own needs","感情と自分の望みに気づく"),L((journals?"这个月你有 "+journals+" 晚选择了写手账，给自己留出观察感受的时间。":"回想这个月：")+"你是否能在着急时注意到自己的情绪，在做决定时分清自己想要什么，而不是只猜对方怎么想？安全感与有觉知地行动、自我概念清晰性有关。给自己一点时间感受当下，不必急着评判。",(journals?"You chose to journal on "+journals+" evening(s). ":"Looking back, ")+"Could you notice your feelings and distinguish your own wishes from guesses about your partner? Felt security is linked to acting with awareness and self-concept clarity. Take a moment to notice without rushing to judge.",(journals?"手帳を書く夜を"+journals+"回選びました。":"この一か月を振り返り、")+"自分の感情と希望に気づけたでしょうか。安心感は自覚的な行動や自己概念の明確さと関連します。判断を急がず今の気持ちに気づいてみましょう。"),"Yang & Oshio (2024)");
  push(3,L("一个月不是一生","One month is not a lifetime","一か月は一生ではない"),L("一次好或坏的经历可能改变当下安全感，但不少变化会逐渐回落；只有部分经历与持久变化有关。无论结局如何，都不说明你或恋人注定是什么依恋类型。现实关系是否继续，也不由依恋分数决定。","One good or bad experience may shift felt security, but many changes fade; some are associated with lasting change. Your ending does not establish anyone's attachment style or determine whether a real relationship should continue.","一度の良い・悪い経験はその時の安心感に影響しても、多くの変化は次第に戻ります。持続する変化もありますが、結末で誰かの愛着タイプや現実の関係の継続を判断することはできません。"),"Fraley et al. (2021)");
  // Reserve one slot for observed, specific strengths; never invent praise.
  const strength=growth>0?{head:L("值得肯定：你支持了恋人成长","A strength: supporting growth","良かった点：相手の成長を支えた"),body:L("你在"+growth+"天里提供了与能力或自我价值有关的积极体验。认可具体努力、让对方自己决定下一步，是支持自主性与自我效能感的做法。请继续珍惜这种相处方式。","On "+growth+" day(s), your choices supported competence or self-worth. Recognizing specific efforts and leaving decisions to your partner supports autonomy and confidence. Keep making room for this.","能力や自己価値につながる肯定的な経験が"+growth+"日ありました。具体的な努力を認め、次の選択を本人に委ねることは自律性と自信を支えます。この関わり方を大切にしてください。"),ref:"Arriaga et al. (2018)"}:
  trust>0||repair>0?{head:L("值得肯定：你给了信任生长的机会","A strength: making room for trust","良かった点：信頼が育つ機会"),body:L("你积累了"+trust+"天可靠支持的积极经历，并修复了"+repair+"次分歧。能做到的承诺比漂亮话更有力量；愿意修复也比从不发生分歧更现实。","You built "+trust+" day(s) of dependable support and repaired "+repair+" disagreements. Follow-through matters more than impressive promises; repair is more realistic than never disagreeing.","信頼できる支援の経験が"+trust+"日あり、"+repair+"件のすれ違いを修復しました。実行できる約束と、すれ違いからの修復を大切にしましょう。"),ref:"Arriaga et al. (2018)"}:
  jealousy?.i===0||care?.i===0||wallpaper?.i===0?{head:L("值得肯定：你给对方表达的空间","A strength: making room to speak","良かった点：話せる余地を残した"),body:L("你至少有一次选择了坦诚询问或温暖回应，同时尊重恋人的感受和选择权。这是伴侣回应性的重要部分：让对方有机会感到被理解、被尊重，而不是被迫证明什么。","At least once, you chose a candid question or warm response while respecting your partner's feelings and choices. This is part of partner responsiveness: helping someone feel understood and respected rather than pressured to prove something.","率直な質問や温かな応答を選び、相手の気持ちと選択を尊重した場面がありました。理解され尊重されると感じられることは、相手への応答性の一部です。"),ref:"Cortes & Wood (2019); Arriaga et al. (2018)"}:
  journals>0?{head:L("值得肯定：你愿意观察自己的感受","A strength: noticing your feelings","良かった点：自分の感情に気づく"),body:L("你有"+journals+"晚选择写手账。这为有觉知地行动提供了练习机会：先辨认情绪与需要，再决定如何回应，而不是立即被情绪推着走。","You chose to journal on "+journals+" evenings. This offers a chance to practice acting with awareness: notice feelings and needs before deciding how to respond.","手帳を書く夜を"+journals+"回選びました。感情と望みに気づいてから行動を選ぶ、自覚的な行動を練習する機会になります。"),ref:"Yang & Oshio (2024)"}:null;
  push(2,L("把情绪和事实分开","Separate feelings from facts","感情と事実を分ける"),L("感到不安并不意味着关系真的有危险。下次遇到模糊的消息，先问自己：我知道什么？我猜测什么？我希望对方怎样回应？然后再提出具体请求。","Feeling uneasy does not establish that a relationship is in danger. Ask: What do I know? What am I assuming? What response would I like? Then make a concrete request.","不安を感じても、関係が危険だと決まったわけではありません。何を知っているか、何を推測しているか、どんな応答を望むかを整理して、具体的に伝えましょう。"),"Arriaga et al. (2018); Yang & Oshio (2024)");
  push(1,L("关系需要双方共同参与","Both people matter","関係は二人で育てる"),L("安全的相处不是一个人不断忍耐或修复一切。表达需要、尊重拒绝、观察承诺是否兑现，都是关系中的重要信息。对方的选择不由你控制，结束不适合的关系也是一种合理选择。","Security does not mean one person must endure or repair everything. Expressing needs, respecting refusals and noticing follow-through all provide information. You cannot control another person's choices; ending an unsuitable relationship can be reasonable.","安心できる関係は一人がすべてを我慢し修復することではありません。希望を伝え、拒否を尊重し、約束が守られるかを見ることが大切です。相手の選択は支配できず、合わない関係を終えることも合理的です。"),"Arriaga et al. (2018)");
  const ranked=rows.sort((a,b)=>b.priority-a.priority);
  if(!s.cfg.finale270)return ranked.slice(0,3);
  // Avoid using the same evidence as both the praise and a separate suggestion.
  const duplicate=strength?(growth>0?"爱一个人，也让对方成为自己":trust>0||repair>0?"信任来自一次次可靠的经历":jealousy?.i===0?"事实和猜测之间":care?.i===0?"一句普通的问候也能传递关心":wallpaper?.i===0?"日常里的关系象征":"看见感受，也看见自己的需要"):null;
  const picked=ranked.filter(x=>x.head[0]!==duplicate).slice(0,strength?4:5);
  return strength?[strength,...picked]:picked;
 }
 return {init,evidence,settle,calendar,episodeDay,morningLoad,decorate,choose,bulletin,observe,ending,threat,feedback,careTrust};
})();