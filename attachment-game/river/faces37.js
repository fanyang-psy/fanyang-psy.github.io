
window.CampusInk=(()=>{
 function character(g,r,look=1){
  if(g===1){
   const y=[515,0,1024][look],h=[508,510,511][look],w=506,W=388,H=W*h/w;
   return `<svg x="${(320-W)/2}" y="${410-H}" width="${W}" height="${H}" viewBox="${3+512*r} ${y} ${w} ${h}" overflow="hidden" preserveAspectRatio="none"><image href="river/men37.webp" width="1024" height="1536"/></svg>`
  }
  const a=look===1,k=g===0?1:g===1?0:2;
  const y=(a?[1,514,1026]:[1,419,837])[k],w=a?505:309,h=a?506:399;
  const x=a?3+512*r:2+Math.round(313.5*(r+(look===2?2:0)));
  const sw=a?1024:1254,sh=a?1536:1254;
  const width=a?398:318,height=width*h/w;
  return `<svg x="${(320-width)/2}" y="${410-height}" width="${width}" height="${height}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden" preserveAspectRatio="none"><image href="river/${a?"cast":"looks"}37.webp" width="${sw}" height="${sh}"/></svg>`
 }
 function portrait(g,r,look=1,mood=""){
 return `<svg aria-hidden="true" class="inkface campus-romance cast36 ${mood}" viewBox="0 0 320 410" data-gender="${g}" data-look="${look}">${character(g,r,look)}</svg>`}
 return {character,portrait}
})();

