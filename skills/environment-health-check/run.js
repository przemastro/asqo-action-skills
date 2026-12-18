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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const required=strings(d.required),now=number(d.now),maxAge=number(d.maxAge);
 strings(rows(d.probes).map(x=>x.id));
 const missing=[],stale=[],failed=[];
 for(const id of required){
  const p=d.probes.find(x=>x.id===id);
  if(!p){missing.push(id);continue}
  if(number(p.at)>now||now-p.at>maxAge)stale.push(id);
  if(p.ok!==true)failed.push(id);
 }
 return {missing,stale,failed,ready:!missing.length&&!stale.length&&!failed.length};
}
