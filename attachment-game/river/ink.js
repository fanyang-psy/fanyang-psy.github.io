// Campus portrait plates. The same drawing is used in the cast, snapshots and dialogue.
window.CampusInk=(()=>{
const n=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join("");
const ink="#243750",snow="#fffeff",skin="#ffede8",shadow="#f7bdba",rose="#ec6378",aqua="#44c4bd",blue="#5388ce";
const p=(d,c="none",stroke=ink,w=2)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const l=(d,col=ink,w=1.8)=>p(d,"none",col,w);
const f=(d,col=ink)=>p(d,col,"none");
const g=(s,v)=>`<g transform="${s}">${v}</g>`;
const el=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const disc=(x,y,r,c)=>el(x,y,r,r,c);
// Display only the selected cell of each transparent character sheet.
function editionPortrait(gender,role,look){
 const man=gender===1;
 const src=man?"pair":"students",sw=man?1536:1122,sh=man?1024:1402;
 const x=man?role*768:role*561,y=man?31:gender===0?0:701;
 const width=sw/2,h=man?968:gender===0?685:686;
 // Center a single clean sprite on the familiar character canvas.
 if(look!==1){
  const src="costumes",sw=1277,sh=1232,col=look===0?role:role+2;
  const row=gender===1?0:gender===0?1:2,x=col*sw/4,y=row*sh/3;
  return `<svg x="0" y="0" width="320" height="410" viewBox="${x} ${y} ${sw/4} ${sh/3}" preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href="river/${src}.webp" width="${sw}" height="${sh}"/></svg>`
 }
 // Match both the reference portraits' framing and the photograph crop.
 const w=gender===1?330:309,renderHeight=Math.min(410,w*h/width);
 return `<svg x="${(320-w)/2}" y="${410-renderHeight}" width="${w}" height="${renderHeight}" viewBox="${x} ${y} ${width} ${h}" preserveAspectRatio="xMidYMax meet" overflow="hidden"><image href="river/${src}.webp" width="${sw}" height="${sh}"/></svg>`;
}
function character(gender,role,look=1,mood=""){
 return editionPortrait(gender,role,look);
 const alt=!!role,girl=gender===0,boy=gender===1,long=girl||look===0,classic=look===0,west=look===2;
 const hair=west?(alt?"#8a4e56":"#bc724e"):girl?(alt?"#49334e":"#283652"):boy?(alt?"#212e48":"#393149"):alt?"#4d446c":"#76494f";
 const sheen=west?"#f8aa78":girl?"#716386":alt?"#496184":"#65536c",shirt=classic?(alt?"#4882bc":"#4bb8ad"):girl?alt?"#8ec6eb":"#fffefe":boy?alt?"#232b39":"#518368":alt?"#8577bf":"#f07878";
 const sad=mood==="low", happy=mood==="high", glasses=(boy&&!classic)||(!girl&&alt&&!classic);
 let back="";
 if(long){
 const strands=classic?"M127 39C123 -3 190 -2 189 40L181 53L135 49Z":"";
 if(classic)back+=p(strands,hair)+l("M105 24L203 49M106 21L204 46","#ed7583",4)+disc(104,23,6,rose)+l("M102 25Q90 63 67 83",rose,2);
 if(!alt||classic)back+=p("M106 78Q65 108 77 173Q80 225 42 254Q21 270 27 296Q33 269 60 265Q25 302 54 350H243Q267 306 242 237Q222 179 234 119L195 69Z",hair)+l("M74 185Q73 229 51 238T20 281M95 176Q93 248 62 256M84 241Q49 284 59 310M123 192Q132 280 84 324M212 156Q217 235 246 262",sheen,1.8);
 else back+=p("M107 68Q34 92 68 189Q77 233 68 250Q127 250 138 225Q164 252 246 231Q221 208 234 124Z",hair)+l("M62 124Q49 174 74 202M83 196Q98 239 80 245M222 150Q228 217 242 228",sheen);
 }else back+=p("M84 84Q66 126 96 173L97 198L110 186L119 213L169 184L192 74Z",hair);
 // shaped neck, t-shirt and overshirt
 let body=p("M125 163L123 224Q107 242 73 252L98 331L233 309L224 244Q194 232 189 216L190 181Z",skin)+f("M124 183L123 209L143 260L189 229L189 197Z",shadow)+l("M126 221Q134 243 154 250M185 228Q184 239 176 250","#b76b71",1.5);
 const shape="M19 420L28 312Q31 276 57 261L108 237Q150 285 207 232L255 256Q285 270 292 324L305 420Z";
 body+=p(shape,shirt,ink,3)+l("M38 293Q66 321 68 355L57 412M272 296Q251 342 260 381L264 409",ink,2.5);
 if(classic){
 body+=p("M103 224L122 214Q153 268 211 308L173 334L93 249Z",snow)+p("M199 218L223 238L116 426L67 426L192 228Z",snow)+l("M216 237L109 420M108 239L161 297",rose,7)+l("M229 244L139 414M96 254L151 320",ink);
 body+=n(9,i=>g("translate("+(211+i%3*24)+" "+(310+Math.floor(i/3)*29)+")",n(5,j=>g("rotate("+j*72+")",el(0,5,2,4,"#b4edee")))));
 }else if(alt&&boy){
 body+=p("M102 238Q129 291 200 232L212 239Q156 303 92 243Z","#172d4a")+l("M39 291Q62 277 88 272M50 299L72 286M72 350L96 320M180 292L186 340M271 311L228 287M217 385L258 331","#517899",2)+g("translate(213 315) rotate(12)",p("M-17 9V-2L-9 -9L0 -6L9 -9L16 -2V9Z",snow,snow)+disc(-6,-1,2,ink)+disc(6,-1,2,ink)+l("M-20 15H19",snow,2.2));
 }else if(boy||!girl){
 body+=p("M108 237L145 351L187 396L208 231Q153 274 108 237",snow)+p("M119 216L82 235L74 289L112 269L168 350L139 259Z",shirt)+p("M193 219L201 244L164 350L222 270L250 289L238 246L206 224Z",shirt);
 body+=l("M162 349L169 420M175 350L180 414M103 278L129 342M251 305L242 343M80 283L105 267M220 277L249 294",ink)+p("M193 325L239 331L235 375L211 384L189 372Z",shirt)+l("M196 332L235 338",snow,2)+disc(213,345,3,snow)+disc(168,360,3.5,snow)+disc(171,397,3.5,snow);
 }else{
 body+=p("M102 229Q143 287 203 229L217 235Q158 315 88 245Z",alt?snow:"#bce4fa");
 body+=l("M105 242Q148 300 204 241",ink,1.4)+l("M61 282Q78 297 135 300M190 305Q249 296 261 278",ink,1.6);
 if(!alt)body+=p("M63 256L86 245L100 409L78 409Z","#e47686")+l("M70 257L84 407","#ffdfed",3)+n(5,i=>l("M108 "+(318+i*17)+"l128 -4",aqua,4));
 else body+=l("M115 240Q160 357 204 236",ink,1.2)+disc(160,296,5,rose)+p("M61 251L75 247L98 405L76 406Z",snow);
 }
 // cheek, jaw and ear; face turns toward the other character
 let head=p("M91 113Q86 36 158 34C238 29 245 79 234 129Q232 137 233 145Q233 174 220 190Q202 212 181 221Q173 225 162 220L129 202Q114 193 105 174Q84 173 83 145Z",skin,ink,2.1);
 head+=f("M93 137Q108 119 124 106L118 123L151 96L142 116L180 96L165 111L203 98L229 120L237 86L125 58Z",shadow);
 head+=f("M98 154Q102 179 129 201L171 222L148 205Q120 184 124 151Z",shadow);
 head+=p("M104 141C96 127 79 129 82 147Q87 173 106 169",skin,ink,2)+l("M90 147Q91 137 101 149L97 155Q104 152 103 161","#b86569",1.6);
 if(!boy)head+=disc(96,167,4,rose)+disc(96,166,1.7,snow);
 // eyes and brows, cheek hatching
 function eye(small){
 let k=small?.77:1;
 const gaze=alt?"#71485b":"#52384e";
 let v=happy?l("M0 1Q16 -12 36 0",ink,3.1):f("M0 0Q12 -11 35 0Q22 12 6 6Z",snow)+el(21,0,7.2,8.1,gaze)+disc(21,-1,4.9,ink)+disc(24,-3,2,snow)+f("M-4 -5L2 -4Q19 -13 36 1Q18 -7 1 2Z")+l("M11 8Q16 10 25 8","#6f5261",1);
 v+=f(sad?"M0 -15Q19 -14 31 -23Q27 -14 0 -11Z":boy?"M-1 -18Q5 -24 35 -15L32 -12Q19 -17 -1 -16Z":"M-3 -16Q9 -24 31 -16Q6 -19 -3 -13Z");
 if(girl)v+=l("M0 0L-4 -4M5 -2L2 -7",ink,1.6);
 v+=l("M7 -9Q17 -14 28 -9","#b9797d",1.3)+n(6,i=>l("M"+(2+i*4)+" 17l-3 6","#f29194",1.3));
 return g("scale("+k+" 1)",v)
 }
 head+=g("translate(130 139) rotate(3)",eye(false))+g("translate(202 137)",eye(true));
 head+=l("M191 137Q191 148 196 153L190 158M182 161L184 162","#984c57",1.65);
 head+=sad?l("M168 188Q181 180 194 184",ink,1.9):happy?p("M162 177Q178 181 200 174Q188 194 176 190Q167 188 162 177","#eb8585",ink,1.5):l("M161 178Q177 186 198 176","#743f4c",1.95);
 head+=l("M177 191h8","#d07978",1.3);
 if(glasses)head+=l("M103 136L121 138L125 153Q128 161 147 161Q166 161 171 154L176 134Q153 127 121 133L121 138M176 136Q185 131 196 136M196 133L199 152Q204 161 223 158Q232 158 235 149L237 131Q216 127 196 133","#3e4050",1.7)+l("M130 139l-2 6M205 135l-3 6",snow,2.4);
 let cut;
 if(classic)cut="M102 147C53 79 97 15 157 26C202 12 247 49 236 117L218 94L204 65Q166 122 113 119L136 102L106 115L103 151Z";
 else if(girl&&alt)cut="M104 154Q55 97 85 53Q112 9 170 24Q250 14 242 132L223 113L205 60Q202 107 180 112L181 91L158 116L161 96Q136 125 121 120L133 97Q107 119 116 180Z";
 else if(girl)cut="M110 151Q71 123 80 84Q78 42 138 24Q164 17 189 27Q218 23 235 56Q255 78 233 133Q233 84 199 56Q190 80 143 102L160 81Q104 117 112 158Z";
 else if(west)cut="M100 149Q63 124 74 104Q50 81 83 67Q75 40 103 41Q109 15 142 28Q164 7 184 24Q204 4 224 39Q259 35 247 67Q270 93 236 113L219 96Q196 117 188 88Q174 115 160 96Q146 125 126 100Q101 117 106 146Z";
 else if(!boy)cut="M91 160L77 174L83 125L62 141L72 101Q53 60 108 35Q142 5 177 29Q196 14 222 44Q250 63 238 132L211 77L189 119L191 87Q176 115 135 126L151 98L116 119L106 152L102 131Z";
 else if(alt)cut="M101 145L89 131L81 141L75 108L63 115Q65 65 101 48Q135 14 183 24Q213 10 235 50Q256 73 236 133L215 93L216 113L190 69Q199 99 173 119L174 104L147 124L161 93L131 116L134 97L108 147L105 117Z";
 else cut="M104 151L86 121L74 137L80 110L64 116Q65 61 104 45Q130 15 163 22L145 14Q186 6 204 29Q237 30 246 58L235 52Q254 85 236 128L220 88L216 104L193 63Q196 101 151 119L169 94Q152 113 115 120L128 105L111 140L108 124Z";
 head+=p(cut,hair,ink,2.4);
 if(west&&!girl)head+=l("M79 79Q101 71 96 91Q102 74 123 70M158 70Q172 49 185 67M210 48Q239 42 228 63M151 35Q165 23 174 36M117 58Q121 39 138 49",sheen,2.4);
 else head+=l("M91 95Q92 61 135 43M104 83Q118 50 165 35M127 77Q143 54 168 47M164 54L176 44M210 47Q231 65 230 88M123 99Q153 87 165 69",sheen,1.8)+f("M92 81L102 67L99 78L112 66L110 75L124 63L121 70L142 56L128 75L132 68L114 82L120 71L103 87L105 77Z",sheen);
 if(!west||girl)head+=l("M86 127Q65 90 87 53M117 37Q143 11 174 21M197 34Q232 20 245 78M176 73Q170 106 146 120",ink,1.5);
 if(long)head+=l("M133 81Q100 118 126 186M206 76Q245 134 222 174",hair,1.6);
 if(girl&&!classic)head+=l("M92 97l26 -12M95 104l25 -12",alt?snow:rose,3.6);
 if(boy&&!classic&&!west)head+=l("M144 39Q155 22 183 25M183 24Q179 17 202 15",ink,1.6);
 if(boy&&!classic&&!west){
   head+=l(alt?"M79 107Q78 65 103 50M110 125Q131 96 127 78M123 112Q152 76 149 54M152 93Q141 106 141 123M203 53Q198 79 227 106M239 76Q255 104 235 119M78 70Q103 20 170 23":"M69 109Q61 57 119 38M83 110Q84 64 121 47M93 119Q113 110 116 94M165 68Q169 109 134 121M193 47Q190 87 213 107M185 32Q241 22 253 86M133 28Q111 29 101 40",hair,2.2);
   head+=l(alt?"M130 97Q128 111 122 117M186 64Q203 105 200 123M175 82Q174 101 163 115M127 50Q100 67 97 96":"M128 76Q122 101 102 122M174 57Q187 95 143 118M201 53Q214 66 220 96M103 42Q146 17 162 25",sheen,1.4);
 }
 const tilt=boy?(alt?-4:-9):alt?3:-5;
 return g(alt?"translate(320 0) scale(-1 1)":"translate(0 0)",back+body+g("rotate("+tilt+" 153 200)",head))
}
function portrait(g,r,look,mood){return `<svg class="inkface" data-look="${look}" data-gender="${g}" data-mood="${mood}" viewBox="0 0 320 410" aria-hidden="true">${character(g,r,look,mood)}</svg>`}
return {portrait,character};
})();
