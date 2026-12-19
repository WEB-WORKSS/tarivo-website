# Tarivo website

A static multi-page site, plus an in-browser demo that checks a month of electricity bills for a fictional pharmacy chain with ten branches, using sample tariff rates. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4337 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The industry figures and NERC rules, with their sources, are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The sample data and checks: a fictional business (Northgate Pharmacies), ten branches (S01 to S10) on three fictional DisCos, account numbers starting `SAMPLE-`, and **sample** tariff rates and feeder caps that are not any DisCo's current figures. The band hours (A 20, B 16, C 12, D 8, E 4 a day) follow NERC's service-based tariff. It holds the checks (rate, energy cap, band hours, unapproved charges, usage jumps, compensation under NERC/2026/002), the dispute stages and the draft letter. It is shared by the build (for the page visuals) and the demo. No bill is read, no voice note is transcribed and no AI runs. |
| `src/assets/js/demo.js` | The `/demo` app, with four views:<ul><li>portfolio (`#/portfolio`): totals and all ten branches, plus a setting for how big a usage jump is flagged (25/40/75%)</li><li>one branch (`#/site/S01` to `#/site/S10`): the bill, a chart of daily supply hours, and each finding with "Add to dispute" or "Clear with this reason"</li><li>disputes (`#/disputes`): one draft letter per branch, moved through sent → replied → credited, or escalated to NERC's Forum Office (nothing is sent)</li><li>log an outage (`#/log`): add hours without power on a day in November; band findings update</li></ul>State is kept in `localStorage` under `tarivo-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#bill-capture`, `#tariff-check`, `#supply-ledger`, `#dispute-packs`, `#portfolio` |
| `/how-it-works/` | |
| `/solutions/` | `#banks`, `#retail`, `#restaurants`, `#schools-health`, `#facility-managers` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/portfolio`, `#/site/S01`…`#/site/S10`, `#/disputes`, `#/log` |
| `/contact/` | `?plan=network`, `fm`, `pilot` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Rebuilding the share image

Open `tools/og.html` in a headless browser at 1200×630 and save a screenshot to `src/assets/img/og-image.png`. With Microsoft Edge on Windows:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=6000 --screenshot=<full path>\src\assets\img\og-image.png file:///<full path>/tools/og.html
```

The figures on the card are those of the sample business at the demo's starting state. If you change the sample data in `model.js`, update the card too.

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.
