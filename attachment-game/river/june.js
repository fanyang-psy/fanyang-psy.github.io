(()=>{
"use strict";
const $=q=>document.querySelector(q),app=$("#app"),panel=$("#panel"),key="river-30-days-v36";
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const languageIndex=value=>({en:1,zh:0,"zh-hans":0,ja:2})[String(value??"").toLowerCase()];
const requestedLanguage=languageIndex(new URLSearchParams(location.search).get("lang"));
const storedLanguage=read("riverLanguage");
let saved=read(key),l=[0,1,2].includes(requestedLanguage)?requestedLanguage:([0,1,2].includes(storedLanguage)?storedLanguage:1),s,ux,turns=[],map,cleanup,config,screen,sound=false;
const esc=v=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const t=(...a)=>a[l],T=a=>esc((typeof a==="string"?a:a?.[l])?.replaceAll("'","’")).replace(/\{(p|me)\}/g,(_,k)=>esc(k==="p"?s?.cfg.pname:s?.cfg.name));
const labels=()=>t(["安全感","忧虑被弃","回避亲密","关系满意度"],["Security","Anxiety","Avoidance","Satisfaction"],["安心感","愛着不安","愛着回避","満足度"]);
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
const portrait=(r,c=s.cfg,mood="")=>{
 const active=r===1&&s&&c===s.cfg,look=c.look??1,form=active?RelationshipLooks.at(s):null;
 const expression=mood||(form==="bright"?"high":form==="tired"||form==="private"||form==="uncertain"?"low":"");
 const svg=CampusInk.portrait(r?c.pg:c.g,r,look,expression);
 return form?RelationshipLooks.decorate(svg,form,look,expression):svg;
};
let coverCast=-1;
function view(k,v){cleanup?.();cleanup=null;map?.stop();map=null;screen=k.split(" ")[0];panel.close();app.className=k;app.innerHTML=v;app.scrollTop=0;document.documentElement.lang=["zh-Hans","en","ja"][l];document.title=gameTitle();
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
const nav=(inGame=false,front=false)=>`<nav>${inGame&&s?.phase===0&&!["map","explore"].includes(ux?.stage)&&ux?.stage!=="responded"&&ux?.stage!=="result"?icon("explore","bridge",t("浏览校园","Explore campus","大学を散策")):""}${inGame?icon("album","album",t("相册","Album","アルバム")):`<div class="lang">${[[1,"EN"],[0,"中文"],[2,"日本語"]].map(([i,v])=>btn("lang-"+i,v,i===l?"chosen":"")).join("")}</div>`}${soundBtn()}${front?"":icon("book","book",t("玩法与心理学","Guide & research","遊び方・心理学"))}${inGame?icon("home","home",t("回到封面","Home","表紙")):""}</nav>`;
function open(html,cls=""){panel.className=cls;panel.innerHTML=icon("close","x",t("关闭","Close","閉じる"))+html;if(!panel.open)panel.showModal();panel.scrollTop=0}
function header(){return `<header><div class="day"><span>${nameDay()}<small> / 30</small></span>${btn("stats",I("heart")+"<span>"+esc(s.cfg.pname)+"</span>","mini",statsTitle())}</div>${nav(true)}</header>`}
// The stamp book belongs to the browser, outside the resettable story slot.
const stampKey="river-stamp-book-1";
function sealIds(){const ids=read(stampKey);return [...new Set([...(Array.isArray(ids)?ids:[]),...stampCache])].filter(i=>Number.isInteger(i)&&i>=0&&i<12)}
let stampCache=[];
const marksTitle=()=>t("结局与印章","Stamp book","結末とスタンプ");
const milestones=()=>t(
 [["初次约会","记录第一个重要的相处时刻。"],["理解你","认真回应恋人的一次需要。"],["听见了","在同一局里回应三次需要。"],["晚安","写下第一篇睡前日记。"],["走遍校园","在同一局里到访八个地点。"],["这一个月","读完完整故事。"]],
 [["First date","Record your first meaningful moment together."],["Understanding","Respond to what your partner needs."],["I hear you","Respond to your partner three times in one story."],["Good night","Write a journal entry before bed."],["Campus tour","Visit all eight places in one story."],["One month","Reach the ending."]],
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
 const [name,text]=badge?milestones()[i-6]:endings37[i].map(x=>esc(x[l]).replaceAll("{p}",t("恋人","Your partner","恋人")));
 open(`${btn("marks-"+Number(badge),I("back")+marksTitle())}<div class="oneMark">${imprint(i,on)}<h2>${name}</h2><p>${text}</p></div>`,"passport")
}



function home(){
 coverCast=(coverCast+1+Math.floor(Math.random()*(coverCast<0?6:5)))%6;
 const role=coverCast%2;
 view("cover rose39 rose40 rose43 modern49",`${nav(false,true)}<div class="coverFrame40" aria-hidden="true"></div><div class="coverStar side${role}">${CampusInk.portrait(Math.floor(coverCast/2),role,1,"high")}</div><div class="blossom">${Array.from({length:16},(_,i)=>`<i style="left:${(i*43)%100}%;animation-delay:-${i*1.54}s;animation-duration:${10+i%8}s"></i>`).join("")}</div>
 <div class="logo"><div class="kicker">${t("恋爱之后的第一个月","Our first month together","ふたりの最初の一か月")}</div>
 <h1>${gameTitle().slice(0,-1)}<em>${gameTitle().slice(-1)}</em></h1>
 <svg viewBox="0 0 530 52" aria-hidden="true"><path d="M9 38Q122 15 244 17T432 22Q465 26 471 9C471 -3 451 6 477 36Q513 8 493 7Q482 6 479 19M502 23L521 25M496 36L507 45M496 12L507 4M103 33Q172 21 298 25"/></svg>
 <p class="coverLine39">${t("一段关于爱、陪伴与依恋的故事","A story of love, closeness and attachment","愛と寄り添い、愛着を育む物語")}</p></div><div class="start">${saved?btn("resume",I("play")+t("继续恋爱","Continue","つづきから"),"go mainBtn"):""}${btn("setup",I("cam")+t("开始恋爱","Start dating","恋をはじめる"),saved?"plain again":"go mainBtn")}${frontLinks()}</div>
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
const townNames=()=>t(["自由融合","中式生活","日式生活"],["Mixed traditions","Chinese-inspired","Japanese-inspired"],["文化ミックス","中華風の暮らし","和風の暮らし"]);
const townNote=()=>t("欢迎来到晴川镇，一座融合不同文化的架空大学小镇。","Welcome to Sunny River, a fictional university town where cultures meet.","ようこそ晴川町へ。さまざまな文化が交わる架空の大学町です。");
const interests=()=>t(["不设定","阅读","摄影","音乐","美食","散步","运动","手作","游戏"],["Not specified","Reading","Photography","Music","Food","Walking","Sports","Crafts","Games"],["指定しない","読書","写真","音楽","グルメ","散歩","スポーツ","手作り","ゲーム"]);
const profileLabels=()=>t(["你的资料","恋人的资料"],["Your profile","Partner’s profile"],["あなたのプロフィール","恋人のプロフィール"]);
function profiles(c){
 return [0,1].map(r=>{
  const n=r?c.pname:c.name,age=c["age"+r],h=interests()[c["hobby"+r]||0];
  const details=[age?t(age+"岁","Age "+age,age+"歳"):"",c["hobby"+r]?h:""].filter(Boolean);
  return details.length?'<div class="profile38"><b>'+esc(n)+'</b><span>'+esc(details.join(" · "))+'</span></div>':"";
 }).join("");
}
function townDetail(c,day){
 const k=Number(c.town)||0;
 const lines=[
  ["小镇的周末集市有茶饮、手作摊和各地小吃。","镇上的留言墙又贴满了手绘明信片。","河边小店推出了不同地方的家常点心。"],
  ["周末集市飘来糖炒栗子和桂花糕的香气。","小镇手作摊挂起了剪纸和纸灯。","河边小店推出了热乎乎的汤圆。"],
  ["周末集市飘来烤团子和焙茶的香气。","小镇手作摊挂起了风铃和纸艺装饰。","河边小店推出了抹茶点心。"]
 ];
 const en=[["The weekend market has tea, craft stalls and snacks from many places.","The town noticeboard is full of illustrated postcards again.","The riverside shops are serving homestyle treats from different regions."],["The weekend market smells of roasted chestnuts and osmanthus cakes.","Paper cutouts and paper lanterns decorate the craft stalls.","The riverside shops are serving warm sweet rice dumplings."],["The weekend market smells of grilled dango and roasted tea.","Wind chimes and paper crafts decorate the stalls.","The riverside shops are serving matcha sweets."]];
 const ja=[["週末の市にはお茶や手作りの品、各地のおやつが並ぶ。","町の掲示板には手描きの絵はがきがいっぱい。","川辺のお店に各地の家庭のおやつが並んだ。"],["週末の市には焼き栗とキンモクセイのお菓子の香りが漂う。","手作りの店先には切り絵や紙の灯りが飾られた。","川辺のお店では温かい湯圓が売られている。"],["週末の市には焼き団子とほうじ茶の香りが漂う。","手作りの店先には風鈴や紙細工が飾られた。","川辺のお店には抹茶のお菓子が並んだ。"]];
 const j=[0,10,20].indexOf(day);return j<0?"":t(lines[k][j],en[k][j],ja[k][j]);
}
function setup(reset){
 const priorScroll=reset?0:($(".setup38 .sheet")?.scrollTop||0);
 if(reset)config={g:null,pg:null,look:1,q:-1,name:defaults()[0],pname:defaults()[1],town:0,age0:"",age1:"",hobby0:0,hobby1:0,profileOpen:false};
 const role=r=>{const g=r?config.pg:config.g;return `<section class="role38">${nameFields(r,config)}<div class="gender38" role="group" aria-label="${profileLabels()[r]}">${t(["女性","男性","非二元性别"],["Woman","Man","Nonbinary"],["女性","男性","ノンバイナリー"]).map((v,i)=>`<button type="button" data-a="set-${r}-${i}" class="genderOption38 ${g===i?"chosen":""}" aria-pressed="${g===i}">${v}</button>`).join("")}</div></section>`};
 const optional=r=>`<div class="optional38"><b>${profileLabels()[r]}</b><label>${t("年龄（选填）","Age (optional)","年齢（任意）")}<input type="number" id="age${r}" min="18" max="99" inputmode="numeric" value="${esc(config["age"+r])}" placeholder="18+"></label><label>${t("爱好（选填）","Interest (optional)","趣味（任意）")}<select id="hobby${r}">${interests().map((v,i)=>`<option value="${i}" ${config["hobby"+r]===i?"selected":""}>${v}</option>`).join("")}</select></label></div>`;
 const valid=Number.isInteger(config.g)&&Number.isInteger(config.pg);
 view("setup setup38",`<header>${icon("home","back",t("返回","Back","戻る"))}${nav()}</header>
 <div class="intro"><div class="pair">${[0,1].map(r=>`<div>${Number.isInteger(r?config.pg:config.g)?portrait(r,config):'<span class="empty38" aria-hidden="true">?</span>'}<b id="tag${r}">${esc((r?config.pname:config.name)||defaults()[r])}</b></div>`).join("")}</div>
 <article class="sheet"><h2>${t("你和恋人","The two of you","ふたりのこと")}</h2><p class="townIntro38">${townNote()}</p>
 ${role(0)}${role(1)}
 <details class="profileDetails38" ${config.profileOpen?"open":""}><summary>${t("更多设置（选填）","More options (optional)","詳細設定（任意）")}</summary> <div class="genderLabel38">${t("服装风格","Outfit style","服装のスタイル")}</div><div class="switch looks">${t(["中国古风","现代校园","欧美风"],["Hanfu","Modern","Western"],["中国古風","現代","欧米風"]).map((v,i)=>btn("look-"+i,v,config.look===i?"chosen":"")).join("")}</div>
 <div class="genderLabel38">${t("小镇文化氛围","Town atmosphere","町の文化")}</div><div class="gender38" role="group" aria-label="${t("小镇文化氛围","Town atmosphere","町の文化")}">${townNames().map((v,i)=>`<button data-a="town-${i}" class="genderOption38 ${config.town===i?"chosen":""}" aria-pressed="${config.town===i}">${v}</button>`).join("")}</div>
 <label class="traits">${t("恋人的依恋倾向","Partner tendencies","恋人の愛着傾向")}<select id="traits">${t(["随机邂逅","较安心","较担心被抛下","较倾向保持距离","两种顾虑都较强"],["Surprise me","More secure","Fears rejection","Prefers distance","Both concerns"],["おまかせ","安定寄り","見捨てられ不安が強め","距離を取りがち","どちらも強め"]).map((v,i)=>`<option value="${i-1}" ${i-1===config.q?"selected":""}>${v}</option>`).join("")}</select></label>
${[0,1].map(optional).join("")}<p class="equal38">${t("资料只保存在本浏览器。性别、文化不影响依恋规则。","Profiles stay in this browser. Gender and culture do not alter attachment rules.","プロフィールはこのブラウザ内に保存されます。性別・文化で愛着のルールは変わりません。")}</p></details>
 <button data-a="begin" class="go" ${valid?"":"disabled"}>${t("开启第一个月","Begin our month","最初の一か月へ")}${I("arrow")}</button></article></div>`);
 bindNames(config,"n",(r,value)=>$("#tag"+r).textContent=value);
 $(".setup38 .sheet").scrollTop=priorScroll;
 $("#traits").onchange=e=>config.q=+e.target.value;
 $(".profileDetails38").ontoggle=e=>config.profileOpen=e.target.open;
 for(const r of [0,1]){
  $("#age"+r).oninput=e=>config["age"+r]=e.target.value;
  $("#hobby"+r).onchange=e=>config["hobby"+r]=+e.target.value;
 }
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
 <p>${t("恋爱的第一个月，30 个日子，6 种结局。进度和日记自动保存在这个浏览器里。","One month, 30 playable days and six endings. Progress and notes stay in this browser.","付き合い始めてからの一か月。二人の選択で結末は6通りに分かれます。進み具合と日記はこのブラウザに保存されます。")}</p><p>${townNote()}</p><p class="trackCredit">${I("song")} ${t("原创配乐《绕远十分钟》","Original score “Ten Extra Minutes”","オリジナル曲「遠回りの十分間」")}</p>${credit()}<a class="past" href="spring35.html">${t("打开早期版本与旧存档","Previous game & saves","以前のバージョンとセーブ")}</a>`)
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
function stats(){
 open(`<h2>${statsTitle()}</h2>
 <div class="row namesLine"><b>${esc(s.cfg.name)}　♡　${esc(s.cfg.pname)}</b>${btn("rename",I("pen")+namePrompt())}</div>
 ${profiles(s.cfg)?`<div class="profileList38">${profiles(s.cfg)}</div>`:""}<div class="stack">${labels().map((v,i)=>btn("stat-"+i,`${feelIcon(i)}<span>${v}</span><span class="meter"><i style="width:${s.stats[i]}%"></i></span><b>${s.stats[i]}</b>${I("arrow")}`,"metric v"+i)).join("")}</div>
 <p class="fine">${t("点一项查看趋势。数值仅用于游戏。","Tap a score for its trend. All values are fictional.","項目をタップして推移を確認。数値はゲーム用です。")}</p>`)
}
function trend(i){
 const points=[s.initial,...D.daily(s)].map(x=>({partner:x.slice(0,3),satisfaction:x[3]}));
 const help=t(["当下觉得可以安心依靠恋人的程度。压力、互动和日常波动都可能改变它。","较长时间里，担心被拒绝或被抛下的程度。","较长时间里，对亲近或依赖伴侣感到不自在的程度。","到目前为止，对这段关系有多满意。"],["How safe it feels to rely on you now. Stress, interactions and daily fluctuations can shift it.","Longer-term concerns about rejection or abandonment.","Longer-term discomfort with closeness or dependence.","How satisfying the relationship feels so far."],["今、どれくらい安心してあなたを頼れるか。ストレスや二人のやりとりなどで日々変わります。","拒まれたり、見捨てられたりするのではと不安を感じやすい傾向。","人と親しくなったり、相手を頼ったりすることに抵抗を感じやすい傾向。","これまでの関係にどの程度満足しているか。"]);
 open(`${btn("stats",I("back")+statsTitle())}<h2>${labels()[i]}　${s.stats[i]}</h2><p>${help[i]}</p>
 <section class="stat v${i}"><svg viewBox="0 0 205 46" role="img" aria-label="${labels()[i]}"><polyline points="${points.map((r,j)=>[2+j*200/Math.max(1,points.length-1),44-(i===3?r.satisfaction:r.partner[i])*.42].join(",")).join(" ")}"/></svg></section>
 <div class="row"><small>${t("初始","Start","初日朝")}</small><small>${nameDay()}</small></div>
 ${btn("read-"+[4,0,2,5][i],I("book")+shelf())}`)
}


const D=Detours,{L,phases}=D;
const units=LakeScripts;
// The album contains a complete version of each ending even on a new phone save.
const endings37=[
 "“到了那边，一下车就给你打电话。”{p}牵着你走到宿舍门口，又指了指河边。“门禁还有二十分钟。再绕十分钟？”|“I’ll call as soon as I get off the train.” Outside your dorm, {p} takes your hand and points to the river. “Twenty minutes till curfew. Can we take the long way?”|「着いたらすぐ電話するよ」寮の前で、{p}が手をつないだまま川の方を指さした。「門限まであと二十分。十分だけ遠回りしない？」",
 "你们在河边把话说完。回去时，{p}走向另一边，走出几步又回过头，认真地朝你挥了挥手。这次谁也没有说顺路。|You finish saying goodbye by the river. A few steps down the other path, {p} turns to give you a proper wave. For once, neither of you pretends to be going the same way.|川辺で別れの言葉を交わした。反対の道を少し歩いてから、{p}が振り返って大きく手を振った。今日はどちらも「帰り道が一緒だから」とは言わなかった。",
 "“那就试试异地吧。”你们一起按下提交。后来，教学楼一楼挂出了那张照片。车窗里，一个人刚打完哈欠，另一个已经张开了嘴。下面并排印着你们的名字。|“Let’s try long distance.” You press Submit together. Weeks later the photo hangs in the main hall. In the bus window, one of you is finishing a yawn and the other is just starting. Both names are underneath.|「遠距離、やってみよう」一緒に応募ボタンを押した。後日、校舎の一階に飾られた写真。バスの窓には、あくびを終えた顔と、つられて口を開けた顔。その下に二人の名前が並んでいた。",
 "“我还没想好。下周三，等我安顿好了，咱们再谈一次，好吗？”你在相册的空白页上写下了星期三。{p}接过笔，又添了两个字。晚上。|“I’m still figuring it out. Could we talk on Wednesday, once I’m settled?” You pencil Wednesday onto a blank page. {p} takes the pen and adds one word. Evening.|「まだ決められない。落ち着いたら、来週の水曜にもう一度話さない？」白いページに水曜日と書いた。{p}がペンを受け取って、その横に「夜」と書き足した。",
 "“我知道你有你的理由。可有时候，我只是想把话说完。”这一次，你听完了。末班车从站牌前开走，{p}轻声说：“我们就到这儿吧。”|“I know you had your reasons. Sometimes all I wanted was to finish a sentence.” This time, you listen to the end. The last tram pulls away. “I think we should stop here.”|「理由があったのは分かるよ。ただ、最後まで話を聞いてほしい時もあった」今度は最後まで聞いた。最終電車がホームを離れた。「もう、ここまでにしよう」",
 "“最近连见面都让我紧张。我想先一个人待一阵。”第二天，你独自走到河边，习惯性地往长椅的一侧挪了挪。坐了一会儿，你把背包放在了身边。|“Even meeting up makes me nervous lately. I need some time on my own.” The next day you sit by the river and slide over to make room out of habit. After a while you put your bag beside you.|「最近、会うのも緊張するんだ。しばらく一人でいたい」翌日、川辺のベンチに座って、いつもの癖で少し端に寄った。しばらくして、隣にかばんを置いた。"
].map((x,i)=>[CampusStory.ends[i][0],L(x)]);
function closeMonth(i){
 const choice=s.turns.at(-1)?.tag,body=endings37[i][1];
 if(i===2||choice==="x")return body;
 const pre=choice==="v"?L("截止时间到了，你们还是没按下提交。|The deadline passes without either of you pressing Submit. |応募ボタンを押さないまま締め切りを迎えた。"):choice==="a"?L("你们把照片留在了自己的相册里。|You keep the photo just for yourselves. |写真は二人のアルバムだけに残した。"):L("投稿的页面关了。|You close the submission page. |応募画面を閉じた。");
 const answer=i===1?choice==="b"?L("“我想过了。还是分开吧。”|“I’ve thought it over. Let’s part here.” |「考えてみたけど、やっぱり別れよう」"):L("“我知道你想继续。可是，我有点撑不住了。”|“I know you want to keep trying. I don’t think I can.” |「続けたい気持ちは分かったよ。でも、もう頑張れそうにないんだ」"):["","",""];
 return body.map((x,k)=>pre[k]+answer[k]+x)
}

// Each cue refers to an exchange in this save. A repair doesn't rewrite the first answer.
const echoes={"2":["a","老师还答应了","那次组会后，你说自己不小心把老师叫成了妈妈。现在想起来，还觉得尴尬吗？|After that presentation you told me you accidentally called your professor Mum. Does it still feel embarrassing?|この前の発表で先生をお母さんって呼んじゃった話、今も恥ずかしい？ / “现在倒觉得挺好笑的。那天你肯听我说完，我就没那么难受了。”|“I can laugh about it now. It helped that you listened to me.”|「今は笑えるよ。あの日、最後まで聞いてくれて、少し楽になった」"],"4":["v","好多了","上次练习发言时，我们把群消息静音了两分钟。那样舒服一点吗？|We muted the group chat during rehearsal. Did it help?|練習の時に通知を切ったよね。少し楽だった？ / “嗯，安静下来以后就能专心了。”|“Yes. The quiet helped me focus.”|「うん。静かになって集中できた」"],"8":["a","放慢了语速","上次彩排时，我按你的意思举起手指提醒时间。那样有帮助吗？|I gave the one-minute signal you asked for during rehearsal. Did it help?|リハーサルで頼まれた通り合図をしたよね。役に立った？ / “嗯，既提醒了我，又没有打断我。”|“Yes, it reminded me without interrupting.”|「うん。話を遮らずに知らせてくれた」"],"11":["v","我拍完就来","那天你去拍照，我在图书馆给你留了靠窗的位置。你喜欢那样的安排吗？|I saved a window seat while you went to take photos. Did that arrangement work for you?|写真を撮りに行った日、窓際の席を取っておいたよね。あれでよかった？ / “喜欢。可以自己拍照，回来又能见到你。”|“Yes. I could take photos on my own and still meet you later.”|「うん。一人で写真を撮って、その後に会えたから」"],"14":["v","失眠报告","上次你让我只帮你圈错字，我们发现报告标题差点写错。后来改好了吗？|We found a typo in your report title when you asked me to proofread. Did you fix it?|前にレポートのタイトルの誤字を見つけたよね。直せた？ / “改好了。谢谢你只帮我找错字，内容还是我自己完成的。”|“Yes. Thanks for checking the typos and letting me finish it myself.”|「直せたよ。内容は自分で仕上げられた。ありがとう」"],"17":["a","松开了捏皱的车票","面试前我提到你用白板的故事讲得很好。后来有用上吗？|Before the interview I mentioned your whiteboard story. Did you use it?|面接前にホワイトボードの話を勧めたよね。使えた？ / “嗯，想起练习的时候，就没那么慌了。”|“Yes. Remembering our rehearsal helped me feel calmer.”|「うん。練習を思い出して落ち着いた」"],"22":["v","找到了","上次我们一起在邮箱里找到了录取通知，你现在还记得放在哪儿吗？|We found the offer email together. Do you remember where it is?|一緒に採用メールを探したね。今はどこにあるか覚えてる？ / “记得，就在星标邮件里。”|“Yes, in my starred mail.”|「うん。スターを付けたメールにあるよ」"],"25":["v","现在好多了","说明会那天，我们安静地听了一首歌。你觉得那样休息有用吗？|We listened to a song quietly after your orientation. Did it help you rest?|説明会のあと一緒に曲を聴いたよね。少し休めた？ / “嗯，不用马上说话就有人陪着，挺舒服的。”|“Yes. It was nice to have company without needing to talk.”|「うん。話さなくても一緒にいられてよかった」"],"28":["a","这么小都被你找到了","你在相册封底写了‘再绕十分钟’，我只念给你听。那句话有什么特别的意思吗？|You wrote 'Ten more minutes' in the album and I read it just to you. What does it mean to you?|アルバムの「あと十分、遠回りしよう」にはどんな意味があるの？ / “就是想和你再多待一会儿。谢谢你把它留给我们两个人。”|“I wanted a little more time together. Thanks for keeping it between us.”|「もう少し一緒にいたいってこと。二人だけの言葉にしてくれてありがとう」"]};
function ourMemory(){
 const used=s.trace.filter(e=>e.kind==='night'&&e.tag==='r'&&!e.declined);
 for(const e of [...s.trace].reverse()){
 const item=echoes[e.day+1];
 if(e.kind!=='quick'||!item||e.tag!==item[0]||!Array.isArray(e.text)||!e.text[0]?.includes(item[1]))continue;
 const option=parseOption('r '+item[2]);
 if(!used.some(u=>u.choice?.[0]===option.choice[0]))return option;
 }
}
function secondTry(){
 const options={
  2:"刚刚打岔了。组会上发生什么了？|Sorry I cut in. What happened at the meeting?|遮ってごめん。発表で何があったの？ / “其实是上台时闹了个笑话。你别笑我啊。”|“I made a fool of myself up there. Promise you won’t laugh?”|「実は発表の時に失敗しちゃって。笑わないでね」",
  4:"咱们先关掉通知，再练一次？|Shall we mute the chat and try again?|通知を切って、もう一度練習しようか？ / “好。让我从第一句开始。”|“Okay. From the top.”|「うん。最初の一文からね」",
  8:"再来一遍？剩一分钟就给你打手势。|Another go? I’ll signal with one minute left.|もう一回どう？ 残り一分で合図するよ。 / “这次让我把最后一段讲完哦。”|“Let me get to the end this time, okay?”|「今度は最後まで話させてね」",
  11:"刚才没听清。还需要靠窗的座位吗？|I missed that. Do you still need a window seat?|聞きそびれた。まだ窓際の席、必要？ / “我找到座位啦。谢谢你又问了一次。”|“I found one. Thanks for checking back.”|「もう見つけたよ。もう一度聞いてくれてありがとう」",
  14:"我重新看一遍，只圈错字，好吗？|Can I try again and just mark typos?|もう一度、誤字だけ見てもいい？ / “嗯。还好我没关文档。”|“Yes. Good thing the file’s still open.”|「うん。まだファイルを閉じてなくてよかった」",
  17:"想起来了，讲白板那段最生动。|It’s the whiteboard story. That’s your strongest one.|やっぱりホワイトボードの話が一番伝わるよ。 / “刚坐下就看到你这条。好，就讲它。”|“I just found my seat. I’ll go with that one.”|「今、席に着いたところ。うん、それにする」",
  22:"先别翻箱子。咱俩一起搜邮件？|Before we unpack, shall we search your inbox?|荷物を出す前に、メールを一緒に探そうか？ / “嗯，先试试公司名。”|“Let’s try the company name.”|「うん、会社名で探してみよう」",
  25:"刚刚没听明白。一起听首歌吧？|I missed what you needed. Can we listen to a song now?|さっきは気づけなくてごめん。一曲聴こうか？ / “好。让我挑一首慢的。”|“Okay. Let me pick a slow one.”|「うん。ゆっくりした曲を選ぶね」",
  28:"刚才是我没留心。我想听你说说那句话。|I wasn’t paying attention. Can you tell me about that line?|ちゃんと聞けてなかった。あの一行のこと、教えてくれる？ / “我写的是‘再绕十分钟’。以后先问过我，再给别人看，好吗？”|“I wrote ‘Ten more minutes’. Please ask before showing anyone else, okay?”|「あと十分、遠回りしようって書いたんだ。ほかの人に見せる前には聞いてね」"
 };
 return parseOption("a "+options[s.day+1])
}


const clean=x=>T(x);
function chapterTurn(){
 const d=s.day,j=Math.floor(d/10),type=D.style(s),high=s.stats[0]>=60;
 const title=[L("合照的另一半|The other half|写真のもう半分"),L("下一站，异地？|Can we do long distance?|次は遠距離？"),L("署名栏|Whose names go on the photo?|署名欄")][j];
 const situation=[
 ["在一起第十天，你们把第一张合照放大。{p}笑了：“你闭着眼，倒显得我那剪刀手还挺自然。”|You zoom in on the first photo. {p} laughs. “With your eyes closed, my peace sign almost looks natural.”|最初の一枚を拡大して{p}が笑った。「目を閉じてくれたおかげで、こっちのピースが自然に見えるね」","翻到第一张合照，{p}小声说：“你一张都没给我点过赞呀。”|Ten days in, {p} notices you never liked the first photo.|付き合って十日。最初の写真にあなたの「いいね」がないことに、{p}が気づいた。","翻到合照，{p}没有勾选“公开展示”。|{p} stops at the selfie and leaves the public display box unchecked.|二人の写真を見て、{p}は「公開する」にチェックを入れなかった。","{p}连发了三次合照，又一张张撤回。|{p} sends the selfie three times, unsending each copy.|{p}から写真が届いては、すぐに消える。これで三度目だ。","相册更新停了。{p}问：“我们拍照时比平时还开心，奇怪吧？”|Neither of you has added a photo in a while. “Do you ever think we look happier in the pictures?”|アルバムの更新が止まった。「写真の中の二人の方が楽しそうって、なんか変だね」"],
 ["实习结果明天公布。{p}已经查好了两边的车次。|Results come tomorrow. {p} has checked trains both ways.|インターンの結果が出るのは明日。{p}はもう行きと帰りの電車を調べていた。","实习结果明天公布。{p}问了两次：“如果我走了，你还会等我吗？”|Results tomorrow. For the second time, {p} asks, “Will you still be here if I go?”|明日はインターンの結果が出る。「離れても待っててくれる？」そう聞かれるのは今日二度目だ。","提到要不要每天视频，{p}摇摇头。“换个城市，我也需要自己的节奏。”|{p} hesitates at the idea of calling every day. “I need my own rhythm in a new city.”|毎晩のビデオ通話を提案すると、{p}は首を振った。「新しい街では自分のペースも大切にしたい」","{p}刚说想天天见，又说别约定太多，怕自己做不到。|{p} wants to see you daily, then worries about promising too much.|毎日会いたい。でも守れない約束は怖い、と{p}は言った。","想到实习可能把你们分开，{p}问：“隔着屏幕，吵架会不会更累？”|With distance looming, {p} asks, “Will fighting over a screen wear us out?”|離れて暮らすかもしれない。「画面越しのけんかって、もっと疲れるかな」"],
 ["投稿页面只差署名。{p}把键盘推到中间，眼里带着笑。|Only the byline is blank. Smiling, {p} slides the keyboard between you.|残るは署名だけ。{p}が笑ってキーボードを真ん中に置いた。","最后一页，{p}的名字打了又删。“以后你的照片里，还会有我吗？”|{p} keeps deleting a name. “Will I still be in your pictures next month?”|署名欄に名前を打っては消す。「来月もこうして一緒に写真、撮れるかな？」","{p}把单人照和合影分开。“我怕最后连自己想拍什么都忘了。”|{p} separates your portraits. “I don’t want to forget what I wanted to photograph.”|一人で写っている写真とツーショットを分け始めた。「自分が何を撮りたかったのか、忘れそうで怖いんだ」","{p}既舍不得合影，又不敢签下两个人的名字。|{p} holds onto the selfie, hesitant to put down both names.|写真は手放せない。でも二人の名前を書くのはためらっている。","今晚就要截稿了。{p}低声说：“要不要先谈谈我们还想不想继续？”|The deadline is tonight. “Can we talk about whether we both want to keep going?”|締め切りまであと10分。「この先も一緒にいたいかどうか、ちゃんと話さない？」"]
 ][j][type];
 const question=high?L("“你呢？你怎么想？”|“How do you feel about it?”|「どう思う？」"):L("{p}犹豫了一会儿，等你先开口。|{p} hesitates, waiting for you to speak.|{p}は少しためらい、あなたの言葉を待った。");
 const sets=[
 ["a 我挺喜欢里面的我们，你呢？|I love that picture of us. Do you?|この二人、好きだな。君は？ / “我也喜欢。就这张，别换了。”|“Me too. Let’s keep this one.”|「うん、この一枚にしよう」","v 我们各挑一张，一起选怎么放。|Let’s each choose one and decide together.|一枚ずつ選んで、一緒に決めよう。 / “我想选第一张。你呢？”|“I’d pick the first. What about you?”|「最初のがいいな。そっちは？」","y 你别纠结了，我来定。|Leave it. I’ll decide.|もういいよ。こっちで決めるから。 / {p}缩回了指着屏幕的手。|{p} pulls back from the screen.|画面を指した手が引っ込んだ。"],
 ["v 先约一次通话，再慢慢调整。|Let’s try one call and see how it goes.|まず一回、電話する日を決めよう。あとは様子を見ながらでどう？ / “好，先找个晚上试试。”|“One day at a time.”|「じゃあ一日試してみよう」","a 去不去你做主，我都想认真谈下去。|It’s your decision. I want us to keep trying.|行くかどうかは任せるよ。どっちでも、これからも一緒にいたい。 / {p}长长地舒了一口气。|{p} takes a long breath.|長く息を吐いた。","x 想去就是没认真考虑过我。|If you really want to go, where does that leave me?|行きたいってことは、こっちのことなんか考えてないんだね。 / 你们各自看着一张不同的时刻表。|You both go quiet, each staring at a different timetable.|別々の時刻表を見つめた。"],
 ["v 咱俩一起署名吧。异地恋，我也想试试。|Let’s put both our names on it. I want to give long distance a try.|連名で出して、遠距離も試したい。 / “你愿意，我很高兴。也让我再想一会儿，好吗？”|“I need a minute to think too.” The cursor keeps blinking.|「少し考えさせて」カーソルが点滅する。","a 照片就留给咱们吧。以后我还想和你在一起。|Let’s keep the photo just for us. I still want to be together.|この写真は二人だけのものにしよう。これからも一緒にいたいな。 / {p}把两张车票压在相册里。|{p} tucks the tickets inside the album.|あの日の切符を二枚、そっとアルバムに挟んだ。","b 我还没想好，能再给彼此一点时间吗？|Let’s give each other a little time.|答えは急がず、少し時間を置こう。 / {p}合上电脑。“先把今晚聊完吧。”|“Can we talk it over tonight first?”|「まずは今夜、話そう」","x 我想就走到这里。|I think we should break up.|ここでお別れしたい。 / 你们把相册复制成两份。|You make two copies of the album.|アルバムをコピーして、一冊ずつ持ち帰ることにした。"]
 ];
 return {type,mode:"turn",ref:0,title,body:L(situation).map((x,i)=>(/[？?][”」]?$/u.test(x)||high&&type>0)?x:x+(i===1?" ":"")+question[i]),choices:sets[j].map(parseOption)}
}
function parseOption(x){const [choice,text]=x.slice(2).split(" / ");return {tag:x[0],choice:L(choice),text:L(text)}}
const nightMenu=[
 ["r","回忆被照顾的时刻|Recall feeling cared for|支えてもらった記憶","“我也想起来了。”{p}把一个很小的细节讲了两遍。|“I remember too.” {p} tells the same tiny detail twice.|「思い出した」小さなことを二度話してくれた。"],
 ["i","想象相互陪伴的以后|Imagine being there for each other|支え合う未来を想像","“等一下，我要给这个画面加点东西。”{p}说着说着笑了。|“Wait, I want to add something.” {p} starts laughing.|「待って、そこに一つ足したい」話しながら笑い出した。"],
 ["a","我今天也有点怕被丢下，想听听你的心情。|Today I got scared you might leave. How did you feel?|今日、置いていかれそうな気がして怖かったんだ。そっちはどうだった？","“听你这么说，我也敢说害怕了。”|“I’m scared too. I didn’t know how to say it until you did.”|「実はこっちも怖かった。先に言ってくれて、やっと言えたよ」"],
 ["v","我想静一会儿。明早醒来给你留言。|I need a little time to myself. I’ll text you in the morning.|少し一人になりたい。朝、連絡するね。","“好，明早见。”你们把手机放到了枕边。|“Talk tomorrow.” You each put your phone down by your pillow.|「うん、また朝に」スマホを枕元に置いた。"],
 ["x","我不安。你得再保证一次不会离开。|I’m scared. Promise again you’ll never leave.|不安だから、離れないってもう一度約束して。","“我想让你放心，但好像怎么保证都不够。”|“I want you to believe me. I just don’t know what else I can promise.”|「安心してほしいけど、何度約束しても足りない気がする」"],
 ["y","我不想说了，直接挂断。|I’m done talking. I’m hanging up.|「もう話したくない」と電話を切る。","电话挂断了。那天晚上，你们没再通话。|The call ends. Neither of you calls back that night.|電話が切れた。その夜はもう話さなかった。"]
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
function resume(){({s,ux}=saved);RelationshipLooks.at(s);save();render()}
function begin(){
 if(!Number.isInteger(config.g)||!Number.isInteger(config.pg))return;
 const c={...config};["name","pname"].forEach((k,i)=>c[k]=c[k].trim()||defaults()[i]);
 for(const r of [0,1]){const k="age"+r,n=Number(c[k]);c[k]=Number.isInteger(n)&&n>=18&&n<=99?String(n):"";}
 delete c.profileOpen;
 s=D.start(c);RelationshipLooks.at(s);ux={at:5,games:{},notes:{},found:[],recap:{},tutorial:0};stage("guide")
}
function render(){
 ({guide:()=>guide(ux.tutorial),morning,world:story,map:campus,activity:activity,refuse,story,night,wall,compose,sleep,result,reaction,letter:()=>letter(ux.page),report:()=>report(s.reports.at(-1),true),ending:endScene})[ux.stage]()
}
function sheet(html,cls=""){
 const nightime=["night","letter","sleep","report","wall","compose"].includes(ux.stage)||["night","letter","screen"].includes(ux.last?.kind)&&ux.stage==="reaction";
 view("june "+cls+(nightime?" afterdark":""),header()+`<section class="spread"><div class="vignette"><b>0${1+Math.floor(s.day/10)}　${chapter()}</b><div class="duet">${portrait(0,s.cfg,"")}${portrait(1,s.cfg,ux.stage==="reaction"?(ux.last?.change?.[0]>0?"high":ux.last?.change?.[0]<0?"low":""):"")}</div></div><article class="paper36">${html}</article></section>`)
}
const explain=()=>[
 [I("cam"),t("先约个会吧","Ask them out","まずはお誘い"),t("每天早上选一项想和恋人做的事。对方答应后，点击地图上的约会地点。恋人也可能想休息，或留一点自己的时间。","Each morning pick a date. Tap your destination to meet up. Some days your partner may need time alone.","朝はデートに誘ってみよう。約束できたら地図の行き先をタップ。一人になりたい日もあるよ。")],
 [I("chat"),t("听听对方需要什么","Listen for a need","どうしてほしいのかな？"),t("恋人会和你分享开心的事，也会向你诉说烦恼。选一句你想说的话，看看恋人的心情和反应。有些时候，恋人会等着你的回应。就像平时聊天一样，跟着直觉回答吧。","Your partner shares joys and worries with you. Choose what you want to say and see how they feel and respond. Sometimes your partner is waiting for an answer. Respond naturally, as you would in a real conversation.","恋人との会話で、自分ならどう答えるか選んでみよう。恋人の気持ちや反応がわかるよ。返事を待っている時もあります。普段の会話のように、直感で答えてみよう。")],
 [I("heart"),t("看看恋人的心情","Check in","恋人の気持ち"),t("点击左上角的爱心，就能查看恋人的心情和关系状态。每五天一起回顾相处的变化，每十天还会收到恋人的来信。","Tap the heart for security and satisfaction. Every five days, check longer-term anxiety and avoidance. Every ten days a message arrives.","左上のハートで安心感や満足度をチェック。5日ごとに不安と回避の変化を振り返ろう。10日ごとに恋人からメッセージが届くよ。")]
];
function guide(i){const [pic,title,text]=explain()[i];sheet(`<div class="guideLabel"><b>${I("book")} ${guideTitle()}</b><span>${i+1} / 3</span></div><h2>${pic} ${title}</h2><p>${text}</p><div class="row">${i<2?btn("go-morning",t("跳过","Skip","スキップ")):""}${next(i<2?"guide":"go-morning",i<2?t("下一步","Next","次へ"):t("第一天，起床！","Wake up on day one","最初の朝へ"))}</div>`,"learn")}
function how(){open(backToBook()+`<h2 class="guideIndex">${guideTitle()}</h2>`+explain().map(([pic,title,body])=>`<h3>${pic} ${title}</h3><p>${body}</p>`).join(""))}
function method(){
 open(backToBook()+`<h2>${t("从研究到游戏","From research to play","研究からゲームへ")}</h2><p>${t("安全感会随情境改变。游戏让初始依恋焦虑和回避影响波动大小，让此刻的安全感缓冲冲突、放大相互支持的体验。","Security fluctuates. Here initial anxiety and avoidance change the size of fluctuations, and current security softens conflict and amplifies support.","安心感は揺れ動きます。ゲームでは初期の不安と回避が振れ幅を変え、今の安心感が衝突を和らげ、支え合いの効果を高めます。")}</p><p>${t("每五天统计安全感净变化，根据互动涉及自信与接纳、可靠与自主的比重，结合这些体验的好坏调整两个特质。每十天的关键情节和来信都取决于这段关系的走向。","Every five days the net shift in security is weighted by experiences of acceptance versus reliable support. Each trait also tracks the quality of those experiences. Turning points and letters reflect your relationship.","5日ごとに安心感の変化を振り返ります。受け入れてもらえたか、相手を頼れたかによって、不安と回避への影響が変わります。節目の出来事やメッセージには、それまでの関係が反映されます。")}</p><p>${t("计时、分值、五天周期、环境和结局都是创作设定。笔记中的研究结果不等同于现实中的因果预测，也不能据此判断自己或伴侣的依恋类型。","Timers, scores, cycles, context and endings are fictional. Research findings neither predict individual outcomes nor diagnose attachment.","制限時間、点数、周期、環境、結末は創作です。研究結果から個人の未来や愛着タイプは判断できません。")}</p>`+btn("index",shelf()))
}
const outings=[
 ["film",7,0,"校园电影|Campus cinema|学内上映会","电影散场，借海报墙拍张纪念照。|Take a souvenir photo by the film poster.|映画の後はポスター前で記念撮影。"],
 ["gift",0,11,"逛街淘书|Go book shopping|街で本探し","在街角的旧书店，帮忙整理一摞书。|Help sort books at a secondhand shop.|街角の古本屋で本の整理を手伝おう。"],
 ["food",2,6,"一起吃饭|Share a meal|一緒にご飯","猜猜食堂循环播放的旋律。|Can you play the tune on repeat in the dining hall?|学食で流れているあの曲、弾けるかな。"],
 ["tea",1,1,"喝奶茶|Get bubble tea|お茶しよう","店员把调饮台让给了你们。|The barista points out two seats at the counter.|今日は二人で一日店員に挑戦。"],
 ["bridge",6,2,"沿河散步|Walk by the river|川辺を散歩","石桥上起风了。|The wind picks up on the bridge.|石橋の上に風が吹く。"],
 ["book",5,26,"户外自习|Study outside|外で自習","复习十分钟，拍猫半小时。|Ten minutes studying. Thirty photographing cats.|勉強は10分、猫の撮影は30分。"]
].map(([icon,goal,game,name,note])=>({icon,goal,game,name:L(name),note:L(note)}));
const outing=()=>outings[date().j];
function morning(){
 const intro=s.day===0?t("昨天，你们绕了十分钟远路去买奶茶。回来的路上，终于把“下次一起”说成了“我们交往吧”。","Yesterday you walked ten extra minutes for tea. On the way back “next time” turned into “let’s date”.","昨日、二人でミルクティーを買いに10分だけ遠回りした。帰り道、いつもの「また今度」が、ついに「付き合おう」に変わった。"):s.day===10?t("相册的第二页空着。这个学期，除了合照，还想留下什么？","A blank album page. What else would you save from this term?","アルバムの2ページ目はまだ真っ白。今学期、ツーショットのほかに何を残そうか。"):s.day===20?t("手机震了一下。今天实习结果就要公布了。","The phone buzzes. Internship results are due today.","スマホが震えた。今日はインターンの結果発表だ。"):"";
 sheet(`<small>07:40 · ${nameDay()}</small><h2>${t("早安，","Morning, ","おはよう、")}${me()}</h2>${intro?`<p>${intro}</p>`:""}${townDetail(s.cfg,s.day)?`<p class="townScene38">${esc(townDetail(s.cfg,s.day))}</p>`:""}${s.day===0&&profiles(s.cfg)?`<div class="profileList38">${profiles(s.cfg)}</div>`:""}${ux.dawn?`<div class="wake">${T(ux.dawn.topic)}${change(ux.dawn.change)}</div>`:""}<h3>${t("今天想约恋人做什么？","What shall we do today?","今日は何する？")}</h3><div class="outings">${outings.map((o,i)=>btn("invite-"+i,I(o.icon)+T(o.name),"outing")).join("")}</div>`,"morning")
}
function invite(j){
 s.closed=s.weather[s.day]===0;const p=D.plan(s,j);
 ux.goal=p.ok?"map":"refuse";stage(s.weather[s.day]!=null?"world":ux.goal)
}
function refuse(){
 const why=t(["今天有点累，想早点回去歇歇。","想留一点自己的时间。晚点聊好吗？","今天有事走不开。我们晚点联系？","今天先不出门啦，咱俩线上聊？"],["I’m worn out. Can we call it an early night?","I need time to myself. Talk later?","I’m tied up. Can we talk later?","Staying in today. Let’s talk online?"],["今日は頭がいっぱいで。ちょっと一人でぼーっとしたいな。","一人の時間がほしい。後で話そう？","今日は用事があって。後でいい？","今日は出かけずに、後でオンラインで話そう？"])[date().why];
 sheet(`<small>${lover()} · ${T(outing().name)}</small><h2>${t("今天先改约吧","A rain check","また今度にしよう")}</h2><p>${why}</p>${choices(cancelOpts,"rain")}`)
}
const cancelOpts=[
 "v 行，晚点有空再联系。|Sure. Talk when you’re free.|うん、時間ができたらね。 / “好。我忙完找你。”|“Okay. I’ll call you.”|「うん、落ち着いたら連絡するね」",
 "a 我有点失落，不过谢谢你告诉我。|I’m disappointed, but thanks for telling me.|残念だけど、教えてくれてありがとう。 / “我也想见你。”|“I miss you too.”|「会いたいのはこっちも一緒だよ」",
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
 const event=DateVariety54.at(s);
 if(event){
  const order=[0,1,2,3].map(k=>(k+s.day)%4);
  return sheet(`<small>${I(outing().icon)} ${T(outing().name)}</small><h2>${T(event.title)}</h2>${sceneBody(event)}<div class="stack dateVariety54">${order.map(k=>btn("dateevent-"+k,T(event.choices[k].choice),"bubble")).join("")}</div>`,"talk dateEvent54");
 }
 const o=outing(),day=o.game,fn=day===0?RiverCraft:[6,26].includes(day)?RiverExtra:RiverPlay;
 view("activity",`${header()}<div class="frame"><section class="sheet arcade"><div class="ticket"><b>${I(o.icon)}${T(o.name)}</b>${btn("skip",t("轻松约会","Just hang out","のんびり過ごす"))}</div><p class="activity-purpose">${T(o.note)}</p><div id="task"></div></section></div>`);
 cleanup=fn($("#task"),{...s.cfg,day,l,me:s.cfg.name,partner:s.cfg.pname,done:({stars=2})=>dateDone(stars),lamp:{body:0,motif:0},play:k=>Music.play(k),sound:()=>sound})
}
const dateLines=[
 ["片尾的灯亮了。你们还在认真等一部纪录片的彩蛋。|The lights come on. You’re still waiting for a scene after the credits. It’s a documentary.|映画館の照明がついても、おまけ映像を期待して二人とも席を立たなかった。ドキュメンタリーなのに。","散场后你们给路边的猫配了一整段旁白。|You narrate a street cat’s life on the walk home.|帰り道、猫にナレーションを付けた。","椅子太软，谁也没看懂中间二十分钟。|Blame the seats. Neither of you saw the middle twenty minutes.|椅子が快適すぎて真ん中の二十分が抜けている。"],
 ["你们同时伸手去拿同一本书。店员看了看你俩，默默递过来两张书签。|You both reach for the same book. The bookseller takes one look at you and quietly hands you two bookmarks.|同じ本に二人の手が伸びた。店員さんが顔を見比べて、そっとしおりを二枚くれた。","书里夹了张旧车票。你们开始猜它的终点。|An old ticket falls out. You guess its destination.|古い切符を見つけて、行き先を当てっこした。","为了免邮，你们走了三公里。|You walk three kilometres to save on delivery.|送料を節約しようと、本を抱えて3キロ歩いた。"],
 ["最后一只饺子被礼让了六次，终于凉了。|Six polite offers later the last dumpling is cold.|最後の餃子を六回譲り合ったら冷めた。","阿姨多给了一勺。“你俩复习费脑。”|“Studying takes fuel.” The cook adds a scoop.|「勉強には栄養よ」一さじおまけしてくれた。","你们给食堂的汤打分。满分十分，水分十一分。|Soup of the day gets eleven out of ten for water content.|スープが薄すぎて、二人とも水を飲むのを忘れた。"],
 ["一杯写着少糖，另一杯写着少生气。|One cup says less sugar. The other says less stress.|一口交換したら、二人とも相手の方が好きだった。そのまま交換成立。","你们排队太久，背会了整张菜单。|By the time you reach the front of the queue, you both know the menu by heart.|並んでいる間にメニューを暗記した。","就为一粒珍珠，你们研究了五分钟吸管角度。|You spend five minutes chasing one tapioca pearl with your straw.|最後の一粒を求めてストローの角度を五分研究。"],
 ["你们越走越慢，路灯一盏盏地赶上来。|You slow down and watch the streetlights come on, one by one.|少しゆっくり歩いていたら、川沿いの街灯が一つずつ灯り始めた。","一只小狗加入散步，走了半圈才发现带错了人。|A dog walks you halfway before noticing it has the wrong humans.|ずっと後ろをついてきた犬が、半周したところで飼い主を間違えたことに気づいた。","今天也同意了绕远路的提案。全票通过。|The motion to take the long way passes unanimously.|本日の遠回り案も全員一致で可決。"],
 ["猫把尾巴压在重点上。明天就考这里吧。|The cat marks a passage with its tail. Likely exam material.|しっぽで示された箇所はきっと試験に出る。","你们轮流给猫讲题。猫没有提出反对意见。|You tutor the cat in shifts. No objections raised.|交代で猫に授業の内容を説明した。質問はゼロ。あくびは三回。","复习搭子翻了个身，又睡了。|Your study buddy rolls over and goes back to sleep.|勉強仲間の猫は寝返りを打ってまた眠った。"]
];
function dateEvent54(k){
 if(ux.stage!=="activity")return;
 const event=DateVariety54.at(s),o=event?.choices[k];if(!o)return;
 (ux.games[s.day]??={}).dateEvent=event.id;
 const gain=[3,-2,-1,-3][k],like=[2,-1,-1,-2][k];
 const row=D.act(s,"date",o.tag,event.title,o.choice,o.text,0,{gain,like});
 row.need=event.need;row.understood=o.understood;row.responded=o.responded;row.dateEvent=event.id;
 showRow(row,"story")
}
function dateDone(n){
 if(ux.stage!=="activity")return;
 const p=date(),o=outing();ux.games[s.day]={stars:n};
 if(n&&[0,5].includes(p.j))s.photos++;
 const row=D.act(s,"date",n>=2?"k":"b",o.name,o.name,L(dateLines[p.j][p.variant]),0,{repeat:p.repeat});
 row.stars=n;showRow(row,"story")
}



const leaving=()=>s.day===29&&s.turns.at(-1)?.tag==="x";
const goodbyes=[
 "a 谢谢你认真喜欢过我。|Thank you for caring about me.|大切にしてくれてありがとう。 / “这一个月，我会记得的。”|“I’ll remember this month.”|「この一か月のこと、きっと忘れないよ」",
 "v 我们都不用急着说再见。|We don’t have to rush our goodbye.|お別れの言葉は、急がなくていいよ。 / “嗯，我想再坐一会儿。”|“I’d like to sit here a little longer.”|「うん、もう少し座っていたい」",
 "y 不再解释，收好手机。|Put the phone away without a word.|何も言わずにスマホをしまう。 / 还有几句话停在输入框里。|A few words remain unsent.|送れなかった言葉が残った。"
].map(parseOption);
const farewells=[
 "a 那些开心的日子，对我也很重要。|The good days mattered to me too.|一緒に笑った日々は、これからも大切な思い出だよ。 / “嗯。那我就好好记住它们。”|“I’ll keep those memories close.”|「うん。大切に覚えておくね」",
 "v 我尊重你的感受。照顾好自己。|I hear you. Take care of yourself.|気持ち、受け取ったよ。元気でね。 / “你也是。”|“You too.”|「そっちもね」",
 "y 到这里就好。|Let’s leave it here.|もうここまでにしよう。 / 对话慢慢安静下来。|The chat goes quiet.|静かに会話が終わった。"
].map(parseOption);
const kindReplies=[
 "a 那我们轮流说，不急着给建议。|Let’s take turns and hold off on advice.|お互い、まずは最後まで聞こう。アドバイスはその後でいいよね。 / “成交。下次换我听你讲。”|“Deal. I’ll listen next time.”|「うん。今度はこっちが聞く番だね」",
 "a 忙起来我会先告诉你，大概几点能回来。|I’ll tell you when I expect to be free.|忙しい時は、何時ごろ戻れるか伝えるね。 / “那我就不用一直盯着屏幕了。”|“Then I can stop checking my phone.”|「それならずっと画面を見てなくて済むね」",
 "v 以后帮忙前我会先问，决定权留给你。|I’ll ask before helping. You decide.|手伝う前に聞くね。決めるのは君だよ。 / “嗯。需要的时候我会开口。”|“I’ll ask when I need you.”|「うん。必要な時は頼むね」",
 "v 好，我会问一声，也给你留点时间。|I’ll check in and leave you some room.|声をかけて、少し待つね。 / “慢一点就好。”|“Slow is good.”|「ゆっくりがいいね」",
 "v 好，暂停前先约好什么时候再聊。|Before we take a break, let’s agree on when to talk again.|休む前に、また話す時間を決めよう。 / “这样我就不会以为你走了。”|“That way I’ll know you’re coming back.”|「うん。もう話せないかもって心配しなくて済むね」",
 "a 那就从晚安开始吧。忙也发个小月亮。|Let’s start with a goodnight text. Even a moon emoji counts.|まずおやすみから。忙しい時は月の絵文字でも。 / “今晚的先给你。☽”|“Here’s tonight’s. ☽”|「今夜の分、送るね。☽」"
].map(parseOption);



const choices=(list,k)=>`<div class="stack">${list.map((o,i)=>btn(k+"-"+i,T(o.choice),"bubble")).join("")}</div>`;

const eventOf=n=>s.trace.find(e=>e.day===n-1&&["story","turn","quick"].includes(e.kind));
const madeUp=n=>s.trace.some(e=>e.day===n-1&&e.kind==="repair");
const warm=n=>["a","v","h"].includes(eventOf(n)?.tag)||madeUp(n);
function episode(){
 if(ux.stage==="world")return units["w"+s.weather[s.day]];
 const n=s.day+1,away=!date().ok;
 const base=endTen()?chapterTurn():units[n];
 const o={...base,choices:base.choices.map(x=>({...x}))};
 const body=x=>o.body=L(x),answer=(i,x)=>o.choices[i]=parseOption(o.choices[i].tag+" "+x);
 if(n===1&&away)body("约会改了期，晚上你们打了个视频电话。{p}截了张图，你刚好闭着眼，旁边还有个歪歪的剪刀手。“第一张合照……还留吗？”|Your date is postponed. On a video call that evening, {p} takes a screenshot. Your eyes are shut next to a lopsided peace sign. “Our first picture. Keep it?”|デートは延期。夜のビデオ通話で{p}が撮ったスクリーンショットには、目を閉じたあなたと斜めのピース。「初めてのツーショット……残す？」");
 if(n===6&&away)body("你把前两天试拍的照片发给{p}，手指挡住了三分之一的画面。回信里只有一个标题。《山的那边》。|You send {p} an old test shot. Your finger covers a third of it. A title comes back. Beyond the Mountain.|前に試し撮りした写真を送った。三分の一があなたの指だ。{p}から題名だけが返ってきた。「山の向こう」");
 if(n===4){
  if(warm(2))body("上次发完那几条语音，{p}决定再试一次。可组长刚在群里发了个皱眉的表情。“先帮我把通知关两分钟吧，我想练练开头。”|After talking to you the other day, {p} decided to try again. Then a frown arrived in the group chat. “Could you mute the chat for two minutes so I can practise the opening?”|この前話した後、{p}はもう一度挑戦することにした。そこへグループにしかめ顔の絵文字が届いた。「出だしを練習したいから、二分だけ通知を切ってくれる？」");
  if(away){
   body("视频接通了。组长在群里发了个皱眉的表情，{p}一直惦记着。“我想先练练开场白，你能教我怎么把通知关掉吗？”|On video, {p} keeps thinking about a frown in the group chat. “I need to practise. Can you show me how to mute the chat?”|ビデオ通話中も、グループのしかめ顔が気になる様子。「出だしを練習したいから、通知の切り方を教えてくれる？」");
   answer(0,"边演示边等对方关掉通知。|Walk {p} through muting the chat.|画面を見せながら通知の切り方を教える。 / “安静多了。先听我讲一遍？”|“Much quieter. Can I run it by you?”|「静かになった。一回聞いてくれる？」")
  }
 }
 if(n===7&&away)body("约会改天再说，摄影社的器材今天得还。{p}发来两箱器材的照片。“我还得准备试讲。要是自己搬两趟，怕是没空练了。”|The date can wait, but the club needs its equipment today. {p} sends a photo of two cases. “Two trips and I’ll have no time to rehearse.”|デートは延期でも、機材の返却は今日まで。二箱の写真が届いた。「一人で二往復したら、練習の時間がなくなりそう」");
 if(n===8){
  const ready=eventOf(7)?.tag==="h";
  if(ready||away)body((ready?"昨天腾出的时间总算没白费。|Yesterday’s extra practice paid off. |昨日、練習の時間が取れてよかった。":"||").split("|").map((x,i)=>x+L("{p}发来视频邀请。“我再练一遍。还剩一分钟时，能竖根手指提醒我吗？”|{p} starts a video call. “One more rehearsal. Hold up one finger when I have a minute left?”|{p}からビデオ通話。「もう一回練習するね。残り一分で指を一本立ててくれる？」")[i]).join("|"))
 }
 if(n===9&&warm(8))body("试讲顺利结束。{p}发来一条消息：“你那个手势比倒计时好用多了。”你问要不要吃点东西，收到一句“好的，老师”。三秒后，消息撤回了。|The talk goes well. “Your signal worked better than a timer!” You suggest a snack. {p} answers, “Yes, Professor.” Three seconds later the reply disappears.|発表は無事終了。「指の合図、タイマーより分かりやすかった！」おやつに誘うと「分かりました、先生」。三秒後、送信が取り消された。");
 if(n===11&&away){
  body("约会改天再说，{p}想先一个人出去拍照。“你也在看图书馆的预约页面吧？能帮我留个靠窗的座位吗？”|The date is off. {p} wants a solo photo walk. “Are you still on the library website? Could you reserve a window seat for me?”|今日は一人で写真を撮りたいという{p}から連絡が来た。「図書館の予約ページを見てるなら、窓際の席を取ってくれる？」");
  answer(0,"订好座位，把座位号发过去。|Book the seat and send the number.|席を予約して番号を送る。 / “谢谢，正好能看见那座桥。”|“Thank you. I’ll be able to see the bridge.”|「ありがとう。橋が見える席だね」");
  answer(2,"你自己订吧，我不管了。|Book it yourself. I’m done.|自分で取って。もう知らない。 / “嗯，那我自己看看。”|“Okay, I’ll take a look.”|「うん、自分で探してみる」")
 }
 if(n===12){
  if(eventOf(11)?.tag==="v")body("昨天你帮忙留的座位，成了{p}镜头里的主角。“那把椅子我拍了好几张。想选一张，用我自己的名字投稿。”|The seat you saved is the subject of {p}’s new photo. “I took a few shots of that chair. I’d like to submit one under my own name.”|昨日取っておいた席が、{p}の写真の主役になった。「あの椅子を何枚か撮ったんだ。一枚、自分の名前で出してみたい」");
  else answer(0,"你为什么会选这张？|What drew you to this shot?|どうしてこの一枚を選んだの？ / “那天我想自己待会儿，可看到空椅子，又有点想你。”|“I wanted time alone. Then I saw that empty chair and missed you.”|「一人になりたかったのに、空いた椅子を見たら会いたくなった」")
 }
 if(n===13&&away)answer(1,"我有点失落。再挑个咱们都空的日子？|I’m disappointed. Shall we find another day?|ちょっと残念。二人とも空いてる日を探そうか。 / 你们各自发来一张日历截图，圈的都是下周六。|Two screenshots. You’ve both circled next Saturday.|送り合ったカレンダーには、どちらも来週の土曜に丸が付いていた。");
 if(n===15&&eventOf(14)?.tag==="v")body("“昨天你圈的错字我都改好啦。”{p}刚交完报告，又转来一封外地的实习面试通知。“坐车要两小时。真去了，周末可能也回不来。”|“I fixed the typos you marked.” The report is in. Now {p} forwards an internship interview invite. “Two hours by train. I might not get home on weekends.”|「昨日、丸を付けてくれたところ、直したよ」レポートを出した{p}からインターン面接の案内が転送されてきた。「電車で二時間。週末も帰れないかも」");
 if(n===16){
  body("明天就要面试。{p}想讲上次投影仪坏了，自己用白板救场的事。可刚练到“我很擅长应对压力”，铅笔芯就断了三次。|The interview is tomorrow. {p} plans to tell the story of a broken projector and a whiteboard. Three pencil leads snap during “I work well under pressure.”|明日は面接。{p}はプロジェクターの故障をホワイトボードで乗り切った話をするつもりだ。「プレッシャーには強いです」と練習する間に、三回も芯が折れた。");
 }
 if(n===17&&!warm(16)){
  body("去面试的车快到了。{p}还有些紧张。“昨天练的那几个例子，你觉得讲哪一个最合适？”|The train is due. {p} still sounds nervous. “Which example from yesterday should I use?”|もうすぐ電車が来る。緊張した様子の{p}から「昨日練習した例の中で、どの話をするのがいいと思う？」と届いた。")
 }
 if(n===19&&eventOf(13)?.tag==="x")answer(0,"这次对好日期，挑个周末见面吧。|Let’s check the dates together this time.|今度は日付を確認して、週末に会おう。 / “那把日期发给我吧，我也记下来。”|“Send me the date. I’ll write it down too.”|「日付を送って。私も予定に入れるね」");
 if(n===22&&away){
  body("视频里，{p}刚把行李箱拉上，突然想起还没找到录取通知。“先帮我想个邮箱搜索词吧，我不想再翻一遍箱子了。”|On video, {p} zips up the case. “I can’t find the offer letter. What should I search for in my inbox? I’d hate to unpack.”|ビデオ通話の向こうで{p}が荷造りを終えた。「採用通知がない。メールで何て検索すればいいかな。荷物を出し直したくないよ」");
  answer(1,"让对方把箱子倒出来找。|Suggest emptying the case.|荷物を全部出してみたらと言う。 / “可我刚收拾完……”|“But I’ve just packed…”|「せっかく詰めたのに……」");
  answer(2,"我就说早点打印吧。|I told you to print it earlier.|だから早く印刷してって言ったのに。 / “嗯，我自己再找找。”|“Okay. I’ll keep looking.”|「うん、もう少し自分で探すね」")
 }
 if(n===24&&eventOf(5)?.tag==="a")body("还记得{p}最想拍的公交车窗吗？你们总算拍到了，连两个人打哈欠的样子都映得清清楚楚。“这几张，真的能拿去参展吗？”|Remember that bus window {p} wanted to photograph? You got the shot, right down to both your yawns. “Can we really show these?”|{p}が撮りたがっていたバスの窓。ようやく撮れたけど、二人のあくびまでくっきり。「これ、本当に展示していいかな？」");
 if(n===24&&away)body("你们翻出上周在公交车上连拍的照片。车窗里，两个人正一个接一个地打哈欠。“这样的照片也能拿去参展吗？”|You look through last week’s bus photos. In the window the two of you yawn one after the other. “Can we really exhibit this?”|先週バスで連写した写真を見返すと、窓には順番にあくびをする二人。「これ、写真展に出してもいいのかな？」");
 if(n===25&&away)body("四个小时的说明会刚结束，{p}发来一首歌。“先别问我开了什么会。咱们数到三，一起按播放，好吗？”|After a four-hour orientation, {p} sends a song. “Can we save the questions and press play together on three?”|四時間の説明会を終えた{p}から曲が届いた。「何の話だったかは後にして、せーので一緒に再生しない？」");
 if(n===28){
  body("相册终于排好了。{p}发来一张封底的截图。“右下角有一行小字，能念给我听吗？这句话只写给你，别发到群里哦。”|The layout is finished. {p} sends a screenshot of the back cover. “Can you read out the tiny line at the bottom right? It’s just for you. Please don’t share it with the group.”|レイアウトが完成し、裏表紙の画像が届いた。「右下の小さな文字を読んでくれる？ 君だけに書いたから、グループには送らないでね」")
 }
 if(n===29&&eventOf(28)?.tag==="y"&&!madeUp(28))body("昨晚你把封底转进群后，{p}就没再发照片。今天终于来了消息。“我不想再为投稿吵了。可去实习之前，咱俩的事能谈谈吗？”|After you shared the back cover, {p} stopped sending photos. Today a message arrives. “Let’s leave the exhibition aside. Can we talk about us before I go?”|裏表紙をグループに送ってから、{p}の写真が途絶えた。今日ようやく「展示のことはもういい。出発前に二人のことを話せる？」と届いた。");
 if(n===30&&away)o.body=o.body.map((x,i)=>L("白天没能见面。晚上你们约在机房，最后看一遍参展的照片。|You couldn’t meet earlier. That evening you meet in the computer lab to review your entry. |昼に会えなかった二人は、夜、パソコン室で応募する写真を見直した。")[i]+x);
 return o
}
const today=episode;
function sceneBody(o){
 const raw=o.body[l],idx=raw.lastIndexOf(l===2?"「":"“");
 if(idx<0||o.mode==="turn"||!raw.endsWith(l===2?"」":"”"))return `<p class="context37">${T(o.body)}</p>`;
 const intro=raw.slice(0,idx).trim();
 if(/[：:、,]$/.test(intro)||intro&&!/[。.!?！？]$/.test(intro))return `<p class="context37">${T(o.body)}</p>`;
 const speech=raw.slice(idx+1,-1);
 if(!speech||speech.includes(l===2?"」":"”"))return `<p class="context37">${T(o.body)}</p>`;
 return `${intro?`<p class="context37">${T(intro)}</p>`:""}<div class="conversation"><b>${lover()}</b><p>${T(speech)}</p></div>`
}
function story(){
 const o=today(),w=ux.stage==="world",q=o.mode==="q",sup=o.mode==="support";
 const attention=o.ref===1&&s.stats[2]>=55;
 const detail=attention&&s.day===3?(s.pressure>=38?t("手头的事越多，那个皱眉的表情就越让人分心。","With so much to juggle, that look keeps coming back.","忙しいほど、あの表情が頭から離れない。"):t("看了几秒，{p}又把注意力放回了讲稿上。","A glance, then attention shifts away.","表情に気づいてすぐ、視線をそらした。")):o.ref===3&&s.clarity>0?t("“等一下，我好像知道自己在意什么了。”","“Wait, I think I know what matters to me.”","「待って、何が気になるのか分かったかも」"):"";
 const intro=w?t("早晨 · 校园消息","Morning · Campus news","朝・学内ニュース"):endTen()?t("章节转折","Turning point","節目"):date().ok?t("约会之后","After your date","デートのあと"):t("晚些时候，重新联系","Catching up later","その後、連絡を取り合って");
 const options=q?`<div id="moment" class="stack"></div>`:sup?`<div class="assist"><output>${T(o.choices[0].choice)}</output><input id="help" aria-label="${t("帮忙方式","Help","手伝い方")}" type="range" min="0" max="2" step="1" value="0"><div class="row">${I("gift")}${I("gift")+I("gift")}${I("gift").repeat(3)}</div>${btn("assist",t("就这样帮忙","Offer this help","この方法にする"),"go")}</div>`:choices(o.choices,"pick");
 sheet(`<small>${intro}</small><h2>${T(o.title)}</h2>${sceneBody(o)}${detail?"<p class='fine'>"+T(detail)+"</p>":""}${options}`,w?"news":q?"rapid":"talk");
 if(q)clock(true);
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
 const o=u.choices[i]||parseOption("u 没能及时接话|No reply in time|返事が間に合わなかった / {p}等了几秒。“算了，我先自己试试。”|{p} waits a few seconds. “Never mind. I’ll try on my own.”|{p}は少し待ってから「大丈夫、まずは自分でやってみるね」と言った。");
 const options={style:u.type,fast:q&&i===0&&ux.timed};
 let txt=o.text;
 if(w){
 const k=s.weather[s.day];options.stress=[0,1,8].includes(k)?15:7;
 if([3,4,5].includes(k))s.stability=Math.max(0,Math.min(100,s.stability+(k===3?4:-4)));
 if([6,7,9].includes(k)){options.event=k===6?0:-1;options.eventAxis=k===7?1:0}
 }
 if(!w&&s.day===20){options.event=1;options.eventAxis=0}
 if(o.tag==="m"&&s.stats[2]>=55)txt=L("“还是得中途停下来。我知道你想帮忙，可现在更怕做不完了。”|“I’ll still have to stop halfway. I know you’re trying to help, but now I’m even more worried I won’t make it.”|「手伝おうとしてくれたのはうれしいよ。でもこっちの作業も止まっちゃって、間に合うか余計に心配になってきた」");
 if(!w&&[0,5,11,23].includes(s.day)&&"av".includes(o.tag))s.photos++;
 if(q)(ux.games[s.day]??={}).response={matched:i===0};
 const row=D.act(s,w?"world":q?"quick":turn?"turn":"story",o.tag,u.title,o.choice,txt,u.ref,options);
 if(!w)ux.recap[s.day]=row.topic;
 showRow(row,w?ux.goal:"night")
}

function showRow(row,after){
 ux.last=row;ux.after=after;stage("result")
}
const nightly=L("睡前聊一会儿|A bedtime chat|おやすみの前に");
const repeatKey="river-auto-results";
function result(){
 const e=ux.last,b=s.blocks.at(-1);
 const review=b?.day===e.day&&["night","letter"].includes(e.kind);
 const values=labels().map((title,i)=>{
   const end=review?b.after[i]:e.after[i],start=e.before[i],diff=end-start;
   if(!diff)return "";
   return `<li class="scoreLine v${i}">${feelIcon(i)}<b>${title}</b><span>${start} → ${end}</span><strong>${signed(diff)}</strong><div class="tallyTrack"><i style="--begin:${start}%;--now:${end}%"></i></div></li>`
 });
 const group=(arr,label)=>arr.some(Boolean)?`<small>${label}</small><ul class="scoreLines">${arr.join("")}</ul>`:"";
 const quick=read(repeatKey)===true;
 const first=group([values[0],values[3]],t("这次互动","This moment","今回の変化"));
 const second=review?(group([values[1],values[2]],t("五天回顾","Five-day review","五日間の振り返り"))||`<p class="still">${t("这五天，两项长期倾向都没有变化。","Both longer-term tendencies held steady over five days.","五日間で二つの長期的な傾向に変化はありません。")}</p>`):"";
 const content=`<span class="scoreDate">${nameDay()} · ${T(e.topic)}</span><h2>${t(lover()+"的状态","How "+lover()+" feels",lover()+"の気持ち")}</h2>
 <div aria-live="polite" aria-atomic="true">${first||`<p class="still">${I("heart")} ${t("这次没有数值变化。","No change this time.","今回は数値の変化なし。")}</p>`}${second}</div>
 ${review?blockView(b):""}
 <div class="tallyFoot"><label><input id="autoNext" type="checkbox" ${quick?"checked":""}>${t("自动继续","Auto-advance","自動で進む")}</label>${next("go-reaction",t("看看恋人的回应","See your partner’s response","恋人の反応を見る"))}</div><div class="readTime"></div>`;
 view("june tally"+(["night","letter","screen"].includes(e.kind)?" afterdark":""),header()+`<article class="scorePanel paper36">${content}</article>`);
 const toggle=$("#autoNext"),bar=$(".readTime");
 let elapsed=0,then=performance.now();
 toggle.onchange=()=>{write(repeatKey,toggle.checked);elapsed=0;bar.style.width="0"};
 const handle=setInterval(()=>{
   const n=performance.now(),dt=n-then;then=n;
   if(!toggle.checked||document.hidden||panel.open||$(".tally details[open]"))return;
   elapsed+=Math.min(100,dt);
   const p=Math.min(1,elapsed/(review?4600:2500));
   bar.style.width=p*100+"%";
   if(p===1&&ux.stage==="result")stage("reaction")
 },50);
 cleanup=()=>clearInterval(handle)
}
function reaction(){
 const e=ux.last,failed=e.kind==="quick"&&"xyu".includes(e.tag);
 const to=ux.after==="night"&&[5,15].includes(s.day)&&!(s.day===5?s.screenPhoto?.first:s.screenPhoto?.trial)?"wall":ux.after;
 const ask=t("看看约会的回复","Check the invitation","誘いの返事を見る");
 const titles={map:ask,refuse:ask,story:t("继续今天的故事","Later today","その後"),night:t("睡前聊一会儿","Bedtime chat","夜の会話へ"),sleep:t("结束今天","End the day","一日を終える"),letter:t("读新消息","Read message","メッセージを読む"),report:t("查看十天小结","Ten-day review","十日間の記録"),wall:t("看看恋人的手机","See their screen","待ち受けを見る")};
 const iconTag=e.kind==="date"?"cam":e.kind==="night"?"moon":"chat";
 const tag=e.fast?t("及时回应","In time","間に合った"):e.kind==="date"&&e.stars?"★".repeat(e.stars):nameDay();
 sheet(`<div class="cueHead">${I(iconTag)} ${T(e.topic)}<small>${tag}</small></div>
 <div class="line37">${T(e.text)}</div>
 ${failed?btn("repair",T(secondTry().choice),"bubble"):""}
 <div class="row">${icon("read-"+e.ref,"book",shelf())}${next("go-"+to,titles[to])}</div>`,"reaction")
}
function repair(){
 const o=secondTry();
 showRow(D.act(s,"repair",o.tag,ux.last.topic,o.choice,o.text,0,{gain:2,like:1}),"night")
}
const phoneTitle=L("手机上的那张照片|The photo on your phone|待ち受けの一枚");
function lockOptions(){
 const p=s.screenPhoto,first=s.day===5,had=p.photo;
 const question=first?(p.preferred?L("“这张合照我越看越喜欢。想拿来当锁屏，你介意吗？”|“I keep coming back to this photo of us. Would you mind if I put it on my lock screen?”|「この写真、見るたびに好きになる。待ち受けにしてもいい？」"):L("“我平时的锁屏是学校那座桥。你觉得要不要试试咱们的合照？”|“I usually have the campus bridge on my lock screen. Think I should try our selfie?”|「いつも待ち受けは大学の橋なんだけど、二人の写真も試してみようかな？」")):had?L("“这张合照我用了十天了。摄影社让大家选一张图当三天的锁屏，写写感受。要不要换回那座桥试试？”|“Our selfie’s been on my lock screen for ten days. The photo club wants us to try a wallpaper for three days and write about how it feels. Should I switch back to the bridge?”|「二人の写真にして十日だね。写真部で三日間同じ待ち受けを使って感想を書くんだ。橋の写真に戻してみようかな？」"):L("“摄影社要我们选张照片当三天的锁屏，写写感受。我一直用这座桥，这回换成咱俩怎么样？”|“The photo club wants us to pick a lock screen for three days and write about how it feels. I’ve always had the bridge. Should I try our selfie?”|「写真部で三日間同じ待ち受けを使って感想を書くんだ。ずっと橋だったけど、今度は二人の写真にしようかな？」");
 const pair=first||!had?"z 试试合照吧，我也喜欢这张。|Try our selfie. I like it too.|その写真、いいよね。二人で写ってるのにしようよ。 / “那就这张了。”{p}挪了挪照片，好让时钟别挡住你的眼睛。|“This one it is.” {p} nudges the photo so the clock won’t cover your eyes.|「じゃあ、これにしよう」時計が目にかからないよう、{p}が写真を少しずらした。":"z 还是这张吧，看习惯了也挺好。|Keep this one. It’s nice having something familiar.|見慣れた一枚もいいね。このままにしよう。 / “好。我想写写，每天看见同一张照片，会不会发现新的细节。”|“Okay. I wonder if I’ll notice something new in the same photo.”|「うん。毎日同じ写真を見て、新しく気づいたことを書こうかな」";
 const bridge=had?"z 换回小桥试试？三天后说说感受。|How about the bridge? Tell me how it feels in three days.|三日間だけ橋に戻して、感想を聞かせてよ。 / {p}换上了桥的照片。“还真有点不习惯。以前一亮屏就能看见你。”|{p} switches to the bridge. “That feels strange. I’m used to seeing you when I pick up my phone.”|橋の写真に切り替えた。「なんだか変な感じ。画面をつけると、いつも君がいたから」":"z 我挺喜欢那座桥的，合照留在相册里吧。|I like the bridge. Let’s keep our selfie in the album.|橋の写真が好きだな。二人の写真はアルバムに残そう。 / “也好。那天我们就是从这儿绕路回去的。”|“I like that. That’s where we took the long way home.”|「そうだね。あの日、ここから遠回りしたんだよね」";
 return {question,items:[parseOption(pair),parseOption(bridge)]}
}
function wall(){
 D.lockStart(s);save();
 const {question,items}=lockOptions();
 const lock=(i)=>`<span class="phone37 ${i?"river37":"pair37"}"><span>21:10</span>${i?"":`<i>${portrait(0)}${portrait(1)}</i>`}</span>`;
 sheet(`<div class="cueHead">${I("cam")} ${lover()}<small>21:10</small></div><p>${T(question)}</p>
 <div class="wallChoices">${items.map((o,i)=>btn("wall-"+i,lock(i)+`<span>${T(o.choice)}</span>`,"bubble")).join("")}</div>`,"phoneScene")
}
function wallpaper(i){
 if(ux.stage!=="wall")return;
 const item=lockOptions().items[i];
 const row=D.lockPick(s,i===0,phoneTitle,item.choice,item.text);
 if(row)showRow(row,"night")
}
function screenEcho(){
 const p=s.screenPhoto;
 if(!p?.trial||s.day<16||s.day>18)return "";
 const text=p.removed?[
 "“早上想看一眼你，结果愣是盯着那座桥看了几秒。”|“I went to look at your face and ended up staring at a bridge for a few seconds.”|「朝、君の顔を見ようとして、橋をしばらく眺めちゃった」",
 "“今天解锁的时候，我顺手点开了咱俩的相册。”|“I opened our album out of habit when I unlocked my phone today.”|「今日はスマホを開いたら、つい二人のアルバムを見ちゃった」",
 "“第三天了。想找你说点小事的时候，最近总会多犹豫一下。”|“It’s been three days. I’ve noticed I’m thinking twice before texting you about little things.”|「待ち受けを変えて三日目。ちょっとしたことでも、話しかける前に一瞬迷うんだよね」"
 ][s.day-16]:s.day===18?(p.photo?"“三天了，我才发现合照后面有只猫。”|“Three days in and I just noticed a cat in the background.”|「三日目にして、後ろに猫がいるのを発見したよ」":"“看了三天才发现，桥上有个人举着跟我一样的伞。”|“Three days in, I just noticed someone on the bridge has the same umbrella as me.”|「三日目にして発見。橋の上の人が差してる傘、うちにあるのとおそろいだ！」"):"";
 return text?`<details class="echo37"><summary>${I("cam")} ${t("锁屏日记","Lock screen diary","待ち受け日記")} · ${s.day-15}/3</summary><p>${T(L(text))}</p>${btn("read-10",I("book")+shelf())}</details>`:""
}



const memoryThemes=[
["r 最近相处时，有没有哪个小瞬间让你觉得安心？|Has there been a little moment lately when you felt safe with me?|最近一緒にいて、ほっとした瞬間はあった？ / “我想慢慢回想一下。能和你聊这个，本身就挺好的。”|“Let me think. It feels good to talk about this.”|「ゆっくり思い出してみるね。こうして話せるのもいいな」","r 回想以前遇到烦恼的时候，你希望我怎样陪着你？|Thinking back to difficult moments, how would you like me to be there for you?|以前悩んだ時のことを思い出して、どう寄り添ってほしい？ / “先问问我需要什么吧。有时想有人听，有时想一起想办法。”|“Ask what I need. Sometimes I want to be heard, sometimes I want help.”|「まず何が必要か聞いてほしいな。聞いてほしい時も、考えてほしい時もある」","r 想起我们在河边确认恋爱关系的那一天，你现在是什么感觉？|How do you feel remembering the day we became a couple by the river?|川辺で付き合うことになった日、今思い出すとどんな気持ち？ / “那是我们故事的开始。以后也想慢慢了解彼此。”|“That was our beginning. I want us to keep getting to know each other.”|「二人の始まりだね。これからも少しずつ知り合いたい」","r 最近有没有什么事，是你希望我们下次做得更好的？|Anything lately you would like us to do better next time?|最近のことで、次はもう少しこうしたいと思うことはある？ / “希望我们都能说出感受，也给彼此一点时间。”|“I hope we can share our feelings and give each other time.”|「お互いの気持ちを話して、考える時間も大事にしたい」"],
[
 "i 想象一下，哪天咱俩都加班到很晚，回家会做什么？|Picture us getting home after a late shift. What’s the first thing we do?|いつか二人とも残業で遅くなったら、家で何をしようか？ / “你煮面，我煎蛋。吃完我洗碗，你坐旁边陪我聊天。”|“You cook noodles, I fry the eggs. I’ll wash up while you keep me company.”|「麺をゆでてくれたら、卵は任せて。食器を洗う間は隣でおしゃべりしよう」",
 "i 想一想，下次你忙完一整天，有人来接你。你希望我带什么？|Imagine I’m there to meet you after a long day. What should I bring?|今度、忙しくて帰りが遅くなったら迎えに行くよ。何か持ってきてほしいもの、ある？ / “带把大伞吧。就算下雨，也能慢慢走回去。”|“A big umbrella. Even if it rains, we can take our time walking home.”|「大きな傘がいいな。雨でもゆっくり歩いて帰れるから」",
 "i 要是以后工作不顺心，想不想一起去河边坐坐？|Picture a rough day at work. Want to sit by the river together?|いつか仕事で落ち込んだら、一緒に川辺に座ろうか？ / “想。先让我靠你肩上一会儿，等我想说了再说。”|“Yes. Let me lean on your shoulder. I’ll talk when I’m ready.”|「うん。ちょっと肩を貸して。話せそうになったら話すね」",
 "i 想象以后有个空闲的周末，我们会去哪儿？|Picture a free weekend together. Where do we go?|二人とも休みの週末を想像してみて。どこに行く？ / “想坐公交去看海。路上要是睡着了，你到站记得叫我。”|“The seaside by bus. If I fall asleep, wake me at our stop, okay?”|「バスで海を見に行きたい。寝ちゃったら、着いた時に起こしてね」"
 ]
].map(list=>list.map(parseOption));
const nightIdeas=[
 L("回忆过去|Remember the past|過去を振り返る"),L("想象未来|Imagine the future|未来を想像する"),
 L("说说心事|Open up|気持ちを話す"),L("道声晚安|Say goodnight|おやすみを言う")
];
function night(){
 if(leaving())return sheet(`<small>22:30 · ${lover()}</small><h2>${t("临别前","Before we go","お別れの前に")}</h2><p>${t("两个人都没起身。还有什么话想说吗？","Neither of you gets up. Anything else you’d like to say?","どちらも立ち上がらない。まだ伝えたいことはある？")}</p>${choices(goodbyes,"night")}`,"reflect");
 sheet(`<div class="cueHead">${I("moon")} 22:30<small>${nameDay()}</small></div><h2>${T(nightly)}</h2>
 <div class="night37">${nightIdeas.map((x,k)=>btn("chat-"+k,I(["album","train","heart","moon"][k])+T(x),"bubble")).join("")}</div>${screenEcho()}`,"reflect")
}
function talkList(k){
 if(k>=2)return k===2?[parseOption("c 今天过得怎么样呀？有没有什么想跟我说的？|How was your day? Anything you’d like to tell me?|今日はどうだった？ 何か話したいことある？ / “今天啊……其实有件小事一直想跟你说。”|“Well, there is this little thing I’ve been wanting to tell you.”|「今日はね……ちょっと話したかったことがあるんだ」"),nightMenu[2],nightMenu[4]]:[nightMenu[3],nightMenu[5]];
 const a=memoryThemes[k],n=(s.day+Math.floor(s.day/4))%a.length;
 return [(k===0&&ourMemory())||a[n],a[(n+1)%a.length]]
}
function chat(k){
 ux.chat=k;stage("compose")
}
function compose(){
 const k=ux.chat;
 sheet(`<div class="cueHead">${I("chat")} ${me()}<small>22:45</small></div><h2>${T(nightIdeas[k])}</h2>${choices(talkList(k),"night")}
 ${btn("go-night",I("back")+t("换个话题","Choose another topic","話題を変える"))}`,"reflect")
}
function sendNight(i){
 const o=leaving()?goodbyes[i]:talkList(ux.chat)[i];
 const prime=["r","i"].includes(o.tag);
 const decline=prime&&D.rand(s)<(s.pressure>48||s.stats[0]<35?.45:.09);
 const text=o.tag==="y"&&endTen()&&!leaving()?L("电话断了。隔了一会儿，{p}发来一条短信。“有些话，我还是写下来吧。”|The call ends. A little later, {p} texts. “Some things are easier to write.”|電話が切れた。しばらくして、{p}からメッセージ。「やっぱり、文章で伝えるね」"):decline?L("“今天太困了，咱们改天再聊这个，好吗？”|“I’m falling asleep. Could we talk about this another night?”|「今日はもう眠くて。また今度ゆっくり話してもいい？」"):o.text;
 const e=D.act(s,"night",o.tag,prime?nightIdeas[ux.chat]:nightly,o.choice,text,prime?4:o.tag==="c"?12:0,{private:decline});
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
 sheet(`<small>23:30 · ${nameDay()}</small><h2>${t("今天就到这里","Time for bed","今日はここまで")}</h2><p>${t("今天是恋爱的第 ","Day ","二人の") }${s.day+1}${t(" 天。"," complete.","日目が終わりました。")}</p><details><summary>${t("今天的变化","Today’s changes","今日の変化")}</summary>${change(D.delta(a,s.stats))}</details><label class="diary36">${I("pen")} ${t("写一句日记（可选）","Journal (optional)","ひとこと日記（任意）")}<textarea rows="2" maxlength="250">${esc(ux.notes[s.day])}</textarea></label>${next("advance",t("睡觉，明天见","Sleep until tomorrow","寝て明日へ"))}`,"rest");
 $("textarea").oninput=e=>{ux.notes[s.day]=e.target.value;if(!ux.notes[s.day].trim())delete ux.notes[s.day];save()}
}
function advance(){
 if(s.day===29){s.ending=D.ending(s);s.phase=2;RelationshipLooks.at(s);return stage("ending")}
 s.day++;RelationshipLooks.at(s);ux.dawn=D.dawn(s);ux.last=null;stage("morning")
}
function album(){
 open(`<h2>${I("album")} ${t("绕远路","Detours","遠回り")}</h2><div class="stack">${s.reports.map((r,i)=>btn("report-"+i,I("chat")+chapterName(r)+I("arrow"),"drawerItem")).join("")}</div><div class="days36">${Array.from({length:s.day+1},(_,i)=>btn("day-"+i,dayNo(i),"plain")).join("")}</div><p>${I("gift")} ${ux.found.map(i=>place()[i]).join(" · ")}　${ux.found.length}/8</p>`+btn("marks",marksTitle()))
}
function journal(i){
 open(btn("album",I("back")+nameDay(i))+`<h2>${T(ux.recap[i]||phases[Math.floor(i/10)])}</h2><p>${esc(ux.notes[i])}</p>`+s.trace.filter(x=>x.day===i&&!(ux.stage==="result"&&x===s.trace.filter(t=>t.kind!=="block").at(-1))).map(x=>x.kind==="block"?blockView(x):`<details><summary>${T(x.topic)}</summary>${x.choice?`<p>${T(x.choice)}<br>${T(x.text)}</p>`:""}${change(x.change)}</details>`).join(""))
}



function thoughtFor(e,fallback){
 const good=e.change[0]>0,bad=e.change[0]<0;
 if(e.kind==="quick"){
  const pair={
   1:["组会那天我心里特丧。你没急着帮我改报告，听我把糗事讲完，我一下就没那么难受了。|I was miserable after that presentation. You listened to my embarrassing story before trying to fix anything. That was a relief.|発表の後、落ち込んでたけど、直す話より先に失敗談を聞いてくれて気が楽になった。","我知道报告该怎么改。可那天我最想要的，是有个人肯听我说说自己有多难堪。|I knew how to fix the slides. I wanted someone to hear how embarrassed I was.|直すところは分かってた。ただ、あの時どんなに恥ずかしかったか聞いてほしかった。"],
   3:["那天你帮我把通知关了。原来再小的事，我说了你也会放在心上。|You helped me mute the chat. Even a small request mattered to you.|あの時、通知を切るのを手伝ってくれた。小さなお願いもちゃんと聞いてくれるんだね。","那个表情已经让我紧张了。我只想清静两分钟，后来却更在意别人怎么看我了。|That frown had me on edge. I needed two quiet minutes, but ended up worrying more about what everyone thought.|あの絵文字で緊張してた。二分だけ静かにしたかったのに、周りの目が余計に気になった。"],
   7:["彩排时看到你竖起手指，我就知道还有一分钟。我们说好了，你也真的记得。|When you held up that finger, I knew I had a minute left. You remembered exactly what we’d agreed.|リハーサルで指を一本立ててくれた時、あと一分だって分かった。約束、覚えててくれたんだね。","我练了好久的结尾，彩排时却没讲完。下次我可能还是自己看表吧。|I’d practised that ending so much and never got to finish it. I might just watch the clock myself next time.|何度も練習した結論を言えなかった。今度は自分で時計を見ようかな。"],
   10:["我想一个人拍照，你就帮我留了座。我可以自己待一会儿，也知道你还惦记着我。|You saved that seat while I went off with my camera. I had time to myself and still felt cared for.|一人で撮りに行く間、席を取ってくれた。一人の時間も、気にかけてもらえる安心感もあった。","我想一个人拍几张照片，跟想不想见你是两回事。那天我怕一开口，你就觉得我在躲你。|Wanting to take a few pictures alone didn’t mean I didn’t want to see you. I worried you’d take it that way.|一人で撮りたい気持ちと、会いたい気持ちは両方あるよ。避けてるって思われるのが怖かった。"],
   13:["你只圈了错字，别的都留给我自己改。那一刻我觉得，找你帮忙也能保留自己的想法。|You marked the typos and left the rest to me. I could ask for help and still have my own say.|誤字だけ囲んで、あとは任せてくれた。頼っても、自分の考えを大事にできると思った。","我只是想请你看看错字。下次再赶报告，我可能宁愿自己从头检查一遍。|I only needed a check for typos. Next time I might just read it all through myself.|見てほしかったのは誤字だけ。次は一人で最初から見直すかも。"],
   16:["面试前你提起白板那件事，我才想起自己也有临场发挥得不错的时候。|Before the interview you reminded me about the whiteboard. I remembered I’m actually good at thinking on my feet.|面接の前にホワイトボードの話をしてくれて、とっさの対応ができた自分を思い出せた。","上车前，我想听你说一件我做得好的事。没听到的时候，我连自己准备得怎么样都没底了。|I wanted to hear one thing I’d done well. Without that, I started doubting how ready I was.|乗る前に、うまくできたところを一つ聞きたかった。聞けなくて自信がなくなった。"],
   21:["找不到录取通知时，你陪我一起搜邮件，没动我的行李。慌的时候我也能放心请你帮忙。|You helped me search my email without touching my packing. I could count on you when I was flustered.|荷物には触れずに、一緒にメールを探してくれた。慌ててる時も頼れると思った。","我都快急哭了，只想先找邮件。那会儿我有点后悔开口求助了。|I was close to tears and wanted to look through my email first. I almost regretted asking for help.|泣きそうで、まずはメールを探したかった。頼まなければよかったかなと思った。"],
   24:["那天你陪我听完一首歌，没催我说话。原来在你面前，我连安静一会儿都不用解释。|You listened to the song with me without pushing me to talk. I didn’t have to explain why I needed quiet.|急かさずに一曲聴いてくれた。黙っていたい理由まで説明しなくてもいいんだね。","开了四个小时的会，我真的只想安静一会儿。那天我有点怕，连休息也得先解释清楚。|After four hours in a meeting I needed a little quiet. I worried I’d have to justify even that.|四時間の説明会の後、少し静かにしたかっただけ。休む理由まで説明しなきゃいけないのかと不安になった。"],
   27:["封底那句小字，你只念给我听了。我喜欢我们俩有个小秘密的感觉。|You read that line on the back cover just to me. I loved having a little secret together.|裏表紙の一言を二人だけのものにしてくれた。小さな秘密ができてうれしかった。","封底那句话，我写了好久。那天过后，再写这种话给你，我会有点犹豫。|I spent ages on that line. Now I’d hesitate before writing something so personal again.|あの一言、ずっと考えて書いたんだ。次に書く時は少しためらうと思う。"]
  };
  const missed=["x","y","u"].includes(e.tag);
  const extra=missed&&madeUp(e.day+1)?t("不过你后来又回来问我了，这点我也记得。"," I also remember you came back to ask what I needed.","でも、その後でもう一度聞いてくれたことも覚えてるよ。"):"";
  if(e.tag==="u")return t("那天等了一阵没等到回音，我开始担心自己是不是打扰到你了。","When I didn’t hear back, I wondered if I’d bothered you.","返事を待っている間、邪魔したかなって心配になった。")+extra;
  return (pair[e.day]?T(L(pair[e.day][Number(missed)])):fallback)+extra
 }


 if(e.kind==="rain")return bad?t("有事去不了的时候，我还得证明自己想见你。以后我会有点怕说不。","I had to prove I still wanted to see you. It makes saying no harder.","会いたい気持ちまで証明しないといけない気がして、断るのが怖くなった。"):t("没能赴约，你还是愿意听我说。原来我可以说不，明天也还能见你。","I could turn down a plan and still look forward to seeing you.","断っても、ちゃんと話を聞いてくれた。明日また会えるって思えたよ。");
 if(e.kind==="night"&&e.day===29&&leaving())return bad?t("最后那阵沉默让我有点难过。","That last silence hurt.","最後の沈黙は少しつらかった。"):t("就算告别，你也给我时间说完。我很珍惜。","Even at goodbye you let me finish. That matters to me.","最後まで話を聞いてくれて、うれしかったよ。");
 if(e.kind==="night")return ({
 a:t("你愿意承认自己也会害怕。我忽然觉得，不用装得特别懂事，你也会喜欢我。","You let me see you were afraid too. Maybe I don’t have to seem fine all the time.","不安だと言ってくれた。無理して平気な顔をしなくていいと思えた。"),
 v:t("你要安静一会儿，也告诉我什么时候再联系。我就不用守着手机猜了。","You needed space and said when we’d talk. I could stop watching the phone.","一人になりたい時も、いつ話せるか分かると、スマホを見続けずに済むよ。"),
 x:t("我很想让你安心，又怕自己下一次做不到你要的保证。","I wanted to reassure you and worried I might break my promise.","安心してほしいけど、約束を守り続けられるか不安になった。"),
 y:t("突然断了联系，我拿不准你是需要休息，还是不想再听我说话。","When the call ended I couldn’t tell whether you needed rest or wanted me gone.","突然切れて、休みたいのか、もう聞きたくないのか分からなかった。"),
 r:t("一起想起被照顾的感觉，我好像又安心了一次。","Remembering that care together helped me feel it again.","大切にされた記憶がよみがえって、ほっとした。"),
 i:t("想象我们以后还能陪着彼此，那一刻心就静了一点。","Picturing us still there for each other made me feel calmer.","支え合う未来を想像したら、少し落ち着いた。")
 })[e.tag]||fallback;
 if(e.kind==="repair")return t("开始我以为你不想听。你回来再问了一遍，我又愿意说了。","I thought you didn’t want to listen. When you came back I could try again.","聞く気がないのかなと思ったけど、戻ってきてくれてまた話せた。");
 if(e.tag==="h"||e.tag==="m")return bad?t("那会儿既要协调分工，又放不下自己的事。我反而想自己来算了。","Coordinating the help interrupted my own work. I almost wished I’d done it alone.","分担を決めてる間にこっちの手も止まっちゃって、一人でやった方が早いかなって思った。"):t("你先听了我的打算，又真的帮上了忙。我不用把所有事都交给你，也能靠一靠你。","You heard my plan and helped. I could rely on you without handing everything over.","どこを手伝ってほしいか聞いてくれたよね。全部任せなくても、頼っていいんだって思えた。");
 if(e.kind==="turn"&&e.tag==="x"&&e.day===29)return t("听到你想道别，我心里一下空了。至少现在知道你真实的想法了。","Hearing you wanted to part left me feeling empty. At least I understand how you feel.","お別れしたいと聞いて心に穴が開いた。でも今の気持ちは分かった。");
 if(e.kind==="turn"&&e.tag==="v")return t("你给我留了说出想法的位置。那一刻我觉得，两个人商量也不用放弃自己的节奏。","You left room for my answer. I could make plans with you without losing my pace.","答えが出るまで待ってくれて、ほっとした。焦らずに、二人で考えていけばいいんだね。");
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
 ["I’m starting to trust you with my worries. Even on busy days, I know I can come back to you.","I’ve started enjoying the quiet between us. We don’t have to keep finding things to say.","I’m still a bit nervous about next month. But after these ten days, I think we can figure it out together."],
 ["I want to be close, but I’m afraid of being too much. When I’m waiting for a reply I wonder what I did wrong.","The more I like you, the more I read into a one-word reply. I just want to know I matter to you.","I’m scared you’ll get used to life without me when we’re apart. I almost deleted this."],
 ["I love being with you. It’s just hard to ask for help when I’m worried I’ll lose my say in things.","Sometimes I think it’d be easier on my own. Then I push you away and miss you.","I want to be able to lean on you and still go at my own pace. Can we do both?"],
 ["I wait all day for you to text. Then my phone lights up and I want to hide.","Sometimes I’m scared you’ll leave. Sometimes I’m scared you’ll see too much of me.","I’m scared of losing you, but big promises make me feel like I can’t breathe. Can we take it slow?"],
 ["Lately, before we even start talking, I’m already wondering if we’ll go round in circles again. It’s tiring.","We’ve said so much. Somehow I’m saying less about what I actually need.","It’s hard to let go, and I’m tired. Before we say forever, I want to be honest."],
 ["Some days it’s easy to reach out. Other days I can’t tell if you’ve got time for me. We’re still figuring it out.","I love the good days. It still hurts when plans fall through. I wish I knew what to count on.","There’s so much about this month I want to remember. I’m still trying to picture us next month."]
];
const feelingsJa=[
 ["心配事も少しずつ話せるようになった。忙しい日があっても、また戻ってこられるって思えるよ。","一緒に黙っている時間も好きになった。話題を探さなくていいって楽だね。","来月はやっぱり緊張する。でもこの十日間で、二人で考えられる気がしてきた。"],
 ["近づきたいけど、重いかなって。返事を待つ間に、何か悪いことしたかなって思っちゃう。","好きになるほど、短い返事を何度も読んじゃう。大切に思ってくれてるか知りたいんだ。","離れたら、私のいない毎日に慣れてしまいそうで怖い。これも送信を取り消しかけた。"],
 ["一緒にいるのは好きだよ。でも、頼ったら最後、自分のことまで自分で決められなくなりそうで。","一人の方が楽って思うことが多かった。でも遠ざけると寂しいんだ。","頼れる人がほしいし、自分のペースも大切にしたい。両方あってもいい？"],
 ["連絡を待ってるのに、画面が光ると隠れたくなる。どちらも本当の気持ち。","離れていくのも、自分のことを知られすぎるのも怖い。行ったり来たりだね。","待ってくれないのも、約束で息苦しくなるのも心配。ゆっくり進みたい。"],
 ["また話がかみ合わなかったらどうしようって、始める前から疲れちゃう。","たくさん話したけど、本当にほしいものは前より言えなくなった。","名残惜しいし、本当に疲れた。ずっと先の約束より、今は正直でいたい。"],
 ["素直に甘えられる日と、余裕があるか探ってしまう日。まだ手探りだね。","楽しいときはすごく楽しい。その分、すれ違うと寂しい。少し先が見えるといいな。","今月は大切にしたい瞬間がたくさんあった。来月の二人は、まだ考え中。"]
];
const titleFor=r=>r.farewell?t("认真道别","Saying goodbye","お別れ"):t(["能安心靠近","想被惦记","需要一点空间","靠近又犹豫","有些疲惫","仍在磨合"],["At ease","Wanting reassurance","Room to breathe","Pulled both ways","Feeling worn out","Finding a rhythm"],["安心して近づける","大切にされたい","余白がほしい","揺れる気持ち","少し疲れた","手探りの日々"])[r.mood];
const msg=r=>r.farewell?(r.atLetter[3]>=56?t("这十天里，我有过很多可以放心做自己的时候。现在舍不得，也还是很庆幸我们认真喜欢过彼此。","I often felt free to be myself these ten days. It’s hard to say goodbye. I’m still glad we cared so much.","この十日間、素直でいられる瞬間がたくさんあった。寂しいけど、好きになれてよかった。"):t("这十天，我常觉得有点累。想到要告别，还是会舍不得。原来这两种心情可以一起出现。","These ten days have been tiring. Saying goodbye still hurts. I didn’t know I could feel both.","この十日間、疲れたなと思うことが多かった。それでも別れは寂しい。どちらも本当なんだね。")):[feelings,feelingsEn,feelingsJa][l][r.mood][Math.floor(r.day/10)];
const chapterName=r=>T(phases[Math.floor(r.day/10)]);
const followNeed=r=>r.farewell?t("能不能把美好的部分也留下来？我不想因为分别，就否定整个月。","Could we keep the good parts? I don’t want goodbye to erase the month.","いい思い出も残しておきたい。別れでこの一か月を否定したくないんだ。"):t(["能继续听我说完，也告诉我你的想法吗？","忙的时候告诉我什么时候方便。等得到和猜不到，感觉很不一样。","帮忙之前能让我选一下吗？我也想试试自己能做到哪一步。","靠近之前先问一句，给我一点时间，也别突然消失。","下次快吵起来的时候，我们能暂停一下，约个时间再聊吗？","定一个我们都能做到的小约定，哪怕只是一句晚安。"],["Could we keep listening to each other, even when it takes a while?","If you’re busy, tell me when we can talk. Knowing when is different from guessing.","Can I choose how you help? I want to see what I can do myself.","Ask before coming closer. Give me time without disappearing.","When we’re about to fight, can we pause and agree when to come back?","Could we make one small promise we can keep, even just a goodnight?"],["これからも最後まで聞いて、お互いの考えを話そう。","忙しい時は、次にいつ話せそうか教えてほしいな。それだけで待ってる間の気持ちが全然違うんだ。","手伝う前に選ばせてほしい。自分でどこまでできるか試したい。","そばに来てもいいか、ひと言聞いてほしい。すぐに答えられなくても、もう少し待っててくれる？","けんかになりそうな時は、次に話す時間を決めて休もう。","おやすみの一言でも、守れる約束を一つしたい。"])[r.mood];
function reason(e,r=s.letter){
 if(!e)return followNeed(r);
 if(e.kind==="screen"){
  const memory=e.wallpaper?t("最近等车的时候，一点亮手机就看见咱俩那张合照。每次都想起你说话时的样子。","At the bus stop I keep seeing our photo on my phone. I can almost hear your voice.","バスを待ちながらスマホを開くと二人の写真が見えて、話してる時の声まで思い出すんだ。"):t("换回那座桥才发现，原来我每天会看那么多次咱俩的合照。现在有件小事想告诉你，有时倒要先犹豫一下。","I hadn’t realised how often I looked at us until I put the bridge back. Sometimes I pause now before texting you a little thing.","橋の写真に戻して、毎日何度も二人の写真を見てたって気づいたよ。ちょっとしたことを伝える時にも、最近は一瞬迷うんだ。");
  const lead=!r?.farewell&&r?.first===s.trace.indexOf(e)&&r.mood!==0&&!bad&&e.change[0]>0?t("不过，也有让我松了口气的时候。","There were moments of relief, too. ","でも、ほっとしたこともあったよ。"):r?.second===s.trace.indexOf(e)&&s.trace[r.first]?.change[0]*e.change[0]<0?t("还有一次，感受刚好相反。","Another time I felt quite the opposite. ","逆の気持ちになったこともあるよ。"):"";
 return `<small>${nameDay(e.day)} · ${T(e.topic)}</small><blockquote>${esc(s.cfg.name)}　${T(e.choice)}</blockquote><p>${memory}</p>`
 }
 const bad=e.change[0]<0,axis=Math.abs(e.self)>Math.abs(e.rely),num=bad?(axis?0:1):e.change[0]>0?(axis?2:3):4;
 const thought=t(["那时我有点怀疑，自己是不是不值得你认真听。","那一刻我拿不准，开口求助以后还能不能自己做主。","那让我觉得，就算我有点笨拙，也值得你认真对待。","那一刻我觉得，可以放心把一小部分事情交给你。","那时我还得想想，自己究竟需要什么。"],["I wondered if I was worth hearing out.","I wasn’t sure I could ask for help and still have a say.","I felt I mattered even when I fumbled.","For a moment it felt safe to rely on you.","I still needed time to work out what I wanted."],["ちゃんと聞いてもらえるほど大切なのかなって、不安になった。","頼ったあとも自分で決められるのか迷った。","不器用でも大切にしてもらえると思えた。","あの時は少し任せても大丈夫だと思った。","自分が何を望んでるか、まだ考えたかった。"])[num];
 const lead=!r?.farewell&&r?.first===s.trace.indexOf(e)&&r.mood!==0&&!bad&&e.change[0]>0?t("不过，也有让我松了口气的时候。","There were moments of relief, too. ","でも、ほっとしたこともあったよ。"):r?.second===s.trace.indexOf(e)&&s.trace[r.first]?.change[0]*e.change[0]<0?t("还有一次，感受刚好相反。","Another time I felt quite the opposite. ","逆の気持ちになったこともあるよ。"):"";
 return `<small>${nameDay(e.day)} · ${T(e.topic)}</small><blockquote>${esc(s.cfg.name)}　${T(e.choice)}</blockquote><p>${lead}${thoughtFor(e,thought)}</p>`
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
 const self=[["我也很喜欢现在的我们。","你对我很重要。我忙的时候会告诉你。","我会尊重你的选择。","不用急着给我一个答案。","我愿意听你说累在哪里。","有顾虑也可以跟我说。"],["I like what we have too.","You matter to me. I’ll tell you when I’m busy.","I respect your choices.","You don’t owe me an answer right now.","I’d like to hear what’s been tiring you out.","You can tell me when you’re unsure."],["うん。今の二人、いいよね。","大切に思ってる。忙しい時は伝えるね。","自分で決めたいことは、ちゃんと任せるね。","今すぐ答えなくていいよ。","何がつらかったか聞きたい。","心配なことも話してね。"]].map(a=>a[r.mood]);
 return [
 r.asked?kindReplies[r.mood]:{tag:"a",choice:self,text:L("“嗯。能说出来，心里松快了一点。”|“It’s a relief to say it out loud.”|「うん。言葉にできて少し楽になった」")},
 {tag:"v",choice:L("下次先问你需要什么，再一起决定。|I’ll ask what you need and we’ll decide together.|次は希望を聞いて、一緒に決めよう。"),text:L("“好。我也会试着直接说。”|“Okay. I’ll try to tell you what I need too.”|「うん。今度は素直に言ってみるね」")},
 {tag:"y",choice:L("今天别聊这些了。|Enough of this for tonight.|今日はもうやめよう。"),text:L("对话框安静了。|The chat falls silent.|会話が静かに途切れた。")}]
}
function report(r,live=false){
 const lines=labels().map((v,i)=>`<div class="reportline v${i}">${feelIcon(i)}<b>${v}</b><span>${r.base[i]} → ${r.after[i]}</span><strong>${signed(r.after[i]-r.base[i])}</strong></div>`).join("");
 const content=`<small>${nameDay(r.day-9)} – ${nameDay(r.day)}</small><h2>${chapterName(r)}</h2><div class="handline">${titleFor(r)}</div>${lines}<details><summary>${t("重读来信","Read the message","メッセージを読み返す")}</summary><p>${msg(r)}</p><details><summary>${t("是什么让你有这种感觉？","What made you feel that way?","きっかけはあった？")}</summary>${reason(s.trace[r.first],r)}${r.second>=0?reason(s.trace[r.second],r):""}<p>${followNeed(r)}</p></details><blockquote>${T(r.replyText)}</blockquote></details>${s.blocks.filter(b=>b.day>r.day-10&&b.day<=r.day).map(b=>blockView(b)).join("")}`;
 if(live)sheet(content+btn("advance",r.day===29?t("揭开结局","Reveal ending","結末へ"):t("进入下一章","Next chapter","次の章へ"),"go"),"report");
 else open(btn("album",I("back")+t("相册","Album","アルバム"))+content)
}
function blockView(b){
 return `<details class="blockDetail"><summary>${nameDay(b.day-4)} – ${nameDay(b.day)} · ${labels()[0]} ${signed(b.net)}</summary>
 <p>${t("这五天里，关于自信和被接纳的经历主要影响忧虑被弃，关于能否依靠对方的经历主要影响回避亲密。","Over five days, confidence and acceptance weigh on abandonment fears. Experiences of relying on each other weigh on avoidance.","この5日間で、自信を持てたか、受け入れてもらえたかは主に見捨てられ不安に、あなたを頼れたかは主に親密さの回避に影響します。")}</p>
 ${b.screenShift?`<p>${t("换下用惯的合照三天后，回避亲密额外增加了","After three days without the familiar photo, the extra change in avoidance was","待ち受けを二人の写真から橋の写真に替えて3日。親密さの回避の追加変化量")} ${signed(b.screenShift)}　${btn("read-10",I("book")+shelf())}</p>`:""}
 ${b.eventShift?.some(Boolean)?`<p class="lifeTrace48">${I("book")} ${t("有些生活变化仍留在心里","Some life changes are still lingering","生活の変化がまだ心に残っている")} · ${b.eventShift.map((x,i)=>x?labels()[i+1]+" "+signed(x):"").filter(Boolean).join(" · ")} ${btn("read-8",shelf())}</p>`:""}
 ${b.scores.map((score,i)=>`<div class="reportline"><span>${t(["自信与接纳","可靠与自主"],["Confidence","Reliability"],["自信と受容","信頼と自律"])[i]} ${signed(score)}</span><b>${labels()[i+1]} ${signed(b.change[i+1])}</b></div>`).join("")}</details>`
}


function endScene(){
 const i=s.ending,title=endings37[i][0],text=closeMonth(i);
 const v=[["bridge","tea"],["train","moon"],["cam","heart"],["book","pen"],["moon","train"],["bench","cam"]][i];
 const sprites=Array.from({length:17},(_,n)=>`<i style="--x:${n*6}%;--lag:${n%7*.34}s;--size:${n%4+5}px"></i>`).join("");
 view("june finale fin"+i,header()+`<div class="petals" aria-hidden="true">${sprites}</div><section class="spread"><div class="souvenir"><div class="duet">${portrait(0)}${i===5?"":portrait(1)}</div><div class="route36">${I(v[0])}<svg viewBox="0 0 210 40"><path d="M2 21 Q51 1 92 24 C128 51 117 -11 104 11 C96 -9 74 22 116 25 Q137 27 208 14"/></svg>${I(v[1])}</div>${imprint(i)}</div><article class="paper36"><small>${t("结局","Ending","結末")}　0${i+1} / 06</small><h2>${T(title)}</h2><p>${T(text)}</p>
 <details><summary>${t("怎么走到了这里？","How did we get here?","ここまでの道のり")}</summary><p>${t([
 "你明确想继续，多次在关键时刻一起商量。此刻的安全感和满意度也足以支持下一步。","你们谈到了分别，或在几次分歧后，已经很难再满意地走下去。","你们留下了共同作品，关键时刻愿意商量，也认真回应过来信。两个人都准备好在照片上署名。","也许你选择了等等，也许此刻的状态还不足以让对方答应下一步。","几次重要的对话没能接上。满意度低落，心里的不安也没能缓下来。","能依靠彼此的机会渐渐变少。亲密带来的不适和失落让见面变得更难。"],
 ["You chose to stay together. Showing up for each other when it mattered helped your partner feel secure and happy in the relationship.","You chose to break up, or your partner’s satisfaction fell too low after repeated disagreements.","You shared the work, made decisions together and listened when it mattered. By the end, you were ready to put both names on the photo.","Someone asked for time or wasn’t quite ready for the next step.","You kept missing each other. Your partner’s worries lingered and satisfaction stayed low.","You had few chances to lean on each other. As closeness grew uncomfortable and satisfaction fell, it got harder to make plans together."],
 ["大事な時に話し合い、続けたいと伝えた。安心感と満足度もその気持ちを支えた。","別れを選んだか、すれ違いの中で満足度が下がった。","一緒に作品を作り、節目ごとに話し合い、メッセージにも返事をした。そうやって、二人の名前を並べて出そうと思えるようになった。","時間が必要だったか、今の気持ちではまだ決められなかった。","すれ違いが重なり、満足度が下がって不安が残った。","頼り合える機会が減り、親密さへの抵抗と寂しさで会いにくくなった。"])[i]}</p>${s.trace.filter(e=>e.kind==="turn").map(e=>`<blockquote>${nameDay(e.day)}　${T(e.choice)}</blockquote>`).join("")}${btn("stats",statsTitle())}</details><div class="row">${btn("marks",marksTitle())}${icon("replay","film",t("重播","Replay","再生"))}${btn("home",I("home")+t("封面","Home","表紙"),"go")}</div></article></section>`);
 Music.play("tap")
}


document.addEventListener("click",e=>{
 let b=e.target.closest("[data-a]");if(!b||b.disabled||!b.isConnected)return;
 const [a,v,w]=b.dataset.a.split("-"),i=Number(v);
 if(e.detail>1&&["go","night","chat","pick","send","wall","advance","fast","guide"].includes(a))return;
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
 l=i;write("riverLanguage",l);if([0,1,2].includes(requestedLanguage)){const url=new URL(location.href);url.searchParams.set("lang",["zh","en","ja"][l]);try{history.replaceState(null,"",url)}catch{}}screen==="setup"?setup(false):home()}
 if(a==="home")home();
 if(a==="resume")resume();
 if(a==="setup")setup(true);
 if(a==="begin"){if(saved)open(`<h2>${t("开始新的故事？","Start a new story?","新しく始める？")}</h2><p>${t("会替换当前进度和相册，保留结局和成就印章。","Your current progress and album will be replaced. Your stamps will stay.","今のセーブとアルバムは上書きされます。スタンプは残ります。")}</p>${btn("confirm",t("开始新故事","New story","新しく始める"),"go")}`);else begin()}
 if(a==="confirm")begin();
 if(a==="look"){config.look=i;setup(false)}
 if(a==="set"){config[i?"pg":"g"]=+w;setup(false)}
 if(a==="town"){config.town=i;setup(false)}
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
 if(a==="dateevent")dateEvent54(i);
 if(a==="skip")dateDone(0);
 if(a==="clock")clock(!!i);
 if(a==="pick"||a==="fast")choose(i);
 if(a==="assist")choose(+$("#help").value);
 if(a==="repair")repair();
 if(a==="wall")wallpaper(i);
 if(a==="chat")chat(i);
 if(a==="night"&&["night","compose"].includes(ux.stage))sendNight(i);
 if(a==="post"){if(v==="wish")s.letter.asked=true;ux.page=v;stage("letter")}
 if(a==="send")sendReply(i);
 if(a==="advance")advance();
 if(a==="replay")endScene()
});
home()
})();


