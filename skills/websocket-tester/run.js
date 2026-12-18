async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!Array.isArray(d.events)||!d.events.length)throw Error('Missing socket trace');
 const invalid=[];
 let open=false,sessions=0;
 d.events.forEach((op,i)=>{
  if(op==='open'&&!open){open=true;sessions++}
  else if(op==='close'&&open)open=false;
  else if(!open||!['send','receive'].includes(op))invalid.push(i+1);
 });
 return {sessions,invalid,open};
}
