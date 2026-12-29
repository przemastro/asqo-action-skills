// Local runner for reviewed pilot code only. No automatic downloads or writes.
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const [, ,name,file]=process.argv
if(!/^[a-z][a-z0-9-]+$/.test(name||''))throw Error('node pilot.mjs <skill> [input.json]')
const read=path=>readFileSync(new URL('./skills/'+name+'/'+path,import.meta.url),'utf8')
const m=JSON.parse(read('runtime.json'))
if(m.id!==name||m.runtime!=='isolated-js-v1'||m.input!=='asqo-json'||m.output!=='text'||JSON.stringify(m.capabilities)!=='[]')throw Error('Unsupported pilot contract')
const raw=file?readFileSync(file,'utf8'):read('example.json')
if(raw.length>100000)throw Error('Input too large')
const result=await vm.runInNewContext(read('run.js')+';run(JSON.parse(raw))',{raw},{timeout:2000,codeGeneration:{strings:false,wasm:false}})
if(typeof result!=='string')throw Error('Unexpected result')
console.log(result.replace(/[\x00-\x09\x0b-\x1f\x7f-\x9f]/g,''))
