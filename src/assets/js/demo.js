// Tarivo in-browser demo. Runs entirely on sample data from model.js.
// No bill is read, no voice note is transcribed, nothing is sent. State lives in localStorage only.
import { CUSTOMER, MONTH, TODAY, DAYS, SPIKES, DISCOS, SITES, siteById, account, meterLabel, freshState, supply, bill, flags, decision, siteStatus, totals, confirmedFlags, packAmount, letter, statusChip, billCard, hoursChart, packTrack, ngn } from './model.js';

const KEY = 'tarivo-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const ICON = {
  back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  bill: sv('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  alert: sv('<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>'),
  doc: sv('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>')
};
const REASONS = ['The DisCo already corrected it', 'Explained by a known change at the branch', 'Too small to dispute'];

/* ---------------- State ---------------- */
let st = load();
let flash = null;
let logSite = 'S01';
let logErr = '';
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...freshState(), ...s }; } catch (e) { /* ignore */ }
  return { v: 1, ...freshState() };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
function say(msg, bad = false) { flash = { msg, bad }; }
const flashHtml = () => (flash ? `<p class="flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.msg)}</p>` : '');
const stage = (id) => (st.packs[id] && st.packs[id].stage) || 'draft';
const locked = (id) => stage(id) !== 'draft';
const tidyPacks = () => { for (const id of Object.keys(st.packs)) if (!confirmedFlags(siteById(id), st).length) delete st.packs[id]; };

