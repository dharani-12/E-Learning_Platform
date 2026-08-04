
import { Box, Button } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
    {
        label: "Dashboard",
        path: "/instructor/dashboard",
    },
    {
        label: "My Courses",
        path: "/instructor/courses",
    },
    {
        label: "Students",
        path: "/instructor/students",
    },
    {
        label: "Profile",
        path: "/profile",
    },
];

function InstructorLinks() {

    const location = useLocation();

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
                    color={
                        location.pathname === link.path
                            ? "primary"
                            : "inherit"
                    }
                    sx={{
                        textTransform: "none",
                        fontWeight:
                            location.pathname === link.path
                                ? 700
                                : 500,
                    }}
                >
                    {link.label}
                </Button>
            ))}
        </Box>
    );
}

export default InstructorLinks;