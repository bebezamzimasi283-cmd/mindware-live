import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const required = [
    "LIVEKIT_URL",
    "LIVEKIT_API_KEY",
    "LIVEKIT_API_SECRET",
    "HOST_ACCESS_CODE",
    "DATABASE_URL",
    "APP_URL",
    "PAYFAST_MERCHANT_ID",
    "PAYFAST_MERCHANT_KEY",
    "PAYFAST_PASSPHRASE",
  ];
  const missing = required.filter((name) => !process.env[name]);

  return NextResponse.json(
    { status: missing.length === 0 ? "ready" : "setup_required", missing },
    { status: missing.length === 0 ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
