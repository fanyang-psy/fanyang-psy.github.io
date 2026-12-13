/* Original transparent youth-anime-inspired visual-novel vector sprites.
   Face, hair, clothing and expression layers are drawn independently.
   Copyright 2026 Fan Yang. */
const Characters=(()=>{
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