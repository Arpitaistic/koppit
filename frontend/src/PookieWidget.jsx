import * as React from "react";
import { findProduct, productImage } from "./data/products.js";
import "./PookieWidget.css";

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
);
const ACTIONS = [
  ["find", "Find a product", "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12 5 5"],
  ["track", "Track my order", "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"],
  ["offers", "Offers & deals", "M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01"],
  ["help", "Help & support", "M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3z"],
];
const SHIPPING = "Shipping is free on orders of ₹999 or more, otherwise ₹49.";
const HELP =
  "I can help with products, your orders and shipping. You can pay cash on delivery at checkout. " +
  "I don’t have delivery dates, a returns policy or a support contact to share yet.";

export default function PookieWidget({ shop }) {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState([]);
  const [text, setText] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [listening, setListening] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const mic = React.useRef(null);
  const input = React.useRef(null);
  const end = React.useRef(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 150);
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  React.useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy, open]);

  const bot = (reply) => setMessages((m) => [...m, { from: "bot", ...reply }]);

  // Real orders for the logged-in shopper
  const orders = async () => {
    const r = await fetch("/api/orders");
    if (r.status === 401) return { text: "Log in first, then I can show your orders ♡", login: true };
    const list = await r.json();
    if (!r.ok || !Array.isArray(list)) throw new Error();
    if (!list.length) return { text: "You haven’t placed an order yet." };
    const lines = list.slice(0, 3).map(
      (o) => `${o.ref} · ₹${o.total}\n${o.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}`);
    return { text: `Your latest orders:\n\n${lines.join("\n\n")}\n\nLive delivery status isn’t tracked yet.` };
  };

  const respond = async (question, job, spoken) => {
    if (busy) return;
    setMessages((m) => [...m, { from: "me", text: question }]);
    setBusy(true);
    let reply;
    try {
      [reply] = await Promise.all([job(), new Promise((done) => setTimeout(done, 500))]);
    } catch (e) {
      reply = { text: e.message?.startsWith("Too many") ? e.message : "Oops, I can’t reach the shop right now." };
    }
    bot(reply);
    setBusy(false);
    if (spoken && window.speechSynthesis) speechSynthesis.speak(new SpeechSynthesisUtterance(reply.text));
  };

  const send = (question, spoken) => {
    question = question.trim();
    if (!question || busy) return;
    setText("");
    const history = messages;
    respond(question, async () => {
      if (/\b(track|my orders?|order status)\b/i.test(question)) return orders();
      if (/\b(offers?|deals?|discounts?|coupons?|sale)\b/i.test(question))
        return { text: `${SHIPPING} I don’t know of any other offers right now.` };
      if (/\b(shipping|delivery|deliver)\b/i.test(question))
        return { text: `${SHIPPING} I don’t have delivery dates to share yet.` };
      if (/\b(help|support|returns?|refunds?|payment)\b/i.test(question)) return { text: HELP };
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.message);
      return { text: data.answer, slugs: data.slugs };
    }, spoken);
  };

  const act = (id, label) => {
    if (id === "track") return respond(label, orders);
    if (id === "offers") return respond(label, async () => ({ text: `${SHIPPING} I don’t know of any other offers right now.` }));
    if (id === "help") return respond(label, async () => ({ text: HELP }));
    respond(label, async () => ({ text: "Yay! Tell me a vibe, category or budget, like “desk under ₹700” ♡" }));
    input.current?.focus();
  };

  const listen = () => {
    if (listening) return mic.current.stop();
    window.speechSynthesis?.cancel();
    const r = new Recognition();
    r.lang = "en-IN";
    r.onresult = (e) => send(e.results[0][0].transcript, true);
    r.onend = () => setListening(false);
    r.onerror = (e) => e.error === "not-allowed" && bot({ text: "Allow microphone access to talk to me." });
    mic.current = r;
    r.start();
    setListening(true);
  };

  const hide = (clear) => {
    mic.current?.abort();
    window.speechSynthesis?.cancel();
    setOpen(false);
    if (clear) setMessages([]);
  };

  if (!open)
    return (
      <div className="pk-launch">
        {!scrolled && <span aria-hidden="true">Need a hand? ♡</span>}
        <button onClick={() => setOpen(true)} aria-label="Chat with Pookie">
          <img src="pookie.webp" alt="" />
          <i />
        </button>
      </div>
    );

  return (
    <section className="pk" aria-label="Pookie chat" onKeyDown={(e) => e.key === "Escape" && hide()}>
      <div className="pk-head">
        <img src="pookie.webp" alt="" />
        <div>
          <b>Pookie ♡</b>
          <small><i />Online · Your shopping bestie</small>
        </div>
        <button onClick={() => hide()} aria-label="Minimize"><Icon d="M5 12h14" /></button>
        <button onClick={() => hide(true)} aria-label="Close"><Icon d="M6 6l12 12M18 6L6 18" /></button>
      </div>
      <div className="pk-body" aria-live="polite">
        {!messages.length && (
          <div className="pk-hello">
            <img src="pookie.webp" alt="Pookie, a yellow flower with lavender headphones" />
            <h4>Heyyy! I’m Pookie! ♡</h4>
            <p>How can I help you today?</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={"pk-msg " + m.from}>
            <p>{m.text}</p>
            {m.login && <button onClick={() => { hide(); shop.open("me"); }}>Log in</button>}
            {m.slugs?.map(findProduct).filter(Boolean).map((p) => (
              <div key={p.s} className="pk-card">
                <button onClick={() => { hide(); shop.view(p.s); }}>
                  <img src={productImage(p.s)} alt="" />
                  <span>{p.n}<b>₹{p.r}</b></span>
                </button>
                <button onClick={() => shop.add(p.s)}>Add</button>
              </div>
            ))}
          </div>
        ))}
        {busy && <p className="pk-typing" aria-label="Pookie is typing"><i /><i /><i /></p>}
        <div ref={end} />
      </div>
      <div className={"pk-actions" + (messages.length ? " row" : "")}>
        {ACTIONS.map(([id, label, d]) => (
          <button key={id} disabled={busy} onClick={() => act(id, label)}><Icon d={d} />{label}</button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input ref={input} value={text} maxLength={300} onChange={(e) => setText(e.target.value)}
          placeholder={listening ? "Listening…" : "Ask Pookie anything..."} aria-label="Message" />
        {Recognition && (
          <button type="button" className={"pk-mic" + (listening ? " on" : "")} onClick={listen} aria-label="Speak">
            <Icon d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4" />
          </button>
        )}
        <button type="submit" className="pk-send" disabled={busy} aria-label="Send">
          <Icon d="M21 3L3 10l7 3 3 7zM10 13l11-10" />
        </button>
      </form>
    </section>
  );
}
