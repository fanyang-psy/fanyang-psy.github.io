(function littleDays(){
'use strict';
const $=s=>document.querySelector(s), canvas=$('#world'),g=canvas.getContext('2d'),W=480,H=288;
const KEY='xiangxiang-little-days-remake-v1';
const P={ink:'#344437',cream:'#f8e5b9',grass:'#96ae70',grass2:'#799453',shade:'#688654',road:'#d8bc83',road2:'#efd7a1',roof:'#a85443',wood:'#936b4c',water:'#73a7a2',water2:'#4d827b',glass:'#759e98'};
const roster=[
['xiang','香香猪','pig','#d8956e','#ad594b','研究与散步','今天发现了一个很有意思的研究问题。'],
['kou','口水猪','pig','#f0c6a0','#54868b','咖啡与阅读','回家前，要不要一起喝杯咖啡？'],
['xixi','西西','cat','#e3b054','#e3b054','晒太阳与捣乱','喵——西西把尾巴卷了起来。'],
['peng','彭彭','ham','#bd885b','#f2d29b','跑轮与囤粮','彭彭抱着一颗小种子。'],
['bai','猪小白','pig','#f1dccc','#b77c96','旅行与美食','下次一起去找好吃的小店吧。'],
['zhai','猪小翟','pig','#d4b2a0','#72966b','研究与聊天','今天有一个新想法想和你聊聊。'],
['moli','茉莉','long','#e3b68d','#a18ba9','饮食心理学','我发现了一篇有趣的饮食心理学论文。'],
['salt','小盐','glass','#d4a783','#7698a9','研究与交流','我们一起讨论一下研究吧。'],
['malai','马来姐','pony','#dbab83','#ad7f94','校园生活','课间一起走走吧。'],
['yiwen','猪一文','pig','#e9bda9','#c1a265','烹饪与相聚','今天准备了新的食谱。'],
['ruohan','若寒','glass','#deb48e','#759799','阅读与观察','这本书值得慢慢读。'],
['lina','丽娜','bun','#e4ba96','#b989a0','聚会与散步','今天的花真好看。'],
['shuang','双双','long','#dab18f','#8fa989','随和与聊天','慢慢走，今天不赶时间。'],
['gao','高志','short','#dbad85','#8e9673','运动与交流','出去散散步怎么样？'],
['qiu','邱添','long','#e4b89d','#b1a6bd','学习与旅行','今天想探索一个新地方。'],
['meng','孟浩','glass','#d2a27f','#74919e','研究与交流','有一个新问题值得讨论。'],
['zhi','致远','glass','#d6af88','#89976b','阅读与学习','先喝口茶再继续吧。'],
['wu','吴涵','long','#dcab88','#8fa8b3','研究与交流','一起分享最近的发现吧。'],
['shi','石峻','glass','#d2ac8e','#9990a9','绘画与阅读','想找个安静的地方看书。'],
['shao','少君','glass','#dfb793','#99ae87','阅读与散步','一起在校园里走走吧。'],
['ima','今泉','short','#e2b48f','#be977d','记录生活','今天也有值得感谢的小事。'],
['saw','泽田','glass','#dfb79a','#849baa','人格心理学','刚整理好一些研究资料。'],
['xin','心语','long','#e2b492','#d29f80','校园生活','今天的校园很安静。'],
['mengting','梦婷','long','#e4b694','#a68cba','发展心理学','今天又发现一个有趣的现象。'],
['ze','张泽','glass','#d7ab89','#88a0bb','研究与交流','想听听你的看法。'],
['xie','猪小谢','long','#e7bb96','#9aa9c3','阅读与研究','今天也很适合读书。'],
['qilege','其乐格日','short','#d8ae8b','#c19ba9','交流与生活','一起喝杯茶吧。'],
['yifei','祎飞','glass','#dbb08d','#a9a0bf','研究与学习','慢慢来，今天还有时间。']
].map(([id,name,kind,color,shirt,trait,line])=>({id,name,kind,color,shirt,trait,line}));
const make=(name,short,arr)=>({name,short,spots:arr.map(([id,label,art],i)=>({id,label,art,x:[80,240,400][i%3],y:i<3?103:220}))});
const maps={
town:make('西荻窪 · 香香城堡','生活街区',[['home','香香城堡','house'],['cafe','街角咖啡馆','cafe'],['shop','社区商店','shop'],['park','善福寺公园','park'],['garden','小小庭院','garden'],['station','车站','station']]),
room:make('香香城堡 · 温暖的家','温暖的家',[['bed','卧室','bed'],['kitchen','厨房','kitchen'],['sofa','客厅','sofa'],['cat','西西的小窝','catbed'],['wheel','彭彭的跑轮','wheel'],['door','出门','door']]),
campus:make('早稻田 · 心理学教室','早稻田大学',[['hall','32号馆','office'],['lab','33号馆','lab'],['library','19号馆','library'],['park','校园花园','park'],['cafe','校园咖啡','cafe'],['station','车站','station']]),
toyo:make('东洋大学 · 白山','东洋大学',[['hall','8号馆','lab'],['library','图书馆','library'],['lab','教学楼','office'],['park','校园庭院','park'],['cafe','食堂','cafe'],['station','车站','station']]),
nagoya:make('名古屋 · 大学生活','名古屋',[['hall','丰田讲堂','library'],['lab','研究室','office'],['library','图书馆','lab'],['park','校园花园','park'],['cafe','校园咖啡','cafe'],['station','车站','station']]),
shanghai:make('上海 · 老街与河岸','上海',[['home','小白的家','house'],['cafe','老街茶馆','cafe'],['shop','点心铺','shop'],['park','河边花园','park'],['street','弄堂','street'],['station','车站','station']]),
suzhou:make('苏州 · 江南小巷','苏州',[['home','江南客栈','chinese'],['cafe','平江路茶馆','cafe'],['library','苏州博物馆','chinese'],['park','拙政园','park'],['street','山塘街','street'],['station','车站','station']]),
hangzhou:make('杭州 · 湖畔散步','杭州',[['home','湖畔客栈','chinese'],['cafe','龙井茶馆','cafe'],['shop','南宋御街','street'],['park','西湖','park'],['garden','茶园','tea'],['station','车站','station']]),
kayo:make('火曜 · 心理学交流会','火曜交流会',[['hall','学术交流室','library'],['cafe','茶歇角','cafe'],['lounge','休息楼','house'],['park','花园','park'],['bbq','户外烧烤','bbq'],['station','返程车站','station']])
};
const items={seed:['雏菊种子',8],cosmos:['波斯菊种子',12],tea:['热茶',12],cake:['小蛋糕',18],book:['新书',26],bench:['木长椅',48],lamp:['暖光台灯',42],flower:['雏菊花束',15],pink:['波斯菊花束',23]};
const memories={morning:['晨光','在早晨的户外留下一张明信片。','☀'],night:['星夜','在夜晚的户外看星星。','☾'],rain:['雨声','在雨天的户外漫步。','☂'],bloom:['花开','收获第一束花。','✿'],travel:['旅途','探索新的街区。','◇'],friend:['友情','与一位伙伴逐渐熟悉。','♡'],home:['小家','为家添置一件家具。','⌂'],picnic:['野餐','与伙伴分享点心。','♧']};
const initial=()=>({v:1,minute:480,coins:100,bag:{seed:3,tea:1,cake:1},relations:{},beds:[null,null,null],decor:{bench:false,lamp:false},album:{},diary:[{day:0,text:'香香城堡迎来了崭新的一天。'}],speed:1,map:'town',focus:'xiang',claimed:{},chat:{},visited:{town:true},plan:null,walk:{x:240,y:145},lastSeen:Date.now()});
function read(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===1&&d.bag&&d.beds?.length===3&&maps[d.map]&&Array.isArray(d.diary))return Object.assign(initial(),d)}catch{}return initial()}
let S=read(),page='today',saveOK=true,noticeTimer,dirty=true,lastFrame=0,lastTime=performance.now(),carry=0,pending=null,route=[],positions=new Map(),visible=[],selectedSeed='seed',sceneCache='',back=null;
const day=()=>Math.floor(S.minute/1440),hour=()=>Math.floor(S.minute%1440/60),season=()=>Math.floor(day()/10)%4,seasonName=()=>['春','夏','秋','冬'][season()],night=()=>hour()<5||hour()>=20;
const weather=()=>['晴','晴','小雨','晴'][(Math.floor(S.minute/360)+day()*3)%4], rain=()=>weather()==='小雨';
const fmt=()=>String(hour()).padStart(2,'0')+':'+String(S.minute%60).padStart(2,'0');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=id=>roster.find(p=>p.id===id),rel=id=>Math.max(0,Math.min(100,S.relations[id]??20)),qty=id=>S.bag[id]||0;
function add(id,n=1){S.bag[id]=Math.max(0,qty(id)+n)}
function save(){try{S.lastSeen=Date.now();localStorage.setItem(KEY,JSON.stringify(S));saveOK=true}catch{saveOK=false}}
function log(t){S.diary.unshift({day:day(),text:t});S.diary=S.diary.slice(0,180)}
function note(t){$('#notice').textContent=t;$('#notice').classList.add('visible');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').classList.remove('visible'),2700)}
function collect(id){if(!memories[id]||S.album[id])return false;S.album[id]={day:day(),time:fmt(),map:S.map};log('收藏了「'+memories[id][0]+'」');note('新回忆 · '+memories[id][0]);return true}
function improve(id,n){S.relations[id]=Math.min(100,rel(id)+n);if(rel(id)>=50)collect('friend')}
function once(key){if(S.claimed[key]===day())return false;S.claimed[key]=day();return true}
function commit(){save();dirty=true;renderUI()}
function tick(n=10){for(let i=0;i<n;i+=10){const prev=day();S.minute+=10;if(day()>prev){for(const b of S.beds)if(b&&b.watered===prev)b.growth=Math.min(b.need,b.growth+1);S.coins+=25;log('新的一天，获得25枚城堡币。');if(S.plan&&S.plan.day<day()){let p=byId(S.plan.id);if(p){improve(p.id,8);log('和'+p.name+'完成了约定的'+S.plan.title+'。');if(S.plan.title==='野餐')collect('picnic')}S.plan=null}}}dirty=true}
function observe(){if(S.map==='room')return;if(hour()>=5&&hour()<8)collect('morning');if(night())collect('night');if(rain())collect('rain')}
function schedule(p){
const h=hour(),i=roster.indexOf(p),home=p.id==='bai'?'shanghai':p.id==='kou'||p.id==='malai'?'toyo':p.id==='xin'||p.id==='shao'?'nagoya':i>=9&&i<=19||i>=23?'kayo':'campus';
if(p.id==='xixi')return h<7||h>=20?['room','cat','睡觉']:h<11?['room','sofa','晒太阳']:['town','park','散步'];
if(p.id==='peng')return ['room','wheel',h<7||h>=21?'睡觉':h%3?'跑跑轮':'吃零食'];
if(p.id==='bai')return ['shanghai',h<8||h>21?'home':h===12?'cafe':h<16?'street':'park',h<8||h>21?'休息':h===12?'吃午餐':'逛街'];
if(h<7||h>=22)return p.id==='xiang'||p.id==='kou'?['room','bed','睡觉']:home==='kayo'?['kayo','lounge','休息']:[home,'park','休息'];
if(i>=9&&i<=19||i>=23){const t=h+(i%4-1);return ['kayo',t<11?(i%5===0?'park':'hall'):t<14?'cafe':t<18?(i%4===0?'park':'bbq'):'lounge',t<11?(i%5===0?'散步':'讨论研究'):t<14?'喝茶':t<18?'准备聚餐':'休息']}
if(h>=9+(i%3)&&h<17-(i%2))return [home,h===12+i%2?'cafe':i%2?'lab':'hall',h===12+i%2?'吃午餐':'阅读与研究'];
if(p.id==='xiang'||p.id==='kou')return h>=20?['room','sofa','休息']:['town',h<9?'home':i%2?'cafe':'park',h<9?'准备出门':'散步'];
return [home,h%3===0?'cafe':'park',h%3===0?'喝茶':'散步'];
}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(0,Math.round(w)),Math.max(0,Math.round(h)))}
function poly(a,c,edge){g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(Math.round(x),Math.round(y)):g.moveTo(Math.round(x),Math.round(y)));g.closePath();g.fillStyle=c;g.fill();if(edge){g.strokeStyle=edge;g.lineWidth=1;g.stroke()}}
function box(x,y,w,h,c,e=P.ink){rect(x,y,w,h,e);rect(x+1,y+1,w-2,h-2,c)}
function pix(x,y,pattern,colors,s=1){for(let j=0;j<pattern.length;j++)for(let i=0;i<pattern[j].length;i++){let c=colors[pattern[j][i]];if(c)rect(x+i*s,y+j*s,s,s,c)}}
function grass(x,y,c=P.shade){rect(x,y,1,3,c);rect(x-2,y+2,2,1,c);rect(x+1,y+1,2,1,c)}
function flower(x,y,c='#e8c675'){rect(x,y,1,5,'#4d7649');rect(x-2,y-1,5,3,c);rect(x-1,y-2,3,5,c);rect(x,y,1,1,'#9a7448')}
function tree(x,y,v=0,s=1){const q=(a,b,w,h,c)=>rect(x+a*s,y+b*s,w*s,h*s,c);let a=['#547c4d','#789452','#ac9454','#658565'][v%4],b=['#8dab66','#a2b86c','#d2b16c','#a1b781'][v%4];q(-13,2,27,4,'#6a884e');q(-2,-12,5,15,'#76563c');q(-2,-11,2,13,'#ab8253');q(-14,-24,29,18,P.ink);q(-10,-30,21,27,P.ink);q(-17,-18,35,11,P.ink);q(-12,-23,25,15,a);q(-8,-28,17,23,a);q(-15,-17,31,8,a);q(-7,-26,11,4,b);q(-12,-21,10,5,b);q(1,-18,9,4,b);q(10,-12,4,3,'#496b43')}
function windowArt(x,y,w,h){box(x,y,w,h,P.glass,'#66563e');rect(x+1,y+1,w-2,2,'#b9cdb0');rect(x+Math.floor(w/2),y+1,1,h-2,'#f0d4a1');rect(x+1,y+Math.floor(h/2),w-2,1,'#f0d4a1');rect(x-1,y+h,w+2,2,'#a9804b')}
function door(x,y,w,h){box(x,y,w,h,'#567f69','#4a523d');rect(x+2,y+2,w-4,h-3,'#70947a');rect(x+w-4,y+Math.floor(h/2),2,2,'#e5cb78')}
function roof(x,y,w,h,c=P.roof){poly([[x-5,y+h],[x+w/2,y],[x+w+5,y+h]],c,P.ink);poly([[x-5,y+h],[x+w/2,y],[x+w/2+4,y+3],[x+1,y+h]],'#d69366');for(let i=0;i<4;i++){const yy=y+8+i*6,half=(yy-y)*w/(2*h);if(yy<y+h)rect(x+w/2-half,yy,half*2,1,'#874f3c')}rect(x-5,y+h,w+10,3,'#744c39')}
function bench(x,y){rect(x-15,y-7,30,5,'#694d39');rect(x-14,y-6,28,3,'#bd945a');rect(x-15,y,30,4,'#835d3e');rect(x-12,y+4,3,4,P.ink);rect(x+10,y+4,3,4,P.ink)}
function structure(x,y,t){
const l=x-37,top=y-47;
if(t==='park'){poly([[x-45,y-24],[x-30,y-44],[x+19,y-45],[x+45,y-27],[x+38,y-9],[x-22,y-5]],P.water2,P.ink);poly([[x-41,y-24],[x-28,y-41],[x+18,y-42],[x+41,y-27],[x+35,y-12],[x-20,y-8]],P.water);rect(x-23,y-28,17,2,'#bfd9bb');rect(x+8,y-18,14,2,'#bfd9bb');tree(x-40,y-7,0);tree(x+38,y-9,2);bench(x,y-4);flower(x+25,y-1);return}
if(t==='garden'||t==='tea'){for(let i=0;i<3;i++){let xx=x-40+i*28;box(xx,y-34,25,26,'#a68051','#624d38');rect(xx+3,y-31,19,20,'#b69a68');const b=t==='garden'?S.beds[i]:{type:'seed',growth:2,need:2};if(b){let n=b.growth>=b.need?3:Math.max(1,b.growth+1);for(let j=0;j<n;j++)flower(xx+5+j*6,y-13,b.growth>=b.need?(b.type==='cosmos'?'#d893a3':'#f1e0a1'):'#88a85d')}else rect(xx+5,y-19,15,1,'#82643e')}if(S.decor.bench&&t==='garden')bench(x,y+1);return}
if(t==='bbq'){rect(x-28,y-23,56,9,'#65574a');rect(x-27,y-24,54,3,'#a39574');for(let i=0;i<7;i++){rect(x-23+i*7,y-24,3,5,'#b76b4a')}rect(x-21,y-14,3,13,P.ink);rect(x+18,y-14,3,13,P.ink);bench(x,y+3);return}
if(['bed','kitchen','sofa','catbed','wheel','door'].includes(t)){interior(x,y,t);return}
rect(l-6,y-3,87,7,'#6d8351');box(l,top,74,47,'#e7c68f','#62543a');rect(l+58,top+2,14,44,'#bc9864');
if(t==='house'||t==='chinese'){roof(l,top-25,74,28,t==='chinese'?'#587469':P.roof);if(t==='house'){rect(x+21,top-28,8,19,'#98634a');rect(x+19,top-28,12,3,'#724c38')}windowArt(l+10,top+13,17,16);windowArt(l+52,top+13,12,16);door(x-9,y-25,18,25);flower(l-3,y-4);flower(l+78,y-5,'#e39a82');}
else if(t==='cafe'||t==='shop'||t==='street'){rect(l-3,top-7,80,8,t==='cafe'?'#5a7e65':t==='shop'?'#ad7747':'#ac5d48');box(l+12,top+4,50,9,'#f5dca2','#80674a');rect(x-8,top+7,16,3,'#85654b');for(let i=0;i<10;i++)rect(l-3+i*8,top+17,8,11,i%2?'#f6dda1':t==='shop'?'#789451':'#b96b52');windowArt(l+7,top+31,35,13);door(l+48,y-18,16,18);if(t==='cafe')bench(l-4,y+4);else{box(l+2,y-8,22,9,'#a87c48');rect(l+5,y-11,5,5,'#d48452');rect(l+12,y-10,5,4,'#a9b766')}}
else if(t==='station'){rect(l-6,top-9,86,11,'#496e68');rect(l-5,top-10,85,3,'#8ca9a0');box(x-12,top+4,24,14,'#ecd6a7');box(x-3,top+7,7,7,'#f5e8bd');rect(x,top+8,1,3,P.ink);rect(x,top+11,3,1,P.ink);windowArt(l+8,top+24,13,13);windowArt(l+54,top+24,13,13);door(x-13,y-25,26,25);rect(l-10,y+5,94,2,'#665d50');rect(l-10,y+11,94,2,'#665d50');for(let i=0;i<11;i++)rect(l-8+i*8,y+4,2,10,'#9b7d50')}
else{rect(l-3,top-7,80,9,t==='library'?'#a66b55':'#778d84');rect(l-2,top-6,78,2,'#c6c4a0');for(let i=0;i<3;i++){windowArt(l+7+i*24,top+7,14,12);if(i!==1)windowArt(l+7+i*24,top+28,14,11)}door(x-8,y-19,16,19);rect(l+2,top+22,70,2,'#a98e65')}
}
function interior(x,y,t){const l=x-40,top=y-48;
if(t==='bed'){box(l+5,top,69,43,'#a17652');box(l+8,top+3,63,37,'#e5cca0');box(l+12,top+6,22,12,'#f7e6c7');box(l+39,top+6,28,12,'#f7e6c7');box(l+11,top+19,57,21,'#a2a987');rect(l+13,top+22,52,3,'#c8cca4');rect(l+5,y-3,70,4,'#805b42')}
if(t==='kitchen'){box(l,top,80,39,'#af8b66');box(l+3,top+3,74,15,'#d5b994');box(l+6,top+6,23,9,'#90aeaa');box(l+48,top+6,23,9,'#6b7870');for(let i=0;i<3;i++)box(l+5+i*25,top+20,22,15,'#c6a77a');box(l+21,y-8,38,12,'#a9784f')}
if(t==='sofa'){box(l+3,top+6,74,28,'#9c6754');box(l+9,top+2,62,23,'#b88c72');box(l+11,top+19,58,13,'#cfaa88');box(l+5,top+12,9,22,'#a67a60');box(l+66,top+12,9,22,'#a67a60');box(l+20,y-10,40,15,'#b58b61');if(S.decor.lamp){rect(l+73,top-6,2,38,'#78624a');poly([[l+64,top-5],[l+83,top-5],[l+88,top+8],[l+59,top+8]],'#e6c87e','#a68b5b')}}
if(t==='catbed'){box(l+10,top+16,60,27,'#ae8065');box(l+14,top+20,52,19,'#d5a995');rect(l+24,top+24,30,3,'#f0d2ab');rect(l+10,top+38,60,6,'#9e7056')}
if(t==='wheel'){g.strokeStyle='#84664c';g.lineWidth=4;g.beginPath();g.arc(x,y-28,22,0,Math.PI*2);g.stroke();g.strokeStyle='#caa675';g.lineWidth=2;g.beginPath();g.arc(x,y-28,19,0,Math.PI*2);g.stroke();const a=performance.now()/350;for(let i=0;i<4;i++){let z=a+i*Math.PI/2;g.strokeStyle='#ab9066';g.beginPath();g.moveTo(x,y-28);g.lineTo(x+Math.cos(z)*18,y-28+Math.sin(z)*18);g.stroke()}rect(x-3,y-8,6,11,'#92704e');rect(x-18,y+2,36,4,'#ac8759')}
if(t==='door'){box(x-20,top-8,40,56,'#96724e');door(x-16,top-4,32,52);box(x-24,y+3,48,10,'#9da980');rect(x-20,y+5,40,6,'#c5c79b')}
}
const pig=['..kk......kk..','.kcck....kcck.','kcccckkkkcccck','kcccccccccccck','.kcccccccccck.','kcccccccccccck','kcckcccccckcck','kcccccccccccck','kccccpsspcccck','kcccsppppsccck','.kcccppppccck.','..kkkkkkkkkk..','...kttttttk...','..kttttttttk..','..kttttttttk..','...kttttttk...','...kk....kk...','...kk....kk...'];
const cat=['..kk......kk..','.kcck....kcck.','.kccckkkkccck.','.kcccccccccck.','kcccccccccccck','kcckcccccckcck','kcccccccccccck','kcccpppppcccck','.kcccccccccck.','..kkkkkkkkkk..','...kcccccck...','..kcccccccck.k','..kcccccccckkc','...kcccccckcck','....kkkkkk.kk.','....kk..kk....'];
const ham=['..............','..............','..kk......kk..','.kcckkkkkkcck.','.kcccccccccck.','kcccccccccccck','kcckcccccckcck','kcccccccccccck','kcccceeeecccck','.kcceeeeeccck.','..keeeeeeeek..','..keeeeeeeek..','...kkkkkkkk...','....kk..kk....'];
const human=['...kkkkkkkk...','..khhhhhhhhk..','.khhhhhhhhhhk.','.khhccccchhhk.','.khccccccchhk.','.kcccccccccck.','.kcckcccckcck.','.kcccccccccck.','..kcccppcck...','...kkkkkkkk...','...kttttttk...','..kttttttttk..','..kttttttttk..','...kttttttk...','....k....k....','...kk....kk...'];
function sprite(p,x,y,walking=false,frame=0,player=false){g.save();g.translate(x,y);g.scale(1.5,1.5);x=0;y=0;const stride=walking?Math.floor(frame/125)%2:0,bob=walking?stride:0,pat=p.kind==='pig'?pig:p.kind==='cat'?cat:p.kind==='ham'?ham:human;
rect(x-9,y-1,18,3,'#405d3b66');let cols={k:'#403e32',c:p.color,t:p.shirt,h:'#504136',p:p.kind==='pig'?'#c47c69':'#a86f5c',s:'#8f5e51',e:'#f2dfb1'};
pix(x-7,y-pat.length-bob,pat,cols,1);
if(p.kind==='long'||p.kind==='pony'||p.kind==='bun'){rect(x-7,y-13-bob,2,p.kind==='long'?7:4,cols.h);if(p.kind==='long')rect(x+5,y-13-bob,2,7,cols.h);if(p.kind==='pony')rect(x+7,y-12-bob,3,6,cols.h);if(p.kind==='bun')rect(x+3,y-18-bob,4,3,cols.h)}
if(p.kind==='glass'){rect(x-4,y-10-bob,4,1,'#6b6554');rect(x+1,y-10-bob,4,1,'#6b6554');rect(x,y-9-bob,1,1,'#6b6554')}
if(p.kind==='cat'){rect(x-1,y-14-bob,1,3,'#a87946');rect(x-3,y-13-bob,1,2,'#a87946');rect(x+2,y-13-bob,1,2,'#a87946')}
if(player){rect(x-2,y-pat.length-7,5,2,'#f9e4aa');rect(x-1,y-pat.length-5,3,2,'#f9e4aa');rect(x,y-pat.length-3,1,2,'#f9e4aa')}g.restore();
}
function text(t,x,y,col='#f7eac4',bg='#3b523de8',size=8){g.font=`${size}px "PingFang SC","Microsoft YaHei",sans-serif`;g.textAlign='center';g.textBaseline='middle';let w=Math.min(125,Math.ceil(g.measureText(t).width)+8);rect(x-w/2,y-6,w,12,bg);g.fillStyle=col;g.fillText(t,x,y,w-4)}
function pathLine(x,y,w,h){rect(x,y,w,h,'#a6a16b');rect(x+1,y+1,w-2,h-2,P.road);rect(x+3,y+3,w-6,h-6,P.road2)}
function backdrop(){
const room=S.map==='room',s=season(),theme=S.map==='suzhou'||S.map==='hangzhou'?'water':S.map==='shanghai'?'brick':S.map==='kayo'?'wood':'town';
if(room){rect(0,0,W,H,'#dfc79c');rect(0,0,W,39,'#e9d6ad');rect(0,38,W,3,'#9f7954');for(let y=40;y<H;y+=18){rect(0,y,W,1,'#bd9b74');for(let x=(y%36?0:28);x<W;x+=55)rect(x,y,1,18,'#c3a27c')}box(195,4,90,31,'#a47c55');rect(197,6,86,27,night()?'#45637a':'#a8c5be');rect(239,6,3,27,'#f2dfb4');rect(197,19,86,2,'#f2dfb4');rect(145,117,190,49,'#ba8b72');rect(150,121,180,41,'#d3b597');for(let i=0;i<5;i++)rect(155+i*35,126,21,31,'#c2a48b');}
else{const grassColors=['#9aaf72','#8ea65d','#b6a36b','#c1c7b3'];rect(0,0,W,H,grassColors[s]);rect(0,0,W,29,theme==='water'?'#7aaba4':theme==='brick'?'#b9ad8b':'#7f9c68');rect(0,27,W,4,theme==='water'?'#c0d0ad':'#678353');if(theme==='water'){for(let i=0;i<19;i++)rect(i*27%W,8+i*7%18,11,1,'#b4d3bd')}else for(let i=0;i<17;i++)tree(i*31-3,28,(i+s)%4,.62);
for(let i=0;i<100;i++){let x=(i*91+i*i*7+14)%W,y=36+(i*47+i*i*3)%250;grass(x,y,s===3?'#a1af9c':'#789353');if(i%13===0)flower(x,y,i%2?'#e2ae86':'#e6d18d')}
for(let i=0;i<6;i++){let x=[80,240,400][i%3],y=i<3?103:220;rect(x-56,y-51,112,64,'#c6be87');rect(x-54,y-49,108,60,'#d8cc99');rect(x-53,y-47,106,1,'#e3d8ac')}
pathLine(0,126,W,34);pathLine(0,241,W,28);for(const x of [137,297])pathLine(x,31,29,257);for(const x of [80,240,400]){pathLine(x-9,108,18,20);pathLine(x-9,225,18,18)}
for(let i=0;i<12;i++){let x=[12,128,171,289,331,468][i%6],y=i<6?114:233;tree(x,y,(i+s)%4,.75)}
}
for(const sp of maps[S.map].spots){structure(sp.x,sp.y,sp.art);text(sp.label,sp.x,sp.y+15,'#344638','#f4e6b4',8)}
if(!room){for(const [x,y] of [[9,174],[471,176],[8,282],[471,282]])tree(x,y,s===2?2:0,.85);}
}
function locationFor(p){let [m,id,act]=schedule(p);if(m!==S.map)return null;let sp=maps[m].spots.find(x=>x.id===id)||maps[m].spots[0];const peers=roster.filter(q=>{let a=schedule(q);return a[0]===m&&a[1]===id}),i=peers.indexOf(p),n=Math.min(5,peers.length),row=Math.floor(i/5);return {x:sp.x+((i%5)-(n-1)/2)*27,y:Math.min(271,sp.y+27+row*15),act}}
function paint(now){
g.clearRect(0,0,W,H);backdrop();
visible=[];let draw=[];
for(const p of roster){const dest=locationFor(p);if(!dest){positions.delete(p.id);continue}let pos=positions.get(p.id);if(!pos){pos={x:dest.x,y:dest.y};positions.set(p.id,pos)}let dx=dest.x-pos.x,dy=dest.y-pos.y,dist=Math.hypot(dx,dy),moving=dist>1;if(moving){pos.x+=dx*Math.min(1,1.1/dist);pos.y+=dy*Math.min(1,1.1/dist)}draw.push({p,x:pos.x,y:pos.y,moving,act:dest.act})}
if(route.length){let goal=route[0],dx=goal.x-S.walk.x,dy=goal.y-S.walk.y,d=Math.hypot(dx,dy);if(d<=2){S.walk={...goal};route.shift();if(!route.length&&pending){let fn=pending;pending=null;fn();}}else{S.walk.x+=dx*1.9/d;S.walk.y+=dy*1.9/d}}
draw.push({p:{id:'player',name:'你',kind:'human',color:'#ead0a0',shirt:'#e5b760'},x:S.walk.x,y:S.walk.y,moving:route.length>0,player:true});
draw.sort((a,b)=>a.y-b.y);
for(const z of draw){sprite(z.p,Math.round(z.x),Math.round(z.y),z.moving,now,z.player);if(!z.player){visible.push(z);if(z.p.id===S.focus||z.p.id==='xiang'||z.p.id==='kou'||z.p.id==='xixi'||z.p.id==='peng')text(z.p.name,z.x,z.y+7,'#394a38','#f5e6b8',7)}}
if(night()){rect(0,0,W,H,'#375d8b44');if(S.map!=='room')for(let i=0;i<12;i++){let x=12+i*43%W,y=5+i*11%23;rect(x,y,1+(i%3===0),1,'#f1dc9a')} }
if(rain()&&S.map!=='room'){for(let i=0;i<36;i++){let x=(i*41+now/30)%W,y=(i*37+now/13)%H;rect(x,y,1,5,'#c9ded0a8')}for(const z of draw){poly([[z.x-10,z.y-20],[z.x-7,z.y-26],[z.x+6,z.y-26],[z.x+10,z.y-20]],z.p.shirt,P.ink);rect(z.x,z.y-20,1,8,'#665d45')}}
}
function walkTo(x,y,fn){x=Math.max(13,Math.min(467,x));y=Math.max(40,Math.min(272,y));pending=fn||null;
if(S.map==='room'){route=[{x,y}];return}let a=S.walk,ry=y<126?118:y<238?146:253,sy=a.y<126?118:a.y<238?146:253;let cross=Math.abs(y-a.y)>60;route=cross?[{x:a.x,y:sy},{x:Math.abs(a.x-151)<Math.abs(a.x-311)?151:311,y:sy},{x:Math.abs(a.x-151)<Math.abs(a.x-311)?151:311,y:ry},{x,y:ry},{x,y}]:[{x:a.x,y:ry},{x,y:ry},{x,y}];
}
function changeMap(id){if(!maps[id])return;S.map=id;S.walk={x:240,y:146};positions.clear();route=[];pending=null;if(!S.visited[id]){S.visited[id]=true;log('第一次来到'+maps[id].short+'。');if(id!=='room'&&id!=='town')collect('travel')}observe();close();note('来到'+maps[id].short);commit()}
function title(h,p=''){return `<div class="sheet-title"><h2>${h}</h2>${p?'<p>'+p+'</p>':''}</div>`}
function button(text,action,extra='',disabled=false){return `<button type="button" data-action="${action}" ${extra} ${disabled?'disabled':''}>${text}</button>`}
function open(html){$('#sheetBody').innerHTML=html;const d=$('#sheet');if(!d.open)d.showModal()}
function close(){const d=$('#sheet');if(d.open)d.close()}
function mapSheet(){open(title('去哪里走走？','自由探索，不需要消耗城堡币。')+Object.entries(maps).map(([id,m])=>`<div class="journal-row"><div><b>${m.short}</b><small>${S.visited[id]?'已经去过':'尚未探索'}</small></div>${button(id===S.map?'此处':'出发','map',`data-id="${id}"`,id===S.map)}</div>`).join(''))}
function talk(id){const p=byId(id);if(!p)return;S.focus=id;let fresh=once('chat-'+id);if(fresh){improve(id,4);log('和'+p.name+'聊了一会儿天。');commit()}let line=rel(id)>=50?'和你聊天总是很舒服。'+p.line:p.line;
open(title(p.name,esc(p.trait))+`<p>${esc(line)}</p><div class="rule"></div><small>关系 · ${rel(id)>=80?'挚友':rel(id)>=50?'好友':rel(id)>=30?'熟悉':'初识'}</small><div class="tools">${button('送礼','giftlist',`data-id="${id}"`)}${button('约个时间','invite',`data-id="${id}"`)}${button('再见','close')}</div>`)}
function giftList(id){const p=byId(id);if(!p)return;const a=['tea','cake','book','flower','pink'].filter(x=>qty(x)>0);open(title('送给'+p.name,'选择一份喜欢的小礼物。')+(a.length?a.map(k=>`<div class="journal-row"><b>${items[k][0]} ×${qty(k)}</b>${button('赠送','gift',`data-id="${id}" data-item="${k}"`)}</div>`).join(''):'<p>背包里还没有礼物，去商店看看吧。</p>'))}
function shop(){open(title('社区商店','购买种子、礼物或家具。')+Object.entries(items).filter(([k])=>!['flower','pink'].includes(k)).map(([k,v])=>`<div class="journal-row"><div><b>${v[0]}</b><small>${v[1]} 城堡币 · 已有 ${qty(k)}</small></div>${button('购买','buy',`data-id="${k}"`,S.coins<v[1]||(S.decor[k]===true))}</div>`).join(''))}
function garden(){open(title('小小庭院','浇水后，下一游戏日长大。忘记也不会枯萎。')+`<div class="tools">${button('雏菊种子 ×'+qty('seed'),'seedtype','data-id="seed" '+(selectedSeed==='seed'?'class="active"':''))}${button('波斯菊种子 ×'+qty('cosmos'),'seedtype','data-id="cosmos" '+(selectedSeed==='cosmos'?'class="active"':''))}</div><div class="bed-grid">${S.beds.map((b,i)=>b?`<div class="journal-row" style="display:block"><b>花坛 ${i+1}</b><small>${b.growth>=b.need?'盛开了':b.growth+'/'+b.need}</small>${button(b.growth>=b.need?'收获':b.watered===day()?'已浇水':'浇水',b.growth>=b.need?'harvest':'water',`data-i="${i}"`,b.growth<b.need&&b.watered===day())}</div>`:`<div class="journal-row" style="display:block"><b>花坛 ${i+1}</b><small>空花坛</small>${button('播种','sow',`data-i="${i}"`,qty(selectedSeed)<1)}</div>`).join('')}</div>`)}
function spotAction(sp){if(!sp)return;if(sp.id==='station')return mapSheet();if(sp.id==='home'&&S.map==='town')return changeMap('room');if(sp.id==='door')return changeMap('town');if(sp.id==='shop')return shop();if(sp.id==='garden'&&S.map==='town')return garden();
let actions={cafe:['坐下来喝茶','tea'],park:['散步看风景','walk'],bed:['休息一会儿','rest'],sofa:['在客厅放松','rest'],kitchen:['做一份点心','cook'],wheel:['看彭彭跑步','pet'],cat:['摸摸西西','pet'],bbq:['准备烧烤','cook'],hall:['写研究笔记','study'],lab:['阅读论文','study'],library:['安静阅读','study'],street:['逛逛街巷','walk']};
const a=actions[sp.id]||['看看这里','walk'];open(title(sp.label,'一个可以慢慢停留的地方。')+`<div class="tools">${button(a[0],'place','data-id="'+a[1]+'"')} ${button('返回','close')}</div>`)}
function UIOverview(){let m=maps[S.map];$('#overview').innerHTML=`<div><span class="eyebrow">OUR LITTLE WORLD</span><h3>${m.short}</h3><small>第 ${day()+1} 天 · ${seasonName()}季</small></div><div class="rule"></div><div class="wallet">${S.coins}<span> 城堡币</span></div><p class="overview-note"><small>没有必须完成的任务，今天也可以什么都不做。</small></p>`}
function renderUI(){if(!dirty)return;dirty=false;$('#date').textContent='第 '+(day()+1)+' 天 · '+seasonName();$('#clock').textContent=fmt();$('#weather').textContent=weather()+(night()?' · 夜':'');$('#location').textContent=maps[S.map].name;$('#mapButton').textContent=maps[S.map].short;document.querySelectorAll('[data-speed]').forEach(b=>b.classList.toggle('active',+b.dataset.speed===S.speed));document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));UIOverview();
let h='';
if(page==='today'){let available=roster.filter(p=>schedule(p)[0]===S.map),p=available.find(p=>p.id===S.focus)||available[0],ev=daySurprise();h='<div class="now-line"><div><small>此刻的小世界</small><h3>'+(p?esc(p.name)+' · '+esc(schedule(p)[2]):'今天也可以慢慢来')+'</h3></div>'+button(ev&&!S.foundDays?.[day()]&&S.map==='town'?'发现小惊喜':'去看看',ev&&!S.foundDays?.[day()]&&S.map==='town'?'surprise':'maplist','class="primary"')+'</div>'+(S.plan?'<small>明天和'+esc(byId(S.plan.id)?.name)+'一起'+esc(S.plan.title)+'</small>':'')+'<p class="little-note">'+esc(S.diary[0]?.text||'今天也有值得收藏的小事。')+'</p>'}
if(page==='people'){h='<h3>伙伴</h3><small>点击名字即可了解伙伴，去所在街区找他们。</small>'+roster.map(p=>{const [m,,act]=schedule(p);return `<div class="journal-row"><div><b>${p.name}</b><small>${maps[m]?.short||''} · ${act} · ${rel(p.id)}</small></div>${button('去看看','find',`data-id="${p.id}"`)}</div>`}).join('')}
if(page==='bag'){h='<div class="now-line"><div><small>生活空间</small><h3>我们的小家</h3></div>'+button('回家','map','data-id="room" class="primary"')+'</div><div class="tools">'+button('小小庭院','garden')+button('社区商店','shop')+'</div><div class="rule"></div><h3>我的物品</h3>'+Object.entries(items).filter(([k])=>qty(k)>0).map(([k,v])=>`<div class="journal-row"><div><b>${v[0]} × ${qty(k)}</b><small>${k==='bench'||k==='lamp'?'可布置家具':'可收藏或赠送'}</small></div>${['bench','lamp'].includes(k)?button(S.decor[k]?'已布置':'布置','decorate',`data-id="${k}"`,S.decor[k]):['flower','pink'].includes(k)?button('出售','sell',`data-id="${k}"`):''}</div>`).join('')}
if(page==='book'){h=`<h3>生活手账 · ${Object.keys(S.album).length}/${Object.keys(memories).length}</h3><div class="collection">${Object.entries(memories).map(([id,m])=>`<article style="${S.album[id]?'':'opacity:.48'}"><span class="badge-art">${S.album[id]?m[2]:'·'}</span><strong>${m[0]}</strong><small>${S.album[id]?'第 '+(S.album[id].day+1)+' 天':m[1]}</small></article>`).join('')}</div><h3>最近的小事</h3>${S.diary.slice(0,14).map(r=>`<div class="log"><small>第 ${r.day+1} 天</small> ${esc(r.text)}</div>`).join('')}`}
if(page==='settings'){h=`<h3>设置</h3><p>自动保存于当前浏览器。${saveOK?'存档正常。':'存档失败，请导出备份。'}</p><div class="tools">${button('导出存档','export')}${button('导入存档','import')}${button('玩法说明','guide')}</div><div class="rule"></div><small>重制实验版使用独立存档，原版进度不会被覆盖。</small><p><a href="index.html">返回原版香香城堡</a></p>`}
if($('#content')._last!==h){$('#content').innerHTML=h;$('#content')._last=h}
}
canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;let ev=daySurprise();if(S.map==='town'&&!S.foundDays?.[day()]&&Math.abs(x-ev.x)<17&&Math.abs(y-ev.y)<20){walkTo(ev.x,ev.y+8,surprise);return}let p=visible.slice().reverse().find(z=>Math.abs(x-z.x)<18&&y>=z.y-39&&y<=z.y+13);if(p){walkTo(p.x+13,p.y,()=>talk(p.p.id));return}let sp=maps[S.map].spots.find(s=>Math.abs(x-s.x)<47&&y>=s.y-72&&y<=s.y+18);if(sp)walkTo(sp.x,sp.y+26,()=>spotAction(sp));else walkTo(x,y)});
canvas.addEventListener('keydown',e=>{let d={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[e.key];if(d){e.preventDefault();walkTo(S.walk.x+d[0],S.walk.y+d[1])}});
$('#mapButton').addEventListener('click',mapSheet);
$('#advance').addEventListener('click',()=>{tick(30);observe();commit()});
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.speed!==undefined){S.speed=+b.dataset.speed;carry=0;commit();return}if(b.dataset.page){page=b.dataset.page;dirty=true;renderUI();return}let a=b.dataset.action,id=b.dataset.id,k=b.dataset.item,i=Number(b.dataset.i);if(!a)return;
if(a==='surprise')return surprise();if(a==='close')return close();if(a==='maplist')return mapSheet();if(a==='map')return changeMap(id);if(a==='garden')return garden();if(a==='shop')return shop();
if(a==='observe'){let before=Object.keys(S.album).length;observe();if(Object.keys(S.album).length===before)note('今天的风景已经很美了。换个时间或地点看看吧。');return commit()}
if(a==='find'){const p=byId(id);if(!p)return;changeMap(schedule(p)[0]);S.focus=id;note('去找'+p.name);return commit()}
if(a==='giftlist')return giftList(id);
if(a==='gift'){if(!byId(id)||!items[k]||qty(k)<1)return;add(k,-1);improve(id,8);log('送给'+byId(id).name+'一份'+items[k][0]+'。');note(byId(id).name+'很开心！');commit();return talk(id)}
if(a==='invite'){const p=byId(id);if(!p)return;return open(title('和'+p.name+'约个时间','不需要一直在线，约定会在下一游戏日完成。')+`<div class="tools">${['散步','读书','野餐'].map(t=>button(t,'plan',`data-id="${id}" data-kind="${t}"`,!!S.plan)).join('')}</div>${S.plan?'<p>已有一个约定，先享受这次相聚吧。</p>':''}`)}
if(a==='plan'){if(S.plan||!byId(id)||!['散步','读书','野餐'].includes(b.dataset.kind))return;S.plan={id,title:b.dataset.kind,day:day()};log('和'+byId(id).name+'约好明天一起'+S.plan.title+'。');close();note('约定好啦');return commit()}
if(a==='buy'){if(!items[id]||S.coins<items[id][1]||S.decor[id])return;S.coins-=items[id][1];add(id);commit();return shop()}
if(a==='seedtype'){if(['seed','cosmos'].includes(id))selectedSeed=id;return garden()}
if(['sow','water','harvest'].includes(a)){if(!Number.isInteger(i)||i<0||i>2)return;let bed=S.beds[i];if(a==='sow'&&!bed&&qty(selectedSeed)>0){add(selectedSeed,-1);S.beds[i]={type:selectedSeed,growth:0,need:selectedSeed==='seed'?2:3,watered:-1};note('种下一颗小小的种子')}if(a==='water'&&bed&&bed.watered!==day()){bed.watered=day();note('浇水啦')}if(a==='harvest'&&bed&&bed.growth>=bed.need){add(bed.type==='cosmos'?'pink':'flower');add(bed.type);S.beds[i]=null;collect('bloom');log('庭院收获了一束花。')}commit();return garden()}
if(a==='decorate'){if(!['bench','lamp'].includes(id)||qty(id)<1||S.decor[id])return;add(id,-1);S.decor[id]=true;collect('home');return commit()}
if(a==='sell'){if(!['flower','pink'].includes(id)||qty(id)<1)return;add(id,-1);S.coins+=items[id][1];return commit()}
if(a==='place'){if(id==='cook'&&once('cook')){add('cake');note('做了一份小蛋糕。')}else if(id==='study'&&once('study')){S.coins+=12;note('获得12枚研究收入。')}else if(id==='tea'){if(qty('tea')>0){add('tea',-1);note('喝完一杯热茶，真舒服。')}else note('坐在窗边休息了一会儿。')}else note('享受这一刻。');log('在'+maps[S.map].short+'度过了悠闲的时光。');tick(id==='rest'?30:10);observe();close();return commit()}
if(a==='guide')return open(title('怎样游玩','观察也可以是一种玩法。')+'<p>点击地面行走，点击建筑探索，点击角色交流。通过小礼物、约定、种花和旅行收集回忆。每天自动收入25枚城堡币，时间可暂停或加速。没有失败条件，也没有签到惩罚。</p>');
if(a==='export'){const blob=new Blob([JSON.stringify(S)],{type:'application/json'}),u=URL.createObjectURL(blob),link=document.createElement('a');link.href=u;link.download='xiangxiang-little-days-save.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000);return}
if(a==='import'){open(title('恢复存档','仅支持小日子版本的存档。')+'<input id="importFile" type="file" accept=".json,application/json">');$('#importFile').onchange=async e=>{try{let d=JSON.parse(await e.target.files[0].text());if(d.v!==1||!d.bag||!maps[d.map]||d.beds?.length!==3||!Array.isArray(d.diary)||!Number.isFinite(d.minute)||!Number.isFinite(d.coins))throw Error();if(!confirm('用此备份替换小日子存档？'))return;S=Object.assign(initial(),d);S.walk={x:240,y:146};positions.clear();route=[];pending=null;commit();close();note('存档已恢复')}catch{note('无法读取存档')}}}
});
document.addEventListener('visibilitychange',()=>{save();lastTime=performance.now();carry=0});
window.addEventListener('pagehide',save);
function frame(now){let dt=Math.min(100,now-lastTime);lastTime=now;if(!document.hidden&&!$('#sheet').open&&S.speed>0){carry+=dt*S.speed;if(carry>=2500){carry-=2500;tick(10);observe();save()}}if(now-lastFrame>=1000/30){lastFrame=now;paint(now);renderUI()}requestAnimationFrame(frame)}

