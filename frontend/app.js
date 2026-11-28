// app.js

async function init() {
  const health = await fetch('/api/health');
  if (!health.ok) {
    document.body.innerHTML = '<div class="error-state">Error: Unable to connect to server</div>';
    return;
  }

  const expenses = await fetch('/api/expenses');
  renderExpenses(await expenses.json());

  const form = document.getElementById('expense-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    if (!title || amount <= 0) {
      alert('Invalid input');
      return;
    }
    const newExpense = await fetch('/api/expenses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, amount, category })
    });
    const data = await newExpense.json();
    renderExpenses([data, ...await expenses.json()]);
    form.reset();
  });
}

function renderExpenses(expenses) {
  const expensesContainer = document.getElementById('expenses-container');
  expensesContainer.innerHTML = '';
  expenses.forEach(expense => {
    const expenseElement = document.createElement('div');
    expenseElement.innerHTML = `<strong>${expense.title}</strong> - ${expense.amount} - ${expense.category} - ${expense.created_at}`;
    expensesContainer.appendChild(expenseElement);
  });
}

init();