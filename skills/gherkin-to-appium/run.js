async function run(input){
 function check(ok){if(!ok)throw Error('Sprawdź dane wejściowe według example.json')}
 function str(v){check(typeof v==='string'&&v.trim()&&v.length<=500&&!/[\r\n]/.test(v));return v.trim()}
 function num(v){check(Number.isFinite(v)&&v>=0&&v<=1e12);return v}
 function list(v){check(Array.isArray(v)&&v.length>0&&v.length<=1000);return v}
 function unique(v){check(new Set(v).size===v.length);return v}
 function date(v){check(/^\d{4}-\d{2}-\d{2}$/.test(str(v))&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v);return v}
 function lines(v){return v.join('\n')}
 check(input&&typeof input==='object'&&!Array.isArray(input)&&JSON.stringify(input).length<=60000)
 const compute=x=>{
 check(x.approved===true&&x.environment==='QA'&&['Android','iOS'].includes(x.platform)&&x.framework==='WebdriverIO')
 const steps=list(x.steps)
 check(steps.length===3&&/^[-A-Za-z0-9_]+$/.test(str(x.id)))
 const body=steps.map((s,i)=>{
  check(str(s.line).startsWith(['Given ','When ','Then '][i])&&s.op===(i===1?'click':'visible'))
  check(/^[-A-Za-z0-9_. ]+$/.test(str(s.accessibilityId)))
  const locator='$('+JSON.stringify('~'+s.accessibilityId)+')'
  return '  // '+s.line.replace(/[\u2028\u2029]/g,' ')+'\n  '+(i===1?'await '+locator+'.click()':'await expect('+locator+').toBeDisplayed()')
 })
 return lines(['// QA · '+x.platform+' · WebdriverIO · review before use','it('+JSON.stringify(x.id)+', async () => {',...body,'})'])
}
 const out=compute(input)
 check(typeof out==='string'&&out.length>0&&out.length<=60000)
 return out
}
