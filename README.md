# Maya Checkout (Home Task)

A small React checkout screen with Debit/Credit Card form and Order Summary. Built with Vite + React; no UI component libraries.

## How to run

```bash
npm install
npm start
```

(or `npm run dev`). Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## What’s included

- **Layout**: Left column (Back to Merchant, **QR and e-Wallets** with brand logos from URLs, divider, Debit/Credit Card section with **default card image**, form, security banner), right column (brand + Order Summary). Single column on mobile.
- **QR and e-Wallets**: Maya, GCash/QR Ph, WeChat Pay, GrabPay — logos from official/brand URLs; fallback to initial letter if image fails.
- **Default card image**: Small card illustration next to "Debit/Credit Card" (no external image).
- **Form**: First Name, Last Name, Card Number, Expiry Date, CVV with client-side validation.
- **Validation**: Required fields (Card Number, Expiry Date, CVV); invalid state (red border + error text); “Confirm and pay” disabled until valid; mock submit message on success.
- **Bonus**: Luhn check, card scheme detection (Visa, Mastercard, Amex, JCB), scheme shown next to card number and in header logos; responsive breakpoints (desktop ≥1024px, tablet ~768–1024px, mobile ~375–414px).

## Test card numbers

Use these **4 Luhn-valid** numbers to test the form (Expiry: any future MM/YY, e.g. `12/28`; CVV: `123` or Amex `1234`):

| Scheme       | Card number (spaces optional)     |
|-------------|------------------------------------|
| **Visa**    | `4111 1111 1111 1111`             |
| **Mastercard** | `5500 0000 0000 0004`          |
| **Amex**    | `3782 8224 6310 005`              |
| **JCB**     | `3530 1113 3330 0000`             |
