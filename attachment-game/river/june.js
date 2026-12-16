(()=>{
"use strict";
const $=q=>document.querySelector(q),app=$("#app"),panel=$("#panel"),key="river-30-days-v36";
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let saved=read(key),l=read("riverLanguage")??0,s,ux,turns=[],map,cleanup,config,screen,sound=false;
const esc=v=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const t=(...a)=>a[l],T=a=>esc((typeof a==="string"?a:a?.[l])?.replaceAll("'","’")).replace(/\{(p|me)\}/g,(_,k)=>esc(k==="p"?s?.cfg.pname:s?.cfg.name));
const labels=()=>t(["安全感","忧虑被弃","回避亲密","满意度"],["Security","Anxiety","Avoidance","Satisfaction"],["安心感","愛着不安","愛着回避","満足度"]);
const defaults=()=>t(["小杨","小谭"],["Xiao Yang","Xiao Tan"],["楊ちゃん","譚ちゃん"]);
const gameTitle=()=>t("我谈恋爱啦！","We’re Dating!","恋、はじめました！");
const ix=d=>d??s.day;
const dayNo=d=>String(ix(d)+1).padStart(2,"0"),nameDay=d=>t("第 "+dayNo(d)+" 天","Day "+dayNo(d),dayNo(d)+"日目");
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
function view(k,v){cleanup?.();cleanup=null;map?.stop();map=null;screen=k;panel.close();app.className=k;app.innerHTML=v;app.scrollTop=0;document.documentElement.lang=["zh-Hans","en","ja"][l];document.title=gameTitle();
 Music.scene(k==="activity"&&s?.plans[s.day]?.j===2?"listen":k.includes("finale")?"ending":k.includes("afterdark")?"evening":k.includes("rapid")?"quick":"day")
}
const trackName=()=>t("绕远十分钟","Ten Extra Minutes","遠回りの十分間");
const guideTitle=()=>t("新手指引","How to play","はじめてガイド");
const musicKey="river-music-v1";
function soundBtn(){
 const action=sound?t("暂停音乐","Pause music","音楽を一時停止"):t("播放音乐","Play music","音楽を再生");
 const label=action+" · "+trackName();
 return `<button class="round audio" data-a="audio" aria-pressed="${sound}" title="${label}" aria-label="${label}">${I("song")}<span>${sound?trackName():action}</span></button>`
}
function musicUI(active){
 sound=active;
 document.body.classList.toggle("music",active);
 const el=app.querySelector('[data-a="audio"]');
 if(el){const focus=el===document.activeElement;el.outerHTML=soundBtn();if(focus)app.querySelector('[data-a="audio"]').focus({preventScroll:true})}
}
document.addEventListener("musicblocked",()=>musicUI(false));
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
 [["First date","Record your first meaningful moment together."],["Understanding","Respond to a partner’s need."],["I hear you","Respond to three needs in one story."],["Good night","Write a journal entry before bed."],["Campus tour","Visit all eight places in one story."],["One month","Reach the ending."]],
 [["初めてのデート","二人の大切な時間を初めて記録する。"],["分かり合う","恋人の望みに応える。"],["聞こえたよ","一つの物語で三回望みに応える。"],["おやすみ","寝る前に日記を書く。"],["学内めぐり","一つの物語で八か所すべてを訪れる。"],["ひと月","結末を迎える。"]]);
function collect(state,u){
 const games=Object.values(u.games),done=state.phase===2;
 const won=[!!u.recap[0]||u.games[0]?.stars>0,games.some(g=>g.response?.matched),games.filter(g=>g.response?.matched===true||g.response?.matched===undefined&&g.response?.text&&g.response?.gain>0&&!g.response?.mismatch).length>=3,Object.keys(u.notes).length>0,u.found.length===8,done];
 const marks=sealIds(),n=marks.length;
 if(done)marks.push(state.ending);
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
  if($("#moment")||$("#task")){
    const head=$("header");head.outerHTML=header();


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
 ${btn("begin",t("开启第一个月","Begin our month","最初の一か月へ")+I("arrow"),"go")}</article></div>`);
 bindNames(config,"n",(r,value)=>$("#tag"+r).textContent=value);
 $("#traits").onchange=e=>config.q=+e.target.value
}


const unchanged=()=>t("恋人的状态没有变化","No change in your partner’s feelings","恋人の気持ちに変化なし");
function moodLine(delta){
 const parts=[...delta.partner,delta.satisfaction].map((v,i)=>v?`<span class="v${i}">${feelIcon(i)}${labels()[i]} <b class="count">${v>0?"+":"−"}${Math.abs(v)}</b></span>`:"").join("");
 return `<div class="moods" role="status">${parts||`<small>${unchanged()}</small>`}</div>`
}
const notesTitle=()=>t("恋爱心理学笔记","Love & psychology","恋愛心理学ノート");
const shelf=()=>t("研究笔记","Research notes","研究ノート");
function book(){
 open(`<h2>${notesTitle()}</h2>
 <div class="stack">${[
 ["how","play",guideTitle()],
 ["index","book",shelf()],
 ["method","heart",t("研究与游戏的区别","Research and fiction","研究とゲームの違い")],
 ["credits","album",t("关于游戏","About this game","ゲームについて")]
 ].map(([a,k,name])=>btn(a,I(k)+`<span>${name}</span>`+I("arrow"),"drawerItem")).join("")}</div>`)
}
const backToBook=()=>btn("book",I("back")+notesTitle());
function credits(){
 open(`${backToBook()}<h2>${t("我谈恋爱啦！","We’re Dating!","恋、はじめました！")}</h2>
 <p>${t("恋爱的第一个月，30 个日子，6 种结局。进度和日记自动保存在这个浏览器里。","One month, 30 playable days and six endings. Progress and notes stay in this browser.","最初の一か月を遊ぶ、6つの結末。進行と日記はこのブラウザに保存されます。")}</p><p class="trackCredit">${I("song")} ${t("原创配乐《绕远十分钟》","Original score “Ten Extra Minutes”","オリジナル曲「遠回りの十分間」")}</p>${credit()}<a class="past" href="spring35.html">${t("打开早期版本与旧存档","Previous game & saves","以前のバージョンとセーブ")}</a>`)
}
function noteIndex(k=0){
 const groups=[[0,1,2,3,4],[5,6,7,8],[9]];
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
function stats(){
 open(`<h2>${statsTitle()}</h2>
 <div class="row namesLine"><b>${esc(s.cfg.name)}　♡　${esc(s.cfg.pname)}</b>${btn("rename",I("pen")+namePrompt())}</div>
 <div class="stack">${labels().map((v,i)=>btn("stat-"+i,`${feelIcon(i)}<span>${v}</span><span class="meter"><i style="width:${s.stats[i]}%"></i></span><b>${s.stats[i]}</b>${I("arrow")}`,"metric v"+i)).join("")}</div>
 <p class="fine">${t("点一项查看趋势。数值仅用于游戏。","Tap a score for its trend. All values are fictional.","項目をタップして推移を確認。数値はゲーム用です。")}</p>`)
}
function trend(i){
 const points=[s.initial,...s.trace.map(e=>e.after),s.stats].map(x=>({partner:x.slice(0,3),satisfaction:x[3]}));
 const help=t(["当下觉得可以安心依靠恋人的程度。压力、互动和日常波动都可能改变它。","较长时间里，担心被拒绝或被抛下的程度。","较长时间里，对亲近或依赖伴侣感到不自在的程度。","到目前为止，对这段关系有多满意。"],["How safe it feels to rely on you now. Stress, interactions and daily fluctuations can shift it.","Longer-term concerns about rejection or abandonment.","Longer-term discomfort with closeness or dependence.","How satisfying the relationship feels so far."],["今、安心して頼れるか。負担ややりとり、日々の揺れによって変化する。","拒絶や見捨てられることへの持続的な不安。","親密さや相手を頼ることへの持続的な抵抗感。","これまでの関係にどの程度満足しているか。"]);
 open(`${btn("stats",I("back")+statsTitle())}<h2>${labels()[i]}　${s.stats[i]}</h2><p>${help[i]}</p>
 <section class="stat v${i}"><svg viewBox="0 0 205 46" role="img" aria-label="${labels()[i]}"><polyline points="${points.map((r,j)=>[2+j*200/(points.length-1),44-(i===3?r.satisfaction:r.partner[i])*.42].join(",")).join(" ")}"/></svg></section>
 <div class="row"><small>${nameDay(0)}</small><small>${nameDay()}</small></div>
 ${btn("read-"+[4,0,2,5][i],I("book")+shelf())}`)
}


const D=Detours,{L,phases}=D;
const units=LakeScripts;
const clean=x=>T(x);
function chapterTurn(){
 const d=s.day,j=Math.floor(d/10),type=D.style(s),high=s.stats[0]>=60;
 const title=[L("合照的另一半|The other half|写真のもう半分"),L("下一站，异地？|Next stop, distance?|次は遠距離？"),L("署名栏|The byline|署名欄")][j];
 const situation=[
 ["相册攒了十天。你们放大第一张合照，发现玻璃里还映着两个傻笑的人。|Ten days in. You zoom in on the first photo. Two grinning faces look back from a window.|十日目。最初の写真を拡大すると、窓にも笑っている二人がいた。","相册攒了十天。{p}发现你还没给那张合照点过喜欢。|Ten days in, {p} notices you never liked the first photo.|十日目。最初の写真にあなたの「いいね」がないと{p}が気づいた。","整理相册时，{p}把合照移回了私人文件夹。|Sorting photos, {p} moves the selfie to a private folder.|整理中、{p}が二人の写真を非公開に戻した。","{p}连发了三次合照，又一张张撤回。|{p} sends the selfie three times, unsending each copy.|{p}が写真を三度送っては取り消した。","相册更新停了。{p}问：“我们拍照时比平时还开心，奇怪吧？”|The album has gone quiet. “Isn’t it odd that we seem happier in the pictures?”|更新が止まった。「写真の中の方が楽しそうって、変だね」"],
 ["实习结果明天公布。{p}已经查好了两边的车次。|Results come tomorrow. {p} has checked trains both ways.|結果発表は明日。{p}はもう往復の時刻を調べていた。","实习结果明天公布。{p}问了两次：“如果我走了，你还会等我吗？”|Results tomorrow. For the second time, {p} asks, “Will you still be here if I go?”|明日結果が出る。「離れても待ってくれる？」二度目の質問だ。","{p}把每日视频的提醒删掉了。“换个城市，我也需要自己的节奏。”|{p} deletes the daily call reminder. “I need my own rhythm in a new city.”|毎日通話の予定を消した。「新しい街では自分のペースも大切にしたい」","{p}刚说想天天见，又说别约定太多，怕自己做不到。|{p} wants to see you daily, then worries about promising too much.|毎日会いたい。でも守れない約束は怖い、と{p}は言った。","想到实习可能把你们分开，{p}问：“隔着屏幕，吵架会不会更累？”|With distance looming, {p} asks, “Will fighting over a screen wear us out?”|離れて暮らすかもしれない。「画面越しのけんかって、もっと疲れるかな」"],
 ["投稿页面只差署名。{p}把键盘推到中间，眼里带着笑。|Only the byline is blank. Smiling, {p} slides the keyboard between you.|残るは署名だけ。{p}が笑ってキーボードを真ん中に置いた。","最后一页，{p}的名字打了又删。“以后你的照片里，还会有我吗？”|{p} keeps deleting a name. “Will I still be in your pictures next month?”|名前を打っては消す。「来月の写真にも、私はいる？」","{p}把单人照和合影分开。“我怕最后连自己想拍什么都忘了。”|{p} separates your portraits. “I don’t want to forget what I wanted to photograph.”|写真を二つに分けた。「自分の撮りたかったものを忘れそうで怖い」","{p}既舍不得合影，又不敢签下两个人的名字。|{p} holds onto the selfie, hesitant to put down both names.|写真は手放せない。でも二人の名前を書くのはためらっている。","离截稿只剩十分钟。{p}低声说：“要不要先谈谈我们还想不想继续？”|Ten minutes left. “Can we talk about whether we both want to keep going?”|締切まで十分。「この先も一緒にいたいか、話さない？」"]
 ][j][type];
 const question=high?L("“我想听你怎么想。”|“Tell me what you think.”|「気持ちを聞かせて」"):L("消息停在输入中，很久没动。|The typing dots hang there for a long time.|入力中の表示が長く続いた。");
 const sets=[
 ["a 我挺喜欢里面的我们，你呢？|I love us in that shot. You?|この二人、好きだな。君は？ / “尤其是你闭眼那半秒。”|“Especially that blink.”|「特に半目のところ」","v 我们各挑一张，一起选怎么放。|Let’s each choose one and decide together.|一枚ずつ選んで、一緒に決めよう。 / 你们各自选出了同一张。|Somehow you pick the same one.|二人とも同じ写真を選んだ。","y 你别纠结了，我来定。|Leave it. I’ll decide.|もういいよ。私が決める。 / {p}缩回了指着屏幕的手。|{p} pulls back from the screen.|画面を指した手が引っ込んだ。"],
 ["v 先约一次通话，再慢慢调整。|Let’s plan one call and adjust.|まず一回、電話してから調整しよう。 / “那就先试一天。”|“One day at a time.”|「じゃあ一日試してみよう」","a 去不去你做主，我都想认真谈下去。|It’s your decision. I want us to keep trying.|行くかは任せる。これからも向き合いたい。 / {p}长长地舒了一口气。|{p} takes a long breath.|長く息を吐いた。","x 想去就是没认真考虑过我。|If you want to go, you haven’t considered me.|行きたいなら、私のことは考えてないんだ。 / 你们各自看着一张不同的时刻表。|You stare at separate timetables.|別々の時刻表を見つめた。"],
 ["v 邀请你一起署名，也一起试试异地。|Let’s sign together and try long distance.|連名で出して、遠距離も試したい。 / “这次让我也想一想。”光标在等。|“Let me think, too.” The cursor blinks.|「少し考えさせて」カーソルが点滅する。","a 先留给我们。我想跟你继续走。|Keep it for us. I want to stay together.|二人だけの一枚にして、これからも一緒に歩きたい。 / {p}把两张车票压在相册里。|{p} tucks the tickets inside the album.|切符を二枚、そっと挟んだ。","b 先别给答案，再给彼此一点时间。|Let’s give each other a little time.|答えは急がず、少し時間を置こう。 / {p}合上电脑。“先把今晚聊完吧。”|“Let’s talk tonight first.”|「まずは今夜、話そう」","x 我想就走到这里。|I’d like to part here.|ここでお別れしたい。 / 你们把相册复制成两份。|You make two copies of the album.|アルバムを二部作った。"]
 ];
 return {type,mode:"turn",ref:0,title,body:L(situation).map((x,i)=>x+" "+question[i]),choices:sets[j].map(parseOption)}
}
function parseOption(x){const [choice,text]=x.slice(2).split(" / ");return {tag:x[0],choice:L(choice),text:L(text)}}
const pasts=[
 "还记得那天多走的十分钟吗？我那时就想，原来有人愿意等我。|Remember that ten-minute detour? I realised someone wanted to wait for me.|あの十分の遠回り、覚えてる？ 待ってくれる人がいるって思ったんだ。",
 "想起第一次下雨时，你把伞往我这边挪了半寸。|I remember you tilting the umbrella my way the first time it rained.|初めて雨に降られた日、傘を少しこっちに傾けてくれたね。",
 "记得我们一个说错话，另一个也跟着说错，最后一起笑了吗？|Remember when we both tripped over our words and laughed?|二人とも言い間違えて笑った日、覚えてる？"
].map(L);
const futures=[
 "想象下次我晚下课，你坐在窗边，一抬头就能看见我。|Picture next time my class runs late. You look up from a window seat and see me.|今度授業が長引いたら、窓辺から顔を上げると私がいるよ。",
 "以后忙完的一天，咱们一人洗碗，一人负责把走调的歌唱完。|Picture us after a long day. One washes up, one finishes the song off-key.|忙しい日の夜、片方は皿洗い、片方は音を外しても歌い切るの。",
 "想象有人来接站，手里举着纸牌，上面写着你的小名。|Imagine someone meeting your train with your nickname on a sign.|駅に迎えに来た人が、あだ名を書いた紙を掲げてるのを想像して。"
].map(L);
const nightMenu=[
 ["r","回忆被照顾的时刻|Recall feeling cared for|支えてもらった記憶","“我也想起来了。”{p}把一个很小的细节讲了两遍。|“I remember too.” {p} tells the same tiny detail twice.|「思い出した」小さなことを二度話してくれた。"],
 ["i","想象相互陪伴的以后|Imagine being there for each other|支え合う未来を想像","“等一下，我要给这个画面加点东西。”{p}说着说着笑了。|“Wait, I want to add something.” {p} starts laughing.|「待って、そこに一つ足したい」話しながら笑い出した。"],
 ["a","我今天也有点怕被丢下，想听听你的心情。|I felt afraid of being left today. How was it for you?|今日は置いていかれそうで怖かった。そっちは？","“听你这么说，我也敢说害怕了。”|“Hearing that, I can say I’m scared too.”|「そう聞くと、私も怖いって言える」"],
 ["v","我想静一会儿。明早醒来给你留言。|I need some quiet. I’ll write in the morning.|少し一人になりたい。朝、連絡するね。","“好，明早见。”你们把手机放到了枕边。|“See you in the morning.” Both phones rest by the pillows.|「うん、また朝に」スマホを枕元に置いた。"],
 ["x","我不安。你得再保证一次不会离开。|I’m scared. Promise again you’ll never leave.|不安だから、離れないってもう一度約束して。","“我想让你放心，但好像怎么保证都不够。”|“I want to reassure you, but no promise seems enough.”|「安心してほしいけど、何度約束しても足りない気がする」"],
 ["y","我不想说了，直接挂断。|I’m done talking. Hang up.|もう話したくない。電話を切る。","{p}把没讲完的半句话留在了输入框。|Half a sentence stays in the text box.|言いかけた一言が入力欄に残った。"]
].map(([tag,a,b])=>({tag,choice:L(a),text:L(b)}));


const chapter=()=>T(phases[Math.floor(s.day/10)]);
const endTen=()=>s.day%10===9, date=()=>s.plans[s.day],me=()=>esc(s.cfg.name),lover=()=>esc(s.cfg.pname);
const signed=v=>v>0?"+"+v:v<0?"−"+Math.abs(v):"±0";
const change=a=>moodLine({partner:a.slice(0,3),satisfaction:a[3]});
const next=(a,label)=>btn(a,label+I("arrow"),"go");
function save(){
 collect(s,ux);saved={s,ux};
 if(!write(key,saved))app.classList.add("unsaved")
}
function stage(to){ux.stage=to;save();render()}
function resume(){({s,ux}=saved);render()}
function begin(){
 const c={...config};["name","pname"].forEach((k,i)=>c[k]=c[k].trim()||defaults()[i]);
 s=D.start(c);ux={at:5,games:{},notes:{},found:[],recap:{},tutorial:0};stage("guide")
}
function render(){
 ({guide:()=>guide(ux.tutorial),morning,world:story,map:campus,activity:activity,refuse,story,night,sleep,result,letter:()=>letter(ux.page),report:()=>report(s.reports.at(-1),true),ending:endScene})[ux.stage]()
}
function sheet(html,cls=""){
 const nightime=["night","letter","sleep","report"].includes(ux.stage)||["night","letter"].includes(ux.last?.kind)&&ux.stage==="result";
 view("june "+cls+(nightime?" afterdark":""),header()+`<section class="spread"><div class="vignette"><b>0${1+Math.floor(s.day/10)}　${chapter()}</b><div class="duet">${portrait(0)}${portrait(1)}</div></div><article class="paper36">${html}</article></section>`)
}
const explain=()=>[
 [I("cam"),t("先约个会吧","Ask them out","まずはお誘い"),t("每天早上挑一件想一起做的事。约好了，点地图上的目的地去见面。对方也有想独处的日子。","Each morning pick a date. Tap your destination to meet up. Some days your partner may need time alone.","朝はデートに誘ってみよう。約束できたら地図の行き先をタップ。一人になりたい日もあるよ。")],
 [I("chat"),t("听听对方需要什么","Listen for a need","何を望んでいるかな"),t("听到请求时，准备好再开始计时，也可以选择不限时。晚上回想今天，和恋人说说你的感受。","Read the request before starting the clock, or play untimed. At night, reflect and share how you felt.","お願いを読んでからタイマーを開始。時間制限なしでも遊べます。夜は一日を振り返って話そう。")],
 [I("heart"),t("看看恋人的心情","Check in","恋人の気持ち"),t("点左上角的心查看恋人的安全感和满意度。每五天回顾一次忧虑被弃和回避亲密。每十天，恋人会发来一封短信。","Tap the heart for security and satisfaction. Every five days, check longer-term anxiety and avoidance. Every ten days a message arrives.","左上のハートで安心感と満足度を確認。五日ごとに不安と回避を振り返り、十日ごとにメッセージが届きます。")]
];
function guide(i){const [pic,title,text]=explain()[i];sheet(`<div class="guideLabel"><b>${I("book")} ${guideTitle()}</b><span>${i+1} / 3</span></div><h2>${pic} ${title}</h2><p>${text}</p><div class="row">${i<2?btn("go-morning",t("跳过","Skip","スキップ")):""}${next(i<2?"guide":"go-morning",i<2?t("下一步","Next","次へ"):t("第一天，起床！","Wake up on day one","最初の朝へ"))}</div>`,"learn")}
function how(){open(backToBook()+`<h2 class="guideIndex">${guideTitle()}</h2>`+explain().map(([pic,title,body])=>`<h3>${pic} ${title}</h3><p>${body}</p>`).join(""))}
function method(){
 open(backToBook()+`<h2>${t("从研究到游戏","From research to play","研究からゲームへ")}</h2><p>${t("安全感会随情境改变。游戏让初始依恋焦虑和回避影响波动大小，让此刻的安全感缓冲冲突、放大相互支持的体验。","Security fluctuates. Here initial anxiety and avoidance change the size of fluctuations, and current security softens conflict and amplifies support.","安心感は揺れ動きます。ゲームでは初期の不安と回避が振れ幅を変え、今の安心感が衝突を和らげ、支え合いの効果を高めます。")}</p><p>${t("每五天统计安全感净变化，根据互动涉及自信与接纳、可靠与自主的比重，结合这些体验的好坏调整两个特质。每十天的关键情节和来信都取决于这段关系的走向。","Every five days the net shift in security is weighted by experiences of acceptance versus reliable support. Each trait also tracks the quality of those experiences. Turning points and letters reflect your relationship.","五日間の安心感の変化を、受容と頼れる経験の比重で分け、経験の質も合わせて二つの特性に反映。節目の出来事と手紙は関係の推移で変わります。")}</p><p>${t("计时、分值、五天周期、环境和结局都是创作设定。笔记中的研究结果不等同于现实中的因果预测，也不能据此判断自己或伴侣的依恋类型。","Timers, scores, cycles, context and endings are fictional. Research findings neither predict individual outcomes nor diagnose attachment.","制限時間、点数、周期、環境、結末は創作です。研究結果から個人の未来や愛着タイプは判断できません。")}</p>`+btn("index",shelf()))
}
const outings=[
 ["film",7,0,"校园电影|Campus cinema|学内上映会","电影散场，借海报墙拍张纪念照。|Take a souvenir photo by the film poster.|映画の後はポスター前で記念撮影。"],
 ["gift",0,11,"逛街淘书|Go book shopping|街で本探し","在街角的旧书店，帮忙整理一摞书。|Help sort books at a secondhand shop.|街角の古本屋で本の整理を手伝おう。"],
 ["food",2,6,"一起吃饭|Share a meal|一緒にご飯","猜猜食堂循环播放的旋律。|Can you play the tune on repeat in the dining hall?|学食で流れているあの曲、弾けるかな。"],
 ["tea",1,1,"喝奶茶|Get bubble tea|お茶しよう","店员把调饮台让给了你们。|The barista offers you the counter.|今日は二人が一日店員。"],
 ["bridge",6,2,"沿河散步|Walk by the river|川辺を散歩","石桥上起风了。|The wind picks up on the bridge.|石橋の上に風が吹く。"],
 ["book",5,26,"户外自习|Study outside|外で自習","复习十分钟，拍猫半小时。|Ten minutes studying. Thirty photographing cats.|勉強十分、猫の撮影三十分。"]
].map(([icon,goal,game,name,note])=>({icon,goal,game,name:L(name),note:L(note)}));
const outing=()=>outings[date().j];
function morning(){
 const intro=s.day===0?t("昨天，你们绕了十分钟远路去买奶茶。回来的路上，终于把“下次一起”说成了“我们交往吧”。","Yesterday you walked ten extra minutes for tea. On the way back “next time” turned into “let’s date”.","昨日、お茶を買いに十分遠回りした帰り道。「また今度」が「付き合おう」に変わった。"):s.day===10?t("相册的第二页空着。这个学期，除了合照，还想留下什么？","A blank album page. What else would you save from this term?","アルバムの二枚目は白紙。今学期、写真のほかに何を残そう。"):s.day===20?t("手机震了一下。今天实习结果就要公布了。","The phone buzzes. Internship results are due today.","スマホが震えた。今日はインターンの結果発表だ。"):"";
 sheet(`<small>07:40 · ${nameDay()}</small><h2>${t("早安，","Morning, ","おはよう、")}${me()}</h2>${intro?`<p>${intro}</p>`:""}${ux.dawn?`<div class="wake">${T(ux.dawn.topic)}${change(ux.dawn.change)}</div>`:""}<h3>${t("今天想约我去哪儿？","What shall we do today?","今日は何する？")}</h3><div class="outings">${outings.map((o,i)=>btn("invite-"+i,I(o.icon)+T(o.name),"outing")).join("")}</div>`,"morning")
}
function invite(j){
 s.closed=s.weather[s.day]===0;const p=D.plan(s,j);
 ux.goal=p.ok?"map":"refuse";stage(s.weather[s.day]!=null?"world":ux.goal)
}
function refuse(){
 const why=t(["今天脑袋开了太多窗口，想先关几个。","想留一点自己的时间。晚点聊好吗？","今天有事走不开。我们晚点联系？","今天先不出门啦，咱俩线上聊？"],["Too many tabs open in my head. Can I close a few?","I need time to myself. Talk later?","I’m tied up. Can we talk later?","Staying in today. Let’s talk online?"],["頭の中のタブを少し閉じたい。","一人の時間がほしい。後で話そう？","今日は用事があって。後でいい？","今日は出かけずに、後でオンラインで話そう？"])[date().why];
 sheet(`<small>${lover()} · ${T(outing().name)}</small><h2>${t("今天先改约吧","A rain check","また今度にしよう")}</h2><p>${why}</p>${choices(cancelOpts,"rain")}`)
}
const cancelOpts=[
 "v 行，晚点有空再联系。|Sure. Talk when you’re free.|うん、時間ができたらね。 / “好。我忙完找你。”|“Okay. I’ll call you.”|「うん、落ち着いたら連絡するね」",
 "a 我有点失落，不过谢谢你告诉我。|I’m disappointed, but thanks for telling me.|残念だけど、教えてくれてありがとう。 / “我也想见你。”|“I miss you too.”|「私も会いたいよ」",
 "x 你是不是不想见我？|Do you even want to see me?|もう会いたくないの？ / “又要解释一遍吗？”|“Do I have to explain again?”|「また説明しないとだめ？」"
].map(parseOption);
function campus(){
 const o=outing(),goal=o.goal;
 view("campus",`<div id="world"><canvas></canvas><div class="pins"></div></div>${header()}<div class="tools">${icon("zoom","zoom",t("缩放地图","Zoom","拡大"))}${btn("album",I("gift")+ux.found.length+"/8","mini")}</div><div class="ping"><div class="avatar">${portrait(1)}</div><div><strong>${lover()} · ${T(o.name)}</strong><p>${t("好呀！我在","Yes! Meet me at ","いいよ！")}${place()[goal]}${t("等你。","!","で待ってるね。")}</p></div>${btn("walk",t("出发","Go","出発")+I("arrow"),"go")}</div>`);
 map=RiverMap($("#world"),{...s.cfg,goal,start:ux.at,icons:spots.map(I),label:place(),found:ux.found,alone:false,blocked:()=>panel.open,visit:i=>{
 ux.at=i;if(!ux.found.includes(i))ux.found.push(i);
 if(i===goal)stage("activity");else{save();open(`<h2>${I(spots[i])} ${place()[i]}</h2><p>${t("盖下足迹","Places visited","訪れた場所")}　${ux.found.length}/8</p>`+btn("close",t("继续走","Keep walking","散策を続ける"),"go"))}
 }})
}
function activity(){
 const o=outing(),day=o.game,fn=day===0?RiverCraft:[6,26].includes(day)?RiverExtra:RiverPlay;
 view("activity",`${header()}<div class="frame"><section class="sheet arcade"><div class="ticket"><b>${I(o.icon)}${T(o.name)}</b>${btn("skip",t("轻松约会","Just hang out","のんびり過ごす"))}</div><p class="activity-purpose">${T(o.note)}</p><div id="task"></div></section></div>`);
 cleanup=fn($("#task"),{...s.cfg,day,l,me:s.cfg.name,partner:s.cfg.pname,done:({stars=2})=>dateDone(stars),lamp:{body:0,motif:0},play:k=>Music.play(k),sound:()=>sound})
}
const dateLines=[
 ["片尾的灯亮了。你们还在认真等一部纪录片的彩蛋。|Lights on. You’re still waiting for a documentary’s post-credit scene.|照明がついた。ドキュメンタリーのおまけ映像を待つ二人。","散场后你们给路边的猫配了一整段旁白。|You narrate a street cat’s life on the walk home.|帰り道、猫にナレーションを付けた。","椅子太软，谁也没看懂中间二十分钟。|Blame the seats. Neither of you saw the middle twenty minutes.|椅子が快適すぎて真ん中の二十分が抜けている。"],
 ["两个人同时伸手拿同一本书。最后决定合租。|You reach for the same book and agree on joint custody.|同じ本に手が伸びて、交代で読むことに。","书里夹了张旧车票。你们开始猜它的终点。|An old ticket falls out. You guess its destination.|古い切符を見つけて、行き先を当てっこした。","为了免邮，你们走了三公里。|You walk three kilometres to save on delivery.|送料を浮かせようと三キロ歩いた。"],
 ["最后一只饺子被礼让了六次，终于凉了。|Six polite offers later the last dumpling is cold.|最後の餃子を六回譲り合ったら冷めた。","阿姨多给了一勺。“你俩复习费脑。”|“Studying takes fuel.” The cook adds a scoop.|「勉強には栄養よ」一さじおまけしてくれた。","你们给食堂的汤打分。满分十分，水分十一分。|Soup of the day gets eleven out of ten for water content.|スープの水分量は十点満点の十一点。"],
 ["一杯写着少糖，另一杯写着少生气。|One cup says less sugar. The other says less stress.|片方は甘さ控えめ、もう片方はイライラ控えめ。","你们排队太久，背会了整张菜单。|By the front of the queue you know the menu by heart.|並んでいる間にメニューを暗記した。","就为一粒珍珠，你们研究了五分钟吸管角度。|Five minutes finding the right straw angle for one pearl.|最後の一粒を求めてストローの角度を五分研究。"],
 ["你们越走越慢，路灯一盏盏地赶上来。|You slow to let the streetlights catch up.|歩みを緩めると街灯が一つずつ追いついた。","一只小狗加入散步，走了半圈才发现带错了人。|A dog walks you halfway before noticing it has the wrong humans.|犬が半周してから飼い主の違いに気づいた。","今天也同意了绕远路的提案。全票通过。|The motion to take the long way passes unanimously.|本日の遠回り案も全員一致で可決。"],
 ["猫把尾巴压在重点上。明天就考这里吧。|The cat marks a passage with its tail. Likely exam material.|しっぽで示された箇所はきっと試験に出る。","你们轮流给猫讲题。猫没有提出反对意见。|You tutor the cat in shifts. No objections raised.|交代で猫に解説。異議なし。","复习搭子翻了个身，又睡了。|Your study buddy rolls over and goes back to sleep.|勉強仲間の猫は寝返りを打ってまた眠った。"]
];
function dateDone(n){
 if(ux.stage!=="activity")return;
 const p=date(),o=outing();ux.games[s.day]={stars:n};
 if(n&&[0,5].includes(p.j))s.photos++;
 const row=D.act(s,"date",n>=2?"k":"b",o.name,o.name,L(dateLines[p.j][p.variant]),0,{repeat:p.repeat});
 row.stars=n;showRow(row,"story")
}



const leaving=()=>s.day===29&&s.turns.at(-1)?.tag==="x";
const goodbyes=[
 "a 谢谢你认真喜欢过我。|Thank you for caring about me.|大切にしてくれてありがとう。 / “这一个月，我会记得的。”|“I’ll remember this month.”|「この一か月、覚えてるよ」",
 "v 我们都不用急着说再见。|We don’t have to rush our goodbye.|お別れの言葉は、急がなくていいよ。 / “嗯，我想再坐一会儿。”|“I’d like to sit here a little longer.”|「うん、もう少し座っていたい」",
 "y 不再解释，收好手机。|Put the phone away without a word.|何も言わずにスマホをしまう。 / 还有几句话停在输入框里。|A few words remain unsent.|送れなかった言葉が残った。"
].map(parseOption);
const farewells=[
 "a 那些开心的日子，对我也很重要。|The good days mattered to me too.|楽しかった日々は、私にも大切だよ。 / “嗯。那我就好好记住它们。”|“I’ll keep those memories close.”|「うん。大切に覚えておくね」",
 "v 我尊重你的感受。照顾好自己。|I hear you. Take care of yourself.|気持ち、受け取ったよ。元気でね。 / “你也是。”|“You too.”|「そっちもね」",
 "y 到这里就好。|Let’s leave it here.|もうここまでにしよう。 / 对话慢慢安静下来。|The chat goes quiet.|静かに会話が終わった。"
].map(parseOption);
const kindReplies=[
 "a 那我们轮流说，不急着给建议。|Let’s take turns and hold off on advice.|交代で話そう。すぐに助言しなくていいよね。 / “成交。下次换我听你讲。”|“Deal. I’ll listen next time.”|「うん。今度は私が聞く番ね」",
 "a 忙起来我会先告诉你，大概几点能回来。|I’ll tell you when I expect to be free.|忙しい時は、何時ごろ戻れるか伝えるね。 / “那我就不用一直盯着屏幕了。”|“Then I can stop checking my phone.”|「それならずっと画面を見てなくて済むね」",
 "v 以后帮忙前我会先问，决定权留给你。|I’ll ask before helping. You decide.|手伝う前に聞くね。決めるのは君だよ。 / “嗯。需要的时候我会开口。”|“I’ll ask when I need you.”|「うん。必要な時は頼むね」",
 "v 好，我会问一声，也给你留点时间。|I’ll check in and leave you some room.|声をかけて、少し待つね。 / “慢一点就好。”|“Slow is good.”|「ゆっくりがいいね」",
 "v 好，暂停前先约好什么时候再聊。|We’ll pick a time to come back before we pause.|休む前に、また話す時間を決めよう。 / “这样我就不会以为你走了。”|“Then I won’t think you’ve gone.”|「それなら、もう戻らないのかと心配せずに済む」",
 "a 那就从晚安开始吧。忙也发个小月亮。|Start with goodnight. Even a little moon will do.|まずおやすみから。忙しい時は月の絵文字でも。 / “今晚的先给你。☽”|“Here’s tonight’s. ☽”|「今夜の分、送るね。☽」"
].map(parseOption);



const choices=(list,k)=>`<div class="stack">${list.map((o,i)=>btn(k+"-"+i,T(o.choice),"bubble")).join("")}</div>`;
const today=()=>ux.stage==="world"?units["w"+s.weather[s.day]]:endTen()?chapterTurn():units[s.day+1];
function story(){
 const o=today(),w=ux.stage==="world",q=o.mode==="q",sup=o.mode==="support";
 const attention=o.ref===1&&s.stats[2]>=55;
 const detail=attention?(s.pressure>=38?t("事情一多，那一眼就总在脑海里打转。","With so much to juggle, that look keeps coming back.","忙しいほど、あの表情が頭から離れない。"):t("留意到表情后，很快又把注意力转开了。","A glance, then attention shifts away.","表情に気づいてすぐ、視線をそらした。")):o.ref===3&&s.clarity>0?t("“等一下，我好像知道自己在意什么了。”","“Wait, I think I know what matters to me.”","「待って、何が気になるのか分かったかも」"):"";
 const intro=w?t("早晨 · 校园消息","Morning · Campus news","朝・学内ニュース"):endTen()?t("章节转折","Turning point","節目"):date().ok?t("约会之后","After your date","デートのあと"):t("晚些时候，重新联系","Catching up later","その後、連絡を取り合って");
 const options=q?`<div id="moment" class="stack">${btn("clock-1",I("play")+t("准备好了 · 8 秒回应","Ready · 8 seconds","準備完了・8秒で返す"),"go")}${btn("clock-0",t("慢慢想 · 不限时","No time limit","時間制限なし"))}</div>`:sup?`<div class="assist"><output>${T(o.choices[0].choice)}</output><input id="help" aria-label="${t("帮忙方式","Help","手伝い方")}" type="range" min="0" max="2" step="1" value="0"><div class="row">${I("gift")}${I("gift")+I("gift")}${I("gift").repeat(3)}</div>${btn("assist",t("就这样帮忙","Offer this help","この方法にする"),"go")}</div>`:choices(o.choices,"pick");
 sheet(`<small>${intro}</small><h2>${T(o.title)}</h2><p>${T(o.body)}</p>${detail?"<p class='fine'>"+detail+"</p>":""}${options}`,w?"news":q?"rapid":"talk");
 if(sup)$("#help").oninput=e=>{$("output").textContent=o.choices[+e.target.value].choice[l];$("#help").setAttribute("aria-valuetext",$("output").textContent)}
}
function clock(timed){
 const u=today(),indices=[0,1,2];
 for(let i=2;i>0;i--){const j=Math.floor(D.rand(s)*(i+1));[indices[i],indices[j]]=[indices[j],indices[i]]}
 const root=$("#moment");root.innerHTML=(timed?'<progress max="8000" value="8000"></progress>':"")+indices.map(i=>btn("fast-"+i,T(u.choices[i].choice),"bubble")).join("");
 ux.timed=timed;
 if(!timed)return;
 let prev=performance.now(),left=8000;
 const timer=setInterval(()=>{
 const now=performance.now(),elapsed=now-prev;prev=now;
 if(document.hidden||panel.open)return;
 left-=elapsed;root.querySelector("progress").value=Math.max(0,left);
 if(left<=0)choose(-1)
 },40);cleanup=()=>clearInterval(timer)
}
function choose(i){
 const u=today(),w=ux.stage==="world",q=u.mode==="q",turn=u.mode==="turn";
 const o=u.choices[i]||parseOption("u 没能及时接话|No reply in time|返事が間に合わなかった / “你还在吗？”隔了一会儿，屏幕暗了。|“Still there?” The screen dims.|「まだいる？」しばらくして画面が消えた。");
 const options={style:u.type,fast:q&&i===0&&ux.timed};
 let txt=o.text;
 if(w){
 const k=s.weather[s.day];options.stress=[0,1,8].includes(k)?15:7;
 if([3,4,5].includes(k))s.stability=Math.max(0,Math.min(100,s.stability+(k===3?4:-4)));
 if([6,7,9].includes(k))s.carry=Math.sign("av".includes(o.tag)?1:-1)*(D.rand(s)<.5?3:1)
 }
 if(o.tag==="m"&&s.stats[2]>=55)txt=L("“还是得中途停下来。我知道你想帮忙，可现在更怕做不完了。”|“I still have to stop halfway. I know you’re helping, but now I’m even more worried I won’t finish.”|「結局、手を止めなきゃ。気持ちはうれしいけど、間に合うか余計に不安になった」");
 if(!w&&[0,5,11,23].includes(s.day)&&"av".includes(o.tag))s.photos++;
 if(q)(ux.games[s.day]??={}).response={matched:i===0};
 const row=D.act(s,w?"world":q?"quick":turn?"turn":"story",o.tag,u.title,o.choice,txt,u.ref,options);
 if(!w)ux.recap[s.day]=row.topic;
 showRow(row,w?ux.goal:"night")
}
function showRow(row,after){
 ux.last=row;ux.after=after;stage("result")
}
const nightly=L("晚安之前|Before sleep|おやすみの前に");
function result(){
 const e=ux.last,failed=e.kind==="quick"&&"xyu".includes(e.tag);
 const b=s.blocks.at(-1),settle=b?.day===s.day&&["night","letter"].includes(e.kind);
 const buttons={map:t("查看邀约回复","Check invitation","返事を見る"),refuse:t("查看邀约回复","Check invitation","返事を見る"),story:t("看看后续","Later today","その後"),night:t("晚上 · 聊聊今天","Evening chat","夜の会話へ"),sleep:t("准备睡觉","Wind down","就寝前へ"),letter:t("读一条新短信","New message","新着メッセージ"),report:t("翻开十日小结","Ten-day report","十日間の記録")};
 const tag=e.fast?t("及时回应","In time","間に合った"):e.kind==="date"&&e.stars?"★".repeat(e.stars):lover();
 sheet(`<small>${tag} · ${T(e.topic)}</small><blockquote>${T(e.choice)}</blockquote><p>${T(e.text)}</p><div class="inkdelta"><small>${statsTitle()}</small>${change(e.change)}${settle?`<small>${t("五天回顾","Five-day check","五日間の振り返り")}</small>${change(b.change)}${blockView(b)}`:""}</div>${failed?btn("repair",t("等等，我想再听你说说。","Wait, I’d like to listen.","待って、もう少し聞かせて。"),"bubble"):""}<div class="row">${icon("read-"+e.ref,"book",shelf())}${next("go-"+ux.after,buttons[ux.after])}</div>`,"feedback")
}
function repair(){
 const o=parseOption("a 刚才没接上你的话。愿意再说一次吗？|I missed that. Want to tell me again?|さっきはごめん。もう一度聞いてもいい？ / “嗯。让我慢慢说。”这次你一直听到了最后。|“Okay. Give me a moment.” This time you stay to the end.|「うん、ゆっくり話すね」今度は最後まで聞いた。");
 showRow(D.act(s,"repair",o.tag,ux.last.topic,o.choice,o.text,0,{gain:2,like:1}),"night")
}
function night(){
 if(leaving())return sheet(`<small>22:30 · ${lover()}</small><h2>${t("最后，想对你说","Before we go","最後に伝えたいこと")}</h2><p>${t("两个人都没起身。还有什么话，想在今晚说完？","Neither of you gets up. What would you like to say tonight?","どちらも立ち上がらない。今夜、何を伝えたい？")}</p>${choices(goodbyes,"night")}`,"reflect");
 const e=ux.last;
 sheet(`<small>${I("moon")} 22:30</small><h2>${T(nightly)}</h2><p>${T(e.topic)}　${T(e.text)}</p><div class="stack">${btn("chat-0",I("album")+t("回忆或想象","Remember or imagine","思い出と未来"),"bubble")}${btn("chat-1",I("heart")+t("说说我的感受","Share how I feel","気持ちを伝える"),"bubble")}${btn("chat-2",I("moon")+t("说声晚安","Say goodnight","おやすみを言う"),"bubble")}</div>`,"reflect")
}
function chat(i){
 const list=[[0,1],[2,4],[3,5]][i];
 const preview=k=>k<2?T([pasts,futures][k][s.day%3]):T(nightMenu[k].choice);
 sheet(`<small>22:45 · ${me()}</small><h2>${t("想怎么说？","What will you say?","どう伝える？")}</h2><div class="stack">${list.map(k=>btn("night-"+k,preview(k),"bubble")).join("")}</div>${btn("go-night",I("back")+t("想想别的","Go back","戻る"))}`,"reflect")
}
function sendNight(i){
 const o=leaving()?goodbyes[i]:nightMenu[i],decline=!leaving()&&i<2&&D.rand(s)<(s.pressure>48||s.stats[0]<35?.45:.09);
 const choice=!leaving()&&i<2?[pasts,futures][i][s.day%3]:o.choice;
 const text=decline?L("“今晚脑子装不下了，改天再一起想吧。”|“My head is full. Can we try another night?”|「今日はもう頭がいっぱい。また今度にしよう」"):o.text;
 const e=D.act(s,"night",o.tag,nightly,choice,text,!leaving()&&i<2?4:0,{private:decline});
 if(endTen()){s.letter=D.feel(s);ux.page="letter"}else D.check(s);
 showRow(e,endTen()?"letter":"sleep")
}
function sendReply(i){
 const r=s.letter,o=replyChoices(r)[i],row=D.act(s,"letter",o.tag,phases[Math.floor(s.day/10)],o.choice,o.text,0);
 r.reply=o.tag;r.replyText=o.choice;D.check(s);r.after=s.stats.slice();s.reports.push(r);
 showRow(row,"report")
}
function sleep(){
 const a=s.trace.find(e=>e.day===s.day).before;
 sheet(`<small>23:30 · ${nameDay()}</small><h2>${t("今天就到这里","That’s today","今日はここまで")}</h2><p>${t("一整天下来","Over the whole day","今日一日の変化")}</p>${change(D.delta(a,s.stats))}<label class="diary36">${I("pen")} ${t("写一句日记（可选）","Journal (optional)","ひとこと日記（任意）")}<textarea rows="2" maxlength="250">${esc(ux.notes[s.day])}</textarea></label>${next("advance",t("睡觉，迎来明天","Sleep until tomorrow","寝て明日へ"))}`,"rest");
 $("textarea").oninput=e=>{ux.notes[s.day]=e.target.value;if(!ux.notes[s.day].trim())delete ux.notes[s.day];save()}
}
function advance(){
 if(s.day===29){s.ending=D.ending(s);s.phase=2;return stage("ending")}
 s.day++;ux.dawn=D.dawn(s);ux.last=null;stage("morning")
}
function album(){
 open(`<h2>${I("album")} ${t("绕远路","Detours","遠回り")}</h2><div class="stack">${s.reports.map((r,i)=>btn("report-"+i,I("chat")+chapterName(r)+I("arrow"),"drawerItem")).join("")}</div><div class="days36">${Array.from({length:s.day+1},(_,i)=>btn("day-"+i,dayNo(i),"plain")).join("")}</div><p>${I("gift")} ${ux.found.map(i=>place()[i]).join(" · ")}　${ux.found.length}/8</p>`+btn("marks",marksTitle()))
}
function journal(i){
 open(btn("album",I("back")+nameDay(i))+`<h2>${T(ux.recap[i]||phases[Math.floor(i/10)])}</h2><p>${esc(ux.notes[i])}</p>`+s.trace.filter(x=>x.day===i).map(x=>x.kind==="block"?blockView(x):`<details><summary>${T(x.topic)}</summary>${x.choice?`<p>${T(x.choice)}<br>${T(x.text)}</p>`:""}${change(x.change)}</details>`).join(""))
}



function thoughtFor(e,fallback){
 const good=e.change[0]>0,bad=e.change[0]<0;
 if(e.kind==="quick"){
  const wishes={
   1:L("听我吐槽|to vent|愚痴を聞いてほしかった"),
   3:L("先关掉消息|to mute the chat|通知を切りたかった"),
   7:L("提醒时间|a time cue|残り時間を教えてほしかった"),
   10:L("一个人拍照|time alone with my camera|一人で撮りたかった"),
   13:L("只看错字|a check for typos only|誤字だけ見てほしかった"),
   16:L("听一句具体的肯定|a specific word of encouragement|具体的に励ましてほしかった"),
   21:L("先查邮件|to check the email first|まずメールを確認したかった"),
   24:L("安静一首歌的时间|one quiet song|一曲分だけ静かにしたかった"),
   27:L("把那句话留给我们|to keep that line between us|あの一言を二人だけの秘密にしたかった")
  };
  const need=T(wishes[e.day]);
  if(e.tag==="u")return t("那阵沉默里，我不知道你还在不在。后来再开口，就有点犹豫。","In the silence I couldn’t tell if you were still there. I hesitated to ask again.","沈黙の間、まだそこにいるのか分からなかった。次は少し頼みにくくなった。");
  return t("那天我的愿望很小，就是“"+need+"”。","That day I wanted "+need+". ","あの日は"+need+"。")+(bad?t("我没觉得你听懂了。下次遇到难处，我可能会先想想能不能自己扛。","I didn’t feel heard. Next time I might try to manage alone first.","伝わらなかった気がした。次は一人で何とかしようと思うかも。"):e.fast?t("你一下就懂了。原来我可以直接告诉你我需要什么。","You got it right away. It felt safe to say what I needed.","すぐ分かってくれた。望みをそのまま言ってもいいんだね。"):t("你认真听了，我才敢放心开口。","You listened. I could ask without worrying.","聞いてくれて、安心して頼めた。"))
 }
 if(e.kind==="rain")return bad?t("有事去不了的时候，我还得证明自己想见你。以后我会有点怕说不。","I had to prove I still wanted to see you. It makes saying no harder.","会いたい気持ちまで証明しないといけない気がして、断るのが怖くなった。"):t("没能赴约，你还是愿意听我说。原来我可以说不，明天也还能见你。","I could turn down a plan and still look forward to seeing you.","断っても聞いてくれた。明日また会えると思えた。");
 if(e.kind==="night"&&e.day===29&&leaving())return bad?t("最后那阵沉默让我有点难过。","That last silence hurt.","最後の沈黙は少しつらかった。"):t("就算告别，你也给我时间说完。我很珍惜。","Even at goodbye you let me finish. That matters to me.","最後まで話を聞いてくれたこと、大切に思うよ。");
 if(e.kind==="night")return ({
 a:t("你愿意承认自己也会害怕。我忽然觉得，不用装得特别懂事，你也会喜欢我。","You let me see you were afraid too. Maybe I don’t have to seem fine all the time.","不安だと言ってくれた。無理して平気な顔をしなくていいと思えた。"),
 v:t("你要安静一会儿，也告诉我什么时候再联系。我就不用守着手机猜了。","You needed space and said when we’d talk. I could stop watching the phone.","一人になりたい時も、いつ話せるか分かると、スマホを見続けずに済むよ。"),
 x:t("我很想让你安心，又怕自己下一次做不到你要的保证。","I wanted to reassure you and worried I might break my promise.","安心してほしいけど、約束を守り続けられるか不安になった。"),
 y:t("突然断了联系，我拿不准你是需要休息，还是不想再听我说话。","When the call ended I couldn’t tell whether you needed rest or wanted me gone.","突然切れて、休みたいのか、もう聞きたくないのか分からなかった。"),
 r:t("一起想起被照顾的感觉，我好像又安心了一次。","Remembering that care together helped me feel it again.","大切にされた記憶がよみがえって、ほっとした。"),
 i:t("想象我们以后还能陪着彼此，那一刻心就静了一点。","Picturing us still there for each other made me feel calmer.","支え合う未来を想像したら、少し落ち着いた。")
 })[e.tag]||fallback;
 if(e.kind==="repair")return t("开始我以为你不想听。你回来再问了一遍，我又愿意说了。","I thought you didn’t want to listen. When you came back I could try again.","聞く気がないのかなと思ったけど、戻ってきてくれてまた話せた。");
 if(e.tag==="h"||e.tag==="m")return bad?t("那会儿既要协调分工，又放不下自己的事。我反而想自己来算了。","Coordinating the help interrupted my own work. I almost wished I’d done it alone.","分担の調整で自分の作業も止まって、一人でやりたくなった。"):t("你先听了我的打算，又真的帮上了忙。我不用把所有事都交给你，也能靠一靠你。","You heard my plan and helped. I could rely on you without handing everything over.","希望を聞いて手を貸してくれた。全部任せなくても頼れるんだね。");
 if(e.kind==="turn"&&e.tag==="x"&&e.day===29)return t("听到你想道别，我心里一下空了。至少现在知道你真实的想法了。","Hearing you wanted to part left me feeling empty. At least I understand how you feel.","お別れしたいと聞いて心に穴が開いた。でも今の気持ちは分かった。");
 if(e.kind==="turn"&&e.tag==="v")return t("你给我留了说出想法的位置。那一刻我觉得，两个人商量也不用放弃自己的节奏。","You left room for my answer. I could make plans with you without losing my pace.","私の答えを待ってくれた。自分のペースのまま一緒に考えていいんだね。");
 return fallback
}


const feelings=[
 ["这十天，我好像慢慢敢把心事交给你了。就算各自忙一阵，我也知道能回来找你。","我开始享受两个人的安静了。不用每次都找话题，这种感觉很舒服。","想到下个月，我还是会紧张。可这十天让我觉得，我们能一起想办法。"],
 ["我很想靠近你，又总担心自己太烦。等不到回复的时候，我会想是不是哪里做错了。","最近越是在意你，我越容易把一句很短的回复看好多遍。其实我只是想知道自己还重要。","我怕距离一远，你就慢慢习惯没有我。写完这句，我又想撤回。"],
 ["我喜欢跟你待在一起。但好像一开口求助，就把决定权也交出去了。我还在适应。","这十天我常想，有些事自己做会轻松些。可每次想推开你，又会觉得可惜。","这十天，我想有人能靠一靠，也想自己掌握节奏。这两件事可以同时有吗？"],
 ["我会等你的消息，又会在手机亮起来时躲开。有点矛盾，但两种心情都是真的。","有时我特别怕你走，有时又怕被看得太清楚。最近好像一直在这两头跑。","想到以后，我既怕你不等我，又怕约定太多会喘不过气。我想慢一点。"],
 ["我发现自己这几天常常想，今天会不会又聊不下去。心里有点累。","这十天我们都说了很多话，我却越来越少说自己真正需要什么。","我有点舍不得，也真的很累。比起现在就说永远，我想先诚实一点。"],
 ["有几天我能放心地撒个娇，另几天又要先猜你有没有空。我们还在摸索吧。","这段时间好的时候特别好，落空的时候也会失落。我想要一点能预料的节奏。","这个月有很多值得留住的瞬间。我也还没完全想好，下个月的我们会是什么样。"]
];
const feelingsEn=[
 ["I’m starting to trust you with my worries. Even on busy days, I know I can come back to you.","I’ve started enjoying the quiet between us. We don’t have to keep finding things to say.","Next month still scares me a bit. These ten days make me think we can figure things out together."],
 ["I want to be close, but I’m afraid of being too much. When I’m waiting for a reply I wonder what I did wrong.","The more I care, the more I reread a tiny reply. I just want to know I matter.","I’m afraid distance will make you used to life without me. I almost unsent this."],
 ["I love being with you. Asking for help can feel like handing over my choices, though.","I often think I’d find it easier alone. Then I feel sad about pushing you away.","I want someone to lean on and room to set my own pace. Can both be true?"],
 ["I wait for your message and then hide when the phone lights up. Both feelings are real.","Sometimes I’m scared you’ll leave. Sometimes I’m scared you’ll see too much of me.","I fear losing you and I fear promises that leave no room to breathe. Can we go slowly?"],
 ["Lately I wonder if we’ll get stuck again before we even start talking. I’m tired.","We’ve said so much. Somehow I’m saying less about what I actually need.","It’s hard to let go, and I’m tired. Before we say forever, I want to be honest."],
 ["Some days I can lean in. On others I have to guess if you have room for me. We’re still learning.","The good times are good. The letdowns sting too. I’d love a rhythm we can count on.","I want to keep so many moments from this month. I’m still working out what next month could look like."]
];
const feelingsJa=[
 ["心配事も少しずつ話せるようになった。忙しい日があっても、また戻ってこられるって思えるよ。","一緒に黙っている時間も好きになった。話題を探さなくていいって楽だね。","来月はやっぱり緊張する。でもこの十日間で、二人で考えられる気がしてきた。"],
 ["近づきたいけど、重いかなって。返事を待つ間に、何か悪いことしたかなって思っちゃう。","好きになるほど、短い返事を何度も読んじゃう。大切に思ってくれてるか知りたいんだ。","離れたら、私のいない毎日に慣れてしまいそうで怖い。これも送信を取り消しかけた。"],
 ["一緒にいるのは好き。でも頼ると、自分で決める権利まで渡す気がして。","一人の方が楽って思うことが多かった。でも遠ざけると寂しいんだ。","頼れる人がほしいし、自分のペースも大切にしたい。両方あってもいい？"],
 ["連絡を待ってるのに、画面が光ると隠れたくなる。どちらも本当の気持ち。","離れていくのも、自分のことを知られすぎるのも怖い。行ったり来たりだね。","待ってくれないのも、約束で息苦しくなるのも心配。ゆっくり進みたい。"],
 ["また話がかみ合わなかったらどうしようって、始める前から疲れちゃう。","たくさん話したけど、本当にほしいものは前より言えなくなった。","名残惜しいし、本当に疲れた。ずっと先の約束より、今は正直でいたい。"],
 ["素直に甘えられる日と、余裕があるか探ってしまう日。まだ手探りだね。","楽しいときはすごく楽しい。その分、すれ違うと寂しい。少し先が見えるといいな。","今月は大切にしたい瞬間がたくさんあった。来月の二人は、まだ考え中。"]
];
const titleFor=r=>r.farewell?t("认真道别","Saying goodbye","お別れ"):t(["能安心靠近","想被惦记","需要一点空间","靠近又犹豫","有些疲惫","仍在磨合"],["At ease","Wanting reassurance","Room to breathe","Pulled both ways","Feeling worn out","Finding a rhythm"],["安心して近づける","大切にされたい","余白がほしい","揺れる気持ち","少し疲れた","手探りの日々"])[r.mood];
const msg=r=>r.farewell?(r.atLetter[3]>=56?t("这十天里，我有过很多可以放心做自己的时候。现在舍不得，也还是很庆幸我们认真喜欢过彼此。","I often felt free to be myself these ten days. It’s hard to say goodbye. I’m still glad we cared so much.","この十日間、素直でいられる瞬間がたくさんあった。寂しいけど、好きになれてよかった。"):t("这十天，我常觉得有点累。想到要告别，还是会舍不得。原来这两种心情可以一起出现。","These ten days have been tiring. Saying goodbye still hurts. I didn’t know I could feel both.","この十日間、疲れたなと思うことが多かった。それでも別れは寂しい。どちらも本当なんだね。")):[feelings,feelingsEn,feelingsJa][l][r.mood][Math.floor(r.day/10)];
const chapterName=r=>T(phases[Math.floor(r.day/10)]);
const followNeed=r=>r.farewell?t("能不能把美好的部分也留下来？我不想因为分别，就否定整个月。","Could we keep the good parts? I don’t want goodbye to erase the month.","いい思い出も残しておきたい。別れでこの一か月を否定したくないんだ。"):t(["能继续听我说完，也告诉我你的想法吗？","忙的时候告诉我什么时候方便。等得到和猜不到，感觉很不一样。","帮忙之前能让我选一下吗？我也想试试自己能做到哪一步。","靠近之前先问一句，给我一点时间，也别突然消失。","下次快吵起来的时候，我们能暂停一下，约个时间再聊吗？","定一个我们都能做到的小约定，哪怕只是一句晚安。"],["Could we keep listening to each other, even when it takes a while?","If you’re busy, tell me when we can talk. Knowing when is different from guessing.","Can I choose how you help? I want to see what I can do myself.","Ask before coming closer. Give me time without disappearing.","When we’re about to fight, can we pause and agree when to come back?","Could we make one small promise we can keep, even just a goodnight?"],["これからも最後まで聞いて、お互いの考えを話そう。","忙しい時はいつ話せるか教えて。分かって待つのは違うんだ。","手伝う前に選ばせてほしい。自分でどこまでできるか試したい。","近づく前に一言聞いて。少し待って、急にいなくならないで。","けんかになりそうな時は、次に話す時間を決めて休もう。","おやすみの一言でも、守れる約束を一つしたい。"])[r.mood];
function reason(e){
 if(!e)return followNeed(s.letter);
 const bad=e.change[0]<0,axis=Math.abs(e.self)>Math.abs(e.rely),num=bad?(axis?0:1):e.change[0]>0?(axis?2:3):4;
 const thought=t(["那时我有点怀疑，自己是不是不值得你认真听。","那一刻我拿不准，开口求助以后还能不能自己做主。","那让我觉得，就算我有点笨拙，也值得你认真对待。","那一刻我觉得，可以放心把一小部分事情交给你。","那时我还得想想，自己究竟需要什么。"],["I wondered if I was worth hearing out.","I wasn’t sure I could ask for help and still have a say.","I felt I mattered even when I fumbled.","For a moment it felt safe to rely on you.","I still needed time to work out what I wanted."],["ちゃんと聞いてもらえるほど大切なのかなって、不安になった。","頼ったあとも自分で決められるのか迷った。","不器用でも大切にしてもらえると思えた。","あの時は少し任せても大丈夫だと思った。","自分が何を望んでるか、まだ考えたかった。"])[num];
 return `<small>${nameDay(e.day)} · ${T(e.topic)}</small><blockquote>${esc(s.cfg.name)}　${T(e.choice)}</blockquote><p>${thoughtFor(e,thought)}</p>`
}
function letter(page="letter"){
 const r=s.letter,j=Math.floor(r.day/10),initial=page==="letter",answering=page==="reply";
 const heads={letter:chapterName(r),why:t("是什么让你有这种感觉？","What made you feel that way?","きっかけはあった？"),other:t("还有别的感受吗？","Anything else?","ほかにもある？"),wish:r.farewell?t("现在，你希望我怎么做？","What do you need now?","今どうしてほしい？"):t("下次你希望我怎么做？","What would help next time?","次はどうしたらいい？"),reply:t("写一条回复","Your reply","返信を書く")};
 const link=k=>btn("post-"+k,heads[k],"bubble");
 const body=initial?`<p>${msg(r)}</p>`:page==="wish"?`<p>${followNeed(r)}</p>`:answering?`<p>${r.asked?followNeed(r):msg(r)}</p>`:reason(s.trace[page==="why"?r.first:r.second]);
 const options=answering?replyChoices(r).map((x,i)=>btn("send-"+i,T(x.choice),"bubble")).join(""):(initial?link("why")+link("wish"):page==="why"&&r.second>=0?link("other")+link("wish"):page==="other"?link("wish"):link("letter"))+btn("post-reply",heads.reply+I("arrow"),"go");
 sheet(`<div class="ticket">${I("chat")} ${esc(s.cfg.pname)} · ${nameDay()}</div><h2>${heads[page]}</h2>${body}<div class="stack">${options}</div>${answering?btn("post-letter",I("back")+t("重读短信","Read again","読み返す")):""}`,"message")
}
function replyChoices(r){
 if(r.farewell)return farewells;
 const self=[["我也很喜欢现在的我们。","你对我很重要。我忙的时候会告诉你。","我会尊重你的选择。","不用急着给我一个答案。","我愿意听你说累在哪里。","有顾虑也可以跟我说。"],["I like what we have too.","You matter to me. I’ll tell you when I’m busy.","I respect your choices.","You don’t owe me an answer right now.","I’d like to hear what’s been tiring you out.","You can tell me when you’re unsure."],["今の二人、私も好き。","大切に思ってる。忙しい時は伝えるね。","自分で選ぶことを大切にするね。","今すぐ答えなくていいよ。","何がつらかったか聞きたい。","心配なことも話してね。"]].map(a=>a[r.mood]);
 return [
 r.asked?kindReplies[r.mood]:{tag:"a",choice:self,text:L("“嗯。能说出来，心里松快了一点。”|“It’s a relief to say it out loud.”|「うん。言葉にできて少し楽になった」")},
 {tag:"v",choice:L("下次先问你需要什么，再一起决定。|I’ll ask what you need and we’ll decide together.|次は希望を聞いて、一緒に決めよう。"),text:L("“好。我也会试着直接说。”|“Okay. I’ll try to say it directly too.”|「うん。私も素直に言ってみる」")},
 {tag:"y",choice:L("今天别聊这些了。|Enough of this for tonight.|今日はもうやめよう。"),text:L("对话框安静了。|The chat falls silent.|会話が静かに途切れた。")}]
}
function report(r,live=false){
 const lines=labels().map((v,i)=>`<div class="reportline v${i}">${feelIcon(i)}<b>${v}</b><span>${r.base[i]} → ${r.after[i]}</span><strong>${signed(r.after[i]-r.base[i])}</strong></div>`).join("");
 const content=`<small>${nameDay(r.day-9)} – ${nameDay(r.day)}</small><h2>${chapterName(r)}</h2><div class="handline">${titleFor(r)}</div>${lines}<details><summary>${t("重读来信","Read the message","メッセージを再読")}</summary><p>${msg(r)}</p><details><summary>${t("是什么让你有这种感觉？","What made you feel that way?","きっかけはあった？")}</summary>${reason(s.trace[r.first])}${r.second>=0?reason(s.trace[r.second]):""}<p>${followNeed(r)}</p></details><blockquote>${T(r.replyText)}</blockquote></details>${s.blocks.filter(b=>b.day>r.day-10&&b.day<=r.day).map(b=>blockView(b)).join("")}`;
 if(live)sheet(content+btn("advance",r.day===29?t("揭开结局","Reveal ending","結末へ"):t("进入下一章","Next chapter","次の章へ"),"go"),"report");
 else open(btn("album",I("back")+t("相册","Album","アルバム"))+content)
}
function blockView(b){
 return `<details class="blockDetail"><summary>${nameDay(b.day-4)} – ${nameDay(b.day)} · ${labels()[0]} ${signed(b.net)}</summary>
 <p>${t("这五天里，关于自信和被接纳的经历主要影响忧虑被弃，关于能否依靠对方的经历主要影响回避亲密。","Over five days, confidence and acceptance weigh on abandonment fears. Experiences of relying on each other weigh on avoidance.","五日間の自信と受容は見捨てられ不安に、頼れた経験は親密さの回避に主に関わる。")}</p>
 ${b.scores.map((score,i)=>`<div class="reportline"><span>${t(["自信与接纳","可靠与自主"],["Confidence","Reliability"],["自信と受容","信頼と自律"])[i]} ${signed(score)}</span><b>${labels()[i+1]} ${signed(b.change[i+1])}</b></div>`).join("")}</details>`
}


function endScene(){
 const i=s.ending,[title,text]=CampusStory.ends[i];
 const v=[["bridge","tea"],["train","moon"],["cam","heart"],["book","pen"],["moon","train"],["bench","cam"]][i];
 const sprites=Array.from({length:17},(_,n)=>`<i style="--x:${n*6}%;--lag:${n%7*.34}s;--size:${n%4+5}px"></i>`).join("");
 view("june finale fin"+i,header()+`<div class="petals" aria-hidden="true">${sprites}</div><section class="spread"><div class="souvenir"><div class="duet">${portrait(0)}${i===5?"":portrait(1)}</div><div class="route36">${I(v[0])}<svg viewBox="0 0 210 40"><path d="M2 21 Q51 1 92 24 C128 51 117 -11 104 11 C96 -9 74 22 116 25 Q137 27 208 14"/></svg>${I(v[1])}</div>${imprint(i)}</div><article class="paper36"><small>${t("结局","Ending","結末")}　0${i+1} / 06</small><h2>${T(title)}</h2><p>${T(text)}</p>
 <details><summary>${t("怎么走到了这里？","How did we get here?","ここまでの道のり")}</summary><p>${t([
 "你明确想继续，多次在关键时刻一起商量。此刻的安全感和满意度也足以支持下一步。","你们谈到了分别，或在几次分歧后，已经很难再满意地走下去。","你们留下了共同作品，关键时刻愿意商量，也认真回应过来信。两个人都准备好在照片上署名。","也许你选择了等等，也许此刻的状态还不足以让对方答应下一步。","几次重要的对话没能接上。满意度低落，心里的不安也没能缓下来。","能依靠彼此的机会渐渐变少。亲密带来的不适和失落让见面变得更难。"],
 ["You chose to continue. Support at turning points, security and satisfaction sustain that choice.","You chose to part, or satisfaction fell too far after disagreements.","Shared work, collaborative decisions, caring replies and the confidence to sign together.","Someone asked for time or wasn’t quite ready for the next step.","Repeated missed connections left low satisfaction and unresolved fears.","Few chances to rely on each other, discomfort with intimacy and low satisfaction made meeting harder."],
 ["大事な時に話し合い、続けたいと伝えた。安心感と満足度もその気持ちを支えた。","別れを選んだか、すれ違いの中で満足度が下がった。","二人で作品を残し、大事な時に話し合い、手紙にも向き合った。連名で踏み出せる気持ちが育った。","時間が必要だったか、今の気持ちではまだ決められなかった。","すれ違いが重なり、満足度が下がって不安が残った。","頼り合える機会が減り、親密さへの抵抗と寂しさで会いにくくなった。"])[i]}</p>${s.trace.filter(e=>e.kind==="turn").map(e=>`<blockquote>${nameDay(e.day)}　${T(e.choice)}</blockquote>`).join("")}${btn("stats",statsTitle())}</details><div class="row">${btn("marks",marksTitle())}${icon("replay","film",t("重播","Replay","再生"))}${btn("home",I("home")+t("封面","Home","表紙"),"go")}</div></article></section>`);
 Music.play("tap")
}


document.addEventListener("click",e=>{
 let b=e.target.closest("[data-a]");if(!b||b.disabled)return;
 const [a,v,w]=b.dataset.a.split("-"),i=Number(v);
 if(a==="audio"){
   const wanted=!sound;
   musicUI(Music.set(wanted));
   if(sound===wanted)write(musicKey,wanted);
   else open(`<p>${t("浏览器暂时无法播放音乐，仍可继续游戏。","Audio is unavailable in this browser. You can still play.","このブラウザでは音楽を再生できません。ゲームは続けられます。")}</p>`);
   return
 }
 if(["setup","resume","begin"].includes(a)&&!sound&&read(musicKey)!==false)musicUI(Music.set(true));
 Music.play("tap");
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
 if(a==="marks")stampBook(i||0);
 if(a==="seal")sealDetail(i);
 if(a==="index")noteIndex(i||0);
 if(a==="credits")credits();
 if(a==="detail")readNote(i,+w);
 if(a==="stat")trend(i);
 if(a==="rename")rename();
 if(a==="namesDefault")defaults().forEach((x,r)=>$("#edit"+r).value=x);

 if(a==="close")panel.close();
 if(a==="book")book();
 if(a==="read")readNote(i);
 if(a==="how")how();
 if(a==="method")method();
 if(a==="album")album();
 if(a==="stats")stats();
 if(a==="day")journal(i);
 if(a==="report")report(s.reports[i]);
 if(a==="guide") {ux.tutorial++;stage("guide")}
 if(a==="go")stage(v);
 if(a==="invite")invite(i);
 if(a==="zoom")map.zoom();
 if(a==="walk")map.move(outing().goal);
 if(a==="rain"){const o=cancelOpts[i];showRow(D.act(s,"rain",o.tag,outing().name,o.choice,o.text,0),"story")}
 if(a==="skip")dateDone(0);
 if(a==="clock")clock(!!i);
 if(a==="pick"||a==="fast")choose(i);
 if(a==="assist")choose(+$("#help").value);
 if(a==="repair")repair();
 if(a==="chat")chat(i);
 if(a==="night")sendNight(i);
 if(a==="post"){if(v==="wish")s.letter.asked=true;ux.page=v;stage("letter")}
 if(a==="send")sendReply(i);
 if(a==="advance")advance();
 if(a==="replay")endScene()
});
home()
})();


