// src/components/DeleteCourseModal.jsx

import {
    Avatar,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
} from "@mui/material";

import WarningRoundedIcon from "@mui/icons-material/WarningRounded";

function DeleteCourseModal({
    show,
    course,
    loading = false,
    onClose,
    onConfirm,
}) {
    return (
        <Dialog
            open={Boolean(show)}
            onClose={loading ? undefined : onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    p: 1,
                },
            }}
        >
            <DialogTitle sx={{ fontWeight: 700, color: "#0f172a" }}>
                Delete Course
            </DialogTitle>

            <DialogContent>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        py: 2,
                    }}
                >
                    <Avatar
                        sx={{
                            bgcolor: "rgba(220, 38, 38, 0.1)",
                            color: "error.main",
                            width: 64,
                            height: 64,
                            mb: 2,
                        }}
                    >
                        <WarningRoundedIcon sx={{ fontSize: 36 }} />
                    </Avatar>

                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}
                    >
                        Are you sure?
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        You are about to delete
                    </Typography>

                    <Typography
                        variant="subtitle1"
                        sx={{
                            fontWeight: 700,
                            color: "#0f172a",
                            my: 0.5,
                            wordBreak: "break-word",
                        }}
                    >
                        {course?.title || "this course"}
                    </Typography>

                    <Typography
                        variant="caption"
                        color="error"
                        sx={{ fontWeight: 600, mt: 1 }}
                    >
                        This action cannot be undone.
                    </Typography>
                </Box>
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
                    variant="contained"
                    color="error"
                    onClick={() => onConfirm && onConfirm(course)}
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
                        "Delete Course"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default DeleteCourseModal;