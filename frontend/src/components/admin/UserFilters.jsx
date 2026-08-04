import {
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Select,
} from "@mui/material";

function UserFilters({ role, status, setRole, setStatus }) {
    return (
        <Grid container spacing={2}>
            {/* Role Filter */}
            <Grid size={{ xs: 12, md: 6 }}>
                <FormControl
                    fullWidth
                    sx={{
                        bgcolor: "#ffffff",
                        borderRadius: 2,
                    }}
                >
                    <InputLabel id="role-select-label">Role</InputLabel>
                    <Select
                        labelId="role-select-label"
                        value={role}
                        label="Role"
                        onChange={(e) => setRole(e.target.value)}
                        sx={{ borderRadius: 2 }}
                    >
                        <MenuItem value="all">All Roles</MenuItem>
                        <MenuItem value="student">Student</MenuItem>
                        <MenuItem value="instructor">Instructor</MenuItem>
                        <MenuItem value="admin">Admin</MenuItem>
                    </Select>
                </FormControl>
            </Grid>

            {/* Status Filter */}
            <Grid size={{ xs: 12, md: 6 }}>
                <FormControl
                    fullWidth
                    sx={{
                        bgcolor: "#ffffff",
                        borderRadius: 2,
                    }}
                >
                    <InputLabel id="status-select-label">Status</InputLabel>
                    <Select
                        labelId="status-select-label"
                        value={status}
                        label="Status"
                        onChange={(e) => setStatus(e.target.value)}
                        sx={{ borderRadius: 2 }}
                    >
                        <MenuItem value="all">All Status</MenuItem>
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                    </Select>
                </FormControl>
            </Grid>
        </Grid>
    );
}

export default UserFilters;