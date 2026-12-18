async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function parity(d){
 const platforms=strings(d.platforms),tests=rows(d.tests);
 if(platforms.length<2)throw Error('Need multiple platforms');
 strings(tests.map(t=>t.id));
 const missing=[],divergent=[];
 for(const t of tests){
  const values=new Set();
  for(const p of platforms){
   if(!Object.hasOwn(t.results,p)||t.results[p]==null){missing.push({id:t.id,platform:p});continue}
   if(typeof t.results[p]!=='string')throw Error('Expected string outcome');
   values.add(t.results[p]);
  }
  if(values.size>1)divergent.push(t.id);
 }
 return {missing,divergent};
}

function evaluate(d){
 const diff=parity(d);
 return {...diff,commonFailures:d.tests.filter(t=>d.platforms.every(p=>t.results[p]==='Fail')).map(t=>t.id)};
}
