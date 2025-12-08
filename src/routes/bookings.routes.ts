import { Router } from "express";
import { createNewBooking, listBookings, returnBooking, cancelUserBooking } from "../controllers/bookings.controller";
// import { authenticateToken, isAdmin, isCustomerOrAdmin } from "../middleware/auth.middleware";
// import { authenticateToken, isAdmin } from "../middlewares/auth.middleware";
import { authenticateToken, isAdmin, isCustomerOrAdmin } from "../middlewares/auth.middleware";
// import { isCustomerOrAdmin, isAdmin, authenticateJWT } from "../middleware/auth.middleware";



const router = Router();

// create booking (customer or admin can create on behalf)
router.post("/", authenticateToken, isCustomerOrAdmin, createNewBooking);

// list bookings (admin sees all; customers see own)
router.get("/", authenticateToken, listBookings);

// cancel booking (customer can cancel own before start; admin can cancel)
router.put("/:bookingId/cancel", authenticateToken, cancelUserBooking);

// mark returned (admin)
router.put("/:bookingId/return", authenticateToken, isAdmin, returnBooking);

export default router;
// bookings.routes.ts
