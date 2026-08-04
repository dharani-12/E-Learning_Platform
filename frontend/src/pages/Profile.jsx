// src/pages/Profile.jsx

import { useState } from "react";
import { Container } from "react-bootstrap";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";

import useAuth from "../hooks/useAuth";
import EditProfileModal from "../components/profile/EditProfileModal";

function Profile() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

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
        {/* Page Title */}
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
            My Profile
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Manage your personal details and account settings.
          </Typography>
        </Box>

        {/* Profile Card */}
        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            border: "1px solid",
            borderColor: "divider",
            backgroundColor: "#ffffff",
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            {/* Header / Avatar */}
            <Stack spacing={2} sx={{ textAlign: "center",  alignItems:"center"}}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  fontSize: 38,
                  fontWeight: 700,
                  bgcolor: "primary.main",
                  boxShadow: "0 4px 12px rgba(25, 118, 210, 0.2)",
                  border: "4px solid #ffffff",
                }}
              >
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </Avatar>

              <Box>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: "#0f172a" }}
                >
                  {user?.name || "N/A"}
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {user?.email || "N/A"}
                </Typography>
              </Box>

              <Chip
                label={user?.role ? user.role.toUpperCase() : "STUDENT"}
                color="primary"
                size="small"
                sx={{ fontWeight: 600, borderRadius: 2, px: 1 }}
              />
            </Stack>

            <Divider sx={{ my: 4 }} />

            {/* Personal Information */}
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#0f172a", mb: 3 }}
            >
              Personal Information
            </Typography>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Full Name
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: "#0f172a" }}>
                  {user?.name || "N/A"}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Email Address
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: "#0f172a" }}>
                  {user?.email || "N/A"}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Phone Number
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: "#0f172a" }}>
                  {user?.phone || "Not Provided"}
                </Typography>
              </Grid>
            </Grid>

            <Divider sx={{ my: 4 }} />

            {/* Account Information */}
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#0f172a", mb: 3 }}
            >
              Account Details
            </Typography>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Account Role
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: "#0f172a" }}>
                  {user?.role || "Student"}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Account Status
                </Typography>
                <Box sx={{ pt: 0.5 }}>
                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                    sx={{ fontWeight: 600, borderRadius: 2 }}
                  />
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                  Member Since
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: "#0f172a" }}>
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "N/A"}
                </Typography>
              </Grid>
            </Grid>

            {/* Actions */}
            <Stack direction="row"  sx={{ mt: 5, justifyContent:"flex-end" }}>
              <Button
                variant="contained"
                startIcon={<EditIcon />}
                onClick={() => setOpen(true)}
                sx={{
                  px: 3,
                  py: 1,
                  borderRadius: 2.5,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                Edit Profile
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Edit Profile Modal Dialog */}
        <EditProfileModal
          open={open}
          onClose={() => setOpen(false)}
          user={user}
        />
      </Container>
    </Box>
  );
}

export default Profile;