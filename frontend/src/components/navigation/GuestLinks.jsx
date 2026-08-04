// src/components/navigation/GuestLinks.jsx

import { Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const navLinks = [
    {
        label: "Home",
        path: "/",
    },
    {
        label: "Courses",
        path: "/courses",
    },
    {
        label: "About",
        path: "/about",
    },
];

function GuestLinks() {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
            }}
        >
            {navLinks.map((link) => (
                <Button
                    key={link.path}
                    component={Link}
                    to={link.path}
                    color="inherit"
                    sx={{
                        textTransform: "none",
                        fontWeight: 500,
                    }}
                >
                    {link.label}
                </Button>
            ))}

            <Button
                component={Link}
                to="/login"
                color="inherit"
                sx={{
                    textTransform: "none",
                    fontWeight: 500,
                }}
            >
                Login
            </Button>

            <Button
                component={Link}
                to="/register"
                variant="contained"
                sx={{
                    textTransform: "none",
                    borderRadius: 2,
                    px: 3,
                }}
            >
                Register
            </Button>
        </Box>
    );
}

export default GuestLinks;