/* ---------------- Routing ---------------- */
function route() {
  const [view, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (view === 'site' && siteById(id)) return { view: 'site', id };
  if (['disputes', 'log'].includes(view)) return { view };
  return { view: 'portfolio' };
}

/* ---------------- Shared pieces ---------------- */
function tabs(r) {
  const open = SITES.filter((s) => confirmedFlags(s, st).length && !['credited', 'escalated'].includes(stage(s.id))).length;
  const t = (hash, label, on, n, what) => `<a href="${hash}"${on ? ' aria-current="page"' : ''}>${label}${n ? `<span class="count" aria-label="${n} ${what}">${n}</span>` : ''}</a>`;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${t('#/portfolio', 'Portfolio', r.view === 'portfolio' || r.view === 'site', 0)}${t('#/disputes', 'Disputes', r.view === 'disputes', open, 'open disputes')}${t('#/log', 'Log an outage', r.view === 'log', 0)}</nav>
    <button class="btn btn-line btn-sm" type="button" data-act="reset">Reset demo</button></div>`;
}
function settings() {
  return `<div class="card settings" aria-label="Your settings">
    <div class="set"><span class="lbl" id="s-spike-l">Flag usage jumps above</span><div class="seg-btns" role="group" aria-labelledby="s-spike-l">${SPIKES.map((v) => `<button type="button" class="btn btn-line btn-sm" data-spike="${v}" aria-pressed="${st.spike === v}">${v}%</button>`).join('')}</div></div>
    <p class="small muted set-note">A sample setting: how big a month-on-month jump in kWh should be before a bill is flagged for review. Bills are for ${MONTH}; today in the demo is ${TODAY}.</p>
  </div>`;
}

/* ---------------- Views ---------------- */
function viewPortfolio() {
  const tt = totals(st);
  const rows = SITES.map((s) => {
    const fs = flags(s, st);
    const amt = fs.filter((f) => f.level === 'claim' && (decision(st, f.id) || { d: 'confirm' }).d === 'confirm').reduce((a, f) => a + f.amount, 0);
    return { s, b: bill(s), amt, status: siteStatus(s, st) };
  });
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">${CUSTOMER.name} · ${MONTH} bills</h2><p class="muted">Ten fictional branches on three fictional DisCos, each bill checked against its band, the sample tariff and the supply log.</p></div></div>
    ${flashHtml()}
    ${settings()}
    <div class="kpis"><div class="kpi"><span class="k">Billed this month</span><b>${ngn(tt.spend)}</b><span>10 branches, VAT included</span></div><div class="kpi alert"><span class="k">Flagged to claim</span><b>${ngn(tt.flagged)}</b><span>not yet cleared</span></div><div class="kpi warn"><span class="k">Findings to decide</span><b>${tt.toReview}</b><span>add to a dispute, or clear</span></div><div class="kpi good"><span class="k">Recovered</span><b>${ngn(tt.recovered)}</b><span>credits marked in the demo</span></div></div>
    <div class="card flush"><div class="card-h"><h3>Branches</h3><p class="small muted mb-0">Open a branch to see its bill, supply hours and findings.</p></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample branches with their ${MONTH} bills and findings</caption>
      <thead><tr><th scope="col">Branch</th><th scope="col">DisCo · band</th><th scope="col" class="num">Bill</th><th scope="col" class="num">Flagged</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${rows.map(({ s, b, amt, status }) => `<tr${status === 'claim' ? ' class="on"' : ''}><th scope="row">${esc(s.name)}<span class="reg">${esc(s.city)} · ${account(s)}</span></th><td>${esc(DISCOS[s.disco])} · ${s.band}</td><td class="num">${ngn(b.total)}</td><td class="num">${amt ? ngn(amt) : '–'}</td><td>${statusChip(status)}</td><td><a class="btn btn-line btn-sm" href="#/site/${s.id}">Open<span class="sr-only"> ${esc(s.name)}</span></a></td></tr>`).join('')}</tbody></table></div></div>`;
}

function findingActions(s) {
  const fs = flags(s, st);
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">No issues this month</b><span class="meta">Rate, band, charges and usage all match the sample checks.</span></span>${statusChip('ok')}</li></ul>`;
  const lock = locked(s.id);
  return `<ul class="alerts">${fs.map((f) => {
    const dd = decision(st, f.id);
    let act;
    if (dd) act = `<span class="txt">${dd.d === 'confirm' ? `<span class="done">${ICON.check}Added to the dispute.</span>` : `<span class="done">${ICON.check}Cleared: ${esc(dd.reason)}.</span>`}${lock ? ' Locked while the dispute is open.' : ` <button class="btn btn-line btn-sm" type="button" data-undo="${f.id}">Undo</button>`}</span>`;
    else act = `<span class="txt"><span class="btn-row"><button class="btn btn-primary btn-sm" type="button" data-confirm="${f.id}">Add to dispute</button><label class="sr-only" for="r-${f.id}">Reason for clearing</label><select class="btn btn-line btn-sm" id="r-${f.id}">${REASONS.map((r) => `<option>${esc(r)}</option>`).join('')}</select><button class="btn btn-line btn-sm" type="button" data-dismiss="${f.id}">Clear with this reason</button></span></span>`;
    return `<li class="${dd ? 'closed' : f.level === 'claim' ? 'high' : 'medium'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.basis)}</span></span>${f.amount ? `<span class="amt">${ngn(f.amount)}</span>` : statusChip(dd ? dd.d : 'lreview')}<span class="txt">${esc(f.text)}</span>${act}</li>`;
  }).join('')}</ul>`;
}

function viewSite(id) {
  const s = siteById(id), i = SITES.indexOf(s), status = siteStatus(s, st);
  const prev = SITES[(i + SITES.length - 1) % SITES.length], next = SITES[(i + 1) % SITES.length];
  const n = confirmedFlags(s, st).length;
  return `<div class="demo-head"><a class="arrow-back" href="#/portfolio">${ICON.back}Portfolio</a><div class="btn-row"><a class="btn btn-line btn-sm" href="#/site/${prev.id}">Previous branch</a><a class="btn btn-line btn-sm" href="#/site/${next.id}">Next branch</a></div></div>
    ${flashHtml()}
    <div class="site-title"><span class="site-no">${s.id}</span><div><h2 class="demo-h" tabindex="-1">${esc(s.name)}, ${esc(s.city)}</h2><p class="muted">${esc(DISCOS[s.disco])} · Band ${s.band} · ${esc(meterLabel(s).toLowerCase())} · ${account(s)}</p></div>${statusChip(status)}</div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>${ICON.bill} ${MONTH} bill</h3><p class="small muted">Pre-set for the demo. In the product, read from the bill or receipt the branch sends.</p>${billCard(s)}</div>
        <div class="card"><h3>${ICON.clock} Supply hours</h3>${hoursChart(s, st)}<p class="small mt-1 mb-0"><a class="arrow-link" href="#/log">Log an outage here</a></p></div>
      </div>
      <div class="col">
        <div class="card"><h3>${ICON.alert} Findings</h3><p class="small muted">Fixed rules, sample rates. Add a finding to the branch's dispute, or clear it with a reason.</p>${findingActions(s)}</div>
        <div class="card"><h3>${ICON.doc} Dispute</h3>${n ? `<p class="small">${n} finding${n > 1 ? 's' : ''} in the dispute, asking for ${ngn(packAmount(s, st))}.</p>${packTrack(stage(s.id) === 'escalated' ? 'replied' : stage(s.id))}<p class="small mt-1 mb-0"><a class="arrow-link" href="#/disputes">Open the letter</a></p>` : '<p class="small muted mb-0">No findings added yet. Use “Add to dispute” to start a letter.</p>'}</div>
      </div>
    </div>`;
}

function packButtons(s) {
  const k = stage(s.id), b = (act, label, primary) => `<button class="btn ${primary ? 'btn-primary' : 'btn-line'} btn-sm" type="button" data-stage="${s.id}:${act}">${label}</button>`;
  if (k === 'draft') return b('sent', 'Mark as sent', true);
  if (k === 'sent') return b('replied', 'Record the DisCo\'s reply', true) + b('draft', 'Undo');
  if (k === 'replied') return b('credited', 'Credit seen on the bill', true) + b('escalated', 'Escalate to NERC Forum Office') + b('sent', 'Undo');
  return b('replied', 'Undo');
}

function viewDisputes() {
  const list = SITES.filter((s) => confirmedFlags(s, st).length);
  const card = (s) => {
    const k = stage(s.id);
    const note = k === 'credited' ? `<p class="small"><span class="done">${ICON.check}Credit of ${ngn(packAmount(s, st))} marked as seen on the bill.</span> In the product, Tarivo checks the next bill for it.</p>`
      : k === 'escalated' ? '<p class="small">Marked as escalated. In the product, Tarivo prepares the complaint for NERC\'s Forum Office with the same evidence.</p>'
      : k === 'draft' ? '<p class="small muted">Review and edit the draft. In the product, your team sends it; nothing is sent from the demo.</p>' : '';
    return `<div class="card pack"><div class="site-title"><span class="site-no">${s.id}</span><div><h3>${esc(s.name)}, ${esc(s.city)}</h3><p class="muted small mb-0">${esc(DISCOS[s.disco])} · asking for ${ngn(packAmount(s, st))}</p></div>${statusChip(siteStatus(s, st))}</div>
      ${packTrack(k === 'escalated' ? 'replied' : k)}${note}
      <details><summary>Draft letter</summary><pre class="letter">${esc(letter(s, st))}</pre></details>
      <div class="btn-row mt-1">${packButtons(s)}</div></div>`;
  };
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Disputes</h2><p class="muted">One letter per branch, built from the findings you added. Move each one along as the DisCo responds.</p></div></div>
    ${flashHtml()}
    ${list.length ? list.map(card).join('') : '<div class="card"><p class="mb-0">No disputes yet. Open a branch from the <a class="text-link" href="#/portfolio">portfolio</a> and use “Add to dispute” on a finding.</p></div>'}`;
}

