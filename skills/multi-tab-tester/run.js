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
 let barrier=null;
 const stale=[];
 for(const e of rows(d.events)){
  if(!Number.isSafeInteger(e.revision)||e.revision<0)throw Error('Invalid revision');
  if(e.op==='barrier'&&e.revision>=(barrier??0))barrier=e.revision;
  else if(e.op==='read'&&e.tab){
   if(barrier!==null&&e.revision<barrier)stale.push({tab:e.tab,expectedAtLeast:barrier,observed:e.revision});
  }else throw Error('Unsupported event');
 }
 if(barrier===null)throw Error('Missing synchronization point');
 return {stale};
}
