const API_URL = '/api';

async function fetchHealth() {
  const response = await fetch(`${API_URL}/health`);
  return response.json();
}

async function fetchExpenses() {
  const response = await fetch(`${API_URL}/expenses`);
  return response.json();
}

async function addExpense(expense) {
  const response = await fetch(`${API_URL}/expenses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(expense)
  });
  return response.json();
}

async function deleteExpense(id) {
  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: 'DELETE'
  });
  return response.json();
}

function renderExpenses(expenses) {
  const expensesList = document.getElementById('expenses-list');
  expensesList.innerHTML = '';
  expenses.forEach(expense => {
    const li = document.createElement('li');
    li.textContent = `${expense.title} - ${expense.amount} - ${expense.category} - ${new Date(expense.created_at).toLocaleString()}`;
    li.innerHTML += `<button onclick='deleteExpense(${expense.id})'>Delete</button>`;
    expensesList.appendChild(li);
  });
}

async function init() {
  const health = await fetchHealth();
  if (!health.ok) {
    document.body.innerHTML = '<div class="error-state">Error: Unable to connect to server</div>';
    return;
  }

  const expenses = await fetchExpenses();
  renderExpenses(expenses);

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
    const newExpense = await addExpense({ title, amount, category });
    renderExpenses([newExpense, ...expenses]);
    form.reset();
  });
}

init();