import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { ensurePaymentSchema, getDatabase } from "@/lib/database.mjs";
import { createPayFastFields, GIFT_OPTIONS, payFastProcessUrl } from "@/lib/payfast.mjs";

export const runtime = "nodejs";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send valid JSON." }, { status: 400 });
  }

  const gift = Object.hasOwn(GIFT_OPTIONS, body.giftId) ? GIFT_OPTIONS[body.giftId] : null;
  const displayName = typeof body.displayName === "string" ? body.displayName.trim() : "";
  if (!gift) {
    return NextResponse.json({ error: "Choose one of the listed gifts." }, { status: 400 });
  }
  if (!/^[\p{L}\p{N} _.-]{1,24}$/u.test(displayName)) {
    return NextResponse.json({ error: "Enter a valid display name." }, { status: 400 });
  }

  const id = randomUUID();
  const appUrl = process.env.APP_URL?.replace(/\/+$/, "");

  try {
    const fields = createPayFastFields({ id, gift, displayName, appUrl });
    const sql = getDatabase();
    await ensurePaymentSchema(sql);
    await sql`
      INSERT INTO gift_payments
        (id, gift_id, gift_name, display_name, amount_cents, status)
      VALUES
        (${id}, ${body.giftId}, ${gift.name}, ${displayName}, ${gift.amountCents}, 'pending')
    `;

    return NextResponse.json(
      { id, action: payFastProcessUrl(), fields },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Could not create a gift payment:", error);
    return NextResponse.json(
      { error: "Payments are not configured yet. Please try again later." },
      { status: 503 },
    );
  }
}
