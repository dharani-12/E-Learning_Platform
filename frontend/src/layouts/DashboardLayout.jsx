import { Box, Container } from "@mui/material";
import { Outlet } from "react-router-dom";

import Navbar from "../components/navigation/Navbar";
import Footer from "../components/Footer";

function DashboardLayout() {

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                bgcolor: "#f5f7fb",
            }}
        >
            {/* Navbar */}
            <Navbar />

            {/* Dashboard Content */}
            <Box
                component="main"
                sx={{
                    flex: 1,
                }}
            >
                <Container maxWidth="xl">
                    <Outlet />
                </Container>
            </Box>

            {/* Footer */}
            <Footer />
        </Box>
    );
}

export default DashboardLayout;