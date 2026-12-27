// KOPPIT order confirmation. Uses the order app.js has just placed.
window.KCDone = ({ jsx, React, shop: a, all, img }) => {
  const h = (type, props, ...kids) => {
    const { key, ...rest } = props || {};
    if (kids.length) rest.children = kids.length === 1 ? kids[0] : kids;
    return (kids.length > 1 ? jsx.jsxs : jsx.jsx)(type, rest, key);
  };
  const o = a.orders[0], last = window.kcLast || { lines: [] };
  const [shown, setShown] = React.useState(0);
  const total = o ? o.total : 0;

  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return setShown(total);
    let frame, start;
    const step = (t) => {
      start ??= t;
      const k = Math.min(1, Math.max(0, (t - start - 350) / 900));
      setShown(Math.round(total * (1 - Math.pow(1 - k, 3))));
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [total]);

  const shopOn = () => { a.close(); setTimeout(() => document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }), 80); };
  if (!o) return h("div", { className: "dn" }, h("div", { className: "dn-wrap" }, h("div", { className: "dn-card" },
    h("h1", null, "No recent order."), h("button", { type: "button", className: "dn-cta", onClick: shopOn }, "Continue shopping"))));

  const sub = last.lines.reduce((n, l) => n + l.price * l.qty, 0);
  const ship = total - sub;
  const date = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const paid = last.method && last.method !== "cod";
  const note = !a.live ? "Demo order: no email is sent."
    : window.kcEmailed === false ? "We could not email this receipt."
    : window.kcEmailed ? "Receipt emailed to " + a.user?.email : "Check " + a.user?.email + " for your copy.";
  // Saving as PDF uses the browser's print dialog, which the Claude preview blocks
  const canPrint = !window.claude && !location.hostname.includes("claude");
  const bumps = Array.from({ length: 12 }, (_, i) => h("circle", { key: i, cx: 50 + 37 * Math.cos(i * Math.PI / 6), cy: 50 + 37 * Math.sin(i * Math.PI / 6), r: 11 }));

  return h("div", { className: "dn" }, h("div", { className: "dn-wrap" }, h("article", { className: "dn-card" },
    h("div", { className: "dn-badge" },
      h("svg", { viewBox: "0 0 100 100", "aria-hidden": true }, h("circle", { cx: 50, cy: 50, r: 39 }), ...bumps),
      h("span", null, "Thank you! ♡")),
    h("p", { className: "dn-logo" }, "KOPPIT", h("i", null, "*")),
    h("h1", null, "Your order is confirmed!"),
    h("p", { className: "dn-ref" }, "Order " + o.ref),
    h("dl", { className: "dn-info" },
      h("div", null, h("dt", null, "Date"), h("dd", null, date)),
      h("div", null, h("dt", null, "For"), h("dd", null, a.user?.name))),
    h("ul", null, ...last.lines.map((l, i) => {
      const p = all.find((x) => x.s === l.slug);
      return h("li", { key: l.slug, style: { "--i": i } },
        h("img", { src: img(l.slug), alt: "" }),
        h("div", null, h("b", null, p.n + (l.size ? " (" + l.size + ")" : "")), h("span", null, "₹" + l.price)),
        h("em", { "aria-label": "Quantity " + l.qty }, "×" + l.qty));
    })),
    h("div", { className: "dn-sum" },
      h("p", null, h("span", null, "Subtotal"), h("span", null, "₹" + sub)),
      h("p", null, h("span", null, "Shipping"), h("span", { className: ship ? "" : "dn-free" }, ship ? "₹" + ship : "Free")),
      h("p", { className: "dn-total" }, h("span", null, paid ? "Total paid" : "Total due on delivery"),
        h("b", { "aria-label": "₹" + total }, "₹" + shown))),
    h("button", { type: "button", className: "dn-cta", onClick: () => a.open("me") }, "See your kops →"),
    h("button", { type: "button", className: "dn-link", onClick: shopOn }, "Continue shopping"),
    h("small", null, note),
    canPrint ? h("button", { type: "button", className: "dn-link dn-print", onClick: () => print() }, "Save as PDF") : null)));
};
