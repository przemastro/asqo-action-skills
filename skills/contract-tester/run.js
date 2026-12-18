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
 return {results:rows(d.exchanges).map((x,i)=>{
  if(![x.status,x.expectedStatus].every(n=>Number.isInteger(n)&&n>=100&&n<=599)||!x.expected||typeof x.expected!=='object')throw Error('Invalid exchange');
  const mismatches=Object.keys(x.expected).filter(k=>!x.body||!Object.hasOwn(x.body,k)||x.body[k]!==x.expected[k]);
  return {index:i,statusMatch:x.status===x.expectedStatus,mismatches};
 })};
}
