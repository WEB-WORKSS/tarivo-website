import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, data and honest limits',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep each business's bills, account numbers and site data private, base every finding on a named rule, never send a dispute without your team, and never promise a refund, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Your bills stay yours. <em>Every finding shows its rule.</em></h1>
    <p class="lede">Businesses will trust ${esc(c.name)} with account numbers, site addresses and what they spend on power, and may take disputes to a DisCo on the strength of its findings. These are the rules it is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Private to your business</h3><p>Bills, account numbers, site details and supply logs are visible only to the people you invite, including any facility manager you choose to work with.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>Never shared or used for training</h3><p>Your data is not shared with DisCos, other customers or anyone else, not sold, and not used to train AI models.</p></div>
      <div class="card"><div class="ico">${icon('doc')}</div><h3>Every finding names its rule</h3><p>Each finding shows the bill line, the tariff order or directive it relies on, and when that rule was last reviewed.</p></div>
      <div class="card"><div class="ico c">${icon('alert')}</div><h3>No promises of refunds</h3><p>${esc(c.name)} never says a dispute will succeed. The DisCo, and if needed NERC, decides.</p></div>
      <div class="card"><div class="ico">${icon('user')}</div><h3>Your team sends, not us</h3><p>${esc(c.name)} drafts letters. It never sends a dispute or contacts a DisCo on your behalf unless your team chooses to send it.</p></div>
      <div class="card"><div class="ico c">${icon('scale')}</div><h3>Says when it isn't sure</h3><p>When a bill can't be read clearly, or no rule clearly applies, ${esc(c.name)} says so and asks a person to check.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read bills and receipts, Amazon Transcribe for outage voice notes, and Amazon Bedrock to explain findings and draft letters. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read bills, token receipts and photos.</li><li>Turn voice notes into log entries.</li><li>Explain findings in plain words.</li><li>Draft dispute letters for your review.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Decide what's wrong: checks are fixed rules.</li><li>Invent a rate, rule or order.</li><li>Promise a refund or credit.</li><li>Send or contact anyone on your behalf.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Names, phone numbers and emails of the people who use it</th><td>Sign-in, outage logging and reminders</td><td>Used only to run the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">Bills, token receipts and account numbers</th><td>The tariff and band checks</td><td>Stored as received, encrypted; private to the business</td></tr>
          <tr><th scope="row">Site names and addresses</th><td>Matching bills to sites and DisCos</td><td>Private to the business</td></tr>
          <tr><th scope="row">Outage logs and voice notes</th><td>The supply-hours ledger</td><td>Voice notes kept only as long as needed to check the log entry; private to the business</td></tr>
          <tr><th scope="row">Dispute letters and replies</th><td>Tracking each dispute</td><td>Private to the business</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not checked a real bill; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>The rule table.</b> The demo uses sample rates. The real rules have to be built from each DisCo's current NERC tariff order and directives, and kept up to date.</span></li>
      <li>${icon('clock')}<span><b>Reading accuracy.</b> How often bills from each DisCo are read correctly hasn't been measured.</span></li>
      <li>${icon('clock')}<span><b>Acting for customers.</b> Whether a letter of authority or a NERC process step is needed to dispute bills on a customer's behalf still has to be confirmed.</span></li>
      <li>${icon('clock')}<span><b>Legal review.</b> Data protection obligations under the Nigeria Data Protection Act 2023 still have to be reviewed with advisers.</span></li>
      <li>${icon('clock')}<span><b>Hosting and certifications.</b> The AWS Region isn't chosen, and ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about your data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
