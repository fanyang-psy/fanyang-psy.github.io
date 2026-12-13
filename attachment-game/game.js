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
const previous=["classic.html","story-v2.html","novel.html"];
const archive=()=>'<div class="archives">'+previous.map((p,i)=>`<a href="${p}">${i?t("stage"):t("classic")} · v${i+1}</a>`).reverse().join("")+"</div>";
const esc=x=>String(x).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const raw=k=>W[k][l];
function names(){
  const defaults=[["小杨","小谭"],["Xiao Yang","Xiao Tan"],["小楊","小譚"]];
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
  return `<div class="credit"><span>${t("job")} <a href="${url}" target="_blank" rel="noopener noreferrer"><b>${t("author")}</b></a></span><span>${t("affiliation")}</span><a href="mailto:psy.fyang@gmail.com">${icon("mail")} psy.fyang@gmail.com</a>${button("credits",t("ai"),"credit-link")}</div>`;
}
function faces(style){
  return [c.g,c.pg].map((n,i)=>`<i class="face" style="background-image:url(assets/look${style}.webp);background-position:${n*50}% ${i*100}%"></i>`).join("");
}
function cover(){
  const gender=(k,title,f,i)=>`<div class="row" role="group" aria-label="${t(title)}"><label><span>${t(f)}</span><input autocomplete="off" maxlength="14" data-name="${f}" value="${esc(names()[i])}" placeholder="${esc(names()[i])}"></label><div class="gender"><span>${t(title)}</span><div class="genders">${["woman","man","other"].map((key,i)=>toggle(k+":"+i,icon(key)+t(key),c[k]===i)).join("")}</div></div></div>`;
  const art=[0,1,2].map(i=>toggle("style:"+i,`<div class="art">${faces(i)}</div><span>${t("art"+i)}</span>${i===c.style?"<i>"+icon("tick")+"</i>":""}`,c.style===i,"style opt"+i)).join("");
  return `<div class="setup">
    <h2>${t("setup")}</h2><p class="lead">${t("intro")}</p>
    ${gender("g","you","name",0)}${gender("pg","partner","pname",1)}
    <div class="dashed"></div>
    <h3>${t("look")}</h3><div class="styles" role="group" aria-label="${t("look")}">${art}</div>
    ${button("edit",icon("edit")+t("edit"),"text-link")}
    ${button("start",t("start")+icon("next"),"primary")}
    ${savedStory?button("resume",icon("book")+t("resume")+" · "+(savedStory.phase===2?t("end"):day(savedStory.day)),"continue"):""}
    </div>`;
}
function pageTitle(){
  return `<div class="logo"><p>${t("subtitle")}</p><h1>${t("title")}</h1></div>`;
}
function stats(){
  return `<div class="stats">${s.stats.map((v,i)=>`<div style="--paint:${colors[i]}"><b>${v}</b><span>${t("stat"+i)}</span><div><i style="width:${v}%"></i></div></div>`).join("")}</div>`;
}
function left(){
  const main=c.style===1&&c.g===1&&c.pg===1;
  let idx=s?[6,7,6,0,0,6,5,4,0,7,2,3,4,0,1,3,6,3,4,1,2,5,2,6,5,3,4,3,0,1][s.day]:0;
  if(s?.phase===3)idx=s.cfg.days[s.day]===3?2:s.cfg.days[s.day]===2?5:4;
  if(s?.phase===1&&s.day!==10)idx=s.history[s.day].delta[3]<0?2:1;
  const poster=!s||s.phase===2||s.phase===1&&s.history[s.day].delta[3]>=0&&s.day%3===0;
  const src=idx>=4?"day":"places";
  const bg=`<div class="land"><div style="background-image:url(assets/${src}.webp);background-position:${idx%2*100}% ${Math.floor(idx%4/2)*100}%"></div></div>`;
  return `<section class="stage">${poster&&main?'<img class="hero" src="assets/riverside.webp" alt="">':bg}
    ${poster&&!main?'<div class="duo">'+faces(c.style)+'</div>':""}
    <div class="shade"></div>
    ${s?`<div class="together"><div class="portraits">${faces(c.style)}</div><div class="names">${names().map(esc).join("　&　")}</div></div>${stats()}`:pageTitle()}
    </section>`;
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
function eventPage(){
  const ticker=s.phase===3,scene=ticker?EVENTS[s.cfg.days[s.day]]:Game.scene(s);
  const list=scene.choices.map(([k,caption],i)=>i===3&&!s.aware?"":button((ticker?"news:":"pick:")+i,`<b>${i===3?icon("notice"):"ABC"[i]}</b><span>${i===3?t("trueWord")+" · ":""}${txt(caption)}</span>${icon("next")}`,"option"+(i===3?" bonus":""))).join("");
  return `${ticker?`<div class="tag">${icon("news")}${t("news")}</div>`:""}<h2>${txt(scene.title)}</h2>
    ${ticker?line(past(s.history[s.day-1])):reason(s.day)+context()}
    <p class="prose">${txt(scene.body)}</p>
    <div class="answers">${list}</div>${ticker?`<small>${t("fiction")}</small>`:""}`;
}
function outcome(d){
  const h=s.history[d];
  return txt(Game.scene(s,d).choices[h.i][2])+(h.extra?" "+t(h.extra):"");
}
function evening(){
  const d=s.day,h=s.history[d],last=d===29;
  const menu=Game.actions.map((key,i)=>{
    const caption=key==="promise"&&s.due?"keep":key;
    const help=["support","support",s.aware?"pending":"unlock","lighten","steady"][i];
    return button("act:"+key,icon(key)+`<span>${t(caption)}</span><small>${t(help)}</small>`,"action"+(caption==="keep"?" bonus":""),key==="notice"&&s.aware?"disabled":"");
  }).join("");
  return `<h2>${txt(Game.scene(s,d).title)}</h2>
    <p class="prose">${outcome(d)}</p>${delta(h.delta)}
    ${last?button("act:finish",icon("heart")+t("light"),"primary"):`<h3>${t("tonight")}</h3><div class="evening">${menu}</div>`}`;
}
function game(){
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
  document.body.className=s?(s.phase===2?"playing end":s.phase===1?"playing dusk":"playing"):"";
  app.innerHTML=header()+`<main>${left()}<section class="paper" aria-live="polite"><div class="tape"></div>${s?game():cover()}</section></main>
    <footer><div class="links">${s?button("diary",icon("diary")+t("diary"),"pill"):""}${button("book",icon("book")+t("book"),"pill")}${old&&!s?button("archive",t("older"),"pill"):""}</div>${credit()}</footer>
    ${saved?"":'<div class="storage">'+t("nostore")+"</div>"}`;
  if(scroll)window.scrollTo(0,0);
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
  const [mode,i,m]=turn;
  if(mode===0)Game.choose(s,i);
  else if(mode===3)Game.bulletin(s,i);
  else Game.closeDay(s,i,m);
  turns.push(turn);sync();
  Music.play(s.phase===2?"end":mode===1?"next":"choice");
  render(true);
}
function handle(e){
  const b=e.target.closest("button[data-go]");
  if(!b||b.disabled)return;
  const [k,x]=b.dataset.go.split(":");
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
  if(k==="back"){s=null;c={...c};delete c.days;delete c.luck}
  if(k==="resume"){s=savedStory;c={...s.cfg}}
  if(k==="start"||k==="begin"){turns=[];s=Game.init(c);sync()}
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
render();
