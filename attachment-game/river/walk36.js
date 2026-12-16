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
  if(len<=step){at=p.slice();node=way.shift();step-=len;if(!way.length){host.classList.remove("moving");if(target!=null&&!finish){finish=setTimeout(()=>{finish=0;if(!dead)visit(target)},150)}}}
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
 b.style.transform=`translate3d(${clamp(x,46,W-46)}px,${Math.max(113,y-Math.max(96,102*k))}px,0) translate(-50%,-100%)`;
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
  gender=[0,1,2].includes(+gender)?+gender:1;r=r?1:0;look=Number(look);
  const girl=gender===0,boy=gender===1,classic=look===0,west=look===2;
  const ink="#25445a",skin="#ffe3ce",skinShade="#eeb6a0",hair=r?"#25364b":boy?"#6b4e42":girl?"#34435a":"#82564e",light=r?"#476077":"#a17c61";
  const top=classic?(r?"#528eaf":"#469d91"):west?(r?"#647caa":"#d68a7d"):boy?(r?"#263d53":"#86a77c"):girl?(r?"#8ab9df":"#fffdf4"):(r?"#917eae":"#e28476");
  const shade=classic?(r?"#356b8c":"#317c70"):west?(r?"#435d85":"#b66d62"):boy?(r?"#192e40":"#537c60"):girl?(r?"#5d91bf":"#a6c9ca"):(r?"#695c90":"#ba645f");
  const pants=classic?shade:girl?"#415a75":"#304961",pantsDark="#273d50";
  const moving=!!path,phase=path/29,cycle=moving?Math.sin(phase):0;
  const bob=moving&&!reduced?-Math.cos(phase*2)*.58:reduced?0:Math.sin(t*.0028+r)*.44;
  const shoulder=girl?9.5:11,waist=girl?7:8.5;
  const oval=(cx,cy,rx,ry,c,edge=null,w=1)=>{f.beginPath();f.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);f.fillStyle=c;f.fill();if(edge){f.strokeStyle=edge;f.lineWidth=w;f.stroke()}};
  const shape=(d,c,edge=ink,w=1.25)=>{const p=new Path2D(d);f.fillStyle=c;f.fill(p);if(edge){f.strokeStyle=edge;f.lineWidth=w;f.lineJoin="round";f.stroke(p)}};
  const line=(pts,c=ink,w=1.3)=>{f.beginPath();pts.forEach(([a,b],i)=>i?f.lineTo(a,b):f.moveTo(a,b));f.lineWidth=w;f.lineCap="round";f.lineJoin="round";f.strokeStyle=c;f.stroke()};
  // Standing: aligned hips, knees and ankles. Walking: straight supporting
  // leg and a softly flexed swing leg, with a continuous tapered trouser shape.
  function leg(side,far){
    const p=phase+(side===1?Math.PI:0);
    const swing=moving?Math.sin(p):0;
    const lift=moving?Math.max(0,Math.cos(p))*3.5:0;
    const hx=side*4.6,hy=-38+bob;
    const ax=side*4.7+swing*8.2,ay=-5-lift-(far?.55:0);
    const dx=ax-hx,dy=ay-hy,len=Math.hypot(dx,dy);
    const bend=moving?Math.min(5.8,Math.sqrt(Math.max(0,17*17-len*len/4)))*Math.min(1,.18+lift*.31):.15;
    const kx=(hx+ax)/2+dy/len*bend,ky=(hy+ay)/2-dx/len*bend;
    const c=far?pantsDark:pants;
    // The outline tapers at the ankle, with no exposed or exaggerated joints.
    shape(`M${hx-4.3} ${hy} Q${kx-3.65} ${ky} ${ax-2.8} ${ay} L${ax+2.8} ${ay} Q${kx+3.65} ${ky} ${hx+4.3} ${hy} Z`,c,ink,1.2);
    line([[hx+1.7,hy+2],[kx+1.2,ky],[ax+1.15,ay-1.8]],far?"#3d5361":"#526775",.65);
    const a=ax,b=ay;
    shape(`M${a-3} ${b-1.8}L${a+2.9} ${b-1.8}Q${a+4} ${b+.3} ${a+6.9} ${b+1.1}Q${a+8.4} ${b+3.4} ${a+6.2} ${b+4.2}H${a-3.5}Q${a-4.5} ${b+2.6} ${a-3} ${b-1.8}Z`,far?"#dfebec":"#fffaf1",ink,1.05);
    line([[a-3,b+2.9],[a+6,b+2.9]],"#8ba6ad",.65);
  }
  function arm(side,far){
    const sw=moving?Math.sin(phase+(side===1?0:Math.PI)):0;
    const sh=[side*shoulder,-62],a=.05+sw*.5;
    const el=[sh[0]+side*2.2+Math.sin(a)*9,sh[1]+11.8*Math.cos(a)];
    const wr=[el[0]+sw*4+1.15-side*1.2,el[1]+10.7-Math.abs(sw)*1.1];
    const c=far?shade:top;
    line([sh,el,[el[0]+(wr[0]-el[0])*.70,el[1]+(wr[1]-el[1])*.70]],ink,6.8);
    line([sh,el,[el[0]+(wr[0]-el[0])*.70,el[1]+(wr[1]-el[1])*.70]],c,4.6);
    line([[el[0]+(wr[0]-el[0])*.65,el[1]+(wr[1]-el[1])*.65],wr],ink,4.6);
    line([[el[0]+(wr[0]-el[0])*.65,el[1]+(wr[1]-el[1])*.65],wr],skin,2.8);
    oval(wr[0],wr[1]+1,2.2,2.9,skin,ink,.95);
  }
  f.save();f.translate(x,y);f.scale(S,S);oval(0,0,14,3.5,"#21465d30");f.scale(dir<0?-1:1,1);
  // Far limbs, then pelvis and torso; near arm is layered last.
  leg(-1,true);leg(1,false);
  f.save();f.translate(0,bob);
  if(girl||classic){f.save();f.translate(0,-69);f.scale(.84,.84);f.translate(0,69);shape(r?"M-10 -86Q-16 -81 -15 -69L-14 -56Q-9 -52 -5 -59L10 -59Q16 -55 15 -68L13 -83Z":"M-9 -86Q-16 -81 -16 -68L-18 -54Q-12 -51 -7 -58L9 -58Q16 -54 16 -65L13 -84Z",hair);f.restore()}
  shape("M-9 -61Q-17 -62 -17 -53L-16 -44Q-15 -40 -10 -40L-7 -57Z",r?"#b5c8d0":"#dbb581",ink,1.1);
  arm(-1,true);
  shape(`M${-waist-1} -43Q0 -45 ${waist+1} -43L${waist} -35Q0 -32 ${-waist} -35Z`,pants,ink,1.2);
  // Neck connects the head and shoulder girdle, tucked behind the collar.
  shape("M-3.9 -72L-4.5 -64Q0 -60 5.2 -64L4.4 -72Z",skin,ink,1.1);
  shape("M-3.5 -71Q.5 -68 4.4 -71L4.7 -66L-4 -66Z",skinShade,null);
  shape(`M-5 -65Q${-shoulder} -65 ${-shoulder-1} -60L${-waist-1} -48L${-waist} -40Q0 -37 ${waist} -40L${waist+1} -48L${shoulder+1} -60Q${shoulder} -65 5 -65Q0 -61 -5 -65Z`,top,ink,1.45);
  shape(`M${-shoulder} -60L${-waist-1} -48L${-waist} -40L-4 -39L-5 -57Z`,shade,null);
  if(classic){shape("M-5 -65L0 -59L5 -65L8 -63L-3 -42L-7 -42L0 -55L-8 -63Z","#fff6e9",ink,.85);line([[5,-61],[-5,-43]],"#d97b79",1.3);}
  else if(boy&&!r||gender===2||west){shape("M-5 -65L0 -60L5 -65L7 -62L4 -56L0 -59L-4 -56L-7 -62Z","#fff8ef",ink,.9);line([[0,-59],[0,-41]],shade,1);oval(0,-49,.75,.75,"#fffaf0");oval(0,-43,.75,.75,"#fffaf0");}
  else {line([[-5,-64],[0,-61],[5,-64]],shade,1.5);if(boy)shape("M4 -52L8 -52L8 -48L4 -48Z","#eaf2ef",null);else if(!r)for(let j=0;j<3;j++)line([[-5,-56+j*4],[6,-56+j*4]],"#63b0af",1.1);}
  if(!classic)line([[-8,-63],[-5,-41]],r?"#ccd9dd":"#d9b787",1.8);
  arm(1,false);
  f.translate(0,-69);f.scale(.84,.84);f.rotate(reduced?0:moving?.024*cycle:.027*Math.sin(t*.0018+r));f.translate(0,69);
  // the jaw is above the collar and eyes sit on a consistent eyeline.
  shape(girl?"M-11 -82Q-11 -92 1 -92Q13 -91 14 -81L12 -75Q8 -69 2 -69Q-7 -70 -10 -76Z":"M-10 -82Q-10 -92 1 -92Q13 -91 13 -81L11 -75Q7 -70 2 -69Q-5 -70 -9 -76Z",skin,ink,1.35);
  oval(-10,-78,2.3,3,skin,ink,.9);
  if(classic){oval(-2,-94,5.8,4,hair,ink,1.1);line([[-7,-94],[3,-93]],"#d8878d",1.1);}
  const cut=r?"M-11 -79Q-16 -88 -9 -93Q-2 -99 8 -94Q16 -92 14 -80L10 -85L8 -83L3 -89L1 -84L-3 -88L-8 -82Z":"M-11 -79Q-15 -88 -8 -93L-11 -93Q-4 -99 2 -96L1 -99Q10 -97 13 -92Q17 -88 13 -80L8 -87L6 -84L1 -90Q-3 -85 -7 -84L-7 -89Z";
  shape(cut,hair,ink,1.2);line([[-8,-91],[-3,-94],[2,-93]],light,1.05);line([[6,-94],[10,-91]],light,.9);
  if(girl&&!classic){line([[-9,-87],[-4,-89]],r?"#fffaf4":"#ef969f",1.5);line([[-8,-85],[-4,-87]],r?"#fffaf4":"#ef969f",1);}
  const blink=!reduced&&((t+700*r)%4600)<100;
  if(blink){line([[-4,-80],[-1,-80]],ink,1);line([[6,-80],[9,-80]],ink,1);}
  else{oval(-2.5,-80,1.15,girl?1.9:1.55,ink);oval(7.5,-80,1.1,girl?1.9:1.55,ink);if(girl){oval(-2.25,-80.6,.42,.5,"#fff");oval(7.75,-80.6,.42,.5,"#fff");}}
  if((boy&&!classic)||(!boy&&!girl&&r&&!classic)){shape("M-6 -83H1L1 -79Q-2 -77 -5 -79Z","#ffffff0d",ink,.85);shape("M4 -83H11L11 -79Q8 -77 5 -79Z","#ffffff0d",ink,.85);line([[1,-82],[4,-82]],ink,.8);}
  oval(-6,-75,1.8,.8,"#efaaa1");oval(10,-75,1.5,.75,"#efaaa1");line([[1,-73],[3.5,-72.5],[6,-73.5]],"#a86261",.9);
  f.restore();f.restore();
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
