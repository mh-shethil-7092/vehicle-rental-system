import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { findUserById } from "../services/auth.service";

const JWT_SECRET = process.env.JWT_SECRET || "secret";

export const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Missing token" });

  try {
    const payload = jwt.verify(token, JWT_SECRET) as any;
    const user = await findUserById(payload.id);
    if (!user) return res.status(401).json({ message: "Invalid token (user not found)" });
    // attach user to request - cast to any to avoid TS augmentation
    (req as any).user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = (req as any).user;
  if (!user) return res.status(401).json({ message: "Unauthenticated" });
  if (user.role !== "admin") return res.status(403).json({ message: "Forbidden: admin only" });
  next();
};

export const isCustomerOrAdmin = (req: Request, res: Response, next: NextFunction) => {
  const user = (req as any).user;
  if (!user) return res.status(401).json({ message: "Unauthenticated" });
  if (user.role === "customer" || user.role === "admin") return next();
  return res.status(403).json({ message: "Forbidden" });
};
