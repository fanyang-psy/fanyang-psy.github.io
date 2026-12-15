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
const credit=()=>`<div class="credits">${t("杨帆（Fan Yang） · 早稻田大学 · 借助 AI 制作","Fan Yang · Waseda University · Created with AI assistance","楊帆（Fan Yang） · 早稲田大学 · AI を活用して制作")} <a href="mailto:psy.fyang@gmail.com">psy.fyang@gmail.com</a></div>`;
const portrait=(r,c=s.cfg,mood="")=>CampusInk.portrait(r?c.pg:c.g,r,c.look??1,mood);
let coverCast=-1;
function view(k,v){cleanup?.();cleanup=null;map?.stop();map=null;screen=k;panel.close();app.className=k;app.innerHTML=v;app.scrollTop=0;document.documentElement.lang=["zh-Hans","en","ja"][l];document.title=gameTitle()}
const soundBtn=()=>icon("audio","song",sound?t("关闭音乐","Mute","消音"):t("打开音乐","Sound on","音を出す"));
const nav=(inGame=false,front=false)=>`<nav>${front?btn("book",I("book")+t("恋爱心理学笔记","Love & psychology","恋愛心理学ノート"),"bookCover"):""}${inGame?icon("album","album",t("相册","Album","アルバム")):`<div class="lang">${["中文","EN","日本語"].map((v,i)=>btn("lang-"+i,v,i===l?"chosen":"")).join("")}</div>`}${soundBtn()}${front?"":icon("book","book",t("玩法与心理学","Guide & research","遊び方・心理学"))}${inGame?icon("home","home",t("回到封面","Home","表紙")):""}</nav>`;
function open(html,cls=""){panel.className=cls;panel.innerHTML=icon("close","x",t("关闭","Close","閉じる"))+html;if(!panel.open)panel.showModal();panel.scrollTop=0}
function header(){return `<header><div class="day"><span>${nameDay()}<small> / 30</small></span>${btn("stats",I("heart")+esc(s.cfg.pname),"mini")}</div>${nav(true)}</header>`}
function home(){
 coverCast=(coverCast+1+Math.floor(Math.random()*(coverCast<0?6:5)))%6;
 const role=coverCast%2;
 view("cover",`${nav(false,true)}<div class="coverStar side${role}">${CampusInk.portrait(Math.floor(coverCast/2),role,1,"")}</div><div class="blossom">${Array.from({length:16},(_,i)=>`<i style="left:${(i*43)%100}%;animation-delay:-${i*1.54}s;animation-duration:${10+i%8}s"></i>`).join("")}</div>
 <div class="logo"><div class="kicker">${t("恋爱的第一个月","Our first month","ふたりの最初の一か月")}</div>
 <h1>${gameTitle().slice(0,-1)}<em>${gameTitle().slice(-1)}</em></h1>
 <svg viewBox="0 0 530 52" aria-hidden="true"><path d="M9 38Q122 15 244 17T432 22Q465 26 471 9C471 -3 451 6 477 36Q513 8 493 7Q482 6 479 19M502 23L521 25M496 36L507 45M496 12L507 4M103 33Q172 21 298 25"/></svg>
 </div><div class="start">${saved?btn("resume",I("play")+t("继续恋爱","Continue","つづきから"),"go mainBtn"):""}${btn("setup",I("cam")+t("开始恋爱","Start dating","恋をはじめる"),saved?"plain again":"go mainBtn")}</div>
 <footer>${credit()}</footer>`)
}
function setup(reset){
 if(reset)config={g:1,pg:1,look:1,q:-1,name:"",pname:""};
 const role=r=>`<section><label>${r?t("恋人","Partner","恋人"):t("你","You","あなた")}<input id="n${r}" maxlength="16" placeholder="${defaults()[r]}" value="${esc(r?config.pname:config.name)}"></label><div class="switch">${t(["女","男","非二元"],["Woman","Man","Nonbinary"],["女性","男性","ノンバイナリー"]).map((v,i)=>btn("set-"+r+"-"+i,v,(r?config.pg:config.g)===i?"chosen":"")).join("")}</div></section>`;
 view("setup",`<header>${icon("home","back",t("返回","Back","戻る"))}${nav()}</header>
 <div class="intro"><div class="pair">${[0,1].map(r=>`<div>${portrait(r,config)}<b id="tag${r}">${esc((r?config.pname:config.name)||defaults()[r])}</b></div>`).join("")}</div>
 <article class="sheet"><h2>${t("故事里的两个人","The two of you","ふたりのこと")}</h2><p>${t("从大一开始，你们每天绕远十分钟去买奶茶。昨天在河边，终于有人说出了绕路的原因。","Since freshman year, you’ve taken a ten-minute detour for tea together. Yesterday by the river, one of you finally admitted why.","大学一年の頃から、二人でお茶を買いに十分遠回り。昨日、川辺でとうとうその理由を打ち明けた。")}</p>
 ${role(0)}${role(1)}
 <div class="switch looks">${t(["中国古风","现代校园","欧美风"],["Hanfu","Modern","Western"],["中国古風","現代","欧米風"]).map((v,i)=>btn("look-"+i,v,config.look===i?"chosen":"")).join("")}</div>
 <label class="traits">${t("恋人的依恋倾向","Partner tendencies","恋人の愛着傾向")}<select id="traits">${t(["随机邂逅","较安心","较担心被抛下","较倾向保持距离","两种顾虑都较强"],["Surprise me","More secure","Fears rejection","Prefers distance","Both concerns"],["おまかせ","安定寄り","見捨てられ不安が強め","距離を取りがち","どちらも強め"]).map((v,i)=>`<option value="${i-1}" ${i-1===config.q?"selected":""}>${v}</option>`).join("")}</select></label>
 ${btn("begin",t("下课，去见面！","Meet after class","放課後、会いに行く")+I("arrow"),"go")}</article></div>`);
 [0,1].forEach(r=>$("#n"+r).oninput=e=>{config[r?"pname":"name"]=e.target.value;$("#tag"+r).textContent=e.target.value.trim()||defaults()[r]});
 $("#traits").onchange=e=>config.q=+e.target.value
}
function save(){saved={cfg:s.cfg,turns,ux};if(!write(key,saved))app.classList.add("unsaved")}
function begin(){
 const {g,pg}=config;
 s=Game.init({...config,name:config.name.trim()||defaults()[0],pname:config.pname.trim()||defaults()[1],gender:g,partnerGender:pg,fishLamp:Narrative25.defaultLamp,fishReady:true,p:0,style:1,rules:11,sketch32:true,restDay263:true,wallpaper267:true,care268:true,traits269:true,traits274From:0,finale270:true,context272:true,short15:true,newsRelevanceFrom:0,cutSeen270:[],campus:true});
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
 map=RiverMap($("#world"),{g:s.cfg.g,pg:s.cfg.pg,goal,start:ux.at,icons:spots.map(I),label:place(),found:ux.found,alone,blocked:()=>panel.open,visit:i=>{
 ux.at=i;if(!ux.found.includes(i))ux.found.push(i);
 if(i===goal){stage("play")}else{save();render();gift(i)}
 }})
}
function gift(i){let a=RiverLife.gifts[i];open(`<div class="souvenir">${I(spots[i])}<h2>${T(a.title)}</h2><p>${T(a.line)}</p>${btn("close",t("收进手账","Keep in album","手帳にしまう"),"go")}</div>`)}

