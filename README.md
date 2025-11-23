# Payment Gateway Simulation

A professional Node.js payment gateway simulation with an Express backend and a simple frontend. Features:
- Checkout page
- Webhook endpoint
- Payment status tracking
- Clean UI, no comments

## Stack
- Node.js
- Express
- HTML/CSS/JS (frontend)

## How to Run
1. Install dependencies: `npm install`
2. Start the backend: `cd backend && node server.js`
3. Open `frontend/index.html` in your browser

## Demonstrating Real Payment Gateway Features

- After submitting a payment, you will see a unique Transaction ID and payment details.
- The payment status updates in real time (pending → processing → success/failure).
- You can enter any Transaction ID in the lookup box to check its status at any time.
- Use the "Simulate Webhook (Fail)" button to trigger the webhook endpoint and set the payment status to `failed` (just like a real payment gateway would do from an external system).
- You can also trigger the webhook manually using curl or Postman:

```
curl -X POST http://localhost:4000/api/webhook -H "Content-Type: application/json" -d '{"id":"YOUR_ID","status":"failed"}'
```

This demonstrates that the backend supports real webhook updates and status polling, just like a real payment gateway.
