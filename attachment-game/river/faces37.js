
window.CampusInk=(()=>{
 function character(g,r,look=1,mood="") {
  if(g===1){
   // Keep the original painted faces and outfits; avoid the oversized, clipped shoulder crop.
   const y=[515,0,1024][look],h=[508,510,511][look],w=506,W=r?326:332,H=r?382:378;
   const angle=(r?-1:1)*(mood==="high"?2.1:mood==="low"?0.65:1.4);
   return `<g class="malePose50" transform="rotate(${angle} 160 405)"><svg x="${(320-W)/2}" y="${410-H}" width="${W}" height="${H}" viewBox="${3+512*r} ${y} ${w} ${h}" overflow="hidden" preserveAspectRatio="none"><image href="river/men37.webp" width="1024" height="1536"/></svg></g>`
  }
  const a=look===1,k=g===0?1:g===1?0:2;
  const y=(a?[1,514,1026]:[1,419,837])[k],w=a?505:309,h=a?506:399;
  const x=a?3+512*r:2+Math.round(313.5*(r+(look===2?2:0)));
  const sw=a?1024:1254,sh=a?1536:1254;
  const width=a?398:318,height=width*h/w;
  return `<svg x="${(320-width)/2}" y="${410-height}" width="${width}" height="${height}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden" preserveAspectRatio="none"><image href="river/${a?"cast":"looks"}37.webp" width="${sw}" height="${sh}"/></svg>`
 }
 function portrait(g,r,look=1,mood=""){
 return `<svg aria-hidden="true" class="inkface campus-romance cast36 ${mood}" viewBox="0 0 320 410" data-gender="${g}" data-look="${look}">${character(g,r,look,mood)}</svg>`}
 return {character,portrait}
})();

