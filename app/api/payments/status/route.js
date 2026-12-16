import { NextResponse } from "next/server";
import { ensurePaymentSchema, getDatabase } from "@/lib/database.mjs";

export const runtime = "nodejs";

export async function GET(request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid payment reference." }, { status: 400 });
  }

  try {
    const sql = getDatabase();
    await ensurePaymentSchema(sql);
    const [payment] = await sql`
      SELECT status, gift_name
      FROM gift_payments
      WHERE id = ${id}
      LIMIT 1
    `;

    if (!payment) {
      return NextResponse.json({ error: "Payment not found." }, { status: 404 });
    }

    return NextResponse.json(payment, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Could not retrieve payment status:", error);
    return NextResponse.json({ error: "Payment status is unavailable." }, { status: 503 });
  }
}
