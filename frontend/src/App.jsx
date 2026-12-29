import * as React from "react";
import * as ReactDOM from "react-dom";
import { createRoot } from "react-dom/client";
import * as jsx from "react/jsx-runtime";
import { PRODUCTS, DETAILS, CATEGORIES, COLOURS, findProduct, productImage, capitalize } from "./data/products.js";
import PookieWidget from "./PookieWidget.jsx";
import UpiPayment from "./UpiPayment.jsx";

var s1 = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
function P0() {
  React.useEffect(() => {
    if (s1()) return;
    let t = (d) => document.querySelector(d),
      a = (d) => document.querySelectorAll(d),
      l = new IntersectionObserver((d) =>
        d.forEach((m) => {
          if (!m.isIntersecting) return;
          let v = m.target;
          (l.unobserve(v),
            v.classList.contains("card")
              ? v.classList.remove("wait")
              : v.animate(
                  [
                    {
                      opacity: 0,
                      translate: "0 70px",
                    },
                    {
                      opacity: 1,
                      translate: "0 0",
                    },
                  ],
                  {
                    duration: 900,
                    delay: v.classList.contains("cat") ? [...v.parentNode.children].indexOf(v) * 110 : 0,
                    easing: "cubic-bezier(.2,.9,.2,1)",
                    fill: "backwards",
                  },
                ));
        }),
      ),
      e = new WeakSet(),
      n = () =>
        a(".card, section.pad h2, .cat, .gbox, .mosaic, .look5").forEach((d) => {
          e.has(d) || (e.add(d), d.classList.contains("card") && d.classList.add("wait"), l.observe(d));
        }),
      i = new MutationObserver(n);
    (i.observe(t("#root"), {
      childList: !0,
      subtree: !0,
    }),
      n());
    let u = () => {
        let d = t(".prog");
        d && (d.style.transform = `scaleX(${scrollY / (document.body.scrollHeight - innerHeight)})`);
        let m = t(".giant");
        if (!m) return;
        let v = m.getBoundingClientRect().top,
          [z, O] = m.children;
        ((z.style.transform = `translateX(${v * 0.5 - 300}px)`),
          (O.style.transform = `translateX(${-v * 0.5}px)`));
      },
      c = (d) => {
        if (!matchMedia("(hover:hover)").matches) return;
        let m = t(".cloud");
        (m?.style.setProperty("--mx", d.clientX / innerWidth - 0.5),
          m?.style.setProperty("--my", d.clientY / innerHeight - 0.5),
          a(".lede .pill").forEach((v) => {
            let z = v.getBoundingClientRect(),
              O = d.clientX - z.left - z.width / 2,
              r = d.clientY - z.top - z.height / 2;
            v.style.translate = Math.hypot(O, r) < 90 ? `${O * 0.25}px ${r * 0.3}px` : "";
          }));
      },
      o = (d) => {
        let m = d.target.closest(".add, .now .pill, .buy .pill");
        if (!m) return;
        let v = m.closest(".now")?.querySelector("b").textContent.split(" \xB7")[0],
          z = (v ? t(`.ring img[alt="${v}"]`) : m.closest(".card, .two")?.querySelector("img"))?.src,
          O = t("header [data-a=bag]");
        if (!z || !O) return;
        let r = m.getBoundingClientRect(),
          s = O.getBoundingClientRect(),
          h = new Image();
        ((h.src = z),
          (h.className = "fly"),
          (h.style.left = r.left + "px"),
          (h.style.top = r.top - 40 + "px"),
          (m.closest("dialog") || document.body).append(h));
        let b = s.left - r.left,
          T = s.top - r.top;
        h.animate(
          [
            {},
            {
              transform: `translate(${b / 2}px,${T / 2 - 120}px) rotate(180deg) scale(.8)`,
            },
            {
              transform: `translate(${b - 30}px,${T + 10}px) rotate(360deg) scale(.15)`,
            },
          ],
          {
            duration: 800,
            easing: "ease-in-out",
          },
        ).onfinish = () => {
          (h.remove(),
            O.animate(
              [
                {
                  scale: 1,
                },
                {
                  scale: 1.4,
                },
                {
                  scale: 1,
                },
              ],
              300,
            ));
        };
      },
      p = (d) => {
        if (d.target.closest(".add, .now .pill, .buy .pill"))
          for (let m = 0; m < 12; m++) {
            let v = document.createElement("span");
            ((v.textContent = ["\u2731", "\u273F", "\u2665"][m % 3]),
              (v.style.cssText = `position:fixed;left:${d.clientX}px;top:${d.clientY}px;z-index:60;pointer-events:none;font-size:22px;color:${["#FF8A3D", "#8B6CFF", "#FF4FA0"][m % 3]}`),
              (d.target.closest("dialog") || document.body).append(v),
              (v.animate(
                [
                  {},
                  {
                    translate: `${Math.cos(m * 0.52) * 110}px ${Math.sin(m * 0.52) * 110}px`,
                    rotate: "220deg",
                    opacity: 0,
                  },
                ],
                {
                  duration: 800,
                  easing: "ease-out",
                },
              ).onfinish = () => v.remove()));
          }
      },
      g,
      y = (d) => {
        let m = matchMedia("(hover:hover)").matches ? d.target.closest(".card") : null;
        if ((g && g !== m && (g.style.transform = ""), (g = m), !m)) return;
        let v = m.getBoundingClientRect();
        m.style.transform = `perspective(700px) rotateY(${((d.clientX - v.left) / v.width) * 12 - 6}deg) rotateX(${6 - ((d.clientY - v.top) / v.height) * 12}deg)`;
      };
    return (
      addEventListener("click", p, !0),
      addEventListener("pointermove", y),
      addEventListener("scroll", u, {
        passive: !0,
      }),
      addEventListener("pointermove", c),
      addEventListener("click", o, !0),
      u(),
      () => {
        (removeEventListener("click", p, !0),
          removeEventListener("pointermove", y),
          l.disconnect(),
          i.disconnect(),
          removeEventListener("scroll", u),
          removeEventListener("pointermove", c),
          removeEventListener("click", o, !0));
      }
    );
  }, []);
}
var m1 = (t, a) => {
    try {
      return JSON.parse(localStorage.getItem(t)) ?? a;
    } catch {
      return a;
    }
  };
