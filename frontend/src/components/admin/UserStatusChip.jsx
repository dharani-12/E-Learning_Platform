import { Chip } from "@mui/material";

function UserStatusChip({ isActive }) {
    
    const activeState = Boolean(isActive);

    return (
        <Chip
            label={activeState ? "Active" : "Inactive"}
            color={activeState ? "success" : "error"}
            size="small"
            variant="filled"
            sx={{
                fontWeight: 600,
                borderRadius: 2,
            }}
        />
    );
}

export default UserStatusChip;