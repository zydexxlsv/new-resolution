# Migraine Trial Funnel Assets

Ready-to-use patient recruitment assets modeled on GoodLab-style digital recruitment, matched to a **sample prevention-style migraine protocol** (based on common criteria from studies like NCT06625060).

## Files

| File | Purpose |
|------|---------|
| `landing-page.html` | Full patient-facing landing page (copy + layout) |
| `screener.js` | Pass/fail logic you can wire to Typeform/Fillout/custom forms |
| `screener-questions.md` | Question bank + scoring rules for form builders |
| `ad-copy.md` | Meta/Google ad angles + compliance notes |
| `site-outreach.md` | Emails/scripts to close a research site pilot |
| `PROTOCOL.md` | Sample protocol criteria this funnel is tuned to |

## How to use (Day 1–3)

1. Read `PROTOCOL.md` and replace placeholders (`{{CITY}}`, `{{SITE_NAME}}`, radius, compensation language) once a real site confirms details.
2. Host `landing-page.html` (Webflow/Framer/Carrd rewrite is fine — keep the copy).
3. Build the form from `screener-questions.md`; use `screener.js` as the source of truth for pass/fail.
4. Launch ads from `ad-copy.md` only in ZIPs around your pilot site.
5. Use `site-outreach.md` to get a buyer before scaling spend.

## Important

- This is a **matchmaking / lead-gen** funnel, not medical advice.
- Always re-map the screener to the **actual** protocol I/E before going live with a paying site.
- Have counsel review consent, HIPAA, and advertising claims before collecting PHI at scale.
