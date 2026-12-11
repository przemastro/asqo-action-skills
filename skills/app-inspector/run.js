async function run(input, device) {
 const report = await device('explore', input.packageName);
 if (report.packageName !== input.packageName || report.status !== 'completed' || !report.screens?.length) throw Error('No completed map for selected application');
 return {packageName: report.packageName, runId: report.runId, screens: report.screens.map(s => ({
  screen: s.screenNumber, window: s.window, labels: (s.nodes || []).map(n => n.text || n.description).filter(Boolean),
  evidence: {runId: report.runId, screen: s.screenNumber, screenshotCaptured: Boolean(s.screenshot)}
 })), steps: report.steps || []};
}
