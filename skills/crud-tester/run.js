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
 let current=null;
 const issues=[];
 rows(d.operations).forEach(({op,version},i)=>{
  if(!['create','update','delete','read'].includes(op))throw Error('Invalid CRUD event');
  if(op==='read'){if(version!==current)issues.push(i+1);return}
  if((op==='create')!==(current===null)){issues.push(i+1);return}
  if(op!=='delete'&&!version)throw Error('Missing version');
  current=op==='delete'?null:version;
 });
 return {issues,current};
}
