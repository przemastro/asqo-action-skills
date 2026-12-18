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
 const fields=strings(d.fields),r=d.response;
 if(!r||!Object.hasOwn(r,'data')&&!Object.hasOwn(r,'errors'))throw Error('Expected GraphQL result');
 if(r.errors!==undefined&&(!Array.isArray(r.errors)||!r.errors.length||r.errors.some(e=>typeof e.message!=='string')))throw Error('Invalid errors');
 if(r.data!=null&&(typeof r.data!=='object'||Array.isArray(r.data)))throw Error('Invalid data');
 const errorCount=r.errors?.length??0;
 return {missing:fields.filter(k=>!Object.hasOwn(r.data??{},k)),nulls:fields.filter(k=>r.data?.[k]===null),errorCount,partial:!!r.data&&errorCount>0};
}
