async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 for(const f of [d.expected,d.actual]){
  if(!f.name||!f.type||!Number.isSafeInteger(f.size)||f.size<0||!/^[a-f0-9]{64}$/.test(f.sha256))throw Error('Incomplete file metadata');
 }
 return {mismatches:['name','size','type','sha256'].filter(k=>d.expected[k]!==d.actual[k])};
}
