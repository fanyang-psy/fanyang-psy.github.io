'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), clamp=n=>Math.max(0,Math.min(100,n)), pick=a=>a[Math.floor(Math.random()*a.length)], uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const KEY='xiangxiang-castle-v1', types={pig1:'香香猪',pig2:'口水猪',cat:'西西',whitepig:'猪小白（女生）',zhaipig:'猪小翟',molipig:'猪茉莉',hamster:'金丝熊仓鼠',other:'小熊'}, foods=['煮一碗热汤','吃了一块小蛋糕','做了自己的拿手菜','喝了杯热茶'];
const premium={"microwave":["蒸烤微波炉","hunger",138,"加热美味料理","奶油白 · 蒸烤一体","<rect x=\"8\" y=\"24\" width=\"84\" height=\"53\" rx=\"6\" fill=\"#f6f1e8\"/><rect x=\"15\" y=\"31\" width=\"54\" height=\"37\" rx=\"3\" fill=\"#565a5b\"/><rect x=\"19\" y=\"36\" width=\"46\" height=\"27\" rx=\"2\" fill=\"#87979a\"/><path d=\"M23 56h38\" stroke=\"#d5e2dc\"/><rect x=\"75\" y=\"32\" width=\"10\" height=\"13\" rx=\"2\" fill=\"#b1c7ba\"/><circle cx=\"80\" cy=\"57\" r=\"6\" fill=\"#d5d4cc\"/>"],"washer":["滚筒洗烘一体机","mood",180,"洗衣并烘干衣物","珍珠白 · 大容量滚筒","<rect x=\"18\" y=\"7\" width=\"64\" height=\"77\" rx=\"5\" fill=\"#f2f3ef\"/><path d=\"M18 25h64\"/><circle cx=\"50\" cy=\"54\" r=\"23\" fill=\"#b9bfc1\"/><circle cx=\"50\" cy=\"54\" r=\"17\" fill=\"#75939b\"/><path d=\"M35 58q13-19 30 0v6H35Z\" fill=\"#e7c0b7\"/><path d=\"M26 15h18\" stroke-width=\"5\"/><circle cx=\"67\" cy=\"16\" r=\"5\" fill=\"#d1d5ce\"/>"],"espresso":["全自动咖啡机","energy",165,"制作一杯香浓咖啡","银灰机身 · 一键现磨","<rect x=\"16\" y=\"17\" width=\"69\" height=\"60\" rx=\"7\" fill=\"#d4d4d0\"/><rect x=\"22\" y=\"22\" width=\"57\" height=\"18\" rx=\"4\" fill=\"#575956\"/><rect x=\"33\" y=\"25\" width=\"30\" height=\"10\" rx=\"2\" fill=\"#b5d4c6\"/><rect x=\"29\" y=\"42\" width=\"43\" height=\"31\" rx=\"3\" fill=\"#66605b\"/><path d=\"M45 40v12m10-12v12\"/><path d=\"M40 56h23v12q-11 9-23 0Z\" fill=\"#fff1d8\"/><path d=\"M63 58h6q7 5-6 10M10 78h80v5H10Z\" fill=\"#aaa9a1\"/><path d=\"M27 17V7h35v10\" fill=\"#8e8074\"/>"],"fridge":["双门冰箱","hunger",155,"从冰箱拿出新鲜食材","珍珠白 · 双门保鲜","<rect x=\"25\" y=\"7\" width=\"50\" height=\"76\" rx=\"7\" fill=\"#f1f1e8\"/><path d=\"M25 42h50M65 21v14m0 14v20\" stroke=\"#a0a6a2\" stroke-width=\"4\"/><path d=\"M31 13v23m0 12v29\" stroke=\"#fffaf0\" stroke-width=\"4\"/>"],"robot":["扫地机器人","mood",95,"让扫地机器人整理房间","圆润白色 · 自动清洁","<ellipse cx=\"50\" cy=\"55\" rx=\"35\" ry=\"24\" fill=\"#d4d9d5\"/><ellipse cx=\"50\" cy=\"49\" rx=\"35\" ry=\"23\" fill=\"#fbf7ee\"/><ellipse cx=\"50\" cy=\"42\" rx=\"12\" ry=\"7\" fill=\"#c2ccc7\"/><circle cx=\"50\" cy=\"62\" r=\"3\" fill=\"#83af92\"/>"],"purifier":["空气净化器","energy",110,"开启空气净化器","柔白圆柱 · 安静运转","<rect x=\"30\" y=\"11\" width=\"40\" height=\"70\" rx=\"12\" fill=\"#f5f4eb\"/><ellipse cx=\"50\" cy=\"16\" rx=\"17\" ry=\"5\" fill=\"#83948f\"/><rect x=\"40\" y=\"25\" width=\"20\" height=\"9\" rx=\"3\" fill=\"#b9d8bd\"/><path d=\"M37 48h26m-26 6h26m-26 6h26m-26 6h26m-26 6h26\" stroke=\"#b6c2ba\"/>"],"lamp":["复古阅读落地灯","skill",65,"在暖光下阅读","黄铜灯架 · 奶油灯罩","<ellipse cx=\"50\" cy=\"81\" rx=\"23\" ry=\"5\" fill=\"#bc9b6f\"/><path d=\"M50 80V19\" stroke=\"#b59968\" stroke-width=\"4\"/><path d=\"M33 11h34l13 32H20Z\" fill=\"#f8e5b5\"/><path d=\"M24 43h52\" stroke=\"#d5af75\" stroke-width=\"4\"/>"],"velvet":["绒布双人沙发","mood",125,"窝在柔软沙发上","奶茶色绒布 · 双人座","<rect x=\"15\" y=\"21\" width=\"70\" height=\"42\" rx=\"13\" fill=\"#d8b7a4\"/><rect x=\"9\" y=\"44\" width=\"82\" height=\"30\" rx=\"10\" fill=\"#eacdb8\"/><rect x=\"7\" y=\"37\" width=\"16\" height=\"35\" rx=\"8\" fill=\"#c8a18c\"/><rect x=\"77\" y=\"37\" width=\"16\" height=\"35\" rx=\"8\" fill=\"#c8a18c\"/><path d=\"M25 48h50m-25 0v20M18 75v7m64-7v7\"/><rect x=\"29\" y=\"29\" width=\"17\" height=\"16\" rx=\"4\" fill=\"#f7e9cb\"/><rect x=\"55\" y=\"29\" width=\"17\" height=\"16\" rx=\"4\" fill=\"#a4b9a4\"/>"],"projector":["家庭影院投影仪","mood",145,"在家看一场电影","迷你投影 · 暖白机身","<rect x=\"12\" y=\"34\" width=\"76\" height=\"39\" rx=\"8\" fill=\"#eee9dc\"/><circle cx=\"64\" cy=\"53\" r=\"15\" fill=\"#686e72\"/><circle cx=\"64\" cy=\"53\" r=\"9\" fill=\"#a6c5ca\"/><path d=\"M22 45h20m-20 7h20m-20 7h20\" stroke=\"#b1b2ad\"/><path d=\"M18 74v7m64-7v7\"/>"]};
const furniture={bed:['床','🛏','energy'],sofa:['沙发','🛋','mood'],desk:['书桌','📚','skill'],kitchen:['厨房','🍳','hunger'],plant:['绿植','🪴','mood'],tv:['电视','📺','mood'],bath:['浴缸','🛁','energy'],toy:['玩具','🧸','mood'],table:['餐桌','🍽','hunger'],shelf:['书架','📖','skill'],catbed:['猫窝','🧺','energy'],coffee:['咖啡机','☕','energy']};
for(let [k,p] of Object.entries(premium))furniture[k]=[p[0],'✦',p[1]];
const places=[['castle','香香城堡',21,26,'house'],['park','小花园',51,23,'park'],['cafe','暖暖咖啡馆',79,25,'shop'],['office','工作室',22,75,'office'],['market','社区商店',50,76,'shop'],['station','车站',80,74,'station']];
const suzhou=[['garden','拙政园',20,25,'park'],['pingjiang','平江路',49,23,'shop'],['museum','苏州博物馆',79,23,'office'],['hills','虎丘',20,75,'park'],['shantang','山塘街',50,75,'shop'],['inn','旅馆',79,74,'house']];
const npcNames=['花店的兔兔','卖茶的阿狸','散步的白熊','热心的邮差','抱着画册的小鹿','书店老板'];
const defaults=(name,kind,job,commute,social,home)=>({id:uid(),name,kind,job,commute,social,curiosity:65,order:60,rest:60,preference:'散步、阅读、吃好吃的',personality:'温和',home,location:'castle',action:'在家休息',energy:85,hunger:80,mood:75,skill:10,coins:100,room:[{id:uid(),type:'bed',cell:0,freq:70,love:85,uses:0},{id:uid(),type:'desk',cell:4,freq:45,love:65,uses:0},{id:uid(),type:'sofa',cell:11,freq:60,love:80,uses:0},{id:uid(),type:'plant',cell:14,freq:30,love:85,uses:0},{id:uid(),type:'kitchen',cell:19,freq:70,love:70,uses:0}],event:null,relations:{}});
function fresh(){let a=defaults('香香猪','pig1','社会心理学家',30,72,'101'),b=defaults('口水猪','pig2','学生',45,45,'102'),c=defaults('西西','cat','自由职业',0,30,'103');a.personality='率真';b.personality='随和';c.personality='调皮';c.room[0].type='catbed';return {minute:8*60,characters:[a,b,c],logs:[{minute:480,text:'香香城堡迎来了崭新的一天。'}],awards:[],selected:a.id,speed:1,savedAt:Date.now(),events:[],endpoint:''}}
let S;try{S=JSON.parse(localStorage.getItem(KEY));if(!S||!S.characters?.length||!Array.isArray(S.events))S=fresh()}catch{S=fresh()}
let tab='life', view='follow', chosenCell=0, timer=0, toastTimer=0, roomMode='watch', moving=false;
const FAMILY='香香城堡';
function isFamily(c){return c.family===true}
function homeName(c){return isFriend(c)?'常住'+c.home:isFamily(c)?FAMILY:c.home+'室'}
function household(c){return isFamily(c)?S.characters.filter(isFamily):[c]}
function pref(c,f){c.furniturePrefs??={};return c.furniturePrefs[f.id]??=({freq:f.freq??50,love:f.love??50,uses:isFamily(c)?0:(f.uses??0)})}
function canUse(c,f){if(premium[f.type]&&['cat','hamster'].includes(c.kind))return false;return !isFamily(c)||(c.familyRole==='cat'?f.type!=='bed':f.type!=='catbed')}
function sleepFurniture(c){return c.room.find(f=>f.type===(isFamily(c)&&c.familyRole==='cat'?'catbed':'bed'))||(!isFamily(c)?c.room.find(f=>f.type==='catbed'):null)}
function normalizeHome(){
 let members=S.characters.filter(isFamily);
 if(!members.length&&!S.sharedHome){members=S.characters.slice(0,3);members.forEach((c,i)=>{c.family=true;c.familyRole=i===2?'cat':'pig'})}
 if(!members.length)return;
 if(!Array.isArray(S.sharedHome)){
   const layout=[],byType=new Map();
   for(let c of members){for(let f of c.room||[]){if(!furniture[f.type])continue;let target=byType.get(f.type);if(!target){if(layout.length>=20)continue;let cell=f.cell;if(layout.some(x=>x.cell===cell))cell=Array.from({length:20},(_,i)=>i).find(i=>!layout.some(x=>x.cell===i));target={...f,cell,uses:0};layout.push(target);byType.set(f.type,target)}let p=pref(c,target);p.freq=f.freq??50;p.love=f.love??50;p.uses=f.uses??0;target.uses+=p.uses;if(c.lastFurniture===f.id)c.lastFurniture=target.id}}
   for(let [type,cell] of [['bed',0],['catbed',3],['table',12]])if(!byType.has(type)){let free=layout.some(f=>f.cell===cell)?Array.from({length:20},(_,i)=>i).find(i=>!layout.some(f=>f.cell===i)):cell;if(free===undefined){let idx=layout.findIndex(f=>!['bed','catbed'].includes(f.type));if(idx<0)continue;free=layout[idx].cell;layout.splice(idx,1)}layout.push({id:uid(),type,cell:free,freq:60,love:75,uses:0})}
   S.sharedHome=layout;
 }
 for(let c of members){c.home=FAMILY;c.room=S.sharedHome;c.furniturePrefs??={};for(let f of c.room)pref(c,f)}
}
normalizeHome();
function isXiaobai(c){return c?.specialRole==='xiaobai'}
function isXiaozhai(c){return c?.specialRole==='xiaozhai'}
function isMoli(c){return c?.specialRole==='moli'}
function isFriend(c){return isXiaobai(c)||isXiaozhai(c)||isMoli(c)}
function whiteTripAllowed(e){return e?.preset==='shanghai'||e?.preset==='nanxun'}
function whiteAway(c){return (isXiaobai(c)&&c.location==='shanghai')||(isXiaozhai(c)&&c.location==='nagoya')||(isMoli(c)&&c.location==='moli-away')}
function returnWhite(p){p.location='shanghai';p.citySpot='home';p.action='在上海生活';p.visitUntil=0;}
function ensureXiaobai(){let p=S.characters.find(c=>c.specialRole==='xiaobai');if(!p){p=S.characters.find(c=>!isFamily(c)&&c.name==='猪小白');if(!p){let n=104;while(S.characters.some(c=>c.home===String(n)))n++;p=defaults('猪小白','whitepig','白领',20,85,String(n));p.personality='开朗、热情、细心';p.preference='旅行、美食、拍照、聊天';p.curiosity=85;p.order=58;S.characters.push(p)}p.specialRole='xiaobai';p.kind='whitepig';p.gender='女';p.family=false;p.home='上海';if(!p.remoteResident){p.remoteResident=true;let e=S.events.find(e=>e.id===p.event&&e.status==='active');if(e&&!whiteTripAllowed(e)){e.participants=(e.participants||[e.person]).filter(id=>id!==p.id);if(e.person===p.id)e.person=e.participants[0];if(!e.participants.length)e.status='cancelled';p.event=null}if(!p.event)returnWhite(p)}for(let q of S.characters.filter(isFamily)){p.relations[q.id]??=70;q.relations[p.id]??=70}}return p}
ensureXiaobai();
const ZHAI_INTERVAL=60*1440,ZHAI_VISIT=7*1440;
function ensureXiaozhai(){
 let p=S.characters.find(isXiaozhai);
 if(!p){p=S.characters.find(c=>!isFamily(c)&&c.name==='猪小翟');if(!p){p=defaults('猪小翟','zhaipig','学生',30,82,'名古屋');p.personality='热情';p.preference='聊天、散步、学习、美食';p.curiosity=74;p.order=60;S.characters.push(p)}p.specialRole='xiaozhai';p.kind='zhaipig';p.family=false;p.home='名古屋';p.location='nagoya';p.action='在名古屋生活';p.event=null;p.visitUntil=0;p.nextVisit=Math.floor(S.minute/1440)*1440+ZHAI_INTERVAL+10*60;for(let q of S.characters.filter(isFamily)){p.relations[q.id]??=70;q.relations[p.id]??=70}}
 p.home='名古屋';p.family=false;if(!Number.isFinite(p.nextVisit))p.nextVisit=S.minute+ZHAI_INTERVAL;return p
}
ensureXiaozhai();
const MOLI_INTERVAL=7*1440,MOLI_VISIT=6*60;
function ensureMoli(){
 let p=S.characters.find(isMoli);
 if(!p){
 p=S.characters.find(c=>!isFamily(c)&&c.name==='猪茉莉');
 if(!p){p=defaults('猪茉莉','molipig','学生',0,65,'东京');p.personality='体贴';p.preference='聊天、散步、喝茶';S.characters.push(p)}
 p.specialRole='moli';p.kind='molipig';p.family=false;p.location='moli-away';p.action='在自己的家中生活';p.event=null;p.visitUntil=0;p.nextVisit=Math.floor(S.minute/1440)*1440+MOLI_INTERVAL+10*60;
 for(let q of S.characters.filter(isFamily)){p.relations[q.id]??=70;q.relations[p.id]??=70}
 }
 p.home='东京';p.family=false;if(!Number.isFinite(p.nextVisit))p.nextVisit=S.minute+MOLI_INTERVAL;return p
}
ensureMoli();

// Home-city simulation is separate from the travel event map. location remains
// the legacy city marker for compatibility; citySpot describes the actual place.
const HOME_CITIES={
 '东京':{marker:'moli-away',spots:[['home','东京的家',21,24,'house'],['school','校园',46,20,'office'],['park','井之头公园',77,28,'park'],['station','车站',19,70,'station'],['cafe','街角咖啡馆',48,60,'shop'],['market','商店街',80,78,'shop']]},
 '名古屋':{marker:'nagoya',spots:[['home','名古屋的家',23,20,'house'],['school','大学校园',47,35,'office'],['park','名城公园',77,21,'park'],['station','名古屋站',19,72,'station'],['cafe','喫茶店',50,78,'shop'],['market','大须商店街',78,64,'shop']]},
 '上海':{marker:'shanghai',spots:[['home','上海的家',18,23,'house'],['office','办公楼',46,21,'office'],['park','滨江公园',75,32,'park'],['station','地铁站',24,75,'station'],['cafe','咖啡馆',51,56,'shop'],['market','生活商店',77,76,'shop']]}
};
function cityResident(c){return isFriend(c)&&whiteAway(c)&&!eventOf(c)}

function remoteEconomy(p,h){
 let day=Math.floor(S.minute/1440),weekday=day%7<5;
 // Student living allowance and white-collar wages are separate from the castle.
 if(weekday&&h>=17&&p.lastIncomeDay!==day){p.lastIncomeDay=day;p.coins=(p.coins||0)+(p.job==='学生'?12:8)}
 if(p.citySpot==='home'&&h>=19&&h<22&&S.minute%60===0&&p.hunger>30&&p.energy>20){
 let items=p.room.filter(f=>premium[f.type]&&canUse(p,f));if(items.length){use(p,pick(items));return}
 }
 if(p.citySpot!=='market'||S.minute%60!==0||p.lastShopDay===day)return;
 p.lastShopDay=day;
 let owned=new Set(p.room.map(f=>f.type)),stock=rotatingStock().filter(k=>!owned.has(k)),cell=Array.from({length:20},(_,i)=>i).find(i=>!p.room.some(f=>f.cell===i));
 if(cell===undefined||!stock.length)return;
 let rank=isMoli(p)?['microwave','fridge','espresso','washer','lamp']:isXiaozhai(p)?['lamp','espresso','microwave','washer']:['washer','robot','espresso','fridge','velvet'];
 let target=p.savingFor;if(!target||owned.has(target)){target=rank.find(k=>!owned.has(k))||stock[0];p.savingFor=target}
 if(!stock.includes(target)||p.coins<premium[target][2]+25)return;
 let item=ownedFurniture(target,p,{cell});p.coins-=premium[target][2];p.room.push(item);pref(p,item);p.savingFor=null;p.mood=clamp(p.mood+10);p.action='买了新的'+furniture[target][0];
 log(p.name+'用自己的积蓄购买了'+furniture[target][0]+'，装饰了在'+p.home+'的家。','purchase')
}
function residentAtHome(c){return isFriend(c)?whiteAway(c)&&c.citySpot==='home'&&!eventOf(c):c.location==='castle'&&(!eventOf(c)||eventOf(c).kind==='local')}
function openFriendHome(id){let p=shopPerson(id);if(!isFriend(p))return;S.selected=p.id;tab='room';view='follow';roomMode='watch';moving=false;arrangingOwned=null;chosenCell=p.room[0]?.cell??0;save();render()}

function remoteRoutine(p,h){
 const city=p.home,w=HOME_CITIES[city];if(!w)return;
 const weekday=Math.floor(S.minute/1440)%7<5,student=p.job==='学生',working=!student&&p.job!=='无业'&&p.job!=='自由职业',end=student?15:18,commute=Math.max(.33,(p.commute||0)/60),before=p.citySpot;
 let spot='home',action='在家休息';
 if(h>=23||h<7){p.energy=clamp(p.energy+7);action='在家睡觉'}
 else if(h<8){p.hunger=clamp(p.hunger+5);action='在家吃早餐'}
 else if(weekday&&(student||working)&&h>=9-commute&&h<9){spot='station';action='出门通勤'}
 else if(weekday&&(student||working)&&h>=9&&h<end){
  if(h>=12&&h<13){spot='cafe';action='午休、吃午饭';p.hunger=clamp(p.hunger+6);p.energy=clamp(p.energy+1)}
  else{spot=city==='上海'?'office':'school';action=student?'上课学习':'认真工作';p.skill=clamp(p.skill+.15);if(working&&S.minute%60===0)p.coins+=2}
 }else if(weekday&&(student||working)&&h>=end&&h<end+commute){spot='station';action='搭车回家'}
 else if(p.hunger<45||h>=18&&h<19){spot='cafe';action='吃一顿好吃的';p.hunger=clamp(p.hunger+8)}
 else if(p.energy<35||h>=21){action=student?'在家复习、休息':'在家放松';p.energy=clamp(p.energy+4)}
 else{
  // Change leisure destination only every two simulated hours.
  if(!['park','cafe','market','home'].includes(p.citySpot)||S.minute%120===0||!p.citySpot)p.citySpot=pick(['park','cafe','market','home']);
  spot=p.citySpot;action={park:'在公园散步',cafe:'喝茶、看书',market:'逛街买东西',home:'在家做自己喜欢的事'}[spot];p.mood=clamp(p.mood+.25);if(spot==='home')p.energy=clamp(p.energy+2);if(spot==='cafe')p.hunger=clamp(p.hunger+2);
 }
 if(isMoli(p)&&/吃早餐|吃午饭|吃一顿/.test(action))action=moliMeal(p,h<8?'breakfast':h<15?'lunch':'dinner',action);
 p.citySpot=spot;p.action=action;remoteEconomy(p,h);
 if(before!==spot&&S.minute%60===0)log(p.name+'在'+city+' · '+action+'。');
}

function moliMeal(p,period,fallback){let key=Math.floor(S.minute/1440)+':'+period;if(p.mealKey!==key){p.mealKey=key;p.mealDish=Math.random()<.8?pick(['烤鱼定食','鲑鱼饭团','清蒸鱼','鲭鱼定食','鱼肉寿司']):'';if(p.mealDish){p.mood=clamp(p.mood+7);log(p.name+'吃到了喜欢的'+p.mealDish+'。')}}return p.mealDish?'吃'+p.mealDish:fallback}
function moliTick(p,h){
 if(p.location==='moli-away'){
 remoteRoutine(p,h);
 if(S.minute>=p.nextVisit&&h>=9&&h<17&&S.characters.some(c=>isFamily(c)&&c.familyRole==='pig'&&!c.event)){
 p.location='cafe';p.action='来社区和朋友见面';p.lastVisit=S.minute;p.visitUntil=S.minute+MOLI_VISIT;p.nextVisit=S.minute+MOLI_INTERVAL;log(p.name+'来社区和朋友们相聚啦。')
 }return
 }
 if(S.minute>=p.visitUntil){p.location='moli-away';p.citySpot='home';p.action='结束拜访，返回东京';p.visitUntil=0;;log(p.name+'和朋友们道别，期待下周再见。');return}
 if(p.hunger<45){p.location='cafe';p.hunger=clamp(p.hunger+40);p.action=moliMeal(p,'visit','和朋友吃点心');return}
 if(p.energy<35){p.location='cafe';p.energy=clamp(p.energy+8);p.action='在咖啡馆休息';return}
 if(S.minute%60===0){p.location=pick(['park','market','cafe','castle']);p.action=({park:'和朋友在花园散步',market:'一起逛社区商店',cafe:'和朋友喝茶聊天',castle:'到香香城堡拜访朋友'})[p.location]}
}
function returnZhai(p){p.location='nagoya';p.citySpot='home';p.action='返回名古屋';p.visitUntil=0;}
function xiaozhaiTick(p,h){
 if(p.location==='nagoya'){
 remoteRoutine(p,h);
 if(S.minute>=p.nextVisit&&h>=9&&h<18&&S.characters.some(c=>isFamily(c)&&c.familyRole==='pig'&&!c.event)){p.location='cafe';p.action='从名古屋来社区做客';p.lastVisit=S.minute;p.visitUntil=S.minute+ZHAI_VISIT;p.nextVisit=S.minute+ZHAI_INTERVAL;log(p.name+'从名古屋来社区拜访朋友，预计停留7天。')}
 return
 }
 if(S.minute>=p.visitUntil){returnZhai(p);log(p.name+'结束7天的拜访，返回名古屋。');return}
 if(h>=23||h<7){p.location='castle';p.action='在社区临时客房睡觉';p.energy=clamp(p.energy+8);return}
 if(p.hunger<45){p.location='cafe';p.action='在社区吃点心';p.hunger=clamp(p.hunger+40);return}
 if(p.energy<35){p.location='castle';p.action='在社区临时客房休息';p.energy=clamp(p.energy+8);return}
 if(S.minute%60===0){p.location=pick(['park','market','cafe','castle']);p.action=({park:'在花园散步',market:'逛社区商店',cafe:'和朋友喝咖啡',castle:'来香香城堡拜访朋友'})[p.location]}
}
function isPengpeng(c){return c?.specialRole==='pengpeng'}
function ensurePengpeng(){
 let p=S.characters.find(isPengpeng);if(p)return p;
 let home=String(104);while(S.characters.some(c=>c.home===home))home=String(Number(home)+1);
 p=defaults('彭彭','hamster','无业',0,20,home);p.specialRole='pengpeng';p.family=false;p.personality='胆小';p.curiosity=30;p.order=80;p.rest=85;p.preference='安静、独处、藏食、跑轮';p.room=[{id:uid(),type:'catbed',cell:3,freq:90,love:95,uses:0},{id:uid(),type:'toy',cell:11,freq:85,love:90,uses:0},{id:uid(),type:'table',cell:12,freq:50,love:65,uses:0}];p.location='castle';p.action='在小窝里休息';S.characters.push(p);
 for(let c of S.characters.filter(c=>c!==p)){p.relations[c.id]??=40;c.relations[p.id]??=40}return p
}
function hamsterTick(p,h){
 let before=p.action,awake=h>=18||h<6;
 if(p.hunger<38){p.location='castle';p.action='啃小颗粒粮，藏一点食物';p.hunger=clamp(p.hunger+35)}
 else if(!awake||p.energy<20){p.location='castle';p.action='睡觉';p.lastFurniture=p.room.find(f=>f.type==='catbed')?.id;p.energy=clamp(p.energy+8)}
 else if(p.location==='park'&&S.characters.some(c=>c.id!==p.id&&c.location==='park'&&(p.relations[c.id]??40)<65)){p.location='castle';p.action='害羞地躲回小窝';p.mood=clamp(p.mood-2)}
 else if(S.minute%60===0||p.action==='睡觉'){
  if(h>=18&&h<22&&Math.random()<.16&&!S.characters.some(c=>c.id!==p.id&&c.location==='park'&&(p.relations[c.id]??40)<65)){p.location='park';p.action='小心翼翼地探索花园'}
  else{p.location='castle';p.action=pick(['在小窝里探出脑袋','在跑轮上跑步','整理藏起来的食物','安静地梳理毛毛']);p.mood=clamp(p.mood+2);p.energy=clamp(p.energy+2)}
 }
 if(before!==p.action&&S.minute%60===0)log(p.name+'：'+p.action+'。')
}
function applyCharacterProfiles(){
 ensurePengpeng();
 assignCampuses();
 if(S.profileVersion>=2)return;
 let moli=ensureMoli();moli.job='学生';moli.personality='体贴';
 if(S.profileVersion>=1){S.profileVersion=2;return;}
 let pigs=S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig'),a=pigs.find(c=>c.kind==='pig1')||pigs[0],b=pigs.find(c=>c.id!==a?.id&&c.kind==='pig2')||pigs.find(c=>c.id!==a?.id),cat=S.characters.find(c=>isFamily(c)&&c.familyRole==='cat'),white=ensureXiaobai();
 if(a){a.job='社会心理学家';a.personality='率真'}
 if(b){b.job='学生';b.personality='随和'}
 if(cat)cat.personality='调皮';
 white.job='白领';
 S.profileVersion=2;
}
applyCharacterProfiles();
const sel=()=>S.characters.find(c=>c.id===S.selected)||S.characters[0], eventOf=c=>S.events.find(e=>e.id===c.event&&e.status==='active'), time=m=>{let h=Math.floor(m%1440/60),n=m%60;return '第'+(Math.floor(m/1440)+1)+'天 '+String(h).padStart(2,'0')+':'+String(n).padStart(2,'0')};
function normalizeActivityNumbers(){let pairs=[["三晚四天","3晚4天"],["三晚","3晚"],["昆明各七天","昆明各7天"],["七日旅程","7日旅程"],["彩云之南二十一日","彩云之南21日"],["来访一周","来访7天"],["停留一周","停留7天"],["结束一周的拜访","结束7天的拜访"],["十次使用记录","10次使用记录"],["最多补算一天模拟时间","最多补算1天模拟时间"],["充实的一天","充实的1天"],["下一次自主推进","下次自主推进"],["最近一次和好","最近1次和好"]];let fix=s=>typeof s==='string'?pairs.reduce((v,[a,b])=>v.replaceAll(a,b),s):s;for(let e of S.events){e.title=fix(e.title);e.award=fix(e.award)}for(let q of S.activityQueue||[]){q.title=fix(q.title);if(q.plan)q.plan.award=fix(q.plan.award)}for(let a of S.awards){a.title=fix(a.title);a.desc=fix(a.desc)}}
normalizeActivityNumbers();
function save(){normalizeActivityNumbers();normalizeHome();ensureXiaobai();ensureXiaozhai();ensureMoli();applyCharacterProfiles();S.savedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{notify('本地存档空间不足，请导出存档。')}}
function notify(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}

