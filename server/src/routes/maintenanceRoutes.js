
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  getMaintenanceOverview,
} = require("../controllers/maintenanceController");

router.use(protect);

router.get("/", getMaintenanceOverview);

module.exports = router;
