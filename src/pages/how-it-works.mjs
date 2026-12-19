import { icon, esc, ctaBand, portfolioVisual, billVisual, hoursVisual, creditVisual, disputeVisual, capVisual } from '../lib.mjs';
import { LIMIT_NOTE, URLS } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from a branch bill to a credit',
  crumb: 'How it works',
  description: `How ${c.name} will work: collect bills and token receipts from every branch, log outages, check each charge against the band, tariff, caps and compensation orders, confirm findings, and send and track disputes with the DisCo.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps <em>from a bill to a credit.</em></h1>
    <p class="lede">This is how a month of bills will move through ${esc(c.name)}, from the branch to a dispute your team sends. Everything shown is in development; the visuals come from the demo, with a fictional business, bills and sample tariff rates.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Collect every bill', 'Branches forward postpaid bills by email or send photos of bills and prepaid token receipts. Each one is read and filed under its site.', ['Account number, band, meter type, kWh, rate and charges read out.', 'Sites with no bill this month listed.', 'The original kept as evidence.'], portfolioVisual())}
    ${step(2, 'Log supply hours', 'Staff log each outage by voice note or a quick form. The log builds a daily record of hours supplied at every site.', ['A few seconds per outage.', 'Compared with the hours the band promises.', 'Kept as evidence for disputes.'], hoursVisual())}
    ${step(3, 'Check against the rules', 'Fixed rules test each bill: the rate for the band, approved charges only, the feeder cap for estimated bills, sudden jumps, and any compensation order that applies.', ['Each finding cites the rule and the bill line.', 'Money to claim, or a question to ask.', 'Rates taken from the DisCo\'s current tariff order.'], `${billVisual()}<div class="mt-2">${capVisual()}</div>`)}
    ${step(4, 'Your team decides', 'Every finding goes to your team. Confirm it to add it to a dispute, or clear it with a reason, such as the DisCo already corrected it.', ['Nothing is disputed without a person agreeing.', 'Cleared findings keep their reason.', 'Compensation credits checked against the bills that follow.'], creditVisual())}
    ${step(5, 'Dispute and track', `${esc(c.name)} drafts the letter to the DisCo with the evidence attached. Your team sends it, and ${esc(c.name)} tracks it until the credit appears, or the complaint goes to NERC's Forum Office.`, ['Edit the letter before you send it.', 'Reply and credit dates recorded.', 'Money recovered shown in the portfolio view.'], disputeVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">The hard parts</span>
      <h2>What bill checks can't settle.</h2>
      <p class="lede">${esc(c.name)} is designed around the limits of checking from documents, and says so.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>It isn't NERC or a DisCo.</b> ${esc(LIMIT_NOTE)}</span></li>
      <li>${icon('check')}<span><b>Rules change often.</b> Tariff orders and directives are updated through the year. Every check has to name the order it relies on and when it was last reviewed.</span></li>
      <li>${icon('check')}<span><b>Bills differ.</b> Each DisCo lays out its bills differently. Reading them reliably will take ongoing work, and uncertain readings go to a person.</span></li>
      <li>${icon('check')}<span><b>Logs depend on branches.</b> The supply ledger is only as good as the outages staff record. Metering hardware, where a site has it, gives a firmer record.</span></li>
      <li>${icon('check')}<span><b>Recovery isn't guaranteed.</b> NERC reported that 46.24% of the complaints made directly to it in 2025 were resolved (<a class="text-link" href="${URLS.complaints}" rel="noopener" target="_blank">Legit.ng</a>). ${esc(c.name)} has to be useful even when a DisCo says no.</span></li>
    </ul>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo has ten fictional branches: review the findings, log an outage, and draft and track a dispute.')}
`
});
