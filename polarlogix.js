// Polarlogix Unternehmens- & Beteiligungsverwaltung

(() => {
  const STORAGE_KEY = 'hx_polarlogix_members_v4';
  const INACTIVE_AFTER_DAYS = 2; // Inaktiv, wenn seit >= 2 Tagen keine neue Einzahlung/Erhöhung erfolgt ist

  const DEFAULT_MEMBERS = [
    { id: 'm1', name: 'Wolfsblut Cargo', role: 'Gründer', level: 18, joined: '2026-12-13', lastDeposit: '2026-12-29', taxRate: 10, capital: 107637.92 },
    { id: 'm2', name: 'DC Henker', role: 'Mitglied', level: 18, joined: '2026-12-19', lastDeposit: '2026-12-29', taxRate: 10, capital: 88682.40 },
    { id: 'm3', name: 'Trans Industries', role: 'Mitglied', level: 13, joined: '2026-12-19', lastDeposit: '2026-12-29', taxRate: 10, capital: 21158.21 },
    { id: 'm4', name: 'Dortmund eSports e. V.', role: 'Mitglied', level: 12, joined: '2026-12-25', lastDeposit: '2026-12-29', taxRate: 3, capital: 2704.74 },
    { id: 'm5', name: 'HuRRiCaNe Solution', role: 'Mitglied', level: 8, joined: '2026-12-27', lastDeposit: '2026-12-29', taxRate: 5, capital: 362.68 },
    { id: 'm6', name: 'Lennox transport GMBH', role: 'Mitglied', level: 11, joined: '2026-12-19', lastDeposit: '2026-12-27', taxRate: 3, capital: 343.94 },
    { id: 'm7', name: 'Chaos Transporte', role: 'Mitglied', level: 10, joined: '2026-12-26', lastDeposit: '2026-12-29', taxRate: 1, capital: 292.14 },
    { id: 'm8', name: 'MagicLogistik', role: 'Mitglied', level: 7, joined: '2026-12-22', lastDeposit: '2026-12-29', taxRate: 2, capital: 215.65 }
  ];

  const isAdmin = new URLSearchParams(window.location.search).get('admin') === '1';

  let members = loadMembers();
  let statusFilter = 'all';
  let searchQuery = '';
  let sortKey = 'capital';
  let sortDir = 'desc';

  if (isAdmin) {
    document.querySelectorAll('.admin-only').forEach((el) => {
      el.hidden = false;
    });
  }

  const tbody = document.getElementById('plx-table-body');
  const searchInput = document.getElementById('plx-search');
  const filterBtns = document.querySelectorAll('[data-status-filter]');
  const sortHeaders = document.querySelectorAll('.plx-table th.sortable');

  const modalBackdrop = document.getElementById('plx-modal-backdrop');
  const modalTitle = document.getElementById('plx-modal-title');
  const memberForm = document.getElementById('plx-member-form');
  const depositBackdrop = document.getElementById('plx-deposit-backdrop');
  const depositForm = document.getElementById('plx-deposit-form');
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

  function renderTable() {
    updateStats();
    updateSortIndicators();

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
        <tr>
          <td class="plx-member-name">${escapeHtml(m.name)}</td>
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

  // Event Listeners
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTable();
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
    if (!isAdmin) return;
    const depositId = e.target.dataset.deposit;
    const editId = e.target.dataset.edit;
    const deleteId = e.target.dataset.delete;
    if (depositId) {
      const found = members.find((m) => m.id === depositId);
      if (found) openDepositModal(found);
    } else if (editId) {
      const found = members.find((m) => m.id === editId);
      if (found) openModal(found);
    } else if (deleteId) {
      const found = members.find((m) => m.id === deleteId);
      if (found && confirm(`Mitglied "${found.name}" wirklich entfernen?`)) {
        members = members.filter((m) => m.id !== deleteId);
        saveMembers();
        renderTable();
        notify('Mitglied entfernt');
      }
    }
  });

  function openDepositModal(member) {
    document.getElementById('deposit-member-id').value = member.id;
    document.getElementById('deposit-member-name').textContent = member.name;
    document.getElementById('deposit-current-capital').textContent = formatCurrency(member.capital);
    document.getElementById('deposit-amount').value = '';
    depositBackdrop.classList.add('open');
    document.getElementById('deposit-amount').focus();
  }

  function closeDepositModal() {
    depositBackdrop.classList.remove('open');
  }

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
    members = members.map((m) => (m.id === id ? {
      ...m,
      lastDeposit: todayIso(),
      capital: Math.round((Number(m.capital || 0) + amount) * 100) / 100
    } : m));
    saveMembers();
    renderTable();
    closeDepositModal();
    notify(`+${formatCurrency(amount)} verbucht`);
  });

  document.getElementById('btn-copy-code').addEventListener('click', async () => {
    const lines = members.map((m) =>
      `    { id: '${m.id}', name: '${m.name.replace(/'/g, "\\'")}', role: '${m.role.replace(/'/g, "\\'")}', level: ${Number(m.level || 1)}, joined: '${m.joined}', lastDeposit: '${m.lastDeposit || m.joined}', taxRate: ${Number(m.taxRate || 0)}, capital: ${Number(m.capital || 0).toFixed(2)} }`
    );
    const code = `  const DEFAULT_MEMBERS = [\n${lines.join(',\n')}\n  ];`;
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
    if (existing && newCapital > Number(existing.capital || 0)) {
      lastDeposit = todayIso();
    }

    const entry = {
      id: id || 'm_' + Date.now(),
      name: document.getElementById('field-name').value.trim(),
      role: document.getElementById('field-role').value.trim(),
      level: Number(document.getElementById('field-level').value) || 1,
      lastDeposit,
      taxRate: Number(document.getElementById('field-taxRate').value) || 0,
      capital: newCapital,
      joined: document.getElementById('field-joined').value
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
          capital: Number(item.capital || 0)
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
      notify('Beispieldaten wiederhergestellt');
    }
  });

  renderTable();
})();
