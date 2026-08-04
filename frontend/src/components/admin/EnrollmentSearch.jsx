// src/components/admin/EnrollmentSearch.jsx

import {
    IconButton,
    InputAdornment,
    TextField,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

function EnrollmentSearch({ value, onChange }) {
    const handleClear = () => {
        onChange("");
    };

    return (
        <TextField
            fullWidth
            placeholder="Search by student or course..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon color="action" />
                        </InputAdornment>
                    ),
                    endAdornment: value && (
                        <InputAdornment position="end">
                            <IconButton
                                size="small"
                                onClick={handleClear}
                                aria-label="clear search"
                            >
                                <ClearIcon fontSize="small" />
                            </IconButton>
                        </InputAdornment>
                    ),
                    sx: {
                        borderRadius: 2,
                        bgcolor: "#ffffff",
                    },
                },
            }}
        />
    );
}

export default EnrollmentSearch;