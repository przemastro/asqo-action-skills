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
 const result={broken:[],redirected:[],restricted:[],review:[],healthy:[]};
 for(const r of rows(d.links)){
  const s=r.status;
  if(!r.id||!Number.isInteger(s)||s<0||s>599)throw Error('Invalid response');
  const key=[404,410].includes(s)?'broken':[401,403].includes(s)?'restricted':s>=300&&s<400?'redirected':s>=200&&s<300?'healthy':'review';
  result[key].push(r.id);
 }
 return result;
}
