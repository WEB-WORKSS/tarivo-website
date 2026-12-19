# Tarivo website: handoff

This site was built from the business concept titled *Tarivo*, with the tagline "Every electricity bill, checked against the rules." The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Founders** | none | No founder was given, so the site shows only the company email in the team sections. Add each founder's name and title; they then appear on the home page, About (`#team`), the footer and the structured data. A LinkedIn URL, photo and short bio are optional. |
| **Name** | Tarivo | The concept's own check found no conflict; the closest names were Tarvio and Tarivra. A trademark and CAC company-name check is still advisable. |
| **Domain** | `gettarivo.site` | The concept said `tarivo.site` was available on 13 Dec 2026, but a registrar check on 19 Dec 2026 showed it **taken**, and it is not in your connected Spaceship account. If you registered it elsewhere, tell me and I'll switch the site to it. Otherwise `gettarivo.site` was **available** (US$1.98 for the first year), is a working value and has **not been bought**. It should match the email on your AWS application. |
| **Business email** | `hello@gettarivo.site` | A working value only. It must be a real mailbox on that domain. |
| **Company LinkedIn** | none | `linkedin.com/company/tarivo` could not be verified as yours, so none is linked. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |

## 2. Decisions and checks

- **Not a regulator or utility (most important).** Every page says Tarivo checks bills and drafts disputes for the customer's team, is not NERC or a DisCo, is not connected to or endorsed by either, never sends anything on its own and cannot promise a refund. The Terms have a section "Bill checks, not regulatory or legal advice". Have a lawyer review this, the Privacy Policy and the rest of the Terms.
- **Acting for customers.** If Tarivo will ever file disputes on a customer's behalf, check whether a letter of authority, or a step in NERC's customer complaints process, is needed. The site currently says the customer's team sends every letter.
- **The rule table.** The demo's tariff rates and feeder caps are samples and say so. The real product needs each DisCo's current NERC tariff order, the feeder caps and the directives in force, kept up to date with a review date on every rule. Tariff orders change often: the Band A figure on the site (₦206.80/kWh after the May 2024 cut) is labelled as a 2024 figure.
- **Recovery isn't guaranteed.** The site quotes NERC's figure that 46.24% of complaints made directly to it in 2025 were resolved, and says Tarivo has to be useful even when a DisCo says no. If DisCos start crediting compensation automatically, Tarivo's job shifts from recovery to verification; the site already frames compensation as "check the credit appears".
- **Bill formats.** There are eleven or more DisCos with their own bill layouts and no public APIs. The site says reading accuracy hasn't been measured and that pilots will measure it.
- **Downgrade threshold.** The demo flags Band A sites that are below 20 hours a day for **7 or more days in a row**. That threshold is Tarivo's own choice, and the site says so; NERC's statement (Nairametrics, Nov 2024) gives no day count. NERC's FAQ says band performance is evaluated over a longer period, so set the real threshold with care.
- **Prices.** The site says **prices are not set**. The model shown is a yearly price per site, with an optional share of money actually recovered (marked *Roadmap*). Four plans are shown:
  - multi-site businesses, per site (`?plan=network`), the featured plan
  - success fee, *Roadmap* (`?plan=network`)
  - facility managers, per site with client workspaces (`?plan=fm`)
  - pilot partners (`?plan=pilot`)

  The pricing page also says Tarivo will never hold or collect refunds: credits go from the DisCo to the customer.
- **AWS status.** The concept's services are all marked *Proposed*:
  - Textract
  - Bedrock
  - Transcribe
  - Lambda
  - API Gateway
  - S3
  - DynamoDB

  I added five more, also *Proposed*:
  - SES (receiving bills forwarded by email; not used to send disputes)
  - Cognito (sign-in, including facility managers with several clients)
  - KMS (encryption keys)
  - EventBridge Scheduler (monthly audits and missing-bill reminders)
  - CloudWatch + CloudTrail (monitoring and audit)

  Make your Activate application match this list, or tell me what to change. The data Region is listed as an open question.
- **Commitments not in the concept.** These are labelled on `/security` as design commitments. Confirm you are happy to stand behind them:
  - bills, account numbers, site details and logs are private to each business and never shared with DisCos, sold or used to train AI models
  - every finding names the bill line and the rule it relies on
  - Tarivo never sends a dispute or contacts a DisCo on its own, and never promises a refund
- **Data protection.** Bills carry account numbers and addresses. The site says obligations under the Nigeria Data Protection Act 2023 will be reviewed with advisers before any pilot.
- **Later markets.** The concept mentions Ghana. The site only says "other West African utilities" on the roadmap, without naming a country.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Figures and rules used.** Each was checked against the linked page on 19 Dec 2026, and the site says they describe Nigeria's electricity market and NERC's rules, not Tarivo:

- **4.56 million** active customers without meters in October 2026; metering rate **64.69%** (The Whistler, 26 Nov 2026, citing NERC).
- **8,305** complaints made directly to NERC in 2025, **34.35%** about billing; **46.24%** resolved; **708,699** complaints received by DisCos (Legit.ng, 1 Sep 2026, citing NERC's 2025 annual report).
- Band A tariff cut by about **8.1%** to **₦206.80/kWh** in May 2024, from ₦225 set in April 2024 (Nairametrics, 6 May 2024).
- Band hours: A 20, B 16, C 12, D 8, E 4 a day minimum, under the service-based tariff (NERC FAQ).
- NERC publishes energy caps for distribution feeders and directs DisCos to adjust estimated bills above them (NERC FAQ on capping).
- NERC told DisCos to supply Band A customers 20 hours a day or downgrade them (Nairametrics, 22 Nov 2024).
- Directive **NERC/2026/002**: compensation for Band A customers on feeders below 18 hours a day in February and March 2026, at 20% of the energy cap or average monthly bill (BusinessDay, 4 Jun 2026).

**Not used:**

- a "35.31%" unmetered figure, which isn't on the cited page (the site uses the 64.69% metering rate instead)
- June 2026 complaint figures from a different Legit.ng article
- figures from other articles that could not be checked (a 40→45% metering figure, 37.37%, a ₦2.3 trillion figure, and an article on caps)

No competitor is named; the comparison table compares ways of working instead (pay and file, metering hardware, general bill-audit software).

**The demo** says on screen that everything in it is fictional:

- a fictional business (Northgate Pharmacies) with ten branches in real cities, used only for setting
- three fictional DisCos (Coastal, Riverline, Highland) and account numbers starting `SAMPLE-`
- sample tariff rates and feeder caps, not any DisCo's current figures
- six pre-set findings at the start: a wrong rate, an estimated bill above its cap, a long run under Band A hours, a charge not in the tariff, a usage jump, and NERC/2026/002 compensation not credited
- draft letters only; nothing is read, transcribed or sent

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Tarivo · www.gettarivo.site · hello@gettarivo.site
- founded 2026 · product in development · no customers · first market Nigeria
- AWS services proposed only · prices not set · your team sends disputes; Tarivo is not NERC or a DisCo

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.