const scale=2.5;
canvas.width=W*scale;canvas.height=H*scale;g.setTransform(scale,0,0,scale,0,0);g.imageSmoothingEnabled=true;
const C={ink:'#3d615e',white:'#fffdf3',blue:'#8ccfe9',navy:'#436b85',grass:'#9bce79',leaf:'#59a675',light:'#b7df91',path:'#f9efdc',shadow:'#538c6c',coral:'#e97870',wood:'#c39170',glass:'#8ecbd5'};
function shape(fn,fill,stroke=null,w=1.4){g.beginPath();fn();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.lineJoin='round';g.lineCap='round';g.stroke()}}
function ellipse(x,y,rx,ry,c,edge=null,w=1.2){shape(()=>g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2),c,edge,w)}
function rr(x,y,w,h,r,c,edge=null,lw=1.2){shape(()=>g.roundRect(x,y,w,h,Math.min(r,w/2,h/2)),c,edge,lw)}
function line(points,c,w=1.5){shape(()=>{points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))},null,c,w)}
function polygon(points,c,edge=null,w=1.4){shape(()=>{points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()},c,edge,w)}
function curve(fn,fill,edge,w){shape(fn,fill,edge,w)}
function bush(x,y,z=1,col='#78ba76'){g.save();g.translate(x,y);g.scale(z,z);ellipse(0,1,15,4,'#598e6440');curve(()=>{g.moveTo(-14,0);g.bezierCurveTo(-23,-8,-13,-19,-5,-15);g.bezierCurveTo(-3,-24,9,-22,12,-13);g.bezierCurveTo(24,-14,24,0,13,3);g.closePath()},col,'#568e68',1);ellipse(-7,-11,4,2,'#d5e7a2');g.restore()}
function tree2(x,y,z=1,v=0){g.save();g.translate(x,y);g.scale(z,z);ellipse(5,1,22,5,'#4b846347');rr(-3,-27,7,29,3,'#bb8966','#82694e',1.1);line([[1,-12],[-10,-23]],'#9e7354',3);line([[2,-15],[12,-26]],'#9e7354',3);let c=['#65b67c','#78c58c','#e5a08b','#71b7a2'][v%4],hi=['#a7d994','#b7e2a4','#f4c0ae','#a8d7c2'][v%4];curve(()=>{g.moveTo(-23,-18);g.bezierCurveTo(-34,-28,-28,-43,-17,-45);g.bezierCurveTo(-17,-60,5,-64,13,-53);g.bezierCurveTo(31,-54,37,-36,26,-28);g.bezierCurveTo(34,-12,14,-9,4,-15);g.bezierCurveTo(-9,-6,-23,-9,-23,-18);g.closePath()},c,'#4f9b72',1.25);curve(()=>{g.moveTo(-18,-37);g.bezierCurveTo(-16,-51,0,-53,8,-45)},null,hi,4);ellipse(19,-34,4,2.5,hi);g.restore()}
function daisy(x,y,col='#fff8dd',s=1){g.save();g.translate(x,y);g.scale(s,s);line([[0,3],[0,-4]],'#579769',1.5);for(let j=0;j<5;j++){let a=j*Math.PI*2/5;ellipse(Math.cos(a)*2.3,-5+Math.sin(a)*2.3,1.7,1.7,col)}ellipse(0,-5,1.5,1.5,'#edb85e');g.restore()}
function cloud(x,y,z=1){g.save();g.translate(x,y);g.scale(z,z);curve(()=>{g.moveTo(-28,1);g.bezierCurveTo(-38,-7,-24,-15,-14,-13);g.bezierCurveTo(-10,-28,12,-28,18,-13);g.bezierCurveTo(33,-18,43,-6,34,1);g.closePath()},'#ffffffed');g.restore()}
function window2(x,y,w=17,h=16){rr(x-1,y-1,w+2,h+2,3,'#fffdfa','#708e85');rr(x+1,y+1,w-2,h-2,2,night()?'#ffdf91':'#a9dce8');line([[x+w/2,y+1],[x+w/2,y+h-1]],'#fffdf4',1.5);line([[x+1,y+h/2],[x+w-1,y+h/2]],'#fffdf4',1.5);rr(x-3,y+h,w+6,3,1,'#cfb49a')}
function door2(x,y,w=17,h=25){rr(x,y,w,h,4,'#7bb6ab','#557f78');rr(x+3,y+3,w-6,h-4,2,'#91cabe');ellipse(x+w-4,y+h*.6,1.2,1.2,'#fdf1bd')}
function pot2(x,y,c='#e9958a'){polygon([[x-5,y-6],[x+5,y-6],[x+3.5,y+3],[x-3.5,y+3]],c,'#ad776a',.7);ellipse(x-3,y-9,4,4,'#73b883');ellipse(x+3,y-11,4,6,'#8dca90')}
function seat(x,y,z=1){g.save();g.translate(x,y);g.scale(z,z);ellipse(0,5,16,3,'#588e6450');rr(-13,-8,26,6,2,'#dfab85','#98745b');rr(-15,0,30,5,2,'#e9ba8e','#98745b');line([[-10,4],[-10,9]],'#8b7667',2);line([[10,4],[10,9]],'#8b7667',2);g.restore()}
function littleFence(x,y,n=4){line([[x,y-3],[x+n*8,y-3]],'#f8f6e6',3);for(let j=0;j<=n;j++){rr(x+j*8-1.5,y-8,3,13,1,'#fffcf3','#a8bba3',.6)}}
function sign(x,y,t){g.font='600 8px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';let w=Math.min(124,g.measureText(t).width+12);rr(x-w/2,y-7,w,13,5,'#fffefaeb','#87b39c',.6);g.fillStyle='#345d56';g.fillText(t,x,y,w-6)}
function roof2(x,y,w,h,color=C.coral,side='#c75f66'){polygon([[x-6,y+h],[x+w/2,y],[x+w+5,y+h]],color,'#aa6a67',1.2);polygon([[x+w/2,y],[x+w/2+15,y-6],[x+w+20,y+h-8],[x+w+5,y+h]],side,'#aa6a67',1);curve(()=>{g.moveTo(x+1,y+h-2);g.lineTo(x+w/2,y+4);g.lineTo(x+w-1,y+h-2)},null,'#f6a69a',2.4);for(let i=1;i<=3;i++){let q=i/4,yy=y+h*q;line([[x+w/2-w*q*.47,yy],[x+w/2+w*q*.47,yy]],'#b96b694a',.9)}}
function building2(x,y,t){
g.save();g.translate(x,y);ellipse(4,4,46,10,'#53866838');
if(t==='park'){curve(()=>{g.moveTo(-43,-17);g.bezierCurveTo(-59,-38,-18,-53,11,-44);g.bezierCurveTo(45,-44,57,-24,39,-7);g.bezierCurveTo(20,8,-24,1,-43,-17);g.closePath()},'#a8e3e0','#61b2b2',2.5);curve(()=>{g.moveTo(-35,-19);g.bezierCurveTo(-13,-12,2,-31,25,-22)},null,'#e4faf3',2);ellipse(9,-18,5,2.6,'#6fb5a0');ellipse(9,-19,2,2,'#f8e9a1');tree2(-38,-6,.7,1);tree2(42,-13,.72,0);seat(4,4,.85);daisy(-24,6,'#fff5c4');g.restore();return}
if(t==='garden'||t==='tea'){rr(-50,-48,100,57,14,'#d0e6ab','#8cbd80');for(let i=0;i<3;i++){let xx=-43+i*29;rr(xx,-36,25,34,6,'#d4a984','#ac8e73');rr(xx+3,-33,19,27,5,'#987c69');const b=t==='garden'?S.beds[i]:{type:'seed',growth:2,need:2};if(b){for(let j=0;j<Math.max(1,Math.min(3,b.growth+1));j++){let px=xx+6+j*6,py=-12-j%2*6;if(b.growth>=b.need)daisy(px,py,b.type==='cosmos'?'#ef91bc':'#fff7cd',1.25);else{line([[px,py],[px,py-8]],'#8ccc7a',2);ellipse(px-3,py-6,3,1.6,'#8ac880');ellipse(px+3,py-8,3,1.5,'#b8df8b')}}}else{for(let j=0;j<3;j++)line([[xx+5,-27+j*6],[xx+19,-27+j*6]],'#b49a7f',.8)}}littleFence(-48,-44,5);if(S.decor.bench&&t==='garden')seat(35,8,.85);g.restore();return}
if(t==='bbq'){rr(-31,-31,62,34,11,'#b9c5d0','#6d8995');rr(-27,-28,54,20,6,'#67818a');for(let i=0;i<6;i++)line([[-20+i*8,-25],[-20+i*8,-11]],'#d1e0d9',1.4);for(let i=0;i<4;i++)ellipse(-17+i*11,-19,4,3,'#e28c71');line([[-19,2],[-19,8]],'#6e8c91',3);line([[19,2],[19,8]],'#6e8c91',3);seat(-38,4,.7);g.restore();return}
if(['bed','kitchen','sofa','catbed','wheel','door'].includes(t)){interior2(t);g.restore();return}
const l=-38,top=-44,w=76,h=45;
rr(l,top,w,h,3,'#fff5e5','#b6a59b',1);polygon([[38,top],[53,top-9],[53,-8],[38,1]],'#d6d8c7','#a4aaa0',1);
if(t==='house'||t==='chinese'){roof2(l,top-25,w,29,t==='chinese'?'#769caa':C.coral,t==='chinese'?'#587f96':'#cc6573');if(t==='house'){rr(23,-72,10,18,1,'#e1a493','#bd7f73');rr(21,-74,14,4,1,'#eab4a7')}window2(-29,-30,18,18);window2(15,-30,15,18);door2(-9,-25,18,26);ellipse(0,-43,5,5,'#f1c0a1','#bd9b87');line([[-2,-44],[0,-40],[2,-44]],'#fff4d5',1.1);pot2(-35,-2);pot2(32,-2,'#bfa9d8');littleFence(-48,5,3)}
else if(['cafe','shop','street'].includes(t)){let ac=t==='cafe'?'#f08c83':t==='shop'?'#72b5a0':'#d7a4c5';rr(-42,-51,84,8,3,'#719c99','#628b88');rr(-26,-43,52,10,3,'#fff8e4','#c0b8a7');if(t==='cafe'){rr(-5,-40,9,5,2,'#ba8b76');curve(()=>{g.moveTo(4,-39);g.quadraticCurveTo(9,-41,6,-36)},null,'#ba8b76',1.2)}else{for(let j=0;j<3;j++)ellipse(-7+j*7,-38,2.5,2.5,['#e38e87','#9aca91','#e8c379'][j])}polygon([[-43,-30],[43,-30],[37,-16],[-37,-16]],ac,'#a99e90',1);for(let i=0;i<5;i++)polygon([[-34+i*17,-30],[-25+i*17,-30],[-22+i*17,-16],[-31+i*17,-16]],'#fff8e9');for(let j=0;j<8;j++)ellipse(-32+j*9,-16,5,3,j%2?'#fff8e9':ac);window2(-29,-13,34,12);door2(17,-17,15,18);if(t==='cafe'){ellipse(-43,5,9,3,'#cbaa8b','#977d69');line([[-43,8],[-43,14]],'#977d69',2);ellipse(-43,2,2,2,'#f9f0dd')}else{rr(-42,-4,17,10,2,'#e6b68c','#ae8a6c');for(let j=0;j<3;j++)ellipse(-39+j*5,-5,3,3,['#e4897b','#f2ca82','#9ac88a'][j])}}
else if(t==='station'){polygon([[-43,-49],[43,-49],[54,-57],[-27,-57]],'#75acb7','#588c9c');rr(-43,-49,86,9,3,'#679dad','#538997');rr(-15,-36,30,12,3,'#edf8ef','#96b6ad');ellipse(0,-30,4.5,4.5,'#fffdf3','#7e9c99');line([[0,-33],[0,-30],[2,-29]],'#547c80',1);window2(-30,-23,13,15);window2(18,-23,13,15);door2(-12,-23,24,24);rr(-46,5,92,9,3,'#b3c3c5');line([[-47,6],[47,6]],'#788d92',1.2);line([[-47,12],[47,12]],'#788d92',1.2)}
else{let ac=t==='library'?'#dca6a6':t==='lab'?'#8ebacc':'#91bca4';rr(-41,-49,82,8,2,ac,'#729d98');polygon([[40,-49],[54,-56],[54,-48],[40,-41]],'#7c9e9c');for(let i=0;i<3;i++){window2(-31+i*22,-35,14,12);if(i!==1)window2(-31+i*22,-16,14,11)}door2(-7,-16,14,17);pot2(-37,1);pot2(34,1)}
g.restore();
}
function interior2(t){
if(t==='bed'){rr(-37,-46,74,48,8,'#d9b69f','#ac968e');rr(-33,-42,66,41,6,'#fff9f0');rr(-29,-39,25,13,5,'#ffffff','#dbded2');rr(4,-39,25,13,5,'#ffffff','#dbded2');rr(-32,-23,64,23,6,'#b8d5df','#92b7c5');line([[-27,-18],[27,-18]],'#e9f4f3',2)}
if(t==='kitchen'){rr(-42,-45,84,40,6,'#e6c6aa','#b9a38f');rr(-44,-46,88,16,4,'#f6f7ed','#bdc8bb');rr(-34,-43,24,10,3,'#9bbdc8');rr(17,-43,18,10,3,'#8ba1a4');for(let j=0;j<3;j++){rr(-37+j*25,-27,22,19,3,'#fff4e7','#c7b5a4');ellipse(-19+j*25,-17,1,1,'#a08e7e')}rr(-16,-6,32,10,4,'#d9b29c')}
if(t==='sofa'){rr(-39,-39,78,32,11,'#a7c9be','#89b4aa');rr(-32,-32,64,22,8,'#c3dfd1');rr(-39,-30,11,22,5,'#90bcb0');rr(28,-30,11,22,5,'#90bcb0');rr(-23,-34,12,11,3,'#e9aeac');rr(12,-34,12,11,3,'#f5d795');ellipse(0,1,23,10,'#e2c3a4','#ba9d8b');if(S.decor.lamp){line([[41,-6],[41,-39]],'#a5a89b',2);polygon([[32,-43],[50,-43],[55,-28],[27,-28]],'#f9dda1','#d2b87d');ellipse(41,-6,7,2,'#9aab9e')}}
if(t==='catbed'){ellipse(0,-12,32,19,'#ddb2c2','#b892a5');ellipse(0,-13,25,13,'#f9d9dd');rr(-11,-20,22,13,5,'#fff4eb');daisy(22,-3,'#fff5ca')}
if(t==='wheel'){ellipse(0,-24,24,24,'#c9e1d2','#87b8b0',3);ellipse(0,-24,19,19,'#e8f0e5','#9cc4be');let a=performance.now()/350;for(let j=0;j<4;j++){let z=a+j*Math.PI/2;line([[0,-24],[Math.cos(z)*18,-24+Math.sin(z)*18]],'#b2d1c8',1.5)}ellipse(0,-24,3,3,'#8ab4a9');line([[0,0],[0,5]],'#9fb2aa',3);rr(-18,4,36,5,2,'#c5b6a0')}
if(t==='door'){rr(-22,-47,44,48,4,'#dac6af','#bda594');door2(-18,-43,36,44);rr(-26,3,52,10,4,'#b2d8c1','#8ebfa7')}
}
const scenicPalettes={town:['#a7d991','#8ac47e','#75b48a'],campus:['#b7dea8','#99cda0','#7ab5a1'],toyo:['#b5ddd0','#98cbb3','#76b9b0'],nagoya:['#b7d99b','#9bc786','#6aa88a'],shanghai:['#b9d7b0','#9fceb7','#77b6aa'],suzhou:['#b4dfbd','#8fcbb6','#70b9b2'],hangzhou:['#b7e3b1','#91cc9e','#68afa0'],kayo:['#c1dfa5','#a0cf8a','#83b59e']};
function lane(fn,w=22){curve(fn,null,'#a6c595',w+3);curve(fn,null,'#faf3e5',w);curve(fn,null,'#fffaf0',w*.62)}
let savedPlate=null,plateKey='';
function basePlate(){
let room=S.map==='room',sea=season(),pc=scenicPalettes[S.map]||scenicPalettes.town;
if(room){rect(0,0,W,H,'#f4e9da');rect(0,0,W,64,'#e6f0e7');rect(0,59,W,5,'#c7d9cd');for(let y=70;y<H;y+=18){line([[0,y],[W,y]],'#e1ccbb',.65);for(let x=y%36?0:32;x<W;x+=64)line([[x,y],[x,y+18]],'#e1ccbb',.7)}rr(184,7,112,45,8,'#fffdf1','#afc4b9',2);rr(190,13,100,33,4,night()?'#67859d':'#b2e1ee');curve(()=>{g.moveTo(190,44);g.quadraticCurveTo(209,16,232,39);g.quadraticCurveTo(264,13,290,42);g.lineTo(290,46);g.lineTo(190,46);g.closePath()},'#a9d1ad');line([[240,13],[240,46]],'#fffdf2',3);line([[191,28],[289,28]],'#fffdf2',3);rr(145,121,190,45,20,'#e4bfc5');rr(151,126,178,35,17,'#f0d5d7');for(let j=0;j<8;j++)ellipse(165+j*21,143,2,2,'#fff2ed');pot2(13,59,'#e0a5b6');pot2(466,59,'#c7b3d9')}
else{
let grass=sea===3?'#dbe9dc':sea===2?'#bad8a0':pc[0];rect(0,0,W,H,grass);
let sky=night()?'#527991':rain()?'#b3d4de':hour()>=17?'#f1c4d2':'#a9def1';rect(0,0,W,46,sky);
if(night()){ellipse(414,17,11,11,'#fff1c4');ellipse(419,13,10,10,sky)}else if(!rain()){ellipse(416,17,12,12,'#fff6c7');cloud(95,17,.64);cloud(302,12,.45)}
curve(()=>{g.moveTo(0,40);g.quadraticCurveTo(52,10,100,38);g.quadraticCurveTo(178,14,241,40);g.quadraticCurveTo(310,9,380,36);g.quadraticCurveTo(447,20,480,38);g.lineTo(480,59);g.lineTo(0,59);g.closePath()},sea===3?'#c4dbd4':pc[2]);
curve(()=>{g.moveTo(0,53);g.quadraticCurveTo(104,29,180,53);g.quadraticCurveTo(295,31,395,52);g.quadraticCurveTo(450,35,480,52);g.lineTo(480,78);g.lineTo(0,78);g.closePath()},sea===3?'#c9e0d7':pc[1]);
const waterMap=['suzhou','hangzhou','shanghai'].includes(S.map);if(waterMap){curve(()=>{g.moveTo(0,53);g.bezierCurveTo(130,40,270,79,480,51);g.lineTo(480,75);g.bezierCurveTo(280,96,125,64,0,81);g.closePath()},'#9fdcdd','#7fc4c8',1);for(let i=0;i<12;i++)line([[i*41,62+i%3*5],[i*41+11,62+i%3*5]],'#e4f5eb',1.3)}else for(let i=0;i<15;i++)tree2(i*35-5,56,.43,(i+sea)%4);
for(let i=0;i<6;i++){let x=[80,240,400][i%3],y=i<3?103:220;ellipse(x,y-4,53,25,sea===3?'#e6eee5':'#bce0a4');}
lane(()=>{g.moveTo(-5,142);g.bezierCurveTo(108,122,180,159,250,143);g.bezierCurveTo(340,127,410,155,485,142)},27);
lane(()=>{g.moveTo(-5,253);g.quadraticCurveTo(230,238,485,253)},23);
for(const xx of [151,311])lane(()=>{g.moveTo(xx,66);g.bezierCurveTo(xx+5,125,xx-8,175,xx,288)},17);
for(const xx of [80,240,400]){lane(()=>{g.moveTo(xx,108);g.quadraticCurveTo(xx+5,125,xx,137)},12);lane(()=>{g.moveTo(xx,224);g.quadraticCurveTo(xx-3,240,xx,251)},12)}
for(let i=0;i<44;i++){let x=(i*89+i*i*7+24)%480,y=76+(i*47+i*i*3)%208;if(Math.abs(x-151)<13||Math.abs(x-311)<13||Math.abs(y-142)<18||Math.abs(y-253)<16)continue;if(i%3===0)daisy(x,y,['#fff4c8','#f6c3d0','#e6f6de'][i%3],.75);else{line([[x-2,y+1],[x,y-3],[x+2,y+1]],'#75b17b',.8)}}
for(const [x,y,z,v] of [[10,121,.75,0],[120,111,.58,1],[175,112,.48,0],[290,115,.54,1],[333,111,.5,2],[471,121,.76,0],[9,226,.83,1],[128,229,.54,0],[176,232,.5,2],[292,227,.56,0],[338,228,.55,1],[469,230,.83,0],[17,283,.9,0],[463,283,.85,1]])tree2(x,y,z,sea===2?2:v);
bush(15,166,.8);bush(468,164,.85);bush(220,278,.75);bush(353,277,.8);seat(455,180,.66);seat(28,181,.65);daisy(23,202,'#f3aac0');daisy(459,204,'#fff9ca');}
for(const sp of maps[S.map].spots){building2(sp.x,sp.y,sp.art);sign(sp.x,sp.y+15,sp.label)}
}
backdrop=function(){let key=[S.map,season(),night(),hour()>=17,rain(),JSON.stringify(S.beds),JSON.stringify(S.decor)].join('|');if(key===plateKey&&savedPlate){g.drawImage(savedPlate,0,0,W,H);return}basePlate();plateKey=key;try{if(!savedPlate){savedPlate=document.createElement('canvas');savedPlate.width=canvas.width;savedPlate.height=canvas.height}let p=savedPlate.getContext('2d');p.clearRect(0,0,savedPlate.width,savedPlate.height);p.drawImage(canvas,0,0)}catch{savedPlate=null}};
const complexion={xiang:'#f5b2a8',kou:'#ffe1c2',xixi:'#b9b8c4',peng:'#e3b58b',bai:'#fff2e7',zhai:'#f4c4ba'};
const costume={xiang:'#eb897d',kou:'#79b5ce',xixi:'#b0aebd',peng:'#f0d1a0',bai:'#e0a8cb',zhai:'#92c5a4',moli:'#b9a5da',salt:'#88b8c4',malai:'#e3a5bd'};
sprite=function(p,x,y,walking=false,frame=0,player=false){g.save();g.translate(x,y);let bob=walking?Math.abs(Math.sin(frame/90))*1.7:Math.sin(frame/800+p.id.length)*.45;let step=walking?Math.sin(frame/90)*2:0;ellipse(0,0,12,3.5,'#43745a42');g.translate(0,-bob);
let c=complexion[p.id]||p.color,shirt=costume[p.id]||p.shirt,edge='#7a6763',animal=['cat','ham'].includes(p.kind),blink=(Math.floor(frame/100)+p.id.length*13)%57<2;
if(p.kind==='cat'){curve(()=>{g.moveTo(8,-6);g.bezierCurveTo(20,-7,18,-22,11,-20)},null,'#9995a5',4);ellipse(0,-9,9,8,c,edge,.9);ellipse(-4,-1,4,2.5,c,edge,.8);ellipse(5,-1,4,2.5,c,edge,.8);polygon([[-10,-23],[-11,-36],[-2,-30]],c,edge,1);polygon([[10,-23],[11,-36],[2,-30]],c,edge,1);polygon([[-9,-28],[-9,-33],[-5,-30]],'#e0b1bb');polygon([[9,-28],[9,-33],[5,-30]],'#e0b1bb');ellipse(0,-24,13,11,c,edge,1.05);ellipse(-6,-24,1.7,2.6,'#4f5667');ellipse(6,-24,1.7,2.6,'#4f5667');ellipse(0,-20,2.3,1.6,'#b77f88');curve(()=>{g.moveTo(0,-18);g.quadraticCurveTo(-2,-15,-4,-18);g.moveTo(0,-18);g.quadraticCurveTo(2,-15,4,-18)},null,'#746b78',.8);for(let j=0;j<2;j++){line([[-9,-21+j*3],[-15,-23+j*4]],'#8d8290',.8);line([[9,-21+j*3],[15,-23+j*4]],'#8d8290',.8)}}
else if(p.kind==='ham'){ellipse(-8,-24,5,6,c,edge,1);ellipse(8,-24,5,6,c,edge,1);ellipse(-8,-24,2.5,3,'#efc4b7');ellipse(8,-24,2.5,3,'#efc4b7');ellipse(0,-13,12,14,c,edge,1);ellipse(0,-8,8,9,'#fff0d6');ellipse(-5,-18,1.5,2.2,'#594e52');ellipse(5,-18,1.5,2.2,'#594e52');ellipse(0,-14,1.7,1.1,'#b77a78');ellipse(-7,-10,3,3,c);ellipse(7,-10,3,3,c);ellipse(-5,-1,3,2,'#e6ba9b',edge,.7);ellipse(5,-1,3,2,'#e6ba9b',edge,.7)}
else{ellipse(-5,-2+step,3.8,3.2,'#756e71',edge,.6);ellipse(5,-2-step,3.8,3.2,'#756e71',edge,.6);rr(-8,-16,16,15,5,shirt,edge,.85);ellipse(-9,-10+step/2,3.2,4.6,c,edge,.8);ellipse(9,-10-step/2,3.2,4.6,c,edge,.8);
if(p.kind==='pig'){ellipse(-10,-29,6,7,c,edge,1);ellipse(10,-29,6,7,c,edge,1);ellipse(-10,-30,3,4,'#eaa6ab');ellipse(10,-30,3,4,'#eaa6ab');ellipse(0,-23,15,12,c,edge,1.1);ellipse(-11,-20,2.4,1.6,'#ef9ba6');ellipse(11,-20,2.4,1.6,'#ef9ba6');ellipse(0,-18,6,4,p.id==='kou'?'#f3b6a5':'#eda3a1','#c48380',.8);ellipse(-2,-18,.9,1.4,'#a87377');ellipse(2,-18,.9,1.4,'#a87377');if(p.id==='xiang'){curve(()=>{g.moveTo(-6,-11);g.quadraticCurveTo(0,-6,6,-11)},null,'#fff0e7',1.3)}}
else{let hair=['#554a4c','#6a5149','#483e45','#745849'][p.id.length%4];if(p.kind==='long'||p.kind==='pony')ellipse(p.kind==='pony'?9:0,-21,p.kind==='pony'?8:15,14,hair,edge,.8);ellipse(0,-24,13,12,c,edge,1);curve(()=>{g.moveTo(-13,-24);g.bezierCurveTo(-18,-43,18,-44,13,-24);g.quadraticCurveTo(8,-30,2,-32);g.quadraticCurveTo(-4,-25,-13,-24);g.closePath()},hair,edge,.9);if(p.kind==='bun')ellipse(7,-37,6,5,hair,edge,.8);if(p.kind==='glass'){rr(-9,-26,8,6,2,null,'#72676c',.9);rr(1,-26,8,6,2,null,'#72676c',.9);line([[-1,-23],[1,-23]],'#72676c',.8)}ellipse(-9,-19,2,1.4,'#e9a1a2');ellipse(9,-19,2,1.4,'#e9a1a2');curve(()=>{g.moveTo(-2,-18);g.quadraticCurveTo(0,-15,2,-18)},null,'#916e6a',.8)}
if(blink){line([[-7,-25],[-4,-25]],'#524b50',1.3);line([[4,-25],[7,-25]],'#524b50',1.3)}else{ellipse(-5.5,-25,1.5,2.2,'#524b50');ellipse(5.5,-25,1.5,2.2,'#524b50');ellipse(-5.8,-25.7,.4,.5,'#fffdf6');ellipse(5.2,-25.7,.4,.5,'#fffdf6')}}
if(player){curve(()=>{g.moveTo(-4,-43);g.quadraticCurveTo(0,-37,4,-43);g.closePath()},'#ffe7a0','#bfaa73',.8)}
if(!player&&p.id===S.focus){curve(()=>{g.moveTo(-2,-44);g.bezierCurveTo(-9,-48,-5,-53,0,-49);g.bezierCurveTo(5,-53,9,-48,2,-44);g.closePath()},'#f18e9d','#df7d8b',.65)}
g.restore()};
text=function(t,x,y,col,bg,size=8){sign(x,y,t)};
const oldPaint=paint;
paint=function(now){oldPaint(now);if(S.map!=='room'&&!rain()&&!night()){let xx=(now/28)%540-30,yy=27+Math.sin(now/1400)*3;for(let i=0;i<3;i++)curve(()=>{let x=xx-i*12,y=yy+i%2*6;g.moveTo(x-4,y);g.quadraticCurveTo(x-2,y-4,x,y);g.quadraticCurveTo(x+2,y-4,x+4,y)},null,'#678c98',1.1)}};


