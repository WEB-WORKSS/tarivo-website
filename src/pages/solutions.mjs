import { icon, esc, ctaBand, heroCard, billVisual, hoursVisual, capVisual, portfolioVisual, creditVisual } from '../lib.mjs';
import { STATS, URLS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const src = (s) => `(<a class="text-link" href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>)`;

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: bank branches, pharmacy and supermarket chains, restaurants, schools, clinics and facility managers',
  crumb: 'Who it\'s for',
  description: `${c.name} is for finance, procurement and facility teams at Nigerian businesses with ten or more grid-connected sites: bank branch networks, pharmacy and supermarket chains, restaurant chains, school and clinic groups, and facility-management firms.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For businesses <em>with many meters.</em></h1>
    <p class="lede">${esc(c.name)} is built for organisations with ten or more grid-connected sites, where nobody has time to check every bill. Jump to: <a class="text-link" href="#banks">bank branch networks</a>, <a class="text-link" href="#retail">pharmacy &amp; supermarket chains</a>, <a class="text-link" href="#restaurants">restaurant chains</a>, <a class="text-link" href="#schools-health">schools &amp; clinics</a>, <a class="text-link" href="#facility-managers">facility managers</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'banks', 'building', 'Bank branch networks',
      'Banks and microfinance banks with branches across several DisCo areas, many on Band A for long opening hours.',
      'Dozens of branch bills a month, paid centrally. A branch billed at the wrong rate, or on Band A without Band A supply, can go unnoticed for months.',
      'Branch admin staff forward bills and log outages; the facilities team reviews findings and sends disputes from one place.',
      'A monthly check of every branch bill, with an audit trail finance can rely on.',
      billVisual(), `<a class="arrow-link" href="/contact/?plan=network">Talk to us about a branch network</a>`)}
    ${seg(c, 'retail', 'receipt', 'Pharmacy &amp; supermarket chains',
      'Chains running many stores, often with cold storage and long hours.',
      'Electricity is a large cost per store, and some stores sit on unmetered accounts with estimated bills. In October 2026 about 4.56 million customers were still without meters ' + src(STATS[0]) + '.',
      'Each store\'s bills and token receipts in one place; estimated bills checked against the feeder\'s energy cap.',
      'Overcharges found store by store, and the evidence to dispute them.',
      capVisual(), `<a class="arrow-link" href="/contact/?plan=network">Audit your stores with us</a>`)}
    ${seg(c, 'restaurants', 'fuel', 'Restaurant chains',
      'Quick-service restaurants and food chains with kitchens that run all day.',
      'Outages push kitchens onto generators while the grid bill still assumes the band\'s hours were delivered.',
      'Shift managers log outages in seconds; supply hours are compared with the band at every outlet.',
      'A record of hours supplied that supports downgrade requests and compensation claims.',
      hoursVisual(), `<a class="arrow-link" href="/contact/?plan=network">Log supply across your outlets</a>`)}
    ${seg(c, 'schools-health', 'users', 'School &amp; clinic groups',
      'Private school groups, and hospital and clinic chains, with many campuses or facilities.',
      'Small finance teams, many bills, and little time to follow up compensation orders such as NERC/2026/002 for Band A customers ' + `(<a class="text-link" href="${URLS.comp}" rel="noopener" target="_blank">BusinessDay</a>)` + '.',
      'Compensation orders checked against each site\'s supply log, and credits watched for on the bills that follow.',
      'Credits you were owed, noticed and followed up.',
      creditVisual(), `<a class="arrow-link" href="/contact/?plan=network">Check your sites with us</a>`)}
    ${seg(c, 'facility-managers', 'layers', 'Facility-management firms',
      'Firms that run many buildings for their clients and manage the utility bills.',
      'Each client wants proof that bills are checked and disputes are followed through.',
      'One workspace per client, with the same checks, and a portfolio view to report from.',
      'A service you can show clients: money found, disputes sent, credits recovered.',
      portfolioVisual(), `<a class="arrow-link" href="/contact/?plan=fm">Ask about client workspaces</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The figures on this page describe Nigeria's electricity market and NERC's rules, not results from ${esc(c.name)}, which has no customers yet. The visuals use a fictional business, DisCos and bills, with sample tariff rates. ${esc(c.name)} works alongside metering hardware if you have it.</p></div>
  </div>
</section>

${ctaBand()}
`
});
