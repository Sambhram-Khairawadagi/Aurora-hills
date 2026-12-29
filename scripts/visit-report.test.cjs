const assert = require("node:assert/strict");
const { review } = require("./visit-report.cjs");
const row = {
  campaign:"24347822598", ref:"sample", owner:"sales", budgetFit:true, dharwadFit:true,
  timing:"next month", qualified:"2025-01-01 13:40:00", evidence:{qualified:"call"},
  gclid:"example_click", consent:true, consentRef:"test"
};
const test = (...contacts) => review({spend:500, contacts});
assert.equal(test(row).events.length,1);
assert.equal(test(row).costs.qualified,500);
assert.equal(test(row).costs.attended,null);
for (const override of [{consent:false},{stop:true},{test:true},{exported:["qualified"]},{campaign:"other"},{gclid:null}]) {
  assert.equal(test({...row,...override}).events.length,0);
}
assert.throws(()=>test(row,{...row,ref:"another"}));
assert.throws(()=>test({...row,dharwadFit:false}));
assert.throws(()=>test({...row,booked:row.qualified,evidence:{qualified:"call",booked:"note"}}));
assert.throws(()=>test({...row,attended:"2039-01-01 13:40:00"}));
console.log("Offline outcome safeguards passed");
