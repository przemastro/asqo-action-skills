async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function values(d){
 if(!Array.isArray(d.samples)||!d.samples.length)throw Error('Expected samples');
 return d.samples.map(number);
}

function evaluate(d){
 const xs=values(d),limit=number(d.limit);
 if(limit>100||xs.some(x=>x>100))throw Error('Expected percentages');
 let current=0,longest=0;
 for(const n of xs){current=n>limit?current+1:0;longest=Math.max(longest,current)}
 return {peak:Math.max(...xs),average:xs.reduce((a,b)=>a+b)/xs.length,longest};
}
