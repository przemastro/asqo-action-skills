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
 const allowed=new Set(),violations=[];
 rows(d.events).forEach(({op,category},i)=>{
  if(!category)throw Error('Missing category');
  if(op==='grant')allowed.add(category);
  else if(op==='revoke')allowed.delete(category);
  else if(op==='write'){if(!allowed.has(category))violations.push(i+1)}
  else throw Error('Unsupported event');
 });
 return {violations};
}
