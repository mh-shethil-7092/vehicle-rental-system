import { Request, Response } from "express";
import {
  createVehicle,
  getAllVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
} from "../services/vehicles.service";

export const addVehicle = async (req: Request, res: Response) => {
  try {
    const { vehicle_name, type, registration_number, daily_rent_price } = req.body;
    if (!vehicle_name || !type || !registration_number || !daily_rent_price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const v = await createVehicle({ vehicle_name, type, registration_number, daily_rent_price });
    return res.status(201).json(v);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const listVehicles = async (req: Request, res: Response) => {
  try {
    const vehicles = await getAllVehicles();
    return res.json(vehicles);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getVehicle = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.vehicleId);
    const vehicle = await getVehicleById(id);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
    return res.json(vehicle);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const editVehicle = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.vehicleId);
    const updates = req.body;
    const updated = await updateVehicle(id, updates);
    if (!updated) return res.status(404).json({ message: "Vehicle not found" });
    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const removeVehicle = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.vehicleId);
    const deleted = await deleteVehicle(id);
    if (!deleted) return res.status(404).json({ message: "Vehicle not found" });
    return res.json({ message: "Vehicle deleted", vehicle: deleted });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

