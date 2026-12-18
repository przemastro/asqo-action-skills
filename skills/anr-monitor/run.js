async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function logLines(d){
 if(typeof d.text!=='string'||!d.text.trim())throw Error('Expected log text');
 return d.text.split(/\r?\n/);
}

function evaluate(d){
 const anr=[],timeouts=[];
 logLines(d).forEach((s,i)=>{
  if(/\bANR in |am_anr\s*:/.test(s))anr.push(i+1);
  if(/Input dispatching timed out/i.test(s))timeouts.push(i+1);
 });
 return {anr,timeouts};
}
