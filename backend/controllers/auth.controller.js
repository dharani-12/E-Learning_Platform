const bycrpt = require('bcryptjs');

const User = require('../models/User');

const generateToken = require('../utils/generateToken')

// Registeration

const register = async(req, res)=>{
    try{

        const {name, email, phone, password, role} = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill out all required fields."
            });
        }

        const userExists = await User.findOne({ email });

        if(userExists){

            return res.status(400).json({
                success: false,
                message: "Email already exists."
            })
        };

        const hasedPassword = await bycrpt.hash(password, 10);

        const user = await User.create({
            name, email, phone, password: hasedPassword, role
        });

        res.status(201).json({
            success: true,
            user,
            message: "Registration Successfull!!!..."
        });

    } catch(error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

// Login for admin & student

const login = async(req, res)=>{
    try{

        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide both email and password."
            });
        };

        const user = await User.findOne({email});

        console.log("Email entered:", email);
        console.log("User found:", user);

        if(!user){

            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            })
        };

        console.log("Password entered:", password);
        console.log("Hashed password:", user.password);

        const isMatch = await bycrpt.compare(password, user.password);

        console.log("Password match:", isMatch);

        if(!isMatch){

            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            })
        };

        const token = generateToken(user._id, user.role);

        res.status(200).json({
            success: true,
            token,
            user: {id: user._id, name: user.name, email:user.email, role:user.role}
        });

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Instructors

const getInstructors = async (req, res) => {

    try {

        const instructors = await User.find({
            role: "instructor",
            isActive: true
        })
        .select("name email phone");

        return res.status(200).json({
            success: true,
            count: instructors.length,
            data: instructors
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


module.exports = {
    register,
    login,
    getInstructors
};
