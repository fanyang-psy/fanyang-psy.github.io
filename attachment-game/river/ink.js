/* v34.3 — Campus romance portraits. Preserve illustrated faces, harmonize the
   artwork with the lake-blue printed world using a restrained color treatment.
   Every costume uses the original high-resolution transparent character atlas. */
window.CampusInk=(()=>{
  let serial=0;
  const cells={
    modernMen:{file:"pair-v343",width:1536,height:1024,cols:2,rows:1},
    modernOthers:{file:"students",width:1122,height:1402,cols:2,rows:2},
    costumes:{file:"costumes",width:1277,height:1232,cols:4,rows:3}
  };
  function cell(gender,role,look){
    if(look===1){
      if(gender===1)return [cells.modernMen,role,0];
      return [cells.modernOthers,role,gender===0?0:1];
    }
    return [cells.costumes,role+(look===2?2:0),gender===1?0:gender===0?1:2];
  }
  function character(gender=1,role=0,look=1,mood=""){
    gender=[0,1,2].includes(+gender)?+gender:1;
    role=+role?1:0;
    look=[0,1,2].includes(+look)?+look:1;
    const [atlas,col,row]=cell(gender,role,look);
    const cw=atlas.width/atlas.cols,ch=atlas.height/atlas.rows;
    const insetX=atlas.file==="pair-v343"?4:3,insetY=atlas.file==="pair-v343"?4:3;
    const x=col*cw+insetX,y=row*ch+insetY,w=cw-2*insetX,h=ch-2*insetY;
    const id="campusPortrait"+(++serial);
    // Gentle screen-print palette: keep the natural face proportions and delicate
    // eyes. No destructive thresholding, heavy outlines, or blur.
    const tone=`<defs><filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".96"/><feComponentTransfer><feFuncR type="linear" slope="1.015" intercept=".005"/><feFuncG type="linear" slope="1.018" intercept=".008"/><feFuncB type="linear" slope="1.025" intercept=".012"/></feComponentTransfer></filter></defs>`;
    const lift=mood==="high"?-2:mood==="low"?2:0;
    const url="river/"+atlas.file+".webp?v="+(atlas.file==="pair-v343"?"34.3":"34");
    return tone+`<svg x="3" y="${4+lift}" width="314" height="406" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMax meet" overflow="hidden"><image href="${url}" width="${atlas.width}" height="${atlas.height}" filter="url(#${id})"/></svg>`;
  }
  function portrait(g,r,look=1,mood=""){
    return `<svg class="inkface campus-romance" data-look="${+look}" data-gender="${+g}" data-mood="${mood==="high"||mood==="low"?mood:""}" viewBox="0 0 320 410" aria-hidden="true">${character(g,r,look,mood)}</svg>`;
  }
  return {portrait,character};
})();
