async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(typeof d.expected!=='string'||!d.expected.trim())throw Error('Missing expected package');
 const blockers=[];
 if(d.connected!==true)blockers.push('connection');
 if(d.unlocked!==true)blockers.push('lock');
 if(d.foreground!==d.expected)blockers.push('target');
 return {blockers,ready:blockers.length===0};
}
