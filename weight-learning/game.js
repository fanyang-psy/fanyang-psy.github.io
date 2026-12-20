'use strict';
const app=document.querySelector('#app');
const key='yang-health-garden-v1';
let saved={done:[],missed:[],voice:true,voiceName:'',large:false,session:null};
try{const val=JSON.parse(localStorage.getItem(key));if(val && typeof val==='object') saved={...saved,...val};}catch{}
saved.done=Array.isArray(saved.done)?saved.done.filter(x=>LESSONS.some(l=>l.id===x)):[];
saved.missed=Array.isArray(saved.missed)?saved.missed.filter(x=>typeof x==='string'):[];
let state={view:'home',lesson:0,card:0,q:0,wrong:0,feedback:null,review:false,reviewIndex:0,reviewList:[]};
let estimate=null, choices=[], speaking=false, audioCtx=null, currentSpeech='',confettiTimer=null;
const $=s=>document.querySelector(s);
const commit=()=>{try{localStorage.setItem(key,JSON.stringify(saved))}catch{}};
function clearSpeech(){if('speechSynthesis' in window){window.speechSynthesis.cancel();}speaking=false;setSpeechButton();}
function setSpeechButton(){const b=$('#listen');if(b)b.textContent=speaking?'停止朗读':'听博士讲';}
function speak(text,force=false){
 if(!text || (!saved.voice&&!force))return;
 if(!('speechSynthesis' in window)){ $('#speechStatus').textContent='此设备暂不支持语音朗读，请阅读屏幕上的文字。';const b=$('#listen');if(b)b.textContent='此设备不支持朗读';return;}
 clearSpeech();const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';u.rate=.83;u.pitch=1.03;
 const voices=chineseVoices();const voice=voices.find(v=>v.voiceURI===saved.voiceName)||voices.find(isMaleVoice)||voices.find(v=>/^zh[-_]CN/i.test(v.lang))||voices[0];
 if(voice){u.voice=voice;u.lang=voice.lang;}
 u.onend=()=>{speaking=false;setSpeechButton();};u.onerror=()=>{speaking=false;setSpeechButton();};
 speaking=true;setSpeechButton();window.speechSynthesis.speak(u);
}
function chineseVoices(){return 'speechSynthesis' in window?window.speechSynthesis.getVoices().filter(v=>/^zh/i.test(v.lang)):[];}
function isMaleVoice(v){return /male|男声|男士|云希|云扬|云健|云泽|云皓|云峰|云哲|云风|康康|Yunxi|Yunyang|Yunjian|Yunze|Yunhao|Yunfeng|Yunzhe|Kangkang|Li-Mu|Yush[uū]|Yu-shu/i.test(v.name)&&!/female|女声/i.test(v.name);}
function voiceOptions(){
 const voices=chineseVoices(),select=$('#voiceSelect');if(!select)return;
 select.replaceChildren();const auto=document.createElement('option');auto.value='';auto.textContent='自动选择（优先普通话男声）';select.append(auto);
 [...voices].sort((a,b)=>Number(isMaleVoice(b))-Number(isMaleVoice(a))).forEach(v=>{const o=document.createElement('option');o.value=v.voiceURI;o.textContent=(isMaleVoice(v)?'男声优先 · ':'')+v.name+' ('+v.lang+')';select.append(o);});
 select.value=voices.some(v=>v.voiceURI===saved.voiceName)?saved.voiceName:'';
 $('#voiceNotice').textContent=voices.length?(voices.some(isMaleVoice)?'已识别到可能的男声，可点击试听确认。':'系统未标明中文男声，请试听并选择；可能需要在手机系统中下载普通话男声。'):'暂未发现系统中文语音，请检查设备的朗读设置。';
}
function readButton(text){currentSpeech=text;return '<button type="button" class="listen" id="listen">听博士讲</button>';}
function bindListen(auto=false){const b=$('#listen');if(b)b.onclick=()=>speaking?clearSpeech():speak(currentSpeech,true);if(auto&&saved.voice)speak(currentSpeech);}
function updateTools(){
 document.body.classList.toggle('large',saved.large);
 $('#moreText').setAttribute('aria-pressed',String(saved.large));$('#moreText').innerHTML=saved.large?'A<sup>−</sup> <span>恢复字号</span>':'A<sup>+</sup><span> 大字</span>';
 $('#voiceToggle').setAttribute('aria-pressed',String(saved.voice));$('#voiceToggle').innerHTML=saved.voice?'<span>语音开</span>':'<span>语音关</span>';
}
$('#moreText').onclick=()=>{saved.large=!saved.large;commit();updateTools();};
$('#voiceToggle').onclick=()=>{saved.voice=!saved.voice;commit();updateTools();if(!saved.voice)clearSpeech();else if(currentSpeech)speak(currentSpeech);};
$('#voiceSettings').onclick=()=>{voiceOptions();$('#voiceDialog').showModal();};
$('#voiceSelect').onchange=()=>{saved.voiceName=$('#voiceSelect').value;commit();clearSpeech();};
$('#previewVoice').onclick=()=>speak('你好，我是杨帆博士。欢迎来到健康智慧花园。让我们慢慢学习，一起照顾好自己的身体。',true);
$('#closeVoice').onclick=()=>{clearSpeech();$('#voiceDialog').close();};
if('speechSynthesis' in window)window.speechSynthesis.addEventListener('voiceschanged',voiceOptions);
$('#homeLink').onclick=e=>{e.preventDefault();goHome();};updateTools();
function setPage(html,auto=false){
 clearSpeech();document.body.classList.toggle('in-story',state.view!=='home');app.innerHTML=html;app.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});bindListen(auto);
}
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const totalQuestions=LESSONS.reduce((a,l)=>a+l.quiz.length,0);
const completed=()=>saved.done.length;
const lesson=()=>LESSONS[state.lesson];
const avatar=(cls='guide')=>'<img class="'+cls+'" src="'+(window.inlineGuideImage||'dr-yang.webp')+'" alt="卡通杨帆博士" width="100" height="100">';
const sourceLinks='<details class="sources"><summary>知识来源与计算说明</summary><ul><li><a target="_blank" rel="noopener" href="https://www.nhc.gov.cn/wjw/ylyjs/202412/b3d40e0141834897808ce6c9dce76a60/files/1736390749000_59785.pdf">国家卫生健康委《体重管理指导原则（2024年版）》</a></li><li><a target="_blank" rel="noopener" href="https://www.chinacdc.cn/jkkp/mxfcrb/lnjk/202408/t20240823_295135.html">中国疾控中心 · BMI 适宜范围与体重管理</a></li><li><a target="_blank" rel="noopener" href="https://www.nia.nih.gov/health/maintaining-healthy-weight">美国国立卫生研究院 · 保持健康体重</a></li><li><a target="_blank" rel="noopener" href="https://doi.org/10.1093/ajcn/51.2.241">Mifflin 等（1990）：静息能量消耗估算方程</a></li><li><a target="_blank" rel="noopener" href="https://www.niddk.nih.gov/bwp">NIDDK：体重管理与能量消耗估算工具</a></li></ul></details>';
function goHome(){
 state={view:'home',lesson:0,card:0,q:0,wrong:0,feedback:null,review:false,reviewIndex:0,reviewList:[]};currentSpeech='';
 const plots=LESSONS.map((l,i)=>'<button type="button" class="plot '+(saved.done.includes(l.id)?'done':'')+'" data-lesson="'+i+'" style="--plotbg:'+l.color+'33"><span class="ploticon" aria-hidden="true">'+(saved.done.includes(l.id)?'🌼':l.icon)+'</span><span class="plot-title">'+l.name+'</span><span class="plot-sub">'+l.subtitle+'</span><span class="plot-status">'+(saved.done.includes(l.id)?'✓ 已学会・可复习':i+1+' / '+LESSONS.length+' · 开始学习')+'</span></button>').join('');
 const first=LESSONS.findIndex(l=>!saved.done.includes(l.id));
 const resume=saved.session&&!saved.done.includes(LESSONS[saved.session.lesson]?.id)&&Number.isInteger(saved.session.lesson)?saved.session:null;
 setPage('<section class="hero"><div class="hero-copy"><p class="kicker">陪你轻松学习</p><h1>杨帆博士的<br>减重经验</h1><p class="subtitle">听一听、想一想、答一答。八个小关卡，把健康体重管理的知识带回日常生活。</p><div class="actions"><button class="btn" id="start">'+(completed()===LESSONS.length?'查看我的智慧花园':resume?'继续学习':'🌱 开始学习')+'</button><button class="btn secondary" id="introVoice">听博士介绍</button></div></div><div class="hero-art">'+avatar('')+'</div></section><div class="garden-head"><h2>我的学习花园</h2><span class="progress-chip">'+completed()+' / '+LESSONS.length+' 朵智慧花</span></div><section class="garden">'+plots+'</section><div class="note" style="margin-top:22px">这里分享健康知识和生活经验。健康不只是体重，吃得营养、活动有力也很重要。</div>'+sourceLinks);
 $('#start').onclick=()=>{if(completed()===LESSONS.length)showSummary();else if(resume){state.lesson=resume.lesson;state.card=Math.min(Math.max(0,resume.card||0),lesson().cards.length-1);state.part=resume.part===1?1:0;state.q=Math.min(Math.max(0,resume.q||0),lesson().quiz.length-1);if(resume.view==='quiz'){state.view='quiz';showQuiz(true);}else showLesson(true);}else startLesson(first<0?0:first);};
 $('#introVoice').onclick=()=>speaking?clearSpeech():speak('你好，我是卡通版的杨帆博士。欢迎来到健康智慧花园！我们一起了解热量、基础代谢、食品标签、营养和肌肉。每答对一道题，你都会收获鼓励，每学完一关，你就种下一朵智慧花。慢慢来，答错也没有关系。',true);
 document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>startLesson(Number(b.dataset.lesson)));
}
function startLesson(i){state={view:'lesson',lesson:i,card:0,q:0,wrong:0,feedback:null,review:false,reviewIndex:0,reviewList:[]};showLesson(true);}
function persistSession(){if(!state.review){saved.session={lesson:state.lesson,card:state.card,part:state.part||0,q:state.q,view:state.view};commit();}}
function progressHeader(label,percent){return '<div class="crumb"><button type="button" class="back" id="backHome">← 花园首页</button><span>'+label+'</span></div><div class="track" role="progressbar" aria-label="本关学习进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(percent)+'"><span style="width:'+Math.max(0,Math.min(100,percent))+'%"></span></div>';}
function bindHome(){const b=$('#backHome');if(b)b.onclick=goHome;}
const visualMap={
 balance:[['🍚','摄入'],['⚖️','能量收支'],['🚶','消耗']],
 walk:[['🧹','做家务'],['🚶','散步'],['🪴','活动']],
 heart:[['❤️','心跳'],['🫁','呼吸'],['🌡️','体温']],
 meter:[['❤️','基础代谢'],['🚶','活动'],['🍚','消化']],
 phone:[['📱','提问 AI'],['📝','补充信息'],['🔍','核对估算']],
 food:[['🍜','食物照片'],['🫗','油与配料'],['🥄','实际份量']],
 label:[['📦','营养成分表'],['⚖️','份量'],['🧮','能量单位']],
 math:[['🔋','总消耗'],['➖','减去'],['🍲','总摄入']],
 blocks:[['🧮','理论换算'],['🌱','人体变化']],
 water:[['💧','水分'],['💪','肌肉'],['🌾','糖原']],
 scale:[['🌅','早晨'],['⚖️','同一台秤'],['👕','相近衣着']],
 trend:[['📅','日常记录'],['📈','长期趋势']],
 salt:[['🧂','适量盐'],['💧','正常补水']],
 milk:[['🥛','牛奶'],['☕','咖啡配料'],['💧','白开水']],
 rice:[['🍚','米饭'],['🌽','杂粮'],['🥔','薯类']],
 plate:[['🥦','蔬果'],['🍚','主食'],['🐟','蛋白质']],
 garden:[['🌱','小习惯'],['🌼','慢慢来'],['🌻','长期坚持']],
 strength:[['💪','肌肉'],['🚶','身体活动'],['🪑','站立']]
};
function visual(card){return '<div class="visual" aria-label="知识点图示">'+(visualMap[card.art]||[]).map(([icon,label])=>'<div class="visual-piece"><div class="visual-icon" aria-hidden="true">'+icon+'</div><span class="visual-label">'+label+'</span></div>').join('')+'</div>';}
function activeQuestion(){
 if(state.review){const item=state.reviewList[state.reviewIndex];return {l:LESSONS[item.lesson],q:LESSONS[item.lesson].quiz[item.q],li:item.lesson,qi:item.q};}
 return {l:lesson(),q:lesson().quiz[state.q],li:state.lesson,qi:state.q};
}
function burst(big=false){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const container=$('#confetti');clearTimeout(confettiTimer);container.replaceChildren();const colors=['#f0c15e','#6baf76','#e37e85','#6da2c8','#b58fd5','#f6a96c'];const n=big?76:38;
 const frag=document.createDocumentFragment();
 for(let i=0;i<n;i++){const p=document.createElement('span');p.className='particle'+(i%5===0?' star-shape':'');if(i%5===0)p.textContent=i%10===0?'🌸':'⭐';p.style.cssText='--x:'+(50+(Math.random()-.5)*25)+'%;--y:'+(38+Math.random()*18)+'%;--color:'+colors[i%colors.length]+';--time:'+(900+Math.random()*900)+'ms;--dx:'+((Math.random()-.5)*innerWidth*1.2)+'px;--dy:'+((Math.random()-.18)*innerHeight*.85)+'px;--spin:'+((Math.random()-.5)*1000)+'deg';frag.append(p);}
 container.append(frag);confettiTimer=setTimeout(()=>container.replaceChildren(),2100);
}
function chime(big=false){
 if(!saved.voice)return;
 try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioCtx??=new AC();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});const t=audioCtx.currentTime;const notes=big?[523.25,659.25,783.99,1046.5]:[523.25,659.25,783.99];notes.forEach((n,i)=>{const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.value=n;gain.gain.setValueAtTime(0,t+i*.1);gain.gain.linearRampToValueAtTime(.045,t+i*.1+.025);gain.gain.exponentialRampToValueAtTime(.001,t+i*.1+.32);osc.connect(gain);gain.connect(audioCtx.destination);osc.start(t+i*.1);osc.stop(t+i*.1+.34);});}catch{}
}
const cheers=['太棒了！','你真厉害！','完全正确！','真不错，记住啦！','学习得很扎实！','好样的！'];
function showQuiz(auto=false){
 state.view='quiz';persistSession();const info=activeQuestion(),{l,q,li,qi}=info,fb=state.feedback;
 const order=[0,1,2];const rotate=(li+qi*2)%3;for(let j=0;j<rotate;j++)order.push(order.shift());
 const letters=['A','B','C'], label=state.review?'复习小测验 · '+(state.reviewIndex+1)+' / '+state.reviewList.length:'第 '+(state.lesson+1)+' 关 · 小测验 '+(state.q+1)+' / '+l.quiz.length;
 const percent=state.review?(state.reviewIndex+1)/state.reviewList.length*100:(l.cards.length+state.q+1)/(l.cards.length+l.quiz.length)*100;
 const reading=q.q+'。'+order.map((a,i)=>letters[i]+'，'+q.a[a]).join('。');
 setPage('<div class="lesson-shell">'+progressHeader(label,percent)+'<article class="lesson-card quiz-card"><div class="lesson-intro"><div><p class="kicker">'+(state.review?'重温所学':l.name)+'</p><h2>'+q.q+'</h2></div>'+avatar()+'</div>'+readButton(reading)+'<p class="question-no">请选择一个答案</p><div class="answers">'+order.map((a,i)=>'<button type="button" class="answer '+(fb&&fb.correct&&a===q.c?'correct':fb&&!fb.correct&&a===fb.selected?'chosen-wrong':'')+'" data-answer="'+a+'" '+(fb?'disabled':'')+'><span class="letter" aria-hidden="true">'+letters[i]+'</span><span>'+q.a[a]+'</span>'+(fb&&fb.correct&&a===q.c?'<span aria-label="正确">✓</span>':'')+'</button>').join('')+'</div></article></div>',auto);
 bindHome();document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));

}
function answer(a){
 if(state.feedback)return;
 const {q,l,qi}=activeQuestion();
 const correct=a===q.c;
 if(!correct){state.wrong++;const id=l.id+':'+qi;if(!saved.missed.includes(id))saved.missed.push(id);commit();}
 state.feedback={correct,selected:a,cheer:cheers[(qi+state.lesson)%cheers.length]};
 showQuiz(true);
 if(correct){chime();burst();}
}
function nextQuestion(){
 if(state.review){const {l,qi}=activeQuestion();saved.missed=saved.missed.filter(x=>x!==l.id+':'+qi);commit();if(state.reviewIndex+1<state.reviewList.length){state.reviewIndex++;state.wrong=0;state.feedback=null;showQuiz(true);}else{state.review=false;showSummary(true);}return;}
 if(state.q+1<lesson().quiz.length){state.q++;state.wrong=0;state.feedback=null;showQuiz(true);}else showReward();
}
function showReward(){
 const l=lesson();state.view='reward';const fresh=!saved.done.includes(l.id);if(fresh)saved.done.push(l.id);saved.session=null;commit();
 setPage('<div class="lesson-shell">'+progressHeader('第 '+(state.lesson+1)+' 关 · 完成！',100)+'<article class="lesson-card reward-card"><div class="flower" aria-hidden="true">🌼</div><h2>'+ (fresh?'智慧花开了！':'复习完成！')+'</h2><p class="lead">恭喜你学会了「'+l.name+'」的知识。</p>'+avatar('reward-img')+'<div class="progress-chip">'+l.reward+' · '+completed()+' / '+LESSONS.length+'</div>'+readButton('太棒了，你学会了'+l.name+'这一关。你收获了'+l.reward+'。继续努力！')+'<button class="btn wide" id="nextLesson">'+(completed()===LESSONS.length?'看我的学习成果 →':'继续下一关 →')+'</button><button class="btn secondary wide" id="gardenBack">回到花园</button></article></div>',true);
 bindHome();chime(true);burst(true);$('#gardenBack').onclick=goHome;
 $('#nextLesson').onclick=()=>{if(completed()===LESSONS.length)showSummary(true);else{const next=LESSONS.findIndex((x,i)=>i>state.lesson&&!saved.done.includes(x.id));startLesson(next>=0?next:LESSONS.findIndex(x=>!saved.done.includes(x.id)));}};
}
function startReview(all=false){
 const list=[];LESSONS.forEach((l,li)=>l.quiz.forEach((q,qi)=>{if(all||saved.missed.includes(l.id+':'+qi))list.push({lesson:li,q:qi});}));
 if(!list.length){showSummary();return;}state={view:'quiz',lesson:0,card:0,q:0,wrong:0,feedback:null,review:true,reviewIndex:0,reviewList:list};showQuiz(true);
}
const habits=['规律吃饭，保证营养充足','多了解食物标签与饮食搭配','每天做力所能及的活动','保护肌肉，量力练习力量与平衡','必要时请医生或营养师帮助制定健康计划'];
function showFinal(){
 state.view='final';setPage('<div class="lesson-shell"><article class="lesson-card reward-card"><div class="flower">🌻</div><h2>健康生活，今天出发！</h2><div class="hero-art" style="min-height:200px">'+avatar('reward-img')+'</div><p class="lead">愿你吃得香、走得稳，带着今天学到的小习惯，过好每一天。</p>'+(choices.length?'<div class="note" style="text-align:left;width:100%"><strong>我的小小承诺</strong><ul>'+choices.map(i=>'<li>'+habits[i]+'</li>').join('')+'</ul></div>':'')+'<div class="final-garden">'+LESSONS.map((l,i)=>'<span class="final-flower" style="--delay:'+i*.1+'s">🌷</span>').join('')+'</div>'+readButton('太棒了！健康生活，今天出发！愿你吃得有营养，活动有力量，每天开开心心。')+'<button class="btn wide" id="finishHome">返回智慧花园</button><button class="btn secondary wide" id="finishReview">继续复习</button></article></div>',true);
 chime(true);burst(true);setTimeout(()=>{if(state.view==='final')burst(true);},1350);$('#finishHome').onclick=goHome;$('#finishReview').onclick=()=>showSummary();
}

