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

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function evaluate(d){
 const xs=rows(d.readings);
 if(xs.length<2)throw Error('Need at least two readings');
 xs.forEach((x,i)=>{
  if(number(x.percent)>100||number(x.minute)<0||x.charging||i&&(x.minute<=xs[i-1].minute||x.percent>xs[i-1].percent))throw Error('Invalid discharge interval');
 });
 return {pointsPerHour:(xs[0].percent-xs.at(-1).percent)*60/(xs.at(-1).minute-xs[0].minute)};
}
