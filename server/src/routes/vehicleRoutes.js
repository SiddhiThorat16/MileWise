// E:\Frigga Cloud Company\MileWise\server\src\routes\vehicleRoutes.js


const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");

// Protect all vehicle routes
router.use(protect);

// Add vehicle
router.post("/", addVehicle);

// Get all vehicles
router.get("/", getVehicles);

// Get vehicle by ID
router.get("/:id", getVehicleById);

// Update vehicle
router.put("/:id", updateVehicle);

// Delete vehicle
router.delete("/:id", deleteVehicle);

module.exports = router;
