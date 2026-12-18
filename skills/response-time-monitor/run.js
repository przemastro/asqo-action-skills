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
 const xs=values(d).sort((a,b)=>a-b),limit=number(d.limit);
 return {p50:xs[Math.ceil(xs.length/2)-1],p95:xs[Math.ceil(xs.length*0.95)-1],max:xs.at(-1),over:xs.filter(x=>x>limit).length};
}
