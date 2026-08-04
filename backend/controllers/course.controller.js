const Course =  require('../models/Course');

const getCourses = async (req, res) => {
    try {

        const courses = await Course.find().populate('instructor', 'name email phone ')

        return res.status(200).json({
            success: true,
            count: courses.length,
            data: courses
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getCourseById = async (req, res) => {
    try {

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            });
        }

        res.status(200).json({
            success: true,
            data: course
        });

    } catch (error) {

        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID format."
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const createCourse = async (req, res) => {
    try {

        const { title, category, duration, instructor, level, price, description, image, status } = req.body;
//         console.log("Entire Body:", req.body);

// console.log("Price:", req.body.price);

        const course = await Course.create({
            title,
            category,
            description,
            duration,
            level,
            price,
            image,
            instructor,
            status
        });

        await course.populate('instructor', 'name email');

        return res.status(201).json({
            success: true,
            message: "Course created successfully.",
            data: course
        });

    } catch (error) {

        // Handle schema validation failures
        if (error.name === 'ValidationError') {

            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ success: false, message: messages.join(', ') });
        }

        // Handle duplicate fields
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: "Duplicate field value entered." });
        }
        return res.status(500).json({ success: false, message: "Server Error." });

    }
};

const updateCourse = async (req, res) => {
    try {

        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course updated successfully.",
            data: course
        });

    } catch (error) {

        if (error.name === 'CastError') {
            return res.status(400).json({ success: false, message: "Invalid course ID format." });
        }
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ success: false, message: messages.join(', ') });
        }
        return res.status(500).json({ success: false, message: "Server Error." });

    }
};

const deleteCourse = async (req, res) => {
    try {

        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Course deleted successfully."
        });

    } catch (error) {

        if (error.name === 'CastError') {
            return res.status(400).json({ success: false, message: "Invalid course ID format." });
        }
        return res.status(500).json({ success: false, message: "Server Error." });

    }
};

module.exports = {createCourse, getCourses, getCourseById, updateCourse, deleteCourse};

