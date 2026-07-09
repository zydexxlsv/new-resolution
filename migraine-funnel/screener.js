/**
 * Migraine prevention-trial digital screener
 * Tuned to sample criteria in PROTOCOL.md (NCT06625060-style).
 *
 * Usage (browser):
 *   const decision = MigraineScreener.evaluate(formData, options)
 *
 * Usage (Node):
 *   const { evaluate } = require("./screener.js")
 */

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.MigraineScreener = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  const HARD_FAIL = "hard_fail";
  const SOFT_FAIL = "soft_fail";
  const PASS = "pass";

  function num(value) {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }

  /**
   * @param {Record<string, any>} data - form fields from landing-page.html
   * @param {{ allowedZipPrefixes?: string[]|null, radiusMiles?: number }} [options]
   */
  function evaluate(data, options) {
    options = options || {};
    const reasons = [];
    const flags = [];

    const age = num(data.age);

    // --- Hard fails ---
    if (age === null || age < 18 || age > 80) {
      reasons.push("Age outside 18–80 range used by this sample prevention protocol.");
    }

    if (data.diagnosed !== "yes") {
      reasons.push("No doctor diagnosis of migraine reported.");
    }

    if (data.yearsWithMigraine === "lt1") {
      reasons.push("Migraine history under ~12 months (many prevention trials require ≥12 months).");
    }

    if (data.onsetAge === "gt50") {
      reasons.push("Migraine onset after age 50 is commonly excluded.");
    }

    if (data.headacheDays === "0-3" && data.migraineDays === "0-3") {
      reasons.push("Headache/migraine frequency appears below typical prevention-trial thresholds.");
    }

    // Very low migraine burden even if some headache days
    if (data.migraineDays === "0-3" && data.headacheDays !== "15plus") {
      reasons.push("Fewer than ~4 migraine days/month — often too low for prevention studies.");
    }

    if (data.priorPreventive === "no") {
      reasons.push("No prior preventive treatment — this sample protocol prefers ≥1 prior preventive.");
    }

    if (data.recentCgrpMab === "yes") {
      reasons.push("Recent CGRP monoclonal antibody preventive (commonly washout ~12 weeks).");
    }

    if (data.recentGepantPrev === "yes") {
      reasons.push("Recent preventive gepant use (commonly washout ~2 weeks).");
    }

    if (data.recentBotox === "yes") {
      reasons.push("Recent Botox for migraine (commonly washout ~24 weeks).");
    }

    if (data.rareSubtype === "yes") {
      reasons.push("Reported brainstem aura, retinal migraine, or cluster headache.");
    }

    if (data.pregnant === "yes") {
      reasons.push("Pregnant, breastfeeding, or planning pregnancy.");
    }

    if (data.willingVisits !== "yes") {
      reasons.push("Not willing to attend visits / keep a diary.");
    }

    if (!data.consent) {
      reasons.push("Consent to contact not provided.");
    }

    if (options.allowedZipPrefixes && Array.isArray(options.allowedZipPrefixes)) {
      const zip = String(data.zip || "");
      const ok = options.allowedZipPrefixes.some(function (prefix) {
        return zip.indexOf(prefix) === 0;
      });
      if (!ok) {
        reasons.push("ZIP outside the current pilot geography.");
      }
    }

    // --- Soft flags (still refer with caution / phone screen) ---
    if (data.yearsWithMigraine === "unsure" || data.onsetAge === "unsure") {
      flags.push("History timing unsure — confirm at phone screen.");
    }
    if (data.priorPreventive === "unsure") {
      flags.push("Prior preventive unsure — confirm medication history.");
    }
    if (data.recentCgrpMab === "unsure" || data.recentGepantPrev === "unsure" || data.recentBotox === "unsure") {
      flags.push("Recent med washouts unsure — verify before site handoff.");
    }
    if (data.rareSubtype === "unsure") {
      flags.push("Headache subtype unsure — site must confirm.");
    }

    // Chronic vs episodic tagging (for CRM routing, not hard fail)
    let cohort = "unspecified";
    if (data.headacheDays === "15plus" && (data.migraineDays === "8plus" || data.migraineDays === "4-7")) {
      cohort = "chronic_candidate";
    } else if (data.migraineDays === "4-7" || data.migraineDays === "8plus") {
      cohort = "episodic_candidate";
    }

    const pass = reasons.length === 0;
    // Soft flags annotate but do not fail the digital pre-screen
    const finalStatus = pass ? PASS : HARD_FAIL;

    return {
      pass: pass,
      status: finalStatus,
      cohort: cohort,
      reasons: reasons,
      flags: flags,
      score: pass ? Math.max(0, 100 - flags.length * 5) : 0,
      message: pass
        ? buildPassMessage(flags, cohort)
        : buildFailMessage(reasons),
      recommendedAction: pass
        ? flags.length
          ? "phone_screen_then_refer"
          : "refer_to_site_now"
        : "nurture_database",
    };
  }

  function buildPassMessage(flags, cohort) {
    let msg =
      "You pre-qualify for a local migraine research screening conversation. A coordinator may contact you soon to confirm details.";
    if (cohort === "chronic_candidate") {
      msg += " Based on your answers, you may fit a chronic-migraine track.";
    } else if (cohort === "episodic_candidate") {
      msg += " Based on your answers, you may fit an episodic-migraine track.";
    }
    if (flags.length) {
      msg += " We may ask a few follow-up questions by phone first.";
    }
    return msg;
  }

  function buildFailMessage(reasons) {
    return (
      "You don’t appear to match this study’s pre-screen criteria right now. " +
      "If you opted in, we can alert you about future migraine studies. " +
      "(" +
      reasons[0] +
      ")"
    );
  }

  /** Map Typeform/Fillout-style answers into evaluate()'s shape */
  function normalize(raw) {
    return {
      firstName: raw.firstName || raw.first_name || "",
      lastName: raw.lastName || raw.last_name || "",
      email: raw.email || "",
      phone: raw.phone || raw.mobile || "",
      zip: raw.zip || raw.postal_code || "",
      age: raw.age,
      diagnosed: raw.diagnosed,
      yearsWithMigraine: raw.yearsWithMigraine || raw.years_with_migraine,
      onsetAge: raw.onsetAge || raw.onset_age,
      headacheDays: raw.headacheDays || raw.headache_days,
      migraineDays: raw.migraineDays || raw.migraine_days,
      priorPreventive: raw.priorPreventive || raw.prior_preventive,
      recentCgrpMab: raw.recentCgrpMab || raw.recent_cgrp_mab,
      recentGepantPrev: raw.recentGepantPrev || raw.recent_gepant_prev,
      recentBotox: raw.recentBotox || raw.recent_botox,
      rareSubtype: raw.rareSubtype || raw.rare_subtype,
      pregnant: raw.pregnant,
      willingVisits: raw.willingVisits || raw.willing_visits,
      consent: raw.consent === true || raw.consent === "true" || raw.consent === "yes",
    };
  }

  return {
    evaluate: evaluate,
    normalize: normalize,
    PASS: PASS,
    HARD_FAIL: HARD_FAIL,
    SOFT_FAIL: SOFT_FAIL,
  };
});
