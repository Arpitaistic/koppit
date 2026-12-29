import express from "express";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomBytes, createHmac, timingSafeEqual } from "node:crypto";
import { fileURLToPath } from "node:url";
import { ObjectId } from "mongodb";
import { db, client } from "./db.js";
import chat from "./chat.js";
import { sendOrderEmail } from "./mail.js";

await client.connect();
const users = db.collection("users");
const orders = db.collection("orders");
const products = db.collection("products");

const { JWT_SECRET, PORT = 3000, NODE_ENV } = process.env;
if (!JWT_SECRET) throw new Error("JWT_SECRET is missing");

const app = express();
app.set("trust proxy", 1);
app.use(express.json({ limit: "1mb" }), cookieParser());

const fail = (status, message) => Object.assign(new Error(message), { status });
const cookie = { httpOnly: true, sameSite: "lax", secure: NODE_ENV === "production" };
const PROFILE = ["name", "phone", "address", "city", "state", "pincode", "pic"];
const publicUser = (u) => u && Object.fromEntries(["email", ...PROFILE].map((k) => [k, u[k] ?? ""]));

const signIn = (res, user) => {
  const token = jwt.sign({ id: String(user._id) }, JWT_SECRET, { expiresIn: "7d" });
  res.cookie("session", token, { ...cookie, maxAge: 7 * 864e5 }).json(publicUser(user));
};

const currentUser = async (req) => {
  let id;
  try { ({ id } = jwt.verify(req.cookies.session, JWT_SECRET)); } catch { return null; }
  return ObjectId.isValid(id) ? users.findOne({ _id: new ObjectId(id) }) : null;
};
const needUser = async (req) => (await currentUser(req)) ?? (() => { throw fail(401, "Please log in"); })();

// Slows down password guessing for one email address
const authLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  keyGenerator: (req) => String(req.body?.email).toLowerCase(),
  message: { message: "Too many attempts. Try again in 15 minutes." },
});

app.get("/api/health", (req, res) => res.json({ ok: true }));
const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;
const payKey = RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET ? RAZORPAY_KEY_ID : undefined;
app.get("/api/config", (req, res) => res.json({ razorpayKey: payKey }));
app.get("/api/products", async (req, res) =>
  res.json((await products.find().sort({ position: 1 }).toArray()).map(({ _id, position, ...p }) => ({ slug: _id, ...p }))));

app.post("/api/auth/signup", authLimit, async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email ?? "")) throw fail(400, "Enter your name and a valid email");
  if (typeof password !== "string" || password.length < 8) throw fail(400, "Use at least 8 characters for the password");
  const user = { name: String(name).trim(), email: String(email).toLowerCase(), passwordHash: await bcrypt.hash(password, 12), createdAt: new Date() };
  try {
    await users.insertOne(user);
  } catch (error) {
    if (error.code === 11000) throw fail(409, "That email already has an account");
    throw error;
  }
  signIn(res, user);
});

app.post("/api/auth/login", authLimit, async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = await users.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.passwordHash)))
    throw fail(401, "Email or password is incorrect");
  signIn(res, user);
});

app.get("/api/auth/me", async (req, res) => res.json(publicUser(await currentUser(req))));

app.post("/api/auth/logout", (req, res) => res.clearCookie("session", cookie).json({ ok: true }));

app.post("/api/auth/profile", async (req, res) => {
  const user = await needUser(req);
  const changes = Object.fromEntries(PROFILE.filter((k) => typeof req.body?.[k] === "string").map((k) => [k, req.body[k]]));
  if (Object.keys(changes).length) await users.updateOne({ _id: user._id }, { $set: changes });
  res.json(publicUser({ ...user, ...changes }));
});

const carts = db.collection("carts");

app.get("/api/cart", async (req, res) => {
  const user = await needUser(req);
  const cart = await carts.findOne({ _id: user._id });
  res.json({ items: Object.fromEntries((cart?.items ?? []).map((i) => [i.slug, i.qty])) });
});

app.post("/api/cart", async (req, res) => {
  const user = await needUser(req);
  const entries = Object.entries(req.body?.items ?? {}).slice(0, 100)
    .filter(([, qty]) => Number.isInteger(qty) && qty > 0);
  const known = await products.distinct("_id", { _id: { $in: entries.map(([slug]) => slug) } });
  const items = entries.filter(([slug]) => known.includes(slug)).map(([slug, qty]) => ({ slug, qty }));
  await carts.updateOne({ _id: user._id }, { $set: { items, updatedAt: new Date() } }, { upsert: true });
  res.json({ ok: true });
});

app.get("/api/orders", async (req, res) => {
  const user = await needUser(req);
  const list = await orders.find({ userId: user._id, status: { $ne: "Awaiting payment" } }).sort({ createdAt: -1 }).toArray();
  const methods = { cod: "Cash on delivery", upi: "UPI", card: "Card", netbanking: "Net banking" };
  res.json(list.map(({ ref, total, items, createdAt, customer, status }) => ({
    ref, total,
    info: [createdAt?.toLocaleDateString("en-IN"), methods[customer?.payment], status ?? "Placed", customer?.city].filter(Boolean).join(" · "),
    items: items.map(({ name, qty, size }) => ({ name, qty, size })),
  })));
});

