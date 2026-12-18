async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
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
 const columns=strings(Object.keys(d.rules));
 if(columns.includes('id'))throw Error('Keep IDs stable');
 const source=rows(d.source).map(r=>{
  const out=new Map([['id',r.id]]);
  for(const key of columns){
   const value=r[key];
   if(typeof value!=='string')throw Error('Expected text');
   switch(d.rules[key]){
    case 'trim':out.set(key,value.trim());break;
    case 'uppercase':out.set(key,value.toUpperCase());break;
    case 'lowercase':out.set(key,value.toLowerCase());break;
    case 'identity':out.set(key,value);break;
    default:throw Error('Unsupported transform');
   }
  }
  return Object.fromEntries(out);
 });
 return reconcile({source,target:d.target,columns});
}
