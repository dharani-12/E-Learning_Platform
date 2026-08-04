const express = require('express');

const router = express.Router();

const {

    enrollCourse,

    getMyCourses,

    cancelEnrollment,

    checkEnrollment,

    getAllEnrollments,

    getEnrollmentById,

    updateEnrollmentStatus,

} = require("../controllers/enroll.controller");

const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/authorize');

router.post("/", protect, authorize("student"), enrollCourse);

router.get("/my-courses", protect, authorize("student"), getMyCourses);

router.get(
    "/check/:courseId",
    protect,
    authorize("student"),
    checkEnrollment
);

router.get(

    "/",

    protect,

    authorize("admin"),

    getAllEnrollments

);


router.get(

    "/:id",

    protect,

    authorize("admin"),

    getEnrollmentById

);


router.patch(

    "/:id/status",

    protect,

    authorize("admin"),

    updateEnrollmentStatus

);

router.put("/:id/cancel", protect, authorize("student"), cancelEnrollment);


module.exports = router;