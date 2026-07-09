# Sample Protocol This Funnel Is Tuned To

**Type:** Migraine prevention study (episodic or chronic)  
**Modeled on:** Common US prevention-trial criteria (e.g. studies like NCT06625060)  
**Use:** Template only — replace with your pilot site’s real I/E before launch

## Inclusion (must generally be true)

| # | Criterion | Screener mapping |
|---|-----------|------------------|
| 1 | Age 18–80 at consent | Q: age |
| 2 | Doctor-diagnosed migraine (ICHD-3 EM or CM) for ≥12 months | Q: diagnosed + duration |
| 3 | Migraine onset at age ≤50 | Q: age at first migraine diagnosis/onset |
| 4a | **Episodic track:** historically ~4–14 headache days / month pattern, with enough migraine days to meet study diary thresholds | Q: headache days + migraine days |
| 4b | **Chronic track:** ≥15 headache days / month and ≥8 migraine days / month (recent pattern) | same |
| 5 | History of trying ≥1 preventive migraine treatment | Q: prior preventives |
| 6 | Able/willing to attend visits and use an eDiary | Q: visit willingness |
| 7 | Lives within study radius (set by site; default **30 miles**) | Q: ZIP |

## Exclusion (fail / soft-fail)

| # | Criterion | Screener mapping |
|---|-----------|------------------|
| 1 | Brainstem aura, retinal migraine, or rare migraine complications | Q: migraine subtype |
| 2 | Other primary headache disorders (cluster, hemicrania continua, NDPH, etc.) — tension-type days often OK | Q: other headache diagnoses |
| 3 | Uncontrolled psychiatric condition that would interfere | Soft flag → phone screen |
| 4 | Recent CGRP monoclonal antibody for prevention (within ~12 weeks) | Q: recent CGRP mAb |
| 5 | Recent oral gepant used for **prevention** (within ~2 weeks) | Q: recent preventive gepant |
| 6 | Recent Botox for migraine (within ~24 weeks) | Q: recent Botox |
| 7 | Pregnant / breastfeeding / planning pregnancy | Q: pregnancy |
| 8 | Outside geography | ZIP radius |

## Notes for operators

- Diary confirmation happens **at the site**, not in your digital screener. Your job is to send **likely-eligible, reachable** people.
- If your pilot is an **acute** CGRP study (e.g. zavegepant add-on), invert meds logic: they may **require** stable CGRP prevention instead of excluding it. Always remap.
- Compensation: only state what the site authorizes (travel reimbursement vs stipend amount).

## Placeholders to replace

- `{{BRAND}}` — your company name  
- `{{CITY}}` / `{{METRO}}` — pilot geography  
- `{{RADIUS_MILES}}` — default 30  
- `{{SITE_NAME}}` — research site (optional on patient page)  
- `{{COMPENSATION_LINE}}` — e.g. “Travel may be covered; many participants receive study stipends.”  
- `{{PRIVACY_EMAIL}}` — privacy contact  
- `{{PHONE}}` — support line (optional)  
