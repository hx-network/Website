// Polarlogix Unternehmens-, Kassenbuch- & Beteiligungsverwaltung

(() => {
  const STORAGE_KEY = 'hx_polarlogix_members_v5';
  const INACTIVE_AFTER_DAYS = 2; // Inaktiv, wenn seit >= 2 Tagen keine neue Einzahlung/Erhöhung erfolgt ist

  const DEFAULT_MEMBERS = [
    {
      id: 'm1',
      name: 'Wolfsblut Cargo',
      role: 'Gründer',
      level: 18,
      joined: '2026-12-13',
      lastDeposit: '2026-12-29',
      taxRate: 10,
      capital: 107637.92,
      deposits: [
        { date: '2026-12-29', note: '10 % vom Gewinn am 28.12.2026', amount: 15856.42 },
        { date: '2026-12-28', note: '10 % vom Gewinn am 27.12.2026', amount: 9768.37 },
        { date: '2026-12-27', note: '10 % vom Gewinn am 26.12.2026', amount: 15610.41 },
        { date: '2026-12-26', note: '10 % vom Gewinn am 25.12.2026', amount: 14465.79 },
        { date: '2026-12-25', note: '10 % vom Gewinn am 24.12.2026', amount: 7908.32 },
        { date: '2026-12-24', note: '10 % vom Gewinn am 23.12.2026', amount: 7296.72 },
        { date: '2026-12-23', note: '10 % vom Gewinn am 22.12.2026', amount: 6432.19 },
        { date: '2026-12-22', note: '10 % vom Gewinn am 21.12.2026', amount: 3475.71 },
        { date: '2026-12-21', note: '10 % vom Gewinn am 20.12.2026', amount: 3538.02 },
        { date: '2026-12-20', note: '10 % vom Gewinn am 19.12.2026', amount: 7158.49 },
        { date: '2026-12-19', note: '10 % vom Gewinn am 18.12.2026', amount: 5241.52 },
        { date: '2026-12-18', note: '10 % vom Gewinn am 17.12.2026', amount: 6742.00 },
        { date: '2026-12-17', note: '10 % vom Gewinn am 16.12.2026', amount: 4143.96 }
      ]
    },
    {
      id: 'm2',
      name: 'DC Henker',
      role: 'Mitglied',
      level: 18,
      joined: '2026-12-19',
      lastDeposit: '2026-12-29',
      taxRate: 10,
      capital: 88682.40,
      deposits: [
        { date: '2026-12-29', note: '10 % vom Gewinn am 28.12.2026', amount: 20347.65 },
        { date: '2026-12-28', note: '10 % vom Gewinn am 27.12.2026', amount: 13664.32 },
        { date: '2026-12-27', note: '10 % vom Gewinn am 26.12.2026', amount: 7096.32 },
        { date: '2026-12-26', note: '10 % vom Gewinn am 25.12.2026', amount: 12328.50 },
        { date: '2026-12-25', note: '10 % vom Gewinn am 24.12.2026', amount: 11989.96 },
        { date: '2026-12-24', note: '10 % vom Gewinn am 23.12.2026', amount: 7349.29 },
        { date: '2026-12-23', note: '10 % vom Gewinn am 22.12.2026', amount: 6353.69 },
        { date: '2026-12-22', note: '10 % vom Gewinn am 21.12.2026', amount: 5070.26 },
        { date: '2026-12-21', note: '10 % vom Gewinn am 20.12.2026', amount: 4482.41 }
      ]
    },
    {
      id: 'm3',
      name: 'Trans Industries',
      role: 'Mitglied',
      level: 13,
      joined: '2026-12-19',
      lastDeposit: '2026-12-29',
      taxRate: 10,
      capital: 21158.21,
      deposits: [
        { date: '2026-12-29', note: '10 % vom Gewinn am 28.12.2026', amount: 4478.07 },
        { date: '2026-12-28', note: '10 % vom Gewinn am 27.12.2026', amount: 2201.40 },
        { date: '2026-12-27', note: '10 % vom Gewinn am 26.12.2026', amount: 2455.66 },
        { date: '2026-12-26', note: '10 % vom Gewinn am 25.12.2026', amount: 1402.17 },
        { date: '2026-12-25', note: '10 % vom Gewinn am 24.12.2026', amount: 1867.73 },
        { date: '2026-12-24', note: '10 % vom Gewinn am 23.12.2026', amount: 1929.78 },
        { date: '2026-12-23', note: '10 % vom Gewinn am 22.12.2026', amount: 1815.49 },
        { date: '2026-12-22', note: '10 % vom Gewinn am 21.12.2026', amount: 1754.23 },
        { date: '2026-12-21', note: '10 % vom Gewinn am 20.12.2026', amount: 3253.68 }
      ]
    },
    {
      id: 'm4',
      name: 'Dortmund eSports e. V.',
      role: 'Mitglied',
      level: 12,
      joined: '2026-12-25',
      lastDeposit: '2026-12-29',
      taxRate: 3,
      capital: 2704.74,
      deposits: [
        { date: '2026-12-29', note: '3 % vom Gewinn am 28.12.2026', amount: 540.56 },
        { date: '2026-12-28', note: '3 % vom Gewinn am 27.12.2026', amount: 1068.05 },
        { date: '2026-12-27', note: '3 % vom Gewinn am 26.12.2026', amount: 1096.13 }
      ]
    },
    {
      id: 'm5',
      name: 'HuRRiCaNe Solution',
      role: 'Mitglied',
      level: 8,
      joined: '2026-12-27',
      lastDeposit: '2026-12-29',
      taxRate: 5,
      capital: 362.68,
      deposits: [
        { date: '2026-12-29', note: '5 % vom Gewinn am 28.12.2026', amount: 362.68 }
      ]
    },
    {
      id: 'm6',
      name: 'Lennox transport GMBH',
      role: 'Mitglied',
      level: 11,
      joined: '2026-12-19',
      lastDeposit: '2026-12-27',
      taxRate: 3,
      capital: 343.94,
      deposits: [
        { date: '2026-12-27', note: '3 % vom Gewinn am 26.12.2026', amount: 31.73 },
        { date: '2026-12-22', note: '3 % vom Gewinn am 21.12.2026', amount: 200.19 },
        { date: '2026-12-21', note: '3 % vom Gewinn am 20.12.2026', amount: 112.02 }
      ]
    },
    {
      id: 'm7',
      name: 'Chaos Transporte',
      role: 'Mitglied',
      level: 10,
      joined: '2026-12-26',
      lastDeposit: '2026-12-29',
      taxRate: 1,
      capital: 292.14,
      deposits: [
        { date: '2026-12-29', note: '1 % vom Gewinn am 28.12.2026', amount: 125.05 },
        { date: '2026-12-28', note: '1 % vom Gewinn am 27.12.2026', amount: 167.09 }
      ]
    },
    {
      id: 'm8',
      name: 'MagicLogistik',
      role: 'Mitglied',
      level: 7,
      joined: '2026-12-22',
      lastDeposit: '2026-12-29',
      taxRate: 2,
      capital: 215.65,
      deposits: [
        { date: '2026-12-29', note: '2 % vom Gewinn am 28.12.2026', amount: 18.69 },
        { date: '2026-12-28', note: '2 % vom Gewinn am 27.12.2026', amount: 10.18 },
        { date: '2026-12-26', note: '2 % vom Gewinn am 25.12.2026', amount: 116.40 },
        { date: '2026-12-25', note: '2 % vom Gewinn am 24.12.2026', amount: 12.65 },
        { date: '2026-12-24', note: '2 % vom Gewinn am 23.12.2026', amount: 57.73 }
      ]
    }
  ];

  const ADMIN_HASH = 'e5d6a69472e1bfc3c9114a9bc67d9f58c1a88a44d61baf6b1005f2add9008dc0';
  const ADMIN_SESSION_KEY = 'hx_polarlogix_admin';
  let isAdmin = sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';

  let members = loadMembers();
  let statusFilter = 'all';
  let searchQuery = '';
  let sortKey = 'capital';
  let sortDir = 'desc';
  let kbFilterMemberId = 'all';

  function applyAdminState() {
    document.querySelectorAll('.admin-only').forEach((el) => {
      el.hidden = !isAdmin;
    });
    document.querySelectorAll('.non-admin-only').forEach((el) => {
      el.hidden = isAdmin;
    });
  }

  applyAdminState();

  const tbody = document.getElementById('plx-table-body');
  const kbBody = document.getElementById('plx-kb-body');
  const kbFilterSelect = document.getElementById('kb-member-filter');
  const searchInput = document.getElementById('plx-search');
  const filterBtns = document.querySelectorAll('[data-status-filter]');
  const sortHeaders = document.querySelectorAll('.plx-table th.sortable');

  const modalBackdrop = document.getElementById('plx-modal-backdrop');
  const modalTitle = document.getElementById('plx-modal-title');
  const memberForm = document.getElementById('plx-member-form');
  const memberKbBackdrop = document.getElementById('plx-member-kb-backdrop');
  const depositBackdrop = document.getElementById('plx-deposit-backdrop');
  const depositForm = document.getElementById('plx-deposit-form');
  const adminBackdrop = document.getElementById('plx-admin-backdrop');
  const adminForm = document.getElementById('plx-admin-form');
  const adminError = document.getElementById('admin-login-error');
  const importInput = document.getElementById('plx-import-file');

  function loadMembers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_MEMBERS);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : structuredClone(DEFAULT_MEMBERS);
    } catch {
      return structuredClone(DEFAULT_MEMBERS);
    }
  }

  function saveMembers() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  }

  function notify(msg) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
      return;
    }
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(notify._t);
    notify._t = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatPercent(val) {
    return Number(val).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' %';
  }

  function formatCurrency(val) {
    return Number(val).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  }

  function formatDate(iso) {
    if (!iso) return '–';
    const [y, m, d] = iso.split('-');
    return y && m && d ? `${d}.${m}.${y}` : iso;
  }

  function todayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function daysSince(iso) {
    if (!iso) return 999;
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return 999;
    const then = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.floor((today - then) / 86400000);
  }

  function computeStatus(member) {
    if (Number(member.capital || 0) <= 0) return 'Inaktiv';
    const diff = daysSince(member.lastDeposit || member.joined);
    return diff >= INACTIVE_AFTER_DAYS ? 'Inaktiv' : 'Aktiv';
  }

  function getWithShares() {
    const totalCapital = members.reduce((sum, m) => sum + Number(m.capital || 0), 0);
    return members.map((m) => ({
      ...m,
      status: computeStatus(m),
      share: totalCapital > 0 ? (Number(m.capital || 0) / totalCapital) * 100 : 0
    }));
  }

  function updateStats() {
    const list = getWithShares();
    const activeCount = list.filter((m) => m.status === 'Aktiv').length;
    const inactiveCount = list.length - activeCount;
    const totalShare = list.reduce((sum, m) => sum + Number(m.share || 0), 0);
    const totalCapital = list.reduce((sum, m) => sum + Number(m.capital || 0), 0);
    const topMember = list.reduce((best, m) => (!best || Number(m.share) > Number(best.share) ? m : best), null);

    document.getElementById('stat-members').textContent = String(list.length);
    document.getElementById('stat-members-sub').textContent = `${activeCount} Aktiv • ${inactiveCount} Inaktiv`;
    document.getElementById('stat-share').textContent = formatPercent(totalShare);
    document.getElementById('stat-capital').textContent = formatCurrency(totalCapital);

    const shareSub = document.getElementById('stat-share-sub');
    shareSub.classList.remove('is-ok', 'is-warn', 'is-err');
    const rounded = Math.round(totalShare * 100) / 100;
    if (rounded === 100) {
      shareSub.textContent = 'Automatisch aus Einlagen (100 %)';
      shareSub.classList.add('is-ok');
    } else {
      shareSub.textContent = 'Noch keine Einlagen vorhanden';
      shareSub.classList.add('is-warn');
    }

    if (topMember) {
      document.getElementById('stat-top-share').textContent = formatPercent(topMember.share);
      document.getElementById('stat-top-name').textContent = `${topMember.name} (${topMember.role})`;
    } else {
      document.getElementById('stat-top-share').textContent = '–';
      document.getElementById('stat-top-name').textContent = 'Keine Einträge';
    }
  }

  function getFilteredAndSorted() {
    const q = searchQuery.trim().toLowerCase();
    const list = getWithShares().filter((m) => {
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q);
    });

    list.sort((a, b) => {
      let va = a[sortKey];
      let vb = b[sortKey];
      if (sortKey === 'share' || sortKey === 'capital' || sortKey === 'level' || sortKey === 'taxRate') {
        va = Number(va || 0);
        vb = Number(vb || 0);
        return sortDir === 'asc' ? va - vb : vb - va;
      }
      va = String(va || '').toLowerCase();
      vb = String(vb || '').toLowerCase();
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return list;
  }

  function updateSortIndicators() {
    sortHeaders.forEach((th) => {
      const ind = th.querySelector('.plx-sort-ind');
      if (!ind) return;
      ind.textContent = th.dataset.sort === sortKey ? (sortDir === 'asc' ? '▲' : '▼') : '';
    });
  }

  function renderKassenbuch() {
    const prevVal = kbFilterSelect.value || 'all';
    kbFilterSelect.innerHTML = '<option value="all">Alle Firmen anzeigen</option>' +
      members.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)}</option>`).join('');
    if ([...kbFilterSelect.options].some((o) => o.value === prevVal)) {
      kbFilterSelect.value = prevVal;
    } else {
      kbFilterMemberId = 'all';
    }

    const entries = [];
    members.forEach((m) => {
      if (kbFilterMemberId !== 'all' && m.id !== kbFilterMemberId) return;
      (m.deposits || []).forEach((d) => {
        entries.push({ memberId: m.id, name: m.name, date: d.date, note: d.note, amount: Number(d.amount || 0) });
      });
    });

    entries.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.amount - a.amount));

    const total = entries.reduce((sum, e) => sum + e.amount, 0);
    document.getElementById('kb-count').textContent = String(entries.length);
    document.getElementById('kb-total').textContent = formatCurrency(total);

    if (entries.length === 0) {
      kbBody.innerHTML = '<tr><td colspan="4" class="plx-empty">Keine Kassenbuch-Buchungen vorhanden.</td></tr>';
      return;
    }

    kbBody.innerHTML = entries.map((e) => `
      <tr>
        <td>${formatDate(e.date)}</td>
        <td class="plx-member-name">${escapeHtml(e.name)}</td>
        <td style="color: var(--text-muted);">${escapeHtml(e.note || 'Kassenbuch-Einzahlung')}</td>
        <td class="plx-amount-pos" style="text-align: right;">+${formatCurrency(e.amount)}</td>
      </tr>
    `).join('');
  }

  function renderTable() {
    updateStats();
    updateSortIndicators();
    renderKassenbuch();

    const rows = getFilteredAndSorted();
    if (rows.length === 0) {
      const cols = isAdmin ? 9 : 8;
      tbody.innerHTML = `<tr><td colspan="${cols}" class="plx-empty">Keine passenden Mitglieder gefunden.</td></tr>`;
      document.getElementById('foot-share').textContent = '0 %';
      document.getElementById('foot-capital').textContent = '0 €';
      return;
    }

    let viewShare = 0;
    let viewCapital = 0;

    tbody.innerHTML = rows.map((m) => {
      const share = Number(m.share || 0);
      const capital = Number(m.capital || 0);
      viewShare += share;
      viewCapital += capital;
      const barWidth = Math.max(0, Math.min(100, share));
      const statusCls = m.status === 'Aktiv' ? 'plx-status-active' : 'plx-status-inactive';
      const statusTitle = m.lastDeposit
        ? `Letzte Einzahlung: ${formatDate(m.lastDeposit)}`
        : 'Noch keine Einzahlung';

      const actionsCell = isAdmin
        ? `<td>
            <div class="plx-actions-cell">
              <button type="button" class="plx-icon-btn" data-deposit="${escapeHtml(m.id)}">+ Einzahlung</button>
              <button type="button" class="plx-icon-btn" data-edit="${escapeHtml(m.id)}">Bearbeiten</button>
              <button type="button" class="plx-icon-btn danger" data-delete="${escapeHtml(m.id)}">Entfernen</button>
            </div>
          </td>`
        : '';

      return `
        <tr class="plx-row-clickable" data-open-kb="${escapeHtml(m.id)}" title="Klicken für Kassenbuch von ${escapeHtml(m.name)}">
          <td class="plx-member-name"><span class="plx-member-link">${escapeHtml(m.name)}</span></td>
          <td>${escapeHtml(m.role)}</td>
          <td>${Number(m.level || 1)}</td>
          <td>${formatDate(m.joined)}</td>
          <td><code>${Number(m.taxRate || 0)} %</code></td>
          <td><span class="plx-status-badge ${statusCls}" title="${escapeHtml(statusTitle)}">${escapeHtml(m.status)}</span></td>
          <td class="plx-share-cell">
            <div class="plx-share-row">
              <span>${formatPercent(share)}</span>
              <div class="plx-share-bar"><div class="plx-share-fill" style="width: ${barWidth}%"></div></div>
            </div>
          </td>
          <td>${formatCurrency(capital)}</td>
          ${actionsCell}
        </tr>
      `;
    }).join('');

    document.getElementById('foot-share').textContent = formatPercent(viewShare);
    document.getElementById('foot-capital').textContent = formatCurrency(viewCapital);
  }

  function openMemberKassenbuch(memberId) {
    const member = getWithShares().find((m) => m.id === memberId);
    if (!member) return;

    document.getElementById('plx-member-kb-title').textContent = `Kassenbuch: ${member.name}`;
    document.getElementById('plx-member-kb-sub').textContent =
      `${member.role} • Stufe ${member.level} • Abgabe ${member.taxRate} % • Beteiligung ${formatPercent(member.share)} • Status: ${member.status}`;

    const list = [...(member.deposits || [])].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
    const bodyEl = document.getElementById('plx-member-kb-body');

    if (list.length === 0) {
      bodyEl.innerHTML = '<tr><td colspan="3" class="plx-empty">Noch keine Einzahlungen eingetragen.</td></tr>';
    } else {
      bodyEl.innerHTML = list.map((d) => `
        <tr>
          <td>${formatDate(d.date)}</td>
          <td style="color: var(--text-muted);">${escapeHtml(d.note || 'Kassenbuch-Einzahlung')}</td>
          <td class="plx-amount-pos" style="text-align: right;">+${formatCurrency(d.amount)}</td>
        </tr>
      `).join('');
    }

    document.getElementById('plx-member-kb-total').textContent = formatCurrency(member.capital);
    memberKbBackdrop.classList.add('open');
  }

  function closeMemberKassenbuch() {
    memberKbBackdrop.classList.remove('open');
  }

  function openModal(member = null) {
    if (member) {
      modalTitle.textContent = 'Mitglied bearbeiten';
      document.getElementById('field-id').value = member.id;
      document.getElementById('field-name').value = member.name;
      document.getElementById('field-role').value = member.role;
      document.getElementById('field-level').value = member.level || 1;
      document.getElementById('field-lastDeposit').value = member.lastDeposit || member.joined || todayIso();
      document.getElementById('field-taxRate').value = member.taxRate ?? 10;
      document.getElementById('field-capital').value = member.capital;
      document.getElementById('field-joined').value = member.joined;
    } else {
      modalTitle.textContent = 'Mitglied hinzufügen';
      memberForm.reset();
      document.getElementById('field-id').value = '';
      document.getElementById('field-level').value = 1;
      document.getElementById('field-taxRate').value = 5;
      document.getElementById('field-lastDeposit').value = todayIso();
      document.getElementById('field-joined').value = todayIso();
    }
    modalBackdrop.classList.add('open');
    document.getElementById('field-name').focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
  }

  function openDepositModal(member) {
    document.getElementById('deposit-member-id').value = member.id;
    document.getElementById('deposit-member-name').textContent = member.name;
    document.getElementById('deposit-current-capital').textContent = formatCurrency(member.capital);
    document.getElementById('deposit-amount').value = '';
    const today = todayIso();
    document.getElementById('deposit-date').value = today;
    document.getElementById('deposit-note').value = `${Number(member.taxRate || 0)} % vom Gewinn`;
    depositBackdrop.classList.add('open');
    document.getElementById('deposit-amount').focus();
  }

  function closeDepositModal() {
    depositBackdrop.classList.remove('open');
  }

  async function sha256Hex(text) {
    const data = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function openAdminModal() {
    adminError.style.display = 'none';
    document.getElementById('admin-password').value = '';
    adminBackdrop.classList.add('open');
    document.getElementById('admin-password').focus();
  }

  function closeAdminModal() {
    adminBackdrop.classList.remove('open');
  }

  document.getElementById('btn-toolbar-admin').addEventListener('click', openAdminModal);
  document.getElementById('btn-open-admin-login').addEventListener('click', () => {
    if (isAdmin) {
      notify('Admin-Modus ist bereits aktiv');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    openAdminModal();
  });
  document.getElementById('btn-close-admin').addEventListener('click', closeAdminModal);
  document.getElementById('btn-cancel-admin').addEventListener('click', closeAdminModal);
  adminBackdrop.addEventListener('click', (e) => {
    if (e.target === adminBackdrop) closeAdminModal();
  });

  adminForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pw = document.getElementById('admin-password').value;
    const hash = await sha256Hex(pw);
    if (hash === ADMIN_HASH) {
      isAdmin = true;
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      applyAdminState();
      renderTable();
      closeAdminModal();
      notify('Admin-Modus freigeschaltet');
    } else {
      adminError.style.display = 'block';
    }
  });

  document.getElementById('btn-admin-logout').addEventListener('click', () => {
    isAdmin = false;
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    applyAdminState();
    renderTable();
    notify('Admin-Modus beendet');
  });

  if (new URLSearchParams(window.location.search).get('admin') === '1' && !isAdmin) {
    openAdminModal();
  }

  // Event Listeners
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTable();
  });

  kbFilterSelect.addEventListener('change', (e) => {
    kbFilterMemberId = e.target.value;
    renderKassenbuch();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      statusFilter = btn.dataset.statusFilter;
      renderTable();
    });
  });

  sortHeaders.forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        sortKey = key;
        sortDir = key === 'share' || key === 'capital' || key === 'level' || key === 'taxRate' ? 'desc' : 'asc';
      }
      renderTable();
    });
  });

  tbody.addEventListener('click', (e) => {
    const depositId = e.target.dataset.deposit;
    const editId = e.target.dataset.edit;
    const deleteId = e.target.dataset.delete;

    if (isAdmin && depositId) {
      const found = members.find((m) => m.id === depositId);
      if (found) openDepositModal(found);
      return;
    }
    if (isAdmin && editId) {
      const found = members.find((m) => m.id === editId);
      if (found) openModal(found);
      return;
    }
    if (isAdmin && deleteId) {
      const found = members.find((m) => m.id === deleteId);
      if (found && confirm(`Mitglied "${found.name}" wirklich entfernen?`)) {
        members = members.filter((m) => m.id !== deleteId);
        saveMembers();
        renderTable();
        notify('Mitglied entfernt');
      }
      return;
    }

    const row = e.target.closest('tr[data-open-kb]');
    if (row) {
      openMemberKassenbuch(row.dataset.openKb);
    }
  });

  document.getElementById('btn-close-member-kb').addEventListener('click', closeMemberKassenbuch);
  memberKbBackdrop.addEventListener('click', (e) => {
    if (e.target === memberKbBackdrop) closeMemberKassenbuch();
  });

  document.getElementById('btn-close-deposit').addEventListener('click', closeDepositModal);
  document.getElementById('btn-cancel-deposit').addEventListener('click', closeDepositModal);
  depositBackdrop.addEventListener('click', (e) => {
    if (e.target === depositBackdrop) closeDepositModal();
  });

  depositForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('deposit-member-id').value;
    let raw = document.getElementById('deposit-amount').value.trim().replace(/\s+/g, '').replace('€', '');
    if (raw.includes(',') && raw.includes('.')) {
      raw = raw.replace(/\./g, '').replace(',', '.');
    } else if (raw.includes(',')) {
      raw = raw.replace(',', '.');
    }
    const amount = Number(raw);
    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Bitte einen gültigen positiven Betrag eingeben.');
      return;
    }
    const date = document.getElementById('deposit-date').value || todayIso();
    const note = document.getElementById('deposit-note').value.trim() || 'Kassenbuch-Einzahlung';

    members = members.map((m) => {
      if (m.id !== id) return m;
      const deposits = [{ date, note, amount: Math.round(amount * 100) / 100 }, ...(m.deposits || [])];
      const latest = deposits.reduce((max, d) => (d.date > max ? d.date : max), date);
      return {
        ...m,
        lastDeposit: latest,
        capital: Math.round((Number(m.capital || 0) + amount) * 100) / 100,
        deposits
      };
    });

    saveMembers();
    renderTable();
    closeDepositModal();
    notify(`+${formatCurrency(amount)} verbucht`);
  });

  document.getElementById('btn-copy-code').addEventListener('click', async () => {
    const code = `  const DEFAULT_MEMBERS = ${JSON.stringify(members, null, 2)};`;
    try {
      await navigator.clipboard.writeText(code);
      notify('DEFAULT_MEMBERS kopiert!');
    } catch {
      prompt('Code kopieren:', code);
    }
  });

  document.getElementById('btn-add-member').addEventListener('click', () => openModal());
  document.getElementById('btn-close-modal').addEventListener('click', closeModal);
  document.getElementById('btn-cancel-modal').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  memberForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('field-id').value;
    const existing = id ? members.find((m) => m.id === id) : null;
    const newCapital = Number(document.getElementById('field-capital').value) || 0;
    let lastDeposit = document.getElementById('field-lastDeposit').value;
    const deposits = existing ? [...(existing.deposits || [])] : [];

    if (existing && newCapital > Number(existing.capital || 0)) {
      const diff = Math.round((newCapital - Number(existing.capital || 0)) * 100) / 100;
      lastDeposit = todayIso();
      deposits.unshift({ date: lastDeposit, note: 'Manuelle Einlage-Anpassung', amount: diff });
    } else if (!existing && newCapital > 0) {
      deposits.push({ date: lastDeposit || todayIso(), note: 'Starteinlage', amount: newCapital });
    }

    const entry = {
      id: id || 'm_' + Date.now(),
      name: document.getElementById('field-name').value.trim(),
      role: document.getElementById('field-role').value.trim(),
      level: Number(document.getElementById('field-level').value) || 1,
      lastDeposit,
      taxRate: Number(document.getElementById('field-taxRate').value) || 0,
      capital: newCapital,
      joined: document.getElementById('field-joined').value,
      deposits
    };

    if (id) {
      members = members.map((m) => (m.id === id ? entry : m));
      notify('Mitglied aktualisiert');
    } else {
      members.push(entry);
      notify('Mitglied hinzugefügt');
    }

    saveMembers();
    renderTable();
    closeModal();
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(members, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'polarlogix-mitglieder.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('JSON exportiert');
  });

  document.getElementById('btn-import-json').addEventListener('click', () => importInput.click());

  importInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error('Ungültiges Format');
        members = parsed.map((item, idx) => ({
          id: item.id || `imp_${Date.now()}_${idx}`,
          name: String(item.name || 'Unbekannt'),
          role: String(item.role || 'Mitglied'),
          level: Number(item.level || 1),
          joined: String(item.joined || ''),
          lastDeposit: String(item.lastDeposit || item.joined || ''),
          taxRate: Number(item.taxRate || 0),
          capital: Number(item.capital || 0),
          deposits: Array.isArray(item.deposits) ? item.deposits : []
        }));
        saveMembers();
        renderTable();
        notify('JSON importiert');
      } catch {
        alert('Fehler beim Import: Bitte eine gültige JSON-Datei auswählen.');
      } finally {
        importInput.value = '';
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-reset-data').addEventListener('click', () => {
    if (confirm('Möchtest du die Tabelle wirklich auf die Beispieldaten zurücksetzen?')) {
      members = structuredClone(DEFAULT_MEMBERS);
      saveMembers();
      renderTable();
      notify('Daten zurückgesetzt');
    }
  });

  renderTable();
})();
