const API = "https://generativelanguage.googleapis.com/v1beta/models/";
const CATEGORIES = ["room", "desk", "carry", "tech", "wear"];

const gemini = async (path, body) => {
  const r = await fetch(API + path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
};

const describe = (p) => `${p.name}. Category: ${p.category}. ₹${p.price}. ${p.description ?? ""}`;
const budgetOf = (text) =>
  Number(text.match(/(?:under|below|within|less than|₹|rs\.?)\s*₹?\s*(\d{2,6})/i)?.[1]) || Infinity;

const SYNONYMS = {
  footwear: ["sneaker", "sock", "shoe"],
  shoes: ["sneaker", "sock", "shoe"],
  shoe: ["sneaker", "sock", "shoe"],
  light: ["lamp", "glow", "disco"],
  lighting: ["lamp", "glow", "disco"],
  bag: ["tote", "sling", "carry"],
  music: ["headphone", "speaker"],
  audio: ["headphone", "speaker"],
  plant: ["planter", "smiley"],
  drink: ["mug", "bottle"],
  cup: ["mug"],
};

// Smarter fallback used only if there is no key or the AI service fails
const keywordSearch = (question, list) => {
  const q = question.toLowerCase();
  if (/^(hi|hey|hello|heyy|yo|sup)\b/.test(q)) {
    return {
      answer: "Hey bestie! Ready to find something cute? Tell me a vibe, category, or budget!",
      slugs: [],
      mode: "search",
    };
  }
  const rawWords = q.match(/[a-z]{3,}/g) ?? [];
  const words = rawWords.flatMap((w) => [w, w.replace(/s$/, ""), ...(SYNONYMS[w] ?? [])]);
  const max = budgetOf(question);
  const scored = list
    .filter((p) => p.price <= max)
    .map((p) => {
      const text = describe(p).toLowerCase();
      const score =
        words.reduce((s, w) => s + (text.includes(w) ? 1 : 0), 0) +
        (words.includes(p.category) ? 3 : 0);
      return { p, score };
    })
    .sort((a, b) => b.score - a.score);

  const hits = scored.filter((s) => s.score > 0);
  const vague = !hits.length && (max < Infinity || /gift|suggest|recommend|popular/i.test(question));
  const picks = (vague ? scored : hits).slice(0, 3).map((s) => s.p);
  const answer = picks.length
    ? `Here ${picks.length === 1 ? "is a pick" : "are some picks"} for you.`
    : `Tell me a category (${CATEGORIES.join(", ")}) or a budget, like "desk under ₹700".`;
  return { answer, slugs: picks.map((p) => p._id), mode: "search" };
};

export default (products) => async (req, res) => {
  const question = String(req.body?.question ?? "").trim().slice(0, 300);
  if (!question) return res.status(400).json({ message: "Ask a question" });

  const history = (Array.isArray(req.body?.history) ? req.body.history : [])
    .slice(-6)
    .map((m) => ({
      role: m?.from === "bot" ? "model" : "user",
      parts: [{ text: String(m?.text ?? "").slice(0, 300) }],
    }));

  const list = await products.find().toArray();
  if (!process.env.GEMINI_API_KEY) return res.json(keywordSearch(question, list));

  try {
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const catalog = list.map((p) => ({
      id: p._id,
      name: p.name,
      category: p.category,
      price: p.price,
      desc: p.description ?? "",
    }));

    const data = await gemini(`${model}:generateContent`, {
      systemInstruction: {
        parts: [
          {
            text:
              "You are Pookie, KOPPIT's cute, playful, Gen-Z shopping bestie. Reply in under 55 words, in plain text that sounds natural and friendly. " +
              "If the user just says hi/hello, greet them warmly and return an empty slugs array. " +
              "Recommend ONLY from CATALOG. Never invent products, prices, discounts, or policies. " +
              "Understand everyday terms (e.g., footwear = sneakers/socks, lighting = lamps, bags = tote/sling). " +
              "Free shipping from ₹999, otherwise ₹49. Cash on Delivery only. " +
              'Return strict JSON: {"answer": string, "slugs": string[] of up to 3 recommended product ids}. ' +
              `CATALOG: ${JSON.stringify(catalog)}`,
          },
        ],
      },
      contents: [...history, { role: "user", parts: [{ text: question }] }],
      generationConfig: { responseMimeType: "application/json" },
    });

    const raw = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "{}";
    const out = JSON.parse(raw);
    const slugs = (Array.isArray(out.slugs) ? out.slugs : [])
      .filter((s) => list.some((p) => p._id === s))
      .slice(0, 3);

    res.json({ answer: String(out.answer || "Here are my faves!"), slugs, mode: "ai" });
  } catch (error) {
    console.error("Pookie AI error:", error.message);
    res.json(keywordSearch(question, list));
  }
};