// Precomputed public game URL. No responses are encoded.
const qr = [
  "111111100111001010100010001111111",
  "100000101011111011001100001000001",
  "101110101101010011111100101011101",
  "101110101110100100000110001011101",
  "101110100011110101100001001011101",
  "100000100001111010101110001000001",
  "111111101010101010101010101111111",
  "000000001100101000000000100000000",
  "100000101011111101000011111001110",
  "000110011100000100010111000011100",
  "100010100001100110100010010010110",
  "000110000110001000011010111111110",
  "011010110100011011101110101100010",
  "011100000001011010001001011100111",
  "010000111100011000010010011011010",
  "101111010001011100110000010101101",
  "010101111101011001010000010110001",
  "001100011101010111110101001001111",
  "101000111001110110010001110101101",
  "000111010000100111100101010011111",
  "110011110000010010011111000111000",
  "111111011110011011101111000110000",
  "100000100011001110101110010100110",
  "101001010110001000100010101111101",
  "110100111000111110010001111111000",
  "000000001011010100011010100010111",
  "111111100001110100101101101010110",
  "100000100011101110011001100011101",
  "101110100000001100100100111111000",
  "101110100011101010001011110111001",
  "101110100001000011001111110110011",
  "100000100011100110011001011111100",
  "111111101111110001011011110100010"
];

const ink='#242635', blue='#145aca', paper='#fffaef';
async function loadImage(id){
  const img=new Image();
  img.src='assets/'+id+'.webp';
  await img.decode();
  return img;
}
export async function makeCard({w,lang,fields,colors,winner,guide,summary,counts,top}){
  const [field,author]=await Promise.all([loadImage(winner),loadImage('yang')]);
  const canvas=document.createElement('canvas');
  canvas.width=1080;
  canvas.height=1566;
  const c=canvas.getContext('2d');
  const font = (size,weight=700) => {
    c.font=weight+' '+size+'px '+({zh:'"PingFang SC","Noto Sans CJK SC","Microsoft YaHei"',ja:'"Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Yu Gothic"',en:'"Avenir Next","Trebuchet MS",Arial,"DejaVu Sans","PingFang SC","Noto Sans CJK SC"'}[lang])+',Arial,sans-serif';
  };
  function rect(x,y,width,height,radius,bg,border=0) {
    const r=radius;
    c.beginPath(); c.moveTo(x+r,y);
    c.arcTo(x+width,y,x+width,y+height,r);
    c.arcTo(x+width,y+height,x,y+height,r);
    c.arcTo(x,y+height,x,y,r);c.arcTo(x,y,x+width,y,r);c.closePath();
    c.fillStyle=bg;c.fill();
    if(border){c.lineWidth=border;c.strokeStyle=ink;c.stroke()}
  }
  function text(str,x,y,size,max,color=ink,bold=700,align='left'){
    font(size,bold);
    while(c.measureText(str).width>max&&size>17)font(--size,bold);
    c.textBaseline='middle';c.textAlign=align;c.fillStyle=color;c.fillText(str,x,y,max);
  }
  function wrap(str,width,size){
    font(size,500);
    const tokens=lang==='en'?str.split(" ").map(v=>v+" "):Array.from(str);
    const lines=[];
    let line='';
    for(const token of tokens){
      if(line && c.measureText(line+token).width>width&&!/^[，。、「」？、]/u.test(token)){
        lines.push(line.trim());line='';
      }
      line+=token;
    }
    if(line.trim())lines.push(line.trim());
    return lines;
  }
  function star(x,y){
    c.beginPath();
    for(let i=0;i<10;i++){
      const angle=i*Math.PI/5-Math.PI/2,r=i%2?12:25;
      c.lineTo(x+r*Math.cos(angle),y+r*Math.sin(angle));
    }
    c.closePath(); c.fillStyle='#ffd24b';c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke();
  }
  c.fillStyle=paper;c.fillRect(0,0,canvas.width,canvas.height);
  rect(27,27,1026,canvas.height-54,36,paper,5);
  text(w.card,78,97,38,925,ink,800);
  c.strokeStyle=ink;c.lineWidth=2;c.setLineDash([9,10]);c.beginPath();c.moveTo(74,150);c.lineTo(1000,150);c.stroke();c.setLineDash([]);
  c.drawImage(field,64,182,282,282);
  rect(371,210,lang==='en'?338:502,58,8,'#ffd565');
  text(w.finding,390,240,31,lang==='en'?300:464);
  const title=guide[winner][0];
  const rowTitle= lang==='en'? title.split(' '):[title];
  rowTitle.forEach((line,i)=>text(line,371,rowTitle.length===1?360:331+i*74,lang==='en'?62:84,630,blue,900));
  let size=35, lines=wrap(summary,895,size);
  while(lines.length>4&&size>20){lines=wrap(summary,895,--size)}
  lines.forEach((line,i)=>text(line,82,570+(i-(lines.length-1)/2)*(size*1.45),size,920,ink,500));
  rect(74,696,938,484,26,ink);
  rect(68,689,938,484,26,'#fffefa',4);
  text(w.chart,108,750,38,710,ink,800);
  text(w.match,960,750,26,178,blue,700,'right');
  fields.forEach((id,j)=>{
    const y=822+j*57;
    const left=lang==='zh'?425:521,cell=(855-left)/10;
    if(id===winner)star(120,y);
    else rect(109,y-11,22,22,11,colors[id],3);
    text(guide[id][0],159,y,lang==='zh'?31:28,left-175,id===winner?blue:ink,id===winner?900:600);
    for(let i=0;i<10;i++) {
      const x=left+i*cell;
      rect(x,y-17,cell-4,34,5,counts[id]>i?colors[id]:'#efebe4',3);
      if(counts[id]>i)rect(x+3,y-10,cell*.45,4,2,'#fff6dab3');
    }
    text(counts[id]+' / 10',963,y,29,88,ink,800,'right');
  });
  text(top.length>1?w.bonus:w.tip,540,1218,24,918,'#605f63',500,'center');
  w.note.forEach((line,i)=>text(line,540,1274+i*37,27,920,'#494750',500,'center'));
  c.translate(0,96);
  c.save();c.beginPath();c.arc(149,1330,62,0,Math.PI*2);c.clip();c.drawImage(author,87,1268,124,124);c.restore();
  c.lineWidth=3;c.strokeStyle=ink;c.beginPath();c.arc(149,1330,62,0,Math.PI*2);c.stroke();
  text(w.author,235,1302,24,366,blue);
  text(w.name+'  ·  '+w.roman,235,1356,35,395,ink,800);
  text(w.scan,818,1323,22,181,ink,600,'right');
  const module=4;
  c.fillStyle='#fff';c.fillRect(834,1251,164,164);
  c.fillStyle='#12121e';
  qr.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')c.fillRect(850+x*module,1267+y*module,module,module)}));
  return canvas.toDataURL('image/png');
}
