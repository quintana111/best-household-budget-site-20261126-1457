// app.js — NestEgg: renders every view, keeps all figures consistent,
// and persists edits in localStorage. All totals are computed from the
// transaction rows, never typed in by hand.
import { HOUSEHOLD, CATEGORIES, SEED_BUDGETS, SEED_GOALS, SEED_TRANSACTIONS, MONTHS } from './data.js';
import { money, esc, barChart, donutChart } from './charts.js';

const STORE_KEY = 'nestegg-v1';
const catById = id => CATEGORIES.find(c => c.id === id) || CATEGORIES[0];

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.txns && s.budgets && s.goals) return s;
    }
  } catch { /* corrupted store: fall through to seed */ }
  return {
    month: '2026-11',
    txns: JSON.parse(JSON.stringify(SEED_TRANSACTIONS)),
    budgets: { ...SEED_BUDGETS },
    goals: JSON.parse(JSON.stringify(SEED_GOALS)),
  };
}

let state = loadState();
let editingId = null;
let filterCat = 'all';
let searchTerm = '';

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* private mode */ }
}

function monthTxns(month) { return state.txns[month] || []; }
function incomeOf(month) { return monthTxns(month).filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0); }
function spendingOf(month) { return monthTxns(month).filter(t => t.amount < 0).reduce((s, t) => s - t.amount, 0); }
function spentByCat(month) {
  const out = {};
  monthTxns(month).forEach(t => {
    if (t.amount < 0) out[t.cat] = (out[t.cat] || 0) - t.amount;
  });
  return out;
}
function monthLabel(month) {
  const m = MONTHS.find(x => x.key === month);
  return m ? m.label : month;
}
function resetDemo() {
  if (confirm('Reset NestEgg to the original Alvarez family data? Your edits will be lost.')) {
    localStorage.removeItem(STORE_KEY);
    state = loadState();
    editingId = null;
    render();
  }
}

