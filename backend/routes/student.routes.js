const express=require('express');
const router=express.Router();

const {getStudents, getStudentById, updateStudent, deleteStudent} = require('../controllers/student.controller');

const protect = require('../middleware/auth.middleware');
const authorize = require('../middleware/authorize');

router.get("/", protect, authorize("admin"), getStudents);
router.get("/:id", protect, authorize("admin"), getStudentById);
router.put("/:id", protect, authorize("admin"), updateStudent);
router.delete("/:id", protect, authorize("admin"), deleteStudent);


module.exports=router;