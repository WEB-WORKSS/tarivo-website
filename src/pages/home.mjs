import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, billVisual, hoursVisual, disputeVisual, portfolioVisual } from '../lib.mjs';
import { STATS, RULES, SOURCE_NOTE, LIMIT_NOTE } from './shared.mjs';

export const statLinks = (s) => `Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>`;

export default (c) => ({
  path: '/',
  title: `${c.name}: every electricity bill, checked against the rules`,
  description: `${c.name} is building electricity bill-audit software for Nigerian businesses with many sites: it checks every branch's bill against its tariff band, NERC's caps for estimated bills and compensation orders, logs supply hours, and drafts disputes to the DisCo. No hardware. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Every electricity bill, <em>checked against the rules.</em></h1>
      <p class="lede">${c.name} helps businesses with many grid-connected sites in Nigeria check every branch's electricity bill against its tariff band, NERC's caps and compensation orders, and the hours of supply it actually got. Overcharges and missed credits become dispute letters your team reviews and sends. No meters or hardware to install.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional pharmacy chain with ten branches.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('building')}Bank branch networks</li>
      <li>${icon('receipt')}Pharmacy &amp; supermarket chains</li>
      <li>${icon('fuel')}Restaurant chains</li>
      <li>${icon('users')}School &amp; clinic groups</li>
      <li>${icon('layers')}Facility managers</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Every bill read</b><p>Postpaid bills, token receipts and photos. ${badge('dev')}</p></div>
      <div class="hl"><b>Every charge tested</b><p>Against the band, the tariff and the caps. ${badge('dev')}</p></div>
      <div class="hl"><b>Every outage logged</b><p>Hours supplied, against hours promised. ${badge('dev')}</p></div>
      <div class="hl"><b>Every dispute tracked</b><p>From the letter to the credit on the bill. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>Bills are complex. <em>Checking them is nobody's job.</em></h2>
      <p class="lede">A business with forty branches gets forty bills a month, from several DisCos, on different bands, some estimated. Finance pays them; few teams have time to check each one against the rules.</p></div>
    <div class="facts-grid f4">
      ${STATS.map((s) => `<article class="fact reveal"><b>${esc(s.figure)}</b><p>${esc(s.text)}</p><span class="src">${statLinks(s)}</span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">The rules</span><h2>The rules exist. <em>They just aren't checked.</em></h2><p class="lede">NERC sets what each band must deliver, caps what estimated bills can charge, and orders compensation when supply falls short. ${esc(c.name)} turns those rules into checks on every bill.</p></div>
    <div class="grid g-2">
      ${RULES.map((r) => `<div class="card reveal"><h3>${esc(r.title)}</h3><p class="muted">${esc(r.text)}</p><p class="small mb-0">${statLinks(r)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From paying every bill <em>to checking every bill.</em></h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Bills arrive by email, paper and SMS, and get paid.</span></li>
        <li>${icon('x')}<span>Nobody compares the rate with the band's tariff.</span></li>
        <li>${icon('x')}<span>Outages are remembered, not recorded.</span></li>
        <li>${icon('x')}<span>Estimated bills go unquestioned.</span></li>
        <li>${icon('x')}<span>Compensation orders pass by unnoticed.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Every bill and token receipt in one place.</span></li>
        <li>${icon('check')}<span>Each charge tested against the band and tariff.</span></li>
        <li>${icon('check')}<span>Supply hours logged by voice note or a quick form.</span></li>
        <li>${icon('check')}<span>Estimated bills checked against the feeder cap.</span></li>
        <li>${icon('check')}<span>Disputes drafted with evidence, and tracked.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five parts, one audit.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#bill-capture"><div class="ico">${icon('receipt')}</div><h3>Bill &amp; token capture</h3><p class="muted">Branches forward bills or snap photos; the account, band, kWh, rate and charges are read out.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#tariff-check"><div class="ico c">${icon('scale')}</div><h3>Tariff &amp; band check</h3><p class="muted">Each charge tested against the band, the tariff order and, for estimated bills, the feeder cap.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#supply-ledger"><div class="ico">${icon('clock')}</div><h3>Supply-hours ledger</h3><p class="muted">Outages logged by voice note or form, compared with the hours the band promises.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#dispute-packs"><div class="ico c">${icon('doc')}</div><h3>Dispute packs</h3><p class="muted">An evidence-backed letter to the DisCo, tracked through to a credit or escalation.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#portfolio"><div class="ico">${icon('chart')}</div><h3>Portfolio view</h3><p class="muted">Spend per site, findings, and money recovered, across every branch.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it on sample bills</h3><p class="muted">Ten fictional branches: review findings, log outages, draft and track disputes.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>From a bill <em>to a credit.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Collect</h3><p>Bills and token receipts from every branch.</p></li>
      <li><h3>Log</h3><p>Outages, by voice note or a quick form.</p></li>
      <li><h3>Check</h3><p>Rate, band, caps, charges and compensation.</p></li>
      <li><h3>Decide</h3><p>Your team confirms or clears each finding.</p></li>
      <li><h3>Dispute</h3><p>Letters drafted, sent by you, tracked to the end.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Tariff &amp; band check</span>
      <h2>The wrong rate, <em>caught on the first bill.</em></h2>
      <p class="lede">A site billed at an old Band A rate, a charge that isn't in the tariff order, an estimated bill above the feeder's cap: each is small on one bill and large across a network over a year.</p>
      <a class="arrow-link" href="/demo/#/site/S02">See a bill check in the demo</a>
    </div>
    <div class="reveal">${billVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${hoursVisual()}</div>
    <div>
      <span class="label">Supply-hours ledger</span>
      <h2>Paying for Band A? <em>Check you got Band A.</em></h2>
      <p class="lede">Branch staff log outages in seconds. ${esc(c.name)} compares the hours each site got with what its band promises, and flags long shortfalls that may mean the site should be billed on a lower band.</p>
      <a class="arrow-link" href="/product/#supply-ledger">How the ledger will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Dispute packs</span>
      <h2>A finding is only worth something <em>once it's credited.</em></h2>
      <p class="lede">For each confirmed finding, ${esc(c.name)} drafts a letter to the DisCo with the bill, the rule and your supply log attached, then tracks it until the credit appears or the complaint goes to NERC's Forum Office.</p>
      <a class="arrow-link" href="/demo/#/disputes">See disputes in the demo</a>
    </div>
    <div class="reveal">${disputeVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How multi-site businesses handle bills today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of handling electricity bills</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Pay and file</th><th scope="col">Metering hardware</th><th scope="col">General bill-audit software</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Checks charges against Nigerian bands and tariffs</th><td>${no()}</td><td>${part('Some')}</td><td>${no('Built for other markets')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Checks estimated bills against NERC caps</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Tracks hours supplied against the band</th><td>${no()}</td><td>${yes()}</td><td>${no()}</td><td class="col-us">${yes('From staff logs')}</td></tr>
          <tr><th scope="row">Drafts and tracks disputes with the DisCo</th><td>${no()}</td><td>${no()}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Works without installing anything on site</th><td>${yes()}</td><td>${no()}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual products differ. Metering hardware measures supply directly and can sit alongside ${esc(c.name)}. ${esc(c.name)}'s column describes the product being built. ${esc(LIMIT_NOTE)}</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads and drafts. <em>The rules decide.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads bills, token receipts and photos.</li><li>Turns outage voice notes into log entries.</li><li>Explains each finding in plain words.</li><li>Drafts dispute letters for your review.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Decide whether a charge is wrong: fixed rules do.</li><li>Invent a rule, rate or order.</li><li>Send anything to a DisCo without your team.</li><li>Promise a refund or credit.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${portfolioVisual()}<p class="mock-caption">Every amount traces back to a bill line and a rule.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Your data</span><h2>Your bills stay yours.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private to your business</h3><p class="muted">Bills, account numbers and site details are visible only to the people you invite.</p></div>
      <div class="card reveal"><div class="ico c">${icon('ban')}</div><h3>Never sold or shared</h3><p class="muted">Your data is not shared with DisCos, other customers or used to train AI models.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Reviewed under Nigerian law</h3><p class="muted">Data protection under the Nigeria Data Protection Act 2023 will be reviewed with advisers before the first pilot.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal"><div class="plans" style="grid-template-columns:1fr"><div class="plan featured"><span class="ribbon">Pricing model</span><h3>Not decided yet</h3><p class="for">Pilots will test a yearly price per site, with an optional share of money actually recovered.</p><p class="small muted mb-0">${icon('info')} No prices are set. Nothing is charged today.</p></div></div></div>
    <div>
      <span class="label">Pricing</span>
      <h2>Priced against <em>what it finds.</em></h2>
      <p class="lede">${esc(c.name)} has to be worth far more than it costs. Whether one corrected bill can pay for a year is exactly what the pilots will test.</p>
      <a class="arrow-link" href="/pricing/">See the pricing page</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
