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

function evaluate(d){
 const routes=new Map();
 for(const r of rows(d.responses)){
  const key=r.method+' '+r.path;
  if(!['GET','POST','PUT','PATCH','DELETE'].includes(r.method)||!r.path?.startsWith('/')||!Number.isInteger(r.status)||r.status<100||r.status>599||routes.has(key))throw Error('Invalid or duplicate route');
  routes.set(key,{status:r.status,body:r.body});
 }
 return {routes:Object.fromEntries(routes)};
}
