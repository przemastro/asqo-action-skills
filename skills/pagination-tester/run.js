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
 if(!Number.isInteger(d.total)||d.total<0)throw Error('Missing total');
 const seen=new Set(),duplicates=[],outOfOrder=[];
 rows(d.pages).forEach((page,i)=>{
  if(page.number!==i+1)outOfOrder.push(i+1);
  if(!Array.isArray(page.ids))throw Error('Missing IDs');
  for(const id of page.ids){
   if(typeof id!=='string'||!id)throw Error('Bad ID');
   if(seen.has(id))duplicates.push(id);seen.add(id);
  }
 });
 return {duplicates,outOfOrder,shortfall:d.total-seen.size};
}
