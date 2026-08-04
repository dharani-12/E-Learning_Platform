// src/components/admin/UserTable.jsx

import {
    Avatar,
    Box,
    Chip,
    IconButton,
    Paper,
    Stack,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    Tooltip,
    Typography,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";

import UserStatusChip from "./UserStatusChip";

function UserTable({

    users = [],
    pagination = {},
    page,
    setPage,
    onEdit,
    onToggleStatus,

}) {
    return (
        <Paper
            elevation={3}
            sx={{
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "#ffffff",
                overflow: "hidden",
            }}
        >
        <TableContainer>

            <Table sx={{ minWidth: 650 }}>

                <TableHead>

                    <TableRow sx={{ bgcolor: "#f8fafc" }}>

                        <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                            User
                        </TableCell>

                        <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                            Email
                        </TableCell>

                        <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                            Role
                        </TableCell>

                        <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>
                            Status
                        </TableCell>

                        <TableCell align="center" sx={{ fontWeight: 700, color: "#0f172a" }}>
                            Active
                        </TableCell>

                        <TableCell align="center" sx={{ fontWeight: 700, color: "#0f172a" }}>
                            Actions
                        </TableCell>

                    </TableRow>

                </TableHead>

                <TableBody>

                    {users.length === 0 ? (

                        <TableRow>

                            <TableCell colSpan={5} align="center" sx={{ py: 6 }}>

                                <Typography variant="body2" color="text.secondary">
                                    No users found matching the search or filter criteria.
                                </Typography>

                            </TableCell>

                        </TableRow>
                        ) : (
                        users.map((user) => (

                            <TableRow
                                key={user._id || user.id}
                                hover
                                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                            >
                                
                                <TableCell>

                                    <Stack direction="row" sx={{alignItems:"center" }} spacing={2}>

                                        <Avatar
                                            sx={{
                                            width: 40,
                                            height: 40,
                                            fontWeight: 700,
                                            bgcolor:
                                                user.role === "admin"
                                                ? "secondary.main"
                                                : user.role === "instructor"
                                                ? "warning.main"
                                                : "primary.main",
                                            }}
                                        >
                                            {user.name?.charAt(0)?.toUpperCase() || "U"}

                                        </Avatar>

                                        <Box>
                                            <Typography
                                            variant="subtitle2"
                                            sx={{ fontWeight: 700, color: "#0f172a" }}
                                            >
                                                {user.name || "N/A"}

                                            </Typography>

                                        </Box>

                                    </Stack>

                                </TableCell>

                                <TableCell>

                                    <Typography variant="body2" color="text.secondary">
                                        {user.email || "N/A"}
                                    </Typography>

                                </TableCell>

                                <TableCell>
                                    <Chip
                                        label={
                                            user.role
                                            ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                                            : "Student"
                                        }
                                        color={
                                            user.role === "admin"
                                            ? "secondary"
                                            : user.role === "instructor"
                                            ? "warning"
                                            : "primary"
                                        }
                                        size="small"
                                        sx={{ fontWeight: 600, borderRadius: 2 }}
                                    />
                                </TableCell>

                                <TableCell>
                                    <UserStatusChip isActive={user.isActive}
                                    />
                                </TableCell>

                                <TableCell align="center">

                                    <Switch checked={user.isActive} color="success" onChange={()=>onToggleStatus(user)}
                                    />
                                </TableCell>

                                <TableCell align="center">

                                    <Tooltip title="Edit User">

                                        <IconButton
                                            color="primary"
                                            onClick={() => onEdit && onEdit(user)}
                                            size="small"
                                            sx={{
                                            bgcolor: "rgba(37, 99, 235, 0.08)",
                                            "&:hover": { bgcolor: "rgba(37, 99, 235, 0.16)" },
                                            }}
                                        >
                                            <EditIcon fontSize="small" />

                                        </IconButton>   

                                    </Tooltip>
                                    
                                </TableCell>

                            </TableRow>
                        ))
                    )}
                </TableBody>

            </Table>

        </TableContainer>

        <TablePagination

            component="div"
            count={pagination.totalUsers || 0}
            page={page > 0 ? page - 1 : 0}
            rowsPerPage={pagination.limit || 10}
            rowsPerPageOptions={[10]}
            onPageChange={(event, newPage) => {
                setPage(newPage + 1);
            }}
        />
        </Paper>
    );
}

export default UserTable;