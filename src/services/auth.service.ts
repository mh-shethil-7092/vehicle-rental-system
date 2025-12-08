// src/services/auth.service.ts

import { pool } from "../config/db";
import bcrypt from "bcrypt";

// Hash password
export const hashPassword = async (password: string) => {
  return bcrypt.hash(password, 10);
};

// Compare passwords
export const comparePassword = async (password: string, hashed: string) => {
  return bcrypt.compare(password, hashed);
}
// Find user by email
export const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );
  return result.rows[0];
};

// ⛔ YOUR BUG WAS HERE
// createUser() was not accepting role argument
// or was forcing "customer"

// ✅ FIXED createUser() → Now accepts role
export const createUser = async (
  name: string,
  email: string,
  hashedPassword: string,
  phone: string,
  role: string   // ← now role is received
) => {
  const result = await pool.query(
    `
    INSERT INTO users (name, email, hashed_password, phone, role)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, name, email, phone, role
  `,
    [name, email, hashedPassword, phone, role] // ← role finally inserted
  );

  return result.rows[0];
};
export const findUserById = async (id: number) => {
  const result = await pool.query(
    `SELECT id, name, email, phone, role, hashed_password 
     FROM users WHERE id = $1`,
    [id]
  );

  return result.rows[0];
};