function useStored(t, a) {
  let [l, e] = React.useState(() => m1(t, a));
  return (
    React.useEffect(() => {
      try {
        localStorage.setItem(t, JSON.stringify(l));
      } catch {}
    }, [l]),
    [l, e]
  );
}
var api = async (t, a) => {
    let l = await fetch(
        "/api" + t,
        a
          ? {
              method: "POST",
              credentials: "include",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(a),
            }
          : {
              credentials: "include",
            },
      ),
      e = await l.json();
    if (!l.ok) throw Error(e.message);
    return e;
  },
  p1 = async (t) =>
    [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].join("."),
  h1 = {
    theme: "M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z",
    me: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-8 15-8 16 0",
    search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12 5 5",
    wish: "M12 20S3 14.5 3 8.8C3 4.5 9 3 12 7c3-4 9-2.5 9 1.8C21 14.5 12 20 12 20z",
    bag: "M5 8h14l-1 13H6zM9 9V6a3 3 0 0 1 6 0v3",
    home: "M4 11l8-7 8 7v9H4z",
    shop: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  },
  Icon = ({ n: t }) => (
    <svg viewBox="0 0 24 24">
      <path d={h1[t]} />
    </svg>
  ),
  um = {
    "Shipping and delivery": [
      "Free shipping from \u20B9999, otherwise \u20B949.",
      "Cash on Delivery only.",
      "Estimated delivery: 3 to 7 business days within India.",
    ],
    "Returns and refunds": [
      "Returns within 7 days, unused, with tags and packaging.",
      "Report damaged or wrong items within 48 hours.",
      "Socks, earbuds and plants: only if damaged or wrong.",
      "Refunds within 7 business days of inspection.",
      "Cancel any time before dispatch.",
    ],
    "Privacy policy": [
      "We collect account, delivery and order details and an optional photo, to run your orders.",
      "We do not sell your data. Passwords are stored hashed.",
      "You can ask us to correct or delete your data.",
    ],
    "Terms and conditions": [
      "Prices are in Indian rupees and orders depend on stock.",
      "We may cancel for pricing errors, no stock or suspected misuse.",
      "Indian law applies.",
    ],
  },
  nm = [
    ["Gifts under \u20B9500", "flower-mug", ["smiley-planter", "flower-mug", "fuzzy-socks"]],
    ["Cosy night", "fuzzy-socks", ["lava-lamp", "flower-mug", "fuzzy-socks", "lavender-hoodie"]],
    ["Desk glow-up", "checker-keyboard", ["checker-keyboard", "pixel-keycaps", "flower-mug", "phone-stand"]],
    ["Going out", "chunky-sneakers", ["crescent-sling", "round-sunglasses", "chunky-sneakers", "bucket-hat"]],
    ["Trip ready", "flower-tote", ["flower-tote", "flower-power-bank", "checker-bottle", "instant-camera"]],
  ],
  g1 = [
    ["round-sunglasses", 83, 15],
    ["chunky-sneakers", 52, 25],
    ["bucket-hat", 52.5, 35.6],
    ["crescent-sling", 35, 39],
    ["instant-camera", 78.5, 43],
    ["flower-headphones", 21, 54],
    ["lavender-hoodie", 20, 66],
    ["flower-tote", 76, 74],
  ],
  ef = [
    "lava-lamp",
    "flower-headphones",
    "flower-tote",
    "flower-mug",
    "bucket-hat",
    "instant-camera",
    "crescent-sling",
    "chunky-sneakers",
  ],
  y1 = [
    ["lava-lamp", 3, 7, -7, 40],
    ["flower-mug", 17, 37, 6, 18],
    ["flower-tote", 4, 62, -4, 32],
    ["round-sunglasses", 22, 65, 8, 14],
    ["instant-camera", 85, 8, 7, 36],
    ["flower-headphones", 71, 35, -6, 16],
    ["chunky-sneakers", 83, 61, 5, 30],
    ["smiley-planter", 66, 65, -8, 12],
  ],
  mu = (t) =>
    document.getElementById(t)?.scrollIntoView({
      behavior: "smooth",
    });
function ProductCard({ p: t, shop: a }) {
  let l = a.saved.includes(t.s);
  return (
    <article className="card">
      <button className="pic" onClick={() => a.view(t.s)}>
        <img src={productImage(t.s)} alt={t.n} loading="lazy" />
      </button>
      <button className="heart" aria-label={"Save " + t.n} aria-pressed={l} onClick={() => a.save(t.s)}>
        {l ? "\u2665" : "\u2661"}
      </button>
      <h3>{t.n}</h3>
      <p className="desc">{DETAILS[t.s][0]}</p>
      <small>{t.c}</small>
      <b>
        {"\u20B9"}
        {t.r}
        {a.live ? "" : "*"}
      </b>
      <button className="add" onClick={() => a.add(t.s)}>
        {"Add to bag"}
      </button>
    </article>
  );
}
var ProductGrid = ({ list: t, shop: a }) =>
  t.length ? (
    <div className="grid">
      {t.map((l) => (
        <ProductCard key={l.s} p={l} shop={a} />
      ))}
    </div>
  ) : (
    <p>{"Nothing here yet."}</p>
  );
