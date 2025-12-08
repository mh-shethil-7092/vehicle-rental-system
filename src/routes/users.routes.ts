// src/routes/users.routes.ts
import { Router } from "express";
import { listUsers } from "../controllers/users.controller";
import { authenticateToken, isAdmin } from "../middlewares/auth.middleware";

const router = Router();

/**
 * GET /api/v1/users
 * Only admin can access
 */
router.get("/", authenticateToken, isAdmin, listUsers);

export default router;

// users.routes.ts