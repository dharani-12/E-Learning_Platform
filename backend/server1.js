/* const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("./models/studentModel");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then((conn) => console.log(`MongoDB connected: ${conn.connection.host}`))
.catch((err) => console.error(err));

app.get("/", (req,res)=>{
    res.send("API is Running...")
});


// Adding a new student to the database

app.post("/students", async (req, res)=>{
    try{
        const student = await Student.create(req.body);


        res.status(201).json({ message: "Student Inserted successfully", data: student });

    } catch(err){

        console.error(err);
        res.status(500).json({ message: err.message });
    }
});

// Get all students
app.get("/students", async (req, res)=>{
    try{
        const students = await Student.find();
        // console.log(students);
        res.status(200).json(students);

    } catch(err){
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});

// Delete data

app.delete("/students/:id", async(req, res)=>{
    try{

        const student = await Student.findByIdAndDelete(req.params.id);
        if(!student){

            return res.status(404).json({message: "Student not found"});
        }
        res.status(200).json({message: "Student deleted successfully", data: student});

    } catch(error){

        res.status(500).json({message: error.message});
    }
});

// Update a Student

app.put("/students/:id", async(req, res)=>{
    try{

        const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        })

        if(!student){
            return res.status(404).json({message: "Student not found"});
        }

        res.status(200).json({message: "Student updated successfully", data: student});

    } catch(error){
        res.status(500).json({message: error.message});
    }
});

// this is used to create jwt secret token:
 
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
*/