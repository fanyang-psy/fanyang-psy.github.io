/* Original transparent youth-anime style half-body sprites. Copyright 2026 Fan Yang. */
const Characters=(()=>{
const palette=[
 {hair:["#493a38","#34363e"],main:["#d18e8c","#729c96"],dark:["#9f626b","#4d7375"],light:["#f5dfcd","#e5e5c9"]},
 {hair:["#694b40","#39434b"],main:["#dfac98","#85a9bd"],dark:["#b47872","#577f9c"],light:["#fff1df","#e9efed"]},
 {hair:["#b57c4e","#775240"],main:["#b99dbe","#8498bc"],dark:["#806e9a","#576c94"],light:["#f6e7d8","#f2e9d8"]}
];
function sprite(st,g,p,mood="calm"){
 const P=palette[st]||palette[1],anc=st===0,west=st===2,f=g===0,m=g===1;
 const h=P.hair[p],main=P.main[p],dark=P.dark[p],light=P.light[p],skin=p?"#f1c2a9":"#f6d0b8",shadow=p?"#d99b8a":"#e5ae98",ink="#59464b",iris=west?(p?"#527881":"#8c925d"):"#725950";
 const path=(d,fill="none",stroke=ink,w=1.7)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const L=(d,c=ink,w=1.5)=>path(d,"none",c,w);
 const fill=(d,c)=>path(d,c,"none",0);
 const longer=f||(anc&&!m);
 // Individual hair silhouettes: loose side part, layered short hair, tied ancient style.
 let back=longer?path("M105 135C78 105 83 57 108 38C142 5 207 7 241 35C278 57 282 101 263 144C266 185 284 216 276 263C254 249 246 272 223 265L129 263C105 270 88 257 71 269C94 214 93 176 105 135Z",h):path("M102 141C85 113 82 75 100 51L91 53Q107 22 137 27Q155 8 184 18Q216 7 237 29L258 28L253 43Q277 60 271 99L258 148L238 189L119 185Z",h);
 if(anc&&m)back+=path("M152 26Q142 2 172 0Q205 -1 206 24L194 32Z",h)+L("M153 20Q180 26 205 19","#c9a878",4);
 if(anc&&f)back+=path("M109 44Q89 18 114 11Q135 3 147 28",h)+L("M106 32L81 14","#c8a576",3);
 let fringe;
 if(anc)fringe=path("M100 119Q85 76 115 45Q144 14 184 29Q227 11 255 53Q274 84 257 126L244 101Q225 74 182 54Q156 88 117 103L110 142Z",h)+L("M113 80Q151 49 175 39","#ffffff30",2)+L("M200 42Q239 56 251 88","#ffffff30",2);
 else if(f)fringe=path("M101 125Q83 79 111 46Q135 20 167 31Q204 11 239 37Q274 56 264 116L251 139Q249 104 224 80Q185 97 154 68Q144 98 120 107L112 146Z",h)+L("M112 75Q135 43 162 44","#ffffff30",2)+L("M190 40Q235 33 249 67","#ffffff30",2);
 else if(m)fringe=path("M101 119Q83 89 101 54L96 40L121 37Q140 17 163 28Q196 8 225 30L246 27L242 44Q273 61 265 110L253 131L246 87L228 100L222 74Q198 94 181 66L156 86L159 63Q134 83 113 91L110 134Z",h)+L("M112 56Q145 32 160 39","#ffffff30",2)+L("M188 33Q216 25 237 49","#ffffff30",2);
 else fringe=path("M101 123Q83 90 104 49Q143 13 176 28Q224 12 249 47Q276 68 263 121L252 143L245 104Q212 103 186 73L170 98L150 80L130 101L111 143Z",h)+L("M112 65Q143 38 166 42","#ffffff30",2)+L("M190 42Q222 37 246 65","#ffffff30",2);
 const face=path("M116 98Q131 66 181 65Q229 66 246 101L243 154Q235 177 218 192Q199 211 180 216Q161 213 143 198Q121 181 115 153Z",skin,ink,1.65)+fill("M239 109L243 153Q235 177 218 192Q199 211 180 216L163 209Q204 199 220 175Q234 151 239 109Z",shadow)+path("M115 132Q100 124 101 146Q103 163 119 164",skin,ink,1.4)+path("M245 132Q260 124 259 146Q257 163 241 164",skin,ink,1.4);
 const eyes=[151,209].map((x,i)=>{
 const d=i===0?"M134 134Q148 124 167 134Q151 144 135 137Z":"M193 134Q211 123 226 135L225 138Q208 144 193 134Z";
 return '<g class="sprite-eye">'+path(d,"#fff8eb",ink,1.2)+'<ellipse cx="'+(x+1)+'" cy="134" rx="6.3" ry="6.5" fill="'+iris+'"/><ellipse cx="'+(x+1)+'" cy="134" rx="2.9" ry="4.3" fill="#392f33"/><circle cx="'+(x-1)+'" cy="131" r="1.6" fill="#fff"/>'+L(i===0?"M133 134Q148 123 167 133":"M193 133Q211 122 227 135",ink,2.2)+'</g>';
 }).join("");
 const brows='<g class="expression brows">'+L("M137 117Q150 111 165 116",h,2.2)+L("M195 116Q211 110 224 118",h,2.2)+'</g>';
 const expr=brows+'<g class="expression eyes">'+eyes+'</g><g class="expression smile-eyes">'+L("M135 135Q150 126 165 135M195 135Q210 126 225 135",ink,2.2)+'</g><g class="expression worried-brows">'+L("M137 119Q151 118 165 112M195 112Q211 118 224 119",h,2.2)+'</g>'+L("M179 139L176 154L182 156","#ad796e",1.4)+'<g class="sprite-blush" opacity=".55">'+L("M132 157l9 -3m-4 8 9 -3M215 154l9 3m-5 2 9 3","#d99b91",1.3)+'</g><g class="expression calm-mouth">'+L("M170 180Q180 182 190 179","#a06267",1.7)+'</g><g class="expression happy-mouth">'+path("M168 178Q180 182 193 177Q184 190 172 183Z","#bc7679","#a06267",1.3)+L("M173 180Q183 182 189 179","#fff1e8",1.5)+'</g><g class="expression sad-mouth">'+L("M171 181Q181 176 190 180","#a06267",1.7)+'</g><g class="expression speaking-mouth">'+path("M173 178Q180 176 187 179Q185 185 177 184Z","#b87576","#a06267",1.2)+'</g>';
 const neck=path("M151 194L149 235Q166 251 180 252Q197 249 211 234L209 194Z",skin,ink,1.5)+fill("M151 194L209 194L211 224Q186 228 151 213Z",shadow);
 let outfit;
 if(anc){
 outfit=path("M45 540L48 362Q53 281 112 252L147 231L180 276L211 231L250 250Q309 280 315 363L321 540Z",main,ink,1.8)+fill("M252 253Q297 285 315 363L321 540H267L262 383Z",dark)+path("M148 232L180 276L231 380L216 399L125 248Z",light,ink,1.5)+path("M211 231L180 276L128 388L144 408L235 248Z",light,ink,1.5)+path("M47 429Q181 439 317 429L319 456Q180 469 45 456Z",dark,ink,1.5)+L("M77 301Q69 349 68 405M277 300Q292 348 295 409",dark,1.7);
 }else if(west){
 outfit=path("M43 540L47 356Q55 279 115 249L146 232L180 262L212 232L245 249Q308 279 315 356L321 540Z",main,ink,1.8)+fill("M244 249Q307 279 315 356L321 540H272L258 357Z",dark)+path("M146 232L180 260L212 232L221 540H139Z",light,ink,1.4)+path("M146 231L119 274L142 290L126 313L176 388L157 251M212 231L241 273L219 290L234 313L184 388L201 251",main,ink,1.6)+L("M178 390V540M73 353L120 361M244 361L290 353",ink,1.6)+[411,453,495].map(y=>'<circle cx="180" cy="'+y+'" r="3" fill="'+dark+'"/>').join("");
 }else{
 outfit=path("M43 540L49 355Q56 284 115 252L146 233L180 261L212 233L245 252Q304 281 313 355L321 540Z",main,ink,1.8)+fill("M245 252Q303 281 313 355L321 540H270L262 357Z",dark)+path("M145 233Q180 269 213 233L222 540H138Z",light,ink,1.3)+path("M145 233L118 262L145 304L180 263L215 304L242 262L213 233",main,ink,1.4)+L("M145 309L132 540M215 309L228 540M75 348Q101 353 121 348M82 365L80 399M118 366L119 396",dark,1.7)+L("M180 275V540",dark,1.3)+[324,367,410,453,496].map(y=>'<circle cx="180" cy="'+y+'" r="3" fill="'+dark+'"/>').join("");
 }
 // The hair behind the shoulders is genuinely transparent outside the silhouette.
 const hairTail=longer?fill("M103 165Q107 213 91 263L116 250Q130 205 119 171Z",h)+fill("M241 165Q249 207 265 259L241 249Q230 204 235 176Z",h):"";
 const arms='<g class="sprite-arm arm-left">'+L("M63 340Q78 398 77 465",dark,2)+'</g><g class="sprite-arm arm-right">'+L("M297 340Q281 398 284 466",dark,2)+'</g>';
 return '<svg class="character-sprite sprite-'+mood+'" viewBox="0 0 360 540" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g class="sprite-person">'+back+'<g class="sprite-body">'+neck+outfit+arms+'</g><g class="sprite-head">'+hairTail+face+fringe+expr+(anc&&f?L("M111 156V176","#c3a06b",2)+'<circle cx="111" cy="179" r="3.3" fill="#d5b380"/>':"")+'</g></g></svg>';
}
return {sprite};
})();