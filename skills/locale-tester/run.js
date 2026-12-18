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
 const mismatches=[];
 rows(d.examples).forEach(({locale,value,expected,options},index)=>{
  if(typeof locale!=='string'||!Number.isFinite(value)||typeof expected!=='string'||!Intl.NumberFormat.supportedLocalesOf(locale).length)throw Error('Unsupported numeric example');
  const actual=new Intl.NumberFormat(locale,options).format(value);
  if(actual!==expected)mismatches.push({index,actual});
 });
 return {mismatches};
}
