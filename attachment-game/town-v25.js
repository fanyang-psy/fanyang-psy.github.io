/* V25 UI: lightweight vector illustrations, local controls, and scrapbook.
 * No network calls. Existing game supplies translations, escaping and buttons.
 */
const Town25=(()=>{
const tr=(a,b,c)=>Story15.copy([a,b,c][l],l,s?.cfg||{short15:true}),N=()=>Narrative25;
const text=(x)=>esc(x??"");
const motifs=[
 '<path d="M0-18 5-5 19-5 8 4 12 18 0 10-12 18-8 4-19-5-5-5Z"/>',
 '<path d="M8-18A19 19 0 1 0 17 12 16 16 0 0 1 8-18Z"/>',
 '<g><circle cy="-9" r="9"/><circle cx="9" r="9"/><circle cy="9" r="9"/><circle cx="-9" r="9"/><circle r="5" fill="#ffecc1"/></g>',
 '<path d="M0 17C-30-3-14-24 0-9 14-24 30-3 0 17Z"/>',
 '<path d="M-22-5Q-11-16 0-5T22-5M-22 6Q-11-5 0 6T22 6" fill="none" stroke="currentColor" stroke-width="5"/>',
 '<path d="M-17 9A9 9 0 0 1-18-8 13 13 0 0 1 6-12 10 10 0 0 1 16 9Z"/>',
 '<g fill="none" stroke-width="5"><path d="M-22 12A22 22 0 0 1 22 12" stroke="#d27c8c"/><path d="M-15 12A15 15 0 0 1 15 12" stroke="#e5b968"/><path d="M-8 12A8 8 0 0 1 8 12" stroke="#8ebaaa"/></g>',
 '<path d="M-18-15-8-8Q0-11 8-8L18-15 18 5Q16 19 0 19T-18 5Z"/><g fill="#704b51"><circle cx="-7" cy="3" r="2"/><circle cx="7" cy="3" r="2"/></g>',
 '<ellipse rx="20" ry="16"/><path d="M-18-7-20-18-7-13M18-7 20-18 7-13"/><ellipse cy="5" rx="9" ry="5" fill="#f8c5ad"/><circle cx="-3" cy="5" r="1.5" fill="#704b51"/><circle cx="3" cy="5" r="1.5" fill="#704b51"/>',
 '<path d="M0-19 19 0 0 19-19 0Z"/><circle r="6" fill="#fff2d3"/>'
];
function fish(lamp,patched=false){
 const a=N().cleanLamp(lamp),b=N().colors[a.body],c=N().colors[a.scale],name=a.name||tr("第一盏灯","Our first lantern","最初の魚灯");
 const tail=['M251 102Q302 45 334 55L317 116 334 177Q295 183 251 135Z','M251 102Q300 35 333 68L312 119 337 170Q300 194 251 135Z','M251 102Q314 70 338 40Q325 98 292 119Q326 143 338 198Q308 172 251 135Z'][a.tail];
 return '<figure class="v25-fish"><svg viewBox="0 0 365 230" role="img" aria-label="'+text(name)+'"><ellipse cx="185" cy="208" rx="130" ry="10" fill="#815664" opacity=".09"/><path d="M187 3V44" stroke="#b88871" stroke-width="2"/><circle cx="187" cy="43" r="4" fill="#ba8d65"/><path d="'+tail+'" fill="'+c+'" stroke="#875d67" stroke-width="2.5"/><path d="M30 118Q77 29 176 60Q225 68 270 118Q225 168 176 176Q77 207 30 118Z" fill="'+b+'" stroke="#875d67" stroke-width="3"/><path d="M37 119Q72 95 92 95M92 77Q123 118 92 159" fill="none" stroke="#875d67" stroke-width="2"/><circle cx="67" cy="110" r="6" fill="#5e454d"/><circle cx="65" cy="108" r="2" fill="#fff5e6"/><g fill="none" stroke="'+c+'" stroke-width="4" opacity=".9">'+[0,1,2].map(i=>[0,1,2].map(j=>'<path d="M'+(106+i*43)+' '+(86+j*28)+'q25 14 0 28"/>').join("")).join("")+'</g><g transform="translate(187 118)" color="#fff6dc" fill="#fff6dc">'+motifs[a.motif]+'</g>'+(patched?'<path d="M221 91l6 12 14 2-10 10 2 14-12-7-13 7 3-14-10-10 14-2Z" fill="#fff1ba" stroke="#ae7769" stroke-width="1.8" stroke-dasharray="3 2"/>':'')+'<path d="M175 176v12m12-12v19m12-19v12" stroke="#a87569" stroke-width="2"/></svg><figcaption>'+text(name)+(patched?' · '+tr("星星补丁","Star patch","星の補修"):"")+'</figcaption></figure>';
}
function lampEditor(){
 const a=s.story.lamp,colors=N().colors;
 const swatch=(k)=>'<div class="v25-swatches">'+colors.map((col,i)=>button("lamp:"+k+"-"+i,'<span style="background:'+col+'"></span>',"v25-swatch",'aria-label="'+tr("颜色","Color","色")+' '+(i+1)+'" aria-pressed="'+(a[k]===i)+'"')).join("")+'</div>';
 const options=(k,values)=>'<div class="v25-mini-options">'+values.map((v,i)=>button("lamp:"+k+"-"+i,esc(v[l]),"v25-mini",'aria-pressed="'+(a[k]===i)+'"')).join("")+'</div>';
 return '<section class="v25-lamp-editor"><h3>'+tr("设计我们的鱼灯","Design our lantern","魚灯を作ろう")+'</h3>'+fish(a)+'<label>'+tr("鱼灯名称（可修改）","Lantern name","魚灯の名前")+'<input id="v25-lamp-name" maxlength="24" value="'+text(a.name)+'" placeholder="'+tr("第一盏灯","Our first lantern","最初の魚灯")+'"></label><b>'+tr("主体颜色","Body color","本体の色")+'</b>'+swatch("body")+'<b>'+tr("鱼鳞颜色","Scale color","うろこの色")+'</b>'+swatch("scale")+'<b>'+tr("鱼尾","Tail","しっぽ")+'</b>'+options("tail",N().tails)+'<b>'+tr("装饰图案","Decoration","飾り")+'</b>'+options("motif",N().motifNames)+'<p class="v25-note">'+tr("外观不改变心理数值。","The design does not change psychological scores.","見た目は心理指標に影響しません。")+'</p>'+button("lampDone",tr("完成鱼灯","Finish lantern","魚灯を完成する"),"primary")+'</section>';
}
function map(){
 const ps=N().places,night=s.load>55;
 const buildings=ps.filter(p=>!["bench","bridge","park","station"].includes(p[0])).map((p,i)=>'<g transform="translate('+(p[2]-30)+' '+(p[3]-25)+')"><rect x="0" y="11" width="60" height="34" rx="4" fill="'+["#f0cdb2","#f0d8bc","#efd1c9","#e9d6bd"][i%4]+'" stroke="#b48e79" stroke-width="1.5"/><path d="M-5 12 30-7 65 12Z" fill="'+["#ad7880","#9b9e80","#bc8e74","#a08bab"][i%4]+'" stroke="#9c796a" stroke-width="1.5"/><rect x="11" y="18" width="13" height="12" rx="2" fill="#ffefbf"/><rect x="39" y="18" width="11" height="12" rx="2" fill="#ffefbf"/><rect x="27" y="27" width="10" height="18" rx="2" fill="#b68f7c"/></g>').join("");
 const trees=Array.from({length:23},(_,i)=>{let x=20+i*37%790,y=i%2?105+i*17%30:340+i*13%32;return '<g transform="translate('+x+' '+y+')"><path d="M0 3v12" stroke="#a17e65" stroke-width="3"/><circle r="10" fill="#9abd9b"/><circle cx="-5" cy="-3" r="7" fill="#b4cd9a"/></g>'}).join("");
 return '<section class="v25-town"><h3>'+tr("河畔小镇 · 去哪里走走？","Riverside town · Where to go?","川辺の町・どこへ行こう？")+'</h3><div class="v25-map"><svg viewBox="0 0 840 385" aria-hidden="true"><rect width="840" height="385" rx="18" fill="'+(night?"#ead8c6":"#f3e7d0")+'"/><path d="M0 162Q180 132 340 180T650 166 840 188V247Q650 217 480 242T140 217 0 237Z" fill="#a6d0d5"/><path d="M0 181Q180 151 340 197T650 183 840 205M0 205Q180 175 340 221T650 207 840 229" fill="none" stroke="#e0f1e9" stroke-width="3" opacity=".75"/><path d="M0 120Q400 97 840 122M0 265Q430 252 840 269M335 108V277" fill="none" stroke="#fff7e2" stroke-width="23"/><path d="M0 120Q400 97 840 122M0 265Q430 252 840 269" fill="none" stroke="#cbb59a" stroke-dasharray="3 8" stroke-width="2"/><rect x="314" y="142" width="42" height="100" rx="5" fill="#d9c0a5" stroke="#ab8e75" stroke-width="3"/><path d="M320 147v90M350 147v90" stroke="#fff4da" stroke-width="4"/>'+buildings+trees+'<path d="M87 182h46v10H87zM91 192v10m38-10v10" fill="#a9806a" stroke="#987561" stroke-width="3"/><rect x="725" y="153" width="70" height="40" rx="5" fill="#e7c6a7" stroke="#a9917d"/><path d="M719 155l41-23 41 23" fill="#b38584"/><path d="M712 198h95m-95 7h95" stroke="#9a8a7b" stroke-width="2"/></svg>'+ps.map(p=>'<button type="button" class="v25-pin" data-go="town:'+p[0]+'" style="left:'+(p[2]/840*100)+'%;top:'+(p[3]/385*100)+'%" title="'+text(p[1][l])+'">'+esc(p[1][l])+'</button>').join("")+'</div><p class="v25-note">'+tr("每天可选一个地点散步（恋人有空时也可能加入），或选择下方约会活动。散步不改变四项数值。","Choose one town visit, sometimes joined by your partner, or a date below. Strolls do not change the four scores.","今日は町の散歩先を一つ、または下のデートを選べます。恋人が合流することもあります。散歩で指標は変わりません。")+'</p><div class="v25-place-list">'+ps.map(p=>button("town:"+p[0],esc(p[1][l]),"v25-mini")).join("")+'</div></section>';
}
function initiative(){
 const d=s.day;if(!N().initiativeDay(d))return "";
 const j=[4,9,16,23,26].indexOf(d);
 return '<section class="v25-initiative">'+dialogue(esc(names()[1]),txt(N().initiativeLine(s)),"spoken")+'<div class="answers">'+N().initiativeChoices.map((x,i)=>button("initiative:"+i,txt(x),"option")).join("")+'</div></section>';
}
function memoryBook(){
 const st=s.story;if(!st)return "";
 const col={lamp:tr("第一盏灯","Our first lantern","最初の魚灯"),handhold:tr("第一次牵手","First handhold","初めて手をつなぐ"),sun:tr("今天吃太阳","Sun and cloud","今日は太陽"),photo:tr("有趣的合照","Funny photo","変な写真"),patch:tr("有裂痕的星星","Star patch","傷を覆う星"),festival:tr("灯会","Festival","灯り祭り"),game:tr("两个人的默契","Our teamwork","二人の連携"),route17:tr("顺路十七站","Seventeen stops","十七か所"),initiative:tr("恋人的邀请","Partner's invitation","恋人の誘い"),pig1:"🐷",pig2:"🐽",cat:"🐱"};
 return '<section class="v25-journal"><h3>'+storyTxt(["关于恋人","About your partner","恋人について"])+'</h3><div class="v25-traits">'+N().labels.map((x,i)=>'<div><span>'+esc(x[l])+'</span><b>'+esc(st.known.includes(i)?N().traits[i][st.traits[i]][l]:"？")+'</b></div>').join("")+'</div>'+fish(st.lamp,st.patched)+'<h3>'+tr("当局纪念物","This month's keepsakes","今月の記念")+'</h3><div class="v25-collect">'+st.collections.map(k=>'<span>'+esc(col[k]||(/^date-/.test(k)?Game.dates[+k.slice(5)][l]:k))+'</span>').join("")+(["pig1","pig2","cat"].every(k=>st.collections.includes(k))?'<span>🏠 '+tr("小小城堡","Little castle","小さなお城")+'</span>':"")+'</div><h3>'+tr("旅行计划（尚未出发）","Travel plans (not yet taken)","旅行計画（未出発）")+'</h3><p>'+esc(st.plans.map(i=>Game.dates[i][l]).join(" · ")||"—")+'</p><h3>'+tr("走过的小镇","Town visits","町の散歩")+'</h3><p>'+esc(st.visits.map(v=>N().places.find(p=>p[0]===v.id)[1][l]).join(" · ")||"—")+'</p><p>'+tr("记得的约定","Remembered promises","覚えている約束")+' · '+st.promises+' / '+tr("重新谈过的分歧","Revisited disagreements","話し直したこと")+' · '+st.repaired.length+'</p><h3>'+tr("我的恋爱日记","My private diary","自分の恋愛日記")+'</h3>'+((st.journal||[]).map(v=>'<p class="v25-journal-entry"><b>'+day(v.day)+'</b><br>'+esc(v.text)+'</p>').join("")||'<p>—</p>')+'</section>';
}
return {fish,lampEditor,map,initiative,memoryBook,tr};
})();
