// Private, offline sales review. No network calls or automatic uploads.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const actions = {
  qualified: "Qualified buyer",
  attended: "Attended visit",
  booked: "Verified booking",
};

function review({ spend, contacts }, now = Date.now()) {
  assert(Number.isFinite(spend) && spend >= 0, "Enter pre-tax main campaign spend");
  const seen = new Set(), clicks = new Set(), queue = [], events = [];
  const counts = { contacts: 0, qualified: 0, attended: 0, booked: 0 };
  for (const c of contacts) {
    assert(c.ref && !seen.has(c.ref), "Use one unique reference per contact");
    seen.add(c.ref);
    if (c.test) continue;
    const main = c.campaign === "24347822598";
    if (!c.stop && !c.booked) queue.push({ ref: c.ref, owner: c.owner || "Unassigned", next: c.next || "Review", due: c.due || "Set date" });
    if (!main) continue;
    counts.contacts++;
    for (const [stage, label] of Object.entries(actions)) {
      const date = c[stage];
      if (!date) continue;
      assert(/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(date) &&
        Date.parse(date.replace(" ", "T") + "+05:30") <= now &&
        new Date(date.replace(" ", "T")+"Z").toISOString().slice(0,19).replace("T"," ") === date, "Use a past IST timestamp");
      assert(c.owner && c.evidence?.[stage], "Owner and separate evidence required for each stage");
      if (stage === "qualified") assert(c.budgetFit === true && c.dharwadFit === true && c.timing, "Confirm budget, location and timing");
      if (stage === "booked") assert(c.advanceVerified === true, "Verify the advance first");
      counts[stage]++;
      if (c.stop || c.consent !== true || !c.consentRef || !c.gclid || c.exported?.includes(stage)) continue;
      assert(/^[a-zA-Z0-9_][a-zA-Z0-9_-]+$/.test(c.gclid), "Check click ID");
      const key = c.gclid + "/" + stage;
      assert(!clicks.has(key), "Duplicate outcome for a click");
      clicks.add(key);
      events.push([c.gclid, "Aurora Hills main - " + label, date + "+05:30"]);
    }
  }
  const costs = Object.fromEntries(Object.entries(counts).map(([key,n]) => [key,n ? +(spend/n).toFixed(2) : null]));
  return { counts, costs, queue, events };
}

if (require.main === module) {
  const folder = path.resolve(__dirname, "../scratch");
  const report = review(JSON.parse(fs.readFileSync(path.join(folder, "sales.json"), "utf8")));
  console.table(report.queue);
  console.log("Main campaign", report.counts, "INR per outcome (null = no verified outcome)", report.costs);
  console.log("Eligible for private review:", report.events.length);
  if (process.argv.includes("--export") && report.events.length) {
    const csv = ["Google Click ID,Conversion Name,Conversion Time", ...report.events.map(row=>row.join(","))];
    fs.writeFileSync(path.join(folder, "review-"+Date.now()+".csv"), csv.join("\r\n"), {flag:"wx"});
  }
}
module.exports = { review };