// ---------- Dashboard ----------
function renderDashboard() {
  const m = state.month;
  const income = incomeOf(m), spent = spendingOf(m), saved = income - spent;
  const rate = income ? Math.round(saved / income * 1000) / 10 : 0;
  const byCat = spentByCat(m);
  const planned = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const recent = [...monthTxns(m)].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 6);
  const top = CATEGORIES.filter(c => c.id !== 'income')
    .map(c => ({ ...c, spent: byCat[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent).slice(0, 5);
  const over = CATEGORIES.filter(c => c.id !== 'income' && (byCat[c.id] || 0) > state.budgets[c.id]);
  return `
  <h1>Good evening, Alvarez family</h1>
  <p class="lede">Here is ${monthLabel(m)} at a glance. Income ${money(HOUSEHOLD.monthlyIncome)} a month, two adults and two kids, one shared pot — every dollar below is worked out from your real transactions.</p>
  <div class="cards">
    <div class="card good"><div class="label">Income · ${monthLabel(m)}</div><div class="big">${money(income)}</div><div class="sub">Paychecks + side gig</div></div>
    <div class="card"><div class="label">Spending · ${monthLabel(m)}</div><div class="big">${money(spent)}</div><div class="sub">Across ${monthTxns(m).filter(t => t.amount < 0).length} purchases &amp; bills</div></div>
    <div class="card good"><div class="label">Saved</div><div class="big">${money(saved)}</div><div class="sub">${rate}% savings rate</div></div>
    <div class="card ${spent > planned ? 'warn' : ''}"><div class="label">Budgeted vs spent</div><div class="big">${money(planned)}</div><div class="sub">Planned ${money(planned)} · spent ${money(spent)}</div></div>
  </div>
  <div class="grid2">
    <div class="panel"><h2>Where the money went <span class="small muted">${monthLabel(m)}</span></h2>
      ${top.map(c => {
        const pct = state.budgets[c.id] ? Math.min(100, c.spent / state.budgets[c.id] * 100) : 0;
        const cls = c.spent > state.budgets[c.id] ? 'over' : (pct > 85 ? 'near' : '');
        return `<div class="row"><span><span class="tag" style="color:${c.color}">${esc(c.icon)} ${esc(c.label)}</span></span><span class="amt">${money(c.spent)} <span class="muted small">of ${money(state.budgets[c.id])}</span></span></div>
        <div class="bar" style="margin:2px 0 8px"><span class="${cls}" style="width:${pct}%"></span></div>`;
      }).join('')}
      <p class="small"><a href="#/budgets">See all eight envelopes →</a></p>
    </div>
    <div>
      <div class="panel"><h2>Recent transactions</h2>
        ${recent.map(t => `<div class="row"><span>${esc(t.date.slice(5))} · ${esc(t.desc)}</span><span class="amt ${t.amount < 0 ? 'neg' : 'pos'}">${money(t.amount)}</span></div>`).join('')}
        <p class="small"><a href="#/transactions">Full ledger →</a></p>
      </div>
      <div class="tip"><b>Heads up:</b> ${over.length ? over.map(c => esc(c.label)).join(' and ') + (over.length > 1 ? ' are' : ' is') + ' over budget this month.' : 'No envelope is over budget this month — nice work.'} Housing is your biggest envelope at ${money(state.budgets.housing)}; groceries came in at ${money(byCat.groceries || 0)} against ${money(state.budgets.groceries)} planned.</div>
    </div>
  </div>`;
}

// ---------- Transactions ----------
function renderTransactions() {
  const m = state.month;
  let rows = [...monthTxns(m)].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if (filterCat !== 'all') rows = rows.filter(t => t.cat === filterCat);
  if (searchTerm) {
    const q = searchTerm.toLowerCase();
    rows = rows.filter(t => t.desc.toLowerCase().includes(q));
  }
  const spent = rows.filter(t => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  const edit = editingId ? monthTxns(m).find(t => t.id === editingId) : null;
  return `
  <h1>Transactions</h1>
  <p class="lede">Every dollar in and out for the Alvarez family. Add, edit or delete a row — the dashboard, budgets and reports all update at once.</p>
  <div class="toolbar">
    <div class="monthswitch" role="group" aria-label="Month">
      ${MONTHS.map(x => `<button type="button" class="${x.key === m ? '' : 'ghost'}" aria-pressed="${x.key === m}" data-month="${x.key}">${x.label}</button>`).join('')}
    </div>
    <select id="filterCat" aria-label="Filter by category">
      <option value="all">All categories</option>
      ${CATEGORIES.map(c => `<option value="${c.id}" ${filterCat === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
    </select>
    <input type="search" id="searchBox" placeholder="Search — try “GreenMart” or “rent”" value="${esc(searchTerm)}" aria-label="Search transactions">
    <button type="button" class="ghost" id="resetBtn">Reset demo data</button>
  </div>
  <div class="panel">
    <h2>${edit ? 'Edit transaction' : 'Add a transaction'}</h2>
    <form class="addform" id="txnForm">
      <label>Date<input type="date" id="fDate" required value="${edit ? edit.date : m + '-26'}"></label>
      <label>Amount ($) — use a minus for spending<input type="number" id="fAmount" step="0.01" required value="${edit ? edit.amount : ''}" placeholder="-45.00"></label>
      <label class="full">Description<input type="text" id="fDesc" required maxlength="90" value="${edit ? esc(edit.desc) : ''}" placeholder="e.g. GreenMart weekly shop"></label>
      <label>Category<select id="fCat">${CATEGORIES.map(c => `<option value="${c.id}" ${edit && edit.cat === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}</select></label>
      <span><button type="submit">${edit ? 'Save changes' : 'Add transaction'}</button>
      ${edit ? ' <button type="button" class="ghost" id="cancelEdit">Cancel</button>' : ''}</span>
    </form>
  </div>
  <div class="panel">
    <h2>${monthLabel(m)} ledger <span class="small muted">${rows.length} shown · spending ${money(spent)}</span></h2>
    ${rows.length ? `<div style="overflow-x:auto"><table class="ledger">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="amt">Amount</th><th></th></tr></thead>
      <tbody>${rows.map(t => `<tr>
        <td>${esc(t.date)}</td><td>${esc(t.desc)}</td>
        <td><span class="tag" style="color:${catById(t.cat).color}">${esc(catById(t.cat).label)}</span></td>
        <td class="amt ${t.amount < 0 ? 'neg' : 'pos'}">${money(t.amount)}</td>
        <td style="white-space:nowrap"><button type="button" class="small ghost" data-edit="${t.id}">Edit</button> <button type="button" class="danger" data-del="${t.id}">Delete</button></td>
      </tr>`).join('')}</tbody></table></div>` : '<p>No transactions match that filter. Try clearing the search.</p>'}
  </div>`;
}

// ---------- Budgets ----------
function renderBudgets() {
  const m = state.month;
  const byCat = spentByCat(m);
  const planned = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const spent = spendingOf(m);
  const env = CATEGORIES.filter(c => c.id !== 'income').map(c => ({
    ...c, planned: state.budgets[c.id], spent: byCat[c.id] || 0,
  }));
  return `
  <h1>Budgets — envelopes for ${monthLabel(m)}</h1>
  <p class="lede">Eight envelopes, one for each part of family life. Change a planned amount and every total on the site updates. A bar turns amber past 85% and red over 100%.</p>
  <div class="cards">
    <div class="card"><div class="label">Total planned</div><div class="big">${money(planned)}</div><div class="sub">of ${money(HOUSEHOLD.monthlyIncome)} income</div></div>
    <div class="card"><div class="label">Total spent</div><div class="big">${money(spent)}</div><div class="sub">${monthLabel(m)}</div></div>
    <div class="card ${planned - spent < 0 ? 'warn' : 'good'}"><div class="label">Left to spend</div><div class="big">${money(planned - spent)}</div><div class="sub">${planned - spent < 0 ? 'Over the plan — see the red bars' : 'Inside the plan'}</div></div>
    <div class="card good"><div class="label">Planned saving</div><div class="big">${money(HOUSEHOLD.monthlyIncome - planned)}</div><div class="sub">${Math.round((HOUSEHOLD.monthlyIncome - planned) / HOUSEHOLD.monthlyIncome * 100)}% of income set aside</div></div>
  </div>
  <div class="grid2e">
  ${env.map(c => {
    const pct = c.planned ? c.spent / c.planned * 100 : 0;
    const cls = pct > 100 ? 'over' : (pct > 85 ? 'near' : '');
    const left = c.planned - c.spent;
    return `<div class="panel"><div class="goalhead"><b><span style="color:${c.color}">${esc(c.icon)}</span> ${esc(c.label)}</b><span class="pill">${Math.round(pct)}% used</span></div>
      <p class="small muted" style="margin:6px 0 10px">${money(c.spent)} spent · ${left >= 0 ? money(left) + ' left' : money(-left) + ' over'} · planned ${money(c.planned)}</p>
      <div class="bar"><span class="${cls}" style="width:${Math.min(100, pct)}%"></span></div>
      <p style="margin:12px 0 0"><label class="small muted">Planned amount $ <input type="number" min="0" step="10" value="${c.planned}" data-budget="${c.id}" style="width:110px" aria-label="Planned budget for ${esc(c.label)}"></label></p>
    </div>`;
  }).join('')}
  </div>`;
}

// ---------- Goals ----------
function renderGoals() {
  const novSaved = incomeOf('2026-11') - spendingOf('2026-11');
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Savings goals</h1>
  <p class="lede">Three things the Alvarez family is saving for. Add a contribution and watch the bar move — goals are funded from what is left after the envelopes, ${money(novSaved)} in November.</p>
  <div class="cards">
    <div class="card good"><div class="label">Saved across goals</div><div class="big">${money(totalSaved)}</div><div class="sub">of ${money(totalTarget)} target</div></div>
    <div class="card"><div class="label">Overall progress</div><div class="big">${Math.round(totalSaved / totalTarget * 100)}%</div><div class="sub">${money(totalTarget - totalSaved)} still to go</div></div>
  </div>
  ${state.goals.map(g => {
    const pct = Math.min(100, g.saved / g.target * 100);
    return `<div class="panel"><div class="goalhead"><b>🥚 ${esc(g.name)}</b><span class="pill">${Math.round(pct)}% · ${money(g.saved)} of ${money(g.target)}</span></div>
      <p class="muted" style="margin:6px 0 10px">${esc(g.note)}</p>
      <div class="bar"><span style="width:${pct}%"></span></div>
      <p style="margin:12px 0 0"><label class="small muted">Add contribution $ <input type="number" min="1" step="5" value="50" data-goal-amt="${g.id}" style="width:100px" aria-label="Contribution to ${esc(g.name)}"></label>
      <button type="button" class="small" data-goal-add="${g.id}">Add to goal</button>
      <span class="small muted">${money(g.target - g.saved)} to go</span></p></div>`;
  }).join('')}
  <div class="panel"><h2>Start a new goal</h2>
    <form class="addform" id="goalForm">
      <label>Goal name<input type="text" id="gName" required maxlength="60" placeholder="e.g. New bikes for the kids"></label>
      <label>Target amount ($)<input type="number" id="gTarget" min="1" step="10" required placeholder="1000"></label>
      <label class="full">Why this goal? <input type="text" id="gNote" maxlength="120" placeholder="One sentence about what it is for"></label>
      <span><button type="submit">Create goal</button></span>
    </form>
  </div>`;
}

// ---------- Reports ----------
function renderReports() {
  const byCatNov = spentByCat('2026-11');
  const byCatOct = spentByCat('2026-10');
  const cats = CATEGORIES.filter(c => c.id !== 'income');
  const rows = cats.map(c => ({
    ...c,
    nov: byCatNov[c.id] || 0,
    oct: byCatOct[c.id] || 0,
  }));
  const donutRows = rows.filter(r => r.nov > 0).sort((a, b) => b.nov - a.nov);
  const novSpent = spendingOf('2026-11'), octSpent = spendingOf('2026-10');
  const novSaved = incomeOf('2026-11') - novSpent, octSaved = incomeOf('2026-10') - octSpent;
  const biggest = [...rows].sort((a, b) => b.nov - a.nov)[0];
  const riser = [...rows].sort((a, b) => (b.nov - b.oct) - (a.nov - a.oct))[0];
  const groc = rows.find(r => r.id === 'groceries');
  const grocDiff = groc ? Math.abs(groc.nov - state.budgets.groceries) : 0;
  const emergency = state.goals.find(g => g.id === 'emergency') || { saved: 0, target: 10000 };
  return `
  <h1>Reports — October vs November 2026</h1>
  <p class="lede">Two months side by side. Spending rose ${money(novSpent - octSpent)} from October to November, mostly the ${esc(riser.label.toLowerCase())} jump of ${money(riser.nov - riser.oct)} — a one-off plumber visit and the car service, not a new habit.</p>
  <div class="cards">
    <div class="card"><div class="label">October spent</div><div class="big">${money(octSpent)}</div><div class="sub">Saved ${money(octSaved)} · ${Math.round(octSaved / 6400 * 100)}%</div></div>
    <div class="card"><div class="label">November spent</div><div class="big">${money(novSpent)}</div><div class="sub">Saved ${money(novSaved)} · ${Math.round(novSaved / 6400 * 100)}%</div></div>
    <div class="card"><div class="label">Biggest envelope</div><div class="big">${esc(biggest.label)}</div><div class="sub">${money(biggest.nov)} in November</div></div>
    <div class="card"><div class="label">Two-month average</div><div class="big">${money((octSpent + novSpent) / 2)}</div><div class="sub">spending per month</div></div>
  </div>
  <div class="grid2">
    <div class="panel"><h2>Spending by category · November</h2>
      <div class="chartwrap">${barChart(rows.map(r => ({ label: r.label.split(' ')[0], value: r.nov, color: r.color })))}</div>
      <div class="legend">${rows.map(r => `<span><i style="background:${r.color}"></i>${esc(r.label)}</span>`).join('')}</div>
    </div>
    <div class="panel"><h2>Where November went</h2>
      <div style="display:flex;justify-content:center">${donutChart(donutRows.map(r => ({ label: r.label, value: r.nov, color: r.color })))}</div>
      <p class="small muted">Housing alone is ${Math.round(donutRows[0].nov / novSpent * 100)}% of November spending — rent is fixed, so the levers are groceries, dining and fun.</p>
    </div>
  </div>
  <div class="panel"><h2>Month-to-month trend</h2>
    <div style="overflow-x:auto"><table class="ledger">
      <thead><tr><th>Category</th><th>October</th><th>November</th><th>Change</th><th>Note</th></tr></thead>
      <tbody>${rows.map(r => {
        const d = r.nov - r.oct;
        const note = r.id === 'housing' ? 'Plumber visit in November' : r.id === 'transport' ? 'Car service in November' : r.id === 'fun' ? 'Fundraiser concert tickets' : r.id === 'groceries' ? 'One extra weekly shop' : d > 0 ? 'Up a little' : d < 0 ? 'Down a little' : 'Flat';
        return `<tr><td>${esc(r.label)}</td><td>${money(r.oct)}</td><td>${money(r.nov)}</td><td class="${d > 0 ? 'neg' : 'pos'}">${d > 0 ? '+' : ''}${money(d)}</td><td class="muted">${note}</td></tr>`;
      }).join('')}
      <tr><td><b>Total</b></td><td><b>${money(octSpent)}</b></td><td><b>${money(novSpent)}</b></td><td class="neg"><b>+${money(novSpent - octSpent)}</b></td><td class="muted">Two one-off bills explain most of it</td></tr></tbody>
    </table></div>
    <div class="tip" style="margin-top:14px"><b>What to do next:</b> keep the grocery envelope at ${money(state.budgets.groceries)} — it landed within ${money(grocDiff)} of plan — and move the ${money(120)} plumber visit out of Housing next month so the envelope reads clean again. At November’s savings rate the emergency fund reaches its ${money(emergency.target)} target in about ${Math.max(1, Math.round((emergency.target - emergency.saved) / Math.max(1, novSaved)))} months.</div>
  </div>`;
}

// ---------- Router & wiring ----------
const VIEWS = {
  '/dashboard': renderDashboard,
  '/transactions': renderTransactions,
  '/budgets': renderBudgets,
  '/goals': renderGoals,
  '/reports': renderReports,
};

function currentRoute() {
  const h = location.hash.replace(/^#/, '') || '/dashboard';
  return VIEWS[h] ? h : '/dashboard';
}

function render() {
  const route = currentRoute();
  const el = document.getElementById('view');
  el.innerHTML = VIEWS[route]();
  document.querySelectorAll('nav.main a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
  });
  document.getElementById('monthLabel').textContent = monthLabel(state.month);
  wire(route);
}

function wire(route) {
  if (route === '/transactions') {
    document.querySelectorAll('[data-month]').forEach(b => b.addEventListener('click', () => {
      state.month = b.dataset.month; editingId = null; save(); render();
    }));
    const fc = document.getElementById('filterCat');
    if (fc) fc.addEventListener('change', () => { filterCat = fc.value; render(); });
    const sb = document.getElementById('searchBox');
    if (sb) sb.addEventListener('input', () => { searchTerm = sb.value; render(); const n = document.getElementById('searchBox'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); });
    const rb = document.getElementById('resetBtn');
    if (rb) rb.addEventListener('click', resetDemo);
    const form = document.getElementById('txnForm');
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      const date = document.getElementById('fDate').value;
      const amount = parseFloat(document.getElementById('fAmount').value);
      const desc = document.getElementById('fDesc').value.trim();
      const cat = document.getElementById('fCat').value;
      if (!date || Number.isNaN(amount) || !desc) return;
      const month = date.slice(0, 7);
      if (!state.txns[month]) state.txns[month] = [];
      if (editingId) {
        const old = monthTxns(state.month).find(t => t.id === editingId);
        if (old) {
          if (month !== state.month) {
            state.txns[state.month] = monthTxns(state.month).filter(t => t.id !== editingId);
            state.txns[month].push({ id: editingId, date, desc, cat, amount });
          } else Object.assign(old, { date, desc, cat, amount });
        }
        editingId = null;
      } else {
        state.txns[month].push({ id: 'u' + Date.now(), date, desc, cat, amount });
      }
      state.month = month;
      save(); render();
    });
    const ce = document.getElementById('cancelEdit');
    if (ce) ce.addEventListener('click', () => { editingId = null; render(); });
    document.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => { editingId = b.dataset.edit; render(); }));
    document.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
      if (confirm('Delete this transaction?')) {
        state.txns[state.month] = monthTxns(state.month).filter(t => t.id !== b.dataset.del);
        save(); render();
      }
    }));
  }
  if (route === '/budgets') {
    document.querySelectorAll('[data-budget]').forEach(inp => inp.addEventListener('change', () => {
      const v = parseFloat(inp.value);
      if (!Number.isNaN(v) && v >= 0) { state.budgets[inp.dataset.budget] = v; save(); render(); }
    }));
  }
  if (route === '/goals') {
    document.querySelectorAll('[data-goal-add]').forEach(b => b.addEventListener('click', () => {
      const amtInput = document.querySelector(`[data-goal-amt="${b.dataset.goalAdd}"]`);
      const v = parseFloat(amtInput ? amtInput.value : '0');
      if (Number.isNaN(v) || v <= 0) { alert('Enter a contribution over $0.'); return; }
      const g = state.goals.find(x => x.id === b.dataset.goalAdd);
      if (g) { g.saved = Math.min(g.target, Math.round((g.saved + v) * 100) / 100); save(); render(); }
    }));
    const gf = document.getElementById('goalForm');
    if (gf) gf.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('gName').value.trim();
      const target = parseFloat(document.getElementById('gTarget').value);
      const note = document.getElementById('gNote').value.trim() || 'A new thing the family is saving for.';
      if (!name || Number.isNaN(target) || target <= 0) return;
      state.goals.push({ id: 'g' + Date.now(), name, target, saved: 0, note });
      save(); render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
