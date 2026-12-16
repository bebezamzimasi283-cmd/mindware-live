import { NextResponse } from "next/server";
import { createRoomToken, hasValidHostCode } from "@/lib/livekit.mjs";

export const runtime = "nodejs";

const namePattern = /^[\p{L}\p{N} _.-]{1,24}$/u;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send valid JSON." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const role = body.role;

  if (!namePattern.test(name)) {
    return NextResponse.json(
      { error: "Choose a name of 1–24 letters, numbers, spaces, dots, or dashes." },
      { status: 400 },
    );
  }
  if (role !== "viewer" && role !== "host") {
    return NextResponse.json({ error: "Choose viewer or host access." }, { status: 400 });
  }
  if (role === "host" && !hasValidHostCode(body.hostCode)) {
    return NextResponse.json({ error: "The host access code is not valid." }, { status: 401 });
  }

  try {
    const credentials = await createRoomToken({ name, role });
    return NextResponse.json(credentials, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Could not create a LiveKit token:", error);
    return NextResponse.json(
      { error: "Live video is not configured yet." },
      { status: 503 },
    );
  }
}
