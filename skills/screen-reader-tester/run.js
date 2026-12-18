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

function evaluate(d){
 const xs=rows(d.controls);
 strings(xs.map(x=>x.id));
 if(xs.some(x=>!x.expectedRole))throw Error('Missing expected role');
 return {missingName:xs.filter(x=>!x.name?.trim()).map(x=>x.id),roleMismatch:xs.filter(x=>x.role!==x.expectedRole).map(x=>x.id),manualCheck:true};
}
