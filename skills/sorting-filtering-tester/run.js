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
 if(!['asc','desc'].includes(d.direction)||!d.sort||!d.filter)throw Error('Expected query');
 const misordered=[],outsideFilter=[];
 rows(d.rows).forEach((r,i,xs)=>{
  if(!Number.isFinite(r[d.sort]))throw Error('Expected numeric sort');
  if(i&&(r[d.sort]-xs[i-1][d.sort])*(d.direction==='asc'?1:-1)<0)misordered.push(i+1);
  if(Object.entries(d.filter).some(([k,v])=>!Object.hasOwn(r,k)||r[k]!==v))outsideFilter.push(i+1);
 });
 return {misordered,outsideFilter};
 }
