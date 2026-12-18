async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 const s=d.schema,v=d.value;
 if(!s||s.type!=='object'||!v||typeof v!=='object'||Array.isArray(v)||Object.keys(s).some(k=>!['properties','type','required','additionalProperties'].includes(k)))throw Error('Unsupported schema or instance');
 if(!s.properties||Array.isArray(s.properties)||typeof s.properties!=='object'||s.additionalProperties!==undefined&&typeof s.additionalProperties!=='boolean'||s.required!==undefined&&!Array.isArray(s.required))throw Error('Unsupported schema');
 const errors=[];
 for(const key of s.required??[])if(!Object.hasOwn(v,key))errors.push({key,reason:'required'});
 for(const [key,r] of Object.entries(s.properties)){
  if(Object.keys(r).length!==1||!['string','number','integer','boolean','null'].includes(r.type))throw Error('Unsupported property');
  if(!Object.hasOwn(v,key))continue;
  const x=v[key];
  if(!(r.type==='integer'?Number.isInteger(x):r.type==='null'?x===null:typeof x===r.type))errors.push({key,reason:'type'});
 }
 if(s.additionalProperties===false)for(const key of Object.keys(v))if(!Object.hasOwn(s.properties,key))errors.push({key,reason:'unexpected'});
 return {errors};
}
