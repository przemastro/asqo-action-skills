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

function evaluate(d){
 const xs=rows(d.responses);
 strings(xs.map(x=>x.path));
 return {mappings:xs.map(x=>{
  if(!/^\/[a-zA-Z0-9_/-]*$/.test(x.path)||!Number.isInteger(x.status)||x.status<200||x.status>599||!Object.hasOwn(x,'body'))throw Error('Invalid mapping');
  return {request:{method:'GET',urlPath:x.path},response:{status:x.status,headers:{'Content-Type':'application/json'},jsonBody:x.body}};
 })};
}
