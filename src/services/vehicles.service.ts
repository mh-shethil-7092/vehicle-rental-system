import { pool } from "../config/db";
// import { Vehicle } from "../models/vehicle.models";
import { Vehicle } from "../models/vehicle.model";


export const createVehicle = async (vehicle: Partial<Vehicle>) => {
  const q = `INSERT INTO vehicles (vehicle_name, type, registration_number, daily_rent_price, availability_status)
             VALUES ($1,$2,$3,$4,$5) RETURNING *`;
  const values = [
    vehicle.vehicle_name,
    vehicle.type,
    vehicle.registration_number,
    vehicle.daily_rent_price,
    vehicle.availability_status || "available",
  ];
  const { rows } = await pool.query(q, values);
  return rows[0] as Vehicle;
};

export const getAllVehicles = async () => {
  const { rows } = await pool.query(`SELECT * FROM vehicles ORDER BY id DESC`);
  return rows as Vehicle[];
};

export const getVehicleById = async (id: number) => {
  const { rows, rowCount } = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [id]);
  if (rowCount === 0) return null;
  return rows[0] as Vehicle;
};

export const updateVehicle = async (id: number, updates: Partial<Vehicle>) => {
  // Build full update query simply
  const q = `UPDATE vehicles SET vehicle_name = COALESCE($1, vehicle_name),
                                  type = COALESCE($2, type),
                                  registration_number = COALESCE($3, registration_number),
                                  daily_rent_price = COALESCE($4, daily_rent_price),
                                  availability_status = COALESCE($5, availability_status)
             WHERE id = $6 RETURNING *`;
  const values = [
    updates.vehicle_name,
    updates.type,
    updates.registration_number,
    updates.daily_rent_price,
    updates.availability_status,
    id,
  ];
  const { rows } = await pool.query(q, values);
  return rows[0] as Vehicle;
};

export const deleteVehicle = async (id: number) => {
  const q = `DELETE FROM vehicles WHERE id = $1 RETURNING *`;
  const { rows, rowCount } = await pool.query(q, [id]);
  if (rowCount === 0) return null;
  return rows[0] as Vehicle;
};
