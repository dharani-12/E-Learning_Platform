const express = require("express");

const router = express.Router();

const { getInstructors } = require("../controllers/auth.controller");

const { 
    getProfile, updateProfile, getAllUsers, getUserById, updateUser, toggleUserStatus,
} = require("../controllers/user.controller");

const protect = require("../middleware/auth.middleware");

const authorize = require('../middleware/authorize');

router.get("/instructors", getInstructors);

router.get("/profile", protect, getProfile);

router.put("/profile", protect, updateProfile);



router.get("/", protect, authorize("admin"), getAllUsers);

router.put("/:id", protect, authorize("admin"), updateUser);

router.patch("/:id/status", protect, authorize("admin"), toggleUserStatus);

module.exports = router;