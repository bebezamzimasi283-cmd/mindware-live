import assert from "node:assert/strict";
import test from "node:test";
import {
  createPayFastSignature,
  createPayFastFields,
  encodePayFastValue,
  GIFT_OPTIONS,
  hasValidPayFastSignature,
  payFastProcessUrl,
} from "./payfast.mjs";

test("PayFast values use form URL encoding", () => {
  assert.equal(encodePayFastValue("MINDWARE Live!"), "MINDWARE+Live%21");
});

test("PayFast signatures include the passphrase but not a submitted signature", () => {
  const fields = { merchant_id: "123", amount: "20.00", signature: "ignored" };
  const signature = createPayFastSignature(fields, "test passphrase");
  assert.equal(
    hasValidPayFastSignature({ ...fields, signature }, "test passphrase"),
    true,
  );
  assert.equal(
    hasValidPayFastSignature({ ...fields, amount: "200.00", signature }, "test passphrase"),
    false,
  );
});

test("gift prices are fixed on the server and PayFast defaults to sandbox", () => {
  assert.deepEqual(
    Object.values(GIFT_OPTIONS).map(({ amountCents }) => amountCents),
    [2_000, 5_000, 10_000],
  );
  assert.equal(payFastProcessUrl("sandbox"), "https://sandbox.payfast.co.za/eng/process");
  assert.equal(payFastProcessUrl("live"), "https://www.payfast.co.za/eng/process");
});

test("checkout fields use server-priced amounts and keep the passphrase private", () => {
  const previous = {
    merchantId: process.env.PAYFAST_MERCHANT_ID,
    merchantKey: process.env.PAYFAST_MERCHANT_KEY,
    passphrase: process.env.PAYFAST_PASSPHRASE,
  };
  process.env.PAYFAST_MERCHANT_ID = "test-merchant";
  process.env.PAYFAST_MERCHANT_KEY = "test-key";
  process.env.PAYFAST_PASSPHRASE = "private-test-passphrase";

  try {
    const fields = createPayFastFields({
      id: "order-id",
      gift: GIFT_OPTIONS.rose,
      displayName: "Viewer",
      appUrl: "https://mindware.example",
    });

    assert.equal(fields.amount, "20.00");
    assert.equal(Object.hasOwn(fields, "passphrase"), false);
    assert.equal(
      hasValidPayFastSignature(fields, "private-test-passphrase"),
      true,
    );
  } finally {
    if (previous.merchantId === undefined) delete process.env.PAYFAST_MERCHANT_ID;
    else process.env.PAYFAST_MERCHANT_ID = previous.merchantId;
    if (previous.merchantKey === undefined) delete process.env.PAYFAST_MERCHANT_KEY;
    else process.env.PAYFAST_MERCHANT_KEY = previous.merchantKey;
    if (previous.passphrase === undefined) delete process.env.PAYFAST_PASSPHRASE;
    else process.env.PAYFAST_PASSPHRASE = previous.passphrase;
  }
});
