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
 const issues=[],last=new Map();
 for(const {id,seq} of rows(d.events)){
  if(!id||!Number.isSafeInteger(seq))throw Error('Missing aggregate or sequence');
  const prev=last.get(id);
  if(prev!==undefined&&seq!==prev+1)issues.push({id,prev,seq,reason:seq===prev?'duplicate':seq<prev?'out-of-order':'gap'});
  last.set(id,Math.max(seq,prev??seq));
 }
 return {issues};
}
