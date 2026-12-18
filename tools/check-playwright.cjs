// Optional smoke test. Use a trusted checkout, local Playwright and Chromium.
const { chromium } = require('playwright');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const assert = require('node:assert/strict');
const cases = require('../tests/qa-cases.json');
function generate(id, data = cases[id].sample) {
  const code = readFileSync('skills/' + id + '/run.js', 'utf8');
  return runInNewContext(code + ';run(data)', {data}, {timeout: 1000});
}
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(2500);
    await page.route('**/*', route => route.abort());
    await page.setContent('<button data-testid="open" onclick="document.querySelector(\'output\').hidden=false">Open</button><output hidden data-testid="result">Ready</output>');
    const object = await generate('page-object-generator');
    const pageObject = runInNewContext(object.source+';pageObject(page)',{page});
    assert.equal(await pageObject.cart.innerText(),'Open');
    assert.equal(await page.getByTestId('result').isVisible(), false);
    const test = await generate('gherkin-to-playwright');
    await runInNewContext(test.source + ';scenario(page)',{page});
    assert.equal(await page.getByTestId('result').isVisible(), true);
    const negative = await generate('gherkin-to-playwright',{approved:true,scenario:'Scenario: Missing\nGiven visible open\nWhen click open\nThen visible missing'});
    page.setDefaultTimeout(500);
    await assert.rejects(runInNewContext(negative.source+';scenario(page)',{page}),/Timeout/);
    console.log('Chromium passed: page object, click, visible result and negative assertion.');
  } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
