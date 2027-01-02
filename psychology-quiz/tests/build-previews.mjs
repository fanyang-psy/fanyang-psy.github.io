// Static social previews. Run in the quiz directory with @napi-rs/canvas,
// Open Sans and Noto Sans CJK installed. Nothing runs on a player's device.
import { createRequire } from 'node:module';
const { createCanvas, loadImage, Path2D } = createRequire(import.meta.url)('@napi-rs/canvas');
import { writeFile } from 'node:fs/promises';
import { words } from '../words.js';

const layouts = {
  ja: {
    font: 'Noto Sans CJK JP', size: [68, 78, 43], artWidth: 500,
    title: ['あなたにぴったりの', '心理学の分野', 'は？'],
    copy: ['気になる問いを選んで、', '6つの分野との相性をチェック。']
  },
  zh: {
    font: 'Noto Sans CJK SC', size: [77, 94, 44], artWidth: 541,
    title: ['测测你适合哪个', '心理学领域', '？'],
    copy: ['选出你最好奇的问题，', '看看哪个研究方向最吸引你。']
  },
  en: {
    font: 'Open Sans', size: [74, 60, 36], artWidth: 485,
    title: ['Which field of', 'psychology', ' fits you?'],
    copy: ['Choose what sparks your curiosity', 'across six fields of psychology.']
  }
};
const cover = await loadImage(new URL('../assets/cover.webp', import.meta.url).pathname);
for (const [lang, spec] of Object.entries(layouts)) {
  const w = words[lang];
  if (spec.title[0]+(lang==='en'?' ':'')+spec.title[1]+spec.title[2] !== w.title)
    throw new Error('Check title line breaks for ' + lang);
  const card = createCanvas(1200,630), c = card.getContext('2d');
  const ink='#242635', blue='#145aca', paper='#fdf7ea';
  c.fillStyle=paper; c.fillRect(0,0,1200,630);
  const artW=spec.artWidth, artH=artW*cover.height/cover.width;
  const artX=1178-artW;
  c.imageSmoothingQuality='high';
  c.drawImage(cover,artX,307-artH/2,artW,artH);
  const font=(size,weight)=>{ c.font=weight+' '+size+'px "'+spec.font+'", "Noto Sans CJK JP", sans-serif'; };
  function label(t,x,y,color=ink) {
    const width=c.measureText(t).width;
    c.fillStyle=color;
    c.fillText(t,x,y);
    if (x+width>artX+7) throw new Error('Text overlaps artwork: '+t+' ends at '+(x+width)+' vs '+artX);
    return width;
  }
  function icon(path, x, y) {
    c.save(); c.translate(x,y); c.scale(1.64,1.64);
    c.lineWidth=2.1;c.lineJoin='round';c.lineCap='round';c.strokeStyle=blue;
    c.stroke(new Path2D(path));c.restore();
  }
  icon('M3 15L2 5l13-2M7 8l14 1-1 12-14-1z',60,71);
  font(lang==='en'?29:34,700);
  const mid=114+label(lang==='en'?'10 scenes':w.scenes,114,105,blue)+38;
  c.fillStyle='#bfc1bd';c.fillRect(mid-3,76,3,29);
  icon('M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 6v6l4 2',mid+33,71);
  label(w.duration,mid+86,105,blue);
  const [a,b,d]=spec.size;
  font(a,lang==='en'?800:700);
  label(spec.title[0],54,218);
  font(b,lang==='en'?800:700);
  const width=c.measureText(spec.title[1]).width;
  const baseline=lang==='en'?306:327;
  c.save();c.translate(54,baseline-(lang==='en'?0:15));c.scale(width/300,1.12);
  c.fillStyle='#ffcc4b';c.fill(new Path2D('M3 11Q110 -1 281 5L299 8 284 10 294 15Q164 11 17 23L22 19 0 19 10 15Z'));c.restore();
  label(spec.title[1],54,baseline,blue);
  label(spec.title[2],54+width,baseline);
  font(d,lang==='en'?600:700);
  label(spec.copy[0],59,432,'#3b3d4c');
  label(spec.copy[1],59,495,'#3b3d4c');
  await writeFile(new URL('../assets/quiz-'+lang+'.jpg',import.meta.url),card.toBuffer('image/jpeg',94));
}
