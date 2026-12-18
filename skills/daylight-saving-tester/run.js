async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function clock(instant,zone){
 if(typeof zone!=='string'||!zone||typeof instant!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(instant))throw Error('UTC instant with seconds required');
 const date=new Date(instant);
 if(date.toISOString().replace('.000Z','Z')!==instant)throw Error('Invalid UTC instant');
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
 const p=Object.fromEntries(fmt.formatToParts(date).map(x=>[x.type,x.value]));
 const local=p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute+':'+p.second;
 return {local,offsetMinutes:(Date.parse(local+'Z')-date.getTime())/60000};
}

function evaluate(d){
 const before=clock(d.before,d.zone),after=clock(d.after,d.zone);
 if(d.before>=d.after)throw Error('Out of order');
 return {before,after,shiftMinutes:after.offsetMinutes-before.offsetMinutes};
}
