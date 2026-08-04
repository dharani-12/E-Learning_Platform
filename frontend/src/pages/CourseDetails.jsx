// src/pages/CourseDetails.jsx

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
    Alert,
    Box,
    Button,
    Card,
    CardMedia,
    Chip,
    CircularProgress,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import api from "../services/api";
import Loader from "../components/Loader";
import useAuth from "../hooks/useAuth";

function CourseDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [enrolling, setEnrolling] = useState(false);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [checkingEnrollment, setCheckingEnrollment] = useState(false);

    useEffect(() => {
        fetchCourse();

        if (user?.role === "student") {
            checkEnrollmentStatus();
        }
    }, [id, user?._id, user?.role]);

    const fetchCourse = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(`/courses/${id}`);
            setCourse(response.data?.data || null);
        } catch (err) {
            console.error("Fetch Course Details Error:", err);
            setError(
                err.response?.data?.message || "Failed to load course details."
            );
        } finally {
            setLoading(false);
        }
    };

    const checkEnrollmentStatus = async () => {
        if (!user || user.role !== "student") return;

        try {
            setCheckingEnrollment(true);
            const response = await api.get(`/enroll/check/${id}`);
            setIsEnrolled(Boolean(response.data?.enrolled));
        } catch (err) {
            console.error("Enrollment check failed:", err);
        } finally {
            setCheckingEnrollment(false);
        }
    };

    const handleEnroll = async () => {
        if (!user) {
            navigate("/login");
            return;
        }

        try {
            setEnrolling(true);
            const response = await api.post("/enroll", { courseId: id });

            alert(response.data?.message || "Successfully enrolled!");
            setIsEnrolled(true);
        } catch (err) {
            console.error("Enrollment Error:", err);
            alert(
                err.response?.data?.message || "Enrollment failed. Please try again."
            );
        } finally {
            setEnrolling(false);
        }
    };

    if (loading) {
        return <Loader message="Loading course details..." />;
    }

    if (error) {
        return (
            <Container className="py-5">
                <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {error}
                </Alert>
            </Container>
        );
    }

    if (!course) {
        return (
            <Container className="py-5">
                <Alert severity="warning" sx={{ borderRadius: 2 }}>
                    Course not found.
                </Alert>
            </Container>
        );
    }

    return (
        <Box
            component="main"
            sx={{
                py: { xs: 4, md: 6 },
                bgcolor: "#f8fafc",
                minHeight: "100vh",
            }}
        >
            <Container>
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, md: 5 },
                        borderRadius: 4,
                        border: "1px solid",
                        borderColor: "divider",
                        bgcolor: "#ffffff",
                    }}
                >
                    <Row className="g-4 align-items-center">
                        {/* Course Image */}
                        <Col lg={5}>
                            <Card
                                elevation={0}
                                sx={{
                                    borderRadius: 3,
                                    overflow: "hidden",
                                    border: "1px solid",
                                    borderColor: "divider",
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    image={
                                        course.image ||
                                        "https://via.placeholder.com/600x400?text=Course+Image"
                                    }
                                    alt={course.title}
                                    sx={{
                                        maxHeight: 380,
                                        objectFit: "cover",
                                        width: "100%",
                                    }}
                                />
                            </Card>
                        </Col>

                        {/* Course Meta & Info */}
                        <Col lg={7}>
                            <Stack spacing={2.5}>
                                <Box>
                                    <Chip
                                        label={course.category || "General"}
                                        color="primary"
                                        size="small"
                                        sx={{
                                            fontWeight: 700,
                                            borderRadius: 2,
                                            mb: 1.5,
                                        }}
                                    />

                                    <Typography
                                        variant="h4"
                                        sx={{
                                            fontWeight: 800,
                                            color: "#0f172a",
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        {course.title}
                                    </Typography>
                                </Box>

                                <Stack spacing={1}>
                                    <Typography variant="body2" color="text.secondary">
                                        <Box component="span" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                            Instructor:
                                        </Box>{" "}
                                        {course.instructor?.name || "N/A"}
                                    </Typography>

                                    {course.instructor?.email && (
                                        <Typography variant="body2" color="text.secondary">
                                            <Box component="span" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                                Email:
                                            </Box>{" "}
                                            {course.instructor.email}
                                        </Typography>
                                    )}

                                    <Typography variant="body2" color="text.secondary">
                                        <Box component="span" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                            Duration:
                                        </Box>{" "}
                                        {course.duration || "Self-paced"}
                                    </Typography>

                                    <Typography variant="body2" color="text.secondary">
                                        <Box component="span" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                            Level:
                                        </Box>{" "}
                                        {course.level || "All Levels"}
                                    </Typography>
                                </Stack>

                                <Typography
                                    variant="h4"
                                    sx={{ fontWeight: 800, color: "#16a34a" }}
                                >
                                    {course.price > 0 ? `₹${course.price}` : "Free"}
                                </Typography>

                                <Divider />

                                <Box>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}
                                    >
                                        Course Description
                                    </Typography>

                                    <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                                        {course.description || "No description provided."}
                                    </Typography>
                                </Box>

                                {/* Action Buttons */}
                                <Box sx={{ pt: 1 }}>
                                    {/* Student Enrollment Control */}
                                    {isAuthenticated && user?.role === "student" && (
                                        <Button
                                            variant="contained"
                                            color={isEnrolled ? "success" : "primary"}
                                            size="large"
                                            disabled={enrolling || checkingEnrollment || isEnrolled}
                                            onClick={handleEnroll}
                                            startIcon={
                                                isEnrolled ? <CheckCircleIcon /> : <SchoolIcon />
                                            }
                                            sx={{
                                                borderRadius: 2.5,
                                                px: 4,
                                                py: 1.2,
                                                textTransform: "none",
                                                fontWeight: 700,
                                            }}
                                        >
                                            {checkingEnrollment ? (
                                                <Stack direction="row" spacing={1} sx={{alignItems:"center"}}>
                                                    <CircularProgress size={18} color="inherit" />
                                                    <span>Checking...</span>
                                                </Stack>
                                            ) : enrolling ? (
                                                <Stack direction="row" spacing={1} sx={{alignItems:"center"}} >
                                                    <CircularProgress size={18} color="inherit" />
                                                    <span>Enrolling...</span>
                                                </Stack>
                                            ) : isEnrolled ? (
                                                "Already Enrolled"
                                            ) : (
                                                "Enroll Now"
                                            )}
                                        </Button>
                                    )}

                                    {/* Admin Action Controls */}
                                    {isAuthenticated && user?.role === "admin" && (
                                        <Stack direction="row" spacing={2}>
                                            <Button
                                                variant="contained"
                                                color="warning"
                                                startIcon={<EditIcon />}
                                                onClick={() => navigate(`/admin/courses`)}
                                                sx={{
                                                    borderRadius: 2,
                                                    px: 3,
                                                    textTransform: "none",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                variant="contained"
                                                color="error"
                                                startIcon={<DeleteIcon />}
                                                onClick={() => navigate(`/admin/courses`)}
                                                sx={{
                                                    borderRadius: 2,
                                                    px: 3,
                                                    textTransform: "none",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Delete
                                            </Button>
                                        </Stack>
                                    )}

                                    {/* Guest Action Control */}
                                    {!user && (
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            size="large"
                                            onClick={() => navigate("/login")}
                                            sx={{
                                                borderRadius: 2.5,
                                                px: 4,
                                                py: 1.2,
                                                textTransform: "none",
                                                fontWeight: 700,
                                            }}
                                        >
                                            Login to Enroll
                                        </Button>
                                    )}
                                </Box>
                            </Stack>
                        </Col>
                    </Row>
                </Paper>
            </Container>
        </Box>
    );
}

export default CourseDetails;