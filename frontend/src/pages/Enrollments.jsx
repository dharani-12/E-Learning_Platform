// src/pages/Enrollments.jsx

import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Box, Typography } from "@mui/material";

import api from "../services/api";
import Loader from "../components/Loader";

import EnrollmentSearch from "../components/admin/EnrollmentSearch";
import EnrollmentFilters from "../components/admin/EnrollmentFilters";
import EnrollmentTable from "../components/admin/EnrollmentTable";
import EnrollmentDetailsDialog from "../components/admin/EnrollmentDetailsDialog";

function Enrollments() {

    const [loading, setLoading] = useState(true);
    const [enrollments, setEnrollments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [pagination, setPagination] = useState({});

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [course, setCourse] = useState("all");

    const [selectedEnrollment, setSelectedEnrollment] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

    // Fetch enrollments on pagination or filter updates
    useEffect(() => {
        fetchEnrollments();
    }, [page, search, status, course]);

    // Initial fetch for courses dropdown
    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchEnrollments = async () => {
        try {
            setLoading(true);

            const response = await api.get("/enroll", {
                params: {
                    page,
                    search,
                    status,
                    course,
                },
            });

            setEnrollments(response.data?.data || []);
            setPagination(response.data?.pagination || {});
        } catch (error) {
            console.error("Error fetching enrollments:", error);
            setEnrollments([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await api.get("/courses");
            setCourses(response.data?.data || []);
        } catch (error) {
            console.error("Error fetching courses for filter:", error);
            setCourses([]);
        }
    };

    // Filter Change Handlers (Resetting Page to 1)
    const handleSearchChange = (val) => {
        setSearch(val);
        setPage(1);
    };

    const handleStatusChange = (val) => {
        setStatus(val);
        setPage(1);
    };

    const handleCourseChange = (val) => {
        setCourse(val);
        setPage(1);
    };

    const handleView = (enrollment) => {
        setSelectedEnrollment(enrollment);
        setOpenDialog(true);
    };

    const handleClose = () => {
        setSelectedEnrollment(null);
        setOpenDialog(false);
    };

    const handleRefresh = () => {
        fetchEnrollments();
    };

    if (loading && page === 1 && enrollments.length === 0) {
        return <Loader />;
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
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            color: "#0f172a",
                            mb: 0.5,
                            fontSize: { xs: "1.75rem", sm: "2.25rem" },
                        }}
                    >
                        Enrollment Management
                    </Typography>

                    <Typography variant="body1" color="text.secondary">
                        View, search, filter, and manage all student course enrollments.
                    </Typography>
                </Box>

                {/* Search Bar */}
                <Box sx={{ mb: 3 }}>
                    <EnrollmentSearch
                        value={search}
                        onChange={handleSearchChange}
                    />
                </Box>

                {/* Filters */}
                <Box sx={{ mb: 4 }}>
                    <EnrollmentFilters
                        status={status}
                        setStatus={handleStatusChange}
                        course={course}
                        setCourse={handleCourseChange}
                        courses={courses}
                    />
                </Box>

                {/* Table */}
                <Box sx={{ mb: 4 }}>
                    <EnrollmentTable
                        enrollments={enrollments}
                        pagination={pagination}
                        page={page}
                        setPage={setPage}
                        onView={handleView}
                    />
                </Box>

                {/* Details Modal */}
                <EnrollmentDetailsDialog
                    open={openDialog}
                    onClose={handleClose}
                    enrollment={selectedEnrollment}
                    onUpdated={handleRefresh}
                />
            </Container>
        </Box>
    );
}

export default Enrollments;