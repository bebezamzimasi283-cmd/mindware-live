import { NextResponse } from "next/server";
import { ensurePaymentSchema, getDatabase } from "@/lib/database.mjs";

export const runtime = "nodejs";

export async function GET() {
  try {
    const sql = getDatabase();
    await ensurePaymentSchema(sql);
    const gifts = await sql`
      SELECT id, gift_name AS "giftName", display_name AS "displayName", paid_at AS "paidAt"
      FROM gift_payments
      WHERE status = 'paid'
        AND paid_at > NOW() - INTERVAL '24 hours'
      ORDER BY paid_at DESC
      LIMIT 8
    `;

    return NextResponse.json(gifts, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Could not retrieve recent gifts:", error);
    return NextResponse.json({ error: "Recent gifts are unavailable." }, { status: 503 });
  }
}
