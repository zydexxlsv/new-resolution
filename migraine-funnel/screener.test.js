/**
 * Quick sanity checks for screener.js
 * Run: node migraine-funnel/screener.test.js
 */
const { evaluate, normalize } = require("./screener.js");

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

const basePass = {
  firstName: "Alex",
  lastName: "Lee",
  email: "alex@example.com",
  phone: "5551112222",
  zip: "30301",
  age: 34,
  diagnosed: "yes",
  yearsWithMigraine: "1to11",
  onsetAge: "le50",
  headacheDays: "8-14",
  migraineDays: "4-7",
  priorPreventive: "yes",
  recentCgrpMab: "no",
  recentGepantPrev: "no",
  recentBotox: "no",
  rareSubtype: "no",
  pregnant: "no",
  willingVisits: "yes",
  consent: true,
};

let d = evaluate(basePass);
assert(d.pass === true, "expected base profile to pass");
assert(d.cohort === "episodic_candidate", "expected episodic cohort");

d = evaluate({ ...basePass, age: 17 });
assert(d.pass === false, "age 17 should fail");

d = evaluate({ ...basePass, recentCgrpMab: "yes" });
assert(d.pass === false, "recent CGRP mAb should fail");

d = evaluate({
  ...basePass,
  headacheDays: "15plus",
  migraineDays: "8plus",
});
assert(d.pass === true, "chronic candidate should pass");
assert(d.cohort === "chronic_candidate", "expected chronic cohort");

d = evaluate(basePass, { allowedZipPrefixes: ["100"] });
assert(d.pass === false, "out-of-area ZIP should fail");

d = evaluate(normalize({ first_name: "Sam", age: 40, diagnosed: "yes", consent: "yes", years_with_migraine: "lt1", onset_age: "le50", headache_days: "8-14", migraine_days: "4-7", prior_preventive: "yes", recent_cgrp_mab: "no", recent_gepant_prev: "no", recent_botox: "no", rare_subtype: "no", pregnant: "no", willing_visits: "yes", zip: "30301", email: "a@b.com", phone: "1" }));
assert(d.pass === false, "lt1 duration should fail after normalize");

console.log("All screener tests passed.");
