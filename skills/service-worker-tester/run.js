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
 const expected=strings(Object.keys(d.expected));
 if(!Array.isArray(d.caches)||!Array.isArray(d.obsolete))throw Error('Missing cache evidence');
 return {stale:expected.filter(k=>!Object.hasOwn(d.actual,k)||d.actual[k]!==d.expected[k]),obsolete:d.caches.filter(k=>d.obsolete.includes(k))};
}
