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
function setSpeechButton(){const b=$('#listen');if(b)b.textContent=speaking?'⏹ 停止朗读':'🔊 听博士讲解';}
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
function readButton(text){currentSpeech=text;return '<button type="button" class="listen" id="listen">🔊 听博士讲解</button>';}
function bindListen(auto=false){const b=$('#listen');if(b)b.onclick=()=>speaking?clearSpeech():speak(currentSpeech,true);if(auto&&saved.voice)speak(currentSpeech);}
function updateTools(){
 document.body.classList.toggle('large',saved.large);
 $('#moreText').setAttribute('aria-pressed',String(saved.large));$('#moreText').innerHTML=saved.large?'A<sup>−</sup> <span>恢复字号</span>':'A<sup>+</sup><span> 大字</span>';
 $('#voiceToggle').setAttribute('aria-pressed',String(saved.voice));$('#voiceToggle').innerHTML=saved.voice?'🔊 <span>语音开</span>':'🔇 <span>语音关</span>';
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
 clearSpeech();app.innerHTML=html;app.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});bindListen(auto);
}
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const totalQuestions=LESSONS.reduce((a,l)=>a+l.quiz.length,0);
const completed=()=>saved.done.length;
const lesson=()=>LESSONS[state.lesson];
const avatar=(cls='guide')=>'<img class="'+cls+'" src="dr-yang.webp" alt="卡通杨帆博士" width="100" height="100">';
const sourceLinks='<details class="sources"><summary>知识来源与计算说明</summary><ul><li><a target="_blank" rel="noopener" href="https://www.nhc.gov.cn/wjw/ylyjs/202412/b3d40e0141834897808ce6c9dce76a60/files/1736390749000_59785.pdf">国家卫生健康委《体重管理指导原则（2024年版）》</a></li><li><a target="_blank" rel="noopener" href="https://www.kailu.gov.cn/jlhd/zcwdk/sysy/202512/t20251218_1022438.html">中国疾控中心：老年人体重维持在多少最合适？</a></li><li><a target="_blank" rel="noopener" href="https://www.nia.nih.gov/health/maintaining-healthy-weight">美国国立老龄研究所：保持健康体重</a></li><li><a target="_blank" rel="noopener" href="https://doi.org/10.1093/ajcn/51.2.241">Mifflin 等（1990）：静息能量消耗估算方程</a></li><li><a target="_blank" rel="noopener" href="https://www.niddk.nih.gov/bwp">NIDDK：体重管理与能量消耗估算工具</a></li></ul></details>';
function goHome(){
 state={view:'home',lesson:0,card:0,q:0,wrong:0,feedback:null,review:false,reviewIndex:0,reviewList:[]};currentSpeech='';
 const plots=LESSONS.map((l,i)=>'<button type="button" class="plot '+(saved.done.includes(l.id)?'done':'')+'" data-lesson="'+i+'" style="--plotbg:'+l.color+'33"><span class="ploticon" aria-hidden="true">'+(saved.done.includes(l.id)?'🌼':l.icon)+'</span><span class="plot-title">'+l.name+'</span><span class="plot-sub">'+l.subtitle+'</span><span class="plot-status">'+(saved.done.includes(l.id)?'✓ 已学会・可复习':i+1+' / '+LESSONS.length+' · 开始学习')+'</span></button>').join('');
 const first=LESSONS.findIndex(l=>!saved.done.includes(l.id));
 const resume=saved.session&&!saved.done.includes(LESSONS[saved.session.lesson]?.id)&&Number.isInteger(saved.session.lesson)?saved.session:null;
 setPage('<section class="hero"><div class="hero-copy"><p class="kicker">陪你轻松学习</p><h1>杨帆博士的<br>减重经验</h1><p class="subtitle">听一听、想一想、答一答。八个小关卡，把健康体重管理的知识变成生活智慧。</p><div class="actions"><button class="btn" id="start">'+(completed()===LESSONS.length?'查看我的智慧花园':resume?'继续学习':'🌱 开始学习')+'</button><button class="btn secondary" id="introVoice">🔊 听博士介绍</button></div></div><div class="hero-art">'+avatar('')+'</div></section><div class="garden-head"><h2>我的学习花园</h2><span class="progress-chip">'+completed()+' / '+LESSONS.length+' 朵智慧花</span></div><section class="garden">'+plots+'</section><div class="note" style="margin-top:22px">这里分享健康知识和生活经验。中老年朋友在改变体重前，建议先向医生或营养师了解自己的身体情况。学习游戏没有体重排名，也没有时间限制。</div>'+sourceLinks);
 $('#start').onclick=()=>{if(completed()===LESSONS.length)showSummary();else if(resume){state.lesson=resume.lesson;state.card=Math.min(Math.max(0,resume.card||0),lesson().cards.length-1);state.q=Math.min(Math.max(0,resume.q||0),lesson().quiz.length-1);if(resume.view==='quiz'){state.view='quiz';showQuiz(true);}else showLesson(true);}else startLesson(first<0?0:first);};
 $('#introVoice').onclick=()=>speaking?clearSpeech():speak('你好，我是卡通版的杨帆博士。欢迎来到健康智慧花园！我们一起了解热量、基础代谢、食品标签、营养和肌肉。每答对一道题，你都会收获鼓励，每学完一关，你就种下一朵智慧花。慢慢来，答错也没有关系。',true);
 document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>startLesson(Number(b.dataset.lesson)));
}
function startLesson(i){state={view:'lesson',lesson:i,card:0,q:0,wrong:0,feedback:null,review:false,reviewIndex:0,reviewList:[]};showLesson(true);}
function persistSession(){if(!state.review){saved.session={lesson:state.lesson,card:state.card,q:state.q,view:state.view};commit();}}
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
 milk:[['🥛','牛奶'],['☕','咖啡配料'],['💧','白水']],
 rice:[['🍚','米饭'],['🌽','杂粮'],['🥔','薯类']],
 plate:[['🥦','蔬果'],['🍚','主食'],['🐟','蛋白质']],
 garden:[['🌱','小习惯'],['🌼','慢慢来'],['🌻','长期坚持']],
 strength:[['💪','肌肉'],['🚶','身体活动'],['🪑','站立']]
};
function visual(card){return '<div class="visual" aria-label="知识点图示">'+(visualMap[card.art]||[]).map(([icon,label])=>'<div class="visual-piece"><div class="visual-icon" aria-hidden="true">'+icon+'</div><span class="visual-label">'+label+'</span></div>').join('')+'</div>';}
function showLesson(auto=false){
 state.view='lesson';state.feedback=null;persistSession();const l=lesson(),c=l.cards[state.card];
 setPage('<div class="lesson-shell">'+progressHeader('第 '+(state.lesson+1)+' 关 · 第 '+(state.card+1)+' / '+l.cards.length+' 页',(state.card+1)/(l.cards.length+l.quiz.length)*100)+'<article class="lesson-card"><div class="lesson-intro"><div><p class="kicker">'+l.name+' · '+c.tag+'</p><h2>'+c.title+'</h2></div>'+avatar()+'</div>'+readButton(c.title+'。'+c.text+'。举个例子。'+c.example)+visual(c)+'<p class="lead">'+c.text+'</p><div class="example"><strong>举个例子</strong><p>'+c.example+'</p></div><div class="navigation">'+(state.card>0?'<button type="button" class="btn secondary" id="prev">上一页</button>':'')+'<button type="button" class="btn" id="next">'+(state.card<l.cards.length-1?'下一页 →':state.lesson===1?'体验个人计算 →':'我明白了，开始小测验 →')+'</button></div></article></div>',auto);
 bindHome();if($('#prev'))$('#prev').onclick=()=>{state.card--;showLesson(true);};
 $('#next').onclick=()=>{if(state.card<l.cards.length-1){state.card++;showLesson(true);}else if(state.lesson===1){showCalculator();}else{state.q=0;state.wrong=0;state.feedback=null;showQuiz(true);}};
}
function calcMarkup(result){
 if(!result)return '';
 const {bmi,age,ree,lo,hi,category}=result;
 const ref=age>=80?'80 岁及以上：22.0～26.9':age>=65?'65～79 岁：20.0～26.9':'一般成年人：18.5～23.9';
 const low=age>=80?22:age>=65?20:18.5,high=age>=65?26.9:24;
 const pos=v=>Math.max(0,Math.min(100,(v-12)/28*100));
 return '<div class="calc-result"><h3>我的能量与 BMI 学习卡</h3>'+
 (ree!==null?'<div class="calc-values"><div class="calc-number"><span>静息消耗估算</span><strong>'+ree.toLocaleString('zh-CN')+'</strong><span>千卡 / 天</span></div><div class="calc-number"><span>总消耗粗略范围</span><strong>'+lo+'–'+hi+'</strong><span>千卡 / 天</span></div></div><p class="small">总消耗包含休息、活动及食物消化等能量。以上不是应吃上限，也不是个人减重处方。</p>':'<div class="note">静息能量公式原始研究对象为 19～78 岁健康成人，超出该年龄范围时这里不作估算。</div>')+
 '<div class="calc-number"><span>当前 BMI（体质指数）</span><strong>'+bmi.toFixed(1)+'</strong><span>中国一般成人分类：'+category+'</span></div>'+
 '<div class="bmi-box" role="img" aria-label="BMI '+bmi.toFixed(1)+'，中国一般成人分类 '+category+'，年龄适宜参考范围 '+ref+'"><div class="bmi-axis"><div class="bmi-seg low" style="width:'+pos(18.5)+'%"></div><div class="bmi-seg normal" style="width:'+(pos(24)-pos(18.5))+'%"></div><div class="bmi-seg high" style="width:'+(pos(28)-pos(24))+'%"></div><div class="bmi-seg veryhigh" style="flex:1"></div><span class="bmi-pointer" style="left:'+pos(bmi)+'%"><span>▼</span></span></div><div class="bmi-ticks"><span>12</span><span style="left:'+pos(18.5)+'%">18.5</span><span style="left:'+pos(24)+'%">24</span><span style="left:'+pos(28)+'%">28</span><span>40+</span></div><div class="reference-axis"><span style="left:'+pos(low)+'%;width:'+(pos(high)-pos(low))+'%"></span></div><p class="small">绿色线段：年龄适宜参考区间</p></div>'+
 '<div class="bmi-legend"><span>◼ 体重过低：低于 18.5</span><span>◼ 一般成人正常：18.5～23.9</span><span>◼ 超重：24.0～27.9</span><span>◼ 肥胖：28.0 及以上</span></div>'+
 '<p><strong>年龄适宜参考：'+ref+' kg/m²</strong></p><p class="small">BMI = 体重（公斤）÷ 身高（米）的平方；这里只采用中国成人分类，不代表所有亚洲国家的统一标准。BMI 无法区分脂肪与肌肉，老年人的参考范围与一般成人不同。它不代表必须改变体重，也不是一个越低越好的目标。</p></div>';
}
function showCalculator(){
 state.view='calculator';currentSpeech='体验个人计算。你可以输入年龄、性别、身高、体重和日常活动量，了解静息消耗与总消耗估算，以及体质指数。信息只在当前页面运算，不上传。不必填写，也可以跳过。计算值不是摄入上限，体质指数也不是越低越好。';
 setPage('<div class="lesson-shell">'+progressHeader('第 2 关 · 互动体验',50)+'<article class="lesson-card"><div class="lesson-intro"><div><p class="kicker">动手试一试</p><h2>了解我的身体数据</h2></div>'+avatar()+'</div>'+readButton(currentSpeech)+'<p class="lead">输入大概的个人信息，就能了解能量消耗的估算和 BMI。数据不会发送到服务器，本次体验结束后不会保留。你也可以直接跳过。</p><form id="calcForm" class="lesson-text"><div class="form-grid"><label class="field">年龄（岁）<input name="age" inputmode="numeric" type="number" min="18" max="110" required placeholder="例如 65"></label><label class="field">计算公式采用的性别<select name="sex" required><option value="">请选择</option><option value="f">女性</option><option value="m">男性</option><option value="none">不选择，只看 BMI</option></select></label><label class="field">身高（厘米）<input name="height" inputmode="decimal" type="number" min="100" max="230" step="0.1" required placeholder="例如 165"></label><label class="field">体重（公斤）<input name="weight" inputmode="decimal" type="number" min="25" max="250" step="0.1" required placeholder="例如 65"></label><label class="field" style="grid-column:1/-1">平时的活动量<select name="activity" required><option value="">请选择</option><option value="low">较少：大部分时间坐着或休息</option><option value="medium">一般：有家务、散步或日常外出</option><option value="high">较多：经常运动或体力活动</option></select></label></div><label class="choice"><input type="checkbox" name="eligible">我了解这是健康成年人使用的粗略估算，而不是饮食计划。若怀孕、患病、近期无故变轻或身体虚弱，应向专业人士咨询，而非照搬结果。</label><p class="form-message" id="calcMsg" role="status"></p><button class="btn" type="submit">🧮 计算与查看</button></form><div id="calcOutput">'+calcMarkup(estimate)+'</div><button class="btn secondary" id="skipCalc">'+(estimate?'继续小测验 →':'跳过计算，继续小测验 →')+'</button>'+sourceLinks+'</article></div>');
 bindHome();$('#calcForm').onsubmit=e=>{
  e.preventDefault();const d=new FormData(e.target);
  const age=Number(d.get('age')),height=Number(d.get('height')),weight=Number(d.get('weight')),sex=d.get('sex'),activity=d.get('activity');
  if(!Number.isInteger(age)||age<18||age>110||height<100||height>230||weight<25||weight>250||!sex||!activity){$('#calcMsg').textContent='请检查输入的年龄、身高、体重与活动量。';return;}
  if(!d.get('eligible')){$('#calcMsg').textContent='请阅读并确认计算说明，或直接跳过计算。';return;}
  const bmi=weight/(height/100)**2;
  let ree=null,lo=null,hi=null;
  if(age>=19&&age<=78&&(sex==='m'||sex==='f')){
   const raw=10*weight+6.25*height-5*age+(sex==='m'?5:-161);
   if(raw>0){const ranges={low:[1.4,1.5],medium:[1.5,1.75],high:[1.75,2.0]},r=ranges[activity];ree=Math.round(raw/10)*10;lo=Math.round(raw*r[0]/50)*50;hi=Math.round(raw*r[1]/50)*50;}
  }
  const category=bmi<18.5?'体重过低':bmi<24?'正常范围':bmi<28?'超重范围':'肥胖范围';
  estimate={age,bmi,ree,lo,hi,category};$('#calcOutput').innerHTML=calcMarkup(estimate);$('#calcMsg').textContent='计算完成！请把这些数字作为了解身体的参考。';$('#skipCalc').textContent='继续小测验 →';
  $('#calcOutput').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  speak('计算完成！你的体质指数约为'+bmi.toFixed(1)+'，一般成人分类为'+category+'。请看年龄参考范围。'+(ree!==null?'静息消耗估算约'+ree+'千卡，每日总消耗粗略范围约'+lo+'至'+hi+'千卡。这不是每天吃的上限。':'静息代谢暂不估算。')+'体质指数不代表全部健康状况，不要追求过低的数值。');
 };
 $('#skipCalc').onclick=()=>{state.q=0;state.feedback=null;state.wrong=0;showQuiz(true);};
}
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
 const feedbackHtml=fb?'<section class="feedback '+(fb.correct?'':'wrong')+'" role="status"><div class="feedback-header">'+avatar(fb.correct?'guide-jump':'guide')+'<div><h3>'+ (fb.correct?fb.cheer:'没关系，我们再想一想！')+'</h3><p class="star">'+(fb.correct?'⭐ 获得一颗知识星':'慢慢来，答错也是学习')+'</p></div></div><p>'+(fb.correct?q.why:state.wrong===1?q.retry:q.extra+' '+q.retry)+'</p><button class="btn '+(fb.correct?'gold':'secondary')+'" id="feedbackNext">'+(fb.correct?'继续 →':'再试一次 →')+'</button></section>':'';
 const reading=fb?(fb.correct?fb.cheer+'。'+q.why:'没关系。'+(state.wrong===1?q.retry:q.extra+' '+q.retry)):q.q+'。'+order.map((a,i)=>letters[i]+'，'+q.a[a]).join('。');
 setPage('<div class="lesson-shell">'+progressHeader(label,percent)+'<article class="lesson-card quiz-card"><div class="lesson-intro"><div><p class="kicker">'+(state.review?'重温所学':l.name)+'</p><h2>'+q.q+'</h2></div>'+avatar()+'</div>'+readButton(reading)+'<p class="question-no">请选择一个答案</p><div class="answers">'+order.map((a,i)=>'<button type="button" class="answer '+(fb&&fb.correct&&a===q.c?'correct':fb&&!fb.correct&&a===fb.selected?'chosen-wrong':'')+'" data-answer="'+a+'" '+(fb?'disabled':'')+'><span class="letter" aria-hidden="true">'+letters[i]+'</span><span>'+q.a[a]+'</span>'+(fb&&fb.correct&&a===q.c?'<span aria-label="正确">✓</span>':'')+'</button>').join('')+'</div>'+feedbackHtml+'</article></div>',auto);
 bindHome();document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));
 if(fb){$('#feedbackNext').onclick=()=>{if(fb.correct)nextQuestion();else{state.feedback=null;showQuiz(true);}};const f=$('.feedback');if(f)f.scrollIntoView({block:'nearest',behavior:'instant'});}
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
function showSummary(auto=false){
 state.view='summary';const all=completed()===LESSONS.length;
 setPage('<div class="lesson-shell">'+progressHeader('我的学习成果',100)+'<article class="lesson-card"><div class="lesson-intro"><div><p class="kicker">恭喜你</p><h2>'+ (all?'八朵智慧花都开了！':'我的健康知识成果')+'</h2></div>'+avatar()+'</div>'+readButton('恭喜你完成了学习。现在你已经认识了身体的能量、基础代谢和活动消耗、食物标签、体重变化、营养和肌肉。把学到的知识带回日常生活，照顾好自己的健康。')+'<div class="final-garden">'+LESSONS.map((l,i)=>'<span class="final-flower" style="--delay:'+i*.12+'s" aria-label="'+l.reward+'">'+(saved.done.includes(l.id)?'🌼':'🌱')+'</span>').join('')+'</div><p class="lead">你已掌握 '+completed()+' / '+LESSONS.length+' 个关卡。每个知识点都值得再温习。</p>'+(saved.missed.length?'<div class="note">你还有 '+saved.missed.length+' 道曾经答错的题目，可以再做一遍，帮大脑记得更牢。</div><button class="btn secondary" id="reviewMissed">📝 复习错题</button>':'<div class="note">真棒！暂时没有需要复习的错题。</div>')+'<button class="btn secondary" id="reviewAll">重做所有 '+totalQuestions+' 道测验</button>'+(estimate?calcMarkup(estimate):'<div class="note">如果想查看能量消耗与 BMI 的学习卡，可以回到第 2 关进行计算。</div>')+'<h3>把知识带回生活</h3><p>选择你愿意开始的小习惯（可多选）：</p><div class="choices">'+habits.map((h,i)=>'<label class="choice"><input type="checkbox" value="'+i+'" '+(choices.includes(i)?'checked':'')+'>'+h+'</label>').join('')+'</div><div class="note">每日能量消耗的估算不是减重摄入上限，也不要自行设定热量缺口。适合自己的饮食和体重目标需要结合年龄、肌肉、病史和营养状况判断。</div><button class="btn gold wide" id="finish">🌸 带着健康智慧出发！</button>'+sourceLinks+'</article></div>',auto);
 bindHome();if($('#reviewMissed'))$('#reviewMissed').onclick=()=>startReview();$('#reviewAll').onclick=()=>startReview(true);
 document.querySelectorAll('.choices input').forEach(x=>x.onchange=()=>{choices=[...document.querySelectorAll('.choices input:checked')].map(y=>Number(y.value));});
 $('#finish').onclick=showFinal;
}
function showFinal(){
 state.view='final';setPage('<div class="lesson-shell"><article class="lesson-card reward-card"><div class="flower">🌻</div><h2>健康生活，今天出发！</h2><div class="hero-art" style="min-height:200px">'+avatar('reward-img')+'</div><p class="lead">你已经在学习健康知识的路上迈出了重要一步。愿你天天有活力，开心地照顾自己。</p>'+(choices.length?'<div class="note" style="text-align:left;width:100%"><strong>我的小小承诺</strong><ul>'+choices.map(i=>'<li>'+habits[i]+'</li>').join('')+'</ul></div>':'')+'<div class="final-garden">'+LESSONS.map((l,i)=>'<span class="final-flower" style="--delay:'+i*.1+'s">🌷</span>').join('')+'</div>'+readButton('太棒了！健康生活，今天出发！愿你吃得有营养，活动有力量，每天开开心心。')+'<button class="btn wide" id="finishHome">返回智慧花园</button><button class="btn secondary wide" id="finishReview">继续复习</button></article></div>',true);
 chime(true);burst(true);setTimeout(()=>{if(state.view==='final')burst(true);},1350);$('#finishHome').onclick=goHome;$('#finishReview').onclick=()=>showSummary();
}
goHome();