function viewLog() {
  const s = siteById(logSite);
  const logged = [];
  for (const id of Object.keys(st.outages)) for (const d of Object.keys(st.outages[id])) logged.push({ s: siteById(id), d: Number(d), h: st.outages[id][d] });
  logged.sort((a, b) => a.s.id.localeCompare(b.s.id) || a.d - b.d);
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Log an outage</h2><p class="muted">In the product, branch staff send a voice note or fill in two fields. Here, choose a branch, a day in ${MONTH} and the hours without power.</p></div></div>
    ${flashHtml()}
    <div class="card"><form class="log-form" id="log-form" novalidate>
      <label>Branch<select name="site">${SITES.map((x) => `<option value="${x.id}"${x.id === logSite ? ' selected' : ''}>${esc(x.name)} (Band ${x.band})</option>`).join('')}</select></label>
      <label>Day in November<input name="day" type="number" inputmode="numeric" min="1" max="${DAYS}" value="12"${logErr ? ' aria-invalid="true" aria-describedby="log-err"' : ''}></label>
      <label>Hours without power<input name="hours" type="number" inputmode="decimal" min="0.5" max="24" step="0.5" value="6"${logErr ? ' aria-invalid="true" aria-describedby="log-err"' : ''}></label>
      <button class="btn btn-primary" type="submit">Log outage</button>
      ${logErr ? `<p class="err" id="log-err">${esc(logErr)}</p>` : ''}
    </form></div>
    <div class="demo-grid">
      <div class="col"><div class="card"><h3>${ICON.clock} ${esc(s.name)}: supply in ${MONTH}</h3>${hoursChart(s, st)}<p class="small mt-1 mb-0"><a class="arrow-link" href="#/site/${s.id}">See this branch's findings</a></p></div></div>
      <div class="col"><div class="card"><h3>${ICON.doc} Logged in the demo</h3>${logged.length ? `<ul class="checklist">${logged.map((x) => `<li><span><b>${esc(x.s.name)}, ${x.d} November</b>${x.h} hours without power</span><button class="btn btn-line btn-sm" type="button" data-unlog="${x.s.id}:${x.d}">Remove</button></li>`).join('')}</ul>` : '<p class="small muted mb-0">Nothing logged yet. Try several long outages at a Band A branch, such as Yaba, and watch the findings change.</p>'}</div></div>
    </div>`;
}

/* ---------------- Render & events ---------------- */
function render(focus) {
  const r = route();
  const body = r.view === 'site' ? viewSite(r.id) : r.view === 'disputes' ? viewDisputes() : r.view === 'log' ? viewLog() : viewPortfolio();
  app.innerHTML = `${tabs(r)}<div class="demo-body">${body}</div>`;
  flash = null;
  if (focus) { const h = app.querySelector('.demo-h'); if (h) h.focus({ preventScroll: true }); const top = app.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) app.scrollIntoView({ block: 'start' }); }
}
const keepFocus = (sel) => { const el = app.querySelector(sel); if (el) el.focus(); };
const siteOf = (fid) => siteById(fid.split('-')[0]);
const STAGE_MSG = { sent: 'Marked as sent. Nothing was sent from the demo.', replied: 'Reply recorded.', credited: 'Credit marked as seen on the bill. It now counts as recovered.', escalated: 'Marked as escalated to NERC\'s Forum Office. Nothing was sent from the demo.', draft: 'Back to draft.' };

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  const d = t.dataset;
  if (d.act === 'reset') { st = { v: 1, ...freshState() }; logSite = 'S01'; logErr = ''; save(); say('Demo reset. Findings, disputes, outages and settings are back to the start.'); render(true); return; }
  if (d.spike) { st.spike = Number(d.spike); save(); say(`Usage jumps above ${st.spike}% will be flagged.`); render(); keepFocus(`[data-spike="${d.spike}"]`); return; }
  if (d.confirm) {
    const s = siteOf(d.confirm); st.decisions[d.confirm] = { d: 'confirm' }; save();
    say(`Added to the ${s.name} dispute. It now asks for ${ngn(packAmount(s, st))}.`); render(true); return;
  }
  if (d.dismiss) {
    const sel = app.querySelector(`#r-${CSS.escape(d.dismiss)}`);
    st.decisions[d.dismiss] = { d: 'dismiss', reason: sel ? sel.value : REASONS[0] }; tidyPacks(); save();
    say('Finding cleared. The reason is kept with it.'); render(true); return;
  }
  if (d.undo) { delete st.decisions[d.undo]; tidyPacks(); save(); say('Decision undone. The finding is open again.'); render(true); return; }
  if (d.stage) {
    const [id, k] = d.stage.split(':');
    if (k === 'draft') delete st.packs[id]; else st.packs[id] = { stage: k, on: TODAY };
    save(); say(STAGE_MSG[k]); render(true); return;
  }
  if (d.unlog) {
    const [id, day] = d.unlog.split(':');
    if (st.outages[id]) { delete st.outages[id][day]; if (!Object.keys(st.outages[id]).length) delete st.outages[id]; }
    logSite = id; save(); say('Outage removed.'); render(true);
  }
});