const diaryStyles={milestone:['特别的回忆','✧'],arrival:['好友来访','✦'],departure:['好友离开','↗'],conflict:['小小矛盾','☁'],repair:['和好啦','♡'],gift:['收到心意','◇'],purchase:['添置物品','⌂']};
function diaryKind(t){if(/结束.*拜访|和朋友们道别|猪小白回到上海/.test(t))return 'departure';if(/来社区.*做客|来社区拜访朋友|来社区和朋友们相聚啦/.test(t))return 'arrival';if(/闹了点小情绪/.test(t))return 'conflict';if(/终于和好啦/.test(t))return 'repair';return ''}
function importantDiary(){return S.importantDiary??=[]}
function log(t,kind=''){let r={minute:S.minute,text:t,kind:kind||diaryKind(t)};S.logs.unshift(r);S.logs=S.logs.slice(0,400);if(diaryStyles[r.kind]){importantDiary().unshift(r);S.importantDiary=S.importantDiary.slice(0,300)}}
let diaryFilter='all';
function diaryEntries(){let rows=[...S.logs,...importantDiary()],seen=new Set();return rows.sort((a,b)=>b.minute-a.minute).filter(r=>{let key=r.minute+'|'+r.text;if(seen.has(key))return false;seen.add(key);return true}).map(r=>({...r,kind:r.kind||diaryKind(r.text)}))}
function diaryCard(r){let kind=diaryStyles[r.kind];return kind?'<div class="diary-highlight diary-'+r.kind+'"><span class="diary-icon">'+kind[1]+'</span><div><div class="diary-label"><b>'+kind[0]+'</b><small>'+time(r.minute).split(' ').at(-1)+'</small></div><p>'+esc(r.text)+'</p></div></div>':'<div class="diary-ordinary"><small>'+time(r.minute).split(' ').at(-1)+'</small><p>'+esc(r.text)+'</p></div>'}
function diary(){let rows=diaryEntries(),important=rows.filter(r=>diaryStyles[r.kind]),chosen=diaryFilter==='important'?important.slice(0,60):[...new Set([...rows.slice(0,40),...important.slice(0,12)])].sort((a,b)=>b.minute-a.minute);let days=new Map();for(let r of chosen){let day=Math.floor(r.minute/1440)+1;if(!days.has(day))days.set(day,[]);days.get(day).push(r)}return head('生活日历')+'<div class="actions diary-filters"><button data-diary-filter="all" class="'+(diaryFilter==='all'?'active':'')+'">全部记录</button><button data-diary-filter="important" class="'+(diaryFilter==='important'?'active':'')+'">重要时刻</button></div><div class="diary-days">'+([...days].map(([d,entries])=>'<section class="diary-day"><h3>第'+d+'天 <small>'+entries.filter(r=>diaryStyles[r.kind]).length+' 个特别时刻</small></h3>'+entries.map(diaryCard).join('')+'</section>').join('')||'<div class="card muted">还没有特别的故事。</div>')+'</div>'}

function award(c,title,desc){if(S.awards.some(a=>a.person===c.id&&a.title===title))return;S.awards.unshift({person:c.id,name:c.name,title,desc,minute:S.minute});log(c.name+' 解锁了「'+title+'」')}
function castleRelation(p){let f=S.characters.filter(isFamily);return f.length?Math.round(f.reduce((sum,c)=>sum+(p.relations[c.id]??50),0)/f.length):50}
function castleRelationBar(p){let n=castleRelation(p);return '<div class="castle-relation"><div><b>与香香城堡的亲密度</b><span>'+n+' / 100</span></div><div class="meter"><i style="width:'+n+'%"></i></div></div>'}
function relation(a,b,n){a.relations[b.id]=clamp((a.relations[b.id]??50)+n);b.relations[a.id]=clamp((b.relations[a.id]??50)+n)}
function use(c,f){let info=furniture[f.type];if(!info||!canUse(c,f))return;let p=pref(c,f);p.uses++;f.uses=(f.uses||0)+1;let n=4+Math.round(p.love/10);c[info[2]]=clamp(c[info[2]]+n);c.mood=clamp(c.mood+Math.round(p.love/20));c.action=premium[f.type]?.[3]||'使用'+info[0];c.lastFurniture=f.id;if(p.uses===66)award(c,'最熟悉的'+info[0],'在房间里留下66次使用记录。')}

