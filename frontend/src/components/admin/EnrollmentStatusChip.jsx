// src/components/admin/EnrollmentStatusChip.jsx

import { Chip } from "@mui/material";

const STATUS_COLOR_MAP = {
    Active: "success",
    Completed: "primary",
    Cancelled: "error",
};

function EnrollmentStatusChip({ status }) {
    const color = STATUS_COLOR_MAP[status] || "default";

    return (
        <Chip
            label={status || "Unknown"}
            color={color}
            size="small"
            variant="filled"
            sx={{
                fontWeight: 600,
                borderRadius: 2,
            }}
        />
    );
}

export default EnrollmentStatusChip;