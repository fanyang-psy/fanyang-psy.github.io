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
 b.style.transform=`translate3d(${x}px,${y-Math.max(85,88*k)}px,0) translate(-50%,-100%)`;
 b.classList.toggle("near",dist(at,p)<115);
 b.classList.toggle("far",x<0||x>W||y<40||y>H+50);
 }
 const tour=way.length?way:[...route(node,goal)];
 if(tour.length){
 ctx.beginPath();ctx.moveTo(...at);tour.forEach(i=>ctx.lineTo(...P[i]));ctx.lineCap="round";ctx.lineWidth=7/k;ctx.strokeStyle="#78472565";ctx.setLineDash([1/k,14/k]);ctx.lineDashOffset=reduced?0:-t*.023/k;ctx.stroke();ctx.strokeStyle="#fff9d9";ctx.lineWidth=4/k;ctx.stroke();ctx.setLineDash([])
 }
 for(let i=0;i<33;i++){const x=(i*89+54)%1420+60,y=684+(i*47)%110-Math.max(0,x-1100)*.18;if(x>917&&x<1083)continue;ctx.globalAlpha=.36+.35*Math.cos(i*12+t*.002);star(x,y,3+(i%5),"#fff");}ctx.globalAlpha=1;
 const scale=clamp(.95/k,1,1.6);
 if(!opts.alone)person(P[goal][0]+35*scale,P[goal][1],pg,1,-1,0,t,scale);
 person(...at,g,0,face,way.length?walk:0,t,scale);
 if(!reduced)for(let i=0;i<23;i++){let x=(34+i*71+t*.012)%1586,y=(i*227+t*(.021+i*.0002))%992;ctx.save();ctx.translate(x+18*Math.sin(i+t*.001),y);ctx.rotate(i+t*.003);ctx.fillStyle=i%2?"#ffbbdbee":"#fff9cdc0";ctx.beginPath();ctx.ellipse(0,0,5,2,0,0,7);ctx.fill();ctx.restore()}
}
function star(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,q=j%2?r*.26:r;ctx.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}ctx.closePath();ctx.fill()}
function person(x,y,gender,r,dir,path,t,S){
 const f=ctx;f.save();f.translate(x,y);f.scale(S*dir,S);const ink="#382c34",hair=gender===2?"#8e624b":"#3b2e31",cloth=[["#da6d51","#4b856f","#6387ad"],["#6b75a6","#394155","#cd874b"]][r][gender];
 const ell=(a,b,c,d,col)=>{f.beginPath();f.ellipse(a,b,c,d,0,0,Math.PI*2);f.fillStyle=col;f.fill()};
 const line=(x,y,a,b,w,c)=>{f.strokeStyle=c;f.lineWidth=w;f.lineCap="round";f.beginPath();f.moveTo(x,y);f.lineTo(a,b);f.stroke()};
 const stride=path?Math.sin(path/13):0;
 ell(0,-1,16,5,"#49303655");f.translate(0,-Math.abs(stride)*2-(reduced?0:Math.sin(t*.003+r)));
 for(let i of [-1,1]){
 let dx=i*4+i*stride*8;line(i*5,-24,dx,-5,8,ink);line(dx,-4,dx+4,-4,5,"#ffefcf")}
 if(gender===0)ell(-4,-44,14,17,hair);
 line(0,-39,0,-23,22,ink);line(0,-39,0,-24,19,cloth);
 line(-10,-40,-11,-26,9,"#694e42");line(6,-46,-8,-25,2.6,"#efd2a0");line(-4,-39,4-stride*10,-24,6,cloth);
 ell(4-stride*10,-23,3,3,"#ffc795");ell(1,-55,14,14,ink);ell(3,-54,12,12,"#ffd2a2");ell(-1,-62,14,8,hair);ell(-9,-55,5,9,hair);ell(5,-60,7,4,hair);
 ell(7,-54,1.6,2.1,ink);ell(0,-54,1.4,2,ink);
 if(gender===1){f.strokeStyle=ink;f.lineWidth=1;for(let x of [-1,7])f.strokeRect(x-3,-57,7,5)}
 line(4,-48,7,-49,1.3,"#b1554c");f.restore()
}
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
