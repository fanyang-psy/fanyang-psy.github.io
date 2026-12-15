// Explicit everyday requests, not tests of the player’s attachment style.
window.CampusTiming=(()=>{
const days=[0,2,7,11,18,25,28];
const needs=[
 ["照片出来啦，先帮我夹在本子里，好吗？|The print’s ready! Tuck it into my notebook for now?|写真ができたよ。ひとまずノートに挟んでくれる？","book","夹进本子|Keep it safe|ノートに挟む","chat","发到群里|Share it|グループに送る","cam","再拍一张|Take another|もう一枚撮る","还好你接住了，风差点把照片吹走。|Good catch. The breeze almost took our photo.|よかった、風で飛びそうだったよ。"],
 ["鞋带松了，在桥头等等我吧。|My shoelace came loose. Wait for me by the bridge?|靴ひもがほどけた。橋のたもとで待ってて。","bridge","停下来等|Stop and wait|立ち止まる","train","去赶车|Catch the tram|駅へ急ぐ","cam","抓拍一下|Snap a photo|写真を撮る","系好了。咱们慢慢走。|All tied. Let’s take it slow.|結べたよ。ゆっくり行こう。"],
 ["试讲之前，能先听我练一遍开场吗？|Can you listen to my opening before I rehearse?|発表の前に、最初のところだけ聞いてくれる？","song","坐下听|Listen|座って聞く","pen","改讲稿|Edit the script|原稿を直す","tea","去买饮料|Get drinks|お茶を買う","看着你点头，我敢抬头讲了。|Seeing you nod helped me look up.|うなずいてくれると、顔を上げて話せるね。"],
 ["我手里全是书，帮我拿一下饮料吧。|My hands are full of books. Hold my drink?|本で手がふさがっちゃった。飲み物を持ってくれる？","tea","接过杯子|Hold the cup|カップを持つ","book","替我选书|Choose a book|本を選ぶ","food","点份午饭|Order lunch|昼食を注文"],
 ["我有个想法。先别急着出主意，听我讲完好不好？|I’ve got an idea. Could you hear me out before offering advice?|アイデアがあるんだ。アドバイスの前に最後まで聞いてくれる？","song","安静听完|Hear it out|最後まで聞く","pen","列建议|Make a list|案を書き出す","chat","问问同学|Ask around|友だちに聞く","第一次从头讲到尾，好像也没那么难。|That’s the first time I’ve said it all out loud.|初めて最後まで話せたよ。"],
 ["我收一下充电线，帮我看看下班车几点到。|I’ll pack the cable. Check when the next tram comes?|ケーブルをしまうから、次の電車の時間を見てくれる？","train","看站牌|Check times|時刻表を見る","home","先回家|Head home|先に帰る","tea","去买奶茶|Get tea|お茶を買う","还有五分钟，够我们慢慢走过去了。|Five minutes. No need to run.|あと五分。走らなくても間に合うね。"],
 ["我想在这儿安静坐一会儿。你陪我坐坐就好。|Could we sit here in silence for a bit? Just be here with me.|ここで少し静かにしたいな。隣にいてくれるだけでいいよ。","bench","并肩坐下|Sit together|隣に座る","cam","再拍几张|Keep shooting|撮影を続ける","chat","追问原因|Ask why|理由を聞く","听，车经过桥的时候，声音会变。|Listen. The tram sounds different on the bridge.|ほら、橋を渡ると電車の音が変わる。"]
];
needs[3].push("谢谢！这下我够得着门把手啦。|Thanks! Now I can reach the door.|ありがとう、これでドアを開けられる。");
const mismatch=[
 ["先别发到群里呀，我想先自己留着。|Please don't share it with the group yet. I wanted to keep it for myself.|まだグループに送らないでね。まず自分で持っておきたかったんだ。","等等，先把这张收好吧，风有点大。|Wait, let's put this one away first. It's windy.|待って、まずこの写真をしまおう。風が強いから。"],
 ["等等我呀，我的鞋带还没系好。|Wait for me, my shoelace is still undone.|待って、まだ靴ひもが結べてないよ。","先别拍啦，我还蹲着呢。|Not a photo right now, I'm still crouching.|今は撮らないで、まだしゃがんでるから。"],
 ["我想先讲一遍，不是现在改稿。|I'd like to try saying it first, rather than editing now.|今は原稿を直すより、まず話してみたいな。","饮料等一会儿再买吧，我想先练一下。|Tea can wait. I'd like to rehearse first.|飲み物はあとでいいよ。まず練習したいな。"],
 ["书我自己选就好，能先接一下杯子吗？|I can choose my book. Could you hold the cup first?|本は自分で選ぶね。先にカップを持ってくれる？","午饭待会儿再说，我现在腾不出手。|Lunch can wait. My hands are full right now.|お昼はあとで。今は手がふさがってるんだ。"],
 ["我还没讲完呢……我想先让你听听。|I haven't finished yet… I wanted you to listen first.|まだ話し終わってないよ……まず聞いてほしかったな。","这件事我想先跟你说，还没准备好告诉别人。|I wanted to tell you first. I'm not ready to tell others.|まず君に話したかったんだ。まだ他の人には話せないかな。"],
 ["先别走，我还不知道下一班几点。|Don't leave yet. I still don't know when the next tram comes.|まだ行かないで。次の電車の時間が分からないんだ。","奶茶待会儿吧，先看看时间。|Tea can wait. Let's check the time first.|お茶はあとにしよう。まず時間を見てね。"],
 ["今天先别拍了，我想坐一会儿。|Let's stop taking photos for now. I just want to sit.|今日は撮影はお休み。少し座っていたいな。","我现在还不想解释，陪我坐一会儿就好。|I'm not ready to explain yet. Just sit with me for a bit.|今はまだ説明したくないんだ。少し隣にいてくれるだけでいいよ。"]
];
function mount(root,{day,l,t,I,finish,paused}){
 const row=needs[days.indexOf(day)],tr=s=>s.split("|")[l],seconds=day===0?9:6;
 let ids=[0,1,2],sent=false,time=seconds*1000,mode="ready",last,raf;
 for(let j=2;j>0;j--){const k=Math.floor(Math.random()*(j+1));[ids[k],ids[j]]=[ids[j],ids[k]]}
 const $=v=>root.querySelector(v);
 root.innerHTML=`<div class="ask"><strong>${t("接住心意","In the moment","気持ちをキャッチ")}</strong>
 <p class="request">${tr(row[0])}</p>
 <div class="timeline"><i></i></div><p class="tick" role="status"></p>
 <div class="quickTiles" hidden>${ids.map((id,i)=>`<button data-catch="${i}" aria-keyshortcuts="${i+1}">${I(row[1+id*2])}<span>${tr(row[2+id*2])}</span><small>${i+1}</small></button>`).join("")}</div>
 <div class="startTime"><button class="go" data-timed>${I("play")}${t("开始","Start","開始")} · ${seconds} s</button><button class="plain" data-free>${t("不限时","No timer","時間制限なし")}</button></div>
 </div>`;
 const mark=$(".tick"),bar=$(".timeline i");
 function slow(text){mode="slow";mark.textContent=text;bar.style.width="0%";cancelAnimationFrame(raf)}
 function frame(now){
 if(mode!=="timed"||sent)return;
 if(!paused()&&!document.hidden)time-=Math.max(0,now-last);last=now;
 if(time<=0)return slow(t("时间到了。慢慢来，仍然可以回应。","Time’s up. You can still respond.","時間切れでも大丈夫。ゆっくり選んでね。"));
 bar.style.width=(time/seconds/10)+"%";mark.textContent=t("选出恋人需要的行动","Choose the requested action","お願いに応えよう")+"　"+Math.ceil(time/1000)+" s";
 raf=requestAnimationFrame(frame)
 }
 function start(free){if(mode!=="ready")return;$(".startTime").hidden=true;$(".quickTiles").hidden=false;
 if(free)slow(t("读一遍请求，选出相应的行动。","Read the request and match it.","お願いに合う行動を選ぼう。"));else{last=performance.now();mode="timed";frame(last)}}
 function choose(i){
 if(sent||mode==="ready"||paused())return;
 if(ids[i]!==0){sent=true;cancelAnimationFrame(raf);finish(ids[i]+2,mismatch[days.indexOf(day)][ids[i]-1].split("|"));return}
 sent=true;cancelAnimationFrame(raf);finish(mode==="timed"&&time>Math.max(0,performance.now()-last)?2:1,row[7].split("|"))
 }
 $("[data-timed]").onclick=()=>start(false);$("[data-free]").onclick=()=>start(true);
 root.querySelectorAll("[data-catch]").forEach((b,i)=>b.onclick=()=>choose(i));
 const key=e=>{if(!e.repeat&&["1","2","3"].includes(e.key))choose(+e.key-1)};
 window.addEventListener("keydown",key);return ()=>{sent=true;cancelAnimationFrame(raf);window.removeEventListener("keydown",key)}
}
return {mount,days}
})();
