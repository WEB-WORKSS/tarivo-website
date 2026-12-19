import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample electricity bills',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: a fictional pharmacy chain with ten branches. Review findings on each bill, log outages, and draft and track disputes with the DisCo.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Check ten branches' bills. <em>On sample data.</em></h1>
    <p class="lede">A fictional pharmacy chain has ten branches on three DisCos. Open a branch to see its bill checked against its band and the sample tariff, add findings to a dispute or clear them, log an outage, and follow each dispute through to a credit.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The business, branches, the three DisCo names, account numbers (they start with “SAMPLE-”), bills, kWh, supply logs and amounts are all fictional; real cities are used only for setting. The tariff rates and feeder caps are sample figures, not any DisCo's current rates. The band hours follow NERC's service-based tariff. No bill is read, no voice note is transcribed and no AI runs: every result comes from fixed rules and templates. Nothing is sent to any DisCo or to NERC. ${c.name} is itself in development. Your changes are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on your own bills?</h2><p>We're looking for businesses in Nigeria with ten or more sites for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-accent" href="/contact/?plan=network">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=pilot">Become a pilot partner</a></div>
    </div>
  </div>
</section>
`
});
