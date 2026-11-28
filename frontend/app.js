const form = document.getElementById('expense-form');
const expensesContainer = document.getElementById('expenses-container');

async function fetchExpenses() {
  try {
    const response = await fetch('/api/expenses');
    if (!response.ok) throw new Error('Failed to fetch');
    const data = await response.json();
    renderExpenses(data);
  } catch (err) {
    expensesContainer.textContent = 'Error loading expenses.';
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const payload = {
    title: formData.get('title'),
    amount: parseFloat(formData.get('amount')),
    category: formData.get('category')
  };

  const response = await fetch('/api/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (response.ok) {
    form.reset();
    fetchExpenses();
  }
});

function renderExpenses(expenses) {
  expensesContainer.innerHTML = '';
  expenses.forEach(expense => {
    const div = document.createElement('div');
    div.className = 'expense-item';
    const span = document.createElement('span');
    span.textContent = `${expense.title} | ${expense.amount} | ${expense.category}`;
    div.appendChild(span);
    expensesContainer.appendChild(div);
  });
}

fetchExpenses();