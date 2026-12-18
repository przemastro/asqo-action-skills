async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function steps(d){
 if(d.approved!==true||typeof d.scenario!=='string')throw Error('Approved scenario required');
 const lines=d.scenario.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(lines.length!==4||!/^Scenario: .+/.test(lines[0]))throw Error('One atomic scenario required');
 const ids=lines.slice(1).map((line,i)=>{
  const prefix=['Given visible ','When click ','Then visible '][i];
  if(!line.startsWith(prefix)||!/^[a-zA-Z][\w-]{0,80}$/.test(line.slice(prefix.length)))throw Error('Use explicit visible, click and visible steps with concrete test IDs');
  return line.slice(prefix.length);
 });
 return {title:lines[0].slice(10),ids};
}

function evaluate(d){
 const {title,ids}=steps(d);
 const [given,when,then]=ids.map(id=>'page.getByTestId('+JSON.stringify(id)+')');
 const source=['async function scenario(page) {','  await '+given+'.waitFor({state:"visible"});','  await '+when+'.click();','  await '+then+'.waitFor({state:"visible"});','}'].join('\n');
 return {framework:'playwright',title,ids,source,reviewRequired:true};
}
