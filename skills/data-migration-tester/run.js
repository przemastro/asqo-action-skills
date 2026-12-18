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

function reconcile(d){
 const cols=strings(d.columns);
 function index(xs){
  if(!Array.isArray(xs))throw Error('Missing records');
  if(xs.length)strings(rows(xs).map(x=>x.id));
  return new Map(xs.map(x=>[x.id,x]));
 }
 const a=index(d.source),b=index(d.target),changed=[],missing=[],extra=[];
 for(const [id,r] of a){
  if(!b.has(id)){missing.push(id);continue}
  for(const key of cols){
   if([r[key],b.get(id)[key]].some(x=>x!==null&&typeof x==='object'))throw Error('Expected scalar columns');
   if(!Object.hasOwn(r,key)||!Object.hasOwn(b.get(id),key)||r[key]!==b.get(id)[key])changed.push({id,key});
  }
 }
 for(const id of b.keys())if(!a.has(id))extra.push(id);
 return {missing,extra,changed};
}

function evaluate(d){
 const columns=strings(Object.keys(d.mapping));
 const next=strings(Object.values(d.mapping));
 if(next.includes('id')||columns.includes('id'))throw Error('Keep id stable');
 const source=rows(d.source).map(r=>Object.fromEntries([['id',r.id],...columns.filter(k=>Object.hasOwn(r,k)).map(k=>[d.mapping[k],r[k]])]));
 return reconcile({source,target:d.target,columns:next});
}
