// src/components/admin/EnrollmentFilters.jsx

import {
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Select,
} from "@mui/material";

function EnrollmentFilters({
    status,
    setStatus,
    course,
    setCourse,
    courses = [],
}) {
    return (
        <Grid container spacing={2}>
            {/* Status Filter */}
            <Grid size={{ xs: 12, md: 6 }}>
                <FormControl
                    fullWidth
                    sx={{
                        bgcolor: "#ffffff",
                        borderRadius: 2,
                    }}
                >
                    <InputLabel id="enrollment-status-select-label">
                        Status
                    </InputLabel>
                    <Select
                        labelId="enrollment-status-select-label"
                        value={status}
                        label="Status"
                        onChange={(e) => setStatus(e.target.value)}
                        sx={{ borderRadius: 2 }}
                    >
                        <MenuItem value="all">All Status</MenuItem>
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="Completed">Completed</MenuItem>
                        <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </Select>
                </FormControl>
            </Grid>

            {/* Course Filter */}
            <Grid size={{ xs: 12, md: 6 }}>
                <FormControl
                    fullWidth
                    sx={{
                        bgcolor: "#ffffff",
                        borderRadius: 2,
                    }}
                >
                    <InputLabel id="enrollment-course-select-label">
                        Course
                    </InputLabel>
                    <Select
                        labelId="enrollment-course-select-label"
                        value={course}
                        label="Course"
                        onChange={(e) => setCourse(e.target.value)}
                        sx={{ borderRadius: 2 }}
                    >
                        <MenuItem value="all">All Courses</MenuItem>
                        {courses.map((item) => (
                            <MenuItem
                                key={item._id || item.id}
                                value={item._id || item.id}
                            >
                                {item.title || "Untitled Course"}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>
        </Grid>
    );
}

export default EnrollmentFilters;