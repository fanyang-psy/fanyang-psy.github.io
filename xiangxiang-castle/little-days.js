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
const weather=()=>['晴','多云','小雨','晴'][(Math.floor(S.minute/360)+day()*3)%4], rain=()=>weather()==='小雨';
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
function locationFor(p){let [m,id,act]=schedule(p);if(m!==S.map)return null;let sp=maps[m].spots.find(x=>x.id===id)||maps[m].spots[0];const peers=roster.filter(q=>{let a=schedule(q);return a[0]===m&&a[1]===id}),i=peers.indexOf(p),n=Math.min(5,peers.length),row=Math.floor(i/5);return {x:sp.x+((i%5)-(n-1)/2)*23,y:Math.min(271,sp.y+27+row*15),act}}
function paint(now){
g.clearRect(0,0,W,H);backdrop();
visible=[];let draw=[];
for(const p of roster){const dest=locationFor(p);if(!dest){positions.delete(p.id);continue}let pos=positions.get(p.id);if(!pos){pos={x:dest.x,y:dest.y};positions.set(p.id,pos)}let dx=dest.x-pos.x,dy=dest.y-pos.y,dist=Math.hypot(dx,dy),moving=dist>1;if(moving){pos.x+=dx*Math.min(1,1.1/dist);pos.y+=dy*Math.min(1,1.1/dist)}draw.push({p,x:pos.x,y:pos.y,moving,act:dest.act})}
if(route.length){let goal=route[0],dx=goal.x-S.walk.x,dy=goal.y-S.walk.y,d=Math.hypot(dx,dy);if(d<=2){S.walk={...goal};route.shift();if(!route.length&&pending){let fn=pending;pending=null;fn();}}else{S.walk.x+=dx*1.9/d;S.walk.y+=dy*1.9/d}}
draw.push({p:{id:'player',name:'你',kind:'human',color:'#ead0a0',shirt:'#e5b760'},x:S.walk.x,y:S.walk.y,moving:route.length>0,player:true});
draw.sort((a,b)=>a.y-b.y);
for(const z of draw){sprite(z.p,Math.round(z.x),Math.round(z.y),z.moving,now,z.player);if(!z.player){visible.push(z);if(z.p.id===S.focus||z.p.id==='xiang'||z.p.id==='kou'||z.p.id==='xixi'||z.p.id==='peng')text(z.p.name,z.x,z.y+7,'#394a38','#f5e6b8',7)}}
if(night()){rect(0,0,W,H,'#263e6770');if(S.map!=='room')for(let i=0;i<12;i++){let x=12+i*43%W,y=5+i*11%23;rect(x,y,1+(i%3===0),1,'#f1dc9a')} }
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
open(title(p.name,esc(p.trait))+`<p>${esc(line)}</p><div class="rule"></div><small>亲密度 ${rel(id)} / 100</small><div class="meter"><i style="width:${rel(id)}%"></i></div><div class="tools">${button('送礼','giftlist',`data-id="${id}"`)}${button('约个时间','invite',`data-id="${id}"`)}${button('再见','close')}</div>`)}
function giftList(id){const p=byId(id);if(!p)return;const a=['tea','cake','book','flower','pink'].filter(x=>qty(x)>0);open(title('送给'+p.name,'选择一份喜欢的小礼物。')+(a.length?a.map(k=>`<div class="journal-row"><b>${items[k][0]} ×${qty(k)}</b>${button('赠送','gift',`data-id="${id}" data-item="${k}"`)}</div>`).join(''):'<p>背包里还没有礼物，去商店看看吧。</p>'))}
function shop(){open(title('社区商店','购买种子、礼物或家具。')+Object.entries(items).filter(([k])=>!['flower','pink'].includes(k)).map(([k,v])=>`<div class="journal-row"><div><b>${v[0]}</b><small>${v[1]} 城堡币 · 已有 ${qty(k)}</small></div>${button('购买','buy',`data-id="${k}"`,S.coins<v[1]||(S.decor[k]===true))}</div>`).join(''))}
function garden(){open(title('小小庭院','浇水后，下一游戏日长大。忘记也不会枯萎。')+`<div class="tools">${button('雏菊种子 ×'+qty('seed'),'seedtype','data-id="seed" '+(selectedSeed==='seed'?'class="active"':''))}${button('波斯菊种子 ×'+qty('cosmos'),'seedtype','data-id="cosmos" '+(selectedSeed==='cosmos'?'class="active"':''))}</div><div class="bed-grid">${S.beds.map((b,i)=>b?`<div class="journal-row" style="display:block"><b>花坛 ${i+1}</b><small>${b.growth>=b.need?'盛开了':b.growth+'/'+b.need}</small>${button(b.growth>=b.need?'收获':b.watered===day()?'已浇水':'浇水',b.growth>=b.need?'harvest':'water',`data-i="${i}"`,b.growth<b.need&&b.watered===day())}</div>`:`<div class="journal-row" style="display:block"><b>花坛 ${i+1}</b><small>空花坛</small>${button('播种','sow',`data-i="${i}"`,qty(selectedSeed)<1)}</div>`).join('')}</div>`)}
function spotAction(sp){if(!sp)return;if(sp.id==='station')return mapSheet();if(sp.id==='home'&&S.map==='town')return changeMap('room');if(sp.id==='door')return changeMap('town');if(sp.id==='shop')return shop();if(sp.id==='garden'&&S.map==='town')return garden();
let actions={cafe:['坐下来喝茶','tea'],park:['散步看风景','walk'],bed:['休息一会儿','rest'],sofa:['在客厅放松','rest'],kitchen:['做一份点心','cook'],wheel:['看彭彭跑步','pet'],cat:['摸摸西西','pet'],bbq:['准备烧烤','cook'],hall:['写研究笔记','study'],lab:['阅读论文','study'],library:['安静阅读','study'],street:['逛逛街巷','walk']};
const a=actions[sp.id]||['看看这里','walk'];open(title(sp.label,'一个可以慢慢停留的地方。')+`<div class="tools">${button(a[0],'place','data-id="'+a[1]+'"')} ${button('返回','close')}</div>`)}
function UIOverview(){let m=maps[S.map];$('#overview').innerHTML=`<div><span class="eyebrow">OUR LITTLE WORLD</span><h3>${m.short}</h3><small>第 ${day()+1} 天 · ${seasonName()}季</small></div><div class="rule"></div><div class="wallet">${S.coins}<span> 城堡币</span></div><p class="overview-note"><small>没有必须完成的任务，今天也可以什么都不做。</small></p>`}
function renderUI(){if(!dirty)return;dirty=false;$('#date').textContent='第 '+(day()+1)+' 天 · '+seasonName();$('#clock').textContent=fmt();$('#weather').textContent=weather()+(night()?' · 夜':'');$('#location').textContent=maps[S.map].name;$('#mapButton').textContent=maps[S.map].short;document.querySelectorAll('[data-speed]').forEach(b=>b.classList.toggle('active',+b.dataset.speed===S.speed));document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));UIOverview();
let h='';
if(page==='today'){let available=roster.filter(p=>schedule(p)[0]===S.map);let p=available.find(p=>p.id===S.focus)||available[0];h=`<span class="eyebrow">TODAY / 此刻</span><h3>${p?esc(p.name)+' · '+esc(schedule(p)[2]):'安静的街区'}</h3><p><small>${p?esc(p.line):'可以随意走走，或去别处看看朋友。'}</small></p><div class="tools">${button('去散步','maplist')}${button('照料庭院','garden')}${button('留张回忆','observe')}</div>${S.plan?`<div class="rule"></div><p>约定：明天和${esc(byId(S.plan.id)?.name)}一起${esc(S.plan.title)}</p>`:''}<div class="rule"></div><small>${S.diary[0]?esc(S.diary[0].text):''}</small>`}
if(page==='people'){h='<h3>伙伴</h3><small>点击名字即可了解伙伴，去所在街区找他们。</small>'+roster.map(p=>{const [m,,act]=schedule(p);return `<div class="journal-row"><div><b>${p.name}</b><small>${maps[m]?.short||''} · ${act} · ${rel(p.id)}</small></div>${button('去看看','find',`data-id="${p.id}"`)}</div>`}).join('')}
if(page==='bag'){h='<h3>背包</h3>'+Object.entries(items).filter(([k])=>qty(k)>0).map(([k,v])=>`<div class="journal-row"><div><b>${v[0]} × ${qty(k)}</b><small>${k==='bench'||k==='lamp'?'可布置家具':'可收藏或赠送'}</small></div>${['bench','lamp'].includes(k)?button(S.decor[k]?'已布置':'布置','decorate',`data-id="${k}"`,S.decor[k]):['flower','pink'].includes(k)?button('出售','sell',`data-id="${k}"`):''}</div>`).join('')+`<div class="tools">${button('商店','shop')}${button('庭院','garden')}</div>`}
if(page==='book'){h=`<h3>生活手账 · ${Object.keys(S.album).length}/${Object.keys(memories).length}</h3><div class="collection">${Object.entries(memories).map(([id,m])=>`<article style="${S.album[id]?'':'opacity:.48'}"><span class="badge-art">${S.album[id]?m[2]:'·'}</span><strong>${m[0]}</strong><small>${S.album[id]?'第 '+(S.album[id].day+1)+' 天':m[1]}</small></article>`).join('')}</div><h3>最近的小事</h3>${S.diary.slice(0,14).map(r=>`<div class="log"><small>第 ${r.day+1} 天</small> ${esc(r.text)}</div>`).join('')}`}
if(page==='settings'){h=`<h3>设置</h3><p>自动保存于当前浏览器。${saveOK?'存档正常。':'存档失败，请导出备份。'}</p><div class="tools">${button('导出存档','export')}${button('导入存档','import')}${button('玩法说明','guide')}</div><div class="rule"></div><small>重制实验版使用独立存档，原版进度不会被覆盖。</small><p><a href="index.html">返回原版香香城堡</a></p>`}
if($('#content')._last!==h){$('#content').innerHTML=h;$('#content')._last=h}
}
canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;let p=visible.slice().reverse().find(z=>Math.abs(x-z.x)<15&&y>=z.y-31&&y<=z.y+12);if(p){walkTo(p.x+13,p.y,()=>talk(p.p.id));return}let sp=maps[S.map].spots.find(s=>Math.abs(x-s.x)<47&&y>=s.y-72&&y<=s.y+18);if(sp)walkTo(sp.x,sp.y+26,()=>spotAction(sp));else walkTo(x,y)});
canvas.addEventListener('keydown',e=>{let d={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[e.key];if(d){e.preventDefault();walkTo(S.walk.x+d[0],S.walk.y+d[1])}});
$('#mapButton').addEventListener('click',mapSheet);
$('#advance').addEventListener('click',()=>{tick(30);observe();commit()});
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.speed!==undefined){S.speed=+b.dataset.speed;carry=0;commit();return}if(b.dataset.page){page=b.dataset.page;dirty=true;renderUI();return}let a=b.dataset.action,id=b.dataset.id,k=b.dataset.item,i=Number(b.dataset.i);if(!a)return;
if(a==='close')return close();if(a==='maplist')return mapSheet();if(a==='map')return changeMap(id);if(a==='garden')return garden();if(a==='shop')return shop();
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
const offline=Math.max(0,Date.now()-(Number(S.lastSeen)||Date.now()));if(S.speed>0&&offline>2500){let n=Math.min(144,Math.floor(offline*S.speed/2500));if(n>0)tick(n*10)}observe();commit();requestAnimationFrame(frame);
})();
