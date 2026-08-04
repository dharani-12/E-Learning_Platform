// src/components/admin/EditUserDialog.jsx

import { useEffect, useState } from "react";
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    TextField,
} from "@mui/material";

import api from "../../services/api";

function EditUserDialog({ open, onClose, user, onUpdated }) {

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        role: "student",
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                email: user.email || "",
                phone: user.phone || "",
                role: user.role || "student",
            });
            setErrors({});
        }
    }, [user, open]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Full Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email address is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Enter a valid email address";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;

        try {
            setLoading(true);

            await api.put(`/users/${user._id}`, formData);

            if (onUpdated) onUpdated();
            onClose();
        } catch (error) {
            console.error("Error updating user:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onClose}
            fullWidth
            maxWidth="sm"
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    p: 1,
                },
            }}
        >
            <DialogTitle sx={{ fontWeight: 700, color: "#0f172a" }}>
                Edit User
            </DialogTitle>

            <DialogContent>
                <Box component="form" noValidate sx={{ mt: 1 }}>
                    <Stack spacing={3}>
                        <TextField
                            label="Full Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            fullWidth
                            error={Boolean(errors.name)}
                            helperText={errors.name}
                            disabled={loading}
                            slotProps={{
                                input: { borderRadius: 2 },
                            }}
                        />

                        <TextField
                            label="Email Address"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            fullWidth
                            error={Boolean(errors.email)}
                            helperText={errors.email}
                            disabled={loading}
                            slotProps={{
                                input: { borderRadius: 2 },
                            }}
                        />

                        <TextField
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            fullWidth
                            disabled={loading}
                            slotProps={{
                                input: { borderRadius: 2 },
                            }}
                        />

                        <FormControl fullWidth disabled={loading}>

                            <InputLabel id="edit-user-role-label">Role</InputLabel>
                            
                            <Select
                                labelId="edit-user-role-label"
                                name="role"
                                value={formData.role}
                                label="Role"
                                onChange={handleChange}
                                sx={{ borderRadius: 2 }}
                            >
                                <MenuItem value="student">Student</MenuItem>
                                <MenuItem value="instructor">Instructor</MenuItem>
                                <MenuItem value="admin">Admin</MenuItem>
                            </Select>
                        </FormControl>
                    </Stack>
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
                    onClick={handleSubmit}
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
                        <CircularProgress size={22} color="inherit" />
                    ) : (
                        "Save Changes"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default EditUserDialog;