// src/config/db.ts
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// 🟢 Do NOT manually connect using pool.connect()
// Neon free-tier auto-scales + sleeps; explicit connections cause disconnects

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
});
