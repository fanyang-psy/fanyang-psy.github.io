
window.CampusInk=(()=>{
 function character(g,r,look=1,mood="") {
  if(g===1){
   // Painted three-quarter views, not a rotated frontal photograph.
   // The player looks right and the partner looks left in modern/period scenes.
   const modern=look===1,period=look===0;
   if(modern||period){
    const source=modern?"cast36":mood==="high"?"looks36":"looks37";
    const sx=modern?3+530*r:2+Math.round(313.5*r),sy=1;
    const sw=modern?1060:1254,sh=modern?1484:1254,cw=modern?524:309,ch=modern?485:399;
    const W=modern?366:300,H=W*ch/cw;
    return `<g class="malePose51 ${mood==="high"?"warm51":mood==="low"?"quiet51":""}"><svg x="${(320-W)/2}" y="${410-H}" width="${W}" height="${H}" viewBox="${sx} ${sy} ${cw} ${ch}" overflow="hidden" preserveAspectRatio="xMidYMax meet"><image href="river/${source}.webp" width="${sw}" height="${sh}"/></svg></g>`
   }
   // Preserve the unique western outfits; don't substitute a different costume.
   const y=1024,h=511,w=506,W=342,H=W*h/w;
   return `<g class="malePose51 ${mood==="high"?"warm51":mood==="low"?"quiet51":""}"><svg x="${(320-W)/2}" y="${410-H}" width="${W}" height="${H}" viewBox="${3+512*r} ${y} ${w} ${h}" overflow="hidden" preserveAspectRatio="xMidYMax meet"><image href="river/men37.webp" width="1024" height="1536"/></svg></g>`
  }
  const a=look===1,k=g===0?1:g===1?0:2;
  const y=(a?[1,514,1026]:[1,419,837])[k],w=a?505:309,h=a?506:399;
  const x=a?3+512*r:2+Math.round(313.5*(r+(look===2?2:0)));
  const sw=a?1024:1254,sh=a?1536:1254;
  const width=a?398:318,height=width*h/w;
  return `<svg x="${(320-width)/2}" y="${410-height}" width="${width}" height="${height}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden" preserveAspectRatio="none"><image href="river/${a?"cast":"looks"}37.webp" width="${sw}" height="${sh}"/></svg>`
 }
 function portrait(g,r,look=1,mood=""){
 return `<svg aria-hidden="true" class="inkface campus-romance cast36 ${mood}" viewBox="0 0 320 410" preserveAspectRatio="xMidYMax meet" data-gender="${g}" data-look="${look}">${character(g,r,look,mood)}</svg>`}
 return {character,portrait}
})();

