'use strict';
// Static fixture preflight does not execute the browser model.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),catalog=require('../catalog.json'),old=fs.readFileSync(path.join(__dirname,'test-components.cjs'),'utf8');
let n=0;
for(const c of catalog.components){
 const folder=path.join(root,c.slug),read=p=>JSON.parse(fs.readFileSync(path.join(folder,p),'utf8'));
 const controls=read(c.contracts).controls,fixture=read(c.exampleScenario),outputs=read('contracts/outputs.json').outputs;
 const source=fs.readFileSync(path.join(folder,c.script),'utf8');
 const baseline=read('tests/fixtures/initial-state.json');
 assert.deepEqual(baseline.controlDefaults,Object.fromEntries(controls.map(x=>[x.id,x.attributes])));
 assert.ok(fixture.expected.text.trim());
 assert.ok([...controls,...outputs].some(x=>'#'+x.id===fixture.expected.selector.split(' ')[0]));
 for(const a of fixture.actions){
  if(a.kind==='named'){
   assert.ok(old.includes(a.selector),c.slug+': named fixture target not covered by existing test declaration');
  }else {
   const el=controls.find(x=>'#'+x.id===a.selector);
   assert.ok(el,c.slug+': missing native fixture input '+a.selector);
   if(a.kind==='value'){
    assert.notEqual(el.attributes.type,'checkbox','Checkbox state requires native click');
    if(el.options) assert.ok(el.options.some(o=>o.value===a.value),c.slug+': invalid option '+a.value);
    if(el.attributes.type==='range'||el.attributes.type==='number'){
     const v=Number(a.value);assert.ok(Number.isFinite(v));
     if(el.attributes.min!==undefined)assert.ok(v>=Number(el.attributes.min));
     if(el.attributes.max!==undefined)assert.ok(v<=Number(el.attributes.max));
    }
   }else assert.equal(a.kind,'click');
   assert.ok(source.includes(a.selector)||source.includes(a.selector.slice(1)),c.slug+': missing target in source');
  }
  n++;
 }
}
console.log(n+' fixture actions statically cross-checked against existing source/tests and native control contracts.');
