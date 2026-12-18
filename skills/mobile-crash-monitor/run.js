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
 const markers=[];
 logLines(d).forEach((line,i)=>{
  if(/FATAL EXCEPTION:/.test(line))markers.push({line:i+1,type:'runtime'});
  if(/Fatal signal \d+/.test(line))markers.push({line:i+1,type:'native'});
 });
 return {markers};
}
