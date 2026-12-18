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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 const points=rows(d.operations).flatMap(x=>{
  if(number(x.start)>=number(x.end))throw Error('Invalid interval');
  return [[x.start,1],[x.end,-1]];
 }).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let peak=0,current=0;
 for(const [,delta] of points){current+=delta;peak=Math.max(peak,current)}
 return {peak};
}
