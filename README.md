# Business Hub Job Portal

A deploy-ready Next.js application for Business Hub with a landing page, authentication screens, applicant workflow, payment requirement logic, user dashboard, admin panel, legal pages, help center, FAQ, and API route stubs for payment/support/auth workflows.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Deployment Notes

- Deploy on Vercel as a standard Next.js project.
- Configure secrets in Vercel environment variables before enabling real payments:
  - `PAYSTACK_SECRET_KEY`
  - `PAYSTACK_PUBLIC_KEY`
  - `MPESA_CONSUMER_KEY`
  - `MPESA_CONSUMER_SECRET`
  - `MPESA_SHORTCODE`
  - `JWT_SECRET`
  - `DATABASE_URL`
- Payment API routes call the real Paystack Transaction API and Safaricom M-Pesa Daraja STK Push endpoints when the required environment variables are configured.
- Copy `.env.example` to `.env.local` for local development and replace placeholder values.
- Replace the demo persistence layer in `lib/data.js` with SQLite or PostgreSQL before accepting live users or payments.

## Payment Flow

- Paystack: `/api/payments/paystack` initializes checkout on `action=initialize` and verifies references on `action=verify`.
- M-Pesa: `/api/payments/mpesa` initiates STK Push and receives callbacks through `/api/payments/webhook?provider=mpesa`.
- Webhooks must update a real database in production so dashboard payment status cannot be spoofed from the browser.

## Included Pages

- `/` landing page
- `/register`
- `/login`
- `/apply`
- `/payment`
- `/dashboard`
- `/admin`
- `/help`
- `/legal/terms`
- `/legal/privacy`
- `/legal/refund`
- `/legal/payment`
- `/legal/cookies`
