// E:\Frigga Cloud Company\MileWise\server\src\routes\serviceRecordRoutes.js


const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addServiceRecord,
  getServiceRecords,
  getServiceRecordById,
  updateServiceRecord,
  deleteServiceRecord,
} = require("../controllers/serviceRecordController");

router.use(protect);

router.post("/vehicle/:vehicleId", addServiceRecord);
router.get("/vehicle/:vehicleId", getServiceRecords);
router.get("/:id", getServiceRecordById);
router.put("/:id", updateServiceRecord);
router.delete("/:id", deleteServiceRecord);

module.exports = router;
