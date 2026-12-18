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
 if(!d.start)throw Error('Missing path');
 const history=[d.start],issues=[];
 let i=0;
 rows(d.events).forEach((e,j)=>{
  if(!e.observed||['push','replace'].includes(e.op)&&!e.path)throw Error('Incomplete event');
  switch(e.op){
   case 'back':i=Math.max(0,i-1);break;
   case 'forward':i=Math.min(history.length-1,i+1);break;
   case 'push':history.splice(++i,Infinity,e.path);break;
   case 'replace':history[i]=e.path;break;
   case 'reload':break;
   default:throw Error('Unknown history operation');
  }
  if(history[i]!==e.observed)issues.push({step:j+1,expected:history[i]});
 });
 return {issues};
}
