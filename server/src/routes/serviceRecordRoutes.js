// E:\Frigga Cloud Company\MileWise\server\src\routes\serviceRecordRoutes.js


const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validationMiddleware");

const {
  serviceRecordValidation,
  mongoIdValidation,
  vehicleIdValidation,
} = require("../middleware/validators");

const {
  addServiceRecord,
  getServiceRecords,
  getServiceRecordById,
  updateServiceRecord,
  deleteServiceRecord,
} = require("../controllers/serviceRecordController");

router.use(protect);

router.post(
  "/vehicle/:vehicleId",
  vehicleIdValidation,
  serviceRecordValidation,
  validateRequest,
  addServiceRecord
);

router.get(
  "/vehicle/:vehicleId",
  vehicleIdValidation,
  validateRequest,
  getServiceRecords
);

router.get("/:id", mongoIdValidation, validateRequest, getServiceRecordById);

router.put(
  "/:id",
  mongoIdValidation,
  serviceRecordValidation,
  validateRequest,
  updateServiceRecord
);

router.delete("/:id", mongoIdValidation, validateRequest, deleteServiceRecord);

module.exports = router;