function render(){paintView();showGuide()}
function paintView(){
 if(s.phase===2)return ending();
 if(ux.stage==="result")return result();
 if(s.phase===3||s.phase===5||s.phase===6)return talk();
 if(ux.stage==="map")return campus();
 if(s.phase===0&&!ux.games[s.day])return activity();
 if(s.phase===0&&s.cfg.sketch32&&CampusTiming.days.includes(s.day)&&!ux.games[s.day]?.response)return quick();
 if(s.phase===0)return talk();
 return result()
}
const stars=n=>`<span class="stars">${"★".repeat(n)}<span>${"☆".repeat(3-n)}</span></span>`;
function activity(){
 const d=s.day,fn=[0,7,13,28,29].includes(d)?RiverCraft:[6,18,26,27].includes(d)?RiverExtra:RiverPlay;
 view("activity "+(d>=27?"dusk":""),`${header()}<div class="frame"><section class="sheet arcade"><div class="ticket"><b>${I("cam")}${T(current().title)}</b>${btn("skip",t("跳过操作","Skip game","スキップ"))}</div><div id="task"></div></section></div>`);
 const done=({stars:n=0,lamp,note})=>{if(ux.games[d])return;ux.games[d]={stars:n};if(lamp)ux.lamp=lamp;if(note)ux.notes[d]=note;Music.play("next");stage("talk")};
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
 if(s.phase===6)return 1;
 return [0,8,9,1,2,3,7,8,0,0,2,1,9,4,5][ix()]
}
function sceneBox(content,mood,only=false){
 const idx=ix(),placeClass=[0,1,3,1,2,2,3,1,1,2,0,3,3,3,3][idx];
 view("scene bg"+placeClass+(s.day>=27?" dusk":""),`${header()}<div class="frame">
 <div class="sequence"><div class="actors ${only?"single":""}">${portrait(0)}${only?"":portrait(1,s.cfg,ux.stage==="result"?(ux.result.delta.partner[0]<0?"low":ux.result.delta.partner[0]>0?"high":""):"")}</div>
 <article class="sheet speech"><div class="ticket">${mood}</div>${content}</article></div></div>`)
}
let pending;
function talk(){
 const sc=eventScene(),phase=s.phase,solo=sc.remote||sc.absent||sc.missed||[5].includes(phase)||s.day===15;
 const main=phase===0,mood=main?stars(ux.games[s.day].stars):phase===3?t("校园快讯 · 虚构","Campus news · Fiction","学内ニュース・架空"):phase===5?t("手机消息","Messages","メッセージ"):t("晚间约会","After class","放課後");
 pending=sc;
 const choices=sc.choices.map((a,i)=>btn("answer-"+i,`<b>${String.fromCharCode(65+i)}</b><span>${T(a[1])}</span>`,"bubble")).join("");
 sceneBox(`${main?timingFeedback():""}<h2>${T(sc.title)}</h2><p>${T(sc.body)}</p>${sc.quote?`<blockquote>${T(sc.quote)}</blockquote>`:""}<div class="replylabel">${esc(s.cfg.name)}　${I("chat")}</div><div class="options">${choices}</div>`,
 `<strong>${s.moments[s.day]&&main?"✦ ":""}${main?esc(s.cfg.pname):mood}</strong>${main?mood:""}`,solo);
}
function answer(i){
 const sc=pending,p=s.phase,ref=refFor(sc),d=s.day,choice=sc.choices[i];
 const entry=apply(p===0?[0,i,null,252]:p===5?[5,i,null,263]:[p,i]);
 if(p===0||Game.sickDay(s))ux.recap[d]={title:sc.title,choice:choice[1],text:choice[2],ref,alone:!!(sc.absent||sc.missed||sc.remote),sick:Game.sickDay(s)};
 ux.result={title:sc.title,choice:choice[1],text:choice[2],delta:entry.delta,ref,solo:sc.absent||sc.missed||sc.remote||p===5||d===15};
 Music.play("choice");stage("result")
}
const moodLine=delta=>`<div class="moods">${[...delta.partner,delta.satisfaction].map((v,i)=>`<span>${labels()[i]} <b class="v${i}">${v>0?"+":""}${v||"–"}</b></span>`).join("")}</div>`;
function result(){
 const r=ux.result,more=s.phase===0,last=s.day===29&&!more;
 const action=more?t("去校园","To campus","大学へ"):last?t("翻到结局","See ending","結末へ"):t("往后翻","Next page","次のページへ");
 sceneBox(`<h2>${T(r.title)}</h2>${r.choice?`<blockquote>${T(r.choice)}</blockquote>`:""}<p>${T(r.text)}</p>${moodLine(r.delta)}
 <div class="row">${btn("read-"+r.ref,I("book")+t("心理手记","Field notes","心理メモ"))}${!more&&!last?btn("night",I("moon")+t("今晚","Evening","今夜")):""}${btn(more?"map":"next",action+I("arrow"),"go")}</div>`,`<strong>${esc(s.cfg.pname)}　${I("heart")}</strong>${btn("stats",t("查看变化","See changes","変化を見る"))}`,r.solo)
}
function night(){
 open(`<h2>${t("今晚还有空吗？","Free tonight?","今夜、時間ある？")}</h2>${s.phase===4?`<p>${t("试着发个邀请。恋人也有自己的安排。","Send an invitation. Your partner might have other plans.","誘ってみよう。恋人にも都合があるかも。")}</p><div class="row">${[0,2,7].map((n,i)=>btn("date-"+n,I(["film","food","book"][i])+T(Game.dates[n].slice(0,3)),"chip")).join("")}</div>`:""}
 <p>${t("睡前，想给今天留点什么？","What will you take to bed tonight?","眠る前に、今日のしめくくり。")}</p>
 <div class="options">${btn("sleep-recallShare",t("分享一次被照顾的回忆","Share a memory of being cared for","支えてもらった思い出を話す"),"chip")}${btn("sleep-imagineShare",t("聊一聊希望怎样被陪伴","Imagine being supported together","どんな支えがほしいか話す"),"chip")}</div>
 <textarea id="diary" maxlength="180" placeholder="${t("写一句日记，只存在这台设备上","Private journal on this device","この端末だけの日記")}"></textarea>
 <div class="row">${btn("read-4",I("book")+t("为什么？","Why?","なぜ？"))}${btn("sleep-journal",t("收好日记，晚安","Save & sleep","記録して寝る"),"go")}</div>`)
}
function invite(i){
 const e=apply([4,i,null,231]);if(s.phase===6)return stage("date");
 ux.result={title:Game.dates[i].slice(0,3),text:Game.dates[i].slice(3,6),delta:e.delta,ref:0};stage("result")
}
function nextDay(a="sleep"){
 let d=s.day,note=$("#diary")?.value.trim()||"";
 if(s.phase===4)apply([4,-1,null,231]);
 if(a==="journal") {if(note)ux.notes[d]=note;else a="sleep"}
 const e=apply([1,d===29?"finish":a,a==="journal"?note:null,231]);
 Music.play(s.phase===2?"end":"next");stage("map");
 if(s.phase!==2&&a.endsWith("Share")){
 const accepted=s.history[d].reflection?.accepted;
 open(`<h2>${t("昨晚的消息","Last night","昨夜のこと")}</h2><p>${accepted?t("你说完以后，恋人也想起了一件小事。你们聊到手机屏幕慢慢暗下来。","Your story brings back a memory for your partner too. You talk until the screen goes dark.","話しているうちに恋人も小さな出来事を思い出した。画面が暗くなるまで語り合った。"):t("恋人昨晚没力气多聊。你们互道了晚安。","Your partner had little energy left. You wished each other good night.","恋人は疲れていた。おやすみを言って電話を切った。")}</p>${moodLine(e.delta)}${btn("close",t("起床","Wake up","起きる"),"go")}`)
 }
}
function ending(){
 const [title,desc]=CampusStory.ends[Game.ending(s)];
 view("finish",`${header()}<div class="frame"><article class="sheet end"><div class="both">${portrait(0)}${s.story.absent?"":portrait(1)}</div>
 <small>${esc(s.cfg.name)}　×　${esc(s.cfg.pname)}　/　30</small><h2>${T(title)}</h2><p>${T(desc)}</p>${ux.notes[29]?`<blockquote>${esc(ux.notes[29])}</blockquote>`:""}
 <div class="row">${btn("stats",I("heart")+t("回顾","Review","振り返る"))}${btn("album",I("album")+t("相册","Album","アルバム"))}${btn("home",t("回到封面","Home","表紙"),"go")}</div>${credit()}</article></div>`)
}