const surprisePool=[
 {name:'草地上的蝴蝶',text:'一只小蝴蝶停在花丛边，轻轻拍动翅膀。',item:'seed',icon:'butterfly',x:204,y:178},
 {name:'西西的小礼物',text:'西西在公园边发现了一朵花，把它留给了你。',item:'flower',icon:'flower',x:111,y:183},
 {name:'街角的茶香',text:'咖啡馆今天准备了一杯热茶，邀请你稍作休息。',item:'tea',icon:'tea',x:205,y:161},
 {name:'一封小小的信',text:'信箱里出现了一封祝你今天愉快的明信片。',item:'cosmos',icon:'letter',x:114,y:148},
 {name:'庭院的小蜗牛',text:'一只小蜗牛慢慢爬过石头，旁边有颗小种子。',item:'seed',icon:'snail',x:272,y:187},
 {name:'午后的小蛋糕',text:'街区的小店把今日的点心分给了路过的朋友。',item:'cake',icon:'cake',x:366,y:163}
];
memories.butterfly=['花间蝴蝶','在小世界里遇见一只蝴蝶。','✿'];
memories.letter=['小小来信','收到一封意外的信。','◇'];
memories.snail=['慢慢来','发现庭院里的蜗牛。','♧'];
function daySurprise(){return surprisePool[((day()%surprisePool.length)+surprisePool.length)%surprisePool.length]}
function surprise(){if(S.map!=='town')return;S.foundDays??={};if(S.foundDays[day()])return;let ev=daySurprise();S.foundDays[day()]=true;add(ev.item);if(memories[ev.icon])collect(ev.icon);log(ev.name+'：'+ev.text);commit();open(title(ev.name,ev.text)+'<div class="surprise-reward"><span>获得</span><b>'+items[ev.item][0]+' × 1</b></div><div class="tools">'+button('收藏这份小幸福','close','class="primary"')+'</div>');}
const oldSunnyPaint=paint;
paint=function(now){oldSunnyPaint(now);if(S.map!=='town'||S.foundDays?.[day()])return;const ev=daySurprise(),x=ev.x,y=ev.y+Math.sin(now/380)*1.8;g.save();g.translate(x,y);ellipse(0,4,11,3,'#578b6b38');if(ev.icon==='butterfly'){const w=4+Math.abs(Math.sin(now/100))*4;ellipse(-4,-7,w,5,'#eca5cc','#b77caa',.8);ellipse(4,-7,w,5,'#e5b2dd','#b77caa',.8);ellipse(-3,-2,4,4,'#f4c9dd');ellipse(3,-2,4,4,'#f4c9dd');line([[0,-11],[0,1]],'#8b7190',1.2)}else if(ev.icon==='flower'){daisy(0,-1,'#f6a5ba',1.8)}else if(ev.icon==='tea'){rr(-7,-11,14,12,4,'#fffdf2','#8faf9e');ellipse(0,-10,5,2,'#bb937c');curve(()=>{g.moveTo(7,-8);g.quadraticCurveTo(15,-9,7,-2)},null,'#8faf9e',1.2)}else if(ev.icon==='letter'){rr(-10,-12,20,14,2,'#fff8e6','#b1a0a2');line([[-9,-11],[0,-3],[9,-11]],'#b1a0a2',1);ellipse(6,-8,2,2,'#e899a9')}else if(ev.icon==='snail'){ellipse(2,-4,8,5,'#b8d4a2','#7c9c79');ellipse(-2,-9,6,6,'#e7b08f','#bc927f');curve(()=>{g.moveTo(-2,-9);g.bezierCurveTo(6,-15,-7,-15,-4,-5)},null,'#b98a78',1);line([[8,-5],[11,-12]],'#7c9c79',1.2)}else{rr(-8,-11,16,12,3,'#f6d5be','#c2a192');rr(-8,-11,16,5,3,'#fff1ed');ellipse(0,-12,3,2.4,'#ed8b93')}g.restore();const a=.5+Math.sin(now/240)*.5;g.save();g.globalAlpha=.45+a*.55;line([[x+13,y-17],[x+13,y-9]],'#fff9d7',1.7);line([[x+9,y-13],[x+17,y-13]],'#fff9d7',1.7);g.restore()};

const offline=Math.max(0,Date.now()-(Number(S.lastSeen)||Date.now()));if(S.speed>0&&offline>2500){let n=Math.min(144,Math.floor(offline*S.speed/2500));if(n>0)tick(n*10)}observe();commit();requestAnimationFrame(frame);
})();
