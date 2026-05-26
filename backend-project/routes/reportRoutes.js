// routes/reportRoutes.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { getMonthlyPayrollReport, getAvailableReportMonths } = require("../controllers/reportController");

router.get("/payroll", authMiddleware, getMonthlyPayrollReport);
router.get("/available-months", authMiddleware, getAvailableReportMonths);

module.exports = router;