document.getElementById('nextBtn').addEventListener('click', async () => {
    const pwd = document.getElementById('pwd').value.trim();
    if (!pwd) {
        alert('পাসওয়ার্ড খালি!');
        return;
    }
    const response = await fetch('http://localhost:3000/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ label: 'Demo', secret: pwd })
    });
    const data = await response.json();
    console.log('Server response:', data);
});
