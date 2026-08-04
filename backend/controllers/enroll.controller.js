const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

const enrollCourse = async (req, res) => {
    try {

        const { courseId } = req.body;

        const courseExists = await Course.findById(courseId);

        if (!courseExists) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            });
        }

        const existingEnrollment = await Enrollment.findOne({
            studentId: req.user._id,
            courseId
        });

        if (existingEnrollment && existingEnrollment.status === "Active") {

            return res.status(400).json({
                success: false,
                message: "You are already enrolled in this course."
            });
        };

        if (existingEnrollment && existingEnrollment.status === "Cancelled") {

            existingEnrollment.status = "Active";

            existingEnrollment.enrolledDate = Date.now();
            
            await existingEnrollment.save();

            return res.status(200).json({
                success: true,
                message: "Enrollment re-activated successfully.",
                data: existingEnrollment
            });
        };

        const enrollment = await Enrollment.create({
            studentId: req.user._id,
            courseId
        });

        res.status(201).json({
            success: true,
            message: "Enrollment successful.",
            data: enrollment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getMyCourses = async (req, res) => {
    try {

        const enrollments = await Enrollment.find({
            studentId: req.user._id,
            status: "Active"
        }).populate({

            path: 'courseId',
            select: 'title category duration level price description image',
            populate: {
                path: 'instructor',
                select: 'name email' 
            }
        });

        res.status(200).json({
            success: true,
            count: enrollments.length,
            data: enrollments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const cancelEnrollment = async (req, res) => {
    try {

        const enrollment = await Enrollment.findOneAndUpdate(
            {
                _id: req.params.id,
                studentId: req.user._id
            },
            {
                status: "Cancelled"
            },
            {
                new: true
            }
        );

        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: "Enrollment not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Enrollment cancelled successfully.",
            data: enrollment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const checkEnrollment = async (req, res) => {

    try {

        const enrollment = await Enrollment.findOne({
            studentId: req.user._id,
            courseId: req.params.courseId,
            status: "Active"
        });

        res.status(200).json({
            success: true,
            enrolled: !!enrollment,
            data: enrollment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getAllEnrollments = async (req, res) => {

    try {

        let {

            page = 1,

            limit = 10,

            search = "",

            status,

            course,

        } = req.query;

        page = Number(page);

        limit = Number(limit);

        const filter = {};

        if (status && status !== "all") {

            filter.status = status;

        }

        if (course && course !== "all") {

            filter.courseId = course;

        }

        let query = Enrollment.find(filter)

            .populate({

                path: "studentId",

                select: "name email"

            })

            .populate({

                path: "courseId",

                select: "title category"

            });

        if (search) {

            query = query.populate({

                path: "studentId",

                match: {

                    $or: [

                        {

                            name: {

                                $regex: search,

                                $options: "i"

                            }

                        },

                        {

                            email: {

                                $regex: search,

                                $options: "i"

                            }

                        }

                    ]

                }

            });

        }

        const enrollments = await query

            .sort({

                createdAt: -1

            })

            .skip((page - 1) * limit)

            .limit(limit);

        const filteredEnrollments = enrollments.filter(

            enrollment => enrollment.studentId

        );

        const totalEnrollments = await Enrollment.countDocuments(filter);

        res.status(200).json({

            success: true,

            data: filteredEnrollments,

            pagination: {

                currentPage: page,

                totalPages: Math.ceil(totalEnrollments / limit),

                totalEnrollments,

                limit,

            }

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getEnrollmentById = async (req, res) => {

    try {

        const enrollment = await Enrollment.findById(req.params.id)

            .populate({

                path: "studentId",

                select: "name email phone"

            })

            .populate({

                path: "courseId",

                select: "title category level duration"

            });

        if (!enrollment) {

            return res.status(404).json({

                success: false,

                message: "Enrollment not found."

            });

        }

        res.status(200).json({

            success: true,

            data: enrollment

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const updateEnrollmentStatus = async (req, res) => {

    try {

        const { status } = req.body;

        const allowedStatus = [

            "Active",

            "Completed",

            "Cancelled"

        ];

        if (!allowedStatus.includes(status)) {

            return res.status(400).json({

                success: false,

                message: "Invalid status."

            });

        }

        const enrollment = await Enrollment.findById(req.params.id);

        if (!enrollment) {

            return res.status(404).json({

                success: false,

                message: "Enrollment not found."

            });

        }

        enrollment.status = status;

        await enrollment.save();

        res.status(200).json({

            success: true,

            message: "Enrollment updated successfully.",

            data: enrollment

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


module.exports = {
    enrollCourse, 
    getMyCourses, 
    cancelEnrollment, 
    checkEnrollment, 
    getAllEnrollments, 
    getEnrollmentById, 
    updateEnrollmentStatus
};