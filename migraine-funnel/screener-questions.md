# Screener Question Bank + Scoring

Use this in Typeform, Fillout, Google Forms + Zapier, or the included `landing-page.html`.

**Protocol basis:** sample prevention trial in `PROTOCOL.md`  
**Pass rule:** zero hard fails → refer (or phone-screen if soft flags)

---

## Contact block (always collect)

| Field | Type | Required | CRM key |
|-------|------|----------|---------|
| First name | text | yes | `firstName` |
| Last name | text | yes | `lastName` |
| Email | email | yes | `email` |
| Mobile phone | tel | yes | `phone` |
| ZIP | 5-digit | yes | `zip` |
| Consent to contact | checkbox | yes | `consent` |

---

## Clinical pre-screen

### Q1 — Age
**Prompt:** What is your age?  
**Type:** number  
**Hard fail:** `<18` or `>80`

### Q2 — Diagnosis
**Prompt:** Have you been diagnosed with migraine by a doctor?  
**Options:** Yes / No  
**Hard fail:** No

### Q3 — Duration
**Prompt:** About how long have you had migraine?  
**Options:**
- Less than 1 year → `lt1` → **hard fail**
- 1–11 years → `1to11` → pass
- 12+ years / since childhood → `12plus` → pass
- Not sure → `unsure` → **soft flag**

### Q4 — Onset age
**Prompt:** About how old were you when migraine started?  
**Options:**
- 50 or younger → pass
- Older than 50 → **hard fail**
- Not sure → soft flag

### Q5 — Headache days (last month)
**Prompt:** In the last month, about how many days did you have a headache (any type)?  
**Options:** `0-3` / `4-7` / `8-14` / `15plus`

### Q6 — Migraine days (last month)
**Prompt:** In the last month, about how many of those were migraine days?  
**Options:** `0-3` / `4-7` / `8plus`  

**Hard fail if:**
- both headache and migraine are `0-3`, OR
- migraine is `0-3` and headache is not `15plus`

**Cohort tags:**
- `15plus` headache + (`8plus` or `4-7`) migraine → `chronic_candidate`
- otherwise with `4-7` or `8plus` migraine → `episodic_candidate`

### Q7 — Prior preventive
**Prompt:** Have you ever tried a preventive migraine treatment (daily pill, injection, Botox, etc.)?  
**Options:** Yes / No / Not sure  
**Hard fail:** No  
**Soft flag:** Not sure

### Q8 — Recent CGRP mAb
**Prompt:** In the last 3 months, have you used a CGRP injection preventive (Aimovig, Ajovy, Emgality, or Vyepti)?  
**Hard fail:** Yes  
**Soft flag:** Not sure

### Q9 — Recent preventive gepant
**Prompt:** In the last 2 weeks, have you used Nurtec (rimegepant) or Qulipta (atogepant) on a regular preventive schedule?  
**Hard fail:** Yes  
**Soft flag:** Not sure

### Q10 — Recent Botox
**Prompt:** Have you had Botox for migraine in the last 6 months?  
**Hard fail:** Yes  
**Soft flag:** Not sure

### Q11 — Rare subtypes / other primary headaches
**Prompt:** Have you been told you have brainstem aura, retinal migraine, or cluster headache?  
**Hard fail:** Yes  
**Soft flag:** Not sure

### Q12 — Pregnancy
**Prompt:** Are you pregnant, breastfeeding, or planning pregnancy soon?  
**Options:** Yes / No / Not applicable  
**Hard fail:** Yes

### Q13 — Logistics
**Prompt:** Are you willing to attend clinic visits and keep a short headache diary if needed?  
**Hard fail:** No

---

## Routing actions

| Result | Action |
|--------|--------|
| Pass, no flags | Webhook to site within minutes + SMS to patient |
| Pass + soft flags | Your team phone-screens same day, then refer |
| Fail | Thank-you page + optional nurture opt-in |
| Out-of-area ZIP | Fail for this pilot; keep in national nurture |

---

## Thank-you page copy

**Pass:**  
“You pre-qualify for a screening conversation. A research coordinator may call or text you shortly. Please answer unknown numbers for the next few days.”

**Fail:**  
“Based on your answers, you don’t match this study’s pre-screen right now. Criteria change — opt in below to hear about future migraine research near you.”

---

## Remap cheat sheet (when site sends real I/E)

| If site requires… | Change… |
|-------------------|--------|
| Stable CGRP prevention (acute add-on studies) | Invert Q8/Q9: **Yes becomes pass**, No may fail |
| Only chronic migraine | Hard fail unless `headacheDays=15plus` and migraine ≥8 |
| Only episodic | Hard fail `15plus` headache days |
| Age 18–65 | Tighten Q1 |
| No Botox washout | Remove Q10 hard fail |
