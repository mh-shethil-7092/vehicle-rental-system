import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { pool } from "./config/db";  // import pool correctly

const PORT = process.env.PORT || 5000;

// 🔥 Test DB when server starts
async function startServer() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("🟢 Neon PostgreSQL Connected");
    console.log("   Current Time:", result.rows[0].now);
  } catch (err) {
    console.error("🔴 Neon PostgreSQL Connection Failed:", err);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

startServer();
