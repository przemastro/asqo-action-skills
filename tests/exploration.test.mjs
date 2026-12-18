import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const code=readFileSync('skills/exploratory-tester/run.js','utf8');
const run=(input,device)=>runInNewContext(code+';run(input,device)',{input,device},{timeout:1000});
const input={packageName:'demo'};
const report={...input,status:'completed',runId:'t1',coverage:{partial:true},calls:['private'],
  screens:[{screenshot:'private',nodes:[{text:'Cart',id:'1',clickable:true,enabled:true},{password:true,text:'private'},{editable:true,text:'private'}]}]};
test('single scoped exploration retains coverage and excludes private fields',async()=>{
  let count=0;
  const r=await run(input,(op,target)=>{
    assert.equal(op,'explore');assert.equal(target,'demo');count++;return report;
  });
  assert.equal(count,1);
  assert.equal(r.screens[0].controls[0].label,'Cart');
  assert(r.screens[0].evidence.screenshotCaptured);
  assert(r.coverage.partial);
  assert.doesNotMatch(JSON.stringify(r),/private/);
});
test('missing target, target drift and interrupted exploration stop',async()=>{
  await assert.rejects(run({},()=>assert.fail()),/Select/);
  for(const override of [{packageName:'other'},{status:'running'},{screens:[]},{screens:[{packageName:'other'}]}])
    await assert.rejects(run(input,()=>({...report,...override})),/Incomplete|Target/);
});
