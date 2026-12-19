// Tarivo sample data and checks, shared by the build (page visuals) and the in-browser demo.
// Everything here is fictional: the business, its branches, the three DisCo names, account
// numbers, bills, kWh, supply logs and amounts. The tariff rates are sample figures for the demo;
// real rates are set in each DisCo's NERC tariff order. The band hours (A 20, B 16, C 12, D 8,
// E 4 a day) follow NERC's service-based tariff. Nothing is read, uploaded, sent or filed, and
// no AI runs.

export const CUSTOMER = { name: 'Northgate Pharmacies', short: 'Northgate' };
export const MONTH = 'November 2026';
export const TODAY = '15 December 2026';
export const DAYS = 30;
export const VAT = 0.075;
export const DEFAULTS = { spike: 40 };
export const SPIKES = [25, 40, 75];
export const DOWNGRADE_DAYS = 7;

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const ngn = (n) => '₦' + Math.round(n).toLocaleString('en-NG');
export const kwh = (n) => Math.round(n).toLocaleString('en-NG') + ' kWh';
const fix1 = (n) => (Math.round(n * 10) / 10).toFixed(1);

/* ---------------- Rules ---------------- */
export const DISCOS = { CD: 'Coastal DisCo', RD: 'Riverline DisCo', HD: 'Highland DisCo' };
export const BANDS = { A: 20, B: 16, C: 12, D: 8, E: 4 };
// Sample energy rates in naira per kWh, the same for all three fictional DisCos.
export const RATES = { A: 209.5, B: 64.1, C: 52.7, D: 43.3, E: 43.3 };

/* ---------------- Sites ---------------- */
// hours: [mean, spread] for generated daily supply, or a fixed pattern.
export const SITES = [
  { id: 'S01', name: 'Yaba', city: 'Lagos', disco: 'CD', band: 'A', meter: 'postpaid', kwh: 3120, prev: 3010, rate: 209.5, hours: [21.6, 1.4] },
  { id: 'S02', name: 'Lekki Phase 1', city: 'Lagos', disco: 'CD', band: 'A', meter: 'postpaid', kwh: 4480, prev: 4390, rate: 225, hours: [21.8, 1.2] },
  { id: 'S03', name: 'Allen Avenue', city: 'Lagos', disco: 'CD', band: 'A', meter: 'postpaid', kwh: 2950, prev: 3120, rate: 209.5, hours: 'short' },
  { id: 'S04', name: 'Surulere', city: 'Lagos', disco: 'CD', band: 'B', meter: 'estimated', kwh: 2100, prev: 2060, cap: 1450, rate: 64.1, hours: [17.4, 1.6] },
  { id: 'S05', name: 'Bodija', city: 'Ibadan', disco: 'RD', band: 'A', meter: 'postpaid', kwh: 2380, prev: 2310, rate: 209.5, hours: [21.1, 1.5], other: [['Meter maintenance fee', 15000]] },
  { id: 'S06', name: 'Oke-Ilewo', city: 'Abeokuta', disco: 'RD', band: 'B', meter: 'prepaid', kwh: 1610, prev: 1580, rate: 64.1, hours: [17.9, 1.6] },
  { id: 'S07', name: 'Wuse 2', city: 'Abuja', disco: 'HD', band: 'A', meter: 'postpaid', kwh: 3940, prev: 2420, rate: 209.5, hours: [21.3, 1.3] },
  { id: 'S08', name: 'Garki', city: 'Abuja', disco: 'HD', band: 'A', meter: 'postpaid', kwh: 2860, prev: 2790, rate: 209.5, hours: [21.0, 1.4],
    credit: { order: 'NERC/2026/002', feb: 16.4, mar: 17.1, avgBill: 598000 } },
  { id: 'S09', name: 'Barnawa', city: 'Kaduna', disco: 'HD', band: 'C', meter: 'postpaid', kwh: 1240, prev: 1290, rate: 52.7, hours: [13.6, 1.6] },
  { id: 'S10', name: 'Trans-Amadi', city: 'Port Harcourt', disco: 'RD', band: 'B', meter: 'estimated', kwh: 1150, prev: 1170, cap: 1200, rate: 64.1, hours: [17.2, 1.5] }
];
export const siteById = (id) => SITES.find((s) => s.id === id);
export const account = (s) => `SAMPLE-${s.disco}-${s.id.slice(1)}04`;
export const meterLabel = (s) => (s.meter === 'estimated' ? 'Unmetered, estimated bill' : s.meter === 'prepaid' ? 'Prepaid meter' : 'Postpaid meter');