function quick(){
 const d=s.day;
 view("scene response",`${header()}<div class="frame"><div class="sequence">
 <div class="actors single">${portrait(1)}</div><article class="sheet speech">
 <div class="ticket"><b>${I("heart")}${esc(s.cfg.pname)}</b>${btn("pass",t("跳过","Skip","スキップ"))}</div><div id="moment"></div></article></div></div>`);
 function finish(i,text){if(ux.games[d].response)return;
 const entry=apply([7,i,d]);ux.games[d].response={gain:entry.delta.partner[0],text};Music.play(i?"choice":"tap");stage("talk")}
 cleanup=CampusTiming.mount($("#moment"),{day:d,l,t,I,finish,paused:()=>panel.open});
 $('[data-a="pass"]').onclick=()=>finish(0,null);
}
function timingFeedback(){
 const a=ux.games[s.day].response;
 return a?.text?`<div class="thanks">${I("heart")} ${T(a.text)} <b>${labels()[0]} +${a.gain}</b></div>`:""
}
function lessons(){return [
 t("点消息旁的箭头去见面。拖动地图也能自由逛。","Tap the arrow to meet up. Drag to explore.","矢印で待ち合わせへ。地図はドラッグで動かせるよ。"),
 t("滑到绿色区，按快门，再给合照贴一枚贴纸。","Slide to green, shoot, then pick a sticker.","緑に合わせて撮影。写真にシールを貼ろう。"),
 t("看清请求再开始。选对行动就能增添一点安全感。","Read first, then match the request for a little security.","お願いを読んでから開始。応えると安心感が少し上がるよ。"),
 t("选你想说的话。恋人会记住你们的约定。","Choose your words. Promises can come up again.","伝えたい言葉を選ぼう。約束は後にもつながるよ。"),
 t("点心形看恋人的变化。选“今晚”约会，或翻到下一天。","Tap the heart for changes. Pick Evening for a date or turn the page.","ハートで変化を確認。「今夜」でデート、次のページで先へ。")
]}
function showGuide(){
 $(".trainer")?.remove();$(".tipfocus")?.classList.remove("tipfocus");
 if(!s||s.day!==0||!ux.guide||["cover","setup"].includes(screen))return;
 const idx=$("#world")?0:$("#task")?1:$("#moment")?2:$(".options")?3:4;
 const box=[$(".ping"),$(".arcade"),$("#moment"),$(".speech"),$(".speech")][idx];if(!box)return;
 const tag=document.createElement("div");tag.className="trainer";
 tag.innerHTML=`<b>${idx+1}/5</b><span>${lessons()[idx]}</span>${btn("dismiss",I("x"),"plain",t("关闭指引","Hide tips","ガイドを閉じる"))}`;
 if(idx===0||idx===1)box.prepend(tag);else if(idx===2)box.append(tag);else box.querySelector(".row,.replylabel")?.before(tag);
 const focus=[$('[data-a="walk"]'),$(".rc-range"),$("[data-timed]"),$(".options"),$('[data-a="night"]')][idx];
 focus?.classList.add("tipfocus")
}
function how(){open(`<h2>${t("第一次约会","Your first date","初めてのデート")}</h2>
 <ol class="lessons">${lessons().map((v,i)=>`<li>${I(["bridge","cam","heart","chat","moon"][i])}<span>${v}</span></li>`).join("")}</ol>
 <div class="row">${btn("book",I("back")+notesTitle())}${s?.day===0&&!["cover","setup"].includes(screen)?btn("practice",t("开启提示","Show tips","ヒントを表示"),"go"):btn("close",t("知道了","Got it","わかった"),"go")}</div>`)}
