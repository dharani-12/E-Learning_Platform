// src/pages/Courses.jsx

import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Alert, Box, Paper, Typography } from "@mui/material";

import api from "../services/api";
import CourseCard from "../components/CourseCard";
import Loader from "../components/Loader";

function Courses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/courses");
            setCourses(response.data?.data || []);
        } catch (err) {
            console.error("Fetch Courses Error:", err);
            setError(
                err.response?.data?.message || "Failed to load courses."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <Loader message="Loading courses..." />;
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
                {/* Page Title & Subtitle */}
                <Box sx={{ textAlign: "center", mb: 5 }}>
                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 800,
                            color: "#0f172a",
                            mb: 1,
                            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                        }}
                    >
                        Available Courses
                    </Typography>

                    <Typography variant="body1" color="text.secondary">
                        Explore our latest courses and start learning today.
                    </Typography>
                </Box>

                {/* Course Grid / Empty State */}
                {courses.length === 0 ? (
                    <Paper
                        elevation={9}
                        sx={{
                            p: 6,
                            textAlign: "center",
                            borderRadius: 3,
                            border: "1px solid",
                            borderColor: "divider",
                            bgcolor: "#ffffff",
                        }}
                    >
                        <Typography variant="h6" color="text.secondary">
                            No courses available at the moment.
                        </Typography>
                    </Paper>
                ) : (
                    <Row className="g-4">
                        {courses.map((course) => (
                            <Col key={course._id || course.id} lg={4} md={6} sm={12}>
                                <CourseCard course={course} />
                            </Col>
                        ))}
                    </Row>
                )}
            </Container>
        </Box>
    );
}

export default Courses;