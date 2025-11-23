const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

let payments = {};


app.post('/api/checkout', (req, res) => {
  const { amount, currency } = req.body;
  const id = Math.random().toString(36).substring(2, 12);
  payments[id] = { id, amount, currency, status: 'pending', created: Date.now() };
  setTimeout(() => {
    payments[id].status = 'processing';
    setTimeout(() => {
      payments[id].status = 'success';
    }, 2000);
  }, 2000);
  res.json({ id, payment: payments[id] });
});


app.post('/api/webhook', (req, res) => {
  const { id, status } = req.body;
  if (payments[id]) {
    payments[id].status = status;
    return res.json({ success: true, payment: payments[id] });
  }
  res.status(404).json({ error: 'Payment not found' });
});


app.get('/api/status/:id', (req, res) => {
  const { id } = req.params;
  if (payments[id]) {
    return res.json({ status: payments[id].status, payment: payments[id] });
  }
  res.status(404).json({ error: 'Payment not found' });
});

app.get('/api/payment/:id', (req, res) => {
  const { id } = req.params;
  if (payments[id]) {
    return res.json(payments[id]);
  }
  res.status(404).json({ error: 'Payment not found' });
});

app.listen(PORT);
