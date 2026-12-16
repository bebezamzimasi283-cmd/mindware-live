import { randomUUID, timingSafeEqual } from "node:crypto";
import { AccessToken } from "livekit-server-sdk";

export const LIVE_ROOM_NAME = "mindware-live";

export function hasValidHostCode(candidate) {
  const expected = process.env.HOST_ACCESS_CODE;
  if (!expected || typeof candidate !== "string") return false;

  const expectedBytes = Buffer.from(expected);
  const candidateBytes = Buffer.from(candidate);

  return (
    expectedBytes.length === candidateBytes.length &&
    timingSafeEqual(expectedBytes, candidateBytes)
  );
}

export async function createRoomToken({ name, role }) {
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const serverUrl = process.env.LIVEKIT_URL;

  if (!apiKey || !apiSecret || !serverUrl) {
    throw new Error("LiveKit is not configured.");
  }

  const token = new AccessToken(apiKey, apiSecret, {
    identity: randomUUID(),
    name,
    metadata: role,
    ttl: "2h",
  });

  token.addGrant({
    room: LIVE_ROOM_NAME,
    roomJoin: true,
    canSubscribe: true,
    canPublish: role === "host",
    canPublishData: true,
  });

  return { token: await token.toJwt(), serverUrl };
}
