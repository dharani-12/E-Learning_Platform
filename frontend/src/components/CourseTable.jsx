// src/components/CourseTable.jsx

import React from "react";
import {
    Avatar,
    Box,
    Chip,
    IconButton,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function CourseTable({ courses = [], onEdit, onDelete }) {
    if (!courses.length) {
        return (
            <Paper
                elevation={0}
                sx={{
                    p: 6,
                    textAlign: "center",
                    borderRadius: 3,
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "#ffffff",
                }}
            >
                <Typography variant="body1" color="text.secondary">
                    No courses found matching criteria.
                </Typography>
            </Paper>
        );
    }

    return (
        <Paper
            elevation={0}
            sx={{
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "#ffffff",
                overflow: "hidden",
            }}
        >
            <TableContainer>
                <Table sx={{ minWidth: 800 }}>
                    <TableHead>
                        <TableRow sx={{ bgcolor: "#f8fafc" }}>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Image
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Title
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Instructor
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Category
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Level
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Duration
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Price
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Status
                            </TableCell>
                            <TableCell align="center" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {courses.map((course) => (
                            <TableRow
                                key={course._id || course.id}
                                hover
                                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                            >
                                {/* Course Thumbnail */}
                                <TableCell>
                                    <Avatar
                                        variant="rounded"
                                        src={
                                            course.image ||
                                            " "
                                        }
                                        alt={course.title}
                                        sx={{ width: 64, height: 48, borderRadius: 2 }}
                                    />
                                </TableCell>

                                {/* Title */}
                                <TableCell>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{ fontWeight: 700, color: "#0f172a" }}
                                    >
                                        {course.title || "Untitled"}
                                    </Typography>
                                </TableCell>

                                {/* Instructor */}
                                <TableCell>
                                    <Typography variant="body2" color="text.secondary">
                                        {typeof course.instructor === "object"
                                            ? course.instructor?.name || "N/A"
                                            : course.instructor || "N/A"}
                                    </Typography>
                                </TableCell>

                                {/* Category */}
                                <TableCell>
                                    <Chip
                                        label={course.category || "General"}
                                        size="small"
                                        color="primary"
                                        variant="outlined"
                                        sx={{ fontWeight: 600, borderRadius: 2 }}
                                    />
                                </TableCell>

                                {/* Level */}
                                <TableCell>
                                    <Typography variant="body2" color="text.secondary">
                                        {course.level || "N/A"}
                                    </Typography>
                                </TableCell>

                                {/* Duration */}
                                <TableCell>
                                    <Typography variant="body2" color="text.secondary">
                                        {course.duration || "N/A"}
                                    </Typography>
                                </TableCell>

                                {/* Price */}
                                <TableCell>
                                    <Typography
                                        variant="body2"
                                        sx={{ fontWeight: 700, color: "#16a34a" }}
                                    >
                                        {course.price > 0 ? `₹${course.price}` : "Free"}
                                    </Typography>
                                </TableCell>

                                {/* Status */}
                                <TableCell>
                                    <Chip
                                        label={course.status || "Inactive"}
                                        color={course.status === "Active" ? "success" : "default"}
                                        size="small"
                                        sx={{ fontWeight: 600, borderRadius: 2 }}
                                    />
                                </TableCell>

                                {/* Actions */}
                                <TableCell align="center">
                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        justifyContent="center"
                                    >
                                        <Tooltip title="Edit Course">
                                            <IconButton
                                                color="primary"
                                                onClick={() => onEdit && onEdit(course)}
                                                size="small"
                                                sx={{
                                                    bgcolor: "rgba(37, 99, 235, 0.08)",
                                                    "&:hover": {
                                                        bgcolor: "rgba(37, 99, 235, 0.16)",
                                                    },
                                                }}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Delete Course">
                                            <IconButton
                                                color="error"
                                                onClick={() => onDelete && onDelete(course)}
                                                size="small"
                                                sx={{
                                                    bgcolor: "rgba(220, 38, 38, 0.08)",
                                                    "&:hover": {
                                                        bgcolor: "rgba(220, 38, 38, 0.16)",
                                                    },
                                                }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
}

export default CourseTable;