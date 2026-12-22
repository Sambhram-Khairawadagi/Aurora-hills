// Run with Playwright and Chromium installed: node scripts/enquiry-browser.test.cjs
// Only static GET requests reach the site. Lead delivery and ad requests stay isolated.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const origin = process.env.TEST_ORIGIN || 'https://www.theaurorahills.com';

async function checkForm(browser, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: width < 600,
    serviceWorkers: 'block',
  });
  const attempts = [];
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(10000);
  await page.route('**/*', route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    if (request.method() === 'POST' && url.pathname === '/api/leads') {
      attempts.push(request.postDataJSON());
      return route.fulfill(attempts.length === 1
        ? { status: 503, json: { success: false, error: 'Test delivery error' } }
        : { status: 200, json: { success: true, lead_id: 'mock-audit' } });
    }
    if (request.method() !== 'GET' || url.pathname.startsWith('/api/')) return route.abort();
    return route.continue();
  });

  await page.goto(origin + '/?utm_source=google&utm_medium=cpc&utm_campaign=form_test&gclid=mock-click',
    { timeout: 30000 });
  const form = page.locator('form:visible').filter({ has: page.locator('input[name=phone]') }).first();
  const phone = form.locator('input[name=phone]');
  const submit = form.locator('button[type=submit]');
  await submit.waitFor();
  assert.deepEqual(await form.locator('input, select, textarea').evaluateAll(fields => fields.map(field => field.name)), ['name', 'phone']);
  assert.ok(await page.locator('body').evaluate(body => body.scrollWidth <= window.innerWidth), 'Horizontal overflow');
  const bounds = await submit.boundingBox();
  assert.ok(bounds && bounds.y >= 0 && bounds.y + bounds.height <= height, 'Submit button outside viewport');
  const conversions = () => page.evaluate(() => Array.from(window.dataLayer || [])
    .filter(event => event[1] === 'conversion').map(event => event[2].transaction_id));

  await form.locator('input[name=name]').fill('QA TEST DO NOT CALL');
  await phone.fill('123');
  await submit.click();
  await form.locator('[role=alert]').waitFor();
  assert.equal(attempts.length, 0);

  await phone.fill('+91 99999 99999');
  assert.equal(await phone.inputValue(), '9999999999');
  await submit.click();
  await form.getByText('Test delivery error').waitFor();
  assert.deepEqual(await conversions(), []);

  await submit.click();
  await page.getByText('Request received', { exact: true }).first().waitFor();
  assert.equal(attempts.length, 2);
  assert.equal(attempts[1].gclid, 'mock-click');
  assert.equal(attempts[1].utm_campaign, 'form_test');
  assert.deepEqual(await conversions(), ['mock-audit']);
  const brochure = page.locator('#contact a[download]');
  await brochure.evaluate(link => link.addEventListener('click', event => event.preventDefault(), { once: true }));
  await brochure.click();
  assert.equal(await page.evaluate(() => Array.from(window.dataLayer || [])
    .filter(event => event[1] === 'brochure_download_click').length), 1);
  assert.deepEqual(await conversions(), ['mock-audit']);
  assert.deepEqual(errors, []);
  await page.close();
  console.log('Passed enquiry checks at ' + width + 'x' + height);
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
  try {
    await checkForm(browser, 360, 680);
    await checkForm(browser, 360, 740);
    await checkForm(browser, 390, 844);
    await checkForm(browser, 1440, 900);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
