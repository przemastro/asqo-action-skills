async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 const start=d.start??1;
 if(!Number.isSafeInteger(start)||start<0||!Number.isInteger(d.count)||d.count<1||d.count>500||!Number.isSafeInteger(start+d.count))throw Error('Invalid interval');
 return {rows:Array.from({length:d.count},(_,i)=>({id:start+i,name:'QA '+(start+i),email:'qa'+(start+i)+'@example.invalid'}))};
}
