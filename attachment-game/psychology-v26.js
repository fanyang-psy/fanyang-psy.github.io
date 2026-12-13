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
  [self,trust].forEach((v,j)=>{if(v>0)day[j][0]=1;if(v<0)day[j][1]=1;});
 }
 function settle(s,d=s.day){
  const p=s.psych26;if(!p||p.settled.includes(d))return;p.settled.push(d);
  const daily=p.daily[d]||[[0,0],[0,0]];
  daily.forEach(([good,bad],j)=>{
    if(good&&!bad)(j===0?p.growthEvidence:p.trustEvidence).push(d);
    p.credit[j]+=good-bad;
    if(Math.abs(p.credit[j])>=4){
      const sign=Math.sign(p.credit[j]);p.credit[j]-=sign*4;
      s.stats[j+1]=clamp(s.stats[j+1]-sign*2,Math.max(0,p.initial[j]-14),Math.min(100,p.initial[j]+14));
    }
  });
 }
 function changeStability(s,n){s.psych26.stability=clamp(s.psych26.stability+n,10,90);}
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
    if(s.stats[2]>=55){choices[1][2]=join(choices[1][2],L("恋人有一瞬间不知道自己该接着做哪一步：“等一下，我理理顺序。”","Your partner momentarily loses track of the next step. “Wait, let me work out the order.”","一瞬、次に何をするか迷う。「ちょっと順番を整理するね」"));}
  }
  // Two-stage threat detection and resource-dependent disengagement, depicted rather than diagnosed.
  if(!remote&&d!==29&&threat(s,d)&&s.stats[2]>=48&&s.cfg.luck[d]<Math.min(60,s.stats[2]-20)){
    const strain=s.load>=48;
    body=join(body,strain?L("恋人先看向你的脸，随后低下头，又忍不住抬眼看你。今天事情太多，似乎很难把这份在意暂时放下。","Your partner looks at your face, looks down, then glances back. With so much on their mind today, it seems hard to let the concern go.","恋人はあなたの顔を見て、目を伏せ、また見上げる。今日は考えることが多く、気になってしまうようだ。"):L("恋人短暂地看向你的脸，停了一下，便把视线移到手边的东西上，试着自己理清思绪。","Your partner briefly looks at your face, pauses, then shifts attention to the object nearby, trying to collect their thoughts.","恋人は一瞬あなたの顔を見て、手元に視線を移し、自分で気持ちを整理しようとする。"));
  }
  if(d===18&&s.stats[1]>=45)choices[0][2]=join(choices[0][2],L("“以前总想知道别人会不会失望。这次，我想先看看自己真正想做什么。”","“I used to worry about disappointing people. This time I want to find out what I actually want.”","「前は人をがっかりさせないか気になってた。今回は自分が本当にしたいことを考えたい」"));
  if(d===27&&s.story.unresolved.length===0&&s.story.promises>0&&s.story.recalls.length>0)body=join(body,L("“有变化就早点告诉彼此，这一点我们现在好像比以前做得好。”","“I think we've got better at telling each other when plans change.”","「予定が変わったら早めに伝えること、前よりできるようになった気がする」"));
  if(d===29&&!base.absent&&s.psych26.stability>=63)body=join(body,L("恋人把日历翻到下个月，留出一个尚未写上安排的周末。","Your partner turns the calendar to next month, leaving one weekend unplanned.","恋人は来月のカレンダーを開き、予定のない週末を残した。"));
  if(d===29&&s.cfg.restDay263&&s.episodes[d]?.id==="cold"&&!base.absent){remote=true;body=L("恋人今天还在家休息。你把鱼灯和自己的想法拍成照片，准备通过消息一起读完那行秘密。","Your partner is resting at home. You photograph the lantern and your thoughts so you can read the secret together by message.","恋人は家で休んでいる。魚灯と自分の気持ちを写真に撮り、メッセージで秘密の言葉を一緒に読もうとする。");choices=choices.map(x=>[x[0],x[1],L("你把自己的想法发给恋人，等待回应。","You send your thoughts and wait for a reply.","自分の気持ちを送り、返事を待つ。")]);}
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
    if(d===7&&st.choices[1]===0)changeStability(s,2);
    if(d===15&&st.choices[1]===0&&ctx.i===0)changeStability(s,3);
    if(st.repaired.length>(ctx.repairedBefore??st.repaired.length)){changeStability(s,3);evidence(s,0,1,d);}
    if(d===13&&["repair","depend","date"].includes(k))changeStability(s,2);
    if(d===26&&ctx.sc.remote){changeStability(s,-6);if(!st.unresolved.includes(d))st.unresolved.push(d);}
  }
  if(ctx.mode===6&&ctx.i===2)changeStability(s,-2);
  if(ctx.mode===5&&ctx.i===2)changeStability(s,-1);
  if(ctx.mode===4&&entry.initiative===3)changeStability(s,1); // clear scheduling information, not rejection penalty
 }
 function ending(s){
  const st=s.story,p=s.psych26,[u,a,v,t]=s.stats,z=p.stability,recent=st.unresolved.filter(d=>d>=15).length;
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
 return {init,evidence,settle,calendar,episodeDay,morningLoad,decorate,choose,bulletin,observe,ending,threat};
})();