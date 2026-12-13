async function run(input,device){
 const report=await device('explore',input.packageName);
 if(!input.packageName||report.packageName!==input.packageName||report.status!=='completed'||!Array.isArray(report.screens)||!report.screens.length)throw Error('No completed map for selected application');
 return {packageName:report.packageName,runId:report.runId,build:report.build||null,coverage:report.coverage||{partial:true,reason:'Coverage unknown'},
  screens:report.screens.map((s,i)=>{
   const screen=s.screenNumber||i+1;
   return {screen,window:s.window,labels:[...new Set((s.nodes||[]).map(n=>n.text||n.description).filter(Boolean))],
    evidence:{runId:report.runId,screen,screenshotCaptured:Boolean(s.screenshot)}};
  }),steps:report.steps||[]};
}
