import dns from "node:dns";
import { MongoClient } from "mongodb";

// Use public DNS servers, because the default lookup was refused
dns.setServers(["8.8.8.8", "1.1.1.1"]);

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing");
export const client = new MongoClient(process.env.MONGODB_URI);
export const db = client.db("koppit");
