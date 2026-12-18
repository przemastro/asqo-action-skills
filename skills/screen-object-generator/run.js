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

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function selectors(d){
 const controls=rows(d.controls);
 strings(controls.map(c=>c.name));
 strings(controls.map(c=>c.id));
 if(controls.some(c=>![c.name,c.id].every(x=>/^[a-zA-Z][\w-]{0,80}$/.test(x))||['constructor','prototype','then'].includes(c.name)))throw Error('Invalid selector mapping');
 return controls;
}

function evaluate(d){
 const controls=selectors(d);
 const fields=controls.map(c=>'    '+JSON.stringify(c.name)+': () => driver.$('+JSON.stringify('~'+c.id)+')');
 return {framework:'webdriverio',count:fields.length,source:'function screenObject(driver) {\n  return {\n'+fields.join(',\n')+'\n  };\n}',reviewRequired:true};
}
