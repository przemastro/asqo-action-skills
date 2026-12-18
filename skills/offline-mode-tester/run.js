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
 let offline=false,indicator=false,missingIndicator=0,periods=0;
 const unexpectedRequests=[];
 rows(d.events).forEach((e,i)=>{
  if(e.type==='offline'&&!offline){offline=true;indicator=false;periods++}
  else if(e.type==='online'&&offline){if(!indicator)missingIndicator++;offline=false}
  else if(e.type==='request'){if(offline)unexpectedRequests.push(i+1)}
  else if(e.type==='indicator'&&offline)indicator=true;
  else throw Error('Unexpected network event');
 });
 if(!periods)throw Error('No offline evidence');
 if(offline&&!indicator)missingIndicator++;
 return {periods,unexpectedRequests,missingIndicator};
}
