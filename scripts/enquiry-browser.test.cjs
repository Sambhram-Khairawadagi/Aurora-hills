// Run with Playwright and Chromium installed: node scripts/enquiry-browser.test.cjs
// Only static GET requests reach the site. Lead delivery and ad requests stay isolated.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const origin = process.env.TEST_ORIGIN || "https://www.theaurorahills.com";

async function checkForm(browser, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: width < 600,
    serviceWorkers: "block",
  });
  const attempts = [];
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(10000);
  await page.route("**/*", (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    if (request.method() === "POST" && url.pathname === "/api/leads") {
      attempts.push(request.postDataJSON());
      return route.fulfill(
        attempts.length === 1
          ? { status: 503, json: { success: false, error: "Test delivery error" } }
          : { status: 200, json: { success: true, lead_id: "mock-audit" } },
      );
    }
    if (request.method() !== "GET" || url.pathname.startsWith("/api/")) return route.abort();
    return route.continue();
  });

  await page.goto(origin + "/?utm_source=google&utm_medium=cpc&utm_campaign=form_test&gclid=mock-click", {
    timeout: 30000,
  });
  const form = page
    .locator("form:visible")
    .filter({ has: page.locator("input[name=phone]") })
    .first();
  const phone = form.locator("input[name=phone]");
  const submit = form.locator("button[type=submit]");
  await submit.waitFor();
  assert.deepEqual(
    await form.locator("input, select, textarea").evaluateAll((fields) => fields.map((field) => field.name)),
    ["name", "phone"],
  );
  assert.ok(
    await page.locator("body").evaluate((body) => body.scrollWidth <= window.innerWidth),
    "Horizontal overflow",
  );
  const bounds = await submit.boundingBox();
  assert.ok(bounds && bounds.y >= 0 && bounds.y + bounds.height <= height, "Submit button outside viewport");
  const conversions = () =>
    page.evaluate(() =>
      Array.from(window.dataLayer || [])
        .filter((event) => event[1] === "conversion")
        .map((event) => event[2].transaction_id),
    );

  await form.locator("input[name=name]").fill("QA TEST DO NOT CALL");
  await phone.fill("123");
  await submit.click();
  await form.locator("[role=alert]").waitFor();
  assert.equal(attempts.length, 0);

  await phone.fill("+91 99999 99999");
  assert.equal(await phone.inputValue(), "9999999999");
  await submit.click();
  await form.getByText("Test delivery error").waitFor();
  assert.deepEqual(await conversions(), []);

  await submit.click();
  await page.getByText("Request received", { exact: true }).first().waitFor();
  assert.equal(attempts.length, 2);
  assert.equal(attempts[1].gclid, "mock-click");
  assert.equal(attempts[1].utm_campaign, "form_test");
  assert.deepEqual(await conversions(), ["mock-audit"]);
  const brochure = page.locator("#contact a[download]");
  await brochure.evaluate((link) =>
    link.addEventListener("click", (event) => event.preventDefault(), { once: true }),
  );
  await brochure.click();
  assert.equal(
    await page.evaluate(
      () =>
        Array.from(window.dataLayer || []).filter((event) => event[1] === "brochure_download_click").length,
    ),
    1,
  );
  assert.deepEqual(await conversions(), ["mock-audit"]);
  assert.deepEqual(errors, []);
  await page.close();
  console.log("Passed enquiry checks at " + width + "x" + height);
}

async function checkExplorer(browser, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: true,
    hasTouch: true,
    serviceWorkers: "block",
  });
  page.setDefaultTimeout(12000);
  const attempts = [],
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/*", (route) => {
    const r = route.request(),
      u = new URL(r.url());
    if (u.origin !== origin) return route.abort();
    if (r.method() === "POST" && u.pathname === "/api/leads") {
      attempts.push(r.postDataJSON());
      return route.fulfill({ json: { success: true, lead_id: "mock-map-check" } });
    }
    return r.method() === "GET" && !u.pathname.startsWith("/api/") ? route.continue() : route.abort();
  });
  await page.goto(origin + "/?utm_source=google&utm_campaign=map_test&gclid=test-only");
  await page.locator(".vista img").evaluate((img) => img.decode());
  assert.equal(await page.locator("video").count(), 0);
  assert.equal(
    await page.evaluate(
      () => performance.getEntriesByType("resource").filter((e) => e.name.includes("aurora-avenue-")).length,
    ),
    1,
  );
  await page.locator(".nav-switch").tap();
  await page.locator('#estate-links a[href="#layout"]').tap();
  await page.locator(".atlas-preview").tap();
  const finder = page.getByLabel("Plot number");
  await finder.fill("99");
  await page.locator(".plot-search button").tap();
  await page.getByText(/common areas/).waitFor();
  assert.equal(await page.locator(".plot-result button").count(), 0);
  for (const number of [1, 391, 184]) {
    await finder.fill(String(number));
    await page.locator(".plot-search button").tap();
    await page.getByText("Plot " + number + " · Availability to confirm").waitFor();
    await page.waitForFunction(() => {
      const pin = document.querySelector(".plot-pin").getBoundingClientRect();
      const pane = document.querySelector(".plan-scroll").getBoundingClientRect();
      return pin.top >= pane.top && pin.bottom <= pane.bottom && pin.left >= 0 && pin.right <= innerWidth;
    });
  }
  const pin = await page.locator(".plot-pin").boundingBox();
  // Tap the neighbouring printed plot 185 at the 2050 px zoom level.
  await page.touchscreen.tap(pin.x + pin.width / 2 + 47, pin.y + pin.height / 2 + 4);
  await page.getByText("Plot 185 · Availability to confirm").waitFor();
  await page.locator(".plot-result button").tap();
  const form = page.locator("dialog form");
  await form.locator("input[name=name]").fill("QA TEST DO NOT CALL");
  await form.locator("input[name=phone]").fill("9999999999");
  await form.locator("button[type=submit]").tap();
  await page.locator("dialog").getByText("Request received", { exact: true }).first().waitFor();
  assert.equal(attempts.length, 1);
  assert.match(attempts[0].requirement, /Plot no. 185/);
  assert.equal(attempts[0].utm_campaign, "map_test");
  await page.keyboard.press("Escape");
  await page.locator(".photo-grid button").first().tap();
  await page.getByLabel("Next photo").tap();
  await page.getByLabel("Close gallery").tap();
  await page.getByText("Watch site films", { exact: false }).tap();
  await page.locator("video").waitFor();
  await page.getByRole("button", { name: "Aerial flyover" }).tap();
  await page.locator('video[src*="drone-2"]').waitFor();
  await page.getByLabel("Close film").tap();
  assert.deepEqual(errors, []);
  await page.close();
  console.log("Passed mobile map, enquiry, gallery and film controls at " + width);
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
  try {
    await checkExplorer(browser, 390, 844);
    await checkForm(browser, 320, 640);
    await checkForm(browser, 360, 680);
    await checkForm(browser, 360, 740);
    await checkForm(browser, 390, 844);
    await checkForm(browser, 1440, 900);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
