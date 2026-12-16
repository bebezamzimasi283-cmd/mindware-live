import { createHash, timingSafeEqual } from "node:crypto";

export const GIFT_OPTIONS = Object.freeze({
  rose: { name: "Rose", amountCents: 2_000 },
  heart: { name: "Heart", amountCents: 5_000 },
  crown: { name: "Crown", amountCents: 10_000 },
});

export function encodePayFastValue(value) {
  return encodeURIComponent(String(value))
    .replace(/[!'()*~]/g, (character) =>
      `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
    )
    .replace(/%20/g, "+");
}

export function createPayFastSignature(fields, passphrase = "") {
  const values = Object.entries(fields)
    .filter(([key, value]) => key !== "signature" && value !== "" && value != null)
    .map(([key, value]) => `${encodePayFastValue(key)}=${encodePayFastValue(value)}`);

  if (passphrase) {
    values.push(`passphrase=${encodePayFastValue(passphrase)}`);
  }

  return createHash("md5").update(values.join("&")).digest("hex");
}

export function hasValidPayFastSignature(fields, passphrase) {
  if (!fields.signature || !passphrase) return false;

  const expected = Buffer.from(createPayFastSignature(fields, passphrase));
  const received = Buffer.from(fields.signature);

  return expected.length === received.length && timingSafeEqual(expected, received);
}

export function payFastProcessUrl(mode = process.env.PAYFAST_MODE) {
  return mode === "live"
    ? "https://www.payfast.co.za/eng/process"
    : "https://sandbox.payfast.co.za/eng/process";
}

export function payFastValidationUrl(mode = process.env.PAYFAST_MODE) {
  return mode === "live"
    ? "https://www.payfast.co.za/eng/query/validate"
    : "https://sandbox.payfast.co.za/eng/query/validate";
}

export function createPayFastFields({ id, gift, displayName, appUrl }) {
  const merchantId = process.env.PAYFAST_MERCHANT_ID;
  const merchantKey = process.env.PAYFAST_MERCHANT_KEY;
  const passphrase = process.env.PAYFAST_PASSPHRASE;

  if (!merchantId || !merchantKey || !passphrase) {
    throw new Error("PayFast merchant credentials are not configured.");
  }
  if (!appUrl) {
    throw new Error("APP_URL is not configured.");
  }

  const fields = {
    merchant_id: merchantId,
    merchant_key: merchantKey,
    return_url: `${appUrl}/payment/return?id=${encodeURIComponent(id)}`,
    cancel_url: `${appUrl}/payment/return?id=${encodeURIComponent(id)}&cancelled=1`,
    notify_url: `${appUrl}/api/payments/itn`,
    m_payment_id: id,
    amount: (gift.amountCents / 100).toFixed(2),
    item_name: `${gift.name} gift`,
    item_description: `MINDWARE LIVE gift from ${displayName}`,
  };

  return { ...fields, signature: createPayFastSignature(fields, passphrase) };
}
