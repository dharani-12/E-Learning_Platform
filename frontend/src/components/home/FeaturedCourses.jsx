import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { Box, Button, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import api from "../../services/api";
import CourseCard from "../CourseCard";
import Loader from "../Loader";

function FeaturedCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await api.get("/courses");
      setCourses(response.data.data.slice(0, 6));
    } catch (error) {
      console.error("Error fetching featured courses:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: "#f8fafc",
      }}
    >
      <Container>
        {/* Section Heading */}
        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 5, md: 7 },
            maxWidth: 600,
            mx: "auto",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2rem", sm: "2.5rem", md: "2.75rem" },
              color: "#0f172a",
              mb: 1.5,
            }}
          >
            Featured Courses
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "text.secondary",
              fontWeight: 400,
              fontSize: { xs: "1rem", sm: "1.125rem" },
            }}
          >
            Learn from industry experts with hands-on projects.
          </Typography>
        </Box>

        {/* Content Body */}
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              py: 8,
            }}
          >
            <Loader />
          </Box>
        ) : courses.length === 0 ? (
          <Box
            sx={{
              textAlign: "center",
              py: 6,
              color: "text.secondary",
            }}
          >
            <Typography variant="body1">
              No featured courses available at the moment.
            </Typography>
          </Box>
        ) : (
          <Row className="g-4">
            {courses.map((course) => (
              <Col lg={4} md={6} key={course._id}>
                <CourseCard course={course} />
              </Col>
            ))}
          </Row>
        )}

        {/* View All Button */}
        {!loading && courses.length > 0 && (
          <Box
            sx={{
              textAlign: "center",
              mt: { xs: 5, md: 7 },
            }}
          >
            <Button
              component={Link}
              to="/courses"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 4,
                py: 1.4,
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 600,
                fontSize: "1rem",
                boxShadow: "0 10px 15px -3px rgba(25, 118, 210, 0.2)",
                "&:hover": {
                  boxShadow: "0 20px 25px -5px rgba(25, 118, 210, 0.3)",
                },
              }}
            >
              View All Courses
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default FeaturedCourses;