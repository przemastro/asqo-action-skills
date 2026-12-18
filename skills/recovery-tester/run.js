async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function evaluate(d){
 const intervals=[];
 let start=null,last=-1;
 for(const e of rows(d.events)){
  if(number(e.ms)<last)throw Error('Out of order');
  last=e.ms;
  if(e.status==='down')start??=e.ms;
  else if(e.status==='ready'){if(start!==null)intervals.push(e.ms-start);start=null}
  else throw Error('Unsupported status');
 }
 return {intervals,pending:start!==null};
}
