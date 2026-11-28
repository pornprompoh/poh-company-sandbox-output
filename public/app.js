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
  app.innerHTML = '<div class="error"><p>Error loading greeting</p><button class="retry-btn" onclick="location.reload()">Retry</button></div>';
}

fetchGreeting();