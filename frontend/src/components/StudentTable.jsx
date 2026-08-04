import api from "../services/api";
import React, { useEffect, useState } from 'react'


function StudentTable({ setEditStudent, refresh }) {

    const [ students, setStudents] = useState([]);

    const loadStudents = async () => {
        try {
            const res = await api.get("/students");

            setStudents(res.data || []);

        } catch (error) {
            console.error(error);
            setStudents([]);
        }
    };


    useEffect(()=>{
        loadStudents();
    }, [refresh]);

    const handleDelete = async(id)=>{
        await api.delete(`/students/${id}`);
        loadStudents();
    };

    return (
        <div className="container mt-4">
            
            <table className="table table-bordered table-striped">

                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student, index) => (
                        <tr key={student._id}>
                            <td>{index + 1}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.course}</td>
                            <td className="d-flex justify-content-center gap-2">
                                <button className="btn btn-sm btn-warning mr-2" onClick={()=> setEditStudent(student)}>
                                    Edit
                                </button>

                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(student._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default StudentTable;