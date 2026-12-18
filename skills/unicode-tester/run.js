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
 return {checks:rows(d.pairs).map(({actual,expected})=>{
  if(typeof actual!=='string'||typeof expected!=='string')throw Error('Expected strings');
  return {exact:actual===expected,canonical:actual.normalize('NFC')===expected.normalize('NFC'),points:[...actual].length,units:actual.length,replacement:actual.includes('\uFFFD')};
 })};
}
