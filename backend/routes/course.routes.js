const express = require('express');

const router = express.Router();

const {
    createCourse, getCourses, getCourseById, updateCourse, deleteCourse

} = require('../controllers/course.controller');

const protect = require('../middleware/auth.middleware');

const authorized = require('../middleware/authorize');

// Public

router.get("/", getCourses);
router.get("/:id", getCourseById);

// Admin

router.post("/", protect, authorized("admin"), createCourse);

router.put("/:id", protect, authorized("admin"), updateCourse);

router.delete("/:id", protect, authorized("admin"), deleteCourse);

module.exports = router;
