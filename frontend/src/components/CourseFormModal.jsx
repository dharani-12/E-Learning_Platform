// src/components/CourseFormModal.jsx

import { useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    Stack,
    TextField,
} from "@mui/material";

const initialForm = {
    title: "",
    category: "",
    instructor: "",
    duration: "",
    level: "",
    price: "",
    description: "",
    image: "",
    status: "Active",
};

function CourseFormModal({
    show,
    onClose,
    onSubmit,
    course,
    instructors = [],
    loading,
}) {
    const [formData, setFormData] = useState(initialForm);

    useEffect(() => {
        if (course) {
            setFormData({
                title: course.title || "",
                category: course.category || "",
                instructor:
                    typeof course.instructor === "object"
                        ? course.instructor?._id || ""
                        : course.instructor || "",
                duration: course.duration || "",
                level: course.level || "",
                price: course.price || "",
                description: course.description || "",
                image: course.image || "",
                status: course.status || "Active",
            });
        } else {
            setFormData(initialForm);
        }
    }, [course, show]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <Dialog
            open={show}
            onClose={loading ? undefined : onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    p: 1,
                },
            }}
        >
            <DialogTitle sx={{ fontWeight: 700, color: "#0f172a" }}>
                {course ? "Edit Course" : "Add New Course"}
            </DialogTitle>

            <Box component="form" onSubmit={handleSubmit}>
                <DialogContent>
                    <Row className="g-3">
                        {/* Title */}
                        <Col md={6}>
                            <TextField
                                fullWidth
                                label="Course Title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            />
                        </Col>

                        {/* Category */}
                        <Col md={6}>
                            <TextField
                                select
                                fullWidth
                                label="Category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            >
                                <MenuItem value="">Select Category</MenuItem>
                                <MenuItem value="Web Development">
                                    Web Development
                                </MenuItem>
                                <MenuItem value="Programming">
                                    Programming
                                </MenuItem>
                                <MenuItem value="UI/UX Designing">
                                    UI/UX Designing
                                </MenuItem>
                            </TextField>
                        </Col>

                        {/* Instructor */}
                        <Col md={6}>
                            <TextField
                                select
                                fullWidth
                                label="Instructor"
                                name="instructor"
                                value={formData.instructor}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            >
                                <MenuItem value="">Select Instructor</MenuItem>
                                {instructors.map((teacher) => (
                                    <MenuItem
                                        key={teacher._id || teacher.id}
                                        value={teacher._id || teacher.id}
                                    >
                                        {teacher.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Col>

                        {/* Duration */}
                        <Col md={6}>
                            <TextField
                                fullWidth
                                label="Duration (e.g. 8 weeks)"
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            />
                        </Col>

                        {/* Level */}
                        <Col md={6}>
                            <TextField
                                select
                                fullWidth
                                label="Level"
                                name="level"
                                value={formData.level}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            >
                                <MenuItem value="">Select Level</MenuItem>
                                <MenuItem value="Beginner">Beginner</MenuItem>
                                <MenuItem value="Intermediate">
                                    Intermediate
                                </MenuItem>
                                <MenuItem value="Advanced">Advanced</MenuItem>
                            </TextField>
                        </Col>

                        {/* Price */}
                        <Col md={6}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Price (₹)"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            />
                        </Col>

                        {/* Image URL */}
                        <Col md={12}>
                            <TextField
                                fullWidth
                                label="Course Image URL"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            />
                        </Col>

                        {/* Description */}
                        <Col md={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={4}
                                label="Description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            />
                        </Col>

                        {/* Status */}
                        <Col md={6}>
                            <TextField
                                select
                                fullWidth
                                label="Status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                disabled={loading}
                                slotProps={{ input: { borderRadius: 2 } }}
                            >
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Inactive">Inactive</MenuItem>
                            </TextField>
                        </Col>
                    </Row>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <Button
                        onClick={onClose}
                        disabled={loading}
                        sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            color: "text.secondary",
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            px: 3,
                            borderRadius: 2,
                            minWidth: 120,
                        }}
                    >
                        {loading ? (
                            <CircularProgress size={20} color="inherit" />
                        ) : course ? (
                            "Update Course"
                        ) : (
                            "Save Course"
                        )}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
}

export default CourseFormModal;