function Component_v1({ shop: t }) {
  let a = React.useRef(),
    l = React.useRef({
      a: 0,
      v: 0,
      x: null,
      moved: 0,
      hold: 0,
    }),
    [e, n] = React.useState(0);
  (React.useEffect(() => {
    let c,
      o = 0,
      p = (g) => {
        let y = l.current,
          d = a.current,
          m = d.offsetWidth,
          v = m / 2 / Math.tan(Math.PI / 8) + 18;
        (y.x === null &&
          ((y.a += y.v),
          (y.v *= 0.93),
          g > y.hold &&
            !matchMedia("(prefers-reduced-motion:reduce)").matches &&
            (y.a -= Math.min(g - o, 50) * 0.012)),
          (o = g),
          [...d.children].forEach((z, O) => (z.style.transform = `rotateY(${O * 45}deg) translateZ(${v}px)`)),
          (d.style.transform = `translateZ(${-v}px) rotateY(${y.a}deg)`),
          n(((Math.round(-y.a / 45) % 8) + 8) % 8),
          (c = requestAnimationFrame(p)));
      };
    return ((c = requestAnimationFrame(p)), () => cancelAnimationFrame(c));
  }, []),
    React.useEffect(() => {
      a.current.closest(".show").style.setProperty("--h", COLOURS[CATEGORIES.indexOf(findProduct(ef[e]).c)]);
    }, [e]));
  let i = () => {
      ((l.current.x = null), (l.current.hold = performance.now() + 1500));
    },
    u = findProduct(ef[e]);
  return (
    <React.Fragment>
      <div
        className="stage"
        onPointerDown={(c) => {
          ((l.current.x = c.clientX), (l.current.moved = 0));
        }}
        onPointerUp={i}
        onPointerLeave={i}
        onPointerCancel={i}
        onPointerMove={(c) => {
          let o = l.current;
          o.x !== null &&
            ((o.v = (c.clientX - o.x) * 0.35), (o.a += o.v), (o.moved += Math.abs(o.v)), (o.x = c.clientX));
        }}
      >
        <div className="ring" ref={a}>
          {ef.map((c) => (
            <button key={c} onClick={() => l.current.moved < 4 && t.view(c)}>
              <img src={productImage(c)} alt={findProduct(c).n} draggable="false" />
            </button>
          ))}
        </div>
      </div>
      <div className="now">
        <b>
          {u.n}
          {" \xB7 \u20B9"}
          {u.r}
          {t.live ? "" : "*"}
        </b>
        <button className="pill" onClick={() => t.add(u.s)}>
          {"Kop it"}
        </button>
      </div>
    </React.Fragment>
  );
}
function Hero({ shop: t }) {
  let [a, l] = React.useState(0),
    e = 0;
  return (
    React.useEffect(() => {
      let n = setInterval(() => l((i) => (i + 1) % 5), 1800);
      return () => clearInterval(n);
    }, []),
    (
      <section
        className="show"
        style={{
          "--h": "#FFC9B0",
        }}
      >
        <div className="cloud">
          {y1.map(([n, i, u, c, o], p) => (
            <button
              key={n}
              style={{
                "--x": i + "%",
                "--y": u + "%",
                "--r": c + "deg",
                "--z": o,
                "--n": p,
              }}
              onClick={() => t.view(n)}
            >
              <img src={productImage(n)} alt={findProduct(n).n} />
              <span>{findProduct(n).n}</span>
            </button>
          ))}
        </div>
        <h1 aria-label="See it, Kop it.">
          {["See it,", "Kop it."].map((n) => (
            <div key={n} aria-hidden="true">
              {[...n].map((i, u) => (
                <i
                  key={u}
                  style={{
                    "--d": e++,
                  }}
                >
                  {i}
                </i>
              ))}
            </div>
          ))}
        </h1>
        <div className="lede">
          <p>
            {"Stuff with personality for your "}
            <b key={a} className="rot">
              {CATEGORIES[a]}
            </b>
          </p>
          <button className="pill" onClick={() => mu("shop")}>
            {"Shop the drop \u2192"}
          </button>
          <button className="pill ghost" onClick={() => t.open("about")}>
            {"Our story"}
          </button>
        </div>
        <Component_v1 shop={t} />
        <small>{"Swipe to spin"}</small>
      </section>
    )
  );
}
function S1({ shop: t }) {
  let [a, l] = React.useState(""),
    [e, n] = React.useState(null),
    [i, u] = React.useState(null),
    [c, o] = React.useState(""),
    p = React.useRef(),
    g = React.useRef();
  (React.useEffect(() => () => clearTimeout(p.current), []),
    React.useEffect(() => {
      (e || i) &&
        g.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
    }, [e, !!i]));
  let y = (v, z) => {
      (clearTimeout(p.current), u(null), o(z), n(v));
    },
    d = () => {
      let v = 0;
      (clearTimeout(p.current), n(null));
      let z = () => {
        let O = PRODUCTS[(Math.random() * PRODUCTS.length) | 0];
        ++v < 14 ? (u(O), (p.current = setTimeout(z, 50 + v * 12))) : y([O], "The universe says\u2026");
      };
      z();
    },
    m = () => {
      let v = +(a.match(/(?:under|below)\D*(\d+)/i)?.[1] || 1e9),
        z = a.toLowerCase(),
        O = nm.find((r) =>
          r[0]
            .toLowerCase()
            .split(/\W+/)
            .some((s) => s.length > 3 && z.includes(s)),
        );
      y(
        PRODUCTS.filter(
          (r) =>
            r.r <= v &&
            (O
              ? O[2].includes(r.s)
              : (r.n + r.c)
                  .toLowerCase()
                  .split(" ")
                  .some((s) => z.includes(s)) ||
                z.includes(r.c) ||
                v < 1e9),
        ).slice(0, 4),
        "Picked for you",
      );
    };
  return (
    <section className="pad genie">
      <div className="gbox">
        <h2>
          {"What\u2019s your "}
          <em>{"vibe?"}</em>
        </h2>
        <div className="ask">
          <input
            id="ask"
            aria-label="Describe what you want"
            placeholder={"Try \u201Cgift under \u20B9500\u201D"}
            value={a}
            onChange={(v) => l(v.target.value)}
            onKeyDown={(v) => v.key === "Enter" && m()}
          />
          <button onClick={m}>{"Search"}</button>
        </div>
        <div className="chips">
          {nm.map(([v, z, O]) => (
            <button key={v} data-q={v} onClick={() => y(O.map(findProduct), v)}>
              <img src={productImage(z)} alt="" />
              {v}
            </button>
          ))}
          <button data-g="luck" onClick={d}>
            <img src={productImage("disco-ball")} alt="" />
            {"Surprise me"}
          </button>
        </div>
      </div>
      <div ref={g}>
        {i && <img className="slot" src={productImage(i.s)} alt="" />}
        {e && (
          <div key={c + e.map((v) => v.s).join()} id="kit">
            <h3>{c}</h3>
            <ProductGrid list={e} shop={t} />
          </div>
        )}
      </div>
    </section>
  );
}
var cm = (t) =>
  new Promise((a, l) => {
    if (document.querySelector(`script[src="${t}"]`)) return a();
    let e = document.createElement("script");
    ((e.src = t),
      (e.onload = a),
      (e.onerror = () => {
        (e.remove(), l(Error("Could not load. Check your connection.")));
      }),
      document.head.append(e));
  });
