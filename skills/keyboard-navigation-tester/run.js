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

function evaluate(d){
 const expected=strings(d.expected);
 if(!Array.isArray(d.actual))throw Error('Missing trace');
 const index=expected.findIndex((x,i)=>d.actual[i]!==x);
 return {firstDifference:index>=0?index:expected.length===d.actual.length?null:expected.length,missing:expected.filter(x=>!d.actual.includes(x))};
}
