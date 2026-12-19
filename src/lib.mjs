// Shared layout, icons and product visuals for the Tarivo site build.
import { CUSTOMER, MONTH, TODAY, SITES, DISCOS, BANDS, RATES, freshState, siteById, account, meterLabel, bill, flags, supply, totals, letter, statusChip, billCard, hoursChart, flagList, packTrack, siteRows, ngn, kwh } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6.5v11"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  panel: '<path d="M4 6h16l-2 10H2z"/><path d="M3 11h16M8 6l-2 10M14 6l-2 10M10 16v4M6 20h8"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M6 10v4M10 10v4"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M6 9h6"/><path d="M14 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a bill with a volt bolt across its corner ---------------- */
export const LOGO_SVG = '<rect width="32" height="32" rx="8" fill="#0b2529"/><path d="M7.5 5.5h11.5l4 4v17h-15.5z" fill="none" stroke="#9fd8d1" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 12.5h8.5M11 16.5h5.5" stroke="#9fd8d1" stroke-width="1.8" stroke-linecap="round"/><path d="M23.6 14.2l-6 8.4h4l-1.6 6 6.4-8.8h-4.1z" fill="#f2b705" stroke="#0b2529" stroke-width="1.1" stroke-linejoin="round"/>';
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${LOGO_SVG}</svg>`;
}
const wordmark = '<span class="wordmark">Tari<b>vo</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Every electricity bill, checked against the rules. ${esc(c.name)} helps businesses with many sites in ${esc(c.firstMarket)} find overcharges and missed compensation on their DisCo bills, and dispute them.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#bill-capture">Bill &amp; token capture</a></li><li><a href="/product/#tariff-check">Tariff &amp; band check</a></li><li><a href="/product/#supply-ledger">Supply-hours ledger</a></li><li><a href="/product/#dispute-packs">Dispute packs</a></li><li><a href="/product/#portfolio">Portfolio view</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#banks">Bank branch networks</a></li><li><a href="/solutions/#retail">Pharmacy &amp; supermarket chains</a></li><li><a href="/solutions/#restaurants">Restaurant chains</a></li><li><a href="/solutions/#schools-health">Schools &amp; clinics</a></li><li><a href="/solutions/#facility-managers">Facility managers</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. It is not connected to or endorsed by NERC or any DisCo. Its findings are for your team to review; it cannot guarantee a refund or credit. The demo runs on a fictional business, bills and sample tariff rates.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: "Every electricity bill, checked against the rules.",
    description: "Tarivo is building electricity bill-audit software for businesses with many grid-connected sites in Nigeria. It reads each branch's postpaid bills, prepaid token receipts and outage logs, checks charges against the site's tariff band, NERC's energy caps for estimated bills and compensation orders, and drafts evidence-backed disputes to the distribution company for the customer's team to review and send. It needs no on-site hardware.",
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b2529">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Source+Sans+3:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = "Audit a quarter of your bills with us", text = "We are looking for businesses in Nigeria with ten or more grid-connected sites to run our checks on real bills, and tell us where they are wrong.") {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-accent" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const ST = freshState();
const mock = (title, label, body) => `<div class="mock" role="img" aria-label="${esc(label)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const siteHead = (s) => `<div class="site-head"><span class="site-no">${s.id}</span><div><b>${esc(s.name)}, ${esc(s.city)}</b><span class="reg">${esc(DISCOS[s.disco])} · Band ${s.band} · ${esc(meterLabel(s).toLowerCase())}</span></div></div>`;
const LBL = { claim: 'Money to claim', review: 'To review', ok: 'No issues' };

export function counts() {
  const rows = siteRows(ST);
  const n = (k) => rows.filter((x) => x.status === k).length;
  return { rows, t: totals(ST), claim: n('claim'), review: n('review'), ok: n('ok') };
}

