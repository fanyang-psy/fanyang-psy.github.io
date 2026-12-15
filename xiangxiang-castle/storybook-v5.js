(function storybook(){
 'use strict';
 const loc=(zh,ja)=>window.CastleLocale?.lang==='ja'?ja:zh;
 const tx=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const day=()=>Math.max(0,Math.floor(S.minute/1440));
 const hour=()=>Math.floor(S.minute%1440/60);
 const region=()=>{const sc=scene();return sc.city||sc.campus||'community'};
 const plants=[
 {id:'daisy',name:['雏菊','デイジー'],color:'#f8e8b4',center:'#d4a34c',days:2},
 {id:'cosmos',name:['波斯菊','コスモス'],color:'#ce8392',center:'#dab258',days:3},
 {id:'lavender',name:['薰衣草','ラベンダー'],color:'#9a92b6',center:'#8574a2',days:3},
 {id:'sunflower',name:['向日葵','ヒマワリ'],color:'#e3b74c',center:'#855c45',days:4}
 ];
 const motifs=[
 {id:'morning',name:['清晨的第一束光','朝のひとすじの光'],hint:['清晨 5–8 时，在户外看看天空。','朝5〜8時、屋外で空を眺めよう。'],icon:'sun',test:()=>hour()>=5&&hour()<8},
 {id:'night',name:['晚安，香香城堡','おやすみ、シャンシャン城'],hint:['晚上 20 时以后，在户外看看星空。','20時以降、屋外で夜空を眺めよう。'],icon:'moon',test:()=>hour()>=20||hour()<5},
 {id:'rain',name:['雨落在屋檐上','軒先の雨音'],hint:['在下雨或下雪的户外收集天气回忆。','雨や雪の日に屋外で思い出を集めよう。'],icon:'rain',test:()=>/rain|drizzle|downpour|snow|thunderstorm/i.test(environment(S.minute,region()).weather||'')},
 {id:'home',name:['家里的小小幸福','お家の小さな幸せ'],hint:['在房间里，观察一位在家的居民。','お部屋で、家にいる住人を見守ろう。'],icon:'house',test:()=>tab==='room'&&residentAtHome(sel())},
 {id:'outing',name:['陌生街巷的明信片','知らない街の絵はがき'],hint:['到访大学、好友的城市或旅行目的地。','大学、友だちの街、旅先を訪ねよう。'],icon:'flag',test:()=>{const sc=scene();return !!(sc.travel||sc.campus||sc.residential||sc.kayo)}},
 {id:'together',name:['今天也在一起','今日も一緒に'],hint:['在同一场景里找到香香猪与口水猪。','同じ場所でふたりを見つけよう。'],icon:'heart',test:()=>{const p=scenePeople(scene());return p.some(c=>c.kind==='pig1'&&isFamily(c))&&p.some(c=>c.kind==='pig2'&&isFamily(c))}},
 ];
 const name=p=>loc(...p.name);
 function store(){
   const a=S.storybook5;
   if(!a||a.version!==1||!Array.isArray(a.beds)||!Array.isArray(a.album)||!Array.isArray(a.harvests)){
     S.storybook5={version:1,seeds:3,beds:[null,null,null],album:[],harvests:[]};
   }
   const st=S.storybook5;
   st.seeds=Number.isFinite(st.seeds)?Math.max(0,Math.floor(st.seeds)):3;
   return st;
 }
 const outdoor=()=>tab!=='room'&&tab!=='awards'&&!placeView;
 function available(m){return (m.id==='home'||outdoor())&&m.test()}
 function canCapture(m){return available(m)&&!store().album.some(a=>a.day===day()&&a.id===m.id)}
 function gardenStage(b){return !b?0:Math.min(3,Math.floor((b.growth||0)*3/plants.find(p=>p.id===b.type).days))}
 function updateBeds(){
   const st=store();for(const b of st.beds){if(!b)continue;
     if(day()>b.lastDay){if(b.watered===b.lastDay)b.growth=Math.min(plants.find(p=>p.id===b.type).days,b.growth+1);b.lastDay=day()}
   }
 }
 const mark=(id)=>({sun:'<circle cx="24" cy="24" r="8"/><path d="M24 4v8m0 24v8M4 24h8m24 0h8M10 10l6 6m16 16 6 6M10 38l6-6m16-16 6-6"/>',moon:'<path d="M34 37A17 17 0 1 1 19 8c-3 15 3 24 15 29Z"/><path d="m36 9 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z"/>',rain:'<path d="M7 24c-3-8 5-14 12-10 3-12 21-9 21 3 9 5 5 12-2 12H9c-4 0-5-3-2-5Z"/><path d="m14 33-3 7m14-7-3 7m14-7-3 7"/>',house:'<path d="m5 22 19-16 19 16M10 20v22h28V20M20 42V29h9v13M15 23h5"/>',flag:'<path d="M12 43V5c11-7 15 9 28 2v20c-13 7-17-9-28-2"/>',heart:'<path d="M24 41C18 35 5 26 5 16c0-12 15-13 19-3 5-10 19-9 19 3 0 10-13 20-19 25Z"/>',leaf:'<path d="M10 39C6 19 21 8 40 8c0 19-11 34-30 31Zm0 0 21-21M23 25l-1-9m5 5 9 1"/>',book:'<path d="M24 11c-7-7-13-7-20-5v32c7-2 13-2 20 5 7-7 13-7 20-5V6c-7-2-13-2-20 5Zm0 0v32M9 15l8 2m-8 7 8 2m14-9 8-2m-8 11 8-2"/>'})[id]||'';
 const icon=id=>'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+mark(id)+'</svg>';
 const seedLabel=()=>loc('种子','種');
 const palette=()=>[['#c7dac7','#d7e2b3','#8ba483','#e8cf98'],['#c5ded8','#c6d9a4','#779e72','#ebcb8f'],['#dfd5bd','#d6c398','#9b9569','#d3a270'],['#d8e2e3','#e1e8dd','#9cafa3','#c7bdad']][Math.floor(day()/10)%4];
 function plantArt(x,y,b){
   const stage=gardenStage(b),p=b&&plants.find(v=>v.id===b.type);
   let out=`<g transform="translate(${x} ${y})" stroke="#526c50" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">`;
   if(!b)return out+'<path d="M-9 0q9-4 18 0" stroke="#8d7557" opacity=".5"/></g>';
   if(stage===0)return out+'<path d="M0 0q-3-11-12-12Q-11-2 0 0M0 0q5-10 12-9Q10 0 0 0" fill="#7c9c69"/></g>';
   const h=stage===1?29:stage===2?52:65;
   out+=`<path d="M0 0Q-7 -${h/2} 0 -${h}" fill="none"/><path d="M-2 -16q-22-14-24-4 10 14 24 4M-3 -29q19-17 24-8-7 15-24 8" fill="#88a375"/>`;
   if(stage===2)out+=`<ellipse cx="0" cy="-${h}" rx="9" ry="13" fill="${p.color}"/>`;
   if(stage===3){
     if(p.id==='lavender'){for(let i=0;i<5;i++)out+=`<ellipse cx="${i%2?5:-5}" cy="${-h+i*8}" rx="6" ry="10" fill="${p.color}" stroke="#746987"/>`;}
     else{const n=p.id==='sunflower'?12:8,rad=p.id==='sunflower'?15:11;for(let i=0;i<n;i++)out+=`<ellipse cx="0" cy="${-rad}" rx="6" ry="11" transform="translate(0 ${-h}) rotate(${i*360/n})" fill="${p.color}" stroke="#987c5d" stroke-width="1.4"/>`;out+=`<circle cy="-${h}" r="${p.id==='sunflower'?11:7}" fill="${p.center}" stroke="#987c5d" stroke-width="1.3"/>`;}
   }
   return out+'</g>';
 }
 function gardenArt(){
   const [sky,grass,tree,soil]=palette(),night=hour()>=20||hour()<5;
   const st=store();
   let stars=night?Array.from({length:13},(_,i)=>`<circle cx="${25+(i*83)%690}" cy="${14+(i*47)%105}" r="${i%3===0?2:1}" fill="#f6e7bd"/>`).join(''):'';
   return `<svg class="sb-garden-art" viewBox="0 0 720 375" role="img" aria-label="${loc('手绘庭院','手描きの庭')}">
   <defs><pattern id="sb-grain" width="19" height="19" patternUnits="userSpaceOnUse"><path d="M2 4l2-1M13 14l3-1M5 17l1-2" stroke="#695a42" stroke-width=".7" opacity=".14"/></pattern></defs>
   <rect width="720" height="375" fill="${night?'#43576a':sky}"/>${stars}
   <circle cx="590" cy="68" r="36" fill="${night?'#f6e9bf':'#f4d9a2'}" stroke="${night?'#d3c7a7':'#c4a778'}" stroke-width="2"/>
   <path d="M0 151Q83 86 185 145T377 138 558 132 720 118V375H0Z" fill="${night?'#536f6c':tree}" opacity=".76"/>
   <path d="M0 185Q175 151 350 183T720 170V375H0Z" fill="${night?'#6e826e':grass}"/>
   <g stroke="#6c6852" stroke-width="2.2" stroke-linejoin="round">
   <path d="M23 218V101M18 101h52M47 101v116" fill="none"/>
   <path d="M18 105Q29 91 65 105L60 125H22Z" fill="#ba815f"/>
   <path d="M65 215V141L120 112l70 32v71Z" fill="#f2dfbd"/>
   <path d="m54 143 65-42 82 41-14 9-67-36-54 35Z" fill="#bd7967"/>
   <path d="M87 214v-42h25v42M139 166h32v28h-32Z" fill="#8e9f90"/>
   <path d="M155 166v28m-16-14h32" fill="none"/>
   <path d="M190 211q45-14 89 0t89 0 89 0 89 0 89 0" fill="none" stroke="#8f8a6c" stroke-width="5"/>
   <path d="M211 179v55m43-57v58m44-59v58m44-59v58m44-59v58m44-59v58m44-59v58m44-59v58m44-59v58m44-59v58" stroke="#e9d6ae" stroke-width="9" stroke-linecap="round"/>
   <path d="M190 201h457M190 222h457" stroke="#c2a983" stroke-width="3" fill="none"/>
   <path d="M641 205q-6-48 2-83" stroke="#795f48" stroke-width="13" fill="none"/>
   <path d="M644 54q-46-22-67 21-38 12-18 52 13 33 55 20 47 33 81-8 44-4 20-48-8-43-71-37Z" fill="${night?'#526d60':tree}"/>
   <path d="M617 108q14-12 28 0m10 13q14-12 28 0" fill="none" stroke="#69815e"/>
   </g>
   <path d="M-20 348q170-37 377 0t385 0v30H0Z" fill="${soil}" opacity=".7"/>
   ${[145,360,575].map((x,i)=>`<g><path d="M${x-78} 278q78-25 156 0l-6 43q-72 20-144 0Z" fill="#987454" stroke="#6f624e" stroke-width="2"/><ellipse cx="${x}" cy="278" rx="78" ry="19" fill="#b59670" stroke="#765f49" stroke-width="2"/><path d="M${x-56} 281q56-12 112 0" stroke="#c8ac82" stroke-width="2" fill="none"/>${plantArt(x,277,st.beds[i])}<rect x="${x-14}" y="312" width="28" height="16" rx="2" fill="#f5e7c6" stroke="#9c896c"/><text x="${x}" y="324" text-anchor="middle" fill="#695b47" font-size="12">${i+1}</text></g>`).join('')}
   <rect width="720" height="375" fill="url(#sb-grain)" pointer-events="none"/></svg>`;
 }
 function postcardArt(m){
   const kind=m.id,night=kind==='night',rain=kind==='rain',home=kind==='home',outing=kind==='outing',together=kind==='together';
   let sky=night?'#42596a':rain?'#a5b8bd':kind==='morning'?'#e5c9a9':'#c6d8c7',hill=night?'#6d877c':'#a5bb94',ground=night?'#82957b':'#cbd5ac';
   let hills='<path d="M0 75Q38 38 90 65T181 61 250 68V140H0Z" fill="'+hill+'"/><path d="M0 101Q80 77 144 100T250 91V140H0Z" fill="'+ground+'"/>';
   let sun=night?'<path d="M196 15a19 19 0 1 0 18 31 19 19 0 0 1-18-31" fill="#f5e3b3"/><g fill="#e6d5ac"><circle cx="36" cy="20" r="2"/><circle cx="88" cy="34" r="1.5"/><circle cx="143" cy="15" r="2"/><circle cx="231" cy="39" r="1.5"/></g>':rain?'<g fill="#d5ddda"><path d="M25 35q-4-16 15-17 9-17 26 0 18 0 14 17Z"/><path d="M150 30q2-20 21-17 14-12 27 6 15-1 16 11Z"/></g><g stroke="#718f99" stroke-width="2" stroke-linecap="round">'+Array.from({length:14},(_,i)=>'<path d="M'+(12+i*17)+' '+(42+i%3*8)+'l-5 11"/>').join('')+'</g>':'<circle cx="194" cy="30" r="19" fill="#f6e4b2" stroke="#c8a77a"/>';
   let cottage='<g stroke="#776952" stroke-width="1.8" stroke-linejoin="round"><path d="M62 112V77l37-28 38 28v35Z" fill="#f2e0bb"/><path d="m55 77 44-35 46 35-8 5-38-29-36 29Z" fill="#bc7b69"/><path d="M89 111V88h19v23M69 83h14v15H69Zm45 0h14v15h-14Z" fill="#8fa89a"/><path d="M118 52V38h8v19" fill="#ac8d72"/></g>';
   let train='<g stroke="#586c65" stroke-width="1.8"><rect x="22" y="83" width="179" height="29" rx="8" fill="#eae1be"/><path d="M22 99h179" stroke="#bd8f65" stroke-width="6"/><path d="M43 89h20v9H43Zm35 0h20v9H78Zm35 0h20v9h-20Zm35 0h20v9h-20Z" fill="#95b5af"/><path d="M9 120h233m-220 5h203" stroke="#7e8171"/><circle cx="50" cy="112" r="5" fill="#6d7162"/><circle cx="171" cy="112" r="5" fill="#6d7162"/></g>';
   let mugs='<g stroke="#866e58" stroke-width="2"><path d="M70 78h44v29q-22 13-44 0Zm61 0h43v29q-22 13-43 0Z" fill="#d9a290"/><path d="M114 86h9q12 6-9 15m60-15h9q12 6-9 15" fill="none"/><path d="M84 72q-6-9 1-15m61 15q-6-9 1-15" stroke="#f6f0d7" stroke-width="3" fill="none"/></g>';
   let windowArt='<rect width="250" height="140" fill="#efe2c4"/><rect x="28" y="11" width="194" height="99" rx="3" fill="#b6c9c3" stroke="#8a8269" stroke-width="3"/><path d="M125 12v98M29 62h193" stroke="#ede1c3" stroke-width="5"/><path d="M0 114h250v26H0Z" fill="#b79373"/>'+mugs;
   return '<svg class="sb-postcard-art" viewBox="0 0 250 140" aria-hidden="true">'+(home?windowArt:'<rect width="250" height="140" fill="'+sky+'"/>'+sun+hills+(outing?train:together?mugs:cottage))+'<path d="M0 136h250" stroke="#b9a787" stroke-width="2"/></svg>';
 }
 function postcard(a){
   const m=motifs.find(v=>v.id===a.id);if(!m)return '';
   return `<article class="sb-postcard">${postcardArt(m)}<div class="sb-postmark">${icon(m.icon)}<small>${loc('第','')} ${a.day+1} ${loc('天','日目')}</small></div><div><b>${name(m)}</b><p>${tx(a.place)} · ${tx(a.clock)}</p><small>${tx(a.note)}</small></div></article>`;
 }
 const controls=document.createElement('section');controls.id='storybook-desk';controls.setAttribute('data-no-translate','');controls.setAttribute('aria-label',loc('城堡手账','暮らしの手帳'));
 const root=document.querySelector('.mapfooter');root.insertAdjacentElement('afterend',controls);
 let viewMode='';let selectedPlant='daisy';let last='';
 function desk(){
   updateBeds();const st=store(),ready=motifs.filter(canCapture),unique=new Set(st.album.map(a=>a.id)).size;
   const text=`<div class="sb-desk-heading"><div class="sb-kicker">${loc('城堡手账','暮らしの手帳')} <span>·</span> ${loc('第','')}${day()+1}${loc('天','日目')}</div><span class="sb-collection">${unique}/${motifs.length} ${loc('主题','テーマ')}</span></div><div class="sb-quick"><button type="button" data-sb="observe" class="sb-feature">${icon(ready.length?'sun':'book')}<span><b>${loc('发现小事','小さな発見')}</b><small>${ready.length?loc('有 '+ready.length+' 张明信片可收集','集められる絵はがき '+ready.length+' 枚'):loc('随时看看新的风景','新しい風景を探そう')}</small></span><span class="sb-chevron">›</span></button><button type="button" data-sb="garden" class="sb-feature">${icon('leaf')}<span><b>${loc('小小庭院','小さな庭')}</b><small>${st.seeds} ${seedLabel()} · ${st.beds.filter(Boolean).length}/3 ${loc('花坛','花壇')}</small></span><span class="sb-chevron">›</span></button></div>`;
   if(text!==last){controls.innerHTML=text;last=text}
 }
 function dialog(content){
   const body=document.querySelector('#dialogBody');
   body.innerHTML='<div class="sb-page" data-no-translate>'+content+'</div>';
   const d=document.querySelector('#dialog');if(!d.open)d.showModal();
 }
 function showObserve(){
   viewMode='observe';const st=store();const ready=motifs.filter(canCapture);
   dialog(`<div class="sb-title"><span class="sb-kicker">FIELD NOTES / 01</span><h2>${loc('今天，发现了什么？','今日、何を見つけた？')}</h2><p>${loc('在不同时间和地点观察，收集独一无二的生活明信片。没有每日任务，也没有错过惩罚。','時間や場所を変えて、暮らしの絵はがきを集めましょう。ノルマも、取り逃しのペナルティもありません。')}</p></div>
   <div class="sb-steps">${motifs.map(m=>{const done=st.album.some(a=>a.day===day()&&a.id===m.id),ok=ready.includes(m);return `<article class="sb-observation ${ok?'sb-ready':''}">${icon(m.icon)}<div><b>${name(m)}</b><small>${loc(...m.hint)}</small></div><button type="button" data-sb="capture" data-id="${m.id}" ${ok?'':'disabled'}>${done?loc('已收藏','収集済み'):ok?loc('收藏','集める'):loc('待发现','未発見')}</button></article>`}).join('')}</div>
   <button type="button" class="sb-wide" data-sb="album">${loc('翻看明信片册','絵はがき帳を開く')} · ${st.album.length}</button>`);
 }
 function showAlbum(){
   viewMode='album';const st=store();
   dialog(`<div class="sb-title"><span class="sb-kicker">POSTCARDS / 02</span><h2>${loc('小日子明信片册','小さな日々の絵はがき')}</h2><p>${loc('每次收藏都会记录当时的时间、地点和观察到的居民状态。','集めた時刻、場所、住人の様子が記録されます。')}</p></div><div class="sb-album">${st.album.length?st.album.slice().reverse().map(postcard).join(''):`<p class="sb-empty">${loc('第一页还是空白的，去看看城堡吧。','最初のページはまだ空白。街を眺めてみよう。')}</p>`}</div><button class="sb-wide" type="button" data-sb="observe">${loc('继续发现','発見に戻る')}</button>`);
 }
 function showGarden(){
   viewMode='garden';updateBeds();const st=store();
   dialog(`<div class="sb-title"><span class="sb-kicker">THE GARDEN / 03</span><h2>${loc('种下慢慢长大的日子','ゆっくり育つ日々')}</h2><p>${loc('每收藏一张明信片获得一颗种子。种花、浇水，下一游戏日才会生长；忘记浇水也不会枯萎。','絵はがき1枚につき種1つ。植えて水をあげると翌ゲーム日に育ちます。水やりを忘れても枯れません。')}</p></div>${gardenArt()}<div class="sb-garden-meta"><b>${st.seeds} ${seedLabel()}</b><span>${loc('已收获','収穫')} ${st.harvests.length} ${loc('束花','束')}</span></div><div class="sb-pickers">${plants.map(p=>`<button type="button" data-sb="plant-choice" data-id="${p.id}" aria-pressed="${selectedPlant===p.id}" class="${selectedPlant===p.id?'sb-selected':''}"><i style="background:${p.color}"></i>${name(p)}<small>${p.days}${loc('天','日')}</small></button>`).join('')}</div><div class="sb-beds">${st.beds.map((b,i)=>{const p=b&&plants.find(p=>p.id===b.type);const bloom=b&&b.growth>=p.days;const watered=b&&b.watered===day();return `<article><b>${loc('花坛','花壇')} ${i+1}</b><small>${!b?loc('空花坛','空いています'):bloom?loc('盛开了！','満開！'):name(p)+' '+b.growth+'/'+p.days}</small><button type="button" data-sb="${!b?'sow':bloom?'harvest':'water'}" data-i="${i}" ${(!b&&st.seeds<=0)||(b&&!bloom&&watered)?'disabled':''}>${!b?loc('播种','種をまく'):bloom?loc('收花','収穫'):watered?loc('已浇水','水やり済み'):loc('浇水','水をあげる')}</button></article>`}).join('')}</div><p class="sb-footnote">${loc('收获的花会永久保存在花束册中。','収穫した花は花束帳に残ります。')}</p><button class="sb-wide" data-sb="bouquets" type="button">${loc('查看花束册','花束帳を見る')}</button>`);
 }
 function showBouquets(){
   viewMode='bouquets';const st=store();
   dialog(`<div class="sb-title"><span class="sb-kicker">FLOWER PRESS / 04</span><h2>${loc('花束册','花束帳')}</h2></div><div class="sb-bouquets">${plants.map(p=>{const n=st.harvests.filter(h=>h.type===p.id).length;return `<article class="${n?'':'sb-locked'}"><svg viewBox="-45 -94 90 105">${plantArt(0,0,{type:p.id,growth:p.days})}</svg><b>${name(p)}</b><small>${loc('收藏','収集')} × ${n}</small></article>`}).join('')}</div><button class="sb-wide" type="button" data-sb="garden">${loc('返回庭院','庭に戻る')}</button>`);
 }
 function commit(){save();desk()}
 document.addEventListener('click',e=>{
   const btn=e.target.closest('[data-sb]');if(!btn||btn.disabled)return;
   const action=btn.dataset.sb;const st=store();updateBeds();
   if(action==='observe')return showObserve();
   if(action==='album')return showAlbum();
   if(action==='garden')return showGarden();
   if(action==='bouquets')return showBouquets();
   if(action==='capture'){
      const m=motifs.find(v=>v.id===btn.dataset.id);if(!m||!canCapture(m))return showObserve();
      const c=sel(),sc=scene(),place=tab==='room'?homeName(c):sc.title;
      st.album.push({id:m.id,day:day(),place:String(place||'香香城堡'),clock:time(S.minute).split(' ').at(-1),note:c.name+' · '+activityText(c)});st.seeds++;commit();showObserve();notify(loc('明信片已收藏，获得一颗种子。','絵はがきを集め、種を1つ獲得しました。'));return;
   }
   if(action==='plant-choice'){if(plants.some(p=>p.id===btn.dataset.id))selectedPlant=btn.dataset.id;return showGarden()}
   const i=Number(btn.dataset.i);if(!Number.isInteger(i)||i<0||i>=3)return;
   const b=st.beds[i];
   if(action==='sow'&&!b&&st.seeds>0){st.seeds--;st.beds[i]={type:selectedPlant,growth:0,lastDay:day(),watered:-1};commit();showGarden()}
   else if(action==='water'&&b&&b.watered!==day()){b.watered=day();commit();showGarden()}
   else if(action==='harvest'&&b&&b.growth>=plants.find(p=>p.id===b.type).days){st.harvests.push({type:b.type,day:day()});st.beds[i]=null;st.seeds++;commit();showGarden();notify(loc('收获了一束花与一颗种子。','花束と種を1つ収穫しました。'))}
 });
 const original=renderDynamic;
 renderDynamic=function(){const result=original.apply(this,arguments);try{desk()}catch(err){console.warn('Storybook desk',err)}return result};
 document.querySelector('#dialog').addEventListener('close',()=>{viewMode='';desk()});
 const brand=document.querySelector('.brand .stamp');if(brand){brand.innerHTML='<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M13 49V28L32 13l19 15v21H13Z" fill="#f5e5c2" stroke="#4e604d" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 29 32 9l24 20" stroke="#4e604d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 49V35h10v14M18 31h6v7h-6m22-7h6v7h-6" stroke="#4e604d" stroke-width="2" fill="#b3c6a3"/><path d="M44 16v-7h6v13" stroke="#4e604d" stroke-width="2"/><path d="M12 53h40" stroke="#4e604d" stroke-width="2" stroke-linecap="round"/></svg>';brand.setAttribute('aria-hidden','true')}
 desk();save();
})();
