// KOPPIT checkout page. app.js passes in its React, shop actions and product list.
window.KCCheckout = ({ jsx, React, shop: a, all, img }) => {
  const h = (type, props, ...kids) => {
    const { key, ...rest } = props || {};
    if (kids.length) rest.children = kids.length === 1 ? kids[0] : kids;
    return (kids.length > 1 ? jsx.jsxs : jsx.jsx)(type, rest, key);
  };
  const u = a.user || {};
  const fields = [["name", "Name", 3], ["phone", "Phone", 3], ["address", "Address", 6], ["city", "City", 2], ["state", "State", 2], ["pincode", "Pincode", 2]];
  const complete = (v) => fields.every(([n]) => String(v[n] || "").trim()) && /^[0-9+ ]{10,14}$/.test(v.phone) && /^[0-9]{6}$/.test(v.pincode);
  const [addr, setAddr] = React.useState(() => Object.fromEntries(fields.map(([n]) => [n, u[n] || ""])));
  const [editing, setEditing] = React.useState(() => !complete(addr));
  const addrBox = React.useRef();

  const items = Object.entries(a.bag);
  const sub = a.total, ship = sub && sub < 999 ? 49 : 0;
  const count = items.reduce((n, [, q]) => n + q, 0);
  const shopNow = () => { a.close(); setTimeout(() => document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }), 80); };

  const read = (form) => {
    const d = new FormData(form);
    setAddr(Object.fromEntries(fields.map(([n]) => [n, d.get(n) || ""])));
  };
  const toggle = () => {
    if (!editing) return setEditing(true);
    const bad = [...addrBox.current.querySelectorAll("input")].find((i) => !i.checkValidity());
    if (bad) return bad.reportValidity();
    setEditing(false);
  };
  const icon = (name, d) => h("svg", { viewBox: "0 0 24 24", "aria-hidden": true, key: name }, h("path", { d }));

  const header = h("div", { className: "co-top" },
    h("button", { type: "button", className: "co-logo", "aria-label": "KOPPIT home", onClick: a.close }, "KOPPIT", h("i", null, "*")),
    h("div", { className: "co-icons" },
      h("button", { type: "button", "aria-label": "Saved items", onClick: () => a.open("wish") }, icon("w", "M12 20S3 14.5 3 8.8C3 4.5 9 3 12 7c3-4 9-2.5 9 1.8C21 14.5 12 20 12 20z")),
      h("button", { type: "button", "aria-label": "Open bag, " + count + " items", "data-a": "bag", onClick: () => a.open("bag") }, icon("b", "M5 8h14l-1 13H6zM9 9V6a3 3 0 0 1 6 0v3"), h("span", null, count)),
      h("button", { type: "button", className: "co-av", "aria-label": "Your account", onClick: () => a.open("me") },
        u.pic ? h("img", { src: u.pic, alt: "" }) : (u.name || "?")[0])));

  const photo = h("figure", { className: "co-photo" },
    h("img", { src: window.__I["radio.webp"], alt: "Lavender KOPPIT retro radio on stacked books with daisies and sunglasses" }));

  if (!items.length) return h("div", { className: "co" },
    h("div", { className: "co-main" }, header,
      h("h1", null, "Your bag is empty."),
      h("button", { type: "button", className: "co-go", onClick: shopNow }, "Start shopping →")), photo);

  return h("div", { className: "co" },
    h("div", { className: "co-main" },
      header,
      h("form", { className: "co-form", onChange: (e) => { read(e.currentTarget); window.kcSave(e.currentTarget, a); },
          onSubmit: (e) => { e.preventDefault(); a.checkout(Object.fromEntries(new FormData(e.target))); } },
        h("div", { className: "co-left" },
          h("h1", null, "Almost yours."),
          h("p", { className: "co-lead" }, "A few details and you’re all set."),
          h("section", { className: "co-box" },
            h("div", { className: "co-title" },
              h("h3", null, icon("pin", "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"), "Delivery address"),
              h("button", { type: "button", className: "co-chip", onClick: toggle }, editing ? "Done" : "Change")),
            editing
              ? h("div", { key: "edit", className: "co-fields", ref: addrBox }, ...fields.map(([n, l, w]) =>
                  h("label", { key: n, style: { gridColumn: "span " + w } }, l,
                    h("input", { name: n, defaultValue: addr[n], required: true,
                      ...(n === "phone" ? { type: "tel", pattern: "[0-9+ ]{10,14}", autoComplete: "tel" } : {}),
                      ...(n === "pincode" ? { inputMode: "numeric", pattern: "[0-9]{6}", autoComplete: "postal-code" } : {}) }))))
              : h("address", { key: "view" },
                  h("b", null, addr.name),
                  h("span", null, [addr.address, addr.city, addr.state].join(", ") + " – " + addr.pincode),
                  h("span", null, addr.phone),
                  ...fields.map(([n]) => h("input", { key: n, type: "hidden", name: n, value: addr[n] })))),
          h("fieldset", { className: "co-box co-pay" },
            h("legend", { className: "co-hide" }, "Payment method"),
            h("div", { className: "co-title" }, h("h3", { "aria-hidden": true }, icon("card", "M3 6h18v12H3zM3 10h18M7 15h4"), "Payment method")),
            h("div", { className: "co-opts" }, ...[["cod", "Cash on delivery"], ["upi", "UPI"], ["card", "Card"], ["netbanking", "Net banking"]].map(([v, l], i) =>
              h("label", { key: v }, h("input", { type: "radio", name: "payment", value: v, defaultChecked: !i }), h("span", null, l)))),
            h("p", { className: "co-note" }, "Test mode. No real money moves."))),
        h("aside", { className: "co-right" },
          h("h2", null, "Your bag (" + count + ")"),
          h("div", { className: "co-box" },
            h("ul", null, ...items.map(([k, q]) => {
              const p = all.find((x) => x.s === k);
              return h("li", { key: k },
                h("img", { src: img(k), alt: "" }),
                h("div", null, h("b", null, p.n), h("span", null, "₹" + p.r * q + (a.live ? "" : "*")),
                  window.kcSizes[k] ? h("select", { name: "size_" + k, required: true, "aria-label": "Size for " + p.n, defaultValue: window.kcSize?.[k] || "",
                      onChange: (e) => { (window.kcSize ||= {})[k] = e.target.value; } },
                    h("option", { value: "" }, "Pick size"), ...window.kcSizes[k].map((z) => h("option", { key: z, value: z }, z))) : null),
                h("span", { className: "co-qty" },
                  h("button", { type: "button", "aria-label": "Less", onClick: () => a.qty(k, -1) }, "−"),
                  h("output", { "aria-label": "Quantity of " + p.n }, "×" + q),
                  h("button", { type: "button", "aria-label": "More", disabled: q >= 10, onClick: () => a.qty(k, 1) }, "+")));
            })),
            h("p", null, h("span", null, "Subtotal"), h("b", null, "₹" + sub)),
            h("p", null, h("span", null, "Shipping"), h("b", { className: ship ? "" : "co-free" }, ship ? "₹" + ship : "Free")),
            ship ? h("p", { className: "co-note" }, "Add ₹" + (999 - sub) + " for free delivery") : null,
            h("p", { className: "co-total" }, h("span", null, "Total"), h("b", null, "₹" + (sub + ship))),
            h("button", { type: "submit", className: "co-go" }, icon("lock", "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3"), "Lock it in →")))),
      h("div", { className: "krec", ref: (el) => el && window.kcRec(el, a, all, img) })),
    photo);
};
