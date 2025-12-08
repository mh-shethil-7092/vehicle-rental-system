// import { Router } from "express";
// import {
//   addVehicle,
//   listVehicles,
//   getVehicle,
//   editVehicle,
//   removeVehicle,
// } from "../controllers/vehicles.controller";
// // import { authenticateToken, isAdmin } from "../middleware/auth.middleware";
// import { authenticateToken, isAdmin } from "../middlewares/auth.middleware";

// const router = Router();

// router.get("/", listVehicles); // public
// router.get("/:vehicleId", getVehicle); // public
// router.post("/", authenticateToken, isAdmin, addVehicle); // admin only
// router.put("/:vehicleId", authenticateToken, isAdmin, editVehicle); // admin only
// router.delete("/:vehicleId", authenticateToken, isAdmin, removeVehicle); // admin only

// export default router;
import { Router } from "express";
import {
  addVehicle,
  listVehicles,
  getVehicle,
  editVehicle,
  removeVehicle,
} from "../controllers/vehicles.controller";

import { authenticateToken, isAdmin } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", listVehicles); // public
router.get("/:vehicleId", getVehicle); // public
router.post("/", authenticateToken, isAdmin, addVehicle); // admin only
router.put("/:vehicleId", authenticateToken, isAdmin, editVehicle); // admin only
router.delete("/:vehicleId", authenticateToken, isAdmin, removeVehicle); // admin only

export default router;
// vehicles.routes.ts
