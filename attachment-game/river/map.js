// A routable footpath graph over the painted campus. All coordinates in art pixels.
window.RiverMap=(host,opts)=>{
const {g,pg,goal,start,visit,found,icons,label,you,who}=opts;
const P=[[813,305],[296,561],[1210,293],[1230,500],[1000,810],[621,636],[981,680],[274,312],[802,515],[918,420],[693,437],[476,400],[355,337],[334,514],[455,641],[871,573],[805,349],[720,364],[908,370],[1006,411],[1134,310],[1070,460],[1370,492],[1439,562],[1537,638],[1561,696],[1392,784],[1104,798],[677,895],[927,606],[693,513],[299,600],[364,884],[39,494],[95,405],[196,350],[121,541],[102,340],[522,240],[629,279],[705,316],[810,249],[1193,214],[1460,288],[539,470],[979,461],[844,815]];
const E=[[0,16,17,10,30,8,9,18,16],[7,12,11,10],[1,13,11],[7,35,34,33,36,1,31,14,5,15,8],[15,29,6,4,27,26,25,24,23,22,3,21,19,9],[19,20,2],[35,37],[10,44,13],[0,41],[2,42],[11,38,39,40,17],[4,46,28,32],[9,45,21],[22,23],[2,43]];
const graph=P.map(()=>[]),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
E.forEach(q=>q.slice(1).forEach((n,i)=>{graph[n].push(q[i]);graph[q[i]].push(n)}));
const route=(a,b)=>{let costs=P.map(()=>1e9),back=[],seen=new Set();costs[a]=0;
 while(seen.size<P.length){let n=costs.reduce((best,c,k)=>seen.has(k)||best!==-1&&costs[best]<=c?best:k,-1);if(n===b)break;seen.add(n);for(let j of graph[n]){let v=costs[n]+dist(P[n],P[j]);if(v<costs[j]){costs[j]=v;back[j]=n}}}
 let path=[];for(let i=b;i!==a&&i!==undefined;i=back[i])path.unshift(i);return path};
const canvas=host.querySelector("canvas"),ctx=canvas.getContext("2d"),art=new Image();art.src="river/campus.webp";
const reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
let node=start,at=[...P[node]],way=[],target=null,frame,dead=false,zoom=1,cam=[...at],pan=[0,0],last=performance.now(),x0=0,y0=0,k=1,W=0,H=0,dpr=1,face=1,walk=0,down=null,finish=0;
const layer=host.querySelector(".pins");
const buttons=P.slice(0,8).map(([x,y],i)=>{
 const b=document.createElement("button");b.className="pin"+(i===goal?" goal":"");b.dataset.spot=i;b.setAttribute("aria-label",label[i]);b.innerHTML=icons[i]+'<span>'+label[i]+'</span>'+(found.includes(i)?'':'<i>✦</i>');b.onclick=()=>move(i);layer.appendChild(b);return b;
});
function size(){let box=host.getBoundingClientRect();W=box.width;H=box.height;dpr=Math.min(2,devicePixelRatio||1);canvas.width=W*dpr;canvas.height=H*dpr}
const observer=new ResizeObserver(size);observer.observe(host);size();
function move(i,open=true){
 if(dead||finish)return;
 target=open&&i<8?i:null;pan=[0,0];cam=[...at];
 const candidates=[node,...graph[node]],near=candidates.sort((a,b)=>dist(at,P[a])-dist(at,P[b]))[0];
 way=[near,...route(near,i)];host.classList.add("moving");opts.step?.(i)
}
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi));
function draw(t){
 if(dead)return;frame=requestAnimationFrame(draw);
 const dt=Math.min(45,t-last);last=t;if(!W||!H)return;
 let step=dt*(reduced?3.6:.68);
 while(way.length&&step>0){
  const p=P[way[0]],len=dist(at,p);
  if(p[0]!==at[0])face=p[0]>at[0]?1:-1;
  if(len<=step){at=p.slice();node=way.shift();step-=len;if(!way.length){host.classList.remove("moving");if(target!=null&&!finish){finish=setTimeout(()=>{if(!dead)visit(target)},150)}}}
  else{at=at.map((a,j)=>a+(p[j]-a)*step/len);walk+=step;step=0}
 }
 const wide=W/H>1.2;
 k=Math.max(W/1586,H/992)*zoom;
 if(H<480)k=Math.max(k,.48);
 cam=cam.map((a,j)=>a+(at[j]-a)*.17);
 x0=clamp(W/2-cam[0]*k+pan[0],W-1586*k,0);y0=clamp(H*.52-cam[1]*k+pan[1],H-992*k,0);
 ctx.setTransform(dpr*k,0,0,dpr*k,dpr*x0,dpr*y0);
 if(art.naturalWidth)ctx.drawImage(art,0,0,1586,992);
 for(let j=0;j<buttons.length;j++){const b=buttons[j],p=P[j],x=p[0]*k+x0,y=p[1]*k+y0;
 b.style.transform=`translate3d(${x}px,${y-Math.max(96,102*k)}px,0) translate(-50%,-100%)`;
 b.classList.toggle("near",dist(at,p)<115);
 b.classList.toggle("far",x<0||x>W||y<40||y>H+50);
 }
 const tour=way.length?way:[...route(node,goal)];
 if(tour.length){
 ctx.beginPath();ctx.moveTo(...at);tour.forEach(i=>ctx.lineTo(...P[i]));ctx.lineCap="round";ctx.lineWidth=7/k;ctx.strokeStyle="#78472565";ctx.setLineDash([1/k,14/k]);ctx.lineDashOffset=reduced?0:-t*.023/k;ctx.stroke();ctx.strokeStyle="#fff9d9";ctx.lineWidth=4/k;ctx.stroke();ctx.setLineDash([])
 }
 for(let i=0;i<33;i++){const x=(i*89+54)%1420+60,y=684+(i*47)%110-Math.max(0,x-1100)*.18;if(x>917&&x<1083)continue;ctx.globalAlpha=.36+.35*Math.cos(i*12+t*.002);star(x,y,3+(i%5),"#fff");}ctx.globalAlpha=1;
 const scale=clamp(.92/k,.92,1.35);
 if(!opts.alone)person(P[goal][0]+35*scale,P[goal][1],pg,1,-1,0,t,scale);
 person(...at,g,0,face,way.length?walk:0,t,scale);
 if(!reduced)for(let i=0;i<23;i++){let x=(34+i*71+t*.012)%1586,y=(i*227+t*(.021+i*.0002))%992;ctx.save();ctx.translate(x+18*Math.sin(i+t*.001),y);ctx.rotate(i+t*.003);ctx.fillStyle=i%2?"#ffbbdbee":"#fff9cdc0";ctx.beginPath();ctx.ellipse(0,0,5,2,0,0,7);ctx.fill();ctx.restore()}
}
function star(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,q=j%2?r*.26:r;ctx.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}ctx.closePath();ctx.fill()}
function student(f,x,y,gender,r,dir,path,t,S,look=1,reduced=false){
  gender=[0,1,2].includes(+gender)?+gender:1;r=r?1:0;
  const girl=gender===0,boy=gender===1,classic=look===0,west=look===2;
  const ink="#21465d",skin="#ffe4cf",pink="#ee9c92",hair=r?"#25364b":boy?"#6b4e42":girl?"#34435a":"#82564e";
  const light=r?"#476077":"#a17c61";
  const top=classic?(r?"#528eaf":"#469d91"):boy?(r?"#263d53":"#86a77c"):girl?(r?"#8ab9df":"#fffdf4"):(r?"#917eae":"#e28476");
  const shade=classic?(r?"#356b8c":"#317c70"):boy?(r?"#192e40":"#537c60"):girl?(r?"#5d91bf":"#a6c9ca"):(r?"#695c90":"#ba645f");
  const pants=classic?shade:girl?"#415a75":"#304961";
  const phase=path?path/10:0,sw=path?Math.sin(phase):0,bob=reduced?0:path?-Math.abs(sw)*2.1:Math.sin(t*.003+r)*.55;
  const poly=(points,fill,stroke=ink,w=1.5)=>{f.beginPath();points.forEach((p,i)=>i?f.lineTo(...p):f.moveTo(...p));f.closePath();f.fillStyle=fill;f.fill();if(stroke){f.strokeStyle=stroke;f.lineWidth=w;f.lineJoin="round";f.stroke()}};
  const oval=(a,b,c,d,col,stroke=null,w=1.4)=>{f.beginPath();f.ellipse(a,b,c,d,0,0,Math.PI*2);f.fillStyle=col;f.fill();if(stroke){f.strokeStyle=stroke;f.lineWidth=w;f.stroke()}};
  const stroke=(points,c=ink,w=1.5)=>{f.beginPath();points.forEach((p,i)=>i?f.lineTo(...p):f.moveTo(...p));f.strokeStyle=c;f.lineWidth=w;f.lineCap="round";f.lineJoin="round";f.stroke()};
  const shape=(d,col,edge=ink,w=1.5)=>{const p=new Path2D(d);f.fillStyle=col;f.fill(p);if(edge){f.strokeStyle=edge;f.lineWidth=w;f.lineJoin="round";f.stroke(p)}};
  f.save();f.translate(x,y);f.scale(S,S);
  oval(0,0,17,4.2,"#21465d32");f.scale(dir,1);f.translate(0,bob);
  // Each step has a planted foot, a bent knee, and an opposite arm swing.
  for(const side of [-1,1]){
    const stride=side*sw,foot=side*4+stride*7,knee=side*4+stride*3;
    const lift=path?Math.max(0,stride)*3:0;
    stroke([[side*5,-29],[knee,-17],[foot,-5-lift]],ink,8);
    stroke([[side*5,-29],[knee,-17],[foot,-5-lift]],pants,5.8);
    shape(`M${foot-4} ${-8-lift}L${foot+3} ${-8-lift}Q${foot+9} ${-5-lift} ${foot+7} ${-2-lift}L${foot-5} ${-2-lift}Z`,"#fffaf0",ink,1.3);
  }
  if(girl||classic)shape(r?"M-13 -72Q-23 -54 -17 -33Q-8 -28 -4 -37L12 -37Q21 -30 19 -43L17 -64Z":"M-12 -72Q-22 -60 -20 -45L-24 -31Q-14 -24 -6 -37L16 -37Q22 -48 17 -65Z",hair,ink,1.6);
  // Backpack and far arm.
  shape("M-12 -48Q-20 -48 -20 -41L-18 -29Q-16 -25 -11 -26L-8 -45Z",r?"#c9dae2":"#e4bd87",ink,1.4);
  const ax=-12+sw*4;stroke([[-10,-44],[ax-2,-35],[ax,-30]],ink,7.4);stroke([[-10,-44],[ax-2,-35],[ax,-30]],shade,5.4);oval(ax,-28,3,3.8,skin,ink,1);
  // The two students wear their portrait outfit; all costume choices are retained.
  shape("M-7 -51Q-15 -49 -14 -41L-12 -29Q0 -25 12 -29L14 -41Q14 -48 7 -51Z",top,ink,1.7);
  shape("M-12 -40L-7 -29L-12 -29L-14 -41Z",shade,null);
  if(classic){shape("M-8 -50L1 -39L9 -50L12 -47L-4 -29L-10 -30L0 -41L-10 -47Z","#fff7ed",ink,1.1);stroke([[7,-46],[-6,-29]],"#d97b79",1.7)}
  else if(boy&&!r||gender===2||west){shape("M-6 -50L0 -44L7 -50L5 -39L0 -35L-4 -40Z","#fffaf2",ink,1);stroke([[0,-35],[1,-29]],ink,1);oval(4,-34,.85,.85,"#fffaf2")}
  else if(boy){stroke([[-7,-50],[0,-46],[7,-50]],"#172d42",2.1);shape("M5 -39Q8 -44 11 -39L8 -39L8 -35L7 -35L7 -39Z","#f7fcff",null)}
  else if(!r){for(let i=0;i<3;i++)stroke([[-6,-40+i*4],[8,-40+i*4]],"#63b0af",1.6)}
  else{stroke([[-7,-49],[0,-39],[7,-49]],"#d7e9f2",1.1);oval(0,-39,1.6,1.6,"#e89396")}
  const arm=12-sw*5;stroke([[10,-44],[arm+2,-35],[arm,-29]],ink,8);stroke([[10,-44],[arm+2,-35],[arm,-29]],top,5.6);oval(arm,-27.8,3.2,3.6,skin,ink,1);
  if(!classic){stroke([[-10,-48],[-4,-30]],r?"#e7eceb":"#d9b787",2.1)}
  shape("M-4 -58L-5 -49Q0 -45 5 -49L4 -58Z",skin,ink,1.2);
  // Deliberate small-screen silhouette: hair shape, glasses and accessories remain visible.
  const face=boy?"M-13 -68Q-12 -81 2 -82Q16 -81 17 -68L14 -61Q8 -53 1 -53Q-7 -54 -12 -61Z":"M-14 -68Q-14 -82 1 -83Q16 -82 17 -69Q16 -58 7 -54Q2 -52 -4 -54Q-13 -57 -14 -68Z";
  shape(face,skin,ink,1.55);oval(-13,-65,3.1,4.1,skin,ink,1.1);
  shape("M-12 -68L-10 -61Q-4 -55 2 -54L-4 -54Q-12 -57 -12 -68Z",pink,null);
  if(classic){oval(-3,-87,7,5,hair,ink,1.3);stroke([[-9,-86],[3,-84]],"#e68d8e",1.5)}
  const cut=r?"M-14 -64Q-19 -77 -11 -84Q-2 -91 10 -85Q20 -81 18 -68L14 -73L13 -66L7 -75L4 -68L1 -76L-5 -69L-4 -78L-12 -68Z":"M-14 -64Q-20 -74 -12 -82L-16 -82Q-7 -91 1 -87L-1 -91Q10 -89 14 -83Q23 -81 18 -67L13 -72L10 -78L7 -70L2 -78Q-3 -70 -8 -69L-7 -77L-13 -66Z";
  shape(cut,hair,ink,1.5);stroke(r?[[-10,-80],[-4,-84],[4,-83]]:[[-10,-80],[-4,-85],[2,-85]],light,1.3);stroke([[7,-84],[13,-81],[15,-76]],light,1.1);
  if(girl&&!classic){stroke([[-11,-75],[-5,-78]],r?"#fffaf4":"#ef969f",2);stroke([[-10,-72],[-4,-75]],r?"#fffaf4":"#ef969f",1.6)}
  const blink=!reduced&&((t+700*r)%4600)<100;
  if(blink){stroke([[-5,-66],[-1,-65]],ink,1.15);stroke([[8,-66],[12,-65]],ink,1.15)}else{oval(-3,-65,1.5,girl?2.7:2.1,ink);oval(10,-65,1.45,girl?2.5:2,ink);if(girl){oval(-2.6,-65.8,.6,.7,"white");oval(10.4,-65.8,.6,.7,"white")}}
  if((boy&&!classic)||(!boy&&!girl&&r&&!classic)){shape("M-8 -69L2 -69L2 -63Q-2 -61 -7 -63Z","#ffffff12",ink,1.1);shape("M6 -69L15 -69L14 -63Q10 -61 6 -63Z","#ffffff12",ink,1.1);stroke([[2,-67],[6,-67]],ink,1)}
  oval(-7,-60,2.4,1,pink);oval(13,-60,2,1,pink);stroke([[1,-58],[4,-57],[7,-59]],"#a95f59",1.1);
  f.restore();
}
function person(x,y,gender,r,dir,path,t,S){student(ctx,x,y,gender,r,dir,path,t,S,opts.look??1,reduced)}
canvas.style.touchAction="none";
canvas.onpointerdown=e=>{down={x:e.clientX,y:e.clientY,pan:[...pan]};canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(down){pan=[down.pan[0]+e.clientX-down.x,down.pan[1]+e.clientY-down.y]}};
canvas.onpointercancel=()=>down=null;
canvas.onpointerup=e=>{
 if(!down)return;let delta=Math.hypot(e.clientX-down.x,e.clientY-down.y);down=null;if(delta>7)return;
 const rect=canvas.getBoundingClientRect(),a=[(e.clientX-rect.left-x0)/k,(e.clientY-rect.top-y0)/k];
 const loc=P.slice(0,8).map((p,i)=>[i,dist(a,p)]).sort((a,b)=>a[1]-b[1])[0];
 if(loc[1]<93)return move(loc[0]);
 let best=P.reduce((i,p,j)=>dist(p,a)<dist(P[i],a)?j:i,0);move(best,best<8);
};
const keys=e=>{
 if(dead||opts.blocked()||e.altKey||e.ctrlKey)return;
 const v=({ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],a:[-1,0],d:[1,0],w:[0,-1],s:[0,1]})[e.key];
 if(v){e.preventDefault();if(way.length)return;let a=P[node],best=graph[node].map(j=>[j,((P[j][0]-a[0])*v[0]+(P[j][1]-a[1])*v[1])/dist(a,P[j])]).sort((a,b)=>b[1]-a[1])[0];if(best&&best[1]>.12)move(best[0],false)}
 if((e.key==="Enter"||e.key===" ")&&e.target===document.body){e.preventDefault();move(node<8?node:goal)}
};
window.addEventListener("keydown",keys);frame=requestAnimationFrame(draw);
return {move,zoom(){zoom=zoom===1?1.35:1;pan=[0,0]},stop(){dead=true;cancelAnimationFrame(frame);clearTimeout(finish);observer.disconnect();window.removeEventListener("keydown",keys)}}
};
