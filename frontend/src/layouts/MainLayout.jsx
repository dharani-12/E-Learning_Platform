// src/layouts/MainLayout.jsx

import { Box, Container } from "@mui/material";
import { Outlet } from "react-router-dom";

import Navbar from "../components/navigation/Navbar";
import Footer from "../components/Footer";

function MainLayout() {

    return (

        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                bgcolor: "#f5f7fb",
            }}
        >

            {/* Navigation */}

            <Navbar />

            {/* Main Content */}

            <Box
                component="main"
                sx={{
                    flex: 1,
                    // py: 4,
                }}
            >

                <Outlet />

            </Box>

            {/* Footer */}

            <Footer />

        </Box>

    );

}

export default MainLayout;