(function atlas(){
'use strict';
const ink='#605e4b', roof='#9f6655', cream='#f0dbb4', shade='#c5ab86', pane='#94b4ab';
const wrap=(body)=>`<svg viewBox="0 0 160 112" aria-hidden="true"><ellipse cx="81" cy="100" rx="65" ry="7" fill="#536a4d" opacity=".16"/><g stroke="${ink}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const win=(x,y,w=18,h=21)=>`<path d="M${x} ${y}h${w}v${h}h-${w}Z" fill="${pane}"/><path d="M${x+w/2} ${y+1}v${h-2}m-${w/2-1} -${h/2-1}h${w-2}" stroke="#f4e5c7" stroke-width="2"/><path d="M${x-2} ${y+h+2}h${w+4}" stroke="#917963" stroke-width="2.5"/>`;
const door=(x,y,w=19,h=32)=>`<path d="M${x} ${y+h}V${y+7}q${w/2} -12 ${w} 0v${h-7}Z" fill="#819584"/><path d="M${x+4} ${y+h-8}v-${h-14}" stroke="#b4c3a7"/><circle cx="${x+w-5}" cy="${y+h/2+7}" r="1.6" fill="#e9ce89"/>`;
const roofTiles=(x,y,n,w)=>Array.from({length:n},(_,i)=>`<path d="M${x+i*w} ${y+(i%2)*2}l${w*.7} -3" stroke="#d3a185" opacity=".8"/>`).join('');
const pot=(x,y,c='#b98075')=>`<g transform="translate(${x} ${y})"><path d="M-8 0h16L5 13h-10Z" fill="${c}"/><path d="M0 0q-13-12-13-17 11-1 13 12Q3-21 11-18 13-8 0 0" fill="#82986e"/><path d="M0 0v-16" stroke="#687b5c"/></g>`;
const house=()=>wrap(`<path d="M39 94V41l47-27 41 24v56Z" fill="${cream}"/><path d="M127 38l18 13v39l-18 4Z" fill="${shade}"/><path d="M29 44 85 8l52 32-10 7-42-28-48 29Z" fill="${roof}"/><path d="M107 21V9h11v19" fill="#b27b62"/>${roofTiles(47,33,5,13)}<path d="M45 91h73" stroke="#b69c77" stroke-width="4"/>${win(48,54,18,22)}${win(103,54,16,22)}${door(76,63)}<path d="M82 51q-7-5-6-11 5-5 9 1 4-6 9-1 1 6-9 12Z" fill="#bf7968"/><path d="M11 90h25m-22-5v13m10-13v13m10-13v13" stroke="#9e9578" stroke-width="3"/>${pot(40,82)}${pot(133,84,'#b09570')}<path d="M69 96h34l7 5H65Z" fill="#c9b49a"/>`);
const cafe=()=>wrap(`<path d="M24 95V31h101v64Z" fill="#e9d7b8"/><path d="M125 31l19 10v50l-19 4Z" fill="#c0aa8c"/><path d="M20 32h110l-12-13H31Z" fill="#798b70"/><path d="M32 38h81v12H32Z" fill="#f5e8c9"/><path d="M61 41h14v6H61m14-5h3q4 3-3 4M58 49h22" fill="none" stroke="#977351"/><path d="M20 53h110l-5 17q-7 5-14 0-7 5-14 0-7 5-14 0-7 5-14 0-7 5-14 0-7 5-14 0-7 5-14 0Z" fill="#bd806d"/><path d="M33 54l-2 15m27-15-1 15m26-15v15m26-15 2 15" stroke="#efe2bb" stroke-width="7"/>${win(33,75,36,15)}${door(88,66,22,29)}<path d="M6 94h20m-10 0v8m-8-21h16m-8 0v13" stroke="#896d4e" stroke-width="3"/>${pot(139,84)}`);
const market=()=>wrap(`<path d="M23 96V36h112v60Z" fill="#eddfb8"/><path d="M16 36 30 17h99l14 19Z" fill="#af8054"/><path d="M31 26h91" stroke="#e3c497" stroke-width="2"/><path d="M17 43h126v16q-8 8-16 0-8 8-16 0-8 8-16 0-8 8-16 0-8 8-16 0-8 8-16 0-8 8-16 0-7 8-14 0Z" fill="#829576"/><path d="M33 44v17m32-17v17m32-17v17m32-17v17" stroke="#eee3c1" stroke-width="8"/><path d="M35 68h68v22H35Z" fill="#8eaa9d"/><path d="M34 79h71m-46-10v20m21-20v20" stroke="#f2e4c3" stroke-width="2"/>${door(113,69,15,27)}<path d="M18 85h27l-3 13H21Z" fill="#b98c63"/><g fill="#bd7462"><circle cx="24" cy="84" r="4"/><circle cx="34" cy="83" r="4"/></g><circle cx="40" cy="84" r="4" fill="#d3b56d"/>`);
const station=()=>wrap(`<path d="M22 93V39h116v54Z" fill="#d9c8a7"/><path d="M11 41h138L139 23H25Z" fill="#71877c"/><path d="M17 37h126" stroke="#a8b5a0" stroke-width="3"/><path d="M54 91V57h52v34Z" fill="#6f887e"/><path d="M80 58v33m-23-18h46" stroke="#e4ddbf" stroke-width="2"/>${win(30,58,16,21)}${win(115,58,16,21)}<path d="M68 30h24v17H68Z" fill="#f2e6c9"/><circle cx="80" cy="38" r="6" fill="#f5edd7"/><path d="M80 33v5l3 1" fill="none"/><path d="M5 97h150m-145 5h140" stroke="#807d6c" stroke-width="2"/><path d="M27 95v8m24-8v8m24-8v8m24-8v8m24-8v8" stroke="#9b8d75" stroke-width="2"/>`);
const office=()=>wrap(`<path d="M34 96V23h93v73Z" fill="#d8cbb3"/><path d="M127 23l15 11v59l-15 3Z" fill="#b7ad97"/><path d="M28 24h105V15H28Z" fill="#87938a"/><path d="M37 50h85m-85 24h85" stroke="#b4a38c" stroke-width="1.3"/>${[43,70,97].map(x=>win(x,30,18,16)+win(x,55,18,15)).join('')}${door(71,73,18,23)}<path d="M32 92h34m29 0h32" stroke="#a4967d" stroke-width="3"/>${pot(27,83,'#a68d6d')}${pot(136,83)}`);
const park=()=>wrap(`<path d="M13 83Q43 65 85 75t63 10q-35 20-84 13T13 83Z" fill="#86a9a2"/><path d="M31 83q18-5 31 0m40 4q13-4 26-1" stroke="#e0e3c7" fill="none"/><path d="M29 79V45m99 35V37" stroke="#8a785d" stroke-width="5"/><path d="M4 49q-5-12 8-17 0-20 20-19 18-8 27 9 15 7 9 22-11 15-36 9-17 9-28-4Z" fill="#8ba47b"/><path d="M103 43q-11-15 1-24 1-15 19-15 18-8 25 7 17 4 12 21-8 21-28 15-18 11-29-4Z" fill="#77936c"/><path d="M12 35q8-6 16-3m88-15q10-7 20-4" stroke="#b3c59a" stroke-width="3" fill="none"/><path d="M61 72h38v7H61Zm0 11h38m-34-4-3 11m31-11 3 11" fill="#c59b70"/><path d="M10 97l5-6m3 6 4-4m115 2 4-8" stroke="#74916b"/>`);
const street=(north)=>wrap(`<path d="M10 95V49h42v46Zm46 0V33h45v62Zm49 0V47h45v48Z" fill="#e4cfad"/><path d="M6 49 13 35h37l8 14Z" fill="${north?'#ab755e':'#899b79'}"/><path d="M52 33 61 18h37l8 15Z" fill="#899787"/><path d="M102 47l7-15h39l6 15Z" fill="${north?'#b79760':'#b47c6d'}"/>${win(15,58,17,15)}${door(34,68,12,27)}${win(67,42,23,18)}${door(67,69,23,26)}${win(112,57,24,15)}${door(130,73,15,22)}<path d="M8 77h45m52 0h45" stroke="#bd8f6b" stroke-width="6"/><path d="M54 64h48" stroke="#b8a06e" stroke-width="5"/><path d="M6 99h148" stroke="#b1a084" stroke-width="3"/>`);
const core={castle:house,park,cafe,office,market,station,northstreet:()=>street(true),southstreet:()=>street(false)};
const oldPlace=placeBuilding;
placeBuilding=function(sc,spot){return !sc.travel&&!sc.campus&&!sc.residential&&!sc.kayo&&core[spot[0]]?core[spot[0]]():oldPlace(sc,spot)};
const oldIcon=storybookIcon;
storybookIcon=function(svg){if(svg.includes('viewBox="0 0 160 112"'))return svg;return oldIcon(svg).replace(/<g class="building-doodle"[\s\S]*?<\/g>(?=<\/svg>)/,'').replace(/#98775e/g,'#716c55')};
function tree(x,y,s,variant=0){
const leaves=['#789369','#8ca77a','#a5b78a','#8a9e74'],a=leaves[variant%4];
return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="28" rx="34" ry="8" fill="#687d59" opacity=".17"/><path d="M-3 29Q4 6 0-12m0 14-15-13m15 6 14-16" fill="none" stroke="#847254" stroke-width="5" stroke-linecap="round"/><path d="M-33 6q-15-12-2-27-1-16 17-20 8-15 24-9 14-5 23 10 19 2 18 18 14 16-1 28-14 12-29 2-14 12-31 1-12 7-19-3Z" fill="${a}" stroke="#667a57" stroke-width="1.6"/><path d="M-30-14q8-14 22-14m14-10q15 0 22 12M-17 3q6-5 13-3m21-7 10-5" fill="none" stroke="#c0cba0" stroke-width="2.7" stroke-linecap="round" opacity=".75"/></g>`;
}
function rooflet(x,y,s,c){
return `<g transform="translate(${x} ${y}) scale(${s})" stroke="#91836c" stroke-width="1.4"><path d="M-22 0h44v34h-44Z" fill="#e4d6b8"/><path d="m-28 1 28-22 28 22Z" fill="${c}"/><path d="M-14 9h9v11h-9zm20 0h9v11H6Z" fill="#98b0a1"/><path d="M-4 34V20h9v14" fill="#ad9a7e"/></g>`;
}
communityLandscape=function(){
const shrubs=[[26,96,.55,2],[53,140,.65,1],[203,35,.55,0],[260,72,.68,2],[735,55,.65,1],[776,121,.6,0],[54,262,.62,1],[240,284,.5,2],[748,274,.62,0],[780,398,.66,1],[35,457,.8,0],[66,566,.62,2],[258,568,.7,1],[530,575,.65,2],[759,560,.85,0],[605,360,.55,1]];
const littleHomes=[[276,23,.65,'#a68068'],[322,31,.52,'#849783'],[464,27,.6,'#b69571'],[526,55,.55,'#a67b6d'],[681,70,.52,'#819183'],[670,228,.54,'#a17a66'],[724,214,.57,'#a4a078'],[310,530,.5,'#aa9274'],[564,542,.54,'#9b8275']];
const paths='M-20 212Q90 188 160 200T320 191 510 208 820 184 M-20 400Q130 373 260 405T495 393 820 409 M250 50Q258 125 250 192T258 285 M560 33Q550 132 560 200T552 281 M258 331Q246 374 260 405T252 600 M560 333Q550 373 561 407T562 600';
const grasses=[[41,180],[76,175],[200,146],[294,114],[327,163],[591,120],[719,160],[759,190],[64,338],[190,357],[292,362],[510,356],[687,352],[44,535],[204,518],[291,581],[469,565],[620,529],[745,573]];
return `<svg class="city-backdrop atlas-ground" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true">
<rect width="800" height="600" fill="#cbd1a7"/>
<path d="M0 0H240Q273 73 224 152T0 164Z" fill="#a4b98b"/><path d="M598 0H800V184Q740 169 684 198L610 167Q582 86 598 0Z" fill="#d9d7ae"/>
<path d="M0 435Q117 418 207 452T297 600H0ZM577 414Q707 391 800 431V600H565Z" fill="#b9c397"/>
<path d="M0 262Q89 241 174 260T242 330H0ZM563 254Q689 233 800 254V343H563Z" fill="#d6d4b0"/>
<g fill="none" stroke="#aeb18e" stroke-width="1.4" opacity=".6"><path d="M28 12Q50 52 94 53m105 14q20 13 22 35M643 15q-27 51 13 88M24 485q61-16 103 0m470 18q65-24 120-3"/></g>
<path d="M20 35Q63 11 118 45T191 95Q152 136 80 122T20 35Z" fill="#93b5ab" stroke="#7d9b92" stroke-width="2.5"/><path d="M43 62q30 10 60 3m11 23q27 9 48 0M63 108q16 3 33 1" stroke="#dce3c7" stroke-width="2" fill="none" stroke-linecap="round"/>
<g stroke="#a3a78a" stroke-width="1.4" fill="#d8d5b2"><path d="M273 73h245v92H273Z"/><path d="M579 244h150v87H579Z"/><path d="M282 447h254v83H282Z"/></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths}" stroke="#a49e7e" stroke-width="29" opacity=".45"/><path d="${paths}" stroke="#e8d8ad" stroke-width="24"/><path d="${paths}" stroke="#efdfb8" stroke-width="16"/></g>
<path d="M0 294Q188 290 401 297T800 294" stroke="#b2a78e" stroke-width="35" fill="none"/><path d="M0 285H800M0 305H800" stroke="#837e6f" stroke-width="2.5" fill="none"/>${Array.from({length:39},(_,i)=>`<path d="M${i*21} 281v28" stroke="#94836c" stroke-width="3"/>`).join('')}
<path d="M339 267h126v62H339Z" fill="#e8dbb9" stroke="#9e947b" stroke-width="2"/><path d="M347 271h110m-110 54h110" stroke="#a4ac91" stroke-width="5"/>
<g stroke="#b4a07b" fill="#e9d9b1"><path d="M365 234h75v18h-75Z"/><path d="M365 346h75v18h-75Z"/></g>
${littleHomes.map(a=>rooflet(...a)).join('')}
${shrubs.map(a=>tree(...a)).join('')}
${grasses.map(([x,y],i)=>`<g transform="translate(${x} ${y})" stroke="#8b9e70" stroke-width="1.5" stroke-linecap="round" fill="none"><path d="M-7 2q0-7-4-9M0 3q1-10 6-13m3 11 5-5"/>${i%3===0?'<circle cx="6" cy="-11" r="3" fill="#e0ba76" stroke="none"/>':''}</g>`).join('')}
<g stroke="#8c7b5d" stroke-width="2" stroke-linecap="round"><path d="M37 418v40m15-40v40m15-40v40m15-40v40M33 433h53m-53 12h53" stroke="#ac9877"/><path d="M682 452v34m16-34v34m16-34v34m16-34v34m-52-19h56" stroke="#ac9877"/></g>
<g fill="#ae9777" stroke="#8c7b5d" stroke-width="1.5"><path d="M188 166h28v5h-28Z"/><path d="M190 171v9m23-9v9"/><path d="M605 476h34v6h-34Zm4 6v10m26-10v10"/></g>
</svg>`;
};
const oldRoom=roomBackdrop;
roomBackdrop=function(){return oldRoom().replace(/#fffaf0/g,'#eee4cd').replace(/#ffe9c9/g,'#e6d4b2').replace(/#eac099/g,'#c8aa86').replace(/#ffe1b8/g,'#dfc49d').replace(/#b7e5fa/g,'#a8c8c8').replace(/#9ed08c/g,'#8da77d').replace(/#efb09b/g,'#bd8977').replace(/#bf8874/g,'#9d7565')};
const oldRoad=storyRoad;
storyRoad=function(raw,width=27){const d=storyRoadPath(raw),w=Math.max(12,width*.8);return `<g class="storybook-road" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#a7a083" stroke-width="${w+3}" opacity=".6"/><path d="${d}" stroke="#e6d5ae" stroke-width="${w}"/><path d="${d}" stroke="#eddfbb" stroke-width="${w*.58}" opacity=".9"/></g>`};
const oldMap=renderMap;
renderMap=function(){
 oldMap.apply(this,arguments);
 const m=document.querySelector('#map');if(!m)return;
 if(!m.classList.contains('landscape-world')||placeView||tab==='awards'||tab==='room')return;
 const e=environment(S.minute,scene().city||scene().campus||'community');
 const layer=m.querySelector('.atlas-life');
 if(!layer){
  const node=document.createElement('div');node.className='atlas-life';node.setAttribute('aria-hidden','true');
  node.innerHTML='<svg class="atlas-birds" viewBox="0 0 120 30"><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 15q7-7 14 0 6-6 13-2M42 5q7-6 13 0 7-6 13-1M80 20q8-7 15 0 7-6 14-2"/></g></svg><svg class="atlas-leaves" viewBox="0 0 100 36"><g fill="#9baf7d" stroke="#71845b" stroke-width=".8"><path d="M8 10q16-13 22 0-12 8-22 0ZM48 25q10-13 23-7-4 12-23 7ZM80 8q8-11 17-3-4 9-17 3Z"/></g></svg>';
  m.appendChild(node);
 }
 const current=m.querySelector('.atlas-life');current.dataset.clear=String(e.period!=='night'&&e.weather==='sunny');current.dataset.season=e.season;
};
renderedMapKey=null;
renderDynamic();
})();
