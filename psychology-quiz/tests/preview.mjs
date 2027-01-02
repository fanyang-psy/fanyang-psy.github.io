import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {words} from '../words.js';
const base = 'https://fanyang-psy.github.io/psychology-quiz/';
for (const file of ['zh.html','ja.html','en.html','play-zh.html','play-ja.html','play-en.html','index.html','play.html']) {
  const localized = file.match(/^(?:play-)?(zh|ja|en)\.html$/)?.[1];
  const lang = localized || 'zh', w = words[lang];
  const url = base+(localized ? 'play-'+lang+'.html' : file === 'index.html' ? '' : file);
  const image = 'assets/quiz-'+lang+'.jpg';
  const html = await readFile(new URL('../'+file,import.meta.url),'utf8');
  const head = html.split('</head>')[0];
  assert.ok(head.includes('<html lang="'+w.lang+'">'));
  assert.ok(head.includes('<title>'+w.title+'</title>'));
  assert.ok(head.includes('<link rel="canonical" href="'+url+'">'));
  assert.doesNotMatch(head,/Fan Yang|楊 帆|杨帆|Ph\.D\.|twitter:creator/i);
  const tags = {};
  for (const [,name,value] of head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]+)"/g)) {
    assert.ok(!(name in tags), 'Duplicate tag '+name);
    tags[name]=value;
  }
  assert.equal(tags['og:url'],url);
  assert.equal(tags['og:locale'], w.ogLocale);
  assert.equal(tags['twitter:card'],'summary_large_image');
  assert.equal(tags['og:image:type'],'image/jpeg');
  assert.equal(tags['og:image:width'],'1200');
  assert.equal(tags['og:image:height'],'630');
  assert.ok(w.coverAlt.startsWith(w.title));
  const jpg = await readFile(new URL('../'+image,import.meta.url));
  assert.ok(jpg.length < 5000000 && jpg.readUInt16BE(0) === 0xffd8);
  assert.ok(head.includes('href="assets/cover.webp"'), 'Keep in-game cover preload');
  assert.ok(w.shareTitle.startsWith(w.title) && w.shareTitle.includes('3'));
  assert.ok(w.shareTitle.length <= 70 && w.preview.length > 0 && w.preview.length <= 200);
  for (const key of ['og:','twitter:']) {
    assert.equal(tags[key+'title'],key === 'twitter:' ? w.shareTitle : w.title);
    assert.equal(tags[key+'description'],w.preview);
    assert.equal(tags[key+'image'],base+image);
    assert.equal(tags[key+'image:alt'],w.coverAlt);
  }
  console.log(file, tags['twitter:title']);
}
