function renderPage(page) {
  const app = document.getElementById('app');
  if (app) { app.innerHTML = ''; }
  if (page === 'home') {
    const h1 = document.createElement('h1');
    h1.textContent = 'ป๋อรัก Mook นะจุ้บๆ';
    const btn = document.createElement('button');
    btn.textContent = 'กดตรงนี้เพื่อบอกรัก';
    btn.className = 'love-btn';
    btn.onclick = () => {
      for (let i = 0; i < 10; i++) {
        const span = document.createElement('span');
        span.textContent = ['💖', '💕', '💗', '💓', '💞'][Math.floor(Math.random() * 5)];
        span.className = 'falling-emoji';
        span.style.left = Math.random() * 100 + 'vw';
        span.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(span);
        setTimeout(() => span.remove(), 4000);
      }
    };
    app.appendChild(h1);
    app.appendChild(btn);
  } else {
    const div = document.createElement('div');
    div.className = 'heart-row';
    div.textContent = '❤️❤️❤️';
    app.appendChild(div);
  }
}
document.addEventListener('DOMContentLoaded', () => renderPage('home'));