const everydayFriction=[
['home','家务分配','看到桌上的东西还没收拾，有些委屈','我希望我们一起分担家务。','刚才没留意到。我们一起收拾，剩下的我来吧。','一起收拾了家里'],
['home','晚餐意见不同','想吃的东西和对方不一样，有点失落','我今天其实特别想吃那个。','原来你这么期待。我们一起商量吧。','商量好了晚餐'],
['home','没有及时回应','分享开心的小事却没有得到回应','刚才和你说话时，我有点感觉自己被忽略了。','对不起，刚才在忙。现在我认真听。','放下手里的事情，认真听对方说话'],
['home','出门还是休息','一个想出门，另一个只想在家休息','我本来很期待一起出去。','我知道你想一起玩，我确实有些累。我们找个都舒服的安排吧。','重新安排了今天的计划'],
['home','忙碌的一天','忙了一整天，说话的语气稍微急了些','刚才的语气让我有点难受。','我今天有点累，但不该把情绪带给你。对不起。','倒了一杯温水，坐下来慢慢聊'],
['home','忘记小约定','原本说好一起做的事被忘记了','我一直记着我们说好的那件事。','是我忘了，对不起。我们重新约个时间。','重新约定了一起做的事'],
['travel','旅行节奏','走累了，对接下来的安排意见不同','我有点累了，想慢慢来。','好，我们先休息，不用赶着完成所有行程。','找了一家舒服的小店休息'],
['travel','拍照的小插曲','想拍张满意的照片，对方却有些着急','我想留下一张好看的回忆。','刚才太着急了。我们再拍一张，你来选。','重新拍了一张合照'],
['travel','路线意见不同','对下一站去哪儿没有达成一致','我也很期待自己想去的地方。','我明白了，我们看看怎么把两个人的愿望都安排进去。','重新规划了路线'],
['home','肚子饿了','饿着肚子等吃饭，语气不由得急了一点','我饿得有点烦躁了，想先吃点东西。','好，我们先吃点东西，吃饱了再慢慢聊。','一起吃了点东西'],
['travel','肚子饿了','走了很久还没吃东西，有些烦躁','我有点饿了，能不能先找个地方吃饭？','当然可以，景点不用赶。','找了一家小店吃饭']
];
function couple(){return S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig').slice(0,2)}
function coupleState(){return S.coupleLife??={active:null,last:null,cooldownUntil:0,history:[]}}
function sameMoment(a,b){if(!a||!b||a.location!==b.location||/睡觉/.test(a.action)||/睡觉/.test(b.action))return false;if(a.energy<15||b.energy<15||a.hunger<25||b.hunger<25)return false;return !!((a.event&&a.event===b.event&&eventOf(a)?.preset)||(!a.event&&!b.event&&a.location==='castle'&&a.home===b.home))}
function beginTiff(a,b,scenario){let s=coupleState();if(s.active||!sameMoment(a,b)||S.minute<s.cooldownUntil)return false;let hungry=scenario[1]==='肚子饿了',u=hungry&&Math.abs(a.hunger-b.hunger)>=10?(a.hunger<b.hunger?a:b):Math.random()<.8?a:b,v=u===a?b:a;s.active={upset:u.id,comfort:v.id,scenario:everydayFriction.indexOf(scenario),stage:'upset',started:S.minute,next:S.minute+30+Math.floor(Math.random()*4)*10,attempts:0};u.mood=clamp(u.mood-9);v.mood=clamp(v.mood-3);relation(u,v,-3);log(u.name+'和'+v.name+'因为'+scenario[1]+'闹了点小情绪。'+u.name+scenario[2]+'。');return true}
function advanceTiff(manual=false){let s=coupleState(),t=s.active;if(!t)return false;let u=S.characters.find(c=>c.id===t.upset),v=S.characters.find(c=>c.id===t.comfort),sc=everydayFriction[t.scenario];if(!u||!v||!sc){s.active=null;return false}if(!sameMoment(u,v)||(!manual&&S.minute<t.next))return false;if(t.stage!=='comfort'){if(sc[1]==='肚子饿了'){u.hunger=clamp(u.hunger+25);v.hunger=clamp(v.hunger+20)}t.stage='comfort';t.attempts++;t.next=S.minute+20;log(u.name+'：「'+sc[3]+'」');log(v.name+'：「'+sc[4]+'」');return true}if(t.attempts===1&&Math.random()<.23){t.stage='space';t.next=S.minute+40;log(u.name+'还需要一点时间。'+v.name+'尊重对方的感受，先让对方安静一会儿。');return true}u.mood=clamp(u.mood+12);v.mood=clamp(v.mood+7);relation(u,v,5);let record={minute:S.minute,upset:u.id,comfort:v.id,topic:sc[1],gesture:sc[5]};s.last=record;s.history.unshift(record);s.history=s.history.slice(0,60);s.active=null;s.cooldownUntil=S.minute+1440+Math.floor(Math.random()*1450);log(v.name+'和'+u.name+sc[5]+'，两只猪猪终于和好啦。');award(v,'温柔的哄哄','愿意倾听对方的感受，主动修复生活中的小别扭。');award(u,'重新靠近','表达自己的感受，并一起找到解决办法。');if(s.history.some(x=>x.comfort===u.id)&&s.history.some(x=>x.comfort===v.id))for(let p of [u,v])award(p,'双向奔赴','两只猪猪都曾主动安慰对方。');return true}
function relationshipTick(){let [a,b]=couple(),s=coupleState();if(!a||!b)return;if(s.active){advanceTiff();return}if(S.minute<s.cooldownUntil||!sameMoment(a,b))return;let fatigue=(100-Math.min(a.energy,b.energy))/100,lowMood=(100-Math.min(a.mood,b.mood))/100;let hungry=Math.min(a.hunger,b.hunger)<58,options=everydayFriction.filter(x=>x[0]===(a.event?'travel':'home'));if(Math.random()<.010+.010*fatigue+.006*lowMood+(hungry?.018:0))beginTiff(a,b,hungry&&Math.random()<.65?options.find(x=>x[1]==='肚子饿了'):pick(options.filter(x=>x[1]!=='肚子饿了')))}
function coupleTiff(a,b){let t=coupleState().active;return !!t&&[t.upset,t.comfort].includes(a.id)&&[t.upset,t.comfort].includes(b.id)}

const catMischief=[
 ['不小心抓伤了香香猪','西西玩得太兴奋，不小心抓到了香香猪的手。','口水猪帮香香猪清理了小伤口，西西也安静下来。'],
 ['把桌上的东西弄掉了','西西拨弄桌上的东西，把一个小物件碰到了地上。','两只猪猪收拾好桌面，把容易掉落的东西放稳。'],
 ['踩乱了研究笔记','西西跳到书桌上，把香香猪整理好的纸张弄乱了。','香香猪整理好笔记，给西西准备了可以玩的玩具。'],
 ['打扰了香香猪休息','西西在香香猪想休息时突然蹦跳起来。','口水猪陪西西玩了一会儿，让香香猪安静休息。']
];
function catLife(){return S.catLife??={active:null,last:null,cooldownUntil:0}}
function catAtHome(p){return p&&p.location==='castle'&&!eventOf(p)&&!(/睡觉/.test(p.action))}
function catMischiefTick(){
 let s=catLife(),[a,b]=couple(),c=S.characters.find(p=>isFamily(p)&&p.familyRole==='cat');if(!a||!c)return;
 if(s.active){if(S.minute<s.active.until||!catAtHome(a)||!catAtHome(c))return;
 let item=catMischief[s.active.index],repair=catAtHome(b)?item[2]:'香香猪处理好小意外，等西西安静下来后，又温柔地摸了摸它。';
 a.mood=clamp(a.mood+9);c.mood=clamp(c.mood+3);relation(a,c,3);s.last={index:s.active.index,minute:S.minute};s.active=null;s.cooldownUntil=S.minute+1440+Math.floor(Math.random()*1440);log(repair+' 香香猪和西西又亲近起来。','repair');return}
 if(S.minute<s.cooldownUntil||coupleState().active||!catAtHome(a)||!catAtHome(c)||!(/玩具|蹦蹦跳跳|拨弄|捉迷藏|打滚/.test(c.action))||Math.random()>=.016)return;
 let index=c.action.includes('拨弄')&&Math.random()<.65?1:Math.floor(Math.random()*catMischief.length);s.active={index,until:S.minute+40,person:a.id,cat:c.id};a.mood=clamp(a.mood-8);relation(a,c,-2);log(catMischief[index][1]+' 香香猪有点不开心。','conflict')
}

function emotionOf(c){
 let a=c.action||'',s=coupleState(),t=s.active,ct=catLife().active;
 if(/睡觉|睡眠|熟睡/.test(a))return {label:'熟睡',icon:'Zz',kind:'sleep'};
 if(t){
 if(c.id===t.upset)return t.stage==='comfort'?{label:'说心里话',icon:'💧',kind:'sad'}:t.stage==='space'?{label:'需要一点时间',icon:'💢',kind:'upset'}:{label:'有点生气',icon:'💢',kind:'upset'};
 if(c.id===t.comfort)return t.stage==='upset'?{label:'有点着急',icon:'…',kind:'anxious'}:{label:t.stage==='space'?'给对方一点空间':'温柔地哄哄',icon:'♡',kind:'comfort'};
 }
 if(ct&&c.id===ct.person)return {label:'有点生气',icon:'💢',kind:'upset'};
 if(ct&&c.id===ct.cat)return {label:'闯了小祸',icon:'！',kind:'anxious'};
 if(s.last&&S.minute-s.last.minute<90&&[s.last.upset,s.last.comfort].includes(c.id))return {label:'和好啦',icon:'♥',kind:'happy'};
 if(catLife().last&&S.minute-catLife().last.minute<60&&isFamily(c)&&(c.familyRole==='cat'||c.kind==='pig1'))return {label:'又亲近啦',icon:'♡',kind:'happy'};
 let key=c.hunger<32?'hungry':c.energy<28?'tired':/害羞|躲起来|小心翼翼/.test(a)?'shy':c.feeling?.key||'content';
 let f=dailyFeelings[key]||dailyFeelings.content;
 return {label:f[0],icon:f[1],kind:key}
}
function activityText(c){let e=emotionOf(c);return e.label+' · '+c.action}
function emotionMark(c){let e=emotionOf(c);return e.icon?'<i class="emotion-mark '+e.kind+'" aria-hidden="true">'+e.icon+'</i>':''}
function coupleCard(c){let [a,b]=couple();if(!a||!b||![a.id,b.id].includes(c.id))return '';let s=coupleState(),t=s.active,u=t&&S.characters.find(p=>p.id===t.upset),v=t&&S.characters.find(p=>p.id===t.comfort),sc=t&&everydayFriction[t.scenario],recent=s.last;let label=t?'小情绪 · '+(sc?.[1]||'生活琐事'):recent&&S.minute-recent.minute<90?'已经和好啦':'温暖的日常';let details=t&&u&&v?esc(u.name)+'有点不开心，'+esc(v.name)+(t.stage==='comfort'?'正在认真倾听。':t.stage==='space'?'在给对方一点空间。':'准备安慰对方。'):recent?'最近1次和好：'+esc(S.characters.find(p=>p.id===recent.comfort)?.name||'猪猪')+'主动哄哄，'+esc(recent.gesture)+'。':'两只猪猪有时也会闹别扭，之后会互相理解、主动和好。';return '<div class="card couple-card"><div class="couple-heading"><b>两只猪猪的感情</b><span>'+esc(label)+'</span></div><div class="couple-affection">亲密度 '+Math.round(a.relations[b.id]??50)+' / 100</div><div class="meter"><i style="width:'+clamp(a.relations[b.id]??50)+'%"></i></div><p>'+details+'</p>'+(t&&u&&v&&sameMoment(u,v)&&c.id===v.id?'<div class="actions"><button data-act="comfortPig">主动哄哄</button></div>':'')+'</div>'}

function interact(a,b){let p=isPengpeng(a)?a:isPengpeng(b)?b:null;if(p&&p.personality.includes('胆小')){let other=p===a?b:a,close=p.relations[other.id]??40;if(close<65&&Math.random()<.5){p.action='害羞地躲起来';p.location='castle';relation(p,other,1);log(other.name+'轻轻地和彭彭打招呼，给它一点适应的空间。');return}relation(p,other,2);p.mood=clamp(p.mood+4);log(p.name+'慢慢熟悉了'+other.name+'，愿意在旁边停留。');return}if(coupleTiff(a,b)){advanceTiff();return}let positive=Math.random()<(a.social+b.social+80)/280;relation(a,b,positive?3:-1);a.mood=clamp(a.mood+(positive?5:-2));b.mood=clamp(b.mood+(positive?4:-1));log(a.name+'和'+b.name+(positive?pick(['分享了今天的小事。','一起喝茶，聊得很开心。','互相帮了一个小忙。']):'想聊天的时机不太一致，各自休息了一会儿。'));if(a.relations[b.id]>=85)award(a,'心有灵犀 · '+b.name,'建立了深厚的邻里情谊。')}
function category(s){return /旅游|旅行|出游|苏州|度假|去.*玩/.test(s)?'travel':/考学|考试|考研|考上|研究生|升学|学习|证书|毕业|大学|录取/.test(s)?'study':/工作|升职|项目|求职|面试|创业/.test(s)?'work':/生日|纪念|节日|聚会|约会|结婚/.test(s)?'social':'custom'}
function plan(s){let k=category(s),dest=(s.includes('苏州')?'苏州':(s.match(/(?:去|前往|到)([\u4e00-\u9fa5]{2,8}?)(?:旅游|旅行|度假|游玩|玩|$)/)||[])[1]||'旅途');let data={travel:['整理行李与规划路线','到达'+dest+'，探索当地街巷','与当地居民交流，收集旅行回忆','完成旅程，带着回忆回家'],study:['确定目标与学习计划','专注练习并向他人请教','完成模拟测试，调整准备','完成考核，记录学习成果'],work:['了解目标与准备材料','投入工作，处理意外挑战','与同事协作，复盘进度','完成目标并记录收获'],social:['准备活动与邀请','与伙伴相聚，分享近况','遇到一个意外的小插曲','结束活动，收藏共同回忆'],custom:['为「'+s+'」做准备','开始行动，探索新的可能','遇见一个意外的机会','回顾经历，记录这次成长']};return {kind:k,dest:k==='travel'?dest:'',stages:data[k],award:{travel:'旅途收藏家',study:'学业新篇',work:'事业新里程',social:'温暖的相聚',custom:'新的生活篇章'}[k]}}

const tripLibrary={
vienna:{title:'维也纳 · ISSID心理学会',dest:'维也纳',days:4,flex:true,award:'学术交流纪念章',themes:['抵达维也纳，准备会议日程','参加心理学学术报告，与同行交流','参加专题研讨、海报交流和城市散步','整理学术灵感，告别维也纳']},
shanghai:{title:'上海旅行',dest:'上海',days:3,flex:true,friend:true,award:'沪上相聚',themes:['与猪小白相聚，逛南京路和外滩','探访豫园、武康路，一起寻找美食','收集城市回忆，告别上海']},
suzhou:{title:'苏州旅行 · 3晚',dest:'苏州',days:4,award:'姑苏园林记忆',themes:['抵达苏州，漫步平江路','拙政园与苏州博物馆，品尝苏式点心','探访虎丘，欣赏山塘街夜景','吃一碗苏式面，整理行李返程']},
nanxun:{title:'南浔旅行 · 3晚',dest:'南浔',days:4,friend:true,award:'江南水乡相册',themes:['与猪小白会合，沿百间楼散步','探访小莲庄、嘉业藏书楼，分享水乡美食','游览荻港古村，三只猪猪一起看河边夜景','在古镇喝茶，带着照片和回忆返程']},
hangzhou:{title:'杭州旅行 · 3晚',dest:'杭州',days:4,award:'西湖四季记忆',themes:['抵达杭州，漫步西湖','探访南宋御街、湖滨街巷','走访虎跑与龙井茶村，享受自然','晨间散步，整理杭州旅行回忆']},
yunnan:{title:'云南旅行 · 21天',dest:'云南',days:21,homeCat:true,award:'彩云之南21日',themes:['抵达丽江，适应环境','丽江古城慢游','束河古镇寻访','白沙古镇喝茶与拍照','玉龙雪山风景之旅','逛当地集市，体验美食','整理丽江回忆，准备下一站','抵达大理，漫步古城','洱海湖畔散步','喜洲古镇寻访','双廊观景与休息','苍山自然探索','体验白族风味与手作','收藏大理回忆，准备下一站','抵达昆明，逛翠湖','云南民族村文化体验','探访滇池湖畔','走访昆明老街','品尝云南特色美食','整理旅途照片，选购小礼物','结束云南旅程，回家看望西西']}
};
const cityMaps={
'维也纳':[['hall','ISSID会议中心','office'],['poster','海报交流区','office'],['cafe','维也纳咖啡馆','shop'],['palace','美泉宫','house'],['park','城市公园','park'],['inn','旅馆','house']],
'上海':[['nanjing','南京路','shop'],['yuyuan','豫园','park'],['bund','外滩','office'],['wukang','武康路','house'],['food','上海美食街','shop'],['inn','旅馆','house']],
'南浔':[['baijian','百间楼','house'],['xiaolian','小莲庄','park'],['library','嘉业藏书楼','office'],['river','古镇水巷','park'],['digang','荻港古村','house'],['inn','民宿','house']],
'杭州':[['westlake','西湖','park'],['street','南宋御街','shop'],['hubin','湖滨','shop'],['hupao','虎跑','park'],['longjing','龙井茶村','house'],['inn','旅馆','house']],
'丽江':[['oldtown','丽江古城','house'],['shuhe','束河古镇','house'],['baisha','白沙古镇','shop'],['snow','玉龙雪山','park'],['market','当地集市','shop'],['inn','民宿','house']],
'大理':[['oldtown','大理古城','house'],['erhai','洱海','park'],['xizhou','喜洲古镇','house'],['shuanglang','双廊','shop'],['cangshan','苍山','park'],['inn','民宿','house']],
'昆明':[['cuihu','翠湖','park'],['village','云南民族村','house'],['dianchi','滇池','park'],['oldstreet','昆明老街','shop'],['food','美食集市','shop'],['inn','旅馆','house']]
};
const cityNPC={
'维也纳':['心理学研究者','海报作者','咖啡馆店员','宫殿讲解员','公园散步者','旅馆前台'],
'上海':['老字号店员','园林讲解员','摄影爱好者','街区居民','点心师傅','旅馆前台'],
'南浔':['水乡老居民','园林讲解员','藏书楼志愿者','摇船的船夫','古村手艺人','民宿主人'],
'杭州':['湖畔摄影师','老街商贩','茶馆店员','散步的游客','茶农','旅馆前台'],
'丽江':['古城居民','手工艺人','白沙茶馆老板','山景向导','集市商贩','民宿主人'],
'大理':['古城居民','洱海摄影师','喜洲手艺人','双廊店主','自然向导','民宿主人'],
'昆明':['翠湖散步者','文化讲解员','滇池观鸟人','老街店主','美食摊主','旅馆前台'],
'苏州':['园林讲解员','平江路店主','博物馆志愿者','虎丘游客','山塘街茶客','旅馆前台']
};
function xiaobaiTick(p,h){if(p.location==='shanghai'){let weekday=Math.floor(S.minute/1440)%7<5;remoteRoutine(p,h);if((p.job!=='白领'||!weekday)&&h===10&&S.minute-(p.lastVisit||-10080)>=10080&&Math.random()<.35&&S.characters.some(c=>isFamily(c)&&c.familyRole==='pig'&&!c.event)){p.lastVisit=S.minute;p.visitUntil=S.minute+600;p.location='cafe';p.action='来香香城堡社区拜访朋友';log(p.name+'从上海来社区做客啦。')}return}if(S.minute>=p.visitUntil){returnWhite(p);log(p.name+'结束拜访，回到上海。');return}if(p.hunger<45){p.hunger=clamp(p.hunger+40);p.action='在社区吃点心';p.location='cafe'}else if(p.energy<35){p.energy=clamp(p.energy+8);p.action='在咖啡馆休息';p.location='cafe'}else if(S.minute%60===0){p.location=pick(['park','market','cafe','castle']);p.action=({park:'在花园散步',market:'逛社区商店',cafe:'喝咖啡',castle:'在城堡门口拜访朋友'})[p.location]}}
function eventMembers(e){return S.characters.filter(c=>(e.participants||[e.person]).includes(c.id)&&c.event===e.id)}
function eventCity(e){return e.preset==='yunnan'?['丽江','大理','昆明'][Math.min(2,Math.floor(e.stage/7))]:e.dest}
function presetMatch(s){if(/ISSID|维也纳/i.test(s))return 'vienna';if(/云南|丽江.*大理|大理.*昆明/.test(s))return 'yunnan';if(/上海/.test(s))return 'shanghai';if(/苏州/.test(s))return 'suzhou';if(/南浔/.test(s))return 'nanxun';if(/杭州/.test(s))return 'hangzhou';return ''}
function presetStages(key,days){let p=tripLibrary[key];if(!p.flex)return p.themes.slice();if(days===1)return [p.themes[0]+'，'+p.themes.at(-1)];return Array.from({length:days},(_,i)=>i===0?p.themes[0]:i===days-1?p.themes.at(-1):p.themes[1+(i-1)%Math.max(1,p.themes.length-2)])}
function makePreset(key,days,ids){let p=tripLibrary[key];return {kind:'travel',dest:p.dest,stages:presetStages(key,days),award:p.award,preset:key,days,participants:ids}}

const localActivities={
 game:{title:'玩剑网三',place:'castle',duration:120,action:'玩剑网三',award:'江湖时光'},
 qin:{title:'弹古琴',place:'castle',duration:60,action:'弹古琴',award:'琴声悠扬'},
 meal:{title:'一起吃饭',place:'castle',duration:60,action:'一起享用美食',award:'温暖的一餐'},
 cook:{title:'一起做饭',place:'castle',duration:60,action:'一起准备美味料理',award:'小小料理时光'},
 stroll:{title:'花园散步',place:'park',duration:60,action:'在花园散步',award:'悠闲的散步'},
 cafe:{title:'一起喝咖啡',place:'cafe',duration:60,action:'在咖啡馆聊天',award:'咖啡馆的午后'},
 shopping:{title:'逛社区商店',place:'market',duration:90,action:'一起逛街购物',award:'购物小记'},
 movie:{title:'在家看电影',place:'castle',duration:120,action:'在家看电影',award:'电影之夜'},
 study:{title:'学习与研究',place:'office',duration:120,action:'专注学习与研究',award:'充实的1天'},
 play:{title:'陪西西玩耍',place:'castle',duration:30,action:'在家玩耍',award:'快乐的陪伴'},
 party:{title:'朋友聚会',place:'cafe',duration:120,action:'和伙伴一起聚会',award:'温暖的相聚'}
};
function activityQueue(){return S.activityQueue??=[]}
function oneTimeStory(t){return /博士学位|博士毕业|博士授予|博士论文答辩|偶遇大白|遇见大白|遇到大白/.test(t)}
function scheduleFields(){return '<label>开始时间<select id="activityWhen"><option value="now">现在开始（有空时执行）</option><option value="today">今天指定时间</option><option value="tomorrow">明天</option><option value="later">若干天后</option></select></label><div class="activity-time-fields"><label class="schedule-days">几天后<input id="activityDays" type="number" min="1" max="365" value="2"></label><label class="schedule-hour">几点开始<input id="activityHour" type="time" value="10:00"></label></div><p class="muted">选择今天但时间已过时，将在下一个模拟时刻执行。忙碌的参与者会先完成正在进行的活动。</p>'}
function scheduledMinute(){let when=$('#activityWhen').value;if(when==='now')return S.minute;let parts=($('#activityHour').value||'10:00').split(':').map(Number),day=when==='today'?0:when==='tomorrow'?1:Math.max(1,Math.min(365,Number($('#activityDays').value)||2));return Math.max(S.minute,Math.floor(S.minute/1440)*1440+day*1440+Math.ceil((parts[0]*60+parts[1])/10)*10)}
function enqueueActivity(title,p,ids,at){let q={id:uid(),title,plan:{...p,participants:ids.slice()},participants:ids.slice(),at,status:'pending',created:S.minute};activityQueue().push(q);log('已安排活动：'+title+'（'+time(at)+'）');processActivities();return q}
function availableActivityMembers(q){let ids=q.participants.slice();if(whiteTripAllowed(q.plan)&&ids.some(id=>S.characters.some(c=>c.id===id&&isFamily(c)&&c.familyRole==='pig')))ids.push(ensureXiaobai().id);let cat=S.characters.find(c=>isFamily(c)&&c.familyRole==='cat');if(q.plan.preset==='yunnan'&&cat&&eventOf(cat))return null;let people=S.characters.filter(c=>ids.includes(c.id));if(!people.length||people.length!==new Set(ids).size||people.some(c=>eventOf(c)||isFriend(c)&&whiteAway(c)&&!whiteTripAllowed(q.plan)))return null;return people}
function processActivities(){for(let q of activityQueue().filter(q=>q.status==='pending'&&q.at<=S.minute).sort((a,b)=>a.at-b.at)){let people=availableActivityMembers(q);if(!people)continue;let lead=people.find(c=>!isFriend(c));if(!lead)continue;let e=eventStart(lead,q.title,q.plan,true);if(e){q.status='started';q.eventId=e.id;q.started=S.minute}}}
function chooseActivity(key){let p=localActivities[key],people=S.characters.filter(c=>!isFriend(c)||(!whiteAway(c)&&!c.event));let preferred=new Set((key==='play'?S.characters.filter(isFamily):S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig')).map(c=>c.id));openDialog('<h2>'+esc(p?.title||'自定义活动')+'</h2><form id="activityForm">'+(p?'':'<label>活动名称<input id="customActivity" maxlength="50" required placeholder="例如：一起做蛋糕"></label><label>活动地点<select id="customPlace">'+places.filter(s=>s[0]!=='station').map(s=>'<option value="'+s[0]+'">'+esc(s[1])+'</option>').join('')+'</select></label>')+'<label>持续时间<select id="activityDuration">'+[30,60,90,120,180,240].map(n=>'<option value="'+n+'" '+(n===(p?.duration||60)?'selected':'')+'>'+n+'分钟</option>').join('')+'</select></label><b>参与角色</b><div class="trip-choices">'+people.map(c=>'<label class="trip-person"><img src="'+asset(c)+'" alt=""><span>'+esc(c.name)+'</span><input type="checkbox" name="participant" value="'+esc(c.id)+'" '+(preferred.has(c.id)?'checked':'')+'></label>').join('')+'</div>'+scheduleFields()+'<button class="primary" type="submit">安排活动</button></form>');
 $('#activityForm').onsubmit=ev=>{ev.preventDefault();let ids=new FormData(ev.target).getAll('participant');if(!ids.some(id=>S.characters.some(c=>c.id===id&&!isFriend(c))))return notify('至少选择一位居民。');let title=p?.title||$('#customActivity').value.trim();if(!title)return notify('请输入活动名称。');if(oneTimeStory(title))return notify('重要人生故事会自主发生，无需安排。');let duration=Number($('#activityDuration').value),at=scheduledMinute(),place=p?.place||$('#customPlace').value;$('#dialog').close();enqueueActivity(title,{kind:'local',dest:'',stages:[p?.action||title],award:p?.award||'生活小回忆',duration,place,participants:ids},ids,at);save();render()}
}
function queueCards(){let q=activityQueue().filter(q=>q.status==='pending').sort((a,b)=>a.at-b.at);return head('已安排的活动','<span class="tag">'+q.length+' 项</span>')+(q.length?q.map(a=>'<div class="card"><b>'+esc(a.title)+'</b><p class="muted">'+time(a.at)+' · '+esc(S.characters.filter(c=>a.participants.includes(c.id)).map(c=>c.name).join('、'))+'</p><p>'+ (a.at<=S.minute?'等待参与者有空':'等待开始')+'</p><button data-cancel-plan="'+esc(a.id)+'">取消安排</button></div>').join(''):'<div class="card muted">暂无待办活动。可以安排现在或未来的日程。</div>')}

function chooseStory(title,useAI=false){
 if(oneTimeStory(title))return notify('重要人生故事由角色在生活中自主经历，不需要安排。');
 let k=presetMatch(title);if(k&&/旅行|旅游|游玩|出游|ISSID|学会|去|参加/i.test(title)){chooseTrip(k);return}
 let p=plan(title),people=S.characters.filter(c=>!isFriend(c)),preferred=new Set(people.filter(c=>isFamily(c)&&(p.kind!=='travel'||c.familyRole==='pig')).map(c=>c.id));
 openDialog('<h2>为香香城堡开启新的故事</h2><p><b>'+esc(title)+'</b></p><form id="storyForm"><b>参与角色</b><div class="trip-choices">'+people.map(c=>'<label class="trip-person"><img src="'+asset(c)+'" alt=""><span>'+esc(c.name)+'</span><input type="checkbox" name="participant" value="'+esc(c.id)+'" '+(preferred.has(c.id)?'checked':'')+'></label>').join('')+'</div>'+scheduleFields()+'<button class="primary" type="submit">安排故事</button></form>');
 $('#storyForm').onsubmit=ev=>{ev.preventDefault();let ids=new FormData(ev.target).getAll('participant');if(!ids.length)return notify('至少选择1位参与角色。');let at=scheduledMinute();$('#dialog').close();if(useAI&&S.endpoint){startAI(title,ids,at);return}enqueueActivity(title,p,ids,at);save();render()}
}
function chooseTrip(key){
 let p=tripLibrary[key];if(!p)return;let pigs=S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig'),white=ensureXiaobai(),cat=S.characters.find(c=>isFamily(c)&&c.familyRole==='cat');
 let preferred=new Set(pigs.map(c=>c.id));let people=S.characters.filter(c=>!isFriend(c)&&(!p.homeCat||c.id!==cat?.id));
 openDialog('<h2>'+esc(p.title)+'</h2><p class="muted">'+(p.homeCat?'丽江、大理、昆明各7天。西西留守香香城堡，由游戏自动照顾。':p.friend?'主角出行时，好友猪小白会在当地自动会合，无需选择。':'选择一起出发的居民。')+'</p><form id="tripForm"><label>旅行天数'+(p.flex?'<input id="tripDays" type="number" min="1" max="30" value="'+p.days+'" required>':'<b> '+p.days+'天'+(p.days===4?' · 3晚':'')+'</b>')+'</label><div class="trip-choices">'+people.map(c=>'<label class="trip-person"><img src="'+asset(c)+'" alt=""><span>'+esc(c.name)+(eventOf(c)?'（其他事件进行中）':'')+'</span><input type="checkbox" name="traveller" value="'+esc(c.id)+'" '+(preferred.has(c.id)?'checked ':'')+''+'></label>').join('')+'</div>'+scheduleFields()+'<button type="submit" class="primary">安排旅行</button></form>');
 $('#tripForm').onsubmit=ev=>{ev.preventDefault();let ids=new FormData(ev.target).getAll('traveller');if(!ids.length)return notify('至少选择一位居民。');let days=p.flex?Math.max(1,Math.min(30,Number($('#tripDays').value)||p.days)):p.days;let at=scheduledMinute();$('#dialog').close();tab='events';enqueueActivity(p.title,makePreset(key,days,ids),ids,at);save();render()};
}
function nextPresetTime(e){let base=Math.floor(e.minute/1440)*1440;if(e.stage<e.stages.length-1)return base+(e.stage+1)*1440+8*60;return Math.max(e.minute+60,base+(e.stages.length-1)*1440+18*60)}
function tripDailyCare(c,e,h){let phase=e.stages[e.stage];if(h>=23||h<7){c.energy=clamp(c.energy+8);c.action='在旅馆睡觉'}else if(c.hunger<45){c.hunger=clamp(c.hunger+35);c.action='品尝当地美食'}else if(c.energy<30){c.energy=clamp(c.energy+5);c.action='在旅途中休息'}else if(!c.action||/睡觉|休息|美食/.test(c.action)){c.action=phase}c.location='travel'}
function keepCatHome(c){return isFamily(c)&&c.familyRole==='cat'&&S.events.some(e=>e.preset==='yunnan'&&e.status==='active')}
function eventStart(c,title,p,silent=false){let ids=(p.participants||[c.id]).filter(id=>p.kind==='local'||!isFriend(S.characters.find(x=>x.id===id)));if(whiteTripAllowed(p)&&ids.some(id=>S.characters.some(x=>x.id===id&&isFamily(x)&&x.familyRole==='pig')))ids.push(ensureXiaobai().id);let members=S.characters.filter(x=>ids.includes(x.id));if(!members.length||members.some(x=>eventOf(x)))return notify('参与者正在进行其他事件，或好友不能单独开启旅行。');let e={id:uid(),person:c.id,participants:members.map(x=>x.id),title,kind:p.kind,dest:p.dest,stages:p.stages,award:p.award,stage:0,status:'active',next:S.minute+90,visited:[],npcs:[],minute:S.minute,preset:p.preset||'',days:p.days||0,place:p.place||'',duration:p.duration||0};if(e.kind==='local')e.next=S.minute+e.duration;else if(e.preset)e.next=nextPresetTime(e);S.events.unshift(e);for(let x of members){x.event=e.id;x.action=e.stages[0];x.location=e.kind==='local'?e.place:'travel'}if(e.preset==='yunnan'){let cat=S.characters.find(x=>isFamily(x)&&x.familyRole==='cat');if(cat&&!ids.includes(cat.id)){cat.location='castle';cat.action='在家留守，等猪猪们回来';log(cat.name+'留在香香城堡，开启独立生活。')}}log(members.map(x=>x.name).join('、')+'开始活动：'+title);if(!silent){view='follow';save();render()}return e}
function finishEvent(e,cancelled=false){let members=eventMembers(e);e.status=cancelled?'cancelled':'done';e.completed=S.minute;for(let c of members){c.event=null;if(e.kind==='local'){c.location=e.place;c.action='结束'+e.title;if(!cancelled){c.mood=clamp(c.mood+8);if(/吃饭|做饭/.test(e.title))c.hunger=clamp(c.hunger+35)}}else if(isXiaobai(c)){returnWhite(c);log(c.name+'回到上海。')}else if(isXiaozhai(c)){returnZhai(c)}else if(isMoli(c)){c.location='moli-away';c.citySpot='home';c.action='返回东京';c.visitUntil=0}else{c.location='castle';c.action=cancelled?'回到家中':'整理回忆'}if(!cancelled&&!isMemoryTitle(e.title)){if(e.kind!=='local')award(c,e.award+' · '+e.title,'完成活动「'+e.title+'」。');else if(S.events.filter(q=>q.status==='done'&&q.kind==='local'&&q.title===e.title&&(q.participants||[q.person]).includes(c.id)).length>=66)award(c,e.award+' · '+e.title,'累计完成66次「'+e.title+'」。')}}if(!cancelled){memoryFromEvent(e);for(let i=0;i<members.length;i++)for(let j=i+1;j<members.length;j++)relation(members[i],members[j],8);if(e.preset==='yunnan'){let cat=S.characters.find(x=>isFamily(x)&&x.familyRole==='cat');if(cat){award(cat,'城堡小管家','独自在香香城堡度过云南旅行期间的日常。');log(members.map(x=>x.name).join('、')+'回到家，与西西团聚。')}}}log(members.map(x=>x.name).join('、')+(cancelled?'结束了':'完成了')+'「'+e.title+'」。')}
function advanceEvent(c,e,reason){if(e.status!=='active')return;let members=eventMembers(e),oldCity=eventCity(e);e.stage++;for(let p of members){p.mood=clamp(p.mood+4);p.skill=clamp(p.skill+2)}if(e.stage>=e.stages.length){finishEvent(e);return}e.next=e.preset?nextPresetTime(e):S.minute+90;if(eventCity(e)!==oldCity){e.current=null;e.nextExplore=0;e.npcs=[];log('旅行队伍抵达'+eventCity(e)+'。')}for(let p of members)p.action=e.stages[e.stage];if(e.preset){for(let i=0;i<members.length;i++)for(let j=i+1;j<members.length;j++)relation(members[i],members[j],1);if(e.preset==='yunnan'&&e.stage%7===0)for(let p of members)award(p,oldCity+'旅行纪念','完成'+oldCity+'的7日旅程。')}log(members.map(p=>p.name).join('、')+'：'+e.stages[e.stage]+(reason?'（'+reason+'）':''))}
function playfulCat(c){c.location='castle';if(S.minute%60===0||!['追逐小玩具','在沙发上蹦蹦跳跳','偷偷拨弄桌上的东西','钻进角落玩捉迷藏','在地毯上打滚'].includes(c.action)){let actions=['追逐小玩具','在沙发上蹦蹦跳跳','偷偷拨弄桌上的东西','钻进角落玩捉迷藏','在地毯上打滚'];c.action=pick(actions);let f=c.room.find(x=>x.type==='toy');if(f&&c.action===actions[0])c.lastFurniture=f.id;c.mood=clamp(c.mood+2)}c.energy=clamp(c.energy-.3)}
function tick(){S.minute+=10;processActivities();let h=S.minute%1440/60,day=Math.floor(S.minute/1440)%7;for(let c of S.characters){c.energy=clamp(c.energy-(h>=23||h<7?0:1.1));c.hunger=clamp(c.hunger-.8);let e=eventOf(c);if(e){if(e.kind==='local'){c.location=e.place;c.action=isMoli(c)&&/吃饭|做饭|聚餐/.test(e.title)?moliMeal(c,e.id,e.stages[0]):e.stages[0];if(S.minute>=e.next)finishEvent(e);continue}if(e.preset)tripDailyCare(c,e,h);if(S.minute>=e.next)advanceEvent(c,e,'自主推进');if(e.status==='active')autoExplore(e,c,h);continue}if(isXiaobai(c)){xiaobaiTick(c,h);continue}if(isXiaozhai(c)){xiaozhaiTick(c,h);continue}if(isMoli(c)){moliTick(c,h);continue}if(isPengpeng(c)){hamsterTick(c,h);continue}if(campusRoutine(c,h,day<5))continue;if(keepCatHome(c)){c.location='castle';if(h>=23||h<7||c.energy<30){c.action='睡觉';c.lastFurniture=sleepFurniture(c)?.id??null;c.energy=clamp(c.energy+8)}else if(c.hunger<45){c.action='吃饭';c.hunger=clamp(c.hunger+35)}else{let options=c.room.filter(f=>canUse(c,f)&&['catbed','toy','sofa','plant','table'].includes(f.type));if(options.length&&Math.random()<.22)use(c,pick(options));else if(c.personality.includes('调皮')&&Math.random()<.35)playfulCat(c);else c.action='在家守候猪猪们';c.mood=clamp(c.mood+.3)}continue}
let student=c.job==='学生',researcher=c.job==='社会心理学家',work=c.job!=='无业'&&!student&&c.job!=='自由职业',start=9-c.commute/60,end=(student?15:17)+c.commute/60,weekday=day<5;let prev=c.action;if(S.minute%1440===480){if(day===5){log(c.name+'迎来了社区周末集市。');c.mood=clamp(c.mood+3)}if(day===6){log(c.name+'开启了悠闲的周日。');c.energy=clamp(c.energy+5)}}
if(h>=23||h<7||c.energy<15){c.location='castle';c.action='睡觉';c.lastFurniture=sleepFurniture(c)?.id??null;c.energy=clamp(c.energy+5+c.rest/30)}
else if(c.hunger<38||(h>=12&&h<12.3)){c.location='castle';c.hunger=clamp(c.hunger+35);c.action='吃饭';if(prev!==c.action)log(c.name+pick(foods)+'。')}
else if(weekday&&(work||student)&&h>=start&&h<9){c.location='station';c.action=student?'去学校上课':researcher?'前往大学研究室':'前往工作地点'}
else if(weekday&&work&&h>=9&&h<17){c.location='office';c.action=researcher?['阅读心理学文献','设计心理学实验','分析研究数据','撰写学术论文','与研究伙伴讨论'][Math.min(4,Math.floor((h-9)/1.6))]:'认真工作';c.skill=clamp(c.skill+.2);if(h>=16+50/60&&h<17)c.coins+=30}
else if(weekday&&work&&h>=17&&h<end){c.location='station';c.action='下班回家'}
else if(student&&weekday&&h>=9&&h<15){c.location='office';c.action=h<11?'在学校上课':h<13?'复习课堂笔记':'学习与完成作业';c.skill=clamp(c.skill+.4)}
else if(student&&weekday&&h>=15&&h<end){c.location='station';c.action='放学回家'}
else if(isFamily(c)&&c.familyRole==='cat'&&c.personality.includes('调皮')&&Math.random()<.55){playfulCat(c)}
else if(Math.random()<(c.order+30)/260||c.energy<40){c.location='castle';let choices=c.room.filter(f=>canUse(c,f)&&Math.random()<pref(c,f).freq/100);if(choices.length){let score=f=>pref(c,f).love+Math.random()*45+((/阅读|学习|书/.test(c.preference)&&['desk','shelf'].includes(f.type))||(/睡觉|休息/.test(c.preference)&&['bed','catbed','sofa'].includes(f.type))||(/美食|吃|烹饪/.test(c.preference)&&['kitchen','table'].includes(f.type))?25:0);let f=choices.map(f=>({f,s:score(f)})).sort((a,b)=>b.s-a.s)[0].f;use(c,f)}else{c.action='独处休息';c.energy=clamp(c.energy+3)}}
else{let spots=c.curiosity>60?['park','market','cafe']:['castle','park','cafe'];if(/散步|自然|运动/.test(c.preference))spots.push('park','park');if(/咖啡|美食|吃/.test(c.preference))spots.push('cafe','market');if(/宅|独处|阅读/.test(c.preference))spots.push('castle','castle');c.location=pick(spots);c.action=({park:'在花园散步',market:'买生活用品',cafe:'喝咖啡',castle:'在家放松'})[c.location];c.mood=clamp(c.mood+2);if(c.location==='market')c.coins=Math.max(0,c.coins-2)}
if(prev!==c.action&&Math.random()<.38)log(c.name+'：'+c.action+'。');if(Math.random()<.008*(.5+c.curiosity/100)){let t=pick(['收到一张意外的明信片','发现社区的新活动','帮助迷路的小朋友','找到很久没见的旧物']);log(c.name+t+'。');c.mood=clamp(c.mood+7);award(c,'生活小惊喜',t)}}
for(let i=0;i<S.characters.length;i++)for(let j=i+1;j<S.characters.length;j++){let a=S.characters[i],b=S.characters[j];if(!a.event&&!b.event&&a.location===b.location&&!whiteAway(a)&&!whiteAway(b)&&(a.location!=='castle'||a.home===b.home||isFriend(a)||isFriend(b))&&a.action!=='睡觉'&&b.action!=='睡觉'&&Math.random()<(a.social+b.social)/1800)interact(a,b)}relationshipTick();catMischiefTick();autonomousMilestones(h);for(let c of S.characters)refreshFeeling(c)}
function step(n){for(let i=0;i<n;i++)tick();save();renderDynamic()}
function motionFor(c){
 let a=c.action||'',e=emotionOf(c);
 if(e.kind==='sleep')return 'sleep';if(e.kind==='upset'||e.kind==='angry'||e.kind==='irritated')return 'stomp';
 if(e?.kind==='comfort')return 'comfort';
 if(e?.kind==='happy'||e.kind==='excited')return 'hop';if(e.kind==='sad')return 'droop';if(e.kind==='anxious')return 'fidget';if(e.kind==='bored')return 'bored';if(e.kind==='shy')return 'peek';if(e.kind==='tired')return 'drowsy';if(e.kind==='hungry')return 'hungry';if(e.kind==='curious')return 'curious';
 if(/睡觉|睡眠|在家休息|独处休息/.test(a))return 'sleep';if(/跑轮|梳理毛毛/.test(a))return 'hop';if(/探出脑袋|害羞|小心翼翼/.test(a))return 'think';
 if(/跳|游戏|玩耍|小玩具|打滚|捉迷藏|庆祝|团聚/.test(a))return 'hop';
 if(/拨弄|逛街|探索|散步|购物|买东西/.test(a))return 'turn';
 if(/吃|喝|用餐|做饭/.test(a))return 'munch';
 if(/学习|工作|复习|阅读|看书|研究|实验|论文|数据/.test(a))return 'think';
 if(/聊天|讨论|相聚|拜访|做客|见面/.test(a))return 'wave';
 if(/通勤|搭车|上学|回家/.test(a))return 'sway';
 return e.kind==='joy'?'happy':'idle'
}
function shortActionText(c){
 let a=c.action||'休息中',e=emotionOf(c);
 if(e?.kind==='upset')return '小情绪';if(e?.kind==='comfort')return '哄哄中';if(e?.kind==='happy')return e.label;if(e.kind==='hungry')return '肚子饿了';
 let rules=[[/睡觉|睡眠/,'睡觉中'],[/上课|学习|复习|作业/,'学习中'],[/心理学|研究|实验|论文|数据/,'做研究'],[/工作|上班/,'工作中'],[/通勤|搭车|去学校|放学|下班/,'通勤中'],[/做饭|料理/,'做饭中'],[/吃|用餐/,'吃饭中'],[/咖啡|喝茶/,'喝咖啡/茶'],[/散步/,'散步中'],[/玩具|玩耍|打滚|跳|捉迷藏|拨弄/,'玩耍中'],[/购物|买东西|逛街|商店/,'逛街中'],[/聊天|相聚|拜访|见面|做客/,'和朋友相聚'],[/休息|放松/,'休息中'],[/探索/,'探索中']];
 for(let [r,t] of rules)if(r.test(a))return t;
 return Array.from(a).length>8?Array.from(a).slice(0,7).join('')+'…':a
}
const faceTemplates={"pig1":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"49\" ry=\"8\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M49 139 Q45 111 62 98 L98 98 Q118 113 112 139\" fill=\"#ffc28e\"/><path d=\"M37 52 Q13 43 20 34 Q42 38 48 23 Q56 17 65 33 Q83 26 103 33 Q112 21 119 27 Q129 39 148 35 Q146 49 124 57 Q135 76 119 96 Q104 115 80 113 Q41 114 30 89 Q23 71 37 52Z\" fill=\"#ffc18d\"/><ellipse cx=\"83\" cy=\"78\" rx=\"22\" ry=\"15\" fill=\"#f4a873\"/><ellipse cx=\"75\" cy=\"77\" rx=\"2.6\" ry=\"4\" fill=\"#59453e\" stroke=\"none\"/><ellipse cx=\"90\" cy=\"77\" rx=\"2.6\" ry=\"4\" fill=\"#59453e\" stroke=\"none\"/><ellipse cx=\"47\" cy=\"76\" rx=\"8\" ry=\"5\" fill=\"#ee947b\" stroke=\"none\" opacity=\".65\"/><ellipse cx=\"115\" cy=\"77\" rx=\"8\" ry=\"5\" fill=\"#ee947b\" stroke=\"none\" opacity=\".65\"/></g></svg>","pig2":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"51\" ry=\"8\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M39 45 Q21 34 25 22 Q40 18 55 32 Q85 25 115 36 Q132 22 140 29 L132 53 Q145 65 137 84 L128 101 Q133 122 116 133 L47 133 Q29 123 34 100 Q16 87 25 72 Q24 53 39 45Z\" fill=\"#ffe0c4\"/><ellipse cx=\"82\" cy=\"68\" rx=\"18\" ry=\"12\" fill=\"#f7c6ad\"/><path d=\"M76 66l0 4m12-4v4\" fill=\"none\"/><path d=\"M43 126 Q25 122 30 101 Q34 85 42 76 L48 81 L54 77 Q66 101 61 119 Q55 132 43 126Z M117 126 Q101 129 98 112 Q96 93 106 81 L112 86 L119 80 Q134 97 131 115 Q128 126 117 126Z\" fill=\"#ffebd7\"/><path d=\"M39 83l8 7 7-8m52 6 6 5 7-9\" stroke=\"#b4784c\" fill=\"none\"/></g></svg>","cat":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"45\" ry=\"8\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M49 119 Q18 104 20 124 Q22 141 55 137\" fill=\"#f5ce77\"/><path d=\"M49 140 Q38 112 57 92 L102 94 Q118 113 112 140Z\" fill=\"#f9d992\"/><path d=\"M39 65 L45 19 Q48 16 65 41 Q81 35 97 40 L114 18 Q120 37 124 62 Q137 85 117 101 Q80 122 47 99 Q29 86 39 65Z\" fill=\"#ffdb88\"/><path d=\"M40 78 Q59 65 79 81 Q102 67 123 79 Q123 105 83 109 Q45 109 40 78Z\" fill=\"#fff9e6\" stroke=\"none\"/><path d=\"M66 43l5 13m10-15v14m10-12-3 12M43 63l11 5m65-6-12 6M77 82l5 3 5-3M82 85v5M48 85l-12-2m13 8-11 3M116 85l12-2m-13 8 11 3\" fill=\"none\"/><path d=\"M63 113l13-5 7 8 9-8 12 5-10 12-12-7-11 7Z\" fill=\"#60906a\" stroke=\"#426749\"/><circle cx=\"83\" cy=\"119\" r=\"5\" fill=\"#d97066\" stroke=\"none\"/></g></svg>","whitepig":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><ellipse cx=\"80\" cy=\"143\" rx=\"47\" ry=\"7\" fill=\"#a88c73\" opacity=\".17\"/><g stroke=\"#59453e\" stroke-width=\"3.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M53 99Q40 110 36 138Q80 150 124 138Q120 110 105 99Z\" fill=\"#e7a6b7\"/><path d=\"M50 122Q80 136 110 122\" fill=\"none\" stroke=\"#fff1e3\" stroke-width=\"4\"/><path d=\"M38 50Q14 40 24 24Q40 20 55 34Q80 26 105 34Q124 18 138 31Q145 45 124 54Q140 82 121 100Q106 115 80 114Q47 114 31 94Q19 73 38 50Z\" fill=\"#fff3e8\"/><path d=\"M27 28Q41 28 50 39M113 37Q127 28 135 32\" stroke=\"#eeb8b0\" stroke-width=\"6\" fill=\"none\"/><ellipse cx=\"80\" cy=\"77\" rx=\"22\" ry=\"15\" fill=\"#f2c4be\"/><path d=\"M73 75v4m14-4v4\" stroke-width=\"3\"/><ellipse cx=\"43\" cy=\"78\" rx=\"9\" ry=\"5\" fill=\"#f3b3b8\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"78\" rx=\"9\" ry=\"5\" fill=\"#f3b3b8\" stroke=\"none\"/><path d=\"M102 31Q87 16 91 10Q102 5 112 24Q123 4 135 10Q143 20 119 32Z\" fill=\"#de8da9\" stroke=\"#9e5c72\"/><circle cx=\"112\" cy=\"26\" r=\"6\" fill=\"#edb2c0\" stroke=\"#9e5c72\"/><path d=\"M50 111q-10 8-5 18m65-18q10 8 5 18\" fill=\"none\"/></g></svg>","zhaipig":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><ellipse cx=\"80\" cy=\"143\" rx=\"46\" ry=\"7\" fill=\"#a88c73\" opacity=\".19\"/><g stroke=\"#61483d\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M47 100Q34 114 35 139Q80 150 125 139Q123 115 111 100Z\" fill=\"#9ab8a2\"/><path d=\"M61 107L80 121 99 107\" fill=\"#fff5e4\"/><path d=\"M42 111Q32 117 22 104L15 92M118 112q11 6 18-10\" fill=\"none\" stroke=\"#61483d\" stroke-width=\"5\"/><path d=\"M36 48Q16 33 25 25Q38 20 52 34Q80 25 107 34Q127 20 138 29Q144 41 125 53Q138 79 125 95Q111 115 80 114Q45 114 32 95Q20 75 36 48Z\" fill=\"#f7cfad\"/><path d=\"M28 28Q40 28 49 39M113 39Q125 28 134 31\" fill=\"none\" stroke=\"#edaa9a\" stroke-width=\"5\"/><ellipse cx=\"80\" cy=\"78\" rx=\"22\" ry=\"15\" fill=\"#efa8a1\"/><path d=\"M73 76v4m14-4v4\" fill=\"none\"/><ellipse cx=\"43\" cy=\"80\" rx=\"10\" ry=\"5\" fill=\"#f29c91\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"80\" rx=\"10\" ry=\"5\" fill=\"#f29c91\" stroke=\"none\"/><path d=\"M53 40Q63 29 73 32M75 32Q86 24 96 34\" fill=\"none\"/><rect x=\"101\" y=\"113\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#fff1d7\"/><path d=\"M107 120h9m-9 5h9\" stroke-width=\"2\"/></g></svg>","molipig":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><ellipse cx=\"80\" cy=\"143\" rx=\"46\" ry=\"7\" fill=\"#a88c73\" opacity=\".18\"/><g stroke=\"#61483d\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M48 100Q35 116 36 139Q80 149 124 139Q122 115 110 100Z\" fill=\"#c4b9db\"/><path d=\"M55 111q25 15 50 0\" fill=\"none\" stroke=\"#fff3e4\" stroke-width=\"4\"/><path d=\"M36 48Q16 32 25 25Q39 20 52 34Q80 25 107 34Q127 20 138 29Q144 42 125 53Q139 80 125 96Q110 115 80 114Q45 114 32 95Q20 75 36 48Z\" fill=\"#f8d8bf\"/><path d=\"M28 28Q40 28 49 39M113 39Q125 28 134 31\" stroke=\"#e9aaa5\" stroke-width=\"5\" fill=\"none\"/><ellipse cx=\"80\" cy=\"78\" rx=\"22\" ry=\"15\" fill=\"#f1b6ae\"/><path d=\"M73 76v4m14-4v4\" fill=\"none\"/><ellipse cx=\"43\" cy=\"80\" rx=\"9\" ry=\"5\" fill=\"#edaaa7\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"80\" rx=\"9\" ry=\"5\" fill=\"#edaaa7\" stroke=\"none\"/><g fill=\"#fff9e8\" stroke=\"#a58f7c\" stroke-width=\"1.7\"><circle cx=\"111\" cy=\"25\" r=\"6\"/><circle cx=\"121\" cy=\"25\" r=\"6\"/><circle cx=\"116\" cy=\"17\" r=\"6\"/><circle cx=\"116\" cy=\"32\" r=\"6\"/><circle cx=\"116\" cy=\"25\" r=\"4\" fill=\"#e4c278\"/></g></g></svg>","other":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"44\" ry=\"8\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M44 140 Q39 110 60 99 H100 Q120 112 116 140\" fill=\"#b8d8d0\"/><path d=\"M44 50 Q19 48 28 26 Q39 15 55 34 Q80 26 105 34 Q123 13 135 29 Q145 49 119 54 Q137 95 103 108 Q80 119 56 108 Q24 95 44 50Z\" fill=\"#dbc4a7\"/><ellipse cx=\"80\" cy=\"86\" rx=\"24\" ry=\"17\" fill=\"#f7e5ce\" stroke=\"none\"/><path d=\"M75 81l5 4 5-4M80 85v5\" fill=\"none\"/></g></svg>","hamster":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"42\" ry=\"7\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M42 55Q18 42 26 24Q35 10 51 20Q63 29 61 44M102 44Q110 17 128 21Q143 26 134 44L119 57\" fill=\"#a78063\"/><path d=\"M31 28Q36 20 47 27M114 29Q124 23 130 31\" stroke=\"#d0a08c\" stroke-width=\"5\" fill=\"none\"/><path d=\"M47 96Q34 111 39 133Q43 145 80 144Q117 145 122 132Q128 109 112 94Z\" fill=\"#f5c78b\"/><path d=\"M58 108Q80 98 103 109L105 136Q80 145 55 136Z\" fill=\"#ffe8c4\" stroke=\"none\"/><path d=\"M35 58Q31 40 51 32Q70 24 80 30Q105 25 121 42Q134 55 129 76Q137 97 113 108Q81 120 49 107Q23 98 30 78Z\" fill=\"#f5cc94\"/><path d=\"M36 83Q46 69 64 76Q80 82 96 76Q114 69 124 83Q121 107 80 109Q39 107 36 83Z\" fill=\"#ffeacb\" stroke=\"none\"/><ellipse cx=\"43\" cy=\"85\" rx=\"7\" ry=\"4.5\" fill=\"#edaf96\" opacity=\".7\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"85\" rx=\"7\" ry=\"4.5\" fill=\"#edaf96\" opacity=\".7\" stroke=\"none\"/><path d=\"M72 79Q80 75 88 79L80 86Z\" fill=\"#e99e98\" stroke=\"#b77b70\" stroke-width=\"2\"/><path d=\"M80 86v5\" fill=\"none\" stroke-width=\"2.5\"/><path d=\"M35 84l-10-2m10 8-10 2m100-8 10-2m-10 8 10 2\" stroke=\"#b28a6e\" stroke-width=\"1.8\"/><path d=\"M49 109Q56 101 68 108L79 115Q75 125 65 122Q53 118 49 109ZM110 109Q104 101 92 108L81 115Q85 125 95 122Q107 118 110 109Z\" fill=\"#f7c4ae\" stroke-width=\"2.5\"/><path d=\"M57 111l9 5m37-5-9 5\" stroke=\"#ce9584\" stroke-width=\"1.6\"/><path d=\"M45 138Q53 133 65 138l3 6H44Zm48 0Q104 133 115 138l1 6H92Z\" fill=\"#f6c3ae\" stroke-width=\"2.5\"/></g></svg>"};
const facePositions={"pig1":[60,99,58,97,98,1],"pig2":[58,106,60,89,87,1],"cat":[62,97,74,82,92,0.87],"whitepig":[60,100,57,80,99,1],"zhaipig":[58,102,57,80,98,1],"molipig":[58,102,57,80,99,1],"hamster":[54,105,60,80,94,0.88],"other":[59,101,65,80,92,0.85]};

const dailyFeelings={
 joy:['愉悦','✦'],content:['平静',''],excited:['兴奋','✨'],bored:['无聊','…'],sad:['悲伤','💧'],anxious:['紧张','…'],irritated:['烦躁','💢'],curious:['好奇','?'],shy:['害羞','·'],hungry:['肚子饿了','🍴'],tired:['困倦','Zz'],sleep:['熟睡','Zz'],angry:['生气','💢'],comfort:['温柔安慰','♡'],happy:['和好啦','♥']
};
function refreshFeeling(c,force=false){
 let f=c.feeling;if(!force&&f&&dailyFeelings[f.key]&&S.minute<f.until&&Math.abs(c.mood-f.mood)<18)return f;
 let a=c.action||'',choices;
 if(c.mood<32)choices=['sad','sad','anxious','irritated'];
 else if(c.mood<55)choices=['content','bored','sad','anxious','irritated'];
 else if(c.mood>=85)choices=['joy','joy','excited','content','curious','bored','sad'];
 else choices=['content','content','joy','curious','bored','bored','sad','anxious'];
 if(/胆小|害羞/.test(c.personality||''))choices.push('shy','shy','anxious');
 if(/热情|调皮/.test(c.personality||''))choices.push('excited','joy');
 if(/学习|工作|研究|论文|自习/.test(a))choices.push('content','bored','anxious');
 if(/玩耍|相聚|庆祝|喜欢|旅行/.test(a))choices.push('joy','excited','curious');
 // Avoid repeatedly selecting the same ordinary feeling, without forcing positive/negative swings.
 if(f&&choices.some(k=>k!==f.key))choices=choices.filter(k=>k!==f.key);
 c.feeling={key:pick(choices),until:S.minute+(12+Math.floor(Math.random()*13))*10,at:S.minute,mood:c.mood};
 return c.feeling
}
function faceState(c){
 let e=emotionOf(c);return e.kind==='upset'?'angry':e.kind
}
function faceArtwork(kind,state){
 let [x1,x2,y,mx,my,s]=facePositions[kind]||facePositions.other,stroke='#59453e',out='';
 let eye=(x,side)=>{
 let g='';
 if(['joy','excited','happy','comfort'].includes(state))g='<path d="M-5 1Q0 -7 5 1" fill="none"/>';
 else if(state==='sleep'||state==='tired')g='<path d="M-5 -1Q0 4 5 -1" fill="none"/>';
 else if(state==='bored')g='<path d="M-5 -2H5" fill="none"/><ellipse cx="1" cy="0" rx="2.3" ry="2.6" fill="'+stroke+'" stroke="none"/>';
 else if(state==='angry'||state==='irritated')g='<ellipse cy="1" rx="2.8" ry="3.7" fill="'+stroke+'" stroke="none"/><path d="'+(side===-1?'M-6 -7 5 -2':'M-5 -2 6 -7')+'" fill="none"/>';
 else if(state==='sad'||state==='anxious')g='<ellipse cy="1" rx="2.8" ry="3.7" fill="'+stroke+'" stroke="none"/><path d="'+(side===-1?'M-5 -5 4 -8':'M-4 -8 5 -5')+'" fill="none"/>';
 else if(state==='shy')g='<path d="M-4 0Q0 4 4 0" fill="none"/>';
 else if(state==='curious')g='<ellipse rx="'+(side===-1?'3.4':'2.4')+'" ry="'+(side===-1?'4.7':'3.2')+'" fill="'+stroke+'" stroke="none"/>';
 else g='<ellipse rx="'+(kind==='hamster'?'4.6':'2.6')+'" ry="'+(kind==='hamster'?'5.4':'3.4')+'" fill="'+stroke+'" stroke="none"/>';
 if(kind==='hamster'&&!['joy','excited','happy','comfort','sleep','tired','shy','bored'].includes(state))g+='<circle cx="-1.3" cy="-1.5" r="1.25" fill="#fffaf0" stroke="none"/>';
 return '<g transform="translate('+x+' '+y+') scale('+s+')" stroke-width="2.9">'+g+'</g>'
 };
 out+=eye(x1,-1)+eye(x2,1);
 let mouth;
 if(state==='joy'||state==='happy'||state==='comfort')mouth='<path d="M-6 -1Q0 7 6 -1"/>';
 else if(state==='excited')mouth='<path d="M-7 -2Q0 1 7 -2Q6 10 0 9Q-6 9-7-2Z" fill="#b77468"/>';
 else if(['sad','angry','irritated'].includes(state))mouth='<path d="M-5 3Q0 -3 5 3"/>';
 else if(['anxious','curious','hungry'].includes(state))mouth='<ellipse cy="1" rx="3" ry="3.5" fill="#ad7768" stroke-width="1.5"/>';
 else if(state==='tired'||state==='sleep')mouth='<ellipse cy="1" rx="2.5" ry="2" fill="#a97367" stroke-width="1.4"/>';
 else if(state==='bored')mouth='<path d="M-4 1h8"/>';
 else if(state==='shy')mouth='<path d="M-3 0Q0 3 3 0"/>';
 else mouth='<path d="M-4 0Q0 3 4 0"/>';
 out+='<g transform="translate('+mx+' '+my+') scale('+s+')" stroke-width="2.5">'+mouth+'</g>';
 if(kind==='pig2'&&['content','joy','hungry','excited','happy'].includes(state))out+='<path d="M94 91q9 11 1 14q-8-2-1-14Z" fill="#97d4e1" stroke="#71aabb" stroke-width="1.5"/>';
 if(state==='sad')out+='<path d="M'+(x1-3)+' '+(y+6)+'q-5 7 0 9 5-2 0-9Z" fill="#9cc7d9" stroke="#7baabe" stroke-width="1"/>';
 if(state==='anxious')out+='<path d="M'+(x2+8)+' '+(y-6)+'q-4 7 1 8 4-2-1-8Z" fill="#9cc7d9" stroke="none"/>';
 if(state==='shy')out+='<path d="M'+(x1-10)+' '+(y+10)+'l3-4m2 4 3-4M'+(x2+2)+' '+(y+10)+'l3-4m2 4 3-4" stroke="#d88f86" stroke-width="1.5"/>';
 return '<g fill="none" stroke="'+stroke+'" stroke-linecap="round" stroke-linejoin="round">'+out+'</g>'
}
const faceCache=new Map();
function faceSVG(kind,state){
 kind=Object.hasOwn(faceTemplates,kind)?kind:'other';state=Object.hasOwn(dailyFeelings,state)?state:'content';
 return faceTemplates[kind].replace('</svg>',faceArtwork(kind,state)+'</svg>')
}
function asset(c){let kind=Object.hasOwn(faceTemplates,c.kind)?c.kind:'other',state=faceState(c),key=kind+':'+state;if(!faceCache.has(key))faceCache.set(key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(faceSVG(kind,state)));return faceCache.get(key)}

function building(kind){let p={house:'<path d="M15 38 50 12 85 38v40H15Z" fill="#f5d3ad"/><path d="M8 39 50 8 92 39" fill="#c98170" stroke-width="8"/><rect x="43" y="54" width="15" height="24" rx="3" fill="#ae785e"/><rect x="23" y="46" width="13" height="13" rx="2" fill="#fef3be"/><rect x="64" y="46" width="13" height="13" rx="2" fill="#fef3be"/>',park:'<ellipse cx="50" cy="76" rx="40" ry="10" fill="#b3c98d" stroke="none"/><path d="M50 39v40m-26-24v20m52-28v28" stroke="#9f7653" stroke-width="6"/><circle cx="50" cy="30" r="24" fill="#90b478"/><circle cx="24" cy="48" r="16" fill="#a8c589"/><circle cx="76" cy="43" r="19" fill="#7ea16d"/><path d="M32 79h37" stroke="#f3dca3" stroke-width="5"/>',shop:'<rect x="17" y="30" width="66" height="48" rx="5" fill="#f3dbb9"/><path d="M13 34 21 17h58l8 17v10H13Z" fill="#d6a18a"/><path d="M30 18 26 43m18-25-1 25m14-25 3 25m13-25 5 25" stroke="#fff0d0" stroke-width="7"/><rect x="26" y="49" width="22" height="16" rx="3" fill="#b9d8d1"/><rect x="57" y="49" width="15" height="29" rx="3" fill="#a98063"/>',office:'<rect x="17" y="14" width="66" height="65" rx="5" fill="#e7c9a7"/><path d="M12 17h76" stroke="#a58d73" stroke-width="7"/>'+[27,46,65].map(x=>[26,44].map(y=>'<rect x="'+x+'" y="'+y+'" width="10" height="11" rx="2" fill="#c1dbd3"/>').join('')).join('')+'<rect x="43" y="60" width="15" height="19" fill="#a58d73"/>',station:'<rect x="13" y="38" width="74" height="39" rx="4" fill="#e8d0ae"/><path d="M8 40 50 14 92 40" fill="#9eb4ac" stroke-width="5"/><rect x="23" y="48" width="18" height="15" fill="#c4e0db"/><rect x="56" y="48" width="22" height="29" fill="#a68b75"/><circle cx="50" cy="30" r="7" fill="#fff8e7"/>'}[kind];return '<svg viewBox="0 0 100 90" aria-hidden="true"><g stroke="#8d705a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+p+'</g></svg>'}

/* Each travel city has its own storybook geography and landmark silhouettes.
   These are fictional observation maps, not geographically accurate navigation maps. */
const cityWorlds={
 '东京':{id:'tokyo',base:'#eee8d6',road:'#dec5ae',paths:'M0 300Q240 255 430 295T800 270 M185 0Q220 180 175 600 M600 0Q545 260 625 600',decor:'<path d="M0 0H800V105Q660 70 550 130T0 94Z" fill="#cad8ad"/><ellipse cx="660" cy="175" rx="100" ry="76" fill="#b9d7ae"/><ellipse cx="666" cy="179" rx="46" ry="27" fill="#b0dce2"/><path d="M0 450Q200 390 400 450T800 420" fill="none" stroke="#b7c5c4" stroke-width="12" stroke-dasharray="6 6"/><g fill="#e7b8bc"><circle cx="590" cy="110" r="19"/><circle cx="750" cy="150" r="22"/><circle cx="90" cy="115" r="18"/></g>'},
 '名古屋':{id:'nagoya',base:'#e7ead1',road:'#e0c9a9',paths:'M0 302H800 M220 0V600 M550 0V600 M0 495Q350 440 800 490',decor:'<path d="M0 0H800V100H0Z" fill="#c8dab2"/><ellipse cx="630" cy="140" rx="145" ry="96" fill="#b7d1a0"/><path d="M515 118Q620 55 748 116" fill="none" stroke="#a5ced5" stroke-width="22"/><g fill="#74937d"><path d="M585 135h84v52h-84zM575 135l52-35 52 35zM590 112l37-27 37 27z"/></g><path d="M0 420H800" stroke="#b6b0a4" stroke-width="10" stroke-dasharray="12 7"/>'},
 '维也纳':{id:'vienna',base:'#e8e9cf',road:'#e9d3b4',coords:[[25,23],[53,19],[78,35],[20,72],[51,70],[80,76]],paths:'M0 420 Q220 310 430 365 T800 345 M280 0 Q220 190 380 360 T570 600 M630 0 Q660 180 540 350 T700 600',decor:'<path d="M0 0H800V115Q620 40 475 112T0 105Z" fill="#c5d9a7"/><path d="M0 480Q120 400 210 505T390 600H0Z" fill="#b9ce99"/><ellipse cx="435" cy="335" rx="88" ry="56" fill="#f9e8cc" stroke="#c6b094" stroke-width="3"/><ellipse cx="435" cy="335" rx="29" ry="19" fill="#abd9df" stroke="#fbf4dd" stroke-width="6"/><path d="M435 308v-20m-13 25q13-33 26 0" stroke="#9cc9d0" stroke-width="4" fill="none"/>',icons:['palace','hall','eurocafe','palace','fountain','eurohouse']},
 '上海':{id:'shanghai',base:'#f0e6d3',road:'#e0c5a9',coords:[[25,23],[23,70],[66,25],[48,75],[76,67],[48,30]],paths:'M0 275Q250 300 390 245T800 260 M0 530Q230 455 460 470T800 475 M245 0L235 600 M565 0Q520 280 600 600',decor:'<path d="M765 -40C585 110 795 245 675 390S570 550 620 640" stroke="#91cbdc" stroke-width="132" fill="none"/><path d="M765 -40C585 110 795 245 675 390S570 550 620 640" stroke="#bde5e6" stroke-width="90" fill="none"/><path d="M8 50h135v92H8zM290 382h90v80h-90z" fill="#c4d4a8"/><g fill="#c2c7ca" opacity=".8"><path d="M690 10h23v90h-23zM725 0h24v115h-24zM756 35h20v70h-20z"/></g><path d="M0 320H800" stroke="#f9eed7" stroke-width="10" stroke-dasharray="12 9"/>',icons:['arcade','garden','bund','eurohouse','arcade','tower']},
 '苏州':{id:'suzhou',base:'#e2eacb',road:'#e5d1b4',coords:[[22,22],[49,35],[78,23],[22,73],[52,77],[80,70]],paths:'M0 305 Q210 240 390 310T800 290 M180 0Q280 160 190 335T205 600 M590 0Q540 270 645 600',decor:'<path d="M0 120C150 230 340 115 470 215S650 270 800 160" stroke="#a6d7dd" stroke-width="65" fill="none"/><path d="M455 -20Q365 220 440 410T520 650" stroke="#a6d7dd" stroke-width="43" fill="none"/><path d="M130 183l54 20m221 105 59-15m178-94 52-17" stroke="#f5dfbd" stroke-width="25"/><ellipse cx="120" cy="520" rx="105" ry="48" fill="#b5cf9c"/>',icons:['garden','waterhouse','museum','pagoda','waterhouse','chineseinn']},
 '南浔':{id:'nanxun',base:'#e8ebd1',road:'#e3cdae',coords:[[24,22],[70,24],[23,50],[69,50],[24,78],[73,78]],paths:'M190 0Q160 260 210 600 M590 0Q620 290 580 600 M0 185L800 185 M0 465L800 465',decor:'<path d="M385 -40C300 110 470 220 380 330S450 520 390 650" stroke="#92c9d3" stroke-width="126" fill="none"/><path d="M385 -40C300 110 470 220 380 330S450 520 390 650" stroke="#b6e0df" stroke-width="87" fill="none"/><g stroke="#b99a76" stroke-width="4" fill="#f7e5c6"><path d="M302 185Q390 145 470 185L470 204Q390 164 302 204Z"/><path d="M305 460Q390 420 480 460L480 479Q390 439 305 479Z"/></g><g fill="#ad8968"><ellipse cx="395" cy="270" rx="13" ry="32"/><ellipse cx="401" cy="274" rx="8" ry="20" fill="#f5d3a3"/></g>',icons:['waterhouse','garden','chineselibrary','bridge','waterhouse','chineseinn']},
 '杭州':{id:'hangzhou',base:'#dfebca',road:'#e4d4af',coords:[[24,30],[76,20],[76,47],[22,73],[49,77],[77,77]],paths:'M0 330Q150 380 360 390T800 295 M570 0Q680 230 590 600 M30 590Q210 420 410 455T800 500',decor:'<path d="M0 0H345Q500 30 450 170T330 300Q185 405 0 290Z" fill="#99d0d9"/><path d="M0 0H310Q450 55 420 160T310 275Q170 370 0 265Z" fill="#b9e2e2"/><ellipse cx="230" cy="130" rx="45" ry="28" fill="#d0dfab"/><path d="M160 300Q200 230 285 225" stroke="#f5e4c6" stroke-width="16" fill="none"/><g stroke="#87b77a" stroke-width="13" fill="none"><path d="M0 530Q110 420 230 510M0 560Q110 450 230 540M0 590Q110 480 230 570"/></g>',icons:['lake','arcade','waterhouse','garden','teahouse','chineseinn']},
 '丽江':{id:'lijiang',base:'#e4ebd3',road:'#d9c5a3',coords:[[22,48],[47,28],[74,37],[21,17],[46,77],[77,76]],paths:'M0 400Q180 295 390 380T800 320 M350 0Q250 240 410 400T530 600 M0 560L800 480',decor:'<path d="M0 165L95 42 154 106 246 6 350 168 430 90 510 172Z" fill="#9db5b9"/><path d="M62 86L95 42 129 82 117 78 105 94 91 75 82 91Z M196 70L246 6 299 86 271 72 250 92 231 54 218 78Z" fill="#f9f8ea"/><path d="M0 200Q160 140 320 200T800 190" stroke="#afc8a5" stroke-width="30" fill="none"/><path d="M665 0Q615 180 690 380T690 640" stroke="#a4d7d7" stroke-width="35" fill="none"/>',icons:['chineseinn','waterhouse','teahouse','mountain','arcade','chineseinn']},
 '大理':{id:'dali',base:'#e4edd3',road:'#e4d2b1',coords:[[26,36],[69,24],[25,17],[77,65],[20,75],[48,76]],paths:'M0 315Q240 260 460 355T800 360 M340 0Q320 260 360 600 M0 535Q280 455 550 520T800 480',decor:'<path d="M0 0L70 0 145 105 205 50 280 150 325 100 410 240 0 280Z" fill="#a6bc9e"/><path d="M0 0L48 0 145 105 205 50 280 150 325 100 410 240" stroke="#829e8b" stroke-width="10" fill="none"/><path d="M530 -30Q410 140 550 260T520 500L660 650H830V-30Z" fill="#98cdd8"/><path d="M570 -30Q455 140 590 260T565 500L700 650H830V-30Z" fill="#b4dfe0"/><g fill="#f6efcf"><path d="M650 205l20-40v40z"/><path d="M700 380l19-35v35z"/></g>',icons:['pagoda','lake','baihouse','waterhouse','mountain','baihouse']},
 '昆明':{id:'kunming',base:'#e9eed3',road:'#e4cfb5',coords:[[24,26],[75,29],[22,74],[48,23],[72,74],[47,77]],paths:'M0 310Q230 260 430 320T800 280 M385 0Q420 260 370 600 M0 495L800 470',decor:'<ellipse cx="115" cy="135" rx="150" ry="108" fill="#b6dedc"/><path d="M0 420Q165 340 320 415T515 600H0Z" fill="#a4d4df"/><path d="M0 460Q165 380 295 440T460 600H0Z" fill="#bce3e0"/><g fill="#e9a7b4"><circle cx="440" cy="355" r="20"/><circle cx="500" cy="335" r="18"/><circle cx="555" cy="355" r="24"/><circle cx="490" cy="390" r="16"/></g><g fill="#c6d9ac"><ellipse cx="680" cy="135" rx="105" ry="70"/><ellipse cx="390" cy="120" rx="70" ry="50"/></g>',icons:['lake','baihouse','lake','arcade','teahouse','eurohouse']}
};
function citySpots(city){let w=cityWorlds[city],raw=city==='苏州'?suzhou.map(([id,name,x,y,k])=>[id,name,k]):cityMaps[city];return w&&raw?raw.map(([id,name,k],i)=>[id,name,w.coords[i][0],w.coords[i][1],k]):null}
function mapBackdrop(city,travel){let w=cityWorlds[city];if(!w)return '<div class="road h"></div><div class="road v"></div>'+(travel?'<div class="water"></div>':'');return '<svg class="city-backdrop" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="'+w.base+'"/>'+w.decor+'<path d="'+w.paths+'" stroke="'+w.road+'" stroke-width="29" stroke-linecap="round" fill="none"/><path d="'+w.paths+'" stroke="#fff3da" stroke-width="19" stroke-linecap="round" fill="none"/></svg>'}
function landmark(city,id,k){let w=cityWorlds[city],index=citySpots(city)?.findIndex(s=>s[0]===id)??-1,t=w?.icons[index];
 let p={
 palace:'<path d="M10 38h80v40H10z" fill="#f2d39d"/><path d="M7 37 50 9 93 37Z" fill="#a0ad9b"/><path d="M23 40v36m18-36v36m18-36v36m18-36v36" stroke="#fff0cb" stroke-width="7"/><path d="M6 79h88" stroke="#c19c77" stroke-width="6"/>',
 hall:'<path d="M10 34h80v45H10z" fill="#e6d3b9"/><path d="M5 35 50 13 95 35Z" fill="#c79b81"/><path d="M17 39v38m22-38v38m22-38v38m22-38v38" stroke="#fff4dc" stroke-width="7"/><rect x="42" y="52" width="16" height="25" fill="#89b8bf"/>',
 eurocafe:'<path d="M15 20h70v59H15z" fill="#f0d7be"/><path d="M9 32h82v13H9z" fill="#bd8b77"/><path d="M17 33h65" stroke="#fff0d7" stroke-width="4" stroke-dasharray="6 5"/><path d="M28 56h19v18H28zM58 54h18v25H58z" fill="#a7c9c6"/><path d="M42 14q10-12 20 0" fill="none"/>',
 fountain:'<ellipse cx="50" cy="70" rx="40" ry="14" fill="#b6dadd"/><ellipse cx="50" cy="66" rx="30" ry="8" fill="#d8eff0"/><path d="M50 65V36m-20 14q20-39 40 0m-12-7q-8-27-16 0" stroke="#83b9d0" stroke-width="4" fill="none"/><path d="M40 65h20l-3-18H43Z" fill="#e5d9c0"/>',
 eurohouse:'<path d="M17 31h66v48H17z" fill="#e6c4a9"/><path d="M11 32 22 11h56l11 21Z" fill="#9a8377"/><path d="M28 43h14v17H28zM58 43h14v17H58z" fill="#b1cdd0"/><path d="M43 58h14v21H43z" fill="#ac8a75"/>',
 arcade:'<path d="M13 32h74v46H13z" fill="#e8cbb0"/><path d="M8 33 16 19h68l8 14Z" fill="#c88474"/><path d="M18 77V49q9-15 18 0v28M41 77V49q9-15 18 0v28M64 77V49q9-15 18 0v28" fill="#b6d4cf"/><path d="M15 39h70" stroke="#f7dfb0" stroke-width="5"/>',
 garden:'<ellipse cx="50" cy="74" rx="42" ry="12" fill="#a5c6a2"/><path d="M18 65Q38 44 65 66" stroke="#b69a79" stroke-width="7" fill="none"/><path d="M42 41 70 20 94 41 70 36Z" fill="#657f79"/><path d="M53 41v28m32-28v28" stroke="#9f785d" stroke-width="5"/><circle cx="24" cy="34" r="17" fill="#96b77e"/><path d="M24 40v24" stroke="#9d7b58" stroke-width="5"/>',
 bund:'<path d="M6 48h37v30H6z" fill="#e0c7a7"/><path d="M4 48 25 32 45 48" fill="#aa987e"/><path d="M54 77V29h13v48m-6-48V9" stroke="#889ca7" stroke-width="4" fill="#c8d7dc"/><circle cx="61" cy="27" r="10" fill="#c890a1"/><circle cx="61" cy="54" r="14" fill="#cd9aaa"/><path d="M80 77V36h13v41" fill="#afc8cd"/>',
 tower:'<path d="M22 78V32h16v46M43 78V12h18v66M67 78V24h15v54" fill="#b9d1d0"/><path d="M51 10V3M29 42v28M51 22v48M75 34v36" stroke="#8ea8ad" stroke-width="3"/>',
 waterhouse:'<path d="M10 41h36v34H10zM48 35h42v40H48z" fill="#fff4dc"/><path d="M5 42 28 20 51 42 28 35ZM43 36 69 12 95 36 69 29Z" fill="#677b76"/><path d="M21 51h11v24H21zM62 46h12v29H62z" fill="#a58970"/><path d="M3 80q25-5 48 0t46 0" stroke="#94c8d1" stroke-width="6" fill="none"/>',
 museum:'<path d="M10 43h80v35H10z" fill="#f7efe1"/><path d="M5 43 27 21 48 43 67 18 95 43" fill="#7b8985"/><path d="M41 49h17v29H41zM19 54h12v12H19zM70 54h12v12H70z" fill="#a9cbcc"/>',
 pagoda:'<path d="M37 77V28h26v49" fill="#d3ad82"/><path d="M25 72 50 54 75 72 50 66ZM29 53 50 37 71 53 50 47ZM34 35 50 17 66 35 50 29Z" fill="#758b75"/><path d="M50 17V7" stroke-width="4"/><path d="M20 79h60" stroke="#bda17c" stroke-width="5"/>',
 chineseinn:'<path d="M15 38h70v41H15z" fill="#fff1d8"/><path d="M5 39 50 12 95 39 50 31Z" fill="#76867e"/><path d="M25 49h16v20H25zM60 49h16v20H60z" fill="#b4c9c2"/><path d="M44 51h12v28H44z" fill="#af8b68"/><circle cx="20" cy="43" r="6" fill="#d88f7e"/><circle cx="80" cy="43" r="6" fill="#d88f7e"/>',
 chineselibrary:'<path d="M12 40h76v39H12z" fill="#f5e8c7"/><path d="M4 41 50 13 96 41 50 34Z" fill="#637d72"/><path d="M22 50h13v20H22zM40 50h20v29H40zM65 50h13v20H65z" fill="#b29673"/><path d="M27 54v13m7-13v13m36-13v13" stroke="#f4dfac" stroke-width="2"/>',
 bridge:'<path d="M5 69Q50 19 95 69L95 79H75Q50 42 25 79H5Z" fill="#dfc9ab"/><path d="M7 63Q50 13 93 63" stroke="#9d8873" stroke-width="5" fill="none"/><path d="M0 81q25-5 50 0t50 0" stroke="#8ac6d1" stroke-width="7" fill="none"/>',
 lake:'<ellipse cx="50" cy="66" rx="45" ry="20" fill="#abd9df"/><path d="M16 61q20-9 37 0m-10 10q20-8 38 0" fill="none" stroke="#e5f4ed" stroke-width="3"/><path d="M32 53l19-27v27z" fill="#fff3d6"/><path d="M26 54h43l-8 8H36Z" fill="#b88f6f"/>',
 teahouse:'<path d="M12 43h76v34H12z" fill="#f1dbb4"/><path d="M4 43 50 19 96 43 50 35Z" fill="#789b76"/><path d="M23 52h26v17H23zM59 49h17v28H59z" fill="#b2c9c2"/><path d="M36 12q12-10 24 0" fill="none" stroke="#91a66e" stroke-width="4"/>',
 mountain:'<path d="M4 78 29 35 46 55 69 10 97 78Z" fill="#9ebbb8"/><path d="M52 43 69 10 87 47 70 39 62 49Z" fill="#fff9e9"/><path d="M8 78q25-28 47 0" fill="#95b786"/>',
 baihouse:'<path d="M13 37h74v42H13z" fill="#fff8df"/><path d="M6 39 50 12 94 39 50 30Z" fill="#718a82"/><path d="M19 45h62M19 49h62" stroke="#86aeb0" stroke-width="3"/><path d="M26 55h15v15H26zM59 55h15v15H59zM44 57h12v22H44z" fill="#b1c9c5"/>'
 }[t];return p?'<svg viewBox="0 0 100 90" aria-hidden="true"><g stroke="#88715e" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">'+p+'</g></svg>':building(k)
}


const CAMPUSES={
 waseda:{name:'早稻田大学',spots:[['gate','校园入口',18,77,'station'],['lab','心理学研究室',23,25,'office'],['experiment','心理学实验室',53,23,'office'],['library','图书馆',79,26,'office'],['hall','学术交流区',75,65,'office'],['cafeteria','学生食堂',45,73,'shop']],base:'#efe8d6',path:'M0 455Q270 400 420 425T800 385 M180 0Q230 230 190 600 M515 0Q440 250 570 600',decor:'<path d="M0 0H800V96Q620 45 440 100T0 84Z" fill="#d0dbb3"/><ellipse cx="645" cy="340" rx="95" ry="64" fill="#c6d4a2"/><ellipse cx="330" cy="340" rx="75" ry="47" fill="#bcd2a5"/><g fill="#a6bc8e"><circle cx="290" cy="350" r="16"/><circle cx="342" cy="321" r="18"/><circle cx="675" cy="333" r="20"/></g>'},
 toyo:{name:'东洋大学',spots:[['gate','校园入口',21,74,'station'],['class','教学楼',23,25,'office'],['library','图书馆',53,20,'office'],['study','自习空间',79,27,'office'],['courtyard','校园庭院',49,51,'park'],['cafeteria','学生食堂',77,75,'shop']],base:'#e5ecdf',path:'M0 440H800 M180 0V600 M620 0V600 M180 220Q400 270 620 220',decor:'<path d="M0 0H800V76H0Z" fill="#c3d8b9"/><rect x="288" y="205" width="200" height="180" rx="24" fill="#bfd3b1"/><path d="M307 295h162m-81-74v150" stroke="#f7efda" stroke-width="14"/><g fill="#a0bf9a"><circle cx="313" cy="233" r="18"/><circle cx="464" cy="352" r="21"/><circle cx="90" cy="345" r="24"/></g>'}
};
function assignCampuses(){let pigs=S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig'),a=pigs.find(c=>c.kind==='pig1')||pigs[0],b=pigs.find(c=>c.id!==a?.id&&c.kind==='pig2')||pigs.find(c=>c.id!==a?.id);if(a)a.institution='早稻田大学';if(b)b.institution='东洋大学'}
function campusKey(c){return c.institution==='早稻田大学'?'waseda':c.institution==='东洋大学'?'toyo':''}
function campusResident(c){return !!CAMPUSES[c.location]&&!eventOf(c)}
function campusBackdrop(key){let w=CAMPUSES[key];return '<svg class="city-backdrop" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="'+w.base+'"/>'+w.decor+'<path d="'+w.path+'" stroke="#d7c7ad" stroke-width="29" stroke-linecap="round" fill="none"/><path d="'+w.path+'" stroke="#fff4dc" stroke-width="20" stroke-linecap="round" fill="none"/></svg>'}
function campusBuilding(key,id,k){
 let p=key==='waseda'&&id==='hall'?'<path d="M10 48h62v31H10z" fill="#dbc1a2"/><path d="M5 48 40 22 76 48Z" fill="#9e8276"/><path d="M62 79V20h24v59" fill="#d1b497"/><path d="M58 21 74 5 90 21Z" fill="#9e8276"/><circle cx="74" cy="32" r="7" fill="#fff1d7"/><path d="M74 27v5l4 2" fill="none"/><path d="M31 60h14v19H31z" fill="#a88d78"/>':id==='gate'?'<path d="M10 78V39h19v39m42 0V39h19v39" fill="#d2b294"/><path d="M8 40h23m38 0h23M29 51Q50 27 71 51" stroke="#907761" stroke-width="5" fill="none"/><rect x="34" y="26" width="32" height="13" rx="2" fill="'+(key==='waseda'?'#a76065':'#76989d')+'"/>':k==='office'?'<rect x="12" y="17" width="76" height="62" rx="3" fill="'+(key==='waseda'?'#d9b8a0':'#d1dcda')+'"/><path d="M9 17h82" stroke="'+(key==='waseda'?'#a76065':'#76989d')+'" stroke-width="7"/>'+[23,44,65].map(x=>[28,46].map(y=>'<rect x="'+x+'" y="'+y+'" width="13" height="12" rx="1" fill="#b5d4d5"/>').join('')).join('')+'<path d="M43 64h14v15H43z" fill="#a48b77"/>':'';
 return p?'<svg viewBox="0 0 100 90" aria-hidden="true"><g stroke="#88715e" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">'+p+'</g></svg>':building(k)
}
function campusRoutine(c,h,weekday){
 let key=campusKey(c),student=c.job==='学生',work=c.job==='社会心理学家';if(!key||!(student||work)||!weekday)return false;
 let end=student?15:17,commute=Math.max(1/6,c.commute/60),start=9-commute;
 if(h>=start&&h<9){c.location='station';c.action='前往'+c.institution;return true}
 if(h>=end&&h<end+commute){c.location='station';c.action=student?'放学回家':'下班回家';return true}
 if(h<9||h>=end)return false;
 c.location=key;
 if(h>=12&&h<13||c.hunger<28){c.campusSpot='cafeteria';c.action='在大学食堂吃饭';c.hunger=clamp(c.hunger+8);c.energy=clamp(c.energy+2)}
 else if(c.energy<25){c.campusSpot=key==='waseda'?'library':'courtyard';c.action='在校园休息';c.energy=clamp(c.energy+5)}
 else if(key==='waseda'){let i=h<10.5?0:h<12?1:h<14.5?2:h<16?3:4;c.campusSpot=['library','experiment','lab','lab','hall'][i];c.action=['阅读心理学文献','设计心理学实验','分析研究数据','撰写学术论文','参加学术交流'][i];c.skill=clamp(c.skill+.2);if(S.minute%1440===1010)c.coins+=30}
 else{let i=h<11?0:h<12?1:h<14?2:3;c.campusSpot=['class','library','study','class'][i];c.action=['在东洋大学上课','复习课堂笔记','自习与完成作业','参加课堂讨论'][i];c.skill=clamp(c.skill+.4)}
 return true
}
function scenePeople(sc){return sc.campus?S.characters.filter(p=>campusResident(p)&&p.location===sc.campus):sc.travel?eventMembers(sc.e):sc.residential?S.characters.filter(p=>cityResident(p)&&p.home===sc.city):S.characters.filter(p=>p.location!=='travel'&&!whiteAway(p)&&!campusResident(p)&&(!eventOf(p)||eventOf(p).kind==='local'))}
function sceneLocation(sc,p){return sc.campus?p.campusSpot||'gate':sc.travel?sc.e.current||sc.spots[0][0]:sc.residential?p.citySpot||'home':p.location}
function environment(m,region='community'){
 let day=Math.floor(m/1440),seasonIndex=Math.floor(day/90)%4,season=['spring','summer','autumn','winter'][seasonIndex],hour=m%1440/60,period=hour<5||hour>=20?'night':hour<8?'dawn':hour>=17?'dusk':'day';
 // Deterministic weather per region and six-hour block; reloading never rerolls the sky.
 let area=/^(waseda|toyo|community|东京)$/.test(region)?'东京':region;
 let seed=Array.from(area).reduce((n,s)=>(Math.imul(n,31)+s.codePointAt(0))>>>0,17);
 let block=Math.floor(m/360),hash=Math.imul((block+1)^seed,0x45d9f3b)>>>0;hash=Math.imul(hash^(hash>>>16),0x45d9f3b)>>>0;let v=(hash^(hash>>>16))>>>0;v%=100;
 let weather;
 if(season==='winter'&&!/昆明|大理/.test(area)){weather=v<55?'sunny':v<69?'drizzle':v<74?'downpour':v<92?'light-snow':'heavy-snow'}
 else if(season==='summer')weather=v<53?'sunny':v<70?'drizzle':v<85?'downpour':'thunderstorm';
 else weather=v<68?'sunny':v<88?'drizzle':v<95?'downpour':'thunderstorm';
 let weatherName={sunny:'晴天',drizzle:'微雨',downpour:'暴雨',thunderstorm:'雷阵雨','light-snow':'小雪','heavy-snow':'大雪'}[weather],seasonName=['春天','夏天','秋天','冬天'][seasonIndex];
 return {season,period,weather,weatherName,seasonName,label:seasonName+' · '+weatherName+' · '+({dawn:'清晨',day:'白天',dusk:'黄昏',night:'夜晚'}[period])}
}
function environmentLayer(env){
 let w=env.weather,rain=['drizzle','downpour','thunderstorm'].includes(w),snow=w.includes('snow'),particles=({drizzle:18,downpour:48,thunderstorm:42,'light-snow':18,'heavy-snow':48})[w]||(['spring','autumn'].includes(env.season)?10:0);
 let icon=w==='sunny'?(env.period==='night'?'☾':'☀'):w==='thunderstorm'?'ϟ':snow?'❄':'☂';
 return '<div class="world-environment" aria-hidden="true"><div class="world-light"></div><div class="world-sky-icon">'+icon+'</div><div class="world-season-decor"></div>'+(w==='thunderstorm'?'<div class="world-lightning"></div>':'')+Array.from({length:particles},(_,i)=>'<i class="weather-particle '+(rain?'rain-drop':snow?'snow-flake':'season-leaf')+'" style="--px:'+((i*37+11)%100)+'%;--delay:-'+(i*.59)+'s;--drift:'+((i%3-1)*28)+'px;--flake-size:'+(3+i%5)+'px"></i>').join('')+'</div>'
}
function applyEnvironment(m,env,indoor=false){
 m.dataset.season=env.season;m.dataset.period=env.period;m.dataset.weather=env.weather;
 let old=m.querySelector('.world-environment');if(indoor){if(old)old.remove();return}
 let key=[env.season,env.period,env.weather].join('-');
 if(old&&old.dataset.key===key)return;
 if(old)old.remove();m.insertAdjacentHTML('afterbegin',environmentLayer(env));m.querySelector('.world-environment').dataset.key=key
}

function scene(c=sel(),force=false){let e=eventOf(c);let ck=!force&&(CAMPUSES[view]?view:view==='follow'&&campusResident(c)?c.location:null);if(ck)return {title:CAMPUSES[ck].name+' · 校园生活',spots:CAMPUSES[ck].spots,campus:ck,travel:false};let homeCity=!force&&(HOME_CITIES[view]?view:view==='follow'&&cityResident(c)?c.home:null);if(homeCity)return {title:homeCity+' · 日常生活',spots:HOME_CITIES[homeCity].spots,travel:false,city:homeCity,residential:true};if((view==='home'&&!force)||!e||e.kind==='local')return {title:'香香城堡 · 生活社区',spots:places,travel:false};let specialized={study:[['class','教室',20,25,'office'],['library','图书馆',50,25,'office'],['tutor','辅导室',80,25,'house'],['garden','校园花园',20,75,'park'],['exam','考场',50,75,'office'],['cafe','休息区',80,75,'shop']],work:[['office','办公室',20,25,'office'],['meeting','会议室',50,25,'office'],['client','合作伙伴',80,25,'house'],['garden','休息花园',20,75,'park'],['studio','项目工作室',50,75,'office'],['cafe','茶水间',80,75,'shop']],social:[['hall','活动大厅',20,25,'house'],['shop','礼品铺',50,25,'shop'],['cafe','甜点屋',80,25,'shop'],['garden','花园',20,75,'park'],['stage','小舞台',50,75,'office'],['rest','休息室',80,75,'house']],custom:[['start','准备区',20,25,'house'],['explore','探索区',50,25,'park'],['help','交流中心',80,25,'office'],['rest','休息区',20,75,'shop'],['challenge','挑战地点',50,75,'office'],['finish','回忆角落',80,75,'house']]};let city=eventCity(e),customMap=citySpots(city);let spots=specialized[e.kind]||customMap||(city==='苏州'?suzhou:[['arrival','交通枢纽',20,25,'station'],['oldtown','当地街区',50,25,'shop'],['landmark','特色景点',80,25,'office'],['garden','城市公园',20,75,'park'],['food','美食街',50,75,'shop'],['inn','旅馆',80,75,'house']]);return {title:e.kind==='travel'?eventCity(e)+' · '+(e.preset?'第 '+(e.stage+1)+'/'+e.stages.length+' 天':'旅行地图'):e.title+' · 事件地图',spots,travel:true,e,city:e.kind==='travel'?city:''}}

let renderedMapKey=null;
const movingSprites=new Map();
function walkingRoute(from,to,community){
 let points=[from];
 // Walk down/up to the central path for longer horizontal moves in the community.
 if(community&&Math.abs(to.x-from.x)>15){let roadY=51;points.push({x:from.x,y:roadY},{x:to.x,y:roadY})}
 points.push(to);
 return points.filter((p,i)=>!i||Math.hypot(p.x-points[i-1].x,p.y-points[i-1].y)>.1)
}
function animateSprite(node,to,community,map){
 let old=node._target;
 if(old&&Math.abs(old.x-to.x)<.01&&Math.abs(old.y-to.y)<.01)return;
 let from=old;
 if(node._walk){let style=getComputedStyle(node);if(map.clientWidth&&map.clientHeight)from={x:parseFloat(style.left)/map.clientWidth*100,y:parseFloat(style.top)/map.clientHeight*100};node._walk.cancel();node._walk=null}
 node._target=to;node.style.left=to.x+'%';node.style.top=to.y+'%';
 if(!from||!Number.isFinite(from.x)||!Number.isFinite(from.y)||typeof node.animate!=='function'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)){node.classList.remove('walking');return}
 let points=walkingRoute(from,to,community),lengths=[0];for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y));
 let distance=lengths.at(-1);if(distance<.2){node.classList.remove('walking');return}
 let duration=Math.min(2350,Math.max(450,distance*24));let frames=points.map((p,i)=>({left:p.x+'%',top:p.y+'%',offset:lengths[i]/distance}));
 node.classList.add('walking');let walk=node.animate(frames,{duration,easing:'linear',fill:'none'});node._walk=walk;
 walk.onfinish=()=>{if(node._walk===walk){node._walk=null;node.classList.remove('walking')}};
}
function clearMapSprites(){for(let n of movingSprites.values())if(n._walk)n._walk.cancel();movingSprites.clear();renderedMapKey=null}
function renderMap(){
 if(tab==='awards'){renderBook();return}
 if(tab==='room'){clearMapSprites();renderInterior();return}
 let sc=scene(),c=sel(),m=$('#map'),hour=S.minute%1440/60,key=sc.travel?'event:'+sc.e.id+':'+eventCity(sc.e):sc.campus?'campus:'+sc.campus:sc.residential?'home:'+sc.city:'community';
 $('#sceneTitle').textContent=sc.title;m.className='map'+(sc.travel?' travel':'')+(sc.campus?' city-world campus-world campus-'+sc.campus:'')+(sc.residential?' residential':'')+(cityWorlds[sc.city]?' city-world city-'+cityWorlds[sc.city].id:'')+(hour<6||hour>=20?' night':'');
 if(renderedMapKey!==key||!m.querySelector('.road.h,.city-backdrop')){
 clearMapSprites();renderedMapKey=key;
 let out=sc.campus?campusBackdrop(sc.campus):mapBackdrop(sc.city,sc.travel);
 for(let [id,name,x,y,k] of sc.spots)out+='<button class="place" data-place="'+id+'" style="left:'+x+'%;top:'+y+'%">'+(sc.campus?campusBuilding(sc.campus,id,k):sc.residential?building(k):landmark(sc.city,id,k))+'<span>'+esc(name)+'</span></button>';
 if(sc.travel)sc.spots.forEach((sp,i)=>{out+='<button class="sprite npc" data-npc="'+i+'" style="left:'+Math.min(94,sp[2]+11)+'%;top:'+Math.max(10,sp[3]-3)+'%"><img alt="" src="assets/other.svg"><span>？</span></button>'});
 m.innerHTML=out
 }
 let people=scenePeople(sc);for(let n of m.querySelectorAll('[data-place]'))n.classList.toggle('current',people.some(p=>p.id===c.id&&sceneLocation(sc,p)===n.dataset.place));
 let visible=new Set(people.map(p=>p.id));
 for(let [id,node] of movingSprites){if(!visible.has(id)){if(node._walk)node._walk.cancel();node.remove();movingSprites.delete(id)}}
 people.forEach(p=>{
 let i=S.characters.indexOf(p),loc=sceneLocation(sc,p),sp=sc.spots.find(a=>a[0]===loc)||sc.spots[0],to={x:Math.max(7,Math.min(93,sp[2]+(i%3-1)*6)),y:Math.min(94,sp[3]+11+(i%2)*4)};
 let node=movingSprites.get(p.id);if(!node){node=document.createElement('button');node.className='sprite resident-sprite';node.type='button';node.dataset.person=p.id;m.appendChild(node);movingSprites.set(p.id,node)}
 node.classList.toggle('selected',p.id===c.id);
 let content='<div class="sprite-bubble" aria-hidden="true">'+esc(shortActionText(p))+'</div>'+emotionMark(p)+'<img alt="" src="'+asset(p)+'"><span>'+esc(p.name)+'</span>';
 if(node._content!==content){node.innerHTML=content;node._content=content}
 node.setAttribute('aria-label',p.name+' · '+activityText(p));node.title=p.name+' · '+activityText(p);
 node.style.setProperty('--motion-delay',(-((i*0.73)%3))+'s');
 node.dataset.motion=motionFor(p);node.dataset.kind=p.kind;node.dataset.feeling=faceState(p);animateSprite(node,to,!sc.travel&&!sc.residential&&!sc.campus,m)
 });
 applyEnvironment(m,environment(S.minute,sc.city||sc.campus||'community'));$('#focus').textContent=(sc.residential||sc.campus)&&!people.some(p=>p.id===c.id)?(people.length?people.map(p=>p.name+' · '+activityText(p)).join('、'):'此刻没有角色在这里'):c.name+' · '+activityText(c);$('#home').disabled=!sc.travel&&!sc.residential&&!sc.campus&&view==='home'
}
function renderResidents(){ $('#residents').innerHTML=S.characters.filter(c=>!isFriend(c)).map(c=>'<button class="resident '+(c.id===sel().id?'active':'')+'" data-person="'+esc(c.id)+'"><img src="'+asset(c)+'" alt=""><div><b>'+esc(c.name)+'</b><small>'+esc(activityText(c))+'</small></div></button>').join('')}
function bars(c){return '<div class="stats">'+[['energy','精力'],['hunger','饱腹'],['mood','心情'],['skill','技能']].map(([k,n])=>'<div class="stat">'+n+' '+Math.round(c[k])+'<div class="meter"><i style="width:'+clamp(c[k])+'%"></i></div></div>').join('')+'</div>'}
function head(t,extra=''){return '<div class="sectionhead"><h3>'+t+'</h3>'+extra+'</div>'}
function live(){let c=sel(),e=eventOf(c);return head('此刻的生活')+'<div class="card"><div class="avatarline"><img src="'+asset(c)+'" alt=""><div><b>'+esc(c.name)+'</b><p class="muted">'+esc(c.job)+(c.institution?' · '+esc(c.institution):'')+' · '+esc(homeName(c))+' · '+c.coins+'枚城堡币</p><p>'+esc(activityText(c))+'</p></div></div>'+bars(c)+(e?'<p class="tag">进行中：'+esc(e.title)+'</p>':'')+'<div class="actions"><button data-act="visit">跟随角色</button><button data-act="social">与邻居互动</button><button data-gift="all">送礼物</button></div></div>'+coupleCard(c)+diary()}
function remoteFriendCard(p){let status=activityText(p);return '<div class="card"><div class="avatarline"><img src="'+asset(p)+'" alt=""><div><b>'+esc(p.name)+'</b><p class="muted">好友 · '+esc(homeName(p))+' · '+esc(p.job)+' · '+esc(p.personality)+'</p><p>'+esc(status)+'</p></div></div>'+bars(p)+castleRelationBar(p)+'<div class="actions"><button data-person="'+esc(p.id)+'">观察好友</button><button data-edit="'+esc(p.id)+'">编辑好友属性</button><button data-gift="'+esc(p.id)+'">送礼物</button><button data-friend-home="'+esc(p.id)+'">观察他的家</button></div></div>'}
function friendCard(){return remoteFriendCard(ensureXiaobai())}
function zhaiCard(){return remoteFriendCard(ensureXiaozhai())}
function people(){return head('城堡居民','<button class="primary" data-act="add">＋ 新居民</button>')+S.characters.filter(c=>!isFriend(c)).map(c=>'<div class="card"><div class="avatarline"><img src="'+asset(c)+'" alt=""><div><b>'+esc(c.name)+'</b><p class="muted">'+esc(homeName(c))+' · '+esc(c.job)+(c.institution?' · '+esc(c.institution):'')+' · '+esc(c.personality)+'</p></div></div>'+bars(c)+'<div class="actions"><button data-person="'+esc(c.id)+'">跟随</button><button data-edit="'+esc(c.id)+'">编辑属性</button></div></div>').join('')+'<p class="muted">新居民自动获得独立房间，可以是玩家自己的邻居角色。</p>'}
function moliCard(){return remoteFriendCard(ensureMoli())}
function friends(){return head('好友')+friendCard()+zhaiCard()+moliCard()}
function events(){
 let active=S.events.filter(e=>e.status==='active');
 return head('活动安排')+'<div class="card compact-plans"><b>日常活动</b><div class="quick-plans">'+Object.entries(localActivities).map(([k,p])=>'<button data-activity="'+k+'">'+esc(p.title)+'</button>').join('')+'<button data-activity="custom">＋ 自定义活动</button></div><details id="storyDetails"><summary>为香香城堡开启新的故事</summary><label>输入日常故事<textarea id="eventText" maxlength="100" placeholder="例如：一起做鱼灯"></textarea></label><div class="actions"><button class="primary" data-act="start">安排故事</button>'+(S.endpoint?'<button data-act="aiStart">AI 扩写</button>':'')+'</div></details></div><div class="card compact-plans"><b>旅行与学会</b><div class="quick-plans trip-short">'+Object.entries(tripLibrary).map(([k,p])=>'<button data-trip="'+k+'"><b>'+esc(p.title)+'</b><small>'+(p.flex?'可调整天数':p.days===4?'3晚4天':p.days+'天')+'</small></button>').join('')+'</div></div>'+queueCards()+(active.length?head('正在进行')+active.map(e=>'<div class="card active-plan"><b>'+esc(e.title)+'</b><p class="muted">'+esc(eventMembers(e).map(p=>p.name).join('、'))+' · '+(e.preset?'第'+(e.stage+1)+'/'+e.stages.length+'天':'进行中')+'</p><p>'+esc(e.stages[e.stage]||'')+'</p><div class="actions"><button data-follow-event="'+esc(e.id)+'">观察活动</button><button data-end-event="'+esc(e.id)+'">结束活动</button></div></div>').join(''):'')+'<details class="card"><summary>活动历史</summary>'+S.events.slice(0,20).map(e=>'<div class="activity-history"><b>'+esc(e.title)+'</b><small>'+esc(eventMembers(e).map(p=>p.name).join('、'))+' · '+({active:'进行中',done:'已完成',cancelled:'已结束'}[e.status]||'')+'</small>'+(e.kind==='travel'?'<div class="actions">'+travelCities(e).map(city=>'<button data-archive="'+esc(e.id)+'" data-city="'+esc(city)+'">'+esc(city)+'地图</button>').join('')+'</div>':'')+'</div>').join('')+'</details>'
}

const roomArt={
microwave:"<rect x=\"8\" y=\"24\" width=\"84\" height=\"53\" rx=\"6\" fill=\"#f6f1e8\"/><rect x=\"15\" y=\"31\" width=\"54\" height=\"37\" rx=\"3\" fill=\"#565a5b\"/><rect x=\"19\" y=\"36\" width=\"46\" height=\"27\" rx=\"2\" fill=\"#87979a\"/><path d=\"M23 56h38\" stroke=\"#d5e2dc\"/><rect x=\"75\" y=\"32\" width=\"10\" height=\"13\" rx=\"2\" fill=\"#b1c7ba\"/><circle cx=\"80\" cy=\"57\" r=\"6\" fill=\"#d5d4cc\"/>",
washer:"<rect x=\"18\" y=\"7\" width=\"64\" height=\"77\" rx=\"5\" fill=\"#f2f3ef\"/><path d=\"M18 25h64\"/><circle cx=\"50\" cy=\"54\" r=\"23\" fill=\"#b9bfc1\"/><circle cx=\"50\" cy=\"54\" r=\"17\" fill=\"#75939b\"/><path d=\"M35 58q13-19 30 0v6H35Z\" fill=\"#e7c0b7\"/><path d=\"M26 15h18\" stroke-width=\"5\"/><circle cx=\"67\" cy=\"16\" r=\"5\" fill=\"#d1d5ce\"/>",
espresso:"<rect x=\"16\" y=\"17\" width=\"69\" height=\"60\" rx=\"7\" fill=\"#d4d4d0\"/><rect x=\"22\" y=\"22\" width=\"57\" height=\"18\" rx=\"4\" fill=\"#575956\"/><rect x=\"33\" y=\"25\" width=\"30\" height=\"10\" rx=\"2\" fill=\"#b5d4c6\"/><rect x=\"29\" y=\"42\" width=\"43\" height=\"31\" rx=\"3\" fill=\"#66605b\"/><path d=\"M45 40v12m10-12v12\"/><path d=\"M40 56h23v12q-11 9-23 0Z\" fill=\"#fff1d8\"/><path d=\"M63 58h6q7 5-6 10M10 78h80v5H10Z\" fill=\"#aaa9a1\"/><path d=\"M27 17V7h35v10\" fill=\"#8e8074\"/>",
fridge:"<rect x=\"25\" y=\"7\" width=\"50\" height=\"76\" rx=\"7\" fill=\"#f1f1e8\"/><path d=\"M25 42h50M65 21v14m0 14v20\" stroke=\"#a0a6a2\" stroke-width=\"4\"/><path d=\"M31 13v23m0 12v29\" stroke=\"#fffaf0\" stroke-width=\"4\"/>",
robot:"<ellipse cx=\"50\" cy=\"55\" rx=\"35\" ry=\"24\" fill=\"#d4d9d5\"/><ellipse cx=\"50\" cy=\"49\" rx=\"35\" ry=\"23\" fill=\"#fbf7ee\"/><ellipse cx=\"50\" cy=\"42\" rx=\"12\" ry=\"7\" fill=\"#c2ccc7\"/><circle cx=\"50\" cy=\"62\" r=\"3\" fill=\"#83af92\"/>",
purifier:"<rect x=\"30\" y=\"11\" width=\"40\" height=\"70\" rx=\"12\" fill=\"#f5f4eb\"/><ellipse cx=\"50\" cy=\"16\" rx=\"17\" ry=\"5\" fill=\"#83948f\"/><rect x=\"40\" y=\"25\" width=\"20\" height=\"9\" rx=\"3\" fill=\"#b9d8bd\"/><path d=\"M37 48h26m-26 6h26m-26 6h26m-26 6h26m-26 6h26\" stroke=\"#b6c2ba\"/>",
lamp:"<ellipse cx=\"50\" cy=\"81\" rx=\"23\" ry=\"5\" fill=\"#bc9b6f\"/><path d=\"M50 80V19\" stroke=\"#b59968\" stroke-width=\"4\"/><path d=\"M33 11h34l13 32H20Z\" fill=\"#f8e5b5\"/><path d=\"M24 43h52\" stroke=\"#d5af75\" stroke-width=\"4\"/>",
velvet:"<rect x=\"15\" y=\"21\" width=\"70\" height=\"42\" rx=\"13\" fill=\"#d8b7a4\"/><rect x=\"9\" y=\"44\" width=\"82\" height=\"30\" rx=\"10\" fill=\"#eacdb8\"/><rect x=\"7\" y=\"37\" width=\"16\" height=\"35\" rx=\"8\" fill=\"#c8a18c\"/><rect x=\"77\" y=\"37\" width=\"16\" height=\"35\" rx=\"8\" fill=\"#c8a18c\"/><path d=\"M25 48h50m-25 0v20M18 75v7m64-7v7\"/><rect x=\"29\" y=\"29\" width=\"17\" height=\"16\" rx=\"4\" fill=\"#f7e9cb\"/><rect x=\"55\" y=\"29\" width=\"17\" height=\"16\" rx=\"4\" fill=\"#a4b9a4\"/>",
projector:"<rect x=\"12\" y=\"34\" width=\"76\" height=\"39\" rx=\"8\" fill=\"#eee9dc\"/><circle cx=\"64\" cy=\"53\" r=\"15\" fill=\"#686e72\"/><circle cx=\"64\" cy=\"53\" r=\"9\" fill=\"#a6c5ca\"/><path d=\"M22 45h20m-20 7h20m-20 7h20\" stroke=\"#b1b2ad\"/><path d=\"M18 74v7m64-7v7\"/>",
bed:'<path d="M10 31V13Q10 7 17 7H78Q85 7 85 13V62H10Z" fill="#ba8c69"/><path d="M16 30L76 30 91 54 30 54Z" fill="#fff2dd"/><path d="M30 54H91V79H30L16 58V30" fill="#cfa17c"/><path d="M16 34L76 34 91 54H30Z" fill="#f6e5ce"/><path d="M24 31L48 31 55 41H31Z" fill="#fffaf1"/><path d="M49 42L81 42 91 54 30 54 26 48Z" fill="#bdcba4"/><path d="M32 79v7m55-7v7m-70-29v10" fill="none"/>',
sofa:'<path d="M18 22Q18 13 28 13H74Q84 13 84 22V49H18Z" fill="#b6c39b"/><path d="M14 45L22 31H77L88 45V69H14Z" fill="#ced7b1"/><rect x="7" y="34" width="15" height="35" rx="6" fill="#a8b58c"/><rect x="80" y="34" width="15" height="35" rx="6" fill="#a8b58c"/><path d="M23 44H79M50 44V62M19 70v8m64-8v8" fill="none"/><path d="M29 22L43 20 47 36 30 38Z" fill="#f4c1a0"/><path d="M57 23L72 22 76 38 60 39Z" fill="#f8e4b4"/>',
desk:'<path d="M14 36L77 36 94 47 30 47Z" fill="#ddb18b"/><path d="M30 47H94V54H30L14 44V36" fill="#ba8d65"/><path d="M32 54v26m55-26v26M17 45v25" stroke-width="5"/><path d="M39 34V18H66V34Z" fill="#c4d6cc"/><path d="M52 34v5m-8 0h16" fill="none"/><path d="M71 34h11l3 5H73Z" fill="#f7ead1"/><path d="M22 30V17L29 12 37 17" fill="none"/><path d="M31 14l10 3-5 9-9-3Z" fill="#f4d184"/><path d="M54 69H76V87H54Z" fill="#cf987b"/><path d="M55 70v-9h20v9" fill="none"/>',
kitchen:'<path d="M8 29H91V70H8Z" fill="#f0dbbb"/><path d="M8 29L20 19H82L91 29Z" fill="#d4bba0"/><path d="M8 34H91M38 35v35M65 35v35" fill="none"/><rect x="41" y="43" width="21" height="22" rx="3" fill="#8e9d99"/><circle cx="48" cy="25" r="5" fill="#7d7e72"/><circle cx="65" cy="25" r="5" fill="#7d7e72"/><path d="M15 25h18l-3-7H18Z" fill="#b5d2d2"/><path d="M23 18v-8q0-6 7-4v5" fill="none"/><path d="M18 48h10m45 0h10" fill="none"/>',
plant:'<path d="M50 63V25M50 46Q22 43 25 19Q48 18 50 43M50 38Q73 10 82 22Q79 43 50 48M48 30Q34 8 49 4Q63 13 48 30" fill="#8da875"/><path d="M35 59H66L61 83H40Z" fill="#cd9171"/><path d="M33 59h35v7H33Z" fill="#e8ae8b"/>',
tv:'<rect x="12" y="15" width="77" height="48" rx="5" fill="#635f59"/><rect x="18" y="21" width="65" height="36" rx="3" fill="#b6d0c6"/><path d="M20 50L42 25M30 55l24-29" stroke="#e3eee0" opacity=".65"/><path d="M49 63v8m-14 0h29" fill="none"/><path d="M10 73H91V86H10Z" fill="#c99d78"/>',
bath:'<path d="M10 35H91L83 68Q80 75 67 75H33Q19 75 16 65Z" fill="#d4e5e1"/><ellipse cx="50" cy="35" rx="42" ry="13" fill="#fff6e7"/><ellipse cx="50" cy="35" rx="32" ry="8" fill="#a8d4d8"/><path d="M77 31V14Q77 5 87 10V17M26 75v8m47-8v8" fill="none"/><circle cx="42" cy="29" r="5" fill="#fff"/><circle cx="51" cy="32" r="7" fill="#fff"/>',
toy:'<path d="M12 58H88L83 83H17Z" fill="#d4ad7e"/><path d="M20 66h60m-58 8h56" fill="none"/><circle cx="46" cy="26" r="18" fill="#c8a17e"/><circle cx="31" cy="13" r="8" fill="#c8a17e"/><circle cx="61" cy="13" r="8" fill="#c8a17e"/><ellipse cx="46" cy="34" rx="8" ry="6" fill="#f4dbb5"/><path d="M39 23v2m14-2v2m-10 9h5" fill="none"/><path d="M35 45Q46 38 57 45L65 62H27Z" fill="#d4b08b"/><circle cx="74" cy="49" r="13" fill="#e9b1a0"/>',
table:'<path d="M25 47v35m51-35v35" stroke-width="6"/><ellipse cx="50" cy="42" rx="45" ry="21" fill="#d9ad87"/><ellipse cx="50" cy="39" rx="44" ry="19" fill="#edc8a0"/><ellipse cx="39" cy="40" rx="11" ry="7" fill="#fff5e5"/><ellipse cx="65" cy="36" rx="9" ry="6" fill="#fff5e5"/><path d="M65 27v-9h9v9Z" fill="#c3d2ab"/><path d="M74 20q7-3 6 3q0 3-6 3" fill="none"/>',
shelf:'<path d="M15 5H85V84H15Z" fill="#c49471"/><path d="M22 12H78V77H22Z" fill="#f2d7b3"/><path d="M19 34H81M19 58H81" stroke-width="5"/><path d="M26 16h8v16h-8Z" fill="#9cae8d"/><path d="M36 14h9v18h-9Z" fill="#d29783"/><path d="M48 18h7v14h-7Z" fill="#a4c5c4"/><path d="M26 39h12v16H26Z" fill="#e6c780"/><path d="M41 38h8v17h-8Z" fill="#b8a4c6"/><path d="M54 41l9-3 5 17H57Z" fill="#ce9b78"/><rect x="27" y="64" width="43" height="11" rx="2" fill="#d8b48b"/>',
catbed:'<ellipse cx="50" cy="62" rx="43" ry="24" fill="#c69b71"/><ellipse cx="50" cy="55" rx="42" ry="22" fill="#e8c9a1"/><ellipse cx="50" cy="53" rx="33" ry="15" fill="#f2d9b6"/><path d="M14 61Q50 79 86 61M18 69Q50 83 82 69" fill="none"/><path d="M35 51Q50 37 68 51Q61 65 35 51Z" fill="#e3ac9b"/>',
coffee:'<path d="M20 19H80V75H20Z" fill="#b4b9a6"/><rect x="25" y="25" width="50" height="13" rx="4" fill="#e3e0d0"/><circle cx="67" cy="31" r="3" fill="#ce8f76"/><path d="M31 43H70V68H31Z" fill="#77766c"/><path d="M45 41v8h15" fill="none"/><path d="M44 53h17v13H44Z" fill="#fff1d4"/><path d="M61 55q9-1 7 5q-1 4-7 3" fill="none"/><path d="M15 76H85V84H15Z" fill="#c89d78"/>'
};
function furnitureDrawing(type){return '<svg viewBox="0 0 100 92" aria-hidden="true"><ellipse cx="50" cy="82" rx="43" ry="7" fill="#78543e" opacity=".14"/><g stroke="#84664f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+(roomArt[type]||roomArt.toy)+'</g></svg>'}
function roomPoint(cell){return [11+(cell%5)*19.5,52+Math.floor(cell/5)*13]}
function roomBackdrop(){return '<svg class="interior-backdrop" viewBox="0 0 800 570" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#ffe9c9"/></linearGradient><linearGradient id="floor" x2="0" y2="1"><stop stop-color="#eac099"/><stop offset="1" stop-color="#ffe1b8"/></linearGradient><pattern id="planks" width="106" height="34" patternUnits="userSpaceOnUse"><path d="M0 0H106M53 0V34M0 34H106" stroke="#ab7954" stroke-width="1" opacity=".15" fill="none"/></pattern></defs><path d="M0 0H800V275H0Z" fill="url(#wall)"/><path d="M0 0H50L94 270H0ZM800 0H750L706 270H800Z" fill="#e7c6a5" opacity=".32"/><path d="M0 270H800V570H0Z" fill="url(#floor)"/><path d="M0 270H800V570H0Z" fill="url(#planks)"/><path d="M0 270H800" stroke="#ca9d73" stroke-width="13"/><rect x="290" y="42" width="220" height="152" rx="9" fill="#d3a57f"/><rect class="room-sky" x="301" y="53" width="198" height="130" rx="5" fill="#b7e5fa"/><path class="room-hills" d="M303 135Q345 89 389 139Q433 95 498 133V181H303Z" fill="#9ed08c"/><circle class="room-sun" cx="459" cy="77" r="15" fill="#fff1b7"/><path d="M400 53V183M301 118H499" stroke="#fff5df" stroke-width="7"/><path d="M278 34H522" stroke="#8c6b53" stroke-width="6" stroke-linecap="round"/><path d="M282 39Q316 80 305 196L266 205Q283 121 267 39ZM518 39Q484 80 495 196L534 205Q517 121 533 39Z" fill="#efb09b" stroke="#bf8874" stroke-width="2"/><path d="M269 144L306 140M494 140L531 144" stroke="#f9e1b5" stroke-width="6"/><rect x="96" y="70" width="98" height="90" rx="5" fill="#ad8364"/><rect x="104" y="78" width="82" height="74" fill="#fff6e3"/><path d="M112 140Q145 95 179 140" fill="#a7b993"/><circle cx="162" cy="98" r="11" fill="#eac783"/><rect x="647" y="65" width="96" height="205" rx="7" fill="#b58a6c"/><rect x="655" y="73" width="80" height="197" rx="4" fill="#e4c19a"/><path d="M668 90H722V165H668ZM668 182H722V254H668Z" stroke="#b58a6c" fill="none" stroke-width="2"/><circle cx="720" cy="172" r="5" fill="#987355"/><ellipse cx="400" cy="424" rx="220" ry="107" fill="#c2d9a6" stroke="#9eb980" stroke-width="4"/><ellipse cx="400" cy="424" rx="199" ry="88" fill="none" stroke="#f4e6bd" stroke-width="3" stroke-dasharray="7 7"/></svg>'}
function renderInterior(){
 let c=sel(),m=$('#map'),members=household(c),present=members.filter(residentAtHome),hour=S.minute%1440/60;
 $('#sceneTitle').textContent=isFamily(c)?'香香城堡 · 我们的家':homeName(c)+' · '+c.name+'的家';m.className='map interior'+(hour<6||hour>=20?' night':'');
 let out=roomBackdrop()+'<div class="room-sign">'+esc(isFamily(c)?'香香城堡 · 温暖的家':homeName(c)+' · '+c.name+'的家')+'</div><div class="room-presence">'+present.length+'/'+members.length+' 位居民在家</div>';
 if(roomMode==='decorate')for(let i=0;i<20;i++){if(c.room.some(f=>f.cell===i))continue;let [x,y]=roomPoint(i);out+='<button class="room-anchor '+(chosenCell===i?'picked':'')+'" data-room-cell="'+i+'" style="left:'+x+'%;top:'+y+'%;z-index:'+(10+i)+'" aria-label="空余摆放点">+</button>'}
 for(let f of [...c.room].sort((a,b)=>a.cell-b.cell)){if(!furniture[f.type])continue;let [x,y]=roomPoint(f.cell),label=isFamily(c)&&f.type==='bed'?'猪猪们的双人床':isFamily(c)&&f.type==='catbed'?'西西的猫窝':furniture[f.type][0];out+='<button class="room-object '+(chosenCell===f.cell?'picked':'')+'" data-room-cell="'+f.cell+'" style="left:'+x+'%;top:'+y+'%;z-index:'+(10+f.cell)+'" aria-label="'+esc(label)+'">'+furnitureDrawing(f.type)+'<span>'+esc(label)+'</span></button>'}
 let crowd={};
 for(let p of present){let asleep=p.action==='睡觉',used=asleep?sleepFurniture(p):p.room.find(f=>f.id===p.lastFurniture&&(p.action==='使用'+furniture[f.type]?.[0]||p.action===premium[f.type]?.[3]))||p.room.find(f=>p.action==='吃饭'&&['table','kitchen'].includes(f.type));let key=used?.id||'free',i=crowd[key]||0;crowd[key]=i+1;let [x,y]=used?roomPoint(used.cell):[32+i*17,88];if(asleep&&used){x+=p.familyRole==='pig'&&isFamily(p)?(members.filter(q=>q.familyRole==='pig').indexOf(p)===0?-3.8:3.8):0;y-=1}else if(used){x+=(i%2?1:-1)*7;y+=4+(Math.floor(i/2)*4)}x=Math.max(7,Math.min(93,x));y=Math.min(97,y);
 out+='<button class="room-character '+(asleep?'sleeping ':'')+(p.id===c.id?'focused':'')+'" data-motion="'+motionFor(p)+'" data-kind="'+esc(p.kind)+'" data-feeling="'+faceState(p)+'" data-person="'+esc(p.id)+'" style="left:'+x+'%;top:'+y+'%;z-index:'+(40+i)+'" aria-label="'+esc(p.name+' '+p.action)+'"><div class="room-bubble">'+esc(p.name)+' · '+(asleep?'Zzz':esc(shortActionText(p)))+'</div>'+(asleep?'':emotionMark(p))+'<img src="'+asset(p)+'" alt="'+esc(p.name)+'"></button>'}
 m.innerHTML=out;applyEnvironment(m,environment(S.minute,isFriend(c)?c.home:'community'),true);$('#focus').textContent=present.length?present.map(p=>p.name).join('、')+'在家':'大家暂时都不在家';$('#home').disabled=false;
}
function room(){let c=sel();if(isFriend(c))return head(c.name+'的家')+'<div class="card"><p>'+esc(c.home)+' · 自主生活</p><p>储蓄 '+Math.floor(c.coins)+' 枚城堡币</p><p class="muted">'+(c.savingFor?'正在攒钱购买 '+esc(furniture[c.savingFor]?.[0]||'新物品'):'由好友自己选择和布置家居')+'</p></div>'+head('家中物品')+c.room.map(f=>'<div class="stock-item"><div class="stock-art">'+furnitureDrawing(f.type)+'</div><div><b>'+esc(furniture[f.type][0])+'</b><small>使用 '+pref(c,f).uses+' 次</small></div></div>').join('');let f=c.room.find(f=>f.cell===chosenCell),atHome=c.location==='castle'&&!eventOf(c);let p=f?pref(c,f):null;let desc={energy:'恢复精力',mood:'改善心情',skill:'提升技能',hunger:'恢复饱腹'};
 return head(esc(homeName(c))+' · '+esc(c.name),'<button data-tab="shop">商店</button>')+(arrangingOwned?'<div class="card"><b>正在布置家具</b><p>点击画面中的空余位置。</p><button data-cancel-arrange="1">取消布置</button></div>':'')+'<p class="muted">'+(isFamily(c)?'香香猪、口水猪和西西共享同一个家。两只猪猪共用双人床，西西睡自己的猫窝。':'邻居的独立住所。')+'</p><div class="room-switch">'+S.characters.filter(p=>!isFriend(p)).map(p=>'<button data-person="'+esc(p.id)+'" class="'+(p.id===c.id?'active':'')+'"><img src="'+asset(p)+'" alt="">'+esc(p.name)+'</button>').join('')+'</div><div class="actions"><button data-room-mode="watch" class="'+(roomMode==='watch'?'active':'')+'">观察模式</button><button data-room-mode="decorate" class="'+(roomMode==='decorate'?'active':'')+'">布置房间</button></div><p class="muted">'+(roomMode==='watch'?'点击左侧或上方房间中的家具，可以查看功能和使用记录。角色回家后会出现在室内。':moving?'点击房间里的空余摆放点，完成家具移动。':'点击家具或空余摆放点，可移动、添加与移除物品。')+'</p><div class="card">'+(f?'<div class="avatarline"><div class="furniture-preview">'+furnitureDrawing(f.type)+'</div><div><b>'+furniture[f.type][0]+'</b><p class="muted">'+desc[furniture[f.type][2]]+' · '+esc(c.name)+'使用 '+(p.uses||0)+' 次</p></div></div><label>使用频率 <input id="freq" type="range" min="0" max="100" value="'+p.freq+'"></label><label>喜爱程度 <input id="love" type="range" min="0" max="100" value="'+p.love+'"></label><div class="actions"><button data-act="use" '+(!atHome||!canUse(c,f)?'disabled':'')+'>立即使用</button>'+(roomMode==='decorate'?'<button data-room-move="1">'+(moving?'取消移动':'移动家具')+'</button>'+(isFamily(c)&&['bed','catbed'].includes(f.type)?'':'<button data-act="remove">'+(isFamily(c)?'收回仓库':'移除家具')+'</button>')+'':'')+'</div>':roomMode==='decorate'&&isFamily(c)?'<p>从商店购买家具，或布置仓库中的物品。</p><button data-tab="shop">前往商店</button>'+storageCards():roomMode==='decorate'?'<label>选择家具<select id="furniture">'+Object.entries(furniture).map(([k,v])=>'<option value="'+k+'">'+v[0]+'</option>').join('')+'</select></label><button class="primary" data-act="place">摆放家具</button>':'<p class="muted">请选择画面中的家具。</p>')+'</div><div class="card"><b>当前活动</b><p id="room-current">'+esc(c.action)+'</p><p class="muted">'+(atHome?'居民在房间内，可以使用家具。':'居民在外活动，房间仍可布置。')+'</p></div>'}

function travelCities(e){return e.preset==='yunnan'?['丽江','大理','昆明']:[e.dest||'旅途']}
function archiveSpots(city){return citySpots(city)||[['arrival','交通枢纽',20,25,'station'],['oldtown','当地街区',50,25,'shop'],['landmark','特色景点',80,25,'office'],['garden','城市公园',20,75,'park'],['food','美食街',50,75,'shop'],['inn','旅馆',80,75,'house']]}
function hasStamp(e,city,id){return (e.visited||[]).includes(city+':'+id)||(travelCities(e).length===1&&(e.visited||[]).includes(id))}
function stampCount(e){return travelCities(e).reduce((n,city)=>n+archiveSpots(city).filter(s=>hasStamp(e,city,s[0])).length,0)}

const memoryStamps={
 doctorate:['香香猪取得博士学位','#975866','努力的见证，新的故事从这里开始。',/博士学位|博士毕业|博士授予|博士论文答辩/,'<path d="M12 34 50 17 88 34 50 51Z M27 43v17q23 17 46 0V43M88 35v24"/><circle cx="88" cy="63" r="3"/><path d="M32 74q18-10 36 0l-4 13q-14-8-28 0Z M50 71v16"/>'],
 dabai:['偶遇大白','#b58460','平凡的一天，竟然遇见了大白。',/偶遇大白|遇见大白|遇到大白/,'<path d="M13 24q13-14 35-8 19 5 19 23 0 17-20 23l-15 13 3-14q-25-5-25-21 0-8 3-16Z M61 44q24-3 28 14 4 14-13 21l-2 11-11-9q-13-1-19-10 M25 37q4-4 8 0m12 0q4-4 8 0m-19 8q6 7 12 0 M79 15v13m-7-7h14M17 78v8m-4-4h8"/>'],
 mural:['白沙壁画','#9b7048','在白沙停下脚步，细细看画在墙上的时光。',/白沙壁画/,'<path d="M15 82V25Q50 2 85 25v57Z M22 32q28-20 56 0v42H22Z"/><circle cx="50" cy="40" r="11"/><path d="M40 56q10-8 20 0l8 14H32ZM25 62q10-12 16-4m20 0q8-8 14 4 M10 85h80"/>'],
 game:['沉迷剑网三','#577d78','在江湖里又度过了一段快乐的时光。',/剑网三|剑网3|剑侠情缘三/,'<path d="m24 72 48-50 8-2-2 9-48 49m-16-8 18 18m-14-3-7 7m49-55 7 7 M20 26q12-13 24 0t24 0M12 45q14-9 23 0m38 13q10-8 17 0 M44 83q15-7 31 0"/>'],
 qin:['弹古琴','#74638e','在安静的日子里，留下几缕琴声。',/弹古琴|古琴练习|练琴/,'<path d="M10 47Q25 39 42 44l37-5 12 11-4 14-50 1Q22 71 10 61Z M16 49 83 46M16 53l70-3M16 57l70-3M16 61l67-3 M40 13v18q-11-2-10 6 2 6 10 1 4-2 4-7V17l13-3v12q-9-2-10 5 1 6 10 2 4-2 4-7V9Z"/>']
};
const cityInk={'维也纳':'#9e6370','上海':'#a47749','苏州':'#64857c','南浔':'#657d9b','杭州':'#658254','丽江':'#aa7954','大理':'#5e8394','昆明':'#92729c'};
let bookPage=0,bookSignature='';
function memories(){return S.memories??={}}
function unlockMemory(key,ids,minute=S.minute){if(!memoryStamps[key]||memories()[key])return false;memories()[key]={minute,participants:[...new Set(ids||[])]};if(minute===S.minute)log('香香城堡收藏了回忆印章：「'+memoryStamps[key][0]+'」。','milestone');else if(Number.isFinite(minute)){importantDiary().unshift({minute,text:'香香城堡收藏了回忆印章：「'+memoryStamps[key][0]+'」。',kind:'milestone'});S.importantDiary=S.importantDiary.slice(0,300)}return true}
function isMemoryTitle(t){return Object.values(memoryStamps).some(m=>m[3].test(t))}

function autonomousMilestones(h){
 if(S.minute%60!==0||h<9||h>=22)return;
 let day=Math.floor(S.minute/1440),a=doctoratePig(),b=couple().find(p=>p.id!==a?.id);if(!a||!b)return;
 // Old completed stories and pending/active plans must not trigger a duplicate.
 let available=(key)=>!memories()[key]&&!S.events.some(e=>e.status!=='cancelled'&&memoryStamps[key][3].test(e.title))&&!activityQueue().some(q=>q.status==='pending'&&memoryStamps[key][3].test(q.title));
 if(day>=14&&available('doctorate')&&a.skill>=60&&a.location==='castle'&&!eventOf(a)&&a.energy>=35&&h>=17&&Math.random()<.15){
  let ids=[a.id];if(b.location==='castle'&&!eventOf(b))ids.push(b.id);
  let e=eventStart(a,'香香猪取得博士学位',{kind:'local',place:'castle',stages:['收到博士学位授予的好消息'],duration:60,award:'博士学位纪念',participants:ids},true);
  if(e){log('今天是值得珍藏的日子：'+a.name+'取得博士学位，香香城堡迎来新的篇章。','milestone');unlockMemory('doctorate',[a.id]);memories().doctorate.owner=a.id;memories().doctorate.celebrants=ids.filter(id=>id!==a.id)}return
 }
 if(day>=3&&available('dabai')&&Math.random()<.07){
  let lead=[a,b].find(p=>p.location==='park'&&!eventOf(p)&&p.energy>=30);if(!lead)return;
  let e=eventStart(lead,'偶遇大白',{kind:'local',place:'park',stages:['偶遇大白，开心地聊了起来'],duration:30,award:'意外的相遇',participants:[lead.id]},true);
  if(e){log(lead.name+'在散步时意外遇见了大白！','milestone');unlockMemory('dabai',[lead.id])}
 }
}

function memoryFromEvent(e){if(e.status!=='done')return;for(let [k,m] of Object.entries(memoryStamps))if(m[3].test(e.title)){let ids=k==='doctorate'?[doctoratePig()?.id].filter(Boolean):e.participants||[e.person];unlockMemory(k,ids,e.completed??null);if(k==='doctorate')normalizeDoctorateMemory()}}
function restoreMemories(){normalizeDoctorateMemory();for(let e of S.events){memoryFromEvent(e);if(e.kind==='travel'&&travelCities(e).includes('丽江')&&hasStamp(e,'丽江','baisha'))unlockMemory('mural',e.participants||[e.person],e.stampTimes?.['丽江:baisha']??null)}}

const stampSketches={
 heart:'<path d="M50 82Q10 59 15 35Q20 15 39 25L50 37 61 25Q80 15 85 35Q90 59 50 82Z M16 15l5 6m63-6-5 6 M50 8v10"/>',
 hands:'<path d="M12 49 32 30 49 40 62 32 88 51 72 74 61 78 54 70 44 76 34 68 25 65Z M32 30l-9-8-14 18 4 9m75 2 5-9-15-20-16 10 M49 40l-11 13q-4 8 5 8l14-10 15 12m-20-1 9 10m-18-4 7 7"/>',
 home:'<path d="M10 43 50 13 90 43 M20 38v46h60V38 M42 84V59h16v25 M29 48h12v13H29Zm31 0h12v13H60Z M13 86h74"/><path d="M65 24V15h11v17"/>',
 cat:'<path d="M22 37 18 14 42 29Q50 26 58 29L82 14 78 37Q95 58 76 75Q50 92 24 75 5 58 22 37Z M35 53q4-5 8 0m14 0q4-5 8 0 M46 60h8l-4 4Z M50 64v6 M25 62l-12-3m12 9-12 4m62-10 12-3m-12 9 12 4"/>',
 spark:'<path d="M50 10 58 39 87 50 58 60 50 89 42 60 13 50 42 39Z M20 13v15m-7-7h14 M81 73v14m-7-7h14"/>',
 compass:'<circle cx="50" cy="50" r="34"/><path d="M50 10v8m0 64v8M10 50h8m64 0h8 M35 65l9-21 21-9-9 21Z M44 44l12 12"/>',
 chat:'<path d="M12 20h52q11 0 11 12v23q0 12-11 12H38L20 80l5-13H12Q5 67 5 55V32q0-12 7-12Z M77 41h9q9 0 9 10v20q0 8-9 8h-6l3 10-16-10H54 M23 43h1m16 0h1m16 0h1" stroke-width="3.5"/>',
 train:'<rect x="24" y="14" width="52" height="60" rx="12"/><rect x="31" y="23" width="38" height="24" rx="3"/><circle cx="38" cy="61" r="4"/><circle cx="62" cy="61" r="4"/><path d="M35 74 22 90m43-16 13 16M29 81h42M50 23v24"/>',
 book:'<path d="M10 23q20-7 40 6 20-13 40-6v57q-20-7-40 6-20-13-40-6Z M50 29v57 M19 39q12-3 23 3m-23 9q12-3 23 3m-23 9q12-3 23 3m16-24q12-6 23-3m-23 15q12-6 23-3m-23 15q12-6 23-3"/>',
 music:'<path d="M35 21v47q-10-4-17 2-7 8 3 13 13 3 20-8V34l34-9v34q-9-4-17 2-7 8 3 13 13 3 20-8V12Z"/>',
 cup:'<path d="M19 37h58v23q-2 20-29 20T19 60Z M77 43h7q18 0 9 15-6 9-19 7 M13 85h74 M32 28q-8-9 1-17m18 17q-8-9 1-17m18 17q-8-9 1-17"/>',
 meal:'<circle cx="50" cy="50" r="27"/><circle cx="50" cy="50" r="19"/><path d="M12 17v31m-5-31v18q5 9 10 0V17m-5 31v34M88 18Q74 29 82 48h6v34Z"/>',
 plant:'<path d="M33 59h34l-5 25H38Z M29 59h42 M50 59V27 M50 44Q14 44 20 19 48 18 50 44ZM50 36Q56 10 81 12 85 37 50 36Z"/>',
 cinema:'<rect x="15" y="35" width="70" height="46" rx="3"/><path d="M15 35 10 20 78 8 83 23 15 35Z M25 17l10 12m9-15 10 12m9-15 10 12M42 47l22 13-22 13Z"/>',
 shopping:'<path d="M19 35h62l6 50H13Z M35 35V24Q35 10 50 10t15 14v11 M32 55q18 15 36 0"/>',
 gift:'<path d="M15 39h70v15H15Z M21 54h58v30H21Z M50 39v45 M50 39Q17 38 27 22 38 10 50 39ZM50 39Q83 38 73 22 62 10 50 39Z"/>',
 toy:'<circle cx="50" cy="36" r="20"/><circle cx="33" cy="18" r="9"/><circle cx="67" cy="18" r="9"/><path d="M34 55Q12 76 25 85l12-4h26l12 4q13-9-9-30 M41 35h1m16 0h1m-12 8h6"/>'
};
function awardSketch(a){
 let t=a.title||'',style;
 if(t.startsWith('最熟悉的')){
  let kind=Object.keys(furniture).find(k=>t==='最熟悉的'+furniture[k][0]);if(kind)return {ink:'#9b795c',shape:1,art:furnitureDrawing(kind)};
 }
 let rules=[
 [/温柔的哄哄|重新靠近|双向奔赴/,'heart','#b06976',0],
 [/心有灵犀|友谊|同行的相遇/,'hands','#78947b',1],
 [/特别的相遇|相遇/,'chat','#a98259',1],
 [/城堡小管家/,'cat','#9c8876',0],
 [/新的家/,'home','#9d795c',2],
 [/探索达人|旅行|旅程|学会|ISSID/,'compass','#648895',0],
 [/生活小惊喜/,'spark','#bf9858',3],
 [/古琴|音乐/,'music','#85729c',1],
 [/学习|研究|读书/,'book','#778b77',2],
 [/咖啡|喝茶/,'cup','#9d765c',1],
 [/吃饭|做饭|料理|美食/,'meal','#ab8259',0],
 [/电影/,'cinema','#82728e',3],
 [/购物|商店/,'shopping','#a68b61',2],
 [/玩耍|玩具/,'toy','#b0816f',1],
 [/散步|花园/,'plant','#789375',2],
 [/送礼|礼物/,'gift','#a67876',1]];
 style=rules.find(r=>r[0].test(t));
 if(style)return {ink:style[2],shape:style[3],icon:stampSketches[style[1]]};
 let keys=['spark','gift','chat','plant','book','compass','heart','home'],hash=Array.from(t).reduce((n,c)=>(Math.imul(n,31)+c.codePointAt(0))>>>0,0);
 return {ink:['#94755e','#8d7896','#6e8d81','#b18459'][hash%4],shape:hash%4,icon:stampSketches[keys[(hash>>>3)%keys.length]]}
}
function doctoratePig(){return S.characters.find(c=>isFamily(c)&&c.familyRole==='pig'&&c.kind==='pig1')||S.characters.find(c=>isFamily(c)&&c.name==='香香猪')||couple()[0]}
function normalizeDoctorateMemory(){
 let m=memories().doctorate,p=doctoratePig();if(!m||!p)return;
 let e=S.events.find(e=>e.status==='done'&&memoryStamps.doctorate[3].test(e.title));
 let all=e?.participants||m.participants||[];
 m.celebrants=[...new Set([...(m.celebrants||[]),...all])].filter(id=>id!==p.id);
 m.owner=p.id;m.participants=[p.id];
}

const destinationEngravings={"维也纳":{"hall":"M9 43 50 17 91 43H9ZM18 47v32m21-32v32m22-32v32m21-32v32M9 82h82M34 13h32","poster":"M18 15h64v59H18ZM26 26h48M26 36h20v25H26Zm29 0h18m-18 9h18m-18 9h18M31 74l-8 16m46-16 8 16","cafe":"M18 34h54v25q0 23-27 23T18 59ZM72 39h8q16 0 9 14-5 10-17 10M10 86h80M32 27q-7-8 0-17m15 17q-7-8 0-17m15 17q-7-8 0-17","palace":"M6 43h88v38H6ZM7 43l12-15h18l13-14 13 14h18l13 15M24 50v16m13-16v16m26-16v16m13-16v16M44 81V59h12v22","park":"M7 77q22-9 43 0t43 0M50 72V38M50 38Q20 25 38 10q14-7 22 9 20 3 16 20-7 15-26-1M13 58h21v11H13Zm3 11v10m15-10v10","inn":"M14 39 50 13 86 39V82H14ZM9 40h82M23 49h18v17H23Zm36 0h18v17H59ZM43 82V60h14v22"},"上海":{"nanjing":"M13 27h74v55H13ZM8 27h84M15 42h70M15 53h70M22 53v29m28-29v29m28-29v29M30 13h40v14H30M39 19h22","yuyuan":"M8 50 50 16 92 50 50 39ZM19 47v25m62-25v25M28 72q22-33 44 0M10 83q20-8 40 0t40 0","bund":"M13 78V45h21v33M9 45 24 32 38 45M45 78V28h13v50M51 28V10M51 22a8 8 0 1 0 0 16a8 8 0 1 0 0-16M51 48a12 12 0 1 0 0 24a12 12 0 1 0 0-24M71 78V37h14v41M5 87q23-6 45 0t45 0","wukang":"M9 83 20 41 50 15 80 41 91 83ZM20 41h60M30 42v41m20-57v57m20-41v41M17 56h66M13 70h74","food":"M12 52h76q-8 29-38 29T12 52ZM22 49q-5-12 7-16 9-15 21-5 16-10 23 4 11 4 6 17M31 17l10 13m13-18-1 14m13-7-5 11M19 87h62","inn":"M17 29h66v55H17ZM11 29h78M30 12h40v17H30ZM28 40h14v13H28Zm30 0h14v13H58ZM28 62h14v13H28Zm30 0h14v13H58Z"},"苏州":{"garden":"M10 54 46 25 82 54 46 43ZM25 50v26m42-26v26M7 85q18-7 35 0t40 0M10 71Q33 48 56 71M75 20q12-10 16 3M83 15v37","pingjiang":"M8 43 27 25 46 43H8Zm46 0 19-18 19 18H54ZM13 43v28h27V43m20 0v28h27V43M48 46l-8 39m12-39 8 39M6 85h88","museum":"M7 43 25 22 42 43 62 17 92 43V79H7ZM14 47h73M20 56h18v15H20Zm42 0h18v15H62ZM43 79V55h14v24","hills":"M21 86h59M38 83l7-56h18l5 56M30 69l26-15 23 15H30Zm5-17 21-14 19 14H35Zm5-17 16-12 14 12H40ZM55 23V9","shantang":"M9 42 27 24 45 42 27 34ZM55 42 73 24 91 42 73 34ZM14 43v23h26V43m20 0v23h26V43M9 78q41-45 82 0M9 85h82M47 24v17m-4-10h8","inn":"M12 41 50 15 88 41 50 32ZM19 41v41h62V41M43 82V57h14v25M30 43v14m40-14v14M25 54h10m30 0h10"},"南浔":{"baijian":"M8 43 22 28 36 43 50 28 64 43 78 28 92 43V69H8ZM18 48v21m19-21v21m27-21v21m19-21v21M4 79q23-6 46 0t46 0M4 89q23-6 46 0t46 0","xiaolian":"M16 78q3-29 29-32 24-5 38 24M49 46V21m0 17Q25 9 19 29q13 18 30 9M49 36q12-24 31-16-2 24-31 16M31 78q14-23 30 0","library":"M12 39 50 13 88 39 50 31ZM18 39v45h64V39M28 49h13v27H28Zm31 0h13v27H59ZM43 49h14v35M31 54v17m35-17v17","river":"M7 70Q50 10 93 70L93 83H75Q50 46 25 83H7ZM11 62Q50 7 89 62M5 91q22-5 45 0t45 0","digang":"M9 77V43l19-15 19 15v34m6 0V33l20-16 20 16v44M22 55h12v22H22Zm45-13h12v16H67ZM6 85q24-8 44 0t44 0","inn":"M12 38 50 16 88 38 50 31ZM18 38v43h64V38M28 50h16v13H28Zm28 0h16v13H56ZM44 81V61h12v20M21 40v16m58-16v16"},"杭州":{"westlake":"M6 67q22-9 44 0t44 0M6 83q22-9 44 0t44 0M18 52q32-39 64 0M21 52h58M35 67l15-19v19ZM29 68h35l-6 7H36","street":"M8 35 50 13 92 35 50 28ZM14 35v49h72V35M22 45h56v13H22ZM30 62v22m20-22v22m20-22v22M12 89h76","hubin":"M10 70q20-7 40 0t40 0M10 83q20-7 40 0t40 0M50 66V12M50 12q12 15 0 30-12-15 0-30ZM24 23q20 8 26 21m26-21q-20 8-26 21","hupao":"M9 75Q31 35 50 75 71 36 91 75M8 88q21-9 42 0t42 0M50 10q-19 26 0 35 19-9 0-35ZM16 45V23m68 22V23","longjing":"M8 82q21-15 42 0t42 0M8 67q21-15 42 0t42 0M8 52q21-15 42 0t42 0M50 52V18M50 35Q17 35 24 12 49 14 50 35ZM50 31Q58 8 80 13 82 35 50 31Z","inn":"M13 43 50 18 87 43 50 35ZM20 43v39h60V43M31 54h14v14H31Zm24 0h14v14H55ZM43 82V62h14v20"},"丽江":{"oldtown":"M10 40 50 12 90 40 50 31ZM19 40v43h62V40M26 48h48M31 53h14v17H31Zm24 0h14v17H55ZM45 83V67h10v16","shuhe":"M7 77q43-57 86 0M7 83h86M18 68Q50 32 82 68M11 30l16-13 16 13H11Zm3 0v20h26V30m35-15v33m-12-20 12-16 12 16","baisha":"M15 81V30Q50 6 85 30v51ZM22 33q28-20 56 0v41H22ZM39 42a11 11 0 1 0 22 0a11 11 0 1 0-22 0M32 70l18-19 18 19","snow":"M5 85 35 33 47 53 70 10 95 85ZM57 35l13-25 15 31-15-7-7 7ZM24 50l11-17 12 20-12-6-7 5","market":"M13 29h74l9 18H4ZM13 47v36h74V47M24 47v36m52-36v36M22 66h56M38 58q12-13 24 0v8H38ZM24 29l-5 18m20-18-2 18m24-18 2 18m16-18 5 18","inn":"M11 38 50 14 89 38 50 30ZM18 38v45h64V38M30 49h14v13H30Zm26 0h14v13H56ZM40 83V67h20v16M18 43h64"},"大理":{"oldtown":"M10 43 50 12 90 43 50 35ZM18 43h64v41H18ZM30 84V63q20-23 40 0v21M26 49h48","erhai":"M5 65q22-8 45 0t45 0M5 83q22-8 45 0t45 0M22 59l30-33v33ZM55 37l17 22H55M18 60h61l-9 12H30ZM13 31l12-12 11 12","xizhou":"M10 36 50 14 90 36 50 29ZM18 37v47h64V37M23 45h54M29 52h15v18H29Zm27 0h15v18H56ZM44 84V63h12v21","shuanglang":"M8 78q20-8 42 0t42 0M13 45 37 22 61 45 37 36ZM19 45v24h36V45M65 66l12-20v20h-12M60 68h28l-6 7H67","cangshan":"M5 83 27 35 42 57 61 20 95 83ZM17 54l10-19 15 22-15-7-6 8M51 39l10-19 15 28-15-8-6 6M5 90h90","inn":"M12 40 50 12 88 40 50 33ZM18 40v44h64V40M25 46h50M25 51h50M31 60h14v13H31Zm24 0h14v13H55ZM44 84V65h12v19"},"昆明":{"cuihu":"M7 69q21-9 43 0t43 0M7 87q21-9 43 0t43 0M18 51q32-34 64 0M21 51h58M23 33q-9-18-17-7m55 0q10-13 18-3m-2 16q11-12 17-3","village":"M6 45 24 17 42 45H6Zm45 0 21-28 22 28H51ZM12 45v38h24V45m21 0v38h30V45M22 61v22m49-22v22","dianchi":"M7 66q21-8 43 0t43 0M7 82q21-8 43 0t43 0M5 50 26 27 48 50M48 50l20-30 27 30M30 13q10-8 20 0m15-4q8-6 15 0","oldstreet":"M7 30h86v55H7ZM10 46h80M14 55v30m22-30v30m28-30v30m22-30v30M25 15h50v15H25ZM33 21h34","food":"M13 56h74q-9 26-37 26T13 56ZM22 52q13-20 28 0 16-20 28 0M38 14l13 36m16-36-8 36M10 88h80","inn":"M12 36 50 14 88 36H12ZM18 36v47h64V36M27 46h17v16H27Zm29 0h17v16H56ZM40 83V66h20v17"}};

function destinationStamp(city,id,name,kind,i){let line=destinationEngravings[city]?.[id];return line?{icon:'<path d="'+line+'"/>',ink:cityInk[city]||'#9a8064',shape:(i+Object.keys(destinationEngravings).indexOf(city))%6}:awardSketch({title:name+' · '+city})}
function stampFrame(shape){return [
 '<circle cx="60" cy="60" r="51"/><circle cx="60" cy="60" r="45" stroke-width="1.2"/>',
 '<ellipse cx="60" cy="60" rx="54" ry="47"/><ellipse cx="60" cy="60" rx="48" ry="41" stroke-width="1.2"/>',
 '<path d="M13 105V43Q13 9 60 9T107 43v62Z M19 99V43Q19 15 60 15T101 43v56Z"/>',
 '<path d="M60 7 108 25v51Q99 99 60 113 21 99 12 76V25Z M60 14 101 30v44Q92 94 60 106 28 94 19 74V30Z"/>',
 '<rect x="9" y="16" width="102" height="88" rx="15"/><rect x="15" y="22" width="90" height="76" rx="11" stroke-width="1.2"/>',
 '<path d="M60 8 105 34v52l-45 26L15 86V34ZM60 15 99 37v46L60 105 21 83V37Z"/>'
 ][shape%6||0]}

function bookChapters(){
 normalizeDoctorateMemory();
 let pages=[{key:'memories',title:'生活里的小故事',subtitle:'把日子过成故事',items:Object.entries(memoryStamps).map(([key,m],i)=>({key:'memory:'+key,name:m[0],ink:m[1],shape:key==='qin'?4:i%6,icon:m[4],unlocked:!!memories()[key],record:memories()[key],caption:m[2]}))}];
 for(let e of S.events.filter(e=>e.kind==='travel').slice().reverse())for(let city of travelCities(e)){
 let items=archiveSpots(city).filter(s=>s[0]!=='inn'||hasStamp(e,city,s[0])).map((s,i)=>({key:'trip:'+e.id+':'+city+':'+s[0],name:s[1],...destinationStamp(city,s[0],s[1],s[4],i),unlocked:hasStamp(e,city,s[0]),record:{minute:e.stampTimes?.[city+':'+s[0]]??null,participants:e.participants||[e.person]},caption:'在'+city+'的旅途中到访'+s[1]+'，收藏了这段旅行回忆。'}));
 pages.push({key:e.id+':'+city,title:city+' · 旅行小记',subtitle:e.title,event:e,city,items})}
 let grouped=new Map();
 for(let a of S.awards.slice().reverse()){if(isMemoryTitle(a.title))continue;let old=grouped.get(a.title);if(old){if(!old.record.participants.includes(a.person))old.record.participants.push(a.person);continue}
 grouped.set(a.title,{key:'award:'+a.title,name:a.title,...awardSketch(a),unlocked:true,record:{minute:a.minute,participants:[a.person]},caption:a.desc})}
 let all=[...grouped.values()];for(let i=0;i<all.length;i+=6)pages.push({key:'ordinary:'+i,title:'日常收藏',subtitle:'生活中的小小积累',items:all.slice(i,i+6)});return pages
}
function stampArt(s){
 let frame=stampFrame(s.shape||0);
 if(!s.unlocked)return '<div class="book-seal empty-seal"><svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 4">'+frame+'</g><text x="60" y="75" text-anchor="middle" font-size="36" fill="currentColor">?</text></svg></div>';
 return '<div class="book-seal ink-seal" style="--stamp-ink:'+s.ink+'"><svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+frame+(s.icon?'<g transform="translate(24 20) scale(.72)" stroke-width="3.2">'+s.icon+'</g>':'')+'</g><g fill="currentColor" opacity=".85"><circle cx="23" cy="30" r="1.1"/><circle cx="97" cy="89" r="1.2"/><text x="60" y="103" font-size="7" font-weight="700" text-anchor="middle" letter-spacing="1">'+(s.art?'HOME':'MEMORY')+'</text></g></svg>'+(s.art?'<div class="seal-landmark">'+s.art+'</div>':'')+'</div>'
}
function bookSlot(s,i){return s.unlocked?'<button class="book-stamp unlocked" data-stamp="'+esc(s.key)+'" style="--tilt:'+([-5,3,-2,5,-3,2][i%6])+'deg" aria-label="'+esc(s.name)+'，查看回忆">'+stampArt(s)+'<b>'+esc(s.name)+'</b><small>已收藏</small></button>':'<div class="book-stamp locked" aria-label="未解锁印章">'+stampArt(s)+'<b>？？？</b><small>待解锁</small></div>'}
function renderBook(){
 clearMapSprites();let m=$('#map'),pages=bookChapters();bookPage=Math.max(0,Math.min(bookPage,pages.length-1));let page=pages[bookPage],count=page.items.filter(s=>s.unlocked).length,total=pages.reduce((a,p)=>a+p.items.filter(s=>s.unlocked).length,0),sig=page.key+'|'+page.items.map(s=>s.key+':'+s.unlocked).join('|')+'|'+pages.length+'|'+total;
 $('#sceneTitle').textContent='香香城堡 · 回忆盖章册';$('#focus').textContent='已收藏 '+total+' 枚 · 第 '+(bookPage+1)+' / '+pages.length+' 章';$('#home').disabled=false;
 if(m.classList.contains('memory-book')&&bookSignature===sig)return;
 bookSignature=sig;m.className='map memory-book';for(let k of ['season','weather','period'])delete m.dataset[k];
 let half=Math.ceil(page.items.length/2);
 m.innerHTML='<div class="book-volume"><div class="book-topline"><span>XIANGXIANG CASTLE</span><span>MEMORY BOOK</span></div><div class="book-spread"><section class="book-leaf left-leaf"><div class="book-heading"><small>CHAPTER '+String(bookPage+1).padStart(2,'0')+'</small><h3>'+esc(page.title)+'</h3><p>'+esc(page.subtitle)+'</p></div><div class="book-stamp-grid">'+page.items.slice(0,half).map(bookSlot).join('')+'</div></section><section class="book-leaf right-leaf"><div class="book-heading"><small>COLLECTED MEMORIES</small><h3>'+count+' / '+page.items.length+' 枚</h3><p>每个小故事，都值得珍藏。</p></div><div class="book-stamp-grid">'+page.items.slice(half).map((s,i)=>bookSlot(s,i+half)).join('')+'</div><div class="book-doodle"><img src="assets/pig1.svg" alt=""><img src="assets/pig2.svg" alt=""><img src="assets/cat.svg" alt=""></div></section></div><div class="book-controls"><button data-book-page="'+(bookPage-1)+'" '+(bookPage===0?'disabled':'')+'>‹ 上一章</button><small>'+(bookPage+1)+' / '+pages.length+'</small><button data-book-page="'+(bookPage+1)+'" '+(bookPage===pages.length-1?'disabled':'')+'>下一章 ›</button></div></div>'
}
function showStamp(key){let s=bookChapters().flatMap(p=>p.items).find(s=>s.key===key&&s.unlocked);if(!s)return;let names=(s.record?.participants||[]).map(id=>S.characters.find(c=>c.id===id)?.name).filter(Boolean),celebrants=(s.record?.celebrants||[]).map(id=>S.characters.find(c=>c.id===id)?.name).filter(Boolean),who=s.key==='memory:doctorate'?'<p>学位获得者：'+esc(names[0]||'香香猪')+'</p>'+(celebrants.length?'<p class="muted">陪伴庆祝：'+esc(celebrants.join('、'))+'</p>':''):names.length?'<p class="muted">参与角色：'+esc(names.join('、'))+'</p>':'';openDialog('<div class="stamp-detail">'+stampArt(s)+'<h2>'+esc(s.name)+'</h2><p>'+esc(s.caption)+'</p><p class="muted">'+(s.record?.minute!=null?'游戏记录：'+time(s.record.minute):'旧回忆 · 具体时间未记录')+'</p>'+who+'</div><button id="closeStamp">合上回忆</button>');$('#closeStamp').onclick=()=>$('#dialog').close()}
function awards(){let pages=bookChapters(),total=pages.reduce((n,p)=>n+p.items.filter(s=>s.unlocked).length,0),max=pages.reduce((n,p)=>n+p.items.length,0);return head('回忆盖章册','<span class="tag">'+total+' / '+max+'</span>')+'<div class="card book-summary"><b>香香城堡的回忆</b><p class="muted">点击上方已盖印章查看回忆。特殊故事只收藏1次；普通家具使用、重复日常活动累计66次才获得印章。</p></div>'+head('章节目录')+pages.map((p,i)=>'<div class="card book-index"><button data-book-page="'+i+'" class="'+(i===bookPage?'active':'')+'"><b>'+esc(p.title)+'</b><small>'+p.items.filter(s=>s.unlocked).length+' / '+p.items.length+' 枚</small></button>'+(p.event?'<button data-archive="'+esc(p.event.id)+'" data-city="'+esc(p.city)+'">旅行地图</button>':'')+'</div>').join('')}
function showArchive(id,city){let e=S.events.find(x=>x.id===id&&x.kind==='travel');if(!e||!travelCities(e).includes(city))return;let spots=archiveSpots(city);let map='<div class="map archive-map'+(cityWorlds[city]?' city-world city-'+cityWorlds[city].id:'')+'">'+mapBackdrop(city,true)+spots.map(([id,name,x,y,k])=>'<div class="place archive-place '+(hasStamp(e,city,id)?'archived-visited':'')+'" style="left:'+x+'%;top:'+y+'%">'+landmark(city,id,k)+'<span>'+esc(name)+(hasStamp(e,city,id)?' ✓':'')+'</span></div>').join('')+'</div>';openDialog('<h2>'+esc(city)+' · 旅行地图</h2><p class="muted">纪念地图 · ✓ 表示已经盖章。仅查看，不改变居民位置。</p>'+map+'<div class="actions">'+(e.status==='active'&&eventCity(e)===city?'<button class="primary" data-travel-view="'+esc(e.id)+'">查看实时旅行</button>':'')+'<button id="archiveClose">关闭</button></div>');$('#archiveClose').onclick=()=>$('#dialog').close()}
function viewTrip(id){let e=S.events.find(x=>x.id===id&&x.status==='active');let p=e&&eventMembers(e)[0];if(!p)return notify('这段旅行已经结束，请在盖章册查看。');if($('#dialog').open)$('#dialog').close();tab='life';view='follow';S.selected=p.id;moving=false;save();render()}
function travelNav(){let active=S.events.filter(e=>e.status==='active'&&e.kind==='travel'),root=$('#travelNav'),sc=scene();if(!root)return;root.innerHTML='<button data-view-home="1" class="'+(tab!=='room'&&!sc.residential&&!sc.campus&&!sc.travel?'active':'')+'">社区地图</button>'+Object.keys(CAMPUSES).map(k=>'<button data-view-campus="'+k+'" class="'+(tab!=='room'&&sc.campus===k?'active':'')+'">'+CAMPUSES[k].name+'</button>').join('')+Object.keys(HOME_CITIES).map(city=>'<button data-view-city="'+city+'" class="'+(tab!=='room'&&sc.residential&&sc.city===city?'active':'')+'">'+city+'生活地图</button>').join('')+active.map(e=>'<button class="'+(view==='follow'&&eventOf(sel())===e&&tab!=='room'?'active':'')+'" data-travel-view="'+esc(e.id)+'">'+esc(eventCity(e))+' · 第'+(e.stage+1)+'天</button>').join('')+'<button data-tab="awards">盖章册 '+bookChapters().reduce((n,p)=>n+p.items.filter(s=>s.unlocked).length,0)+'</button>'}

function settings(){return head('城堡设置','<button data-act="guide">游戏说明</button>')+'<div class="card"><b>时间与存档</b><p class="muted">1× 每5秒推进10分钟；关闭页面后，重新打开时最多补算1天模拟时间。暂停时不补算。存档仅保存在当前浏览器。</p><div class="actions"><button data-act="export">导出存档</button><button data-act="import">导入存档</button><button data-act="reset">重置城堡</button></div><input type="file" id="importFile" accept=".json,application/json" hidden></div><div class="card"><b>可选 AI 故事代理</b><p class="muted">填写你自己部署的 HTTPS 代理地址（支持跨域 POST，返回 JSON：stages 字符串数组、award 字符串）。点击 AI 扩写时仅发送事件标题及类别。不要在 GitHub 或游戏内填写 API 密钥。无代理时使用本地生成器。</p><label>代理地址<input id="endpoint" type="url" value="'+esc(S.endpoint)+'" placeholder="https://你的服务/event"></label><button data-act="saveEndpoint">保存设置</button></div>'}

const furniturePrices={bed:85,sofa:65,desk:45,kitchen:90,plant:15,tv:80,bath:75,toy:12,table:45,shelf:35,catbed:24,coffee:55};
for(let [k,p] of Object.entries(premium))furniturePrices[k]=p[2];
function rotatingStock(){let keys=Object.keys(premium),week=Math.floor(S.minute/10080),start=(week*3)%keys.length;return Array.from({length:6},(_,i)=>keys[(start+i)%keys.length])}
const giftCatalog={flowers:['小花束','💐',12,9,5],fish:['鱼料理','🐟',16,8,5,'food'],cake:['小蛋糕','🍰',12,8,5,'food'],tea:['茉莉花茶','🍵',10,7,4,'food'],postcard:['旅行明信片','💌',6,6,4],book:['精装小书','📖',18,9,5],plush:['毛绒玩偶','🧸',22,10,6,'toy'],greenery:['小盆栽','🪴',18,9,5,'plant']};
function shopState(){let d=S.shop??={};if(!Array.isArray(d.storage))d.storage=[];if(!Array.isArray(d.gifts))d.gifts=[];return d}
function shopBuyers(){return S.characters.filter(c=>!isFriend(c))}
function shopPerson(id){return S.characters.find(c=>c.id===id)}
function shopName(id){return shopPerson(id)?.name||'家中原有物品'}
function ownedFurniture(type,buyer,extra={}){return {id:uid(),type,freq:60,love:75,uses:0,boughtBy:buyer.id,acquired:S.minute,...extra}}
function buyFurniture(buyer,type){let price=furniturePrices[type];if(!buyer||isFriend(buyer)||!Number.isFinite(price)||!furniture[type])return {ok:false,error:'无法购买该物品。'};if(premium[type]&&!rotatingStock().includes(type))return {ok:false,error:'本期暂未上架。'};if(buyer.coins<price)return {ok:false,error:'城堡币不足。'};let f=ownedFurniture(type,buyer);buyer.coins-=price;shopState().storage.push(f);log(buyer.name+'购买了'+furniture[type][0]+'，花费'+price+'枚城堡币。','purchase');return {ok:true,f}}
function placeOwnedFurniture(id,cell){if(!Number.isInteger(cell)||cell<0||cell>=20||!Array.isArray(S.sharedHome)||S.sharedHome.some(f=>f.cell===cell))return {ok:false,error:'请选择空余摆放点。'};let d=shopState(),i=d.storage.findIndex(f=>f.id===id&&furniture[f.type]);if(i<0)return {ok:false,error:'仓库中没有这件物品。'};let f=d.storage.splice(i,1)[0];f.cell=cell;S.sharedHome.push(f);for(let p of S.characters.filter(isFamily))pref(p,f);log('香香城堡添置了新的'+furniture[f.type][0]+'。','purchase');return {ok:true,f}}
function storeOwnedFurniture(f){if(!f||['bed','catbed'].includes(f.type)&&S.sharedHome.filter(x=>x.type===f.type).length<=1)return false;let i=S.sharedHome.indexOf(f);if(i<0)return false;S.sharedHome.splice(i,1);delete f.cell;shopState().storage.push(f);log('将'+furniture[f.type][0]+'收回仓库。');return true}
function sendGift(sender,receiver,key,note=''){let item=giftCatalog[key];if(!item||!sender||!receiver||sender.id===receiver.id||isFriend(sender))return {ok:false,error:'请选择不同的赠送者和收礼者。'};if(sender.coins<item[2])return {ok:false,error:'城堡币不足。'};let favorite=key==='fish'&&isMoli(receiver),d=shopState();sender.coins-=item[2];receiver.mood=clamp(receiver.mood+item[3]+(favorite?7:0));sender.mood=clamp(sender.mood+2);if(item[5]==='food')receiver.hunger=clamp(receiver.hunger+15);relation(sender,receiver,item[4]+(favorite?3:0));let entry={id:uid(),from:sender.id,to:receiver.id,key,price:item[2],minute:S.minute,note:String(note).trim().slice(0,80)};if(furniture[item[5]]&&isFamily(receiver)){let f=ownedFurniture(item[5],sender,{giftFrom:sender.id,giftTo:receiver.id});d.storage.push(f);entry.furnitureId=f.id}d.gifts.unshift(entry);log(sender.name+'送给'+receiver.name+'一份'+item[0]+'。'+(favorite?receiver.name+'特别喜欢这份鱼料理！':'')+(whiteAway(receiver)?'礼物寄到了'+receiver.home+'。':''),'gift');return {ok:true,entry}}
function shopOptions(people,selected){return people.map(c=>'<option value="'+esc(c.id)+'" '+(c.id===selected?'selected':'')+'>'+esc(c.name)+' · '+Math.floor(c.coins)+'枚</option>').join('')}
function chooseBuyer(type){let item=furniture[type],price=furniturePrices[type];if(!item||!price)return;let buyers=shopBuyers(),lead=buyers.find(c=>c.id===sel().id)||buyers[0];openDialog('<h2>购买'+esc(item[0])+'</h2><div class="shop-art">'+furnitureDrawing(type)+'</div><p>购买后放入香香城堡公共仓库。</p><form id="purchaseForm"><label>由谁购买<select id="purchaseBuyer">'+shopOptions(buyers,lead?.id)+'</select></label><button class="primary" type="submit">确认购买 · '+price+'枚</button></form>');$('#purchaseForm').onsubmit=ev=>{ev.preventDefault();let r=buyFurniture(shopPerson($('#purchaseBuyer').value),type);if(!r.ok)return notify(r.error);$('#dialog').close();save();render();notify('已购买，可前往公共仓库布置。')}}
function chooseGift(toId){let buyers=shopBuyers(),sender=buyers.find(c=>c.id===sel().id&&c.id!==toId)||buyers.find(c=>c.id!==toId),recipient=S.characters.find(c=>c.id===toId&&c.id!==sender?.id)||S.characters.find(c=>c.id!==sender?.id);if(!sender||!recipient)return notify('至少需要2位角色才能送礼。');openDialog('<h2>送一份小小的心意</h2><form id="giftForm"><label>赠送者<select id="giftSender">'+shopOptions(buyers,sender.id)+'</select></label><label>收礼者<select id="giftRecipient">'+shopOptions(S.characters.filter(c=>c.id!==sender.id),recipient.id)+'</select></label><label>选择礼物<select id="giftItem">'+Object.entries(giftCatalog).map(([k,g])=>'<option value="'+k+'">'+g[1]+' '+esc(g[0])+' · '+g[2]+'枚</option>').join('')+'</select></label><label>附上一句话（可选）<input id="giftNote" maxlength="80" placeholder="送你一个小小的惊喜"></label><button class="primary" type="submit">购买并送出礼物</button></form>');$('#giftSender').onchange=()=>{let id=$('#giftRecipient').value;$('#giftRecipient').innerHTML=shopOptions(S.characters.filter(c=>c.id!==$('#giftSender').value),id)};$('#giftForm').onsubmit=ev=>{ev.preventDefault();let a=shopPerson($('#giftSender').value),b=shopPerson($('#giftRecipient').value),key=$('#giftItem').value,r=sendGift(a,b,key,$('#giftNote').value);if(!r.ok)return notify(r.error);$('#dialog').close();save();render();notify(b.name+'收到了'+giftCatalog[key][0]+'！')}}
function storageCards(){return shopState().storage.length?shopState().storage.filter(f=>furniture[f.type]).map(f=>'<div class="stock-item"><div class="stock-art">'+furnitureDrawing(f.type)+'</div><div><b>'+esc(furniture[f.type][0])+'</b><small>'+esc(shopName(f.boughtBy))+'</small></div><button data-arrange-owned="'+esc(f.id)+'">布置</button></div>').join(''):'<p class="muted">仓库暂时是空的。</p>'}
function giftHistory(){let gifts=shopState().gifts.slice(0,20);return gifts.length?gifts.map(g=>'<div class="card gift-record"><b>'+esc(shopName(g.from))+' → '+esc(shopName(g.to))+'</b><p>'+esc(giftCatalog[g.key]?.[0]||'礼物')+' · '+g.price+'枚</p>'+(g.note?'<p>“'+esc(g.note)+'”</p>':'')+'<small>'+time(g.minute)+'</small></div>').join(''):'<p class="muted">还没有送礼回忆。</p>'}
let arrangingOwned=null;
function arrangeOwned(id){if(!shopState().storage.some(f=>f.id===id))return notify('仓库中没有这件物品。');let c=S.characters.find(isFamily);if(!c)return;if(c.room.length>=20)return notify('房间已满，请先收纳一件家具。');S.selected=c.id;tab='room';view='follow';roomMode='decorate';moving=false;arrangingOwned=id;chosenCell=Array.from({length:20},(_,i)=>i).find(i=>!c.room.some(f=>f.cell===i));save();render();notify('点击房间中的空余摆放点。')}
function shop(){
 let featured=rotatingStock(),days=7-Math.floor(S.minute/1440)%7;
 let card=(type,price)=>'<div class="card shop-item '+(premium[type]?'premium-item':'')+'"><div class="shop-art">'+furnitureDrawing(type)+'</div><b>'+esc(furniture[type][0])+'</b>'+(premium[type]?'<small>'+esc(premium[type][4])+'</small>':'')+'<button data-buy="'+type+'">购买 · '+price+'枚</button></div>';
 return head('香香城堡商店','<button class="primary" data-gift="all">送礼物</button>')+'<div class="card"><b>居民钱包</b><p class="muted">'+shopBuyers().map(c=>esc(c.name)+' '+Math.floor(c.coins)+'枚').join(' · ')+'</p></div>'+head('本期精选','<span class="tag">'+days+'天后换新</span>')+'<div class="shop-catalog">'+featured.map(k=>card(k,furniturePrices[k])).join('')+'</div>'+head('常驻家居')+'<div class="shop-catalog">'+Object.entries(furniturePrices).filter(([k])=>!premium[k]).map(([k,v])=>card(k,v)).join('')+'</div>'+head('香香城堡公共仓库')+'<div class="card">'+storageCards()+'</div>'+head('送礼回忆')+giftHistory()
}

function renderPanel(){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));$('#panel').innerHTML=({life:live,people,friends,events,room,awards,shop,settings})[tab]()}
function renderDynamic(){ if(tab==='awards')restoreMemories();$('#clock').textContent=time(S.minute);$('#weather').textContent=environment(S.minute,tab==='room'?'community':scene().city||scene().campus||'community').label;document.querySelectorAll('[data-speed]').forEach(b=>b.classList.toggle('active',+b.dataset.speed===S.speed));renderMap();renderResidents();travelNav();if(tab==='life'||tab==='awards'||tab==='friends'||tab==='shop'||(tab==='events'&&!$('#storyDetails')?.open))renderPanel();if(tab==='room'&&$('#room-current'))$('#room-current').textContent=activityText(sel())}
function render(){renderDynamic();renderPanel()}
function select(id){arrangingOwned=null;let target=S.characters.find(c=>c.id===id);if(!target)return;if(isFriend(target)&&tab==='room')tab='life';S.selected=id;view='follow';chosenCell=sel().room[0]?.cell??0;moving=false;save();render()}
function openDialog(html){$('#dialogBody').innerHTML=html;$('#dialog').showModal()}
function edit(id){let c=S.characters.find(x=>x.id===id),p=c||defaults('','other','自由职业',20,50,String(101+S.characters.length));let fields=[['social','社交偏好'],['curiosity','探索倾向'],['order','规律性'],['rest','休息偏好']];openDialog('<h2>'+(c?(isFriend(c)?'编辑好友':'编辑居民'):'入住香香城堡')+'</h2><form id="personForm"><div class="fields"><label>名字<input name="name" required maxlength="24" value="'+esc(p.name)+'"></label><label>外形<select name="kind">'+Object.entries(types).map(([k,v])=>'<option '+(p.kind===k?'selected':'')+' value="'+k+'">'+v+'</option>').join('')+'</select></label><label>职业<input name="job" maxlength="30" value="'+esc(p.job)+'"></label><label>通勤分钟<input name="commute" type="number" min="0" max="180" value="'+p.commute+'"></label><label>性格描述<input name="personality" maxlength="50" value="'+esc(p.personality)+'"></label><label>住所<input name="home" maxlength="12" required '+(isFamily(p)||isFriend(p)?'readonly ':'')+'value="'+esc(p.home)+'"></label></div><label>行为偏好（自由描述）<input name="preference" maxlength="120" value="'+esc(p.preference)+'"></label>'+fields.map(([k,n])=>'<label>'+n+' <input name="'+k+'" type="range" min="0" max="100" value="'+p[k]+'" oninput="this.nextElementSibling.value=this.value"><output>'+p[k]+'</output></label>').join('')+'<button class="primary" type="submit">保存居民</button></form>');$('#personForm').onsubmit=ev=>{ev.preventDefault();let d=Object.fromEntries(new FormData(ev.target));if(!isFamily(p)&&!isFriend(p)&&(d.home.trim()===FAMILY||S.characters.some(x=>x.id!==p.id&&x.home===d.home.trim())))return notify('该房间号已被使用。');if(!d.name.trim()||!d.home.trim())return notify('请输入名字和房间号。');for(let k of ['social','curiosity','order','rest','commute'])d[k]=Number(d[k]);d.name=d.name.trim();d.home=d.home.trim();if(isFamily(p))d.home=FAMILY;if(isFriend(p))d.home=p.home;Object.assign(p,d);if(!c){S.characters.push(p);log(p.name+'搬进了香香城堡。');award(p,'新的家','成为香香城堡的新居民。')}S.selected=p.id;view='follow';$('#dialog').close();save();render()}}
function autoExplore(e,c,h){
 if(e.kind!=='travel'||!e.preset&&e.stage===0||h<8||h>=21||S.minute<(e.nextExplore||0))return;
 let members=eventMembers(e);if(!members.length||members[0].id!==c.id)return;
 if(members.some(p=>p.energy<30||p.hunger<30))return;
 let spots=scene(c,true).spots.filter(s=>s[0]!=='inn');if(!spots.length)return;
 let key=s=>eventCity(e)+':'+s[0],unseen=spots.filter(s=>!e.visited.includes(key(s))),options=(unseen.length?unseen:spots).filter(s=>s[0]!==e.current);
 let spot=pick(options.length?options:spots);e.current=spot[0];e.nextExplore=S.minute+120+Math.floor(Math.random()*7)*10;
 if(!e.visited.includes(key(spot))){e.visited.push(key(spot));(e.stampTimes??={})[key(spot)]=S.minute;if(eventCity(e)==='丽江'&&spot[0]==='baisha')unlockMemory('mural',members.map(p=>p.id));log(members.map(p=>p.name).join('、')+'自主前往'+spot[1]+'，收藏了一段旅行回忆。');for(let p of members){p.mood=clamp(p.mood+5);if(e.visited.length>=3)award(p,'探索达人 · '+(e.dest||e.title),'探索了至少三个地点。')}}
 for(let p of members)p.action='探索'+spot[1]
}
function visitPlace(id){
 let sc=scene(),c=sel(),spot=sc.spots.find(s=>s[0]===id);if(!spot)return;
 if(sc.residential&&id==='home'){let p=S.characters.find(p=>isFriend(p)&&p.home===sc.city);if(p){openFriendHome(p.id);return}}if(id==='castle'&&!sc.travel&&!sc.residential){if(!isFamily(c)){let family=S.characters.find(isFamily);if(family)S.selected=family.id}tab='room';roomMode='watch';moving=false;chosenCell=sel().room[0]?.cell??0;save();render();return}
 let present=scenePeople(sc).filter(p=>sceneLocation(sc,p)===id);
 openDialog('<h2>'+esc(spot[1])+'</h2><p class="muted">观察地点 · 角色根据自己的生活安排自主移动，点击地点不会改变角色位置。</p>'+(present.length?present.map(p=>'<div class="avatarline"><img src="'+asset(p)+'" alt=""><div><b>'+esc(p.name)+'</b><p>'+esc(activityText(p))+'</p></div></div>').join(''):'<p>目前没有居民在这里。</p>')+'<button id="closePlace">返回观察</button>');$('#closePlace').onclick=()=>$('#dialog').close()
}
function npc(i){let sc=scene(),c=sel();if(!sc.travel||!sc.spots[i])return;let e=sc.e,name=e.kind==='travel'?(cityNPC[eventCity(e)]?.[i]||npcNames[i]):({study:['同班的兔兔','图书管理员','辅导老师','散步的同学','监考老师','热心学长'],work:['新同事','会议主持人','合作伙伴','休息中的同事','项目负责人','茶水间的朋友'],social:['活动主持人','礼品店老板','甜点师','花园里的朋友','表演者','热心邻居'],custom:npcNames}[e.kind]||npcNames)[i],seen=e.npcs.includes(i);openDialog('<div class="avatarline"><img src="assets/other.svg" alt=""><div><h2>'+name+'</h2><p class="muted">'+esc(sc.spots[i][1])+'</p></div></div><p>'+ (seen?'又见面啦！今天的旅途怎么样？':pick(['你是第一次来这里吗？我知道一个很有意思的地方。','这里的日落很漂亮，要不要听一个本地的小故事？','欢迎来玩！我有一张多余的明信片，送给你吧。']))+'</p><div class="actions"><button id="talk">聊聊当地故事</button><button id="gift">交换旅行纪念</button></div>');let done=kind=>{if(!seen){e.npcs.push(i);c.mood=clamp(c.mood+8);c.skill=clamp(c.skill+3);log(c.name+'和'+name+(kind==='gift'?'交换了纪念品。':'聊起了当地故事。'));award(c,'特别的相遇 · '+name,'在'+(e.dest||e.title)+'结识了新朋友。');if(!e.preset&&e.npcs.length%2===0)advanceEvent(c,e,'特别相遇');if(e.preset){for(let p of eventMembers(e).filter(p=>p.id!==c.id)){p.mood=clamp(p.mood+4);award(p,'同行的相遇 · '+name,'与旅行伙伴在'+eventCity(e)+'认识新朋友。')}}}$('#dialog').close();save();render()};$('#talk').onclick=()=>done('talk');$('#gift').onclick=()=>done('gift')}
async function startAI(title,ids,at){let p=plan(title);if(!S.endpoint)return;let ok=confirm('将事件标题和类别发送到你配置的外部 AI 代理，继续吗？');if(!ok)return;try{let r=await fetch(S.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,kind:p.kind}),signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('HTTP '+r.status);let d=await r.json();if(!Array.isArray(d.stages)||d.stages.length<2||d.stages.length>8||d.stages.some(s=>typeof s!=='string'||!s.trim()||s.length>200)||typeof d.award!=='string'||!d.award.trim()||d.award.length>80)throw Error('返回格式不正确');p.stages=d.stages;p.award=d.award;enqueueActivity(title,p,ids,at);save();render()}catch(err){notify('AI 代理不可用，已使用本地故事生成器。');enqueueActivity(title,p,ids,at);save();render()}}
function action(a){let c=sel(),e=eventOf(c),f=c.room.find(f=>f.cell===chosenCell);switch(a){case 'guide':showIntro();return;case 'comfortPig':{let t=coupleState().active;if(!t||t.comfort!==c.id)return notify('现在没有需要主动安慰的小情绪。');if(!advanceTiff(true))return notify('等两只猪猪都方便聊天时再哄哄。');break}case 'add':edit();return;case 'visit':view='follow';tab='life';break;case 'social':{let neighbors=S.characters.filter(p=>p.id!==c.id&&p.location===c.location&&!whiteAway(p)&&!whiteAway(c)&&(c.location!=='castle'||p.home===c.home||isFriend(p)||isFriend(c))&&((!p.event&&!c.event)||(p.event&&p.event===c.event)));if(!neighbors.length)return notify('附近没有可互动的邻居。');interact(c,pick(neighbors));break}case 'start':case 'aiStart':{let t=$('#eventText')?.value.trim();if(!t)return notify('请先输入故事内容。');chooseStory(t,a==='aiStart');return}case 'nextEvent':if(e&&!e.preset&&e.kind!=='local')advanceEvent(c,e,'玩家推进');break;case 'cancelEvent':if(e&&confirm('结束当前事件？')){finishEvent(e,true)}break;case 'place':if(isFamily(c)){tab='shop';break}if(!f&&furniture[$('#furniture').value])c.room.push({id:uid(),type:$('#furniture').value,cell:chosenCell,freq:50,love:50,uses:0});break;case 'remove':if(f&&isFamily(c)){if(!storeOwnedFurniture(f))return notify('需保留家庭的双人床和猫窝。')}else if(f){let i=c.room.indexOf(f);if(i>=0)c.room.splice(i,1)}moving=false;break;case 'move':{let el=$('#moveTo'),n=Number(el?.value);if(f&&el?.value!==''&&Number.isInteger(n)&&!c.room.some(x=>x.cell===n)){f.cell=n;chosenCell=n}break}case 'use':if(f){if(!canUse(c,f))return notify('这是其他家庭成员的专属睡觉位置。');if(c.location!=='castle'||e)return notify('角色需要先回家。');use(c,f);log(c.name+'使用了'+furniture[f.type][0]+'。')}break;case 'saveEndpoint':{let url=$('#endpoint').value.trim();if(url){try{if(new URL(url).protocol!=='https:')throw Error()}catch{return notify('请填写有效的 HTTPS 地址。')}}S.endpoint=url;notify('已保存');break}case 'export':{let blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='xiangxiang-castle-save.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}case 'import':$('#importFile').click();return;case 'reset':if(confirm('确定清空本地城堡存档？')){S=fresh();normalizeHome();ensureXiaobai();ensureXiaozhai();ensureMoli();applyCharacterProfiles();showIntro()}break}save();render()}
document.addEventListener('click',ev=>{let b=ev.target.closest('button');if(!b)return;let d=b.dataset;if(d.friendHome){openFriendHome(d.friendHome);return}if(d.buy){chooseBuyer(d.buy);return}if(d.gift){chooseGift(d.gift==='all'?null:d.gift);return}if(d.arrangeOwned){arrangeOwned(d.arrangeOwned);return}if(d.cancelArrange){arrangingOwned=null;render();return}if(d.followEvent){let e=S.events.find(e=>e.id===d.followEvent&&e.status==='active'),p=e&&eventMembers(e)[0];if(p){tab='life';select(p.id)}return}if(d.endEvent){let e=S.events.find(e=>e.id===d.endEvent&&e.status==='active');if(e&&confirm('结束该活动？')){finishEvent(e,true);save();render()}return}if(d.diaryFilter){diaryFilter=d.diaryFilter==='important'?'important':'all';renderPanel();return}if(d.bookPage!==undefined){bookPage=Number(d.bookPage);tab='awards';render();return}if(d.stamp){showStamp(d.stamp);return}if(d.activity){chooseActivity(d.activity);return}if(d.cancelPlan){let q=activityQueue().find(q=>q.id===d.cancelPlan&&q.status==='pending');if(q){q.status='cancelled';save();render()}return}if(d.travelView){viewTrip(d.travelView);return}if(d.archive){showArchive(d.archive,d.city);return}if(d.viewCampus&&CAMPUSES[d.viewCampus]){view=d.viewCampus;let p=S.characters.find(p=>campusKey(p)===view);if(p)S.selected=p.id;tab='life';save();render();return}if(d.viewCity&&HOME_CITIES[d.viewCity]){view=d.viewCity;let p=S.characters.find(p=>cityResident(p)&&p.home===view);if(p)S.selected=p.id;tab='life';save();render();return}if(d.viewHome){view='home';if(isFriend(sel())&&whiteAway(sel()))S.selected=S.characters.find(isFamily).id;tab='life';save();render();return}if(d.trip){chooseTrip(d.trip);return}if(d.tab){tab=d.tab;moving=false;arrangingOwned=null;if(tab==='room'){if(isFriend(sel()))S.selected=S.characters.find(isFamily).id;roomMode='watch';chosenCell=sel().room[0]?.cell??0}render()}else if(d.roomMode){roomMode=d.roomMode;moving=false;arrangingOwned=null;render()}else if(d.roomMove){moving=!moving;render()}else if(d.roomCell!==undefined){let n=+d.roomCell,c=sel(),occupied=c.room.some(f=>f.cell===n);if(arrangingOwned){if(!isFamily(c))return notify('请在香香城堡布置。');let r=placeOwnedFurniture(arrangingOwned,n);if(!r.ok)return notify(r.error);arrangingOwned=null;chosenCell=n;save();render();return}if(moving&&!occupied){let f=c.room.find(f=>f.cell===chosenCell);if(f){f.cell=n;save()}moving=false;chosenCell=n}else if(moving&&occupied){notify('请选择空余摆放点');return}else{chosenCell=n}render()}else if(d.speed!==undefined){S.speed=+d.speed;save();renderDynamic()}else if(d.person)select(d.person);else if(d.edit)edit(d.edit);else if(d.place)visitPlace(d.place);else if(d.npc!==undefined)npc(+d.npc);else if(d.cell!==undefined){chosenCell=+d.cell;renderPanel()}else if(d.act)action(d.act)});
document.addEventListener('input',ev=>{if(['freq','love'].includes(ev.target.id)){let f=sel().room.find(f=>f.cell===chosenCell);if(f){pref(sel(),f)[ev.target.id]=+ev.target.value;save()}}});
document.addEventListener('change',async ev=>{if(ev.target.id!=='importFile')return;try{let f=ev.target.files[0];if(!f)return;let data=JSON.parse(await f.text());if(!data||!Array.isArray(data.characters)||!data.characters.length||!Array.isArray(data.logs)||!Array.isArray(data.awards)||!Array.isArray(data.events)||!Number.isFinite(data.minute)||!data.characters.every(c=>typeof c.name==='string'&&types[c.kind]&&Array.isArray(c.room)&&c.room.every(f=>furniture[f.type]&&Number.isInteger(f.cell)&&f.cell>=0&&f.cell<20)&&c.relations&&['energy','hunger','mood','skill','social','order','curiosity','rest','commute','coins'].every(k=>Number.isFinite(c[k]))))throw Error();if(confirm('用导入的存档替换当前城堡？')){S=data;normalizeHome();ensureXiaobai();ensureXiaozhai();ensureMoli();applyCharacterProfiles();S.speed=[0,1,4,16].includes(S.speed)?S.speed:1;S.endpoint='';view='follow';save();render();notify('存档已导入')}}catch{notify('无法读取存档，请检查格式。')}});
$('#home').onclick=()=>{if(tab==='awards')tab='life';view='home';if(isFriend(sel())&&whiteAway(sel()))S.selected=S.characters.find(isFamily).id;if(tab==='room'){tab='life';moving=false}render()};$('#step').onclick=()=>step(3);
function showIntro(){if(!$('#intro').open)$('#intro').showModal()}
$('#intro').addEventListener('close',()=>{S.introSeen=true;save()});
let elapsed=Math.max(0,Date.now()-(S.savedAt||Date.now()));if(S.speed>0){let n=Math.min(144,Math.floor(elapsed/5000)*S.speed);for(let i=0;i<n;i++)tick()}for(let c of S.characters)refreshFeeling(c);save();render();if(!S.introSeen)showIntro();setInterval(()=>{if(S.speed>0&&!document.hidden&&!$('#intro').open){step(S.speed)}},5000);document.addEventListener('visibilitychange',()=>{if(document.hidden){save();timer=Date.now()}else if(timer){let n=$('#intro').open?0:Math.min(144,Math.floor((Date.now()-S.savedAt)/5000)*S.speed);if(n>0)step(n);timer=0}});