import { Request, Response } from "express";
import {
  createBooking,
  getAllBookings,
  getBookingsByUser,
  markReturned,
  cancelBooking,
} from "../services/bookings.service";

export const createNewBooking = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { vehicle_id, rent_start_date, rent_end_date } = req.body;
    if (!vehicle_id || !rent_start_date || !rent_end_date) {
      return res.status(400).json({ message: "vehicle_id, rent_start_date and rent_end_date required" });
    }
    const booking = await createBooking(user.id, Number(vehicle_id), rent_start_date, rent_end_date);
    return res.status(201).json(booking);
  } catch (err: any) {
    console.error(err);
    if (err.message === "VEHICLE_NOT_FOUND") return res.status(404).json({ message: "Vehicle not found" });
    if (err.message === "VEHICLE_NOT_AVAILABLE") return res.status(400).json({ message: "Vehicle not available" });
    if (err.message === "END_BEFORE_START") return res.status(400).json({ message: "end date must be after start date" });
    if (err.message === "INVALID_DATE" || err.message === "INVALID_DURATION") return res.status(400).json({ message: "Invalid date" });
    return res.status(500).json({ message: "Server error" });
  }
};

export const listBookings = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    if (user.role === "admin") {
      const bookings = await getAllBookings();
      return res.json(bookings);
    } else {
      const bookings = await getBookingsByUser(user.id);
      return res.json(bookings);
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const returnBooking = async (req: Request, res: Response) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const booking = await markReturned(bookingId);
    return res.json(booking);
  } catch (err: any) {
    console.error(err);
    if (err.message === "BOOKING_NOT_FOUND") return res.status(404).json({ message: "Booking not found" });
    return res.status(500).json({ message: "Server error" });
  }
};

export const cancelUserBooking = async (req: Request, res: Response) => {
  try {
    const bookingId = Number(req.params.bookingId);
    const user = (req as any).user;
    const success = await cancelBooking(bookingId, user.id, user.role === "admin");
    return res.json({ message: "Booking cancelled" });
  } catch (err: any) {
    console.error(err);
    if (err.message === "BOOKING_NOT_FOUND") return res.status(404).json({ message: "Booking not found" });
    if (err.message === "FORBIDDEN") return res.status(403).json({ message: "Forbidden" });
    if (err.message === "CANNOT_CANCEL_AFTER_START") return res.status(400).json({ message: "Cannot cancel after start date" });
    return res.status(500).json({ message: "Server error" });
  }
};
