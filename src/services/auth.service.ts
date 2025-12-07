import bcrypt from "bcrypt";
import { pool } from "../config/db";
// import { User } from "../models/user.models";
import { User } from "../models/user.model";


const SALT_ROUNDS = 10;

export const hashPassword = async (password: string) => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (password: string, hashed: string) => {
  return bcrypt.compare(password, hashed);
};

export const createUser = async (name: string, email: string, hashed_password: string, phone: string) => {
  const q = `INSERT INTO users (name, email, hashed_password, phone)
             VALUES ($1, $2, $3, $4) RETURNING id, name, email, phone, role`;
  const values = [name, email.toLowerCase(), hashed_password, phone];
  const { rows } = await pool.query(q, values);
  return rows[0] as Partial<User>;
};

export const findUserByEmail = async (email: string) => {
  const q = `SELECT * FROM users WHERE email = $1`;
  const { rows, rowCount } = await pool.query(q, [email.toLowerCase()]);
  if (rowCount === 0) return null;
  return rows[0] as User;
};

export const findUserById = async (id: number) => {
  const q = `SELECT id, name, email, phone, role, hashed_password FROM users WHERE id = $1`;
  const { rows, rowCount } = await pool.query(q, [id]);
  if (rowCount === 0) return null;
  return rows[0] as User;
};