app.addEventListener('submit', (e) => {
  if (e.target.id !== 'log-form') return;
  e.preventDefault();
  const f = new FormData(e.target);
  const id = String(f.get('site')), day = Number(f.get('day')), hrs = Number(f.get('hours'));
  logSite = id;
  if (!Number.isInteger(day) || day < 1 || day > DAYS) { logErr = `Enter a day from 1 to ${DAYS}.`; render(); keepFocus('[name="day"]'); return; }
  if (!(hrs >= 0.5 && hrs <= 24) || Math.round(hrs * 2) !== hrs * 2) { logErr = 'Enter the hours without power, from 0.5 to 24, in half hours.'; render(); keepFocus('[name="hours"]'); return; }
  logErr = '';
  st.outages[id] = st.outages[id] || {};
  st.outages[id][day] = Math.min(24, (st.outages[id][day] || 0) + hrs);
  save();
  const s = siteById(id), sp = supply(s, st);
  say(`Logged ${hrs} hours without power at ${s.name} on ${day} November. ${sp.below} of ${DAYS} days are now below Band ${s.band}'s ${sp.min} hours; longest run ${sp.longest} days.`);
  render(true);
});

app.addEventListener('change', (e) => {
  if (e.target.name === 'site' && e.target.closest('#log-form')) { logSite = e.target.value; logErr = ''; render(); keepFocus('[name="site"]'); }
});

window.addEventListener('hashchange', () => render(true));
render(false);
