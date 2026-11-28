const form = document.getElementById('todo-form'); const input = document.getElementById('todo-input'); const list = document.getElementById('todo-list'); async function fetchTodos() { const res = await fetch('/api/todos'); const todos = await res.json(); render(todos); } function render(todos) { list.innerHTML = todos.map(t => `
      <li class="todo-item ${t.completed ? 'completed' : ''}">
        <input type="checkbox" ${t.completed ? 'checked' : ''} onchange="toggleTodo('${t.id}', ${!t.completed})">
        <span>${t.text}</span>
        <button class="delete-btn" onclick="deleteTodo('${t.id}')">Delete</button>
      </li>
    `).join(''); } async function toggleTodo(id, completed) { await fetch(`/api/todos/${id}`, { method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ completed }) }); fetchTodos(); } async function deleteTodo(id) { await fetch(`/api/todos/${id}`, { method: 'DELETE' }); fetchTodos(); } form.onsubmit = async (e) => { e.preventDefault(); await fetch('/api/todos', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ text: input.value }) }); input.value = ''; fetchTodos(); }; fetchTodos();