function method(){
 open(`<h2>${t("从研究到游戏","From research to play","研究からゲームへ")}</h2>
 <p>${t("数字描写游戏里的恋人。四项指标、时间限制、分支门槛和结局是编剧情的工具，不能用来测评你或现实中的恋人。","The scores describe a fictional partner. Values, timers, branches and endings are storytelling choices. They cannot assess you or a real partner.","数値は物語の恋人を描くためのもの。制限時間や分岐、結末も演出で、現実の二人を測定することはできません。")}</p>
 ${[
 [0,t("为什么接住心意只加安全感？","Why only felt security?","安心感だけが変わるのは？"),t("得到回应可以缓解眼前的不安。限时答对加两点是奖励规则，论文没有规定回复速度。新游戏里，特质的调整需要不同日子的经历累积。","A response can ease immediate distress. The two-point speed bonus is invented. In new games, trait shifts require experiences across days.","応答は今の不安を和らげることがある。時間内で2点というのは演出。新しいゲームでは、特性の変化には複数日の経験が必要。")],
 [9,t("为什么每天都会变？","Why do mornings vary?","日ごとに揺れるのは？"),t("周记论文追踪的是正念。用特质、压力和随机起伏模拟恋人的安全感是创作推演。","The diary study tracked mindfulness. Using traits, stress and chance to vary security is an extrapolation.","週次研究の対象はマインドフルネス。特性、負担、偶然で安心感が揺れる仕組みは創作。")],
 [5,t("一条新闻会改变依恋吗？","Can news change attachment?","ニュースで愛着が変わる？"),t("研究没有检验一则新闻的直接效果。新游戏根据情境模拟压力与未来预期，不用性别判断性取向或关心程度。","No direct effect of a headline was tested. New games model pressure and expectations without inferring orientation or concern from gender.","記事一つの直接効果は検証されていない。新しいゲームでは、性別から性的指向や関心を決めず、状況による負担や将来の見通しを描く。")],
 [8,t("一次争吵会改变一生吗？","Will a fight change everything?","一度のけんかで決まる？"),t("长期变化有个体差异。游戏把相处浓缩在一个月里，安全感的回落速度和哪些日子发生转折都由设计决定。","Longer changes vary between people. The story spans a month. The recovery rate and pivotal dates are invented.","長期的な変化には個人差がある。物語は一か月に凝縮され、変化が薄れる速さや転機の日付は演出。")]
 ].map(([i,h,v])=>`<h3>${h}</h3><p>${v}</p>${btn("read-"+i,I("book")+T(RESEARCH[i].title))}`).join("")}${btn("book",I("back")+notesTitle())}`)
}

