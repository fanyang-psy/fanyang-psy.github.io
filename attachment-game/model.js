// All constants are fictional balancing values. No scores are psychometric measures.
const Game = (() => {
  const levels=[[26,24],[62,29],[26,66],[59,61]];
  const clamp=x=>Math.max(0,Math.min(100,Math.round(x)));
  const base=([,a,v])=>Math.round(83-(a+v)*.31);
  const diff=(a,b)=>a.map((n,i)=>n-b[i]);
  const actions=["recall","imagine","notice","rest","promise"];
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
  function init(c) {
    const [a,v]=levels[c.p], stats=[0,a,v,50];
    stats[0]=base(stats);
    const luck=c.luck??Array.from({length:30},()=>Math.floor(Math.random()*201)-100);
    const s={cfg:{...c,days:c.days??calendar(),luck},day:0,phase:0,stats,load:18,credit:[0,0],steady:0,primed:0,aware:false,due:false,history:[],news:{},lamp:-1,partner:levels[c.q].slice(),moments:{},life:{},mornings:[]};
    experience(s);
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
    const settling=1-.48*s.day/29;
    const strength=3+sensitivity*8*settling;
    const burden=Math.max(0,s.load-36)/14*sensitivity*settling;
    const drift=s.cfg.luck[s.day]/100*strength-burden+(s.aware?1:0);
    s.stats[0]=clamp(before+drift);
    s.mornings.push(s.stats[0]-before);
    if(shocks[s.day]){
      const at=s.stats[0];
      s.stats[0]=clamp(at+(s.cfg.rules===2&&shocks[s.day]<0?shocks[s.day]*threatGain(a):shocks[s.day]));
      s.life[s.day]=s.stats[0]-at;
    }
  }
  function milestone(s){
    if((s.day+1)%10)return;
    // Give the most recent state a stronger voice alongside the whole history.
    const rows=s.history.map(h=>h.pair);
    const now=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];
    const [a,v,pa,pv,t]=now.map((value,i)=>clamp(.6*value+.4*rows.reduce((n,r)=>n+r[i],0)/rows.length));
    const loss=.42*a+.58*pa, distance=.42*v+.58*pv;
    const threshold=51+(t-50)*.27;
    const route=t<41+(loss+distance-90)*.12?0:Math.max(loss,distance)<threshold?3:loss>=distance?1:2;
    const id=4*Math.floor(s.day/10)+route;
    const u=s.stats[0];
    const impact=route===3?Math.round(2+u*.08):-Math.round([14,10,10][route]*(1.52-u*.012));
    s.moments[s.day]={id,route,u,impact,a,v,pa,pv,t};
  }
  const additions={
  8:[2,["esteem",["“你这个绳结系得真好。你怎么想到的？”","“That knot is brilliant. How did you come up with it?”","「その結び方、すごいね。どう思いついたの？」"],["{p}眼睛一亮，拿起另一根线，试着做了一个更漂亮的结。“原来我也挺有办法的嘛。”","{p} brightens and makes an even neater knot. “Maybe I’m quite good at this after all.”","{p}の目が輝く。もう一本のひもで、さらにきれいな結び目を作った。「意外と得意なのかも」"]]],
  13:[2,["reliable",["“明晚我负责带灯和油纸，你只管放心来。”","“I’ll bring the lantern and its rain cover tomorrow. You can count on me.”","「明日は灯りと雨よけの紙を持っていくよ。任せて」"],["{p}把灯交到你手里。“那就拜托你了。”你仔细包好，放在出门一定能看见的地方。","{p} hands you the lantern. “I’ll leave it with you.” You wrap it carefully and put it by the door.","{p}が灯りを渡す。「じゃあ、お願いね」丁寧に包んで、玄関に置いた。"]]],
  23:[0,["esteem",["“你也帮了好多忙。我特别喜欢你想出的那些点子。”","“You contributed so much. I especially loved the ideas you came up with.”","「あなたもたくさん力を貸してくれたね。考えたアイデアが本当に好き」"],["{p}低头笑了，在纪念册空白处画了一条小鱼。“那我也给自己留个签名。”","{p} smiles and sketches a fish in the margin. “Then I’ll leave my own signature too.”","{p}は照れ笑いして、余白に小魚を描く。「じゃあ、自分のサインも残そう」"]]]
};
const scene=(s,d=s.day)=>{
  const original=Month.ordinary[d]??KEY_DAYS[s.moments[d].id];
  if(s.cfg.rules!==2||!additions[d])return original;
  const [i,choice]=additions[d],choices=original.choices.slice();choices[i]=choice;return {...original,choices};
};
  function clue(s) {
    if(![4,12].includes(s.day)||s.stats[2]<50)return "";
    return s.load>=55?"stuck":"shift";
  }
  function strain(day) {return [3,7,10,12].includes(day)}
  function partnerPractice(s,self,trust){
    const credits=s.partnerCredit||(s.partnerCredit=[0,0]);
    [self,trust].forEach((n,i)=>{credits[i]+=n;while(Math.abs(credits[i])>=3){const sign=Math.sign(credits[i]);s.partner[i]=clamp(s.partner[i]-sign*4);credits[i]-=sign*3}});
  }
  const threatGain=a=>.70+a*.013;
  const threatDay=d=>[1,4,5,7,11,12,15,17,20,21,22,25].includes(d);
  function defense(s,day){
    if(s.cfg.rules!==2)return "";
    if(threatDay(day)||s.moments[day]?.route===0||s.moments[day]?.route===1||s.moments[day]?.route===2){
      if(s.partner[1]>=52)return s.load>=55?"guarded":"selfReliant";
      if(s.partner[0]>=55)return "reassurance";
    }
    return "";
  }
  function practice(s,a,v){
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
    s.load=clamp(s.load*.72+load[d]);
    experience(s);
    if(s.cfg.rules===2&&threatDay(d))s.stats[0]=clamp(s.stats[0]-Math.round(2*threatGain(s.stats[1])));
    if(strain(d)){
      practice(s,-1,0);
      s.stats[0]=clamp(s.stats[0]-(s.stats[1]>=50?5:2));
    }
    if(EVENTS[s.cfg.days[d-1]]?.kind==="weather")s.load=clamp(s.load+8);
    if(s.cfg.days[d]>=0)s.phase=3;
    else if(clue(s)==="stuck")s.stats[0]=clamp(s.stats[0]-6);
  }
  function bulletin(s,i){
    if(s.phase!==3||![0,1].includes(i))return;
    const event=EVENTS[s.cfg.days[s.day]],prev=s.stats.slice();
    const [security,sat,work,self,trust]={
      talk:[6,2,-3,0,0],team:[3,4,12,0,1],space:[3,1,-9,1,0],
      celebrate:[2,5,6,0,0],hide:[0,-4,-5,0,-1]
    }[event.choices[i][0]];
    const v=event.val;
    const social=["law","queer","love"].includes(event.kind);
    s.stats[0]=clamp(prev[0]+security+v*(social?6:5)*(s.cfg.rules===2&&v<0?threatGain(prev[1]):1));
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
    s.phase=0;
    if(clue(s)==="stuck")s.stats[0]=clamp(s.stats[0]-6);
  }
  function choose(s,i){
    const opt=scene(s)?.choices[i];
    if(s.phase!==0||!opt||i===3&&!s.aware)return;
    const key=opt[0],prev=s.stats.slice(),[pa,pv]=s.partner;
    let [security,satisfaction,work,self,trust]=effects[key];
    let extra=""; const v2=s.cfg.rules===2; const defensive=defense(s,s.day);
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
    if(s.day===20)self+=key==="withdraw"?-4:-2;
    const [da,dv]=({esteem:[-3,0],reliable:[0,-3],growth:[0,-1],safe:[-3,0],date:[-1,-1],soft:[0,-3],
      depend:[-1,-2],repair:[-2,-2],clear:[-2,-1],withdraw:[4,2],
      pressure:[2,5],little:[0,0],medium:[0,pv>=50?3:-1],full:[-1,-3]})[key];
    if(!v2)s.partner=[clamp(pa+da),clamp(pv+dv)];
    else{
      // ASEM: buffering and changing the working model are separate processes.
      if(security<0)security=Math.round(security*threatGain(prev[1]));
      if(satisfaction<0)satisfaction=Math.round(satisfaction*threatGain((prev[1]+pa)/2));
      if(threatDay(s.day)&&prev[1]>=52)entry.sensitivity=true;
      if(key==="esteem")partnerPractice(s,3,0);
      if(key==="reliable")s.carryLantern=true;
      if(key==="full")partnerPractice(s,0,2);
      if(key==="depend")partnerPractice(s,1,0);
      if(key==="pressure"||key==="withdraw")partnerPractice(s,-1,-2);
      if(key==="repair"||key==="clear")partnerPractice(s,0,1);
      if(defensive&&["pressure","withdraw","medium"].includes(key)){entry.reaction=defensive; if(pv>=52)satisfaction-=2;}
      if(s.day===14&&s.carryLantern){
        partnerPractice(s,0,3);s.carryLantern=false;entry.reliable=true;
      }
      if(s.day===23&&key==="esteem")partnerPractice(s,1,0);
    }
    s.stats[0]=clamp(prev[0]+security);
    s.stats[3]=clamp(prev[3]+satisfaction);
    practice(s,self,trust);
    s.load=clamp(s.load+work);
    entry.delta=diff(s.stats,prev);
    entry.after=s.stats.slice();
    entry.pair=[s.stats[1],s.stats[2],...s.partner,s.stats[3]];
    s.history.push(entry);
    if(key==="clear")s.aware=false;
    s.phase=1;
  }
  function closeDay(s,action,postpone) {
    if(s.phase!==1)return;
    if(s.day===29){s.phase=2;return}
    if(!actions.includes(action))return;
    const h=s.history[s.day];
    h.action=action;
    if(s.due){
      h.plan=action==="promise"?"kept":postpone?"moved":"missed";
      s.due=false;
      s.steady+=h.plan==="kept"?1:h.plan==="missed"?-1:0;
      if(Math.abs(s.steady)>=2){
        const dir=Math.sign(s.steady);
        practice(s,dir*2,dir*2);
        s.steady=0;
        h.pattern=dir;
      }
      if(h.plan==="kept"){
        if(s.cfg.rules===2)partnerPractice(s,0,2);
        s.stats[0]=clamp(s.stats[0]+5);
        s.stats[3]=clamp(s.stats[3]+3);
        s.load=clamp(s.load+8);
      }else if(h.plan==="missed"){
        if(s.cfg.rules===2)partnerPractice(s,0,-2);
        s.stats[0]=clamp(s.stats[0]-6);
        s.stats[3]=clamp(s.stats[3]-7);
      }else s.load=clamp(s.load+4);
    }
    if(action==="promise"&&!h.plan){
      s.due=true;
      s.stats[3]=clamp(s.stats[3]+2);
    }else if(action==="notice")s.aware=true;
    else if(action==="rest")s.load=clamp(s.load-36);
    else if(["recall","imagine"].includes(action)){
      s.primed=Math.min(14,100-s.stats[0]);
      s.stats[0]+=s.primed;
    }
    h.night=diff(s.stats,h.after);
    h.after=s.stats.slice();
    s.day++;
    s.phase=0;
    enter(s);
    // A promise made on the last evening is fulfilled at the bridge.
    if(s.day===29&&s.due){
      s.due=false;
      s.stats[3]=clamp(s.stats[3]+4);
      s.stats[0]=clamp(s.stats[0]+4);
      h.bridge=true;
      if(++s.steady>=2){ practice(s,2,2); h.pattern=1;s.steady=0; }
    }
    milestone(s);
    h.morning=diff(s.stats,h.after);
  }
  function ending(s) {
    const [u,a,v,t]=s.stats;
    if(t<35)return 5;
    if(t<56||u<39)return 4;
    if(a>=50&&a>=v)return 2;
    if(v>=50)return 3;
    if(t>=85&&u>=68&&a<42&&v<42)return 0;
    return 1;
  }
  // Rebuild from an append-only list of decisions so saved JSON cannot inject markup.
  function replay(c,turns) {
    if(!c||!["p","q","g","pg","style"].every(k=>Number.isInteger(c[k])&&c[k]>=0&&c[k]<(k.length===1&&"pq".includes(k)?4:3))||
      ![c.name,c.pname].every(v=>typeof v==="string"&&v.length<=28)||
      !Array.isArray(c.days)||c.days.length!==30||!c.days.every((n,d)=>Number.isInteger(n)&&n>=-1&&n<EVENTS.length&&((d+1)%10||n===-1))||
      !Array.isArray(c.luck)||c.luck.length!==30||!c.luck.every(n=>Number.isInteger(n)&&Math.abs(n)<=100)||
      !Array.isArray(turns)||turns.length>66)throw Error();
    const s=init(c);
    for(const [k,i,m] of turns){
      const phase=s.phase;
      if(k===0&&Number.isInteger(i))choose(s,i);
      if(k===1)closeDay(s,i,m);
      if(k===3)bulletin(s,i);
      if(s.phase===phase)throw Error();
    }
    return s;
  }
  return {init,choose,closeDay,ending,replay,actions,clue,strain,bulletin,scene,defense,threatGain};
})();
