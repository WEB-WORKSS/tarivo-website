import { icon, esc, badge, ctaBand, billVisual, capVisual, hoursVisual, disputeVisual, portfolioVisual } from '../lib.mjs';
import { URLS, LIMIT_NOTE } from './shared.mjs';

const F = (id, n, title, stage, what, benefit, when, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>When you'd use it:</b> ${when}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: bill capture, tariff and band checks, supply-hours ledger, dispute packs and portfolio view',
  crumb: 'Product',
  description: `The ${c.name} product in detail: bill and token capture, tariff and band checks, a supply-hours ledger, dispute packs for the DisCo, and a portfolio view across every site. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Five parts. <em>One audit of every bill.</em></h1>
    <p class="lede">${c.name} is software for finance, procurement and facility teams at businesses with many grid-connected sites in Nigeria. All five parts below are in development and have not been used by a real business yet. The visuals on this page come from the in-browser demo: a fictional business, bills and sample tariff rates.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0"><b>What ${esc(c.name)} isn't.</b> ${esc(LIMIT_NOTE)} The rates in the demo are samples; the product will take each DisCo's rates from its current NERC tariff order and show which order it used.</p></div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container features">
    ${F('bill-capture', 1, 'Bill &amp; token capture', 'dev',
      `<p>Branches forward postpaid bills by email, or snap a photo of a bill or prepaid token receipt. ${c.name} reads out the account number, band, meter type, kWh, rate, arrears and every charge, and files it under the right site.</p><p>There's no connection to any DisCo's systems: it works from the documents your branches already receive. Missing bills are listed, so you know which sites haven't sent theirs.</p>`,
      'nothing can be checked until it\'s in one place, in the same format, for every site.',
      'every month, as bills and token receipts arrive.',
      portfolioVisual())}
    ${F('tariff-check', 2, 'Tariff &amp; band check', 'dev',
      `<p>Each bill is tested with fixed rules: is the rate the one in the tariff order for that band and DisCo? Is every extra charge an approved one? For unmetered sites, is the estimated bill within the energy cap NERC publishes for the feeder? Has usage jumped without a reason?</p><p>Each finding shows the bill line, the rule and the amount, and says whether it's money to claim or a question to ask.</p>`,
      `billing was the largest category of complaints made directly to NERC in 2025 (<a class="text-link" href="${URLS.complaints}" rel="noopener" target="_blank">Legit.ng, citing NERC</a>), and NERC publishes energy caps for estimated bills (<a class="text-link" href="${URLS.caps}" rel="noopener" target="_blank">NERC</a>).`,
      'as soon as a bill is read, before it is paid.',
      `${billVisual()}<div class="mt-2">${capVisual()}</div>`)}
    ${F('supply-ledger', 3, 'Supply-hours ledger', 'dev',
      `<p>Branch staff log outages with a voice note or a two-field form: when the power went, when it came back. ${c.name} turns that into hours supplied per day and compares them with what the site's band promises: at least 20 hours for Band A, down to 4 for Band E (<a class="text-link" href="${URLS.bands}" rel="noopener" target="_blank">NERC</a>).</p><p>Long shortfalls are flagged, and the log becomes evidence for a downgrade request or a compensation claim.</p>`,
      `NERC has told DisCos to give Band A customers 20 hours a day or downgrade them (<a class="text-link" href="${URLS.downgrade}" rel="noopener" target="_blank">Nairametrics, Nov 2024</a>), and has ordered compensation when supply fell short (<a class="text-link" href="${URLS.comp}" rel="noopener" target="_blank">BusinessDay, Jun 2026</a>). Both need a record of hours.`,
      'every day, in a few seconds per outage.',
      hoursVisual())}
    ${F('dispute-packs', 4, 'Dispute packs', 'dev',
      `<p>When your team confirms a finding, ${c.name} drafts a letter to the DisCo with the bill, the rule it relies on and the supply log attached. Your team edits and sends it; ${c.name} never sends anything on its own.</p><p>Each dispute is tracked: sent, replied, credited, or taken to NERC's Forum Office if it isn't resolved.</p>`,
      `NERC reported that fewer than half of the complaints made directly to it in 2025 were resolved (<a class="text-link" href="${URLS.complaints}" rel="noopener" target="_blank">Legit.ng</a>). A complete, evidenced complaint, followed up, has a better chance.`,
      'after each audit, and until each credit lands.',
      disputeVisual())}
    ${F('portfolio', 5, 'Portfolio view', 'dev',
      `<p>One view across every site: what each one was billed, what was flagged, which disputes are open, and what has been credited back. Filter by DisCo, band, region or brand.</p><p>It sits alongside metering hardware if you have it, and works without it if you don't.</p>`,
      'finance sees electricity as one cost line; the portfolio view shows where it is leaking.',
      'monthly, for finance and facility reviews.',
      `<div class="notice neutral">${icon('chart')}<p class="mb-0">The portfolio table above, under <a class="text-link" href="#bill-capture">Bill &amp; token capture</a>, is the demo's portfolio view. In the demo, open the <a class="text-link" href="/demo/">Portfolio tab</a> to see it change as you work.</p></div>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Bill &amp; token capture</th><td>${badge('dev')}</td><td>Demo, with ten pre-loaded sample bills; no document is read</td></tr>
          <tr><th scope="row">Tariff &amp; band check</th><td>${badge('dev')}</td><td>Demo, with sample rates and caps</td></tr>
          <tr><th scope="row">Supply-hours ledger</th><td>${badge('dev')}</td><td>Demo, with a form to log outages; no voice notes</td></tr>
          <tr><th scope="row">Dispute packs</th><td>${badge('dev')}</td><td>Demo, with drafted letters; nothing is sent</td></tr>
          <tr><th scope="row">Portfolio view</th><td>${badge('dev')}</td><td>Demo</td></tr>
          <tr><th scope="row">Optional share of money recovered</th><td>${badge('roadmap')}</td><td>To be tested in pilots</td></tr>
          <tr><th scope="row">Other West African utilities</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
