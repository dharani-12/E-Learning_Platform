const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const getAdminDashboard = async (req, res) => {

    try {

        const totalStudents = await User.countDocuments({
            role: "student"
        });

        const totalInstructors = await User.countDocuments({
            role: "instructor",
        });

        const totalCourses = await Course.countDocuments();

        const totalEnrollments = await Enrollment.countDocuments({
            status: "Active"
        });

        const recentCourses = await Course
            .find()
            .sort({ createdAt: -1 })
            .limit(5);

        const recentStudents = await User
            .find({ role: "student" })
            .sort({ createdAt: -1 })
            .limit(5)
            .select("-password");

        const recentEnrollments = await Enrollment.find({
            status: "Active",
        })
            .populate({
                path: "studentId",
                select: "name email",
            })
            .populate({
                path: "courseId",
                select: "title category",
            })
            .sort({ createdAt: -1 })
            .limit(5);

        res.status(200).json({

            success: true,

            data: {

                statistics: {

                    students: totalStudents,

                    instructors: totalInstructors,

                    courses: totalCourses,

                    enrollments: totalEnrollments,

                },

                recentCourses,

                recentEnrollments,

                recentStudents

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getStudentDashboard = async (req, res) => {

    try {

        const user = await User
            .findById(req.user._id)
            .select("-password");

        const enrollments = await Enrollment
            .find({
                studentId: req.user._id,
                status: "Active"
            })
            .populate({
                
                path: 'courseId',
                select: 'title category duration level price description image',
                populate: {
                    path: 'instructor',
                    select: 'name email'
                }
            });

        res.status(200).json({

            success: true,

            data: {

                profile: user,

                totalEnrollments: enrollments.length,

                myCourses: enrollments

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {getAdminDashboard, getStudentDashboard};