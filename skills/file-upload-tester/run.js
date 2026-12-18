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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 const types=strings(d.types),limit=number(d.maxBytes),mismatches=[];
 rows(d.uploads).forEach((x,i)=>{
  if(typeof x.accepted!=='boolean'||!x.type||!Number.isSafeInteger(x.bytes)||x.bytes<0)throw Error('Bad upload record');
  if((types.includes(x.type)&&x.bytes<=limit)!==x.accepted)mismatches.push(i+1);
 });
 return {mismatches};
 }
