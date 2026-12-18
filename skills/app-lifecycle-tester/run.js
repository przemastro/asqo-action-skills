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
 let saved=null,cycles=0;
 const lost=[];
 for(const e of rows(d.events)){
  if(!e.digest)throw Error('Missing state digest');
  if(e.op==='background'&&saved===null)saved=e.digest;
  else if(e.op==='resume'&&saved!==null){cycles++;if(saved!==e.digest)lost.push(cycles);saved=null}
  else throw Error('Unmatched lifecycle event');
 }
 return {cycles,lost,pending:saved!==null};
}
