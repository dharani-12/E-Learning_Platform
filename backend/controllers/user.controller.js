const User = require("../models/User");

const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id)
            .select("-password");

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found."

            });

        }

        res.status(200).json({

            success: true,
            data: user

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

const updateProfile = async (req, res) => {

    try {

        const {

            name,

            email,

            phone

        } = req.body;

        const existingUser = await User.findOne({

            email,

            _id: { $ne: req.user._id }

        });

        if (existingUser) {

            return res.status(400).json({

                success: false,
                message: "Email already exists."

            });

        }

        const updatedUser = await User.findByIdAndUpdate(

            req.user._id,

            {

                name,

                email,

                phone

            },

            {

                new: true,
                runValidators: true

            }

        ).select("-password");

        res.status(200).json({

            success: true,

            message: "Profile updated successfully.",

            data: updatedUser

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getAllUsers = async (req, res) => {

    try {

        let {
            page = 1,
            limit = 10,
            search = "",
            role,
            status,
        } = req.query;

        page = Number(page);
        limit = Number(limit);

        const filter = {};

        // Search by name or email
        if (search) {

            filter.$or = [

                {
                    name: {
                        $regex: search,
                        $options: "i",
                    },
                },

                {
                    email: {
                        $regex: search,
                        $options: "i",
                    },
                },

            ];

        }

        // Role Filter
        if (role && role !== "all") {

            filter.role = role;

        }

        // Active / Inactive Filter
        if (status && status !== "all") {

            filter.isActive = status === "active";

        }

        const totalUsers = await User.countDocuments(filter);

        const users = await User.find(filter)

            .select("-password")

            .sort({ createdAt: -1 })

            .skip((page - 1) * limit)

            .limit(limit);

        res.status(200).json({

            success: true,

            data: users,

            pagination: {

                currentPage: page,

                totalPages: Math.ceil(totalUsers / limit),

                totalUsers,

                limit,

            },

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

const getUserById = async (req, res) => {

    try {

        const user = await User.findById(req.params.id)
            .select("-password");

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found."

            });

        }

        res.status(200).json({

            success: true,

            data: user

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const updateUser = async (req, res) => {

    try {

        const { name, email, phone, role } = req.body;

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found."

            });

        }

        // Check email uniqueness

        const existingUser = await User.findOne({

            email,

            _id: { $ne: req.params.id }

        });

        if (existingUser) {

            return res.status(400).json({

                success: false,

                message: "Email already exists."

            });

        }

        user.name = name ?? user.name;
        user.email = email ?? user.email;
        user.phone = phone ?? user.phone;
        user.role = role ?? user.role;

        await user.save();

        const updatedUser = await User.findById(user._id)
            .select("-password");

        res.status(200).json({

            success: true,

            message: "User updated successfully.",

            data: updatedUser

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const toggleUserStatus = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found."

            });

        }

        user.isActive = !user.isActive;

        await user.save();

        res.status(200).json({

            success: true,

            message: `User ${user.isActive ? "activated" : "deactivated"} successfully.`,

            data: user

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

    getProfile,

    updateProfile,

    getAllUsers,

    getUserById,

    updateUser,

    toggleUserStatus,

};

