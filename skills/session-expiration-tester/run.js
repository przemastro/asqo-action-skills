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
 const end=number(d.expires),lateAccess=[],earlyDenial=[];
 for(const p of rows(d.probes)){
  if(typeof p.allowed!=='boolean')throw Error('Missing verdict');
  if(number(p.at)>=end){if(p.allowed)lateAccess.push(p.at)}
  else if(!p.allowed)earlyDenial.push(p.at);
 }
 return {lateAccess,earlyDenial};
}
