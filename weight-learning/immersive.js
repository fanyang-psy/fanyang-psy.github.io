'use strict';
/* Story presentation: retain the tested lesson, calculator, quiz and persistence logic. */
const STORY_PLACES=[
 {name:'能量庭院',scene:'garden',intro:'来，我们从花园里的能量账本开始。'},
 {name:'活力书屋',scene:'study',intro:'在书屋坐一会儿，看看身体每天怎样运转。'},
 {name:'智慧小站',scene:'study',intro:'让我们用手机认识 AI 记录助手。'},
 {name:'账本小亭',scene:'study',intro:'拿出我们的学习账本，一起做个小小的算术练习。'},
 {name:'晨光小屋',scene:'room',intro:'清晨的阳光洒进房间，我们聊聊体重的自然变化。'},
 {name:'食品小市集',scene:'kitchen',intro:'看看桌上的食物与标签，学习如何识别能量。'},
 {name:'丰收厨房',scene:'kitchen',intro:'我们一起把餐桌布置得有营养又丰富。'},
 {name:'活力步道',scene:'river',intro:'沿着小河散散步，聊聊如何保持肌肉与活力。'}
];
const STORY_MINIS={
 0:{title:'能量天平',text:'用积木代表虚拟能量。点一下三种收支情况，观察天平的方向。'},
 4:{title:'晨间体重日记',text:'这是一位虚拟角色的记录。点开一天的体重，再看一周的平均值，比较两种观察方式。'},
 5:{title:'食品标签小侦探',text:'找到包装上的单位，把千焦换成千卡。点击标签上的能量一行，试试转换。'},
 6:{title:'搭建一桌丰富的饭菜',text:'在食物篮里点击不同食物，把它们放上餐桌。均衡饮食既要种类丰富，也需要足够营养。'}
};
function storyStage(place,headline,body,sub='',reading='',kind=''){
 const p=place||STORY_PLACES[0];
 return '<section class="vn-stage scene-'+p.scene+' '+kind+'"><div class="scene-location"><span aria-hidden="true">✦</span> '+p.name+'</div><div class="scene-shade"></div><div class="vn-actors"><div class="actor-wrap">'+avatar('stage-actor')+'<span class="actor-tag">杨帆博士</span></div><div class="speech-panel"><span class="speaker-name">杨帆博士</span>'+(sub?'<p class="story-sub">'+sub+'</p>':'')+'<h2>'+headline+'</h2>'+(body?'<p class="lead">'+body+'</p>':'')+(reading?readButton(reading):'')+'</div></div></section>';
}
function attachSceneControls(){
 const stage=$('.vn-stage'),card=$('.lesson-shell > .fieldbook');
 if(stage&&card){card.classList.add('scene-content');stage.querySelector('.speech-panel').append(card);}
}
function wrapCelebration(scene='garden'){
 const shell=$('.lesson-shell'),card=$('.reward-card');if(!shell||!card)return;
 const stage=document.createElement('section');stage.className='vn-stage celebration-stage scene-'+scene;
 stage.innerHTML='<div class="scene-location">✦ 智慧花园</div><div class="scene-shade"></div><div class="vn-actors"><div class="actor-wrap"><span class="actor-tag">杨帆博士</span></div><div class="speech-panel celebration-speech"><span class="speaker-name">杨帆博士</span></div></div>';
 const img=card.querySelector('.reward-img');if(img){img.className='stage-actor';stage.querySelector('.actor-wrap').prepend(img);}
 const empty=card.querySelector('.hero-art');if(empty)empty.remove();
 card.classList.remove('lesson-card','scenic-reward');card.classList.add('scene-content');
 shell.insertBefore(stage,card);stage.querySelector('.speech-panel').append(card);
}
function storyHud(){
 const crumb=$('.crumb');if(crumb){const b=$('#backHome');if(b)b.textContent='← 暂停旅程';const h=document.createElement('span');h.className='hud-flower';h.textContent='🌼 '+completed()+' / 8';crumb.append(h);}
}
function makeScene(place,kind,includeLead){
 const shell=$('.lesson-shell'),card=$('.lesson-card'),intro=card?.querySelector('.lesson-intro');
 if(!shell||!card||!intro)return;
 shell.classList.add('immersive');card.classList.add('fieldbook');card.classList.remove('lesson-card');
 const stage=document.createElement('section');stage.className='vn-stage scene-'+place.scene+' '+kind;
 stage.innerHTML='<div class="scene-location">✦ '+place.name+'</div><div class="scene-shade"></div><div class="vn-actors"><div class="actor-wrap"><span class="actor-tag">杨帆博士</span></div><div class="speech-panel"><span class="speaker-name">杨帆博士</span></div></div>';
 const art=intro.querySelector('img');art.className='stage-actor';stage.querySelector('.actor-wrap').prepend(art);
 const panel=stage.querySelector('.speech-panel'), title=intro.firstElementChild;panel.append(title);
 if(includeLead){const lead=card.querySelector('.lead');if(lead)panel.append(lead);}
 const listen=card.querySelector('#listen');if(listen)panel.append(listen);
 intro.remove();shell.insertBefore(stage,card);card.classList.add('scene-content');panel.append(card);
 storyHud();
}
const baseHome=goHome;
goHome=function(){
 baseHome();const hero=$('.hero'),garden=$('.garden');hero.classList.add('storybook-cover');
 $('.hero .kicker').textContent='一场温暖的健康花园之旅';
 $('.hero .subtitle').textContent='跟随杨帆博士，在八站故事中听、学、动手、答题，让八朵智慧花依次绽放！';
 $('.hero-art').insertAdjacentHTML('beforeend','<span class="hero-speech">你好呀！<br>跟我一起出发吧！</span>');
 $('.garden-head h2').textContent='我的旅程序章';
 garden.classList.add('story-route');
 const next=LESSONS.findIndex(l=>!saved.done.includes(l.id));
 garden.querySelectorAll('.plot').forEach((old,i)=>{
  const item=document.createElement('div');const done=saved.done.includes(LESSONS[i].id);
  item.className='route-stop '+(done?'done':next===i?'current':'locked');
  item.innerHTML='<span class="route-dot" aria-hidden="true">'+(done?'🌼':i===next?'🍃':'🌱')+'</span><div class="route-details"><strong>'+STORY_PLACES[i].name+'</strong><span>'+LESSONS[i].name+'</span><span class="route-status">'+(done?'✓ 已完成':next===i?'下一站':'待开启')+'</span></div>';
  old.replaceWith(item);
 });
 const start=$('#start');if(next<0){start.textContent='欣赏我的智慧花园';const restart=document.createElement('button');restart.type='button';restart.className='btn secondary';restart.textContent='重新开始故事';restart.onclick=()=>{if(confirm('重新开始会清除这台设备上已有的学习进度，确定吗？')){saved.done=[];saved.missed=[];saved.session=null;estimate=null;choices=[];commit();goHome();}};start.parentElement.append(restart);}else if(saved.session)start.textContent='继续我的旅程 →';else start.textContent='🌿 开始故事 →';
};
const baseLesson=showLesson;
showLesson=function(auto=false){
 baseLesson(auto);const p=STORY_PLACES[state.lesson],l=lesson();
 makeScene(p,'lesson-scene',true);
 if(state.card===0){const panel=$('.speech-panel');const intro=document.createElement('p');intro.className='scene-intro-line';intro.textContent=p.intro;panel.querySelector('h2').before(intro);}
 const field=$('.fieldbook');field.insertAdjacentHTML('afterbegin','<div class="fieldbook-heading">🍃 博士的观察笔记</div>');
 const next=$('#next');
 if(state.card<l.cards.length-1)next.textContent='继续对话 →';
 else if(state.lesson===1)next.textContent='和博士一起计算 →';
 else if(STORY_MINIS[state.lesson]){next.textContent='体验互动任务 →';next.onclick=showStoryMini;}
 else next.textContent='走进智慧挑战 →';
};
const baseQuiz=showQuiz;
showQuiz=function(auto=false){
 baseQuiz(auto);const info=activeQuestion();
 makeScene(STORY_PLACES[info.li],'quiz-scene',false);
 const no=$('.question-no');if(no)no.textContent='轮到你回答啦';
 if(state.feedback){const box=$('.feedback');if(box){box.classList.add('reply-bubble');box.scrollIntoView({block:'nearest',behavior:'instant'});}}
};
const baseCalculator=showCalculator;
showCalculator=function(){baseCalculator();makeScene(STORY_PLACES[1],'task-scene',false);};
const baseReward=showReward;
const baseFinal=showFinal;
const baseSummary=showSummary;
let foodIndex=0,foodAnswered=false,foodDisplay=false;
showReward=function(){
 if(!state.review&&state.lesson===5&&!foodDisplay){
  foodIndex=0;foodAnswered=false;showFoodPuzzle();return;
 }
 baseReward();wrapCelebration(STORY_PLACES[state.lesson].scene);
 storyHud();foodDisplay=false;
};
showFinal=function(){baseFinal();wrapCelebration('garden');};
showSummary=function(auto=false){baseSummary(auto);makeScene(STORY_PLACES[7],'summary-scene',false);const card=$('.scene-content');document.querySelectorAll('.note').forEach(n=>{if(n.textContent.includes('回到第 2 关进行计算'))n.textContent='本次没有保留能量与 BMI 计算结果。个人信息仅在当前页面运算，退出后不保留。';});storyHud();if(saved.done.includes('labels')){const b=document.createElement('button');b.type='button';b.className='btn secondary';b.textContent='🍚 重看食物能量知识清单';b.onclick=()=>showFoodList(true);$('#reviewAll')?.after(b);}};
function beginMiniQuiz(){state.q=0;state.wrong=0;state.feedback=null;showQuiz(true);}
function showStoryMini(){
 state.view='mini';const m=STORY_MINIS[state.lesson],htmls={
 0:'<div class="balance-play"><div class="balance-visual"><div class="beam" id="beam"><div class="pan left"><span>食物摄入</span><div id="inTokens">🟩🟩🟩🟩</div></div><div class="pan right"><span>能量消耗</span><div id="outTokens">🟨🟨🟨🟨</div></div></div><div class="balance-stand"></div></div><div class="mini-controls"><button class="btn secondary" data-balance="0">摄入较多</button><button class="btn secondary" data-balance="1">两边相同</button><button class="btn secondary" data-balance="2">消耗较多</button></div><div class="mini-result" id="miniResult">逐个选择三种情况，让天平动起来。</div></div>',
 4:'<div class="week-play"><div class="week-grid">'+[70.1,70.4,70.0,70.3,69.9,70.2,70.1].map((n,i)=>'<button class="day-tile" data-day="'+i+'" data-value="'+n.toFixed(1)+'">星期'+['一','二','三','四','五','六','日'][i]+'<span>⚖️</span><strong>点击查看</strong></button>').join('')+'</div><button class="btn secondary wide" id="revealAverage">查看一周平均值</button><div class="mini-result" id="miniResult">点开一张日记卡片。</div></div>',
 5:'<div class="label-play"><div class="food-box"><span class="food-illustration">🥛</span><p>示例食品包装</p><div class="nutrition-label"><h3>营养成分表</h3><p>每 100 毫升</p><button class="label-line" id="convertLabel">能量 <strong>418.4 kJ</strong> <span>点击换算 →</span></button><p>蛋白质　3.0 g</p></div></div><div class="mini-result" id="miniResult">请点击标签里的能量一行。</div></div>',
 6:'<div class="meal-play"><div class="meal-table"><span class="meal-caption">我的营养餐桌</span><div class="plate-target" id="plateTarget"><span>点击食物，把它们放到餐桌上。</span></div></div><div class="food-basket">'+[['🍚','米饭或杂粮'],['🥦','蔬菜'],['🐟','鱼、肉或蛋'],['🍎','水果'],['🥛','牛奶或豆类'],['🫗','适量油脂']].map(([emoji,name],i)=>'<button data-food="'+i+'" class="food-card" aria-pressed="false"><span>'+emoji+'</span><strong>'+name+'</strong></button>').join('')+'</div><div id="miniResult" class="mini-result">选择多种食物，学习它们各自的营养作用。</div></div>'
 };
 setPage('<div class="lesson-shell immersive">'+progressHeader('第 '+(state.lesson+1)+' 站 · 互动任务',55)+storyStage(STORY_PLACES[state.lesson],m.title,m.text,'花园任务',m.title+'。'+m.text,'task-scene')+'<article class="fieldbook mini-board">'+htmls[state.lesson]+'<button class="btn gold wide" id="completeMini" disabled>完成任务，接受智慧挑战 →</button></article></div>',true);
 bindHome();attachSceneControls();storyHud();const unlock=()=>{$('#completeMini').disabled=false;};$('#completeMini').onclick=beginMiniQuiz;
 if(state.lesson===0){const seen=new Set();document.querySelectorAll('[data-balance]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.balance);seen.add(n);const vals=[[5,3],[4,4],[3,5]][n];$('#inTokens').textContent='🟩'.repeat(vals[0]);$('#outTokens').textContent='🟨'.repeat(vals[1]);$('#beam').style.transform='rotate('+[-7,0,7][n]+'deg)';document.querySelectorAll('[data-balance]').forEach(x=>x.classList.toggle('selected',x===b));$('#miniResult').textContent=['长期摄入多于消耗时，可能逐渐储存更多能量。','能量大致平衡。','消耗超过摄入就有能量缺口。'][n];speak($('#miniResult').textContent);if(seen.size===3)unlock();});}
 if(state.lesson===4){document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{b.querySelector('strong').textContent=b.dataset.value+' kg';b.classList.add('selected');$('#miniResult').textContent='这是单日体重，可能受水分等影响。';});$('#revealAverage').onclick=()=>{document.querySelectorAll('[data-day]').forEach(b=>{b.querySelector('strong').textContent=b.dataset.value+' kg';b.classList.add('selected');});$('#miniResult').textContent='一周平均约 70.1 kg。与只看一天相比，平均值更能反映总体变化。';speak($('#miniResult').textContent);unlock();};}
 if(state.lesson===5){$('#convertLabel').onclick=()=>{$('#miniResult').textContent='418.4 千焦 ÷ 4.184 ≈ 100 千卡。你找到能量单位啦！';$('#convertLabel').classList.add('selected');speak($('#miniResult').textContent);unlock();};}
 if(state.lesson===6){const foods=new Set();document.querySelectorAll('[data-food]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.food);if(foods.has(i))foods.delete(i);else foods.add(i);b.setAttribute('aria-pressed',String(foods.has(i)));b.classList.toggle('selected',foods.has(i));$('#plateTarget').innerHTML=foods.size?[...foods].map(x=>'<span class="plate-food">'+['🍚','🥦','🐟','🍎','🥛','🫗'][x]+'</span>').join(''):'<span>点击食物，把它们放到餐桌上。</span>';$('#miniResult').textContent=foods.size>=4?'真丰富！各种食物帮助提供不同营养。还需要保证适当份量。':'已选择 '+foods.size+' 种食物，可以再添加不同种类。';$('#completeMini').disabled=foods.size<4;});}
}
const FOOD_CARDS=[
 {emoji:'🦀',name:'清蒸大闸蟹一只',portion:'整只约 200 克，按可食部分估算',options:['约 20 千卡','约 90 千卡','约 350 千卡'],c:1,range:'约 70～130 千卡',reason:'河蟹有壳，不能把整只重量都当成可食重量。蟹黄多寡、大小和蘸料也会影响估算。',source:'中国食物成分查询平台：河蟹每100克可食部约 103 千卡，可食部比例约42%。'},
 {emoji:'🥟',name:'芹菜猪肉水饺 10 个',portion:'每个约 20 克，总共约 200 克',options:['约 100 千卡','约 370 千卡','约 800 千卡'],c:1,range:'约 330～430 千卡',reason:'饺子皮、猪肉馅和用油量都贡献能量。大小、配方与蘸料会让热量不同。',source:'中国食物标签平台的一个芹菜猪肉水饺产品，每100克772千焦，约185千卡。'},
 {emoji:'🧋',name:'喜茶咸酪碎银子',portion:'约 500 毫升，标准冰饮的第三方估算',options:['约 40 千卡','约 130 千卡','约 340 千卡'],c:2,range:'约 320～370 千卡',reason:'奶、芝士和奶盖本身有能量，甜度和具体配方都会影响。这个范围来自第三方饮品资料，并非品牌官方营养声明；以门店信息为准。',source:'第三方饮品资料：500毫升咸酪碎银子（冰）约321～362千卡。'},
 {emoji:'☕',name:'微糖拿铁咖啡一杯',portion:'约 350 毫升，普通牛奶、少量糖',options:['约 180 千卡','约 10 千卡','约 600 千卡'],c:0,range:'约 150～220 千卡',reason:'拿铁里的牛奶提供能量，少量糖也会增加能量；容量、牛奶种类和糖量不同，数字会变化。',source:'例如星巴克标准约473毫升Caffè Latte标注190千卡，实际微糖配方不同。'},
 {emoji:'🍚',name:'一碗熟米饭',portion:'约 150 克熟米饭，不加油',options:['约 30 千卡','约 180 千卡','约 550 千卡'],c:1,range:'约 170～200 千卡',reason:'一碗饭不是固定重量。米饭煮熟后有不少水分，实际热量取决于份量和做法。',source:'中国食物成分查询平台：蒸米饭约118千卡／100克。'},
 {emoji:'🍉',name:'一个小西瓜',portion:'整瓜约 2 公斤，果肉大约 1.1～1.3 公斤',options:['约 50 千卡','约 310 千卡','约 1200 千卡'],c:1,range:'约 290～350 千卡',reason:'西瓜含水丰富，每100克果肉能量不高，但整个瓜的果肉份量很大。西瓜皮不计入实际可食部分。',source:'中国食物成分查询平台：西瓜均值约26千卡／100克可食部。'},
 {emoji:'🍊',name:'一个橘子',portion:'约 100 克可食果肉，不含皮',options:['约 50 千卡','约 300 千卡','约 450 千卡'],c:0,range:'约 45～65 千卡',reason:'橘子大小、品种和成熟度会影响热量。水果也提供水分、维生素和膳食纤维。',source:'中国食物成分查询平台：柑橘均值约52千卡／100克可食部。'}
];
function showFoodPuzzle(auto=true){
 state.view='food';const f=FOOD_CARDS[foodIndex];const speech=f.name+'。'+f.portion+'。你猜大概有多少千卡？'+f.options.join('。');
 const answers=f.options.map((a,i)=>'<button data-food-answer="'+i+'" type="button" class="answer"><span class="letter">'+['A','B','C'][i]+'</span><span>'+a+'</span></button>').join('');
 setPage('<div class="lesson-shell immersive">'+progressHeader('食品小市集 · 猜热量 '+(foodIndex+1)+' / '+FOOD_CARDS.length,70+foodIndex/FOOD_CARDS.length*27)+storyStage(STORY_PLACES[5],'猜一猜，这份食物大概有多少能量？','请选择最接近的估算值。','博士的食品猜谜',speech,'quiz-scene')+'<article class="fieldbook food-puzzle"><div class="food-focus"><span>'+f.emoji+'</span><div><h3>'+f.name+'</h3><p>'+f.portion+'</p></div></div><div class="answers">'+answers+'</div><div id="foodFeedback"></div></article></div>',auto);
 bindHome();attachSceneControls();storyHud();foodAnswered=false;
 document.querySelectorAll('[data-food-answer]').forEach(b=>b.onclick=()=>{
  if(foodAnswered)return;foodAnswered=true;const good=Number(b.dataset.foodAnswer)===f.c;
  document.querySelectorAll('[data-food-answer]').forEach(x=>{x.disabled=true;if(Number(x.dataset.foodAnswer)===f.c)x.classList.add('correct');else if(x===b)x.classList.add('chosen-wrong');});
  $('#foodFeedback').innerHTML='<div class="feedback '+(good?'':'wrong')+'"><div class="feedback-header">'+avatar(good?'guide-jump':'guide')+'<div><h3>'+(good?'太棒了，猜得很接近！':'没关系，博士告诉你答案！')+'</h3><p class="star">'+f.range+'</p></div></div><p>'+f.reason+'</p><p class="small">'+f.source+'</p><button id="foodNext" class="btn gold wide">'+(foodIndex===FOOD_CARDS.length-1?'查看食物知识清单 →':'下一道猜谜 →')+'</button></div>';
  if(good){chime();burst();}
  speak((good?'太棒了，猜得很接近！':'没关系。正确的粗略范围是。')+f.range+'。'+f.reason);
  $('#foodFeedback').scrollIntoView({block:'nearest',behavior:'instant'});
  $('#foodNext').onclick=()=>{if(foodIndex+1<FOOD_CARDS.length){foodIndex++;showFoodPuzzle();}else showFoodList();};
 });
}
function showFoodList(fromSummary=false){
 foodDisplay=!fromSummary;state.view='foodlist';
 setPage('<div class="lesson-shell immersive">'+progressHeader('食品小市集 · 食物知识清单',100)+storyStage(STORY_PLACES[5],'把食物小知识带回家！','恭喜你完成了七道热量猜谜！记住这些食物的大致份量和能量，实际数值会因分量和配料而不同。','智慧笔记', '恭喜你完成食物猜谜。现在来看看七份食物的能量知识清单。'+FOOD_CARDS.map(f=>f.name+'，'+f.portion+'，'+f.range).join('。'),'lesson-scene')+'<article class="fieldbook food-reference"><h3>常见食物的能量估算</h3><div class="food-list">'+FOOD_CARDS.map(f=>'<div class="food-list-item"><span class="food-list-icon">'+f.emoji+'</span><div><strong>'+f.name+'</strong><p>'+f.portion+'</p></div><b>'+f.range+'</b></div>').join('')+'</div><div class="note">学会观察份量，而不是追求较低的数字。每种食物都有自身的营养与生活价值。</div><details class="sources"><summary>热量估算来源</summary><ul><li><a href="https://nlc.chinanutri.cn/fq/foodinfo/1103.html" target="_blank" rel="noopener">中国食物成分查询平台：河蟹</a></li><li><a href="https://nlc.chinanutri.cn/food/rSBBvQ14S8u6-DhZgnSoRg.html" target="_blank" rel="noopener">预包装食品营养标签：芹菜猪肉水饺示例</a></li><li><a href="https://www.nckfhsm.com/products/xian-lao-sui-yin-zi" target="_blank" rel="noopener">第三方饮品资料：咸酪碎银子</a></li><li><a href="https://www.starbucks.com/menu/product/407/hot/nutrition" target="_blank" rel="noopener">星巴克：拿铁营养信息示例</a></li><li><a href="https://nlc.chinanutri.cn/fq/foodinfo/287.html" target="_blank" rel="noopener">米饭</a> · <a href="https://nlc.chinanutri.cn/fq/foodinfo/739.html" target="_blank" rel="noopener">西瓜</a> · <a href="https://nlc.chinanutri.cn/fq/foodinfo/705.html" target="_blank" rel="noopener">柑橘</a></li></ul></details><button class="btn gold wide" id="finishFood">'+(fromSummary?'返回学习成果 →':'收下智慧笔记 →')+'</button></article></div>',true);
 bindHome();attachSceneControls();storyHud();$('#finishFood').onclick=()=>fromSummary?showSummary():showReward();
}
// Linear journey always continues from the first unfinished station; previous learning may be reviewed at the end.
goHome();
/* Original hand-painted icon atlas. Match whole emoji sequences, preserving surrounding text. */
const STICKER_ATLAS={
 '⚖':[0,0,'天平'],'❤':[1,0,'心脏'],'📱':[2,0,'手机'],'📷':[2,0,'手机'],
 '📝':[3,0,'笔记本'],'🧮':[3,0,'笔记本'],'📦':[3,0,'标签'],'📅':[0,1,'日历'],
 '🥛':[1,1,'牛奶'],'🍚':[2,1,'米饭'],'🌱':[3,1,'幼苗'],'🌿':[3,1,'叶片'],'🍃':[3,1,'叶片'],'🪴':[3,1,'植物'],
 '🦀':[0,2,'大闸蟹'],'🥟':[1,2,'水饺'],'🧋':[2,2,'奶茶'],'☕':[3,2,'咖啡'],
 '🍉':[0,3,'西瓜'],'🍊':[1,3,'橘子'],'🌼':[2,3,'智慧花'],'🌸':[2,3,'花朵'],'🌻':[2,3,'花朵'],'🌷':[2,3,'花朵'],
 '⭐':[3,3,'知识星'],'✦':[3,3,'星星']
};
const STICKER_RE=/(⚖️?|❤️?|📱|📷|📝|🧮|📦|📅|🥛|🍚|🌱|🌿|🍃|🪴|🦀|🥟|🧋|☕|🍉|🍊|🌼|🌸|🌻|🌷|⭐|✦)/gu;
function renderStickers(root){
 if(!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];
 while(walker.nextNode()){const n=walker.currentNode;STICKER_RE.lastIndex=0;if(!n.parentElement?.closest('script,style,textarea,select,.story-icon')&&STICKER_RE.test(n.nodeValue))ns.push(n);}
 ns.forEach(n=>{if(!n.parentNode)return;const f=document.createDocumentFragment();const parts=n.nodeValue.split(STICKER_RE);parts.forEach(part=>{if(!part)return;const entry=STICKER_ATLAS[part.replace(/\uFE0F/g,'')];if(!entry){f.append(document.createTextNode(part));return;}const mark=document.createElement('span');mark.className='story-icon';mark.setAttribute('role','img');mark.setAttribute('aria-label',entry[2]);mark.style.setProperty('--sx',(entry[0]*100/3)+'%');mark.style.setProperty('--sy',(entry[1]*100/3)+'%');f.append(mark);});n.replaceWith(f);});
}
renderStickers(app);renderStickers($('.brand'));
const stickerObserver=new MutationObserver(records=>{for(const r of records)for(const node of r.addedNodes){if(node.nodeType===1)renderStickers(node);else if(node.nodeType===3&&node.parentElement)renderStickers(node.parentElement);}});
stickerObserver.observe(app,{childList:true,subtree:true});
stickerObserver.observe($('#confetti'),{childList:true,subtree:true});
