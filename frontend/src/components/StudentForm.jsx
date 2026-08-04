import React, { useEffect, useState } from 'react'
import api from "../services/api"

function StudentForm({editStudent, setEditStudent, setRefresh}) {

    const [student, setStudent] = useState({
        name:'',
        email:'',
        course:''
    });

    useEffect(()=>{
        if(editStudent){
            setStudent(editStudent)
        }
    }, [editStudent]);

    const handleChange = (e)=>{
        setStudent({
            ...student,
            [e.target.name]:e.target.value
        })
    };

    const handleSubmit = async(e)=>{
        e.preventDefault();

        try {

            if(student._id){

                await api.put(`/students/${student._id}`, student);

                alert("Student Updated Successfully!!!...");

            } else {

                await api.post('/students', student);

                alert("Student Registered Successfully!!!...");

            };

            setStudent({
                name:'',
                email:"",
                course:""
            });

            setEditStudent(null);
            
            setRefresh(prev => !prev);

        } catch (error) {

            alert("Error", error);
            console.error(error)
            
        };
    };

  return (
    <div className='container mt-4'>

        <h1>This is StudentForm</h1>

        <h3>
            {student._id ? "Update Student" : "Register Student"}
        </h3>

        <form onSubmit={handleSubmit}>

            <div className='mb-3'>
                <label>Name : <input type='text' className='form-control' name='name' value={student.name} onChange={handleChange} /></label>
            </div>

            <div className='mb-3'>
                <label>Email : <input type='email' className='form-control' name='email' value={student.email} onChange={handleChange} /></label>
            </div>

            <div className='mb-3'>
                <label>Course : <input type='text' className='form-control' name='course' value={student.course} onChange={handleChange}/></label>
            </div>

            <button type='submit' className='btn btn-success'>
                {student._id ? "Update Student" : "Register Student"}
            </button>

        </form>
        
    </div>
  )
}

export default StudentForm;