const notesTitle=()=>t("恋爱心理学笔记","Love & psychology","恋愛心理学ノート");
function book(){open(`<h2>${notesTitle()}</h2><div class="row">${btn("how",I("play")+t("新手指引","Quick guide","はじめてガイド"),"chip")}${btn("method",I("book")+t("哪些是游戏设定？","Research limits","研究とゲームの違い"),"chip")}</div>
 <p>${t("第一个月，挑出 15 个日子记进相册。点地图上的地点就会走过去，拖动画面能逛得更远。可以直接点消息旁的箭头赴约，也可以先到别处收集 8 件纪念品。","Play 15 dates from your first month. Tap a place to walk, drag to explore, or use the arrow by the message to meet up. Find eight souvenirs on the way.","最初の一か月から15日を遊ぶ。地図をタップして歩き、ドラッグで探索。メッセージ横の矢印でその日の目的地へ。寄り道で8つの思い出も集めよう。")}</p>
 <p>${t("相册星星只作纪念。“接住心意”里，及时回应能增加一点当下的安全感，答慢了也能补答。你的回应、约会和睡前交流会影响恋人的感受。点左上角的心形查看变化。进度自动保存在当前浏览器。","Stars decorate the album. Answer a request in time for a small boost to felt security. You can still respond later. Replies, dates and bedtime conversations affect your partner’s feelings. Tap the heart to see changes. Saves stay in this browser.","星はアルバムの飾り。お願いにすぐ応えるとその時の安心感が少し上がる。遅れても応えられる。返事やデート、寝る前の会話が恋人の気持ちに影響する。左上のハートで変化を確認。進行はこのブラウザに自動保存。")}</p>
 <div class="entries">${RESEARCH.map((n,i)=>btn("read-"+i,`<b>${String(i+1).padStart(2,"0")}</b> ${T(n.title)}`,"entry")).join("")}</div>
 ${credit()}<a class="past" href="previous.html">${t("打开早期版本与旧存档","Previous game & saves","以前のバージョンとセーブ")}</a>`)}
