"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

function PaymentResult() {
  const params = useSearchParams();
  const id = params.get("id");
  const cancelled = params.get("cancelled") === "1";
  const [status, setStatus] = useState(cancelled ? "cancelled" : "checking");
  const [giftName, setGiftName] = useState("");

  useEffect(() => {
    if (cancelled) return undefined;
    if (!id) {
      setStatus("unavailable");
      return undefined;
    }
    let active = true;
    let attempts = 0;

    async function checkStatus() {
      try {
        const response = await fetch(`/api/payments/status?id=${encodeURIComponent(id)}`, {
          cache: "no-store",
        });
        const payment = await response.json();
        if (!active) return;
        if (!response.ok) {
          setStatus("unavailable");
          return;
        }
        setGiftName(payment.gift_name || "");
        setStatus(payment.status);
      } catch {
        if (active) setStatus("unavailable");
      }
    }

    checkStatus();
    const timer = window.setInterval(() => {
      attempts += 1;
      if (attempts >= 30) {
        window.clearInterval(timer);
        return;
      }
      checkStatus();
    }, 2000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [id, cancelled]);

  const heading = {
    checking: "Checking your payment…",
    pending: "Payment is processing",
    paid: "Thank you for your gift!",
    cancelled: "Checkout cancelled",
    unavailable: "We couldn’t verify the payment yet",
  }[status] || "Payment status";

  return (
    <main className="payment-page">
      <section className="payment-card">
        <a className="brand" href="/">
          <span className="brand-mark">M</span>
          <span>MINDWARE <strong>LIVE</strong></span>
        </a>
        <div className={`payment-icon ${status === "paid" ? "success" : ""}`}>
          {status === "paid" ? "✓" : status === "cancelled" ? "↩" : "…"}
        </div>
        <p className="eyebrow">PAYFAST CHECKOUT</p>
        <h1>{heading}</h1>
        {status === "paid" && <p>Your {giftName || "gift"} is confirmed and now appears in the live room.</p>}
        {status === "pending" && (
          <p>PayFast has not confirmed this payment yet. Keep this page open for a moment.</p>
        )}
        {status === "checking" && <p>Waiting for secure confirmation from PayFast.</p>}
        {status === "cancelled" && <p>No payment was confirmed. You can return to the stream at any time.</p>}
        {status === "unavailable" && (
          <p>Check back later or contact the stream host before attempting another payment.</p>
        )}
        <a className="primary-button payment-back" href="/">Return to the live room</a>
      </section>
    </main>
  );
}

export default function PaymentReturnPage() {
  return (
    <Suspense fallback={<main className="payment-page"><p>Loading payment status…</p></main>}>
      <PaymentResult />
    </Suspense>
  );
}
