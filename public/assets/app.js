const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

async function fetchTodos() {
  const res = await fetch('/api/todos');
  const todos = await res.json();
  render(todos);
}

async function addTodo(text) {
  await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  fetchTodos();
}

async function toggleTodo(id, completed) {
  await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });
  fetchTodos();
}

async function deleteTodo(id) {
  await fetch(`/api/todos/${id}`, { method: 'DELETE' });
  fetchTodos();
}

function render(todos) {
  list.innerHTML = todos.map(t => `
    <li class="todo-item ${t.completed ? 'completed' : ''}">
      <input type="checkbox" ${t.completed ? 'checked' : ''} onchange="toggleTodo('${t.id}', this.checked)">
      <span>${t.text}</span>
      <button class="delete-btn" onclick="deleteTodo('${t.id}')">Delete</button>
    </li>
  `).join('');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!input.value.trim()) return;
  addTodo(input.value);
  input.value = '';
});

fetchTodos();