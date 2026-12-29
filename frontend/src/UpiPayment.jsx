import * as React from "react";
import "./UpiPayment.css";

function UpiLogoIcon() {
  return (
    <svg className="up-upi-icon" viewBox="0 0 32 32" aria-hidden="true">
      <polygon points="10,4 22,16 10,28 14,16" fill="#0F8B3E" />
      <polygon points="6,6 17,16 6,26 9.5,16" fill="#FF7300" />
    </svg>
  );
}

function PhoneIllustration() {
  return (
    <div className="up-phone-wrap" aria-hidden="true">
      <svg className="up-phone-svg" viewBox="0 0 110 140" fill="none">
        <rect x="24" y="10" width="62" height="106" rx="12" fill="#2A1D2E" />
        <rect x="28" y="14" width="54" height="98" rx="9" fill="#FAF6FF" />
        <rect x="46" y="17" width="18" height="3.5" rx="2" fill="#2A1D2E" />
        <rect x="37" y="32" width="36" height="36" rx="5" fill="#FFFFFF" stroke="#B794F6" strokeWidth="1.5" />
        {/* Clean minimal QR blocks inside phone illustration */}
        <rect x="42" y="37" width="9" height="9" rx="1" fill="#2A1D2E" />
        <rect x="59" y="37" width="9" height="9" rx="1" fill="#2A1D2E" />
        <rect x="42" y="54" width="9" height="9" rx="1" fill="#2A1D2E" />
        <rect x="55" y="50" width="4" height="4" fill="#2A1D2E" />
        <rect x="61" y="55" width="7" height="7" fill="#2A1D2E" />
        <rect x="43" y="40" width="3" height="3" fill="#FFFFFF" />
        <rect x="62" y="40" width="3" height="3" fill="#FFFFFF" />
        <rect x="43" y="57" width="3" height="3" fill="#FFFFFF" />
        <circle cx="55" cy="90" r="11" fill="#6D28D9" />
        <path d="M50 90l3.5 3.5L60.5 86.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Subtle hand silhouette */}
        <path d="M86 64c4 4 6 12 4 22l-4 30c-1 8-8 14-16 14H48c-8 0-14-4-17-10l-3-6" stroke="#F4C7A1" strokeWidth="0" fill="#F4C7A1" opacity="0.9" />
      </svg>
    </div>
  );
}

