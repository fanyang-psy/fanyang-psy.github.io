(()=>{
"use strict";
const $=q=>document.querySelector(q),app=$("#app"),panel=$("#panel"),key="river-campus-31";
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let saved=read(key),l=read("riverLanguage")??0,s,ux,turns=[],map,cleanup,config,screen,sound=false;
const esc=v=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const t=(...a)=>a[l],T=a=>esc((typeof a==="string"?a:a?.[l])?.replaceAll("'","’")).replace(/\{(p|me)\}/g,(_,k)=>esc(k==="p"?s?.cfg.pname:s?.cfg.name));
const labels=()=>t(["安全感","依恋焦虑","依恋回避","满意度"],["Security","Anxiety","Avoidance","Satisfaction"],["安心感","愛着不安","愛着回避","満足度"]);
const defaults=()=>t(["小杨","小谭"],["Xiao Yang","Xiao Tan"],["楊ちゃん","譚ちゃん"]);
const gameTitle=()=>t("我谈恋爱啦！","We’re Dating!","恋、はじめました！");
const days=Story15.days,dates=[1,2,4,6,7,9,10,13,17,20,24,25,27,29,30],spot=[7,1,6,2,7,0,5,1,1,0,4,5,6,6,5],ix=d=>days.indexOf(d??s.day);
const dayNo=d=>String(dates[ix(d)]).padStart(2,"0"),nameDay=d=>t("第 "+dayNo(d)+" 天","Day "+dayNo(d),dayNo(d)+"日目");
const place=()=>t(["书店","奶茶店","食堂","花店","车站","长椅","石桥","教学楼"],["Books","Tea shop","Dining hall","Florist","Station","Bench","Bridge","Class"],["本屋","お茶屋","学食","花屋","駅","ベンチ","石橋","教室"]);
const paths={
book:"M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21M6 9L9 10M6 13L9 14",
album:"M5 3H21V21H5ZM2 8H6M2 16H6M9 16L12 12L14 14L16 11L19 16ZM10 8h.5",
cam:"M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13M18 10h.2",
tea:"M3 8H21M5 8L7 21H17L19 8M12 8L15 2H19M8 13H16M10 17h.2M14 18h.2",
food:"M2 11Q3 19 12 20Q21 19 22 11ZM7 8L18 2M12 8L22 4M9 21H15",
flower:"M12 17V22M12 19L6 16M12 17Q7 16 9 12Q3 15 3 9Q4 6 8 7Q7 1 12 2Q17 1 16 7Q21 5 21 10Q20 14 15 12Q17 16 12 17ZM12 9h.1",
train:"M5 3H19L20 17H4ZM5 11H19M8 17L5 22M16 17L19 22M7 20H17M8 14h.2M16 14h.2M12 4V11",
bench:"M4 6H20V12H4ZM2 16H22M6 12V21M18 12V21",
bridge:"M2 17Q12 4 22 17M2 12Q12 0 22 12M7 8V12M17 8V12M2 20Q4 18 7 20T12 20T17 20T22 20",
school:"M2 10L12 3L22 10ZM3 20H21M6 10V19M10 10V19M14 10V19M18 10V19",
arrow:"M3 12H21M14 5L21 12L14 19",back:"M21 12H3L10 5M3 12L10 19",
song:"M8 17V6L20 3V15M8 17Q7 13 3 16Q0 20 4 21Q8 21 8 17M20 15Q19 11 15 14Q12 18 16 19Q20 19 20 15",
home:"M2 11L12 3L22 11M5 10V21H10V14H14V21H19V10",
zoom:"M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22M6 10H14M10 6V14",
heart:"M12 21Q1 14 2 8Q4 0 12 6Q20 0 22 8Q23 14 12 21Z",x:"M5 5L19 19M5 19L19 5",
chat:"M3 4H21V17H11L5 21V17H3ZM7 9H17M7 13H12",
moon:"M20 15A9 9 0 0 1 9 3A9.5 9.5 0 1 0 20 15Z",pen:"M4 16L16 4L20 8L8 20L3 21ZM13 7L17 11",
play:"M6 4L20 12L6 20Z",gift:"M3 8H21V12H3ZM5 12V21H19V12M12 8V21M12 8C0 7 9-3 12 8C24 7 15-3 12 8",
film:"M3 5H21V19H3ZM3 9H21M7 5L10 9M13 5L16 9"
};
const I=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const spots=["book","tea","food","flower","train","bench","bridge","school"];
const btn=(a,v,c="plain",tip="")=>`<button class="${c}" data-a="${a}" ${tip?'title="'+tip+'" aria-label="'+tip+'"':""}>${v}</button>`;
const icon=(a,k,tip)=>btn(a,I(k),"round "+a,tip);
const credit=()=>`<div class="credits">${t("杨帆（Fan Yang） · 早稻田大学 · 借助 AI 制作","Fan Yang · Waseda University · Created with AI assistance","楊帆（Fan Yang） · 早稲田大学 · AI を活用して制作")} <a href="mailto:psy.fyang@gmail.com">psy.fyang@gmail.com</a> <a class="researchmap" target="_blank" rel="noopener" href="https://researchmap.jp/fan.yang?lang=${l===2?"ja":"en"}">researchmap</a></div>`;
const portrait=(r,c=s.cfg,mood="")=>CampusInk.portrait(r?c.pg:c.g,r,c.look??1,mood);
let coverCast=-1;
function view(k,v){cleanup?.();cleanup=null;map?.stop();map=null;screen=k;panel.close();app.className=k;app.innerHTML=v;app.scrollTop=0;document.documentElement.lang=["zh-Hans","en","ja"][l];document.title=gameTitle()}
const soundBtn=()=>icon("audio","song",sound?t("关闭音乐","Mute","消音"):t("打开音乐","Sound on","音を出す"));
const nav=(inGame=false,front=false)=>`<nav>${inGame&&s?.phase===0&&!["map","explore"].includes(ux?.stage)&&ux?.stage!=="responded"&&ux?.stage!=="result"?icon("explore","bridge",t("浏览校园","Explore campus","大学を散策")):""}${inGame?icon("album","album",t("相册","Album","アルバム")):`<div class="lang">${["中文","EN","日本語"].map((v,i)=>btn("lang-"+i,v,i===l?"chosen":"")).join("")}</div>`}${soundBtn()}${front?"":icon("book","book",t("玩法与心理学","Guide & research","遊び方・心理学"))}${inGame?icon("home","home",t("回到封面","Home","表紙")):""}</nav>`;
function open(html,cls=""){panel.className=cls;panel.innerHTML=icon("close","x",t("关闭","Close","閉じる"))+html;if(!panel.open)panel.showModal();panel.scrollTop=0}
function header(){return `<header><div class="day"><span>${nameDay()}<small> / 30</small></span>${btn("stats",I("heart")+"<span>"+esc(s.cfg.pname)+"</span>","mini",statsTitle())}</div>${nav(true)}</header>`}
// The stamp book belongs to the browser, outside the resettable story slot.
const stampKey="river-stamp-book-1";
function sealIds(){const ids=read(stampKey);return [...new Set([...(Array.isArray(ids)?ids:[]),...stampCache])].filter(i=>Number.isInteger(i)&&i>=0&&i<12)}
let stampCache=[];
const marksTitle=()=>t("结局与印章","Stamp book","結末とスタンプ");
const milestones=()=>t(
 [["初次约会","记录第一个重要的相处时刻。"],["理解你","认真回应恋人的一次需要。"],["听见了","在同一局里回应三次需要。"],["晚安","写下第一篇睡前日记。"],["走遍校园","在同一局里到访八个地点。"],["这一个月","读完完整故事。"]],
 [["First date","Record your first meaningful moment together."],["Understanding","Respond to a partner's need."],["I hear you","Respond to three needs in one story."],["Good night","Write a journal entry before bed."],["Campus tour","Visit all eight places in one story."],["One month","Reach the ending."]],
 [["初めてのデート","二人の大切な時間を初めて記録する。"],["分かり合う","恋人の望みに応える。"],["聞こえたよ","一つの物語で三回望みに応える。"],["おやすみ","寝る前に日記を書く。"],["学内めぐり","一つの物語で八か所すべてを訪れる。"],["ひと月","結末を迎える。"]]);
function collect(state,u){
 const games=Object.values(u.games),done=state.phase===2;
 const won=[!!u.recap[0]||u.games[0]?.stars>0,games.some(g=>g.stars===3||g.response?.matched),games.filter(g=>g.response?.matched===true||g.response?.matched===undefined&&g.response?.text&&g.response?.gain>0&&!g.response?.mismatch).length>=3,Object.keys(u.notes).some(d=>d!=="29"),u.found.length===8,done];
 const marks=sealIds(),n=marks.length;
 if(done)marks.push(Game.ending(state));
 won.forEach((v,i)=>{if(v)marks.push(i+6)});
 stampCache=[...new Set(marks)];
 if(stampCache.length>n&&!write(stampKey,stampCache))app.classList.add("unsaved");
}
// Loose pen line and two rings of a campus souvenir ink stamp.
const artPaths=[
 "M20 17L29 10 53 12 62 19 49 22 47 53 34 57 30 25 18 22ZM26 26L52 24M37 14L46 6M32 39Q42 46 49 38M36 48l1 1m5-3 1 1",
 "M12 30L32 15 33 20 47 16 60 22 49 32 37 33 38 39 21 41 11 34ZM35 20L37 52M29 52H44M18 29L25 28M43 23L51 22",
 "M11 18L51 12 58 49 16 56ZM18 23L47 19 51 40 21 44ZM23 41L32 30 37 34 42 28 51 37M26 28L27 28M33 48L42 47",
 "M9 18Q21 14 33 20Q48 11 57 16L59 49Q46 46 34 53Q22 47 10 50ZM33 21L34 50M16 26L26 27M17 32L24 33M43 25L51 23",
 "M18 42L18 21Q19 14 32 14T49 20L50 43Q39 48 18 42ZM21 22L46 21 46 32 22 33ZM25 38H27M40 38H42M28 46L20 55M39 45L47 54M24 51H44M31 14L27 9H38L34 14",
 "M12 23L54 21 55 33 13 35ZM10 40L57 38 58 43 11 46ZM19 35L18 53M49 34L51 52M14 29L54 27M33 13Q24 7 24 14Q25 17 33 20Q43 13 38 11Q36 10 33 13",
 "M12 24L23 22 27 16H40L45 22 55 21 56 48 12 49ZM43 34C45 49 24 49 24 35C24 21 44 20 43 34ZM29 34Q30 29 35 29M48 27H50",
 "M33 11L39 26 55 28 44 38 47 54 32 46 18 55 21 38 10 28 27 26ZM16 14L19 19M50 12L47 18",
 "M13 20Q14 12 35 13Q57 12 56 32Q55 46 33 45L19 53 20 43Q8 37 13 20ZM34 26C22 14 15 30 34 39C51 29 44 15 34 26Z",
 "M47 42Q22 38 31 13C6 20 9 52 34 53Q45 53 51 42ZM44 14L46 21 53 23 46 25 43 31 41 25 35 22 41 21Z",
 "M34 52C26 42 12 31 20 19Q30 6 43 16C58 27 43 43 34 52ZM40 27A6 6 0 1 1 28 27A6 6 0 1 1 40 27ZM22 45Q0 54 33 56Q64 52 46 45",
 "M12 19L54 15 56 50 13 52ZM14 28L54 25M23 12L24 22M43 10L44 21M34 36C24 25 16 39 34 47C49 36 43 27 34 36Z"
];
function imprint(i,on=true){
 const shade=["#bc375b","#287488","#30569c","#937033","#7a5cab","#19776c"][i%6];
 return `<svg class="imprint" viewBox="0 0 68 68" aria-hidden="true" style="color:${on?shade:"#8ba1b1"}"><g stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
 <path d="M33 3C74 0 77 62 35 65C-5 65-10 7 32 3M12 50Q-1 29 17 14M41 61Q60 56 61 38" stroke-width="1.8"/><circle cx="34" cy="34" r="28.5" stroke-dasharray="1 5" stroke-width="1.3"/>
 <path d="${on||i>=6?artPaths[i]:"M22 26Q22 15 35 16C53 17 49 31 39 34Q33 36 33 42M32 50L34 50"}"/></g></svg>`
}
function frontLinks(){
 const ids=sealIds(),counts=[0,6].map(lo=>ids.filter(i=>i>=lo&&i<lo+6).length);
 return `<div class="frontLinks">
 ${btn("book",I("book")+`<span>${notesTitle()}</span>`,"notecard researchLink")}
 ${btn("marks",imprint(7)+`<span>${marksTitle()}<small>${t("结局","Endings","結末")} ${counts[0]}/6　${t("成就","Badges","実績")} ${counts[1]}/6</small></span>`,"notecard")}
 </div>`
}
function stampBook(tab=0){
 const ids=sealIds(),count=ids.filter(n=>Math.floor(n/6)===tab).length;
 const heads=t(["结局","成就"],["Endings","Badges"],["結末","実績"]);
 open(`<h2>${marksTitle()}　<small>${count} / 6</small></h2><div class="switch topics">${heads.map((h,i)=>btn("marks-"+i,h,i===tab?"chosen":"")).join("")}</div>
 <div class="postmarks">${Array.from({length:6},(_,j)=>{
 const i=j+6*tab,on=ids.includes(i),title=tab?milestones()[j][0]:on?T(CampusStory.ends[i][0]):"No. 0"+(j+1);
 return `<button class="mark ${on?"owned":""}" ${!on&&!tab?"disabled":""} data-a="seal-${i}">${imprint(i,on)}<span>${title}</span></button>`
 }).join("")}</div><p class="fine">${tab?t("点印章查看收集条件。","Tap a badge for its goal.","スタンプをタップして条件を見る。"):t("每个结局都有一枚章。重玩会保留印章。","Each ending earns a stamp. Stamps stay when you restart.","結末ごとに一つ。最初から遊んでもスタンプは残ります。")}</p>`,"passport")
}
function sealDetail(i){
 const on=sealIds().includes(i),badge=i>=6;
 if(!badge&&!on)return;
 const [name,text]=badge?milestones()[i-6]:CampusStory.ends[i].map(x=>esc(x[l]).replaceAll("{p}",t("恋人","Your partner","恋人")));
 open(`${btn("marks-"+Number(badge),I("back")+marksTitle())}<div class="oneMark">${imprint(i,on)}<h2>${name}</h2><p>${text}</p></div>`,"passport")
}
if(saved?.ux?.games)try{collect(Game.replay(saved.cfg,saved.turns),saved.ux)}catch{}


function home(){
 coverCast=(coverCast+1+Math.floor(Math.random()*(coverCast<0?6:5)))%6;
 const role=coverCast%2;
 view("cover",`${nav(false,true)}<div class="coverStar side${role}">${CampusInk.portrait(Math.floor(coverCast/2),role,1,"")}</div><div class="blossom">${Array.from({length:16},(_,i)=>`<i style="left:${(i*43)%100}%;animation-delay:-${i*1.54}s;animation-duration:${10+i%8}s"></i>`).join("")}</div>
 <div class="logo"><div class="kicker">${t("恋爱的第一个月","Our first month","ふたりの最初の一か月")}</div>
 <h1>${gameTitle().slice(0,-1)}<em>${gameTitle().slice(-1)}</em></h1>
 <svg viewBox="0 0 530 52" aria-hidden="true"><path d="M9 38Q122 15 244 17T432 22Q465 26 471 9C471 -3 451 6 477 36Q513 8 493 7Q482 6 479 19M502 23L521 25M496 36L507 45M496 12L507 4M103 33Q172 21 298 25"/></svg>
 </div><div class="start">${saved?btn("resume",I("play")+t("继续恋爱","Continue","つづきから"),"go mainBtn"):""}${btn("setup",I("cam")+t("开始恋爱","Start dating","恋をはじめる"),saved?"plain again":"go mainBtn")}${frontLinks()}</div>
 <footer>${credit()}</footer>`)
}
const nameFields=(r,c,tag="n")=>{
 const k=r?"pname":"name",label=r?t("恋人","Partner","恋人"):t("你","You","あなた");
 const prompt=r?t("恋人的名字","Partner’s name","恋人の名前"):t("你的名字","Your name","あなたの名前");
 return `<label class="nameField" for="${tag+r}"><span>${label}</span><span class="namebox"><input id="${tag+r}" name="${k}" autocomplete="off" autocapitalize="words" spellcheck="false" maxlength="16" aria-label="${prompt}" placeholder="${defaults()[r]}" value="${esc(c[k])}">${I("pen")}</span></label>`;
};
function bindNames(c,tag,change){
 for(const r of [0,1]){
  const el=$("#"+tag+r),key=r?"pname":"name";
  el.addEventListener("focus",()=>{if(defaults().includes(el.value))el.select()});
  el.addEventListener("input",()=>{c[key]=el.value;change?.(r,el.value.trim()||defaults()[r])});
 }
}
function namePrompt(){return t("修改名字","Edit names","名前を変更")}
function rename(){
 const names={...s.cfg};
 open(`<h2>${namePrompt()}</h2><form id="namesForm">${[0,1].map(r=>nameFields(r,names,"edit")).join("")}<div class="row">${btn("namesDefault",t("恢复默认","Use defaults","初期名に戻す"))}<button class="go" type="submit">${t("保存","Save","保存")}</button></div></form>`,"rename");
 bindNames(names,"edit");
 $("#namesForm [data-a]").type="button";
 $("#namesForm").onsubmit=e=>{
  e.preventDefault();
  s.cfg.name=$("#edit0").value.trim()||defaults()[0];s.cfg.pname=$("#edit1").value.trim()||defaults()[1];
  save();panel.close();
  // Preserve live timers and partially completed activities.
  if($("#moment")||$("#task")||$("#world")){
    const head=$("header");head.outerHTML=header();
    const ping=$(".ping strong");if(ping)ping.textContent=remote(s.day)?s.cfg.name:s.cfg.pname;
    const note=$(".ping p");if(note&&!remote(s.day))note.innerHTML=T(current().ping);
    const who=$(".response .ticket b");if(who)who.innerHTML=I("heart")+esc(s.cfg.pname);
    document.querySelectorAll(".rp-owner b").forEach((el,i)=>{
     const old=el.textContent,now=i?s.cfg.pname:s.cfg.name;
     el.title=el.textContent=now;
     let a=el.parentElement.nextElementSibling;
     while(a?.matches(".rp-slot")){
      const lab=a.getAttribute("aria-label");if(lab?.startsWith(old+" "))a.setAttribute("aria-label",now+lab.slice(old.length));a=a.nextElementSibling
     }
    })
  }else render();
 };
}
function setup(reset){
 if(reset)config={g:1,pg:1,look:1,q:-1,name:defaults()[0],pname:defaults()[1]};
 const role=r=>`<section>${nameFields(r,config)}<div class="switch">${t(["女","男","非二元"],["Woman","Man","Nonbinary"],["女性","男性","ノンバイナリー"]).map((v,i)=>btn("set-"+r+"-"+i,v,(r?config.pg:config.g)===i?"chosen":"")).join("")}</div></section>`;
 view("setup",`<header>${icon("home","back",t("返回","Back","戻る"))}${nav()}</header>
 <div class="intro"><div class="pair">${[0,1].map(r=>`<div>${portrait(r,config)}<b id="tag${r}">${esc((r?config.pname:config.name)||defaults()[r])}</b></div>`).join("")}</div>
 <article class="sheet"><h2>${t("你和恋人","The two of you","ふたりのこと")}</h2>
 ${role(0)}${role(1)}
 <div class="switch looks">${t(["中国古风","现代校园","欧美风"],["Hanfu","Modern","Western"],["中国古風","現代","欧米風"]).map((v,i)=>btn("look-"+i,v,config.look===i?"chosen":"")).join("")}</div>
 <label class="traits">${t("恋人的依恋倾向","Partner tendencies","恋人の愛着傾向")}<select id="traits">${t(["随机邂逅","较安心","较担心被抛下","较倾向保持距离","两种顾虑都较强"],["Surprise me","More secure","Fears rejection","Prefers distance","Both concerns"],["おまかせ","安定寄り","見捨てられ不安が強め","距離を取りがち","どちらも強め"]).map((v,i)=>`<option value="${i-1}" ${i-1===config.q?"selected":""}>${v}</option>`).join("")}</select></label>
 ${btn("begin",t("下课，去见面！","Meet after class","放課後、会いに行く")+I("arrow"),"go")}</article></div>`);
 bindNames(config,"n",(r,value)=>$("#tag"+r).textContent=value);
 $("#traits").onchange=e=>config.q=+e.target.value
}


function save(){collect(s,ux);saved={cfg:s.cfg,turns,ux};if(!write(key,saved))app.classList.add("unsaved")}
function begin(){
 const {g,pg}=config;
 s=Game.init({...config,name:config.name.trim()||defaults()[0],pname:config.pname.trim()||defaults()[1],gender:g,partnerGender:pg,fishLamp:Narrative25.defaultLamp,fishReady:true,p:0,style:1,rules:11,sketch32:true,restDay263:true,wallpaper267:true,care268:true,traits269:true,traits274From:0,finale270:true,context272:true,short15:true,newsRelevanceFrom:0,cutSeen270:[],campus:true,theory35:true});
 ux={guide:true,found:[],games:{},at:5,stage:"map",lamp:{body:0,scale:1,tail:0,motif:0,name:""},notes:{},recap:{},wall:false};turns=[];save();render()
}
function apply(turn){const e=Game.apply(s,turn);if(!e)throw Error("Turn "+turn[0]);turns.push(turn);return e}
function resume(){try{s=Game.replay(saved.cfg,saved.turns);turns=saved.turns;ux=saved.ux;render()}catch(e){console.error(e);open(t("暂时读不到这份存档。","Unable to load this save.","セーブを読み込めません。"))}}
function stage(k){ux.stage=k;save();render()}
const current=()=>RiverLife.days[s.day];
const remote=d=>!!(s.story.absent&&d===29||s.history[d]?.narrativeScene?.remote||s.day===d&&s.phase!==2&&(d===26||d===29)&&(Game.scene(s).remote||Game.scene(s).absent||Game.scene(s).missed));
const alonePing=()=>t("翻开手机里那张合照，先一个人去河边走走吧。","Open the photo on your phone and take a solo walk by the river.","スマホの写真を開いて、一人で川辺を歩こう。");
function campus(){
 const d=s.day,goal=spot[ix()],alone=remote(d)||d===15;
 view("campus",`<div id="world"><canvas></canvas><div class="pins"></div></div>${header()}
 <div class="tools">${icon("zoom","zoom",t("缩放地图","Zoom","拡大"))}${btn("gifts",I("gift")+ux.found.length+"/8","mini")}</div>
 <div class="ping"><div class="avatar">${portrait(remote(d)?0:1)}</div><div><strong>${esc(remote(d)?s.cfg.name:s.cfg.pname)}</strong><p>${remote(d)?alonePing():T(current().ping)}</p></div>
 ${btn("walk",I(spots[goal])+place()[goal]+I("arrow"),"go")}</div>`);
 map=RiverMap($("#world"),{g:s.cfg.g,pg:s.cfg.pg,look:s.cfg.look??1,goal,start:ux.at,icons:spots.map(I),label:place(),found:ux.found,alone,blocked:()=>panel.open,visit:i=>{
 ux.at=i;if(!ux.found.includes(i))ux.found.push(i);
 if(i===goal){stage("story")}else{save();render();gift(i)}
 }})
}
function gift(i){let a=RiverLife.gifts[i];const share=s.phase===0&&["map","explore"].includes(ux.stage)&&!remote(s.day)&&!s.ledger.some(e=>e.mode===9&&e.day===s.day);open(`<div class="souvenir">${I(spots[i])}<h2>${T(a.title)}</h2><p>${T(a.line)}</p>${share?btn("shareMemory-"+i,t("和恋人分享回忆","Share with your partner","恋人と思い出を分かち合う"),"go"):""}${btn("close",t("收进手账","Keep in album","手帳にしまう"),share?"plain":"go")}</div>`)}

function render(){paintView();showGuide()}
const relationalDays=[0,7,18,28];
function paintView(){
 if(s.phase===2)return ending();
 if(ux.stage==="nightfall")return nightfall();
 if(ux.stage==="daybreak")return daybreak();
 if(ux.stage==="receipt"&&ux.games[s.day]?.delta)return gameReceipt();
 if(ux.stage==="responded"&&ux.games[s.day]?.response)return responseResult();
 if(ux.stage==="result"&&ux.result)return result();
 if(s.phase===3||s.phase===5||s.phase===6)return talk();
 if(["map","explore"].includes(ux.stage)&&s.phase===0)return campus();
 if(s.phase===0){
  if(!ux.games[s.day]){ux.games[s.day]={stars:0,automatic:true};save()}
  const sc=Game.scene(s);
  if(s.cfg.sketch32&&relationalDays.includes(s.day)&&!ux.games[s.day].response&&!sc.absent&&!sc.remote&&!sc.missed&&!Game.sickDay(s))return quick();
  return talk()
 }
 return result()
}
const stars=n=>`<span class="stars">${"★".repeat(n)}<span>${"☆".repeat(3-n)}</span></span>`;
function activityPurpose(d){const groups={
0:["一起留下共同回忆。","Make a shared memory.","二人の思い出を残そう。"],1:["留意恋人的口味和日常需要。","Notice your partner’s preferences.","恋人の好みを大切にしよう。"],2:["配合彼此的步调。","Find a pace that suits both of you.","二人の歩調を合わせよう。"],6:["重温小事，表达日常关心。","Share a little moment of everyday care.","日常の小さな気遣いを伝えよう。"],7:["提供恋人同意的实际帮助。","Offer practical help your partner wants.","相手が望む実際的な援助をしよう。"],11:["尊重恋人的兴趣和个人空间。","Respect your partner’s interests and space.","相手の関心と一人の時間を尊重しよう。"],13:["共同修补回忆，不要求完美。","Restore a memory together, without demanding perfection.","完璧を求めず、思い出を一緒に繕おう。"],15:["通过明确的安排减少不确定性。","Make plans clear and predictable.","予定を明確にして不確かさを減らそう。"],18:["支持恋人自己的目标和兴趣。","Support your partner’s own goals.","相手自身の目標を支えよう。"],20:["为两个人的目标与相处都留出时间。","Make room for both individual goals and togetherness.","それぞれの目標と二人の時間を大切にしよう。"],25:["在对方需要时提供可靠的实际协助。","Be available for practical help when needed.","必要な時に頼れる実際的な援助をしよう。"],26:["留意日常中的温暖时刻。","Notice small moments of warmth.","日常の温かな瞬間に気づこう。"],27:["重建共同的连接，给彼此时间。","Reconnect and give each other time.","つながりを取り戻し、互いに時間を与えよう。"],28:["分享值得记住的安全体验。","Share a comforting experience worth remembering.","安心できる体験を分かち合おう。"],29:["把想说的话传达给恋人。","Share what you want your partner to know.","伝えたい気持ちを言葉にしよう。"]};return t(...groups[d]);}
function completeActivity(i,{stars:n=0,lamp,note,caption}={}){const d=s.day;if(ux.games[d])return;const e=apply([8,i,d,352]);ux.games[d]={stars:n,interaction:i,delta:e.delta,context:e.context,absent:e.absent,...(caption?{caption,lang:l}:{})};if(lamp)ux.lamp=lamp;if(note)ux.notes[d]=note;Music.play("next");finishGame()}
function skipDialog(kind){open(`<h2>${t("这次怎么回应？","How will you respond?","どう応えよう？")}</h2><p>${t("不必勉强自己。说明原因和不作回应，传达的是不同的信息。","You don’t have to force yourself. Explaining a boundary and leaving a request unanswered communicate different things.","無理に応じる必要はありません。理由を伝えることと、返事をしないことは違うメッセージです。")}</p><div class="stack">${btn(kind+"-explain",t("说明原因，暂时不做","Explain and take a break","理由を伝えて見送る"),"drawerItem")}${btn(kind+"-silent",t("暂不回应，直接跳过","Skip without a reply","返事をせずにスキップ"),"drawerItem")}${btn("close",t("继续原来的操作","Keep playing","そのまま続ける"),"plain")}</div>`)}
function activityFeedback(g){if(g.absent)return t("这次没有见到恋人，无法确认对方的反应。","Your partner wasn’t there, so their reaction is unknown.","今回は会えず、相手の反応は分かりません。");if(g.interaction===3||g.interaction===4)return t("恋人尝了一口奶茶：‘下次能按我想要的配料来吗？’","Your partner takes a sip: ‘Could we use my preferred toppings next time?’","恋人は一口飲んで言った。「次はお願いした具材にしてくれる？」");if(g.interaction===0)return t("你没有回应这次邀请，恋人有些失落。","You left this invitation unanswered. Your partner feels a little let down.","誘いに返事がなく、恋人は少し寂しく感じた。");if(g.interaction===2)return t("你说明了原因。恋人知道这并不意味着你不在乎。","You explain why. Your partner knows it doesn’t mean you don’t care.","理由を伝えた。恋人は大切にされていないわけではないと分かった。");return t("你认真参与了这次相处，恋人感受到了你的回应。","You took part in the shared moment. Your partner felt heard.","二人の時間に関わり、恋人は応えてもらえたと感じた。");}
function activity(){
 const d=s.day,fn=[0,7,13,28,29].includes(d)?RiverCraft:[6,18,26,27].includes(d)?RiverExtra:RiverPlay;
 view("activity "+(d>=27?"dusk":""),`${header()}<div class="frame"><section class="sheet arcade"><div class="ticket"><b>${I(spots[spot[ix()]])}${T(current().title)}</b>${btn("skip",t("跳过操作","Skip game","スキップ"))}</div><p class="activity-purpose">${activityPurpose(d)}</p><div id="task"></div></section></div>`);
 const done=({stars:n=0,lamp,note,caption,interaction=1})=>completeActivity(interaction,{stars:n,lamp,note,caption});
 cleanup=fn($("#task"),{day:d,l,me:s.cfg.name,partner:s.cfg.pname,g:s.cfg.g,pg:s.cfg.pg,look:s.cfg.look,done,lamp:ux.lamp,play:k=>Music.play(k),sound:()=>sound});
}
function eventScene(){
 if(s.phase===3)return EVENTS[s.cfg.days[s.day]];
 if(s.phase===5){
 const e=Game.episode(s),pool=e[0]==="worktrip"?V272_WORKTRIP:V25_EPISODES[e[0]],low=e[0]==="daycare"&&Psychology26.careTrust(s)<60;
 return {id:e[0],title:e.slice(1,4),body:e.slice(4,7),quote:e.slice(7,10),choices:[0,1,2].map(i=>["",pool[i],i<2&&low?V28_CARE_LOW[i]:pool[3+i]])}
 }
 if(s.phase===6){
 const r=s.dates[s.day],a=Game.dates[r.i],q=x=>x.split("|");
 return {title:a.slice(0,3),body:r.accepted?a.slice(6,9):q("“今天想早点回去。咱们下次再约，好吗？”|“I’d like to head back early. Can we do this another day?”|「今日は早く帰りたいな。また今度にしない？」"),choices:[
 ["",q(r.accepted?"咱们一起想想办法吧。|Let’s look for a solution together.|一緒に考えよう。":"好呀。想聊聊今天的事吗？|Sure. Want to talk about today?|うん。今日のこと、話したい？"),q("你们说了几句，终于弄明白对方在担心什么。|A few words help you see what’s been bothering each other.|少し話して、お互いの気がかりが分かった。")],
 ["",q(r.accepted?"要不先歇会儿，等你想好了再说？|Let’s take a break and decide later.|少し休んでから決めない？":"好，今天就各自休息吧。|Sure, let’s take the night off.|うん。今日はそれぞれゆっくりしよう。"),q("“好，谢谢你。”{p}慢慢松开了攥紧的手。|“Thanks.” {p}’s hands relax.|「ありがとう」{p}の手から力が抜けた。")],
 ["",q("就不能按我说的来一次吗？|Can’t we do it my way for once?|一度くらい言うとおりにしてくれない？"),q("{p}的手停在包带上。一时，谁都没说话。|{p} grips a bag strap. Neither of you speaks.|{p}がバッグのひもをつかんだ。しばらく沈黙が続いた。")]]}
 }
 return Game.scene(s)
}
function refFor(sc){
 if(s.phase===3)return ["law","love","queer"].includes(sc.kind)?5:sc.kind==="move"?7:6;
 if(s.phase===5)return {wallpaper:10,daycare:11,jealousy:12}[sc.id]??8;
 if(s.phase===6)return 0;
 if(s.cfg.theory35){if(sc.theoryDefense)return 1;if(s.day===7)return 2;if(s.day===18)return 3;if(s.day===20)return 0;if(s.day===13||s.day===26)return 8;}
 return [0,8,9,1,2,3,7,8,0,0,2,1,9,4,5][ix()]
}
function sceneBox(content,mood,only=false){
 const idx=ix(),placeClass=[0,1,3,1,2,2,3,1,1,2,0,3,3,3,3][idx];
 view("scene bg"+placeClass+(s.day>=27?" dusk":""),`${header()}<div class="frame">
 <div class="sequence"><div class="actors ${only?"single":""}">${portrait(0)}${only?"":portrait(1,s.cfg,ux.stage==="result"?(ux.result.delta.partner[0]<0?"low":ux.result.delta.partner[0]>0?"high":""):ux.stage==="responded"?(ux.games[s.day]?.response?.gain<0?"low":"high"):"")}</div>
 <article class="sheet speech"><div class="ticket">${mood}</div>${content}</article></div></div>`)
}
let pending;
const shareLabel=()=>t("今晚","Evening","今夜");
function talk(){
 const sc=eventScene(),phase=s.phase,solo=sc.remote||sc.absent||sc.missed||phase===5||s.day===15;
 const main=phase===0,cat=main?esc(s.cfg.pname):phase===3?t("校园快讯 · 虚构","Campus news · Fiction","学内ニュース・架空"):phase===5?t("手机消息","Messages","メッセージ"):t("晚间约会","After class","放課後");
 pending=sc;
 const text=T(sc.body),quote=sc.quote?T(sc.quote):"";
 const choices=sc.choices.map((a,i)=>btn("answer-"+i,`<span>${T(a[1])}</span>${I("arrow")}`,"bubble")).join("");
 const optionText=sc.choices.reduce((n,c)=>n+T(c[1]).length,0);
 const compact=matchMedia("(max-width:600px)").matches;
 const longer=text.length+quote.length+optionText>(l===1?(compact?190:260):(compact?86:118))||sc.choices.length>3;
 const context=`<p class="storyText">${text}</p>${quote?`<blockquote>${quote}</blockquote>`:""}`;
 const response=`<div class="replylabel">${I("chat")} ${esc(s.cfg.name)}</div><div class="options">${choices}</div>`;
 sceneBox(`<h2>${T(sc.title)}</h2><div id="setupStory">${context}${longer?btn("respond",t("回应","Reply","返事をする")+I("arrow"),"go turnPage"):""}</div><div id="responseList" ${longer?"hidden":""}>${longer?btn("recap",I("back")+t("重看情境","Read again","読み返す")):""}${response}</div>`,
 `<strong>${s.moments[s.day]&&main?"✦ ":""}${cat}</strong>`,solo);
}
function flipStory(reply){
 $("#setupStory").hidden=reply;$("#responseList").hidden=!reply;app.scrollTop=0;showGuide();
 const el=reply?$("#responseList button"):$("#setupStory button");
 if(el)el.focus({preventScroll:true});
}
function answer(i){
 const sc=pending,p=s.phase,ref=refFor(sc),d=s.day,choice=sc.choices[i];
 const entry=apply(p===0?[0,i,null,352]:p===5?[5,i,null,263]:[p,i]);
 const delta=entry.delta;
 // An invitation plus its follow-up are one activity. Report their total once.
 const prior=s.ledger[s.ledger.length-2];
 const net=p===6&&prior?.mode===4&&prior.day===d?Game.changes(prior.before,entry.after):delta;
 if(p===0||Game.sickDay(s))ux.recap[d]={title:sc.title,choice:choice[1],text:choice[2],ref,alone:!!(sc.absent||sc.missed||sc.remote),sick:Game.sickDay(s)};
 ux.result={title:sc.title,text:choice[2],delta:net,ref,theory:{mode:p,day:d,key:choice[0],event:sc.id,defense:sc.theoryDefense,context:entry.context},solo:sc.absent||sc.missed||sc.remote||p===5||d===15};
 Music.play("choice");stage("result")
}
const unchanged=()=>t("恋人的状态没有变化","No change in your partner’s feelings","恋人の気持ちに変化なし");
function moodLine(delta){
 const parts=[...delta.partner,delta.satisfaction].map((v,i)=>v?`<span class="v${i}">${feelIcon(i)}${labels()[i]} <b class="count">${v>0?"+":"−"}${Math.abs(v)}</b></span>`:"").join("");
 return `<div class="moods" role="status">${parts||`<small>${unchanged()}</small>`}</div>`
}
function contextLabel(k){return ({stability:t("关系稳定感","Expected continuity","関係の安定感"),trust:t("伴侣信任","Trust in partner","恋人への信頼"),load:t("认知负荷","Mental load","認知負荷"),awareness:t("行为觉察","Acting with awareness","自覚的な行動"),clarity:t("自我概念清晰性","Self-concept clarity","自己概念の明確性")})[k]}
function contextChanges(c){if(!c)return "";const k=["stability","trust","load"].filter(k=>c.before[k]!==c.after[k]);return k.length?`<div class="context-changes">${k.map(k=>{const d=c.after[k]-c.before[k];return `<span>${contextLabel(k)} <b>${d>0?"+":"−"}${Math.abs(d)}</b></span>`}).join("")}</div>`:""}
function mechanism(r){if(!s.cfg.theory35||!r.theory)return "";const x=r.theory;let line;
 if(x.mode===3)line=t("社会处境先改变压力或对未来的预期；一次新闻不会直接改变依恋特质。","Social circumstances alter burden or expectations first; one headline does not directly change attachment traits.","社会状況はまず負担や将来の見通しに影響し、一つのニュースだけで愛着特性は変わりません。");
 else if(x.event==="daycare")line=t("日常关心是一种低威胁的关怀信号；信任较低的人可能尤其受益。","Everyday questions convey low-threat care, particularly for someone who trusts less.","日常の問いかけは負担の少ない気遣い。信頼が低い相手には特に意味を持ち得ます。");
 else if(x.defense)line=t("回避不等于不在乎：先警觉，之后才尝试移开注意；认知负荷高时较难做到。","Avoidance is not indifference: vigilance can come first, followed by effortful disengagement that load can disrupt.","回避は無関心ではなく、まず警戒し、その後に注意をそらすことも。負荷が高いと難しくなります。");
 else if(x.day===7&&x.mode===0&&["little","medium","full"].includes(x.key))line=t("具体帮助的作用不是线性的。对回避较高的人，中等帮助可能带来不适；充分且经同意的实际帮助反而可能缓解压力。","Practical support is not linear: moderate help can feel uncomfortable to a highly avoidant person, while substantial agreed help can relieve distress.","実際的な援助は直線的に効くわけではありません。回避が高い相手には中程度の援助が不快でも、合意のある十分な援助は負担を減らし得ます。");
 else if(x.mode===0&&["growth","esteem"].includes(x.key))line=t("支持自己的目标和能力，有助于形成积极的自我模型；反复经验才可能改变长期焦虑。","Supporting goals and competence can strengthen the self-model; repeated experiences may shift longer-term anxiety.","目標や力を支えることは自己モデルを育て、経験の積み重ねが長期的な不安を変え得ます。");
 else if(x.mode===0&&["depend","reliable","full","repair"].includes(x.key))line=t("可靠的帮助和兑现承诺，是更新他人模型的线索；反复获得这样的经验才可能降低长期回避。","Reliable help and follow-through provide evidence for a more positive other-model; repeated experiences may reduce avoidance.","信頼できる援助や約束を守ることは他者モデルの手がかり。経験が積み重なると回避が低下し得ます。");
 else if(x.mode===0&&["pressure","withdraw"].includes(x.key))line=t("冲突可能扰动当下安全感；长期影响取决于后续体验、解释和修复。","Conflict can disrupt felt security; longer-term change depends on subsequent experiences, interpretations and repair.","葛藤は今の安心感を揺らします。長期的な変化はその後の経験や解釈、修復によります。");
 else if(x.mode===0&&x.day===18)line=t("安心有助于留意自己的感受、行为和选择；清晰的自我认识不是依恋分数的简单同义词。","Felt security can support awareness of actions, feelings and choices; clarity of self is a distinct construct.","安心は自分の行動や気持ち、選択への気づきを支えます。自己概念の明確性は別の概念です。");
 else line=t("一次互动主要改变当下感受。长期依恋倾向需要跨日经验累积，并非一次正确回答就能改变。","An interaction mainly affects the present. Longer-term attachment tendencies require experiences across days, not a single right answer.","一度のやりとりは主に今の気持ちに影響します。長期的な愛着傾向は日々の経験の積み重ねで変わり得ます。");
 return `${contextChanges(x.context)}<details class="theory-note"><summary>${t("此刻的依恋心理学","Attachment in this moment","この場面の愛着心理学")}</summary><p>${line}</p></details>`;
}
function result(){
 const r=ux.result,more=s.phase===0,last=s.day===29&&!more;
 const action=more?t("去校园见面","Meet on campus","大学で待ち合わせ"):last?t("翻到结局","See ending","結末へ"):t("往后翻","Next page","次のページへ");
 sceneBox(`<div class="outcome"><p>${T(r.text)}</p>${moodLine(r.delta)}${mechanism(r)}</div>
 <div class="row">${btn("read-"+r.ref,I("book")+t("笔记","Notes","ノート"))}${!more&&!last?btn("night",I("moon")+shareLabel()):""}${btn(more?"map":"next",action+I("arrow"),"go")}</div>`,`<strong>${I("heart")} ${esc(s.cfg.pname)}</strong>`,r.solo)
}
function responseResult(){
 const d=s.day,a=ux.games[d].response;
 sceneBox(`<div class="outcome"><p>${T(a.text)}</p>${moodLine(a.delta||{partner:[a.gain,0,0],satisfaction:0})}${contextChanges(a.context)}${a.mismatch?`<p class="fine">${t("没有回应对方此刻的需要。这样的经历反复出现，才可能逐渐影响长期依恋倾向。","The response missed your partner’s present need. Repeated experiences like this may gradually affect attachment tendencies.","今の相手の望みとすれ違いました。こうした経験の積み重ねは、長期的な愛着傾向にも影響し得ます。")}</p>`:""}</div><div class="row">${btn("continue",t("继续","Continue","つづける")+I("arrow"),"go")}</div>`,`<strong>${I("heart")} ${esc(s.cfg.pname)}</strong>`,false)
}
function finishGame(){
 ux.stage="receipt";save();render();
}
function gameReceipt(){
 const d=s.day,g=ux.games[d];
 view("activity receipt",`${header()}<div class="frame"><section class="sheet keepsake">${I(d===0?"cam":spots[spot[ix()]])}<h2>${g.lang===l?esc(g.caption):T(current().title)}</h2>${g.stars?stars(g.stars):""}
 <p>${g.delta?activityFeedback(g):unchanged()}</p>${g.delta?moodLine(g.delta)+contextChanges(g.context):""}${g.delta?`<details class="theory-note"><summary>${t("依恋心理学","Attachment psychology","愛着心理学")}</summary><p>${g.interaction===1?activityPurpose(d):g.interaction>=3?t("关心需要落实到对方实际表达的偏好，而不是做了多少事情。","Care means noticing the preferences your partner actually expresses, not just doing more.","気遣いは行動の量より、相手が伝えた好みに応じることが大切。"):t("回应性和尊重边界比勉强参与更重要；一次互动主要影响当下感受。","Responsiveness and boundaries matter more than forced participation; a single interaction mainly affects current feelings.","無理に参加するより応答性と境界の尊重が大切。一度のやりとりは主に今の気持ちに影響する。")}</p></details>`:""}${btn("continue",t("继续","Continue","つづける")+I("arrow"),"go")}</section></div>`);
 // A short, dismissible interlude. No need to tap through every score.
 if(g.delta)return; // The relationship result remains until the player continues.
 let until=performance.now()+1750;
 const id=setInterval(()=>{if(panel.open||document.hidden){until=performance.now()+1200;return}if(performance.now()>until)stage("talk")},100);
 cleanup=()=>clearInterval(id)
}
function night(){
 const pick=(a,k,x)=>btn(a,I(k)+`<span>${x}</span>`+I("arrow"),"drawerItem");
 open(`<h2>${t("今晚怎么过？","Plans for tonight","今夜はどうする？")}</h2><div class="stack">
 ${s.phase===4?pick("askout","heart",t("约恋人出去","Invite your partner","デートに誘う")):""}
 ${pick("pillow","chat",t("睡前聊一会儿","Talk before bed","眠る前に話す"))}
 ${pick("diary","pen",t("正念时刻 · 写一句日记","Mindful moment · journal","気づきの時間・日記"))}
 ${pick("next","moon",t("互道晚安，早点休息","Say goodnight and rest","おやすみを伝えて休む"))}</div>`)
}
function askout(){
 open(`${btn("night",I("back")+shareLabel())}<h2>${t("发个邀请","Send an invitation","誘ってみよう")}</h2><div class="stack">${[0,2,7].map((n,i)=>btn("date-"+n,I(["film","food","book"][i])+T(Game.dates[n].slice(0,3)),"drawerItem")).join("")}</div>`)
}
function pillow(){
 open(`${btn("night",I("back")+shareLabel())}<h2>${t("睡前想聊什么？","What’s on your mind?","今夜は何を話す？")}</h2><div class="stack">
 ${btn("sleep-recallShare",t("回忆一次被照顾的经历","Remember a time you felt cared for","支えてもらった思い出を話す"),"drawerItem")}${btn("sleep-imagineShare",t("想象未来互相陪伴的日子","Imagine a day together in the future","支え合う未来の一日を想像する"),"drawerItem")}</div>`)
}
function diary(){
 open(`${btn("night",I("back")+shareLabel())}<h2>${t("今天想记住什么？","One thing to remember","覚えておきたいこと")}</h2>
 <p>${t("慢下来，留意此刻的感受、需要和刚才的行动，不急着评价自己。这个练习属于你自己，不会直接给恋人的依恋加分。","Pause and notice your feelings, needs and recent actions without judging yourself. This reflection is yours; it does not directly change your partner’s attachment scores.","立ち止まり、自分の気持ちや望み、行動に気づいてみましょう。自己評価を急がずに。この練習はあなた自身のもので、恋人の愛着得点を直接変えません。")}</p><textarea id="diary" rows="4" maxlength="180" placeholder="${t("日记只存在这台设备上","Private journal on this device","この端末だけの日記")}"></textarea>
 <div class="row">${btn("sleep-journal",t("收好日记，互道晚安","Save & say goodnight","記録しておやすみを伝える"),"go")}</div>`)
}


function invite(i){
 const e=apply([4,i,null,231]);if(s.phase===6)return stage("date");
 ux.result={title:Game.dates[i].slice(0,3),text:Game.dates[i].slice(3,6),delta:e.delta,ref:0};stage("result")
}
function nextDay(a="sleep"){
 if(ux.stage==="nightfall"||ux.stage==="daybreak"||![1,4].includes(s.phase))return;
 let d=s.day,note=$("#diary")?.value.trim()||"";
 if(s.phase===4)apply([4,-1,null,231]);
 if(a==="journal"){if(note)ux.notes[d]=note;else a="sleep"}
 const e=apply([1,d===29?"finish":a,a==="journal"?note:null,352]);
 if(s.phase===2){Music.play("end");return stage("map")}
 ux.nightfall={day:d,action:a,accepted:!!s.history[d]?.reflection?.accepted,delta:e.delta};
 stage("nightfall");
}
function nightfall(){
 const n=ux.nightfall;if(!n)return stage("map");
 const shared=n.action==="recallShare"||n.action==="imagineShare",future=n.action==="imagineShare";
 const line=shared?(n.accepted?(future?t("你们聊起以后互相陪伴的日子。不知不觉，窗外的灯一盏盏熄灭了。","You talk about the days ahead, taking care of each other. Outside, lights go out one by one.","これから支え合う日々を話すうち、窓の外の灯りが一つずつ消えていく。"):t("说着说着，恋人也想起一件被你照顾的小事。你们笑着道了晚安。","Your partner recalls a little moment when you cared for them. You smile and say goodnight.","恋人も支えてもらった小さな出来事を思い出した。笑顔でおやすみを伝え合う。")):t("恋人今天有些累，想早点休息。你们轻轻道了晚安。","Your partner is tired and wants to rest. You softly say goodnight.","恋人は少し疲れていて、早めに休みたい様子。そっとおやすみを伝え合う。")):n.action==="journal"?t("合上日记，你给恋人发了句晚安。今天就到这里。","You close your journal and send a goodnight message. That's enough for today.","日記を閉じ、恋人におやすみを伝えた。今日はここまで。"):t("夜渐渐深了。你们互道晚安，各自安心休息。","The night grows quiet. You wish each other goodnight and settle down to rest.","夜が更ける。おやすみを伝え合い、それぞれ休む。");
 const detail=shared&&n.accepted&&s.cfg.theory35?`<details class="theory-note"><summary>${t("这一刻的依恋心理学","Attachment in this moment","この場面の愛着心理学")}</summary><p>${t("亲自回忆或想象安全体验可能暂时提高状态安全感，不等于长期依恋特质立即改变。","Recalling or imagining a secure experience may briefly enhance felt security; it does not immediately change enduring attachment orientations.","安心できる体験の想起や想像は状態の安心感を一時的に高め得ますが、愛着特性がすぐに変わるわけではありません。")}</p>${btn("read-4",I("book")+shelf())}</details>`:"";
 view("nightfall",`<div class="night-sky" aria-hidden="true"><i class="night-moon"></i>${Array.from({length:22},(_,i)=>`<i class="night-star" style="left:${(i*37+8)%96}%;top:${(i*13+4)%54}%;animation-delay:${i%7*.27}s"></i>`).join("")}</div><section class="night-card"><div class="night-date">${nameDay(n.day)} · ${t("夜晚","Evening","夜")}</div><div class="night-portrait">${portrait(1)}</div><h2>${t("晚安","Goodnight","おやすみ")}</h2><p>${line}</p>${moodLine(n.delta)}${detail}${btn("wake",t("入睡，迎接新的一天","Rest until morning","眠って朝を迎える")+I("moon"),"go")}</section>`);
}
function daybreak(){
 view("daybreak",`<div class="dawn-wash" aria-hidden="true"></div><section class="dawn-card"><div class="dawn-sun" aria-hidden="true"></div><h2>${nameDay()}</h2><p>${t("清晨，新的故事开始了。","A new morning, a new chapter.","朝、新しい一日が始まる。")}</p>${btn("morning",t("进入校园","Enter campus","キャンパスへ")+I("arrow"),"go")}</section>`);
 let remaining=matchMedia("(prefers-reduced-motion:reduce)").matches?450:1650,previous=performance.now();
 const id=setInterval(()=>{const now=performance.now();if(!document.hidden)remaining-=Math.min(100,now-previous);previous=now;if(remaining<=0&&ux.stage==="daybreak"){clearInterval(id);enterMorning()}},50);
 cleanup=()=>clearInterval(id);
}
function enterMorning(){if(ux.stage!=="daybreak")return;delete ux.nightfall;Music.play("next");stage("map")}
function ending(){
 const id=Game.ending(s),[title,desc]=CampusStory.ends[id];
 view("finish",`${header()}<div class="frame"><article class="sheet end"><div class="both">${portrait(0)}${s.story.absent?"":portrait(1)}</div>
 <div class="finalMark">${btn("marks",imprint(id)+marksTitle(),"badgeBtn")}</div><h2>${T(title)}</h2><p>${T(desc)}</p>${ux.notes[29]?`<blockquote>${esc(ux.notes[29])}</blockquote>`:""}
 <div class="row">${btn("stats",I("heart")+t("回顾","Review","振り返る"))}${btn("album",I("album")+t("相册","Album","アルバム"))}${btn("home",t("回到封面","Home","表紙"),"go")}</div>${credit()}</article></div>`)
}

function finishRequest(i,text){
 const d=s.day;if(ux.games[d].response)return;
 if(i===0)text=["你没有回应这次请求，恋人等了一会儿，自己处理了。","You leave the request unanswered. Your partner waits a moment, then handles it alone.","返事がなく、恋人は少し待ってから自分で対処した。"];
 if(i===5)text=["你说明现在不方便，恋人点点头。","You explain that you can’t right now. Your partner nods.","今は難しいと理由を伝えると、恋人はうなずいた。"];
 const entry=apply([7,i,d,352]);ux.games[d].response={gain:entry.delta.partner[0],delta:entry.delta,context:entry.context,matched:i===1||i===2,mismatch:i===0||i===3||i===4,text};Music.play("choice");stage("responded")
}
function quick(){
 const d=s.day;
 view("scene response request-scene",`${header()}<div class="frame"><div class="sequence">
 <div class="actors single">${portrait(1)}</div><article class="sheet speech">
 <div class="ticket"><b>${I("heart")}${esc(s.cfg.pname)}</b></div><div id="moment"></div><div class="stack relational-boundary">${btn("requestSkip-explain",I("chat")+`<span>${t("说明原因，稍后再回应","Explain and respond later","理由を伝えて後で応える")}</span>`,"drawerItem")}${btn("requestSkip-silent",I("arrow")+`<span>${t("不回应，继续自己的事","Leave the request unanswered","返事をせず自分のことを続ける")}</span>`,"drawerItem")}</div></article></div></div>`);
 cleanup=CampusTiming.mount($("#moment"),{day:d,l,t,I,finish:finishRequest,paused:()=>panel.open});

}
function lessons(){return [
 t("每天从校园地图出发，点击地点或沿路行走，到约定地点进入剧情。","Begin each day on the campus map. Walk to the meeting place to enter the story.","毎日キャンパスの地図から出発。道を歩き、待ち合わせ場所で物語へ進みます。"),
 t("自由探索八处校园地点，发现共同回忆，也可以分享给恋人。","Explore eight campus locations and share discovered memories with your partner.","八か所を自由に散策し、見つけた思い出を恋人と分かち合えます。"),
 t("回应需要、表达边界或不回应，都有不同后果。","Respond, communicate a boundary, or stay silent: each has consequences.","望みに応える、境界を伝える、返事をしない。それぞれ結果が異なります。"),
 t("选你想说的话。","Choose your reply.","伝えたい言葉を選ぼう。"),
 t("点“今晚”约会，或翻到下一天。","Pick Evening for a date or turn the page.","「今夜」でデート、次のページで先へ。")
]}
function showGuide(){
 $(".trainer")?.remove();$(".tipfocus")?.classList.remove("tipfocus");
 if(!s||s.day!==0||!ux.guide||["receipt","responded"].includes(ux.stage)||$("#responseList")?.hidden||["cover","setup"].includes(screen))return;
 const idx=$("#world")?0:$("#moment")?2:$(".options")?3:4;
 const box=[$(".ping"),$(".arcade"),$("#moment"),$(".speech"),$(".speech")][idx];if(!box)return;
 const tag=document.createElement("div");tag.className="trainer";
 tag.innerHTML=`<b>${idx+1}/5</b><span>${lessons()[idx]}</span>${btn("dismiss",I("x"),"plain",t("关闭指引","Hide tips","ガイドを閉じる"))}`;
 if(idx===0||idx===1)box.prepend(tag);else if(idx===2)box.append(tag);else box.querySelector(".row,.replylabel")?.before(tag);
 const focus=[$('[data-a="walk"]'),$(".rc-range"),$("#moment [data-catch]"),$(".options"),$('[data-a="night"]')][idx];
 focus?.classList.add("tipfocus")
}
function how(){open(`<h2>${t("第一次约会","Your first date","初めてのデート")}</h2>
 <ol class="lessons">${lessons().map((v,i)=>`<li>${I(["bridge","cam","heart","chat","moon"][i])}<span>${v}</span></li>`).join("")}</ol>
 <div class="row">${btn("book",I("back")+notesTitle())}${s?.day===0&&!["cover","setup"].includes(screen)?btn("practice",t("开启提示","Show tips","ヒントを表示"),"go"):btn("close",t("知道了","Got it","わかった"),"go")}</div>`)}
function method(){
 open(`<h2>${t("从研究到游戏","From research to play","研究からゲームへ")}</h2>
 <p>${t("数字描写游戏里的恋人。四项指标、时间限制、分支门槛和结局是编剧情的工具，不能用来测评你或现实中的恋人。","The scores describe a fictional partner. Values, timers, branches and endings are storytelling choices. They cannot assess you or a real partner.","数値は物語の恋人を描くためのもの。制限時間や分岐、結末も演出で、現実の二人を測定することはできません。")}</p>
 ${[
 [0,t("回应为什么重要？","Why does responsiveness matter?","応答はなぜ大切？"),t("研究关注人能否感到自己被理解和支持。回应需要、表达边界和不作回应传递的信息不同；速度不是依恋指标。","Research asks whether people feel understood and supported. Responding to a need, communicating a boundary, and staying silent convey different messages; speed is not an attachment measure.","研究の焦点は理解や支えを感じられるか。望みに応える、境界を伝える、返事をしないことは異なるメッセージを伝えます。速度は愛着の指標ではありません。")],
 [9,t("为什么每天都会变？","Why do mornings vary?","日ごとに揺れるのは？"),t("周记论文追踪的是正念。用特质、压力和随机起伏模拟恋人的安全感是创作推演。","The diary study tracked mindfulness. Using traits, stress and chance to vary security is an extrapolation.","週次研究の対象はマインドフルネス。特性、負担、偶然で安心感が揺れる仕組みは創作。")],
 [5,t("一条新闻会改变依恋吗？","Can news change attachment?","ニュースで愛着が変わる？"),t("研究没有检验一则新闻的直接效果。新游戏根据情境模拟压力与未来预期，不用性别判断性取向或关心程度。","No direct effect of a headline was tested. New games model pressure and expectations without inferring orientation or concern from gender.","記事一つの直接効果は検証されていない。新しいゲームでは、性別から性的指向や関心を決めず、状況による負担や将来の見通しを描く。")],
 [8,t("一次争吵会改变一生吗？","Will a fight change everything?","一度のけんかで決まる？"),t("长期变化有个体差异。游戏把相处浓缩在一个月里，安全感的回落速度和哪些日子发生转折都由设计决定。","Longer changes vary between people. The story spans a month. The recovery rate and pivotal dates are invented.","長期的な変化には個人差がある。物語は一か月に凝縮され、変化が薄れる速さや転機の日付は演出。")]
 ].map(([i,h,v])=>`<details name="methods"><summary>${h}</summary><p>${v}</p>${btn("read-"+i,I("book")+T(RESEARCH[i].title))}</details>`).join("")}${btn("book",I("back")+notesTitle())}`)
}

const notesTitle=()=>t("恋爱心理学笔记","Love & psychology","恋愛心理学ノート");
const shelf=()=>t("研究笔记","Research notes","研究ノート");
function book(){
 open(`<h2>${notesTitle()}</h2>
 <div class="stack">${[
 ["how","play",t("新手指引","How to play","はじめてガイド")],
 ["index","book",shelf()],
 ["method","heart",t("研究与游戏的区别","Research and fiction","研究とゲームの違い")],
 ["credits","album",t("关于游戏","About this game","ゲームについて")]
 ].map(([a,k,name])=>btn(a,I(k)+`<span>${name}</span>`+I("arrow"),"drawerItem")).join("")}</div>`)
}
const backToBook=()=>btn("book",I("back")+notesTitle());
function credits(){
 open(`${backToBook()}<h2>${t("我谈恋爱啦！","We’re Dating!","恋、はじめました！")}</h2>
 <p>${t("恋爱的第一个月，15 个日子，6 种结局。进度和日记自动保存在这个浏览器里。","One month, 15 playable days and six endings. Progress and notes stay in this browser.","最初の一か月から15日を遊ぶ、6つの結末。進行と日記はこのブラウザに保存されます。")}</p>${credit()}<a class="past" href="previous.html">${t("打开早期版本与旧存档","Previous game & saves","以前のバージョンとセーブ")}</a>`)
}
function noteIndex(k=0){
 const groups=[[0,1,2,3,4],[5,6,7,8],[9,10,11,12]];
 open(`${backToBook()}<h2>${shelf()}</h2>
 <div class="switch topics">${t(["亲密相处","生活环境","日常体验"],["Being close","Context","Daily life"],["親密さ","生活環境","日常"]).map((name,i)=>btn("index-"+i,name,i===k?"chosen":"")).join("")}</div>
 <div class="entries">${groups[k].map(i=>btn("read-"+i,`<b>${String(i+1).padStart(2,"0")}</b><span>${T(RESEARCH[i].title)}</span>`,"entry")).join("")}</div>`)
}
function readNote(i,tab=0){
 const n=RESEARCH[i];
 const pages=[T(n.example),T(n.text),T(n.explain),T(n.caution)];
 const titles=t(["故事","研究","玩法","局限"],["Scene","Study","Play","Limits"],["物語","研究","遊び方","限界"]);
 open(`${btn("index-"+(i<5?0:i<9?1:2),I("back")+shelf())}<h2>${T(n.title)}</h2>
 <div class="switch topics">${titles.map((name,k)=>btn("detail-"+i+"-"+k,name,tab===k?"chosen":"")).join("")}</div>
 <p class="detail">${pages[tab]}</p>${tab===1?`<details><summary>${t("论文出处","Source","出典")}</summary><p class="ref">${n.ref.replaceAll("'","’")} <a target="_blank" rel="noopener" href="https://doi.org/${n.doi}">https://doi.org/${n.doi}</a></p></details>`:""}`)
}
const feelIcon=i=>I(["heart","chat","moon","flower"][i]);
const statsTitle=()=>t("恋人的状态","Partner’s feelings","恋人の状態");
function theoryStats(){if(!s.cfg.theory35)return "";const c=Psychology26.context(s);const desc={stability:t("相信关系能持续、共同未来可预期。","Confidence that the relationship can continue.","関係が続くという将来の見通し。"),trust:t("相信恋人愿意理解并回应需要。","Confidence in the partner’s care and responsiveness.","相手の気遣いと応答への信頼。"),load:t("当下需要处理的任务和压力。","Current demands on mental resources.","現在の認知的な負担。"),awareness:t("留意自身行为与体验的程度。","Noticing one’s own actions and experiences.","自分の行動や経験への気づき。"),clarity:t("对自己是谁、想要什么的清晰认识。","Clarity about oneself and one’s needs.","自分自身や望みについての明確さ。")};
const row=k=>`<div class="theory-metric"><div><strong>${contextLabel(k)}</strong><small>${desc[k]}</small></div><b>${c[k]}</b><div class="theory-meter"><i style="width:${c[k]}%"></i></div></div>`;
return `<div class="theory-panel">${row("stability")}<details><summary>${t("更多心理机制","More psychology","さらに心理メカニズム")}</summary>${["trust","load","awareness","clarity"].map(row).join("")}<p>${t("跨日经验：支持自主成长","Days of self-growth support","自己成長を支えた日")}: ${c.growthDays} · ${t("可靠依靠经验","Reliable dependence","安心して頼れた日")}: ${c.dependDays}</p><p class="fine">${t("这些是虚构人物的叙事状态，不是量表得分。","These fictional narrative states are not scale scores.","架空人物の物語上の指標であり、心理尺度の得点ではありません。")}</p></details></div>`;}
function stats(){
 open(`<h2>${statsTitle()}</h2>
 <div class="row namesLine"><b>${esc(s.cfg.name)}　♡　${esc(s.cfg.pname)}</b>${btn("rename",I("pen")+namePrompt())}</div>
 <div class="stack">${labels().map((v,i)=>btn("stat-"+i,`${feelIcon(i)}<span>${v}</span><span class="meter"><i style="width:${s.stats[i]}%"></i></span><b>${s.stats[i]}</b>${I("arrow")}`,"metric v"+i)).join("")}</div>
 ${theoryStats()}<p class="fine">${t("点一项查看趋势。数值仅用于游戏。","Tap a score for its trend. All values are fictional.","項目をタップして推移を確認。数値はゲーム用です。")}</p>`)
}
function trend(i){
 const points=[s.initial,...s.ledger.flatMap(e=>e.morning?[e.after,e.morning.after]:[e.after]),Game.snapshot(s)];
 const help=t(["当下觉得可以安心依靠恋人的程度。压力、互动和日常波动都可能改变它。","较长时间里，担心被拒绝或被抛下的程度。","较长时间里，对亲近或依赖伴侣感到不自在的程度。","到目前为止，对这段关系有多满意。"],["How safe it feels to rely on you now. Stress, interactions and daily fluctuations can shift it.","Longer-term concerns about rejection or abandonment.","Longer-term discomfort with closeness or dependence.","How satisfying the relationship feels so far."],["今、安心して頼れるか。負担ややりとり、日々の揺れによって変化する。","拒絶や見捨てられることへの持続的な不安。","親密さや相手を頼ることへの持続的な抵抗感。","これまでの関係にどの程度満足しているか。"]);
 open(`${btn("stats",I("back")+statsTitle())}<h2>${labels()[i]}　${s.stats[i]}</h2><p>${help[i]}</p>
 <section class="stat v${i}"><svg viewBox="0 0 205 46" role="img" aria-label="${labels()[i]}"><polyline points="${points.map((r,j)=>[2+j*200/(points.length-1),44-(i===3?r.satisfaction:r.partner[i])*.42].join(",")).join(" ")}"/></svg></section>
 <div class="row"><small>${nameDay(0)}</small><small>${nameDay()}</small></div>
 ${btn("read-"+[9,0,1,5][i],I("book")+shelf())}`)
}


function stamp(d){return [0,13,29].includes(d)&&ux.games[0]?.stars?`<span class="seal" style="border-color:${["#ef8068","#efbb55","#68bfb4","#73aadb","#ae92c9","#f4dfae"][ux.lamp.body]}">${["★","☾","✿","♥","≋","☁"][ux.lamp.motif]}</span>`:""}
function album(gifts=false){
 const score=Object.keys(ux.recap||{}).length;
 open(`<h2>${t("我们的第一个月","Our first month","最初の一か月")}</h2>
 <div class="row">${btn("album",I("cam")+t("相册","Album","アルバム")+" · "+score,gifts?"plain":"chip")}${btn("gifts",I("gift")+ux.found.length+" / 8",gifts?"chip":"plain")}</div>
 ${gifts?`<p>${t("在地图上走到有 ✦ 的地方，翻出旧回忆。","Visit places marked ✦ for memories.","地図の✦を訪れて思い出を集めよう。")}</p><div class="giftGrid">${RiverLife.gifts.map((g,i)=>ux.found.includes(i)?btn("gift-"+i,I(spots[i])+T(g.title),"chip"):`<span>${place()[i]} · ?</span>`).join("")}</div>`:
 `<div class="pages">${days.map((d,i)=>{
 const h=ux.recap[d];if(!h)return `<div class="empty">${dayNo(d)} ┄</div>`;
 return btn("page-"+d,`<div class="print img${i%4}">${stamp(d)}${portrait(0)}${!h.sick&&!h.alone?portrait(1):""}</div><b>${dayNo(d)}　${T(h.title)}</b>${h.sick?I("moon"):""}`,"polaroid")
 }).join("")}</div>`}`)
}
function page(d){const h=ux.recap[d];open(`${btn("album",I("back")+nameDay(d))}<h2>${T(h.title)}</h2>
 <div class="print big img${ix(d)%4}">${stamp(d)}${portrait(0)}${h.sick||h.alone?"":portrait(1)}</div>
 <p>${h.sick||h.alone?"":T(RiverLife.days[d].memory)}</p>
 <details><summary>${t("那天的对话","Our conversation","あの日の会話")}</summary><blockquote>${T(h.choice)}</blockquote><p>${T(h.text)}</p></details>${ux.notes[d]?`<p class="hand">${esc(ux.notes[d])}</p>`:""}${btn("read-"+h.ref,I("book")+T(RESEARCH[h.ref].title))}`)}
document.addEventListener("click",e=>{
 let b=e.target.closest("[data-a]");if(!b||b.disabled)return;
 const [a,v,w]=b.dataset.a.split("-"),i=Number(v);
 if(a!=="audio")Music.play("tap");
 if(a==="audio"){sound=Music.set(!sound);b.outerHTML=soundBtn();document.body.classList.toggle("music",sound)}
 if(a==="lang"){
 if(screen==="setup")["name","pname"].forEach((k,j)=>{if(config[k]===defaults()[j])config[k]=[["小杨","小谭"],["Xiao Yang","Xiao Tan"],["楊ちゃん","譚ちゃん"]][i][j]});
 l=i;write("riverLanguage",l);screen==="setup"?setup(false):home()}
 if(a==="home")home();
 if(a==="resume")resume();
 if(a==="setup")setup(true);
 if(a==="begin"){if(saved)open(`<h2>${t("开始新的故事？","Start a new story?","新しく始める？")}</h2><p>${t("会替换当前进度和相册，保留结局和成就印章。","Your current progress and album will be replaced. Your stamps will stay.","今のセーブとアルバムは上書きされます。スタンプは残ります。")}</p>${btn("confirm",t("开始新故事","New story","新しく始める"),"go")}`);else begin()}
 if(a==="confirm")begin();
 if(a==="look"){config.look=i;setup(false)}
 if(a==="set"){config[i?"pg":"g"]=+w;setup(false)}
 if(a==="map")stage("map");
 if(a==="explore"&&s.phase===0)stage("explore");
 if(a==="zoom")map.zoom();
 if(a==="walk"&&map)map.move(spot[ix()]);
 if(a==="close")panel.close();
 if(a==="skip")skipDialog("activitySkip");
 if(a==="activitySkip")completeActivity(v==="explain"?2:0);
 if(a==="requestSkip")finishRequest(v==="explain"?5:0);
 if(a==="answer")answer(i);
 if(a==="wake"&&ux.stage==="nightfall")stage("daybreak");
 if(a==="morning")enterMorning();
 if(a==="next")nextDay();
 if(a==="sleep")nextDay(v);
 if(a==="night")night();
 if(a==="date")invite(i);
 if(a==="marks")stampBook(i||0);
 if(a==="seal")sealDetail(i);
 if(a==="index")noteIndex(i||0);
 if(a==="credits")credits();
 if(a==="detail")readNote(i,+w);
 if(a==="stat")trend(i);
 if(a==="rename")rename();
 if(a==="namesDefault")defaults().forEach((x,r)=>$("#edit"+r).value=x);
 if(a==="continue")stage("talk");
 if(a==="recap"||a==="respond")flipStory(a==="respond");
 if(a==="askout")askout();
 if(a==="pillow")pillow();
 if(a==="diary")diary();
 if(a==="book")book();
 if(a==="how")how();
 if(a==="method")method();
 if(a==="dismiss"){ux.guide=false;save();$(".trainer")?.remove();$(".tipfocus")?.classList.remove("tipfocus")}
 if(a==="practice"){panel.close();ux.guide=true;save();showGuide()}

 if(a==="read")readNote(i);
 if(a==="stats")stats();
 if(a==="album"||a==="gifts")album(a==="gifts");
 if(a==="gift")gift(i);
 if(a==="shareMemory"&&s.phase===0&&["map","explore"].includes(ux.stage)&&!remote(s.day)&&!s.ledger.some(e=>e.mode===9&&e.day===s.day)){const en=apply([9,i,s.day,352]);save();open(`<h2>${t("共同的回忆","A shared memory","二人の思い出")}</h2><p>${t("你把这段回忆分享给恋人。对方也想起了当时的小事。","You share the memory. Your partner remembers a little detail too.","思い出を伝えると、恋人も当時の小さなことを思い出した。")}</p>${moodLine(en.delta)}${btn("close",t("继续","Continue","つづける"),"go")}`)}
 if(a==="page")page(i)
});
panel.addEventListener("click",e=>{if(e.target===panel&&(e.offsetX<0||e.offsetX>panel.clientWidth||e.offsetY<0||e.offsetY>panel.clientHeight))panel.close()});
home()
})();