function readNote(i){
 const n=RESEARCH[i];
 open(`${btn("book",I("back")+notesTitle())}<h2>${T(n.title)}</h2>
 ${[["example",t("游戏里","In the game","ゲームの場面")],["text",t("研究发现","Research","研究から")],["explain",t("玩法与心理","How it plays out","ゲームでの表現")],["caution",t("解读时留意","Keep in mind","注意点")]].map(([k,v])=>n[k]?`<h3>${v}</h3><p>${T(n[k])}</p>`:"").join("")}
 <p class="ref">${n.ref.replaceAll("'","’")} <a target="_blank" rel="noopener" href="https://doi.org/${n.doi}">https://doi.org/${n.doi}</a></p>`)
}
function stats(){
 const rows=[s.initial,...s.ledger.map(e=>e.after),Game.snapshot(s)];
 const help=t(["此刻能否放心依靠你。日常压力会让它起伏，安全感较高时，冲突的冲击可能小一些。","较长时间里，对被拒绝、被抛下的担忧程度。","较长时间里，对亲近或依赖伴侣感到不自在的程度。","到目前为止，对这段关系有多满意。"],["How safe it feels to lean on you now. Stress can shift it. More security can soften a conflict.","A longer-term fear of rejection or abandonment.","A longer-term discomfort with closeness or dependence.","How satisfying the relationship feels so far."],["今、安心して頼れるか。日々のストレスで揺れ、安心感が衝突の影響を和らげることも。","拒絶や見捨てられることへの持続的な不安。","親密さや相手を頼ることへの持続的な抵抗感。","これまでの関係にどの程度満足しているか。"]);
 open(`<h2>${esc(s.cfg.pname)}　${I("heart")}</h2>
 ${labels().map((a,i)=>`<section class="stat v${i}"><b>${a}　${s.stats[i]}</b><svg viewBox="0 0 205 46"><polyline points="${rows.map((r,j)=>[2+j*200/(rows.length-1),44-(i===3?r.satisfaction:r.partner[i])*.42].join(",")).join(" ")}"/></svg><p>${help[i]}</p></section>`).join("")}
 <p>${t("焦虑和回避是变化较慢的特质。反复的相处经验会逐渐累积。第 10、20 天的分歧和月末的约定都受此前的相处影响。曲线从开局画到现在，所有数值与规则都是游戏设计，不能用于心理测评。","Anxiety and avoidance are slower traits. Experiences accumulate. Days 10, 20 and 30 draw on your history. Lines track the story so far. All scores and rules are fictional and have no diagnostic use.","不安と回避はゆっくり変わる特性。積み重ねた経験が10日目、20日目、月末の展開に影響する。グラフは開始から現在までの変化。数値とルールは架空で、心理測定には使えない。")}</p>${btn("read-9",I("book")+T(RESEARCH[9].title))}`)
}
function stamp(d){return [0,13,29].includes(d)&&ux.games[0]?.stars?`<span class="seal" style="border-color:${["#ef8068","#efbb55","#68bfb4","#73aadb","#ae92c9","#f4dfae"][ux.lamp.body]}">${["★","☾","✿","♥","≋","☁"][ux.lamp.motif]}</span>`:""}
function album(gifts=false){
 const score=Object.values(ux.games).reduce((n,v)=>n+v.stars,0);
 open(`<h2>${t("我们的第一个月","Our first month","最初の一か月")}</h2>
 <div class="row">${btn("album",I("cam")+t("相册","Album","アルバム")+" ★ "+score,gifts?"plain":"chip")}${btn("gifts",I("gift")+ux.found.length+" / 8",gifts?"chip":"plain")}</div>
 ${gifts?`<p>${t("在地图上走到有 ✦ 的地方，翻出旧回忆。","Visit places marked ✦ for memories.","地図の✦を訪れて思い出を集めよう。")}</p><div class="giftGrid">${RiverLife.gifts.map((g,i)=>ux.found.includes(i)?btn("gift-"+i,I(spots[i])+T(g.title),"chip"):`<span>${place()[i]} · ?</span>`).join("")}</div>`:
 `<div class="pages">${days.map((d,i)=>{
 const h=ux.recap[d];if(!h)return `<div class="empty">${dayNo(d)} ┄</div>`;
 return btn("page-"+d,`<div class="print img${i%4}">${stamp(d)}${portrait(0)}${!h.sick&&!h.alone?portrait(1):""}</div><b>${dayNo(d)}　${T(h.title)}</b>${h.sick?I("moon"):stars(ux.games[d]?.stars||0)}`,"polaroid")
 }).join("")}</div>`}`)
}
function page(d){const h=ux.recap[d];open(`${btn("album",I("back")+nameDay(d))}<h2>${T(h.title)}</h2>
 <div class="print big img${ix(d)%4}">${stamp(d)}${portrait(0)}${h.sick||h.alone?"":portrait(1)}</div>
 <p>${h.sick||h.alone?"":T(RiverLife.days[d].memory)}</p>
 <blockquote>${T(h.choice)}</blockquote><p>${T(h.text)}</p>${ux.notes[d]?`<p class="hand">${esc(ux.notes[d])}</p>`:""}${btn("read-"+h.ref,I("book")+T(RESEARCH[h.ref].title))}`)}
