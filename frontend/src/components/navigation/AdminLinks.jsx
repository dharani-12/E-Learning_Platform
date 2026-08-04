// src/components/navigation/AdminLinks.jsx

import { Box, Button } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
    {
        label: "Dashboard",
        path: "/admin/dashboard",
    },
    {
        label: "Courses",
        path: "/admin/courses",
    },
    {
        label: "Users",
        path: "/admin/users",
    },
    {
        label: "Enrollments",
        path: "/admin/enrollments",
    },
    // {
    //     label: "Instructors",
    //     path: "/admin/instructors",
    // },
];

function AdminLinks() {

    const location = useLocation();

    return (

        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
            }}
        >

            {

                navLinks.map((link) => (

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

                ))

            }

        </Box>

    );

}

export default AdminLinks;