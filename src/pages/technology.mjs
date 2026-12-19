import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose]
const SERVICES = [
  ['Amazon Textract', 'Reads fields and tables from bill PDFs, photos and prepaid token receipts: account, band, kWh, rate, arrears and charges.'],
  ['Amazon Bedrock', 'Explains findings in plain words, drafts dispute letters for review, and sorts incoming documents by type.'],
  ['Amazon Transcribe', 'Turns branch staff voice notes about outages into structured supply-log entries.'],
  ['AWS Lambda', 'Runs the tariff, band, cap and compensation rules, and the scheduled monthly audits.'],
  ['Amazon API Gateway', 'Secure API for the web app, photo uploads and outage logs.'],
  ['Amazon S3', 'Stores original bills, receipts and dispute evidence packs.'],
  ['Amazon DynamoDB', 'Stores sites, meters, bill lines, outage logs, findings and dispute status.'],
  ['Amazon SES', 'Receives bills that branches forward by email. It is not used to send disputes: your team sends those.'],
  ['Amazon Cognito', 'Sign-in for each customer and for facility managers working for several clients, with each customer\'s data kept separate.'],
  ['AWS KMS', 'Manages the keys that encrypt stored bills and logs.'],
  ['Amazon EventBridge Scheduler', 'Starts the monthly audit and reminds branches whose bills are missing.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alarms for the service, and a record of administrative actions.']
];
const FROM_CONCEPT = 7;

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract to read bills and token receipts, Amazon Transcribe for outage voice notes, AWS Lambda for the tariff and band rules, Amazon Bedrock to explain findings and draft dispute letters, and S3, DynamoDB and API Gateway behind the web app. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for checking every bill.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no bill or receipt is read, no voice note is transcribed, no AI runs, and nothing is uploaded or sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a bill would be checked.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 520" role="img" aria-labelledby="arch-t arch-d" font-family="Source Sans 3, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Branch staff send photos of bills and token receipts and outage voice notes, and the facilities team works in the web app, both through Amazon API Gateway with sign-in through Amazon Cognito. Bills forwarded by email arrive through Amazon SES. AWS Lambda runs the rules, using a maintained table of tariff orders and NERC directives. Lambda uses Amazon Textract to read bills, Amazon Transcribe to turn voice notes into log entries, and Amazon Bedrock to explain findings and draft dispute letters. Bills and evidence are stored in Amazon S3, encrypted with AWS KMS, and sites, bill lines, logs and disputes are kept in Amazon DynamoDB. Amazon EventBridge Scheduler starts monthly audits. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5a6e76"/></marker></defs>
        <g fill="#fff" stroke="#c3d0cd" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="66" rx="10"/><rect x="20" y="150" width="160" height="66" rx="10"/><rect x="20" y="300" width="160" height="66" rx="10" fill="#dcf1ee"/>
          <rect x="220" y="95" width="170" height="66" rx="10"/><rect x="220" y="230" width="170" height="66" rx="10"/><rect x="220" y="345" width="170" height="66" rx="10"/>
          <rect x="425" y="146" width="170" height="70" rx="10"/>
          <rect x="640" y="20" width="320" height="62" rx="10"/><rect x="640" y="104" width="320" height="62" rx="10"/><rect x="640" y="188" width="320" height="62" rx="10"/><rect x="640" y="272" width="320" height="62" rx="10"/><rect x="640" y="356" width="320" height="62" rx="10"/>
          <rect x="425" y="440" width="535" height="52" rx="10"/>
        </g>
        <g font-size="14" font-weight="700" fill="#0b2529">
          <text x="100" y="70" text-anchor="middle">Branch staff</text><text x="100" y="180" text-anchor="middle">Facilities team</text><text x="100" y="330" text-anchor="middle">Tariff orders</text>
          <text x="305" y="125" text-anchor="middle">API Gateway</text><text x="305" y="260" text-anchor="middle">Amazon SES</text><text x="305" y="375" text-anchor="middle">EventBridge Scheduler</text>
          <text x="510" y="178" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="48" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="132" text-anchor="middle">Amazon Transcribe</text>
          <text x="800" y="216" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="300" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="384" text-anchor="middle">Amazon DynamoDB</text>
          <text x="692" y="471" text-anchor="middle">Cognito · CloudWatch · CloudTrail: sign-in, monitoring, audit</text>
        </g>
        <g font-size="12" fill="#5a6e76">
          <text x="100" y="90" text-anchor="middle">photos, voice notes</text>
          <text x="100" y="200" text-anchor="middle">web app, reviews</text>
          <text x="100" y="350" text-anchor="middle">and NERC directives</text>
          <text x="305" y="145" text-anchor="middle">app, uploads, logs</text>
          <text x="305" y="280" text-anchor="middle">forwarded bills</text>
          <text x="305" y="395" text-anchor="middle">monthly audits</text>
          <text x="510" y="198" text-anchor="middle">rules · audits</text>
          <text x="800" y="68" text-anchor="middle">bills and token receipts</text>
          <text x="800" y="152" text-anchor="middle">outage voice notes</text>
          <text x="800" y="236" text-anchor="middle">explanations, draft letters</text>
          <text x="800" y="320" text-anchor="middle">originals and evidence</text>
          <text x="800" y="404" text-anchor="middle">sites, bill lines, logs, disputes</text>
        </g>
        <g stroke="#5a6e76" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 73 C200 73 200 122 218 122"/>
          <path d="M180 92 C200 92 200 252 218 252"/>
          <path d="M180 183 C200 183 200 136 218 136"/>
          <path d="M180 333 C470 333 510 300 510 218" stroke-dasharray="5 4"/>
          <path d="M390 128 C408 128 405 170 423 170"/>
          <path d="M390 262 C408 262 405 196 423 196"/>
          <path d="M390 378 C412 378 412 208 423 208"/>
          <path d="M595 160 C618 160 618 51 638 51"/><path d="M595 168 C620 168 620 135 638 135"/><path d="M595 180 C620 180 620 219 638 219"/><path d="M595 196 C620 196 620 303 638 303"/><path d="M595 208 C618 208 618 387 638 387"/>
        </g>
        <g fill="#0f6e6a" font-size="11" font-weight="700"><text x="20" y="510">All services: Proposed · Shaded: outside source · Dashed: maintained rule table, not live look-ups · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="table-note">The first ${FROM_CONCEPT} services are the core of the plan. The rest cover email intake, sign-in, encryption, scheduling and monitoring. There is no connection to any DisCo's systems: ${esc(c.name)} works from the documents customers already receive.</p>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Rules decide, AI explains</h3><p>Whether a charge is wrong is decided by fixed rules tied to a tariff order or directive and a review date. AI reads documents and writes text; it doesn't decide what's wrong.</p></div>
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Every finding has evidence</h3><p>Each finding links to the bill line, the rule and the supply log behind it, so a dispute letter can carry its own proof.</p></div>
      <div class="card reveal"><div class="ico">${icon('plug')}</div><h3>No hardware</h3><p>It works from bills, receipts and staff logs. Where a site has metering hardware, that data can be added later as firmer evidence.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Keeping the rules current</h3><p class="muted mb-0">Tariff orders and directives change through the year. Who maintains the rule table, and how quickly changes are reviewed, has to be settled before launch.</p></div>
      <div class="card"><h3>Reading accuracy</h3><p class="muted mb-0">There are eleven or more DisCos, each with its own bill layout. How reliably bills can be read from emails and photos hasn't been measured. Pilots will measure it.</p></div>
      <div class="card"><h3>Branch discipline</h3><p class="muted mb-0">The supply ledger depends on staff logging outages. How to make that easy enough to stick is a pilot question.</p></div>
      <div class="card"><h3>Hosting</h3><p class="muted mb-0">The AWS Region for customer data is not chosen yet.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for businesses in Nigeria with ten or more sites, willing to compare our findings with their own bill reviews.')}
`
});
