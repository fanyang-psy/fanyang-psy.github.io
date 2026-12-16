// V46: subtle refinement of the selected V34.1 comic art. Preserve original silhouettes, colors, clothing and character identity.
window.CampusInk=(function makeCampusInk(){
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
    const faceD=alt?"M99 102Q103 49 160 47Q225 40 239 101L235 158Q229 193 207 211L181 226Q170 233 156 226L121 211Q105 195 100 172Z":"M97 105Q97 49 159 44Q227 45 240 105L235 158Q229 194 205 214Q180 233 160 226Q120 217 105 183Z";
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
    if(boy&&!classic){head+=line(alt?"M96 72Q119 40 142 39M178 38Q199 45 212 62M113 100Q124 91 129 78":"M91 79Q108 48 135 39M163 40Q187 46 204 62M119 99Q135 90 141 76",alt?"#527b8e":"#98776b",2.2);}
    if(classic){head+=path("M135 34Q134 10 159 10Q182 9 189 31L176 39Z",hair,ink,3.2)+line("M119 24L196 43","#ed7685",4.5)+circle(120,24,5,"#ed7685")+line("M120 28L99 65","#ed7685",2.7)}
    if(girl&&!classic)head+=line("M91 100L111 90M93 107L112 97",alt?paper:"#f27b93",4);
    if(western)head+=line("M119 45Q139 19 162 31M188 39Q209 28 224 51",hairLight,3);
    // Still flat screen-print linework: softly enlarged, expressive eyes and a restrained warm iris.
    const iris=alt?"#365c71":"#765449";
    const eye=(x,y,small)=>group(`translate(${x} ${y})`,happy?
      line(boy?"M-13 2Q0 -11 14 1":"M-13 2Q0 -12 14 1",ink,3.2)+(girl?line("M-12 1l-3 -4",ink,1.7):""):
      path(boy?"M-13 0Q-2 -10 13 -1Q3 10 -10 5Z":"M-13 0Q0 -12 13 0Q11 12 0 12Q-11 10 -13 0Z",paper,ink,2.1)
      +ellipse(1,2,small?5.3:6.1,small?6.8:7.6,iris)+ellipse(1,1,3.2,4.6,ink)+circle(-.8,-1.4,2.2,paper)+circle(4,5,1.1,paper)
      +line("M-13 0Q0 -9 13 -1",ink,boy?2.7:3.0)+(girl?line("M-12 -1l-3 -4",ink,1.7):""));
    head+=line(sad?"M125 132Q139 124 151 129M191 128Q204 123 215 133":boy?(alt?"M122 130Q135 123 151 129M190 128Q204 124 219 131":"M122 130Q136 122 151 128M189 128Q203 122 218 130"):alt?"M123 131Q136 125 151 130M190 129Q204 126 218 132":"M123 129Q135 123 151 129M189 129Q202 123 217 131",ink,boy?3.7:2.7);
    head+=eye(137,149,false)+eye(203,149,true);
    head+=line(boy?"M175 149L178 161L173 165":"M175 153Q179 162 173 165", "#b46d68",1.9);
    head+=ellipse(126,173,boy?11:13,boy?4.2:5.4,"#f5b2ab")+ellipse(215,172,boy?9:11,boy?4:5,"#f5b2ab")+dots(121,170,3,2,"#e58b86",5,.8)+dots(210,169,3,2,"#e58b86",5,.8);
    head+=sad?line("M158 191Q172 182 187 190",ink,2.8):happy?path("M154 183Q172 190 192 182Q183 201 171 201Q159 198 154 183Z","#df7f83",ink,2.4)+fill("M159 187Q172 192 187 186L183 190Q172 195 162 191Z",paper)+fill("M166 198Q172 192 178 198Q172 201 166 198Z","#f4adb2"):line(alt?"M156 186Q173 194 191 183":"M155 185Q173 194 192 182",ink,2.6);
    if((boy&&!classic)||(!boy&&!girl&&alt&&!classic)){
      const frame=alt?"M110 137Q127 132 157 136L159 151Q157 164 143 164H125Q114 164 111 154Z M183 136Q201 131 224 136L224 152Q222 163 208 163H196Q184 162 183 152Z":"M110 137Q131 130 156 136Q160 143 156 155Q153 166 139 165L125 164Q114 163 111 151Z M183 136Q202 130 224 137Q227 146 222 157Q219 165 205 164L195 163Q184 161 182 150Z";
      head+=line(frame,ink,2.6)+line("M159 143Q170 136 183 143M109 141L96 137M224 141L237 137",ink,2.7)+line("M118 141L116 148M191 140L189 147",paper,2.1);
    }
    const tilt=alt?-2:-6;
    return group(alt?"translate(320 0) scale(-1 1)":"translate(0 0)",back+neck+neckShadow+body+group(`rotate(${tilt} 160 205)`,head));
  }
  function portrait(g,r,look=1,mood=""){return `<svg class="inkface campus-comic cast36 confirmed44 refined46" data-look="${Number(look)}" data-gender="${Number(g)}" data-mood="${mood==="high"||mood==="low"?mood:""}" viewBox="0 0 320 410" aria-hidden="true">${character(g,r,look,mood)}</svg>`}
  return {portrait,character};
})();
