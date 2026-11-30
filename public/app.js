async function fetchSummary() {
    try {
        const res = await fetch('/api/summary');
        const data = await res.json();
        document.getElementById('total-income').textContent = `$${data.totalIncome.toFixed(2)}`;
        document.getElementById('total-expense').textContent = `$${data.totalExpense.toFixed(2)}`;
        document.getElementById('net-balance').textContent = `$${data.netBalance.toFixed(2)}`;
    } catch (e) { console.error('Summary fetch failed'); }
}
async function fetchTransactions(type = 'all') {
    const list = document.getElementById('transaction-list');
    list.textContent = 'Loading...';
    try {
        const url = type === 'all' ? '/api/transactions' : `/api/transactions?type=${type}`;
        const res = await fetch(url);
        const data = await res.json();
        list.textContent = '';
        if (data.length === 0) list.textContent = 'No transactions found.';
        data.forEach(t => {
            const div = document.createElement('div');
            div.className = 'card';
            const span = document.createElement('span');
            span.textContent = `${t.title} - $${t.amount.toFixed(2)} (${t.type})`;
            const btn = document.createElement('button');
            btn.textContent = 'Delete';
            btn.onclick = () => deleteTx(t.id);
            div.appendChild(span);
            div.appendChild(btn);
            list.appendChild(div);
        });
    } catch (e) { list.textContent = 'Error loading data.'; }
}
async function deleteTx(id) {
    await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
    fetchSummary(); fetchTransactions();
}
const form = document.getElementById('transaction-form');
if (form) {
  form.onsubmit = async (e) => {
    e.preventDefault();
    const body = { title: document.getElementById('title').value, amount: parseFloat(document.getElementById('amount').value), type: document.getElementById('type').value, category: document.getElementById('category').value };
    await fetch('/api/transactions', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body) });
    form.reset();
    fetchSummary(); fetchTransactions();
  };
}
window.filterTransactions = fetchTransactions;
fetchSummary(); fetchTransactions();