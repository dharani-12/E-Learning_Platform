import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import NotFound from "./components/NotFound";
import AdminCourses from "./admin/AdminCourses";
import MyCourses from "./pages/MyCourses";
import Users from "./pages/User";
import Enrollments from "./pages/Enrollments";

import AuthProvider from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";

function App() {
    return (

        <AuthProvider>

            <Routes>

                <Route element= {<MainLayout/>}>
                
                    <Route path="/" element={<Home />} />

                    <Route path="/courses" element={<Courses />} />

                    <Route path="/courses/:id" element={<CourseDetails />} />

                </Route>

                <Route element= {<AuthLayout/>}>

                    <Route path="/login" element={<Login />} />

                    <Route path="/register" element={<Register />} />

                </Route>

                <Route element={

                    <ProtectedRoute allowedRoles={["student"]}>

                        <DashboardLayout/>

                    </ProtectedRoute>
                }>

                    <Route path="/dashboard/student" element={<StudentDashboard />} />

                    <Route path="/my-courses" element={<MyCourses />} />

                    <Route path="/profile" element={<Profile />} />
                    
                </Route>

                <Route
                    element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                            <DashboardLayout />
                        </ProtectedRoute>
                    }
                >

                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/courses"
                        element={<AdminCourses />}
                    />

                    <Route
                        path="/admin/users"
                        element={<Users />}
                    />

                    <Route
                        path="/admin/enrollments"
                        element={<Enrollments />}
                    />

                </Route>


                <Route path="*" element={<NotFound/>} />

            </Routes>

        </AuthProvider>

    );
}

export default App;