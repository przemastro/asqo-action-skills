import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync as read} from 'node:fs';
const run=(id,...args)=>vm.runInNewContext(read(new URL('../skills/'+id+'/run.js',import.meta.url),'utf8')+';run(...args)',{args},{timeout:1000});
test('inspector preserves partial coverage and rejects target drift',async()=>{
 const report={packageName:'app',status:'completed',coverage:{partial:true},screens:[{nodes:[{text:'Cart'}]}]};
 const map=await run('app-inspector',{packageName:'app'},async()=>report);
 assert.equal(map.screens[0].labels[0],'Cart');assert.equal(map.coverage.partial,true);
 await assert.rejects(run('app-inspector',{packageName:'other'},async()=>report));
});
const scenario='Scenario: Search\nGiven app\nWhen find\nThen list';
const plan=scenario.split('\n').slice(1).map((step,i)=>({step,actions:[{op:i===1?'tap':'visible',label:step.split(' ')[1]}]}));
const device=async op=>op==='inspect'?['app','find','list'].map(text=>({text})):true;
test('runner checks ordered actions and rejects writes in Then',async()=>{
 const [row]=await run('android-scenario-runner',[scenario],device,[plan]);
 assert.equal(row.result,'Pass');
 const invalid=structuredClone(plan);invalid[2].actions[0].op='tap';
 await assert.rejects(run('android-scenario-runner',[scenario],device,[invalid]));
 await assert.rejects(run('android-scenario-runner',[scenario],device,[plan.slice(1)]));
});
test('a missing control cannot pass',async()=>{
 const [row]=await run('android-scenario-runner',[scenario],async()=>[],[plan]);
 assert.equal(row.result,'Fail');
});
test('extra, missing and empty plans never call the device',async()=>{
 let calls=0;
 for(const [input,plans] of [[[scenario],[plan,[]]],[[scenario],[]],[[],[]],[[scenario],null]]){
  await assert.rejects(run('android-scenario-runner',input,async()=>{calls++},plans),/one plan per scenario/);
 }
 assert.equal(calls,0);
});
