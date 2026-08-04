const express = require("express");

const router = express.Router();

const { getAdminDashboard, getStudentDashboard } = require("../controllers/dashboard.controller");

const protect = require("../middleware/auth.middleware");

const authorize = require("../middleware/authorize");

// Admin Dashboard

router.get("/admin", protect, authorize("admin"), getAdminDashboard);

// Student Dashboard

router.get( "/student", protect, authorize("student"), getStudentDashboard);

module.exports = router;