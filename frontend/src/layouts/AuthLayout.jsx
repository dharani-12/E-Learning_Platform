import { Box, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Outlet, Link as RouterLink } from "react-router-dom";


function AuthLayout() {

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#f5f7fb",
                px: 2,
                position: "relative",
            }}
        >
        
            <Button
                component={RouterLink}
                to="/"
                startIcon={<ArrowBackIcon/>}
                color="inherit"
                sx={{
                    position: "absolute",
                    top: 24,
                    left: 24,
                    color: "text.secondary",
                    textTransform: "none"
                }}
            >
                Back To Home

            </Button>

            <Outlet />

        </Box>
    );
}

export default AuthLayout;