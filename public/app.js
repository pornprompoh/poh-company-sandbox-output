document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  if (app) {
    fetch('/api/data').then(response => {
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
})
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