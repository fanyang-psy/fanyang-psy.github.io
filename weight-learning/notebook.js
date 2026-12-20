'use strict';
/* One scene, one idea: the illustrated notebook and dialogue pager. */
const BMI_BANDS=[
 {name:'体重过低',range:'低于 18.5',cls:'low',size:'18.5 以下'},
 {name:'正常范围',range:'18.5～23.9',cls:'normal',size:'18.5～23.9'},
 {name:'超重范围',range:'24.0～27.9',cls:'high',size:'24.0～27.9'},
 {name:'肥胖范围',range:'28.0 及以上',cls:'veryhigh',size:'28.0 以上'}
];
function notebookBands(){
 return '<div class="notebook-bands" aria-label="中国一般成人 BMI 四个区间">'+BMI_BANDS.map(b=>'<div class="band-card '+b.cls+'"><span class="band-swatch" aria-hidden="true"></span><strong>'+b.name+'</strong><b>'+b.range+'</b></div>').join('')+'</div>';
}
function ownReference(age){
 return age>=80?{low:22,high:26.9,label:'22.0～26.9'}:age>=65?{low:20,high:26.9,label:'20.0～26.9'}:{low:18.5,high:24,label:'18.5～23.9'};
}
function notebookRuler(bmi=null,ref=null){
 const pos=v=>Math.max(0,Math.min(100,(v-14)/19*100));
 const boundaries=[14,18.5,24,28,33];
 const segs=BMI_BANDS.map((b,i)=>'<div class="ruler-seg '+b.cls+'" style="width:'+((boundaries[i+1]-boundaries[i])/19*100)+'%"><span>'+['偏低','正常','超重','肥胖'][i]+'</span></div>').join('');
 const ticks=[18.5,24,28].map(x=>'<span class="ruler-tick" style="left:'+pos(x)+'%">'+x+'</span>').join('');
 return '<div class="notebook-ruler '+(bmi!==null?'has-pin':'')+'" role="img" aria-label="BMI 标尺：低于18.5体重过低，18.5至23.9正常，24至27.9超重，28及以上肥胖'+(bmi!==null?'，当前 BMI '+bmi.toFixed(1):'')+(ref?'，个人参考 '+ref.label:'')+'"><div class="ruler-track">'+segs+(bmi!==null?'<span class="ruler-pin '+(bmi>30?'at-end':'')+'" style="left:'+pos(bmi)+'%"></span>':'')+'</div><div class="ruler-labels">'+ticks+'</div>'+(ref?'<div class="personal-track"><span style="left:'+pos(ref.low)+'%;width:'+(pos(ref.high)-pos(ref.low))+'%"></span></div><p class="reference-key"><i></i> 个人参考区间 '+ref.label+'</p>':'')+'</div>';
}
function pageButtons(back,next,nextText='下一页 →',extra=''){
 return '<div class="navigation page-turn">'+(back?'<button class="btn secondary" type="button" id="pageBack">上一页</button>':'')+extra+'<button class="btn" type="button" id="pageNext">'+nextText+'</button></div>';
}
function scenePage({place=STORY_PLACES[1],progress,title,text='',sub='',inner='',nav='',reading='',auto=true,percent=50,kind='lesson-scene'}){
 setPage('<div class="lesson-shell immersive paged-shell">'+progressHeader(progress,percent)+storyStage(place,title,text,sub,reading||title+'。'+text,kind+' paged-stage')+'<article class="fieldbook notebook-content">'+inner+nav+'</article></div>',auto);
 attachSceneControls();bindHome();storyHud();
}
function linkPages(back,next){if($('#pageBack'))$('#pageBack').onclick=back;if($('#pageNext'))$('#pageNext').onclick=next;}
function nextLearningCard(){
 const l=lesson();state.part=0;
 if(state.card<l.cards.length-1){state.card++;showLesson(true);}
 else if(state.lesson===1)showCalculator();
 else if(STORY_MINIS[state.lesson])showStoryMini();
 else beginMiniQuiz();
}
function showLesson(auto=false){
 state.view='lesson';state.feedback=null;const l=lesson(),c=l.cards[state.card],special=c.art.startsWith('bmi-');
 const part=special?0:state.part===1?1:0;state.part=part;persistSession();
 const title=part?'举个例子':c.title,text=part?c.example:c.text;
 let inner='';
 if(c.art==='bmi-formula')inner='<div class="formula-page"><div class="formula-note"><b>BMI</b><span>=</span><div class="fraction"><strong>体重（公斤）</strong><strong>身高（米）× 身高（米）</strong></div></div><p class="small">60 ÷ (1.65 × 1.65) ≈ 22.0</p></div>';
 if(c.art==='bmi-cards')inner=notebookBands();
 if(c.art==='bmi-ruler')inner='<div class="paper-ruler">'+notebookRuler()+'</div>';
 if(c.art==='bmi-health')inner='<div class="health-note"><span>❤️</span><strong>营养充足 · 肌肉有力 · 身体健康</strong></div>';
 // Explanations and examples have their own pages, rather than a long card and a second panel.
 if(!special&&part)inner=visual(c);
 const last=state.card===l.cards.length-1;
 const forward=!special&&!part?'看个例子 →':last?(state.lesson===1?'开始计算 →':STORY_MINIS[state.lesson]?'互动任务 →':'开始小测验 →'):'下一页 →';
 const reading=title+'。'+text+(c.art==='bmi-cards'?'。'+BMI_BANDS.map(b=>b.name+'，'+b.range).join('。'):c.art==='bmi-formula'?'。六十公斤，身高一点六五米，体质指数约二十二。':c.art==='bmi-ruler'?'。分界点是十八点五、二十四和二十八。':'');
 scenePage({place:STORY_PLACES[state.lesson],progress:'第 '+(state.lesson+1)+' 关 · '+(state.card+1)+' / '+l.cards.length+(part?' · 例子':''),title,text,sub:c.art==='bmi-cards'?'中国成人参考分类':special?'博士的手账':part?'生活小例子':l.name,reading,inner,nav:pageButtons(part||state.card>0,true,forward),auto});
 const track=$('.track');const pc=(state.card+1)/(l.cards.length+l.quiz.length)*100;track.setAttribute('aria-valuenow',String(Math.round(pc)));track.firstElementChild.style.width=pc+'%';
 linkPages(()=>{if(part){state.part=0;}else if(state.card>0){state.card--;state.part=lesson().cards[state.card].art.startsWith('bmi-')?0:1;}showLesson(true);},()=>{if(!special&&!part){state.part=1;showLesson(true);}else nextLearningCard();});
};
// Keep question and answer feedback as individual scenes.
const quizWithScene=showQuiz;
showQuiz=function(auto=false){
 if(!state.feedback){
  quizWithScene(auto);
  $('.lesson-shell')?.classList.add('paged-shell');$('.vn-stage')?.classList.add('paged-stage');
  const instruction=$('.question-no');if(instruction)instruction.remove();
  return;
 }
 state.view='quiz';persistSession();const {q,l,li}=activeQuestion(),fb=state.feedback;
 const msg=fb.correct?q.why:state.wrong===1?q.retry:q.extra+' '+q.retry;
 const done=fb.correct?fb.cheer:'没关系，再想一想！';
 scenePage({place:STORY_PLACES[li],progress:state.review?'复习小测验 · '+(state.reviewIndex+1)+' / '+state.reviewList.length:'第 '+(li+1)+' 关 · 小测验 '+(state.q+1)+' / '+l.quiz.length,title:done,text:msg,percent:state.review?(state.reviewIndex+1)/state.reviewList.length*100:(l.cards.length+state.q+1)/(l.cards.length+l.quiz.length)*100,sub:fb.correct?'收获一颗知识星':'博士的提示',inner:'<div class="feedback '+(fb.correct?'':'wrong')+' story-feedback"><span class="feedback-mark">'+(fb.correct?'⭐':'🌿')+'</span><strong>'+(fb.correct?'答对啦！':'我们再试一次')+'</strong><button class="btn '+(fb.correct?'gold':'secondary')+' wide" id="feedbackNext">'+(fb.correct?'继续 →':'再试一次 →')+'</button></div>',reading:done+'。'+msg,auto,kind:'quiz-scene'});
 $('#feedbackNext').onclick=()=>{if(fb.correct)nextQuestion();else{state.feedback=null;showQuiz(true);}};
};
// Personal information is kept only in memory. One short form page at a time.
let calcDraft={age:'',sex:'',height:'',weight:'',activity:'',eligible:false},resultPage=0,formPage=0;
const fieldValue=k=>escapeHTML(calcDraft[k]||'');
const pick=(k,v)=>calcDraft[k]===v?' checked':'';
const option=(v,label)=>'<option value="'+v+'" '+(calcDraft.sex===v?'selected':'')+'>'+label+'</option>';
function showCalculator(){
 calcDraft={age:'',sex:'',height:'',weight:'',activity:'',eligible:false};showCalcStep(0);
}
function showCalcStep(n){
 state.view='calculator';formPage=n;const pages=[
 {title:'先填写两项信息',text:'只在本页计算，资料不上传。',body:'<label class="field">年龄（岁）<input name="age" type="number" inputmode="numeric" autocomplete="off" min="18" max="110" step="1" required value="'+fieldValue('age')+'"></label><label class="field">性别（用于估算公式）<select name="sex" required>'+option('','请选择')+option('f','女性')+option('m','男性')+option('none','不选择，只看 BMI')+'</select></label>'},
 {title:'填写身高与体重',text:'大致数值即可。',body:'<label class="field">身高（厘米）<input name="height" inputmode="decimal" type="number" min="100" max="230" step="0.1" required value="'+fieldValue('height')+'"></label><label class="field">体重（公斤）<input name="weight" inputmode="decimal" type="number" min="25" max="250" step="0.1" required value="'+fieldValue('weight')+'"></label>'},
 {title:'平时活动量如何？',text:'请选择最接近自己日常生活的一项。',body:'<div class="activity-picks">'+[['low','较少','大部分时间坐着或休息'],['medium','一般','家务、散步或日常外出'],['high','较多','经常运动或体力活动']].map(([v,t,d])=>'<label class="choice"><input name="activity" type="radio" value="'+v+'" required'+pick('activity',v)+'><span><strong>'+t+'</strong><small>'+d+'</small></span></label>').join('')+'</div>'},
 {title:'准备好了吗？',text:'我将为你估计身体消耗与 BMI。',body:'<div class="note">孕期、患病、身体虚弱或近期无故变轻时，请先咨询专业人士。</div><label class="choice"><input type="checkbox" name="eligible" required'+(calcDraft.eligible?' checked':'')+'>我了解这只是估算。</label>'}
 ];
 const p=pages[n];const readFields=['填写年龄和性别。也可以只看体质指数。','身高请填厘米，体重请填公斤。','较少，大部分时间坐着或休息。一般，家务、散步或日常外出。较多，经常运动或体力活动。','适用于健康成年人。孕期、患病、身体虚弱或近期无故变轻时，先向专业人士咨询。'];scenePage({reading:p.title+'。'+p.text+readFields[n],progress:'个人手账 · '+(n+1)+' / 4',percent:(n+1)*25,title:p.title,text:p.text,sub:'博士帮你计算',kind:'task-scene',inner:'<form class="calc-wizard" id="calcForm" autocomplete="off">'+p.body+'<div class="page-turn navigation">'+(n?'<button type="button" class="btn secondary" id="calcPrev">上一页</button>':'')+'<button class="btn" type="submit">'+(n===3?'计算 →':'下一页 →')+'</button></div></form><button class="skip-link" id="skipCalc">跳过计算，开始小测验</button>',auto:true});
 const form=$('#calcForm');form.addEventListener('input',e=>{const t=e.target;if(t.name)calcDraft[t.name]=t.type==='checkbox'?t.checked:t.value;});
 form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);for(const [k,v] of d.entries())calcDraft[k]=k==='eligible'?true:v;if(n<3)showCalcStep(n+1);else calculateNotebook();};
 if($('#calcPrev'))$('#calcPrev').onclick=()=>showCalcStep(n-1);
 $('#skipCalc').onclick=()=>{estimate=null;calcDraft={};beginMiniQuiz();};
}
function calculateNotebook(){
 const {sex,activity}=calcDraft,age=Number(calcDraft.age),height=Number(calcDraft.height),weight=Number(calcDraft.weight);
 if(!Number.isInteger(age)||age<18||age>110||!Number.isFinite(height)||height<100||height>230||!Number.isFinite(weight)||weight<25||weight>250||!['f','m','none'].includes(sex)||!['low','medium','high'].includes(activity)||!calcDraft.eligible){showCalcStep(0);return;}
 const bmi=Number((weight/(height/100)**2).toFixed(1));
 let ree=null,lo=null,hi=null;
 if(age>=19&&age<=78&&sex!=='none'){
  const raw=10*weight+6.25*height-5*age+(sex==='m'?5:-161);
  if(raw>0){const r={low:[1.4,1.5],medium:[1.5,1.75],high:[1.75,2.0]}[activity];ree=Math.round(raw/10)*10;lo=Math.round(raw*r[0]/50)*50;hi=Math.round(raw*r[1]/50)*50;}
 }
 const category=bmi<18.5?'体重过低':bmi<24?'正常范围':bmi<28?'超重范围':'肥胖范围';
 estimate={age,bmi,ree,lo,hi,category};showCalcResult(0);chime();burst();
}
const kcal=n=>n.toLocaleString('zh-CN');
function bigNumber(label,value,unit=''){
 return '<div class="notebook-number"><span>'+label+'</span><strong>'+value+'</strong>'+(unit?'<span>'+unit+'</span>':'')+'</div>';
}
function calcMarkup(r){
 if(!r)return '';
 const ref=ownReference(r.age);
 return '<div class="notebook-recap"><div class="recap-title"><span>📝</span><h3>我的身体手账</h3></div><div class="recap-grid">'+(r.ree!==null?bigNumber('静息消耗',kcal(r.ree),'千卡 / 天')+bigNumber('每日总消耗',kcal(r.lo)+'～'+kcal(r.hi),'千卡 / 天'):'<div class="recap-unavailable">本次暂未估算能量消耗</div>')+bigNumber('当前 BMI',r.bmi.toFixed(1),r.category)+bigNumber('个人 BMI 参考',ref.label)+'</div>'+notebookRuler(r.bmi,ref)+'<p class="small">消耗量是估算值，BMI 还要结合身体状况看。</p></div>';
};
function showCalcResult(n,auto=true){
 if(!estimate){showCalculator();return;}state.view='calcresult';resultPage=n;
 const r=estimate,ref=ownReference(r.age),available=r.ree!==null;
 const pages=[
 {title:'我的静息消耗',text:available?'即使安静休息，身体也需要这些能量来维持运转。':'本次没有足够适用的信息来估算静息消耗，可以继续查看 BMI。',inner:available?bigNumber('静息能量消耗估算',kcal(r.ree),'千卡 / 天'):'<div class="health-note"><span>🌿</span><strong>继续认识自己的身体数据</strong></div>',read:available?'你的静息能量消耗估算约 '+r.ree+' 千卡每天。':''},
 {title:'一天的总消耗',text:available?'加入活动、消化等日常能量开销，总消耗比静息消耗多。':'总消耗包括休息、活动和食物消化，本次暂不估算数值。',inner:available?bigNumber('每日总消耗估算范围',kcal(r.lo)+'～'+kcal(r.hi),'千卡 / 天')+'<p class="small">这不是每日进食上限。</p>':'',read:available?'每日总消耗粗略估计在 '+r.lo+' 到 '+r.hi+' 千卡之间。这不是每日进食上限。':''},
 {title:'我的 BMI 在哪里？',text:r.bmi<14?'你的数值在标尺左端以外。':r.bmi>33?'你的数值在标尺右端以外。':'小红旗标出了你的位置。',inner:bigNumber('当前 BMI',r.bmi.toFixed(1), '一般成人分类：'+r.category)+notebookRuler(r.bmi),read:'你的 BMI 约为 '+r.bmi.toFixed(1)+'，一般成人分类属于'+r.category+'。'},
 {title:'适合自己的参考区间',text:'绿线标出了你的参考区间。',inner:bigNumber('当前 BMI',r.bmi.toFixed(1))+notebookRuler(r.bmi,ref)+'<p class="small">健康还要结合营养、肌肉与身体状况判断。</p>',read:'结合你填写的资料，BMI 参考区间为 '+ref.label+'。不是越低越好。'},
 {title:'我的身体手账',text:'刚才了解的数字都整理在这里。',inner:calcMarkup(r),read:'静息消耗约 '+r.ree+' 千卡，每日总消耗约 '+r.lo+' 到 '+r.hi+' 千卡。你的 BMI 为 '+r.bmi.toFixed(1)+'，个人参考范围是 '+ref.label+'。'}
 ];
 if(!available){pages.splice(0,2);pages[0].text='本次只看 BMI。'+pages[0].text;pages[2].read='你的 BMI 约为 '+r.bmi.toFixed(1)+'，个人参考区间为 '+ref.label+'。';}
 const p=pages[n];scenePage({progress:'计算结果 · '+(n+1)+' / '+pages.length,percent:(n+1)/pages.length*100,title:p.title,text:p.text,sub:n===0?'计算完成！':'我的身体手账',inner:p.inner,nav:pageButtons(true,true,n===pages.length-1?'继续小测验 →':'下一页 →'),reading:p.title+'。'+p.text+'。'+p.read,auto,kind:'task-scene'});
 linkPages(()=>n?showCalcResult(n-1):showCalcStep(3),()=>n<pages.length-1?showCalcResult(n+1):beginMiniQuiz());
}
// The closing recap is split from the choices, so the player does not have to scroll past it.
function showSummary(auto=false){renderSummaryPage(0,auto);};
function renderSummaryPage(n,auto=true){
 state.view='summary';const all=completed()===LESSONS.length;
 const icons=LESSONS.map((l,i)=>'<span class="final-flower" style="--delay:'+i*.12+'s" aria-label="'+l.reward+'">'+(saved.done.includes(l.id)?'🌼':'🌱')+'</span>').join('');
 let title,text,inner;
 if(n===0){
  title=all?'八朵智慧花都开了！':'我的健康知识成果';text='你已掌握 '+completed()+' / '+LESSONS.length+' 关。每一朵花都是你的学习成果！';
  inner='<div class="final-garden">'+icons+'</div><div class="summary-review">'+(saved.missed.length?'<button class="btn secondary" id="reviewMissed">复习 '+saved.missed.length+' 道错题</button>':'')+'<button class="btn secondary" id="reviewAll">重做所有 '+totalQuestions+' 道测验</button>'+(saved.done.includes('labels')?'<button class="btn secondary" id="reviewFood">重看食物知识清单</button>':'')+'</div>';
 }else if(n===1){title='我的身体手账';text=estimate?'这是刚才的个人计算结果。':'这次没有保留个人计算结果。';inner=estimate?calcMarkup(estimate):'<div class="health-note"><span>📝</span><strong>你已经学会如何理解身体能量和 BMI。</strong></div>';}
 else{
  title='把知识带回生活';text='选一选，你愿意开始哪些小习惯？';inner='<div class="choices habit-picks">'+habits.map((h,i)=>'<label class="choice"><input type="checkbox" value="'+i+'" '+(choices.includes(i)?'checked':'')+'>'+h+'</label>').join('')+'</div>';
 }
 scenePage({place:STORY_PLACES[7],progress:'旅程手账 · '+(n+1)+' / 3',percent:100,title,text,sub:'博士的祝福',inner,nav:pageButtons(n>0,true,n===2?'带着健康智慧出发！':'下一页 →'),auto,kind:'summary-scene'});
 linkPages(()=>renderSummaryPage(n-1),()=>n===2?showFinal():renderSummaryPage(n+1));
 if($('#reviewMissed'))$('#reviewMissed').onclick=()=>startReview();if($('#reviewAll'))$('#reviewAll').onclick=()=>startReview(true);if($('#reviewFood'))$('#reviewFood').onclick=()=>showFoodList(true);
 document.querySelectorAll('.choices input').forEach(x=>x.onchange=()=>{choices=[...document.querySelectorAll('.choices input:checked')].map(y=>Number(y.value));});
}
// Account for browser chrome, orientation changes and the optional large-text setting.
function fitReadingPage(){
 const body=document.body;
 body.classList.remove('compact-page','tight-page');
 if(!body.classList.contains('in-story')||window.innerWidth>540)return;
 const over=()=>document.querySelector('.topbar').offsetHeight+app.offsetHeight>window.innerHeight+1;
 if(over())body.classList.add('compact-page');
 if(over())body.classList.add('tight-page');
}
let fitFrame;
function scheduleFit(){
 cancelAnimationFrame(fitFrame);
 fitFrame=requestAnimationFrame(fitReadingPage);
}
new MutationObserver(scheduleFit).observe(app,{childList:true,subtree:true});
window.addEventListener('resize',scheduleFit);
$('#moreText').addEventListener('click',scheduleFit);
document.fonts?.ready.then(scheduleFit);
goHome();
