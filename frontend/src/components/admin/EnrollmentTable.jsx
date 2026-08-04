import {
    Avatar,
    Box,
    Chip,
    IconButton,
    LinearProgress,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    Tooltip,
    Typography,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";

import EnrollmentStatusChip from "./EnrollmentStatusChip";
import EnrollmentProgressBar from "./EnrollmentProgressBar";

function EnrollmentTable({
    enrollments = [],
    pagination = {},
    page,
    setPage,
    onView,
}) {
    const getStatusColor = (status) => {
        switch (status) {
            case "Active":
                return "success";
            case "Completed":
                return "primary";
            case "Cancelled":
                return "error";
            default:
                return "default";
        }
    };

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
                <Table sx={{ minWidth: 700 }}>
                    <TableHead>
                        <TableRow sx={{ bgcolor: "#f8fafc" }}>
                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Student
                            </TableCell>

                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Course
                            </TableCell>

                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Category
                            </TableCell>

                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Progress
                            </TableCell>

                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Status
                            </TableCell>

                            <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Enrolled On
                            </TableCell>

                            <TableCell align="center" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {enrollments.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        No course enrollments found matching the criteria.
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            enrollments.map((enrollment) => (
                                <TableRow
                                    key={enrollment._id || enrollment.id}
                                    hover
                                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                                >
                                    {/* Student Info */}
                                    <TableCell>
                                        <Stack direction="row" sx={{alignItems:"center"}} spacing={2}>
                                            <Avatar
                                                sx={{
                                                    width: 40,
                                                    height: 40,
                                                    fontWeight: 700,
                                                    bgcolor: "primary.main",
                                                }}
                                            >
                                                {enrollment.studentId?.name?.charAt(0)?.toUpperCase() || "S"}
                                            </Avatar>

                                            <Box>
                                                <Typography
                                                    variant="subtitle2"
                                                    sx={{ fontWeight: 700, color: "#0f172a" }}
                                                >
                                                    {enrollment.studentId?.name || "N/A"}
                                                </Typography>

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                    sx={{ display: "block" }}
                                                >
                                                    {enrollment.studentId?.email || "N/A"}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>

                                    {/* Course Title */}
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 600, color: "#0f172a" }}>
                                            {enrollment.courseId?.title || "Untitled Course"}
                                        </Typography>
                                    </TableCell>

                                    {/* Course Category */}
                                    <TableCell>
                                        {enrollment.courseId?.category && (
                                            <Chip
                                                label={enrollment.courseId.category}
                                                size="small"
                                                color="primary"
                                                variant="outlined"
                                                sx={{ fontWeight: 600, borderRadius: 2 }}
                                            />
                                        )}
                                    </TableCell>

                                    {/* Learning Progress */}
                                    <TableCell width={180}>
                                        <Stack
                                            direction="row" 
                                            sx={{ mb: 0.5, justifyContent:"space-between", alignItems:"center" }}
                                        >
                                            <EnrollmentProgressBar 
                                                progress={enrollment.progress} 
                                                color={getStatusColor(enrollment.progress)}
                                            />
                                        </Stack>

                                        
                                    </TableCell>

                                    {/* Enrollment Status */}
                                    <TableCell>
                                        <EnrollmentStatusChip
                                            status={enrollment.status}
                                            color={getStatusColor(enrollment.status)}
                                            size="small"
                                            sx={{ fontWeight: 600, borderRadius: 2 }}
                                        />
                                    </TableCell>

                                    {/* Enrollment Date */}
                                    <TableCell>
                                        <Typography variant="body2" color="text.secondary">
                                            {enrollment.createdAt
                                                ? new Date(enrollment.createdAt).toLocaleDateString()
                                                : "N/A"}
                                        </Typography>
                                    </TableCell>

                                    {/* View Action */}
                                    <TableCell align="center">
                                        <Tooltip title="View Details">
                                            <IconButton
                                                color="primary"
                                                onClick={() => onView && onView(enrollment)}
                                                size="small"
                                                sx={{
                                                    bgcolor: "rgba(37, 99, 235, 0.08)",
                                                    "&:hover": { bgcolor: "rgba(37, 99, 235, 0.16)" },
                                                }}
                                            >
                                                <VisibilityIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                component="div"
                count={pagination.totalEnrollments || 0}
                page={page > 0 ? page - 1 : 0}
                rowsPerPage={pagination.limit || 10}
                rowsPerPageOptions={[10]}
                onPageChange={(event, newPage) => {
                    setPage(newPage + 1);
                }}
            />
        </Paper>
    );
}

export default EnrollmentTable;