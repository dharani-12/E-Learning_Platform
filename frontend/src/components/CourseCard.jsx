// src/components/CourseCard.jsx

import React from "react";
import { Link } from "react-router-dom";
import { Box, Button, Stack } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function CourseCard({ course, isAdmin = false, onEdit, onDelete }) {
    if (!course) return null;

    const {
        _id,
        title,
        instructor,
        category,
        duration,
        level,
        price,
        image,
        status,
    } = course;

    return (
        <div
            className="card h-100 border-0 shadow-sm"
            style={{
                borderRadius: "12px",
                overflow: "hidden",
                transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
            }}
        >
            <div style={{ position: "relative" }}>
                <img
                    src={
                        image ||
                        "https://via.placeholder.com/400x220?text=Course+Image"
                    }
                    className="card-img-top"
                    alt={title || "Course Image"}
                    style={{
                        height: "200px",
                        objectFit: "cover",
                    }}
                />
                {isAdmin && status && (
                    <span
                        className={`badge position-absolute top-0 end-0 m-3 ${
                            status === "Active" ? "bg-success" : "bg-secondary"
                        }`}
                        style={{ borderRadius: "6px", padding: "6px 10px" }}
                    >
                        {status}
                    </span>
                )}
            </div>

            <div className="card-body d-flex flex-column p-4">
                <Box sx={{ mb: 1 }}>
                    <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1">
                        {category || "General"}
                    </span>
                </Box>

                <h5 className="card-title fw-bold text-dark mb-2">
                    {title || "Untitled Course"}
                </h5>

                <p className="text-muted small mb-2">
                    <strong>Instructor:</strong>{" "}
                    {typeof instructor === "object"
                        ? instructor?.name || "N/A"
                        : instructor || "N/A"}
                </p>

                <p className="text-muted small mb-1">
                    <strong>Level:</strong> {level || "All Levels"}
                </p>

                <p className="text-muted small mb-3">
                    <strong>Duration:</strong> {duration || "Self-paced"}
                </p>

                <h5 className="text-success fw-bold mt-auto mb-3">
                    {price > 0 ? `₹${price}` : "Free"}
                </h5>

                {isAdmin ? (
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Button
                            variant="outlined"
                            color="primary"
                            size="small"
                            fullWidth
                            startIcon={<EditIcon />}
                            onClick={() => onEdit && onEdit(course)}
                            sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
                        >
                            Edit
                        </Button>
                        <Button
                            variant="outlined"
                            color="error"
                            size="small"
                            fullWidth
                            startIcon={<DeleteIcon />}
                            onClick={() => onDelete && onDelete(course)}
                            sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
                        >
                            Delete
                        </Button>
                    </Stack>
                ) : (
                    <Link
                        to={`/courses/${_id}`}
                        className="btn btn-primary w-100 fw-bold"
                        style={{ borderRadius: "8px" }}
                    >
                        View Details
                    </Link>
                )}
            </div>
        </div>
    );
}

export default CourseCard;