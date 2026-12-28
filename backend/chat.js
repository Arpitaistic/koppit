const API = "https://generativelanguage.googleapis.com/v1beta/models/";
const CATEGORIES = ["room", "desk", "carry", "tech", "wear"];
let index = { key: "", vectors: [] };

const gemini = async (path, body) => {
  const r = await fetch(API + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
};

const embed = async (texts) => {
  const model = "gemini-embedding-001";
  const data = await gemini(`${model}:batchEmbedContents`, {
    requests: texts.map((text) => ({ model: `models/${model}`, content: { parts: [{ text }] } })),
  });
  return data.embeddings.map((e) => e.values);
};

const cosine = (a, b) => {
  let dot = 0, x = 0, y = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; x += a[i] * a[i]; y += b[i] * b[i]; }
  return dot / Math.sqrt(x * y);
};

const describe = (p) => `${p.name}. Category: ${p.category}. ₹${p.price}. ${p.description ?? ""}`;
const budgetOf = (text) => Number(text.match(/(?:under|below|within|less than|₹|rs\.?)\s*₹?\s*(\d{2,6})/i)?.[1]) || Infinity;

// Used when there is no key, or the AI service fails
const keywordSearch = (question, list) => {
  const words = question.toLowerCase().match(/[a-z]{3,}/g) ?? [];
  const max = budgetOf(question);
  const scored = list.filter((p) => p.price <= max).map((p) => {
    const text = describe(p).toLowerCase();
    const score = words.reduce((s, w) => s + (text.includes(w.replace(/s$/, "")) ? 1 : 0), 0) +
      (words.includes(p.category) ? 3 : 0);
    return { p, score };
  }).sort((a, b) => b.score - a.score);
  const hits = scored.filter((s) => s.score > 0);
  const vague = !hits.length && (max < Infinity || /gift|suggest|recommend|popular/i.test(question));
  const picks = (vague ? scored : hits).slice(0, 3).map((s) => s.p);
  const answer = picks.length
    ? `Here ${picks.length === 1 ? "is a pick" : "are some picks"} for you.`
    : `Tell me a category (${CATEGORIES.join(", ")}) or a budget, like “desk under ₹700”.`;
  return { answer, slugs: picks.map((p) => p._id), mode: "search" };
};

export default (products) => async (req, res) => {
  const question = String(req.body?.question ?? "").trim().slice(0, 300);
  if (!question) return res.status(400).json({ message: "Ask a question" });
  const history = (Array.isArray(req.body?.history) ? req.body.history : []).slice(-6)
    .map((m) => ({ role: m?.from === "bot" ? "model" : "user", parts: [{ text: String(m?.text ?? "").slice(0, 300) }] }));
  const list = await products.find().toArray();
  if (!process.env.GEMINI_API_KEY) return res.json(keywordSearch(question, list));

  try {
    // RAG: retrieve the closest products, then let the model answer from them
    const key = list.map(describe).join("|");
    if (index.key !== key) index = { key, vectors: await embed(list.map(describe)) };
    const asked = [...history.filter((m) => m.role === "user").slice(-2).map((m) => m.parts[0].text), question].join(". ");
    const [query] = await embed([asked]);
    const found = list.map((p, i) => ({ p, score: cosine(query, index.vectors[i]) }))
      .filter((s) => s.p.price <= budgetOf(question))
      .sort((a, b) => b.score - a.score).slice(0, 6).map((s) => s.p);

    const data = await gemini(`${process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"}:generateContent`, {
      systemInstruction: { parts: [{ text:
        "You are Pookie, KOPPIT's cute, playful, Gen-Z shopping bestie. Reply in under 60 words, in plain text that sounds natural aloud. " +
        "Recommend only from PRODUCTS. Never invent products, prices, discounts or policies. " +
        "Shipping is free from ₹999, otherwise ₹49. " +
        'Return JSON: {"answer": string, "slugs": string[] of up to 3 recommended product ids}. ' +
        `PRODUCTS: ${JSON.stringify(found.map((p) => ({ id: p._id, info: describe(p) })))}` }] },
      contents: [...history, { role: "user", parts: [{ text: question }] }],
      generationConfig: { responseMimeType: "application/json" },
    });
    const out = JSON.parse(data.candidates[0].content.parts.map((p) => p.text ?? "").join(""));
    const slugs = (out.slugs ?? []).filter((s) => found.some((p) => p._id === s)).slice(0, 3);
    res.json({ answer: String(out.answer), slugs, mode: "ai" });
  } catch (error) {
    console.error(error.message);
    res.json(keywordSearch(question, list));
  }
};
