
import { useEffect, useMemo, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

import api from "../services/api";
import Loader from "../components/Loader";
import MyCourseCard from "../components/myCourses/MyCourseCard";

function MyCourses() {

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      const response = await api.get("/enroll/my-courses");
      setEnrollments(response.data?.data || []);
    } catch (error) {
      console.error("Error fetching my courses:", error);
      setEnrollments([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = useMemo(() => {
    return enrollments.filter((item) => {
      const course = item?.courseId || {};
      const searchLower = search.toLowerCase();

      const matchesSearch =
        course.title?.toLowerCase().includes(searchLower) ||
        course.category?.toLowerCase().includes(searchLower) ||
        course.instructor?.name?.toLowerCase().includes(searchLower);

      const matchesStatus = status === "All" ? true : item.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [enrollments, search, status]);

  const handleCancelClick = (enrollment) => {
    setSelectedEnrollment(enrollment);
    setOpenDialog(true);
  };

  const handleCancelEnrollment = async () => {
    if (!selectedEnrollment) return;

    try {
      await api.put(`/enroll/${selectedEnrollment._id}/cancel`);
      setOpenDialog(false);
      fetchMyCourses();
    } catch (error) {
      console.error("Error cancelling enrollment:", error);
    }
  };

  if (loading) {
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
        {/* Header Title */}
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
            My Learning
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Continue your enrolled courses and manage your learning journey.
          </Typography>
        </Box>

        {/* Filters and Search Bar */}
        <Row className="g-3 mb-4">
          <Col md={8}>
            <TextField
              fullWidth
              placeholder="Search by course title, category, or instructor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                bgcolor: "#ffffff",
                borderRadius: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
              }}
            />
          </Col>

          <Col md={4}>
            <FormControl fullWidth sx={{ bgcolor: "#ffffff", borderRadius: 2 }}>
              <InputLabel id="status-select-label">Status</InputLabel>
              <Select
                labelId="status-select-label"
                value={status}
                label="Status"
                onChange={(e) => setStatus(e.target.value)}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Col>
        </Row>

        {/* Course Cards Grid or Empty State */}
        {filteredCourses.length === 0 ? (
          <Box
            sx={{
              textAlign: "center",
              py: 8,
              bgcolor: "#ffffff",
              borderRadius: 4,
              border: "1px solid",
              borderColor: "divider",
              px: 3,
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}
            >
              No enrolled courses found.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your search criteria or explore new courses to get
              started.
            </Typography>
          </Box>
        ) : (
          <Row className="g-4">
            {filteredCourses.map((enrollment) => (
              <Col lg={4} md={6} key={enrollment._id}>
                <MyCourseCard
                  enrollment={enrollment}
                  onCancel={handleCancelClick}
                />
              </Col>
            ))}
          </Row>
        )}

        {/* Cancellation Confirmation Dialog */}
        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          PaperProps={{
            sx: {
              borderRadius: 3,
              p: 1,
            },
          }}
        >
          <DialogTitle sx={{ fontWeight: 700, color: "#0f172a" }}>
            Cancel Enrollment
          </DialogTitle>

          <DialogContent>
            <DialogContentText color="text.secondary">
              Are you sure you want to cancel this enrollment? You will lose
              access to the course content and progress tracking.
            </DialogContentText>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              onClick={() => setOpenDialog(false)}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                color: "text.secondary",
              }}
            >
              No, Keep Access
            </Button>

            <Button
              color="error"
              variant="contained"
              onClick={handleCancelEnrollment}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 2,
              }}
            >
              Yes, Cancel
            </Button>

          </DialogActions>
        </Dialog>

      </Container>

    </Box>
  );
}

export default MyCourses;