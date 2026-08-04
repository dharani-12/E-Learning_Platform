import { useEffect, useState } from "react";

import { Container, Row, Col } from "react-bootstrap";
import { Box, Typography } from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import PersonIcon from "@mui/icons-material/Person";

import api from "../services/api";

import Loader from "../components/Loader";

import DashboardStatCard from "../components/dashboard/DashboardStatCard";

import RecentEnrollments from "../components/admin/RecentEnrollments";
import RecentStudents from "../components/admin/RecentStudents";
import CourseAnalytics from "../components/admin/CourseAnalytics";
import QuickAdminActions from "../components/admin/QuickAdminActions";

function AdminDashboard() {

	const [loading, setLoading] = useState(true);

    const [dashboard, setDashboard] = useState({

        statistics: {

            students: 0,

            instructors: 0,

            courses: 0,

            enrollments: 0,

        },

        recentStudents: [],

        recentEnrollments: [],

		recentCourses: []

    });

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            setLoading(true);

            const response = await api.get("/dashboard/admin");

            setDashboard(response.data.data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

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
        {/* Welcome Section Header */}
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
            Welcome Back, Admin 
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Manage your e-learning platform efficiently.
          </Typography>
        </Box>

        {/* Statistics Cards Row */}
        <Box sx={{ mb: 4 }}>
          <Row className="g-4">

            <Col lg={3} md={6}>

              <DashboardStatCard
                title="Students"
                value={dashboard.statistics.students}
                icon={<PeopleIcon />}
                color="#1976d2"
              />
            </Col>

            <Col lg={3} md={6}>
              <DashboardStatCard
                title="Courses"
                value={dashboard.statistics.courses}
                icon={<SchoolIcon />}
                color="#2e7d32"
              />
            </Col>

            <Col lg={3} md={6}>
              <DashboardStatCard
                title="Enrollments"
                value={dashboard.statistics.enrollments}
                icon={<AssignmentTurnedInIcon />}
                color="#f57c00"
              />
            </Col>

            <Col lg={3} md={6}>
              <DashboardStatCard
                title="Instructors"
                value={dashboard.statistics.instructors}
                icon={<PersonIcon />}
                color="#8e24aa"
              />
            </Col>
          </Row>
        </Box>

        {/* Dashboard Content Grid */}
        <Row className="g-4">
          {/* Main Content Column */}
          <Col lg={8}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <RecentEnrollments enrollments={dashboard.recentEnrollments} />

             
			  <QuickAdminActions />
            </Box>
          </Col>

          {/* Sidebar Column */}
          <Col lg={4}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>

               <RecentStudents students={dashboard.recentStudents} />

              <CourseAnalytics stats={dashboard.statistics} />
            </Box>
          </Col>
        </Row>
      </Container>
    </Box>
  );
}

export default AdminDashboard;