/* ---------------- Supply hours ---------------- */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const half = (n) => Math.max(0, Math.min(24, Math.round(n * 2) / 2));
const BASE = {};
SITES.forEach((s, i) => {
  const r = rng(4021 + i * 97);
  BASE[s.id] = Array.from({ length: DAYS }, (_, d) => {
    if (s.hours === 'short') {
      const mean = d >= 8 && d < 20 ? 14.5 : 20.8;
      return half(mean + (r() - 0.5) * 3);
    }
    const [m, sp] = s.hours;
    const v = half(m + (r() - 0.5) * 2 * sp);
    return Math.max(v, BANDS[s.band] + (s.band === 'A' ? -0.5 : -1));
  });
});

export const freshState = () => ({ spike: DEFAULTS.spike, outages: {}, decisions: {}, packs: {} });

export function dailyHours(s, st) {
  const lost = (st && st.outages[s.id]) || {};
  return BASE[s.id].map((h, d) => half(h - (lost[d + 1] || 0)));
}
export function supply(s, st) {
  const hs = dailyHours(s, st), min = BANDS[s.band];
  let run = 0, longest = 0, below = 0;
  hs.forEach((h) => { if (h < min) { below += 1; run += 1; longest = Math.max(longest, run); } else run = 0; });
  const avg = hs.reduce((a, b) => a + b, 0) / hs.length;
  return { hs, avg, below, longest, min };
}

/* ---------------- Bills ---------------- */
export function bill(s) {
  const energy = s.kwh * s.rate, vat = energy * VAT;
  const other = (s.other || []).reduce((a, [, v]) => a + v, 0);
  return { energy, vat, other, total: energy + vat + other };
}

/* ---------------- Checks ---------------- */
// level: 'claim' (an amount to ask back) or 'review' (ask the DisCo to explain).
export function flags(s, st) {
  const out = [], b = bill(s), sp = supply(s, st), tariff = RATES[s.band];
  if (Math.abs(s.rate - tariff) > 0.005) {
    const amt = (s.rate - tariff) * s.kwh * (1 + VAT);
    out.push({ key: 'rate', level: 'claim', amount: amt, title: `Billed at ₦${s.rate.toFixed(2)}/kWh, not the Band ${s.band} rate`,
      basis: `Band ${s.band} rate in the tariff order · sample rate ₦${tariff.toFixed(2)}/kWh`,
      text: `${kwh(s.kwh)} at ₦${s.rate.toFixed(2)} instead of ₦${tariff.toFixed(2)}, plus VAT on the difference.` });
  }
  if (s.meter === 'estimated' && s.cap && s.kwh > s.cap) {
    const amt = (s.kwh - s.cap) * s.rate * (1 + VAT);
    out.push({ key: 'cap', level: 'claim', amount: amt, title: `Estimated bill ${kwh(s.kwh - s.cap)} above the feeder's energy cap`,
      basis: `NERC energy cap for estimated bills · sample cap ${kwh(s.cap)}`,
      text: `Unmetered site billed ${kwh(s.kwh)} against a cap of ${kwh(s.cap)} for its feeder. NERC directs DisCos to adjust bills above the cap.` });
  }
  if (s.band === 'A' && sp.longest >= DOWNGRADE_DAYS) {
    const amt = (RATES.A - RATES.B) * s.kwh * (1 + VAT);
    out.push({ key: 'band', level: 'claim', amount: amt, title: `Below 20 hours a day for ${sp.longest} days in a row`,
      basis: `Band A promises at least 20 hours a day · Tarivo flags ${DOWNGRADE_DAYS} or more days in a row below it`,
      text: `Logged average ${fix1(sp.avg)} hours a day; ${sp.below} of ${DAYS} days below 20. NERC has told DisCos to downgrade customers they cannot supply for 20 hours. If the feeder should have been billed as Band B, the difference is the amount shown.` });
  } else if (sp.avg < sp.min) {
    out.push({ key: 'band', level: 'review', amount: 0, title: `Supply averaged ${fix1(sp.avg)} hours, below Band ${s.band}'s ${sp.min}`,
      basis: `Band ${s.band} promises at least ${sp.min} hours a day`,
      text: `${sp.below} of ${DAYS} days below ${sp.min} hours. Ask the DisCo to review the feeder's band.` });
  }
  for (const [name, v] of s.other || []) {
    out.push({ key: 'other', level: 'claim', amount: v, title: `"${name}" is not in the tariff order`,
      basis: 'Charges must come from the approved tariff',
      text: `${ngn(v)} added to the bill as a separate line. Ask the DisCo which approved charge it is, or to remove it.` });
  }
  const jump = (s.kwh / s.prev - 1) * 100;
  if (jump > st.spike) {
    out.push({ key: 'spike', level: 'review', amount: 0, title: `Usage up ${Math.round(jump)}% on last month`,
      basis: `Your setting: flag jumps above ${st.spike}%`,
      text: `${kwh(s.kwh)} against ${kwh(s.prev)} in October with similar supply hours. Ask for the meter reading and a photo of the meter.` });
  }
  if (s.credit) {
    const amt = s.credit.avgBill * 0.2 * 2;
    out.push({ key: 'credit', level: 'claim', amount: amt, title: `Compensation under ${s.credit.order} not seen on the bills`,
      basis: `${s.credit.order}: Band A feeders under 18 hours a day in February and March 2026`,
      text: `Your log shows ${s.credit.feb} hours a day in February and ${s.credit.mar} in March. Estimate: 20% of the average monthly bill (${ngn(s.credit.avgBill)}) for each month. The DisCo calculates the actual credit.` });
  }
  return out.map((f) => ({ ...f, id: `${s.id}-${f.key}` }));
}

