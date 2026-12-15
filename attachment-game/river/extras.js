window.RiverExtra=(root,{day,l,done,sound})=>{
const t=(...a)=>a[l],q=a=>root.querySelector(a);
let dead=false,frame,ctx,slow=matchMedia("(prefers-reduced-motion:reduce)").matches,tries=0;
const paused=()=>document.hidden||!!document.querySelector("dialog[open]");
const later=(f,n)=>{let left=n,prev=performance.now();function tick(now){if(dead)return;if(!paused())left-=Math.min(now-prev,80);prev=now;if(left<=0)f();else requestAnimationFrame(tick)}requestAnimationFrame(tick)};
if([6,27].includes(day)){
 let count=day===6?3:5,seq=Array.from({length:count},()=>Math.floor(Math.random()*4)),idx=0,playing=false;
 root.innerHTML=`<div class="tune"><b>♫　${day===6?t("食堂在放这首歌","Playing at lunch","学食で流れていた曲"):t("还记得那段旋律吗？","Remember our tune?","あのメロディー、覚えてる？")}</b><p>${t("记住琴键亮起的顺序，照着弹一遍。","Watch the keys light up, then play them back.","光った順に鍵盤を弾いてみよう。")}</p><div class="notes"></div><div class="keys">${["Do","Re","Mi","Sol"].map((a,i)=>`<button data-tone="${i}" style="--c:${["#f3a19e","#fac975","#95d7bd","#a5c4ee"][i]}">${a}</button>`).join("")}</div><button class="go listen">▶　${t("播放旋律","Play melody","再生する")}</button></div>`;
 const show=()=>q(".notes").textContent=seq.map((x,i)=>i<idx?"♪":"·").join("　");
 const blink=i=>{let b=q('[data-tone="'+i+'"]');b.classList.add("lit");later(()=>b.classList.remove("lit"),310);
 if(sound()&&window.AudioContext){ctx??=new AudioContext();const a=ctx.createOscillator(),g=ctx.createGain();a.frequency.value=[392,440,493.9,587.3][i];a.connect(g).connect(ctx.destination);g.gain.value=.14;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.58);a.start();a.stop(ctx.currentTime+.59)}};
 const play=()=>{if(playing)return;playing=true;idx=0;show();q(".listen").disabled=true;q(".listen").textContent=t("看琴键…","Watch…","よく見て…");seq.forEach((x,i)=>later(()=>blink(x),150+590*i));later(()=>{playing=false;q(".listen").disabled=false;q(".listen").textContent=t("轮到你了 · 再听一次","Your turn · Replay","弾いてみよう・もう一度聴く")},seq.length*590+90)};
 show();q(".listen").onclick=play;
 root.querySelectorAll("[data-tone]").forEach((b,i)=>b.onclick=()=>{if(playing)return;blink(i);
 if(i!==seq[idx]){tries++;idx=0;q(".notes").textContent=t("再来一次！","Try again!","もう一回！");if(tries>=2)q(".tune p").textContent=seq.map(n=>["Do","Re","Mi","Sol"][n]).join(" · ");return}
 idx++;show();if(idx===count){playing=true;later(()=>done({stars:Math.max(1,3-tries)}),390)}});
}else{
 const train=day===18;
 root.innerHTML=`<div class="tune"><b>${train?t("咖啡馆窗外的电车","Through the café window","カフェの窓を走る電車"):t("长椅旁的橘猫","The tabby by the bench","ベンチの茶トラ")}</b><p>${t("等它经过取景框正中间，按下快门。","Hit the shutter as it crosses the middle.","真ん中に来たらシャッターを切ろう。")}</p>
 <div class="vf"><svg viewBox="0 0 480 220"><path d="M0 165H480V220H0Z" fill="#ebbb8b"/><path stroke="#80665d" d="M0 172H480M0 179H480" stroke-width="4"/>
 <g class="object" stroke="#61443c" stroke-width="3" stroke-linejoin="round">${train?'<rect x="-70" y="86" width="140" height="76" rx="11" fill="#ffcd58"/><path stroke-width="9" stroke="#b75337" d="M-70 145H70"/><path d="M-47 85H47M0 85L-13 73L7 62H-12" fill="none"/>'+[0,1,2,3,4].map(i=>'<rect x="'+(i*25-60)+'" y="98" width="20" height="32" rx="4" fill="#d6f5ec"/>').join("")+'<circle cx="-43" cy="164" r="8"/><circle cx="43" cy="164" r="8"/>':'<path d="M-19 144Q-59 144 -41 111" fill="none" stroke="#de813f" stroke-linecap="round" stroke-width="10"/><ellipse cx="-4" cy="146" rx="30" ry="18" fill="#ec9847"/><path d="M-18 160V172M12 158V172M-6 130L0 119M-20 136L-15 124" stroke-width="6"/><path fill="#fca853" d="M4 123L6 99L17 111H30L42 98L43 128Q23 159 4 123Z"/><circle cx="17" cy="122" r="1.8"/><circle cx="35" cy="122" r="1.8"/><path d="M20 130Q26 135 29 129" fill="none"/>'}</g>
 <path d="M180 49H150V79 M300 49H330V79 M150 157V187H180 M330 157V187H300 M230 120H250M240 110V130" stroke="white" fill="none" stroke-width="4"/></svg></div>
 <button class="go snap">◉　${t("拍照","Shutter","撮る")}</button></div>`;
 let x,start=performance.now(),obj=q(".object"),running=true;
 let last=start;
 function draw(now){if(dead||!running)return;if(paused())start+=now-last;last=now;let a=(now-start)/(slow?2500:train?1020:790),y=1-Math.abs(a%2-1);x=560*y-40;obj.setAttribute("transform","translate("+x+" "+(train?0:4*Math.sin(22*a))+")");frame=requestAnimationFrame(draw)}
 draw(start);q(".snap").onclick=()=>{if(!running)return;running=false;let gap=Math.abs(x-240);q(".vf").classList.add("flash");if(gap>100&&tries++<2){q(".tune p").textContent=t("差一点！再试一次。","Almost! Try again.","惜しい！もう一度。");later(()=>{running=true;q(".vf").classList.remove("flash");start=performance.now();draw(start)},600)}else later(()=>done({stars:gap<35?3:gap<85?2:1}),580)}
}
return ()=>{dead=true;cancelAnimationFrame(frame);ctx?.close()}
}