document.addEventListener("click",e=>{
 let b=e.target.closest("[data-a]");if(!b||b.disabled)return;
 const [a,v,w]=b.dataset.a.split("-"),i=Number(v);
 if(a!=="audio")Music.play("tap");
 if(a==="audio"){sound=Music.set(!sound);b.outerHTML=soundBtn();document.body.classList.toggle("music",sound)}
 if(a==="lang"){l=i;write("riverLanguage",l);screen==="setup"?setup(false):home()}
 if(a==="home")home();
 if(a==="resume")resume();
 if(a==="setup")setup(true);
 if(a==="begin"){if(saved)open(`<h2>${t("开始新的故事？","Start a new story?","新しく始める？")}</h2><p>${t("开始后将替换这份校园版进度和相册。","This will replace your campus save and album.","今のセーブとアルバムが上書きされます。")}</p>${btn("confirm",t("开始新故事","New story","新しく始める"),"go")}`);else begin()}
 if(a==="confirm")begin();
 if(a==="look"){config.look=i;setup(false)}
 if(a==="set"){config[i?"pg":"g"]=+w;setup(false)}
 if(a==="map")stage("map");
 if(a==="zoom")map.zoom();
 if(a==="walk")map.move(spot[ix()]);
 if(a==="close")panel.close();
 if(a==="skip"){ux.games[s.day]={stars:0};stage("talk")}
 if(a==="answer")answer(i);
 if(a==="next")nextDay();
 if(a==="sleep")nextDay(v);
 if(a==="night")night();
 if(a==="date")invite(i);
 if(a==="book")book();
 if(a==="how")how();
 if(a==="method")method();
 if(a==="dismiss"){ux.guide=false;save();$(".trainer")?.remove();$(".tipfocus")?.classList.remove("tipfocus")}
 if(a==="practice"){panel.close();ux.guide=true;save();showGuide()}

 if(a==="read")readNote(i);
 if(a==="stats")stats();
 if(a==="album"||a==="gifts")album(a==="gifts");
 if(a==="gift")gift(i);
 if(a==="page")page(i)
});
panel.addEventListener("click",e=>{if(e.target===panel&&(e.offsetX<0||e.offsetX>panel.clientWidth||e.offsetY<0||e.offsetY>panel.clientHeight))panel.close()});
home()
})();
