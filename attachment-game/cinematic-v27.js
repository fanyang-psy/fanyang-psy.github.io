
/* V27: presentation only; never mutates psychological scores. */
const Cinematic27=(()=>{
const L=(...x)=>x;
let key="",page=0;
function frames(){
 if(!s?.cfg.finale270||intro>=0||beat||s.phase!==0||s.history[s.day]||Game.sickDay(s)&&s.day!==29)return [];
 const d=s.day,st=s.story,sc=Game.scene(s),out=[],has=k=>Number.isInteger(st.choices[k]);
 const add=(art,title,body)=>out.push({art,title,body});
 const past=(k,art,body)=>add(art,L("前情回顾 · 第"+(k+1)+"天","Previously · Day "+(k+1),"これまで・"+(k+1)+"日目"),body);
 const now=(art,body)=>add(art,sc.title,body);
 if(d===0)now("fish",L("刚刚成为恋人的你们，来到河边工坊制作鱼灯。秘密留到满一个月再读。","Newly a couple, you visit the riverside workshop to make a fish lantern. Its secret is saved for your anniversary.","付き合い始めたふたりは川辺の工房で魚灯を作る。秘密は一か月後に読む。"));
 if(d===2)now("river",L("今天沿河散步，试着寻找适合彼此的亲密节奏。","Today, a riverside walk offers a chance to find your own pace of closeness.","今日は川沿いを散歩し、ふたりに合う親密さのペースを探る。"));
 if(d===6&&has(1)&&st.unresolved.includes(1))past(1,"phone",L("那次迟到引发的分歧还没有谈完。","The disagreement about arriving late remains unresolved.","遅刻をめぐるすれ違いはまだ解決していない。"));
 if(d===7){
  if(has(1)&&st.choices[1]===0){past(1,"phone",L("上次恋人迟到，你希望下次有变化时提前收到消息。","Last time your partner was late, you asked for advance notice.","前回遅刻した時、予定が変わるなら早めに知らせてほしいと伝えた。"));add("phone",L("今天 · 出门前","Today · Before leaving","今日・出かける前"),L("{p}发来消息：公交车堵了，可能晚十分钟。这次提前告诉你啦。","{p} texts: Traffic is bad. I might be ten minutes late. Telling you early this time!","{p}から連絡が来た。渋滞で十分遅れそう。今回は早めに連絡するね。"));}
  now("fish",L("来到工坊，今天要一起搬材料、量尺寸、搭起竹条骨架。","At the workshop, you move materials, measure and build the bamboo frame.","工房で材料を運び、寸法を測り、竹ひごの骨組みを作る。"));
 }
 if(d===9&&has(3)&&st.food!==null)past(3,"cup",L("那天你们聊起喜欢的食物。今天，恋人带来一个小惊喜。","You talked about favorite foods. Today your partner brings a little surprise.","好きな食べ物の話をした日。今日は恋人が小さなサプライズを持ってくる。"));
 if(d===11)now("river",L("恋爱之外，你们也有各自的生活。今天恋人想安排自己的下午。","You both have lives beyond dating. Today your partner wants an afternoon of their own.","恋愛の外にもそれぞれの生活がある。今日は恋人が一人の午後を過ごしたい。"));
 if(d===13&&has(0))past(0,"fish",L("第一天共同制作的鱼灯，现在出现了破损。","The lantern you began on day one is now damaged.","初日に作り始めた魚灯が破れてしまった。"));
 if(d===15&&has(1))past(1,"phone",L("还记得那次迟到吗？今天的安排又可能发生变化。","Remember the late arrival? Today, plans may change again.","遅刻した日のことを覚えている？ 今日も予定が変わるかもしれない。"));
 if(d===18)now("letter",L("恋人有一个想了很久的个人计划，今天想讲给你听。","Your partner wants to share a long-considered personal plan.","恋人は長い間考えてきた自分の計画を話したい。"));
 if(d===20&&has(11)&&st.unresolved.includes(11))past(11,"letter",L("关于独处时间，你们还有些没谈完的话。","Your conversation about time apart remains unfinished.","一人の時間について、まだ話し終えていない。"));
 if(d===26&&has(25))past(25,"phone",sc.remote?L("昨天约好今天见面。现在约定时间过去了，恋人还没出现。","You agreed to meet today. The meeting time has passed, and your partner has not arrived.","今日会う約束をした。時間を過ぎても恋人はまだ来ない。"):L("昨天约好今天见面。今天也许能说出还没说的话。","You agreed to meet today. Perhaps you can talk about things left unsaid.","今日会う約束をした。言えなかったことを話せるかもしれない。"));
 if([6,13,20,27].includes(d)){
 if(d===27&&st.unresolved.length){const k=st.unresolved.at(-1),old=s.history[k]?.narrativeScene;if(old)past(k,"letter",L("《"+old.title[0]+"》那天的分歧还没有解决。","A disagreement from “"+old.title[1]+"” remains unresolved.","「"+old.title[2]+"」の日のすれ違いはまだ解決していない。"));}
 now(d===13?"fish":"letter",L("又一个星期过去了。此前的相处经历会影响今天的谈话。","Another week has passed. Your experiences together shape today's conversation.","また一週間が過ぎた。これまでの経験が今日の話につながる。"));
 }
 if(d===29){
 if(has(0))past(0,"fish",L("第一天的鱼灯里藏着一行秘密。今天满一个月了。","A secret was hidden in the lantern on day one. Today marks a month.","初日の魚灯には秘密がある。今日で一か月。"));
 const ks=[...(st.recalls.length&&has(7)?[7]:[]),...(st.patched&&has(13)?[13]:[]),...(has(18)?[18]:[]),...(has(12)?[12]:[])].slice(0,2);
 ks.forEach(k=>{const old=s.history[k]?.narrativeScene;if(old)past(k,k===7?"phone":k===13?"fish":"letter",old.choices[s.history[k].i]?.[2]||old.body);});
 add("letter",L("这个月的余韵","The month in retrospect","一か月の余韻"),st.unresolved.length?L("还有"+st.unresolved.length+"件分歧没有解决。今天，你可以诚实面对自己想要的未来。",st.unresolved.length+" disagreements remain unresolved. Today, be honest about the future you want.","まだ解決していないことが"+st.unresolved.length+"件ある。今日は望む未来に向き合う。"):L("许多普通的小事组成了这个月。今天可以说出自己真正想要的未来。","Many small moments made this month. Today, express the future you really want.","小さな出来事が積み重なった一か月。今日は本当に望む未来を伝えよう。"));
 now("river",sc.absent?L("你来到告白的长椅，等待今天的见面。","You arrive at the confession bench and wait.","告白のベンチで待ち合わせを待つ。"):sc.remote?L("恋人在家休息。你们准备通过消息交流。","Your partner is resting at home. You prepare to talk by message.","恋人は家で休んでいる。メッセージで話す。"):L("今天回到最初告白的地方，谈谈未来。","Today, return to where you confessed and talk about the future.","今日は告白した場所に戻り、未来について話す。"));
 }
 return out;
}
function art(type){
 const shapes={phone:'<rect x="116" y="20" width="88" height="140" rx="15" fill="#4a405a"/><rect x="123" y="30" width="74" height="118" rx="8" fill="#fff2e9"/><g class="c27-message"><rect x="130" y="60" width="60" height="34" rx="8" fill="#b2d5c4"/><path d="M140 72h40m-40 9h29" stroke="#648b80" stroke-width="3" stroke-linecap="round"/></g>',fish:'<g class="c27-glow"><circle cx="160" cy="90" r="64" fill="#ffd68d" opacity=".4"/><path d="M95 90Q155 21 222 90Q155 159 95 90L55 53V127Z" fill="#edaa70" stroke="#b77969" stroke-width="3"/><path d="M98 90h115M134 50q23 40 0 80M167 47q24 43 0 86" fill="none" stroke="#ffedb9" stroke-width="3"/><circle cx="205" cy="77" r="4" fill="#694955"/></g>',river:'<circle cx="236" cy="49" r="26" fill="#ffe2a7"/><path d="M0 99Q70 65 150 98T320 96V180H0Z" fill="#9fb9b8"/><path d="M0 132Q100 118 170 135T320 130V180H0Z" fill="#7298a7"/><g stroke="#6a5360" stroke-width="8" stroke-linecap="round"><path d="M105 122h110m-104-18h98m-92 21v24m86-24v24"/></g>',letter:'<g class="c27-paper"><rect x="90" y="35" width="140" height="116" rx="8" fill="#fff5df"/><path d="M112 62h94m-94 18h84m-84 18h64m-64 18h76" stroke="#c19e9e" stroke-width="3" stroke-linecap="round"/><path d="M190 123c-18-20-31 1 0 18 31-17 18-38 0-18" fill="#d48ca1"/></g>',cup:'<path d="M108 72h98v42q0 35-49 35t-49-35Z" fill="#d8ae9d"/><path d="M206 83q38-3 27 22-5 13-27 10" fill="none" stroke="#d8ae9d" stroke-width="10"/><g class="c27-glow" stroke="#fff3df" stroke-width="5" fill="none" stroke-linecap="round"><path d="M136 62q-13-13 0-27m20 27q-13-13 0-27m20 27q-13-13 0-27"/></g>'};
 return '<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" rx="18" fill="#efdce0"/><circle cx="160" cy="90" r="83" fill="#fff3e2" opacity=".6"/>'+(shapes[type]||shapes.letter)+'</svg>';
}
function active(){const f=frames(),k=String(s?.day);if(!f.length||s.cfg.cutSeen270?.includes(k))return null;if(key!==k){key=k;page=0;}return f;}
function overlay(){const f=active();if(!f)return "";const q=f[Math.min(page,f.length-1)];return '<section class="c27-overlay" role="dialog" aria-modal="true" aria-label="'+Town25.tr("剧情过场","Story interlude","物語の幕間")+'"><div class="c27-inner"><div class="c27-kicker">'+day(s.day)+' · '+Town25.tr("故事的片段","Story interlude","物語の幕間")+' <span>'+(page+1)+' / '+f.length+'</span></div><div class="c27-art">'+art(q.art)+'</div><h2>'+txt(q.title)+'</h2><p>'+txt(q.body)+'</p><div class="c27-actions">'+button("cutSkip",Town25.tr("跳过","Skip","スキップ"),"text-link")+button("cutNext",page===f.length-1?Town25.tr("进入剧情","Continue story","物語へ"):t("pageNext"),"primary")+'</div></div></section>';}
function advance(skip){const f=active();if(!f)return;if(skip||page>=f.length-1){s.cfg.cutSeen270=[...new Set([...(s.cfg.cutSeen270||[]),String(s.day)])];reset();sync();}else page++;Music.play("tap");render(true);}
function reset(){key="";page=0;}
const symbols=["♡","↔","♢","☕","ϟ","☾"],colors=["#bd748a","#8295b0","#be984e","#9b88ad","#a46b79","#657f9d"];
function stamp(open,label,i){return '<div class="stamp ending-stamp '+(open?"found":"locked")+'"><div class="c27-stamp" style="--stamp:'+colors[i]+'">'+(open?symbols[i]:"?")+'</div><b>'+esc(open?label:"？？？")+'</b><small>'+Town25.tr(open?"✓ 已收集":"未收集",open?"✓ Collected":"Locked",open?"✓ 収集済み":"未収集")+'</small></div>';}
function finale(i){
 const e=Narrative25.sixEndings[i],mood=["happy","sad","shy","thinking","angry","sad"][i];
 const cast=i===5?"":(i===1?[[s.cfg.pg,1]]:[[s.cfg.g,0],[s.cfg.pg,1]]).map(([gender,role])=>'<div class="c27-person person-'+role+'">'+portraitCanvas(1,gender,role,mood)+'</div>').join("");
 const palette=[["#f7d4b4","#b9a0ba"],["#edc3ac","#718aa4"],["#fae7b5","#d39bb1"],["#a5b7d0","#6b6d8d"],["#88788d","#3e3d58"],["#90a9c0","#3e587e"]][i];
 let detail="";
 if(i===0||i===5)detail='<path d="M0 390Q160 330 310 389T800 370V540H0Z" fill="#81a1ad"/><path d="M0 450Q200 420 400 460T800 450V540H0Z" fill="#4a7186"/><g stroke="#675260" stroke-width="12" stroke-linecap="round"><path d="M330 385h140m-135-27h130m-115 31v28m100-28v28"/></g>';
 if(i===1)detail='<path d="M0 390H800V540H0Z" fill="#59677d"/><path d="M0 480H800M0 500H800" stroke="#b7aca8" stroke-width="5"/><g class="c27-train"><rect x="-30" y="260" width="660" height="143" rx="32" fill="#d5c8bf"/><rect x="-30" y="359" width="660" height="13" fill="#8a7d98"/>'+Array.from({length:6},(_,j)=>'<rect x="'+(j*100+5)+'" y="279" width="70" height="52" rx="10" fill="#7894aa"/>').join("")+'</g>';
 if(i===2)detail='<g stroke="#fff1d4" stroke-width="14" fill="none"><path d="M160 430V230Q160 65 400 65T640 230V430"/><path d="M185 430V230Q185 92 400 92T615 230V430" opacity=".45"/></g>'+Array.from({length:24},(_,j)=>'<circle cx="'+(160+(j*41)%480)+'" cy="'+(65+(j*73)%100)+'" r="'+(4+j%4*2)+'" fill="'+(j%2?"#f5c7ca":"#fff1d5")+'"/>').join("");
 if(i===3)detail='<rect x="80" y="62" width="640" height="300" rx="12" fill="#3e536f"/><g stroke="#c3aebc" stroke-width="9"><path d="M400 62v300M80 210h640"/></g><ellipse cx="400" cy="444" rx="220" ry="32" fill="#ad8586"/><path d="M230 424h75v31h-75Zm265 0h75v31h-75Z" fill="#f0d9c7"/>';
 if(i===4)detail='<path d="M0 424L800 398V540H0Z" fill="#36384f"/><path class="c27-crack" d="M420 0L380 140 440 205 375 320 408 420 360 540" stroke="#f1c3c3" stroke-width="3" fill="none"/>';
 const sky='<svg class="c27-land" viewBox="0 0 800 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="c27sky" x2="0" y2="1"><stop stop-color="'+palette[0]+'"/><stop offset="1" stop-color="'+palette[1]+'"/></linearGradient></defs><rect width="800" height="540" fill="url(#c27sky)"/><circle cx="650" cy="100" r="52" fill="#fff3d4" opacity="'+(i===4?.17:.75)+'"/>'+detail+'</svg>';
 const particles=Array.from({length:18},(_,j)=>'<i style="--x:'+((j*37)%100)+'%;--y:'+((j*23)%80)+'%;--delay:'+(-j*.31)+'s">'+(i===2?"✿":i===0?"✧":i===3||i===4?"╱":i===5?"·":"❋")+'</i>').join("");
 const object=i===2?'<svg viewBox="0 0 180 105"><g fill="none" stroke="#fce3a2" stroke-width="8"><ellipse cx="73" cy="62" rx="34" ry="27" transform="rotate(-22 73 62)"/><ellipse cx="110" cy="62" rx="34" ry="27" transform="rotate(22 110 62)"/></g><path d="M90 16l10 10-10 12-10-12Z" fill="#fff4db"/></svg>':i===5?art("phone"):Town25.fish(s.story.lamp,s.story.patched);
 return '<section class="stage c27-finale c27-end-'+i+'" aria-label="'+txt(e[0])+'">'+sky+'<div class="c27-particles">'+particles+'</div><div class="c27-cast">'+cast+'</div><div class="c27-object">'+object+'</div><div class="c27-title"><small>ENDING '+String(i+1).padStart(2,"0")+' / 06</small><h2>'+txt(e[0])+'</h2></div></section>';
}
return {overlay,advance,reset,stamp,finale};
})();
