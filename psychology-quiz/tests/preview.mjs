import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {words} from '../words.js';
const base = 'https://fanyang-psy.github.io/psychology-quiz/';
for (const file of ['zh.html','ja.html','en.html','index.html','play.html']) {
  const lang = file === 'index.html' || file === 'play.html' ? 'zh' : file.slice(0,2);
  const url = base+(file === 'index.html' ? '' : file), w = words[lang];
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
  assert.equal(tags['twitter:card'],'summary');
  assert.ok(w.shareTitle.startsWith(w.title) && w.shareTitle.includes('3'));
  assert.ok(w.shareTitle.length <= 70 && w.preview.length > 0 && w.preview.length <= 200);
  for (const key of ['og:','twitter:']) {
    assert.equal(tags[key+'title'],key === 'twitter:' ? w.shareTitle : w.title);
    assert.equal(tags[key+'description'],w.preview);
    assert.equal(tags[key+'image'],base+'assets/cover.webp');
    assert.equal(tags[key+'image:alt'],w.coverAlt);
  }
  console.log(file, tags['twitter:title']);
}