function Component_z1({ shop: t }) {
  let a = React.useRef(),
    l = t.config.googleClientId;
  return (
    React.useEffect(() => {
      l &&
        cm("https://accounts.google.com/gsi/client")
          .then(() => {
            a.current &&
              (google.accounts.id.initialize({
                client_id: l,
                callback: (e) => t.google(e.credential),
              }),
              google.accounts.id.renderButton(a.current, {
                theme: "outline",
                size: "large",
                shape: "pill",
                text: "continue_with",
                width: 280,
              }));
          })
          .catch(() => {});
    }, [l]),
    l ? (
      <div
        ref={a}
        style={{
          display: "flex",
          justifyContent: "center",
          margin: "0 0 14px",
        }}
      />
    ) : null
  );
}
function AuthForm({ shop: t }) {
  let [a, l] = React.useState(!1),
    [e, n] = React.useState(!1);
  return (
    <React.Fragment>
      <div className="kphoto">
        <img
          src={window.__I["campaign.webp"]}
          alt="Woman in an orange daisy bucket hat resting on a lavender bathtub"
        />
      </div>
      <div className="sheet">
        <p className="kbrand">
          <b>{"KOPPIT*"}</b>
          {"A little different. A lot more you."}
        </p>
        <div className="kcopy">
          <h2>{a ? "Get in on the good stuff." : "Hey, you\u2019re back!"}</h2>
          <p>
            {a
              ? "Quirky finds, unexpected favourites and little things worth getting excited about."
              : "Your next favourite find might be waiting."}
          </p>
        </div>
        <Component_z1 shop={t} />
        <form
          onSubmit={(i) => {
            (i.preventDefault(), t.auth(a, Object.fromEntries(new FormData(i.target))));
          }}
        >
          {a && (
            <label>
              {"Name"}
              <input name="name" type="text" required={!0} />
            </label>
          )}
          <label>
            {"Email"}
            <input name="email" type="email" required={!0} />
          </label>
          <label>
            {"Password"}
            <span className="pw">
              <input name="pw" type={e ? "text" : "password"} minLength="8" required={!0} />
              <button type="button" onClick={() => n(!e)}>
                {e ? "Hide" : "Show"}
              </button>
            </span>
          </label>
          <button className="pill wide" data-a="submit">
            {a ? "LET ME IN" : "Sign in"}
            {" \u2192"}
          </button>
        </form>
        <p className="kswitch">
          {a ? "Already have an account? " : "New to KOPPIT? "}
          <button type="button" data-a={a ? "tologin" : "tojoin"} onClick={() => l(!a)}>
            {a ? "Sign in" : "Create an account"}
          </button>
        </p>
        {!t.live && (
          <small>{"Demo account, saved only on this device. Don\u2019t use a real password."}</small>
        )}
      </div>
    </React.Fragment>
  );
}
function E1({ shop: t }) {
  return <window.KCAccount jsx={jsx} React={React} shop={t} all={PRODUCTS} img={productImage} />;
}
function Checkout({ a }) {
  return <window.KCCheckout jsx={jsx} React={React} shop={a} all={PRODUCTS} img={productImage} />;
}
function Sheet({ m: t, shop: a }) {
  let l = React.useRef(),
    [e, n] = React.useState(""),
    R = React.useRef(!0);
  React.useEffect(() => {
    let go = () => {
      let h = location.hash.slice(1);
      h.startsWith("p-") && PRODUCTS.some((x) => x.s === h.slice(2))
        ? a.view(h.slice(2))
        : h === "account"
          ? a.open("me")
          : h === "checkout"
            ? a.open("checkout")
            : h || a.close();
    };
    go();
    addEventListener("hashchange", go);
    return () => removeEventListener("hashchange", go);
  }, []);
  React.useEffect(() => {
    if (R.current) {
      R.current = !1;
      return;
    }
    let h = t?.v === "p" ? "p-" + t.id : t?.v === "me" ? "account" : t?.v === "checkout" ? "checkout" : "";
    location.hash.slice(1) !== h &&
      (h ? (location.hash = h) : history.pushState(null, "", location.pathname + location.search));
  }, [t?.v, t?.id]);
  addEventListener(
    "popstate",
    () => {
      location.hash || a.close();
    },
    {
      once: !0,
    },
  );
  React.useEffect(() => {
    let u = l.current;
    (t && !u.open && u.showModal(), !t && u.open && u.close(), (u.scrollTop = 0), n(""));
  }, [t?.v, t?.id]);
  React.useEffect(() => {
    a.user && window.kcNext && ((window.kcNext = !1), setTimeout(() => a.open("checkout"), 400));
  }, [t?.v, a.user]);
  let i = null;
  if (t?.v === "p") {
    let u = findProduct(t.id);
    i = (
      <React.Fragment>
        <div className="two">
          <div className="zoom">
            <img src={productImage(u.s)} alt={u.n} />
          </div>
          <div>
            <small className="tagc">{u.c}</small>
            <h2>{u.n}</h2>
            <p className="price">
              {"\u20B9"}
              {u.r}
              {!a.live && <sup>{"sample price"}</sup>}
            </p>
            <p>{DETAILS[u.s][0]}</p>
            {window.kcSizes[u.s] && (
              <div key={u.s} className="sizes" role="radiogroup" aria-label="Size">
                <b>{"Size"}</b>
                {window.kcSizes[u.s].map((z) => (
                  <label key={u.s + z}>
                    <input
                      type="radio"
                      name="sz"
                      defaultChecked={window.kcSize?.[u.s] === z}
                      onChange={() => {
                        (window.kcSize ||= {})[u.s] = z;
                      }}
                    />
                    <span>{z}</span>
                  </label>
                ))}
              </div>
            )}
            <div className="buy">
              <button className="pill" onClick={() => a.add(u.s)}>
                {"Add to bag"}
              </button>
              <button
                className="pill alt"
                onClick={() => {
                  (a.add(u.s), a.open("bag"));
                }}
              >
                {"Buy now"}
              </button>
              <button className="round" aria-label="Save" onClick={() => a.save(u.s)}>
                {a.saved.includes(u.s) ? "\u2665" : "\u2661"}
              </button>
            </div>
            <details open={!0}>
              <summary>{"Details"}</summary>
              <ul>
                {DETAILS[u.s][1].split("|").map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </details>
            <details>
              <summary>{"Shipping and returns"}</summary>
              <p>
                {
                  "Free shipping from \u20B9999, otherwise \u20B949. 7-day returns on unused items; socks, earbuds and plants only if damaged or wrong."
                }
              </p>
            </details>
          </div>
        </div>
        <h3>{"You might also kop"}</h3>
        <ProductGrid list={PRODUCTS.filter((c) => c.c === u.c && c !== u).slice(0, 4)} shop={a} />
      </React.Fragment>
    );
  }
  if (t?.v === "checkout") i = <Checkout a={a} />;
  if (t?.v === "upi") {
    i = (
      <UpiPayment
        shop={{ ...a, all: PRODUCTS, img: productImage }}
        onBack={() => a.open("checkout")}
        onCheckQr={(amount) =>
          api("/pay/qr", { amount }).catch(() => ({ qrAvailable: false }))
        }
        onPay={(app) => a.payUpi(window.kcPendingOrder || {}, app)}
      />
    );
  }
  t?.v === "done" && (i = <window.KCDone jsx={jsx} React={React} shop={a} all={PRODUCTS} img={productImage} />);
  t?.v === "bag" && (i = <window.KCBag jsx={jsx} React={React} shop={a} all={PRODUCTS} img={productImage} />);
  return (
    t?.v === "wish" &&
      (i = (
        <React.Fragment>
          <h2>{"Saved"}</h2>
          <ProductGrid list={a.saved.map(findProduct)} shop={a} />
        </React.Fragment>
      )),
    t?.v === "search" &&
      (i = (
        <React.Fragment>
          <input
            autoFocus={!0}
            aria-label="Search"
            placeholder="Search the drop"
            value={e}
            onChange={(u) => n(u.target.value)}
          />
          <ProductGrid
            list={PRODUCTS.filter((u) => (u.n + u.c).toLowerCase().includes(e.toLowerCase()))}
            shop={a}
          />
        </React.Fragment>
      )),
    (t?.v === "me" || t?.v === "auth") && (i = a.user ? <E1 key={a.user.email} shop={a} /> : <AuthForm shop={a} />),
    t?.v === "about" &&
      (i = (
        <React.Fragment>
          <h2>
            {"About "}
            <em>{"KOPPIT"}</em>
          </h2>
          <p>
            <b>{"See it, Kop it."}</b>
            {" A discovery shop for people who like their everyday things with personality."}
          </p>
          <p>{"Little things, big personality, for your room, desk, carry, tech and wear."}</p>
          <p>{"Contact details coming soon."}</p>
        </React.Fragment>
      )),
    t?.v === "pol" &&
      (i = (
        <React.Fragment>
          <h2>{t.id}</h2>
          <p className="draft">{"Draft for review. Contact details to be added."}</p>
          <ul>
            {um[t.id].map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </React.Fragment>
      )),
    (
      <dialog
        id="dlg"
        ref={l}
        className={
          t?.v === "me" && !a.user
            ? "auth"
            : t?.v === "me" || t?.v === "checkout" || t?.v === "upi" || t?.v === "done"
              ? "page " + t.v
              : t?.v
        }
        onClose={a.close}
      >
        <button data-a="close" aria-label="Close" onClick={a.close}>
          {"\u2715"}
        </button>
        <div id="body">{i}</div>
        {a.msg && t && <div className="toast">{a.msg}</div>}
      </dialog>
    )
  );
}
function O1({ w: t, done: a }) {
  return (
    React.useEffect(() => {
      let l = setTimeout(a, 7e3);
      return () => clearTimeout(l);
    }, []),
    (
      <div className="kx hi" onClick={a}>
        <div
          className="face"
          style={
            t.pic
              ? {
                  backgroundImage: `url(${t.pic})`,
                }
              : null
          }
        >
          {!t.pic && t.name[0]}
        </div>
        <small>{t.nu ? "You\u2019re in the Kop Club" : "Look who\u2019s back"}</small>
        <h2>
          {t.nu ? "Hey " : "Yay, "}
          {t.name.split(" ")[0]}
          {"!"}
        </h2>
        <p>{t.nu ? "Your vibe has a home now." : "Your bag missed you."}</p>
        <button className="go">{"Start kopping \u2192"}</button>
        {Array.from(
          {
            length: 30,
          },
          (l, e) => (
            <i
              key={e}
              className="fall"
              style={{
                left: ((e * 37) % 100) + "%",
                color: ["#FF8A3D", "#FAF7F0", "#FF5FA2", "#D5F77A"][e % 4],
                fontSize: 18 + (e % 5) * 6,
                animationDuration: 2.5 + (e % 4) * 0.5 + "s",
                animationDelay: (e % 7) * 0.2 + "s",
              }}
            >
              {["\u2731", "\u273F", "\u2665", "\u2726"][e % 4]}
            </i>
          ),
        )}
        <div className="wave2" />
      </div>
    )
  );
}
function App() {
  let [t, a] = useStored("rbag", {}),
    [l, e] = useStored("rsaved", []),
    [n, i] = useStored("rusers", {}),
    [u, c] = useStored("rme", null),
    [o, p] = useStored("rorders", {}),
    [g, y] = useStored("rtheme", matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"),
    [d, m] = React.useState(null),
    [v, z] = React.useState("all"),
    [O, r] = React.useState(""),
    [s, h] = React.useState(null),
    [b, T] = React.useState(!0),
    [C, E] = React.useState(null);
  P0();
  let M = () => {
      let S = () => {
        let A = g === "dark" ? "light" : "dark";
        (ReactDOM.flushSync(() => y(A)), (document.documentElement.dataset.theme = A));
      };
      document.startViewTransition ? document.startViewTransition(S) : S();
    },
    [U, k] = React.useState({}),
    pt = !!C,
    st = pt ? C.user : n[u] || null,
    uf = pt ? C.orders : o[u] || [],
    rl = React.useRef();
  (React.useEffect(() => {
    document.documentElement.dataset.theme = g;
  }, [g]),
    React.useEffect(() => {
      let S = setTimeout(() => T(!1), 3500);
      return () => clearTimeout(S);
    }, []),
    React.useEffect(() => {
      if (!O) return;
      let S = setTimeout(() => r(""), 2200);
      return () => clearTimeout(S);
    }, [O]));
  let Hl = async (S) =>
    E({
      user: S,
      orders: S
        ? (await api("/orders")).map((A) => ({
            ref: A.ref,
            total: A.total,
            info: A.info,
            items: A.items
              .map((Y) => `${Y.name}${Y.size ? " (" + Y.size + ")" : ""} \xD7 ${Y.qty}`)
              .join(", "),
          }))
        : [],
    });
  // The bag of a logged-in shopper is kept in MongoDB
  const cartEmail = pt ? st?.email : null;
  const cartOwner = React.useRef(null);
  const cartQueue = React.useRef(Promise.resolve());
  React.useEffect(() => {
    cartOwner.current = null;
    if (!cartEmail) return;
    let stale = false;
    api("/cart")
      .then(({ items }) => {
        if (stale) return;
        const previous = localStorage.getItem("rbagOwner");
        a((local) => {
          if (previous) return items; // the saved bag wins
          const merged = { ...items }; // add what was picked before logging in
          for (const slug in local) merged[slug] = Math.max(merged[slug] || 0, local[slug]);
          return merged;
        });
        localStorage.setItem("rbagOwner", cartEmail);
        cartOwner.current = cartEmail;
      })
      .catch(() => {});
    return () => {
      stale = true;
    };
  }, [cartEmail]);
  React.useEffect(() => {
    if (!cartEmail || cartOwner.current !== cartEmail) return;
    cartQueue.current = cartQueue.current.then(() => api("/cart", { items: t })).catch(() => {});
  }, [t]);
  React.useEffect(() => {
    api("/products")
      .then(async (S) => {
        Array.isArray(S) &&
          (S[0]?.name &&
            PRODUCTS.splice(
              0,
              PRODUCTS.length,
              ...S.map((p) => {
                DETAILS[p.slug] = [p.description, p.features];
                if (p.image) window.__I["p/" + p.slug + ".webp"] = p.image;
                return { s: p.slug, n: p.name, c: p.category, r: p.price };
              }),
            ),
          k(await api("/config")),
          await Hl(await api("/auth/me")));
      })
      .catch(() => {});
  }, []);
  let dl =
      (S) =>
      async (...A) => {
        try {
          return await S(...A);
        } catch (Y) {
          r(Y.message);
        }
      },
    pu = Object.entries(t).reduce((S, [A, Y]) => S + findProduct(A).r * Y, 0),
    sm = Object.values(t).reduce((S, A) => S + A, 0),
    rm = () =>
      st && ["phone", "address", "city", "state", "pincode"].every((S) => st[S])
        ? !0
        : (r(st ? "Add your delivery details first" : "Log in to check out"),
          m({
            v: "me",
          }),
          !1),
    dm = () => {
      let S = JSON.stringify(t);
      return (
        rl.current?.k !== S &&
          (rl.current = {
            k: S,
            id: crypto.randomUUID(),
          }),
        {
          key: rl.current.id,
          items: Object.entries(t).map(([A, Y]) => ({
            slug: A,
            qty: Y,
            size: window.kcSize?.[A] || "",
          })),
          customer: {
            ...st,
            pic: void 0,
          },
        }
      );
    },
    Ha = {
      config: U,
      google: dl(async (S) => {
        let A = await api("/auth/google", {
          credential: S,
        });
        (await Hl(A),
          m(null),
          h({
            ...A,
            nu: !1,
          }));
      }),
      pay: dl(async () => {
        if (!rm()) return;
        await cm("https://checkout.razorpay.com/v1/checkout.js");
        let S = await api("/pay/start", dm());
        (m(null),
          new Razorpay({
            key: U.razorpayKey,
            order_id: S.id,
            amount: S.amount,
            currency: "INR",
            name: "KOPPIT*",
            prefill: {
              name: st.name,
              email: st.email,
              contact: st.phone,
            },
            handler: dl(async (A) => {
              let Y = await api("/pay/verify", A);
              ((rl.current = null),
                a({}),
                await Hl(st),
                m({
                  v: "me",
                }),
                r(Y.status === "Placed" ? "Payment received" : Y.status));
            }),
          }).open());
      }),
      bag: t,
      saved: l,
      user: st,
      orders: uf,
      live: pt,
      total: pu,
      msg: O,
      open: (S, A) =>
        m({
          v: S,
          id: A,
        }),
      close: () => m(null),
      view: (S) =>
        m({
          v: "p",
          id: S,
        }),
      save: (S) => e((A) => (A.includes(S) ? A.filter((Y) => Y !== S) : [...A, S])),
      add: (S) => {
        (a((A) => ({
          ...A,
          [S]: Math.min(10, (A[S] || 0) + 1),
        })),
          r("Added to bag"));
      },
      qty: (S, A) =>
        a((Y) => {
          let da = {
            ...Y,
            [S]: Math.min(10, Y[S] + A),
          };
          return (da[S] < 1 && delete da[S], da);
        }),
      auth: dl(async (S, A) => {
        let Y = A.email.toLowerCase(),
          da;
        if (pt)
          ((da = await api(S ? "/auth/signup" : "/auth/login", {
            name: A.name,
            email: Y,
            password: A.pw,
          })),
            await Hl(da));
        else {
          let cf = await p1(Y + A.pw);
          if (S && n[Y]) return r("That email already has an account");
          if (!S && n[Y]?.h !== cf) return r("Email or password is incorrect");
          ((da = S
            ? {
                name: A.name,
                email: Y,
                h: cf,
              }
            : n[Y]),
            i({
              ...n,
              [Y]: da,
            }),
            c(Y));
        }
        (m(null),
          h({
            ...da,
            nu: S,
          }));
      }),
      profile: dl(async (S) => {
        if (pt) {
          let A = await api("/auth/profile", S);
          E((P) => ({
            ...P,
            user: A,
          }));
        } else
          i({
            ...n,
            [u]: {
              ...st,
              ...S,
            },
          });
        let k = document.querySelector(".autosave");
        k && (k.textContent = "All changes saved \u2713");
        return !0;
      }),
      logout: dl(async () => {
        if (!pt) return c(null);
        await cartQueue.current;
        await api("/auth/logout", {});
        cartOwner.current = null;
        localStorage.removeItem("rbagOwner");
        a({});
        await Hl(null);
      }),
      checkout: dl(async (d) => {
        window.kcSize = {
          ...window.kcSize,
        };
        for (let k in d) k.startsWith("size_") && ((window.kcSize[k.slice(5)] = d[k]), delete d[k]);
        let who = {
          ...st,
          ...d,
        };
        if (d && d.payment !== "cod") {
          if (d.payment === "upi") {
            window.kcPendingOrder = { ...d };
            return m({ v: "upi" });
          }
          if (!pt) return r("Payment screens open on the live site. Choose cash on delivery here.");
          if (!U.razorpayKey) return r("Online payments are not set up yet");
          await api("/auth/profile", {
            ...d,
            payment: void 0,
          });
          await cm("https://checkout.razorpay.com/v1/checkout.js");
          let S = await api("/pay/start", {
            ...dm(),
            customer: {
              ...who,
              pic: void 0,
            },
          });
          (m(null),
            new Razorpay({
              key: U.razorpayKey,
              order_id: S.id,
              amount: S.amount,
              currency: "INR",
              name: "KOPPIT*",
              prefill: {
                name: who.name,
                email: st.email,
                contact: who.phone,
                method: d.payment,
              },
              modal: {
                ondismiss: () => {
                  (m({
                    v: "checkout",
                  }),
                    r("Payment cancelled"));
                },
              },
              handler: dl(async (A) => {
                await api("/pay/verify", A);
                ((window.kcLast = {
                  method: d.payment,
                  lines: Object.entries(t).map(([S, A]) => ({
                    slug: S,
                    qty: A,
                    price: findProduct(S).r,
                    size: window.kcSize?.[S] || "",
                  })),
                }),
                  (rl.current = null),
                  a({}),
                  await Hl({
                    ...st,
                    ...d,
                    payment: void 0,
                  }),
                  m({
                    v: "done",
                  }));
              }),
            }).open());
          return;
        }
        if (!st)
          return (
            r("Log in to check out"),
            m({
              v: "me",
            })
          );
        if (!["phone", "address", "city", "state", "pincode"].every((S) => who[S]))
          return (
            r("Add your delivery details first"),
            m({
              v: "me",
            })
          );
        if (pt) {
          let S = JSON.stringify(t);
          (rl.current?.k !== S &&
            (rl.current = {
              k: S,
              id: crypto.randomUUID(),
            }),
            await api("/orders", {
              key: rl.current.id,
              items: Object.entries(t).map(([A, Y]) => ({
                slug: A,
                qty: Y,
                size: window.kcSize?.[A] || "",
              })),
              customer: {
                ...who,
                pic: void 0,
              },
            }),
            await api("/auth/profile", {
              ...d,
              payment: void 0,
            }),
            await Hl({
              ...st,
              ...d,
              payment: void 0,
            }));
        } else
          (i({
            ...n,
            [u]: {
              ...st,
              ...d,
              payment: void 0,
            },
          }),
            p({
              ...o,
              [u]: [
                {
                  ref: "DEMO-" + Date.now().toString(36).toUpperCase(),
                  total: pu + (pu < 999 ? 49 : 0),
                  info: [new Date().toLocaleDateString("en-IN"), "Cash on delivery", "Placed", who.city].join(
                    " · ",
                  ),
                  items: Object.entries(t)
                    .map(
                      ([S, A]) =>
                        `${findProduct(S).n}${window.kcSize[S] ? " (" + window.kcSize[S] + ")" : ""} \xD7 ${A}`,
                    )
                    .join(", "),
                },
                ...uf,
              ],
            }));
        ((window.kcLast = {
          method: "cod",
          lines: Object.entries(t).map(([S, A]) => ({
            slug: S,
            qty: A,
            price: findProduct(S).r,
            size: window.kcSize?.[S] || "",
          })),
        }),
          a({}),
          m({
            v: "done",
          }));
      }),
      payUpi: async (d = {}, preferredApp = "upi") => {
        if (!st) {
          r("Log in to check out");
          m({ v: "me" });
          return;
        }
        let who = { ...st, ...d };
        if (!["phone", "address", "city", "state", "pincode"].every((S) => who[S])) {
          r("Add your delivery details first");
          m({ v: "me" });
          return;
        }
        if (!pt) throw Error("Payment screens open on the live site. Choose cash on delivery here.");
        if (!U.razorpayKey) throw Error("Online payments are not set up yet");

        await api("/auth/profile", { ...d, payment: void 0 });
        await cm("https://checkout.razorpay.com/v1/checkout.js");
        let S = await api("/pay/start", {
          ...dm(),
          customer: { ...who, payment: "upi", pic: void 0 },
        });

        await new Promise((resolve, reject) => {
          m(null);
          new Razorpay({
            key: U.razorpayKey,
            order_id: S.id,
            amount: S.amount,
            currency: "INR",
            name: "KOPPIT*",
            prefill: {
              name: who.name,
              email: st.email,
              contact: who.phone,
              method: "upi",
            },
            modal: {
              ondismiss: () => {
                r("Payment cancelled");
                resolve();
              },
            },
            handler: async (A) => {
              try {
                await api("/pay/verify", A);
                window.kcLast = {
                  method: "upi",
                  lines: Object.entries(t).map(([slug, qty]) => ({
                    slug,
                    qty,
                    price: findProduct(slug).r,
                    size: window.kcSize?.[slug] || "",
                  })),
                };
                rl.current = null;
                a({});
                await Hl({ ...st, ...d, payment: void 0 });
                m({ v: "done" });
                resolve();
              } catch (err) {
                reject(err);
              }
            },
          }).open();
        });
      },
    },
    Ba = ({ a: S, label: A, n: Y }) => (
      <button
        className="ic"
        data-a={S}
        aria-label={A || S}
        onClick={() =>
          S === "theme"
            ? M()
            : m({
                v: S,
              })
        }
      >
        <Icon n={S} />
        {Y !== void 0 && <span>{Y}</span>}
        {A}
      </button>
    ),
    Hn = (S) => {
      (z(S), mu("shop"));
    };
  return (
    <React.Fragment>
      {b && (
        <div className="kx shop" onClick={() => T(!1)}>
          <div className="awn">
            {Array.from(
              {
                length: 10,
              },
              (S, A) => (
                <i
                  key={A}
                  style={{
                    background: COLOURS[A % 5],
                    "--n": A,
                  }}
                />
              ),
            )}
          </div>
          <div className="sign">
            <div className="flip">
              <b>{"CLOSED"}</b>
              <b>{"OPEN \u2731"}</b>
            </div>
          </div>
          <p>{st ? `Welcome back, ${st.name.split(" ")[0]}.` : "KOPPIT* is open. Come see it, kop it."}</p>
          <div className="wave2" />
        </div>
      )}
      <div className="mq">
        <div>
          {"See it, Kop it  \u2731  Free shipping on orders of \u20B9999 or more  \u2731  ".repeat(8)}
        </div>
      </div>
      <header>
        <a className="logo" href="#top">
          {"KOPPIT*"}
        </a>
        <nav>
          {CATEGORIES.map((S, A) => (
            <button
              key={S}
              onClick={() => Hn(S)}
              style={{
                background: COLOURS[A],
              }}
            >
              <img
                src={productImage(
                  ["lava-lamp", "flower-mug", "flower-tote", "instant-camera", "bucket-hat"][A],
                )}
                alt=""
              />
              {capitalize(S)}
            </button>
          ))}
        </nav>
        <Ba a="theme" />
        <Ba a="me" />
        <Ba a="search" />
        <Ba a="wish" n={l.length} />
        <Ba a="bag" n={sm} />
        <i className="prog" />
      </header>
      <nav className="cbar">
        {CATEGORIES.map((S, A) => (
          <button
            key={S}
            onClick={() => Hn(S)}
            style={{
              "--k": COLOURS[A],
            }}
          >
            <img
              src={productImage(
                ["lava-lamp", "flower-mug", "flower-tote", "instant-camera", "bucket-hat"][A],
              )}
              alt=""
            />
            {capitalize(S)}
          </button>
        ))}
      </nav>
      <main id="top">
        <Hero shop={Ha} />
        <S1 shop={Ha} />
        <div className="giant" aria-hidden="true">
          <div>{"SEE IT \u2731 KOP IT \u2731 SEE IT"}</div>
          <div>{"ROOM \u2731 DESK \u2731 CARRY \u2731 TECH"}</div>
        </div>
        <section className="pad">
          <h2>
            {"Shop by "}
            <em>{"mood"}</em>
          </h2>
          <div className="cats">
            {["lava-lamp", "flower-mug", "flower-tote", "instant-camera", "bucket-hat"].map((S, A) => (
              <button
                key={S}
                className="cat"
                style={{
                  "--n": A,
                  background: COLOURS[A],
                }}
                onClick={() => Hn(CATEGORIES[A])}
              >
                <b>{CATEGORIES[A]}</b>
                <span>{"Shop now \u2192"}</span>
                <img src={productImage(S)} alt="" />
              </button>
            ))}
          </div>
        </section>
        <section className="pad" id="shop">
          <h2>
            {"Obsessed "}
            <em>{"right now"}</em>
          </h2>
          <div className="chips">
            {["all", ...CATEGORIES].map((S) => (
              <button key={S} aria-pressed={S === v} onClick={() => z(S)}>
                {S}
              </button>
            ))}
          </div>
          <div id="grid-wrap">
            <ProductGrid list={PRODUCTS.filter((S) => v === "all" || S.c === v)} shop={Ha} />
          </div>
        </section>
        <section className="pad story">
          <div className="mosaic">
            {["flower-tote", "lava-lamp", "flower-mug"].map((S) => (
              <button key={S} onClick={() => Ha.view(S)}>
                <img src={productImage(S)} alt={findProduct(S).n} />
              </button>
            ))}
          </div>
          <h2>
            {"Your vibe,"}
            <br />
            <em>{"sorted."}</em>
          </h2>
          <p>{"Mood lighting, desk companions and carry pieces that do the talking."}</p>
          <button className="pill" onClick={() => Hn("all")}>
            {"Explore everything "}
            <span>{"\u2192"}</span>
          </button>
        </section>
      </main>
      <footer>
        <h2 className="look-h">{"Kop the look"}</h2>
        <p className="look-p">{"Tap a + to shop it."}</p>
        <div className="look5">
          <img src={window.__I["look.webp"]} alt="Five friends styled in Koppit" loading="lazy" />
          {g1.map(([S, A, Y]) => (
            <button
              key={S}
              className="spot"
              style={{
                left: A + "%",
                top: Y + "%",
              }}
              aria-label={"Shop " + findProduct(S).n}
              onClick={() => Ha.view(S)}
            >
              {"+"}
            </button>
          ))}
        </div>
        <button className="pill abt" onClick={() => Ha.open("about")}>
          {"About KOPPIT"}
        </button>
        {!pt && <p>{"Design preview: prices are samples and orders are demos."}</p>}
        <b>{"KOPPIT*"}</b>
        <div className="pols">
          {Object.keys(um).map((S) => (
            <button key={S} onClick={() => Ha.open("pol", S)}>
              {S}
            </button>
          ))}
        </div>
      </footer>
      <nav className="dock">
        <button onClick={() => mu("top")}>
          <Icon n="home" />
          {"Home"}
        </button>
        <button onClick={() => mu("shop")}>
          <Icon n="shop" />
          {"Shop"}
        </button>
        <Ba a="search" label="Search" />
        <Ba a="wish" label="Saved" n={l.length} />
        <Ba a="me" label="You" />
      </nav>
      <Sheet m={d} shop={Ha} />
      {O && !d && <div className="toast">{O}</div>}
      {s && <O1 w={s} done={() => h(null)} />}
      <PookieWidget shop={Ha} />
    </React.Fragment>
  );
}
createRoot(document.getElementById("root")).render(jsx.jsx(App, {}));