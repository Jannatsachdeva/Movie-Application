const form = document.getElementById('form');
const statusText = document.getElementById('status');

form.addEventListener('submit', async e => {
  e.preventDefault();
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    statusText.textContent = data.success || data.error;
    if (res.ok) form.reset();
  } catch {
    statusText.textContent = 'Could not reach the server. Try again.';
  }
});
