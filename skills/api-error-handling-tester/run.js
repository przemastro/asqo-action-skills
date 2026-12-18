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
 const violations=[];
 rows(d.errors).forEach((e,i)=>{
  if(!Number.isInteger(e.expectedStatus)||e.expectedStatus<400||e.expectedStatus>599||!e.expectedCode)throw Error('Missing oracle');
  const fields=[];
  if(e.expectedStatus!==e.status)fields.push('status');
  if(e.expectedCode!==e.body?.code)fields.push('code');
  if(typeof e.body?.message!=='string'||!e.body.message.trim())fields.push('message');
  if(fields.length)violations.push({index:i,fields});
 });
 return {violations};
}
