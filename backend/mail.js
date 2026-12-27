// Sends the order confirmation over HTTPS, because Render's free plan blocks SMTP
const clean = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export async function sendOrderEmail(user, order) {
  const { BREVO_API_KEY, MAIL_FROM } = process.env;
  if (!BREVO_API_KEY || !MAIL_FROM) return false;

  const rows = order.items.map((i) => `<tr><td style="padding:10px 0;border-bottom:1px solid #e5e2da">${clean(i.name)} × ${i.qty}</td><td align="right" style="border-bottom:1px solid #e5e2da">₹${i.price * i.qty}</td></tr>`).join("");
  const html = `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#1c1a19">
    <div style="background:#d5f77a;border-radius:16px;padding:24px"><h1 style="margin:0">Kopped. It’s yours.</h1><p>Hey ${clean(user.name)}, order ${order.ref} is in.</p></div>
    <table width="100%" cellspacing="0" style="margin-top:16px">${rows}</table>
    <p>Delivery: ₹${order.delivery}</p>
    <p style="font-size:22px"><b>Total ₹${order.total}</b></p>
    <p>See it, Kop it.<br>KOPPIT*</p></div>`;

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ sender: { name: "KOPPIT", email: MAIL_FROM }, to: [{ email: user.email }], subject: `Your KOPPIT order ${order.ref}`, htmlContent: html }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error("Order email failed:", response.status, await response.text());
    return response.ok;
  } catch (error) {
    console.error("Order email failed:", error.message);
    return false; // the order stays saved even if the email fails
  }
}
