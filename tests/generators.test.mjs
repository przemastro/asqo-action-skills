import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const cases=JSON.parse(readFileSync('tests/qa-cases.json'));
const generate=(id,input=cases[id].sample)=>runInNewContext(readFileSync('skills/'+id+'/run.js','utf8')+';run(input)',{input},{timeout:1000});
test('generated Playwright actions wait for a real state change in the test double',async()=>{
 const code=await generate('gherkin-to-playwright');
 const factory=await generate('page-object-generator');
 let clicked=false;
 const page={getByTestId:id=>({
  id,
  async waitFor({state}){
   assert.equal(state,'visible');
   if(id!=='open'&&!(clicked&&id==='result'))throw Error('Missing target');
  },
  async click(){assert.equal(id,'open');clicked=true}
 })};
 assert.equal(runInNewContext(factory.source+';pageObject(page).cart.id',{page}),'open');
 await runInNewContext(code.source+';scenario(page)',{page});
 assert(clicked);
 const bad=await generate('gherkin-to-playwright',{approved:true,scenario:'Scenario: Missing\nGiven visible open\nWhen click open\nThen visible missing'});
 await assert.rejects(runInNewContext(bad.source+';scenario(page)',{page}),/Missing target/);
});
test('Cypress emits assertions on either side of the click',async()=>{
 const code=await generate('gherkin-to-cypress');
 const calls=[];
 const cy={get:id=>({should:name=>calls.push([id,name]),click:()=>calls.push([id,'click'])})};
 runInNewContext(code.source,{cy});
 assert.deepEqual(calls,[['[data-testid="open"]','be.visible'],['[data-testid="open"]','click'],['[data-testid="result"]','be.visible']]);
});
test('screen objects defer element lookup to the driver',async()=>{
 const code=await generate('screen-object-generator');
 const driver={$:id=>id};
 assert.equal(runInNewContext(code.source+';screenObject(driver).cart()',{driver}),'~open');
});
for(const id of ['gherkin-to-cypress','gherkin-to-playwright']){
 test(id+' rejects edits outside the supported language',async()=>{
  for(const suffix of ['\nAnd another assertion','"; extra()', '\nScenario: Second']){
   await assert.rejects(generate(id,{approved:true,scenario:cases[id].sample.scenario+suffix}));
  }
 });
}
