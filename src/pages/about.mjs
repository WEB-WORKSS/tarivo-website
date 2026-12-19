import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, URLS } from './shared.mjs';

const src = (s) => `(<a class="text-link" href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>)`;

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian startup building software that checks electricity bills for businesses with many sites, and helps them dispute overcharges and missed compensation.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>The rules are written. <em>Someone should check the bills.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian company building software that checks every electricity bill a multi-site business receives against its band, the tariff and NERC's orders, and helps its team dispute what's wrong.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Electricity is one of the largest running costs for a Nigerian business with many branches, and the bills are complicated: different DisCos, different bands, metered and estimated accounts, and rules that change through the year. Billing was the largest category of complaints made directly to NERC in 2025 ${src(STATS[1])}.</p>
      <p>The rules that protect customers exist. Bands promise hours of supply (<a class="text-link" href="${URLS.bands}" rel="noopener" target="_blank">NERC</a>); estimated bills have caps (<a class="text-link" href="${URLS.caps}" rel="noopener" target="_blank">NERC</a>); compensation has been ordered when supply fell short (<a class="text-link" href="${URLS.comp}" rel="noopener" target="_blank">BusinessDay</a>). But checking forty bills a month against them is nobody's job.</p>
      <p class="mb-0">${c.name} isn't a regulator and can't order a refund. What it can do is check every bill against the rules, keep the evidence, and make disputing easy enough that it actually happens. That's what we're building, and it has to prove itself in pilots.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make sure every business in Nigeria pays for the electricity it was promised, and no more.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Bill capture, the tariff and band checks, the supply-hours ledger, dispute packs and the portfolio view; the architecture on AWS; and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Check a quarter of real bills with multi-site businesses in Nigeria; build the rule table from current tariff orders; measure reading accuracy across DisCos.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Facility-manager workspaces, an optional success fee, and other West African utilities if their billing is close enough.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Show the rule</h3><p>Every finding names the bill line and the order it relies on.</p></div>
      <div class="card reveal"><div class="ico">${icon('alert')}</div><h3>Never promise a refund</h3><p>The DisCo, and if needed NERC, decides. We help you make the case.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>Your team decides</h3><p>Nothing is disputed or sent without a person agreeing.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for multi-site businesses and facility managers in Nigeria to pilot with.')}
`
});
