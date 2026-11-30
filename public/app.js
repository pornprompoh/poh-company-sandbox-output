document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  if (app) {
    const h1 = document.createElement('h1');
    h1.textContent = 'ป๋อรัก Mook นะจุ้บๆ';
    const p = document.createElement('p');
    p.textContent = 'You are my sunshine!';
    app.innerHTML = '';
    app.appendChild(h1);
    app.appendChild(p);
  }
});