document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  if (app) {
    fetch('/api/data')
      .then(response => response.json())
      .then(data => {
        if (data.message) {
          app.textContent = data.message;
        } else {
          app.textContent = 'Error';
        }
      })
      .catch(error => {
        app.textContent = 'Error';
      });
  }
});