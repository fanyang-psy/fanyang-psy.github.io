/* V41: expressive sunny super-deformed cast. No remote dependencies.
   Original game palettes and the three outfit families are retained. */
window.CampusInk=(()=>{
let serial=0;
const P=(d,f="none",s="#70505b",w=2.5)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const L=(d,s="#70505b",w=2.5)=>P(d,"none",s,w);
const E=(x,y,rx,ry,f,s="none",w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const C=(x,y,r,f)=>E(x,y,r,r,f);
const G=(tr,v)=>'<g transform="'+tr+'">'+v+'</g>';
const H=(x,y,r,f)=>G("translate("+x+" "+y+") scale("+r+")",P("M0 5C-22 -10 -9 -23 0 -12C9 -23 22 -10 0 5Z",f,"none"));
const flower=(x,y,r)=>G("translate("+x+" "+y+")",Array.from({length:5},(_,i)=>G("rotate("+(i*72)+")",E(0,-r*.65,r*.46,r*.72,"#ffc3d6","#d87792",.7))).join("")+C(0,0,r*.33,"#ffe6a0"));
function character(gender=1,role=0,look=1,mood=""){
 gender=[0,1,2].includes(+gender)?+gender:1;role=+role?1:0;look=[0,1,2].includes(+look)?+look:1;
 const id="sunny"+(++serial), girl=gender===0,boy=gender===1,anc=look===0,west=look===2,long=girl||anc,ponytail=girl&&role===1&&!anc;
 const hair=west?(role?"#95634e":"#ce975f"):role?"#514052":"#765044";
 const hairDark=west?"#724638":role?"#382f42":"#53383b",hairLight=west?"#ffe0a1":role?"#a38caa":"#c58a69";
 const cloth=anc?(role?"#81b8e8":"#83d9bc"):girl?(role?"#ffcf6f":"#f6a4be"):boy?(role?"#84bbe9":"#8ac7a6"):(role?"#b7a0ed":"#f2a38b");
 const clothDark=anc?(role?"#527fb7":"#4eab92"):girl?(role?"#dfa04a":"#d76e97"):boy?(role?"#548dcc":"#509a78"):(role?"#816bc2":"#ca746d");
 const iris=role?"#ab7850":"#9c6575", skin="#ffe5d3", shadow="#f4b6a5", line="#78535c", cream="#fffaf0";
 const happy=mood==="high"||mood==="happy",sad=mood==="low"||mood==="sad"||mood==="worried";
 const grad=(key,a,b)=>'<linearGradient id="'+id+key+'" x1="0" y1="0" x2=".45" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const defs='<defs>'+grad("hair",hair,hairDark)+grad("skin","#fff6e9",skin)+grad("cloth",cloth,clothDark)+grad("eye",hairDark,iris)+'<radialGradient id="'+id+'blush"><stop stop-color="#f88e9e" stop-opacity=".68"/><stop offset="1" stop-color="#f88e9e" stop-opacity="0"/></radialGradient></defs>';
 const h="url(#"+id+"hair)",k="url(#"+id+"skin)",c="url(#"+id+"cloth)",eyeFill="url(#"+id+"eye)";
 let back="";
 if(long&&!ponytail)back=P("M67 99C39 149 51 215 38 257Q22 281 41 321Q53 299 78 315Q115 346 162 313Q216 346 269 311Q283 298 274 268Q252 220 264 146Q257 54 162 48Z",h,hairDark,3)+L("M64 167Q70 243 47 284M81 190Q92 260 76 300M245 171Q235 244 258 286",hairLight,4);
 if(ponytail)back=P("M219 77Q284 56 301 125Q314 165 287 215Q276 243 292 268Q251 281 230 248Q214 229 233 201Q263 148 225 128Z",h,hairDark,3)+L("M257 99Q293 122 273 175T258 241",hairLight,5)+G("translate(244 87) rotate(20)",P("M0 0Q-39 -27 -42 -5L-32 21L0 5Q37 32 44 7L31 -20Z","#ffe59d","#ce9954",2)+E(0,2,8,11,"#f7bc68"));
 if(anc)back+=P("M130 45Q114 15 141 8Q183 -4 199 25L191 51Z",h,hairDark,2.6)+L("M124 34L199 29","#f0c986",4)+C(126,34,6,"#f6a8b9");
 // Tiny body, round hands and simplified adult clothing: head is the focus.
 let body=P("M111 249Q76 261 63 298L43 376Q44 391 67 394L80 376L240 376L253 394Q277 392 277 375L255 298Q244 263 209 249Z",c,clothDark,3);
 body+=P("M137 228L137 252Q160 274 183 252L183 228Z",k,"#cf928b",2);
 body+=P("M100 259Q113 250 135 245Q159 264 185 245Q211 249 221 259L230 400H90Z",c,clothDark,3);
 body+=L("M78 294Q92 312 88 349M242 294Q227 312 232 349M100 380Q159 390 221 380",clothDark,2.4);
 if(anc){
 body+=P("M128 247L102 261L190 387L218 384L171 277L192 246L180 241L160 264L140 241Z",cream,clothDark,2.2)+P("M184 245L202 255L123 384H99L161 279Z","#fff6e6",clothDark,2.2)+L("M99 370H222",clothDark,12)+H(160,374,.65,"#ffdd89");
 for(let i=0;i<4;i++)body+=flower(202+i%2*18,302+Math.floor(i/2)*22,6);
 }else if(girl){
 body+=P("M134 244Q160 266 186 244L200 253L181 281L160 268L139 281L120 253Z",cream,clothDark,2);
 body+=G("translate(160 280)",P("M0 0Q-26 -20 -30 -4L-26 13L0 4Q24 19 30 5L25 -12Z",role?"#7896d9":"#e26e9e",clothDark,2)+C(0,1,6,"#ffe5a3"));
 for(let i=0;i<4;i++){body+=L("M109 "+(309+i*17)+"H130M190 "+(309+i*17)+"H211",cream,2.5);body+=C(160,311+i*18,3.7,"#fff3c5")}
 }else{
 body+=P("M132 245Q160 268 188 245L197 257L184 291L160 273L136 291L123 257Z",cream,clothDark,2.3)+L("M160 276V398",clothDark,2.5);
 if(role)body+=P("M140 268L160 279L179 268L169 288L177 328L160 344L143 328L151 289Z","#7595d4","#5479b7",1.8);
 else {body+=P("M190 301H218V328L204 337L190 328Z",cloth,clothDark,2);body+=H(204,319,.46,"#fff6d2")}
 [312,345,378].forEach(y=>body+=C(160,y,3.5,cream));
 }
 body+=E(66,377,15,19,k,"#ce9b91",2)+E(254,377,15,19,k,"#ce9b91",2);
 body+=L("M59 375l-2 7M66 379l-1 7M251 379l1 7M258 375l2 7","#dba697",1.3);
 // Rounded cheeks, soft shadows and very large sparkling anime eyes.
 let head=E(63,158,17,24,k,"#cc948b",2)+E(257,158,17,24,k,"#cc948b",2);
 head+=L("M58 153Q66 144 70 166M262 153Q254 144 250 166","#df9e94",2);
 head+=P("M70 108Q70 56 113 45Q159 29 207 45Q250 59 250 108L250 155Q254 199 219 224Q191 247 160 247Q128 247 99 225Q65 201 70 155Z",k,"#bd887e",2.7);
 head+=E(102,188,28,17,"url(#"+id+"blush)")+E(218,188,28,17,"url(#"+id+"blush)");
 for(let j=0;j<3;j++){head+=L("M"+(91+j*7)+" 187l-3 7","#eb94a0",1.4)+L("M"+(210+j*7)+" 187l-3 7","#eb94a0",1.4)}
 const oneEye=(x)=>{
  if(happy&&role&&girl&&x>160)return G("translate("+x+" 158)",L("M-18 0Q0 -15 18 0",hairDark,4.4)+L("M16 -1l4 -5",hairDark,2.1));
  const v=P("M-20 -2Q-18 -23 0 -24Q20 -24 21 -2Q21 18 1 20Q-20 20 -20 -2Z","#fffefd",hairDark,2.8)+E(1,-1,13.7,19,eyeFill)+E(1,-5,7.2,12,hairDark)+E(-3,10,9,5,role?"#eac08a":"#df9cb5")+C(-4,-11,6,"#fffdf9")+C(9,4,3.2,"#fff")+E(-5,15,3,1.8,"#fff5d9")+L("M-21 -4Q-18 -26 0 -26Q16 -26 21 -8",hairDark,3.8);
  return G("translate("+x+" 154)",v+(girl?L("M-20 -6l-5 -6M-16 -16l-3 -7",hairDark,2.1):""));
 };
 head+=L(sad?"M99 122Q112 116 128 110M192 110Q207 116 221 122":"M99 117Q114 108 128 115M192 115Q207 108 221 117",hairDark,3.1);
 head+=oneEye(112)+oneEye(208)+E(160,178,3.7,2.8,"#d99b8d")+E(158,176,2.2,1.2,"#fff9ee");
 if(sad)head+=L("M149 209Q160 201 171 209","#9e536a",3);
 else if(happy||role)head+=P("M143 201Q160 207 177 200Q173 222 160 222Q148 222 143 201Z","#a9516b","#985267",2)+P("M151 217Q160 210 169 217Q164 222 160 222Q156 222 151 217Z","#f7a8b7","none")+L("M147 203Q160 208 173 203","#fff6ef",3.5);
 else head+=L("M146 202Q160 215 174 202","#ad6373",3);
 if(sad)head+=E(229,178,2.7,5.5,"#b3dcea");
 // Full fluffy hair with distinct silhouettes and hand-drawn highlights.
 const fringe=girl?(role?"M66 151Q36 101 71 60Q94 25 144 30Q180 11 222 36Q265 60 263 108L251 146L235 111Q229 81 212 69Q206 103 185 117L190 91Q167 113 141 120L149 96Q125 120 95 129L101 107L78 149Z":"M65 150Q38 107 65 66Q89 24 145 28Q178 14 213 33Q262 50 264 102L249 147L234 111Q220 82 200 73Q192 107 167 115L177 89Q146 113 118 125L132 95Q107 122 83 148Z"):(role?"M65 147Q40 119 52 86L40 86Q52 49 88 38L80 23Q120 18 138 28Q166 7 195 25L219 15Q245 33 250 53L265 47Q282 85 263 124L248 146L235 109L222 122L216 91Q196 118 180 110L184 90Q162 117 139 120L143 99Q119 120 98 127L105 106L79 148Z":"M65 145Q43 121 53 90L40 100Q43 61 75 43L66 31Q93 18 118 31Q138 7 168 22L165 11Q203 10 220 34Q250 30 266 62L256 61Q282 92 260 132L246 148L229 109L216 123L209 88Q193 114 170 118L177 95Q146 121 127 120L138 96Q108 126 91 126L100 104L78 148Z");
 head+=P(fringe,h,hairDark,3);
 head+=P("M68 91Q82 49 131 40Q106 54 96 70L105 67Q84 87 82 108L74 103L76 88Z",hairLight,"none")+P("M150 34Q183 27 215 49L201 45L209 56Q179 40 151 48L162 40Z",hairLight,"none");
 head+=L("M73 79Q92 43 130 36M85 91Q108 55 144 48M166 34Q201 37 223 65M227 62Q250 79 248 106",hairLight,3);
 head+=L("M90 117Q112 96 119 77M154 105Q169 91 174 72M211 84Q220 102 232 112",hairDark,1.8);
 if(girl&&!anc){head+=flower(role?236:82,92,12)+flower(role?250:70,105,8);head+=G("translate("+(role?242:76)+" 114)",P("M0 0L-17 -9L-17 11L0 3L17 11L17 -9Z",role?"#ffd988":"#f394b6","#c66b8c",1.5)+C(0,1,4,"#ffe2a4"))}
 if(anc){head+=flower(83,80,10)+L("M74 86L60 115","#e9bd71",2)+C(60,117,4,"#f1a0a8")}
 if(boy&&!role&&!anc||gender===2&&role&&!anc){head+=E(112,155,31,26,"none","#72546a",3)+E(208,155,31,26,"none","#72546a",3)+L("M143 151Q160 143 177 151M81 150L69 145M239 150L251 145","#72546a",3)+L("M90 145l8 -9M187 145l8 -9","#fff",2.5)}
 if(!boy){head+=C(64,179,4.5,"#f8c66b")+C(256,179,4.5,"#f8c66b")}
 const tilt=role?3:-3;
 return defs+back+body+G("rotate("+tilt+" 160 183)",head);
}
function portrait(g,r,look=1,mood=""){return '<svg class="inkface campus-romance cast36 sunny41" data-gender="'+(+g)+'" data-look="'+(+look)+'" data-mood="'+(mood==="high"?"high":mood==="low"?"low":"")+'" viewBox="0 0 320 410" aria-hidden="true">'+character(g,r,look,mood)+'</svg>'}
return {portrait,character};
})();
