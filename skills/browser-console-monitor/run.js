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
 const errors=[],warnings=[];
 rows(d.entries).forEach((e,i)=>{
  if(!e.level)throw Error('Missing level');
  if(['error','pageerror'].includes(e.level))errors.push(i+1);
  if(['warn','warning'].includes(e.level))warnings.push(i+1);
 });
 return {errors,warnings};
}
