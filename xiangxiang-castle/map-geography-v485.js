(function(){
'use strict';
// V4.85: preserve the V4.84 simulation, characters, and storage. All coordinates
// are schematic north-up relationships, not surveyed coordinates or navigation.
const relocate=(spots,coords)=>{for(const spot of spots){const p=coords[spot[0]];if(p){spot[2]=p[0];spot[3]=p[1]}}};
relocate(places,{castle:[24,80],park:[16,16],cafe:[79,27],office:[80,79],market:[22,43],station:[53,49],northstreet:[53,20],southstreet:[53,79]});
// Toyama and Waseda are adjacent but separate sites. Two activity locations
// in 32 and 38 share an architectural group, with a small gameplay offset.
relocate(CAMPUSES.waseda.spots,{union:[15,12],arena:[49,14],hill:[48,41],hall:[18,76],experiment:[43,76],lab:[58,76],library:[79,48],cafeteria:[82,80],gate:[77,17],building19:[88,14]});
CAMPUSES.waseda.spots.find(s=>s[0]==='building19')[1]='19号馆（早稻田校区）';
CAMPUSES.waseda.path='M0 270Q190 248 380 262T800 265 M116 270V72 M144 270V454 M344 270V454H464 M464 270V454 M630 100V480 M630 270H790 M400 265V90';
CAMPUSES.waseda.decor='<path d="M8 40Q245 15 440 42L625 180 770 180V570H8Z" fill="#c5dbab" opacity=".65"/><path d="M290 172Q365 128 460 162L525 275Q462 320 350 287Z" fill="#a5c694"/><path d="M330 195l26 68 35-62 35 62 33-65" stroke="#eaf0d9" stroke-width="11" fill="none"/><path d="M635 0V180" stroke="#c3c6ba" stroke-width="23"/><path d="M635 0V180" stroke="#f8f5e7" stroke-width="2" stroke-dasharray="12 8"/>';
relocate(CAMPUSES.toyo.spots,{study:[34,14],cafeteria:[13,38],westgate:[14,67],class:[53,39],library:[54,14],southgate:[49,81],courtyard:[82,20],east:[83,51],gate:[82,82]});
CAMPUSES.toyo.path='M0 228H104 M104 402V228H425 M272 84H425V234 M425 234V486 M425 234H664 M664 120V492 M664 492H392 M104 402H392';
CAMPUSES.toyo.decor='<path d="M20 120H780V548H20Z" fill="#d7e7cf" opacity=".75"/><path d="M592 40Q665 16 757 55L765 178Q691 221 601 183Z" fill="#a9c993"/><path d="M606 118Q678 95 747 115M678 66V164" stroke="#eff1d9" stroke-width="10" fill="none"/><ellipse cx="676" cy="118" rx="20" ry="14" fill="#a7d2d6" stroke="#8db8b7" stroke-width="2"/>';
relocate(CAMPUSES.nagoyaCampus.spots,{pond:[14,13],engineering:[34,14],science:[66,16],library:[22,48],gate:[53,79],hall:[81,48],class:[20,82],cafeteria:[38,78],greenbelt:[52,48]});
CAMPUSES.nagoyaCampus.path='M425 0V600 M0 290H800 M176 290V492 M176 290L272 84 M425 290V96 M425 474H304 M648 290V100';
CAMPUSES.nagoyaCampus.decor='<path d="M0 10Q100 0 206 29L205 176Q104 198 0 166Z" fill="#b5d09c"/><path d="M20 39Q85 19 149 52Q201 103 157 146Q73 172 19 117Z" fill="#abd9dc" stroke="#8fbfc2" stroke-width="2"/><path d="M230 230H744V350H230Z" fill="#b2d69c"/><path d="M425 0V600" fill="none" stroke="#acb6ad" stroke-width="32"/><path d="M425 0V600" fill="none" stroke="#f8f5e7" stroke-width="2" stroke-dasharray="17 10"/>';
relocate(HOME_CITIES['上海'].spots,{home:[21,16],office:[82,45],park:[22,83],station:[54,49],cafe:[22,59],market:[22,33],north:[54,13],south:[54,84]});
relocate(HOME_CITIES['东京'].spots,{home:[16,15],'salt-home':[48,17],'malai-home':[82,15],school:[81,48],'kayo-homes':[48,49],park:[15,49],station:[48,85],cafe:[16,84],market:[82,84]});
relocate(HOME_CITIES['名古屋'].spots,{home:[20,49],school:[83,58],'kayo-homes':[50,14],park:[17,15],station:[49,49],cafe:[51,83],market:[17,83]});
const travelCoords={
'上海':[[48,22],[65,64],[84,32],[17,76],[38,51],[80,85]],
'苏州':[[77,16],[77,60],[52,19],[15,15],[36,51],[49,84]],
'南浔':[[68,16],[27,69],[15,43],[54,41],[85,78],[48,88]],
'杭州':[[27,31],[83,66],[77,19],[18,78],[47,80],[56,48]],
'丽江':[[62,78],[26,53],[51,38],[42,13],[85,76],[19,85]],
'大理':[[27,71],[67,41],[32,21],[87,19],[12,45],[66,85]],
'昆明':[[30,17],[34,60],[17,86],[62,28],[78,49],[69,84]],
'维也纳':cityWorlds['维也纳'].coords
};
for(const [city,points] of Object.entries(travelCoords)){cityWorlds[city].coords=points}
// Distances are compressed to fit the screen; fictional inns and shops stay
// intentionally generic. Keep water/landmark relationships independent of decor.
cityWorlds['苏州'].paths='M0 90Q140 65 288 306 M288 306Q420 210 616 105 M616 105V360 M416 114H616 M288 306Q375 418 392 504 M0 440Q280 480 800 450';
cityWorlds['苏州'].decor='<path d="M0 42Q115 64 180 145T325 286" stroke="#a8d6dc" stroke-width="37" fill="none"/><path d="M670 0Q605 190 660 330T665 600" stroke="#a8d6dc" stroke-width="34" fill="none"/><path d="M585 89h82m-82 250h82M190 210l40-24" stroke="#f5e4c8" stroke-width="18"/><ellipse cx="110" cy="90" rx="105" ry="64" fill="#b9d5a7"/>';
cityWorlds['上海'].paths='M0 130H680 M0 305Q250 285 520 384 M130 456Q260 385 390 315 M520 130V385 M680 0V600 M0 510H680';
cityWorlds['杭州'].paths='M0 425Q200 250 380 390T800 390 M590 0V600 M0 540Q150 420 380 480T800 500';
cityWorlds['丽江'].paths='M325 0Q410 110 408 228T496 468 M208 318Q320 345 408 228 M496 468H680 M152 510Q340 510 496 468';
cityWorlds['丽江'].decor='<path d="M0 122L108 46 163 91 325 5 465 121 565 70 680 134Z" fill="#a1bac5"/><path d="M270 42L325 5 386 55 355 47 332 65 310 43 292 56Z" fill="#fcfcf5"/><path d="M640 0Q610 225 681 390T690 640" stroke="#a4d6d8" stroke-width="35" fill="none"/><path d="M0 150Q175 95 340 158T800 156" stroke="#b0cba4" stroke-width="35" fill="none"/>';
cityWorlds['大理'].paths='M216 425Q180 260 256 126 M216 425Q380 470 528 510 M256 126Q410 95 695 114 M695 114Q745 330 640 510';
cityWorlds['大理'].decor='<path d="M0 0H56L95 85 40 164 109 253 51 354 109 458 35 600H0Z" fill="#a0be9e"/><path d="M418 -20Q375 100 451 195T420 390Q475 510 560 620H790V-20Z" fill="#9cd2df"/><path d="M458 -20Q410 100 491 195T460 390Q515 510 600 620H790V-20Z" fill="#b9e2e5"/><path d="M755 0Q770 260 755 600" stroke="#c5d9a5" stroke-width="45" fill="none"/>';
cityWorlds['昆明'].paths='M240 102H496 M240 102Q230 230 272 360 M496 168V504 M272 360H624 M272 360Q190 470 135 516';
cityWorlds['昆明'].decor='<ellipse cx="240" cy="102" rx="97" ry="65" fill="#b0dcdf"/><path d="M0 408Q140 385 245 477T470 600H0Z" fill="#9bcdda"/><path d="M0 448Q140 426 220 509T420 600H0Z" fill="#bfe4e5"/><ellipse cx="270" cy="358" rx="70" ry="49" fill="#bdd7a5"/>';
// All maps retain the original regional architecture. Unify the common materials,
// line weights, and road brush without touching character SVGs or sky.
const shades={'#e8e4d6':'#e0e7d4','#e4e8df':'#e1eadb','#dfe8cf':'#e1ead5','#eee8d6':'#e4ead7','#f0e6d3':'#e4ead7','#e2eacb':'#dfead1','#e8ebd1':'#e1ead4','#e4ebd3':'#e1ead4','#e9eed3':'#e2ead4','#e7ead1':'#e1ead4','#e8e9cf':'#e4ead7','#dce1c5':'#dce9cd','#e1e2cf':'#e0e9d6','#dce6c7':'#dfead0','#f5e5c6':'#f4ebd7','#fff5de':'#fdf7e9','#d6bf9a':'#c6bb9e','#b6a489':'#a8b098','#bb9e75':'#a9b29c','#a7c8ca':'#add7d9','#92c9d3':'#a3cdd5','#99d0d9':'#a2d2dc'};
function unify(svg){return svg.replace(/#[a-f0-9]{6}/gi,c=>shades[c.toLowerCase()]||c)}
const oldGround=groundWash;groundWash=function(base,seed,urban){return unify(oldGround(shades[base]||base,seed,urban))};
const oldRoad=storyRoad;storyRoad=function(raw,width){return unify(oldRoad(raw,width))};
const oldCommunity=communityLandscape;communityLandscape=function(){return unify(oldCommunity())};
const originalPengpu=pengpuBackdrop;
pengpuBackdrop=function(){return '<svg class="city-backdrop" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true">'+groundWash('#e1e2cf',37,true)+'<path d="M26 48Q205 8 346 54V540Q210 570 26 542Z" fill="#c3d9af"/><path d="M510 50Q650 14 780 50V552Q630 570 510 552Z" fill="#c5d7b2"/>'+groundPencil(37,100,true)+storyRoad('M432 0V600 M0 198H800 M0 354H800 M0 498H800 M175 0V600 M656 0V600',25)+'<path d="M432 0V600" stroke="#adbbb1" stroke-width="7" fill="none"/><path d="M432 0V600" stroke="#fbf7e9" stroke-width="2" stroke-dasharray="12 10" fill="none"/>'+[[80,90],[290,112],[110,285],[320,459],[650,90],[741,470]].map(([x,y],i)=>scenicTree(x,y,.48+i%2*.08)).join('')+'</svg>'};
const oldMap=mapBackdrop;mapBackdrop=function(city,travel,residential){return unify(oldMap(city,travel,residential))};
const oldCampus=campusBackdrop;campusBackdrop=function(key){return unify(oldCampus(key))};
const oldKayo=kayoBackdrop;kayoBackdrop=function(){return unify(oldKayo())};
// The Shanghai residential station line is north–south. Hotel and food
// landmarks are generic game buildings, not a disguised Oriental Pearl Tower.
cityWorlds['上海'].icons=['arcade','garden','bund','eurohouse','arcade','eurohouse'];
const oldIcon=storybookIcon;storybookIcon=function(svg){return unify(oldIcon(svg)).replace(/stroke="#(?:98775e|897662|8d705a|8c705b|80664e)"/g,'stroke="#8e7966"')};
// A short note in the location directory distinguishes the game map from a
// real navigation map, including fictional rooms, houses and meeting sites.
const oldDirectory=renderPlaceDirectory;
renderPlaceDirectory=function(sc){oldDirectory(sc);let d=document.querySelector('#placeDirectory');if(!d||!sc)return;d.dataset.mapNote=sc.kayo?'虚构交流场景':sc.campus?'参考官方校园地图 · 示意距离':sc.residential?'真实区域参考 · 住宅为虚构':sc.travel&&sc.city?'真实地标参考 · 示意距离':'生活社区 · 示意地图'};
renderedMapKey=null;renderDynamic();
})();