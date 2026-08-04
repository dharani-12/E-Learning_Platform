const User = require('../models/User');

const getStudents = async(req, res)=>{

    try{
        const students = await User.find({role:"student"}).select("-password");

        return res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch(error){

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getStudentById = async(req, res)=>{

    try{

        const student = await User.findOne({
            _id: req.params.id,
            role: "student",
            isActive: true,
        }).select("-password");

        if(!student){
            return res.status(404).json({
                success: false,
                message: "Student not Found."
            });
        }

        return res.status(200).json({
            success: true,
            data: student
        })

    } catch (error){

        if (error.name === 'CastError') {
            return res.status(400).json({ success: false, message: "Invalid student ID format." });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

const updateStudent = async (req, res)=>{

    try{
        const {name, email, phone} = req.body;

        const student = await User.findOneAndUpdate(
            {
                _id:req.params.id, role:"student", isActive: true
            },

            {name, email, phone},

            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if(!student){
            
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        };

        return res.status(200).json({
            success: true,
            message: "Student Updated Successfully.",
            data: student
        });

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteStudent = async(req, res)=>{
    try{

        const student = await User.findByIdAndUpdate(

            {_id: req.params.id, role: "student", isActive: true},

            {isActive: false},
            {new: true}
        );

        if(!student){
            
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Student Deleted Successfully!!!..."
        });

    } catch(err){
        res.status(500).json({
            success:false,
            message: err.message
        })
    }
};

module.exports = {getStudents, getStudentById, updateStudent, deleteStudent}
