/* Object games. Dexterity affects souvenir stars only. */
(() => {
let serial=0;
window.RiverPlay=function(root,{day,l=0,me,partner,done,play}){
 const t=(...a)=>a[l]??a[0],id='rp'+(++serial)+'-',box=document.createElement('div');
 box.className='rp-game';root.replaceChildren(box);
 const q=x=>box.querySelector(x),many=x=>[...box.querySelectorAll(x)];
 const events=new AbortController(),on=(el,name,fn)=>el.addEventListener(name,fn,{signal:events.signal});
 const tap=()=>play?.('tap'),repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const svg=(content,w=500,h=260)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+content.replaceAll('@',id)+'</svg>';
 const btn=(key,label,cls='')=>'<button type="button" class="'+cls+'" data-rp="'+key+'">'+label+'</button>';
 const get=key=>q('[data-rp="'+key+'"]');
 let raf,timer,over=false;
 function mount(tip,art,bar,extra=''){
  box.innerHTML='<div class="rp-tip"><span>'+tip+'</span><span class="rp-count"></span></div><div class="rp-scene '+extra+'">'+art+'</div><div class="rp-controls">'+bar+'</div><div class="rp-score" aria-live="polite"></div>';
 }
 const write=(el,x)=>{if(el.textContent!==x)el.textContent=x};
 const count=x=>write(q('.rp-count'),x),status=x=>write(q('.rp-score'),x);
 function finish(stars,msg,interaction=1){
  if(over)return;over=true;cancelAnimationFrame(raf);events.abort();play?.('choice');
  let left=880,previous=performance.now();
  const reveal=now=>{
   if(!root.contains(box))return;
   if(!document.hidden&&!document.querySelector("dialog[open]"))left-=Math.min(80,now-previous);
   previous=now;
   if(left<=0)done({stars,caption:msg,lang:l,interaction});
   else timer=requestAnimationFrame(reveal)
  };
  timer=requestAnimationFrame(reveal);
 }
 const dispose=()=>{over=true;cancelAnimationFrame(raf);clearTimeout(timer);events.abort()};
 function cafe(){
  const goal=65+Math.floor(Math.random()*4)*5,ice=1+Math.floor(Math.random()*3),boba=1+Math.floor(Math.random()*3);
  const cube='<g transform="rotate(-15)"><rect width="27" height="27" rx="7" fill="#cff6f7" stroke="#72bcc9" stroke-width="2"/><path d="M5 19V9Q5 5 10 5H19" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3"/></g>';
  const pearl='<circle r="8" fill="#472e31" stroke="#2b2022"/><ellipse cx="-3" cy="-3" rx="2.8" ry="1.5" fill="#be8e71"/>';
  const shell='M74 50 Q158 62 242 50 L224 224 Q158 241 92 224 Z';
  mount(t('按小票配料，按住倒茶到虚线。','Match the order. Hold to pour to the line.','注文どおりに入れ、長押しで点線まで注ごう。'),svg(`
   <defs><linearGradient id="@brew" x2="0" y2="1"><stop stop-color="#f1c685"/><stop offset="1" stop-color="#b77142"/></linearGradient><clipPath id="@cup"><path d="${shell}"/></clipPath></defs>
   <path fill="#f9d4be" d="M0 0H500V176H0Z"/><path fill="#e2b187" d="M0 176H500V260H0Z"/>
   ${repeat(12,i=>'<path d="M'+(i*46)+' 0v176" stroke="#fff3d6" stroke-width="22" opacity=".4"/>')}
   <path fill="#fff0d8" d="M0 0H500V13Q480 42 455 13Q430 42 405 13Q380 42 355 13Q330 42 305 13Q280 42 255 13Q230 42 205 13Q180 42 155 13Q130 42 105 13Q80 42 55 13Q30 42 0 13Z"/>
   <ellipse cx="158" cy="228" rx="102" ry="20" fill="#995342" opacity=".34"/>
   <path d="${shell}" fill="#fffbed" fill-opacity=".69" stroke="#93674b" stroke-width="3"/>
   <ellipse cx="158" cy="50" rx="84" ry="9" fill="#fffbec" stroke="#9d6e50" stroke-width="3"/>
   <g clip-path="url(#@cup)"><g data-tea><rect x="70" width="180" height="215" fill="url(#@brew)"/><ellipse cx="158" rx="91" ry="8" fill="#ffe6b8" stroke="#db9556" stroke-width="2"/></g>
   <g data-cubes opacity=".85"></g><g data-balls></g>
   <path d="M88 55L103 215" stroke="white" stroke-width="8" opacity=".45"/></g>
   <path data-stream d="M158 0V195" stroke="#d59b5c" stroke-linecap="round" stroke-width="10" opacity="0"/>
   <g stroke="#a73935" fill="#a73935"><path d="M65 ${229-goal*1.7}H246" stroke-width="3" stroke-dasharray="6 5"/><path d="M246 ${229-goal*1.7}l13 -7v14Z"/></g>
   <g transform="translate(298 32) rotate(4 80 96)">
    <rect x="4" y="9" width="163" height="194" fill="#ac7452" opacity=".28" rx="4"/>
    <path d="M0 0H164V196${repeat(10,()=> 'l-8.2 -6 -8.2 6')}Z" fill="#fffbed"/>
    <rect x="49" y="-4" width="66" height="16" fill="#4a9584" opacity=".75"/>
    <path d="M14 58H150M14 141H150" stroke="#b59274" stroke-dasharray="4 4"/>
    <text x="82" y="42" text-anchor="middle" fill="#a34238" font-size="18" font-family="Georgia" font-weight="bold">TEA · 02</text>
    <g transform="translate(26 75) scale(.78)">${cube}</g><g transform="translate(29 118)">${pearl}</g><g transform="translate(47 115)">${pearl}</g>
    <g fill="#264b4c" font-size="23" font-weight="bold"><text x="87" y="92">× ${ice}</text><text x="87" y="128">× ${boba}</text><text x="82" y="172" text-anchor="middle">${goal}%</text></g>
   </g>`),btn('ice',t('冰块','Ice','氷')+' <b>0</b>')+btn('pearls',t('珍珠','Boba','タピオカ')+' <b>0</b>')+btn('pour',t('按住倒茶','Hold to pour','長押しで注ぐ'),'rp-hot')+btn('serve',t('封杯','Serve','完成'),'rp-main'));
  let a=0,b=0,v=0,holding=false,start=0,base=0;
  function draw(){
   const y=229-v*1.7;count(Math.round(v)+'%');
   get('serve').disabled=!(a&&b&&v>0);
   q('[data-tea]').setAttribute('transform','translate(0 '+(v?y:252)+')');
   q('[data-cubes]').setAttribute('transform','translate(0 '+Math.min(198-b*7,y+6)+')');
   q('[data-stream]').setAttribute('d','M158 0V'+y);
   status(v>goal+5?t('倒多了？再按一次重新倒。','Too much? Hold again to refill.','入れすぎたらもう一度長押し。'):v&&Math.abs(v-goal)<=5?t('刚刚好，核对冰和珍珠吧。','Just right! Check the ice and boba.','ぴったり！氷とタピオカも確認。'):t('点击配料可调份数，3 份后归零。','Tap ingredients to cycle from 0 to 3.','具材を押すたびに 0〜3 の順に変わる。'));
  }
  on(get('ice'),'click',()=>{a=(a+1)%4;tap();get('ice').querySelector('b').textContent=a;
   q('[data-cubes]').innerHTML=repeat(a,i=>'<g transform="translate('+(108+i*37)+' 0)"><g class="rp-added">'+cube+'</g></g>');draw()});
  on(get('pearls'),'click',()=>{b=(b+1)%4;tap();get('pearls').querySelector('b').textContent=b;
   q('[data-balls]').innerHTML=repeat(b*6,i=>'<g transform="translate('+(109+i%6*18+(Math.floor(i/6)%2)*8)+' '+(217-Math.floor(i/6)*15+Math.sin(i)*2)+')"><g class="rp-added">'+pearl+'</g></g>');draw()});
  function flow(now){if(!holding||over)return;v=Math.min(100,base+Math.max(0,now-start)/32);draw();if(v===100)return stop();raf=requestAnimationFrame(flow)}
  function pour(){if(holding)return;holding=true;start=performance.now();base=v>goal+5?0:v;get('pour').classList.add('rp-held');q('[data-stream]').setAttribute('opacity','.9');tap();flow(start)}
  function stop(){if(!holding)return;holding=false;cancelAnimationFrame(raf);get('pour').classList.remove('rp-held');q('[data-stream]').setAttribute('opacity',0);v=Math.min(100,Math.max(v,base+3));draw()}
  const p=get('pour');
  on(p,'pointerdown',e=>{p.setPointerCapture(e.pointerId);pour()});
  ['lostpointercapture','pointerup','pointercancel','blur'].forEach(k=>on(p,k,stop));
  on(p,'keydown',e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)pour()}});
  on(p,'keyup',stop);
  on(p,'click',e=>{if(e.detail===0&&!holding){pour();stop()}});
  on(get('serve'),'click',()=>{tap();finish(Math.max(1,+(a===ice)+(b===boba)+(Math.abs(v-goal)<=5)),t('奶茶做好啦','Tea is ready!','できあがり！'),a===ice&&b===boba?1:a===ice||b===boba?3:4)});draw();
 }

 function riverside(){
  const person=(color,hair,bag)=>`<g stroke="#3e454d" stroke-linecap="round" stroke-linejoin="round">
   <path d="M-3 -15V-3l-2 2M3 -15L5 -3l3 2" stroke-width="4" fill="none"/>
   <path d="M-7 -27L-11 -17M7 -27L12 -17" stroke-width="5" fill="none" stroke="${color}"/>
   <path d="M-8 -29Q0 -34 8 -28L9 -12H-8Z" fill="${color}"/>
   <rect x="-6" y="-27" width="12" height="14" fill="${bag}" rx="4"/><path d="M-4 -19H4" stroke="#fff3c7" stroke-width="2"/>
   <circle cy="-38" r="9" fill="${hair}"/><path d="M-9 -37Q-9 -50 0 -47Q11 -48 10 -37Q2 -32 -6 -35Z" fill="${hair}"/><path d="M-4 -44Q1 -46 6 -43" fill="none" stroke="#bd9371" opacity=".65"/>
   </g>`;
  const bloom=repeat(5,i=>'<ellipse transform="rotate('+i*72+')" cy="-9" rx="7" ry="10" fill="#ff9097" stroke="#fffcec" stroke-width="2"/>')+'<circle r="5" fill="#ffd763" stroke="#be5653" stroke-width="2"/>';
  const cone='<path d="M-18 0H18L14 -6H-14Z" fill="#814c36"/><path d="M-12 -6L-2 -33H2L12 -6Z" fill="#dc5137" stroke="#994230" stroke-width="1.6"/><path d="M-4 -26H4L6 -20H-6ZM-8 -15H8L10 -10H-10Z" fill="#fff7cf"/>';
  mount(t('上下换道接花，绕开路锥。','Switch lanes for petals. Dodge cones.','上下に移動し、花を集めてコーンをよけよう。'),svg(`
   <defs><linearGradient id="@water" x2="0" y2="1"><stop stop-color="#92cfc6"/><stop offset="1" stop-color="#59b2b1"/></linearGradient></defs>
   <rect width="500" height="260" fill="#c5e8ee"/>
   <circle cx="387" cy="32" r="23" fill="#fff6ca"/>
   <path d="M0 38Q49 15 96 28T208 30Q272 7 351 34T500 18V80H0" fill="#93bcb3"/>
   ${repeat(19,i=>'<g transform="translate('+(i*28)+' '+(43+Math.sin(i*19)*6)+')"><rect width="28" height="27" fill="'+['#fce1b3','#f5efe4','#f2b69d'][i%3]+'"/><path d="M-2 0L13 -11L30 0Z" fill="'+(i%2?'#648088':'#cf866d')+'"/><path d="M7 7v7M20 7v7" stroke="#758a86" stroke-width="5"/></g>')}
   <rect y="61" width="500" height="46" fill="url(#@water)"/>
   ${repeat(21,i=>'<path d="M'+(i*47%513)+' '+(64+i*13%37)+'h'+(i*7%23+8)+'" stroke="#eaffdc" opacity=".7" stroke-width="2"/>')}
   <g data-boat><path d="M0 0h55l-8 7h-39Z" fill="#b04f38"/><path d="M25 -3H3L25 -35ZM29 -4V-29L48 -4Z" fill="#fffcdf"/></g>
   <rect y="106" width="500" height="154" fill="#f4d7a6"/>
   <path d="M0 110H500M0 255H500" stroke="#8ba96a" stroke-width="10"/>
   <g data-road>${repeat(16,i=>'<path d="M'+(i*40)+' 112V89" stroke="#678781" stroke-width="5"/>')}
   <path d="M0 90H640" stroke="#637470" stroke-width="5"/>
   <path d="M0 157H620M0 204H620" stroke="#fff9dc" stroke-width="3" stroke-dasharray="20 20"/>
   <path d="M0 131H620M0 178H620M0 225H620" stroke="#eac99a" stroke-width="2" stroke-dasharray="25 15"/></g>
   <rect data-lane y="158" width="500" height="45" fill="#fffdee" opacity=".39"/>
   <g data-items>${repeat(6,()=>'<g><g>'+bloom+'</g><g>'+cone+'</g></g>')}</g>
   <g data-pair transform="translate(84 194)"><ellipse rx="28" ry="7" fill="#9e674c" opacity=".38"/><g data-step><g transform="translate(-12 -2)">${person('#588d8a','#44343b','#f6ce83')}</g><g transform="translate(12 0)">${person('#cd715e','#654637','#fff1d8')}</g></g></g>
   <g data-pop opacity="0"><text fill="#244d48" text-anchor="middle" font-size="25" font-weight="bold" stroke="#fffef3" stroke-width="4" paint-order="stroke"></text></g>
   <g fill="#4e8d6a"><path d="M0 0H120Q109 30 89 16Q65 47 44 20Q24 55 0 44Z"/><path d="M500 0H431Q465 24 479 15Q487 33 500 37Z"/></g>
   <rect data-timer width="0" height="6" fill="#e77659"/>
   `),btn('up','↑ '+t('上移','Up','上へ'))+btn('go',t('出发','Start','出発'),'rp-main')+btn('down','↓ '+t('下移','Down','下へ')),'rp-river');
  const scene=q('.rp-scene'),pair=q('[data-pair]'),laneNode=q('[data-lane]'),step=q('[data-step]'),road=q('[data-road]'),pop=q('[data-pop]'),bar=q('[data-timer]'),boat=q('[data-boat]');
  let lane=1,y=194,points=0,hits=0,elapsed=0,last=0,run=false,started=false,popped=-600,py=0,round=0;
  const route=[0,1,2,1,0,2],flip=Math.random()>.5;
  const items=many('[data-items]>g').map((el,i)=>{const a=flip?2-route[i]:route[i];return {el,a,b:(a+1+i%2)%3,at:1730+1900*i}});
  const score=()=>{count(points+' / 6');status(!started?t('点路面也能换道。','You can tap a lane too.','道をタップしても移動できる。'):t('接住 '+points+' 朵花 · 碰到 '+hits+' 个路锥',points+' blooms · '+hits+' bumps','花 '+points+' 枚 · 接触 '+hits+' 回'))};
  const move=n=>{lane=Math.min(2,Math.max(0,n));tap();if(!run){y=147+47*lane;draw(0)}};
  function draw(dt){
   y+=(147+47*lane-y)*Math.min(1,dt*.019);
   pair.setAttribute('transform','translate(84 '+y+')');laneNode.setAttribute('y',111+lane*47);
   step.setAttribute('transform','translate(0 '+(-Math.abs(Math.sin(elapsed/116))*4)+') rotate('+(Math.sin(elapsed/115)*3)+')');
   road.setAttribute('transform','translate('+(-elapsed*.202%40)+' 0)');
   boat.setAttribute('transform','translate('+(395-elapsed*.026)+' '+(81+Math.sin(elapsed/320)*2)+')');
   bar.setAttribute('width',500*elapsed/11900);
   items.forEach(({el,a,b,at},i)=>{
    const x=84+(at-elapsed)*.202;
    if(x>526||x< -24){el.setAttribute('visibility','hidden');return}
    el.removeAttribute('visibility');
    el.setAttribute('transform','translate('+x+' 0)');
    el.children[0].setAttribute('transform','translate(0 '+(128+47*a+Math.sin(elapsed/290)*4-Math.max(0,x-330)*.27)+') rotate('+elapsed*.085+')');
    el.children[1].setAttribute('transform','translate(0 '+(147+47*b)+')');
    if(i===round&&elapsed>=at){
     const actual=Math.round((y-147)/47);round++;
     if(actual===a){points++;el.firstChild.setAttribute('opacity',0);tap()}
     if(actual===b){hits++;pair.setAttribute('opacity','.55')}
     popped=elapsed;py=y-52;pop.firstChild.textContent=actual===a?'+1':actual===b?'!':'·';score();
    }
   });
   if(elapsed-popped>230)pair.setAttribute('opacity',1);
   pop.setAttribute('opacity',Math.max(0,1-(elapsed-popped)/620));pop.setAttribute('transform','translate(100 '+(py-(elapsed-popped)*.04)+')');
  }
  function frame(now){
   if(!run||over)return;
   const dt=document.hidden||document.querySelector("dialog[open]")?0:Math.min(65,now-last);last=now;elapsed+=dt;draw(dt);
   if(elapsed>=11900){finish(points>=5&&!hits?3:points>=3?2:1,t('一起走到了桥边','We made it to the bridge','橋に着いたよ'));return}
   raf=requestAnimationFrame(frame)
  }
  function toggle(){tap();started=true;run=!run;score();get('go').textContent=run?t('暂停','Pause','一時停止'):t('继续','Resume','再開');last=performance.now();cancelAnimationFrame(raf);if(run)raf=requestAnimationFrame(frame)}
  on(get('up'),'click',()=>move(lane-1));on(get('down'),'click',()=>move(lane+1));on(get('go'),'click',toggle);
  on(scene,'pointerdown',e=>{const rect=scene.getBoundingClientRect();move(Math.round(((e.clientY-rect.top)/rect.height*260-134)/47));if(!started)toggle()});
  on(box,'keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();move(lane+(e.key==='ArrowUp'?-1:1))}});
  score();draw(0)
 }

 function books(){
  const panorama=`<rect width="400" height="76" y="20" fill="#ffd898"/><circle cx="276" cy="41" r="18" fill="#fff9d9"/>
   <path d="M0 57Q33 32 65 46T110 41T169 36T236 53T286 51T357 32T400 47V78H0" fill="#ac8385"/>
   <path d="M0 69Q53 47 96 56T143 49T199 58T268 55T338 50T400 58V78H0Z" fill="#59907c"/>
   <path d="M0 72L247 59L400 72V97H0Z" fill="#7db6b5"/>
   ${repeat(12,i=>'<path d="M'+(i*32)+' '+(78+i%5*4)+'h19" stroke="#fff2bb" stroke-width="2"/>')}
   <g stroke="#853f33" stroke-width="4"><path d="M110 77V53M199 77V55M92 51H216"/><path d="M121 51Q156 31 192 51" fill="none"/></g>
   <path d="M254 80H294L287 86H260Z" fill="#7c4b4a"/><path d="M274 77H256L274 46ZM278 77V51L292 77Z" fill="#fff7d1"/>
   <g fill="#327267">${repeat(7,i=>'<path transform="translate('+(i<3?i*20:310+i*12)+' 0)" d="M0 87L10 '+(38+i%3*6)+'L23 87Z"/>')}</g>
   <path d="M0 25Q200 6 400 25M0 96Q200 81 400 96" fill="none" stroke="#f7d386" stroke-width="4"/>`;
  mount(t('交换两本书，从矮到高拼回河景。','Swap books, shortest to tallest, to reveal the river.','２冊ずつ入れ替えて、背の低い順に並べよう。'),svg(`
  <rect width="500" height="260" fill="#805549"/><rect x="16" y="10" width="468" height="217" rx="7" fill="#523c3d"/>
  ${repeat(9,i=>'<rect x="'+(17+i*52)+'" y="12" width="49" height="207" fill="#b87953" opacity=".19"/>')}
  <path d="M0 0H500V8H0ZM0 219H500V260H0Z" fill="#ba8257"/><path d="M0 221H500M0 253H500" stroke="#e7b07a" stroke-width="6"/>
  <rect x="185" y="227" width="130" height="21" rx="4" fill="#f1c172" stroke="#78453c" stroke-width="2"/>
  <text x="250" y="243" font-size="15" fill="#65493d" font-family="Georgia" text-anchor="middle">I · II · III · IV · V</text>
  ${[0,1].map(i=>'<g transform="translate('+(i?492:8)+' 10)"><path d="M0 0Q27 28 0 74Q-27 131 0 165" fill="none" stroke="#80a67c" stroke-width="3"/>'+repeat(8,n=>'<ellipse cx="0" cy="'+(n*19)+'" rx="8" ry="17" fill="'+(n%2?'#a3bd75':'#629878')+'" transform="rotate('+(n%2?-50:50)+' 0 '+(n*19)+')"/>')+'</g>').join('')}`)+
  '<div class="rp-books"></div>',btn('hint',t('提示','Hint','ヒント'))+btn('undo',t('撤回','Undo','戻す'))+btn('reset',t('重排','Shuffle','並べ直す')));
  const shelf=q('.rp-books'),palette=['#be5441','#527a7c','#8a5a79','#457c64','#ac6731'],roman=['I','II','III','IV','V'];
  const orders=[[3,0,4,1,2],[2,4,0,1,3],[1,4,3,2,0],[4,2,1,0,3],[3,0,2,4,1]];
  let pattern=Math.floor(Math.random()*orders.length),order=orders[pattern].slice(),chosen=-1,history=[],moves=0,drag=null;
  function draw(){
   shelf.innerHTML=order.map((n,i)=>'<button type="button" class="rp-book" data-book="'+i+'" aria-label="'+t('第 '+(n+1)+' 册','Volume '+(n+1),'第'+(n+1)+'巻')+'" aria-pressed="'+(chosen===i)+'" style="height:'+(72+n*7)+'%;background:'+palette[n]+'"><small>'+roman[n]+'</small>'+svg('<g transform="translate('+(-80*n)+' 0)">'+panorama+'</g>',80,118)+'</button>').join('');
   count(order.filter((n,i)=>i===n).length+' / 5');
   get('undo').disabled=!history.length;
   status(chosen<0?t('轻点两本或拖动交换 · 已换 '+moves+' 次','Tap two books or drag · '+moves+' swaps','２冊をタップかドラッグ · '+moves+' 回'):t('选好一本，再点要交换的书。','Select another book to swap.','もう１冊を選ぼう。'));
  }
  function pick(i,keyboard=false){
   if(i<0||i>=5)return;
   tap();
   if(chosen===i)chosen=-1;
   else if(chosen===-1)chosen=i;
   else{
    history.push(order.slice());moves++;
    [order[i],order[chosen]]=[order[chosen],order[i]];chosen=-1;
   }
   draw();if(keyboard)many('.rp-book')[i].focus({preventScroll:true});
   if(order.every((n,j)=>n===j))finish(moves<=3?3:moves<=6?2:1,t('书脊上的小镇','The town on the shelf','本棚に浮かぶ町'))
  }
  on(shelf,'pointerdown',e=>{
   const b=e.target.closest('[data-book]');if(!b||e.button!==0)return;
   shelf.setPointerCapture(e.pointerId);drag={i:+b.dataset.book,id:e.pointerId,x:e.clientX,b};b.classList.add('rp-lift')
  });
  on(shelf,'pointermove',e=>{
   if(drag&&drag.id===e.pointerId){drag.b.style.zIndex=2;drag.b.style.transform='translate('+ (e.clientX-drag.x)+'px,-8%)'}
  });
  on(shelf,'pointerup',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const r=shelf.getBoundingClientRect(),to=Math.floor(5*(e.clientX-r.left)/r.width);
   const from=drag.i;drag=null;
   if(to<0||to>4){draw();return}
   if(to!==from)chosen=from;
   pick(to)
  });
  on(shelf,'pointercancel',()=>{drag=null;draw()});
  on(shelf,'click',e=>{const b=e.target.closest('[data-book]');if(b&&e.detail===0)pick(+b.dataset.book,true)});
  on(get('undo'),'click',()=>{if(history.length){order=history.pop();chosen=-1;tap();draw()}});
  on(get('hint'),'click',()=>{chosen=order.findIndex((n,i)=>i!==n);if(chosen<0)return;draw();many('.rp-book')[order.indexOf(chosen)].classList.add('rp-lift');status(t('交换这两本试试。','Try swapping these two.','この２冊を入れ替えてみよう。'))});
  on(get('reset'),'click',()=>{pattern=(pattern+1)%orders.length;order=orders[pattern].slice();history=[];moves=0;chosen=-1;tap();draw()});draw()
 }
 function circuit(){
  // N E S W. The bank drives the west side of row two; the phone ends on the east.
  const line=(a,b,c)=>'<path d="'+a+'" fill="none" stroke="'+b+'" stroke-width="'+c+'" stroke-linecap="round"/>';
  const cell=svg(`<path d="M48 51H83" stroke="#e6a432" stroke-width="9"/><rect x="5" y="17" width="55" height="94" rx="13" fill="#c67d51"/><rect x="5" y="13" width="55" height="92" rx="13" fill="#f7b95b" stroke="#785236" stroke-width="2"/>
   <g fill="#fffcdb">${repeat(4,i=>'<circle cx="'+(18+i*10)+'" cy="28" r="3"/>')}<path d="M34 38L19 63H32L28 81L46 54H34Z"/></g>
   <circle cx="33" cy="91" r="5" fill="#d58648"/>`,80,130);
  const phone=svg(`<path d="M0 51H26" stroke="#5f8880" stroke-width="9"/><rect x="18" y="6" width="60" height="103" rx="11" fill="#264249"/><rect x="23" y="12" width="50" height="90" rx="6" fill="#a0d5c5"/><path d="M40 15H55" stroke="#264249" stroke-width="5"/><rect x="31" y="41" width="31" height="18" fill="#ffffe7" stroke="#30585a" stroke-width="3" rx="3"/><rect x="62" y="47" width="4" height="7" fill="#30585a"/>
   <rect x="34" y="44" width="5" height="12" fill="#ed6544" data-charge/><text x="48" y="83" font-size="16" fill="#284b52" text-anchor="middle" data-pct>1%</text>`,80,130);
  mount(t('旋转电线，将电流从左接到右。','Rotate the cables to power the phone.','線を回して、左の電池を右のスマホへ。'),cell+'<div class="rp-board"></div>'+phone,btn('fix',t('帮接一格','Fix one tile','１マスおまかせ'))+btn('reset',t('复原','Reset','リセット')),'rp-wires');
  const track=[4,5,1,2,6,10,9,13,14,15,11,7];
  const direction=(a,b)=>b===a+1?1:b===a-1?3:b>a?2:0;
  const solved=Array.from({length:16},(_,i)=>{
    const j=track.indexOf(i);if(j===-1)return [0,1];
    return [j?direction(i,track[j-1]):3,j===track.length-1?1:direction(i,track[j+1])];
  });
  const seeded=[3,0,2,1,1,3,0,0,1,2,1,0,3,0,3,0],rot=seeded.slice();
  const ports=i=>solved[i].map(k=>(k+rot[i])%4);
  let turns=0,help=0;
  const board=q('.rp-board');
  board.innerHTML=solved.map(([a,b],i)=>{
   const ends=['25 0','50 25','25 50','0 25'];
   const d='M'+ends[a]+(Math.abs(a-b)===2?' L':' Q25 25 ')+ends[b];
   return '<button type="button" data-port="'+i+'" class="rp-grid" aria-label="'+t('旋转','Rotate','回転')+' '+(1+Math.floor(i/4))+'-'+(1+i%4)+'">'+svg(line(d,'#233f43',16)+line(d,'currentColor',11)+'<path class="rp-dash" d="'+d+'" stroke="#fffde0" fill="none" stroke-width="3" stroke-dasharray="6 8" opacity=".75"/><circle cx="5" cy="5" r="1.8" fill="#b7cac3"/>',50,50)+'</button>'
  }).join('');
  const cells=many('.rp-grid');
  function draw(){
    const lit=new Set();if(ports(4).includes(3))lit.add(4);
    for(const i of lit){
     for(const port of ports(i)){
      if((port===1&&i%4===3)||(port===3&&i%4===0))continue;
      const j=i+[-4,1,4,-1][port];if(j>=0&&j<16&&ports(j).includes((port+2)%4))lit.add(j)
     }
    }
    const live=lit.has(7)&&ports(7).includes(1);
    cells.forEach((b,i)=>{b.classList.toggle('rp-lit',lit.has(i));b.firstChild.style.transform='rotate('+rot[i]*90+'deg)'});
    count(turns+' ↻');
    status(live?t('通电了！','Connected!','通電！'):t('点一下顺时针转 90°，亮黄色表示已通电。','Tap to turn 90° clockwise. Gold means live.','タップで右に90°回転。黄色は通電中。'));
    if(live){q('[data-charge]').setAttribute('width',25);q('[data-charge]').setAttribute('fill','#439e68');q('[data-pct]').textContent='100%';finish(help>=4?1:turns<=17&&!help?3:2,t('能查公交车啦！','We can check the bus times!','バスの時刻を調べよう！'))}
  }
  on(board,'click',e=>{const b=e.target.closest('[data-port]');if(!b)return;rot[+b.dataset.port]++;turns++;tap();draw()});
  on(get('fix'),'click',()=>{const i=track.find(j=>!solved[j].every(p=>ports(j).includes(p)));if(i===undefined)return;rot[i]+=4-rot[i]%4;help++;turns++;tap();draw()});
  on(get('reset'),'click',()=>{rot.splice(0,16,...seeded);turns=help=0;tap();draw()});
  draw()
 }
 function planner(){
  const weekend=day===20,N=weekend?4:6;
  const who=[me||t('你','You','あなた'),partner||t('恋人','Partner','恋人')];
  const badges=[t('摄影','Photo','撮影'),t('复习','Study','復習'),t('约会','Date','デート'),t('晚饭','Dinner','夕食')];
  const icons=[
   '<path d="M4 8h5l2-4h9l2 4h5q2 0 2 2v13q0 3-3 3H5q-3 0-3-3V10q0-2 2-2Z" fill="#fff8eb"/><circle cx="16" cy="17" r="6" fill="#abd2c6"/><circle cx="25" cy="12" r="1.2" fill="#396d72"/>',
   '<path d="M2 6q8-3 14 2 6-5 14-2v20q-8-3-14 1-6-4-14-1Z" fill="#fff9df"/><path d="M16 8v19M6 12h6M6 17h6M20 12h6M20 17h6M20 22h4"/>',
   '<path d="M16 28C9 22 2 17 2 10 2 2 12 1 16 9 20 1 30 2 30 10 30 17 23 22 16 28Z" fill="#ed7869"/><path d="M6 11q0-4 4-4" stroke="#fff9de"/>',
   '<path d="M6 17h20Q23 26 16 26Q9 26 6 17Z" fill="#fffceb"/><path d="M3 17h26M11 27h10M9 13V9q7-10 14 0v4Z" fill="#ffd168"/><path d="M4 14h24"/>'
  ].map(paths=>svg('<g stroke="#465559" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8" fill="none">'+paths+'</g>',32,32));
  const times=['18:00','18:30','19:00','19:30','20:00','20:30','21:00'];
  const sat=t('周六','Sat','土曜'),sun=t('周日','Sun','日曜'),am=t('上午','AM','午前'),pm=t('下午','PM','午後');
  const date=i=>(i<2?sat:sun)+' '+(i%2?pm:am);
  const solo=t('各忙半天，另半天约会。','Use one afternoon each, then meet on the other.','一日は別々の予定、もう一日はデート。');
  const busy=t('已有安排','Busy','予定あり'),free=t('有空','Free','空き');
  const pat=Math.floor(Math.random()*3);
  // One pair of consecutive vacant half-hours, plus a tempting shorter gap.
  const start=[1,2,3][pat];
  const taken=weekend?[[0,2],[0,2]]:[[[0,4],[3,4]],[[1,4],[0,1,5]],[[1,2],[2,5]]][pat];
  let assignments=[-1,-1,-1],dinner=[],active=0,misses=0,drag=null,usedHelp=false;
  const roles=weekend?[t('你的复习时间','Your study time','あなたの復習'),t('恋人的拍摄时间','Partner’s photo time','恋人の撮影')]:[t('你','You','あなた'),t('恋人','Partner','恋人')];
  const title=weekend?t('周末手账','Weekend','週末の手帳'):t('今晚的空档','This evening','今夜の予定');
  const top=weekend?'<span></span><b>'+sat+'</b><b>'+sun+'</b>':'';
  const slots=repeat(N,i=>'<span>'+(weekend?(i%2?pm:am):times[i])+'</span>');
  const rows=repeat(2,r=>'<div class="rp-owner"><b></b><small>'+(weekend?badges[1-r]:roles[r]===who[r]?'':roles[r])+'</small></div>'+repeat(N,i=>'<button class="rp-slot" type="button" data-slot="'+i+'" data-who="'+r+'"></button>'));
  const tray=weekend?'<div class="rp-tray">'+repeat(3,i=>btn('stamp'+i,icons[i]+badges[i],'rp-stamp'))+'</div>':'';
  mount(weekend?t('选一枚图章，再点空格安排半天。','Choose a stamp, then tap a free half-day.','スタンプを選び、空いた半日に置こう。'):t('晚饭要一小时。点选两人连续有空的两格。','Pick two consecutive free slots for a one-hour dinner.','二人の空きが続く２枠を選び、夕食の１時間を確保しよう。'),
   '<div class="rp-schedule"><div class="rp-head">'+icons[weekend?2:3]+'<b>'+title+'</b><span>× '+busy+'</span></div><div class="rp-planner" style="--rp-n:'+N+'">'+top+'<span></span>'+slots+rows+'</div>'+tray+'</div>',
   btn('clear',t('清空','Clear','消す'))+btn('clue',t('提示','Hint','ヒント'))+btn('agree',t('记下来','Save plan','決定'),'rp-main'),'rp-notebook');
  many('.rp-owner b').forEach((node,i)=>{node.textContent=who[i];node.title=who[i]});
  const cells=many('.rp-slot');
  function draw(note){
   const n=weekend?assignments.filter(k=>k!==-1).length:dinner.length;
   const ready=weekend?n===3:n===2;
   count(n+' / '+(weekend?3:2));
   cells.forEach((el,j)=>{
    const c=j%N,r=Math.floor(j/N),block=taken[r].includes(c);
    const item=weekend?(assignments[2]===c?2:assignments[1-r]===c?1-r:-1):dinner.includes(c)?3:-1;
    el.className='rp-slot'+(block?' rp-locked':item>=0?' rp-item'+item:'');
    el.innerHTML=block?'×':item>=0?icons[item]:'';
    el.setAttribute('aria-label',who[r]+' '+(weekend?date(c):times[c])+' '+(block?busy:item>=0?badges[item]:free));
    el.setAttribute('aria-pressed',String(item>=0));
   });
   many('.rp-stamp').forEach((el,i)=>{el.setAttribute('aria-pressed',String(i===active));el.classList.toggle('rp-marked',assignments[i]>=0)});
   get('agree').disabled=!ready;
   status(note|| (ready?weekend?date(assignments[2])+' · '+badges[2]:times[dinner[0]]+' – '+times[dinner[1]+1]:
    weekend?active===2?solo:roles[1-active]:t('每格半小时，点任一行即可。','Each slot is 30 minutes. Tap either row.','１枠は30分。どちらの行でも選べるよ。')));
  }
  function error(note){misses++;draw(note)}
  function place(c){
   tap();
   if(!weekend){
    if(taken.some(a=>a.includes(c)))return error(t('有人抽不开身，看看另一列。','Someone is busy. Try another column.','どちらかに予定があるよ。別の時間にしよう。'));
    if(dinner.includes(c))dinner=dinner.filter(i=>i!==c);
    else if(dinner.length===1&&Math.abs(c-dinner[0])===1)dinner=[c,dinner[0]].sort((a,b)=>a-b);
    else if(dinner.length===1){dinner=[c];return error(t('要挨着的两格，才能坐下来慢慢吃。','Choose neighboring slots for a full hour.','隣り合う２枠なら１時間になるよ。'))}
    else dinner=[c];
   }else{
    if(!(c%2))return error(t('两人早上都有课，试试下午。','Both mornings are taken. Try an afternoon.','午前は二人とも予定があるよ。午後にしよう。'));
    if(assignments[active]===c)assignments[active]=-1;
    else if(active===2&&assignments.slice(0,2).includes(c))return error(t('把复习和拍摄放在同一个下午，另一天下午就能约会。','Study and shoot at the same time. Save the other afternoon for a date.','撮影と復習を同じ日にすれば、もう一日はデートできるよ。'));
    else if(active!==2&&assignments[2]===c)return error(t('这个下午约好了见面，换一天吧。','That’s your date. Pick the other day.','そこはデートの予定。もう一方を選ぼう。'));
    else{assignments[active]=c;const next=assignments.indexOf(-1);if(next!==-1)active=next}
   }
   draw()
  }
  cells.forEach(el=>on(el,'click',()=>place(+el.dataset.slot)));
  many('.rp-stamp').forEach((el,i)=>{
   on(el,'click',()=>{active=i;tap();draw()});
   on(el,'pointerdown',e=>{if(e.button!==0)return;el.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY};el.classList.add('rp-moving')});
   on(el,'pointermove',e=>{if(drag&&drag.id===e.pointerId)el.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px)'});
   on(el,'lostpointercapture',()=>{drag=null;el.style.transform='';el.classList.remove('rp-moving')});
   on(el,'pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const cell=cells.find(c=>{const r=c.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom});
    if(cell){active=i;place(+cell.dataset.slot);
     const silent=event=>event.stopImmediatePropagation();
     el.addEventListener('click',silent,{once:true,capture:true,signal:events.signal});
     setTimeout(()=>el.removeEventListener('click',silent,true),0);
    }
   })
  });
  on(get('clue'),'click',()=>{tap();usedHelp=true;draw(weekend?t('拍摄和复习都放周六下午，周日下午留给彼此。','Study and shoot on Saturday afternoon. Meet on Sunday afternoon.','土曜の午後は撮影と復習、日曜の午後は二人で。'):t('从 '+times[start]+' 开始试试。','Start at '+times[start]+'.',times[start]+' から始めよう。'))});
  on(get('clear'),'click',()=>{tap();active=0;assignments=[-1,-1,-1];dinner=[];draw()});
  on(get('agree'),'click',()=>finish(misses>=4?1:misses||usedHelp?2:3,weekend?t('两个人都有时间啦','A little time for both','二人の時間ができた！'):t('找到晚饭的时间啦','Dinner is on the calendar!','夕食の時間が決まった！')));
  draw()
 }
 ({1:cafe,2:riverside,11:books,15:planner,20:planner,25:circuit})[day]();
 return dispose;
};
})();
