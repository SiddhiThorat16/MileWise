
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validationMiddleware");

const {
  vehicleValidation,
  mongoIdValidation,
} = require("../middleware/validators");

const {
  addVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");

router.use(protect);

router.post("/", vehicleValidation, validateRequest, addVehicle);

router.get("/", getVehicles);

router.get("/:id", mongoIdValidation, validateRequest, getVehicleById);

router.put(
  "/:id",
  mongoIdValidation,
  vehicleValidation,
  validateRequest,
  updateVehicle
);

router.delete("/:id", mongoIdValidation, validateRequest, deleteVehicle);

module.exports = router;
