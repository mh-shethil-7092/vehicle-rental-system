
// src/services/users.service.ts
import { pool } from "../config/db"; // your PostgreSQL connection

/**
 * Fetch all users from the database
 * Excludes hashed_password for security
 */
export const getAllUsers = async () => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, phone, role FROM users"
    );
    return result.rows; // returns array of users
  } catch (err) {
    console.error("Error fetching users:", err);
    throw err;
  }
};

// this is users.service.ts