export default function UpiPayment({ shop, onBack, onPay, onCheckQr }) {
  const [status, setStatus] = React.useState("idle"); // idle | loading | pending | failed
  const [errorMsg, setErrorMsg] = React.useState("");
  const [qrData, setQrData] = React.useState(null); // { imageUrl, id } | null
  const [qrChecked, setQrChecked] = React.useState(false);

  const items = Object.entries(shop.bag || {}).map(([slug, qty]) => {
    const product = shop.all.find((p) => p.s === slug);
    return product ? { ...product, qty, img: shop.img(slug) } : null;
  }).filter(Boolean);

  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.r * i.qty, 0);
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 49;
  const total = subtotal + shipping;

  React.useEffect(() => {
    let active = true;
    if (!onCheckQr || total <= 0) {
      setQrChecked(true);
      return;
    }
    onCheckQr(total)
      .then((res) => {
        if (!active) return;
        if (res?.qrAvailable && res?.imageUrl) setQrData(res);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setQrChecked(true);
      });
    return () => {
      active = false;
    };
  }, [total]);

  const handlePayClick = async (preferredApp) => {
    if (status === "loading" || total <= 0) return;
    setErrorMsg("");
    setStatus("loading");
    try {
      await onPay(preferredApp);
      setStatus("idle");
    } catch (err) {
      setStatus("failed");
      setErrorMsg(err?.message || "Payment could not be completed. Please try again.");
    }
  };

  return (
    <div className="up-page">
      {/* Header */}
      <header className="up-header">
        <span className="up-logo">
          KOPPIT<em>*</em>
        </span>

        <div className="up-steps" aria-label="Checkout progress">
          <div className="up-step done">
            <span className="up-step-dot">✓</span>
            <span>Address</span>
          </div>
          <span className="up-step-line" />
          <div className="up-step active">
            <span className="up-step-dot">2</span>
            <span>Payment</span>
          </div>
          <span className="up-step-line muted" />
          <div className="up-step">
            <span className="up-step-dot">3</span>
            <span>Confirmation</span>
          </div>
        </div>

        <div className="up-header-meta">
          <span>🔒 Secure Checkout</span>
          <span className="up-meta-sep">|</span>
          <button type="button" className="up-help-btn" onClick={() => shop.open("about")}>
            Need Help?
          </button>
        </div>
      </header>

      {/* Back link */}
      <div className="up-back-row">
        <button type="button" className="up-back-btn" onClick={onBack}>
          ← Back to payment methods
        </button>
      </div>

      {/* Main 2-column layout */}
      <div className="up-layout">
        {/* Left: Main UPI Payment Card */}
        <section className="up-card" aria-label="Pay with UPI">
          {/* Pookie mascot at upper-right (no decorative marks above head) */}
          <img src="/pookie.webp" alt="Pookie mascot" className="up-pookie" />

          <div className="up-card-head">
            <UpiLogoIcon />
            <div>
              <h2>Pay with UPI</h2>
              <p>Scan the QR code with any UPI app to complete your payment.</p>
            </div>
          </div>

          <div className="up-body">
            {/* QR Section */}
            <div className="up-qr-box">
              <div className="up-qr-frame">
                <span className="up-corner tl" />
                <span className="up-corner tr" />
                <span className="up-corner bl" />
                <span className="up-corner br" />

                {qrData?.imageUrl ? (
                  <img
                    src={qrData.imageUrl}
                    alt={`Razorpay UPI QR code for ₹${total}`}
                    className="up-qr-img"
                  />
                ) : (
                  <div className="up-qr-fallback">
                    <UpiLogoIcon />
                    <b>{qrChecked ? "Razorpay UPI" : "Preparing…"}</b>
                    <span>
                      {qrChecked
                        ? "Tap Pay below to open Razorpay's live UPI QR & app checkout."
                        : "Setting up your secure payment…"}
                    </span>
                  </div>
                )}
              </div>
              <small className="up-qr-amount">Exact amount: ₹{total.toLocaleString("en-IN")}</small>
            </div>

            {/* 3 Steps + Clean Phone Illustration */}
            <div className="up-instructions">
              <h3>Scan & Pay in 3 steps</h3>
              <div className="up-steps-row">
                <ol className="up-step-list">
                  <li>
                    <span className="up-num">1</span>
                    <span>
                      <strong>Open any UPI app</strong>
                      <small>(GPay, PhonePe, Paytm, etc.)</small>
                    </span>
                  </li>
                  <li>
                    <span className="up-num">2</span>
                    <span>
                      <strong>Scan the QR code</strong>
                    </span>
                  </li>
                  <li>
                    <span className="up-num">3</span>
                    <span>
                      <strong>Verify the amount and approve the payment</strong>
                    </span>
                  </li>
                </ol>
                <PhoneIllustration />
              </div>

              <div className="up-apps-block">
                <p className="up-apps-label">Or pay directly in your UPI app</p>
                <div className="up-apps-pill">
                  <button type="button" onClick={() => handlePayClick("gpay")} disabled={status === "loading"}>
                    <span className="up-app-badge gpay">G</span> Google Pay
                  </button>
                  <span className="up-app-divider" />
                  <button type="button" onClick={() => handlePayClick("phonepe")} disabled={status === "loading"}>
                    <span className="up-app-badge phonepe">पे</span> PhonePe
                  </button>
                  <span className="up-app-divider" />
                  <button type="button" onClick={() => handlePayClick("paytm")} disabled={status === "loading"}>
                    <span className="up-app-badge paytm">P</span> Paytm
                  </button>
                </div>
              </div>
            </div>
          </div>

          {status === "failed" && errorMsg && (
            <div className="up-error" role="alert">
              {errorMsg}
            </div>
          )}

          {/* Payable Amount & Primary CTA */}
          <div className="up-cta-bar">
            <div className="up-payable">
              <span>Payable Amount</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
            <button
              type="button"
              className="up-pay-btn"
              disabled={status === "loading" || total <= 0}
              onClick={() => handlePayClick("upi")}
            >
              {status === "loading"
                ? "Opening Razorpay…"
                : `Pay ₹${total.toLocaleString("en-IN")} →`}
            </button>
          </div>

          {/* Security Strip */}
          <div className="up-trust">
            <span>🛡️ Secured by <b>Razorpay</b></span>
            <span className="up-trust-sep" />
            <span>⚡ Instant payment</span>
            <span className="up-trust-sep" />
            <span>% No extra charges</span>
            <span className="up-trust-sep" />
            <span>🔒 Encrypted & safe</span>
          </div>
        </section>

        {/* Right: Order Summary + Benefits */}
        <aside className="up-side">
          <div className="up-summary">
            <div className="up-summary-head">
              <h3>🛍️ Your bag ({itemCount})</h3>
              <button type="button" className="up-edit-btn" onClick={() => shop.open("bag")}>
                Edit cart
              </button>
            </div>

            <div className="up-items">
              {items.map((item) => (
                <div className="up-item" key={item.s}>
                  <img src={item.img} alt={item.n} />
                  <div className="up-item-info">
                    <b>{item.n}</b>
                    <span>₹{(item.r * item.qty).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="up-qty">
                    <button type="button" aria-label="Decrease" onClick={() => shop.qty(item.s, -1)}>
                      −
                    </button>
                    <span>×{item.qty}</span>
                    <button type="button" aria-label="Increase" onClick={() => shop.qty(item.s, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="up-totals">
              <div>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div>
                <span>Shipping</span>
                <span className={shipping === 0 ? "up-free" : ""}>
                  {shipping === 0 ? "Free" : `₹${shipping}`}
                </span>
              </div>
            </div>

            <div className="up-grand-total">
              <span>Total</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <div className="up-benefits">
            <div>
              <span className="up-ben-icon">🚚</span>
              <b>Free Shipping</b>
              <small>on orders above ₹999</small>
            </div>
            <div>
              <span className="up-ben-icon">📦</span>
              <b>Easy Returns</b>
              <small>7-day returns</small>
            </div>
            <div>
              <span className="up-ben-icon">🛡️</span>
              <b>Secure Payments</b>
              <small>Powered by Razorpay</small>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}