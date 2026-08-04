import { useEffect, useState } from "react";
import {
    Avatar,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    Typography,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import PersonIcon from "@mui/icons-material/Person";

import api from "../../services/api";
import EnrollmentStatusChip from "./EnrollmentStatusChip";
import EnrollmentProgressBar from "./EnrollmentProgressBar";

function EnrollmentDetailsDialog({
    open,
    onClose,
    enrollment,
    onUpdated,
}) {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("Active");

    useEffect(() => {
        if (enrollment) {
            setStatus(enrollment.status || "Active");
        }
    }, [enrollment]);

    if (!enrollment) return null;

    const handleSave = async () => {
        try {
            setLoading(true);

            await api.patch(`/enroll/${enrollment._id}/status`, {
                status,
            });

            if (onUpdated) onUpdated();
            onClose();
        } catch (error) {
            console.error("Error updating enrollment status:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog
            open={open}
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
                Enrollment Details
            </DialogTitle>

            <DialogContent>
                <Stack spacing={3} sx={{ mt: 1 }}>
                    {/* Student Information */}
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, color: "#0f172a", mb: 2 }}
                        >
                            Student Information
                        </Typography>

                        <Stack direction="row" sx={{alignItems:"center"}} spacing={2}>
                            <Avatar
                                sx={{
                                    width: 56,
                                    height: 56,
                                    bgcolor: "primary.main",
                                    fontWeight: 700,
                                }}
                            >
                                <PersonIcon fontSize="medium" />
                            </Avatar>

                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                    {enrollment.studentId?.name || "N/A"}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    {enrollment.studentId?.email || "N/A"}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    Phone: {enrollment.studentId?.phone || "Not Provided"}
                                </Typography>
                            </Box>
                        </Stack>
                    </Box>

                    <Divider />

                    {/* Course Information */}
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, color: "#0f172a", mb: 2 }}
                        >
                            Course Information
                        </Typography>

                        <Stack direction="row" sx={{alignItems:"center"}} spacing={2}>
                            <Avatar
                                sx={{
                                    width: 56,
                                    height: 56,
                                    bgcolor: "secondary.main",
                                }}
                            >
                                <SchoolIcon fontSize="medium" />
                            </Avatar>

                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                    {enrollment.courseId?.title || "Untitled Course"}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    Category: {enrollment.courseId?.category || "Uncategorized"}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    Level: {enrollment.courseId?.level || "N/A"}
                                </Typography>

                                {enrollment.courseId?.duration && (
                                    <Typography variant="body2" color="text.secondary">
                                        Duration: {enrollment.courseId.duration}
                                    </Typography>
                                )}
                            </Box>
                        </Stack>
                    </Box>

                    <Divider />

                    {/* Progress Bar */}
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, color: "#0f172a", mb: 2 }}
                        >
                            Learning Progress
                        </Typography>

                        <EnrollmentProgressBar progress={enrollment.progress || 0} />
                    </Box>

                    <Divider />

                    {/* Status Management */}
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, color: "#0f172a", mb: 2 }}
                        >
                            Enrollment Status
                        </Typography>

                        <Box sx={{ mb: 2 }}>
                            <EnrollmentStatusChip status={status} />
                        </Box>

                        <FormControl fullWidth disabled={loading}>
                            <InputLabel id="update-status-label">Update Status</InputLabel>
                            <Select
                                labelId="update-status-label"
                                value={status}
                                label="Update Status"
                                onChange={(e) => setStatus(e.target.value)}
                                sx={{ borderRadius: 2 }}
                            >
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="Completed">Completed</MenuItem>
                                <MenuItem value="Cancelled">Cancelled</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>

                    <Divider />

                    {/* Enrolled Date */}
                    <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Enrolled On
                        </Typography>

                        <Typography variant="body2" sx={{ fontWeight: 600, color: "#0f172a" }}>
                            {enrollment.createdAt
                                ? new Date(enrollment.createdAt).toLocaleDateString(undefined, {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                  })
                                : "N/A"}
                        </Typography>
                    </Box>
                </Stack>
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
                    Close
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSave}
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
                    ) : (
                        "Save Changes"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default EnrollmentDetailsDialog;