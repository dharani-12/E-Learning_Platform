// src/pages/Users.jsx

import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Box, Typography } from "@mui/material";

import api from "../services/api";
import Loader from "../components/Loader";

import UserSearch from "../components/admin/UserSearch";
import UserFilters from "../components/admin/UserFilters";
import UserTable from "../components/admin/UserTable";
import EditUserDialog from "../components/admin/EditUserDialog";

function Users() {

    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState([]);
    const [pagination, setPagination] = useState({});

    const [search, setSearch] = useState("");
    const [role, setRole] = useState("all");
    const [status, setStatus] = useState("all");
    const [page, setPage] = useState(1);

    const [selectedUser, setSelectedUser] = useState(null);
    const [openEdit, setOpenEdit] = useState(false);

    // Fetch users when pagination or filter params change
    useEffect(() => {
        fetchUsers();
    }, [page, search, role, status]);

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const response = await api.get("/users", {
                params: {
                page,
                search,
                role,
                status,
                },
            });

            setUsers(response.data?.data || []);
            setPagination(response.data?.pagination || {});

        } catch (error) {

            console.error("Error fetching users:", error);
            setUsers([]);

        } finally {

            setLoading(false);
        }
    };

    // Reset page to 1 when filters change
    const handleSearchChange = (val) => {
        setSearch(val);
        setPage(1);
    };

    const handleRoleChange = (val) => {
        setRole(val);
        setPage(1);
    };

    const handleStatusChange = (val) => {
        setStatus(val);
        setPage(1);
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
        setOpenEdit(true);
    };

    const handleCloseDialog = () => {

        setSelectedUser(null);

        setOpenEdit(false);
    };

    const handleToggleStatus = async (user) => {

        try {

            await api.patch(

                `/users/${user._id}/status`

            );

            fetchUsers();

        }

        catch (error) {

            console.error(error);

        }

    };

    const handleRefresh = () => {
        fetchUsers();
    };

    if (loading && page === 1 && users.length === 0) {
        return <Loader />;
    }

  return (
    <Box
      component="main"
      sx={{
        py: { xs: 4, md: 6 },
        bgcolor: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <Container>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "#0f172a",
              mb: 0.5,
              fontSize: { xs: "1.75rem", sm: "2.25rem" },
            }}
          >
            User Management
          </Typography>

          <Typography variant="body1" color="text.secondary">
            View, search, filter, and manage registered platform accounts.
          </Typography>
        </Box>

        {/* Search Input Bar */}
        <Box sx={{ mb: 3 }}>
          <UserSearch value={search} onChange={handleSearchChange} />
        </Box>

        {/* Filter Controls */}
        <Box sx={{ mb: 4 }}>
          <UserFilters
            role={role}
            status={status}
            setRole={handleRoleChange}
            setStatus={handleStatusChange}
          />
        </Box>

        {/* User Data Table */}
        <Box sx={{ mb: 4 }}>
          <UserTable
            users={users}
            pagination={pagination}
            page={page}
            setPage={setPage}
            onEdit={handleEdit}
            onToggleStatus={handleToggleStatus}
          />
        </Box>

        {/* Edit User Modal Dialog */}
        <EditUserDialog
          open={openEdit}
          onClose={handleCloseDialog}
          user={selectedUser}
          onUpdated={handleRefresh}
        />
      </Container>
    </Box>
  );
}

export default Users;