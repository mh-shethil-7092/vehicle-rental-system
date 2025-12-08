// src/controllers/users.controller.ts
import { Request, Response } from "express";
import { getAllUsers } from "../services/users.service";

/**
 * Controller to list all users
 * Only admin can access (role check done via middleware)
 */
export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await getAllUsers();
    return res.json(users); // return users as JSON
  } catch (err) {
    console.error("Error listing users:", err);
    return res.status(500).json({ message: "Server error fetching users" });
  }
};
