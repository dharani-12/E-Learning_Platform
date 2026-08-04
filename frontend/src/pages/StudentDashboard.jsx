import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Box, Typography } from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

import api from "../services/api";
import useAuth from "../hooks/useAuth";

import DashboardStatCard from "../components/dashboard/DashboardStatCard";
import ContinueLearning from "../components/dashboard/ContinueLearning";
import RecentEnrollments from "../components/dashboard/RecentEnrollments";
import LearningProgress from "../components/dashboard/LearningProgress";
import QuickActions from "../components/dashboard/QuickActions";

function StudentDashboard() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const response = await api.get("/enroll/my-courses");
      setEnrollments(response.data.data || []);
    } catch (error) {
      console.error("Error fetching enrolled courses:", error);
    } finally {
      setLoading(false);
    }
  };

  // Safely extract the active/most recent course for Continue Learning
  const activeCourse = enrollments.length > 0 && enrollments[0]?.courseId
    ? {
        ...enrollments[0].courseId,
        progress: enrollments[0].progress || 0,
      }
    : null;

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
        {/* Welcome Section */}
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
            Welcome Back, {user?.name || "Student"} 
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Continue learning and track your course progress.
          </Typography>
        </Box>

        {/* Overview Stats Cards */}
        <Box sx={{ mb: 4 }}>
          <Row className="g-4">
            <Col lg={3} md={6}>
              <DashboardStatCard
                title="Enrolled Courses"
                value={enrollments.length}
                icon={<MenuBookIcon />}
                color="#1976d2"
              />
            </Col>

            <Col lg={3} md={6}>
              <DashboardStatCard
                title="Active Courses"
                value={enrollments.filter((e) => e.status === "Active").length || 0}
                icon={<PlayCircleFilledIcon />}
                color="#2e7d32"
              />
            </Col>

            <Col lg={3} md={6}>
              <DashboardStatCard
                title="Completed Courses"
                value={enrollments.filter((e) => e.status === "Completed").length || 0}
                icon={<CheckCircleIcon />}
                color="#f57c00"
              />
            </Col>

            <Col lg={3} md={6}>
              <DashboardStatCard
                title="Certificates Earned"
                value={2}
                icon={<WorkspacePremiumIcon />}
                color="#8e24aa"
              />
            </Col>
          </Row>
        </Box>

        {/* Dashboard Main Grid Layout */}
        <Row className="g-4">
          {/* Main Content Column */}
          <Col lg={8}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <ContinueLearning course={activeCourse} />
              <RecentEnrollments enrollments={enrollments} />
            </Box>
          </Col>

          {/* Sidebar / Auxiliary Column */}
          <Col lg={4}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <QuickActions />

              <LearningProgress
                courses={[
                  {
                    _id: "1",
                    title: "React Development",
                    category: "Web Development",
                    progress: 65,
                  },
                  {
                    _id: "2",
                    title: "Node.js Masterclass",
                    category: "Programming",
                    progress: 40,
                  },
                  {
                    _id: "3",
                    title: "UI/UX Design",
                    category: "UI/UX Designing",
                    progress: 90,
                  },
                ]}
              />
            </Box>
          </Col>
        </Row>
      </Container>
    </Box>
  );
}

export default StudentDashboard;