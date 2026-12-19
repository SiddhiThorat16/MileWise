
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { getMaintenance } = require("../controllers/maintenanceController");

router.get("/", protect, getMaintenance);

module.exports = router;
