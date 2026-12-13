/* Original transparent, articulated visual-novel character sprites.
   No photographs, background pixels, masks, or image deformation.
   Copyright 2026 Fan Yang. */
const Characters=(()=>{
let serial=0;
const styles=[
 {hair:["#302938","#252a37"],colors:[["#ab536e","#e7a5ad","#f8ded0"],["#356a78","#83b1ac","#e8d8b7"]]},
 {hair:["#49343e","#292f3b"],colors:[["#ae6e80","#e9c0ba","#f6eadc"],["#48677d","#96b7bd","#e9e8df"]]},
 {hair:["#a76b3f","#6c493d"],colors:[["#795879","#bf9cb6","#f7e8d9"],["#465b7b","#8b9ebc","#f4e1c6"]]}
];
function sprite(st,g,p,mood="calm"){
 const id="char"+(++serial),style=styles[st]||styles[1],f=g===0,m=g===1,anc=st===0,west=st===2,side=p===0?1:-1;
 const [deep,main,trim]=style.colors[p],hair=style.hair[p],skin=p?"#edbea4":"#f3cbb1",iris=west?(p?"#557a82":"#81926a"):"#635061";
 const grad=(n,a,b,c)=>'<linearGradient id="'+id+n+'" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="'+a+'"/><stop offset=".5" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>';
 const H='url(#'+id+'h)',K='url(#'+id+'s)',C='url(#'+id+'c)',D='url(#'+id+'d)';
 const defs='<defs>'+grad("h",hair,hair,"#20212d")+grad("s","#ffe5ce",skin,"#d59888")+grad("c",trim,main,deep)+grad("d",main,deep,"#343748")+'</defs>';
 const line=(d,col="#785566",w=1.5)=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const long=f||anc&&!m, w=m?58:54;
 let back=long?'<path d="M95 140Q70 80 101 46Q127 8 179 17Q235 10 263 51Q289 88 262 150L286 280Q260 306 229 274Q190 299 160 279Q118 306 75 273Z" fill="'+H+'" stroke="'+hair+'" stroke-width="2"/>':'<path d="M91 120Q72 73 104 39Q140 7 180 16Q222 8 256 40Q285 72 269 124L255 173H102Z" fill="'+H+'"/>';
 if(anc&&m)back+='<path d="M150 25Q132 -6 180 1Q223 0 210 26Z" fill="'+H+'"/><path d="M148 15Q180 23 212 15" stroke="'+trim+'" stroke-width="5" fill="none"/>';
 if(anc&&f)back+='<path d="M104 48Q69 19 101 5Q131 -9 151 29M211 29Q232 -9 261 5Q294 19 257 48" fill="'+H+'"/>';
 const front=anc?'<path d="M91 118Q73 58 111 34Q143 11 180 24Q226 9 252 39Q283 70 269 116Q238 88 180 52Q144 87 91 118Z" fill="'+H+'"/>'+line("M104 87Q151 62 173 35M191 40Q228 57 255 84","#ffffff30",2):west?'<path d="M91 112Q76 72 97 48Q107 21 144 27Q175 7 200 27Q244 11 262 49Q285 71 267 114Q248 79 216 68Q184 89 156 66Q129 91 91 112Z" fill="'+H+'"/>'+line("M106 58Q135 34 154 43M174 41Q204 33 220 50M228 46Q254 55 259 76","#ffffff37",3):'<path d="M91 113Q75 66 104 40Q140 9 175 26Q218 9 252 35Q286 60 269 114L249 79L230 93L211 60L191 82L171 57L145 84L131 64Z" fill="'+H+'"/>'+line("M106 63Q131 40 155 37M190 35Q222 29 249 51","#ffffff27",2);
 const adorn=anc?(f?'<path d="M103 44L74 20" stroke="#caa56e" stroke-width="4"/><path d="M86 32v42" stroke="#caa56e" stroke-width="2"/><circle cx="86" cy="77" r="5" fill="#e9ad9e"/><path d="M86 21q-15-16-23 0q6 15 23 0q17-14 23 0q-8 14-23 0" fill="#f2b2be" stroke="#af6f83"/>':'<path d="M145 27H215" stroke="#d7b779" stroke-width="5" stroke-linecap="round"/>'):f?'<path d="M254 104l12 -11m-9 19 13-12" stroke="'+trim+'" stroke-width="4" stroke-linecap="round"/>':'';
 let clothing=anc?'<path d="M64 277L124 234L180 302L236 234L296 277L328 540H32Z" fill="'+C+'"/><path d="M130 232L246 451L226 472L108 249Z" fill="'+trim+'"/><path d="M230 232L105 453L125 476L251 248Z" fill="'+trim+'"/><path d="M126 240L240 453M234 240L112 455" stroke="'+deep+'" stroke-width="3"/><path d="M38 436Q180 455 322 436L326 467Q180 488 34 467Z" fill="'+D+'"/><path d="M165 450l15-13 15 13-15 13z" fill="#e9c58d"/>'+line("M79 289Q72 344 58 389M281 289Q288 344 302 389",deep,2):west?'<path d="M68 278L130 236L180 260L230 236L292 278L326 540H34Z" fill="'+D+'"/><path d="M130 236L180 270L230 236L224 540H136Z" fill="'+trim+'"/><path d="M130 236L112 291L141 311L127 339L177 420L155 254M230 236L248 291L219 311L233 339L183 420L205 254" fill="'+C+'" stroke="'+deep+'" stroke-width="2"/><path d="M180 420V540" stroke="'+deep+'" stroke-width="2"/>'+[444,478,512].map(y=>'<circle cx="180" cy="'+y+'" r="4" fill="#c8ad88"/>').join(""):'<path d="M66 277L132 236L180 273L228 236L294 277L326 540H34Z" fill="'+C+'"/><path d="M132 236L180 273L228 236L217 540H143Z" fill="'+trim+'"/><path d="M132 236L112 268L145 310L180 273L215 310L248 268L228 236" fill="'+main+'" stroke="'+deep+'" stroke-width="2"/><path d="M142 302L128 540M218 302L232 540" stroke="'+deep+'" stroke-width="2"/><path d="M77 330H116V365H77Z" fill="'+main+'" stroke="'+deep+'" stroke-width="1.4"/><path d="M180 279V540" stroke="'+deep+'" stroke-width="1.5"/>'+[316,355,394,433,472].map(y=>'<circle cx="180" cy="'+y+'" r="3.5" fill="'+deep+'"/>').join("");
 if(anc)clothing+='<path d="M58 355Q82 336 104 356M256 356Q278 336 302 355" fill="none" stroke="'+trim+'" stroke-width="2" opacity=".65"/>';
 const body='<g class="sprite-body"><path d="M39 540L34 383Q35 290 103 251L144 228H216L257 251Q325 290 326 383L321 540Z" fill="'+D+'" stroke="'+deep+'" stroke-width="2"/><path d="M149 196L146 238Q180 266 214 238L211 196Z" fill="'+K+'" stroke="#bc887b" stroke-width="1.5"/>'+clothing+'</g>';
 const head='<g class="sprite-head">'+back+'<ellipse cx="116" cy="148" rx="11" ry="18" fill="'+K+'" stroke="#c18e82"/><ellipse cx="244" cy="148" rx="11" ry="18" fill="'+K+'" stroke="#c18e82"/><path d="M'+(180-w)+' 103Q'+(180-w)+' 66 180 61Q'+(180+w)+' 66 '+(180+w)+' 103L'+(180+w-1)+' 154Q232 188 205 208Q180 '+(m?225:220)+' 155 208Q128 188 '+(180-w+1)+' 154Z" fill="'+K+'" stroke="#b7837a" stroke-width="1.4"/>'+front+adorn+
 '<g class="expression brows">'+line("M137 119Q150 112 164 118","#59404a",2.6)+line("M196 118Q210 112 223 119","#59404a",2.6)+'</g>'+
 '<g class="expression eyes">'+[151,209].map(x=>'<g class="sprite-eye"><path d="M'+(x-15)+' 136Q'+x+' 123 '+(x+15)+' 136Q'+x+' 145 '+(x-15)+' 136Z" fill="#fff9ef" stroke="#65414d" stroke-width="1.4"/><ellipse cx="'+x+'" cy="135" rx="6.8" ry="8" fill="'+iris+'"/><ellipse cx="'+x+'" cy="135" rx="3.1" ry="5.1" fill="#302a35"/><circle cx="'+(x-2.2)+'" cy="132" r="2.2" fill="#fff"/>'+line("M"+(x-16)+" 136Q"+x+" 123 "+(x+15)+" 136","#493544",2.1)+'</g>').join("")+'</g>'+
 '<g class="expression smile-eyes">'+line("M136 136Q151 124 166 136M194 136Q209 124 224 136","#59404a",2.7)+'</g>'+
 '<g class="expression worried-brows">'+line("M137 119Q150 120 163 112M197 112Q210 120 223 119","#59404a",2.6)+'</g>'+
 '<path d="M180 137L177 156Q179 159 184 157" fill="none" stroke="#b98479" stroke-width="1.5" stroke-linecap="round"/><g class="sprite-blush"><ellipse cx="139" cy="159" rx="12" ry="5" fill="#e79594" opacity=".43"/><ellipse cx="221" cy="159" rx="12" ry="5" fill="#e79594" opacity=".43"/></g>'+
 '<g class="expression calm-mouth">'+line("M172 180Q180 182 188 180","#a46469",2.1)+'</g>'+
 '<g class="expression happy-mouth">'+line("M168 178Q180 189 192 178","#995866",2.4)+'</g>'+
 '<g class="expression sad-mouth">'+line("M172 182Q180 177 188 182","#a46469",2.1)+'</g>'+
 '<g class="expression speaking-mouth"><ellipse cx="180" cy="181" rx="7" ry="4" fill="#a76a70"/></g>'+
 (f&&anc?'<path d="M117 159v17M243 159v17" stroke="#d5ae76" stroke-width="2"/><circle cx="117" cy="179" r="4" fill="#e3b68b"/><circle cx="243" cy="179" r="4" fill="#e3b68b"/>':'')+'</g>';
 const arm=(left)=>{let a=left?64:296,b=left?42:318,c=left?82:278;return '<g class="sprite-arm '+(left?"arm-left":"arm-right")+'"><path d="M'+a+' 290Q'+b+' 365 '+b+' 437L'+c+' 446Q'+(left?101:259)+' 371 '+(left?103:257)+' 309Z" fill="'+C+'" stroke="'+deep+'" stroke-width="2"/><path d="M'+b+' 430L'+c+' 438L'+(left?79:281)+' 459L'+(left?45:315)+' 452Z" fill="'+trim+'" stroke="'+deep+'"/><path d="M'+(left?47:313)+' 452Q'+(left?44:316)+' 481 '+(left?60:300)+' 487Q'+(left?79:281)+' 484 '+(left?77:283)+' 459Z" fill="'+K+'" stroke="#b7837a" stroke-width="1.3"/></g>'};
 return '<svg class="character-sprite sprite-'+mood+'" viewBox="0 0 360 540" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+defs+'<g class="sprite-person">'+body+arm(true)+arm(false)+head+'</g></svg>';
}
return {sprite};
})();