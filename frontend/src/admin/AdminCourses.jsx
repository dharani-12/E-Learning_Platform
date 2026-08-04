// src/pages/AdminCourses.jsx

import { useEffect, useMemo, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    InputAdornment,
    MenuItem,
    TextField,
    ToggleButton,
    ToggleButtonGroup,
    Typography,
    Alert,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import ViewListIcon from "@mui/icons-material/ViewList";
import ViewModuleIcon from "@mui/icons-material/ViewModule";

import api from "../services/api";

import CourseCard from "../components/CourseCard";
import CourseTable from "../components/CourseTable";
import CourseFormModal from "../components/CourseFormModal";
import DeleteCourseModal from "../components/DeleteCourseModal";

function AdminCourses() {
    const [courses, setCourses] = useState([]);
    const [instructors, setInstructors] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [viewMode, setViewMode] = useState("table");

    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const [showFormModal, setShowFormModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [selectedCourse, setSelectedCourse] = useState(null);

    useEffect(() => {
        fetchCourses();
        fetchInstructors();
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

    const fetchInstructors = async () => {
        try {
            const response = await api.get("/users/instructors");
            setInstructors(response.data?.data || []);
        } catch (err) {
            console.error("Fetch Instructors Error:", err);
        }
    };

    // Open Add Course Modal
    const handleAdd = () => {
        setSelectedCourse(null);
        setShowFormModal(true);
    };

    // Open Edit Course Modal
    const handleEdit = (course) => {
        setSelectedCourse(course);
        setShowFormModal(true);
    };

    // Open Delete Confirmation Modal
    const handleDelete = (course) => {
        setSelectedCourse(course);
        setShowDeleteModal(true);
    };

    // Close Form Modal
    const handleCloseFormModal = () => {
        setSelectedCourse(null);
        setShowFormModal(false);
    };

    // Close Delete Modal
    const handleCloseDeleteModal = () => {
        setSelectedCourse(null);
        setShowDeleteModal(false);
    };

    // Create / Update Course
    const handleSave = async (formData) => {
        // console.log(formData);
        try {
            setLoading(true);

            if (selectedCourse) {
                await api.put(`/courses/${selectedCourse._id}`, formData);
            } else {
                await api.post("/courses", formData);
            }

            handleCloseFormModal();
            await fetchCourses();
        } catch (err) {
            console.error("Save Course Error:", err);
            alert(err.response?.data?.message || "Unable to save course.");
        } finally {
            setLoading(false);
        }
    };

    // Delete Course
    const handleConfirmDelete = async () => {
        if (!selectedCourse) return;

        try {
            setLoading(true);
            await api.delete(`/courses/${selectedCourse._id}`);

            handleCloseDeleteModal();
            await fetchCourses();
        } catch (err) {
            console.error("Delete Course Error:", err);
            alert(err.response?.data?.message || "Unable to delete course.");
        } finally {
            setLoading(false);
        }
    };

    const filteredCourses = useMemo(() => {
        return courses.filter((course) => {
            // Search by title
            const matchesSearch = course.title
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase());

            // Filter by category
            const matchesCategory =
                categoryFilter === "" || course.category === categoryFilter;

            // Filter by status
            const matchesStatus =
                statusFilter === "" || course.status === statusFilter;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [courses, searchTerm, categoryFilter, statusFilter]);

    // Unique non-empty categories
    const availableCategories = useMemo(() => {
        return [...new Set(courses.map((c) => c.category).filter(Boolean))];
    }, [courses]);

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
                {/* Header Section */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 4,
                        flexWrap: "wrap",
                        gap: 2,
                    }}
                >
                    <Box>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 800,
                                color: "#0f172a",
                                mb: 0.5,
                                fontSize: { xs: "1.75rem", sm: "2.25rem" },
                            }}
                        >
                            Course Management
                        </Typography>

                        <Typography variant="body1" color="text.secondary">
                            Manage courses, instructors, and course status.
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={handleAdd}
                        sx={{
                            borderRadius: 2,
                            px: 3,
                            py: 1,
                            textTransform: "none",
                            fontWeight: 700,
                        }}
                    >
                        Add Course
                    </Button>
                </Box>

                {/* Search & Filters */}
                <Card
                    elevation={0}
                    sx={{
                        borderRadius: 3,
                        border: "1px solid",
                        borderColor: "divider",
                        mb: 4,
                    }}
                >
                    <CardContent sx={{ p: 2.5 }}>
                        <Row className="g-3 alignItems-center">
                            {/* Search */}
                            <Col lg={5} md={12}>
                                <TextField
                                    fullWidth
                                    placeholder="Search by course title..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    slotProps={{
                                        input: {
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <SearchIcon color="action" />
                                                </InputAdornment>
                                            ),
                                            sx: { borderRadius: 2 },
                                        },
                                    }}
                                />
                            </Col>

                            {/* Category Filter */}
                            <Col lg={3} md={6}>
                                <TextField
                                    select
                                    fullWidth
                                    label="Category"
                                    value={categoryFilter}
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                    slotProps={{ input: { borderRadius: 2 } }}
                                >
                                    <MenuItem value="">All Categories</MenuItem>
                                    {availableCategories.map((category) => (
                                        <MenuItem key={category} value={category}>
                                            {category}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </Col>

                            {/* Status Filter */}
                            <Col lg={2} md={6}>
                                <TextField
                                    select
                                    fullWidth
                                    label="Status"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    slotProps={{ input: { borderRadius: 2 } }}
                                >
                                    <MenuItem value="">All Status</MenuItem>
                                    <MenuItem value="Active">Active</MenuItem>
                                    <MenuItem value="Inactive">Inactive</MenuItem>
                                </TextField>
                            </Col>

                            {/* View Switcher */}
                            <Col lg={2} md={12} className="d-flex justify-content-end">
                                <ToggleButtonGroup
                                    value={viewMode}
                                    exclusive
                                    onChange={(e, nextView) => {
                                        if (nextView !== null) setViewMode(nextView);
                                    }}
                                    sx={{ borderRadius: 2 }}
                                >
                                    <ToggleButton value="table" aria-label="table view">
                                        <ViewListIcon />
                                    </ToggleButton>
                                    <ToggleButton value="card" aria-label="card view">
                                        <ViewModuleIcon />
                                    </ToggleButton>
                                </ToggleButtonGroup>
                            </Col>
                        </Row>
                    </CardContent>
                </Card>

                {/* Loading Indicator */}
                {loading && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress />
                    </Box>
                )}

                {/* Error State */}
                {!loading && error && (
                    <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>
                        {error}
                    </Alert>
                )}

                {/* Main Content Area */}
                {!loading && !error && (
                    viewMode === "table" ? (
                        <CourseTable
                            courses={filteredCourses}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ) : (
                        <Row className="g-4">
                            {filteredCourses.length > 0 ? (
                                filteredCourses.map((course) => (
                                    <Col key={course._id} lg={4} md={6}>
                                        <CourseCard
                                            course={course}
                                            isAdmin={true}
                                            onEdit={handleEdit}
                                            onDelete={handleDelete}
                                        />
                                    </Col>
                                ))
                            ) : (
                                <Col size={12}>
                                    <Box
                                        sx={{
                                            textAlign: "center",
                                            py: 8,
                                            bgcolor: "#ffffff",
                                            borderRadius: 3,
                                            border: "1px solid",
                                            borderColor: "divider",
                                        }}
                                    >
                                        <Typography variant="h6" color="text.secondary">
                                            No courses found matching criteria.
                                        </Typography>
                                    </Box>
                                </Col>
                            )}
                        </Row>
                    )
                )}

                {/* Modals */}
                <CourseFormModal
                    show={showFormModal}
                    course={selectedCourse}
                    instructors={instructors}
                    loading={loading}
                    onClose={handleCloseFormModal}
                    onSubmit={handleSave}
                />

                <DeleteCourseModal
                    show={showDeleteModal}
                    course={selectedCourse}
                    loading={loading}
                    onClose={handleCloseDeleteModal}
                    onConfirm={handleConfirmDelete}
                />
            </Container>
        </Box>
    );
}

export default AdminCourses;