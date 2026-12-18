async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function sensitive(s){
 const kinds=[];
 if(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(s))kinds.push('email');
 if(/\b(?:password|passwd|api[_-]?key|token|authorization|hasło)\b["']?\s*[:=]\s*\S/i.test(s))kinds.push('credential field');
 if(/\b(?:\d[ -]?){13,19}\b/.test(s))kinds.push('long number');
 return kinds;
}

function logLines(d){
 if(typeof d.text!=='string'||!d.text.trim())throw Error('Expected log text');
 return d.text.split(/\r?\n/);
}

function evaluate(d){
 const terms=strings(d.privateStrings);
 let removed=0;
 const draft=logLines(d).map(s=>{
  if(sensitive(s).length||terms.some(t=>s.includes(t))){removed++;return '[redacted]'}
  return s;
 }).join('\n');
 return {draft,removed,reviewRequired:true};
}
