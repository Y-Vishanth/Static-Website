(() => {
  'use strict';

  const STORAGE_KEY = 'fintrack_transactions_v1';

  const elements = {
    form: document.getElementById('entry-form'),
    formMessage: document.getElementById('form-message'),
    tbody: document.getElementById('transaction-body'),
    emptyState: document.getElementById('empty-state'),
    search: document.getElementById('search'),
    exportBtn: document.getElementById('export-csv'),
    totalIncome: document.getElementById('total-income'),
    totalExpense: document.getElementById('total-expense'),
    netBalance: document.getElementById('net-balance')
  };

  const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  });

  const nowDate = new Date().toISOString().split('T')[0];
  elements.form.elements.date.value = nowDate;

  let transactions = readTransactions();

  function readTransactions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeTransactions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }

  function sanitizeText(value) {
    return String(value).trim().replace(/\s+/g, ' ').slice(0, 120);
  }

  function validateForm(data) {
    if (!['income', 'expense'].includes(data.type)) return 'Invalid transaction type.';
    if (!data.category) return 'Category is required.';
    if (!Number.isFinite(data.amount) || data.amount <= 0) return 'Amount must be greater than zero.';
    if (!data.date) return 'Date is required.';
    return '';
  }

  function calculateTotals(list) {
    return list.reduce(
      (acc, item) => {
        if (item.type === 'income') acc.income += item.amount;
        if (item.type === 'expense') acc.expense += item.amount;
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }

  function renderSummary(list) {
    const totals = calculateTotals(list);
    elements.totalIncome.textContent = currency.format(totals.income);
    elements.totalExpense.textContent = currency.format(totals.expense);
    elements.netBalance.textContent = currency.format(totals.income - totals.expense);
  }

  function buildRow(item) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.date}</td>
      <td>${item.type}</td>
      <td>${item.category}</td>
      <td>${item.note || '—'}</td>
      <td class="align-right">${currency.format(item.amount)}</td>
      <td class="align-right">
        <button type="button" class="delete-btn" data-id="${item.id}">Delete</button>
      </td>
    `;
    return tr;
  }

  function renderTable(list) {
    elements.tbody.textContent = '';
    elements.emptyState.hidden = list.length > 0;

    const sorted = [...list].sort((a, b) => b.date.localeCompare(a.date));
    sorted.forEach((item) => {
      elements.tbody.appendChild(buildRow(item));
    });
  }

  function render(filtered = transactions) {
    renderSummary(filtered);
    renderTable(filtered);
  }

  function filterTransactions(term) {
    const query = sanitizeText(term).toLowerCase();
    if (!query) return transactions;
    return transactions.filter((item) => {
      return item.category.toLowerCase().includes(query) || (item.note || '').toLowerCase().includes(query);
    });
  }

  function createTransaction(formData) {
    return {
      id: crypto.randomUUID(),
      type: formData.get('type'),
      category: sanitizeText(formData.get('category')).slice(0, 40),
      amount: Number.parseFloat(formData.get('amount')),
      date: formData.get('date'),
      note: sanitizeText(formData.get('note'))
    };
  }

  function downloadCSV(list) {
    const header = ['id', 'date', 'type', 'category', 'note', 'amount'];
    const rows = list.map((item) =>
      [item.id, item.date, item.type, item.category, item.note || '', item.amount]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    );

    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fintrack-export-${nowDate}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  elements.form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(elements.form);
    const transaction = createTransaction(formData);
    const error = validateForm(transaction);

    if (error) {
      elements.formMessage.textContent = error;
      return;
    }

    transactions.push(transaction);
    writeTransactions();

    elements.form.reset();
    elements.form.elements.date.value = nowDate;
    elements.formMessage.textContent = 'Transaction added successfully.';
    render(filterTransactions(elements.search.value));
  });

  elements.tbody.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const id = target.dataset.id;
    if (!id) return;

    transactions = transactions.filter((item) => item.id !== id);
    writeTransactions();
    render(filterTransactions(elements.search.value));
  });

  elements.search.addEventListener('input', (event) => {
    const target = event.target;
    render(filterTransactions(target.value));
  });

  elements.exportBtn.addEventListener('click', () => {
    downloadCSV(filterTransactions(elements.search.value));
  });

  render();
})();
