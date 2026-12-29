import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('gherkin-to-appium · example and contract',async()=>{
 const manifest=JSON.parse(read('runtime.json'))
 assert.equal(manifest.id,'gherkin-to-appium')
 assert.deepEqual(manifest.capabilities,[])
 const out=await execute(sample)
 assert.ok(out.includes("await expect"),out)
 assert.equal(await execute(sample),out)
})
test('gherkin-to-appium · missing or inconsistent data',async()=>{
 for(const bad of [null,{},[],{"approved":false,"environment":"QA","platform":"Android","framework":"WebdriverIO","id":"QA-1","steps":[{"line":"Given Login","op":"visible","accessibilityId":"login"},{"line":"When Continue","op":"click","accessibilityId":"continue"},{"line":"Then Home","op":"visible","accessibilityId":"home"}]}])await assert.rejects(execute(bad))
})
test('generated test performs only approved steps on mock elements',async()=>{
 const code=await execute(sample),calls=[]
 await vm.runInNewContext(code,{
  it:(name,fn)=>{assert.equal(name,sample.id);return fn()},
  $:selector=>({selector,click:()=>calls.push('click '+selector)}),
  expect:node=>({toBeDisplayed:()=>calls.push('visible '+node.selector)})
 })
 assert.deepEqual(calls,['visible ~login','click ~continue','visible ~home'])
 for(const bad of [{environment:'PROD'},{steps:[]},{platform:'unknown'},{framework:'unknown'}])await assert.rejects(execute({...sample,...bad}))
})
