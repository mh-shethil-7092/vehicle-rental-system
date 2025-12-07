import { pool } from "../config/db";
// import { Booking } from "../models/booking.models";
import { Booking } from "../models/booking.model";

import { getVehicleById, updateVehicle } from "./vehicles.service";

/**
 * Utility to compute days between dates (inclusive)
 */
const daysBetween = (startISO: string, endISO: string) => {
  const s = new Date(startISO);
  const e = new Date(endISO);
  const ms = e.getTime() - s.getTime();
  const day = 1000 * 60 * 60 * 24;
  const diff = Math.ceil(ms / day) + 1 - 1; // inclusive: if same day -> 0 -> treat as 1? We'll count nights normally
  // We'll compute duration as (end - start)/day + 1
  return Math.floor(ms / day) + 1;
};

export const createBooking = async (
  customer_id: number,
  vehicle_id: number,
  rent_start_date: string,
  rent_end_date: string
) => {
  // validate vehicle exists + availability
  const vehicle = await getVehicleById(vehicle_id);
  if (!vehicle) throw new Error("VEHICLE_NOT_FOUND");
  if (vehicle.availability_status !== "available") throw new Error("VEHICLE_NOT_AVAILABLE");

  // date validation
  const start = new Date(rent_start_date);
  const end = new Date(rent_end_date);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) throw new Error("INVALID_DATE");
  if (end < start) throw new Error("END_BEFORE_START");

  const days = daysBetween(rent_start_date, rent_end_date);
  if (days <= 0) throw new Error("INVALID_DURATION");

  const total_price = vehicle.daily_rent_price * days;

  const q = `INSERT INTO bookings (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status)
             VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`;
  const values = [customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, "active"];
  const { rows } = await pool.query(q, values);

  // Update vehicle status to booked
  await updateVehicle(vehicle_id, { availability_status: "booked" });

  return rows[0] as Booking;
};

export const getAllBookings = async () => {
  const { rows } = await pool.query(`SELECT * FROM bookings ORDER BY id DESC`);
  return rows as Booking[];
};

export const getBookingsByUser = async (userId: number) => {
  const { rows } = await pool.query(`SELECT * FROM bookings WHERE customer_id = $1 ORDER BY id DESC`, [userId]);
  return rows as Booking[];
};

export const markReturned = async (bookingId: number) => {
  // find booking
  const bRes = await pool.query(`SELECT * FROM bookings WHERE id = $1`, [bookingId]);
  if (bRes.rowCount === 0) throw new Error("BOOKING_NOT_FOUND");
  const booking = bRes.rows[0] as Booking;
  // update booking
  const q = `UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *`;
  const { rows } = await pool.query(q, ["returned", bookingId]);
  // update vehicle status
  await updateVehicle(booking.vehicle_id, { availability_status: "available" });
  return rows[0] as Booking;
};

export const cancelBooking = async (bookingId: number, userId: number, isAdmin: boolean) => {
  // allow cancel only if user is owner or admin and before start date
  const bRes = await pool.query(`SELECT * FROM bookings WHERE id = $1`, [bookingId]);
  if (bRes.rowCount === 0) throw new Error("BOOKING_NOT_FOUND");
  const booking = bRes.rows[0] as Booking;

  if (!isAdmin && booking.customer_id !== userId) throw new Error("FORBIDDEN");

  const now = new Date();
  const start = new Date(booking.rent_start_date);
  if (now >= start) throw new Error("CANNOT_CANCEL_AFTER_START");

  await pool.query(`UPDATE bookings SET status = $1 WHERE id = $2`, ["cancelled", bookingId]);
  // free vehicle
  await updateVehicle(booking.vehicle_id, { availability_status: "available" });
  return true;
};
