# MINDWARE LIVE

MINDWARE LIVE is a Next.js app for a single public live room. Video is delivered with LiveKit Cloud, public room chat uses LiveKit data messages, and paid gifts use PayFast hosted checkout with Postgres-backed payment confirmation.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```sh
npm install
cp .env.example .env.local
npm run dev
```

Set the environment values in `.env.local` before connecting services. The app creates its `gift_payments` table on first use; `DATABASE_URL` must point to a Postgres database.

## Configure services

1. **Live video:** Create a LiveKit Cloud project and set `LIVEKIT_URL`, `LIVEKIT_API_KEY`, and `LIVEKIT_API_SECRET`. The app issues short-lived viewer tokens and only grants camera/microphone publishing to a host who supplies the server-side `HOST_ACCESS_CODE`.
2. **Database:** Create a Postgres database (for example, Neon) and set `DATABASE_URL` to its pooled connection string.
3. **PayFast:** Add the merchant ID, merchant key, and passphrase to `PAYFAST_MERCHANT_ID`, `PAYFAST_MERCHANT_KEY`, and `PAYFAST_PASSPHRASE`. Start with `PAYFAST_MODE=sandbox`. The app creates hosted checkout forms and only marks a gift paid after checking the signed ITN with PayFast.
4. **Hosting:** Import the repository into Vercel, add all values from `.env.example` in the project’s environment variables, and deploy. Set `APP_URL` to the canonical HTTPS deployment URL without a trailing slash. Check `/api/health` after deployment; it lists any missing variable names, never their values.
5. Test a complete stream and sandbox payment before changing `PAYFAST_MODE` to `live`.

Generate `HOST_ACCESS_CODE` as a long random secret and only give it to the broadcaster. Never commit `.env.local` or production credentials. The host passcode is checked by the server; it is not embedded in the browser app.

## Behavior and current limits

- Viewers can join without accounts. Chat and stream participation are public and ephemeral.
- Gift options are fixed at R20, R50, and R100. A confirmed payment is shown in the live room; gift credits are not stored as a wallet.
- The 18+ check is self-attestation, not age verification. There is not yet a moderation console, reporting/ban workflow, or user account system. Add those before promoting the room broadly.
- LiveKit Cloud, a reachable Postgres database, PayFast merchant credentials, and a Vercel deployment are required for the app to work online. This repository does not contain those credentials or provision those accounts.

## Checks

```sh
npm test
npm run build
```
