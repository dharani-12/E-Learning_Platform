// src/components/navigation/UserMenu.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Avatar,
    Divider,
    IconButton,
    ListItemIcon,
    Menu,
    MenuItem,
    Typography,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";

import  useAuth  from "../../hooks/useAuth";

function UserMenu() {

    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const [anchorEl, setAnchorEl] = useState(null);

    const open = Boolean(anchorEl);

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleProfile = () => {

        handleClose();

        navigate("/profile");

    };

    const handleLogout = () => {

        handleClose();

        logout();

        navigate("/login");

    };

    return (
        <>
            <IconButton onClick={handleOpen} size="small">

                <Avatar
                    sx={{
                        width: 40,
                        height: 40,
                        bgcolor: "primary.main",
                    }}
                >
                    {user?.name?.charAt(0).toUpperCase()}
                </Avatar>

            </IconButton>

            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >

                <MenuItem disabled>

                    <div>

                        <Typography
                            variant="subtitle2"
                            fontWeight={600}
                        >
                            {user?.name}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {user?.role}
                        </Typography>

                    </div>

                </MenuItem>

                <Divider />

                <MenuItem onClick={handleProfile}>

                    <ListItemIcon>

                        <PersonIcon fontSize="small" />

                    </ListItemIcon>

                    Profile

                </MenuItem>

                <MenuItem onClick={handleLogout}>

                    <ListItemIcon>

                        <LogoutIcon fontSize="small" />

                    </ListItemIcon>

                    Logout

                </MenuItem>

            </Menu>
        </>
    );

}

export default UserMenu;