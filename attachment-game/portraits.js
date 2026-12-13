/* V24: non-destructive expression rig for the six original transparent portraits.
   Landmarks are normalized to each original image, not to its CSS display box.
   Only the rendered copy is warped; the original stays available as a fallback. */
const PortraitMotion=(()=>{
  const rig={
    "0-0":{eyes:[[.463,.326],[.626,.284]],brows:[[.46,.286],[.62,.247]],mouth:[.596,.414],corners:[[.534,.423],[.660,.390]],face:[.57,.35]},
    "0-1":{eyes:[[.451,.391],[.617,.355]],brows:[[.445,.342],[.615,.306]],mouth:[.590,.511],corners:[[.504,.516],[.678,.481]],face:[.57,.41]},
    "1-0":{eyes:[[.388,.273],[.537,.240]],brows:[[.386,.230],[.534,.202]],mouth:[.503,.357],corners:[[.438,.368],[.571,.340]],face:[.48,.32]},
    "1-1":{eyes:[[.369,.344],[.525,.297]],brows:[[.363,.291],[.521,.247]],mouth:[.500,.459],corners:[[.424,.478],[.572,.425]],face:[.48,.36]},
    "2-0":{eyes:[[.385,.317],[.532,.274]],brows:[[.380,.271],[.531,.228]],mouth:[.510,.406],corners:[[.450,.423],[.586,.385]],face:[.48,.35]},
    "2-1":{eyes:[[.408,.332],[.562,.281]],brows:[[.406,.282],[.559,.232]],mouth:[.533,.432],corners:[[.466,.449],[.598,.400]],face:[.52,.34]}
  };
  // Values are art-direction parameters, not psychological measurements.
  // Legacy parameter positions 0 and 3 are unused: mouth geometry is protected.
  const moods={
    calm:[.003,0,.03,0,0,0],
    happy:[-.008,-.001,.14,.002,.10,-.003],
    shy:[-.003,.003,.18,0,.34,.014],
    worried:[.014,-.007,-.05,-.001,.02,-.006],
    sad:[.017,-.005,.14,-.002,0,.013],
    angry:[.016,.009,.12,-.001,.06,-.014],
    surprised:[.006,-.012,-.16,.006,.02,-.012],
    thinking:[.009,.002,.09,-.001,0,.014],
    tired:[.012,.005,.27,-.002,0,.018],
    gentle:[-.004,-.001,.10,0,.12,-.008],
    relieved:[-.005,-.003,.24,.001,.09,.002]
  };
  const cache=new Map(),sources=new Map(),reduced=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  function getSource(base){
    if(!sources.has(base))sources.set(base,new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=base;}));
    return sources.get(base);
  }
  const weight=(x,y,c,rx,ry)=>{const d=((x-c[0])/rx)**2+((y-c[1])/ry)**2;return d<1?(1-d)**2:0};
  async function variant(base,id,mood,blink=false){
    const key=[base,mood,blink].join("|");if(cache.has(key))return cache.get(key);
    const task=(async()=>{
      const p=rig[id];if(!p)return base;
      const im=await getSource(base),ratio=Math.min(1,720/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.round(im.naturalWidth*ratio),h=Math.round(im.naturalHeight*ratio);
      const cv=document.createElement("canvas");cv.width=w;cv.height=h;
      const ctx=cv.getContext("2d",{willReadFrequently:true});if(!ctx)return base;
      ctx.drawImage(im,0,0,w,h);const src=ctx.getImageData(0,0,w,h),out=ctx.createImageData(w,h),a=src.data,b=out.data;
      const [,brow,squint,,blush,torso]=moods[mood]||moods.calm;
      const squeeze=blink ? .54 : squint;
      const slope=(p.eyes[1][1]-p.eyes[0][1])/(p.eyes[1][0]-p.eyes[0][0]);
      // Preserve the entire lower face (including lips and chin) from the original artwork.
      const faceFloor=p.mouth[1]-.075;
      for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){
        const x=xx/w,y=yy/h,o=(yy*w+xx)*4;
        if(y<Math.min(p.brows[0][1],p.brows[1][1])-.045||y<.48&&(x<p.face[0]-.23||x>p.face[0]+.23)){b[o]=a[o];b[o+1]=a[o+1];b[o+2]=a[o+2];b[o+3]=a[o+3];continue;}
        if(y>=faceFloor&&x>=p.face[0]-.24&&x<=p.face[0]+.24){b[o]=a[o];b[o+1]=a[o+1];b[o+2]=a[o+2];b[o+3]=a[o+3];continue;}
        let sx=x,sy=y;
        // Very slight torso lean/settling, blended below the face.
        const lower=Math.max(0,Math.min(1,(y-.48)/.48));sx-=torso*lower*lower;
        for(let j=0;j<2;j++){
          const eye=p.eyes[j],ey=y-eye[1]-slope*(x-eye[0]),ex=x-eye[0];
          const e=(ex/.063)**2+(ey/.040)**2;
          if(e<1)sy+=ey*squeeze*2.1*(1-e)**2;
          const lift=mood==="angry"?brow*(j===0?.6:1):brow;
          sy-=lift*weight(x,y,p.brows[j],.065,.038);
          // Never move the mouth corners.
        }
        // No lip opening, stretching or mouth-corner deformation.
        const ix=sx*w,iy=sy*h;
        if(ix<0||iy<0||ix>=w-1||iy>=h-1)continue;
        const x0=Math.floor(ix),y0=Math.floor(iy),fx=ix-x0,fy=iy-y0,idx=(y0*w+x0)*4;
        // Alpha-aware bilinear sampling avoids dark fringes around the transparent art.
        const q0=idx,q1=idx+4,q2=idx+w*4,q3=q2+4;
        const aw0=(1-fx)*(1-fy)*a[q0+3],aw1=fx*(1-fy)*a[q1+3],aw2=(1-fx)*fy*a[q2+3],aw3=fx*fy*a[q3+3];
        let alpha=aw0+aw1+aw2+aw3,red=a[q0]*aw0+a[q1]*aw1+a[q2]*aw2+a[q3]*aw3,green=a[q0+1]*aw0+a[q1+1]*aw1+a[q2+1]*aw2+a[q3+1]*aw3,blue=a[q0+2]*aw0+a[q1+2]*aw1+a[q2+2]*aw2+a[q3+2]*aw3;
        if(alpha<.5)continue;
        red/=alpha;green/=alpha;blue/=alpha;
        if(blush>0){
          const c1=[p.eyes[0][0]-.008,p.eyes[0][1]+.060],c2=[p.eyes[1][0]+.012,p.eyes[1][1]+.061];
          const tint=blush*Math.max(weight(x,y,c1,.082,.042),weight(x,y,c2,.082,.042));
          red=red+(238-red)*tint;green=green+(117-green)*tint;blue=blue+(111-blue)*tint;
        }
        b[o]=red;b[o+1]=green;b[o+2]=blue;b[o+3]=alpha;
      }
      ctx.putImageData(out,0,0);return cv.toDataURL("image/png");
    })().catch(()=>base);
    cache.set(key,task);if(cache.size>90)cache.delete(cache.keys().next().value);
    return task;
  }
  function refresh(node,mood,pose="neutral",speaking=false){
    if(!node)return;
    const img=node.querySelector(".manga-sprite"),base=img?.dataset.base;if(!base)return;
    const id=img.dataset.rig;if(!rig[id])return;
    const state=[mood,pose,speaking].join(":");
    if(node.dataset.motionState===state)return;
    node.dataset.motionState=state;node.dataset.emotion=mood;node.dataset.pose=pose;node.dataset.speaking=speaking?"yes":"no";
    const token=String((Number(node.dataset.motionToken)||0)+1);node.dataset.motionToken=token;
    variant(base,id,mood).then(src=>{if(node.isConnected&&node.dataset.motionToken===token){img.src=src}});
    // Blink frames are generated on demand to avoid doubling work during scene changes.
  }
  // One scheduler for the currently mounted characters, never one timer per page.
  let lastBlink=0;setInterval(()=>{
    if(document.hidden||reduced()||Date.now()-lastBlink<3600)return;
    const nodes=[...document.querySelectorAll(".playing .manga-portrait[data-motion-state]")];if(!nodes.length)return;
    const n=nodes[Math.floor(Math.random()*nodes.length)],im=n.querySelector("img[data-base]");
    if(!im)return;lastBlink=Date.now();const token=n.dataset.motionToken,mood=n.dataset.emotion;
    variant(im.dataset.base,im.dataset.rig,mood,true).then(src=>{
      if(!n.isConnected||n.dataset.motionToken!==token)return;
      const original=im.src;im.src=src;
      setTimeout(()=>{if(n.isConnected&&n.dataset.motionToken===token)im.src=original},150);
    });
  },4200);
  return {refresh,moods:Object.keys(moods)};
})();
