// Browser checks for buyer guides and dialogs. No live leads or advertising requests.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3185";
async function check(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: width === 320 ? 640 : 844 },
    isMobile: width < 600,
    serviceWorkers: "block",
  });
  const attempts = [],
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(12000);
  await page.route("**/*", (r) => {
    const req = r.request(),
      u = new URL(req.url());
    if (u.origin !== origin) return r.abort();
    if (req.method() === "POST" && u.pathname === "/api/leads") {
      attempts.push(req.postDataJSON());
      return r.fulfill({ json: { success: true, lead_id: "mock-" + attempts.length } });
    }
    return req.method() === "GET" && !u.pathname.startsWith("/api/") ? r.continue() : r.abort();
  });
  const paths = [
    "/",
    "/plots-in-dharwad",
    "/plot-sizes-in-dharwad",
    "/plot-prices-in-dharwad",
    "/aurora-hills-location",
    "/privacy-policy",
    "/terms-and-conditions",
  ];
  for (const path of paths) {
    const response = await page.goto(origin + path + "?utm_source=google&utm_campaign=qa&gclid=mock-click", {
      timeout: 45000,
    });
    assert.equal(response.status(), 200, path);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator("h1").count(), 1, path);
    assert.equal(
      new URL(await page.locator("link[rel=canonical]").getAttribute("href")).href,
      "https://www.theaurorahills.com" + path,
      path,
    );
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      path + " overflow " + width,
    );
    await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((tags) => tags.map((tag) => JSON.parse(tag.textContent)));
    if (process.env.QA_SCREENSHOTS)
      await page.screenshot({ path: "outputs/polish/" + width + (path.slice(1) || "home") + ".png" });
    if (width !== 390) continue;
    if (path === "/aurora-hills-location") {
      await page.locator(".guide-intro .guide-action").click();
      await page.locator("dialog[open] input[name=phone]").waitFor();
      await page.keyboard.press("Escape");
      continue;
    }
    const dialog = page.locator("dialog[open]");
    async function submit() {
      await dialog.waitFor();
      assert.deepEqual(
        await dialog.locator("input,select,textarea").evaluateAll((list) => list.map((i) => i.name)),
        ["name", "phone"],
      );
      await dialog.locator("[name=name]").fill("QA TEST");
      await dialog.locator("[name=phone]").fill("9999999999");
      await dialog.locator("button[type=submit]").click();
      await dialog.locator("form").waitFor({ state: "hidden" });
      assert.equal(attempts.at(-1).gclid, "mock-click");
      assert.equal(attempts.at(-1).utm_campaign, "qa");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }
    const count = () =>
      page.evaluate(() => Array.from(window.dataLayer || []).filter((e) => e[1] === "conversion").length);
    if (path === "/") {
      await page.locator("#location .estate-btn").click();
      await submit();
      assert.equal(await count(), 1);
      await page.locator(".brochure-link").first().click();
      await submit();
      assert.equal(await count(), 1);
    }
    if (paths.slice(1, 3).includes(path)) {
      assert.equal(await page.locator(".guide-quote").count(), 3);
      await page.locator(".guide-quote").last().click();
      await dialog.waitFor();
      if (process.env.QA_SCREENSHOTS) await page.screenshot({ path: "outputs/polish/quote.png" });
      assert.doesNotMatch(await dialog.innerText(), /₹42/);
      await submit();
      assert.match(attempts.at(-1).requirement, /40x60/);
      assert.equal(attempts.at(-1).form_origin, "Plot size guide");
      assert.equal(await count(), 1);
    }
  }
  assert.deepEqual(errors, []);
  console.log("Passed seven pages at", width, "px and", attempts.length, "isolated enquiries");
  await page.close();
}
async function main() {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
  try {
    for (const w of [390, 320, 1440]) await check(b, w);
  } finally {
    await b.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
