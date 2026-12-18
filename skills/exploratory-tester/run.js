async function run(input,device) {
  const pkg=input?.packageName;
  if(typeof pkg!=='string'||!pkg.trim()) throw Error('Select an application');
  const r=await device('explore',pkg);
  if(r?.packageName!==pkg||r.status!=='completed'||!Array.isArray(r.screens)||!r.screens.length)
    throw Error('Incomplete exploration or target changed');
  const label=n=>String(n.text||n.description||'').trim();
  const screens=r.screens.map((s,i)=>{
    if(s.packageName && s.packageName!==pkg) throw Error('Target changed');
    const nodes=s.nodes.filter(n=>!n.editable&&!n.password&&label(n));
    const screen=s.screenNumber??i+1;
    const controls=nodes.filter(n=>n.enabled&&n.clickable).map(n=>({id:n.id,label:label(n)}));
    return {screen,window:s.window,labels:[...new Set(nodes.map(label))],controls,
      evidence:{runId:r.runId,screen,screenshotCaptured:!!s.screenshot}};
  });
  const steps=(r.steps||[]).map(({screen,action,label})=>({screen,action,label}));
  const coverage=r.coverage||{partial:true,reason:'Unknown coverage'};
  return {packageName:pkg,runId:r.runId,build:r.build??null,coverage,screens,steps,
    summary:{observations:screens.length,taps:steps.filter(s=>/^tap /.test(s.action)).length,
      reobservations:steps.filter(s=>s.action==='reobserve').length}};
}
