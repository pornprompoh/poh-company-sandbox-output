const app = document.getElementById('app');

async function fetchGreeting() {
  app.textContent = 'Loading...';
  try {
    const response = await fetch('/api/greeting');
    if (!response.ok) throw new Error('Failed to load');
    const data = await response.json();
    render(data.message);
  } catch (err) {
    renderError();
  }
}

function render(text) {
  app.innerHTML = '';
  const h1 = document.createElement('h1');
  h1.className = 'greeting';
  h1.textContent = text;
  app.appendChild(h1);
}

function renderError() {
  app.innerHTML = '';
  const div = document.createElement('div');
  div.className = 'error';
  
  const p = document.createElement('p');
  p.textContent = 'Error loading greeting';
  
  const btn = document.createElement('button');
  btn.className = 'retry-btn';
  btn.textContent = 'Retry';
  btn.onclick = () => location.reload();
  
  div.appendChild(p);
  div.appendChild(btn);
  app.appendChild(div);
}

fetchGreeting();