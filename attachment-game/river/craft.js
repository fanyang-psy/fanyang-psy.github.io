/* A campus photography notebook. No score in these activities enters the attachment model. */
(() => {
let serial = 0;
window.RiverCraft = function (root,{day,l=0,g=1,pg=1,look=1,done,lamp,play=()=>{}}) {
 const tr=(...v)=>v[l]||v[0], id='rc'+(++serial), ref=k=>'url(#'+id+k+')';
 const col=['#ef8068','#efbb55','#68bfb4','#73aadb','#ae92c9','#f4dfae'];
 const album=Object.assign({body:0,scale:1,tail:0,motif:0,name:''},lamp||{});
 const flavor=day===0?'stamp':day===7?'panel':day===13?'sew':'light';
 const $=q=>root.querySelector(q), $$=q=>[...root.querySelectorAll(q)];
 const group=(x,y,svg,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+svg+'</g>';
 const path=(d,stroke='none',width=1,fill='none',extra='')=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="'+fill+'" '+extra+'/>';
 const dot=(x,y,r,fill,stroke='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const rect=(x,y,w,h,r,fill,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" '+extra+'/>';
 const label=(x,y,text,size=16,fill='#29454c')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-weight="700" text-anchor="middle">'+text+'</text>';
 const times=(n,render)=>Array.from({length:n},(_,i)=>render(i)).join('');
 const star=(r,div=.54)=>'M'+times(10,i=>{const rad=r*(i%2?div:1),a=Math.PI*i/5;return (Math.sin(a)*rad).toFixed(1)+' '+(-Math.cos(a)*rad).toFixed(1)+' '})+'Z';
 const paint=(k,a,b)=>'<linearGradient id="'+id+k+'" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const cream='#fff8e2', ink='#274649', red='#bd4d40', mint='#217b73', gold='#ffcc5b', paper='#fff7df';
 const badges=[
  [tr('星星','Star','星'),path(star(21),red,1.8,gold)],
  [tr('月亮','Moon','月'),path('M-1 -20A20 20 0 1 0 19 6Q-9 12-1 -20Z','#a86c42',2,'#ffe290')+dot(10,-9,4,'#f7b647')],
  [tr('花朵','Flower','花'),times(5,i=>'<g transform="rotate('+i*72+')">'+dot(0,-11,9,'#f28c83','#b64b65',1.3)+'</g>')+dot(0,0,7,gold,red,1)],
  [tr('心形','Heart','ハート'),path('M0 19C-39 -5 -13 -30 0 -12C13 -30 39 -5 0 19Z','#bf3d59',2,'#e46072')+path('M-14 -6Q-12 -13-7 -12',cream,2.5)],
  [tr('浪花','Waves','波'),times(3,i=>path('M-18 '+(i*10-10)+'q8 -10 18 0 t18 0',['#479fab','#267880','#458fb3'][i],5))],
  [tr('白云','Cloud','雲'),path('M-12 11A9 9 0 0 1 -13 -7A13 13 0 0 1 12 -6A9 9 0 0 1 12 11Z','#6b94a6',2,'white')+path('M-9 5H3','#a5cbcc',3)]
 ];
 function defs(){
  return '<defs>'+paint('paper','#fff5d9','#edd6ae')+
   paint('patch','#fff1a2','#ffb54a')+
   '<pattern id="'+id+'grid" width="20" height="20" patternUnits="userSpaceOnUse">'+path('M20 0H0V20','#8761421b',1.3)+'</pattern></defs>';
 }
 function desk(){
  const pencil=group(-6,171,'<g transform="rotate(-68)">'+rect(0,-5,115,10,2,'#e99756')+rect(1,-4,114,3,1,'#ffdf87')+path('M115 -5L134 0 115 5Z','none',1,'#c69665')+path('M128 -2L134 0 128 2Z','none',1,ink)+'</g>');
  const leaves=group(443,8,path('M-17 -12Q 8 2 56 77',mint,2)+times(5,i=>'<g transform="translate('+(i*12)+' '+(i*16)+') rotate('+(i%2?8:125)+')">'+path('M0 0Q3-23 28-20Q20 0 0 0Z','none',1,i%2?'#67a282':'#8ab89a')+'</g>'));
  return rect(0,0,500,300,1,ref('paper'))+rect(0,0,500,300,0,ref('grid'))+pencil+leaves+
  '<g transform="rotate(-14 40 0)">'+rect(-20,-10,127,24,1,'#de8e72aa')+path('M0 3H104','#ffe8baae',3,'none','stroke-dasharray="4 6"')+'</g>';
 }
 const image=(file,x,y,w,h,fit='xMidYMid slice')=>'<image '+(file==='sunset.webp'?`onerror="this.onerror=null;this.setAttribute('href','assets/cover-scene.svg')" `:'')+'href="'+(file==='map.webp'||file==='sunset.webp'?'river/':'assets/')+file+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="'+fit+'"/>';
 const crop=(x,y,w,h,inside,view='0 0 '+w+' '+h)=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+view+'" overflow="hidden" preserveAspectRatio="xMidYMid slice">'+inside+'</svg>';
 const figure=(gender,role,x,y,w,h)=>look!==1?crop(x+15,y+52,w-30,w-30,image('look'+look+'.webp',0,0,300,200),[gender*100,role*100,100,100].join(' ')):image('modern-'+gender+'-'+(gender===1?1-role:role)+'.webp',x,y,w,h,'xMidYMax meet');
 function daylight(tile){
  return crop(0,0,500,296,image('day.webp',-(tile%2)*500,-Math.floor(tile/2)*333,1000,666,'none'));
 }
 function selfie(){
  return daylight(0)+figure(g,0,42,22,226,274)+figure(pg,1,242,22,226,274);
 }
 const tape=(x,y,angle,c)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'+rect(-38,-10,76,20,1,c)+times(8,i=>dot(-33+i*9,0,2,'#fffce586'))+'</g>';
 if(day===29){
  const ctrl=new AbortController();
  const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:ctrl.signal});
  const memo=[
   tr('原来那十分钟的远路，你也舍不得走完。','I wanted those extra ten minutes too.','あの十分の遠回り、私も終わってほしくなかった。'),
   tr('那天我连吸管都拿反了，还好你没发现。','I held the straw upside down. Did you notice?','あの日、ストローを逆に持ってたの、気づいた？'),
   tr('谢谢你，陪我把平常的日子拍了下来。','Thanks for keeping these ordinary days with me.','いつもの日々を一緒に残してくれてありがとう。')
  ];
  const title=tr('给最后一页留句话，贴上你喜欢的图案。','Leave a message and add a sticker.','最後のページに一言とシールを残そう。');
  const collage=(x,y,w,h,r,art,txt,bg='#fffdf7')=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+
    rect(4,6,w,h,1,'#644f3e32')+rect(0,0,w,h,1,bg)+crop(6,6,w-12,h-31,art,'0 0 500 296')+label(w*.5,h-8,txt,14,'#3f4a44')+'</g>';
  const background=desk()+collage(228,28,124,108,-8,image('map.webp',0,0,500,296),tr('校园','Campus','キャンパス'))+
   collage(24,37,216,143,-6,selfie(),'01  /  30',col[album.body])+collage(328,52,150,118,4,image('sunset.webp',0,0,500,296),'29  /  30')+
   tape(61,34,-20,'#f4ebbfca')+tape(287,16,3,'#86b89bc5')+tape(455,64,32,'#ffb99cda');
  root.innerHTML='<section class="rc-board rc-book"><div class="rc-caption"><b>'+title+'</b><span class="rc-score">0 / 52</span></div>'+
   '<div class="rc-sheet"><svg class="rc-collage" viewBox="0 0 500 191" role="group" aria-label="'+tr('相册','Album','アルバム')+'">'+defs()+background+'<g class="rc-sticker"></g></svg>'+
   '<textarea class="rc-note" maxlength="52" rows="2" aria-label="'+tr('寄语','Note','メッセージ')+'" placeholder="'+tr('写一句心里话，或点下面的短句…','Write a line or choose one below…','ここに書くか、下の言葉を選んでね…')+'"></textarea></div>'+
   '<div class="rc-presets">'+memo.map((x,i)=>'<button class="rc-preset" type="button" data-note="'+i+'" title="'+x+'">'+[tr('那段路','The walk','遠回り'),tr('两根吸管','Two straws','ストロー'),tr('想说谢谢','A thank you','ありがとう')][i]+'</button>').join('')+'</div>'+
   '<div class="rc-end"><span class="rc-stickers">'+badges.slice(0,4).map(([name,art],i)=>'<button class="rc-decal" type="button" data-decal="'+i+'" aria-label="'+name+'"><svg viewBox="-25 -25 50 50">'+art+'</svg></button>').join('')+'</span>'+
   '<button class="rc-finish" type="button" disabled>'+tr('写好了','Finish','完成')+' ›</button></div></section>';
  const input=$('.rc-note'),ok=$('.rc-finish'),sticker=$('.rc-sticker'),canvas=$('.rc-collage');
  let spot=[285,155],motif=album.motif%4,held=false;
  function decorate(){
   sticker.innerHTML=group(spot[0],spot[1],dot(0,2,28,'#7356393b')+dot(0,0,28,cream)+badges[motif][1],1.08);
   $$('.rc-decal').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===motif)));
  }
  function update(){
   $('.rc-score').textContent=input.value.length+' / 52';
   ok.disabled=!input.value.trim();
   $$('.rc-preset').forEach((b,i)=>b.setAttribute('aria-pressed',String(input.value===memo[i])));
  }
  function move(e){
   const pt=canvas.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
   const v=pt.matrixTransform(canvas.getScreenCTM().inverse());
   spot=[Math.min(469,Math.max(31,v.x)),Math.min(158,Math.max(31,v.y))];
   decorate();
  }
  on(canvas,'pointerdown',e=>{if(e.button!==0)return;held=true;canvas.setPointerCapture(e.pointerId);move(e)});
  on(canvas,'pointermove',e=>{if(held)move(e)});
  on(canvas,'lostpointercapture',()=>held=false);
  on($('.rc-presets'),'click',e=>{const b=e.target.closest('button');if(!b)return;input.value=memo[+b.dataset.note];play('tap');update()});
  on(input,'input',update);
  on($('.rc-stickers'),'click',e=>{const b=e.target.closest('button');if(!b)return;motif=+b.dataset.decal;play('tap');decorate()});
  on(ok,'click',()=>{if(!input.value.trim())return;ok.disabled=true;done({stars:3,note:input.value.trim().slice(0,52)})});
  decorate();update();
  return ()=>ctrl.abort();
 }
 const finders=(x,y,w,h,c)=>path('M'+x+' '+(y+18)+'v-18h18M'+(x+w-18)+' '+y+'h18v18M'+(x+w)+' '+(y+h-18)+'v18h-18M'+(x+18)+' '+(y+h)+'h-18v-18',c,3.4);
 let snapped=false,setting=0,zoom=1;
 const after=day===28;
 const target=after?61:42;
 const aligned=()=>Math.abs(setting-target)<=11;
 const ready=()=>aligned()&&(!after||zoom===2);
 const shootText=()=>after?tr('先选 2×，把曝光调到绿区。','Choose 2× and set exposure in the green zone.','2×にして露出を緑の範囲に合わせよう。'):tr('把焦点调到绿区，按快门拍合照。','Slide into the green zone and take a selfie.','緑の範囲にピントを合わせ、写真を撮ろう。');
 const cameraTip=()=>ready()?tr('清楚了！按下快门。','Ready! Press the shutter.','今だ！シャッターを押そう。'):after&&zoom!==2?tr('点画面右下角的 2×。','Tap 2× in the viewfinder.','右下の2×をタップ。'):tr('拖动滑杆或点绿区。','Slide or tap the green zone.','つまみを緑の範囲へ。');
 function camera(){
  const sea=image('sunset.webp',0,0,500,296);
  const corners=after?finders(189,77,122,100,ready()?'#8cffe5':'#fffef8'):finders(85,41,135,124,ready()?'#abffcf':'#fff')+finders(282,41,135,124,ready()?'#abffcf':'#fff');
  return '<g class="rc-exposure">'+crop(0,0,500,296,after?sea:selfie(),zoom===2?'178 44 310 184':'0 0 500 296')+'</g>'+
    rect(0,0,500,296,0,'#25283715')+times(2,i=>path('M'+(167+i*166)+' 0V296M0 '+(99+i*98)+'H500','#ffffff7d',1))+
    corners+rect(13,12,85,31,15,'#192f3ca8')+label(56,33,after?'EV':'AF',15,cream)+
    '<g class="rc-camera-state"></g>'+
    (after? [1,2].map((z,i)=>button('zoom',z,group(389+64*i,253,dot(0,0,26,zoom===z?cream:'#172e3ac2')+label(0,6,z+'×',19,zoom===z?ink:cream)),z+'×')).join(''):'');
 }
 function adjustCamera(){
  const panel=$('.rc-exposure');if(!panel)return;
  panel.style.filter=after?'brightness('+(.37+setting*.0106)+') saturate('+(1.1+setting*.002)+')':'blur('+Math.max(0,(Math.abs(setting-target)-10)*.08)+'px)';
  $('.rc-camera-state').innerHTML=dot(27,27,5,ready()?'#6dffd7':'#f28861')+
    rect(207,246,86,31,14,'#172e3acc')+label(250,267,after?(((setting-target)/20).toFixed(1)):setting+'%',17,ready()?'#94ffdf':cream);
  msg.textContent=cameraTip();
  ok.disabled=!ready();
  $('.rc-score').textContent=ready()?'✓':setting+'%';
 }
 const intro={
  stamp:tr('挑个相纸颜色，给照片贴一枚贴花。','Choose a border. Add a sticker.','台紙の色を選んで、シールを貼ろう。'),
  panel:tr('把三张照片拼成一幅完整的校园全景。','Rebuild the campus panorama.','3枚の写真でキャンパスの全景を作ろう。'),
  sew:tr('相纸撕破了。沿亮点压紧星形贴纸。','Trace the star to mend the torn print.','破れた写真に沿って星型シールを押さえよう。'),
  light:shootText()
 }[flavor];
 const hints={
  stamp:tr('也可以点一下贴花。','Or tap a sticker.','シールをタップしてもOK。'),
  panel:tr('拖到缺口，或先点照片再点位置。','Drag or tap a print, then its place.','写真をドラッグするか、写真と置き場所をタップ。'),
  sew:tr('按住滑动，或逐个点亮。','Trace the seam or tap each dot.','なぞっても、一つずつタップしてもOK。'),
  light:cameraTip()
 }[flavor];
 const finishText={
  stamp:tr('收进相册','Keep photo','アルバムへ'),panel:tr('布展完成','Finish board','展示する'),
  sew:tr('收好合照','Keep photo','写真をしまう'),light:tr('收好晚霞','Keep sunset','夕焼けを保存')
 }[flavor];
 const praise={
  stamp:tr('贴好啦，还可以试试别的搭配。','Lovely. Try other combinations or keep this one.','貼れたよ。ほかの組み合わせも試せるよ。'),
  panel:tr('连树梢的线条都对上了。','Even the treetops line up.','木の先までぴったり合った。'),
  sew:tr('这颗星正好盖住了裂口。','The star covers the tear perfectly.','星がきれいに破れ目を隠した。'),
  light:tr('拍到了，水面上还有一道金光。','Captured a ribbon of gold on the river.','川面に金色の光が写った。')
 }[flavor];
 let n=0,locked=false,drag=null,selected=-1;
 const count=day===0||day===28?1:day===13?10:3;
 const panels=[{x:134,y:103},{x:250,y:103},{x:366,y:103}];
 const slots=[{x:247,y:245},{x:383,y:245},{x:113,y:245}];
 const seq=Array.from({length:10},(_,i)=>{const a=Math.PI*i/5,r=i%2?48:92;return {x:250+Math.sin(a)*r,y:198-Math.cos(a)*r}});
 
 const placed=new Set();
 const allColors=[tr('珊瑚','Coral','珊瑚色'),tr('蜜黄','Honey','蜂蜜色'),tr('湖绿','Jade','翡翠色'),tr('晴蓝','Sky','空色'),tr('丁香','Lilac','藤色'),tr('米白','Ivory','生成り')];
 const bar='<div class="rc-colors" hidden>'+col.map((c,i)=>'<button type="button" data-color="'+i+'" style="--rc-color:'+c+'" aria-label="'+allColors[i]+'"></button>').join('')+'</div><label class="rc-bright" hidden><span>−</span><input class="rc-range" style="--rc-target:'+target+'%" aria-label="'+tr('调节','Adjust','調整')+'" value="0" type="range" min="0" max="100"><span>＋</span></label>';
 root.innerHTML='<section class="rc-board rc-'+flavor+'"><div class="rc-caption"><b>'+intro+'</b><span class="rc-score"></span></div><svg class="rc-plate" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 296" stroke-linecap="round" stroke-linejoin="round" role="group" aria-label="'+intro+'">'+defs()+'<g class="rc-scene"></g><g class="rc-top"></g></svg>'+bar+'<div class="rc-end"><span aria-live="polite">'+hints+'</span><button type="button" class="rc-finish" disabled>'+finishText+' <span aria-hidden="true">›</span></button></div></section>';
 const svg=$('.rc-plate'),body=$('.rc-scene'),front=$('.rc-top'),msg=$('.rc-end>span'),ok=$('.rc-finish');
 const contains=(p,q,r)=>Math.hypot(p.x-q.x,p.y-q.y)<=r;
 const button=(type,i,art,title,on=true)=>'<g class="rc-pick" role="button" tabindex="'+(on?0:-1)+'" data-'+type+'="'+i+'" aria-label="'+title+'" aria-disabled="'+!on+'">'+art+'</g>';
 function stamp(){
  const goal=group(349,152,dot(0,0,30,'#fff1d2cb')+path('M0 -29A29 29 0 1 1 -.1 -29',red,2,'none','stroke-dasharray="4 5"')+path('M-8 0H8M0-8V8',red,3));
  const art=day===28?image('sunset.webp',0,0,500,296):selfie();
  if(day===28)return desk()+'<g transform="rotate(-3 250 148)">'+rect(43,18,414,260,2,cream)+crop(52,27,396,226,art,'178 44 310 184')+tape(236,19,5,'#d98073bb')+label(250,270,'29  /  30',12,'#7c7460')+'</g>';
  return desk()+rect(110,14,288,188,4,'#7a573c38')+rect(106,10,288,188,4,col[album.body])+crop(114,18,272,158,art,'0 0 500 296')+tape(119,25,-31,'#ffefc2cc')+
  (n?group(349,152,dot(0,0,29,paper)+badges[album.motif][1]):goal)+
  rect(24,212,452,75,16,'#9d653927')+rect(24,209,452,75,16,'#fff9e8')+
  badges.map(([title,art],i)=>button('part',i,group(64+74.5*i,247,dot(0,2,29,'#ab704934')+dot(0,0,29,'#fffdf6',n&&album.motif===i?mint:'#e9d7b6',n&&album.motif===i?3:1.3)+art),title)).join('');
 }
 function tile(i,x,y,w,h){return crop(x,y,w,h,image('map.webp',0,0,500,296),[50+i*132,58,132,169].join(' '))}
 function panel(){
  return desk()+rect(51,12,398,186,6,'#95685050')+rect(48,9,398,186,6,'#fef7e6')+
  crop(58,25,381,150,image('map.webp',0,0,500,296),'34 58 430 169')+
  panels.map(({x,y},i)=>group(x,y,placed.has(i)?tile(i,-58,-78,116,150):
    button('slot',i,rect(-58,-78,116,150,0,'#fff7e5c2','stroke="#ae8566" stroke-width="2" stroke-dasharray="6 6"')+dot(0,0,17,'#f2dbb6')+label(0,6,'+',24,'#956e49'),String(i+1)))).join('')+
  tape(61,27,-31,'#df9079c7')+tape(444,176,-37,'#a9ceafde')+
  slots.map(({x,y},i)=>group(x,y,rect(-36,-44,72,90,3,placed.has(i)?'#d0cea6':selected===i?mint:cream,'stroke="'+(selected===i?ink:'#d7b987')+'" stroke-width="2"')+(placed.has(i)?path('M-8 0l6 6 12 -14',mint,3):tile(i,-31,-39,62,79)+button('part',i,rect(-36,-44,72,90,3,'transparent'),tr('照片','Photo','写真')+' '+([2,3,1][i]))))).join('');
 }
 function sew(){
  const line=seq.map(q=>q.x+','+q.y);
  const thread=n?'<polyline points="'+line.slice(0,n).join(' ')+(n===10?' '+line[0]:'')+'" fill="none" stroke="'+red+'" stroke-width="5"/>':'';
  return desk()+rect(13,8,474,281,3,cream)+crop(20,15,460,260,selfie(),'0 0 500 296')+path('M250 139L254 163L246 205L253 224','#fffbef',5)+
  group(250,198,path(star(107,.58),'#ffeeac',3,ref('patch'),'opacity="'+(n===10?1:.87)+'"')+path(star(92,.52),'#a66d42',2.3,'none','stroke-dasharray="4 6"'))+
  thread+seq.map(({x,y},i)=>group(x,y,i<n?dot(0,0,6,red)+dot(0,0,2.5,cream):button('seam',i,(i===n?'<circle class="rc-pulse" r="25" fill="#fff8ccab"/>':'')+dot(0,0,i===n?16:8,i===n?mint:cream,i===n?'#fffaf0':'#bc8348',2.4)+(i===n?label(0,5,i+1,16,cream):'')+dot(0,0,25,'transparent'),tr('第'+(i+1)+'点','Press '+(i+1),(i+1)+'点目'),i===n))).join('')+
  (n<10?'':group(250,198,path('M-25 1l18 17 34 -41',red,9)));
 }
 const taking=()=>!snapped&&(day===0||day===28);
 const sound=()=>play('tap');
 function progress(){
  if(n>=count)return;
  n++;sound();render();
  if(n===count){
   $('.rc-board').classList.add('rc-done');
   front.innerHTML=times(18,i=>'<g class="rc-flake" style="--rc-delay:'+((i*17)%130)+'ms;--rc-x:'+Math.round(Math.cos(i*2.4)*(100+i*5))+'px;--rc-y:'+Math.round(Math.sin(i*2.4)*(78+i*3))+'px;">'+group(250,148,path(star(6+i%6),'white',1,col[i%6]))+'</g>');
  }
 }
 function render(){
  $('.rc-bright').hidden=!taking();
  $('.rc-colors').hidden=day!==0||!snapped;
  $('.rc-caption b').textContent=taking()?shootText():after?tr('晚霞留在相纸上了。','Your sunset print','夕焼けの一枚'):intro;
  ok.innerHTML=(taking()?tr('按快门','Shoot','撮る'):finishText)+' <span aria-hidden="true">'+(taking()?'◎':'›')+'</span>';
  if(taking()){body.innerHTML=camera();adjustCamera();return}
  body.innerHTML=day===7?panel():day===13?sew():stamp();
  if(day===0)$$('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.color===album.body)));
  $('.rc-score').textContent=n+' / '+count;
  ok.disabled=n<count;
  msg.textContent=n===count?praise:hints;
 }
 function stampChoice(i){
  album.motif=i;
  if(!n)progress();else{sound();render()}
 }
 function setTile(i){
  if(selected<0){msg.textContent=hints;return}
  if(i!==selected){
   msg.textContent=tr('边缘没接上，试试另一个位置。','The edges don’t match. Try another place.','つながらないね。別の場所に置いてみよう。');return
  }
  placed.add(i);selected=-1;progress();
 }
 function choose(node){
  const data=node.dataset;
  if(data.zoom){zoom=+data.zoom;sound();render()}
  else if(data.part&&day===0)stampChoice(+data.part);
  else if(data.part&&day===7){selected=+data.part;sound();render();msg.textContent=tr('点上面的一处缺口。','Tap a gap above.','上の空いている場所をタップ。')}
  else if(data.slot)setTile(+data.slot);
  else if(data.seam&&n===+data.seam)progress();
 }
 const svgPoint=e=>{const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(svg.getScreenCTM().inverse())};
 const piece=q=>q.closest('.rc-pick');
 function start(e){
  if(locked||drag||e.button!==0)return;
  const p=svgPoint(e),node=piece(e.target);
  if(!node&&day!==13)return;
  const which=node?.dataset.part;
  e.preventDefault();svg.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,p,node,which,active:false};
  if(day===13&&n<count&&contains(p,seq[n],30))progress();
 }
 function follow(e){
  if(!drag||drag.id!==e.pointerId)return;
  const q=svgPoint(e);
  if(day===13){if(n<count&&contains(q,seq[n],30))progress();return}
  if(drag.which==null||(!drag.active&&contains(q,drag.p,7)))return;
  drag.active=true;
  const i=+drag.which;
  front.innerHTML=group(q.x,q.y,day===0?dot(0,0,32,cream)+badges[i][1]:rect(-47,-59,94,118,3,cream)+tile(i,-42,-54,84,108));
 }
 function end(e){
  if(!drag||drag.id!==e.pointerId)return;
  const z=drag;drag=null;
  if(day===13)return;
  if(z.active)front.innerHTML='';
  if(e.type!=='pointerup')return;
  const q=svgPoint(e);
  if(!z.active){if(z.node)choose(z.node);return}
  if(day===0){
   if(q.y<202&&q.x>91&&q.x<422)stampChoice(+z.which);
   else msg.textContent=hints;
  }else if(day===7){
   const i=panels.findIndex(p=>Math.abs(q.x-p.x)<=58&&Math.abs(q.y-p.y)<=83);
   selected=+z.which;render();if(i>=0)setTile(i);
  }
 }
 const ctrl=new AbortController();
 const on=(node,type,handler)=>node.addEventListener(type,handler,{signal:ctrl.signal});
 on(svg,'pointerdown',start);on(svg,'pointermove',follow);on(svg,'pointerup',end);on(svg,'pointercancel',end);on(svg,'lostpointercapture',end);
 on(svg,'keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const node=piece(e.target);if(!node)return;
  e.preventDefault();const key=node.dataset;choose(node);
  const next=n>=count?ok:day===13?$('[data-seam="'+n+'"]'):key.zoom?$('[data-zoom="'+zoom+'"]'):key.part?$('[data-slot]'):$('[data-part]');
  next?.focus({preventScroll:true});
 });
 on(svg,'click',e=>{if(e.detail===0&&piece(e.target))choose(piece(e.target))});
 on($('.rc-range'),'input',e=>{setting=+e.target.value;adjustCamera()});
 on($('.rc-colors'),'click',e=>{
  const b=e.target.closest('button');if(!b)return;
  album.body=+b.dataset.color;sound();render();
 });
 on(ok,'click',()=>{
  if(locked)return;
  if(taking()){
   if(!ready())return;
   snapped=true;if(after)progress();else{sound();render()}
   svg.classList.add('rc-flash');return;
  }
  if(n<count)return;
  locked=true;done({stars:3,lamp:{...album}});
 });
 render();
 return ()=>{ctrl.abort();drag=null};
};
})();

