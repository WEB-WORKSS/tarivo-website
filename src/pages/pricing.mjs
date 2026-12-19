import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: a yearly price per site, with an optional share of money recovered',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a yearly subscription priced per site, with an optional success fee as a share of refunds and credits actually recovered, and terms for facility managers. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced per site, <em>measured by what it finds.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">Core plan</span>
        <h3>Multi-site businesses</h3>
        <p class="for">Businesses with ten or more grid-connected sites.</p>
        <p><b>A yearly price for each site</b> you check.</p>
        <ul>${li('Bill and token capture for every site')}${li('Tariff, band, cap and compensation checks')}${li('Supply-hours ledger')}${li('Dispute packs and the portfolio view')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=network">Audit your sites with us</a>
      </article>
      <article class="plan">
        <h3>Success fee ${badge('roadmap')}</h3>
        <p class="for">An option on top of the site price.</p>
        <p><b>A share of money actually recovered</b>: credits and refunds that appear on your bills.</p>
        <ul>${li('Charged only on credits you can see')}${li('Never on amounts merely flagged')}${li('Whether to offer it is a pilot question')}</ul>
        <a class="btn btn-line" href="/contact/?plan=network">Ask about the success fee</a>
      </article>
      <article class="plan">
        <h3>Facility managers</h3>
        <p class="for">Firms managing many buildings for clients.</p>
        <p><b>A price per site</b>, with a workspace for each client.</p>
        <ul>${li('The same checks for every client')}${li('Reports to share with clients')}${li('Each client\'s data kept separate')}</ul>
        <a class="btn btn-line" href="/contact/?plan=fm">Ask about client workspaces</a>
      </article>
      <article class="plan">
        <h3>Pilot partners</h3>
        <p class="for">The first businesses to try ${esc(c.name)}.</p>
        <p><b>Terms agreed in writing</b> with each partner, before any bills are shared.</p>
        <ul>${li('A quarter of bills for some of your sites')}${li('Our findings compared with your own review')}${li('Your feedback shapes the product')}</ul>
        <a class="btn btn-line" href="/contact/?plan=pilot">Talk to us about a pilot</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Site subscription</th><td>Finance or facilities budget of multi-site businesses</td><td>Per site, per year</td><td>Not set</td></tr>
          <tr><th scope="row">Success fee (optional)</th><td>The same customers</td><td>Share of credits and refunds recovered</td><td>Not set</td></tr>
          <tr><th scope="row">Facility-manager plan</th><td>Facility-management firms</td><td>Per site</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.name)} will never hold or collect refunds on a customer's behalf: credits go from the DisCo to the customer's account.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>One corrected bill <em>may pay for the year.</em></h2>
    </div>
    <p class="lede">This is our assumption, and pilots have to test it: at a large site, a single corrected overcharge or recovered compensation credit may cover a year's fee. Recovery is never certain, so ${esc(c.name)} also has to be worth it as a monthly check that bills are right.</p>
  </div>
</section>

${ctaBand()}
`
});
