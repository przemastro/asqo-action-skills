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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 const limit=number(d.limitMs),slow=[],failed=[];
 for(const r of rows(d.requests)){
  if(!r.id||!Number.isInteger(r.status)||r.status<0||r.status>599)throw Error('Invalid request record');
  if(!r.status||r.status>=400)failed.push(r.id);
  if(number(r.ms)>limit)slow.push(r.id);
 }
 return {failed,slow};
}
