/* Original transparent, articulated visual-novel character sprites.
   No photographs, background pixels, masks, or image deformation.
   Copyright 2026 Fan Yang. */
window.HistoryV8=(()=>{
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
;
/* Original transparent youth-anime-inspired visual-novel vector sprites.
   Face, hair, clothing and expression layers are drawn independently.
   Copyright 2026 Fan Yang. */
window.HistoryV9=(()=>{
let serial=0;
const palette=[
 [["#473a40","#684851","#d4a3a4","#f7e4d2"],["#303b43","#3d6c79","#9abdb0","#e8dec1"]],
 [["#67463e","#a96c81","#e3b7b0","#faf0df"],["#38404b","#466b83","#9cbac5","#eaece5"]],
 [["#956340","#866584","#c9a6b8","#fbebdd"],["#624a40","#536d91","#91afcb","#f2e3cd"]]
];
function sprite(st,g,p,mood="calm"){
 const id="character"+(++serial),anc=st===0,west=st===2,f=g===0,m=g===1,other=g===2;
 const [hair,deep,main,trim]=(palette[st]||palette[1])[p];
 const skin=p?"#f4c9b1":"#f8d4bf",shadow=p?"#e6ad99":"#e9b4a5",ink="#5e4751",iris=west?(p?"#647f8c":"#8c9876"):"#76605a";
 const path=(d,fill="none",stroke="none",w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const line=(d,stroke=ink,w=1.6)=>path(d,"none",stroke,w);
 const shade=(d,col,alpha)=>'<path d="'+d+'" fill="'+col+'" opacity="'+alpha+'"/>';
 const grad=(n,a,b)=>'<linearGradient id="'+id+n+'" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const H="url(#"+id+"h)",K="url(#"+id+"s)",C="url(#"+id+"c)";
 const defs="<defs>"+grad("h",hair,"#342f37")+grad("s","#ffe5d4",skin)+grad("c",main,deep)+"</defs>";
 // A natural, slightly three-quarter-facing head; gender variants are styling,
 // not rigid templates. The two people have different hair parts and profiles.
 const long=f||anc&&other;
 let back=long?
 path("M104 144Q78 111 89 74Q94 45 124 32Q159 12 194 21Q246 20 264 67Q279 104 263 151L279 273Q266 288 247 267Q229 288 207 259L127 258Q105 283 84 263L101 201Z",H,hair,1.4):
 path("M103 143Q84 115 91 82Q89 50 124 34Q155 15 194 23Q237 20 260 55Q278 83 266 129L249 169L117 167Z",H,hair,1.4);
 if(anc&&m)back+=path("M151 31Q137 13 151 5Q176 -7 198 7Q215 17 202 32Z",H,hair,1.3)+line("M153 26Q179 33 203 25","#c4a57e",3);
 const fringe=anc?
 (p?path("M94 103Q86 66 118 42Q146 22 180 31Q217 20 247 46Q267 67 267 103Q239 83 206 57Q184 48 176 47Q144 78 113 100L102 131Z",H,hair,1.2):
 path("M94 104Q89 69 115 46Q147 24 184 31Q225 21 249 48Q267 67 265 103Q240 85 210 63Q199 52 183 46Q148 76 118 97L103 130Z",H,hair,1.2)):
 (west?path("M95 105Q84 78 99 55Q112 34 139 36Q153 17 180 26Q208 16 229 36Q250 34 260 59Q276 81 264 110L248 94Q229 69 209 68Q180 79 151 57Q136 82 115 96L103 131Z",H,hair,1.1):
 p?path("M95 104Q86 75 103 54Q118 29 151 31Q181 16 209 32Q242 25 256 54Q274 76 263 107L249 81L228 91L219 68L204 92L189 66Q166 85 144 88L150 67Q132 89 109 102L103 129Z",H,hair,1.1):
 path("M94 107Q83 75 104 49Q126 26 156 30Q189 13 224 34Q258 40 264 72Q272 88 262 107Q244 87 225 74L229 93Q203 82 178 54Q154 78 125 95L112 124L103 135Z",H,hair,1.1));
 const strands=line(p?"M108 76Q132 49 158 44M166 40Q194 32 218 48M224 47Q247 61 254 82":"M111 77Q130 49 159 41M168 36Q192 38 219 54M223 53Q245 63 254 86","#ffffff28",2.2)
 +(long?line("M100 155Q96 212 97 245M260 149Q269 205 264 249","#ffffff20",1.5):"");
 const accessory=anc?(f?path("M111 49L83 30","#c49a76","#c49a76",3)+path("M86 29q-12-9-17 2q8 12 17-2q12-9 18 2q-10 12-18-2","#e3a5ae",hair,.7)+line("M83 35L80 64","#d8ae78",1.7):line("M152 26L203 25","#c9ad84",3.2)):
 (other?path("M246 99l10-4l2 5l-10 4z","#c8b18b",hair,.7):"");
 const face=path(m?"M113 102Q114 66 151 56Q183 48 216 59Q249 71 250 104L246 156Q241 185 213 207Q195 222 180 224Q159 220 140 202Q116 181 113 151Z":"M112 102Q112 68 150 58Q181 48 216 60Q248 70 250 105L246 153Q242 182 215 205Q194 220 180 222Q158 218 139 201Q116 180 113 151Z",K,"#b48b80",1.2)
 +shade("M230 73Q251 88 250 116L246 154Q240 184 213 207Q228 177 229 150Z",shadow,.36);
 const ears=path("M114 126Q103 118 101 134Q99 150 115 159",""+skin,"#bb9185",1.1)+path("M248 126Q259 118 261 134Q263 151 246 159",skin,"#bb9185",1.1)+line("M106 136Q111 132 112 144M254 135Q249 132 249 144","#c79689",1);
 const eyebrow=(worried)=>'<g class="expression '+(worried?"worried-brows":"brows")+'">'+line(worried?"M130 122Q142 125 159 116M197 115Q213 124 228 121":"M130 119Q144 114 160 118M197 118Q213 113 228 119",hair,m?2.5:2.0)+'</g>';
 const eye=(x,far)=>{const width=far?16:17,top=f?127:129,y=139,rx=f?7.2:6.5,ry=f?9.0:8.0;
 const d="M"+(x-width)+" "+y+"Q"+(x-2)+" "+top+" "+(x+width)+" "+(y-1)+"Q"+(x+4)+" 148 "+(x-width)+" "+y+"Z";
 return '<g class="sprite-eye">'+path(d,"#fffaf4","#6b5150",.85)+
 '<ellipse cx="'+(x+1)+'" cy="138" rx="'+rx+'" ry="'+ry+'" fill="'+iris+'"/><ellipse cx="'+(x+1)+'" cy="138" rx="3" ry="5.4" fill="#493a3c"/><circle cx="'+(x-1.6)+'" cy="134.2" r="2" fill="#fff"/><circle cx="'+(x+4)+'" cy="141.2" r=".9" fill="#fff8ec"/>'+
 line("M"+(x-width)+" "+y+"Q"+(x-2)+" "+top+" "+(x+width)+" "+(y-1),hair,f?2.6:2.1)+
 (f?line("M"+(x-width)+" "+y+"l-3 -3",hair,1.6):"")+'</g>'};
 const eyes='<g class="expression eyes">'+eye(145,false)+eye(213,true)+'</g><g class="expression smile-eyes">'+line("M128 139Q145 127 162 139M196 138Q213 127 229 138",hair,2.2)+'</g>';
 const nose=shade("M179 143Q174 155 175 161L185 163Q179 156 179 143Z",shadow,.42)+line("M176 160Q180 163 184 161","#bf8c82",1.15);
 const blush='<g class="sprite-blush">'+[134,225].map(x=>'<ellipse cx="'+x+'" cy="161" rx="11" ry="4.2" fill="#d98c91" opacity=".23"/>').join("")+'</g>';
 const mouths='<g class="expression calm-mouth">'+line("M168 182Q179 185 190 181","#9f6468",1.9)+line("M175 188Q181 189 186 187","#d3a098",1.1)+'</g>'+
 '<g class="expression happy-mouth">'+path("M165 180Q178 184 194 179Q184 193 177 191Q170 190 165 180Z","#ad7376","#945e66",1.1)+path("M169 182Q180 185 191 181L187 184Q180 186 172 184Z","#fff5e9")+'</g>'+
 '<g class="expression sad-mouth">'+line("M169 184Q180 179 190 183","#9f6468",1.8)+'</g>'+
 '<g class="expression speaking-mouth">'+path("M173 181Q180 177 188 181Q187 189 180 190Q174 188 173 181Z","#a66b70","#985b63",1)+'</g>';
 const head='<g class="sprite-head">'+back+ears+face+fringe+strands+accessory+eyebrow(false)+eyebrow(true)+eyes+nose+blush+mouths+'</g>';
 const neck=path("M153 205L151 238Q162 254 181 258Q200 253 210 237L208 205Z",K,"#bc9084",1.1)+shade("M153 207Q180 233 208 207L209 231Q177 231 153 221Z",shadow,.5);
 let outfit=anc?
 path("M124 237Q95 249 64 268Q45 283 38 318L25 540H335L322 317Q315 283 296 269L235 238L180 300Z",C,deep,1.6)+path("M125 237L181 300L234 237L256 250L129 463L108 447L166 340L106 251Z",trim,deep,1.1)+path("M38 442Q179 462 322 442L324 471Q183 488 36 471Z",deep,hair,1.2)+path("M172 454L182 443L192 454L182 465Z","#e6bf8e"):
 west?
 path("M125 238Q97 248 62 271Q40 290 35 324L29 540H331L325 324Q320 290 299 271L235 238L180 277Z",C,deep,1.6)+path("M138 236Q180 272 222 236L215 540H144Z",trim,deep,.9)+path("M126 239L108 290L138 310L126 340L166 412L149 256M234 239L252 290L222 310L234 340L194 412L211 256",main,deep,1.4)+line("M181 284V530",deep,1.1):
 path("M125 238Q101 247 65 269Q42 287 35 320L27 540H333L325 320Q319 287 296 269L235 238L180 269Z",C,deep,1.6)+path("M145 236Q180 265 215 236L216 540H144Z",trim,deep,1.1)+path("M125 238L107 267L145 305L180 269L215 305L253 267L235 238L214 249L180 269L146 249Z",main,deep,1.4)+path("M73 337L111 331L113 367L76 373Z",main,deep,1.0)+line("M180 272V540",deep,1.1);
 outfit+=shade("M61 281Q95 274 116 312L109 540H28L35 321Q44 290 61 281Z",deep,.20)+shade("M289 273Q268 289 247 323L258 540H331L325 320Z",deep,.23)+line("M64 311Q77 352 66 390M294 312Q280 346 291 397M91 420Q106 448 102 483M267 423Q255 450 259 486",deep,1.2);
 if(!anc)outfit+=[331,374,417,460,503].map(y=>'<circle cx="180" cy="'+y+'" r="2.7" fill="'+deep+'"/>').join("");
 const arm=(left)=>'<g class="sprite-arm '+(left?"arm-left":"arm-right")+'">'+path(left?"M63 283Q47 305 39 345L29 445L64 456L87 367Q91 327 103 306Z":"M297 283Q315 305 321 345L331 445L296 456L273 367Q269 327 257 306Z",C,deep,1.3)+line(left?"M49 344Q53 375 43 405M37 431L68 443":"M311 344Q307 375 317 405M323 431L292 443",deep,1.1)+path(left?"M32 445L62 454L59 473L29 464Z":"M328 445L298 454L301 473L331 464Z",trim,deep,1)+path(left?"M31 462Q25 479 30 490L36 503Q41 507 43 501L41 486L48 497Q53 498 53 493L55 477L58 471Z":"M329 462Q335 479 330 490L324 503Q319 507 317 501L319 486L312 497Q307 498 307 493L305 477L302 471Z",K,"#b48b80",1)+'</g>';
 return '<svg class="character-sprite sprite-'+mood+'" viewBox="0 0 360 540" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+defs+'<g class="sprite-person"><g class="sprite-body">'+neck+outfit+'</g>'+arm(true)+arm(false)+head+'</g></svg>';
}
return {sprite};
})();
;
// Campus comic portraits — unified flat screen-print illustration. No external images required.
window.HistoryV341=(function makeCampusInk(){
  const ink="#193d55", paper="#fffdf6", skin="#ffe5d4", blush="#f49b9a", peach="#edac98";
  const path=(d,fill="none",stroke=ink,w=3.4)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(d,c=ink,w=2.6)=>path(d,"none",c,w);
  const fill=(d,c)=>path(d,c,"none",0);
  const ellipse=(x,y,rx,ry,c,stroke="none",w=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
  const circle=(x,y,r,c)=>ellipse(x,y,r,r,c);
  const group=(transform,content)=>`<g transform="${transform}">${content}</g>`;
  function dots(x,y,cols,rows,c,step=7,r=1.3){
    let s="";
    for(let j=0;j<rows;j++)for(let i=0;i<cols-j*.55;i++)s+=circle(x+i*step+(j%2)*step*.5,y+j*step,r,c);
    return s;
  }
  function character(gender=1,role=0,look=1,mood=""){
    gender=Number(gender);role=Number(role)?1:0;look=Number(look);
    const boy=gender===1,girl=gender===0,classic=look===0,western=look===2;
    const alt=!!role, long=girl||classic, happy=mood==="high",sad=mood==="low";
    const hair=alt?"#19394e":"#473d40";
    const hairLight=alt?"#316079":"#79605a";
    const cloth=classic?(alt?"#388fa1":"#4ab49a"):western?(alt?"#4f7b97":"#e37c7b"):boy?(alt?"#253b4b":"#548e72"):girl?(alt?"#f29aa6":"#5eaaa9"):(alt?"#657fa7":"#e78479");
    const shade=classic?(alt?"#206a85":"#278775"):western?(alt?"#30556e":"#b85b65"):boy?(alt?"#183244":"#37715e"):girl?(alt?"#cb667b":"#358c8d"):(alt?"#415f83":"#ba625d");
    const accent=alt?"#82cbd7":"#a8dbba";
    let back="";
    if(long)back+=path(girl&&alt?"M88 103Q59 137 65 198L52 273Q89 284 115 254L211 256Q252 280 266 253Q244 203 250 150Q252 76 204 59Z":"M94 92Q51 142 67 226Q73 265 44 314Q91 335 124 290L208 302Q252 321 278 299Q245 257 246 173L222 87Z",hair);
    const neck=path("M127 191L121 232Q135 255 159 260Q183 262 200 236L190 191Z",skin);
    const neckShadow=fill("M127 197Q153 227 189 200L196 224Q167 245 123 229Z",peach)+dots(138,220,5,2,"#d99585",7,1.15);
    let body=path("M13 410L22 328Q25 288 61 270L115 241Q157 272 202 239L254 263Q292 279 299 323L310 410Z",cloth,ink,4);
    body+=fill("M23 330Q36 305 61 288L51 410H13Z",shade)+fill("M255 269Q286 284 299 323L310 410H270L259 327Z",shade);
    body+=dots(32,333,5,6,ink,7,1.15)+dots(269,330,4,6,ink,7,1.15);
    if(classic){
      body+=path("M109 238L125 226L177 285L205 230L225 244L139 365L75 410H44Z",paper)+path("M198 230L222 241L120 410H81L164 285Z",accent);
      body+=line("M211 242L107 410M109 245L158 299",shade,3.3)+line("M57 297L82 347M253 294L238 352",ink,2.3);
      body+=group("translate(222 327)",line("M0 -15Q19 -8 3 1Q19 9 0 14Q-16 8 -3 1Q-19 -8 0 -15Z",paper,2.5)+circle(0,0,3,paper));
    }else if(boy&&alt&&!western){
      body+=path("M108 242Q156 291 208 242L219 248Q164 313 96 249Z",shade,ink,3.5);
      body+=line("M41 302L60 348M276 303L257 348M103 258Q158 306 213 255",ink,2.5);
      body+=group("translate(222 331)",path("M-16 0Q0 -26 16 0Q8 -5 0 0Q-8 -5 -16 0Z",paper,"none",0)+line("M0 -19V9Q0 16 7 12",paper,2.5));
    }else if(boy||western||!girl){
      body+=path("M116 241Q157 274 203 241L182 318L150 330L116 283Z",paper,ink,3.2);
      body+=path("M122 227L91 249L75 291L115 278L152 326L138 267Z",cloth)+path("M198 226L221 244L246 286L207 274L155 327L185 266Z",cloth);
      body+=line("M156 325L162 410M170 329L176 410M57 300L71 346M267 301L252 346",ink,2.8);
      body+=path("M198 321H245L242 363L221 374L198 363Z",cloth,ink,2.8)+line("M202 329H240",accent,2.2)+circle(167,352,3.5,paper)+circle(169,384,3.5,paper);
      if(western)body+=line("M56 292L72 322M253 295L239 322",accent,5);
    }else{
      body+=path("M112 239Q158 283 204 239L220 248Q156 309 97 250Z",paper)+line("M57 303L76 348M263 303L245 348",ink,2.5);
      if(!alt)body+=path("M66 268L83 258L101 410H84Z","#ed768c",ink,2.5);
      else body+=line("M111 252Q160 365 209 251",paper,4)+circle(159,312,6,"#ffda8e");
    }
    // Slight three-quarter faces, deliberately different silhouettes and hairstyles.
    const faceD=alt?"M99 102Q103 49 160 47Q225 40 239 101L235 158Q229 193 207 211L181 230Q171 237 156 229L121 211Q105 195 100 172Z":"M97 105Q97 49 159 44Q227 45 240 105L235 158Q229 194 205 214Q180 237 160 229Q120 217 105 183Z";
    let head=path(faceD,skin,ink,4);
    head+=fill("M100 123Q113 169 128 194Q145 217 170 229L150 220Q115 208 104 183Z",peach);
    head+=path("M106 144Q93 131 84 140Q72 153 86 172Q94 183 109 176",skin,ink,3.2)+line("M88 150Q100 144 102 162M92 161L99 166", "#b36d70",2.4);
    if(!boy)head+=circle(91,174,4.3,"#e6797e")+circle(90,173,1.5,paper);
    const cut=classic?"M103 146Q77 118 81 87Q86 37 143 35Q198 18 226 54Q250 79 238 125L217 95L202 76Q184 110 142 116L159 93Q124 117 110 146Z":
      girl&&alt?"M105 148Q75 122 79 82Q94 30 153 32Q208 15 237 64Q248 89 237 136L217 112L205 72Q185 110 151 118L164 90Q129 116 117 133L112 160Z":
      girl?"M104 145Q72 119 78 83Q90 32 148 30Q175 19 199 35Q234 35 242 78Q249 103 237 137L223 109Q216 81 197 64Q171 97 127 116L144 90Q115 114 111 148Z":
      alt?"M102 148Q83 144 77 119Q66 93 81 64Q101 27 145 24Q178 12 211 31Q241 49 247 79L241 130L222 109L208 80L212 114L192 103L180 76Q178 108 160 119L164 90Q146 116 126 122L133 99Q111 117 108 149Z":
      "M103 148Q88 146 78 124L82 109L65 117Q68 76 91 53Q111 29 143 27L137 15Q168 13 185 32Q212 21 233 48Q248 64 246 92L237 128L224 98L210 79L208 104Q188 92 177 73Q171 107 134 121L147 97Q122 118 110 147Z";
    head+=path(cut,hair,ink,4);
    head+=fill(alt?"M87 76Q122 29 171 34Q136 50 118 89L103 108L108 76L95 91Z":"M85 87Q105 42 150 34L172 39Q132 50 115 82L103 103L108 82L93 101Z",hairLight);
    head+=line(alt?"M113 68Q132 44 158 41M184 39Q210 48 224 70M200 71Q212 96 225 101":"M112 56Q134 36 159 38M175 44Q197 44 215 65M136 72Q133 94 117 107",hairLight,3);
    if(classic){head+=path("M135 34Q134 10 159 10Q182 9 189 31L176 39Z",hair,ink,3.2)+line("M119 24L196 43","#ed7685",4.5)+circle(120,24,5,"#ed7685")+line("M120 28L99 65","#ed7685",2.7)}
    if(girl&&!classic)head+=line("M91 100L111 90M93 107L112 97",alt?paper:"#f27b93",4);
    if(western)head+=line("M119 45Q139 19 162 31M188 39Q209 28 224 51",hairLight,3);
    // Printed, compact facial marks; no glossy eye highlights or airbrushed shading.
    const eye=(x,y,small)=>group(`translate(${x} ${y})`,happy?line("M-12 2Q0 -10 13 1",ink,3.4):line("M-12 0Q0 -7 13 0",ink,2.8)+ellipse(1,2,small?3.6:4.1,small?5.3:5.9,ink)+circle(2,0,1.3,paper));
    head+=line(sad?"M125 132Q139 124 151 129M191 128Q204 123 215 133":alt?"M123 131Q136 125 151 130M190 129Q204 126 218 132":"M123 129Q135 123 151 129M189 129Q202 123 217 131",ink,3.2);
    head+=eye(137,149,false)+eye(203,149,true);
    head+=line("M175 145L179 161L173 166", "#b46d68",2.3);
    head+=ellipse(126,171,11,4.2,blush)+ellipse(215,170,9,4,blush)+dots(121,168,3,2,"#e47d80",5,.95)+dots(210,168,3,2,"#e47d80",5,.95);
    head+=sad?line("M158 191Q172 182 187 190",ink,2.8):happy?path("M156 184Q172 189 190 183Q178 202 166 197Q158 192 156 184Z","#e77f83",ink,2.4):line(alt?"M156 186Q172 194 190 184":"M155 184Q172 194 192 182",ink,2.8);
    if((boy&&!classic)||(!boy&&!girl&&alt&&!classic)){
      const frame=alt?"M110 137Q127 132 157 136L159 151Q157 164 143 164H125Q114 164 111 154Z M183 136Q201 131 224 136L224 152Q222 163 208 163H196Q184 162 183 152Z":"M110 137Q131 130 156 136Q160 143 156 155Q153 166 139 165L125 164Q114 163 111 151Z M183 136Q202 130 224 137Q227 146 222 157Q219 165 205 164L195 163Q184 161 182 150Z";
      head+=line(frame,ink,2.6)+line("M159 143Q170 136 183 143M109 141L96 137M224 141L237 137",ink,2.7)+line("M118 141L116 148M191 140L189 147",paper,2.1);
    }
    const tilt=alt?-2:-6;
    return group(alt?"translate(320 0) scale(-1 1)":"translate(0 0)",back+neck+neckShadow+body+group(`rotate(${tilt} 160 205)`,head));
  }
  function portrait(g,r,look=1,mood=""){return `<svg class="inkface campus-comic" data-look="${Number(look)}" data-gender="${Number(g)}" data-mood="${mood==="high"||mood==="low"?mood:""}" viewBox="0 0 320 410" aria-hidden="true">${character(g,r,look,mood)}</svg>`}
  return {portrait,character};
})();

;
/* v34.3 — Campus romance portraits. Preserve illustrated faces, harmonize the
   artwork with the lake-blue printed world using a restrained color treatment.
   Every costume uses the original high-resolution transparent character atlas. */
window.HistoryV343=(()=>{
  let serial=0;
  const cells={
    modernMen:{file:"pair-v343",width:1536,height:1024,cols:2,rows:1},
    modernOthers:{file:"students",width:1122,height:1402,cols:2,rows:2},
    costumes:{file:"costumes",width:1277,height:1232,cols:4,rows:3}
  };
  function cell(gender,role,look){
    if(look===1){
      if(gender===1)return [cells.modernMen,role,0];
      return [cells.modernOthers,role,gender===0?0:1];
    }
    return [cells.costumes,role+(look===2?2:0),gender===1?0:gender===0?1:2];
  }
  function character(gender=1,role=0,look=1,mood=""){
    gender=[0,1,2].includes(+gender)?+gender:1;
    role=+role?1:0;
    look=[0,1,2].includes(+look)?+look:1;
    const [atlas,col,row]=cell(gender,role,look);
    const cw=atlas.width/atlas.cols,ch=atlas.height/atlas.rows;
    const insetX=atlas.file==="pair-v343"?4:3,insetY=atlas.file==="pair-v343"?4:3;
    const x=col*cw+insetX,y=row*ch+insetY,w=cw-2*insetX,h=ch-2*insetY;
    const id="campusPortrait"+(++serial);
    // Gentle screen-print palette: keep the natural face proportions and delicate
    // eyes. No destructive thresholding, heavy outlines, or blur.
    const tone=`<defs><filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".96"/><feComponentTransfer><feFuncR type="linear" slope="1.015" intercept=".005"/><feFuncG type="linear" slope="1.018" intercept=".008"/><feFuncB type="linear" slope="1.025" intercept=".012"/></feComponentTransfer></filter></defs>`;
    const lift=mood==="high"?-2:mood==="low"?2:0;
    const url="river/"+atlas.file+".webp?v="+(atlas.file==="pair-v343"?"34.3":"34");
    return tone+`<svg x="3" y="${4+lift}" width="314" height="406" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMax meet" overflow="hidden"><image href="${url}" width="${atlas.width}" height="${atlas.height}" filter="url(#${id})"/></svg>`;
  }
  function portrait(g,r,look=1,mood=""){
    return `<svg class="inkface campus-romance" data-look="${+look}" data-gender="${+g}" data-mood="${mood==="high"||mood==="low"?mood:""}" viewBox="0 0 320 410" aria-hidden="true">${character(g,r,look,mood)}</svg>`;
  }
  return {portrait,character};
})();

;

window.HistoryV36=(()=>{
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


;

window.HistoryV37=(()=>{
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


window.HistoricalPortraits={
 v8:(g,r,l,m)=>window.HistoryV8.sprite(l,g,r,m==="high"?"happy":m==="low"?"worried":"calm"),
 v9:(g,r,l,m)=>window.HistoryV9.sprite(l,g,r,m==="high"?"happy":m==="low"?"worried":"calm"),
 v14:(g,r)=>'<svg viewBox="0 0 320 410"><image href="assets/modern-'+g+'-'+r+'.webp" width="320" height="410" preserveAspectRatio="xMidYMax meet"/></svg>',
 v341:(g,r,l,m)=>window.HistoryV341.portrait(g,r,l,m),
 v343:(g,r,l,m)=>window.HistoryV343.portrait(g,r,l,m),
 v36:(g,r,l,m)=>window.HistoryV36.portrait(g,r,l,m),
 v37:(g,r,l,m)=>window.HistoryV37.portrait(g,r,l,m)
};
window.CampusInk=(()=>{
 const pick=()=>{try{const q=new URLSearchParams(location.search).get("art");if(q&&window.HistoricalPortraits[q])localStorage.setItem("attachment-art43",q);const k=q||localStorage.getItem("attachment-art43");if(window.HistoricalPortraits[k])return k}catch(e){}return "v9"};
 function character(g=1,r=0,l=1,m=""){const k=pick(),s=window.HistoricalPortraits[k](g,r,l,m);return '<svg x="0" y="0" width="320" height="410" viewBox="'+(k==="v8"||k==="v9"?"0 0 360 540":"0 0 320 410")+'" preserveAspectRatio="xMidYMax meet">'+s.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")+'</svg>'}
 function portrait(g,r,l=1,m=""){return '<svg class="inkface campus-romance cast36 history43" viewBox="0 0 320 410" data-gender="'+g+'" data-look="'+l+'" aria-hidden="true">'+character(g,r,l,m)+'</svg>'}
 return {portrait,character,pick}
})();
