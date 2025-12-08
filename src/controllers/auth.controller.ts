// src/controllers/auth.controller.ts

import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import {
  createUser,
  findUserByEmail,
  hashPassword,
  comparePassword,
} from "../services/auth.service";

const JWT_SECRET = process.env.JWT_SECRET || "secret";

/**
 * USER SIGNUP
 */
export const signup = async (req: Request, res: Response) => {
  try {
    // 🔥 Now reading role from request body
    const { name, email, password, phone, role } = req.body;

    // Check if email already exists
    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash the password
    const hashedPassword = await hashPassword(password);

    // 🔥 Pass role to createUser()
    const user = await createUser(
      name,
      email,
      hashedPassword,
      phone,
      role || "customer" // fallback if missing
    );

    return res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Server error during signup" });
  }
};

/**
 * USER SIGNIN
 */
export const signin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await comparePassword(password, user.hashed_password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    // Create JWT token
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role, // 🔥 Role stored inside token
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Signin error:", err);
    return res.status(500).json({ message: "Server error during signin" });
  }
};
