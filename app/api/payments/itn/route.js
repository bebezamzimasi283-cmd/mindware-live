import { NextResponse } from "next/server";
import { ensurePaymentSchema, getDatabase } from "@/lib/database.mjs";
import {
  hasValidPayFastSignature,
  payFastValidationUrl,
} from "@/lib/payfast.mjs";

export const runtime = "nodejs";

function acknowledgement(message, status = 200) {
  return new Response(message, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function POST(request) {
  const rawBody = await request.text();
  const fields = Object.fromEntries(new URLSearchParams(rawBody));
  const passphrase = process.env.PAYFAST_PASSPHRASE;
  const merchantId = process.env.PAYFAST_MERCHANT_ID;
  const paymentId = fields.m_payment_id;
  const providerPaymentId = fields.pf_payment_id;
  const amountCents = Math.round(Number(fields.amount_gross) * 100);

  if (!passphrase || !merchantId) {
    return acknowledgement("Payment notifications are not configured.", 503);
  }
  if (
    !hasValidPayFastSignature(fields, passphrase) ||
    fields.merchant_id !== merchantId ||
    !paymentId ||
    !providerPaymentId ||
    fields.payment_status !== "COMPLETE" ||
    !Number.isSafeInteger(amountCents) ||
    amountCents < 1
  ) {
    return acknowledgement("Invalid payment notification.", 400);
  }

  try {
    const validationResponse = await fetch(payFastValidationUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: rawBody,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!validationResponse.ok || (await validationResponse.text()).trim() !== "VALID") {
      return acknowledgement("Payment notification was not verified.", 400);
    }

    const sql = getDatabase();
    await ensurePaymentSchema(sql);

    const [existing] = await sql`
      SELECT status, pf_payment_id
      FROM gift_payments
      WHERE id = ${paymentId}
      LIMIT 1
    `;
    if (!existing) {
      return acknowledgement("Unknown payment reference.", 404);
    }
    if (existing.status === "paid") {
      return existing.pf_payment_id === providerPaymentId
        ? acknowledgement("OK")
        : acknowledgement("Payment reference mismatch.", 400);
    }

    const updated = await sql`
      UPDATE gift_payments
      SET status = 'paid', pf_payment_id = ${providerPaymentId}, paid_at = NOW()
      WHERE id = ${paymentId}
        AND status = 'pending'
        AND amount_cents = ${amountCents}
      RETURNING id
    `;
    if (updated.length !== 1) {
      return acknowledgement("Payment amount or status did not match.", 400);
    }

    return acknowledgement("OK");
  } catch (error) {
    console.error("Could not process PayFast notification:", error);
    return acknowledgement("Could not process payment notification.", 500);
  }
}
