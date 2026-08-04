import {
    Box,
    LinearProgress,
    Stack,
    Typography,
} from "@mui/material";

function EnrollmentProgressBar({ progress = 0 }) {

    const rawValue = Number(progress) || 0;
    const value = Math.min(Math.max(rawValue, 0), 100);

    return (
        <Box sx={{ width: "100%" }}>
            <Stack
                direction="row"
                sx={{ mb: 0.5, justifyContent:"space-between", alignItems:"center"}}
            >
                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontWeight: 700 }}
                >
                    {value}%
                </Typography>
            </Stack>

            <LinearProgress
                variant="determinate"
                value={value}
                sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: "rgba(0, 0, 0, 0.08)",
                    "& .MuiLinearProgress-bar": {
                        borderRadius: 4,
                    },
                }}
            />
        </Box>
    );
}

export default EnrollmentProgressBar;