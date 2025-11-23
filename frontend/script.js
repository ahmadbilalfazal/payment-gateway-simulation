const api = 'http://localhost:4000/api';
const form = document.getElementById('checkout-form');
const statusDiv = document.getElementById('status');
const transactionDiv = document.getElementById('transaction');
const lookupBtn = document.getElementById('lookup-btn');
const webhookBtn = document.getElementById('webhook-btn');
const lookupIdInput = document.getElementById('lookup-id');
const lookupResult = document.getElementById('lookup-result');
let paymentId = null;

form.onsubmit = async e => {
  e.preventDefault();
  statusDiv.textContent = 'Processing...';
  transactionDiv.textContent = '';
  const amount = document.getElementById('amount').value;
  const currency = document.getElementById('currency').value;
  const res = await fetch(api + '/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount, currency })
  });
  const data = await res.json();
  paymentId = data.id;
  transactionDiv.innerHTML = `Transaction ID: <b>${paymentId}</b><br>Amount: <b>${data.payment.amount}</b> <b>${data.payment.currency}</b>`;
  pollStatus();
};

lookupBtn.onclick = async () => {
  const id = lookupIdInput.value.trim();
  if (!id) return;
  lookupResult.textContent = 'Checking...';
  const res = await fetch(api + '/status/' + id);
  const data = await res.json();
  if (data.payment) {
    lookupResult.innerHTML = `Status: <b>${data.status}</b><br>Amount: <b>${data.payment.amount}</b> <b>${data.payment.currency}</b>`;
  } else {
    lookupResult.textContent = 'Payment not found.';
  }
};

webhookBtn.onclick = async () => {
  const id = lookupIdInput.value.trim();
  if (!id) return;
  lookupResult.textContent = 'Sending webhook...';
  const res = await fetch(api + '/webhook', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, status: 'failed' })
  });
  const data = await res.json();
  if (data.payment) {
    lookupResult.innerHTML = `Webhook sent. Status: <b>${data.payment.status}</b>`;
  } else {
    lookupResult.textContent = 'Payment not found.';
  }
};

async function pollStatus() {
  if (!paymentId) return;
  let interval = setInterval(async () => {
    const res = await fetch(api + '/status/' + paymentId);
    const data = await res.json();
    if (data.status === 'success') {
      statusDiv.textContent = 'Payment Successful!';
      clearInterval(interval);
    } else if (data.status === 'processing') {
      statusDiv.textContent = 'Payment Processing...';
    } else if (data.status === 'pending') {
      statusDiv.textContent = 'Payment Pending...';
    } else if (data.status === 'failed') {
      statusDiv.textContent = 'Payment Failed!';
      clearInterval(interval);
    } else {
      statusDiv.textContent = 'Payment Not Found.';
      clearInterval(interval);
    }
  }, 1200);
}
