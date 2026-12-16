
window.CampusInk=(()=>{
 function character(g,r,look=1){
  const a=look===1,k=g===0?1:g===1?0:2;
  const y=(a?[1,494,986]:[1,419,837])[k],w=a?524:309,h=a?480:399;
  const x=a?3+530*r:2+Math.round(313.5*(r+(look===2?2:0)));
  const sw=a?1060:1254,sh=a?1484:1254;
  const width=a?440:318,height=width*h/w;
  return `<svg x="${(320-width)/2}" y="${410-height}" width="${width}" height="${height}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden" preserveAspectRatio="none"><image href="river/${a?"cast":"looks"}36.webp" width="${sw}" height="${sh}"/></svg>`
 }
 function portrait(g,r,look=1,mood=""){
 return `<svg aria-hidden="true" class="inkface campus-romance cast36 ${mood}" viewBox="0 0 320 410" data-gender="${g}" data-look="${look}">${character(g,r,look)}</svg>`}
 return {character,portrait}
})();

