// KOPPIT shopping bag. app.js passes in its React, shop actions and product list.
window.KCBag = ({ jsx, React, shop: a, all, img }) => {
  const h = (type, props, ...kids) => {
    const { key, ...rest } = props || {};
    if (kids.length) rest.children = kids.length === 1 ? kids[0] : kids;
    return (kids.length > 1 ? jsx.jsxs : jsx.jsx)(type, rest, key);
  };
  const root = React.useRef(), timers = React.useRef([]);
  const [leaving, setLeaving] = React.useState([]);
  const still = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const later = (fn) => timers.current.push(setTimeout(fn, still() ? 0 : 220));

  // Play the exit animation before closing, for both the ✕ button and Escape
  React.useEffect(() => {
    const d = root.current.closest("dialog");
    let t;
    const leave = (e) => {
      e.preventDefault(); e.stopPropagation();
      if (d.dataset.closing) return;
      d.dataset.closing = 1;
      t = setTimeout(() => { delete d.dataset.closing; a.close(); }, still() ? 0 : 220);
    };
    const click = (e) => { if (e.target.closest("[data-a=close]")) leave(e); };
    const key = (e) => { if (e.key === "Escape") leave(e); };
    d.addEventListener("click", click);
    d.addEventListener("keydown", key);
    d.addEventListener("cancel", leave);
    return () => {
      clearTimeout(t); delete d.dataset.closing;
      d.removeEventListener("click", click);
      d.removeEventListener("keydown", key);
      d.removeEventListener("cancel", leave);
    };
  }, []);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const items = Object.entries(a.bag);
  const sub = a.total, ship = sub && sub < 999 ? 49 : 0;
  const remove = (k, q) => {
    if (leaving.includes(k)) return;
    setLeaving((l) => [...l, k]);
    later(() => { a.qty(k, -q); setLeaving((l) => l.filter((x) => x !== k)); });
  };
  const checkout = () => { window.kcNext = !a.user; a.open(a.user ? "checkout" : "me"); };
  const shopNow = () => { a.close(); setTimeout(() => document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }), 80); };
  const line = (label, value, cls) => h("p", { className: cls }, h("span", null, label), h("b", { key: value }, value));

  return h("div", { className: "bg", ref: root },
    h("section", { className: "bg-cart" },
      h("div", { className: "bg-progress", role: "progressbar", "aria-label": "Progress to free shipping", "aria-valuemin": 0, "aria-valuemax": 999, "aria-valuenow": Math.min(sub, 999) },
        h("i", { style: { width: Math.min(100, sub / 9.99) + "%" } })),
      h("h2", null, "Your bag"),
      items.length
        ? h("ul", { className: "bg-items" }, ...items.map(([k, q], i) => {
            const p = all.find((x) => x.s === k);
            return h("li", { key: k, className: leaving.includes(k) ? "out" : "", style: { "--i": i } },
              h("img", { src: img(k), alt: "" }),
              h("div", null,
                h("b", null, p.n),
                h("span", null, "₹" + p.r + (a.live ? "" : "*")),
                h("div", { className: "bg-qty" },
                  h("button", { type: "button", "aria-label": "Less", title: q === 1 ? "Remove " + p.n : "One less", onClick: () => (q === 1 ? remove(k, q) : a.qty(k, -1)) }, "−"),
                  h("output", { key: q, "aria-label": "Quantity of " + p.n }, q),
                  h("button", { type: "button", "aria-label": "More", disabled: q >= 10, onClick: () => a.qty(k, 1) }, "+"))),
              h("button", { type: "button", className: "bg-remove", "aria-label": "Remove " + p.n + " from bag", onClick: () => remove(k, q) }, "Remove"));
          }))
        : h("div", { className: "bg-empty" }, h("p", null, "Your bag is empty."),
            h("button", { type: "button", className: "bg-go", onClick: shopNow }, "Start shopping →")),
      items.length
        ? h("div", { className: "bg-sum" },
            h("p", { className: "bg-pill", "aria-live": "polite" }, ship ? "₹" + (999 - sub) + " away from free shipping" : "Free shipping unlocked ✿"),
            line("Subtotal", "₹" + sub),
            line("Shipping", ship ? "₹" + ship : "Free", ship ? "" : "free"),
            line("Total", "₹" + (sub + ship), "total"),
            h("button", { type: "button", className: "bg-go", "data-a": "checkout", onClick: checkout }, "Lock it in →"))
        : null),
    h("figure", { className: "bg-photo" },
      h("img", { src: window.__I["tote.webp"], alt: "Orange KOPPIT tote with a daisy print on a yellow side table" })));
};
