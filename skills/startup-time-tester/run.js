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

function groups(xs,key){
 const g=new Map();
 for(const x of rows(xs)){
  const k=key(x);
  if(!g.has(k))g.set(k,[]);
  g.get(k).push(x);
 }
 return [...g];
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 return {summary:groups(d.launches,x=>x.kind).map(([kind,xs])=>{
  if(!['cold','warm','hot'].includes(kind))throw Error('Invalid startup type');
  const limit=number(d.limits[kind]),times=xs.map(x=>number(x.ms));
  return {kind,average:times.reduce((a,b)=>a+b)/times.length,over:times.filter(t=>t>limit).length};
 })};
}