export const decision = (st, fid) => st.decisions[fid] || null; // { d: 'confirm' | 'dismiss', reason }
export function siteStatus(s, st) {
  const fs = flags(s, st);
  const open = fs.filter((f) => !decision(st, f.id));
  const confirmed = fs.filter((f) => (decision(st, f.id) || {}).d === 'confirm');
  const p = st.packs[s.id];
  if (p && p.stage === 'credited') return 'credited';
  if (p && p.stage === 'escalated') return 'escalated';
  if (p && p.stage !== 'draft') return 'sent';
  if (open.some((f) => f.level === 'claim')) return 'claim';
  if (open.length) return 'review';
  if (confirmed.length) return 'pack';
  return 'ok';
}

export function totals(st) {
  let spend = 0, flagged = 0, toReview = 0, recovered = 0;
  for (const s of SITES) {
    spend += bill(s).total;
    const p = st.packs[s.id];
    for (const f of flags(s, st)) {
      const dd = decision(st, f.id);
      if (!dd) toReview += 1;
      const settled = dd && dd.d === 'confirm' && p && p.stage === 'credited';
      if ((!dd || dd.d === 'confirm') && f.level === 'claim' && !settled) flagged += f.amount;
    }
    if (p && p.stage === 'credited') recovered += packAmount(s, st);
  }
  return { spend, flagged, toReview, recovered };
}

/* ---------------- Dispute packs ---------------- */
export const STAGES = [['draft', 'Drafted'], ['sent', 'Sent to the DisCo'], ['replied', 'DisCo replied'], ['credited', 'Credit on the bill']];
export const confirmedFlags = (s, st) => flags(s, st).filter((f) => (decision(st, f.id) || {}).d === 'confirm');
export const packAmount = (s, st) => confirmedFlags(s, st).reduce((a, f) => a + f.amount, 0);

export function letter(s, st) {
  const fs = confirmedFlags(s, st), b = bill(s);
  return `To: Customer Care, ${DISCOS[s.disco]}
From: Facilities team, ${CUSTOMER.name}
Date: ${TODAY}

Re: ${MONTH} bill for account ${account(s)}, ${s.name} branch, ${s.city}
Band ${s.band} · ${meterLabel(s).toLowerCase()} · bill total ${ngn(b.total)}

We have checked this bill against the band, the tariff and our supply log
and ask you to review the following:

${fs.map((f, i) => `${i + 1}. ${f.title}.
   ${f.text}${f.amount ? `\n   Amount we ask you to credit: ${ngn(f.amount)}` : ''}`).join('\n\n')}

${packAmount(s, st) ? `Total we ask you to credit: ${ngn(packAmount(s, st))}\n\n` : ''}Evidence attached: the bill, our daily supply log for ${MONTH}${s.meter === 'estimated' ? ', the feeder energy cap' : ''}.
Please reply within the period set by NERC's customer complaints rules.
If we cannot agree, we will take the complaint to NERC's Forum Office.

(Draft prepared with Tarivo for your review. Nothing has been sent.)`;
}

