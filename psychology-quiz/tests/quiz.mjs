// Run with Node 22.7+ from this folder or the repository root.
import assert from 'node:assert/strict';
import {blocks, fields, leading, describe, deviceLanguage, scenes, guide, methodOrder} from '../quiz.js';
import {words} from '../words.js';

assert.deepEqual(fields,[...'CDSPLE']);
assert.equal(blocks.length,10);
for (const block of blocks) assert.equal(new Set(block).size,3);
for (const id of fields) {
  const group=blocks.filter(b=>b.includes(id));
  assert.equal(group.length,5);
  for(const f of fields.filter(f=>f!==id))assert.equal(group.filter(b=>b.includes(f)).length,2);
  for(const i of [0,1,2])assert.ok([1,2].includes(group.filter(b=>b[i]===id).length));
  const methods=Object.keys(methodOrder).filter(i=>blocks[i].includes(id))
    .map(i=>methodOrder[i][blocks[i].indexOf(id)]);
  assert.equal(new Set(methods).size,2);
}
for(const [input,expected] of [[['zh-CN'],'zh'],[['zh-Hant-TW'],'zh'],[['ja-JP'],'ja'],[['de','en-GB'],'en'],[['fr','ja'],'ja'],[[],'en']]){
  assert.equal(deviceLanguage(input),expected);
}
for (const lang of ['zh','ja','en']) {
  assert.deepEqual(Object.keys(words[lang]).sort(),Object.keys(words.zh).sort());
  assert.equal(scenes[lang].length,10);
  for(const scene of scenes[lang]) assert.ok(scene.length===4&&scene.every(Boolean));
  for(const id of fields) assert.ok(guide[lang][id].length===4&&guide[lang][id].every(Boolean));
}
const leaders=Object.fromEntries(fields.map(id=>[id,0]));
const ties={};
for(let path=0;path<3**10;path++){
  const choices=blocks.map((b,i)=>b[Math.floor(path/3**i)%3]);
  const {counts,top,max}=leading(choices);
  assert.ok(max>=2&&max<=5);
  assert.equal(Object.values(counts).reduce((x,y)=>x+y,0),10);
  for(const id of fields){
    assert.equal(counts[id],choices.filter(k=>id===k).length);
    assert.equal(top.includes(id),counts[id]===max);
    if(top.includes(id)){
      if (top.length===1) leaders[id]++;
      for (const lang of ['zh','ja','en']){
        const text=describe(lang,id,choices);
        assert.ok(text.length>20&&!/undefined|null/.test(text));
      }
    }
  }
  ties[top.length]=(ties[top.length]||0)+1;
}
assert.equal(new Set(Object.values(leaders)).size,1);
assert.ok(leaders.C>0);
console.log('All 59,049 response patterns passed.',{leaders,ties});
