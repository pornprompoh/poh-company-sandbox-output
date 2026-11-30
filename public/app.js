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
    const msgBox = document.createElement('div');
    msgBox.id = 'msg-box';
    const messages = ['รักมุกที่สุดเลย', 'มุกน่ารักที่สุดในโลก', 'ป๋อรักมุกนะจุ้บๆ', 'คิดถึงมุกจัง', 'มุกคือหัวใจของป๋อ'];
    ['❤️', '❤️', '❤️'].forEach(h => {
      const span = document.createElement('span');
      span.textContent = h;
      span.style.cursor = 'pointer';
      span.onclick = (e) => {
        e.stopPropagation();
        msgBox.textContent = messages[Math.floor(Math.random() * messages.length)];
      };
      div.appendChild(span);
    });
    app.appendChild(div);
    app.appendChild(msgBox);
    document.addEventListener('click', () => { msgBox.textContent = ''; });
  }
}
document.addEventListener('DOMContentLoaded', () => renderPage('home'));