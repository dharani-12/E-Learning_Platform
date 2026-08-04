import { useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import {
    AppBar,
    Box,
    IconButton,
    Stack,
    Toolbar,
    Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SchoolIcon from "@mui/icons-material/School";

import useAuth from "../../hooks/useAuth";
import GuestLinks from "./GuestLinks";
import StudentLinks from "./StudentLinks";
import InstructorLinks from "./InstructorLinks";
import AdminLinks from "./AdminLinks";
import UserMenu from "./UserMenu";
import MobileDrawer from "./MobileDrawer";

function Navbar() {
    const { user } = useAuth();
    const [drawOpen, setDrawOpen] = useState(false);

    const handleDrawerOpen = () => setDrawOpen(true);
    const handleDrawerClose = () => setDrawOpen(false);

    return (
        <AppBar
            position="sticky"
            color="inherit"
            elevation={1}
            sx={{ bgcolor: "rgba(255, 255, 255, 0.75)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
                transition: "all 0.3s ease-in-out", }}
        >
            <Container>
                <Toolbar
                    disableGutters
                    sx={{
                        justifyContent: "space-between",
                        minHeight: 70,
                    }}
                >
                    {/* Brand Logo */}
                    <Box
                        component={Link}
                        to="/"
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <SchoolIcon color="primary" sx={{ fontSize: 28 }} />
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 800,
                                color: "#0f172a",
                                letterSpacing: "-0.5px",
                            }}
                        >
                            EduNova
                        </Typography>
                    </Box>

                    {/* Desktop Navigation */}
                    <Box
                        sx={{
                            display: { xs: "none", lg: "flex" },
                            alignItems: "center",
                            gap: 2,
                        }}
                    >
                        {!user && <GuestLinks />}
                        {user?.role === "student" && <StudentLinks />}
                        {user?.role === "instructor" && <InstructorLinks />}
                        {user?.role === "admin" && <AdminLinks />}
                    </Box>

                    {/* Right Side Actions */}
                    <Stack direction="row" sx={{alignItems:"center"}}  spacing={1}>
                        {user && <UserMenu />}

                        <IconButton
                            aria-label="open navigation drawer"
                            onClick={handleDrawerOpen}
                            sx={{
                                display: { xs: "flex", lg: "none" },
                                color: "text.primary",
                            }}
                        >
                            <MenuIcon />
                        </IconButton>
                    </Stack>
                </Toolbar>

                {/* Mobile Navigation Drawer */}
                <MobileDrawer
                    open={drawOpen}
                    onClose={handleDrawerClose}
                />
            </Container>
        </AppBar>
    );
}

export default Navbar;