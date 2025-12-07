import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import vehicleRoutes from "./routes/vehicles.routes";
import userRoutes from "./routes/users.routes";
import bookingRoutes from "./routes/bookings.routes";

const app = express();

app.get("/", (req, res) => {
  res.send("Vehicle Rental API Running ✔");
});

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/vehicles", vehicleRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/bookings", bookingRoutes);

export default app;
