(function(){
'use strict';
// Gameplay only: no map, portrait, CSS, sprite or core economy replacement.
const D=()=>Math.floor(S.minute/1440), get=id=>S.characters.find(c=>c.id===id);
const flowers={daisy:['雏菊',2],cosmos:['波斯菊',3],lavender:['薰衣草',3],sunflower:['向日葵',4]};
const memories86={
 dawn:['清晨的第一束光','清晨的天空值得留念。','spark',0,2],
 sunset:['晚霞的颜色','在黄昏收藏温柔的天空。','spark',2,5],
 rain:['雨声里的小世界','下雨时，城堡有另一种美。','home',4,3],
 stars:['星光小记','在夜里静静欣赏天空。','spark',3,4],
 moon:['月圆之夜','收藏十五日的赏月时光。','spark',8,4],
 meteor:['流星划过天空','遇见难得一见的流星雨。','spark',11,5],
 visitor:['特别的小访客','与来访小动物相遇的回忆。','cat',6,1],
 friend:['说好了，一起见面','第一次如约相聚。','chat',7,2],
 bloom:['第一束花','在小庭院收获了第一束花。','heart',8,1],
 bouquet:['花束里的心意','将亲手种的花送给了伙伴。','heart',9,3],
 daisy:['雏菊花谱','收获雏菊。','heart',0,2],
 cosmos:['波斯菊花谱','收获波斯菊。','heart',1,3],
 lavender:['薰衣草花谱','收获薰衣草。','heart',2,4],
 sunflower:['向日葵花谱','收获向日葵。','spark',3,5],
 surprise:['平凡日子的惊喜','发现第一件日常小惊喜。','spark',5,1]
};
function state(){let a=S.littleLife86;if(!a||a.v!==1)S.littleLife86=a={v:1,seeds:3,beds:[null,null,null],flowers:{},cards:{},daily:null,appointment:null,lastGardenDay:D()};return a}
function remember(key,ids=[],caption=''){let a=state();if(!memories86[key]||a.cards[key])return false;a.cards[key]={minute:S.minute,participants:[...new Set(ids.filter(Boolean))],caption};log('香香城堡收藏了回忆印章：「'+memories86[key][0]+'」。','milestone');return true}
function finish(msg){save();renderDynamic();if(msg)notify(msg)}
const btn=(label,action,extra='',disabled=false)=>'<button type="button" data-life86="'+action+'" '+extra+(disabled?' disabled':'')+'>'+label+'</button>';
function dialog(html){if($('#dialog').open)$('#dialogBody').innerHTML=html;else openDialog(html)}
function nearScene(){let sc=placeView?.sc||scene();return {sc,env:environment(S.minute,sc.city||sc.campus||'community')}}
function candidates(){let {sc,env}=nearScene();if(tab==='room'||tab==='awards'||placeView&&document.querySelector('#map')?.classList.contains('detail-indoor'))return [];let found=[];if(env.period==='dawn')found.push('dawn');if(env.period==='dusk')found.push('sunset');if(env.period==='night'&&env.weather==='sunny')found.push('stars');if(/drizzle|downpour|thunderstorm/.test(env.weather))found.push('rain');if(env.moonFestival)found.push('moon');if(env.meteor)found.push('meteor');if(scenePeople(sc).some(p=>!!visitorEncounter(p)))found.push('visitor');return found}
function capture(){let a=state(),possible=candidates().filter(k=>!a.cards[k]);if(!possible.length)return notify('此刻没有新的风景回忆，换个时间再看看。');let k=possible.at(-1),{sc}=nearScene();remember(k,scenePeople(sc).map(p=>p.id),sc.title+' · '+memories86[k][0]);a.seeds+=1;finish('收藏了「'+memories86[k][0]+'」，获得1颗种子。')}
const surpriseRows=[
 ['花丛里的小发现','在花丛边找到一颗种子。','seed'],
 ['小店的温暖心意','社区商店送来一份小小的生活礼券。','coin'],
 ['庭院的来信','收到一份邀请大家慢慢生活的小卡片。','seed'],
 ['公园的美好时光','散步时发现了一颗可以带回家的种子。','seed'],
 ['街角的小惊喜','社区分享了一份小小的生活礼券。','coin']
];
function daily(){let a=state();return a.daily?.day===D()?a.daily:null}
function eligibleSurprise(){let {sc,env}=nearScene();if(sc.travel||sc.campus||sc.residential||sc.kayo||tab==='room'||tab==='awards'||env.period==='night')return false;return true}
function discover(){let a=state();if(daily()||!eligibleSurprise())return notify('今天的小惊喜已经收藏，或暂时不在社区。');let row=surpriseRows[worldRoll(D(),86)%surpriseRows.length],family=S.characters.filter(isFamily),p=family.find(c=>c.id===sel().id)||family[0];if(!p)return;let reward=row[2]==='seed'?'1颗种子':'3枚城堡币';if(row[2]==='seed')a.seeds++;else p.coins+=3;a.daily={day:D(),title:row[0],reward};remember('surprise',[p.id]);log('香香城堡：'+row[0]+'，获得'+reward+'。');finish('发现小惊喜 · '+reward);dialog('<h2>'+row[0]+'</h2><p>'+row[1]+'</p><div class="card"><b>获得 '+reward+'</b></div><div class="actions">'+btn('收下心意','close')+'</div>')}
function garden(){let a=state();dialog('<h2>小小庭院</h2><p class="muted">种花不需要签到。居民在家时会帮忙照料，花朵不会枯萎。</p><p>种子：'+a.seeds+'颗</p>'+a.beds.map((b,i)=>'<div class="card"><b>花坛 '+(i+1)+'</b>'+(!b?'<div class="actions">'+Object.entries(flowers).map(([k,f])=>btn(f[0],'plant','data-bed="'+i+'" data-flower="'+k+'"',a.seeds<1)).join('')+'</div>':'<p>'+flowers[b.type][0]+' · '+(b.growth>=flowers[b.type][1]?'已经盛开':b.growth+'/'+flowers[b.type][1]+' 日')+'</p><div class="actions">'+(b.growth>=flowers[b.type][1]?btn('收获','harvest','data-bed="'+i+'"'):btn(b.watered===D()?'今天已浇水':'浇水','water','data-bed="'+i+'"',b.watered===D()))+'</div>')+'</div>').join('')+'<div class="card"><b>我的花束</b><p>'+Object.entries(flowers).map(([k,f])=>f[0]+' × '+(a.flowers[k]||0)).join(' · ')+'</p><div class="actions">'+btn('送给伙伴','flowers','',!Object.values(a.flowers).some(n=>n>0))+'</div></div>')}
function plant(i,k){let a=state();if(!Number.isInteger(i)||i<0||i>=3||!flowers[k]||a.beds[i]||a.seeds<1)return false;a.seeds--;a.beds[i]={type:k,growth:0,watered:D()};return true}
function water(i){let b=state().beds[i];if(!b||b.growth>=flowers[b.type][1]||b.watered===D())return false;b.watered=D();return true}
function harvest(i){let a=state(),b=a.beds[i];if(!b||b.growth<flowers[b.type][1])return false;let k=b.type;a.beds[i]=null;a.flowers[k]=(a.flowers[k]||0)+1;a.seeds++;remember('bloom',S.characters.filter(isFamily).map(c=>c.id));remember(k,[]);return true}
function flowerGift(){let a=state(),sender=S.characters.find(c=>c.id===sel().id&&isFamily(c))||S.characters.find(isFamily);if(!sender)return;dialog('<h2>送一束亲手种的花</h2><form id="life86Flower"><label>花束<select id="life86FlowerType">'+Object.entries(flowers).filter(([k])=>a.flowers[k]>0).map(([k,f])=>'<option value="'+k+'">'+f[0]+'</option>').join('')+'</select></label><label>赠送给<select id="life86Receiver">'+S.characters.filter(c=>c.id!==sender.id).map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>').join('')+'</select></label><button type="submit" class="primary">送出花束</button></form>');$('#life86Flower').onsubmit=e=>{e.preventDefault();let k=$('#life86FlowerType').value,p=get($('#life86Receiver').value);if(!p||p===sender||!flowers[k]||!(a.flowers[k]>0))return;a.flowers[k]--;relation(sender,p,3);p.mood=clamp(p.mood+4);remember('bouquet',[sender.id,p.id]);log(sender.name+'送给'+p.name+'亲手种的'+flowers[k][0]+'。','gift');$('#dialog').close();finish('花束已送出')}}
const planNames={walk:['散步','一起聊聊散步时看到的风景','walk'],tea:['喝茶','一起喝茶，分享生活中的小事','easy'],read:['读书','交换最近读到的有趣内容','read']};
function planDialog(){let a=state();if(a.appointment){let q=a.appointment;dialog('<h2>小小约定</h2><p>'+esc(get(q.from)?.name||'')+'和'+esc(get(q.to)?.name||'')+'约好'+planNames[q.kind][0]+'。</p><p class="muted">从明天起，等双方自然相遇且有空时实现；不会打断工作或旅行。</p>'+btn('取消约定','cancelplan'));return}
let c=sel(),others=S.characters.filter(p=>p.id!==c.id&&sameSite(c,p)&&!eventOf(p));if(!others.length)others=S.characters.filter(p=>p.id!==c.id&&isFamily(c)&&isFamily(p));if(!others.length)return notify('附近暂时没有合适的伙伴。');dialog('<h2>约个时间</h2><p class="muted">不必指定时间，等双方有空时自然相聚。</p><form id="life86Plan"><label>伙伴<select id="life86Partner">'+others.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('')+'</select></label><label>想一起做什么<select id="life86PlanKind">'+Object.entries(planNames).map(([k,p])=>'<option value="'+k+'">'+p[0]+'</option>').join('')+'</select></label><button type="submit" class="primary">约好啦</button></form>');$('#life86Plan').onsubmit=e=>{e.preventDefault();let p=get($('#life86Partner').value),k=$('#life86PlanKind').value;if(a.appointment||!p||p===c||!planNames[k])return;a.appointment={from:c.id,to:p.id,kind:k,at:(D()+1)*1440+480,expires:(D()+4)*1440};log(c.name+'和'+p.name+'约好有空时一起'+planNames[k][0]+'。');$('#dialog').close();finish('约定已记录')}}
function ready(p){return p&&personalFree(p)&&!personalScene(p)&&!paidWorkAction(p.action)}
function advanceLife(){let a=state(),d=D();if(a.lastGardenDay<d){for(let b of a.beds)if(b&&b.watered>=a.lastGardenDay&&b.watered<d)b.growth=Math.min(flowers[b.type][1],b.growth+1);a.lastGardenDay=d}
if(S.minute%60===0&&S.minute%1440>=420&&S.minute%1440<1260&&S.characters.some(c=>isFamily(c)&&c.familyRole==='pig'&&c.location==='castle'&&lifeEventFree(c)&&!paidWorkAction(c.action)))for(let b of a.beds)if(b&&b.growth<flowers[b.type][1]&&b.watered!==d)b.watered=d;
let q=a.appointment;if(!q)return;let p=get(q.from),r=get(q.to);if(!p||!r||!planNames[q.kind]||S.minute>=q.expires){a.appointment=null;log('小小约定暂时没有合适的时间，留待下次相聚。');return}if(S.minute<q.at||S.minute%60!==0||S.minute%1440<480||S.minute%1440>=1260||!ready(p)||!ready(r)||!sameSite(p,r)||coupleTiff(p,r))return;
let info=planNames[q.kind],group=info[2],rows=PERSONAL_SCENES[group];if(!rows?.length)return;for(let c of [p,r]){c.personalScene={group,index:0,site:personalSite(c),until:S.minute+40};c.lastPersonalScene=S.minute;c.mood=clamp(c.mood+4)}relation(p,r,3);a.appointment=null;log(p.name+'和'+r.name+'如约相聚，'+info[1]+'。');remember('friend',[p.id,r.id])}
const originalTick=tick;tick=function(){state();originalTick();advanceLife()};
const originalBook=bookChapters;bookChapters=function(){let pages=originalBook(),a=state(),keys=Object.keys(memories86);for(let i=0;i<keys.length;i+=6){let list=keys.slice(i,i+6);pages.push({key:'little-life86:'+i,title:i===0?'天空与四季':i===6?'小小幸福': '花朵与惊喜',subtitle:'随手收藏，不必完成任务',items:list.map(k=>{let m=memories86[k],r=a.cards[k];return {key:'little86:'+k,name:m[0],...sealProfile([m[3],m[4],0,m[0]]),icon:stampSketches[m[2]],unlocked:!!r,record:r,caption:r?.caption||m[1]}})})}return pages};
const originalLive=live;live=function(){let a=state(),today=daily(),newSky=candidates().some(k=>!a.cards[k]),pending=a.appointment,ripe=a.beds.some(b=>b&&b.growth>=flowers[b.type][1]);let summary=pending?'已有1个小约定':ripe?'庭院有花盛开啦':today?'今天的小惊喜已收藏':eligibleSurprise()?'社区有一份小惊喜':'慢慢观察今天的生活';let html='<div class="card"><b>生活小记</b><p class="muted">'+summary+'</p><div class="actions">'+(eligibleSurprise()&&!today?btn('发现小惊喜','discover'):'')+(newSky?btn('收藏此刻','capture'):'')+btn('小小庭院','garden')+btn(pending?'查看约定':'约个时间','plan')+'</div></div>';return html+originalLive()};
document.addEventListener('click',e=>{let b=e.target.closest('button[data-life86]');if(!b||b.disabled)return;let i=Number(b.dataset.bed);switch(b.dataset.life86){case 'close':$('#dialog').close();break;case 'discover':discover();break;case 'capture':capture();break;case 'garden':garden();break;case 'plan':planDialog();break;case 'cancelplan':state().appointment=null;$('#dialog').close();finish('约定已取消');break;case 'plant':if(plant(i,b.dataset.flower))finish('种下了一颗种子');garden();break;case 'water':if(water(i))finish('浇水啦');garden();break;case 'harvest':if(harvest(i))finish('收获了一束花');garden();break;case 'flowers':flowerGift();break}});
window.CastleLocale?.add?.('生活小记|暮らしの小さな記録\n小小庭院|小さな庭\n约个时间|約束する\n查看约定|約束を見る\n发现小惊喜|小さなサプライズ\n收藏此刻|今を記録する\n今天已浇水|水やり済み\n浇水|水やり\n收获|収穫\n雏菊|デイジー\n波斯菊|コスモス\n薰衣草|ラベンダー\n向日葵|ひまわり\n送给伙伴|友だちに贈る\n天空与四季|空と四季\n小小幸福|小さな幸せ\n花朵与惊喜|花とサプライズ\n取消约定|約束を取り消す\n小小约定|小さな約束\n约好啦|約束する\n收下心意|受け取る');
state();advanceLife();save();renderDynamic();
})();