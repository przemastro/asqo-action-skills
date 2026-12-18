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
 if(!d.runId)throw Error('Missing run');
 strings(rows(d.steps).map(x=>x.id));
 const refs=new Map(),missing=[];
 for(const s of d.steps){
  if(!Array.isArray(s.refs)||s.refs.some(v=>typeof v!=='string'||!v.trim()))throw Error('Expected evidence IDs');
  if(!s.refs.length)missing.push(s.id);
  for(const id of new Set(s.refs)){
   if(!refs.has(id))refs.set(id,[]);
   refs.get(id).push(s.id);
  }
 }
 return {runId:d.runId,refs:[...refs].map(([id,steps])=>({id,steps})),missing};
}
