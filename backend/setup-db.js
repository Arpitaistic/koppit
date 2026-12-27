import { readFile } from "node:fs/promises";
import { db, client } from "./db.js";

const load = async (file) => JSON.parse(await readFile(new URL(`../database/${file}`, import.meta.url), "utf8"));

for (const { collection, key, unique } of await load("indexes.json"))
  await db.collection(collection).createIndex(key, { unique });

// Fills in whatever is missing and keeps anything you have edited in Atlas
for (const { _id, ...product } of await load("products.json")) {
  const missing = Object.fromEntries(
    Object.entries(product).map(([field, value]) => [field, { $ifNull: [`$${field}`, { $literal: value }] }]));
  await db.collection("products").updateOne({ _id }, [{ $set: missing }], { upsert: true });
}

console.log("Database is ready");
await client.close();