/* ---------------- Status chips ---------------- */
export const STATUS = {
  ok: ['s-ok', 'No issues'],
  claim: ['s-under', 'Money to claim'],
  review: ['s-watch', 'To review'],
  pack: ['s-gap', 'Dispute drafted'],
  sent: ['s-gap', 'Dispute sent'],
  credited: ['s-ok', 'Credited'],
  escalated: ['s-watch', 'Escalated'],
  lclaim: ['s-under', 'Claim'],
  lreview: ['s-watch', 'Review'],
  confirm: ['s-gap', 'In dispute'],
  dismiss: ['s-ok', 'Cleared']
};
export const statusChip = (k) => `<span class="verdict ${STATUS[k][0]}">${STATUS[k][1]}</span>`;

/* ---------------- Visual helpers (HTML strings) ---------------- */
export function billCard(s) {
  const b = bill(s), tariff = RATES[s.band], off = Math.abs(s.rate - tariff) > 0.005;
  return `<table class="ledger cost"><caption class="sr-only">Sample ${MONTH} bill for the ${esc(s.name)} branch</caption><thead><tr><th scope="col">Bill line</th><th scope="col">Amount</th></tr></thead><tbody>
    <tr class="${off ? 'flag' : ''}"><th scope="row">Energy<span class="reg">${kwh(s.kwh)} × ₦${s.rate.toFixed(2)}${off ? ` (Band ${s.band}: ₦${tariff.toFixed(2)})` : ''}${s.meter === 'estimated' ? ` · estimated; cap ${kwh(s.cap)}` : ''}</span></th><td${off ? ' class="neg"' : ''}>${ngn(b.energy)}</td></tr>
    <tr><th scope="row">VAT 7.5%</th><td>${ngn(b.vat)}</td></tr>
    ${(s.other || []).map(([n, v]) => `<tr class="flag"><th scope="row">${esc(n)}<span class="reg">Not in the tariff order</span></th><td class="neg">${ngn(v)}</td></tr>`).join('')}
    <tr class="total"><th scope="row">Bill total</th><td>${ngn(b.total)}</td></tr></tbody></table>`;
}

export function hoursChart(s, st) {
  const sp = supply(s, st), W = 320, H = 110, top = 24, bw = W / DAYS, y = (v) => H - (v / top) * H;
  const bars = sp.hs.map((h, i) => `<rect x="${(i * bw + 1).toFixed(1)}" y="${y(h).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(H - y(h)).toFixed(1)}" class="${h < sp.min ? 'd-over' : 'd-ok'}"/>`).join('');
  return `<svg class="dchart" viewBox="0 0 ${W} ${H + 16}" role="img" aria-label="Daily supply hours at the ${esc(s.name)} branch in ${MONTH}: average ${fix1(sp.avg)} hours, ${sp.below} days below the Band ${s.band} minimum of ${sp.min} hours, longest run ${sp.longest} days.">${bars}
    <line x1="0" x2="${W}" y1="${y(sp.min).toFixed(1)}" y2="${y(sp.min).toFixed(1)}" class="d-cap"/>
    <text x="0" y="${H + 13}" class="d-t">1 Nov</text><text x="${W / 2}" y="${H + 13}" class="d-t" text-anchor="middle">15 Nov</text><text x="${W}" y="${H + 13}" class="d-t" text-anchor="end">30 Nov</text>
  </svg><div class="key"><span><i class="k-ok"></i>Hours supplied</span><span><i class="k-over"></i>Below the band</span><span><i class="k-cap"></i>Band ${s.band} minimum, ${sp.min} h</span></div>
  <p class="small muted" style="margin:6px 0 0">Average ${fix1(sp.avg)} h a day · ${sp.below} days below ${sp.min} h · longest run ${sp.longest} days</p>`;
}

export function flagList(s, st, withDecision = false) {
  const fs = flags(s, st);
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">No issues this month</b><span class="meta">Rate, band, charges and usage all match the sample checks.</span></span>${statusChip('ok')}</li></ul>`;
  return `<ul class="alerts">${fs.map((f) => { const dd = withDecision && decision(st, f.id); return `<li class="${dd ? 'closed' : f.level === 'claim' ? 'high' : 'medium'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.basis)}</span></span>${f.amount ? `<span class="amt">${ngn(f.amount)}</span>` : statusChip(dd ? dd.d : 'lreview')}<span class="txt">${esc(f.text)}</span></li>`; }).join('')}</ul>`;
}

export function packTrack(stage) {
  const i = STAGES.findIndex(([k]) => k === stage);
  return `<ol class="track">${STAGES.map(([k, l], j) => `<li class="${j <= i ? 'on' : ''}${j === i ? ' now' : ''}">${l}</li>`).join('')}</ol>`;
}

export function siteRows(st) {
  return SITES.map((s) => ({ s, b: bill(s), fs: flags(s, st), status: siteStatus(s, st) }));
}
