const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  getExpenseSummary,
} = require("../controllers/expenseController");

router.get("/", protect, getExpenseSummary);

module.exports = router;