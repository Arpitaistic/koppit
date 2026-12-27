// KOPPIT account page. app.js passes in its React, shop actions and product list.
window.KCAccount = ({ jsx, React, shop: a, all, img }) => {
  const h = (type, props, ...kids) => {
    const { key, ...rest } = props || {};
    if (kids.length) rest.children = kids.length === 1 ? kids[0] : kids;
    return (kids.length > 1 ? jsx.jsxs : jsx.jsx)(type, rest, key);
  };
  const u = a.user;
  const [editing, setEditing] = React.useState(false);
  const [allOrders, setAllOrders] = React.useState(false);
  const [added, setAdded] = React.useState("");
  const root = React.useRef(), file = React.useRef(), row = React.useRef(), timer = React.useRef();

  React.useEffect(() => () => clearTimeout(timer.current), []);
  // Scroll reveal
  React.useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.dataset.in = 1; io.unobserve(e.target); }
    }), { threshold: 0.05 });
    root.current.querySelectorAll(".ac-reveal:not([data-in])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  });

  const edit = () => {
    setEditing(true);
    setTimeout(() => {
      const i = root.current?.querySelector(".ac-form [name=name]");
      i?.scrollIntoView({ behavior: "smooth", block: "center" });
      i?.focus({ preventScroll: true });
    }, 60);
  };
  const shopNow = () => { a.close(); setTimeout(() => document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }), 80); };
  const add = (slug) => {
    a.add(slug); setAdded(slug);
    clearTimeout(timer.current); timer.current = setTimeout(() => setAdded(""), 1400);
  };
  const photo = (f) => {
    if (!f) return;
    const n = new Image();
    n.onload = () => {
      const c = document.createElement("canvas"), s = Math.min(n.width, n.height);
      c.width = c.height = 240;
      c.getContext("2d").drawImage(n, (n.width - s) / 2, (n.height - s) / 2, s, s, 0, 0, 240, 240);
      a.profile({ pic: c.toDataURL("image/jpeg", 0.85) });
    };
    n.src = URL.createObjectURL(f);
  };
  const save = async (e) => {
    e.preventDefault();
    clearTimeout(window.kcT);
    if (await a.profile(Object.fromEntries(new FormData(e.target)))) setEditing(false);
  };

  // Recommendations: saved items, bag, recently browsed categories and the free delivery gap
  const bag = Object.keys(a.bag || {});
  let seen = [];
  try { seen = JSON.parse(localStorage.getItem("kc_seen")) || []; } catch {}
  const mine = [...bag, ...a.saved];
  const cats = [...all.filter((p) => mine.includes(p.s)).map((p) => p.c), ...seen];
  const gap = a.total && a.total < 999 ? 999 - a.total : 0;
  const score = (p) => cats.filter((c) => c === p.c).length * 3 + (a.saved.includes(p.s) ? 4 : 0) + (gap && p.r >= gap ? 3 : 0);
  const picks = all.filter((p) => !bag.includes(p.s)).sort((x, y) => score(y) - score(x)).slice(0, 8);
  const savedList = all.filter((p) => a.saved.includes(p.s));
  const bagCount = Object.values(a.bag || {}).reduce((n, q) => n + q, 0);
  const kops = a.orders.reduce((n, o) => n + (String(o.items).match(/× (\d+)/g) || []).reduce((m, x) => m + +x.slice(2), 0), 0);

  const card = (p, i) => h("article", { key: p.s, className: "ac-product", style: { "--i": i } },
    h("div", { className: "ac-shot" },
      h("button", { type: "button", className: "ac-view", "aria-label": "View " + p.n, onClick: () => a.view(p.s) },
        h("img", { src: img(p.s), alt: p.n, loading: "lazy" })),
      h("button", { type: "button", className: "ac-heart", "aria-label": "Save " + p.n, "aria-pressed": a.saved.includes(p.s), onClick: () => a.save(p.s) },
        a.saved.includes(p.s) ? "♥" : "♡")),
    h("b", null, p.n),
    h("span", null, "₹" + p.r + (a.live ? "" : "*")),
    h("button", { type: "button", className: "ac-add" + (added === p.s ? " is-added" : ""), onClick: () => add(p.s) },
      added === p.s ? "Added ✓" : "Add to bag"));

  const stats = [[kops, "kops"], [a.saved.length, "saved"], [a.orders.length, "orders"]];
  const hasAddress = ["address", "city", "state", "pincode"].some((k) => u[k]);
  const fields = [["name", "Name", 3], ["phone", "Phone", 3], ["address", "Delivery address", 6], ["city", "City", 2], ["state", "State", 2], ["pincode", "Pincode", 2]];

  const delivery = editing
    ? h("form", { key: "form", className: "ac-form ac-swap", onSubmit: save, onChange: (e) => window.kcSave(e.currentTarget, a) },
        ...fields.map(([n, l, w]) => h("label", { key: n, style: { gridColumn: "span " + w } }, l,
          h("input", { name: n, defaultValue: u[n], required: true,
            ...(n === "phone" ? { type: "tel", pattern: "[0-9+ ]{10,14}", autoComplete: "tel" } : {}),
            ...(n === "pincode" ? { inputMode: "numeric", pattern: "[0-9]{6}", autoComplete: "postal-code" } : {}) }))),
        h("p", { key: "s", className: "autosave ac-muted", "aria-live": "polite" }, "Changes save automatically"),
        h("button", { key: "ok", type: "submit", className: "ac-btn" }, "Save details"),
        h("button", { key: "x", type: "button", className: "ac-link", onClick: () => setEditing(false) }, "Close"))
    : hasAddress
      ? h("div", { key: "sum", className: "ac-swap" },
          h("address", { className: "ac-note" },
            h("b", null, u.name), h("span", null, u.phone || "Add a phone number"),
            h("span", null, [u.address, u.city, u.state, u.pincode].filter(Boolean).join(", "))),
          h("button", { type: "button", className: "ac-btn ghost", onClick: edit }, "Edit address"))
      : h("div", { key: "none", className: "ac-swap" },
          h("p", { className: "ac-note" }, h("b", null, "Add your delivery address"), h("span", null, "So your favourites know where to go.")),
          h("button", { type: "button", className: "ac-btn ghost", onClick: edit }, "Add address +"));

  const orders = a.orders.length
    ? h("div", null,
        ...(allOrders ? a.orders : a.orders.slice(0, 2)).map((o) => {
          const info = String(o.info || "Placed").split(" · ");
          const status = info.find((x) => /placed|packed|shipped|delivered|cancel/i.test(x)) || "Placed";
          const first = all.find((p) => String(o.items).includes(p.n));
          return h("div", { key: o.ref, className: "ac-order" },
            first ? h("img", { src: img(first.s), alt: "" }) : h("i", null, "✿"),
            h("div", null,
              h("b", null, o.ref + " · ₹" + o.total),
              h("span", null, o.items),
              h("small", null, info.filter((x) => x !== status).join(" · "))),
            h("em", null, status));
        }),
        a.orders.length > 2 ? h("button", { type: "button", className: "ac-link", "aria-expanded": allOrders, onClick: () => setAllOrders(!allOrders) },
          allOrders ? "Show fewer" : "Show all " + a.orders.length + " orders") : null)
    : h("div", { className: "ac-empty" },
        h("img", { src: img("flower-tote"), alt: "" }),
        h("div", null, h("b", null, "No orders yet."), h("p", null, "Time to change that?"),
          h("button", { type: "button", className: "ac-btn", onClick: shopNow }, "Start shopping →")));

  return h("div", { className: "ac", ref: root },
    h("section", { className: "ac-hero" },
      h("img", { src: window.__I["friends.webp"], alt: "Three friends with daisy-print finds in an orange studio" }),
      h("div", null,
        h("h1", null, "Hey, " + u.name.split(" ")[0] + "!"),
        h("p", null, "Your little corner of KOPPIT."),
        h("button", { type: "button", className: "ac-btn hot", onClick: edit }, "✎ Edit profile"))),
    h("div", { className: "ac-dash" },
      h("section", { className: "ac-card ac-me ac-reveal", "aria-label": "My profile" },
        h("div", { className: "ac-who" },
          h("button", { type: "button", className: "ac-av", "aria-label": "Change photo", onClick: () => file.current.click() },
            u.pic ? h("img", { src: u.pic, alt: "Your photo" }) : u.name[0]),
          h("div", null, h("h2", null, u.name), h("span", null, u.email),
            h("button", { type: "button", className: "ac-link", onClick: () => file.current.click() }, "Change photo"),
            h("button", { type: "button", className: "ac-link", onClick: edit }, "Edit profile")),
          h("input", { id: "pic", ref: file, type: "file", accept: "image/*", hidden: true, onChange: (e) => photo(e.target.files[0]) })),
        h("dl", { className: "ac-stats" }, ...stats.map(([v, l]) => h("div", { key: l }, h("dt", null, l), h("dd", { key: v }, v)))),
        h("button", { type: "button", className: "ac-link", "data-a": "logout", onClick: a.logout }, "Log out")),
      h("section", { className: "ac-card ac-drop ac-reveal" }, h("h3", null, "Drop it where?"), delivery),
      h("section", { className: "ac-card ac-orders ac-reveal" }, h("h3", null, "Your orders"), orders)),
    h("section", { className: "ac-picks ac-reveal" },
      h("div", { className: "ac-head" },
        h("h3", null, bag.length ? "Pairs well with your bag" : "Picked for you"),
        h("p", null, "Picks shaped by your bag, saves and browsing."),
        h("button", { type: "button", className: "ac-btn ghost", "data-a": "bag", onClick: () => a.open("bag") }, "Open bag (" + bagCount + ")"),
        h("span", null, ...[["←", "Previous products", -1], ["→", "Next products", 1]].map(([t, l, d]) =>
          h("button", { key: l, type: "button", className: "ac-arrow", "aria-label": l,
            onClick: () => row.current.scrollBy({ left: d * row.current.clientWidth * 0.8, behavior: "smooth" }) }, t)))),
      h("div", { className: "ac-row", ref: row, tabIndex: 0, "aria-label": "Recommended products" }, ...picks.map(card))),
    h("section", { className: "ac-saved ac-reveal" },
      h("h3", null, "Your saved kops"),
      savedList.length
        ? h("div", { className: "ac-row" }, ...savedList.map(card))
        : h("p", { className: "ac-muted" }, "Tap a heart and your favourites land here.")));
};
