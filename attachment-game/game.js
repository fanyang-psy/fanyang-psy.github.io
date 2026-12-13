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
let setupStep=0,beat=null,showTimers=[],sceneKey="",ritualDone=new Set();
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
const previous=["classic.html","story-v2.html","novel.html"];
const archive=()=>'<div class="archives">'+previous.map((p,i)=>`<a href="${p}">${i?t("stage"):t("classic")} · v${i+1}</a>`).reverse().join("")+"</div>";
const esc=x=>String(x).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const raw=k=>W[k][l];
function names(){
  const defaults=[["小满","知远"],["Alex","Robin"],["ハル","ユウ"]];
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
function faces(style){
  return [c.g,c.pg].map((n,i)=>`<i class="face" style="background-image:url(assets/look${style}.webp);background-position:${n*50}% ${i*100}%"></i>`).join("");
}
function cover(){
  if(setupStep===0)return `<section class="welcome"><p class="kicker">30 DAYS · 6 ENDINGS</p><h2>${t("title")}</h2><p class="lead">${t("opening")}</p>${button("setup",t("enter")+icon("next"),"primary")}${savedStory?button("resume",icon("book")+t("resume")+" · "+(savedStory.phase===2?t("end"):day(savedStory.day)),"continue"):""}</section>`;
  const gender=(k,title,f,i)=>`<div class="row" role="group" aria-label="${t(title)}"><label><span>${t(f)}</span><input autocomplete="off" maxlength="14" data-name="${f}" value="${esc(names()[i])}" placeholder="${esc(names()[i])}"></label><div class="gender"><span>${t(title)}</span><div class="genders">${["woman","man","other"].map((key,i)=>toggle(k+":"+i,icon(key)+t(key),c[k]===i)).join("")}</div></div></div>`;
  if(setupStep===1)return `<div class="setup"><h2>${t("setup")}</h2><p class="lead">${t("intro")}</p>${gender("g","you","name",0)}${gender("pg","partner","pname",1)}${button("roles",t("roleNext")+icon("next"),"primary")}${button("edit",icon("edit")+t("edit"),"text-link")}</div>`;
  const art=[0,1,2].map(i=>toggle("style:"+i,`<div class="art">${faces(i)}</div><span>${t("art"+i)}</span>${i===c.style?"<i>"+icon("tick")+"</i>":""}`,c.style===i,"style opt"+i)).join("");
  return `<div class="setup"><h2>${t("look")}</h2><p class="lead">${names().map(esc).join(" &amp; ")}</p><div class="styles" role="group" aria-label="${t("look")}">${art}</div>${button("start",t("start")+icon("next"),"primary")}${button("roleback",t("previousStep"),"text-link")}</div>`;
}
function pageTitle(){
  return `<div class="logo"><p>${t("subtitle")}</p><h1>${t("title")}</h1></div>`;
}
function stats(values=s.stats){
  return `<div class="stats">${values.map((v,i)=>`<div style="--paint:${colors[i]}"><b>${v}</b><span>${t("stat"+i)}</span><div><i style="width:${v}%"></i></div></div>`).join("")}</div>`;
}
function coverArt(){
  return '<div class="cover-art"><svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="csky" x2="0" y2="1"><stop stop-color="#8dcfef"/><stop offset=".5" stop-color="#ffe7c8"/><stop offset="1" stop-color="#f8bfae"/></linearGradient><linearGradient id="cwater" x2="0" y2="1"><stop stop-color="#b1dedc"/><stop offset="1" stop-color="#eaf2c7"/></linearGradient></defs><rect width="800" height="900" fill="url(#csky)"/><circle cx="570" cy="245" r="87" fill="#fff8d5" opacity=".95"/><path d="M0 410Q130 170 320 420Q540 180 800 365V900H0Z" fill="#a5c8c6"/><path d="M0 478Q170 280 415 490Q620 280 800 432V900H0Z" fill="#73a8a0"/><path d="M0 560Q200 440 400 550T800 526V900H0Z" fill="url(#cwater)"/><g stroke="#fffde5" opacity=".7" fill="none" stroke-width="4"><path d="M70 650Q200 638 335 650M420 710Q550 690 730 710M125 785Q220 770 330 785"/></g><path d="M0 0Q135 110 226 33M0 90Q60 150 143 149M800 0Q687 108 596 32" stroke="#637e73" stroke-width="17" fill="none" stroke-linecap="round"/><g fill="#ffd3d9">'+Array.from({length:35},(_,i)=>'<circle cx="'+(i<19?(i*47%245):570+i*41%225)+'" cy="'+(i*29%156)+'" r="'+(8+i%4*5)+'" opacity=".9"/>').join("")+'</g></svg><div class="cover-sun"></div></div>'
}
function weatherFx(kind,mood){
  const rain=kind==="weather"&&mood==="tense";
  return '<div class="weather-fx '+(rain?"rain-fx":"petal-fx")+'" aria-hidden="true">'+Array.from({length:15},(_,i)=>'<i style="--x:'+(i*37%100)+'%;--d:'+(-i*.53)+'s;--dur:'+(3+i%4)+'s;--rot:'+(i*39%360)+'deg"></i>').join("")+'</div>'
}
function actorCards(mood){
  let namesNow=names();
  return '<div class="actors '+mood+'">'+[c.g,c.pg].map((n,i)=>'<figure class="actor a'+i+'"><div class="actor-frame"><i class="face" style="background-image:url(assets/look'+c.style+'.webp);background-position:'+n*50+'% '+i*100+'%"></i><span class="emotion" aria-hidden="true">'+(mood==="warm"?["✧","♡"][i]:mood==="tense"?["…","!"][i]:mood==="think"?["…","·"][i]:"")+'</span></div><figcaption>'+esc(namesNow[i])+'</figcaption></figure>').join("")+'</div>'
}
function fishArt(){return '<svg viewBox="0 0 180 105" aria-hidden="true"><path d="M22 52Q68 2 124 52Q68 103 22 52L2 25V79Z" fill="#ffb85e" stroke="#c87b44" stroke-width="3"/><path d="M25 52H113M58 25Q80 52 58 80M84 25Q105 52 84 80" fill="none" stroke="#ffe8aa" stroke-width="3"/><circle cx="105" cy="43" r="4" fill="#65473a"/><path d="M122 52H158" stroke="#c87b44" stroke-width="3"/><circle cx="164" cy="52" r="4" fill="#f6d98f"/></svg>'}
function left(){
  if(!s)return '<section class="stage title-stage">'+coverArt()+weatherFx("","warm")+(setupStep===2?actorCards("warm"):pageTitle())+'</section>';
  let d=beat?beat.day:s.day,idx=[6,7,6,0,0,6,5,4,0,7,2,3,4,0,1,3,6,3,4,1,2,5,2,6,5,3,4,3,0,1][d]??0;
  let event=EVENTS[s.cfg.days[d]],isNews=beat?beat.mode===3:s.phase===3;
  if(isNews)idx=event?.kind==="weather"?5:2;
  let mood=beat?(beat.mood||"think"):s.phase===2?"warm":s.moments[d]?.route===0?"tense":s.moments[d]?.route===3?"warm":isNews&&event?.val<0?"tense":"think";
  if(beat?.mode===1)idx=4;
  const titleRaw=(isNews?event?.title:Game.scene(s,d)?.title)?.[0]||"";
  const propType=beat?.mode===1||d===0||(d+1)%10===0?"lantern":/消息|电话|等待|分别|迟到|来信|通知/.test(titleRaw)?"message":/礼物|署名|信|纸|画/.test(titleRaw)?"letter":/茶|饭|早餐|粥|糖/.test(titleRaw)?"steam":"";
  const propArt=propType==="message"?'<div class="phone-prop"><i></i><i></i><i></i></div>':propType==="letter"?'<div class="letter-prop">♡</div>':propType==="steam"?'<div class="cup-prop">♨</div>':fishArt();
  const src=idx>=4?"day":"places",bg='<div class="land"><div style="background-image:url(assets/'+src+'.webp);background-position:'+idx%2*100+'% '+Math.floor(idx%4/2)*100+'%"></div></div>';
  return '<section class="stage cinematic '+mood+'">'+bg+weatherFx(event?.kind,mood)+actorCards(mood)+'<div class="scene-light"></div><div class="prop '+(propType?"prop-show "+propType:"")+'">'+propArt+'</div><div class="shade"></div><div class="scene-caption">'+day(d)+' · '+(isNews?t("news"):txt(Game.scene(s,d).title))+'</div></section>';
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
    <p>${t("historyHelp")}</p>
    <p>${t("lead")} · ${t("stat1")} ${m.a} / ${t("stat2")} ${m.v}<br>${t("mate")} · ${t("stat1")} ${m.pa} / ${t("stat2")} ${m.pv}<br>${t("stat3")} ${m.t}</p>
    <p>${t("turnHelp")}</p></details>
    <small>${t("stat0")} ${m.u}　→　${t("effect")} ${m.impact>0?"+":""}${m.impact}</small></div>`;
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
function eventPage(){
  const ticker=s.phase===3,scene=ticker?EVENTS[s.cfg.days[s.day]]:Game.scene(s),split=splitScene(scene.body[l].replace(/\{(p|me)\}/g,(_,x)=>names()[x==="p"?1:0]));
  const list=scene.choices.map(([k,caption],i)=>i===3&&!s.aware?"":button((ticker?"news:":"pick:")+i,'<span>'+txt(caption)+'</span>'+icon("next"),"option")).join("");
  const main=split.before?dialogue(t("narrator"),esc(split.before),"narration"):"";
  const speech=split.speech?dialogue(esc(names()[1]),esc(split.speech),"spoken")+(split.after?'<p class="story-tail">'+esc(split.after)+'</p>':""):"";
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
  return txt(Game.scene(s,d).choices[h.i][2])+(h.extra?" "+t(h.extra):"");
}
function evening(){
  const d=s.day,last=d===29;
  const menu=Game.actions.map(key=>{
    const caption=key==="promise"&&s.due?"keep":key;
    return button("act:"+key,icon(key)+'<span>'+t(caption)+'</span>',"action",key==="notice"&&s.aware?"disabled":"");
  }).join("");
  return '<div class="night-view"><h2>'+t("tonight")+'</h2>'+(last?button("act:finish",icon("heart")+t("light"),"primary"):'<div class="evening">'+menu+'</div>')+'</div>'
}
function beatPage(){
  const b=beat,h=s.history[b.day];
  const response=b.mode===0?outcome(b.day):b.mode===3?txt(EVENTS[s.cfg.days[b.day]].choices[b.i][2]):b.action==="finish"?t("endGlow"):past(h)||t("tomorrow");
  const spoken=b.mode===0?txt(Game.scene(s,b.day).choices[b.i][1]):b.mode===3?txt(EVENTS[s.cfg.days[b.day]].choices[b.i][1]):b.action==="finish"?t("light"):t(b.action);
  const ds=b.mode===0?h.delta:b.mode===3?s.news[b.day].delta:h?.night||[0,0,0,0];
  const tone=ds[3]>0||ds[0]>0?"closer":ds[3]<0||ds[0]<0?"distance":"quiet";
  return '<div class="vn-response"><h2>'+t("reply")+'</h2>'+dialogue(esc(names()[0]),spoken,"spoken")+reveal(dialogue(t("narrator"),response,"reaction"),600)+reveal('<div class="afterglow"><div class="tag">'+t("after")+'</div><p>'+t(tone)+'</p><details><summary>'+t("detailsScore")+'</summary>'+delta(ds)+stats(b.mode===1&&h?.after?h.after:s.stats)+(b.mode===0?reason(b.day):"")+'</details>'+button("beatnext",t("ok")+icon("next"),"primary")+'</div>',1500)+'<button class="cue-button text-link" data-go="cue">'+t("tapStory")+' ›</button></div>'
}
function stopShow(){for(const timer of showTimers)clearTimeout(timer);showTimers=[]}
function showAll(){stopShow();app.querySelectorAll("[data-reveal]").forEach(e=>{e.hidden=false;e.classList.add("shown")});app.querySelector(".cue-button")?.setAttribute("hidden","")}
function startShow(){
  stopShow();const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const nodes=[...app.querySelectorAll("[data-reveal]")];
  if(reduced){showAll();return}
  nodes.forEach((el,i)=>{showTimers.push(setTimeout(()=>{if(!el.isConnected)return;el.hidden=false;el.classList.add("shown");if(i===nodes.length-1)app.querySelector(".cue-button")?.setAttribute("hidden","")},Number(el.dataset.reveal)))})
}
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
    ${s.phase===1?evening():eventPage()}`;
}
function render(scroll=false){
  document.documentElement.lang=["zh-CN","en","ja"][l];
  document.title=t("title")+" · "+t("subtitle");
  stopShow();document.body.className=s?(s.phase===2&&!beat?"playing end":s.phase===1?"playing dusk":"playing"):"landing";
  app.innerHTML=header()+`<main>${left()}<section class="paper" aria-live="polite"><div class="tape"></div>${s?game():cover()}</section></main>
    <footer><div class="links">${s?button("diary",icon("diary")+t("diary"),"pill"):""}${button("book",icon("book")+t("book"),"pill")}${old&&!s?button("archive",t("older"),"pill"):""}</div>${credit()}</footer>
    ${saved?"":'<div class="storage">'+t("nostore")+"</div>"}`;
  startShow();if(scroll)window.scrollTo(0,0);
}
function drawChart(){
  const arr=[s.history[0].prev,...s.history.map(h=>h.after)];
  return `<svg class="chart" viewBox="0 0 500 138" role="img" aria-label="${t("curve")}"><path d="M10 8V128H490" fill="none" stroke="#c9b3a0"/>${colors.map((col,i)=>`<polyline points="${arr.map((a,j)=>(10+j*478/(arr.length-1))+","+(127-a[i]*1.18)).join(" ")}" stroke="${col}" stroke-width="3" stroke-linejoin="round" fill="none"/>`).join("")}</svg>
  <div class="legend">${colors.map((col,i)=>`<span style="--paint:${col}">${t("stat"+i)} ${arr[0][i]} → ${arr.at(-1)[i]}</span>`).join("")}</div>`;
}
function diary(){
  let entries=s.history.map((h,d)=>{
    const e=EVENTS[s.cfg.days[d]],n=s.news[d];
    return `<details ${d===s.history.length-1?"open":""}><summary>${day(d)} · ${txt(Game.scene(s,d).title)}</summary>
      ${reason(d)}
      ${n?`<p><b>${t("news")} · ${txt(e.title)}</b><br>${txt(e.choices[n.i][1])} → ${txt(e.choices[n.i][2])}</p>${delta(n.delta)}`:""}
      <p>${txt(Game.scene(s,d).choices[h.i][1])} → ${outcome(d)}</p>${delta(h.delta)}
      ${h.action?`<p>${past(h)}</p>${delta(h.night)}`:""}</details>`;
  }).reverse().join("");
  return heading(t("diary"))+(entries?drawChart()+entries:line(t("missing")));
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
  if(mode===0)Game.choose(s,i);
  else if(mode===3)Game.bulletin(s,i);
  else Game.closeDay(s,i,m);
  turns.push(turn);sync();
  const ds=mode===0?s.history[d].delta:mode===3?s.news[d].delta:s.history[d]?.night||[0,0,0,0];
  beat={day:d,mode,i,action:i,mood:["pressure","withdraw","hide"].includes(k)||ds[3]<0?"tense":["safe","date","growth","repair","depend","full","celebrate","team","finish"].includes(k)||ds[3]>0?"warm":"think"};
  Music.play(s.phase===2?"end":mode===1?"next":"choice");
  render(true);
}
function handle(e){
  const b=e.target.closest("button[data-go]");
  if(!b||b.disabled)return;
  const [k,x]=b.dataset.go.split(":");
  if(k==="cue"){showAll();return}
  if(k==="beatnext"){beat=null;render(true);return}
  if(k==="spark"||k==="ritualskip"){const task=b.closest(".lantern-task");if(k==="spark"){b.disabled=true;b.classList.add("lit");task.querySelector(".lantern-image").classList.add("lit");task.dataset.progress=String(task.querySelectorAll(".spark:disabled").length);Music.play("tap")}if(k==="ritualskip"||task.querySelectorAll(".spark:disabled").length===task.querySelectorAll(".spark").length){ritualDone.add(s.day+":"+s.phase);task.querySelector("p").textContent=t(task.dataset.done||"ritualDone");task.classList.add("complete");task.nextElementSibling.hidden=false;task.nextElementSibling.classList.add("shown");task.querySelectorAll("button").forEach(x=>x.hidden=true)}return}
  if(k==="setup"||k==="roles"||k==="roleback"){setupStep=k==="setup"?1:k==="roles"?2:1;render(true);return}
  if(k==="sound"){music=Music.set(!music);Music.play("tap");b.innerHTML=icon(music?"music":"off");b.setAttribute("aria-label",b.title=t(music?"mute":"music"));return}
  if(k==="pick"||k==="news")return play([k==="news"?3:0,+x]);
  if(k==="act"){
    if(s.due&&x!=="promise"){pending=x;return modal("due")}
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
  if(k==="back"){s=null;beat=null;setupStep=0;c={...c};delete c.days;delete c.luck}
  if(k==="resume"){s=savedStory;beat=null;c={...s.cfg}}
  if(k==="start"||k==="begin"){turns=[];beat=null;ritualDone.clear();s=Game.init(c);sync()}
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
const vnStyle=document.createElement("style");vnStyle.textContent="\n[hidden]{display:none!important}\n.title-stage{background:#b9deeb!important}\n.cover-art,.cover-art svg{position:absolute;inset:0;width:100%;height:100%}\n.cover-sun{position:absolute;inset:0;background:radial-gradient(circle at 66% 28%,#fff8d355,transparent 32%);animation:vnGlow 6s ease-in-out infinite;pointer-events:none}\n.title-stage .logo{top:34%;bottom:auto;left:6%;width:88%;text-align:center}\n.title-stage .logo p{justify-content:center;color:#395b62;text-shadow:0 1px 3px #fff8}\n.title-stage .logo p:before{background:#395b62}\n.title-stage .logo h1,html[lang] .title-stage .logo h1{color:#fffdf4;text-shadow:0 2px 2px #a85a66,0 3px 16px #995f72a0;font-weight:700;font-size:clamp(40px,6vw,90px);letter-spacing:.03em}\n.welcome .kicker{letter-spacing:.2em;color:#b36d63;font-size:12px;font-weight:700}\n.welcome h2{font-size:clamp(32px,4vw,55px);color:#28594e;line-height:1.3}\n.welcome .primary,.setup .primary{margin-top:22px}\n.copyright{width:100%;justify-content:center}\n.cinematic .land{animation:vnScene 5s ease-out both}\n.cinematic .shade{background:linear-gradient(transparent 65%,#102121b8)}\n.actors{position:absolute;inset:14% 3% 15%;display:flex;align-items:center;justify-content:center;gap:5%;z-index:2;pointer-events:none}\n.actor{position:relative;display:flex;flex-direction:column;align-items:center;margin:0;width:44%;max-width:270px;transition:transform .7s ease,filter .7s ease;animation:vnEnter .65s ease both}\n.actor.a1{animation-delay:.16s}\n.actor-frame{position:relative;width:100%;aspect-ratio:1;border:2px solid #fff8;border-radius:24% 24% 13% 13%;overflow:hidden;box-shadow:0 15px 35px #132d3955;background:#fff5}\n.actor .face{width:100%;height:100%;aspect-ratio:1;display:block;background-size:300% 200%;animation:vnBreathe 4s ease-in-out infinite}\n.actor.a1 .face{animation-delay:-1.8s}\n.actor figcaption{color:#fffef5;font-size:clamp(12px,1.4vw,18px);font-weight:700;background:#263a42ad;border:1px solid #ffffff44;border-radius:20px;margin-top:9px;padding:4px 13px;text-shadow:0 1px 2px #000;max-width:100%;overflow-wrap:anywhere}\n.actors.warm .a0{transform:translateX(8%) rotate(2deg)}.actors.warm .a1{transform:translateX(-8%) rotate(-2deg)}\n.actors.tense .a0{transform:translateX(-6%) rotate(-3deg);filter:saturate(.75)}.actors.tense .a1{transform:translateX(6%) rotate(3deg);filter:saturate(.75)}\n.actors.think .a1{transform:rotate(-2deg)}\n.emotion{position:absolute;right:10%;top:7%;font:bold clamp(18px,4vw,44px) Georgia,serif;color:#fff9e7;text-shadow:0 2px 7px #ad6468;animation:vnEmotion 2s ease-in-out infinite}\n.actors.tense .emotion{color:#eaf3ff;text-shadow:0 2px 7px #495f8f}\n.scene-light{position:absolute;inset:0;z-index:1;pointer-events:none;transition:background .6s}\n.cinematic.warm .scene-light{background:radial-gradient(ellipse at 50% 48%,#ffd58f50,transparent 58%);animation:vnGlow 3s infinite}\n.cinematic.tense .scene-light{background:#5874a125}\n.weather-fx{position:absolute;inset:0;z-index:3;overflow:hidden;pointer-events:none}\n.weather-fx i{position:absolute;left:var(--x);top:-20px;background:#ffdee5b5;width:9px;height:16px;border-radius:80% 10% 80% 10%;animation:vnPetal var(--dur) var(--d) linear infinite;transform:rotate(var(--rot))}\n.rain-fx i{height:35px;width:2px;border-radius:2px;background:#d5edff9c;animation-duration:1.1s}\n.scene-caption{position:absolute;bottom:6%;left:7%;right:7%;z-index:4;color:white;font-weight:650;text-shadow:0 2px 5px #111;font-size:clamp(14px,2vw,23px)}\n.prop{position:absolute;bottom:14%;left:41%;width:18%;z-index:4;pointer-events:none;opacity:0}\n.prop-show{opacity:1;animation:vnFloat 3s ease-in-out infinite;filter:drop-shadow(0 0 13px #ffb849)}\n.prop svg{width:100%}\n.vn-dialog{background:#fffef9;border:1px solid #d5e0d7;border-radius:16px;padding:16px 18px;margin:12px 0;box-shadow:0 5px 22px #2943380c}\n.vn-dialog p{margin:6px 0 0;font-size:18px;line-height:1.8}\n.vn-dialog.narration{border:0;background:transparent;padding:6px 0;box-shadow:none}\n.vn-speaker{font-size:12px;font-weight:750;letter-spacing:.09em;color:#a85e53}\n.vn-dialog.spoken{border-left:3px solid #ca9386}\n.vn-dialog.reaction{border-left:3px solid #65a08a;background:#f5fbf4}\n.story-tail{font-size:14px;color:#63736a;line-height:1.7}\n.shown{animation:vnReveal .5s ease both}\n.choice-panel .tag{margin:18px 0 9px}\n.option{justify-content:space-between;text-align:left;gap:14px;border-radius:15px!important;min-height:60px!important;background:#fffdf7!important;box-shadow:0 4px 12px #293d3109!important}\n.option:hover{background:#e8f1e9!important;transform:translateX(3px)}\n.option span{flex:1}.option .ic{flex:0 0 19px}\n.choice-panel.shown .option,.shown .option{animation:vnReveal .45s ease both}.shown .option:nth-child(2){animation-delay:.1s}.shown .option:nth-child(3){animation-delay:.2s}\n.afterglow{background:#edf3ed;padding:17px;border-radius:15px;margin-top:17px}\n.afterglow p{font-size:18px;margin:8px 0}\n.afterglow details .stats{position:static!important;width:100%;padding:10px;margin:8px 0;box-shadow:none;background:#fff9}\n.afterglow .primary{margin-top:12px}\n.lantern-task{margin:14px 0;padding:15px;border-radius:18px;text-align:center;background:linear-gradient(150deg,#fff1d4,#f9e3d9);border:1px solid #e7c5a2}\n.lantern-image{width:116px;margin:0 auto;filter:saturate(.65);transition:filter .7s,transform .7s}.lantern-image.lit{filter:drop-shadow(0 0 17px #ffae38) saturate(1.3);transform:scale(1.08)}\n.lantern-image svg{width:100%}.sparks{display:flex;justify-content:center;gap:14px}\n.spark{border-radius:50%!important;width:48px;height:48px;display:grid;place-items:center;font-size:25px!important;color:#a56b30;background:#fff8dc!important;border:1px solid #dbb77e!important;animation:vnGlow 2s infinite}\n.spark.lit{background:#ffc46f!important;color:#fff;animation:none}.lantern-task.complete .lantern-image{animation:vnFloat 2.6s infinite}\n.night-view .action small{display:none}.night-view .action{min-height:56px}\n@keyframes vnGlow{50%{opacity:.55}}@keyframes vnPetal{to{top:110%;transform:translateX(65px) rotate(calc(var(--rot) + 250deg))}}@keyframes vnBreathe{50%{transform:scale(1.035) translateY(-1px)}}@keyframes vnEnter{from{opacity:0;translate:0 14px}to{opacity:1;translate:0 0}}@keyframes vnEmotion{50%{transform:translateY(-6px);opacity:.65}}@keyframes vnReveal{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes vnFloat{50%{transform:translateY(-8px) rotate(-4deg)}}@keyframes vnScene{from{scale:1.04}to{scale:1}}\n@media(max-width:900px){.playing .stage.cinematic{height:min(70vw,410px);overflow:hidden;margin-bottom:0}.actors{inset:5% 6% 12%;gap:9%}.actor{width:38%;max-width:175px}.actor-frame{border-radius:18px}.actor figcaption{margin-top:3px;padding:1px 9px}.scene-caption{bottom:3%;font-size:13px}.title-stage .logo{top:30%}.title-stage .logo h1,html[lang] .title-stage .logo h1{font-size:clamp(34px,10vw,64px)}.vn-dialog p{font-size:16px}.vn-dialog{padding:13px}.afterglow details .stats{bottom:auto}.playing .paper{padding-top:15px}}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n";vnStyle.textContent+=".lantern-task.paint .lantern-image:not(.lit){filter:grayscale(.85)}.lantern-task.wind .lantern-image{animation:vnWind .9s ease-in-out infinite}.lantern-task.wind.complete .lantern-image{animation:vnFloat 3s infinite}.keepsake{height:94px;background:#fff9e8;border:1px solid #dec5a4;border-radius:5px;box-shadow:0 5px 12px #946e4f22;display:grid;place-content:center;gap:12px;transform:rotate(-3deg)}.keepsake i{display:block;width:78px;border-bottom:1px solid #baa48b}.keepsake span{color:#c4776d}.lantern-task.sign .spark{width:auto;min-width:70px;max-width:46%;padding:8px 12px;font-size:14px!important;border-radius:8px!important;overflow-wrap:anywhere}.lantern-task.sign.complete .keepsake{background:#fff2cd}@keyframes vnWind{50%{transform:rotate(9deg) translateX(8px)}}@media(prefers-reduced-motion:reduce){.lantern-task.wind .lantern-image{animation:none}}";vnStyle.textContent+="\n.ritual-stage{position:relative;width:210px;height:124px;margin:8px auto 12px}\n.ritual-stage .lantern-image{position:absolute;width:100%;height:100%;inset:0;display:grid;place-items:center}\n.ritual-stage .lantern-image svg{width:100%}\n.ritual-stage .sparks{position:absolute;inset:0;display:block}\n.ritual-stage .spark{position:absolute;width:38px;height:38px;font-size:21px!important;min-height:0;padding:0;box-shadow:0 2px 15px #f4b85f80;border:1px solid #fff7}\n.ritual-stage .spark:nth-child(1){left:23%;top:40%}.ritual-stage .spark:nth-child(2){left:46%;top:20%}.ritual-stage .spark:nth-child(3){left:64%;top:47%}\n.ritual-stage .spark.lit{opacity:.55;transform:scale(.82);filter:drop-shadow(0 0 10px #ffba47)}\n.lantern-task[data-progress=\"1\"] .lantern-image{filter:drop-shadow(0 0 7px #ffc66e) saturate(.7)}\n.lantern-task[data-progress=\"2\"] .lantern-image{filter:drop-shadow(0 0 12px #ffb248) saturate(1.1)}\n.lantern-task[data-progress=\"3\"] .lantern-image{filter:drop-shadow(0 0 22px #ffad37) saturate(1.4)}\n.lantern-task.sign .keepsake{width:150px;height:110px;gap:19px}\n.lantern-task.sign .ritual-stage .spark{width:115px;max-width:none;left:48px;height:29px}\n.lantern-task.sign .ritual-stage .spark:nth-child(1){top:17px}.lantern-task.sign .ritual-stage .spark:nth-child(2){top:55px}\n.phone-prop{width:36px;height:58px;margin:auto;border:3px solid #294f53;border-radius:9px;background:#e1f6e9;display:grid;align-content:center;gap:5px;padding:5px;animation:vnBuzz .8s ease-in-out 2}\n.phone-prop i{height:4px;background:#7bb7a7;border-radius:4px}\n.letter-prop{width:75px;height:48px;margin:auto;display:grid;place-items:center;background:#fff4d8;color:#c46b65;border:1px solid #c6a783;box-shadow:0 5px 15px #1a383a66;font-size:29px;border-radius:5px;animation:vnFloat 2.5s infinite}\n.cup-prop{width:55px;height:46px;margin:auto;display:grid;place-items:center;border-radius:5px 5px 15px 15px;background:#fff4d8;font-size:27px;color:#ac7962;box-shadow:0 3px 15px #1a383a44}\n.cinematic.tense .actor.a0{animation:vnStepBack .75s ease both}.cinematic.tense .actor.a1{animation:vnHesitate .85s ease both}\n.cinematic.warm .actor.a0{animation:vnLean .75s ease both}.cinematic.warm .actor.a1{animation:vnLeanOther .85s ease both}\n@keyframes vnBuzz{25%,75%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}\n@keyframes vnStepBack{0%{opacity:.3;translate:14px 0}100%{opacity:1;translate:0 0}}\n@keyframes vnHesitate{0%{opacity:.3;translate:-12px 0}55%{translate:4px 2px}100%{opacity:1;translate:0 0}}\n@keyframes vnLean{0%{opacity:.3;translate:-14px 0}100%{opacity:1;translate:0 0}}\n@keyframes vnLeanOther{0%{opacity:.3;translate:14px 0}100%{opacity:1;translate:0 0}}\n";document.head.appendChild(vnStyle);
render();