app.post("/api/orders", async (req, res) => {
  const user = await needUser(req);
  const { key, items, customer = {} } = req.body ?? {};
  const valid = typeof key === "string" && Array.isArray(items) && items.length > 0 &&
    items.every((i) => typeof i?.slug === "string" && Number.isInteger(i?.qty) && i.qty >= 1 && i.qty <= 10);
  if (!valid) throw fail(400, "Your bag could not be read");

  // Prices come from the database, never from the browser
  const found = await products.find({ _id: { $in: items.map((i) => i.slug) } }).toArray();
  const bySlug = new Map(found.map((p) => [p._id, p]));
  if (!items.every((i) => bySlug.has(i.slug))) throw fail(400, "A product in your bag is unavailable");
  const lines = items.map(({ slug, qty, size }) => ({ slug, qty, size: String(size ?? "").slice(0, 8), name: bySlug.get(slug).name, price: bySlug.get(slug).price }));
  const subtotal = lines.reduce((sum, i) => sum + i.price * i.qty, 0);
  const total = subtotal + (subtotal < 999 ? 49 : 0);
  const { pic, ...delivery } = customer ?? {};

  // Sending the same bag twice saves only one order
  const ref = "KOP-" + randomBytes(5).toString("hex").toUpperCase();
  const saved = await orders.updateOne(
    { userId: user._id, idemKey: key },
    { $setOnInsert: { ref, items: lines, total, customer: delivery, createdAt: new Date() } },
    { upsert: true });
  // Email only for a new order, so a double click does not send two
  const emailed = saved.upsertedCount
    ? await sendOrderEmail(user, { ref, items: lines, total, delivery: total - subtotal })
    : false;
  res.json({ ok: true, emailed });
});

// Online payments: create a Razorpay order, then confirm its signature
app.post("/api/pay/start", async (req, res) => {
  const user = await needUser(req);
  if (!payKey) throw fail(503, "Online payments are not set up yet");
  const { key, items, customer = {} } = req.body ?? {};
  const valid = typeof key === "string" && Array.isArray(items) && items.length > 0 &&
    items.every((i) => typeof i?.slug === "string" && Number.isInteger(i?.qty) && i.qty >= 1 && i.qty <= 10);
  if (!valid) throw fail(400, "Your bag could not be read");

  const found = await products.find({ _id: { $in: items.map((i) => i.slug) } }).toArray();
  const bySlug = new Map(found.map((p) => [p._id, p]));
  if (!items.every((i) => bySlug.has(i.slug))) throw fail(400, "A product in your bag is unavailable");
  const lines = items.map(({ slug, qty, size }) => ({ slug, qty, size: String(size ?? "").slice(0, 8), name: bySlug.get(slug).name, price: bySlug.get(slug).price }));
  const subtotal = lines.reduce((sum, i) => sum + i.price * i.qty, 0);
  const total = subtotal + (subtotal < 999 ? 49 : 0);

  const reply = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Basic " + Buffer.from(`${payKey}:${RAZORPAY_KEY_SECRET}`).toString("base64") },
    body: JSON.stringify({ amount: total * 100, currency: "INR" }),
  });
  if (!reply.ok) throw fail(502, "The payment service did not respond. Try again.");
  const { id, amount } = await reply.json();
  const { pic, ...delivery } = customer ?? {};
  const ref = "KOP-" + randomBytes(5).toString("hex").toUpperCase();
  await orders.insertOne({ userId: user._id, idemKey: id, rzpOrderId: id, ref, items: lines, total, delivery: total - subtotal, customer: delivery, status: "Awaiting payment", createdAt: new Date() });
  res.json({ id, amount });
});

app.post("/api/pay/verify", async (req, res) => {
  const user = await needUser(req);
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = req.body ?? {};
  if (!payKey || typeof orderId !== "string") throw fail(400, "Payment could not be checked");
  const expected = Buffer.from(createHmac("sha256", RAZORPAY_KEY_SECRET).update(`${orderId}|${paymentId}`).digest("hex"));
  const given = Buffer.from(String(signature));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) throw fail(400, "Payment could not be verified");

  const order = await orders.findOne({ userId: user._id, rzpOrderId: orderId });
  if (!order) throw fail(404, "Order not found");
  const paid = await orders.updateOne({ _id: order._id, status: "Awaiting payment" }, { $set: { status: "Placed", paymentId } });
  if (paid.modifiedCount) await sendOrderEmail(user, order);
  res.json({ status: "Placed" });
});

app.post("/api/pay/qr", async (req, res) => {
  await needUser(req);
  try {
    if (!payKey) return res.json({ qrAvailable: false });
    const amount = Math.round(Number(req.body?.amount || 0) * 100);
    if (!amount) return res.json({ qrAvailable: false });

    const auth = Buffer.from(`${payKey}:${RAZORPAY_KEY_SECRET}`).toString("base64");
    const r = await fetch("https://api.razorpay.com/v1/payments/qr_codes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify({
        type: "upi_qr",
        name: "KOPPIT",
        usage: "single_use",
        fixed_amount: true,
        payment_amount: amount,
        description: "KOPPIT UPI order payment",
        close_by: Math.floor(Date.now() / 1000) + 15 * 60,
      }),
    });

    if (!r.ok) return res.json({ qrAvailable: false });
    const data = await r.json();
    res.json({ qrAvailable: Boolean(data.image_url), imageUrl: data.image_url, id: data.id });
  } catch {
    res.json({ qrAvailable: false });
  }
});

const chatLimit = rateLimit({ windowMs: 60_000, limit: 15, message: { message: "Too many messages. Wait a minute." } });
app.post("/api/chat", chatLimit, chat(products));
app.use("/api", (req, res) => res.status(404).json({ message: "Not available" }));
// Lets you run the whole site locally from one address
app.use(express.static(fileURLToPath(new URL("../frontend/dist", import.meta.url))));

app.use((error, req, res, next) => {
  if (!error.status) console.error(error);
  res.status(error.status ?? 500).json({ message: error.status ? error.message : "Something went wrong" });
});

app.listen(PORT, () => console.log(`KOPPIT running on http://localhost:${PORT}`));