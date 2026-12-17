/* V53: chapter wardrobe is a fictional illustration of the relationship, not a diagnosis. */
window.RelationshipLooks=(()=>{
 const decide=([f,a,v,m])=>m<38||f<30?"tired":a>=55&&v>=55?"mixed":a>=53&&a>=v?"uncertain":v>=53?"private":f>=65&&m>=65?"bright":"steady";
 function at(s){
  const chapter=s.phase===2?3:Math.floor(s.day/10),h=s.appearance53??={};
  if(!h[chapter]){
   const day=chapter*10-1,prior=chapter===0?s.initial:chapter===3?s.stats:[...s.trace].reverse().find(e=>e.day===day&&e.after)?.after;
   const stats=(prior||s.stats).slice();h[chapter]={form:decide(stats),stats};
  }
  return h[chapter].form
 }
 const titles={bright:["明朗而亲近","Bright and close","明るく親しげ"],steady:["自在的日常","Easygoing","穏やかな日常"],uncertain:["有些忐忑","A little uncertain","少し不安げ"],private:["安静的距离","Quiet space","静かな距離"],mixed:["犹豫与期待","Hope and hesitation","期待とためらい"],tired:["需要一点休息","Needing a rest","少し休みたい"]};
 let serial=0;
 const pin=(x,y,fill,shape)=>'<g transform="translate('+x+' '+y+')"><circle r="10" fill="#fff7e8" stroke="#695b61" stroke-width="1.1"/>'+shape.replaceAll("@",fill)+'</g>';
 const heart='<path d="M0 5C-12-2-4-10 0-5C4-10 12-2 0 5" fill="@"/>';
 const leaf='<path d="M-5 5Q-7-6 6-7Q9 3-5 5M-5 5L4-4" fill="@" stroke="#55776d" stroke-width=".8"/>';
 const star='<path d="M0-8L2-2 8-2 3 2 5 8 0 4-5 8-3 2-8-2-2-2Z" fill="@"/>';
 function accessory(form,look){
  if(form==="bright")return pin(224,370,"#d8888e",heart);
  if(form==="steady")return pin(96,386,"#91bba5",leaf);
  if(form==="uncertain")return '<g stroke="#81718b" stroke-width="1.2"><path d="M147 385Q174 365 194 384L178 396Q161 387 147 385Z" fill="#e7c3d2"/><path d="M177 386Q195 374 205 384L188 407L180 398Z" fill="#d8a5bd"/><circle cx="179" cy="387" r="4" fill="#f4dce5"/></g>';
  if(form==="private")return '<path d="M254 353L269 361 236 410H219Z" fill="#665e74" opacity=".9" stroke="#4e4b5d" stroke-width="1.2"/><path d="M260 359L226 410" stroke="#b9a9b9" stroke-width="1.3"/>';
  if(form==="mixed")return pin(222,382,"#d7b77d",star);
  return '<g stroke="#a18a8e" stroke-width="1"><path d="M121 392Q159 380 198 392L191 410H130Z" fill="#e5d5d0"/><path d="M135 394L139 410M147 391L150 410M160 391V410M172 391L170 410M184 394L181 410" stroke="#b9a3a5"/></g>';
 }
 function decorate(svg,form,look,mood){
  const cut=svg.indexOf(">"),inner=svg.slice(cut+1,-6),id="wardrobe53-"+(++serial);
  const hues={bright:"-8",steady:"0",uncertain:"16",private:"26",mixed:"-24",tired:"8"},sat={bright:"1.12",steady:"1",uncertain:".82",private:".72",mixed:".9",tired:".55"};
  const angle={bright:0,steady:0,uncertain:1.8,private:-1.5,mixed:1,tired:2.3}[form];
  const pose=mood==="high"?0:mood==="low"?angle+1:angle;
  const defs='<defs><linearGradient id="'+id+'g" x1="0" y1="0" x2="0" y2="1"><stop offset=".72" stop-color="white" stop-opacity="0"/><stop offset=".9" stop-color="white" stop-opacity=".83"/><stop offset="1" stop-color="white"/></linearGradient><mask id="'+id+'m" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="410"><rect width="320" height="410" fill="url(#'+id+'g)"/></mask><filter id="'+id+'f" x="0%" y="0%" width="100%" height="100%"><feColorMatrix type="hueRotate" values="'+hues[form]+'"/><feColorMatrix type="saturate" values="'+sat[form]+'"/></filter><g id="'+id+'a">'+inner+'</g></defs>';
  return svg.slice(0,cut)+' data-form53="'+form+'">'+defs+'<g transform="rotate('+pose+' 160 410)"><use href="#'+id+'a"/><g mask="url(#'+id+'m)" filter="url(#'+id+'f)"><use href="#'+id+'a"/></g>'+accessory(form,look)+'</g></svg>'
 }
 return {at,decide,titles,decorate}
})();
