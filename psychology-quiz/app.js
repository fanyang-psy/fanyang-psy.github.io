import {fields, blocks, leading, deviceLanguage, guide, scenes, methodOrder, describe} from './quiz.js?v=13';
import {words} from './words.js?v=16';

const $ = (selector) => document.querySelector(selector);
const mast = $('#mast'), main = $('#main'), footer = $('#footer'), dialog = $('#dialog');
const gameRoot = 'https://fanyang-psy.github.io/psychology-quiz/';
const sharePage = () => 'play-' + lang + '.html';
const shareURL = () => gameRoot + sharePage();
const labels = {zh:'中文', ja:'日本語', en:'English'};
const get = (key) => {try {return localStorage.getItem(key)} catch {return null}};
const key = 'psy-quiz.language';
const param = new URLSearchParams(location.search).get('lang');
const valid = value => Object.hasOwn(labels, value);
const pref = get(key);
// A localized link must open in its own language, even on a returning visitor's device.
const entryLanguage = location.pathname.match(/\/(?:play-)?(zh|ja|en)\.html$/)?.[1];
let preference = valid(param) ? param : entryLanguage || (valid(pref) ? pref : 'auto');
const locale = () => preference === 'auto' ? deviceLanguage([...(navigator.languages || []), navigator.language]) : preference;
let lang = locale(), w = words[lang];
let page = 'home', answers = [], pos = 0, winner = '', busy = false, cardVersion = 0;
function shuffle(items) {
  const a=[...items];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
let roundOrders=[], tieOrder=[];
const two = n => String(n).padStart(2,'0');
const colors = {C:'#438bf1', D:'#44b890', S:'#ff9561', P:'#ae90e6', L:'#fa7c88', E:'#f7c343'};
const icons = {
  book:'M12 6Q6 2 2 5V19Q7 16 12 20Q17 16 22 19V5Q18 2 12 6V20',
  globe:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M2 12H22M12 2Q3 12 12 22Q21 12 12 2Z',
  down:'M6 9l6 6 6-6',right:'M3 12h17M13 5l7 7-7 7',back:'M21 12H4M11 5l-7 7 7 7',
  clock:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 6v6l4 2',
  cards:'M3 15L2 5l13-2M7 8l14 1-1 12-14-1zM10 12l7 .5M10 16l4 .3',
  ext:'M6 18L18 6M7 6H18V17',
  cross:'M5 5l14 14M19 5L5 19',
  reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 .7 6',
  info:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M11 11h1v6h1M12 7v.4',
  save:'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',
  share:'M5 11v10h14V11M12 15V3M7 8l5-5 5 5',
  check:'M4 12l5 5L20 6',
  bars:'M3 5h14v3H3zM3 11h18v3H3zM3 17h10v3H3z',
  pen:'M3 21l1-6L17 2l5 5L9 20zM14 5l5 5M4 15l5 5',
  star:'M12 2L15 8.4 22 9.5 17 14.5 18 21 12 18 5.7 21 7 14.5 2 9.5 9 8.4Z'
};
const icon = (id) => `<svg class="icon ${id}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[id]}"/></svg>`;
const art = (id,cls='') => `<img class="art ${cls}" src="assets/${id}.webp" alt="" width="480" height="480" draggable="false">`;
function preload(id) {
  const img = new Image(); img.src='assets/'+id+'.webp';
}
const out = (href,text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}${icon('ext')}</a>`;
const stroke = `<svg class="swash" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path fill="#ffcb45" d="M3 11Q110 -1 281 5L299 8 284 10 294 15Q164 11 17 23L22 19 0 19 10 15Z"/></svg>`;
const rays = `<svg class="rays" aria-hidden="true" viewBox="0 0 60 52" fill="#f79a35"><path d="M7 30L2 3 9 1 12 29ZM21 34L34 3 41 7 25 37ZM32 45L55 26 59 32 35 50Z"/></svg>`;
// X reads the static head of each language page. Keep browser sharing in sync
// when a player changes language or follows an old ?lang= link mid-session.
function syncSharePage() {
  const target = new URL(sharePage(), location.href);
  const current = new URL(location.href);
  current.pathname = target.pathname;
  current.searchParams.delete('lang');
  current.searchParams.delete('v');
  if (current.href !== location.href) {
    try { history.replaceState(history.state, '', current.href); } catch {}
  }
  const imageURL = gameRoot + 'assets/quiz-' + lang + '.jpg';
  const tags = {
    'og:image': imageURL, 'twitter:image': imageURL,
    'og:url': shareURL(), 'og:locale': w.ogLocale,
    'og:title': w.title, 'twitter:title': w.shareTitle,
    description: w.preview, 'og:description': w.preview, 'twitter:description': w.preview,
    'og:image:alt': w.coverAlt, 'twitter:image:alt': w.coverAlt
  };
  for (const [key, value] of Object.entries(tags)) {
    const attr = key.startsWith('og:') ? 'property' : 'name';
    const tag = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (tag) tag.content = value;
  }
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = shareURL();
}
function chrome() {
  w=words[lang];
  document.documentElement.lang=w.lang;
  document.title=w.title;
  syncSharePage();
  mast.innerHTML=`<div class="wrap nav">
    <div class="brand"><img src="assets/cat.svg" width="45" height="39" alt="">${w.brand}</div>
    <div class="controls">
      <button class="quiet" data-act="atlas">${icon('book')}${w.atlas}</button>
      <label class="language">${icon('globe')}<span>${labels[lang]}</span>${icon('down')}
        <select aria-label="${w.language}" id="language">${Object.entries({auto:w.auto,...labels}).map(([id,label])=>`<option value="${id}" ${id===preference?'selected':''}>${label}</option>`).join('')}</select>
      </label>
    </div>
  </div>`;
}
function author() {
  const rm='https://researchmap.jp/fan.yang?lang='+(lang==='ja'?'ja':'en');
  const gs='https://scholar.google.com/citations?user=OyVh94cAAAAJ&amp;hl='+({zh:'zh-CN',ja:'ja',en:'en'}[lang]);
  const profile = 'https://fanyang-psy.github.io/'+(lang==='en'?'':lang+'.html');
  return `<section class="author" aria-label="${w.author}">
    <a class="identity" href="${profile}" aria-label="${w.profile} · ${w.credit}" target="_blank" rel="noopener noreferrer">
      <img class="portrait" src="assets/yang.webp" alt="" width="92" height="92">
      <span><small>${w.author}</small><strong>${w.name}</strong><span class="roman">${w.roman}</span></span>
    </a>
    <div class="profiles">${out(rm,'researchmap')}${out(gs,'Google Scholar')}</div>
  </section>`;
}
function notice() {
  return `<small class="disclaimer">${w.note.join(lang==='en'?' ':'')}</small>`;
}
function home() {
  return `<div class="wrap cover">
    <section class="intro">
      <div class="kicker">${icon('cards')}${w.scenes}<i></i>${icon('clock')}${w.duration}</div>
      <h1>${w.headline.replace('</em>',stroke+'</em>').replace('<br>',rays+'<br>')}</h1>
      <p>${w.intro}</p>
      <div class="cover-action"><button class="primary" data-act="start">${w.start}${icon('right')}</button>${notice()}</div>
      <img class="art cover-art" src="assets/cover.webp" alt="" width="1280" height="853" fetchpriority="high" draggable="false">
    </section>
    ${author()}
  </div>`;
}
function question() {
  const tie = pos===blocks.length;
  const [scene,...options] = tie ? [w.extraTitle] : scenes[lang][pos];
  const keys = tie ? tieOrder.filter(id=>leading(answers).top.includes(id)) : roundOrders[pos];
  const methods = methodOrder[pos];
  const index = tie?w.extra:w.step+' '+two(pos+1)+' / 10';
  const ask = tie?w.whyExtra:methods?w.study:w.q;
  const buttons = keys.map((field, i)=>{
    const originalIndex = tie ? -1 : blocks[pos].indexOf(field);
    const method=methods ? `<b>${w[methods[originalIndex]]}</b> ` : '';
    const text = tie ? guide[lang][field][3] : options[originalIndex];
    const checked = tie ? winner===field : answers[pos]===field;
    return `<button class="option${checked?' checked':''}" data-id="${field}" data-act="choose" aria-pressed="${checked}">
      <span class="letter" aria-hidden="true">${'ABCDEF'[i]}</span><span>${method}${text}</span>
    </button>`;
  }).join('');
  return `<section class="wrap quiz${tie?' tiebreak':''}${methods?' method':''}${keys.length>3?' many':''}">
    <div class="quiz-nav">
      <button class="quiet" data-act="back">${icon('back')}${pos?w.prev:w.home}</button>
      <div class="track" aria-hidden="true">${blocks.map((_,i)=>`<i class="${i<pos?'done':i===pos?'now':''}"></i>`).join('')}</div>
      <strong class="number">${index}</strong>
    </div>
    <div class="question">
      <div class="scene">${art(tie?'speech':['06','02','03','07','speech','01','07','01','09','07'][pos])}</div>
      <div class="prompt">
        <h1>${scene}</h1>
        <p class="ask">${icon('pen')}${ask}</p>
        <div class="choices">${buttons}</div>
      </div>
    </div>
  </section>`;
}
function result() {
  const {counts,top}=leading(answers);
  const intro=describe(lang,winner,answers);
  const rows=fields.map((id,i)=>{
    const n=counts[id], best=id===winner;
    return `<li class="stat${best?' best':''}" style="--hue:${colors[id]}">
      <span class="label">${best?icon('star'):'<i></i>'}${lang==='en'?guide[lang][id][0].split(' ')[0]:guide[lang][id][0]}</span>
      ${meter(n,i)}
      <span class="value"><strong>${n}</strong><span>/10</span></span>
    </li>`;
  }).join('');
  return `<div class="wrap result">
    <div class="report">
      <section class="finding">
        ${art(winner,'outcome')}
        <div class="result-copy"><p class="ribbon">${w.finding}</p>
          <h1>${guide[lang][winner][0]}</h1>
          <p class="summary">${intro}</p>
        </div>
      </section>
      <section class="chart" aria-label="${w.chart}">
        <div class="chart-head"><h2>${icon('bars')}${w.chart}</h2><span>${w.match}</span></div>
        <ul>${rows}</ul>
        <p class="tip">${top.length>1?w.bonus:w.tip}</p>
      </section>
    </div>
    ${notice()}
    <div class="result-actions">
      <button class="primary small" data-act="save">${icon('save')}${w.save}</button>
      <button class="secondary" data-act="start">${icon('reset')}${w.again}</button>
      <button class="quiet" data-act="share">${icon('share')}${w.share}</button>
    </div>
    ${author()}
  </div>`;
}
// Each of the five ink-outlined cells represents one actual choice.
function meter(value,row) {
  let cells = '';
  for(let j=0;j<10;j++) {
    const wobble=(row+j)%3;
    const path=`M3 ${3+wobble*.35}Q15 ${1.2+wobble*.4} 33 3 Q36 3 36 6 L35.5 17 Q35 20 32 20 L5 20.5 Q1 20 2 16 Z`;
    cells+=`<g transform="translate(${j*39} 0)" class="${j<value?'filled':'blank'}" style="--wait:${j*70+row*36}ms">
      <path d="${path}" stroke="#292633" stroke-width="1.7" stroke-linejoin="round"/>
      ${j<value?`<path d="M6 8l4-2 11 .2M26 6l4 .5" stroke="#fff9dd" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"/><path d="M17 19l7-6m-1 6 7-6m-1 6 5-5" stroke="#282434" stroke-width="1.3" opacity=".25"/>`:''}
    </g>`;
  }
  return `<svg class="meter" viewBox="0 0 390 23" preserveAspectRatio="none" aria-hidden="true">${cells}</svg>`;
}
function render(focus=true) {
  const mode = page==='home' ? home : page==='quiz' ? question : result;
  document.body.dataset.page=page;
  main.innerHTML=mode();
  footer.innerHTML=`<div class="wrap foot">${page==='quiz'?`<span>${w.author} · ${w.credit}</span>`:''}
    <button class="quiet" data-act="info">${icon('info')}${w.about}</button></div>`;
  if(focus){ main.focus({preventScroll:true}); window.scrollTo(0,0) }
  if(page==='home') preload('01');
  if(page==='quiz'){
    if(pos<9)preload(two(pos+2));
    if(pos===8)preload('speech');
    if(pos>=9)fields.forEach(preload);
  }
}
function moveBack() {
  if(page!=='quiz')return;
  if(pos===0)page='home';
  else pos--;
  render();
}
function choose(button) {
  if(page!=='quiz'||busy)return;
  const id=button.dataset.id;
  busy=true;
  main.querySelector('.checked')?.classList.remove('checked');
  button.classList.add('checked');
  button.setAttribute('aria-pressed','true');
  button.querySelector('.letter').innerHTML=icon('check');
  // Mark immediately, advance automatically, and never count a double tap twice.
  setTimeout(()=>{
    if(pos===blocks.length){winner=id; page='result'}
    else {
      answers[pos++]=id;
      if(pos===blocks.length){
        const {top}=leading(answers);
        if(top.length===1){winner=top[0];page='result'}
      }
    }
    render();busy=false;
  },230);
}

function popup(kind,title,content) {
  dialog.className=kind;
  dialog.innerHTML=`<div class="modal-top"><h2 id="dialog-title">${title}</h2>
    <button class="close" data-act="close" aria-label="${w.close}">${icon('cross')}</button></div>
    <div class="modal-content">${content}</div>`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
function atlas(current) {
  const tabs=fields.map(id=>`<button data-act="field" data-id="${id}" aria-pressed="${id===current}">${guide[lang][id][0]}</button>`).join('');
  popup('atlas',w.atlasTitle,`<p>${w.atlasSub}</p><div class="tabs">${tabs}</div><div id="field" aria-live="polite"></div>`);
  showField(current);
}
function showField(id) {
  const [name,slogan,detail,example]=guide[lang][id];
  for (const b of dialog.querySelectorAll('[data-id]')) b.setAttribute('aria-pressed',b.dataset.id===id);
  $('#field').innerHTML=`<div class="field-detail">${art(id)}
      <div><small>${name}</small><h3>${slogan}</h3></div>
    </div><p>${detail}</p><blockquote>${example}</blockquote>`;
}
function info() {
  popup('info',w.about,notice()+w.explain.map(([title,p])=>`<h3>${title}</h3><p>${p}</p>`).join('')+
    `<h3>${w.read}</h3><div class="sources">${out('https://www.apa.org/education-career/guide/subfields',w.introSource)}
     ${out('https://dictionary.apa.org/personality-psychology',w.personalitySource)}</div>`);
}
let posterFile=null;
async function saveCard(){
  posterFile=null;
  const version=++cardVersion;
  popup('poster',w.saveTitle,`<p>${w.loading}</p>`);
  try{
    const {makeCard}=await import('./card.js?v=9');
    const data=await makeCard({w, lang, fields, colors, winner, guide:guide[lang], summary:describe(lang,winner,answers), ...leading(answers)});
    if(!dialog.open || version!==cardVersion)return;
    const blob=await (await fetch(data)).blob();
    if(!dialog.open || version!==cardVersion)return;
    posterFile=new File([blob],`psychology-${winner}-${lang}.png`,{type:'image/png'});
    const nativeShare=!!navigator.canShare?.({files:[posterFile]});
    $('.modal-content').innerHTML=`<img class="share-img" alt="${w.saveTitle} · ${guide[lang][winner][0]}" src="${data}">
      ${nativeShare?`<button class="primary small" data-act="share-card">${icon('save')}${w.album}</button>`:''}
      <a class="${nativeShare?'secondary':'primary small'}" download="psychology-${winner}-${lang}.png" href="${data}">${icon('save')}${w.download}</a>
      <p>${w.hold}</p>`;
  }catch{
    if(dialog.open && version===cardVersion) $('.modal-content').textContent=w.error;
  }
}
async function shareCard(){
  if(!posterFile)return;
  try{await navigator.share({files:[posterFile]})}catch(e){if(e.name!=='AbortError')$('.modal-content p').textContent=w.hold;}
}
async function share(){
  const url = shareURL();
  if(navigator.share){
    try{await navigator.share({title:w.title,text:w.shareTitle+'\n'+w.preview,url});return}
    catch(e){if(e.name==='AbortError')return}
  }
  try{
    await navigator.clipboard.writeText(url);
    $('#notice').textContent=w.copied;
    setTimeout(()=>$('#notice').textContent='',2000);
  } catch {
    popup('manual',w.share,`<p>${w.copy}</p><input aria-label="URL" value="${url}" readonly>`);
    $('dialog input').select();
  }
}
function updateLanguage(){
  lang=locale(); chrome(); render(false);
}
document.addEventListener('change',event=>{
  if(event.target.id!=='language')return;
  preference=event.target.value;
  try {localStorage.setItem(key,preference)}catch{}
  updateLanguage();
});
window.addEventListener('languagechange',()=>{
  if(preference==='auto'){
    if(dialog.open)dialog.close();
    updateLanguage();
  }
});
dialog.addEventListener('close',()=>{cardVersion++; dialog.innerHTML=''});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const b=dialog.getBoundingClientRect();
  if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)dialog.close();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');
  if(!b || busy)return;
  switch(b.dataset.act){
    case 'start': answers=[];winner='';pos=0;roundOrders=blocks.map(shuffle);tieOrder=shuffle(fields);page='quiz';render();break;
    case 'back': moveBack();break;
    case 'choose': choose(b);break;
    case 'info': info();break;
    case 'atlas': atlas(winner||'C');break;
    case 'field': showField(b.dataset.id);break;
    case 'close': dialog.close();break;
    case 'save': saveCard();break;
    case 'share-card': shareCard();break;
    case 'share': share();break;
  }
});
document.addEventListener('keydown',e=>{
  if(page!=='quiz'||busy||dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.tagName==='SELECT')return;
  if(e.key==='ArrowLeft'){e.preventDefault();moveBack();return}
  const i='abcdef'.indexOf(e.key.toLowerCase());
  const choice=i>=0?i:'123456'.indexOf(e.key);
  if(choice>=0)main.querySelectorAll('.option')[choice]?.click();
});
chrome();render(false);
