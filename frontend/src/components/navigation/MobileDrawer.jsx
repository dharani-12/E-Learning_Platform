import { Link, useNavigate } from "react-router-dom";

import {
    Avatar,
    Box,
    Divider,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import PersonIcon from "@mui/icons-material/Person";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";

import  useAuth  from "../../hooks/useAuth";

function MobileDrawer({ open, onClose }) {

    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const handleLogout = () => {

        logout();

        onClose();

        navigate("/login");

    };

    const guestLinks = [
        { label: "Home", path: "/", icon: <HomeIcon /> },
        { label: "Courses", path: "/courses", icon: <MenuBookIcon /> },
        { label: "Login", path: "/login", icon: <LoginIcon /> },
        { label: "Register", path: "/register", icon: <PersonIcon /> },
    ];

    const studentLinks = [
        { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
        { label: "Courses", path: "/courses", icon: <MenuBookIcon /> },
        { label: "My Courses", path: "/my-courses", icon: <SchoolIcon /> },
        { label: "Profile", path: "/profile", icon: <PersonIcon /> },
    ];

    const instructorLinks = [
        { label: "Dashboard", path: "/instructor/dashboard", icon: <DashboardIcon /> },
        { label: "My Courses", path: "/instructor/courses", icon: <SchoolIcon /> },
        { label: "Students", path: "/instructor/students", icon: <PeopleIcon /> },
        { label: "Profile", path: "/profile", icon: <PersonIcon /> },
    ];

    const adminLinks = [
        { label: "Dashboard", path: "/admin/dashboard", icon: <DashboardIcon /> },
        { label: "Courses", path: "/admin/courses", icon: <MenuBookIcon /> },
        { label: "Users", path: "/admin/users", icon: <PeopleIcon /> },
        { label: "Enrollments", path: "/admin/enrollments", icon: <AssignmentTurnedInIcon /> },
        { label: "Profile", path: "/profile", icon: <PersonIcon /> },
    ];

    const links =
        !user
            ? guestLinks
            : user.role === "student"
            ? studentLinks
            : user.role === "instructor"
            ? instructorLinks
            : adminLinks;

    return (
        <Drawer
            anchor="left"
            open={open}
            onClose={onClose}
        >
            <Box
                sx={{
                    width: 280,
                }}
            >

                {
                    user && (

                        <Box
                            sx={{
                                p: 3,
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                            }}
                        >

                            <Avatar sx={{ bgcolor: "primary.main" }}>
                                {user.name?.charAt(0).toUpperCase()}
                            </Avatar>

                            <Box>

                                <Typography fontWeight={600}>
                                    {user.name}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {user.role}
                                </Typography>

                            </Box>

                        </Box>

                    )
                }

                <Divider />

                <List>

                    {
                        links.map((item) => (

                            <ListItemButton
                                key={item.path}
                                component={Link}
                                to={item.path}
                                onClick={onClose}
                            >

                                <ListItemIcon>
                                    {item.icon}
                                </ListItemIcon>

                                <ListItemText
                                    primary={item.label}
                                />

                            </ListItemButton>

                        ))
                    }

                    {
                        user && (

                            <>
                                <Divider />

                                <ListItemButton
                                    onClick={handleLogout}
                                >

                                    <ListItemIcon>

                                        <LogoutIcon />

                                    </ListItemIcon>

                                    <ListItemText
                                        primary="Logout"
                                    />

                                </ListItemButton>

                            </>

                        )
                    }

                </List>

            </Box>

        </Drawer>
    );

}

export default MobileDrawer;