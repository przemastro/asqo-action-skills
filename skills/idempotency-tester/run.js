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
 const xs=rows(d.attempts);
 if(xs.length<2||xs.some(x=>!x.request||x.request!==xs[0].request||!x.effect||!x.digest))throw Error('Need comparable retries');
 const effects=new Set(xs.map(x=>x.effect)).size,states=new Set(xs.map(x=>x.digest)).size;
 return {stable:effects===1&&states===1,effects,states};
}