export function heroCard() {
  const { rows, t, claim } = counts();
  const top = rows.filter((r) => r.fs.length).sort((a, b) => b.fs.reduce((x, f) => x + f.amount, 0) - a.fs.reduce((x, f) => x + f.amount, 0)).slice(0, 5);
  return mock(`${CUSTOMER.name} · ${MONTH} bills`, `Sample audit of ${MONTH} bills for a fictional pharmacy chain with ${SITES.length} branches: ${ngn(t.spend)} billed, ${ngn(t.flagged)} flagged as possible overcharges or missed compensation at ${claim} branches, ${t.toReview} findings to review.`,
    `<div class="counts"><div class="c-n"><b>${SITES.length}</b><span>branches checked</span></div><div class="c-r"><b>${ngn(t.flagged)}</b><span>flagged to claim</span></div><div class="c-g"><b>${t.toReview}</b><span>findings to review</span></div></div>
    <ul class="site-list">${top.map(({ s, fs, status }) => `<li><span><b>${esc(s.name)}, ${esc(s.city)}</b><span class="meta">${esc(fs[0].title)}</span></span><span class="num">${fs.some((f) => f.amount) ? ngn(fs.reduce((x, f) => x + f.amount, 0)) : '–'}</span>${statusChip(status)}</li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">Fictional business, DisCos and bills; sample tariff rates.</p>`);
}

export function billVisual() {
  const s = siteById('S02');
  return mock('Tariff &amp; band check', `Sample bill check for a fictional Band A branch billed at ₦225.00 per kWh instead of the sample Band A rate of ₦${RATES.A.toFixed(2)}.`,
    `${siteHead(s)}${billCard(s)}<div class="mt-1">${flagList(s, ST)}</div>`);
}

export function capVisual() {
  const s = siteById('S04');
  return mock('Estimated-bill cap check', `Sample check for a fictional unmetered branch billed ${kwh(s.kwh)} against a feeder energy cap of ${kwh(s.cap)}.`,
    `${siteHead(s)}${billCard(s)}<div class="mt-1">${flagList(s, ST)}</div>`);
}

export function hoursVisual() {
  const s = siteById('S03'), sp = supply(s, ST);
  return mock('Supply-hours ledger', `Sample supply log for a fictional Band A branch: average ${sp.avg.toFixed(1)} hours a day, ${sp.longest} days in a row below the 20-hour minimum.`,
    `${siteHead(s)}${hoursChart(s, ST)}<div class="mt-1">${flagList(s, ST)}</div>`);
}

export function creditVisual() {
  const s = siteById('S08');
  return mock('Compensation check', 'Sample check for a fictional Band A branch whose feeder logged under 18 hours a day in February and March 2026, with no compensation credit seen on its bills.',
    `${siteHead(s)}${flagList(s, ST)}`);
}

export function disputeVisual() {
  const s = siteById('S02');
  const st = { ...ST, decisions: { 'S02-rate': { d: 'confirm' } } };
  return mock('Dispute pack', 'Sample dispute letter drafted for a fictional branch overcharged on its tariff rate, with the stages it moves through until the credit appears.',
    `${packTrack('draft')}<pre class="letter mt-1">${esc(letter(s, st))}</pre>`);
}

export function portfolioVisual() {
  const { rows, t } = counts();
  return mock('Portfolio view', `Sample portfolio of ${SITES.length} fictional branches: ${ngn(t.spend)} billed in ${MONTH}, ${ngn(t.flagged)} flagged.`,
    `<table class="ledger cost"><caption class="sr-only">Sample spend and findings by branch</caption><thead><tr><th scope="col">Branch</th><th scope="col">Billed</th><th scope="col">Flagged</th></tr></thead><tbody>${rows.map(({ s, b, fs }) => { const a = fs.reduce((x, f) => x + f.amount, 0); return `<tr class="${a ? 'flag' : ''}"><th scope="row">${esc(s.name)}<span class="reg">${esc(s.city)} · Band ${s.band}</span></th><td>${ngn(b.total)}</td><td${a ? ' class="neg"' : ''}>${a ? ngn(a) : fs.length ? 'review' : '–'}</td></tr>`; }).join('')}
      <tr class="total"><th scope="row">All branches</th><td>${ngn(t.spend)}</td><td>${ngn(t.flagged)}</td></tr></tbody></table>`);
}

export { CUSTOMER, MONTH, TODAY, SITES, DISCOS, BANDS, RATES, LBL };
