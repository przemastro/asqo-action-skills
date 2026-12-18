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
 const xs=values(d);
 if(xs.length<3)throw Error('Need at least three cycles');
 const center=(xs.length-1)/2;
 const slope=xs.reduce((a,x,i)=>a+(i-center)*x,0)/xs.reduce((a,x,i)=>a+(i-center)**2,0);
 return {slope,review:slope>number(d.limit)};
}
