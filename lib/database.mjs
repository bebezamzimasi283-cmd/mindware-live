import postgres from "postgres";

let client;

export function getDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!client) {
    client = postgres(process.env.DATABASE_URL, {
      max: 1,
      idle_timeout: 20,
      connect_timeout: 10,
    });
  }

  return client;
}

export async function ensurePaymentSchema(sql = getDatabase()) {
  await sql`
    CREATE TABLE IF NOT EXISTS gift_payments (
      id TEXT PRIMARY KEY,
      gift_id TEXT NOT NULL,
      gift_name TEXT NOT NULL,
      display_name TEXT NOT NULL,
      amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
      status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'cancelled')),
      pf_payment_id TEXT UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      paid_at TIMESTAMPTZ
    )
  `;
}
